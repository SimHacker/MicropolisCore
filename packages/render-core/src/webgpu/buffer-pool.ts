// Pre-allocated ring-buffer pools for per-draw GPU buffers.
//
// Instead of creating and destroying uniform and vertex buffers every draw call,
// we pre-allocate a pool of fixed-size buffers and cycle through them. The pool
// grows if more buffers are needed in a frame, and resets the cursor each frame.
// Buffers are never destroyed during normal operation — zero per-frame allocation
// after warmup.

/// <reference types="@webgpu/types" />

/**
 * A pool this big in one frame means a frame that never ends (no resetFrame), or far more draws
 * than any scene has: a 256-Sim stadium takes about 4,000 compute uniforms. Said on the console at
 * 32,768 buffers and at each doubling after.
 */
function warnGrowth(label: string, size: number): void {
    if (size >= 32768 && (size & (size - 1)) === 0) {
        console.warn(`[GpuPool] ${label}: ${size} buffers in one frame; is resetFrame called each frame?`);
    }
}

export class GpuUniformPool {
    private device: GPUDevice;
    private bufferSize: number;
    private usage: number;
    private pool: GPUBuffer[] = [];
    private cursor = 0;
    private label: string;

    constructor(device: GPUDevice, bufferSize: number, label: string, initialCapacity = 32) {
        this.device = device;
        this.bufferSize = bufferSize;
        this.usage = GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST;
        this.label = label;
        for (let i = 0; i < initialCapacity; i++) {
            this.pool.push(this._create(i));
        }
    }

    acquire(): GPUBuffer {
        if (this.cursor >= this.pool.length) {
            this.pool.push(this._create(this.pool.length));
            warnGrowth(this.label, this.pool.length);
        }
        return this.pool[this.cursor++];
    }

    resetFrame(): void {
        this.cursor = 0;
    }

    get allocated(): number { return this.pool.length; }
    get usedThisFrame(): number { return this.cursor; }

    private _create(index: number): GPUBuffer {
        return this.device.createBuffer({
            label: `pool:${this.label}[${index}]`,
            size: this.bufferSize,
            usage: this.usage,
        });
    }
}

export class GpuVertexBufferPool {
    private device: GPUDevice;
    private usage: number;
    private pool: { buffer: GPUBuffer; size: number }[] = [];
    private cursor = 0;
    private label: string;

    constructor(device: GPUDevice, label: string) {
        this.device = device;
        this.usage = GPUBufferUsage.VERTEX | GPUBufferUsage.COPY_DST;
        this.label = label;
    }

    acquire(byteSize: number): GPUBuffer {
        while (this.cursor < this.pool.length) {
            const entry = this.pool[this.cursor];
            if (entry.size >= byteSize) {
                this.cursor++;
                return entry.buffer;
            }
            entry.buffer.destroy();
            const buf = this._create(byteSize, this.cursor);
            entry.buffer = buf;
            entry.size = byteSize;
            this.cursor++;
            return buf;
        }
        const buf = this._create(byteSize, this.pool.length);
        this.pool.push({ buffer: buf, size: byteSize });
        warnGrowth(this.label, this.pool.length);
        this.cursor++;
        return buf;
    }

    resetFrame(): void {
        this.cursor = 0;
    }

    get allocated(): number { return this.pool.length; }
    get usedThisFrame(): number { return this.cursor; }

    private _create(size: number, index: number): GPUBuffer {
        return this.device.createBuffer({
            label: `pool:${this.label}[${index}]`,
            size,
            usage: this.usage,
        });
    }
}

/**
 * Bind groups kept between frames. Pool buffers come back in the same order every frame, so a draw
 * or dispatch usually binds exactly what it bound last frame: the bind group made then is used
 * again, keyed by one of its buffers, and made anew only when anything it binds is different.
 * Making bind groups by the thousand each frame costs more than the work they bind.
 */
export class BindGroupCache {
    private entries = new WeakMap<object, { deps: readonly unknown[]; group: GPUBindGroup }>();

    get(key: object, deps: readonly unknown[], make: () => GPUBindGroup): GPUBindGroup {
        const hit = this.entries.get(key);
        if (hit && hit.deps.length === deps.length && hit.deps.every((d, i) => d === deps[i])) return hit.group;
        const group = make();
        this.entries.set(key, { deps, group });
        return group;
    }
}

/** One view per texture, made once: createView each draw is garbage every frame. */
const textureViews = new WeakMap<GPUTexture, GPUTextureView>();
export function textureView(texture: GPUTexture): GPUTextureView {
    let view = textureViews.get(texture);
    if (!view) {
        view = texture.createView();
        textureViews.set(texture, view);
    }
    return view;
}
