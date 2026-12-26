"use strict";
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
(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([[762], { 5461: function(e, t, s) {
  var i = s(7814), r = s(3642), a = s(5815), n = s(574), o = s(719), l = s(5267), u = s(9731), h = s(2028), c = s(9670), d = s(9696), _ = s(4615), f = s(7172);
  (0, h.Y)();
  let w = { url: r.G1, storageKey: r.Uf, autoRefreshToken: true, persistSession: true, detectSessionInUrl: true, headers: r.QN, flowType: "implicit", debug: false, hasCustomAuthorizationHeader: false, throwOnError: false, lockAcquireTimeout: 5e3, skipAutoInitialize: false, experimental: {} }, g = {}, y = false;
  class v {
    get jwks() {
      var e2, t2;
      return null !== (t2 = null === (e2 = g[this.storageKey]) || void 0 === e2 ? void 0 : e2.jwks) && void 0 !== t2 ? t2 : { keys: [] };
    }
    set jwks(e2) {
      g[this.storageKey] = Object.assign(Object.assign({}, g[this.storageKey]), { jwks: e2 });
    }
    get jwks_cached_at() {
      var e2, t2;
      return null !== (t2 = null === (e2 = g[this.storageKey]) || void 0 === e2 ? void 0 : e2.cachedAt) && void 0 !== t2 ? t2 : Number.MIN_SAFE_INTEGER;
    }
    set jwks_cached_at(e2) {
      g[this.storageKey] = Object.assign(Object.assign({}, g[this.storageKey]), { cachedAt: e2 });
    }
    constructor(e2) {
      var t2, s2, r2;
      this.userStorage = null, this.memoryStorage = null, this.stateChangeEmitters = /* @__PURE__ */ new Map(), this.autoRefreshTicker = null, this.autoRefreshTickTimeout = null, this.visibilityChangedCallback = null, this.refreshingDeferred = null, this.lastRefreshFailure = null, this._sessionRemovalEpoch = 0, this.initializePromise = null, this._pendingInitNotifications = null, this.detectSessionInUrl = true, this.hasCustomAuthorizationHeader = false, this.suppressGetSessionWarning = false, this.lock = null, this.lockAcquired = false, this.pendingInLock = [], this.broadcastChannel = null, this.logger = console.log;
      let a2 = Object.assign(Object.assign({}, w), e2);
      if (this.storageKey = a2.storageKey, this.instanceID = null !== (t2 = v.nextInstanceID[this.storageKey]) && void 0 !== t2 ? t2 : 0, v.nextInstanceID[this.storageKey] = this.instanceID + 1, this.logDebugMessages = !!a2.debug, "function" == typeof a2.debug && (this.logger = a2.debug), this.instanceID > 0 && (0, o.jU)()) {
        let e3 = `${this._logPrefix()} Multiple GoTrueClient instances detected in the same browser context. It is not an error, but this should be avoided as it may produce undefined behavior when used concurrently under the same storage key.`;
        console.warn(e3), this.logDebugMessages && console.trace(e3);
      }
      if (this.persistSession = a2.persistSession, this.autoRefreshToken = a2.autoRefreshToken, this.experimental = null !== (s2 = a2.experimental) && void 0 !== s2 ? s2 : {}, this.admin = new i.Z({ url: a2.url, headers: a2.headers, fetch: a2.fetch, experimental: this.experimental }), this.url = a2.url, this.headers = a2.headers, this.fetch = (0, o.eM)(a2.fetch), this.detectSessionInUrl = a2.detectSessionInUrl, this.flowType = a2.flowType, this.hasCustomAuthorizationHeader = a2.hasCustomAuthorizationHeader, this.throwOnError = a2.throwOnError, this.lockAcquireTimeout = a2.lockAcquireTimeout, null == a2.lock || (this.lock = a2.lock, y || (y = true, console.warn(`${this._logPrefix()} The "lock" option is deprecated and will be removed in v3. The client now coordinates session refreshes without a lock, so most apps can drop the option. See https://github.com/supabase/supabase-js/blob/master/packages/core/auth-js/migrations/lockless-coordination.md`))), this.jwks || (this.jwks = { keys: [] }, this.jwks_cached_at = Number.MIN_SAFE_INTEGER), this.mfa = { verify: this._verify.bind(this), enroll: this._enroll.bind(this), unenroll: this._unenroll.bind(this), challenge: this._challenge.bind(this), listFactors: this._listFactors.bind(this), challengeAndVerify: this._challengeAndVerify.bind(this), getAuthenticatorAssuranceLevel: this._getAuthenticatorAssuranceLevel.bind(this), webauthn: new f.pw(this), recoveryCodes: { getStatus: this._getRecoveryCodesStatus.bind(this), generate: this._generateRecoveryCodes.bind(this), verify: this._verifyRecoveryCode.bind(this), regenerate: this._regenerateRecoveryCodes.bind(this), unenroll: this._unenrollRecoveryCodes.bind(this) } }, this.oauth = { getAuthorizationDetails: this._getAuthorizationDetails.bind(this), approveAuthorization: this._approveAuthorization.bind(this), denyAuthorization: this._denyAuthorization.bind(this), listGrants: this._listOAuthGrants.bind(this), revokeGrant: this._revokeOAuthGrant.bind(this) }, this.passkey = { startRegistration: this._startPasskeyRegistration.bind(this), verifyRegistration: this._verifyPasskeyRegistration.bind(this), startAuthentication: this._startPasskeyAuthentication.bind(this), verifyAuthentication: this._verifyPasskeyAuthentication.bind(this), list: this._listPasskeys.bind(this), update: this._updatePasskey.bind(this), delete: this._deletePasskey.bind(this) }, this.persistSession ? (a2.storage ? this.storage = a2.storage : (0, o.y1)() ? this.storage = globalThis.localStorage : (this.memoryStorage = {}, this.storage = (0, l._)(this.memoryStorage)), a2.userStorage && (this.userStorage = a2.userStorage)) : (this.memoryStorage = {}, this.storage = (0, l._)(this.memoryStorage)), (0, o.jU)() && globalThis.BroadcastChannel && this.persistSession && this.storageKey) {
        try {
          this.broadcastChannel = new globalThis.BroadcastChannel(this.storageKey);
        } catch (e3) {
          console.error("Failed to create a new BroadcastChannel, multi-tab state changes will not be available", e3);
        }
        null === (r2 = this.broadcastChannel) || void 0 === r2 || r2.addEventListener("message", (e3) => __async(this, null, function* () {
          this._debug("received broadcast notification from other tab or client", e3), ("TOKEN_REFRESHED" === e3.data.event || "SIGNED_IN" === e3.data.event) && (this.lastRefreshFailure = null);
          try {
            yield this._notifyAllSubscribers(e3.data.event, e3.data.session, false);
          } catch (e4) {
            this._debug("#broadcastChannel", "error", e4);
          }
        }));
      }
      a2.skipAutoInitialize || this.initialize().catch((e3) => {
        this._debug("#initialize()", "error", e3);
      });
    }
    isThrowOnErrorEnabled() {
      return this.throwOnError;
    }
    _returnResult(e2) {
      if (this.throwOnError && e2 && e2.error) throw e2.error;
      return e2;
    }
    _logPrefix() {
      return `GoTrueClient@${this.storageKey}:${this.instanceID} (${c.i}) ${(/* @__PURE__ */ new Date()).toISOString()}`;
    }
    _debug(...e2) {
      return this.logDebugMessages && this.logger(this._logPrefix(), ...e2), this;
    }
    initialize() {
      return __async(this, null, function* () {
        var e2;
        if (this.initializePromise) return yield this.initializePromise;
        this._pendingInitNotifications = [], this.initializePromise = (() => __async(this, null, function* () {
          return null != this.lock ? yield this._acquireLock(this.lockAcquireTimeout, () => __async(this, null, function* () {
            return yield this._initialize();
          })) : yield this._initialize();
        }))();
        let t2 = yield this.initializePromise, s2 = null !== (e2 = this._pendingInitNotifications) && void 0 !== e2 ? e2 : [];
        for (let e3 of (this._pendingInitNotifications = null, s2)) yield this._notifyAllSubscribers(e3.event, e3.session, e3.broadcast);
        return t2;
      });
    }
    _initialize() {
      return __async(this, null, function* () {
        var e2;
        try {
          let t2 = {}, s2 = "none";
          if ((0, o.jU)() && (t2 = (0, o.o9)(window.location.href), this._isImplicitGrantCallback(t2) ? s2 = "implicit" : (yield this._isPKCECallback(t2)) && (s2 = "pkce")), (0, o.jU)() && this.detectSessionInUrl && "none" !== s2) {
            let { data: i2, error: r2 } = yield this._getSessionFromURL(t2, s2);
            if (r2) return this._debug("#_initialize()", "error detecting session from URL", r2), (0, a.wo)(r2) && (null === (e2 = r2.details) || void 0 === e2 || e2.code), { error: r2 };
            let { session: n2, redirectType: o2 } = i2;
            return this._debug("#_initialize()", "detected session in URL", n2, "redirect type", o2), yield this._saveSession(n2), setTimeout(() => __async(this, null, function* () {
              "recovery" === o2 ? yield this._notifyAllSubscribers("PASSWORD_RECOVERY", n2) : yield this._notifyAllSubscribers("SIGNED_IN", n2);
            }), 0), { error: null };
          }
          return yield this._recoverAndRefresh(), { error: null };
        } catch (e3) {
          if ((0, a.f1)(e3)) return this._returnResult({ error: e3 });
          return this._returnResult({ error: new a.Iu("Unexpected error during initialization", e3) });
        } finally {
          yield this._handleVisibilityChange(), this._debug("#_initialize()", "end");
        }
      });
    }
    signInAnonymously(e2) {
      return __async(this, null, function* () {
        var t2, s2, i2;
        try {
          let { data: r2, error: a2 } = yield (0, n.cY)(this.fetch, "POST", `${this.url}/signup`, { headers: this.headers, body: { data: null !== (s2 = null === (t2 = null == e2 ? void 0 : e2.options) || void 0 === t2 ? void 0 : t2.data) && void 0 !== s2 ? s2 : {}, gotrue_meta_security: { captcha_token: null === (i2 = null == e2 ? void 0 : e2.options) || void 0 === i2 ? void 0 : i2.captchaToken } }, xform: n.vI });
          if (a2 || !r2) return this._returnResult({ data: { user: null, session: null }, error: a2 });
          let o2 = r2.session, l2 = r2.user;
          return r2.session && (yield this._saveSession(r2.session), yield this._notifyAllSubscribers("SIGNED_IN", o2)), this._returnResult({ data: { user: l2, session: o2 }, error: null });
        } catch (e3) {
          if ((0, a.f1)(e3)) return this._returnResult({ data: { user: null, session: null }, error: e3 });
          throw e3;
        }
      });
    }
    signUp(e2) {
      return __async(this, null, function* () {
        var t2, s2, i2;
        let r2 = null;
        try {
          let l2;
          if ("email" in e2) {
            let { email: s3, password: i3, options: a2 } = e2, o2 = null, u3 = null;
            "pkce" === this.flowType && ([o2, u3, r2] = yield this._getCodeChallengeAndMethod()), l2 = yield (0, n.cY)(this.fetch, "POST", `${this.url}/signup`, { headers: this.headers, redirectTo: this._maybeAppendFlowIdToRedirect(null == a2 ? void 0 : a2.emailRedirectTo, r2), body: { email: s3, password: i3, data: null !== (t2 = null == a2 ? void 0 : a2.data) && void 0 !== t2 ? t2 : {}, gotrue_meta_security: { captcha_token: null == a2 ? void 0 : a2.captchaToken }, code_challenge: o2, code_challenge_method: u3 }, xform: n.vI });
          } else if ("phone" in e2) {
            let { phone: t3, password: r3, options: a2 } = e2;
            l2 = yield (0, n.cY)(this.fetch, "POST", `${this.url}/signup`, { headers: this.headers, body: { phone: t3, password: r3, data: null !== (s2 = null == a2 ? void 0 : a2.data) && void 0 !== s2 ? s2 : {}, channel: null !== (i2 = null == a2 ? void 0 : a2.channel) && void 0 !== i2 ? i2 : "sms", gotrue_meta_security: { captcha_token: null == a2 ? void 0 : a2.captchaToken } }, xform: n.vI });
          } else throw new a.e_("You must provide either an email or phone number and a password");
          let { data: u2, error: h2 } = l2;
          if (h2 || !u2) return yield (0, o.S)(this.storage, this.storageKey, r2), this._returnResult({ data: { user: null, session: null }, error: h2 });
          let c2 = u2.session, d2 = u2.user;
          return u2.session && (yield this._saveSession(u2.session), yield this._notifyAllSubscribers("SIGNED_IN", c2)), this._returnResult({ data: { user: d2, session: c2 }, error: null });
        } catch (e3) {
          if (yield (0, o.S)(this.storage, this.storageKey, r2), (0, a.f1)(e3)) return this._returnResult({ data: { user: null, session: null }, error: e3 });
          throw e3;
        }
      });
    }
    signInWithPassword(e2) {
      return __async(this, null, function* () {
        try {
          let t2;
          if ("email" in e2) {
            let { email: s3, password: i3, options: r2 } = e2;
            t2 = yield (0, n.cY)(this.fetch, "POST", `${this.url}/token?grant_type=password`, { headers: this.headers, body: { email: s3, password: i3, gotrue_meta_security: { captcha_token: null == r2 ? void 0 : r2.captchaToken } }, xform: n.jv });
          } else if ("phone" in e2) {
            let { phone: s3, password: i3, options: r2 } = e2;
            t2 = yield (0, n.cY)(this.fetch, "POST", `${this.url}/token?grant_type=password`, { headers: this.headers, body: { phone: s3, password: i3, gotrue_meta_security: { captcha_token: null == r2 ? void 0 : r2.captchaToken } }, xform: n.jv });
          } else throw new a.e_("You must provide either an email or phone number and a password");
          let { data: s2, error: i2 } = t2;
          if (i2) return this._returnResult({ data: { user: null, session: null }, error: i2 });
          if (!s2 || !s2.session || !s2.user) {
            let e3 = new a.eV();
            return this._returnResult({ data: { user: null, session: null }, error: e3 });
          }
          return s2.session && (yield this._saveSession(s2.session), yield this._notifyAllSubscribers("SIGNED_IN", s2.session)), this._returnResult({ data: Object.assign({ user: s2.user, session: s2.session }, s2.weak_password ? { weakPassword: s2.weak_password } : null), error: i2 });
        } catch (e3) {
          if ((0, a.f1)(e3)) return this._returnResult({ data: { user: null, session: null }, error: e3 });
          throw e3;
        }
      });
    }
    signInWithOAuth(e2) {
      return __async(this, null, function* () {
        var t2, s2, i2, r2;
        return yield this._handleProviderSignIn(e2.provider, { redirectTo: null === (t2 = e2.options) || void 0 === t2 ? void 0 : t2.redirectTo, scopes: null === (s2 = e2.options) || void 0 === s2 ? void 0 : s2.scopes, queryParams: null === (i2 = e2.options) || void 0 === i2 ? void 0 : i2.queryParams, skipBrowserRedirect: null === (r2 = e2.options) || void 0 === r2 ? void 0 : r2.skipBrowserRedirect });
      });
    }
    exchangeCodeForSession(e2, t2) {
      return __async(this, null, function* () {
        return (yield this.initializePromise, null != this.lock) ? this._acquireLock(this.lockAcquireTimeout, () => __async(this, null, function* () {
          return this._exchangeCodeForSession(e2, t2);
        })) : this._exchangeCodeForSession(e2, t2);
      });
    }
    signInWithWeb3(e2) {
      return __async(this, null, function* () {
        let { chain: t2 } = e2;
        switch (t2) {
          case "ethereum":
            return yield this.signInWithEthereum(e2);
          case "solana":
            return yield this.signInWithSolana(e2);
          default:
            throw Error(`@supabase/auth-js: Unsupported chain "${t2}"`);
        }
      });
    }
    signInWithEthereum(e2) {
      return __async(this, null, function* () {
        var t2, s2, i2, r2, l2, u2, h2, c2, d2, f2, w2;
        let g2, y2;
        if ("message" in e2) g2 = e2.message, y2 = e2.signature;
        else {
          let a2;
          let { chain: n2, wallet: f3, statement: w3, options: v2 } = e2;
          if ((0, o.jU)()) {
            if ("object" == typeof f3) a2 = f3;
            else {
              let e3 = window;
              if ("ethereum" in e3 && "object" == typeof e3.ethereum && "request" in e3.ethereum && "function" == typeof e3.ethereum.request) a2 = e3.ethereum;
              else throw Error("@supabase/auth-js: No compatible Ethereum wallet interface on the window object (window.ethereum) detected. Make sure the user already has a wallet installed and connected for this app. Prefer passing the wallet interface object directly to signInWithWeb3({ chain: 'ethereum', wallet: resolvedUserWallet }) instead.");
            }
          } else {
            if ("object" != typeof f3 || !(null == v2 ? void 0 : v2.url)) throw Error("@supabase/auth-js: Both wallet and url must be specified in non-browser environments.");
            a2 = f3;
          }
          let p = new URL(null !== (t2 = null == v2 ? void 0 : v2.url) && void 0 !== t2 ? t2 : window.location.href), b = yield a2.request({ method: "eth_requestAccounts" }).then((e3) => e3).catch(() => {
            throw Error("@supabase/auth-js: Wallet method eth_requestAccounts is missing or invalid");
          });
          if (!b || 0 === b.length) throw Error("@supabase/auth-js: No accounts available. Please ensure the wallet is connected.");
          let k = (0, _.Kn)(b[0]), m = null === (s2 = null == v2 ? void 0 : v2.signInWithEthereum) || void 0 === s2 ? void 0 : s2.chainId;
          if (!m) {
            let e3 = yield a2.request({ method: "eth_chainId" });
            m = (0, _.H_)(e3);
          }
          let R = { domain: p.host, address: k, statement: w3, uri: p.href, version: "1", chainId: m, nonce: null === (i2 = null == v2 ? void 0 : v2.signInWithEthereum) || void 0 === i2 ? void 0 : i2.nonce, issuedAt: null !== (l2 = null === (r2 = null == v2 ? void 0 : v2.signInWithEthereum) || void 0 === r2 ? void 0 : r2.issuedAt) && void 0 !== l2 ? l2 : /* @__PURE__ */ new Date(), expirationTime: null === (u2 = null == v2 ? void 0 : v2.signInWithEthereum) || void 0 === u2 ? void 0 : u2.expirationTime, notBefore: null === (h2 = null == v2 ? void 0 : v2.signInWithEthereum) || void 0 === h2 ? void 0 : h2.notBefore, requestId: null === (c2 = null == v2 ? void 0 : v2.signInWithEthereum) || void 0 === c2 ? void 0 : c2.requestId, resources: null === (d2 = null == v2 ? void 0 : v2.signInWithEthereum) || void 0 === d2 ? void 0 : d2.resources };
          g2 = (0, _.eJ)(R), y2 = yield a2.request({ method: "personal_sign", params: [(0, _.NC)(g2), k] });
        }
        try {
          let { data: t3, error: s3 } = yield (0, n.cY)(this.fetch, "POST", `${this.url}/token?grant_type=web3`, { headers: this.headers, body: Object.assign({ chain: "ethereum", message: g2, signature: y2 }, (null === (f2 = e2.options) || void 0 === f2 ? void 0 : f2.captchaToken) ? { gotrue_meta_security: { captcha_token: null === (w2 = e2.options) || void 0 === w2 ? void 0 : w2.captchaToken } } : null), xform: n.vI });
          if (s3) throw s3;
          if (!t3 || !t3.session || !t3.user) {
            let e3 = new a.eV();
            return this._returnResult({ data: { user: null, session: null }, error: e3 });
          }
          return t3.session && (yield this._saveSession(t3.session), yield this._notifyAllSubscribers("SIGNED_IN", t3.session)), this._returnResult({ data: Object.assign({}, t3), error: s3 });
        } catch (e3) {
          if ((0, a.f1)(e3)) return this._returnResult({ data: { user: null, session: null }, error: e3 });
          throw e3;
        }
      });
    }
    signInWithSolana(e2) {
      return __async(this, null, function* () {
        var t2, s2, i2, r2, l2, u2, h2, c2, _2, f2, w2, g2;
        let y2, v2;
        if ("message" in e2) y2 = e2.message, v2 = e2.signature;
        else {
          let a2;
          let { chain: n2, wallet: d2, statement: w3, options: g3 } = e2;
          if ((0, o.jU)()) {
            if ("object" == typeof d2) a2 = d2;
            else {
              let e3 = window;
              if ("solana" in e3 && "object" == typeof e3.solana && ("signIn" in e3.solana && "function" == typeof e3.solana.signIn || "signMessage" in e3.solana && "function" == typeof e3.solana.signMessage)) a2 = e3.solana;
              else throw Error("@supabase/auth-js: No compatible Solana wallet interface on the window object (window.solana) detected. Make sure the user already has a wallet installed and connected for this app. Prefer passing the wallet interface object directly to signInWithWeb3({ chain: 'solana', wallet: resolvedUserWallet }) instead.");
            }
          } else {
            if ("object" != typeof d2 || !(null == g3 ? void 0 : g3.url)) throw Error("@supabase/auth-js: Both wallet and url must be specified in non-browser environments.");
            a2 = d2;
          }
          let p = new URL(null !== (t2 = null == g3 ? void 0 : g3.url) && void 0 !== t2 ? t2 : window.location.href);
          if ("signIn" in a2 && a2.signIn) {
            let e3;
            let t3 = yield a2.signIn(Object.assign(Object.assign(Object.assign({ issuedAt: (/* @__PURE__ */ new Date()).toISOString() }, null == g3 ? void 0 : g3.signInWithSolana), { version: "1", domain: p.host, uri: p.href }), w3 ? { statement: w3 } : null));
            if (Array.isArray(t3) && t3[0] && "object" == typeof t3[0]) e3 = t3[0];
            else if (t3 && "object" == typeof t3 && "signedMessage" in t3 && "signature" in t3) e3 = t3;
            else throw Error("@supabase/auth-js: Wallet method signIn() returned unrecognized value");
            if ("signedMessage" in e3 && "signature" in e3 && ("string" == typeof e3.signedMessage || e3.signedMessage instanceof Uint8Array) && e3.signature instanceof Uint8Array) y2 = "string" == typeof e3.signedMessage ? e3.signedMessage : new TextDecoder().decode(e3.signedMessage), v2 = e3.signature;
            else throw Error("@supabase/auth-js: Wallet method signIn() API returned object without signedMessage and signature fields");
          } else {
            if (!("signMessage" in a2) || "function" != typeof a2.signMessage || !("publicKey" in a2) || "object" != typeof a2 || !a2.publicKey || !("toBase58" in a2.publicKey) || "function" != typeof a2.publicKey.toBase58) throw Error("@supabase/auth-js: Wallet does not have a compatible signMessage() and publicKey.toBase58() API");
            y2 = [`${p.host} wants you to sign in with your Solana account:`, a2.publicKey.toBase58(), ...w3 ? ["", w3, ""] : [""], "Version: 1", `URI: ${p.href}`, `Issued At: ${null !== (i2 = null === (s2 = null == g3 ? void 0 : g3.signInWithSolana) || void 0 === s2 ? void 0 : s2.issuedAt) && void 0 !== i2 ? i2 : (/* @__PURE__ */ new Date()).toISOString()}`, ...(null === (r2 = null == g3 ? void 0 : g3.signInWithSolana) || void 0 === r2 ? void 0 : r2.notBefore) ? [`Not Before: ${g3.signInWithSolana.notBefore}`] : [], ...(null === (l2 = null == g3 ? void 0 : g3.signInWithSolana) || void 0 === l2 ? void 0 : l2.expirationTime) ? [`Expiration Time: ${g3.signInWithSolana.expirationTime}`] : [], ...(null === (u2 = null == g3 ? void 0 : g3.signInWithSolana) || void 0 === u2 ? void 0 : u2.chainId) ? [`Chain ID: ${g3.signInWithSolana.chainId}`] : [], ...(null === (h2 = null == g3 ? void 0 : g3.signInWithSolana) || void 0 === h2 ? void 0 : h2.nonce) ? [`Nonce: ${g3.signInWithSolana.nonce}`] : [], ...(null === (c2 = null == g3 ? void 0 : g3.signInWithSolana) || void 0 === c2 ? void 0 : c2.requestId) ? [`Request ID: ${g3.signInWithSolana.requestId}`] : [], ...(null === (f2 = null === (_2 = null == g3 ? void 0 : g3.signInWithSolana) || void 0 === _2 ? void 0 : _2.resources) || void 0 === f2 ? void 0 : f2.length) ? ["Resources", ...g3.signInWithSolana.resources.map((e4) => `- ${e4}`)] : []].join("\n");
            let e3 = yield a2.signMessage(new TextEncoder().encode(y2), "utf8");
            if (!e3 || !(e3 instanceof Uint8Array)) throw Error("@supabase/auth-js: Wallet signMessage() API returned an recognized value");
            v2 = e3;
          }
        }
        try {
          let { data: t3, error: s3 } = yield (0, n.cY)(this.fetch, "POST", `${this.url}/token?grant_type=web3`, { headers: this.headers, body: Object.assign({ chain: "solana", message: y2, signature: (0, d.rB)(v2) }, (null === (w2 = e2.options) || void 0 === w2 ? void 0 : w2.captchaToken) ? { gotrue_meta_security: { captcha_token: null === (g2 = e2.options) || void 0 === g2 ? void 0 : g2.captchaToken } } : null), xform: n.vI });
          if (s3) throw s3;
          if (!t3 || !t3.session || !t3.user) {
            let e3 = new a.eV();
            return this._returnResult({ data: { user: null, session: null }, error: e3 });
          }
          return t3.session && (yield this._saveSession(t3.session), yield this._notifyAllSubscribers("SIGNED_IN", t3.session)), this._returnResult({ data: Object.assign({}, t3), error: s3 });
        } catch (e3) {
          if ((0, a.f1)(e3)) return this._returnResult({ data: { user: null, session: null }, error: e3 });
          throw e3;
        }
      });
    }
    _exchangeCodeForSession(e2, t2) {
      return __async(this, null, function* () {
        let s2 = (null == t2 ? void 0 : t2.flowId) != null, i2 = s2 ? (0, o.Ph)(null == t2 ? void 0 : t2.flowId) : (0, o.jU)() ? (0, o.Ph)((0, o.o9)(window.location.href)[r.Vr]) : null;
        s2 && !i2 && this._debug("#_exchangeCodeForSession()", "provided flowId is not a valid flow id", null == t2 ? void 0 : t2.flowId);
        let { verifier: l2, flowId: u2 } = s2 && !i2 ? { verifier: null, flowId: null } : yield (0, o.hJ)(this.storage, this.storageKey, i2), [h2, c2] = (null != l2 ? l2 : "").split("/");
        try {
          if (!h2 && "pkce" === this.flowType) throw new a.Uw();
          let { data: t3, error: s3 } = yield (0, n.cY)(this.fetch, "POST", `${this.url}/token?grant_type=pkce`, { headers: this.headers, body: { auth_code: e2, code_verifier: h2 }, xform: n.vI });
          if (yield (0, o.S)(this.storage, this.storageKey, u2), s3) throw s3;
          if (!t3 || !t3.session || !t3.user) {
            let e3 = new a.eV();
            return this._returnResult({ data: { user: null, session: null, redirectType: null }, error: e3 });
          }
          return t3.session && (yield this._saveSession(t3.session), yield this._notifyAllSubscribers("recovery" === c2 ? "PASSWORD_RECOVERY" : "SIGNED_IN", t3.session)), this._returnResult({ data: Object.assign(Object.assign({}, t3), { redirectType: null != c2 ? c2 : null }), error: s3 });
        } catch (e3) {
          if (yield (0, o.S)(this.storage, this.storageKey, u2), (0, a.f1)(e3)) return this._returnResult({ data: { user: null, session: null, redirectType: null }, error: e3 });
          throw e3;
        }
      });
    }
    signInWithIdToken(e2) {
      return __async(this, null, function* () {
        try {
          let { options: t2, provider: s2, token: i2, access_token: r2, nonce: o2 } = e2, { data: l2, error: u2 } = yield (0, n.cY)(this.fetch, "POST", `${this.url}/token?grant_type=id_token`, { headers: this.headers, body: { provider: s2, id_token: i2, access_token: r2, nonce: o2, gotrue_meta_security: { captcha_token: null == t2 ? void 0 : t2.captchaToken } }, xform: n.vI });
          if (u2) return this._returnResult({ data: { user: null, session: null }, error: u2 });
          if (!l2 || !l2.session || !l2.user) {
            let e3 = new a.eV();
            return this._returnResult({ data: { user: null, session: null }, error: e3 });
          }
          return l2.session && (yield this._saveSession(l2.session), yield this._notifyAllSubscribers("SIGNED_IN", l2.session)), this._returnResult({ data: l2, error: u2 });
        } catch (e3) {
          if ((0, a.f1)(e3)) return this._returnResult({ data: { user: null, session: null }, error: e3 });
          throw e3;
        }
      });
    }
    signInWithOtp(e2) {
      return __async(this, null, function* () {
        var t2, s2, i2, r2, l2;
        let u2 = null;
        try {
          if ("email" in e2) {
            let { email: i3, options: r3 } = e2, a2 = null, o2 = null;
            "pkce" === this.flowType && ([a2, o2, u2] = yield this._getCodeChallengeAndMethod());
            let { error: l3 } = yield (0, n.cY)(this.fetch, "POST", `${this.url}/otp`, { headers: this.headers, body: { email: i3, data: null !== (t2 = null == r3 ? void 0 : r3.data) && void 0 !== t2 ? t2 : {}, create_user: null === (s2 = null == r3 ? void 0 : r3.shouldCreateUser) || void 0 === s2 || s2, gotrue_meta_security: { captcha_token: null == r3 ? void 0 : r3.captchaToken }, code_challenge: a2, code_challenge_method: o2 }, redirectTo: this._maybeAppendFlowIdToRedirect(null == r3 ? void 0 : r3.emailRedirectTo, u2) });
            return this._returnResult({ data: { user: null, session: null }, error: l3 });
          }
          if ("phone" in e2) {
            let { phone: t3, options: s3 } = e2, { data: a2, error: o2 } = yield (0, n.cY)(this.fetch, "POST", `${this.url}/otp`, { headers: this.headers, body: { phone: t3, data: null !== (i2 = null == s3 ? void 0 : s3.data) && void 0 !== i2 ? i2 : {}, create_user: null === (r2 = null == s3 ? void 0 : s3.shouldCreateUser) || void 0 === r2 || r2, gotrue_meta_security: { captcha_token: null == s3 ? void 0 : s3.captchaToken }, channel: null !== (l2 = null == s3 ? void 0 : s3.channel) && void 0 !== l2 ? l2 : "sms" } });
            return this._returnResult({ data: { user: null, session: null, messageId: null == a2 ? void 0 : a2.message_id }, error: o2 });
          }
          throw new a.e_("You must provide either an email or phone number.");
        } catch (e3) {
          if (yield (0, o.S)(this.storage, this.storageKey, u2), (0, a.f1)(e3)) return this._returnResult({ data: { user: null, session: null }, error: e3 });
          throw e3;
        }
      });
    }
    verifyOtp(e2) {
      return __async(this, null, function* () {
        var t2, s2;
        try {
          let i2, r2;
          "options" in e2 && (i2 = null === (t2 = e2.options) || void 0 === t2 ? void 0 : t2.redirectTo, r2 = null === (s2 = e2.options) || void 0 === s2 ? void 0 : s2.captchaToken);
          let { data: a2, error: o2 } = yield (0, n.cY)(this.fetch, "POST", `${this.url}/verify`, { headers: this.headers, body: Object.assign(Object.assign({}, e2), { gotrue_meta_security: { captcha_token: r2 } }), redirectTo: i2, xform: n.vI });
          if (o2) throw o2;
          if (!a2) throw Error("An error occurred on token verification.");
          let l2 = a2.session, u2 = a2.user;
          return (null == l2 ? void 0 : l2.access_token) && (yield this._saveSession(l2), yield this._notifyAllSubscribers("recovery" == e2.type ? "PASSWORD_RECOVERY" : "SIGNED_IN", l2)), this._returnResult({ data: { user: u2, session: l2 }, error: null });
        } catch (e3) {
          if ((0, a.f1)(e3)) return this._returnResult({ data: { user: null, session: null }, error: e3 });
          throw e3;
        }
      });
    }
    signInWithSSO(e2) {
      return __async(this, null, function* () {
        var t2, s2, i2, r2;
        let l2 = null;
        try {
          let a2 = null, u2 = null;
          "pkce" === this.flowType && ([a2, u2, l2] = yield this._getCodeChallengeAndMethod());
          let h2 = yield (0, n.cY)(this.fetch, "POST", `${this.url}/sso`, { body: Object.assign(Object.assign(Object.assign(Object.assign(Object.assign({}, "providerId" in e2 ? { provider_id: e2.providerId } : null), "domain" in e2 ? { domain: e2.domain } : null), { redirect_to: this._maybeAppendFlowIdToRedirect(null === (t2 = e2.options) || void 0 === t2 ? void 0 : t2.redirectTo, l2) }), (null === (s2 = null == e2 ? void 0 : e2.options) || void 0 === s2 ? void 0 : s2.captchaToken) ? { gotrue_meta_security: { captcha_token: e2.options.captchaToken } } : null), { skip_http_redirect: true, code_challenge: a2, code_challenge_method: u2 }), headers: this.headers, xform: n.E_ });
          return (null === (i2 = h2.data) || void 0 === i2 ? void 0 : i2.url) && (0, o.jU)() && !(null === (r2 = e2.options) || void 0 === r2 ? void 0 : r2.skipBrowserRedirect) && window.location.assign(h2.data.url), this._returnResult(h2);
        } catch (e3) {
          if (yield (0, o.S)(this.storage, this.storageKey, l2), (0, a.f1)(e3)) return this._returnResult({ data: null, error: e3 });
          throw e3;
        }
      });
    }
    reauthenticate() {
      return __async(this, null, function* () {
        return (yield this.initializePromise, null != this.lock) ? yield this._acquireLock(this.lockAcquireTimeout, () => __async(this, null, function* () {
          return yield this._reauthenticate();
        })) : yield this._reauthenticate();
      });
    }
    _reauthenticate() {
      return __async(this, null, function* () {
        try {
          return yield this._useSession((e2) => __async(this, null, function* () {
            let { data: { session: t2 }, error: s2 } = e2;
            if (s2) throw s2;
            if (!t2) throw new a.GF();
            let { error: i2 } = yield (0, n.cY)(this.fetch, "GET", `${this.url}/reauthenticate`, { headers: this.headers, jwt: t2.access_token });
            return this._returnResult({ data: { user: null, session: null }, error: i2 });
          }));
        } catch (e2) {
          if ((0, a.f1)(e2)) return this._returnResult({ data: { user: null, session: null }, error: e2 });
          throw e2;
        }
      });
    }
    resend(e2) {
      return __async(this, null, function* () {
        let t2 = null;
        try {
          let s2 = `${this.url}/resend`;
          if ("email" in e2) {
            let { email: i2, type: r2, options: a2 } = e2, l2 = null, u2 = null;
            "pkce" === this.flowType && ([l2, u2, t2] = yield this._getCodeChallengeAndMethod());
            let { error: h2 } = yield (0, n.cY)(this.fetch, "POST", s2, { headers: this.headers, body: { email: i2, type: r2, gotrue_meta_security: { captcha_token: null == a2 ? void 0 : a2.captchaToken }, code_challenge: l2, code_challenge_method: u2 }, redirectTo: this._maybeAppendFlowIdToRedirect(null == a2 ? void 0 : a2.emailRedirectTo, t2) });
            return h2 && (yield (0, o.S)(this.storage, this.storageKey, t2)), this._returnResult({ data: { user: null, session: null }, error: h2 });
          }
          if ("phone" in e2) {
            let { phone: t3, type: i2, options: r2 } = e2, { data: a2, error: o2 } = yield (0, n.cY)(this.fetch, "POST", s2, { headers: this.headers, body: { phone: t3, type: i2, gotrue_meta_security: { captcha_token: null == r2 ? void 0 : r2.captchaToken } } });
            return this._returnResult({ data: { user: null, session: null, messageId: null == a2 ? void 0 : a2.message_id }, error: o2 });
          }
          throw new a.e_("You must provide either an email or phone number and a type");
        } catch (e3) {
          if (yield (0, o.S)(this.storage, this.storageKey, t2), (0, a.f1)(e3)) return this._returnResult({ data: { user: null, session: null }, error: e3 });
          throw e3;
        }
      });
    }
    getSession() {
      return __async(this, null, function* () {
        return (yield this.initializePromise, null != this.lock) ? yield this._acquireLock(this.lockAcquireTimeout, () => __async(this, null, function* () {
          return this._useSession((e2) => __async(this, null, function* () {
            return e2;
          }));
        })) : yield this._useSession((e2) => __async(this, null, function* () {
          return e2;
        }));
      });
    }
    _acquireLock(e2, t2) {
      return __async(this, null, function* () {
        this._debug("#_acquireLock", "begin", e2);
        try {
          if (this.lockAcquired) {
            let e3 = this.pendingInLock.length ? this.pendingInLock[this.pendingInLock.length - 1] : Promise.resolve(), s2 = (() => __async(this, null, function* () {
              return yield e3, yield t2();
            }))();
            return this.pendingInLock.push((() => __async(this, null, function* () {
              try {
                yield s2;
              } catch (e4) {
              }
            }))()), s2;
          }
          return yield this.lock(`lock:${this.storageKey}`, e2, () => __async(this, null, function* () {
            this._debug("#_acquireLock", "lock acquired for storage key", this.storageKey);
            try {
              this.lockAcquired = true;
              let e3 = t2();
              for (this.pendingInLock.push((() => __async(this, null, function* () {
                try {
                  yield e3;
                } catch (e4) {
                }
              }))()), yield e3; this.pendingInLock.length; ) {
                let e4 = [...this.pendingInLock];
                yield Promise.all(e4), this.pendingInLock.splice(0, e4.length);
              }
              return yield e3;
            } finally {
              this._debug("#_acquireLock", "lock released for storage key", this.storageKey), this.lockAcquired = false;
            }
          }));
        } finally {
          this._debug("#_acquireLock", "end");
        }
      });
    }
    _useSession(e2) {
      return __async(this, null, function* () {
        this._debug("#_useSession", "begin");
        try {
          let t2 = yield this.__loadSession();
          return yield e2(t2);
        } finally {
          this._debug("#_useSession", "end");
        }
      });
    }
    __loadSession() {
      return __async(this, null, function* () {
        this._debug("#__loadSession()", "begin"), null == this.lock || this.lockAcquired || this._debug("#__loadSession()", "used outside of an acquired lock!", Error().stack);
        try {
          let e2 = null, t2 = yield (0, o.Dc)(this.storage, this.storageKey);
          if (this._debug("#getSession()", "session from storage", t2), null !== t2 && (this._isValidSession(t2) ? e2 = t2 : (this._debug("#getSession()", "session from storage is not valid"), yield this._removeSession())), !e2) return { data: { session: null }, error: null };
          let s2 = !!e2.expires_at && 1e3 * e2.expires_at - Date.now() < r.Uj;
          if (this._debug("#__loadSession()", `session has${s2 ? "" : " not"} expired`, "expires_at", e2.expires_at), !s2) return { data: { session: yield this._hydrateSessionUser(e2) }, error: null };
          let { data: i2, error: a2 } = yield this._callRefreshToken(e2.refresh_token);
          if (a2) {
            let e3 = yield (0, o.Dc)(this.storage, this.storageKey);
            if (e3 && this._isValidSession(e3) && e3.expires_at && 1e3 * e3.expires_at > Date.now()) return this._returnResult({ data: { session: yield this._hydrateSessionUser(e3) }, error: null });
            return this._returnResult({ data: { session: null }, error: a2 });
          }
          return this._returnResult({ data: { session: i2 }, error: null });
        } finally {
          this._debug("#__loadSession()", "end");
        }
      });
    }
    _hydrateSessionUser(e2) {
      return __async(this, null, function* () {
        if (this.userStorage) {
          let t2 = yield (0, o.Dc)(this.userStorage, this.storageKey + "-user");
          e2.user = (null == t2 ? void 0 : t2.user) ? t2.user : (0, o.B8)();
        }
        if (this.storage.isServer && e2.user && !e2.user.__isUserNotAvailableProxy) {
          let t2 = { value: this.suppressGetSessionWarning };
          e2.user = (0, o.K0)(e2.user, t2), t2.value && (this.suppressGetSessionWarning = true);
        }
        return e2;
      });
    }
    getUser(e2) {
      return __async(this, null, function* () {
        let t2;
        return e2 ? yield this._getUser(e2) : (yield this.initializePromise, (t2 = null != this.lock ? yield this._acquireLock(this.lockAcquireTimeout, () => __async(this, null, function* () {
          return yield this._getUser();
        })) : yield this._getUser()).data.user && (this.suppressGetSessionWarning = true), t2);
      });
    }
    _getUser(e2) {
      return __async(this, null, function* () {
        try {
          if (e2) return yield (0, n.cY)(this.fetch, "GET", `${this.url}/user`, { headers: this.headers, jwt: e2, xform: n.Br });
          return yield this._useSession((e3) => __async(this, null, function* () {
            var t2, s2, i2;
            let { data: r2, error: o2 } = e3;
            if (o2) throw o2;
            return (null === (t2 = r2.session) || void 0 === t2 ? void 0 : t2.access_token) || this.hasCustomAuthorizationHeader ? yield (0, n.cY)(this.fetch, "GET", `${this.url}/user`, { headers: this.headers, jwt: null !== (i2 = null === (s2 = r2.session) || void 0 === s2 ? void 0 : s2.access_token) && void 0 !== i2 ? i2 : void 0, xform: n.Br }) : { data: { user: null }, error: new a.GF() };
          }));
        } catch (e3) {
          if ((0, a.f1)(e3)) return (0, a.t)(e3) && (yield this._removeSession()), this._returnResult({ data: { user: null }, error: e3 });
          throw e3;
        }
      });
    }
    updateUser(_0) {
      return __async(this, arguments, function* (e2, t2 = {}) {
        return (yield this.initializePromise, null != this.lock) ? yield this._acquireLock(this.lockAcquireTimeout, () => __async(this, null, function* () {
          return yield this._updateUser(e2, t2);
        })) : yield this._updateUser(e2, t2);
      });
    }
    _updateUser(_0) {
      return __async(this, arguments, function* (e2, t2 = {}) {
        let s2 = null;
        try {
          return yield this._useSession((i2) => __async(this, null, function* () {
            let { data: r2, error: o2 } = i2;
            if (o2) throw o2;
            if (!r2.session) throw new a.GF();
            let l2 = r2.session, u2 = null, h2 = null;
            "pkce" === this.flowType && null != e2.email && ([u2, h2, s2] = yield this._getCodeChallengeAndMethod());
            let { data: c2, error: d2 } = yield (0, n.cY)(this.fetch, "PUT", `${this.url}/user`, { headers: this.headers, redirectTo: this._maybeAppendFlowIdToRedirect(null == t2 ? void 0 : t2.emailRedirectTo, s2), body: Object.assign(Object.assign({}, e2), { code_challenge: u2, code_challenge_method: h2 }), jwt: l2.access_token, xform: n.Br });
            if (d2) throw d2;
            return l2.user = c2.user, yield this._saveSession(l2), yield this._notifyAllSubscribers("USER_UPDATED", l2), this._returnResult({ data: { user: l2.user }, error: null });
          }));
        } catch (e3) {
          if (yield (0, o.S)(this.storage, this.storageKey, s2), (0, a.f1)(e3)) return this._returnResult({ data: { user: null }, error: e3 });
          throw e3;
        }
      });
    }
    setSession(e2) {
      return __async(this, null, function* () {
        return (yield this.initializePromise, null != this.lock) ? yield this._acquireLock(this.lockAcquireTimeout, () => __async(this, null, function* () {
          return yield this._setSession(e2);
        })) : yield this._setSession(e2);
      });
    }
    _setSession(e2) {
      return __async(this, null, function* () {
        try {
          if (!e2.access_token || !e2.refresh_token) throw new a.GF();
          let t2 = Date.now() / 1e3, s2 = t2, i2 = true, r2 = null, { payload: n2 } = (0, o.xp)(e2.access_token);
          if (n2.exp && (i2 = (s2 = n2.exp) <= t2), i2) {
            let { data: t3, error: s3 } = yield this._callRefreshToken(e2.refresh_token);
            if (s3) return this._returnResult({ data: { user: null, session: null }, error: s3 });
            if (!t3) return { data: { user: null, session: null }, error: null };
            r2 = t3;
          } else {
            let { data: i3, error: a2 } = yield this._getUser(e2.access_token);
            if (a2) return this._returnResult({ data: { user: null, session: null }, error: a2 });
            r2 = { access_token: e2.access_token, refresh_token: e2.refresh_token, user: i3.user, token_type: "bearer", expires_in: s2 - t2, expires_at: s2 }, yield this._saveSession(r2), yield this._notifyAllSubscribers("SIGNED_IN", r2);
          }
          return this._returnResult({ data: { user: r2.user, session: r2 }, error: null });
        } catch (e3) {
          if ((0, a.f1)(e3)) return this._returnResult({ data: { session: null, user: null }, error: e3 });
          throw e3;
        }
      });
    }
    refreshSession(e2) {
      return __async(this, null, function* () {
        return (yield this.initializePromise, null != this.lock) ? yield this._acquireLock(this.lockAcquireTimeout, () => __async(this, null, function* () {
          return yield this._refreshSession(e2);
        })) : yield this._refreshSession(e2);
      });
    }
    _refreshSession(e2) {
      return __async(this, null, function* () {
        try {
          return yield this._useSession((t2) => __async(this, null, function* () {
            var s2;
            if (!e2) {
              let { data: i3, error: r3 } = t2;
              if (r3) throw r3;
              e2 = null !== (s2 = i3.session) && void 0 !== s2 ? s2 : void 0;
            }
            if (!(null == e2 ? void 0 : e2.refresh_token)) throw new a.GF();
            let { data: i2, error: r2 } = yield this._callRefreshToken(e2.refresh_token);
            return r2 ? this._returnResult({ data: { user: null, session: null }, error: r2 }) : i2 ? this._returnResult({ data: { user: i2.user, session: i2 }, error: null }) : this._returnResult({ data: { user: null, session: null }, error: null });
          }));
        } catch (e3) {
          if ((0, a.f1)(e3)) return this._returnResult({ data: { user: null, session: null }, error: e3 });
          throw e3;
        }
      });
    }
    _getSessionFromURL(e2, t2) {
      return __async(this, null, function* () {
        var s2;
        try {
          if (!(0, o.jU)()) throw new a.LI("No browser detected.");
          if (e2.error || e2.error_description || e2.error_code) throw new a.LI(e2.error_description || "Error in URL with unspecified error_description", { error: e2.error || "unspecified_error", code: e2.error_code || "unspecified_code" });
          switch (t2) {
            case "implicit":
              if ("pkce" === this.flowType) throw new a.Po("Not a valid PKCE flow url.");
              break;
            case "pkce":
              if ("implicit" === this.flowType) throw new a.LI("Not a valid implicit grant flow url.");
          }
          if ("pkce" === t2) {
            if (this._debug("#_initialize()", "begin", "is PKCE flow", true), !e2.code) throw new a.Po("No code detected.");
            let { data: t3, error: i3 } = yield this._exchangeCodeForSession(e2.code, { flowId: e2[r.Vr] });
            if (i3) throw i3;
            let n3 = new URL(window.location.href);
            return n3.searchParams.delete("code"), n3.searchParams.delete(r.Vr), window.history.replaceState(window.history.state, "", n3.toString()), { data: { session: t3.session, redirectType: null !== (s2 = t3.redirectType) && void 0 !== s2 ? s2 : null }, error: null };
          }
          let { provider_token: i2, provider_refresh_token: n2, access_token: l2, refresh_token: u2, expires_in: h2, expires_at: c2, token_type: d2 } = e2;
          if (!l2 || !h2 || !u2 || !d2) throw new a.LI("No session defined in URL");
          let _2 = Math.round(Date.now() / 1e3), f2 = parseInt(h2), w2 = _2 + f2;
          c2 && (w2 = parseInt(c2));
          let g2 = w2 - _2;
          1e3 * g2 <= r.r6 && console.warn(`@supabase/gotrue-js: Session as retrieved from URL expires in ${g2}s, should have been closer to ${f2}s`);
          let y2 = w2 - f2;
          _2 - y2 >= 120 ? console.warn("@supabase/gotrue-js: Session as retrieved from URL was issued over 120s ago, URL could be stale", y2, w2, _2) : _2 - y2 < 0 && console.warn("@supabase/gotrue-js: Session as retrieved from URL was issued in the future? Check the device clock for skew", y2, w2, _2);
          let { data: v2, error: p } = yield this._getUser(l2);
          if (p) throw p;
          let b = { provider_token: i2, provider_refresh_token: n2, access_token: l2, expires_in: f2, expires_at: w2, refresh_token: u2, token_type: d2, user: v2.user };
          return window.location.hash = "", this._debug("#_getSessionFromURL()", "clearing window.location.hash"), this._returnResult({ data: { session: b, redirectType: e2.type }, error: null });
        } catch (e3) {
          if ((0, a.f1)(e3)) return this._returnResult({ data: { session: null, redirectType: null }, error: e3 });
          throw e3;
        }
      });
    }
    _isImplicitGrantCallback(e2) {
      return "function" == typeof this.detectSessionInUrl ? this.detectSessionInUrl(new URL(window.location.href), e2) : !!(e2.access_token || e2.error || e2.error_description || e2.error_code);
    }
    _isPKCECallback(e2) {
      return __async(this, null, function* () {
        if (!e2.code) return false;
        let t2 = (0, o.Ph)(e2[r.Vr]);
        return !!(t2 && (yield (0, o.Dc)(this.storage, (0, o.qR)(this.storageKey, t2)))) || !!(yield (0, o.Dc)(this.storage, `${this.storageKey}-code-verifier`));
      });
    }
    signOut() {
      return __async(this, arguments, function* (e2 = { scope: "global" }) {
        return (yield this.initializePromise, null != this.lock) ? yield this._acquireLock(this.lockAcquireTimeout, () => __async(this, null, function* () {
          return yield this._signOut(e2);
        })) : yield this._signOut(e2);
      });
    }
    _signOut() {
      return __async(this, arguments, function* ({ scope: e2 = "global" } = {}) {
        return yield this._useSession((t2) => __async(this, null, function* () {
          var s2;
          let i2 = () => __async(this, null, function* () {
            yield this._removeSession();
          }), { data: r2, error: n2 } = t2;
          if (n2 && !(0, a.t)(n2)) return "local" === e2 && (0, a.AO)(n2) && (yield i2()), this._returnResult({ error: n2 });
          let o2 = null === (s2 = r2.session) || void 0 === s2 ? void 0 : s2.access_token, l2 = null, u2 = (e3) => {
            if (l2) throw l2.thrown;
            return e3;
          };
          if ("local" === e2) try {
            yield i2();
          } catch (e3) {
            l2 = { thrown: e3 };
          }
          if (o2) {
            let { error: t3 } = yield this.admin.signOut(o2, e2);
            if (t3 && !((0, a.Tw)(t3) && (404 === t3.status || 401 === t3.status || 403 === t3.status) || (0, a.t)(t3))) return u2(this._returnResult({ error: t3 }));
          }
          return "global" === e2 && (yield i2()), u2(this._returnResult({ error: null }));
        }));
      });
    }
    onAuthStateChange(e2) {
      let t2 = (0, o.xP)(), s2 = { id: t2, callback: e2, unsubscribe: () => {
        this._debug("#unsubscribe()", "state change callback with id removed", t2), this.stateChangeEmitters.delete(t2);
      } };
      return this._debug("#onAuthStateChange()", "registered callback with id", t2), this.stateChangeEmitters.set(t2, s2), (() => __async(this, null, function* () {
        yield this.initializePromise, null != this.lock ? yield this._acquireLock(this.lockAcquireTimeout, () => __async(this, null, function* () {
          this._emitInitialSession(t2);
        })) : yield this._emitInitialSession(t2);
      }))(), { data: { subscription: s2 } };
    }
    _emitInitialSession(e2) {
      return __async(this, null, function* () {
        return yield this._useSession((t2) => __async(this, null, function* () {
          var s2, i2;
          try {
            let { data: { session: i3 }, error: r2 } = t2;
            if (r2) throw r2;
            yield null === (s2 = this.stateChangeEmitters.get(e2)) || void 0 === s2 ? void 0 : s2.callback("INITIAL_SESSION", i3), this._debug("INITIAL_SESSION", "callback id", e2, "session", i3);
          } catch (t3) {
            if (yield null === (i2 = this.stateChangeEmitters.get(e2)) || void 0 === i2 ? void 0 : i2.callback("INITIAL_SESSION", null), this._debug("INITIAL_SESSION", "callback id", e2, "error", t3), (0, a.xE)(t3)) return;
            (0, a.t)(t3) || (0, a.AO)(t3) || (0, a.Tw)(t3) && ("refresh_token_not_found" === t3.code || "refresh_token_already_used" === t3.code || "session_expired" === t3.code) ? console.warn(t3) : console.error(t3);
          }
        }));
      });
    }
    resetPasswordForEmail(_0) {
      return __async(this, arguments, function* (e2, t2 = {}) {
        let s2 = null, i2 = null, r2 = null;
        "pkce" === this.flowType && ([s2, i2, r2] = yield this._getCodeChallengeAndMethod(true));
        try {
          return yield (0, n.cY)(this.fetch, "POST", `${this.url}/recover`, { body: { email: e2, code_challenge: s2, code_challenge_method: i2, gotrue_meta_security: { captcha_token: t2.captchaToken } }, headers: this.headers, redirectTo: this._maybeAppendFlowIdToRedirect(t2.redirectTo, r2) });
        } catch (e3) {
          if (yield (0, o.S)(this.storage, this.storageKey, r2), (0, a.f1)(e3)) return this._returnResult({ data: null, error: e3 });
          throw e3;
        }
      });
    }
    getUserIdentities() {
      return __async(this, null, function* () {
        var e2;
        try {
          let { data: t2, error: s2 } = yield this.getUser();
          if (s2) throw s2;
          return this._returnResult({ data: { identities: null !== (e2 = t2.user.identities) && void 0 !== e2 ? e2 : [] }, error: null });
        } catch (e3) {
          if ((0, a.f1)(e3)) return this._returnResult({ data: null, error: e3 });
          throw e3;
        }
      });
    }
    linkIdentity(e2) {
      return __async(this, null, function* () {
        return "token" in e2 ? this.linkIdentityIdToken(e2) : this.linkIdentityOAuth(e2);
      });
    }
    linkIdentityOAuth(e2) {
      return __async(this, null, function* () {
        var t2;
        let s2 = null;
        try {
          let { data: i2, error: r2 } = yield this._useSession((t3) => __async(this, null, function* () {
            var i3, r3, a2, o2, l2;
            let { data: u2, error: h2 } = t3;
            if (h2) throw h2;
            let { url: c2, flowId: d2 } = yield this._getUrlForProvider(`${this.url}/user/identities/authorize`, e2.provider, { redirectTo: null === (i3 = e2.options) || void 0 === i3 ? void 0 : i3.redirectTo, scopes: null === (r3 = e2.options) || void 0 === r3 ? void 0 : r3.scopes, queryParams: null === (a2 = e2.options) || void 0 === a2 ? void 0 : a2.queryParams, skipBrowserRedirect: true });
            return s2 = d2, yield (0, n.cY)(this.fetch, "GET", c2, { headers: this.headers, jwt: null !== (l2 = null === (o2 = u2.session) || void 0 === o2 ? void 0 : o2.access_token) && void 0 !== l2 ? l2 : void 0 });
          }));
          if (r2) throw r2;
          return !(0, o.jU)() || (null === (t2 = e2.options) || void 0 === t2 ? void 0 : t2.skipBrowserRedirect) || window.location.assign(null == i2 ? void 0 : i2.url), this._returnResult({ data: { provider: e2.provider, url: null == i2 ? void 0 : i2.url, flowId: s2 }, error: null });
        } catch (t3) {
          if ((0, a.f1)(t3)) return this._returnResult({ data: { provider: e2.provider, url: null, flowId: s2 }, error: t3 });
          throw t3;
        }
      });
    }
    linkIdentityIdToken(e2) {
      return __async(this, null, function* () {
        return yield this._useSession((t2) => __async(this, null, function* () {
          var s2;
          try {
            let { error: i2, data: { session: r2 } } = t2;
            if (i2) throw i2;
            let { options: o2, provider: l2, token: u2, access_token: h2, nonce: c2 } = e2, { data: d2, error: _2 } = yield (0, n.cY)(this.fetch, "POST", `${this.url}/token?grant_type=id_token`, { headers: this.headers, jwt: null !== (s2 = null == r2 ? void 0 : r2.access_token) && void 0 !== s2 ? s2 : void 0, body: { provider: l2, id_token: u2, access_token: h2, nonce: c2, link_identity: true, gotrue_meta_security: { captcha_token: null == o2 ? void 0 : o2.captchaToken } }, xform: n.vI });
            if (_2) return this._returnResult({ data: { user: null, session: null }, error: _2 });
            if (!d2 || !d2.session || !d2.user) return this._returnResult({ data: { user: null, session: null }, error: new a.eV() });
            return d2.session && (yield this._saveSession(d2.session), yield this._notifyAllSubscribers("USER_UPDATED", d2.session)), this._returnResult({ data: d2, error: _2 });
          } catch (e3) {
            if (yield (0, o.S)(this.storage, this.storageKey, null), (0, a.f1)(e3)) return this._returnResult({ data: { user: null, session: null }, error: e3 });
            throw e3;
          }
        }));
      });
    }
    unlinkIdentity(e2) {
      return __async(this, null, function* () {
        try {
          return yield this._useSession((t2) => __async(this, null, function* () {
            var s2, i2;
            let { data: r2, error: a2 } = t2;
            if (a2) throw a2;
            return yield (0, n.cY)(this.fetch, "DELETE", `${this.url}/user/identities/${e2.identity_id}`, { headers: this.headers, jwt: null !== (i2 = null === (s2 = r2.session) || void 0 === s2 ? void 0 : s2.access_token) && void 0 !== i2 ? i2 : void 0 });
          }));
        } catch (e3) {
          if ((0, a.f1)(e3)) return this._returnResult({ data: null, error: e3 });
          throw e3;
        }
      });
    }
    _refreshAccessToken(e2) {
      return __async(this, null, function* () {
        let t2 = "#_refreshAccessToken()";
        this._debug(t2, "begin");
        try {
          let s2 = Date.now();
          return yield (0, o.Rd)((s3) => __async(this, null, function* () {
            return s3 > 0 && (yield (0, o._v)(200 * Math.pow(2, s3 - 1))), this._debug(t2, "refreshing attempt", s3), yield (0, n.cY)(this.fetch, "POST", `${this.url}/token?grant_type=refresh_token`, { body: { refresh_token: e2 }, headers: this.headers, xform: n.vI });
          }), (e3, t3) => t3 && (0, a.AO)(t3) && Date.now() + 200 * Math.pow(2, e3) - s2 < r.r6);
        } catch (e3) {
          if (this._debug(t2, "error", e3), (0, a.f1)(e3)) return this._returnResult({ data: { session: null, user: null }, error: e3 });
          throw e3;
        } finally {
          this._debug(t2, "end");
        }
      });
    }
    _isValidSession(e2) {
      return "object" == typeof e2 && null !== e2 && "access_token" in e2 && "refresh_token" in e2 && "expires_at" in e2;
    }
    _handleProviderSignIn(e2, t2) {
      return __async(this, null, function* () {
        let { url: s2, flowId: i2 } = yield this._getUrlForProvider(`${this.url}/authorize`, e2, { redirectTo: t2.redirectTo, scopes: t2.scopes, queryParams: t2.queryParams });
        return this._debug("#_handleProviderSignIn()", "provider", e2, "options", t2, "url", s2), (0, o.jU)() && !t2.skipBrowserRedirect && window.location.assign(s2), { data: { provider: e2, url: s2, flowId: i2 }, error: null };
      });
    }
    _recoverAndRefresh() {
      return __async(this, null, function* () {
        var e2, t2;
        let s2 = "#_recoverAndRefresh()";
        this._debug(s2, "begin");
        try {
          let i2 = yield (0, o.Dc)(this.storage, this.storageKey);
          if (i2 && this.userStorage) {
            let t3 = yield (0, o.Dc)(this.userStorage, this.storageKey + "-user");
            !this.storage.isServer && Object.is(this.storage, this.userStorage) && !t3 && (t3 = { user: i2.user }, yield (0, o.eg)(this.userStorage, this.storageKey + "-user", t3)), i2.user = null !== (e2 = null == t3 ? void 0 : t3.user) && void 0 !== e2 ? e2 : (0, o.B8)();
          } else if (i2 && !i2.user && !i2.user) {
            let e3 = yield (0, o.Dc)(this.storage, this.storageKey + "-user");
            e3 && (null == e3 ? void 0 : e3.user) ? (i2.user = e3.user, yield (0, o.Sv)(this.storage, this.storageKey + "-user"), yield (0, o.eg)(this.storage, this.storageKey, i2)) : i2.user = (0, o.B8)();
          }
          if (this._debug(s2, "session from storage", i2), !this._isValidSession(i2)) {
            this._debug(s2, "session is not valid"), null !== i2 && (yield this._removeSession());
            return;
          }
          let n2 = (null !== (t2 = i2.expires_at) && void 0 !== t2 ? t2 : 1 / 0) * 1e3 - Date.now() < r.Uj;
          if (this._debug(s2, `session has${n2 ? "" : " not"} expired with margin of ${r.Uj}s`), n2) {
            if (this.autoRefreshToken && i2.refresh_token) {
              let { error: e3 } = yield this._callRefreshToken(i2.refresh_token);
              e3 && ((0, a.xE)(e3) ? this._debug(s2, "refresh discarded by commit guard", e3) : this._debug(s2, "refresh failed", e3));
            }
          } else if (i2.user && true === i2.user.__isUserNotAvailableProxy) try {
            let { data: e3, error: t3 } = yield this._getUser(i2.access_token);
            !t3 && (null == e3 ? void 0 : e3.user) ? (i2.user = e3.user, yield this._saveSession(i2), yield this._notifyAllSubscribers("SIGNED_IN", i2)) : this._debug(s2, "could not get user data, skipping SIGNED_IN notification");
          } catch (e3) {
            console.error("Error getting user data:", e3), this._debug(s2, "error getting user data, skipping SIGNED_IN notification", e3);
          }
          else yield this._notifyAllSubscribers("SIGNED_IN", i2);
        } catch (e3) {
          this._debug(s2, "error", e3), (0, a.AO)(e3) ? console.warn(e3) : console.error(e3);
          return;
        } finally {
          this._debug(s2, "end");
        }
      });
    }
    _callRefreshToken(e2) {
      return __async(this, null, function* () {
        var t2, s2;
        if (!e2) throw new a.GF();
        if (this.refreshingDeferred) return this.refreshingDeferred.promise;
        if (this.lastRefreshFailure && this.lastRefreshFailure.refreshToken === e2 && Date.now() < this.lastRefreshFailure.expiresAt) return this._debug("#_callRefreshToken()", "returning cached failure (cooldown active)"), this.lastRefreshFailure.result;
        let i2 = "#_callRefreshToken()";
        this._debug(i2, "begin");
        try {
          this.refreshingDeferred = new o.BH(), this.refreshingDeferred.promise.then(void 0, () => {
          });
          let t3 = yield (0, o.Dc)(this.storage, this.storageKey), { data: s3, error: r2 } = yield this._refreshAccessToken(e2);
          if (r2) throw r2;
          if (!s3.session) throw new a.GF();
          let n2 = yield (0, o.Dc)(this.storage, this.storageKey);
          if (null !== t3 && (null === n2 || n2.refresh_token !== t3.refresh_token)) {
            this._debug(i2, "commit guard: storage changed since refresh started, discarding rotated tokens", { startedWith: "present", nowHolds: n2 ? "replaced" : "cleared" });
            let e3 = { data: null, error: new a.p7() };
            return this.refreshingDeferred.resolve(e3), e3;
          }
          let l2 = this._sessionRemovalEpoch;
          if (yield this._saveSession(s3.session), this._sessionRemovalEpoch !== l2) {
            this._debug(i2, "commit guard (post-save): _removeSession ran during _saveSession, undoing write"), yield (0, o.Sv)(this.storage, this.storageKey), this.userStorage && (yield (0, o.Sv)(this.userStorage, this.storageKey + "-user"));
            let e3 = { data: null, error: new a.p7() };
            return this.refreshingDeferred.resolve(e3), e3;
          }
          yield this._notifyAllSubscribers("TOKEN_REFRESHED", s3.session);
          let u2 = { data: s3.session, error: null };
          return this.lastRefreshFailure = null, this.refreshingDeferred.resolve(u2), u2;
        } catch (n2) {
          if (this._debug(i2, "error", n2), (0, a.f1)(n2)) {
            let s3 = { data: null, error: n2 };
            if (!(0, a.AO)(n2)) {
              let e3 = yield (0, o.Dc)(this.storage, this.storageKey);
              (null == e3 ? void 0 : e3.expires_at) && 1e3 * e3.expires_at > Date.now() ? this._debug(i2, "proactive refresh failed, access token still valid — preserving session") : yield this._removeSession();
            }
            return this.lastRefreshFailure = { refreshToken: e2, result: s3, expiresAt: Date.now() + r.I8 }, null === (t2 = this.refreshingDeferred) || void 0 === t2 || t2.resolve(s3), s3;
          }
          throw null === (s2 = this.refreshingDeferred) || void 0 === s2 || s2.reject(n2), n2;
        } finally {
          this.refreshingDeferred = null, this._debug(i2, "end");
        }
      });
    }
    _notifyAllSubscribers(e2, t2, s2 = true) {
      return __async(this, null, function* () {
        if (null !== this._pendingInitNotifications && s2) {
          this._pendingInitNotifications.push({ event: e2, session: t2, broadcast: s2 });
          return;
        }
        let i2 = `#_notifyAllSubscribers(${e2})`;
        this._debug(i2, "begin", t2, `broadcast = ${s2}`);
        try {
          this.broadcastChannel && s2 && this.broadcastChannel.postMessage({ event: e2, session: t2 });
          let i3 = [], r2 = Array.from(this.stateChangeEmitters.values()).map((s3) => __async(this, null, function* () {
            try {
              yield s3.callback(e2, t2);
            } catch (e3) {
              i3.push(e3);
            }
          }));
          if (yield Promise.all(r2), i3.length > 0) {
            for (let e3 = 0; e3 < i3.length; e3 += 1) console.error(i3[e3]);
            throw i3[0];
          }
        } finally {
          this._debug(i2, "end");
        }
      });
    }
    _saveSession(e2) {
      return __async(this, null, function* () {
        this._debug("#_saveSession()", e2), this.suppressGetSessionWarning = true;
        let t2 = Object.assign({}, e2), s2 = t2.user && true === t2.user.__isUserNotAvailableProxy;
        if (this.userStorage) {
          !s2 && t2.user && (yield (0, o.eg)(this.userStorage, this.storageKey + "-user", { user: t2.user }));
          let e3 = Object.assign({}, t2);
          delete e3.user;
          let i2 = (0, o.I8)(e3);
          yield (0, o.eg)(this.storage, this.storageKey, i2);
        } else {
          let e3 = (0, o.I8)(t2);
          yield (0, o.eg)(this.storage, this.storageKey, e3);
        }
      });
    }
    _removeSession() {
      return __async(this, null, function* () {
        this._sessionRemovalEpoch += 1, this._debug("#_removeSession()"), this.lastRefreshFailure = null, this.suppressGetSessionWarning = false, yield (0, o.Sv)(this.storage, this.storageKey), yield (0, o.s0)(this.storage, this.storageKey), yield (0, o.Sv)(this.storage, this.storageKey + "-user"), this.userStorage && (yield (0, o.Sv)(this.userStorage, this.storageKey + "-user")), yield this._notifyAllSubscribers("SIGNED_OUT", null);
      });
    }
    _removeVisibilityChangedCallback() {
      this._debug("#_removeVisibilityChangedCallback()");
      let e2 = this.visibilityChangedCallback;
      this.visibilityChangedCallback = null;
      try {
        e2 && (0, o.jU)() && (null == window ? void 0 : window.removeEventListener) && window.removeEventListener("visibilitychange", e2);
      } catch (e3) {
        console.error("removing visibilitychange callback failed", e3);
      }
    }
    _startAutoRefresh() {
      return __async(this, null, function* () {
        yield this._stopAutoRefresh(), this._debug("#_startAutoRefresh()");
        let e2 = setInterval(() => this._autoRefreshTokenTick(), r.r6);
        this.autoRefreshTicker = e2, e2 && "object" == typeof e2 && "function" == typeof e2.unref ? e2.unref() : "undefined" != typeof Deno && "function" == typeof Deno.unrefTimer && Deno.unrefTimer(e2);
        let t2 = setTimeout(() => __async(this, null, function* () {
          yield this.initializePromise, yield this._autoRefreshTokenTick();
        }), 0);
        this.autoRefreshTickTimeout = t2, t2 && "object" == typeof t2 && "function" == typeof t2.unref ? t2.unref() : "undefined" != typeof Deno && "function" == typeof Deno.unrefTimer && Deno.unrefTimer(t2);
      });
    }
    _stopAutoRefresh() {
      return __async(this, null, function* () {
        this._debug("#_stopAutoRefresh()");
        let e2 = this.autoRefreshTicker;
        this.autoRefreshTicker = null, e2 && clearInterval(e2);
        let t2 = this.autoRefreshTickTimeout;
        this.autoRefreshTickTimeout = null, t2 && clearTimeout(t2);
      });
    }
    startAutoRefresh() {
      return __async(this, null, function* () {
        this._removeVisibilityChangedCallback(), yield this._startAutoRefresh();
      });
    }
    stopAutoRefresh() {
      return __async(this, null, function* () {
        this._removeVisibilityChangedCallback(), yield this._stopAutoRefresh();
      });
    }
    dispose() {
      return __async(this, null, function* () {
        var e2;
        this._removeVisibilityChangedCallback(), yield this._stopAutoRefresh(), null === (e2 = this.broadcastChannel) || void 0 === e2 || e2.close(), this.broadcastChannel = null, this.stateChangeEmitters.clear();
      });
    }
    _autoRefreshTokenTick() {
      return __async(this, null, function* () {
        if (this._debug("#_autoRefreshTokenTick()", "begin"), null != this.lock) {
          try {
            yield this._acquireLock(0, () => __async(this, null, function* () {
              try {
                let e2 = Date.now();
                try {
                  return yield this._useSession((t2) => __async(this, null, function* () {
                    let { data: { session: s2 } } = t2;
                    if (!s2 || !s2.refresh_token || !s2.expires_at) {
                      this._debug("#_autoRefreshTokenTick()", "no session");
                      return;
                    }
                    let i2 = Math.floor((1e3 * s2.expires_at - e2) / r.r6);
                    this._debug("#_autoRefreshTokenTick()", `access token expires in ${i2} ticks, a tick lasts ${r.r6}ms, refresh threshold is ${r.Js} ticks`), i2 <= r.Js && (yield this._callRefreshToken(s2.refresh_token));
                  }));
                } catch (e3) {
                  console.error("Auto refresh tick failed with error. This is likely a transient error.", e3);
                }
              } finally {
                this._debug("#_autoRefreshTokenTick()", "end");
              }
            }));
          } catch (e2) {
            if (e2 instanceof u.mL) this._debug("auto refresh token tick lock not available");
            else throw e2;
          }
          return;
        }
        if (null !== this.refreshingDeferred) {
          this._debug("#_autoRefreshTokenTick()", "refresh already in flight, skipping");
          return;
        }
        try {
          let e2 = Date.now();
          try {
            yield this._useSession((t2) => __async(this, null, function* () {
              let { data: { session: s2 } } = t2;
              if (!s2 || !s2.refresh_token || !s2.expires_at) {
                this._debug("#_autoRefreshTokenTick()", "no session");
                return;
              }
              let i2 = Math.floor((1e3 * s2.expires_at - e2) / r.r6);
              this._debug("#_autoRefreshTokenTick()", `access token expires in ${i2} ticks, a tick lasts ${r.r6}ms, refresh threshold is ${r.Js} ticks`), i2 <= r.Js && (yield this._callRefreshToken(s2.refresh_token));
            }));
          } catch (e3) {
            console.error("Auto refresh tick failed with error. This is likely a transient error.", e3);
          }
        } finally {
          this._debug("#_autoRefreshTokenTick()", "end");
        }
      });
    }
    _handleVisibilityChange() {
      return __async(this, null, function* () {
        if (this._debug("#_handleVisibilityChange()"), !(0, o.jU)() || !(null == window ? void 0 : window.addEventListener)) return this.autoRefreshToken && this.startAutoRefresh(), false;
        try {
          this.visibilityChangedCallback = () => __async(this, null, function* () {
            try {
              yield this._onVisibilityChanged(false);
            } catch (e2) {
              this._debug("#visibilityChangedCallback", "error", e2);
            }
          }), null == window || window.addEventListener("visibilitychange", this.visibilityChangedCallback), yield this._onVisibilityChanged(true);
        } catch (e2) {
          console.error("_handleVisibilityChange", e2);
        }
      });
    }
    _onVisibilityChanged(e2) {
      return __async(this, null, function* () {
        let t2 = `#_onVisibilityChanged(${e2})`;
        if (this._debug(t2, "visibilityState", document.visibilityState), "visible" === document.visibilityState) {
          if (this.autoRefreshToken && this._startAutoRefresh(), !e2) {
            if (yield this.initializePromise, null != this.lock) yield this._acquireLock(this.lockAcquireTimeout, () => __async(this, null, function* () {
              if ("visible" !== document.visibilityState) {
                this._debug(t2, "acquired the lock to recover the session, but the browser visibilityState is no longer visible, aborting");
                return;
              }
              yield this._recoverAndRefresh();
            }));
            else {
              if ("visible" !== document.visibilityState) {
                this._debug(t2, "visibilityState is no longer visible, skipping recovery");
                return;
              }
              yield this._recoverAndRefresh();
            }
          }
        } else "hidden" === document.visibilityState && this.autoRefreshToken && this._stopAutoRefresh();
      });
    }
    _getUrlForProvider(e2, t2, s2) {
      return __async(this, null, function* () {
        let i2 = null == s2 ? void 0 : s2.redirectTo, r2 = null, a2 = null, n2 = null;
        "pkce" === this.flowType && ([r2, a2, n2] = yield this._getCodeChallengeAndMethod(), i2 = this._maybeAppendFlowIdToRedirect(i2, n2));
        let o2 = [`provider=${encodeURIComponent(t2)}`];
        if (i2 && o2.push(`redirect_to=${encodeURIComponent(i2)}`), (null == s2 ? void 0 : s2.scopes) && o2.push(`scopes=${encodeURIComponent(s2.scopes)}`), null != r2 && null != a2) {
          let e3 = new URLSearchParams({ code_challenge: `${encodeURIComponent(r2)}`, code_challenge_method: `${encodeURIComponent(a2)}` });
          o2.push(e3.toString());
        }
        if (null == s2 ? void 0 : s2.queryParams) {
          let e3 = new URLSearchParams(s2.queryParams);
          o2.push(e3.toString());
        }
        return (null == s2 ? void 0 : s2.skipBrowserRedirect) && o2.push(`skip_http_redirect=${s2.skipBrowserRedirect}`), { url: `${e2}?${o2.join("&")}`, flowId: n2 };
      });
    }
    _maybeAppendFlowIdToRedirect(e2, t2) {
      return e2 && t2 && this.experimental.appendPkceFlowIdToRedirects ? (0, o.ng)(e2, t2) : null != e2 ? e2 : void 0;
    }
    _getCodeChallengeAndMethod(e2 = false) {
      return __async(this, null, function* () {
        return (0, o.__)(this.storage, this.storageKey, e2, (e3) => this._debug("#_getCodeChallengeAndMethod()", "evicted oldest pending PKCE verifier slot", e3));
      });
    }
    _unenroll(e2) {
      return __async(this, null, function* () {
        try {
          return yield this._useSession((t2) => __async(this, null, function* () {
            var s2;
            let { data: i2, error: r2 } = t2;
            return r2 ? this._returnResult({ data: null, error: r2 }) : yield (0, n.cY)(this.fetch, "DELETE", `${this.url}/factors/${e2.factorId}`, { headers: this.headers, jwt: null === (s2 = null == i2 ? void 0 : i2.session) || void 0 === s2 ? void 0 : s2.access_token });
          }));
        } catch (e3) {
          if ((0, a.f1)(e3)) return this._returnResult({ data: null, error: e3 });
          throw e3;
        }
      });
    }
    _enroll(e2) {
      return __async(this, null, function* () {
        try {
          return yield this._useSession((t2) => __async(this, null, function* () {
            var s2, i2;
            let { data: r2, error: a2 } = t2;
            if (a2) return this._returnResult({ data: null, error: a2 });
            let o2 = Object.assign({ friendly_name: e2.friendlyName, factor_type: e2.factorType }, "phone" === e2.factorType ? { phone: e2.phone } : "totp" === e2.factorType ? { issuer: e2.issuer } : {}), { data: l2, error: u2 } = yield (0, n.cY)(this.fetch, "POST", `${this.url}/factors`, { body: o2, headers: this.headers, jwt: null === (s2 = null == r2 ? void 0 : r2.session) || void 0 === s2 ? void 0 : s2.access_token });
            return u2 ? this._returnResult({ data: null, error: u2 }) : ("totp" === e2.factorType && "totp" === l2.type && (null === (i2 = null == l2 ? void 0 : l2.totp) || void 0 === i2 ? void 0 : i2.qr_code) && (l2.totp.qr_code = `data:image/svg+xml;utf-8,${l2.totp.qr_code}`), this._returnResult({ data: l2, error: null }));
          }));
        } catch (e3) {
          if ((0, a.f1)(e3)) return this._returnResult({ data: null, error: e3 });
          throw e3;
        }
      });
    }
    _verify(e2) {
      return __async(this, null, function* () {
        let t2 = () => __async(this, null, function* () {
          try {
            return yield this._useSession((t3) => __async(this, null, function* () {
              var s2;
              let { data: i2, error: r2 } = t3;
              if (r2) return this._returnResult({ data: null, error: r2 });
              let a2 = Object.assign({ challenge_id: e2.challengeId }, "webauthn" in e2 ? { webauthn: Object.assign(Object.assign({}, e2.webauthn), { credential_response: "create" === e2.webauthn.type ? (0, f.xd)(e2.webauthn.credential_response) : (0, f.eR)(e2.webauthn.credential_response) }) } : { code: e2.code }), { data: o2, error: l2 } = yield (0, n.cY)(this.fetch, "POST", `${this.url}/factors/${e2.factorId}/verify`, { body: a2, headers: this.headers, jwt: null === (s2 = null == i2 ? void 0 : i2.session) || void 0 === s2 ? void 0 : s2.access_token });
              return l2 ? this._returnResult({ data: null, error: l2 }) : (yield this._saveSession(Object.assign({ expires_at: Math.round(Date.now() / 1e3) + o2.expires_in }, o2)), yield this._notifyAllSubscribers("MFA_CHALLENGE_VERIFIED", o2), this._returnResult({ data: o2, error: l2 }));
            }));
          } catch (e3) {
            if ((0, a.f1)(e3)) return this._returnResult({ data: null, error: e3 });
            throw e3;
          }
        });
        return null != this.lock ? this._acquireLock(this.lockAcquireTimeout, t2) : t2();
      });
    }
    _challenge(e2) {
      return __async(this, null, function* () {
        let t2 = () => __async(this, null, function* () {
          try {
            return yield this._useSession((t3) => __async(this, null, function* () {
              var s2;
              let { data: i2, error: r2 } = t3;
              if (r2) return this._returnResult({ data: null, error: r2 });
              let a2 = yield (0, n.cY)(this.fetch, "POST", `${this.url}/factors/${e2.factorId}/challenge`, { body: e2, headers: this.headers, jwt: null === (s2 = null == i2 ? void 0 : i2.session) || void 0 === s2 ? void 0 : s2.access_token });
              if (a2.error) return a2;
              let { data: o2 } = a2;
              if ("webauthn" !== o2.type) return { data: o2, error: null };
              switch (o2.webauthn.type) {
                case "create":
                  return { data: Object.assign(Object.assign({}, o2), { webauthn: Object.assign(Object.assign({}, o2.webauthn), { credential_options: Object.assign(Object.assign({}, o2.webauthn.credential_options), { publicKey: (0, f.By)(o2.webauthn.credential_options.publicKey) }) }) }), error: null };
                case "request":
                  return { data: Object.assign(Object.assign({}, o2), { webauthn: Object.assign(Object.assign({}, o2.webauthn), { credential_options: Object.assign(Object.assign({}, o2.webauthn.credential_options), { publicKey: (0, f.jE)(o2.webauthn.credential_options.publicKey) }) }) }), error: null };
              }
            }));
          } catch (e3) {
            if ((0, a.f1)(e3)) return this._returnResult({ data: null, error: e3 });
            throw e3;
          }
        });
        return null != this.lock ? this._acquireLock(this.lockAcquireTimeout, t2) : t2();
      });
    }
    _challengeAndVerify(e2) {
      return __async(this, null, function* () {
        let { data: t2, error: s2 } = yield this._challenge({ factorId: e2.factorId });
        return s2 ? this._returnResult({ data: null, error: s2 }) : yield this._verify({ factorId: e2.factorId, challengeId: t2.id, code: e2.code });
      });
    }
    _listFactors() {
      return __async(this, null, function* () {
        var e2;
        let { data: { user: t2 }, error: s2 } = yield this.getUser();
        if (s2) return { data: null, error: s2 };
        let i2 = { all: [], phone: [], totp: [], webauthn: [], recovery_code: [] };
        for (let s3 of null !== (e2 = null == t2 ? void 0 : t2.factors) && void 0 !== e2 ? e2 : []) i2.all.push(s3), "verified" === s3.status && s3.factor_type in i2 && Array.isArray(i2[s3.factor_type]) && i2[s3.factor_type].push(s3);
        return { data: i2, error: null };
      });
    }
    _getAuthenticatorAssuranceLevel(e2) {
      return __async(this, null, function* () {
        var t2, s2, i2, r2;
        if (e2) try {
          let { payload: i3 } = (0, o.xp)(e2), r3 = null;
          i3.aal && (r3 = i3.aal);
          let a2 = r3, { data: { user: n3 }, error: l3 } = yield this.getUser(e2);
          if (l3) return this._returnResult({ data: null, error: l3 });
          (null !== (s2 = null === (t2 = null == n3 ? void 0 : n3.factors) || void 0 === t2 ? void 0 : t2.filter((e3) => "verified" === e3.status)) && void 0 !== s2 ? s2 : []).length > 0 && (a2 = "aal2");
          let u3 = i3.amr || [];
          return { data: { currentLevel: r3, nextLevel: a2, currentAuthenticationMethods: u3 }, error: null };
        } catch (e3) {
          if ((0, a.f1)(e3)) return this._returnResult({ data: null, error: e3 });
          throw e3;
        }
        let { data: { session: n2 }, error: l2 } = yield this.getSession();
        if (l2) return this._returnResult({ data: null, error: l2 });
        if (!n2) return { data: { currentLevel: null, nextLevel: null, currentAuthenticationMethods: [] }, error: null };
        let { payload: u2 } = (0, o.xp)(n2.access_token), h2 = null;
        u2.aal && (h2 = u2.aal);
        let c2 = h2;
        return (null !== (r2 = null === (i2 = n2.user.factors) || void 0 === i2 ? void 0 : i2.filter((e3) => "verified" === e3.status)) && void 0 !== r2 ? r2 : []).length > 0 && (c2 = "aal2"), { data: { currentLevel: h2, nextLevel: c2, currentAuthenticationMethods: u2.amr || [] }, error: null };
      });
    }
    _getRecoveryCodesStatus() {
      return __async(this, null, function* () {
        (0, o.bb)(this.experimental);
        try {
          return yield this._useSession((e2) => __async(this, null, function* () {
            var t2;
            let { data: s2, error: i2 } = e2;
            if (i2) return this._returnResult({ data: null, error: i2 });
            let { data: r2, error: a2 } = yield (0, n.cY)(this.fetch, "GET", `${this.url}/factors/recovery-codes`, { headers: this.headers, jwt: null === (t2 = null == s2 ? void 0 : s2.session) || void 0 === t2 ? void 0 : t2.access_token });
            return a2 ? this._returnResult({ data: null, error: a2 }) : this._returnResult({ data: r2, error: null });
          }));
        } catch (e2) {
          if ((0, a.f1)(e2)) return this._returnResult({ data: null, error: e2 });
          throw e2;
        }
      });
    }
    _generateRecoveryCodes(e2) {
      return __async(this, null, function* () {
        (0, o.bb)(this.experimental);
        try {
          return yield this._useSession((t2) => __async(this, null, function* () {
            var s2;
            let { data: i2, error: r2 } = t2;
            if (r2) return this._returnResult({ data: null, error: r2 });
            let { data: a2, error: o2 } = yield (0, n.cY)(this.fetch, "POST", `${this.url}/factors/recovery-codes`, { body: (null == e2 ? void 0 : e2.friendlyName) ? { friendly_name: e2.friendlyName } : void 0, headers: this.headers, jwt: null === (s2 = null == i2 ? void 0 : i2.session) || void 0 === s2 ? void 0 : s2.access_token });
            return o2 ? this._returnResult({ data: null, error: o2 }) : this._returnResult({ data: a2, error: null });
          }));
        } catch (e3) {
          if ((0, a.f1)(e3)) return this._returnResult({ data: null, error: e3 });
          throw e3;
        }
      });
    }
    _verifyRecoveryCode(e2) {
      return __async(this, null, function* () {
        (0, o.bb)(this.experimental);
        let t2 = () => __async(this, null, function* () {
          try {
            return yield this._useSession((t3) => __async(this, null, function* () {
              var s2;
              let { data: i2, error: r2 } = t3;
              if (r2) return this._returnResult({ data: null, error: r2 });
              let { data: a2, error: l2 } = yield (0, n.cY)(this.fetch, "POST", `${this.url}/factors/recovery-codes/verify`, { body: { code: e2.code }, headers: this.headers, jwt: null === (s2 = null == i2 ? void 0 : i2.session) || void 0 === s2 ? void 0 : s2.access_token });
              if (l2) return this._returnResult({ data: null, error: l2 });
              let u2 = Object.assign({ expires_at: (0, o.Fq)(a2.expires_in) }, a2);
              return yield this._saveSession(u2), yield this._notifyAllSubscribers("MFA_CHALLENGE_VERIFIED", u2), this._returnResult({ data: a2, error: null });
            }));
          } catch (e3) {
            if ((0, a.f1)(e3)) return this._returnResult({ data: null, error: e3 });
            throw e3;
          }
        });
        return null != this.lock ? this._acquireLock(this.lockAcquireTimeout, t2) : t2();
      });
    }
    _regenerateRecoveryCodes() {
      return __async(this, null, function* () {
        (0, o.bb)(this.experimental);
        try {
          return yield this._useSession((e2) => __async(this, null, function* () {
            var t2;
            let { data: s2, error: i2 } = e2;
            if (i2) return this._returnResult({ data: null, error: i2 });
            let { data: r2, error: a2 } = yield (0, n.cY)(this.fetch, "POST", `${this.url}/factors/recovery-codes/regenerate`, { headers: this.headers, jwt: null === (t2 = null == s2 ? void 0 : s2.session) || void 0 === t2 ? void 0 : t2.access_token });
            return a2 ? this._returnResult({ data: null, error: a2 }) : this._returnResult({ data: r2, error: null });
          }));
        } catch (e2) {
          if ((0, a.f1)(e2)) return this._returnResult({ data: null, error: e2 });
          throw e2;
        }
      });
    }
    _unenrollRecoveryCodes() {
      return __async(this, null, function* () {
        (0, o.bb)(this.experimental);
        try {
          return yield this._useSession((e2) => __async(this, null, function* () {
            var t2;
            let { data: s2, error: i2 } = e2;
            if (i2) return this._returnResult({ data: null, error: i2 });
            let { data: r2, error: a2 } = yield (0, n.cY)(this.fetch, "DELETE", `${this.url}/factors/recovery-codes`, { headers: this.headers, jwt: null === (t2 = null == s2 ? void 0 : s2.session) || void 0 === t2 ? void 0 : t2.access_token });
            return a2 ? this._returnResult({ data: null, error: a2 }) : this._returnResult({ data: r2, error: null });
          }));
        } catch (e2) {
          if ((0, a.f1)(e2)) return this._returnResult({ data: null, error: e2 });
          throw e2;
        }
      });
    }
    _getAuthorizationDetails(e2) {
      return __async(this, null, function* () {
        try {
          return yield this._useSession((t2) => __async(this, null, function* () {
            let { data: { session: s2 }, error: i2 } = t2;
            return i2 ? this._returnResult({ data: null, error: i2 }) : s2 ? yield (0, n.cY)(this.fetch, "GET", `${this.url}/oauth/authorizations/${e2}`, { headers: this.headers, jwt: s2.access_token, xform: (e3) => ({ data: e3, error: null }) }) : this._returnResult({ data: null, error: new a.GF() });
          }));
        } catch (e3) {
          if ((0, a.f1)(e3)) return this._returnResult({ data: null, error: e3 });
          throw e3;
        }
      });
    }
    _approveAuthorization(e2, t2) {
      return __async(this, null, function* () {
        try {
          return yield this._useSession((s2) => __async(this, null, function* () {
            let { data: { session: i2 }, error: r2 } = s2;
            if (r2) return this._returnResult({ data: null, error: r2 });
            if (!i2) return this._returnResult({ data: null, error: new a.GF() });
            let l2 = yield (0, n.cY)(this.fetch, "POST", `${this.url}/oauth/authorizations/${e2}/consent`, { headers: this.headers, jwt: i2.access_token, body: { action: "approve" }, xform: (e3) => ({ data: e3, error: null }) });
            return l2.data && l2.data.redirect_url && (0, o.jU)() && !(null == t2 ? void 0 : t2.skipBrowserRedirect) && window.location.assign(l2.data.redirect_url), l2;
          }));
        } catch (e3) {
          if ((0, a.f1)(e3)) return this._returnResult({ data: null, error: e3 });
          throw e3;
        }
      });
    }
    _denyAuthorization(e2, t2) {
      return __async(this, null, function* () {
        try {
          return yield this._useSession((s2) => __async(this, null, function* () {
            let { data: { session: i2 }, error: r2 } = s2;
            if (r2) return this._returnResult({ data: null, error: r2 });
            if (!i2) return this._returnResult({ data: null, error: new a.GF() });
            let l2 = yield (0, n.cY)(this.fetch, "POST", `${this.url}/oauth/authorizations/${e2}/consent`, { headers: this.headers, jwt: i2.access_token, body: { action: "deny" }, xform: (e3) => ({ data: e3, error: null }) });
            return l2.data && l2.data.redirect_url && (0, o.jU)() && !(null == t2 ? void 0 : t2.skipBrowserRedirect) && window.location.assign(l2.data.redirect_url), l2;
          }));
        } catch (e3) {
          if ((0, a.f1)(e3)) return this._returnResult({ data: null, error: e3 });
          throw e3;
        }
      });
    }
    _listOAuthGrants() {
      return __async(this, null, function* () {
        try {
          return yield this._useSession((e2) => __async(this, null, function* () {
            let { data: { session: t2 }, error: s2 } = e2;
            return s2 ? this._returnResult({ data: null, error: s2 }) : t2 ? yield (0, n.cY)(this.fetch, "GET", `${this.url}/user/oauth/grants`, { headers: this.headers, jwt: t2.access_token, xform: (e3) => ({ data: e3, error: null }) }) : this._returnResult({ data: null, error: new a.GF() });
          }));
        } catch (e2) {
          if ((0, a.f1)(e2)) return this._returnResult({ data: null, error: e2 });
          throw e2;
        }
      });
    }
    _revokeOAuthGrant(e2) {
      return __async(this, null, function* () {
        try {
          return yield this._useSession((t2) => __async(this, null, function* () {
            let { data: { session: s2 }, error: i2 } = t2;
            return i2 ? this._returnResult({ data: null, error: i2 }) : s2 ? (yield (0, n.cY)(this.fetch, "DELETE", `${this.url}/user/oauth/grants`, { headers: this.headers, jwt: s2.access_token, query: { client_id: e2.clientId }, noResolveJson: true }), { data: {}, error: null }) : this._returnResult({ data: null, error: new a.GF() });
          }));
        } catch (e3) {
          if ((0, a.f1)(e3)) return this._returnResult({ data: null, error: e3 });
          throw e3;
        }
      });
    }
    fetchJwk(_0) {
      return __async(this, arguments, function* (e2, t2 = { keys: [] }) {
        let s2 = t2.keys.find((t3) => t3.kid === e2);
        if (s2) return s2;
        let i2 = Date.now();
        if ((s2 = this.jwks.keys.find((t3) => t3.kid === e2)) && this.jwks_cached_at + r.Kd > i2) return s2;
        let { data: a2, error: o2 } = yield (0, n.cY)(this.fetch, "GET", `${this.url}/.well-known/jwks.json`, { headers: this.headers });
        if (o2) throw o2;
        return a2.keys && 0 !== a2.keys.length && (this.jwks = a2, this.jwks_cached_at = i2, s2 = a2.keys.find((t3) => t3.kid === e2)) ? s2 : null;
      });
    }
    getClaims(_0) {
      return __async(this, arguments, function* (e2, t2 = {}) {
        try {
          let s2 = e2;
          if (!s2) {
            let { data: e3, error: t3 } = yield this.getSession();
            if (t3 || !e3.session) return this._returnResult({ data: null, error: t3 });
            s2 = e3.session.access_token;
          }
          let { header: i2, payload: r2, signature: n2, raw: { header: l2, payload: u2 } } = (0, o.xp)(s2);
          if (!(null == t2 ? void 0 : t2.allowExpired)) try {
            (0, o.RZ)(r2.exp);
          } catch (e3) {
            throw new a.UQ(e3 instanceof Error ? e3.message : "JWT validation failed");
          }
          let h2 = !i2.alg || i2.alg.startsWith("HS") || !i2.kid || !("crypto" in globalThis && "subtle" in globalThis.crypto) ? null : yield this.fetchJwk(i2.kid, (null == t2 ? void 0 : t2.keys) ? { keys: t2.keys } : null == t2 ? void 0 : t2.jwks);
          if (!h2) {
            let { error: e3 } = yield this.getUser(s2);
            if (e3) throw e3;
            return { data: { claims: r2, header: i2, signature: n2 }, error: null };
          }
          let c2 = (0, o.Z2)(i2.alg), _2 = yield crypto.subtle.importKey("jwk", h2, c2, true, ["verify"]);
          if (!(yield crypto.subtle.verify(c2, _2, n2, (0, d.sy)(`${l2}.${u2}`)))) throw new a.UQ("Invalid JWT signature");
          return { data: { claims: r2, header: i2, signature: n2 }, error: null };
        } catch (e3) {
          if ((0, a.f1)(e3)) return this._returnResult({ data: null, error: e3 });
          throw e3;
        }
      });
    }
    signInWithPasskey(e2) {
      return __async(this, null, function* () {
        var t2, s2, i2, r2;
        try {
          if (!(0, f.TD)()) return this._returnResult({ data: null, error: new a.Iu("Browser does not support WebAuthn", null) });
          let { data: n2, error: o2 } = yield this._startPasskeyAuthentication({ options: { captchaToken: null === (t2 = null == e2 ? void 0 : e2.options) || void 0 === t2 ? void 0 : t2.captchaToken } });
          if (o2 || !n2) return this._returnResult({ data: null, error: o2 });
          let l2 = (0, f.jE)(n2.options), u2 = null !== (i2 = null === (s2 = null == e2 ? void 0 : e2.options) || void 0 === s2 ? void 0 : s2.signal) && void 0 !== i2 ? i2 : f.$M.createNewAbortSignal(), { data: h2, error: c2 } = yield (0, f.ir)({ publicKey: l2, signal: u2, mediation: null === (r2 = null == e2 ? void 0 : e2.options) || void 0 === r2 ? void 0 : r2.mediation });
          if (c2 || !h2) return this._returnResult({ data: null, error: null != c2 ? c2 : new a.Iu("WebAuthn ceremony failed", null) });
          let d2 = (0, f.eR)(h2);
          return this._verifyPasskeyAuthentication({ challengeId: n2.challenge_id, credential: d2 });
        } catch (e3) {
          if ((0, a.f1)(e3)) return this._returnResult({ data: null, error: e3 });
          throw e3;
        }
      });
    }
    registerPasskey(e2) {
      return __async(this, null, function* () {
        var t2, s2;
        try {
          if (!(0, f.TD)()) return this._returnResult({ data: null, error: new a.Iu("Browser does not support WebAuthn", null) });
          let { data: i2, error: r2 } = yield this._startPasskeyRegistration();
          if (r2 || !i2) return this._returnResult({ data: null, error: r2 });
          let n2 = (0, f.By)(i2.options), o2 = null !== (s2 = null === (t2 = null == e2 ? void 0 : e2.options) || void 0 === t2 ? void 0 : t2.signal) && void 0 !== s2 ? s2 : f.$M.createNewAbortSignal(), { data: l2, error: u2 } = yield (0, f.jl)({ publicKey: n2, signal: o2 });
          if (u2 || !l2) return this._returnResult({ data: null, error: null != u2 ? u2 : new a.Iu("WebAuthn ceremony failed", null) });
          let h2 = (0, f.xd)(l2);
          return this._verifyPasskeyRegistration({ challengeId: i2.challenge_id, credential: h2 });
        } catch (e3) {
          if ((0, a.f1)(e3)) return this._returnResult({ data: null, error: e3 });
          throw e3;
        }
      });
    }
    _startPasskeyRegistration() {
      return __async(this, null, function* () {
        try {
          return yield this._useSession((e2) => __async(this, null, function* () {
            let { data: { session: t2 }, error: s2 } = e2;
            if (s2) return this._returnResult({ data: null, error: s2 });
            if (!t2) return this._returnResult({ data: null, error: new a.GF() });
            let { data: i2, error: r2 } = yield (0, n.cY)(this.fetch, "POST", `${this.url}/passkeys/registration/options`, { headers: this.headers, jwt: t2.access_token, body: {} });
            return r2 ? this._returnResult({ data: null, error: r2 }) : this._returnResult({ data: i2, error: null });
          }));
        } catch (e2) {
          if ((0, a.f1)(e2)) return this._returnResult({ data: null, error: e2 });
          throw e2;
        }
      });
    }
    _verifyPasskeyRegistration(e2) {
      return __async(this, null, function* () {
        try {
          return yield this._useSession((t2) => __async(this, null, function* () {
            let { data: { session: s2 }, error: i2 } = t2;
            if (i2) return this._returnResult({ data: null, error: i2 });
            if (!s2) return this._returnResult({ data: null, error: new a.GF() });
            let { data: r2, error: o2 } = yield (0, n.cY)(this.fetch, "POST", `${this.url}/passkeys/registration/verify`, { headers: this.headers, jwt: s2.access_token, body: { challenge_id: e2.challengeId, credential: e2.credential } });
            return o2 ? this._returnResult({ data: null, error: o2 }) : this._returnResult({ data: r2, error: null });
          }));
        } catch (e3) {
          if ((0, a.f1)(e3)) return this._returnResult({ data: null, error: e3 });
          throw e3;
        }
      });
    }
    _startPasskeyAuthentication(e2) {
      return __async(this, null, function* () {
        var t2;
        try {
          let { data: s2, error: i2 } = yield (0, n.cY)(this.fetch, "POST", `${this.url}/passkeys/authentication/options`, { headers: this.headers, body: { gotrue_meta_security: { captcha_token: null === (t2 = null == e2 ? void 0 : e2.options) || void 0 === t2 ? void 0 : t2.captchaToken } } });
          if (i2) return this._returnResult({ data: null, error: i2 });
          return this._returnResult({ data: s2, error: null });
        } catch (e3) {
          if ((0, a.f1)(e3)) return this._returnResult({ data: null, error: e3 });
          throw e3;
        }
      });
    }
    _verifyPasskeyAuthentication(e2) {
      return __async(this, null, function* () {
        try {
          let { data: t2, error: s2 } = yield (0, n.cY)(this.fetch, "POST", `${this.url}/passkeys/authentication/verify`, { headers: this.headers, body: { challenge_id: e2.challengeId, credential: e2.credential }, xform: n.vI });
          if (s2) return this._returnResult({ data: null, error: s2 });
          return t2.session && (yield this._saveSession(t2.session), yield this._notifyAllSubscribers("SIGNED_IN", t2.session)), this._returnResult({ data: t2, error: null });
        } catch (e3) {
          if ((0, a.f1)(e3)) return this._returnResult({ data: null, error: e3 });
          throw e3;
        }
      });
    }
    _listPasskeys() {
      return __async(this, null, function* () {
        try {
          return yield this._useSession((e2) => __async(this, null, function* () {
            let { data: { session: t2 }, error: s2 } = e2;
            if (s2) return this._returnResult({ data: null, error: s2 });
            if (!t2) return this._returnResult({ data: null, error: new a.GF() });
            let { data: i2, error: r2 } = yield (0, n.cY)(this.fetch, "GET", `${this.url}/passkeys`, { headers: this.headers, jwt: t2.access_token, xform: (e3) => ({ data: e3, error: null }) });
            return r2 ? this._returnResult({ data: null, error: r2 }) : this._returnResult({ data: i2, error: null });
          }));
        } catch (e2) {
          if ((0, a.f1)(e2)) return this._returnResult({ data: null, error: e2 });
          throw e2;
        }
      });
    }
    _updatePasskey(e2) {
      return __async(this, null, function* () {
        try {
          return yield this._useSession((t2) => __async(this, null, function* () {
            let { data: { session: s2 }, error: i2 } = t2;
            if (i2) return this._returnResult({ data: null, error: i2 });
            if (!s2) return this._returnResult({ data: null, error: new a.GF() });
            let { data: r2, error: o2 } = yield (0, n.cY)(this.fetch, "PATCH", `${this.url}/passkeys/${e2.passkeyId}`, { headers: this.headers, jwt: s2.access_token, body: { friendly_name: e2.friendlyName } });
            return o2 ? this._returnResult({ data: null, error: o2 }) : this._returnResult({ data: r2, error: null });
          }));
        } catch (e3) {
          if ((0, a.f1)(e3)) return this._returnResult({ data: null, error: e3 });
          throw e3;
        }
      });
    }
    _deletePasskey(e2) {
      return __async(this, null, function* () {
        try {
          return yield this._useSession((t2) => __async(this, null, function* () {
            let { data: { session: s2 }, error: i2 } = t2;
            if (i2) return this._returnResult({ data: null, error: i2 });
            if (!s2) return this._returnResult({ data: null, error: new a.GF() });
            let { error: r2 } = yield (0, n.cY)(this.fetch, "DELETE", `${this.url}/passkeys/${e2.passkeyId}`, { headers: this.headers, jwt: s2.access_token, noResolveJson: true });
            return r2 ? this._returnResult({ data: null, error: r2 }) : this._returnResult({ data: null, error: null });
          }));
        } catch (e3) {
          if ((0, a.f1)(e3)) return this._returnResult({ data: null, error: e3 });
          throw e3;
        }
      });
    }
  }
  v.nextInstanceID = {}, t.Z = v;
} }]);
