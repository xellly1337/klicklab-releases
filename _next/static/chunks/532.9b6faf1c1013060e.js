"use strict";
(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([[532], { 8532: function(e, t, r) {
  r.r(t), r.d(t, { MicBpm: function() {
    return o;
  } });
  var n = r(2403), a = r(5583), i = r(5941);
  class o {
    start(e2) {
      var t2 = this;
      return (0, n._)(function* () {
        if (!(null === (r2 = navigator.mediaDevices) || void 0 === r2 ? void 0 : r2.getUserMedia)) throw Error("Microphone needs https or localhost (getUserMedia unavailable)");
        t2.stream = yield navigator.mediaDevices.getUserMedia({ audio: (0, a._)({ echoCancellation: false, noiseSuppression: false, autoGainControl: false }, (0, i.aO)() ? { deviceId: { exact: (0, i.aO)() } } : {}) });
        var r2, n2 = window.AudioContext || window.webkitAudioContext;
        t2.ctx = new n2(), yield t2.ctx.resume();
        var o2 = t2.ctx.createMediaStreamSource(t2.stream), c = t2.ctx.createBiquadFilter();
        c.type = "highpass", c.frequency.value = 80, t2.proc = t2.ctx.createScriptProcessor(t2.hop, 1, 1);
        var s = t2.ctx.createGain();
        s.gain.value = 0, o2.connect(c).connect(t2.proc), t2.proc.connect(s).connect(t2.ctx.destination), t2.env = [], t2.recent = [], t2.prevLog = 0, t2.proc.onaudioprocess = (e3) => {
          for (var r3 = e3.inputBuffer.getChannelData(0), n3 = 0, a2 = 0; a2 < r3.length; a2++) n3 += r3[a2] * r3[a2];
          var i2 = Math.sqrt(n3 / r3.length);
          t2.level = i2;
          var o3 = Math.log(1 + 2e3 * i2);
          t2.env.push(Math.max(0, o3 - t2.prevLog)), t2.prevLog = o3;
          var c2 = Math.ceil(12 * t2.ctx.sampleRate / t2.hop);
          t2.env.length > c2 && t2.env.splice(0, t2.env.length - c2);
        }, t2.timer = setInterval(() => {
          var r3 = t2.estimate();
          if (r3) {
            t2.recent.push(r3.bpm), t2.recent.length > 5 && t2.recent.shift();
            var n3 = [...t2.recent].sort((e3, t3) => e3 - t3);
            e2(Math.round(10 * n3[Math.floor(n3.length / 2)]) / 10, r3.conf);
          }
        }, 600);
      })();
    }
    estimate() {
      var e2 = this.ctx.sampleRate, t2 = this.hop / e2, r2 = this.env.length;
      if (r2 * t2 < 4) return null;
      for (var n2 = this.env.slice(-Math.min(r2, Math.floor(8 / t2))), a2 = n2.length, i2 = n2.reduce((e3, t3) => e3 + t3, 0) / a2, o2 = 0, c = 0; c < a2; c++) n2[c] -= i2, o2 += n2[c] * n2[c];
      if (o2 / a2 < 1e-4) return null;
      for (var s = Math.floor(0.3 / t2), l = Math.ceil(1 / t2), h = (e3) => {
        for (var t3 = 0, r3 = 0; r3 + e3 < a2; r3++) t3 += n2[r3] * n2[r3 + e3];
        return t3 / (a2 - e3);
      }, u = [], v = s - 1; v <= l + 1; v++) u[v] = h(v) + 0.5 * h(2 * v) * (2 * v < a2 ? 1 : 0);
      for (var p = -1 / 0, d = s, f = s; f <= l; f++) u[f] > p && u[f] >= u[f - 1] && u[f] >= u[f + 1] && (p = u[f], d = f);
      if (p <= 0) return null;
      var g = u[d - 1], m = u[d], x = u[d + 1], M = g - 2 * m + x, w = 60 / ((d + (0 !== M ? 0.5 * (g - x) / M : 0)) * t2), C = p / (o2 / a2);
      return C < 0.12 ? null : { bpm: w, conf: C };
    }
    stop() {
      var e2, t2;
      this.timer && clearInterval(this.timer), this.timer = null, this.proc && (this.proc.onaudioprocess = null, this.proc.disconnect()), null === (e2 = this.stream) || void 0 === e2 || e2.getTracks().forEach((e3) => e3.stop()), null === (t2 = this.ctx) || void 0 === t2 || t2.close().catch(() => {
      }), this.proc = null, this.stream = null, this.ctx = null;
    }
    constructor() {
      this.ctx = null, this.stream = null, this.proc = null, this.timer = null, this.env = [], this.prevLog = 0, this.hop = 512, this.recent = [], this.level = 0;
    }
  }
} }]);
