"use strict";
var __defProp = Object.defineProperty;
var __defProps = Object.defineProperties;
var __getOwnPropDescs = Object.getOwnPropertyDescriptors;
var __getOwnPropSymbols = Object.getOwnPropertySymbols;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __propIsEnum = Object.prototype.propertyIsEnumerable;
var __knownSymbol = (name2, symbol) => (symbol = Symbol[name2]) ? symbol : /* @__PURE__ */ Symbol.for("Symbol." + name2);
var __typeError = (msg) => {
  throw TypeError(msg);
};
var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
var __spreadValues = (a, b) => {
  for (var prop in b || (b = {}))
    if (__hasOwnProp.call(b, prop))
      __defNormalProp(a, prop, b[prop]);
  if (__getOwnPropSymbols)
    for (var prop of __getOwnPropSymbols(b)) {
      if (__propIsEnum.call(b, prop))
        __defNormalProp(a, prop, b[prop]);
    }
  return a;
};
var __spreadProps = (a, b) => __defProps(a, __getOwnPropDescs(b));
var __objRest = (source, exclude) => {
  var target = {};
  for (var prop in source)
    if (__hasOwnProp.call(source, prop) && exclude.indexOf(prop) < 0)
      target[prop] = source[prop];
  if (source != null && __getOwnPropSymbols)
    for (var prop of __getOwnPropSymbols(source)) {
      if (exclude.indexOf(prop) < 0 && __propIsEnum.call(source, prop))
        target[prop] = source[prop];
    }
  return target;
};
var __publicField = (obj, key, value) => __defNormalProp(obj, typeof key !== "symbol" ? key + "" : key, value);
var __accessCheck = (obj, member, msg) => member.has(obj) || __typeError("Cannot " + msg);
var __privateGet = (obj, member, getter) => (__accessCheck(obj, member, "read from private field"), getter ? getter.call(obj) : member.get(obj));
var __privateAdd = (obj, member, value) => member.has(obj) ? __typeError("Cannot add the same private member more than once") : member instanceof WeakSet ? member.add(obj) : member.set(obj, value);
var __privateSet = (obj, member, value, setter) => (__accessCheck(obj, member, "write to private field"), setter ? setter.call(obj, value) : member.set(obj, value), value);
var __privateMethod = (obj, member, method) => (__accessCheck(obj, member, "access private method"), method);
var __privateWrapper = (obj, member, setter, getter) => ({
  set _(value) {
    __privateSet(obj, member, value, setter);
  },
  get _() {
    return __privateGet(obj, member, getter);
  }
});
var __async = (__this, __arguments, generator) => {
  return new Promise((resolve, reject) => {
    var fulfilled = (value) => {
      try {
        step(generator.next(value));
      } catch (e) {
        reject(e);
      }
    };
    var rejected = (value) => {
      try {
        step(generator.throw(value));
      } catch (e) {
        reject(e);
      }
    };
    var step = (x) => x.done ? resolve(x.value) : Promise.resolve(x.value).then(fulfilled, rejected);
    step((generator = generator.apply(__this, __arguments)).next());
  });
};
var __await = function(promise, isYieldStar) {
  this[0] = promise;
  this[1] = isYieldStar;
};
var __asyncGenerator = (__this, __arguments, generator) => {
  var resume = (k, v, yes, no) => {
    try {
      var x = generator[k](v), isAwait = (v = x.value) instanceof __await, done = x.done;
      Promise.resolve(isAwait ? v[0] : v).then((y) => isAwait ? resume(k === "return" ? k : "next", v[1] ? { done: y.done, value: y.value } : y, yes, no) : yes({ value: y, done })).catch((e) => resume("throw", e, yes, no));
    } catch (e) {
      no(e);
    }
  }, method = (k, call, wait, clear) => it[k] = (x) => (call = new Promise((yes, no, run) => (run = () => resume(k, x, yes, no), q ? q.then(run) : run())), clear = () => q === wait && (q = 0), q = wait = call.then(clear, clear), call), q, it = {};
  return generator = generator.apply(__this, __arguments), it[__knownSymbol("asyncIterator")] = () => it, method("next"), method("throw"), method("return"), it;
};
var __yieldStar = (value) => {
  var obj = value[__knownSymbol("asyncIterator")], isAwait = false, method, it = {};
  if (obj == null) {
    obj = value[__knownSymbol("iterator")]();
    method = (k) => it[k] = (x) => obj[k](x);
  } else {
    obj = obj.call(value);
    method = (k) => it[k] = (v) => {
      if (isAwait) {
        isAwait = false;
        if (k === "throw") throw v;
        return v;
      }
      isAwait = true;
      return {
        done: false,
        value: new __await(new Promise((resolve) => {
          var x = obj[k](v);
          if (!(x instanceof Object)) __typeError("Object expected");
          resolve(x);
        }), 1)
      };
    };
  }
  return it[__knownSymbol("iterator")] = () => it, method("next"), "throw" in obj ? method("throw") : it.throw = (x) => {
    throw x;
  }, "return" in obj && method("return"), it;
};
var __forAwait = (obj, it, method) => (it = obj[__knownSymbol("asyncIterator")]) ? it.call(obj) : (obj = obj[__knownSymbol("iterator")](), it = {}, method = (key, fn) => (fn = obj[key]) && (it[key] = (arg) => new Promise((yes, no, done) => (arg = fn.call(obj, arg), done = arg.done, Promise.resolve(arg.value).then((value) => yes({ value, done }), no)))), method("next"), method("return"), it);
(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([[793], { 8108: function(e, t, r) {
  r.d(t, { ZP: function() {
    return iW;
  } });
  var n = Object.defineProperty, o = Object.getOwnPropertyDescriptor, i = Object.getOwnPropertyNames, s = Object.prototype.hasOwnProperty, a = (e10, t10) => () => (e10 && (t10 = e10(e10 = 0)), t10), l = (e10, t10) => () => (t10 || e10((t10 = { exports: {} }).exports, t10), t10.exports), u = (e10, t10) => {
    for (var r10 in t10) n(e10, r10, { get: t10[r10], enumerable: true });
  }, c = (e10, t10, r10, a2) => {
    if (t10 && "object" == typeof t10 || "function" == typeof t10) for (let l2 of i(t10)) s.call(e10, l2) || l2 === r10 || n(e10, l2, { get: () => t10[l2], enumerable: !(a2 = o(t10, l2)) || a2.enumerable });
    return e10;
  }, f = (e10) => c(n({}, "__esModule", { value: true }), e10), p = a(() => {
  });
  function h(e10) {
    throw Error("Node.js process " + e10 + " is not supported by JSPM core outside of Node.js");
  }
  function d() {
    T && R && (T = false, R.length ? P = R.concat(P) : C = -1, P.length && g());
  }
  function g() {
    if (!T) {
      var e10 = setTimeout(d, 0);
      T = true;
      for (var t10 = P.length; t10; ) {
        for (R = P, P = []; ++C < t10; ) R && R[C].run();
        C = -1, t10 = P.length;
      }
      R = null, T = false, clearTimeout(e10);
    }
  }
  function y(e10) {
    var t10 = Array(arguments.length - 1);
    if (arguments.length > 1) for (var r10 = 1; r10 < arguments.length; r10++) t10[r10 - 1] = arguments[r10];
    P.push(new b(e10, t10)), 1 !== P.length || T || setTimeout(g, 0);
  }
  function b(e10, t10) {
    this.fun = e10, this.array = t10;
  }
  function m() {
  }
  function _(e10) {
    h("_linkedBinding");
  }
  function v(e10) {
    h("dlopen");
  }
  function w() {
    return [];
  }
  function S() {
    return [];
  }
  function E(e10, t10) {
    if (!e10) throw Error(t10 || "assertion error");
  }
  function A() {
    return false;
  }
  function k() {
    return ex.now() / 1e3;
  }
  function I(e10) {
    var t10 = Math.floor((Date.now() - ex.now()) * 1e-3), r10 = 1e-3 * ex.now(), n10 = Math.floor(r10) + t10, o10 = Math.floor(r10 % 1 * 1e9);
    return e10 && (n10 -= e10[0], (o10 -= e10[1]) < 0 && (n10--, o10 += eP)), [n10, o10];
  }
  function x() {
    return eW;
  }
  function O(e10) {
    return [];
  }
  var P, T, R, C, M, j, N, B, L, U, D, F, W, $, q, V, H, z, Q, G, K, Y, J, X, Z, ee, et, er, en, eo, ei, es, ea, el, eu, ec, ef, ep, eh, ed, eg, ey, eb, em, e_, ev, ew, eS, eE, eA, ek, eI, ex, eO, eP, eT, eR, eC, eM, ej, eN, eB, eL, eU, eD, eF, eW, e$ = a(() => {
    p(), e9(), e0(), P = [], T = false, C = -1, b.prototype.run = function() {
      this.fun.apply(null, this.array);
    }, M = "browser", j = "x64", N = "browser", B = { PATH: "/usr/bin", LANG: "u" > typeof navigator ? navigator.language + ".UTF-8" : void 0, PWD: "/", HOME: "/home", TMP: "/tmp" }, L = ["/usr/bin/node"], U = [], D = "v16.8.0", F = {}, W = function(e10, t10) {
      console.warn((t10 ? t10 + ": " : "") + e10);
    }, $ = function(e10) {
      h("binding");
    }, q = function(e10) {
      return 0;
    }, V = function() {
      return "/";
    }, H = function(e10) {
    }, z = { name: "node", sourceUrl: "", headersUrl: "", libUrl: "" }, Q = true, G = m, K = [], Y = {}, J = false, X = {}, Z = m, ee = m, er = et = function() {
      return {};
    }, en = et, eo = m, ei = m, es = m, ea = {}, el = { inspector: false, debug: false, uv: false, ipv6: false, tls_alpn: false, tls_sni: false, tls_ocsp: false, tls: false, cached_builtins: true }, eu = m, ec = m, ef = m, ep = m, eh = m, ed = m, eg = m, ey = void 0, eb = void 0, em = void 0, e_ = m, ev = 2, ew = 1, eS = "/bin/usr/node", eE = 9229, eA = "node", ek = [], eI = m, void 0 === (ex = { now: "u" > typeof performance ? performance.now.bind(performance) : void 0, timing: "u" > typeof performance ? performance.timing : void 0 }).now && (eO = Date.now(), ex.timing && ex.timing.navigationStart && (eO = ex.timing.navigationStart), ex.now = () => Date.now() - eO), eP = 1e9, I.bigint = function(e10) {
      var t10 = I(e10);
      return typeof BigInt > "u" ? t10[0] * eP + t10[1] : BigInt(t10[0] * eP) + BigInt(t10[1]);
    }, eT = 10, eR = {}, eC = 0, eM = x, ej = x, eN = x, eB = x, eL = x, eU = m, eD = x, eF = x, eW = { version: D, versions: F, arch: j, platform: N, browser: Q, release: z, _rawDebug: G, moduleLoadList: K, binding: $, _linkedBinding: _, _events: eR, _eventsCount: eC, _maxListeners: eT, on: x, addListener: eM, once: ej, off: eN, removeListener: eB, removeAllListeners: eL, emit: eU, prependListener: eD, prependOnceListener: eF, listeners: O, domain: Y, _exiting: J, config: X, dlopen: v, uptime: k, _getActiveRequests: w, _getActiveHandles: S, reallyExit: Z, _kill: ee, cpuUsage: et, resourceUsage: er, memoryUsage: en, kill: eo, exit: ei, openStdin: es, allowedNodeEnvironmentFlags: ea, assert: E, features: el, _fatalExceptions: eu, setUncaughtExceptionCaptureCallback: ec, hasUncaughtExceptionCaptureCallback: A, emitWarning: W, nextTick: y, _tickCallback: ef, _debugProcess: ep, _debugEnd: eh, _startProfilerIdleNotifier: ed, _stopProfilerIdleNotifier: eg, stdout: ey, stdin: em, stderr: eb, abort: e_, umask: q, chdir: H, cwd: V, env: B, title: M, argv: L, execArgv: U, pid: ev, ppid: ew, execPath: eS, debugPort: eE, hrtime: I, argv0: eA, _preload_modules: ek, setSourceMapsEnabled: eI };
  }), eq = {};
  function eV(e10, ...t10) {
    eH(() => e10(...t10));
  }
  u(eq, { _debugEnd: () => eh, _debugProcess: () => ep, _events: () => eR, _eventsCount: () => eC, _exiting: () => J, _fatalExceptions: () => eu, _getActiveHandles: () => S, _getActiveRequests: () => w, _kill: () => ee, _linkedBinding: () => _, _maxListeners: () => eT, _preload_modules: () => ek, _rawDebug: () => G, _startProfilerIdleNotifier: () => ed, _stopProfilerIdleNotifier: () => eg, _tickCallback: () => ef, abort: () => e_, addListener: () => eM, allowedNodeEnvironmentFlags: () => ea, arch: () => j, argv: () => L, argv0: () => eA, assert: () => E, binding: () => $, browser: () => Q, chdir: () => H, config: () => X, cpuUsage: () => et, cwd: () => V, debugPort: () => eE, default: () => ez, dlopen: () => v, domain: () => Y, emit: () => eU, emitWarning: () => W, env: () => B, execArgv: () => U, execPath: () => eS, exit: () => ei, features: () => el, hasUncaughtExceptionCaptureCallback: () => A, hrtime: () => I, kill: () => eo, listeners: () => O, memoryUsage: () => en, moduleLoadList: () => K, nextTick: () => eV, off: () => eN, on: () => x, once: () => ej, openStdin: () => es, pid: () => ev, platform: () => N, ppid: () => ew, prependListener: () => eD, prependOnceListener: () => eF, reallyExit: () => Z, release: () => z, removeAllListeners: () => eL, removeListener: () => eB, resourceUsage: () => er, setSourceMapsEnabled: () => eI, setUncaughtExceptionCaptureCallback: () => ec, stderr: () => eb, stdin: () => em, stdout: () => ey, title: () => M, umask: () => q, uptime: () => k, version: () => D, versions: () => F });
  var eH, ez, eQ, eG, eK, eY, eJ, eX, eZ = a(() => {
    p(), e9(), e0(), e$(), e$(), eH = "function" == typeof queueMicrotask ? queueMicrotask : (e10) => setTimeout(e10, 0), ez = __spreadProps(__spreadValues({}, eW), { nextTick: eV });
  }), e0 = a(() => {
    eZ();
  }), e1 = a(() => {
    p(), e9(), e0(), eQ = {}, eG = false, eK = {}, eY = false, eJ = {}, eX = false;
  }), e2 = {};
  u(e2, { Buffer: () => e6, INSPECT_MAX_BYTES: () => e5, default: () => e3, kMaxLength: () => e4 });
  var e3, e6, e5, e4, e8 = a(() => {
    p(), e9(), e0(), e1(), (e3 = (function() {
      if (eX) return eJ;
      eX = true;
      let e10 = (function() {
        if (eG) return eQ;
        eG = true, eQ.byteLength = function(e12) {
          var t12 = s3(e12), r12 = t12[0], n12 = t12[1];
          return (r12 + n12) * 3 / 4 - n12;
        }, eQ.toByteArray = function(e12) {
          var n12, o12, i6 = s3(e12), a3 = i6[0], l3 = i6[1], u3 = new r11((a3 + l3) * 3 / 4 - l3), c3 = 0, f3 = l3 > 0 ? a3 - 4 : a3;
          for (o12 = 0; o12 < f3; o12 += 4) n12 = t11[e12.charCodeAt(o12)] << 18 | t11[e12.charCodeAt(o12 + 1)] << 12 | t11[e12.charCodeAt(o12 + 2)] << 6 | t11[e12.charCodeAt(o12 + 3)], u3[c3++] = n12 >> 16 & 255, u3[c3++] = n12 >> 8 & 255, u3[c3++] = 255 & n12;
          return 2 === l3 && (n12 = t11[e12.charCodeAt(o12)] << 2 | t11[e12.charCodeAt(o12 + 1)] >> 4, u3[c3++] = 255 & n12), 1 === l3 && (n12 = t11[e12.charCodeAt(o12)] << 10 | t11[e12.charCodeAt(o12 + 1)] << 4 | t11[e12.charCodeAt(o12 + 2)] >> 2, u3[c3++] = n12 >> 8 & 255, u3[c3++] = 255 & n12), u3;
        }, eQ.fromByteArray = function(t12) {
          for (var r12, n12 = t12.length, o12 = n12 % 3, i6 = [], s4 = 0, a3 = n12 - o12; s4 < a3; s4 += 16383) i6.push((function(t13, r13, n13) {
            for (var o13, i7 = [], s5 = r13; s5 < n13; s5 += 3) i7.push(e11[(o13 = (t13[s5] << 16 & 16711680) + (t13[s5 + 1] << 8 & 65280) + (255 & t13[s5 + 2])) >> 18 & 63] + e11[o13 >> 12 & 63] + e11[o13 >> 6 & 63] + e11[63 & o13]);
            return i7.join("");
          })(t12, s4, s4 + 16383 > a3 ? a3 : s4 + 16383));
          return 1 === o12 ? i6.push(e11[(r12 = t12[n12 - 1]) >> 2] + e11[r12 << 4 & 63] + "==") : 2 === o12 && i6.push(e11[(r12 = (t12[n12 - 2] << 8) + t12[n12 - 1]) >> 10] + e11[r12 >> 4 & 63] + e11[r12 << 2 & 63] + "="), i6.join("");
        };
        for (var e11 = [], t11 = [], r11 = "u" > typeof Uint8Array ? Uint8Array : Array, n11 = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/", o11 = 0, i5 = n11.length; o11 < i5; ++o11) e11[o11] = n11[o11], t11[n11.charCodeAt(o11)] = o11;
        function s3(e12) {
          var t12 = e12.length;
          if (t12 % 4 > 0) throw Error("Invalid string. Length must be a multiple of 4");
          var r12 = e12.indexOf("=");
          -1 === r12 && (r12 = t12);
          var n12 = r12 === t12 ? 0 : 4 - r12 % 4;
          return [r12, n12];
        }
        return t11[45] = 62, t11[95] = 63, eQ;
      })(), t10 = (eY || (eY = true, eK.read = function(e11, t11, r11, n11, o11) {
        var i5, s3, a3 = 8 * o11 - n11 - 1, l3 = (1 << a3) - 1, u3 = l3 >> 1, c3 = -7, f3 = r11 ? o11 - 1 : 0, p3 = r11 ? -1 : 1, h3 = e11[t11 + f3];
        for (f3 += p3, i5 = h3 & (1 << -c3) - 1, h3 >>= -c3, c3 += a3; c3 > 0; i5 = 256 * i5 + e11[t11 + f3], f3 += p3, c3 -= 8) ;
        for (s3 = i5 & (1 << -c3) - 1, i5 >>= -c3, c3 += n11; c3 > 0; s3 = 256 * s3 + e11[t11 + f3], f3 += p3, c3 -= 8) ;
        if (0 === i5) i5 = 1 - u3;
        else {
          if (i5 === l3) return s3 ? NaN : 1 / 0 * (h3 ? -1 : 1);
          s3 += Math.pow(2, n11), i5 -= u3;
        }
        return (h3 ? -1 : 1) * s3 * Math.pow(2, i5 - n11);
      }, eK.write = function(e11, t11, r11, n11, o11, i5) {
        var s3, a3, l3, u3 = 8 * i5 - o11 - 1, c3 = (1 << u3) - 1, f3 = c3 >> 1, p3 = 23 === o11 ? 5960464477539062e-23 : 0, h3 = n11 ? 0 : i5 - 1, d3 = n11 ? 1 : -1, g3 = t11 < 0 || 0 === t11 && 1 / t11 < 0 ? 1 : 0;
        for (isNaN(t11 = Math.abs(t11)) || t11 === 1 / 0 ? (a3 = isNaN(t11) ? 1 : 0, s3 = c3) : (s3 = Math.floor(Math.log(t11) / Math.LN2), t11 * (l3 = Math.pow(2, -s3)) < 1 && (s3--, l3 *= 2), s3 + f3 >= 1 ? t11 += p3 / l3 : t11 += p3 * Math.pow(2, 1 - f3), t11 * l3 >= 2 && (s3++, l3 /= 2), s3 + f3 >= c3 ? (a3 = 0, s3 = c3) : s3 + f3 >= 1 ? (a3 = (t11 * l3 - 1) * Math.pow(2, o11), s3 += f3) : (a3 = t11 * Math.pow(2, f3 - 1) * Math.pow(2, o11), s3 = 0)); o11 >= 8; e11[r11 + h3] = 255 & a3, h3 += d3, a3 /= 256, o11 -= 8) ;
        for (s3 = s3 << o11 | a3, u3 += o11; u3 > 0; e11[r11 + h3] = 255 & s3, h3 += d3, s3 /= 256, u3 -= 8) ;
        e11[r11 + h3 - d3] |= 128 * g3;
      }), eK), r10 = "function" == typeof Symbol && "function" == typeof Symbol.for ? /* @__PURE__ */ Symbol.for("nodejs.util.inspect.custom") : null;
      function n10(e11) {
        if (e11 > 2147483647) throw RangeError('The value "' + e11 + '" is invalid for option "size"');
        let t11 = new Uint8Array(e11);
        return Object.setPrototypeOf(t11, o10.prototype), t11;
      }
      function o10(e11, t11, r11) {
        if ("number" == typeof e11) {
          if ("string" == typeof t11) throw TypeError('The "string" argument must be of type string. Received type number');
          return a2(e11);
        }
        return i4(e11, t11, r11);
      }
      function i4(e11, t11, r11) {
        if ("string" == typeof e11) return (function(e12, t12) {
          if (("string" != typeof t12 || "" === t12) && (t12 = "utf8"), !o10.isEncoding(t12)) throw TypeError("Unknown encoding: " + t12);
          let r12 = 0 | f2(e12, t12), i6 = n10(r12), s4 = i6.write(e12, t12);
          return s4 !== r12 && (i6 = i6.slice(0, s4)), i6;
        })(e11, t11);
        if (ArrayBuffer.isView(e11)) return (function(e12) {
          if (j2(e12, Uint8Array)) {
            let t12 = new Uint8Array(e12);
            return u2(t12.buffer, t12.byteOffset, t12.byteLength);
          }
          return l2(e12);
        })(e11);
        if (null == e11) throw TypeError("The first argument must be one of type string, Buffer, ArrayBuffer, Array, or Array-like Object. Received type " + typeof e11);
        if (j2(e11, ArrayBuffer) || e11 && j2(e11.buffer, ArrayBuffer) || "u" > typeof SharedArrayBuffer && (j2(e11, SharedArrayBuffer) || e11 && j2(e11.buffer, SharedArrayBuffer))) return u2(e11, t11, r11);
        if ("number" == typeof e11) throw TypeError('The "value" argument must not be of type number. Received type number');
        let i5 = e11.valueOf && e11.valueOf();
        if (null != i5 && i5 !== e11) return o10.from(i5, t11, r11);
        let s3 = (function(e12) {
          var t12;
          if (o10.isBuffer(e12)) {
            let t13 = 0 | c2(e12.length), r12 = n10(t13);
            return 0 === r12.length || e12.copy(r12, 0, 0, t13), r12;
          }
          return void 0 !== e12.length ? "number" != typeof e12.length || (t12 = e12.length) != t12 ? n10(0) : l2(e12) : "Buffer" === e12.type && Array.isArray(e12.data) ? l2(e12.data) : void 0;
        })(e11);
        if (s3) return s3;
        if ("u" > typeof Symbol && null != Symbol.toPrimitive && "function" == typeof e11[Symbol.toPrimitive]) return o10.from(e11[Symbol.toPrimitive]("string"), t11, r11);
        throw TypeError("The first argument must be one of type string, Buffer, ArrayBuffer, Array, or Array-like Object. Received type " + typeof e11);
      }
      function s2(e11) {
        if ("number" != typeof e11) throw TypeError('"size" argument must be of type number');
        if (e11 < 0) throw RangeError('The value "' + e11 + '" is invalid for option "size"');
      }
      function a2(e11) {
        return s2(e11), n10(e11 < 0 ? 0 : 0 | c2(e11));
      }
      function l2(e11) {
        let t11 = e11.length < 0 ? 0 : 0 | c2(e11.length), r11 = n10(t11);
        for (let n11 = 0; n11 < t11; n11 += 1) r11[n11] = 255 & e11[n11];
        return r11;
      }
      function u2(e11, t11, r11) {
        let n11;
        if (t11 < 0 || e11.byteLength < t11) throw RangeError('"offset" is outside of buffer bounds');
        if (e11.byteLength < t11 + (r11 || 0)) throw RangeError('"length" is outside of buffer bounds');
        return Object.setPrototypeOf(n11 = void 0 === t11 && void 0 === r11 ? new Uint8Array(e11) : void 0 === r11 ? new Uint8Array(e11, t11) : new Uint8Array(e11, t11, r11), o10.prototype), n11;
      }
      function c2(e11) {
        if (e11 >= 2147483647) throw RangeError("Attempt to allocate Buffer larger than maximum size: 0x7fffffff bytes");
        return 0 | e11;
      }
      function f2(e11, t11) {
        if (o10.isBuffer(e11)) return e11.length;
        if (ArrayBuffer.isView(e11) || j2(e11, ArrayBuffer)) return e11.byteLength;
        if ("string" != typeof e11) throw TypeError('The "string" argument must be one of type string, Buffer, or ArrayBuffer. Received type ' + typeof e11);
        let r11 = e11.length, n11 = arguments.length > 2 && true === arguments[2];
        if (!n11 && 0 === r11) return 0;
        let i5 = false;
        for (; ; ) switch (t11) {
          case "ascii":
          case "latin1":
          case "binary":
            return r11;
          case "utf8":
          case "utf-8":
            return R2(e11).length;
          case "ucs2":
          case "ucs-2":
          case "utf16le":
          case "utf-16le":
            return 2 * r11;
          case "hex":
            return r11 >>> 1;
          case "base64":
            return C2(e11).length;
          default:
            if (i5) return n11 ? -1 : R2(e11).length;
            t11 = ("" + t11).toLowerCase(), i5 = true;
        }
      }
      function p2(t11, r11, n11) {
        let o11 = false;
        if ((void 0 === r11 || r11 < 0) && (r11 = 0), r11 > this.length || ((void 0 === n11 || n11 > this.length) && (n11 = this.length), n11 <= 0) || (n11 >>>= 0) <= (r11 >>>= 0)) return "";
        for (t11 || (t11 = "utf8"); ; ) switch (t11) {
          case "hex":
            return (function(e11, t12, r12) {
              let n12 = e11.length;
              (!t12 || t12 < 0) && (t12 = 0), (!r12 || r12 < 0 || r12 > n12) && (r12 = n12);
              let o12 = "";
              for (let n13 = t12; n13 < r12; ++n13) o12 += N2[e11[n13]];
              return o12;
            })(this, r11, n11);
          case "utf8":
          case "utf-8":
            return y2(this, r11, n11);
          case "ascii":
            return (function(e11, t12, r12) {
              let n12 = "";
              r12 = Math.min(e11.length, r12);
              for (let o12 = t12; o12 < r12; ++o12) n12 += String.fromCharCode(127 & e11[o12]);
              return n12;
            })(this, r11, n11);
          case "latin1":
          case "binary":
            return (function(e11, t12, r12) {
              let n12 = "";
              r12 = Math.min(e11.length, r12);
              for (let o12 = t12; o12 < r12; ++o12) n12 += String.fromCharCode(e11[o12]);
              return n12;
            })(this, r11, n11);
          case "base64":
            var i5, s3;
            return i5 = r11, s3 = n11, 0 === i5 && s3 === this.length ? e10.fromByteArray(this) : e10.fromByteArray(this.slice(i5, s3));
          case "ucs2":
          case "ucs-2":
          case "utf16le":
          case "utf-16le":
            return (function(e11, t12, r12) {
              let n12 = e11.slice(t12, r12), o12 = "";
              for (let e12 = 0; e12 < n12.length - 1; e12 += 2) o12 += String.fromCharCode(n12[e12] + 256 * n12[e12 + 1]);
              return o12;
            })(this, r11, n11);
          default:
            if (o11) throw TypeError("Unknown encoding: " + t11);
            t11 = (t11 + "").toLowerCase(), o11 = true;
        }
      }
      function h2(e11, t11, r11) {
        let n11 = e11[t11];
        e11[t11] = e11[r11], e11[r11] = n11;
      }
      function d2(e11, t11, r11, n11, i5) {
        var s3;
        if (0 === e11.length) return -1;
        if ("string" == typeof r11 ? (n11 = r11, r11 = 0) : r11 > 2147483647 ? r11 = 2147483647 : r11 < -2147483648 && (r11 = -2147483648), (s3 = r11 = +r11) != s3 && (r11 = i5 ? 0 : e11.length - 1), r11 < 0 && (r11 = e11.length + r11), r11 >= e11.length) {
          if (i5) return -1;
          r11 = e11.length - 1;
        } else if (r11 < 0) {
          if (!i5) return -1;
          r11 = 0;
        }
        if ("string" == typeof t11 && (t11 = o10.from(t11, n11)), o10.isBuffer(t11)) return 0 === t11.length ? -1 : g2(e11, t11, r11, n11, i5);
        if ("number" == typeof t11) return t11 &= 255, "function" == typeof Uint8Array.prototype.indexOf ? i5 ? Uint8Array.prototype.indexOf.call(e11, t11, r11) : Uint8Array.prototype.lastIndexOf.call(e11, t11, r11) : g2(e11, [t11], r11, n11, i5);
        throw TypeError("val must be string, number or Buffer");
      }
      function g2(e11, t11, r11, n11, o11) {
        let i5, s3 = 1, a3 = e11.length, l3 = t11.length;
        if (void 0 !== n11 && ("ucs2" === (n11 = String(n11).toLowerCase()) || "ucs-2" === n11 || "utf16le" === n11 || "utf-16le" === n11)) {
          if (e11.length < 2 || t11.length < 2) return -1;
          s3 = 2, a3 /= 2, l3 /= 2, r11 /= 2;
        }
        function u3(e12, t12) {
          return 1 === s3 ? e12[t12] : e12.readUInt16BE(t12 * s3);
        }
        if (o11) {
          let n12 = -1;
          for (i5 = r11; i5 < a3; i5++) if (u3(e11, i5) === u3(t11, -1 === n12 ? 0 : i5 - n12)) {
            if (-1 === n12 && (n12 = i5), i5 - n12 + 1 === l3) return n12 * s3;
          } else -1 !== n12 && (i5 -= i5 - n12), n12 = -1;
        } else for (r11 + l3 > a3 && (r11 = a3 - l3), i5 = r11; i5 >= 0; i5--) {
          let r12 = true;
          for (let n12 = 0; n12 < l3; n12++) if (u3(e11, i5 + n12) !== u3(t11, n12)) {
            r12 = false;
            break;
          }
          if (r12) return i5;
        }
        return -1;
      }
      function y2(e11, t11, r11) {
        r11 = Math.min(e11.length, r11);
        let n11 = [], o11 = t11;
        for (; o11 < r11; ) {
          let t12 = e11[o11], i5 = null, s3 = t12 > 239 ? 4 : t12 > 223 ? 3 : t12 > 191 ? 2 : 1;
          if (o11 + s3 <= r11) {
            let r12, n12, a3, l3;
            switch (s3) {
              case 1:
                t12 < 128 && (i5 = t12);
                break;
              case 2:
                (192 & (r12 = e11[o11 + 1])) == 128 && (l3 = (31 & t12) << 6 | 63 & r12) > 127 && (i5 = l3);
                break;
              case 3:
                r12 = e11[o11 + 1], n12 = e11[o11 + 2], (192 & r12) == 128 && (192 & n12) == 128 && (l3 = (15 & t12) << 12 | (63 & r12) << 6 | 63 & n12) > 2047 && (l3 < 55296 || l3 > 57343) && (i5 = l3);
                break;
              case 4:
                r12 = e11[o11 + 1], n12 = e11[o11 + 2], a3 = e11[o11 + 3], (192 & r12) == 128 && (192 & n12) == 128 && (192 & a3) == 128 && (l3 = (15 & t12) << 18 | (63 & r12) << 12 | (63 & n12) << 6 | 63 & a3) > 65535 && l3 < 1114112 && (i5 = l3);
            }
          }
          null === i5 ? (i5 = 65533, s3 = 1) : i5 > 65535 && (i5 -= 65536, n11.push(i5 >>> 10 & 1023 | 55296), i5 = 56320 | 1023 & i5), n11.push(i5), o11 += s3;
        }
        return (function(e12) {
          let t12 = e12.length;
          if (t12 <= 4096) return String.fromCharCode.apply(String, e12);
          let r12 = "", n12 = 0;
          for (; n12 < t12; ) r12 += String.fromCharCode.apply(String, e12.slice(n12, n12 += 4096));
          return r12;
        })(n11);
      }
      function b2(e11, t11, r11) {
        if (e11 % 1 != 0 || e11 < 0) throw RangeError("offset is not uint");
        if (e11 + t11 > r11) throw RangeError("Trying to access beyond buffer length");
      }
      function m2(e11, t11, r11, n11, i5, s3) {
        if (!o10.isBuffer(e11)) throw TypeError('"buffer" argument must be a Buffer instance');
        if (t11 > i5 || t11 < s3) throw RangeError('"value" argument is out of bounds');
        if (r11 + n11 > e11.length) throw RangeError("Index out of range");
      }
      function _2(e11, t11, r11, n11, o11) {
        x2(t11, n11, o11, e11, r11, 7);
        let i5 = Number(t11 & BigInt(4294967295));
        e11[r11++] = i5, i5 >>= 8, e11[r11++] = i5, i5 >>= 8, e11[r11++] = i5, i5 >>= 8, e11[r11++] = i5;
        let s3 = Number(t11 >> BigInt(32) & BigInt(4294967295));
        return e11[r11++] = s3, s3 >>= 8, e11[r11++] = s3, s3 >>= 8, e11[r11++] = s3, s3 >>= 8, e11[r11++] = s3, r11;
      }
      function v2(e11, t11, r11, n11, o11) {
        x2(t11, n11, o11, e11, r11, 7);
        let i5 = Number(t11 & BigInt(4294967295));
        e11[r11 + 7] = i5, i5 >>= 8, e11[r11 + 6] = i5, i5 >>= 8, e11[r11 + 5] = i5, i5 >>= 8, e11[r11 + 4] = i5;
        let s3 = Number(t11 >> BigInt(32) & BigInt(4294967295));
        return e11[r11 + 3] = s3, s3 >>= 8, e11[r11 + 2] = s3, s3 >>= 8, e11[r11 + 1] = s3, s3 >>= 8, e11[r11] = s3, r11 + 8;
      }
      function w2(e11, t11, r11, n11, o11, i5) {
        if (r11 + n11 > e11.length || r11 < 0) throw RangeError("Index out of range");
      }
      function S2(e11, r11, n11, o11, i5) {
        return r11 = +r11, n11 >>>= 0, i5 || w2(e11, r11, n11, 4), t10.write(e11, r11, n11, o11, 23, 4), n11 + 4;
      }
      function E2(e11, r11, n11, o11, i5) {
        return r11 = +r11, n11 >>>= 0, i5 || w2(e11, r11, n11, 8), t10.write(e11, r11, n11, o11, 52, 8), n11 + 8;
      }
      eJ.Buffer = o10, eJ.SlowBuffer = function(e11) {
        return +e11 != e11 && (e11 = 0), o10.alloc(+e11);
      }, eJ.INSPECT_MAX_BYTES = 50, eJ.kMaxLength = 2147483647, o10.TYPED_ARRAY_SUPPORT = (function() {
        try {
          let e11 = new Uint8Array(1), t11 = { foo: function() {
            return 42;
          } };
          return Object.setPrototypeOf(t11, Uint8Array.prototype), Object.setPrototypeOf(e11, t11), 42 === e11.foo();
        } catch (e11) {
          return false;
        }
      })(), !o10.TYPED_ARRAY_SUPPORT && "u" > typeof console && "function" == typeof console.error && console.error("This browser lacks typed array (Uint8Array) support which is required by `buffer` v5.x. Use `buffer` v4.x if you require old browser support."), Object.defineProperty(o10.prototype, "parent", { enumerable: true, get: function() {
        if (o10.isBuffer(this)) return this.buffer;
      } }), Object.defineProperty(o10.prototype, "offset", { enumerable: true, get: function() {
        if (o10.isBuffer(this)) return this.byteOffset;
      } }), o10.poolSize = 8192, o10.from = function(e11, t11, r11) {
        return i4(e11, t11, r11);
      }, Object.setPrototypeOf(o10.prototype, Uint8Array.prototype), Object.setPrototypeOf(o10, Uint8Array), o10.alloc = function(e11, t11, r11) {
        return s2(e11), e11 <= 0 ? n10(e11) : void 0 !== t11 ? "string" == typeof r11 ? n10(e11).fill(t11, r11) : n10(e11).fill(t11) : n10(e11);
      }, o10.allocUnsafe = function(e11) {
        return a2(e11);
      }, o10.allocUnsafeSlow = function(e11) {
        return a2(e11);
      }, o10.isBuffer = function(e11) {
        return null != e11 && true === e11._isBuffer && e11 !== o10.prototype;
      }, o10.compare = function(e11, t11) {
        if (j2(e11, Uint8Array) && (e11 = o10.from(e11, e11.offset, e11.byteLength)), j2(t11, Uint8Array) && (t11 = o10.from(t11, t11.offset, t11.byteLength)), !o10.isBuffer(e11) || !o10.isBuffer(t11)) throw TypeError('The "buf1", "buf2" arguments must be one of type Buffer or Uint8Array');
        if (e11 === t11) return 0;
        let r11 = e11.length, n11 = t11.length;
        for (let o11 = 0, i5 = Math.min(r11, n11); o11 < i5; ++o11) if (e11[o11] !== t11[o11]) {
          r11 = e11[o11], n11 = t11[o11];
          break;
        }
        return r11 < n11 ? -1 : n11 < r11 ? 1 : 0;
      }, o10.isEncoding = function(e11) {
        switch (String(e11).toLowerCase()) {
          case "hex":
          case "utf8":
          case "utf-8":
          case "ascii":
          case "latin1":
          case "binary":
          case "base64":
          case "ucs2":
          case "ucs-2":
          case "utf16le":
          case "utf-16le":
            return true;
          default:
            return false;
        }
      }, o10.concat = function(e11, t11) {
        let r11;
        if (!Array.isArray(e11)) throw TypeError('"list" argument must be an Array of Buffers');
        if (0 === e11.length) return o10.alloc(0);
        if (void 0 === t11) for (t11 = 0, r11 = 0; r11 < e11.length; ++r11) t11 += e11[r11].length;
        let n11 = o10.allocUnsafe(t11), i5 = 0;
        for (r11 = 0; r11 < e11.length; ++r11) {
          let t12 = e11[r11];
          if (j2(t12, Uint8Array)) i5 + t12.length > n11.length ? (o10.isBuffer(t12) || (t12 = o10.from(t12)), t12.copy(n11, i5)) : Uint8Array.prototype.set.call(n11, t12, i5);
          else if (o10.isBuffer(t12)) t12.copy(n11, i5);
          else throw TypeError('"list" argument must be an Array of Buffers');
          i5 += t12.length;
        }
        return n11;
      }, o10.byteLength = f2, o10.prototype._isBuffer = true, o10.prototype.swap16 = function() {
        let e11 = this.length;
        if (e11 % 2 != 0) throw RangeError("Buffer size must be a multiple of 16-bits");
        for (let t11 = 0; t11 < e11; t11 += 2) h2(this, t11, t11 + 1);
        return this;
      }, o10.prototype.swap32 = function() {
        let e11 = this.length;
        if (e11 % 4 != 0) throw RangeError("Buffer size must be a multiple of 32-bits");
        for (let t11 = 0; t11 < e11; t11 += 4) h2(this, t11, t11 + 3), h2(this, t11 + 1, t11 + 2);
        return this;
      }, o10.prototype.swap64 = function() {
        let e11 = this.length;
        if (e11 % 8 != 0) throw RangeError("Buffer size must be a multiple of 64-bits");
        for (let t11 = 0; t11 < e11; t11 += 8) h2(this, t11, t11 + 7), h2(this, t11 + 1, t11 + 6), h2(this, t11 + 2, t11 + 5), h2(this, t11 + 3, t11 + 4);
        return this;
      }, o10.prototype.toString = function() {
        let e11 = this.length;
        return 0 === e11 ? "" : 0 == arguments.length ? y2(this, 0, e11) : p2.apply(this, arguments);
      }, o10.prototype.toLocaleString = o10.prototype.toString, o10.prototype.equals = function(e11) {
        if (!o10.isBuffer(e11)) throw TypeError("Argument must be a Buffer");
        return this === e11 || 0 === o10.compare(this, e11);
      }, o10.prototype.inspect = function() {
        let e11 = "", t11 = eJ.INSPECT_MAX_BYTES;
        return e11 = this.toString("hex", 0, t11).replace(/(.{2})/g, "$1 ").trim(), this.length > t11 && (e11 += " ... "), "<Buffer " + e11 + ">";
      }, r10 && (o10.prototype[r10] = o10.prototype.inspect), o10.prototype.compare = function(e11, t11, r11, n11, i5) {
        if (j2(e11, Uint8Array) && (e11 = o10.from(e11, e11.offset, e11.byteLength)), !o10.isBuffer(e11)) throw TypeError('The "target" argument must be one of type Buffer or Uint8Array. Received type ' + typeof e11);
        if (void 0 === t11 && (t11 = 0), void 0 === r11 && (r11 = e11 ? e11.length : 0), void 0 === n11 && (n11 = 0), void 0 === i5 && (i5 = this.length), t11 < 0 || r11 > e11.length || n11 < 0 || i5 > this.length) throw RangeError("out of range index");
        if (n11 >= i5 && t11 >= r11) return 0;
        if (n11 >= i5) return -1;
        if (t11 >= r11) return 1;
        if (t11 >>>= 0, r11 >>>= 0, n11 >>>= 0, i5 >>>= 0, this === e11) return 0;
        let s3 = i5 - n11, a3 = r11 - t11, l3 = Math.min(s3, a3), u3 = this.slice(n11, i5), c3 = e11.slice(t11, r11);
        for (let e12 = 0; e12 < l3; ++e12) if (u3[e12] !== c3[e12]) {
          s3 = u3[e12], a3 = c3[e12];
          break;
        }
        return s3 < a3 ? -1 : a3 < s3 ? 1 : 0;
      }, o10.prototype.includes = function(e11, t11, r11) {
        return -1 !== this.indexOf(e11, t11, r11);
      }, o10.prototype.indexOf = function(e11, t11, r11) {
        return d2(this, e11, t11, r11, true);
      }, o10.prototype.lastIndexOf = function(e11, t11, r11) {
        return d2(this, e11, t11, r11, false);
      }, o10.prototype.write = function(e11, t11, r11, n11) {
        var o11, i5, s3, a3, l3, u3, c3, f3;
        if (void 0 === t11) n11 = "utf8", r11 = this.length, t11 = 0;
        else if (void 0 === r11 && "string" == typeof t11) n11 = t11, r11 = this.length, t11 = 0;
        else if (isFinite(t11)) t11 >>>= 0, isFinite(r11) ? (r11 >>>= 0, void 0 === n11 && (n11 = "utf8")) : (n11 = r11, r11 = void 0);
        else throw Error("Buffer.write(string, encoding, offset[, length]) is no longer supported");
        let p3 = this.length - t11;
        if ((void 0 === r11 || r11 > p3) && (r11 = p3), e11.length > 0 && (r11 < 0 || t11 < 0) || t11 > this.length) throw RangeError("Attempt to write outside buffer bounds");
        n11 || (n11 = "utf8");
        let h3 = false;
        for (; ; ) switch (n11) {
          case "hex":
            return (function(e12, t12, r12, n12) {
              let o12;
              r12 = Number(r12) || 0;
              let i6 = e12.length - r12;
              n12 ? (n12 = Number(n12)) > i6 && (n12 = i6) : n12 = i6;
              let s4 = t12.length;
              for (n12 > s4 / 2 && (n12 = s4 / 2), o12 = 0; o12 < n12; ++o12) {
                let n13 = parseInt(t12.substr(2 * o12, 2), 16);
                if (n13 != n13) break;
                e12[r12 + o12] = n13;
              }
              return o12;
            })(this, e11, t11, r11);
          case "utf8":
          case "utf-8":
            return o11 = t11, i5 = r11, M2(R2(e11, this.length - o11), this, o11, i5);
          case "ascii":
          case "latin1":
          case "binary":
            return s3 = t11, a3 = r11, M2((function(e12) {
              let t12 = [];
              for (let r12 = 0; r12 < e12.length; ++r12) t12.push(255 & e12.charCodeAt(r12));
              return t12;
            })(e11), this, s3, a3);
          case "base64":
            return l3 = t11, u3 = r11, M2(C2(e11), this, l3, u3);
          case "ucs2":
          case "ucs-2":
          case "utf16le":
          case "utf-16le":
            return c3 = t11, f3 = r11, M2((function(e12, t12) {
              let r12, n12, o12 = [];
              for (let i6 = 0; i6 < e12.length && !((t12 -= 2) < 0); ++i6) n12 = (r12 = e12.charCodeAt(i6)) >> 8, o12.push(r12 % 256), o12.push(n12);
              return o12;
            })(e11, this.length - c3), this, c3, f3);
          default:
            if (h3) throw TypeError("Unknown encoding: " + n11);
            n11 = ("" + n11).toLowerCase(), h3 = true;
        }
      }, o10.prototype.toJSON = function() {
        return { type: "Buffer", data: Array.prototype.slice.call(this._arr || this, 0) };
      }, o10.prototype.slice = function(e11, t11) {
        let r11 = this.length;
        e11 = ~~e11, t11 = void 0 === t11 ? r11 : ~~t11, e11 < 0 ? (e11 += r11) < 0 && (e11 = 0) : e11 > r11 && (e11 = r11), t11 < 0 ? (t11 += r11) < 0 && (t11 = 0) : t11 > r11 && (t11 = r11), t11 < e11 && (t11 = e11);
        let n11 = this.subarray(e11, t11);
        return Object.setPrototypeOf(n11, o10.prototype), n11;
      }, o10.prototype.readUintLE = o10.prototype.readUIntLE = function(e11, t11, r11) {
        e11 >>>= 0, t11 >>>= 0, r11 || b2(e11, t11, this.length);
        let n11 = this[e11], o11 = 1, i5 = 0;
        for (; ++i5 < t11 && (o11 *= 256); ) n11 += this[e11 + i5] * o11;
        return n11;
      }, o10.prototype.readUintBE = o10.prototype.readUIntBE = function(e11, t11, r11) {
        e11 >>>= 0, t11 >>>= 0, r11 || b2(e11, t11, this.length);
        let n11 = this[e11 + --t11], o11 = 1;
        for (; t11 > 0 && (o11 *= 256); ) n11 += this[e11 + --t11] * o11;
        return n11;
      }, o10.prototype.readUint8 = o10.prototype.readUInt8 = function(e11, t11) {
        return e11 >>>= 0, t11 || b2(e11, 1, this.length), this[e11];
      }, o10.prototype.readUint16LE = o10.prototype.readUInt16LE = function(e11, t11) {
        return e11 >>>= 0, t11 || b2(e11, 2, this.length), this[e11] | this[e11 + 1] << 8;
      }, o10.prototype.readUint16BE = o10.prototype.readUInt16BE = function(e11, t11) {
        return e11 >>>= 0, t11 || b2(e11, 2, this.length), this[e11] << 8 | this[e11 + 1];
      }, o10.prototype.readUint32LE = o10.prototype.readUInt32LE = function(e11, t11) {
        return e11 >>>= 0, t11 || b2(e11, 4, this.length), (this[e11] | this[e11 + 1] << 8 | this[e11 + 2] << 16) + 16777216 * this[e11 + 3];
      }, o10.prototype.readUint32BE = o10.prototype.readUInt32BE = function(e11, t11) {
        return e11 >>>= 0, t11 || b2(e11, 4, this.length), 16777216 * this[e11] + (this[e11 + 1] << 16 | this[e11 + 2] << 8 | this[e11 + 3]);
      }, o10.prototype.readBigUInt64LE = B2(function(e11) {
        O2(e11 >>>= 0, "offset");
        let t11 = this[e11], r11 = this[e11 + 7];
        (void 0 === t11 || void 0 === r11) && P2(e11, this.length - 8);
        let n11 = t11 + 256 * this[++e11] + 65536 * this[++e11] + 16777216 * this[++e11], o11 = this[++e11] + 256 * this[++e11] + 65536 * this[++e11] + 16777216 * r11;
        return BigInt(n11) + (BigInt(o11) << BigInt(32));
      }), o10.prototype.readBigUInt64BE = B2(function(e11) {
        O2(e11 >>>= 0, "offset");
        let t11 = this[e11], r11 = this[e11 + 7];
        (void 0 === t11 || void 0 === r11) && P2(e11, this.length - 8);
        let n11 = 16777216 * t11 + 65536 * this[++e11] + 256 * this[++e11] + this[++e11], o11 = 16777216 * this[++e11] + 65536 * this[++e11] + 256 * this[++e11] + r11;
        return (BigInt(n11) << BigInt(32)) + BigInt(o11);
      }), o10.prototype.readIntLE = function(e11, t11, r11) {
        e11 >>>= 0, t11 >>>= 0, r11 || b2(e11, t11, this.length);
        let n11 = this[e11], o11 = 1, i5 = 0;
        for (; ++i5 < t11 && (o11 *= 256); ) n11 += this[e11 + i5] * o11;
        return n11 >= (o11 *= 128) && (n11 -= Math.pow(2, 8 * t11)), n11;
      }, o10.prototype.readIntBE = function(e11, t11, r11) {
        e11 >>>= 0, t11 >>>= 0, r11 || b2(e11, t11, this.length);
        let n11 = t11, o11 = 1, i5 = this[e11 + --n11];
        for (; n11 > 0 && (o11 *= 256); ) i5 += this[e11 + --n11] * o11;
        return i5 >= (o11 *= 128) && (i5 -= Math.pow(2, 8 * t11)), i5;
      }, o10.prototype.readInt8 = function(e11, t11) {
        return e11 >>>= 0, t11 || b2(e11, 1, this.length), 128 & this[e11] ? -((255 - this[e11] + 1) * 1) : this[e11];
      }, o10.prototype.readInt16LE = function(e11, t11) {
        e11 >>>= 0, t11 || b2(e11, 2, this.length);
        let r11 = this[e11] | this[e11 + 1] << 8;
        return 32768 & r11 ? 4294901760 | r11 : r11;
      }, o10.prototype.readInt16BE = function(e11, t11) {
        e11 >>>= 0, t11 || b2(e11, 2, this.length);
        let r11 = this[e11 + 1] | this[e11] << 8;
        return 32768 & r11 ? 4294901760 | r11 : r11;
      }, o10.prototype.readInt32LE = function(e11, t11) {
        return e11 >>>= 0, t11 || b2(e11, 4, this.length), this[e11] | this[e11 + 1] << 8 | this[e11 + 2] << 16 | this[e11 + 3] << 24;
      }, o10.prototype.readInt32BE = function(e11, t11) {
        return e11 >>>= 0, t11 || b2(e11, 4, this.length), this[e11] << 24 | this[e11 + 1] << 16 | this[e11 + 2] << 8 | this[e11 + 3];
      }, o10.prototype.readBigInt64LE = B2(function(e11) {
        O2(e11 >>>= 0, "offset");
        let t11 = this[e11], r11 = this[e11 + 7];
        return (void 0 === t11 || void 0 === r11) && P2(e11, this.length - 8), (BigInt(this[e11 + 4] + 256 * this[e11 + 5] + 65536 * this[e11 + 6] + (r11 << 24)) << BigInt(32)) + BigInt(t11 + 256 * this[++e11] + 65536 * this[++e11] + 16777216 * this[++e11]);
      }), o10.prototype.readBigInt64BE = B2(function(e11) {
        O2(e11 >>>= 0, "offset");
        let t11 = this[e11], r11 = this[e11 + 7];
        return (void 0 === t11 || void 0 === r11) && P2(e11, this.length - 8), (BigInt((t11 << 24) + 65536 * this[++e11] + 256 * this[++e11] + this[++e11]) << BigInt(32)) + BigInt(16777216 * this[++e11] + 65536 * this[++e11] + 256 * this[++e11] + r11);
      }), o10.prototype.readFloatLE = function(e11, r11) {
        return e11 >>>= 0, r11 || b2(e11, 4, this.length), t10.read(this, e11, true, 23, 4);
      }, o10.prototype.readFloatBE = function(e11, r11) {
        return e11 >>>= 0, r11 || b2(e11, 4, this.length), t10.read(this, e11, false, 23, 4);
      }, o10.prototype.readDoubleLE = function(e11, r11) {
        return e11 >>>= 0, r11 || b2(e11, 8, this.length), t10.read(this, e11, true, 52, 8);
      }, o10.prototype.readDoubleBE = function(e11, r11) {
        return e11 >>>= 0, r11 || b2(e11, 8, this.length), t10.read(this, e11, false, 52, 8);
      }, o10.prototype.writeUintLE = o10.prototype.writeUIntLE = function(e11, t11, r11, n11) {
        if (e11 = +e11, t11 >>>= 0, r11 >>>= 0, !n11) {
          let n12 = Math.pow(2, 8 * r11) - 1;
          m2(this, e11, t11, r11, n12, 0);
        }
        let o11 = 1, i5 = 0;
        for (this[t11] = 255 & e11; ++i5 < r11 && (o11 *= 256); ) this[t11 + i5] = e11 / o11 & 255;
        return t11 + r11;
      }, o10.prototype.writeUintBE = o10.prototype.writeUIntBE = function(e11, t11, r11, n11) {
        if (e11 = +e11, t11 >>>= 0, r11 >>>= 0, !n11) {
          let n12 = Math.pow(2, 8 * r11) - 1;
          m2(this, e11, t11, r11, n12, 0);
        }
        let o11 = r11 - 1, i5 = 1;
        for (this[t11 + o11] = 255 & e11; --o11 >= 0 && (i5 *= 256); ) this[t11 + o11] = e11 / i5 & 255;
        return t11 + r11;
      }, o10.prototype.writeUint8 = o10.prototype.writeUInt8 = function(e11, t11, r11) {
        return e11 = +e11, t11 >>>= 0, r11 || m2(this, e11, t11, 1, 255, 0), this[t11] = 255 & e11, t11 + 1;
      }, o10.prototype.writeUint16LE = o10.prototype.writeUInt16LE = function(e11, t11, r11) {
        return e11 = +e11, t11 >>>= 0, r11 || m2(this, e11, t11, 2, 65535, 0), this[t11] = 255 & e11, this[t11 + 1] = e11 >>> 8, t11 + 2;
      }, o10.prototype.writeUint16BE = o10.prototype.writeUInt16BE = function(e11, t11, r11) {
        return e11 = +e11, t11 >>>= 0, r11 || m2(this, e11, t11, 2, 65535, 0), this[t11] = e11 >>> 8, this[t11 + 1] = 255 & e11, t11 + 2;
      }, o10.prototype.writeUint32LE = o10.prototype.writeUInt32LE = function(e11, t11, r11) {
        return e11 = +e11, t11 >>>= 0, r11 || m2(this, e11, t11, 4, 4294967295, 0), this[t11 + 3] = e11 >>> 24, this[t11 + 2] = e11 >>> 16, this[t11 + 1] = e11 >>> 8, this[t11] = 255 & e11, t11 + 4;
      }, o10.prototype.writeUint32BE = o10.prototype.writeUInt32BE = function(e11, t11, r11) {
        return e11 = +e11, t11 >>>= 0, r11 || m2(this, e11, t11, 4, 4294967295, 0), this[t11] = e11 >>> 24, this[t11 + 1] = e11 >>> 16, this[t11 + 2] = e11 >>> 8, this[t11 + 3] = 255 & e11, t11 + 4;
      }, o10.prototype.writeBigUInt64LE = B2(function(e11, t11 = 0) {
        return _2(this, e11, t11, BigInt(0), BigInt("0xffffffffffffffff"));
      }), o10.prototype.writeBigUInt64BE = B2(function(e11, t11 = 0) {
        return v2(this, e11, t11, BigInt(0), BigInt("0xffffffffffffffff"));
      }), o10.prototype.writeIntLE = function(e11, t11, r11, n11) {
        if (e11 = +e11, t11 >>>= 0, !n11) {
          let n12 = Math.pow(2, 8 * r11 - 1);
          m2(this, e11, t11, r11, n12 - 1, -n12);
        }
        let o11 = 0, i5 = 1, s3 = 0;
        for (this[t11] = 255 & e11; ++o11 < r11 && (i5 *= 256); ) e11 < 0 && 0 === s3 && 0 !== this[t11 + o11 - 1] && (s3 = 1), this[t11 + o11] = (e11 / i5 >> 0) - s3 & 255;
        return t11 + r11;
      }, o10.prototype.writeIntBE = function(e11, t11, r11, n11) {
        if (e11 = +e11, t11 >>>= 0, !n11) {
          let n12 = Math.pow(2, 8 * r11 - 1);
          m2(this, e11, t11, r11, n12 - 1, -n12);
        }
        let o11 = r11 - 1, i5 = 1, s3 = 0;
        for (this[t11 + o11] = 255 & e11; --o11 >= 0 && (i5 *= 256); ) e11 < 0 && 0 === s3 && 0 !== this[t11 + o11 + 1] && (s3 = 1), this[t11 + o11] = (e11 / i5 >> 0) - s3 & 255;
        return t11 + r11;
      }, o10.prototype.writeInt8 = function(e11, t11, r11) {
        return e11 = +e11, t11 >>>= 0, r11 || m2(this, e11, t11, 1, 127, -128), e11 < 0 && (e11 = 255 + e11 + 1), this[t11] = 255 & e11, t11 + 1;
      }, o10.prototype.writeInt16LE = function(e11, t11, r11) {
        return e11 = +e11, t11 >>>= 0, r11 || m2(this, e11, t11, 2, 32767, -32768), this[t11] = 255 & e11, this[t11 + 1] = e11 >>> 8, t11 + 2;
      }, o10.prototype.writeInt16BE = function(e11, t11, r11) {
        return e11 = +e11, t11 >>>= 0, r11 || m2(this, e11, t11, 2, 32767, -32768), this[t11] = e11 >>> 8, this[t11 + 1] = 255 & e11, t11 + 2;
      }, o10.prototype.writeInt32LE = function(e11, t11, r11) {
        return e11 = +e11, t11 >>>= 0, r11 || m2(this, e11, t11, 4, 2147483647, -2147483648), this[t11] = 255 & e11, this[t11 + 1] = e11 >>> 8, this[t11 + 2] = e11 >>> 16, this[t11 + 3] = e11 >>> 24, t11 + 4;
      }, o10.prototype.writeInt32BE = function(e11, t11, r11) {
        return e11 = +e11, t11 >>>= 0, r11 || m2(this, e11, t11, 4, 2147483647, -2147483648), e11 < 0 && (e11 = 4294967295 + e11 + 1), this[t11] = e11 >>> 24, this[t11 + 1] = e11 >>> 16, this[t11 + 2] = e11 >>> 8, this[t11 + 3] = 255 & e11, t11 + 4;
      }, o10.prototype.writeBigInt64LE = B2(function(e11, t11 = 0) {
        return _2(this, e11, t11, -BigInt("0x8000000000000000"), BigInt("0x7fffffffffffffff"));
      }), o10.prototype.writeBigInt64BE = B2(function(e11, t11 = 0) {
        return v2(this, e11, t11, -BigInt("0x8000000000000000"), BigInt("0x7fffffffffffffff"));
      }), o10.prototype.writeFloatLE = function(e11, t11, r11) {
        return S2(this, e11, t11, true, r11);
      }, o10.prototype.writeFloatBE = function(e11, t11, r11) {
        return S2(this, e11, t11, false, r11);
      }, o10.prototype.writeDoubleLE = function(e11, t11, r11) {
        return E2(this, e11, t11, true, r11);
      }, o10.prototype.writeDoubleBE = function(e11, t11, r11) {
        return E2(this, e11, t11, false, r11);
      }, o10.prototype.copy = function(e11, t11, r11, n11) {
        if (!o10.isBuffer(e11)) throw TypeError("argument should be a Buffer");
        if (r11 || (r11 = 0), n11 || 0 === n11 || (n11 = this.length), t11 >= e11.length && (t11 = e11.length), t11 || (t11 = 0), n11 > 0 && n11 < r11 && (n11 = r11), n11 === r11 || 0 === e11.length || 0 === this.length) return 0;
        if (t11 < 0) throw RangeError("targetStart out of bounds");
        if (r11 < 0 || r11 >= this.length) throw RangeError("Index out of range");
        if (n11 < 0) throw RangeError("sourceEnd out of bounds");
        n11 > this.length && (n11 = this.length), e11.length - t11 < n11 - r11 && (n11 = e11.length - t11 + r11);
        let i5 = n11 - r11;
        return this === e11 && "function" == typeof Uint8Array.prototype.copyWithin ? this.copyWithin(t11, r11, n11) : Uint8Array.prototype.set.call(e11, this.subarray(r11, n11), t11), i5;
      }, o10.prototype.fill = function(e11, t11, r11, n11) {
        let i5;
        if ("string" == typeof e11) {
          if ("string" == typeof t11 ? (n11 = t11, t11 = 0, r11 = this.length) : "string" == typeof r11 && (n11 = r11, r11 = this.length), void 0 !== n11 && "string" != typeof n11) throw TypeError("encoding must be a string");
          if ("string" == typeof n11 && !o10.isEncoding(n11)) throw TypeError("Unknown encoding: " + n11);
          if (1 === e11.length) {
            let t12 = e11.charCodeAt(0);
            ("utf8" === n11 && t12 < 128 || "latin1" === n11) && (e11 = t12);
          }
        } else "number" == typeof e11 ? e11 &= 255 : "boolean" == typeof e11 && (e11 = Number(e11));
        if (t11 < 0 || this.length < t11 || this.length < r11) throw RangeError("Out of range index");
        if (r11 <= t11) return this;
        if (t11 >>>= 0, r11 = void 0 === r11 ? this.length : r11 >>> 0, e11 || (e11 = 0), "number" == typeof e11) for (i5 = t11; i5 < r11; ++i5) this[i5] = e11;
        else {
          let s3 = o10.isBuffer(e11) ? e11 : o10.from(e11, n11), a3 = s3.length;
          if (0 === a3) throw TypeError('The value "' + e11 + '" is invalid for argument "value"');
          for (i5 = 0; i5 < r11 - t11; ++i5) this[i5 + t11] = s3[i5 % a3];
        }
        return this;
      };
      let A2 = {};
      function k2(e11, t11, r11) {
        A2[e11] = class extends r11 {
          constructor() {
            super(), Object.defineProperty(this, "message", { value: t11.apply(this, arguments), writable: true, configurable: true }), this.name = `${this.name} [${e11}]`, this.stack, delete this.name;
          }
          get code() {
            return e11;
          }
          set code(e12) {
            Object.defineProperty(this, "code", { configurable: true, enumerable: true, value: e12, writable: true });
          }
          toString() {
            return `${this.name} [${e11}]: ${this.message}`;
          }
        };
      }
      function I2(e11) {
        let t11 = "", r11 = e11.length, n11 = "-" === e11[0] ? 1 : 0;
        for (; r11 >= n11 + 4; r11 -= 3) t11 = `_${e11.slice(r11 - 3, r11)}${t11}`;
        return `${e11.slice(0, r11)}${t11}`;
      }
      function x2(e11, t11, r11, n11, o11, i5) {
        if (e11 > r11 || e11 < t11) {
          let r12 = "bigint" == typeof t11 ? "n" : "", n12;
          throw n12 = 0 === t11 || t11 === BigInt(0) ? `>= 0${r12} and < 2${r12} ** ${(i5 + 1) * 8}${r12}` : `>= -(2${r12} ** ${(i5 + 1) * 8 - 1}${r12}) and < 2 ** ${(i5 + 1) * 8 - 1}${r12}`, new A2.ERR_OUT_OF_RANGE("value", n12, e11);
        }
        O2(o11, "offset"), (void 0 === n11[o11] || void 0 === n11[o11 + i5]) && P2(o11, n11.length - (i5 + 1));
      }
      function O2(e11, t11) {
        if ("number" != typeof e11) throw new A2.ERR_INVALID_ARG_TYPE(t11, "number", e11);
      }
      function P2(e11, t11, r11) {
        throw Math.floor(e11) !== e11 ? (O2(e11, r11), new A2.ERR_OUT_OF_RANGE("offset", "an integer", e11)) : t11 < 0 ? new A2.ERR_BUFFER_OUT_OF_BOUNDS() : new A2.ERR_OUT_OF_RANGE("offset", `>= 0 and <= ${t11}`, e11);
      }
      k2("ERR_BUFFER_OUT_OF_BOUNDS", function(e11) {
        return e11 ? `${e11} is outside of buffer bounds` : "Attempt to access memory outside buffer bounds";
      }, RangeError), k2("ERR_INVALID_ARG_TYPE", function(e11, t11) {
        return `The "${e11}" argument must be of type number. Received type ${typeof t11}`;
      }, TypeError), k2("ERR_OUT_OF_RANGE", function(e11, t11, r11) {
        let n11 = `The value of "${e11}" is out of range.`, o11 = r11;
        return Number.isInteger(r11) && Math.abs(r11) > 4294967296 ? o11 = I2(String(r11)) : "bigint" == typeof r11 && (o11 = String(r11), (r11 > BigInt(2) ** BigInt(32) || r11 < -(BigInt(2) ** BigInt(32))) && (o11 = I2(o11)), o11 += "n"), n11 += ` It must be ${t11}. Received ${o11}`;
      }, RangeError);
      let T2 = /[^+/0-9A-Za-z-_]/g;
      function R2(e11, t11) {
        t11 = t11 || 1 / 0;
        let r11, n11 = e11.length, o11 = null, i5 = [];
        for (let s3 = 0; s3 < n11; ++s3) {
          if ((r11 = e11.charCodeAt(s3)) > 55295 && r11 < 57344) {
            if (!o11) {
              if (r11 > 56319 || s3 + 1 === n11) {
                (t11 -= 3) > -1 && i5.push(239, 191, 189);
                continue;
              }
              o11 = r11;
              continue;
            }
            if (r11 < 56320) {
              (t11 -= 3) > -1 && i5.push(239, 191, 189), o11 = r11;
              continue;
            }
            r11 = (o11 - 55296 << 10 | r11 - 56320) + 65536;
          } else o11 && (t11 -= 3) > -1 && i5.push(239, 191, 189);
          if (o11 = null, r11 < 128) {
            if ((t11 -= 1) < 0) break;
            i5.push(r11);
          } else if (r11 < 2048) {
            if ((t11 -= 2) < 0) break;
            i5.push(r11 >> 6 | 192, 63 & r11 | 128);
          } else if (r11 < 65536) {
            if ((t11 -= 3) < 0) break;
            i5.push(r11 >> 12 | 224, r11 >> 6 & 63 | 128, 63 & r11 | 128);
          } else if (r11 < 1114112) {
            if ((t11 -= 4) < 0) break;
            i5.push(r11 >> 18 | 240, r11 >> 12 & 63 | 128, r11 >> 6 & 63 | 128, 63 & r11 | 128);
          } else throw Error("Invalid code point");
        }
        return i5;
      }
      function C2(t11) {
        return e10.toByteArray((function(e11) {
          if ((e11 = (e11 = e11.split("=")[0]).trim().replace(T2, "")).length < 2) return "";
          for (; e11.length % 4 != 0; ) e11 += "=";
          return e11;
        })(t11));
      }
      function M2(e11, t11, r11, n11) {
        let o11;
        for (o11 = 0; o11 < n11 && !(o11 + r11 >= t11.length || o11 >= e11.length); ++o11) t11[o11 + r11] = e11[o11];
        return o11;
      }
      function j2(e11, t11) {
        return e11 instanceof t11 || null != e11 && null != e11.constructor && null != e11.constructor.name && e11.constructor.name === t11.name;
      }
      let N2 = (function() {
        let e11 = "0123456789abcdef", t11 = Array(256);
        for (let r11 = 0; r11 < 16; ++r11) {
          let n11 = 16 * r11;
          for (let o11 = 0; o11 < 16; ++o11) t11[n11 + o11] = e11[r11] + e11[o11];
        }
        return t11;
      })();
      function B2(e11) {
        return typeof BigInt > "u" ? L2 : e11;
      }
      function L2() {
        throw Error("BigInt not supported");
      }
      return eJ;
    })()).Buffer, e3.SlowBuffer, e3.INSPECT_MAX_BYTES, e3.kMaxLength, e6 = e3.Buffer, e5 = e3.INSPECT_MAX_BYTES, e4 = e3.kMaxLength;
  }), e9 = a(() => {
    e8();
  }), e7 = l((e10, t10) => {
    p(), e9(), e0();
    var r10 = class extends Error {
      constructor(e11) {
        if (!Array.isArray(e11)) throw TypeError(`Expected input to be an Array, got ${typeof e11}`);
        let t11 = "";
        for (let r11 = 0; r11 < e11.length; r11++) t11 += `    ${e11[r11].stack}
`;
        super(t11), this.name = "AggregateError", this.errors = e11;
      }
    };
    t10.exports = { AggregateError: r10, ArrayIsArray: (e11) => Array.isArray(e11), ArrayPrototypeIncludes: (e11, t11) => e11.includes(t11), ArrayPrototypeIndexOf: (e11, t11) => e11.indexOf(t11), ArrayPrototypeJoin: (e11, t11) => e11.join(t11), ArrayPrototypeMap: (e11, t11) => e11.map(t11), ArrayPrototypePop: (e11, t11) => e11.pop(t11), ArrayPrototypePush: (e11, t11) => e11.push(t11), ArrayPrototypeSlice: (e11, t11, r11) => e11.slice(t11, r11), Error, FunctionPrototypeCall: (e11, t11, ...r11) => e11.call(t11, ...r11), FunctionPrototypeSymbolHasInstance: (e11, t11) => Function.prototype[Symbol.hasInstance].call(e11, t11), MathFloor: Math.floor, Number, NumberIsInteger: Number.isInteger, NumberIsNaN: Number.isNaN, NumberMAX_SAFE_INTEGER: Number.MAX_SAFE_INTEGER, NumberMIN_SAFE_INTEGER: Number.MIN_SAFE_INTEGER, NumberParseInt: Number.parseInt, ObjectDefineProperties: (e11, t11) => Object.defineProperties(e11, t11), ObjectDefineProperty: (e11, t11, r11) => Object.defineProperty(e11, t11, r11), ObjectGetOwnPropertyDescriptor: (e11, t11) => Object.getOwnPropertyDescriptor(e11, t11), ObjectKeys: (e11) => Object.keys(e11), ObjectSetPrototypeOf: (e11, t11) => Object.setPrototypeOf(e11, t11), Promise, PromisePrototypeCatch: (e11, t11) => e11.catch(t11), PromisePrototypeThen: (e11, t11, r11) => e11.then(t11, r11), PromiseReject: (e11) => Promise.reject(e11), PromiseResolve: (e11) => Promise.resolve(e11), ReflectApply: Reflect.apply, RegExpPrototypeTest: (e11, t11) => e11.test(t11), SafeSet: Set, String, StringPrototypeSlice: (e11, t11, r11) => e11.slice(t11, r11), StringPrototypeToLowerCase: (e11) => e11.toLowerCase(), StringPrototypeToUpperCase: (e11) => e11.toUpperCase(), StringPrototypeTrim: (e11) => e11.trim(), Symbol, SymbolFor: Symbol.for, SymbolAsyncIterator: Symbol.asyncIterator, SymbolHasInstance: Symbol.hasInstance, SymbolIterator: Symbol.iterator, SymbolDispose: Symbol.dispose || /* @__PURE__ */ Symbol("Symbol.dispose"), SymbolAsyncDispose: Symbol.asyncDispose || /* @__PURE__ */ Symbol("Symbol.asyncDispose"), TypedArrayPrototypeSet: (e11, t11, r11) => e11.set(t11, r11), Boolean, Uint8Array };
  }), te = l((e10, t10) => {
    p(), e9(), e0(), t10.exports = { format: (e11, ...t11) => e11.replace(/%([sdifj])/g, function(...[e12, r10]) {
      let n10 = t11.shift();
      return "f" === r10 ? n10.toFixed(6) : "j" === r10 ? JSON.stringify(n10) : "s" === r10 && "object" == typeof n10 ? `${n10.constructor !== Object ? n10.constructor.name : ""} {}`.trim() : n10.toString();
    }), inspect(e11) {
      switch (typeof e11) {
        case "string":
          if (e11.includes("'")) {
            if (!e11.includes('"')) return `"${e11}"`;
            if (!e11.includes("`") && !e11.includes("${")) return `\`${e11}\``;
          }
          return `'${e11}'`;
        case "number":
          return isNaN(e11) ? "NaN" : Object.is(e11, -0) ? String(e11) : e11;
        case "bigint":
          return `${String(e11)}n`;
        case "boolean":
        case "undefined":
          return String(e11);
        case "object":
          return "{}";
      }
    } };
  }), tt = l((e10, t10) => {
    p(), e9(), e0();
    var { format: r10, inspect: n10 } = te(), { AggregateError: o10 } = e7(), i4 = globalThis.AggregateError || o10, s2 = /* @__PURE__ */ Symbol("kIsNodeError"), a2 = ["string", "function", "number", "object", "Function", "Object", "boolean", "bigint", "symbol"], l2 = /^([A-Z][a-z0-9]*)+$/, u2 = {};
    function c2(e11, t11) {
      if (!e11) throw new u2.ERR_INTERNAL_ASSERTION(t11);
    }
    function f2(e11) {
      let t11 = "", r11 = e11.length, n11 = "-" === e11[0] ? 1 : 0;
      for (; r11 >= n11 + 4; r11 -= 3) t11 = `_${e11.slice(r11 - 3, r11)}${t11}`;
      return `${e11.slice(0, r11)}${t11}`;
    }
    function h2(e11, t11, n11) {
      n11 || (n11 = Error);
      class o11 extends n11 {
        constructor(...n12) {
          super((function(e12, t12, n13) {
            if ("function" == typeof t12) return c2(t12.length <= n13.length, `Code: ${e12}; The provided arguments length (${n13.length}) does not match the required ones (${t12.length}).`), t12(...n13);
            let o12 = (t12.match(/%[dfijoOs]/g) || []).length;
            return c2(o12 === n13.length, `Code: ${e12}; The provided arguments length (${n13.length}) does not match the required ones (${o12}).`), 0 === n13.length ? t12 : r10(t12, ...n13);
          })(e11, t11, n12));
        }
        toString() {
          return `${this.name} [${e11}]: ${this.message}`;
        }
      }
      Object.defineProperties(o11.prototype, { name: { value: n11.name, writable: true, enumerable: false, configurable: true }, toString: { value() {
        return `${this.name} [${e11}]: ${this.message}`;
      }, writable: true, enumerable: false, configurable: true } }), o11.prototype.code = e11, o11.prototype[s2] = true, u2[e11] = o11;
    }
    function d2(e11) {
      let t11 = "__node_internal_" + e11.name;
      return Object.defineProperty(e11, "name", { value: t11 }), e11;
    }
    var g2 = class extends Error {
      constructor(e11 = "The operation was aborted", t11) {
        if (void 0 !== t11 && "object" != typeof t11) throw new u2.ERR_INVALID_ARG_TYPE("options", "Object", t11);
        super(e11, t11), this.code = "ABORT_ERR", this.name = "AbortError";
      }
    };
    h2("ERR_ASSERTION", "%s", Error), h2("ERR_INVALID_ARG_TYPE", (e11, t11, r11) => {
      c2("string" == typeof e11, "'name' must be a string"), Array.isArray(t11) || (t11 = [t11]);
      let o11 = "The ";
      e11.endsWith(" argument") ? o11 += `${e11} ` : o11 += `"${e11}" ${e11.includes(".") ? "property" : "argument"} `, o11 += "must be ";
      let i5 = [], s3 = [], u3 = [];
      for (let e12 of t11) c2("string" == typeof e12, "All expected entries have to be of type string"), a2.includes(e12) ? i5.push(e12.toLowerCase()) : l2.test(e12) ? s3.push(e12) : (c2("object" !== e12, 'The value "object" should be written as "Object"'), u3.push(e12));
      if (s3.length > 0) {
        let e12 = i5.indexOf("object");
        -1 !== e12 && (i5.splice(i5, e12, 1), s3.push("Object"));
      }
      if (i5.length > 0) {
        switch (i5.length) {
          case 1:
            o11 += `of type ${i5[0]}`;
            break;
          case 2:
            o11 += `one of type ${i5[0]} or ${i5[1]}`;
            break;
          default: {
            let e12 = i5.pop();
            o11 += `one of type ${i5.join(", ")}, or ${e12}`;
          }
        }
        (s3.length > 0 || u3.length > 0) && (o11 += " or ");
      }
      if (s3.length > 0) {
        switch (s3.length) {
          case 1:
            o11 += `an instance of ${s3[0]}`;
            break;
          case 2:
            o11 += `an instance of ${s3[0]} or ${s3[1]}`;
            break;
          default: {
            let e12 = s3.pop();
            o11 += `an instance of ${s3.join(", ")}, or ${e12}`;
          }
        }
        u3.length > 0 && (o11 += " or ");
      }
      switch (u3.length) {
        case 0:
          break;
        case 1:
          u3[0].toLowerCase() !== u3[0] && (o11 += "an "), o11 += `${u3[0]}`;
          break;
        case 2:
          o11 += `one of ${u3[0]} or ${u3[1]}`;
          break;
        default: {
          let e12 = u3.pop();
          o11 += `one of ${u3.join(", ")}, or ${e12}`;
        }
      }
      if (null == r11) o11 += `. Received ${r11}`;
      else if ("function" == typeof r11 && r11.name) o11 += `. Received function ${r11.name}`;
      else if ("object" == typeof r11) {
        var f3;
        if (null !== (f3 = r11.constructor) && void 0 !== f3 && f3.name) o11 += `. Received an instance of ${r11.constructor.name}`;
        else {
          let e12 = n10(r11, { depth: -1 });
          o11 += `. Received ${e12}`;
        }
      } else {
        let e12 = n10(r11, { colors: false });
        e12.length > 25 && (e12 = `${e12.slice(0, 25)}...`), o11 += `. Received type ${typeof r11} (${e12})`;
      }
      return o11;
    }, TypeError), h2("ERR_INVALID_ARG_VALUE", (e11, t11, r11 = "is invalid") => {
      let o11 = n10(t11);
      return o11.length > 128 && (o11 = o11.slice(0, 128) + "..."), `The ${e11.includes(".") ? "property" : "argument"} '${e11}' ${r11}. Received ${o11}`;
    }, TypeError), h2("ERR_INVALID_RETURN_VALUE", (e11, t11, r11) => {
      var n11;
      let o11 = null != r11 && null !== (n11 = r11.constructor) && void 0 !== n11 && n11.name ? `instance of ${r11.constructor.name}` : `type ${typeof r11}`;
      return `Expected ${e11} to be returned from the "${t11}" function but got ${o11}.`;
    }, TypeError), h2("ERR_MISSING_ARGS", (...e11) => {
      c2(e11.length > 0, "At least one arg needs to be specified");
      let t11, r11 = e11.length;
      switch (e11 = (Array.isArray(e11) ? e11 : [e11]).map((e12) => `"${e12}"`).join(" or "), r11) {
        case 1:
          t11 += `The ${e11[0]} argument`;
          break;
        case 2:
          t11 += `The ${e11[0]} and ${e11[1]} arguments`;
          break;
        default: {
          let r12 = e11.pop();
          t11 += `The ${e11.join(", ")}, and ${r12} arguments`;
        }
      }
      return `${t11} must be specified`;
    }, TypeError), h2("ERR_OUT_OF_RANGE", (e11, t11, r11) => {
      let o11;
      if (c2(t11, 'Missing "range" argument'), Number.isInteger(r11) && Math.abs(r11) > 4294967296) o11 = f2(String(r11));
      else if ("bigint" == typeof r11) {
        o11 = String(r11);
        let e12 = BigInt(2) ** BigInt(32);
        (r11 > e12 || r11 < -e12) && (o11 = f2(o11)), o11 += "n";
      } else o11 = n10(r11);
      return `The value of "${e11}" is out of range. It must be ${t11}. Received ${o11}`;
    }, RangeError), h2("ERR_MULTIPLE_CALLBACK", "Callback called multiple times", Error), h2("ERR_METHOD_NOT_IMPLEMENTED", "The %s method is not implemented", Error), h2("ERR_STREAM_ALREADY_FINISHED", "Cannot call %s after a stream was finished", Error), h2("ERR_STREAM_CANNOT_PIPE", "Cannot pipe, not readable", Error), h2("ERR_STREAM_DESTROYED", "Cannot call %s after a stream was destroyed", Error), h2("ERR_STREAM_NULL_VALUES", "May not write null values to stream", TypeError), h2("ERR_STREAM_PREMATURE_CLOSE", "Premature close", Error), h2("ERR_STREAM_PUSH_AFTER_EOF", "stream.push() after EOF", Error), h2("ERR_STREAM_UNSHIFT_AFTER_END_EVENT", "stream.unshift() after end event", Error), h2("ERR_STREAM_WRITE_AFTER_END", "write after end", Error), h2("ERR_UNKNOWN_ENCODING", "Unknown encoding: %s", TypeError), t10.exports = { AbortError: g2, aggregateTwoErrors: d2(function(e11, t11) {
      if (e11 && t11 && e11 !== t11) {
        if (Array.isArray(t11.errors)) return t11.errors.push(e11), t11;
        let r11 = new i4([t11, e11], t11.message);
        return r11.code = t11.code, r11;
      }
      return e11 || t11;
    }), hideStackFrames: d2, codes: u2 };
  }), tr = l((e10, t10) => {
    p(), e9(), e0();
    var { AbortController: r10, AbortSignal: n10 } = "u" > typeof self ? self : "u" > typeof window ? window : void 0;
    t10.exports = r10, t10.exports.AbortSignal = n10, t10.exports.default = r10;
  }), tn = {};
  u(tn, { EventEmitter: () => ta, default: () => ts, defaultMaxListeners: () => tl, init: () => tu, listenerCount: () => tc, on: () => tf, once: () => tp });
  var to, ti, ts, ta, tl, tu, tc, tf, tp, th, td, tg, ty = a(() => {
    p(), e9(), e0(), to = {}, ti = false, (ts = (function() {
      if (ti) return to;
      ti = true;
      var e10, t10 = "object" == typeof Reflect ? Reflect : null, r10 = t10 && "function" == typeof t10.apply ? t10.apply : function(e11, t11, r11) {
        return Function.prototype.apply.call(e11, t11, r11);
      };
      e10 = t10 && "function" == typeof t10.ownKeys ? t10.ownKeys : Object.getOwnPropertySymbols ? function(e11) {
        return Object.getOwnPropertyNames(e11).concat(Object.getOwnPropertySymbols(e11));
      } : function(e11) {
        return Object.getOwnPropertyNames(e11);
      };
      var n10 = Number.isNaN || function(e11) {
        return e11 != e11;
      };
      function o10() {
        o10.init.call(this);
      }
      (to = o10).once = function(e11, t11) {
        return new Promise(function(r11, n11) {
          var o11;
          function i5(r12) {
            e11.removeListener(t11, s3), n11(r12);
          }
          function s3() {
            "function" == typeof e11.removeListener && e11.removeListener("error", i5), r11([].slice.call(arguments));
          }
          d2(e11, t11, s3, { once: true }), "error" !== t11 && (o11 = { once: true }, "function" == typeof e11.on && d2(e11, "error", i5, o11));
        });
      }, o10.EventEmitter = o10, o10.prototype._events = void 0, o10.prototype._eventsCount = 0, o10.prototype._maxListeners = void 0;
      var i4 = 10;
      function s2(e11) {
        if ("function" != typeof e11) throw TypeError('The "listener" argument must be of type Function. Received type ' + typeof e11);
      }
      function a2(e11) {
        return void 0 === e11._maxListeners ? o10.defaultMaxListeners : e11._maxListeners;
      }
      function l2(e11, t11, r11, n11) {
        var o11, i5, l3;
        if (s2(r11), void 0 === (i5 = e11._events) ? (i5 = e11._events = /* @__PURE__ */ Object.create(null), e11._eventsCount = 0) : (void 0 !== i5.newListener && (e11.emit("newListener", t11, r11.listener ? r11.listener : r11), i5 = e11._events), l3 = i5[t11]), void 0 === l3) l3 = i5[t11] = r11, ++e11._eventsCount;
        else if ("function" == typeof l3 ? l3 = i5[t11] = n11 ? [r11, l3] : [l3, r11] : n11 ? l3.unshift(r11) : l3.push(r11), (o11 = a2(e11)) > 0 && l3.length > o11 && !l3.warned) {
          l3.warned = true;
          var u3 = Error("Possible EventEmitter memory leak detected. " + l3.length + " " + String(t11) + " listeners added. Use emitter.setMaxListeners() to increase limit");
          u3.name = "MaxListenersExceededWarning", u3.emitter = e11, u3.type = t11, u3.count = l3.length, console && console.warn && console.warn(u3);
        }
        return e11;
      }
      function u2() {
        if (!this.fired) return this.target.removeListener(this.type, this.wrapFn), this.fired = true, 0 == arguments.length ? this.listener.call(this.target) : this.listener.apply(this.target, arguments);
      }
      function c2(e11, t11, r11) {
        var n11 = { fired: false, wrapFn: void 0, target: e11, type: t11, listener: r11 }, o11 = u2.bind(n11);
        return o11.listener = r11, n11.wrapFn = o11, o11;
      }
      function f2(e11, t11, r11) {
        var n11 = e11._events;
        if (void 0 === n11) return [];
        var o11 = n11[t11];
        return void 0 === o11 ? [] : "function" == typeof o11 ? r11 ? [o11.listener || o11] : [o11] : r11 ? (function(e12) {
          for (var t12 = Array(e12.length), r12 = 0; r12 < t12.length; ++r12) t12[r12] = e12[r12].listener || e12[r12];
          return t12;
        })(o11) : h2(o11, o11.length);
      }
      function p2(e11) {
        var t11 = this._events;
        if (void 0 !== t11) {
          var r11 = t11[e11];
          if ("function" == typeof r11) return 1;
          if (void 0 !== r11) return r11.length;
        }
        return 0;
      }
      function h2(e11, t11) {
        for (var r11 = Array(t11), n11 = 0; n11 < t11; ++n11) r11[n11] = e11[n11];
        return r11;
      }
      function d2(e11, t11, r11, n11) {
        if ("function" == typeof e11.on) n11.once ? e11.once(t11, r11) : e11.on(t11, r11);
        else if ("function" == typeof e11.addEventListener) e11.addEventListener(t11, function o11(i5) {
          n11.once && e11.removeEventListener(t11, o11), r11(i5);
        });
        else throw TypeError('The "emitter" argument must be of type EventEmitter. Received type ' + typeof e11);
      }
      return Object.defineProperty(o10, "defaultMaxListeners", { enumerable: true, get: function() {
        return i4;
      }, set: function(e11) {
        if ("number" != typeof e11 || e11 < 0 || n10(e11)) throw RangeError('The value of "defaultMaxListeners" is out of range. It must be a non-negative number. Received ' + e11 + ".");
        i4 = e11;
      } }), o10.init = function() {
        (void 0 === this._events || this._events === Object.getPrototypeOf(this)._events) && (this._events = /* @__PURE__ */ Object.create(null), this._eventsCount = 0), this._maxListeners = this._maxListeners || void 0;
      }, o10.prototype.setMaxListeners = function(e11) {
        if ("number" != typeof e11 || e11 < 0 || n10(e11)) throw RangeError('The value of "n" is out of range. It must be a non-negative number. Received ' + e11 + ".");
        return this._maxListeners = e11, this;
      }, o10.prototype.getMaxListeners = function() {
        return a2(this);
      }, o10.prototype.emit = function(e11) {
        for (var t11 = [], n11 = 1; n11 < arguments.length; n11++) t11.push(arguments[n11]);
        var o11 = "error" === e11, i5 = this._events;
        if (void 0 !== i5) o11 = o11 && void 0 === i5.error;
        else if (!o11) return false;
        if (o11) {
          if (t11.length > 0 && (s3 = t11[0]), s3 instanceof Error) throw s3;
          var s3, a3 = Error("Unhandled error." + (s3 ? " (" + s3.message + ")" : ""));
          throw a3.context = s3, a3;
        }
        var l3 = i5[e11];
        if (void 0 === l3) return false;
        if ("function" == typeof l3) r10(l3, this, t11);
        else for (var u3 = l3.length, c3 = h2(l3, u3), n11 = 0; n11 < u3; ++n11) r10(c3[n11], this, t11);
        return true;
      }, o10.prototype.addListener = function(e11, t11) {
        return l2(this, e11, t11, false);
      }, o10.prototype.on = o10.prototype.addListener, o10.prototype.prependListener = function(e11, t11) {
        return l2(this, e11, t11, true);
      }, o10.prototype.once = function(e11, t11) {
        return s2(t11), this.on(e11, c2(this, e11, t11)), this;
      }, o10.prototype.prependOnceListener = function(e11, t11) {
        return s2(t11), this.prependListener(e11, c2(this, e11, t11)), this;
      }, o10.prototype.removeListener = function(e11, t11) {
        var r11, n11, o11, i5, a3;
        if (s2(t11), void 0 === (n11 = this._events) || void 0 === (r11 = n11[e11])) return this;
        if (r11 === t11 || r11.listener === t11) 0 == --this._eventsCount ? this._events = /* @__PURE__ */ Object.create(null) : (delete n11[e11], n11.removeListener && this.emit("removeListener", e11, r11.listener || t11));
        else if ("function" != typeof r11) {
          for (o11 = -1, i5 = r11.length - 1; i5 >= 0; i5--) if (r11[i5] === t11 || r11[i5].listener === t11) {
            a3 = r11[i5].listener, o11 = i5;
            break;
          }
          if (o11 < 0) return this;
          0 === o11 ? r11.shift() : (function(e12, t12) {
            for (; t12 + 1 < e12.length; t12++) e12[t12] = e12[t12 + 1];
            e12.pop();
          })(r11, o11), 1 === r11.length && (n11[e11] = r11[0]), void 0 !== n11.removeListener && this.emit("removeListener", e11, a3 || t11);
        }
        return this;
      }, o10.prototype.off = o10.prototype.removeListener, o10.prototype.removeAllListeners = function(e11) {
        var t11, r11, n11;
        if (void 0 === (r11 = this._events)) return this;
        if (void 0 === r11.removeListener) return 0 == arguments.length ? (this._events = /* @__PURE__ */ Object.create(null), this._eventsCount = 0) : void 0 !== r11[e11] && (0 == --this._eventsCount ? this._events = /* @__PURE__ */ Object.create(null) : delete r11[e11]), this;
        if (0 == arguments.length) {
          var o11, i5 = Object.keys(r11);
          for (n11 = 0; n11 < i5.length; ++n11) "removeListener" !== (o11 = i5[n11]) && this.removeAllListeners(o11);
          return this.removeAllListeners("removeListener"), this._events = /* @__PURE__ */ Object.create(null), this._eventsCount = 0, this;
        }
        if ("function" == typeof (t11 = r11[e11])) this.removeListener(e11, t11);
        else if (void 0 !== t11) for (n11 = t11.length - 1; n11 >= 0; n11--) this.removeListener(e11, t11[n11]);
        return this;
      }, o10.prototype.listeners = function(e11) {
        return f2(this, e11, true);
      }, o10.prototype.rawListeners = function(e11) {
        return f2(this, e11, false);
      }, o10.listenerCount = function(e11, t11) {
        return "function" == typeof e11.listenerCount ? e11.listenerCount(t11) : p2.call(e11, t11);
      }, o10.prototype.listenerCount = p2, o10.prototype.eventNames = function() {
        return this._eventsCount > 0 ? e10(this._events) : [];
      }, to;
    })()).once, ts.once = function(e10, t10) {
      return new Promise((r10, n10) => {
        let o10;
        function i4(...t11) {
          void 0 !== o10 && e10.removeListener("error", o10), r10(t11);
        }
        "error" !== t10 && (o10 = (t11) => {
          e10.removeListener(name, i4), n10(t11);
        }, e10.once("error", o10)), e10.once(t10, i4);
      });
    }, ts.on = function(e10, t10) {
      let r10 = [], n10 = [], o10 = null, i4 = false, s2 = { next() {
        return __async(this, null, function* () {
          let e11 = r10.shift();
          if (e11) return createIterResult(e11, false);
          if (o10) {
            let e12 = Promise.reject(o10);
            return o10 = null, e12;
          }
          return i4 ? createIterResult(void 0, true) : new Promise((e12, t11) => n10.push({ resolve: e12, reject: t11 }));
        });
      }, return() {
        return __async(this, null, function* () {
          for (let r11 of (e10.removeListener(t10, a2), e10.removeListener("error", l2), i4 = true, n10)) r11.resolve(createIterResult(void 0, true));
          return createIterResult(void 0, true);
        });
      }, throw(r11) {
        o10 = r11, e10.removeListener(t10, a2), e10.removeListener("error", l2);
      }, [Symbol.asyncIterator]() {
        return this;
      } };
      return e10.on(t10, a2), e10.on("error", l2), s2;
      function a2(...e11) {
        let t11 = n10.shift();
        t11 ? t11.resolve(createIterResult(e11, false)) : r10.push(e11);
      }
      function l2(e11) {
        i4 = true;
        let t11 = n10.shift();
        t11 ? t11.reject(e11) : o10 = e11, s2.return();
      }
    }, { EventEmitter: ta, defaultMaxListeners: tl, init: tu, listenerCount: tc, on: tf, once: tp } = ts;
  }), tb = l((e10, t10) => {
    p(), e9(), e0();
    var r10 = (e8(), f(e2)), { format: n10, inspect: o10 } = te(), { codes: { ERR_INVALID_ARG_TYPE: i4 } } = tt(), { kResistStopPropagation: s2, AggregateError: a2, SymbolDispose: l2 } = e7(), u2 = globalThis.AbortSignal || tr().AbortSignal, c2 = globalThis.AbortController || tr().AbortController, h2 = Object.getPrototypeOf(function() {
      return __async(this, null, function* () {
      });
    }).constructor, d2 = globalThis.Blob || r10.Blob, g2 = (e11, t11) => {
      if (void 0 !== e11 && (null === e11 || "object" != typeof e11 || !("aborted" in e11))) throw new i4(t11, "AbortSignal", e11);
    }, y2 = (e11, t11) => {
      if ("function" != typeof e11) throw new i4(t11, "Function", e11);
    };
    t10.exports = { AggregateError: a2, kEmptyObject: Object.freeze({}), once(e11) {
      let t11 = false;
      return function(...r11) {
        t11 || (t11 = true, e11.apply(this, r11));
      };
    }, createDeferredPromise: function() {
      let e11, t11;
      return { promise: new Promise((r11, n11) => {
        e11 = r11, t11 = n11;
      }), resolve: e11, reject: t11 };
    }, promisify: (e11) => new Promise((t11, r11) => {
      e11((e12, ...n11) => e12 ? r11(e12) : t11(...n11));
    }), debuglog: () => function() {
    }, format: n10, inspect: o10, types: { isAsyncFunction: (e11) => e11 instanceof h2, isArrayBufferView: (e11) => ArrayBuffer.isView(e11) }, isBlob: "u" > typeof d2 ? function(e11) {
      return e11 instanceof d2;
    } : function(e11) {
      return false;
    }, deprecate: (e11, t11) => e11, addAbortListener: (ty(), f(tn)).addAbortListener || function(e11, t11) {
      let r11;
      if (void 0 === e11) throw new i4("signal", "AbortSignal", e11);
      return g2(e11, "signal"), y2(t11, "listener"), e11.aborted ? queueMicrotask(() => t11()) : (e11.addEventListener("abort", t11, { __proto__: null, once: true, [s2]: true }), r11 = () => {
        e11.removeEventListener("abort", t11);
      }), { __proto__: null, [l2]() {
        var e12;
        null === (e12 = r11) || void 0 === e12 || e12();
      } };
    }, AbortSignalAny: u2.any || function(e11) {
      if (1 === e11.length) return e11[0];
      let t11 = new c2(), r11 = () => t11.abort();
      return e11.forEach((e12) => {
        g2(e12, "signals"), e12.addEventListener("abort", r11, { once: true });
      }), t11.signal.addEventListener("abort", () => {
        e11.forEach((e12) => e12.removeEventListener("abort", r11));
      }, { once: true }), t11.signal;
    } }, t10.exports.promisify.custom = /* @__PURE__ */ Symbol.for("nodejs.util.promisify.custom");
  }), tm = l((e10, t10) => {
    p(), e9(), e0();
    var { ArrayIsArray: r10, ArrayPrototypeIncludes: n10, ArrayPrototypeJoin: o10, ArrayPrototypeMap: i4, NumberIsInteger: s2, NumberIsNaN: a2, NumberMAX_SAFE_INTEGER: l2, NumberMIN_SAFE_INTEGER: u2, NumberParseInt: c2, ObjectPrototypeHasOwnProperty: f2, RegExpPrototypeExec: h2, String: d2, StringPrototypeToUpperCase: g2, StringPrototypeTrim: y2 } = e7(), { hideStackFrames: b2, codes: { ERR_SOCKET_BAD_PORT: m2, ERR_INVALID_ARG_TYPE: _2, ERR_INVALID_ARG_VALUE: v2, ERR_OUT_OF_RANGE: w2, ERR_UNKNOWN_SIGNAL: S2 } } = tt(), { normalizeEncoding: E2 } = tb(), { isAsyncFunction: A2, isArrayBufferView: k2 } = tb().types, I2 = {}, x2 = /^[0-7]+$/, O2 = b2((e11, t11, r11 = u2, n11 = l2) => {
      if ("number" != typeof e11) throw new _2(t11, "number", e11);
      if (!s2(e11)) throw new w2(t11, "an integer", e11);
      if (e11 < r11 || e11 > n11) throw new w2(t11, `>= ${r11} && <= ${n11}`, e11);
    }), P2 = b2((e11, t11, r11 = -2147483648, n11 = 2147483647) => {
      if ("number" != typeof e11) throw new _2(t11, "number", e11);
      if (!s2(e11)) throw new w2(t11, "an integer", e11);
      if (e11 < r11 || e11 > n11) throw new w2(t11, `>= ${r11} && <= ${n11}`, e11);
    }), T2 = b2((e11, t11, r11 = false) => {
      if ("number" != typeof e11) throw new _2(t11, "number", e11);
      if (!s2(e11)) throw new w2(t11, "an integer", e11);
      let n11 = r11 ? 1 : 0;
      if (e11 < n11 || e11 > 4294967295) throw new w2(t11, `>= ${n11} && <= 4294967295`, e11);
    });
    function R2(e11, t11) {
      if ("string" != typeof e11) throw new _2(t11, "string", e11);
    }
    var C2 = b2((e11, t11, r11) => {
      if (!n10(r11, e11)) throw new v2(t11, e11, "must be one of: " + o10(i4(r11, (e12) => "string" == typeof e12 ? `'${e12}'` : d2(e12)), ", "));
    });
    function M2(e11, t11) {
      if ("boolean" != typeof e11) throw new _2(t11, "boolean", e11);
    }
    function j2(e11, t11, r11) {
      return null != e11 && f2(e11, t11) ? e11[t11] : r11;
    }
    var N2 = b2((e11, t11, n11 = null) => {
      let o11 = j2(n11, "allowArray", false), i5 = j2(n11, "allowFunction", false);
      if (!j2(n11, "nullable", false) && null === e11 || !o11 && r10(e11) || "object" != typeof e11 && (!i5 || "function" != typeof e11)) throw new _2(t11, "Object", e11);
    }), B2 = b2((e11, t11) => {
      if (null != e11 && "object" != typeof e11 && "function" != typeof e11) throw new _2(t11, "a dictionary", e11);
    }), L2 = b2((e11, t11, n11 = 0) => {
      if (!r10(e11)) throw new _2(t11, "Array", e11);
      if (e11.length < n11) throw new v2(t11, e11, `must be longer than ${n11}`);
    }), U2 = b2((e11, t11 = "buffer") => {
      if (!k2(e11)) throw new _2(t11, ["Buffer", "TypedArray", "DataView"], e11);
    }), D2 = b2((e11, t11) => {
      if (void 0 !== e11 && (null === e11 || "object" != typeof e11 || !("aborted" in e11))) throw new _2(t11, "AbortSignal", e11);
    }), F2 = b2((e11, t11) => {
      if ("function" != typeof e11) throw new _2(t11, "Function", e11);
    }), W2 = b2((e11, t11) => {
      if ("function" != typeof e11 || A2(e11)) throw new _2(t11, "Function", e11);
    }), $2 = b2((e11, t11) => {
      if (void 0 !== e11) throw new _2(t11, "undefined", e11);
    }), q2 = /^(?:<[^>]*>)(?:\s*;\s*[^;"\s]+(?:=(")?[^;"\s]*\1)?)*$/;
    function V2(e11, t11) {
      if (typeof e11 > "u" || !h2(q2, e11)) throw new v2(t11, e11, 'must be an array or string of format "</styles.css>; rel=preload; as=style"');
    }
    t10.exports = { isInt32: function(e11) {
      return e11 === (0 | e11);
    }, isUint32: function(e11) {
      return e11 === e11 >>> 0;
    }, parseFileMode: function(e11, t11, r11) {
      if (typeof e11 > "u" && (e11 = r11), "string" == typeof e11) {
        if (null === h2(x2, e11)) throw new v2(t11, e11, "must be a 32-bit unsigned integer or an octal string");
        e11 = c2(e11, 8);
      }
      return T2(e11, t11), e11;
    }, validateArray: L2, validateStringArray: function(e11, t11) {
      L2(e11, t11);
      for (let r11 = 0; r11 < e11.length; r11++) R2(e11[r11], `${t11}[${r11}]`);
    }, validateBooleanArray: function(e11, t11) {
      L2(e11, t11);
      for (let r11 = 0; r11 < e11.length; r11++) M2(e11[r11], `${t11}[${r11}]`);
    }, validateAbortSignalArray: function(e11, t11) {
      L2(e11, t11);
      for (let r11 = 0; r11 < e11.length; r11++) {
        let n11 = e11[r11], o11 = `${t11}[${r11}]`;
        if (null == n11) throw new _2(o11, "AbortSignal", n11);
        D2(n11, o11);
      }
    }, validateBoolean: M2, validateBuffer: U2, validateDictionary: B2, validateEncoding: function(e11, t11) {
      let r11 = E2(t11), n11 = e11.length;
      if ("hex" === r11 && n11 % 2 != 0) throw new v2("encoding", t11, `is invalid for data of length ${n11}`);
    }, validateFunction: F2, validateInt32: P2, validateInteger: O2, validateNumber: function(e11, t11, r11, n11) {
      if ("number" != typeof e11) throw new _2(t11, "number", e11);
      if (null != r11 && e11 < r11 || null != n11 && e11 > n11 || (null != r11 || null != n11) && a2(e11)) throw new w2(t11, `${null != r11 ? `>= ${r11}` : ""}${null != r11 && null != n11 ? " && " : ""}${null != n11 ? `<= ${n11}` : ""}`, e11);
    }, validateObject: N2, validateOneOf: C2, validatePlainFunction: W2, validatePort: function(e11, t11 = "Port", r11 = true) {
      if ("number" != typeof e11 && "string" != typeof e11 || "string" == typeof e11 && 0 === y2(e11).length || +e11 != +e11 >>> 0 || e11 > 65535 || 0 === e11 && !r11) throw new m2(t11, e11, r11);
      return 0 | e11;
    }, validateSignalName: function(e11, t11 = "signal") {
      if (R2(e11, t11), void 0 === I2[e11]) throw new S2(void 0 !== I2[g2(e11)] ? e11 + " (signals must use all capital letters)" : e11);
    }, validateString: R2, validateUint32: T2, validateUndefined: $2, validateUnion: function(e11, t11, r11) {
      if (!n10(r11, e11)) throw new _2(t11, `('${o10(r11, "|")}')`, e11);
    }, validateAbortSignal: D2, validateLinkHeaderValue: function(e11) {
      if ("string" == typeof e11) return V2(e11, "hints"), e11;
      if (r10(e11)) {
        let t11 = e11.length, r11 = "";
        if (0 === t11) return r11;
        for (let n11 = 0; n11 < t11; n11++) {
          let o11 = e11[n11];
          V2(o11, "hints"), r11 += o11, n11 !== t11 - 1 && (r11 += ", ");
        }
        return r11;
      }
      throw new v2("hints", e11, 'must be an array or string of format "</styles.css>; rel=preload; as=style"');
    } };
  }), t_ = l((e10, t10) => {
    p(), e9(), e0();
    var { SymbolAsyncIterator: r10, SymbolIterator: n10, SymbolFor: o10 } = e7(), i4 = o10("nodejs.stream.destroyed"), s2 = o10("nodejs.stream.errored"), a2 = o10("nodejs.stream.readable"), l2 = o10("nodejs.stream.writable"), u2 = o10("nodejs.stream.disturbed"), c2 = o10("nodejs.webstream.isClosedPromise"), f2 = o10("nodejs.webstream.controllerErrorFunction");
    function h2(e11, t11 = false) {
      var r11;
      return !!(e11 && "function" == typeof e11.pipe && "function" == typeof e11.on && (!t11 || "function" == typeof e11.pause && "function" == typeof e11.resume) && (!e11._writableState || (null === (r11 = e11._readableState) || void 0 === r11 ? void 0 : r11.readable) !== false) && (!e11._writableState || e11._readableState));
    }
    function d2(e11) {
      var t11;
      return !!(e11 && "function" == typeof e11.write && "function" == typeof e11.on && (!e11._readableState || (null === (t11 = e11._writableState) || void 0 === t11 ? void 0 : t11.writable) !== false));
    }
    function g2(e11) {
      return e11 && (e11._readableState || e11._writableState || "function" == typeof e11.write && "function" == typeof e11.on || "function" == typeof e11.pipe && "function" == typeof e11.on);
    }
    function y2(e11) {
      return !!(e11 && !g2(e11) && "function" == typeof e11.pipeThrough && "function" == typeof e11.getReader && "function" == typeof e11.cancel);
    }
    function b2(e11) {
      return !!(e11 && !g2(e11) && "function" == typeof e11.getWriter && "function" == typeof e11.abort);
    }
    function m2(e11) {
      return !!(e11 && !g2(e11) && "object" == typeof e11.readable && "object" == typeof e11.writable);
    }
    function _2(e11) {
      if (!g2(e11)) return null;
      let t11 = e11._writableState, r11 = e11._readableState, n11 = t11 || r11;
      return !!(e11.destroyed || e11[i4] || null != n11 && n11.destroyed);
    }
    function v2(e11) {
      if (!d2(e11)) return null;
      if (true === e11.writableEnded) return true;
      let t11 = e11._writableState;
      return (null == t11 || !t11.errored) && ("boolean" != typeof (t11 == null ? void 0 : t11.ended) ? null : t11.ended);
    }
    function w2(e11, t11) {
      if (!h2(e11)) return null;
      let r11 = e11._readableState;
      return (null == r11 || !r11.errored) && ("boolean" != typeof (r11 == null ? void 0 : r11.endEmitted) ? null : !!(r11.endEmitted || false === t11 && true === r11.ended && 0 === r11.length));
    }
    function S2(e11) {
      return e11 && null != e11[a2] ? e11[a2] : "boolean" != typeof (e11 == null ? void 0 : e11.readable) ? null : !_2(e11) && h2(e11) && e11.readable && !w2(e11);
    }
    function E2(e11) {
      return e11 && null != e11[l2] ? e11[l2] : "boolean" != typeof (e11 == null ? void 0 : e11.writable) ? null : !_2(e11) && d2(e11) && e11.writable && !v2(e11);
    }
    function A2(e11) {
      return "boolean" == typeof e11._closed && "boolean" == typeof e11._defaultKeepAlive && "boolean" == typeof e11._removedConnection && "boolean" == typeof e11._removedContLen;
    }
    function k2(e11) {
      return "boolean" == typeof e11._sent100 && A2(e11);
    }
    t10.exports = { isDestroyed: _2, kIsDestroyed: i4, isDisturbed: function(e11) {
      var t11;
      return !!(e11 && (null !== (t11 = e11[u2]) && void 0 !== t11 ? t11 : e11.readableDidRead || e11.readableAborted));
    }, kIsDisturbed: u2, isErrored: function(e11) {
      var t11, r11, n11, o11, i5, a3, l3, u3, c3, f3;
      return !!(e11 && (null !== (t11 = null !== (r11 = null !== (n11 = null !== (o11 = null !== (i5 = null !== (a3 = e11[s2]) && void 0 !== a3 ? a3 : e11.readableErrored) && void 0 !== i5 ? i5 : e11.writableErrored) && void 0 !== o11 ? o11 : null === (l3 = e11._readableState) || void 0 === l3 ? void 0 : l3.errorEmitted) && void 0 !== n11 ? n11 : null === (u3 = e11._writableState) || void 0 === u3 ? void 0 : u3.errorEmitted) && void 0 !== r11 ? r11 : null === (c3 = e11._readableState) || void 0 === c3 ? void 0 : c3.errored) && void 0 !== t11 ? t11 : !(null === (f3 = e11._writableState) || void 0 === f3) && f3.errored));
    }, kIsErrored: s2, isReadable: S2, kIsReadable: a2, kIsClosedPromise: c2, kControllerErrorFunction: f2, kIsWritable: l2, isClosed: function(e11) {
      if (!g2(e11)) return null;
      if ("boolean" == typeof e11.closed) return e11.closed;
      let t11 = e11._writableState, r11 = e11._readableState;
      return "boolean" == typeof (t11 == null ? void 0 : t11.closed) || "boolean" == typeof (r11 == null ? void 0 : r11.closed) ? (t11 == null ? void 0 : t11.closed) || (r11 == null ? void 0 : r11.closed) : "boolean" == typeof e11._closed && A2(e11) ? e11._closed : null;
    }, isDuplexNodeStream: function(e11) {
      return !!(e11 && "function" == typeof e11.pipe && e11._readableState && "function" == typeof e11.on && "function" == typeof e11.write);
    }, isFinished: function(e11, t11) {
      return g2(e11) ? !!_2(e11) || !((t11 == null ? void 0 : t11.readable) !== false && S2(e11) || (t11 == null ? void 0 : t11.writable) !== false && E2(e11)) : null;
    }, isIterable: function(e11, t11) {
      return null != e11 && (true === t11 ? "function" == typeof e11[r10] : false === t11 ? "function" == typeof e11[n10] : "function" == typeof e11[r10] || "function" == typeof e11[n10]);
    }, isReadableNodeStream: h2, isReadableStream: y2, isReadableEnded: function(e11) {
      if (!h2(e11)) return null;
      if (true === e11.readableEnded) return true;
      let t11 = e11._readableState;
      return !!t11 && !t11.errored && ("boolean" != typeof (t11 == null ? void 0 : t11.ended) ? null : t11.ended);
    }, isReadableFinished: w2, isReadableErrored: function(e11) {
      var t11, r11;
      return g2(e11) ? e11.readableErrored ? e11.readableErrored : null !== (t11 = null === (r11 = e11._readableState) || void 0 === r11 ? void 0 : r11.errored) && void 0 !== t11 ? t11 : null : null;
    }, isNodeStream: g2, isWebStream: function(e11) {
      return y2(e11) || b2(e11) || m2(e11);
    }, isWritable: E2, isWritableNodeStream: d2, isWritableStream: b2, isWritableEnded: v2, isWritableFinished: function(e11, t11) {
      if (!d2(e11)) return null;
      if (true === e11.writableFinished) return true;
      let r11 = e11._writableState;
      return (null == r11 || !r11.errored) && ("boolean" != typeof (r11 == null ? void 0 : r11.finished) ? null : !!(r11.finished || false === t11 && true === r11.ended && 0 === r11.length));
    }, isWritableErrored: function(e11) {
      var t11, r11;
      return g2(e11) ? e11.writableErrored ? e11.writableErrored : null !== (t11 = null === (r11 = e11._writableState) || void 0 === r11 ? void 0 : r11.errored) && void 0 !== t11 ? t11 : null : null;
    }, isServerRequest: function(e11) {
      var t11;
      return "boolean" == typeof e11._consuming && "boolean" == typeof e11._dumped && (null === (t11 = e11.req) || void 0 === t11 ? void 0 : t11.upgradeOrConnect) === void 0;
    }, isServerResponse: k2, willEmitClose: function(e11) {
      if (!g2(e11)) return null;
      let t11 = e11._writableState, r11 = e11._readableState, n11 = t11 || r11;
      return !n11 && k2(e11) || !!(n11 && n11.autoDestroy && n11.emitClose && false === n11.closed);
    }, isTransformStream: m2 };
  }), tv = l((e10, t10) => {
    p(), e9(), e0();
    var r10, n10 = (eZ(), f(eq)), { AbortError: o10, codes: i4 } = tt(), { ERR_INVALID_ARG_TYPE: s2, ERR_STREAM_PREMATURE_CLOSE: a2 } = i4, { kEmptyObject: l2, once: u2 } = tb(), { validateAbortSignal: c2, validateFunction: h2, validateObject: d2, validateBoolean: g2 } = tm(), { Promise: y2, PromisePrototypeThen: b2, SymbolDispose: m2 } = e7(), { isClosed: _2, isReadable: v2, isReadableNodeStream: w2, isReadableStream: S2, isReadableFinished: E2, isReadableErrored: A2, isWritable: k2, isWritableNodeStream: I2, isWritableStream: x2, isWritableFinished: O2, isWritableErrored: P2, isNodeStream: T2, willEmitClose: R2, kIsClosedPromise: C2 } = t_(), M2 = () => {
    };
    function j2(e11, t11, i5) {
      var f2, p2;
      if (2 == arguments.length ? (i5 = t11, t11 = l2) : null == t11 ? t11 = l2 : d2(t11, "options"), h2(i5, "callback"), c2(t11.signal, "options.signal"), i5 = u2(i5), S2(e11) || x2(e11)) return (function(e12, t12, i6) {
        let s3 = false, a3 = M2;
        if (t12.signal) {
          if (a3 = () => {
            s3 = true, i6.call(e12, new o10(void 0, { cause: t12.signal.reason }));
          }, t12.signal.aborted) n10.nextTick(a3);
          else {
            let n11 = (r10 = r10 || tb().addAbortListener)(t12.signal, a3), o11 = i6;
            i6 = u2((...t13) => {
              n11[m2](), o11.apply(e12, t13);
            });
          }
        }
        let l3 = (...t13) => {
          s3 || n10.nextTick(() => i6.apply(e12, t13));
        };
        return b2(e12[C2].promise, l3, l3), M2;
      })(e11, t11, i5);
      if (!T2(e11)) throw new s2("stream", ["ReadableStream", "WritableStream", "Stream"], e11);
      let g3 = null !== (f2 = t11.readable) && void 0 !== f2 ? f2 : w2(e11), y3 = null !== (p2 = t11.writable) && void 0 !== p2 ? p2 : I2(e11), j3 = e11._writableState, N2 = e11._readableState, B2 = () => {
        e11.writable || D2();
      }, L2 = R2(e11) && w2(e11) === g3 && I2(e11) === y3, U2 = O2(e11, false), D2 = () => {
        U2 = true, e11.destroyed && (L2 = false), L2 && (!e11.readable || g3) || g3 && !F2 || i5.call(e11);
      }, F2 = E2(e11, false), W2 = () => {
        F2 = true, e11.destroyed && (L2 = false), L2 && (!e11.writable || y3) || y3 && !U2 || i5.call(e11);
      }, $2 = (t12) => {
        i5.call(e11, t12);
      }, q2 = _2(e11), V2 = () => {
        q2 = true;
        let t12 = P2(e11) || A2(e11);
        return t12 && "boolean" != typeof t12 ? i5.call(e11, t12) : g3 && !F2 && w2(e11, true) && !E2(e11, false) || y3 && !U2 && !O2(e11, false) ? i5.call(e11, new a2()) : void i5.call(e11);
      }, H2 = () => {
        q2 = true;
        let t12 = P2(e11) || A2(e11);
        if (t12 && "boolean" != typeof t12) return i5.call(e11, t12);
        i5.call(e11);
      }, z2 = () => {
        e11.req.on("finish", D2);
      };
      e11.setHeader && "function" == typeof e11.abort ? (e11.on("complete", D2), L2 || e11.on("abort", V2), e11.req ? z2() : e11.on("request", z2)) : y3 && !j3 && (e11.on("end", B2), e11.on("close", B2)), L2 || "boolean" != typeof e11.aborted || e11.on("aborted", V2), e11.on("end", W2), e11.on("finish", D2), false !== t11.error && e11.on("error", $2), e11.on("close", V2), q2 ? n10.nextTick(V2) : null != j3 && j3.errorEmitted || null != N2 && N2.errorEmitted ? L2 || n10.nextTick(H2) : (!g3 && (!L2 || v2(e11)) && (U2 || false === k2(e11)) || !y3 && (!L2 || k2(e11)) && (F2 || false === v2(e11)) || N2 && e11.req && e11.aborted) && n10.nextTick(H2);
      let Q2 = () => {
        i5 = M2, e11.removeListener("aborted", V2), e11.removeListener("complete", D2), e11.removeListener("abort", V2), e11.removeListener("request", z2), e11.req && e11.req.removeListener("finish", D2), e11.removeListener("end", B2), e11.removeListener("close", B2), e11.removeListener("finish", D2), e11.removeListener("end", W2), e11.removeListener("error", $2), e11.removeListener("close", V2);
      };
      if (t11.signal && !q2) {
        let s3 = () => {
          let r11 = i5;
          Q2(), r11.call(e11, new o10(void 0, { cause: t11.signal.reason }));
        };
        if (t11.signal.aborted) n10.nextTick(s3);
        else {
          let n11 = (r10 = r10 || tb().addAbortListener)(t11.signal, s3), o11 = i5;
          i5 = u2((...t12) => {
            n11[m2](), o11.apply(e11, t12);
          });
        }
      }
      return Q2;
    }
    t10.exports = j2, t10.exports.finished = function(e11, t11) {
      var r11;
      let n11 = false;
      return null === t11 && (t11 = l2), null !== (r11 = t11) && void 0 !== r11 && r11.cleanup && (g2(t11.cleanup, "cleanup"), n11 = t11.cleanup), new y2((r12, o11) => {
        let i5 = j2(e11, t11, (e12) => {
          n11 && i5(), e12 ? o11(e12) : r12();
        });
      });
    };
  }), tw = l((e10, t10) => {
    p(), e9(), e0();
    var r10 = (eZ(), f(eq)), { aggregateTwoErrors: n10, codes: { ERR_MULTIPLE_CALLBACK: o10 }, AbortError: i4 } = tt(), { Symbol: s2 } = e7(), { kIsDestroyed: a2, isDestroyed: l2, isFinished: u2, isServerRequest: c2 } = t_(), h2 = s2("kDestroy"), d2 = s2("kConstruct");
    function g2(e11, t11, r11) {
      e11 && (e11.stack, t11 && !t11.errored && (t11.errored = e11), r11 && !r11.errored && (r11.errored = e11));
    }
    function y2(e11, t11, n11) {
      let o11 = false;
      function i5(t12) {
        if (o11) return;
        o11 = true;
        let i6 = e11._readableState, s3 = e11._writableState;
        g2(t12, s3, i6), s3 && (s3.closed = true), i6 && (i6.closed = true), "function" == typeof n11 && n11(t12), t12 ? r10.nextTick(b2, e11, t12) : r10.nextTick(m2, e11);
      }
      try {
        e11._destroy(t11 || null, i5);
      } catch (e12) {
        i5(e12);
      }
    }
    function b2(e11, t11) {
      _2(e11, t11), m2(e11);
    }
    function m2(e11) {
      let t11 = e11._readableState, r11 = e11._writableState;
      r11 && (r11.closeEmitted = true), t11 && (t11.closeEmitted = true), (null != r11 && r11.emitClose || null != t11 && t11.emitClose) && e11.emit("close");
    }
    function _2(e11, t11) {
      let r11 = e11._readableState, n11 = e11._writableState;
      null != n11 && n11.errorEmitted || null != r11 && r11.errorEmitted || (n11 && (n11.errorEmitted = true), r11 && (r11.errorEmitted = true), e11.emit("error", t11));
    }
    function v2(e11, t11, n11) {
      let o11 = e11._readableState, i5 = e11._writableState;
      if (null != i5 && i5.destroyed || null != o11 && o11.destroyed) return this;
      null != o11 && o11.autoDestroy || null != i5 && i5.autoDestroy ? e11.destroy(t11) : t11 && (t11.stack, i5 && !i5.errored && (i5.errored = t11), o11 && !o11.errored && (o11.errored = t11), n11 ? r10.nextTick(_2, e11, t11) : _2(e11, t11));
    }
    function w2(e11) {
      let t11 = false;
      function n11(n12) {
        if (t11) {
          v2(e11, n12 != null ? n12 : new o10());
          return;
        }
        t11 = true;
        let i5 = e11._readableState, s3 = e11._writableState, a3 = s3 || i5;
        i5 && (i5.constructed = true), s3 && (s3.constructed = true), a3.destroyed ? e11.emit(h2, n12) : n12 ? v2(e11, n12, true) : r10.nextTick(S2, e11);
      }
      try {
        e11._construct((e12) => {
          r10.nextTick(n11, e12);
        });
      } catch (e12) {
        r10.nextTick(n11, e12);
      }
    }
    function S2(e11) {
      e11.emit(d2);
    }
    function E2(e11) {
      return (e11 == null ? void 0 : e11.setHeader) && "function" == typeof e11.abort;
    }
    function A2(e11) {
      e11.emit("close");
    }
    function k2(e11, t11) {
      e11.emit("error", t11), r10.nextTick(A2, e11);
    }
    t10.exports = { construct: function(e11, t11) {
      if ("function" != typeof e11._construct) return;
      let n11 = e11._readableState, o11 = e11._writableState;
      n11 && (n11.constructed = false), o11 && (o11.constructed = false), e11.once(d2, t11), e11.listenerCount(d2) > 1 || r10.nextTick(w2, e11);
    }, destroyer: function(e11, t11) {
      !e11 || l2(e11) || (t11 || u2(e11) || (t11 = new i4()), c2(e11) ? (e11.socket = null, e11.destroy(t11)) : E2(e11) ? e11.abort() : E2(e11.req) ? e11.req.abort() : "function" == typeof e11.destroy ? e11.destroy(t11) : "function" == typeof e11.close ? e11.close() : t11 ? r10.nextTick(k2, e11, t11) : r10.nextTick(A2, e11), e11.destroyed || (e11[a2] = true));
    }, destroy: function(e11, t11) {
      let r11 = this._readableState, o11 = this._writableState, i5 = o11 || r11;
      return null != o11 && o11.destroyed || null != r11 && r11.destroyed ? "function" == typeof t11 && t11() : (g2(e11, o11, r11), o11 && (o11.destroyed = true), r11 && (r11.destroyed = true), i5.constructed ? y2(this, e11, t11) : this.once(h2, function(r12) {
        y2(this, n10(r12, e11), t11);
      })), this;
    }, undestroy: function() {
      let e11 = this._readableState, t11 = this._writableState;
      e11 && (e11.constructed = true, e11.closed = false, e11.closeEmitted = false, e11.destroyed = false, e11.errored = null, e11.errorEmitted = false, e11.reading = false, e11.ended = false === e11.readable, e11.endEmitted = false === e11.readable), t11 && (t11.constructed = true, t11.destroyed = false, t11.closed = false, t11.closeEmitted = false, t11.errored = null, t11.errorEmitted = false, t11.finalCalled = false, t11.prefinished = false, t11.ended = false === t11.writable, t11.ending = false === t11.writable, t11.finished = false === t11.writable);
    }, errorOrDestroy: v2 };
  }), tS = l((e10, t10) => {
    p(), e9(), e0();
    var { ArrayIsArray: r10, ObjectSetPrototypeOf: n10 } = e7(), { EventEmitter: o10 } = (ty(), f(tn));
    function i4(e11) {
      o10.call(this, e11);
    }
    function s2(e11, t11, n11) {
      if ("function" == typeof e11.prependListener) return e11.prependListener(t11, n11);
      e11._events && e11._events[t11] ? r10(e11._events[t11]) ? e11._events[t11].unshift(n11) : e11._events[t11] = [n11, e11._events[t11]] : e11.on(t11, n11);
    }
    n10(i4.prototype, o10.prototype), n10(i4, o10), i4.prototype.pipe = function(e11, t11) {
      let r11 = this;
      function n11(t12) {
        e11.writable && false === e11.write(t12) && r11.pause && r11.pause();
      }
      function i5() {
        r11.readable && r11.resume && r11.resume();
      }
      r11.on("data", n11), e11.on("drain", i5), e11._isStdio || t11 && false === t11.end || (r11.on("end", l2), r11.on("close", u2));
      let a2 = false;
      function l2() {
        a2 || (a2 = true, e11.end());
      }
      function u2() {
        a2 || (a2 = true, "function" == typeof e11.destroy && e11.destroy());
      }
      function c2(e12) {
        f2(), 0 === o10.listenerCount(this, "error") && this.emit("error", e12);
      }
      function f2() {
        r11.removeListener("data", n11), e11.removeListener("drain", i5), r11.removeListener("end", l2), r11.removeListener("close", u2), r11.removeListener("error", c2), e11.removeListener("error", c2), r11.removeListener("end", f2), r11.removeListener("close", f2), e11.removeListener("close", f2);
      }
      return s2(r11, "error", c2), s2(e11, "error", c2), r11.on("end", f2), r11.on("close", f2), e11.on("close", f2), e11.emit("pipe", r11), e11;
    }, t10.exports = { Stream: i4, prependListener: s2 };
  }), tE = l((e10, t10) => {
    p(), e9(), e0();
    var r10, { SymbolDispose: n10 } = e7(), { AbortError: o10, codes: i4 } = tt(), { isNodeStream: s2, isWebStream: a2, kControllerErrorFunction: l2 } = t_(), u2 = tv(), { ERR_INVALID_ARG_TYPE: c2 } = i4, f2 = (e11, t11) => {
      if ("object" != typeof e11 || !("aborted" in e11)) throw new c2(t11, "AbortSignal", e11);
    };
    t10.exports.addAbortSignal = function(e11, r11) {
      if (f2(e11, "signal"), !s2(r11) && !a2(r11)) throw new c2("stream", ["ReadableStream", "WritableStream", "Stream"], r11);
      return t10.exports.addAbortSignalNoValidate(e11, r11);
    }, t10.exports.addAbortSignalNoValidate = function(e11, t11) {
      if ("object" != typeof e11 || !("aborted" in e11)) return t11;
      let i5 = s2(t11) ? () => {
        t11.destroy(new o10(void 0, { cause: e11.reason }));
      } : () => {
        t11[l2](new o10(void 0, { cause: e11.reason }));
      };
      return e11.aborted ? i5() : u2(t11, (r10 = r10 || tb().addAbortListener)(e11, i5)[n10]), t11;
    };
  }), tA = l((e10, t10) => {
    p(), e9(), e0();
    var { StringPrototypeSlice: r10, SymbolIterator: n10, TypedArrayPrototypeSet: o10, Uint8Array: i4 } = e7(), { Buffer: s2 } = (e8(), f(e2)), { inspect: a2 } = tb();
    t10.exports = class {
      constructor() {
        this.head = null, this.tail = null, this.length = 0;
      }
      push(e11) {
        let t11 = { data: e11, next: null };
        this.length > 0 ? this.tail.next = t11 : this.head = t11, this.tail = t11, ++this.length;
      }
      unshift(e11) {
        let t11 = { data: e11, next: this.head };
        0 === this.length && (this.tail = t11), this.head = t11, ++this.length;
      }
      shift() {
        if (0 === this.length) return;
        let e11 = this.head.data;
        return 1 === this.length ? this.head = this.tail = null : this.head = this.head.next, --this.length, e11;
      }
      clear() {
        this.head = this.tail = null, this.length = 0;
      }
      join(e11) {
        if (0 === this.length) return "";
        let t11 = this.head, r11 = "" + t11.data;
        for (; null !== (t11 = t11.next); ) r11 += e11 + t11.data;
        return r11;
      }
      concat(e11) {
        if (0 === this.length) return s2.alloc(0);
        let t11 = s2.allocUnsafe(e11 >>> 0), r11 = this.head, n11 = 0;
        for (; r11; ) o10(t11, r11.data, n11), n11 += r11.data.length, r11 = r11.next;
        return t11;
      }
      consume(e11, t11) {
        let r11 = this.head.data;
        if (e11 < r11.length) {
          let t12 = r11.slice(0, e11);
          return this.head.data = r11.slice(e11), t12;
        }
        return e11 === r11.length ? this.shift() : t11 ? this._getString(e11) : this._getBuffer(e11);
      }
      first() {
        return this.head.data;
      }
      *[n10]() {
        for (let e11 = this.head; e11; e11 = e11.next) yield e11.data;
      }
      _getString(e11) {
        let t11 = "", n11 = this.head, o11 = 0;
        do {
          let i5 = n11.data;
          if (e11 > i5.length) t11 += i5, e11 -= i5.length;
          else {
            e11 === i5.length ? (t11 += i5, ++o11, n11.next ? this.head = n11.next : this.head = this.tail = null) : (t11 += r10(i5, 0, e11), this.head = n11, n11.data = r10(i5, e11));
            break;
          }
          ++o11;
        } while (null !== (n11 = n11.next));
        return this.length -= o11, t11;
      }
      _getBuffer(e11) {
        let t11 = s2.allocUnsafe(e11), r11 = e11, n11 = this.head, a3 = 0;
        do {
          let s3 = n11.data;
          if (e11 > s3.length) o10(t11, s3, r11 - e11), e11 -= s3.length;
          else {
            e11 === s3.length ? (o10(t11, s3, r11 - e11), ++a3, n11.next ? this.head = n11.next : this.head = this.tail = null) : (o10(t11, new i4(s3.buffer, s3.byteOffset, e11), r11 - e11), this.head = n11, n11.data = s3.slice(e11));
            break;
          }
          ++a3;
        } while (null !== (n11 = n11.next));
        return this.length -= a3, t11;
      }
      [/* @__PURE__ */ Symbol.for("nodejs.util.inspect.custom")](e11, t11) {
        return a2(this, __spreadProps(__spreadValues({}, t11), { depth: 0, customInspect: false }));
      }
    };
  }), tk = l((e10, t10) => {
    p(), e9(), e0();
    var { MathFloor: r10, NumberIsInteger: n10 } = e7(), { validateInteger: o10 } = tm(), { ERR_INVALID_ARG_VALUE: i4 } = tt().codes, s2 = 16384, a2 = 16;
    function l2(e11) {
      return e11 ? a2 : s2;
    }
    t10.exports = { getHighWaterMark: function(e11, t11, o11, s3) {
      let a3 = null != t11.highWaterMark ? t11.highWaterMark : s3 ? t11[o11] : null;
      if (null != a3) {
        if (!n10(a3) || a3 < 0) throw new i4(s3 ? `options.${o11}` : "options.highWaterMark", a3);
        return r10(a3);
      }
      return l2(e11.objectMode);
    }, getDefaultHighWaterMark: l2, setDefaultHighWaterMark: function(e11, t11) {
      o10(t11, "value", 0), e11 ? a2 = t11 : s2 = t11;
    } };
  }), tI = l((e10, t10) => {
    p(), e9(), e0();
    var r10 = (e8(), f(e2)), n10 = r10.Buffer;
    function o10(e11, t11) {
      for (var r11 in e11) t11[r11] = e11[r11];
    }
    function i4(e11, t11, r11) {
      return n10(e11, t11, r11);
    }
    n10.from && n10.alloc && n10.allocUnsafe && n10.allocUnsafeSlow ? t10.exports = r10 : (o10(r10, e10), e10.Buffer = i4), i4.prototype = Object.create(n10.prototype), o10(n10, i4), i4.from = function(e11, t11, r11) {
      if ("number" == typeof e11) throw TypeError("Argument must not be a number");
      return n10(e11, t11, r11);
    }, i4.alloc = function(e11, t11, r11) {
      if ("number" != typeof e11) throw TypeError("Argument must be a number");
      var o11 = n10(e11);
      return void 0 !== t11 ? "string" == typeof r11 ? o11.fill(t11, r11) : o11.fill(t11) : o11.fill(0), o11;
    }, i4.allocUnsafe = function(e11) {
      if ("number" != typeof e11) throw TypeError("Argument must be a number");
      return n10(e11);
    }, i4.allocUnsafeSlow = function(e11) {
      if ("number" != typeof e11) throw TypeError("Argument must be a number");
      return r10.SlowBuffer(e11);
    };
  }), tx = l((e10) => {
    p(), e9(), e0();
    var t10 = tI().Buffer, r10 = t10.isEncoding || function(e11) {
      switch ((e11 = "" + e11) && e11.toLowerCase()) {
        case "hex":
        case "utf8":
        case "utf-8":
        case "ascii":
        case "binary":
        case "base64":
        case "ucs2":
        case "ucs-2":
        case "utf16le":
        case "utf-16le":
        case "raw":
          return true;
        default:
          return false;
      }
    };
    function n10(e11) {
      var n11;
      switch (this.encoding = (function(e12) {
        var n12 = (function(e13) {
          if (!e13) return "utf8";
          for (var t11; ; ) switch (e13) {
            case "utf8":
            case "utf-8":
              return "utf8";
            case "ucs2":
            case "ucs-2":
            case "utf16le":
            case "utf-16le":
              return "utf16le";
            case "latin1":
            case "binary":
              return "latin1";
            case "base64":
            case "ascii":
            case "hex":
              return e13;
            default:
              if (t11) return;
              e13 = ("" + e13).toLowerCase(), t11 = true;
          }
        })(e12);
        if ("string" != typeof n12 && (t10.isEncoding === r10 || !r10(e12))) throw Error("Unknown encoding: " + e12);
        return n12 || e12;
      })(e11), this.encoding) {
        case "utf16le":
          this.text = s2, this.end = a2, n11 = 4;
          break;
        case "utf8":
          this.fillLast = i4, n11 = 4;
          break;
        case "base64":
          this.text = l2, this.end = u2, n11 = 3;
          break;
        default:
          this.write = c2, this.end = f2;
          return;
      }
      this.lastNeed = 0, this.lastTotal = 0, this.lastChar = t10.allocUnsafe(n11);
    }
    function o10(e11) {
      return e11 <= 127 ? 0 : e11 >> 5 == 6 ? 2 : e11 >> 4 == 14 ? 3 : e11 >> 3 == 30 ? 4 : e11 >> 6 == 2 ? -1 : -2;
    }
    function i4(e11) {
      var t11 = this.lastTotal - this.lastNeed, r11 = (function(e12, t12, r12) {
        if ((192 & t12[0]) != 128) return e12.lastNeed = 0, "�";
        if (e12.lastNeed > 1 && t12.length > 1) {
          if ((192 & t12[1]) != 128) return e12.lastNeed = 1, "�";
          if (e12.lastNeed > 2 && t12.length > 2 && (192 & t12[2]) != 128) return e12.lastNeed = 2, "�";
        }
      })(this, e11, 0);
      return void 0 !== r11 ? r11 : this.lastNeed <= e11.length ? (e11.copy(this.lastChar, t11, 0, this.lastNeed), this.lastChar.toString(this.encoding, 0, this.lastTotal)) : void (e11.copy(this.lastChar, t11, 0, e11.length), this.lastNeed -= e11.length);
    }
    function s2(e11, t11) {
      if ((e11.length - t11) % 2 == 0) {
        var r11 = e11.toString("utf16le", t11);
        if (r11) {
          var n11 = r11.charCodeAt(r11.length - 1);
          if (n11 >= 55296 && n11 <= 56319) return this.lastNeed = 2, this.lastTotal = 4, this.lastChar[0] = e11[e11.length - 2], this.lastChar[1] = e11[e11.length - 1], r11.slice(0, -1);
        }
        return r11;
      }
      return this.lastNeed = 1, this.lastTotal = 2, this.lastChar[0] = e11[e11.length - 1], e11.toString("utf16le", t11, e11.length - 1);
    }
    function a2(e11) {
      var t11 = e11 && e11.length ? this.write(e11) : "";
      if (this.lastNeed) {
        var r11 = this.lastTotal - this.lastNeed;
        return t11 + this.lastChar.toString("utf16le", 0, r11);
      }
      return t11;
    }
    function l2(e11, t11) {
      var r11 = (e11.length - t11) % 3;
      return 0 === r11 ? e11.toString("base64", t11) : (this.lastNeed = 3 - r11, this.lastTotal = 3, 1 === r11 ? this.lastChar[0] = e11[e11.length - 1] : (this.lastChar[0] = e11[e11.length - 2], this.lastChar[1] = e11[e11.length - 1]), e11.toString("base64", t11, e11.length - r11));
    }
    function u2(e11) {
      var t11 = e11 && e11.length ? this.write(e11) : "";
      return this.lastNeed ? t11 + this.lastChar.toString("base64", 0, 3 - this.lastNeed) : t11;
    }
    function c2(e11) {
      return e11.toString(this.encoding);
    }
    function f2(e11) {
      return e11 && e11.length ? this.write(e11) : "";
    }
    e10.StringDecoder = n10, n10.prototype.write = function(e11) {
      var t11, r11;
      if (0 === e11.length) return "";
      if (this.lastNeed) {
        if (void 0 === (t11 = this.fillLast(e11))) return "";
        r11 = this.lastNeed, this.lastNeed = 0;
      } else r11 = 0;
      return r11 < e11.length ? t11 ? t11 + this.text(e11, r11) : this.text(e11, r11) : t11 || "";
    }, n10.prototype.end = function(e11) {
      var t11 = e11 && e11.length ? this.write(e11) : "";
      return this.lastNeed ? t11 + "�" : t11;
    }, n10.prototype.text = function(e11, t11) {
      var r11 = (function(e12, t12, r12) {
        var n12 = t12.length - 1;
        if (n12 < r12) return 0;
        var i5 = o10(t12[n12]);
        return i5 >= 0 ? (i5 > 0 && (e12.lastNeed = i5 - 1), i5) : --n12 < r12 || -2 === i5 ? 0 : (i5 = o10(t12[n12])) >= 0 ? (i5 > 0 && (e12.lastNeed = i5 - 2), i5) : --n12 < r12 || -2 === i5 ? 0 : (i5 = o10(t12[n12])) >= 0 ? (i5 > 0 && (2 === i5 ? i5 = 0 : e12.lastNeed = i5 - 3), i5) : 0;
      })(this, e11, t11);
      if (!this.lastNeed) return e11.toString("utf8", t11);
      this.lastTotal = r11;
      var n11 = e11.length - (r11 - this.lastNeed);
      return e11.copy(this.lastChar, 0, n11), e11.toString("utf8", t11, n11);
    }, n10.prototype.fillLast = function(e11) {
      if (this.lastNeed <= e11.length) return e11.copy(this.lastChar, this.lastTotal - this.lastNeed, 0, this.lastNeed), this.lastChar.toString(this.encoding, 0, this.lastTotal);
      e11.copy(this.lastChar, this.lastTotal - this.lastNeed, 0, e11.length), this.lastNeed -= e11.length;
    };
  }), tO = l((e10, t10) => {
    p(), e9(), e0();
    var r10 = (eZ(), f(eq)), { PromisePrototypeThen: n10, SymbolAsyncIterator: o10, SymbolIterator: i4 } = e7(), { Buffer: s2 } = (e8(), f(e2)), { ERR_INVALID_ARG_TYPE: a2, ERR_STREAM_NULL_VALUES: l2 } = tt().codes;
    t10.exports = function(e11, t11, u2) {
      let c2, f2;
      if ("string" == typeof t11 || t11 instanceof s2) return new e11(__spreadProps(__spreadValues({ objectMode: true }, u2), { read() {
        this.push(t11), this.push(null);
      } }));
      if (t11 && t11[o10]) f2 = true, c2 = t11[o10]();
      else if (t11 && t11[i4]) f2 = false, c2 = t11[i4]();
      else throw new a2("iterable", ["Iterable"], t11);
      let p2 = new e11(__spreadValues({ objectMode: true, highWaterMark: 1 }, u2)), h2 = false;
      function d2(e12) {
        return __async(this, null, function* () {
          let t12 = null != e12, r11 = "function" == typeof c2.throw;
          if (t12 && r11) {
            let { value: t13, done: r12 } = yield c2.throw(e12);
            if (yield t13, r12) return;
          }
          if ("function" == typeof c2.return) {
            let { value: e13 } = yield c2.return();
            yield e13;
          }
        });
      }
      function g2() {
        return __async(this, null, function* () {
          for (; ; ) {
            try {
              let { value: e12, done: t12 } = f2 ? yield c2.next() : c2.next();
              if (t12) p2.push(null);
              else {
                let t13 = e12 && "function" == typeof e12.then ? yield e12 : e12;
                if (null === t13) throw h2 = false, new l2();
                if (p2.push(t13)) continue;
                h2 = false;
              }
            } catch (e12) {
              p2.destroy(e12);
            }
            break;
          }
        });
      }
      return p2._read = function() {
        h2 || (h2 = true, g2());
      }, p2._destroy = function(e12, t12) {
        n10(d2(e12), () => r10.nextTick(t12, e12), (n11) => r10.nextTick(t12, n11 || e12));
      }, p2;
    };
  }), tP = l((e10, t10) => {
    p(), e9(), e0();
    var r10, n10 = (eZ(), f(eq)), { ArrayPrototypeIndexOf: o10, NumberIsInteger: i4, NumberIsNaN: s2, NumberParseInt: a2, ObjectDefineProperties: l2, ObjectKeys: u2, ObjectSetPrototypeOf: c2, Promise: h2, SafeSet: d2, SymbolAsyncDispose: g2, SymbolAsyncIterator: y2, Symbol: b2 } = e7();
    t10.exports = V2, V2.ReadableState = q2;
    var { EventEmitter: m2 } = (ty(), f(tn)), { Stream: _2, prependListener: v2 } = tS(), { Buffer: w2 } = (e8(), f(e2)), { addAbortSignal: S2 } = tE(), E2 = tv(), A2 = tb().debuglog("stream", (e11) => {
      A2 = e11;
    }), k2 = tA(), I2 = tw(), { getHighWaterMark: x2, getDefaultHighWaterMark: O2 } = tk(), { aggregateTwoErrors: P2, codes: { ERR_INVALID_ARG_TYPE: T2, ERR_METHOD_NOT_IMPLEMENTED: R2, ERR_OUT_OF_RANGE: C2, ERR_STREAM_PUSH_AFTER_EOF: M2, ERR_STREAM_UNSHIFT_AFTER_END_EVENT: j2 }, AbortError: N2 } = tt(), { validateObject: B2 } = tm(), L2 = b2("kPaused"), { StringDecoder: U2 } = tx(), D2 = tO();
    c2(V2.prototype, _2.prototype), c2(V2, _2);
    var F2 = () => {
    }, { errorOrDestroy: W2 } = I2;
    function $2(e11) {
      return { enumerable: false, get() {
        return (this.state & e11) != 0;
      }, set(t11) {
        t11 ? this.state |= e11 : this.state &= ~e11;
      } };
    }
    function q2(e11, t11, r11) {
      "boolean" != typeof r11 && (r11 = t11 instanceof tC()), this.state = 6192, e11 && e11.objectMode && (this.state |= 1), r11 && e11 && e11.readableObjectMode && (this.state |= 1), this.highWaterMark = e11 ? x2(this, e11, "readableHighWaterMark", r11) : O2(false), this.buffer = new k2(), this.length = 0, this.pipes = [], this.flowing = null, this[L2] = null, e11 && false === e11.emitClose && (this.state &= -2049), e11 && false === e11.autoDestroy && (this.state &= -4097), this.errored = null, this.defaultEncoding = e11 && e11.defaultEncoding || "utf8", this.awaitDrainWriters = null, this.decoder = null, this.encoding = null, e11 && e11.encoding && (this.decoder = new U2(e11.encoding), this.encoding = e11.encoding);
    }
    function V2(e11) {
      if (!(this instanceof V2)) return new V2(e11);
      let t11 = this instanceof tC();
      this._readableState = new q2(e11, this, t11), e11 && ("function" == typeof e11.read && (this._read = e11.read), "function" == typeof e11.destroy && (this._destroy = e11.destroy), "function" == typeof e11.construct && (this._construct = e11.construct), e11.signal && !t11 && S2(e11.signal, this)), _2.call(this, e11), I2.construct(this, () => {
        this._readableState.needReadable && Y2(this, this._readableState);
      });
    }
    function H2(e11, t11, r11, n11) {
      A2("readableAddChunk", t11);
      let o11 = e11._readableState, i5;
      if ((1 & o11.state) == 0 && ("string" == typeof t11 ? (r11 = r11 || o11.defaultEncoding, o11.encoding !== r11 && (n11 && o11.encoding ? t11 = w2.from(t11, r11).toString(o11.encoding) : (t11 = w2.from(t11, r11), r11 = ""))) : t11 instanceof w2 ? r11 = "" : _2._isUint8Array(t11) ? (t11 = _2._uint8ArrayToBuffer(t11), r11 = "") : null != t11 && (i5 = new T2("chunk", ["string", "Buffer", "Uint8Array"], t11))), i5) W2(e11, i5);
      else if (null === t11) o11.state &= -9, (function(e12, t12) {
        if (A2("onEofChunk"), !t12.ended) {
          if (t12.decoder) {
            let e13 = t12.decoder.end();
            e13 && e13.length && (t12.buffer.push(e13), t12.length += t12.objectMode ? 1 : e13.length);
          }
          t12.ended = true, t12.sync ? G2(e12) : (t12.needReadable = false, t12.emittedReadable = true, K2(e12));
        }
      })(e11, o11);
      else if ((1 & o11.state) != 0 || t11 && t11.length > 0) {
        if (n11) {
          if ((4 & o11.state) != 0) W2(e11, new j2());
          else {
            if (o11.destroyed || o11.errored) return false;
            z2(e11, o11, t11, true);
          }
        } else if (o11.ended) W2(e11, new M2());
        else {
          if (o11.destroyed || o11.errored) return false;
          o11.state &= -9, o11.decoder && !r11 ? (t11 = o11.decoder.write(t11), o11.objectMode || 0 !== t11.length ? z2(e11, o11, t11, false) : Y2(e11, o11)) : z2(e11, o11, t11, false);
        }
      } else n11 || (o11.state &= -9, Y2(e11, o11));
      return !o11.ended && (o11.length < o11.highWaterMark || 0 === o11.length);
    }
    function z2(e11, t11, r11, n11) {
      t11.flowing && 0 === t11.length && !t11.sync && e11.listenerCount("data") > 0 ? ((65536 & t11.state) != 0 ? t11.awaitDrainWriters.clear() : t11.awaitDrainWriters = null, t11.dataEmitted = true, e11.emit("data", r11)) : (t11.length += t11.objectMode ? 1 : r11.length, n11 ? t11.buffer.unshift(r11) : t11.buffer.push(r11), (64 & t11.state) != 0 && G2(e11)), Y2(e11, t11);
    }
    function Q2(e11, t11) {
      return e11 <= 0 || 0 === t11.length && t11.ended ? 0 : (1 & t11.state) != 0 ? 1 : s2(e11) ? t11.flowing && t11.length ? t11.buffer.first().length : t11.length : e11 <= t11.length ? e11 : t11.ended ? t11.length : 0;
    }
    function G2(e11) {
      let t11 = e11._readableState;
      A2("emitReadable", t11.needReadable, t11.emittedReadable), t11.needReadable = false, t11.emittedReadable || (A2("emitReadable", t11.flowing), t11.emittedReadable = true, n10.nextTick(K2, e11));
    }
    function K2(e11) {
      let t11 = e11._readableState;
      A2("emitReadable_", t11.destroyed, t11.length, t11.ended), !t11.destroyed && !t11.errored && (t11.length || t11.ended) && (e11.emit("readable"), t11.emittedReadable = false), t11.needReadable = !t11.flowing && !t11.ended && t11.length <= t11.highWaterMark, et2(e11);
    }
    function Y2(e11, t11) {
      !t11.readingMore && t11.constructed && (t11.readingMore = true, n10.nextTick(J2, e11, t11));
    }
    function J2(e11, t11) {
      for (; !t11.reading && !t11.ended && (t11.length < t11.highWaterMark || t11.flowing && 0 === t11.length); ) {
        let r11 = t11.length;
        if (A2("maybeReadMore read 0"), e11.read(0), r11 === t11.length) break;
      }
      t11.readingMore = false;
    }
    function X2(e11) {
      let t11 = e11._readableState;
      t11.readableListening = e11.listenerCount("readable") > 0, t11.resumeScheduled && false === t11[L2] ? t11.flowing = true : e11.listenerCount("data") > 0 ? e11.resume() : t11.readableListening || (t11.flowing = null);
    }
    function Z2(e11) {
      A2("readable nexttick read 0"), e11.read(0);
    }
    function ee2(e11, t11) {
      A2("resume", t11.reading), t11.reading || e11.read(0), t11.resumeScheduled = false, e11.emit("resume"), et2(e11), t11.flowing && !t11.reading && e11.read(0);
    }
    function et2(e11) {
      let t11 = e11._readableState;
      for (A2("flow", t11.flowing); t11.flowing && null !== e11.read(); ) ;
    }
    function er2(e11, t11) {
      "function" != typeof e11.read && (e11 = V2.wrap(e11, { objectMode: true }));
      let r11 = en2(e11, t11);
      return r11.stream = e11, r11;
    }
    function en2(e11, t11) {
      return __asyncGenerator(this, null, function* () {
        let r11 = F2;
        function n11(t12) {
          this === e11 ? (r11(), r11 = F2) : r11 = t12;
        }
        e11.on("readable", n11);
        let o11, i5 = E2(e11, { writable: false }, (e12) => {
          o11 = e12 ? P2(o11, e12) : null, r11(), r11 = F2;
        });
        try {
          for (; ; ) {
            let t12 = e11.destroyed ? null : e11.read();
            if (null !== t12) yield t12;
            else {
              if (o11) throw o11;
              if (null === o11) return;
              yield new __await(new h2(n11));
            }
          }
        } catch (e12) {
          throw o11 = P2(o11, e12);
        } finally {
          (o11 || (t11 == null ? void 0 : t11.destroyOnReturn) !== false) && (void 0 === o11 || e11._readableState.autoDestroy) ? I2.destroyer(e11, null) : (e11.off("readable", n11), i5());
        }
      });
    }
    function eo2(e11, t11) {
      let r11;
      return 0 === t11.length ? null : (t11.objectMode ? r11 = t11.buffer.shift() : !e11 || e11 >= t11.length ? (r11 = t11.decoder ? t11.buffer.join("") : 1 === t11.buffer.length ? t11.buffer.first() : t11.buffer.concat(t11.length), t11.buffer.clear()) : r11 = t11.buffer.consume(e11, t11.decoder), r11);
    }
    function ei2(e11) {
      let t11 = e11._readableState;
      A2("endReadable", t11.endEmitted), t11.endEmitted || (t11.ended = true, n10.nextTick(es2, t11, e11));
    }
    function es2(e11, t11) {
      if (A2("endReadableNT", e11.endEmitted, e11.length), !e11.errored && !e11.closeEmitted && !e11.endEmitted && 0 === e11.length) {
        if (e11.endEmitted = true, t11.emit("end"), t11.writable && false === t11.allowHalfOpen) n10.nextTick(ea2, t11);
        else if (e11.autoDestroy) {
          let e12 = t11._writableState;
          (!e12 || e12.autoDestroy && (e12.finished || false === e12.writable)) && t11.destroy();
        }
      }
    }
    function ea2(e11) {
      !e11.writable || e11.writableEnded || e11.destroyed || e11.end();
    }
    function el2() {
      return void 0 === r10 && (r10 = {}), r10;
    }
    l2(q2.prototype, { objectMode: $2(1), ended: $2(2), endEmitted: $2(4), reading: $2(8), constructed: $2(16), sync: $2(32), needReadable: $2(64), emittedReadable: $2(128), readableListening: $2(256), resumeScheduled: $2(512), errorEmitted: $2(1024), emitClose: $2(2048), autoDestroy: $2(4096), destroyed: $2(8192), closed: $2(16384), closeEmitted: $2(32768), multiAwaitDrain: $2(65536), readingMore: $2(131072), dataEmitted: $2(262144) }), V2.prototype.destroy = I2.destroy, V2.prototype._undestroy = I2.undestroy, V2.prototype._destroy = function(e11, t11) {
      t11(e11);
    }, V2.prototype[m2.captureRejectionSymbol] = function(e11) {
      this.destroy(e11);
    }, V2.prototype[g2] = function() {
      let e11;
      return this.destroyed || (e11 = this.readableEnded ? null : new N2(), this.destroy(e11)), new h2((t11, r11) => E2(this, (n11) => n11 && n11 !== e11 ? r11(n11) : t11(null)));
    }, V2.prototype.push = function(e11, t11) {
      return H2(this, e11, t11, false);
    }, V2.prototype.unshift = function(e11, t11) {
      return H2(this, e11, t11, true);
    }, V2.prototype.isPaused = function() {
      let e11 = this._readableState;
      return true === e11[L2] || false === e11.flowing;
    }, V2.prototype.setEncoding = function(e11) {
      let t11 = new U2(e11);
      this._readableState.decoder = t11, this._readableState.encoding = this._readableState.decoder.encoding;
      let r11 = this._readableState.buffer, n11 = "";
      for (let e12 of r11) n11 += t11.write(e12);
      return r11.clear(), "" !== n11 && r11.push(n11), this._readableState.length = n11.length, this;
    }, V2.prototype.read = function(e11) {
      let t11;
      A2("read", e11), void 0 === e11 ? e11 = NaN : i4(e11) || (e11 = a2(e11, 10));
      let r11 = this._readableState, n11 = e11;
      if (e11 > r11.highWaterMark && (r11.highWaterMark = (function(e12) {
        if (e12 > 1073741824) throw new C2("size", "<= 1GiB", e12);
        return e12--, e12 |= e12 >>> 1, e12 |= e12 >>> 2, e12 |= e12 >>> 4, e12 |= e12 >>> 8, e12 |= e12 >>> 16, ++e12;
      })(e11)), 0 !== e11 && (r11.state &= -129), 0 === e11 && r11.needReadable && ((0 !== r11.highWaterMark ? r11.length >= r11.highWaterMark : r11.length > 0) || r11.ended)) return A2("read: emitReadable", r11.length, r11.ended), 0 === r11.length && r11.ended ? ei2(this) : G2(this), null;
      if (0 === (e11 = Q2(e11, r11)) && r11.ended) return 0 === r11.length && ei2(this), null;
      let o11 = (64 & r11.state) != 0;
      if (A2("need readable", o11), (0 === r11.length || r11.length - e11 < r11.highWaterMark) && A2("length less than watermark", o11 = true), r11.ended || r11.reading || r11.destroyed || r11.errored || !r11.constructed) A2("reading, ended or constructing", o11 = false);
      else if (o11) {
        A2("do read"), r11.state |= 40, 0 === r11.length && (r11.state |= 64);
        try {
          this._read(r11.highWaterMark);
        } catch (e12) {
          W2(this, e12);
        }
        r11.state &= -33, r11.reading || (e11 = Q2(n11, r11));
      }
      return null === (t11 = e11 > 0 ? eo2(e11, r11) : null) ? (r11.needReadable = r11.length <= r11.highWaterMark, e11 = 0) : (r11.length -= e11, r11.multiAwaitDrain ? r11.awaitDrainWriters.clear() : r11.awaitDrainWriters = null), 0 === r11.length && (r11.ended || (r11.needReadable = true), n11 !== e11 && r11.ended && ei2(this)), null === t11 || r11.errorEmitted || r11.closeEmitted || (r11.dataEmitted = true, this.emit("data", t11)), t11;
    }, V2.prototype._read = function(e11) {
      throw new R2("_read()");
    }, V2.prototype.pipe = function(e11, t11) {
      let r11 = this, o11 = this._readableState;
      1 === o11.pipes.length && (o11.multiAwaitDrain || (o11.multiAwaitDrain = true, o11.awaitDrainWriters = new d2(o11.awaitDrainWriters ? [o11.awaitDrainWriters] : []))), o11.pipes.push(e11), A2("pipe count=%d opts=%j", o11.pipes.length, t11);
      let i5 = t11 && false === t11.end || e11 === n10.stdout || e11 === n10.stderr ? g3 : s3;
      function s3() {
        A2("onend"), e11.end();
      }
      o11.endEmitted ? n10.nextTick(i5) : r11.once("end", i5), e11.on("unpipe", function t12(n11, i6) {
        A2("onunpipe"), n11 === r11 && i6 && false === i6.hasUnpiped && (i6.hasUnpiped = true, A2("cleanup"), e11.removeListener("close", p2), e11.removeListener("finish", h3), a3 && e11.removeListener("drain", a3), e11.removeListener("error", f2), e11.removeListener("unpipe", t12), r11.removeListener("end", s3), r11.removeListener("end", g3), r11.removeListener("data", c3), l3 = true, a3 && o11.awaitDrainWriters && (!e11._writableState || e11._writableState.needDrain) && a3());
      });
      let a3, l3 = false;
      function u3() {
        l3 || (1 === o11.pipes.length && o11.pipes[0] === e11 ? (A2("false write response, pause", 0), o11.awaitDrainWriters = e11, o11.multiAwaitDrain = false) : o11.pipes.length > 1 && o11.pipes.includes(e11) && (A2("false write response, pause", o11.awaitDrainWriters.size), o11.awaitDrainWriters.add(e11)), r11.pause()), a3 || (a3 = function() {
          let t12 = r11._readableState;
          t12.awaitDrainWriters === e11 ? (A2("pipeOnDrain", 1), t12.awaitDrainWriters = null) : t12.multiAwaitDrain && (A2("pipeOnDrain", t12.awaitDrainWriters.size), t12.awaitDrainWriters.delete(e11)), (!t12.awaitDrainWriters || 0 === t12.awaitDrainWriters.size) && r11.listenerCount("data") && r11.resume();
        }, e11.on("drain", a3));
      }
      function c3(t12) {
        A2("ondata");
        let r12 = e11.write(t12);
        A2("dest.write", r12), false === r12 && u3();
      }
      function f2(t12) {
        if (A2("onerror", t12), g3(), e11.removeListener("error", f2), 0 === e11.listenerCount("error")) {
          let r12 = e11._writableState || e11._readableState;
          r12 && !r12.errorEmitted ? W2(e11, t12) : e11.emit("error", t12);
        }
      }
      function p2() {
        e11.removeListener("finish", h3), g3();
      }
      function h3() {
        A2("onfinish"), e11.removeListener("close", p2), g3();
      }
      function g3() {
        A2("unpipe"), r11.unpipe(e11);
      }
      return r11.on("data", c3), v2(e11, "error", f2), e11.once("close", p2), e11.once("finish", h3), e11.emit("pipe", r11), true === e11.writableNeedDrain ? u3() : o11.flowing || (A2("pipe resume"), r11.resume()), e11;
    }, V2.prototype.unpipe = function(e11) {
      let t11 = this._readableState;
      if (0 === t11.pipes.length) return this;
      if (!e11) {
        let e12 = t11.pipes;
        t11.pipes = [], this.pause();
        for (let t12 = 0; t12 < e12.length; t12++) e12[t12].emit("unpipe", this, { hasUnpiped: false });
        return this;
      }
      let r11 = o10(t11.pipes, e11);
      return -1 === r11 || (t11.pipes.splice(r11, 1), 0 === t11.pipes.length && this.pause(), e11.emit("unpipe", this, { hasUnpiped: false })), this;
    }, V2.prototype.on = function(e11, t11) {
      let r11 = _2.prototype.on.call(this, e11, t11), o11 = this._readableState;
      return "data" === e11 ? (o11.readableListening = this.listenerCount("readable") > 0, false !== o11.flowing && this.resume()) : "readable" !== e11 || o11.endEmitted || o11.readableListening || (o11.readableListening = o11.needReadable = true, o11.flowing = false, o11.emittedReadable = false, A2("on readable", o11.length, o11.reading), o11.length ? G2(this) : o11.reading || n10.nextTick(Z2, this)), r11;
    }, V2.prototype.addListener = V2.prototype.on, V2.prototype.removeListener = function(e11, t11) {
      let r11 = _2.prototype.removeListener.call(this, e11, t11);
      return "readable" === e11 && n10.nextTick(X2, this), r11;
    }, V2.prototype.off = V2.prototype.removeListener, V2.prototype.removeAllListeners = function(e11) {
      let t11 = _2.prototype.removeAllListeners.apply(this, arguments);
      return ("readable" === e11 || void 0 === e11) && n10.nextTick(X2, this), t11;
    }, V2.prototype.resume = function() {
      let e11 = this._readableState;
      return e11.flowing || (A2("resume"), e11.flowing = !e11.readableListening, e11.resumeScheduled || (e11.resumeScheduled = true, n10.nextTick(ee2, this, e11))), e11[L2] = false, this;
    }, V2.prototype.pause = function() {
      return A2("call pause flowing=%j", this._readableState.flowing), false !== this._readableState.flowing && (A2("pause"), this._readableState.flowing = false, this.emit("pause")), this._readableState[L2] = true, this;
    }, V2.prototype.wrap = function(e11) {
      let t11 = false;
      e11.on("data", (r12) => {
        !this.push(r12) && e11.pause && (t11 = true, e11.pause());
      }), e11.on("end", () => {
        this.push(null);
      }), e11.on("error", (e12) => {
        W2(this, e12);
      }), e11.on("close", () => {
        this.destroy();
      }), e11.on("destroy", () => {
        this.destroy();
      }), this._read = () => {
        t11 && e11.resume && (t11 = false, e11.resume());
      };
      let r11 = u2(e11);
      for (let t12 = 1; t12 < r11.length; t12++) {
        let n11 = r11[t12];
        void 0 === this[n11] && "function" == typeof e11[n11] && (this[n11] = e11[n11].bind(e11));
      }
      return this;
    }, V2.prototype[y2] = function() {
      return er2(this);
    }, V2.prototype.iterator = function(e11) {
      return void 0 !== e11 && B2(e11, "options"), er2(this, e11);
    }, l2(V2.prototype, { readable: { __proto__: null, get() {
      let e11 = this._readableState;
      return !!e11 && false !== e11.readable && !e11.destroyed && !e11.errorEmitted && !e11.endEmitted;
    }, set(e11) {
      this._readableState && (this._readableState.readable = !!e11);
    } }, readableDidRead: { __proto__: null, enumerable: false, get: function() {
      return this._readableState.dataEmitted;
    } }, readableAborted: { __proto__: null, enumerable: false, get: function() {
      return !!(false !== this._readableState.readable && (this._readableState.destroyed || this._readableState.errored) && !this._readableState.endEmitted);
    } }, readableHighWaterMark: { __proto__: null, enumerable: false, get: function() {
      return this._readableState.highWaterMark;
    } }, readableBuffer: { __proto__: null, enumerable: false, get: function() {
      return this._readableState && this._readableState.buffer;
    } }, readableFlowing: { __proto__: null, enumerable: false, get: function() {
      return this._readableState.flowing;
    }, set: function(e11) {
      this._readableState && (this._readableState.flowing = e11);
    } }, readableLength: { __proto__: null, enumerable: false, get() {
      return this._readableState.length;
    } }, readableObjectMode: { __proto__: null, enumerable: false, get() {
      return !!this._readableState && this._readableState.objectMode;
    } }, readableEncoding: { __proto__: null, enumerable: false, get() {
      return this._readableState ? this._readableState.encoding : null;
    } }, errored: { __proto__: null, enumerable: false, get() {
      return this._readableState ? this._readableState.errored : null;
    } }, closed: { __proto__: null, get() {
      return !!this._readableState && this._readableState.closed;
    } }, destroyed: { __proto__: null, enumerable: false, get() {
      return !!this._readableState && this._readableState.destroyed;
    }, set(e11) {
      this._readableState && (this._readableState.destroyed = e11);
    } }, readableEnded: { __proto__: null, enumerable: false, get() {
      return !!this._readableState && this._readableState.endEmitted;
    } } }), l2(q2.prototype, { pipesCount: { __proto__: null, get() {
      return this.pipes.length;
    } }, paused: { __proto__: null, get() {
      return false !== this[L2];
    }, set(e11) {
      this[L2] = !!e11;
    } } }), V2._fromList = eo2, V2.from = function(e11, t11) {
      return D2(V2, e11, t11);
    }, V2.fromWeb = function(e11, t11) {
      return el2().newStreamReadableFromReadableStream(e11, t11);
    }, V2.toWeb = function(e11, t11) {
      return el2().newReadableStreamFromStreamReadable(e11, t11);
    }, V2.wrap = function(e11, t11) {
      var r11, n11;
      return new V2(__spreadProps(__spreadValues({ objectMode: null === (r11 = null !== (n11 = e11.readableObjectMode) && void 0 !== n11 ? n11 : e11.objectMode) || void 0 === r11 || r11 }, t11), { destroy(t12, r12) {
        I2.destroyer(e11, t12), r12(t12);
      } })).wrap(e11);
    };
  }), tT = l((e10, t10) => {
    p(), e9(), e0();
    var r10, n10 = (eZ(), f(eq)), { ArrayPrototypeSlice: o10, Error: i4, FunctionPrototypeSymbolHasInstance: s2, ObjectDefineProperty: a2, ObjectDefineProperties: l2, ObjectSetPrototypeOf: u2, StringPrototypeToLowerCase: c2, Symbol: h2, SymbolHasInstance: d2 } = e7();
    t10.exports = B2, B2.WritableState = j2;
    var { EventEmitter: g2 } = (ty(), f(tn)), y2 = tS().Stream, { Buffer: b2 } = (e8(), f(e2)), m2 = tw(), { addAbortSignal: _2 } = tE(), { getHighWaterMark: v2, getDefaultHighWaterMark: w2 } = tk(), { ERR_INVALID_ARG_TYPE: S2, ERR_METHOD_NOT_IMPLEMENTED: E2, ERR_MULTIPLE_CALLBACK: A2, ERR_STREAM_CANNOT_PIPE: k2, ERR_STREAM_DESTROYED: I2, ERR_STREAM_ALREADY_FINISHED: x2, ERR_STREAM_NULL_VALUES: O2, ERR_STREAM_WRITE_AFTER_END: P2, ERR_UNKNOWN_ENCODING: T2 } = tt().codes, { errorOrDestroy: R2 } = m2;
    function C2() {
    }
    u2(B2.prototype, y2.prototype), u2(B2, y2);
    var M2 = h2("kOnFinished");
    function j2(e11, t11, r11) {
      "boolean" != typeof r11 && (r11 = t11 instanceof tC()), this.objectMode = !!(e11 && e11.objectMode), r11 && (this.objectMode = this.objectMode || !!(e11 && e11.writableObjectMode)), this.highWaterMark = e11 ? v2(this, e11, "writableHighWaterMark", r11) : w2(false), this.finalCalled = false, this.needDrain = false, this.ending = false, this.ended = false, this.finished = false, this.destroyed = false;
      let n11 = !!(e11 && false === e11.decodeStrings);
      this.decodeStrings = !n11, this.defaultEncoding = e11 && e11.defaultEncoding || "utf8", this.length = 0, this.writing = false, this.corked = 0, this.sync = true, this.bufferProcessing = false, this.onwrite = F2.bind(void 0, t11), this.writecb = null, this.writelen = 0, this.afterWriteTickInfo = null, N2(this), this.pendingcb = 0, this.constructed = true, this.prefinished = false, this.errorEmitted = false, this.emitClose = !e11 || false !== e11.emitClose, this.autoDestroy = !e11 || false !== e11.autoDestroy, this.errored = null, this.closed = false, this.closeEmitted = false, this[M2] = [];
    }
    function N2(e11) {
      e11.buffered = [], e11.bufferedIndex = 0, e11.allBuffers = true, e11.allNoop = true;
    }
    function B2(e11) {
      let t11 = this instanceof tC();
      if (!t11 && !s2(B2, this)) return new B2(e11);
      this._writableState = new j2(e11, this, t11), e11 && ("function" == typeof e11.write && (this._write = e11.write), "function" == typeof e11.writev && (this._writev = e11.writev), "function" == typeof e11.destroy && (this._destroy = e11.destroy), "function" == typeof e11.final && (this._final = e11.final), "function" == typeof e11.construct && (this._construct = e11.construct), e11.signal && _2(e11.signal, this)), y2.call(this, e11), m2.construct(this, () => {
        let e12 = this._writableState;
        e12.writing || V2(this, e12), z2(this, e12);
      });
    }
    function L2(e11, t11, r11, o11) {
      var i5, s3, a3;
      let l3, u3, c3, f2 = e11._writableState;
      if ("function" == typeof r11) o11 = r11, r11 = f2.defaultEncoding;
      else {
        if (r11) {
          if ("buffer" !== r11 && !b2.isEncoding(r11)) throw new T2(r11);
        } else r11 = f2.defaultEncoding;
        "function" != typeof o11 && (o11 = C2);
      }
      if (null === t11) throw new O2();
      if (!f2.objectMode) {
        if ("string" == typeof t11) false !== f2.decodeStrings && (t11 = b2.from(t11, r11), r11 = "buffer");
        else if (t11 instanceof b2) r11 = "buffer";
        else if (y2._isUint8Array(t11)) t11 = y2._uint8ArrayToBuffer(t11), r11 = "buffer";
        else throw new S2("chunk", ["string", "Buffer", "Uint8Array"], t11);
      }
      return f2.ending ? c3 = new P2() : f2.destroyed && (c3 = new I2("write")), c3 ? (n10.nextTick(o11, c3), R2(e11, c3, true), c3) : (f2.pendingcb++, i5 = t11, s3 = r11, a3 = o11, l3 = f2.objectMode ? 1 : i5.length, f2.length += l3, (u3 = f2.length < f2.highWaterMark) || (f2.needDrain = true), f2.writing || f2.corked || f2.errored || !f2.constructed ? (f2.buffered.push({ chunk: i5, encoding: s3, callback: a3 }), f2.allBuffers && "buffer" !== s3 && (f2.allBuffers = false), f2.allNoop && a3 !== C2 && (f2.allNoop = false)) : (f2.writelen = l3, f2.writecb = a3, f2.writing = true, f2.sync = true, e11._write(i5, s3, f2.onwrite), f2.sync = false), u3 && !f2.errored && !f2.destroyed);
    }
    function U2(e11, t11, r11, n11, o11, i5, s3) {
      t11.writelen = n11, t11.writecb = s3, t11.writing = true, t11.sync = true, t11.destroyed ? t11.onwrite(new I2("write")) : r11 ? e11._writev(o11, t11.onwrite) : e11._write(o11, i5, t11.onwrite), t11.sync = false;
    }
    function D2(e11, t11, r11, n11) {
      --t11.pendingcb, n11(r11), q2(t11), R2(e11, r11);
    }
    function F2(e11, t11) {
      let r11 = e11._writableState, o11 = r11.sync, i5 = r11.writecb;
      if ("function" != typeof i5) {
        R2(e11, new A2());
        return;
      }
      r11.writing = false, r11.writecb = null, r11.length -= r11.writelen, r11.writelen = 0, t11 ? (t11.stack, r11.errored || (r11.errored = t11), e11._readableState && !e11._readableState.errored && (e11._readableState.errored = t11), o11 ? n10.nextTick(D2, e11, r11, t11, i5) : D2(e11, r11, t11, i5)) : (r11.buffered.length > r11.bufferedIndex && V2(e11, r11), o11 ? null !== r11.afterWriteTickInfo && r11.afterWriteTickInfo.cb === i5 ? r11.afterWriteTickInfo.count++ : (r11.afterWriteTickInfo = { count: 1, cb: i5, stream: e11, state: r11 }, n10.nextTick(W2, r11.afterWriteTickInfo)) : $2(e11, r11, 1, i5));
    }
    function W2({ stream: e11, state: t11, count: r11, cb: n11 }) {
      return t11.afterWriteTickInfo = null, $2(e11, t11, r11, n11);
    }
    function $2(e11, t11, r11, n11) {
      for (t11.ending || e11.destroyed || 0 !== t11.length || !t11.needDrain || (t11.needDrain = false, e11.emit("drain")); r11-- > 0; ) t11.pendingcb--, n11();
      t11.destroyed && q2(t11), z2(e11, t11);
    }
    function q2(e11) {
      var t11, r11;
      if (e11.writing) return;
      for (let r12 = e11.bufferedIndex; r12 < e11.buffered.length; ++r12) {
        let { chunk: n12, callback: o11 } = e11.buffered[r12], i5 = e11.objectMode ? 1 : n12.length;
        e11.length -= i5, o11(null !== (t11 = e11.errored) && void 0 !== t11 ? t11 : new I2("write"));
      }
      let n11 = e11[M2].splice(0);
      for (let t12 = 0; t12 < n11.length; t12++) n11[t12](null !== (r11 = e11.errored) && void 0 !== r11 ? r11 : new I2("end"));
      N2(e11);
    }
    function V2(e11, t11) {
      if (t11.corked || t11.bufferProcessing || t11.destroyed || !t11.constructed) return;
      let { buffered: r11, bufferedIndex: n11, objectMode: i5 } = t11, s3 = r11.length - n11;
      if (!s3) return;
      let a3 = n11;
      if (t11.bufferProcessing = true, s3 > 1 && e11._writev) {
        t11.pendingcb -= s3 - 1;
        let n12 = t11.allNoop ? C2 : (e12) => {
          for (let t12 = a3; t12 < r11.length; ++t12) r11[t12].callback(e12);
        }, i6 = t11.allNoop && 0 === a3 ? r11 : o10(r11, a3);
        i6.allBuffers = t11.allBuffers, U2(e11, t11, true, t11.length, i6, "", n12), N2(t11);
      } else {
        do {
          let { chunk: n12, encoding: o11, callback: s4 } = r11[a3];
          r11[a3++] = null, U2(e11, t11, false, i5 ? 1 : n12.length, n12, o11, s4);
        } while (a3 < r11.length && !t11.writing);
        a3 === r11.length ? N2(t11) : a3 > 256 ? (r11.splice(0, a3), t11.bufferedIndex = 0) : t11.bufferedIndex = a3;
      }
      t11.bufferProcessing = false;
    }
    function H2(e11) {
      return e11.ending && !e11.destroyed && e11.constructed && 0 === e11.length && !e11.errored && 0 === e11.buffered.length && !e11.finished && !e11.writing && !e11.errorEmitted && !e11.closeEmitted;
    }
    function z2(e11, t11, r11) {
      H2(t11) && (t11.prefinished || t11.finalCalled || ("function" != typeof e11._final || t11.destroyed ? (t11.prefinished = true, e11.emit("prefinish")) : (t11.finalCalled = true, (function(e12, t12) {
        let r12 = false;
        function o11(o12) {
          if (r12) {
            R2(e12, o12 != null ? o12 : A2());
            return;
          }
          if (r12 = true, t12.pendingcb--, o12) {
            let r13 = t12[M2].splice(0);
            for (let e13 = 0; e13 < r13.length; e13++) r13[e13](o12);
            R2(e12, o12, t12.sync);
          } else H2(t12) && (t12.prefinished = true, e12.emit("prefinish"), t12.pendingcb++, n10.nextTick(Q2, e12, t12));
        }
        t12.sync = true, t12.pendingcb++;
        try {
          e12._final(o11);
        } catch (e13) {
          o11(e13);
        }
        t12.sync = false;
      })(e11, t11))), 0 === t11.pendingcb && (r11 ? (t11.pendingcb++, n10.nextTick((e12, t12) => {
        H2(t12) ? Q2(e12, t12) : t12.pendingcb--;
      }, e11, t11)) : H2(t11) && (t11.pendingcb++, Q2(e11, t11))));
    }
    function Q2(e11, t11) {
      t11.pendingcb--, t11.finished = true;
      let r11 = t11[M2].splice(0);
      for (let e12 = 0; e12 < r11.length; e12++) r11[e12]();
      if (e11.emit("finish"), t11.autoDestroy) {
        let t12 = e11._readableState;
        (!t12 || t12.autoDestroy && (t12.endEmitted || false === t12.readable)) && e11.destroy();
      }
    }
    j2.prototype.getBuffer = function() {
      return o10(this.buffered, this.bufferedIndex);
    }, a2(j2.prototype, "bufferedRequestCount", { __proto__: null, get() {
      return this.buffered.length - this.bufferedIndex;
    } }), a2(B2, d2, { __proto__: null, value: function(e11) {
      return !!s2(this, e11) || this === B2 && e11 && e11._writableState instanceof j2;
    } }), B2.prototype.pipe = function() {
      R2(this, new k2());
    }, B2.prototype.write = function(e11, t11, r11) {
      return true === L2(this, e11, t11, r11);
    }, B2.prototype.cork = function() {
      this._writableState.corked++;
    }, B2.prototype.uncork = function() {
      let e11 = this._writableState;
      e11.corked && (e11.corked--, e11.writing || V2(this, e11));
    }, B2.prototype.setDefaultEncoding = function(e11) {
      if ("string" == typeof e11 && (e11 = c2(e11)), !b2.isEncoding(e11)) throw new T2(e11);
      return this._writableState.defaultEncoding = e11, this;
    }, B2.prototype._write = function(e11, t11, r11) {
      if (this._writev) this._writev([{ chunk: e11, encoding: t11 }], r11);
      else throw new E2("_write()");
    }, B2.prototype._writev = null, B2.prototype.end = function(e11, t11, r11) {
      let o11, s3 = this._writableState;
      if ("function" == typeof e11 ? (r11 = e11, e11 = null, t11 = null) : "function" == typeof t11 && (r11 = t11, t11 = null), null != e11) {
        let r12 = L2(this, e11, t11);
        r12 instanceof i4 && (o11 = r12);
      }
      return s3.corked && (s3.corked = 1, this.uncork()), o11 || (s3.errored || s3.ending ? s3.finished ? o11 = new x2("end") : s3.destroyed && (o11 = new I2("end")) : (s3.ending = true, z2(this, s3, true), s3.ended = true)), "function" == typeof r11 && (o11 || s3.finished ? n10.nextTick(r11, o11) : s3[M2].push(r11)), this;
    }, l2(B2.prototype, { closed: { __proto__: null, get() {
      return !!this._writableState && this._writableState.closed;
    } }, destroyed: { __proto__: null, get() {
      return !!this._writableState && this._writableState.destroyed;
    }, set(e11) {
      this._writableState && (this._writableState.destroyed = e11);
    } }, writable: { __proto__: null, get() {
      let e11 = this._writableState;
      return !!e11 && false !== e11.writable && !e11.destroyed && !e11.errored && !e11.ending && !e11.ended;
    }, set(e11) {
      this._writableState && (this._writableState.writable = !!e11);
    } }, writableFinished: { __proto__: null, get() {
      return !!this._writableState && this._writableState.finished;
    } }, writableObjectMode: { __proto__: null, get() {
      return !!this._writableState && this._writableState.objectMode;
    } }, writableBuffer: { __proto__: null, get() {
      return this._writableState && this._writableState.getBuffer();
    } }, writableEnded: { __proto__: null, get() {
      return !!this._writableState && this._writableState.ending;
    } }, writableNeedDrain: { __proto__: null, get() {
      let e11 = this._writableState;
      return !!e11 && !e11.destroyed && !e11.ending && e11.needDrain;
    } }, writableHighWaterMark: { __proto__: null, get() {
      return this._writableState && this._writableState.highWaterMark;
    } }, writableCorked: { __proto__: null, get() {
      return this._writableState ? this._writableState.corked : 0;
    } }, writableLength: { __proto__: null, get() {
      return this._writableState && this._writableState.length;
    } }, errored: { __proto__: null, enumerable: false, get() {
      return this._writableState ? this._writableState.errored : null;
    } }, writableAborted: { __proto__: null, enumerable: false, get: function() {
      return !!(false !== this._writableState.writable && (this._writableState.destroyed || this._writableState.errored) && !this._writableState.finished);
    } } });
    var G2 = m2.destroy;
    function K2() {
      return void 0 === r10 && (r10 = {}), r10;
    }
    B2.prototype.destroy = function(e11, t11) {
      let r11 = this._writableState;
      return !r11.destroyed && (r11.bufferedIndex < r11.buffered.length || r11[M2].length) && n10.nextTick(q2, r11), G2.call(this, e11, t11), this;
    }, B2.prototype._undestroy = m2.undestroy, B2.prototype._destroy = function(e11, t11) {
      t11(e11);
    }, B2.prototype[g2.captureRejectionSymbol] = function(e11) {
      this.destroy(e11);
    }, B2.fromWeb = function(e11, t11) {
      return K2().newStreamWritableFromWritableStream(e11, t11);
    }, B2.toWeb = function(e11) {
      return K2().newWritableStreamFromStreamWritable(e11);
    };
  }), tR = l((e10, t10) => {
    p(), e9(), e0();
    var r10 = (eZ(), f(eq)), n10 = (e8(), f(e2)), { isReadable: o10, isWritable: i4, isIterable: s2, isNodeStream: a2, isReadableNodeStream: l2, isWritableNodeStream: u2, isDuplexNodeStream: c2, isReadableStream: h2, isWritableStream: d2 } = t_(), g2 = tv(), { AbortError: y2, codes: { ERR_INVALID_ARG_TYPE: b2, ERR_INVALID_RETURN_VALUE: m2 } } = tt(), { destroyer: _2 } = tw(), v2 = tC(), w2 = tP(), S2 = tT(), { createDeferredPromise: E2 } = tb(), A2 = tO(), k2 = globalThis.Blob || n10.Blob, I2 = "u" > typeof k2 ? function(e11) {
      return e11 instanceof k2;
    } : function(e11) {
      return false;
    }, x2 = globalThis.AbortController || tr().AbortController, { FunctionPrototypeCall: O2 } = e7(), P2 = class extends v2 {
      constructor(e11) {
        super(e11), (e11 == null ? void 0 : e11.readable) === false && (this._readableState.readable = false, this._readableState.ended = true, this._readableState.endEmitted = true), (e11 == null ? void 0 : e11.writable) === false && (this._writableState.writable = false, this._writableState.ending = true, this._writableState.ended = true, this._writableState.finished = true);
      }
    };
    function T2(e11) {
      let t11 = e11.readable && "function" != typeof e11.readable.read ? w2.wrap(e11.readable) : e11.readable, r11 = e11.writable, n11 = !!o10(t11), s3 = !!i4(r11), a3, l3, u3, c3, f2;
      function p2(e12) {
        let t12 = c3;
        c3 = null, t12 ? t12(e12) : e12 && f2.destroy(e12);
      }
      return f2 = new P2({ readableObjectMode: !!(null != t11 && t11.readableObjectMode), writableObjectMode: !!(null != r11 && r11.writableObjectMode), readable: n11, writable: s3 }), s3 && (g2(r11, (e12) => {
        s3 = false, e12 && _2(t11, e12), p2(e12);
      }), f2._write = function(e12, t12, n12) {
        r11.write(e12, t12) ? n12() : a3 = n12;
      }, f2._final = function(e12) {
        r11.end(), l3 = e12;
      }, r11.on("drain", function() {
        if (a3) {
          let e12 = a3;
          a3 = null, e12();
        }
      }), r11.on("finish", function() {
        if (l3) {
          let e12 = l3;
          l3 = null, e12();
        }
      })), n11 && (g2(t11, (e12) => {
        n11 = false, e12 && _2(t11, e12), p2(e12);
      }), t11.on("readable", function() {
        if (u3) {
          let e12 = u3;
          u3 = null, e12();
        }
      }), t11.on("end", function() {
        f2.push(null);
      }), f2._read = function() {
        for (; ; ) {
          let e12 = t11.read();
          if (null === e12) {
            u3 = f2._read;
            return;
          }
          if (!f2.push(e12)) return;
        }
      }), f2._destroy = function(e12, n12) {
        e12 || null === c3 || (e12 = new y2()), u3 = null, a3 = null, l3 = null, null === c3 ? n12(e12) : (c3 = n12, _2(r11, e12), _2(t11, e12));
      }, f2;
    }
    t10.exports = function e11(t11, n11) {
      if (c2(t11)) return t11;
      if (l2(t11)) return T2({ readable: t11 });
      if (u2(t11)) return T2({ writable: t11 });
      if (a2(t11)) return T2({ writable: false, readable: false });
      if (h2(t11)) return T2({ readable: w2.fromWeb(t11) });
      if (d2(t11)) return T2({ writable: S2.fromWeb(t11) });
      if ("function" == typeof t11) {
        let { value: e12, write: o12, final: i5, destroy: a3 } = (function(e13) {
          let { promise: t12, resolve: n12 } = E2(), o13 = new x2(), i6 = o13.signal;
          return { value: e13((function() {
            return __asyncGenerator(this, null, function* () {
              for (; ; ) {
                let e14 = t12;
                t12 = null;
                let { chunk: o14, done: s3, cb: a4 } = yield new __await(e14);
                if (r10.nextTick(a4), s3) return;
                if (i6.aborted) throw new y2(void 0, { cause: i6.reason });
                ({ promise: t12, resolve: n12 } = E2()), yield o14;
              }
            });
          })(), { signal: i6 }), write(e14, t13, r11) {
            let o14 = n12;
            n12 = null, o14({ chunk: e14, done: false, cb: r11 });
          }, final(e14) {
            let t13 = n12;
            n12 = null, t13({ done: true, cb: e14 });
          }, destroy(e14, t13) {
            o13.abort(), t13(e14);
          } };
        })(t11);
        if (s2(e12)) return A2(P2, e12, { objectMode: true, write: o12, final: i5, destroy: a3 });
        let l3 = e12 == null ? void 0 : e12.then;
        if ("function" == typeof l3) {
          let t12, n12 = O2(l3, e12, (e13) => {
            if (null != e13) throw new m2("nully", "body", e13);
          }, (e13) => {
            _2(t12, e13);
          });
          return t12 = new P2({ objectMode: true, readable: false, write: o12, final(e13) {
            i5(() => __async(null, null, function* () {
              try {
                yield n12, r10.nextTick(e13, null);
              } catch (t13) {
                r10.nextTick(e13, t13);
              }
            }));
          }, destroy: a3 });
        }
        throw new m2("Iterable, AsyncIterable or AsyncFunction", n11, e12);
      }
      if (I2(t11)) return e11(t11.arrayBuffer());
      if (s2(t11)) return A2(P2, t11, { objectMode: true, writable: false });
      if (h2(t11 == null ? void 0 : t11.readable) && d2(t11 == null ? void 0 : t11.writable)) return P2.fromWeb(t11);
      if ("object" == typeof (t11 == null ? void 0 : t11.writable) || "object" == typeof (t11 == null ? void 0 : t11.readable)) return T2({ readable: null != t11 && t11.readable ? l2(t11 == null ? void 0 : t11.readable) ? t11 == null ? void 0 : t11.readable : e11(t11.readable) : void 0, writable: null != t11 && t11.writable ? u2(t11 == null ? void 0 : t11.writable) ? t11 == null ? void 0 : t11.writable : e11(t11.writable) : void 0 });
      let o11 = t11 == null ? void 0 : t11.then;
      if ("function" == typeof o11) {
        let e12;
        return O2(o11, t11, (t12) => {
          null != t12 && e12.push(t12), e12.push(null);
        }, (t12) => {
          _2(e12, t12);
        }), e12 = new P2({ objectMode: true, writable: false, read() {
        } });
      }
      throw new b2(n11, ["Blob", "ReadableStream", "WritableStream", "Stream", "Iterable", "AsyncIterable", "Function", "{ readable, writable } pair", "Promise"], t11);
    };
  }), tC = l((e10, t10) => {
    p(), e9(), e0();
    var r10, n10, { ObjectDefineProperties: o10, ObjectGetOwnPropertyDescriptor: i4, ObjectKeys: s2, ObjectSetPrototypeOf: a2 } = e7();
    t10.exports = c2;
    var l2 = tP(), u2 = tT();
    a2(c2.prototype, l2.prototype), a2(c2, l2);
    {
      let e11 = s2(u2.prototype);
      for (let t11 = 0; t11 < e11.length; t11++) {
        let r11 = e11[t11];
        c2.prototype[r11] || (c2.prototype[r11] = u2.prototype[r11]);
      }
    }
    function c2(e11) {
      if (!(this instanceof c2)) return new c2(e11);
      l2.call(this, e11), u2.call(this, e11), e11 ? (this.allowHalfOpen = false !== e11.allowHalfOpen, false === e11.readable && (this._readableState.readable = false, this._readableState.ended = true, this._readableState.endEmitted = true), false === e11.writable && (this._writableState.writable = false, this._writableState.ending = true, this._writableState.ended = true, this._writableState.finished = true)) : this.allowHalfOpen = true;
    }
    function f2() {
      return void 0 === r10 && (r10 = {}), r10;
    }
    o10(c2.prototype, { writable: __spreadValues({ __proto__: null }, i4(u2.prototype, "writable")), writableHighWaterMark: __spreadValues({ __proto__: null }, i4(u2.prototype, "writableHighWaterMark")), writableObjectMode: __spreadValues({ __proto__: null }, i4(u2.prototype, "writableObjectMode")), writableBuffer: __spreadValues({ __proto__: null }, i4(u2.prototype, "writableBuffer")), writableLength: __spreadValues({ __proto__: null }, i4(u2.prototype, "writableLength")), writableFinished: __spreadValues({ __proto__: null }, i4(u2.prototype, "writableFinished")), writableCorked: __spreadValues({ __proto__: null }, i4(u2.prototype, "writableCorked")), writableEnded: __spreadValues({ __proto__: null }, i4(u2.prototype, "writableEnded")), writableNeedDrain: __spreadValues({ __proto__: null }, i4(u2.prototype, "writableNeedDrain")), destroyed: { __proto__: null, get() {
      return void 0 !== this._readableState && void 0 !== this._writableState && this._readableState.destroyed && this._writableState.destroyed;
    }, set(e11) {
      this._readableState && this._writableState && (this._readableState.destroyed = e11, this._writableState.destroyed = e11);
    } } }), c2.fromWeb = function(e11, t11) {
      return f2().newStreamDuplexFromReadableWritablePair(e11, t11);
    }, c2.toWeb = function(e11) {
      return f2().newReadableWritablePairFromDuplex(e11);
    }, c2.from = function(e11) {
      return n10 || (n10 = tR()), n10(e11, "body");
    };
  }), tM = l((e10, t10) => {
    p(), e9(), e0();
    var { ObjectSetPrototypeOf: r10, Symbol: n10 } = e7();
    t10.exports = l2;
    var { ERR_METHOD_NOT_IMPLEMENTED: o10 } = tt().codes, i4 = tC(), { getHighWaterMark: s2 } = tk();
    r10(l2.prototype, i4.prototype), r10(l2, i4);
    var a2 = n10("kCallback");
    function l2(e11) {
      if (!(this instanceof l2)) return new l2(e11);
      let t11 = e11 ? s2(this, e11, "readableHighWaterMark", true) : null;
      0 === t11 && (e11 = __spreadProps(__spreadValues({}, e11), { highWaterMark: null, readableHighWaterMark: t11, writableHighWaterMark: e11.writableHighWaterMark || 0 })), i4.call(this, e11), this._readableState.sync = false, this[a2] = null, e11 && ("function" == typeof e11.transform && (this._transform = e11.transform), "function" == typeof e11.flush && (this._flush = e11.flush)), this.on("prefinish", c2);
    }
    function u2(e11) {
      "function" != typeof this._flush || this.destroyed ? (this.push(null), e11 && e11()) : this._flush((t11, r11) => {
        if (t11) {
          e11 ? e11(t11) : this.destroy(t11);
          return;
        }
        null != r11 && this.push(r11), this.push(null), e11 && e11();
      });
    }
    function c2() {
      this._final !== u2 && u2.call(this);
    }
    l2.prototype._final = u2, l2.prototype._transform = function(e11, t11, r11) {
      throw new o10("_transform()");
    }, l2.prototype._write = function(e11, t11, r11) {
      let n11 = this._readableState, o11 = this._writableState, i5 = n11.length;
      this._transform(e11, t11, (e12, t12) => {
        if (e12) {
          r11(e12);
          return;
        }
        null != t12 && this.push(t12), o11.ended || i5 === n11.length || n11.length < n11.highWaterMark ? r11() : this[a2] = r11;
      });
    }, l2.prototype._read = function() {
      if (this[a2]) {
        let e11 = this[a2];
        this[a2] = null, e11();
      }
    };
  }), tj = l((e10, t10) => {
    p(), e9(), e0();
    var { ObjectSetPrototypeOf: r10 } = e7();
    t10.exports = o10;
    var n10 = tM();
    function o10(e11) {
      if (!(this instanceof o10)) return new o10(e11);
      n10.call(this, e11);
    }
    r10(o10.prototype, n10.prototype), r10(o10, n10), o10.prototype._transform = function(e11, t11, r11) {
      r11(null, e11);
    };
  }), tN = l((e10, t10) => {
    p(), e9(), e0();
    var r10, n10, o10, i4 = (eZ(), f(eq)), { ArrayIsArray: s2, Promise: a2, SymbolAsyncIterator: l2, SymbolDispose: u2 } = e7(), c2 = tv(), { once: h2 } = tb(), d2 = tw(), g2 = tC(), { aggregateTwoErrors: y2, codes: { ERR_INVALID_ARG_TYPE: b2, ERR_INVALID_RETURN_VALUE: m2, ERR_MISSING_ARGS: _2, ERR_STREAM_DESTROYED: v2, ERR_STREAM_PREMATURE_CLOSE: w2 }, AbortError: S2 } = tt(), { validateFunction: E2, validateAbortSignal: A2 } = tm(), { isIterable: k2, isReadable: I2, isReadableNodeStream: x2, isNodeStream: O2, isTransformStream: P2, isWebStream: T2, isReadableStream: R2, isReadableFinished: C2 } = t_(), M2 = globalThis.AbortController || tr().AbortController;
    function j2(e11, t11, r11) {
      let n11 = false;
      return e11.on("close", () => {
        n11 = true;
      }), { destroy: (t12) => {
        n11 || (n11 = true, d2.destroyer(e11, t12 || new v2("pipe")));
      }, cleanup: c2(e11, { readable: t11, writable: r11 }, (e12) => {
        n11 = !e12;
      }) };
    }
    function N2(e11) {
      if (k2(e11)) return e11;
      if (x2(e11)) return B2(e11);
      throw new b2("val", ["Readable", "Iterable", "AsyncIterable"], e11);
    }
    function B2(e11) {
      return __asyncGenerator(this, null, function* () {
        n10 || (n10 = tP()), yield* __yieldStar(n10.prototype[l2].call(e11));
      });
    }
    function L2(_0, _1, _22, _3) {
      return __async(this, arguments, function* (e11, t11, r11, { end: n11 }) {
        let o11, i5 = null, s3 = (e12) => {
          if (e12 && (o11 = e12), i5) {
            let e13 = i5;
            i5 = null, e13();
          }
        }, l3 = () => new a2((e12, t12) => {
          o11 ? t12(o11) : i5 = () => {
            o11 ? t12(o11) : e12();
          };
        });
        t11.on("drain", s3);
        let u3 = c2(t11, { readable: false }, s3);
        try {
          try {
            for (var iter = __forAwait((t11.writableNeedDrain && (yield l3()), e11)), more, temp, error; more = !(temp = yield iter.next()).done; more = false) {
              let r12 = temp.value;
              t11.write(r12) || (yield l3());
            }
          } catch (temp) {
            error = [temp];
          } finally {
            try {
              more && (temp = iter.return) && (yield temp.call(iter));
            } finally {
              if (error)
                throw error[0];
            }
          }
          n11 && (t11.end(), yield l3()), r11();
        } catch (e12) {
          r11(o11 !== e12 ? y2(o11, e12) : e12);
        } finally {
          u3(), t11.off("drain", s3);
        }
      });
    }
    function U2(_0, _1, _22, _3) {
      return __async(this, arguments, function* (e11, t11, r11, { end: n11 }) {
        P2(t11) && (t11 = t11.writable);
        let o11 = t11.getWriter();
        try {
          try {
            for (var iter = __forAwait(e11), more, temp, error; more = !(temp = yield iter.next()).done; more = false) {
              let t12 = temp.value;
              yield o11.ready, o11.write(t12).catch(() => {
              });
            }
          } catch (temp) {
            error = [temp];
          } finally {
            try {
              more && (temp = iter.return) && (yield temp.call(iter));
            } finally {
              if (error)
                throw error[0];
            }
          }
          yield o11.ready, n11 && (yield o11.close()), r11();
        } catch (e12) {
          try {
            yield o11.abort(e12), r11(e12);
          } catch (e13) {
            r11(e13);
          }
        }
      });
    }
    function D2(e11, t11, n11) {
      let a3, l3;
      if (1 === e11.length && s2(e11[0]) && (e11 = e11[0]), e11.length < 2) throw new _2("streams");
      let f2 = new M2(), p2 = f2.signal, h3 = n11 == null ? void 0 : n11.signal, d3 = [];
      function y3() {
        W2(new S2());
      }
      A2(h3, "options.signal"), o10 = o10 || tb().addAbortListener, h3 && (a3 = o10(h3, y3));
      let v3, E3, B3 = [], D3 = 0;
      function F2(e12) {
        W2(e12, 0 == --D3);
      }
      function W2(e12, r11) {
        var n12;
        if (e12 && (!v3 || "ERR_STREAM_PREMATURE_CLOSE" === v3.code) && (v3 = e12), !(!v3 && !r11)) {
          for (; B3.length; ) B3.shift()(v3);
          null === (n12 = a3) || void 0 === n12 || n12[u2](), f2.abort(), r11 && (v3 || d3.forEach((e13) => e13()), i4.nextTick(t11, v3, E3));
        }
      }
      for (let t12 = 0; t12 < e11.length; t12++) {
        let o11 = e11[t12], s3 = t12 < e11.length - 1, a4 = t12 > 0, u3 = s3 || (n11 == null ? void 0 : n11.end) !== false, f3 = t12 === e11.length - 1;
        if (O2(o11)) {
          let e12 = function(e13) {
            e13 && "AbortError" !== e13.name && "ERR_STREAM_PREMATURE_CLOSE" !== e13.code && F2(e13);
          };
          if (u3) {
            let { destroy: e13, cleanup: t13 } = j2(o11, s3, a4);
            B3.push(e13), I2(o11) && f3 && d3.push(t13);
          }
          o11.on("error", e12), I2(o11) && f3 && d3.push(() => {
            o11.removeListener("error", e12);
          });
        }
        if (0 === t12) {
          if ("function" == typeof o11) {
            if (!k2(l3 = o11({ signal: p2 }))) throw new m2("Iterable, AsyncIterable or Stream", "source", l3);
          } else l3 = k2(o11) || x2(o11) || P2(o11) ? o11 : g2.from(o11);
        } else if ("function" == typeof o11) {
          var $2, q2;
          if (l3 = o11(l3 = P2(l3) ? N2(null === ($2 = l3) || void 0 === $2 ? void 0 : $2.readable) : N2(l3), { signal: p2 }), s3) {
            if (!k2(l3, true)) throw new m2("AsyncIterable", `transform[${t12 - 1}]`, l3);
          } else {
            r10 || (r10 = tj());
            let e12 = new r10({ objectMode: true }), t13 = null === (q2 = l3) || void 0 === q2 ? void 0 : q2.then;
            if ("function" == typeof t13) D3++, t13.call(l3, (t14) => {
              E3 = t14, null != t14 && e12.write(t14), u3 && e12.end(), i4.nextTick(F2);
            }, (t14) => {
              e12.destroy(t14), i4.nextTick(F2, t14);
            });
            else if (k2(l3, true)) D3++, L2(l3, e12, F2, { end: u3 });
            else if (R2(l3) || P2(l3)) {
              let t14 = l3.readable || l3;
              D3++, L2(t14, e12, F2, { end: u3 });
            } else throw new m2("AsyncIterable or Promise", "destination", l3);
            let { destroy: n12, cleanup: o12 } = j2(l3 = e12, false, true);
            B3.push(n12), f3 && d3.push(o12);
          }
        } else if (O2(o11)) {
          if (x2(l3)) {
            D3 += 2;
            let e12 = (function(e13, t13, r11, { end: n12 }) {
              let o12 = false;
              if (t13.on("close", () => {
                o12 || r11(new w2());
              }), e13.pipe(t13, { end: false }), n12) {
                let r12 = function() {
                  o12 = true, t13.end();
                };
                C2(e13) ? i4.nextTick(r12) : e13.once("end", r12);
              } else r11();
              return c2(e13, { readable: true, writable: false }, (t14) => {
                let n13 = e13._readableState;
                t14 && "ERR_STREAM_PREMATURE_CLOSE" === t14.code && n13 && n13.ended && !n13.errored && !n13.errorEmitted ? e13.once("end", r11).once("error", r11) : r11(t14);
              }), c2(t13, { readable: false, writable: true }, r11);
            })(l3, o11, F2, { end: u3 });
            I2(o11) && f3 && d3.push(e12);
          } else if (P2(l3) || R2(l3)) {
            let e12 = l3.readable || l3;
            D3++, L2(e12, o11, F2, { end: u3 });
          } else if (k2(l3)) D3++, L2(l3, o11, F2, { end: u3 });
          else throw new b2("val", ["Readable", "Iterable", "AsyncIterable", "ReadableStream", "TransformStream"], l3);
          l3 = o11;
        } else if (T2(o11)) {
          if (x2(l3)) D3++, U2(N2(l3), o11, F2, { end: u3 });
          else if (R2(l3) || k2(l3)) D3++, U2(l3, o11, F2, { end: u3 });
          else if (P2(l3)) D3++, U2(l3.readable, o11, F2, { end: u3 });
          else throw new b2("val", ["Readable", "Iterable", "AsyncIterable", "ReadableStream", "TransformStream"], l3);
          l3 = o11;
        } else l3 = g2.from(o11);
      }
      return (null != p2 && p2.aborted || null != h3 && h3.aborted) && i4.nextTick(y3), l3;
    }
    t10.exports = { pipelineImpl: D2, pipeline: function(...e11) {
      return D2(e11, h2((E2(e11[e11.length - 1], "streams[stream.length - 1]"), e11.pop())));
    } };
  }), tB = l((e10, t10) => {
    p(), e9(), e0();
    var { pipeline: r10 } = tN(), n10 = tC(), { destroyer: o10 } = tw(), { isNodeStream: i4, isReadable: s2, isWritable: a2, isWebStream: l2, isTransformStream: u2, isWritableStream: c2, isReadableStream: f2 } = t_(), { AbortError: h2, codes: { ERR_INVALID_ARG_VALUE: d2, ERR_MISSING_ARGS: g2 } } = tt(), y2 = tv();
    t10.exports = function(...e11) {
      let t11, p2, b2, m2, _2;
      if (0 === e11.length) throw new g2("streams");
      if (1 === e11.length) return n10.from(e11[0]);
      let v2 = [...e11];
      if ("function" == typeof e11[0] && (e11[0] = n10.from(e11[0])), "function" == typeof e11[e11.length - 1]) {
        let t12 = e11.length - 1;
        e11[t12] = n10.from(e11[t12]);
      }
      for (let t12 = 0; t12 < e11.length; ++t12) if (!(!i4(e11[t12]) && !l2(e11[t12]))) {
        if (t12 < e11.length - 1 && !(s2(e11[t12]) || f2(e11[t12]) || u2(e11[t12]))) throw new d2(`streams[${t12}]`, v2[t12], "must be readable");
        if (t12 > 0 && !(a2(e11[t12]) || c2(e11[t12]) || u2(e11[t12]))) throw new d2(`streams[${t12}]`, v2[t12], "must be writable");
      }
      let w2 = e11[0], S2 = r10(e11, function(e12) {
        let t12 = m2;
        m2 = null, t12 ? t12(e12) : e12 ? _2.destroy(e12) : A2 || E2 || _2.destroy();
      }), E2 = !!(a2(w2) || c2(w2) || u2(w2)), A2 = !!(s2(S2) || f2(S2) || u2(S2));
      if (_2 = new n10({ writableObjectMode: !!(null != w2 && w2.writableObjectMode), readableObjectMode: !!(null != S2 && S2.readableObjectMode), writable: E2, readable: A2 }), E2) {
        if (i4(w2)) _2._write = function(e12, r11, n11) {
          w2.write(e12, r11) ? n11() : t11 = n11;
        }, _2._final = function(e12) {
          w2.end(), p2 = e12;
        }, w2.on("drain", function() {
          if (t11) {
            let e12 = t11;
            t11 = null, e12();
          }
        });
        else if (l2(w2)) {
          let e12 = (u2(w2) ? w2.writable : w2).getWriter();
          _2._write = function(t12, r11, n11) {
            return __async(this, null, function* () {
              try {
                yield e12.ready, e12.write(t12).catch(() => {
                }), n11();
              } catch (e13) {
                n11(e13);
              }
            });
          }, _2._final = function(t12) {
            return __async(this, null, function* () {
              try {
                yield e12.ready, e12.close().catch(() => {
                }), p2 = t12;
              } catch (e13) {
                t12(e13);
              }
            });
          };
        }
        y2(u2(S2) ? S2.readable : S2, () => {
          if (p2) {
            let e12 = p2;
            p2 = null, e12();
          }
        });
      }
      if (A2) {
        if (i4(S2)) S2.on("readable", function() {
          if (b2) {
            let e12 = b2;
            b2 = null, e12();
          }
        }), S2.on("end", function() {
          _2.push(null);
        }), _2._read = function() {
          for (; ; ) {
            let e12 = S2.read();
            if (null === e12) {
              b2 = _2._read;
              return;
            }
            if (!_2.push(e12)) return;
          }
        };
        else if (l2(S2)) {
          let e12 = (u2(S2) ? S2.readable : S2).getReader();
          _2._read = function() {
            return __async(this, null, function* () {
              for (; ; ) try {
                let { value: t12, done: r11 } = yield e12.read();
                if (!_2.push(t12)) return;
                if (r11) {
                  _2.push(null);
                  return;
                }
              } catch (e13) {
                return;
              }
            });
          };
        }
      }
      return _2._destroy = function(e12, r11) {
        e12 || null === m2 || (e12 = new h2()), b2 = null, t11 = null, p2 = null, null === m2 ? r11(e12) : (m2 = r11, i4(S2) && o10(S2, e12));
      }, _2;
    };
  }), tL = l((e10, t10) => {
    p(), e9(), e0();
    var r10 = globalThis.AbortController || tr().AbortController, { codes: { ERR_INVALID_ARG_VALUE: n10, ERR_INVALID_ARG_TYPE: o10, ERR_MISSING_ARGS: i4, ERR_OUT_OF_RANGE: s2 }, AbortError: a2 } = tt(), { validateAbortSignal: l2, validateInteger: u2, validateObject: c2 } = tm(), f2 = e7().Symbol("kWeak"), h2 = e7().Symbol("kResistStopPropagation"), { finished: d2 } = tv(), g2 = tB(), { addAbortSignalNoValidate: y2 } = tE(), { isWritable: b2, isNodeStream: m2 } = t_(), { deprecate: _2 } = tb(), { ArrayPrototypePush: v2, Boolean: w2, MathFloor: S2, Number: E2, NumberIsNaN: A2, Promise: k2, PromiseReject: I2, PromiseResolve: x2, PromisePrototypeThen: O2, Symbol: P2 } = e7(), T2 = P2("kEmpty"), R2 = P2("kEof");
    function C2(e11, t11) {
      if ("function" != typeof e11) throw new o10("fn", ["Function", "AsyncFunction"], e11);
      null != t11 && c2(t11, "options"), (t11 == null ? void 0 : t11.signal) != null && l2(t11.signal, "options.signal");
      let r11 = 1;
      (t11 == null ? void 0 : t11.concurrency) != null && (r11 = S2(t11.concurrency));
      let n11 = r11 - 1;
      return (t11 == null ? void 0 : t11.highWaterMark) != null && (n11 = S2(t11.highWaterMark)), u2(r11, "options.concurrency", 1), u2(n11, "options.highWaterMark", 0), n11 += r11, (function() {
        return __asyncGenerator(this, null, function* () {
          let o11 = tb().AbortSignalAny([t11 == null ? void 0 : t11.signal].filter(w2)), i5 = this, s3 = [], l3 = { signal: o11 }, u3, c3, f3 = false, p2 = 0;
          function h3() {
            f3 = true, d3();
          }
          function d3() {
            p2 -= 1, g3();
          }
          function g3() {
            c3 && !f3 && p2 < r11 && s3.length < n11 && (c3(), c3 = null);
          }
          (function() {
            return __async(this, null, function* () {
              try {
                try {
                  for (var iter = __forAwait(i5), more, temp, error; more = !(temp = yield iter.next()).done; more = false) {
                    let t12 = temp.value;
                    if (f3) return;
                    if (o11.aborted) throw new a2();
                    try {
                      if ((t12 = e11(t12, l3)) === T2) continue;
                      t12 = x2(t12);
                    } catch (e12) {
                      t12 = I2(e12);
                    }
                    p2 += 1, O2(t12, d3, h3), s3.push(t12), u3 && (u3(), u3 = null), !f3 && (s3.length >= n11 || p2 >= r11) && (yield new k2((e12) => {
                      c3 = e12;
                    }));
                  }
                } catch (temp) {
                  error = [temp];
                } finally {
                  try {
                    more && (temp = iter.return) && (yield temp.call(iter));
                  } finally {
                    if (error)
                      throw error[0];
                  }
                }
                s3.push(R2);
              } catch (t12) {
                let e12 = I2(t12);
                O2(e12, d3, h3), s3.push(e12);
              } finally {
                f3 = true, u3 && (u3(), u3 = null);
              }
            });
          })();
          try {
            for (; ; ) {
              for (; s3.length > 0; ) {
                let e12 = yield new __await(s3[0]);
                if (e12 === R2) return;
                if (o11.aborted) throw new a2();
                e12 !== T2 && (yield e12), s3.shift(), g3();
              }
              yield new __await(new k2((e12) => {
                u3 = e12;
              }));
            }
          } finally {
            f3 = true, c3 && (c3(), c3 = null);
          }
        });
      }).call(this);
    }
    function M2(e11, t11) {
      return __async(this, null, function* () {
        try {
          for (var iter = __forAwait(L2.call(this, e11, t11)), more, temp, error; more = !(temp = yield iter.next()).done; more = false) {
            let r11 = temp.value;
            return true;
          }
        } catch (temp) {
          error = [temp];
        } finally {
          try {
            more && (temp = iter.return) && (yield temp.call(iter));
          } finally {
            if (error)
              throw error[0];
          }
        }
        return false;
      });
    }
    function j2(e11, t11) {
      return __async(this, null, function* () {
        if ("function" != typeof e11) throw new o10("fn", ["Function", "AsyncFunction"], e11);
        return !(yield M2.call(this, (...t12) => __async(this, null, function* () {
          return !(yield e11(...t12));
        }), t11));
      });
    }
    function N2(e11, t11) {
      return __async(this, null, function* () {
        try {
          for (var iter = __forAwait(L2.call(this, e11, t11)), more, temp, error; more = !(temp = yield iter.next()).done; more = false) {
            let r11 = temp.value;
            return r11;
          }
        } catch (temp) {
          error = [temp];
        } finally {
          try {
            more && (temp = iter.return) && (yield temp.call(iter));
          } finally {
            if (error)
              throw error[0];
          }
        }
      });
    }
    function B2(e11, t11) {
      return __async(this, null, function* () {
        if ("function" != typeof e11) throw new o10("fn", ["Function", "AsyncFunction"], e11);
        function r11(t12, r12) {
          return __async(this, null, function* () {
            return yield e11(t12, r12), T2;
          });
        }
        try {
          for (var iter = __forAwait(C2.call(this, r11, t11)), more, temp, error; more = !(temp = yield iter.next()).done; more = false) {
            let e12 = temp.value;
            ;
          }
        } catch (temp) {
          error = [temp];
        } finally {
          try {
            more && (temp = iter.return) && (yield temp.call(iter));
          } finally {
            if (error)
              throw error[0];
          }
        }
      });
    }
    function L2(e11, t11) {
      if ("function" != typeof e11) throw new o10("fn", ["Function", "AsyncFunction"], e11);
      function r11(t12, r12) {
        return __async(this, null, function* () {
          return (yield e11(t12, r12)) ? t12 : T2;
        });
      }
      return C2.call(this, r11, t11);
    }
    var U2 = class extends i4 {
      constructor() {
        super("reduce"), this.message = "Reduce of an empty stream requires an initial value";
      }
    };
    function D2(_0, _1, _22) {
      return __async(this, arguments, function* (e11, t11, n11) {
        var i5, s3;
        if ("function" != typeof e11) throw new o10("reducer", ["Function", "AsyncFunction"], e11);
        null != n11 && c2(n11, "options"), (n11 == null ? void 0 : n11.signal) != null && l2(n11.signal, "options.signal");
        let u3 = arguments.length > 1;
        if (null != n11 && null !== (i5 = n11.signal) && void 0 !== i5 && i5.aborted) {
          let e12 = new a2(void 0, { cause: n11.signal.reason });
          throw this.once("error", () => {
          }), yield d2(this.destroy(e12)), e12;
        }
        let p2 = new r10(), g3 = p2.signal;
        null != n11 && n11.signal && n11.signal.addEventListener("abort", () => p2.abort(), { once: true, [f2]: this, [h2]: true });
        let y3 = false;
        try {
          try {
            for (var iter = __forAwait(this), more, temp, error; more = !(temp = yield iter.next()).done; more = false) {
              let r11 = temp.value;
              if (y3 = true, null != n11 && null !== (s3 = n11.signal) && void 0 !== s3 && s3.aborted) throw new a2();
              u3 ? t11 = yield e11(t11, r11, { signal: g3 }) : (t11 = r11, u3 = true);
            }
          } catch (temp) {
            error = [temp];
          } finally {
            try {
              more && (temp = iter.return) && (yield temp.call(iter));
            } finally {
              if (error)
                throw error[0];
            }
          }
          if (!y3 && !u3) throw new U2();
        } finally {
          p2.abort();
        }
        return t11;
      });
    }
    function F2(e11) {
      return __async(this, null, function* () {
        null != e11 && c2(e11, "options"), (e11 == null ? void 0 : e11.signal) != null && l2(e11.signal, "options.signal");
        let t11 = [];
        try {
          for (var iter = __forAwait(this), more, temp, error; more = !(temp = yield iter.next()).done; more = false) {
            let n11 = temp.value;
            var r11;
            if (null != e11 && null !== (r11 = e11.signal) && void 0 !== r11 && r11.aborted) throw new a2(void 0, { cause: e11.signal.reason });
            v2(t11, n11);
          }
        } catch (temp) {
          error = [temp];
        } finally {
          try {
            more && (temp = iter.return) && (yield temp.call(iter));
          } finally {
            if (error)
              throw error[0];
          }
        }
        return t11;
      });
    }
    function W2(e11) {
      if (A2(e11 = E2(e11))) return 0;
      if (e11 < 0) throw new s2("number", ">= 0", e11);
      return e11;
    }
    t10.exports.streamReturningOperators = { asIndexedPairs: _2(function(e11) {
      return null != e11 && c2(e11, "options"), (e11 == null ? void 0 : e11.signal) != null && l2(e11.signal, "options.signal"), (function() {
        return __asyncGenerator(this, null, function* () {
          let t11 = 0;
          try {
            for (var iter = __forAwait(this), more, temp, error; more = !(temp = yield new __await(iter.next())).done; more = false) {
              let n11 = temp.value;
              var r11;
              if (null != e11 && null !== (r11 = e11.signal) && void 0 !== r11 && r11.aborted) throw new a2({ cause: e11.signal.reason });
              yield [t11++, n11];
            }
          } catch (temp) {
            error = [temp];
          } finally {
            try {
              more && (temp = iter.return) && (yield new __await(temp.call(iter)));
            } finally {
              if (error)
                throw error[0];
            }
          }
        });
      }).call(this);
    }, "readable.asIndexedPairs will be removed in a future version."), drop: function(e11, t11) {
      return null != t11 && c2(t11, "options"), (t11 == null ? void 0 : t11.signal) != null && l2(t11.signal, "options.signal"), e11 = W2(e11), (function() {
        return __asyncGenerator(this, null, function* () {
          var r11, n11;
          if (null != t11 && null !== (r11 = t11.signal) && void 0 !== r11 && r11.aborted) throw new a2();
          try {
            for (var iter = __forAwait(this), more, temp, error; more = !(temp = yield new __await(iter.next())).done; more = false) {
              let r12 = temp.value;
              if (null != t11 && null !== (n11 = t11.signal) && void 0 !== n11 && n11.aborted) throw new a2();
              e11-- <= 0 && (yield r12);
            }
          } catch (temp) {
            error = [temp];
          } finally {
            try {
              more && (temp = iter.return) && (yield new __await(temp.call(iter)));
            } finally {
              if (error)
                throw error[0];
            }
          }
        });
      }).call(this);
    }, filter: L2, flatMap: function(e11, t11) {
      let r11 = C2.call(this, e11, t11);
      return (function() {
        return __asyncGenerator(this, null, function* () {
          try {
            for (var iter = __forAwait(r11), more, temp, error; more = !(temp = yield new __await(iter.next())).done; more = false) {
              let e12 = temp.value;
              yield* __yieldStar(e12);
            }
          } catch (temp) {
            error = [temp];
          } finally {
            try {
              more && (temp = iter.return) && (yield new __await(temp.call(iter)));
            } finally {
              if (error)
                throw error[0];
            }
          }
        });
      }).call(this);
    }, map: C2, take: function(e11, t11) {
      return null != t11 && c2(t11, "options"), (t11 == null ? void 0 : t11.signal) != null && l2(t11.signal, "options.signal"), e11 = W2(e11), (function() {
        return __asyncGenerator(this, null, function* () {
          var r11, n11;
          if (null != t11 && null !== (r11 = t11.signal) && void 0 !== r11 && r11.aborted) throw new a2();
          try {
            for (var iter = __forAwait(this), more, temp, error; more = !(temp = yield new __await(iter.next())).done; more = false) {
              let r12 = temp.value;
              if (null != t11 && null !== (n11 = t11.signal) && void 0 !== n11 && n11.aborted) throw new a2();
              if (e11-- > 0 && (yield r12), e11 <= 0) return;
            }
          } catch (temp) {
            error = [temp];
          } finally {
            try {
              more && (temp = iter.return) && (yield new __await(temp.call(iter)));
            } finally {
              if (error)
                throw error[0];
            }
          }
        });
      }).call(this);
    }, compose: function(e11, t11) {
      if (null != t11 && c2(t11, "options"), (t11 == null ? void 0 : t11.signal) != null && l2(t11.signal, "options.signal"), m2(e11) && !b2(e11)) throw new n10("stream", e11, "must be writable");
      let r11 = g2(this, e11);
      return null != t11 && t11.signal && y2(t11.signal, r11), r11;
    } }, t10.exports.promiseReturningOperators = { every: j2, forEach: B2, reduce: D2, toArray: F2, some: M2, find: N2 };
  }), tU = l((e10, t10) => {
    p(), e9(), e0();
    var { ArrayPrototypePop: r10, Promise: n10 } = e7(), { isIterable: o10, isNodeStream: i4, isWebStream: s2 } = t_(), { pipelineImpl: a2 } = tN(), { finished: l2 } = tv();
    tD(), t10.exports = { finished: l2, pipeline: function(...e11) {
      return new n10((t11, n11) => {
        let l3, u2, c2 = e11[e11.length - 1];
        if (c2 && "object" == typeof c2 && !i4(c2) && !o10(c2) && !s2(c2)) {
          let t12 = r10(e11);
          l3 = t12.signal, u2 = t12.end;
        }
        a2(e11, (e12, r11) => {
          e12 ? n11(e12) : t11(r11);
        }, { signal: l3, end: u2 });
      });
    } };
  }), tD = l((e10, t10) => {
    p(), e9(), e0();
    var { Buffer: r10 } = (e8(), f(e2)), { ObjectDefineProperty: n10, ObjectKeys: o10, ReflectApply: i4 } = e7(), { promisify: { custom: s2 } } = tb(), { streamReturningOperators: a2, promiseReturningOperators: l2 } = tL(), { codes: { ERR_ILLEGAL_CONSTRUCTOR: u2 } } = tt(), c2 = tB(), { setDefaultHighWaterMark: h2, getDefaultHighWaterMark: d2 } = tk(), { pipeline: g2 } = tN(), { destroyer: y2 } = tw(), b2 = tv(), m2 = tU(), _2 = t_(), v2 = t10.exports = tS().Stream;
    for (let e11 of (v2.isDestroyed = _2.isDestroyed, v2.isDisturbed = _2.isDisturbed, v2.isErrored = _2.isErrored, v2.isReadable = _2.isReadable, v2.isWritable = _2.isWritable, v2.Readable = tP(), o10(a2))) {
      let t11 = function(...e12) {
        if (new.target) throw u2();
        return v2.Readable.from(i4(r11, this, e12));
      }, r11 = a2[e11];
      n10(t11, "name", { __proto__: null, value: r11.name }), n10(t11, "length", { __proto__: null, value: r11.length }), n10(v2.Readable.prototype, e11, { __proto__: null, value: t11, enumerable: false, configurable: true, writable: true });
    }
    for (let e11 of o10(l2)) {
      let t11 = function(...e12) {
        if (new.target) throw u2();
        return i4(r11, this, e12);
      }, r11 = l2[e11];
      n10(t11, "name", { __proto__: null, value: r11.name }), n10(t11, "length", { __proto__: null, value: r11.length }), n10(v2.Readable.prototype, e11, { __proto__: null, value: t11, enumerable: false, configurable: true, writable: true });
    }
    v2.Writable = tT(), v2.Duplex = tC(), v2.Transform = tM(), v2.PassThrough = tj(), v2.pipeline = g2;
    var { addAbortSignal: w2 } = tE();
    v2.addAbortSignal = w2, v2.finished = b2, v2.destroy = y2, v2.compose = c2, v2.setDefaultHighWaterMark = h2, v2.getDefaultHighWaterMark = d2, n10(v2, "promises", { __proto__: null, configurable: true, enumerable: true, get: () => m2 }), n10(g2, s2, { __proto__: null, enumerable: true, get: () => m2.pipeline }), n10(b2, s2, { __proto__: null, enumerable: true, get: () => m2.finished }), v2.Stream = v2, v2._isUint8Array = function(e11) {
      return e11 instanceof Uint8Array;
    }, v2._uint8ArrayToBuffer = function(e11) {
      return r10.from(e11.buffer, e11.byteOffset, e11.byteLength);
    };
  }), tF = l((e10, t10) => {
    p(), e9(), e0();
    var r10 = tD(), n10 = tU(), o10 = r10.Readable.destroy;
    t10.exports = r10.Readable, t10.exports._uint8ArrayToBuffer = r10._uint8ArrayToBuffer, t10.exports._isUint8Array = r10._isUint8Array, t10.exports.isDisturbed = r10.isDisturbed, t10.exports.isErrored = r10.isErrored, t10.exports.isReadable = r10.isReadable, t10.exports.Readable = r10.Readable, t10.exports.Writable = r10.Writable, t10.exports.Duplex = r10.Duplex, t10.exports.Transform = r10.Transform, t10.exports.PassThrough = r10.PassThrough, t10.exports.addAbortSignal = r10.addAbortSignal, t10.exports.finished = r10.finished, t10.exports.destroy = r10.destroy, t10.exports.destroy = o10, t10.exports.pipeline = r10.pipeline, t10.exports.compose = r10.compose, Object.defineProperty(r10, "promises", { configurable: true, enumerable: true, get: () => n10 }), t10.exports.Stream = r10.Stream, t10.exports.default = t10.exports;
  }), tW = l((e10, t10) => {
    p(), e9(), e0(), "function" == typeof Object.create ? t10.exports = function(e11, t11) {
      t11 && (e11.super_ = t11, e11.prototype = Object.create(t11.prototype, { constructor: { value: e11, enumerable: false, writable: true, configurable: true } }));
    } : t10.exports = function(e11, t11) {
      if (t11) {
        e11.super_ = t11;
        var r10 = function() {
        };
        r10.prototype = t11.prototype, e11.prototype = new r10(), e11.prototype.constructor = e11;
      }
    };
  }), t$ = l((e10, t10) => {
    p(), e9(), e0();
    var { Buffer: r10 } = (e8(), f(e2)), n10 = /* @__PURE__ */ Symbol.for("BufferList");
    function o10(e11) {
      if (!(this instanceof o10)) return new o10(e11);
      o10._init.call(this, e11);
    }
    o10._init = function(e11) {
      Object.defineProperty(this, n10, { value: true }), this._bufs = [], this.length = 0, e11 && this.append(e11);
    }, o10.prototype._new = function(e11) {
      return new o10(e11);
    }, o10.prototype._offset = function(e11) {
      if (0 === e11) return [0, 0];
      let t11 = 0;
      for (let r11 = 0; r11 < this._bufs.length; r11++) {
        let n11 = t11 + this._bufs[r11].length;
        if (e11 < n11 || r11 === this._bufs.length - 1) return [r11, e11 - t11];
        t11 = n11;
      }
    }, o10.prototype._reverseOffset = function(e11) {
      let t11 = e11[0], r11 = e11[1];
      for (let e12 = 0; e12 < t11; e12++) r11 += this._bufs[e12].length;
      return r11;
    }, o10.prototype.getBuffers = function() {
      return this._bufs;
    }, o10.prototype.get = function(e11) {
      if (e11 > this.length || e11 < 0) return;
      let t11 = this._offset(e11);
      return this._bufs[t11[0]][t11[1]];
    }, o10.prototype.slice = function(e11, t11) {
      return "number" == typeof e11 && e11 < 0 && (e11 += this.length), "number" == typeof t11 && t11 < 0 && (t11 += this.length), this.copy(null, 0, e11, t11);
    }, o10.prototype.copy = function(e11, t11, n11, o11) {
      if (("number" != typeof n11 || n11 < 0) && (n11 = 0), ("number" != typeof o11 || o11 > this.length) && (o11 = this.length), n11 >= this.length || o11 <= 0) return e11 || r10.alloc(0);
      let i4 = !!e11, s2 = this._offset(n11), a2 = o11 - n11, l2 = a2, u2 = i4 && t11 || 0, c2 = s2[1];
      if (0 === n11 && o11 === this.length) {
        if (!i4) return 1 === this._bufs.length ? this._bufs[0] : r10.concat(this._bufs, this.length);
        for (let t12 = 0; t12 < this._bufs.length; t12++) this._bufs[t12].copy(e11, u2), u2 += this._bufs[t12].length;
        return e11;
      }
      if (l2 <= this._bufs[s2[0]].length - c2) return i4 ? this._bufs[s2[0]].copy(e11, t11, c2, c2 + l2) : this._bufs[s2[0]].slice(c2, c2 + l2);
      i4 || (e11 = r10.allocUnsafe(a2));
      for (let t12 = s2[0]; t12 < this._bufs.length; t12++) {
        let r11 = this._bufs[t12].length - c2;
        if (l2 > r11) this._bufs[t12].copy(e11, u2, c2), u2 += r11;
        else {
          this._bufs[t12].copy(e11, u2, c2, c2 + l2), u2 += r11;
          break;
        }
        l2 -= r11, c2 && (c2 = 0);
      }
      return e11.length > u2 ? e11.slice(0, u2) : e11;
    }, o10.prototype.shallowSlice = function(e11, t11) {
      if (e11 = e11 || 0, t11 = "number" != typeof t11 ? this.length : t11, e11 < 0 && (e11 += this.length), t11 < 0 && (t11 += this.length), e11 === t11) return this._new();
      let r11 = this._offset(e11), n11 = this._offset(t11), o11 = this._bufs.slice(r11[0], n11[0] + 1);
      return 0 === n11[1] ? o11.pop() : o11[o11.length - 1] = o11[o11.length - 1].slice(0, n11[1]), 0 !== r11[1] && (o11[0] = o11[0].slice(r11[1])), this._new(o11);
    }, o10.prototype.toString = function(e11, t11, r11) {
      return this.slice(t11, r11).toString(e11);
    }, o10.prototype.consume = function(e11) {
      if (Number.isNaN(e11 = Math.trunc(e11)) || e11 <= 0) return this;
      for (; this._bufs.length; ) if (e11 >= this._bufs[0].length) e11 -= this._bufs[0].length, this.length -= this._bufs[0].length, this._bufs.shift();
      else {
        this._bufs[0] = this._bufs[0].slice(e11), this.length -= e11;
        break;
      }
      return this;
    }, o10.prototype.duplicate = function() {
      let e11 = this._new();
      for (let t11 = 0; t11 < this._bufs.length; t11++) e11.append(this._bufs[t11]);
      return e11;
    }, o10.prototype.append = function(e11) {
      return this._attach(e11, o10.prototype._appendBuffer);
    }, o10.prototype.prepend = function(e11) {
      return this._attach(e11, o10.prototype._prependBuffer, true);
    }, o10.prototype._attach = function(e11, t11, n11) {
      if (null == e11) return this;
      if (e11.buffer) t11.call(this, r10.from(e11.buffer, e11.byteOffset, e11.byteLength));
      else if (Array.isArray(e11)) {
        let [r11, o11] = n11 ? [e11.length - 1, -1] : [0, 1];
        for (let i4 = r11; i4 >= 0 && i4 < e11.length; i4 += o11) this._attach(e11[i4], t11, n11);
      } else if (this._isBufferList(e11)) {
        let [r11, o11] = n11 ? [e11._bufs.length - 1, -1] : [0, 1];
        for (let i4 = r11; i4 >= 0 && i4 < e11._bufs.length; i4 += o11) this._attach(e11._bufs[i4], t11, n11);
      } else "number" == typeof e11 && (e11 = e11.toString()), t11.call(this, r10.from(e11));
      return this;
    }, o10.prototype._appendBuffer = function(e11) {
      this._bufs.push(e11), this.length += e11.length;
    }, o10.prototype._prependBuffer = function(e11) {
      this._bufs.unshift(e11), this.length += e11.length;
    }, o10.prototype.indexOf = function(e11, t11, n11) {
      if (void 0 === n11 && "string" == typeof t11 && (n11 = t11, t11 = void 0), "function" == typeof e11 || Array.isArray(e11)) throw TypeError('The "value" argument must be one of type string, Buffer, BufferList, or Uint8Array.');
      if ("number" == typeof e11 ? e11 = r10.from([e11]) : "string" == typeof e11 ? e11 = r10.from(e11, n11) : this._isBufferList(e11) ? e11 = e11.slice() : Array.isArray(e11.buffer) ? e11 = r10.from(e11.buffer, e11.byteOffset, e11.byteLength) : r10.isBuffer(e11) || (e11 = r10.from(e11)), isNaN(t11 = Number(t11 || 0)) && (t11 = 0), t11 < 0 && (t11 = this.length + t11), t11 < 0 && (t11 = 0), 0 === e11.length) return t11 > this.length ? this.length : t11;
      let o11 = this._offset(t11), i4 = o11[0], s2 = o11[1];
      for (; i4 < this._bufs.length; i4++) {
        let t12 = this._bufs[i4];
        for (; s2 < t12.length; ) if (t12.length - s2 >= e11.length) {
          let r11 = t12.indexOf(e11, s2);
          if (-1 !== r11) return this._reverseOffset([i4, r11]);
          s2 = t12.length - e11.length + 1;
        } else {
          let t13 = this._reverseOffset([i4, s2]);
          if (this._match(t13, e11)) return t13;
          s2++;
        }
        s2 = 0;
      }
      return -1;
    }, o10.prototype._match = function(e11, t11) {
      if (this.length - e11 < t11.length) return false;
      for (let r11 = 0; r11 < t11.length; r11++) if (this.get(e11 + r11) !== t11[r11]) return false;
      return true;
    }, (function() {
      let e11 = { readDoubleBE: 8, readDoubleLE: 8, readFloatBE: 4, readFloatLE: 4, readBigInt64BE: 8, readBigInt64LE: 8, readBigUInt64BE: 8, readBigUInt64LE: 8, readInt32BE: 4, readInt32LE: 4, readUInt32BE: 4, readUInt32LE: 4, readInt16BE: 2, readInt16LE: 2, readUInt16BE: 2, readUInt16LE: 2, readInt8: 1, readUInt8: 1, readIntBE: null, readIntLE: null, readUIntBE: null, readUIntLE: null };
      for (let t11 in e11) !(function(t12) {
        null === e11[t12] ? o10.prototype[t12] = function(e12, r11) {
          return this.slice(e12, e12 + r11)[t12](0, r11);
        } : o10.prototype[t12] = function(r11 = 0) {
          return this.slice(r11, r11 + e11[t12])[t12](0);
        };
      })(t11);
    })(), o10.prototype._isBufferList = function(e11) {
      return e11 instanceof o10 || o10.isBufferList(e11);
    }, o10.isBufferList = function(e11) {
      return null != e11 && e11[n10];
    }, t10.exports = o10;
  }), tq = l((e10, t10) => {
    p(), e9(), e0();
    var r10 = tF().Duplex, n10 = tW(), o10 = t$();
    function i4(e11) {
      if (!(this instanceof i4)) return new i4(e11);
      if ("function" == typeof e11) {
        this._callback = e11;
        let t11 = (function(e12) {
          this._callback && (this._callback(e12), this._callback = null);
        }).bind(this);
        this.on("pipe", function(e12) {
          e12.on("error", t11);
        }), this.on("unpipe", function(e12) {
          e12.removeListener("error", t11);
        }), e11 = null;
      }
      o10._init.call(this, e11), r10.call(this);
    }
    n10(i4, r10), Object.assign(i4.prototype, o10.prototype), i4.prototype._new = function(e11) {
      return new i4(e11);
    }, i4.prototype._write = function(e11, t11, r11) {
      this._appendBuffer(e11), "function" == typeof r11 && r11();
    }, i4.prototype._read = function(e11) {
      if (!this.length) return this.push(null);
      e11 = Math.min(e11, this.length), this.push(this.slice(0, e11)), this.consume(e11);
    }, i4.prototype.end = function(e11) {
      r10.prototype.end.call(this, e11), this._callback && (this._callback(null, this.slice()), this._callback = null);
    }, i4.prototype._destroy = function(e11, t11) {
      this._bufs.length = 0, this.length = 0, t11(e11);
    }, i4.prototype._isBufferList = function(e11) {
      return e11 instanceof i4 || e11 instanceof o10 || i4.isBufferList(e11);
    }, i4.isBufferList = o10.isBufferList, t10.exports = i4, t10.exports.BufferListStream = i4, t10.exports.BufferList = o10;
  }), tV = l((e10, t10) => {
    p(), e9(), e0(), t10.exports = class {
      constructor() {
        this.cmd = null, this.retain = false, this.qos = 0, this.dup = false, this.length = -1, this.topic = null, this.payload = null;
      }
    };
  }), tH = l((e10, t10) => {
    p(), e9(), e0();
    var r10 = t10.exports, { Buffer: n10 } = (e8(), f(e2));
    for (let e11 in r10.types = { 0: "reserved", 1: "connect", 2: "connack", 3: "publish", 4: "puback", 5: "pubrec", 6: "pubrel", 7: "pubcomp", 8: "subscribe", 9: "suback", 10: "unsubscribe", 11: "unsuback", 12: "pingreq", 13: "pingresp", 14: "disconnect", 15: "auth" }, r10.requiredHeaderFlags = { 1: 0, 2: 0, 4: 0, 5: 0, 6: 2, 7: 0, 8: 2, 9: 0, 10: 2, 11: 0, 12: 0, 13: 0, 14: 0, 15: 0 }, r10.requiredHeaderFlagsErrors = {}, r10.requiredHeaderFlags) {
      let t11 = r10.requiredHeaderFlags[e11];
      r10.requiredHeaderFlagsErrors[e11] = "Invalid header flag bits, must be 0x" + t11.toString(16) + " for " + r10.types[e11] + " packet";
    }
    for (let e11 in r10.codes = {}, r10.types) {
      let t11 = r10.types[e11];
      r10.codes[t11] = e11;
    }
    for (let e11 in r10.CMD_SHIFT = 4, r10.CMD_MASK = 240, r10.DUP_MASK = 8, r10.QOS_MASK = 3, r10.QOS_SHIFT = 1, r10.RETAIN_MASK = 1, r10.VARBYTEINT_MASK = 127, r10.VARBYTEINT_FIN_MASK = 128, r10.VARBYTEINT_MAX = 268435455, r10.SESSIONPRESENT_MASK = 1, r10.SESSIONPRESENT_HEADER = n10.from([r10.SESSIONPRESENT_MASK]), r10.CONNACK_HEADER = n10.from([r10.codes.connack << r10.CMD_SHIFT]), r10.USERNAME_MASK = 128, r10.PASSWORD_MASK = 64, r10.WILL_RETAIN_MASK = 32, r10.WILL_QOS_MASK = 24, r10.WILL_QOS_SHIFT = 3, r10.WILL_FLAG_MASK = 4, r10.CLEAN_SESSION_MASK = 2, r10.CONNECT_HEADER = n10.from([r10.codes.connect << r10.CMD_SHIFT]), r10.properties = { sessionExpiryInterval: 17, willDelayInterval: 24, receiveMaximum: 33, maximumPacketSize: 39, topicAliasMaximum: 34, requestResponseInformation: 25, requestProblemInformation: 23, userProperties: 38, authenticationMethod: 21, authenticationData: 22, payloadFormatIndicator: 1, messageExpiryInterval: 2, contentType: 3, responseTopic: 8, correlationData: 9, maximumQoS: 36, retainAvailable: 37, assignedClientIdentifier: 18, reasonString: 31, wildcardSubscriptionAvailable: 40, subscriptionIdentifiersAvailable: 41, sharedSubscriptionAvailable: 42, serverKeepAlive: 19, responseInformation: 26, serverReference: 28, topicAlias: 35, subscriptionIdentifier: 11 }, r10.propertiesCodes = {}, r10.properties) {
      let t11 = r10.properties[e11];
      r10.propertiesCodes[t11] = e11;
    }
    function o10(e11) {
      return [0, 1, 2].map((t11) => [0, 1].map((o11) => [0, 1].map((i4) => {
        let s2 = n10.alloc(1);
        return s2.writeUInt8(r10.codes[e11] << r10.CMD_SHIFT | (o11 ? r10.DUP_MASK : 0) | t11 << r10.QOS_SHIFT | i4, 0, true), s2;
      })));
    }
    r10.propertiesTypes = { sessionExpiryInterval: "int32", willDelayInterval: "int32", receiveMaximum: "int16", maximumPacketSize: "int32", topicAliasMaximum: "int16", requestResponseInformation: "byte", requestProblemInformation: "byte", userProperties: "pair", authenticationMethod: "string", authenticationData: "binary", payloadFormatIndicator: "byte", messageExpiryInterval: "int32", contentType: "string", responseTopic: "string", correlationData: "binary", maximumQoS: "int8", retainAvailable: "byte", assignedClientIdentifier: "string", reasonString: "string", wildcardSubscriptionAvailable: "byte", subscriptionIdentifiersAvailable: "byte", sharedSubscriptionAvailable: "byte", serverKeepAlive: "int16", responseInformation: "string", serverReference: "string", topicAlias: "int16", subscriptionIdentifier: "var" }, r10.PUBLISH_HEADER = o10("publish"), r10.SUBSCRIBE_HEADER = o10("subscribe"), r10.SUBSCRIBE_OPTIONS_QOS_MASK = 3, r10.SUBSCRIBE_OPTIONS_NL_MASK = 1, r10.SUBSCRIBE_OPTIONS_NL_SHIFT = 2, r10.SUBSCRIBE_OPTIONS_RAP_MASK = 1, r10.SUBSCRIBE_OPTIONS_RAP_SHIFT = 3, r10.SUBSCRIBE_OPTIONS_RH_MASK = 3, r10.SUBSCRIBE_OPTIONS_RH_SHIFT = 4, r10.SUBSCRIBE_OPTIONS_RH = [0, 16, 32], r10.SUBSCRIBE_OPTIONS_NL = 4, r10.SUBSCRIBE_OPTIONS_RAP = 8, r10.SUBSCRIBE_OPTIONS_QOS = [0, 1, 2], r10.UNSUBSCRIBE_HEADER = o10("unsubscribe"), r10.ACKS = { unsuback: o10("unsuback"), puback: o10("puback"), pubcomp: o10("pubcomp"), pubrel: o10("pubrel"), pubrec: o10("pubrec") }, r10.SUBACK_HEADER = n10.from([r10.codes.suback << r10.CMD_SHIFT]), r10.VERSION3 = n10.from([3]), r10.VERSION4 = n10.from([4]), r10.VERSION5 = n10.from([5]), r10.VERSION131 = n10.from([131]), r10.VERSION132 = n10.from([132]), r10.QOS = [0, 1, 2].map((e11) => n10.from([e11])), r10.EMPTY = { pingreq: n10.from([r10.codes.pingreq << 4, 0]), pingresp: n10.from([r10.codes.pingresp << 4, 0]), disconnect: n10.from([r10.codes.disconnect << 4, 0]) }, r10.MQTT5_PUBACK_PUBREC_CODES = { 0: "Success", 16: "No matching subscribers", 128: "Unspecified error", 131: "Implementation specific error", 135: "Not authorized", 144: "Topic Name invalid", 145: "Packet identifier in use", 151: "Quota exceeded", 153: "Payload format invalid" }, r10.MQTT5_PUBREL_PUBCOMP_CODES = { 0: "Success", 146: "Packet Identifier not found" }, r10.MQTT5_SUBACK_CODES = { 0: "Granted QoS 0", 1: "Granted QoS 1", 2: "Granted QoS 2", 128: "Unspecified error", 131: "Implementation specific error", 135: "Not authorized", 143: "Topic Filter invalid", 145: "Packet Identifier in use", 151: "Quota exceeded", 158: "Shared Subscriptions not supported", 161: "Subscription Identifiers not supported", 162: "Wildcard Subscriptions not supported" }, r10.MQTT5_UNSUBACK_CODES = { 0: "Success", 17: "No subscription existed", 128: "Unspecified error", 131: "Implementation specific error", 135: "Not authorized", 143: "Topic Filter invalid", 145: "Packet Identifier in use" }, r10.MQTT5_DISCONNECT_CODES = { 0: "Normal disconnection", 4: "Disconnect with Will Message", 128: "Unspecified error", 129: "Malformed Packet", 130: "Protocol Error", 131: "Implementation specific error", 135: "Not authorized", 137: "Server busy", 139: "Server shutting down", 141: "Keep Alive timeout", 142: "Session taken over", 143: "Topic Filter invalid", 144: "Topic Name invalid", 147: "Receive Maximum exceeded", 148: "Topic Alias invalid", 149: "Packet too large", 150: "Message rate too high", 151: "Quota exceeded", 152: "Administrative action", 153: "Payload format invalid", 154: "Retain not supported", 155: "QoS not supported", 156: "Use another server", 157: "Server moved", 158: "Shared Subscriptions not supported", 159: "Connection rate exceeded", 160: "Maximum connect time", 161: "Subscription Identifiers not supported", 162: "Wildcard Subscriptions not supported" }, r10.MQTT5_AUTH_CODES = { 0: "Success", 24: "Continue authentication", 25: "Re-authenticate" };
  }), tz = l((e10, t10) => {
    function r10(e11, t11, r11, n10) {
      return Math.round(e11 / r11) + " " + n10 + (t11 >= 1.5 * r11 ? "s" : "");
    }
    p(), e9(), e0(), t10.exports = function(e11, t11) {
      t11 = t11 || {};
      var n10, o10, i4 = typeof e11;
      if ("string" === i4 && e11.length > 0) return (function(e12) {
        if (!((e12 = String(e12)).length > 100)) {
          var t12 = /^(-?(?:\d+)?\.?\d+) *(milliseconds?|msecs?|ms|seconds?|secs?|s|minutes?|mins?|m|hours?|hrs?|h|days?|d|weeks?|w|years?|yrs?|y)?$/i.exec(e12);
          if (t12) {
            var r11 = parseFloat(t12[1]);
            switch ((t12[2] || "ms").toLowerCase()) {
              case "years":
              case "year":
              case "yrs":
              case "yr":
              case "y":
                return 315576e5 * r11;
              case "weeks":
              case "week":
              case "w":
                return 6048e5 * r11;
              case "days":
              case "day":
              case "d":
                return 864e5 * r11;
              case "hours":
              case "hour":
              case "hrs":
              case "hr":
              case "h":
                return 36e5 * r11;
              case "minutes":
              case "minute":
              case "mins":
              case "min":
              case "m":
                return 6e4 * r11;
              case "seconds":
              case "second":
              case "secs":
              case "sec":
              case "s":
                return 1e3 * r11;
              case "milliseconds":
              case "millisecond":
              case "msecs":
              case "msec":
              case "ms":
                return r11;
              default:
                return;
            }
          }
        }
      })(e11);
      if ("number" === i4 && isFinite(e11)) return t11.long ? (n10 = Math.abs(e11)) >= 864e5 ? r10(e11, n10, 864e5, "day") : n10 >= 36e5 ? r10(e11, n10, 36e5, "hour") : n10 >= 6e4 ? r10(e11, n10, 6e4, "minute") : n10 >= 1e3 ? r10(e11, n10, 1e3, "second") : e11 + " ms" : (o10 = Math.abs(e11)) >= 864e5 ? Math.round(e11 / 864e5) + "d" : o10 >= 36e5 ? Math.round(e11 / 36e5) + "h" : o10 >= 6e4 ? Math.round(e11 / 6e4) + "m" : o10 >= 1e3 ? Math.round(e11 / 1e3) + "s" : e11 + "ms";
      throw Error("val is not a non-empty string or a valid number. val=" + JSON.stringify(e11));
    };
  }), tQ = l((e10, t10) => {
    p(), e9(), e0(), t10.exports = function(e11) {
      function t11(e12) {
        let n11, o10 = null, i4, s2;
        function a2(...e13) {
          if (!a2.enabled) return;
          let r11 = Number(/* @__PURE__ */ new Date()), o11 = r11 - (n11 || r11);
          a2.diff = o11, a2.prev = n11, a2.curr = r11, n11 = r11, e13[0] = t11.coerce(e13[0]), "string" != typeof e13[0] && e13.unshift("%O");
          let i5 = 0;
          e13[0] = e13[0].replace(/%([a-zA-Z%])/g, (r12, n12) => {
            if ("%%" === r12) return "%";
            i5++;
            let o12 = t11.formatters[n12];
            if ("function" == typeof o12) {
              let t12 = e13[i5];
              r12 = o12.call(a2, t12), e13.splice(i5, 1), i5--;
            }
            return r12;
          }), t11.formatArgs.call(a2, e13), (a2.log || t11.log).apply(a2, e13);
        }
        return a2.namespace = e12, a2.useColors = t11.useColors(), a2.color = t11.selectColor(e12), a2.extend = r10, a2.destroy = t11.destroy, Object.defineProperty(a2, "enabled", { enumerable: true, configurable: false, get: () => null !== o10 ? o10 : (i4 !== t11.namespaces && (i4 = t11.namespaces, s2 = t11.enabled(e12)), s2), set: (e13) => {
          o10 = e13;
        } }), "function" == typeof t11.init && t11.init(a2), a2;
      }
      function r10(e12, r11) {
        let n11 = t11(this.namespace + (typeof r11 > "u" ? ":" : r11) + e12);
        return n11.log = this.log, n11;
      }
      function n10(e12, t12) {
        let r11 = 0, n11 = 0, o10 = -1, i4 = 0;
        for (; r11 < e12.length; ) if (n11 < t12.length && (t12[n11] === e12[r11] || "*" === t12[n11])) "*" === t12[n11] ? (o10 = n11, i4 = r11) : r11++, n11++;
        else {
          if (-1 === o10) return false;
          n11 = o10 + 1, r11 = ++i4;
        }
        for (; n11 < t12.length && "*" === t12[n11]; ) n11++;
        return n11 === t12.length;
      }
      return t11.debug = t11, t11.default = t11, t11.coerce = function(e12) {
        return e12 instanceof Error ? e12.stack || e12.message : e12;
      }, t11.disable = function() {
        let e12 = [...t11.names, ...t11.skips.map((e13) => "-" + e13)].join(",");
        return t11.enable(""), e12;
      }, t11.enable = function(e12) {
        for (let r11 of (t11.save(e12), t11.namespaces = e12, t11.names = [], t11.skips = [], ("string" == typeof e12 ? e12 : "").trim().replace(/\s+/g, ",").split(",").filter(Boolean))) "-" === r11[0] ? t11.skips.push(r11.slice(1)) : t11.names.push(r11);
      }, t11.enabled = function(e12) {
        for (let r11 of t11.skips) if (n10(e12, r11)) return false;
        for (let r11 of t11.names) if (n10(e12, r11)) return true;
        return false;
      }, t11.humanize = tz(), t11.destroy = function() {
        console.warn("Instance method `debug.destroy()` is deprecated and no longer does anything. It will be removed in the next major version of `debug`.");
      }, Object.keys(e11).forEach((r11) => {
        t11[r11] = e11[r11];
      }), t11.names = [], t11.skips = [], t11.formatters = {}, t11.selectColor = function(e12) {
        let r11 = 0;
        for (let t12 = 0; t12 < e12.length; t12++) r11 = (r11 << 5) - r11 + e12.charCodeAt(t12) | 0;
        return t11.colors[Math.abs(r11) % t11.colors.length];
      }, t11.enable(t11.load()), t11;
    };
  }), tG = l((e10, t10) => {
    let r10;
    p(), e9(), e0(), e10.formatArgs = function(e11) {
      if (e11[0] = (this.useColors ? "%c" : "") + this.namespace + (this.useColors ? " %c" : " ") + e11[0] + (this.useColors ? "%c " : " ") + "+" + t10.exports.humanize(this.diff), !this.useColors) return;
      let r11 = "color: " + this.color;
      e11.splice(1, 0, r11, "color: inherit");
      let n11 = 0, o10 = 0;
      e11[0].replace(/%[a-zA-Z%]/g, (e12) => {
        "%%" !== e12 && (n11++, "%c" === e12 && (o10 = n11));
      }), e11.splice(o10, 0, r11);
    }, e10.save = function(t11) {
      try {
        t11 ? e10.storage.setItem("debug", t11) : e10.storage.removeItem("debug");
      } catch (e11) {
      }
    }, e10.load = function() {
      let t11;
      try {
        t11 = e10.storage.getItem("debug") || e10.storage.getItem("DEBUG");
      } catch (e11) {
      }
      return !t11 && "u" > typeof eq && "env" in eq && (t11 = eq.env.DEBUG), t11;
    }, e10.useColors = function() {
      let e11;
      return "u" > typeof window && !!window.process && ("renderer" === window.process.type || !!window.process.__nwjs) || !("u" > typeof navigator && navigator.userAgent && navigator.userAgent.toLowerCase().match(/(edge|trident)\/(\d+)/)) && ("u" > typeof document && document.documentElement && document.documentElement.style && document.documentElement.style.WebkitAppearance || "u" > typeof window && window.console && (window.console.firebug || window.console.exception && window.console.table) || "u" > typeof navigator && navigator.userAgent && (e11 = navigator.userAgent.toLowerCase().match(/firefox\/(\d+)/)) && parseInt(e11[1], 10) >= 31 || "u" > typeof navigator && navigator.userAgent && navigator.userAgent.toLowerCase().match(/applewebkit\/(\d+)/));
    }, e10.storage = (function() {
      try {
        return localStorage;
      } catch (e11) {
      }
    })(), e10.destroy = (r10 = false, () => {
      r10 || (r10 = true, console.warn("Instance method `debug.destroy()` is deprecated and no longer does anything. It will be removed in the next major version of `debug`."));
    }), e10.colors = ["#0000CC", "#0000FF", "#0033CC", "#0033FF", "#0066CC", "#0066FF", "#0099CC", "#0099FF", "#00CC00", "#00CC33", "#00CC66", "#00CC99", "#00CCCC", "#00CCFF", "#3300CC", "#3300FF", "#3333CC", "#3333FF", "#3366CC", "#3366FF", "#3399CC", "#3399FF", "#33CC00", "#33CC33", "#33CC66", "#33CC99", "#33CCCC", "#33CCFF", "#6600CC", "#6600FF", "#6633CC", "#6633FF", "#66CC00", "#66CC33", "#9900CC", "#9900FF", "#9933CC", "#9933FF", "#99CC00", "#99CC33", "#CC0000", "#CC0033", "#CC0066", "#CC0099", "#CC00CC", "#CC00FF", "#CC3300", "#CC3333", "#CC3366", "#CC3399", "#CC33CC", "#CC33FF", "#CC6600", "#CC6633", "#CC9900", "#CC9933", "#CCCC00", "#CCCC33", "#FF0000", "#FF0033", "#FF0066", "#FF0099", "#FF00CC", "#FF00FF", "#FF3300", "#FF3333", "#FF3366", "#FF3399", "#FF33CC", "#FF33FF", "#FF6600", "#FF6633", "#FF9900", "#FF9933", "#FFCC00", "#FFCC33"], e10.log = console.debug || console.log || (() => {
    }), t10.exports = tQ()(e10);
    var { formatters: n10 } = t10.exports;
    n10.j = function(e11) {
      try {
        return JSON.stringify(e11);
      } catch (e12) {
        return "[UnexpectedJSONParseError]: " + e12.message;
      }
    };
  }), tK = l((e10, t10) => {
    p(), e9(), e0();
    var r10 = tq(), { EventEmitter: n10 } = (ty(), f(tn)), o10 = tV(), i4 = tH(), s2 = tG()("mqtt-packet:parser"), a2 = class e11 extends n10 {
      constructor() {
        super(), this.parser = this.constructor.parser;
      }
      static parser(t11) {
        return this instanceof e11 ? (this.settings = t11 || {}, this._states = ["_parseHeader", "_parseLength", "_parsePayload", "_newPacket"], this._resetState(), this) : new e11().parser(t11);
      }
      _resetState() {
        s2("_resetState: resetting packet, error, _list, and _stateCounter"), this.packet = new o10(), this.error = null, this._list = r10(), this._stateCounter = 0;
      }
      parse(e12) {
        for (this.error && this._resetState(), this._list.append(e12), s2("parse: current state: %s", this._states[this._stateCounter]); (-1 !== this.packet.length || this._list.length > 0) && this[this._states[this._stateCounter]]() && !this.error; ) this._stateCounter++, s2("parse: state complete. _stateCounter is now: %d", this._stateCounter), s2("parse: packet.length: %d, buffer list length: %d", this.packet.length, this._list.length), this._stateCounter >= this._states.length && (this._stateCounter = 0);
        return s2("parse: exited while loop. packet: %d, buffer list length: %d", this.packet.length, this._list.length), this._list.length;
      }
      _parseHeader() {
        let e12 = this._list.readUInt8(0), t11 = e12 >> i4.CMD_SHIFT;
        this.packet.cmd = i4.types[t11];
        let r11 = i4.requiredHeaderFlags[t11];
        return null != r11 && (15 & e12) !== r11 ? this._emitError(Error(i4.requiredHeaderFlagsErrors[t11])) : (this.packet.retain = (e12 & i4.RETAIN_MASK) != 0, this.packet.qos = e12 >> i4.QOS_SHIFT & i4.QOS_MASK, this.packet.qos > 2 ? this._emitError(Error("Packet must not have both QoS bits set to 1")) : (this.packet.dup = (e12 & i4.DUP_MASK) != 0, s2("_parseHeader: packet: %o", this.packet), this._list.consume(1), true));
      }
      _parseLength() {
        let e12 = this._parseVarByteNum(true);
        return e12 && (this.packet.length = e12.value, this._list.consume(e12.bytes)), s2("_parseLength %d", e12.value), !!e12;
      }
      _parsePayload() {
        s2("_parsePayload: payload %O", this._list);
        let e12 = false;
        if (0 === this.packet.length || this._list.length >= this.packet.length) {
          switch (this._pos = 0, this.packet.cmd) {
            case "connect":
              this._parseConnect();
              break;
            case "connack":
              this._parseConnack();
              break;
            case "publish":
              this._parsePublish();
              break;
            case "puback":
            case "pubrec":
            case "pubrel":
            case "pubcomp":
              this._parseConfirmation();
              break;
            case "subscribe":
              this._parseSubscribe();
              break;
            case "suback":
              this._parseSuback();
              break;
            case "unsubscribe":
              this._parseUnsubscribe();
              break;
            case "unsuback":
              this._parseUnsuback();
              break;
            case "pingreq":
            case "pingresp":
              break;
            case "disconnect":
              this._parseDisconnect();
              break;
            case "auth":
              this._parseAuth();
              break;
            default:
              this._emitError(Error("Not supported"));
          }
          e12 = true;
        }
        return s2("_parsePayload complete result: %s", e12), e12;
      }
      _parseConnect() {
        s2("_parseConnect");
        let e12, t11, r11, n11, o11 = {}, a3 = this.packet, l2 = this._parseString();
        if (null === l2) return this._emitError(Error("Cannot parse protocolId"));
        if ("MQTT" !== l2 && "MQIsdp" !== l2) return this._emitError(Error("Invalid protocolId"));
        if (a3.protocolId = l2, this._pos >= this._list.length) return this._emitError(Error("Packet too short"));
        if (a3.protocolVersion = this._list.readUInt8(this._pos), a3.protocolVersion >= 128 && (a3.bridgeMode = true, a3.protocolVersion = a3.protocolVersion - 128), 3 !== a3.protocolVersion && 4 !== a3.protocolVersion && 5 !== a3.protocolVersion) return this._emitError(Error("Invalid protocol version"));
        if (this._pos++, this._pos >= this._list.length) return this._emitError(Error("Packet too short"));
        if (1 & this._list.readUInt8(this._pos)) return this._emitError(Error("Connect flag bit 0 must be 0, but got 1"));
        o11.username = this._list.readUInt8(this._pos) & i4.USERNAME_MASK, o11.password = this._list.readUInt8(this._pos) & i4.PASSWORD_MASK, o11.will = this._list.readUInt8(this._pos) & i4.WILL_FLAG_MASK;
        let u2 = !!(this._list.readUInt8(this._pos) & i4.WILL_RETAIN_MASK), c2 = (this._list.readUInt8(this._pos) & i4.WILL_QOS_MASK) >> i4.WILL_QOS_SHIFT;
        if (o11.will) a3.will = {}, a3.will.retain = u2, a3.will.qos = c2;
        else {
          if (u2) return this._emitError(Error("Will Retain Flag must be set to zero when Will Flag is set to 0"));
          if (c2) return this._emitError(Error("Will QoS must be set to zero when Will Flag is set to 0"));
        }
        if (a3.clean = (this._list.readUInt8(this._pos) & i4.CLEAN_SESSION_MASK) != 0, this._pos++, a3.keepalive = this._parseNum(), -1 === a3.keepalive) return this._emitError(Error("Packet too short"));
        if (5 === a3.protocolVersion) {
          let e13 = this._parseProperties();
          Object.getOwnPropertyNames(e13).length && (a3.properties = e13);
        }
        let f2 = this._parseString();
        if (null === f2) return this._emitError(Error("Packet too short"));
        if (a3.clientId = f2, s2("_parseConnect: packet.clientId: %s", a3.clientId), o11.will) {
          if (5 === a3.protocolVersion) {
            let e13 = this._parseProperties();
            Object.getOwnPropertyNames(e13).length && (a3.will.properties = e13);
          }
          if (null === (e12 = this._parseString())) return this._emitError(Error("Cannot parse will topic"));
          if (a3.will.topic = e12, s2("_parseConnect: packet.will.topic: %s", a3.will.topic), null === (t11 = this._parseBuffer())) return this._emitError(Error("Cannot parse will payload"));
          a3.will.payload = t11, s2("_parseConnect: packet.will.paylaod: %s", a3.will.payload);
        }
        if (o11.username) {
          if (null === (n11 = this._parseString())) return this._emitError(Error("Cannot parse username"));
          a3.username = n11, s2("_parseConnect: packet.username: %s", a3.username);
        }
        if (o11.password) {
          if (null === (r11 = this._parseBuffer())) return this._emitError(Error("Cannot parse password"));
          a3.password = r11;
        }
        return this.settings = a3, s2("_parseConnect: complete"), a3;
      }
      _parseConnack() {
        s2("_parseConnack");
        let e12 = this.packet;
        if (this._list.length < 1) return null;
        let t11 = this._list.readUInt8(this._pos++);
        if (t11 > 1) return this._emitError(Error("Invalid connack flags, bits 7-1 must be set to 0"));
        if (e12.sessionPresent = !!(t11 & i4.SESSIONPRESENT_MASK), 5 === this.settings.protocolVersion) this._list.length >= 2 ? e12.reasonCode = this._list.readUInt8(this._pos++) : e12.reasonCode = 0;
        else {
          if (this._list.length < 2) return null;
          e12.returnCode = this._list.readUInt8(this._pos++);
        }
        if (-1 === e12.returnCode || -1 === e12.reasonCode) return this._emitError(Error("Cannot parse return code"));
        if (5 === this.settings.protocolVersion) {
          let t12 = this._parseProperties();
          Object.getOwnPropertyNames(t12).length && (e12.properties = t12);
        }
        s2("_parseConnack: complete");
      }
      _parsePublish() {
        s2("_parsePublish");
        let e12 = this.packet;
        if (e12.topic = this._parseString(), null === e12.topic) return this._emitError(Error("Cannot parse topic"));
        if (!(e12.qos > 0 && !this._parseMessageId())) {
          if (5 === this.settings.protocolVersion) {
            let t11 = this._parseProperties();
            Object.getOwnPropertyNames(t11).length && (e12.properties = t11);
          }
          e12.payload = this._list.slice(this._pos, e12.length), s2("_parsePublish: payload from buffer list: %o", e12.payload);
        }
      }
      _parseSubscribe() {
        s2("_parseSubscribe");
        let e12 = this.packet, t11, r11, n11, o11, a3, l2, u2;
        if (e12.subscriptions = [], this._parseMessageId()) {
          if (5 === this.settings.protocolVersion) {
            let t12 = this._parseProperties();
            Object.getOwnPropertyNames(t12).length && (e12.properties = t12);
          }
          if (e12.length <= 0) return this._emitError(Error("Malformed subscribe, no payload specified"));
          for (; this._pos < e12.length; ) {
            if (null === (t11 = this._parseString())) return this._emitError(Error("Cannot parse topic"));
            if (this._pos >= e12.length) return this._emitError(Error("Malformed Subscribe Payload"));
            if (r11 = this._parseByte(), 5 === this.settings.protocolVersion) {
              if (192 & r11) return this._emitError(Error("Invalid subscribe topic flag bits, bits 7-6 must be 0"));
            } else if (252 & r11) return this._emitError(Error("Invalid subscribe topic flag bits, bits 7-2 must be 0"));
            if ((n11 = r11 & i4.SUBSCRIBE_OPTIONS_QOS_MASK) > 2) return this._emitError(Error("Invalid subscribe QoS, must be <= 2"));
            if (l2 = (r11 >> i4.SUBSCRIBE_OPTIONS_NL_SHIFT & i4.SUBSCRIBE_OPTIONS_NL_MASK) != 0, a3 = (r11 >> i4.SUBSCRIBE_OPTIONS_RAP_SHIFT & i4.SUBSCRIBE_OPTIONS_RAP_MASK) != 0, (o11 = r11 >> i4.SUBSCRIBE_OPTIONS_RH_SHIFT & i4.SUBSCRIBE_OPTIONS_RH_MASK) > 2) return this._emitError(Error("Invalid retain handling, must be <= 2"));
            u2 = { topic: t11, qos: n11 }, 5 === this.settings.protocolVersion ? (u2.nl = l2, u2.rap = a3, u2.rh = o11) : this.settings.bridgeMode && (u2.rh = 0, u2.rap = true, u2.nl = true), s2("_parseSubscribe: push subscription `%s` to subscription", u2), e12.subscriptions.push(u2);
          }
        }
      }
      _parseSuback() {
        s2("_parseSuback");
        let e12 = this.packet;
        if (this.packet.granted = [], this._parseMessageId()) {
          if (5 === this.settings.protocolVersion) {
            let t11 = this._parseProperties();
            Object.getOwnPropertyNames(t11).length && (e12.properties = t11);
          }
          if (e12.length <= 0) return this._emitError(Error("Malformed suback, no payload specified"));
          for (; this._pos < this.packet.length; ) {
            let e13 = this._list.readUInt8(this._pos++);
            if (5 === this.settings.protocolVersion) {
              if (!i4.MQTT5_SUBACK_CODES[e13]) return this._emitError(Error("Invalid suback code"));
            } else if (e13 > 2 && 128 !== e13) return this._emitError(Error("Invalid suback QoS, must be 0, 1, 2 or 128"));
            this.packet.granted.push(e13);
          }
        }
      }
      _parseUnsubscribe() {
        s2("_parseUnsubscribe");
        let e12 = this.packet;
        if (e12.unsubscriptions = [], this._parseMessageId()) {
          if (5 === this.settings.protocolVersion) {
            let t11 = this._parseProperties();
            Object.getOwnPropertyNames(t11).length && (e12.properties = t11);
          }
          if (e12.length <= 0) return this._emitError(Error("Malformed unsubscribe, no payload specified"));
          for (; this._pos < e12.length; ) {
            let t11 = this._parseString();
            if (null === t11) return this._emitError(Error("Cannot parse topic"));
            s2("_parseUnsubscribe: push topic `%s` to unsubscriptions", t11), e12.unsubscriptions.push(t11);
          }
        }
      }
      _parseUnsuback() {
        s2("_parseUnsuback");
        let e12 = this.packet;
        if (!this._parseMessageId()) return this._emitError(Error("Cannot parse messageId"));
        if ((3 === this.settings.protocolVersion || 4 === this.settings.protocolVersion) && 2 !== e12.length) return this._emitError(Error("Malformed unsuback, payload length must be 2"));
        if (e12.length <= 0) return this._emitError(Error("Malformed unsuback, no payload specified"));
        if (5 === this.settings.protocolVersion) {
          let t11 = this._parseProperties();
          for (Object.getOwnPropertyNames(t11).length && (e12.properties = t11), e12.granted = []; this._pos < this.packet.length; ) {
            let e13 = this._list.readUInt8(this._pos++);
            if (!i4.MQTT5_UNSUBACK_CODES[e13]) return this._emitError(Error("Invalid unsuback code"));
            this.packet.granted.push(e13);
          }
        }
      }
      _parseConfirmation() {
        s2("_parseConfirmation: packet.cmd: `%s`", this.packet.cmd);
        let e12 = this.packet;
        if (this._parseMessageId(), 5 === this.settings.protocolVersion) {
          if (e12.length > 2) {
            switch (e12.reasonCode = this._parseByte(), this.packet.cmd) {
              case "puback":
              case "pubrec":
                if (!i4.MQTT5_PUBACK_PUBREC_CODES[e12.reasonCode]) return this._emitError(Error("Invalid " + this.packet.cmd + " reason code"));
                break;
              case "pubrel":
              case "pubcomp":
                if (!i4.MQTT5_PUBREL_PUBCOMP_CODES[e12.reasonCode]) return this._emitError(Error("Invalid " + this.packet.cmd + " reason code"));
            }
            s2("_parseConfirmation: packet.reasonCode `%d`", e12.reasonCode);
          } else e12.reasonCode = 0;
          if (e12.length > 3) {
            let t11 = this._parseProperties();
            Object.getOwnPropertyNames(t11).length && (e12.properties = t11);
          }
        }
        return true;
      }
      _parseDisconnect() {
        let e12 = this.packet;
        if (s2("_parseDisconnect"), 5 === this.settings.protocolVersion) {
          this._list.length > 0 ? (e12.reasonCode = this._parseByte(), i4.MQTT5_DISCONNECT_CODES[e12.reasonCode] || this._emitError(Error("Invalid disconnect reason code"))) : e12.reasonCode = 0;
          let t11 = this._parseProperties();
          Object.getOwnPropertyNames(t11).length && (e12.properties = t11);
        }
        return s2("_parseDisconnect result: true"), true;
      }
      _parseAuth() {
        s2("_parseAuth");
        let e12 = this.packet;
        if (5 !== this.settings.protocolVersion) return this._emitError(Error("Not supported auth packet for this version MQTT"));
        if (e12.reasonCode = this._parseByte(), !i4.MQTT5_AUTH_CODES[e12.reasonCode]) return this._emitError(Error("Invalid auth reason code"));
        let t11 = this._parseProperties();
        return Object.getOwnPropertyNames(t11).length && (e12.properties = t11), s2("_parseAuth: result: true"), true;
      }
      _parseMessageId() {
        let e12 = this.packet;
        return e12.messageId = this._parseNum(), null === e12.messageId ? (this._emitError(Error("Cannot parse messageId")), false) : (s2("_parseMessageId: packet.messageId %d", e12.messageId), true);
      }
      _parseString(e12) {
        let t11 = this._parseNum(), r11 = t11 + this._pos;
        if (-1 === t11 || r11 > this._list.length || r11 > this.packet.length) return null;
        let n11 = this._list.toString("utf8", this._pos, r11);
        return this._pos += t11, s2("_parseString: result: %s", n11), n11;
      }
      _parseStringPair() {
        return s2("_parseStringPair"), { name: this._parseString(), value: this._parseString() };
      }
      _parseBuffer() {
        let e12 = this._parseNum(), t11 = e12 + this._pos;
        if (-1 === e12 || t11 > this._list.length || t11 > this.packet.length) return null;
        let r11 = this._list.slice(this._pos, t11);
        return this._pos += e12, s2("_parseBuffer: result: %o", r11), r11;
      }
      _parseNum() {
        if (this._list.length - this._pos < 2) return -1;
        let e12 = this._list.readUInt16BE(this._pos);
        return this._pos += 2, s2("_parseNum: result: %s", e12), e12;
      }
      _parse4ByteNum() {
        if (this._list.length - this._pos < 4) return -1;
        let e12 = this._list.readUInt32BE(this._pos);
        return this._pos += 4, s2("_parse4ByteNum: result: %s", e12), e12;
      }
      _parseVarByteNum(e12) {
        s2("_parseVarByteNum");
        let t11 = 0, r11 = 1, n11 = 0, o11 = false, a3, l2 = this._pos ? this._pos : 0;
        for (; t11 < 4 && l2 + t11 < this._list.length; ) {
          if (n11 += r11 * ((a3 = this._list.readUInt8(l2 + t11++)) & i4.VARBYTEINT_MASK), r11 *= 128, (a3 & i4.VARBYTEINT_FIN_MASK) == 0) {
            o11 = true;
            break;
          }
          if (this._list.length <= t11) break;
        }
        return !o11 && 4 === t11 && this._list.length >= t11 && this._emitError(Error("Invalid variable byte integer")), l2 && (this._pos += t11), s2("_parseVarByteNum: result: %o", o11 = !!o11 && (e12 ? { bytes: t11, value: n11 } : n11)), o11;
      }
      _parseByte() {
        let e12;
        return this._pos < this._list.length && (e12 = this._list.readUInt8(this._pos), this._pos++), s2("_parseByte: result: %o", e12), e12;
      }
      _parseByType(e12) {
        switch (s2("_parseByType: type: %s", e12), e12) {
          case "byte":
            return 0 !== this._parseByte();
          case "int8":
            return this._parseByte();
          case "int16":
            return this._parseNum();
          case "int32":
            return this._parse4ByteNum();
          case "var":
            return this._parseVarByteNum();
          case "string":
            return this._parseString();
          case "pair":
            return this._parseStringPair();
          case "binary":
            return this._parseBuffer();
        }
      }
      _parseProperties() {
        s2("_parseProperties");
        let e12 = this._parseVarByteNum(), t11 = this._pos + e12, r11 = {};
        for (; this._pos < t11; ) {
          let e13 = this._parseByte();
          if (!e13) return this._emitError(Error("Cannot parse property code type")), false;
          let t12 = i4.propertiesCodes[e13];
          if (!t12) return this._emitError(Error("Unknown property")), false;
          if ("userProperties" === t12) {
            r11[t12] || (r11[t12] = /* @__PURE__ */ Object.create(null));
            let e14 = this._parseByType(i4.propertiesTypes[t12]);
            if (r11[t12][e14.name]) {
              if (Array.isArray(r11[t12][e14.name])) r11[t12][e14.name].push(e14.value);
              else {
                let n11 = r11[t12][e14.name];
                r11[t12][e14.name] = [n11], r11[t12][e14.name].push(e14.value);
              }
            } else r11[t12][e14.name] = e14.value;
            continue;
          }
          r11[t12] ? (Array.isArray(r11[t12]) || (r11[t12] = [r11[t12]]), r11[t12].push(this._parseByType(i4.propertiesTypes[t12]))) : r11[t12] = this._parseByType(i4.propertiesTypes[t12]);
        }
        return r11;
      }
      _newPacket() {
        return s2("_newPacket"), this.packet && (this._list.consume(this.packet.length), s2("_newPacket: parser emit packet: packet.cmd: %s, packet.payload: %s, packet.length: %d", this.packet.cmd, this.packet.payload, this.packet.length), this.emit("packet", this.packet)), s2("_newPacket: new packet"), this.packet = new o10(), this._pos = 0, true;
      }
      _emitError(e12) {
        s2("_emitError", e12), this.error = e12, this.emit("error", e12);
      }
    };
    t10.exports = a2;
  }), tY = l((e10, t10) => {
    p(), e9(), e0();
    var { Buffer: r10 } = (e8(), f(e2)), n10 = {}, o10 = r10.isBuffer(r10.from([1, 2]).subarray(0, 1));
    function i4(e11) {
      let t11 = r10.allocUnsafe(2);
      return t11.writeUInt8(e11 >> 8, 0), t11.writeUInt8(255 & e11, 1), t11;
    }
    t10.exports = { cache: n10, generateCache: function() {
      for (let e11 = 0; e11 < 65536; e11++) n10[e11] = i4(e11);
    }, generateNumber: i4, genBufVariableByteInt: function(e11) {
      let t11 = 0, n11 = 0, i5 = r10.allocUnsafe(4);
      do
        t11 = e11 % 128 | 0, (e11 = e11 / 128 | 0) > 0 && (t11 |= 128), i5.writeUInt8(t11, n11++);
      while (e11 > 0 && n11 < 4);
      return e11 > 0 && (n11 = 0), o10 ? i5.subarray(0, n11) : i5.slice(0, n11);
    }, generate4ByteBuffer: function(e11) {
      let t11 = r10.allocUnsafe(4);
      return t11.writeUInt32BE(e11, 0), t11;
    } };
  }), tJ = l((e10, t10) => {
    p(), e9(), e0(), typeof eq > "u" || !eq.version || 0 === eq.version.indexOf("v0.") || 0 === eq.version.indexOf("v1.") && 0 !== eq.version.indexOf("v1.8.") ? t10.exports = { nextTick: function(e11, t11, r10, n10) {
      if ("function" != typeof e11) throw TypeError('"callback" argument must be a function');
      var o10, i4, s2 = arguments.length;
      switch (s2) {
        case 0:
        case 1:
          return eq.nextTick(e11);
        case 2:
          return eq.nextTick(function() {
            e11.call(null, t11);
          });
        case 3:
          return eq.nextTick(function() {
            e11.call(null, t11, r10);
          });
        case 4:
          return eq.nextTick(function() {
            e11.call(null, t11, r10, n10);
          });
        default:
          for (o10 = Array(s2 - 1), i4 = 0; i4 < o10.length; ) o10[i4++] = arguments[i4];
          return eq.nextTick(function() {
            e11.apply(null, o10);
          });
      }
    } } : t10.exports = eq;
  }), tX = l((e10, t10) => {
    p(), e9(), e0();
    var r10 = tH(), { Buffer: n10 } = (e8(), f(e2)), o10 = n10.allocUnsafe(0), i4 = n10.from([0]), s2 = tY(), a2 = tJ().nextTick, l2 = tG()("mqtt-packet:writeToStream"), u2 = s2.cache, c2 = s2.generateNumber, h2 = s2.generateCache, d2 = s2.genBufVariableByteInt, g2 = s2.generate4ByteBuffer, y2 = E2, b2 = true;
    function m2(e11, t11, s3) {
      switch (l2("generate called"), t11.cork && (t11.cork(), a2(_2, t11)), b2 && (b2 = false, h2()), l2("generate: packet.cmd: %s", e11.cmd), e11.cmd) {
        case "connect":
          return (function(e12, t12, o11) {
            let i5, s4, a3, l3 = e12 || {}, u4 = l3.protocolId || "MQTT", c4 = l3.protocolVersion || 4, f3 = l3.will, p3 = l3.clean, h3 = l3.keepalive || 0, d4 = l3.clientId || "", g4 = l3.username, b3 = l3.password, m3 = l3.properties;
            void 0 === p3 && (p3 = true);
            let _3 = 0;
            if (!u4 || "string" != typeof u4 && !n10.isBuffer(u4)) return t12.destroy(Error("Invalid protocolId")), false;
            if (_3 += u4.length + 2, 3 !== c4 && 4 !== c4 && 5 !== c4) return t12.destroy(Error("Invalid protocol version")), false;
            if (_3 += 1, ("string" == typeof d4 || n10.isBuffer(d4)) && (d4 || c4 >= 4) && (d4 || p3)) _3 += n10.byteLength(d4) + 2;
            else {
              if (c4 < 4) return t12.destroy(Error("clientId must be supplied before 3.1.1")), false;
              if (1 * p3 == 0) return t12.destroy(Error("clientId must be given if cleanSession set to 0")), false;
            }
            if ("number" != typeof h3 || h3 < 0 || h3 > 65535 || h3 % 1 != 0) return t12.destroy(Error("Invalid keepalive")), false;
            if (_3 += 3, 5 === c4) {
              if (!(s4 = I2(t12, m3))) return false;
              _3 += s4.length;
            }
            if (f3) {
              if ("object" != typeof f3) return t12.destroy(Error("Invalid will")), false;
              if (!f3.topic || "string" != typeof f3.topic) return t12.destroy(Error("Invalid will topic")), false;
              if (_3 += n10.byteLength(f3.topic) + 2 + 2, f3.payload) {
                if (!(f3.payload.length >= 0)) return t12.destroy(Error("Invalid will payload")), false;
                "string" == typeof f3.payload ? _3 += n10.byteLength(f3.payload) : _3 += f3.payload.length;
              }
              if (a3 = {}, 5 === c4) {
                if (!(a3 = I2(t12, f3.properties))) return false;
                _3 += a3.length;
              }
            }
            let v3 = false;
            if (null != g4) {
              if (!R2(g4)) return t12.destroy(Error("Invalid username")), false;
              v3 = true, _3 += n10.byteLength(g4) + 2;
            }
            if (null != b3) {
              if (!v3) return t12.destroy(Error("Username is required to use password")), false;
              if (!R2(b3)) return t12.destroy(Error("Invalid password")), false;
              _3 += T2(b3) + 2;
            }
            return t12.write(r10.CONNECT_HEADER), w2(t12, _3), k2(t12, u4), l3.bridgeMode && (c4 += 128), t12.write(131 === c4 ? r10.VERSION131 : 132 === c4 ? r10.VERSION132 : 4 === c4 ? r10.VERSION4 : 5 === c4 ? r10.VERSION5 : r10.VERSION3), i5 = 0 | (null != g4 ? r10.USERNAME_MASK : 0) | (null != b3 ? r10.PASSWORD_MASK : 0) | (f3 && f3.retain ? r10.WILL_RETAIN_MASK : 0) | (f3 && f3.qos ? f3.qos << r10.WILL_QOS_SHIFT : 0) | (f3 ? r10.WILL_FLAG_MASK : 0) | (p3 ? r10.CLEAN_SESSION_MASK : 0), t12.write(n10.from([i5])), y2(t12, h3), 5 === c4 && s4.write(), k2(t12, d4), f3 && (5 === c4 && a3.write(), S2(t12, f3.topic), k2(t12, f3.payload)), null != g4 && k2(t12, g4), null != b3 && k2(t12, b3), true;
          })(e11, t11, 0);
        case "connack":
          return (function(e12, t12, o11) {
            let s4 = o11 ? o11.protocolVersion : 4, a3 = e12 || {}, l3 = 5 === s4 ? a3.reasonCode : a3.returnCode, u4 = a3.properties, c4 = 2;
            if ("number" != typeof l3) return t12.destroy(Error("Invalid return code")), false;
            let f3 = null;
            if (5 === s4) {
              if (!(f3 = I2(t12, u4))) return false;
              c4 += f3.length;
            }
            return t12.write(r10.CONNACK_HEADER), w2(t12, c4), t12.write(a3.sessionPresent ? r10.SESSIONPRESENT_HEADER : i4), t12.write(n10.from([l3])), f3 == null ? void 0 : f3.write(), true;
          })(e11, t11, s3);
        case "publish":
          return (function(e12, t12, i5) {
            l2("publish: packet: %o", e12);
            let s4 = i5 ? i5.protocolVersion : 4, a3 = e12 || {}, u4 = a3.qos || 0, c4 = a3.retain ? r10.RETAIN_MASK : 0, f3 = a3.topic, p3 = a3.payload || o10, h3 = a3.messageId, d4 = a3.properties, g4 = 0;
            if ("string" == typeof f3) g4 += n10.byteLength(f3) + 2;
            else {
              if (!n10.isBuffer(f3)) return t12.destroy(Error("Invalid topic")), false;
              g4 += f3.length + 2;
            }
            if (n10.isBuffer(p3) ? g4 += p3.length : g4 += n10.byteLength(p3), u4 && "number" != typeof h3) return t12.destroy(Error("Invalid messageId")), false;
            u4 && (g4 += 2);
            let b3 = null;
            if (5 === s4) {
              if (!(b3 = I2(t12, d4))) return false;
              g4 += b3.length;
            }
            return t12.write(r10.PUBLISH_HEADER[u4][a3.dup ? 1 : 0][c4 ? 1 : 0]), w2(t12, g4), y2(t12, T2(f3)), t12.write(f3), u4 > 0 && y2(t12, h3), b3 == null ? void 0 : b3.write(), l2("publish: payload: %o", p3), t12.write(p3);
          })(e11, t11, s3);
        case "puback":
        case "pubrec":
        case "pubrel":
        case "pubcomp":
          return (function(e12, t12, o11) {
            let i5 = o11 ? o11.protocolVersion : 4, s4 = e12 || {}, a3 = s4.cmd || "puback", l3 = s4.messageId, u4 = s4.dup && "pubrel" === a3 ? r10.DUP_MASK : 0, c4 = 0, f3 = s4.reasonCode, p3 = s4.properties, h3 = 5 === i5 ? 3 : 2;
            if ("pubrel" === a3 && (c4 = 1), "number" != typeof l3) return t12.destroy(Error("Invalid messageId")), false;
            let d4 = null;
            if (5 === i5 && "object" == typeof p3) {
              if (!(d4 = x2(t12, p3, o11, h3))) return false;
              h3 += d4.length;
            }
            return t12.write(r10.ACKS[a3][c4][u4][0]), 3 === h3 && (h3 += 0 !== f3 ? 1 : -1), w2(t12, h3), y2(t12, l3), 5 === i5 && 2 !== h3 && t12.write(n10.from([f3])), null !== d4 ? d4.write() : 4 === h3 && t12.write(n10.from([0])), true;
          })(e11, t11, s3);
        case "subscribe":
          return (function(e12, t12, o11) {
            l2("subscribe: packet: ");
            let i5 = o11 ? o11.protocolVersion : 4, s4 = e12 || {}, a3 = s4.dup ? r10.DUP_MASK : 0, u4 = s4.messageId, c4 = s4.subscriptions, f3 = s4.properties, p3 = 0;
            if ("number" != typeof u4) return t12.destroy(Error("Invalid messageId")), false;
            p3 += 2;
            let h3 = null;
            if (5 === i5) {
              if (!(h3 = I2(t12, f3))) return false;
              p3 += h3.length;
            }
            if ("object" != typeof c4 || !c4.length) return t12.destroy(Error("Invalid subscriptions")), false;
            for (let e13 = 0; e13 < c4.length; e13 += 1) {
              let r11 = c4[e13].topic, o12 = c4[e13].qos;
              if ("string" != typeof r11) return t12.destroy(Error("Invalid subscriptions - invalid topic")), false;
              if ("number" != typeof o12) return t12.destroy(Error("Invalid subscriptions - invalid qos")), false;
              if (5 === i5) {
                if ("boolean" != typeof (c4[e13].nl || false)) return t12.destroy(Error("Invalid subscriptions - invalid No Local")), false;
                if ("boolean" != typeof (c4[e13].rap || false)) return t12.destroy(Error("Invalid subscriptions - invalid Retain as Published")), false;
                let r12 = c4[e13].rh || 0;
                if ("number" != typeof r12 || r12 > 2) return t12.destroy(Error("Invalid subscriptions - invalid Retain Handling")), false;
              }
              p3 += n10.byteLength(r11) + 2 + 1;
            }
            l2("subscribe: writing to stream: %o", r10.SUBSCRIBE_HEADER), t12.write(r10.SUBSCRIBE_HEADER[1][a3 ? 1 : 0][0]), w2(t12, p3), y2(t12, u4), null !== h3 && h3.write();
            let d4 = true;
            for (let e13 of c4) {
              let o12 = e13.topic, s5 = e13.qos, a4 = +e13.nl, l3 = +e13.rap, u5 = e13.rh, c5;
              S2(t12, o12), c5 = r10.SUBSCRIBE_OPTIONS_QOS[s5], 5 === i5 && (c5 |= a4 ? r10.SUBSCRIBE_OPTIONS_NL : 0, c5 |= l3 ? r10.SUBSCRIBE_OPTIONS_RAP : 0, c5 |= u5 ? r10.SUBSCRIBE_OPTIONS_RH[u5] : 0), d4 = t12.write(n10.from([c5]));
            }
            return d4;
          })(e11, t11, s3);
        case "suback":
          return (function(e12, t12, o11) {
            let i5 = o11 ? o11.protocolVersion : 4, s4 = e12 || {}, a3 = s4.messageId, l3 = s4.granted, u4 = s4.properties, c4 = 0;
            if ("number" != typeof a3) return t12.destroy(Error("Invalid messageId")), false;
            if (c4 += 2, "object" != typeof l3 || !l3.length) return t12.destroy(Error("Invalid qos vector")), false;
            for (let e13 = 0; e13 < l3.length; e13 += 1) {
              if ("number" != typeof l3[e13]) return t12.destroy(Error("Invalid qos vector")), false;
              c4 += 1;
            }
            let f3 = null;
            if (5 === i5) {
              if (!(f3 = x2(t12, u4, o11, c4))) return false;
              c4 += f3.length;
            }
            return t12.write(r10.SUBACK_HEADER), w2(t12, c4), y2(t12, a3), null !== f3 && f3.write(), t12.write(n10.from(l3));
          })(e11, t11, s3);
        case "unsubscribe":
          return (function(e12, t12, o11) {
            let i5 = o11 ? o11.protocolVersion : 4, s4 = e12 || {}, a3 = s4.messageId, l3 = s4.dup ? r10.DUP_MASK : 0, u4 = s4.unsubscriptions, c4 = s4.properties, f3 = 0;
            if ("number" != typeof a3) return t12.destroy(Error("Invalid messageId")), false;
            if (f3 += 2, "object" != typeof u4 || !u4.length) return t12.destroy(Error("Invalid unsubscriptions")), false;
            for (let e13 = 0; e13 < u4.length; e13 += 1) {
              if ("string" != typeof u4[e13]) return t12.destroy(Error("Invalid unsubscriptions")), false;
              f3 += n10.byteLength(u4[e13]) + 2;
            }
            let p3 = null;
            if (5 === i5) {
              if (!(p3 = I2(t12, c4))) return false;
              f3 += p3.length;
            }
            t12.write(r10.UNSUBSCRIBE_HEADER[1][l3 ? 1 : 0][0]), w2(t12, f3), y2(t12, a3), null !== p3 && p3.write();
            let h3 = true;
            for (let e13 = 0; e13 < u4.length; e13++) h3 = S2(t12, u4[e13]);
            return h3;
          })(e11, t11, s3);
        case "unsuback":
          return (function(e12, t12, o11) {
            let i5 = o11 ? o11.protocolVersion : 4, s4 = e12 || {}, a3 = s4.messageId, l3 = s4.dup ? r10.DUP_MASK : 0, u4 = s4.granted, c4 = s4.properties, f3 = s4.cmd, p3 = 2;
            if ("number" != typeof a3) return t12.destroy(Error("Invalid messageId")), false;
            if (5 === i5) {
              if ("object" != typeof u4 || !u4.length) return t12.destroy(Error("Invalid qos vector")), false;
              for (let e13 = 0; e13 < u4.length; e13 += 1) {
                if ("number" != typeof u4[e13]) return t12.destroy(Error("Invalid qos vector")), false;
                p3 += 1;
              }
            }
            let h3 = null;
            if (5 === i5) {
              if (!(h3 = x2(t12, c4, o11, p3))) return false;
              p3 += h3.length;
            }
            return t12.write(r10.ACKS[f3][0][l3][0]), w2(t12, p3), y2(t12, a3), null !== h3 && h3.write(), 5 === i5 && t12.write(n10.from(u4)), true;
          })(e11, t11, s3);
        case "pingreq":
        case "pingresp":
          return t11.write(r10.EMPTY[e11.cmd]);
        case "disconnect":
          return (function(e12, t12, o11) {
            let i5 = o11 ? o11.protocolVersion : 4, s4 = e12 || {}, a3 = s4.reasonCode, l3 = s4.properties, u4 = 5 === i5 ? 1 : 0, c4 = null;
            if (5 === i5) {
              if (!(c4 = x2(t12, l3, o11, u4))) return false;
              u4 += c4.length;
            }
            return t12.write(n10.from([r10.codes.disconnect << 4])), w2(t12, u4), 5 === i5 && t12.write(n10.from([a3])), null !== c4 && c4.write(), true;
          })(e11, t11, s3);
        case "auth":
          let u3, c3, f2, p2, d3, g3;
          return u3 = s3 ? s3.protocolVersion : 4, f2 = (c3 = e11 || {}).reasonCode, p2 = c3.properties, d3 = 5 === u3 ? 1 : 0, 5 !== u3 && t11.destroy(Error("Invalid mqtt version for auth packet")), !!(g3 = x2(t11, p2, s3, d3)) && (d3 += g3.length, t11.write(n10.from([r10.codes.auth << 4])), w2(t11, d3), t11.write(n10.from([f2])), null !== g3 && g3.write(), true);
        default:
          return t11.destroy(Error("Unknown command")), false;
      }
    }
    function _2(e11) {
      e11.uncork();
    }
    Object.defineProperty(m2, "cacheNumbers", { get: () => y2 === E2, set(e11) {
      e11 ? (u2 && 0 !== Object.keys(u2).length || (b2 = true), y2 = E2) : (b2 = false, y2 = A2);
    } });
    var v2 = {};
    function w2(e11, t11) {
      if (t11 > r10.VARBYTEINT_MAX) return e11.destroy(Error(`Invalid variable byte integer: ${t11}`)), false;
      let n11 = v2[t11];
      return n11 || (n11 = d2(t11), t11 < 16384 && (v2[t11] = n11)), l2("writeVarByteInt: writing to stream: %o", n11), e11.write(n11);
    }
    function S2(e11, t11) {
      let r11 = n10.byteLength(t11);
      return y2(e11, r11), l2("writeString: %s", t11), e11.write(t11, "utf8");
    }
    function E2(e11, t11) {
      return l2("writeNumberCached: number: %d", t11), l2("writeNumberCached: %o", u2[t11]), e11.write(u2[t11]);
    }
    function A2(e11, t11) {
      let r11 = c2(t11);
      return l2("writeNumberGenerated: %o", r11), e11.write(r11);
    }
    function k2(e11, t11) {
      "string" == typeof t11 ? S2(e11, t11) : t11 ? (y2(e11, t11.length), e11.write(t11)) : y2(e11, 0);
    }
    function I2(e11, t11) {
      if ("object" != typeof t11 || null != t11.length) return { length: 1, write() {
        P2(e11, {}, 0);
      } };
      let o11 = 0;
      function i5(t12, o12) {
        let i6 = r10.propertiesTypes[t12], s3 = 0;
        switch (i6) {
          case "byte":
            if ("boolean" != typeof o12) return e11.destroy(Error(`Invalid ${t12}: ${o12}`)), false;
            s3 += 2;
            break;
          case "int8":
            if ("number" != typeof o12 || o12 < 0 || o12 > 255) return e11.destroy(Error(`Invalid ${t12}: ${o12}`)), false;
            s3 += 2;
            break;
          case "binary":
            if (o12 && null === o12) return e11.destroy(Error(`Invalid ${t12}: ${o12}`)), false;
            s3 += 1 + n10.byteLength(o12) + 2;
            break;
          case "int16":
            if ("number" != typeof o12 || o12 < 0 || o12 > 65535) return e11.destroy(Error(`Invalid ${t12}: ${o12}`)), false;
            s3 += 3;
            break;
          case "int32":
            if ("number" != typeof o12 || o12 < 0 || o12 > 4294967295) return e11.destroy(Error(`Invalid ${t12}: ${o12}`)), false;
            s3 += 5;
            break;
          case "var":
            if ("number" != typeof o12 || o12 < 0 || o12 > 268435455) return e11.destroy(Error(`Invalid ${t12}: ${o12}`)), false;
            s3 += 1 + n10.byteLength(d2(o12));
            break;
          case "string":
            if ("string" != typeof o12) return e11.destroy(Error(`Invalid ${t12}: ${o12}`)), false;
            s3 += 3 + n10.byteLength(o12.toString());
            break;
          case "pair":
            if ("object" != typeof o12) return e11.destroy(Error(`Invalid ${t12}: ${o12}`)), false;
            s3 += Object.getOwnPropertyNames(o12).reduce((e12, t13) => {
              let r11 = o12[t13];
              return Array.isArray(r11) ? e12 += r11.reduce((e13, r12) => e13 += 3 + n10.byteLength(t13.toString()) + 2 + n10.byteLength(r12.toString()), 0) : e12 += 3 + n10.byteLength(t13.toString()) + 2 + n10.byteLength(o12[t13].toString()), e12;
            }, 0);
            break;
          default:
            return e11.destroy(Error(`Invalid property ${t12}: ${o12}`)), false;
        }
        return s3;
      }
      if (t11) for (let e12 in t11) {
        let r11 = 0, n11 = 0, s3 = t11[e12];
        if (void 0 !== s3) {
          if (Array.isArray(s3)) for (let t12 = 0; t12 < s3.length; t12++) {
            if (!(n11 = i5(e12, s3[t12]))) return false;
            r11 += n11;
          }
          else {
            if (!(n11 = i5(e12, s3))) return false;
            r11 = n11;
          }
          if (!r11) return false;
          o11 += r11;
        }
      }
      return { length: n10.byteLength(d2(o11)) + o11, write() {
        P2(e11, t11, o11);
      } };
    }
    function x2(e11, t11, r11, n11) {
      let o11 = ["reasonString", "userProperties"], i5 = r11 && r11.properties && r11.properties.maximumPacketSize ? r11.properties.maximumPacketSize : 0, s3 = I2(e11, t11);
      if (i5) for (; n11 + s3.length > i5; ) {
        let r12 = o11.shift();
        if (!r12 || !t11[r12]) return false;
        delete t11[r12], s3 = I2(e11, t11);
      }
      return s3;
    }
    function O2(e11, t11, o11) {
      switch (r10.propertiesTypes[t11]) {
        case "byte":
          e11.write(n10.from([r10.properties[t11]])), e11.write(n10.from([+o11]));
          break;
        case "int8":
          e11.write(n10.from([r10.properties[t11]])), e11.write(n10.from([o11]));
          break;
        case "binary":
          e11.write(n10.from([r10.properties[t11]])), k2(e11, o11);
          break;
        case "int16":
          e11.write(n10.from([r10.properties[t11]])), y2(e11, o11);
          break;
        case "int32":
          let i5;
          e11.write(n10.from([r10.properties[t11]])), l2("write4ByteNumber: %o", i5 = g2(o11)), e11.write(i5);
          break;
        case "var":
          e11.write(n10.from([r10.properties[t11]])), w2(e11, o11);
          break;
        case "string":
          e11.write(n10.from([r10.properties[t11]])), S2(e11, o11);
          break;
        case "pair":
          Object.getOwnPropertyNames(o11).forEach((i6) => {
            var s3, a3;
            let l3 = o11[i6];
            Array.isArray(l3) ? l3.forEach((o12) => {
              var s4, a4;
              e11.write(n10.from([r10.properties[t11]])), s4 = i6.toString(), a4 = o12.toString(), S2(e11, s4), S2(e11, a4);
            }) : (e11.write(n10.from([r10.properties[t11]])), s3 = i6.toString(), a3 = l3.toString(), S2(e11, s3), S2(e11, a3));
          });
          break;
        default:
          return e11.destroy(Error(`Invalid property ${t11} value: ${o11}`)), false;
      }
    }
    function P2(e11, t11, r11) {
      for (let n11 in w2(e11, r11), t11) if (Object.prototype.hasOwnProperty.call(t11, n11) && null != t11[n11]) {
        let r12 = t11[n11];
        if (Array.isArray(r12)) for (let t12 = 0; t12 < r12.length; t12++) O2(e11, n11, r12[t12]);
        else O2(e11, n11, r12);
      }
    }
    function T2(e11) {
      return e11 ? e11 instanceof n10 ? e11.length : n10.byteLength(e11) : 0;
    }
    function R2(e11) {
      return "string" == typeof e11 || e11 instanceof n10;
    }
    t10.exports = m2;
  }), tZ = l((e10, t10) => {
    p(), e9(), e0();
    var r10 = tX(), { EventEmitter: n10 } = (ty(), f(tn)), { Buffer: o10 } = (e8(), f(e2)), i4 = class extends n10 {
      constructor() {
        super(), this._array = Array(20), this._i = 0;
      }
      write(e11) {
        return this._array[this._i++] = e11, true;
      }
      concat() {
        let e11 = 0, t11 = Array(this._array.length), r11 = this._array, n11 = 0, i5;
        for (i5 = 0; i5 < r11.length && void 0 !== r11[i5]; i5++) "string" != typeof r11[i5] ? t11[i5] = r11[i5].length : t11[i5] = o10.byteLength(r11[i5]), e11 += t11[i5];
        let s2 = o10.allocUnsafe(e11);
        for (i5 = 0; i5 < r11.length && void 0 !== r11[i5]; i5++) "string" != typeof r11[i5] ? r11[i5].copy(s2, n11) : s2.write(r11[i5], n11), n11 += t11[i5];
        return s2;
      }
      destroy(e11) {
        e11 && this.emit("error", e11);
      }
    };
    t10.exports = function(e11, t11) {
      let n11 = new i4();
      return r10(e11, n11, t11), n11.concat();
    };
  }), t0 = l((e10) => {
    p(), e9(), e0(), e10.parser = tK().parser, e10.generate = tZ(), e10.writeToStream = tX();
  }), t1 = l((e10, t10) => {
    function r10(e11) {
      return e11 instanceof e6 ? e6.from(e11) : new e11.constructor(e11.buffer.slice(), e11.byteOffset, e11.length);
    }
    p(), e9(), e0(), t10.exports = function(e11) {
      if ((e11 = e11 || {}).circles) return (function(e12) {
        let t12 = [], n11 = [], o11 = /* @__PURE__ */ new Map();
        if (o11.set(Date, (e13) => new Date(e13)), o11.set(Map, (e13, t13) => new Map(s2(Array.from(e13), t13))), o11.set(Set, (e13, t13) => new Set(s2(Array.from(e13), t13))), e12.constructorHandlers) for (let t13 of e12.constructorHandlers) o11.set(t13[0], t13[1]);
        let i4 = null;
        return e12.proto ? function e13(a2) {
          if ("object" != typeof a2 || null === a2) return a2;
          if (Array.isArray(a2)) return s2(a2, e13);
          if (a2.constructor !== Object && (i4 = o11.get(a2.constructor))) return i4(a2, e13);
          let l2 = {};
          for (let s3 in t12.push(a2), n11.push(l2), a2) {
            let u2 = a2[s3];
            if ("object" != typeof u2 || null === u2) l2[s3] = u2;
            else if (u2.constructor !== Object && (i4 = o11.get(u2.constructor))) l2[s3] = i4(u2, e13);
            else if (ArrayBuffer.isView(u2)) l2[s3] = r10(u2);
            else {
              let r11 = t12.indexOf(u2);
              -1 !== r11 ? l2[s3] = n11[r11] : l2[s3] = e13(u2);
            }
          }
          return t12.pop(), n11.pop(), l2;
        } : function e13(a2) {
          if ("object" != typeof a2 || null === a2) return a2;
          if (Array.isArray(a2)) return s2(a2, e13);
          if (a2.constructor !== Object && (i4 = o11.get(a2.constructor))) return i4(a2, e13);
          let l2 = {};
          for (let s3 in t12.push(a2), n11.push(l2), a2) {
            if (false === Object.hasOwnProperty.call(a2, s3)) continue;
            let u2 = a2[s3];
            if ("object" != typeof u2 || null === u2) l2[s3] = u2;
            else if (u2.constructor !== Object && (i4 = o11.get(u2.constructor))) l2[s3] = i4(u2, e13);
            else if (ArrayBuffer.isView(u2)) l2[s3] = r10(u2);
            else {
              let r11 = t12.indexOf(u2);
              -1 !== r11 ? l2[s3] = n11[r11] : l2[s3] = e13(u2);
            }
          }
          return t12.pop(), n11.pop(), l2;
        };
        function s2(e13, s3) {
          let a2 = Object.keys(e13), l2 = Array(a2.length);
          for (let u2 = 0; u2 < a2.length; u2++) {
            let c2 = a2[u2], f2 = e13[c2];
            if ("object" != typeof f2 || null === f2) l2[c2] = f2;
            else if (f2.constructor !== Object && (i4 = o11.get(f2.constructor))) l2[c2] = i4(f2, s3);
            else if (ArrayBuffer.isView(f2)) l2[c2] = r10(f2);
            else {
              let e14 = t12.indexOf(f2);
              -1 !== e14 ? l2[c2] = n11[e14] : l2[c2] = s3(f2);
            }
          }
          return l2;
        }
      })(e11);
      let t11 = /* @__PURE__ */ new Map();
      if (t11.set(Date, (e12) => new Date(e12)), t11.set(Map, (e12, t12) => new Map(o10(Array.from(e12), t12))), t11.set(Set, (e12, t12) => new Set(o10(Array.from(e12), t12))), e11.constructorHandlers) for (let r11 of e11.constructorHandlers) t11.set(r11[0], r11[1]);
      let n10 = null;
      return e11.proto ? function e12(i4) {
        if ("object" != typeof i4 || null === i4) return i4;
        if (Array.isArray(i4)) return o10(i4, e12);
        if (i4.constructor !== Object && (n10 = t11.get(i4.constructor))) return n10(i4, e12);
        let s2 = {};
        for (let o11 in i4) {
          let a2 = i4[o11];
          "object" != typeof a2 || null === a2 ? s2[o11] = a2 : a2.constructor !== Object && (n10 = t11.get(a2.constructor)) ? s2[o11] = n10(a2, e12) : ArrayBuffer.isView(a2) ? s2[o11] = r10(a2) : s2[o11] = e12(a2);
        }
        return s2;
      } : function e12(i4) {
        if ("object" != typeof i4 || null === i4) return i4;
        if (Array.isArray(i4)) return o10(i4, e12);
        if (i4.constructor !== Object && (n10 = t11.get(i4.constructor))) return n10(i4, e12);
        let s2 = {};
        for (let o11 in i4) {
          if (false === Object.hasOwnProperty.call(i4, o11)) continue;
          let a2 = i4[o11];
          "object" != typeof a2 || null === a2 ? s2[o11] = a2 : a2.constructor !== Object && (n10 = t11.get(a2.constructor)) ? s2[o11] = n10(a2, e12) : ArrayBuffer.isView(a2) ? s2[o11] = r10(a2) : s2[o11] = e12(a2);
        }
        return s2;
      };
      function o10(e12, o11) {
        let i4 = Object.keys(e12), s2 = Array(i4.length);
        for (let a2 = 0; a2 < i4.length; a2++) {
          let l2 = i4[a2], u2 = e12[l2];
          "object" != typeof u2 || null === u2 ? s2[l2] = u2 : u2.constructor !== Object && (n10 = t11.get(u2.constructor)) ? s2[l2] = n10(u2, o11) : ArrayBuffer.isView(u2) ? s2[l2] = r10(u2) : s2[l2] = o11(u2);
        }
        return s2;
      }
    };
  }), t2 = l((e10, t10) => {
    p(), e9(), e0(), t10.exports = t1()();
  }), t3 = l((e10) => {
    function t10(e11) {
      let t11 = e11.split("/");
      for (let e12 = 0; e12 < t11.length; e12++) if ("+" !== t11[e12]) {
        if ("#" === t11[e12]) return e12 === t11.length - 1;
        if (-1 !== t11[e12].indexOf("+") || -1 !== t11[e12].indexOf("#")) return false;
      }
      return true;
    }
    p(), e9(), e0(), Object.defineProperty(e10, "__esModule", { value: true }), e10.validateTopic = t10, e10.validateTopics = function(e11) {
      if (0 === e11.length) return "empty_topic_list";
      for (let r10 = 0; r10 < e11.length; r10++) if (!t10(e11[r10])) return e11[r10];
      return null;
    };
  }), t6 = l((e10) => {
    p(), e9(), e0(), Object.defineProperty(e10, "__esModule", { value: true });
    var t10 = tF(), r10 = { objectMode: true }, n10 = { clean: true }, o10 = class {
      constructor(e11) {
        __publicField(this, "options");
        __publicField(this, "_inflights");
        this.options = e11 || {}, this.options = __spreadValues(__spreadValues({}, n10), e11), this._inflights = /* @__PURE__ */ new Map();
      }
      put(e11, t11) {
        return this._inflights.set(e11.messageId, e11), t11 && t11(), this;
      }
      createStream() {
        let e11 = new t10.Readable(r10), n11 = [], o11 = false, i4 = 0;
        return this._inflights.forEach((e12, t11) => {
          n11.push(e12);
        }), e11._read = () => {
          !o11 && i4 < n11.length ? e11.push(n11[i4++]) : e11.push(null);
        }, e11.destroy = (t11) => {
          if (!o11) return o11 = true, setTimeout(() => {
            e11.emit("close");
          }, 0), e11;
        }, e11;
      }
      del(e11, t11) {
        let r11 = this._inflights.get(e11.messageId);
        return r11 ? (this._inflights.delete(e11.messageId), t11(null, r11)) : t11 && t11(Error("missing packet")), this;
      }
      get(e11, t11) {
        let r11 = this._inflights.get(e11.messageId);
        return r11 ? t11(null, r11) : t11 && t11(Error("missing packet")), this;
      }
      close(e11) {
        this.options.clean && (this._inflights = null), e11 && e11();
      }
    };
    e10.default = o10;
  }), t5 = l((e10, t10) => {
    t10.exports = { version: "5.17.0" };
  }), t4 = l((e10) => {
    p(), e9(), e0(), Object.defineProperty(e10, "__esModule", { value: true }), e10.MQTTJS_VERSION = e10.nextTick = e10.ErrorWithSubackPacket = e10.ErrorWithReasonCode = void 0, e10.applyMixin = function(e11, t11, r11 = false) {
      var _a;
      let n10 = [t11];
      for (; ; ) {
        let e12 = Object.getPrototypeOf(n10[0]);
        if (e12 == null ? void 0 : e12.prototype) n10.unshift(e12);
        else break;
      }
      for (let t12 of n10) for (let n11 of Object.getOwnPropertyNames(t12.prototype)) (r11 || "constructor" !== n11) && Object.defineProperty(e11.prototype, n11, (_a = Object.getOwnPropertyDescriptor(t12.prototype, n11)) != null ? _a : /* @__PURE__ */ Object.create(null));
    };
    var t10 = class e11 extends Error {
      constructor(t11, r11) {
        super(t11);
        __publicField(this, "code");
        this.code = r11, Object.setPrototypeOf(this, e11.prototype), Object.getPrototypeOf(this).name = "ErrorWithReasonCode";
      }
    };
    e10.ErrorWithReasonCode = t10;
    var r10 = class e11 extends Error {
      constructor(t11, r11) {
        super(t11);
        __publicField(this, "packet");
        this.packet = r11, Object.setPrototypeOf(this, e11.prototype), Object.getPrototypeOf(this).name = "ErrorWithSubackPacket";
      }
    };
    e10.ErrorWithSubackPacket = r10, e10.nextTick = "function" == typeof (eq == null ? void 0 : eq.nextTick) ? eq.nextTick : (e11) => {
      setTimeout(e11, 0);
    }, e10.MQTTJS_VERSION = t5().version;
  }), t8 = l((e10) => {
    p(), e9(), e0(), Object.defineProperty(e10, "__esModule", { value: true });
    var t10 = t4(), r10 = [0, 16, 128, 131, 135, 144, 145, 151, 153], n10 = 148, o10 = (e11, r11, o11, i5, s2 = n10) => {
      i5 == null ? void 0 : i5.discardParsedPackets(), (!i5 || i5.isCurrent()) && e11._cleanUp(true), o11(), e11.emit("error", new t10.ErrorWithReasonCode(r11, s2));
    }, i4 = (e11, t11, r11) => {
      r11(), e11.emit("error", t11);
    };
    e10.default = (e11, t11, n11, s2) => {
      e11.log("handlePublish: packet %o", t11), n11 = "u" > typeof n11 ? n11 : e11.noop;
      let a2 = t11.topic.toString(), l2 = t11.payload, { qos: u2 } = t11, { messageId: c2 } = t11, { options: f2 } = e11;
      if (5 === e11.options.protocolVersion) {
        let r11;
        if (t11.properties && (r11 = t11.properties.topicAlias), "u" > typeof r11) {
          let i5 = e11.topicAliasRecv;
          if (!i5) {
            e11.log("handlePublish :: received unexpected topic alias. alias: %d", r11), o10(e11, "Received a PUBLISH Topic Alias but no Topic Alias Maximum was advertised", n11, s2);
            return;
          }
          if (0 === a2.length) {
            if (r11 > 0 && r11 <= 65535) {
              let l3 = i5.getTopicByAlias(r11);
              if (l3) a2 = l3, t11.topic = a2, e11.log("handlePublish :: topic complemented by alias. topic: %s - alias: %d", a2, r11);
              else {
                e11.log("handlePublish :: unregistered topic alias. alias: %d", r11), o10(e11, "Received unregistered Topic Alias", n11, s2, 130);
                return;
              }
            } else {
              e11.log("handlePublish :: topic alias out of range. alias: %d", r11), o10(e11, `Received Topic Alias ${r11} is outside the valid range 1-65535`, n11, s2);
              return;
            }
          } else if (i5.put(a2, r11)) e11.log("handlePublish :: registered topic: %s - alias: %d", a2, r11);
          else {
            e11.log("handlePublish :: topic alias outside the advertised maximum. alias: %d - max: %d", r11, i5.max), o10(e11, `Received Topic Alias ${r11} is outside the advertised Topic Alias Maximum range 1-${i5.max}`, n11, s2);
            return;
          }
        }
      }
      switch (e11.log("handlePublish: qos %d", u2), u2) {
        case 2:
          f2.customHandleAcks(a2, l2, t11, (o11, a3) => {
            if ("number" == typeof o11 && (a3 = o11, o11 = null), o11) return i4(e11, o11, n11);
            if (-1 === r10.indexOf(a3)) return i4(e11, Error("Wrong reason code for pubrec"), n11);
            if (a3) e11._sendPacket({ cmd: "pubrec", messageId: c2, reasonCode: a3 }, n11);
            else {
              if (!e11._trackIncomingQoS2Publish(c2, n11, s2)) return;
              e11.incomingStore.put(t11, () => {
                e11._sendPacket({ cmd: "pubrec", messageId: c2 }, n11);
              });
            }
          });
          break;
        case 1:
          f2.customHandleAcks(a2, l2, t11, (o11, s3) => ("number" == typeof o11 && (s3 = o11, o11 = null), o11) ? i4(e11, o11, n11) : -1 === r10.indexOf(s3) ? i4(e11, Error("Wrong reason code for puback"), n11) : void (s3 || e11.emit("message", a2, l2, t11), e11.handleMessage(t11, (t12) => {
            if (t12) return n11 && n11(t12);
            e11._sendPacket({ cmd: "puback", messageId: c2, reasonCode: s3 }, n11);
          })));
          break;
        case 0:
          e11.emit("message", a2, l2, t11), e11.handleMessage(t11, n11);
          break;
        default:
          e11.log("handlePublish: unknown QoS. Doing nothing.");
      }
    };
  }), t9 = l((e10) => {
    p(), e9(), e0(), Object.defineProperty(e10, "__esModule", { value: true });
    var t10 = t4(), r10 = (e11, t11, r11) => {
      e11.log("handleAuth :: %s", t11.message), r11 == null ? void 0 : r11.discardParsedPackets(), (!r11 || r11.isCurrent()) && e11._cleanUp(true), e11.emit("error", t11);
    };
    e10.default = (e11, n10, o10) => {
      var _a;
      let { options: i4 } = e11, s2 = i4.protocolVersion, a2 = 5 === s2 ? n10.reasonCode : n10.returnCode;
      if (5 !== s2) {
        r10(e11, new t10.ErrorWithReasonCode(`Protocol error: Auth packets are only supported in MQTT 5. Your version:${s2}`, 130), o10);
        return;
      }
      let l2 = e11._authenticationMethod;
      if (!l2) {
        r10(e11, new t10.ErrorWithReasonCode("Protocol error: Auth packet received but enhanced authentication was not requested", 130), o10);
        return;
      }
      if (((_a = n10.properties) == null ? void 0 : _a.authenticationMethod) !== l2) {
        r10(e11, new t10.ErrorWithReasonCode(`Protocol error: Auth packet Authentication Method does not match the "${l2}" sent in CONNECT`, 130), o10);
        return;
      }
      e11.handleAuth(n10, (n11, i5) => {
        if (n11) {
          r10(e11, n11, o10);
          return;
        }
        if (0 === a2) {
          e11.log("handleAuth :: authentication exchange completed successfully");
          return;
        }
        if (24 === a2) {
          if (!i5) {
            r10(e11, new t10.ErrorWithReasonCode("Protocol error: No auth packet to continue the authentication exchange", 130), o10);
            return;
          }
          e11.reconnecting = false, e11._sendPacket(i5);
          return;
        }
        r10(e11, new t10.ErrorWithReasonCode(`Protocol error: Auth packet reason code ${a2} is not one a broker may send`, 130), o10);
      });
    };
  }), t7 = l((e10) => {
    p(), e9(), e0(), Object.defineProperty(e10, "__esModule", { value: true }), e10.ReasonCodes = void 0;
    var t10 = t4();
    e10.ReasonCodes = { 0: "", 1: "Unacceptable protocol version", 2: "Identifier rejected", 3: "Server unavailable", 4: "Bad username or password", 5: "Not authorized", 16: "No matching subscribers", 17: "No subscription existed", 128: "Unspecified error", 129: "Malformed Packet", 130: "Protocol Error", 131: "Implementation specific error", 132: "Unsupported Protocol Version", 133: "Client Identifier not valid", 134: "Bad User Name or Password", 135: "Not authorized", 136: "Server unavailable", 137: "Server busy", 138: "Banned", 139: "Server shutting down", 140: "Bad authentication method", 141: "Keep Alive timeout", 142: "Session taken over", 143: "Topic Filter invalid", 144: "Topic Name invalid", 145: "Packet identifier in use", 146: "Packet Identifier not found", 147: "Receive Maximum exceeded", 148: "Topic Alias invalid", 149: "Packet too large", 150: "Message rate too high", 151: "Quota exceeded", 152: "Administrative action", 153: "Payload format invalid", 154: "Retain not supported", 155: "QoS not supported", 156: "Use another server", 157: "Server moved", 158: "Shared Subscriptions not supported", 159: "Connection rate exceeded", 160: "Maximum connect time", 161: "Subscription Identifiers not supported", 162: "Wildcard Subscriptions not supported" };
    var r10 = { publish: ["puback", "pubrec", "pubcomp"], pubrel: ["pubcomp"], subscribe: ["suback"], unsubscribe: ["unsuback"] };
    e10.default = (n10, o10) => {
      var _a, _b;
      let { messageId: i4 } = o10, s2 = o10.cmd, a2 = null, l2 = n10.outgoing[i4], u2 = l2 ? l2.cb : null, c2 = null;
      if (!u2) {
        n10.log("_handleAck :: Server sent an ack in error. Ignoring.");
        return;
      }
      if (!((_a = r10[l2.cmd]) == null ? void 0 : _a.includes(s2))) {
        n10.log("_handleAck :: %s does not answer the pending %s on message id %d. Ignoring.", s2, l2.cmd, i4), n10.emit("error", Error(`Protocol error: ${s2} does not answer the ${l2.cmd} pending on message id ${i4}`));
        return;
      }
      switch (n10.log("_handleAck :: packet type", s2), s2) {
        case "pubcomp":
        case "puback": {
          let r11 = o10.reasonCode;
          r11 && r11 > 0 && 16 !== r11 ? (c2 = new t10.ErrorWithReasonCode(`Publish error: ${e10.ReasonCodes[r11]}`, r11), n10._removeOutgoingAndStoreMessage(i4, () => {
            u2(c2, o10);
          })) : n10._removeOutgoingAndStoreMessage(i4, u2);
          break;
        }
        case "pubrec": {
          a2 = { cmd: "pubrel", qos: 2, messageId: i4 };
          let r11 = o10.reasonCode;
          r11 && r11 > 0 && 16 !== r11 ? (c2 = new t10.ErrorWithReasonCode(`Publish error: ${e10.ReasonCodes[r11]}`, r11), n10._removeOutgoingAndStoreMessage(i4, () => {
            u2(c2, o10);
          })) : n10._sendPacket(a2);
          break;
        }
        case "suback": {
          delete n10.outgoing[i4], n10.messageIdProvider.deallocate(i4);
          let t11 = o10.granted, r11 = n10.messageIdToTopic[i4];
          for (let o11 = 0; o11 < t11.length; o11++) {
            let i5 = t11[o11];
            if ((128 & i5) != 0) {
              (c2 = Error(`Subscribe error: ${e10.ReasonCodes[i5]}`)).code = i5;
              let t12 = r11 == null ? void 0 : r11[o11];
              void 0 !== t12 && delete n10._resubscribeTopics[t12];
            }
          }
          delete n10.messageIdToTopic[i4], n10._invokeStoreProcessingQueue(), u2(c2, o10);
          break;
        }
        case "unsuback": {
          delete n10.outgoing[i4], n10.messageIdProvider.deallocate(i4), n10._invokeStoreProcessingQueue();
          let r11 = ((_b = o10.granted) != null ? _b : []).find((e11) => (128 & e11) != 0);
          void 0 !== r11 && (c2 = new t10.ErrorWithReasonCode(`Unsubscribe error: ${e10.ReasonCodes[r11]}`, r11)), u2(c2, o10);
          break;
        }
        default:
          n10.emit("error", Error("unrecognized packet type"));
      }
      n10.disconnecting && 0 === Object.keys(n10.outgoing).length && n10.emit("outgoingEmpty");
    };
  }), re = l((e10) => {
    var _a, _b, _e, _c, _d, _e2, _t, _r, _n, _o, _i, _s, _a2, _l, _u, _c2, _f, _p, _h, _d2, _g, _y, _b2, _m, __, _v, _w, _S, _e_instances, T_fn, _M, _j, _R, _O, P_fn, _N, _L, _B, I_fn, x_fn, D_fn, U_fn, A_fn, E_fn, F_fn, k_fn, C_fn, W_fn, _e3;
    p(), e9(), e0(), Object.defineProperty(e10, "__esModule", { value: true }), e10.LRUCache = void 0;
    var t10 = "object" == typeof performance && performance && "function" == typeof performance.now ? performance : Date, r10 = /* @__PURE__ */ new Set(), n10 = "object" == typeof eq && eq ? eq : {}, o10 = (e11, t11, r11, o11) => {
      "function" == typeof n10.emitWarning ? n10.emitWarning(e11, t11, r11, o11) : console.error(`[${r11}] ${t11}: ${e11}`);
    }, i4 = globalThis.AbortController, s2 = globalThis.AbortSignal;
    if (typeof i4 > "u") {
      s2 = class {
        constructor() {
          __publicField(this, "onabort");
          __publicField(this, "_onabort", []);
          __publicField(this, "reason");
          __publicField(this, "aborted", false);
        }
        addEventListener(e12, t12) {
          this._onabort.push(t12);
        }
      }, i4 = class {
        constructor() {
          __publicField(this, "signal", new s2());
          t11();
        }
        abort(e12) {
          var _a3, _b3;
          if (!this.signal.aborted) {
            for (let t12 of (this.signal.reason = e12, this.signal.aborted = true, this.signal._onabort)) t12(e12);
            (_b3 = (_a3 = this.signal).onabort) == null ? void 0 : _b3.call(_a3, e12);
          }
        }
      };
      let e11 = ((_a = n10.env) == null ? void 0 : _a.LRU_CACHE_IGNORE_AC_WARNING) !== "1", t11 = () => {
        e11 && (e11 = false, o10("AbortController is not defined. If using lru-cache in node 14, load an AbortController polyfill from the `node-abort-controller` package. A minimal polyfill is provided for use by LRUCache.fetch(), but it should not be relied upon in other contexts (eg, passing it to other APIs that use AbortController/AbortSignal might have undesirable effects). You may disable this with LRU_CACHE_IGNORE_AC_WARNING=1 in the env.", "NO_ABORT_CONTROLLER", "ENOTSUP", t11));
      };
    }
    var a2 = (e11) => !r10.has(e11), l2 = (/* @__PURE__ */ Symbol("type"), (e11) => e11 && e11 === Math.floor(e11) && e11 > 0 && isFinite(e11)), u2 = (e11) => l2(e11) ? e11 <= 256 ? Uint8Array : e11 <= 65536 ? Uint16Array : e11 <= 4294967296 ? Uint32Array : e11 <= Number.MAX_SAFE_INTEGER ? c2 : null : null, c2 = class extends Array {
      constructor(e11) {
        super(e11), this.fill(0);
      }
    }, f2 = (_b = class {
      constructor(t11, r11) {
        __publicField(this, "heap");
        __publicField(this, "length");
        if (!__privateGet(_b, _e)) throw TypeError("instantiate Stack using Stack.create(n)");
        this.heap = new r11(t11), this.length = 0;
      }
      static create(t11) {
        let r11 = u2(t11);
        if (!r11) return [];
        __privateSet(_b, _e, true);
        let n11 = new _b(t11, r11);
        return __privateSet(_b, _e, false), n11;
      }
      push(e11) {
        this.heap[this.length++] = e11;
      }
      pop() {
        return this.heap[--this.length];
      }
    }, _e = new WeakMap(), __privateAdd(_b, _e, false), _b), h2 = (_e3 = class {
      constructor(t11) {
        __privateAdd(this, _e_instances);
        __privateAdd(this, _e2);
        __privateAdd(this, _t);
        __privateAdd(this, _r);
        __privateAdd(this, _n);
        __privateAdd(this, _o);
        __privateAdd(this, _i);
        __publicField(this, "ttl");
        __publicField(this, "ttlResolution");
        __publicField(this, "ttlAutopurge");
        __publicField(this, "updateAgeOnGet");
        __publicField(this, "updateAgeOnHas");
        __publicField(this, "allowStale");
        __publicField(this, "noDisposeOnSet");
        __publicField(this, "noUpdateTTL");
        __publicField(this, "maxEntrySize");
        __publicField(this, "sizeCalculation");
        __publicField(this, "noDeleteOnFetchRejection");
        __publicField(this, "noDeleteOnStaleGet");
        __publicField(this, "allowStaleOnFetchAbort");
        __publicField(this, "allowStaleOnFetchRejection");
        __publicField(this, "ignoreFetchAbort");
        __privateAdd(this, _s);
        __privateAdd(this, _a2);
        __privateAdd(this, _l);
        __privateAdd(this, _u);
        __privateAdd(this, _c2);
        __privateAdd(this, _f);
        __privateAdd(this, _p);
        __privateAdd(this, _h);
        __privateAdd(this, _d2);
        __privateAdd(this, _g);
        __privateAdd(this, _y);
        __privateAdd(this, _b2);
        __privateAdd(this, _m);
        __privateAdd(this, __);
        __privateAdd(this, _v);
        __privateAdd(this, _w);
        __privateAdd(this, _S);
        __privateAdd(this, _M, () => {
        });
        __privateAdd(this, _j, () => {
        });
        __privateAdd(this, _R, () => {
        });
        __privateAdd(this, _O, () => false);
        __privateAdd(this, _N, (e11) => {
        });
        __privateAdd(this, _L, (e11, t11, r11) => {
        });
        __privateAdd(this, _B, (e11, t11, r11, n11) => {
          if (r11 || n11) throw TypeError("cannot set size without setting maxSize or maxEntrySize on cache");
          return 0;
        });
        __publicField(this, _c, "LRUCache");
        let { max: n11 = 0, ttl: i5, ttlResolution: s3 = 1, ttlAutopurge: c3, updateAgeOnGet: p2, updateAgeOnHas: h3, allowStale: d2, dispose: g2, disposeAfter: y2, noDisposeOnSet: b2, noUpdateTTL: m2, maxSize: _2 = 0, maxEntrySize: v2 = 0, sizeCalculation: w2, fetchMethod: S2, memoMethod: E2, noDeleteOnFetchRejection: A2, noDeleteOnStaleGet: k2, allowStaleOnFetchRejection: I2, allowStaleOnFetchAbort: x2, ignoreFetchAbort: O2 } = t11;
        if (0 !== n11 && !l2(n11)) throw TypeError("max option must be a nonnegative integer");
        let P2 = n11 ? u2(n11) : Array;
        if (!P2) throw Error("invalid max value: " + n11);
        if (__privateSet(this, _e2, n11), __privateSet(this, _t, _2), this.maxEntrySize = v2 || __privateGet(this, _t), this.sizeCalculation = w2, this.sizeCalculation) {
          if (!__privateGet(this, _t) && !this.maxEntrySize) throw TypeError("cannot set sizeCalculation without setting maxSize or maxEntrySize");
          if ("function" != typeof this.sizeCalculation) throw TypeError("sizeCalculation set to non-function");
        }
        if (void 0 !== E2 && "function" != typeof E2) throw TypeError("memoMethod must be a function if defined");
        if (__privateSet(this, _i, E2), void 0 !== S2 && "function" != typeof S2) throw TypeError("fetchMethod must be a function if specified");
        if (__privateSet(this, _o, S2), __privateSet(this, _w, !!S2), __privateSet(this, _l, /* @__PURE__ */ new Map()), __privateSet(this, _u, Array(n11).fill(void 0)), __privateSet(this, _c2, Array(n11).fill(void 0)), __privateSet(this, _f, new P2(n11)), __privateSet(this, _p, new P2(n11)), __privateSet(this, _h, 0), __privateSet(this, _d2, 0), __privateSet(this, _g, f2.create(n11)), __privateSet(this, _s, 0), __privateSet(this, _a2, 0), "function" == typeof g2 && __privateSet(this, _r, g2), "function" == typeof y2 ? (__privateSet(this, _n, y2), __privateSet(this, _y, [])) : (__privateSet(this, _n, void 0), __privateSet(this, _y, void 0)), __privateSet(this, _v, !!__privateGet(this, _r)), __privateSet(this, _S, !!__privateGet(this, _n)), this.noDisposeOnSet = !!b2, this.noUpdateTTL = !!m2, this.noDeleteOnFetchRejection = !!A2, this.allowStaleOnFetchRejection = !!I2, this.allowStaleOnFetchAbort = !!x2, this.ignoreFetchAbort = !!O2, 0 !== this.maxEntrySize) {
          if (0 !== __privateGet(this, _t) && !l2(__privateGet(this, _t))) throw TypeError("maxSize must be a positive integer if specified");
          if (!l2(this.maxEntrySize)) throw TypeError("maxEntrySize must be a positive integer if specified");
          __privateMethod(this, _e_instances, P_fn).call(this);
        }
        if (this.allowStale = !!d2, this.noDeleteOnStaleGet = !!k2, this.updateAgeOnGet = !!p2, this.updateAgeOnHas = !!h3, this.ttlResolution = l2(s3) || 0 === s3 ? s3 : 1, this.ttlAutopurge = !!c3, this.ttl = i5 || 0, this.ttl) {
          if (!l2(this.ttl)) throw TypeError("ttl must be a positive integer if specified");
          __privateMethod(this, _e_instances, T_fn).call(this);
        }
        if (0 === __privateGet(this, _e2) && 0 === this.ttl && 0 === __privateGet(this, _t)) throw TypeError("At least one of max, maxSize, or ttl is required");
        if (!this.ttlAutopurge && !__privateGet(this, _e2) && !__privateGet(this, _t)) {
          let t12 = "LRU_CACHE_UNBOUNDED";
          a2(t12) && (r10.add(t12), o10("TTL caching without ttlAutopurge, max, or maxSize can result in unbounded memory consumption.", "UnboundedCacheWarning", t12, _e3));
        }
      }
      static unsafeExposeInternals(e11) {
        return { starts: __privateGet(e11, _m), ttls: __privateGet(e11, __), sizes: __privateGet(e11, _b2), keyMap: __privateGet(e11, _l), keyList: __privateGet(e11, _u), valList: __privateGet(e11, _c2), next: __privateGet(e11, _f), prev: __privateGet(e11, _p), get head() {
          return __privateGet(e11, _h);
        }, get tail() {
          return __privateGet(e11, _d2);
        }, free: __privateGet(e11, _g), isBackgroundFetch: (t11) => {
          var _a3;
          return __privateMethod(_a3 = e11, _e_instances, E_fn).call(_a3, t11);
        }, backgroundFetch: (t11, r11, n11, o11) => {
          var _a3;
          return __privateMethod(_a3 = e11, _e_instances, A_fn).call(_a3, t11, r11, n11, o11);
        }, moveToTail: (t11) => {
          var _a3;
          return __privateMethod(_a3 = e11, _e_instances, k_fn).call(_a3, t11);
        }, indexes: (t11) => {
          var _a3;
          return __privateMethod(_a3 = e11, _e_instances, I_fn).call(_a3, t11);
        }, rindexes: (t11) => {
          var _a3;
          return __privateMethod(_a3 = e11, _e_instances, x_fn).call(_a3, t11);
        }, isStale: (t11) => {
          var _a3;
          return __privateGet(_a3 = e11, _O).call(_a3, t11);
        } };
      }
      get max() {
        return __privateGet(this, _e2);
      }
      get maxSize() {
        return __privateGet(this, _t);
      }
      get calculatedSize() {
        return __privateGet(this, _a2);
      }
      get size() {
        return __privateGet(this, _s);
      }
      get fetchMethod() {
        return __privateGet(this, _o);
      }
      get memoMethod() {
        return __privateGet(this, _i);
      }
      get dispose() {
        return __privateGet(this, _r);
      }
      get disposeAfter() {
        return __privateGet(this, _n);
      }
      getRemainingTTL(e11) {
        return __privateGet(this, _l).has(e11) ? 1 / 0 : 0;
      }
      *entries() {
        for (let e11 of __privateMethod(this, _e_instances, I_fn).call(this)) void 0 === __privateGet(this, _c2)[e11] || void 0 === __privateGet(this, _u)[e11] || __privateMethod(this, _e_instances, E_fn).call(this, __privateGet(this, _c2)[e11]) || (yield [__privateGet(this, _u)[e11], __privateGet(this, _c2)[e11]]);
      }
      *rentries() {
        for (let e11 of __privateMethod(this, _e_instances, x_fn).call(this)) void 0 === __privateGet(this, _c2)[e11] || void 0 === __privateGet(this, _u)[e11] || __privateMethod(this, _e_instances, E_fn).call(this, __privateGet(this, _c2)[e11]) || (yield [__privateGet(this, _u)[e11], __privateGet(this, _c2)[e11]]);
      }
      *keys() {
        for (let e11 of __privateMethod(this, _e_instances, I_fn).call(this)) {
          let t11 = __privateGet(this, _u)[e11];
          void 0 === t11 || __privateMethod(this, _e_instances, E_fn).call(this, __privateGet(this, _c2)[e11]) || (yield t11);
        }
      }
      *rkeys() {
        for (let e11 of __privateMethod(this, _e_instances, x_fn).call(this)) {
          let t11 = __privateGet(this, _u)[e11];
          void 0 === t11 || __privateMethod(this, _e_instances, E_fn).call(this, __privateGet(this, _c2)[e11]) || (yield t11);
        }
      }
      *values() {
        for (let e11 of __privateMethod(this, _e_instances, I_fn).call(this)) void 0 === __privateGet(this, _c2)[e11] || __privateMethod(this, _e_instances, E_fn).call(this, __privateGet(this, _c2)[e11]) || (yield __privateGet(this, _c2)[e11]);
      }
      *rvalues() {
        for (let e11 of __privateMethod(this, _e_instances, x_fn).call(this)) void 0 === __privateGet(this, _c2)[e11] || __privateMethod(this, _e_instances, E_fn).call(this, __privateGet(this, _c2)[e11]) || (yield __privateGet(this, _c2)[e11]);
      }
      [(_d = Symbol.iterator, _c = Symbol.toStringTag, _d)]() {
        return this.entries();
      }
      find(e11, t11 = {}) {
        for (let r11 of __privateMethod(this, _e_instances, I_fn).call(this)) {
          let n11 = __privateGet(this, _c2)[r11], o11 = __privateMethod(this, _e_instances, E_fn).call(this, n11) ? n11.__staleWhileFetching : n11;
          if (void 0 !== o11 && e11(o11, __privateGet(this, _u)[r11], this)) return this.get(__privateGet(this, _u)[r11], t11);
        }
      }
      forEach(e11, t11 = this) {
        for (let r11 of __privateMethod(this, _e_instances, I_fn).call(this)) {
          let n11 = __privateGet(this, _c2)[r11], o11 = __privateMethod(this, _e_instances, E_fn).call(this, n11) ? n11.__staleWhileFetching : n11;
          void 0 !== o11 && e11.call(t11, o11, __privateGet(this, _u)[r11], this);
        }
      }
      rforEach(e11, t11 = this) {
        for (let r11 of __privateMethod(this, _e_instances, x_fn).call(this)) {
          let n11 = __privateGet(this, _c2)[r11], o11 = __privateMethod(this, _e_instances, E_fn).call(this, n11) ? n11.__staleWhileFetching : n11;
          void 0 !== o11 && e11.call(t11, o11, __privateGet(this, _u)[r11], this);
        }
      }
      purgeStale() {
        let e11 = false;
        for (let t11 of __privateMethod(this, _e_instances, x_fn).call(this, { allowStale: true })) __privateGet(this, _O).call(this, t11) && (__privateMethod(this, _e_instances, C_fn).call(this, __privateGet(this, _u)[t11], "expire"), e11 = true);
        return e11;
      }
      info(e11) {
        let r11 = __privateGet(this, _l).get(e11);
        if (void 0 === r11) return;
        let n11 = __privateGet(this, _c2)[r11], o11 = __privateMethod(this, _e_instances, E_fn).call(this, n11) ? n11.__staleWhileFetching : n11;
        if (void 0 === o11) return;
        let i5 = { value: o11 };
        if (__privateGet(this, __) && __privateGet(this, _m)) {
          let e12 = __privateGet(this, __)[r11], n12 = __privateGet(this, _m)[r11];
          if (e12 && n12) {
            let r12 = e12 - (t10.now() - n12);
            i5.ttl = r12, i5.start = Date.now();
          }
        }
        return __privateGet(this, _b2) && (i5.size = __privateGet(this, _b2)[r11]), i5;
      }
      dump() {
        let e11 = [];
        for (let r11 of __privateMethod(this, _e_instances, I_fn).call(this, { allowStale: true })) {
          let n11 = __privateGet(this, _u)[r11], o11 = __privateGet(this, _c2)[r11], i5 = __privateMethod(this, _e_instances, E_fn).call(this, o11) ? o11.__staleWhileFetching : o11;
          if (void 0 === i5 || void 0 === n11) continue;
          let s3 = { value: i5 };
          if (__privateGet(this, __) && __privateGet(this, _m)) {
            s3.ttl = __privateGet(this, __)[r11];
            let e12 = t10.now() - __privateGet(this, _m)[r11];
            s3.start = Math.floor(Date.now() - e12);
          }
          __privateGet(this, _b2) && (s3.size = __privateGet(this, _b2)[r11]), e11.unshift([n11, s3]);
        }
        return e11;
      }
      load(e11) {
        for (let [r11, n11] of (this.clear(), e11)) {
          if (n11.start) {
            let e12 = Date.now() - n11.start;
            n11.start = t10.now() - e12;
          }
          this.set(r11, n11.value, n11);
        }
      }
      set(e11, t11, r11 = {}) {
        var _a3, _b3, _c3, _d3, _e4;
        if (void 0 === t11) return this.delete(e11), this;
        let { ttl: n11 = this.ttl, start: o11, noDisposeOnSet: i5 = this.noDisposeOnSet, sizeCalculation: s3 = this.sizeCalculation, status: a3 } = r11, { noUpdateTTL: l3 = this.noUpdateTTL } = r11, u3 = __privateGet(this, _B).call(this, e11, t11, r11.size || 0, s3);
        if (this.maxEntrySize && u3 > this.maxEntrySize) return a3 && (a3.set = "miss", a3.maxEntrySizeExceeded = true), __privateMethod(this, _e_instances, C_fn).call(this, e11, "set"), this;
        let c3 = 0 === __privateGet(this, _s) ? void 0 : __privateGet(this, _l).get(e11);
        if (void 0 === c3) c3 = 0 === __privateGet(this, _s) ? __privateGet(this, _d2) : 0 !== __privateGet(this, _g).length ? __privateGet(this, _g).pop() : __privateGet(this, _s) === __privateGet(this, _e2) ? __privateMethod(this, _e_instances, U_fn).call(this, false) : __privateGet(this, _s), __privateGet(this, _u)[c3] = e11, __privateGet(this, _c2)[c3] = t11, __privateGet(this, _l).set(e11, c3), __privateGet(this, _f)[__privateGet(this, _d2)] = c3, __privateGet(this, _p)[c3] = __privateGet(this, _d2), __privateSet(this, _d2, c3), __privateWrapper(this, _s)._++, __privateGet(this, _L).call(this, c3, u3, a3), a3 && (a3.set = "add"), l3 = false;
        else {
          __privateMethod(this, _e_instances, k_fn).call(this, c3);
          let r12 = __privateGet(this, _c2)[c3];
          if (t11 !== r12) {
            if (__privateGet(this, _w) && __privateMethod(this, _e_instances, E_fn).call(this, r12)) {
              r12.__abortController.abort(Error("replaced"));
              let { __staleWhileFetching: t12 } = r12;
              void 0 !== t12 && !i5 && (__privateGet(this, _v) && ((_a3 = __privateGet(this, _r)) == null ? void 0 : _a3.call(this, t12, e11, "set")), __privateGet(this, _S) && ((_b3 = __privateGet(this, _y)) == null ? void 0 : _b3.push([t12, e11, "set"])));
            } else i5 || (__privateGet(this, _v) && ((_c3 = __privateGet(this, _r)) == null ? void 0 : _c3.call(this, r12, e11, "set")), __privateGet(this, _S) && ((_d3 = __privateGet(this, _y)) == null ? void 0 : _d3.push([r12, e11, "set"])));
            if (__privateGet(this, _N).call(this, c3), __privateGet(this, _L).call(this, c3, u3, a3), __privateGet(this, _c2)[c3] = t11, a3) {
              a3.set = "replace";
              let e12 = r12 && __privateMethod(this, _e_instances, E_fn).call(this, r12) ? r12.__staleWhileFetching : r12;
              void 0 !== e12 && (a3.oldValue = e12);
            }
          } else a3 && (a3.set = "update");
        }
        if (0 === n11 || __privateGet(this, __) || __privateMethod(this, _e_instances, T_fn).call(this), __privateGet(this, __) && (l3 || __privateGet(this, _R).call(this, c3, n11, o11), a3 && __privateGet(this, _j).call(this, a3, c3)), !i5 && __privateGet(this, _S) && __privateGet(this, _y)) {
          let e12 = __privateGet(this, _y), t12;
          for (; t12 = e12 == null ? void 0 : e12.shift(); ) (_e4 = __privateGet(this, _n)) == null ? void 0 : _e4.call(this, ...t12);
        }
        return this;
      }
      pop() {
        var _a3;
        try {
          for (; __privateGet(this, _s); ) {
            let e11 = __privateGet(this, _c2)[__privateGet(this, _h)];
            if (__privateMethod(this, _e_instances, U_fn).call(this, true), __privateMethod(this, _e_instances, E_fn).call(this, e11)) {
              if (e11.__staleWhileFetching) return e11.__staleWhileFetching;
            } else if (void 0 !== e11) return e11;
          }
        } finally {
          if (__privateGet(this, _S) && __privateGet(this, _y)) {
            let e11 = __privateGet(this, _y), t11;
            for (; t11 = e11 == null ? void 0 : e11.shift(); ) (_a3 = __privateGet(this, _n)) == null ? void 0 : _a3.call(this, ...t11);
          }
        }
      }
      has(e11, t11 = {}) {
        let { updateAgeOnHas: r11 = this.updateAgeOnHas, status: n11 } = t11, o11 = __privateGet(this, _l).get(e11);
        if (void 0 !== o11) {
          let e12 = __privateGet(this, _c2)[o11];
          if (__privateMethod(this, _e_instances, E_fn).call(this, e12) && void 0 === e12.__staleWhileFetching) return false;
          if (!__privateGet(this, _O).call(this, o11)) return r11 && __privateGet(this, _M).call(this, o11), n11 && (n11.has = "hit", __privateGet(this, _j).call(this, n11, o11)), true;
          n11 && (n11.has = "stale", __privateGet(this, _j).call(this, n11, o11));
        } else n11 && (n11.has = "miss");
        return false;
      }
      peek(e11, t11 = {}) {
        let { allowStale: r11 = this.allowStale } = t11, n11 = __privateGet(this, _l).get(e11);
        if (void 0 === n11 || !r11 && __privateGet(this, _O).call(this, n11)) return;
        let o11 = __privateGet(this, _c2)[n11];
        return __privateMethod(this, _e_instances, E_fn).call(this, o11) ? o11.__staleWhileFetching : o11;
      }
      fetch(_0) {
        return __async(this, arguments, function* (e11, t11 = {}) {
          let { allowStale: r11 = this.allowStale, updateAgeOnGet: n11 = this.updateAgeOnGet, noDeleteOnStaleGet: o11 = this.noDeleteOnStaleGet, ttl: i5 = this.ttl, noDisposeOnSet: s3 = this.noDisposeOnSet, size: a3 = 0, sizeCalculation: l3 = this.sizeCalculation, noUpdateTTL: u3 = this.noUpdateTTL, noDeleteOnFetchRejection: c3 = this.noDeleteOnFetchRejection, allowStaleOnFetchRejection: f3 = this.allowStaleOnFetchRejection, ignoreFetchAbort: p2 = this.ignoreFetchAbort, allowStaleOnFetchAbort: h3 = this.allowStaleOnFetchAbort, context: d2, forceRefresh: g2 = false, status: y2, signal: b2 } = t11;
          if (!__privateGet(this, _w)) return y2 && (y2.fetch = "get"), this.get(e11, { allowStale: r11, updateAgeOnGet: n11, noDeleteOnStaleGet: o11, status: y2 });
          let m2 = { allowStale: r11, updateAgeOnGet: n11, noDeleteOnStaleGet: o11, ttl: i5, noDisposeOnSet: s3, size: a3, sizeCalculation: l3, noUpdateTTL: u3, noDeleteOnFetchRejection: c3, allowStaleOnFetchRejection: f3, allowStaleOnFetchAbort: h3, ignoreFetchAbort: p2, status: y2, signal: b2 }, _2 = __privateGet(this, _l).get(e11);
          if (void 0 === _2) {
            y2 && (y2.fetch = "miss");
            let t12 = __privateMethod(this, _e_instances, A_fn).call(this, e11, _2, m2, d2);
            return t12.__returned = t12;
          }
          {
            let t12 = __privateGet(this, _c2)[_2];
            if (__privateMethod(this, _e_instances, E_fn).call(this, t12)) {
              let e12 = r11 && void 0 !== t12.__staleWhileFetching;
              return y2 && (y2.fetch = "inflight", e12 && (y2.returnedStale = true)), e12 ? t12.__staleWhileFetching : t12.__returned = t12;
            }
            let o12 = __privateGet(this, _O).call(this, _2);
            if (!g2 && !o12) return y2 && (y2.fetch = "hit"), __privateMethod(this, _e_instances, k_fn).call(this, _2), n11 && __privateGet(this, _M).call(this, _2), y2 && __privateGet(this, _j).call(this, y2, _2), t12;
            let i6 = __privateMethod(this, _e_instances, A_fn).call(this, e11, _2, m2, d2), s4 = void 0 !== i6.__staleWhileFetching && r11;
            return y2 && (y2.fetch = o12 ? "stale" : "refresh", s4 && o12 && (y2.returnedStale = true)), s4 ? i6.__staleWhileFetching : i6.__returned = i6;
          }
        });
      }
      forceFetch(_0) {
        return __async(this, arguments, function* (e11, t11 = {}) {
          let r11 = yield this.fetch(e11, t11);
          if (void 0 === r11) throw Error("fetch() returned undefined");
          return r11;
        });
      }
      memo(e11, t11 = {}) {
        let r11 = __privateGet(this, _i);
        if (!r11) throw Error("no memoMethod provided to constructor");
        let _a3 = t11, { context: n11, forceRefresh: o11 } = _a3, i5 = __objRest(_a3, ["context", "forceRefresh"]), s3 = this.get(e11, i5);
        if (!o11 && void 0 !== s3) return s3;
        let a3 = r11(e11, s3, { options: i5, context: n11 });
        return this.set(e11, a3, i5), a3;
      }
      get(e11, t11 = {}) {
        let { allowStale: r11 = this.allowStale, updateAgeOnGet: n11 = this.updateAgeOnGet, noDeleteOnStaleGet: o11 = this.noDeleteOnStaleGet, status: i5 } = t11, s3 = __privateGet(this, _l).get(e11);
        if (void 0 !== s3) {
          let t12 = __privateGet(this, _c2)[s3], a3 = __privateMethod(this, _e_instances, E_fn).call(this, t12);
          return i5 && __privateGet(this, _j).call(this, i5, s3), __privateGet(this, _O).call(this, s3) ? (i5 && (i5.get = "stale"), a3 ? (i5 && r11 && void 0 !== t12.__staleWhileFetching && (i5.returnedStale = true), r11 ? t12.__staleWhileFetching : void 0) : (o11 || __privateMethod(this, _e_instances, C_fn).call(this, e11, "expire"), i5 && r11 && (i5.returnedStale = true), r11 ? t12 : void 0)) : (i5 && (i5.get = "hit"), a3 ? t12.__staleWhileFetching : (__privateMethod(this, _e_instances, k_fn).call(this, s3), n11 && __privateGet(this, _M).call(this, s3), t12));
        }
        i5 && (i5.get = "miss");
      }
      delete(e11) {
        return __privateMethod(this, _e_instances, C_fn).call(this, e11, "delete");
      }
      clear() {
        return __privateMethod(this, _e_instances, W_fn).call(this, "delete");
      }
    }, _e2 = new WeakMap(), _t = new WeakMap(), _r = new WeakMap(), _n = new WeakMap(), _o = new WeakMap(), _i = new WeakMap(), _s = new WeakMap(), _a2 = new WeakMap(), _l = new WeakMap(), _u = new WeakMap(), _c2 = new WeakMap(), _f = new WeakMap(), _p = new WeakMap(), _h = new WeakMap(), _d2 = new WeakMap(), _g = new WeakMap(), _y = new WeakMap(), _b2 = new WeakMap(), _m = new WeakMap(), __ = new WeakMap(), _v = new WeakMap(), _w = new WeakMap(), _S = new WeakMap(), _e_instances = new WeakSet(), T_fn = function() {
      let e11 = new c2(__privateGet(this, _e2)), r11 = new c2(__privateGet(this, _e2));
      __privateSet(this, __, e11), __privateSet(this, _m, r11), __privateSet(this, _R, (n12, o12, i5 = t10.now()) => {
        if (r11[n12] = 0 !== o12 ? i5 : 0, e11[n12] = o12, 0 !== o12 && this.ttlAutopurge) {
          let e12 = setTimeout(() => {
            __privateGet(this, _O).call(this, n12) && __privateMethod(this, _e_instances, C_fn).call(this, __privateGet(this, _u)[n12], "expire");
          }, o12 + 1);
          e12.unref && e12.unref();
        }
      }), __privateSet(this, _M, (n12) => {
        r11[n12] = 0 !== e11[n12] ? t10.now() : 0;
      }), __privateSet(this, _j, (t11, i5) => {
        if (e11[i5]) {
          let s3 = e11[i5], a3 = r11[i5];
          if (!s3 || !a3) return;
          t11.ttl = s3, t11.start = a3, t11.now = n11 || o11();
          let l3 = t11.now - a3;
          t11.remainingTTL = s3 - l3;
        }
      });
      let n11 = 0, o11 = () => {
        let e12 = t10.now();
        if (this.ttlResolution > 0) {
          n11 = e12;
          let t11 = setTimeout(() => n11 = 0, this.ttlResolution);
          t11.unref && t11.unref();
        }
        return e12;
      };
      this.getRemainingTTL = (t11) => {
        let i5 = __privateGet(this, _l).get(t11);
        if (void 0 === i5) return 0;
        let s3 = e11[i5], a3 = r11[i5];
        return s3 && a3 ? s3 - ((n11 || o11()) - a3) : 1 / 0;
      }, __privateSet(this, _O, (t11) => {
        let i5 = r11[t11], s3 = e11[t11];
        return !!s3 && !!i5 && (n11 || o11()) - i5 > s3;
      });
    }, _M = new WeakMap(), _j = new WeakMap(), _R = new WeakMap(), _O = new WeakMap(), P_fn = function() {
      let e11 = new c2(__privateGet(this, _e2));
      __privateSet(this, _a2, 0), __privateSet(this, _b2, e11), __privateSet(this, _N, (t11) => {
        __privateSet(this, _a2, __privateGet(this, _a2) - e11[t11]), e11[t11] = 0;
      }), __privateSet(this, _B, (e12, t11, r11, n11) => {
        if (__privateMethod(this, _e_instances, E_fn).call(this, t11)) return 0;
        if (!l2(r11)) {
          if (n11) {
            if ("function" != typeof n11) throw TypeError("sizeCalculation must be a function");
            if (!l2(r11 = n11(t11, e12))) throw TypeError("sizeCalculation return invalid (expect positive integer)");
          } else throw TypeError("invalid size value (must be positive integer). When maxSize or maxEntrySize is used, sizeCalculation or size must be set.");
        }
        return r11;
      }), __privateSet(this, _L, (t11, r11, n11) => {
        if (e11[t11] = r11, __privateGet(this, _t)) {
          let r12 = __privateGet(this, _t) - e11[t11];
          for (; __privateGet(this, _a2) > r12; ) __privateMethod(this, _e_instances, U_fn).call(this, true);
        }
        __privateSet(this, _a2, __privateGet(this, _a2) + e11[t11]), n11 && (n11.entrySize = r11, n11.totalCalculatedSize = __privateGet(this, _a2));
      });
    }, _N = new WeakMap(), _L = new WeakMap(), _B = new WeakMap(), I_fn = function* ({ allowStale: e11 = this.allowStale } = {}) {
      if (__privateGet(this, _s)) for (let t11 = __privateGet(this, _d2); !(!__privateMethod(this, _e_instances, D_fn).call(this, t11) || ((e11 || !__privateGet(this, _O).call(this, t11)) && (yield t11), t11 === __privateGet(this, _h))); ) t11 = __privateGet(this, _p)[t11];
    }, x_fn = function* ({ allowStale: e11 = this.allowStale } = {}) {
      if (__privateGet(this, _s)) for (let t11 = __privateGet(this, _h); !(!__privateMethod(this, _e_instances, D_fn).call(this, t11) || ((e11 || !__privateGet(this, _O).call(this, t11)) && (yield t11), t11 === __privateGet(this, _d2))); ) t11 = __privateGet(this, _f)[t11];
    }, D_fn = function(e11) {
      return void 0 !== e11 && __privateGet(this, _l).get(__privateGet(this, _u)[e11]) === e11;
    }, U_fn = function(e11) {
      var _a3, _b3;
      let t11 = __privateGet(this, _h), r11 = __privateGet(this, _u)[t11], n11 = __privateGet(this, _c2)[t11];
      return __privateGet(this, _w) && __privateMethod(this, _e_instances, E_fn).call(this, n11) ? n11.__abortController.abort(Error("evicted")) : (__privateGet(this, _v) || __privateGet(this, _S)) && (__privateGet(this, _v) && ((_a3 = __privateGet(this, _r)) == null ? void 0 : _a3.call(this, n11, r11, "evict")), __privateGet(this, _S) && ((_b3 = __privateGet(this, _y)) == null ? void 0 : _b3.push([n11, r11, "evict"]))), __privateGet(this, _N).call(this, t11), e11 && (__privateGet(this, _u)[t11] = void 0, __privateGet(this, _c2)[t11] = void 0, __privateGet(this, _g).push(t11)), 1 === __privateGet(this, _s) ? (__privateSet(this, _h, __privateSet(this, _d2, 0)), __privateGet(this, _g).length = 0) : __privateSet(this, _h, __privateGet(this, _f)[t11]), __privateGet(this, _l).delete(r11), __privateWrapper(this, _s)._--, t11;
    }, A_fn = function(e11, t11, r11, n11) {
      let o11 = void 0 === t11 ? void 0 : __privateGet(this, _c2)[t11];
      if (__privateMethod(this, _e_instances, E_fn).call(this, o11)) return o11;
      let s3 = new i4(), { signal: a3 } = r11;
      a3 == null ? void 0 : a3.addEventListener("abort", () => s3.abort(a3.reason), { signal: s3.signal });
      let l3 = { signal: s3.signal, options: r11, context: n11 }, u3 = (n12, o12 = false) => {
        let { aborted: i5 } = s3.signal, a4 = r11.ignoreFetchAbort && void 0 !== n12;
        return (r11.status && (i5 && !o12 ? (r11.status.fetchAborted = true, r11.status.fetchError = s3.signal.reason, a4 && (r11.status.fetchAbortIgnored = true)) : r11.status.fetchResolved = true), !i5 || a4 || o12) ? (__privateGet(this, _c2)[t11] === f3 && (void 0 === n12 ? f3.__staleWhileFetching ? __privateGet(this, _c2)[t11] = f3.__staleWhileFetching : __privateMethod(this, _e_instances, C_fn).call(this, e11, "fetch") : (r11.status && (r11.status.fetchUpdated = true), this.set(e11, n12, l3.options))), n12) : c3(s3.signal.reason);
      }, c3 = (n12) => {
        let { aborted: o12 } = s3.signal, i5 = o12 && r11.allowStaleOnFetchAbort, a4 = i5 || r11.allowStaleOnFetchRejection, l4 = a4 || r11.noDeleteOnFetchRejection;
        if (__privateGet(this, _c2)[t11] === f3 && (l4 && void 0 !== f3.__staleWhileFetching ? i5 || (__privateGet(this, _c2)[t11] = f3.__staleWhileFetching) : __privateMethod(this, _e_instances, C_fn).call(this, e11, "fetch")), a4) return r11.status && void 0 !== f3.__staleWhileFetching && (r11.status.returnedStale = true), f3.__staleWhileFetching;
        if (f3.__returned === f3) throw n12;
      };
      r11.status && (r11.status.fetchDispatched = true);
      let f3 = new Promise((t12, n12) => {
        var _a3;
        let i5 = (_a3 = __privateGet(this, _o)) == null ? void 0 : _a3.call(this, e11, o11, l3);
        i5 && i5 instanceof Promise && i5.then((e12) => t12(void 0 === e12 ? void 0 : e12), n12), s3.signal.addEventListener("abort", () => {
          (!r11.ignoreFetchAbort || r11.allowStaleOnFetchAbort) && (t12(void 0), r11.allowStaleOnFetchAbort && (t12 = (e12) => u3(e12, true)));
        });
      }).then(u3, (e12) => (r11.status && (r11.status.fetchRejected = true, r11.status.fetchError = e12), c3(e12))), p2 = Object.assign(f3, { __abortController: s3, __staleWhileFetching: o11, __returned: void 0 });
      return void 0 === t11 ? (this.set(e11, p2, __spreadProps(__spreadValues({}, l3.options), { status: void 0 })), t11 = __privateGet(this, _l).get(e11)) : __privateGet(this, _c2)[t11] = p2, p2;
    }, E_fn = function(e11) {
      return !!__privateGet(this, _w) && !!e11 && e11 instanceof Promise && e11.hasOwnProperty("__staleWhileFetching") && e11.__abortController instanceof i4;
    }, F_fn = function(e11, t11) {
      __privateGet(this, _p)[t11] = e11, __privateGet(this, _f)[e11] = t11;
    }, k_fn = function(e11) {
      e11 !== __privateGet(this, _d2) && (e11 === __privateGet(this, _h) ? __privateSet(this, _h, __privateGet(this, _f)[e11]) : __privateMethod(this, _e_instances, F_fn).call(this, __privateGet(this, _p)[e11], __privateGet(this, _f)[e11]), __privateMethod(this, _e_instances, F_fn).call(this, __privateGet(this, _d2), e11), __privateSet(this, _d2, e11));
    }, C_fn = function(e11, t11) {
      var _a3, _b3, _c3, _d3;
      let r11 = false;
      if (0 !== __privateGet(this, _s)) {
        let n11 = __privateGet(this, _l).get(e11);
        if (void 0 !== n11) {
          if (r11 = true, 1 === __privateGet(this, _s)) __privateMethod(this, _e_instances, W_fn).call(this, t11);
          else {
            __privateGet(this, _N).call(this, n11);
            let r12 = __privateGet(this, _c2)[n11];
            if (__privateMethod(this, _e_instances, E_fn).call(this, r12) ? r12.__abortController.abort(Error("deleted")) : (__privateGet(this, _v) || __privateGet(this, _S)) && (__privateGet(this, _v) && ((_a3 = __privateGet(this, _r)) == null ? void 0 : _a3.call(this, r12, e11, t11)), __privateGet(this, _S) && ((_b3 = __privateGet(this, _y)) == null ? void 0 : _b3.push([r12, e11, t11]))), __privateGet(this, _l).delete(e11), __privateGet(this, _u)[n11] = void 0, __privateGet(this, _c2)[n11] = void 0, n11 === __privateGet(this, _d2)) __privateSet(this, _d2, __privateGet(this, _p)[n11]);
            else if (n11 === __privateGet(this, _h)) __privateSet(this, _h, __privateGet(this, _f)[n11]);
            else {
              let e12 = __privateGet(this, _p)[n11];
              __privateGet(this, _f)[e12] = __privateGet(this, _f)[n11];
              let t12 = __privateGet(this, _f)[n11];
              __privateGet(this, _p)[t12] = __privateGet(this, _p)[n11];
            }
            __privateWrapper(this, _s)._--, __privateGet(this, _g).push(n11);
          }
        }
      }
      if (__privateGet(this, _S) && ((_c3 = __privateGet(this, _y)) == null ? void 0 : _c3.length)) {
        let e12 = __privateGet(this, _y), t12;
        for (; t12 = e12 == null ? void 0 : e12.shift(); ) (_d3 = __privateGet(this, _n)) == null ? void 0 : _d3.call(this, ...t12);
      }
      return r11;
    }, W_fn = function(e11) {
      var _a3, _b3, _c3;
      for (let t11 of __privateMethod(this, _e_instances, x_fn).call(this, { allowStale: true })) {
        let r11 = __privateGet(this, _c2)[t11];
        if (__privateMethod(this, _e_instances, E_fn).call(this, r11)) r11.__abortController.abort(Error("deleted"));
        else {
          let n11 = __privateGet(this, _u)[t11];
          __privateGet(this, _v) && ((_a3 = __privateGet(this, _r)) == null ? void 0 : _a3.call(this, r11, n11, e11)), __privateGet(this, _S) && ((_b3 = __privateGet(this, _y)) == null ? void 0 : _b3.push([r11, n11, e11]));
        }
      }
      if (__privateGet(this, _l).clear(), __privateGet(this, _c2).fill(void 0), __privateGet(this, _u).fill(void 0), __privateGet(this, __) && __privateGet(this, _m) && (__privateGet(this, __).fill(0), __privateGet(this, _m).fill(0)), __privateGet(this, _b2) && __privateGet(this, _b2).fill(0), __privateSet(this, _h, 0), __privateSet(this, _d2, 0), __privateGet(this, _g).length = 0, __privateSet(this, _a2, 0), __privateSet(this, _s, 0), __privateGet(this, _S) && __privateGet(this, _y)) {
        let e12 = __privateGet(this, _y), t11;
        for (; t11 = e12 == null ? void 0 : e12.shift(); ) (_c3 = __privateGet(this, _n)) == null ? void 0 : _c3.call(this, ...t11);
      }
    }, _e3);
    e10.LRUCache = h2;
  }), rt = l((e10) => {
    p(), e9(), e0(), Object.defineProperty(e10, "__esModule", { value: true }), e10.NumberAllocator = void 0;
    var t10 = class {
      constructor(e11, t11) {
        __publicField(this, "used");
        __publicField(this, "min");
        __publicField(this, "max");
        __publicField(this, "lowWaterMark");
        this.min = e11, this.max = t11, this.used = /* @__PURE__ */ new Set(), this.lowWaterMark = e11;
      }
      firstVacant() {
        if (this.used.size === this.max - this.min + 1) return null;
        for (let e11 = this.lowWaterMark; e11 <= this.max; e11++) if (!this.used.has(e11)) return e11;
        return null;
      }
      alloc() {
        if (this.used.size === this.max - this.min + 1) return null;
        for (let e11 = this.lowWaterMark; e11 <= this.max; e11++) if (!this.used.has(e11)) return this.used.add(e11), this.lowWaterMark = e11 + 1, e11;
        return null;
      }
      use(e11) {
        return !(e11 < this.min || e11 > this.max || this.used.has(e11)) && (this.used.add(e11), true);
      }
      free(e11) {
        e11 < this.min || e11 > this.max || (this.used.delete(e11), e11 < this.lowWaterMark && (this.lowWaterMark = e11));
      }
      clear() {
        this.used.clear(), this.lowWaterMark = this.min;
      }
    };
    e10.NumberAllocator = t10;
  }), rr = l((e10) => {
    p(), e9(), e0(), Object.defineProperty(e10, "__esModule", { value: true });
    var t10 = re(), r10 = rt(), n10 = class {
      constructor(e11) {
        __publicField(this, "aliasToTopic");
        __publicField(this, "topicToAlias");
        __publicField(this, "max");
        __publicField(this, "numberAllocator");
        __publicField(this, "length");
        e11 > 0 && (this.aliasToTopic = new t10.LRUCache({ max: e11 }), this.topicToAlias = {}, this.numberAllocator = new r10.NumberAllocator(1, e11), this.max = e11, this.length = 0);
      }
      put(e11, t11) {
        if (0 === t11 || t11 > this.max) return false;
        let r11 = this.aliasToTopic.get(t11);
        return r11 && delete this.topicToAlias[r11], this.aliasToTopic.set(t11, e11), this.topicToAlias[e11] = t11, this.numberAllocator.use(t11), this.length = this.aliasToTopic.size, true;
      }
      getTopicByAlias(e11) {
        return this.aliasToTopic.get(e11);
      }
      getAliasByTopic(e11) {
        let t11 = this.topicToAlias[e11];
        return "u" > typeof t11 && this.aliasToTopic.get(t11), t11;
      }
      clear() {
        this.aliasToTopic.clear(), this.topicToAlias = {}, this.numberAllocator.clear(), this.length = 0;
      }
      getLruAlias() {
        return this.numberAllocator.firstVacant() || [...this.aliasToTopic.keys()][this.aliasToTopic.size - 1];
      }
    };
    e10.default = n10;
  }), rn = l((e10) => {
    p(), e9(), e0();
    var t10 = e10 && e10.__importDefault || function(e11) {
      return e11 && e11.__esModule ? e11 : { default: e11 };
    };
    Object.defineProperty(e10, "__esModule", { value: true });
    var r10 = t7(), n10 = t10(rr()), o10 = t4();
    e10.default = (e11, t11, i4) => {
      e11.log("_handleConnack");
      let { options: s2 } = e11, a2 = 5 === s2.protocolVersion ? t11.reasonCode : t11.returnCode;
      if (e11.connackReceived) {
        let t12 = new o10.ErrorWithReasonCode("Protocol error: duplicate CONNACK on the same network connection", 130);
        i4 == null ? void 0 : i4.discardParsedPackets(), e11._cleanUp(true), e11.emit("error", t12);
        return;
      }
      if (e11.connackReceived = true, clearTimeout(e11.connackTimer), delete e11.topicAliasSend, e11._serverProperties = t11.properties, t11.properties && t11.properties.topicAliasMaximum) {
        if (t11.properties.topicAliasMaximum > 65535) {
          i4 == null ? void 0 : i4.discardParsedPackets(), e11._cleanUp(true), e11.emit("error", Error("topicAliasMaximum from broker is out of range"));
          return;
        }
        t11.properties.topicAliasMaximum > 0 && (e11.topicAliasSend = new n10.default(t11.properties.topicAliasMaximum));
      }
      if (0 === a2) e11.reconnecting = false, e11._onConnect(t11);
      else if (a2 > 0) {
        e11.log("_handleConnack :: connection refused with reason code %d", a2);
        let t12 = new o10.ErrorWithReasonCode(`Connection refused: ${r10.ReasonCodes[a2]}`, a2);
        i4 == null ? void 0 : i4.discardParsedPackets(), e11.reconnectSuppressed = true, e11._cleanUp(true);
        try {
          e11.emit("error", t12);
        } finally {
          s2.reconnectOnConnackError && (e11.reconnectSuppressed = false, e11._setupReconnect());
        }
      }
    };
  }), ro = l((e10) => {
    p(), e9(), e0(), Object.defineProperty(e10, "__esModule", { value: true }), e10.default = (e11, t10, r10) => {
      e11.log("handling pubrel packet");
      let n10 = "u" > typeof r10 ? r10 : e11.noop, { messageId: o10 } = t10, i4 = { cmd: "pubcomp", messageId: o10 };
      e11.incomingStore.get(t10, (t11, r11) => {
        t11 ? e11._sendPacket(i4, n10) : (e11.emit("message", r11.topic, r11.payload, r11), e11.handleMessage(r11, (t12) => {
          if (t12) return n10(t12);
          e11.incomingStore.del(r11, e11.noop), e11._releaseIncomingQoS2Publish(o10), e11._sendPacket(i4, n10);
        }));
      });
    };
  }), ri = l((e10) => {
    p(), e9(), e0();
    var t10 = e10 && e10.__importDefault || function(e11) {
      return e11 && e11.__esModule ? e11 : { default: e11 };
    };
    Object.defineProperty(e10, "__esModule", { value: true });
    var r10 = t10(t8()), n10 = t10(t9()), o10 = t10(rn()), i4 = t10(t7()), s2 = t10(ro()), a2 = t4(), l2 = (e11) => e11 < 128 ? 1 : e11 < 16384 ? 2 : e11 < 2097152 ? 3 : 4, u2 = (e11) => 1 + l2(e11) + e11;
    e10.default = (e11, t11, l3, c2) => {
      var _a;
      let { options: f2 } = e11, p2 = (_a = f2.properties) == null ? void 0 : _a.maximumPacketSize, h2 = u2(t11.length);
      if (5 === f2.protocolVersion && p2 && p2 < h2) return e11.log("_handlePacket :: %s packet of %d bytes exceeds the advertised maximumPacketSize %d", t11.cmd, h2, p2), c2 == null ? void 0 : c2.discardParsedPackets(), e11._cleanUp(true), l3(), e11.emit("error", new a2.ErrorWithReasonCode(`exceeding packets size ${t11.cmd}: ${h2} bytes, maximumPacketSize is ${p2}`, 149)), e11;
      switch (e11.log("_handlePacket :: emitting packetreceive"), e11.emit("packetreceive", t11), t11.cmd) {
        case "publish":
          (0, r10.default)(e11, t11, l3, c2);
          break;
        case "puback":
        case "pubrec":
        case "pubcomp":
        case "suback":
        case "unsuback":
          e11.reschedulePing();
          try {
            (0, i4.default)(e11, t11);
          } finally {
            l3();
          }
          break;
        case "pubrel":
          e11.reschedulePing(), (0, s2.default)(e11, t11, l3);
          break;
        case "connack":
          try {
            (0, o10.default)(e11, t11, c2);
          } finally {
            l3();
          }
          break;
        case "auth":
          e11.reschedulePing();
          try {
            (0, n10.default)(e11, t11, c2);
          } finally {
            l3();
          }
          break;
        case "pingresp":
          e11.log("_handlePacket :: received pingresp"), e11.reschedulePing(true), l3();
          break;
        case "disconnect":
          e11.emit("disconnect", t11), l3();
          break;
        default:
          e11.log("_handlePacket :: unknown command"), l3();
      }
    };
  }), rs = l((e10) => {
    p(), e9(), e0(), Object.defineProperty(e10, "__esModule", { value: true }), e10.default = class {
      constructor() {
        __publicField(this, "nextId");
        this.nextId = Math.max(1, Math.floor(65535 * Math.random()));
      }
      allocate() {
        let e11 = this.nextId++;
        return 65536 === this.nextId && (this.nextId = 1), e11;
      }
      getLastAllocated() {
        return 1 === this.nextId ? 65535 : this.nextId - 1;
      }
      register(e11) {
        return true;
      }
      deallocate(e11) {
      }
      clear() {
      }
    };
  }), ra = l((e10) => {
    p(), e9(), e0(), Object.defineProperty(e10, "__esModule", { value: true }), e10.default = class {
      constructor(e11) {
        __publicField(this, "aliasToTopic");
        __publicField(this, "max");
        __publicField(this, "length");
        this.aliasToTopic = {}, this.max = e11;
      }
      put(e11, t10) {
        return 0 !== t10 && !(t10 > this.max) && (this.aliasToTopic[t10] = e11, this.length = Object.keys(this.aliasToTopic).length, true);
      }
      getTopicByAlias(e11) {
        return this.aliasToTopic[e11];
      }
      clear() {
        this.aliasToTopic = {};
      }
    };
  }), rl = l((e10) => {
    p(), e9(), e0();
    var t10 = e10 && e10.__importDefault || function(e11) {
      return e11 && e11.__esModule ? e11 : { default: e11 };
    };
    Object.defineProperty(e10, "__esModule", { value: true }), e10.TypedEventEmitter = void 0;
    var r10 = t10((ty(), f(tn))), n10 = t4(), o10 = class {
    };
    e10.TypedEventEmitter = o10, (0, n10.applyMixin)(o10, r10.default);
  }), ru = l((e10, t10) => {
    var n10, o10;
    p(), e9(), e0(), n10 = e10, o10 = function(e11) {
      var t11, r10 = void 0 === Number.MAX_SAFE_INTEGER ? 9007199254740991 : Number.MAX_SAFE_INTEGER, n11 = /* @__PURE__ */ new WeakMap(), o11 = (t11 = function(e12, t12) {
        return n11.set(e12, t12), t12;
      }, function(e12) {
        var o12 = n11.get(e12), i4 = void 0 === o12 ? e12.size : o12 < 1073741824 ? o12 + 1 : 0;
        if (!e12.has(i4)) return t11(e12, i4);
        if (e12.size < 536870912) {
          for (; e12.has(i4); ) i4 = Math.floor(1073741824 * Math.random());
          return t11(e12, i4);
        }
        if (e12.size > r10) throw Error("Congratulations, you created a collection of unique numbers which uses all available integers!");
        for (; e12.has(i4); ) i4 = Math.floor(Math.random() * r10);
        return t11(e12, i4);
      });
      e11.addUniqueNumber = function(e12) {
        var t12 = o11(e12);
        return e12.add(t12), t12;
      }, e11.generateUniqueNumber = o11;
    }, "object" == typeof e10 && "u" > typeof t10 ? o10(e10) : "function" == typeof define && r.amdO ? define(["exports"], o10) : o10((n10 = "u" > typeof globalThis ? globalThis : n10 || self).fastUniqueNumbers = {});
  }), rc = l((e10, t10) => {
    function r10(e11) {
      return t10.exports = r10 = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e12) {
        return typeof e12;
      } : function(e12) {
        return e12 && "function" == typeof Symbol && e12.constructor === Symbol && e12 !== Symbol.prototype ? "symbol" : typeof e12;
      }, t10.exports.__esModule = true, t10.exports.default = t10.exports, r10(e11);
    }
    p(), e9(), e0(), t10.exports = r10, t10.exports.__esModule = true, t10.exports.default = t10.exports;
  }), rf = l((e10, t10) => {
    p(), e9(), e0();
    var r10 = rc().default;
    t10.exports = function(e11, t11) {
      if ("object" != r10(e11) || !e11) return e11;
      var n10 = e11[Symbol.toPrimitive];
      if (void 0 !== n10) {
        var o10 = n10.call(e11, t11 || "default");
        if ("object" != r10(o10)) return o10;
        throw TypeError("@@toPrimitive must return a primitive value.");
      }
      return ("string" === t11 ? String : Number)(e11);
    }, t10.exports.__esModule = true, t10.exports.default = t10.exports;
  }), rp = l((e10, t10) => {
    p(), e9(), e0();
    var r10 = rc().default, n10 = rf();
    t10.exports = function(e11) {
      var t11 = n10(e11, "string");
      return "symbol" == r10(t11) ? t11 : t11 + "";
    }, t10.exports.__esModule = true, t10.exports.default = t10.exports;
  }), rh = l((e10, t10) => {
    p(), e9(), e0();
    var r10 = rp();
    t10.exports = function(e11, t11, n10) {
      return (t11 = r10(t11)) in e11 ? Object.defineProperty(e11, t11, { value: n10, enumerable: true, configurable: true, writable: true }) : e11[t11] = n10, e11;
    }, t10.exports.__esModule = true, t10.exports.default = t10.exports;
  }), rd = l((e10, t10) => {
    p(), e9(), e0(), t10.exports = function(e11) {
      if (Array.isArray(e11)) return e11;
    }, t10.exports.__esModule = true, t10.exports.default = t10.exports;
  }), rg = l((e10, t10) => {
    p(), e9(), e0(), t10.exports = function(e11, t11) {
      var r10 = null == e11 ? null : "u" > typeof Symbol && e11[Symbol.iterator] || e11["@@iterator"];
      if (null != r10) {
        var n10, o10, i4, s2, a2 = [], l2 = true, u2 = false;
        try {
          if (i4 = (r10 = r10.call(e11)).next, 0 === t11) {
            if (Object(r10) !== r10) return;
            l2 = false;
          } else for (; !(l2 = (n10 = i4.call(r10)).done) && (a2.push(n10.value), a2.length !== t11); l2 = true) ;
        } catch (e12) {
          u2 = true, o10 = e12;
        } finally {
          try {
            if (!l2 && null != r10.return && (s2 = r10.return(), Object(s2) !== s2)) return;
          } finally {
            if (u2) throw o10;
          }
        }
        return a2;
      }
    }, t10.exports.__esModule = true, t10.exports.default = t10.exports;
  }), ry = l((e10, t10) => {
    p(), e9(), e0(), t10.exports = function(e11, t11) {
      (null == t11 || t11 > e11.length) && (t11 = e11.length);
      for (var r10 = 0, n10 = Array(t11); r10 < t11; r10++) n10[r10] = e11[r10];
      return n10;
    }, t10.exports.__esModule = true, t10.exports.default = t10.exports;
  }), rb = l((e10, t10) => {
    p(), e9(), e0();
    var r10 = ry();
    t10.exports = function(e11, t11) {
      if (e11) {
        if ("string" == typeof e11) return r10(e11, t11);
        var n10 = {}.toString.call(e11).slice(8, -1);
        return "Object" === n10 && e11.constructor && (n10 = e11.constructor.name), "Map" === n10 || "Set" === n10 ? Array.from(e11) : "Arguments" === n10 || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n10) ? r10(e11, t11) : void 0;
      }
    }, t10.exports.__esModule = true, t10.exports.default = t10.exports;
  }), rm = l((e10, t10) => {
    p(), e9(), e0(), t10.exports = function() {
      throw TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
    }, t10.exports.__esModule = true, t10.exports.default = t10.exports;
  }), r_ = l((e10, t10) => {
    p(), e9(), e0();
    var r10 = rd(), n10 = rg(), o10 = rb(), i4 = rm();
    t10.exports = function(e11, t11) {
      return r10(e11) || n10(e11, t11) || o10(e11, t11) || i4();
    }, t10.exports.__esModule = true, t10.exports.default = t10.exports;
  }), rv = l((e10, t10) => {
    function r10(e11, t11, r11, n10, o10, i4, s2) {
      try {
        var a2 = e11[i4](s2), l2 = a2.value;
      } catch (e12) {
        return void r11(e12);
      }
      a2.done ? t11(l2) : Promise.resolve(l2).then(n10, o10);
    }
    p(), e9(), e0(), t10.exports = function(e11) {
      return function() {
        var t11 = this, n10 = arguments;
        return new Promise(function(o10, i4) {
          var s2 = e11.apply(t11, n10);
          function a2(e12) {
            r10(s2, o10, i4, a2, l2, "next", e12);
          }
          function l2(e12) {
            r10(s2, o10, i4, a2, l2, "throw", e12);
          }
          a2(void 0);
        });
      };
    }, t10.exports.__esModule = true, t10.exports.default = t10.exports;
  }), rw = l((e10, t10) => {
    p(), e9(), e0(), t10.exports = function(e11, t11) {
      this.v = e11, this.k = t11;
    }, t10.exports.__esModule = true, t10.exports.default = t10.exports;
  }), rS = l((e10, t10) => {
    function r10(e11, n10, o10, i4) {
      var s2 = Object.defineProperty;
      try {
        s2({}, "", {});
      } catch (e12) {
        s2 = 0;
      }
      t10.exports = r10 = function(e12, t11, n11, o11) {
        function i5(t12, n12) {
          r10(e12, t12, function(e13) {
            return this._invoke(t12, n12, e13);
          });
        }
        t11 ? s2 ? s2(e12, t11, { value: n11, enumerable: !o11, configurable: !o11, writable: !o11 }) : e12[t11] = n11 : (i5("next", 0), i5("throw", 1), i5("return", 2));
      }, t10.exports.__esModule = true, t10.exports.default = t10.exports, r10(e11, n10, o10, i4);
    }
    p(), e9(), e0(), t10.exports = r10, t10.exports.__esModule = true, t10.exports.default = t10.exports;
  }), rE = l((e10, t10) => {
    p(), e9(), e0();
    var r10 = rS();
    function n10() {
      var e11, o10, i4 = "function" == typeof Symbol ? Symbol : {}, s2 = i4.iterator || "@@iterator", a2 = i4.toStringTag || "@@toStringTag";
      function l2(t11, n11, i5, s3) {
        var a3 = Object.create((n11 && n11.prototype instanceof c2 ? n11 : c2).prototype);
        return r10(a3, "_invoke", (function(t12, r11, n12) {
          var i6, s4, a4, l3 = 0, c3 = n12 || [], f3 = false, p3 = { p: 0, n: 0, v: e11, a: h3, f: h3.bind(e11, 4), d: function(t13, r12) {
            return i6 = t13, s4 = 0, a4 = e11, p3.n = r12, u2;
          } };
          function h3(t13, r12) {
            for (s4 = t13, a4 = r12, o10 = 0; !f3 && l3 && !n13 && o10 < c3.length; o10++) {
              var n13, i7 = c3[o10], h4 = p3.p, d3 = i7[2];
              t13 > 3 ? (n13 = d3 === r12) && (a4 = i7[(s4 = i7[4]) ? 5 : (s4 = 3, 3)], i7[4] = i7[5] = e11) : i7[0] <= h4 && ((n13 = t13 < 2 && h4 < i7[1]) ? (s4 = 0, p3.v = r12, p3.n = i7[1]) : h4 < d3 && (n13 = t13 < 3 || i7[0] > r12 || r12 > d3) && (i7[4] = t13, i7[5] = r12, p3.n = d3, s4 = 0));
            }
            if (n13 || t13 > 1) return u2;
            throw f3 = true, r12;
          }
          return function(n13, c4, d3) {
            if (l3 > 1) throw TypeError("Generator is already running");
            for (f3 && 1 === c4 && h3(c4, d3), s4 = c4, a4 = d3; (o10 = s4 < 2 ? e11 : a4) || !f3; ) {
              i6 || (s4 ? s4 < 3 ? (s4 > 1 && (p3.n = -1), h3(s4, a4)) : p3.n = a4 : p3.v = a4);
              try {
                if (l3 = 2, i6) {
                  if (s4 || (n13 = "next"), o10 = i6[n13]) {
                    if (!(o10 = o10.call(i6, a4))) throw TypeError("iterator result is not an object");
                    if (!o10.done) return o10;
                    a4 = o10.value, s4 < 2 && (s4 = 0);
                  } else 1 === s4 && (o10 = i6.return) && o10.call(i6), s4 < 2 && (a4 = TypeError("The iterator does not provide a '" + n13 + "' method"), s4 = 1);
                  i6 = e11;
                } else if ((o10 = (f3 = p3.n < 0) ? a4 : t12.call(r11, p3)) !== u2) break;
              } catch (t13) {
                i6 = e11, s4 = 1, a4 = t13;
              } finally {
                l3 = 1;
              }
            }
            return { value: o10, done: f3 };
          };
        })(t11, i5, s3), true), a3;
      }
      var u2 = {};
      function c2() {
      }
      function f2() {
      }
      function p2() {
      }
      o10 = Object.getPrototypeOf;
      var h2 = [][s2] ? o10(o10([][s2]())) : (r10(o10 = {}, s2, function() {
        return this;
      }), o10), d2 = p2.prototype = c2.prototype = Object.create(h2);
      function g2(e12) {
        return Object.setPrototypeOf ? Object.setPrototypeOf(e12, p2) : (e12.__proto__ = p2, r10(e12, a2, "GeneratorFunction")), e12.prototype = Object.create(d2), e12;
      }
      return f2.prototype = p2, r10(d2, "constructor", p2), r10(p2, "constructor", f2), f2.displayName = "GeneratorFunction", r10(p2, a2, "GeneratorFunction"), r10(d2), r10(d2, a2, "Generator"), r10(d2, s2, function() {
        return this;
      }), r10(d2, "toString", function() {
        return "[object Generator]";
      }), (t10.exports = n10 = function() {
        return { w: l2, m: g2 };
      }, t10.exports.__esModule = true, t10.exports.default = t10.exports)();
    }
    t10.exports = n10, t10.exports.__esModule = true, t10.exports.default = t10.exports;
  }), rA = l((e10, t10) => {
    p(), e9(), e0();
    var r10 = rw(), n10 = rS();
    t10.exports = function e11(t11, o10) {
      var i4;
      this.next || (n10(e11.prototype), n10(e11.prototype, "function" == typeof Symbol && Symbol.asyncIterator || "@asyncIterator", function() {
        return this;
      })), n10(this, "_invoke", function(e12, n11, s2) {
        function a2() {
          return new o10(function(n12, i5) {
            (function e13(n13, i6, s3, a3) {
              try {
                var l2 = t11[n13](i6), u2 = l2.value;
                return u2 instanceof r10 ? o10.resolve(u2.v).then(function(t12) {
                  e13("next", t12, s3, a3);
                }, function(t12) {
                  e13("throw", t12, s3, a3);
                }) : o10.resolve(u2).then(function(e14) {
                  l2.value = e14, s3(l2);
                }, function(t12) {
                  return e13("throw", t12, s3, a3);
                });
              } catch (e14) {
                a3(e14);
              }
            })(e12, s2, n12, i5);
          });
        }
        return i4 = i4 ? i4.then(a2, a2) : a2();
      }, true);
    }, t10.exports.__esModule = true, t10.exports.default = t10.exports;
  }), rk = l((e10, t10) => {
    p(), e9(), e0();
    var r10 = rE(), n10 = rA();
    t10.exports = function(e11, t11, o10, i4, s2) {
      return new n10(r10().w(e11, t11, o10, i4), s2 || Promise);
    }, t10.exports.__esModule = true, t10.exports.default = t10.exports;
  }), rI = l((e10, t10) => {
    p(), e9(), e0();
    var r10 = rk();
    t10.exports = function(e11, t11, n10, o10, i4) {
      var s2 = r10(e11, t11, n10, o10, i4);
      return s2.next().then(function(e12) {
        return e12.done ? e12.value : s2.next();
      });
    }, t10.exports.__esModule = true, t10.exports.default = t10.exports;
  }), rx = l((e10, t10) => {
    p(), e9(), e0(), t10.exports = function(e11) {
      var t11 = Object(e11), r10 = [];
      for (var n10 in t11) r10.unshift(n10);
      return function e12() {
        for (; r10.length; ) if ((n10 = r10.pop()) in t11) return e12.value = n10, e12.done = false, e12;
        return e12.done = true, e12;
      };
    }, t10.exports.__esModule = true, t10.exports.default = t10.exports;
  }), rO = l((e10, t10) => {
    p(), e9(), e0();
    var r10 = rc().default;
    t10.exports = function(e11) {
      if (null != e11) {
        var t11 = e11["function" == typeof Symbol && Symbol.iterator || "@@iterator"], n10 = 0;
        if (t11) return t11.call(e11);
        if ("function" == typeof e11.next) return e11;
        if (!isNaN(e11.length)) return { next: function() {
          return e11 && n10 >= e11.length && (e11 = void 0), { value: e11 && e11[n10++], done: !e11 };
        } };
      }
      throw TypeError(r10(e11) + " is not iterable");
    }, t10.exports.__esModule = true, t10.exports.default = t10.exports;
  }), rP = l((e10, t10) => {
    p(), e9(), e0();
    var r10 = rw(), n10 = rE(), o10 = rI(), i4 = rk(), s2 = rA(), a2 = rx(), l2 = rO();
    function u2() {
      var e11 = n10(), c2 = e11.m(u2), f2 = (Object.getPrototypeOf ? Object.getPrototypeOf(c2) : c2.__proto__).constructor;
      function p2(e12) {
        var t11 = "function" == typeof e12 && e12.constructor;
        return !!t11 && (t11 === f2 || "GeneratorFunction" === (t11.displayName || t11.name));
      }
      var h2 = { throw: 1, return: 2, break: 3, continue: 3 };
      function d2(e12) {
        var t11, r11;
        return function(n11) {
          t11 || (t11 = { stop: function() {
            return r11(n11.a, 2);
          }, catch: function() {
            return n11.v;
          }, abrupt: function(e13, t12) {
            return r11(n11.a, h2[e13], t12);
          }, delegateYield: function(e13, o11, i5) {
            return t11.resultName = o11, r11(n11.d, l2(e13), i5);
          }, finish: function(e13) {
            return r11(n11.f, e13);
          } }, r11 = function(e13, r12, o11) {
            n11.p = t11.prev, n11.n = t11.next;
            try {
              return e13(r12, o11);
            } finally {
              t11.next = n11.n;
            }
          }), t11.resultName && (t11[t11.resultName] = n11.v, t11.resultName = void 0), t11.sent = n11.v, t11.next = n11.n;
          try {
            return e12.call(this, t11);
          } finally {
            n11.p = t11.prev, n11.n = t11.next;
          }
        };
      }
      return (t10.exports = u2 = function() {
        return { wrap: function(t11, r11, n11, o11) {
          return e11.w(d2(t11), r11, n11, o11 && o11.reverse());
        }, isGeneratorFunction: p2, mark: e11.m, awrap: function(e12, t11) {
          return new r10(e12, t11);
        }, AsyncIterator: s2, async: function(e12, t11, r11, n11, s3) {
          return (p2(t11) ? i4 : o10)(d2(e12), t11, r11, n11, s3);
        }, keys: a2, values: l2 };
      }, t10.exports.__esModule = true, t10.exports.default = t10.exports)();
    }
    t10.exports = u2, t10.exports.__esModule = true, t10.exports.default = t10.exports;
  }), rT = l((e10, t10) => {
    p(), e9(), e0();
    var r10 = rP()();
    t10.exports = r10;
    try {
      regeneratorRuntime = r10;
    } catch (e11) {
      "object" == typeof globalThis ? globalThis.regeneratorRuntime = r10 : Function("r", "regeneratorRuntime = r")(r10);
    }
  }), rR = l((e10, t10) => {
    var n10, o10;
    p(), e9(), e0(), n10 = e10, o10 = function(e11, t11, r10, n11, o11, i4) {
      function s2(e12, t12) {
        var r11 = Object.keys(e12);
        if (Object.getOwnPropertySymbols) {
          var n12 = Object.getOwnPropertySymbols(e12);
          t12 && (n12 = n12.filter(function(t13) {
            return Object.getOwnPropertyDescriptor(e12, t13).enumerable;
          })), r11.push.apply(r11, n12);
        }
        return r11;
      }
      function a2(e12) {
        for (var t12 = 1; t12 < arguments.length; t12++) {
          var n12 = null != arguments[t12] ? arguments[t12] : {};
          t12 % 2 ? s2(Object(n12), true).forEach(function(t13) {
            r10(e12, t13, n12[t13]);
          }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e12, Object.getOwnPropertyDescriptors(n12)) : s2(Object(n12)).forEach(function(t13) {
            Object.defineProperty(e12, t13, Object.getOwnPropertyDescriptor(n12, t13));
          });
        }
        return e12;
      }
      function l2(e12, t12) {
        var r11 = Object.keys(e12);
        if (Object.getOwnPropertySymbols) {
          var n12 = Object.getOwnPropertySymbols(e12);
          t12 && (n12 = n12.filter(function(t13) {
            return Object.getOwnPropertyDescriptor(e12, t13).enumerable;
          })), r11.push.apply(r11, n12);
        }
        return r11;
      }
      function u2(e12) {
        for (var t12 = 1; t12 < arguments.length; t12++) {
          var n12 = null != arguments[t12] ? arguments[t12] : {};
          t12 % 2 ? l2(Object(n12), true).forEach(function(t13) {
            r10(e12, t13, n12[t13]);
          }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e12, Object.getOwnPropertyDescriptors(n12)) : l2(Object(n12)).forEach(function(t13) {
            Object.defineProperty(e12, t13, Object.getOwnPropertyDescriptor(n12, t13));
          });
        }
        return e12;
      }
      var c2, f2, p2, h2, d2, g2, y2 = (c2 = /* @__PURE__ */ new WeakMap(), p2 = function(e12) {
        if (c2.has(e12)) return c2.get(e12);
        var t12 = /* @__PURE__ */ new Map();
        return c2.set(e12, t12), t12;
      }, f2 = /* @__PURE__ */ new WeakMap(), h2 = function(e12) {
        return u2(u2({}, e12), {}, { connect: function(e13) {
          var t12 = e13.call;
          return o11(i4.mark(function e14() {
            var r11, n12, o12, s3;
            return i4.wrap(function(e15) {
              for (; ; ) switch (e15.prev = e15.next) {
                case 0:
                  return n12 = (r11 = new MessageChannel()).port1, o12 = r11.port2, e15.next = 1, t12("connect", { port: n12 }, [n12]);
                case 1:
                  return s3 = e15.sent, f2.set(o12, s3), e15.abrupt("return", o12);
                case 2:
                case "end":
                  return e15.stop();
              }
            }, e14);
          }));
        }, disconnect: function(e13) {
          var t12, r11 = e13.call;
          return t12 = o11(i4.mark(function e14(t13) {
            var n12;
            return i4.wrap(function(e15) {
              for (; ; ) switch (e15.prev = e15.next) {
                case 0:
                  if (void 0 !== (n12 = f2.get(t13))) {
                    e15.next = 1;
                    break;
                  }
                  throw Error("The given port is not connected.");
                case 1:
                  return e15.next = 2, r11("disconnect", { portId: n12 });
                case 2:
                case "end":
                  return e15.stop();
              }
            }, e14);
          })), function(e14) {
            return t12.apply(this, arguments);
          };
        }, isSupported: function(e13) {
          var t12 = e13.call;
          return function() {
            return t12("isSupported");
          };
        } });
      }, d2 = t11.generateUniqueNumber, g2 = function(e12) {
        return "function" == typeof e12.start;
      }, function(e12) {
        var t12 = h2(e12);
        return function(e13) {
          var o12 = p2(e13);
          e13.addEventListener("message", function(e14) {
            var t13 = e14.data, r11 = t13.id;
            if (null !== r11 && o12.has(r11)) {
              var n12 = o12.get(r11), i6 = n12.reject, s4 = n12.resolve;
              o12.delete(r11), void 0 === t13.error ? s4(t13.result) : i6(Error(t13.error.message));
            }
          }), g2(e13) && e13.start();
          for (var i5 = function(t13) {
            var r11 = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null, n12 = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
            return new Promise(function(i6, s4) {
              var a3 = d2(o12);
              o12.set(a3, { reject: s4, resolve: i6 }), null === r11 ? e13.postMessage({ id: a3, method: t13 }, n12) : e13.postMessage({ id: a3, method: t13, params: r11 }, n12);
            });
          }, s3 = function(t13, r11) {
            var n12 = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
            e13.postMessage({ id: null, method: t13, params: r11 }, n12);
          }, l3 = {}, u3 = 0, c3 = Object.entries(t12); u3 < c3.length; u3++) {
            var f3 = n11(c3[u3], 2), h3 = f3[0], y3 = f3[1];
            l3 = a2(a2({}, l3), {}, r10({}, h3, y3({ call: i5, notify: s3 })));
          }
          return a2({}, l3);
        };
      });
      e11.createBroker = y2;
    }, "object" == typeof e10 && "u" > typeof t10 ? o10(e10, ru(), rh(), r_(), rv(), rT()) : "function" == typeof define && r.amdO ? define(["exports", "fast-unique-numbers", "@babel/runtime/helpers/defineProperty", "@babel/runtime/helpers/slicedToArray", "@babel/runtime/helpers/asyncToGenerator", "@babel/runtime/regenerator"], o10) : o10((n10 = "u" > typeof globalThis ? globalThis : n10 || self).brokerFactory = {}, n10.fastUniqueNumbers, n10._defineProperty, n10._slicedToArray, n10._asyncToGenerator, n10._regeneratorRuntime);
  }), rC = l((e10, t10) => {
    var n10, o10;
    p(), e9(), e0(), n10 = e10, o10 = function(e11, t11, r10, n11) {
      var o11, i4, s2 = /* @__PURE__ */ new Map([[0, null]]), a2 = /* @__PURE__ */ new Map([[0, null]]), l2 = (o11 = r10.generateUniqueNumber, function(e12) {
        return function(t12) {
          for (var r11 = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0, n12 = arguments.length, i5 = Array(n12 > 2 ? n12 - 2 : 0), a3 = 2; a3 < n12; a3++) i5[a3 - 2] = arguments[a3];
          var l3 = /* @__PURE__ */ Symbol(), u3 = o11(s2);
          s2.set(u3, l3);
          var c3 = function() {
            return e12(r11, u3).then(function() {
              var e13 = s2.get(u3);
              if (void 0 === e13) throw Error("The timer is in an undefined state.");
              e13 === l3 && (t12.apply(void 0, i5), s2.get(u3) === l3 && c3());
            });
          };
          return c3(), u3;
        };
      }), u2 = (i4 = r10.generateUniqueNumber, function(e12) {
        return function(t12) {
          for (var r11 = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0, n12 = arguments.length, o12 = Array(n12 > 2 ? n12 - 2 : 0), s3 = 2; s3 < n12; s3++) o12[s3 - 2] = arguments[s3];
          var l3 = /* @__PURE__ */ Symbol(), u3 = i4(a2);
          return a2.set(u3, l3), e12(r11, u3).then(function() {
            var e13 = a2.get(u3);
            if (void 0 === e13) throw Error("The timer is in an undefined state.");
            e13 === l3 && (a2.delete(u3), t12.apply(void 0, o12));
          }), u3;
        };
      }), c2 = t11.createBroker({ clearInterval: function(e12) {
        var t12, r11 = e12.call;
        return t12 = function(e13) {
          return r11("clear", { timerId: e13, timerType: "interval" });
        }, function(e13) {
          "symbol" === n11(s2.get(e13)) && (s2.set(e13, null), t12(e13).then(function() {
            s2.delete(e13);
          }));
        };
      }, clearTimeout: function(e12) {
        var t12, r11 = e12.call;
        return t12 = function(e13) {
          return r11("clear", { timerId: e13, timerType: "timeout" });
        }, function(e13) {
          "symbol" === n11(a2.get(e13)) && (a2.set(e13, null), t12(e13).then(function() {
            a2.delete(e13);
          }));
        };
      }, setInterval: function(e12) {
        var t12 = e12.call;
        return l2(function(e13, r11) {
          return t12("set", { delay: e13, now: performance.timeOrigin + performance.now(), timerId: r11, timerType: "interval" });
        });
      }, setTimeout: function(e12) {
        var t12 = e12.call;
        return u2(function(e13, r11) {
          return t12("set", { delay: e13, now: performance.timeOrigin + performance.now(), timerId: r11, timerType: "timeout" });
        });
      } });
      e11.load = function(e12) {
        return c2(new Worker(e12));
      }, e11.wrap = c2;
    }, "object" == typeof e10 && "u" > typeof t10 ? o10(e10, rR(), ru(), rc()) : "function" == typeof define && r.amdO ? define(["exports", "broker-factory", "fast-unique-numbers", "@babel/runtime/helpers/typeof"], o10) : o10((n10 = "u" > typeof globalThis ? globalThis : n10 || self).workerTimersBroker = {}, n10.brokerFactory, n10.fastUniqueNumbers, n10._typeof);
  }), rM = l((e10, t10) => {
    var n10, o10;
    p(), e9(), e0(), n10 = e10, o10 = function(e11, t11) {
      var r10, n11, o11 = `(()=>{var e={389(e,t){!function(e){"use strict";var t=function(e){return function(t){var r=e(t);return t.add(r),r}},r=function(e){return function(t,r){return e.set(t,r),r}},n=void 0===Number.MAX_SAFE_INTEGER?9007199254740991:Number.MAX_SAFE_INTEGER,o=536870912,u=2*o,a=function(e,t){return function(r){var a=t.get(r),i=void 0===a?r.size:a<u?a+1:0;if(!r.has(i))return e(r,i);if(r.size<o){for(;r.has(i);)i=Math.floor(Math.random()*u);return e(r,i)}if(r.size>n)throw new Error("Congratulations, you created a collection of unique numbers which uses all available integers!");for(;r.has(i);)i=Math.floor(Math.random()*n);return e(r,i)}},i=new WeakMap,s=r(i),c=a(s,i),f=t(c);e.addUniqueNumber=f,e.generateUniqueNumber=c}(t)},623(e,t,r){!function(e,t,r,n,o){"use strict";var u={INTERNAL_ERROR:-32603,INVALID_PARAMS:-32602,METHOD_NOT_FOUND:-32601},a=function(e,t){return Object.assign(new Error(e),{status:t})},i=function(e){return a('The requested method called "'.concat(e,'" is not supported.'),u.METHOD_NOT_FOUND)},s=function(e){return a('The handler of the method called "'.concat(e,'" returned no required result.'),u.INTERNAL_ERROR)},c=function(e){return a('The handler of the method called "'.concat(e,'" returned an unexpected result.'),u.INTERNAL_ERROR)},f=function(e){return a('The specified parameter called "portId" with the given value "'.concat(e,'" does not identify a port connected to this worker.'),u.INVALID_PARAMS)},l=function(e,n){return function(){var o=t(r.mark(function t(o){var u,a,f,l,p,d,v,x,y,b,h,m,_,g,w;return r.wrap(function(t){for(;;)switch(t.prev=t.next){case 0:if(u=o.data,a=u.id,f=u.method,l=u.params,p=n[f],t.prev=1,void 0!==p){t.next=2;break}throw i(f);case 2:if(void 0!==(d=void 0===l?p():p(l))){t.next=3;break}throw s(f);case 3:if(!(d instanceof Promise)){t.next=5;break}return t.next=4,d;case 4:g=t.sent,t.next=6;break;case 5:g=d;case 6:if(v=g,null!==a){t.next=8;break}if(void 0===v.result){t.next=7;break}throw c(f);case 7:t.next=10;break;case 8:if(void 0!==v.result){t.next=9;break}throw c(f);case 9:x=v.result,y=v.transferables,b=void 0===y?[]:y,e.postMessage({id:a,result:x},b);case 10:t.next=12;break;case 11:t.prev=11,w=t.catch(1),h=w.message,m=w.status,_=void 0===m?-32603:m,e.postMessage({error:{code:_,message:h},id:a});case 12:case"end":return t.stop()}},t,null,[[1,11]])}));return function(e){return o.apply(this,arguments)}}()},p=function(){return new Promise(function(e){var t=new ArrayBuffer(0),r=new MessageChannel,n=r.port1,o=r.port2;n.onmessage=function(t){var r=t.data;return e(null!==r)},o.postMessage(t,[t])})};function d(e,t){var r=Object.keys(e);if(Object.getOwnPropertySymbols){var n=Object.getOwnPropertySymbols(e);t&&(n=n.filter(function(t){return Object.getOwnPropertyDescriptor(e,t).enumerable})),r.push.apply(r,n)}return r}function v(e){for(var t=1;t<arguments.length;t++){var r=null!=arguments[t]?arguments[t]:{};t%2?d(Object(r),!0).forEach(function(t){n(e,t,r[t])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(r)):d(Object(r)).forEach(function(t){Object.defineProperty(e,t,Object.getOwnPropertyDescriptor(r,t))})}return e}var x=new Map,y=function(e,n,u){return v(v({},n),{},{connect:function(t){var r=t.port;r.start();var u=e(r,n),a=o.generateUniqueNumber(x);return x.set(a,function(){u(),r.close(),x.delete(a)}),{result:a}},disconnect:function(e){var t=e.portId,r=x.get(t);if(void 0===r)throw f(t);return r(),{result:null}},isSupported:function(){var e=t(r.mark(function e(){var t,n,o;return r.wrap(function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=1,p();case 1:if(!e.sent){e.next=5;break}if(!((t=u())instanceof Promise)){e.next=3;break}return e.next=2,t;case 2:o=e.sent,e.next=4;break;case 3:o=t;case 4:return n=o,e.abrupt("return",{result:n});case 5:return e.abrupt("return",{result:!1});case 6:case"end":return e.stop()}},e)}));function n(){return e.apply(this,arguments)}return n}()})},b=function(e,t){var r=y(b,t,arguments.length>2&&void 0!==arguments[2]?arguments[2]:function(){return!0}),n=l(e,r);return e.addEventListener("message",n),function(){return e.removeEventListener("message",n)}};e.createWorker=b,e.isSupported=p}(t,r(293),r(756),r(693),r(389))},472(e,t,r){!function(e,t,r,n){"use strict";var o=function(e,t){return function(r){var o=t.get(r);if(void 0===o)return Promise.resolve(!1);var u=n(o,2),a=u[0],i=u[1];return e(a),t.delete(r),i(!1),Promise.resolve(!0)}},u=function(e,t){var r=function(n,o,u,a){var i=n-e.now();i>0?o.set(a,[t(r,i,n,o,u,a),u]):(o.delete(a),u(!0))};return r},a=function(e,t,r,n){return function(o,u,a){var i=o+u-t.timeOrigin,s=i-t.now();return new Promise(function(t){e.set(a,[r(n,s,i,e,t,a),t])})}},i=new Map,s=o(globalThis.clearTimeout,i),c=new Map,f=o(globalThis.clearTimeout,c),l=u(performance,globalThis.setTimeout),p=a(i,performance,globalThis.setTimeout,l),d=a(c,performance,globalThis.setTimeout,l);r.createWorker(self,{clear:function(){var r=e(t.mark(function e(r){var n,o,u;return t.wrap(function(e){for(;;)switch(e.prev=e.next){case 0:return n=r.timerId,o=r.timerType,e.next=1,"interval"===o?s(n):f(n);case 1:return u=e.sent,e.abrupt("return",{result:u});case 2:case"end":return e.stop()}},e)}));function n(e){return r.apply(this,arguments)}return n}(),set:function(){var r=e(t.mark(function e(r){var n,o,u,a,i;return t.wrap(function(e){for(;;)switch(e.prev=e.next){case 0:return n=r.delay,o=r.now,u=r.timerId,a=r.timerType,e.next=1,("interval"===a?p:d)(n,o,u);case 1:return i=e.sent,e.abrupt("return",{result:i});case 2:case"end":return e.stop()}},e)}));function n(e){return r.apply(this,arguments)}return n}()})}(r(293),r(756),r(623),r(715))},172(e){e.exports=function(e,t){this.v=e,this.k=t},e.exports.__esModule=!0,e.exports.default=e.exports},79(e){e.exports=function(e,t){(null==t||t>e.length)&&(t=e.length);for(var r=0,n=Array(t);r<t;r++)n[r]=e[r];return n},e.exports.__esModule=!0,e.exports.default=e.exports},987(e){e.exports=function(e){if(Array.isArray(e))return e},e.exports.__esModule=!0,e.exports.default=e.exports},293(e){function t(e,t,r,n,o,u,a){try{var i=e[u](a),s=i.value}catch(e){return void r(e)}i.done?t(s):Promise.resolve(s).then(n,o)}e.exports=function(e){return function(){var r=this,n=arguments;return new Promise(function(o,u){var a=e.apply(r,n);function i(e){t(a,o,u,i,s,"next",e)}function s(e){t(a,o,u,i,s,"throw",e)}i(void 0)})}},e.exports.__esModule=!0,e.exports.default=e.exports},693(e,t,r){var n=r(736);e.exports=function(e,t,r){return(t=n(t))in e?Object.defineProperty(e,t,{value:r,enumerable:!0,configurable:!0,writable:!0}):e[t]=r,e},e.exports.__esModule=!0,e.exports.default=e.exports},156(e){e.exports=function(e,t){var r=null==e?null:"undefined"!=typeof Symbol&&e[Symbol.iterator]||e["@@iterator"];if(null!=r){var n,o,u,a,i=[],s=!0,c=!1;try{if(u=(r=r.call(e)).next,0===t){if(Object(r)!==r)return;s=!1}else for(;!(s=(n=u.call(r)).done)&&(i.push(n.value),i.length!==t);s=!0);}catch(e){c=!0,o=e}finally{try{if(!s&&null!=r.return&&(a=r.return(),Object(a)!==a))return}finally{if(c)throw o}}return i}},e.exports.__esModule=!0,e.exports.default=e.exports},752(e){e.exports=function(){throw new TypeError("Invalid attempt to destructure non-iterable instance.\\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")},e.exports.__esModule=!0,e.exports.default=e.exports},993(e,t,r){var n=r(546);function o(){var t,r,u="function"==typeof Symbol?Symbol:{},a=u.iterator||"@@iterator",i=u.toStringTag||"@@toStringTag";function s(e,o,u,a){var i=o&&o.prototype instanceof f?o:f,s=Object.create(i.prototype);return n(s,"_invoke",function(e,n,o){var u,a,i,s=0,f=o||[],l=!1,p={p:0,n:0,v:t,a:d,f:d.bind(t,4),d:function(e,r){return u=e,a=0,i=t,p.n=r,c}};function d(e,n){for(a=e,i=n,r=0;!l&&s&&!o&&r<f.length;r++){var o,u=f[r],d=p.p,v=u[2];e>3?(o=v===n)&&(i=u[(a=u[4])?5:(a=3,3)],u[4]=u[5]=t):u[0]<=d&&((o=e<2&&d<u[1])?(a=0,p.v=n,p.n=u[1]):d<v&&(o=e<3||u[0]>n||n>v)&&(u[4]=e,u[5]=n,p.n=v,a=0))}if(o||e>1)return c;throw l=!0,n}return function(o,f,v){if(s>1)throw TypeError("Generator is already running");for(l&&1===f&&d(f,v),a=f,i=v;(r=a<2?t:i)||!l;){u||(a?a<3?(a>1&&(p.n=-1),d(a,i)):p.n=i:p.v=i);try{if(s=2,u){if(a||(o="next"),r=u[o]){if(!(r=r.call(u,i)))throw TypeError("iterator result is not an object");if(!r.done)return r;i=r.value,a<2&&(a=0)}else 1===a&&(r=u.return)&&r.call(u),a<2&&(i=TypeError("The iterator does not provide a '"+o+"' method"),a=1);u=t}else if((r=(l=p.n<0)?i:e.call(n,p))!==c)break}catch(e){u=t,a=1,i=e}finally{s=1}}return{value:r,done:l}}}(e,u,a),!0),s}var c={};function f(){}function l(){}function p(){}r=Object.getPrototypeOf;var d=[][a]?r(r([][a]())):(n(r={},a,function(){return this}),r),v=p.prototype=f.prototype=Object.create(d);function x(e){return Object.setPrototypeOf?Object.setPrototypeOf(e,p):(e.__proto__=p,n(e,i,"GeneratorFunction")),e.prototype=Object.create(v),e}return l.prototype=p,n(v,"constructor",p),n(p,"constructor",l),l.displayName="GeneratorFunction",n(p,i,"GeneratorFunction"),n(v),n(v,i,"Generator"),n(v,a,function(){return this}),n(v,"toString",function(){return"[object Generator]"}),(e.exports=o=function(){return{w:s,m:x}},e.exports.__esModule=!0,e.exports.default=e.exports)()}e.exports=o,e.exports.__esModule=!0,e.exports.default=e.exports},869(e,t,r){var n=r(887);e.exports=function(e,t,r,o,u){var a=n(e,t,r,o,u);return a.next().then(function(e){return e.done?e.value:a.next()})},e.exports.__esModule=!0,e.exports.default=e.exports},887(e,t,r){var n=r(993),o=r(791);e.exports=function(e,t,r,u,a){return new o(n().w(e,t,r,u),a||Promise)},e.exports.__esModule=!0,e.exports.default=e.exports},791(e,t,r){var n=r(172),o=r(546);e.exports=function e(t,r){function u(e,o,a,i){try{var s=t[e](o),c=s.value;return c instanceof n?r.resolve(c.v).then(function(e){u("next",e,a,i)},function(e){u("throw",e,a,i)}):r.resolve(c).then(function(e){s.value=e,a(s)},function(e){return u("throw",e,a,i)})}catch(e){i(e)}}var a;this.next||(o(e.prototype),o(e.prototype,"function"==typeof Symbol&&Symbol.asyncIterator||"@asyncIterator",function(){return this})),o(this,"_invoke",function(e,t,n){function o(){return new r(function(t,r){u(e,n,t,r)})}return a=a?a.then(o,o):o()},!0)},e.exports.__esModule=!0,e.exports.default=e.exports},546(e){function t(r,n,o,u){var a=Object.defineProperty;try{a({},"",{})}catch(r){a=0}e.exports=t=function(e,r,n,o){function u(r,n){t(e,r,function(e){return this._invoke(r,n,e)})}r?a?a(e,r,{value:n,enumerable:!o,configurable:!o,writable:!o}):e[r]=n:(u("next",0),u("throw",1),u("return",2))},e.exports.__esModule=!0,e.exports.default=e.exports,t(r,n,o,u)}e.exports=t,e.exports.__esModule=!0,e.exports.default=e.exports},373(e){e.exports=function(e){var t=Object(e),r=[];for(var n in t)r.unshift(n);return function e(){for(;r.length;)if((n=r.pop())in t)return e.value=n,e.done=!1,e;return e.done=!0,e}},e.exports.__esModule=!0,e.exports.default=e.exports},633(e,t,r){var n=r(172),o=r(993),u=r(869),a=r(887),i=r(791),s=r(373),c=r(579);function f(){"use strict";var t=o(),r=t.m(f),l=(Object.getPrototypeOf?Object.getPrototypeOf(r):r.__proto__).constructor;function p(e){var t="function"==typeof e&&e.constructor;return!!t&&(t===l||"GeneratorFunction"===(t.displayName||t.name))}var d={throw:1,return:2,break:3,continue:3};function v(e){var t,r;return function(n){t||(t={stop:function(){return r(n.a,2)},catch:function(){return n.v},abrupt:function(e,t){return r(n.a,d[e],t)},delegateYield:function(e,o,u){return t.resultName=o,r(n.d,c(e),u)},finish:function(e){return r(n.f,e)}},r=function(e,r,o){n.p=t.prev,n.n=t.next;try{return e(r,o)}finally{t.next=n.n}}),t.resultName&&(t[t.resultName]=n.v,t.resultName=void 0),t.sent=n.v,t.next=n.n;try{return e.call(this,t)}finally{n.p=t.prev,n.n=t.next}}}return(e.exports=f=function(){return{wrap:function(e,r,n,o){return t.w(v(e),r,n,o&&o.reverse())},isGeneratorFunction:p,mark:t.m,awrap:function(e,t){return new n(e,t)},AsyncIterator:i,async:function(e,t,r,n,o){return(p(t)?a:u)(v(e),t,r,n,o)},keys:s,values:c}},e.exports.__esModule=!0,e.exports.default=e.exports)()}e.exports=f,e.exports.__esModule=!0,e.exports.default=e.exports},579(e,t,r){var n=r(738).default;e.exports=function(e){if(null!=e){var t=e["function"==typeof Symbol&&Symbol.iterator||"@@iterator"],r=0;if(t)return t.call(e);if("function"==typeof e.next)return e;if(!isNaN(e.length))return{next:function(){return e&&r>=e.length&&(e=void 0),{value:e&&e[r++],done:!e}}}}throw new TypeError(n(e)+" is not iterable")},e.exports.__esModule=!0,e.exports.default=e.exports},715(e,t,r){var n=r(987),o=r(156),u=r(122),a=r(752);e.exports=function(e,t){return n(e)||o(e,t)||u(e,t)||a()},e.exports.__esModule=!0,e.exports.default=e.exports},45(e,t,r){var n=r(738).default;e.exports=function(e,t){if("object"!=n(e)||!e)return e;var r=e[Symbol.toPrimitive];if(void 0!==r){var o=r.call(e,t||"default");if("object"!=n(o))return o;throw new TypeError("@@toPrimitive must return a primitive value.")}return("string"===t?String:Number)(e)},e.exports.__esModule=!0,e.exports.default=e.exports},736(e,t,r){var n=r(738).default,o=r(45);e.exports=function(e){var t=o(e,"string");return"symbol"==n(t)?t:t+""},e.exports.__esModule=!0,e.exports.default=e.exports},738(e){function t(r){return e.exports=t="function"==typeof Symbol&&"symbol"==typeof Symbol.iterator?function(e){return typeof e}:function(e){return e&&"function"==typeof Symbol&&e.constructor===Symbol&&e!==Symbol.prototype?"symbol":typeof e},e.exports.__esModule=!0,e.exports.default=e.exports,t(r)}e.exports=t,e.exports.__esModule=!0,e.exports.default=e.exports},122(e,t,r){var n=r(79);e.exports=function(e,t){if(e){if("string"==typeof e)return n(e,t);var r={}.toString.call(e).slice(8,-1);return"Object"===r&&e.constructor&&(r=e.constructor.name),"Map"===r||"Set"===r?Array.from(e):"Arguments"===r||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r)?n(e,t):void 0}},e.exports.__esModule=!0,e.exports.default=e.exports},756(e,t,r){var n=r(633)();e.exports=n;try{regeneratorRuntime=n}catch(e){"object"==typeof globalThis?globalThis.regeneratorRuntime=n:Function("r","regeneratorRuntime = r")(n)}}},t={};function r(n){var o=t[n];if(void 0!==o)return o.exports;var u=t[n]={exports:{}};return e[n].call(u.exports,u,u.exports,r),u.exports}r.n=e=>{var t=e&&e.__esModule?()=>e.default:()=>e;return r.d(t,{a:t}),t},r.d=(e,t)=>{for(var n in t)r.o(t,n)&&!r.o(e,n)&&Object.defineProperty(e,n,{enumerable:!0,get:t[n]})},r.o=(e,t)=>Object.prototype.hasOwnProperty.call(e,t),(()=>{"use strict";r(472)})()})();`, i4 = (r10 = t11.load, n11 = null, function() {
        if (null !== n11) return n11;
        var e12 = new Blob([o11], { type: "application/javascript; charset=utf-8" }), t12 = URL.createObjectURL(e12);
        return n11 = r10(t12), setTimeout(function() {
          return URL.revokeObjectURL(t12);
        }), n11;
      });
      e11.clearInterval = function(e12) {
        return i4().clearInterval(e12);
      }, e11.clearTimeout = function(e12) {
        return i4().clearTimeout(e12);
      }, e11.setInterval = function() {
        var e12;
        return (e12 = i4()).setInterval.apply(e12, arguments);
      }, e11.setTimeout = function() {
        var e12;
        return (e12 = i4()).setTimeout.apply(e12, arguments);
      };
    }, "object" == typeof e10 && "u" > typeof t10 ? o10(e10, rC()) : "function" == typeof define && r.amdO ? define(["exports", "worker-timers-broker"], o10) : o10((n10 = "u" > typeof globalThis ? globalThis : n10 || self).workerTimers = {}, n10.workerTimersBroker);
  }), rj = l((e10) => {
    var _a;
    p(), e9(), e0(), Object.defineProperty(e10, "__esModule", { value: true }), e10.isReactNativeBrowser = e10.isWebWorker = void 0;
    var t10 = () => {
      var _a2, _b;
      return !!("object" == typeof self && ((_b = (_a2 = self == null ? void 0 : self.constructor) == null ? void 0 : _a2.name) == null ? void 0 : _b.includes("WorkerGlobalScope")) && typeof Deno > "u");
    }, r10 = "u" > typeof window && ("u" > typeof navigator && ((_a = navigator.userAgent) == null ? void 0 : _a.toLowerCase().indexOf(" electron/")) > -1 && (eq == null ? void 0 : eq.versions) ? !Object.prototype.hasOwnProperty.call(eq.versions, "electron") : "u" > typeof window.document) || t10() || "u" > typeof navigator && "ReactNative" === navigator.product;
    e10.isWebWorker = t10(), e10.isReactNativeBrowser = "u" > typeof navigator && "ReactNative" === navigator.product, e10.default = r10;
  }), rN = l((e10) => {
    p(), e9(), e0();
    var t10, r10 = e10 && e10.__createBinding || (Object.create ? function(e11, t11, r11, n11) {
      void 0 === n11 && (n11 = r11);
      var o11 = Object.getOwnPropertyDescriptor(t11, r11);
      (!o11 || ("get" in o11 ? !t11.__esModule : o11.writable || o11.configurable)) && (o11 = { enumerable: true, get: function() {
        return t11[r11];
      } }), Object.defineProperty(e11, n11, o11);
    } : function(e11, t11, r11, n11) {
      void 0 === n11 && (n11 = r11), e11[n11] = t11[r11];
    }), n10 = e10 && e10.__setModuleDefault || (Object.create ? function(e11, t11) {
      Object.defineProperty(e11, "default", { enumerable: true, value: t11 });
    } : function(e11, t11) {
      e11.default = t11;
    }), o10 = e10 && e10.__importStar || (t10 = function(e11) {
      return (t10 = Object.getOwnPropertyNames || function(e12) {
        var t11 = [];
        for (var r11 in e12) Object.prototype.hasOwnProperty.call(e12, r11) && (t11[t11.length] = r11);
        return t11;
      })(e11);
    }, function(e11) {
      if (e11 && e11.__esModule) return e11;
      var o11 = {};
      if (null != e11) for (var i5 = t10(e11), s3 = 0; s3 < i5.length; s3++) "default" !== i5[s3] && r10(o11, e11, i5[s3]);
      return n10(o11, e11), o11;
    });
    Object.defineProperty(e10, "__esModule", { value: true });
    var i4 = rM(), s2 = o10(rj()), a2 = { set: i4.setInterval, clear: i4.clearInterval }, l2 = { set: (e11, t11) => setInterval(e11, t11), clear: (e11) => clearInterval(e11) };
    e10.default = (e11) => {
      switch (e11) {
        case "native":
          return l2;
        case "worker":
          return a2;
        default:
          return !s2.default || s2.isWebWorker || s2.isReactNativeBrowser ? l2 : a2;
      }
    };
  }), rB = l((e10) => {
    p(), e9(), e0();
    var t10 = e10 && e10.__importDefault || function(e11) {
      return e11 && e11.__esModule ? e11 : { default: e11 };
    };
    Object.defineProperty(e10, "__esModule", { value: true });
    var r10 = t10(rN()), n10 = class {
      constructor(e11, t11) {
        __publicField(this, "_keepalive");
        __publicField(this, "timerId");
        __publicField(this, "timer");
        __publicField(this, "destroyed", false);
        __publicField(this, "counter");
        __publicField(this, "client");
        __publicField(this, "_keepaliveTimeoutTimestamp");
        __publicField(this, "_intervalEvery");
        this.client = e11, this.timer = "object" == typeof t11 && "set" in t11 && "clear" in t11 ? t11 : (0, r10.default)(t11), this.setKeepalive(e11.keepalive);
      }
      get keepaliveTimeoutTimestamp() {
        return this._keepaliveTimeoutTimestamp;
      }
      get intervalEvery() {
        return this._intervalEvery;
      }
      get keepalive() {
        return this._keepalive;
      }
      clear() {
        this.timerId && (this.timer.clear(this.timerId), this.timerId = null);
      }
      setKeepalive(e11) {
        if (isNaN(e11 *= 1e3) || e11 <= 0 || e11 > 2147483647) throw Error(`Keepalive value must be an integer between 0 and 2147483647. Provided value is ${e11}`);
        this._keepalive = e11, this.reschedule(), this.client.log(`KeepaliveManager: set keepalive to ${e11}ms`);
      }
      destroy() {
        this.clear(), this.destroyed = true;
      }
      reschedule() {
        if (this.destroyed) return;
        this.clear(), this.counter = 0;
        let e11 = Math.ceil(1.5 * this._keepalive);
        this._keepaliveTimeoutTimestamp = Date.now() + e11, this._intervalEvery = Math.ceil(this._keepalive / 2), this.timerId = this.timer.set(() => {
          this.destroyed || (this.counter += 1, 2 === this.counter ? this.client.sendPing() : this.counter > 2 && this.client.onKeepaliveTimeout());
        }, this._intervalEvery);
      }
    };
    e10.default = n10;
  }), rL = l((e10) => {
    var _a;
    p(), e9(), e0();
    var t10, r10 = e10 && e10.__createBinding || (Object.create ? function(e11, t11, r11, n11) {
      void 0 === n11 && (n11 = r11);
      var o11 = Object.getOwnPropertyDescriptor(t11, r11);
      (!o11 || ("get" in o11 ? !t11.__esModule : o11.writable || o11.configurable)) && (o11 = { enumerable: true, get: function() {
        return t11[r11];
      } }), Object.defineProperty(e11, n11, o11);
    } : function(e11, t11, r11, n11) {
      void 0 === n11 && (n11 = r11), e11[n11] = t11[r11];
    }), n10 = e10 && e10.__setModuleDefault || (Object.create ? function(e11, t11) {
      Object.defineProperty(e11, "default", { enumerable: true, value: t11 });
    } : function(e11, t11) {
      e11.default = t11;
    }), o10 = e10 && e10.__importStar || (t10 = function(e11) {
      return (t10 = Object.getOwnPropertyNames || function(e12) {
        var t11 = [];
        for (var r11 in e12) Object.prototype.hasOwnProperty.call(e12, r11) && (t11[t11.length] = r11);
        return t11;
      })(e11);
    }, function(e11) {
      if (e11 && e11.__esModule) return e11;
      var o11 = {};
      if (null != e11) for (var i5 = t10(e11), s3 = 0; s3 < i5.length; s3++) "default" !== i5[s3] && r10(o11, e11, i5[s3]);
      return n10(o11, e11), o11;
    }), i4 = e10 && e10.__importDefault || function(e11) {
      return e11 && e11.__esModule ? e11 : { default: e11 };
    };
    Object.defineProperty(e10, "__esModule", { value: true });
    var s2 = i4(t0()), a2 = tF(), l2 = i4(t2()), u2 = i4(tG()), c2 = o10(t3()), f2 = i4(t6()), h2 = i4(ri()), d2 = t7(), g2 = i4(rs()), y2 = i4(ra()), b2 = t4(), m2 = rl(), _2 = i4(rB()), v2 = o10(rj()), w2 = globalThis.setImmediate || ((...e11) => {
      let t11 = e11.shift();
      (0, b2.nextTick)(() => {
        t11(...e11);
      });
    }), S2 = (e11, t11) => {
      let r11 = 0;
      return s2.default.writeToStream(e11, { write: (e12) => (r11 += "string" == typeof e12 ? e6.byteLength(e12) : e12.length, true), destroy() {
      } }, t11), r11;
    }, E2 = (e11) => null == e11 ? 0 : "string" == typeof e11 || ArrayBuffer.isView(e11) ? e6.byteLength(e11) : 1 / 0, A2 = (e11, t11) => "string" == typeof t11 ? 5 + e6.byteLength(e11) + e6.byteLength(t11) : 1 / 0, k2 = (e11) => {
      let t11 = 16 + E2(e11.topic) + E2(e11.payload), r11 = e11.properties;
      if (!r11) return t11;
      for (let e12 in r11) {
        let n11 = r11[e12];
        if (null != n11) {
          if ("number" == typeof n11 || "boolean" == typeof n11) t11 += 5;
          else if ("userProperties" === e12) for (let e13 in n11) {
            let r12 = n11[e13];
            if (Array.isArray(r12)) for (let n12 of r12) t11 += A2(e13, n12);
            else t11 += A2(e13, r12);
          }
          else t11 += 3 + E2(n11);
        }
      }
      return t11;
    }, I2 = { keepalive: 60, reschedulePings: true, protocolId: "MQTT", protocolVersion: 4, reconnectPeriod: 1e3, connectTimeout: 3e4, clean: true, resubscribe: true, subscribeBatchSize: null, writeCache: true, timerVariant: "auto" }, x2 = (_a = class extends m2.TypedEventEmitter {
      constructor(t11, r11) {
        var __super = (...args) => {
          super(...args);
          __publicField(this, "connected");
          __publicField(this, "disconnecting");
          __publicField(this, "disconnected");
          __publicField(this, "reconnecting");
          __publicField(this, "incomingStore");
          __publicField(this, "outgoingStore");
          __publicField(this, "options");
          __publicField(this, "queueQoSZero");
          __publicField(this, "_reconnectCount");
          __publicField(this, "log");
          __publicField(this, "messageIdProvider");
          __publicField(this, "outgoing");
          __publicField(this, "messageIdToTopic");
          __publicField(this, "noop");
          __publicField(this, "keepaliveManager");
          __publicField(this, "stream");
          __publicField(this, "queue");
          __publicField(this, "streamBuilder");
          __publicField(this, "_resubscribeTopics");
          __publicField(this, "connackTimer");
          __publicField(this, "reconnectTimer");
          __publicField(this, "_storeProcessing");
          __publicField(this, "_packetIdsDuringStoreProcessing");
          __publicField(this, "_storeProcessingQueue");
          __publicField(this, "_firstConnection");
          __publicField(this, "topicAliasRecv");
          __publicField(this, "topicAliasSend");
          __publicField(this, "_incomingQoS2Ids");
          __publicField(this, "_receiveMaximum");
          __publicField(this, "_deferredReconnect");
          __publicField(this, "_currentPump");
          __publicField(this, "connackReceived");
          __publicField(this, "reconnectSuppressed");
          __publicField(this, "_authenticationMethod");
          __publicField(this, "connackPacket");
          __publicField(this, "_serverProperties");
          return this;
        };
        var _a2;
        for (let e11 in __super(), this.options = r11 || {}, I2) typeof this.options[e11] > "u" ? this.options[e11] = I2[e11] : this.options[e11] = r11[e11];
        this.log = this.options.log || (0, u2.default)("mqttjs:client"), this.noop = this._noop.bind(this), this.log("MqttClient :: version:", _a.VERSION), v2.isWebWorker ? this.log("MqttClient :: environment", "webworker") : this.log("MqttClient :: environment", v2.default ? "browser" : "node"), this.log("MqttClient :: options.protocol", r11.protocol), this.log("MqttClient :: options.protocolVersion", r11.protocolVersion), this.log("MqttClient :: options.username", r11.username), this.log("MqttClient :: options.keepalive", r11.keepalive), this.log("MqttClient :: options.reconnectPeriod", r11.reconnectPeriod), this.log("MqttClient :: options.rejectUnauthorized", r11.rejectUnauthorized), this.log("MqttClient :: options.properties.topicAliasMaximum", r11.properties ? r11.properties.topicAliasMaximum : void 0), this.options.clientId = "string" == typeof r11.clientId ? r11.clientId : _a.defaultId(), this.log("MqttClient :: clientId", this.options.clientId), this.options.customHandleAcks = 5 === r11.protocolVersion && r11.customHandleAcks ? r11.customHandleAcks : (...e11) => {
          e11[3](null, 0);
        }, this.options.writeCache || (s2.default.writeToStream.cacheNumbers = false), this.streamBuilder = t11, this.messageIdProvider = typeof this.options.messageIdProvider > "u" ? new g2.default() : this.options.messageIdProvider, this.outgoingStore = r11.outgoingStore || new f2.default(), this.incomingStore = r11.incomingStore || new f2.default(), this._incomingQoS2Ids = /* @__PURE__ */ new Set(), this._receiveMaximum = 65535;
        let n11 = (_a2 = r11.properties) == null ? void 0 : _a2.receiveMaximum;
        void 0 !== n11 && (Number.isInteger(n11) && n11 >= 1 && n11 <= 65535 ? this._receiveMaximum = n11 : this.log("MqttClient :: options.properties.receiveMaximum %o is not an integer between 1 and %d, enforcing and advertising %d instead", n11, 65535, 65535)), this.queueQoSZero = void 0 === r11.queueQoSZero || r11.queueQoSZero, this._resubscribeTopics = {}, this.messageIdToTopic = {}, this.keepaliveManager = null, this.connected = false, this.disconnecting = false, this.reconnecting = false, this.queue = [], this.connackTimer = null, this.connackReceived = false, this.reconnectSuppressed = false, this.reconnectTimer = null, this._storeProcessing = false, this._packetIdsDuringStoreProcessing = {}, this._storeProcessingQueue = [], this.outgoing = {}, this._firstConnection = true, r11.properties && r11.properties.topicAliasMaximum > 0 && (r11.properties.topicAliasMaximum > 65535 ? this.log("MqttClient :: options.properties.topicAliasMaximum is out of range") : this.topicAliasRecv = new y2.default(r11.properties.topicAliasMaximum)), this.on("connect", () => {
          let { queue: e11 } = this, t12 = () => {
            let r12 = e11.shift();
            this.log("deliver :: entry %o", r12);
            let n12 = null;
            if (!r12) {
              this._resubscribe();
              return;
            }
            n12 = r12.packet, this.log("deliver :: call _sendPacket for %o", n12);
            let o11 = true;
            n12.messageId && 0 !== n12.messageId && (this.messageIdProvider.register(n12.messageId) || (o11 = false)), o11 ? this._sendPacket(n12, (e12) => {
              r12.cb && r12.cb(e12), t12();
            }) : (this.log("messageId: %d has already used. The message is skipped and removed.", n12.messageId), t12());
          };
          this.log("connect :: sending queued packets"), t12();
        }), this.on("close", () => {
          this.log("close :: connected set to `false`"), this.connected = false, this.log("close :: clearing connackTimer"), clearTimeout(this.connackTimer), this._destroyKeepaliveManager(), this._serverProperties = void 0, this.topicAliasRecv && this.topicAliasRecv.clear(), this.log("close :: calling _setupReconnect"), this._setupReconnect();
        }), this.options.manualConnect || (this.log("MqttClient :: setting up stream"), this.connect());
      }
      static defaultId() {
        return `mqttjs_${Math.random().toString(16).substr(2, 8)}`;
      }
      handleAuth(e11, t11) {
        t11();
      }
      handleMessage(e11, t11) {
        t11();
      }
      _nextId() {
        let e11 = [], t11 = null;
        for (let r11 = 0; r11 < 65535; r11++) {
          let r12 = this.messageIdProvider.allocate();
          if (null === r12 || !this.outgoing[r12]) {
            t11 = r12;
            break;
          }
          e11.push(r12);
        }
        for (let t12 of e11) this.messageIdProvider.deallocate(t12);
        return t11;
      }
      getLastMessageId() {
        return this.messageIdProvider.getLastAllocated();
      }
      _trackIncomingQoS2Publish(e11, t11, r11) {
        return !!this._incomingQoS2Ids.has(e11) || (5 === this.options.protocolVersion && this._incomingQoS2Ids.size >= this._receiveMaximum ? (this.log("_trackIncomingQoS2Publish :: inbound QoS 2 messages exceeded receiveMaximum %d", this._receiveMaximum), r11 == null ? void 0 : r11.discardParsedPackets(), (!r11 || r11.isCurrent()) && this._cleanUp(true), t11(), this.emit("error", new b2.ErrorWithReasonCode(`${d2.ReasonCodes[147]}: ${this._incomingQoS2Ids.size + 1} inbound QoS 2 messages in flight, receiveMaximum is ${this._receiveMaximum}`, 147)), false) : (this._incomingQoS2Ids.add(e11), true));
      }
      _releaseIncomingQoS2Publish(e11) {
        this._incomingQoS2Ids.delete(e11);
      }
      _discardIncomingQoS2State() {
        if (0 !== this._incomingQoS2Ids.size) {
          for (let e11 of (this.log("_discardIncomingQoS2State :: session not resumed, dropping %d inbound QoS 2 message(s)", this._incomingQoS2Ids.size), this._incomingQoS2Ids)) this.incomingStore.del({ messageId: e11 }, this.noop);
          this._incomingQoS2Ids.clear();
        }
      }
      connect() {
        var _a2, _b, _c;
        let e11 = new a2.Writable(), t11 = s2.default.parser(this.options), r11 = null, n11 = [], o11 = { discardParsedPackets: () => {
          n11.length = 0;
        }, isCurrent: () => this._currentPump === o11 };
        this._currentPump = o11, this.connackReceived = false, this.reconnectSuppressed = false, this.log("connect :: calling method to clear reconnect"), this._clearReconnect(), this._serverProperties = void 0, this.disconnected && !this.reconnecting && (this.incomingStore = this.options.incomingStore || new f2.default(), this.outgoingStore = this.options.outgoingStore || new f2.default(), this._incomingQoS2Ids.clear(), this.disconnecting = false, this.disconnected = false), this.log("connect :: using streamBuilder provided to client to create stream"), this.stream = this.streamBuilder(this), t11.on("packet", (e12) => {
          this.log("parser :: on packet push to packets array."), n11.push(e12);
        });
        let i5 = () => {
          this.log("work :: getting next packet in queue"), this._currentPump !== o11 && (this.log("work :: pump superseded, dropping %d queued packets", n11.length), n11.length = 0);
          let e12 = n11.shift();
          if (e12) this.log("work :: packet pulled from queue"), (0, h2.default)(this, e12, l3, o11);
          else {
            this.log("work :: no packets in queue");
            let e13 = r11;
            r11 = null, this.log("work :: done flag is %s", !!e13), e13 && e13();
          }
        }, l3 = () => {
          if (n11.length) (0, b2.nextTick)(i5);
          else {
            let e12 = r11;
            r11 = null, e12 && e12();
          }
        }, u3 = false;
        e11._write = (e12, n12, o12) => {
          if (u3) {
            this.log("writable stream :: dropping chunk after a parser error"), o12();
            return;
          }
          r11 = o12, this.log("writable stream :: parsing buffer"), t11.parse(e12), i5();
        }, this.log("connect :: pipe stream to writable stream"), this.stream.pipe(e11), this.stream.on("error", (e12) => {
          this.log("streamErrorHandler :: error", e12.message), e12.code ? (this.log("streamErrorHandler :: emitting error"), this.emit("error", e12)) : this.noop(e12);
        }), this.stream.on("close", () => {
          this.log("(%s)stream :: on close", this.options.clientId), this._flushVolatile(), this.log("stream: emit close to MqttClient"), this.emit("close");
        }), this.log("connect: sending packet `connect`");
        let c3 = { cmd: "connect", protocolId: this.options.protocolId, protocolVersion: this.options.protocolVersion, clean: this.options.clean, clientId: this.options.clientId, keepalive: this.options.keepalive, username: this.options.username, password: this.options.password, properties: this.options.properties ? __spreadValues({}, this.options.properties) : void 0 };
        if (((_a2 = c3.properties) == null ? void 0 : _a2.receiveMaximum) !== void 0 && (c3.properties.receiveMaximum = this._receiveMaximum), this.options.will && (c3.will = __spreadProps(__spreadValues({}, this.options.will), { payload: (_b = this.options.will) == null ? void 0 : _b.payload })), this.topicAliasRecv && (c3.properties || (c3.properties = {}), this.topicAliasRecv && (c3.properties.topicAliasMaximum = this.topicAliasRecv.max)), this._authenticationMethod = (_c = c3.properties) == null ? void 0 : _c.authenticationMethod, this._writePacket(c3), t11.on("error", (e12) => {
          u3 = true, this._onParserError(e12, o11);
        }), this.options.properties) {
          if (!this.options.properties.authenticationMethod && this.options.properties.authenticationData) return this.end(() => this.emit("error", Error("Packet has no Authentication Method"))), this;
          if (this.options.properties.authenticationMethod && this.options.authPacket && "object" == typeof this.options.authPacket) {
            let e12 = __spreadValues({ cmd: "auth", reasonCode: 0 }, this.options.authPacket);
            this._writePacket(e12);
          }
        }
        return this.stream.setMaxListeners(1e3), clearTimeout(this.connackTimer), this.connackTimer = setTimeout(() => this._onConnackTimeout(), this.options.connectTimeout), this;
      }
      _onParserError(e11, t11) {
        if (t11.discardParsedPackets(), t11.isCurrent()) {
          if (this.log("_onParserError :: malformed packet, closing: %s", e11.message), 5 === this.options.protocolVersion && !this.disconnecting && this.stream.writable) {
            this._writePacket({ cmd: "disconnect", reasonCode: 129 });
            do
              this.stream.uncork();
            while (this.stream.writableCorked > 0);
          }
          this._cleanUp(true);
        } else this.log("_onParserError :: stale connection: %s", e11.message);
        this.emit("error", new b2.ErrorWithReasonCode(`${d2.ReasonCodes[129]}: ${e11.message}`, 129));
      }
      _onConnackTimeout() {
        this.log("!!connectTimeout hit!! Calling _cleanUp with force `true`"), this._cleanUp(true), this.emit("error", Error("connack timeout"));
      }
      publish(e11, t11, r11, n11) {
        this.log("publish :: message `%s` to topic `%s`", t11, e11);
        let { options: o11 } = this;
        "function" == typeof r11 && (n11 = r11, r11 = null);
        let { qos: i5, retain: s3, dup: a3, properties: l3, cbStorePut: u3 } = r11 = __spreadValues({ qos: 0, retain: false, dup: false }, r11 = r11 || {});
        if (this._checkDisconnecting(n11)) return this;
        let c3 = () => {
          let r12 = 0;
          if ((1 === i5 || 2 === i5) && null === (r12 = this._nextId())) return this.log("No messageId left"), false;
          let c4 = { cmd: "publish", topic: e11, payload: t11, qos: i5, retain: s3, messageId: r12, dup: (1 === i5 || 2 === i5) && a3 };
          switch (5 === o11.protocolVersion && (c4.properties = l3), this.log("publish :: qos", i5), i5) {
            case 1:
            case 2:
              this.outgoing[c4.messageId] = { volatile: false, cmd: "publish", cb: n11 || this.noop }, this.log("MqttClient:publish: packet cmd: %s", c4.cmd), this._sendPacket(c4, void 0, u3);
              break;
            default:
              this.log("MqttClient:publish: packet cmd: %s", c4.cmd), this._sendPacket(c4, n11, u3);
          }
          return true;
        };
        return (this._storeProcessing || this._storeProcessingQueue.length > 0 || !c3()) && this._storeProcessingQueue.push({ invoke: c3, cbStorePut: r11.cbStorePut, callback: n11 }), this;
      }
      publishAsync(e11, t11, r11) {
        return new Promise((n11, o11) => {
          this.publish(e11, t11, r11, (e12, t12) => {
            e12 ? o11(e12) : n11(t12);
          });
        });
      }
      subscribe(e11, t11, r11) {
        let n11 = this.options.protocolVersion;
        "function" == typeof t11 && (r11 = t11), r11 = r11 || this.noop;
        let o11 = false, i5 = [];
        "string" == typeof e11 ? i5 = e11 = [e11] : Array.isArray(e11) ? i5 = e11 : "object" == typeof e11 && (o11 = e11.resubscribe, delete e11.resubscribe, i5 = Object.keys(e11));
        let s3 = c2.validateTopics(i5);
        if (null !== s3) return w2(r11, Error(`Invalid topic ${s3}`)), this;
        if (this._checkDisconnecting(r11)) return this.log("subscribe: discconecting true"), this;
        let a3 = { qos: 0 };
        5 === n11 && (a3.nl = false, a3.rap = false, a3.rh = 0);
        let { properties: l3 } = t11 = __spreadValues(__spreadValues({}, a3), t11), u3 = [], f3 = (e12, r12) => {
          if (r12 = r12 || t11, !Object.prototype.hasOwnProperty.call(this._resubscribeTopics, e12) || this._resubscribeTopics[e12].qos < r12.qos || o11) {
            let t12 = { topic: e12, qos: r12.qos };
            5 === n11 && (t12.nl = r12.nl, t12.rap = r12.rap, t12.rh = r12.rh, t12.properties = l3), this.log("subscribe: pushing topic `%s` and qos `%s` to subs list", t12.topic, t12.qos), u3.push(t12);
          }
        };
        if (Array.isArray(e11) ? e11.forEach((e12) => {
          this.log("subscribe: array topic %s", e12), f3(e12);
        }) : Object.keys(e11).forEach((t12) => {
          this.log("subscribe: object topic %s, %o", t12, e11[t12]), f3(t12, e11[t12]);
        }), !u3.length) return r11(null, []), this;
        let p2 = (e12, t12) => {
          let r12 = { cmd: "subscribe", subscriptions: e12, messageId: t12 };
          if (l3 && (r12.properties = l3), this.options.resubscribe) {
            this.log("subscribe :: resubscribe true");
            let t13 = [];
            e12.forEach((e13) => {
              if (this.options.reconnectPeriod > 0) {
                let r13 = { qos: e13.qos };
                5 === n11 && (r13.nl = e13.nl || false, r13.rap = e13.rap || false, r13.rh = e13.rh || 0, r13.properties = e13.properties), this._resubscribeTopics[e13.topic] = r13, t13.push(e13.topic);
              }
            }), this.messageIdToTopic[r12.messageId] = t13;
          }
          let o12 = new Promise((t13, n12) => {
            this.outgoing[r12.messageId] = { volatile: true, cmd: "subscribe", cb: (r13, o13) => {
              if (r13) {
                n12(new b2.ErrorWithSubackPacket(r13.message, o13));
                return;
              }
              let { granted: i6 } = o13;
              if (i6.length !== e12.length) {
                n12(new b2.ErrorWithSubackPacket(`Protocol error: suback granted ${i6.length} reason code(s) for ${e12.length} subscription(s)`, o13)), this._cleanUp(true);
                return;
              }
              for (let t14 = 0; t14 < i6.length; t14 += 1) e12[t14].qos = i6[t14];
              t13(o13);
            } };
          });
          return this.log("subscribe :: call _sendPacket"), this._sendPacket(r12), o12;
        }, h3 = () => {
          var _a2;
          let e12 = (_a2 = this.options.subscribeBatchSize) != null ? _a2 : u3.length, t12 = [];
          for (let r12 = 0; r12 < u3.length; r12 += e12) {
            let n12 = u3.slice(r12, r12 + e12), o12 = this._nextId();
            if (null === o12) return this.log("No messageId left"), false;
            t12.push(p2(n12, o12));
          }
          return Promise.all(t12).then((e13) => {
            r11(null, u3, e13.at(-1));
          }).catch((e13) => {
            r11(e13, u3, e13.packet);
          }), true;
        };
        return (this._storeProcessing || this._storeProcessingQueue.length > 0 || !h3()) && this._storeProcessingQueue.push({ invoke: h3, callback: r11 }), this;
      }
      subscribeAsync(e11, t11) {
        return new Promise((r11, n11) => {
          this.subscribe(e11, t11, (e12, t12) => {
            e12 ? n11(e12) : r11(t12);
          });
        });
      }
      unsubscribe(e11, t11, r11) {
        "string" == typeof e11 && (e11 = [e11]), "function" == typeof t11 && (r11 = t11), r11 = r11 || this.noop;
        let n11 = c2.validateTopics(e11);
        if (null !== n11) return w2(r11, Error(`Invalid topic ${n11}`)), this;
        if (this._checkDisconnecting(r11)) return this;
        let o11 = () => {
          let n12 = this._nextId();
          if (null === n12) return this.log("No messageId left"), false;
          let o12 = { cmd: "unsubscribe", messageId: n12, unsubscriptions: [] };
          return "string" == typeof e11 ? o12.unsubscriptions = [e11] : Array.isArray(e11) && (o12.unsubscriptions = e11), this.options.resubscribe && o12.unsubscriptions.forEach((e12) => {
            delete this._resubscribeTopics[e12];
          }), "object" == typeof t11 && t11.properties && (o12.properties = t11.properties), this.outgoing[o12.messageId] = { volatile: true, cmd: "unsubscribe", cb: r11 }, this.log("unsubscribe: call _sendPacket"), this._sendPacket(o12), true;
        };
        return (this._storeProcessing || this._storeProcessingQueue.length > 0 || !o11()) && this._storeProcessingQueue.push({ invoke: o11, callback: r11 }), this;
      }
      unsubscribeAsync(e11, t11) {
        return new Promise((r11, n11) => {
          this.unsubscribe(e11, t11, (e12, t12) => {
            e12 ? n11(e12) : r11(t12);
          });
        });
      }
      end(e11, t11, r11) {
        this.log("end :: (%s)", this.options.clientId), (null == e11 || "boolean" != typeof e11) && (r11 = r11 || t11, t11 = e11, e11 = false), "object" != typeof t11 && (r11 = r11 || t11, t11 = null), this.log("end :: cb? %s", !!r11), r11 && "function" == typeof r11 || (r11 = this.noop);
        let n11 = () => {
          this.log("end :: closeStores: closing incoming and outgoing stores"), this.disconnected = true, this._incomingQoS2Ids.clear(), this.incomingStore.close((e12) => {
            this.outgoingStore.close((t12) => {
              this.log("end :: closeStores: emitting end"), this.emit("end"), r11 && (this.log("end :: closeStores: invoking callback with args"), r11(e12 || t12));
            });
          }), this._deferredReconnect ? this._deferredReconnect() : (0 === this.options.reconnectPeriod || this.options.manualConnect) && (this.disconnecting = false);
        }, o11 = () => {
          this.log("end :: (%s) :: finish :: calling _cleanUp with force %s", this.options.clientId, e11), this._cleanUp(e11, () => {
            this.log("end :: finish :: calling process.nextTick on closeStores"), (0, b2.nextTick)(n11);
          }, t11);
        };
        return this.disconnecting ? r11() : (this._clearReconnect(), this.disconnecting = true, !e11 && Object.keys(this.outgoing).length > 0 ? (this.log("end :: (%s) :: calling finish in 10ms once outgoing is empty", this.options.clientId), this.once("outgoingEmpty", setTimeout.bind(null, o11, 10))) : (this.log("end :: (%s) :: immediately calling finish", this.options.clientId), o11())), this;
      }
      endAsync(e11, t11) {
        return new Promise((r11, n11) => {
          this.end(e11, t11, (e12) => {
            e12 ? n11(e12) : r11();
          });
        });
      }
      removeOutgoingMessage(e11) {
        if (this.outgoing[e11]) {
          let { cb: t11 } = this.outgoing[e11];
          this._removeOutgoingAndStoreMessage(e11, () => {
            t11(Error("Message removed"));
          });
        }
        return this;
      }
      reconnect(e11) {
        this.log("client reconnect");
        let t11 = () => {
          e11 ? (this.options.incomingStore = e11.incomingStore, this.options.outgoingStore = e11.outgoingStore) : (this.options.incomingStore = null, this.options.outgoingStore = null), this.incomingStore = this.options.incomingStore || new f2.default(), this.outgoingStore = this.options.outgoingStore || new f2.default(), this._incomingQoS2Ids.clear(), this.disconnecting = false, this.disconnected = false, this._deferredReconnect = null, this._reconnect();
        };
        return this.disconnecting && !this.disconnected ? this._deferredReconnect = t11 : t11(), this;
      }
      _flushVolatile() {
        this.outgoing && (this.log("_flushVolatile :: deleting volatile messages from the queue and setting their callbacks as error function"), Object.keys(this.outgoing).forEach((e11) => {
          this.outgoing[e11].volatile && "function" == typeof this.outgoing[e11].cb && (this.outgoing[e11].cb(Error("Connection closed")), delete this.outgoing[e11]);
        }));
      }
      _flush() {
        this.outgoing && (this.log("_flush: queue exists? %b", !!this.outgoing), Object.keys(this.outgoing).forEach((e11) => {
          "function" == typeof this.outgoing[e11].cb && (this.outgoing[e11].cb(Error("Connection closed")), delete this.outgoing[e11]);
        }));
      }
      _removeTopicAliasAndRecoverTopicName(e11) {
        let t11;
        e11.properties && (t11 = e11.properties.topicAlias);
        let r11 = e11.topic.toString();
        if (this.log("_removeTopicAliasAndRecoverTopicName :: alias %d, topic %o", t11, r11), 0 === r11.length) {
          if (typeof t11 > "u" || typeof (r11 = this.topicAliasSend.getTopicByAlias(t11)) > "u") return Error("Unregistered Topic Alias");
          e11.topic = r11;
        }
        t11 && delete e11.properties.topicAlias;
      }
      _checkDisconnecting(e11) {
        return this.disconnecting && (e11 && e11 !== this.noop ? e11(Error("client disconnecting")) : this.emit("error", Error("client disconnecting"))), this.disconnecting;
      }
      _reconnect() {
        this.log("_reconnect: emitting reconnect to client"), this.emit("reconnect"), this.connected && !this.stream.destroyed ? (this.end(() => {
          this.connect();
        }), this.log("client already connected. disconnecting first.")) : (this.log("_reconnect: calling connect"), this.connect());
      }
      _setupReconnect() {
        this.disconnecting || this.reconnectSuppressed || this.reconnectTimer || !(this.options.reconnectPeriod > 0) ? this.log("_setupReconnect :: doing nothing...") : (this.reconnecting || (this.log("_setupReconnect :: emit `offline` state"), this.emit("offline"), this.log("_setupReconnect :: set `reconnecting` to `true`"), this.reconnecting = true), this.log("_setupReconnect :: setting reconnectTimer for %d ms", this.options.reconnectPeriod), this.reconnectTimer = setInterval(() => {
          this.log("reconnectTimer :: reconnect triggered!"), this._reconnect();
        }, this.options.reconnectPeriod));
      }
      _clearReconnect() {
        this.log("_clearReconnect : clearing reconnect timer"), this.reconnectTimer && (clearInterval(this.reconnectTimer), this.reconnectTimer = null);
      }
      _cleanUp(e11, t11, r11 = {}) {
        if (t11 && (this.log("_cleanUp :: done callback provided for on stream close"), this.stream.on("close", t11)), this.log("_cleanUp :: forced? %s", e11), e11) 0 === this.options.reconnectPeriod && this.options.clean && this._flush(), this.log("_cleanUp :: (%s) :: destroying stream", this.options.clientId), this.stream.destroy();
        else {
          let e12 = __spreadValues({ cmd: "disconnect" }, r11);
          this.log("_cleanUp :: (%s) :: call _sendPacket with disconnect packet", this.options.clientId), this._sendPacket(e12, () => {
            this.log("_cleanUp :: (%s) :: destroying stream", this.options.clientId), w2(() => {
              this.stream.end(() => {
                this.log("_cleanUp :: (%s) :: stream destroyed", this.options.clientId);
              });
            });
          });
        }
        this.disconnecting || this.reconnecting || (this.log("_cleanUp :: client not disconnecting/reconnecting. Clearing and resetting reconnect."), this._clearReconnect(), this._setupReconnect()), this._destroyKeepaliveManager(), t11 && !this.connected && (this.log("_cleanUp :: (%s) :: removing stream `done` callback `close` listener", this.options.clientId), this.stream.removeListener("close", t11), t11());
      }
      _storeAndSend(e11, t11, r11) {
        this.log("storeAndSend :: store packet with cmd %s to outgoingStore", e11.cmd);
        let n11 = e11, o11;
        if ("publish" === n11.cmd && (n11 = __spreadProps(__spreadValues({}, (0, l2.default)(e11)), { dup: true }), o11 = this._removeTopicAliasAndRecoverTopicName(n11))) return t11 && t11(o11);
        this.outgoingStore.put(n11, (n12) => {
          if (n12) return t11 && t11(n12);
          r11(), this._writePacket(e11, t11);
        });
      }
      _applyTopicAlias(e11) {
        if (5 === this.options.protocolVersion && "publish" === e11.cmd) {
          let t11;
          e11.properties && (t11 = e11.properties.topicAlias);
          let r11 = e11.topic.toString();
          if (0 === t11) return this.log("applyTopicAlias :: error out of range. topic: %s - alias: %d", r11, t11), Error("Sending Topic Alias out of range");
          if (this.topicAliasSend) {
            if (t11) {
              if (0 !== r11.length && (this.log("applyTopicAlias :: register topic: %s - alias: %d", r11, t11), !this.topicAliasSend.put(r11, t11))) return this.log("applyTopicAlias :: error out of range. topic: %s - alias: %d", r11, t11), Error("Sending Topic Alias out of range");
            } else 0 !== r11.length && (this.options.autoAssignTopicAlias ? (t11 = this.topicAliasSend.getAliasByTopic(r11)) ? (e11.topic = "", e11.properties = __spreadProps(__spreadValues({}, e11.properties), { topicAlias: t11 }), this.log("applyTopicAlias :: auto assign(use) topic: %s - alias: %d", r11, t11)) : (t11 = this.topicAliasSend.getLruAlias(), this.topicAliasSend.put(r11, t11), e11.properties = __spreadProps(__spreadValues({}, e11.properties), { topicAlias: t11 }), this.log("applyTopicAlias :: auto assign topic: %s - alias: %d", r11, t11)) : this.options.autoUseTopicAlias && (t11 = this.topicAliasSend.getAliasByTopic(r11)) && (e11.topic = "", e11.properties = __spreadProps(__spreadValues({}, e11.properties), { topicAlias: t11 }), this.log("applyTopicAlias :: auto use topic: %s - alias: %d", r11, t11)));
          } else if (t11) return this.log("applyTopicAlias :: error out of range. topic: %s - alias: %d", r11, t11), Error("Sending Topic Alias out of range");
        }
      }
      _checkOutgoingPublish(e11) {
        var _a2;
        if (5 !== this.options.protocolVersion || "publish" !== e11.cmd) return;
        if (((_a2 = e11.properties) == null ? void 0 : _a2.subscriptionIdentifier) !== void 0) return Error("Publish refused: a client must not send a Subscription Identifier");
        let t11 = this._serverProperties;
        if (!(!t11 || !this.connected)) {
          if (void 0 !== t11.maximumQoS && e11.qos > t11.maximumQoS) return Error(`Publish refused: QoS ${e11.qos} exceeds the server Maximum QoS ${t11.maximumQoS}`);
          if (e11.retain && false === t11.retainAvailable) return Error("Publish refused: the server does not support retained messages (Retain Available is 0)");
          if (t11.maximumPacketSize && k2(e11) > t11.maximumPacketSize) {
            let r11 = S2(this._publishAsSent(e11), this.options);
            if (r11 > t11.maximumPacketSize) return Error(`Publish refused: packet size ${r11} exceeds the server Maximum Packet Size ${t11.maximumPacketSize}`);
          }
        }
      }
      _publishAsSent(e11) {
        var _a2;
        let t11 = e11.topic.toString(), { autoAssignTopicAlias: r11, autoUseTopicAlias: n11 } = this.options;
        if (!this.topicAliasSend || 0 === t11.length || ((_a2 = e11.properties) == null ? void 0 : _a2.topicAlias) || !(r11 || n11)) return e11;
        let o11 = this.topicAliasSend.getAliasByTopic(t11);
        return o11 ? __spreadProps(__spreadValues({}, e11), { topic: "", properties: __spreadProps(__spreadValues({}, e11.properties), { topicAlias: o11 }) }) : r11 ? __spreadProps(__spreadValues({}, e11), { properties: __spreadProps(__spreadValues({}, e11.properties), { topicAlias: 1 }) }) : e11;
      }
      _failPublish(e11, t11, r11) {
        this.log("_failPublish :: %s", t11.message);
        let { messageId: n11 } = e11, o11 = e11.qos > 0 ? this.outgoing[n11] : void 0;
        if (!o11) {
          r11(t11);
          return;
        }
        delete this.outgoing[n11], this.outgoingStore.del({ messageId: n11 }, () => {
          this.messageIdProvider.deallocate(n11), w2(() => {
            o11.cb(t11), this._invokeStoreProcessingQueue();
          });
        });
      }
      _noop(e11) {
        this.log("noop ::", e11);
      }
      _writePacket(e11, t11) {
        this.log("_writePacket :: packet: %O", e11), this.log("_writePacket :: emitting `packetsend`"), this.emit("packetsend", e11), this.log("_writePacket :: writing to stream");
        let r11 = s2.default.writeToStream(e11, this.stream, this.options);
        this.log("_writePacket :: writeToStream result %s", r11), !r11 && t11 && t11 !== this.noop ? (this.log("_writePacket :: handle events on `drain` once through callback."), this.stream.once("drain", t11)) : t11 && (this.log("_writePacket :: invoking cb"), t11());
      }
      _sendPacket(e11, t11, r11, n11) {
        this.log("_sendPacket :: (%s) ::  start", this.options.clientId), r11 = r11 || this.noop, t11 = t11 || this.noop;
        let o11 = this._checkOutgoingPublish(e11) || this._applyTopicAlias(e11);
        if (o11) {
          this._failPublish(e11, o11, t11);
          return;
        }
        if (!this.connected) {
          if ("auth" === e11.cmd) {
            this._writePacket(e11, t11);
            return;
          }
          this.log("_sendPacket :: client not connected. Storing packet offline."), this._storePacket(e11, t11, r11);
          return;
        }
        if (n11) {
          this._writePacket(e11, t11);
          return;
        }
        switch (e11.cmd) {
          case "publish":
            break;
          case "pubrel":
            this._storeAndSend(e11, t11, r11);
            return;
          default:
            this._writePacket(e11, t11);
            return;
        }
        switch (e11.qos) {
          case 2:
          case 1:
            this._storeAndSend(e11, t11, r11);
            break;
          default:
            this._writePacket(e11, t11);
        }
        this.log("_sendPacket :: (%s) ::  end", this.options.clientId);
      }
      _storePacket(e11, t11, r11) {
        this.log("_storePacket :: packet: %o", e11), this.log("_storePacket :: cb? %s", !!t11), r11 = r11 || this.noop;
        let n11 = e11;
        if ("publish" === n11.cmd) {
          n11 = (0, l2.default)(e11);
          let r12 = this._removeTopicAliasAndRecoverTopicName(n11);
          if (r12) return t11 && t11(r12);
        }
        let o11 = n11.qos || 0;
        0 === o11 && this.queueQoSZero || "publish" !== n11.cmd ? this.queue.push({ packet: n11, cb: t11 }) : o11 > 0 ? (t11 = this.outgoing[n11.messageId] ? this.outgoing[n11.messageId].cb : null, this.outgoingStore.put(n11, (e12) => {
          if (e12) return t11 && t11(e12);
          r11();
        })) : t11 && t11(Error("No connection to broker"));
      }
      get serverProperties() {
        return this._serverProperties;
      }
      get keepalive() {
        var _a2;
        let e11 = this.connected ? (_a2 = this._serverProperties) == null ? void 0 : _a2.serverKeepAlive : void 0;
        return e11 && this.options.keepalive ? e11 : this.options.keepalive;
      }
      _setupKeepaliveManager() {
        this.log("_setupKeepaliveManager :: keepalive %d (seconds)", this.keepalive), !this.keepaliveManager && this.keepalive && (this.keepaliveManager = new _2.default(this, this.options.timerVariant));
      }
      _destroyKeepaliveManager() {
        this.keepaliveManager && (this.log("_destroyKeepaliveManager :: destroying keepalive manager"), this.keepaliveManager.destroy(), this.keepaliveManager = null);
      }
      reschedulePing(e11 = false) {
        this.keepaliveManager && this.keepalive && (e11 || this.options.reschedulePings) && this._reschedulePing();
      }
      _reschedulePing() {
        this.log("_reschedulePing :: rescheduling ping"), this.keepaliveManager.reschedule();
      }
      sendPing() {
        this.log("_sendPing :: sending pingreq"), this._sendPacket({ cmd: "pingreq" });
      }
      onKeepaliveTimeout() {
        this.log("onKeepaliveTimeout :: calling _cleanUp with force true"), this._cleanUp(true), this.emit("error", Error("Keepalive timeout"));
      }
      _resubscribe() {
        this.log("_resubscribe");
        let e11 = Object.keys(this._resubscribeTopics);
        if (!this._firstConnection && (this.options.clean || this.options.protocolVersion >= 4 && !this.connackPacket.sessionPresent) && e11.length > 0) {
          if (this.options.resubscribe) {
            if (5 === this.options.protocolVersion) {
              this.log("_resubscribe: protocolVersion 5");
              for (let t11 = 0; t11 < e11.length; t11++) {
                let r11 = {};
                r11[e11[t11]] = this._resubscribeTopics[e11[t11]], r11.resubscribe = true, this.subscribe(r11, { properties: r11[e11[t11]].properties });
              }
            } else this._resubscribeTopics.resubscribe = true, this.subscribe(this._resubscribeTopics);
          } else this._resubscribeTopics = {};
        }
        this._firstConnection = false;
      }
      _onConnect(e11) {
        if (this.disconnected) {
          this.emit("connect", e11);
          return;
        }
        this.connackPacket = e11;
        let t11 = !this.options.clean && (this.options.protocolVersion < 4 || true === e11.sessionPresent);
        t11 || this._discardIncomingQoS2State();
        let r11 = 5 === this.options.protocolVersion && !this.options.clean && !t11;
        r11 && this.log("_onConnect :: session not resumed, dropping sent messages from the outgoing store"), this.messageIdProvider.clear(), this.connected = true, this._setupKeepaliveManager();
        let n11 = () => {
          let t12 = this.outgoingStore.createStream(), o11 = () => {
            t12.destroy(), t12 = null, this._flushStoreProcessingQueue(), i5();
          }, i5 = () => {
            this._storeProcessing = false, this._packetIdsDuringStoreProcessing = {};
          };
          this.once("close", o11), t12.on("error", (e12) => {
            i5(), this._flushStoreProcessingQueue(), this.removeListener("close", o11), this.emit("error", e12);
          });
          let s3 = () => {
            if (!t12) return;
            let e12 = t12.read(1), n12;
            if (!e12) {
              t12.once("readable", s3);
              return;
            }
            if (this._storeProcessing = true, this._packetIdsDuringStoreProcessing[e12.messageId]) {
              s3();
              return;
            }
            let o12 = "publish" === e12.cmd && !e12.dup;
            if (r11 && !o12) {
              this._discardOutgoingSessionPacket(e12, s3);
              return;
            }
            this.disconnecting || this.reconnectTimer ? t12.destroy && t12.destroy() : (n12 = this.outgoing[e12.messageId] ? this.outgoing[e12.messageId].cb : null, this.outgoing[e12.messageId] = { volatile: false, cmd: e12.cmd, cb(e13, t13) {
              n12 && n12(e13, t13), s3();
            } }, this._packetIdsDuringStoreProcessing[e12.messageId] = true, this.messageIdProvider.register(e12.messageId) ? o12 ? this._sendNeverSentPacket(e12) : this._sendPacket(e12, void 0, void 0, true) : this.log("messageId: %d has already used.", e12.messageId));
          };
          t12.on("end", () => {
            let t13 = true;
            for (let e12 in this._packetIdsDuringStoreProcessing) if (!this._packetIdsDuringStoreProcessing[e12]) {
              t13 = false;
              break;
            }
            this.removeListener("close", o11), t13 ? (i5(), this._invokeAllStoreProcessingQueue(), this.emit("connect", e11)) : n11();
          }), s3();
        };
        n11();
      }
      _invokeStoreProcessingQueue() {
        if (!this._storeProcessing && this._storeProcessingQueue.length > 0) {
          let e11 = this._storeProcessingQueue[0];
          if (e11 && e11.invoke()) return this._storeProcessingQueue.shift(), true;
        }
        return false;
      }
      _invokeAllStoreProcessingQueue() {
        for (; this._invokeStoreProcessingQueue(); ) ;
      }
      _flushStoreProcessingQueue() {
        for (let e11 of this._storeProcessingQueue) e11.cbStorePut && e11.cbStorePut(Error("Connection closed")), e11.callback && e11.callback(Error("Connection closed"));
        this._storeProcessingQueue.splice(0);
      }
      _sendNeverSentPacket(e11) {
        this.outgoingStore.put(__spreadProps(__spreadValues({}, e11), { dup: true }), (t11) => {
          t11 && this.log("_sendNeverSentPacket :: put error for messageId %d, sending anyway: %o", e11.messageId, t11), this._sendPacket(e11, void 0, void 0, true);
        });
      }
      _discardOutgoingSessionPacket(e11, t11) {
        let { messageId: r11 } = e11, n11 = this.outgoing[r11];
        delete this.outgoing[r11], this._packetIdsDuringStoreProcessing[r11] = true, this.log("_discardOutgoingSessionPacket :: session not resumed, dropping %s %d (topic %s, %s)", e11.cmd, r11, e11.topic, n11 ? "callback failed" : "no pending callback"), this.outgoingStore.del({ messageId: r11 }, (o11) => {
          o11 && this.log("_discardOutgoingSessionPacket :: del error for messageId %d: %o", r11, o11), n11 && n11.cb(Error("pubrel" === e11.cmd ? "Session lost (Session Present 0) before PUBCOMP: the delivery outcome of the QoS 2 message is unknown" : "Session lost (Session Present 0): the message was sent but not acknowledged, and is not sent again")), (0, b2.nextTick)(t11);
        });
      }
      _removeOutgoingAndStoreMessage(e11, t11) {
        delete this.outgoing[e11], this.outgoingStore.del({ messageId: e11 }, (r11, n11) => {
          t11(r11, n11), this.messageIdProvider.deallocate(e11), this._invokeStoreProcessingQueue();
        });
      }
    }, __publicField(_a, "VERSION", b2.MQTTJS_VERSION), _a);
    e10.default = x2;
  }), rU = l((e10) => {
    p(), e9(), e0(), Object.defineProperty(e10, "__esModule", { value: true });
    var t10 = rt(), r10 = class {
      constructor() {
        __publicField(this, "numberAllocator");
        __publicField(this, "lastId");
        this.numberAllocator = new t10.NumberAllocator(1, 65535);
      }
      allocate() {
        return this.lastId = this.numberAllocator.alloc(), this.lastId;
      }
      getLastAllocated() {
        return this.lastId;
      }
      register(e11) {
        return this.numberAllocator.use(e11);
      }
      deallocate(e11) {
        this.numberAllocator.free(e11);
      }
      clear() {
        this.numberAllocator.clear();
      }
    };
    e10.default = r10;
  }), rD = a(() => {
    p(), e9(), e0(), th = {}, td = false, (tg = (function() {
      if (td) return th;
      td = true;
      let e10 = /^xn--/, t10 = /[^\0-\x7F]/, r10 = /[\x2E\u3002\uFF0E\uFF61]/g, n10 = { overflow: "Overflow: input needs wider integers to process", "not-basic": "Illegal input >= 0x80 (not a basic code point)", "invalid-input": "Invalid input" }, o10 = Math.floor, i4 = String.fromCharCode;
      function s2(e11) {
        throw RangeError(n10[e11]);
      }
      function a2(e11, t11) {
        let n11 = e11.split("@"), o11 = "";
        return n11.length > 1 && (o11 = n11[0] + "@", e11 = n11[1]), o11 + (function(e12, t12) {
          let r11 = [], n12 = e12.length;
          for (; n12--; ) r11[n12] = t12(e12[n12]);
          return r11;
        })((e11 = e11.replace(r10, ".")).split("."), t11).join(".");
      }
      function l2(e11) {
        let t11 = [], r11 = 0, n11 = e11.length;
        for (; r11 < n11; ) {
          let o11 = e11.charCodeAt(r11++);
          if (o11 >= 55296 && o11 <= 56319 && r11 < n11) {
            let n12 = e11.charCodeAt(r11++);
            (64512 & n12) == 56320 ? t11.push(((1023 & o11) << 10) + (1023 & n12) + 65536) : (t11.push(o11), r11--);
          } else t11.push(o11);
        }
        return t11;
      }
      let u2 = function(e11, t11) {
        return e11 + 22 + 75 * (e11 < 26) - ((0 != t11) << 5);
      }, c2 = function(e11, t11, r11) {
        let n11 = 0;
        for (e11 = r11 ? o10(e11 / 700) : e11 >> 1, e11 += o10(e11 / t11); e11 > 455; n11 += 36) e11 = o10(e11 / 35);
        return o10(n11 + 36 * e11 / (e11 + 38));
      }, f2 = function(e11) {
        let t11 = [], r11 = e11.length, n11 = 0, i5 = 128, a3 = 72, l3 = e11.lastIndexOf("-");
        l3 < 0 && (l3 = 0);
        for (let r12 = 0; r12 < l3; ++r12) e11.charCodeAt(r12) >= 128 && s2("not-basic"), t11.push(e11.charCodeAt(r12));
        for (let f3 = l3 > 0 ? l3 + 1 : 0; f3 < r11; ) {
          let l4 = n11;
          for (let t12 = 1, i6 = 36; ; i6 += 36) {
            var u3;
            f3 >= r11 && s2("invalid-input");
            let l5 = (u3 = e11.charCodeAt(f3++)) >= 48 && u3 < 58 ? 26 + (u3 - 48) : u3 >= 65 && u3 < 91 ? u3 - 65 : u3 >= 97 && u3 < 123 ? u3 - 97 : 36;
            l5 >= 36 && s2("invalid-input"), l5 > o10((2147483647 - n11) / t12) && s2("overflow"), n11 += l5 * t12;
            let c3 = i6 <= a3 ? 1 : i6 >= a3 + 26 ? 26 : i6 - a3;
            if (l5 < c3) break;
            let p4 = 36 - c3;
            t12 > o10(2147483647 / p4) && s2("overflow"), t12 *= p4;
          }
          let p3 = t11.length + 1;
          a3 = c2(n11 - l4, p3, 0 == l4), o10(n11 / p3) > 2147483647 - i5 && s2("overflow"), i5 += o10(n11 / p3), n11 %= p3, t11.splice(n11++, 0, i5);
        }
        return String.fromCodePoint(...t11);
      }, p2 = function(e11) {
        let t11 = [], r11 = (e11 = l2(e11)).length, n11 = 128, a3 = 0, f3 = 72;
        for (let r12 of e11) r12 < 128 && t11.push(i4(r12));
        let p3 = t11.length, h2 = p3;
        for (p3 && t11.push("-"); h2 < r11; ) {
          let r12 = 2147483647;
          for (let t12 of e11) t12 >= n11 && t12 < r12 && (r12 = t12);
          let l3 = h2 + 1;
          for (let d2 of (r12 - n11 > o10((2147483647 - a3) / l3) && s2("overflow"), a3 += (r12 - n11) * l3, n11 = r12, e11)) if (d2 < n11 && ++a3 > 2147483647 && s2("overflow"), d2 === n11) {
            let e12 = a3;
            for (let r13 = 36; ; r13 += 36) {
              let n12 = r13 <= f3 ? 1 : r13 >= f3 + 26 ? 26 : r13 - f3;
              if (e12 < n12) break;
              let s3 = e12 - n12, a4 = 36 - n12;
              t11.push(i4(u2(n12 + s3 % a4, 0))), e12 = o10(s3 / a4);
            }
            t11.push(i4(u2(e12, 0))), f3 = c2(a3, l3, h2 === p3), a3 = 0, ++h2;
          }
          ++a3, ++n11;
        }
        return t11.join("");
      };
      return th = { version: "2.3.1", ucs2: { decode: l2, encode: (e11) => String.fromCodePoint(...e11) }, decode: f2, encode: p2, toASCII: function(e11) {
        return a2(e11, function(e12) {
          return t10.test(e12) ? "xn--" + p2(e12) : e12;
        });
      }, toUnicode: function(t11) {
        return a2(t11, function(t12) {
          return e10.test(t12) ? f2(t12.slice(4).toLowerCase()) : t12;
        });
      } };
    })()).decode, tg.encode, tg.toASCII, tg.toUnicode, tg.ucs2, tg.version;
  });
  function rF() {
    return r3 || (r3 = true, r2 = SyntaxError), r2;
  }
  function rW() {
    return r5 || (r5 = true, r6 = TypeError), r6;
  }
  function r$() {
    if (ni) return no;
    ni = true;
    var e10 = (function() {
      if (nn) return nr;
      nn = true;
      var e11 = Object.prototype.toString, t10 = Math.max, r10 = function(e12, t11) {
        for (var r11 = [], n11 = 0; n11 < e12.length; n11 += 1) r11[n11] = e12[n11];
        for (var o11 = 0; o11 < t11.length; o11 += 1) r11[o11 + e12.length] = t11[o11];
        return r11;
      }, n10 = function(e12, t11) {
        for (var r11 = [], n11 = t11, o11 = 0; n11 < e12.length; n11 += 1, o11 += 1) r11[o11] = e12[n11];
        return r11;
      }, o10 = function(e12, t11) {
        for (var r11 = "", n11 = 0; n11 < e12.length; n11 += 1) r11 += e12[n11], n11 + 1 < e12.length && (r11 += t11);
        return r11;
      };
      return nr = function(i4) {
        var s2 = this;
        if ("function" != typeof s2 || "[object Function]" !== e11.apply(s2)) throw TypeError("Function.prototype.bind called on incompatible " + s2);
        for (var a2, l2 = n10(arguments, 1), u2 = t10(0, s2.length - l2.length), c2 = [], f2 = 0; f2 < u2; f2++) c2[f2] = "$" + f2;
        if (a2 = Function("binder", "return function (" + o10(c2, ",") + "){ return binder.apply(this,arguments); }")(function() {
          if (this instanceof a2) {
            var e12 = s2.apply(this, r10(l2, arguments));
            return Object(e12) === e12 ? e12 : this;
          }
          return s2.apply(i4, r10(l2, arguments));
        }), s2.prototype) {
          var p2 = function() {
          };
          p2.prototype = s2.prototype, a2.prototype = new p2(), p2.prototype = null;
        }
        return a2;
      };
    })();
    return no = Function.prototype.bind || e10;
  }
  function rq() {
    if (nu) return nl;
    nu = true;
    var e10, t10 = (rK || (rK = true, rG = Error), rG), r10 = (rJ || (rJ = true, rY = EvalError), rY), n10 = (rZ || (rZ = true, rX = RangeError), rX), o10 = (r1 || (r1 = true, r0 = ReferenceError), r0), i4 = rF(), s2 = rW(), a2 = (r8 || (r8 = true, r4 = URIError), r4), l2 = Function, u2 = function(e11) {
      try {
        return l2('"use strict"; return (' + e11 + ").constructor;")();
      } catch (e12) {
      }
    }, c2 = Object.getOwnPropertyDescriptor;
    if (c2) try {
      c2({}, "");
    } catch (e11) {
      c2 = null;
    }
    var f2 = function() {
      throw new s2();
    }, p2 = c2 ? (function() {
      try {
        return arguments.callee, f2;
      } catch (e11) {
        try {
          return c2(arguments, "callee").get;
        } catch (e12) {
          return f2;
        }
      }
    })() : f2, h2 = (function() {
      if (r7) return r9;
      r7 = true;
      var e11 = "u" > typeof Symbol && Symbol, t11 = (rQ || (rQ = true, rz = function() {
        if ("function" != typeof Symbol || "function" != typeof Object.getOwnPropertySymbols) return false;
        if ("symbol" == typeof Symbol.iterator) return true;
        var e12 = {}, t12 = /* @__PURE__ */ Symbol("test"), r11 = Object(t12);
        if ("string" == typeof t12 || "[object Symbol]" !== Object.prototype.toString.call(t12) || "[object Symbol]" !== Object.prototype.toString.call(r11)) return false;
        for (t12 in e12[t12] = 42, e12) return false;
        if ("function" == typeof Object.keys && 0 !== Object.keys(e12).length || "function" == typeof Object.getOwnPropertyNames && 0 !== Object.getOwnPropertyNames(e12).length) return false;
        var n11 = Object.getOwnPropertySymbols(e12);
        if (1 !== n11.length || n11[0] !== t12 || !Object.prototype.propertyIsEnumerable.call(e12, t12)) return false;
        if ("function" == typeof Object.getOwnPropertyDescriptor) {
          var o11 = Object.getOwnPropertyDescriptor(e12, t12);
          if (42 !== o11.value || true !== o11.enumerable) return false;
        }
        return true;
      }), rz);
      return r9 = function() {
        return "function" == typeof e11 && "function" == typeof Symbol && "symbol" == typeof e11("foo") && "symbol" == typeof /* @__PURE__ */ Symbol("bar") && t11();
      };
    })()(), d2 = (function() {
      if (nt) return ne;
      nt = true;
      var e11 = { __proto__: null, foo: {} }, t11 = Object;
      return ne = function() {
        return { __proto__: e11 }.foo === e11.foo && !(e11 instanceof t11);
      };
    })()(), g2 = Object.getPrototypeOf || (d2 ? function(e11) {
      return e11.__proto__;
    } : null), y2 = {}, b2 = typeof Uint8Array > "u" || !g2 ? e10 : g2(Uint8Array), m2 = { __proto__: null, "%AggregateError%": typeof AggregateError > "u" ? e10 : AggregateError, "%Array%": Array, "%ArrayBuffer%": typeof ArrayBuffer > "u" ? e10 : ArrayBuffer, "%ArrayIteratorPrototype%": h2 && g2 ? g2([][Symbol.iterator]()) : e10, "%AsyncFromSyncIteratorPrototype%": e10, "%AsyncFunction%": y2, "%AsyncGenerator%": y2, "%AsyncGeneratorFunction%": y2, "%AsyncIteratorPrototype%": y2, "%Atomics%": typeof Atomics > "u" ? e10 : Atomics, "%BigInt%": typeof BigInt > "u" ? e10 : BigInt, "%BigInt64Array%": typeof BigInt64Array > "u" ? e10 : BigInt64Array, "%BigUint64Array%": typeof BigUint64Array > "u" ? e10 : BigUint64Array, "%Boolean%": Boolean, "%DataView%": typeof DataView > "u" ? e10 : DataView, "%Date%": Date, "%decodeURI%": decodeURI, "%decodeURIComponent%": decodeURIComponent, "%encodeURI%": encodeURI, "%encodeURIComponent%": encodeURIComponent, "%Error%": t10, "%eval%": eval, "%EvalError%": r10, "%Float32Array%": typeof Float32Array > "u" ? e10 : Float32Array, "%Float64Array%": typeof Float64Array > "u" ? e10 : Float64Array, "%FinalizationRegistry%": typeof FinalizationRegistry > "u" ? e10 : FinalizationRegistry, "%Function%": l2, "%GeneratorFunction%": y2, "%Int8Array%": typeof Int8Array > "u" ? e10 : Int8Array, "%Int16Array%": typeof Int16Array > "u" ? e10 : Int16Array, "%Int32Array%": typeof Int32Array > "u" ? e10 : Int32Array, "%isFinite%": isFinite, "%isNaN%": isNaN, "%IteratorPrototype%": h2 && g2 ? g2(g2([][Symbol.iterator]())) : e10, "%JSON%": "object" == typeof JSON ? JSON : e10, "%Map%": typeof Map > "u" ? e10 : Map, "%MapIteratorPrototype%": !(typeof Map > "u") && h2 && g2 ? g2((/* @__PURE__ */ new Map())[Symbol.iterator]()) : e10, "%Math%": Math, "%Number%": Number, "%Object%": Object, "%parseFloat%": parseFloat, "%parseInt%": parseInt, "%Promise%": typeof Promise > "u" ? e10 : Promise, "%Proxy%": typeof Proxy > "u" ? e10 : Proxy, "%RangeError%": n10, "%ReferenceError%": o10, "%Reflect%": typeof Reflect > "u" ? e10 : Reflect, "%RegExp%": RegExp, "%Set%": typeof Set > "u" ? e10 : Set, "%SetIteratorPrototype%": !(typeof Set > "u") && h2 && g2 ? g2((/* @__PURE__ */ new Set())[Symbol.iterator]()) : e10, "%SharedArrayBuffer%": typeof SharedArrayBuffer > "u" ? e10 : SharedArrayBuffer, "%String%": String, "%StringIteratorPrototype%": h2 && g2 ? g2(""[Symbol.iterator]()) : e10, "%Symbol%": h2 ? Symbol : e10, "%SyntaxError%": i4, "%ThrowTypeError%": p2, "%TypedArray%": b2, "%TypeError%": s2, "%Uint8Array%": typeof Uint8Array > "u" ? e10 : Uint8Array, "%Uint8ClampedArray%": typeof Uint8ClampedArray > "u" ? e10 : Uint8ClampedArray, "%Uint16Array%": typeof Uint16Array > "u" ? e10 : Uint16Array, "%Uint32Array%": typeof Uint32Array > "u" ? e10 : Uint32Array, "%URIError%": a2, "%WeakMap%": typeof WeakMap > "u" ? e10 : WeakMap, "%WeakRef%": typeof WeakRef > "u" ? e10 : WeakRef, "%WeakSet%": typeof WeakSet > "u" ? e10 : WeakSet };
    if (g2) try {
      null.error;
    } catch (e11) {
      var _2 = g2(g2(e11));
      m2["%Error.prototype%"] = _2;
    }
    var v2 = function e11(t11) {
      var r11;
      if ("%AsyncFunction%" === t11) r11 = u2("async function () {}");
      else if ("%GeneratorFunction%" === t11) r11 = u2("function* () {}");
      else if ("%AsyncGeneratorFunction%" === t11) r11 = u2("async function* () {}");
      else if ("%AsyncGenerator%" === t11) {
        var n11 = e11("%AsyncGeneratorFunction%");
        n11 && (r11 = n11.prototype);
      } else if ("%AsyncIteratorPrototype%" === t11) {
        var o11 = e11("%AsyncGenerator%");
        o11 && g2 && (r11 = g2(o11.prototype));
      }
      return m2[t11] = r11, r11;
    }, w2 = { __proto__: null, "%ArrayBufferPrototype%": ["ArrayBuffer", "prototype"], "%ArrayPrototype%": ["Array", "prototype"], "%ArrayProto_entries%": ["Array", "prototype", "entries"], "%ArrayProto_forEach%": ["Array", "prototype", "forEach"], "%ArrayProto_keys%": ["Array", "prototype", "keys"], "%ArrayProto_values%": ["Array", "prototype", "values"], "%AsyncFunctionPrototype%": ["AsyncFunction", "prototype"], "%AsyncGenerator%": ["AsyncGeneratorFunction", "prototype"], "%AsyncGeneratorPrototype%": ["AsyncGeneratorFunction", "prototype", "prototype"], "%BooleanPrototype%": ["Boolean", "prototype"], "%DataViewPrototype%": ["DataView", "prototype"], "%DatePrototype%": ["Date", "prototype"], "%ErrorPrototype%": ["Error", "prototype"], "%EvalErrorPrototype%": ["EvalError", "prototype"], "%Float32ArrayPrototype%": ["Float32Array", "prototype"], "%Float64ArrayPrototype%": ["Float64Array", "prototype"], "%FunctionPrototype%": ["Function", "prototype"], "%Generator%": ["GeneratorFunction", "prototype"], "%GeneratorPrototype%": ["GeneratorFunction", "prototype", "prototype"], "%Int8ArrayPrototype%": ["Int8Array", "prototype"], "%Int16ArrayPrototype%": ["Int16Array", "prototype"], "%Int32ArrayPrototype%": ["Int32Array", "prototype"], "%JSONParse%": ["JSON", "parse"], "%JSONStringify%": ["JSON", "stringify"], "%MapPrototype%": ["Map", "prototype"], "%NumberPrototype%": ["Number", "prototype"], "%ObjectPrototype%": ["Object", "prototype"], "%ObjProto_toString%": ["Object", "prototype", "toString"], "%ObjProto_valueOf%": ["Object", "prototype", "valueOf"], "%PromisePrototype%": ["Promise", "prototype"], "%PromiseProto_then%": ["Promise", "prototype", "then"], "%Promise_all%": ["Promise", "all"], "%Promise_reject%": ["Promise", "reject"], "%Promise_resolve%": ["Promise", "resolve"], "%RangeErrorPrototype%": ["RangeError", "prototype"], "%ReferenceErrorPrototype%": ["ReferenceError", "prototype"], "%RegExpPrototype%": ["RegExp", "prototype"], "%SetPrototype%": ["Set", "prototype"], "%SharedArrayBufferPrototype%": ["SharedArrayBuffer", "prototype"], "%StringPrototype%": ["String", "prototype"], "%SymbolPrototype%": ["Symbol", "prototype"], "%SyntaxErrorPrototype%": ["SyntaxError", "prototype"], "%TypedArrayPrototype%": ["TypedArray", "prototype"], "%TypeErrorPrototype%": ["TypeError", "prototype"], "%Uint8ArrayPrototype%": ["Uint8Array", "prototype"], "%Uint8ClampedArrayPrototype%": ["Uint8ClampedArray", "prototype"], "%Uint16ArrayPrototype%": ["Uint16Array", "prototype"], "%Uint32ArrayPrototype%": ["Uint32Array", "prototype"], "%URIErrorPrototype%": ["URIError", "prototype"], "%WeakMapPrototype%": ["WeakMap", "prototype"], "%WeakSetPrototype%": ["WeakSet", "prototype"] }, S2 = r$(), E2 = (function() {
      if (na) return ns;
      na = true;
      var e11 = Function.prototype.call, t11 = Object.prototype.hasOwnProperty;
      return ns = r$().call(e11, t11);
    })(), A2 = S2.call(Function.call, Array.prototype.concat), k2 = S2.call(Function.apply, Array.prototype.splice), I2 = S2.call(Function.call, String.prototype.replace), x2 = S2.call(Function.call, String.prototype.slice), O2 = S2.call(Function.call, RegExp.prototype.exec), P2 = /[^%.[\]]+|\[(?:(-?\d+(?:\.\d+)?)|(["'])((?:(?!\2)[^\\]|\\.)*?)\2)\]|(?=(?:\.|\[\])(?:\.|\[\]|%$))/g, T2 = /\\(\\)?/g, R2 = function(e11) {
      var t11 = x2(e11, 0, 1), r11 = x2(e11, -1);
      if ("%" === t11 && "%" !== r11) throw new i4("invalid intrinsic syntax, expected closing `%`");
      if ("%" === r11 && "%" !== t11) throw new i4("invalid intrinsic syntax, expected opening `%`");
      var n11 = [];
      return I2(e11, P2, function(e12, t12, r12, o11) {
        n11[n11.length] = r12 ? I2(o11, T2, "$1") : t12 || e12;
      }), n11;
    }, C2 = function(e11, t11) {
      var r11, n11 = e11;
      if (E2(w2, n11) && (n11 = "%" + (r11 = w2[n11])[0] + "%"), E2(m2, n11)) {
        var o11 = m2[n11];
        if (o11 === y2 && (o11 = v2(n11)), typeof o11 > "u" && !t11) throw new s2("intrinsic " + e11 + " exists, but is not available. Please file an issue!");
        return { alias: r11, name: n11, value: o11 };
      }
      throw new i4("intrinsic " + e11 + " does not exist!");
    };
    return nl = function(e11, t11) {
      if ("string" != typeof e11 || 0 === e11.length) throw new s2("intrinsic name must be a non-empty string");
      if (arguments.length > 1 && "boolean" != typeof t11) throw new s2('"allowMissing" argument must be a boolean');
      if (null === O2(/^%?[^%]*%?$/, e11)) throw new i4("`%` may not be present anywhere but at the beginning and end of the intrinsic name");
      var r11 = R2(e11), n11 = r11.length > 0 ? r11[0] : "", o11 = C2("%" + n11 + "%", t11), a3 = o11.name, l3 = o11.value, u3 = false, f3 = o11.alias;
      f3 && (n11 = f3[0], k2(r11, A2([0, 1], f3)));
      for (var p3 = 1, h3 = true; p3 < r11.length; p3 += 1) {
        var d3 = r11[p3], g3 = x2(d3, 0, 1), y3 = x2(d3, -1);
        if (('"' === g3 || "'" === g3 || "`" === g3 || '"' === y3 || "'" === y3 || "`" === y3) && g3 !== y3) throw new i4("property names with quotes must have matching quotes");
        if ("constructor" !== d3 && h3 || (u3 = true), n11 += "." + d3, E2(m2, a3 = "%" + n11 + "%")) l3 = m2[a3];
        else if (null != l3) {
          if (!(d3 in l3)) {
            if (!t11) throw new s2("base intrinsic for " + e11 + " exists, but the property is not available.");
            return;
          }
          if (c2 && p3 + 1 >= r11.length) {
            var b3 = c2(l3, d3);
            l3 = (h3 = !!b3) && "get" in b3 && !("originalValue" in b3.get) ? b3.get : l3[d3];
          } else h3 = E2(l3, d3), l3 = l3[d3];
          h3 && !u3 && (m2[a3] = l3);
        }
      }
      return l3;
    };
  }
  function rV() {
    if (nf) return nc;
    nf = true;
    var e10 = rq()("%Object.defineProperty%", true) || false;
    if (e10) try {
      e10({}, "a", { value: 1 });
    } catch (e11) {
      e10 = false;
    }
    return nc = e10;
  }
  function rH() {
    if (nh) return np;
    nh = true;
    var e10 = rq()("%Object.getOwnPropertyDescriptor%", true);
    if (e10) try {
      e10([], "length");
    } catch (e11) {
      e10 = null;
    }
    return np = e10;
  }
  var rz, rQ, rG, rK, rY, rJ, rX, rZ, r0, r1, r2, r3, r6, r5, r4, r8, r9, r7, ne, nt, nr, nn, no, ni, ns, na, nl, nu, nc, nf, np, nh, nd, ng, ny, nb, nm, n_, nv, nw, nS, nE, nA = a(() => {
    p(), e9(), e0(), rz = {}, rQ = false, rG = {}, rK = false, rY = {}, rJ = false, rX = {}, rZ = false, r0 = {}, r1 = false, r2 = {}, r3 = false, r6 = {}, r5 = false, r4 = {}, r8 = false, r9 = {}, r7 = false, ne = {}, nt = false, nr = {}, nn = false, no = {}, ni = false, ns = {}, na = false, nl = {}, nu = false, nc = {}, nf = false, np = {}, nh = false, nd = {}, ng = false, ny = {}, nb = false, nm = {}, n_ = false, nv = {}, nw = false, nS = {}, nE = false;
  });
  function nk(e10) {
    throw Error("Node.js process " + e10 + " is not supported by JSPM core outside of Node.js");
  }
  function nI() {
    n$ && nq && (n$ = false, nq.length ? nW = nq.concat(nW) : nV = -1, nW.length && nx());
  }
  function nx() {
    if (!n$) {
      var e10 = setTimeout(nI, 0);
      n$ = true;
      for (var t10 = nW.length; t10; ) {
        for (nq = nW, nW = []; ++nV < t10; ) nq && nq[nV].run();
        nV = -1, t10 = nW.length;
      }
      nq = null, n$ = false, clearTimeout(e10);
    }
  }
  function nO(e10) {
    var t10 = Array(arguments.length - 1);
    if (arguments.length > 1) for (var r10 = 1; r10 < arguments.length; r10++) t10[r10 - 1] = arguments[r10];
    nW.push(new nP(e10, t10)), 1 !== nW.length || n$ || setTimeout(nx, 0);
  }
  function nP(e10, t10) {
    this.fun = e10, this.array = t10;
  }
  function nT() {
  }
  function nR(e10) {
    nk("_linkedBinding");
  }
  function nC(e10) {
    nk("dlopen");
  }
  function nM() {
    return [];
  }
  function nj() {
    return [];
  }
  function nN(e10, t10) {
    if (!e10) throw Error(t10 || "assertion error");
  }
  function nB() {
    return false;
  }
  function nL() {
    return oE.now() / 1e3;
  }
  function nU(e10) {
    var t10 = Math.floor((Date.now() - oE.now()) * 1e-3), r10 = 1e-3 * oE.now(), n10 = Math.floor(r10) + t10, o10 = Math.floor(r10 % 1 * 1e9);
    return e10 && (n10 -= e10[0], (o10 -= e10[1]) < 0 && (n10--, o10 += ok)), [n10, o10];
  }
  function nD() {
    return oN;
  }
  function nF(e10) {
    return [];
  }
  var nW, n$, nq, nV, nH, nz, nQ, nG, nK, nY, nJ, nX, nZ, n0, n1, n2, n3, n6, n5, n4, n8, n9, n7, oe, ot, or, on, oo, oi, os, oa, ol, ou, oc, of, op, oh, od, og, oy, ob, om, o_, ov, ow, oS, oE, oA, ok, oI, ox, oO, oP, oT, oR, oC, oM, oj, oN, oB, oL, oU, oD = a(() => {
    p(), e9(), e0(), nW = [], n$ = false, nV = -1, nP.prototype.run = function() {
      this.fun.apply(null, this.array);
    }, nH = "browser", nz = "browser", nQ = { PATH: "/usr/bin", LANG: navigator.language + ".UTF-8", PWD: "/", HOME: "/home", TMP: "/tmp" }, nG = ["/usr/bin/node"], nK = [], nY = "v16.8.0", nJ = {}, nX = function(e10, t10) {
      console.warn((t10 ? t10 + ": " : "") + e10);
    }, nZ = function(e10) {
      nk("binding");
    }, n0 = function(e10) {
      return 0;
    }, n1 = function() {
      return "/";
    }, n2 = function(e10) {
    }, n3 = { name: "node", sourceUrl: "", headersUrl: "", libUrl: "" }, n6 = nT, n5 = [], n4 = {}, n8 = {}, n9 = nT, n7 = nT, ot = oe = function() {
      return {};
    }, or = oe, on = nT, oo = nT, oi = nT, os = {}, oa = { inspector: false, debug: false, uv: false, ipv6: false, tls_alpn: false, tls_sni: false, tls_ocsp: false, tls: false, cached_builtins: true }, ol = nT, ou = nT, oc = nT, of = nT, op = nT, oh = nT, od = nT, og = void 0, oy = void 0, ob = void 0, om = nT, o_ = "/bin/usr/node", ov = "node", ow = [], oS = nT, void 0 === (oE = { now: "u" > typeof performance ? performance.now.bind(performance) : void 0, timing: "u" > typeof performance ? performance.timing : void 0 }).now && (oA = Date.now(), oE.timing && oE.timing.navigationStart && (oA = oE.timing.navigationStart), oE.now = () => Date.now() - oA), ok = 1e9, nU.bigint = function(e10) {
      var t10 = nU(e10);
      return typeof BigInt > "u" ? t10[0] * ok + t10[1] : BigInt(t10[0] * ok) + BigInt(t10[1]);
    }, oI = {}, ox = nD, oO = nD, oP = nD, oT = nD, oR = nD, oC = nT, oM = nD, oj = nD, oN = { version: nY, versions: nJ, arch: "x64", platform: nz, release: n3, _rawDebug: n6, moduleLoadList: n5, binding: nZ, _linkedBinding: nR, _events: oI, _eventsCount: 0, _maxListeners: 10, on: nD, addListener: ox, once: oO, off: oP, removeListener: oT, removeAllListeners: oR, emit: oC, prependListener: oM, prependOnceListener: oj, listeners: nF, domain: n4, _exiting: false, config: n8, dlopen: nC, uptime: nL, _getActiveRequests: nM, _getActiveHandles: nj, reallyExit: n9, _kill: n7, cpuUsage: oe, resourceUsage: ot, memoryUsage: or, kill: on, exit: oo, openStdin: oi, allowedNodeEnvironmentFlags: os, assert: nN, features: oa, _fatalExceptions: ol, setUncaughtExceptionCaptureCallback: ou, hasUncaughtExceptionCaptureCallback: nB, emitWarning: nX, nextTick: nO, _tickCallback: oc, _debugProcess: of, _debugEnd: op, _startProfilerIdleNotifier: oh, _stopProfilerIdleNotifier: od, stdout: og, stdin: ob, stderr: oy, abort: om, umask: n0, chdir: n2, cwd: n1, env: nQ, title: nH, argv: nG, execArgv: nK, pid: 2, ppid: 1, execPath: o_, debugPort: 9229, hrtime: nU, argv0: ov, _preload_modules: ow, setSourceMapsEnabled: oS };
  }), oF = a(() => {
    p(), e9(), e0(), oD(), oB = {}, oL = false, oU = (function() {
      if (oL) return oB;
      oL = true;
      var e10 = oN;
      function t10(e11) {
        if ("string" != typeof e11) throw TypeError("Path must be a string. Received " + JSON.stringify(e11));
      }
      function r10(e11, t11) {
        for (var r11, n11 = "", o10 = 0, i4 = -1, s2 = 0, a2 = 0; a2 <= e11.length; ++a2) {
          if (a2 < e11.length) r11 = e11.charCodeAt(a2);
          else {
            if (47 === r11) break;
            r11 = 47;
          }
          if (47 === r11) {
            if (!(i4 === a2 - 1 || 1 === s2)) {
              if (i4 !== a2 - 1 && 2 === s2) {
                if (n11.length < 2 || 2 !== o10 || 46 !== n11.charCodeAt(n11.length - 1) || 46 !== n11.charCodeAt(n11.length - 2)) {
                  if (n11.length > 2) {
                    var l2 = n11.lastIndexOf("/");
                    if (l2 !== n11.length - 1) {
                      -1 === l2 ? (n11 = "", o10 = 0) : o10 = (n11 = n11.slice(0, l2)).length - 1 - n11.lastIndexOf("/"), i4 = a2, s2 = 0;
                      continue;
                    }
                  } else if (2 === n11.length || 1 === n11.length) {
                    n11 = "", o10 = 0, i4 = a2, s2 = 0;
                    continue;
                  }
                }
                t11 && (n11.length > 0 ? n11 += "/.." : n11 = "..", o10 = 2);
              } else n11.length > 0 ? n11 += "/" + e11.slice(i4 + 1, a2) : n11 = e11.slice(i4 + 1, a2), o10 = a2 - i4 - 1;
            }
            i4 = a2, s2 = 0;
          } else 46 === r11 && -1 !== s2 ? ++s2 : s2 = -1;
        }
        return n11;
      }
      var n10 = { resolve: function() {
        for (var n11, o10, i4 = "", s2 = false, a2 = arguments.length - 1; a2 >= -1 && !s2; a2--) a2 >= 0 ? n11 = arguments[a2] : (void 0 === o10 && (o10 = e10.cwd()), n11 = o10), t10(n11), 0 !== n11.length && (i4 = n11 + "/" + i4, s2 = 47 === n11.charCodeAt(0));
        return i4 = r10(i4, !s2), s2 ? i4.length > 0 ? "/" + i4 : "/" : i4.length > 0 ? i4 : ".";
      }, normalize: function(e11) {
        if (t10(e11), 0 === e11.length) return ".";
        var n11 = 47 === e11.charCodeAt(0), o10 = 47 === e11.charCodeAt(e11.length - 1);
        return 0 !== (e11 = r10(e11, !n11)).length || n11 || (e11 = "."), e11.length > 0 && o10 && (e11 += "/"), n11 ? "/" + e11 : e11;
      }, isAbsolute: function(e11) {
        return t10(e11), e11.length > 0 && 47 === e11.charCodeAt(0);
      }, join: function() {
        if (0 == arguments.length) return ".";
        for (var e11, r11 = 0; r11 < arguments.length; ++r11) {
          var o10 = arguments[r11];
          t10(o10), o10.length > 0 && (void 0 === e11 ? e11 = o10 : e11 += "/" + o10);
        }
        return void 0 === e11 ? "." : n10.normalize(e11);
      }, relative: function(e11, r11) {
        if (t10(e11), t10(r11), e11 === r11 || (e11 = n10.resolve(e11)) === (r11 = n10.resolve(r11))) return "";
        for (var o10 = 1; o10 < e11.length && 47 === e11.charCodeAt(o10); ++o10) ;
        for (var i4 = e11.length, s2 = i4 - o10, a2 = 1; a2 < r11.length && 47 === r11.charCodeAt(a2); ++a2) ;
        for (var l2 = r11.length, u2 = l2 - a2, c2 = s2 < u2 ? s2 : u2, f2 = -1, p2 = 0; p2 <= c2; ++p2) {
          if (p2 === c2) {
            if (u2 > c2) {
              if (47 === r11.charCodeAt(a2 + p2)) return r11.slice(a2 + p2 + 1);
              if (0 === p2) return r11.slice(a2 + p2);
            } else s2 > c2 && (47 === e11.charCodeAt(o10 + p2) ? f2 = p2 : 0 === p2 && (f2 = 0));
            break;
          }
          var h2 = e11.charCodeAt(o10 + p2);
          if (h2 !== r11.charCodeAt(a2 + p2)) break;
          47 === h2 && (f2 = p2);
        }
        var d2 = "";
        for (p2 = o10 + f2 + 1; p2 <= i4; ++p2) (p2 === i4 || 47 === e11.charCodeAt(p2)) && (0 === d2.length ? d2 += ".." : d2 += "/..");
        return d2.length > 0 ? d2 + r11.slice(a2 + f2) : (a2 += f2, 47 === r11.charCodeAt(a2) && ++a2, r11.slice(a2));
      }, _makeLong: function(e11) {
        return e11;
      }, dirname: function(e11) {
        if (t10(e11), 0 === e11.length) return ".";
        for (var r11 = e11.charCodeAt(0), n11 = 47 === r11, o10 = -1, i4 = true, s2 = e11.length - 1; s2 >= 1; --s2) if (47 === (r11 = e11.charCodeAt(s2))) {
          if (!i4) {
            o10 = s2;
            break;
          }
        } else i4 = false;
        return -1 === o10 ? n11 ? "/" : "." : n11 && 1 === o10 ? "//" : e11.slice(0, o10);
      }, basename: function(e11, r11) {
        if (void 0 !== r11 && "string" != typeof r11) throw TypeError('"ext" argument must be a string');
        t10(e11);
        var n11, o10 = 0, i4 = -1, s2 = true;
        if (void 0 !== r11 && r11.length > 0 && r11.length <= e11.length) {
          if (r11.length === e11.length && r11 === e11) return "";
          var a2 = r11.length - 1, l2 = -1;
          for (n11 = e11.length - 1; n11 >= 0; --n11) {
            var u2 = e11.charCodeAt(n11);
            if (47 === u2) {
              if (!s2) {
                o10 = n11 + 1;
                break;
              }
            } else -1 === l2 && (s2 = false, l2 = n11 + 1), a2 >= 0 && (u2 === r11.charCodeAt(a2) ? -1 == --a2 && (i4 = n11) : (a2 = -1, i4 = l2));
          }
          return o10 === i4 ? i4 = l2 : -1 === i4 && (i4 = e11.length), e11.slice(o10, i4);
        }
        for (n11 = e11.length - 1; n11 >= 0; --n11) if (47 === e11.charCodeAt(n11)) {
          if (!s2) {
            o10 = n11 + 1;
            break;
          }
        } else -1 === i4 && (s2 = false, i4 = n11 + 1);
        return -1 === i4 ? "" : e11.slice(o10, i4);
      }, extname: function(e11) {
        t10(e11);
        for (var r11 = -1, n11 = 0, o10 = -1, i4 = true, s2 = 0, a2 = e11.length - 1; a2 >= 0; --a2) {
          var l2 = e11.charCodeAt(a2);
          if (47 === l2) {
            if (!i4) {
              n11 = a2 + 1;
              break;
            }
            continue;
          }
          -1 === o10 && (i4 = false, o10 = a2 + 1), 46 === l2 ? -1 === r11 ? r11 = a2 : 1 !== s2 && (s2 = 1) : -1 !== r11 && (s2 = -1);
        }
        return -1 === r11 || -1 === o10 || 0 === s2 || 1 === s2 && r11 === o10 - 1 && r11 === n11 + 1 ? "" : e11.slice(r11, o10);
      }, format: function(e11) {
        var t11, r11;
        if (null === e11 || "object" != typeof e11) throw TypeError('The "pathObject" argument must be of type Object. Received type ' + typeof e11);
        return t11 = e11.dir || e11.root, r11 = e11.base || (e11.name || "") + (e11.ext || ""), t11 ? t11 === e11.root ? t11 + r11 : t11 + "/" + r11 : r11;
      }, parse: function(e11) {
        t10(e11);
        var r11 = { root: "", dir: "", base: "", ext: "", name: "" };
        if (0 === e11.length) return r11;
        var n11, o10 = e11.charCodeAt(0), i4 = 47 === o10;
        i4 ? (r11.root = "/", n11 = 1) : n11 = 0;
        for (var s2 = -1, a2 = 0, l2 = -1, u2 = true, c2 = e11.length - 1, f2 = 0; c2 >= n11; --c2) {
          if (47 === (o10 = e11.charCodeAt(c2))) {
            if (!u2) {
              a2 = c2 + 1;
              break;
            }
            continue;
          }
          -1 === l2 && (u2 = false, l2 = c2 + 1), 46 === o10 ? -1 === s2 ? s2 = c2 : 1 !== f2 && (f2 = 1) : -1 !== s2 && (f2 = -1);
        }
        return -1 === s2 || -1 === l2 || 0 === f2 || 1 === f2 && s2 === l2 - 1 && s2 === a2 + 1 ? -1 !== l2 && (0 === a2 && i4 ? r11.base = r11.name = e11.slice(1, l2) : r11.base = r11.name = e11.slice(a2, l2)) : (0 === a2 && i4 ? (r11.name = e11.slice(1, s2), r11.base = e11.slice(1, l2)) : (r11.name = e11.slice(a2, s2), r11.base = e11.slice(a2, l2)), r11.ext = e11.slice(s2, l2)), a2 > 0 ? r11.dir = e11.slice(0, a2 - 1) : i4 && (r11.dir = "/"), r11;
      }, sep: "/", delimiter: ":", win32: null, posix: null };
      return n10.posix = n10, oB = n10;
    })();
  }), oW = {};
  function o$() {
    if (oZ) return oX;
    oZ = true;
    var e10 = String.prototype.replace, t10 = /%20/g, r10 = { RFC1738: "RFC1738", RFC3986: "RFC3986" };
    return oX = { default: r10.RFC3986, formatters: { RFC1738: function(r11) {
      return e10.call(r11, t10, "+");
    }, RFC3986: function(e11) {
      return String(e11);
    } }, RFC1738: r10.RFC1738, RFC3986: r10.RFC3986 };
  }
  function oq() {
    if (o1) return o0;
    o1 = true;
    var e10 = o$(), t10 = Object.prototype.hasOwnProperty, r10 = Array.isArray, n10 = (function() {
      for (var e11 = [], t11 = 0; t11 < 256; ++t11) e11.push("%" + ((t11 < 16 ? "0" : "") + t11.toString(16)).toUpperCase());
      return e11;
    })(), o10 = function(e11) {
      for (; e11.length > 1; ) {
        var t11 = e11.pop(), n11 = t11.obj[t11.prop];
        if (r10(n11)) {
          for (var o11 = [], i5 = 0; i5 < n11.length; ++i5) "u" > typeof n11[i5] && o11.push(n11[i5]);
          t11.obj[t11.prop] = o11;
        }
      }
    }, i4 = function(e11, t11) {
      for (var r11 = t11 && t11.plainObjects ? /* @__PURE__ */ Object.create(null) : {}, n11 = 0; n11 < e11.length; ++n11) "u" > typeof e11[n11] && (r11[n11] = e11[n11]);
      return r11;
    };
    return o0 = { arrayToObject: i4, assign: function(e11, t11) {
      return Object.keys(t11).reduce(function(e12, r11) {
        return e12[r11] = t11[r11], e12;
      }, e11);
    }, combine: function(e11, t11) {
      return [].concat(e11, t11);
    }, compact: function(e11) {
      for (var t11 = [{ obj: { o: e11 }, prop: "o" }], r11 = [], n11 = 0; n11 < t11.length; ++n11) for (var i5 = t11[n11], s2 = i5.obj[i5.prop], a2 = Object.keys(s2), l2 = 0; l2 < a2.length; ++l2) {
        var u2 = a2[l2], c2 = s2[u2];
        "object" == typeof c2 && null !== c2 && -1 === r11.indexOf(c2) && (t11.push({ obj: s2, prop: u2 }), r11.push(c2));
      }
      return o10(t11), e11;
    }, decode: function(e11, t11, r11) {
      var n11 = e11.replace(/\+/g, " ");
      if ("iso-8859-1" === r11) return n11.replace(/%[0-9a-f]{2}/gi, unescape);
      try {
        return decodeURIComponent(n11);
      } catch (e12) {
        return n11;
      }
    }, encode: function(t11, r11, o11, i5, s2) {
      if (0 === t11.length) return t11;
      var a2 = t11;
      if ("symbol" == typeof t11 ? a2 = Symbol.prototype.toString.call(t11) : "string" != typeof t11 && (a2 = String(t11)), "iso-8859-1" === o11) return escape(a2).replace(/%u[0-9a-f]{4}/gi, function(e11) {
        return "%26%23" + parseInt(e11.slice(2), 16) + "%3B";
      });
      for (var l2 = "", u2 = 0; u2 < a2.length; u2 += 1024) {
        for (var c2 = a2.length >= 1024 ? a2.slice(u2, u2 + 1024) : a2, f2 = [], p2 = 0; p2 < c2.length; ++p2) {
          var h2 = c2.charCodeAt(p2);
          if (45 === h2 || 46 === h2 || 95 === h2 || 126 === h2 || h2 >= 48 && h2 <= 57 || h2 >= 65 && h2 <= 90 || h2 >= 97 && h2 <= 122 || s2 === e10.RFC1738 && (40 === h2 || 41 === h2)) {
            f2[f2.length] = c2.charAt(p2);
            continue;
          }
          if (h2 < 128) {
            f2[f2.length] = n10[h2];
            continue;
          }
          if (h2 < 2048) {
            f2[f2.length] = n10[192 | h2 >> 6] + n10[128 | 63 & h2];
            continue;
          }
          if (h2 < 55296 || h2 >= 57344) {
            f2[f2.length] = n10[224 | h2 >> 12] + n10[128 | h2 >> 6 & 63] + n10[128 | 63 & h2];
            continue;
          }
          p2 += 1, h2 = 65536 + ((1023 & h2) << 10 | 1023 & c2.charCodeAt(p2)), f2[f2.length] = n10[240 | h2 >> 18] + n10[128 | h2 >> 12 & 63] + n10[128 | h2 >> 6 & 63] + n10[128 | 63 & h2];
        }
        l2 += f2.join("");
      }
      return l2;
    }, isBuffer: function(e11) {
      return !!e11 && "object" == typeof e11 && !!(e11.constructor && e11.constructor.isBuffer && e11.constructor.isBuffer(e11));
    }, isRegExp: function(e11) {
      return "[object RegExp]" === Object.prototype.toString.call(e11);
    }, maybeMap: function(e11, t11) {
      if (r10(e11)) {
        for (var n11 = [], o11 = 0; o11 < e11.length; o11 += 1) n11.push(t11(e11[o11]));
        return n11;
      }
      return t11(e11);
    }, merge: function e11(n11, o11, s2) {
      if (!o11) return n11;
      if ("object" != typeof o11) {
        if (r10(n11)) n11.push(o11);
        else {
          if (!n11 || "object" != typeof n11) return [n11, o11];
          (s2 && (s2.plainObjects || s2.allowPrototypes) || !t10.call(Object.prototype, o11)) && (n11[o11] = true);
        }
        return n11;
      }
      if (!n11 || "object" != typeof n11) return [n11].concat(o11);
      var a2 = n11;
      return r10(n11) && !r10(o11) && (a2 = i4(n11, s2)), r10(n11) && r10(o11) ? (o11.forEach(function(r11, o12) {
        if (t10.call(n11, o12)) {
          var i5 = n11[o12];
          i5 && "object" == typeof i5 && r11 && "object" == typeof r11 ? n11[o12] = e11(i5, r11, s2) : n11.push(r11);
        } else n11[o12] = r11;
      }), n11) : Object.keys(o11).reduce(function(r11, n12) {
        var i5 = o11[n12];
        return t10.call(r11, n12) ? r11[n12] = e11(r11[n12], i5, s2) : r11[n12] = i5, r11;
      }, a2);
    } };
  }
  function oV(e10) {
    if ("string" == typeof e10) e10 = new URL(e10);
    else if (!(e10 instanceof URL)) throw new Deno.errors.InvalidData("invalid argument path , must be a string or URL");
    if ("file:" !== e10.protocol) throw new Deno.errors.InvalidData("invalid url scheme");
    return id ? (function(e11) {
      let t10 = e11.hostname, r10 = e11.pathname;
      for (let e12 = 0; e12 < r10.length; e12++) if ("%" === r10[e12]) {
        let t11 = r10.codePointAt(e12 + 2) || 32;
        if ("2" === r10[e12 + 1] && 102 === t11 || "5" === r10[e12 + 1] && 99 === t11) throw new Deno.errors.InvalidData("must not include encoded \\ or / characters");
      }
      if (r10 = decodeURIComponent(r10 = r10.replace(ig, "\\")), "" !== t10) return `\\\\${t10}${r10}`;
      {
        let e12 = 32 | r10.codePointAt(1), t11 = r10[2];
        if (e12 < ip || e12 > ih || ":" !== t11) throw new Deno.errors.InvalidData("file url path must be absolute");
        return r10.slice(1);
      }
    })(e10) : (function(e11) {
      if ("" !== e11.hostname) throw new Deno.errors.InvalidData("invalid file url hostname");
      let t10 = e11.pathname;
      for (let e12 = 0; e12 < t10.length; e12++) if ("%" === t10[e12]) {
        let r10 = t10.codePointAt(e12 + 2) || 32;
        if ("2" === t10[e12 + 1] && 102 === r10) throw new Deno.errors.InvalidData("must not include encoded / characters");
      }
      return decodeURIComponent(t10);
    })(e10);
  }
  function oH(e10) {
    let t10 = oU.resolve(e10), r10 = e10.charCodeAt(e10.length - 1);
    (r10 === ic || id && r10 === iu) && t10[t10.length - 1] !== oU.sep && (t10 += "/");
    let n10 = new URL("file://");
    return t10.includes("%") && (t10 = t10.replace(iy, "%25")), !id && t10.includes("\\") && (t10 = t10.replace(ib, "%5C")), t10.includes(`
`) && (t10 = t10.replace(im, "%0A")), t10.includes("\r") && (t10 = t10.replace(i_, "%0D")), t10.includes("	") && (t10 = t10.replace(iv, "%09")), n10.pathname = t10, n10;
  }
  u(oW, { URL: () => il, Url: () => ir, default: () => ie, fileURLToPath: () => oV, format: () => io, parse: () => ia, pathToFileURL: () => oH, resolve: () => ii, resolveObject: () => is });
  var oz, oQ, oG, oK, oY, oJ, oX, oZ, o0, o1, o2, o3, o6, o5, o4, o8, o9, o7, ie, it, ir, io, ii, is, ia, il, iu, ic, ip, ih, id, ig, iy, ib, im, i_, iv, iw = a(() => {
    p(), e9(), e0(), rD(), nA(), oF(), oD(), oz = Object.freeze(/* @__PURE__ */ Object.create(null)), oQ = {}, oG = false, oK = "u" > typeof globalThis ? globalThis : "u" > typeof self ? self : r.g, oY = {}, oJ = false, oX = {}, oZ = false, o0 = {}, o1 = false, o2 = {}, o3 = false, o6 = {}, o5 = false, o4 = {}, o8 = false, o9 = {}, o7 = false, (ie = (function() {
      if (o7) return o9;
      o7 = true;
      var e10 = tg;
      function t10() {
        this.protocol = null, this.slashes = null, this.auth = null, this.host = null, this.port = null, this.hostname = null, this.hash = null, this.search = null, this.query = null, this.pathname = null, this.path = null, this.href = null;
      }
      var r10 = /^([a-z0-9.+-]+:)/i, n10 = /:[0-9]*$/, o10 = /^(\/\/?(?!\/)[^?\s]*)(\?[^\s]*)?$/, i4 = ["'"].concat(["{", "}", "|", "\\", "^", "`"].concat(["<", ">", '"', "`", " ", "\r", `
`, "	"])), s2 = ["%", "/", "?", ";", "#"].concat(i4), a2 = ["/", "?", "#"], l2 = /^[+a-z0-9A-Z_-]{0,63}$/, u2 = /^([+a-z0-9A-Z_-]{0,63})(.*)$/, c2 = { javascript: true, "javascript:": true }, f2 = { javascript: true, "javascript:": true }, p2 = { http: true, https: true, ftp: true, gopher: true, file: true, "http:": true, "https:": true, "ftp:": true, "gopher:": true, "file:": true }, h2 = (function() {
        if (o8) return o4;
        o8 = true;
        var e11 = (function() {
          if (o3) return o2;
          o3 = true;
          var e12 = (function() {
            if (oJ) return oY;
            oJ = true;
            var e13 = rq(), t13 = (function() {
              if (nE) return nS;
              nE = true;
              var e14 = rq(), t14 = (function() {
                if (nw) return nv;
                nw = true;
                var e15 = r$(), t15 = rq(), r14 = (function() {
                  if (n_) return nm;
                  n_ = true;
                  var e16 = rq(), t16 = (function() {
                    if (ng) return nd;
                    ng = true;
                    var e17 = rV(), t17 = rF(), r16 = rW(), n15 = rH();
                    return nd = function(o15, i9, s6) {
                      if (!o15 || "object" != typeof o15 && "function" != typeof o15) throw new r16("`obj` must be an object or a function`");
                      if ("string" != typeof i9 && "symbol" != typeof i9) throw new r16("`property` must be a string or a symbol`");
                      if (arguments.length > 3 && "boolean" != typeof arguments[3] && null !== arguments[3]) throw new r16("`nonEnumerable`, if provided, must be a boolean or null");
                      if (arguments.length > 4 && "boolean" != typeof arguments[4] && null !== arguments[4]) throw new r16("`nonWritable`, if provided, must be a boolean or null");
                      if (arguments.length > 5 && "boolean" != typeof arguments[5] && null !== arguments[5]) throw new r16("`nonConfigurable`, if provided, must be a boolean or null");
                      if (arguments.length > 6 && "boolean" != typeof arguments[6]) throw new r16("`loose`, if provided, must be a boolean");
                      var a6 = arguments.length > 3 ? arguments[3] : null, l6 = arguments.length > 4 ? arguments[4] : null, u6 = arguments.length > 5 ? arguments[5] : null, c5 = arguments.length > 6 && arguments[6], f5 = !!n15 && n15(o15, i9);
                      if (e17) e17(o15, i9, { configurable: null === u6 && f5 ? f5.configurable : !u6, enumerable: null === a6 && f5 ? f5.enumerable : !a6, value: s6, writable: null === l6 && f5 ? f5.writable : !l6 });
                      else if (!c5 && (a6 || l6 || u6)) throw new t17("This environment does not support defining a property as non-configurable, non-writable, or non-enumerable.");
                      else o15[i9] = s6;
                    };
                  })(), r15 = (function() {
                    if (nb) return ny;
                    nb = true;
                    var e17 = rV(), t17 = function() {
                      return !!e17;
                    };
                    return t17.hasArrayLengthDefineBug = function() {
                      if (!e17) return null;
                      try {
                        return 1 !== e17([], "length", { value: 1 }).length;
                      } catch (e18) {
                        return true;
                      }
                    }, ny = t17;
                  })()(), n14 = rH(), o14 = rW(), i8 = e16("%Math.floor%");
                  return nm = function(e17, s6) {
                    if ("function" != typeof e17) throw new o14("`fn` is not a function");
                    if ("number" != typeof s6 || s6 < 0 || s6 > 4294967295 || i8(s6) !== s6) throw new o14("`length` must be a positive 32-bit integer");
                    var a6 = arguments.length > 2 && !!arguments[2], l6 = true, u6 = true;
                    if ("length" in e17 && n14) {
                      var c5 = n14(e17, "length");
                      c5 && !c5.configurable && (l6 = false), c5 && !c5.writable && (u6 = false);
                    }
                    return (l6 || u6 || !a6) && (r15 ? t16(e17, "length", s6, true, true) : t16(e17, "length", s6)), e17;
                  };
                })(), n13 = rW(), o13 = t15("%Function.prototype.apply%"), i7 = t15("%Function.prototype.call%"), s5 = t15("%Reflect.apply%", true) || e15.call(i7, o13), a5 = rV(), l5 = t15("%Math.max%");
                nv = function(t16) {
                  if ("function" != typeof t16) throw new n13("a function is required");
                  var o14 = s5(e15, i7, arguments);
                  return r14(o14, 1 + l5(0, t16.length - (arguments.length - 1)), true);
                };
                var u5 = function() {
                  return s5(e15, o13, arguments);
                };
                return a5 ? a5(nv, "apply", { value: u5 }) : nv.apply = u5, nv;
              })(), r13 = t14(e14("String.prototype.indexOf"));
              return nS = function(n13, o13) {
                var i7 = e14(n13, !!o13);
                return "function" == typeof i7 && r13(n13, ".prototype.") > -1 ? t14(i7) : i7;
              };
            })(), r12 = (function() {
              if (oG) return oQ;
              oG = true;
              var e14 = "function" == typeof Map && Map.prototype, t14 = Object.getOwnPropertyDescriptor && e14 ? Object.getOwnPropertyDescriptor(Map.prototype, "size") : null, r13 = e14 && t14 && "function" == typeof t14.get ? t14.get : null, n13 = e14 && Map.prototype.forEach, o13 = "function" == typeof Set && Set.prototype, i7 = Object.getOwnPropertyDescriptor && o13 ? Object.getOwnPropertyDescriptor(Set.prototype, "size") : null, s5 = o13 && i7 && "function" == typeof i7.get ? i7.get : null, a5 = o13 && Set.prototype.forEach, l5 = "function" == typeof WeakMap && WeakMap.prototype ? WeakMap.prototype.has : null, u5 = "function" == typeof WeakSet && WeakSet.prototype ? WeakSet.prototype.has : null, c5 = "function" == typeof WeakRef && WeakRef.prototype ? WeakRef.prototype.deref : null, f5 = Boolean.prototype.valueOf, p5 = Object.prototype.toString, h5 = Function.prototype.toString, d4 = String.prototype.match, g2 = String.prototype.slice, y2 = String.prototype.replace, b2 = String.prototype.toUpperCase, m2 = String.prototype.toLowerCase, _2 = RegExp.prototype.test, v2 = Array.prototype.concat, w2 = Array.prototype.join, S2 = Array.prototype.slice, E2 = Math.floor, A2 = "function" == typeof BigInt ? BigInt.prototype.valueOf : null, k2 = Object.getOwnPropertySymbols, I2 = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? Symbol.prototype.toString : null, x2 = "function" == typeof Symbol && "object" == typeof Symbol.iterator, O2 = "function" == typeof Symbol && Symbol.toStringTag ? Symbol.toStringTag : null, P2 = Object.prototype.propertyIsEnumerable, T2 = ("function" == typeof Reflect ? Reflect.getPrototypeOf : Object.getPrototypeOf) || ([].__proto__ === Array.prototype ? function(e15) {
                return e15.__proto__;
              } : null);
              function R2(e15, t15) {
                if (e15 === 1 / 0 || e15 === -1 / 0 || e15 != e15 || e15 && e15 > -1e3 && e15 < 1e3 || _2.call(/e/, t15)) return t15;
                var r14 = /[0-9](?=(?:[0-9]{3})+(?![0-9]))/g;
                if ("number" == typeof e15) {
                  var n14 = e15 < 0 ? -E2(-e15) : E2(e15);
                  if (n14 !== e15) {
                    var o14 = String(n14), i8 = g2.call(t15, o14.length + 1);
                    return y2.call(o14, r14, "$&_") + "." + y2.call(y2.call(i8, /([0-9]{3})/g, "$&_"), /_$/, "");
                  }
                }
                return y2.call(t15, r14, "$&_");
              }
              var C2 = oz.custom, M2 = L2(C2) ? C2 : null;
              function j2(e15, t15, r14) {
                var n14 = "double" === (r14.quoteStyle || t15) ? '"' : "'";
                return n14 + e15 + n14;
              }
              function N2(e15) {
                return "[object Array]" === F2(e15) && (!O2 || !("object" == typeof e15 && O2 in e15));
              }
              function B2(e15) {
                return "[object RegExp]" === F2(e15) && (!O2 || !("object" == typeof e15 && O2 in e15));
              }
              function L2(e15) {
                if (x2) return e15 && "object" == typeof e15 && e15 instanceof Symbol;
                if ("symbol" == typeof e15) return true;
                if (!e15 || "object" != typeof e15 || !I2) return false;
                try {
                  return I2.call(e15), true;
                } catch (e16) {
                }
                return false;
              }
              oQ = function e15(t15, o14, i8, p6) {
                var b3 = o14 || {};
                if (D2(b3, "quoteStyle") && "single" !== b3.quoteStyle && "double" !== b3.quoteStyle) throw TypeError('option "quoteStyle" must be "single" or "double"');
                if (D2(b3, "maxStringLength") && ("number" == typeof b3.maxStringLength ? b3.maxStringLength < 0 && b3.maxStringLength !== 1 / 0 : null !== b3.maxStringLength)) throw TypeError('option "maxStringLength", if provided, must be a positive integer, Infinity, or `null`');
                var _3 = !D2(b3, "customInspect") || b3.customInspect;
                if ("boolean" != typeof _3 && "symbol" !== _3) throw TypeError("option \"customInspect\", if provided, must be `true`, `false`, or `'symbol'`");
                if (D2(b3, "indent") && null !== b3.indent && "	" !== b3.indent && !(parseInt(b3.indent, 10) === b3.indent && b3.indent > 0)) throw TypeError('option "indent" must be "\\t", an integer > 0, or `null`');
                if (D2(b3, "numericSeparator") && "boolean" != typeof b3.numericSeparator) throw TypeError('option "numericSeparator", if provided, must be `true` or `false`');
                var E3 = b3.numericSeparator;
                if (typeof t15 > "u") return "undefined";
                if (null === t15) return "null";
                if ("boolean" == typeof t15) return t15 ? "true" : "false";
                if ("string" == typeof t15) return (function e16(t16, r14) {
                  if (t16.length > r14.maxStringLength) {
                    var n14 = t16.length - r14.maxStringLength;
                    return e16(g2.call(t16, 0, r14.maxStringLength), r14) + "... " + n14 + " more character" + (n14 > 1 ? "s" : "");
                  }
                  return j2(y2.call(y2.call(t16, /(['\\])/g, "\\$1"), /[\x00-\x1f]/g, $2), "single", r14);
                })(t15, b3);
                if ("number" == typeof t15) {
                  if (0 === t15) return 1 / 0 / t15 > 0 ? "0" : "-0";
                  var k3 = String(t15);
                  return E3 ? R2(t15, k3) : k3;
                }
                if ("bigint" == typeof t15) {
                  var C3 = String(t15) + "n";
                  return E3 ? R2(t15, C3) : C3;
                }
                var U3 = typeof b3.depth > "u" ? 5 : b3.depth;
                if (typeof i8 > "u" && (i8 = 0), i8 >= U3 && U3 > 0 && "object" == typeof t15) return N2(t15) ? "[Array]" : "[Object]";
                var G2 = (function(e16, t16) {
                  var r14;
                  if ("	" === e16.indent) r14 = "	";
                  else {
                    if ("number" != typeof e16.indent || !(e16.indent > 0)) return null;
                    r14 = w2.call(Array(e16.indent + 1), " ");
                  }
                  return { base: r14, prev: w2.call(Array(t16 + 1), r14) };
                })(b3, i8);
                if (typeof p6 > "u") p6 = [];
                else if (W2(p6, t15) >= 0) return "[Circular]";
                function K2(t16, r14, n14) {
                  if (r14 && (p6 = S2.call(p6)).push(r14), n14) {
                    var o15 = { depth: b3.depth };
                    return D2(b3, "quoteStyle") && (o15.quoteStyle = b3.quoteStyle), e15(t16, o15, i8 + 1, p6);
                  }
                  return e15(t16, b3, i8 + 1, p6);
                }
                if ("function" == typeof t15 && !B2(t15)) {
                  var Y2 = (function(e16) {
                    if (e16.name) return e16.name;
                    var t16 = d4.call(h5.call(e16), /^function\s*([\w$]+)/);
                    return t16 ? t16[1] : null;
                  })(t15), J2 = Q2(t15, K2);
                  return "[Function" + (Y2 ? ": " + Y2 : " (anonymous)") + "]" + (J2.length > 0 ? " { " + w2.call(J2, ", ") + " }" : "");
                }
                if (L2(t15)) {
                  var X2 = x2 ? y2.call(String(t15), /^(Symbol\(.*\))_[^)]*$/, "$1") : I2.call(t15);
                  return "object" != typeof t15 || x2 ? X2 : q2(X2);
                }
                if (t15 && "object" == typeof t15 && ("u" > typeof HTMLElement && t15 instanceof HTMLElement || "string" == typeof t15.nodeName && "function" == typeof t15.getAttribute)) {
                  for (var Z2, ee2 = "<" + m2.call(String(t15.nodeName)), et2 = t15.attributes || [], er2 = 0; er2 < et2.length; er2++) ee2 += " " + et2[er2].name + "=" + j2((Z2 = et2[er2].value, y2.call(String(Z2), /"/g, "&quot;")), "double", b3);
                  return ee2 += ">", t15.childNodes && t15.childNodes.length && (ee2 += "..."), ee2 += "</" + m2.call(String(t15.nodeName)) + ">";
                }
                if (N2(t15)) {
                  if (0 === t15.length) return "[]";
                  var en2 = Q2(t15, K2);
                  return G2 && !(function(e16) {
                    for (var t16 = 0; t16 < e16.length; t16++) if (W2(e16[t16], `
`) >= 0) return false;
                    return true;
                  })(en2) ? "[" + z2(en2, G2) + "]" : "[ " + w2.call(en2, ", ") + " ]";
                }
                if ("[object Error]" === F2(t15) && (!O2 || !("object" == typeof t15 && O2 in t15))) {
                  var eo2 = Q2(t15, K2);
                  return "cause" in Error.prototype || !("cause" in t15) || P2.call(t15, "cause") ? 0 === eo2.length ? "[" + String(t15) + "]" : "{ [" + String(t15) + "] " + w2.call(eo2, ", ") + " }" : "{ [" + String(t15) + "] " + w2.call(v2.call("[cause]: " + K2(t15.cause), eo2), ", ") + " }";
                }
                if ("object" == typeof t15 && _3) {
                  if (M2 && "function" == typeof t15[M2] && oz) return oz(t15, { depth: U3 - i8 });
                  if ("symbol" !== _3 && "function" == typeof t15.inspect) return t15.inspect();
                }
                if ((function(e16) {
                  if (!r13 || !e16 || "object" != typeof e16) return false;
                  try {
                    r13.call(e16);
                    try {
                      s5.call(e16);
                    } catch (e17) {
                      return true;
                    }
                    return e16 instanceof Map;
                  } catch (e17) {
                  }
                  return false;
                })(t15)) {
                  var ei2 = [];
                  return n13 && n13.call(t15, function(e16, r14) {
                    ei2.push(K2(r14, t15, true) + " => " + K2(e16, t15));
                  }), H2("Map", r13.call(t15), ei2, G2);
                }
                if ((function(e16) {
                  if (!s5 || !e16 || "object" != typeof e16) return false;
                  try {
                    s5.call(e16);
                    try {
                      r13.call(e16);
                    } catch (e17) {
                      return true;
                    }
                    return e16 instanceof Set;
                  } catch (e17) {
                  }
                  return false;
                })(t15)) {
                  var es2 = [];
                  return a5 && a5.call(t15, function(e16) {
                    es2.push(K2(e16, t15));
                  }), H2("Set", s5.call(t15), es2, G2);
                }
                if ((function(e16) {
                  if (!l5 || !e16 || "object" != typeof e16) return false;
                  try {
                    l5.call(e16, l5);
                    try {
                      u5.call(e16, u5);
                    } catch (e17) {
                      return true;
                    }
                    return e16 instanceof WeakMap;
                  } catch (e17) {
                  }
                  return false;
                })(t15)) return V2("WeakMap");
                if ((function(e16) {
                  if (!u5 || !e16 || "object" != typeof e16) return false;
                  try {
                    u5.call(e16, u5);
                    try {
                      l5.call(e16, l5);
                    } catch (e17) {
                      return true;
                    }
                    return e16 instanceof WeakSet;
                  } catch (e17) {
                  }
                  return false;
                })(t15)) return V2("WeakSet");
                if ((function(e16) {
                  if (!c5 || !e16 || "object" != typeof e16) return false;
                  try {
                    return c5.call(e16), true;
                  } catch (e17) {
                  }
                  return false;
                })(t15)) return V2("WeakRef");
                if ("[object Number]" === F2(t15) && (!O2 || !("object" == typeof t15 && O2 in t15))) return q2(K2(Number(t15)));
                if ((function(e16) {
                  if (!e16 || "object" != typeof e16 || !A2) return false;
                  try {
                    return A2.call(e16), true;
                  } catch (e17) {
                  }
                  return false;
                })(t15)) return q2(K2(A2.call(t15)));
                if ("[object Boolean]" === F2(t15) && (!O2 || !("object" == typeof t15 && O2 in t15))) return q2(f5.call(t15));
                if ("[object String]" === F2(t15) && (!O2 || !("object" == typeof t15 && O2 in t15))) return q2(K2(String(t15)));
                if ("u" > typeof window && t15 === window) return "{ [object Window] }";
                if ("u" > typeof globalThis && t15 === globalThis || "u" > typeof oK && t15 === oK) return "{ [object globalThis] }";
                if (!("[object Date]" === F2(t15) && (!O2 || !("object" == typeof t15 && O2 in t15))) && !B2(t15)) {
                  var ea2 = Q2(t15, K2), el2 = T2 ? T2(t15) === Object.prototype : t15 instanceof Object || t15.constructor === Object, eu2 = t15 instanceof Object ? "" : "null prototype", ec2 = !el2 && O2 && Object(t15) === t15 && O2 in t15 ? g2.call(F2(t15), 8, -1) : eu2 ? "Object" : "", ef2 = (el2 || "function" != typeof t15.constructor ? "" : t15.constructor.name ? t15.constructor.name + " " : "") + (ec2 || eu2 ? "[" + w2.call(v2.call([], ec2 || [], eu2 || []), ": ") + "] " : "");
                  return 0 === ea2.length ? ef2 + "{}" : G2 ? ef2 + "{" + z2(ea2, G2) + "}" : ef2 + "{ " + w2.call(ea2, ", ") + " }";
                }
                return String(t15);
              };
              var U2 = Object.prototype.hasOwnProperty || function(e15) {
                return e15 in (this || oK);
              };
              function D2(e15, t15) {
                return U2.call(e15, t15);
              }
              function F2(e15) {
                return p5.call(e15);
              }
              function W2(e15, t15) {
                if (e15.indexOf) return e15.indexOf(t15);
                for (var r14 = 0, n14 = e15.length; r14 < n14; r14++) if (e15[r14] === t15) return r14;
                return -1;
              }
              function $2(e15) {
                var t15 = e15.charCodeAt(0), r14 = { 8: "b", 9: "t", 10: "n", 12: "f", 13: "r" }[t15];
                return r14 ? "\\" + r14 : "\\x" + (t15 < 16 ? "0" : "") + b2.call(t15.toString(16));
              }
              function q2(e15) {
                return "Object(" + e15 + ")";
              }
              function V2(e15) {
                return e15 + " { ? }";
              }
              function H2(e15, t15, r14, n14) {
                return e15 + " (" + t15 + ") {" + (n14 ? z2(r14, n14) : w2.call(r14, ", ")) + "}";
              }
              function z2(e15, t15) {
                if (0 === e15.length) return "";
                var r14 = `
` + t15.prev + t15.base;
                return r14 + w2.call(e15, "," + r14) + `
` + t15.prev;
              }
              function Q2(e15, t15) {
                var r14 = N2(e15), n14 = [];
                if (r14) {
                  n14.length = e15.length;
                  for (var o14 = 0; o14 < e15.length; o14++) n14[o14] = D2(e15, o14) ? t15(e15[o14], e15) : "";
                }
                var i8, s6 = "function" == typeof k2 ? k2(e15) : [];
                if (x2) {
                  i8 = {};
                  for (var a6 = 0; a6 < s6.length; a6++) i8["$" + s6[a6]] = s6[a6];
                }
                for (var l6 in e15) D2(e15, l6) && (r14 && String(Number(l6)) === l6 && l6 < e15.length || x2 && i8["$" + l6] instanceof Symbol || (_2.call(/[^\w$]/, l6) ? n14.push(t15(l6, e15) + ": " + t15(e15[l6], e15)) : n14.push(l6 + ": " + t15(e15[l6], e15))));
                if ("function" == typeof k2) for (var u6 = 0; u6 < s6.length; u6++) P2.call(e15, s6[u6]) && n14.push("[" + t15(s6[u6]) + "]: " + t15(e15[s6[u6]], e15));
                return n14;
              }
              return oQ;
            })(), n12 = rW(), o12 = e13("%WeakMap%", true), i6 = e13("%Map%", true), s4 = t13("WeakMap.prototype.get", true), a4 = t13("WeakMap.prototype.set", true), l4 = t13("WeakMap.prototype.has", true), u4 = t13("Map.prototype.get", true), c4 = t13("Map.prototype.set", true), f4 = t13("Map.prototype.has", true), p4 = function(e14, t14) {
              for (var r13, n13 = e14; null !== (r13 = n13.next); n13 = r13) if (r13.key === t14) return n13.next = r13.next, r13.next = e14.next, e14.next = r13, r13;
            }, h4 = function(e14, t14) {
              var r13 = p4(e14, t14);
              return r13 && r13.value;
            }, d3 = function(e14, t14, r13) {
              var n13 = p4(e14, t14);
              n13 ? n13.value = r13 : e14.next = { key: t14, next: e14.next, value: r13 };
            };
            return oY = function() {
              var e14, t14, g2, y2 = { assert: function(e15) {
                if (!y2.has(e15)) throw new n12("Side channel does not contain " + r12(e15));
              }, get: function(r13) {
                if (o12 && r13 && ("object" == typeof r13 || "function" == typeof r13)) {
                  if (e14) return s4(e14, r13);
                } else if (i6) {
                  if (t14) return u4(t14, r13);
                } else if (g2) return h4(g2, r13);
              }, has: function(r13) {
                if (o12 && r13 && ("object" == typeof r13 || "function" == typeof r13)) {
                  if (e14) return l4(e14, r13);
                } else if (i6) {
                  if (t14) return f4(t14, r13);
                } else if (g2) return !!p4(g2, r13);
                return false;
              }, set: function(r13, n13) {
                o12 && r13 && ("object" == typeof r13 || "function" == typeof r13) ? (e14 || (e14 = new o12()), a4(e14, r13, n13)) : i6 ? (t14 || (t14 = new i6()), c4(t14, r13, n13)) : (g2 || (g2 = { key: {}, next: null }), d3(g2, r13, n13));
              } };
              return y2;
            };
          })(), t12 = oq(), r11 = o$(), n11 = Object.prototype.hasOwnProperty, o11 = { brackets: function(e13) {
            return e13 + "[]";
          }, comma: "comma", indices: function(e13, t13) {
            return e13 + "[" + t13 + "]";
          }, repeat: function(e13) {
            return e13;
          } }, i5 = Array.isArray, s3 = Array.prototype.push, a3 = function(e13, t13) {
            s3.apply(e13, i5(t13) ? t13 : [t13]);
          }, l3 = Date.prototype.toISOString, u3 = r11.default, c3 = { addQueryPrefix: false, allowDots: false, allowEmptyArrays: false, arrayFormat: "indices", charset: "utf-8", charsetSentinel: false, delimiter: "&", encode: true, encodeDotInKeys: false, encoder: t12.encode, encodeValuesOnly: false, format: u3, formatter: r11.formatters[u3], indices: false, serializeDate: function(e13) {
            return l3.call(e13);
          }, skipNulls: false, strictNullHandling: false }, f3 = {}, p3 = function r12(n12, o12, s4, l4, u4, p4, h4, d3, g2, y2, b2, m2, _2, v2, w2, S2, E2, A2) {
            for (var k2, I2, x2 = n12, O2 = A2, P2 = 0, T2 = false; void 0 !== (O2 = O2.get(f3)) && !T2; ) {
              var R2 = O2.get(n12);
              if (P2 += 1, "u" > typeof R2) {
                if (R2 === P2) throw RangeError("Cyclic object value");
                T2 = true;
              }
              typeof O2.get(f3) > "u" && (P2 = 0);
            }
            if ("function" == typeof y2 ? x2 = y2(o12, x2) : x2 instanceof Date ? x2 = _2(x2) : "comma" === s4 && i5(x2) && (x2 = t12.maybeMap(x2, function(e13) {
              return e13 instanceof Date ? _2(e13) : e13;
            })), null === x2) {
              if (p4) return g2 && !S2 ? g2(o12, c3.encoder, E2, "key", v2) : o12;
              x2 = "";
            }
            if ("string" == typeof (k2 = x2) || "number" == typeof k2 || "boolean" == typeof k2 || "symbol" == typeof k2 || "bigint" == typeof k2 || t12.isBuffer(x2)) return g2 ? [w2(S2 ? o12 : g2(o12, c3.encoder, E2, "key", v2)) + "=" + w2(g2(x2, c3.encoder, E2, "value", v2))] : [w2(o12) + "=" + w2(String(x2))];
            var C2 = [];
            if (typeof x2 > "u") return C2;
            if ("comma" === s4 && i5(x2)) S2 && g2 && (x2 = t12.maybeMap(x2, g2)), I2 = [{ value: x2.length > 0 ? x2.join(",") || null : void 0 }];
            else if (i5(y2)) I2 = y2;
            else {
              var M2 = Object.keys(x2);
              I2 = b2 ? M2.sort(b2) : M2;
            }
            var j2 = d3 ? o12.replace(/\./g, "%2E") : o12, N2 = l4 && i5(x2) && 1 === x2.length ? j2 + "[]" : j2;
            if (u4 && i5(x2) && 0 === x2.length) return N2 + "[]";
            for (var B2 = 0; B2 < I2.length; ++B2) {
              var L2 = I2[B2], U2 = "object" == typeof L2 && "u" > typeof L2.value ? L2.value : x2[L2];
              if (!(h4 && null === U2)) {
                var D2 = m2 && d3 ? L2.replace(/\./g, "%2E") : L2, F2 = i5(x2) ? "function" == typeof s4 ? s4(N2, D2) : N2 : N2 + (m2 ? "." + D2 : "[" + D2 + "]");
                A2.set(n12, P2);
                var W2 = e12();
                W2.set(f3, A2), a3(C2, r12(U2, F2, s4, l4, u4, p4, h4, d3, "comma" === s4 && S2 && i5(x2) ? null : g2, y2, b2, m2, _2, v2, w2, S2, E2, W2));
              }
            }
            return C2;
          }, h3 = function(e13) {
            if (!e13) return c3;
            if ("u" > typeof e13.allowEmptyArrays && "boolean" != typeof e13.allowEmptyArrays) throw TypeError("`allowEmptyArrays` option can only be `true` or `false`, when provided");
            if ("u" > typeof e13.encodeDotInKeys && "boolean" != typeof e13.encodeDotInKeys) throw TypeError("`encodeDotInKeys` option can only be `true` or `false`, when provided");
            if (null !== e13.encoder && "u" > typeof e13.encoder && "function" != typeof e13.encoder) throw TypeError("Encoder has to be a function.");
            var t13, s4 = e13.charset || c3.charset;
            if ("u" > typeof e13.charset && "utf-8" !== e13.charset && "iso-8859-1" !== e13.charset) throw TypeError("The charset option must be either utf-8, iso-8859-1, or undefined");
            var a4 = r11.default;
            if ("u" > typeof e13.format) {
              if (!n11.call(r11.formatters, e13.format)) throw TypeError("Unknown format option provided.");
              a4 = e13.format;
            }
            var l4 = r11.formatters[a4], u4 = c3.filter;
            if (("function" == typeof e13.filter || i5(e13.filter)) && (u4 = e13.filter), t13 = e13.arrayFormat in o11 ? e13.arrayFormat : "indices" in e13 ? e13.indices ? "indices" : "repeat" : c3.arrayFormat, "commaRoundTrip" in e13 && "boolean" != typeof e13.commaRoundTrip) throw TypeError("`commaRoundTrip` must be a boolean, or absent");
            var f4 = typeof e13.allowDots > "u" ? true === e13.encodeDotInKeys || c3.allowDots : !!e13.allowDots;
            return { addQueryPrefix: "boolean" == typeof e13.addQueryPrefix ? e13.addQueryPrefix : c3.addQueryPrefix, allowDots: f4, allowEmptyArrays: "boolean" == typeof e13.allowEmptyArrays ? !!e13.allowEmptyArrays : c3.allowEmptyArrays, arrayFormat: t13, charset: s4, charsetSentinel: "boolean" == typeof e13.charsetSentinel ? e13.charsetSentinel : c3.charsetSentinel, commaRoundTrip: e13.commaRoundTrip, delimiter: typeof e13.delimiter > "u" ? c3.delimiter : e13.delimiter, encode: "boolean" == typeof e13.encode ? e13.encode : c3.encode, encodeDotInKeys: "boolean" == typeof e13.encodeDotInKeys ? e13.encodeDotInKeys : c3.encodeDotInKeys, encoder: "function" == typeof e13.encoder ? e13.encoder : c3.encoder, encodeValuesOnly: "boolean" == typeof e13.encodeValuesOnly ? e13.encodeValuesOnly : c3.encodeValuesOnly, filter: u4, format: a4, formatter: l4, serializeDate: "function" == typeof e13.serializeDate ? e13.serializeDate : c3.serializeDate, skipNulls: "boolean" == typeof e13.skipNulls ? e13.skipNulls : c3.skipNulls, sort: "function" == typeof e13.sort ? e13.sort : null, strictNullHandling: "boolean" == typeof e13.strictNullHandling ? e13.strictNullHandling : c3.strictNullHandling };
          };
          return o2 = function(t13, r12) {
            var n12, s4 = t13, l4 = h3(r12);
            "function" == typeof l4.filter ? s4 = (0, l4.filter)("", s4) : i5(l4.filter) && (n12 = l4.filter);
            var u4 = [];
            if ("object" != typeof s4 || null === s4) return "";
            var c4 = o11[l4.arrayFormat], f4 = "comma" === c4 && l4.commaRoundTrip;
            n12 || (n12 = Object.keys(s4)), l4.sort && n12.sort(l4.sort);
            for (var d3 = e12(), g2 = 0; g2 < n12.length; ++g2) {
              var y2 = n12[g2];
              l4.skipNulls && null === s4[y2] || a3(u4, p3(s4[y2], y2, c4, f4, l4.allowEmptyArrays, l4.strictNullHandling, l4.skipNulls, l4.encodeDotInKeys, l4.encode ? l4.encoder : null, l4.filter, l4.sort, l4.allowDots, l4.serializeDate, l4.format, l4.formatter, l4.encodeValuesOnly, l4.charset, d3));
            }
            var b2 = u4.join(l4.delimiter), m2 = true === l4.addQueryPrefix ? "?" : "";
            return l4.charsetSentinel && ("iso-8859-1" === l4.charset ? m2 += "utf8=%26%2310003%3B&" : m2 += "utf8=%E2%9C%93&"), b2.length > 0 ? m2 + b2 : "";
          };
        })(), t11 = (function() {
          if (o5) return o6;
          o5 = true;
          var e12 = oq(), t12 = Object.prototype.hasOwnProperty, r11 = Array.isArray, n11 = { allowDots: false, allowEmptyArrays: false, allowPrototypes: false, allowSparse: false, arrayLimit: 20, charset: "utf-8", charsetSentinel: false, comma: false, decodeDotInKeys: false, decoder: e12.decode, delimiter: "&", depth: 5, duplicates: "combine", ignoreQueryPrefix: false, interpretNumericEntities: false, parameterLimit: 1e3, parseArrays: true, plainObjects: false, strictDepth: false, strictNullHandling: false }, o11 = function(e13, t13) {
            return e13 && "string" == typeof e13 && t13.comma && e13.indexOf(",") > -1 ? e13.split(",") : e13;
          }, i5 = function(i6, s4) {
            var a4 = { __proto__: null }, l4 = s4.ignoreQueryPrefix ? i6.replace(/^\?/, "") : i6;
            l4 = l4.replace(/%5B/gi, "[").replace(/%5D/gi, "]");
            var u3, c3 = s4.parameterLimit === 1 / 0 ? void 0 : s4.parameterLimit, f3 = l4.split(s4.delimiter, c3), p3 = -1, h3 = s4.charset;
            if (s4.charsetSentinel) for (u3 = 0; u3 < f3.length; ++u3) 0 === f3[u3].indexOf("utf8=") && ("utf8=%E2%9C%93" === f3[u3] ? h3 = "utf-8" : "utf8=%26%2310003%3B" === f3[u3] && (h3 = "iso-8859-1"), p3 = u3, u3 = f3.length);
            for (u3 = 0; u3 < f3.length; ++u3) if (u3 !== p3) {
              var d3, g2, y2 = f3[u3], b2 = y2.indexOf("]="), m2 = -1 === b2 ? y2.indexOf("=") : b2 + 1;
              -1 === m2 ? (d3 = s4.decoder(y2, n11.decoder, h3, "key"), g2 = s4.strictNullHandling ? null : "") : (d3 = s4.decoder(y2.slice(0, m2), n11.decoder, h3, "key"), g2 = e12.maybeMap(o11(y2.slice(m2 + 1), s4), function(e13) {
                return s4.decoder(e13, n11.decoder, h3, "value");
              })), g2 && s4.interpretNumericEntities && "iso-8859-1" === h3 && (g2 = g2.replace(/&#(\d+);/g, function(e13, t13) {
                return String.fromCharCode(parseInt(t13, 10));
              })), y2.indexOf("[]=") > -1 && (g2 = r11(g2) ? [g2] : g2);
              var _2 = t12.call(a4, d3);
              _2 && "combine" === s4.duplicates ? a4[d3] = e12.combine(a4[d3], g2) : _2 && "last" !== s4.duplicates || (a4[d3] = g2);
            }
            return a4;
          }, s3 = function(e13, t13, r12, n12) {
            for (var i6 = n12 ? t13 : o11(t13, r12), s4 = e13.length - 1; s4 >= 0; --s4) {
              var a4, l4 = e13[s4];
              if ("[]" === l4 && r12.parseArrays) a4 = r12.allowEmptyArrays && ("" === i6 || r12.strictNullHandling && null === i6) ? [] : [].concat(i6);
              else {
                a4 = r12.plainObjects ? /* @__PURE__ */ Object.create(null) : {};
                var u3 = "[" === l4.charAt(0) && "]" === l4.charAt(l4.length - 1) ? l4.slice(1, -1) : l4, c3 = r12.decodeDotInKeys ? u3.replace(/%2E/g, ".") : u3, f3 = parseInt(c3, 10);
                r12.parseArrays || "" !== c3 ? !isNaN(f3) && l4 !== c3 && String(f3) === c3 && f3 >= 0 && r12.parseArrays && f3 <= r12.arrayLimit ? (a4 = [])[f3] = i6 : "__proto__" !== c3 && (a4[c3] = i6) : a4 = { 0: i6 };
              }
              i6 = a4;
            }
            return i6;
          }, a3 = function(e13, r12, n12, o12) {
            if (e13) {
              var i6 = n12.allowDots ? e13.replace(/\.([^.[]+)/g, "[$1]") : e13, a4 = /(\[[^[\]]*])/g, l4 = n12.depth > 0 && /(\[[^[\]]*])/.exec(i6), u3 = l4 ? i6.slice(0, l4.index) : i6, c3 = [];
              if (u3) {
                if (!n12.plainObjects && t12.call(Object.prototype, u3) && !n12.allowPrototypes) return;
                c3.push(u3);
              }
              for (var f3 = 0; n12.depth > 0 && null !== (l4 = a4.exec(i6)) && f3 < n12.depth; ) {
                if (f3 += 1, !n12.plainObjects && t12.call(Object.prototype, l4[1].slice(1, -1)) && !n12.allowPrototypes) return;
                c3.push(l4[1]);
              }
              if (l4) {
                if (true === n12.strictDepth) throw RangeError("Input depth exceeded depth option of " + n12.depth + " and strictDepth is true");
                c3.push("[" + i6.slice(l4.index) + "]");
              }
              return s3(c3, r12, n12, o12);
            }
          }, l3 = function(t13) {
            if (!t13) return n11;
            if ("u" > typeof t13.allowEmptyArrays && "boolean" != typeof t13.allowEmptyArrays) throw TypeError("`allowEmptyArrays` option can only be `true` or `false`, when provided");
            if ("u" > typeof t13.decodeDotInKeys && "boolean" != typeof t13.decodeDotInKeys) throw TypeError("`decodeDotInKeys` option can only be `true` or `false`, when provided");
            if (null !== t13.decoder && "u" > typeof t13.decoder && "function" != typeof t13.decoder) throw TypeError("Decoder has to be a function.");
            if ("u" > typeof t13.charset && "utf-8" !== t13.charset && "iso-8859-1" !== t13.charset) throw TypeError("The charset option must be either utf-8, iso-8859-1, or undefined");
            var r12 = typeof t13.charset > "u" ? n11.charset : t13.charset, o12 = typeof t13.duplicates > "u" ? n11.duplicates : t13.duplicates;
            if ("combine" !== o12 && "first" !== o12 && "last" !== o12) throw TypeError("The duplicates option must be either combine, first, or last");
            return { allowDots: typeof t13.allowDots > "u" ? true === t13.decodeDotInKeys || n11.allowDots : !!t13.allowDots, allowEmptyArrays: "boolean" == typeof t13.allowEmptyArrays ? !!t13.allowEmptyArrays : n11.allowEmptyArrays, allowPrototypes: "boolean" == typeof t13.allowPrototypes ? t13.allowPrototypes : n11.allowPrototypes, allowSparse: "boolean" == typeof t13.allowSparse ? t13.allowSparse : n11.allowSparse, arrayLimit: "number" == typeof t13.arrayLimit ? t13.arrayLimit : n11.arrayLimit, charset: r12, charsetSentinel: "boolean" == typeof t13.charsetSentinel ? t13.charsetSentinel : n11.charsetSentinel, comma: "boolean" == typeof t13.comma ? t13.comma : n11.comma, decodeDotInKeys: "boolean" == typeof t13.decodeDotInKeys ? t13.decodeDotInKeys : n11.decodeDotInKeys, decoder: "function" == typeof t13.decoder ? t13.decoder : n11.decoder, delimiter: "string" == typeof t13.delimiter || e12.isRegExp(t13.delimiter) ? t13.delimiter : n11.delimiter, depth: "number" == typeof t13.depth || false === t13.depth ? +t13.depth : n11.depth, duplicates: o12, ignoreQueryPrefix: true === t13.ignoreQueryPrefix, interpretNumericEntities: "boolean" == typeof t13.interpretNumericEntities ? t13.interpretNumericEntities : n11.interpretNumericEntities, parameterLimit: "number" == typeof t13.parameterLimit ? t13.parameterLimit : n11.parameterLimit, parseArrays: false !== t13.parseArrays, plainObjects: "boolean" == typeof t13.plainObjects ? t13.plainObjects : n11.plainObjects, strictDepth: "boolean" == typeof t13.strictDepth ? !!t13.strictDepth : n11.strictDepth, strictNullHandling: "boolean" == typeof t13.strictNullHandling ? t13.strictNullHandling : n11.strictNullHandling };
          };
          return o6 = function(t13, r12) {
            var n12 = l3(r12);
            if ("" === t13 || null === t13 || typeof t13 > "u") return n12.plainObjects ? /* @__PURE__ */ Object.create(null) : {};
            for (var o12 = "string" == typeof t13 ? i5(t13, n12) : t13, s4 = n12.plainObjects ? /* @__PURE__ */ Object.create(null) : {}, u3 = Object.keys(o12), c3 = 0; c3 < u3.length; ++c3) {
              var f3 = u3[c3], p3 = a3(f3, o12[f3], n12, "string" == typeof t13);
              s4 = e12.merge(s4, p3, n12);
            }
            return true === n12.allowSparse ? s4 : e12.compact(s4);
          };
        })();
        return o4 = { formats: o$(), parse: t11, stringify: e11 };
      })();
      function d2(e11, r11, n11) {
        if (e11 && "object" == typeof e11 && e11 instanceof t10) return e11;
        var o11 = new t10();
        return o11.parse(e11, r11, n11), o11;
      }
      return t10.prototype.parse = function(t11, n11, d3) {
        if ("string" != typeof t11) throw TypeError("Parameter 'url' must be a string, not " + typeof t11);
        var g2 = t11.indexOf("?"), y2 = -1 !== g2 && g2 < t11.indexOf("#") ? "?" : "#", b2 = t11.split(y2);
        b2[0] = b2[0].replace(/\\/g, "/");
        var m2 = t11 = b2.join(y2);
        if (m2 = m2.trim(), !d3 && 1 === t11.split("#").length) {
          var _2 = o10.exec(m2);
          if (_2) return this.path = m2, this.href = m2, this.pathname = _2[1], _2[2] ? (this.search = _2[2], n11 ? this.query = h2.parse(this.search.substr(1)) : this.query = this.search.substr(1)) : n11 && (this.search = "", this.query = {}), this;
        }
        var v2 = r10.exec(m2);
        if (v2) {
          var w2 = (v2 = v2[0]).toLowerCase();
          this.protocol = w2, m2 = m2.substr(v2.length);
        }
        if (d3 || v2 || m2.match(/^\/\/[^@/]+@[^@/]+/)) {
          var S2 = "//" === m2.substr(0, 2);
          S2 && !(v2 && f2[v2]) && (m2 = m2.substr(2), this.slashes = true);
        }
        if (!f2[v2] && (S2 || v2 && !p2[v2])) {
          for (var E2, A2, k2 = -1, I2 = 0; I2 < a2.length; I2++) {
            var x2 = m2.indexOf(a2[I2]);
            -1 !== x2 && (-1 === k2 || x2 < k2) && (k2 = x2);
          }
          -1 !== (A2 = -1 === k2 ? m2.lastIndexOf("@") : m2.lastIndexOf("@", k2)) && (E2 = m2.slice(0, A2), m2 = m2.slice(A2 + 1), this.auth = decodeURIComponent(E2)), k2 = -1;
          for (var I2 = 0; I2 < s2.length; I2++) {
            var x2 = m2.indexOf(s2[I2]);
            -1 !== x2 && (-1 === k2 || x2 < k2) && (k2 = x2);
          }
          -1 === k2 && (k2 = m2.length), this.host = m2.slice(0, k2), m2 = m2.slice(k2), this.parseHost(), this.hostname = this.hostname || "";
          var O2 = "[" === this.hostname[0] && "]" === this.hostname[this.hostname.length - 1];
          if (!O2) for (var P2 = this.hostname.split(/\./), I2 = 0, T2 = P2.length; I2 < T2; I2++) {
            var R2 = P2[I2];
            if (R2 && !R2.match(l2)) {
              for (var C2 = "", M2 = 0, j2 = R2.length; M2 < j2; M2++) R2.charCodeAt(M2) > 127 ? C2 += "x" : C2 += R2[M2];
              if (!C2.match(l2)) {
                var N2 = P2.slice(0, I2), B2 = P2.slice(I2 + 1), L2 = R2.match(u2);
                L2 && (N2.push(L2[1]), B2.unshift(L2[2])), B2.length && (m2 = "/" + B2.join(".") + m2), this.hostname = N2.join(".");
                break;
              }
            }
          }
          this.hostname.length > 255 ? this.hostname = "" : this.hostname = this.hostname.toLowerCase(), O2 || (this.hostname = e10.toASCII(this.hostname));
          var U2 = this.port ? ":" + this.port : "", D2 = this.hostname || "";
          this.host = D2 + U2, this.href += this.host, O2 && (this.hostname = this.hostname.substr(1, this.hostname.length - 2), "/" !== m2[0] && (m2 = "/" + m2));
        }
        if (!c2[w2]) for (var I2 = 0, T2 = i4.length; I2 < T2; I2++) {
          var F2 = i4[I2];
          if (-1 !== m2.indexOf(F2)) {
            var W2 = encodeURIComponent(F2);
            W2 === F2 && (W2 = escape(F2)), m2 = m2.split(F2).join(W2);
          }
        }
        var $2 = m2.indexOf("#");
        -1 !== $2 && (this.hash = m2.substr($2), m2 = m2.slice(0, $2));
        var q2 = m2.indexOf("?");
        if (-1 !== q2 ? (this.search = m2.substr(q2), this.query = m2.substr(q2 + 1), n11 && (this.query = h2.parse(this.query)), m2 = m2.slice(0, q2)) : n11 && (this.search = "", this.query = {}), m2 && (this.pathname = m2), p2[w2] && this.hostname && !this.pathname && (this.pathname = "/"), this.pathname || this.search) {
          var U2 = this.pathname || "", V2 = this.search || "";
          this.path = U2 + V2;
        }
        return this.href = this.format(), this;
      }, t10.prototype.format = function() {
        var e11 = this.auth || "";
        e11 && (e11 = (e11 = encodeURIComponent(e11)).replace(/%3A/i, ":") + "@");
        var t11 = this.protocol || "", r11 = this.pathname || "", n11 = this.hash || "", o11 = false, i5 = "";
        this.host ? o11 = e11 + this.host : this.hostname && (o11 = e11 + (-1 === this.hostname.indexOf(":") ? this.hostname : "[" + this.hostname + "]"), this.port && (o11 += ":" + this.port)), this.query && "object" == typeof this.query && Object.keys(this.query).length && (i5 = h2.stringify(this.query, { arrayFormat: "repeat", addQueryPrefix: false }));
        var s3 = this.search || i5 && "?" + i5 || "";
        return t11 && ":" !== t11.substr(-1) && (t11 += ":"), this.slashes || (!t11 || p2[t11]) && false !== o11 ? (o11 = "//" + (o11 || ""), r11 && "/" !== r11.charAt(0) && (r11 = "/" + r11)) : o11 || (o11 = ""), n11 && "#" !== n11.charAt(0) && (n11 = "#" + n11), s3 && "?" !== s3.charAt(0) && (s3 = "?" + s3), t11 + o11 + (r11 = r11.replace(/[?#]/g, function(e12) {
          return encodeURIComponent(e12);
        })) + (s3 = s3.replace("#", "%23")) + n11;
      }, t10.prototype.resolve = function(e11) {
        return this.resolveObject(d2(e11, false, true)).format();
      }, t10.prototype.resolveObject = function(e11) {
        if ("string" == typeof e11) {
          var r11 = new t10();
          r11.parse(e11, false, true), e11 = r11;
        }
        for (var n11 = new t10(), o11 = Object.keys(this), i5 = 0; i5 < o11.length; i5++) {
          var s3 = o11[i5];
          n11[s3] = this[s3];
        }
        if (n11.hash = e11.hash, "" === e11.href) return n11.href = n11.format(), n11;
        if (e11.slashes && !e11.protocol) {
          for (var a3 = Object.keys(e11), l3 = 0; l3 < a3.length; l3++) {
            var u3 = a3[l3];
            "protocol" !== u3 && (n11[u3] = e11[u3]);
          }
          return p2[n11.protocol] && n11.hostname && !n11.pathname && (n11.pathname = "/", n11.path = n11.pathname), n11.href = n11.format(), n11;
        }
        if (e11.protocol && e11.protocol !== n11.protocol) {
          if (!p2[e11.protocol]) {
            for (var c3 = Object.keys(e11), h3 = 0; h3 < c3.length; h3++) {
              var d3 = c3[h3];
              n11[d3] = e11[d3];
            }
            return n11.href = n11.format(), n11;
          }
          if (n11.protocol = e11.protocol, e11.host || f2[e11.protocol]) n11.pathname = e11.pathname;
          else {
            for (var g2 = (e11.pathname || "").split("/"); g2.length && !(e11.host = g2.shift()); ) ;
            e11.host || (e11.host = ""), e11.hostname || (e11.hostname = ""), "" !== g2[0] && g2.unshift(""), g2.length < 2 && g2.unshift(""), n11.pathname = g2.join("/");
          }
          if (n11.search = e11.search, n11.query = e11.query, n11.host = e11.host || "", n11.auth = e11.auth, n11.hostname = e11.hostname || e11.host, n11.port = e11.port, n11.pathname || n11.search) {
            var y2 = n11.pathname || "", b2 = n11.search || "";
            n11.path = y2 + b2;
          }
          return n11.slashes = n11.slashes || e11.slashes, n11.href = n11.format(), n11;
        }
        var m2 = n11.pathname && "/" === n11.pathname.charAt(0), _2 = e11.host || e11.pathname && "/" === e11.pathname.charAt(0), v2 = _2 || m2 || n11.host && e11.pathname, w2 = v2, S2 = n11.pathname && n11.pathname.split("/") || [], g2 = e11.pathname && e11.pathname.split("/") || [], E2 = n11.protocol && !p2[n11.protocol];
        if (E2 && (n11.hostname = "", n11.port = null, n11.host && ("" === S2[0] ? S2[0] = n11.host : S2.unshift(n11.host)), n11.host = "", e11.protocol && (e11.hostname = null, e11.port = null, e11.host && ("" === g2[0] ? g2[0] = e11.host : g2.unshift(e11.host)), e11.host = null), v2 = v2 && ("" === g2[0] || "" === S2[0])), _2) n11.host = e11.host || "" === e11.host ? e11.host : n11.host, n11.hostname = e11.hostname || "" === e11.hostname ? e11.hostname : n11.hostname, n11.search = e11.search, n11.query = e11.query, S2 = g2;
        else if (g2.length) S2 || (S2 = []), S2.pop(), S2 = S2.concat(g2), n11.search = e11.search, n11.query = e11.query;
        else if (null != e11.search) {
          if (E2) {
            n11.host = S2.shift(), n11.hostname = n11.host;
            var A2 = !!(n11.host && n11.host.indexOf("@") > 0) && n11.host.split("@");
            A2 && (n11.auth = A2.shift(), n11.hostname = A2.shift(), n11.host = n11.hostname);
          }
          return n11.search = e11.search, n11.query = e11.query, (null !== n11.pathname || null !== n11.search) && (n11.path = (n11.pathname ? n11.pathname : "") + (n11.search ? n11.search : "")), n11.href = n11.format(), n11;
        }
        if (!S2.length) return n11.pathname = null, n11.search ? n11.path = "/" + n11.search : n11.path = null, n11.href = n11.format(), n11;
        for (var k2 = S2.slice(-1)[0], I2 = (n11.host || e11.host || S2.length > 1) && ("." === k2 || ".." === k2) || "" === k2, x2 = 0, O2 = S2.length; O2 >= 0; O2--) "." === (k2 = S2[O2]) ? S2.splice(O2, 1) : ".." === k2 ? (S2.splice(O2, 1), x2++) : x2 && (S2.splice(O2, 1), x2--);
        if (!v2 && !w2) for (; x2--; x2) S2.unshift("..");
        v2 && "" !== S2[0] && (!S2[0] || "/" !== S2[0].charAt(0)) && S2.unshift(""), I2 && "/" !== S2.join("/").substr(-1) && S2.push("");
        var P2 = "" === S2[0] || S2[0] && "/" === S2[0].charAt(0);
        if (E2) {
          n11.hostname = P2 ? "" : S2.length ? S2.shift() : "", n11.host = n11.hostname;
          var A2 = !!(n11.host && n11.host.indexOf("@") > 0) && n11.host.split("@");
          A2 && (n11.auth = A2.shift(), n11.hostname = A2.shift(), n11.host = n11.hostname);
        }
        return (v2 = v2 || n11.host && S2.length) && !P2 && S2.unshift(""), S2.length > 0 ? n11.pathname = S2.join("/") : (n11.pathname = null, n11.path = null), (null !== n11.pathname || null !== n11.search) && (n11.path = (n11.pathname ? n11.pathname : "") + (n11.search ? n11.search : "")), n11.auth = e11.auth || n11.auth, n11.slashes = n11.slashes || e11.slashes, n11.href = n11.format(), n11;
      }, t10.prototype.parseHost = function() {
        var e11 = this.host, t11 = n10.exec(e11);
        t11 && (":" !== (t11 = t11[0]) && (this.port = t11.substr(1)), e11 = e11.substr(0, e11.length - t11.length)), e11 && (this.hostname = e11);
      }, o9.parse = d2, o9.resolve = function(e11, t11) {
        return d2(e11, false, true).resolve(t11);
      }, o9.resolveObject = function(e11, t11) {
        return e11 ? d2(e11, false, true).resolveObject(t11) : t11;
      }, o9.format = function(e11) {
        return "string" == typeof e11 && (e11 = d2(e11)), e11 instanceof t10 ? e11.format() : t10.prototype.format.call(e11);
      }, o9.Url = t10, o9;
    })()).parse, ie.resolve, ie.resolveObject, ie.format, ie.Url, it = "u" > typeof Deno ? "windows" === Deno.build.os ? "win32" : Deno.build.os : void 0, ie.URL = "u" > typeof URL ? URL : null, ie.pathToFileURL = oH, ie.fileURLToPath = oV, ir = ie.Url, io = ie.format, ii = ie.resolve, is = ie.resolveObject, ia = ie.parse, il = ie.URL, iu = 92, ic = 47, ip = 97, ih = 122, id = "win32" === it, ig = /\//g, iy = /%/g, ib = /\\/g, im = /\n/g, i_ = /\r/g, iv = /\t/g;
  }), iS = l((e10, t10) => {
    p(), e9(), e0(), t10.exports = function() {
      throw Error("ws does not work in the browser. Browser clients must use the native WebSocket object");
    };
  }), iE = l((e10) => {
    p(), e9(), e0(), Object.defineProperty(e10, "__esModule", { value: true }), e10.BufferedDuplex = void 0, e10.writev = n10;
    var t10 = tF(), r10 = (e8(), f(e2));
    function n10(e11, t11) {
      let n11 = Array(e11.length);
      for (let t12 = 0; t12 < e11.length; t12++) "string" == typeof e11[t12].chunk ? n11[t12] = r10.Buffer.from(e11[t12].chunk, "utf8") : n11[t12] = e11[t12].chunk;
      this._write(r10.Buffer.concat(n11), "binary", t11);
    }
    var o10 = class extends t10.Duplex {
      constructor(e11, t11, r11) {
        super({ objectMode: true });
        __publicField(this, "socket");
        __publicField(this, "proxy");
        __publicField(this, "isSocketOpen");
        __publicField(this, "writeQueue");
        this.proxy = t11, this.socket = r11, this.writeQueue = [], e11.objectMode || (this._writev = n10.bind(this)), this.isSocketOpen = false, this.proxy.on("data", (e12) => {
          !this.destroyed && this.readable && this.push(e12);
        });
      }
      _read(e11) {
        this.proxy.read(e11);
      }
      _write(e11, t11, r11) {
        this.isSocketOpen ? this.writeToProxy(e11, t11, r11) : this.writeQueue.push({ chunk: e11, encoding: t11, cb: r11 });
      }
      _final(e11) {
        this.writeQueue = [], this.proxy.end(e11);
      }
      _destroy(e11, t11) {
        this.writeQueue = [], this.proxy.destroy(), t11(e11);
      }
      socketReady() {
        this.emit("connect"), this.isSocketOpen = true, this.processWriteQueue();
      }
      writeToProxy(e11, t11, r11) {
        false === this.proxy.write(e11, t11) ? this.proxy.once("drain", r11) : r11();
      }
      processWriteQueue() {
        for (; this.writeQueue.length > 0; ) {
          let { chunk: e11, encoding: t11, cb: r11 } = this.writeQueue.shift();
          this.writeToProxy(e11, t11, r11);
        }
      }
    };
    e10.BufferedDuplex = o10;
  }), iA = l((e10) => {
    p(), e9(), e0();
    var t10 = e10 && e10.__importDefault || function(e11) {
      return e11 && e11.__esModule ? e11 : { default: e11 };
    };
    Object.defineProperty(e10, "__esModule", { value: true }), e10.streamBuilder = e10.browserStreamBuilder = void 0;
    var r10 = (e8(), f(e2)), n10 = t10(iS()), o10 = t10(tG()), i4 = tF(), s2 = t10(rj()), a2 = iE(), l2 = (0, o10.default)("mqttjs:ws"), u2 = ["rejectUnauthorized", "ca", "cert", "key", "pfx", "passphrase"];
    function c2(e11, t11) {
      let r11 = `${e11.protocol}://${e11.hostname}:${e11.port}${e11.path}`;
      return "function" == typeof e11.transformWsUrl && (r11 = e11.transformWsUrl(r11, e11, t11)), r11;
    }
    function h2(e11) {
      return e11.port || ("wss" === e11.protocol ? e11.port = 443 : e11.port = 80), e11.path || (e11.path = "/"), e11.wsOptions || (e11.wsOptions = {}), s2.default || e11.forceNativeWebSocket || "wss" !== e11.protocol || u2.forEach((t11) => {
        Object.prototype.hasOwnProperty.call(e11, t11) && !Object.prototype.hasOwnProperty.call(e11.wsOptions, t11) && (e11.wsOptions[t11] = e11[t11]);
      }), e11;
    }
    e10.streamBuilder = (e11, t11) => {
      let r11;
      l2("streamBuilder");
      let o11 = h2(t11);
      o11.hostname = o11.hostname || o11.host || "localhost";
      let i5 = c2(o11, e11), s3 = (l2("createWebSocket"), l2(`protocol: ${o11.protocolId} ${o11.protocolVersion}`), r11 = "MQIsdp" === o11.protocolId && 3 === o11.protocolVersion ? "mqttv3.1" : "mqtt", l2(`creating new Websocket for url: ${i5} and protocol: ${r11}`), o11.createWebsocket ? o11.createWebsocket(i5, [r11], o11) : new n10.default(i5, [r11], o11.wsOptions)), a3 = n10.default.createWebSocketStream(s3, o11.wsOptions);
      return a3.url = i5, s3.on("close", () => {
        a3.destroy();
      }), a3;
    }, e10.browserStreamBuilder = (e11, t11) => {
      var n11, o11;
      let s3, u3, f2, p2;
      l2("browserStreamBuilder");
      let d2, g2 = (function(e12) {
        let t12 = h2(e12);
        if (t12.hostname || (t12.hostname = t12.host), !t12.hostname) {
          if (typeof document > "u") throw Error("Could not determine host. Specify host manually.");
          let e13 = new URL(document.URL);
          t12.hostname = e13.hostname, t12.port || (t12.port = Number(e13.port));
        }
        return void 0 === t12.objectMode && (t12.objectMode = !(true === t12.binary || void 0 === t12.binary)), t12;
      })(t11).browserBufferSize || 524288, y2 = t11.browserBufferTimeout || 1e3, b2 = !t11.objectMode, m2 = (s3 = "MQIsdp" === t11.protocolId && 3 === t11.protocolVersion ? "mqttv3.1" : "mqtt", u3 = c2(t11, e11), (f2 = t11.createWebsocket ? t11.createWebsocket(u3, [s3], t11) : new WebSocket(u3, [s3])).binaryType = "arraybuffer", f2), _2 = (n11 = function e12(t12, n12, o12) {
        if (m2.bufferedAmount > g2) {
          setTimeout(e12, y2, t12, n12, o12);
          return;
        }
        b2 && "string" == typeof t12 && (t12 = r10.Buffer.from(t12, "utf8"));
        try {
          m2.send(t12);
        } catch (e13) {
          return o12(e13);
        }
        o12();
      }, o11 = function(e12) {
        m2.close(), e12();
      }, (p2 = new i4.Transform({ objectMode: t11.objectMode }))._write = n11, p2._flush = o11, p2);
      t11.objectMode || (_2._writev = a2.writev.bind(_2)), _2.on("close", () => {
        m2.close();
      });
      let v2 = "u" > typeof m2.addEventListener;
      function w2() {
        l2("WebSocket onOpen"), d2 instanceof a2.BufferedDuplex && d2.socketReady();
      }
      function S2(e12) {
        l2("WebSocket onClose", e12), d2.end(), d2.destroy();
      }
      function E2(e12) {
        l2("WebSocket onError", e12);
        let t12 = Error("WebSocket error");
        t12.event = e12, d2.destroy(t12);
      }
      function A2(e12) {
        return __async(this, null, function* () {
          if (!_2 || !_2.readable || !_2.writable) return;
          let { data: t12 } = e12;
          t12 instanceof ArrayBuffer ? t12 = r10.Buffer.from(t12) : t12 instanceof Blob ? t12 = r10.Buffer.from(yield new Response(t12).arrayBuffer()) : t12 = r10.Buffer.from(t12, "utf8"), _2.push(t12);
        });
      }
      return m2.readyState === m2.OPEN ? (d2 = _2).socket = m2 : (d2 = new a2.BufferedDuplex(t11, _2, m2), v2 ? m2.addEventListener("open", w2) : m2.onopen = w2), v2 ? (m2.addEventListener("close", S2), m2.addEventListener("error", E2), m2.addEventListener("message", A2)) : (m2.onclose = S2, m2.onerror = E2, m2.onmessage = A2), d2;
    };
  }), ik = {};
  function iI() {
    throw Error("Node.js net module is not supported by JSPM core outside of Node.js");
  }
  u(ik, { Server: () => iI, Socket: () => iI, Stream: () => iI, _createServerHandle: () => iI, _normalizeArgs: () => iI, _setSimultaneousAccepts: () => iI, connect: () => iI, createConnection: () => iI, createServer: () => iI, default: () => ix, isIP: () => iI, isIPv4: () => iI, isIPv6: () => iI });
  var ix, iO = a(() => {
    p(), e9(), e0(), ix = { _createServerHandle: iI, _normalizeArgs: iI, _setSimultaneousAccepts: iI, connect: iI, createConnection: iI, createServer: iI, isIP: iI, isIPv4: iI, isIPv6: iI, Server: iI, Socket: iI, Stream: iI };
  }), iP = l((e10, t10) => {
    p(), e9(), e0(), t10.exports = {};
  }), iT = l((e10) => {
    p(), e9(), e0();
    var t10 = e10 && e10.__importDefault || function(e11) {
      return e11 && e11.__esModule ? e11 : { default: e11 };
    };
    Object.defineProperty(e10, "__esModule", { value: true });
    var r10 = t10((iO(), f(ik))), n10 = t10(tG()), o10 = t10(iP()), i4 = (0, n10.default)("mqttjs:tcp");
    e10.default = (e11, t11) => {
      if (t11.port = t11.port || 1883, t11.hostname = t11.hostname || t11.host || "localhost", t11.socksProxy) return (0, o10.default)(t11.hostname, t11.port, t11.socksProxy, { timeout: t11.socksTimeout });
      let { port: n11, path: s2 } = t11, a2 = t11.hostname;
      return i4("port %d and host %s", n11, a2), r10.default.createConnection({ port: n11, host: a2, path: s2 });
    };
  }), iR = {};
  u(iR, { default: () => iC });
  var iC, iM = a(() => {
    p(), e9(), e0(), iC = {};
  }), ij = l((e10) => {
    p(), e9(), e0();
    var t10 = e10 && e10.__importDefault || function(e11) {
      return e11 && e11.__esModule ? e11 : { default: e11 };
    };
    Object.defineProperty(e10, "__esModule", { value: true });
    var r10 = (iM(), f(iR)), n10 = t10((iO(), f(ik))), o10 = t10(tG()), i4 = t10(iP()), s2 = (0, o10.default)("mqttjs:tls");
    e10.default = (e11, t11) => {
      t11.port = t11.port || 8883, t11.host = t11.hostname || t11.host || "localhost", t11.rejectUnauthorized = false !== t11.rejectUnauthorized, delete t11.path, s2("port %d host %s rejectUnauthorized %b", t11.port, t11.host, t11.rejectUnauthorized);
      let o11 = t11.servername || (0 === n10.default.isIP(t11.host) ? t11.host : void 0), a2 = (function(e12) {
        let _a = e12, { host: t12, port: n11, socksProxy: o12 } = _a, s3 = __objRest(_a, ["host", "port", "socksProxy"]);
        if (void 0 !== o12) {
          let a3 = (0, i4.default)(t12, n11, o12, { timeout: e12.socksTimeout });
          return (0, r10.connect)(__spreadProps(__spreadValues({}, s3), { socket: a3 }));
        }
        return (0, r10.connect)(e12);
      })(__spreadProps(__spreadValues({}, t11), { servername: o11 }));
      function l2(r11) {
        t11.rejectUnauthorized && e11.emit("error", r11), a2.end();
      }
      return a2.on("secureConnect", () => {
        t11.rejectUnauthorized && !a2.authorized ? a2.emit("error", Error("TLS not authorized")) : a2.removeListener("error", l2);
      }), a2.on("error", l2), a2;
    };
  }), iN = l((e10) => {
    p(), e9(), e0(), Object.defineProperty(e10, "__esModule", { value: true });
    var t10, r10, n10, o10 = (e8(), f(e2)), i4 = tF(), s2 = iE();
    e10.default = (e11, a2) => {
      let l2, u2, c2;
      if (a2.hostname = a2.hostname || a2.host, !a2.hostname) throw Error("Could not determine host. Specify host manually.");
      let f2 = "MQIsdp" === a2.protocolId && 3 === a2.protocolVersion ? "mqttv3.1" : "mqtt";
      a2.hostname || (a2.hostname = "localhost"), a2.path || (a2.path = "/"), a2.wsOptions || (a2.wsOptions = {});
      let p2 = (l2 = "wxs" === a2.protocol ? "wss" : "ws", u2 = `${l2}://${a2.hostname}${a2.path}`, a2.port && 80 !== a2.port && 443 !== a2.port && (u2 = `${l2}://${a2.hostname}:${a2.port}${a2.path}`), "function" == typeof a2.transformWsUrl && (u2 = a2.transformWsUrl(u2, a2, e11)), u2);
      t10 = wx.connectSocket({ url: p2, protocols: [f2] }), (c2 = new i4.Transform())._write = (e12, r11, n11) => {
        t10.send({ data: e12.buffer, success() {
          n11();
        }, fail(e13) {
          n11(Error(e13));
        } });
      }, c2._flush = (e12) => {
        t10.close({ success() {
          e12();
        } });
      }, r10 = c2, (n10 = new s2.BufferedDuplex(a2, r10, t10))._destroy = (e12, r11) => {
        t10.close({ success() {
          r11 && r11(e12);
        } });
      };
      let h2 = n10.destroy;
      return n10.destroy = (e12, r11) => (n10.destroy = h2, setTimeout(() => {
        t10.close({ fail() {
          n10._destroy(e12, r11);
        } });
      }, 0), n10), t10.onOpen(() => {
        n10.socketReady();
      }), t10.onMessage((e12) => {
        let { data: t11 } = e12;
        t11 = t11 instanceof ArrayBuffer ? o10.Buffer.from(t11) : o10.Buffer.from(t11, "utf8"), r10.push(t11);
      }), t10.onClose(() => {
        n10.emit("close"), n10.end(), n10.destroy();
      }), t10.onError((e12) => {
        let t11 = Error(e12.errMsg);
        n10.destroy(t11);
      }), n10;
    };
  }), iB = l((e10) => {
    p(), e9(), e0(), Object.defineProperty(e10, "__esModule", { value: true });
    var t10, r10, n10, o10 = (e8(), f(e2)), i4 = tF(), s2 = iE(), a2 = false;
    e10.default = (e11, l2) => {
      let u2, c2, f2;
      if (l2.hostname = l2.hostname || l2.host, !l2.hostname) throw Error("Could not determine host. Specify host manually.");
      let p2 = "MQIsdp" === l2.protocolId && 3 === l2.protocolVersion ? "mqttv3.1" : "mqtt";
      l2.hostname || (l2.hostname = "localhost"), l2.path || (l2.path = "/"), l2.wsOptions || (l2.wsOptions = {});
      let h2 = (u2 = "alis" === l2.protocol ? "wss" : "ws", c2 = `${u2}://${l2.hostname}${l2.path}`, l2.port && 80 !== l2.port && 443 !== l2.port && (c2 = `${u2}://${l2.hostname}:${l2.port}${l2.path}`), "function" == typeof l2.transformWsUrl && (c2 = l2.transformWsUrl(c2, l2, e11)), c2);
      return (t10 = l2.my).connectSocket({ url: h2, protocols: p2 }), (f2 = new i4.Transform())._write = (e12, r11, n11) => {
        t10.sendSocketMessage({ data: e12.buffer, success() {
          n11();
        }, fail() {
          n11(Error());
        } });
      }, f2._flush = (e12) => {
        t10.closeSocket({ success() {
          e12();
        } });
      }, r10 = f2, n10 = new s2.BufferedDuplex(l2, r10, t10), a2 || (a2 = true, t10.onSocketOpen(() => {
        n10.socketReady();
      }), t10.onSocketMessage((e12) => {
        if ("string" == typeof e12.data) {
          let t11 = o10.Buffer.from(e12.data, "base64");
          r10.push(t11);
        } else {
          let t11 = new FileReader();
          t11.addEventListener("load", () => {
            if (t11.result instanceof ArrayBuffer) {
              r10.push(o10.Buffer.from(t11.result));
              return;
            }
            r10.push(o10.Buffer.from(t11.result, "utf-8"));
          }), t11.readAsArrayBuffer(e12.data);
        }
      }), t10.onSocketClose(() => {
        n10.end(), n10.destroy();
      }), t10.onSocketError((e12) => {
        n10.destroy(e12);
      })), n10;
    };
  }), iL = l((e10) => {
    p(), e9(), e0();
    var t10 = e10 && e10.__importDefault || function(e11) {
      return e11 && e11.__esModule ? e11 : { default: e11 };
    };
    Object.defineProperty(e10, "__esModule", { value: true }), e10.connectAsync = function(e11, t11, r11 = true) {
      return new Promise((n11, o11) => {
        let i5 = h2(e11, t11), s3 = { connect: (e12) => {
          a3(), n11(i5);
        }, end: () => {
          a3(), n11(i5);
        }, error: (e12) => {
          a3(), i5.end(), o11(e12);
        } };
        function a3() {
          Object.keys(s3).forEach((e12) => {
            i5.off(e12, s3[e12]);
          });
        }
        false === r11 && (s3.close = () => {
          s3.error(Error("Couldn't connect to server"));
        }), Object.keys(s3).forEach((e12) => {
          i5.on(e12, s3[e12]);
        });
      });
    };
    var r10 = t10(tG()), n10 = t10((iw(), f(oW))), o10 = t10(rL()), i4 = t10(rj());
    "function" != typeof (eq == null ? void 0 : eq.nextTick) && (eq.nextTick = setImmediate);
    var s2 = (0, r10.default)("mqttjs"), a2 = null, l2 = null, u2 = ["mqtts", "tls", "ssl", "wss", "wxs", "alis"];
    function c2(e11) {
      return e11 == null ? void 0 : e11.replace(/:$/, "").toLowerCase();
    }
    function h2(e11, t11) {
      var _a, _b, _c, _d;
      if (s2("connecting to an MQTT broker..."), "object" != typeof e11 || t11 || (t11 = e11, e11 = ""), t11 = t11 || {}, e11 && "string" == typeof e11) {
        let r12 = n10.default.parse(e11, true), o11 = {}, s3 = !r12.protocol && !r12.hostname && ((_a = r12.path) == null ? void 0 : _a.startsWith("/")) && (i4.default || t11.forceNativeWebSocket);
        if (null != r12.port && (o11.port = Number(r12.port)), o11.host = r12.hostname, o11.query = r12.query, o11.auth = r12.auth, o11.protocol = r12.protocol, o11.path = r12.path, !(t11 = __spreadValues(__spreadValues({}, o11), t11)).protocol && !s3) throw Error("Missing protocol");
        t11.protocol = t11.protocol || ("u" > typeof location ? "https:" === location.protocol ? "wss" : "ws" : "u" > typeof document && "https:" === new URL(document.URL).protocol ? "wss" : "ws");
      }
      if (t11.protocol = c2(t11.protocol), t11.unixSocket = t11.unixSocket || ((_b = t11.protocol) == null ? void 0 : _b.includes("+unix")), t11.unixSocket ? t11.protocol = t11.protocol.replace("+unix", "") : ((_c = t11.protocol) == null ? void 0 : _c.startsWith("ws")) || ((_d = t11.protocol) == null ? void 0 : _d.startsWith("wx")) || delete t11.path, (function(e12) {
        if (e12.auth) {
          let t12 = e12.auth.indexOf(":");
          -1 !== t12 ? (e12.username = e12.auth.slice(0, t12), e12.password = e12.auth.slice(t12 + 1)) : e12.username = e12.auth;
        }
      })(t11), t11.query && "string" == typeof t11.query.clientId && (t11.clientId = t11.query.clientId), i4.default || t11.unixSocket ? t11.socksProxy = void 0 : void 0 === t11.socksProxy && "u" > typeof eq && (t11.socksProxy = eq.env.MQTTJS_SOCKS_PROXY), t11.cert && t11.key) {
        if (t11.protocol) {
          if (!u2.includes(t11.protocol)) switch (t11.protocol) {
            case "mqtt":
              t11.protocol = "mqtts";
              break;
            case "ws":
              t11.protocol = "wss";
              break;
            case "wx":
              t11.protocol = "wxs";
              break;
            case "ali":
              t11.protocol = "alis";
              break;
            default:
              throw Error(`Unknown protocol for secure connection: "${t11.protocol}"!`);
          }
        } else throw Error("Missing secure protocol key");
      }
      let r11 = i4.default || t11.forceNativeWebSocket ? (l2 || ((l2 = {}).ws = iA().browserStreamBuilder, l2.wss = iA().browserStreamBuilder, l2.wx = iN().default, l2.wxs = iN().default, l2.ali = iB().default, l2.alis = iB().default), l2) : (a2 || ((a2 = {}).ws = iA().streamBuilder, a2.wss = iA().streamBuilder, a2.mqtt = iT().default, a2.tcp = iT().default, a2.ssl = ij().default, a2.tls = a2.ssl, a2.mqtts = ij().default), a2);
      if (!r11[t11.protocol]) {
        let e12 = t11.protocol, n11 = u2.includes(e12);
        if (t11.protocol = ["mqtt", "mqtts", "ws", "wss", "wx", "wxs", "ali", "alis"].filter((e13) => (!n11 || !!u2.includes(e13)) && "function" == typeof r11[e13])[0], n11 && !t11.protocol) throw Error(`No secure transport available for protocol "${e12}"`);
        s2("no transport for %s, falling back to %s", e12, t11.protocol);
      }
      if (false === t11.clean && !t11.clientId) throw Error("Missing clientId for unclean clients");
      t11.protocol && (t11.defaultProtocol = t11.protocol);
      let f2 = new o10.default(function(e12) {
        return t11.servers && (e12._reconnectCount && e12._reconnectCount !== t11.servers.length || (e12._reconnectCount = 0), t11.host = t11.servers[e12._reconnectCount].host, t11.port = t11.servers[e12._reconnectCount].port, t11.protocol = t11.servers[e12._reconnectCount].protocol ? c2(t11.servers[e12._reconnectCount].protocol) : t11.defaultProtocol, t11.hostname = t11.host, e12._reconnectCount++), s2("calling streambuilder for", t11.protocol), r11[t11.protocol](e12, t11);
      }, t11);
      return f2.on("error", () => {
      }), f2;
    }
    e10.default = h2;
  }), iU = l((e10) => {
    p(), e9(), e0();
    var t10, r10 = e10 && e10.__createBinding || (Object.create ? function(e11, t11, r11, n11) {
      void 0 === n11 && (n11 = r11);
      var o11 = Object.getOwnPropertyDescriptor(t11, r11);
      (!o11 || ("get" in o11 ? !t11.__esModule : o11.writable || o11.configurable)) && (o11 = { enumerable: true, get: function() {
        return t11[r11];
      } }), Object.defineProperty(e11, n11, o11);
    } : function(e11, t11, r11, n11) {
      void 0 === n11 && (n11 = r11), e11[n11] = t11[r11];
    }), n10 = e10 && e10.__setModuleDefault || (Object.create ? function(e11, t11) {
      Object.defineProperty(e11, "default", { enumerable: true, value: t11 });
    } : function(e11, t11) {
      e11.default = t11;
    }), o10 = e10 && e10.__importStar || (t10 = function(e11) {
      return (t10 = Object.getOwnPropertyNames || function(e12) {
        var t11 = [];
        for (var r11 in e12) Object.prototype.hasOwnProperty.call(e12, r11) && (t11[t11.length] = r11);
        return t11;
      })(e11);
    }, function(e11) {
      if (e11 && e11.__esModule) return e11;
      var o11 = {};
      if (null != e11) for (var i5 = t10(e11), s3 = 0; s3 < i5.length; s3++) "default" !== i5[s3] && r10(o11, e11, i5[s3]);
      return n10(o11, e11), o11;
    }), i4 = e10 && e10.__exportStar || function(e11, t11) {
      for (var n11 in e11) "default" === n11 || Object.prototype.hasOwnProperty.call(t11, n11) || r10(t11, e11, n11);
    }, s2 = e10 && e10.__importDefault || function(e11) {
      return e11 && e11.__esModule ? e11 : { default: e11 };
    };
    Object.defineProperty(e10, "__esModule", { value: true }), e10.ReasonCodes = e10.KeepaliveManager = e10.UniqueMessageIdProvider = e10.DefaultMessageIdProvider = e10.Store = e10.MqttClient = e10.connectAsync = e10.connect = e10.Client = void 0;
    var a2 = s2(rL());
    e10.MqttClient = a2.default;
    var l2 = s2(rs());
    e10.DefaultMessageIdProvider = l2.default;
    var u2 = s2(rU());
    e10.UniqueMessageIdProvider = u2.default;
    var c2 = s2(t6());
    e10.Store = c2.default;
    var f2 = o10(iL());
    e10.connect = f2.default, Object.defineProperty(e10, "connectAsync", { enumerable: true, get: function() {
      return f2.connectAsync;
    } });
    var h2 = s2(rB());
    e10.KeepaliveManager = h2.default, e10.Client = a2.default, i4(rL(), e10), i4(t4(), e10), i4(t3(), e10);
    var d2 = t7();
    Object.defineProperty(e10, "ReasonCodes", { enumerable: true, get: function() {
      return d2.ReasonCodes;
    } });
  }), iD = l((e10) => {
    p(), e9(), e0();
    var t10, r10 = e10 && e10.__createBinding || (Object.create ? function(e11, t11, r11, n11) {
      void 0 === n11 && (n11 = r11);
      var o11 = Object.getOwnPropertyDescriptor(t11, r11);
      (!o11 || ("get" in o11 ? !t11.__esModule : o11.writable || o11.configurable)) && (o11 = { enumerable: true, get: function() {
        return t11[r11];
      } }), Object.defineProperty(e11, n11, o11);
    } : function(e11, t11, r11, n11) {
      void 0 === n11 && (n11 = r11), e11[n11] = t11[r11];
    }), n10 = e10 && e10.__setModuleDefault || (Object.create ? function(e11, t11) {
      Object.defineProperty(e11, "default", { enumerable: true, value: t11 });
    } : function(e11, t11) {
      e11.default = t11;
    }), o10 = e10 && e10.__importStar || (t10 = function(e11) {
      return (t10 = Object.getOwnPropertyNames || function(e12) {
        var t11 = [];
        for (var r11 in e12) Object.prototype.hasOwnProperty.call(e12, r11) && (t11[t11.length] = r11);
        return t11;
      })(e11);
    }, function(e11) {
      if (e11 && e11.__esModule) return e11;
      var o11 = {};
      if (null != e11) for (var i5 = t10(e11), s3 = 0; s3 < i5.length; s3++) "default" !== i5[s3] && r10(o11, e11, i5[s3]);
      return n10(o11, e11), o11;
    }), i4 = e10 && e10.__exportStar || function(e11, t11) {
      for (var n11 in e11) "default" === n11 || Object.prototype.hasOwnProperty.call(t11, n11) || r10(t11, e11, n11);
    };
    Object.defineProperty(e10, "__esModule", { value: true });
    var s2 = o10(iU());
    e10.default = s2, i4(iU(), e10);
  });
  p(), e9(), e0();
  var iF = iD(), iW = iF, { Client: i$, connect: iq, connectAsync: iV, MqttClient: iH, Store: iz, DefaultMessageIdProvider: iQ, UniqueMessageIdProvider: iG, KeepaliveManager: iK, ReasonCodes: iY, ErrorWithReasonCode: iJ, ErrorWithSubackPacket: iX, nextTick: iZ, MQTTJS_VERSION: i0, applyMixin: i1, validateTopic: i2, validateTopics: i3 } = iF;
} }]);
