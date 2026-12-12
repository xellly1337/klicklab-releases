// AudioWorklet: collects the N-channel master matrix into planar chunks and posts them to the page, which forwards them to the native ASIO host (main process).
class AsioOut extends AudioWorkletProcessor {
  constructor(options) {
    super();
    const o = (options && options.processorOptions) || {};
    this.n = Math.max(1, o.channels | 0);
    this.chunk = 256; // frames per message
    this.fill = 0;
    this.buf = new Float32Array(this.n * this.chunk);
  }
  process(inputs) {
    const inp = inputs[0];
    const frames = inp && inp[0] ? inp[0].length : 128;
    let off = 0;
    while (off < frames) {
      const take = Math.min(frames - off, this.chunk - this.fill);
      for (let c = 0; c < this.n; c++) {
        const src = inp && inp[c];
        const base = c * this.chunk + this.fill;
        if (src) this.buf.set(src.subarray(off, off + take), base);
        else this.buf.fill(0, base, base + take);
      }
      this.fill += take;
      off += take;
      if (this.fill === this.chunk) {
        this.port.postMessage(this.buf, [this.buf.buffer]);
        this.buf = new Float32Array(this.n * this.chunk);
        this.fill = 0;
      }
    }
    return true;
  }
}
registerProcessor('klicklab-asio-out', AsioOut);