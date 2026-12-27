/** The browser analyzer (analyze.ts) in a worker: one channel of samples in, the analysis out. */
import { analyzePcm } from './analyze.js';

self.onmessage = (e: MessageEvent<{ samples: Float32Array; rate: number; piece: string }>) => {
	try {
		const analysis = analyzePcm({ samples: e.data.samples, rate: e.data.rate }, e.data.piece);
		(self as unknown as Worker).postMessage({ analysis });
	} catch (err) {
		(self as unknown as Worker).postMessage({ error: err instanceof Error ? err.message : String(err) });
	}
};
