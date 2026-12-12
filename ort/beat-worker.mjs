// Beat This! ONNX worker (v1.0.64): onnxruntime-web (WASM) in a dedicated module worker, so a 3-minute song never blocks the UI.
// Files next to this one (copied by scripts/copy-ort-assets.js): ort.wasm.min.mjs, ort-wasm-simd-threaded.mjs, ort-wasm-simd-threaded.wasm. The model is public/models/beat_this_final0.onnx.
import * as ort from './ort.wasm.min.mjs';

let session = null;
const MELS = 128;

self.onmessage = async (e) => {
  const m = e.data;
  try {
    if (m.type === 'init') {
      ort.env.wasm.wasmPaths = new URL('./', import.meta.url).href;
      ort.env.wasm.numThreads = m.threads || 1; // >1 needs cross-origin isolation (SharedArrayBuffer)
      ort.env.wasm.proxy = false;
      session = await ort.InferenceSession.create(m.modelUrl, { executionProviders: ['wasm'], graphOptimizationLevel: 'all' });
      self.postMessage({ type: 'ready', inputs: session.inputNames, outputs: session.outputNames });
    } else if (m.type === 'run') {
      if (!session) throw new Error('model not loaded');
      const input = new ort.Tensor('float32', m.spect, [1, m.frames, MELS]);
      const out = await session.run({ [session.inputNames[0]]: input });
      const beat = (out.beat || out[session.outputNames[0]]).data;
      const down = (out.downbeat || out[session.outputNames[1]]).data;
      const b = new Float32Array(beat);
      const d = new Float32Array(down);
      self.postMessage({ type: 'result', id: m.id, beat: b, down: d }, [b.buffer, d.buffer]);
    }
  } catch (err) {
    self.postMessage({ type: 'error', id: m.id, message: String((err && err.message) || err) });
  }
};
