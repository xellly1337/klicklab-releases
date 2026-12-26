var __defProp = Object.defineProperty;
var __defProps = Object.defineProperties;
var __getOwnPropDescs = Object.getOwnPropertyDescriptors;
var __getOwnPropSymbols = Object.getOwnPropertySymbols;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __propIsEnum = Object.prototype.propertyIsEnumerable;
var __reflectGet = Reflect.get;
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
var __superGet = (cls, obj, key) => __reflectGet(__getProtoOf(cls), key, obj);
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
(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([[869], { 7814: function(e, t, r) {
  "use strict";
  r.d(t, { Z: function() {
    return l;
  } });
  var n = r(2178), s = r(574), i = r(719);
  let a = ["global", "local", "others"];
  var o = r(5815);
  class l {
    constructor({ url: e2 = "", headers: t2 = {}, fetch: r2, experimental: n2 }) {
      this.url = e2, this.headers = t2, this.fetch = (0, i.eM)(r2), this.experimental = null != n2 ? n2 : {}, this.mfa = { listFactors: this._listFactors.bind(this), deleteFactor: this._deleteFactor.bind(this) }, this.oauth = { listClients: this._listOAuthClients.bind(this), createClient: this._createOAuthClient.bind(this), getClient: this._getOAuthClient.bind(this), updateClient: this._updateOAuthClient.bind(this), deleteClient: this._deleteOAuthClient.bind(this), regenerateClientSecret: this._regenerateOAuthClientSecret.bind(this) }, this.customProviders = { listProviders: this._listCustomProviders.bind(this), createProvider: this._createCustomProvider.bind(this), getProvider: this._getCustomProvider.bind(this), updateProvider: this._updateCustomProvider.bind(this), deleteProvider: this._deleteCustomProvider.bind(this) }, this.passkey = { listPasskeys: this._adminListPasskeys.bind(this), deletePasskey: this._adminDeletePasskey.bind(this) };
    }
    signOut(_0) {
      return __async(this, arguments, function* (e2, t2 = a[0]) {
        if (0 > a.indexOf(t2)) throw Error(`@supabase/auth-js: Parameter scope must be one of ${a.join(", ")}`);
        try {
          return yield (0, s.cY)(this.fetch, "POST", `${this.url}/logout?scope=${t2}`, { headers: this.headers, jwt: e2, noResolveJson: true }), { data: null, error: null };
        } catch (e3) {
          if ((0, o.f1)(e3)) return { data: null, error: e3 };
          throw e3;
        }
      });
    }
    inviteUserByEmail(_0) {
      return __async(this, arguments, function* (e2, t2 = {}) {
        try {
          return yield (0, s.cY)(this.fetch, "POST", `${this.url}/invite`, { body: { email: e2, data: t2.data }, headers: this.headers, redirectTo: t2.redirectTo, xform: s.Br });
        } catch (e3) {
          if ((0, o.f1)(e3)) return { data: { user: null }, error: e3 };
          throw e3;
        }
      });
    }
    generateLink(e2) {
      return __async(this, null, function* () {
        try {
          let { options: t2 } = e2, r2 = (0, n._T)(e2, ["options"]), i2 = Object.assign(Object.assign({}, r2), t2);
          return "newEmail" in r2 && (i2.new_email = null == r2 ? void 0 : r2.newEmail, delete i2.newEmail), yield (0, s.cY)(this.fetch, "POST", `${this.url}/admin/generate_link`, { body: i2, headers: this.headers, xform: s.lp, redirectTo: null == t2 ? void 0 : t2.redirectTo });
        } catch (e3) {
          if ((0, o.f1)(e3)) return { data: { properties: null, user: null }, error: e3 };
          throw e3;
        }
      });
    }
    createUser(e2) {
      return __async(this, null, function* () {
        try {
          return yield (0, s.cY)(this.fetch, "POST", `${this.url}/admin/users`, { body: e2, headers: this.headers, xform: s.Br });
        } catch (e3) {
          if ((0, o.f1)(e3)) return { data: { user: null }, error: e3 };
          throw e3;
        }
      });
    }
    listUsers(e2) {
      return __async(this, null, function* () {
        var t2, r2, n2, i2, a2, l2, c;
        try {
          let o2 = { nextPage: null, lastPage: 0, total: 0 }, u = yield (0, s.cY)(this.fetch, "GET", `${this.url}/admin/users`, { headers: this.headers, noResolveJson: true, query: { page: null !== (r2 = null === (t2 = null == e2 ? void 0 : e2.page) || void 0 === t2 ? void 0 : t2.toString()) && void 0 !== r2 ? r2 : "", per_page: null !== (i2 = null === (n2 = null == e2 ? void 0 : e2.perPage) || void 0 === n2 ? void 0 : n2.toString()) && void 0 !== i2 ? i2 : "" }, xform: s.Dy });
          if (u.error) throw u.error;
          let h = yield u.json(), d = null !== (a2 = u.headers.get("x-total-count")) && void 0 !== a2 ? a2 : 0, f = null !== (c = null === (l2 = u.headers.get("link")) || void 0 === l2 ? void 0 : l2.split(",")) && void 0 !== c ? c : [];
          return f.length > 0 && (f.forEach((e3) => {
            let t3 = parseInt(e3.split(";")[0].split("=")[1].substring(0, 1)), r3 = JSON.parse(e3.split(";")[1].split("=")[1]);
            o2[`${r3}Page`] = t3;
          }), o2.total = parseInt(d)), { data: Object.assign(Object.assign({}, h), o2), error: null };
        } catch (e3) {
          if ((0, o.f1)(e3)) return { data: { users: [] }, error: e3 };
          throw e3;
        }
      });
    }
    getUserById(e2) {
      return __async(this, null, function* () {
        (0, i.ni)(e2);
        try {
          return yield (0, s.cY)(this.fetch, "GET", `${this.url}/admin/users/${e2}`, { headers: this.headers, xform: s.Br });
        } catch (e3) {
          if ((0, o.f1)(e3)) return { data: { user: null }, error: e3 };
          throw e3;
        }
      });
    }
    updateUserById(e2, t2) {
      return __async(this, null, function* () {
        (0, i.ni)(e2);
        try {
          return yield (0, s.cY)(this.fetch, "PUT", `${this.url}/admin/users/${e2}`, { body: t2, headers: this.headers, xform: s.Br });
        } catch (e3) {
          if ((0, o.f1)(e3)) return { data: { user: null }, error: e3 };
          throw e3;
        }
      });
    }
    deleteUser(e2, t2 = false) {
      return __async(this, null, function* () {
        (0, i.ni)(e2);
        try {
          let { data: r2, error: n2 } = yield this.getUserById(e2);
          if (n2) return { data: { user: null }, error: n2 };
          return yield (0, s.cY)(this.fetch, "DELETE", `${this.url}/admin/users/${e2}`, { headers: this.headers, body: { should_soft_delete: t2 }, noResolveJson: true }), { data: r2, error: null };
        } catch (e3) {
          if ((0, o.f1)(e3)) return { data: { user: null }, error: e3 };
          throw e3;
        }
      });
    }
    _listFactors(e2) {
      return __async(this, null, function* () {
        (0, i.ni)(e2.userId);
        try {
          let { data: t2, error: r2 } = yield (0, s.cY)(this.fetch, "GET", `${this.url}/admin/users/${e2.userId}/factors`, { headers: this.headers, xform: (e3) => ({ data: { factors: e3 }, error: null }) });
          return { data: t2, error: r2 };
        } catch (e3) {
          if ((0, o.f1)(e3)) return { data: null, error: e3 };
          throw e3;
        }
      });
    }
    _deleteFactor(e2) {
      return __async(this, null, function* () {
        (0, i.ni)(e2.userId), (0, i.ni)(e2.id);
        try {
          return { data: yield (0, s.cY)(this.fetch, "DELETE", `${this.url}/admin/users/${e2.userId}/factors/${e2.id}`, { headers: this.headers }), error: null };
        } catch (e3) {
          if ((0, o.f1)(e3)) return { data: null, error: e3 };
          throw e3;
        }
      });
    }
    _listOAuthClients(e2) {
      return __async(this, null, function* () {
        var t2, r2, n2, i2, a2, l2, c;
        try {
          let o2 = { nextPage: null, lastPage: 0, total: 0 }, u = yield (0, s.cY)(this.fetch, "GET", `${this.url}/admin/oauth/clients`, { headers: this.headers, noResolveJson: true, query: { page: null !== (r2 = null === (t2 = null == e2 ? void 0 : e2.page) || void 0 === t2 ? void 0 : t2.toString()) && void 0 !== r2 ? r2 : "", per_page: null !== (i2 = null === (n2 = null == e2 ? void 0 : e2.perPage) || void 0 === n2 ? void 0 : n2.toString()) && void 0 !== i2 ? i2 : "" }, xform: s.Dy });
          if (u.error) throw u.error;
          let h = yield u.json(), d = null !== (a2 = u.headers.get("x-total-count")) && void 0 !== a2 ? a2 : 0, f = null !== (c = null === (l2 = u.headers.get("link")) || void 0 === l2 ? void 0 : l2.split(",")) && void 0 !== c ? c : [];
          return f.length > 0 && (f.forEach((e3) => {
            let t3 = parseInt(e3.split(";")[0].split("=")[1].substring(0, 1)), r3 = JSON.parse(e3.split(";")[1].split("=")[1]);
            o2[`${r3}Page`] = t3;
          }), o2.total = parseInt(d)), { data: Object.assign(Object.assign({}, h), o2), error: null };
        } catch (e3) {
          if ((0, o.f1)(e3)) return { data: { clients: [] }, error: e3 };
          throw e3;
        }
      });
    }
    _createOAuthClient(e2) {
      return __async(this, null, function* () {
        try {
          return yield (0, s.cY)(this.fetch, "POST", `${this.url}/admin/oauth/clients`, { body: e2, headers: this.headers, xform: (e3) => ({ data: e3, error: null }) });
        } catch (e3) {
          if ((0, o.f1)(e3)) return { data: null, error: e3 };
          throw e3;
        }
      });
    }
    _getOAuthClient(e2) {
      return __async(this, null, function* () {
        try {
          return yield (0, s.cY)(this.fetch, "GET", `${this.url}/admin/oauth/clients/${e2}`, { headers: this.headers, xform: (e3) => ({ data: e3, error: null }) });
        } catch (e3) {
          if ((0, o.f1)(e3)) return { data: null, error: e3 };
          throw e3;
        }
      });
    }
    _updateOAuthClient(e2, t2) {
      return __async(this, null, function* () {
        try {
          return yield (0, s.cY)(this.fetch, "PUT", `${this.url}/admin/oauth/clients/${e2}`, { body: t2, headers: this.headers, xform: (e3) => ({ data: e3, error: null }) });
        } catch (e3) {
          if ((0, o.f1)(e3)) return { data: null, error: e3 };
          throw e3;
        }
      });
    }
    _deleteOAuthClient(e2) {
      return __async(this, null, function* () {
        try {
          return yield (0, s.cY)(this.fetch, "DELETE", `${this.url}/admin/oauth/clients/${e2}`, { headers: this.headers, noResolveJson: true }), { data: null, error: null };
        } catch (e3) {
          if ((0, o.f1)(e3)) return { data: null, error: e3 };
          throw e3;
        }
      });
    }
    _regenerateOAuthClientSecret(e2) {
      return __async(this, null, function* () {
        try {
          return yield (0, s.cY)(this.fetch, "POST", `${this.url}/admin/oauth/clients/${e2}/regenerate_secret`, { headers: this.headers, xform: (e3) => ({ data: e3, error: null }) });
        } catch (e3) {
          if ((0, o.f1)(e3)) return { data: null, error: e3 };
          throw e3;
        }
      });
    }
    _listCustomProviders(e2) {
      return __async(this, null, function* () {
        try {
          let t2 = {};
          return (null == e2 ? void 0 : e2.type) && (t2.type = e2.type), yield (0, s.cY)(this.fetch, "GET", `${this.url}/admin/custom-providers`, { headers: this.headers, query: t2, xform: (e3) => {
            var t3;
            return { data: { providers: null !== (t3 = null == e3 ? void 0 : e3.providers) && void 0 !== t3 ? t3 : [] }, error: null };
          } });
        } catch (e3) {
          if ((0, o.f1)(e3)) return { data: { providers: [] }, error: e3 };
          throw e3;
        }
      });
    }
    _createCustomProvider(e2) {
      return __async(this, null, function* () {
        try {
          return yield (0, s.cY)(this.fetch, "POST", `${this.url}/admin/custom-providers`, { body: e2, headers: this.headers, xform: (e3) => ({ data: e3, error: null }) });
        } catch (e3) {
          if ((0, o.f1)(e3)) return { data: null, error: e3 };
          throw e3;
        }
      });
    }
    _getCustomProvider(e2) {
      return __async(this, null, function* () {
        try {
          return yield (0, s.cY)(this.fetch, "GET", `${this.url}/admin/custom-providers/${e2}`, { headers: this.headers, xform: (e3) => ({ data: e3, error: null }) });
        } catch (e3) {
          if ((0, o.f1)(e3)) return { data: null, error: e3 };
          throw e3;
        }
      });
    }
    _updateCustomProvider(e2, t2) {
      return __async(this, null, function* () {
        try {
          return yield (0, s.cY)(this.fetch, "PUT", `${this.url}/admin/custom-providers/${e2}`, { body: t2, headers: this.headers, xform: (e3) => ({ data: e3, error: null }) });
        } catch (e3) {
          if ((0, o.f1)(e3)) return { data: null, error: e3 };
          throw e3;
        }
      });
    }
    _deleteCustomProvider(e2) {
      return __async(this, null, function* () {
        try {
          return yield (0, s.cY)(this.fetch, "DELETE", `${this.url}/admin/custom-providers/${e2}`, { headers: this.headers, noResolveJson: true }), { data: null, error: null };
        } catch (e3) {
          if ((0, o.f1)(e3)) return { data: null, error: e3 };
          throw e3;
        }
      });
    }
    _adminListPasskeys(e2) {
      return __async(this, null, function* () {
        (0, i.ni)(e2.userId);
        try {
          return yield (0, s.cY)(this.fetch, "GET", `${this.url}/admin/users/${e2.userId}/passkeys`, { headers: this.headers, xform: (e3) => ({ data: e3, error: null }) });
        } catch (e3) {
          if ((0, o.f1)(e3)) return { data: null, error: e3 };
          throw e3;
        }
      });
    }
    _adminDeletePasskey(e2) {
      return __async(this, null, function* () {
        (0, i.ni)(e2.userId), (0, i.ni)(e2.passkeyId);
        try {
          return yield (0, s.cY)(this.fetch, "DELETE", `${this.url}/admin/users/${e2.userId}/passkeys/${e2.passkeyId}`, { headers: this.headers, noResolveJson: true }), { data: null, error: null };
        } catch (e3) {
          if ((0, o.f1)(e3)) return { data: null, error: e3 };
          throw e3;
        }
      });
    }
  }
}, 9696: function(e, t, r) {
  "use strict";
  r.d(t, { Tx: function() {
    return l;
  }, WU: function() {
    return c;
  }, rB: function() {
    return h;
  }, sy: function() {
    return u;
  } });
  let n = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_".split(""), s = " 	\n\r=".split(""), i = (() => {
    let e2 = Array(128);
    for (let t2 = 0; t2 < e2.length; t2 += 1) e2[t2] = -1;
    for (let t2 = 0; t2 < s.length; t2 += 1) e2[s[t2].charCodeAt(0)] = -2;
    for (let t2 = 0; t2 < n.length; t2 += 1) e2[n[t2].charCodeAt(0)] = t2;
    return e2;
  })();
  function a(e2, t2, r2) {
    if (null !== e2) for (t2.queue = t2.queue << 8 | e2, t2.queuedBits += 8; t2.queuedBits >= 6; ) r2(n[t2.queue >> t2.queuedBits - 6 & 63]), t2.queuedBits -= 6;
    else if (t2.queuedBits > 0) for (t2.queue = t2.queue << 6 - t2.queuedBits, t2.queuedBits = 6; t2.queuedBits >= 6; ) r2(n[t2.queue >> t2.queuedBits - 6 & 63]), t2.queuedBits -= 6;
  }
  function o(e2, t2, r2) {
    let n2 = i[e2];
    if (n2 > -1) for (t2.queue = t2.queue << 6 | n2, t2.queuedBits += 6; t2.queuedBits >= 8; ) r2(t2.queue >> t2.queuedBits - 8 & 255), t2.queuedBits -= 8;
    else if (-2 === n2) return;
    else throw Error(`Invalid Base64-URL character "${String.fromCharCode(e2)}"`);
  }
  function l(e2) {
    let t2 = [], r2 = (e3) => {
      t2.push(String.fromCodePoint(e3));
    }, n2 = { utf8seq: 0, codepoint: 0 }, s2 = { queue: 0, queuedBits: 0 }, i2 = (e3) => {
      !(function(e4, t3, r3) {
        if (0 === t3.utf8seq) {
          if (e4 <= 127) {
            r3(e4);
            return;
          }
          for (let r4 = 1; r4 < 6; r4 += 1) if ((e4 >> 7 - r4 & 1) == 0) {
            t3.utf8seq = r4;
            break;
          }
          if (2 === t3.utf8seq) t3.codepoint = 31 & e4;
          else if (3 === t3.utf8seq) t3.codepoint = 15 & e4;
          else if (4 === t3.utf8seq) t3.codepoint = 7 & e4;
          else throw Error("Invalid UTF-8 sequence");
          t3.utf8seq -= 1;
        } else if (t3.utf8seq > 0) {
          if (e4 <= 127) throw Error("Invalid UTF-8 sequence");
          t3.codepoint = t3.codepoint << 6 | 63 & e4, t3.utf8seq -= 1, 0 === t3.utf8seq && r3(t3.codepoint);
        }
      })(e3, n2, r2);
    };
    for (let t3 = 0; t3 < e2.length; t3 += 1) o(e2.charCodeAt(t3), s2, i2);
    return t2.join("");
  }
  function c(e2) {
    let t2 = [], r2 = { queue: 0, queuedBits: 0 }, n2 = (e3) => {
      t2.push(e3);
    };
    for (let t3 = 0; t3 < e2.length; t3 += 1) o(e2.charCodeAt(t3), r2, n2);
    return new Uint8Array(t2);
  }
  function u(e2) {
    let t2 = [];
    return !(function(e3, t3) {
      for (let r2 = 0; r2 < e3.length; r2 += 1) {
        let n2 = e3.charCodeAt(r2);
        if (n2 > 55295 && n2 <= 56319) {
          let t4 = (n2 - 55296) * 1024 & 65535;
          n2 = (e3.charCodeAt(r2 + 1) - 56320 & 65535 | t4) + 65536, r2 += 1;
        }
        !(function(e4, t4) {
          if (e4 <= 127) {
            t4(e4);
            return;
          }
          if (e4 <= 2047) {
            t4(192 | e4 >> 6), t4(128 | 63 & e4);
            return;
          }
          if (e4 <= 65535) {
            t4(224 | e4 >> 12), t4(128 | e4 >> 6 & 63), t4(128 | 63 & e4);
            return;
          }
          if (e4 <= 1114111) {
            t4(240 | e4 >> 18), t4(128 | e4 >> 12 & 63), t4(128 | e4 >> 6 & 63), t4(128 | 63 & e4);
            return;
          }
          throw Error(`Unrecognized Unicode codepoint: ${e4.toString(16)}`);
        })(n2, t3);
      }
    })(e2, (e3) => t2.push(e3)), new Uint8Array(t2);
  }
  function h(e2) {
    let t2 = [], r2 = { queue: 0, queuedBits: 0 }, n2 = (e3) => {
      t2.push(e3);
    };
    return e2.forEach((e3) => a(e3, r2, n2)), a(null, r2, n2), t2.join("");
  }
}, 3642: function(e, t, r) {
  "use strict";
  r.d(t, { F9: function() {
    return d;
  }, G1: function() {
    return l;
  }, HU: function() {
    return f;
  }, I8: function() {
    return o;
  }, Js: function() {
    return i;
  }, Kd: function() {
    return m;
  }, QN: function() {
    return u;
  }, Uf: function() {
    return c;
  }, Uj: function() {
    return a;
  }, Vr: function() {
    return p;
  }, Zd: function() {
    return g;
  }, r6: function() {
    return s;
  }, wA: function() {
    return h;
  } });
  var n = r(9670);
  let s = 3e4, i = 3, a = 9e4, o = 6e4, l = "http://localhost:9999", c = "supabase.auth.token", u = { "X-Client-Info": `gotrue-js/${n.i}` }, h = "X-Supabase-Api-Version", d = { "2024-01-01": { timestamp: Date.parse("2024-01-01T00:00:00.0Z"), name: "2024-01-01" } }, f = /^([a-z0-9_-]{4})*($|[a-z0-9_-]{3}$|[a-z0-9_-]{2}$)$/i, p = "sb_flow_id", g = 5, m = 6e5;
}, 5815: function(e, t, r) {
  "use strict";
  r.d(t, { AO: function() {
    return b;
  }, GF: function() {
    return c;
  }, Iu: function() {
    return o;
  }, LI: function() {
    return f;
  }, MZ: function() {
    return k;
  }, Po: function() {
    return g;
  }, Tw: function() {
    return a;
  }, UQ: function() {
    return E;
  }, Uw: function() {
    return m;
  }, Ws: function() {
    return i;
  }, eV: function() {
    return h;
  }, e_: function() {
    return d;
  }, f1: function() {
    return s;
  }, l4: function() {
    return n;
  }, p7: function() {
    return v;
  }, t: function() {
    return u;
  }, wo: function() {
    return p;
  }, xE: function() {
    return w;
  }, y4: function() {
    return y;
  } });
  class n extends Error {
    constructor(e2, t2, r2) {
      super(e2), this.__isAuthError = true, this.name = "AuthError", this.status = t2, this.code = r2;
    }
    toJSON() {
      return { name: this.name, message: this.message, status: this.status, code: this.code };
    }
  }
  function s(e2) {
    return "object" == typeof e2 && null !== e2 && "__isAuthError" in e2;
  }
  class i extends n {
    constructor(e2, t2, r2) {
      super(e2, t2, r2), this.name = "AuthApiError", this.status = t2, this.code = r2;
    }
  }
  function a(e2) {
    return s(e2) && "AuthApiError" === e2.name;
  }
  class o extends n {
    constructor(e2, t2) {
      super(e2), this.name = "AuthUnknownError", this.originalError = t2;
    }
  }
  class l extends n {
    constructor(e2, t2, r2, n2) {
      super(e2, r2, n2), this.name = t2, this.status = r2;
    }
  }
  class c extends l {
    constructor() {
      super("Auth session missing!", "AuthSessionMissingError", 400, void 0);
    }
  }
  function u(e2) {
    return s(e2) && "AuthSessionMissingError" === e2.name;
  }
  class h extends l {
    constructor() {
      super("Auth session or user missing", "AuthInvalidTokenResponseError", 500, void 0);
    }
  }
  class d extends l {
    constructor(e2) {
      super(e2, "AuthInvalidCredentialsError", 400, void 0);
    }
  }
  class f extends l {
    constructor(e2, t2 = null) {
      super(e2, "AuthImplicitGrantRedirectError", 500, void 0), this.details = null, this.details = t2;
    }
    toJSON() {
      return Object.assign(Object.assign({}, super.toJSON()), { details: this.details });
    }
  }
  function p(e2) {
    return s(e2) && "AuthImplicitGrantRedirectError" === e2.name;
  }
  class g extends l {
    constructor(e2, t2 = null) {
      super(e2, "AuthPKCEGrantCodeExchangeError", 500, void 0), this.details = null, this.details = t2;
    }
    toJSON() {
      return Object.assign(Object.assign({}, super.toJSON()), { details: this.details });
    }
  }
  class m extends l {
    constructor() {
      super("PKCE code verifier not found in storage. This can happen if the auth flow was initiated in a different browser or device, or if the storage was cleared. For SSR frameworks (Next.js, SvelteKit, etc.), use @supabase/ssr on both the server and client to store the code verifier in cookies.", "AuthPKCECodeVerifierMissingError", 400, "pkce_code_verifier_not_found");
    }
  }
  class y extends l {
    constructor(e2, t2) {
      super(e2, "AuthRetryableFetchError", t2, void 0);
    }
  }
  function b(e2) {
    return s(e2) && "AuthRetryableFetchError" === e2.name;
  }
  class v extends l {
    constructor(e2 = "Refresh result discarded: session state changed mid-flight (e.g., concurrent signOut)") {
      super(e2, "AuthRefreshDiscardedError", 409, void 0);
    }
  }
  function w(e2) {
    return s(e2) && "AuthRefreshDiscardedError" === e2.name;
  }
  class k extends l {
    constructor(e2, t2, r2) {
      super(e2, "AuthWeakPasswordError", t2, "weak_password"), this.reasons = r2;
    }
    toJSON() {
      return Object.assign(Object.assign({}, super.toJSON()), { reasons: this.reasons });
    }
  }
  class E extends l {
    constructor(e2) {
      super(e2, "AuthInvalidJwtError", 400, "invalid_jwt");
    }
  }
}, 574: function(e, t, r) {
  "use strict";
  r.d(t, { Br: function() {
    return g;
  }, Dy: function() {
    return b;
  }, E_: function() {
    return m;
  }, cY: function() {
    return h;
  }, jv: function() {
    return p;
  }, lp: function() {
    return y;
  }, vI: function() {
    return f;
  } });
  var n = r(2178), s = r(3642), i = r(719), a = r(5815);
  let o = (e2) => {
    if ("object" == typeof e2 && null !== e2) {
      if ("string" == typeof e2.msg) return e2.msg;
      if ("string" == typeof e2.message) return e2.message;
      if ("string" == typeof e2.error_description) return e2.error_description;
      if ("string" == typeof e2.error) return e2.error;
    }
    return JSON.stringify(e2);
  }, l = [500, 501, 502, 503, 504, 520, 521, 522, 523, 524, 525, 526, 527, 528, 529, 530];
  function c(e2) {
    return __async(this, null, function* () {
      var t2;
      let r2, n2;
      if (!(0, i.Qw)(e2)) throw new a.y4(o(e2), 0);
      try {
        r2 = yield e2.json();
      } catch (t3) {
        if (l.includes(e2.status)) throw new a.y4(e2.statusText || `HTTP ${e2.status}`, e2.status);
        throw new a.Iu(o(t3), t3);
      }
      if (l.includes(e2.status)) throw new a.y4(o(r2), e2.status);
      let c2 = (0, i.xe)(e2);
      if (c2 && c2.getTime() >= s.F9["2024-01-01"].timestamp && "object" == typeof r2 && r2 && "string" == typeof r2.code ? n2 = r2.code : "object" == typeof r2 && r2 && "string" == typeof r2.error_code && (n2 = r2.error_code), n2) {
        if ("weak_password" === n2) throw new a.MZ(o(r2), e2.status, (null === (t2 = r2.weak_password) || void 0 === t2 ? void 0 : t2.reasons) || []);
        if ("session_not_found" === n2) throw new a.GF();
      } else if ("object" == typeof r2 && r2 && "object" == typeof r2.weak_password && r2.weak_password && Array.isArray(r2.weak_password.reasons) && r2.weak_password.reasons.length && r2.weak_password.reasons.reduce((e3, t3) => e3 && "string" == typeof t3, true)) throw new a.MZ(o(r2), e2.status, r2.weak_password.reasons);
      throw new a.Ws(o(r2), e2.status || 500, n2);
    });
  }
  let u = (e2, t2, r2, n2) => {
    let s2 = { method: e2, headers: (null == t2 ? void 0 : t2.headers) || {} };
    return "GET" === e2 ? s2 : (s2.headers = Object.assign({ "Content-Type": "application/json;charset=UTF-8" }, null == t2 ? void 0 : t2.headers), s2.body = JSON.stringify(n2), Object.assign(Object.assign({}, s2), r2));
  };
  function h(e2, t2, r2, n2) {
    return __async(this, null, function* () {
      var i2;
      let a2 = Object.assign({}, null == n2 ? void 0 : n2.headers);
      a2[s.wA] || (a2[s.wA] = s.F9["2024-01-01"].name), (null == n2 ? void 0 : n2.jwt) && (a2.Authorization = `Bearer ${n2.jwt}`);
      let o2 = null !== (i2 = null == n2 ? void 0 : n2.query) && void 0 !== i2 ? i2 : {};
      (null == n2 ? void 0 : n2.redirectTo) && (o2.redirect_to = n2.redirectTo);
      let l2 = Object.keys(o2).length ? "?" + new URLSearchParams(o2).toString() : "", c2 = yield d(e2, t2, r2 + l2, { headers: a2, noResolveJson: null == n2 ? void 0 : n2.noResolveJson }, {}, null == n2 ? void 0 : n2.body);
      return (null == n2 ? void 0 : n2.xform) ? null == n2 ? void 0 : n2.xform(c2) : { data: Object.assign({}, c2), error: null };
    });
  }
  function d(e2, t2, r2, n2, s2, i2) {
    return __async(this, null, function* () {
      let l2;
      let h2 = u(t2, n2, s2, i2);
      try {
        l2 = yield e2(r2, Object.assign({}, h2));
      } catch (e3) {
        throw new a.y4(o(e3), 0);
      }
      if (l2.ok || (yield c(l2)), null == n2 ? void 0 : n2.noResolveJson) return l2;
      try {
        return yield l2.json();
      } catch (e3) {
        yield c(e3);
      }
    });
  }
  function f(e2) {
    var t2;
    let r2 = null;
    return e2.access_token && e2.refresh_token && e2.expires_in && (r2 = Object.assign({}, e2), e2.expires_at || (r2.expires_at = (0, i.Fq)(e2.expires_in))), { data: { session: r2, user: null !== (t2 = e2.user) && void 0 !== t2 ? t2 : "string" == typeof (null == e2 ? void 0 : e2.id) ? e2 : null }, error: null };
  }
  function p(e2) {
    let t2 = f(e2);
    return !t2.error && e2.weak_password && "object" == typeof e2.weak_password && Array.isArray(e2.weak_password.reasons) && e2.weak_password.reasons.length && e2.weak_password.message && "string" == typeof e2.weak_password.message && e2.weak_password.reasons.reduce((e3, t3) => e3 && "string" == typeof t3, true) && (t2.data.weak_password = e2.weak_password), t2;
  }
  function g(e2) {
    var t2;
    return { data: { user: null !== (t2 = e2.user) && void 0 !== t2 ? t2 : e2 }, error: null };
  }
  function m(e2) {
    return { data: e2, error: null };
  }
  function y(e2) {
    let { action_link: t2, email_otp: r2, hashed_token: s2, redirect_to: i2, verification_type: a2 } = e2;
    return { data: { properties: { action_link: t2, email_otp: r2, hashed_token: s2, redirect_to: i2, verification_type: a2 }, user: Object.assign({}, (0, n._T)(e2, ["action_link", "email_otp", "hashed_token", "redirect_to", "verification_type"])) }, error: null };
  }
  function b(e2) {
    return e2;
  }
}, 719: function(e, t, r) {
  "use strict";
  r.d(t, { B8: function() {
    return H;
  }, BH: function() {
    return y;
  }, Dc: function() {
    return g;
  }, Fq: function() {
    return a;
  }, I8: function() {
    return J;
  }, K0: function() {
    return F;
  }, Ph: function() {
    return A;
  }, Qw: function() {
    return f;
  }, RZ: function() {
    return L;
  }, Rd: function() {
    return w;
  }, S: function() {
    return P;
  }, Sv: function() {
    return m;
  }, Z2: function() {
    return B;
  }, __: function() {
    return U;
  }, _v: function() {
    return v;
  }, bb: function() {
    return q;
  }, eM: function() {
    return d;
  }, eg: function() {
    return p;
  }, hJ: function() {
    return R;
  }, jU: function() {
    return l;
  }, ng: function() {
    return x;
  }, ni: function() {
    return M;
  }, o9: function() {
    return h;
  }, qR: function() {
    return O;
  }, s0: function() {
    return $;
  }, xP: function() {
    return o;
  }, xe: function() {
    return N;
  }, xp: function() {
    return b;
  }, y1: function() {
    return u;
  } });
  var n = r(3642), s = r(5815), i = r(9696);
  function a(e2) {
    return Math.round(Date.now() / 1e3) + e2;
  }
  function o() {
    return /* @__PURE__ */ Symbol("auth-callback");
  }
  let l = () => "undefined" != typeof window && "undefined" != typeof document, c = { tested: false, writable: false }, u = () => {
    if (!l()) return false;
    try {
      if ("object" != typeof globalThis.localStorage) return false;
    } catch (e3) {
      return false;
    }
    if (c.tested) return c.writable;
    let e2 = `lswt-${Math.random()}${Math.random()}`;
    try {
      globalThis.localStorage.setItem(e2, e2), globalThis.localStorage.removeItem(e2), c.tested = true, c.writable = true;
    } catch (e3) {
      c.tested = true, c.writable = false;
    }
    return c.writable;
  };
  function h(e2) {
    let t2 = {}, r2 = new URL(e2);
    if (r2.hash && "#" === r2.hash[0]) try {
      new URLSearchParams(r2.hash.substring(1)).forEach((e3, r3) => {
        t2[r3] = e3;
      });
    } catch (e3) {
    }
    return r2.searchParams.forEach((e3, r3) => {
      t2[r3] = e3;
    }), t2;
  }
  let d = (e2) => e2 ? (...t2) => e2(...t2) : (...e3) => fetch(...e3), f = (e2) => "object" == typeof e2 && null !== e2 && "status" in e2 && "ok" in e2 && "json" in e2 && "function" == typeof e2.json, p = (e2, t2, r2) => __async(null, null, function* () {
    yield e2.setItem(t2, JSON.stringify(r2));
  }), g = (e2, t2) => __async(null, null, function* () {
    let r2 = yield e2.getItem(t2);
    if (!r2) return null;
    try {
      return JSON.parse(r2);
    } catch (e3) {
      return null;
    }
  }), m = (e2, t2) => __async(null, null, function* () {
    yield e2.removeItem(t2);
  });
  class y {
    constructor() {
      this.promise = new y.promiseConstructor((e2, t2) => {
        this.resolve = e2, this.reject = t2;
      });
    }
  }
  function b(e2) {
    let t2 = e2.split(".");
    if (3 !== t2.length) throw new s.UQ("Invalid JWT structure");
    for (let e3 = 0; e3 < t2.length; e3++) if (!n.HU.test(t2[e3])) throw new s.UQ("JWT not in base64url format");
    return { header: JSON.parse((0, i.Tx)(t2[0])), payload: JSON.parse((0, i.Tx)(t2[1])), signature: (0, i.WU)(t2[2]), raw: { header: t2[0], payload: t2[1] } };
  }
  function v(e2) {
    return __async(this, null, function* () {
      return yield new Promise((t2) => {
        setTimeout(() => t2(null), e2);
      });
    });
  }
  function w(e2, t2) {
    return new Promise((r2, n2) => {
      (() => __async(null, null, function* () {
        for (let s2 = 0; s2 < 1 / 0; s2++) try {
          let n3 = yield e2(s2);
          if (!t2(s2, null, n3)) {
            r2(n3);
            return;
          }
        } catch (e3) {
          if (!t2(s2, e3)) {
            n2(e3);
            return;
          }
        }
      }))();
    });
  }
  function k(e2) {
    return ("0" + e2.toString(16)).substr(-2);
  }
  function E(e2) {
    return __async(this, null, function* () {
      let t2 = new TextEncoder().encode(e2);
      return Array.from(new Uint8Array(yield crypto.subtle.digest("SHA-256", t2))).map((e3) => String.fromCharCode(e3)).join("");
    });
  }
  function S(e2) {
    return __async(this, null, function* () {
      return "undefined" != typeof crypto && void 0 !== crypto.subtle && "undefined" != typeof TextEncoder ? btoa(yield E(e2)).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "") : (console.warn("WebCrypto API is not supported. Code challenge method will default to use plain instead of sha256."), e2);
    });
  }
  y.promiseConstructor = Promise;
  let T = /^[a-zA-Z0-9_-]{8,64}$/;
  function A(e2) {
    return "string" == typeof e2 && T.test(e2) ? e2 : null;
  }
  let O = (e2, t2) => `${e2}-flow-${t2}-code-verifier`, _ = (e2) => `${e2}-flows-code-verifier`;
  function C(e2, t2) {
    return __async(this, null, function* () {
      let r2 = yield g(e2, _(t2));
      return Array.isArray(r2) ? r2.filter((e3) => null !== A(e3)) : [];
    });
  }
  function j(e2, t2, r2, s2, i2) {
    return __async(this, null, function* () {
      yield p(e2, O(t2, r2), s2);
      let a2 = (yield C(e2, t2)).filter((e3) => e3 !== r2);
      for (a2.push(r2); a2.length > n.Zd; ) {
        let r3 = a2.shift();
        yield m(e2, O(t2, r3)), null == i2 || i2(r3);
      }
      yield p(e2, _(t2), a2), yield p(e2, `${t2}-code-verifier`, s2);
    });
  }
  function R(e2, t2, r2) {
    return __async(this, null, function* () {
      if (r2) {
        let n3 = yield g(e2, O(t2, r2));
        return { verifier: "string" == typeof n3 ? n3 : null, flowId: r2 };
      }
      let n2 = yield g(e2, `${t2}-code-verifier`);
      return { verifier: "string" == typeof n2 ? n2 : null, flowId: null };
    });
  }
  function P(e2, t2, r2) {
    return __async(this, null, function* () {
      let n2 = `${t2}-code-verifier`;
      if (!r2) {
        yield m(e2, n2);
        return;
      }
      let s2 = O(t2, r2), i2 = yield g(e2, s2);
      yield m(e2, s2);
      let a2 = yield C(e2, t2), o2 = a2.filter((e3) => e3 !== r2);
      o2.length !== a2.length && (o2.length > 0 ? yield p(e2, _(t2), o2) : yield m(e2, _(t2))), null != i2 && i2 === (yield g(e2, n2)) && (yield m(e2, n2));
    });
  }
  function $(e2, t2) {
    return __async(this, null, function* () {
      for (let r2 of yield C(e2, t2)) yield m(e2, O(t2, r2));
      yield m(e2, _(t2)), yield m(e2, `${t2}-code-verifier`);
    });
  }
  function x(e2, t2) {
    let r2 = e2.indexOf("#"), s2 = -1 === r2 ? e2 : e2.slice(0, r2), i2 = -1 === r2 ? "" : e2.slice(r2), a2 = s2.indexOf("?");
    if (-1 !== a2) {
      let e3 = s2.slice(0, a2), t3 = s2.slice(a2 + 1).split("&").filter((e4) => "" !== e4 && e4 !== n.Vr && !e4.startsWith(`${n.Vr}=`));
      s2 = t3.length > 0 ? `${e3}?${t3.join("&")}` : e3;
    }
    let o2 = s2.includes("?") ? "&" : "?";
    return `${s2}${o2}${n.Vr}=${encodeURIComponent(t2)}${i2}`;
  }
  function U(e2, t2, r2 = false, n2) {
    return __async(this, null, function* () {
      let s2 = (function() {
        let e3 = new Uint32Array(56);
        if ("undefined" == typeof crypto) {
          let e4 = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-._~", t3 = e4.length, r3 = "";
          for (let n3 = 0; n3 < 56; n3++) r3 += e4.charAt(Math.floor(Math.random() * t3));
          return r3;
        }
        return crypto.getRandomValues(e3), Array.from(e3, k).join("");
      })(), i2 = s2;
      r2 && (i2 += "/recovery");
      let a2 = (function() {
        if ("undefined" != typeof crypto && "function" == typeof crypto.getRandomValues) {
          let e4 = new Uint8Array(16);
          return crypto.getRandomValues(e4), Array.from(e4, k).join("");
        }
        let e3 = "";
        for (let t3 = 0; t3 < 32; t3++) e3 += Math.floor(16 * Math.random()).toString(16);
        return e3;
      })();
      yield j(e2, t2, a2, i2, n2);
      let o2 = yield S(s2), l2 = s2 === o2 ? "plain" : "s256";
      return [o2, l2, a2];
    });
  }
  let I = /^2[0-9]{3}-(0[1-9]|1[0-2])-(0[1-9]|1[0-9]|2[0-9]|3[0-1])$/i;
  function N(e2) {
    let t2 = e2.headers.get(n.wA);
    if (!t2 || !t2.match(I)) return null;
    try {
      return /* @__PURE__ */ new Date(`${t2}T00:00:00.0Z`);
    } catch (e3) {
      return null;
    }
  }
  function L(e2) {
    if (!e2) throw Error("Missing exp claim");
    if (e2 <= Math.floor(Date.now() / 1e3)) throw Error("JWT has expired");
  }
  function B(e2) {
    switch (e2) {
      case "RS256":
        return { name: "RSASSA-PKCS1-v1_5", hash: { name: "SHA-256" } };
      case "ES256":
        return { name: "ECDSA", namedCurve: "P-256", hash: { name: "SHA-256" } };
      default:
        throw Error("Invalid alg claim");
    }
  }
  let D = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
  function M(e2) {
    if (!D.test(e2)) throw Error("@supabase/auth-js: Expected parameter to be UUID but is not");
  }
  function q(e2) {
    if (!e2.recoveryCodes) throw Error("@supabase/auth-js: the MFA recovery codes API is experimental and disabled by default. Enable it by passing `auth: { experimental: { recoveryCodes: true } }` to createClient (or to the GoTrueClient constructor).");
  }
  function H() {
    return new Proxy({}, { get: (e2, t2) => {
      if ("__isUserNotAvailableProxy" === t2) return true;
      if ("symbol" == typeof t2) {
        let e3 = t2.toString();
        if ("Symbol(Symbol.toPrimitive)" === e3 || "Symbol(Symbol.toStringTag)" === e3 || "Symbol(util.inspect.custom)" === e3) return;
      }
      throw Error(`@supabase/auth-js: client was created with userStorage option and there was no user stored in the user storage. Accessing the "${t2}" property of the session object is not supported. Please use getUser() instead.`);
    }, set: (e2, t2) => {
      throw Error(`@supabase/auth-js: client was created with userStorage option and there was no user stored in the user storage. Setting the "${t2}" property of the session object is not supported. Please use getUser() to fetch a user object you can manipulate.`);
    }, deleteProperty: (e2, t2) => {
      throw Error(`@supabase/auth-js: client was created with userStorage option and there was no user stored in the user storage. Deleting the "${t2}" property of the session object is not supported. Please use getUser() to fetch a user object you can manipulate.`);
    } });
  }
  function F(e2, t2) {
    return new Proxy(e2, { get: (e3, r2, n2) => {
      if ("__isInsecureUserWarningProxy" === r2) return true;
      if ("symbol" == typeof r2) {
        let t3 = r2.toString();
        if ("Symbol(Symbol.toPrimitive)" === t3 || "Symbol(Symbol.toStringTag)" === t3 || "Symbol(util.inspect.custom)" === t3 || "Symbol(nodejs.util.inspect.custom)" === t3) return Reflect.get(e3, r2, n2);
      }
      return t2.value || "string" != typeof r2 || (console.warn("Using the user object as returned from supabase.auth.getSession() or from some supabase.auth.onAuthStateChange() events could be insecure! This value comes directly from the storage medium (usually cookies on the server) and may not be authentic. Use supabase.auth.getUser() instead which authenticates the data by contacting the Supabase Auth server."), t2.value = true), Reflect.get(e3, r2, n2);
    } });
  }
  function J(e2) {
    return JSON.parse(JSON.stringify(e2));
  }
}, 5267: function(e, t, r) {
  "use strict";
  function n(e2 = {}) {
    return { getItem: (t2) => e2[t2] || null, setItem: (t2, r2) => {
      e2[t2] = r2;
    }, removeItem: (t2) => {
      delete e2[t2];
    } };
  }
  r.d(t, { _: function() {
    return n;
  } });
}, 9731: function(e, t, r) {
  "use strict";
  r.d(t, { mL: function() {
    return s;
  } });
  var n = r(719);
  globalThis && (0, n.y1)() && globalThis.localStorage && globalThis.localStorage.getItem("supabase.gotrue-js.locks.debug");
  class s extends Error {
    constructor(e2) {
      super(e2), this.isAcquireTimeout = true;
    }
  }
}, 2028: function(e, t, r) {
  "use strict";
  function n() {
    if ("object" != typeof globalThis) try {
      Object.defineProperty(Object.prototype, "__magic__", { get: function() {
        return this;
      }, configurable: true }), __magic__.globalThis = __magic__, delete Object.prototype.__magic__;
    } catch (e2) {
      "undefined" != typeof self && (self.globalThis = self);
    }
  }
  r.d(t, { Y: function() {
    return n;
  } });
}, 9670: function(e, t, r) {
  "use strict";
  r.d(t, { i: function() {
    return n;
  } });
  let n = "2.119.2";
}, 4615: function(e, t, r) {
  "use strict";
  function n(e2) {
    if (!/^0x[a-fA-F0-9]{40}$/.test(e2)) throw Error(`@supabase/auth-js: Address "${e2}" is invalid.`);
    return e2.toLowerCase();
  }
  function s(e2) {
    return parseInt(e2, 16);
  }
  function i(e2) {
    return "0x" + Array.from(new TextEncoder().encode(e2), (e3) => e3.toString(16).padStart(2, "0")).join("");
  }
  function a(e2) {
    var t2;
    let { chainId: r2, domain: s2, expirationTime: i2, issuedAt: a2 = /* @__PURE__ */ new Date(), nonce: o, notBefore: l, requestId: c, resources: u, scheme: h, uri: d, version: f } = e2;
    if (!Number.isInteger(r2)) throw Error(`@supabase/auth-js: Invalid SIWE message field "chainId". Chain ID must be a EIP-155 chain ID. Provided value: ${r2}`);
    if (!s2) throw Error('@supabase/auth-js: Invalid SIWE message field "domain". Domain must be provided.');
    if (o && o.length < 8) throw Error(`@supabase/auth-js: Invalid SIWE message field "nonce". Nonce must be at least 8 characters. Provided value: ${o}`);
    if (!d) throw Error('@supabase/auth-js: Invalid SIWE message field "uri". URI must be provided.');
    if ("1" !== f) throw Error(`@supabase/auth-js: Invalid SIWE message field "version". Version must be '1'. Provided value: ${f}`);
    if (null === (t2 = e2.statement) || void 0 === t2 ? void 0 : t2.includes("\n")) throw Error(`@supabase/auth-js: Invalid SIWE message field "statement". Statement must not include '\\n'. Provided value: ${e2.statement}`);
    let p = n(e2.address), g = h ? `${h}://${s2}` : s2, m = e2.statement ? `${e2.statement}
` : "", y = `${g} wants you to sign in with your Ethereum account:
${p}

${m}`, b = `URI: ${d}
Version: ${f}
Chain ID: ${r2}${o ? `
Nonce: ${o}` : ""}
Issued At: ${a2.toISOString()}`;
    if (i2 && (b += `
Expiration Time: ${i2.toISOString()}`), l && (b += `
Not Before: ${l.toISOString()}`), c && (b += `
Request ID: ${c}`), u) {
      let e3 = "\nResources:";
      for (let t3 of u) {
        if (!t3 || "string" != typeof t3) throw Error(`@supabase/auth-js: Invalid SIWE message field "resources". Every resource must be a valid string. Provided value: ${t3}`);
        e3 += `
- ${t3}`;
      }
      b += e3;
    }
    return `${y}
${b}`;
  }
  r.d(t, { H_: function() {
    return s;
  }, Kn: function() {
    return n;
  }, NC: function() {
    return i;
  }, eJ: function() {
    return a;
  } });
}, 7172: function(e, t, r) {
  "use strict";
  r.d(t, { pw: function() {
    return E;
  }, TD: function() {
    return m;
  }, jl: function() {
    return y;
  }, By: function() {
    return h;
  }, jE: function() {
    return d;
  }, ir: function() {
    return b;
  }, hS: function() {
    return g;
  }, xd: function() {
    return f;
  }, eR: function() {
    return p;
  }, $M: function() {
    return u;
  } });
  var n = r(2178), s = r(9696), i = r(5815), a = r(719);
  class o extends Error {
    constructor({ message: e2, code: t2, cause: r2, name: n2 }) {
      var s2;
      super(e2, { cause: r2 }), this.__isWebAuthnError = true, this.name = null !== (s2 = null != n2 ? n2 : r2 instanceof Error ? r2.name : void 0) && void 0 !== s2 ? s2 : "Unknown Error", this.code = t2;
    }
    toJSON() {
      return { name: this.name, message: this.message, code: this.code };
    }
  }
  class l extends o {
    constructor(e2, t2) {
      super({ code: "ERROR_PASSTHROUGH_SEE_CAUSE_PROPERTY", cause: t2, message: e2 }), this.name = "WebAuthnUnknownError", this.originalError = t2;
    }
  }
  class c {
    createNewAbortSignal() {
      if (this.controller) {
        let e3 = Error("Cancelling existing WebAuthn API call for new one");
        e3.name = "AbortError", this.controller.abort(e3);
      }
      let e2 = new AbortController();
      return this.controller = e2, e2.signal;
    }
    cancelCeremony() {
      if (this.controller) {
        let e2 = Error("Manually cancelling existing WebAuthn API call");
        e2.name = "AbortError", this.controller.abort(e2), this.controller = void 0;
      }
    }
  }
  let u = new c();
  function h(e2) {
    if (!e2) throw Error("Credential creation options are required");
    if ("undefined" != typeof PublicKeyCredential && "parseCreationOptionsFromJSON" in PublicKeyCredential && "function" == typeof PublicKeyCredential.parseCreationOptionsFromJSON) return PublicKeyCredential.parseCreationOptionsFromJSON(e2);
    let { challenge: t2, user: r2, excludeCredentials: i2 } = e2, a2 = (0, n._T)(e2, ["challenge", "user", "excludeCredentials"]), o2 = (0, s.WU)(t2).buffer, l2 = Object.assign(Object.assign({}, r2), { id: (0, s.WU)(r2.id).buffer }), c2 = Object.assign(Object.assign({}, a2), { challenge: o2, user: l2 });
    if (i2 && i2.length > 0) {
      c2.excludeCredentials = Array(i2.length);
      for (let e3 = 0; e3 < i2.length; e3++) {
        let t3 = i2[e3];
        c2.excludeCredentials[e3] = Object.assign(Object.assign({}, t3), { id: (0, s.WU)(t3.id).buffer, type: t3.type || "public-key", transports: t3.transports });
      }
    }
    return c2;
  }
  function d(e2) {
    if (!e2) throw Error("Credential request options are required");
    if ("undefined" != typeof PublicKeyCredential && "parseRequestOptionsFromJSON" in PublicKeyCredential && "function" == typeof PublicKeyCredential.parseRequestOptionsFromJSON) return PublicKeyCredential.parseRequestOptionsFromJSON(e2);
    let { challenge: t2, allowCredentials: r2 } = e2, i2 = (0, n._T)(e2, ["challenge", "allowCredentials"]), a2 = (0, s.WU)(t2).buffer, o2 = Object.assign(Object.assign({}, i2), { challenge: a2 });
    if (r2 && r2.length > 0) {
      o2.allowCredentials = Array(r2.length);
      for (let e3 = 0; e3 < r2.length; e3++) {
        let t3 = r2[e3];
        o2.allowCredentials[e3] = Object.assign(Object.assign({}, t3), { id: (0, s.WU)(t3.id).buffer, type: t3.type || "public-key", transports: t3.transports });
      }
    }
    return o2;
  }
  function f(e2) {
    var t2;
    return "toJSON" in e2 && "function" == typeof e2.toJSON ? e2.toJSON() : { id: e2.id, rawId: e2.id, response: { attestationObject: (0, s.rB)(new Uint8Array(e2.response.attestationObject)), clientDataJSON: (0, s.rB)(new Uint8Array(e2.response.clientDataJSON)) }, type: "public-key", clientExtensionResults: e2.getClientExtensionResults(), authenticatorAttachment: null !== (t2 = e2.authenticatorAttachment) && void 0 !== t2 ? t2 : void 0 };
  }
  function p(e2) {
    var t2;
    if ("toJSON" in e2 && "function" == typeof e2.toJSON) return e2.toJSON();
    let r2 = e2.getClientExtensionResults(), n2 = e2.response;
    return { id: e2.id, rawId: e2.id, response: { authenticatorData: (0, s.rB)(new Uint8Array(n2.authenticatorData)), clientDataJSON: (0, s.rB)(new Uint8Array(n2.clientDataJSON)), signature: (0, s.rB)(new Uint8Array(n2.signature)), userHandle: n2.userHandle ? (0, s.rB)(new Uint8Array(n2.userHandle)) : void 0 }, type: "public-key", clientExtensionResults: r2, authenticatorAttachment: null !== (t2 = e2.authenticatorAttachment) && void 0 !== t2 ? t2 : void 0 };
  }
  function g(e2) {
    return "localhost" === e2 || /^([a-z0-9]+(-[a-z0-9]+)*\.)+[a-z]{2,}$/i.test(e2);
  }
  function m() {
    var e2, t2;
    return !!((0, a.jU)() && "PublicKeyCredential" in window && window.PublicKeyCredential && "credentials" in navigator && "function" == typeof (null === (e2 = null == navigator ? void 0 : navigator.credentials) || void 0 === e2 ? void 0 : e2.create) && "function" == typeof (null === (t2 = null == navigator ? void 0 : navigator.credentials) || void 0 === t2 ? void 0 : t2.get));
  }
  function y(e2) {
    return __async(this, null, function* () {
      try {
        let t2 = yield navigator.credentials.create(e2);
        if (!t2) return { data: null, error: new l("Empty credential response", t2) };
        if (!(t2 instanceof PublicKeyCredential)) return { data: null, error: new l("Browser returned unexpected credential type", t2) };
        return { data: t2, error: null };
      } catch (t2) {
        return { data: null, error: (function({ error: e3, options: t3 }) {
          var r2, n2, s2;
          let { publicKey: i2 } = t3;
          if (!i2) throw Error("options was missing required publicKey property");
          if ("AbortError" === e3.name) {
            if (t3.signal instanceof AbortSignal) return new o({ message: "Registration ceremony was sent an abort signal", code: "ERROR_CEREMONY_ABORTED", cause: e3 });
          } else if ("ConstraintError" === e3.name) {
            if ((null === (r2 = i2.authenticatorSelection) || void 0 === r2 ? void 0 : r2.requireResidentKey) === true) return new o({ message: "Discoverable credentials were required but no available authenticator supported it", code: "ERROR_AUTHENTICATOR_MISSING_DISCOVERABLE_CREDENTIAL_SUPPORT", cause: e3 });
            if ("conditional" === t3.mediation && (null === (n2 = i2.authenticatorSelection) || void 0 === n2 ? void 0 : n2.userVerification) === "required") return new o({ message: "User verification was required during automatic registration but it could not be performed", code: "ERROR_AUTO_REGISTER_USER_VERIFICATION_FAILURE", cause: e3 });
            if ((null === (s2 = i2.authenticatorSelection) || void 0 === s2 ? void 0 : s2.userVerification) === "required") return new o({ message: "User verification was required but no available authenticator supported it", code: "ERROR_AUTHENTICATOR_MISSING_USER_VERIFICATION_SUPPORT", cause: e3 });
          } else if ("InvalidStateError" === e3.name) return new o({ message: "The authenticator was previously registered", code: "ERROR_AUTHENTICATOR_PREVIOUSLY_REGISTERED", cause: e3 });
          else if ("NotAllowedError" === e3.name) return new o({ message: e3.message, code: "ERROR_PASSTHROUGH_SEE_CAUSE_PROPERTY", cause: e3 });
          else if ("NotSupportedError" === e3.name) return new o(0 === i2.pubKeyCredParams.filter((e4) => "public-key" === e4.type).length ? { message: 'No entry in pubKeyCredParams was of type "public-key"', code: "ERROR_MALFORMED_PUBKEYCREDPARAMS", cause: e3 } : { message: "No available authenticator supported any of the specified pubKeyCredParams algorithms", code: "ERROR_AUTHENTICATOR_NO_SUPPORTED_PUBKEYCREDPARAMS_ALG", cause: e3 });
          else if ("SecurityError" === e3.name) {
            let t4 = window.location.hostname;
            if (!g(t4)) return new o({ message: `${window.location.hostname} is an invalid domain`, code: "ERROR_INVALID_DOMAIN", cause: e3 });
            if (i2.rp.id !== t4) return new o({ message: `The RP ID "${i2.rp.id}" is invalid for this domain`, code: "ERROR_INVALID_RP_ID", cause: e3 });
          } else if ("TypeError" === e3.name) {
            if (i2.user.id.byteLength < 1 || i2.user.id.byteLength > 64) return new o({ message: "User ID was not between 1 and 64 characters", code: "ERROR_INVALID_USER_ID_LENGTH", cause: e3 });
          } else if ("UnknownError" === e3.name) return new o({ message: "The authenticator was unable to process the specified options, or could not create a new credential", code: "ERROR_AUTHENTICATOR_GENERAL_ERROR", cause: e3 });
          return new o({ message: "a Non-Webauthn related error has occurred", code: "ERROR_PASSTHROUGH_SEE_CAUSE_PROPERTY", cause: e3 });
        })({ error: t2, options: e2 }) };
      }
    });
  }
  function b(e2) {
    return __async(this, null, function* () {
      try {
        let t2 = yield navigator.credentials.get(e2);
        if (!t2) return { data: null, error: new l("Empty credential response", t2) };
        if (!(t2 instanceof PublicKeyCredential)) return { data: null, error: new l("Browser returned unexpected credential type", t2) };
        return { data: t2, error: null };
      } catch (t2) {
        return { data: null, error: (function({ error: e3, options: t3 }) {
          let { publicKey: r2 } = t3;
          if (!r2) throw Error("options was missing required publicKey property");
          if ("AbortError" === e3.name) {
            if (t3.signal instanceof AbortSignal) return new o({ message: "Authentication ceremony was sent an abort signal", code: "ERROR_CEREMONY_ABORTED", cause: e3 });
          } else if ("NotAllowedError" === e3.name) return new o({ message: e3.message, code: "ERROR_PASSTHROUGH_SEE_CAUSE_PROPERTY", cause: e3 });
          else if ("SecurityError" === e3.name) {
            let t4 = window.location.hostname;
            if (!g(t4)) return new o({ message: `${window.location.hostname} is an invalid domain`, code: "ERROR_INVALID_DOMAIN", cause: e3 });
            if (r2.rpId !== t4) return new o({ message: `The RP ID "${r2.rpId}" is invalid for this domain`, code: "ERROR_INVALID_RP_ID", cause: e3 });
          } else if ("UnknownError" === e3.name) return new o({ message: "The authenticator was unable to process the specified options, or could not create a new assertion signature", code: "ERROR_AUTHENTICATOR_GENERAL_ERROR", cause: e3 });
          return new o({ message: "a Non-Webauthn related error has occurred", code: "ERROR_PASSTHROUGH_SEE_CAUSE_PROPERTY", cause: e3 });
        })({ error: t2, options: e2 }) };
      }
    });
  }
  let v = { hints: ["security-key"], authenticatorSelection: { authenticatorAttachment: "cross-platform", requireResidentKey: false, userVerification: "preferred", residentKey: "discouraged" }, attestation: "direct" }, w = { userVerification: "preferred", hints: ["security-key"], attestation: "direct" };
  function k(...e2) {
    let t2 = (e3) => null !== e3 && "object" == typeof e3 && !Array.isArray(e3), r2 = (e3) => e3 instanceof ArrayBuffer || ArrayBuffer.isView(e3), n2 = {};
    for (let s2 of e2) if (s2) for (let e3 in s2) {
      let i2 = s2[e3];
      if (void 0 !== i2) {
        if (Array.isArray(i2)) n2[e3] = i2;
        else if (r2(i2)) n2[e3] = i2;
        else if (t2(i2)) {
          let r3 = n2[e3];
          t2(r3) ? n2[e3] = k(r3, i2) : n2[e3] = k(i2);
        } else n2[e3] = i2;
      }
    }
    return n2;
  }
  class E {
    constructor(e2) {
      this.client = e2, this.enroll = this._enroll.bind(this), this.challenge = this._challenge.bind(this), this.verify = this._verify.bind(this), this.authenticate = this._authenticate.bind(this), this.register = this._register.bind(this);
    }
    _enroll(e2) {
      return __async(this, null, function* () {
        return this.client.mfa.enroll(Object.assign(Object.assign({}, e2), { factorType: "webauthn" }));
      });
    }
    _challenge(_0, _1) {
      return __async(this, arguments, function* ({ factorId: e2, webauthn: t2, friendlyName: r2, signal: n2 }, s2) {
        var a2, o2, l2, c2, h2;
        try {
          let { data: i2, error: d2 } = yield this.client.mfa.challenge({ factorId: e2, webauthn: t2 });
          if (!i2) return { data: null, error: d2 };
          let f2 = null != n2 ? n2 : u.createNewAbortSignal();
          if ("create" === i2.webauthn.type) {
            let { user: e3 } = i2.webauthn.credential_options.publicKey;
            if (!e3.name) {
              if (r2) e3.name = `${e3.id}:${r2}`;
              else {
                let t3 = (yield this.client.getUser()).data.user, r3 = (null === (a2 = null == t3 ? void 0 : t3.user_metadata) || void 0 === a2 ? void 0 : a2.name) || (null == t3 ? void 0 : t3.email) || (null == t3 ? void 0 : t3.id) || "User";
                e3.name = `${e3.id}:${r3}`;
              }
            }
            e3.displayName || (e3.displayName = e3.name);
          }
          switch (i2.webauthn.type) {
            case "create": {
              let t3 = (o2 = i2.webauthn.credential_options.publicKey, l2 = null == s2 ? void 0 : s2.create, k(v, o2, l2 || {})), { data: r3, error: n3 } = yield y({ publicKey: t3, signal: f2 });
              if (r3) return { data: { factorId: e2, challengeId: i2.id, webauthn: { type: i2.webauthn.type, credential_response: r3 } }, error: null };
              return { data: null, error: n3 };
            }
            case "request": {
              let t3 = (c2 = i2.webauthn.credential_options.publicKey, h2 = null == s2 ? void 0 : s2.request, k(w, c2, h2 || {})), { data: r3, error: n3 } = yield b(Object.assign(Object.assign({}, i2.webauthn.credential_options), { publicKey: t3, signal: f2 }));
              if (r3) return { data: { factorId: e2, challengeId: i2.id, webauthn: { type: i2.webauthn.type, credential_response: r3 } }, error: null };
              return { data: null, error: n3 };
            }
          }
        } catch (e3) {
          if ((0, i.f1)(e3)) return { data: null, error: e3 };
          return { data: null, error: new i.Iu("Unexpected error in challenge", e3) };
        }
      });
    }
    _verify(_0) {
      return __async(this, arguments, function* ({ challengeId: e2, factorId: t2, webauthn: r2 }) {
        return this.client.mfa.verify({ factorId: t2, challengeId: e2, webauthn: r2 });
      });
    }
    _authenticate(_0, _1) {
      return __async(this, arguments, function* ({ factorId: e2, webauthn: { rpId: t2 = "undefined" != typeof window ? window.location.hostname : void 0, rpOrigins: r2 = "undefined" != typeof window ? [window.location.origin] : void 0, signal: n2 } = {} }, s2) {
        if (!t2) return { data: null, error: new i.l4("rpId is required for WebAuthn authentication") };
        try {
          if (!m()) return { data: null, error: new i.Iu("Browser does not support WebAuthn", null) };
          let { data: a2, error: o2 } = yield this.challenge({ factorId: e2, webauthn: { rpId: t2, rpOrigins: r2 }, signal: n2 }, { request: s2 });
          if (!a2) return { data: null, error: o2 };
          let { webauthn: l2 } = a2;
          return this._verify({ factorId: e2, challengeId: a2.challengeId, webauthn: { type: l2.type, rpId: t2, rpOrigins: r2, credential_response: l2.credential_response } });
        } catch (e3) {
          if ((0, i.f1)(e3)) return { data: null, error: e3 };
          return { data: null, error: new i.Iu("Unexpected error in authenticate", e3) };
        }
      });
    }
    _register(_0, _1) {
      return __async(this, arguments, function* ({ friendlyName: e2, webauthn: { rpId: t2 = "undefined" != typeof window ? window.location.hostname : void 0, rpOrigins: r2 = "undefined" != typeof window ? [window.location.origin] : void 0, signal: n2 } = {} }, s2) {
        if (!t2) return { data: null, error: new i.l4("rpId is required for WebAuthn registration") };
        try {
          if (!m()) return { data: null, error: new i.Iu("Browser does not support WebAuthn", null) };
          let { data: a2, error: o2 } = yield this._enroll({ friendlyName: e2 });
          if (!a2) return yield this.client.mfa.listFactors().then((t3) => {
            var r3;
            return null === (r3 = t3.data) || void 0 === r3 ? void 0 : r3.all.find((t4) => "webauthn" === t4.factor_type && t4.friendly_name === e2 && "unverified" === t4.status);
          }).then((e3) => e3 ? this.client.mfa.unenroll({ factorId: null == e3 ? void 0 : e3.id }) : void 0), { data: null, error: o2 };
          let { data: l2, error: c2 } = yield this._challenge({ factorId: a2.id, friendlyName: a2.friendly_name, webauthn: { rpId: t2, rpOrigins: r2 }, signal: n2 }, { create: s2 });
          if (!l2) return { data: null, error: c2 };
          return this._verify({ factorId: a2.id, challengeId: l2.challengeId, webauthn: { rpId: t2, rpOrigins: r2, type: l2.webauthn.type, credential_response: l2.webauthn.credential_response } });
        } catch (e3) {
          if ((0, i.f1)(e3)) return { data: null, error: e3 };
          return { data: null, error: new i.Iu("Unexpected error in register", e3) };
        }
      });
    }
  }
}, 9376: function(e, t, r) {
  "use strict";
  let n, s, i;
  r.d(t, { A: function() {
    return rl;
  } });
  let a = /* @__PURE__ */ Symbol.for("@supabase/supabase-js.traceContextExtractor");
  "function" == typeof SuppressedError && SuppressedError;
  let o = (e10) => e10 ? (...t10) => e10(...t10) : (...e11) => fetch(...e11);
  class l extends Error {
    constructor(e10, t10 = "FunctionsError", r2) {
      super(e10), this.name = t10, this.context = r2;
    }
    toJSON() {
      return { name: this.name, message: this.message, context: this.context };
    }
  }
  class c extends l {
    constructor(e10) {
      super("Failed to send a request to the Edge Function", "FunctionsFetchError", e10);
    }
  }
  class u extends l {
    constructor(e10) {
      super("Relay Error invoking the Edge Function", "FunctionsRelayError", e10);
    }
  }
  class h extends l {
    constructor(e10) {
      super("Edge Function returned a non-2xx status code", "FunctionsHttpError", e10);
    }
  }
  (v = f || (f = {})).Any = "any", v.ApNortheast1 = "ap-northeast-1", v.ApNortheast2 = "ap-northeast-2", v.ApSouth1 = "ap-south-1", v.ApSoutheast1 = "ap-southeast-1", v.ApSoutheast2 = "ap-southeast-2", v.CaCentral1 = "ca-central-1", v.EuCentral1 = "eu-central-1", v.EuWest1 = "eu-west-1", v.EuWest2 = "eu-west-2", v.EuWest3 = "eu-west-3", v.SaEast1 = "sa-east-1", v.UsEast1 = "us-east-1", v.UsWest1 = "us-west-1", v.UsWest2 = "us-west-2";
  class d {
    constructor(e10, { headers: t10 = {}, customFetch: r2, region: n2 = f.Any } = {}) {
      this.url = e10, this.headers = t10, this.region = n2, this.fetch = o(r2);
    }
    setAuth(e10) {
      this.headers.Authorization = `Bearer ${e10}`;
    }
    invoke(e10) {
      var t10, r2, n2, s2;
      return t10 = this, r2 = arguments, n2 = void 0, s2 = function* (e11, t11 = {}) {
        var r3, n3;
        let s3, i2, a2;
        try {
          let n4;
          let { headers: o2, method: l2, body: d2, signal: f2, timeout: p2 } = t11, g2 = {}, { region: m2 } = t11;
          m2 || (m2 = this.region);
          let y2 = new URL(`${this.url}/${e11}`);
          m2 && "any" !== m2 && (g2["x-region"] = m2, y2.searchParams.set("forceFunctionRegion", m2));
          let b2 = !!o2 && Object.keys(o2).some((e12) => "content-type" === e12.toLowerCase());
          d2 && !b2 ? "undefined" != typeof Blob && d2 instanceof Blob || d2 instanceof ArrayBuffer ? (g2["Content-Type"] = d2.type || "application/octet-stream", n4 = d2) : "string" == typeof d2 ? (g2["Content-Type"] = "text/plain", n4 = d2) : "undefined" != typeof FormData && d2 instanceof FormData ? n4 = d2 : (g2["Content-Type"] = "application/json", n4 = JSON.stringify(d2)) : !d2 || "string" == typeof d2 || "undefined" != typeof Blob && d2 instanceof Blob || d2 instanceof ArrayBuffer || "undefined" != typeof FormData && d2 instanceof FormData ? n4 = d2 : n4 = JSON.stringify(d2);
          let v2 = f2;
          p2 && (i2 = new AbortController(), s3 = setTimeout(() => i2.abort(), p2), f2 ? (v2 = i2.signal, a2 = () => i2.abort(), f2.addEventListener("abort", a2)) : v2 = i2.signal);
          let w2 = yield this.fetch(y2.toString(), { method: l2 || "POST", headers: Object.assign(Object.assign(Object.assign({}, g2), this.headers), o2), body: n4, signal: v2 }).catch((e12) => {
            throw new c(e12);
          }), k2 = w2.headers.get("x-relay-error");
          if (k2 && "true" === k2) throw new u(w2);
          if (!w2.ok) throw new h(w2);
          let E2 = (null !== (r3 = w2.headers.get("Content-Type")) && void 0 !== r3 ? r3 : "text/plain").split(";")[0].trim().toLowerCase();
          return { data: "application/json" === E2 ? yield w2.json() : "application/octet-stream" === E2 || "application/pdf" === E2 ? yield w2.blob() : "text/event-stream" === E2 ? w2 : "multipart/form-data" === E2 ? yield w2.formData() : yield w2.text(), error: null, response: w2 };
        } catch (e12) {
          return { data: null, error: e12, response: e12 instanceof h || e12 instanceof u ? e12.context : void 0 };
        } finally {
          s3 && clearTimeout(s3), a2 && (null === (n3 = t11.signal) || void 0 === n3 || n3.removeEventListener("abort", a2));
        }
      }, new (n2 || (n2 = Promise))(function(e11, i2) {
        function a2(e12) {
          try {
            l2(s2.next(e12));
          } catch (e13) {
            i2(e13);
          }
        }
        function o2(e12) {
          try {
            l2(s2.throw(e12));
          } catch (e13) {
            i2(e13);
          }
        }
        function l2(t11) {
          var r3;
          t11.done ? e11(t11.value) : ((r3 = t11.value) instanceof n2 ? r3 : new n2(function(e12) {
            e12(r3);
          })).then(a2, o2);
        }
        l2((s2 = s2.apply(t10, r2 || [])).next());
      });
    }
  }
  var f, p, g, m, y, b, v, w, k, E, S, T, A, O = class extends Error {
    constructor(e10) {
      super(e10.message), this.name = "PostgrestError", this.details = e10.details, this.hint = e10.hint, this.code = e10.code;
    }
    toJSON() {
      return { name: this.name, message: this.message, details: this.details, hint: this.hint, code: this.code };
    }
  };
  let _ = (e10) => Math.min(1e3 * 2 ** e10, 3e4), C = [520, 503], j = ["GET", "HEAD", "OPTIONS"];
  function R(e10) {
    return (R = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e11) {
      return typeof e11;
    } : function(e11) {
      return e11 && "function" == typeof Symbol && e11.constructor === Symbol && e11 !== Symbol.prototype ? "symbol" : typeof e11;
    })(e10);
  }
  function P(e10, t10) {
    var r2 = Object.keys(e10);
    if (Object.getOwnPropertySymbols) {
      var n2 = Object.getOwnPropertySymbols(e10);
      t10 && (n2 = n2.filter(function(t11) {
        return Object.getOwnPropertyDescriptor(e10, t11).enumerable;
      })), r2.push.apply(r2, n2);
    }
    return r2;
  }
  function $(e10) {
    for (var t10 = 1; t10 < arguments.length; t10++) {
      var r2 = null != arguments[t10] ? arguments[t10] : {};
      t10 % 2 ? P(Object(r2), true).forEach(function(t11) {
        !(function(e11, t12, r3) {
          var n2;
          (n2 = (function(e12, t13) {
            if ("object" != R(e12) || !e12) return e12;
            var r4 = e12[Symbol.toPrimitive];
            if (void 0 !== r4) {
              var n3 = r4.call(e12, t13 || "default");
              if ("object" != R(n3)) return n3;
              throw TypeError("@@toPrimitive must return a primitive value.");
            }
            return ("string" === t13 ? String : Number)(e12);
          })(t12, "string"), (t12 = "symbol" == R(n2) ? n2 : n2 + "") in e11) ? Object.defineProperty(e11, t12, { value: r3, enumerable: true, configurable: true, writable: true }) : e11[t12] = r3;
        })(e10, t11, r2[t11]);
      }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e10, Object.getOwnPropertyDescriptors(r2)) : P(Object(r2)).forEach(function(t11) {
        Object.defineProperty(e10, t11, Object.getOwnPropertyDescriptor(r2, t11));
      });
    }
    return e10;
  }
  function x(e10, t10) {
    return new Promise((r2) => {
      if (null == t10 ? void 0 : t10.aborted) {
        r2();
        return;
      }
      let n2 = setTimeout(() => {
        null == t10 || t10.removeEventListener("abort", s2), r2();
      }, e10);
      function s2() {
        clearTimeout(n2), r2();
      }
      null == t10 || t10.addEventListener("abort", s2);
    });
  }
  function U(e10, t10, r2, n2) {
    return __async(this, null, function* () {
      let s2 = 0;
      for (; ; ) {
        var i2, a2, o2, l2, c2, u2;
        let h2;
        let d2 = $({}, r2.headers);
        s2 > 0 && (d2["X-Retry-Count"] = String(s2));
        try {
          h2 = yield e10(t10, { method: r2.method, headers: d2, body: r2.body, signal: r2.signal });
        } catch (e11) {
          if ((null == e11 ? void 0 : e11.name) === "AbortError" || (null == e11 ? void 0 : e11.code) === "ABORT_ERR" || (null == e11 ? void 0 : e11.name) === "TimeoutError" && (null === (i2 = r2.signal) || void 0 === i2 ? void 0 : i2.aborted) || !j.includes(r2.method)) throw e11;
          if (n2 && s2 < 3) {
            let e12 = _(s2);
            s2++, yield x(e12, r2.signal);
            continue;
          }
          throw e11;
        }
        if (l2 = r2.method, c2 = h2.status, u2 = s2, n2 && !(u2 >= 3) && j.includes(l2) && C.includes(c2)) {
          let e11 = null !== (a2 = null === (o2 = h2.headers) || void 0 === o2 ? void 0 : o2.get("Retry-After")) && void 0 !== a2 ? a2 : null, t11 = null !== e11 ? 1e3 * Math.max(0, parseInt(e11, 10) || 0) : _(s2);
          yield h2.text(), s2++, yield x(t11, r2.signal);
          continue;
        }
        return h2;
      }
    });
  }
  var I = class {
    constructor(e10) {
      var t10, r2, n2, s2, i2;
      this.shouldThrowOnError = false, this.retryEnabled = true, this.method = e10.method, this.url = e10.url, this.headers = new Headers(e10.headers), this.schema = e10.schema, this.body = e10.body, this.shouldThrowOnError = null !== (t10 = e10.shouldThrowOnError) && void 0 !== t10 && t10, this.signal = e10.signal, this.isMaybeSingle = null !== (r2 = e10.isMaybeSingle) && void 0 !== r2 && r2, this.shouldStripNulls = null !== (n2 = e10.shouldStripNulls) && void 0 !== n2 && n2, this.urlLengthLimit = null !== (s2 = e10.urlLengthLimit) && void 0 !== s2 ? s2 : 8e3, this.retryEnabled = null === (i2 = e10.retry) || void 0 === i2 || i2, e10.fetch ? this.fetch = e10.fetch : this.fetch = fetch;
    }
    throwOnError() {
      return this.shouldThrowOnError = true, this;
    }
    stripNulls() {
      if ("text/csv" === this.headers.get("Accept")) throw Error("stripNulls() cannot be used with csv()");
      return this.shouldStripNulls = true, this;
    }
    setHeader(e10, t10) {
      return this.headers = new Headers(this.headers), this.headers.set(e10, t10), this;
    }
    retry(e10) {
      return this.retryEnabled = e10, this;
    }
    then(e10, t10) {
      var r2 = this;
      if (void 0 === this.schema || (["GET", "HEAD"].includes(this.method) ? this.headers.set("Accept-Profile", this.schema) : this.headers.set("Content-Profile", this.schema)), "GET" !== this.method && "HEAD" !== this.method && this.headers.set("Content-Type", "application/json"), this.shouldStripNulls) {
        let e11 = this.headers.get("Accept");
        "application/vnd.pgrst.object+json" === e11 ? this.headers.set("Accept", "application/vnd.pgrst.object+json;nulls=stripped") : e11 && "application/json" !== e11 || this.headers.set("Accept", "application/vnd.pgrst.array+json;nulls=stripped");
      }
      let n2 = this.fetch, s2 = (() => __async(this, null, function* () {
        let e11 = {};
        r2.headers.forEach((t12, r3) => {
          e11[r3] = t12;
        });
        let t11 = yield U(n2, r2.url.toString(), { method: r2.method, headers: e11, body: JSON.stringify(r2.body, (e12, t12) => "bigint" == typeof t12 ? t12.toString() : t12), signal: r2.signal }, r2.retryEnabled);
        return yield r2.processResponse(t11);
      }))();
      return this.shouldThrowOnError || (s2 = s2.catch((e11) => {
        var t11, r3, n3, s3, i2, a2;
        let o2 = "", l2 = "", c2 = "", u2 = null == e11 ? void 0 : e11.cause;
        if (u2) {
          let t12 = null !== (r3 = null == u2 ? void 0 : u2.message) && void 0 !== r3 ? r3 : "", a3 = null !== (n3 = null == u2 ? void 0 : u2.code) && void 0 !== n3 ? n3 : "";
          o2 = `${null !== (s3 = null == e11 ? void 0 : e11.name) && void 0 !== s3 ? s3 : "FetchError"}: ${null == e11 ? void 0 : e11.message}

Caused by: ${null !== (i2 = null == u2 ? void 0 : u2.name) && void 0 !== i2 ? i2 : "Error"}: ${t12}`, a3 && (o2 += ` (${a3})`), (null == u2 ? void 0 : u2.stack) && (o2 += `
${u2.stack}`);
        } else o2 = null !== (a2 = null == e11 ? void 0 : e11.stack) && void 0 !== a2 ? a2 : "";
        let h2 = this.url.toString().length;
        return (null == e11 ? void 0 : e11.name) === "AbortError" || (null == e11 ? void 0 : e11.code) === "ABORT_ERR" ? (c2 = "", l2 = "Request was aborted (timeout or manual cancellation)", h2 > this.urlLengthLimit && (l2 += `. Note: Your request URL is ${h2} characters, which may exceed server limits. If selecting many fields, consider using views. If filtering with large arrays (e.g., .in('id', [many IDs])), consider using an RPC function to pass values server-side.`)) : ((null == u2 ? void 0 : u2.name) === "HeadersOverflowError" || (null == u2 ? void 0 : u2.code) === "UND_ERR_HEADERS_OVERFLOW") && (c2 = "", l2 = "HTTP headers exceeded server limits (typically 16KB)", h2 > this.urlLengthLimit && (l2 += `. Your request URL is ${h2} characters. If selecting many fields, consider using views. If filtering with large arrays (e.g., .in('id', [200+ IDs])), consider using an RPC function instead.`)), { success: false, error: { message: `${null !== (t11 = null == e11 ? void 0 : e11.name) && void 0 !== t11 ? t11 : "FetchError"}: ${null == e11 ? void 0 : e11.message}`, details: o2, hint: l2, code: c2 }, data: null, count: null, status: 0, statusText: "" };
      })), s2.then(e10, t10);
    }
    processResponse(e10) {
      return __async(this, null, function* () {
        var t10, r2, n2, s2;
        let i2 = null, a2 = null, o2 = null, l2 = e10.status, c2 = e10.statusText;
        if (e10.ok) {
          if ("HEAD" !== this.method) {
            let t11 = yield e10.text();
            if ("" === t11) ;
            else if ("text/csv" === this.headers.get("Accept")) a2 = t11;
            else if (this.headers.get("Accept") && (null === (n2 = this.headers.get("Accept")) || void 0 === n2 ? void 0 : n2.includes("application/vnd.pgrst.plan+text"))) a2 = t11;
            else try {
              a2 = JSON.parse(t11);
            } catch (e11) {
              if (i2 = { message: t11 }, a2 = null, this.shouldThrowOnError) throw new O({ message: t11, details: "", hint: "", code: "" });
            }
          }
          let u2 = null === (t10 = this.headers.get("Prefer")) || void 0 === t10 ? void 0 : t10.match(/count=(exact|planned|estimated)/), h2 = null === (r2 = e10.headers.get("content-range")) || void 0 === r2 ? void 0 : r2.split("/");
          if (u2 && h2 && h2.length > 1 && (o2 = parseInt(h2[1])), this.isMaybeSingle && Array.isArray(a2)) {
            if (a2.length > 1) {
              if (i2 = { code: "PGRST116", details: `Results contain ${a2.length} rows, application/vnd.pgrst.object+json requires 1 row`, hint: null, message: "JSON object requested, multiple (or no) rows returned" }, a2 = null, o2 = null, l2 = 406, c2 = "Not Acceptable", this.shouldThrowOnError) throw new O($($({}, i2), {}, { hint: null !== (s2 = i2.hint) && void 0 !== s2 ? s2 : "" }));
            } else a2 = 1 === a2.length ? a2[0] : null;
          }
        } else {
          let t11 = yield e10.text();
          try {
            i2 = JSON.parse(t11), Array.isArray(i2) && 404 === e10.status && (a2 = [], i2 = null, l2 = 200, c2 = "OK");
          } catch (r3) {
            404 === e10.status && "" === t11 ? (l2 = 204, c2 = "No Content") : i2 = { message: t11 };
          }
          if (i2 && this.shouldThrowOnError) throw new O(i2);
        }
        return { success: null === i2, error: i2, data: a2, count: o2, status: l2, statusText: c2 };
      });
    }
    returns() {
      return this;
    }
    overrideTypes() {
      return this;
    }
  }, N = class extends I {
    throwOnError() {
      return super.throwOnError();
    }
    select(e10) {
      let t10 = false, r2 = (null != e10 ? e10 : "*").split("").map((e11) => /\s/.test(e11) && !t10 ? "" : ('"' === e11 && (t10 = !t10), e11)).join("");
      return this.url.searchParams.set("select", r2), this.headers.append("Prefer", "return=representation"), this;
    }
    order(e10, { ascending: t10 = true, nullsFirst: r2, foreignTable: n2, referencedTable: s2 = n2 } = {}) {
      let i2 = s2 ? `${s2}.order` : "order", a2 = this.url.searchParams.get(i2);
      return this.url.searchParams.set(i2, `${a2 ? `${a2},` : ""}${e10}.${t10 ? "asc" : "desc"}${void 0 === r2 ? "" : r2 ? ".nullsfirst" : ".nullslast"}`), this;
    }
    limit(e10, { foreignTable: t10, referencedTable: r2 = t10 } = {}) {
      let n2 = void 0 === r2 ? "limit" : `${r2}.limit`;
      return this.url.searchParams.set(n2, `${e10}`), this;
    }
    range(e10, t10, { foreignTable: r2, referencedTable: n2 = r2 } = {}) {
      let s2 = void 0 === n2 ? "offset" : `${n2}.offset`, i2 = void 0 === n2 ? "limit" : `${n2}.limit`;
      return this.url.searchParams.set(s2, `${e10}`), this.url.searchParams.set(i2, `${t10 - e10 + 1}`), this;
    }
    abortSignal(e10) {
      return this.signal = e10, this;
    }
    single() {
      return this.headers.set("Accept", "application/vnd.pgrst.object+json"), this;
    }
    maybeSingle() {
      return this.isMaybeSingle = true, this;
    }
    csv() {
      return this.headers.set("Accept", "text/csv"), this;
    }
    geojson() {
      return this.headers.set("Accept", "application/geo+json"), this;
    }
    explain({ analyze: e10 = false, verbose: t10 = false, settings: r2 = false, buffers: n2 = false, wal: s2 = false, format: i2 = "text" } = {}) {
      var a2;
      let o2 = [e10 ? "analyze" : null, t10 ? "verbose" : null, r2 ? "settings" : null, n2 ? "buffers" : null, s2 ? "wal" : null].filter(Boolean).join("|"), l2 = null !== (a2 = this.headers.get("Accept")) && void 0 !== a2 ? a2 : "application/json";
      return this.headers.set("Accept", `application/vnd.pgrst.plan+${i2}; for="${l2}"; options=${o2};`), this;
    }
    rollback() {
      return this.headers.append("Prefer", "tx=rollback"), this;
    }
    returns() {
      return this;
    }
    maxAffected(e10) {
      return this.headers.append("Prefer", "handling=strict"), this.headers.append("Prefer", `max-affected=${e10}`), this;
    }
  };
  let L = RegExp("[,()]");
  var B = class extends N {
    throwOnError() {
      return super.throwOnError();
    }
    eq(e10, t10) {
      return this.url.searchParams.append(e10, `eq.${t10}`), this;
    }
    neq(e10, t10) {
      return this.url.searchParams.append(e10, `neq.${t10}`), this;
    }
    gt(e10, t10) {
      return this.url.searchParams.append(e10, `gt.${t10}`), this;
    }
    gte(e10, t10) {
      return this.url.searchParams.append(e10, `gte.${t10}`), this;
    }
    lt(e10, t10) {
      return this.url.searchParams.append(e10, `lt.${t10}`), this;
    }
    lte(e10, t10) {
      return this.url.searchParams.append(e10, `lte.${t10}`), this;
    }
    like(e10, t10) {
      return this.url.searchParams.append(e10, `like.${t10}`), this;
    }
    likeAllOf(e10, t10) {
      return this.url.searchParams.append(e10, `like(all).{${t10.join(",")}}`), this;
    }
    likeAnyOf(e10, t10) {
      return this.url.searchParams.append(e10, `like(any).{${t10.join(",")}}`), this;
    }
    ilike(e10, t10) {
      return this.url.searchParams.append(e10, `ilike.${t10}`), this;
    }
    ilikeAllOf(e10, t10) {
      return this.url.searchParams.append(e10, `ilike(all).{${t10.join(",")}}`), this;
    }
    ilikeAnyOf(e10, t10) {
      return this.url.searchParams.append(e10, `ilike(any).{${t10.join(",")}}`), this;
    }
    regexMatch(e10, t10) {
      return this.url.searchParams.append(e10, `match.${t10}`), this;
    }
    regexIMatch(e10, t10) {
      return this.url.searchParams.append(e10, `imatch.${t10}`), this;
    }
    is(e10, t10) {
      return this.url.searchParams.append(e10, `is.${t10}`), this;
    }
    isDistinct(e10, t10) {
      return this.url.searchParams.append(e10, `isdistinct.${t10}`), this;
    }
    in(e10, t10) {
      let r2 = Array.from(new Set(t10)).map((e11) => "string" == typeof e11 && L.test(e11) ? `"${e11}"` : `${e11}`).join(",");
      return this.url.searchParams.append(e10, `in.(${r2})`), this;
    }
    notIn(e10, t10) {
      let r2 = Array.from(new Set(t10)).map((e11) => "string" == typeof e11 && L.test(e11) ? `"${e11}"` : `${e11}`).join(",");
      return this.url.searchParams.append(e10, `not.in.(${r2})`), this;
    }
    contains(e10, t10) {
      return "string" == typeof t10 ? this.url.searchParams.append(e10, `cs.${t10}`) : Array.isArray(t10) ? this.url.searchParams.append(e10, `cs.{${t10.join(",")}}`) : this.url.searchParams.append(e10, `cs.${JSON.stringify(t10)}`), this;
    }
    containedBy(e10, t10) {
      return "string" == typeof t10 ? this.url.searchParams.append(e10, `cd.${t10}`) : Array.isArray(t10) ? this.url.searchParams.append(e10, `cd.{${t10.join(",")}}`) : this.url.searchParams.append(e10, `cd.${JSON.stringify(t10)}`), this;
    }
    rangeGt(e10, t10) {
      return this.url.searchParams.append(e10, `sr.${t10}`), this;
    }
    rangeGte(e10, t10) {
      return this.url.searchParams.append(e10, `nxl.${t10}`), this;
    }
    rangeLt(e10, t10) {
      return this.url.searchParams.append(e10, `sl.${t10}`), this;
    }
    rangeLte(e10, t10) {
      return this.url.searchParams.append(e10, `nxr.${t10}`), this;
    }
    rangeAdjacent(e10, t10) {
      return this.url.searchParams.append(e10, `adj.${t10}`), this;
    }
    overlaps(e10, t10) {
      return "string" == typeof t10 ? this.url.searchParams.append(e10, `ov.${t10}`) : this.url.searchParams.append(e10, `ov.{${t10.join(",")}}`), this;
    }
    textSearch(e10, t10, { config: r2, type: n2 } = {}) {
      let s2 = "";
      "plain" === n2 ? s2 = "pl" : "phrase" === n2 ? s2 = "ph" : "websearch" === n2 && (s2 = "w");
      let i2 = void 0 === r2 ? "" : `(${r2})`;
      return this.url.searchParams.append(e10, `${s2}fts${i2}.${t10}`), this;
    }
    match(e10) {
      return Object.entries(e10).filter(([e11, t10]) => void 0 !== t10).forEach(([e11, t10]) => {
        this.url.searchParams.append(e11, `eq.${t10}`);
      }), this;
    }
    not(e10, t10, r2) {
      return this.url.searchParams.append(e10, `not.${t10}.${r2}`), this;
    }
    or(e10, { foreignTable: t10, referencedTable: r2 = t10 } = {}) {
      let n2 = r2 ? `${r2}.or` : "or";
      return this.url.searchParams.append(n2, `(${e10})`), this;
    }
    filter(e10, t10, r2) {
      return this.url.searchParams.append(e10, `${t10}.${r2}`), this;
    }
  }, D = class {
    constructor(e10, { headers: t10 = {}, schema: r2, fetch: n2, urlLengthLimit: s2 = 8e3, retry: i2 }) {
      this.url = e10, this.headers = new Headers(t10), this.schema = r2, this.fetch = n2, this.urlLengthLimit = s2, this.retry = i2;
    }
    cloneRequestState() {
      return { url: new URL(this.url.toString()), headers: new Headers(this.headers) };
    }
    select(e10, t10) {
      let { head: r2 = false, count: n2 } = null != t10 ? t10 : {}, s2 = false, i2 = (null != e10 ? e10 : "*").split("").map((e11) => /\s/.test(e11) && !s2 ? "" : ('"' === e11 && (s2 = !s2), e11)).join(""), { url: a2, headers: o2 } = this.cloneRequestState();
      return a2.searchParams.set("select", i2), n2 && o2.append("Prefer", `count=${n2}`), new B({ method: r2 ? "HEAD" : "GET", url: a2, headers: o2, schema: this.schema, fetch: this.fetch, urlLengthLimit: this.urlLengthLimit, retry: this.retry });
    }
    insert(e10, { count: t10, defaultToNull: r2 = true } = {}) {
      var n2;
      let { url: s2, headers: i2 } = this.cloneRequestState();
      if (t10 && i2.append("Prefer", `count=${t10}`), r2 || i2.append("Prefer", "missing=default"), Array.isArray(e10)) {
        let t11 = e10.reduce((e11, t12) => e11.concat(Object.keys(t12)), []);
        if (t11.length > 0) {
          let e11 = [...new Set(t11)].map((e12) => `"${e12}"`);
          s2.searchParams.set("columns", e11.join(","));
        }
      }
      return new B({ method: "POST", url: s2, headers: i2, schema: this.schema, body: e10, fetch: null !== (n2 = this.fetch) && void 0 !== n2 ? n2 : fetch, urlLengthLimit: this.urlLengthLimit, retry: this.retry });
    }
    upsert(e10, { onConflict: t10, ignoreDuplicates: r2 = false, count: n2, defaultToNull: s2 = true } = {}) {
      var i2;
      let { url: a2, headers: o2 } = this.cloneRequestState();
      if (o2.append("Prefer", `resolution=${r2 ? "ignore" : "merge"}-duplicates`), void 0 !== t10 && a2.searchParams.set("on_conflict", t10), n2 && o2.append("Prefer", `count=${n2}`), s2 || o2.append("Prefer", "missing=default"), Array.isArray(e10)) {
        let t11 = e10.reduce((e11, t12) => e11.concat(Object.keys(t12)), []);
        if (t11.length > 0) {
          let e11 = [...new Set(t11)].map((e12) => `"${e12}"`);
          a2.searchParams.set("columns", e11.join(","));
        }
      }
      return new B({ method: "POST", url: a2, headers: o2, schema: this.schema, body: e10, fetch: null !== (i2 = this.fetch) && void 0 !== i2 ? i2 : fetch, urlLengthLimit: this.urlLengthLimit, retry: this.retry });
    }
    update(e10, { count: t10 } = {}) {
      var r2;
      let { url: n2, headers: s2 } = this.cloneRequestState();
      return t10 && s2.append("Prefer", `count=${t10}`), new B({ method: "PATCH", url: n2, headers: s2, schema: this.schema, body: e10, fetch: null !== (r2 = this.fetch) && void 0 !== r2 ? r2 : fetch, urlLengthLimit: this.urlLengthLimit, retry: this.retry });
    }
    delete({ count: e10 } = {}) {
      var t10;
      let { url: r2, headers: n2 } = this.cloneRequestState();
      return e10 && n2.append("Prefer", `count=${e10}`), new B({ method: "DELETE", url: r2, headers: n2, schema: this.schema, fetch: null !== (t10 = this.fetch) && void 0 !== t10 ? t10 : fetch, urlLengthLimit: this.urlLengthLimit, retry: this.retry });
    }
  };
  function M(e10, t10, r2) {
    var n2;
    return { success: false, error: new O({ message: `${null !== (n2 = null == e10 ? void 0 : e10.name) && void 0 !== n2 ? n2 : "FetchError"}: ${null == e10 ? void 0 : e10.message}`, details: "", hint: "", code: "" }), data: null, count: null, status: t10, statusText: r2 };
  }
  var q = class e10 {
    constructor(e11, { headers: t10 = {}, schema: r2, fetch: n2, timeout: s2, urlLengthLimit: i2 = 8e3, retry: a2, wrapFetch: o2 } = {}) {
      this.url = e11, this.headers = new Headers(t10), this.schemaName = r2, this.urlLengthLimit = i2, this.timeout = s2, this.wrapFetch = o2, this.baseFetch = null != n2 ? n2 : globalThis.fetch, this.fetch = this.baseFetch ? this.decorateFetch(this.baseFetch) : void 0, this.retry = a2;
    }
    decorateFetch(e11) {
      var t10, r2;
      return t10 = this.wrapFetch ? this.wrapFetch(e11) : e11, void 0 === (r2 = this.timeout) || r2 <= 0 ? t10 : (e12, n2) => {
        let s2 = new AbortController(), i2 = setTimeout(() => s2.abort(), r2), a2 = null == n2 ? void 0 : n2.signal;
        if (a2) {
          if (a2.aborted) return clearTimeout(i2), t10(e12, n2);
          let r3 = () => {
            clearTimeout(i2), s2.abort();
          };
          return a2.addEventListener("abort", r3, { once: true }), t10(e12, $($({}, n2), {}, { signal: s2.signal })).finally(() => {
            clearTimeout(i2), a2.removeEventListener("abort", r3);
          });
        }
        return t10(e12, $($({}, n2), {}, { signal: s2.signal })).finally(() => clearTimeout(i2));
      };
    }
    from(e11, t10) {
      var r2, n2;
      if (!e11 || "string" != typeof e11 || "" === e11.trim()) throw Error("Invalid relation name: relation must be a non-empty string.");
      return new D(new URL(`${this.url}/${e11}`), { headers: new Headers(this.headers), schema: this.schemaName, fetch: (null == t10 ? void 0 : t10.fetch) ? this.decorateFetch(t10.fetch) : this.fetch, urlLengthLimit: null !== (r2 = null == t10 ? void 0 : t10.urlLengthLimit) && void 0 !== r2 ? r2 : this.urlLengthLimit, retry: null !== (n2 = null == t10 ? void 0 : t10.retry) && void 0 !== n2 ? n2 : this.retry });
    }
    schema(t10) {
      return new e10(this.url, { headers: this.headers, schema: t10, fetch: this.baseFetch, timeout: this.timeout, wrapFetch: this.wrapFetch, urlLengthLimit: this.urlLengthLimit, retry: this.retry });
    }
    getOpenApiSpec() {
      return __async(this, null, function* () {
        var e11, t10;
        let r2, n2;
        let s2 = new Headers(this.headers);
        s2.set("Accept", "application/openapi+json"), this.schemaName && s2.set("Accept-Profile", this.schemaName);
        let i2 = {};
        s2.forEach((e12, t11) => {
          i2[t11] = e12;
        });
        let a2 = null !== (e11 = this.fetch) && void 0 !== e11 ? e11 : globalThis.fetch;
        try {
          r2 = yield U(a2, `${this.url}/`, { method: "GET", headers: i2 }, null === (t10 = this.retry) || void 0 === t10 || t10);
        } catch (e12) {
          return M(e12, 0, "");
        }
        try {
          n2 = yield r2.text();
        } catch (e12) {
          return M(e12, r2.status, r2.statusText);
        }
        if (r2.ok) try {
          return { success: true, error: null, data: JSON.parse(n2), count: null, status: r2.status, statusText: r2.statusText };
        } catch (e12) {
        }
        return { success: false, error: (function(e12, t11) {
          try {
            let t12 = JSON.parse(e12);
            if (t12 && "object" == typeof t12 && !Array.isArray(t12)) {
              var r3, n3, s3, i3;
              return new O({ message: String(null !== (r3 = t12.message) && void 0 !== r3 ? r3 : e12), details: null !== (n3 = t12.details) && void 0 !== n3 ? n3 : "", hint: null !== (s3 = t12.hint) && void 0 !== s3 ? s3 : "", code: null !== (i3 = t12.code) && void 0 !== i3 ? i3 : "" });
            }
          } catch (e13) {
          }
          return new O({ message: e12 || t11, details: "", hint: "", code: "" });
        })(n2, r2.statusText), data: null, count: null, status: r2.status, statusText: r2.statusText };
      });
    }
    rpc(e11, t10 = {}, { head: r2 = false, get: n2 = false, count: s2 } = {}) {
      var i2;
      let a2, o2;
      let l2 = new URL(`${this.url}/rpc/${e11}`), c2 = (e12) => null !== e12 && "object" == typeof e12 && (!Array.isArray(e12) || e12.some(c2)), u2 = r2 && Object.values(t10).some(c2);
      u2 ? (a2 = "POST", o2 = t10) : r2 || n2 ? (a2 = r2 ? "HEAD" : "GET", Object.entries(t10).filter(([e12, t11]) => void 0 !== t11).map(([e12, t11]) => [e12, Array.isArray(t11) ? `{${t11.join(",")}}` : `${t11}`]).forEach(([e12, t11]) => {
        l2.searchParams.append(e12, t11);
      })) : (a2 = "POST", o2 = t10);
      let h2 = new Headers(this.headers);
      return u2 ? h2.set("Prefer", s2 ? `count=${s2},return=minimal` : "return=minimal") : s2 && h2.set("Prefer", `count=${s2}`), new B({ method: a2, url: l2, headers: h2, schema: this.schemaName, body: o2, fetch: null !== (i2 = this.fetch) && void 0 !== i2 ? i2 : fetch, urlLengthLimit: this.urlLengthLimit, retry: this.retry });
    }
  };
  class H {
    constructor() {
    }
    static detectEnvironment() {
      var e10;
      if ("undefined" != typeof WebSocket) return { type: "native", wsConstructor: WebSocket };
      let t10 = globalThis;
      if ("undefined" != typeof globalThis && void 0 !== t10.WebSocket) return { type: "native", wsConstructor: t10.WebSocket };
      let n2 = void 0 !== r.g ? r.g : void 0;
      if (n2 && void 0 !== n2.WebSocket) return { type: "native", wsConstructor: n2.WebSocket };
      if ("undefined" != typeof globalThis && void 0 !== t10.WebSocketPair && void 0 === globalThis.WebSocket) return { type: "cloudflare", error: "Cloudflare Workers detected. WebSocket clients are not supported in Cloudflare Workers.", workaround: "Use Cloudflare Workers WebSocket API for server-side WebSocket handling, or deploy to a different runtime." };
      if ("undefined" != typeof globalThis && t10.EdgeRuntime || "undefined" != typeof navigator && (null === (e10 = navigator.userAgent) || void 0 === e10 ? void 0 : e10.includes("Vercel-Edge"))) return { type: "unsupported", error: "Edge runtime detected (Vercel Edge/Netlify Edge). WebSockets are not supported in edge functions.", workaround: "Use serverless functions or a different deployment target for WebSocket functionality." };
      let s2 = globalThis.process;
      if (s2) {
        let e11 = s2.versions;
        if (e11 && e11.node) return { type: "unsupported", error: "Node.js detected but native WebSocket not found.", workaround: "Ensure you are running Node.js 22+ or provide a WebSocket implementation via the transport option." };
      }
      return { type: "unsupported", error: "Unknown JavaScript runtime without WebSocket support.", workaround: "Ensure you're running in a supported environment (browser, Node.js, Deno) or provide a custom WebSocket implementation." };
    }
    static getWebSocketConstructor() {
      let e10 = this.detectEnvironment();
      if (e10.wsConstructor) return e10.wsConstructor;
      let t10 = e10.error || "WebSocket not supported in this environment.";
      throw e10.workaround && (t10 += `

Suggested solution: ${e10.workaround}`), Error(t10);
    }
    static isWebSocketSupported() {
      try {
        let e10 = this.detectEnvironment();
        return "native" === e10.type;
      } catch (e10) {
        return false;
      }
    }
  }
  let F = "1.0.0", J = "2.0.0", W = { closed: "closed", errored: "errored", joined: "joined", joining: "joining", leaving: "leaving" }, V = { close: "phx_close", error: "phx_error", join: "phx_join", reply: "phx_reply", leave: "phx_leave", access_token: "access_token" }, z = { connecting: "connecting", closing: "closing", closed: "closed" };
  class K {
    constructor(e10) {
      this.HEADER_LENGTH = 1, this.USER_BROADCAST_PUSH_META_LENGTH = 6, this.KINDS = { userBroadcastPush: 3, userBroadcast: 4 }, this.BINARY_ENCODING = 0, this.JSON_ENCODING = 1, this.BROADCAST_EVENT = "broadcast", this.allowedMetadataKeys = K.DEFAULT_METADATA_KEYS, this.allowedMetadataKeys = null != e10 ? e10 : K.DEFAULT_METADATA_KEYS;
    }
    encode(e10, t10) {
      return e10.event !== this.BROADCAST_EVENT || e10.payload instanceof ArrayBuffer || "string" != typeof e10.payload.event ? t10(JSON.stringify([e10.join_ref, e10.ref, e10.topic, e10.event, e10.payload])) : t10(this._binaryEncodeUserBroadcastPush(e10));
    }
    _binaryEncodeUserBroadcastPush(e10) {
      var t10;
      return this._isArrayBuffer(null === (t10 = e10.payload) || void 0 === t10 ? void 0 : t10.payload) ? this._encodeBinaryUserBroadcastPush(e10) : this._encodeJsonUserBroadcastPush(e10);
    }
    _encodeBinaryUserBroadcastPush(e10) {
      var t10, r2;
      let n2 = null !== (r2 = null === (t10 = e10.payload) || void 0 === t10 ? void 0 : t10.payload) && void 0 !== r2 ? r2 : new ArrayBuffer(0);
      return this._encodeUserBroadcastPush(e10, this.BINARY_ENCODING, n2);
    }
    _encodeJsonUserBroadcastPush(e10) {
      var t10, r2;
      let n2 = null !== (r2 = null === (t10 = e10.payload) || void 0 === t10 ? void 0 : t10.payload) && void 0 !== r2 ? r2 : {}, s2 = new TextEncoder().encode(JSON.stringify(n2)).buffer;
      return this._encodeUserBroadcastPush(e10, this.JSON_ENCODING, s2);
    }
    _encodeUserBroadcastPush(e10, t10, r2) {
      let n2 = new TextEncoder(), s2 = n2.encode(e10.topic), i2 = n2.encode(null !== (g2 = e10.ref) && void 0 !== g2 ? g2 : ""), a2 = n2.encode(null !== (m2 = e10.join_ref) && void 0 !== m2 ? m2 : ""), o2 = n2.encode(e10.payload.event), l2 = this.allowedMetadataKeys ? this._pick(e10.payload, this.allowedMetadataKeys) : {}, c2 = n2.encode(0 === Object.keys(l2).length ? "" : JSON.stringify(l2));
      if (a2.length > 255) throw Error(`joinRef length ${a2.length} exceeds maximum of 255`);
      if (i2.length > 255) throw Error(`ref length ${i2.length} exceeds maximum of 255`);
      if (s2.length > 255) throw Error(`topic length ${s2.length} exceeds maximum of 255`);
      if (o2.length > 255) throw Error(`userEvent length ${o2.length} exceeds maximum of 255`);
      if (c2.length > 255) throw Error(`metadata length ${c2.length} exceeds maximum of 255`);
      let u2 = this.USER_BROADCAST_PUSH_META_LENGTH + a2.length + i2.length + s2.length + o2.length + c2.length, h2 = new ArrayBuffer(this.HEADER_LENGTH + u2), d2 = new DataView(h2), f2 = new Uint8Array(h2), p2 = 0;
      d2.setUint8(p2++, this.KINDS.userBroadcastPush), d2.setUint8(p2++, a2.length), d2.setUint8(p2++, i2.length), d2.setUint8(p2++, s2.length), d2.setUint8(p2++, o2.length), d2.setUint8(p2++, c2.length), d2.setUint8(p2++, t10), f2.set(a2, p2), p2 += a2.length, f2.set(i2, p2), p2 += i2.length, f2.set(s2, p2), p2 += s2.length, f2.set(o2, p2), p2 += o2.length, f2.set(c2, p2), p2 += c2.length;
      var g2, m2, y2 = new Uint8Array(h2.byteLength + r2.byteLength);
      return y2.set(new Uint8Array(h2), 0), y2.set(new Uint8Array(r2), h2.byteLength), y2.buffer;
    }
    decode(e10, t10) {
      if (this._isArrayBuffer(e10)) return t10(this._binaryDecode(e10));
      if ("string" == typeof e10) {
        let [r2, n2, s2, i2, a2] = JSON.parse(e10);
        return t10({ join_ref: r2, ref: n2, topic: s2, event: i2, payload: a2 });
      }
      return t10({});
    }
    _binaryDecode(e10) {
      let t10 = new DataView(e10), r2 = t10.getUint8(0), n2 = new TextDecoder();
      if (r2 === this.KINDS.userBroadcast) return this._decodeUserBroadcast(e10, t10, n2);
    }
    _decodeUserBroadcast(e10, t10, r2) {
      let n2 = t10.getUint8(1), s2 = t10.getUint8(2), i2 = t10.getUint8(3), a2 = t10.getUint8(4), o2 = this.HEADER_LENGTH + 4, l2 = r2.decode(e10.slice(o2, o2 + n2));
      o2 += n2;
      let c2 = r2.decode(e10.slice(o2, o2 + s2));
      o2 += s2;
      let u2 = r2.decode(e10.slice(o2, o2 + i2));
      o2 += i2;
      let h2 = e10.slice(o2, e10.byteLength), d2 = a2 === this.JSON_ENCODING ? JSON.parse(r2.decode(h2)) : h2, f2 = { type: this.BROADCAST_EVENT, event: c2, payload: d2 };
      return i2 > 0 && (f2.meta = JSON.parse(u2)), { join_ref: null, ref: null, topic: l2, event: this.BROADCAST_EVENT, payload: f2 };
    }
    _isArrayBuffer(e10) {
      var t10;
      return e10 instanceof ArrayBuffer || (null === (t10 = null == e10 ? void 0 : e10.constructor) || void 0 === t10 ? void 0 : t10.name) === "ArrayBuffer";
    }
    _pick(e10, t10) {
      return e10 && "object" == typeof e10 ? Object.fromEntries(Object.entries(e10).filter(([e11]) => t10.includes(e11))) : {};
    }
  }
  K.DEFAULT_METADATA_KEYS = ["persist"], (w = p || (p = {})).abstime = "abstime", w.bool = "bool", w.date = "date", w.daterange = "daterange", w.float4 = "float4", w.float8 = "float8", w.int2 = "int2", w.int4 = "int4", w.int4range = "int4range", w.int8 = "int8", w.int8range = "int8range", w.json = "json", w.jsonb = "jsonb", w.money = "money", w.numeric = "numeric", w.oid = "oid", w.reltime = "reltime", w.text = "text", w.time = "time", w.timestamp = "timestamp", w.timestamptz = "timestamptz", w.timetz = "timetz", w.tsrange = "tsrange", w.tstzrange = "tstzrange";
  let G = (e10, t10, r2 = {}) => {
    var n2;
    let s2 = null !== (n2 = r2.skipTypes) && void 0 !== n2 ? n2 : [];
    return t10 ? Object.keys(t10).reduce((r3, n3) => (r3[n3] = Y(n3, e10, t10, s2), r3), {}) : {};
  }, Y = (e10, t10, r2, n2) => {
    let s2 = t10.find((t11) => t11.name === e10), i2 = null == s2 ? void 0 : s2.type, a2 = r2[e10];
    return i2 && !n2.includes(i2) ? Z(i2, a2) : X(a2);
  }, Z = (e10, t10) => {
    if ("_" === e10.charAt(0)) return er(t10, e10.slice(1, e10.length));
    switch (e10) {
      case p.bool:
        return Q(t10);
      case p.float4:
      case p.float8:
      case p.int2:
      case p.int4:
      case p.int8:
      case p.numeric:
      case p.oid:
        return ee(t10);
      case p.json:
      case p.jsonb:
        return et(t10);
      case p.timestamp:
        return en(t10);
      case p.abstime:
      case p.date:
      case p.daterange:
      case p.int4range:
      case p.int8range:
      case p.money:
      case p.reltime:
      case p.text:
      case p.time:
      case p.timestamptz:
      case p.timetz:
      case p.tsrange:
      case p.tstzrange:
      default:
        return X(t10);
    }
  }, X = (e10) => e10, Q = (e10) => {
    switch (e10) {
      case "t":
        return true;
      case "f":
        return false;
      default:
        return e10;
    }
  }, ee = (e10) => {
    if ("string" == typeof e10) {
      let t10 = parseFloat(e10);
      if (!Number.isNaN(t10)) return t10;
    }
    return e10;
  }, et = (e10) => {
    if ("string" == typeof e10) try {
      return JSON.parse(e10);
    } catch (e11) {
    }
    return e10;
  }, er = (e10, t10) => {
    if ("string" != typeof e10) return e10;
    let r2 = e10.length - 1, n2 = e10[r2];
    if ("{" === e10[0] && "}" === n2) {
      let n3;
      let s2 = e10.slice(1, r2);
      try {
        n3 = JSON.parse("[" + s2 + "]");
      } catch (e11) {
        n3 = s2 ? s2.split(",") : [];
      }
      return n3.map((e11) => Z(t10, e11));
    }
    return e10;
  }, en = (e10) => "string" == typeof e10 ? e10.replace(" ", "T") : e10, es = (e10) => {
    let t10 = new URL(e10);
    return t10.protocol = t10.protocol.replace(/^ws/i, "http"), t10.pathname = t10.pathname.replace(/\/+$/, "").replace(/\/socket\/websocket$/i, "").replace(/\/socket$/i, "").replace(/\/websocket$/i, ""), "" === t10.pathname || "/" === t10.pathname ? t10.pathname = "/api/broadcast" : t10.pathname = t10.pathname + "/api/broadcast", t10.href;
  };
  var ei = (e10) => "function" == typeof e10 ? e10 : function() {
    return e10;
  }, ea = "undefined" != typeof window ? window : null, eo = ("undefined" != typeof self ? self : null) || ea || globalThis, el = { connecting: 0, open: 1, closing: 2, closed: 3 }, ec = "closed", eu = "errored", eh = "joined", ed = "joining", ef = "leaving", ep = { close: "phx_close", error: "phx_error", join: "phx_join", reply: "phx_reply", leave: "phx_leave" }, eg = "websocket", em = "base64url.bearer.phx.", ey = class {
    constructor(e10, t10, r2, n2) {
      this.channel = e10, this.event = t10, this.payload = r2 || function() {
        return {};
      }, this.receivedResp = null, this.timeout = n2, this.timeoutTimer = null, this.recHooks = [], this.sent = false, this.ref = void 0;
    }
    resend(e10) {
      this.timeout = e10, this.reset(), this.send();
    }
    send() {
      this.hasReceived("timeout") || (this.startTimeout(), this.sent = true, this.channel.socket.push({ topic: this.channel.topic, event: this.event, payload: this.payload(), ref: this.ref, join_ref: this.channel.joinRef() }));
    }
    receive(e10, t10) {
      return this.hasReceived(e10) && t10(this.receivedResp.response), this.recHooks.push({ status: e10, callback: t10 }), this;
    }
    reset() {
      this.cancelRefEvent(), this.ref = null, this.refEvent = null, this.receivedResp = null, this.sent = false;
    }
    destroy() {
      this.cancelRefEvent(), this.cancelTimeout();
    }
    matchReceive({ status: e10, response: t10, _ref: r2 }) {
      this.recHooks.filter((t11) => t11.status === e10).forEach((e11) => e11.callback(t10));
    }
    cancelRefEvent() {
      this.refEvent && this.channel.off(this.refEvent);
    }
    cancelTimeout() {
      clearTimeout(this.timeoutTimer), this.timeoutTimer = null;
    }
    startTimeout() {
      this.timeoutTimer && this.cancelTimeout(), this.ref = this.channel.socket.makeRef(), this.refEvent = this.channel.replyEventName(this.ref), this.channel.on(this.refEvent, (e10) => {
        this.cancelRefEvent(), this.cancelTimeout(), this.receivedResp = e10, this.matchReceive(e10);
      }), this.timeoutTimer = setTimeout(() => {
        this.trigger("timeout", {});
      }, this.timeout);
    }
    hasReceived(e10) {
      return this.receivedResp && this.receivedResp.status === e10;
    }
    trigger(e10, t10) {
      this.channel.trigger(this.refEvent, { status: e10, response: t10 });
    }
  }, eb = class {
    constructor(e10, t10) {
      this.callback = e10, this.timerCalc = t10, this.timer = void 0, this.tries = 0;
    }
    reset() {
      this.tries = 0, clearTimeout(this.timer);
    }
    scheduleTimeout() {
      clearTimeout(this.timer), this.timer = setTimeout(() => {
        this.tries = this.tries + 1, this.callback();
      }, this.timerCalc(this.tries + 1));
    }
  }, ev = class {
    constructor(e10, t10, r2) {
      this.state = ec, this.topic = e10, this.params = ei(t10 || {}), this.socket = r2, this.bindings = [], this.bindingRef = 0, this.timeout = this.socket.timeout, this.joinedOnce = false, this.joinPush = new ey(this, ep.join, this.params, this.timeout), this.pushBuffer = [], this.stateChangeRefs = [], this.rejoinTimer = new eb(() => {
        this.socket.isConnected() && this.rejoin();
      }, this.socket.rejoinAfterMs), this.stateChangeRefs.push(this.socket.onError(() => this.rejoinTimer.reset())), this.stateChangeRefs.push(this.socket.onOpen(() => {
        this.rejoinTimer.reset(), this.isErrored() && this.rejoin();
      })), this.joinPush.receive("ok", () => {
        this.state = eh, this.rejoinTimer.reset(), this.pushBuffer.forEach((e11) => e11.send()), this.pushBuffer = [];
      }), this.joinPush.receive("error", (e11) => {
        this.state = eu, this.socket.hasLogger() && this.socket.log("channel", `error ${this.topic}`, e11), this.socket.isConnected() && this.rejoinTimer.scheduleTimeout();
      }), this.onClose(() => {
        this.rejoinTimer.reset(), this.socket.hasLogger() && this.socket.log("channel", `close ${this.topic}`), this.state = ec, this.socket.remove(this);
      }), this.onError((e11) => {
        this.socket.hasLogger() && this.socket.log("channel", `error ${this.topic}`, e11), this.isJoining() && this.joinPush.reset(), this.state = eu, this.socket.isConnected() && this.rejoinTimer.scheduleTimeout();
      }), this.joinPush.receive("timeout", () => {
        this.socket.hasLogger() && this.socket.log("channel", `timeout ${this.topic}`, this.joinPush.timeout), new ey(this, ep.leave, ei({}), this.timeout).send(), this.state = eu, this.joinPush.reset(), this.socket.isConnected() && this.rejoinTimer.scheduleTimeout();
      }), this.on(ep.reply, (e11, t11) => {
        this.trigger(this.replyEventName(t11), e11);
      });
    }
    join(e10 = this.timeout) {
      if (!this.joinedOnce) return this.timeout = e10, this.joinedOnce = true, this.rejoin(), this.joinPush;
      throw Error("tried to join multiple times. 'join' can only be called a single time per channel instance");
    }
    teardown() {
      this.pushBuffer.forEach((e10) => e10.destroy()), this.pushBuffer = [], this.rejoinTimer.reset(), this.joinPush.destroy(), this.state = ec, this.bindings = [];
    }
    onClose(e10) {
      this.on(ep.close, e10);
    }
    onError(e10) {
      return this.on(ep.error, (t10) => e10(t10));
    }
    on(e10, t10) {
      let r2 = this.bindingRef++;
      return this.bindings.push({ event: e10, ref: r2, callback: t10 }), r2;
    }
    off(e10, t10) {
      this.bindings = this.bindings.filter((r2) => !(r2.event === e10 && (void 0 === t10 || t10 === r2.ref)));
    }
    canPush() {
      return this.socket.isConnected() && this.isJoined();
    }
    push(e10, t10, r2 = this.timeout) {
      if (t10 = t10 || {}, !this.joinedOnce) throw Error(`tried to push '${e10}' to '${this.topic}' before joining. Use channel.join() before pushing events`);
      let n2 = new ey(this, e10, function() {
        return t10;
      }, r2);
      return this.canPush() ? n2.send() : (n2.startTimeout(), this.pushBuffer.push(n2)), n2;
    }
    leave(e10 = this.timeout) {
      this.rejoinTimer.reset(), this.joinPush.cancelTimeout(), this.state = ef;
      let t10 = () => {
        this.socket.hasLogger() && this.socket.log("channel", `leave ${this.topic}`), this.trigger(ep.close, "leave");
      }, r2 = new ey(this, ep.leave, ei({}), e10);
      return r2.receive("ok", () => t10()).receive("timeout", () => t10()), r2.send(), this.canPush() || r2.trigger("ok", {}), r2;
    }
    onMessage(e10, t10, r2) {
      return t10;
    }
    filterBindings(e10, t10, r2) {
      return true;
    }
    isMember(e10, t10, r2, n2) {
      return this.topic === e10 && (!n2 || n2 === this.joinRef() || (this.socket.hasLogger() && this.socket.log("channel", "dropping outdated message", { topic: e10, event: t10, payload: r2, joinRef: n2 }), false));
    }
    joinRef() {
      return this.joinPush.ref;
    }
    rejoin(e10 = this.timeout) {
      this.isLeaving() || (this.socket.leaveOpenTopic(this.topic), this.state = ed, this.joinPush.resend(e10));
    }
    trigger(e10, t10, r2, n2) {
      let s2 = this.onMessage(e10, t10, r2, n2);
      if (t10 && !s2) throw Error("channel onMessage callbacks must return the payload, modified or unmodified");
      let i2 = this.bindings.filter((n3) => n3.event === e10 && this.filterBindings(n3, t10, r2));
      for (let e11 = 0; e11 < i2.length; e11++) i2[e11].callback(s2, r2, n2 || this.joinRef());
    }
    replyEventName(e10) {
      return `chan_reply_${e10}`;
    }
    isClosed() {
      return this.state === ec;
    }
    isErrored() {
      return this.state === eu;
    }
    isJoined() {
      return this.state === eh;
    }
    isJoining() {
      return this.state === ed;
    }
    isLeaving() {
      return this.state === ef;
    }
  }, ew = class {
    static request(e10, t10, r2, n2, s2, i2, a2) {
      if (eo.XDomainRequest) {
        let r3 = new eo.XDomainRequest();
        return this.xdomainRequest(r3, e10, t10, n2, s2, i2, a2);
      }
      if (eo.XMLHttpRequest) {
        let o2 = new eo.XMLHttpRequest();
        return this.xhrRequest(o2, e10, t10, r2, n2, s2, i2, a2);
      }
      if (eo.fetch && eo.AbortController) return this.fetchRequest(e10, t10, r2, n2, s2, i2, a2);
      throw Error("No suitable XMLHttpRequest implementation found");
    }
    static fetchRequest(e10, t10, r2, n2, s2, i2, a2) {
      let o2 = { method: e10, headers: r2, body: n2 }, l2 = null;
      return s2 && (l2 = new AbortController(), setTimeout(() => l2.abort(), s2), o2.signal = l2.signal), eo.fetch(t10, o2).then((e11) => e11.text()).then((e11) => this.parseJSON(e11)).then((e11) => a2 && a2(e11)).catch((e11) => {
        "AbortError" === e11.name && i2 ? i2() : a2 && a2(null);
      }), l2;
    }
    static xdomainRequest(e10, t10, r2, n2, s2, i2, a2) {
      return e10.timeout = s2, e10.open(t10, r2), e10.onload = () => {
        let t11 = this.parseJSON(e10.responseText);
        a2 && a2(t11);
      }, i2 && (e10.ontimeout = i2), e10.onprogress = () => {
      }, e10.send(n2), e10;
    }
    static xhrRequest(e10, t10, r2, n2, s2, i2, a2, o2) {
      for (let [s3, a3] of (e10.open(t10, r2, true), e10.timeout = i2, Object.entries(n2))) e10.setRequestHeader(s3, a3);
      return e10.onerror = () => o2 && o2(null), e10.onreadystatechange = () => {
        4 === e10.readyState && o2 && o2(this.parseJSON(e10.responseText));
      }, a2 && (e10.ontimeout = a2), e10.send(s2), e10;
    }
    static parseJSON(e10) {
      if (!e10 || "" === e10) return null;
      try {
        return JSON.parse(e10);
      } catch (e11) {
        return console && console.log("failed to parse JSON response", e10), null;
      }
    }
    static serialize(e10, t10) {
      let r2 = [];
      for (var n2 in e10) {
        if (!Object.prototype.hasOwnProperty.call(e10, n2)) continue;
        let s2 = t10 ? `${t10}[${n2}]` : n2, i2 = e10[n2];
        "object" == typeof i2 ? r2.push(this.serialize(i2, s2)) : r2.push(encodeURIComponent(s2) + "=" + encodeURIComponent(i2));
      }
      return r2.join("&");
    }
    static appendParams(e10, t10) {
      if (0 === Object.keys(t10).length) return e10;
      let r2 = e10.match(/\?/) ? "&" : "?";
      return `${e10}${r2}${this.serialize(t10)}`;
    }
  }, ek = (e10) => {
    let t10 = "", r2 = new Uint8Array(e10), n2 = r2.byteLength;
    for (let e11 = 0; e11 < n2; e11++) t10 += String.fromCharCode(r2[e11]);
    return btoa(t10);
  }, eE = class {
    constructor(e10, t10) {
      t10 && 2 === t10.length && t10[1].startsWith(em) && (this.authToken = atob(t10[1].slice(em.length))), this.endPoint = null, this.token = null, this.skipHeartbeat = true, this.reqs = /* @__PURE__ */ new Set(), this.awaitingBatchAck = false, this.currentBatch = null, this.currentBatchTimer = null, this.batchBuffer = [], this.onopen = function() {
      }, this.onerror = function() {
      }, this.onmessage = function() {
      }, this.onclose = function() {
      }, this.pollEndpoint = this.normalizeEndpoint(e10), this.readyState = el.connecting, setTimeout(() => this.poll(), 0);
    }
    normalizeEndpoint(e10) {
      return e10.replace("ws://", "http://").replace("wss://", "https://").replace(RegExp("(.*)/" + eg), "$1/longpoll");
    }
    endpointURL() {
      return ew.appendParams(this.pollEndpoint, { token: this.token });
    }
    closeAndRetry(e10, t10, r2) {
      this.close(e10, t10, r2), this.readyState = el.connecting;
    }
    ontimeout() {
      this.onerror("timeout"), this.closeAndRetry(1005, "timeout", false);
    }
    isActive() {
      return this.readyState === el.open || this.readyState === el.connecting;
    }
    poll() {
      let e10 = { Accept: "application/json" };
      this.authToken && (e10["X-Phoenix-AuthToken"] = this.authToken), this.ajax("GET", e10, null, () => this.ontimeout(), (e11) => {
        if (e11) {
          var { status: t10, token: r2, messages: n2 } = e11;
          if (410 === t10 && null !== this.token) {
            this.onerror(410), this.closeAndRetry(3410, "session_gone", false);
            return;
          }
          this.token = r2;
        } else t10 = 0;
        switch (t10) {
          case 200:
            n2.forEach((e12) => {
              setTimeout(() => this.onmessage({ data: e12 }), 0);
            }), this.poll();
            break;
          case 204:
            this.poll();
            break;
          case 410:
            this.readyState = el.open, this.onopen({}), this.poll();
            break;
          case 403:
            this.onerror(403), this.close(1008, "forbidden", false);
            break;
          case 0:
          case 500:
            this.onerror(500), this.closeAndRetry(1011, "internal server error", 500);
            break;
          default:
            throw Error(`unhandled poll status ${t10}`);
        }
      });
    }
    send(e10) {
      "string" != typeof e10 && (e10 = ek(e10)), this.currentBatch ? this.currentBatch.push(e10) : this.awaitingBatchAck ? this.batchBuffer.push(e10) : (this.currentBatch = [e10], this.currentBatchTimer = setTimeout(() => {
        this.batchSend(this.currentBatch), this.currentBatch = null;
      }, 0));
    }
    batchSend(e10, t10 = 0) {
      this.awaitingBatchAck = true;
      let r2 = t10 + 100, n2 = e10.slice(t10, r2);
      this.ajax("POST", { "Content-Type": "application/x-ndjson" }, n2.join("\n"), () => this.onerror("timeout"), (t11) => {
        t11 && 200 === t11.status ? r2 < e10.length ? this.batchSend(e10, r2) : this.batchBuffer.length > 0 ? (this.batchSend(this.batchBuffer), this.batchBuffer = []) : this.awaitingBatchAck = false : (this.awaitingBatchAck = false, this.onerror(t11 && t11.status), this.closeAndRetry(1011, "internal server error", false));
      });
    }
    close(e10, t10, r2) {
      for (let e11 of this.reqs) e11.abort();
      this.readyState = el.closed;
      let n2 = Object.assign({ code: 1e3, reason: void 0, wasClean: true }, { code: e10, reason: t10, wasClean: r2 });
      this.batchBuffer = [], clearTimeout(this.currentBatchTimer), this.currentBatchTimer = null, "undefined" != typeof CloseEvent ? this.onclose(new CloseEvent("close", n2)) : this.onclose(n2);
    }
    ajax(e10, t10, r2, n2, s2) {
      let i2;
      i2 = ew.request(e10, this.endpointURL(), t10, r2, this.timeout, () => {
        this.reqs.delete(i2), n2();
      }, (e11) => {
        this.reqs.delete(i2), this.isActive() && s2(e11);
      }), this.reqs.add(i2);
    }
  }, eS = class e10 {
    constructor(t10, r2 = {}) {
      let n2 = r2.events || { state: "presence_state", diff: "presence_diff" };
      this.state = /* @__PURE__ */ Object.create(null), this.pendingDiffs = [], this.channel = t10, this.joinRef = null, this.caller = { onJoin: function() {
      }, onLeave: function() {
      }, onSync: function() {
      } }, this.channel.on(n2.state, (t11) => {
        let { onJoin: r3, onLeave: n3, onSync: s2 } = this.caller;
        this.joinRef = this.channel.joinRef(), this.state = e10.syncState(this.state, t11, r3, n3), this.pendingDiffs.forEach((t12) => {
          this.state = e10.syncDiff(this.state, t12, r3, n3);
        }), this.pendingDiffs = [], s2();
      }), this.channel.on(n2.diff, (t11) => {
        let { onJoin: r3, onLeave: n3, onSync: s2 } = this.caller;
        this.inPendingSyncState() ? this.pendingDiffs.push(t11) : (this.state = e10.syncDiff(this.state, t11, r3, n3), s2());
      });
    }
    onJoin(e11) {
      this.caller.onJoin = e11;
    }
    onLeave(e11) {
      this.caller.onLeave = e11;
    }
    onSync(e11) {
      this.caller.onSync = e11;
    }
    list(t10) {
      return e10.list(this.state, t10);
    }
    inPendingSyncState() {
      return !this.joinRef || this.joinRef !== this.channel.joinRef();
    }
    static syncState(e11, t10, r2, n2) {
      let s2 = this.toNullProtoObj(this.clone(e11));
      t10 = this.toNullProtoObj(t10);
      let i2 = /* @__PURE__ */ Object.create(null), a2 = /* @__PURE__ */ Object.create(null);
      return this.map(s2, (e12, r3) => {
        t10[e12] || (a2[e12] = r3);
      }), this.map(t10, (e12, t11) => {
        let r3 = s2[e12];
        if (r3) {
          let n3 = t11.metas.map((e13) => e13.phx_ref), s3 = r3.metas.map((e13) => e13.phx_ref), o2 = t11.metas.filter((e13) => 0 > s3.indexOf(e13.phx_ref)), l2 = r3.metas.filter((e13) => 0 > n3.indexOf(e13.phx_ref));
          o2.length > 0 && (i2[e12] = t11, i2[e12].metas = o2), l2.length > 0 && (a2[e12] = this.clone(r3), a2[e12].metas = l2);
        } else i2[e12] = t11;
      }), this.syncDiff(s2, { joins: i2, leaves: a2 }, r2, n2);
    }
    static syncDiff(e11, t10, r2, n2) {
      e11 = this.toNullProtoObj(e11);
      let { joins: s2, leaves: i2 } = this.clone(t10);
      return r2 || (r2 = function() {
      }), n2 || (n2 = function() {
      }), this.map(s2, (t11, n3) => {
        let s3 = e11[t11];
        if (e11[t11] = this.clone(n3), s3) {
          let r3 = e11[t11].metas.map((e12) => e12.phx_ref), n4 = s3.metas.filter((e12) => 0 > r3.indexOf(e12.phx_ref));
          e11[t11].metas.unshift(...n4);
        }
        r2(t11, s3, n3);
      }), this.map(i2, (t11, r3) => {
        let s3 = e11[t11];
        if (!s3) return;
        let i3 = r3.metas.map((e12) => e12.phx_ref);
        s3.metas = s3.metas.filter((e12) => 0 > i3.indexOf(e12.phx_ref)), n2(t11, s3, r3), 0 === s3.metas.length && delete e11[t11];
      }), e11;
    }
    static list(e11, t10) {
      return t10 || (t10 = function(e12, t11) {
        return t11;
      }), this.map(e11, (e12, r2) => t10(e12, r2));
    }
    static map(e11, t10) {
      return Object.getOwnPropertyNames(e11).map((r2) => t10(r2, e11[r2]));
    }
    static toNullProtoObj(e11) {
      if (null === Object.getPrototypeOf(e11)) return e11;
      let t10 = /* @__PURE__ */ Object.create(null);
      return Object.getOwnPropertyNames(e11).forEach((r2) => {
        t10[r2] = e11[r2];
      }), t10;
    }
    static clone(e11) {
      return JSON.parse(JSON.stringify(e11));
    }
  }, eT = { HEADER_LENGTH: 1, META_LENGTH: 4, KINDS: { push: 0, reply: 1, broadcast: 2 }, encode(e10, t10) {
    return e10.payload.constructor === ArrayBuffer ? t10(this.binaryEncode(e10)) : t10(JSON.stringify([e10.join_ref, e10.ref, e10.topic, e10.event, e10.payload]));
  }, decode(e10, t10) {
    if (e10.constructor === ArrayBuffer) return t10(this.binaryDecode(e10));
    {
      let [r2, n2, s2, i2, a2] = JSON.parse(e10);
      return t10({ join_ref: r2, ref: n2, topic: s2, event: i2, payload: a2 });
    }
  }, binaryEncode(e10) {
    let { join_ref: t10, ref: r2, event: n2, topic: s2, payload: i2 } = e10, a2 = new TextEncoder(), o2 = a2.encode(t10), l2 = a2.encode(r2), c2 = a2.encode(s2), u2 = a2.encode(n2);
    this.assertFieldSize(o2.byteLength, "join_ref"), this.assertFieldSize(l2.byteLength, "ref"), this.assertFieldSize(c2.byteLength, "topic"), this.assertFieldSize(u2.byteLength, "event");
    let h2 = this.META_LENGTH + o2.byteLength + l2.byteLength + c2.byteLength + u2.byteLength, d2 = new ArrayBuffer(this.HEADER_LENGTH + h2), f2 = new Uint8Array(d2), p2 = new DataView(d2), g2 = 0;
    p2.setUint8(g2++, this.KINDS.push), p2.setUint8(g2++, o2.byteLength), p2.setUint8(g2++, l2.byteLength), p2.setUint8(g2++, c2.byteLength), p2.setUint8(g2++, u2.byteLength), f2.set(o2, g2), g2 += o2.byteLength, f2.set(l2, g2), g2 += l2.byteLength, f2.set(c2, g2), g2 += c2.byteLength, f2.set(u2, g2), g2 += u2.byteLength;
    var m2 = new Uint8Array(d2.byteLength + i2.byteLength);
    return m2.set(f2, 0), m2.set(new Uint8Array(i2), d2.byteLength), m2.buffer;
  }, assertFieldSize(e10, t10) {
    if (e10 > 255) throw Error(`unable to convert ${t10} to binary: must be less than or equal to 255 bytes, but is ${e10} bytes`);
  }, binaryDecode(e10) {
    let t10 = new DataView(e10), r2 = t10.getUint8(0), n2 = new TextDecoder();
    switch (r2) {
      case this.KINDS.push:
        return this.decodePush(e10, t10, n2);
      case this.KINDS.reply:
        return this.decodeReply(e10, t10, n2);
      case this.KINDS.broadcast:
        return this.decodeBroadcast(e10, t10, n2);
    }
  }, decodePush(e10, t10, r2) {
    let n2 = t10.getUint8(1), s2 = t10.getUint8(2), i2 = t10.getUint8(3), a2 = this.HEADER_LENGTH + this.META_LENGTH - 1, o2 = r2.decode(e10.slice(a2, a2 + n2));
    a2 += n2;
    let l2 = r2.decode(e10.slice(a2, a2 + s2));
    a2 += s2;
    let c2 = r2.decode(e10.slice(a2, a2 + i2));
    return a2 += i2, { join_ref: o2, ref: null, topic: l2, event: c2, payload: e10.slice(a2, e10.byteLength) };
  }, decodeReply(e10, t10, r2) {
    let n2 = t10.getUint8(1), s2 = t10.getUint8(2), i2 = t10.getUint8(3), a2 = t10.getUint8(4), o2 = this.HEADER_LENGTH + this.META_LENGTH, l2 = r2.decode(e10.slice(o2, o2 + n2));
    o2 += n2;
    let c2 = r2.decode(e10.slice(o2, o2 + s2));
    o2 += s2;
    let u2 = r2.decode(e10.slice(o2, o2 + i2));
    o2 += i2;
    let h2 = r2.decode(e10.slice(o2, o2 + a2));
    o2 += a2;
    let d2 = e10.slice(o2, e10.byteLength);
    return { join_ref: l2, ref: c2, topic: u2, event: ep.reply, payload: { status: h2, response: d2 } };
  }, decodeBroadcast(e10, t10, r2) {
    let n2 = t10.getUint8(1), s2 = t10.getUint8(2), i2 = this.HEADER_LENGTH + 2, a2 = r2.decode(e10.slice(i2, i2 + n2));
    i2 += n2;
    let o2 = r2.decode(e10.slice(i2, i2 + s2));
    return i2 += s2, { join_ref: null, ref: null, topic: a2, event: o2, payload: e10.slice(i2, e10.byteLength) };
  } }, eA = class {
    constructor(e10, t10 = {}) {
      var _a, _b;
      this.stateChangeCallbacks = { open: [], close: [], error: [], message: [] }, this.channels = [], this.sendBuffer = [], this.ref = 0, this.fallbackRef = null, this.timeout = t10.timeout || 1e4, this.transport = t10.transport || eo.WebSocket || eE, this.conn = void 0, this.primaryPassedHealthCheck = false, this.longPollFallbackMs = t10.longPollFallbackMs, this.fallbackTimer = null;
      let r2 = null;
      try {
        r2 = eo && eo.sessionStorage;
      } catch (e11) {
      }
      this.sessionStore = t10.sessionStorage || r2, this.establishedConnections = 0, this.defaultEncoder = eT.encode.bind(eT), this.defaultDecoder = eT.decode.bind(eT), this.closeWasClean = true, this.disconnecting = false, this.binaryType = t10.binaryType || "arraybuffer", this.connectClock = 1, this.pageHidden = false, this.encode = void 0, this.decode = void 0, this.transport !== eE ? (this.encode = t10.encode || this.defaultEncoder, this.decode = t10.decode || this.defaultDecoder) : (this.encode = this.defaultEncoder, this.decode = this.defaultDecoder);
      let n2 = null;
      ea && ea.addEventListener && (ea.addEventListener("pagehide", (e11) => {
        this.conn && (this.disconnect(), n2 = this.connectClock);
      }), ea.addEventListener("pageshow", (e11) => {
        n2 === this.connectClock && (n2 = null, this.connect());
      }), ea.addEventListener("visibilitychange", () => {
        "hidden" === document.visibilityState ? this.pageHidden = true : (this.pageHidden = false, this.isConnected() || this.closeWasClean || this.teardown(() => this.connect()));
      })), this.heartbeatIntervalMs = t10.heartbeatIntervalMs || 3e4, this.autoSendHeartbeat = (_a = t10.autoSendHeartbeat) != null ? _a : true, this.heartbeatCallback = (_b = t10.heartbeatCallback) != null ? _b : (() => {
      }), this.rejoinAfterMs = (e11) => t10.rejoinAfterMs ? t10.rejoinAfterMs(e11) : [1e3, 2e3, 5e3][e11 - 1] || 1e4, this.reconnectAfterMs = (e11) => t10.reconnectAfterMs ? t10.reconnectAfterMs(e11) : [10, 50, 100, 150, 200, 250, 500, 1e3, 2e3][e11 - 1] || 5e3, this.logger = t10.logger || null, !this.logger && t10.debug && (this.logger = (e11, t11, r3) => {
        console.log(`${e11}: ${t11}`, r3);
      }), this.longpollerTimeout = t10.longpollerTimeout || 2e4, this.params = ei(t10.params || {}), this.endPoint = `${e10}/${eg}`, this.vsn = t10.vsn || "2.0.0", this.heartbeatTimeoutTimer = null, this.heartbeatTimer = null, this.heartbeatSentAt = null, this.pendingHeartbeatRef = null, this.reconnectTimer = new eb(() => {
        if (this.pageHidden) {
          this.log("Not reconnecting as page is hidden!"), this.teardown();
          return;
        }
        this.teardown(() => __async(this, null, function* () {
          t10.beforeReconnect && (yield t10.beforeReconnect()), this.connect();
        }));
      }, this.reconnectAfterMs), this.authToken = t10.authToken && ei(t10.authToken);
    }
    getLongPollTransport() {
      return eE;
    }
    replaceTransport(e10) {
      this.connectClock++, this.closeWasClean = true, clearTimeout(this.fallbackTimer), this.reconnectTimer.reset(), this.conn && (this.conn.close(), this.conn = null), this.transport = e10;
    }
    protocol() {
      return location.protocol.match(/^https/) ? "wss" : "ws";
    }
    endPointURL() {
      let e10 = ew.appendParams(ew.appendParams(this.endPoint, this.params()), { vsn: this.vsn });
      return "/" !== e10.charAt(0) ? e10 : "/" === e10.charAt(1) ? `${this.protocol()}:${e10}` : `${this.protocol()}://${location.host}${e10}`;
    }
    disconnect(e10, t10, r2) {
      this.connectClock++, this.disconnecting = true, this.closeWasClean = true, clearTimeout(this.fallbackTimer), this.reconnectTimer.reset(), this.teardown(() => {
        this.disconnecting = false, e10 && e10();
      }, t10, r2);
    }
    connect(e10) {
      e10 && (console && console.log("passing params to connect is deprecated. Instead pass :params to the Socket constructor"), this.params = ei(e10)), (!this.conn || this.disconnecting) && (this.longPollFallbackMs && this.transport !== eE ? this.connectWithFallback(eE, this.longPollFallbackMs) : this.transportConnect());
    }
    log(e10, t10, r2) {
      this.logger && this.logger(e10, t10, r2);
    }
    hasLogger() {
      return null !== this.logger;
    }
    onOpen(e10) {
      let t10 = this.makeRef();
      return this.stateChangeCallbacks.open.push([t10, e10]), t10;
    }
    onClose(e10) {
      let t10 = this.makeRef();
      return this.stateChangeCallbacks.close.push([t10, e10]), t10;
    }
    onError(e10) {
      let t10 = this.makeRef();
      return this.stateChangeCallbacks.error.push([t10, e10]), t10;
    }
    onMessage(e10) {
      let t10 = this.makeRef();
      return this.stateChangeCallbacks.message.push([t10, e10]), t10;
    }
    onHeartbeat(e10) {
      this.heartbeatCallback = e10;
    }
    ping(e10) {
      if (!this.isConnected()) return false;
      let t10 = this.makeRef(), r2 = Date.now();
      this.push({ topic: "phoenix", event: "heartbeat", payload: {}, ref: t10 });
      let n2 = this.onMessage((s2) => {
        s2.ref === t10 && (this.off([n2]), e10(Date.now() - r2));
      });
      return true;
    }
    transportName(e10) {
      return e10 === eE ? "LongPoll" : e10.name;
    }
    transportConnect() {
      let e10;
      this.connectClock++, this.closeWasClean = false, this.authToken && (e10 = ["phoenix", `${em}${btoa(this.authToken()).replace(/=/g, "")}`]), this.conn = new this.transport(this.endPointURL(), e10), this.conn.binaryType = this.binaryType, this.conn.timeout = this.longpollerTimeout, this.conn.onopen = () => this.onConnOpen(), this.conn.onerror = (e11) => this.onConnError(e11), this.conn.onmessage = (e11) => this.onConnMessage(e11), this.conn.onclose = (e11) => this.onConnClose(e11);
    }
    getSession(e10) {
      return this.sessionStore && this.sessionStore.getItem(e10);
    }
    storeSession(e10, t10) {
      this.sessionStore && this.sessionStore.setItem(e10, t10);
    }
    connectWithFallback(e10, t10 = 2500) {
      let r2, n2;
      clearTimeout(this.fallbackTimer);
      let s2 = false, i2 = true, a2 = this.transportName(e10), o2 = (t11) => {
        this.log("transport", `falling back to ${a2}...`, t11), this.off([r2, n2]), i2 = false, this.replaceTransport(e10), this.transportConnect();
      };
      if (this.getSession(`phx:fallback:${a2}`)) return o2("memorized");
      this.fallbackTimer = setTimeout(o2, t10), n2 = this.onError((e11) => {
        this.log("transport", "error", e11), i2 && !s2 && (clearTimeout(this.fallbackTimer), o2(e11));
      }), this.fallbackRef && this.off([this.fallbackRef]), this.fallbackRef = this.onOpen(() => {
        if (s2 = true, !i2) {
          let t11 = this.transportName(e10);
          return this.primaryPassedHealthCheck || this.storeSession(`phx:fallback:${t11}`, "true"), this.log("transport", `established ${t11} fallback`);
        }
        clearTimeout(this.fallbackTimer), this.fallbackTimer = setTimeout(o2, t10), this.ping((e11) => {
          this.log("transport", "connected to primary after", e11), this.primaryPassedHealthCheck = true, clearTimeout(this.fallbackTimer);
        });
      }), this.transportConnect();
    }
    clearHeartbeats() {
      clearTimeout(this.heartbeatTimer), clearTimeout(this.heartbeatTimeoutTimer);
    }
    onConnOpen() {
      this.hasLogger() && this.log("transport", `connected to ${this.endPointURL()}`), this.closeWasClean = false, this.disconnecting = false, this.establishedConnections++, this.flushSendBuffer(), this.reconnectTimer.reset(), this.autoSendHeartbeat && this.resetHeartbeat(), this.triggerStateCallbacks("open");
    }
    heartbeatTimeout() {
      if (this.pendingHeartbeatRef) {
        this.pendingHeartbeatRef = null, this.heartbeatSentAt = null, this.hasLogger() && this.log("transport", "heartbeat timeout. Attempting to re-establish connection");
        try {
          this.heartbeatCallback("timeout");
        } catch (e10) {
          this.log("error", "error in heartbeat callback", e10);
        }
        this.triggerChanError(Error("heartbeat timeout")), this.closeWasClean = false, this.teardown(() => this.reconnectTimer.scheduleTimeout(), 1e3, "heartbeat timeout");
      }
    }
    resetHeartbeat() {
      this.conn && this.conn.skipHeartbeat || (this.pendingHeartbeatRef = null, this.clearHeartbeats(), this.heartbeatTimer = setTimeout(() => this.sendHeartbeat(), this.heartbeatIntervalMs));
    }
    teardown(e10, t10, r2) {
      if (!this.conn) return e10 && e10();
      let n2 = this.conn;
      this.waitForBufferDone(n2, () => {
        t10 ? n2.close(t10, r2 || "") : n2.close(), this.waitForSocketClosed(n2, () => {
          this.conn === n2 && (this.conn.onopen = function() {
          }, this.conn.onerror = function() {
          }, this.conn.onmessage = function() {
          }, this.conn.onclose = function() {
          }, this.conn = null), e10 && e10();
        });
      });
    }
    waitForBufferDone(e10, t10, r2 = 1) {
      if (5 === r2 || !e10.bufferedAmount) {
        t10();
        return;
      }
      setTimeout(() => {
        this.waitForBufferDone(e10, t10, r2 + 1);
      }, 150 * r2);
    }
    waitForSocketClosed(e10, t10, r2 = 1) {
      if (5 === r2 || e10.readyState === el.closed) {
        t10();
        return;
      }
      setTimeout(() => {
        this.waitForSocketClosed(e10, t10, r2 + 1);
      }, 150 * r2);
    }
    onConnClose(e10) {
      this.conn && (this.conn.onclose = () => {
      }), this.hasLogger() && this.log("transport", "close", e10), this.triggerChanError(e10), this.clearHeartbeats(), this.closeWasClean || this.reconnectTimer.scheduleTimeout(), this.triggerStateCallbacks("close", e10);
    }
    onConnError(e10) {
      this.hasLogger() && this.log("transport", "error", e10);
      let t10 = this.transport, r2 = this.establishedConnections;
      this.triggerStateCallbacks("error", e10, t10, r2), (t10 === this.transport || r2 > 0) && this.triggerChanError(e10);
    }
    triggerChanError(e10) {
      this.channels.forEach((t10) => {
        t10.isErrored() || t10.isLeaving() || t10.isClosed() || t10.trigger(ep.error, e10);
      });
    }
    connectionState() {
      switch (this.conn && this.conn.readyState) {
        case el.connecting:
          return "connecting";
        case el.open:
          return "open";
        case el.closing:
          return "closing";
        default:
          return "closed";
      }
    }
    isConnected() {
      return "open" === this.connectionState();
    }
    remove(e10) {
      this.off(e10.stateChangeRefs), this.channels = this.channels.filter((t10) => t10 !== e10);
    }
    off(e10) {
      for (let t10 in this.stateChangeCallbacks) this.stateChangeCallbacks[t10] = this.stateChangeCallbacks[t10].filter(([t11]) => -1 === e10.indexOf(t11));
    }
    channel(e10, t10 = {}) {
      let r2 = new ev(e10, t10, this);
      return this.channels.push(r2), r2;
    }
    push(e10) {
      if (this.hasLogger()) {
        let { topic: t10, event: r2, payload: n2, ref: s2, join_ref: i2 } = e10;
        this.log("push", `${t10} ${r2} (${i2}, ${s2})`, n2);
      }
      this.isConnected() ? this.encode(e10, (e11) => this.conn.send(e11)) : this.sendBuffer.push(() => this.encode(e10, (e11) => this.conn.send(e11)));
    }
    makeRef() {
      let e10 = this.ref + 1;
      return e10 === this.ref ? this.ref = 0 : this.ref = e10, this.ref.toString();
    }
    sendHeartbeat() {
      if (!this.isConnected()) {
        try {
          this.heartbeatCallback("disconnected");
        } catch (e10) {
          this.log("error", "error in heartbeat callback", e10);
        }
        return;
      }
      if (this.pendingHeartbeatRef) {
        this.heartbeatTimeout();
        return;
      }
      this.pendingHeartbeatRef = this.makeRef(), this.heartbeatSentAt = Date.now(), this.push({ topic: "phoenix", event: "heartbeat", payload: {}, ref: this.pendingHeartbeatRef });
      try {
        this.heartbeatCallback("sent");
      } catch (e10) {
        this.log("error", "error in heartbeat callback", e10);
      }
      this.heartbeatTimeoutTimer = setTimeout(() => this.heartbeatTimeout(), this.heartbeatIntervalMs);
    }
    flushSendBuffer() {
      this.isConnected() && this.sendBuffer.length > 0 && (this.sendBuffer.forEach((e10) => e10()), this.sendBuffer = []);
    }
    onConnMessage(e10) {
      this.decode(e10.data, (e11) => {
        let { topic: t10, event: r2, payload: n2, ref: s2, join_ref: i2 } = e11;
        if (s2 && s2 === this.pendingHeartbeatRef) {
          let e12 = this.heartbeatSentAt ? Date.now() - this.heartbeatSentAt : void 0;
          this.clearHeartbeats();
          try {
            this.heartbeatCallback("ok" === n2.status ? "ok" : "error", e12);
          } catch (e13) {
            this.log("error", "error in heartbeat callback", e13);
          }
          this.pendingHeartbeatRef = null, this.heartbeatSentAt = null, this.autoSendHeartbeat && (this.heartbeatTimer = setTimeout(() => this.sendHeartbeat(), this.heartbeatIntervalMs));
        }
        this.hasLogger() && this.log("receive", `${n2.status || ""} ${t10} ${r2} ${s2 && "(" + s2 + ")" || ""}`.trim(), n2);
        for (let e12 = 0; e12 < this.channels.length; e12++) {
          let a2 = this.channels[e12];
          a2.isMember(t10, r2, n2, i2) && a2.trigger(r2, n2, s2, i2);
        }
        this.triggerStateCallbacks("message", e11);
      });
    }
    triggerStateCallbacks(e10, ...t10) {
      try {
        this.stateChangeCallbacks[e10].forEach(([r2, n2]) => {
          try {
            n2(...t10);
          } catch (t11) {
            this.log("error", `error in ${e10} callback`, t11);
          }
        });
      } catch (t11) {
        this.log("error", `error triggering ${e10} callbacks`, t11);
      }
    }
    leaveOpenTopic(e10) {
      let t10 = this.channels.find((t11) => t11.topic === e10 && (t11.isJoined() || t11.isJoining()));
      t10 && (this.hasLogger() && this.log("transport", `leaving duplicate topic "${e10}"`), t10.leave());
    }
  };
  class eO {
    constructor(e10, t10) {
      let r2 = (null == t10 ? void 0 : t10.events) && { events: t10.events };
      this.presence = new eS(e10.getChannel(), r2), this.presence.onJoin((t11, r3, n2) => {
        let s2 = eO.onJoinPayload(t11, r3, n2);
        e10.getChannel().trigger("presence", s2);
      }), this.presence.onLeave((t11, r3, n2) => {
        let s2 = eO.onLeavePayload(t11, r3, n2);
        e10.getChannel().trigger("presence", s2);
      }), this.presence.onSync(() => {
        e10.getChannel().trigger("presence", { event: "sync" });
      });
    }
    get state() {
      return eO.transformState(this.presence.state);
    }
    static transformState(e10) {
      return Object.getOwnPropertyNames(e10 = JSON.parse(JSON.stringify(e10))).reduce((t10, r2) => {
        let n2 = e10[r2];
        return t10[r2] = e_(n2), t10;
      }, {});
    }
    static onJoinPayload(e10, t10, r2) {
      return { event: "join", key: e10, currentPresences: eC(t10), newPresences: e_(r2) };
    }
    static onLeavePayload(e10, t10, r2) {
      return { event: "leave", key: e10, currentPresences: eC(t10), leftPresences: e_(r2) };
    }
  }
  function e_(e10) {
    return e10.metas.map((e11) => {
      let t10 = Object.defineProperties({}, Object.getOwnPropertyDescriptors(e11));
      return t10.presence_ref = t10.phx_ref, delete t10.phx_ref, delete t10.phx_ref_prev, t10;
    });
  }
  function eC(e10) {
    return (null == e10 ? void 0 : e10.metas) ? e_(e10) : [];
  }
  (k = g || (g = {})).SYNC = "sync", k.JOIN = "join", k.LEAVE = "leave";
  class ej {
    get state() {
      return this.presenceAdapter.state;
    }
    constructor(e10, t10) {
      this.channel = e10, this.presenceAdapter = new eO(this.channel.channelAdapter, t10);
    }
  }
  class eR {
    constructor(e10, t10, r2) {
      let n2 = { config: Object.assign({ broadcast: { ack: false, self: false }, presence: { key: "", enabled: false }, private: false }, r2.config) };
      this.channel = e10.getSocket().channel(t10, n2), this.socket = e10;
    }
    get state() {
      return this.channel.state;
    }
    set state(e10) {
      this.channel.state = e10;
    }
    get joinedOnce() {
      return this.channel.joinedOnce;
    }
    get joinPush() {
      return this.channel.joinPush;
    }
    get rejoinTimer() {
      return this.channel.rejoinTimer;
    }
    on(e10, t10) {
      return this.channel.on(e10, t10);
    }
    off(e10, t10) {
      this.channel.off(e10, t10);
    }
    subscribe(e10) {
      return this.channel.join(e10);
    }
    unsubscribe(e10) {
      return this.channel.leave(e10);
    }
    teardown() {
      this.channel.teardown();
    }
    onClose(e10) {
      this.channel.onClose(e10);
    }
    onError(e10) {
      return this.channel.onError(e10);
    }
    push(e10, t10, r2) {
      let n2;
      try {
        n2 = this.channel.push(e10, t10, r2);
      } catch (t11) {
        throw Error(`tried to push '${e10}' to '${this.channel.topic}' before joining. Use channel.subscribe() before pushing events`);
      }
      if (this.channel.pushBuffer.length > 100) {
        let e11 = this.channel.pushBuffer.shift();
        e11.cancelTimeout(), this.socket.log("channel", `discarded push due to buffer overflow: ${e11.event}`, e11.payload());
      }
      return n2;
    }
    updateJoinPayload(e10) {
      let t10 = this.channel.joinPush.payload();
      this.channel.joinPush.payload = () => Object.assign(Object.assign({}, t10), e10);
    }
    canPush() {
      return this.socket.isConnected() && this.state === W.joined;
    }
    isJoined() {
      return this.state === W.joined;
    }
    isJoining() {
      return this.state === W.joining;
    }
    isClosed() {
      return this.state === W.closed;
    }
    isLeaving() {
      return this.state === W.leaving;
    }
    updateFilterBindings(e10) {
      this.channel.filterBindings = e10;
    }
    updatePayloadTransform(e10) {
      this.channel.onMessage = e10;
    }
    getChannel() {
      return this.channel;
    }
  }
  let eP = /[,()"\\]/, e$ = (e10) => eP.test(e10) || e10 !== e10.trim(), ex = (e10) => `"${e10.replace(/\\/g, "\\\\").replace(/"/g, '\\"')}"`, eU = (e10) => {
    let t10 = null === e10 ? "null" : String(e10);
    return e$(t10) ? ex(t10) : t10;
  }, eI = (e10) => null === e10 ? "null" : String(e10), eN = (e10, t10) => {
    if ("in" === e10) {
      let e11 = Array.isArray(t10) ? t10 : [t10];
      if (0 === e11.length) throw Error("Realtime `in` filter requires at least one value.");
      let r2 = Array.from(new Set(e11)).map((e12) => eU(e12)).join(",");
      return `in.(${r2})`;
    }
    return "is" === e10 ? `is.${eI(t10)}` : `${e10}.${eU(t10)}`;
  };
  class eL {
    constructor() {
      this.filters = [];
    }
    add(e10, t10, r2, n2 = false) {
      return this.filters.push(`${e10}=${n2 ? "not." : ""}${eN(t10, r2)}`), this;
    }
    eq(e10, t10) {
      return this.add(e10, "eq", t10);
    }
    neq(e10, t10) {
      return this.add(e10, "neq", t10);
    }
    gt(e10, t10) {
      return this.add(e10, "gt", t10);
    }
    gte(e10, t10) {
      return this.add(e10, "gte", t10);
    }
    lt(e10, t10) {
      return this.add(e10, "lt", t10);
    }
    lte(e10, t10) {
      return this.add(e10, "lte", t10);
    }
    in(e10, t10) {
      return this.add(e10, "in", t10);
    }
    like(e10, t10) {
      return this.add(e10, "like", t10);
    }
    ilike(e10, t10) {
      return this.add(e10, "ilike", t10);
    }
    match(e10, t10) {
      return this.add(e10, "match", t10);
    }
    imatch(e10, t10) {
      return this.add(e10, "imatch", t10);
    }
    is(e10, t10) {
      return this.add(e10, "is", t10);
    }
    isDistinct(e10, t10) {
      return this.add(e10, "isdistinct", t10);
    }
    not(e10, t10, r2) {
      return this.add(e10, t10, r2, true);
    }
    build() {
      return this.filters.join(",");
    }
    toString() {
      return this.build();
    }
  }
  (E = m || (m = {})).ALL = "*", E.INSERT = "INSERT", E.UPDATE = "UPDATE", E.DELETE = "DELETE", (S = y || (y = {})).BROADCAST = "broadcast", S.PRESENCE = "presence", S.POSTGRES_CHANGES = "postgres_changes", S.SYSTEM = "system", (T = b || (b = {})).SUBSCRIBED = "SUBSCRIBED", T.TIMED_OUT = "TIMED_OUT", T.CLOSED = "CLOSED", T.CHANNEL_ERROR = "CHANNEL_ERROR";
  class eB {
    get state() {
      return this.channelAdapter.state;
    }
    set state(e10) {
      this.channelAdapter.state = e10;
    }
    get joinedOnce() {
      return this.channelAdapter.joinedOnce;
    }
    get timeout() {
      return this.socket.timeout;
    }
    get joinPush() {
      return this.channelAdapter.joinPush;
    }
    get rejoinTimer() {
      return this.channelAdapter.rejoinTimer;
    }
    constructor(e10, t10 = { config: {} }, r2) {
      var n2, s2;
      if (this.topic = e10, this.params = t10, this.socket = r2, this.bindings = {}, this.subTopic = e10.replace(/^realtime:/i, ""), this.params.config = Object.assign({ broadcast: { ack: false, self: false }, presence: { key: "", enabled: false }, private: false }, t10.config), this.channelAdapter = new eR(this.socket.socketAdapter, e10, this.params), this.presence = new ej(this), this._onClose(() => {
        this.socket._remove(this);
      }), this._updateFilterTransform(), this.broadcastEndpointURL = es(this.socket.socketAdapter.endPointURL()), this.private = this.params.config.private || false, !this.private && (null === (s2 = null === (n2 = this.params.config) || void 0 === n2 ? void 0 : n2.broadcast) || void 0 === s2 ? void 0 : s2.replay)) throw Error(`tried to use replay on public channel '${this.topic}'. It must be a private channel.`);
    }
    subscribe(e10, t10 = this.timeout) {
      var r2, n2, s2, i2;
      if (this.socket.isConnected() || this.socket.connect(), this.channelAdapter.isClosed()) {
        let { config: { broadcast: a2, presence: o2, private: l2, postgres_changes_options: c2 } } = this.params, u2 = null !== (n2 = null === (r2 = this.bindings.postgres_changes) || void 0 === r2 ? void 0 : r2.map((e11) => e11.filter)) && void 0 !== n2 ? n2 : [], h2 = !!this.bindings[y.PRESENCE] && this.bindings[y.PRESENCE].length > 0 || (null === (s2 = this.params.config.presence) || void 0 === s2 ? void 0 : s2.enabled) === true, d2 = {}, f2 = Object.assign({ broadcast: a2, presence: Object.assign(Object.assign({}, o2), { enabled: h2 }), postgres_changes: u2, private: l2 }, c2 ? { postgres_changes_options: c2 } : {});
        this.socket.accessTokenValue && (d2.access_token = this.socket.accessTokenValue), this._onError((t11) => {
          null == e10 || e10(b.CHANNEL_ERROR, (function(e11) {
            if (e11 instanceof Error) return e11;
            if ("string" == typeof e11) return Error(e11);
            if (e11 && "object" == typeof e11) {
              if ("number" == typeof e11.code) {
                let t12 = "string" == typeof e11.reason && e11.reason ? ` (${e11.reason})` : "";
                return Error(`socket closed: ${e11.code}${t12}`, { cause: e11 });
              }
              return Error("channel error: transport failure", { cause: e11 });
            }
            return Error("channel error: connection lost");
          })(t11));
        }), this._onClose(() => null == e10 ? void 0 : e10(b.CLOSED)), this.updateJoinPayload(Object.assign({ config: f2 }, d2)), this._updateFilterMessage();
        let p2 = (null == c2 ? void 0 : c2.wait) && u2.length > 0 ? Math.max(t10, (null !== (i2 = c2.timeout) && void 0 !== i2 ? i2 : 15e3) + 1e4) : t10;
        this.channelAdapter.subscribe(p2).receive("ok", (_0) => __async(this, [_0], function* ({ postgres_changes: t11 }) {
          if (this.socket._isManualToken() || this.socket.setAuth(), void 0 === t11) {
            null == e10 || e10(b.SUBSCRIBED);
            return;
          }
          this._updatePostgresBindings(t11, e10);
        })).receive("error", (t11) => {
          this.state = W.errored;
          let r3 = Object.values(t11).join(", ") || "error";
          null == e10 || e10(b.CHANNEL_ERROR, Error(r3, { cause: t11 }));
        }).receive("timeout", () => {
          null == e10 || e10(b.TIMED_OUT);
        });
      }
      return this;
    }
    _updatePostgresBindings(e10, t10) {
      var r2;
      let n2 = this.bindings.postgres_changes, s2 = null !== (r2 = null == n2 ? void 0 : n2.length) && void 0 !== r2 ? r2 : 0, i2 = [];
      for (let r3 = 0; r3 < s2; r3++) {
        let s3 = n2[r3], { filter: { event: a2, schema: o2, table: l2, filter: c2 } } = s3, u2 = e10 && e10[r3];
        if (u2 && u2.event === a2 && eB.isFilterValueEqual(u2.schema, o2) && eB.isFilterValueEqual(u2.table, l2) && eB.isFilterValueEqual(u2.filter, c2)) i2.push(Object.assign(Object.assign({}, s3), { id: u2.id }));
        else {
          this.unsubscribe(), this.state = W.errored, null == t10 || t10(b.CHANNEL_ERROR, Error("mismatch between server and client bindings for postgres changes"));
          return;
        }
      }
      this.bindings.postgres_changes = i2, this.state != W.errored && t10 && t10(b.SUBSCRIBED);
    }
    presenceState() {
      return this.presence.state;
    }
    track(_0) {
      return __async(this, arguments, function* (e10, t10 = {}) {
        return yield this.send({ type: "presence", event: "track", payload: e10 }, t10);
      });
    }
    untrack() {
      return __async(this, arguments, function* (e10 = {}) {
        return yield this.send({ type: "presence", event: "untrack" }, e10);
      });
    }
    on(e10, t10, r2) {
      let n2 = this.channelAdapter.isJoined() || this.channelAdapter.isJoining(), s2 = e10 === y.PRESENCE || e10 === y.POSTGRES_CHANGES;
      if (n2 && s2) throw this.socket.log("channel", `cannot add \`${e10}\` callbacks for ${this.topic} after \`subscribe()\`.`), Error(`cannot add \`${e10}\` callbacks for ${this.topic} after \`subscribe()\`.`);
      return this._on(e10, t10, r2);
    }
    httpSend(_0, _1) {
      return __async(this, arguments, function* (e10, t10, r2 = {}) {
        var n2;
        if (null == t10) return Promise.reject(Error("Payload is required for httpSend()"));
        let s2 = t10 instanceof ArrayBuffer || ArrayBuffer.isView(t10), i2 = { apikey: this.socket.apiKey ? this.socket.apiKey : "", "Content-Type": s2 ? "application/octet-stream" : "application/json" };
        this.socket.accessTokenValue && (i2.Authorization = `Bearer ${this.socket.accessTokenValue}`);
        let a2 = new URL(this.broadcastEndpointURL);
        if (a2.pathname += `/${encodeURIComponent(this.subTopic)}/events/${encodeURIComponent(e10)}`, this.private && a2.searchParams.set("private", "true"), r2.persist) {
          if (!this.private) return Promise.reject(Error("Realtime httpSend() cannot store a message on a public channel."));
          let e11 = "object" == typeof r2.persist ? r2.persist.ttl : void 0;
          void 0 === e11 ? a2.searchParams.set("persist", "true") : a2.searchParams.set("persist[ttl]", String(e11));
        }
        let o2 = { method: "POST", headers: i2, body: s2 ? t10 : JSON.stringify(t10) }, l2 = yield this._fetchWithTimeout(a2.toString(), o2, null !== (n2 = r2.timeout) && void 0 !== n2 ? n2 : this.timeout);
        if (202 === l2.status) return { success: true };
        if (404 === l2.status) return Promise.reject(Error("httpSend() requires Realtime server v2.97.0 or newer; the endpoint returned 404. Update your Supabase CLI to a recent version, or upgrade the Realtime server in your self-hosted setup. See https://github.com/supabase/supabase-js/blob/master/packages/core/realtime-js/migrations/httpsend-server-version.md"));
        let c2 = l2.statusText;
        try {
          let e11 = yield l2.json();
          c2 = e11.error || e11.message || c2;
        } catch (e11) {
        }
        return Promise.reject(Error(c2));
      });
    }
    send(_0) {
      return __async(this, arguments, function* (e10, t10 = {}) {
        var r2, n2;
        if ("broadcast" === e10.type && e10.persist && (!this.private || this.socket.vsn === F)) {
          let e11 = this.private ? "Realtime send() cannot store a message with protocol 1.0.0. Use httpSend() or connect with vsn 2.0.0." : "Realtime send() cannot store a message on a public channel.";
          return this.socket.hasLogger() ? this.socket.log("channel", e11) : console.error(e11), "error";
        }
        if (this.channelAdapter.canPush() || "broadcast" !== e10.type) return new Promise((r3) => {
          var n3, s2, i2;
          let a2 = this.channelAdapter.push(e10.type, e10, t10.timeout || this.timeout);
          "broadcast" !== e10.type || (null === (i2 = null === (s2 = null === (n3 = this.params) || void 0 === n3 ? void 0 : n3.config) || void 0 === s2 ? void 0 : s2.broadcast) || void 0 === i2 ? void 0 : i2.ack) || r3("ok"), a2.receive("ok", () => r3("ok")), a2.receive("error", (t11) => r3(e10.persist && "string" == typeof (null == t11 ? void 0 : t11.error) ? t11.error : "error")), a2.receive("timeout", () => r3("timed out"));
        });
        {
          let s2 = "Realtime send() is automatically falling back to REST API. This behavior will be deprecated in the future. Please use httpSend() explicitly for REST delivery.";
          this.socket.hasLogger() ? this.socket.log("channel", s2) : console.warn(s2);
          let { event: i2, payload: a2 } = e10;
          if (e10.persist) {
            let e11 = "Realtime send() fell back to REST and cannot store this message. The batch endpoint does not support persistence. Use httpSend() or send after the channel is connected and subscribed.";
            return this.socket.hasLogger() ? this.socket.log("channel", e11) : console.error(e11), "error";
          }
          let o2 = { apikey: this.socket.apiKey ? this.socket.apiKey : "", "Content-Type": "application/json" };
          this.socket.accessTokenValue && (o2.Authorization = `Bearer ${this.socket.accessTokenValue}`);
          let l2 = { method: "POST", headers: o2, body: JSON.stringify({ messages: [{ topic: this.subTopic, event: i2, payload: a2, private: this.private }] }) };
          try {
            let e11 = yield this._fetchWithTimeout(this.broadcastEndpointURL, l2, null !== (r2 = t10.timeout) && void 0 !== r2 ? r2 : this.timeout);
            return yield null === (n2 = e11.body) || void 0 === n2 ? void 0 : n2.cancel(), e11.ok ? "ok" : "error";
          } catch (e11) {
            if (e11 instanceof Error && "AbortError" === e11.name) return "timed out";
            return "error";
          }
        }
      });
    }
    updateJoinPayload(e10) {
      this.channelAdapter.updateJoinPayload(e10);
    }
    unsubscribe() {
      return __async(this, arguments, function* (e10 = this.timeout) {
        return new Promise((t10) => {
          this.channelAdapter.unsubscribe(e10).receive("ok", () => t10("ok")).receive("timeout", () => t10("timed out")).receive("error", () => t10("error"));
        });
      });
    }
    teardown() {
      this.channelAdapter.teardown();
    }
    _fetchWithTimeout(e10, t10, r2) {
      return __async(this, null, function* () {
        let n2 = new AbortController(), s2 = setTimeout(() => n2.abort(), r2), i2 = yield this.socket.fetch(e10, Object.assign(Object.assign({}, t10), { signal: n2.signal }));
        return clearTimeout(s2), i2;
      });
    }
    _on(e10, t10, r2) {
      var n2;
      let s2 = e10.toLocaleLowerCase(), i2 = null == t10 ? void 0 : t10.filter;
      if ((i2 instanceof eL || "object" == typeof i2 && null !== i2 && "function" == typeof i2.build) && (t10 = Object.assign(Object.assign({}, t10), { filter: i2.build() })), s2 === y.POSTGRES_CHANGES && (null === (n2 = this.bindings[s2]) || void 0 === n2 ? void 0 : n2.find((e11) => eB.isSamePostgresFilter(e11.filter, t10)))) return this.socket.log("error", `duplicate \`postgres_changes\` binding for ${this.topic} ignored`, t10), this;
      let a2 = this.channelAdapter.on(e10, r2), o2 = { type: s2, filter: t10, callback: r2, ref: a2 };
      return this.bindings[s2] ? this.bindings[s2].push(o2) : this.bindings[s2] = [o2], this._updateFilterMessage(), this;
    }
    _onClose(e10) {
      this.channelAdapter.onClose(e10);
    }
    _onError(e10) {
      this.channelAdapter.onError(e10);
    }
    _updateFilterMessage() {
      this.channelAdapter.updateFilterBindings((e10, t10, r2) => {
        var n2, s2, i2, a2, o2, l2, c2;
        let u2 = e10.event.toLocaleLowerCase();
        if (this._notThisChannelEvent(u2, r2)) return false;
        let h2 = null === (n2 = this.bindings[u2]) || void 0 === n2 ? void 0 : n2.find((t11) => t11.ref === e10.ref);
        if (!h2) return true;
        if (!["broadcast", "presence", "postgres_changes"].includes(u2)) return h2.type.toLocaleLowerCase() === u2;
        if ("id" in h2) {
          let e11 = h2.id, r3 = null === (s2 = h2.filter) || void 0 === s2 ? void 0 : s2.event;
          return e11 && (null === (i2 = t10.ids) || void 0 === i2 ? void 0 : i2.includes(e11)) && ("*" === r3 || (null == r3 ? void 0 : r3.toLocaleLowerCase()) === (null === (a2 = t10.data) || void 0 === a2 ? void 0 : a2.type.toLocaleLowerCase()));
        }
        {
          let e11 = null === (l2 = null === (o2 = null == h2 ? void 0 : h2.filter) || void 0 === o2 ? void 0 : o2.event) || void 0 === l2 ? void 0 : l2.toLocaleLowerCase();
          return "*" === e11 || e11 === (null === (c2 = null == t10 ? void 0 : t10.event) || void 0 === c2 ? void 0 : c2.toLocaleLowerCase());
        }
      });
    }
    _notThisChannelEvent(e10, t10) {
      let { close: r2, error: n2, leave: s2, join: i2 } = V;
      return t10 && [r2, n2, s2, i2].includes(e10) && t10 !== this.joinPush.ref;
    }
    _updateFilterTransform() {
      this.channelAdapter.updatePayloadTransform((e10, t10, r2) => {
        if ("object" == typeof t10 && "ids" in t10) {
          let e11 = t10.data, { schema: r3, table: n2, commit_timestamp: s2, type: i2, errors: a2 } = e11;
          return Object.assign(Object.assign({}, { schema: r3, table: n2, commit_timestamp: s2, eventType: i2, new: {}, old: {}, errors: a2 }), this._getPayloadRecords(e11));
        }
        return t10;
      });
    }
    copyBindings(e10) {
      if (this.joinedOnce) throw Error("cannot copy bindings into joined channel");
      for (let t10 in e10.bindings) for (let r2 of e10.bindings[t10]) this._on(r2.type, r2.filter, r2.callback);
    }
    static isFilterValueEqual(e10, t10) {
      return (null != e10 ? e10 : void 0) === (null != t10 ? t10 : void 0);
    }
    static isSamePostgresFilter(e10, t10) {
      var r2, n2, s2, i2;
      let a2 = null !== (n2 = null === (r2 = null == e10 ? void 0 : e10.select) || void 0 === r2 ? void 0 : r2.join()) && void 0 !== n2 ? n2 : void 0, o2 = null !== (i2 = null === (s2 = null == t10 ? void 0 : t10.select) || void 0 === s2 ? void 0 : s2.join()) && void 0 !== i2 ? i2 : void 0;
      return (null == e10 ? void 0 : e10.event) === (null == t10 ? void 0 : t10.event) && eB.isFilterValueEqual(null == e10 ? void 0 : e10.schema, null == t10 ? void 0 : t10.schema) && eB.isFilterValueEqual(null == e10 ? void 0 : e10.table, null == t10 ? void 0 : t10.table) && eB.isFilterValueEqual(null == e10 ? void 0 : e10.filter, null == t10 ? void 0 : t10.filter) && a2 === o2;
    }
    _getPayloadRecords(e10) {
      let t10 = { new: {}, old: {} };
      return ("INSERT" === e10.type || "UPDATE" === e10.type) && (t10.new = G(e10.columns, e10.record)), ("UPDATE" === e10.type || "DELETE" === e10.type) && (t10.old = G(e10.columns, e10.old_record)), t10;
    }
  }
  class eD {
    constructor(e10, t10) {
      this.socket = new eA(e10, t10);
    }
    get timeout() {
      return this.socket.timeout;
    }
    get endPoint() {
      return this.socket.endPoint;
    }
    get transport() {
      return this.socket.transport;
    }
    get heartbeatIntervalMs() {
      return this.socket.heartbeatIntervalMs;
    }
    get heartbeatCallback() {
      return this.socket.heartbeatCallback;
    }
    set heartbeatCallback(e10) {
      this.socket.heartbeatCallback = e10;
    }
    get heartbeatTimer() {
      return this.socket.heartbeatTimer;
    }
    get pendingHeartbeatRef() {
      return this.socket.pendingHeartbeatRef;
    }
    get reconnectTimer() {
      return this.socket.reconnectTimer;
    }
    get vsn() {
      return this.socket.vsn;
    }
    get encode() {
      return this.socket.encode;
    }
    get decode() {
      return this.socket.decode;
    }
    get reconnectAfterMs() {
      return this.socket.reconnectAfterMs;
    }
    get sendBuffer() {
      return this.socket.sendBuffer;
    }
    get stateChangeCallbacks() {
      return this.socket.stateChangeCallbacks;
    }
    connect() {
      this.socket.connect();
    }
    disconnect(e10, t10, r2, n2 = 1e4) {
      return new Promise((s2) => {
        setTimeout(() => s2("timeout"), n2), this.socket.disconnect(() => {
          e10(), s2("ok");
        }, t10, r2);
      });
    }
    push(e10) {
      this.socket.push(e10);
    }
    log(e10, t10, r2) {
      this.socket.log(e10, t10, r2);
    }
    hasLogger() {
      return this.socket.hasLogger();
    }
    makeRef() {
      return this.socket.makeRef();
    }
    onOpen(e10) {
      this.socket.onOpen(e10);
    }
    onClose(e10) {
      this.socket.onClose(e10);
    }
    onError(e10) {
      this.socket.onError(e10);
    }
    onMessage(e10) {
      this.socket.onMessage(e10);
    }
    isConnected() {
      return this.socket.isConnected();
    }
    isConnecting() {
      return this.socket.connectionState() == z.connecting;
    }
    isDisconnecting() {
      return this.socket.connectionState() == z.closing;
    }
    connectionState() {
      return this.socket.connectionState();
    }
    endPointURL() {
      return this.socket.endPointURL();
    }
    sendHeartbeat() {
      this.socket.sendHeartbeat();
    }
    getSocket() {
      return this.socket;
    }
  }
  let eM = { HEARTBEAT_INTERVAL: 25e3 }, eq = [1e3, 2e3, 5e3, 1e4], eH = `
  addEventListener("message", (e) => {
    if (e.data.event === "start") {
      setInterval(() => postMessage({ event: "keepAlive" }), e.data.interval);
    }
  });`;
  class eF {
    get endPoint() {
      return this.socketAdapter.endPoint;
    }
    get timeout() {
      return this.socketAdapter.timeout;
    }
    get transport() {
      return this.socketAdapter.transport;
    }
    get heartbeatCallback() {
      return this.socketAdapter.heartbeatCallback;
    }
    get heartbeatIntervalMs() {
      return this.socketAdapter.heartbeatIntervalMs;
    }
    get heartbeatTimer() {
      return this.worker ? this._workerHeartbeatTimer : this.socketAdapter.heartbeatTimer;
    }
    get pendingHeartbeatRef() {
      return this.worker ? this._pendingWorkerHeartbeatRef : this.socketAdapter.pendingHeartbeatRef;
    }
    get reconnectTimer() {
      return this.socketAdapter.reconnectTimer;
    }
    get vsn() {
      return this.socketAdapter.vsn;
    }
    get encode() {
      return this.socketAdapter.encode;
    }
    get decode() {
      return this.socketAdapter.decode;
    }
    get reconnectAfterMs() {
      return this.socketAdapter.reconnectAfterMs;
    }
    get sendBuffer() {
      return this.socketAdapter.sendBuffer;
    }
    get stateChangeCallbacks() {
      return this.socketAdapter.stateChangeCallbacks;
    }
    constructor(e10, t10) {
      var r2;
      if (this.channels = [], this.accessTokenValue = null, this.accessToken = null, this.apiKey = null, this.httpEndpoint = "", this.headers = {}, this.params = {}, this.ref = 0, this.serializer = new K(), this._manuallySetToken = false, this._authPromise = null, this._authGeneration = 0, this._workerHeartbeatTimer = void 0, this._pendingWorkerHeartbeatRef = null, this._pendingDisconnectTimer = null, this._disconnectOnEmptyChannelsAfterMs = 0, this._resolveFetch = (e11) => e11 ? (...t11) => e11(...t11) : (...e12) => fetch(...e12), !(null === (r2 = null == t10 ? void 0 : t10.params) || void 0 === r2 ? void 0 : r2.apikey)) throw Error("API key is required to connect to Realtime");
      this.apiKey = t10.params.apikey;
      let n2 = this._initializeOptions(t10);
      this.socketAdapter = new eD(e10, n2), this.httpEndpoint = es(e10), this.fetch = this._resolveFetch(null == t10 ? void 0 : t10.fetch);
    }
    connect() {
      if (!(this.isConnecting() || this.isDisconnecting() || this.isConnected())) {
        this.accessToken && !this._authPromise && this._setAuthSafely("connect"), this._setupConnectionHandlers();
        try {
          this.socketAdapter.connect();
        } catch (t10) {
          let e10 = t10.message;
          throw Error(`WebSocket not available: ${e10}`);
        }
        this._handleNodeJsRaceCondition();
      }
    }
    endpointURL() {
      return this.socketAdapter.endPointURL();
    }
    disconnect(e10, t10) {
      return __async(this, null, function* () {
        return (this._cancelPendingDisconnect(), this.isDisconnecting()) ? "ok" : yield this.socketAdapter.disconnect(() => {
          clearInterval(this._workerHeartbeatTimer), this._terminateWorker();
        }, e10, t10);
      });
    }
    getChannels() {
      return this.channels;
    }
    removeChannel(e10) {
      return __async(this, null, function* () {
        let t10 = yield e10.unsubscribe();
        return "ok" === t10 && e10.teardown(), t10;
      });
    }
    removeAllChannels() {
      return __async(this, null, function* () {
        let e10 = this.channels.map((e11) => __async(this, null, function* () {
          let t11 = yield e11.unsubscribe();
          return e11.teardown(), t11;
        })), t10 = yield Promise.all(e10);
        return yield this.disconnect(), t10;
      });
    }
    log(e10, t10, r2) {
      this.socketAdapter.log(e10, t10, r2);
    }
    hasLogger() {
      return this.socketAdapter.hasLogger();
    }
    connectionState() {
      return this.socketAdapter.connectionState() || z.closed;
    }
    isConnected() {
      return this.socketAdapter.isConnected();
    }
    isConnecting() {
      return this.socketAdapter.isConnecting();
    }
    isDisconnecting() {
      return this.socketAdapter.isDisconnecting();
    }
    channel(e10, t10 = { config: {} }) {
      let r2 = `realtime:${e10}`, n2 = this.getChannels().find((e11) => e11.topic === r2);
      if (n2) return n2;
      {
        let r3 = new eB(`realtime:${e10}`, t10, this);
        return this._cancelPendingDisconnect(), this.channels.push(r3), r3;
      }
    }
    push(e10) {
      this.socketAdapter.push(e10);
    }
    setAuth(e10 = null) {
      return __async(this, null, function* () {
        let t10 = ++this._authGeneration, r2 = this._performAuth(e10, t10);
        t10 === this._authGeneration && (this._authPromise = r2);
        try {
          yield r2;
        } finally {
          this._authPromise === r2 && (this._authPromise = null);
        }
      });
    }
    _isManualToken() {
      return this._manuallySetToken;
    }
    sendHeartbeat() {
      return __async(this, null, function* () {
        this.socketAdapter.sendHeartbeat();
      });
    }
    onHeartbeat(e10) {
      this.socketAdapter.heartbeatCallback = this._wrapHeartbeatCallback(e10);
    }
    _makeRef() {
      return this.socketAdapter.makeRef();
    }
    _remove(e10) {
      this.channels = this.channels.filter((t10) => t10.topic !== e10.topic), 0 === this.channels.length && (this.log("transport", "no channels remaining, scheduling disconnect"), this._schedulePendingDisconnect());
    }
    _schedulePendingDisconnect() {
      if (this._cancelPendingDisconnect(), 0 === this._disconnectOnEmptyChannelsAfterMs) {
        this.log("transport", "disconnecting immediately - no channels"), this.disconnect();
        return;
      }
      this._pendingDisconnectTimer = setTimeout(() => {
        this._pendingDisconnectTimer = null, 0 === this.channels.length && (this.log("transport", "deferred disconnect fired - no channels, disconnecting"), this.disconnect());
      }, this._disconnectOnEmptyChannelsAfterMs), this.log("transport", `deferred disconnect scheduled in ${this._disconnectOnEmptyChannelsAfterMs}ms`);
    }
    _cancelPendingDisconnect() {
      null !== this._pendingDisconnectTimer && (this.log("transport", "pending disconnect cancelled - channel activity detected"), clearTimeout(this._pendingDisconnectTimer), this._pendingDisconnectTimer = null);
    }
    _performAuth(e10, t10) {
      return __async(this, null, function* () {
        let r2;
        let n2 = false;
        if (e10) r2 = e10, n2 = true;
        else if (this.accessToken) try {
          r2 = yield this.accessToken();
        } catch (e11) {
          this.log("error", "Error fetching access token from callback", e11), r2 = this.accessTokenValue;
        }
        else r2 = this.accessTokenValue;
        t10 === this._authGeneration && (this.accessToken ? this._manuallySetToken = false : n2 && (this._manuallySetToken = true), this.accessTokenValue != r2 && (this.accessTokenValue = r2, this.channels.forEach((e11) => {
          let t11 = { access_token: r2, version: "realtime-js/2.119.2" };
          e11.updateJoinPayload(t11), e11.joinedOnce && e11.channelAdapter.isJoined() && e11.channelAdapter.push(V.access_token, { access_token: r2 });
        })));
      });
    }
    _waitForAuthIfNeeded() {
      return __async(this, null, function* () {
        this._authPromise && (yield this._authPromise);
      });
    }
    _setAuthSafely(e10 = "general") {
      this._isManualToken() || this.setAuth().catch((t10) => {
        this.log("error", `Error setting auth in ${e10}`, t10);
      });
    }
    _setupConnectionHandlers() {
      this.socketAdapter.onOpen(() => {
        (this._authPromise || (this.accessToken && !this.accessTokenValue ? this.setAuth() : Promise.resolve())).catch((e10) => {
          this.log("error", "error waiting for auth on connect", e10);
        }), this.worker && !this.workerRef && this._startWorkerHeartbeat();
      }), this.socketAdapter.onClose(() => {
        this.worker && this.workerRef && this._terminateWorker();
      }), this.socketAdapter.onMessage((e10) => {
        e10.ref && e10.ref === this._pendingWorkerHeartbeatRef && (this._pendingWorkerHeartbeatRef = null);
      });
    }
    _handleNodeJsRaceCondition() {
      this.socketAdapter.isConnected() && this.socketAdapter.getSocket().onConnOpen();
    }
    _wrapHeartbeatCallback(e10) {
      return (t10, r2) => {
        "disconnected" !== t10 && ("sent" == t10 && this._setAuthSafely(), e10 && e10(t10, r2));
      };
    }
    _startWorkerHeartbeat() {
      this.workerUrl ? this.log("worker", `starting worker for from ${this.workerUrl}`) : this.log("worker", "starting default worker");
      let e10 = this._workerObjectUrl(this.workerUrl);
      this.workerRef = new Worker(e10), this.workerRef.onerror = (e11) => {
        this.log("worker", "worker error", e11.message), this._terminateWorker(), this.disconnect();
      }, this.workerRef.onmessage = (e11) => {
        "keepAlive" === e11.data.event && this.sendHeartbeat();
      }, this.workerRef.postMessage({ event: "start", interval: this.heartbeatIntervalMs });
    }
    _terminateWorker() {
      this.workerRef && (this.log("worker", "terminating worker"), this.workerRef.terminate(), this.workerRef = void 0);
    }
    _workerObjectUrl(e10) {
      let t10;
      if (e10) t10 = e10;
      else {
        let e11 = new Blob([eH], { type: "application/javascript" });
        t10 = URL.createObjectURL(e11);
      }
      return t10;
    }
    _initializeOptions(e10) {
      var t10, r2, n2, s2, i2, a2, o2, l2, c2, u2, h2, d2;
      let f2, p2;
      this.worker = null !== (t10 = null == e10 ? void 0 : e10.worker) && void 0 !== t10 && t10, this.accessToken = null !== (r2 = null == e10 ? void 0 : e10.accessToken) && void 0 !== r2 ? r2 : null;
      let g2 = {};
      g2.timeout = null !== (n2 = null == e10 ? void 0 : e10.timeout) && void 0 !== n2 ? n2 : 1e4, g2.heartbeatIntervalMs = null !== (s2 = null == e10 ? void 0 : e10.heartbeatIntervalMs) && void 0 !== s2 ? s2 : eM.HEARTBEAT_INTERVAL, this._disconnectOnEmptyChannelsAfterMs = null !== (i2 = null == e10 ? void 0 : e10.disconnectOnEmptyChannelsAfterMs) && void 0 !== i2 ? i2 : 2 * (null !== (a2 = null == e10 ? void 0 : e10.heartbeatIntervalMs) && void 0 !== a2 ? a2 : eM.HEARTBEAT_INTERVAL), g2.transport = null !== (o2 = null == e10 ? void 0 : e10.transport) && void 0 !== o2 ? o2 : H.getWebSocketConstructor(), g2.params = null == e10 ? void 0 : e10.params, g2.logger = null == e10 ? void 0 : e10.logger, g2.heartbeatCallback = this._wrapHeartbeatCallback(null == e10 ? void 0 : e10.heartbeatCallback), g2.sessionStorage = null !== (l2 = null == e10 ? void 0 : e10.sessionStorage) && void 0 !== l2 ? l2 : (function() {
        try {
          if ("undefined" != typeof globalThis && globalThis.sessionStorage) return globalThis.sessionStorage;
        } catch (e11) {
        }
        return /* @__PURE__ */ (function() {
          let e11 = /* @__PURE__ */ new Map();
          return { get length() {
            return e11.size;
          }, clear() {
            e11.clear();
          }, getItem: (t11) => e11.has(t11) ? e11.get(t11) : null, key(t11) {
            var r3;
            return null !== (r3 = Array.from(e11.keys())[t11]) && void 0 !== r3 ? r3 : null;
          }, removeItem(t11) {
            e11.delete(t11);
          }, setItem(t11, r3) {
            e11.set(t11, String(r3));
          } };
        })();
      })(), g2.reconnectAfterMs = null !== (c2 = null == e10 ? void 0 : e10.reconnectAfterMs) && void 0 !== c2 ? c2 : (e11) => eq[e11 - 1] || 1e4;
      let m2 = null !== (u2 = null == e10 ? void 0 : e10.vsn) && void 0 !== u2 ? u2 : J;
      switch (m2) {
        case F:
          f2 = (e11, t11) => t11(JSON.stringify(e11)), p2 = (e11, t11) => t11(JSON.parse(e11));
          break;
        case J:
          f2 = this.serializer.encode.bind(this.serializer), p2 = this.serializer.decode.bind(this.serializer);
          break;
        default:
          throw Error(`Unsupported serializer version: ${m2}`);
      }
      if (g2.vsn = m2, g2.encode = null !== (h2 = null == e10 ? void 0 : e10.encode) && void 0 !== h2 ? h2 : f2, g2.decode = null !== (d2 = null == e10 ? void 0 : e10.decode) && void 0 !== d2 ? d2 : p2, g2.beforeReconnect = this._reconnectAuth.bind(this), ((null == e10 ? void 0 : e10.logLevel) || (null == e10 ? void 0 : e10.log_level)) && (this.logLevel = e10.logLevel || e10.log_level, g2.params = Object.assign(Object.assign({}, g2.params), { log_level: this.logLevel })), this.worker) {
        if ("undefined" != typeof window && !window.Worker) throw Error("Web Worker is not supported");
        this.workerUrl = null == e10 ? void 0 : e10.workerUrl, g2.autoSendHeartbeat = !this.worker;
      }
      return g2;
    }
    _reconnectAuth() {
      return __async(this, null, function* () {
        yield this._waitForAuthIfNeeded(), this.isConnected() || this.connect();
      });
    }
  }
  var eJ = class extends Error {
    constructor(e10, t10) {
      var _a;
      super(e10), this.name = "IcebergError", this.status = t10.status, this.icebergType = t10.icebergType, this.icebergCode = t10.icebergCode, this.details = t10.details, this.isCommitStateUnknown = "CommitStateUnknownException" === t10.icebergType || [500, 502, 504].includes(t10.status) && ((_a = t10.icebergType) == null ? void 0 : _a.includes("CommitState")) === true;
    }
    isNotFound() {
      return 404 === this.status;
    }
    isConflict() {
      return 409 === this.status;
    }
    isAuthenticationTimeout() {
      return 419 === this.status;
    }
  };
  function eW(e10) {
    return __async(this, null, function* () {
      return e10 && "none" !== e10.type ? "bearer" === e10.type ? { Authorization: `Bearer ${e10.token}` } : "header" === e10.type ? { [e10.name]: e10.value } : "custom" === e10.type ? yield e10.getHeaders() : {} : {};
    });
  }
  function eV(e10) {
    return e10.join("");
  }
  var ez = class {
    constructor(e10, t10 = "") {
      this.client = e10, this.prefix = t10;
    }
    listNamespaces(e10) {
      return __async(this, null, function* () {
        let t10 = e10 ? { parent: eV(e10.namespace) } : void 0;
        return (yield this.client.request({ method: "GET", path: `${this.prefix}/namespaces`, query: t10 })).data.namespaces.map((e11) => ({ namespace: e11 }));
      });
    }
    createNamespace(e10, t10) {
      return __async(this, null, function* () {
        let r2 = { namespace: e10.namespace, properties: t10 == null ? void 0 : t10.properties };
        return (yield this.client.request({ method: "POST", path: `${this.prefix}/namespaces`, body: r2 })).data;
      });
    }
    dropNamespace(e10) {
      return __async(this, null, function* () {
        yield this.client.request({ method: "DELETE", path: `${this.prefix}/namespaces/${eV(e10.namespace)}` });
      });
    }
    loadNamespaceMetadata(e10) {
      return __async(this, null, function* () {
        return { properties: (yield this.client.request({ method: "GET", path: `${this.prefix}/namespaces/${eV(e10.namespace)}` })).data.properties };
      });
    }
    namespaceExists(e10) {
      return __async(this, null, function* () {
        try {
          return yield this.client.request({ method: "HEAD", path: `${this.prefix}/namespaces/${eV(e10.namespace)}` }), true;
        } catch (e11) {
          if (e11 instanceof eJ && 404 === e11.status) return false;
          throw e11;
        }
      });
    }
    createNamespaceIfNotExists(e10, t10) {
      return __async(this, null, function* () {
        try {
          return yield this.createNamespace(e10, t10);
        } catch (e11) {
          if (e11 instanceof eJ && 409 === e11.status) return;
          throw e11;
        }
      });
    }
  };
  function eK(e10) {
    return e10.join("");
  }
  var eG = class {
    constructor(e10, t10 = "", r2) {
      this.client = e10, this.prefix = t10, this.accessDelegation = r2;
    }
    listTables(e10) {
      return __async(this, null, function* () {
        return (yield this.client.request({ method: "GET", path: `${this.prefix}/namespaces/${eK(e10.namespace)}/tables` })).data.identifiers;
      });
    }
    createTable(e10, t10) {
      return __async(this, null, function* () {
        let r2 = {};
        return this.accessDelegation && (r2["X-Iceberg-Access-Delegation"] = this.accessDelegation), (yield this.client.request({ method: "POST", path: `${this.prefix}/namespaces/${eK(e10.namespace)}/tables`, body: t10, headers: r2 })).data.metadata;
      });
    }
    updateTable(e10, t10) {
      return __async(this, null, function* () {
        let r2 = yield this.client.request({ method: "POST", path: `${this.prefix}/namespaces/${eK(e10.namespace)}/tables/${e10.name}`, body: t10 });
        return { "metadata-location": r2.data["metadata-location"], metadata: r2.data.metadata };
      });
    }
    dropTable(e10, t10) {
      return __async(this, null, function* () {
        var _a;
        yield this.client.request({ method: "DELETE", path: `${this.prefix}/namespaces/${eK(e10.namespace)}/tables/${e10.name}`, query: { purgeRequested: String((_a = t10 == null ? void 0 : t10.purge) != null ? _a : false) } });
      });
    }
    loadTable(e10) {
      return __async(this, null, function* () {
        let t10 = {};
        return this.accessDelegation && (t10["X-Iceberg-Access-Delegation"] = this.accessDelegation), (yield this.client.request({ method: "GET", path: `${this.prefix}/namespaces/${eK(e10.namespace)}/tables/${e10.name}`, headers: t10 })).data.metadata;
      });
    }
    tableExists(e10) {
      return __async(this, null, function* () {
        let t10 = {};
        this.accessDelegation && (t10["X-Iceberg-Access-Delegation"] = this.accessDelegation);
        try {
          return yield this.client.request({ method: "HEAD", path: `${this.prefix}/namespaces/${eK(e10.namespace)}/tables/${e10.name}`, headers: t10 }), true;
        } catch (e11) {
          if (e11 instanceof eJ && 404 === e11.status) return false;
          throw e11;
        }
      });
    }
    createTableIfNotExists(e10, t10) {
      return __async(this, null, function* () {
        try {
          return yield this.createTable(e10, t10);
        } catch (r2) {
          if (r2 instanceof eJ && 409 === r2.status) return yield this.loadTable({ namespace: e10.namespace, name: t10.name });
          throw r2;
        }
      });
    }
  }, eY = class {
    constructor(e10) {
      var _a;
      let t10 = "v1";
      e10.catalogName && (t10 += `/${e10.catalogName}`);
      let r2 = e10.baseUrl.endsWith("/") ? e10.baseUrl : `${e10.baseUrl}/`;
      this.client = (function(e11) {
        var _a2;
        let t11 = (_a2 = e11.fetchImpl) != null ? _a2 : globalThis.fetch;
        return { request(_0) {
          return __async(this, arguments, function* ({ method: r3, path: n2, query: s2, body: i2, headers: a2 }) {
            var _a3;
            let o2 = (function(e12, t12, r4) {
              let n3 = new URL(t12, e12);
              if (r4) for (let [e13, t13] of Object.entries(r4)) void 0 !== t13 && n3.searchParams.set(e13, t13);
              return n3.toString();
            })(e11.baseUrl, n2, s2), l2 = yield eW(e11.auth), c2 = yield t11(o2, { method: r3, headers: __spreadValues(__spreadValues(__spreadValues({}, i2 ? { "Content-Type": "application/json" } : {}), l2), a2), body: i2 ? JSON.stringify(i2) : void 0 }), u2 = yield c2.text(), h2 = (c2.headers.get("content-type") || "").includes("application/json"), d2 = h2 && u2 ? JSON.parse(u2) : u2;
            if (!c2.ok) {
              let e12 = h2 ? d2 : void 0, t12 = e12 == null ? void 0 : e12.error;
              throw new eJ((_a3 = t12 == null ? void 0 : t12.message) != null ? _a3 : `Request failed with status ${c2.status}`, { status: c2.status, icebergType: t12 == null ? void 0 : t12.type, icebergCode: t12 == null ? void 0 : t12.code, details: e12 });
            }
            return { status: c2.status, headers: c2.headers, data: d2 };
          });
        } };
      })({ baseUrl: r2, auth: e10.auth, fetchImpl: e10.fetch }), this.accessDelegation = (_a = e10.accessDelegation) == null ? void 0 : _a.join(","), this.namespaceOps = new ez(this.client, t10), this.tableOps = new eG(this.client, t10, this.accessDelegation);
    }
    listNamespaces(e10) {
      return __async(this, null, function* () {
        return this.namespaceOps.listNamespaces(e10);
      });
    }
    createNamespace(e10, t10) {
      return __async(this, null, function* () {
        return this.namespaceOps.createNamespace(e10, t10);
      });
    }
    dropNamespace(e10) {
      return __async(this, null, function* () {
        yield this.namespaceOps.dropNamespace(e10);
      });
    }
    loadNamespaceMetadata(e10) {
      return __async(this, null, function* () {
        return this.namespaceOps.loadNamespaceMetadata(e10);
      });
    }
    listTables(e10) {
      return __async(this, null, function* () {
        return this.tableOps.listTables(e10);
      });
    }
    createTable(e10, t10) {
      return __async(this, null, function* () {
        return this.tableOps.createTable(e10, t10);
      });
    }
    updateTable(e10, t10) {
      return __async(this, null, function* () {
        return this.tableOps.updateTable(e10, t10);
      });
    }
    dropTable(e10, t10) {
      return __async(this, null, function* () {
        yield this.tableOps.dropTable(e10, t10);
      });
    }
    loadTable(e10) {
      return __async(this, null, function* () {
        return this.tableOps.loadTable(e10);
      });
    }
    namespaceExists(e10) {
      return __async(this, null, function* () {
        return this.namespaceOps.namespaceExists(e10);
      });
    }
    tableExists(e10) {
      return __async(this, null, function* () {
        return this.tableOps.tableExists(e10);
      });
    }
    createNamespaceIfNotExists(e10, t10) {
      return __async(this, null, function* () {
        return this.namespaceOps.createNamespaceIfNotExists(e10, t10);
      });
    }
    createTableIfNotExists(e10, t10) {
      return __async(this, null, function* () {
        return this.tableOps.createTableIfNotExists(e10, t10);
      });
    }
  }, eZ = r(2957).lW;
  function eX(e10) {
    return (eX = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e11) {
      return typeof e11;
    } : function(e11) {
      return e11 && "function" == typeof Symbol && e11.constructor === Symbol && e11 !== Symbol.prototype ? "symbol" : typeof e11;
    })(e10);
  }
  function eQ(e10, t10) {
    var r2 = Object.keys(e10);
    if (Object.getOwnPropertySymbols) {
      var n2 = Object.getOwnPropertySymbols(e10);
      t10 && (n2 = n2.filter(function(t11) {
        return Object.getOwnPropertyDescriptor(e10, t11).enumerable;
      })), r2.push.apply(r2, n2);
    }
    return r2;
  }
  function e0(e10) {
    for (var t10 = 1; t10 < arguments.length; t10++) {
      var r2 = null != arguments[t10] ? arguments[t10] : {};
      t10 % 2 ? eQ(Object(r2), true).forEach(function(t11) {
        !(function(e11, t12, r3) {
          var n2;
          (n2 = (function(e12, t13) {
            if ("object" != eX(e12) || !e12) return e12;
            var r4 = e12[Symbol.toPrimitive];
            if (void 0 !== r4) {
              var n3 = r4.call(e12, t13 || "default");
              if ("object" != eX(n3)) return n3;
              throw TypeError("@@toPrimitive must return a primitive value.");
            }
            return ("string" === t13 ? String : Number)(e12);
          })(t12, "string"), (t12 = "symbol" == eX(n2) ? n2 : n2 + "") in e11) ? Object.defineProperty(e11, t12, { value: r3, enumerable: true, configurable: true, writable: true }) : e11[t12] = r3;
        })(e10, t11, r2[t11]);
      }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e10, Object.getOwnPropertyDescriptors(r2)) : eQ(Object(r2)).forEach(function(t11) {
        Object.defineProperty(e10, t11, Object.getOwnPropertyDescriptor(r2, t11));
      });
    }
    return e10;
  }
  var e1 = class extends Error {
    constructor(e10, t10 = "storage", r2, n2) {
      super(e10), this.__isStorageError = true, this.namespace = t10, this.name = "vectors" === t10 ? "StorageVectorsError" : "StorageError", this.status = r2, this.statusCode = n2;
    }
    toJSON() {
      return { name: this.name, message: this.message, status: this.status, statusCode: this.statusCode };
    }
  };
  function e2(e10) {
    return "object" == typeof e10 && null !== e10 && "__isStorageError" in e10;
  }
  var e5 = class extends e1 {
    constructor(e10, t10, r2, n2 = "storage", s2) {
      super(e10, n2, t10, r2), this.name = "vectors" === n2 ? "StorageVectorsApiError" : "StorageApiError", this.status = t10, this.statusCode = r2, this.code = s2;
    }
    toJSON() {
      return e0(e0({}, super.toJSON()), {}, { code: this.code });
    }
  }, e6 = class extends e1 {
    constructor(e10, t10, r2 = "storage") {
      super(e10, r2), this.name = "vectors" === r2 ? "StorageVectorsUnknownError" : "StorageUnknownError", this.originalError = t10;
    }
  };
  function e8(e10, t10, r2) {
    let n2 = e0({}, e10), s2 = t10.toLowerCase();
    for (let e11 of Object.keys(n2)) e11.toLowerCase() === s2 && delete n2[e11];
    return n2[s2] = r2, n2;
  }
  let e4 = (e10) => e10 ? (...t10) => e10(...t10) : (...e11) => fetch(...e11), e3 = (e10) => {
    if ("object" != typeof e10 || null === e10) return false;
    let t10 = Object.getPrototypeOf(e10);
    return (null === t10 || t10 === Object.prototype || null === Object.getPrototypeOf(t10)) && !(Symbol.toStringTag in e10) && !(Symbol.iterator in e10);
  }, e9 = (e10) => {
    if (Array.isArray(e10)) return e10.map((e11) => e9(e11));
    if ("function" == typeof e10 || e10 !== Object(e10)) return e10;
    let t10 = {};
    return Object.entries(e10).forEach(([e11, r2]) => {
      t10[e11.replace(/([-_][a-z])/gi, (e12) => e12.toUpperCase().replace(/[-_]/g, ""))] = e9(r2);
    }), t10;
  }, e7 = (e10) => !(!e10 || "string" != typeof e10 || 0 === e10.length || e10.length > 100 || e10.trim() !== e10 || e10.includes("/") || e10.includes("\\")) && /^[\w!.\*'() &$@=;:+,?-]+$/.test(e10), te = (e10) => e10.split("/").map(encodeURIComponent).join("/"), tt = (e10) => {
    if ("object" == typeof e10 && null !== e10) {
      if ("string" == typeof e10.msg) return e10.msg;
      if ("string" == typeof e10.message) return e10.message;
      if ("string" == typeof e10.error_description) return e10.error_description;
      if ("string" == typeof e10.error) return e10.error;
      if ("object" == typeof e10.error && null !== e10.error) {
        let t10 = e10.error;
        if ("string" == typeof t10.message) return t10.message;
      }
    }
    return JSON.stringify(e10);
  }, tr = (e10, t10, r2, n2) => __async(null, null, function* () {
    if (null !== e10 && "object" == typeof e10 && "json" in e10 && "function" == typeof e10.json) {
      let r3 = parseInt(String(e10.status), 10);
      Number.isFinite(r3) || (r3 = 500), e10.json().then((e11) => {
        let s2 = (null == e11 ? void 0 : e11.statusCode) || (null == e11 ? void 0 : e11.code) || r3 + "";
        t10(new e5(tt(e11), r3, s2, n2, null == e11 ? void 0 : e11.code));
      }).catch(() => {
        let s2 = r3 + "";
        t10(new e5(e10.statusText || `HTTP ${r3} error`, r3, s2, n2));
      });
    } else t10(new e6(tt(e10), e10, n2));
  }), tn = (e10, t10, r2, n2) => {
    let s2 = { method: e10, headers: (null == t10 ? void 0 : t10.headers) || {} };
    if ("GET" === e10 || "HEAD" === e10 || !n2) return e0(e0({}, s2), r2);
    if (e3(n2)) {
      var i2;
      let e11;
      let r3 = (null == t10 ? void 0 : t10.headers) || {};
      for (let [t11, n3] of Object.entries(r3)) "content-type" === t11.toLowerCase() && (e11 = n3);
      s2.headers = e8(r3, "Content-Type", null !== (i2 = e11) && void 0 !== i2 ? i2 : "application/json"), s2.body = JSON.stringify(n2);
    } else s2.body = n2;
    return (null == t10 ? void 0 : t10.duplex) && (s2.duplex = t10.duplex), e0(e0({}, s2), r2);
  };
  function ts(e10, t10, r2, n2, s2, i2, a2) {
    return __async(this, null, function* () {
      return new Promise((o2, l2) => {
        e10(r2, tn(t10, n2, s2, i2)).then((e11) => {
          if (!e11.ok) throw e11;
          if (null == n2 ? void 0 : n2.noResolveJson) return e11;
          if ("vectors" === a2) {
            let t11 = e11.headers.get("content-type");
            if ("0" === e11.headers.get("content-length") || 204 === e11.status || !t11 || !t11.includes("application/json")) return {};
          }
          return e11.json();
        }).then((e11) => o2(e11)).catch((e11) => tr(e11, l2, n2, a2));
      });
    });
  }
  function ti(e10 = "storage") {
    return { get: (t10, r2, n2, s2) => __async(null, null, function* () {
      return ts(t10, "GET", r2, n2, s2, void 0, e10);
    }), post: (t10, r2, n2, s2, i2) => __async(null, null, function* () {
      return ts(t10, "POST", r2, s2, i2, n2, e10);
    }), put: (t10, r2, n2, s2, i2) => __async(null, null, function* () {
      return ts(t10, "PUT", r2, s2, i2, n2, e10);
    }), head: (t10, r2, n2, s2) => __async(null, null, function* () {
      return ts(t10, "HEAD", r2, e0(e0({}, n2), {}, { noResolveJson: true }), s2, void 0, e10);
    }), remove: (t10, r2, n2, s2, i2) => __async(null, null, function* () {
      return ts(t10, "DELETE", r2, s2, i2, n2, e10);
    }) };
  }
  let { get: ta, post: to, put: tl, head: tc, remove: tu } = ti("storage"), th = ti("vectors");
  var td = class {
    constructor(e10, t10 = {}, r2, n2 = "storage") {
      this.shouldThrowOnError = false, this.url = e10, this.headers = (function(e11) {
        let t11 = {};
        for (let [r3, n3] of Object.entries(e11)) t11[r3.toLowerCase()] = n3;
        return t11;
      })(t10), this.fetch = e4(r2), this.namespace = n2;
    }
    throwOnError() {
      return this.shouldThrowOnError = true, this;
    }
    setHeader(e10, t10) {
      return this.headers = e8(this.headers, e10, t10), this;
    }
    handleOperation(e10) {
      return __async(this, null, function* () {
        try {
          return { data: yield e10(), error: null };
        } catch (e11) {
          if (this.shouldThrowOnError) throw e11;
          if (e2(e11)) return { data: null, error: e11 };
          throw e11;
        }
      });
    }
  };
  n = Symbol.toStringTag;
  var tf = class {
    constructor(e10, t10) {
      this.downloadFn = e10, this.shouldThrowOnError = t10, this[n] = "StreamDownloadBuilder", this.promise = null;
    }
    then(e10, t10) {
      return this.getPromise().then(e10, t10);
    }
    catch(e10) {
      return this.getPromise().catch(e10);
    }
    finally(e10) {
      return this.getPromise().finally(e10);
    }
    getPromise() {
      return this.promise || (this.promise = this.execute()), this.promise;
    }
    execute() {
      return __async(this, null, function* () {
        try {
          return { data: (yield this.downloadFn()).body, error: null };
        } catch (e10) {
          if (this.shouldThrowOnError) throw e10;
          if (e2(e10)) return { data: null, error: e10 };
          throw e10;
        }
      });
    }
  };
  s = Symbol.toStringTag;
  var tp = class {
    constructor(e10, t10) {
      this.downloadFn = e10, this.shouldThrowOnError = t10, this[s] = "BlobDownloadBuilder", this.promise = null;
    }
    asStream() {
      return new tf(this.downloadFn, this.shouldThrowOnError);
    }
    then(e10, t10) {
      return this.getPromise().then(e10, t10);
    }
    catch(e10) {
      return this.getPromise().catch(e10);
    }
    finally(e10) {
      return this.getPromise().finally(e10);
    }
    getPromise() {
      return this.promise || (this.promise = this.execute()), this.promise;
    }
    execute() {
      return __async(this, null, function* () {
        try {
          return { data: yield (yield this.downloadFn()).blob(), error: null };
        } catch (e10) {
          if (this.shouldThrowOnError) throw e10;
          if (e2(e10)) return { data: null, error: e10 };
          throw e10;
        }
      });
    }
  };
  function tg(e10, t10) {
    let r2 = new URL(e10), n2 = t10.pathname.endsWith("/") ? t10.pathname : `${t10.pathname}/`;
    if (r2.origin !== t10.origin || !r2.pathname.startsWith(n2)) throw new e1("Object path escapes the intended bucket endpoint");
    return r2.href;
  }
  let tm = { limit: 100, offset: 0, sortBy: { column: "name", order: "asc" } }, ty = { cacheControl: "3600", contentType: "text/plain;charset=UTF-8", upsert: false };
  function tb(e10) {
    let t10 = Object.fromEntries(Object.entries(null != e10 ? e10 : {}).filter(([, e11]) => void 0 !== e11));
    return e0(e0({}, ty), t10);
  }
  var tv = class extends td {
    constructor(e10, t10 = {}, r2, n2) {
      super(e10, t10, n2, "storage"), this.bucketId = r2;
    }
    uploadOrUpdate(e10, t10, r2, n2) {
      return __async(this, null, function* () {
        var s2 = this;
        return s2.handleOperation(() => __async(this, null, function* () {
          let i2;
          let a2 = tb(n2), o2 = e0(e0({}, s2.headers), "POST" === e10 && { "x-upsert": String(a2.upsert) }), l2 = a2.metadata;
          if ("undefined" != typeof Blob && r2 instanceof Blob || "undefined" != typeof FormData && r2 instanceof FormData ? i2 = s2.prepareUploadFormData(r2, a2) : (i2 = r2, o2["cache-control"] = `max-age=${a2.cacheControl}`, o2["content-type"] = a2.contentType, a2.contentEncoding && (o2["content-encoding"] = a2.contentEncoding), l2 && (o2["x-metadata"] = s2.toBase64(s2.encodeMetadata(l2))), ("undefined" != typeof ReadableStream && i2 instanceof ReadableStream || i2 && "object" == typeof i2 && "pipe" in i2 && "function" == typeof i2.pipe) && !a2.duplex && (a2.duplex = "half")), null == n2 ? void 0 : n2.headers) for (let [e11, t11] of Object.entries(n2.headers)) o2 = e8(o2, e11, t11);
          let c2 = s2._removeEmptyFolders(t10), u2 = yield ("PUT" == e10 ? tl : to)(s2.fetch, s2._getRequestUrl("object", c2), i2, e0({ headers: o2 }, (null == a2 ? void 0 : a2.duplex) ? { duplex: a2.duplex } : {}));
          return { path: c2, id: u2.Id, fullPath: u2.Key };
        }));
      });
    }
    upload(e10, t10, r2) {
      return __async(this, null, function* () {
        return this.uploadOrUpdate("POST", e10, t10, r2);
      });
    }
    uploadToSignedUrl(e10, t10, r2, n2) {
      return __async(this, null, function* () {
        var s2 = this;
        let i2 = s2._removeEmptyFolders(e10);
        return s2.handleOperation(() => __async(this, null, function* () {
          let e11;
          let a2 = new URL(s2._getRequestUrl("object/upload/sign", i2));
          a2.searchParams.set("token", t10);
          let o2 = tb(n2), l2 = e0(e0({}, s2.headers), { "x-upsert": String(o2.upsert) }), c2 = o2.metadata;
          if ("undefined" != typeof Blob && r2 instanceof Blob || "undefined" != typeof FormData && r2 instanceof FormData ? e11 = s2.prepareUploadFormData(r2, o2) : (e11 = r2, l2["cache-control"] = `max-age=${o2.cacheControl}`, l2["content-type"] = o2.contentType, o2.contentEncoding && (l2["content-encoding"] = o2.contentEncoding), c2 && (l2["x-metadata"] = s2.toBase64(s2.encodeMetadata(c2))), ("undefined" != typeof ReadableStream && e11 instanceof ReadableStream || e11 && "object" == typeof e11 && "pipe" in e11 && "function" == typeof e11.pipe) && !o2.duplex && (o2.duplex = "half")), null == n2 ? void 0 : n2.headers) for (let [e12, t11] of Object.entries(n2.headers)) l2 = e8(l2, e12, t11);
          return { path: i2, fullPath: (yield tl(s2.fetch, a2.toString(), e11, e0({ headers: l2 }, (null == o2 ? void 0 : o2.duplex) ? { duplex: o2.duplex } : {}))).Key };
        }));
      });
    }
    createSignedUploadUrl(e10, t10) {
      return __async(this, null, function* () {
        var r2 = this;
        return r2.handleOperation(() => __async(this, null, function* () {
          let n2 = e0({}, r2.headers);
          (null == t10 ? void 0 : t10.upsert) && (n2["x-upsert"] = "true");
          let s2 = yield to(r2.fetch, r2._getRequestUrl("object/upload/sign", e10), {}, { headers: n2 }), i2 = new URL(r2.url + s2.url), a2 = i2.searchParams.get("token");
          if (!a2) throw new e1("No token returned by API");
          return { signedUrl: i2.toString(), path: e10, token: a2 };
        }));
      });
    }
    update(e10, t10, r2) {
      return __async(this, null, function* () {
        return this.uploadOrUpdate("PUT", e10, t10, r2);
      });
    }
    move(e10, t10, r2) {
      return __async(this, null, function* () {
        var n2 = this;
        return n2.handleOperation(() => __async(this, null, function* () {
          return yield to(n2.fetch, `${n2.url}/object/move`, { bucketId: n2.bucketId, sourceKey: e10, destinationKey: t10, destinationBucket: null == r2 ? void 0 : r2.destinationBucket, sourceVersionId: null == r2 ? void 0 : r2.sourceVersionId }, { headers: n2.headers });
        }));
      });
    }
    copy(e10, t10, r2) {
      return __async(this, null, function* () {
        var n2 = this;
        return n2.handleOperation(() => __async(this, null, function* () {
          return { path: (yield to(n2.fetch, `${n2.url}/object/copy`, { bucketId: n2.bucketId, sourceKey: e10, destinationKey: t10, destinationBucket: null == r2 ? void 0 : r2.destinationBucket, sourceVersionId: null == r2 ? void 0 : r2.sourceVersionId, copyMetadata: "boolean" == typeof (null == r2 ? void 0 : r2.copyMetadata) ? r2.copyMetadata : void 0, metadata: (null == r2 ? void 0 : r2.copyMetadata) === false ? r2.metadata : void 0 }, { headers: n2.headers })).Key };
        }));
      });
    }
    createSignedUrl(e10, t10, r2) {
      return __async(this, null, function* () {
        var n2 = this;
        return n2.handleOperation(() => __async(this, null, function* () {
          let s2 = "object" == typeof (null == r2 ? void 0 : r2.transform) && null !== r2.transform && Object.keys(r2.transform).length > 0, i2 = yield to(n2.fetch, n2._getRequestUrl("object/sign", e10), e0(e0({ expiresIn: t10 }, s2 ? { transform: r2.transform } : {}), (null == r2 ? void 0 : r2.versionId) != null ? { versionId: r2.versionId } : {}), { headers: n2.headers }), a2 = new URLSearchParams();
          (null == r2 ? void 0 : r2.download) && a2.set("download", true === r2.download ? "" : r2.download), (null == r2 ? void 0 : r2.cacheNonce) != null && a2.set("cacheNonce", String(r2.cacheNonce));
          let o2 = a2.toString();
          return { signedUrl: encodeURI(`${n2.url}${i2.signedURL}${o2 ? `&${o2}` : ""}`) };
        }));
      });
    }
    createSignedUrls(e10, t10, r2) {
      return __async(this, null, function* () {
        var n2 = this;
        return n2.handleOperation(() => __async(this, null, function* () {
          let s2 = yield to(n2.fetch, `${n2.url}/object/sign/${n2.bucketId}`, { expiresIn: t10, paths: e10 }, { headers: n2.headers }), i2 = new URLSearchParams();
          (null == r2 ? void 0 : r2.download) && i2.set("download", true === r2.download ? "" : r2.download), (null == r2 ? void 0 : r2.cacheNonce) != null && i2.set("cacheNonce", String(r2.cacheNonce));
          let a2 = i2.toString();
          return s2.map((e11) => e0(e0({}, e11), {}, { signedUrl: e11.signedURL ? encodeURI(`${n2.url}${e11.signedURL}${a2 ? `&${a2}` : ""}`) : null }));
        }));
      });
    }
    download(e10, t10, r2) {
      let n2 = "object" == typeof (null == t10 ? void 0 : t10.transform) && null !== t10.transform && Object.keys(t10.transform).length > 0 ? "render/image/authenticated" : "object", s2 = new URLSearchParams();
      (null == t10 ? void 0 : t10.transform) && this.applyTransformOptsToQuery(s2, t10.transform), (null == t10 ? void 0 : t10.cacheNonce) != null && s2.set("cacheNonce", String(t10.cacheNonce)), (null == t10 ? void 0 : t10.versionId) != null && s2.set("versionId", String(t10.versionId));
      let i2 = s2.toString();
      return new tp(() => ta(this.fetch, this._getRequestUrl(n2, e10, { queryString: i2 }), { headers: this.headers, noResolveJson: true }, r2), this.shouldThrowOnError);
    }
    info(e10, t10) {
      return __async(this, null, function* () {
        var r2 = this;
        let n2 = new URLSearchParams();
        (null == t10 ? void 0 : t10.versionId) != null && n2.set("versionId", String(t10.versionId));
        let s2 = n2.toString();
        return r2.handleOperation(() => __async(this, null, function* () {
          return e9(yield ta(r2.fetch, r2._getRequestUrl("object/info", e10, { queryString: s2 }), { headers: r2.headers }));
        }));
      });
    }
    exists(e10) {
      return __async(this, null, function* () {
        let { error: t10 } = yield this.info(e10);
        if (!t10) return { data: true, error: null };
        if (t10 instanceof e5 && ("NoSuchKey" === t10.code || 404 === t10.status && void 0 === t10.code)) return { data: false, error: t10 };
        throw t10;
      });
    }
    getPublicUrl(e10, t10) {
      let r2 = this._getFinalPath(e10), n2 = new URLSearchParams();
      (null == t10 ? void 0 : t10.download) && n2.set("download", true === t10.download ? "" : t10.download), (null == t10 ? void 0 : t10.transform) && this.applyTransformOptsToQuery(n2, t10.transform), (null == t10 ? void 0 : t10.cacheNonce) != null && n2.set("cacheNonce", String(t10.cacheNonce)), (null == t10 ? void 0 : t10.versionId) != null && n2.set("versionId", String(t10.versionId));
      let s2 = n2.toString(), i2 = "object" == typeof (null == t10 ? void 0 : t10.transform) && null !== t10.transform && Object.keys(t10.transform).length > 0 ? "render/image" : "object";
      return { data: { publicUrl: encodeURI(`${this.url}/${i2}/public/${r2}`) + (s2 ? `?${s2}` : "") } };
    }
    remove(e10) {
      return __async(this, null, function* () {
        var t10 = this;
        return t10.handleOperation(() => __async(this, null, function* () {
          return yield tu(t10.fetch, `${t10.url}/object/${t10.bucketId}`, { prefixes: e10 }, { headers: t10.headers });
        }));
      });
    }
    purgeCache(e10, t10, r2) {
      return __async(this, null, function* () {
        var n2 = this;
        return n2.handleOperation(() => __async(this, null, function* () {
          let s2 = new URLSearchParams();
          (null == t10 ? void 0 : t10.transformations) && s2.set("transformations", "true");
          let i2 = s2.toString();
          return yield tu(n2.fetch, n2._getRequestUrl("cdn", e10, { encodePath: true, queryString: i2 }), {}, { headers: n2.headers }, r2);
        }));
      });
    }
    list(e10, t10, r2) {
      return __async(this, null, function* () {
        var n2 = this;
        return n2.handleOperation(() => __async(this, null, function* () {
          let s2 = (null == t10 ? void 0 : t10.sortBy) ? e0(e0({}, tm.sortBy), t10.sortBy) : tm.sortBy, i2 = e0(e0(e0({}, tm), t10), {}, { sortBy: s2, prefix: e10 || "" });
          return yield to(n2.fetch, `${n2.url}/object/list/${n2.bucketId}`, i2, { headers: n2.headers }, r2);
        }));
      });
    }
    listV2(e10, t10) {
      return __async(this, null, function* () {
        var r2 = this;
        return r2.handleOperation(() => __async(this, null, function* () {
          let n2 = e0({}, e10);
          return yield to(r2.fetch, `${r2.url}/object/list-v2/${r2.bucketId}`, n2, { headers: r2.headers }, t10);
        }));
      });
    }
    prepareUploadFormData(e10, t10) {
      let r2 = new FormData(), n2 = [];
      for (let [s2, i2] of (e10 instanceof FormData ? e10.forEach((e11, t11) => {
        "string" == typeof e11 ? r2.append(t11, e11) : n2.push([t11, e11]);
      }) : n2.push(["", e10]), r2.has("cacheControl") || r2.append("cacheControl", t10.cacheControl), t10.metadata && !r2.has("metadata") && r2.append("metadata", this.encodeMetadata(t10.metadata)), t10.contentEncoding && !r2.has("contentEncoding") && r2.append("contentEncoding", t10.contentEncoding), n2)) r2.append(s2, i2);
      return r2;
    }
    encodeMetadata(e10) {
      return JSON.stringify(e10);
    }
    toBase64(e10) {
      return void 0 !== eZ ? eZ.from(e10).toString("base64") : btoa(e10);
    }
    _getRequestUrl(e10, t10, { encodePath: r2 = false, queryString: n2 = "" } = {}) {
      let s2 = this._getFinalPath(t10), i2 = r2 ? te(String(this.bucketId)) : this.bucketId, a2 = `${this.url}/${e10}/${r2 ? te(s2) : s2}${n2 ? `?${n2}` : ""}`, o2 = new URL(`${this.url}/${e10}/`), l2 = tg(a2, o2), c2 = new URL(`${this.url}/${e10}/${i2}/`);
      if (c2.pathname.startsWith(o2.pathname)) {
        let e11 = c2.pathname.slice(o2.pathname.length).split("/")[0];
        e11 && (c2.pathname = `${o2.pathname}${e11}/`);
      }
      return tg(l2, c2);
    }
    _getFinalPath(e10) {
      return `${this.bucketId}/${e10.replace(/^\/+/, "")}`;
    }
    _removeEmptyFolders(e10) {
      return e10.replace(/^\/|\/$/g, "").replace(/\/+/g, "/");
    }
    applyTransformOptsToQuery(e10, t10) {
      return t10.width && e10.set("width", t10.width.toString()), t10.height && e10.set("height", t10.height.toString()), t10.resize && e10.set("resize", t10.resize), t10.format && e10.set("format", t10.format), t10.quality && e10.set("quality", t10.quality.toString()), e10;
    }
  };
  let tw = { "X-Client-Info": "storage-js/2.119.2" };
  var tk = class extends td {
    constructor(e10, t10 = {}, r2, n2) {
      let s2 = new URL(e10);
      (null == n2 ? void 0 : n2.useNewHostname) && /supabase\.(co|in|red)$/.test(s2.hostname) && !s2.hostname.includes("storage.supabase.") && (s2.hostname = s2.hostname.replace("supabase.", "storage.supabase.")), super(s2.href.replace(/\/$/, ""), e0(e0({}, tw), t10), r2, "storage");
    }
    listBuckets(e10) {
      return __async(this, null, function* () {
        var t10 = this;
        return t10.handleOperation(() => __async(this, null, function* () {
          let r2 = t10.listBucketOptionsToQueryString(e10);
          return yield ta(t10.fetch, `${t10.url}/bucket${r2}`, { headers: t10.headers });
        }));
      });
    }
    getBucket(e10) {
      return __async(this, null, function* () {
        var t10 = this;
        return t10.handleOperation(() => __async(this, null, function* () {
          return yield ta(t10.fetch, `${t10.url}/bucket/${e10}`, { headers: t10.headers });
        }));
      });
    }
    createBucket(_0) {
      return __async(this, arguments, function* (e10, t10 = { public: false }) {
        var r2 = this;
        return r2.handleOperation(() => __async(this, null, function* () {
          return yield to(r2.fetch, `${r2.url}/bucket`, { id: e10, name: e10, type: t10.type, public: t10.public, file_size_limit: t10.fileSizeLimit, allowed_mime_types: t10.allowedMimeTypes, versioning_status: t10.versioningStatus }, { headers: r2.headers });
        }));
      });
    }
    updateBucket(e10, t10) {
      return __async(this, null, function* () {
        var r2 = this;
        return r2.handleOperation(() => __async(this, null, function* () {
          return yield tl(r2.fetch, `${r2.url}/bucket/${e10}`, { id: e10, name: e10, public: t10.public, file_size_limit: t10.fileSizeLimit, allowed_mime_types: t10.allowedMimeTypes, versioning_status: t10.versioningStatus }, { headers: r2.headers });
        }));
      });
    }
    emptyBucket(e10) {
      return __async(this, null, function* () {
        var t10 = this;
        return t10.handleOperation(() => __async(this, null, function* () {
          return yield to(t10.fetch, `${t10.url}/bucket/${e10}/empty`, {}, { headers: t10.headers });
        }));
      });
    }
    deleteBucket(e10) {
      return __async(this, null, function* () {
        var t10 = this;
        return t10.handleOperation(() => __async(this, null, function* () {
          return yield tu(t10.fetch, `${t10.url}/bucket/${e10}`, {}, { headers: t10.headers });
        }));
      });
    }
    getBucketLifecycle(e10) {
      return __async(this, null, function* () {
        var t10 = this;
        return t10.handleOperation(() => __async(this, null, function* () {
          return yield ta(t10.fetch, t10.bucketLifecycleUrl(e10), { headers: t10.headers });
        }));
      });
    }
    updateBucketLifecycle(e10, t10) {
      return __async(this, null, function* () {
        var r2 = this;
        return r2.handleOperation(() => __async(this, null, function* () {
          return yield tl(r2.fetch, r2.bucketLifecycleUrl(e10), t10, { headers: r2.headers });
        }));
      });
    }
    deleteBucketLifecycle(e10) {
      return __async(this, null, function* () {
        var t10 = this;
        return t10.handleOperation(() => __async(this, null, function* () {
          return yield tu(t10.fetch, t10.bucketLifecycleUrl(e10), {}, { headers: t10.headers });
        }));
      });
    }
    purgeBucketCache(e10, t10, r2) {
      return __async(this, null, function* () {
        var n2 = this;
        return n2.handleOperation(() => __async(this, null, function* () {
          let s2 = new URLSearchParams();
          (null == t10 ? void 0 : t10.transformations) && s2.set("transformations", "true");
          let i2 = s2.toString();
          return yield tu(n2.fetch, `${n2.url}/cdn/${te(e10)}${i2 ? `?${i2}` : ""}`, {}, { headers: n2.headers }, r2);
        }));
      });
    }
    bucketLifecycleUrl(e10) {
      return `${this.url}/bucket/${te(e10)}/lifecycle`;
    }
    listBucketOptionsToQueryString(e10) {
      let t10 = {};
      return e10 && ("limit" in e10 && (t10.limit = String(e10.limit)), "offset" in e10 && (t10.offset = String(e10.offset)), e10.search && (t10.search = e10.search), e10.sortColumn && (t10.sortColumn = e10.sortColumn), e10.sortOrder && (t10.sortOrder = e10.sortOrder)), Object.keys(t10).length > 0 ? "?" + new URLSearchParams(t10).toString() : "";
    }
  }, tE = class extends td {
    constructor(e10, t10 = {}, r2) {
      super(e10.replace(/\/$/, ""), e0(e0({}, tw), t10), r2, "storage");
    }
    createBucket(e10) {
      return __async(this, null, function* () {
        var t10 = this;
        return t10.handleOperation(() => __async(this, null, function* () {
          return yield to(t10.fetch, `${t10.url}/bucket`, { name: e10 }, { headers: t10.headers });
        }));
      });
    }
    listBuckets(e10) {
      return __async(this, null, function* () {
        var t10 = this;
        return t10.handleOperation(() => __async(this, null, function* () {
          let r2 = new URLSearchParams();
          (null == e10 ? void 0 : e10.limit) !== void 0 && r2.set("limit", e10.limit.toString()), (null == e10 ? void 0 : e10.offset) !== void 0 && r2.set("offset", e10.offset.toString()), (null == e10 ? void 0 : e10.sortColumn) && r2.set("sortColumn", e10.sortColumn), (null == e10 ? void 0 : e10.sortOrder) && r2.set("sortOrder", e10.sortOrder), (null == e10 ? void 0 : e10.search) && r2.set("search", e10.search);
          let n2 = r2.toString(), s2 = n2 ? `${t10.url}/bucket?${n2}` : `${t10.url}/bucket`;
          return yield ta(t10.fetch, s2, { headers: t10.headers });
        }));
      });
    }
    deleteBucket(e10) {
      return __async(this, null, function* () {
        var t10 = this;
        return t10.handleOperation(() => __async(this, null, function* () {
          return yield tu(t10.fetch, `${t10.url}/bucket/${e10}`, {}, { headers: t10.headers });
        }));
      });
    }
    from(e10) {
      var t10 = this;
      if (!e7(e10)) throw new e1("Invalid bucket name: File, folder, and bucket names must follow AWS object key naming guidelines and should avoid the use of any other characters.");
      let r2 = new eY({ baseUrl: this.url, catalogName: e10, auth: { type: "custom", getHeaders: () => __async(this, null, function* () {
        return t10.headers;
      }) }, fetch: this.fetch }), n2 = this.shouldThrowOnError;
      return new Proxy(r2, { get(e11, t11) {
        let r3 = e11[t11];
        return "function" != typeof r3 ? r3 : (...t12) => __async(null, null, function* () {
          try {
            return { data: yield r3.apply(e11, t12), error: null };
          } catch (e12) {
            if (n2) throw e12;
            return { data: null, error: e12 };
          }
        });
      } });
    }
  }, tS = class extends td {
    constructor(e10, t10 = {}, r2) {
      super(e10.replace(/\/$/, ""), e0(e0({}, tw), {}, { "Content-Type": "application/json" }, t10), r2, "vectors");
    }
    createIndex(e10) {
      return __async(this, null, function* () {
        var t10 = this;
        return t10.handleOperation(() => __async(this, null, function* () {
          return (yield th.post(t10.fetch, `${t10.url}/CreateIndex`, e10, { headers: t10.headers })) || {};
        }));
      });
    }
    getIndex(e10, t10) {
      return __async(this, null, function* () {
        var r2 = this;
        return r2.handleOperation(() => __async(this, null, function* () {
          return yield th.post(r2.fetch, `${r2.url}/GetIndex`, { vectorBucketName: e10, indexName: t10 }, { headers: r2.headers });
        }));
      });
    }
    listIndexes(e10) {
      return __async(this, null, function* () {
        var t10 = this;
        return t10.handleOperation(() => __async(this, null, function* () {
          return yield th.post(t10.fetch, `${t10.url}/ListIndexes`, e10, { headers: t10.headers });
        }));
      });
    }
    deleteIndex(e10, t10) {
      return __async(this, null, function* () {
        var r2 = this;
        return r2.handleOperation(() => __async(this, null, function* () {
          return (yield th.post(r2.fetch, `${r2.url}/DeleteIndex`, { vectorBucketName: e10, indexName: t10 }, { headers: r2.headers })) || {};
        }));
      });
    }
  }, tT = class extends td {
    constructor(e10, t10 = {}, r2) {
      super(e10.replace(/\/$/, ""), e0(e0({}, tw), {}, { "Content-Type": "application/json" }, t10), r2, "vectors");
    }
    putVectors(e10) {
      return __async(this, null, function* () {
        var t10 = this;
        if (e10.vectors.length < 1 || e10.vectors.length > 500) throw Error("Vector batch size must be between 1 and 500 items");
        return t10.handleOperation(() => __async(this, null, function* () {
          return (yield th.post(t10.fetch, `${t10.url}/PutVectors`, e10, { headers: t10.headers })) || {};
        }));
      });
    }
    getVectors(e10) {
      return __async(this, null, function* () {
        var t10 = this;
        return t10.handleOperation(() => __async(this, null, function* () {
          return yield th.post(t10.fetch, `${t10.url}/GetVectors`, e10, { headers: t10.headers });
        }));
      });
    }
    listVectors(e10) {
      return __async(this, null, function* () {
        var t10 = this;
        if (void 0 !== e10.segmentCount) {
          if (e10.segmentCount < 1 || e10.segmentCount > 16) throw Error("segmentCount must be between 1 and 16");
          if (void 0 !== e10.segmentIndex && (e10.segmentIndex < 0 || e10.segmentIndex >= e10.segmentCount)) throw Error(`segmentIndex must be between 0 and ${e10.segmentCount - 1}`);
        }
        return t10.handleOperation(() => __async(this, null, function* () {
          return yield th.post(t10.fetch, `${t10.url}/ListVectors`, e10, { headers: t10.headers });
        }));
      });
    }
    queryVectors(e10) {
      return __async(this, null, function* () {
        var t10 = this;
        return t10.handleOperation(() => __async(this, null, function* () {
          return yield th.post(t10.fetch, `${t10.url}/QueryVectors`, e10, { headers: t10.headers });
        }));
      });
    }
    deleteVectors(e10) {
      return __async(this, null, function* () {
        var t10 = this;
        if (e10.keys.length < 1 || e10.keys.length > 500) throw Error("Keys batch size must be between 1 and 500 items");
        return t10.handleOperation(() => __async(this, null, function* () {
          return (yield th.post(t10.fetch, `${t10.url}/DeleteVectors`, e10, { headers: t10.headers })) || {};
        }));
      });
    }
  }, tA = class extends td {
    constructor(e10, t10 = {}, r2) {
      super(e10.replace(/\/$/, ""), e0(e0({}, tw), {}, { "Content-Type": "application/json" }, t10), r2, "vectors");
    }
    createBucket(e10) {
      return __async(this, null, function* () {
        var t10 = this;
        return t10.handleOperation(() => __async(this, null, function* () {
          return (yield th.post(t10.fetch, `${t10.url}/CreateVectorBucket`, { vectorBucketName: e10 }, { headers: t10.headers })) || {};
        }));
      });
    }
    getBucket(e10) {
      return __async(this, null, function* () {
        var t10 = this;
        return t10.handleOperation(() => __async(this, null, function* () {
          return yield th.post(t10.fetch, `${t10.url}/GetVectorBucket`, { vectorBucketName: e10 }, { headers: t10.headers });
        }));
      });
    }
    listBuckets() {
      return __async(this, arguments, function* (e10 = {}) {
        var t10 = this;
        return t10.handleOperation(() => __async(this, null, function* () {
          return yield th.post(t10.fetch, `${t10.url}/ListVectorBuckets`, e10, { headers: t10.headers });
        }));
      });
    }
    deleteBucket(e10) {
      return __async(this, null, function* () {
        var t10 = this;
        return t10.handleOperation(() => __async(this, null, function* () {
          return (yield th.post(t10.fetch, `${t10.url}/DeleteVectorBucket`, { vectorBucketName: e10 }, { headers: t10.headers })) || {};
        }));
      });
    }
  }, tO = class _this extends tA {
    constructor(e10, t10 = {}) {
      super(e10, t10.headers || {}, t10.fetch);
    }
    from(e10) {
      return new t_(this.url, this.headers, e10, this.fetch);
    }
    createBucket(e10) {
      return __async(this, null, function* () {
        return __superGet(_this.prototype, this, "createBucket").call(this, e10);
      });
    }
    getBucket(e10) {
      return __async(this, null, function* () {
        return __superGet(_this.prototype, this, "getBucket").call(this, e10);
      });
    }
    listBuckets() {
      return __async(this, arguments, function* (e10 = {}) {
        return __superGet(_this.prototype, this, "listBuckets").call(this, e10);
      });
    }
    deleteBucket(e10) {
      return __async(this, null, function* () {
        return __superGet(_this.prototype, this, "deleteBucket").call(this, e10);
      });
    }
  }, t_ = class _this extends tS {
    constructor(e10, t10, r2, n2) {
      super(e10, t10, n2), this.vectorBucketName = r2;
    }
    createIndex(e10) {
      return __async(this, null, function* () {
        return __superGet(_this.prototype, this, "createIndex").call(this, e0(e0({}, e10), {}, { vectorBucketName: this.vectorBucketName }));
      });
    }
    listIndexes() {
      return __async(this, arguments, function* (e10 = {}) {
        return __superGet(_this.prototype, this, "listIndexes").call(this, e0(e0({}, e10), {}, { vectorBucketName: this.vectorBucketName }));
      });
    }
    getIndex(e10) {
      return __async(this, null, function* () {
        return __superGet(_this.prototype, this, "getIndex").call(this, this.vectorBucketName, e10);
      });
    }
    deleteIndex(e10) {
      return __async(this, null, function* () {
        return __superGet(_this.prototype, this, "deleteIndex").call(this, this.vectorBucketName, e10);
      });
    }
    index(e10) {
      return new tC(this.url, this.headers, this.vectorBucketName, e10, this.fetch);
    }
  }, tC = class _this extends tT {
    constructor(e10, t10, r2, n2, s2) {
      super(e10, t10, s2), this.vectorBucketName = r2, this.indexName = n2;
    }
    putVectors(e10) {
      return __async(this, null, function* () {
        return __superGet(_this.prototype, this, "putVectors").call(this, e0(e0({}, e10), {}, { vectorBucketName: this.vectorBucketName, indexName: this.indexName }));
      });
    }
    getVectors(e10) {
      return __async(this, null, function* () {
        return __superGet(_this.prototype, this, "getVectors").call(this, e0(e0({}, e10), {}, { vectorBucketName: this.vectorBucketName, indexName: this.indexName }));
      });
    }
    listVectors() {
      return __async(this, arguments, function* (e10 = {}) {
        return __superGet(_this.prototype, this, "listVectors").call(this, e0(e0({}, e10), {}, { vectorBucketName: this.vectorBucketName, indexName: this.indexName }));
      });
    }
    queryVectors(e10) {
      return __async(this, null, function* () {
        return __superGet(_this.prototype, this, "queryVectors").call(this, e0(e0({}, e10), {}, { vectorBucketName: this.vectorBucketName, indexName: this.indexName }));
      });
    }
    deleteVectors(e10) {
      return __async(this, null, function* () {
        return __superGet(_this.prototype, this, "deleteVectors").call(this, e0(e0({}, e10), {}, { vectorBucketName: this.vectorBucketName, indexName: this.indexName }));
      });
    }
  }, tj = class extends tk {
    constructor(e10, t10 = {}, r2, n2) {
      super(e10, t10, r2, n2);
    }
    from(e10) {
      return new tv(this.url, this.headers, e10, this.fetch);
    }
    get vectors() {
      return new tO(this.url + "/vector", { headers: this.headers, fetch: this.fetch });
    }
    get analytics() {
      return new tE(this.url + "/iceberg", this.headers, this.fetch);
    }
  };
  r(7814);
  var tR = r(5461).Z;
  function tP(e10) {
    return (tP = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e11) {
      return typeof e11;
    } : function(e11) {
      return e11 && "function" == typeof Symbol && e11.constructor === Symbol && e11 !== Symbol.prototype ? "symbol" : typeof e11;
    })(e10);
  }
  function t$(e10, t10) {
    var r2 = Object.keys(e10);
    if (Object.getOwnPropertySymbols) {
      var n2 = Object.getOwnPropertySymbols(e10);
      t10 && (n2 = n2.filter(function(t11) {
        return Object.getOwnPropertyDescriptor(e10, t11).enumerable;
      })), r2.push.apply(r2, n2);
    }
    return r2;
  }
  function tx(e10) {
    for (var t10 = 1; t10 < arguments.length; t10++) {
      var r2 = null != arguments[t10] ? arguments[t10] : {};
      t10 % 2 ? t$(Object(r2), true).forEach(function(t11) {
        !(function(e11, t12, r3) {
          var n2;
          (n2 = (function(e12, t13) {
            if ("object" != tP(e12) || !e12) return e12;
            var r4 = e12[Symbol.toPrimitive];
            if (void 0 !== r4) {
              var n3 = r4.call(e12, t13 || "default");
              if ("object" != tP(n3)) return n3;
              throw TypeError("@@toPrimitive must return a primitive value.");
            }
            return ("string" === t13 ? String : Number)(e12);
          })(t12, "string"), (t12 = "symbol" == tP(n2) ? n2 : n2 + "") in e11) ? Object.defineProperty(e11, t12, { value: r3, enumerable: true, configurable: true, writable: true }) : e11[t12] = r3;
        })(e10, t11, r2[t11]);
      }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e10, Object.getOwnPropertyDescriptors(r2)) : t$(Object(r2)).forEach(function(t11) {
        Object.defineProperty(e10, t11, Object.getOwnPropertyDescriptor(r2, t11));
      });
    }
    return e10;
  }
  function tU(e10) {
    return "string" == typeof e10 && e10.length > 0 ? e10 : void 0;
  }
  r(5815), r(9731);
  let tI = { headers: { "X-Client-Info": ["supabase-js/2.119.2", ...[["platform", (A = (function(e10 = globalThis) {
    var t10, r2, n2, s2, i2, a2;
    let o2 = tU(null === (t10 = e10.navigator) || void 0 === t10 ? void 0 : t10.userAgent);
    if ("Cloudflare-Workers" === o2) return { platform: "cloudflare-workers" };
    if (void 0 !== e10.Deno) return tx(tx({}, "object" == typeof e10.EdgeRuntime && null !== e10.EdgeRuntime ? { platform: "edge-runtime", platformVersion: tU(e10.SUPABASE_VERSION) } : void 0 !== e10.Netlify ? { platform: "netlify-edge" } : {}), {}, { runtime: "deno", runtimeVersion: tU(null === (a2 = e10.Deno.version) || void 0 === a2 ? void 0 : a2.deno) });
    if (void 0 !== e10.Bun) return { runtime: "bun", runtimeVersion: tU(e10.Bun.version) };
    if ("string" == typeof e10.EdgeRuntime) return { platform: "vercel-edge-runtime" };
    if ((null === (r2 = e10.navigator) || void 0 === r2 ? void 0 : r2.product) === "ReactNative") return { framework: "react-native" };
    if (void 0 !== e10.document || void 0 !== e10.WorkerGlobalScope) return tx({ platform: "browser" }, (function(e11) {
      var t11;
      let r3 = null == e11 || null === (t11 = e11.match(/\bElectron\/([\w.-]+)/)) || void 0 === t11 ? void 0 : t11[1];
      return r3 ? { framework: "electron", frameworkVersion: r3 } : {};
    })(o2));
    let l2 = null === (n2 = e10.process) || void 0 === n2 ? void 0 : n2.versions, c2 = tU(null == l2 ? void 0 : l2.electron);
    return tx({ runtime: "node", runtimeVersion: null === (s2 = tU(null === (i2 = e10.process) || void 0 === i2 ? void 0 : i2.version)) || void 0 === s2 ? void 0 : s2.replace(/^v/, "") }, c2 ? { framework: "electron", frameworkVersion: c2 } : {});
  })()).platform], ["platform-version", A.platformVersion], ["runtime", A.runtime], ["runtime-version", A.runtimeVersion], ["framework", A.framework], ["framework-version", A.frameworkVersion]].filter(([, e10]) => e10).map(([e10, t10]) => `${e10}=${t10}`)].join("; ") } }, tN = { schema: "public" }, tL = { autoRefreshToken: true, persistSession: true, detectSessionInUrl: true, flowType: "implicit" }, tB = {}, tD = { enabled: false, respectSamplingDecision: true }, tM = (e10) => e10 ? (...t10) => e10(...t10) : (...e11) => fetch(...e11), tq = () => Headers, tH = (e10) => e10.startsWith("sb_publishable_") || e10.startsWith("sb_secret_"), tF = /* @__PURE__ */ new Set(), tJ = (e10) => {
    var t10, r2;
    if (!e10.startsWith("sb_") || tH(e10) || e10.startsWith("sb_temp_")) return;
    let n2 = null !== (t10 = null === (r2 = e10.match(/^sb_[a-zA-Z0-9]+_/)) || void 0 === r2 ? void 0 : r2[0]) && void 0 !== t10 ? t10 : "unknown";
    tF.has(n2) || (tF.add(n2), console.warn("@supabase/supabase-js: Unrecognized Supabase API key format. The client will proceed and send this key as-is; if you see authentication errors you may need to upgrade @supabase/supabase-js to a version that recognizes this key type."));
  }, tW = (e10, t10, r2, n2, s2, i2) => {
    let o2 = tM(n2), l2 = tq(), c2 = (null == s2 ? void 0 : s2.enabled) === true, u2 = (null == s2 ? void 0 : s2.respectSamplingDecision) !== false, h2 = c2 ? (function(e11) {
      let t11 = [];
      try {
        let r3 = new URL(e11);
        t11.push(r3.hostname);
      } catch (e12) {
      }
      return t11.push("*.supabase.co", "*.supabase.in"), t11.push("localhost", "127.0.0.1", "[::1]"), t11;
    })(t10) : null, d2 = !((null == i2 ? void 0 : i2.omitApiKeyAsBearer) && tH(e10));
    return (t11, n3) => __async(null, null, function* () {
      let s3 = yield r2(), i3 = new l2(null == n3 ? void 0 : n3.headers);
      if (i3.has("apikey") || i3.set("apikey", e10), !i3.has("Authorization")) {
        let t12 = null != s3 ? s3 : d2 ? e10 : null;
        t12 && i3.set("Authorization", `Bearer ${t12}`);
      }
      if (h2) {
        let e11 = (function(e12, t12, r3) {
          let n4 = globalThis[a];
          if (!n4) return tV || (tV = true, console.warn("@supabase/supabase-js: tracePropagation is enabled but the tracing runtime is not loaded, so trace headers will not be attached. Add `import '@supabase/supabase-js/tracing'` at your application entry point (requires the OpenTelemetry API package to be installed). The CDN/UMD build does not support trace propagation.")), null;
          if (!(function(e13, t13) {
            let r4;
            if (!e13 || !t13 || 0 === t13.length) return false;
            if (e13 instanceof URL) r4 = e13;
            else try {
              r4 = new URL(e13);
            } catch (e14) {
              return false;
            }
            for (let e14 of t13) try {
              if ("string" == typeof e14) {
                if ((function(e15, t14) {
                  if (t14 === e15) return true;
                  if (t14.startsWith("*.")) {
                    let r5 = t14.slice(2);
                    if (e15.endsWith(r5) && (e15 === r5 || e15.endsWith("." + r5))) return true;
                  }
                  return false;
                })(r4.hostname, e14)) return true;
              } else if (e14 instanceof RegExp) {
                if (e14.test(r4.hostname)) return true;
              } else if ("function" == typeof e14 && e14(r4)) return true;
            } catch (e15) {
              continue;
            }
            return false;
          })("string" == typeof e12 ? e12 : e12 instanceof URL ? e12 : e12.url, t12)) return null;
          let s4 = n4();
          if (!s4 || !s4.traceparent) {
            var i4;
            if ((null == s4 || null === (i4 = s4.carrierKeys) || void 0 === i4 ? void 0 : i4.length) && !tz) {
              tz = true;
              let e13 = s4.carrierKeys.includes("sentry-trace") ? " Sentry detected: set `propagateTraceparent: true` in Sentry.init() to emit it." : " Configure your tracing SDK to emit W3C trace context on outgoing requests.";
              console.warn(`@supabase/supabase-js: tracePropagation is enabled and a tracing SDK is active, but its propagator wrote [${s4.carrierKeys.join(", ")}] and no W3C traceparent header, so trace headers will not be attached.` + e13);
            }
            return null;
          }
          if (r3) {
            let e13 = (function(e14) {
              if (!e14 || "string" != typeof e14) return null;
              let t13 = e14.split("-");
              if (4 !== t13.length) return null;
              let [r4, n5, s5, i5] = t13;
              if (2 !== r4.length || 32 !== n5.length || 16 !== s5.length || 2 !== i5.length) return null;
              let a2 = /^[0-9a-f]+$/i;
              return a2.test(r4) && a2.test(n5) && a2.test(s5) && a2.test(i5) && "00000000000000000000000000000000" !== n5 && "0000000000000000" !== s5 ? { version: r4, traceId: n5, parentId: s5, traceFlags: i5, isSampled: (1 & parseInt(i5, 16)) == 1 } : null;
            })(s4.traceparent);
            if (e13 && !e13.isSampled) return { traceparent: s4.traceparent };
          }
          return s4;
        })(t11, h2, u2);
        e11 && (e11.traceparent && !i3.has("traceparent") && i3.set("traceparent", e11.traceparent), e11.tracestate && !i3.has("tracestate") && i3.set("tracestate", e11.tracestate), e11.baggage && !i3.has("baggage") && i3.set("baggage", e11.baggage));
      }
      return o2(t11, tx(tx({}, n3), {}, { headers: i3 }));
    });
  }, tV = false, tz = false;
  function tK(e10) {
    return "boolean" == typeof e10 ? { enabled: e10 } : e10;
  }
  let tG = false;
  var tY = class extends tR {
    constructor(e10) {
      super(e10);
    }
  }, tZ = class {
    constructor(e10, t10, r2) {
      var n2, s2, i2;
      this.supabaseUrl = e10, this.supabaseKey = t10;
      let a2 = (function(e11) {
        let t11 = null == e11 ? void 0 : e11.trim();
        if (!t11) throw Error("supabaseUrl is required.");
        if (!t11.match(/^https?:\/\//i)) throw Error("Invalid supabaseUrl: Must be a valid HTTP or HTTPS URL.");
        try {
          return new URL(t11.endsWith("/") ? t11 : t11 + "/");
        } catch (e12) {
          throw Error("Invalid supabaseUrl: Provided URL is malformed.");
        }
      })(e10);
      if (!t10) throw Error("supabaseKey is required.");
      tJ(t10), !tG && "object" == typeof r2 && null !== r2 && "schema" in r2 && void 0 !== r2.schema && (tG = true, console.warn(`@supabase/supabase-js: The "schema" option must be nested under "db", e.g. createClient(url, key, { db: { schema: 'myschema' } }). A top-level "schema" is ignored and queries go to the default schema.`)), this.realtimeUrl = new URL("realtime/v1", a2), this.realtimeUrl.protocol = this.realtimeUrl.protocol.replace("http", "ws"), this.authUrl = new URL("auth/v1", a2), this.storageUrl = new URL("storage/v1", a2), this.functionsUrl = new URL("functions/v1", a2);
      let o2 = `sb-${a2.hostname.split(".")[0]}-auth-token`, l2 = (function(e11, t11) {
        var r3, n3, s3, i3, a3, o3;
        let { db: l3, auth: c2, realtime: u2, global: h2 } = e11, { db: d2, auth: f2, realtime: p2, global: g2 } = t11, m2 = tK(e11.tracePropagation), y2 = tK(t11.tracePropagation), b2 = { db: tx(tx({}, d2), l3), auth: tx(tx({}, f2), c2), realtime: tx(tx({}, p2), u2), storage: {}, global: tx(tx(tx({}, g2), h2), {}, { headers: tx(tx({}, null !== (r3 = null == g2 ? void 0 : g2.headers) && void 0 !== r3 ? r3 : {}), null !== (n3 = null == h2 ? void 0 : h2.headers) && void 0 !== n3 ? n3 : {}) }), tracePropagation: { enabled: null !== (s3 = null !== (i3 = null == m2 ? void 0 : m2.enabled) && void 0 !== i3 ? i3 : null == y2 ? void 0 : y2.enabled) && void 0 !== s3 && s3, respectSamplingDecision: null === (a3 = null !== (o3 = null == m2 ? void 0 : m2.respectSamplingDecision) && void 0 !== o3 ? o3 : null == y2 ? void 0 : y2.respectSamplingDecision) || void 0 === a3 || a3 }, accessToken: () => __async(null, null, function* () {
          return "";
        }) };
        return e11.accessToken ? b2.accessToken = e11.accessToken : delete b2.accessToken, b2;
      })(null != r2 ? r2 : {}, { db: tN, realtime: tB, auth: tx(tx({}, tL), {}, { storageKey: o2 }), global: tI, tracePropagation: tD });
      this.settings = l2, this.storageKey = null !== (n2 = l2.auth.storageKey) && void 0 !== n2 ? n2 : "", this.headers = null !== (s2 = l2.global.headers) && void 0 !== s2 ? s2 : {}, l2.accessToken ? (this.accessToken = l2.accessToken, this.auth = new Proxy({}, { get: (e11, t11) => {
        throw Error(`@supabase/supabase-js: Supabase Client is configured with the accessToken option, accessing supabase.auth.${String(t11)} is not possible`);
      } })) : this.auth = this._initSupabaseAuthClient(null !== (i2 = l2.auth) && void 0 !== i2 ? i2 : {}, this.headers, l2.global.fetch), this.fetch = tW(t10, e10, this._getSessionToken.bind(this), l2.global.fetch, l2.tracePropagation), this.functionsFetch = tW(t10, e10, this._getSessionToken.bind(this), l2.global.fetch, l2.tracePropagation, { omitApiKeyAsBearer: true }), this.realtime = this._initRealtimeClient(tx({ headers: this.headers, accessToken: this._getAccessToken.bind(this), fetch: this.fetch }, l2.realtime)), this.accessToken && Promise.resolve(this.accessToken()).then((e11) => this.realtime.setAuth(e11)).catch((e11) => console.warn("Failed to set initial Realtime auth token:", e11)), this.rest = new q(new URL("rest/v1", a2).href, { headers: this.headers, schema: l2.db.schema, fetch: tM(l2.global.fetch), wrapFetch: (r3) => tW(t10, e10, this._getSessionToken.bind(this), r3, l2.tracePropagation), timeout: l2.db.timeout, urlLengthLimit: l2.db.urlLengthLimit, retry: l2.db.retry }), this.storage = new tj(this.storageUrl.href, this.headers, this.fetch, null == r2 ? void 0 : r2.storage), l2.accessToken || this._listenForAuthEvents();
    }
    get functions() {
      return new d(this.functionsUrl.href, { headers: this.headers, customFetch: this.functionsFetch });
    }
    from(e10, t10) {
      return this.rest.from(e10, t10);
    }
    schema(e10) {
      return this.rest.schema(e10);
    }
    getOpenApiSpec() {
      return this.rest.getOpenApiSpec();
    }
    rpc(e10, t10 = {}, r2 = { head: false, get: false, count: void 0 }) {
      return this.rest.rpc(e10, t10, r2);
    }
    channel(e10, t10 = { config: {} }) {
      return this.realtime.channel(e10, t10);
    }
    getChannels() {
      return this.realtime.getChannels();
    }
    removeChannel(e10) {
      return this.realtime.removeChannel(e10);
    }
    removeAllChannels() {
      return this.realtime.removeAllChannels();
    }
    _getSessionToken() {
      return __async(this, null, function* () {
        var e10, t10;
        if (this.accessToken) return yield this.accessToken();
        let { data: r2 } = yield this.auth.getSession();
        return null !== (e10 = null === (t10 = r2.session) || void 0 === t10 ? void 0 : t10.access_token) && void 0 !== e10 ? e10 : null;
      });
    }
    _getAccessToken() {
      return __async(this, null, function* () {
        var e10;
        return null !== (e10 = yield this._getSessionToken()) && void 0 !== e10 ? e10 : this.supabaseKey;
      });
    }
    _initSupabaseAuthClient({ autoRefreshToken: e10, persistSession: t10, detectSessionInUrl: r2, storage: n2, userStorage: s2, storageKey: i2, flowType: a2, lock: o2, debug: l2, throwOnError: c2, experimental: u2, lockAcquireTimeout: h2, skipAutoInitialize: d2 }, f2, p2) {
      let g2 = { Authorization: `Bearer ${this.supabaseKey}`, apikey: `${this.supabaseKey}` };
      return new tY({ url: this.authUrl.href, headers: tx(tx({}, g2), f2), storageKey: i2, autoRefreshToken: e10, persistSession: t10, detectSessionInUrl: r2, storage: n2, userStorage: s2, flowType: a2, lock: o2, debug: l2, throwOnError: c2, experimental: u2, fetch: p2, lockAcquireTimeout: h2, skipAutoInitialize: d2, hasCustomAuthorizationHeader: Object.keys(this.headers).some((e11) => "authorization" === e11.toLowerCase()) });
    }
    _initRealtimeClient(e10) {
      return new eF(this.realtimeUrl.href, tx(tx({}, e10), {}, { params: tx(tx({}, { apikey: this.supabaseKey }), null == e10 ? void 0 : e10.params) }));
    }
    _listenForAuthEvents() {
      return this.auth.onAuthStateChange((e10, t10) => {
        this._handleTokenChanged(e10, "CLIENT", null == t10 ? void 0 : t10.access_token);
      });
    }
    _handleTokenChanged(e10, t10, r2) {
      ("TOKEN_REFRESHED" === e10 || "SIGNED_IN" === e10 || "INITIAL_SESSION" === e10) && this.changedAccessToken !== r2 ? (this.changedAccessToken = r2, this.realtime.setAuth(r2)) : "SIGNED_OUT" === e10 && (this.realtime.setAuth(), "STORAGE" == t10 && this.auth.signOut(), this.changedAccessToken = void 0);
    }
  };
  let tX = (e10, t10, r2) => new tZ(e10, t10, r2);
  (function() {
    if ("undefined" != typeof window || void 0 !== globalThis.Deno) return false;
    let e10 = globalThis.process;
    if (!e10) return false;
    let t10 = e10.version;
    if (null == t10) return false;
    let r2 = t10.match(/^v(\d+)\./);
    return !!r2 && 20 >= parseInt(r2[1], 10);
  })() && console.warn("⚠️  Node.js 20 and below are deprecated and will no longer be supported in future versions of @supabase/supabase-js. Please upgrade to Node.js 22 or later. For more information, visit: https://github.com/orgs/supabase/discussions/45715");
  var tQ = r(7696);
  let t0 = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_".split(""), t1 = " 	\n\r=".split(""), t2 = (() => {
    let e10 = Array(128);
    for (let t10 = 0; t10 < e10.length; t10 += 1) e10[t10] = -1;
    for (let t10 = 0; t10 < t1.length; t10 += 1) e10[t1[t10].charCodeAt(0)] = -2;
    for (let t10 = 0; t10 < t0.length; t10 += 1) e10[t0[t10].charCodeAt(0)] = t10;
    return e10;
  })();
  function t5(e10) {
    let t10 = [], r2 = 0, n2 = 0;
    if ((function(e11, t11) {
      for (let r3 = 0; r3 < e11.length; r3 += 1) {
        let n3 = e11.charCodeAt(r3);
        if (n3 > 55295 && n3 <= 56319) {
          let t12 = (n3 - 55296) * 1024 & 65535;
          n3 = (e11.charCodeAt(r3 + 1) - 56320 & 65535 | t12) + 65536, r3 += 1;
        }
        !(function(e12, t12) {
          if (e12 <= 127) {
            t12(e12);
            return;
          }
          if (e12 <= 2047) {
            t12(192 | e12 >> 6), t12(128 | 63 & e12);
            return;
          }
          if (e12 <= 65535) {
            t12(224 | e12 >> 12), t12(128 | e12 >> 6 & 63), t12(128 | 63 & e12);
            return;
          }
          if (e12 <= 1114111) {
            t12(240 | e12 >> 18), t12(128 | e12 >> 12 & 63), t12(128 | e12 >> 6 & 63), t12(128 | 63 & e12);
            return;
          }
          throw Error(`Unrecognized Unicode codepoint: ${e12.toString(16)}`);
        })(n3, t11);
      }
    })(e10, (e11) => {
      for (r2 = r2 << 8 | e11, n2 += 8; n2 >= 6; ) {
        let e12 = r2 >> n2 - 6 & 63;
        t10.push(t0[e12]), n2 -= 6;
      }
    }), n2 > 0) for (r2 <<= 6 - n2, n2 = 6; n2 >= 6; ) {
      let e11 = r2 >> n2 - 6 & 63;
      t10.push(t0[e11]), n2 -= 6;
    }
    return t10.join("");
  }
  function t6() {
    return "undefined" != typeof window && void 0 !== window.document;
  }
  tQ.Qc, tQ.qC;
  let t8 = /^(.*)[.](0|[1-9][0-9]*)$/;
  function t4(e10, t10) {
    if (e10 === t10) return true;
    let r2 = e10.match(t8);
    return !!r2 && r2[1] === t10;
  }
  function t3(e10, t10, r2) {
    let n2 = r2 != null ? r2 : 3180, s2 = encodeURIComponent(t10);
    if (s2.length <= n2) return [{ name: e10, value: t10 }];
    let i2 = [];
    for (; s2.length > 0; ) {
      let e11 = s2.slice(0, n2), t11 = e11.lastIndexOf("%");
      t11 > n2 - 3 && (e11 = e11.slice(0, t11));
      let r3 = "";
      for (; e11.length > 0; ) try {
        r3 = decodeURIComponent(e11);
        break;
      } catch (t12) {
        if (t12 instanceof URIError && "%" === e11.at(-3) && e11.length > 3) e11 = e11.slice(0, e11.length - 3);
        else throw t12;
      }
      i2.push(r3), s2 = s2.slice(e11.length);
    }
    return i2.map((t11, r3) => ({ name: `${e10}.${r3}`, value: t11 }));
  }
  function t9(e10, t10) {
    return __async(this, null, function* () {
      let r2 = yield t10(e10);
      if (r2) return r2;
      let n2 = [];
      for (let r3 = 0; ; r3++) {
        let s2 = `${e10}.${r3}`, i2 = yield t10(s2);
        if (!i2) break;
        n2.push(i2);
      }
      return n2.length > 0 ? n2.join("") : null;
    });
  }
  let t7 = { path: "/", sameSite: "lax", httpOnly: false, maxAge: 3456e4 }, re = "base64-", rt = /-flow-[A-Za-z0-9_-]{8,64}-code-verifier$/;
  function rr(e10) {
    let t10;
    if (!e10.startsWith(re)) return e10;
    try {
      t10 = (function(e11) {
        let t11 = [], r2 = (e12) => {
          t11.push(String.fromCodePoint(e12));
        }, n2 = { utf8seq: 0, codepoint: 0 }, s2 = 0, i2 = 0;
        for (let t12 = 0; t12 < e11.length; t12 += 1) {
          let a2 = t2[e11.charCodeAt(t12)];
          if (a2 > -1) for (s2 = s2 << 6 | a2, i2 += 6; i2 >= 8; ) (function(e12, t13, r3) {
            if (0 === t13.utf8seq) {
              if (e12 <= 127) {
                r3(e12);
                return;
              }
              for (let r4 = 1; r4 < 6; r4 += 1) if ((e12 >> 7 - r4 & 1) == 0) {
                t13.utf8seq = r4;
                break;
              }
              if (2 === t13.utf8seq) t13.codepoint = 31 & e12;
              else if (3 === t13.utf8seq) t13.codepoint = 15 & e12;
              else if (4 === t13.utf8seq) t13.codepoint = 7 & e12;
              else throw Error("Invalid UTF-8 sequence");
              t13.utf8seq -= 1;
            } else if (t13.utf8seq > 0) {
              if (e12 <= 127) throw Error("Invalid UTF-8 sequence");
              t13.codepoint = t13.codepoint << 6 | 63 & e12, t13.utf8seq -= 1, 0 === t13.utf8seq && r3(t13.codepoint);
            }
          })(s2 >> i2 - 8 & 255, n2, r2), i2 -= 8;
          else if (-2 === a2) continue;
          else throw Error(`Invalid Base64-URL character "${e11.at(t12)}" at position ${t12}`);
        }
        return t11.join("");
      })(e10.substring(re.length));
    } catch (e11) {
      return console.warn("@supabase/ssr: could not base64url-decode chunked cookie value, treating as absent. Cookie chunks may have been written partially across responses.", e11), null;
    }
    try {
      JSON.parse(t10);
    } catch (e11) {
      return console.warn("@supabase/ssr: chunked cookie decoded to invalid JSON, treating as absent. This usually indicates that cookie chunks from different writes were combined (e.g. response committed before all Set-Cookie headers were sent)."), null;
    }
    return t10;
  }
  function rn(_0, _1) {
    return __async(this, arguments, function* ({ getAll: e10, setAll: t10, setItems: r2, removedItems: n2 }, s2) {
      var _a;
      let i2 = s2.cookieEncoding, a2 = (_a = s2.cookieOptions) != null ? _a : null, o2 = yield e10([...r2 ? Object.keys(r2) : [], ...n2 ? Object.keys(n2) : []]), l2 = (o2 == null ? void 0 : o2.map(({ name: e11 }) => e11)) || [], c2 = new Map((o2 == null ? void 0 : o2.map(({ name: e11, value: t11 }) => [e11, t11])) || []), u2 = Object.keys(n2).flatMap((e11) => l2.filter((t11) => t4(t11, e11))), h2 = Object.keys(r2).flatMap((e11) => {
        let t11 = new Set(l2.filter((t12) => t4(t12, e11))), n3 = r2[e11];
        "base64url" === i2 && (n3 = re + t5(n3));
        let s3 = t3(e11, n3);
        return s3.forEach((e12) => {
          t11.delete(e12.name);
        }), u2.push(...t11), s3;
      }).filter(({ name: e11, value: t11 }) => c2.get(e11) !== t11), d2 = u2.filter((e11) => c2.has(e11)), f2 = __spreadProps(__spreadValues(__spreadValues({}, t7), a2), { maxAge: 0 }), p2 = __spreadProps(__spreadValues(__spreadValues({}, t7), a2), { maxAge: t7.maxAge });
      delete f2.name, delete p2.name;
      let g2 = f2.domain && d2.length > 0 ? (() => {
        let _a2 = f2, { domain: e11 } = _a2, t11 = __objRest(_a2, ["domain"]);
        return t11;
      })() : null;
      (0 !== d2.length || 0 !== h2.length) && (yield t10([...g2 ? d2.map((e11) => ({ name: e11, value: "", options: g2 })) : [], ...d2.map((e11) => ({ name: e11, value: "", options: f2 })), ...h2.map(({ name: e11, value: t11 }) => ({ name: e11, value: t11, options: p2 }))], { "Cache-Control": "private, no-cache, no-store, must-revalidate, max-age=0", Expires: "0", Pragma: "no-cache" }));
    });
  }
  let rs = /* @__PURE__ */ new Set();
  var ri = r(5566);
  let ra = false, ro = ["@supabase/auth-helpers-nextjs", "@supabase/auth-helpers-react", "@supabase/auth-helpers-remix", "@supabase/auth-helpers-sveltekit"];
  function rl(e10, t10, r2) {
    var _a, _b, _c, _d, _e, _f, _g, _h, _i, _j, _k, _l;
    var n2;
    !(function() {
      var _a2;
      if (ra || void 0 === ri || !((_a2 = ri.env) == null ? void 0 : _a2.npm_package_name)) return;
      let e11 = ri.env.npm_package_name;
      ro.includes(e11) && (ra = true, console.warn(`
╔════════════════════════════════════════════════════════════════════════════╗
║ ⚠️  IMPORTANT: Package Consolidation Notice                                ║
║                                                                            ║
║ The ${e11.padEnd(35)} package name is deprecated.  ║
║                                                                            ║
║ You are now using @supabase/ssr - a unified solution for all frameworks.  ║
║                                                                            ║
║ The auth-helpers packages have been consolidated into @supabase/ssr       ║
║ to provide better maintenance and consistent APIs across frameworks.      ║
║                                                                            ║
║ Please update your package.json to use @supabase/ssr directly:            ║
║   npm uninstall ${e11.padEnd(42)} ║
║   npm install @supabase/ssr                                               ║
║                                                                            ║
║ For more information, visit:                                              ║
║ https://supabase.com/docs/guides/auth/server-side                         ║
╚════════════════════════════════════════════════════════════════════════════╝
    `));
    })();
    let s2 = (r2 == null ? void 0 : r2.isSingleton) === true || (!r2 || !("isSingleton" in r2)) && t6();
    if (s2 && i) return i;
    if (!e10 || !t10) throw Error(`@supabase/ssr: Your project's URL and API key are required to create a Supabase client!

Check your Supabase project's API settings to find these values

https://supabase.com/dashboard/project/_/settings/api`);
    ((_a = r2 == null ? void 0 : r2.auth) == null ? void 0 : _a.storage) && (n2 = "@supabase/ssr: createBrowserClient always manages the session via cookies, so the `auth.storage` option you passed is ignored. If you don't need the session to be readable on the server, use @supabase/supabase-js's createClient directly with your own `storage` instead.", rs.has(n2) || (rs.add(n2), console.warn(n2)));
    let { storage: a2 } = (function(e11, t11) {
      let r3, n3;
      let s3 = e11.cookies && ("get" in e11.cookies || "getAll" in e11.cookies) ? e11.cookies : null, i2 = e11.cookieEncoding, a3 = {}, o3 = {}, l2 = () => {
        let e12 = (0, tQ.Qc)(document.cookie);
        return Object.keys(e12).map((t12) => {
          var _a2;
          return { name: t12, value: (_a2 = e12[t12]) != null ? _a2 : "" };
        });
      };
      if (s3) {
        if ("get" in s3) {
          let e12 = (e13) => __async(null, null, function* () {
            let t12 = e13.flatMap((e14) => [e14, ...Array.from({ length: 5 }).map((t13, r5) => `${e14}.${r5}`)]), r4 = [];
            for (let e14 = 0; e14 < t12.length; e14 += 1) {
              let n4 = yield s3.get(t12[e14]);
              (n4 || "string" == typeof n4) && r4.push({ name: t12[e14], value: n4 });
            }
            return r4;
          });
          if (r3 = (t12) => __async(null, null, function* () {
            return yield e12(t12);
          }), "set" in s3 && "remove" in s3) n3 = (e13) => __async(null, null, function* () {
            for (let t12 = 0; t12 < e13.length; t12 += 1) {
              let { name: r4, value: n4, options: i3 } = e13[t12];
              n4 ? yield s3.set(r4, n4, i3) : yield s3.remove(r4, i3);
            }
          });
          else if (t11) n3 = () => __async(null, null, function* () {
            console.warn("@supabase/ssr: createServerClient was configured without set and remove cookie methods, but the client needs to set cookies. This can lead to issues such as random logouts, early session termination or increased token refresh requests. If in NextJS, check your middleware.ts file, route handlers and server actions for correctness. Consider switching to the getAll and setAll cookie methods instead of get, set and remove which are deprecated and can be difficult to use correctly.");
          });
          else throw Error("@supabase/ssr: createBrowserClient requires configuring a getAll and setAll cookie method (deprecated: alternatively both get, set and remove can be used)");
        } else if ("getAll" in s3) {
          if (r3 = () => __async(null, null, function* () {
            return yield s3.getAll();
          }), "setAll" in s3) n3 = s3.setAll;
          else if (t11) n3 = () => __async(null, null, function* () {
            console.warn("@supabase/ssr: createServerClient was configured without the setAll cookie method, but the client needs to set cookies. This can lead to issues such as random logouts, early session termination or increased token refresh requests. If in NextJS, check your middleware.ts file, route handlers and server actions for correctness.");
          });
          else throw Error("@supabase/ssr: createBrowserClient requires configuring both getAll and setAll cookie methods (deprecated: alternatively both get, set and remove can be used)");
        } else throw Error(`@supabase/ssr: ${t11 ? "createServerClient" : "createBrowserClient"} requires configuring getAll and setAll cookie methods (deprecated: alternatively use get, set and remove).${t6() ? " As this is called in a browser runtime, consider removing the cookies option object to use the document.cookie API automatically." : ""}`);
      } else if (!t11 && t6()) r3 = () => l2(), n3 = (e12) => {
        e12.forEach(({ name: e13, value: t12, options: r4 }) => {
          document.cookie = (0, tQ.qC)(e13, t12, r4);
        });
      };
      else if (t11) throw Error("@supabase/ssr: createServerClient must be initialized with cookie options that specify getAll and setAll functions (deprecated, not recommended: alternatively use get, set and remove)");
      else r3 = () => [], n3 = () => {
        throw Error("@supabase/ssr: createBrowserClient in non-browser runtimes (including Next.js pre-rendering mode) was not initialized cookie options that specify getAll and setAll functions (deprecated: alternatively use get, set and remove), but they were needed");
      };
      if (!t11) return { getAll: r3, setAll: n3, setItems: a3, removedItems: o3, storage: { isServer: false, getItem: (e12) => __async(null, null, function* () {
        let t12 = yield r3([e12]), n4 = yield t9(e12, (e13) => __async(null, null, function* () {
          let r4 = (t12 == null ? void 0 : t12.find(({ name: t13 }) => t13 === e13)) || null;
          return r4 ? r4.value : null;
        }));
        return n4 ? rr(n4) : null;
      }), setItem: (t12, s4) => __async(null, null, function* () {
        let a4 = yield r3([t12]), o4 = new Set(((a4 == null ? void 0 : a4.map(({ name: e12 }) => e12)) || []).filter((e12) => t4(e12, t12))), l3 = s4;
        "base64url" === i2 && (l3 = re + t5(s4));
        let c3 = t3(t12, l3);
        c3.forEach(({ name: e12 }) => {
          o4.delete(e12);
        });
        let u3 = __spreadProps(__spreadValues(__spreadValues({}, t7), e11 == null ? void 0 : e11.cookieOptions), { maxAge: 0 }), h2 = __spreadProps(__spreadValues(__spreadValues({}, t7), e11 == null ? void 0 : e11.cookieOptions), { maxAge: t7.maxAge });
        delete u3.name, delete h2.name;
        let d2 = u3.domain ? (() => {
          let _a2 = u3, { domain: e12 } = _a2, t13 = __objRest(_a2, ["domain"]);
          return t13;
        })() : null, f2 = [...d2 ? [...o4].map((e12) => ({ name: e12, value: "", options: d2 })) : [], ...[...o4].map((e12) => ({ name: e12, value: "", options: u3 })), ...c3.map(({ name: e12, value: t13 }) => ({ name: e12, value: t13, options: h2 }))];
        f2.length > 0 && (yield n3(f2, {}));
      }), removeItem: (t12) => __async(null, null, function* () {
        let s4 = yield r3([t12]), i3 = ((s4 == null ? void 0 : s4.map(({ name: e12 }) => e12)) || []).filter((e12) => t4(e12, t12));
        if (0 === i3.length) return;
        let a4 = __spreadProps(__spreadValues(__spreadValues({}, t7), e11 == null ? void 0 : e11.cookieOptions), { maxAge: 0 });
        delete a4.name;
        let o4 = a4.domain ? (() => {
          let _a2 = a4, { domain: e12 } = _a2, t13 = __objRest(_a2, ["domain"]);
          return t13;
        })() : null, l3 = [...o4 ? i3.map((e12) => ({ name: e12, value: "", options: o4 })) : [], ...i3.map((e12) => ({ name: e12, value: "", options: a4 }))];
        yield n3(l3, {});
      }) } };
      let c2 = n3, u2 = false;
      return { getAll: r3, setAll: n3 = (e12, t12) => __async(null, null, function* () {
        let r4 = !u2 && Object.keys(t12).length > 0;
        yield c2(e12, r4 ? t12 : {}), r4 && (u2 = true);
      }), setItems: a3, removedItems: o3, storage: { isServer: true, getItem: (e12) => __async(null, null, function* () {
        if ("string" == typeof a3[e12]) return a3[e12];
        if (o3[e12]) return null;
        let t12 = yield r3([e12]), n4 = yield t9(e12, (e13) => __async(null, null, function* () {
          let r4 = (t12 == null ? void 0 : t12.find(({ name: t13 }) => t13 === e13)) || null;
          return r4 ? r4.value : null;
        }));
        return n4 ? "string" != typeof n4 ? n4 : rr(n4) : null;
      }), setItem: (t12, s4) => __async(null, null, function* () {
        var _a2;
        t12.endsWith("-code-verifier") && (yield rn({ getAll: r3, setAll: n3, setItems: { [t12]: s4 }, removedItems: {} }, { cookieOptions: (_a2 = e11 == null ? void 0 : e11.cookieOptions) != null ? _a2 : null, cookieEncoding: i2 })), a3[t12] = s4, delete o3[t12];
      }), removeItem: (t12) => __async(null, null, function* () {
        var _a2;
        (rt.test(t12) || t12.endsWith("-flows-code-verifier")) && (yield rn({ getAll: r3, setAll: n3, setItems: {}, removedItems: { [t12]: true } }, { cookieOptions: (_a2 = e11 == null ? void 0 : e11.cookieOptions) != null ? _a2 : null, cookieEncoding: i2 })), delete a3[t12], o3[t12] = true;
      }) } };
    })(__spreadProps(__spreadValues({}, r2), { cookieEncoding: (_b = r2 == null ? void 0 : r2.cookieEncoding) != null ? _b : "base64url" }), false), o2 = tX(e10, t10, __spreadProps(__spreadValues({}, r2), { global: __spreadProps(__spreadValues({}, r2 == null ? void 0 : r2.global), { headers: __spreadProps(__spreadValues({}, (_c = r2 == null ? void 0 : r2.global) == null ? void 0 : _c.headers), { "X-Client-Info": "supabase-ssr/0.12.7 createBrowserClient" }) }), auth: __spreadValues(__spreadProps(__spreadValues(__spreadValues({}, r2 == null ? void 0 : r2.auth), ((_d = r2 == null ? void 0 : r2.cookieOptions) == null ? void 0 : _d.name) ? { storageKey: r2.cookieOptions.name } : null), { flowType: "pkce", autoRefreshToken: (_f = (_e = r2 == null ? void 0 : r2.auth) == null ? void 0 : _e.autoRefreshToken) != null ? _f : t6(), detectSessionInUrl: (_h = (_g = r2 == null ? void 0 : r2.auth) == null ? void 0 : _g.detectSessionInUrl) != null ? _h : t6(), persistSession: (_j = (_i = r2 == null ? void 0 : r2.auth) == null ? void 0 : _i.persistSession) != null ? _j : true, storage: a2 }), (r2 == null ? void 0 : r2.cookies) && "encode" in r2.cookies && "tokens-only" === r2.cookies.encode ? { userStorage: (_l = (_k = r2 == null ? void 0 : r2.auth) == null ? void 0 : _k.userStorage) != null ? _l : t6() ? window.localStorage : /* @__PURE__ */ (function(e11 = {}) {
      return { getItem: (t11) => e11[t11] || null, setItem: (t11, r3) => {
        e11[t11] = r3;
      }, removeItem: (t11) => {
        delete e11[t11];
      } };
    })() } : null) }));
    return s2 && (i = o2), o2;
  }
}, 9196: function(e, t) {
  "use strict";
  t.byteLength = function(e2) {
    var t2 = l(e2), r2 = t2[0], n2 = t2[1];
    return (r2 + n2) * 3 / 4 - n2;
  }, t.toByteArray = function(e2) {
    var t2, r2, i2 = l(e2), a2 = i2[0], o2 = i2[1], c = new s((a2 + o2) * 3 / 4 - o2), u = 0, h = o2 > 0 ? a2 - 4 : a2;
    for (r2 = 0; r2 < h; r2 += 4) t2 = n[e2.charCodeAt(r2)] << 18 | n[e2.charCodeAt(r2 + 1)] << 12 | n[e2.charCodeAt(r2 + 2)] << 6 | n[e2.charCodeAt(r2 + 3)], c[u++] = t2 >> 16 & 255, c[u++] = t2 >> 8 & 255, c[u++] = 255 & t2;
    return 2 === o2 && (t2 = n[e2.charCodeAt(r2)] << 2 | n[e2.charCodeAt(r2 + 1)] >> 4, c[u++] = 255 & t2), 1 === o2 && (t2 = n[e2.charCodeAt(r2)] << 10 | n[e2.charCodeAt(r2 + 1)] << 4 | n[e2.charCodeAt(r2 + 2)] >> 2, c[u++] = t2 >> 8 & 255, c[u++] = 255 & t2), c;
  }, t.fromByteArray = function(e2) {
    for (var t2, n2 = e2.length, s2 = n2 % 3, i2 = [], a2 = 0, o2 = n2 - s2; a2 < o2; a2 += 16383) i2.push((function(e3, t3, n3) {
      for (var s3, i3 = [], a3 = t3; a3 < n3; a3 += 3) i3.push(r[(s3 = (e3[a3] << 16 & 16711680) + (e3[a3 + 1] << 8 & 65280) + (255 & e3[a3 + 2])) >> 18 & 63] + r[s3 >> 12 & 63] + r[s3 >> 6 & 63] + r[63 & s3]);
      return i3.join("");
    })(e2, a2, a2 + 16383 > o2 ? o2 : a2 + 16383));
    return 1 === s2 ? i2.push(r[(t2 = e2[n2 - 1]) >> 2] + r[t2 << 4 & 63] + "==") : 2 === s2 && i2.push(r[(t2 = (e2[n2 - 2] << 8) + e2[n2 - 1]) >> 10] + r[t2 >> 4 & 63] + r[t2 << 2 & 63] + "="), i2.join("");
  };
  for (var r = [], n = [], s = "undefined" != typeof Uint8Array ? Uint8Array : Array, i = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/", a = 0, o = i.length; a < o; ++a) r[a] = i[a], n[i.charCodeAt(a)] = a;
  function l(e2) {
    var t2 = e2.length;
    if (t2 % 4 > 0) throw Error("Invalid string. Length must be a multiple of 4");
    var r2 = e2.indexOf("=");
    -1 === r2 && (r2 = t2);
    var n2 = r2 === t2 ? 0 : 4 - r2 % 4;
    return [r2, n2];
  }
  n["-".charCodeAt(0)] = 62, n["_".charCodeAt(0)] = 63;
}, 2957: function(e, t, r) {
  "use strict";
  var n = r(9196), s = r(8848), i = "function" == typeof Symbol && "function" == typeof Symbol.for ? /* @__PURE__ */ Symbol.for("nodejs.util.inspect.custom") : null;
  function a(e2) {
    if (e2 > 2147483647) throw RangeError('The value "' + e2 + '" is invalid for option "size"');
    var t2 = new Uint8Array(e2);
    return Object.setPrototypeOf(t2, o.prototype), t2;
  }
  function o(e2, t2, r2) {
    if ("number" == typeof e2) {
      if ("string" == typeof t2) throw TypeError('The "string" argument must be of type string. Received type number');
      return u(e2);
    }
    return l(e2, t2, r2);
  }
  function l(e2, t2, r2) {
    if ("string" == typeof e2) return (function(e3, t3) {
      if (("string" != typeof t3 || "" === t3) && (t3 = "utf8"), !o.isEncoding(t3)) throw TypeError("Unknown encoding: " + t3);
      var r3 = 0 | p(e3, t3), n3 = a(r3), s3 = n3.write(e3, t3);
      return s3 !== r3 && (n3 = n3.slice(0, s3)), n3;
    })(e2, t2);
    if (ArrayBuffer.isView(e2)) return (function(e3) {
      if (j(e3, Uint8Array)) {
        var t3 = new Uint8Array(e3);
        return d(t3.buffer, t3.byteOffset, t3.byteLength);
      }
      return h(e3);
    })(e2);
    if (null == e2) throw TypeError("The first argument must be one of type string, Buffer, ArrayBuffer, Array, or Array-like Object. Received type " + typeof e2);
    if (j(e2, ArrayBuffer) || e2 && j(e2.buffer, ArrayBuffer) || "undefined" != typeof SharedArrayBuffer && (j(e2, SharedArrayBuffer) || e2 && j(e2.buffer, SharedArrayBuffer))) return d(e2, t2, r2);
    if ("number" == typeof e2) throw TypeError('The "value" argument must not be of type number. Received type number');
    var n2 = e2.valueOf && e2.valueOf();
    if (null != n2 && n2 !== e2) return o.from(n2, t2, r2);
    var s2 = (function(e3) {
      if (o.isBuffer(e3)) {
        var t3, r3 = 0 | f(e3.length), n3 = a(r3);
        return 0 === n3.length || e3.copy(n3, 0, 0, r3), n3;
      }
      return void 0 !== e3.length ? "number" != typeof e3.length || (t3 = e3.length) != t3 ? a(0) : h(e3) : "Buffer" === e3.type && Array.isArray(e3.data) ? h(e3.data) : void 0;
    })(e2);
    if (s2) return s2;
    if ("undefined" != typeof Symbol && null != Symbol.toPrimitive && "function" == typeof e2[Symbol.toPrimitive]) return o.from(e2[Symbol.toPrimitive]("string"), t2, r2);
    throw TypeError("The first argument must be one of type string, Buffer, ArrayBuffer, Array, or Array-like Object. Received type " + typeof e2);
  }
  function c(e2) {
    if ("number" != typeof e2) throw TypeError('"size" argument must be of type number');
    if (e2 < 0) throw RangeError('The value "' + e2 + '" is invalid for option "size"');
  }
  function u(e2) {
    return c(e2), a(e2 < 0 ? 0 : 0 | f(e2));
  }
  function h(e2) {
    for (var t2 = e2.length < 0 ? 0 : 0 | f(e2.length), r2 = a(t2), n2 = 0; n2 < t2; n2 += 1) r2[n2] = 255 & e2[n2];
    return r2;
  }
  function d(e2, t2, r2) {
    var n2;
    if (t2 < 0 || e2.byteLength < t2) throw RangeError('"offset" is outside of buffer bounds');
    if (e2.byteLength < t2 + (r2 || 0)) throw RangeError('"length" is outside of buffer bounds');
    return Object.setPrototypeOf(n2 = void 0 === t2 && void 0 === r2 ? new Uint8Array(e2) : void 0 === r2 ? new Uint8Array(e2, t2) : new Uint8Array(e2, t2, r2), o.prototype), n2;
  }
  function f(e2) {
    if (e2 >= 2147483647) throw RangeError("Attempt to allocate Buffer larger than maximum size: 0x7fffffff bytes");
    return 0 | e2;
  }
  function p(e2, t2) {
    if (o.isBuffer(e2)) return e2.length;
    if (ArrayBuffer.isView(e2) || j(e2, ArrayBuffer)) return e2.byteLength;
    if ("string" != typeof e2) throw TypeError('The "string" argument must be one of type string, Buffer, or ArrayBuffer. Received type ' + typeof e2);
    var r2 = e2.length, n2 = arguments.length > 2 && true === arguments[2];
    if (!n2 && 0 === r2) return 0;
    for (var s2 = false; ; ) switch (t2) {
      case "ascii":
      case "latin1":
      case "binary":
        return r2;
      case "utf8":
      case "utf-8":
        return O(e2).length;
      case "ucs2":
      case "ucs-2":
      case "utf16le":
      case "utf-16le":
        return 2 * r2;
      case "hex":
        return r2 >>> 1;
      case "base64":
        return _(e2).length;
      default:
        if (s2) return n2 ? -1 : O(e2).length;
        t2 = ("" + t2).toLowerCase(), s2 = true;
    }
  }
  function g(e2, t2, r2) {
    var s2, i2, a2 = false;
    if ((void 0 === t2 || t2 < 0) && (t2 = 0), t2 > this.length || ((void 0 === r2 || r2 > this.length) && (r2 = this.length), r2 <= 0 || (r2 >>>= 0) <= (t2 >>>= 0))) return "";
    for (e2 || (e2 = "utf8"); ; ) switch (e2) {
      case "hex":
        return (function(e3, t3, r3) {
          var n2 = e3.length;
          (!t3 || t3 < 0) && (t3 = 0), (!r3 || r3 < 0 || r3 > n2) && (r3 = n2);
          for (var s3 = "", i3 = t3; i3 < r3; ++i3) s3 += R[e3[i3]];
          return s3;
        })(this, t2, r2);
      case "utf8":
      case "utf-8":
        return v(this, t2, r2);
      case "ascii":
        return (function(e3, t3, r3) {
          var n2 = "";
          r3 = Math.min(e3.length, r3);
          for (var s3 = t3; s3 < r3; ++s3) n2 += String.fromCharCode(127 & e3[s3]);
          return n2;
        })(this, t2, r2);
      case "latin1":
      case "binary":
        return (function(e3, t3, r3) {
          var n2 = "";
          r3 = Math.min(e3.length, r3);
          for (var s3 = t3; s3 < r3; ++s3) n2 += String.fromCharCode(e3[s3]);
          return n2;
        })(this, t2, r2);
      case "base64":
        return s2 = t2, i2 = r2, 0 === s2 && i2 === this.length ? n.fromByteArray(this) : n.fromByteArray(this.slice(s2, i2));
      case "ucs2":
      case "ucs-2":
      case "utf16le":
      case "utf-16le":
        return (function(e3, t3, r3) {
          for (var n2 = e3.slice(t3, r3), s3 = "", i3 = 0; i3 < n2.length - 1; i3 += 2) s3 += String.fromCharCode(n2[i3] + 256 * n2[i3 + 1]);
          return s3;
        })(this, t2, r2);
      default:
        if (a2) throw TypeError("Unknown encoding: " + e2);
        e2 = (e2 + "").toLowerCase(), a2 = true;
    }
  }
  function m(e2, t2, r2) {
    var n2 = e2[t2];
    e2[t2] = e2[r2], e2[r2] = n2;
  }
  function y(e2, t2, r2, n2, s2) {
    var i2;
    if (0 === e2.length) return -1;
    if ("string" == typeof r2 ? (n2 = r2, r2 = 0) : r2 > 2147483647 ? r2 = 2147483647 : r2 < -2147483648 && (r2 = -2147483648), (i2 = r2 = +r2) != i2 && (r2 = s2 ? 0 : e2.length - 1), r2 < 0 && (r2 = e2.length + r2), r2 >= e2.length) {
      if (s2) return -1;
      r2 = e2.length - 1;
    } else if (r2 < 0) {
      if (!s2) return -1;
      r2 = 0;
    }
    if ("string" == typeof t2 && (t2 = o.from(t2, n2)), o.isBuffer(t2)) return 0 === t2.length ? -1 : b(e2, t2, r2, n2, s2);
    if ("number" == typeof t2) return (t2 &= 255, "function" == typeof Uint8Array.prototype.indexOf) ? s2 ? Uint8Array.prototype.indexOf.call(e2, t2, r2) : Uint8Array.prototype.lastIndexOf.call(e2, t2, r2) : b(e2, [t2], r2, n2, s2);
    throw TypeError("val must be string, number or Buffer");
  }
  function b(e2, t2, r2, n2, s2) {
    var i2, a2 = 1, o2 = e2.length, l2 = t2.length;
    if (void 0 !== n2 && ("ucs2" === (n2 = String(n2).toLowerCase()) || "ucs-2" === n2 || "utf16le" === n2 || "utf-16le" === n2)) {
      if (e2.length < 2 || t2.length < 2) return -1;
      a2 = 2, o2 /= 2, l2 /= 2, r2 /= 2;
    }
    function c2(e3, t3) {
      return 1 === a2 ? e3[t3] : e3.readUInt16BE(t3 * a2);
    }
    if (s2) {
      var u2 = -1;
      for (i2 = r2; i2 < o2; i2++) if (c2(e2, i2) === c2(t2, -1 === u2 ? 0 : i2 - u2)) {
        if (-1 === u2 && (u2 = i2), i2 - u2 + 1 === l2) return u2 * a2;
      } else -1 !== u2 && (i2 -= i2 - u2), u2 = -1;
    } else for (r2 + l2 > o2 && (r2 = o2 - l2), i2 = r2; i2 >= 0; i2--) {
      for (var h2 = true, d2 = 0; d2 < l2; d2++) if (c2(e2, i2 + d2) !== c2(t2, d2)) {
        h2 = false;
        break;
      }
      if (h2) return i2;
    }
    return -1;
  }
  function v(e2, t2, r2) {
    r2 = Math.min(e2.length, r2);
    for (var n2 = [], s2 = t2; s2 < r2; ) {
      var i2, a2, o2, l2, c2 = e2[s2], u2 = null, h2 = c2 > 239 ? 4 : c2 > 223 ? 3 : c2 > 191 ? 2 : 1;
      if (s2 + h2 <= r2) switch (h2) {
        case 1:
          c2 < 128 && (u2 = c2);
          break;
        case 2:
          (192 & (i2 = e2[s2 + 1])) == 128 && (l2 = (31 & c2) << 6 | 63 & i2) > 127 && (u2 = l2);
          break;
        case 3:
          i2 = e2[s2 + 1], a2 = e2[s2 + 2], (192 & i2) == 128 && (192 & a2) == 128 && (l2 = (15 & c2) << 12 | (63 & i2) << 6 | 63 & a2) > 2047 && (l2 < 55296 || l2 > 57343) && (u2 = l2);
          break;
        case 4:
          i2 = e2[s2 + 1], a2 = e2[s2 + 2], o2 = e2[s2 + 3], (192 & i2) == 128 && (192 & a2) == 128 && (192 & o2) == 128 && (l2 = (15 & c2) << 18 | (63 & i2) << 12 | (63 & a2) << 6 | 63 & o2) > 65535 && l2 < 1114112 && (u2 = l2);
      }
      null === u2 ? (u2 = 65533, h2 = 1) : u2 > 65535 && (u2 -= 65536, n2.push(u2 >>> 10 & 1023 | 55296), u2 = 56320 | 1023 & u2), n2.push(u2), s2 += h2;
    }
    return (function(e3) {
      var t3 = e3.length;
      if (t3 <= 4096) return String.fromCharCode.apply(String, e3);
      for (var r3 = "", n3 = 0; n3 < t3; ) r3 += String.fromCharCode.apply(String, e3.slice(n3, n3 += 4096));
      return r3;
    })(n2);
  }
  function w(e2, t2, r2) {
    if (e2 % 1 != 0 || e2 < 0) throw RangeError("offset is not uint");
    if (e2 + t2 > r2) throw RangeError("Trying to access beyond buffer length");
  }
  function k(e2, t2, r2, n2, s2, i2) {
    if (!o.isBuffer(e2)) throw TypeError('"buffer" argument must be a Buffer instance');
    if (t2 > s2 || t2 < i2) throw RangeError('"value" argument is out of bounds');
    if (r2 + n2 > e2.length) throw RangeError("Index out of range");
  }
  function E(e2, t2, r2, n2, s2, i2) {
    if (r2 + n2 > e2.length || r2 < 0) throw RangeError("Index out of range");
  }
  function S(e2, t2, r2, n2, i2) {
    return t2 = +t2, r2 >>>= 0, i2 || E(e2, t2, r2, 4, 34028234663852886e22, -34028234663852886e22), s.write(e2, t2, r2, n2, 23, 4), r2 + 4;
  }
  function T(e2, t2, r2, n2, i2) {
    return t2 = +t2, r2 >>>= 0, i2 || E(e2, t2, r2, 8, 17976931348623157e292, -17976931348623157e292), s.write(e2, t2, r2, n2, 52, 8), r2 + 8;
  }
  t.lW = o, t.h2 = 50, o.TYPED_ARRAY_SUPPORT = (function() {
    try {
      var e2 = new Uint8Array(1), t2 = { foo: function() {
        return 42;
      } };
      return Object.setPrototypeOf(t2, Uint8Array.prototype), Object.setPrototypeOf(e2, t2), 42 === e2.foo();
    } catch (e3) {
      return false;
    }
  })(), o.TYPED_ARRAY_SUPPORT || "undefined" == typeof console || "function" != typeof console.error || console.error("This browser lacks typed array (Uint8Array) support which is required by `buffer` v5.x. Use `buffer` v4.x if you require old browser support."), Object.defineProperty(o.prototype, "parent", { enumerable: true, get: function() {
    if (o.isBuffer(this)) return this.buffer;
  } }), Object.defineProperty(o.prototype, "offset", { enumerable: true, get: function() {
    if (o.isBuffer(this)) return this.byteOffset;
  } }), o.poolSize = 8192, o.from = function(e2, t2, r2) {
    return l(e2, t2, r2);
  }, Object.setPrototypeOf(o.prototype, Uint8Array.prototype), Object.setPrototypeOf(o, Uint8Array), o.alloc = function(e2, t2, r2) {
    return (c(e2), e2 <= 0) ? a(e2) : void 0 !== t2 ? "string" == typeof r2 ? a(e2).fill(t2, r2) : a(e2).fill(t2) : a(e2);
  }, o.allocUnsafe = function(e2) {
    return u(e2);
  }, o.allocUnsafeSlow = function(e2) {
    return u(e2);
  }, o.isBuffer = function(e2) {
    return null != e2 && true === e2._isBuffer && e2 !== o.prototype;
  }, o.compare = function(e2, t2) {
    if (j(e2, Uint8Array) && (e2 = o.from(e2, e2.offset, e2.byteLength)), j(t2, Uint8Array) && (t2 = o.from(t2, t2.offset, t2.byteLength)), !o.isBuffer(e2) || !o.isBuffer(t2)) throw TypeError('The "buf1", "buf2" arguments must be one of type Buffer or Uint8Array');
    if (e2 === t2) return 0;
    for (var r2 = e2.length, n2 = t2.length, s2 = 0, i2 = Math.min(r2, n2); s2 < i2; ++s2) if (e2[s2] !== t2[s2]) {
      r2 = e2[s2], n2 = t2[s2];
      break;
    }
    return r2 < n2 ? -1 : n2 < r2 ? 1 : 0;
  }, o.isEncoding = function(e2) {
    switch (String(e2).toLowerCase()) {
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
  }, o.concat = function(e2, t2) {
    if (!Array.isArray(e2)) throw TypeError('"list" argument must be an Array of Buffers');
    if (0 === e2.length) return o.alloc(0);
    if (void 0 === t2) for (r2 = 0, t2 = 0; r2 < e2.length; ++r2) t2 += e2[r2].length;
    var r2, n2 = o.allocUnsafe(t2), s2 = 0;
    for (r2 = 0; r2 < e2.length; ++r2) {
      var i2 = e2[r2];
      if (j(i2, Uint8Array)) s2 + i2.length > n2.length ? o.from(i2).copy(n2, s2) : Uint8Array.prototype.set.call(n2, i2, s2);
      else if (o.isBuffer(i2)) i2.copy(n2, s2);
      else throw TypeError('"list" argument must be an Array of Buffers');
      s2 += i2.length;
    }
    return n2;
  }, o.byteLength = p, o.prototype._isBuffer = true, o.prototype.swap16 = function() {
    var e2 = this.length;
    if (e2 % 2 != 0) throw RangeError("Buffer size must be a multiple of 16-bits");
    for (var t2 = 0; t2 < e2; t2 += 2) m(this, t2, t2 + 1);
    return this;
  }, o.prototype.swap32 = function() {
    var e2 = this.length;
    if (e2 % 4 != 0) throw RangeError("Buffer size must be a multiple of 32-bits");
    for (var t2 = 0; t2 < e2; t2 += 4) m(this, t2, t2 + 3), m(this, t2 + 1, t2 + 2);
    return this;
  }, o.prototype.swap64 = function() {
    var e2 = this.length;
    if (e2 % 8 != 0) throw RangeError("Buffer size must be a multiple of 64-bits");
    for (var t2 = 0; t2 < e2; t2 += 8) m(this, t2, t2 + 7), m(this, t2 + 1, t2 + 6), m(this, t2 + 2, t2 + 5), m(this, t2 + 3, t2 + 4);
    return this;
  }, o.prototype.toString = function() {
    var e2 = this.length;
    return 0 === e2 ? "" : 0 == arguments.length ? v(this, 0, e2) : g.apply(this, arguments);
  }, o.prototype.toLocaleString = o.prototype.toString, o.prototype.equals = function(e2) {
    if (!o.isBuffer(e2)) throw TypeError("Argument must be a Buffer");
    return this === e2 || 0 === o.compare(this, e2);
  }, o.prototype.inspect = function() {
    var e2 = "", r2 = t.h2;
    return e2 = this.toString("hex", 0, r2).replace(/(.{2})/g, "$1 ").trim(), this.length > r2 && (e2 += " ... "), "<Buffer " + e2 + ">";
  }, i && (o.prototype[i] = o.prototype.inspect), o.prototype.compare = function(e2, t2, r2, n2, s2) {
    if (j(e2, Uint8Array) && (e2 = o.from(e2, e2.offset, e2.byteLength)), !o.isBuffer(e2)) throw TypeError('The "target" argument must be one of type Buffer or Uint8Array. Received type ' + typeof e2);
    if (void 0 === t2 && (t2 = 0), void 0 === r2 && (r2 = e2 ? e2.length : 0), void 0 === n2 && (n2 = 0), void 0 === s2 && (s2 = this.length), t2 < 0 || r2 > e2.length || n2 < 0 || s2 > this.length) throw RangeError("out of range index");
    if (n2 >= s2 && t2 >= r2) return 0;
    if (n2 >= s2) return -1;
    if (t2 >= r2) return 1;
    if (t2 >>>= 0, r2 >>>= 0, n2 >>>= 0, s2 >>>= 0, this === e2) return 0;
    for (var i2 = s2 - n2, a2 = r2 - t2, l2 = Math.min(i2, a2), c2 = this.slice(n2, s2), u2 = e2.slice(t2, r2), h2 = 0; h2 < l2; ++h2) if (c2[h2] !== u2[h2]) {
      i2 = c2[h2], a2 = u2[h2];
      break;
    }
    return i2 < a2 ? -1 : a2 < i2 ? 1 : 0;
  }, o.prototype.includes = function(e2, t2, r2) {
    return -1 !== this.indexOf(e2, t2, r2);
  }, o.prototype.indexOf = function(e2, t2, r2) {
    return y(this, e2, t2, r2, true);
  }, o.prototype.lastIndexOf = function(e2, t2, r2) {
    return y(this, e2, t2, r2, false);
  }, o.prototype.write = function(e2, t2, r2, n2) {
    if (void 0 === t2) n2 = "utf8", r2 = this.length, t2 = 0;
    else if (void 0 === r2 && "string" == typeof t2) n2 = t2, r2 = this.length, t2 = 0;
    else if (isFinite(t2)) t2 >>>= 0, isFinite(r2) ? (r2 >>>= 0, void 0 === n2 && (n2 = "utf8")) : (n2 = r2, r2 = void 0);
    else throw Error("Buffer.write(string, encoding, offset[, length]) is no longer supported");
    var s2, i2, a2, o2, l2, c2, u2, h2, d2 = this.length - t2;
    if ((void 0 === r2 || r2 > d2) && (r2 = d2), e2.length > 0 && (r2 < 0 || t2 < 0) || t2 > this.length) throw RangeError("Attempt to write outside buffer bounds");
    n2 || (n2 = "utf8");
    for (var f2 = false; ; ) switch (n2) {
      case "hex":
        return (function(e3, t3, r3, n3) {
          r3 = Number(r3) || 0;
          var s3 = e3.length - r3;
          n3 ? (n3 = Number(n3)) > s3 && (n3 = s3) : n3 = s3;
          var i3 = t3.length;
          n3 > i3 / 2 && (n3 = i3 / 2);
          for (var a3 = 0; a3 < n3; ++a3) {
            var o3 = parseInt(t3.substr(2 * a3, 2), 16);
            if (o3 != o3) break;
            e3[r3 + a3] = o3;
          }
          return a3;
        })(this, e2, t2, r2);
      case "utf8":
      case "utf-8":
        return s2 = t2, i2 = r2, C(O(e2, this.length - s2), this, s2, i2);
      case "ascii":
      case "latin1":
      case "binary":
        return a2 = t2, o2 = r2, C((function(e3) {
          for (var t3 = [], r3 = 0; r3 < e3.length; ++r3) t3.push(255 & e3.charCodeAt(r3));
          return t3;
        })(e2), this, a2, o2);
      case "base64":
        return l2 = t2, c2 = r2, C(_(e2), this, l2, c2);
      case "ucs2":
      case "ucs-2":
      case "utf16le":
      case "utf-16le":
        return u2 = t2, h2 = r2, C((function(e3, t3) {
          for (var r3, n3, s3 = [], i3 = 0; i3 < e3.length && !((t3 -= 2) < 0); ++i3) n3 = (r3 = e3.charCodeAt(i3)) >> 8, s3.push(r3 % 256), s3.push(n3);
          return s3;
        })(e2, this.length - u2), this, u2, h2);
      default:
        if (f2) throw TypeError("Unknown encoding: " + n2);
        n2 = ("" + n2).toLowerCase(), f2 = true;
    }
  }, o.prototype.toJSON = function() {
    return { type: "Buffer", data: Array.prototype.slice.call(this._arr || this, 0) };
  }, o.prototype.slice = function(e2, t2) {
    var r2 = this.length;
    e2 = ~~e2, t2 = void 0 === t2 ? r2 : ~~t2, e2 < 0 ? (e2 += r2) < 0 && (e2 = 0) : e2 > r2 && (e2 = r2), t2 < 0 ? (t2 += r2) < 0 && (t2 = 0) : t2 > r2 && (t2 = r2), t2 < e2 && (t2 = e2);
    var n2 = this.subarray(e2, t2);
    return Object.setPrototypeOf(n2, o.prototype), n2;
  }, o.prototype.readUintLE = o.prototype.readUIntLE = function(e2, t2, r2) {
    e2 >>>= 0, t2 >>>= 0, r2 || w(e2, t2, this.length);
    for (var n2 = this[e2], s2 = 1, i2 = 0; ++i2 < t2 && (s2 *= 256); ) n2 += this[e2 + i2] * s2;
    return n2;
  }, o.prototype.readUintBE = o.prototype.readUIntBE = function(e2, t2, r2) {
    e2 >>>= 0, t2 >>>= 0, r2 || w(e2, t2, this.length);
    for (var n2 = this[e2 + --t2], s2 = 1; t2 > 0 && (s2 *= 256); ) n2 += this[e2 + --t2] * s2;
    return n2;
  }, o.prototype.readUint8 = o.prototype.readUInt8 = function(e2, t2) {
    return e2 >>>= 0, t2 || w(e2, 1, this.length), this[e2];
  }, o.prototype.readUint16LE = o.prototype.readUInt16LE = function(e2, t2) {
    return e2 >>>= 0, t2 || w(e2, 2, this.length), this[e2] | this[e2 + 1] << 8;
  }, o.prototype.readUint16BE = o.prototype.readUInt16BE = function(e2, t2) {
    return e2 >>>= 0, t2 || w(e2, 2, this.length), this[e2] << 8 | this[e2 + 1];
  }, o.prototype.readUint32LE = o.prototype.readUInt32LE = function(e2, t2) {
    return e2 >>>= 0, t2 || w(e2, 4, this.length), (this[e2] | this[e2 + 1] << 8 | this[e2 + 2] << 16) + 16777216 * this[e2 + 3];
  }, o.prototype.readUint32BE = o.prototype.readUInt32BE = function(e2, t2) {
    return e2 >>>= 0, t2 || w(e2, 4, this.length), 16777216 * this[e2] + (this[e2 + 1] << 16 | this[e2 + 2] << 8 | this[e2 + 3]);
  }, o.prototype.readIntLE = function(e2, t2, r2) {
    e2 >>>= 0, t2 >>>= 0, r2 || w(e2, t2, this.length);
    for (var n2 = this[e2], s2 = 1, i2 = 0; ++i2 < t2 && (s2 *= 256); ) n2 += this[e2 + i2] * s2;
    return n2 >= (s2 *= 128) && (n2 -= Math.pow(2, 8 * t2)), n2;
  }, o.prototype.readIntBE = function(e2, t2, r2) {
    e2 >>>= 0, t2 >>>= 0, r2 || w(e2, t2, this.length);
    for (var n2 = t2, s2 = 1, i2 = this[e2 + --n2]; n2 > 0 && (s2 *= 256); ) i2 += this[e2 + --n2] * s2;
    return i2 >= (s2 *= 128) && (i2 -= Math.pow(2, 8 * t2)), i2;
  }, o.prototype.readInt8 = function(e2, t2) {
    return (e2 >>>= 0, t2 || w(e2, 1, this.length), 128 & this[e2]) ? -((255 - this[e2] + 1) * 1) : this[e2];
  }, o.prototype.readInt16LE = function(e2, t2) {
    e2 >>>= 0, t2 || w(e2, 2, this.length);
    var r2 = this[e2] | this[e2 + 1] << 8;
    return 32768 & r2 ? 4294901760 | r2 : r2;
  }, o.prototype.readInt16BE = function(e2, t2) {
    e2 >>>= 0, t2 || w(e2, 2, this.length);
    var r2 = this[e2 + 1] | this[e2] << 8;
    return 32768 & r2 ? 4294901760 | r2 : r2;
  }, o.prototype.readInt32LE = function(e2, t2) {
    return e2 >>>= 0, t2 || w(e2, 4, this.length), this[e2] | this[e2 + 1] << 8 | this[e2 + 2] << 16 | this[e2 + 3] << 24;
  }, o.prototype.readInt32BE = function(e2, t2) {
    return e2 >>>= 0, t2 || w(e2, 4, this.length), this[e2] << 24 | this[e2 + 1] << 16 | this[e2 + 2] << 8 | this[e2 + 3];
  }, o.prototype.readFloatLE = function(e2, t2) {
    return e2 >>>= 0, t2 || w(e2, 4, this.length), s.read(this, e2, true, 23, 4);
  }, o.prototype.readFloatBE = function(e2, t2) {
    return e2 >>>= 0, t2 || w(e2, 4, this.length), s.read(this, e2, false, 23, 4);
  }, o.prototype.readDoubleLE = function(e2, t2) {
    return e2 >>>= 0, t2 || w(e2, 8, this.length), s.read(this, e2, true, 52, 8);
  }, o.prototype.readDoubleBE = function(e2, t2) {
    return e2 >>>= 0, t2 || w(e2, 8, this.length), s.read(this, e2, false, 52, 8);
  }, o.prototype.writeUintLE = o.prototype.writeUIntLE = function(e2, t2, r2, n2) {
    if (e2 = +e2, t2 >>>= 0, r2 >>>= 0, !n2) {
      var s2 = Math.pow(2, 8 * r2) - 1;
      k(this, e2, t2, r2, s2, 0);
    }
    var i2 = 1, a2 = 0;
    for (this[t2] = 255 & e2; ++a2 < r2 && (i2 *= 256); ) this[t2 + a2] = e2 / i2 & 255;
    return t2 + r2;
  }, o.prototype.writeUintBE = o.prototype.writeUIntBE = function(e2, t2, r2, n2) {
    if (e2 = +e2, t2 >>>= 0, r2 >>>= 0, !n2) {
      var s2 = Math.pow(2, 8 * r2) - 1;
      k(this, e2, t2, r2, s2, 0);
    }
    var i2 = r2 - 1, a2 = 1;
    for (this[t2 + i2] = 255 & e2; --i2 >= 0 && (a2 *= 256); ) this[t2 + i2] = e2 / a2 & 255;
    return t2 + r2;
  }, o.prototype.writeUint8 = o.prototype.writeUInt8 = function(e2, t2, r2) {
    return e2 = +e2, t2 >>>= 0, r2 || k(this, e2, t2, 1, 255, 0), this[t2] = 255 & e2, t2 + 1;
  }, o.prototype.writeUint16LE = o.prototype.writeUInt16LE = function(e2, t2, r2) {
    return e2 = +e2, t2 >>>= 0, r2 || k(this, e2, t2, 2, 65535, 0), this[t2] = 255 & e2, this[t2 + 1] = e2 >>> 8, t2 + 2;
  }, o.prototype.writeUint16BE = o.prototype.writeUInt16BE = function(e2, t2, r2) {
    return e2 = +e2, t2 >>>= 0, r2 || k(this, e2, t2, 2, 65535, 0), this[t2] = e2 >>> 8, this[t2 + 1] = 255 & e2, t2 + 2;
  }, o.prototype.writeUint32LE = o.prototype.writeUInt32LE = function(e2, t2, r2) {
    return e2 = +e2, t2 >>>= 0, r2 || k(this, e2, t2, 4, 4294967295, 0), this[t2 + 3] = e2 >>> 24, this[t2 + 2] = e2 >>> 16, this[t2 + 1] = e2 >>> 8, this[t2] = 255 & e2, t2 + 4;
  }, o.prototype.writeUint32BE = o.prototype.writeUInt32BE = function(e2, t2, r2) {
    return e2 = +e2, t2 >>>= 0, r2 || k(this, e2, t2, 4, 4294967295, 0), this[t2] = e2 >>> 24, this[t2 + 1] = e2 >>> 16, this[t2 + 2] = e2 >>> 8, this[t2 + 3] = 255 & e2, t2 + 4;
  }, o.prototype.writeIntLE = function(e2, t2, r2, n2) {
    if (e2 = +e2, t2 >>>= 0, !n2) {
      var s2 = Math.pow(2, 8 * r2 - 1);
      k(this, e2, t2, r2, s2 - 1, -s2);
    }
    var i2 = 0, a2 = 1, o2 = 0;
    for (this[t2] = 255 & e2; ++i2 < r2 && (a2 *= 256); ) e2 < 0 && 0 === o2 && 0 !== this[t2 + i2 - 1] && (o2 = 1), this[t2 + i2] = (e2 / a2 >> 0) - o2 & 255;
    return t2 + r2;
  }, o.prototype.writeIntBE = function(e2, t2, r2, n2) {
    if (e2 = +e2, t2 >>>= 0, !n2) {
      var s2 = Math.pow(2, 8 * r2 - 1);
      k(this, e2, t2, r2, s2 - 1, -s2);
    }
    var i2 = r2 - 1, a2 = 1, o2 = 0;
    for (this[t2 + i2] = 255 & e2; --i2 >= 0 && (a2 *= 256); ) e2 < 0 && 0 === o2 && 0 !== this[t2 + i2 + 1] && (o2 = 1), this[t2 + i2] = (e2 / a2 >> 0) - o2 & 255;
    return t2 + r2;
  }, o.prototype.writeInt8 = function(e2, t2, r2) {
    return e2 = +e2, t2 >>>= 0, r2 || k(this, e2, t2, 1, 127, -128), e2 < 0 && (e2 = 255 + e2 + 1), this[t2] = 255 & e2, t2 + 1;
  }, o.prototype.writeInt16LE = function(e2, t2, r2) {
    return e2 = +e2, t2 >>>= 0, r2 || k(this, e2, t2, 2, 32767, -32768), this[t2] = 255 & e2, this[t2 + 1] = e2 >>> 8, t2 + 2;
  }, o.prototype.writeInt16BE = function(e2, t2, r2) {
    return e2 = +e2, t2 >>>= 0, r2 || k(this, e2, t2, 2, 32767, -32768), this[t2] = e2 >>> 8, this[t2 + 1] = 255 & e2, t2 + 2;
  }, o.prototype.writeInt32LE = function(e2, t2, r2) {
    return e2 = +e2, t2 >>>= 0, r2 || k(this, e2, t2, 4, 2147483647, -2147483648), this[t2] = 255 & e2, this[t2 + 1] = e2 >>> 8, this[t2 + 2] = e2 >>> 16, this[t2 + 3] = e2 >>> 24, t2 + 4;
  }, o.prototype.writeInt32BE = function(e2, t2, r2) {
    return e2 = +e2, t2 >>>= 0, r2 || k(this, e2, t2, 4, 2147483647, -2147483648), e2 < 0 && (e2 = 4294967295 + e2 + 1), this[t2] = e2 >>> 24, this[t2 + 1] = e2 >>> 16, this[t2 + 2] = e2 >>> 8, this[t2 + 3] = 255 & e2, t2 + 4;
  }, o.prototype.writeFloatLE = function(e2, t2, r2) {
    return S(this, e2, t2, true, r2);
  }, o.prototype.writeFloatBE = function(e2, t2, r2) {
    return S(this, e2, t2, false, r2);
  }, o.prototype.writeDoubleLE = function(e2, t2, r2) {
    return T(this, e2, t2, true, r2);
  }, o.prototype.writeDoubleBE = function(e2, t2, r2) {
    return T(this, e2, t2, false, r2);
  }, o.prototype.copy = function(e2, t2, r2, n2) {
    if (!o.isBuffer(e2)) throw TypeError("argument should be a Buffer");
    if (r2 || (r2 = 0), n2 || 0 === n2 || (n2 = this.length), t2 >= e2.length && (t2 = e2.length), t2 || (t2 = 0), n2 > 0 && n2 < r2 && (n2 = r2), n2 === r2 || 0 === e2.length || 0 === this.length) return 0;
    if (t2 < 0) throw RangeError("targetStart out of bounds");
    if (r2 < 0 || r2 >= this.length) throw RangeError("Index out of range");
    if (n2 < 0) throw RangeError("sourceEnd out of bounds");
    n2 > this.length && (n2 = this.length), e2.length - t2 < n2 - r2 && (n2 = e2.length - t2 + r2);
    var s2 = n2 - r2;
    return this === e2 && "function" == typeof Uint8Array.prototype.copyWithin ? this.copyWithin(t2, r2, n2) : Uint8Array.prototype.set.call(e2, this.subarray(r2, n2), t2), s2;
  }, o.prototype.fill = function(e2, t2, r2, n2) {
    if ("string" == typeof e2) {
      if ("string" == typeof t2 ? (n2 = t2, t2 = 0, r2 = this.length) : "string" == typeof r2 && (n2 = r2, r2 = this.length), void 0 !== n2 && "string" != typeof n2) throw TypeError("encoding must be a string");
      if ("string" == typeof n2 && !o.isEncoding(n2)) throw TypeError("Unknown encoding: " + n2);
      if (1 === e2.length) {
        var s2, i2 = e2.charCodeAt(0);
        ("utf8" === n2 && i2 < 128 || "latin1" === n2) && (e2 = i2);
      }
    } else "number" == typeof e2 ? e2 &= 255 : "boolean" == typeof e2 && (e2 = Number(e2));
    if (t2 < 0 || this.length < t2 || this.length < r2) throw RangeError("Out of range index");
    if (r2 <= t2) return this;
    if (t2 >>>= 0, r2 = void 0 === r2 ? this.length : r2 >>> 0, e2 || (e2 = 0), "number" == typeof e2) for (s2 = t2; s2 < r2; ++s2) this[s2] = e2;
    else {
      var a2 = o.isBuffer(e2) ? e2 : o.from(e2, n2), l2 = a2.length;
      if (0 === l2) throw TypeError('The value "' + e2 + '" is invalid for argument "value"');
      for (s2 = 0; s2 < r2 - t2; ++s2) this[s2 + t2] = a2[s2 % l2];
    }
    return this;
  };
  var A = /[^+/0-9A-Za-z-_]/g;
  function O(e2, t2) {
    t2 = t2 || 1 / 0;
    for (var r2, n2 = e2.length, s2 = null, i2 = [], a2 = 0; a2 < n2; ++a2) {
      if ((r2 = e2.charCodeAt(a2)) > 55295 && r2 < 57344) {
        if (!s2) {
          if (r2 > 56319 || a2 + 1 === n2) {
            (t2 -= 3) > -1 && i2.push(239, 191, 189);
            continue;
          }
          s2 = r2;
          continue;
        }
        if (r2 < 56320) {
          (t2 -= 3) > -1 && i2.push(239, 191, 189), s2 = r2;
          continue;
        }
        r2 = (s2 - 55296 << 10 | r2 - 56320) + 65536;
      } else s2 && (t2 -= 3) > -1 && i2.push(239, 191, 189);
      if (s2 = null, r2 < 128) {
        if ((t2 -= 1) < 0) break;
        i2.push(r2);
      } else if (r2 < 2048) {
        if ((t2 -= 2) < 0) break;
        i2.push(r2 >> 6 | 192, 63 & r2 | 128);
      } else if (r2 < 65536) {
        if ((t2 -= 3) < 0) break;
        i2.push(r2 >> 12 | 224, r2 >> 6 & 63 | 128, 63 & r2 | 128);
      } else if (r2 < 1114112) {
        if ((t2 -= 4) < 0) break;
        i2.push(r2 >> 18 | 240, r2 >> 12 & 63 | 128, r2 >> 6 & 63 | 128, 63 & r2 | 128);
      } else throw Error("Invalid code point");
    }
    return i2;
  }
  function _(e2) {
    return n.toByteArray((function(e3) {
      if ((e3 = (e3 = e3.split("=")[0]).trim().replace(A, "")).length < 2) return "";
      for (; e3.length % 4 != 0; ) e3 += "=";
      return e3;
    })(e2));
  }
  function C(e2, t2, r2, n2) {
    for (var s2 = 0; s2 < n2 && !(s2 + r2 >= t2.length) && !(s2 >= e2.length); ++s2) t2[s2 + r2] = e2[s2];
    return s2;
  }
  function j(e2, t2) {
    return e2 instanceof t2 || null != e2 && null != e2.constructor && null != e2.constructor.name && e2.constructor.name === t2.name;
  }
  var R = (function() {
    for (var e2 = "0123456789abcdef", t2 = Array(256), r2 = 0; r2 < 16; ++r2) for (var n2 = 16 * r2, s2 = 0; s2 < 16; ++s2) t2[n2 + s2] = e2[r2] + e2[s2];
    return t2;
  })();
}, 7696: function(e, t) {
  "use strict";
  t.Qc = function(e2, t2) {
    let r2 = new o(), n2 = e2.length;
    if (n2 < 2) return r2;
    let s2 = (t2 == null ? void 0 : t2.decode) || u, i2 = 0;
    do {
      let t3 = (function(e3, t4, r3) {
        let n3 = e3.indexOf("=", t4);
        return n3 < r3 ? n3 : -1;
      })(e2, i2, n2);
      if (-1 === t3) break;
      let a2 = (function(e3, t4, r3) {
        let n3 = e3.indexOf(";", t4);
        return -1 === n3 ? r3 : n3;
      })(e2, i2, n2);
      if (t3 > a2) {
        i2 = e2.lastIndexOf(";", t3 - 1) + 1;
        continue;
      }
      let o2 = c(e2, i2, t3);
      void 0 === r2[o2] && (r2[o2] = s2(c(e2, t3 + 1, a2))), i2 = a2 + 1;
    } while (i2 < n2);
    return r2;
  }, t.qC = l, t.qC = l;
  let r = /^[\u0021-\u003A\u003C\u003E-\u007E]+$/, n = /^[\u0021-\u003A\u003C-\u007E]*$/, s = /^([.]?[a-z0-9]([a-z0-9-]{0,61}[a-z0-9])?)([.][a-z0-9]([a-z0-9-]{0,61}[a-z0-9])?)*$/i, i = /^[\u0020-\u003A\u003D-\u007E]*$/, a = Object.prototype.toString, o = (() => {
    let e2 = function() {
    };
    return e2.prototype = /* @__PURE__ */ Object.create(null), e2;
  })();
  function l(e2, t2, o2) {
    var _a;
    let l2 = "object" == typeof e2 ? e2 : __spreadProps(__spreadValues({}, o2), { name: e2, value: String(t2) }), c2 = ((_a = "object" == typeof t2 ? t2 : o2) == null ? void 0 : _a.encode) || encodeURIComponent;
    if (!r.test(l2.name)) throw TypeError(`argument name is invalid: ${l2.name}`);
    let u2 = l2.value ? c2(l2.value) : "";
    if (!n.test(u2)) throw TypeError(`argument val is invalid: ${l2.value}`);
    let h = l2.name + "=" + u2;
    if (void 0 !== l2.maxAge) {
      if (!Number.isInteger(l2.maxAge)) throw TypeError(`option maxAge is invalid: ${l2.maxAge}`);
      h += "; Max-Age=" + l2.maxAge;
    }
    if (l2.domain) {
      if (!s.test(l2.domain)) throw TypeError(`option domain is invalid: ${l2.domain}`);
      h += "; Domain=" + l2.domain;
    }
    if (l2.path) {
      if (!i.test(l2.path)) throw TypeError(`option path is invalid: ${l2.path}`);
      h += "; Path=" + l2.path;
    }
    if (l2.expires) {
      var d;
      if (d = l2.expires, "[object Date]" !== a.call(d) || !Number.isFinite(l2.expires.valueOf())) throw TypeError(`option expires is invalid: ${l2.expires}`);
      h += "; Expires=" + l2.expires.toUTCString();
    }
    if (l2.httpOnly && (h += "; HttpOnly"), l2.secure && (h += "; Secure"), l2.partitioned && (h += "; Partitioned"), l2.priority) switch ("string" == typeof l2.priority ? l2.priority.toLowerCase() : void 0) {
      case "low":
        h += "; Priority=Low";
        break;
      case "medium":
        h += "; Priority=Medium";
        break;
      case "high":
        h += "; Priority=High";
        break;
      default:
        throw TypeError(`option priority is invalid: ${l2.priority}`);
    }
    if (l2.sameSite) switch ("string" == typeof l2.sameSite ? l2.sameSite.toLowerCase() : l2.sameSite) {
      case true:
      case "strict":
        h += "; SameSite=Strict";
        break;
      case "lax":
        h += "; SameSite=Lax";
        break;
      case "none":
        h += "; SameSite=None";
        break;
      default:
        throw TypeError(`option sameSite is invalid: ${l2.sameSite}`);
    }
    return h;
  }
  function c(e2, t2, r2) {
    let n2 = t2, s2 = r2;
    do {
      let t3 = e2.charCodeAt(n2);
      if (32 !== t3 && 9 !== t3) break;
    } while (++n2 < s2);
    for (; s2 > n2; ) {
      let t3 = e2.charCodeAt(s2 - 1);
      if (32 !== t3 && 9 !== t3) break;
      s2--;
    }
    return e2.slice(n2, s2);
  }
  function u(e2) {
    if (-1 === e2.indexOf("%")) return e2;
    try {
      return decodeURIComponent(e2);
    } catch (t2) {
      return e2;
    }
  }
}, 8848: function(e, t) {
  t.read = function(e2, t2, r, n, s) {
    var i, a, o = 8 * s - n - 1, l = (1 << o) - 1, c = l >> 1, u = -7, h = r ? s - 1 : 0, d = r ? -1 : 1, f = e2[t2 + h];
    for (h += d, i = f & (1 << -u) - 1, f >>= -u, u += o; u > 0; i = 256 * i + e2[t2 + h], h += d, u -= 8) ;
    for (a = i & (1 << -u) - 1, i >>= -u, u += n; u > 0; a = 256 * a + e2[t2 + h], h += d, u -= 8) ;
    if (0 === i) i = 1 - c;
    else {
      if (i === l) return a ? NaN : 1 / 0 * (f ? -1 : 1);
      a += Math.pow(2, n), i -= c;
    }
    return (f ? -1 : 1) * a * Math.pow(2, i - n);
  }, t.write = function(e2, t2, r, n, s, i) {
    var a, o, l, c = 8 * i - s - 1, u = (1 << c) - 1, h = u >> 1, d = 23 === s ? 5960464477539062e-23 : 0, f = n ? 0 : i - 1, p = n ? 1 : -1, g = t2 < 0 || 0 === t2 && 1 / t2 < 0 ? 1 : 0;
    for (isNaN(t2 = Math.abs(t2)) || t2 === 1 / 0 ? (o = isNaN(t2) ? 1 : 0, a = u) : (a = Math.floor(Math.log(t2) / Math.LN2), t2 * (l = Math.pow(2, -a)) < 1 && (a--, l *= 2), a + h >= 1 ? t2 += d / l : t2 += d * Math.pow(2, 1 - h), t2 * l >= 2 && (a++, l /= 2), a + h >= u ? (o = 0, a = u) : a + h >= 1 ? (o = (t2 * l - 1) * Math.pow(2, s), a += h) : (o = t2 * Math.pow(2, h - 1) * Math.pow(2, s), a = 0)); s >= 8; e2[r + f] = 255 & o, f += p, o /= 256, s -= 8) ;
    for (a = a << s | o, c += s; c > 0; e2[r + f] = 255 & a, f += p, a /= 256, c -= 8) ;
    e2[r + f - p] |= 128 * g;
  };
}, 9205: function(e, t, r) {
  "use strict";
  r.d(t, { Z: function() {
    return h;
  } });
  var n = r(5583), s = r(6796), i = r(2265), a = (e2) => e2.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase(), o = function() {
    for (var e2 = arguments.length, t2 = Array(e2), r2 = 0; r2 < e2; r2++) t2[r2] = arguments[r2];
    return t2.filter((e3, t3, r3) => !!e3 && "" !== e3.trim() && r3.indexOf(e3) === t3).join(" ").trim();
  }, l = r(1780), c = { xmlns: "http://www.w3.org/2000/svg", width: 24, height: 24, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" }, u = (0, i.forwardRef)((e2, t2) => {
    var { color: r2 = "currentColor", size: a2 = 24, strokeWidth: u2 = 2, absoluteStrokeWidth: h2, className: d = "", children: f, iconNode: p } = e2, g = (0, s._)(e2, ["color", "size", "strokeWidth", "absoluteStrokeWidth", "className", "children", "iconNode"]);
    return (0, i.createElement)("svg", (0, n._)((0, l._)((0, n._)({ ref: t2 }, c), { width: a2, height: a2, stroke: r2, strokeWidth: h2 ? 24 * Number(u2) / Number(a2) : u2, className: o("lucide", d) }), g), [...p.map((e3) => {
      var [t3, r3] = e3;
      return (0, i.createElement)(t3, r3);
    }), ...Array.isArray(f) ? f : [f]]);
  }), h = (e2, t2) => {
    var r2 = (0, i.forwardRef)((r3, l2) => {
      var { className: c2 } = r3, h2 = (0, s._)(r3, ["className"]);
      return (0, i.createElement)(u, (0, n._)({ ref: l2, iconNode: t2, className: o("lucide-".concat(a(e2)), c2) }, h2));
    });
    return r2.displayName = "".concat(e2), r2;
  };
}, 6372: function(e, t, r) {
  "use strict";
  r.d(t, { Z: function() {
    return n;
  } });
  var n = (0, r(9205).Z)("CloudOff", [["path", { d: "m2 2 20 20", key: "1ooewy" }], ["path", { d: "M5.782 5.782A7 7 0 0 0 9 19h8.5a4.5 4.5 0 0 0 1.307-.193", key: "yfwify" }], ["path", { d: "M21.532 16.5A4.5 4.5 0 0 0 17.5 10h-1.79A7.008 7.008 0 0 0 10 5.07", key: "jlfiyv" }]]);
}, 2735: function(e, t, r) {
  "use strict";
  r.d(t, { Z: function() {
    return n;
  } });
  var n = (0, r(9205).Z)("Download", [["path", { d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4", key: "ih7n3h" }], ["polyline", { points: "7 10 12 15 17 10", key: "2ggqvy" }], ["line", { x1: "12", x2: "12", y1: "15", y2: "3", key: "1vk2je" }]]);
}, 1817: function(e, t, r) {
  "use strict";
  r.d(t, { Z: function() {
    return n;
  } });
  var n = (0, r(9205).Z)("LoaderCircle", [["path", { d: "M21 12a9 9 0 1 1-6.219-8.56", key: "13zald" }]]);
}, 7168: function(e, t, r) {
  "use strict";
  r.d(t, { Z: function() {
    return n;
  } });
  var n = (0, r(9205).Z)("RefreshCw", [["path", { d: "M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8", key: "v9h5vc" }], ["path", { d: "M21 3v5h-5", key: "1q7to0" }], ["path", { d: "M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16", key: "3uifl3" }], ["path", { d: "M8 16H3v5", key: "1cv678" }]]);
}, 5395: function(e, t, r) {
  "use strict";
  r.d(t, { Z: function() {
    return n;
  } });
  var n = (0, r(9205).Z)("WifiOff", [["path", { d: "M12 20h.01", key: "zekei9" }], ["path", { d: "M8.5 16.429a5 5 0 0 1 7 0", key: "1bycff" }], ["path", { d: "M5 12.859a10 10 0 0 1 5.17-2.69", key: "1dl1wf" }], ["path", { d: "M19 12.859a10 10 0 0 0-2.007-1.523", key: "4k23kn" }], ["path", { d: "M2 8.82a15 15 0 0 1 4.177-2.643", key: "1grhjp" }], ["path", { d: "M22 8.82a15 15 0 0 0-11.288-3.764", key: "z3jwby" }], ["path", { d: "m2 2 20 20", key: "1ooewy" }]]);
}, 2489: function(e, t, r) {
  "use strict";
  r.d(t, { Z: function() {
    return n;
  } });
  var n = (0, r(9205).Z)("X", [["path", { d: "M18 6 6 18", key: "1bl5f8" }], ["path", { d: "m6 6 12 12", key: "d8bk6v" }]]);
}, 166: function(e, t, r) {
  "use strict";
  r.d(t, { default: function() {
    return s.a;
  } });
  var n = r(5775), s = r.n(n);
}, 5775: function(e, t, r) {
  "use strict";
  Object.defineProperty(t, "__esModule", { value: true });
  var n = r(5583), s = r(1780);
  Object.defineProperty(t, "__esModule", { value: true }), Object.defineProperty(t, "default", { enumerable: true, get: function() {
    return o;
  } });
  var i = r(7043);
  r(7437), r(2265);
  var a = i._(r(5602));
  function o(e2, t2) {
    var r2, i2 = { loading: (e3) => {
      var { error: t3, isLoading: r3, pastDelay: n2 } = e3;
      return null;
    } };
    "function" == typeof e2 && (i2.loader = e2);
    var o2 = n._({}, i2, t2);
    return (0, a.default)(s._(n._({}, o2), { modules: null == (r2 = o2.loadableGenerated) ? void 0 : r2.modules }));
  }
  ("function" == typeof t.default || "object" == typeof t.default && null !== t.default) && void 0 === t.default.__esModule && (Object.defineProperty(t.default, "__esModule", { value: true }), Object.assign(t.default, t), e.exports = t.default);
}, 1523: function(e, t, r) {
  "use strict";
  Object.defineProperty(t, "__esModule", { value: true }), Object.defineProperty(t, "BailoutToCSR", { enumerable: true, get: function() {
    return s;
  } });
  var n = r(8993);
  function s(e2) {
    var { reason: t2, children: r2 } = e2;
    if ("undefined" == typeof window) throw new n.BailoutToCSRError(t2);
    return r2;
  }
}, 5602: function(e, t, r) {
  "use strict";
  Object.defineProperty(t, "__esModule", { value: true });
  var n = r(5583);
  Object.defineProperty(t, "__esModule", { value: true }), Object.defineProperty(t, "default", { enumerable: true, get: function() {
    return u;
  } });
  var s = r(7437), i = r(2265), a = r(1523), o = r(49);
  function l(e2) {
    return { default: e2 && "default" in e2 ? e2.default : e2 };
  }
  var c = { loader: () => Promise.resolve(l(() => null)), loading: null, ssr: true }, u = function(e2) {
    var t2 = n._({}, c, e2), r2 = (0, i.lazy)(() => t2.loader().then(l)), u2 = t2.loading;
    function h(e3) {
      var l2 = u2 ? (0, s.jsx)(u2, { isLoading: true, pastDelay: true, error: null }) : null, c2 = t2.ssr ? (0, s.jsxs)(s.Fragment, { children: ["undefined" == typeof window ? (0, s.jsx)(o.PreloadCss, { moduleIds: t2.modules }) : null, (0, s.jsx)(r2, n._({}, e3))] }) : (0, s.jsx)(a.BailoutToCSR, { reason: "next/dynamic", children: (0, s.jsx)(r2, n._({}, e3)) });
      return (0, s.jsx)(i.Suspense, { fallback: l2, children: c2 });
    }
    return h.displayName = "LoadableComponent", h;
  };
}, 49: function(e, t, r) {
  "use strict";
  Object.defineProperty(t, "__esModule", { value: true }), Object.defineProperty(t, "PreloadCss", { enumerable: true, get: function() {
    return i;
  } });
  var n = r(7437), s = r(544);
  function i(e2) {
    var { moduleIds: t2 } = e2;
    if ("undefined" != typeof window) return null;
    var r2 = (0, s.getExpectedRequestStore)("next/dynamic css"), i2 = [];
    if (r2.reactLoadableManifest && t2) {
      var a = r2.reactLoadableManifest;
      for (var o of t2) if (a[o]) {
        var l = a[o].files.filter((e3) => e3.endsWith(".css"));
        i2.push(...l);
      }
    }
    return 0 === i2.length ? null : (0, n.jsx)(n.Fragment, { children: i2.map((e3) => (0, n.jsx)("link", { precedence: "dynamic", rel: "stylesheet", href: r2.assetPrefix + "/_next/" + encodeURI(e3), as: "style" }, e3)) });
  }
}, 5566: function(e) {
  var t, r, n, s = e.exports = {};
  function i() {
    throw Error("setTimeout has not been defined");
  }
  function a() {
    throw Error("clearTimeout has not been defined");
  }
  function o(e2) {
    if (t === setTimeout) return setTimeout(e2, 0);
    if ((t === i || !t) && setTimeout) return t = setTimeout, setTimeout(e2, 0);
    try {
      return t(e2, 0);
    } catch (r2) {
      try {
        return t.call(null, e2, 0);
      } catch (r3) {
        return t.call(this, e2, 0);
      }
    }
  }
  !(function() {
    try {
      t = "function" == typeof setTimeout ? setTimeout : i;
    } catch (e2) {
      t = i;
    }
    try {
      r = "function" == typeof clearTimeout ? clearTimeout : a;
    } catch (e2) {
      r = a;
    }
  })();
  var l = [], c = false, u = -1;
  function h() {
    c && n && (c = false, n.length ? l = n.concat(l) : u = -1, l.length && d());
  }
  function d() {
    if (!c) {
      var e2 = o(h);
      c = true;
      for (var t2 = l.length; t2; ) {
        for (n = l, l = []; ++u < t2; ) n && n[u].run();
        u = -1, t2 = l.length;
      }
      n = null, c = false, (function(e3) {
        if (r === clearTimeout) return clearTimeout(e3);
        if ((r === a || !r) && clearTimeout) return r = clearTimeout, clearTimeout(e3);
        try {
          r(e3);
        } catch (t3) {
          try {
            return r.call(null, e3);
          } catch (t4) {
            return r.call(this, e3);
          }
        }
      })(e2);
    }
  }
  function f(e2, t2) {
    this.fun = e2, this.array = t2;
  }
  function p() {
  }
  s.nextTick = function(e2) {
    var t2 = Array(arguments.length - 1);
    if (arguments.length > 1) for (var r2 = 1; r2 < arguments.length; r2++) t2[r2 - 1] = arguments[r2];
    l.push(new f(e2, t2)), 1 !== l.length || c || o(d);
  }, f.prototype.run = function() {
    this.fun.apply(null, this.array);
  }, s.title = "browser", s.browser = true, s.env = {}, s.argv = [], s.version = "", s.versions = {}, s.on = p, s.addListener = p, s.once = p, s.off = p, s.removeListener = p, s.removeAllListeners = p, s.emit = p, s.prependListener = p, s.prependOnceListener = p, s.listeners = function(e2) {
    return [];
  }, s.binding = function(e2) {
    throw Error("process.binding is not supported");
  }, s.cwd = function() {
    return "/";
  }, s.chdir = function(e2) {
    throw Error("process.chdir is not supported");
  }, s.umask = function() {
    return 0;
  };
}, 2178: function(e, t, r) {
  "use strict";
  function n(e2, t2) {
    var r2 = {};
    for (var n2 in e2) Object.prototype.hasOwnProperty.call(e2, n2) && 0 > t2.indexOf(n2) && (r2[n2] = e2[n2]);
    if (null != e2 && "function" == typeof Object.getOwnPropertySymbols) for (var s = 0, n2 = Object.getOwnPropertySymbols(e2); s < n2.length; s++) 0 > t2.indexOf(n2[s]) && Object.prototype.propertyIsEnumerable.call(e2, n2[s]) && (r2[n2[s]] = e2[n2[s]]);
    return r2;
  }
  r.d(t, { _T: function() {
    return n;
  } }), "function" == typeof SuppressedError && SuppressedError;
}, 8158: function(e, t, r) {
  "use strict";
  function n(e2) {
    return e2 && "undefined" != typeof Symbol && e2.constructor === Symbol ? "symbol" : typeof e2;
  }
  r.d(t, { _: function() {
    return n;
  } });
} }]);
