var __defProp = Object.defineProperty;
var __defProps = Object.defineProperties;
var __getOwnPropDescs = Object.getOwnPropertyDescriptors;
var __getOwnPropSymbols = Object.getOwnPropertySymbols;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __propIsEnum = Object.prototype.propertyIsEnumerable;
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
(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([[410], { 1507: function(e, t, n) {
  var r, o, a, i, l, u, s, c, f, h, d, p, y, g, v, m, w, x, b, k, M, C, A, E, T;
  r = n(410), o = n(6017), a = n(5040), i = function(e2, t2, n2) {
    return { endTime: t2, insertTime: n2, type: "exponentialRampToValue", value: e2 };
  }, l = function(e2, t2, n2) {
    return { endTime: t2, insertTime: n2, type: "linearRampToValue", value: e2 };
  }, u = function(e2, t2) {
    return { startTime: t2, type: "setValue", value: e2 };
  }, s = function(e2, t2, n2) {
    return { duration: n2, startTime: t2, type: "setValueCurve", values: e2 };
  }, c = function(e2, t2, n2) {
    var r2 = n2.startTime, o2 = n2.target;
    return o2 + (t2 - o2) * Math.exp((r2 - e2) / n2.timeConstant);
  }, f = function(e2) {
    return "exponentialRampToValue" === e2.type;
  }, h = function(e2) {
    return "linearRampToValue" === e2.type;
  }, d = function(e2) {
    return f(e2) || h(e2);
  }, p = function(e2) {
    return "setValue" === e2.type;
  }, y = function(e2) {
    return "setValueCurve" === e2.type;
  }, g = function(e2, t2, n2, r2) {
    var o2 = e2[t2];
    return void 0 === o2 ? r2 : d(o2) || p(o2) ? o2.value : y(o2) ? o2.values[o2.values.length - 1] : c(n2, g(e2, t2 - 1, o2.startTime, r2), o2);
  }, v = function(e2, t2, n2, r2, o2) {
    return void 0 === n2 ? [r2.insertTime, o2] : d(n2) ? [n2.endTime, n2.value] : p(n2) ? [n2.startTime, n2.value] : y(n2) ? [n2.startTime + n2.duration, n2.values[n2.values.length - 1]] : [n2.startTime, g(e2, t2 - 1, n2.startTime, o2)];
  }, m = function(e2) {
    return "cancelAndHold" === e2.type;
  }, w = function(e2) {
    return "cancelScheduledValues" === e2.type;
  }, x = function(e2) {
    return m(e2) || w(e2) ? e2.cancelTime : f(e2) || h(e2) ? e2.endTime : e2.startTime;
  }, b = function(e2, t2, n2, r2) {
    var o2 = r2.endTime, a2 = r2.value;
    return n2 === a2 ? a2 : 0 < n2 && 0 < a2 || n2 < 0 && a2 < 0 ? n2 * Math.pow(a2 / n2, (e2 - t2) / (o2 - t2)) : e2 < o2 ? n2 : a2;
  }, k = function(e2, t2, n2, r2) {
    return n2 + (e2 - t2) / (r2.endTime - t2) * (r2.value - n2);
  }, M = function(e2, t2) {
    var n2 = Math.floor(t2);
    if (n2 === t2) return e2[n2];
    var r2 = Math.ceil(t2);
    return (1 - (t2 - n2)) * e2[n2] + (1 - (r2 - t2)) * e2[r2];
  }, C = function(e2, t2) {
    var n2 = t2.duration, r2 = t2.startTime, o2 = t2.values, a2 = (e2 - r2) / n2 * (o2.length - 1);
    return M(o2, a2);
  }, A = function(e2, t2, n2) {
    for (var r2 = e2.length, o2 = Math.max(1, Math.floor(n2 / t2 * r2)) + 1, a2 = e2 instanceof Float32Array ? new Float32Array(o2) : e2.slice(0, o2), i2 = 0; i2 < o2; i2 += 1) {
      var l2 = i2 / (o2 - 1) * n2 / t2 * (r2 - 1);
      a2[i2] = M(e2, l2);
    }
    return a2;
  }, E = function(e2) {
    return "setTarget" === e2.type;
  }, T = a(function e2(t2) {
    o(this, e2), this._automationEvents = [], this._currenTime = 0, this._defaultValue = t2;
  }, [{ key: Symbol.iterator, value: function() {
    return this._automationEvents[Symbol.iterator]();
  } }, { key: "add", value: function(e2) {
    var t2 = x(e2);
    if (m(e2) || w(e2)) {
      var n2 = this._automationEvents.findIndex(function(n3) {
        return w(e2) && y(n3) ? n3.startTime + n3.duration >= t2 : x(n3) >= t2;
      }), r2 = this._automationEvents[n2];
      if (-1 !== n2 && (this._automationEvents = this._automationEvents.slice(0, n2)), m(e2)) {
        var o2 = this._automationEvents[this._automationEvents.length - 1];
        if (void 0 !== r2 && d(r2)) {
          if (void 0 !== o2 && E(o2)) throw Error("The internal list is malformed.");
          var a2 = void 0 === o2 ? r2.insertTime : y(o2) ? o2.startTime + o2.duration : x(o2), c2 = void 0 === o2 ? this._defaultValue : y(o2) ? o2.values[o2.values.length - 1] : o2.value, p2 = f(r2) ? b(t2, a2, c2, r2) : k(t2, a2, c2, r2), g2 = f(r2) ? i(p2, t2, this._currenTime) : l(p2, t2, this._currenTime);
          this._automationEvents.push(g2);
        }
        if (void 0 !== o2 && E(o2) && this._automationEvents.push(u(this.getValue(t2), t2)), void 0 !== o2 && y(o2) && o2.startTime + o2.duration > t2) {
          var v2 = t2 - o2.startTime;
          this._automationEvents[this._automationEvents.length - 1] = s(A(o2.values, o2.duration, v2), o2.startTime, v2);
        }
      }
    } else {
      var M2 = this._automationEvents.findIndex(function(e3) {
        return x(e3) > t2;
      }), C2 = -1 === M2 ? this._automationEvents[this._automationEvents.length - 1] : this._automationEvents[M2 - 1];
      if (void 0 !== C2 && y(C2) && x(C2) + C2.duration > t2) return false;
      var T2 = f(e2) ? i(e2.value, e2.endTime, this._currenTime) : h(e2) ? l(e2.value, t2, this._currenTime) : e2;
      if (-1 === M2) this._automationEvents.push(T2);
      else {
        if (y(e2) && t2 + e2.duration > x(this._automationEvents[M2])) return false;
        this._automationEvents.splice(M2, 0, T2);
      }
    }
    return true;
  } }, { key: "flush", value: function(e2) {
    var t2 = this._automationEvents.findIndex(function(t3) {
      return x(t3) > e2;
    });
    if (t2 > 1) {
      var n2 = this._automationEvents.slice(t2 - 1), r2 = n2[0];
      E(r2) && n2.unshift(u(g(this._automationEvents, t2 - 2, r2.startTime, this._defaultValue), r2.startTime)), this._automationEvents = n2;
    }
  } }, { key: "getValue", value: function(e2) {
    if (0 === this._automationEvents.length) return this._defaultValue;
    var t2 = this._automationEvents.findIndex(function(t3) {
      return x(t3) > e2;
    }), n2 = this._automationEvents[t2], o2 = (-1 === t2 ? this._automationEvents.length : t2) - 1, a2 = this._automationEvents[o2];
    if (void 0 !== a2 && E(a2) && (void 0 === n2 || !d(n2) || n2.insertTime > e2)) return c(e2, g(this._automationEvents, o2 - 1, a2.startTime, this._defaultValue), a2);
    if (void 0 !== a2 && p(a2) && (void 0 === n2 || !d(n2))) return a2.value;
    if (void 0 !== a2 && y(a2) && (void 0 === n2 || !d(n2) || a2.startTime + a2.duration > e2)) return e2 < a2.startTime + a2.duration ? C(e2, a2) : a2.values[a2.values.length - 1];
    if (void 0 !== a2 && d(a2) && (void 0 === n2 || !d(n2))) return a2.value;
    if (void 0 !== n2 && f(n2)) {
      var i2 = r(v(this._automationEvents, o2, a2, n2, this._defaultValue), 2);
      return b(e2, i2[0], i2[1], n2);
    }
    if (void 0 !== n2 && h(n2)) {
      var l2 = r(v(this._automationEvents, o2, a2, n2, this._defaultValue), 2);
      return k(e2, l2[0], l2[1], n2);
    }
    return this._defaultValue;
  } }]), t.AutomationEventList = T, t.createCancelAndHoldAutomationEvent = function(e2) {
    return { cancelTime: e2, type: "cancelAndHold" };
  }, t.createCancelScheduledValuesAutomationEvent = function(e2) {
    return { cancelTime: e2, type: "cancelScheduledValues" };
  }, t.createExponentialRampToValueAutomationEvent = function(e2, t2) {
    return { endTime: t2, type: "exponentialRampToValue", value: e2 };
  }, t.createLinearRampToValueAutomationEvent = function(e2, t2) {
    return { endTime: t2, type: "linearRampToValue", value: e2 };
  }, t.createSetTargetAutomationEvent = function(e2, t2, n2) {
    return { startTime: t2, target: e2, timeConstant: n2, type: "setTarget" };
  }, t.createSetValueAutomationEvent = u, t.createSetValueCurveAutomationEvent = s;
}, 340: function(e, t) {
  var n, r, o, a, i;
  n = t, o = void 0 === Number.MAX_SAFE_INTEGER ? 9007199254740991 : Number.MAX_SAFE_INTEGER, a = /* @__PURE__ */ new WeakMap(), i = (r = function(e2, t2) {
    return a.set(e2, t2), t2;
  }, function(e2) {
    var t2 = a.get(e2), n2 = void 0 === t2 ? e2.size : t2 < 1073741824 ? t2 + 1 : 0;
    if (!e2.has(n2)) return r(e2, n2);
    if (e2.size < 536870912) {
      for (; e2.has(n2); ) n2 = Math.floor(1073741824 * Math.random());
      return r(e2, n2);
    }
    if (e2.size > o) throw Error("Congratulations, you created a collection of unique numbers which uses all available integers!");
    for (; e2.has(n2); ) n2 = Math.floor(Math.random() * o);
    return r(e2, n2);
  }), n.addUniqueNumber = function(e2) {
    var t2 = i(e2);
    return e2.add(t2), t2;
  }, n.generateUniqueNumber = i;
}, 6466: function(e, t, n) {
  "use strict";
  n.d(t, { Xo: function() {
    return en;
  } });
  var r = {}, o = Uint8Array, a = Uint16Array, i = Int32Array, l = new o([0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 3, 4, 4, 4, 4, 5, 5, 5, 5, 0, 0, 0, 0]), u = new o([0, 0, 0, 0, 1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7, 8, 8, 9, 9, 10, 10, 11, 11, 12, 12, 13, 13, 0, 0]), s = new o([16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15]), c = function(e2, t2) {
    for (var n2 = new a(31), r2 = 0; r2 < 31; ++r2) n2[r2] = t2 += 1 << e2[r2 - 1];
    for (var o2 = new i(n2[30]), r2 = 1; r2 < 30; ++r2) for (var l2 = n2[r2]; l2 < n2[r2 + 1]; ++l2) o2[l2] = l2 - n2[r2] << 5 | r2;
    return { b: n2, r: o2 };
  }, f = c(l, 2), h = f.b, d = f.r;
  h[28] = 258, d[258] = 28;
  for (var p = c(u, 0), y = p.b, g = p.r, v = new a(32768), m = 0; m < 32768; ++m) {
    var w = (43690 & m) >> 1 | (21845 & m) << 1;
    w = (61680 & (w = (52428 & w) >> 2 | (13107 & w) << 2)) >> 4 | (3855 & w) << 4, v[m] = ((65280 & w) >> 8 | (255 & w) << 8) >> 1;
  }
  for (var x = function(e2, t2, n2) {
    for (var r2, o2 = e2.length, i2 = 0, l2 = new a(t2); i2 < o2; ++i2) e2[i2] && ++l2[e2[i2] - 1];
    var u2 = new a(t2);
    for (i2 = 1; i2 < t2; ++i2) u2[i2] = u2[i2 - 1] + l2[i2 - 1] << 1;
    if (n2) {
      r2 = new a(1 << t2);
      var s2 = 15 - t2;
      for (i2 = 0; i2 < o2; ++i2) if (e2[i2]) for (var c2 = i2 << 4 | e2[i2], f2 = t2 - e2[i2], h2 = u2[e2[i2] - 1]++ << f2, d2 = h2 | (1 << f2) - 1; h2 <= d2; ++h2) r2[v[h2] >> s2] = c2;
    } else for (i2 = 0, r2 = new a(o2); i2 < o2; ++i2) e2[i2] && (r2[i2] = v[u2[e2[i2] - 1]++] >> 15 - e2[i2]);
    return r2;
  }, b = new o(288), m = 0; m < 144; ++m) b[m] = 8;
  for (var m = 144; m < 256; ++m) b[m] = 9;
  for (var m = 256; m < 280; ++m) b[m] = 7;
  for (var m = 280; m < 288; ++m) b[m] = 8;
  for (var k = new o(32), m = 0; m < 32; ++m) k[m] = 5;
  var M = x(b, 9, 0), C = x(k, 5, 0), A = function(e2) {
    for (var t2 = e2[0], n2 = 1; n2 < e2.length; ++n2) e2[n2] > t2 && (t2 = e2[n2]);
    return t2;
  }, E = function(e2, t2, n2) {
    var r2 = t2 / 8 | 0;
    return (e2[r2] | e2[r2 + 1] << 8) >> (7 & t2) & n2;
  }, T = function(e2, t2) {
    var n2 = t2 / 8 | 0;
    return (e2[n2] | e2[n2 + 1] << 8 | e2[n2 + 2] << 16) >> (7 & t2);
  }, O = function(e2) {
    return (e2 + 7) / 8 | 0;
  }, S = function(e2, t2, n2) {
    return (null == t2 || t2 < 0) && (t2 = 0), (null == n2 || n2 > e2.length) && (n2 = e2.length), new o(e2.subarray(t2, n2));
  }, I = ["unexpected EOF", "invalid block type", "invalid length/literal", "invalid distance", "stream finished", "no stream handler", , "no callback", "invalid UTF-8 data", "extra field too long", "date not in range 1980-2099", "filename too long", "stream finishing", "invalid zip data"], Z = function(e2, t2, n2) {
    var r2 = Error(t2 || I[e2]);
    if (r2.code = e2, Error.captureStackTrace && Error.captureStackTrace(r2, Z), !n2) throw r2;
    return r2;
  }, D = function(e2, t2, n2) {
    n2 <<= 7 & t2;
    var r2 = t2 / 8 | 0;
    e2[r2] |= n2, e2[r2 + 1] |= n2 >> 8;
  }, P = function(e2, t2, n2) {
    n2 <<= 7 & t2;
    var r2 = t2 / 8 | 0;
    e2[r2] |= n2, e2[r2 + 1] |= n2 >> 8, e2[r2 + 2] |= n2 >> 16;
  }, N = function(e2, t2) {
    for (var n2 = [], r2 = 0; r2 < e2.length; ++r2) e2[r2] && n2.push({ s: r2, f: e2[r2] });
    var i2 = n2.length, l2 = n2.slice();
    if (!i2) return { t: j, l: 0 };
    if (1 == i2) {
      var u2 = new o(n2[0].s + 1);
      return u2[n2[0].s] = 1, { t: u2, l: 1 };
    }
    n2.sort(function(e3, t3) {
      return e3.f - t3.f;
    }), n2.push({ s: -1, f: 25001 });
    var s2 = n2[0], c2 = n2[1], f2 = 0, h2 = 1, d2 = 2;
    for (n2[0] = { s: -1, f: s2.f + c2.f, l: s2, r: c2 }; h2 != i2 - 1; ) s2 = n2[n2[f2].f < n2[d2].f ? f2++ : d2++], c2 = n2[f2 != h2 && n2[f2].f < n2[d2].f ? f2++ : d2++], n2[h2++] = { s: -1, f: s2.f + c2.f, l: s2, r: c2 };
    for (var p2 = l2[0].s, r2 = 1; r2 < i2; ++r2) l2[r2].s > p2 && (p2 = l2[r2].s);
    var y2 = new a(p2 + 1), g2 = R(n2[h2 - 1], y2, 0);
    if (g2 > t2) {
      var r2 = 0, v2 = 0, m2 = g2 - t2, w2 = 1 << m2;
      for (l2.sort(function(e3, t3) {
        return y2[t3.s] - y2[e3.s] || e3.f - t3.f;
      }); r2 < i2; ++r2) {
        var x2 = l2[r2].s;
        if (y2[x2] > t2) v2 += w2 - (1 << g2 - y2[x2]), y2[x2] = t2;
        else break;
      }
      for (v2 >>= m2; v2 > 0; ) {
        var b2 = l2[r2].s;
        y2[b2] < t2 ? v2 -= 1 << t2 - y2[b2]++ - 1 : ++r2;
      }
      for (; r2 >= 0 && v2; --r2) {
        var k2 = l2[r2].s;
        y2[k2] == t2 && (--y2[k2], ++v2);
      }
      g2 = t2;
    }
    return { t: new o(y2), l: g2 };
  }, R = function(e2, t2, n2) {
    return -1 == e2.s ? Math.max(R(e2.l, t2, n2 + 1), R(e2.r, t2, n2 + 1)) : t2[e2.s] = n2;
  }, B = function(e2) {
    for (var t2 = e2.length; t2 && !e2[--t2]; ) ;
    for (var n2 = new a(++t2), r2 = 0, o2 = e2[0], i2 = 1, l2 = function(e3) {
      n2[r2++] = e3;
    }, u2 = 1; u2 <= t2; ++u2) if (e2[u2] == o2 && u2 != t2) ++i2;
    else {
      if (!o2 && i2 > 2) {
        for (; i2 > 138; i2 -= 138) l2(32754);
        i2 > 2 && (l2(i2 > 10 ? i2 - 11 << 5 | 28690 : i2 - 3 << 5 | 12305), i2 = 0);
      } else if (i2 > 3) {
        for (l2(o2), --i2; i2 > 6; i2 -= 6) l2(8304);
        i2 > 2 && (l2(i2 - 3 << 5 | 8208), i2 = 0);
      }
      for (; i2--; ) l2(o2);
      i2 = 1, o2 = e2[u2];
    }
    return { c: n2.subarray(0, r2), n: t2 };
  }, L = function(e2, t2) {
    for (var n2 = 0, r2 = 0; r2 < t2.length; ++r2) n2 += e2[r2] * t2[r2];
    return n2;
  }, z = function(e2, t2, n2) {
    var r2 = n2.length, o2 = O(t2 + 2);
    e2[o2] = 255 & r2, e2[o2 + 1] = r2 >> 8, e2[o2 + 2] = 255 ^ e2[o2], e2[o2 + 3] = 255 ^ e2[o2 + 1];
    for (var a2 = 0; a2 < r2; ++a2) e2[o2 + a2 + 4] = n2[a2];
    return (o2 + 4 + r2) * 8;
  }, q = function(e2, t2, n2, r2, o2, i2, c2, f2, h2, d2, p2) {
    D(t2, p2++, n2), ++o2[256];
    for (var y2, g2, v2, m2, w2 = N(o2, 15), A2 = w2.t, E2 = w2.l, T2 = N(i2, 15), O2 = T2.t, S2 = T2.l, I2 = B(A2), Z2 = I2.c, R2 = I2.n, q2 = B(O2), V2 = q2.c, j2 = q2.n, F2 = new a(19), H2 = 0; H2 < Z2.length; ++H2) ++F2[31 & Z2[H2]];
    for (var H2 = 0; H2 < V2.length; ++H2) ++F2[31 & V2[H2]];
    for (var W2 = N(F2, 7), U2 = W2.t, X2 = W2.l, $2 = 19; $2 > 4 && !U2[s[$2 - 1]]; --$2) ;
    var Y2 = d2 + 5 << 3, Q2 = L(o2, b) + L(i2, k) + c2, G2 = L(o2, A2) + L(i2, O2) + c2 + 14 + 3 * $2 + L(F2, U2) + 2 * F2[16] + 3 * F2[17] + 7 * F2[18];
    if (h2 >= 0 && Y2 <= Q2 && Y2 <= G2) return z(t2, p2, e2.subarray(h2, h2 + d2));
    if (D(t2, p2, 1 + (G2 < Q2)), p2 += 2, G2 < Q2) {
      y2 = x(A2, E2, 0), g2 = A2, v2 = x(O2, S2, 0), m2 = O2;
      var K2 = x(U2, X2, 0);
      D(t2, p2, R2 - 257), D(t2, p2 + 5, j2 - 1), D(t2, p2 + 10, $2 - 4), p2 += 14;
      for (var H2 = 0; H2 < $2; ++H2) D(t2, p2 + 3 * H2, U2[s[H2]]);
      p2 += 3 * $2;
      for (var J2 = [Z2, V2], ee2 = 0; ee2 < 2; ++ee2) for (var et2 = J2[ee2], H2 = 0; H2 < et2.length; ++H2) {
        var en2 = 31 & et2[H2];
        D(t2, p2, K2[en2]), p2 += U2[en2], en2 > 15 && (D(t2, p2, et2[H2] >> 5 & 127), p2 += et2[H2] >> 12);
      }
    } else y2 = M, g2 = b, v2 = C, m2 = k;
    for (var H2 = 0; H2 < f2; ++H2) {
      var er = r2[H2];
      if (er > 255) {
        var en2 = er >> 18 & 31;
        P(t2, p2, y2[en2 + 257]), p2 += g2[en2 + 257], en2 > 7 && (D(t2, p2, er >> 23 & 31), p2 += l[en2]);
        var eo = 31 & er;
        P(t2, p2, v2[eo]), p2 += m2[eo], eo > 3 && (P(t2, p2, er >> 5 & 8191), p2 += u[eo]);
      } else P(t2, p2, y2[er]), p2 += g2[er];
    }
    return P(t2, p2, y2[256]), p2 + g2[256];
  }, V = new i([65540, 131080, 131088, 131104, 262176, 1048704, 1048832, 2114560, 2117632]), j = new o(0), F = function(e2, t2, n2, r2, s2, c2) {
    var f2 = c2.z || e2.length, h2 = new o(r2 + f2 + 5 * (1 + Math.ceil(f2 / 7e3)) + s2), p2 = h2.subarray(r2, h2.length - s2), y2 = c2.l, v2 = 7 & (c2.r || 0);
    if (t2) {
      v2 && (p2[0] = c2.r >> 3);
      for (var m2 = V[t2 - 1], w2 = m2 >> 13, x2 = 8191 & m2, b2 = (1 << n2) - 1, k2 = c2.p || new a(32768), M2 = c2.h || new a(b2 + 1), C2 = Math.ceil(n2 / 3), A2 = 2 * C2, E2 = function(t3) {
        return (e2[t3] ^ e2[t3 + 1] << C2 ^ e2[t3 + 2] << A2) & b2;
      }, T2 = new i(25e3), I2 = new a(288), Z2 = new a(32), D2 = 0, P2 = 0, N2 = c2.i || 0, R2 = 0, B2 = c2.w || 0, L2 = 0; N2 + 2 < f2; ++N2) {
        var j2 = E2(N2), F2 = 32767 & N2, H2 = M2[j2];
        if (k2[F2] = H2, M2[j2] = F2, B2 <= N2) {
          var W2 = f2 - N2;
          if ((D2 > 7e3 || R2 > 24576) && (W2 > 423 || !y2)) {
            v2 = q(e2, p2, 0, T2, I2, Z2, P2, R2, L2, N2 - L2, v2), R2 = D2 = P2 = 0, L2 = N2;
            for (var U2 = 0; U2 < 286; ++U2) I2[U2] = 0;
            for (var U2 = 0; U2 < 30; ++U2) Z2[U2] = 0;
          }
          var X2 = 2, $2 = 0, Y2 = x2, Q2 = F2 - H2 & 32767;
          if (W2 > 2 && j2 == E2(N2 - Q2)) for (var G2 = Math.min(w2, W2) - 1, K2 = Math.min(32767, N2), J2 = Math.min(258, W2); Q2 <= K2 && --Y2 && F2 != H2; ) {
            if (e2[N2 + X2] == e2[N2 + X2 - Q2]) {
              for (var ee2 = 0; ee2 < J2 && e2[N2 + ee2] == e2[N2 + ee2 - Q2]; ++ee2) ;
              if (ee2 > X2) {
                if (X2 = ee2, $2 = Q2, ee2 > G2) break;
                for (var et2 = Math.min(Q2, ee2 - 2), en2 = 0, U2 = 0; U2 < et2; ++U2) {
                  var er = N2 - Q2 + U2 & 32767, eo = k2[er], ea = er - eo & 32767;
                  ea > en2 && (en2 = ea, H2 = er);
                }
              }
            }
            H2 = k2[F2 = H2], Q2 += F2 - H2 & 32767;
          }
          if ($2) {
            T2[R2++] = 268435456 | d[X2] << 18 | g[$2];
            var ei = 31 & d[X2], el = 31 & g[$2];
            P2 += l[ei] + u[el], ++I2[257 + ei], ++Z2[el], B2 = N2 + X2, ++D2;
          } else T2[R2++] = e2[N2], ++I2[e2[N2]];
        }
      }
      for (N2 = Math.max(N2, B2); N2 < f2; ++N2) T2[R2++] = e2[N2], ++I2[e2[N2]];
      v2 = q(e2, p2, y2, T2, I2, Z2, P2, R2, L2, N2 - L2, v2), y2 || (c2.r = 7 & v2 | p2[v2 / 8 | 0] << 3, v2 -= 7, c2.h = M2, c2.p = k2, c2.i = N2, c2.w = B2);
    } else {
      for (var N2 = c2.w || 0; N2 < f2 + y2; N2 += 65535) {
        var eu = N2 + 65535;
        eu >= f2 && (p2[v2 / 8 | 0] = y2, eu = f2), v2 = z(p2, v2 + 1, e2.subarray(N2, eu));
      }
      c2.i = f2;
    }
    return S(h2, 0, r2 + O(v2) + s2);
  }, H = (function() {
    for (var e2 = new Int32Array(256), t2 = 0; t2 < 256; ++t2) {
      for (var n2 = t2, r2 = 9; --r2; ) n2 = (1 & n2 && -306674912) ^ n2 >>> 1;
      e2[t2] = n2;
    }
    return e2;
  })(), W = function() {
    var e2 = -1;
    return { p: function(t2) {
      for (var n2 = e2, r2 = 0; r2 < t2.length; ++r2) n2 = H[255 & n2 ^ t2[r2]] ^ n2 >>> 8;
      e2 = n2;
    }, d: function() {
      return ~e2;
    } };
  }, U = function(e2, t2, n2, r2, a2) {
    if (!a2 && (a2 = { l: 1 }, t2.dictionary)) {
      var i2 = t2.dictionary.subarray(-32768), l2 = new o(i2.length + e2.length);
      l2.set(i2), l2.set(e2, i2.length), e2 = l2, a2.w = i2.length;
    }
    return F(e2, null == t2.level ? 6 : t2.level, null == t2.mem ? a2.l ? Math.ceil(1.5 * Math.max(8, Math.min(13, Math.log(e2.length)))) : 20 : 12 + t2.mem, n2, r2, a2);
  }, X = function(e2, t2) {
    var n2 = {};
    for (var r2 in e2) n2[r2] = e2[r2];
    for (var r2 in t2) n2[r2] = t2[r2];
    return n2;
  }, $ = function(e2, t2, n2) {
    for (; n2; ++t2) e2[t2] = n2, n2 >>>= 8;
  }, Y = function(e2, t2, n2, r2) {
    for (var a2 in e2) {
      var i2 = e2[a2], l2 = t2 + a2, u2 = r2;
      Array.isArray(i2) && (u2 = X(r2, i2[1]), i2 = i2[0]), ArrayBuffer.isView(i2) ? n2[l2] = [i2, u2] : (n2[l2 += "/"] = [new o(0), u2], Y(i2, l2, n2, r2));
    }
  }, Q = "undefined" != typeof TextEncoder && new TextEncoder(), G = "undefined" != typeof TextDecoder && new TextDecoder();
  try {
    G.decode(j, { stream: true });
  } catch (e2) {
  }
  function K(e2, t2) {
    if (t2) {
      for (var n2 = new o(e2.length), r2 = 0; r2 < e2.length; ++r2) n2[r2] = e2.charCodeAt(r2);
      return n2;
    }
    if (Q) return Q.encode(e2);
    for (var a2 = e2.length, i2 = new o(e2.length + (e2.length >> 1)), l2 = 0, u2 = function(e3) {
      i2[l2++] = e3;
    }, r2 = 0; r2 < a2; ++r2) {
      if (l2 + 5 > i2.length) {
        var s2 = new o(l2 + 8 + (a2 - r2 << 1));
        s2.set(i2), i2 = s2;
      }
      var c2 = e2.charCodeAt(r2);
      c2 < 128 || t2 ? u2(c2) : (c2 < 2048 ? u2(192 | c2 >> 6) : (c2 > 55295 && c2 < 57344 ? (u2(240 | (c2 = 65536 + (1047552 & c2) | 1023 & e2.charCodeAt(++r2)) >> 18), u2(128 | c2 >> 12 & 63)) : u2(224 | c2 >> 12), u2(128 | c2 >> 6 & 63)), u2(128 | 63 & c2));
    }
    return S(i2, 0, l2);
  }
  var J = function(e2) {
    var t2 = 0;
    if (e2) for (var n2 in e2) {
      var r2 = e2[n2].length;
      r2 > 65535 && Z(9), t2 += r2 + 4;
    }
    return t2;
  }, ee = function(e2, t2, n2, r2, o2, a2, i2, l2) {
    var u2 = r2.length, s2 = n2.extra, c2 = l2 && l2.length, f2 = J(s2);
    $(e2, t2, null != i2 ? 33639248 : 67324752), t2 += 4, null != i2 && (e2[t2++] = 20, e2[t2++] = n2.os), e2[t2] = 20, t2 += 2, e2[t2++] = n2.flag << 1 | (a2 < 0 && 8), e2[t2++] = o2 && 8, e2[t2++] = 255 & n2.compression, e2[t2++] = n2.compression >> 8;
    var h2 = new Date(null == n2.mtime ? Date.now() : n2.mtime), d2 = h2.getFullYear() - 1980;
    if ((d2 < 0 || d2 > 119) && Z(10), $(e2, t2, d2 << 25 | h2.getMonth() + 1 << 21 | h2.getDate() << 16 | h2.getHours() << 11 | h2.getMinutes() << 5 | h2.getSeconds() >> 1), t2 += 4, -1 != a2 && ($(e2, t2, n2.crc), $(e2, t2 + 4, a2 < 0 ? -a2 - 2 : a2), $(e2, t2 + 8, n2.size)), $(e2, t2 + 12, u2), $(e2, t2 + 14, f2), t2 += 16, null != i2 && ($(e2, t2, c2), $(e2, t2 + 6, n2.attrs), $(e2, t2 + 10, i2), t2 += 14), e2.set(r2, t2), t2 += u2, f2) for (var p2 in s2) {
      var y2 = s2[p2], g2 = y2.length;
      $(e2, t2, +p2), $(e2, t2 + 2, g2), e2.set(y2, t2 + 4), t2 += 4 + g2;
    }
    return c2 && (e2.set(l2, t2), t2 += c2), t2;
  }, et = function(e2, t2, n2, r2, o2) {
    $(e2, t2, 101010256), $(e2, t2 + 8, n2), $(e2, t2 + 10, n2), $(e2, t2 + 12, r2), $(e2, t2 + 16, o2);
  };
  function en(e2, t2) {
    t2 || (t2 = {});
    var n2 = {}, r2 = [];
    Y(e2, "", n2, t2);
    var a2 = 0, i2 = 0;
    for (var l2 in n2) {
      var u2 = n2[l2], s2 = u2[0], c2 = u2[1], f2 = 0 == c2.level ? 0 : 8, h2 = K(l2), d2 = h2.length, p2 = c2.comment, y2 = p2 && K(p2), g2 = y2 && y2.length, v2 = J(c2.extra);
      d2 > 65535 && Z(11);
      var m2 = f2 ? U(s2, c2 || {}, 0, 0) : s2, w2 = m2.length, x2 = W();
      x2.p(s2), r2.push(X(c2, { size: s2.length, crc: x2.d(), c: m2, f: h2, m: y2, u: d2 != l2.length || y2 && p2.length != g2, o: a2, compression: f2 })), a2 += 30 + d2 + v2 + w2, i2 += 76 + 2 * (d2 + v2) + (g2 || 0) + w2;
    }
    for (var b2 = new o(i2 + 22), k2 = a2, M2 = i2 - a2, C2 = 0; C2 < r2.length; ++C2) {
      var h2 = r2[C2];
      ee(b2, h2.o, h2, h2.f, h2.u, h2.c.length);
      var A2 = 30 + h2.f.length + J(h2.extra);
      b2.set(h2.c, h2.o + A2), ee(b2, a2, h2, h2.f, h2.u, h2.c.length, h2.o, h2.m), a2 += 16 + A2 + (h2.m ? h2.m.length : 0);
    }
    return et(b2, a2, r2.length, M2, k2), b2;
  }
  "function" == typeof queueMicrotask ? queueMicrotask : "function" == typeof setTimeout && setTimeout;
}, 1761: function(e, t, n) {
  "use strict";
  n.d(t, { Z: function() {
    return r;
  } });
  var r = (0, n(9205).Z)("AlignHorizontalJustifyCenter", [["rect", { width: "6", height: "14", x: "2", y: "5", rx: "2", key: "dy24zr" }], ["rect", { width: "6", height: "10", x: "16", y: "7", rx: "2", key: "13zkjt" }], ["path", { d: "M12 2v20", key: "t6zp3m" }]]);
}, 5051: function(e, t, n) {
  "use strict";
  n.d(t, { Z: function() {
    return r;
  } });
  var r = (0, n(9205).Z)("ArrowDown", [["path", { d: "M12 5v14", key: "s699le" }], ["path", { d: "m19 12-7 7-7-7", key: "1idqje" }]]);
}, 8428: function(e, t, n) {
  "use strict";
  n.d(t, { Z: function() {
    return r;
  } });
  var r = (0, n(9205).Z)("ArrowLeftRight", [["path", { d: "M8 3 4 7l4 4", key: "9rb6wj" }], ["path", { d: "M4 7h16", key: "6tx8e3" }], ["path", { d: "m16 21 4-4-4-4", key: "siv7j2" }], ["path", { d: "M20 17H4", key: "h6l3hr" }]]);
}, 9584: function(e, t, n) {
  "use strict";
  n.d(t, { Z: function() {
    return r;
  } });
  var r = (0, n(9205).Z)("ArrowRightLeft", [["path", { d: "m16 3 4 4-4 4", key: "1x1c3m" }], ["path", { d: "M20 7H4", key: "zbl0bi" }], ["path", { d: "m8 21-4-4 4-4", key: "h9nckh" }], ["path", { d: "M4 17h16", key: "g4d7ey" }]]);
}, 6858: function(e, t, n) {
  "use strict";
  n.d(t, { Z: function() {
    return r;
  } });
  var r = (0, n(9205).Z)("ArrowRight", [["path", { d: "M5 12h14", key: "1ays0h" }], ["path", { d: "m12 5 7 7-7 7", key: "xquz4c" }]]);
}, 265: function(e, t, n) {
  "use strict";
  n.d(t, { Z: function() {
    return r;
  } });
  var r = (0, n(9205).Z)("ArrowUp", [["path", { d: "m5 12 7-7 7 7", key: "hav0vg" }], ["path", { d: "M12 19V5", key: "x0mq9r" }]]);
}, 2032: function(e, t, n) {
  "use strict";
  n.d(t, { Z: function() {
    return r;
  } });
  var r = (0, n(9205).Z)("AudioWaveform", [["path", { d: "M2 13a2 2 0 0 0 2-2V7a2 2 0 0 1 4 0v13a2 2 0 0 0 4 0V4a2 2 0 0 1 4 0v13a2 2 0 0 0 4 0v-4a2 2 0 0 1 2-2", key: "57tc96" }]]);
}, 401: function(e, t, n) {
  "use strict";
  n.d(t, { Z: function() {
    return r;
  } });
  var r = (0, n(9205).Z)("Check", [["path", { d: "M20 6 9 17l-5-5", key: "1gmf2c" }]]);
}, 875: function(e, t, n) {
  "use strict";
  n.d(t, { Z: function() {
    return r;
  } });
  var r = (0, n(9205).Z)("ChevronDown", [["path", { d: "m6 9 6 6 6-6", key: "qrunsl" }]]);
}, 2451: function(e, t, n) {
  "use strict";
  n.d(t, { Z: function() {
    return r;
  } });
  var r = (0, n(9205).Z)("ChevronLeft", [["path", { d: "m15 18-6-6 6-6", key: "1wnfg3" }]]);
}, 407: function(e, t, n) {
  "use strict";
  n.d(t, { Z: function() {
    return r;
  } });
  var r = (0, n(9205).Z)("ChevronRight", [["path", { d: "m9 18 6-6-6-6", key: "mthhwq" }]]);
}, 2135: function(e, t, n) {
  "use strict";
  n.d(t, { Z: function() {
    return r;
  } });
  var r = (0, n(9205).Z)("ChevronUp", [["path", { d: "m18 15-6-6-6 6", key: "153udz" }]]);
}, 8115: function(e, t, n) {
  "use strict";
  n.d(t, { Z: function() {
    return r;
  } });
  var r = (0, n(9205).Z)("ClipboardPaste", [["path", { d: "M15 2H9a1 1 0 0 0-1 1v2c0 .6.4 1 1 1h6c.6 0 1-.4 1-1V3c0-.6-.4-1-1-1Z", key: "1pp7kr" }], ["path", { d: "M8 4H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2M16 4h2a2 2 0 0 1 2 2v2M11 14h10", key: "2ik1ml" }], ["path", { d: "m17 10 4 4-4 4", key: "vp2hj1" }]]);
}, 1341: function(e, t, n) {
  "use strict";
  n.d(t, { Z: function() {
    return r;
  } });
  var r = (0, n(9205).Z)("Cloud", [["path", { d: "M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z", key: "p7xjir" }]]);
}, 1197: function(e, t, n) {
  "use strict";
  n.d(t, { Z: function() {
    return r;
  } });
  var r = (0, n(9205).Z)("Coffee", [["path", { d: "M10 2v2", key: "7u0qdc" }], ["path", { d: "M14 2v2", key: "6buw04" }], ["path", { d: "M16 8a1 1 0 0 1 1 1v8a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V9a1 1 0 0 1 1-1h14a4 4 0 1 1 0 8h-1", key: "pwadti" }], ["path", { d: "M6 2v2", key: "colzsn" }]]);
}, 3953: function(e, t, n) {
  "use strict";
  n.d(t, { Z: function() {
    return r;
  } });
  var r = (0, n(9205).Z)("Combine", [["path", { d: "M10 18H5a3 3 0 0 1-3-3v-1", key: "ru65g8" }], ["path", { d: "M14 2a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2", key: "e30een" }], ["path", { d: "M20 2a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2", key: "2ahx8o" }], ["path", { d: "m7 21 3-3-3-3", key: "127cv2" }], ["rect", { x: "14", y: "14", width: "8", height: "8", rx: "2", key: "1b0bso" }], ["rect", { x: "2", y: "2", width: "8", height: "8", rx: "2", key: "1x09vl" }]]);
}, 1827: function(e, t, n) {
  "use strict";
  n.d(t, { Z: function() {
    return r;
  } });
  var r = (0, n(9205).Z)("CopyPlus", [["line", { x1: "15", x2: "15", y1: "12", y2: "18", key: "1p7wdc" }], ["line", { x1: "12", x2: "18", y1: "15", y2: "15", key: "1nscbv" }], ["rect", { width: "14", height: "14", x: "8", y: "8", rx: "2", ry: "2", key: "17jyea" }], ["path", { d: "M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2", key: "zix9uf" }]]);
}, 8867: function(e, t, n) {
  "use strict";
  n.d(t, { Z: function() {
    return r;
  } });
  var r = (0, n(9205).Z)("Copy", [["rect", { width: "14", height: "14", x: "8", y: "8", rx: "2", ry: "2", key: "17jyea" }], ["path", { d: "M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2", key: "zix9uf" }]]);
}, 4080: function(e, t, n) {
  "use strict";
  n.d(t, { Z: function() {
    return r;
  } });
  var r = (0, n(9205).Z)("CornerDownLeft", [["polyline", { points: "9 10 4 15 9 20", key: "r3jprv" }], ["path", { d: "M20 4v7a4 4 0 0 1-4 4H4", key: "6o5b7l" }]]);
}, 4822: function(e, t, n) {
  "use strict";
  n.d(t, { Z: function() {
    return r;
  } });
  var r = (0, n(9205).Z)("Cpu", [["rect", { width: "16", height: "16", x: "4", y: "4", rx: "2", key: "14l7u7" }], ["rect", { width: "6", height: "6", x: "9", y: "9", rx: "1", key: "5aljv4" }], ["path", { d: "M15 2v2", key: "13l42r" }], ["path", { d: "M15 20v2", key: "15mkzm" }], ["path", { d: "M2 15h2", key: "1gxd5l" }], ["path", { d: "M2 9h2", key: "1bbxkp" }], ["path", { d: "M20 15h2", key: "19e6y8" }], ["path", { d: "M20 9h2", key: "19tzq7" }], ["path", { d: "M9 2v2", key: "165o2o" }], ["path", { d: "M9 20v2", key: "i2bqo8" }]]);
}, 7567: function(e, t, n) {
  "use strict";
  n.d(t, { Z: function() {
    return r;
  } });
  var r = (0, n(9205).Z)("Drum", [["path", { d: "m2 2 8 8", key: "1v6059" }], ["path", { d: "m22 2-8 8", key: "173r8a" }], ["ellipse", { cx: "12", cy: "9", rx: "10", ry: "5", key: "liohsx" }], ["path", { d: "M7 13.4v7.9", key: "1yi6u9" }], ["path", { d: "M12 14v8", key: "1tn2tj" }], ["path", { d: "M17 13.4v7.9", key: "eqz2v3" }], ["path", { d: "M2 9v8a10 5 0 0 0 20 0V9", key: "1750ul" }]]);
}, 7782: function(e, t, n) {
  "use strict";
  n.d(t, { Z: function() {
    return r;
  } });
  var r = (0, n(9205).Z)("Ellipsis", [["circle", { cx: "12", cy: "12", r: "1", key: "41hilf" }], ["circle", { cx: "19", cy: "12", r: "1", key: "1wjl8i" }], ["circle", { cx: "5", cy: "12", r: "1", key: "1pcz8c" }]]);
}, 2613: function(e, t, n) {
  "use strict";
  n.d(t, { Z: function() {
    return r;
  } });
  var r = (0, n(9205).Z)("Eraser", [["path", { d: "m7 21-4.3-4.3c-1-1-1-2.5 0-3.4l9.6-9.6c1-1 2.5-1 3.4 0l5.6 5.6c1 1 1 2.5 0 3.4L13 21", key: "182aya" }], ["path", { d: "M22 21H7", key: "t4ddhn" }], ["path", { d: "m5 11 9 9", key: "1mo9qw" }]]);
}, 6362: function(e, t, n) {
  "use strict";
  n.d(t, { Z: function() {
    return r;
  } });
  var r = (0, n(9205).Z)("ExternalLink", [["path", { d: "M15 3h6v6", key: "1q9fwt" }], ["path", { d: "M10 14 21 3", key: "gplh6r" }], ["path", { d: "M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6", key: "a6xqqp" }]]);
}, 7769: function(e, t, n) {
  "use strict";
  n.d(t, { Z: function() {
    return r;
  } });
  var r = (0, n(9205).Z)("EyeOff", [["path", { d: "M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.747 10.747 0 0 1-1.444 2.49", key: "ct8e1f" }], ["path", { d: "M14.084 14.158a3 3 0 0 1-4.242-4.242", key: "151rxh" }], ["path", { d: "M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143", key: "13bj9a" }], ["path", { d: "m2 2 20 20", key: "1ooewy" }]]);
}, 2208: function(e, t, n) {
  "use strict";
  n.d(t, { Z: function() {
    return r;
  } });
  var r = (0, n(9205).Z)("Eye", [["path", { d: "M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0", key: "1nclc0" }], ["circle", { cx: "12", cy: "12", r: "3", key: "1v7zrd" }]]);
}, 6479: function(e, t, n) {
  "use strict";
  n.d(t, { Z: function() {
    return r;
  } });
  var r = (0, n(9205).Z)("FastForward", [["polygon", { points: "13 19 22 12 13 5 13 19", key: "587y9g" }], ["polygon", { points: "2 19 11 12 2 5 2 19", key: "3pweh0" }]]);
}, 1101: function(e, t, n) {
  "use strict";
  n.d(t, { Z: function() {
    return r;
  } });
  var r = (0, n(9205).Z)("FileAudio", [["path", { d: "M17.5 22h.5a2 2 0 0 0 2-2V7l-5-5H6a2 2 0 0 0-2 2v3", key: "rslqgf" }], ["path", { d: "M14 2v4a2 2 0 0 0 2 2h4", key: "tnqrlb" }], ["path", { d: "M2 19a2 2 0 1 1 4 0v1a2 2 0 1 1-4 0v-4a6 6 0 0 1 12 0v4a2 2 0 1 1-4 0v-1a2 2 0 1 1 4 0", key: "9f7x3i" }]]);
}, 7887: function(e, t, n) {
  "use strict";
  n.d(t, { Z: function() {
    return r;
  } });
  var r = (0, n(9205).Z)("FileMusic", [["circle", { cx: "14", cy: "16", r: "2", key: "1bzzi3" }], ["circle", { cx: "6", cy: "18", r: "2", key: "1fncim" }], ["path", { d: "M4 12.4V4a2 2 0 0 1 2-2h8.5L20 7.5V20a2 2 0 0 1-2 2h-7.5", key: "skc018" }], ["path", { d: "M8 18v-7.7L16 9v7", key: "1oie6o" }]]);
}, 2598: function(e, t, n) {
  "use strict";
  n.d(t, { Z: function() {
    return r;
  } });
  var r = (0, n(9205).Z)("FilePlus2", [["path", { d: "M4 22h14a2 2 0 0 0 2-2V7l-5-5H6a2 2 0 0 0-2 2v4", key: "1pf5j1" }], ["path", { d: "M14 2v4a2 2 0 0 0 2 2h4", key: "tnqrlb" }], ["path", { d: "M3 15h6", key: "4e2qda" }], ["path", { d: "M6 12v6", key: "1u72j0" }]]);
}, 9836: function(e, t, n) {
  "use strict";
  n.d(t, { Z: function() {
    return r;
  } });
  var r = (0, n(9205).Z)("FolderArchive", [["circle", { cx: "15", cy: "19", r: "2", key: "u2pros" }], ["path", { d: "M20.9 19.8A2 2 0 0 0 22 18V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2h5.1", key: "1jj40k" }], ["path", { d: "M15 11v-1", key: "cntcp" }], ["path", { d: "M15 17v-2", key: "1279jj" }]]);
}, 9548: function(e, t, n) {
  "use strict";
  n.d(t, { Z: function() {
    return r;
  } });
  var r = (0, n(9205).Z)("FolderInput", [["path", { d: "M2 9V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H20a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-1", key: "fm4g5t" }], ["path", { d: "M2 13h10", key: "pgb2dq" }], ["path", { d: "m9 16 3-3-3-3", key: "6m91ic" }]]);
}, 6475: function(e, t, n) {
  "use strict";
  n.d(t, { Z: function() {
    return r;
  } });
  var r = (0, n(9205).Z)("FolderOpen", [["path", { d: "m6 14 1.5-2.9A2 2 0 0 1 9.24 10H20a2 2 0 0 1 1.94 2.5l-1.54 6a2 2 0 0 1-1.95 1.5H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H18a2 2 0 0 1 2 2v2", key: "usdka0" }]]);
}, 9465: function(e, t, n) {
  "use strict";
  n.d(t, { Z: function() {
    return r;
  } });
  var r = (0, n(9205).Z)("FolderPlus", [["path", { d: "M12 10v6", key: "1bos4e" }], ["path", { d: "M9 13h6", key: "1uhe8q" }], ["path", { d: "M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z", key: "1kt360" }]]);
}, 4924: function(e, t, n) {
  "use strict";
  n.d(t, { Z: function() {
    return r;
  } });
  var r = (0, n(9205).Z)("Folder", [["path", { d: "M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z", key: "1kt360" }]]);
}, 476: function(e, t, n) {
  "use strict";
  n.d(t, { Z: function() {
    return r;
  } });
  var r = (0, n(9205).Z)("Gauge", [["path", { d: "m12 14 4-4", key: "9kzdfg" }], ["path", { d: "M3.34 19a10 10 0 1 1 17.32 0", key: "19p75a" }]]);
}, 1905: function(e, t, n) {
  "use strict";
  n.d(t, { Z: function() {
    return r;
  } });
  var r = (0, n(9205).Z)("GripVertical", [["circle", { cx: "9", cy: "12", r: "1", key: "1vctgf" }], ["circle", { cx: "9", cy: "5", r: "1", key: "hp0tcf" }], ["circle", { cx: "9", cy: "19", r: "1", key: "fkjjf6" }], ["circle", { cx: "15", cy: "12", r: "1", key: "1tmaij" }], ["circle", { cx: "15", cy: "5", r: "1", key: "19l28e" }], ["circle", { cx: "15", cy: "19", r: "1", key: "f4zoj3" }]]);
}, 9582: function(e, t, n) {
  "use strict";
  n.d(t, { Z: function() {
    return r;
  } });
  var r = (0, n(9205).Z)("Guitar", [["path", { d: "m11.9 12.1 4.514-4.514", key: "109xqo" }], ["path", { d: "M20.1 2.3a1 1 0 0 0-1.4 0l-1.114 1.114A2 2 0 0 0 17 4.828v1.344a2 2 0 0 1-.586 1.414A2 2 0 0 1 17.828 7h1.344a2 2 0 0 0 1.414-.586L21.7 5.3a1 1 0 0 0 0-1.4z", key: "txyc8t" }], ["path", { d: "m6 16 2 2", key: "16qmzd" }], ["path", { d: "M8.2 9.9C8.7 8.8 9.8 8 11 8c2.8 0 5 2.2 5 5 0 1.2-.8 2.3-1.9 2.8l-.9.4A2 2 0 0 0 12 18a4 4 0 0 1-4 4c-3.3 0-6-2.7-6-6a4 4 0 0 1 4-4 2 2 0 0 0 1.8-1.2z", key: "1u8q3z" }], ["circle", { cx: "11.5", cy: "12.5", r: ".5", fill: "currentColor", key: "16onso" }]]);
}, 512: function(e, t, n) {
  "use strict";
  n.d(t, { Z: function() {
    return r;
  } });
  var r = (0, n(9205).Z)("Hand", [["path", { d: "M18 11V6a2 2 0 0 0-2-2a2 2 0 0 0-2 2", key: "1fvzgz" }], ["path", { d: "M14 10V4a2 2 0 0 0-2-2a2 2 0 0 0-2 2v2", key: "1kc0my" }], ["path", { d: "M10 10.5V6a2 2 0 0 0-2-2a2 2 0 0 0-2 2v8", key: "10h0bg" }], ["path", { d: "M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15", key: "1s1gnw" }]]);
}, 1217: function(e, t, n) {
  "use strict";
  n.d(t, { Z: function() {
    return r;
  } });
  var r = (0, n(9205).Z)("Hash", [["line", { x1: "4", x2: "20", y1: "9", y2: "9", key: "4lhtct" }], ["line", { x1: "4", x2: "20", y1: "15", y2: "15", key: "vyu0kd" }], ["line", { x1: "10", x2: "8", y1: "3", y2: "21", key: "1ggp8o" }], ["line", { x1: "16", x2: "14", y1: "3", y2: "21", key: "weycgp" }]]);
}, 5471: function(e, t, n) {
  "use strict";
  n.d(t, { Z: function() {
    return r;
  } });
  var r = (0, n(9205).Z)("Headphones", [["path", { d: "M3 14h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a9 9 0 0 1 18 0v7a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3", key: "1xhozi" }]]);
}, 3245: function(e, t, n) {
  "use strict";
  n.d(t, { Z: function() {
    return r;
  } });
  var r = (0, n(9205).Z)("Info", [["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }], ["path", { d: "M12 16v-4", key: "1dtifu" }], ["path", { d: "M12 8h.01", key: "e9boi3" }]]);
}, 8124: function(e, t, n) {
  "use strict";
  n.d(t, { Z: function() {
    return r;
  } });
  var r = (0, n(9205).Z)("Layers", [["path", { d: "m12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83Z", key: "8b97xw" }], ["path", { d: "m22 17.65-9.17 4.16a2 2 0 0 1-1.66 0L2 17.65", key: "dd6zsq" }], ["path", { d: "m22 12.65-9.17 4.16a2 2 0 0 1-1.66 0L2 12.65", key: "ep9fru" }]]);
}, 6949: function(e, t, n) {
  "use strict";
  n.d(t, { Z: function() {
    return r;
  } });
  var r = (0, n(9205).Z)("Library", [["path", { d: "m16 6 4 14", key: "ji33uf" }], ["path", { d: "M12 6v14", key: "1n7gus" }], ["path", { d: "M8 8v12", key: "1gg7y9" }], ["path", { d: "M4 4v16", key: "6qkkli" }]]);
}, 4528: function(e, t, n) {
  "use strict";
  n.d(t, { Z: function() {
    return r;
  } });
  var r = (0, n(9205).Z)("ListMusic", [["path", { d: "M21 15V6", key: "h1cx4g" }], ["path", { d: "M18.5 18a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z", key: "8saifv" }], ["path", { d: "M12 12H3", key: "18klou" }], ["path", { d: "M16 6H3", key: "1wxfjs" }], ["path", { d: "M12 18H3", key: "11ftsu" }]]);
}, 7692: function(e, t, n) {
  "use strict";
  n.d(t, { Z: function() {
    return r;
  } });
  var r = (0, n(9205).Z)("LogOut", [["path", { d: "M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4", key: "1uf3rs" }], ["polyline", { points: "16 17 21 12 16 7", key: "1gabdz" }], ["line", { x1: "21", x2: "9", y1: "12", y2: "12", key: "1uyos4" }]]);
}, 7416: function(e, t, n) {
  "use strict";
  n.d(t, { Z: function() {
    return r;
  } });
  var r = (0, n(9205).Z)("Maximize2", [["polyline", { points: "15 3 21 3 21 9", key: "mznyad" }], ["polyline", { points: "9 21 3 21 3 15", key: "1avn1i" }], ["line", { x1: "21", x2: "14", y1: "3", y2: "10", key: "ota7mn" }], ["line", { x1: "3", x2: "10", y1: "21", y2: "14", key: "1atl0r" }]]);
}, 6439: function(e, t, n) {
  "use strict";
  n.d(t, { Z: function() {
    return r;
  } });
  var r = (0, n(9205).Z)("Megaphone", [["path", { d: "m3 11 18-5v12L3 14v-3z", key: "n962bs" }], ["path", { d: "M11.6 16.8a3 3 0 1 1-5.8-1.6", key: "1yl0tm" }]]);
}, 8293: function(e, t, n) {
  "use strict";
  n.d(t, { Z: function() {
    return r;
  } });
  var r = (0, n(9205).Z)("Menu", [["line", { x1: "4", x2: "20", y1: "12", y2: "12", key: "1e0a9i" }], ["line", { x1: "4", x2: "20", y1: "6", y2: "6", key: "1owob3" }], ["line", { x1: "4", x2: "20", y1: "18", y2: "18", key: "yk5zj1" }]]);
}, 3417: function(e, t, n) {
  "use strict";
  n.d(t, { Z: function() {
    return r;
  } });
  var r = (0, n(9205).Z)("MessageSquare", [["path", { d: "M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z", key: "1lielz" }]]);
}, 2988: function(e, t, n) {
  "use strict";
  n.d(t, { Z: function() {
    return r;
  } });
  var r = (0, n(9205).Z)("MicVocal", [["path", { d: "m11 7.601-5.994 8.19a1 1 0 0 0 .1 1.298l.817.818a1 1 0 0 0 1.314.087L15.09 12", key: "80a601" }], ["path", { d: "M16.5 21.174C15.5 20.5 14.372 20 13 20c-2.058 0-3.928 2.356-6 2-2.072-.356-2.775-3.369-1.5-4.5", key: "j0ngtp" }], ["circle", { cx: "16", cy: "7", r: "5", key: "d08jfb" }]]);
}, 8662: function(e, t, n) {
  "use strict";
  n.d(t, { Z: function() {
    return r;
  } });
  var r = (0, n(9205).Z)("Mic", [["path", { d: "M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z", key: "131961" }], ["path", { d: "M19 10v2a7 7 0 0 1-14 0v-2", key: "1vc78b" }], ["line", { x1: "12", x2: "12", y1: "19", y2: "22", key: "x3vr5v" }]]);
}, 4440: function(e, t, n) {
  "use strict";
  n.d(t, { Z: function() {
    return r;
  } });
  var r = (0, n(9205).Z)("Minimize2", [["polyline", { points: "4 14 10 14 10 20", key: "11kfnr" }], ["polyline", { points: "20 10 14 10 14 4", key: "rlmsce" }], ["line", { x1: "14", x2: "21", y1: "10", y2: "3", key: "o5lafz" }], ["line", { x1: "3", x2: "10", y1: "21", y2: "14", key: "1atl0r" }]]);
}, 1047: function(e, t, n) {
  "use strict";
  n.d(t, { Z: function() {
    return r;
  } });
  var r = (0, n(9205).Z)("Minus", [["path", { d: "M5 12h14", key: "1ays0h" }]]);
}, 6443: function(e, t, n) {
  "use strict";
  n.d(t, { Z: function() {
    return r;
  } });
  var r = (0, n(9205).Z)("MousePointer2", [["path", { d: "M4.037 4.688a.495.495 0 0 1 .651-.651l16 6.5a.5.5 0 0 1-.063.947l-6.124 1.58a2 2 0 0 0-1.438 1.435l-1.579 6.126a.5.5 0 0 1-.947.063z", key: "edeuup" }]]);
}, 5626: function(e, t, n) {
  "use strict";
  n.d(t, { Z: function() {
    return r;
  } });
  var r = (0, n(9205).Z)("Music2", [["circle", { cx: "8", cy: "18", r: "4", key: "1fc0mg" }], ["path", { d: "M12 18V2l7 4", key: "g04rme" }]]);
}, 2106: function(e, t, n) {
  "use strict";
  n.d(t, { Z: function() {
    return r;
  } });
  var r = (0, n(9205).Z)("Music", [["path", { d: "M9 18V5l12-2v13", key: "1jmyc2" }], ["circle", { cx: "6", cy: "18", r: "3", key: "fqmcym" }], ["circle", { cx: "18", cy: "16", r: "3", key: "1hluhg" }]]);
}, 4581: function(e, t, n) {
  "use strict";
  n.d(t, { Z: function() {
    return r;
  } });
  var r = (0, n(9205).Z)("PanelRight", [["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2", key: "afitv7" }], ["path", { d: "M15 3v18", key: "14nvp0" }]]);
}, 9227: function(e, t, n) {
  "use strict";
  n.d(t, { Z: function() {
    return r;
  } });
  var r = (0, n(9205).Z)("Pause", [["rect", { x: "14", y: "4", width: "4", height: "16", rx: "1", key: "zuxfzm" }], ["rect", { x: "6", y: "4", width: "4", height: "16", rx: "1", key: "1okwgv" }]]);
}, 5675: function(e, t, n) {
  "use strict";
  n.d(t, { Z: function() {
    return r;
  } });
  var r = (0, n(9205).Z)("Pencil", [["path", { d: "M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z", key: "1a8usu" }], ["path", { d: "m15 5 4 4", key: "1mk7zo" }]]);
}, 6672: function(e, t, n) {
  "use strict";
  n.d(t, { Z: function() {
    return r;
  } });
  var r = (0, n(9205).Z)("Piano", [["path", { d: "M18.5 8c-1.4 0-2.6-.8-3.2-2A6.87 6.87 0 0 0 2 9v11a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-8.5C22 9.6 20.4 8 18.5 8", key: "lag0yf" }], ["path", { d: "M2 14h20", key: "myj16y" }], ["path", { d: "M6 14v4", key: "9ng0ue" }], ["path", { d: "M10 14v4", key: "1v8uk5" }], ["path", { d: "M14 14v4", key: "1tqops" }], ["path", { d: "M18 14v4", key: "18uqwm" }]]);
}, 3276: function(e, t, n) {
  "use strict";
  n.d(t, { Z: function() {
    return r;
  } });
  var r = (0, n(9205).Z)("Play", [["polygon", { points: "6 3 20 12 6 21 6 3", key: "1oa8hb" }]]);
}, 9397: function(e, t, n) {
  "use strict";
  n.d(t, { Z: function() {
    return r;
  } });
  var r = (0, n(9205).Z)("Plus", [["path", { d: "M5 12h14", key: "1ays0h" }], ["path", { d: "M12 5v14", key: "s699le" }]]);
}, 9688: function(e, t, n) {
  "use strict";
  n.d(t, { Z: function() {
    return r;
  } });
  var r = (0, n(9205).Z)("Power", [["path", { d: "M12 2v10", key: "mnfbl" }], ["path", { d: "M18.4 6.6a9 9 0 1 1-12.77.04", key: "obofu9" }]]);
}, 5287: function(e, t, n) {
  "use strict";
  n.d(t, { Z: function() {
    return r;
  } });
  var r = (0, n(9205).Z)("Radio", [["path", { d: "M4.9 19.1C1 15.2 1 8.8 4.9 4.9", key: "1vaf9d" }], ["path", { d: "M7.8 16.2c-2.3-2.3-2.3-6.1 0-8.5", key: "u1ii0m" }], ["circle", { cx: "12", cy: "12", r: "2", key: "1c9p78" }], ["path", { d: "M16.2 7.8c2.3 2.3 2.3 6.1 0 8.5", key: "1j5fej" }], ["path", { d: "M19.1 4.9C23 8.8 23 15.1 19.1 19", key: "10b0cb" }]]);
}, 8477: function(e, t, n) {
  "use strict";
  n.d(t, { Z: function() {
    return r;
  } });
  var r = (0, n(9205).Z)("Redo2", [["path", { d: "m15 14 5-5-5-5", key: "12vg1m" }], ["path", { d: "M20 9H9.5A5.5 5.5 0 0 0 4 14.5A5.5 5.5 0 0 0 9.5 20H13", key: "6uklza" }]]);
}, 1637: function(e, t, n) {
  "use strict";
  n.d(t, { Z: function() {
    return r;
  } });
  var r = (0, n(9205).Z)("Repeat", [["path", { d: "m17 2 4 4-4 4", key: "nntrym" }], ["path", { d: "M3 11v-1a4 4 0 0 1 4-4h14", key: "84bu3i" }], ["path", { d: "m7 22-4-4 4-4", key: "1wqhfi" }], ["path", { d: "M21 13v1a4 4 0 0 1-4 4H3", key: "1rx37r" }]]);
}, 9076: function(e, t, n) {
  "use strict";
  n.d(t, { Z: function() {
    return r;
  } });
  var r = (0, n(9205).Z)("RotateCcw", [["path", { d: "M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8", key: "1357e3" }], ["path", { d: "M3 3v5h5", key: "1xhq8a" }]]);
}, 5720: function(e, t, n) {
  "use strict";
  n.d(t, { Z: function() {
    return r;
  } });
  var r = (0, n(9205).Z)("SaveAll", [["path", { d: "M10 2v3a1 1 0 0 0 1 1h5", key: "1xspal" }], ["path", { d: "M18 18v-6a1 1 0 0 0-1-1h-6a1 1 0 0 0-1 1v6", key: "1ra60u" }], ["path", { d: "M18 22H4a2 2 0 0 1-2-2V6", key: "pblm9e" }], ["path", { d: "M8 18a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9.172a2 2 0 0 1 1.414.586l2.828 2.828A2 2 0 0 1 22 6.828V16a2 2 0 0 1-2.01 2z", key: "1yve0x" }]]);
}, 3229: function(e, t, n) {
  "use strict";
  n.d(t, { Z: function() {
    return r;
  } });
  var r = (0, n(9205).Z)("Save", [["path", { d: "M15.2 3a2 2 0 0 1 1.4.6l3.8 3.8a2 2 0 0 1 .6 1.4V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z", key: "1c8476" }], ["path", { d: "M17 21v-7a1 1 0 0 0-1-1H8a1 1 0 0 0-1 1v7", key: "1ydtos" }], ["path", { d: "M7 3v4a1 1 0 0 0 1 1h7", key: "t51u73" }]]);
}, 8714: function(e, t, n) {
  "use strict";
  n.d(t, { Z: function() {
    return r;
  } });
  var r = (0, n(9205).Z)("Scan", [["path", { d: "M3 7V5a2 2 0 0 1 2-2h2", key: "aa7l1z" }], ["path", { d: "M17 3h2a2 2 0 0 1 2 2v2", key: "4qcy5o" }], ["path", { d: "M21 17v2a2 2 0 0 1-2 2h-2", key: "6vwrx8" }], ["path", { d: "M7 21H5a2 2 0 0 1-2-2v-2", key: "ioqczr" }]]);
}, 292: function(e, t, n) {
  "use strict";
  n.d(t, { Z: function() {
    return r;
  } });
  var r = (0, n(9205).Z)("Scissors", [["circle", { cx: "6", cy: "6", r: "3", key: "1lh9wr" }], ["path", { d: "M8.12 8.12 12 12", key: "1alkpv" }], ["path", { d: "M20 4 8.12 15.88", key: "xgtan2" }], ["circle", { cx: "6", cy: "18", r: "3", key: "fqmcym" }], ["path", { d: "M14.8 14.8 20 20", key: "ptml3r" }]]);
}, 3247: function(e, t, n) {
  "use strict";
  n.d(t, { Z: function() {
    return r;
  } });
  var r = (0, n(9205).Z)("Search", [["circle", { cx: "11", cy: "11", r: "8", key: "4ej97u" }], ["path", { d: "m21 21-4.3-4.3", key: "1qie3q" }]]);
}, 8728: function(e, t, n) {
  "use strict";
  n.d(t, { Z: function() {
    return r;
  } });
  var r = (0, n(9205).Z)("Settings", [["path", { d: "M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z", key: "1qme2f" }], ["circle", { cx: "12", cy: "12", r: "3", key: "1v7zrd" }]]);
}, 5274: function(e, t, n) {
  "use strict";
  n.d(t, { Z: function() {
    return r;
  } });
  var r = (0, n(9205).Z)("SkipBack", [["polygon", { points: "19 20 9 12 19 4 19 20", key: "o2sva" }], ["line", { x1: "5", x2: "5", y1: "19", y2: "5", key: "1ocqjk" }]]);
}, 1548: function(e, t, n) {
  "use strict";
  n.d(t, { Z: function() {
    return r;
  } });
  var r = (0, n(9205).Z)("SkipForward", [["polygon", { points: "5 4 15 12 5 20 5 4", key: "16p6eg" }], ["line", { x1: "19", x2: "19", y1: "5", y2: "19", key: "futhcm" }]]);
}, 5363: function(e, t, n) {
  "use strict";
  n.d(t, { Z: function() {
    return r;
  } });
  var r = (0, n(9205).Z)("SlidersHorizontal", [["line", { x1: "21", x2: "14", y1: "4", y2: "4", key: "obuewd" }], ["line", { x1: "10", x2: "3", y1: "4", y2: "4", key: "1q6298" }], ["line", { x1: "21", x2: "12", y1: "12", y2: "12", key: "1iu8h1" }], ["line", { x1: "8", x2: "3", y1: "12", y2: "12", key: "ntss68" }], ["line", { x1: "21", x2: "16", y1: "20", y2: "20", key: "14d8ph" }], ["line", { x1: "12", x2: "3", y1: "20", y2: "20", key: "m0wm8r" }], ["line", { x1: "14", x2: "14", y1: "2", y2: "6", key: "14e1ph" }], ["line", { x1: "8", x2: "8", y1: "10", y2: "14", key: "1i6ji0" }], ["line", { x1: "16", x2: "16", y1: "18", y2: "22", key: "1lctlv" }]]);
}, 3065: function(e, t, n) {
  "use strict";
  n.d(t, { Z: function() {
    return r;
  } });
  var r = (0, n(9205).Z)("SquareDashedMousePointer", [["path", { d: "M12.034 12.681a.498.498 0 0 1 .647-.647l9 3.5a.5.5 0 0 1-.033.943l-3.444 1.068a1 1 0 0 0-.66.66l-1.067 3.443a.5.5 0 0 1-.943.033z", key: "xwnzip" }], ["path", { d: "M5 3a2 2 0 0 0-2 2", key: "y57alp" }], ["path", { d: "M19 3a2 2 0 0 1 2 2", key: "18rm91" }], ["path", { d: "M5 21a2 2 0 0 1-2-2", key: "sbafld" }], ["path", { d: "M9 3h1", key: "1yesri" }], ["path", { d: "M9 21h2", key: "1qve2z" }], ["path", { d: "M14 3h1", key: "1ec4yj" }], ["path", { d: "M3 9v1", key: "1r0deq" }], ["path", { d: "M21 9v2", key: "p14lih" }], ["path", { d: "M3 14v1", key: "vnatye" }]]);
}, 1094: function(e, t, n) {
  "use strict";
  n.d(t, { Z: function() {
    return r;
  } });
  var r = (0, n(9205).Z)("Square", [["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2", key: "afitv7" }]]);
}, 3994: function(e, t, n) {
  "use strict";
  n.d(t, { Z: function() {
    return r;
  } });
  var r = (0, n(9205).Z)("Theater", [["path", { d: "M2 10s3-3 3-8", key: "3xiif0" }], ["path", { d: "M22 10s-3-3-3-8", key: "ioaa5q" }], ["path", { d: "M10 2c0 4.4-3.6 8-8 8", key: "16fkpi" }], ["path", { d: "M14 2c0 4.4 3.6 8 8 8", key: "b9eulq" }], ["path", { d: "M2 10s2 2 2 5", key: "1au1lb" }], ["path", { d: "M22 10s-2 2-2 5", key: "qi2y5e" }], ["path", { d: "M8 15h8", key: "45n4r" }], ["path", { d: "M2 22v-1a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v1", key: "1vsc2m" }], ["path", { d: "M14 22v-1a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v1", key: "hrha4u" }]]);
}, 5954: function(e, t, n) {
  "use strict";
  n.d(t, { Z: function() {
    return r;
  } });
  var r = (0, n(9205).Z)("Timer", [["line", { x1: "10", x2: "14", y1: "2", y2: "2", key: "14vaq8" }], ["line", { x1: "12", x2: "15", y1: "14", y2: "11", key: "17fdiu" }], ["circle", { cx: "12", cy: "14", r: "8", key: "1e1u0o" }]]);
}, 8930: function(e, t, n) {
  "use strict";
  n.d(t, { Z: function() {
    return r;
  } });
  var r = (0, n(9205).Z)("Trash2", [["path", { d: "M3 6h18", key: "d0wm0j" }], ["path", { d: "M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6", key: "4alrt4" }], ["path", { d: "M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2", key: "v07s0e" }], ["line", { x1: "10", x2: "10", y1: "11", y2: "17", key: "1uufr5" }], ["line", { x1: "14", x2: "14", y1: "11", y2: "17", key: "xtxkd" }]]);
}, 6865: function(e, t, n) {
  "use strict";
  n.d(t, { Z: function() {
    return r;
  } });
  var r = (0, n(9205).Z)("TriangleAlert", [["path", { d: "m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3", key: "wmoenq" }], ["path", { d: "M12 9v4", key: "juzpu7" }], ["path", { d: "M12 17h.01", key: "p32p05" }]]);
}, 4064: function(e, t, n) {
  "use strict";
  n.d(t, { Z: function() {
    return r;
  } });
  var r = (0, n(9205).Z)("Undo2", [["path", { d: "M9 14 4 9l5-5", key: "102s5s" }], ["path", { d: "M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5a5.5 5.5 0 0 1-5.5 5.5H11", key: "f3b9sd" }]]);
}, 7689: function(e, t, n) {
  "use strict";
  n.d(t, { Z: function() {
    return r;
  } });
  var r = (0, n(9205).Z)("Upload", [["path", { d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4", key: "ih7n3h" }], ["polyline", { points: "17 8 12 3 7 8", key: "t8dd8p" }], ["line", { x1: "12", x2: "12", y1: "3", y2: "15", key: "widbto" }]]);
}, 2369: function(e, t, n) {
  "use strict";
  n.d(t, { Z: function() {
    return r;
  } });
  var r = (0, n(9205).Z)("User", [["path", { d: "M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2", key: "975kel" }], ["circle", { cx: "12", cy: "7", r: "4", key: "17ys0d" }]]);
}, 5805: function(e, t, n) {
  "use strict";
  n.d(t, { Z: function() {
    return r;
  } });
  var r = (0, n(9205).Z)("Users", [["path", { d: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2", key: "1yyitq" }], ["circle", { cx: "9", cy: "7", r: "4", key: "nufk8" }], ["path", { d: "M22 21v-2a4 4 0 0 0-3-3.87", key: "kshegd" }], ["path", { d: "M16 3.13a4 4 0 0 1 0 7.75", key: "1da9ce" }]]);
}, 5737: function(e, t, n) {
  "use strict";
  n.d(t, { Z: function() {
    return r;
  } });
  var r = (0, n(9205).Z)("Volume1", [["path", { d: "M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z", key: "uqj9uw" }], ["path", { d: "M16 9a5 5 0 0 1 0 6", key: "1q6k2b" }]]);
}, 1706: function(e, t, n) {
  "use strict";
  n.d(t, { Z: function() {
    return r;
  } });
  var r = (0, n(9205).Z)("Volume2", [["path", { d: "M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z", key: "uqj9uw" }], ["path", { d: "M16 9a5 5 0 0 1 0 6", key: "1q6k2b" }], ["path", { d: "M19.364 18.364a9 9 0 0 0 0-12.728", key: "ijwkga" }]]);
}, 8623: function(e, t, n) {
  "use strict";
  n.d(t, { Z: function() {
    return r;
  } });
  var r = (0, n(9205).Z)("VolumeX", [["path", { d: "M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z", key: "uqj9uw" }], ["line", { x1: "22", x2: "16", y1: "9", y2: "15", key: "1ewh16" }], ["line", { x1: "16", x2: "22", y1: "9", y2: "15", key: "5ykzw1" }]]);
}, 2883: function(e, t, n) {
  "use strict";
  n.d(t, { Z: function() {
    return r;
  } });
  var r = (0, n(9205).Z)("WandSparkles", [["path", { d: "m21.64 3.64-1.28-1.28a1.21 1.21 0 0 0-1.72 0L2.36 18.64a1.21 1.21 0 0 0 0 1.72l1.28 1.28a1.2 1.2 0 0 0 1.72 0L21.64 5.36a1.2 1.2 0 0 0 0-1.72", key: "ul74o6" }], ["path", { d: "m14 7 3 3", key: "1r5n42" }], ["path", { d: "M5 6v4", key: "ilb8ba" }], ["path", { d: "M19 14v4", key: "blhpug" }], ["path", { d: "M10 2v2", key: "7u0qdc" }], ["path", { d: "M7 8H3", key: "zfb6yr" }], ["path", { d: "M21 16h-4", key: "1cnmox" }], ["path", { d: "M11 3H9", key: "1obp7u" }]]);
}, 2926: function(e, t, n) {
  "use strict";
  n.d(t, { Z: function() {
    return r;
  } });
  var r = (0, n(9205).Z)("Wifi", [["path", { d: "M12 20h.01", key: "zekei9" }], ["path", { d: "M2 8.82a15 15 0 0 1 20 0", key: "dnpr2z" }], ["path", { d: "M5 12.859a10 10 0 0 1 14 0", key: "1x1e6c" }], ["path", { d: "M8.5 16.429a5 5 0 0 1 7 0", key: "1bycff" }]]);
}, 9525: function(e, t, n) {
  "use strict";
  n.d(t, { Z: function() {
    return r;
  } });
  var r = (0, n(9205).Z)("Wrench", [["path", { d: "M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z", key: "cbrjhi" }]]);
}, 1239: function(e, t, n) {
  "use strict";
  n.d(t, { Z: function() {
    return r;
  } });
  var r = (0, n(9205).Z)("Zap", [["path", { d: "M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z", key: "1xq2db" }]]);
}, 3391: function(e, t, n) {
  "use strict";
  n.d(t, { Z: function() {
    return r;
  } });
  var r = (0, n(9205).Z)("ZoomIn", [["circle", { cx: "11", cy: "11", r: "8", key: "4ej97u" }], ["line", { x1: "21", x2: "16.65", y1: "21", y2: "16.65", key: "13gj7c" }], ["line", { x1: "11", x2: "11", y1: "8", y2: "14", key: "1vmskp" }], ["line", { x1: "8", x2: "14", y1: "11", y2: "11", key: "durymu" }]]);
}, 5802: function(e, t, n) {
  "use strict";
  n.d(t, { Z: function() {
    return r;
  } });
  var r = (0, n(9205).Z)("ZoomOut", [["circle", { cx: "11", cy: "11", r: "8", key: "4ej97u" }], ["line", { x1: "21", x2: "16.65", y1: "21", y2: "16.65", key: "13gj7c" }], ["line", { x1: "8", x2: "14", y1: "11", y2: "11", key: "durymu" }]]);
}, 8049: function(e, t, n) {
  "use strict";
  var r = n(4397);
  function o() {
  }
  function a() {
  }
  a.resetWarningCache = o, e.exports = function() {
    function e2(e3, t3, n3, o2, a2, i) {
      if (i !== r) {
        var l = Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
        throw l.name = "Invariant Violation", l;
      }
    }
    function t2() {
      return e2;
    }
    e2.isRequired = e2;
    var n2 = { array: e2, bigint: e2, bool: e2, func: e2, number: e2, object: e2, string: e2, symbol: e2, any: e2, arrayOf: t2, element: e2, elementType: e2, instanceOf: t2, node: e2, objectOf: t2, oneOf: t2, oneOfType: t2, shape: t2, exact: t2, checkPropTypes: a, resetWarningCache: o };
    return n2.PropTypes = n2, n2;
  };
}, 718: function(e, t, n) {
  e.exports = n(8049)();
}, 4397: function(e) {
  "use strict";
  e.exports = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED";
}, 5689: function(e, t, n) {
  "use strict";
  let r, o, a, i, l, u, s, c, f, h, d, p, y, g, v, m, w, x, b, k, M, C, A, E, T, O, S, I, Z, D, P, N, R, B, L, z, q, V, j, F, H, W, U, X, $, Y, Q, G, K, J, ee, et, en, er, eo, ea, ei, el, eu, es, ec, ef, eh, ed, ep, ey, eg, ev, em, ew, ex, eb, ek, eM, eC, eA, eE, e_, eT, eO, eS, eI, eZ, eD, eP, eN, eR, eB, eL, ez, eq, eV, ej, eF, eH, eW;
  n.d(t, { a: function() {
    return oc;
  } });
  var eU, eX, e$, eY, eQ, eG, eK, eJ, e1, e0 = n(340);
  let e2 = (r = /* @__PURE__ */ new WeakMap(), a = (e10) => {
    if (r.has(e10)) return r.get(e10);
    let t10 = /* @__PURE__ */ new Map();
    return r.set(e10, t10), t10;
  }, o = /* @__PURE__ */ new WeakMap(), i = (e10) => __spreadProps(__spreadValues({}, e10), { connect: ({ call: e11 }) => () => __async(null, null, function* () {
    let { port1: t10, port2: n10 } = new MessageChannel(), r10 = yield e11("connect", { port: t10 }, [t10]);
    return o.set(n10, r10), n10;
  }), disconnect: ({ call: e11 }) => (t10) => __async(null, null, function* () {
    let n10 = o.get(t10);
    if (void 0 === n10) throw Error("The given port is not connected.");
    yield e11("disconnect", { portId: n10 });
  }), isSupported: ({ call: e11 }) => () => e11("isSupported") }), l = e0.generateUniqueNumber, u = (e10) => "function" == typeof e10.start, (e10) => {
    let t10 = i(e10);
    return (e11) => {
      let n10 = a(e11);
      e11.addEventListener("message", ({ data: e12 }) => {
        let { id: t11 } = e12;
        if (null !== t11 && n10.has(t11)) {
          let { reject: r11, resolve: o3 } = n10.get(t11);
          n10.delete(t11), void 0 === e12.error ? o3(e12.result) : r11(Error(e12.error.message));
        }
      }), u(e11) && e11.start();
      let r10 = (t11, r11 = null, o3 = []) => new Promise((a2, i3) => {
        let u2 = l(n10);
        n10.set(u2, { reject: i3, resolve: a2 }), null === r11 ? e11.postMessage({ id: u2, method: t11 }, o3) : e11.postMessage({ id: u2, method: t11, params: r11 }, o3);
      }), o2 = (t11, n11, r11 = []) => {
        e11.postMessage({ id: null, method: t11, params: n11 }, r11);
      }, i2 = {};
      for (let [e12, n11] of Object.entries(t10)) i2 = __spreadProps(__spreadValues({}, i2), { [e12]: n11({ call: r10, notify: o2 }) });
      return __spreadValues({}, i2);
    };
  });
  var e4 = n(1507);
  let e5 = /* @__PURE__ */ new WeakSet(), e3 = /* @__PURE__ */ new WeakMap(), e6 = /* @__PURE__ */ new WeakMap(), e8 = /* @__PURE__ */ new WeakMap(), e7 = /* @__PURE__ */ new WeakMap(), e9 = /* @__PURE__ */ new WeakMap(), te = /* @__PURE__ */ new WeakMap(), tt = /* @__PURE__ */ new WeakMap(), tn = /* @__PURE__ */ new WeakMap(), tr = /* @__PURE__ */ new WeakMap(), to = { construct: () => to }, ta = (e10) => {
    try {
      new new Proxy(e10, to)();
    } catch (e11) {
      return false;
    }
    return true;
  }, ti = /^import(?:(?:[\s]+[\w]+|(?:[\s]+[\w]+[\s]*,)?[\s]*\{[\s]*[\w]+(?:[\s]+as[\s]+[\w]+)?(?:[\s]*,[\s]*[\w]+(?:[\s]+as[\s]+[\w]+)?)*[\s]*}|(?:[\s]+[\w]+[\s]*,)?[\s]*\*[\s]+as[\s]+[\w]+)[\s]+from)?(?:[\s]*)("([^"\\]|\\.)+"|'([^'\\]|\\.)+')(?:[\s]*);?/, tl = (e10, t10) => {
    let n10 = [], r10 = e10.replace(/^[\s]+/, ""), o2 = r10.match(ti);
    for (; null !== o2; ) {
      let e11 = o2[1].slice(1, -1), a2 = o2[0].replace(/([\s]+)?;?$/, "").replace(e11, new URL(e11, t10).toString());
      n10.push(a2), o2 = (r10 = r10.slice(o2[0].length).replace(/^[\s]+/, "")).match(ti);
    }
    return [n10.join(";"), r10];
  }, tu = (e10) => {
    if (void 0 !== e10 && !Array.isArray(e10)) throw TypeError("The parameterDescriptors property of given value for processorCtor is not an array.");
  }, ts = (e10) => {
    if (!ta(e10)) throw TypeError("The given value for processorCtor should be a constructor.");
    if (null === e10.prototype || "object" != typeof e10.prototype) throw TypeError("The given value for processorCtor should have a prototype.");
  }, tc = (e10, t10) => {
    let n10 = e10.get(t10);
    if (void 0 === n10) throw Error("A value with the given key could not be found.");
    return n10;
  }, tf = (e10, t10) => {
    let n10 = Array.from(e10).filter(t10);
    if (n10.length > 1) throw Error("More than one element was found.");
    if (0 === n10.length) throw Error("No element was found.");
    let [r10] = n10;
    return e10.delete(r10), r10;
  }, th = (e10, t10, n10, r10) => {
    let o2 = tc(e10, t10), a2 = tf(o2, (e11) => e11[0] === n10 && e11[1] === r10);
    return 0 === o2.size && e10.delete(t10), a2;
  }, td = (e10) => tc(te, e10), tp = (e10) => {
    if (e5.has(e10)) throw Error("The AudioNode is already stored.");
    e5.add(e10), td(e10).forEach((e11) => e11(true));
  }, ty = (e10) => "port" in e10, tg = (e10) => {
    if (!e5.has(e10)) throw Error("The AudioNode is not stored.");
    e5.delete(e10), td(e10).forEach((e11) => e11(false));
  }, tv = (e10, t10) => {
    !ty(e10) && t10.every((e11) => 0 === e11.size) && tg(e10);
  }, tm = { channelCount: 2, channelCountMode: "max", channelInterpretation: "speakers", fftSize: 2048, maxDecibels: -30, minDecibels: -100, smoothingTimeConstant: 0.8 }, tw = (e10, t10) => e10.context === t10, tx = (e10) => {
    try {
      e10.copyToChannel(new Float32Array(1), 0, -1);
    } catch (e11) {
      return false;
    }
    return true;
  }, tb = () => new DOMException("", "IndexSizeError"), tk = (e10) => {
    let t10;
    e10.getChannelData = (t10 = e10.getChannelData, (n10) => {
      try {
        return t10.call(e10, n10);
      } catch (e11) {
        if (12 === e11.code) throw tb();
        throw e11;
      }
    });
  }, tM = { numberOfChannels: 1 }, tC = (e10) => e5.has(e10), tA = { buffer: null, channelCount: 2, channelCountMode: "max", channelInterpretation: "speakers", loop: false, loopEnd: 0, loopStart: 0, playbackRate: 1 }, tE = (e10) => "playbackRate" in e10, t_ = (e10) => "frequency" in e10 && "gain" in e10, tT = (e10) => "offset" in e10, tO = (e10) => !("frequency" in e10) && "gain" in e10, tS = (e10) => "detune" in e10 && "frequency" in e10 && !("gain" in e10), tI = (e10) => "pan" in e10, tZ = (e10) => tc(e3, e10), tD = (e10) => tc(e8, e10), tP = (e10, t10) => {
    let { activeInputs: n10 } = tZ(e10);
    for (let r10 of (n10.forEach((n11) => n11.forEach(([n12]) => {
      t10.includes(e10) || tP(n12, [...t10, e10]);
    })), tE(e10) ? [e10.playbackRate] : ty(e10) ? Array.from(e10.parameters.values()) : t_(e10) ? [e10.Q, e10.detune, e10.frequency, e10.gain] : tT(e10) ? [e10.offset] : tO(e10) ? [e10.gain] : tS(e10) ? [e10.detune, e10.frequency] : tI(e10) ? [e10.pan] : [])) {
      let e11 = tD(r10);
      void 0 !== e11 && e11.activeInputs.forEach(([e12]) => tP(e12, t10));
    }
    tC(e10) && tg(e10);
  }, tN = (e10) => {
    tP(e10.destination, []);
  }, tR = (e10) => "context" in e10, tB = (e10) => tR(e10[0]), tL = (e10, t10, n10, r10) => {
    for (let t11 of e10) if (n10(t11)) {
      if (r10) return false;
      throw Error("The set contains at least one similar element.");
    }
    return e10.add(t10), true;
  }, tz = (e10, t10, [n10, r10], o2) => {
    tL(e10, [t10, n10, r10], (e11) => e11[0] === t10 && e11[1] === n10, o2);
  }, tq = (e10, [t10, n10, r10], o2) => {
    let a2 = e10.get(t10);
    void 0 === a2 ? e10.set(t10, /* @__PURE__ */ new Set([[n10, r10]])) : tL(a2, [n10, r10], (e11) => e11[0] === n10, o2);
  }, tV = (e10) => "inputs" in e10, tj = (e10, t10, n10, r10) => {
    if (tV(t10)) {
      let o2 = t10.inputs[r10];
      return e10.connect(o2, n10, 0), [o2, n10, 0];
    }
    return e10.connect(t10, n10, r10), [t10, n10, r10];
  }, tF = (e10, t10, n10) => {
    for (let r10 of e10) if (r10[0] === t10 && r10[1] === n10) return e10.delete(r10), r10;
    return null;
  }, tH = (e10, t10, n10) => tf(e10, (e11) => e11[0] === t10 && e11[1] === n10), tW = (e10, t10) => {
    if (!td(e10).delete(t10)) throw Error("Missing the expected event listener.");
  }, tU = (e10, t10, n10) => {
    let r10 = tc(e10, t10), o2 = tf(r10, (e11) => e11[0] === n10);
    return 0 === r10.size && e10.delete(t10), o2;
  }, tX = (e10, t10, n10, r10) => {
    tV(t10) ? e10.disconnect(t10.inputs[r10], n10, 0) : e10.disconnect(t10, n10, r10);
  }, t$ = (e10) => tc(e6, e10), tY = (e10) => tc(e7, e10), tQ = (e10) => tt.has(e10), tG = (e10) => !e5.has(e10), tK = (e10, t10) => new Promise((n10) => {
    if (null !== t10) n10(true);
    else {
      let t11 = e10.createScriptProcessor(256, 1, 1), r10 = e10.createGain(), o2 = e10.createBuffer(1, 2, 44100), a2 = o2.getChannelData(0);
      a2[0] = 1, a2[1] = 1;
      let i2 = e10.createBufferSource();
      i2.buffer = o2, i2.loop = true, i2.connect(t11).connect(e10.destination), i2.connect(r10), i2.disconnect(r10), t11.onaudioprocess = (r11) => {
        let o3 = r11.inputBuffer.getChannelData(0);
        Array.prototype.some.call(o3, (e11) => 1 === e11) ? n10(true) : n10(false), i2.stop(), t11.onaudioprocess = null, i2.disconnect(t11), t11.disconnect(e10.destination);
      }, i2.start();
    }
  }), tJ = (e10, t10) => {
    let n10 = /* @__PURE__ */ new Map();
    for (let t11 of e10) for (let e11 of t11) {
      let t12 = n10.get(e11);
      n10.set(e11, void 0 === t12 ? 1 : t12 + 1);
    }
    n10.forEach((e11, n11) => t10(n11, e11));
  }, t1 = (e10) => "context" in e10, t0 = (e10) => {
    let t10, n10;
    let r10 = /* @__PURE__ */ new Map();
    e10.connect = (t10 = e10.connect.bind(e10), (e11, n11 = 0, o2 = 0) => {
      let a2 = t1(e11) ? t10(e11, n11, o2) : t10(e11, n11), i2 = r10.get(e11);
      return void 0 === i2 ? r10.set(e11, [{ input: o2, output: n11 }]) : i2.every((e12) => e12.input !== o2 || e12.output !== n11) && i2.push({ input: o2, output: n11 }), a2;
    }), e10.disconnect = (n10 = e10.disconnect, (t11, o2, a2) => {
      if (n10.apply(e10), void 0 === t11) r10.clear();
      else if ("number" == typeof t11) for (let [e11, n11] of r10) {
        let o3 = n11.filter((e12) => e12.output !== t11);
        0 === o3.length ? r10.delete(e11) : r10.set(e11, o3);
      }
      else if (r10.has(t11)) {
        if (void 0 === o2) r10.delete(t11);
        else {
          let e11 = r10.get(t11);
          if (void 0 !== e11) {
            let n11 = e11.filter((e12) => e12.output !== o2 && (e12.input !== a2 || void 0 === a2));
            0 === n11.length ? r10.delete(t11) : r10.set(t11, n11);
          }
        }
      }
      for (let [t12, n11] of r10) n11.forEach((n12) => {
        t1(t12) ? e10.connect(t12, n12.output, n12.input) : e10.connect(t12, n12.output);
      });
    });
  }, t2 = (e10, t10, n10, r10) => {
    let { activeInputs: o2, passiveInputs: a2 } = tD(t10), { outputs: i2 } = tZ(e10), l2 = td(e10), u2 = (i3) => {
      let l3 = t$(e10), u3 = tY(t10);
      if (i3) {
        let t11 = tU(a2, e10, n10);
        tz(o2, e10, t11, false), r10 || tQ(e10) || l3.connect(u3, n10);
      } else tq(a2, tH(o2, e10, n10), false), r10 || tQ(e10) || l3.disconnect(u3, n10);
    };
    return !!tL(i2, [t10, n10], (e11) => e11[0] === t10 && e11[1] === n10, true) && (l2.add(u2), tC(e10) ? tz(o2, e10, [n10, u2], true) : tq(a2, [e10, n10, u2], true), true);
  }, t4 = (e10, t10, n10, r10) => {
    let { activeInputs: o2, passiveInputs: a2 } = tZ(t10), i2 = tF(o2[r10], e10, n10);
    return null === i2 ? [th(a2, e10, n10, r10)[2], false] : [i2[2], true];
  }, t5 = (e10, t10, n10) => {
    let { activeInputs: r10, passiveInputs: o2 } = tD(t10), a2 = tF(r10, e10, n10);
    return null === a2 ? [tU(o2, e10, n10)[1], false] : [a2[2], true];
  }, t3 = (e10, t10, n10, r10, o2) => {
    let [a2, i2] = t4(e10, n10, r10, o2);
    if (null === a2 || (tW(e10, a2), !i2 || t10 || tQ(e10) || tX(t$(e10), t$(n10), r10, o2)), tC(n10)) {
      let { activeInputs: e11 } = tZ(n10);
      tv(n10, e11);
    }
  }, t6 = (e10, t10, n10, r10) => {
    let [o2, a2] = t5(e10, n10, r10);
    null === o2 || (tW(e10, o2), !a2 || t10 || tQ(e10) || t$(e10).disconnect(tY(n10), r10));
  }, t8 = (e10, t10) => {
    let n10 = tZ(e10), r10 = [];
    for (let o2 of n10.outputs) tB(o2) ? t3(e10, t10, ...o2) : t6(e10, t10, ...o2), r10.push(o2[0]);
    return n10.outputs.clear(), r10;
  }, t7 = (e10, t10, n10) => {
    let r10 = tZ(e10), o2 = [];
    for (let a2 of r10.outputs) a2[1] === n10 && (tB(a2) ? t3(e10, t10, ...a2) : t6(e10, t10, ...a2), o2.push(a2[0]), r10.outputs.delete(a2));
    return o2;
  }, t9 = (e10, t10, n10, r10, o2) => {
    let a2 = tZ(e10);
    return Array.from(a2.outputs).filter((e11) => e11[0] === n10 && (void 0 === r10 || e11[1] === r10) && (void 0 === o2 || e11[2] === o2)).map((n11) => (tB(n11) ? t3(e10, t10, ...n11) : t6(e10, t10, ...n11), a2.outputs.delete(n11), n11[0]));
  };
  class ne {
    constructor(e10) {
      this._map = new Map(e10);
    }
    get size() {
      return this._map.size;
    }
    entries() {
      return this._map.entries();
    }
    forEach(e10, t10 = null) {
      return this._map.forEach((n10, r10) => e10.call(t10, n10, r10, this));
    }
    get(e10) {
      return this._map.get(e10);
    }
    has(e10) {
      return this._map.has(e10);
    }
    keys() {
      return this._map.keys();
    }
    values() {
      return this._map.values();
    }
  }
  function nt(e10, t10, n10, r10, o2) {
    if ("function" == typeof e10.copyFromChannel) 0 === t10[n10].byteLength && (t10[n10] = new Float32Array(128)), e10.copyFromChannel(t10[n10], r10, o2);
    else {
      let a2 = e10.getChannelData(r10);
      if (0 === t10[n10].byteLength) t10[n10] = a2.slice(o2, o2 + 128);
      else {
        let e11 = new Float32Array(a2.buffer, o2 * Float32Array.BYTES_PER_ELEMENT, 128);
        t10[n10].set(e11);
      }
    }
  }
  let nn = (e10, t10, n10, r10, o2) => {
    "function" == typeof e10.copyToChannel ? 0 !== t10[n10].byteLength && e10.copyToChannel(t10[n10], r10, o2) : 0 !== t10[n10].byteLength && e10.getChannelData(r10).set(t10[n10], o2);
  }, nr = (e10, t10) => {
    let n10 = [];
    for (let r10 = 0; r10 < e10; r10 += 1) {
      let e11 = [], o2 = "number" == typeof t10 ? t10 : t10[r10];
      for (let t11 = 0; t11 < o2; t11 += 1) e11.push(new Float32Array(128));
      n10.push(e11);
    }
    return n10;
  }, no = (e10, t10) => {
    let n10 = tc(tr, e10);
    return tc(n10, t$(t10));
  }, na = (e10, t10, n10, r10, o2, a2, i2) => __async(null, null, function* () {
    let l2 = null === t10 ? 128 * Math.ceil(e10.context.length / 128) : t10.length, u2 = r10.channelCount * r10.numberOfInputs, s2 = o2.reduce((e11, t11) => e11 + t11, 0), c2 = 0 === s2 ? null : n10.createBuffer(s2, l2, n10.sampleRate);
    if (void 0 === a2) throw Error("Missing the processor constructor.");
    let f2 = tZ(e10), h2 = yield no(n10, e10), d2 = nr(r10.numberOfInputs, r10.channelCount), p2 = nr(r10.numberOfOutputs, o2), y2 = Array.from(e10.parameters.keys()).reduce((e11, t11) => __spreadProps(__spreadValues({}, e11), { [t11]: new Float32Array(128) }), {});
    for (let s3 = 0; s3 < l2; s3 += 128) {
      if (r10.numberOfInputs > 0 && null !== t10) for (let e11 = 0; e11 < r10.numberOfInputs; e11 += 1) for (let n11 = 0; n11 < r10.channelCount; n11 += 1) nt(t10, d2[e11], n11, n11, s3);
      void 0 !== a2.parameterDescriptors && null !== t10 && a2.parameterDescriptors.forEach(({ name: e11 }, n11) => {
        nt(t10, y2, e11, u2 + n11, s3);
      });
      for (let e11 = 0; e11 < r10.numberOfInputs; e11 += 1) for (let t11 = 0; t11 < o2[e11]; t11 += 1) 0 === p2[e11][t11].byteLength && (p2[e11][t11] = new Float32Array(128));
      try {
        let e11 = d2.map((e12, t12) => 0 === f2.activeInputs[t12].size ? [] : e12), t11 = i2(s3 / n10.sampleRate, n10.sampleRate, () => h2.process(e11, p2, y2));
        if (null !== c2) for (let e12 = 0, t12 = 0; e12 < r10.numberOfOutputs; e12 += 1) {
          for (let n11 = 0; n11 < o2[e12]; n11 += 1) nn(c2, p2[e12], n11, t12 + n11, s3);
          t12 += o2[e12];
        }
        if (!t11) break;
      } catch (t11) {
        e10.dispatchEvent(new ErrorEvent("processorerror", { colno: t11.colno, filename: t11.filename, lineno: t11.lineno, message: t11.message }));
        break;
      }
    }
    return c2;
  }), ni = { Q: 1, channelCount: 2, channelCountMode: "max", channelInterpretation: "speakers", detune: 0, frequency: 350, gain: 0, type: "lowpass" }, nl = { channelCount: 1, channelCountMode: "explicit", channelInterpretation: "speakers", numberOfInputs: 6 }, nu = { channelCount: 6, channelCountMode: "explicit", channelInterpretation: "discrete", numberOfOutputs: 6 }, ns = { channelCount: 2, channelCountMode: "max", channelInterpretation: "speakers", offset: 1 }, nc = { buffer: null, channelCount: 2, channelCountMode: "clamped-max", channelInterpretation: "speakers", disableNormalization: false }, nf = (e10) => {
    let { port1: t10, port2: n10 } = new MessageChannel();
    return new Promise((r10) => {
      let o2 = () => {
        n10.onmessage = null, t10.close(), n10.close(), r10();
      };
      n10.onmessage = () => o2();
      try {
        t10.postMessage(e10, [e10]);
      } catch (e11) {
      } finally {
        o2();
      }
    });
  }, nh = { channelCount: 2, channelCountMode: "max", channelInterpretation: "speakers", delayTime: 0, maxDelayTime: 1 }, nd = (e10) => "delayTime" in e10, np = (e10, t10, n10) => {
    let r10 = t10[n10];
    if (void 0 === r10) throw e10();
    return r10;
  }, ny = { attack: 3e-3, channelCount: 2, channelCountMode: "clamped-max", channelInterpretation: "speakers", knee: 30, ratio: 12, release: 0.25, threshold: -24 }, ng = { channelCount: 2, channelCountMode: "max", channelInterpretation: "speakers", gain: 1 }, nv = () => new DOMException("", "InvalidStateError"), nm = () => new DOMException("", "InvalidAccessError"), nw = (e10) => {
    let t10;
    e10.getFrequencyResponse = (t10 = e10.getFrequencyResponse, (n10, r10, o2) => {
      if (n10.length !== r10.length || r10.length !== o2.length) throw nm();
      return t10.call(e10, n10, r10, o2);
    });
  }, nx = { channelCount: 2, channelCountMode: "max", channelInterpretation: "speakers" }, nb = (e10, t10, n10, r10, o2, a2, i2, l2, u2, s2, c2) => {
    let f2 = s2.length, h2 = l2;
    for (let l3 = 0; l3 < f2; l3 += 1) {
      let f3 = n10[0] * s2[l3];
      for (let t11 = 1; t11 < o2; t11 += 1) {
        let r11 = h2 - t11 & u2 - 1;
        f3 += n10[t11] * a2[r11], f3 -= e10[t11] * i2[r11];
      }
      for (let e11 = o2; e11 < r10; e11 += 1) f3 += n10[e11] * a2[h2 - e11 & u2 - 1];
      for (let n11 = o2; n11 < t10; n11 += 1) f3 -= e10[n11] * i2[h2 - n11 & u2 - 1];
      a2[h2] = s2[l3], i2[h2] = f3, h2 = h2 + 1 & u2 - 1, c2[l3] = f3;
    }
    return h2;
  }, nk = (e10, t10, n10, r10) => {
    let o2 = n10 instanceof Float64Array ? n10 : new Float64Array(n10), a2 = r10 instanceof Float64Array ? r10 : new Float64Array(r10), i2 = o2.length, l2 = a2.length, u2 = Math.min(i2, l2);
    if (1 !== o2[0]) {
      for (let e11 = 0; e11 < i2; e11 += 1) a2[e11] /= o2[0];
      for (let e11 = 1; e11 < l2; e11 += 1) o2[e11] /= o2[0];
    }
    let s2 = new Float32Array(32), c2 = new Float32Array(32), f2 = t10.createBuffer(e10.numberOfChannels, e10.length, e10.sampleRate), h2 = e10.numberOfChannels;
    for (let t11 = 0; t11 < h2; t11 += 1) {
      let n11 = e10.getChannelData(t11), r11 = f2.getChannelData(t11);
      s2.fill(0), c2.fill(0), nb(o2, i2, a2, l2, u2, s2, c2, 0, 32, n11, r11);
    }
    return f2;
  }, nM = { channelCount: 2, channelCountMode: "explicit", channelInterpretation: "speakers" }, nC = (e10) => {
    let t10 = new Uint32Array([1179011410, 40, 1163280727, 544501094, 16, 131073, 44100, 176400, 1048580, 1635017060, 4, 0]);
    try {
      let n10 = e10.decodeAudioData(t10.buffer, () => {
      });
      if (void 0 === n10) return false;
      return n10.catch(() => {
      }), true;
    } catch (e11) {
    }
    return false;
  }, nA = (e10, t10, n10) => {
    let r10 = t10[n10];
    void 0 !== r10 && r10 !== e10[n10] && (e10[n10] = r10);
  }, nE = (e10, t10) => {
    nA(e10, t10, "channelCount"), nA(e10, t10, "channelCountMode"), nA(e10, t10, "channelInterpretation");
  }, n_ = (e10) => "function" == typeof e10.getFloatTimeDomainData, nT = (e10) => {
    e10.getFloatTimeDomainData = (t10) => {
      let n10 = new Uint8Array(t10.length);
      e10.getByteTimeDomainData(n10);
      let r10 = Math.max(n10.length, e10.fftSize);
      for (let e11 = 0; e11 < r10; e11 += 1) t10[e11] = (n10[e11] - 128) * 78125e-7;
      return t10;
    };
  }, nO = (e10, t10, n10) => {
    let r10 = t10[n10];
    void 0 !== r10 && r10 !== e10[n10].value && (e10[n10].value = r10);
  }, nS = (e10) => {
    var t10;
    let n10;
    e10.start = (t10 = e10.start, n10 = false, (r10 = 0, o2 = 0, a2) => {
      if (n10) throw nv();
      t10.call(e10, r10, o2, a2), n10 = true;
    });
  }, nI = (e10) => {
    let t10;
    e10.start = (t10 = e10.start, (n10 = 0, r10 = 0, o2) => {
      if ("number" == typeof o2 && o2 < 0 || r10 < 0 || n10 < 0) throw RangeError("The parameters can't be negative.");
      t10.call(e10, n10, r10, o2);
    });
  }, nZ = (e10) => {
    let t10;
    e10.stop = (t10 = e10.stop, (n10 = 0) => {
      if (n10 < 0) throw RangeError("The parameter can't be negative.");
      t10.call(e10, n10);
    });
  }, nD = (e10, t10) => null === e10 ? 512 : Math.max(512, Math.min(16384, Math.pow(2, Math.round(Math.log2(e10 * t10))))), nP = (e10) => new Promise((t10, n10) => {
    let { port1: r10, port2: o2 } = new MessageChannel();
    r10.onmessage = ({ data: e11 }) => {
      r10.close(), o2.close(), t10(e11);
    }, r10.onmessageerror = ({ data: e11 }) => {
      r10.close(), o2.close(), n10(e11);
    }, o2.postMessage(e10);
  }), nN = (e10, t10) => __async(null, null, function* () {
    return new e10(yield nP(t10));
  }), nR = (e10, t10, n10, r10) => {
    let o2 = tr.get(e10);
    void 0 === o2 && (o2 = /* @__PURE__ */ new WeakMap(), tr.set(e10, o2));
    let a2 = nN(n10, r10);
    return o2.set(t10, a2), a2;
  }, nB = (e10, t10) => {
    let n10 = e10.createBiquadFilter();
    return nE(n10, t10), nO(n10, t10, "Q"), nO(n10, t10, "detune"), nO(n10, t10, "frequency"), nO(n10, t10, "gain"), nA(n10, t10, "type"), n10;
  }, nL = (e10) => {
    let t10 = e10.numberOfOutputs;
    Object.defineProperty(e10, "channelCount", { get: () => t10, set: (e11) => {
      if (e11 !== t10) throw nv();
    } }), Object.defineProperty(e10, "channelCountMode", { get: () => "explicit", set: (e11) => {
      if ("explicit" !== e11) throw nv();
    } }), Object.defineProperty(e10, "channelInterpretation", { get: () => "discrete", set: (e11) => {
      if ("discrete" !== e11) throw nv();
    } });
  }, nz = (e10, t10) => {
    let n10 = e10.createChannelSplitter(t10.numberOfOutputs);
    return nE(n10, t10), nL(n10), n10;
  }, nq = (e10, t10) => (e10.connect = t10.connect.bind(t10), e10.disconnect = t10.disconnect.bind(t10), e10), nV = (e10, t10) => {
    let n10 = e10.createDelay(t10.maxDelayTime);
    return nE(n10, t10), nO(n10, t10, "delayTime"), n10;
  }, nj = (e10, t10) => {
    let n10 = e10.createGain();
    return nE(n10, t10), nO(n10, t10, "gain"), n10;
  };
  function nF(e10, t10) {
    let n10 = [0, 0];
    for (let o2 = e10.length - 1; o2 >= 0; o2 -= 1) {
      var r10;
      n10 = [(r10 = n10)[0] * t10[0] - r10[1] * t10[1], r10[0] * t10[1] + r10[1] * t10[0]], n10[0] += e10[o2];
    }
    return n10;
  }
  let nH = (e10, t10, n10, r10) => e10.createScriptProcessor(t10, n10, r10), nW = () => new DOMException("", "NotSupportedError"), nU = { numberOfChannels: 1 }, nX = { channelCount: 2, channelCountMode: "max", channelInterpretation: "speakers", detune: 0, frequency: 440, periodicWave: void 0, type: "sine" }, n$ = { channelCount: 2, channelCountMode: "clamped-max", channelInterpretation: "speakers", coneInnerAngle: 360, coneOuterAngle: 360, coneOuterGain: 0, distanceModel: "inverse", maxDistance: 1e4, orientationX: 1, orientationY: 0, orientationZ: 0, panningModel: "equalpower", positionX: 0, positionY: 0, positionZ: 0, refDistance: 1, rolloffFactor: 1 }, nY = { disableNormalization: false }, nQ = { channelCount: 2, channelCountMode: "explicit", channelInterpretation: "speakers", pan: 0 }, nG = { channelCount: 2, channelCountMode: "max", channelInterpretation: "speakers", curve: null, oversample: "none" }, nK = (e10, t10, n10) => void 0 === e10.copyFromChannel ? e10.getChannelData(n10)[0] : (e10.copyFromChannel(t10, n10), t10[0]), nJ = (e10) => {
    if (null === e10) return false;
    let t10 = e10.length;
    return t10 % 2 != 0 ? 0 !== e10[Math.floor(t10 / 2)] : e10[t10 / 2 - 1] + e10[t10 / 2] !== 0;
  }, n1 = (e10, t10, n10, r10) => {
    let o2 = e10;
    for (; !o2.hasOwnProperty(t10); ) o2 = Object.getPrototypeOf(o2);
    let { get: a2, set: i2 } = Object.getOwnPropertyDescriptor(o2, t10);
    Object.defineProperty(e10, t10, { get: n10(a2), set: r10(i2) });
  }, n0 = (e10, t10, n10) => {
    try {
      e10.setValueAtTime(t10, n10);
    } catch (r10) {
      if (9 !== r10.code) throw r10;
      n0(e10, t10, n10 + 1e-7);
    }
  }, n2 = (e10) => {
    let t10 = e10.createOscillator();
    try {
      t10.start(-1);
    } catch (e11) {
      return e11 instanceof RangeError;
    }
    return false;
  }, n4 = (e10) => {
    let t10 = e10.createBuffer(1, 1, 44100), n10 = e10.createBufferSource();
    n10.buffer = t10, n10.start(), n10.stop();
    try {
      return n10.stop(), true;
    } catch (e11) {
      return false;
    }
  }, n5 = (e10) => {
    let t10 = e10.createOscillator();
    try {
      t10.stop(-1);
    } catch (e11) {
      return e11 instanceof RangeError;
    }
    return false;
  }, n3 = (e10, t10) => {
    var n10;
    let r10, o2;
    let a2 = t10.createGain();
    e10.connect(a2);
    let i2 = (r10 = e10.disconnect, () => {
      r10.call(e10, a2), e10.removeEventListener("ended", i2);
    });
    e10.addEventListener("ended", i2), nq(e10, a2), e10.stop = (n10 = e10.stop, o2 = false, (t11 = 0) => {
      if (o2) try {
        n10.call(e10, t11);
      } catch (e11) {
        a2.gain.setValueAtTime(0, t11);
      }
      else n10.call(e10, t11), o2 = true;
    });
  }, n6 = (e10, t10) => (n10) => {
    let r10 = { value: e10 };
    return (Object.defineProperties(n10, { currentTarget: r10, target: r10 }), "function" == typeof t10) ? t10.call(e10, n10) : t10.handleEvent.call(e10, n10);
  }, n8 = /* @__PURE__ */ new WeakMap(), n7 = (s = /* @__PURE__ */ new Map(), c = /* @__PURE__ */ new WeakMap(), (e10, t10) => {
    let n10 = c.get(e10);
    if (void 0 !== n10) return n10;
    let r10 = s.get(e10);
    if (void 0 !== r10) return r10;
    try {
      let n11 = t10();
      if (n11 instanceof Promise) return s.set(e10, n11), n11.catch(() => false).then((t11) => (s.delete(e10), c.set(e10, t11), t11));
      return c.set(e10, n11), n11;
    } catch (e11) {
      return c.set(e10, false), false;
    }
  }), n9 = "undefined" == typeof window ? null : window, re = (e10, t10) => {
    let n10 = e10.createAnalyser();
    if (nE(n10, t10), !(t10.maxDecibels > t10.minDecibels)) throw tb();
    return nA(n10, t10, "fftSize"), nA(n10, t10, "maxDecibels"), nA(n10, t10, "minDecibels"), nA(n10, t10, "smoothingTimeConstant"), n7(n_, () => n_(n10)) || nT(n10), n10;
  }, rt = (e10) => {
    let t10 = tZ(e10);
    if (null === t10.renderer) throw Error("Missing the renderer of the given AudioNode in the audio graph.");
    return t10.renderer;
  }, rn = (e10, t10, n10) => __async(null, null, function* () {
    let r10 = tZ(e10);
    yield Promise.all(r10.activeInputs.map((r11, o2) => Array.from(r11).map((_0) => __async(null, [_0], function* ([r12, a2]) {
      let i2 = rt(r12), l2 = yield i2.render(r12, t10), u2 = e10.context.destination;
      tQ(r12) || e10 === u2 && tQ(e10) || l2.connect(n10, a2, o2);
    }))).reduce((e11, t11) => [...e11, ...t11], []));
  }), rr = (e10) => {
    let t10 = e9.get(e10);
    if (void 0 === t10) throw nv();
    return t10;
  }, ro = null === n9 ? null : n9.hasOwnProperty("OfflineAudioContext") ? n9.OfflineAudioContext : n9.hasOwnProperty("webkitOfflineAudioContext") ? n9.webkitOfflineAudioContext : null, ra = (e10) => null !== ro && e10 instanceof ro, ri = /* @__PURE__ */ new WeakMap(), rl = class {
    constructor(e10) {
      this._nativeEventTarget = e10, this._listeners = /* @__PURE__ */ new WeakMap();
    }
    addEventListener(e10, t10, n10) {
      if (null !== t10) {
        let r10 = this._listeners.get(t10);
        void 0 === r10 && (r10 = n6(this, t10), "function" == typeof t10 && this._listeners.set(t10, r10)), this._nativeEventTarget.addEventListener(e10, r10, n10);
      }
    }
    dispatchEvent(e10) {
      return this._nativeEventTarget.dispatchEvent(e10);
    }
    removeEventListener(e10, t10, n10) {
      let r10 = null === t10 ? void 0 : this._listeners.get(t10);
      this._nativeEventTarget.removeEventListener(e10, void 0 === r10 ? null : r10, n10);
    }
  }, ru = null === n9 ? null : n9.hasOwnProperty("AudioContext") ? n9.AudioContext : n9.hasOwnProperty("webkitAudioContext") ? n9.webkitAudioContext : null, rs = (e10) => null !== ru && e10 instanceof ru, rc = (e10) => null !== n9 && "function" == typeof n9.AudioNode && e10 instanceof n9.AudioNode, rf = (e10) => null !== n9 && "function" == typeof n9.AudioParam && e10 instanceof n9.AudioParam, rh = null === n9 ? null : n9.hasOwnProperty("AudioWorkletNode") ? n9.AudioWorkletNode : null, rd = (f = (e10, t10, n10) => {
    let r10 = [];
    for (let e11 = 0; e11 < n10.numberOfInputs; e11 += 1) r10.push(/* @__PURE__ */ new Set());
    e3.set(e10, { activeInputs: r10, outputs: /* @__PURE__ */ new Set(), passiveInputs: /* @__PURE__ */ new WeakMap(), renderer: t10 });
  }, h = /* @__PURE__ */ ((e10, t10, n10, r10, o2, a2, i2, l2, u2, s2, c2, f2, h2) => {
    let d2 = /* @__PURE__ */ new WeakMap();
    return (p2, y2, g2, v2, m2) => {
      let { activeInputs: w2, passiveInputs: x2 } = a2(y2), { outputs: b2 } = a2(p2), k2 = l2(p2), M2 = (a3) => {
        let l3 = u2(y2), s3 = u2(p2);
        if (a3) {
          let t11 = th(x2, p2, g2, v2);
          e10(w2, p2, t11, false), m2 || f2(p2) || n10(s3, l3, g2, v2), h2(y2) && tp(y2);
        } else {
          let e11 = r10(w2, p2, g2, v2);
          t10(x2, v2, e11, false), m2 || f2(p2) || o2(s3, l3, g2, v2);
          let n11 = i2(y2);
          if (0 === n11) c2(y2) && tv(y2, w2);
          else {
            let e12 = d2.get(y2);
            void 0 !== e12 && clearTimeout(e12), d2.set(y2, setTimeout(() => {
              c2(y2) && tv(y2, w2);
            }, 1e3 * n11));
          }
        }
      };
      return !!s2(b2, [y2, g2, v2], (e11) => e11[0] === y2 && e11[1] === g2 && e11[2] === v2, true) && (k2.add(M2), c2(p2) ? e10(w2, p2, [g2, v2, M2], true) : t10(x2, v2, [p2, g2, M2], true), true);
    };
  })((e10, t10, [n10, r10, o2], a2) => {
    tL(e10[r10], [t10, n10, o2], (e11) => e11[0] === t10 && e11[1] === n10, a2);
  }, (e10, t10, [n10, r10, o2], a2) => {
    let i2 = e10.get(n10);
    void 0 === i2 ? e10.set(n10, /* @__PURE__ */ new Set([[r10, t10, o2]])) : tL(i2, [r10, t10, o2], (e11) => e11[0] === r10 && e11[1] === t10, a2);
  }, tj, (e10, t10, n10, r10) => tf(e10[r10], (e11) => e11[0] === t10 && e11[1] === n10), tX, tZ, (e10) => {
    var t10;
    return null !== (t10 = n8.get(e10)) && void 0 !== t10 ? t10 : 0;
  }, td, t$, tL, tC, tQ, tG), d = (e10) => (t10, n10) => {
    let r10 = tt.get(t10);
    if (void 0 === r10) {
      if (!e10 && tC(t10)) {
        let e11 = t$(t10), { outputs: n11 } = tZ(t10);
        for (let t11 of n11) if (tB(t11)) tX(e11, t$(t11[0]), t11[1], t11[2]);
        else {
          let n12 = tY(t11[0]);
          e11.disconnect(n12, t11[1]);
        }
      }
      tt.set(t10, n10);
    } else tt.set(t10, r10 + n10);
  }, p = (e10, t10) => {
    let n10 = tt.get(e10);
    if (void 0 === n10) throw Error("Missing the expected cycle count.");
    let r10 = ra(rr(e10.context));
    if (n10 === t10) {
      if (tt.delete(e10), !r10 && tC(e10)) {
        let t11 = t$(e10), { outputs: n11 } = tZ(e10);
        for (let e11 of n11) if (tB(e11)) tj(t11, t$(e11[0]), e11[1], e11[2]);
        else {
          let n12 = tY(e11[0]);
          t11.connect(n12, e11[1]);
        }
      }
    } else tt.set(e10, n10 - t10);
  }, y = function e10(t10, n10) {
    let r10 = tR(n10) ? n10 : tc(ri, n10);
    if (nd(r10)) return [];
    if (t10[0] === r10) return [t10];
    if (t10.includes(r10)) return [];
    let { outputs: o2 } = tZ(r10);
    return Array.from(o2).map((n11) => e10([...t10, r10], n11[0])).reduce((e11, t11) => e11.concat(t11), []);
  }, g = rl, class extends g {
    constructor(e10, t10, n10, r10) {
      super(n10), this._context = e10, this._nativeAudioNode = n10;
      let o2 = rr(e10);
      rs(o2) && true !== n7(tK, () => tK(o2, rh)) && t0(n10), e6.set(this, n10), te.set(this, /* @__PURE__ */ new Set()), "closed" !== e10.state && t10 && tp(this), f(this, r10, n10);
    }
    get channelCount() {
      return this._nativeAudioNode.channelCount;
    }
    set channelCount(e10) {
      this._nativeAudioNode.channelCount = e10;
    }
    get channelCountMode() {
      return this._nativeAudioNode.channelCountMode;
    }
    set channelCountMode(e10) {
      this._nativeAudioNode.channelCountMode = e10;
    }
    get channelInterpretation() {
      return this._nativeAudioNode.channelInterpretation;
    }
    set channelInterpretation(e10) {
      this._nativeAudioNode.channelInterpretation = e10;
    }
    get context() {
      return this._context;
    }
    get numberOfInputs() {
      return this._nativeAudioNode.numberOfInputs;
    }
    get numberOfOutputs() {
      return this._nativeAudioNode.numberOfOutputs;
    }
    connect(e10, t10 = 0, n10 = 0) {
      if (t10 < 0 || t10 >= this._nativeAudioNode.numberOfOutputs) throw tb();
      let r10 = ra(rr(this._context));
      if (rc(e10) || rf(e10)) throw nm();
      if (tR(e10)) {
        let o3 = t$(e10);
        try {
          let a2 = tj(this._nativeAudioNode, o3, t10, n10), i2 = tG(this);
          (r10 || i2) && this._nativeAudioNode.disconnect(...a2), "closed" !== this.context.state && !i2 && tG(e10) && tp(e10);
        } catch (e11) {
          if (12 === e11.code) throw nm();
          throw e11;
        }
        return h(this, e10, t10, n10, r10) && tJ(y([this], e10), d(r10)), e10;
      }
      let o2 = tY(e10);
      if ("playbackRate" === o2.name && 1024 === o2.maxValue) throw nW();
      try {
        this._nativeAudioNode.connect(o2, t10), (r10 || tG(this)) && this._nativeAudioNode.disconnect(o2, t10);
      } catch (e11) {
        if (12 === e11.code) throw nm();
        throw e11;
      }
      t2(this, e10, t10, r10) && tJ(y([this], e10), d(r10));
    }
    disconnect(e10, t10, n10) {
      let r10;
      let o2 = ra(rr(this._context));
      if (void 0 === e10) r10 = t8(this, o2);
      else if ("number" == typeof e10) {
        if (e10 < 0 || e10 >= this.numberOfOutputs) throw tb();
        r10 = t7(this, o2, e10);
      } else {
        if (void 0 !== t10 && (t10 < 0 || t10 >= this.numberOfOutputs) || tR(e10) && void 0 !== n10 && (n10 < 0 || n10 >= e10.numberOfInputs)) throw tb();
        if (0 === (r10 = t9(this, o2, e10, t10, n10)).length) throw nm();
      }
      for (let e11 of r10) tJ(y([this], e11), p);
    }
  }), rp = (v = rd, m = () => {
    let e10 = /* @__PURE__ */ new WeakMap(), t10 = (t11, n10) => __async(null, null, function* () {
      let r10 = t$(t11);
      return tw(r10, n10) || (r10 = re(n10, { channelCount: r10.channelCount, channelCountMode: r10.channelCountMode, channelInterpretation: r10.channelInterpretation, fftSize: r10.fftSize, maxDecibels: r10.maxDecibels, minDecibels: r10.minDecibels, smoothingTimeConstant: r10.smoothingTimeConstant })), e10.set(n10, r10), yield rn(t11, n10, r10), r10;
    });
    return { render(n10, r10) {
      let o2 = e10.get(r10);
      return void 0 !== o2 ? Promise.resolve(o2) : t10(n10, r10);
    } };
  }, class extends v {
    constructor(e10, t10) {
      let n10 = rr(e10), r10 = re(n10, __spreadValues(__spreadValues({}, tm), t10));
      super(e10, false, r10, ra(n10) ? m() : null), this._nativeAnalyserNode = r10;
    }
    get fftSize() {
      return this._nativeAnalyserNode.fftSize;
    }
    set fftSize(e10) {
      this._nativeAnalyserNode.fftSize = e10;
    }
    get frequencyBinCount() {
      return this._nativeAnalyserNode.frequencyBinCount;
    }
    get maxDecibels() {
      return this._nativeAnalyserNode.maxDecibels;
    }
    set maxDecibels(e10) {
      let t10 = this._nativeAnalyserNode.maxDecibels;
      if (this._nativeAnalyserNode.maxDecibels = e10, !(e10 > this._nativeAnalyserNode.minDecibels)) throw this._nativeAnalyserNode.maxDecibels = t10, tb();
    }
    get minDecibels() {
      return this._nativeAnalyserNode.minDecibels;
    }
    set minDecibels(e10) {
      let t10 = this._nativeAnalyserNode.minDecibels;
      if (this._nativeAnalyserNode.minDecibels = e10, !(this._nativeAnalyserNode.maxDecibels > e10)) throw this._nativeAnalyserNode.minDecibels = t10, tb();
    }
    get smoothingTimeConstant() {
      return this._nativeAnalyserNode.smoothingTimeConstant;
    }
    set smoothingTimeConstant(e10) {
      this._nativeAnalyserNode.smoothingTimeConstant = e10;
    }
    getByteFrequencyData(e10) {
      this._nativeAnalyserNode.getByteFrequencyData(e10);
    }
    getByteTimeDomainData(e10) {
      this._nativeAnalyserNode.getByteTimeDomainData(e10);
    }
    getFloatFrequencyData(e10) {
      this._nativeAnalyserNode.getFloatFrequencyData(e10);
    }
    getFloatTimeDomainData(e10) {
      this._nativeAnalyserNode.getFloatTimeDomainData(e10);
    }
  }), ry = /* @__PURE__ */ new WeakSet(), rg = null === n9 ? null : n9.hasOwnProperty("AudioBuffer") ? n9.AudioBuffer : null, rv = (w = new Uint32Array(1), (e10) => (w[0] = e10, w[0])), rm = (e10) => {
    e10.copyFromChannel = (t10, n10, r10 = 0) => {
      let o2 = rv(r10), a2 = rv(n10);
      if (a2 >= e10.numberOfChannels) throw tb();
      let i2 = e10.length, l2 = e10.getChannelData(a2), u2 = t10.length;
      for (let e11 = o2 < 0 ? -o2 : 0; e11 + o2 < i2 && e11 < u2; e11 += 1) t10[e11] = l2[e11 + o2];
    }, e10.copyToChannel = (t10, n10, r10 = 0) => {
      let o2 = rv(r10), a2 = rv(n10);
      if (a2 >= e10.numberOfChannels) throw tb();
      let i2 = e10.length, l2 = e10.getChannelData(a2), u2 = t10.length;
      for (let e11 = o2 < 0 ? -o2 : 0; e11 + o2 < i2 && e11 < u2; e11 += 1) l2[e11 + o2] = t10[e11];
    };
  }, rw = (e10) => {
    let t10, n10;
    e10.copyFromChannel = (t10 = e10.copyFromChannel, (n11, r10, o2 = 0) => {
      let a2 = rv(o2), i2 = rv(r10);
      if (a2 < e10.length) return t10.call(e10, n11, i2, a2);
    }), e10.copyToChannel = (n10 = e10.copyToChannel, (t11, r10, o2 = 0) => {
      let a2 = rv(o2), i2 = rv(r10);
      if (a2 < e10.length) return n10.call(e10, t11, i2, a2);
    });
  }, rx = (eU = () => {
    if (null === rg) return false;
    try {
      new rg({ length: 1, sampleRate: 44100 });
    } catch (e10) {
      return false;
    }
    return true;
  }, x = null, class e10 {
    constructor(e11) {
      if (null === ro) throw Error("Missing the native OfflineAudioContext constructor.");
      let { length: t10, numberOfChannels: n10, sampleRate: r10 } = __spreadValues(__spreadValues({}, tM), e11);
      null === x && (x = new ro(1, 1, 44100));
      let o2 = null !== rg && n7(eU, eU) ? new rg({ length: t10, numberOfChannels: n10, sampleRate: r10 }) : x.createBuffer(n10, t10, r10);
      if (0 === o2.numberOfChannels) throw nW();
      return "function" != typeof o2.copyFromChannel ? (rm(o2), tk(o2)) : n7(tx, () => tx(o2)) || rw(o2), ry.add(o2), o2;
    }
    static [Symbol.hasInstance](t10) {
      return null !== t10 && "object" == typeof t10 && Object.getPrototypeOf(t10) === e10.prototype || ry.has(t10);
    }
  }), rb = (e10, t10) => {
    let n10 = nj(e10, { channelCount: 1, channelCountMode: "explicit", channelInterpretation: "discrete", gain: 0 });
    t10.connect(n10).connect(e10.destination);
    let r10 = () => {
      t10.removeEventListener("ended", r10), t10.disconnect(n10), n10.disconnect();
    };
    t10.addEventListener("ended", r10);
  }, rk = (e10, t10, n10) => __async(null, null, function* () {
    let r10 = tD(e10);
    yield Promise.all(Array.from(r10.activeInputs).map((_0) => __async(null, [_0], function* ([e11, r11]) {
      let o2 = rt(e11), a2 = yield o2.render(e11, t10);
      tQ(e11) || a2.connect(n10, r11);
    })));
  }), rM = (e10, t10, n10) => rk(t10, e10, n10), rC = (b = (e10) => {
    let t10 = e10.createBufferSource();
    t10.start();
    try {
      t10.start();
    } catch (e11) {
      return true;
    }
    return false;
  }, k = (e10) => {
    let t10 = e10.createBufferSource(), n10 = e10.createBuffer(1, 1, 44100);
    t10.buffer = n10;
    try {
      t10.start(0, 1);
    } catch (e11) {
      return false;
    }
    return true;
  }, M = (e10) => {
    let t10 = e10.createBufferSource();
    t10.start();
    try {
      t10.stop();
    } catch (e11) {
      return false;
    }
    return true;
  }, C = (e10) => {
    let t10;
    e10.start = (t10 = e10.start, (n10 = 0, r10 = 0, o2) => {
      let a2 = e10.buffer, i2 = null === a2 ? r10 : Math.min(a2.duration, r10);
      null !== a2 && i2 > a2.duration - 0.5 / e10.context.sampleRate ? t10.call(e10, n10, 0, 0) : t10.call(e10, n10, i2, o2);
    });
  }, A = (e10, t10) => {
    let n10 = t10.createBuffer(1, 1, 44100);
    null === e10.buffer && (e10.buffer = n10), n1(e10, "buffer", (t11) => () => {
      let r10 = t11.call(e10);
      return r10 === n10 ? null : r10;
    }, (t11) => (r10) => t11.call(e10, null === r10 ? n10 : r10));
  }, (e10, t10) => {
    let n10 = e10.createBufferSource();
    return nE(n10, t10), nO(n10, t10, "playbackRate"), nA(n10, t10, "buffer"), nA(n10, t10, "loop"), nA(n10, t10, "loopEnd"), nA(n10, t10, "loopStart"), n7(b, () => b(e10)) || nS(n10), n7(k, () => k(e10)) || C(n10), n7(M, () => M(e10)) || A(n10, e10), n7(n2, () => n2(e10)) || nI(n10), n7(n4, () => n4(e10)) || n3(n10, e10), n7(n5, () => n5(e10)) || nZ(n10), rb(e10, n10), n10;
  }), rA = (E = (e10) => {
    let t10 = tD(e10);
    if (null === t10.renderer) throw Error("Missing the renderer of the given AudioParam in the audio graph.");
    return t10.renderer;
  }, (e10, t10, n10) => (E(t10).replay(n10), rk(t10, e10, n10))), rE = (T = (e10, t10) => {
    e8.set(e10, { activeInputs: /* @__PURE__ */ new Set(), passiveInputs: /* @__PURE__ */ new WeakMap(), renderer: t10 });
  }, O = (e10) => ({ replay(t10) {
    for (let n10 of e10) if ("exponentialRampToValue" === n10.type) {
      let { endTime: e11, value: r10 } = n10;
      t10.exponentialRampToValueAtTime(r10, e11);
    } else if ("linearRampToValue" === n10.type) {
      let { endTime: e11, value: r10 } = n10;
      t10.linearRampToValueAtTime(r10, e11);
    } else if ("setTarget" === n10.type) {
      let { startTime: e11, target: r10, timeConstant: o2 } = n10;
      t10.setTargetAtTime(r10, e11, o2);
    } else if ("setValue" === n10.type) {
      let { startTime: e11, value: r10 } = n10;
      t10.setValueAtTime(r10, e11);
    } else if ("setValueCurve" === n10.type) {
      let { duration: e11, startTime: r10, values: o2 } = n10;
      t10.setValueCurveAtTime(o2, r10, e11);
    } else throw Error("Can't apply an unknown automation.");
  } }), S = e4.createCancelAndHoldAutomationEvent, I = e4.createCancelScheduledValuesAutomationEvent, Z = e4.createExponentialRampToValueAutomationEvent, D = e4.createLinearRampToValueAutomationEvent, P = e4.createSetTargetAutomationEvent, N = e4.createSetValueAutomationEvent, R = e4.createSetValueCurveAutomationEvent, (e10, t10, n10, r10 = null, o2 = null) => {
    let a2 = n10.value, i2 = new e4.AutomationEventList(a2), l2 = t10 ? O(i2) : null, u2 = { get defaultValue() {
      return a2;
    }, get maxValue() {
      return null === r10 ? n10.maxValue : r10;
    }, get minValue() {
      return null === o2 ? n10.minValue : o2;
    }, get value() {
      return n10.value;
    }, set value(value) {
      n10.value = value, u2.setValueAtTime(value, e10.context.currentTime);
    }, cancelAndHoldAtTime(t11) {
      if ("function" == typeof n10.cancelAndHoldAtTime) null === l2 && i2.flush(e10.context.currentTime), i2.add(S(t11)), n10.cancelAndHoldAtTime(t11);
      else {
        let r11 = Array.from(i2).pop();
        null === l2 && i2.flush(e10.context.currentTime), i2.add(S(t11));
        let o3 = Array.from(i2).pop();
        n10.cancelScheduledValues(t11), r11 !== o3 && void 0 !== o3 && ("exponentialRampToValue" === o3.type ? n10.exponentialRampToValueAtTime(o3.value, o3.endTime) : "linearRampToValue" === o3.type ? n10.linearRampToValueAtTime(o3.value, o3.endTime) : "setValue" === o3.type ? n10.setValueAtTime(o3.value, o3.startTime) : "setValueCurve" === o3.type && n10.setValueCurveAtTime(o3.values, o3.startTime, o3.duration));
      }
      return u2;
    }, cancelScheduledValues: (t11) => (null === l2 && i2.flush(e10.context.currentTime), i2.add(I(t11)), n10.cancelScheduledValues(t11), u2), exponentialRampToValueAtTime(t11, r11) {
      if (0 === t11 || !Number.isFinite(r11) || r11 < 0) throw RangeError();
      let o3 = e10.context.currentTime;
      return null === l2 && i2.flush(o3), 0 === Array.from(i2).length && (i2.add(N(a2, o3)), n10.setValueAtTime(a2, o3)), i2.add(Z(t11, r11)), n10.exponentialRampToValueAtTime(t11, r11), u2;
    }, linearRampToValueAtTime(t11, r11) {
      let o3 = e10.context.currentTime;
      return null === l2 && i2.flush(o3), 0 === Array.from(i2).length && (i2.add(N(a2, o3)), n10.setValueAtTime(a2, o3)), i2.add(D(t11, r11)), n10.linearRampToValueAtTime(t11, r11), u2;
    }, setTargetAtTime: (t11, r11, o3) => (null === l2 && i2.flush(e10.context.currentTime), i2.add(P(t11, r11, o3)), n10.setTargetAtTime(t11, r11, o3), u2), setValueAtTime: (t11, r11) => (null === l2 && i2.flush(e10.context.currentTime), i2.add(N(t11, r11)), n10.setValueAtTime(t11, r11), u2), setValueCurveAtTime(t11, r11, o3) {
      let a3 = t11 instanceof Float32Array ? t11 : new Float32Array(t11);
      if (null !== ru && "webkitAudioContext" === ru.name) {
        let t12 = r11 + o3, s2 = e10.context.sampleRate, c2 = Math.ceil(r11 * s2), f2 = Math.floor(t12 * s2), h2 = f2 - c2, d2 = new Float32Array(h2);
        for (let e11 = 0; e11 < h2; e11 += 1) {
          let t13 = (a3.length - 1) / o3 * ((c2 + e11) / s2 - r11), n11 = Math.floor(t13), i3 = Math.ceil(t13);
          d2[e11] = n11 === i3 ? a3[n11] : (1 - (t13 - n11)) * a3[n11] + (1 - (i3 - t13)) * a3[i3];
        }
        null === l2 && i2.flush(e10.context.currentTime), i2.add(R(d2, r11, o3)), n10.setValueCurveAtTime(d2, r11, o3);
        let p2 = f2 / s2;
        p2 < t12 && n0(u2, d2[d2.length - 1], p2), n0(u2, a3[a3.length - 1], t12);
      } else null === l2 && i2.flush(e10.context.currentTime), i2.add(R(a3, r11, o3)), n10.setValueCurveAtTime(a3, r11, o3);
      return u2;
    } };
    return e7.set(u2, n10), ri.set(u2, e10), T(u2, l2), u2;
  }), r_ = (B = rd, L = () => {
    let e10 = /* @__PURE__ */ new WeakMap(), t10 = null, n10 = null, r10 = (r11, o2) => __async(null, null, function* () {
      let a2 = t$(r11), i2 = tw(a2, o2);
      return i2 || (a2 = rC(o2, { buffer: a2.buffer, channelCount: a2.channelCount, channelCountMode: a2.channelCountMode, channelInterpretation: a2.channelInterpretation, loop: a2.loop, loopEnd: a2.loopEnd, loopStart: a2.loopStart, playbackRate: a2.playbackRate.value }), null !== t10 && a2.start(...t10), null !== n10 && a2.stop(n10)), e10.set(o2, a2), i2 ? yield rM(o2, r11.playbackRate, a2.playbackRate) : yield rA(o2, r11.playbackRate, a2.playbackRate), yield rn(r11, o2, a2), a2;
    });
    return { set start(value) {
      t10 = value;
    }, set stop(value) {
      n10 = value;
    }, render(t11, n11) {
      let o2 = e10.get(n11);
      return void 0 !== o2 ? Promise.resolve(o2) : r10(t11, n11);
    } };
  }, class extends B {
    constructor(e10, t10) {
      let n10 = rr(e10), r10 = __spreadValues(__spreadValues({}, tA), t10), o2 = rC(n10, r10), a2 = ra(n10), i2 = a2 ? L() : null;
      super(e10, false, o2, i2), this._audioBufferSourceNodeRenderer = i2, this._isBufferNullified = false, this._isBufferSet = null !== r10.buffer, this._nativeAudioBufferSourceNode = o2, this._onended = null, this._playbackRate = rE(this, a2, o2.playbackRate, 34028234663852886e22, -34028234663852886e22);
    }
    get buffer() {
      return this._isBufferNullified ? null : this._nativeAudioBufferSourceNode.buffer;
    }
    set buffer(e10) {
      if (this._nativeAudioBufferSourceNode.buffer = e10, null !== e10) {
        if (this._isBufferSet) throw nv();
        this._isBufferSet = true;
      }
    }
    get loop() {
      return this._nativeAudioBufferSourceNode.loop;
    }
    set loop(e10) {
      this._nativeAudioBufferSourceNode.loop = e10;
    }
    get loopEnd() {
      return this._nativeAudioBufferSourceNode.loopEnd;
    }
    set loopEnd(e10) {
      this._nativeAudioBufferSourceNode.loopEnd = e10;
    }
    get loopStart() {
      return this._nativeAudioBufferSourceNode.loopStart;
    }
    set loopStart(e10) {
      this._nativeAudioBufferSourceNode.loopStart = e10;
    }
    get onended() {
      return this._onended;
    }
    set onended(e10) {
      let t10 = "function" == typeof e10 ? n6(this, e10) : null;
      this._nativeAudioBufferSourceNode.onended = t10;
      let n10 = this._nativeAudioBufferSourceNode.onended;
      this._onended = null !== n10 && n10 === t10 ? e10 : n10;
    }
    get playbackRate() {
      return this._playbackRate;
    }
    start(e10 = 0, t10 = 0, n10) {
      if (this._nativeAudioBufferSourceNode.start(e10, t10, n10), null !== this._audioBufferSourceNodeRenderer && (this._audioBufferSourceNodeRenderer.start = void 0 === n10 ? [e10, t10] : [e10, t10, n10]), "closed" !== this.context.state) {
        tp(this);
        let e11 = () => {
          this._nativeAudioBufferSourceNode.removeEventListener("ended", e11), tC(this) && tg(this);
        };
        this._nativeAudioBufferSourceNode.addEventListener("ended", e11);
      }
    }
    stop(e10 = 0) {
      this._nativeAudioBufferSourceNode.stop(e10), null !== this._audioBufferSourceNodeRenderer && (this._audioBufferSourceNodeRenderer.stop = e10);
    }
  }), rT = (z = rd, q = (e10) => {
    let t10 = /* @__PURE__ */ new WeakMap(), n10 = (n11, r10) => __async(null, null, function* () {
      let o2 = r10.destination;
      return t10.set(r10, o2), yield e10(n11, r10, o2), o2;
    });
    return { render(e11, r10) {
      let o2 = t10.get(r10);
      return void 0 !== o2 ? Promise.resolve(o2) : n10(e11, r10);
    } };
  }, V = (e10, t10, n10) => {
    let r10 = e10.destination;
    if (r10.channelCount !== t10) try {
      r10.channelCount = t10;
    } catch (e11) {
    }
    n10 && "explicit" !== r10.channelCountMode && (r10.channelCountMode = "explicit"), 0 === r10.maxChannelCount && Object.defineProperty(r10, "maxChannelCount", { value: t10 });
    let o2 = nj(e10, { channelCount: t10, channelCountMode: r10.channelCountMode, channelInterpretation: r10.channelInterpretation, gain: 1 });
    return n1(o2, "channelCount", (e11) => () => e11.call(o2), (e11) => (t11) => {
      e11.call(o2, t11);
      try {
        r10.channelCount = t11;
      } catch (e12) {
        if (t11 > r10.maxChannelCount) throw e12;
      }
    }), n1(o2, "channelCountMode", (e11) => () => e11.call(o2), (e11) => (t11) => {
      e11.call(o2, t11), r10.channelCountMode = t11;
    }), n1(o2, "channelInterpretation", (e11) => () => e11.call(o2), (e11) => (t11) => {
      e11.call(o2, t11), r10.channelInterpretation = t11;
    }), Object.defineProperty(o2, "maxChannelCount", { get: () => r10.maxChannelCount }), o2.connect(r10), o2;
  }, class extends z {
    constructor(e10, t10) {
      let n10 = rr(e10), r10 = ra(n10), o2 = V(n10, t10, r10);
      super(e10, false, o2, r10 ? q(rn) : null), this._isNodeOfNativeOfflineAudioContext = r10, this._nativeAudioDestinationNode = o2;
    }
    get channelCount() {
      return this._nativeAudioDestinationNode.channelCount;
    }
    set channelCount(e10) {
      if (this._isNodeOfNativeOfflineAudioContext) throw nv();
      if (e10 > this._nativeAudioDestinationNode.maxChannelCount) throw tb();
      this._nativeAudioDestinationNode.channelCount = e10;
    }
    get channelCountMode() {
      return this._nativeAudioDestinationNode.channelCountMode;
    }
    set channelCountMode(e10) {
      if (this._isNodeOfNativeOfflineAudioContext) throw nv();
      this._nativeAudioDestinationNode.channelCountMode = e10;
    }
    get maxChannelCount() {
      return this._nativeAudioDestinationNode.maxChannelCount;
    }
  }), rO = (e10, t10) => n8.set(e10, t10), rS = (j = rd, F = () => {
    let e10 = /* @__PURE__ */ new WeakMap(), t10 = (t11, n10) => __async(null, null, function* () {
      let r10 = t$(t11), o2 = tw(r10, n10);
      return o2 || (r10 = nB(n10, { Q: r10.Q.value, channelCount: r10.channelCount, channelCountMode: r10.channelCountMode, channelInterpretation: r10.channelInterpretation, detune: r10.detune.value, frequency: r10.frequency.value, gain: r10.gain.value, type: r10.type })), e10.set(n10, r10), o2 ? (yield rM(n10, t11.Q, r10.Q), yield rM(n10, t11.detune, r10.detune), yield rM(n10, t11.frequency, r10.frequency), yield rM(n10, t11.gain, r10.gain)) : (yield rA(n10, t11.Q, r10.Q), yield rA(n10, t11.detune, r10.detune), yield rA(n10, t11.frequency, r10.frequency), yield rA(n10, t11.gain, r10.gain)), yield rn(t11, n10, r10), r10;
    });
    return { render(n10, r10) {
      let o2 = e10.get(r10);
      return void 0 !== o2 ? Promise.resolve(o2) : t10(n10, r10);
    } };
  }, class extends j {
    constructor(e10, t10) {
      let n10 = rr(e10), r10 = nB(n10, __spreadValues(__spreadValues({}, ni), t10)), o2 = ra(n10);
      super(e10, false, r10, o2 ? F() : null), this._Q = rE(this, o2, r10.Q, 34028234663852886e22, -34028234663852886e22), this._detune = rE(this, o2, r10.detune, 1200 * Math.log2(34028234663852886e22), -1200 * Math.log2(34028234663852886e22)), this._frequency = rE(this, o2, r10.frequency, e10.sampleRate / 2, 0), this._gain = rE(this, o2, r10.gain, 40 * Math.log10(34028234663852886e22), -34028234663852886e22), this._nativeBiquadFilterNode = r10, rO(this, 1);
    }
    get detune() {
      return this._detune;
    }
    get frequency() {
      return this._frequency;
    }
    get gain() {
      return this._gain;
    }
    get Q() {
      return this._Q;
    }
    get type() {
      return this._nativeBiquadFilterNode.type;
    }
    set type(e10) {
      this._nativeBiquadFilterNode.type = e10;
    }
    getFrequencyResponse(e10, t10, n10) {
      try {
        this._nativeBiquadFilterNode.getFrequencyResponse(e10, t10, n10);
      } catch (e11) {
        if (11 === e11.code) throw nm();
        throw e11;
      }
      if (e10.length !== t10.length || t10.length !== n10.length) throw nm();
    }
  }), rI = (e10, t10, n10) => {
    let r10, o2;
    let a2 = /* @__PURE__ */ new Set();
    return e10.connect = (r10 = e10.connect, (n11, o3 = 0, i2 = 0) => {
      let l2 = 0 === a2.size;
      if (rc(n11)) return r10.call(e10, n11, o3, i2), tL(a2, [n11, o3, i2], (e11) => e11[0] === n11 && e11[1] === o3 && e11[2] === i2, true), l2 && t10(), n11;
      r10.call(e10, n11, o3), tL(a2, [n11, o3], (e11) => e11[0] === n11 && e11[1] === o3, true), l2 && t10();
    }), e10.disconnect = (o2 = e10.disconnect, (t11, r11, i2) => {
      let l2 = a2.size > 0;
      if (void 0 === t11) o2.apply(e10), a2.clear();
      else if ("number" == typeof t11) for (let n11 of (o2.call(e10, t11), a2)) n11[1] === t11 && a2.delete(n11);
      else for (let n11 of (rc(t11) ? o2.call(e10, t11, r11, i2) : o2.call(e10, t11, r11), a2)) n11[0] === t11 && (void 0 === r11 || n11[1] === r11) && (void 0 === i2 || n11[2] === i2) && a2.delete(n11);
      let u2 = 0 === a2.size;
      l2 && u2 && n10();
    }), e10;
  }, rZ = (H = (e10, t10) => {
    t10.channelCount = 1, t10.channelCountMode = "explicit", Object.defineProperty(t10, "channelCount", { get: () => 1, set: () => {
      throw nv();
    } }), Object.defineProperty(t10, "channelCountMode", { get: () => "explicit", set: () => {
      throw nv();
    } });
    let n10 = e10.createBufferSource();
    rI(t10, () => {
      let e11 = t10.numberOfInputs;
      for (let r10 = 0; r10 < e11; r10 += 1) n10.connect(t10, 0, r10);
    }, () => n10.disconnect(t10));
  }, (e10, t10) => {
    let n10 = e10.createChannelMerger(t10.numberOfInputs);
    return null !== ru && "webkitAudioContext" === ru.name && H(e10, n10), nE(n10, t10), n10;
  }), rD = (W = rd, U = () => {
    let e10 = /* @__PURE__ */ new WeakMap(), t10 = (t11, n10) => __async(null, null, function* () {
      let r10 = t$(t11);
      return tw(r10, n10) || (r10 = rZ(n10, { channelCount: r10.channelCount, channelCountMode: r10.channelCountMode, channelInterpretation: r10.channelInterpretation, numberOfInputs: r10.numberOfInputs })), e10.set(n10, r10), yield rn(t11, n10, r10), r10;
    });
    return { render(n10, r10) {
      let o2 = e10.get(r10);
      return void 0 !== o2 ? Promise.resolve(o2) : t10(n10, r10);
    } };
  }, class extends W {
    constructor(e10, t10) {
      let n10 = rr(e10);
      super(e10, false, rZ(n10, __spreadValues(__spreadValues({}, nl), t10)), ra(n10) ? U() : null);
    }
  }), rP = (X = rd, $ = () => {
    let e10 = /* @__PURE__ */ new WeakMap(), t10 = (t11, n10) => __async(null, null, function* () {
      let r10 = t$(t11);
      return tw(r10, n10) || (r10 = nz(n10, { channelCount: r10.channelCount, channelCountMode: r10.channelCountMode, channelInterpretation: r10.channelInterpretation, numberOfOutputs: r10.numberOfOutputs })), e10.set(n10, r10), yield rn(t11, n10, r10), r10;
    });
    return { render(n10, r10) {
      let o2 = e10.get(r10);
      return void 0 !== o2 ? Promise.resolve(o2) : t10(n10, r10);
    } };
  }, Y = (e10) => __spreadProps(__spreadValues({}, e10), { channelCount: e10.numberOfOutputs }), class extends X {
    constructor(e10, t10) {
      let n10 = rr(e10);
      super(e10, false, nz(n10, Y(__spreadValues(__spreadValues({}, nu), t10))), ra(n10) ? $() : null);
    }
  }), rN = (Q = (e10, _a) => {
    var _b = _a, { offset: t10 } = _b, n10 = __objRest(_b, ["offset"]);
    let r10 = e10.createBuffer(1, 2, 44100), o2 = rC(e10, { buffer: null, channelCount: 2, channelCountMode: "max", channelInterpretation: "speakers", loop: false, loopEnd: 0, loopStart: 0, playbackRate: 1 }), a2 = nj(e10, __spreadProps(__spreadValues({}, n10), { gain: t10 })), i2 = r10.getChannelData(0);
    return i2[0] = 1, i2[1] = 1, o2.buffer = r10, o2.loop = true, rb(e10, o2), rI(nq({ get bufferSize() {
      return;
    }, get channelCount() {
      return a2.channelCount;
    }, set channelCount(value) {
      a2.channelCount = value;
    }, get channelCountMode() {
      return a2.channelCountMode;
    }, set channelCountMode(value) {
      a2.channelCountMode = value;
    }, get channelInterpretation() {
      return a2.channelInterpretation;
    }, set channelInterpretation(value) {
      a2.channelInterpretation = value;
    }, get context() {
      return a2.context;
    }, get inputs() {
      return [];
    }, get numberOfInputs() {
      return o2.numberOfInputs;
    }, get numberOfOutputs() {
      return a2.numberOfOutputs;
    }, get offset() {
      return a2.gain;
    }, get onended() {
      return o2.onended;
    }, set onended(value) {
      o2.onended = value;
    }, addEventListener: (...e11) => o2.addEventListener(e11[0], e11[1], e11[2]), dispatchEvent: (...e11) => o2.dispatchEvent(e11[0]), removeEventListener: (...e11) => o2.removeEventListener(e11[0], e11[1], e11[2]), start(e11 = 0) {
      o2.start.call(o2, e11);
    }, stop(e11 = 0) {
      o2.stop.call(o2, e11);
    } }, a2), () => o2.connect(a2), () => o2.disconnect(a2));
  }, (e10, t10) => {
    if (void 0 === e10.createConstantSource) return Q(e10, t10);
    let n10 = e10.createConstantSource();
    return nE(n10, t10), nO(n10, t10, "offset"), n7(n2, () => n2(e10)) || nI(n10), n7(n5, () => n5(e10)) || nZ(n10), rb(e10, n10), n10;
  }), rR = (G = rd, K = () => {
    let e10 = /* @__PURE__ */ new WeakMap(), t10 = null, n10 = null, r10 = (r11, o2) => __async(null, null, function* () {
      let a2 = t$(r11), i2 = tw(a2, o2);
      return i2 || (a2 = rN(o2, { channelCount: a2.channelCount, channelCountMode: a2.channelCountMode, channelInterpretation: a2.channelInterpretation, offset: a2.offset.value }), null !== t10 && a2.start(t10), null !== n10 && a2.stop(n10)), e10.set(o2, a2), i2 ? yield rM(o2, r11.offset, a2.offset) : yield rA(o2, r11.offset, a2.offset), yield rn(r11, o2, a2), a2;
    });
    return { set start(value) {
      t10 = value;
    }, set stop(value) {
      n10 = value;
    }, render(t11, n11) {
      let o2 = e10.get(n11);
      return void 0 !== o2 ? Promise.resolve(o2) : r10(t11, n11);
    } };
  }, class extends G {
    constructor(e10, t10) {
      let n10 = rr(e10), r10 = rN(n10, __spreadValues(__spreadValues({}, ns), t10)), o2 = ra(n10), a2 = o2 ? K() : null;
      super(e10, false, r10, a2), this._constantSourceNodeRenderer = a2, this._nativeConstantSourceNode = r10, this._offset = rE(this, o2, r10.offset, 34028234663852886e22, -34028234663852886e22), this._onended = null;
    }
    get offset() {
      return this._offset;
    }
    get onended() {
      return this._onended;
    }
    set onended(e10) {
      let t10 = "function" == typeof e10 ? n6(this, e10) : null;
      this._nativeConstantSourceNode.onended = t10;
      let n10 = this._nativeConstantSourceNode.onended;
      this._onended = null !== n10 && n10 === t10 ? e10 : n10;
    }
    start(e10 = 0) {
      if (this._nativeConstantSourceNode.start(e10), null !== this._constantSourceNodeRenderer && (this._constantSourceNodeRenderer.start = e10), "closed" !== this.context.state) {
        tp(this);
        let e11 = () => {
          this._nativeConstantSourceNode.removeEventListener("ended", e11), tC(this) && tg(this);
        };
        this._nativeConstantSourceNode.addEventListener("ended", e11);
      }
    }
    stop(e10 = 0) {
      this._nativeConstantSourceNode.stop(e10), null !== this._constantSourceNodeRenderer && (this._constantSourceNodeRenderer.stop = e10);
    }
  }), rB = (e10, t10) => {
    let n10 = e10.createConvolver();
    if (nE(n10, t10), t10.disableNormalization === n10.normalize && (n10.normalize = !t10.disableNormalization), nA(n10, t10, "buffer"), t10.channelCount > 2 || (n1(n10, "channelCount", (e11) => () => e11.call(n10), (e11) => (t11) => {
      if (t11 > 2) throw nW();
      return e11.call(n10, t11);
    }), "max" === t10.channelCountMode)) throw nW();
    return n1(n10, "channelCountMode", (e11) => () => e11.call(n10), (e11) => (t11) => {
      if ("max" === t11) throw nW();
      return e11.call(n10, t11);
    }), n10;
  }, rL = (J = rd, ee = () => {
    let e10 = /* @__PURE__ */ new WeakMap(), t10 = (t11, n10) => __async(null, null, function* () {
      let r10 = t$(t11);
      return tw(r10, n10) || (r10 = rB(n10, { buffer: r10.buffer, channelCount: r10.channelCount, channelCountMode: r10.channelCountMode, channelInterpretation: r10.channelInterpretation, disableNormalization: !r10.normalize })), e10.set(n10, r10), tV(r10) ? yield rn(t11, n10, r10.inputs[0]) : yield rn(t11, n10, r10), r10;
    });
    return { render(n10, r10) {
      let o2 = e10.get(r10);
      return void 0 !== o2 ? Promise.resolve(o2) : t10(n10, r10);
    } };
  }, class extends J {
    constructor(e10, t10) {
      let n10 = rr(e10), r10 = __spreadValues(__spreadValues({}, nc), t10), o2 = rB(n10, r10);
      super(e10, false, o2, ra(n10) ? ee() : null), this._isBufferNullified = false, this._nativeConvolverNode = o2, null !== r10.buffer && rO(this, r10.buffer.duration);
    }
    get buffer() {
      return this._isBufferNullified ? null : this._nativeConvolverNode.buffer;
    }
    set buffer(e10) {
      if (this._nativeConvolverNode.buffer = e10, null === e10 && null !== this._nativeConvolverNode.buffer) {
        let e11 = this._nativeConvolverNode.context;
        this._nativeConvolverNode.buffer = e11.createBuffer(1, 1, e11.sampleRate), this._isBufferNullified = true, rO(this, 0);
      } else this._isBufferNullified = false, rO(this, null === this._nativeConvolverNode.buffer ? 0 : this._nativeConvolverNode.buffer.duration);
    }
    get normalize() {
      return this._nativeConvolverNode.normalize;
    }
    set normalize(e10) {
      this._nativeConvolverNode.normalize = e10;
    }
  }), rz = (et = rd, en = (e10) => {
    let t10 = /* @__PURE__ */ new WeakMap(), n10 = (n11, r10) => __async(null, null, function* () {
      let o2 = t$(n11), a2 = tw(o2, r10);
      return a2 || (o2 = nV(r10, { channelCount: o2.channelCount, channelCountMode: o2.channelCountMode, channelInterpretation: o2.channelInterpretation, delayTime: o2.delayTime.value, maxDelayTime: e10 })), t10.set(r10, o2), a2 ? yield rM(r10, n11.delayTime, o2.delayTime) : yield rA(r10, n11.delayTime, o2.delayTime), yield rn(n11, r10, o2), o2;
    });
    return { render(e11, r10) {
      let o2 = t10.get(r10);
      return void 0 !== o2 ? Promise.resolve(o2) : n10(e11, r10);
    } };
  }, class extends et {
    constructor(e10, t10) {
      let n10 = rr(e10), r10 = __spreadValues(__spreadValues({}, nh), t10), o2 = nV(n10, r10), a2 = ra(n10);
      super(e10, false, o2, a2 ? en(r10.maxDelayTime) : null), this._delayTime = rE(this, a2, o2.delayTime), rO(this, r10.maxDelayTime);
    }
    get delayTime() {
      return this._delayTime;
    }
  }), rq = (e10, t10) => {
    let n10 = e10.createDynamicsCompressor();
    if (nE(n10, t10), t10.channelCount > 2 || "max" === t10.channelCountMode) throw nW();
    return nO(n10, t10, "attack"), nO(n10, t10, "knee"), nO(n10, t10, "ratio"), nO(n10, t10, "release"), nO(n10, t10, "threshold"), n10;
  }, rV = (er = rd, eo = () => {
    let e10 = /* @__PURE__ */ new WeakMap(), t10 = (t11, n10) => __async(null, null, function* () {
      let r10 = t$(t11), o2 = tw(r10, n10);
      return o2 || (r10 = rq(n10, { attack: r10.attack.value, channelCount: r10.channelCount, channelCountMode: r10.channelCountMode, channelInterpretation: r10.channelInterpretation, knee: r10.knee.value, ratio: r10.ratio.value, release: r10.release.value, threshold: r10.threshold.value })), e10.set(n10, r10), o2 ? (yield rM(n10, t11.attack, r10.attack), yield rM(n10, t11.knee, r10.knee), yield rM(n10, t11.ratio, r10.ratio), yield rM(n10, t11.release, r10.release), yield rM(n10, t11.threshold, r10.threshold)) : (yield rA(n10, t11.attack, r10.attack), yield rA(n10, t11.knee, r10.knee), yield rA(n10, t11.ratio, r10.ratio), yield rA(n10, t11.release, r10.release), yield rA(n10, t11.threshold, r10.threshold)), yield rn(t11, n10, r10), r10;
    });
    return { render(n10, r10) {
      let o2 = e10.get(r10);
      return void 0 !== o2 ? Promise.resolve(o2) : t10(n10, r10);
    } };
  }, class extends er {
    constructor(e10, t10) {
      let n10 = rr(e10), r10 = rq(n10, __spreadValues(__spreadValues({}, ny), t10)), o2 = ra(n10);
      super(e10, false, r10, o2 ? eo() : null), this._attack = rE(this, o2, r10.attack), this._knee = rE(this, o2, r10.knee), this._nativeDynamicsCompressorNode = r10, this._ratio = rE(this, o2, r10.ratio), this._release = rE(this, o2, r10.release), this._threshold = rE(this, o2, r10.threshold), rO(this, 6e-3);
    }
    get attack() {
      return this._attack;
    }
    get channelCount() {
      return this._nativeDynamicsCompressorNode.channelCount;
    }
    set channelCount(e10) {
      let t10 = this._nativeDynamicsCompressorNode.channelCount;
      if (this._nativeDynamicsCompressorNode.channelCount = e10, e10 > 2) throw this._nativeDynamicsCompressorNode.channelCount = t10, nW();
    }
    get channelCountMode() {
      return this._nativeDynamicsCompressorNode.channelCountMode;
    }
    set channelCountMode(e10) {
      let t10 = this._nativeDynamicsCompressorNode.channelCountMode;
      if (this._nativeDynamicsCompressorNode.channelCountMode = e10, "max" === e10) throw this._nativeDynamicsCompressorNode.channelCountMode = t10, nW();
    }
    get knee() {
      return this._knee;
    }
    get ratio() {
      return this._ratio;
    }
    get reduction() {
      return "number" == typeof this._nativeDynamicsCompressorNode.reduction.value ? this._nativeDynamicsCompressorNode.reduction.value : this._nativeDynamicsCompressorNode.reduction;
    }
    get release() {
      return this._release;
    }
    get threshold() {
      return this._threshold;
    }
  }), rj = (ea = rd, ei = () => {
    let e10 = /* @__PURE__ */ new WeakMap(), t10 = (t11, n10) => __async(null, null, function* () {
      let r10 = t$(t11), o2 = tw(r10, n10);
      return o2 || (r10 = nj(n10, { channelCount: r10.channelCount, channelCountMode: r10.channelCountMode, channelInterpretation: r10.channelInterpretation, gain: r10.gain.value })), e10.set(n10, r10), o2 ? yield rM(n10, t11.gain, r10.gain) : yield rA(n10, t11.gain, r10.gain), yield rn(t11, n10, r10), r10;
    });
    return { render(n10, r10) {
      let o2 = e10.get(r10);
      return void 0 !== o2 ? Promise.resolve(o2) : t10(n10, r10);
    } };
  }, class extends ea {
    constructor(e10, t10) {
      let n10 = rr(e10), r10 = nj(n10, __spreadValues(__spreadValues({}, ng), t10)), o2 = ra(n10);
      super(e10, false, r10, o2 ? ei() : null), this._gain = rE(this, o2, r10.gain, 34028234663852886e22, -34028234663852886e22);
    }
    get gain() {
      return this._gain;
    }
  }), rF = (el = () => {
    if (null === ro) return Promise.resolve(false);
    let e10 = new ro(1, 1, 44100), t10 = nj(e10, { channelCount: 1, channelCountMode: "explicit", channelInterpretation: "discrete", gain: 0 });
    return new Promise((n10) => {
      e10.oncomplete = () => {
        t10.disconnect(), n10(0 !== e10.currentTime);
      }, e10.startRendering();
    });
  }, (e10) => n7(nC, () => nC(e10)) ? Promise.resolve(n7(el, el)).then((t10) => {
    if (!t10) {
      let t11 = nH(e10, 512, 0, 1);
      e10.oncomplete = () => {
        t11.onaudioprocess = null, t11.disconnect();
      }, t11.onaudioprocess = () => e10.currentTime, t11.connect(e10.destination);
    }
    return e10.startRendering();
  }) : new Promise((t10) => {
    let n10 = nj(e10, { channelCount: 1, channelCountMode: "explicit", channelInterpretation: "discrete", gain: 0 });
    e10.oncomplete = (e11) => {
      n10.disconnect(), t10(e11.renderedBuffer);
    }, n10.connect(e10.destination), e10.startRendering();
  })), rH = (eu = (e10, t10, { channelCount: n10, channelCountMode: r10, channelInterpretation: o2, feedback: a2, feedforward: i2 }) => {
    let l2 = nD(t10, e10.sampleRate), u2 = a2 instanceof Float64Array ? a2 : new Float64Array(a2), s2 = i2 instanceof Float64Array ? i2 : new Float64Array(i2), c2 = u2.length, f2 = s2.length, h2 = Math.min(c2, f2);
    if (0 === c2 || c2 > 20) throw nW();
    if (0 === u2[0]) throw nv();
    if (0 === f2 || f2 > 20) throw nW();
    if (0 === s2[0]) throw nv();
    if (1 !== u2[0]) {
      for (let e11 = 0; e11 < f2; e11 += 1) s2[e11] /= u2[0];
      for (let e11 = 1; e11 < c2; e11 += 1) u2[e11] /= u2[0];
    }
    let d2 = nH(e10, l2, n10, n10);
    d2.channelCount = n10, d2.channelCountMode = r10, d2.channelInterpretation = o2;
    let p2 = [], y2 = [], g2 = [];
    for (let e11 = 0; e11 < n10; e11 += 1) {
      p2.push(0);
      let e12 = new Float32Array(32), t11 = new Float32Array(32);
      e12.fill(0), t11.fill(0), y2.push(e12), g2.push(t11);
    }
    d2.onaudioprocess = (e11) => {
      let t11 = e11.inputBuffer, n11 = e11.outputBuffer, r11 = t11.numberOfChannels;
      for (let e12 = 0; e12 < r11; e12 += 1) {
        let r12 = t11.getChannelData(e12), o3 = n11.getChannelData(e12);
        p2[e12] = nb(u2, c2, s2, f2, h2, y2[e12], g2[e12], p2[e12], 32, r12, o3);
      }
    };
    let v2 = e10.sampleRate / 2;
    return nq({ get bufferSize() {
      return l2;
    }, get channelCount() {
      return d2.channelCount;
    }, set channelCount(value) {
      d2.channelCount = value;
    }, get channelCountMode() {
      return d2.channelCountMode;
    }, set channelCountMode(value) {
      d2.channelCountMode = value;
    }, get channelInterpretation() {
      return d2.channelInterpretation;
    }, set channelInterpretation(value) {
      d2.channelInterpretation = value;
    }, get context() {
      return d2.context;
    }, get inputs() {
      return [d2];
    }, get numberOfInputs() {
      return d2.numberOfInputs;
    }, get numberOfOutputs() {
      return d2.numberOfOutputs;
    }, addEventListener: (...e11) => d2.addEventListener(e11[0], e11[1], e11[2]), dispatchEvent: (...e11) => d2.dispatchEvent(e11[0]), getFrequencyResponse(e11, t11, n11) {
      if (e11.length !== t11.length || t11.length !== n11.length) throw nm();
      let r11 = e11.length;
      for (let o3 = 0; o3 < r11; o3 += 1) {
        let r12 = -(e11[o3] / v2 * Math.PI), a3 = [Math.cos(r12), Math.sin(r12)], i3 = (function(e12, t12) {
          let n12 = t12[0] * t12[0] + t12[1] * t12[1];
          return [(e12[0] * t12[0] + e12[1] * t12[1]) / n12, (e12[1] * t12[0] - e12[0] * t12[1]) / n12];
        })(nF(s2, a3), nF(u2, a3));
        t11[o3] = Math.sqrt(i3[0] * i3[0] + i3[1] * i3[1]), n11[o3] = Math.atan2(i3[1], i3[0]);
      }
    }, removeEventListener: (...e11) => d2.removeEventListener(e11[0], e11[1], e11[2]) }, d2);
  }, (e10, t10, n10) => {
    if (void 0 === e10.createIIRFilter) return eu(e10, t10, n10);
    let r10 = e10.createIIRFilter(n10.feedforward, n10.feedback);
    return nE(r10, n10), r10;
  }), rW = (es = rd, ec = (e10, t10) => {
    let n10 = /* @__PURE__ */ new WeakMap(), r10 = null, o2 = (o3, a2) => __async(null, null, function* () {
      let i2 = null, l2 = t$(o3), u2 = tw(l2, a2);
      if (void 0 === a2.createIIRFilter ? i2 = rC(a2, { buffer: null, channelCount: 2, channelCountMode: "max", channelInterpretation: "speakers", loop: false, loopEnd: 0, loopStart: 0, playbackRate: 1 }) : u2 || (l2 = a2.createIIRFilter(t10, e10)), n10.set(a2, null === i2 ? l2 : i2), null !== i2) {
        if (null === r10) {
          if (null === ro) throw Error("Missing the native OfflineAudioContext constructor.");
          let n12 = new ro(o3.context.destination.channelCount, o3.context.length, a2.sampleRate);
          r10 = (() => __async(null, null, function* () {
            return yield rn(o3, n12, n12.destination), nk(yield rF(n12), a2, e10, t10);
          }))();
        }
        let n11 = yield r10;
        return i2.buffer = n11, i2.start(0), i2;
      }
      return yield rn(o3, a2, l2), l2;
    });
    return { render(e11, t11) {
      let r11 = n10.get(t11);
      return void 0 !== r11 ? Promise.resolve(r11) : o2(e11, t11);
    } };
  }, class extends es {
    constructor(e10, t10) {
      let n10 = rr(e10), r10 = ra(n10), o2 = __spreadValues(__spreadValues({}, nx), t10), a2 = rH(n10, r10 ? null : e10.baseLatency, o2);
      super(e10, false, a2, r10 ? ec(o2.feedback, o2.feedforward) : null), nw(a2), this._nativeIIRFilterNode = a2, rO(this, 1);
    }
    getFrequencyResponse(e10, t10, n10) {
      return this._nativeIIRFilterNode.getFrequencyResponse(e10, t10, n10);
    }
  }), rU = /* @__PURE__ */ new WeakMap(), rX = (ef = (e10, t10) => {
    let n10 = t10.listener, { forwardX: r10, forwardY: o2, forwardZ: a2, positionX: i2, positionY: l2, positionZ: u2, upX: s2, upY: c2, upZ: f2 } = void 0 === n10.forwardX ? (() => {
      let r11 = new Float32Array(1), o3 = rZ(t10, { channelCount: 1, channelCountMode: "explicit", channelInterpretation: "speakers", numberOfInputs: 9 }), a3 = ra(t10), i3 = false, l3 = [0, 0, -1, 0, 1, 0], u3 = [0, 0, 0], s3 = () => {
        if (i3) return;
        i3 = true;
        let e11 = nH(t10, 256, 9, 0);
        e11.onaudioprocess = ({ inputBuffer: e12 }) => {
          let t11 = [nK(e12, r11, 0), nK(e12, r11, 1), nK(e12, r11, 2), nK(e12, r11, 3), nK(e12, r11, 4), nK(e12, r11, 5)];
          t11.some((e13, t12) => e13 !== l3[t12]) && (n10.setOrientation(...t11), l3 = t11);
          let o4 = [nK(e12, r11, 6), nK(e12, r11, 7), nK(e12, r11, 8)];
          o4.some((e13, t12) => e13 !== u3[t12]) && (n10.setPosition(...o4), u3 = o4);
        }, o3.connect(e11);
      }, c3 = (e11) => (t11) => {
        t11 !== l3[e11] && (l3[e11] = t11, n10.setOrientation(...l3));
      }, f3 = (e11) => (t11) => {
        t11 !== u3[e11] && (u3[e11] = t11, n10.setPosition(...u3));
      }, h2 = (n11, r12, i4) => {
        var l4, u4, c4, f4, h3, d2, p2;
        let y2 = rN(t10, { channelCount: 1, channelCountMode: "explicit", channelInterpretation: "discrete", offset: r12 });
        y2.connect(o3, 0, n11), y2.start(), Object.defineProperty(y2.offset, "defaultValue", { get: () => r12 });
        let g2 = rE({ context: e10 }, a3, y2.offset, 34028234663852886e22, -34028234663852886e22);
        return n1(g2, "value", (e11) => () => e11.call(g2), (e11) => (t11) => {
          try {
            e11.call(g2, t11);
          } catch (e12) {
            if (9 !== e12.code) throw e12;
          }
          s3(), a3 && i4(t11);
        }), g2.cancelAndHoldAtTime = (l4 = g2.cancelAndHoldAtTime, a3 ? () => {
          throw nW();
        } : (...e11) => {
          let t11 = l4.apply(g2, e11);
          return s3(), t11;
        }), g2.cancelScheduledValues = (u4 = g2.cancelScheduledValues, a3 ? () => {
          throw nW();
        } : (...e11) => {
          let t11 = u4.apply(g2, e11);
          return s3(), t11;
        }), g2.exponentialRampToValueAtTime = (c4 = g2.exponentialRampToValueAtTime, a3 ? () => {
          throw nW();
        } : (...e11) => {
          let t11 = c4.apply(g2, e11);
          return s3(), t11;
        }), g2.linearRampToValueAtTime = (f4 = g2.linearRampToValueAtTime, a3 ? () => {
          throw nW();
        } : (...e11) => {
          let t11 = f4.apply(g2, e11);
          return s3(), t11;
        }), g2.setTargetAtTime = (h3 = g2.setTargetAtTime, a3 ? () => {
          throw nW();
        } : (...e11) => {
          let t11 = h3.apply(g2, e11);
          return s3(), t11;
        }), g2.setValueAtTime = (d2 = g2.setValueAtTime, a3 ? () => {
          throw nW();
        } : (...e11) => {
          let t11 = d2.apply(g2, e11);
          return s3(), t11;
        }), g2.setValueCurveAtTime = (p2 = g2.setValueCurveAtTime, a3 ? () => {
          throw nW();
        } : (...e11) => {
          let t11 = p2.apply(g2, e11);
          return s3(), t11;
        }), g2;
      };
      return { forwardX: h2(0, 0, c3(0)), forwardY: h2(1, 0, c3(1)), forwardZ: h2(2, -1, c3(2)), positionX: h2(6, 0, f3(0)), positionY: h2(7, 0, f3(1)), positionZ: h2(8, 0, f3(2)), upX: h2(3, 0, c3(3)), upY: h2(4, 1, c3(4)), upZ: h2(5, 0, c3(5)) };
    })() : n10;
    return { get forwardX() {
      return r10;
    }, get forwardY() {
      return o2;
    }, get forwardZ() {
      return a2;
    }, get positionX() {
      return i2;
    }, get positionY() {
      return l2;
    }, get positionZ() {
      return u2;
    }, get upX() {
      return s2;
    }, get upY() {
      return c2;
    }, get upZ() {
      return f2;
    } };
  }, eh = rl, class extends eh {
    constructor(e10, t10) {
      super(e10), this._nativeContext = e10, e9.set(this, e10), ra(e10) && rU.set(e10, /* @__PURE__ */ new Set()), this._destination = new rT(this, t10), this._listener = ef(this, e10), this._onstatechange = null;
    }
    get currentTime() {
      return this._nativeContext.currentTime;
    }
    get destination() {
      return this._destination;
    }
    get listener() {
      return this._listener;
    }
    get onstatechange() {
      return this._onstatechange;
    }
    set onstatechange(e10) {
      let t10 = "function" == typeof e10 ? n6(this, e10) : null;
      this._nativeContext.onstatechange = t10;
      let n10 = this._nativeContext.onstatechange;
      this._onstatechange = null !== n10 && n10 === t10 ? e10 : n10;
    }
    get sampleRate() {
      return this._nativeContext.sampleRate;
    }
    get state() {
      return this._nativeContext.state;
    }
  }), r$ = (e10, t10) => {
    let n10 = e10.createOscillator();
    return nE(n10, t10), nO(n10, t10, "detune"), nO(n10, t10, "frequency"), void 0 !== t10.periodicWave ? n10.setPeriodicWave(t10.periodicWave) : nA(n10, t10, "type"), n7(n2, () => n2(e10)) || nI(n10), n7(n4, () => n4(e10)) || n3(n10, e10), n7(n5, () => n5(e10)) || nZ(n10), rb(e10, n10), n10;
  }, rY = (ed = rd, ep = () => {
    let e10 = /* @__PURE__ */ new WeakMap(), t10 = null, n10 = null, r10 = null, o2 = (o3, a2) => __async(null, null, function* () {
      let i2 = t$(o3), l2 = tw(i2, a2);
      return l2 || (i2 = r$(a2, { channelCount: i2.channelCount, channelCountMode: i2.channelCountMode, channelInterpretation: i2.channelInterpretation, detune: i2.detune.value, frequency: i2.frequency.value, periodicWave: null === t10 ? void 0 : t10, type: i2.type }), null !== n10 && i2.start(n10), null !== r10 && i2.stop(r10)), e10.set(a2, i2), l2 ? (yield rM(a2, o3.detune, i2.detune), yield rM(a2, o3.frequency, i2.frequency)) : (yield rA(a2, o3.detune, i2.detune), yield rA(a2, o3.frequency, i2.frequency)), yield rn(o3, a2, i2), i2;
    });
    return { set periodicWave(value) {
      t10 = value;
    }, set start(value) {
      n10 = value;
    }, set stop(value) {
      r10 = value;
    }, render(t11, n11) {
      let r11 = e10.get(n11);
      return void 0 !== r11 ? Promise.resolve(r11) : o2(t11, n11);
    } };
  }, class extends ed {
    constructor(e10, t10) {
      let n10 = rr(e10), r10 = __spreadValues(__spreadValues({}, nX), t10), o2 = r$(n10, r10), a2 = ra(n10), i2 = a2 ? ep() : null, l2 = e10.sampleRate / 2;
      super(e10, false, o2, i2), this._detune = rE(this, a2, o2.detune, 153600, -153600), this._frequency = rE(this, a2, o2.frequency, l2, -l2), this._nativeOscillatorNode = o2, this._onended = null, this._oscillatorNodeRenderer = i2, null !== this._oscillatorNodeRenderer && void 0 !== r10.periodicWave && (this._oscillatorNodeRenderer.periodicWave = r10.periodicWave);
    }
    get detune() {
      return this._detune;
    }
    get frequency() {
      return this._frequency;
    }
    get onended() {
      return this._onended;
    }
    set onended(e10) {
      let t10 = "function" == typeof e10 ? n6(this, e10) : null;
      this._nativeOscillatorNode.onended = t10;
      let n10 = this._nativeOscillatorNode.onended;
      this._onended = null !== n10 && n10 === t10 ? e10 : n10;
    }
    get type() {
      return this._nativeOscillatorNode.type;
    }
    set type(e10) {
      this._nativeOscillatorNode.type = e10, null !== this._oscillatorNodeRenderer && (this._oscillatorNodeRenderer.periodicWave = null);
    }
    setPeriodicWave(e10) {
      this._nativeOscillatorNode.setPeriodicWave(e10), null !== this._oscillatorNodeRenderer && (this._oscillatorNodeRenderer.periodicWave = e10);
    }
    start(e10 = 0) {
      if (this._nativeOscillatorNode.start(e10), null !== this._oscillatorNodeRenderer && (this._oscillatorNodeRenderer.start = e10), "closed" !== this.context.state) {
        tp(this);
        let e11 = () => {
          this._nativeOscillatorNode.removeEventListener("ended", e11), tC(this) && tg(this);
        };
        this._nativeOscillatorNode.addEventListener("ended", e11);
      }
    }
    stop(e10 = 0) {
      this._nativeOscillatorNode.stop(e10), null !== this._oscillatorNodeRenderer && (this._oscillatorNodeRenderer.stop = e10);
    }
  }), rQ = (e10, t10) => {
    let n10 = rC(e10, { buffer: null, channelCount: 2, channelCountMode: "max", channelInterpretation: "speakers", loop: false, loopEnd: 0, loopStart: 0, playbackRate: 1 }), r10 = e10.createBuffer(1, 2, 44100);
    return n10.buffer = r10, n10.loop = true, n10.connect(t10), n10.start(), () => {
      n10.stop(), n10.disconnect(t10);
    };
  }, rG = (ey = (e10, _c) => {
    var _d = _c, { curve: t10, oversample: n10 } = _d, r10 = __objRest(_d, ["curve", "oversample"]);
    let o2 = e10.createWaveShaper(), a2 = e10.createWaveShaper();
    nE(o2, r10), nE(a2, r10);
    let i2 = nj(e10, __spreadProps(__spreadValues({}, r10), { gain: 1 })), l2 = nj(e10, __spreadProps(__spreadValues({}, r10), { gain: -1 })), u2 = nj(e10, __spreadProps(__spreadValues({}, r10), { gain: 1 })), s2 = nj(e10, __spreadProps(__spreadValues({}, r10), { gain: -1 })), c2 = null, f2 = false, h2 = null, d2 = { get bufferSize() {
      return;
    }, get channelCount() {
      return o2.channelCount;
    }, set channelCount(value) {
      i2.channelCount = value, l2.channelCount = value, o2.channelCount = value, u2.channelCount = value, a2.channelCount = value, s2.channelCount = value;
    }, get channelCountMode() {
      return o2.channelCountMode;
    }, set channelCountMode(value) {
      i2.channelCountMode = value, l2.channelCountMode = value, o2.channelCountMode = value, u2.channelCountMode = value, a2.channelCountMode = value, s2.channelCountMode = value;
    }, get channelInterpretation() {
      return o2.channelInterpretation;
    }, set channelInterpretation(value) {
      i2.channelInterpretation = value, l2.channelInterpretation = value, o2.channelInterpretation = value, u2.channelInterpretation = value, a2.channelInterpretation = value, s2.channelInterpretation = value;
    }, get context() {
      return o2.context;
    }, get curve() {
      return h2;
    }, set curve(value) {
      if (null !== value && value.length < 2) throw nv();
      if (null === value) o2.curve = value, a2.curve = value;
      else {
        let e11 = value.length, t11 = new Float32Array(e11 + 2 - e11 % 2), n11 = new Float32Array(e11 + 2 - e11 % 2);
        t11[0] = value[0], n11[0] = -value[e11 - 1];
        let r11 = Math.ceil((e11 + 1) / 2), i3 = (e11 + 1) / 2 - 1;
        for (let o3 = 1; o3 < r11; o3 += 1) {
          let a3 = o3 / r11 * i3, l3 = Math.floor(a3), u3 = Math.ceil(a3);
          t11[o3] = l3 === u3 ? value[l3] : (1 - (a3 - l3)) * value[l3] + (1 - (u3 - a3)) * value[u3], n11[o3] = l3 === u3 ? -value[e11 - 1 - l3] : -((1 - (a3 - l3)) * value[e11 - 1 - l3]) - (1 - (u3 - a3)) * value[e11 - 1 - u3];
        }
        t11[r11] = e11 % 2 == 1 ? value[r11 - 1] : (value[r11 - 2] + value[r11 - 1]) / 2, o2.curve = t11, a2.curve = n11;
      }
      h2 = value, f2 && (nJ(h2) && null === c2 ? c2 = rQ(e10, i2) : null !== c2 && (c2(), c2 = null));
    }, get inputs() {
      return [i2];
    }, get numberOfInputs() {
      return o2.numberOfInputs;
    }, get numberOfOutputs() {
      return o2.numberOfOutputs;
    }, get oversample() {
      return o2.oversample;
    }, set oversample(value) {
      o2.oversample = value, a2.oversample = value;
    }, addEventListener: (...e11) => i2.addEventListener(e11[0], e11[1], e11[2]), dispatchEvent: (...e11) => i2.dispatchEvent(e11[0]), removeEventListener: (...e11) => i2.removeEventListener(e11[0], e11[1], e11[2]) };
    return null !== t10 && (d2.curve = t10 instanceof Float32Array ? t10 : new Float32Array(t10)), n10 !== d2.oversample && (d2.oversample = n10), rI(nq(d2, u2), () => {
      i2.connect(o2).connect(u2), i2.connect(l2).connect(a2).connect(s2).connect(u2), f2 = true, nJ(h2) && (c2 = rQ(e10, i2));
    }, () => {
      i2.disconnect(o2), o2.disconnect(u2), i2.disconnect(l2), l2.disconnect(a2), a2.disconnect(s2), s2.disconnect(u2), f2 = false, null !== c2 && (c2(), c2 = null);
    });
  }, (e10, t10) => {
    let n10 = e10.createWaveShaper();
    if (null !== ru && "webkitAudioContext" === ru.name && void 0 === e10.createGain().gain.automationRate) return ey(e10, t10);
    nE(n10, t10);
    let r10 = null === t10.curve || t10.curve instanceof Float32Array ? t10.curve : new Float32Array(t10.curve);
    if (null !== r10 && r10.length < 2) throw nv();
    nA(n10, { curve: r10 }, "curve"), nA(n10, t10, "oversample");
    let o2 = null, a2 = false;
    return n1(n10, "curve", (e11) => () => e11.call(n10), (t11) => (r11) => (t11.call(n10, r11), a2 && (nJ(r11) && null === o2 ? o2 = rQ(e10, n10) : nJ(r11) || null === o2 || (o2(), o2 = null)), r11)), rI(n10, () => {
      a2 = true, nJ(n10.curve) && (o2 = rQ(e10, n10));
    }, () => {
      a2 = false, null !== o2 && (o2(), o2 = null);
    });
  }), rK = (eg = (e10, _e) => {
    var _f = _e, { coneInnerAngle: t10, coneOuterAngle: n10, coneOuterGain: r10, distanceModel: o2, maxDistance: a2, orientationX: i2, orientationY: l2, orientationZ: u2, panningModel: s2, positionX: c2, positionY: f2, positionZ: h2, refDistance: d2, rolloffFactor: p2 } = _f, y2 = __objRest(_f, ["coneInnerAngle", "coneOuterAngle", "coneOuterGain", "distanceModel", "maxDistance", "orientationX", "orientationY", "orientationZ", "panningModel", "positionX", "positionY", "positionZ", "refDistance", "rolloffFactor"]);
    let g2 = e10.createPanner();
    if (y2.channelCount > 2 || "max" === y2.channelCountMode) throw nW();
    nE(g2, y2);
    let v2 = { channelCount: 1, channelCountMode: "explicit", channelInterpretation: "discrete" }, m2 = rZ(e10, __spreadProps(__spreadValues({}, v2), { channelInterpretation: "speakers", numberOfInputs: 6 })), w2 = nj(e10, __spreadProps(__spreadValues({}, y2), { gain: 1 })), x2 = nj(e10, __spreadProps(__spreadValues({}, v2), { gain: 1 })), b2 = nj(e10, __spreadProps(__spreadValues({}, v2), { gain: 0 })), k2 = nj(e10, __spreadProps(__spreadValues({}, v2), { gain: 0 })), M2 = nj(e10, __spreadProps(__spreadValues({}, v2), { gain: 0 })), C2 = nj(e10, __spreadProps(__spreadValues({}, v2), { gain: 0 })), A2 = nj(e10, __spreadProps(__spreadValues({}, v2), { gain: 0 })), E2 = nH(e10, 256, 6, 1), T2 = rG(e10, __spreadProps(__spreadValues({}, v2), { curve: new Float32Array([1, 1]), oversample: "none" })), O2 = [i2, l2, u2], S2 = [c2, f2, h2], I2 = new Float32Array(1);
    E2.onaudioprocess = ({ inputBuffer: e11 }) => {
      let t11 = [nK(e11, I2, 0), nK(e11, I2, 1), nK(e11, I2, 2)];
      t11.some((e12, t12) => e12 !== O2[t12]) && (g2.setOrientation(...t11), O2 = t11);
      let n11 = [nK(e11, I2, 3), nK(e11, I2, 4), nK(e11, I2, 5)];
      n11.some((e12, t12) => e12 !== S2[t12]) && (g2.setPosition(...n11), S2 = n11);
    }, Object.defineProperty(b2.gain, "defaultValue", { get: () => 0 }), Object.defineProperty(k2.gain, "defaultValue", { get: () => 0 }), Object.defineProperty(M2.gain, "defaultValue", { get: () => 0 }), Object.defineProperty(C2.gain, "defaultValue", { get: () => 0 }), Object.defineProperty(A2.gain, "defaultValue", { get: () => 0 });
    let Z2 = { get bufferSize() {
      return;
    }, get channelCount() {
      return g2.channelCount;
    }, set channelCount(value) {
      if (value > 2) throw nW();
      w2.channelCount = value, g2.channelCount = value;
    }, get channelCountMode() {
      return g2.channelCountMode;
    }, set channelCountMode(value) {
      if ("max" === value) throw nW();
      w2.channelCountMode = value, g2.channelCountMode = value;
    }, get channelInterpretation() {
      return g2.channelInterpretation;
    }, set channelInterpretation(value) {
      w2.channelInterpretation = value, g2.channelInterpretation = value;
    }, get coneInnerAngle() {
      return g2.coneInnerAngle;
    }, set coneInnerAngle(value) {
      g2.coneInnerAngle = value;
    }, get coneOuterAngle() {
      return g2.coneOuterAngle;
    }, set coneOuterAngle(value) {
      g2.coneOuterAngle = value;
    }, get coneOuterGain() {
      return g2.coneOuterGain;
    }, set coneOuterGain(value) {
      if (value < 0 || value > 1) throw nv();
      g2.coneOuterGain = value;
    }, get context() {
      return g2.context;
    }, get distanceModel() {
      return g2.distanceModel;
    }, set distanceModel(value) {
      g2.distanceModel = value;
    }, get inputs() {
      return [w2];
    }, get maxDistance() {
      return g2.maxDistance;
    }, set maxDistance(value) {
      if (value < 0) throw RangeError();
      g2.maxDistance = value;
    }, get numberOfInputs() {
      return g2.numberOfInputs;
    }, get numberOfOutputs() {
      return g2.numberOfOutputs;
    }, get orientationX() {
      return x2.gain;
    }, get orientationY() {
      return b2.gain;
    }, get orientationZ() {
      return k2.gain;
    }, get panningModel() {
      return g2.panningModel;
    }, set panningModel(value) {
      g2.panningModel = value;
    }, get positionX() {
      return M2.gain;
    }, get positionY() {
      return C2.gain;
    }, get positionZ() {
      return A2.gain;
    }, get refDistance() {
      return g2.refDistance;
    }, set refDistance(value) {
      if (value < 0) throw RangeError();
      g2.refDistance = value;
    }, get rolloffFactor() {
      return g2.rolloffFactor;
    }, set rolloffFactor(value) {
      if (value < 0) throw RangeError();
      g2.rolloffFactor = value;
    }, addEventListener: (...e11) => w2.addEventListener(e11[0], e11[1], e11[2]), dispatchEvent: (...e11) => w2.dispatchEvent(e11[0]), removeEventListener: (...e11) => w2.removeEventListener(e11[0], e11[1], e11[2]) };
    return t10 !== Z2.coneInnerAngle && (Z2.coneInnerAngle = t10), n10 !== Z2.coneOuterAngle && (Z2.coneOuterAngle = n10), r10 !== Z2.coneOuterGain && (Z2.coneOuterGain = r10), o2 !== Z2.distanceModel && (Z2.distanceModel = o2), a2 !== Z2.maxDistance && (Z2.maxDistance = a2), i2 !== Z2.orientationX.value && (Z2.orientationX.value = i2), l2 !== Z2.orientationY.value && (Z2.orientationY.value = l2), u2 !== Z2.orientationZ.value && (Z2.orientationZ.value = u2), s2 !== Z2.panningModel && (Z2.panningModel = s2), c2 !== Z2.positionX.value && (Z2.positionX.value = c2), f2 !== Z2.positionY.value && (Z2.positionY.value = f2), h2 !== Z2.positionZ.value && (Z2.positionZ.value = h2), d2 !== Z2.refDistance && (Z2.refDistance = d2), p2 !== Z2.rolloffFactor && (Z2.rolloffFactor = p2), (1 !== O2[0] || 0 !== O2[1] || 0 !== O2[2]) && g2.setOrientation(...O2), (0 !== S2[0] || 0 !== S2[1] || 0 !== S2[2]) && g2.setPosition(...S2), rI(nq(Z2, g2), () => {
      w2.connect(g2), tj(w2, T2, 0, 0), T2.connect(x2).connect(m2, 0, 0), T2.connect(b2).connect(m2, 0, 1), T2.connect(k2).connect(m2, 0, 2), T2.connect(M2).connect(m2, 0, 3), T2.connect(C2).connect(m2, 0, 4), T2.connect(A2).connect(m2, 0, 5), m2.connect(E2).connect(e10.destination);
    }, () => {
      w2.disconnect(g2), tX(w2, T2, 0, 0), T2.disconnect(x2), x2.disconnect(m2), T2.disconnect(b2), b2.disconnect(m2), T2.disconnect(k2), k2.disconnect(m2), T2.disconnect(M2), M2.disconnect(m2), T2.disconnect(C2), C2.disconnect(m2), T2.disconnect(A2), A2.disconnect(m2), m2.disconnect(E2), E2.disconnect(e10.destination);
    });
  }, (e10, t10) => {
    let n10 = e10.createPanner();
    return void 0 === n10.orientationX ? eg(e10, t10) : (nE(n10, t10), nO(n10, t10, "orientationX"), nO(n10, t10, "orientationY"), nO(n10, t10, "orientationZ"), nO(n10, t10, "positionX"), nO(n10, t10, "positionY"), nO(n10, t10, "positionZ"), nA(n10, t10, "coneInnerAngle"), nA(n10, t10, "coneOuterAngle"), nA(n10, t10, "coneOuterGain"), nA(n10, t10, "distanceModel"), nA(n10, t10, "maxDistance"), nA(n10, t10, "panningModel"), nA(n10, t10, "refDistance"), nA(n10, t10, "rolloffFactor"), n10);
  }), rJ = (ev = rd, em = () => {
    let e10 = /* @__PURE__ */ new WeakMap(), t10 = null, n10 = (n11, r10) => __async(null, null, function* () {
      let o2 = null, a2 = t$(n11), i2 = { channelCount: a2.channelCount, channelCountMode: a2.channelCountMode, channelInterpretation: a2.channelInterpretation }, l2 = __spreadProps(__spreadValues({}, i2), { coneInnerAngle: a2.coneInnerAngle, coneOuterAngle: a2.coneOuterAngle, coneOuterGain: a2.coneOuterGain, distanceModel: a2.distanceModel, maxDistance: a2.maxDistance, panningModel: a2.panningModel, refDistance: a2.refDistance, rolloffFactor: a2.rolloffFactor }), u2 = tw(a2, r10);
      if ("bufferSize" in a2 ? o2 = nj(r10, __spreadProps(__spreadValues({}, i2), { gain: 1 })) : u2 || (a2 = rK(r10, __spreadProps(__spreadValues({}, l2), { orientationX: a2.orientationX.value, orientationY: a2.orientationY.value, orientationZ: a2.orientationZ.value, positionX: a2.positionX.value, positionY: a2.positionY.value, positionZ: a2.positionZ.value }))), e10.set(r10, null === o2 ? a2 : o2), null !== o2) {
        if (null === t10) {
          if (null === ro) throw Error("Missing the native OfflineAudioContext constructor.");
          let e12 = new ro(6, n11.context.length, r10.sampleRate), o3 = rZ(e12, { channelCount: 1, channelCountMode: "explicit", channelInterpretation: "speakers", numberOfInputs: 6 });
          o3.connect(e12.destination), t10 = (() => __async(null, null, function* () {
            let t11 = yield Promise.all([n11.orientationX, n11.orientationY, n11.orientationZ, n11.positionX, n11.positionY, n11.positionZ].map((t12, n12) => __async(null, null, function* () {
              let r11 = rN(e12, { channelCount: 1, channelCountMode: "explicit", channelInterpretation: "discrete", offset: 0 === n12 ? 1 : 0 });
              return yield rA(e12, t12, r11.offset), r11;
            })));
            for (let e13 = 0; e13 < 6; e13 += 1) t11[e13].connect(o3, 0, e13), t11[e13].start(0);
            return rF(e12);
          }))();
        }
        let e11 = yield t10, a3 = nj(r10, __spreadProps(__spreadValues({}, i2), { gain: 1 }));
        yield rn(n11, r10, a3);
        let u3 = [];
        for (let t11 = 0; t11 < e11.numberOfChannels; t11 += 1) u3.push(e11.getChannelData(t11));
        let s2 = [u3[0][0], u3[1][0], u3[2][0]], c2 = [u3[3][0], u3[4][0], u3[5][0]], f2 = nj(r10, __spreadProps(__spreadValues({}, i2), { gain: 1 })), h2 = rK(r10, __spreadProps(__spreadValues({}, l2), { orientationX: s2[0], orientationY: s2[1], orientationZ: s2[2], positionX: c2[0], positionY: c2[1], positionZ: c2[2] }));
        a3.connect(f2).connect(h2.inputs[0]), h2.connect(o2);
        for (let t11 = 128; t11 < e11.length; t11 += 128) {
          let e12 = [u3[0][t11], u3[1][t11], u3[2][t11]], n12 = [u3[3][t11], u3[4][t11], u3[5][t11]];
          if (e12.some((e13, t12) => e13 !== s2[t12]) || n12.some((e13, t12) => e13 !== c2[t12])) {
            s2 = e12, c2 = n12;
            let u4 = t11 / r10.sampleRate;
            f2.gain.setValueAtTime(0, u4), f2 = nj(r10, __spreadProps(__spreadValues({}, i2), { gain: 0 })), h2 = rK(r10, __spreadProps(__spreadValues({}, l2), { orientationX: s2[0], orientationY: s2[1], orientationZ: s2[2], positionX: c2[0], positionY: c2[1], positionZ: c2[2] })), f2.gain.setValueAtTime(1, u4), a3.connect(f2).connect(h2.inputs[0]), h2.connect(o2);
          }
        }
        return o2;
      }
      return u2 ? (yield rM(r10, n11.orientationX, a2.orientationX), yield rM(r10, n11.orientationY, a2.orientationY), yield rM(r10, n11.orientationZ, a2.orientationZ), yield rM(r10, n11.positionX, a2.positionX), yield rM(r10, n11.positionY, a2.positionY), yield rM(r10, n11.positionZ, a2.positionZ)) : (yield rA(r10, n11.orientationX, a2.orientationX), yield rA(r10, n11.orientationY, a2.orientationY), yield rA(r10, n11.orientationZ, a2.orientationZ), yield rA(r10, n11.positionX, a2.positionX), yield rA(r10, n11.positionY, a2.positionY), yield rA(r10, n11.positionZ, a2.positionZ)), tV(a2) ? yield rn(n11, r10, a2.inputs[0]) : yield rn(n11, r10, a2), a2;
    });
    return { render(t11, r10) {
      let o2 = e10.get(r10);
      return void 0 !== o2 ? Promise.resolve(o2) : n10(t11, r10);
    } };
  }, class extends ev {
    constructor(e10, t10) {
      let n10 = rr(e10), r10 = rK(n10, __spreadValues(__spreadValues({}, n$), t10)), o2 = ra(n10);
      super(e10, false, r10, o2 ? em() : null), this._nativePannerNode = r10, this._orientationX = rE(this, o2, r10.orientationX, 34028234663852886e22, -34028234663852886e22), this._orientationY = rE(this, o2, r10.orientationY, 34028234663852886e22, -34028234663852886e22), this._orientationZ = rE(this, o2, r10.orientationZ, 34028234663852886e22, -34028234663852886e22), this._positionX = rE(this, o2, r10.positionX, 34028234663852886e22, -34028234663852886e22), this._positionY = rE(this, o2, r10.positionY, 34028234663852886e22, -34028234663852886e22), this._positionZ = rE(this, o2, r10.positionZ, 34028234663852886e22, -34028234663852886e22), rO(this, 1);
    }
    get coneInnerAngle() {
      return this._nativePannerNode.coneInnerAngle;
    }
    set coneInnerAngle(e10) {
      this._nativePannerNode.coneInnerAngle = e10;
    }
    get coneOuterAngle() {
      return this._nativePannerNode.coneOuterAngle;
    }
    set coneOuterAngle(e10) {
      this._nativePannerNode.coneOuterAngle = e10;
    }
    get coneOuterGain() {
      return this._nativePannerNode.coneOuterGain;
    }
    set coneOuterGain(e10) {
      this._nativePannerNode.coneOuterGain = e10;
    }
    get distanceModel() {
      return this._nativePannerNode.distanceModel;
    }
    set distanceModel(e10) {
      this._nativePannerNode.distanceModel = e10;
    }
    get maxDistance() {
      return this._nativePannerNode.maxDistance;
    }
    set maxDistance(e10) {
      this._nativePannerNode.maxDistance = e10;
    }
    get orientationX() {
      return this._orientationX;
    }
    get orientationY() {
      return this._orientationY;
    }
    get orientationZ() {
      return this._orientationZ;
    }
    get panningModel() {
      return this._nativePannerNode.panningModel;
    }
    set panningModel(e10) {
      this._nativePannerNode.panningModel = e10;
    }
    get positionX() {
      return this._positionX;
    }
    get positionY() {
      return this._positionY;
    }
    get positionZ() {
      return this._positionZ;
    }
    get refDistance() {
      return this._nativePannerNode.refDistance;
    }
    set refDistance(e10) {
      this._nativePannerNode.refDistance = e10;
    }
    get rolloffFactor() {
      return this._nativePannerNode.rolloffFactor;
    }
    set rolloffFactor(e10) {
      this._nativePannerNode.rolloffFactor = e10;
    }
  }), r1 = (ew = (e10, { disableNormalization: t10, imag: n10, real: r10 }) => {
    let o2 = n10 instanceof Float32Array ? n10 : new Float32Array(n10), a2 = r10 instanceof Float32Array ? r10 : new Float32Array(r10), i2 = e10.createPeriodicWave(a2, o2, { disableNormalization: t10 });
    if (Array.from(n10).length < 2) throw tb();
    return i2;
  }, ex = /* @__PURE__ */ new WeakSet(), eb = (e10) => {
    let { imag: t10, real: n10 } = e10;
    return void 0 === t10 ? void 0 === n10 ? __spreadProps(__spreadValues({}, e10), { imag: [0, 0], real: [0, 0] }) : __spreadProps(__spreadValues({}, e10), { imag: Array.from(n10, () => 0), real: n10 }) : void 0 === n10 ? __spreadProps(__spreadValues({}, e10), { imag: t10, real: Array.from(t10, () => 0) }) : __spreadProps(__spreadValues({}, e10), { imag: t10, real: n10 });
  }, class e10 {
    constructor(e11, t10) {
      let n10 = ew(rr(e11), eb(__spreadValues(__spreadValues({}, nY), t10)));
      return ex.add(n10), n10;
    }
    static [Symbol.hasInstance](t10) {
      return null !== t10 && "object" == typeof t10 && Object.getPrototypeOf(t10) === e10.prototype || ex.has(t10);
    }
  }), r0 = (ek = ((e10, t10, n10, r10, o2, a2) => {
    let i2 = new Float32Array([1, 1]), l2 = Math.PI / 2, u2 = { channelCount: 1, channelCountMode: "explicit", channelInterpretation: "discrete" }, s2 = __spreadProps(__spreadValues({}, u2), { oversample: "none" }), c2 = (e11, t11, o3, a3) => {
      let c3 = new Float32Array(16385), f3 = new Float32Array(16385);
      for (let e12 = 0; e12 < 16385; e12 += 1) {
        let t12 = e12 / 16384 * l2;
        c3[e12] = Math.cos(t12), f3[e12] = Math.sin(t12);
      }
      let h3 = n10(e11, __spreadProps(__spreadValues({}, u2), { gain: 0 })), d2 = r10(e11, __spreadProps(__spreadValues({}, s2), { curve: c3 })), p2 = r10(e11, __spreadProps(__spreadValues({}, s2), { curve: i2 })), y2 = n10(e11, __spreadProps(__spreadValues({}, u2), { gain: 0 })), g2 = r10(e11, __spreadProps(__spreadValues({}, s2), { curve: f3 }));
      return { connectGraph() {
        t11.connect(h3), t11.connect(void 0 === p2.inputs ? p2 : p2.inputs[0]), t11.connect(y2), p2.connect(o3), o3.connect(void 0 === d2.inputs ? d2 : d2.inputs[0]), o3.connect(void 0 === g2.inputs ? g2 : g2.inputs[0]), d2.connect(h3.gain), g2.connect(y2.gain), h3.connect(a3, 0, 0), y2.connect(a3, 0, 1);
      }, disconnectGraph() {
        t11.disconnect(h3), t11.disconnect(void 0 === p2.inputs ? p2 : p2.inputs[0]), t11.disconnect(y2), p2.disconnect(o3), o3.disconnect(void 0 === d2.inputs ? d2 : d2.inputs[0]), o3.disconnect(void 0 === g2.inputs ? g2 : g2.inputs[0]), d2.disconnect(h3.gain), g2.disconnect(y2.gain), h3.disconnect(a3, 0, 0), y2.disconnect(a3, 0, 1);
      } };
    }, f2 = (e11, o3, a3, c3) => {
      let f3 = new Float32Array(16385), h3 = new Float32Array(16385), d2 = new Float32Array(16385), p2 = new Float32Array(16385), y2 = Math.floor(8192.5);
      for (let e12 = 0; e12 < 16385; e12 += 1) if (e12 > y2) {
        let t11 = (e12 - y2) / (16384 - y2) * l2;
        f3[e12] = Math.cos(t11), h3[e12] = Math.sin(t11), d2[e12] = 0, p2[e12] = 1;
      } else {
        let t11 = e12 / (16384 - y2) * l2;
        f3[e12] = 1, h3[e12] = 0, d2[e12] = Math.cos(t11), p2[e12] = Math.sin(t11);
      }
      let g2 = t10(e11, { channelCount: 2, channelCountMode: "explicit", channelInterpretation: "discrete", numberOfOutputs: 2 }), v2 = n10(e11, __spreadProps(__spreadValues({}, u2), { gain: 0 })), m2 = r10(e11, __spreadProps(__spreadValues({}, s2), { curve: f3 })), w2 = n10(e11, __spreadProps(__spreadValues({}, u2), { gain: 0 })), x2 = r10(e11, __spreadProps(__spreadValues({}, s2), { curve: h3 })), b2 = r10(e11, __spreadProps(__spreadValues({}, s2), { curve: i2 })), k2 = n10(e11, __spreadProps(__spreadValues({}, u2), { gain: 0 })), M2 = r10(e11, __spreadProps(__spreadValues({}, s2), { curve: d2 })), C2 = n10(e11, __spreadProps(__spreadValues({}, u2), { gain: 0 })), A2 = r10(e11, __spreadProps(__spreadValues({}, s2), { curve: p2 }));
      return { connectGraph() {
        o3.connect(g2), o3.connect(void 0 === b2.inputs ? b2 : b2.inputs[0]), g2.connect(v2, 0), g2.connect(w2, 0), g2.connect(k2, 1), g2.connect(C2, 1), b2.connect(a3), a3.connect(void 0 === m2.inputs ? m2 : m2.inputs[0]), a3.connect(void 0 === x2.inputs ? x2 : x2.inputs[0]), a3.connect(void 0 === M2.inputs ? M2 : M2.inputs[0]), a3.connect(void 0 === A2.inputs ? A2 : A2.inputs[0]), m2.connect(v2.gain), x2.connect(w2.gain), M2.connect(k2.gain), A2.connect(C2.gain), v2.connect(c3, 0, 0), k2.connect(c3, 0, 0), w2.connect(c3, 0, 1), C2.connect(c3, 0, 1);
      }, disconnectGraph() {
        o3.disconnect(g2), o3.disconnect(void 0 === b2.inputs ? b2 : b2.inputs[0]), g2.disconnect(v2, 0), g2.disconnect(w2, 0), g2.disconnect(k2, 1), g2.disconnect(C2, 1), b2.disconnect(a3), a3.disconnect(void 0 === m2.inputs ? m2 : m2.inputs[0]), a3.disconnect(void 0 === x2.inputs ? x2 : x2.inputs[0]), a3.disconnect(void 0 === M2.inputs ? M2 : M2.inputs[0]), a3.disconnect(void 0 === A2.inputs ? A2 : A2.inputs[0]), m2.disconnect(v2.gain), x2.disconnect(w2.gain), M2.disconnect(k2.gain), A2.disconnect(C2.gain), v2.disconnect(c3, 0, 0), k2.disconnect(c3, 0, 0), w2.disconnect(c3, 0, 1), C2.disconnect(c3, 0, 1);
      } };
    }, h2 = (e11, t11, n11, r11, a3) => {
      if (1 === t11) return c2(e11, n11, r11, a3);
      if (2 === t11) return f2(e11, n11, r11, a3);
      throw o2();
    };
    return (t11, _a) => {
      var _b = _a, { channelCount: r11, channelCountMode: i3, pan: l3 } = _b, u3 = __objRest(_b, ["channelCount", "channelCountMode", "pan"]);
      if ("max" === i3) throw o2();
      let s3 = e10(t11, __spreadProps(__spreadValues({}, u3), { channelCount: 1, channelCountMode: i3, numberOfInputs: 2 })), c3 = n10(t11, __spreadProps(__spreadValues({}, u3), { channelCount: r11, channelCountMode: i3, gain: 1 })), f3 = n10(t11, { channelCount: 1, channelCountMode: "explicit", channelInterpretation: "discrete", gain: l3 }), { connectGraph: d2, disconnectGraph: p2 } = h2(t11, r11, c3, f3, s3);
      Object.defineProperty(f3.gain, "defaultValue", { get: () => 0 }), Object.defineProperty(f3.gain, "maxValue", { get: () => 1 }), Object.defineProperty(f3.gain, "minValue", { get: () => -1 });
      let y2 = false;
      return a2(nq({ get bufferSize() {
        return;
      }, get channelCount() {
        return c3.channelCount;
      }, set channelCount(value) {
        c3.channelCount !== value && (y2 && p2(), { connectGraph: d2, disconnectGraph: p2 } = h2(t11, value, c3, f3, s3), y2 && d2()), c3.channelCount = value;
      }, get channelCountMode() {
        return c3.channelCountMode;
      }, set channelCountMode(value) {
        if ("clamped-max" === value || "max" === value) throw o2();
        c3.channelCountMode = value;
      }, get channelInterpretation() {
        return c3.channelInterpretation;
      }, set channelInterpretation(value) {
        c3.channelInterpretation = value;
      }, get context() {
        return c3.context;
      }, get inputs() {
        return [c3];
      }, get numberOfInputs() {
        return c3.numberOfInputs;
      }, get numberOfOutputs() {
        return c3.numberOfOutputs;
      }, get pan() {
        return f3.gain;
      }, addEventListener: (...e11) => c3.addEventListener(e11[0], e11[1], e11[2]), dispatchEvent: (...e11) => c3.dispatchEvent(e11[0]), removeEventListener: (...e11) => c3.removeEventListener(e11[0], e11[1], e11[2]) }, s3), () => {
        d2(), y2 = true;
      }, () => {
        p2(), y2 = false;
      });
    };
  })(rZ, nz, nj, rG, nW, rI), (e10, t10) => {
    let n10 = t10.channelCountMode;
    if ("clamped-max" === n10) throw nW();
    if (void 0 === e10.createStereoPanner) return ek(e10, t10);
    let r10 = e10.createStereoPanner();
    return nE(r10, t10), nO(r10, t10, "pan"), Object.defineProperty(r10, "channelCountMode", { get: () => n10, set: (e11) => {
      if (e11 !== n10) throw nW();
    } }), r10;
  }), r2 = (eM = rd, eC = () => {
    let e10 = /* @__PURE__ */ new WeakMap(), t10 = (t11, n10) => __async(null, null, function* () {
      let r10 = t$(t11), o2 = tw(r10, n10);
      return o2 || (r10 = r0(n10, { channelCount: r10.channelCount, channelCountMode: r10.channelCountMode, channelInterpretation: r10.channelInterpretation, pan: r10.pan.value })), e10.set(n10, r10), o2 ? yield rM(n10, t11.pan, r10.pan) : yield rA(n10, t11.pan, r10.pan), tV(r10) ? yield rn(t11, n10, r10.inputs[0]) : yield rn(t11, n10, r10), r10;
    });
    return { render(n10, r10) {
      let o2 = e10.get(r10);
      return void 0 !== o2 ? Promise.resolve(o2) : t10(n10, r10);
    } };
  }, class extends eM {
    constructor(e10, t10) {
      let n10 = rr(e10), r10 = r0(n10, __spreadValues(__spreadValues({}, nQ), t10)), o2 = ra(n10);
      super(e10, false, r10, o2 ? eC() : null), this._pan = rE(this, o2, r10.pan);
    }
    get pan() {
      return this._pan;
    }
  }), r4 = (eA = rd, eE = () => {
    let e10 = /* @__PURE__ */ new WeakMap(), t10 = (t11, n10) => __async(null, null, function* () {
      let r10 = t$(t11);
      return tw(r10, n10) || (r10 = rG(n10, { channelCount: r10.channelCount, channelCountMode: r10.channelCountMode, channelInterpretation: r10.channelInterpretation, curve: r10.curve, oversample: r10.oversample })), e10.set(n10, r10), tV(r10) ? yield rn(t11, n10, r10.inputs[0]) : yield rn(t11, n10, r10), r10;
    });
    return { render(n10, r10) {
      let o2 = e10.get(r10);
      return void 0 !== o2 ? Promise.resolve(o2) : t10(n10, r10);
    } };
  }, class extends eA {
    constructor(e10, t10) {
      let n10 = rr(e10), r10 = rG(n10, __spreadValues(__spreadValues({}, nG), t10));
      super(e10, true, r10, ra(n10) ? eE() : null), this._isCurveNullified = false, this._nativeWaveShaperNode = r10, rO(this, 1);
    }
    get curve() {
      return this._isCurveNullified ? null : this._nativeWaveShaperNode.curve;
    }
    set curve(e10) {
      if (null === e10) this._isCurveNullified = true, this._nativeWaveShaperNode.curve = new Float32Array([0, 0]);
      else {
        if (e10.length < 2) throw nv();
        this._isCurveNullified = false, this._nativeWaveShaperNode.curve = e10;
      }
    }
    get oversample() {
      return this._nativeWaveShaperNode.oversample;
    }
    set oversample(e10) {
      this._nativeWaveShaperNode.oversample = e10;
    }
  }), r5 = null !== n9 && n9.isSecureContext, r3 = (e10, t10, n10) => {
    Object.defineProperties(n9, { currentFrame: { configurable: true, get: () => Math.round(e10 * t10) }, currentTime: { configurable: true, get: () => e10 } });
    try {
      return n10();
    } finally {
      null !== n9 && (delete n9.currentFrame, delete n9.currentTime);
    }
  }, r6 = /* @__PURE__ */ new WeakMap(), r8 = r5 ? (eX = (e10) => new Promise((t10, n10) => {
    if (null === n9) {
      n10(SyntaxError());
      return;
    }
    let r10 = n9.document.head;
    if (null === r10) n10(SyntaxError());
    else {
      let o2 = n9.document.createElement("script"), a2 = new Blob([e10], { type: "application/javascript" }), i2 = URL.createObjectURL(a2), l2 = n9.onerror, u2 = () => {
        n9.onerror = l2, URL.revokeObjectURL(i2);
      };
      n9.onerror = (e11, t11, r11, o3, a3) => t11 === i2 || t11 === n9.location.href && 1 === r11 && 1 === o3 ? (u2(), n10(a3), false) : null !== l2 ? l2(e11, t11, r11, o3, a3) : void 0, o2.onerror = () => {
        u2(), n10(SyntaxError());
      }, o2.onload = () => {
        u2(), t10();
      }, o2.src = i2, o2.type = "module", r10.appendChild(o2);
    }
  }), e_ = () => new DOMException("", "AbortError"), e$ = (e10) => __async(null, null, function* () {
    try {
      let t10 = yield fetch(e10);
      if (t10.ok) return [yield t10.text(), t10.url];
    } catch (e11) {
    }
    throw e_();
  }), eY = (e10) => {
    let t10 = r6.get(e10);
    if (void 0 !== t10) return t10;
    if (null === ro) throw Error("Missing the native OfflineAudioContext constructor.");
    return t10 = new ro(1, 1, 44100), r6.set(e10, t10), t10;
  }, eQ = /* @__PURE__ */ new WeakMap(), eG = /* @__PURE__ */ new WeakMap(), eK = () => __async(null, null, function* () {
    if (null === rh) return true;
    if (null === ro) return false;
    let e10 = new Blob(['class A extends AudioWorkletProcessor{process(i){this.port.postMessage(i,[i[0][0].buffer])}}registerProcessor("a",A)'], { type: "application/javascript; charset=utf-8" }), t10 = new ro(1, 128, 44100), n10 = URL.createObjectURL(e10), r10 = false, o2 = false;
    try {
      yield t10.audioWorklet.addModule(n10);
      let e11 = new rh(t10, "a", { numberOfOutputs: 0 }), a2 = t10.createOscillator();
      e11.port.onmessage = () => r10 = true, e11.onprocessorerror = () => o2 = true, a2.connect(e11), a2.start(0), yield t10.startRendering(), yield new Promise((e12) => setTimeout(e12));
    } catch (e11) {
    } finally {
      URL.revokeObjectURL(n10);
    }
    return r10 && !o2;
  }), eT = 0, (e10, t10, n10 = { credentials: "omit" }) => {
    let r10 = eG.get(e10);
    if (void 0 !== r10 && r10.has(t10)) return Promise.resolve();
    let o2 = eQ.get(e10);
    if (void 0 !== o2) {
      let e11 = o2.get(t10);
      if (void 0 !== e11) return e11;
    }
    let a2 = rr(e10), i2 = void 0 === a2.audioWorklet ? e$(t10).then(([e11, t11]) => {
      let [n11, r11] = tl(e11, t11);
      return eX(`${n11};((a,b)=>{(a[b]=a[b]||[]).push((AudioWorkletProcessor,global,registerProcessor,sampleRate,self,window)=>{${r11}
})})(window,'_AWGS')`);
    }).then(() => {
      let e11 = n9._AWGS.pop();
      if (void 0 === e11) throw SyntaxError();
      r3(a2.currentTime, a2.sampleRate, () => e11(class {
      }, void 0, (e12, t11) => {
        if ("" === e12.trim()) throw nW();
        let n11 = tn.get(a2);
        if (void 0 !== n11) {
          if (n11.has(e12)) throw nW();
          ts(t11), tu(t11.parameterDescriptors), n11.set(e12, t11);
        } else ts(t11), tu(t11.parameterDescriptors), tn.set(a2, /* @__PURE__ */ new Map([[e12, t11]]));
      }, a2.sampleRate, void 0, void 0));
    }) : Promise.all([e$(t10), Promise.resolve(n7(eK, eK))]).then(([[e11, t11], r11]) => {
      let o3 = eT + 1;
      eT = o3;
      let [i3, l2] = tl(e11, t11), u2 = new Blob([`${i3};((AudioWorkletProcessor,registerProcessor)=>{${l2}
})(${r11 ? "AudioWorkletProcessor" : "class extends AudioWorkletProcessor {__b=new WeakSet();constructor(){super();(p=>p.postMessage=(q=>(m,t)=>q.call(p,m,t?t.filter(u=>!this.__b.has(u)):t))(p.postMessage))(this.port)}}"},(n,p)=>registerProcessor(n,class extends p{${r11 ? "" : "__c = (a) => a.forEach(e=>this.__b.add(e.buffer));"}process(i,o,p){${r11 ? "" : "i.forEach(this.__c);o.forEach(this.__c);this.__c(Object.values(p));"}return super.process(i.map(j=>j.some(k=>k.length===0)?[]:j),o,p)}}));registerProcessor('__sac${o3}',class extends AudioWorkletProcessor{process(){return !1}})`], { type: "application/javascript; charset=utf-8" }), s2 = URL.createObjectURL(u2);
      return a2.audioWorklet.addModule(s2, n10).then(() => {
        if (ra(a2)) return a2;
        let e12 = eY(a2);
        return e12.audioWorklet.addModule(s2, n10).then(() => e12);
      }).then((e12) => {
        if (null === rh) throw SyntaxError();
        try {
          new rh(e12, `__sac${o3}`);
        } catch (e13) {
          throw SyntaxError();
        }
      }).finally(() => URL.revokeObjectURL(s2));
    });
    return void 0 === o2 ? eQ.set(e10, /* @__PURE__ */ new Map([[t10, i2]])) : o2.set(t10, i2), i2.then(() => {
      let n11 = eG.get(e10);
      void 0 === n11 ? eG.set(e10, /* @__PURE__ */ new Set([t10])) : n11.add(t10);
    }).finally(() => {
      let n11 = eQ.get(e10);
      void 0 !== n11 && n11.delete(t10);
    }), i2;
  }) : void 0, r7 = (eO = () => new DOMException("", "DataCloneError"), eS = () => new DOMException("", "EncodingError"), eI = /* @__PURE__ */ new WeakSet(), eZ = (e10) => rs(e10) || ra(e10), (e10, t10) => {
    let n10 = eZ(e10) ? e10 : rr(e10);
    if (eI.has(t10)) return Promise.reject(eO());
    try {
      eI.add(t10);
    } catch (e11) {
    }
    return n7(nC, () => nC(n10)) ? n10.decodeAudioData(t10).then((e11) => (nf(t10).catch(() => {
    }), n7(tx, () => tx(e11)) || rw(e11), ry.add(e11), e11)) : new Promise((e11, r10) => {
      let o2 = () => __async(null, null, function* () {
        try {
          yield nf(t10);
        } catch (e12) {
        }
      }), a2 = (e12) => {
        r10(e12), o2();
      };
      try {
        n10.decodeAudioData(t10, (t11) => {
          "function" != typeof t11.copyFromChannel && (rm(t11), tk(t11)), ry.add(t11), o2().then(() => e11(t11));
        }, (e12) => {
          null === e12 ? a2(eS()) : a2(e12);
        });
      } catch (e12) {
        a2(e12);
      }
    });
  }), r9 = (eD = rX, class extends eD {
    constructor(e10, t10) {
      super(e10, t10), this._nativeContext = e10, this._audioWorklet = void 0 === r8 ? void 0 : { addModule: (e11, t11) => r8(this, e11, t11) };
    }
    get audioWorklet() {
      return this._audioWorklet;
    }
    createAnalyser() {
      return new rp(this);
    }
    createBiquadFilter() {
      return new rS(this);
    }
    createBuffer(e10, t10, n10) {
      return new rx({ length: t10, numberOfChannels: e10, sampleRate: n10 });
    }
    createBufferSource() {
      return new r_(this);
    }
    createChannelMerger(e10 = 6) {
      return new rD(this, { numberOfInputs: e10 });
    }
    createChannelSplitter(e10 = 6) {
      return new rP(this, { numberOfOutputs: e10 });
    }
    createConstantSource() {
      return new rR(this);
    }
    createConvolver() {
      return new rL(this);
    }
    createDelay(e10 = 1) {
      return new rz(this, { maxDelayTime: e10 });
    }
    createDynamicsCompressor() {
      return new rV(this);
    }
    createGain() {
      return new rj(this);
    }
    createIIRFilter(e10, t10) {
      return new rW(this, { feedback: t10, feedforward: e10 });
    }
    createOscillator() {
      return new rY(this);
    }
    createPanner() {
      return new rJ(this);
    }
    createPeriodicWave(e10, t10, n10 = { disableNormalization: false }) {
      return new r1(this, __spreadProps(__spreadValues({}, n10), { imag: t10, real: e10 }));
    }
    createStereoPanner() {
      return new r2(this);
    }
    createWaveShaper() {
      return new r4(this);
    }
    decodeAudioData(e10, t10, n10) {
      return r7(this._nativeContext, e10).then((e11) => ("function" == typeof t10 && t10(e11), e11), (e11) => {
        throw "function" == typeof n10 && n10(e11), e11;
      });
    }
  }), oe = (eP = rd, eN = (e10, t10) => e10.createMediaElementSource(t10.mediaElement), eR = rd, eB = (e10, t10) => {
    let n10 = e10.createMediaStreamDestination();
    return nE(n10, t10), 1 === n10.numberOfOutputs && Object.defineProperty(n10, "numberOfOutputs", { get: () => 0 }), n10;
  }, eL = rd, ez = (e10, { mediaStream: t10 }) => {
    let n10 = t10.getAudioTracks();
    n10.sort((e11, t11) => e11.id < t11.id ? -1 : e11.id > t11.id ? 1 : 0);
    let r10 = n10.slice(0, 1), o2 = e10.createMediaStreamSource(new MediaStream(r10));
    return Object.defineProperty(o2, "mediaStream", { value: t10 }), o2;
  }, eq = rd, eV = (e10, { mediaStreamTrack: t10 }) => {
    if ("function" == typeof e10.createMediaStreamTrackSource) return e10.createMediaStreamTrackSource(t10);
    let n10 = new MediaStream([t10]), r10 = e10.createMediaStreamSource(n10);
    if ("audio" !== t10.kind) throw nv();
    if (ra(e10)) throw TypeError();
    return r10;
  }, (e10) => {
    let t10 = rU.get(e10);
    if (void 0 === t10) throw Error("The context has no set of AudioWorkletNodes.");
    return t10;
  }), ot = (e10, t10, n10 = 0, r10 = 0) => {
    let o2 = e10[n10];
    if (void 0 === o2) throw tb();
    return t1(t10) ? o2.connect(t10, 0, r10) : o2.connect(t10, 0);
  }, on = (e10, t10, n10, r10 = 0) => void 0 === t10 ? e10.forEach((e11) => e11.disconnect()) : "number" == typeof t10 ? np(tb, e10, t10).disconnect() : t1(t10) ? void 0 === n10 ? e10.forEach((e11) => e11.disconnect(t10)) : void 0 === r10 ? np(tb, e10, n10).disconnect(t10, 0) : np(tb, e10, n10).disconnect(t10, 0, r10) : void 0 === n10 ? e10.forEach((e11) => e11.disconnect(t10)) : np(tb, e10, n10).disconnect(t10, 0), or = /* @__PURE__ */ new WeakMap(), oo = (ej = (e10) => tc(or, e10), eF = (e10, t10) => {
    oe(e10).delete(t10);
  }, (e10, t10, n10) => {
    if (null === ro) throw Error("Missing the native OfflineAudioContext constructor.");
    try {
      return new ro(e10, t10, n10);
    } catch (e11) {
      if ("SyntaxError" === e11.name) throw nW();
      throw e11;
    }
  }), oa = (e10, t10) => rt(e10).render(e10, t10).then(() => Promise.all(Array.from(oe(t10)).map((e11) => rt(e11).render(e11, t10)))).then(() => rF(t10)).then((e11) => ("function" != typeof e11.copyFromChannel ? (rm(e11), tk(e11)) : n7(tx, () => tx(e11)) || rw(e11), ry.add(e11), e11)), oi = (eH = r9, class extends eH {
    constructor(e10, t10, n10) {
      let r10;
      if ("number" == typeof e10 && void 0 !== t10 && void 0 !== n10) r10 = { length: t10, numberOfChannels: e10, sampleRate: n10 };
      else if ("object" == typeof e10) r10 = e10;
      else throw Error("The given parameters are not valid.");
      let { length: o2, numberOfChannels: a2, sampleRate: i2 } = __spreadValues(__spreadValues({}, nU), r10), l2 = oo(a2, o2, i2);
      n7(nC, () => nC(l2)) || l2.addEventListener("statechange", /* @__PURE__ */ (() => {
        let e11 = 0, t11 = (n11) => {
          "running" === this._state && (e11 > 0 ? (l2.removeEventListener("statechange", t11), n11.stopImmediatePropagation(), this._waitForThePromiseToSettle(n11)) : e11 += 1);
        };
        return t11;
      })()), super(l2, a2), this._length = o2, this._nativeOfflineAudioContext = l2, this._state = null;
    }
    get length() {
      return void 0 === this._nativeOfflineAudioContext.length ? this._length : this._nativeOfflineAudioContext.length;
    }
    get state() {
      return null === this._state ? this._nativeOfflineAudioContext.state : this._state;
    }
    startRendering() {
      return "running" === this._state ? Promise.reject(nv()) : (this._state = "running", oa(this.destination, this._nativeOfflineAudioContext).finally(() => {
        this._state = null, tN(this);
      }));
    }
    _waitForThePromiseToSettle(e10) {
      null === this._state ? this._nativeOfflineAudioContext.dispatchEvent(e10) : setTimeout(() => this._waitForThePromiseToSettle(e10));
    }
  }), ol = (e10, t10, n10) => {
    let r10 = new oi(e10.numberOfChannels, Math.round(n10 * e10.sampleRate), e10.sampleRate), o2 = r10.createBiquadFilter(), a2 = r10.createBufferSource();
    return o2.frequency.value = 240, o2.type = "lowpass", a2.buffer = e10, a2.connect(o2).connect(r10.destination), a2.start(0, t10, n10), r10.startRendering().then((e11) => ({ channelData: e11.getChannelData(0), sampleRate: e11.sampleRate }));
  }, ou = e2({ analyze: ({ call: e10 }) => (...t10) => __async(null, null, function* () {
    var n10;
    let [r10, o2, a2] = t10, i2 = "number" == typeof o2 ? o2 : 0, l2 = "number" == typeof a2 ? a2 : r10.duration - i2, { channelData: u2, sampleRate: s2 } = yield ol(r10, i2, l2), c2 = "object" == typeof o2 ? o2 : "object" == typeof a2 ? a2 : null !== (n10 = t10[3]) && void 0 !== n10 ? n10 : null;
    return e10("analyze", __spreadValues({ channelData: u2, sampleRate: s2 }, null === c2 ? c2 : { tempoSettings: c2 }), [u2.buffer]);
  }), guess: ({ call: e10 }) => (...t10) => __async(null, null, function* () {
    var n10;
    let [r10, o2, a2] = t10, i2 = "number" == typeof o2 ? o2 : 0, l2 = "number" == typeof a2 ? a2 : r10.duration - i2, { channelData: u2, sampleRate: s2 } = yield ol(r10, i2, l2), c2 = "object" == typeof o2 ? o2 : "object" == typeof a2 ? a2 : null !== (n10 = t10[3]) && void 0 !== n10 ? n10 : null;
    return e10("guess", __spreadValues({ channelData: u2, sampleRate: s2 }, null === c2 ? c2 : { tempoSettings: c2 }), [u2.buffer]);
  }) }), os = (eJ = (e10) => ou(new Worker(e10)), e1 = `(()=>{var e={455(e,t){!function(e){"use strict";var t=function(e){return function(t){var r=e(t);return t.add(r),r}},r=function(e){return function(t,r){return e.set(t,r),r}},n=void 0===Number.MAX_SAFE_INTEGER?9007199254740991:Number.MAX_SAFE_INTEGER,o=536870912,s=2*o,a=function(e,t){return function(r){var a=t.get(r),c=void 0===a?r.size:a<s?a+1:0;if(!r.has(c))return e(r,c);if(r.size<o){for(;r.has(c);)c=Math.floor(Math.random()*s);return e(r,c)}if(r.size>n)throw new Error("Congratulations, you created a collection of unique numbers which uses all available integers!");for(;r.has(c);)c=Math.floor(Math.random()*n);return e(r,c)}},c=new WeakMap,i=r(c),u=a(i,c),l=t(u);e.addUniqueNumber=l,e.generateUniqueNumber=u}(t)}};const t={};function r(n){const o=t[n];if(void 0!==o)return o.exports;const s=t[n]={exports:{}};return e[n].call(s.exports,s,s.exports,r),s.exports}(()=>{"use strict";const e=-32603,t=-32602,n=-32601,o=(e,t)=>Object.assign(new Error(e),{status:t}),s=t=>o('The handler of the method called "'.concat(t,'" returned an unexpected result.'),e),a=(t,r)=>async({data:{id:a,method:c,params:i}})=>{const u=r[c];try{if(void 0===u)throw(e=>o('The requested method called "'.concat(e,'" is not supported.'),n))(c);const r=void 0===i?u():u(i);if(void 0===r)throw(t=>o('The handler of the method called "'.concat(t,'" returned no required result.'),e))(c);const l=r instanceof Promise?await r:r;if(null===a){if(void 0!==l.result)throw s(c)}else{if(void 0===l.result)throw s(c);const{result:e,transferables:r=[]}=l;t.postMessage({id:a,result:e},r)}}catch(e){const{message:r,status:n=-32603}=e;t.postMessage({error:{code:n,message:r},id:a})}};var c=r(455);const i=new Map,u=(e,r,n)=>({...r,connect:({port:t})=>{t.start();const n=e(t,r),o=(0,c.generateUniqueNumber)(i);return i.set(o,()=>{n(),t.close(),i.delete(o)}),{result:o}},disconnect:({portId:e})=>{const r=i.get(e);if(void 0===r)throw(e=>o('The specified parameter called "portId" with the given value "'.concat(e,'" does not identify a port connected to this worker.'),t))(e);return r(),{result:null}},isSupported:async()=>{if(await new Promise(e=>{const t=new ArrayBuffer(0),{port1:r,port2:n}=new MessageChannel;r.onmessage=({data:t})=>e(null!==t),n.postMessage(t,[t])})){const e=n();return{result:e instanceof Promise?await e:e}}return{result:!1}}}),l=(e,t,r=()=>!0)=>{const n=u(l,t,r),o=a(e,n);return e.addEventListener("message",o),()=>e.removeEventListener("message",o)},h=(e,t,r)=>{const n=e.length,o=[];let s=!1;for(let a=0;a<n;a+=1)e[a]>t?s=!0:s&&(s=!1,o.push(a-1),a+=r/4-1);return s&&o.push(n-1),o},d=(e,t,r)=>{const n=(e=>{let t=0;const r=e.length;for(let n=0;n<r;n+=1)e[n]>t&&(t=e[n]);return t})(e),o=.3*n;let s=[],a=n-.05*n;if(n>.25)for(;s.length<30&&a>=o;)s=h(e,a,t),a-=.05*n;const c=(e=>{const t=[];return e.forEach((r,n)=>{const o=Math.min(e.length-n,10);for(let s=1;s<o;s+=1){const o=e[n+s]-r;t.some(e=>e.interval===o&&(e.peaks.push(r),!0))||t.push({interval:o,peaks:[r]})}}),t})(s),i=((e,t,r={})=>{var n,o;const s=Math.max(0,null!==(n=r.maxTempo)&&void 0!==n?n:180),a=Math.max(0,null!==(o=r.minTempo)&&void 0!==o?o:90),c=[];return e.forEach(e=>{let r=60/(e.interval/t);for(;r<a;)r*=2;for(;r>s;)r/=2;if(r<a)return;let n=!1,o=e.peaks.length;c.forEach(t=>{if(t.tempo===r&&(t.score+=e.peaks.length,t.peaks=[...t.peaks,...e.peaks],n=!0),t.tempo>r-.5&&t.tempo<r+.5){const n=2*Math.abs(t.tempo-r);o+=(1-n)*t.peaks.length,t.score+=(1-n)*e.peaks.length}}),n||c.push({peaks:e.peaks,score:o,tempo:r})}),c})(c,t,r);return i.sort((e,t)=>t.score-e.score),i},p=(e,t,r)=>{const n=d(e,t,r);if(0===n.length)throw new Error("The given channelData does not contain any detectable beats.");return n[0].tempo},f=(e,t,r)=>{const n=d(e,t,r);if(0===n.length)throw new Error("The given channelData does not contain any detectable beats.");const{peaks:o,tempo:s}=n[0],a=Math.round(s),c=60/a;o.sort((e,t)=>e-t);let i=o[0]/t;for(;i>c;)i-=c;return{bpm:a,offset:i,tempo:s}};l(self,{analyze:({channelData:e,sampleRate:t,tempoSettings:r})=>({result:p(e,t,r)}),guess:({channelData:e,sampleRate:t,tempoSettings:r})=>({result:f(e,t,r)})})})()})();`, eW = null, () => {
    if (null !== eW) return eW;
    let e10 = new Blob([e1], { type: "application/javascript; charset=utf-8" }), t10 = URL.createObjectURL(e10);
    return eW = eJ(t10), setTimeout(() => URL.revokeObjectURL(t10)), eW;
  }), oc = (...e10) => os().guess(...e10);
}, 2002: function(e) {
  e.exports = function(e2, t) {
    (null == t || t > e2.length) && (t = e2.length);
    for (var n = 0, r = Array(t); n < t; n++) r[n] = e2[n];
    return r;
  }, e.exports.__esModule = true, e.exports.default = e.exports;
}, 4203: function(e) {
  e.exports = function(e2) {
    if (Array.isArray(e2)) return e2;
  }, e.exports.__esModule = true, e.exports.default = e.exports;
}, 6017: function(e) {
  e.exports = function(e2, t) {
    if (!(e2 instanceof t)) throw TypeError("Cannot call a class as a function");
  }, e.exports.__esModule = true, e.exports.default = e.exports;
}, 5040: function(e, t, n) {
  var r = n(2887);
  function o(e2, t2) {
    for (var n2 = 0; n2 < t2.length; n2++) {
      var o2 = t2[n2];
      o2.enumerable = o2.enumerable || false, o2.configurable = true, "value" in o2 && (o2.writable = true), Object.defineProperty(e2, r(o2.key), o2);
    }
  }
  e.exports = function(e2, t2, n2) {
    return t2 && o(e2.prototype, t2), n2 && o(e2, n2), Object.defineProperty(e2, "prototype", { writable: false }), e2;
  }, e.exports.__esModule = true, e.exports.default = e.exports;
}, 2088: function(e) {
  e.exports = function(e2, t) {
    var n = null == e2 ? null : "undefined" != typeof Symbol && e2[Symbol.iterator] || e2["@@iterator"];
    if (null != n) {
      var r, o, a, i, l = [], u = true, s = false;
      try {
        if (a = (n = n.call(e2)).next, 0 === t) {
          if (Object(n) !== n) return;
          u = false;
        } else for (; !(u = (r = a.call(n)).done) && (l.push(r.value), l.length !== t); u = true) ;
      } catch (e3) {
        s = true, o = e3;
      } finally {
        try {
          if (!u && null != n.return && (i = n.return(), Object(i) !== i)) return;
        } finally {
          if (s) throw o;
        }
      }
      return l;
    }
  }, e.exports.__esModule = true, e.exports.default = e.exports;
}, 8174: function(e) {
  e.exports = function() {
    throw TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
  }, e.exports.__esModule = true, e.exports.default = e.exports;
}, 410: function(e, t, n) {
  var r = n(4203), o = n(2088), a = n(7752), i = n(8174);
  e.exports = function(e2, t2) {
    return r(e2) || o(e2, t2) || a(e2, t2) || i();
  }, e.exports.__esModule = true, e.exports.default = e.exports;
}, 5107: function(e, t, n) {
  var r = n(2053).default;
  e.exports = function(e2, t2) {
    if ("object" != r(e2) || !e2) return e2;
    if ("undefined" != typeof Symbol && void 0 !== (n2 = e2[Symbol.toPrimitive])) {
      var n2, o = n2.call(e2, t2 || "default");
      if ("object" != r(o)) return o;
      throw TypeError("@@toPrimitive must return a primitive value.");
    }
    return ("string" === t2 ? String : Number)(e2);
  }, e.exports.__esModule = true, e.exports.default = e.exports;
}, 2887: function(e, t, n) {
  var r = n(2053).default, o = n(5107);
  e.exports = function(e2) {
    var t2 = o(e2, "string");
    return "symbol" == r(t2) ? t2 : t2 + "";
  }, e.exports.__esModule = true, e.exports.default = e.exports;
}, 2053: function(e) {
  function t(n) {
    return e.exports = t = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e2) {
      return typeof e2;
    } : function(e2) {
      return e2 && "function" == typeof Symbol && e2.constructor === Symbol && e2 !== Symbol.prototype ? "symbol" : typeof e2;
    }, e.exports.__esModule = true, e.exports.default = e.exports, t(n);
  }
  e.exports = t, e.exports.__esModule = true, e.exports.default = e.exports;
}, 7752: function(e, t, n) {
  var r = n(2002);
  e.exports = function(e2, t2) {
    if (e2) {
      if ("string" == typeof e2) return r(e2, t2);
      var n2 = {}.toString.call(e2).slice(8, -1);
      return "Object" === n2 && e2.constructor && (n2 = e2.constructor.name), "Map" === n2 || "Set" === n2 ? Array.from(e2) : "Arguments" === n2 || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n2) ? r(e2, t2) : void 0;
    }
  }, e.exports.__esModule = true, e.exports.default = e.exports;
}, 7600: function(e, t, n) {
  "use strict";
  let r;
  function o(e2) {
    return new Promise((t2, n2) => {
      e2.oncomplete = e2.onsuccess = () => t2(e2.result), e2.onabort = e2.onerror = () => n2(e2.error);
    });
  }
  function a(e2, t2) {
    let n2;
    let r2 = () => {
      if (n2) return n2;
      let r3 = indexedDB.open(e2);
      return r3.onupgradeneeded = () => r3.result.createObjectStore(t2), (n2 = o(r3)).then((e3) => {
        e3.onclose = () => n2 = void 0;
      }, () => {
        n2 = void 0;
      }), n2;
    };
    return (e3, n3) => r2().then((r3) => n3(r3.transaction(t2, e3).objectStore(t2)));
  }
  function i() {
    return r || (r = a("keyval-store", "keyval")), r;
  }
  function l(e2, t2 = i()) {
    return t2("readonly", (t3) => o(t3.get(e2)));
  }
  function u(e2, t2, n2 = i()) {
    return n2("readwrite", (n3) => (n3.put(t2, e2), o(n3.transaction)));
  }
  n.d(t, { MT: function() {
    return a;
  }, U2: function() {
    return l;
  }, t8: function() {
    return u;
  } });
}, 6982: function(e, t, n) {
  "use strict";
  n.d(t, { Z: function() {
    return I;
  } });
  var r = n(718);
  let o = function(e2, t2) {
    let n2 = e2, r2 = i[t2], o2 = null, a2 = 0, l2 = null, s2 = [], v2 = {}, m2 = function(e3, t3) {
      o2 = (function(e4) {
        let t4 = Array(e4);
        for (let n3 = 0; n3 < e4; n3 += 1) {
          t4[n3] = Array(e4);
          for (let r3 = 0; r3 < e4; r3 += 1) t4[n3][r3] = null;
        }
        return t4;
      })(a2 = 4 * n2 + 17), w2(0, 0), w2(a2 - 7, 0), w2(0, a2 - 7), M2(), k2(), A2(e3, t3), n2 >= 7 && C2(e3), null == l2 && (l2 = O2(n2, r2, s2)), E2(l2, t3);
    }, w2 = function(e3, t3) {
      for (let n3 = -1; n3 <= 7; n3 += 1) if (!(e3 + n3 <= -1) && !(a2 <= e3 + n3)) for (let r3 = -1; r3 <= 7; r3 += 1) t3 + r3 <= -1 || a2 <= t3 + r3 || (0 <= n3 && n3 <= 6 && (0 == r3 || 6 == r3) || 0 <= r3 && r3 <= 6 && (0 == n3 || 6 == n3) || 2 <= n3 && n3 <= 4 && 2 <= r3 && r3 <= 4 ? o2[e3 + n3][t3 + r3] = true : o2[e3 + n3][t3 + r3] = false);
    }, x2 = function() {
      let e3 = 0, t3 = 0;
      for (let n3 = 0; n3 < 8; n3 += 1) {
        m2(true, n3);
        let r3 = u.getLostPoint(v2);
        (0 == n3 || e3 > r3) && (e3 = r3, t3 = n3);
      }
      return t3;
    }, k2 = function() {
      for (let e3 = 8; e3 < a2 - 8; e3 += 1) null == o2[e3][6] && (o2[e3][6] = e3 % 2 == 0);
      for (let e3 = 8; e3 < a2 - 8; e3 += 1) null == o2[6][e3] && (o2[6][e3] = e3 % 2 == 0);
    }, M2 = function() {
      let e3 = u.getPatternPosition(n2);
      for (let t3 = 0; t3 < e3.length; t3 += 1) for (let n3 = 0; n3 < e3.length; n3 += 1) {
        let r3 = e3[t3], a3 = e3[n3];
        if (null == o2[r3][a3]) for (let e4 = -2; e4 <= 2; e4 += 1) for (let t4 = -2; t4 <= 2; t4 += 1) -2 == e4 || 2 == e4 || -2 == t4 || 2 == t4 || 0 == e4 && 0 == t4 ? o2[r3 + e4][a3 + t4] = true : o2[r3 + e4][a3 + t4] = false;
      }
    }, C2 = function(e3) {
      let t3 = u.getBCHTypeNumber(n2);
      for (let n3 = 0; n3 < 18; n3 += 1) {
        let r3 = !e3 && (t3 >> n3 & 1) == 1;
        o2[Math.floor(n3 / 3)][n3 % 3 + a2 - 8 - 3] = r3;
      }
      for (let n3 = 0; n3 < 18; n3 += 1) {
        let r3 = !e3 && (t3 >> n3 & 1) == 1;
        o2[n3 % 3 + a2 - 8 - 3][Math.floor(n3 / 3)] = r3;
      }
    }, A2 = function(e3, t3) {
      let n3 = r2 << 3 | t3, i2 = u.getBCHTypeInfo(n3);
      for (let t4 = 0; t4 < 15; t4 += 1) {
        let n4 = !e3 && (i2 >> t4 & 1) == 1;
        t4 < 6 ? o2[t4][8] = n4 : t4 < 8 ? o2[t4 + 1][8] = n4 : o2[a2 - 15 + t4][8] = n4;
      }
      for (let t4 = 0; t4 < 15; t4 += 1) {
        let n4 = !e3 && (i2 >> t4 & 1) == 1;
        t4 < 8 ? o2[8][a2 - t4 - 1] = n4 : t4 < 9 ? o2[8][15 - t4 - 1 + 1] = n4 : o2[8][15 - t4 - 1] = n4;
      }
      o2[a2 - 8][8] = !e3;
    }, E2 = function(e3, t3) {
      let n3 = -1, r3 = a2 - 1, i2 = 7, l3 = 0, s3 = u.getMaskFunction(t3);
      for (let t4 = a2 - 1; t4 > 0; t4 -= 2) for (6 == t4 && (t4 -= 1); ; ) {
        for (let n4 = 0; n4 < 2; n4 += 1) if (null == o2[r3][t4 - n4]) {
          let a3 = false;
          l3 < e3.length && (a3 = (e3[l3] >>> i2 & 1) == 1), s3(r3, t4 - n4) && (a3 = !a3), o2[r3][t4 - n4] = a3, -1 == (i2 -= 1) && (l3 += 1, i2 = 7);
        }
        if ((r3 += n3) < 0 || a2 <= r3) {
          r3 -= n3, n3 = -n3;
          break;
        }
      }
    }, T2 = function(e3, t3) {
      let n3 = 0, r3 = 0, o3 = 0, a3 = Array(t3.length), i2 = Array(t3.length);
      for (let l4 = 0; l4 < t3.length; l4 += 1) {
        let s4 = t3[l4].dataCount, f3 = t3[l4].totalCount - s4;
        r3 = Math.max(r3, s4), o3 = Math.max(o3, f3), a3[l4] = Array(s4);
        for (let t4 = 0; t4 < a3[l4].length; t4 += 1) a3[l4][t4] = 255 & e3.getBuffer()[t4 + n3];
        n3 += s4;
        let h2 = u.getErrorCorrectPolynomial(f3), d2 = c(a3[l4], h2.getLength() - 1).mod(h2);
        i2[l4] = Array(h2.getLength() - 1);
        for (let e4 = 0; e4 < i2[l4].length; e4 += 1) {
          let t4 = e4 + d2.getLength() - i2[l4].length;
          i2[l4][e4] = t4 >= 0 ? d2.getAt(t4) : 0;
        }
      }
      let l3 = 0;
      for (let e4 = 0; e4 < t3.length; e4 += 1) l3 += t3[e4].totalCount;
      let s3 = Array(l3), f2 = 0;
      for (let e4 = 0; e4 < r3; e4 += 1) for (let n4 = 0; n4 < t3.length; n4 += 1) e4 < a3[n4].length && (s3[f2] = a3[n4][e4], f2 += 1);
      for (let e4 = 0; e4 < o3; e4 += 1) for (let n4 = 0; n4 < t3.length; n4 += 1) e4 < i2[n4].length && (s3[f2] = i2[n4][e4], f2 += 1);
      return s3;
    }, O2 = function(e3, t3, n3) {
      let r3 = f.getRSBlocks(e3, t3), o3 = h();
      for (let t4 = 0; t4 < n3.length; t4 += 1) {
        let r4 = n3[t4];
        o3.put(r4.getMode(), 4), o3.put(r4.getLength(), u.getLengthInBits(r4.getMode(), e3)), r4.write(o3);
      }
      let a3 = 0;
      for (let e4 = 0; e4 < r3.length; e4 += 1) a3 += r3[e4].dataCount;
      if (o3.getLengthInBits() > 8 * a3) throw "code length overflow. (" + o3.getLengthInBits() + ">" + 8 * a3 + ")";
      for (o3.getLengthInBits() + 4 <= 8 * a3 && o3.put(0, 4); o3.getLengthInBits() % 8 != 0; ) o3.putBit(false);
      for (; !(o3.getLengthInBits() >= 8 * a3) && (o3.put(236, 8), !(o3.getLengthInBits() >= 8 * a3)); ) o3.put(17, 8);
      return T2(o3, r3);
    };
    v2.addData = function(e3, t3) {
      let n3 = null;
      switch (t3 = t3 || "Byte") {
        case "Numeric":
          n3 = d(e3);
          break;
        case "Alphanumeric":
          n3 = p(e3);
          break;
        case "Byte":
          n3 = y(e3);
          break;
        case "Kanji":
          n3 = g(e3);
          break;
        default:
          throw "mode:" + t3;
      }
      s2.push(n3), l2 = null;
    }, v2.isDark = function(e3, t3) {
      if (e3 < 0 || a2 <= e3 || t3 < 0 || a2 <= t3) throw e3 + "," + t3;
      return o2[e3][t3];
    }, v2.getModuleCount = function() {
      return a2;
    }, v2.make = function() {
      if (n2 < 1) {
        let e3 = 1;
        for (; e3 < 40; e3++) {
          let t3 = f.getRSBlocks(e3, r2), n3 = h();
          for (let t4 = 0; t4 < s2.length; t4++) {
            let r3 = s2[t4];
            n3.put(r3.getMode(), 4), n3.put(r3.getLength(), u.getLengthInBits(r3.getMode(), e3)), r3.write(n3);
          }
          let o3 = 0;
          for (let e4 = 0; e4 < t3.length; e4++) o3 += t3[e4].dataCount;
          if (n3.getLengthInBits() <= 8 * o3) break;
        }
        n2 = e3;
      }
      m2(false, x2());
    }, v2.createTableTag = function(e3, t3) {
      e3 = e3 || 2;
      let n3 = "";
      n3 += '<table style=" border-width: 0px; border-style: none; border-collapse: collapse; padding: 0px; margin: ' + (t3 = void 0 === t3 ? 4 * e3 : t3) + 'px;"><tbody>';
      for (let t4 = 0; t4 < v2.getModuleCount(); t4 += 1) {
        n3 += "<tr>";
        for (let r3 = 0; r3 < v2.getModuleCount(); r3 += 1) n3 += '<td style=" border-width: 0px; border-style: none; border-collapse: collapse; padding: 0px; margin: 0px; width: ' + e3 + "px; height: " + e3 + "px; background-color: " + (v2.isDark(t4, r3) ? "#000000" : "#ffffff") + ';"/>';
        n3 += "</tr>";
      }
      return n3 + "</tbody></table>";
    }, v2.createSvgTag = function(e3, t3, n3, r3) {
      let o3 = {};
      "object" == typeof arguments[0] && (o3 = arguments[0], e3 = o3.cellSize, t3 = o3.margin, n3 = o3.alt, r3 = o3.title), e3 = e3 || 2, t3 = void 0 === t3 ? 4 * e3 : t3, (n3 = "string" == typeof n3 ? { text: n3 } : n3 || {}).text = n3.text || null, n3.id = n3.text ? n3.id || "qrcode-description" : null, (r3 = "string" == typeof r3 ? { text: r3 } : r3 || {}).text = r3.text || null, r3.id = r3.text ? r3.id || "qrcode-title" : null;
      let a3 = v2.getModuleCount() * e3 + 2 * t3, i2, l3, u2, s3 = "", c2;
      for (c2 = "l" + e3 + ",0 0," + e3 + " -" + e3 + ",0 0,-" + e3 + "z ", s3 += '<svg version="1.1" xmlns="http://www.w3.org/2000/svg"' + (o3.scalable ? "" : ' width="' + a3 + 'px" height="' + a3 + 'px"') + (' viewBox="0 0 ' + a3 + " ") + a3 + '"  preserveAspectRatio="xMinYMin meet"' + (r3.text || n3.text ? ' role="img" aria-labelledby="' + S2([r3.id, n3.id].join(" ").trim()) + '"' : "") + ">" + (r3.text ? '<title id="' + S2(r3.id) + '">' + S2(r3.text) + "</title>" : "") + (n3.text ? '<description id="' + S2(n3.id) + '">' + S2(n3.text) + "</description>" : "") + '<rect width="100%" height="100%" fill="white" cx="0" cy="0"/><path d="', l3 = 0; l3 < v2.getModuleCount(); l3 += 1) for (i2 = 0, u2 = l3 * e3 + t3; i2 < v2.getModuleCount(); i2 += 1) v2.isDark(l3, i2) && (s3 += "M" + (i2 * e3 + t3) + "," + u2 + c2);
      return s3 + '" stroke="transparent" fill="black"/></svg>';
    }, v2.createDataURL = function(e3, t3) {
      e3 = e3 || 2, t3 = void 0 === t3 ? 4 * e3 : t3;
      let n3 = v2.getModuleCount() * e3 + 2 * t3, r3 = t3, o3 = n3 - t3;
      return b(n3, n3, function(t4, n4) {
        if (!(r3 <= t4) || !(t4 < o3) || !(r3 <= n4) || !(n4 < o3)) return 1;
        {
          let o4 = Math.floor((t4 - r3) / e3), a3 = Math.floor((n4 - r3) / e3);
          return v2.isDark(a3, o4) ? 0 : 1;
        }
      });
    }, v2.createImgTag = function(e3, t3, n3) {
      e3 = e3 || 2, t3 = void 0 === t3 ? 4 * e3 : t3;
      let r3 = v2.getModuleCount() * e3 + 2 * t3, o3 = "";
      return o3 += '<img src="' + v2.createDataURL(e3, t3) + '" width="' + r3 + '" height="' + r3 + '"', n3 && (o3 += ' alt="' + S2(n3) + '"'), o3 += "/>";
    };
    let S2 = function(e3) {
      let t3 = "";
      for (let n3 = 0; n3 < e3.length; n3 += 1) {
        let r3 = e3.charAt(n3);
        switch (r3) {
          case "<":
            t3 += "&lt;";
            break;
          case ">":
            t3 += "&gt;";
            break;
          case "&":
            t3 += "&amp;";
            break;
          case '"':
            t3 += "&quot;";
            break;
          default:
            t3 += r3;
        }
      }
      return t3;
    }, I2 = function(e3) {
      let t3, n3, r3, o3, a3;
      e3 = void 0 === e3 ? 2 : e3;
      let i2 = 1 * v2.getModuleCount() + 2 * e3, l3 = e3, u2 = i2 - e3, s3 = { "██": "█", "█ ": "▀", " █": "▄", "  ": " " }, c2 = { "██": "▀", "█ ": "▀", " █": " ", "  ": " " }, f2 = "";
      for (t3 = 0; t3 < i2; t3 += 2) {
        for (n3 = 0, r3 = Math.floor((t3 - l3) / 1), o3 = Math.floor((t3 + 1 - l3) / 1); n3 < i2; n3 += 1) a3 = "█", l3 <= n3 && n3 < u2 && l3 <= t3 && t3 < u2 && v2.isDark(r3, Math.floor((n3 - l3) / 1)) && (a3 = " "), l3 <= n3 && n3 < u2 && l3 <= t3 + 1 && t3 + 1 < u2 && v2.isDark(o3, Math.floor((n3 - l3) / 1)) ? a3 += " " : a3 += "█", f2 += e3 < 1 && t3 + 1 >= u2 ? c2[a3] : s3[a3];
        f2 += "\n";
      }
      return i2 % 2 && e3 > 0 ? f2.substring(0, f2.length - i2 - 1) + Array(i2 + 1).join("▀") : f2.substring(0, f2.length - 1);
    };
    return v2.createASCII = function(e3, t3) {
      let n3, r3, o3, a3;
      if ((e3 = e3 || 1) < 2) return I2(t3);
      e3 -= 1, t3 = void 0 === t3 ? 2 * e3 : t3;
      let i2 = v2.getModuleCount() * e3 + 2 * t3, l3 = t3, u2 = i2 - t3, s3 = Array(e3 + 1).join("██"), c2 = Array(e3 + 1).join("  "), f2 = "", h2 = "";
      for (n3 = 0; n3 < i2; n3 += 1) {
        for (r3 = 0, o3 = Math.floor((n3 - l3) / e3), h2 = ""; r3 < i2; r3 += 1) a3 = 1, l3 <= r3 && r3 < u2 && l3 <= n3 && n3 < u2 && v2.isDark(o3, Math.floor((r3 - l3) / e3)) && (a3 = 0), h2 += a3 ? s3 : c2;
        for (o3 = 0; o3 < e3; o3 += 1) f2 += h2 + "\n";
      }
      return f2.substring(0, f2.length - 1);
    }, v2.renderTo2dContext = function(e3, t3) {
      t3 = t3 || 2;
      let n3 = v2.getModuleCount();
      for (let r3 = 0; r3 < n3; r3++) for (let o3 = 0; o3 < n3; o3++) e3.fillStyle = v2.isDark(r3, o3) ? "black" : "white", e3.fillRect(o3 * t3, r3 * t3, t3, t3);
    }, v2;
  };
  o.stringToBytes = function(e2) {
    let t2 = [];
    for (let n2 = 0; n2 < e2.length; n2 += 1) {
      let r2 = e2.charCodeAt(n2);
      t2.push(255 & r2);
    }
    return t2;
  }, o.createStringToBytes = function(e2, t2) {
    let n2 = (function() {
      let n3 = w(e2), r2 = function() {
        let e3 = n3.read();
        if (-1 == e3) throw "eof";
        return e3;
      }, o2 = 0, a2 = {};
      for (; ; ) {
        let e3 = n3.read();
        if (-1 == e3) break;
        let t3 = r2(), i2 = r2(), l2 = r2(), u2 = String.fromCharCode(e3 << 8 | t3), s2 = i2 << 8 | l2;
        a2[u2] = s2, o2 += 1;
      }
      if (o2 != t2) throw o2 + " != " + t2;
      return a2;
    })();
    return function(e3) {
      let t3 = [];
      for (let r2 = 0; r2 < e3.length; r2 += 1) {
        let o2 = e3.charCodeAt(r2);
        if (o2 < 128) t3.push(o2);
        else {
          let o3 = n2[e3.charAt(r2)];
          "number" == typeof o3 ? (255 & o3) == o3 ? t3.push(o3) : (t3.push(o3 >>> 8), t3.push(255 & o3)) : t3.push(63);
        }
      }
      return t3;
    };
  };
  let a = { MODE_NUMBER: 1, MODE_ALPHA_NUM: 2, MODE_8BIT_BYTE: 4, MODE_KANJI: 8 }, i = { L: 1, M: 0, Q: 3, H: 2 }, l = { PATTERN000: 0, PATTERN001: 1, PATTERN010: 2, PATTERN011: 3, PATTERN100: 4, PATTERN101: 5, PATTERN110: 6, PATTERN111: 7 }, u = (function() {
    let e2 = [[], [6, 18], [6, 22], [6, 26], [6, 30], [6, 34], [6, 22, 38], [6, 24, 42], [6, 26, 46], [6, 28, 50], [6, 30, 54], [6, 32, 58], [6, 34, 62], [6, 26, 46, 66], [6, 26, 48, 70], [6, 26, 50, 74], [6, 30, 54, 78], [6, 30, 56, 82], [6, 30, 58, 86], [6, 34, 62, 90], [6, 28, 50, 72, 94], [6, 26, 50, 74, 98], [6, 30, 54, 78, 102], [6, 28, 54, 80, 106], [6, 32, 58, 84, 110], [6, 30, 58, 86, 114], [6, 34, 62, 90, 118], [6, 26, 50, 74, 98, 122], [6, 30, 54, 78, 102, 126], [6, 26, 52, 78, 104, 130], [6, 30, 56, 82, 108, 134], [6, 34, 60, 86, 112, 138], [6, 30, 58, 86, 114, 142], [6, 34, 62, 90, 118, 146], [6, 30, 54, 78, 102, 126, 150], [6, 24, 50, 76, 102, 128, 154], [6, 28, 54, 80, 106, 132, 158], [6, 32, 58, 84, 110, 136, 162], [6, 26, 54, 82, 110, 138, 166], [6, 30, 58, 86, 114, 142, 170]], t2 = {}, n2 = function(e3) {
      let t3 = 0;
      for (; 0 != e3; ) t3 += 1, e3 >>>= 1;
      return t3;
    };
    return t2.getBCHTypeInfo = function(e3) {
      let t3 = e3 << 10;
      for (; n2(t3) - n2(1335) >= 0; ) t3 ^= 1335 << n2(t3) - n2(1335);
      return (e3 << 10 | t3) ^ 21522;
    }, t2.getBCHTypeNumber = function(e3) {
      let t3 = e3 << 12;
      for (; n2(t3) - n2(7973) >= 0; ) t3 ^= 7973 << n2(t3) - n2(7973);
      return e3 << 12 | t3;
    }, t2.getPatternPosition = function(t3) {
      return e2[t3 - 1];
    }, t2.getMaskFunction = function(e3) {
      switch (e3) {
        case l.PATTERN000:
          return function(e4, t3) {
            return (e4 + t3) % 2 == 0;
          };
        case l.PATTERN001:
          return function(e4, t3) {
            return e4 % 2 == 0;
          };
        case l.PATTERN010:
          return function(e4, t3) {
            return t3 % 3 == 0;
          };
        case l.PATTERN011:
          return function(e4, t3) {
            return (e4 + t3) % 3 == 0;
          };
        case l.PATTERN100:
          return function(e4, t3) {
            return (Math.floor(e4 / 2) + Math.floor(t3 / 3)) % 2 == 0;
          };
        case l.PATTERN101:
          return function(e4, t3) {
            return e4 * t3 % 2 + e4 * t3 % 3 == 0;
          };
        case l.PATTERN110:
          return function(e4, t3) {
            return (e4 * t3 % 2 + e4 * t3 % 3) % 2 == 0;
          };
        case l.PATTERN111:
          return function(e4, t3) {
            return (e4 * t3 % 3 + (e4 + t3) % 2) % 2 == 0;
          };
        default:
          throw "bad maskPattern:" + e3;
      }
    }, t2.getErrorCorrectPolynomial = function(e3) {
      let t3 = c([1], 0);
      for (let n3 = 0; n3 < e3; n3 += 1) t3 = t3.multiply(c([1, s.gexp(n3)], 0));
      return t3;
    }, t2.getLengthInBits = function(e3, t3) {
      if (1 <= t3 && t3 < 10) switch (e3) {
        case a.MODE_NUMBER:
          return 10;
        case a.MODE_ALPHA_NUM:
          return 9;
        case a.MODE_8BIT_BYTE:
        case a.MODE_KANJI:
          return 8;
        default:
          throw "mode:" + e3;
      }
      else if (t3 < 27) switch (e3) {
        case a.MODE_NUMBER:
          return 12;
        case a.MODE_ALPHA_NUM:
          return 11;
        case a.MODE_8BIT_BYTE:
          return 16;
        case a.MODE_KANJI:
          return 10;
        default:
          throw "mode:" + e3;
      }
      else if (t3 < 41) switch (e3) {
        case a.MODE_NUMBER:
          return 14;
        case a.MODE_ALPHA_NUM:
          return 13;
        case a.MODE_8BIT_BYTE:
          return 16;
        case a.MODE_KANJI:
          return 12;
        default:
          throw "mode:" + e3;
      }
      else throw "type:" + t3;
    }, t2.getLostPoint = function(e3) {
      let t3 = e3.getModuleCount(), n3 = 0;
      for (let r3 = 0; r3 < t3; r3 += 1) for (let o2 = 0; o2 < t3; o2 += 1) {
        let a2 = 0, i2 = e3.isDark(r3, o2);
        for (let n4 = -1; n4 <= 1; n4 += 1) if (!(r3 + n4 < 0) && !(t3 <= r3 + n4)) for (let l2 = -1; l2 <= 1; l2 += 1) o2 + l2 < 0 || t3 <= o2 + l2 || 0 == n4 && 0 == l2 || i2 != e3.isDark(r3 + n4, o2 + l2) || (a2 += 1);
        a2 > 5 && (n3 += 3 + a2 - 5);
      }
      for (let r3 = 0; r3 < t3 - 1; r3 += 1) for (let o2 = 0; o2 < t3 - 1; o2 += 1) {
        let t4 = 0;
        e3.isDark(r3, o2) && (t4 += 1), e3.isDark(r3 + 1, o2) && (t4 += 1), e3.isDark(r3, o2 + 1) && (t4 += 1), e3.isDark(r3 + 1, o2 + 1) && (t4 += 1), (0 == t4 || 4 == t4) && (n3 += 3);
      }
      for (let r3 = 0; r3 < t3; r3 += 1) for (let o2 = 0; o2 < t3 - 6; o2 += 1) e3.isDark(r3, o2) && !e3.isDark(r3, o2 + 1) && e3.isDark(r3, o2 + 2) && e3.isDark(r3, o2 + 3) && e3.isDark(r3, o2 + 4) && !e3.isDark(r3, o2 + 5) && e3.isDark(r3, o2 + 6) && (n3 += 40);
      for (let r3 = 0; r3 < t3; r3 += 1) for (let o2 = 0; o2 < t3 - 6; o2 += 1) e3.isDark(o2, r3) && !e3.isDark(o2 + 1, r3) && e3.isDark(o2 + 2, r3) && e3.isDark(o2 + 3, r3) && e3.isDark(o2 + 4, r3) && !e3.isDark(o2 + 5, r3) && e3.isDark(o2 + 6, r3) && (n3 += 40);
      let r2 = 0;
      for (let n4 = 0; n4 < t3; n4 += 1) for (let o2 = 0; o2 < t3; o2 += 1) e3.isDark(o2, n4) && (r2 += 1);
      return n3 + Math.abs(100 * r2 / t3 / t3 - 50) / 5 * 10;
    }, t2;
  })(), s = (function() {
    let e2 = Array(256), t2 = Array(256);
    for (let t3 = 0; t3 < 8; t3 += 1) e2[t3] = 1 << t3;
    for (let t3 = 8; t3 < 256; t3 += 1) e2[t3] = e2[t3 - 4] ^ e2[t3 - 5] ^ e2[t3 - 6] ^ e2[t3 - 8];
    for (let n3 = 0; n3 < 255; n3 += 1) t2[e2[n3]] = n3;
    let n2 = {};
    return n2.glog = function(e3) {
      if (e3 < 1) throw "glog(" + e3 + ")";
      return t2[e3];
    }, n2.gexp = function(t3) {
      for (; t3 < 0; ) t3 += 255;
      for (; t3 >= 256; ) t3 -= 255;
      return e2[t3];
    }, n2;
  })(), c = function(e2, t2) {
    if (void 0 === e2.length) throw e2.length + "/" + t2;
    let n2 = (function() {
      let n3 = 0;
      for (; n3 < e2.length && 0 == e2[n3]; ) n3 += 1;
      let r3 = Array(e2.length - n3 + t2);
      for (let t3 = 0; t3 < e2.length - n3; t3 += 1) r3[t3] = e2[t3 + n3];
      return r3;
    })(), r2 = {};
    return r2.getAt = function(e3) {
      return n2[e3];
    }, r2.getLength = function() {
      return n2.length;
    }, r2.multiply = function(e3) {
      let t3 = Array(r2.getLength() + e3.getLength() - 1);
      for (let n3 = 0; n3 < r2.getLength(); n3 += 1) for (let o2 = 0; o2 < e3.getLength(); o2 += 1) t3[n3 + o2] ^= s.gexp(s.glog(r2.getAt(n3)) + s.glog(e3.getAt(o2)));
      return c(t3, 0);
    }, r2.mod = function(e3) {
      if (r2.getLength() - e3.getLength() < 0) return r2;
      let t3 = s.glog(r2.getAt(0)) - s.glog(e3.getAt(0)), n3 = Array(r2.getLength());
      for (let e4 = 0; e4 < r2.getLength(); e4 += 1) n3[e4] = r2.getAt(e4);
      for (let r3 = 0; r3 < e3.getLength(); r3 += 1) n3[r3] ^= s.gexp(s.glog(e3.getAt(r3)) + t3);
      return c(n3, 0).mod(e3);
    }, r2;
  }, f = (function() {
    let e2 = [[1, 26, 19], [1, 26, 16], [1, 26, 13], [1, 26, 9], [1, 44, 34], [1, 44, 28], [1, 44, 22], [1, 44, 16], [1, 70, 55], [1, 70, 44], [2, 35, 17], [2, 35, 13], [1, 100, 80], [2, 50, 32], [2, 50, 24], [4, 25, 9], [1, 134, 108], [2, 67, 43], [2, 33, 15, 2, 34, 16], [2, 33, 11, 2, 34, 12], [2, 86, 68], [4, 43, 27], [4, 43, 19], [4, 43, 15], [2, 98, 78], [4, 49, 31], [2, 32, 14, 4, 33, 15], [4, 39, 13, 1, 40, 14], [2, 121, 97], [2, 60, 38, 2, 61, 39], [4, 40, 18, 2, 41, 19], [4, 40, 14, 2, 41, 15], [2, 146, 116], [3, 58, 36, 2, 59, 37], [4, 36, 16, 4, 37, 17], [4, 36, 12, 4, 37, 13], [2, 86, 68, 2, 87, 69], [4, 69, 43, 1, 70, 44], [6, 43, 19, 2, 44, 20], [6, 43, 15, 2, 44, 16], [4, 101, 81], [1, 80, 50, 4, 81, 51], [4, 50, 22, 4, 51, 23], [3, 36, 12, 8, 37, 13], [2, 116, 92, 2, 117, 93], [6, 58, 36, 2, 59, 37], [4, 46, 20, 6, 47, 21], [7, 42, 14, 4, 43, 15], [4, 133, 107], [8, 59, 37, 1, 60, 38], [8, 44, 20, 4, 45, 21], [12, 33, 11, 4, 34, 12], [3, 145, 115, 1, 146, 116], [4, 64, 40, 5, 65, 41], [11, 36, 16, 5, 37, 17], [11, 36, 12, 5, 37, 13], [5, 109, 87, 1, 110, 88], [5, 65, 41, 5, 66, 42], [5, 54, 24, 7, 55, 25], [11, 36, 12, 7, 37, 13], [5, 122, 98, 1, 123, 99], [7, 73, 45, 3, 74, 46], [15, 43, 19, 2, 44, 20], [3, 45, 15, 13, 46, 16], [1, 135, 107, 5, 136, 108], [10, 74, 46, 1, 75, 47], [1, 50, 22, 15, 51, 23], [2, 42, 14, 17, 43, 15], [5, 150, 120, 1, 151, 121], [9, 69, 43, 4, 70, 44], [17, 50, 22, 1, 51, 23], [2, 42, 14, 19, 43, 15], [3, 141, 113, 4, 142, 114], [3, 70, 44, 11, 71, 45], [17, 47, 21, 4, 48, 22], [9, 39, 13, 16, 40, 14], [3, 135, 107, 5, 136, 108], [3, 67, 41, 13, 68, 42], [15, 54, 24, 5, 55, 25], [15, 43, 15, 10, 44, 16], [4, 144, 116, 4, 145, 117], [17, 68, 42], [17, 50, 22, 6, 51, 23], [19, 46, 16, 6, 47, 17], [2, 139, 111, 7, 140, 112], [17, 74, 46], [7, 54, 24, 16, 55, 25], [34, 37, 13], [4, 151, 121, 5, 152, 122], [4, 75, 47, 14, 76, 48], [11, 54, 24, 14, 55, 25], [16, 45, 15, 14, 46, 16], [6, 147, 117, 4, 148, 118], [6, 73, 45, 14, 74, 46], [11, 54, 24, 16, 55, 25], [30, 46, 16, 2, 47, 17], [8, 132, 106, 4, 133, 107], [8, 75, 47, 13, 76, 48], [7, 54, 24, 22, 55, 25], [22, 45, 15, 13, 46, 16], [10, 142, 114, 2, 143, 115], [19, 74, 46, 4, 75, 47], [28, 50, 22, 6, 51, 23], [33, 46, 16, 4, 47, 17], [8, 152, 122, 4, 153, 123], [22, 73, 45, 3, 74, 46], [8, 53, 23, 26, 54, 24], [12, 45, 15, 28, 46, 16], [3, 147, 117, 10, 148, 118], [3, 73, 45, 23, 74, 46], [4, 54, 24, 31, 55, 25], [11, 45, 15, 31, 46, 16], [7, 146, 116, 7, 147, 117], [21, 73, 45, 7, 74, 46], [1, 53, 23, 37, 54, 24], [19, 45, 15, 26, 46, 16], [5, 145, 115, 10, 146, 116], [19, 75, 47, 10, 76, 48], [15, 54, 24, 25, 55, 25], [23, 45, 15, 25, 46, 16], [13, 145, 115, 3, 146, 116], [2, 74, 46, 29, 75, 47], [42, 54, 24, 1, 55, 25], [23, 45, 15, 28, 46, 16], [17, 145, 115], [10, 74, 46, 23, 75, 47], [10, 54, 24, 35, 55, 25], [19, 45, 15, 35, 46, 16], [17, 145, 115, 1, 146, 116], [14, 74, 46, 21, 75, 47], [29, 54, 24, 19, 55, 25], [11, 45, 15, 46, 46, 16], [13, 145, 115, 6, 146, 116], [14, 74, 46, 23, 75, 47], [44, 54, 24, 7, 55, 25], [59, 46, 16, 1, 47, 17], [12, 151, 121, 7, 152, 122], [12, 75, 47, 26, 76, 48], [39, 54, 24, 14, 55, 25], [22, 45, 15, 41, 46, 16], [6, 151, 121, 14, 152, 122], [6, 75, 47, 34, 76, 48], [46, 54, 24, 10, 55, 25], [2, 45, 15, 64, 46, 16], [17, 152, 122, 4, 153, 123], [29, 74, 46, 14, 75, 47], [49, 54, 24, 10, 55, 25], [24, 45, 15, 46, 46, 16], [4, 152, 122, 18, 153, 123], [13, 74, 46, 32, 75, 47], [48, 54, 24, 14, 55, 25], [42, 45, 15, 32, 46, 16], [20, 147, 117, 4, 148, 118], [40, 75, 47, 7, 76, 48], [43, 54, 24, 22, 55, 25], [10, 45, 15, 67, 46, 16], [19, 148, 118, 6, 149, 119], [18, 75, 47, 31, 76, 48], [34, 54, 24, 34, 55, 25], [20, 45, 15, 61, 46, 16]], t2 = function(e3, t3) {
      let n3 = {};
      return n3.totalCount = e3, n3.dataCount = t3, n3;
    }, n2 = {}, r2 = function(t3, n3) {
      switch (n3) {
        case i.L:
          return e2[(t3 - 1) * 4 + 0];
        case i.M:
          return e2[(t3 - 1) * 4 + 1];
        case i.Q:
          return e2[(t3 - 1) * 4 + 2];
        case i.H:
          return e2[(t3 - 1) * 4 + 3];
        default:
          return;
      }
    };
    return n2.getRSBlocks = function(e3, n3) {
      let o2 = r2(e3, n3);
      if (void 0 === o2) throw "bad rs block @ typeNumber:" + e3 + "/errorCorrectionLevel:" + n3;
      let a2 = o2.length / 3, i2 = [];
      for (let e4 = 0; e4 < a2; e4 += 1) {
        let n4 = o2[3 * e4 + 0], r3 = o2[3 * e4 + 1], a3 = o2[3 * e4 + 2];
        for (let e5 = 0; e5 < n4; e5 += 1) i2.push(t2(r3, a3));
      }
      return i2;
    }, n2;
  })(), h = function() {
    let e2 = [], t2 = 0, n2 = {};
    return n2.getBuffer = function() {
      return e2;
    }, n2.getAt = function(t3) {
      return (e2[Math.floor(t3 / 8)] >>> 7 - t3 % 8 & 1) == 1;
    }, n2.put = function(e3, t3) {
      for (let r2 = 0; r2 < t3; r2 += 1) n2.putBit((e3 >>> t3 - r2 - 1 & 1) == 1);
    }, n2.getLengthInBits = function() {
      return t2;
    }, n2.putBit = function(n3) {
      let r2 = Math.floor(t2 / 8);
      e2.length <= r2 && e2.push(0), n3 && (e2[r2] |= 128 >>> t2 % 8), t2 += 1;
    }, n2;
  }, d = function(e2) {
    let t2 = a.MODE_NUMBER, n2 = {};
    n2.getMode = function() {
      return t2;
    }, n2.getLength = function(t3) {
      return e2.length;
    }, n2.write = function(t3) {
      let n3 = 0;
      for (; n3 + 2 < e2.length; ) t3.put(r2(e2.substring(n3, n3 + 3)), 10), n3 += 3;
      n3 < e2.length && (e2.length - n3 == 1 ? t3.put(r2(e2.substring(n3, n3 + 1)), 4) : e2.length - n3 == 2 && t3.put(r2(e2.substring(n3, n3 + 2)), 7));
    };
    let r2 = function(e3) {
      let t3 = 0;
      for (let n3 = 0; n3 < e3.length; n3 += 1) t3 = 10 * t3 + o2(e3.charAt(n3));
      return t3;
    }, o2 = function(e3) {
      if ("0" <= e3 && e3 <= "9") return e3.charCodeAt(0) - 48;
      throw "illegal char :" + e3;
    };
    return n2;
  }, p = function(e2) {
    let t2 = a.MODE_ALPHA_NUM, n2 = {};
    n2.getMode = function() {
      return t2;
    }, n2.getLength = function(t3) {
      return e2.length;
    }, n2.write = function(t3) {
      let n3 = 0;
      for (; n3 + 1 < e2.length; ) t3.put(45 * r2(e2.charAt(n3)) + r2(e2.charAt(n3 + 1)), 11), n3 += 2;
      n3 < e2.length && t3.put(r2(e2.charAt(n3)), 6);
    };
    let r2 = function(e3) {
      if ("0" <= e3 && e3 <= "9") return e3.charCodeAt(0) - 48;
      if ("A" <= e3 && e3 <= "Z") return e3.charCodeAt(0) - 65 + 10;
      switch (e3) {
        case " ":
          return 36;
        case "$":
          return 37;
        case "%":
          return 38;
        case "*":
          return 39;
        case "+":
          return 40;
        case "-":
          return 41;
        case ".":
          return 42;
        case "/":
          return 43;
        case ":":
          return 44;
        default:
          throw "illegal char :" + e3;
      }
    };
    return n2;
  }, y = function(e2) {
    let t2 = a.MODE_8BIT_BYTE, n2 = o.stringToBytes(e2), r2 = {};
    return r2.getMode = function() {
      return t2;
    }, r2.getLength = function(e3) {
      return n2.length;
    }, r2.write = function(e3) {
      for (let t3 = 0; t3 < n2.length; t3 += 1) e3.put(n2[t3], 8);
    }, r2;
  }, g = function(e2) {
    let t2 = a.MODE_KANJI, n2 = o.stringToBytes;
    !(function(e3, t3) {
      let r3 = n2("友");
      if (2 != r3.length || (r3[0] << 8 | r3[1]) != 38726) throw "sjis not supported.";
    })(0, 0);
    let r2 = n2(e2), i2 = {};
    return i2.getMode = function() {
      return t2;
    }, i2.getLength = function(e3) {
      return ~~(r2.length / 2);
    }, i2.write = function(e3) {
      let t3 = 0;
      for (; t3 + 1 < r2.length; ) {
        let n3 = (255 & r2[t3]) << 8 | 255 & r2[t3 + 1];
        if (33088 <= n3 && n3 <= 40956) n3 -= 33088;
        else if (57408 <= n3 && n3 <= 60351) n3 -= 49472;
        else throw "illegal char at " + (t3 + 1) + "/" + n3;
        n3 = (n3 >>> 8 & 255) * 192 + (255 & n3), e3.put(n3, 13), t3 += 2;
      }
      if (t3 < r2.length) throw "illegal char at " + (t3 + 1);
    }, i2;
  }, v = function() {
    let e2 = [], t2 = {};
    return t2.writeByte = function(t3) {
      e2.push(255 & t3);
    }, t2.writeShort = function(e3) {
      t2.writeByte(e3), t2.writeByte(e3 >>> 8);
    }, t2.writeBytes = function(e3, n2, r2) {
      n2 = n2 || 0, r2 = r2 || e3.length;
      for (let o2 = 0; o2 < r2; o2 += 1) t2.writeByte(e3[o2 + n2]);
    }, t2.writeString = function(e3) {
      for (let n2 = 0; n2 < e3.length; n2 += 1) t2.writeByte(e3.charCodeAt(n2));
    }, t2.toByteArray = function() {
      return e2;
    }, t2.toString = function() {
      let t3 = "";
      t3 += "[";
      for (let n2 = 0; n2 < e2.length; n2 += 1) n2 > 0 && (t3 += ","), t3 += e2[n2];
      return t3 + "]";
    }, t2;
  }, m = function() {
    let e2 = 0, t2 = 0, n2 = 0, r2 = "", o2 = {}, a2 = function(e3) {
      r2 += String.fromCharCode(i2(63 & e3));
    }, i2 = function(e3) {
      if (e3 < 0) throw "n:" + e3;
      if (e3 < 26) return 65 + e3;
      if (e3 < 52) return 97 + (e3 - 26);
      if (e3 < 62) return 48 + (e3 - 52);
      if (62 == e3) return 43;
      if (63 == e3) return 47;
      throw "n:" + e3;
    };
    return o2.writeByte = function(r3) {
      for (e2 = e2 << 8 | 255 & r3, t2 += 8, n2 += 1; t2 >= 6; ) a2(e2 >>> t2 - 6), t2 -= 6;
    }, o2.flush = function() {
      if (t2 > 0 && (a2(e2 << 6 - t2), e2 = 0, t2 = 0), n2 % 3 != 0) {
        let e3 = 3 - n2 % 3;
        for (let t3 = 0; t3 < e3; t3 += 1) r2 += "=";
      }
    }, o2.toString = function() {
      return r2;
    }, o2;
  }, w = function(e2) {
    let t2 = 0, n2 = 0, r2 = 0, o2 = {};
    o2.read = function() {
      for (; r2 < 8; ) {
        if (t2 >= e2.length) {
          if (0 == r2) return -1;
          throw "unexpected end of file./" + r2;
        }
        let o4 = e2.charAt(t2);
        if (t2 += 1, "=" == o4) return r2 = 0, -1;
        o4.match(/^\s$/) || (n2 = n2 << 6 | a2(o4.charCodeAt(0)), r2 += 6);
      }
      let o3 = n2 >>> r2 - 8 & 255;
      return r2 -= 8, o3;
    };
    let a2 = function(e3) {
      if (65 <= e3 && e3 <= 90) return e3 - 65;
      if (97 <= e3 && e3 <= 122) return e3 - 97 + 26;
      if (48 <= e3 && e3 <= 57) return e3 - 48 + 52;
      if (43 == e3) return 62;
      if (47 == e3) return 63;
      throw "c:" + e3;
    };
    return o2;
  }, x = function(e2, t2) {
    let n2 = Array(e2 * t2), r2 = {};
    r2.setPixel = function(t3, r3, o3) {
      n2[r3 * e2 + t3] = o3;
    }, r2.write = function(n3) {
      n3.writeString("GIF87a"), n3.writeShort(e2), n3.writeShort(t2), n3.writeByte(128), n3.writeByte(0), n3.writeByte(0), n3.writeByte(0), n3.writeByte(0), n3.writeByte(0), n3.writeByte(255), n3.writeByte(255), n3.writeByte(255), n3.writeString(","), n3.writeShort(0), n3.writeShort(0), n3.writeShort(e2), n3.writeShort(t2), n3.writeByte(0);
      let r3 = a2(2);
      n3.writeByte(2);
      let o3 = 0;
      for (; r3.length - o3 > 255; ) n3.writeByte(255), n3.writeBytes(r3, o3, 255), o3 += 255;
      n3.writeByte(r3.length - o3), n3.writeBytes(r3, o3, r3.length - o3), n3.writeByte(0), n3.writeString(";");
    };
    let o2 = function(e3) {
      let t3 = 0, n3 = 0, r3 = {};
      return r3.write = function(r4, o3) {
        if (r4 >>> o3 != 0) throw "length over";
        for (; t3 + o3 >= 8; ) e3.writeByte(255 & (r4 << t3 | n3)), o3 -= 8 - t3, r4 >>>= 8 - t3, n3 = 0, t3 = 0;
        n3 = r4 << t3 | n3, t3 += o3;
      }, r3.flush = function() {
        t3 > 0 && e3.writeByte(n3);
      }, r3;
    }, a2 = function(e3) {
      let t3 = 1 << e3, r3 = (1 << e3) + 1, a3 = e3 + 1, l2 = i2();
      for (let e4 = 0; e4 < t3; e4 += 1) l2.add(String.fromCharCode(e4));
      l2.add(String.fromCharCode(t3)), l2.add(String.fromCharCode(r3));
      let u2 = v(), s2 = o2(u2);
      s2.write(t3, a3);
      let c2 = 0, f2 = String.fromCharCode(n2[0]);
      for (c2 += 1; c2 < n2.length; ) {
        let e4 = String.fromCharCode(n2[c2]);
        c2 += 1, l2.contains(f2 + e4) ? f2 += e4 : (s2.write(l2.indexOf(f2), a3), 4095 > l2.size() && (l2.size() == 1 << a3 && (a3 += 1), l2.add(f2 + e4)), f2 = e4);
      }
      return s2.write(l2.indexOf(f2), a3), s2.write(r3, a3), s2.flush(), u2.toByteArray();
    }, i2 = function() {
      let e3 = {}, t3 = 0, n3 = {};
      return n3.add = function(r3) {
        if (n3.contains(r3)) throw "dup key:" + r3;
        e3[r3] = t3, t3 += 1;
      }, n3.size = function() {
        return t3;
      }, n3.indexOf = function(t4) {
        return e3[t4];
      }, n3.contains = function(t4) {
        return void 0 !== e3[t4];
      }, n3;
    };
    return r2;
  }, b = function(e2, t2, n2) {
    let r2 = x(e2, t2);
    for (let o3 = 0; o3 < t2; o3 += 1) for (let t3 = 0; t3 < e2; t3 += 1) r2.setPixel(t3, o3, n2(t3, o3));
    let o2 = v();
    r2.write(o2);
    let a2 = m(), i2 = o2.toByteArray();
    for (let e3 = 0; e3 < i2.length; e3 += 1) a2.writeByte(i2[e3]);
    return a2.flush(), "data:image/gif;base64," + a2;
  };
  o.stringToBytes;
  var k = n(2265);
  function M() {
    return (M = Object.assign ? Object.assign.bind() : function(e2) {
      for (var t2 = 1; t2 < arguments.length; t2++) {
        var n2 = arguments[t2];
        for (var r2 in n2) ({}).hasOwnProperty.call(n2, r2) && (e2[r2] = n2[r2]);
      }
      return e2;
    }).apply(null, arguments);
  }
  function C(e2, t2) {
    if (null == e2) return {};
    var n2, r2, o2 = (function(e3, t3) {
      if (null == e3) return {};
      var n3 = {};
      for (var r3 in e3) if ({}.hasOwnProperty.call(e3, r3)) {
        if (-1 !== t3.indexOf(r3)) continue;
        n3[r3] = e3[r3];
      }
      return n3;
    })(e2, t2);
    if (Object.getOwnPropertySymbols) {
      var a2 = Object.getOwnPropertySymbols(e2);
      for (r2 = 0; r2 < a2.length; r2++) n2 = a2[r2], -1 === t2.indexOf(n2) && {}.propertyIsEnumerable.call(e2, n2) && (o2[n2] = e2[n2]);
    }
    return o2;
  }
  var A = ["bgColor", "bgD", "fgD", "fgColor", "size", "title", "viewBoxSize", "xmlns"], E = { bgColor: r.oneOfType([r.object, r.string]).isRequired, bgD: r.string.isRequired, fgColor: r.oneOfType([r.object, r.string]).isRequired, fgD: r.string.isRequired, size: r.number.isRequired, title: r.string, viewBoxSize: r.number.isRequired, xmlns: r.string }, T = (0, k.forwardRef)(function(e2, t2) {
    var n2 = e2.bgColor, r2 = e2.bgD, o2 = e2.fgD, a2 = e2.fgColor, i2 = e2.size, l2 = e2.title, u2 = e2.viewBoxSize, s2 = e2.xmlns, c2 = C(e2, A);
    return k.createElement("svg", M({}, c2, { height: i2, ref: t2, viewBox: "0 0 ".concat(u2, " ").concat(u2), width: i2, xmlns: void 0 === s2 ? "http://www.w3.org/2000/svg" : s2 }), l2 ? k.createElement("title", null, l2) : null, k.createElement("path", { d: r2, fill: n2 }), k.createElement("path", { d: o2, fill: a2 }));
  });
  T.displayName = "QRCodeSvg", T.propTypes = E;
  var O = ["bgColor", "fgColor", "level", "size", "value"];
  o.stringToBytes = function(e2) {
    return Array.from(new TextEncoder().encode(e2));
  };
  var S = { bgColor: r.oneOfType([r.object, r.string]), fgColor: r.oneOfType([r.object, r.string]), level: r.string, size: r.number, value: r.string.isRequired }, I = (0, k.forwardRef)(function(e2, t2) {
    var n2 = e2.bgColor, r2 = e2.fgColor, a2 = e2.level, i2 = e2.size, l2 = e2.value, u2 = C(e2, O), s2 = o(0, void 0 === a2 ? "L" : a2);
    s2.addData(l2), s2.make();
    var c2 = s2.getModuleCount(), f2 = Array.from({ length: c2 }, function(e3, t3) {
      return Array.from({ length: c2 }, function(e4, n3) {
        return s2.isDark(t3, n3);
      });
    });
    return k.createElement(T, M({}, u2, { bgColor: void 0 === n2 ? "#FFFFFF" : n2, bgD: f2.map(function(e3, t3) {
      return e3.map(function(e4, n3) {
        return e4 ? "" : "M ".concat(n3, " ").concat(t3, " l 1 0 0 1 -1 0 Z");
      }).join(" ");
    }).join(" "), fgColor: void 0 === r2 ? "#000000" : r2, fgD: f2.map(function(e3, t3) {
      return e3.map(function(e4, n3) {
        return e4 ? "M ".concat(n3, " ").concat(t3, " l 1 0 0 1 -1 0 Z") : "";
      }).join(" ");
    }).join(" "), ref: t2, size: void 0 === i2 ? 256 : i2, viewBoxSize: c2 }));
  });
  I.displayName = "QRCode", I.propTypes = S;
}, 2867: function(e, t, n) {
  "use strict";
  n.d(t, { Ls: function() {
    return s;
  } });
  var r = n(8108), o = n(7152), a = n(8347);
  let i = {}, l = {}, u = ({ options: e2 }) => e2.host + e2.path, s = (0, o.Z)({ init: (e2) => (0, a.dQ)(e2, c, 4).map((e3) => {
    let t2 = r.ZP.connect(e3), n2 = u(t2);
    return i[n2] = t2.stream.socket, l[n2] = {}, t2.on("message", (e4, t3) => {
      var _a, _b;
      return (_b = (_a = l[n2])[e4]) == null ? void 0 : _b.call(_a, e4, t3.toString());
    }).on("error", (e4) => console.error(e4)), new Promise((e4) => t2.on("connect", () => e4(t2)));
  }), subscribe: (e2, t2, n2, r2) => {
    let o2 = u(e2);
    return l[o2][t2] = l[o2][n2] = (t3, n3) => r2(t3, n3, e2.publish.bind(e2)), e2.subscribe(t2), e2.subscribe(n2), () => {
      e2.unsubscribe(t2), e2.unsubscribe(n2), delete l[o2][t2], delete l[o2][n2];
    };
  }, announce: (e2, t2) => e2.publish(t2, (0, a.Qs)({ peerId: a._0 })) }), c = ["mqtt.eclipseprojects.io/mqtt", "broker.hivemq.com:8884/mqtt", "broker.emqx.io:8084/mqtt", "test.mosquitto.org:8081/mqtt"].map((e2) => "wss://" + e2);
}, 9131: function(e, t, n) {
  "use strict";
  let r, o;
  n.d(t, { SH: function() {
    return eb;
  }, Ls: function() {
    return ex;
  } });
  var a = n(5856), i = n.t(a, 2);
  let l = BigInt(0), u = BigInt(1), s = BigInt(2), c = BigInt(3), f = BigInt(8), h = Object.freeze({ a: l, b: BigInt(7), P: BigInt("0xfffffffffffffffffffffffffffffffffffffffffffffffffffffffefffffc2f"), n: BigInt("0xfffffffffffffffffffffffffffffffebaaedce6af48a03bbfd25e8cd0364141"), h: u, Gx: BigInt("55066263022277343669578718895168534326250603453777594175500187360389116729240"), Gy: BigInt("32670510020758816978083085130507043184471273380659243275938904335757337482424"), beta: BigInt("0x7ae96a2b657c07106e64479eac3434e99cf0497512f58995c1396c28719501ee") }), d = (e2, t2) => (e2 + t2 / s) / t2, p = { beta: BigInt("0x7ae96a2b657c07106e64479eac3434e99cf0497512f58995c1396c28719501ee"), splitScalar(e2) {
    let { n: t2 } = h, n2 = BigInt("0x3086d221a7d46bcde86c90e49284eb15"), r2 = -u * BigInt("0xe4437ed6010e88286f547fa90abfe4c3"), o2 = BigInt("0x114ca50f7a8e2f3f657c1108d9d44cfd8"), a2 = BigInt("0x100000000000000000000000000000000"), i2 = d(n2 * e2, t2), l2 = d(-r2 * e2, t2), s2 = F(e2 - i2 * n2 - l2 * o2, t2), c2 = F(-i2 * r2 - l2 * n2, t2), f2 = s2 > a2, p2 = c2 > a2;
    if (f2 && (s2 = t2 - s2), p2 && (c2 = t2 - c2), s2 > a2 || c2 > a2) throw Error("splitScalarEndo: Endomorphism failed, k=" + e2);
    return { k1neg: f2, k1: s2, k2neg: p2, k2: c2 };
  } };
  function y(e2) {
    let { a: t2, b: n2 } = h, r2 = F(e2 * e2), o2 = F(r2 * e2);
    return F(o2 + t2 * e2 + n2);
  }
  let g = h.a === l;
  class v extends Error {
    constructor(e2) {
      super(e2);
    }
  }
  function m(e2) {
    if (!(e2 instanceof w)) throw TypeError("JacobianPoint expected");
  }
  class w {
    constructor(e2, t2, n2) {
      this.x = e2, this.y = t2, this.z = n2;
    }
    static fromAffine(e2) {
      if (!(e2 instanceof k)) throw TypeError("JacobianPoint#fromAffine: expected Point");
      return e2.equals(k.ZERO) ? w.ZERO : new w(e2.x, e2.y, u);
    }
    static toAffineBatch(e2) {
      let t2 = (function(e3, t3 = h.P) {
        let n2 = Array(e3.length), r2 = W(e3.reduce((e4, r3, o2) => r3 === l ? e4 : (n2[o2] = e4, F(e4 * r3, t3)), u), t3);
        return e3.reduceRight((e4, r3, o2) => r3 === l ? e4 : (n2[o2] = F(e4 * n2[o2], t3), F(e4 * r3, t3)), r2), n2;
      })(e2.map((e3) => e3.z));
      return e2.map((e3, n2) => e3.toAffine(t2[n2]));
    }
    static normalizeZ(e2) {
      return w.toAffineBatch(e2).map(w.fromAffine);
    }
    equals(e2) {
      m(e2);
      let { x: t2, y: n2, z: r2 } = this, { x: o2, y: a2, z: i2 } = e2, l2 = F(r2 * r2), u2 = F(i2 * i2), s2 = F(t2 * u2), c2 = F(o2 * l2), f2 = F(F(n2 * i2) * u2), h2 = F(F(a2 * r2) * l2);
      return s2 === c2 && f2 === h2;
    }
    negate() {
      return new w(this.x, F(-this.y), this.z);
    }
    double() {
      let { x: e2, y: t2, z: n2 } = this, r2 = F(e2 * e2), o2 = F(t2 * t2), a2 = F(o2 * o2), i2 = e2 + o2, l2 = F(s * (F(i2 * i2) - r2 - a2)), u2 = F(c * r2), h2 = F(u2 * u2), d2 = F(h2 - s * l2), p2 = F(u2 * (l2 - d2) - f * a2);
      return new w(d2, p2, F(s * t2 * n2));
    }
    add(e2) {
      m(e2);
      let { x: t2, y: n2, z: r2 } = this, { x: o2, y: a2, z: i2 } = e2;
      if (o2 === l || a2 === l) return this;
      if (t2 === l || n2 === l) return e2;
      let u2 = F(r2 * r2), c2 = F(i2 * i2), f2 = F(t2 * c2), h2 = F(o2 * u2), d2 = F(F(n2 * i2) * c2), p2 = F(F(a2 * r2) * u2), y2 = F(h2 - f2), g2 = F(p2 - d2);
      if (y2 === l) return g2 === l ? this.double() : w.ZERO;
      let v2 = F(y2 * y2), x2 = F(y2 * v2), b2 = F(f2 * v2), k2 = F(g2 * g2 - x2 - s * b2), M2 = F(g2 * (b2 - k2) - d2 * x2);
      return new w(k2, M2, F(r2 * i2 * y2));
    }
    subtract(e2) {
      return this.add(e2.negate());
    }
    multiplyUnsafe(e2) {
      let t2 = w.ZERO;
      if ("bigint" == typeof e2 && e2 === l) return t2;
      let n2 = j(e2);
      if (n2 === u) return this;
      if (!g) {
        let e3 = t2, r3 = this;
        for (; n2 > l; ) n2 & u && (e3 = e3.add(r3)), r3 = r3.double(), n2 >>= u;
        return e3;
      }
      let { k1neg: r2, k1: o2, k2neg: a2, k2: i2 } = p.splitScalar(n2), s2 = t2, c2 = t2, f2 = this;
      for (; o2 > l || i2 > l; ) o2 & u && (s2 = s2.add(f2)), i2 & u && (c2 = c2.add(f2)), f2 = f2.double(), o2 >>= u, i2 >>= u;
      return r2 && (s2 = s2.negate()), a2 && (c2 = c2.negate()), c2 = new w(F(c2.x * p.beta), c2.y, c2.z), s2.add(c2);
    }
    precomputeWindow(e2) {
      let t2 = g ? 128 / e2 + 1 : 256 / e2 + 1, n2 = [], r2 = this, o2 = r2;
      for (let a2 = 0; a2 < t2; a2++) {
        o2 = r2, n2.push(o2);
        for (let t3 = 1; t3 < 2 ** (e2 - 1); t3++) o2 = o2.add(r2), n2.push(o2);
        r2 = o2.double();
      }
      return n2;
    }
    wNAF(e2, t2) {
      !t2 && this.equals(w.BASE) && (t2 = k.BASE);
      let n2 = t2 && t2._WINDOW_SIZE || 1;
      if (256 % n2) throw Error("Point#wNAF: Invalid precomputation window, must be power of 2");
      let r2 = t2 && b.get(t2);
      !r2 && (r2 = this.precomputeWindow(n2), t2 && 1 !== n2 && (r2 = w.normalizeZ(r2), b.set(t2, r2)));
      let o2 = w.ZERO, a2 = w.BASE, i2 = 1 + (g ? 128 / n2 : 256 / n2), l2 = 2 ** (n2 - 1), s2 = BigInt(2 ** n2 - 1), c2 = 2 ** n2, f2 = BigInt(n2);
      for (let t3 = 0; t3 < i2; t3++) {
        let n3 = t3 * l2, i3 = Number(e2 & s2);
        e2 >>= f2, i3 > l2 && (i3 -= c2, e2 += u);
        let h2 = n3 + Math.abs(i3) - 1, d2 = t3 % 2 != 0, p2 = i3 < 0;
        0 === i3 ? a2 = a2.add(x(d2, r2[n3])) : o2 = o2.add(x(p2, r2[h2]));
      }
      return { p: o2, f: a2 };
    }
    multiply(e2, t2) {
      let n2, r2, o2 = j(e2);
      if (g) {
        let { k1neg: e3, k1: a2, k2neg: i2, k2: l2 } = p.splitScalar(o2), { p: u2, f: s2 } = this.wNAF(a2, t2), { p: c2, f: f2 } = this.wNAF(l2, t2);
        u2 = x(e3, u2), c2 = new w(F((c2 = x(i2, c2)).x * p.beta), c2.y, c2.z), n2 = u2.add(c2), r2 = s2.add(f2);
      } else {
        let { p: e3, f: a2 } = this.wNAF(o2, t2);
        n2 = e3, r2 = a2;
      }
      return w.normalizeZ([n2, r2])[0];
    }
    toAffine(e2) {
      let { x: t2, y: n2, z: r2 } = this, o2 = this.equals(w.ZERO);
      null == e2 && (e2 = o2 ? f : W(r2));
      let a2 = e2, i2 = F(a2 * a2), l2 = F(i2 * a2), s2 = F(t2 * i2), c2 = F(n2 * l2), h2 = F(r2 * a2);
      if (o2) return k.ZERO;
      if (h2 !== u) throw Error("invZ was invalid");
      return new k(s2, c2);
    }
  }
  function x(e2, t2) {
    let n2 = t2.negate();
    return e2 ? n2 : t2;
  }
  w.BASE = new w(h.Gx, h.Gy, u), w.ZERO = new w(l, u, l);
  let b = /* @__PURE__ */ new WeakMap();
  class k {
    constructor(e2, t2) {
      this.x = e2, this.y = t2;
    }
    _setWindowSize(e2) {
      this._WINDOW_SIZE = e2, b.delete(this);
    }
    hasEvenY() {
      return this.y % s === l;
    }
    static fromCompressedHex(e2) {
      let t2 = 32 === e2.length, n2 = q(t2 ? e2 : e2.subarray(1));
      if (!X(n2)) throw Error("Point is not on curve");
      let r2 = (function(e3) {
        let { P: t3 } = h, n3 = BigInt(6), r3 = BigInt(11), o3 = BigInt(22), a3 = BigInt(23), i2 = BigInt(44), l2 = BigInt(88), u2 = e3 * e3 * e3 % t3, f2 = u2 * u2 * e3 % t3, d2 = H(f2, c) * f2 % t3, p2 = H(d2, c) * f2 % t3, y2 = H(p2, s) * u2 % t3, g2 = H(y2, r3) * y2 % t3, v2 = H(g2, o3) * g2 % t3, m2 = H(v2, i2) * v2 % t3, w2 = H(m2, l2) * m2 % t3, x2 = H(w2, i2) * v2 % t3, b2 = H(x2, c) * f2 % t3, k2 = H(b2, a3) * g2 % t3, M2 = H(k2, n3) * u2 % t3, C2 = H(M2, s);
        if (C2 * C2 % t3 !== e3) throw Error("Cannot find square root");
        return C2;
      })(y(n2)), o2 = (r2 & u) === u;
      t2 ? o2 && (r2 = F(-r2)) : (1 & e2[0]) == 1 !== o2 && (r2 = F(-r2));
      let a2 = new k(n2, r2);
      return a2.assertValidity(), a2;
    }
    static fromUncompressedHex(e2) {
      let t2 = new k(q(e2.subarray(1, 33)), q(e2.subarray(33, 65)));
      return t2.assertValidity(), t2;
    }
    static fromHex(e2) {
      let t2 = V(e2), n2 = t2.length, r2 = t2[0];
      if (32 === n2 || 33 === n2 && (2 === r2 || 3 === r2)) return this.fromCompressedHex(t2);
      if (65 === n2 && 4 === r2) return this.fromUncompressedHex(t2);
      throw Error(`Point.fromHex: received invalid point. Expected 32-33 compressed bytes or 65 uncompressed bytes, not ${n2}`);
    }
    static fromPrivateKey(e2) {
      return k.BASE.multiply($(e2));
    }
    static fromSignature(e2, t2, n2) {
      let { r: r2, s: o2 } = (function(e3) {
        if (e3 instanceof A) return e3.assertValidity(), e3;
        try {
          return A.fromDER(e3);
        } catch (t3) {
          return A.fromCompact(e3);
        }
      })(t2);
      if (![0, 1, 2, 3].includes(n2)) throw Error("Cannot recover: invalid recovery bit");
      let a2 = (function(e3, t3 = false) {
        let n3 = (function(e4) {
          let t4 = 8 * e4.length - 256, n4 = q(e4);
          return t4 > 0 ? n4 >> BigInt(t4) : n4;
        })(e3);
        if (t3) return n3;
        let { n: r3 } = h;
        return n3 >= r3 ? n3 - r3 : n3;
      })(V(e2)), { n: i2 } = h, l2 = 2 === n2 || 3 === n2 ? r2 + i2 : r2, u2 = W(l2, i2), s2 = F(-a2 * u2, i2), c2 = F(o2 * u2, i2), f2 = 1 & n2 ? "03" : "02", d2 = k.fromHex(f2 + R(l2)), p2 = k.BASE.multiplyAndAddUnsafe(d2, s2, c2);
      if (!p2) throw Error("Cannot recover signature: point at infinify");
      return p2.assertValidity(), p2;
    }
    toRawBytes(e2 = false) {
      return P(this.toHex(e2));
    }
    toHex(e2 = false) {
      let t2 = R(this.x);
      if (!e2) return `04${t2}${R(this.y)}`;
      {
        let e3 = this.hasEvenY() ? "02" : "03";
        return `${e3}${t2}`;
      }
    }
    toHexX() {
      return this.toHex(true).slice(2);
    }
    toRawX() {
      return this.toRawBytes(true).slice(1);
    }
    assertValidity() {
      let e2 = "Point is not on elliptic curve", { x: t2, y: n2 } = this;
      if (!X(t2) || !X(n2)) throw Error(e2);
      let r2 = F(n2 * n2);
      if (F(r2 - y(t2)) !== l) throw Error(e2);
    }
    equals(e2) {
      return this.x === e2.x && this.y === e2.y;
    }
    negate() {
      return new k(this.x, F(-this.y));
    }
    double() {
      return w.fromAffine(this).double().toAffine();
    }
    add(e2) {
      return w.fromAffine(this).add(w.fromAffine(e2)).toAffine();
    }
    subtract(e2) {
      return this.add(e2.negate());
    }
    multiply(e2) {
      return w.fromAffine(this).multiply(e2, this).toAffine();
    }
    multiplyAndAddUnsafe(e2, t2, n2) {
      let r2 = w.fromAffine(this), o2 = t2 === l || t2 === u || this !== k.BASE ? r2.multiplyUnsafe(t2) : r2.multiply(t2), a2 = w.fromAffine(e2).multiplyUnsafe(n2), i2 = o2.add(a2);
      return i2.equals(w.ZERO) ? void 0 : i2.toAffine();
    }
  }
  function M(e2) {
    return Number.parseInt(e2[0], 16) >= 8 ? "00" + e2 : e2;
  }
  function C(e2) {
    if (e2.length < 2 || 2 !== e2[0]) throw Error(`Invalid signature integer tag: ${I(e2)}`);
    let t2 = e2[1], n2 = e2.subarray(2, t2 + 2);
    if (!t2 || n2.length !== t2) throw Error("Invalid signature integer: wrong length");
    if (0 === n2[0] && n2[1] <= 127) throw Error("Invalid signature integer: trailing length");
    return { data: q(n2), left: e2.subarray(t2 + 2) };
  }
  k.BASE = new k(h.Gx, h.Gy), k.ZERO = new k(l, l);
  class A {
    constructor(e2, t2) {
      this.r = e2, this.s = t2, this.assertValidity();
    }
    static fromCompact(e2) {
      let t2 = E(e2), n2 = "Signature.fromCompact";
      if ("string" != typeof e2 && !t2) throw TypeError(`${n2}: Expected string or Uint8Array`);
      let r2 = t2 ? I(e2) : e2;
      if (128 !== r2.length) throw Error(`${n2}: Expected 64-byte hex`);
      return new A(z(r2.slice(0, 64)), z(r2.slice(64, 128)));
    }
    static fromDER(e2) {
      let t2 = E(e2);
      if ("string" != typeof e2 && !t2) throw TypeError("Signature.fromDER: Expected string or Uint8Array");
      let { r: n2, s: r2 } = (function(e3) {
        if (e3.length < 2 || 48 != e3[0]) throw Error(`Invalid signature tag: ${I(e3)}`);
        if (e3[1] !== e3.length - 2) throw Error("Invalid signature: incorrect length");
        let { data: t3, left: n3 } = C(e3.subarray(2)), { data: r3, left: o2 } = C(n3);
        if (o2.length) throw Error(`Invalid signature: left bytes after parsing: ${I(o2)}`);
        return { r: t3, s: r3 };
      })(t2 ? e2 : P(e2));
      return new A(n2, r2);
    }
    static fromHex(e2) {
      return this.fromDER(e2);
    }
    assertValidity() {
      let { r: e2, s: t2 } = this;
      if (!U(e2)) throw Error("Invalid Signature: r must be 0 < r < n");
      if (!U(t2)) throw Error("Invalid Signature: s must be 0 < s < n");
    }
    hasHighS() {
      let e2 = h.n >> u;
      return this.s > e2;
    }
    normalizeS() {
      return this.hasHighS() ? new A(this.r, F(-this.s, h.n)) : this;
    }
    toDERRawBytes() {
      return P(this.toDERHex());
    }
    toDERHex() {
      let e2 = M(L(this.s)), t2 = M(L(this.r)), n2 = e2.length / 2, r2 = t2.length / 2, o2 = L(n2), a2 = L(r2), i2 = L(r2 + n2 + 4);
      return `30${i2}02${a2}${t2}02${o2}${e2}`;
    }
    toRawBytes() {
      return this.toDERRawBytes();
    }
    toHex() {
      return this.toDERHex();
    }
    toCompactRawBytes() {
      return P(this.toCompactHex());
    }
    toCompactHex() {
      return R(this.r) + R(this.s);
    }
  }
  function E(e2) {
    return e2 instanceof Uint8Array || ArrayBuffer.isView(e2) && "Uint8Array" === e2.constructor.name;
  }
  function T(e2) {
    if (!E(e2)) throw Error("Uint8Array expected");
  }
  function O(...e2) {
    if (e2.every(T), 1 === e2.length) return e2[0];
    let t2 = new Uint8Array(e2.reduce((e3, t3) => e3 + t3.length, 0));
    for (let n2 = 0, r2 = 0; n2 < e2.length; n2++) {
      let o2 = e2[n2];
      t2.set(o2, r2), r2 += o2.length;
    }
    return t2;
  }
  let S = Array.from({ length: 256 }, (e2, t2) => t2.toString(16).padStart(2, "0"));
  function I(e2) {
    T(e2);
    let t2 = "";
    for (let n2 = 0; n2 < e2.length; n2++) t2 += S[e2[n2]];
    return t2;
  }
  let Z = { _0: 48, _9: 57, A: 65, F: 70, a: 97, f: 102 };
  function D(e2) {
    return e2 >= Z._0 && e2 <= Z._9 ? e2 - Z._0 : e2 >= Z.A && e2 <= Z.F ? e2 - (Z.A - 10) : e2 >= Z.a && e2 <= Z.f ? e2 - (Z.a - 10) : void 0;
  }
  function P(e2) {
    if ("string" != typeof e2) throw Error("hex string expected, got " + typeof e2);
    let t2 = e2.length, n2 = t2 / 2;
    if (t2 % 2) throw Error("hex string expected, got unpadded hex of length " + t2);
    let r2 = new Uint8Array(n2);
    for (let t3 = 0, o2 = 0; t3 < n2; t3++, o2 += 2) {
      let n3 = D(e2.charCodeAt(o2)), a2 = D(e2.charCodeAt(o2 + 1));
      if (void 0 === n3 || void 0 === a2) throw Error('hex string expected, got non-hex character "' + (e2[o2] + e2[o2 + 1]) + '" at index ' + o2);
      r2[t3] = 16 * n3 + a2;
    }
    return r2;
  }
  let N = BigInt("0x10000000000000000000000000000000000000000000000000000000000000000");
  function R(e2) {
    if ("bigint" != typeof e2) throw Error("Expected bigint");
    if (!(l <= e2 && e2 < N)) throw Error("Expected number 0 <= n < 2^256");
    return e2.toString(16).padStart(64, "0");
  }
  function B(e2) {
    let t2 = P(R(e2));
    if (32 !== t2.length) throw Error("Error: expected 32 bytes");
    return t2;
  }
  function L(e2) {
    let t2 = e2.toString(16);
    return 1 & t2.length ? `0${t2}` : t2;
  }
  function z(e2) {
    if ("string" != typeof e2) throw TypeError("hexToNumber: expected string, got " + typeof e2);
    return BigInt(`0x${e2}`);
  }
  function q(e2) {
    return z(I(e2));
  }
  function V(e2) {
    return E(e2) ? Uint8Array.from(e2) : P(e2);
  }
  function j(e2) {
    if ("number" == typeof e2 && Number.isSafeInteger(e2) && e2 > 0) return BigInt(e2);
    if ("bigint" == typeof e2 && U(e2)) return e2;
    throw TypeError("Expected valid private scalar: 0 < scalar < curve.n");
  }
  function F(e2, t2 = h.P) {
    let n2 = e2 % t2;
    return n2 >= l ? n2 : t2 + n2;
  }
  function H(e2, t2) {
    let { P: n2 } = h, r2 = e2;
    for (; t2-- > l; ) r2 *= r2, r2 %= n2;
    return r2;
  }
  function W(e2, t2 = h.P) {
    if (e2 === l || t2 <= l) throw Error(`invert: expected positive integers, got n=${e2} mod=${t2}`);
    let n2 = F(e2, t2), r2 = t2, o2 = l, a2 = u, i2 = u, s2 = l;
    for (; n2 !== l; ) {
      let e3 = r2 / n2, t3 = r2 % n2, l2 = o2 - i2 * e3, u2 = a2 - s2 * e3;
      r2 = n2, n2 = t3, o2 = i2, a2 = s2, i2 = l2, s2 = u2;
    }
    if (r2 !== u) throw Error("invert: does not exist");
    return F(o2, t2);
  }
  function U(e2) {
    return l < e2 && e2 < h.n;
  }
  function X(e2) {
    return l < e2 && e2 < h.P;
  }
  function $(e2) {
    let t2;
    if ("bigint" == typeof e2) t2 = e2;
    else if ("number" == typeof e2 && Number.isSafeInteger(e2) && e2 > 0) t2 = BigInt(e2);
    else if ("string" == typeof e2) {
      if (64 !== e2.length) throw Error("Expected 32 bytes of private key");
      t2 = z(e2);
    } else if (E(e2)) {
      if (32 !== e2.length) throw Error("Expected 32 bytes of private key");
      t2 = q(e2);
    } else throw TypeError("Expected valid private key");
    if (!U(t2)) throw Error("Expected private key: 0 < key < n");
    return t2;
  }
  function Y(e2) {
    return F(q(e2), h.n);
  }
  class Q {
    constructor(e2, t2) {
      this.r = e2, this.s = t2, this.assertValidity();
    }
    static fromHex(e2) {
      let t2 = V(e2);
      if (64 !== t2.length) throw TypeError(`SchnorrSignature.fromHex: expected 64 bytes, not ${t2.length}`);
      return new Q(q(t2.subarray(0, 32)), q(t2.subarray(32, 64)));
    }
    assertValidity() {
      let { r: e2, s: t2 } = this;
      if (!X(e2) || !U(t2)) throw Error("Invalid signature");
    }
    toHex() {
      return R(this.r) + R(this.s);
    }
    toRawBytes() {
      return P(this.toHex());
    }
  }
  class G {
    constructor(e2, t2, n2 = ea.randomBytes()) {
      if (null == e2) throw TypeError(`sign: Expected valid message, not "${e2}"`);
      this.m = V(e2);
      let { x: r2, scalar: o2 } = this.getScalar($(t2));
      if (this.px = r2, this.d = o2, this.rand = V(n2), 32 !== this.rand.length) throw TypeError("sign: Expected 32 bytes of aux randomness");
    }
    getScalar(e2) {
      let t2 = k.fromPrivateKey(e2), n2 = t2.hasEvenY() ? e2 : h.n - e2;
      return { point: t2, scalar: n2, x: t2.toRawX() };
    }
    initNonce(e2, t2) {
      return B(e2 ^ q(t2));
    }
    finalizeNonce(e2) {
      let t2 = F(q(e2), h.n);
      if (t2 === l) throw Error("sign: Creation of signature failed. k is zero");
      let { point: n2, x: r2, scalar: o2 } = this.getScalar(t2);
      return { R: n2, rx: r2, k: o2 };
    }
    finalizeSig(e2, t2, n2, r2) {
      return new Q(e2.x, F(t2 + n2 * r2, h.n)).toRawBytes();
    }
    error() {
      throw Error("sign: Invalid signature produced");
    }
    calc() {
      return __async(this, null, function* () {
        let { m: e2, d: t2, px: n2, rand: r2 } = this, o2 = ea.taggedHash, a2 = this.initNonce(t2, yield o2(er.aux, r2)), { R: i2, rx: l2, k: u2 } = this.finalizeNonce(yield o2(er.nonce, a2, n2, e2)), s2 = Y(yield o2(er.challenge, l2, n2, e2)), c2 = this.finalizeSig(i2, u2, s2, t2);
        return (yield et(c2, e2, n2)) || this.error(), c2;
      });
    }
    calcSync() {
      let { m: e2, d: t2, px: n2, rand: r2 } = this, o2 = ea.taggedHashSync, a2 = this.initNonce(t2, o2(er.aux, r2)), { R: i2, rx: l2, k: u2 } = this.finalizeNonce(o2(er.nonce, a2, n2, e2)), s2 = Y(o2(er.challenge, l2, n2, e2)), c2 = this.finalizeSig(i2, u2, s2, t2);
      return (function(e3, t3, n3) {
        try {
          let { r: r3, s: o3, m: a3, P: i3 } = J(e3, t3, n3), l3 = Y(ea.taggedHashSync(er.challenge, B(r3), i3.toRawX(), a3));
          return ee(r3, i3, o3, l3);
        } catch (e4) {
          if (e4 instanceof v) throw e4;
          return false;
        }
      })(c2, e2, n2) || this.error(), c2;
    }
  }
  function K(e2, t2, n2) {
    return __async(this, null, function* () {
      return new G(e2, t2, n2).calc();
    });
  }
  function J(e2, t2, n2) {
    let r2 = e2 instanceof Q, o2 = r2 ? e2 : Q.fromHex(e2);
    return r2 && o2.assertValidity(), __spreadProps(__spreadValues({}, o2), { m: V(t2), P: n2 instanceof k ? (n2.assertValidity(), n2) : k.fromHex(n2) });
  }
  function ee(e2, t2, n2, r2) {
    let o2 = k.BASE.multiplyAndAddUnsafe(t2, $(n2), F(-r2, h.n));
    return !!(o2 && o2.hasEvenY()) && o2.x === e2;
  }
  function et(e2, t2, n2) {
    return __async(this, null, function* () {
      try {
        let { r: r2, s: o2, m: a2, P: i2 } = J(e2, t2, n2), l2 = Y(yield ea.taggedHash(er.challenge, B(r2), i2.toRawX(), a2));
        return ee(r2, i2, o2, l2);
      } catch (e3) {
        return false;
      }
    });
  }
  k.BASE._setWindowSize(8);
  let en = { node: i, web: "object" == typeof self && "crypto" in self ? self.crypto : void 0 }, er = { challenge: "BIP0340/challenge", aux: "BIP0340/aux", nonce: "BIP0340/nonce" }, eo = {}, ea = { bytesToHex: I, hexToBytes: P, concatBytes: O, mod: F, invert: W, isValidPrivateKey(e2) {
    try {
      return $(e2), true;
    } catch (e3) {
      return false;
    }
  }, _bigintTo32Bytes: B, _normalizePrivateKey: $, hashToPrivateKey: (e2) => {
    if ((e2 = V(e2)).length < 40 || e2.length > 1024) throw Error("Expected valid bytes of private key as per FIPS 186");
    return B(F(q(e2), h.n - u) + u);
  }, randomBytes: (e2 = 32) => {
    if (en.web) return en.web.getRandomValues(new Uint8Array(e2));
    if (en.node) {
      let { randomBytes: t2 } = en.node;
      return Uint8Array.from(t2(e2));
    }
    throw Error("The environment doesn't have randomBytes function");
  }, randomPrivateKey: () => ea.hashToPrivateKey(ea.randomBytes(40)), precompute(e2 = 8, t2 = k.BASE) {
    let n2 = t2 === k.BASE ? t2 : new k(t2.x, t2.y);
    return n2._setWindowSize(e2), n2.multiply(c), n2;
  }, sha256: (...e2) => __async(null, null, function* () {
    if (en.web) return new Uint8Array(yield en.web.subtle.digest("SHA-256", O(...e2)));
    if (en.node) {
      let { createHash: t2 } = en.node, n2 = t2("sha256");
      return e2.forEach((e3) => n2.update(e3)), Uint8Array.from(n2.digest());
    }
    throw Error("The environment doesn't have sha256 function");
  }), hmacSha256: (e2, ...t2) => __async(null, null, function* () {
    if (en.web) {
      let n2 = yield en.web.subtle.importKey("raw", e2, { name: "HMAC", hash: { name: "SHA-256" } }, false, ["sign"]), r2 = O(...t2);
      return new Uint8Array(yield en.web.subtle.sign("HMAC", n2, r2));
    }
    if (en.node) {
      let { createHmac: n2 } = en.node, r2 = n2("sha256", e2);
      return t2.forEach((e3) => r2.update(e3)), Uint8Array.from(r2.digest());
    }
    throw Error("The environment doesn't have hmac-sha256 function");
  }), sha256Sync: void 0, hmacSha256Sync: void 0, taggedHash: (e2, ...t2) => __async(null, null, function* () {
    let n2 = eo[e2];
    if (void 0 === n2) {
      let t3 = yield ea.sha256(Uint8Array.from(e2, (e3) => e3.charCodeAt(0)));
      n2 = O(t3, t3), eo[e2] = n2;
    }
    return ea.sha256(n2, ...t2);
  }), taggedHashSync: (e2, ...t2) => {
    if ("function" != typeof r) throw new v("sha256Sync is undefined, you need to set it");
    let n2 = eo[e2];
    if (void 0 === n2) {
      let t3 = r(Uint8Array.from(e2, (e3) => e3.charCodeAt(0)));
      n2 = O(t3, t3), eo[e2] = n2;
    }
    return r(n2, ...t2);
  }, _JacobianPoint: w };
  Object.defineProperties(ea, { sha256Sync: { configurable: false, get: () => r, set(e2) {
    r || (r = e2);
  } }, hmacSha256Sync: { configurable: false, get: () => o, set(e2) {
    o || (o = e2);
  } } });
  var ei = n(7152), el = n(8347);
  let eu = {}, es = "EVENT", ec = ea.randomPrivateKey(), ef = (0, el.NC)(k.fromPrivateKey(ec).toRawX()), eh = {}, ed = {}, ep = {}, ey = () => Math.floor(Date.now() / 1e3), eg = (e2) => {
    var _a;
    return (_a = ep[e2]) != null ? _a : ep[e2] = (0, el.LC)(e2, 1e4) + 2e4;
  }, ev = (e2, t2) => __async(null, null, function* () {
    let n2 = { kind: eg(e2), content: t2, pubkey: ef, created_at: ey(), tags: [["x", e2]] }, r2 = (0, el.NC)(new Uint8Array(yield crypto.subtle.digest("SHA-256", (0, el.hg)((0, el.Qs)([0, n2.pubkey, n2.created_at, n2.kind, n2.tags, n2.content])))));
    return (0, el.Qs)([es, __spreadProps(__spreadValues({}, n2), { id: r2, sig: (0, el.NC)(yield K(r2, ec)) })]);
  }), em = (e2, t2) => (eh[e2] = t2, (0, el.Qs)(["REQ", e2, { kinds: [eg(t2)], since: ey(), "#x": [t2] }])), ew = (e2) => (delete eh[e2], (0, el.Qs)(["CLOSE", e2])), ex = (0, ei.Z)({ init: (e2) => (0, el.dQ)(e2, ek, 5, true).map((e3) => {
    let t2 = (0, el.Ze)(e3, (e4) => {
      var _a;
      let [n2, r2, o2, a2] = (0, el.xZ)(e4);
      if (n2 !== es) {
        let e5 = `${el.FR}: relay failure from ${t2.url} - `;
        "NOTICE" === n2 ? console.warn(e5 + r2) : "OK" !== n2 || o2 || console.warn(e5 + a2);
        return;
      }
      (_a = ed[r2]) == null ? void 0 : _a.call(ed, eh[r2], o2.content);
    });
    return eu[e3] = t2, t2.ready;
  }), subscribe: (e2, t2, n2, r2) => {
    let o2 = (0, el.Bu)(64), a2 = (0, el.Bu)(64);
    return ed[o2] = ed[a2] = (t3, n3) => r2(t3, n3, (t4, n4) => __async(null, null, function* () {
      return e2.send(yield ev(t4, n4));
    })), e2.send(em(o2, t2)), e2.send(em(a2, n2)), () => {
      e2.send(ew(o2)), e2.send(ew(a2)), delete ed[o2], delete ed[a2];
    };
  }, announce: (e2, t2) => __async(null, null, function* () {
    return e2.send(yield ev(t2, (0, el.Qs)({ peerId: el._0 })));
  }) }), eb = (0, el.K7)(eu), ek = ["eu.purplerelay.com", "ftp.halifax.rwth-aachen.de/nostr", "multiplexer.huszonegy.world", "nostr.cool110.xyz", "nostr.data.haus", "nostr.grooveix.com", "nostr.huszonegy.world", "nostr.mom", "nostr.sathoarder.com", "nostr.vulpem.com", "relay.fountain.fm", "relay.nostraddress.com", "relay.nostromo.social", "relay.snort.social", "relay.verified-nostr.com", "yabu.me/v2"].map((e2) => "wss://" + e2);
}, 7152: function(e, t, n) {
  "use strict";
  n.d(t, { Z: function() {
    return x;
  } });
  var r = n(8347);
  let o = "AES-GCM", a = {}, i = (e2) => btoa(String.fromCharCode.apply(null, new Uint8Array(e2))), l = (e2) => {
    let t2 = atob(e2);
    return new Uint8Array(t2.length).map((e3, n2) => t2.charCodeAt(n2)).buffer;
  }, u = (e2) => __async(null, null, function* () {
    return a[e2] || (a[e2] = Array.from(new Uint8Array(yield crypto.subtle.digest("SHA-1", (0, r.hg)(e2)))).map((e3) => e3.toString(36)).join(""));
  }), s = (e2, t2, n2) => __async(null, null, function* () {
    return crypto.subtle.importKey("raw", yield crypto.subtle.digest({ name: "SHA-256" }, (0, r.hg)(`${e2}:${t2}:${n2}`)), { name: o }, false, ["encrypt", "decrypt"]);
  }), c = (e2, t2) => __async(null, null, function* () {
    let n2 = crypto.getRandomValues(new Uint8Array(16));
    return n2.join(",") + "$" + i(yield crypto.subtle.encrypt({ name: o, iv: n2 }, yield e2, (0, r.hg)(t2)));
  }), f = (e2, t2) => __async(null, null, function* () {
    let [n2, a2] = t2.split("$");
    return (0, r.X9)(yield crypto.subtle.decrypt({ name: o, iv: new Uint8Array(n2.split(",")) }, yield e2, l(a2)));
  }), h = "icegatheringstatechange", d = "offer";
  var p = (e2, { rtcConfig: t2, rtcPolyfill: n2, turnConfig: o2 }) => {
    let a2 = new (n2 || RTCPeerConnection)(__spreadValues({ iceServers: y.concat(o2 || []) }, t2)), i2 = {}, l2 = false, u2 = false, s2 = null, c2 = (e3) => {
      e3.binaryType = "arraybuffer", e3.bufferedAmountLowThreshold = 65535, e3.onmessage = (e4) => {
        var _a2;
        return (_a2 = i2.data) == null ? void 0 : _a2.call(i2, e4.data);
      }, e3.onopen = () => {
        var _a2;
        return (_a2 = i2.connect) == null ? void 0 : _a2.call(i2);
      }, e3.onclose = () => {
        var _a2;
        return (_a2 = i2.close) == null ? void 0 : _a2.call(i2);
      }, e3.onerror = (e4) => {
        var _a2;
        return (_a2 = i2.error) == null ? void 0 : _a2.call(i2, e4);
      };
    }, f2 = (e3) => Promise.race([new Promise((t3) => {
      let n3 = () => {
        "complete" === e3.iceGatheringState && (e3.removeEventListener(h, n3), t3());
      };
      e3.addEventListener(h, n3), n3();
    }), new Promise((e4) => setTimeout(e4, 5e3))]).then(() => ({ type: e3.localDescription.type, sdp: e3.localDescription.sdp.replace(/a=ice-options:trickle\s\n/g, "") }));
    return e2 ? c2(s2 = a2.createDataChannel("data")) : a2.ondatachannel = ({ channel: e3 }) => {
      s2 = e3, c2(e3);
    }, a2.onnegotiationneeded = () => __async(null, null, function* () {
      var _a2, _b;
      try {
        l2 = true, yield a2.setLocalDescription();
        let e3 = yield f2(a2);
        (_a2 = i2.signal) == null ? void 0 : _a2.call(i2, e3);
      } catch (e3) {
        (_b = i2.error) == null ? void 0 : _b.call(i2, e3);
      } finally {
        l2 = false;
      }
    }), a2.onconnectionstatechange = () => {
      var _a2;
      ["disconnected", "failed", "closed"].includes(a2.connectionState) && ((_a2 = i2.close) == null ? void 0 : _a2.call(i2));
    }, a2.ontrack = (e3) => {
      var _a2, _b;
      (_a2 = i2.track) == null ? void 0 : _a2.call(i2, e3.track, e3.streams[0]), (_b = i2.stream) == null ? void 0 : _b.call(i2, e3.streams[0]);
    }, a2.onremovestream = (e3) => {
      var _a2;
      return (_a2 = i2.stream) == null ? void 0 : _a2.call(i2, e3.stream);
    }, e2 && !a2.canTrickleIceCandidates && a2.onnegotiationneeded(), { created: Date.now(), connection: a2, get channel() {
      return s2;
    }, get isDead() {
      return "closed" === a2.connectionState;
    }, signal(t3) {
      return __async(this, null, function* () {
        var _a2, _b, _c;
        if ((s2 == null ? void 0 : s2.readyState) !== "open" || ((_a2 = t3.sdp) == null ? void 0 : _a2.includes("a=rtpmap"))) try {
          if (t3.type === d) {
            if (l2 || "stable" !== a2.signalingState && !u2) {
              if (e2) return;
              yield (0, r.$6)([a2.setLocalDescription({ type: "rollback" }), a2.setRemoteDescription(t3)]);
            } else yield a2.setRemoteDescription(t3);
            yield a2.setLocalDescription();
            let n3 = yield f2(a2);
            return (_b = i2.signal) == null ? void 0 : _b.call(i2, n3), n3;
          }
          if ("answer" === t3.type) {
            u2 = true;
            try {
              yield a2.setRemoteDescription(t3);
            } finally {
              u2 = false;
            }
          }
        } catch (e3) {
          (_c = i2.error) == null ? void 0 : _c.call(i2, e3);
        }
      });
    }, sendData: (e3) => s2.send(e3), destroy: () => {
      s2 == null ? void 0 : s2.close(), a2.close(), l2 = false, u2 = false;
    }, setHandlers: (e3) => Object.assign(i2, e3), offerPromise: e2 ? new Promise((e3) => i2.signal = (t3) => {
      t3.type === d && e3(t3);
    }) : Promise.resolve(), addStream: (e3) => e3.getTracks().forEach((t3) => a2.addTrack(t3, e3)), removeStream: (e3) => a2.getSenders().filter((t3) => e3.getTracks().includes(t3.track)).forEach((e4) => a2.removeTrack(e4)), addTrack: (e3, t3) => a2.addTrack(e3, t3), removeTrack: (e3) => {
      let t3 = a2.getSenders().find((t4) => t4.track === e3);
      t3 && a2.removeTrack(t3);
    }, replaceTrack: (e3, t3) => {
      let n3 = a2.getSenders().find((t4) => t4.track === e3);
      if (n3) return n3.replaceTrack(t3);
    } };
  };
  let y = [...(0, r.un)(3, (e2, t2) => `stun:stun${t2 || ""}.l.google.com:19302`), "stun:stun.cloudflare.com:3478"].map((e2) => ({ urls: e2 })), g = Object.getPrototypeOf(Uint8Array), v = "bufferedamountlow", m = (e2) => "@_" + e2;
  var w = (e2, t2, n2) => {
    let o2 = {}, a2 = {}, i2 = {}, l2 = {}, u2 = {}, s2 = {}, c2 = {}, f2 = { onPeerJoin: r.EI, onPeerLeave: r.EI, onPeerStream: r.EI, onPeerTrack: r.EI }, h2 = (e3, t3) => (e3 ? Array.isArray(e3) ? e3 : [e3] : (0, r.XP)(o2)).flatMap((e4) => {
      let n3 = o2[e4];
      return n3 ? t3(e4, n3) : (console.warn(`${r.FR}: no peer with id ${e4} found`), []);
    }), d2 = (e3) => {
      o2[e3] && (delete o2[e3], delete l2[e3], delete u2[e3], f2.onPeerLeave(e3), t2(e3));
    }, p2 = (e3) => {
      if (a2[e3]) return i2[e3];
      if (!e3) throw (0, r.QK)("action type argument is required");
      let t3 = (0, r.hg)(e3);
      if (t3.byteLength > 12) throw (0, r.QK)(`action type string "${e3}" (${t3.byteLength}b) exceeds byte limit (12). Hint: choose a shorter name.`);
      let n3 = new Uint8Array(12);
      n3.set(t3);
      let l3 = 0;
      return a2[e3] = { onComplete: r.EI, onProgress: r.EI, setOnComplete: (t4) => a2[e3] = __spreadProps(__spreadValues({}, a2[e3]), { onComplete: t4 }), setOnProgress: (t4) => a2[e3] = __spreadProps(__spreadValues({}, a2[e3]), { onProgress: t4 }), send: (e4, t4, a3, i3) => __async(null, null, function* () {
        if (a3 && "object" != typeof a3) throw (0, r.QK)("action meta argument must be an object");
        let u3 = typeof e4;
        if ("undefined" === u3) throw (0, r.QK)("action data cannot be undefined");
        let s3 = "string" !== u3, c3 = e4 instanceof Blob, f3 = c3 || e4 instanceof ArrayBuffer || e4 instanceof g;
        if (a3 && !f3) throw (0, r.QK)("action meta argument can only be used with binary data");
        let d3 = f3 ? new Uint8Array(c3 ? yield e4.arrayBuffer() : e4) : (0, r.hg)(s3 ? (0, r.Qs)(e4) : e4), p3 = a3 ? (0, r.hg)((0, r.Qs)(a3)) : null, y3 = Math.ceil(d3.byteLength / 16369) + (a3 ? 1 : 0) || 1, m2 = (0, r.un)(y3, (e5, t5) => {
          let r2 = t5 === y3 - 1, o3 = a3 && 0 === t5, i4 = new Uint8Array(15 + (o3 ? p3.byteLength : r2 ? d3.byteLength - 16369 * (y3 - (a3 ? 2 : 1)) : 16369));
          return i4.set(n3), i4.set([l3], 12), i4.set([r2 | o3 << 1 | f3 << 2 | s3 << 3], 13), i4.set([Math.round((t5 + 1) / y3 * 255)], 14), i4.set(a3 ? o3 ? p3 : d3.subarray((t5 - 1) * 16369, 16369 * t5) : d3.subarray(16369 * t5, (t5 + 1) * 16369), 15), i4;
        });
        return l3 = l3 + 1 & 255, (0, r.$6)(h2(t4, (e5, t5) => __async(null, null, function* () {
          let { channel: n4 } = t5, r2 = 0;
          for (; r2 < y3; ) {
            let l4 = m2[r2];
            if (n4.bufferedAmount > n4.bufferedAmountLowThreshold && (yield new Promise((e6) => {
              let t6 = () => {
                n4.removeEventListener(v, t6), e6();
              };
              n4.addEventListener(v, t6);
            })), !o2[e5]) break;
            t5.sendData(l4), r2++, i3 == null ? void 0 : i3(l4[14] / 255, e5, a3);
          }
        })));
      }) }, i2[e3] || (i2[e3] = [a2[e3].send, a2[e3].setOnComplete, a2[e3].setOnProgress]);
    }, y2 = (e3, t3) => {
      var _a, _b;
      let n3 = new Uint8Array(t3), o3 = (0, r.X9)(n3.subarray(0, 12)).replaceAll("\0", ""), [i3] = n3.subarray(12, 13), [u3] = n3.subarray(13, 14), [s3] = n3.subarray(14, 15), c3 = n3.subarray(15);
      if (!a2[o3]) {
        console.warn(`${r.FR}: received message with unregistered type (${o3})`);
        return;
      }
      l2[e3] || (l2[e3] = {}), (_a = l2[e3])[o3] || (_a[o3] = {});
      let f3 = (_b = l2[e3][o3])[i3] || (_b[i3] = { chunks: [] });
      if (2 & u3 ? f3.meta = (0, r.xZ)((0, r.X9)(c3)) : f3.chunks.push(c3), a2[o3].onProgress(s3 / 255, e3, f3.meta), !(1 & u3)) return;
      let h3 = new Uint8Array(f3.chunks.reduce((e4, t4) => e4 + t4.byteLength, 0));
      if (f3.chunks.reduce((e4, t4) => (h3.set(t4, e4), e4 + t4.byteLength), 0), delete l2[e3][o3][i3], 4 & u3) a2[o3].onComplete(h3, e3, f3.meta);
      else {
        let t4 = (0, r.X9)(h3);
        a2[o3].onComplete(8 & u3 ? (0, r.xZ)(t4) : t4, e3);
      }
    }, w2 = () => __async(null, null, function* () {
      yield I(""), yield new Promise((e3) => setTimeout(e3, 99)), (0, r.qh)(o2).forEach(([e3, t3]) => {
        t3.destroy(), delete o2[e3];
      }), n2();
    }), [x2, b] = p2(m("ping")), [k, M] = p2(m("pong")), [C, A] = p2(m("signal")), [E, T] = p2(m("stream")), [O, S] = p2(m("track")), [I, Z] = p2(m("leave"));
    return e2((e3, t3) => {
      o2[t3] || (o2[t3] = e3, e3.setHandlers({ data: (e4) => y2(t3, e4), stream: (e4) => {
        f2.onPeerStream(e4, t3, s2[t3]), delete s2[t3];
      }, track: (e4, n3) => {
        f2.onPeerTrack(e4, n3, t3, c2[t3]), delete c2[t3];
      }, signal: (e4) => C(e4, t3), close: () => d2(t3), error: (e4) => {
        console.error(e4), d2(t3);
      } }), f2.onPeerJoin(t3));
    }), b((e3, t3) => k("", t3)), M((e3, t3) => {
      var _a;
      (_a = u2[t3]) == null ? void 0 : _a.call(u2), delete u2[t3];
    }), A((e3, t3) => {
      var _a;
      return (_a = o2[t3]) == null ? void 0 : _a.signal(e3);
    }), T((e3, t3) => s2[t3] = e3), S((e3, t3) => c2[t3] = e3), Z((e3, t3) => d2(t3)), r.jU && addEventListener("beforeunload", w2), { makeAction: p2, leave: w2, ping: (e3) => __async(null, null, function* () {
      if (!e3) throw (0, r.QK)("ping() must be called with target peer ID");
      let t3 = Date.now();
      return x2("", e3), yield new Promise((t4) => u2[e3] = t4), Date.now() - t3;
    }), getPeers: () => (0, r.sq)((0, r.qh)(o2).map(([e3, t3]) => [e3, t3.connection])), addStream: (e3, t3, n3) => h2(t3, (t4, r2) => __async(null, null, function* () {
      n3 && (yield E(n3, t4)), r2.addStream(e3);
    })), removeStream: (e3, t3) => h2(t3, (t4, n3) => n3.removeStream(e3)), addTrack: (e3, t3, n3, r2) => h2(n3, (n4, o3) => __async(null, null, function* () {
      r2 && (yield O(r2, n4)), o3.addTrack(e3, t3);
    })), removeTrack: (e3, t3) => h2(t3, (t4, n3) => n3.removeTrack(e3)), replaceTrack: (e3, t3, n3, r2) => h2(n3, (n4, o3) => __async(null, null, function* () {
      r2 && (yield O(r2, n4)), o3.replaceTrack(e3, t3);
    })), onPeerJoin: (e3) => f2.onPeerJoin = e3, onPeerLeave: (e3) => f2.onPeerLeave = e3, onPeerStream: (e3) => f2.onPeerStream = e3, onPeerTrack: (e3) => f2.onPeerTrack = e3 };
  }, x = ({ init: e2, subscribe: t2, announce: n2 }) => {
    let o2, a2, i2;
    let l2 = {}, h2 = false;
    return (d2, y2, g2) => {
      var _a;
      let { appId: v2 } = d2;
      if ((_a = l2[v2]) == null ? void 0 : _a[y2]) return l2[v2][y2];
      let m2 = {}, x2 = {}, b = (0, r.KL)(r.FR, v2, y2), k = u(b), M = u((0, r.KL)(b, r._0)), C = s(d2.password || "", v2, y2), A = (e3) => (t3) => __async(null, null, function* () {
        return { type: t3.type, sdp: yield e3(C, t3.sdp) };
      }), E = A(f), T = A(c), O = () => p(true, d2), S = (e3, t3, n3) => {
        var _a2;
        if (x2[t3]) {
          x2[t3] !== e3 && e3.destroy();
          return;
        }
        x2[t3] = e3, z(e3, t3), (_a2 = m2[t3]) == null ? void 0 : _a2.forEach((e4, t4) => {
          t4 !== n3 && e4.destroy();
        }), delete m2[t3];
      }, I = (e3, t3) => {
        x2[t3] === e3 && delete x2[t3];
      }, Z = (e3, t3) => {
        var _a2;
        if (x2[e3]) return;
        let n3 = (_a2 = m2[e3]) == null ? void 0 : _a2[t3];
        n3 && (delete m2[e3][t3], n3.destroy());
      }, D = (e3) => {
        let t3 = [];
        for (a2.forEach((e4) => {
          !e4.isDead && Date.now() - e4.created < 2e4 ? t3.push(e4) : e4.destroy();
        }); t3.length < e3; ) t3.push(O());
        return a2 = t3.slice(e3), (0, r.$6)(t3.slice(0, e3).map((e4) => e4.offerPromise.then(T).then((t4) => ({ peer: e4, offer: t4 }))));
      }, P = (e3, t3) => g2 == null ? void 0 : g2({ error: `incorrect password (${d2.password}) when decrypting ${t3}`, appId: v2, peerId: e3, roomId: y2 }), N = (e3) => (t3, n3, o3) => __async(null, null, function* () {
        var _a2, _b, _c;
        let [a3, i3] = yield (0, r.$6)([k, M]);
        if (t3 !== a3 && t3 !== i3) return;
        let { peerId: l3, offer: s2, answer: c2, peer: f2 } = "string" == typeof n3 ? (0, r.xZ)(n3) : n3;
        if (l3 !== r._0 && !x2[l3]) {
          if (!l3 || s2 || c2) {
            if (s2) {
              let t4;
              if (((_a2 = m2[l3]) == null ? void 0 : _a2[e3]) && r._0 > l3) return;
              let n4 = p(false, d2);
              n4.setHandlers({ connect: () => S(n4, l3, e3), close: () => I(n4, l3) });
              try {
                t4 = yield E(s2);
              } catch (e4) {
                P(l3, "offer");
                return;
              }
              if (n4.isDead) return;
              let [a4, i4] = yield (0, r.$6)([u((0, r.KL)(b, l3)), n4.signal(t4)]);
              o3(a4, (0, r.Qs)({ peerId: r._0, answer: yield T(i4) }));
            } else if (c2) {
              let t4;
              try {
                t4 = yield E(c2);
              } catch (e4) {
                P(l3, "answer");
                return;
              }
              if (f2) f2.setHandlers({ connect: () => S(f2, l3, e3), close: () => I(f2, l3) }), f2.signal(t4);
              else {
                let n4 = (_b = m2[l3]) == null ? void 0 : _b[e3];
                n4 && !n4.isDead && n4.signal(t4);
              }
            }
          } else {
            if ((_c = m2[l3]) == null ? void 0 : _c[e3]) return;
            let [[{ peer: t4, offer: n4 }], a4] = yield (0, r.$6)([D(1), u((0, r.KL)(b, l3))]);
            m2[l3] || (m2[l3] = []), m2[l3][e3] = t4, setTimeout(() => Z(l3, e3), 0.9 * R[e3]), t4.setHandlers({ connect: () => S(t4, l3, e3), close: () => I(t4, l3) }), o3(a4, (0, r.Qs)({ peerId: r._0, offer: n4 }));
          }
        }
      });
      if (!d2) throw (0, r.QK)("requires a config map as the first argument");
      if (!v2 && !d2.firebaseApp) throw (0, r.QK)("config map is missing appId field");
      if (!y2) throw (0, r.QK)("roomId argument required");
      if (!h2) {
        let t3 = e2(d2);
        a2 = (0, r.un)(4, O), o2 = Array.isArray(t3) ? t3 : [t3], h2 = true, i2 = setInterval(() => a2 = a2.filter((e3) => {
          let t4 = Date.now() - e3.created < 57333;
          return t4 || e3.destroy(), t4;
        }), 59052.99);
      }
      let R = o2.map(() => 5333), B = [], L = o2.map((e3, n3) => __async(null, null, function* () {
        return t2(yield e3, yield k, yield M, N(n3), D);
      }));
      (0, r.$6)([k, M]).then(([e3, t3]) => {
        let r2 = (o3, a3) => __async(null, null, function* () {
          let i3 = yield n2(o3, e3, t3);
          "number" == typeof i3 && (R[a3] = i3), B[a3] = setTimeout(() => r2(o3, a3), R[a3]);
        });
        L.forEach((e4, t4) => __async(null, null, function* () {
          yield e4, r2(yield o2[t4], t4);
        }));
      });
      let z = r.EI;
      return l2[v2] || (l2[v2] = {}), l2[v2][y2] = w((e3) => z = e3, (e3) => delete x2[e3], () => {
        delete l2[v2][y2], B.forEach(clearTimeout), L.forEach((e3) => __async(null, null, function* () {
          return (yield e3)();
        })), clearInterval(i2);
      });
    };
  };
}, 8347: function(e, t, n) {
  "use strict";
  n.d(t, { $6: function() {
    return f;
  }, Bu: function() {
    return s;
  }, EI: function() {
    return g;
  }, FR: function() {
    return i;
  }, K7: function() {
    return R;
  }, KL: function() {
    return M;
  }, LC: function() {
    return O;
  }, NC: function() {
    return k;
  }, QK: function() {
    return v;
  }, Qs: function() {
    return E;
  }, X9: function() {
    return b;
  }, XP: function() {
    return y;
  }, Ze: function() {
    return N;
  }, _0: function() {
    return c;
  }, dQ: function() {
    return A;
  }, hg: function() {
    return x;
  }, jU: function() {
    return h;
  }, qh: function() {
    return d;
  }, sq: function() {
    return p;
  }, un: function() {
    return l;
  }, xZ: function() {
    return T;
  } });
  let { floor: r, random: o, sin: a } = Math, i = "Trystero", l = (e2, t2) => Array(e2).fill().map(t2), u = "0123456789AaBbCcDdEeFfGgHhIiJjKkLlMmNnOoPpQqRrSsTtUuVvWwXxYyZz", s = (e2) => l(e2, () => u[r(o() * u.length)]).join(""), c = s(20), f = Promise.all.bind(Promise), h = "undefined" != typeof window, { entries: d, fromEntries: p, keys: y } = Object, g = () => {
  }, v = (e2) => Error(`${i}: ${e2}`), m = new TextEncoder(), w = new TextDecoder(), x = (e2) => m.encode(e2), b = (e2) => w.decode(e2), k = (e2) => e2.reduce((e3, t2) => e3 + t2.toString(16).padStart(2, "0"), ""), M = (...e2) => e2.join("@"), C = (e2, t2) => {
    let n2 = [...e2], o2 = () => {
      let e3 = 1e4 * a(t2++);
      return e3 - r(e3);
    }, i2 = n2.length;
    for (; i2; ) {
      let e3 = r(o2() * i2--);
      [n2[i2], n2[e3]] = [n2[e3], n2[i2]];
    }
    return n2;
  }, A = (e2, t2, n2, r2) => (e2.relayUrls || (r2 ? C(t2, O(e2.appId)) : t2)).slice(0, e2.relayUrls ? e2.relayUrls.length : e2.relayRedundancy || n2), E = JSON.stringify, T = JSON.parse, O = (e2, t2 = Number.MAX_SAFE_INTEGER) => e2.split("").reduce((e3, t3) => e3 + t3.charCodeAt(0), 0) % t2, S = {}, I = /* @__PURE__ */ new Set(), Z = false, D = 0, P = () => {
    if (Z || !h) return;
    Z = true;
    let e2 = () => I.forEach((e3) => e3.reset());
    window.addEventListener("online", e2), document.addEventListener("visibilitychange", () => {
      "hidden" === document.visibilityState ? D = Date.now() : D && Date.now() - D > 8e3 && e2();
    });
  }, N = (e2, t2) => {
    let n2, r2;
    let o2 = {}, a2 = /* @__PURE__ */ new Map();
    o2.ready = new Promise((e3) => n2 = e3);
    let i2 = () => {
      clearTimeout(r2);
      let l2 = new WebSocket(e2);
      l2.onclose = () => {
        var _a;
        (_a = S[e2]) != null ? _a : S[e2] = 3333, r2 = setTimeout(i2, S[e2]), S[e2] = Math.min(2 * S[e2], 1e4);
      }, l2.onmessage = (e3) => t2(e3.data), l2.onopen = () => {
        S[e2] = 3333, a2.forEach((e3) => l2.send(e3)), n2(o2);
      }, o2.socket = l2, o2.url = l2.url;
    };
    return o2.send = (e3) => {
      e3.startsWith('["REQ"') ? a2.set(T(e3)[1], e3) : e3.startsWith('["CLOSE"') && a2.delete(T(e3)[1]), 1 === o2.socket.readyState && o2.socket.send(e3);
    }, o2.reset = () => {
      let t3 = o2.socket;
      t3.onclose = t3.onmessage = t3.onopen = null;
      try {
        t3.close();
      } catch (e3) {
      }
      S[e2] = 3333, i2();
    }, i2(), I.add(o2), P(), o2;
  }, R = (e2) => () => p(d(e2).map(([e3, t2]) => [e3, t2.socket]));
} }]);
