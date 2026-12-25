// VitaMoo WebGL 2 renderer: the WebGPU renderer's drawing in GLSL, for browsers without WebGPU.
//
// It draws what renderer.ts draws, by the same rules: the same mesh shading and debug views, the
// same plumb-bob, the same fade quad, and the same three pick layers (id type, object id, sub-object
// id) beside the colour, so picking works too. WebGL 2 has no compute shaders, so it does not
// animate or deform on the GPU: its caps say so, and mooshow does those on the CPU and hands it
// finished vertices. Everything is drawn into an offscreen framebuffer with four colour layers (as
// the WebGPU pass has four targets) and the colour layer is copied to the canvas at the end of the
// frame; the pick layers stay for readObjectIdAt.

import type { MeshData, Vec3, Quat } from './types.js';
import type { GpuCharacterPipelineCaps } from './character-pipeline.js';
import type { RendererCreateOptions, TextureHandle, ObjectIdType as ObjectIdTypeT, VitaMooRenderer } from './renderer.js';
import { ObjectIdType, MESH_FRAGMENT_DEBUG_MODE_MAX } from './renderer.js';
import { decodeTextureImage } from '@hyperties/render-core/webgpu';
import { createDiamondMesh } from './procedural/diamond.js';
import { transformMesh, transformMeshUpright } from './display-list.js';

const MESH_VS = /* glsl */ `#version 300 es
precision highp float;
uniform mat4 u_projection;
uniform mat4 u_modelView;
layout(location = 0) in vec3 a_position;
layout(location = 1) in vec3 a_normal;
layout(location = 2) in vec2 a_texCoord;
out vec2 v_texCoord;
out vec3 v_normal;
void main() {
    gl_Position = u_projection * u_modelView * vec4(a_position, 1.0);
    v_texCoord = a_texCoord;
    v_normal = a_normal;
}`;

// renderer.ts's fragmentMain, branch for branch.
const MESH_FS = /* glsl */ `#version 300 es
precision highp float;
precision highp int;
uniform vec3 u_lightDir;
uniform float u_alpha;
uniform vec3 u_fadeColor;
uniform bool u_hasTexture;
uniform bool u_solidColorMode;
uniform float u_ambient;
uniform float u_diffuseFactor;
uniform vec4 u_highlight;
uniform float u_plumbBobUiAmbient;
uniform float u_plumbBobUiDiffuse;
uniform uint u_debugMode;
uniform uint u_idType;
uniform uint u_objectId;
uniform uint u_subObjectId;
uniform sampler2D u_tex;
in vec2 v_texCoord;
in vec3 v_normal;
layout(location = 0) out uint o_idType;
layout(location = 1) out uint o_objectId;
layout(location = 2) out uint o_subObjectId;
layout(location = 3) out vec4 o_color;
vec4 shade() {
    if (u_debugMode == 1u) return vec4(v_texCoord.x, v_texCoord.y, 0.0, 1.0);
    if (u_debugMode == 2u) {
        vec2 uv = v_texCoord * 8.0;
        int cx = int(floor(uv.x));
        int cy = int(floor(uv.y));
        float c = float((cx + cy) % 2);
        return vec4(c, c, c, 1.0);
    }
    if (u_debugMode == 3u) return vec4(1.0, 0.0, 0.0, 1.0);
    if (u_debugMode == 4u) {
        if (u_hasTexture) {
            vec4 t = textureLod(u_tex, v_texCoord, 0.0);
            return vec4(t.rgb, t.a * u_alpha);
        }
        return vec4(1.0, 0.0, 1.0, 1.0);
    }
    if (u_debugMode == 5u) return vec4(normalize(v_normal) * 0.5 + 0.5, 1.0);
    if (u_debugMode == 6u) {
        float diffuse = max(dot(normalize(v_normal), normalize(u_lightDir)), 0.0);
        float light = u_ambient + u_diffuseFactor * diffuse;
        if (u_hasTexture) return vec4(vec3(light), u_alpha);
        return vec4(vec3(0.85, 0.25, 0.25) * light, u_alpha);
    }
    if (u_solidColorMode) {
        float diffuse = max(dot(normalize(v_normal), normalize(u_lightDir)), 0.0);
        float light = clamp(u_plumbBobUiAmbient + u_plumbBobUiDiffuse * diffuse, 0.0, 1.0);
        return vec4(u_fadeColor * light, u_alpha);
    }
    float diffuse = max(dot(normalize(v_normal), normalize(u_lightDir)), 0.0);
    float light = u_ambient + u_diffuseFactor * diffuse;
    vec4 color;
    if (u_hasTexture) {
        vec4 t = textureLod(u_tex, v_texCoord, 0.0);
        color = vec4(t.rgb * light, t.a * u_alpha);
    } else {
        color = vec4(vec3(0.7, 0.7, 0.8) * light, u_alpha);
    }
    if (u_highlight.a > 0.0) color = vec4(mix(color.rgb, u_highlight.rgb, u_highlight.a), color.a);
    return color;
}
void main() {
    o_idType = u_idType;
    o_objectId = u_objectId;
    o_subObjectId = u_subObjectId;
    o_color = shade();
}`;

const QUAD_VS = /* glsl */ `#version 300 es
precision highp float;
layout(location = 0) in vec3 a_position;
void main() { gl_Position = vec4(a_position, 1.0); }`;

// renderer.ts's QUAD_DUAL_WGSL: the fade colour, and the pick layers cleared to nothing.
const QUAD_FS = /* glsl */ `#version 300 es
precision highp float;
uniform float u_alpha;
uniform vec3 u_fadeColor;
layout(location = 0) out uint o_idType;
layout(location = 1) out uint o_objectId;
layout(location = 2) out uint o_subObjectId;
layout(location = 3) out vec4 o_color;
void main() {
    o_idType = 0u;
    o_objectId = 0u;
    o_subObjectId = 0u;
    o_color = vec4(u_fadeColor, u_alpha);
}`;

const FADE_SENTINEL = -1;

type Program = { program: WebGLProgram; u: Record<string, WebGLUniformLocation | null> };

/** A texture handed to the loader: the GL texture inside can be remade after a lost context. */
interface GlTexture {
    readonly glTexture: true;
    url: string;
    texture: WebGLTexture | null;
}

function isGlTexture(t: unknown): t is GlTexture {
    return typeof t === 'object' && t !== null && (t as GlTexture).glTexture === true;
}

function perspective(fov: number, aspect: number, near: number, far: number): Float32Array {
    const f = 1.0 / Math.tan(fov * Math.PI / 360);
    const nf = 1 / (near - far);
    return new Float32Array([f / aspect, 0, 0, 0, 0, f, 0, 0, 0, 0, (far + near) * nf, -1, 0, 0, 2 * far * near * nf, 0]);
}

function lookAt(ex: number, ey: number, ez: number, cx: number, cy: number, cz: number, ux: number, uy: number, uz: number): Float32Array {
    let fx = cx - ex, fy = cy - ey, fz = cz - ez;
    const fl = Math.sqrt(fx * fx + fy * fy + fz * fz);
    fx /= fl; fy /= fl; fz /= fl;
    let sx = fy * uz - fz * uy, sy = fz * ux - fx * uz, sz = fx * uy - fy * ux;
    const sl = Math.sqrt(sx * sx + sy * sy + sz * sz);
    sx /= sl; sy /= sl; sz /= sl;
    const uux = sy * fz - sz * fy, uuy = sz * fx - sx * fz, uuz = sx * fy - sy * fx;
    return new Float32Array([
        sx, uux, -fx, 0, sy, uuy, -fy, 0, sz, uuz, -fz, 0,
        -(sx * ex + sy * ey + sz * ez), -(uux * ex + uuy * ey + uuz * ez), fx * ex + fy * ey + fz * ez, 1,
    ]);
}

function meshVertexUv(mesh: MeshData, i: number): { x: number; y: number } {
    const uvs = mesh.uvs;
    if (i < uvs.length) return uvs[i] ?? { x: 0, y: 0 };
    const src = mesh.blendBindings[i - uvs.length]?.otherVertexIndex;
    if (src !== undefined && src >= 0 && src < uvs.length) return uvs[src] ?? { x: 0, y: 0 };
    return { x: 0, y: 0 };
}

function noGpuCompute(): never {
    throw new Error('GlRenderer: WebGL 2 has no compute shaders; animation and deformation run on the CPU');
}

export class GlRenderer implements VitaMooRenderer {
    readonly backend = 'webgl' as const;
    private static diamondMesh: MeshData | null = null;

    private gl!: WebGL2RenderingContext;
    private meshProgram!: Program;
    private quadProgram!: Program;
    private meshVao!: WebGLVertexArrayObject;
    private quadVao!: WebGLVertexArrayObject;
    private vertexBuffer!: WebGLBuffer;
    private quadBuffer!: WebGLBuffer;
    private whiteTexture!: WebGLTexture;
    private indexBuffers = new WeakMap<MeshData, { buffer: WebGLBuffer; count: number; type: number }>();
    private textures = new Set<GlTexture>();
    private frame: { fbo: WebGLFramebuffer; color: WebGLTexture; picks: WebGLTexture[]; depth: WebGLRenderbuffer; w: number; h: number } | null = null;
    private inPass = false;
    private lost = false;

    private viewport = { x: 0, y: 0, w: 0, h: 0 };
    private proj = new Float32Array(16);
    private modelView = new Float32Array(16);
    private lightDir = new Float32Array([0, 1, 0]);
    private alpha = 1.0;
    private fadeColor = new Float32Array([FADE_SENTINEL, FADE_SENTINEL, FADE_SENTINEL]);
    private ambient = 0.25;
    private diffuseFactor = 0.75;
    private plumbBobUiAmbient = 0.25;
    private plumbBobUiDiffuse = 1.0;
    private highlight = new Float32Array([0, 0, 0, 0]);
    private cullingEnabled = true;
    private debugSliceMode = 0;
    private plumbBobMeshes: MeshData[] | null = null;
    private plumbBobScale = 1;
    private meshSolidVertexPass = false;
    private errorCounts = new Map<string, number>();
    private framesSinceErrorCheck = 0;

    private constructor(private readonly canvas: HTMLCanvasElement, private readonly options: RendererCreateOptions = {}) {}

    static async create(canvas: HTMLCanvasElement, options?: RendererCreateOptions): Promise<GlRenderer> {
        const r = new GlRenderer(canvas, options ?? {});
        r.init();
        return r;
    }

    private get verbose(): boolean {
        return this.options.verbose === true;
    }

    private init(): void {
        const gl = this.canvas.getContext('webgl2', {
            alpha: false,
            antialias: false,
            depth: false,
            stencil: false,
            preserveDrawingBuffer: false,
            powerPreference: 'high-performance',
        });
        if (!gl) throw new Error('WebGL 2 is not available');
        this.gl = gl;
        this.createResources();
        this.canvas.addEventListener('webglcontextlost', (e) => {
            e.preventDefault();
            this.lost = true;
            this.frame = null;
            console.warn('[GlRenderer] WebGL context lost; waiting for the browser to give it back');
        });
        this.canvas.addEventListener('webglcontextrestored', () => {
            console.warn('[GlRenderer] WebGL context restored; making shaders, buffers and textures again');
            try {
                this.indexBuffers = new WeakMap();
                this.createResources();
                for (const t of this.textures) {
                    t.texture = null;
                    void this.upload(t);
                }
                this.lost = false;
            } catch (e) {
                console.error('[GlRenderer] could not start again after the context came back:', e);
            }
        });
        if (this.verbose) {
            console.log('[GlRenderer] WebGL 2', {
                maxTextureSize: gl.getParameter(gl.MAX_TEXTURE_SIZE),
                maxDrawBuffers: gl.getParameter(gl.MAX_DRAW_BUFFERS),
                maxColorAttachments: gl.getParameter(gl.MAX_COLOR_ATTACHMENTS),
            });
        }
    }

    private createResources(): void {
        const gl = this.gl;
        // Four colour layers, as the WebGPU pass: WebGL 2 promises only four draw buffers.
        const maxDrawBuffers = gl.getParameter(gl.MAX_DRAW_BUFFERS) as number;
        if (maxDrawBuffers < 4) throw new Error(`WebGL 2: need 4 draw buffers for the pick layers (got ${maxDrawBuffers})`);
        gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false);
        gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false);
        gl.pixelStorei(gl.UNPACK_COLORSPACE_CONVERSION_WEBGL, gl.NONE);
        this.meshProgram = this.program(MESH_VS, MESH_FS);
        this.quadProgram = this.program(QUAD_VS, QUAD_FS);
        this.vertexBuffer = gl.createBuffer()!;
        this.meshVao = gl.createVertexArray()!;
        gl.bindVertexArray(this.meshVao);
        gl.bindBuffer(gl.ARRAY_BUFFER, this.vertexBuffer);
        gl.enableVertexAttribArray(0);
        gl.vertexAttribPointer(0, 3, gl.FLOAT, false, 32, 0);
        gl.enableVertexAttribArray(1);
        gl.vertexAttribPointer(1, 3, gl.FLOAT, false, 32, 12);
        gl.enableVertexAttribArray(2);
        gl.vertexAttribPointer(2, 2, gl.FLOAT, false, 32, 24);
        this.quadBuffer = gl.createBuffer()!;
        this.quadVao = gl.createVertexArray()!;
        gl.bindVertexArray(this.quadVao);
        gl.bindBuffer(gl.ARRAY_BUFFER, this.quadBuffer);
        gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 0, 1, -1, 0, 1, 1, 0, -1, -1, 0, 1, 1, 0, -1, 1, 0]), gl.STATIC_DRAW);
        gl.enableVertexAttribArray(0);
        gl.vertexAttribPointer(0, 3, gl.FLOAT, false, 12, 0);
        gl.bindVertexArray(null);
        this.whiteTexture = gl.createTexture()!;
        gl.bindTexture(gl.TEXTURE_2D, this.whiteTexture);
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array([255, 255, 255, 255]));
        this.frame = null;
        if (this.viewport.w > 0 && this.viewport.h > 0) this.makeFrame(this.viewport.w, this.viewport.h);
    }

    private program(vs: string, fs: string): Program {
        const gl = this.gl;
        const compile = (type: number, src: string) => {
            const s = gl.createShader(type)!;
            gl.shaderSource(s, src);
            gl.compileShader(s);
            if (!gl.getShaderParameter(s, gl.COMPILE_STATUS) && !gl.isContextLost()) {
                throw new Error(`GlRenderer: shader: ${gl.getShaderInfoLog(s)}`);
            }
            return s;
        };
        const program = gl.createProgram()!;
        gl.attachShader(program, compile(gl.VERTEX_SHADER, vs));
        gl.attachShader(program, compile(gl.FRAGMENT_SHADER, fs));
        gl.linkProgram(program);
        if (!gl.getProgramParameter(program, gl.LINK_STATUS) && !gl.isContextLost()) {
            throw new Error(`GlRenderer: program: ${gl.getProgramInfoLog(program)}`);
        }
        const u: Record<string, WebGLUniformLocation | null> = {};
        const n = gl.getProgramParameter(program, gl.ACTIVE_UNIFORMS) as number;
        for (let i = 0; i < n; i++) {
            const name = gl.getActiveUniform(program, i)!.name;
            u[name] = gl.getUniformLocation(program, name);
        }
        return { program, u };
    }

    /** The offscreen frame: colour, three r32ui pick layers, depth. */
    private makeFrame(w: number, h: number): void {
        const gl = this.gl;
        if (this.frame) {
            gl.deleteFramebuffer(this.frame.fbo);
            gl.deleteTexture(this.frame.color);
            for (const t of this.frame.picks) gl.deleteTexture(t);
            gl.deleteRenderbuffer(this.frame.depth);
            this.frame = null;
        }
        const maxSize = gl.getParameter(gl.MAX_RENDERBUFFER_SIZE) as number;
        if (w > maxSize || h > maxSize) {
            console.warn(`[GlRenderer] viewport ${w}x${h} is larger than MAX_RENDERBUFFER_SIZE ${maxSize}; clamped`);
            w = Math.min(w, maxSize);
            h = Math.min(h, maxSize);
        }
        const tex = (internal: number, format: number, type: number) => {
            const t = gl.createTexture()!;
            gl.bindTexture(gl.TEXTURE_2D, t);
            gl.texImage2D(gl.TEXTURE_2D, 0, internal, w, h, 0, format, type, null);
            gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.NEAREST);
            gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.NEAREST);
            return t;
        };
        const picks = [0, 1, 2].map(() => tex(gl.R32UI, gl.RED_INTEGER, gl.UNSIGNED_INT));
        const color = tex(gl.RGBA8, gl.RGBA, gl.UNSIGNED_BYTE);
        const depth = gl.createRenderbuffer()!;
        gl.bindRenderbuffer(gl.RENDERBUFFER, depth);
        gl.renderbufferStorage(gl.RENDERBUFFER, gl.DEPTH_COMPONENT24, w, h);
        const fbo = gl.createFramebuffer()!;
        gl.bindFramebuffer(gl.FRAMEBUFFER, fbo);
        picks.forEach((t, i) => gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0 + i, gl.TEXTURE_2D, t, 0));
        gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT3, gl.TEXTURE_2D, color, 0);
        gl.framebufferRenderbuffer(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.RENDERBUFFER, depth);
        gl.drawBuffers([gl.COLOR_ATTACHMENT0, gl.COLOR_ATTACHMENT1, gl.COLOR_ATTACHMENT2, gl.COLOR_ATTACHMENT3]);
        const status = gl.checkFramebufferStatus(gl.FRAMEBUFFER);
        gl.bindFramebuffer(gl.FRAMEBUFFER, null);
        if (status !== gl.FRAMEBUFFER_COMPLETE) {
            console.error(`[GlRenderer] offscreen frame ${w}x${h} incomplete (0x${status.toString(16)}); nothing will draw`);
            return;
        }
        this.frame = { fbo, color, picks, depth, w, h };
    }

    setViewport(x: number, y: number, w: number, h: number): void {
        this.viewport = { x, y, w, h };
        if (this.lost) return;
        if (w > 0 && h > 0) this.makeFrame(w, h);
        else this.frame = null;
    }

    getTextureFactory(): { createTextureFromUrl(url: string): Promise<TextureHandle> } {
        return {
            createTextureFromUrl: async (url: string) => {
                const t: GlTexture = { glTexture: true, url, texture: null };
                await this.upload(t);
                this.textures.add(t);
                return t as unknown as TextureHandle;
            },
        };
    }

    private async upload(t: GlTexture): Promise<void> {
        const bitmap = await decodeTextureImage(t.url);
        const gl = this.gl;
        if (gl.isContextLost()) {
            bitmap.close();
            return;
        }
        const maxSize = gl.getParameter(gl.MAX_TEXTURE_SIZE) as number;
        if (bitmap.width > maxSize || bitmap.height > maxSize) {
            console.warn(`[GlRenderer] texture ${t.url} is ${bitmap.width}x${bitmap.height}, more than MAX_TEXTURE_SIZE ${maxSize}`);
        }
        const texture = gl.createTexture()!;
        gl.bindTexture(gl.TEXTURE_2D, texture);
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, gl.RGBA, gl.UNSIGNED_BYTE, bitmap);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
        if (this.verbose) console.log('[GlRenderer] texture loaded', t.url, `${bitmap.width}x${bitmap.height}`);
        bitmap.close();
        t.texture = texture;
    }

    setDebugSlice(mode: number): void {
        this.debugSliceMode = Math.max(0, Math.min(MESH_FRAGMENT_DEBUG_MODE_MAX, Math.floor(Number(mode)) || 0));
    }

    /** As renderer.ts's _beginPass: depth and pick layers are cleared each pass, colour only when asked. */
    private beginPass(clearColor: [number, number, number, number] | null): boolean {
        // As _beginPass, which ends the pass before it first.
        if (this.inPass) this.endFrame();
        const gl = this.gl;
        if (this.lost || gl.isContextLost()) return false;
        if (!this.frame && this.canvas.width > 0 && this.canvas.height > 0 && this.viewport.w === 0) {
            this.setViewport(0, 0, this.canvas.width, this.canvas.height);
        }
        if (!this.frame) return false;
        gl.bindFramebuffer(gl.FRAMEBUFFER, this.frame.fbo);
        gl.viewport(0, 0, this.frame.w, this.frame.h);
        gl.disable(gl.SCISSOR_TEST);
        gl.depthMask(true);
        gl.clearBufferuiv(gl.COLOR, 0, new Uint32Array([0, 0, 0, 0]));
        gl.clearBufferuiv(gl.COLOR, 1, new Uint32Array([0, 0, 0, 0]));
        gl.clearBufferuiv(gl.COLOR, 2, new Uint32Array([0, 0, 0, 0]));
        if (clearColor) gl.clearBufferfv(gl.COLOR, 3, new Float32Array(clearColor));
        gl.clearBufferfi(gl.DEPTH_STENCIL, 0, 1, 0);
        this.inPass = true;
        return true;
    }

    clear(r = 0, g = 0, b = 0): void {
        this.beginPass([r, g, b, 1]);
    }

    fadeScreen(r = 0, g = 0, b = 0, alpha = 0.3): void {
        if (!this.beginPass(null)) return;
        const gl = this.gl;
        const p = this.quadProgram;
        gl.useProgram(p.program);
        gl.uniform1f(p.u.u_alpha, alpha);
        gl.uniform3f(p.u.u_fadeColor, r, g, b);
        // As the WebGPU quad pipeline: depth always passes, and is not written.
        gl.enable(gl.DEPTH_TEST);
        gl.depthFunc(gl.ALWAYS);
        gl.depthMask(false);
        gl.disable(gl.CULL_FACE);
        gl.disable(gl.BLEND);
        gl.bindVertexArray(this.quadVao);
        gl.drawArrays(gl.TRIANGLES, 0, 6);
        gl.bindVertexArray(null);
        gl.depthMask(true);
    }

    setCamera(fov: number, aspect: number, near: number, far: number, eyeX: number, eyeY: number, eyeZ: number, targetX = 0, targetY = 0.5, targetZ = 0): void {
        this.proj.set(perspective(fov, aspect, near, far));
        this.modelView.set(lookAt(eyeX, eyeY, eyeZ, targetX, targetY, targetZ, 0, 1, 0));
        const lx = eyeX - targetX, ly = eyeY - targetY + 0.5, lz = eyeZ - targetZ;
        const ll = Math.sqrt(lx * lx + ly * ly + lz * lz) || 1;
        this.lightDir[0] = lx / ll;
        this.lightDir[1] = ly / ll;
        this.lightDir[2] = lz / ll;
    }

    setCulling(enable: boolean): void {
        this.cullingEnabled = enable;
    }

    setPlumbBobMeshes(meshes: MeshData[] | null): void {
        this.plumbBobMeshes = meshes?.length ? meshes : null;
    }

    setPlumbBobScale(scale: number): void {
        this.plumbBobScale = scale;
    }

    setPlumbBobUiLighting(ambient: number, diffuse: number): void {
        this.plumbBobUiAmbient = Math.max(0, ambient);
        this.plumbBobUiDiffuse = Math.max(0, diffuse);
    }

    setSceneLighting(ambient: number, diffuseFactor: number): void {
        this.ambient = Math.max(0, ambient);
        this.diffuseFactor = Math.max(0, diffuseFactor);
    }

    setHighlight(r: number, g: number, b: number, a: number): void {
        this.highlight[0] = r;
        this.highlight[1] = g;
        this.highlight[2] = b;
        this.highlight[3] = Math.max(0, a);
    }

    /** Copy the frame's colour to the canvas, and say what WebGL refused, now and then. */
    endFrame(): void {
        const gl = this.gl;
        if (!this.inPass || !this.frame || this.lost || gl.isContextLost()) {
            this.inPass = false;
            return;
        }
        this.inPass = false;
        gl.bindFramebuffer(gl.READ_FRAMEBUFFER, this.frame.fbo);
        gl.readBuffer(gl.COLOR_ATTACHMENT3);
        gl.bindFramebuffer(gl.DRAW_FRAMEBUFFER, null);
        const { x, y, w, h } = this.viewport;
        const top = this.canvas.height - y - h;
        gl.blitFramebuffer(0, 0, this.frame.w, this.frame.h, x, top, x + w, top + h, gl.COLOR_BUFFER_BIT, gl.NEAREST);
        gl.bindFramebuffer(gl.FRAMEBUFFER, null);
        // getError waits for the GPU, so only every 120 frames.
        if (++this.framesSinceErrorCheck >= 120) {
            this.framesSinceErrorCheck = 0;
            for (let e = gl.getError(), n = 0; e !== gl.NO_ERROR && n < 8; e = gl.getError(), n++) {
                if (e === gl.CONTEXT_LOST_WEBGL) break;
                this.reportError(`WebGL error 0x${e.toString(16)} while drawing`);
            }
        }
    }

    private reportError(message: string): void {
        const n = (this.errorCounts.get(message) ?? 0) + 1;
        this.errorCounts.set(message, n);
        if (n === 1 || Math.log10(n) % 1 === 0) console.error(`[GlRenderer] ${message}${n > 1 ? ` (seen ${n} times)` : ''}`);
    }

    private indexBufferFor(mesh: MeshData, vertexCount: number): { buffer: WebGLBuffer; count: number; type: number } {
        const known = this.indexBuffers.get(mesh);
        if (known) return known;
        const gl = this.gl;
        const count = mesh.faces.length * 3;
        const wide = vertexCount > 65535;
        const idx = wide ? new Uint32Array(count) : new Uint16Array(count);
        mesh.faces.forEach((f, i) => {
            idx[i * 3] = f.a;
            idx[i * 3 + 1] = f.b;
            idx[i * 3 + 2] = f.c;
        });
        const buffer = gl.createBuffer()!;
        gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, buffer);
        gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, idx, gl.STATIC_DRAW);
        const entry = { buffer, count, type: wide ? gl.UNSIGNED_INT : gl.UNSIGNED_SHORT };
        this.indexBuffers.set(mesh, entry);
        return entry;
    }

    drawMesh(
        mesh: MeshData,
        vertices: Vec3[],
        normals: Vec3[],
        texture: TextureHandle | null = null,
        objectId?: { type: ObjectIdTypeT; objectId: number; subObjectId?: number },
    ): void {
        if (!this.inPass && !this.beginPass(null)) return;
        if (this.lost) return;
        const gl = this.gl;
        const glTex = isGlTexture(texture) ? texture.texture : null;
        if (texture != null && !isGlTexture(texture)) {
            this.reportError(`drawMesh "${mesh.name}": not a WebGL texture handle; drawn untextured`);
        }
        const vertexCount = vertices.length;
        const interleaved = new Float32Array(vertexCount * 8);
        for (let i = 0; i < vertexCount; i++) {
            const v = vertices[i];
            const n = normals[i];
            const uv = meshVertexUv(mesh, i);
            const o = i * 8;
            if (v && n) {
                interleaved[o] = v.x; interleaved[o + 1] = v.y; interleaved[o + 2] = v.z;
                interleaved[o + 3] = n.x; interleaved[o + 4] = n.y; interleaved[o + 5] = n.z;
            } else {
                interleaved[o + 4] = 1;
            }
            interleaved[o + 6] = uv.x;
            interleaved[o + 7] = uv.y;
        }
        const p = this.meshProgram;
        gl.useProgram(p.program);
        gl.uniformMatrix4fv(p.u.u_projection, false, this.proj);
        gl.uniformMatrix4fv(p.u.u_modelView, false, this.modelView);
        gl.uniform3fv(p.u.u_lightDir, this.lightDir);
        gl.uniform1f(p.u.u_alpha, this.alpha);
        const solid = glTex == null && this.meshSolidVertexPass;
        gl.uniform3f(p.u.u_fadeColor, solid ? this.fadeColor[0] : FADE_SENTINEL, solid ? this.fadeColor[1] : FADE_SENTINEL, solid ? this.fadeColor[2] : FADE_SENTINEL);
        gl.uniform1i(p.u.u_hasTexture, glTex ? 1 : 0);
        gl.uniform1i(p.u.u_solidColorMode, solid ? 1 : 0);
        gl.uniform1f(p.u.u_ambient, this.ambient);
        gl.uniform1f(p.u.u_diffuseFactor, this.diffuseFactor);
        gl.uniform4fv(p.u.u_highlight, this.highlight);
        gl.uniform1f(p.u.u_plumbBobUiAmbient, this.plumbBobUiAmbient);
        gl.uniform1f(p.u.u_plumbBobUiDiffuse, this.plumbBobUiDiffuse);
        gl.uniform1ui(p.u.u_debugMode, this.debugSliceMode >>> 0);
        gl.uniform1ui(p.u.u_idType, (objectId?.type ?? 0) >>> 0);
        gl.uniform1ui(p.u.u_objectId, (objectId?.objectId ?? 0) >>> 0);
        gl.uniform1ui(p.u.u_subObjectId, (objectId?.subObjectId ?? 0) >>> 0);
        gl.activeTexture(gl.TEXTURE0);
        gl.bindTexture(gl.TEXTURE_2D, glTex ?? this.whiteTexture);
        gl.uniform1i(p.u.u_tex, 0);
        // As the WebGPU mesh pipelines: depth less-equal and written, back faces culled (ccw front), no blending.
        gl.enable(gl.DEPTH_TEST);
        gl.depthFunc(gl.LEQUAL);
        gl.depthMask(true);
        gl.disable(gl.BLEND);
        if (this.cullingEnabled) {
            gl.enable(gl.CULL_FACE);
            gl.cullFace(gl.BACK);
            gl.frontFace(gl.CCW);
        } else {
            gl.disable(gl.CULL_FACE);
        }
        gl.bindVertexArray(this.meshVao);
        gl.bindBuffer(gl.ARRAY_BUFFER, this.vertexBuffer);
        gl.bufferData(gl.ARRAY_BUFFER, interleaved, gl.STREAM_DRAW);
        const ib = this.indexBufferFor(mesh, vertexCount);
        gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, ib.buffer);
        gl.drawElements(gl.TRIANGLES, ib.count, ib.type, 0);
        gl.bindVertexArray(null);
    }

    drawDiamond(
        x: number, y: number, z: number,
        size: number, rotY: number,
        r: number, g: number, b: number, alpha = 1.0,
        objectId?: { type: ObjectIdTypeT; objectId: number; subObjectId?: number },
        cancelBoneWorldRotation?: Quat,
    ): void {
        const effectiveSize = size * this.plumbBobScale;
        const meshes = this.plumbBobMeshes?.length
            ? this.plumbBobMeshes
            : [(GlRenderer.diamondMesh ??= createDiamondMesh(1, 6))];
        const savedAlpha = this.alpha;
        const savedFade = new Float32Array(this.fadeColor);
        this.alpha = alpha;
        this.fadeColor[0] = r;
        this.fadeColor[1] = g;
        this.fadeColor[2] = b;
        this.meshSolidVertexPass = true;
        try {
            for (const mesh of meshes) {
                const { vertices, normals } = cancelBoneWorldRotation
                    ? transformMeshUpright(mesh, x, y, z, cancelBoneWorldRotation, rotY, effectiveSize)
                    : transformMesh(mesh, x, y, z, rotY, effectiveSize);
                this.drawMesh(mesh, vertices, normals, null, objectId);
            }
        } finally {
            this.meshSolidVertexPass = false;
        }
        this.alpha = savedAlpha;
        this.fadeColor.set(savedFade);
    }

    async readObjectIdAt(screenX: number, screenY: number): Promise<{ type: number; objectId: number; subObjectId: number }> {
        const none = { type: ObjectIdType.NONE, objectId: 0, subObjectId: 0 };
        const gl = this.gl;
        if (!this.frame || this.lost || gl.isContextLost()) return none;
        const { w, h } = this.frame;
        const x = Math.max(0, Math.min(w - 1, Math.floor(screenX) - this.viewport.x));
        const yTop = Math.max(0, Math.min(h - 1, Math.floor(screenY) - this.viewport.y));
        // GL rows count from the bottom.
        const y = h - 1 - yTop;
        gl.bindFramebuffer(gl.READ_FRAMEBUFFER, this.frame.fbo);
        const px = new Uint32Array(4);
        const read = (i: number) => {
            gl.readBuffer(gl.COLOR_ATTACHMENT0 + i);
            gl.readPixels(x, y, 1, 1, gl.RGBA_INTEGER, gl.UNSIGNED_INT, px);
            return px[0];
        };
        const type = read(0);
        const objectId = read(1);
        const subObjectId = read(2);
        gl.bindFramebuffer(gl.READ_FRAMEBUFFER, null);
        return { type, objectId, subObjectId };
    }

    getGpuCharacterPipelineCaps(): GpuCharacterPipelineCaps {
        return { animation: false, deformation: false, rasterization: true };
    }

    getGpuLimits(): ReturnType<VitaMooRenderer['getGpuLimits']> {
        return {
            maxBufferSize: 0,
            maxStorageBufferBindingSize: 0,
            maxUniformBufferBindingSize: 0,
            maxComputeInvocationsPerWorkgroup: 0,
            maxComputeWorkgroupSizeX: 0,
            maxComputeWorkgroupsPerDimension: 0,
        };
    }

    // GPU compute: never called, since the caps above send animation and deformation to the CPU.
    getDevice(): GPUDevice { return noGpuCompute(); }
    getQueue(): GPUQueue { return noGpuCompute(); }
    getGpuSkillCache(): ReturnType<VitaMooRenderer['getGpuSkillCache']> { return null; }
    createComputeEncoder(): GPUCommandEncoder { return noGpuCompute(); }
    submitComputeEncoder(): void { noGpuCompute(); }
    encodeMultiPracticeGpuInit(): boolean { return false; }
    encodeMultiPracticeGpuApply(): boolean { return false; }
    encodeMultiPracticeGpuPropagate(): boolean { return false; }
    encodeDeformMeshGpu(): GPUBuffer | null { return null; }
    deformedOutputBytes(): number { return 0; }
    createDeformedOutputBuffer(): GPUBuffer { return noGpuCompute(); }
    encodeWorldTransformGpu(): void { noGpuCompute(); }
    drawMeshFromGpuDeformed(): void { noGpuCompute(); }
    getTapBuffer(): GPUBuffer { return noGpuCompute(); }
    async readbackTap(): Promise<Float32Array | null> { return null; }
}
