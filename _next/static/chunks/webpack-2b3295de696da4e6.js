!(function() {
  "use strict";
  var e, t, n, r, o, u, i, c, f, a = {}, l = {};
  function s(e2) {
    var t2 = l[e2];
    if (void 0 !== t2) return t2.exports;
    var n2 = l[e2] = { exports: {} }, r2 = true;
    try {
      a[e2].call(n2.exports, n2, n2.exports, s), r2 = false;
    } finally {
      r2 && delete l[e2];
    }
    return n2.exports;
  }
  s.m = a, s.amdO = {}, e = [], s.O = function(t2, n2, r2, o2) {
    if (n2) {
      o2 = o2 || 0;
      for (var u2 = e.length; u2 > 0 && e[u2 - 1][2] > o2; u2--) e[u2] = e[u2 - 1];
      e[u2] = [n2, r2, o2];
      return;
    }
    for (var i2 = 1 / 0, u2 = 0; u2 < e.length; u2++) {
      for (var n2 = e[u2][0], r2 = e[u2][1], o2 = e[u2][2], c2 = true, f2 = 0; f2 < n2.length; f2++) i2 >= o2 && Object.keys(s.O).every(function(e2) {
        return s.O[e2](n2[f2]);
      }) ? n2.splice(f2--, 1) : (c2 = false, o2 < i2 && (i2 = o2));
      if (c2) {
        e.splice(u2--, 1);
        var a2 = r2();
        void 0 !== a2 && (t2 = a2);
      }
    }
    return t2;
  }, s.n = function(e2) {
    var t2 = e2 && e2.__esModule ? function() {
      return e2.default;
    } : function() {
      return e2;
    };
    return s.d(t2, { a: t2 }), t2;
  }, n = Object.getPrototypeOf ? function(e2) {
    return Object.getPrototypeOf(e2);
  } : function(e2) {
    return e2.__proto__;
  }, s.t = function(e2, r2) {
    if (1 & r2 && (e2 = this(e2)), 8 & r2 || "object" == typeof e2 && e2 && (4 & r2 && e2.__esModule || 16 & r2 && "function" == typeof e2.then)) return e2;
    var o2 = /* @__PURE__ */ Object.create(null);
    s.r(o2);
    var u2 = {};
    t = t || [null, n({}), n([]), n(n)];
    for (var i2 = 2 & r2 && e2; "object" == typeof i2 && !~t.indexOf(i2); i2 = n(i2)) Object.getOwnPropertyNames(i2).forEach(function(t2) {
      u2[t2] = function() {
        return e2[t2];
      };
    });
    return u2.default = function() {
      return e2;
    }, s.d(o2, u2), o2;
  }, s.d = function(e2, t2) {
    for (var n2 in t2) s.o(t2, n2) && !s.o(e2, n2) && Object.defineProperty(e2, n2, { enumerable: true, get: t2[n2] });
  }, s.f = {}, s.e = function(e2) {
    return Promise.all(Object.keys(s.f).reduce(function(t2, n2) {
      return s.f[n2](e2, t2), t2;
    }, []));
  }, s.u = function(e2) {
    return "static/chunks/" + (793 === e2 ? "147e179b" : e2) + "." + { 136: "67fffbf9b0a9af8d", 410: "18b45ddc74e30183", 532: "9b6faf1c1013060e", 793: "cab08bd9bcab0127" }[e2] + ".js";
  }, s.miniCssF = function(e2) {
  }, s.g = (function() {
    if ("object" == typeof globalThis) return globalThis;
    try {
      return this || Function("return this")();
    } catch (e2) {
      if ("object" == typeof window) return window;
    }
  })(), s.o = function(e2, t2) {
    return Object.prototype.hasOwnProperty.call(e2, t2);
  }, r = {}, o = "_N_E:", s.l = function(e2, t2, n2, u2) {
    if (r[e2]) {
      r[e2].push(t2);
      return;
    }
    if (void 0 !== n2) for (var i2, c2, f2 = document.getElementsByTagName("script"), a2 = 0; a2 < f2.length; a2++) {
      var l2 = f2[a2];
      if (l2.getAttribute("src") == e2 || l2.getAttribute("data-webpack") == o + n2) {
        i2 = l2;
        break;
      }
    }
    i2 || (c2 = true, (i2 = document.createElement("script")).charset = "utf-8", i2.timeout = 120, s.nc && i2.setAttribute("nonce", s.nc), i2.setAttribute("data-webpack", o + n2), i2.src = s.tu(e2)), r[e2] = [t2];
    var d = function(t3, n3) {
      i2.onerror = i2.onload = null, clearTimeout(p);
      var o2 = r[e2];
      if (delete r[e2], i2.parentNode && i2.parentNode.removeChild(i2), o2 && o2.forEach(function(e3) {
        return e3(n3);
      }), t3) return t3(n3);
    }, p = setTimeout(d.bind(null, void 0, { type: "timeout", target: i2 }), 12e4);
    i2.onerror = d.bind(null, i2.onerror), i2.onload = d.bind(null, i2.onload), c2 && document.head.appendChild(i2);
  }, s.r = function(e2) {
    "undefined" != typeof Symbol && Symbol.toStringTag && Object.defineProperty(e2, Symbol.toStringTag, { value: "Module" }), Object.defineProperty(e2, "__esModule", { value: true });
  }, s.tt = function() {
    return void 0 === u && (u = { createScriptURL: function(e2) {
      return e2;
    } }, "undefined" != typeof trustedTypes && trustedTypes.createPolicy && (u = trustedTypes.createPolicy("nextjs#bundler", u))), u;
  }, s.tu = function(e2) {
    return s.tt().createScriptURL(e2);
  }, s.p = "/klicklab-releases/_next/", i = { 272: 0, 461: 0 }, s.f.j = function(e2, t2) {
    var n2 = s.o(i, e2) ? i[e2] : void 0;
    if (0 !== n2) {
      if (n2) t2.push(n2[2]);
      else if (/^(272|461)$/.test(e2)) i[e2] = 0;
      else {
        var r2 = new Promise(function(t3, r3) {
          n2 = i[e2] = [t3, r3];
        });
        t2.push(n2[2] = r2);
        var o2 = s.p + s.u(e2), u2 = Error();
        s.l(o2, function(t3) {
          if (s.o(i, e2) && (0 !== (n2 = i[e2]) && (i[e2] = void 0), n2)) {
            var r3 = t3 && ("load" === t3.type ? "missing" : t3.type), o3 = t3 && t3.target && t3.target.src;
            u2.message = "Loading chunk " + e2 + " failed.\n(" + r3 + ": " + o3 + ")", u2.name = "ChunkLoadError", u2.type = r3, u2.request = o3, n2[1](u2);
          }
        }, "chunk-" + e2, e2);
      }
    }
  }, s.O.j = function(e2) {
    return 0 === i[e2];
  }, c = function(e2, t2) {
    var n2, r2, o2 = t2[0], u2 = t2[1], c2 = t2[2], f2 = 0;
    if (o2.some(function(e3) {
      return 0 !== i[e3];
    })) {
      for (n2 in u2) s.o(u2, n2) && (s.m[n2] = u2[n2]);
      if (c2) var a2 = c2(s);
    }
    for (e2 && e2(t2); f2 < o2.length; f2++) r2 = o2[f2], s.o(i, r2) && i[r2] && i[r2][0](), i[r2] = 0;
    return s.O(a2);
  }, (f = self.webpackChunk_N_E = self.webpackChunk_N_E || []).forEach(c.bind(null, 0)), f.push = c.bind(null, f.push.bind(f));
})();
