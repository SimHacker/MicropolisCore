/// <reference types="@webgpu/types" />

/**
 * Every uniform of a frame in one buffer, sent to the GPU with one write.
 *
 * A frame of many draws and dispatches needs as many small uniform blocks; written one by one with
 * queue.writeBuffer, that is thousands of separate writes a frame, each handled on its own by the
 * browser's GPU process. Here each draw or dispatch takes a slice (`acquire`), fills it in a CPU
 * copy (`write`), and binds its part of the buffer (`binding`); `flush`, just before the work is
 * submitted, sends the used part of each page to the GPU in one write.
 *
 * The buffer comes in pages. A frame that needs more than the pages hold opens another page rather
 * than growing one: a page replaced mid-frame would leave the bind groups made earlier in the frame
 * pointing at the old buffer. Pages stay from frame to frame, so after the first busy frame nothing
 * is allocated. Slices come in the same order each frame, and each has a `key` that stays the same,
 * so bind groups can be kept between frames (see BindGroupCache).
 */

export interface UniformSlot {
	/** The same object for the same place in the arena, frame after frame: a key for kept bind groups. */
	readonly key: object;
	readonly buffer: GPUBuffer;
	readonly offset: number;
	readonly size: number;
}

interface Page {
	buffer: GPUBuffer;
	bytes: Uint8Array<ArrayBuffer>;
	used: number;
	keys: object[];
}

/** Bytes a page holds: room for 1024 slices of 256 bytes. */
const PAGE_BYTES = 256 * 1024;

export class GpuUniformArena {
	private readonly pages: Page[] = [];
	private page = 0;
	private readonly align: number;

	constructor(
		private readonly device: GPUDevice,
		private readonly label: string,
	) {
		this.align = Math.max(16, device.limits.minUniformBufferOffsetAlignment || 256);
	}

	/** A slice of at least `size` bytes, for this frame. */
	acquire(size: number): UniformSlot {
		const bytes = Math.ceil(Math.max(16, size) / 16) * 16;
		if (bytes > PAGE_BYTES) throw new Error(`[GpuUniformArena] ${this.label}: a ${bytes}-byte uniform is more than a page`);
		let p = this.pages[this.page] ?? this.newPage();
		if (p.used + bytes > PAGE_BYTES) {
			this.page++;
			p = this.pages[this.page] ?? this.newPage();
		}
		const offset = p.used;
		p.used = Math.ceil((offset + bytes) / this.align) * this.align;
		const slotIndex = offset / this.align;
		const key = (p.keys[slotIndex] ??= { page: this.page, offset });
		return { key, buffer: p.buffer, offset, size: bytes };
	}

	/** Fill a slice, in the CPU copy; it reaches the GPU at the next flush. */
	write(slot: UniformSlot, data: ArrayBuffer | ArrayBufferView): void {
		const page = this.pages.find((p) => p.buffer === slot.buffer);
		if (!page) throw new Error(`[GpuUniformArena] ${this.label}: slot from another arena`);
		const src = data instanceof ArrayBuffer
			? new Uint8Array(data)
			: new Uint8Array(data.buffer, data.byteOffset, data.byteLength);
		if (src.byteLength > slot.size) throw new Error(`[GpuUniformArena] ${this.label}: ${src.byteLength} bytes into a ${slot.size}-byte slot`);
		page.bytes.set(src, slot.offset);
	}

	/** The part of the buffer a bind group entry should bind for `slot`. */
	binding(slot: UniformSlot): GPUBufferBinding {
		return { buffer: slot.buffer, offset: slot.offset, size: slot.size };
	}

	/** Send each page's used part to the GPU, one write a page. Call just before submitting. */
	flush(): void {
		for (let i = 0; i <= this.page && i < this.pages.length; i++) {
			const p = this.pages[i];
			if (p.used > 0) this.device.queue.writeBuffer(p.buffer, 0, p.bytes, 0, p.used);
		}
	}

	/** Start the next frame's slices from the beginning. */
	resetFrame(): void {
		for (const p of this.pages) p.used = 0;
		this.page = 0;
	}

	get pageCount(): number {
		return this.pages.length;
	}

	private newPage(): Page {
		const index = this.pages.length;
		if (index >= 8 && (index & (index - 1)) === 0) {
			console.warn(`[GpuUniformArena] ${this.label}: ${index} pages (${(index * PAGE_BYTES) >> 20} MiB) in one frame; is resetFrame called each frame?`);
		}
		const page: Page = {
			buffer: this.device.createBuffer({
				label: `arena:${this.label}[${index}]`,
				size: PAGE_BYTES,
				usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST,
			}),
			bytes: new Uint8Array(PAGE_BYTES),
			used: 0,
			keys: [],
		};
		this.pages.push(page);
		return page;
	}
}
