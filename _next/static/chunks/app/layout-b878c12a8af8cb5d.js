(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([[185], { 1298: function(e, t, n) {
  Promise.resolve().then(n.t.bind(n, 2778, 23)), Promise.resolve().then(n.bind(n, 3405)), Promise.resolve().then(n.bind(n, 9439)), Promise.resolve().then(n.bind(n, 480));
}, 9205: function(e, t, n) {
  "use strict";
  n.d(t, { Z: function() {
    return d;
  } });
  var r = n(5583), i = n(6796), a = n(2265), o = (e2) => e2.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase(), l = function() {
    for (var e2 = arguments.length, t2 = Array(e2), n2 = 0; n2 < e2; n2++) t2[n2] = arguments[n2];
    return t2.filter((e3, t3, n3) => !!e3 && "" !== e3.trim() && n3.indexOf(e3) === t3).join(" ").trim();
  }, u = n(1780), c = { xmlns: "http://www.w3.org/2000/svg", width: 24, height: 24, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" }, s = (0, a.forwardRef)((e2, t2) => {
    var { color: n2 = "currentColor", size: o2 = 24, strokeWidth: s2 = 2, absoluteStrokeWidth: d2, className: f = "", children: v, iconNode: p } = e2, m = (0, i._)(e2, ["color", "size", "strokeWidth", "absoluteStrokeWidth", "className", "children", "iconNode"]);
    return (0, a.createElement)("svg", (0, r._)((0, u._)((0, r._)({ ref: t2 }, c), { width: o2, height: o2, stroke: n2, strokeWidth: d2 ? 24 * Number(s2) / Number(o2) : s2, className: l("lucide", f) }), m), [...p.map((e3) => {
      var [t3, n3] = e3;
      return (0, a.createElement)(t3, n3);
    }), ...Array.isArray(v) ? v : [v]]);
  }), d = (e2, t2) => {
    var n2 = (0, a.forwardRef)((n3, u2) => {
      var { className: c2 } = n3, d2 = (0, i._)(n3, ["className"]);
      return (0, a.createElement)(s, (0, r._)({ ref: u2, iconNode: t2, className: l("lucide-".concat(o(e2)), c2) }, d2));
    });
    return n2.displayName = "".concat(e2), n2;
  };
}, 3245: function(e, t, n) {
  "use strict";
  n.d(t, { Z: function() {
    return r;
  } });
  var r = (0, n(9205).Z)("Info", [["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }], ["path", { d: "M12 16v-4", key: "1dtifu" }], ["path", { d: "M12 8h.01", key: "e9boi3" }]]);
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
}, 3405: function(e, t, n) {
  "use strict";
  n.d(t, { default: function() {
    return d;
  } });
  var r = n(5583), i = n(1780), a = n(7437), o = n(2265), l = n(8930), u = n(6865), c = n(3245), s = n(56);
  function d() {
    var e2, t2, n2, [, d2] = (0, o.useState)(0), [f, v] = (0, o.useState)(null), [p, m] = (0, o.useState)(""), h = (0, o.useRef)(null), k = (0, o.useRef)(null), x = (0, o.useRef)("");
    x.current = p;
    var y = null !== (e2 = (0, s.Xv)()[0]) && void 0 !== e2 ? e2 : null;
    (0, o.useEffect)(() => (0, s.Ak)(() => d2((e3) => e3 + 1)), []), (0, o.useEffect)(() => {
      if (y) {
        var e3, t3, n3 = document.activeElement;
        k.current = y, v(null), m(null !== (t3 = null === (e3 = y.input) || void 0 === e3 ? void 0 : e3.value) && void 0 !== t3 ? t3 : "");
        var r2 = setTimeout(() => {
          var e4, t4, n4, r3 = y.input ? null === (e4 = h.current) || void 0 === e4 ? void 0 : e4.querySelector("input") : null === (t4 = h.current) || void 0 === t4 ? void 0 : t4.querySelector('[data-b="'.concat(null !== (n4 = y.focus) && void 0 !== n4 ? n4 : y.cancel, '"]'));
          null == r3 || r3.focus(), r3 instanceof HTMLInputElement && r3.select();
        }, 0);
        return () => {
          var e4;
          clearTimeout(r2), v(y), setTimeout(() => v((e5) => (null == e5 ? void 0 : e5.key) === y.key ? null : e5), 130), (null == n3 ? void 0 : n3.isConnected) && (null === (e4 = n3.focus) || void 0 === e4 || e4.call(n3));
        };
      }
    }, [null == y ? void 0 : y.key]), (0, o.useEffect)(() => {
      var e3 = (e4) => {
        var t3 = (0, s.Xv)()[0];
        if (t3 && (e4.stopImmediatePropagation(), "keydown" === e4.type)) {
          var n3, r2 = [...null !== (o2 = null === (a2 = h.current) || void 0 === a2 ? void 0 : a2.querySelectorAll("input,[data-b]")) && void 0 !== o2 ? o2 : []], i2 = r2.indexOf(document.activeElement);
          if ("Escape" === e4.key) e4.preventDefault(), t3.done({ id: t3.cancel, value: x.current });
          else if ("Enter" === e4.key) {
            if (e4.preventDefault(), e4.repeat) return;
            var a2, o2, l2, u2, c2, d3 = null !== (c2 = null !== (u2 = null === (l2 = r2[i2]) || void 0 === l2 ? void 0 : l2.dataset.b) && void 0 !== u2 ? u2 : t3.focus) && void 0 !== c2 ? c2 : t3.cancel;
            t3.done({ id: d3, value: x.current });
          } else "Tab" !== e4.key && ("ArrowLeft" !== e4.key && "ArrowRight" !== e4.key && "ArrowUp" !== e4.key && "ArrowDown" !== e4.key || document.activeElement instanceof HTMLInputElement) || (e4.preventDefault(), null === (n3 = r2[(i2 + (e4.shiftKey || "ArrowLeft" === e4.key || "ArrowUp" === e4.key ? -1 : 1) + r2.length) % r2.length]) || void 0 === n3 || n3.focus());
        }
      };
      return window.addEventListener("keydown", e3, true), window.addEventListener("keyup", e3, true), () => {
        window.removeEventListener("keydown", e3, true), window.removeEventListener("keyup", e3, true);
      };
    }, []);
    var g = null != y ? y : f;
    if (!g) return null;
    var b = !y, w = null !== (t2 = g.tone) && void 0 !== t2 ? t2 : "neutral", E = "danger" === w ? l.Z : "warning" === w ? u.Z : c.Z;
    return (0, a.jsx)("div", (0, i._)((0, r._)({ className: "kl-backdrop kl-ask fixed inset-0 flex items-center justify-center p-4 ".concat(b ? "kl-leaving" : ""), style: { zIndex: 100020 } }, b ? {} : { "data-kl-modal": true }), { onPointerDown: (e3) => e3.stopPropagation(), onClick: (e3) => {
      e3.stopPropagation(), e3.target !== e3.currentTarget || b || g.done({ id: g.cancel, value: p });
    }, children: (0, a.jsxs)("div", { ref: h, className: "kl-dialog w-[min(94vw,420px)] p-4", "data-tone": w, role: "alertdialog", "aria-modal": "true", "aria-label": g.title, children: [(0, a.jsxs)("div", { className: "flex items-start gap-2.5", children: [(0, a.jsx)(E, { size: 16, className: "mt-0.5 shrink-0 ".concat("danger" === w ? "text-red-400" : "warning" === w ? "text-amber" : "text-cyan") }), (0, a.jsxs)("div", { className: "min-w-0 flex-1", children: [(0, a.jsx)("div", { className: "break-words text-sm font-bold text-zinc-100", children: g.title }), g.message && (0, a.jsx)("div", { className: "mt-1 whitespace-pre-line text-xs leading-relaxed text-zinc-400", children: g.message })] })] }), g.input && (0, a.jsx)("input", { value: p, onChange: (e3) => m(e3.target.value), "aria-label": null !== (n2 = g.input.label) && void 0 !== n2 ? n2 : g.title, className: "mt-3 h-9 w-full rounded border border-line bg-stage px-2.5 text-sm text-zinc-100 outline-none focus:border-neon/60" }), (0, a.jsx)("div", { className: "mt-4 flex gap-2 ".concat(g.stacked ? "flex-col" : "flex-wrap justify-end"), children: g.buttons.map((e3) => (0, a.jsx)("button", { "data-b": e3.id, className: "btn !min-h-[36px] !px-4 ".concat(g.stacked ? "!justify-start text-left" : "", " ").concat("danger" === e3.kind ? "btn-danger" : "primary" === e3.kind ? "btn-primary" : ""), onClick: () => g.done({ id: e3.id, value: p }), children: (0, a.jsxs)("span", { children: [(0, a.jsx)("span", { className: "block font-bold", children: e3.label }), e3.hint && (0, a.jsx)("span", { className: "block text-[10px] font-normal text-zinc-400", children: e3.hint })] }) }, e3.id)) })] }) }));
  }
}, 9439: function(e, t, n) {
  "use strict";
  n.d(t, { default: function() {
    return i;
  } });
  var r = n(2265);
  function i() {
    return (0, r.useEffect)(() => {
      var e2 = (e3) => {
        var t3 = parseFloat(e3.min || "0"), n3 = parseFloat(e3.max || "100"), r3 = n3 > t3 ? (parseFloat(e3.value) - t3) / (n3 - t3) * 100 : 0, i2 = "".concat(Math.max(0, Math.min(100, r3)).toFixed(1), "%");
        e3.style.getPropertyValue("--fill") !== i2 && e3.style.setProperty("--fill", i2);
      }, t2 = () => document.querySelectorAll('input[type="range"]').forEach(e2), n2 = (t3) => {
        var n3 = t3.target;
        n3 instanceof HTMLInputElement && "range" === n3.type && e2(n3);
      };
      document.addEventListener("input", n2, true);
      var r2 = setInterval(t2, 250);
      return t2(), () => {
        document.removeEventListener("input", n2, true), clearInterval(r2);
      };
    }, []), null;
  }
}, 480: function(e, t, n) {
  "use strict";
  n.d(t, { default: function() {
    return o;
  } });
  var r = n(7437), i = n(2265), a = n(6931);
  function o() {
    var [e2, t2] = (0, i.useState)([]);
    return ((0, i.useEffect)(() => (0, a.p)((e3) => {
      t2((t3) => t3.some((t4) => t4.text === e3.text && t4.kind === e3.kind) ? t3 : [...t3.slice(-2), e3]), setTimeout(() => t2((t3) => t3.filter((t4) => t4.id !== e3.id)), 5e3);
    }), []), e2.length) ? (0, r.jsx)("div", { className: "pointer-events-none fixed inset-x-0 top-0 z-[10000] flex flex-col items-center gap-2 p-3", style: { paddingTop: "max(12px, env(safe-area-inset-top))", right: "var(--kl-dock-w, 0px)" }, children: e2.map((e3) => (0, r.jsx)("div", { role: "status", className: "pointer-events-auto max-w-md rounded-xl border px-4 py-3 text-sm font-semibold shadow-2xl ".concat("error" === e3.kind ? "border-red-500/60 bg-red-950 text-red-100" : "ok" === e3.kind ? "border-indigo-500/60 bg-indigo-950 text-indigo-100" : "border-line bg-panel text-zinc-100"), onClick: () => t2((t3) => t3.filter((t4) => t4.id !== e3.id)), children: e3.text }, e3.id)) }) : null;
  }
}, 56: function(e, t, n) {
  "use strict";
  n.d(t, { Ak: function() {
    return d;
  }, IK: function() {
    return k;
  }, Ne: function() {
    return m;
  }, VG: function() {
    return v;
  }, Xv: function() {
    return s;
  }, j3: function() {
    return y;
  }, mF: function() {
    return f;
  } });
  var r = n(2403), i = n(5583), a = n(1780), o = [], l = 0, u = /* @__PURE__ */ new Set(), c = () => u.forEach((e2) => e2()), s = () => o;
  function d(e2) {
    return u.add(e2), () => void u.delete(e2);
  }
  function f(e2) {
    return new Promise((t2) => {
      var n2 = ++l;
      o = [...o, (0, a._)((0, i._)({}, e2), { key: n2, done: (e3) => {
        o = o.filter((e4) => e4.key !== n2), c(), t2(e3);
      } })], c();
    });
  }
  function v(e2) {
    return p.apply(this, arguments);
  }
  function p() {
    return (p = (0, r._)(function* (e2) {
      var t2, n2, r2 = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {}, i2 = null !== (t2 = r2.tone) && void 0 !== t2 ? t2 : "warning";
      return "ok" === (yield f({ title: e2, message: r2.message, tone: i2, cancel: "cancel", focus: "ok", buttons: [{ id: "cancel", label: "Cancel", kind: "plain" }, { id: "ok", label: null !== (n2 = r2.ok) && void 0 !== n2 ? n2 : "OK", kind: "danger" === i2 ? "danger" : "primary" }] })).id;
    })).apply(this, arguments);
  }
  function m(e2, t2) {
    return h.apply(this, arguments);
  }
  function h() {
    return (h = (0, r._)(function* (e2, t2) {
      yield f({ title: e2, message: t2, tone: "warning", cancel: "ok", buttons: [{ id: "ok", label: "OK", kind: "primary" }] });
    })).apply(this, arguments);
  }
  function k(e2) {
    return x.apply(this, arguments);
  }
  function x() {
    return (x = (0, r._)(function* (e2) {
      var t2 = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "", n2 = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "Save", r2 = yield f({ title: e2, cancel: "cancel", focus: "ok", input: { value: t2 }, buttons: [{ id: "cancel", label: "Cancel", kind: "plain" }, { id: "ok", label: n2, kind: "primary" }] });
      return "ok" === r2.id ? r2.value : null;
    })).apply(this, arguments);
  }
  function y(e2, t2) {
    return v("Delete ".concat(t2 ? "Mix" : "song", " “").concat(e2, "”?"), { tone: "danger", ok: t2 ? "Delete Mix" : "Delete Song", message: t2 ? "The source songs and their audio stay. Audio that other songs or Mixes use is never removed. Ctrl+Z brings the Mix back." : "Other songs and Mixes that share its audio are not touched. Ctrl+Z brings the song back." });
  }
}, 6931: function(e, t, n) {
  "use strict";
  n.d(t, { A: function() {
    return o;
  }, p: function() {
    return l;
  } });
  var r = /* @__PURE__ */ new Set(), i = 0, a = /* @__PURE__ */ new Map();
  function o(e2) {
    var t2 = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "info", n2 = "".concat(t2, "|").concat(e2), o2 = Date.now(), l2 = a.get(n2);
    if (void 0 === l2 || !(o2 - l2 < 5e3)) {
      if (a.set(n2, o2), a.size > 40) for (var [u, c] of a) o2 - c >= 5e3 && a.delete(u);
      var s = { id: ++i, text: e2, kind: t2 };
      r.forEach((e3) => e3(s));
    }
  }
  function l(e2) {
    return r.add(e2), () => {
      r.delete(e2);
    };
  }
}, 2778: function() {
} }, function(e) {
  e.O(0, [461, 971, 117, 744], function() {
    return e(e.s = 1298);
  }), _N_E = e.O();
}]);
