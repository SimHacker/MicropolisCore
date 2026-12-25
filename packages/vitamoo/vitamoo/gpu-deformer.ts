// GPU compute deformation: skinning, blends and the world transform in one dispatch.
//
// Matches the CPU deformMesh in skeleton.ts, followed by the stage's world transform:
//   Bone:   each vertex is moved by its bone's world transform (bound and blended
//           vertices alike; a vertex no binding covers stays at rest)
//   Blend:  each blend binding lerps its blended vertex into a bound vertex, in
//           binding order, each from the result of the last
//   World:  optional pre-rotation about a pivot, uniform scale, body direction and
//           position (see gpu-world-transform.ts for the same transform on its own)
//
// One thread per vertex. A bound vertex's thread works out the blended vertices that
// land on it from their own bones, so no thread waits on another and a mesh takes a
// single dispatch however many bones and blends it has.

/// <reference types="@webgpu/types" />

import type { CachedMeshGpuData } from './gpu-mesh-cache.js';
import type { GpuInstrumentationCallbacks } from '@hyperties/render-core/webgpu';
import { BindGroupCache, type GpuUniformArena } from '@hyperties/render-core/webgpu';
import type { WorldTransformParams } from './gpu-world-transform.js';

const WORKGROUP_SIZE = 64;
const PARAMS_SIZE = 96;

const DEFORM_WGSL = `
// Bone transforms: flat array<f32>, 8 floats per bone (px py pz rx ry rz rw pad),
// the packBoneTransforms layout. Flat reads keep the 32-byte stride (a vec3f member
// would align to 16 and make it 48).
const BONE_STRIDE = 8u;
const NO_BONE = 0xffffffffu;

struct Params {
    vertexCount: u32,
    applyWorld: u32,
    preActive: u32,
    _pad0: u32,
    bodyRotCos: f32,
    bodyRotSin: f32,
    bodyX: f32,
    bodyZ: f32,
    pivotY: f32,
    preTransX: f32,
    preTransZ: f32,
    scale: f32,
    preRot0: f32, preRot1: f32, preRot2: f32,
    preRot3: f32, preRot4: f32, preRot5: f32,
    preRot6: f32, preRot7: f32, preRot8: f32,
    _pad1: f32, _pad2: f32, _pad3: f32,
}

@group(0) @binding(0) var<storage, read> restPositions: array<f32>;
@group(0) @binding(1) var<storage, read> restNormals: array<f32>;
@group(0) @binding(2) var<storage, read> boneTransforms: array<f32>;
// x: bone, y: first blend entry, z: blend entry count
@group(0) @binding(3) var<storage, read> vertexSkin: array<vec4u>;
// x: blended vertex, y: weight bits
@group(0) @binding(4) var<storage, read> blendEntries: array<vec2u>;
@group(0) @binding(5) var<storage, read_write> outDeformed: array<f32>;
@group(0) @binding(6) var<uniform> params: Params;

// q v q*, as CPU quatRotateVec3 computes it, in closed form (exact for any q, unit or not).
fn quatRotate(q: vec4f, v: vec3f) -> vec3f {
    let u = q.xyz;
    return (q.w * q.w - dot(u, u)) * v + 2.0 * dot(u, v) * u + 2.0 * q.w * cross(u, v);
}

struct PosNorm { p: vec3f, n: vec3f, }

fn skinned(vi: u32) -> PosNorm {
    let o = vi * 3u;
    let rp = vec3f(restPositions[o], restPositions[o + 1u], restPositions[o + 2u]);
    let rn = vec3f(restNormals[o], restNormals[o + 1u], restNormals[o + 2u]);
    let bone = vertexSkin[vi].x;
    if (bone == NO_BONE) { return PosNorm(rp, rn); }
    let b = bone * BONE_STRIDE;
    let bp = vec3f(boneTransforms[b], boneTransforms[b + 1u], boneTransforms[b + 2u]);
    let br = vec4f(boneTransforms[b + 3u], boneTransforms[b + 4u], boneTransforms[b + 5u], boneTransforms[b + 6u]);
    return PosNorm(bp + quatRotate(br, rp), quatRotate(br, rn));
}

@compute @workgroup_size(${WORKGROUP_SIZE})
fn deformMain(@builtin(global_invocation_id) gid: vec3u) {
    let vi = gid.x;
    if (vi >= params.vertexCount) { return; }

    var v = skinned(vi);
    let skin = vertexSkin[vi];
    for (var k = 0u; k < skin.z; k++) {
        let e = blendEntries[skin.y + k];
        let w = bitcast<f32>(e.y);
        let b = skinned(e.x);
        if (w >= 1.0) {
            v = b;
        } else {
            let ow = 1.0 - w;
            v = PosNorm(ow * v.p + w * b.p, normalize(ow * v.n + w * b.n));
        }
    }

    var p = v.p;
    var n = v.n;
    if (params.applyWorld != 0u) {
        if (params.preActive != 0u) {
            let r0 = vec3f(params.preRot0, params.preRot1, params.preRot2);
            let r1 = vec3f(params.preRot3, params.preRot4, params.preRot5);
            let r2 = vec3f(params.preRot6, params.preRot7, params.preRot8);
            let rel = vec3f(p.x, p.y - params.pivotY, p.z);
            p = vec3f(dot(r0, rel) + params.preTransX, dot(r1, rel) + params.pivotY, dot(r2, rel) + params.preTransZ);
            n = vec3f(dot(r0, n), dot(r1, n), dot(r2, n));
        }
        p *= params.scale;
        let c = params.bodyRotCos;
        let s = params.bodyRotSin;
        p = vec3f(p.x * c - p.z * s + params.bodyX, p.y, p.x * s + p.z * c + params.bodyZ);
        n = vec3f(n.x * c - n.z * s, n.y, n.x * s + n.z * c);
    }

    let o = vi * 6u;
    outDeformed[o]      = p.x;
    outDeformed[o + 1u] = p.y;
    outDeformed[o + 2u] = p.z;
    outDeformed[o + 3u] = n.x;
    outDeformed[o + 4u] = n.y;
    outDeformed[o + 5u] = n.z;
}
`;

export class GpuDeformer {
    private device: GPUDevice;
    private readonly bindGroups = new BindGroupCache();
    private pipeline: GPUComputePipeline;
    private bindGroupLayout: GPUBindGroupLayout;
    private readonly paramBytes = new ArrayBuffer(PARAMS_SIZE);
    private readonly paramU32 = new Uint32Array(this.paramBytes);
    private readonly paramF32 = new Float32Array(this.paramBytes);

    constructor(device: GPUDevice, _instrumentation?: GpuInstrumentationCallbacks) {
        this.device = device;
        const storage = (type: GPUBufferBindingType) =>
            ({ visibility: GPUShaderStage.COMPUTE, buffer: { type } });
        this.bindGroupLayout = device.createBindGroupLayout({
            entries: [
                { binding: 0, ...storage('read-only-storage') },
                { binding: 1, ...storage('read-only-storage') },
                { binding: 2, ...storage('read-only-storage') },
                { binding: 3, ...storage('read-only-storage') },
                { binding: 4, ...storage('read-only-storage') },
                { binding: 5, ...storage('storage') },
                { binding: 6, ...storage('uniform') },
            ],
        });
        this.pipeline = device.createComputePipeline({
            layout: device.createPipelineLayout({ bindGroupLayouts: [this.bindGroupLayout] }),
            compute: { module: device.createShaderModule({ code: DEFORM_WGSL }), entryPoint: 'deformMain' },
        });
    }

    /** Workgroups one mesh's dispatch takes. */
    static workgroups(cached: CachedMeshGpuData): number {
        return Math.ceil(cached.vertexCount / WORKGROUP_SIZE);
    }

    /**
     * Encode the deformation of one mesh by one skeleton into `deformedOutput`
     * (6 floats a vertex). With `world`, the vertices come out in world space;
     * without, in the skeleton's space, as CPU deformMesh gives them.
     */
    encode(
        encoder: GPUCommandEncoder,
        cached: CachedMeshGpuData,
        boneTransformBuffer: GPUBuffer,
        deformedOutput: GPUBuffer,
        arena: GpuUniformArena,
        world?: WorldTransformParams,
    ): void {
        const u = this.paramU32;
        const f = this.paramF32;
        u.fill(0);
        u[0] = cached.vertexCount;
        if (world) {
            u[1] = 1;
            u[2] = world.preActive ? 1 : 0;
            f[4] = world.bodyRotCos;
            f[5] = world.bodyRotSin;
            f[6] = world.bodyX;
            f[7] = world.bodyZ;
            f[8] = world.pivotY;
            f[9] = world.preTransX;
            f[10] = world.preTransZ;
            f[11] = world.scale;
            for (let i = 0; i < 9; i++) f[12 + i] = world.preRotation[i];
        }
        const slot = arena.acquire(PARAMS_SIZE);
        arena.write(slot, this.paramBytes);

        const device = this.device;
        const bindGroup = this.bindGroups.get(slot.key, [slot.buffer, cached, boneTransformBuffer, deformedOutput], () =>
            device.createBindGroup({
                layout: this.bindGroupLayout,
                entries: [
                    { binding: 0, resource: { buffer: cached.restPositions } },
                    { binding: 1, resource: { buffer: cached.restNormals } },
                    { binding: 2, resource: { buffer: boneTransformBuffer } },
                    { binding: 3, resource: { buffer: cached.vertexSkin } },
                    { binding: 4, resource: { buffer: cached.blendEntries } },
                    { binding: 5, resource: { buffer: deformedOutput } },
                    { binding: 6, resource: arena.binding(slot) },
                ],
            }));

        const pass = encoder.beginComputePass();
        pass.setPipeline(this.pipeline);
        pass.setBindGroup(0, bindGroup);
        pass.dispatchWorkgroups(GpuDeformer.workgroups(cached));
        pass.end();
    }
}
