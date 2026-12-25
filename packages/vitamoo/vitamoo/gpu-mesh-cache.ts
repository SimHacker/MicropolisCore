// GPU-resident static mesh data cache.
//
// Stores per-mesh data that does not change between frames:
//   - UVs (Float32Array, 2 floats/vertex)
//   - Index buffer (Uint16Array or Uint32Array)
//   - Rest positions and normals (GPU deformation input)
//   - Per-vertex skinning data (GPU deformation input): each vertex's bone, and the
//     blends that land on each bound vertex, so one thread deforms one vertex
//
// Keyed by MeshData object identity. Created lazily on first drawMesh;
// destroyed explicitly or when the cache is cleared.

/// <reference types="@webgpu/types" />

import type { MeshData, Vec2 } from './types.js';
import type { GpuInstrumentationCallbacks } from '@hyperties/render-core/webgpu';

/** Cache key + name map so mesh bone-binding indices match `packBoneTransforms` / skeleton order. */
export interface GpuMeshBoneBindContext {
    cacheKey: string;
    boneNameToSkeletonIndex: ReadonlyMap<string, number>;
}

/** Single-arg `getOrCreate(mesh)` uses raw mesh binding indices (only safe when they match skeleton order). */
export const GPU_MESH_RAW_BONE_BIND_CACHE_KEY = '__raw_mesh_bone_idx__';

function meshVertexUv(mesh: MeshData, vertexIndex: number): Vec2 {
    const uvs = mesh.uvs;
    if (vertexIndex < uvs.length) return uvs[vertexIndex] ?? { x: 0, y: 0 };
    const blendIdx = vertexIndex - uvs.length;
    const bb = mesh.blendBindings[blendIdx];
    const src = bb?.otherVertexIndex;
    if (src !== undefined && src >= 0 && src < uvs.length) return uvs[src] ?? { x: 0, y: 0 };
    return { x: 0, y: 0 };
}

export interface CachedMeshGpuData {
    uvBuffer: GPUBuffer;
    indexBuffer: GPUBuffer;
    indexCount: number;
    vertexCount: number;
    useUint32Index: boolean;
    restPositions: GPUBuffer;
    restNormals: GPUBuffer;
    /**
     * 4 u32 per vertex: skeleton bone index (NO_BONE: stays at rest), first entry in
     * `blendEntries`, number of entries, unused.
     */
    vertexSkin: GPUBuffer;
    /** 2 u32 per entry: the blended vertex index and its weight's f32 bits, in blend binding order. */
    blendEntries: GPUBuffer;
    blendEntryCount: number;
    boundVertexCount: number;
    /** Pre-allocated output buffer for GPU deformation (6 floats/vertex). Reused every frame. */
    deformedOutput: GPUBuffer;
}

/** Marks a vertex no bone binding covers: it keeps its rest position, as CPU `deformMesh` leaves it. */
export const NO_BONE = 0xffffffff;
const VERTEX_SKIN_U32S = 4;
const BLEND_ENTRY_U32S = 2;

/** Warn when a mesh's buffer is more than this device allows: WebGPU would refuse it, and the mesh not draw. */
function warnIfTooBig(device: GPUDevice, label: string, bytes: number, storage: boolean): void {
    const l = device.limits;
    if (bytes > l.maxBufferSize) {
        console.warn(`[GpuMeshCache] ${label}: ${bytes} bytes exceeds maxBufferSize ${l.maxBufferSize}`);
    } else if (storage && bytes > l.maxStorageBufferBindingSize) {
        console.warn(`[GpuMeshCache] ${label}: ${bytes} bytes exceeds maxStorageBufferBindingSize ${l.maxStorageBufferBindingSize}`);
    }
}

export class GpuMeshCache {
    private cache = new Map<MeshData, Map<string, CachedMeshGpuData>>();
    private device: GPUDevice;
    private queue: GPUQueue;
    private instrumentation: GpuInstrumentationCallbacks | undefined;

    constructor(device: GPUDevice, queue: GPUQueue, instrumentation?: GpuInstrumentationCallbacks) {
        this.device = device;
        this.queue = queue;
        this.instrumentation = instrumentation;
    }

    get(mesh: MeshData, cacheKey = GPU_MESH_RAW_BONE_BIND_CACHE_KEY): CachedMeshGpuData | undefined {
        return this.cache.get(mesh)?.get(cacheKey);
    }

    has(mesh: MeshData, cacheKey = GPU_MESH_RAW_BONE_BIND_CACHE_KEY): boolean {
        return this.cache.get(mesh)?.has(cacheKey) ?? false;
    }

    /**
     * Upload mesh geometry. For GPU deformation, pass {@link GpuMeshBoneBindContext} so
     * `boneBindings.boneIndex` is remapped from mesh `boneNames` indices to skeleton array indices
     * (matches CPU `deformMesh`).
     */
    getOrCreate(mesh: MeshData, boneBind?: GpuMeshBoneBindContext): CachedMeshGpuData {
        const cacheKey = boneBind?.cacheKey ?? GPU_MESH_RAW_BONE_BIND_CACHE_KEY;
        let byKey = this.cache.get(mesh);
        if (!byKey) {
            byKey = new Map();
            this.cache.set(mesh, byKey);
        }
        let entry = byKey.get(cacheKey);
        if (entry) return entry;
        entry = this._upload(mesh, boneBind?.boneNameToSkeletonIndex ?? null);
        byKey.set(cacheKey, entry);
        return entry;
    }

    evict(mesh: MeshData): void {
        const byKey = this.cache.get(mesh);
        if (!byKey) return;
        for (const entry of byKey.values()) {
            this._destroy(mesh.name, entry);
        }
        this.cache.delete(mesh);
    }

    clear(): void {
        for (const [mesh, byKey] of this.cache) {
            for (const entry of byKey.values()) {
                this._destroy(mesh.name, entry);
            }
        }
        this.cache.clear();
    }

    get size(): number {
        let n = 0;
        for (const byKey of this.cache.values()) n += byKey.size;
        return n;
    }

    private _upload(
        mesh: MeshData,
        boneNameToSkeletonIndex: ReadonlyMap<string, number> | null,
    ): CachedMeshGpuData {
        const vertexCount = mesh.vertices.length;
        const boundVertexCount = mesh.uvs.length;
        const label = mesh.name;

        const uvData = new Float32Array(vertexCount * 2);
        for (let i = 0; i < vertexCount; i++) {
            const uv = meshVertexUv(mesh, i);
            uvData[i * 2] = uv.x;
            uvData[i * 2 + 1] = uv.y;
        }
        const uvBuffer = this._createBuffer(`mesh-uv:${label}`, uvData, GPUBufferUsage.VERTEX | GPUBufferUsage.STORAGE);

        const indexCount = mesh.faces.length * 3;
        const useUint32Index = vertexCount > 65535;
        let indexBuffer: GPUBuffer;
        if (useUint32Index) {
            const idx = new Uint32Array(indexCount);
            for (let i = 0; i < mesh.faces.length; i++) {
                const f = mesh.faces[i];
                idx[i * 3] = f.a; idx[i * 3 + 1] = f.b; idx[i * 3 + 2] = f.c;
            }
            indexBuffer = this._createBuffer(`mesh-idx:${label}`, idx, GPUBufferUsage.INDEX);
        } else {
            const idx = new Uint16Array(indexCount);
            for (let i = 0; i < mesh.faces.length; i++) {
                const f = mesh.faces[i];
                idx[i * 3] = f.a; idx[i * 3 + 1] = f.b; idx[i * 3 + 2] = f.c;
            }
            indexBuffer = this._createBuffer(`mesh-idx:${label}`, idx, GPUBufferUsage.INDEX);
        }

        const restPos = new Float32Array(vertexCount * 3);
        const restNorm = new Float32Array(vertexCount * 3);
        for (let i = 0; i < vertexCount; i++) {
            const v = mesh.vertices[i];
            const n = mesh.normals[i];
            if (v) { restPos[i * 3] = v.x; restPos[i * 3 + 1] = v.y; restPos[i * 3 + 2] = v.z; }
            if (n) { restNorm[i * 3] = n.x; restNorm[i * 3 + 1] = n.y; restNorm[i * 3 + 2] = n.z; }
            else { restNorm[i * 3 + 1] = 1; }
        }
        const restPositions = this._createBuffer(`mesh-rest-pos:${label}`, restPos, GPUBufferUsage.STORAGE);
        const restNormals = this._createBuffer(`mesh-rest-norm:${label}`, restNorm, GPUBufferUsage.STORAGE);

        // Each vertex's bone. Bindings later in the list win where two cover one vertex,
        // as they do in CPU deformMesh, which writes them in order.
        const vertexBone = new Uint32Array(vertexCount).fill(NO_BONE);
        for (let i = 0; i < mesh.boneBindings.length; i++) {
            const b = mesh.boneBindings[i];
            let skelBoneIdx = b.boneIndex;
            if (boneNameToSkeletonIndex) {
                const boneName = mesh.boneNames[b.boneIndex];
                if (boneName !== undefined) {
                    const mapped = boneNameToSkeletonIndex.get(boneName);
                    if (mapped !== undefined) {
                        skelBoneIdx = mapped;
                    } else {
                        console.warn(
                            `[gpu-mesh-cache] "${mesh.name}" binding ${i}: bone "${boneName}" not in skeleton map; using mesh boneIndex ${b.boneIndex}`,
                        );
                    }
                }
            }
            for (let k = 0; k < b.vertexCount; k++) {
                const vi = b.firstVertex + k;
                if (vi < vertexCount) vertexBone[vi] = skelBoneIdx;
            }
            for (let k = 0; k < b.blendedVertexCount; k++) {
                const vi = boundVertexCount + b.firstBlendedVertex + k;
                if (vi < vertexCount) vertexBone[vi] = skelBoneIdx;
            }
        }

        // The blends landing on each vertex, in blend binding order: CPU deformMesh applies
        // them one after another, each lerping from the result of the last.
        const blendsByDest = new Map<number, number[]>();
        let blendIntoBlended = 0;
        for (let i = 0; i < mesh.blendBindings.length; i++) {
            const bl = mesh.blendBindings[i];
            const blendVi = boundVertexCount + i;
            const destVi = bl.otherVertexIndex;
            if (!(bl.weight > 0) || blendVi >= vertexCount || destVi >= vertexCount) continue;
            if (destVi >= boundVertexCount) blendIntoBlended++;
            let list = blendsByDest.get(destVi);
            if (!list) blendsByDest.set(destVi, list = []);
            list.push(i);
        }
        if (blendIntoBlended > 0) {
            // Each blend reads its blended vertex as its own bone placed it; the CPU would see
            // an earlier blend's result there. No Sims mesh is known to do this.
            console.warn(`[gpu-mesh-cache] "${mesh.name}": ${blendIntoBlended} blends land on blended vertices; GPU and CPU may differ there`);
        }
        let blendEntryCount = 0;
        for (const list of blendsByDest.values()) blendEntryCount += list.length;
        const skinData = new Uint32Array(vertexCount * VERTEX_SKIN_U32S);
        const entryData = new Uint32Array(Math.max(blendEntryCount, 1) * BLEND_ENTRY_U32S);
        const entryF32 = new Float32Array(entryData.buffer);
        let next = 0;
        for (let vi = 0; vi < vertexCount; vi++) {
            const o = vi * VERTEX_SKIN_U32S;
            skinData[o] = vertexBone[vi];
            const list = blendsByDest.get(vi);
            skinData[o + 1] = next;
            skinData[o + 2] = list?.length ?? 0;
            if (list) {
                for (const i of list) {
                    entryData[next * 2] = boundVertexCount + i;
                    entryF32[next * 2 + 1] = mesh.blendBindings[i].weight;
                    next++;
                }
            }
        }
        const vertexSkin = this._createBuffer(`mesh-skin:${label}`, skinData, GPUBufferUsage.STORAGE);
        const blendEntries = this._createBuffer(`mesh-blends:${label}`, entryData, GPUBufferUsage.STORAGE);

        const deformedByteSize = Math.max(vertexCount * 6 * 4, 16);
        const deformedOutput = this._createBufferSized(
            `mesh-deformed:${label}`,
            deformedByteSize,
            GPUBufferUsage.STORAGE | GPUBufferUsage.VERTEX | GPUBufferUsage.COPY_SRC,
        );

        return {
            uvBuffer,
            indexBuffer,
            indexCount,
            vertexCount,
            useUint32Index,
            restPositions,
            restNormals,
            vertexSkin,
            blendEntries,
            blendEntryCount,
            boundVertexCount,
            deformedOutput,
        };
    }

    private _createBuffer(label: string, data: ArrayBufferView, usage: number): GPUBuffer {
        const size = Math.max(data.byteLength, 16);
        const buf = this.device.createBuffer({
            label: `cache:${label}`,
            size,
            usage: usage | GPUBufferUsage.COPY_DST | GPUBufferUsage.COPY_SRC,
        });
        this.queue.writeBuffer(buf, 0, data.buffer as ArrayBuffer, data.byteOffset, data.byteLength);
        this.instrumentation?.onResourceAllocated?.({
            kind: 'buffer',
            purpose: `mesh-cache:${label}`,
            byteSize: size,
            label,
        });
        return buf;
    }

    private _createBufferSized(label: string, size: number, usage: number): GPUBuffer {
        warnIfTooBig(this.device, label, size, (usage & GPUBufferUsage.STORAGE) !== 0);
        const buf = this.device.createBuffer({
            label: `cache:${label}`,
            size,
            usage: usage | GPUBufferUsage.COPY_DST | GPUBufferUsage.COPY_SRC,
        });
        this.instrumentation?.onResourceAllocated?.({
            kind: 'buffer',
            purpose: `mesh-cache:${label}`,
            byteSize: size,
            label,
        });
        return buf;
    }

    private _destroy(name: string, entry: CachedMeshGpuData): void {
        const buffers: [string, GPUBuffer][] = [
            ['uv', entry.uvBuffer],
            ['idx', entry.indexBuffer],
            ['rest-pos', entry.restPositions],
            ['rest-norm', entry.restNormals],
            ['skin', entry.vertexSkin],
            ['blends', entry.blendEntries],
            ['deformed', entry.deformedOutput],
        ];
        for (const [suffix, buf] of buffers) {
            buf.destroy();
            this.instrumentation?.onResourceDestroyed?.({
                kind: 'buffer',
                purpose: `mesh-cache:mesh-${suffix}:${name}`,
            });
        }
    }
}
