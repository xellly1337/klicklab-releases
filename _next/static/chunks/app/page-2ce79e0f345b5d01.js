var __knownSymbol = (name, symbol) => (symbol = Symbol[name]) ? symbol : /* @__PURE__ */ Symbol.for("Symbol." + name);
var __typeError = (msg) => {
  throw TypeError(msg);
};
var __await = function(promise, isYieldStar) {
  this[0] = promise;
  this[1] = isYieldStar;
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
(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([[931], { 4740: function(e, t, n) {
  Promise.resolve().then(n.bind(n, 8069));
}, 8069: function(e, t, n) {
  "use strict";
  n.r(t), n.d(t, { default: function() {
    return L;
  } });
  var i = n(7437), a = n(166), s = n(8215), r = n(2403), o = n(2265), l = n(2489), d = n(6372), c = n(1817), u = n(2453), h = n(669), p = n(9986);
  function g() {
    var e2, { dialogOpen: t2, closeDialog: n2, configured: a2, user: g2, signIn: m2, signUp: x2 } = (0, s.C)(), [f2, v2] = (0, o.useState)("in"), [b2, L2] = (0, o.useState)(""), [w, k] = (0, o.useState)(""), [y, j] = (0, o.useState)(""), [A, N] = (0, o.useState)(false), [C, S] = (0, o.useState)(""), [z, E] = (0, o.useState)("");
    if ((0, o.useEffect)(() => {
      if (t2) {
        S(""), E("");
        var e3 = (e4) => "Escape" === e4.key && n2();
        return window.addEventListener("keydown", e3), () => window.removeEventListener("keydown", e3);
      }
    }, [t2, n2]), (0, o.useEffect)(() => {
      g2 && t2 && (n2(), k(""));
    }, [g2, t2, n2]), !t2) return null;
    var M = (e2 = (0, r._)(function* (e3) {
      if (e3.preventDefault(), S(""), E(""), !b2.trim() || w.length < 6) return S("Enter your e-mail and a password of at least 6 characters.");
      if (N(true), "in" === f2) {
        var t3 = yield m2(b2, w);
        t3 && S(t3);
      } else {
        var n3 = yield x2(b2, w, y);
        n3.error ? S(n3.error) : n3.needsConfirm && (E("Account created. Check your e-mail and confirm the address, then sign in."), v2("in"));
      }
      N(false);
    }), function(t3) {
      return e2.apply(this, arguments);
    }), T = "h-11 w-full rounded-xl border border-zinc-800 bg-zinc-900 px-3.5 text-sm text-zinc-100 outline-none transition placeholder:text-zinc-600 focus:border-indigo-500/60 focus:ring-1 focus:ring-indigo-500/30";
    return (0, i.jsx)("div", { className: "kl-backdrop fixed inset-0 z-[10060] flex items-center justify-center bg-black/85 p-4", onClick: n2, children: (0, i.jsxs)("div", { className: "kl-dialog w-full max-w-sm rounded-2xl border border-zinc-800 bg-zinc-950 p-6 shadow-2xl", onClick: (e3) => e3.stopPropagation(), children: [(0, i.jsxs)("div", { className: "mb-5 flex items-start justify-between", children: [(0, i.jsxs)("div", { children: [(0, i.jsx)(p.ZP, { mark: 24, word: 15 }), (0, i.jsx)("div", { className: "mt-1 text-xs text-zinc-500", children: "in" === f2 ? "Sign in to sync your songs, stems and tabs across devices." : "Create an account to keep your library in the cloud." })] }), (0, i.jsx)("button", { className: "flex h-8 w-8 items-center justify-center rounded-lg text-zinc-500 transition hover:bg-zinc-800 hover:text-zinc-200", onClick: n2, "aria-label": "Close", children: (0, i.jsx)(l.Z, { size: 16 }) })] }), a2 ? (0, i.jsxs)(i.Fragment, { children: [(0, i.jsx)("div", { className: "mb-4 grid grid-cols-2 gap-1 rounded-xl bg-zinc-900 p-1", children: ["in", "up"].map((e3) => (0, i.jsx)("button", { onClick: () => {
      v2(e3), S(""), E("");
    }, className: "h-9 rounded-lg text-xs font-bold transition ".concat(f2 === e3 ? "bg-indigo-500/15 text-indigo-300" : "text-zinc-500 hover:text-zinc-200"), children: "in" === e3 ? "Sign in" : "Create account" }, e3)) }), (0, i.jsxs)("form", { onSubmit: M, className: "space-y-3", children: ["up" === f2 && (0, i.jsx)("input", { className: T, placeholder: "Display name (optional)", value: y, onChange: (e3) => j(e3.target.value), autoComplete: "nickname" }), (0, i.jsx)("input", { className: T, type: "email", placeholder: "E-mail", value: b2, onChange: (e3) => L2(e3.target.value), autoComplete: "email", required: true }), (0, i.jsx)("input", { className: T, type: "password", placeholder: "Password (6+ characters)", value: w, onChange: (e3) => k(e3.target.value), autoComplete: "in" === f2 ? "current-password" : "new-password", required: true }), C && (0, i.jsx)("div", { className: "rounded-lg bg-rose-500/10 px-3 py-2 text-xs text-rose-300", children: C }), z && (0, i.jsx)("div", { className: "rounded-lg bg-indigo-500/10 px-3 py-2 text-xs text-indigo-300", children: z }), (0, i.jsxs)("button", { type: "submit", disabled: A, className: "flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-indigo-500 text-sm font-bold text-zinc-950 transition hover:bg-indigo-400 disabled:opacity-60", children: [A && (0, i.jsx)(c.Z, { size: 15, className: "animate-spin" }), "in" === f2 ? "Sign in" : "Create account"] })] })] }) : (0, i.jsxs)("div", { className: "flex items-start gap-2.5 rounded-xl border border-amber-500/30 bg-amber-500/10 p-3 text-xs leading-relaxed text-amber-200", children: [(0, i.jsx)(d.Z, { size: 16, className: "mt-0.5 shrink-0" }), "Cloud sync is not configured on this build (the Supabase keys are missing from .env.local). The app keeps working in local guest mode."] }), (0, i.jsx)("button", { className: "mt-4 w-full rounded-xl py-2 text-xs font-semibold text-zinc-500 transition hover:bg-zinc-900 hover:text-zinc-200", onClick: n2, children: "Continue as guest (offline, this device only)" }), (0, i.jsxs)("div", { className: "mt-3", children: [(0, i.jsx)(u.m, {}), (0, i.jsx)(h.t, {})] })] }) });
  }
  var m = n(5395), x = n(6931);
  function f() {
    var [e2, t2] = (0, o.useState)(true), [n2, a2] = (0, o.useState)(false);
    return ((0, o.useEffect)(() => {
      t2(false !== navigator.onLine);
      var e3 = null, n3 = () => {
        t2(false), a2(false), (0, x.A)("No internet connection: offline mode, cloud sync paused", "info");
      }, i2 = () => {
        t2(true), a2(true), (0, x.A)("Back online — syncing...", "ok"), e3 && clearTimeout(e3), e3 = setTimeout(() => a2(false), 4e3);
      };
      return window.addEventListener("offline", n3), window.addEventListener("online", i2), () => {
        window.removeEventListener("offline", n3), window.removeEventListener("online", i2), e3 && clearTimeout(e3);
      };
    }, []), e2 && !n2) ? null : (0, i.jsx)("div", { role: "status", className: "fixed inset-x-0 top-0 z-[10060] flex h-7 items-center justify-center gap-2 text-[11px] font-bold ".concat(e2 ? "bg-indigo-600 text-white" : "bg-amber-500 text-zinc-950"), children: e2 ? "Back online — syncing..." : (0, i.jsxs)(i.Fragment, { children: [(0, i.jsx)(m.Z, { size: 13 }), " No internet connection — Offline mode (cloud sync paused)"] }) });
  }
  class v extends o.Component {
    static getDerivedStateFromError(e2) {
      return { err: e2 };
    }
    componentDidCatch(e2, t2) {
      console.error("[KlickLab] client error:", e2, t2.componentStack);
    }
    render() {
      var e2 = this.state.err;
      return e2 ? (0, i.jsxs)("div", { className: "fixed inset-0 z-[100000] flex flex-col items-center justify-center gap-3 bg-zinc-950 p-5 text-center text-zinc-100", children: [(0, i.jsx)("div", { className: "text-lg font-black", children: "KlickLab hit an error" }), (0, i.jsx)("pre", { className: "max-h-[50vh] w-full max-w-xl overflow-auto whitespace-pre-wrap rounded bg-black/60 p-3 text-left text-xs text-red-300", children: String(e2.stack || e2.message || e2).slice(0, 2e3) }), (0, i.jsx)("button", { className: "rounded-lg bg-indigo-600 px-5 py-2 text-sm font-bold", onClick: () => location.reload(), children: "Reload" })] }) : this.props.children;
    }
    constructor(...e2) {
      super(...e2), this.state = { err: null };
    }
  }
  var b = (0, a.default)(() => Promise.all([n.e(793), n.e(410), n.e(136)]).then(n.bind(n, 4715)), { loadableGenerated: { webpack: () => [4715] }, ssr: false, loading: () => (0, i.jsxs)("div", { className: "flex h-screen flex-col items-center justify-center gap-4 text-zinc-500", "data-testid": "splash", children: [(0, i.jsx)(p.ee, { size: 88 }), (0, i.jsx)(p.KC, { height: 28 }), (0, i.jsx)("div", { className: "text-xs", children: "Loading…" })] }) });
  function L() {
    return (0, i.jsx)(v, { children: (0, i.jsxs)(s.i, { children: [(0, i.jsx)(b, {}), (0, i.jsx)(g, {}), (0, i.jsx)(u.Z, {}), (0, i.jsx)(f, {}), (0, i.jsx)(h.Z, {})] }) });
  }
}, 9986: function(e, t, n) {
  "use strict";
  n.d(t, { KC: function() {
    return r;
  }, ZP: function() {
    return o;
  }, ee: function() {
    return s;
  } });
  var i = n(7437), a = n(2265);
  function s(e2) {
    var { size: t2 = 22, className: n2 = "" } = e2, s2 = (0, a.useId)().replace(/:/g, "");
    return (0, i.jsx)("svg", { width: t2, height: t2, viewBox: "0 0 100 100", className: "shrink-0 ".concat(n2), "aria-hidden": "true", dangerouslySetInnerHTML: { __html: '<path d="M37 8H63Q68 8 69.5 13L86 84Q87 92 79 92H21Q13 92 14 84L30.5 13Q32 8 37 8Z" fill="#7C3AED"/><linearGradient id="m8" gradientUnits="userSpaceOnUse" x1="38" y1="48" x2="74" y2="84"><stop offset="0" stop-color="#4C1D95"/><stop offset="1" stop-color="#4C1D95" stop-opacity="0"/></linearGradient><clipPath id="c6"><path d="M37 8H63Q68 8 69.5 13L86 84Q87 92 79 92H21Q13 92 14 84L30.5 13Q32 8 37 8Z"/></clipPath><g clip-path="url(#c6)"><path d="M21.32 77.78L21.39 77.24L29.61 39.76L29.78 39.22L30.03 38.78L30.35 38.44L30.76 38.20L31.24 38.05L31.80 38.00L37.70 38.00L38.24 38.05L38.66 38.20L38.96 38.44L130.88 130.36L131.06 130.71L131.12 131.15L131.06 131.69L123.29 169.16L123.13 169.70L122.89 170.14L122.57 170.48L122.16 170.73L121.68 170.87L121.12 170.92L114.72 170.92L114.18 170.88L113.77 170.73L113.47 170.48L21.55 78.56L21.37 78.22ZM33.00 55.00L42.00 50.00L71.69 77.77L163.61 169.69L163.96 170.07L164.14 170.38L164.15 170.62L163.98 170.79L163.64 170.89L163.12 170.92L154.22 170.92L153.63 170.90L153.06 170.81L152.50 170.67L151.96 170.47L151.44 170.22L150.93 169.91L125.92 152.92L34.00 61.00ZM33.81 58.17L64.31 -3.33L69.69 -0.67L161.61 91.26L131.11 152.76L125.74 150.09ZM46.20 24.50L46.24 23.76L46.34 23.04L46.52 22.32L46.77 21.63L47.09 20.96L47.46 20.33L47.90 19.74L48.40 19.20L48.94 18.70L49.53 18.26L50.16 17.89L50.83 17.57L51.52 17.32L52.24 17.14L52.96 17.04L53.70 17.00L54.44 17.04L55.16 17.14L55.88 17.32L56.57 17.57L57.24 17.89L57.87 18.26L58.46 18.70L59.00 19.20L150.93 111.12L151.42 111.67L151.86 112.26L152.24 112.89L152.55 113.55L152.80 114.25L152.98 114.96L153.09 115.69L153.12 116.42L153.09 117.16L152.98 117.89L152.80 118.60L152.55 119.29L152.24 119.96L151.86 120.59L151.42 121.18L150.93 121.73L150.38 122.22L149.79 122.66L149.16 123.04L148.49 123.35L147.80 123.60L147.09 123.78L146.36 123.89L145.62 123.92L144.89 123.89L144.16 123.78L143.45 123.60L142.75 123.35L142.09 123.04L141.46 122.66L140.87 122.22L140.32 121.73L48.40 29.80L47.90 29.26L47.46 28.67L47.09 28.04L46.77 27.37L46.52 26.68L46.34 25.96L46.24 25.24Z" fill="url(#m8)"/><path fill="#F4F1FB" fill-rule="evenodd" d="M29.69 39.41A1.80 1.80 0 0 1 31.45 38.00L37.29 38.00A1.80 1.80 0 0 1 39.05 40.17L31.30 77.57A1.80 1.80 0 0 1 29.53 79.00L23.24 79.00A1.80 1.80 0 0 1 21.48 76.81Z"/><path fill="#F4F1FB" fill-rule="evenodd" d="M33.00 55.00L42.00 50.00L69.67 75.89A1.80 1.80 0 0 1 68.44 79.00L61.05 79.00A1.80 1.80 0 0 1 60.04 78.69L34.00 61.00Z"/><path d="M36.5 59.5L67 -2" stroke="#F4F1FB" stroke-width="6" stroke-linecap="butt" fill="none"/><circle cx="53.7" cy="24.5" r="7.5" fill="#F4F1FB"/></g>'.replace(/(id="|url\(#)(m8|c6)/g, "$1$2".concat(s2)) } });
  }
  function r(e2) {
    var { height: t2 = 14, className: n2 = "" } = e2;
    return (0, i.jsx)("svg", { width: Math.round(418.8 * t2 / 72), height: t2, viewBox: "-4 -6 418.8 72", className: "shrink-0 ".concat(n2), role: "img", "aria-label": "KlickLab", dangerouslySetInnerHTML: { __html: '<path fill="#F4F1FB" fill-rule="evenodd" d="M0.00 3.40A3.40 3.40 0 0 1 3.40 0.00L9.60 0.00A3.40 3.40 0 0 1 13.00 3.40L13.00 20.94A1.60 1.60 0 0 0 15.88 21.90L31.43 1.35A3.40 3.40 0 0 1 34.14 0.00L43.16 0.00A3.40 3.40 0 0 1 45.87 5.45L28.03 29.03A1.60 1.60 0 0 0 28.03 30.97L45.87 54.55A3.40 3.40 0 0 1 43.16 60.00L34.14 60.00A3.40 3.40 0 0 1 31.43 58.65L15.88 38.10A1.60 1.60 0 0 0 13.00 39.06L13.00 56.60A3.40 3.40 0 0 1 9.60 60.00L3.40 60.00A3.40 3.40 0 0 1 0.00 56.60ZM59.00 3.40A3.40 3.40 0 0 1 62.40 0.00L68.60 0.00A3.40 3.40 0 0 1 72.00 3.40L72.00 45.40A1.60 1.60 0 0 0 73.60 47.00L95.60 47.00A3.40 3.40 0 0 1 99.00 50.40L99.00 56.60A3.40 3.40 0 0 1 95.60 60.00L64.40 60.00A5.40 5.40 0 0 1 59.00 54.60ZM108.00 3.40A3.40 3.40 0 0 1 111.40 0.00L117.60 0.00A3.40 3.40 0 0 1 121.00 3.40L121.00 56.60A3.40 3.40 0 0 1 117.60 60.00L111.40 60.00A3.40 3.40 0 0 1 108.00 56.60ZM176.60 0.00A3.40 3.40 0 0 1 180.00 3.40L180.00 9.60A3.40 3.40 0 0 1 176.60 13.00L151.00 13.00A8.00 8.00 0 0 0 143.00 21.00L143.00 39.00A8.00 8.00 0 0 0 151.00 47.00L176.60 47.00A3.40 3.40 0 0 1 180.00 50.40L180.00 56.60A3.40 3.40 0 0 1 176.60 60.00L149.00 60.00A19.00 19.00 0 0 1 130.00 41.00L130.00 19.00A19.00 19.00 0 0 1 149.00 0.00ZM189.00 3.40A3.40 3.40 0 0 1 192.40 0.00L198.60 0.00A3.40 3.40 0 0 1 202.00 3.40L202.00 20.94A1.60 1.60 0 0 0 204.88 21.90L220.43 1.35A3.40 3.40 0 0 1 223.14 0.00L232.16 0.00A3.40 3.40 0 0 1 234.87 5.45L217.03 29.03A1.60 1.60 0 0 0 217.03 30.97L234.87 54.55A3.40 3.40 0 0 1 232.16 60.00L223.14 60.00A3.40 3.40 0 0 1 220.43 58.65L204.88 38.10A1.60 1.60 0 0 0 202.00 39.06L202.00 56.60A3.40 3.40 0 0 1 198.60 60.00L192.40 60.00A3.40 3.40 0 0 1 189.00 56.60Z"/><path fill="#8B5CF6" fill-rule="evenodd" d="M248.00 3.40A3.40 3.40 0 0 1 251.40 0.00L257.60 0.00A3.40 3.40 0 0 1 261.00 3.40L261.00 45.40A1.60 1.60 0 0 0 262.60 47.00L284.60 47.00A3.40 3.40 0 0 1 288.00 50.40L288.00 56.60A3.40 3.40 0 0 1 284.60 60.00L253.40 60.00A5.40 5.40 0 0 1 248.00 54.60ZM294.42 60.00A3.40 3.40 0 0 1 291.17 55.59L307.71 2.39A3.40 3.40 0 0 1 310.95 0.00L322.08 0.00A1.12 1.12 0 0 1 323.18 1.33L321.10 12.02A5.72 5.72 0 0 0 319.22 21.67L314.69 44.95A0.80 0.80 0 0 1 313.91 45.60L307.76 45.60A2.46 2.46 0 0 0 305.30 48.06L305.30 48.60A2.46 2.46 0 0 0 307.76 51.06L333.84 51.06A2.46 2.46 0 0 0 336.30 48.60L336.30 48.06A2.46 2.46 0 0 0 333.84 45.60L321.50 45.60A0.80 0.80 0 0 1 320.71 44.65L324.96 22.78A5.72 5.72 0 0 0 326.84 13.13L329.22 0.91A1.12 1.12 0 0 1 330.32 0.00L331.31 0.00A2.50 2.50 0 0 1 333.70 1.76L350.43 55.59A3.40 3.40 0 0 1 347.18 60.00ZM360.80 3.40A3.40 3.40 0 0 1 364.20 0.00L396.55 0.00A12.25 12.25 0 0 1 408.80 12.25L408.80 22.70A6.00 6.00 0 0 1 407.26 26.71L405.36 28.83A1.60 1.60 0 0 0 405.46 31.07L408.87 34.22A6.00 6.00 0 0 1 410.80 38.63L410.80 48.24A11.76 11.76 0 0 1 399.04 60.00L364.20 60.00A3.40 3.40 0 0 1 360.80 56.60ZM373.80 14.60A1.60 1.60 0 0 1 375.40 13.00L391.66 13.00A5.14 5.14 0 0 1 396.80 18.14L396.80 18.36A5.14 5.14 0 0 1 391.66 23.50L375.40 23.50A1.60 1.60 0 0 1 373.80 21.90ZM373.80 38.10A1.60 1.60 0 0 1 375.40 36.50L391.66 36.50A5.14 5.14 0 0 1 396.80 41.64L396.80 41.86A5.14 5.14 0 0 1 391.66 47.00L375.40 47.00A1.60 1.60 0 0 1 373.80 45.40Z"/>' } });
  }
  function o(e2) {
    var { mark: t2 = 22, word: n2 = 14, wordClass: a2 = "", className: o2 = "" } = e2;
    return (0, i.jsxs)("span", { className: "inline-flex shrink-0 items-center gap-1.5 ".concat(o2), "data-testid": "brand", "aria-label": "KlickLab", children: [(0, i.jsx)(s, { size: t2 }), (0, i.jsx)(r, { height: n2, className: a2 })] });
  }
}, 669: function(e, t, n) {
  "use strict";
  n.d(t, { Z: function() {
    return f;
  }, t: function() {
    return b;
  } });
  var i, a = n(2403), s = n(5583), r = n(1780), o = n(8158), l = n(7437), d = n(2265), c = n(399), u = "klicklab_onboarding_completed_v4", h = [{ title: "Welcome to KlickLab", text: "One workstation for rehearsal, practice and the live stage: backing tracks, stems, tabs, sheet music and lyrics, all in time with the band. This guide takes about a minute." }, { title: "Stems & Importing a Song", text: "Drop multitracks or a stereo file, attach a Guitar Pro score (.gp / .gp5 / .gpx), paste a link or open a ready-made package. The AI Stems splits any song on this device into Drums, Bass, Guitars, Keys / Piano, Synths / Other and Vocals. Nothing is uploaded.", badge: "Tab: Stems", targets: ["tab-create"], view: "stems" }, { title: "Tabs: Tab & Sheet Music Editor", text: "Fix wrong notes in a downloaded tab or write your own arrangement. + Track opens Track Settings: name, instrument and sound, tuning presets and a pitch for every string. Select a range of beats by dragging or with Shift+Click / Shift+Arrows (double-click a bar for the whole bar), then use Ctrl/Cmd+C, X, V and D to copy, cut, paste and duplicate; Delete turns it into rests.", badge: "Tab: Tabs", targets: ["tab-note-edit"], view: "noteedit" }, { title: "Edit: Clips, Selection & Locking", text: "Drag on empty space (or right-click and drag) to draw a selection box around clips; Shift adds, Ctrl/Cmd toggles. Press S to split, drag the top corners of a clip for fades (overlapping clips crossfade by themselves), and right-click a clip or track to Lock Clip / Lock Track or Heal splits in items. Ctrl/Cmd+Z undoes any of it.", badge: "Tab: Edit", targets: ["tab-edit"], view: "create" }, { title: "Edit: Automation Envelopes", text: "Envelopes now belong to each clip. Open the Timeline menu and pick Volume, Pitch or Pan Envelope (or press A): a flat unity line appears on every clip, with anchors at its start and end. Click to add points, drag them, press D to draw freehand, or drag a box to select several points. Move, trim, split (S) or Heal a clip and its envelope follows it. The middle of the lane is unity: 0 dB, 0 st or Center.", badge: "Edit: Tools", targets: ["edit-tools", "tab-edit"], view: "create" }, { title: "Edit: Mixer, Offsets & Smart Sync", text: "Set volume, mute and solo per track (mute your own instrument and play along). Shift or trim any stem on its own, match its tempo with Match BPM, and line the tab up with the drums in one click.", badge: "Tab: Edit", targets: ["tab-edit"], view: "create" }, { title: "Player: Practice & Rehearsal", text: "Switch any track between Notes, Tabs and Both (keys and synths get a two-hand grand staff). Click a note or bar to jump there, loop a hard riff and slow down without changing pitch. In Speed, Klick & Advanced you find the metronome with Count-in, Klick Pan and the CUES On / Off switch (the same voice cues as in Edit), plus Transpose and Audio I/O.", badge: "Tab: Player", targets: ["live-speed", "tab-player"], view: "song" }, { title: "Mix: Medley & Transitions", text: "+ Song joins library songs on one timeline (their originals stay untouched), + Transition writes the bridge with its own click and tab, and + Track / Audio adds your own sounds. Drag the chips of the Order strip to change the running order; Export WAV renders the result. The full list of keys is in Settings under Help and keyboard shortcuts.", badge: "Songs: Edit Mix", targets: ["tab-setlists"], view: "setlists" }, { title: "Setlists", text: "Build an ordered setlist for a gig or rehearsal and move between songs with no dead air. Each song keeps its own tempo, markers, transpose and notes.", badge: "Tab: Setlists", targets: ["tab-setlists"], view: "setlists" }, { title: "LIVE MODE", text: "The stage screen: a bright, distraction-free view of tabs, sheet music and lyrics with only a slim strip for song, previous / next and tempo. Hands-free scrolling and MIDI foot controllers for play and markers.", badge: "Button: LIVE MODE", targets: ["tab-live"] }, { title: "Band Sync: Tabs, Notes & Lyrics in Real Time", text: "Connect every laptop, tablet and phone over local Wi-Fi or online. Tabs, sheet music and lyrics follow the master playback, loops, tempo changes and song switches. Each musician sees their own part: tabs for guitar, grand staff for keys, lyrics for vocals, all locked to the drummer's Klick.", badge: "Tab: Band Sync", targets: ["tab-bandsync"] }, { title: "Ready to Play", text: "You can replay this guide any time from Settings, under Replay App Guide (the gear, top right). Open your library and pick a song to start." }], p = (e2) => {
    for (var t2 of e2) for (var n2 of Array.from(document.querySelectorAll('[data-tour="'.concat(t2, '"]')))) {
      var i2 = n2.getBoundingClientRect();
      if (i2.width > 0 && i2.height > 0 && i2.right > 0 && i2.bottom > 0 && i2.left < window.innerWidth && i2.top < window.innerHeight) return n2;
    }
    return null;
  }, g = () => new Promise((e2) => requestAnimationFrame(() => requestAnimationFrame(() => e2()))), m = (i = (0, a._)(function* (e2) {
    yield g();
    for (var t2 = 0; t2 < 10; t2++) {
      var n2 = p(e2);
      if (n2) return n2;
      yield new Promise((e3) => setTimeout(e3, 70));
    }
    return null;
  }), function(e2) {
    return i.apply(this, arguments);
  }), x = (e2) => {
    null === (t2 = e2.scrollIntoView) || void 0 === t2 || t2.call(e2, { behavior: "instant", block: "nearest", inline: "center" });
    var t2, n2 = e2.getBoundingClientRect();
    return { x: n2.left - 4, y: n2.top - 4, w: n2.width + 8, h: n2.height + 8 };
  };
  function f() {
    var e2 = (0, c.LG)(), t2 = e2.desktop && ("available" === e2.state && !e2.dismissed || ["downloading", "downloaded", "installing", "restarting"].includes(e2.state)), [n2, i2] = (0, d.useState)(false), a2 = (0, d.useRef)(false);
    (0, d.useEffect)(() => {
      if (!(window.innerWidth < 768)) {
        try {
          localStorage.getItem(u) || /[?&]room(Id)?=/.test(window.location.search) || (a2.current = true);
        } catch (e4) {
        }
        var e3 = () => {
          a2.current = true, i2(true);
        };
        return window.addEventListener("klicklab:replay-tour", e3), () => window.removeEventListener("klicklab:replay-tour", e3);
      }
    }, []), (0, d.useEffect)(() => {
      if (a2.current && !n2 && !t2) {
        var e3 = setTimeout(() => i2(true), 2500);
        return () => clearTimeout(e3);
      }
    }, [t2, n2, e2.state]), (0, d.useEffect)(() => {
      n2 && t2 && i2(false);
    }, [n2, t2]);
    var s2 = (0, d.useCallback)(() => {
      try {
        localStorage.setItem(u, "1");
      } catch (e3) {
      }
      a2.current = false, i2(false);
    }, []);
    return n2 ? (0, l.jsx)(v, { onClose: s2 }) : null;
  }
  function v(e2) {
    var t2, n2, { onClose: i2 } = e2, [c2, u2] = (0, d.useState)(0), [g2, f2] = (0, d.useState)(null), [v2, b2] = (0, d.useState)(false), L = (0, d.useRef)(0), w = (0, d.useRef)(true), [k, y] = (0, d.useState)({ w: window.innerWidth, h: window.innerHeight }), j = (0, d.useCallback)((t2 = (0, a._)(function* (e3, t3) {
      var n3 = function* () {
        var e4 = h[i3];
        if (e4.view && window.dispatchEvent(new CustomEvent("klicklab:tour-view", { detail: e4.view })), !e4.targets) return w.current && (L.current = i3, u2(i3), f2(null), b2(true)), { v: void 0 };
        var t4 = yield m(e4.targets);
        return w.current && (t4 ? (L.current = i3, u2(i3), f2(x(t4)), b2(true), setTimeout(() => {
          if (w.current && L.current === i3) {
            var t5, n4 = p(null !== (t5 = e4.targets) && void 0 !== t5 ? t5 : []);
            n4 && f2(x(n4));
          }
        }, 300)) : (L.current = i3, u2(i3), f2(null), b2(true))), { v: void 0 };
      }, i3 = e3;
      for (b2(false); i3 >= 0 && i3 < h.length; ) {
        var a2 = yield* __yieldStar(n3());
        if ("object" === (0, o._)(a2)) return a2.v;
      }
    }), function(e3, n3) {
      return t2.apply(this, arguments);
    }), [i2]);
    (0, d.useEffect)(() => {
      w.current = true, j(0, 1);
      var e3 = () => {
        y({ w: window.innerWidth, h: window.innerHeight });
        var e4, t3 = p(null !== (e4 = h[L.current].targets) && void 0 !== e4 ? e4 : []);
        t3 && f2(x(t3));
      };
      return window.addEventListener("resize", e3), () => {
        w.current = false, window.removeEventListener("resize", e3);
      };
    }, [j]);
    var A = (0, d.useCallback)(() => L.current >= h.length - 1 ? i2() : void j(L.current + 1, 1), [i2, j]), N = (0, d.useCallback)(() => L.current > 0 && void j(L.current - 1, -1), [j]);
    (0, d.useEffect)(() => {
      var e3 = (e4) => {
        "ArrowRight" === e4.key || "Enter" === e4.key ? (e4.preventDefault(), e4.stopPropagation(), A()) : "ArrowLeft" === e4.key ? (e4.preventDefault(), e4.stopPropagation(), N()) : "Escape" === e4.key && (e4.preventDefault(), e4.stopPropagation(), i2());
      };
      return window.addEventListener("keydown", e3, true), () => window.removeEventListener("keydown", e3, true);
    }, [A, N, i2]);
    var C = h[c2], S = Math.min(360, k.w - 32), z = null;
    if (g2) {
      var E = Math.max(16, Math.min(k.w - S - 16, g2.x + g2.w / 2 - S / 2)), M = Math.min(Math.max(g2.y + g2.h + 14, 72), Math.max(16, k.h - 230 - 16));
      z = Math.max(18, Math.min(S - 18, g2.x + g2.w / 2 - E)), n2 = { left: 0, top: 0, width: S, transform: "translate3d(".concat(E, "px, ").concat(M, "px, 0)") };
    } else n2 = { left: "50%", top: "50%", width: S, transform: "translate3d(-50%, -50%, 0)" };
    var T = g2 ? { x: g2.x - 1, y: g2.y - 1, w: g2.w + 2, h: g2.h + 2 } : null;
    return (0, l.jsxs)("div", { className: "fixed inset-0 z-[10050]", role: "dialog", "aria-modal": "true", "aria-label": "KlickLab guide", children: [(0, l.jsxs)("svg", { className: "absolute inset-0 h-full w-full", width: k.w, height: k.h, children: [(0, l.jsx)("defs", { children: (0, l.jsxs)("mask", { id: "tour-mask", children: [(0, l.jsx)("rect", { x: "0", y: "0", width: "100%", height: "100%", fill: "white" }), T && (0, l.jsx)("rect", { x: T.x, y: T.y, width: T.w, height: T.h, rx: "10", fill: "black" })] }) }), (0, l.jsx)("rect", { x: "0", y: "0", width: "100%", height: "100%", fill: "rgba(9, 9, 11, 0.78)", mask: "url(#tour-mask)" }), T && (0, l.jsx)("rect", { x: T.x, y: T.y, width: T.w, height: T.h, rx: "10", fill: "none", stroke: "#a5b4fc", strokeWidth: "2" })] }), (0, l.jsxs)("div", { className: "absolute rounded-2xl border border-white/10 bg-zinc-950 p-4 shadow-xl", style: (0, r._)((0, s._)({}, n2), { opacity: v2 ? 1 : 0, transition: "opacity 150ms ease-out" }), children: [null !== z && (0, l.jsx)("div", { className: "absolute", style: { left: z - 8, top: -8, width: 0, height: 0, borderLeft: "8px solid transparent", borderRight: "8px solid transparent", borderBottom: "8px solid #a5b4fc" }, "aria-hidden": "true" }), !g2 && C.badge && (0, l.jsx)("div", { className: "mb-2 inline-block rounded-full bg-indigo-500/20 px-2.5 py-0.5 text-[11px] font-bold text-indigo-300", children: C.badge }), (0, l.jsxs)("div", { className: "mb-3 flex items-center gap-2", children: [(0, l.jsx)("div", { className: "h-1 flex-1 overflow-hidden rounded-full bg-white/10", children: (0, l.jsx)("div", { className: "h-full rounded-full bg-indigo-400", style: { width: "".concat((c2 + 1) / h.length * 100, "%") } }) }), (0, l.jsxs)("span", { className: "font-mono text-[10px] tabular-nums text-zinc-400", children: [c2 + 1, " / ", h.length] })] }), (0, l.jsx)("div", { className: "text-[15px] font-bold text-zinc-50", children: C.title }), (0, l.jsx)("p", { className: "mt-1 text-[12.5px] leading-snug text-zinc-300", children: C.text }), (0, l.jsxs)("div", { className: "mt-4 flex items-center gap-2", children: [(0, l.jsx)("button", { className: "h-9 rounded-lg px-3 text-[12px] font-semibold text-zinc-400 hover:text-zinc-100", onClick: i2, children: "Skip" }), (0, l.jsx)("span", { className: "flex-1" }), c2 > 0 && (0, l.jsx)("button", { className: "h-9 rounded-lg bg-white/[0.07] px-3 text-[12px] font-semibold text-zinc-200 hover:bg-white/[0.12]", onClick: N, children: "Back" }), (0, l.jsx)("button", { className: "h-9 rounded-lg bg-indigo-500 px-4 text-[12px] font-bold text-zinc-950 hover:brightness-110", onClick: A, children: 0 === c2 ? "Start Guide" : c2 === h.length - 1 ? "Finish" : "Next" })] })] })] });
  }
  function b() {
    return (0, l.jsxs)("div", { className: "flex items-center justify-between gap-2 rounded-lg bg-zinc-900 px-3 py-2 text-xs text-zinc-400", children: [(0, l.jsx)("span", { children: "App guide" }), (0, l.jsx)("button", { className: "h-7 rounded-md bg-zinc-800 px-2.5 font-semibold text-zinc-200 transition hover:bg-zinc-700", onClick: () => window.dispatchEvent(new Event("klicklab:replay-tour")), children: "Replay App Guide" })] });
  }
}, 2453: function(e, t, n) {
  "use strict";
  n.d(t, { Z: function() {
    return d;
  }, m: function() {
    return c;
  } });
  var i = n(7437), a = n(1817), s = n(2735), r = n(7168), o = n(399), l = (e2) => (e2 / 1048576).toFixed(1);
  function d() {
    var e2, t2, n2 = (0, o.LG)(), r2 = ["downloading", "downloaded", "installing", "restarting"].includes(n2.state);
    if (n2.desktop && "error" === n2.state && n2.failed) return (0, i.jsx)("div", { className: "kl-backdrop fixed inset-0 z-[10055] flex items-center justify-center bg-black/70 p-4", role: "alertdialog", "aria-modal": "true", "aria-label": "KlickLab update failed", children: (0, i.jsxs)("div", { className: "kl-dialog w-[min(92vw,420px)] rounded-2xl border border-zinc-800 bg-[#09090b] p-5 shadow-2xl", children: [(0, i.jsx)("div", { className: "text-[15px] font-bold text-zinc-100", children: "The update could not be installed" }), (0, i.jsx)("div", { className: "mt-1.5 break-words text-[12px] leading-snug text-zinc-400", children: n2.message }), (0, i.jsxs)("div", { className: "mt-1.5 text-[12px] leading-snug text-zinc-500", children: ["Your songs and settings are untouched. You can download the ", "darwin" === n2.platform ? ".dmg" : "installer", " of the new version from the release page and install it over this one."] }), (0, i.jsxs)("div", { className: "mt-5 flex gap-2", children: [(0, i.jsx)("button", { className: "h-10 flex-1 rounded-xl bg-[#818cf8] text-sm font-bold text-zinc-950 transition hover:brightness-110", onClick: o.Mt.openRelease, children: "Open download page" }), (0, i.jsx)("button", { className: "h-10 rounded-xl bg-zinc-900 px-5 text-sm font-semibold text-zinc-300 transition hover:bg-zinc-800", onClick: o.Mt.closeError, children: "Close" })] })] }) });
    if (!n2.desktop || "available" !== n2.state && !r2 || n2.dismissed && !r2) return null;
    var d2 = "installing" === n2.state || "downloaded" === n2.state ? "Installing update..." : "restarting" === n2.state ? "Restarting KlickLab..." : "Downloading update...", c2 = "restarting" === n2.state || "installing" === n2.state ? Math.max(n2.percent, 95) : n2.percent;
    return (0, i.jsx)("div", { className: "kl-backdrop fixed inset-0 z-[10055] flex items-center justify-center bg-black/70 p-4", role: "dialog", "aria-modal": "true", "aria-label": "KlickLab update", children: (0, i.jsxs)("div", { className: "kl-dialog w-[min(92vw,420px)] rounded-2xl border border-zinc-800 bg-[#09090b] p-5 shadow-2xl", children: [(0, i.jsxs)("div", { className: "flex items-center gap-3", children: [(0, i.jsx)("span", { className: "flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-indigo-500/15 text-indigo-400", children: r2 ? (0, i.jsx)(a.Z, { size: 18, className: "animate-spin" }) : (0, i.jsx)(s.Z, { size: 18 }) }), (0, i.jsxs)("div", { className: "min-w-0", children: [(0, i.jsx)("div", { className: "text-[15px] font-bold text-zinc-100", children: r2 ? d2 : "KlickLab ".concat(null !== (e2 = n2.newVersion) && void 0 !== e2 ? e2 : "", " is available") }), (0, i.jsx)("div", { className: "mt-0.5 text-[12px] leading-snug text-zinc-500", children: r2 ? "Please keep the app open. Your songs and settings stay on this device." : "You have ".concat(n2.version, ". Your songs and settings stay on this device.") })] })] }), r2 && (0, i.jsxs)("div", { className: "mt-5", children: [(0, i.jsx)("div", { className: "h-2.5 overflow-hidden rounded-full bg-zinc-800", children: (0, i.jsx)("div", { className: "h-full rounded-full bg-[#818cf8] transition-[width] duration-300 ease-out", style: { width: "".concat(Math.max(2, Math.min(100, c2)), "%") } }) }), (0, i.jsxs)("div", { className: "mt-2 flex items-center justify-between font-mono text-[11px] tabular-nums text-zinc-400", children: [(0, i.jsx)("span", { children: n2.total > 0 ? "".concat(l(n2.transferred), " MB / ").concat(l(n2.total), " MB") : d2 }), (0, i.jsxs)("span", { className: "font-bold text-indigo-400", children: [Math.round(c2), "%"] })] }), (0, i.jsx)("div", { className: "mt-3 flex items-center gap-2 text-[11px] text-zinc-500", children: ["Downloading update...", "Installing update...", "Restarting KlickLab..."].map((e3) => (0, i.jsx)("span", { className: "rounded-full px-2 py-0.5 ".concat(e3 === d2 ? "bg-indigo-500/15 font-bold text-indigo-300" : "bg-zinc-900 text-zinc-600"), children: e3.replace("...", "") }, e3)) })] }), "available" === n2.state && n2.notes.length > 0 && (0, i.jsxs)("div", { className: "mt-4 rounded-xl bg-zinc-900/70 p-3", children: [(0, i.jsxs)("div", { className: "mb-1.5 text-[11px] font-bold uppercase tracking-wide text-indigo-400", children: ["What's New in v", (null !== (t2 = n2.newVersion) && void 0 !== t2 ? t2 : "").replace(/^v/, "")] }), (0, i.jsx)("ul", { className: "space-y-1 text-[12px] leading-snug text-zinc-300", children: n2.notes.map((e3) => (0, i.jsx)("li", { children: e3 }, e3)) })] }), "available" === n2.state && (0, i.jsxs)("div", { className: "mt-5 flex flex-wrap gap-2", children: [(0, i.jsx)("button", { className: "h-10 flex-1 rounded-xl bg-[#818cf8] text-sm font-bold text-zinc-950 transition hover:brightness-110", onClick: o.Mt.download, children: "Update Now" }), (0, i.jsx)("button", { className: "h-10 rounded-xl bg-zinc-900 px-5 text-sm font-semibold text-zinc-300 transition hover:bg-zinc-800", onClick: o.Mt.dismiss, children: "Later" }), (0, i.jsx)("button", { className: "h-8 w-full rounded-lg px-3 text-[12px] font-semibold text-zinc-500 transition hover:text-zinc-300", onClick: o.Mt.skip, children: "Skip this version" })] })] }) });
  }
  function c() {
    var e2, t2 = (0, o.LG)();
    if (!t2.desktop) return null;
    var n2 = "checking" === t2.state ? { t: "Checking for updates…", c: "text-zinc-400" } : "none" === t2.state ? { t: "You're on the latest version (v".concat(t2.version, ")."), c: "text-emerald-400" } : "available" === t2.state ? { t: "v".concat((null !== (e2 = t2.newVersion) && void 0 !== e2 ? e2 : "").replace(/^v/, ""), " is available."), c: "text-indigo-300" } : "downloading" === t2.state ? { t: "Downloading update… ".concat(Math.round(t2.percent), "%"), c: "text-zinc-400" } : "installing" === t2.state || "downloaded" === t2.state ? { t: "Installing update…", c: "text-zinc-400" } : "restarting" === t2.state ? { t: "Restarting KlickLab…", c: "text-zinc-400" } : "error" === t2.state ? { t: t2.message || "The update check failed.", c: "text-rose-400" } : null;
    return (0, i.jsxs)("div", { className: "rounded-lg bg-zinc-900 px-3 py-2 text-xs text-zinc-400", children: [(0, i.jsxs)("div", { className: "flex items-center justify-between gap-2", children: [(0, i.jsxs)("span", { className: "font-mono", children: ["KlickLab v", t2.version || "…"] }), (0, i.jsxs)("button", { className: "flex h-7 items-center gap-1.5 rounded-md bg-zinc-800 px-2.5 font-semibold text-zinc-200 transition hover:bg-zinc-700 disabled:opacity-50", onClick: o.Mt.check, disabled: "checking" === t2.state || "downloading" === t2.state || "installing" === t2.state || "restarting" === t2.state, children: [(0, i.jsx)(r.Z, { size: 12, className: "checking" === t2.state ? "animate-spin" : "" }), " ", "checking" === t2.state ? "Checking…" : "Check for Updates"] })] }), n2 && (0, i.jsxs)("div", { className: "mt-1.5 flex flex-wrap items-center gap-x-2 gap-y-1 leading-snug ".concat(n2.c), role: "status", children: [(0, i.jsx)("span", { className: "break-words", children: n2.t }), "available" === t2.state && (0, i.jsx)("button", { className: "font-bold text-indigo-300 underline-offset-2 hover:underline", onClick: o.Mt.reopen, children: "Update now" }), "error" === t2.state && (0, i.jsx)("button", { className: "font-bold text-zinc-300 underline-offset-2 hover:underline", onClick: o.Mt.openRelease, children: "Open download page" })] })] });
  }
}, 8215: function(e, t, n) {
  "use strict";
  n.d(t, { C: function() {
    return d;
  }, i: function() {
    return l;
  } });
  var i = n(2403), a = n(7437), s = n(2265), r = n(1434), o = (0, s.createContext)(null);
  function l(e2) {
    var t2, n2, { children: l2 } = e2, [d2, c] = (0, s.useState)(null), [u, h] = (0, s.useState)(false), [p, g] = (0, s.useState)(false), m = (0, r._Y)();
    (0, s.useEffect)(() => {
      var e3 = (0, r.S2)();
      if (!e3) {
        h(true);
        return;
      }
      var t3 = false;
      e3.auth.getSession().then((e4) => {
        var n4, i2, { data: a2 } = e4;
        t3 || c(null !== (i2 = null === (n4 = a2.session) || void 0 === n4 ? void 0 : n4.user) && void 0 !== i2 ? i2 : null);
      }).catch(() => {
      }).finally(() => !t3 && h(true));
      var { data: n3 } = e3.auth.onAuthStateChange((e4, t4) => {
        var n4;
        return c(null !== (n4 = null == t4 ? void 0 : t4.user) && void 0 !== n4 ? n4 : null);
      });
      return () => {
        t3 = true, n3.subscription.unsubscribe();
      };
    }, []);
    var x = (0, s.useCallback)((t2 = (0, i._)(function* (e3, t3) {
      var n3, i2 = (0, r.S2)();
      if (!i2) return "Cloud sync is not configured (missing .env.local).";
      try {
        var { error: a2 } = yield i2.auth.signInWithPassword({ email: e3.trim(), password: t3 });
        return a2 ? a2.message : null;
      } catch (e4) {
        return null !== (n3 = null == e4 ? void 0 : e4.message) && void 0 !== n3 ? n3 : "Network error: check your connection.";
      }
    }), function(e3, n3) {
      return t2.apply(this, arguments);
    }), []), f = (0, s.useCallback)((n2 = (0, i._)(function* (e3, t3, n3) {
      var i2, a2 = (0, r.S2)();
      if (!a2) return { error: "Cloud sync is not configured (missing .env.local).", needsConfirm: false };
      try {
        var { data: s2, error: o2 } = yield a2.auth.signUp({ email: e3.trim(), password: t3, options: { data: n3 ? { display_name: n3.trim() } : void 0 } });
        if (o2) return { error: o2.message, needsConfirm: false };
        return { error: null, needsConfirm: !s2.session };
      } catch (e4) {
        return { error: null !== (i2 = null == e4 ? void 0 : e4.message) && void 0 !== i2 ? i2 : "Network error: check your connection.", needsConfirm: false };
      }
    }), function(e3, t3, i2) {
      return n2.apply(this, arguments);
    }), []), v = (0, s.useCallback)((0, i._)(function* () {
      try {
        var e3;
        yield null === (e3 = (0, r.S2)()) || void 0 === e3 ? void 0 : e3.auth.signOut();
      } catch (e4) {
      }
      c(null);
    }), []), b = (0, s.useMemo)(() => ({ configured: m, ready: u, user: d2, signIn: x, signUp: f, signOut: v, dialogOpen: p, openDialog: () => g(true), closeDialog: () => g(false) }), [m, u, d2, x, f, v, p]);
    return (0, a.jsx)(o.Provider, { value: b, children: l2 });
  }
  function d() {
    var e2 = (0, s.useContext)(o);
    if (!e2) throw Error("useCloudAuth must be used inside <CloudAuthProvider>");
    return e2;
  }
}, 1434: function(e, t, n) {
  "use strict";
  n.d(t, { S2: function() {
    return l;
  }, _Y: function() {
    return o;
  }, kS: function() {
    return d;
  } });
  var i = n(9376), a = n(5566), s = null, r = (e2) => (null != e2 ? e2 : "").trim().replace(/\/rest\/v1\/?$/i, "").replace(/\/+$/, ""), o = () => !!r(a.env.NEXT_PUBLIC_SUPABASE_URL) && !!a.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  function l() {
    return s || (o() ? s = (0, i.A)(r(a.env.NEXT_PUBLIC_SUPABASE_URL), a.env.NEXT_PUBLIC_SUPABASE_ANON_KEY) : null);
  }
  var d = "klicklab-assets";
}, 399: function(e, t, n) {
  "use strict";
  n.d(t, { LG: function() {
    return b;
  }, Mt: function() {
    return v;
  }, zC: function() {
    return x;
  } });
  var i = n(2403), a = n(5583), s = n(2265), r = n(6931), o = () => window.electronAPI ? window.electronAPI : null, l = { desktop: false, version: "", platform: "", state: "idle", manual: false, percent: 0, transferred: 0, total: 0, dismissed: false, notes: [], message: "", failed: false }, d = /* @__PURE__ */ new Set(), c = false, u = 0, h = false, p = (e2) => {
    l = (0, a._)({}, l, e2), d.forEach((e3) => e3());
  }, g = "stagesync.skippedUpdateVersion", m = () => {
    try {
      var e2;
      return null !== (e2 = localStorage.getItem(g)) && void 0 !== e2 ? e2 : "";
    } catch (e3) {
      return "";
    }
  };
  function x(e2) {
    var t2 = [];
    for (var n2 of String(e2 || "").split(/\r?\n/)) if (/^\s*([-*•]|\d+\.)\s+/.test(n2)) {
      var i2 = n2.replace(/^\s*([-*•]|\d+\.)\s+/, "").replace(/\*\*|__/g, "").replace(/\[([^\]]+)\]\([^)]*\)/g, "$1").trim();
      if (!/`|https?:\/\/|[\w./\\-]+\.(tsx?|jsx?|cjs|mjs|json|css|md|yml)\b|\b[0-9a-f]{7,40}\b|\b(commit|merge|refactor|lint|tsc|typescript|api|npm|webpack|css|props?|hook|regex|ci)\b/i.test(i2) && !(i2.length < 8) && !(i2.length > 140) && (t2.push("• " + i2.charAt(0).toUpperCase() + i2.slice(1)), t2.length >= 5)) break;
    }
    return t2;
  }
  function f() {
    return (f = (0, i._)(function* (e2) {
      try {
        var t2, n2, i2 = yield fetch("https://api.github.com/repos/xellly1337/klicklab-releases/releases/latest", { headers: { Accept: "application/vnd.github+json" } });
        if (!i2.ok) return;
        var a2 = yield i2.json();
        if (e2 && String(null !== (t2 = a2.tag_name) && void 0 !== t2 ? t2 : "").replace(/^v/, "") !== e2.replace(/^v/, "")) return;
        p({ notes: x(null !== (n2 = a2.body) && void 0 !== n2 ? n2 : "") });
      } catch (e3) {
      }
    })).apply(this, arguments);
  }
  var v = { check: () => {
    var e2;
    h = true;
    try {
      localStorage.removeItem(g);
    } catch (e3) {
    }
    null === (e2 = o()) || void 0 === e2 || e2.checkForUpdates().then((e3) => {
      e3.ok || "dev" !== e3.reason || (h = false, (0, r.A)("Updates are checked in the installed app only", "info"));
    });
  }, download: () => {
    var e2;
    null === (e2 = o()) || void 0 === e2 || e2.downloadUpdate();
  }, install: () => {
    var e2;
    null === (e2 = o()) || void 0 === e2 || e2.installUpdate();
  }, openRelease: () => {
    var e2;
    null === (e2 = o()) || void 0 === e2 || e2.openReleasePage();
  }, dismiss: () => p({ dismissed: true }), reopen: () => p({ dismissed: false }), closeError: () => p({ state: "idle", message: "", failed: false }), skip: () => {
    try {
      l.newVersion && localStorage.setItem(g, l.newVersion);
    } catch (e2) {
    }
    p({ dismissed: true });
  } };
  function b() {
    return (0, s.useEffect)(() => {
      var e2;
      return e2 = o(), void (!c && e2 && (c = true, p({ desktop: true }), e2.getAppVersion().then((e3) => p({ version: e3 })).catch(() => {
      }), e2.getPlatform().then((e3) => p({ platform: e3 })).catch(() => {
      }), e2.onUpdateStatus((e3) => {
        var t2;
        if ("none" === e3.state) p({ state: "none", message: "", failed: false }), h && (0, r.A)("You're on the latest version", "info"), h = false;
        else if ("error" === e3.state && /\b404\b|not found|cannot find latest/i.test(null !== (t2 = e3.message) && void 0 !== t2 ? t2 : "")) p({ state: "none", message: "", failed: false }), h && (0, r.A)("You're on the latest version", "info"), h = false;
        else if ("error" === e3.state) {
          var n2 = ["downloading", "downloaded", "installing", "restarting"].includes(l.state) || l.failed, i2 = Date.now(), a2 = e3.message || "Update check failed";
          (h || n2) && i2 - u > 1500 && (0, r.A)(a2, "error"), (h || n2) && (u = i2), p({ state: "error", message: a2, failed: n2, percent: 0, transferred: 0, dismissed: !n2 && l.dismissed });
        } else {
          var s2, o2 = "available" === e3.state && !h && !!e3.version && !!m() && 0 >= (function(e4, t3) {
            for (var n3, i3, a3, s3, r2 = e4.replace(/^v/i, "").split(".").map((e5) => parseInt(e5, 10) || 0), o3 = t3.replace(/^v/i, "").split(".").map((e5) => parseInt(e5, 10) || 0), l2 = 0; l2 < 3; l2++) if ((null !== (n3 = r2[l2]) && void 0 !== n3 ? n3 : 0) !== (null !== (i3 = o3[l2]) && void 0 !== i3 ? i3 : 0)) return (null !== (a3 = r2[l2]) && void 0 !== a3 ? a3 : 0) > (null !== (s3 = o3[l2]) && void 0 !== s3 ? s3 : 0) ? 1 : -1;
            return 0;
          })(e3.version, m());
          p({ state: e3.state, message: "", failed: false, newVersion: null !== (s2 = e3.version) && void 0 !== s2 ? s2 : l.newVersion, manual: !!e3.manual, dismissed: !!o2 || "available" !== e3.state && "downloaded" !== e3.state && "installing" !== e3.state && "restarting" !== e3.state && l.dismissed }), "available" !== e3.state || o2 || (function(e4) {
            f.apply(this, arguments);
          })(e3.version);
        }
      }), e2.onUpdateProgress((e3) => p({ percent: Math.round(e3.percent), transferred: e3.transferred || 0, total: e3.total || 0 }))));
    }, []), (0, s.useSyncExternalStore)((e2) => (d.add(e2), () => d.delete(e2)), () => l, () => l);
  }
}, 6931: function(e, t, n) {
  "use strict";
  n.d(t, { A: function() {
    return r;
  }, p: function() {
    return o;
  } });
  var i = /* @__PURE__ */ new Set(), a = 0, s = /* @__PURE__ */ new Map();
  function r(e2) {
    var t2 = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "info", n2 = "".concat(t2, "|").concat(e2), r2 = Date.now(), o2 = s.get(n2);
    if (void 0 === o2 || !(r2 - o2 < 5e3)) {
      if (s.set(n2, r2), s.size > 40) for (var [l, d] of s) r2 - d >= 5e3 && s.delete(l);
      var c = { id: ++a, text: e2, kind: t2 };
      i.forEach((e3) => e3(c));
    }
  }
  function o(e2) {
    return i.add(e2), () => {
      i.delete(e2);
    };
  }
} }, function(e) {
  e.O(0, [762, 869, 971, 117, 744], function() {
    return e(e.s = 4740);
  }), _N_E = e.O();
}]);
