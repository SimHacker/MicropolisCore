var __defProp = Object.defineProperty;
var __typeError = (msg) => {
  throw TypeError(msg);
};
var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
var __publicField = (obj, key, value) => __defNormalProp(obj, typeof key !== "symbol" ? key + "" : key, value);
var __accessCheck = (obj, member, msg) => member.has(obj) || __typeError("Cannot " + msg);
var __privateGet = (obj, member, getter) => (__accessCheck(obj, member, "read from private field"), getter ? getter.call(obj) : member.get(obj));
var __privateAdd = (obj, member, value) => member.has(obj) ? __typeError("Cannot add the same private member more than once") : member instanceof WeakSet ? member.add(obj) : member.set(obj, value);
var __privateSet = (obj, member, value, setter) => (__accessCheck(obj, member, "write to private field"), setter ? setter.call(obj, value) : member.set(obj, value), value);
var __privateMethod = (obj, member, method) => (__accessCheck(obj, member, "access private method"), method);
var _a, _f, _o, _a2, _r2, _t2, _h, _e, _p, _i, _s, _n2, _u, _c, _l, _G_instances, __fn, y_fn, d_fn, w_fn, v_fn, g_fn;
var Vt = Array.isArray, Bt = Array.prototype.indexOf, fe = Array.prototype.includes, Ln = Array.from, jn = Object.defineProperty, ve = Object.getOwnPropertyDescriptor, Gt = Object.getOwnPropertyDescriptors, zt = Object.prototype, Kt = Array.prototype, ut = Object.getPrototypeOf, et = Object.isExtensible;
const $t = () => {
};
function Yn(e) {
  return e();
}
function Xt(e) {
  for (var t = 0; t < e.length; t++) e[t]();
}
function ct() {
  var e, t, n = new Promise((r, s) => {
    e = r, t = s;
  });
  return { promise: n, resolve: e, reject: t };
}
function Hn(e, t) {
  if (Array.isArray(e)) return e;
  if (!(Symbol.iterator in e)) return Array.from(e);
  const n = [];
  for (const r of e) if (n.push(r), n.length === t) break;
  return n;
}
const m = 2, ne = 4, ye = 8, _t = 1 << 24, F = 16, L = 32, B = 64, Zt = 128, x = 512, g = 1024, b = 2048, j = 4096, N = 8192, C = 16384, ae = 32768, tt = 1 << 25, Se = 65536, Fe = 1 << 17, Wt = 1 << 18, ge = 1 << 19, dt = 1 << 20, qn = 1 << 25, re = 65536, Re = 1 << 21, pe = 1 << 22, V = 1 << 23, Q = Symbol("$state"), Un = Symbol("legacy props"), Vn = Symbol(""), H = new class extends Error {
  constructor() {
    super(...arguments);
    __publicField(this, "name", "StaleReactionError");
    __publicField(this, "message", "The reaction that called `getAbortSignal()` was re-run or destroyed");
  }
}(), Gn = !!((_a = globalThis.document) == null ? void 0 : _a.contentType) && globalThis.document.contentType.includes("xml"), Ie = 3, vt = 8;
function Jt() {
  throw new Error("https://svelte.dev/e/async_derived_orphan");
}
function zn(e, t, n) {
  throw new Error("https://svelte.dev/e/each_key_duplicate");
}
function Qt(e) {
  throw new Error("https://svelte.dev/e/effect_in_teardown");
}
function en() {
  throw new Error("https://svelte.dev/e/effect_in_unowned_derived");
}
function tn(e) {
  throw new Error("https://svelte.dev/e/effect_orphan");
}
function nn() {
  throw new Error("https://svelte.dev/e/effect_update_depth_exceeded");
}
function Kn() {
  throw new Error("https://svelte.dev/e/hydration_failed");
}
function $n(e) {
  throw new Error("https://svelte.dev/e/props_invalid_value");
}
function rn() {
  throw new Error("https://svelte.dev/e/state_descriptors_fixed");
}
function sn() {
  throw new Error("https://svelte.dev/e/state_prototype_fixed");
}
function an() {
  throw new Error("https://svelte.dev/e/state_unsafe_mutation");
}
function Xn() {
  throw new Error("https://svelte.dev/e/svelte_boundary_reset_onerror");
}
const Zn = 1, Wn = 2, Jn = 4, Qn = 8, er = 16, tr = 1, nr = 2, rr = 4, sr = 8, ir = 16, ar = 1, lr = 2, ln = "[", fn = "[!", fr = "[?", on = "]", Ue = {}, E = Symbol(), un = "http://www.w3.org/1999/xhtml", or = "http://www.w3.org/2000/svg", ur = "http://www.w3.org/1998/Math/MathML";
function cn() {
  console.warn("https://svelte.dev/e/derived_inert");
}
function Ve(e) {
  console.warn("https://svelte.dev/e/hydration_mismatch");
}
function cr() {
  console.warn("https://svelte.dev/e/select_multiple_invalid_value");
}
function _r() {
  console.warn("https://svelte.dev/e/svelte_boundary_reset_noop");
}
let se = false;
function dr(e) {
  se = e;
}
let S;
function oe(e) {
  if (e === null) throw Ve(), Ue;
  return S = e;
}
function vr() {
  return oe($(S));
}
function hr(e) {
  if (se) {
    if ($(S) !== null) throw Ve(), Ue;
    S = e;
  }
}
function pr(e = 1) {
  if (se) {
    for (var t = e, n = S; t--; ) n = $(n);
    S = n;
  }
}
function wr(e = true) {
  for (var t = 0, n = S; ; ) {
    if (n.nodeType === vt) {
      var r = n.data;
      if (r === on) {
        if (t === 0) return n;
        t -= 1;
      } else (r === ln || r === fn || r[0] === "[" && !isNaN(Number(r.slice(1)))) && (t += 1);
    }
    var s = $(n);
    e && n.remove(), n = s;
  }
}
function yr(e) {
  if (!e || e.nodeType !== vt) throw Ve(), Ue;
  return e.data;
}
function ht(e) {
  return e === this.v;
}
function _n(e, t) {
  return e != e ? t == t : e !== t || e !== null && typeof e == "object" || typeof e == "function";
}
function pt(e) {
  return !_n(e, this.v);
}
let De = false;
function gr() {
  De = true;
}
let T = null;
function ke(e) {
  T = e;
}
function Er(e, t = false, n) {
  T = { p: T, i: false, c: null, e: null, s: e, x: null, r: v, l: De && !t ? { s: null, u: null, $: [] } : null };
}
function br(e) {
  var t = T, n = t.e;
  if (n !== null) {
    t.e = null;
    for (var r of n) It(r);
  }
  return e !== void 0 && (t.x = e), t.i = true, T = t.p, e ?? {};
}
function Ee() {
  return !De || T !== null && T.l === null;
}
let Z = [];
function wt() {
  var e = Z;
  Z = [], Xt(e);
}
function nt(e) {
  if (Z.length === 0 && !he) {
    var t = Z;
    queueMicrotask(() => {
      t === Z && wt();
    });
  }
  Z.push(e);
}
function dn() {
  for (; Z.length > 0; ) wt();
}
function vn(e) {
  var t = v;
  if (t === null) return d.f |= V, e;
  if (!(t.f & ae) && !(t.f & ne)) throw e;
  xe(e, t);
}
function xe(e, t) {
  for (; t !== null; ) {
    if (t.f & Zt) {
      if (!(t.f & ae)) throw e;
      try {
        t.b.error(e);
        return;
      } catch (n) {
        e = n;
      }
    }
    t = t.parent;
  }
  throw e;
}
const hn = -7169;
function y(e, t) {
  e.f = e.f & hn | t;
}
function Be(e) {
  e.f & x || e.deps === null ? y(e, g) : y(e, j);
}
function yt(e) {
  if (e !== null) for (const t of e) !(t.f & m) || !(t.f & re) || (t.f ^= re, yt(t.deps));
}
function pn(e, t, n) {
  e.f & b ? t.add(e) : e.f & j && n.add(e), yt(e.deps), y(e, g);
}
const X = /* @__PURE__ */ new Set();
let w = null, D = null, Le = null, he = false, Ce = false, le = null, Te = null;
var rt = 0;
let wn = 1;
const _G = class _G {
  constructor() {
    __privateAdd(this, _G_instances);
    __publicField(this, "id", wn++);
    __publicField(this, "current", /* @__PURE__ */ new Map());
    __publicField(this, "previous", /* @__PURE__ */ new Map());
    __privateAdd(this, _f, /* @__PURE__ */ new Set());
    __privateAdd(this, _o, /* @__PURE__ */ new Set());
    __privateAdd(this, _a2, /* @__PURE__ */ new Set());
    __privateAdd(this, _r2, /* @__PURE__ */ new Map());
    __privateAdd(this, _t2, /* @__PURE__ */ new Map());
    __privateAdd(this, _h, null);
    __privateAdd(this, _e, []);
    __privateAdd(this, _p, []);
    __privateAdd(this, _i, /* @__PURE__ */ new Set());
    __privateAdd(this, _s, /* @__PURE__ */ new Set());
    __privateAdd(this, _n2, /* @__PURE__ */ new Map());
    __privateAdd(this, _u, /* @__PURE__ */ new Set());
    __publicField(this, "is_fork", false);
    __privateAdd(this, _c, false);
    __privateAdd(this, _l, /* @__PURE__ */ new Set());
  }
  skip_effect(t) {
    __privateGet(this, _n2).has(t) || __privateGet(this, _n2).set(t, { d: [], m: [] }), __privateGet(this, _u).delete(t);
  }
  unskip_effect(t, n = (r) => this.schedule(r)) {
    var r = __privateGet(this, _n2).get(t);
    if (r) {
      __privateGet(this, _n2).delete(t);
      for (var s of r.d) y(s, b), n(s);
      for (s of r.m) y(s, j), n(s);
    }
    __privateGet(this, _u).add(t);
  }
  capture(t, n, r = false) {
    t.v !== E && !this.previous.has(t) && this.previous.set(t, t.v), t.f & V || (this.current.set(t, [n, r]), D == null ? void 0 : D.set(t, n)), this.is_fork || (t.v = n);
  }
  activate() {
    w = this;
  }
  deactivate() {
    w = null, D = null;
  }
  flush() {
    try {
      Ce = true, w = this, __privateMethod(this, _G_instances, d_fn).call(this);
    } finally {
      rt = 0, Le = null, le = null, Te = null, Ce = false, w = null, D = null, ee.clear();
    }
  }
  discard() {
    for (const t of __privateGet(this, _o)) t(this);
    __privateGet(this, _o).clear(), __privateGet(this, _a2).clear(), X.delete(this);
  }
  register_created_effect(t) {
    __privateGet(this, _p).push(t);
  }
  increment(t, n) {
    let r = __privateGet(this, _r2).get(n) ?? 0;
    if (__privateGet(this, _r2).set(n, r + 1), t) {
      let s = __privateGet(this, _t2).get(n) ?? 0;
      __privateGet(this, _t2).set(n, s + 1);
    }
  }
  decrement(t, n, r) {
    let s = __privateGet(this, _r2).get(n) ?? 0;
    if (s === 1 ? __privateGet(this, _r2).delete(n) : __privateGet(this, _r2).set(n, s - 1), t) {
      let i = __privateGet(this, _t2).get(n) ?? 0;
      i === 1 ? __privateGet(this, _t2).delete(n) : __privateGet(this, _t2).set(n, i - 1);
    }
    __privateGet(this, _c) || r || (__privateSet(this, _c, true), nt(() => {
      __privateSet(this, _c, false), this.flush();
    }));
  }
  transfer_effects(t, n) {
    for (const r of t) __privateGet(this, _i).add(r);
    for (const r of n) __privateGet(this, _s).add(r);
    t.clear(), n.clear();
  }
  oncommit(t) {
    __privateGet(this, _f).add(t);
  }
  ondiscard(t) {
    __privateGet(this, _o).add(t);
  }
  on_fork_commit(t) {
    __privateGet(this, _a2).add(t);
  }
  run_fork_commit_callbacks() {
    for (const t of __privateGet(this, _a2)) t(this);
    __privateGet(this, _a2).clear();
  }
  settled() {
    return (__privateGet(this, _h) ?? __privateSet(this, _h, ct())).promise;
  }
  static ensure() {
    if (w === null) {
      const t = w = new _G();
      Ce || (X.add(w), he || nt(() => {
        w === t && t.flush();
      }));
    }
    return w;
  }
  apply() {
    {
      D = null;
      return;
    }
  }
  schedule(t) {
    var _a3;
    if (Le = t, ((_a3 = t.b) == null ? void 0 : _a3.is_pending) && t.f & (ne | ye | _t) && !(t.f & ae)) {
      t.b.defer_effect(t);
      return;
    }
    for (var n = t; n.parent !== null; ) {
      n = n.parent;
      var r = n.f;
      if (le !== null && n === v && (d === null || !(d.f & m))) return;
      if (r & (B | L)) {
        if (!(r & g)) return;
        n.f ^= g;
      }
    }
    __privateGet(this, _e).push(n);
  }
};
_f = new WeakMap();
_o = new WeakMap();
_a2 = new WeakMap();
_r2 = new WeakMap();
_t2 = new WeakMap();
_h = new WeakMap();
_e = new WeakMap();
_p = new WeakMap();
_i = new WeakMap();
_s = new WeakMap();
_n2 = new WeakMap();
_u = new WeakMap();
_c = new WeakMap();
_l = new WeakMap();
_G_instances = new WeakSet();
__fn = function() {
  return this.is_fork || __privateGet(this, _t2).size > 0;
};
y_fn = function() {
  for (const r of __privateGet(this, _l)) for (const s of __privateGet(r, _t2).keys()) {
    for (var t = false, n = s; n.parent !== null; ) {
      if (__privateGet(this, _n2).has(n)) {
        t = true;
        break;
      }
      n = n.parent;
    }
    if (!t) return true;
  }
  return false;
};
d_fn = function() {
  var _a3, _b;
  if (rt++ > 1e3 && (X.delete(this), gn()), !__privateMethod(this, _G_instances, __fn).call(this)) {
    for (const a of __privateGet(this, _i)) __privateGet(this, _s).delete(a), y(a, b), this.schedule(a);
    for (const a of __privateGet(this, _s)) y(a, j), this.schedule(a);
  }
  const t = __privateGet(this, _e);
  __privateSet(this, _e, []), this.apply();
  var n = le = [], r = [], s = Te = [];
  for (const a of t) try {
    __privateMethod(this, _G_instances, w_fn).call(this, a, n, r);
  } catch (l) {
    throw bt(a), l;
  }
  if (w = null, s.length > 0) {
    var i = _G.ensure();
    for (const a of s) i.schedule(a);
  }
  if (le = null, Te = null, __privateMethod(this, _G_instances, __fn).call(this) || __privateMethod(this, _G_instances, y_fn).call(this)) {
    __privateMethod(this, _G_instances, v_fn).call(this, r), __privateMethod(this, _G_instances, v_fn).call(this, n);
    for (const [a, l] of __privateGet(this, _n2)) Et(a, l);
  } else {
    __privateGet(this, _r2).size === 0 && X.delete(this), __privateGet(this, _i).clear(), __privateGet(this, _s).clear();
    for (const a of __privateGet(this, _f)) a(this);
    __privateGet(this, _f).clear(), st(r), st(n), (_a3 = __privateGet(this, _h)) == null ? void 0 : _a3.resolve();
  }
  var o = w;
  if (__privateGet(this, _e).length > 0) {
    const a = o ?? (o = this);
    __privateGet(a, _e).push(...__privateGet(this, _e).filter((l) => !__privateGet(a, _e).includes(l)));
  }
  o !== null && (X.add(o), __privateMethod(_b = o, _G_instances, d_fn).call(_b));
};
w_fn = function(t, n, r) {
  t.f ^= g;
  for (var s = t.first; s !== null; ) {
    var i = s.f, o = (i & (L | B)) !== 0, a = o && (i & g) !== 0, l = a || (i & N) !== 0 || __privateGet(this, _n2).has(s);
    if (!l && s.fn !== null) {
      o ? s.f ^= g : i & ne ? n.push(s) : be(s) && (i & F && __privateGet(this, _s).add(s), ce(s));
      var u = s.first;
      if (u !== null) {
        s = u;
        continue;
      }
    }
    for (; s !== null; ) {
      var f = s.next;
      if (f !== null) {
        s = f;
        break;
      }
      s = s.parent;
    }
  }
};
v_fn = function(t) {
  for (var n = 0; n < t.length; n += 1) pn(t[n], __privateGet(this, _i), __privateGet(this, _s));
};
g_fn = function() {
  var _a3, _b, _c2;
  for (const f of X) {
    var t = f.id < this.id, n = [];
    for (const [c, [_, p]] of this.current) {
      if (f.current.has(c)) {
        var r = f.current.get(c)[0];
        if (t && _ !== r) f.current.set(c, [_, p]);
        else continue;
      }
      n.push(c);
    }
    var s = [...f.current.keys()].filter((c) => !this.current.has(c));
    if (s.length === 0) t && f.discard();
    else if (n.length > 0) {
      if (t) for (const c of __privateGet(this, _u)) f.unskip_effect(c, (_) => {
        var _a4;
        _.f & (F | pe) ? f.schedule(_) : __privateMethod(_a4 = f, _G_instances, v_fn).call(_a4, [_]);
      });
      f.activate();
      var i = /* @__PURE__ */ new Set(), o = /* @__PURE__ */ new Map();
      for (var a of n) gt(a, s, i, o);
      o = /* @__PURE__ */ new Map();
      var l = [...f.current.keys()].filter((c) => this.current.has(c) ? this.current.get(c)[0] !== c : true);
      for (const c of __privateGet(this, _p)) !(c.f & (C | N | Fe)) && Ge(c, l, o) && (c.f & (pe | F) ? (y(c, b), f.schedule(c)) : __privateGet(f, _i).add(c));
      if (__privateGet(f, _e).length > 0) {
        f.apply();
        for (var u of __privateGet(f, _e)) __privateMethod(_a3 = f, _G_instances, w_fn).call(_a3, u, [], []);
        __privateSet(f, _e, []);
      }
      f.deactivate();
    }
  }
  for (const f of X) __privateGet(f, _l).has(this) && (__privateGet(f, _l).delete(this), __privateGet(f, _l).size === 0 && !__privateMethod(_b = f, _G_instances, __fn).call(_b) && (f.activate(), __privateMethod(_c2 = f, _G_instances, d_fn).call(_c2)));
};
let G = _G;
function yn(e) {
  var t = he;
  he = true;
  try {
    for (var n; ; ) {
      if (dn(), w === null) return n;
      w.flush();
    }
  } finally {
    he = t;
  }
}
function gn() {
  try {
    nn();
  } catch (e) {
    xe(e, Le);
  }
}
let Y = null;
function st(e) {
  var t = e.length;
  if (t !== 0) {
    for (var n = 0; n < t; ) {
      var r = e[n++];
      if (!(r.f & (C | N)) && be(r) && (Y = /* @__PURE__ */ new Set(), ce(r), r.deps === null && r.first === null && r.nodes === null && r.teardown === null && r.ac === null && Pt(r), (Y == null ? void 0 : Y.size) > 0)) {
        ee.clear();
        for (const s of Y) {
          if (s.f & (C | N)) continue;
          const i = [s];
          let o = s.parent;
          for (; o !== null; ) Y.has(o) && (Y.delete(o), i.push(o)), o = o.parent;
          for (let a = i.length - 1; a >= 0; a--) {
            const l = i[a];
            l.f & (C | N) || ce(l);
          }
        }
        Y.clear();
      }
    }
    Y = null;
  }
}
function gt(e, t, n, r) {
  if (!n.has(e) && (n.add(e), e.reactions !== null)) for (const s of e.reactions) {
    const i = s.f;
    i & m ? gt(s, t, n, r) : i & (pe | F) && !(i & b) && Ge(s, t, r) && (y(s, b), ze(s));
  }
}
function Ge(e, t, n) {
  const r = n.get(e);
  if (r !== void 0) return r;
  if (e.deps !== null) for (const s of e.deps) {
    if (fe.call(t, s)) return true;
    if (s.f & m && Ge(s, t, n)) return n.set(s, true), true;
  }
  return n.set(e, false), false;
}
function ze(e) {
  w.schedule(e);
}
function Et(e, t) {
  if (!(e.f & L && e.f & g)) {
    e.f & b ? t.d.push(e) : e.f & j && t.m.push(e), y(e, g);
    for (var n = e.first; n !== null; ) Et(n, t), n = n.next;
  }
}
function bt(e) {
  y(e, g);
  for (var t = e.first; t !== null; ) bt(t), t = t.next;
}
function mt(e, t, n, r) {
  const s = Ee() ? $e : mn;
  var i = e.filter((_) => !_.settled);
  if (n.length === 0 && i.length === 0) {
    r(t.map(s));
    return;
  }
  var o = v, a = En(), l = i.length === 1 ? i[0].promise : i.length > 1 ? Promise.all(i.map((_) => _.promise)) : null;
  function u(_) {
    a();
    try {
      r(_);
    } catch (p) {
      o.f & C || xe(p, o);
    }
    Ne();
  }
  if (n.length === 0) {
    l.then(() => u(t.map(s)));
    return;
  }
  var f = Ke();
  function c() {
    Promise.all(n.map((_) => bn(_))).then((_) => u([...t.map(s), ..._])).catch((_) => xe(_, o)).finally(() => f());
  }
  l ? l.then(() => {
    a(), c(), Ne();
  }) : c();
}
function En() {
  var e = v, t = d, n = T, r = w;
  return function(i = true) {
    ue(e), K(t), ke(n), i && !(e.f & C) && (r == null ? void 0 : r.activate(), r == null ? void 0 : r.apply());
  };
}
function Ne(e = true) {
  ue(null), K(null), ke(null), e && (w == null ? void 0 : w.deactivate());
}
function Ke() {
  var e = v, t = e.b, n = w, r = t.is_rendered();
  return t.update_pending_count(1, n), n.increment(r, e), (s = false) => {
    t.update_pending_count(-1, n), n.decrement(r, e, s);
  };
}
function $e(e) {
  var t = m | b;
  return v !== null && (v.f |= ge), { ctx: T, deps: null, effects: null, equals: ht, f: t, fn: e, reactions: null, rv: 0, v: E, wv: 0, parent: v, ac: null };
}
function bn(e, t, n) {
  let r = v;
  r === null && Jt();
  var s = void 0, i = Ze(E), o = !d, a = /* @__PURE__ */ new Map();
  return In(() => {
    var _a3;
    var l = v, u = ct();
    s = u.promise;
    try {
      Promise.resolve(e()).then(u.resolve, u.reject).finally(Ne);
    } catch (p) {
      u.reject(p), Ne();
    }
    var f = w;
    if (o) {
      if (l.f & ae) var c = Ke();
      if (r.b.is_rendered()) (_a3 = a.get(f)) == null ? void 0 : _a3.reject(H), a.delete(f);
      else {
        for (const p of a.values()) p.reject(H);
        a.clear();
      }
      a.set(f, u);
    }
    const _ = (p, h = void 0) => {
      if (c) {
        var I = h === H;
        c(I);
      }
      if (!(h === H || l.f & C)) {
        if (f.activate(), h) i.f |= V, Ye(i, h);
        else {
          i.f & V && (i.f ^= V), Ye(i, p);
          for (const [_e2, me] of a) {
            if (a.delete(_e2), _e2 === f) break;
            me.reject(H);
          }
        }
        f.deactivate();
      }
    };
    u.promise.then(_, (p) => _(null, p || "unknown"));
  }), On(() => {
    for (const l of a.values()) l.reject(H);
  }), new Promise((l) => {
    function u(f) {
      function c() {
        f === s ? l(i) : u(s);
      }
      f.then(c, c);
    }
    u(s);
  });
}
function mr(e) {
  const t = $e(e);
  return Ft(t), t;
}
function mn(e) {
  const t = $e(e);
  return t.equals = pt, t;
}
function Tn(e) {
  var t = e.effects;
  if (t !== null) {
    e.effects = null;
    for (var n = 0; n < t.length; n += 1) ie(t[n]);
  }
}
function Xe(e) {
  var t, n = v, r = e.parent;
  if (!z && r !== null && r.f & (C | N)) return cn(), e.v;
  ue(r);
  try {
    e.f &= ~re, Tn(e), t = Ht(e);
  } finally {
    ue(n);
  }
  return t;
}
function Tt(e) {
  var t = Xe(e);
  if (!e.equals(t) && (e.wv = jt(), (!(w == null ? void 0 : w.is_fork) || e.deps === null) && (w !== null ? w.capture(e, t, true) : e.v = t, e.deps === null))) {
    y(e, g);
    return;
  }
  z || (D !== null ? (Ot() || (w == null ? void 0 : w.is_fork)) && D.set(e, t) : Be(e));
}
function An(e) {
  var _a3, _b;
  if (e.effects !== null) for (const t of e.effects) (t.teardown || t.ac) && ((_a3 = t.teardown) == null ? void 0 : _a3.call(t), (_b = t.ac) == null ? void 0 : _b.abort(H), t.teardown = $t, t.ac = null, we(t, 0), Qe(t));
}
function At(e) {
  if (e.effects !== null) for (const t of e.effects) t.teardown && ce(t);
}
let je = /* @__PURE__ */ new Set();
const ee = /* @__PURE__ */ new Map();
let St = false;
function Ze(e, t) {
  var n = { f: 0, v: e, reactions: null, equals: ht, rv: 0, wv: 0 };
  return n;
}
function q(e, t) {
  const n = Ze(e);
  return Ft(n), n;
}
function Tr(e, t = false, n = true) {
  var _a3;
  const r = Ze(e);
  return t || (r.equals = pt), De && n && T !== null && T.l !== null && ((_a3 = T.l).s ?? (_a3.s = [])).push(r), r;
}
function U(e, t, n = false) {
  d !== null && (!P || d.f & Fe) && Ee() && d.f & (m | F | pe | Fe) && (O === null || !fe.call(O, e)) && an();
  let r = n ? de(t) : t;
  return Ye(e, r, Te);
}
function Ye(e, t, n = null) {
  if (!e.equals(t)) {
    ee.set(e, z ? t : e.v);
    var r = G.ensure();
    if (r.capture(e, t), e.f & m) {
      const s = e;
      e.f & b && Xe(s), D === null && Be(s);
    }
    e.wv = jt(), Rt(e, b, n), Ee() && v !== null && v.f & g && !(v.f & (L | B)) && (k === null ? Mn([e]) : k.push(e)), !r.is_fork && je.size > 0 && !St && Sn();
  }
  return t;
}
function Sn() {
  St = false;
  for (const e of je) e.f & g && y(e, j), be(e) && ce(e);
  je.clear();
}
function Ar(e, t = 1) {
  var n = J(e), r = t === 1 ? n++ : n--;
  return U(e, n), r;
}
function Me(e) {
  U(e, e.v + 1);
}
function Rt(e, t, n) {
  var r = e.reactions;
  if (r !== null) for (var s = Ee(), i = r.length, o = 0; o < i; o++) {
    var a = r[o], l = a.f;
    if (!(!s && a === v)) {
      var u = (l & b) === 0;
      if (u && y(a, t), l & m) {
        var f = a;
        D == null ? void 0 : D.delete(f), l & re || (l & x && (v === null || !(v.f & Re)) && (a.f |= re), Rt(f, j, n));
      } else if (u) {
        var c = a;
        l & F && Y !== null && Y.add(c), n !== null ? n.push(c) : ze(c);
      }
    }
  }
}
function de(e) {
  if (typeof e != "object" || e === null || Q in e) return e;
  const t = ut(e);
  if (t !== zt && t !== Kt) return e;
  var n = /* @__PURE__ */ new Map(), r = Vt(e), s = q(0), i = te, o = (a) => {
    if (te === i) return a();
    var l = d, u = te;
    K(null), ot(i);
    var f = a();
    return K(l), ot(u), f;
  };
  return r && n.set("length", q(e.length)), new Proxy(e, { defineProperty(a, l, u) {
    (!("value" in u) || u.configurable === false || u.enumerable === false || u.writable === false) && rn();
    var f = n.get(l);
    return f === void 0 ? o(() => {
      var c = q(u.value);
      return n.set(l, c), c;
    }) : U(f, u.value, true), true;
  }, deleteProperty(a, l) {
    var u = n.get(l);
    if (u === void 0) {
      if (l in a) {
        const f = o(() => q(E));
        n.set(l, f), Me(s);
      }
    } else U(u, E), Me(s);
    return true;
  }, get(a, l, u) {
    var _a3;
    if (l === Q) return e;
    var f = n.get(l), c = l in a;
    if (f === void 0 && (!c || ((_a3 = ve(a, l)) == null ? void 0 : _a3.writable)) && (f = o(() => {
      var p = de(c ? a[l] : E), h = q(p);
      return h;
    }), n.set(l, f)), f !== void 0) {
      var _ = J(f);
      return _ === E ? void 0 : _;
    }
    return Reflect.get(a, l, u);
  }, getOwnPropertyDescriptor(a, l) {
    var u = Reflect.getOwnPropertyDescriptor(a, l);
    if (u && "value" in u) {
      var f = n.get(l);
      f && (u.value = J(f));
    } else if (u === void 0) {
      var c = n.get(l), _ = c == null ? void 0 : c.v;
      if (c !== void 0 && _ !== E) return { enumerable: true, configurable: true, value: _, writable: true };
    }
    return u;
  }, has(a, l) {
    var _a3;
    if (l === Q) return true;
    var u = n.get(l), f = u !== void 0 && u.v !== E || Reflect.has(a, l);
    if (u !== void 0 || v !== null && (!f || ((_a3 = ve(a, l)) == null ? void 0 : _a3.writable))) {
      u === void 0 && (u = o(() => {
        var _ = f ? de(a[l]) : E, p = q(_);
        return p;
      }), n.set(l, u));
      var c = J(u);
      if (c === E) return false;
    }
    return f;
  }, set(a, l, u, f) {
    var _a3;
    var c = n.get(l), _ = l in a;
    if (r && l === "length") for (var p = u; p < c.v; p += 1) {
      var h = n.get(p + "");
      h !== void 0 ? U(h, E) : p in a && (h = o(() => q(E)), n.set(p + "", h));
    }
    if (c === void 0) (!_ || ((_a3 = ve(a, l)) == null ? void 0 : _a3.writable)) && (c = o(() => q(void 0)), U(c, de(u)), n.set(l, c));
    else {
      _ = c.v !== E;
      var I = o(() => de(u));
      U(c, I);
    }
    var _e2 = Reflect.getOwnPropertyDescriptor(a, l);
    if ((_e2 == null ? void 0 : _e2.set) && _e2.set.call(f, u), !_) {
      if (r && typeof l == "string") {
        var me = n.get("length"), Pe = Number(l);
        Number.isInteger(Pe) && Pe >= me.v && U(me, Pe + 1);
      }
      Me(s);
    }
    return true;
  }, ownKeys(a) {
    J(s);
    var l = Reflect.ownKeys(a).filter((c) => {
      var _ = n.get(c);
      return _ === void 0 || _.v !== E;
    });
    for (var [u, f] of n) f.v !== E && !(u in a) && l.push(u);
    return l;
  }, setPrototypeOf() {
    sn();
  } });
}
function it(e) {
  try {
    if (e !== null && typeof e == "object" && Q in e) return e[Q];
  } catch {
  }
  return e;
}
function Sr(e, t) {
  return Object.is(it(e), it(t));
}
var at, Rn, kn, kt, xt;
function Rr() {
  if (at === void 0) {
    at = window, Rn = document, kn = /Firefox/.test(navigator.userAgent);
    var e = Element.prototype, t = Node.prototype, n = Text.prototype;
    kt = ve(t, "firstChild").get, xt = ve(t, "nextSibling").get, et(e) && (e.__click = void 0, e.__className = void 0, e.__attributes = null, e.__style = void 0, e.__e = void 0), et(n) && (n.__t = void 0);
  }
}
function Oe(e = "") {
  return document.createTextNode(e);
}
function He(e) {
  return kt.call(e);
}
function $(e) {
  return xt.call(e);
}
function kr(e, t) {
  if (!se) return He(e);
  var n = He(S);
  if (n === null) n = S.appendChild(Oe());
  else if (t && n.nodeType !== Ie) {
    var r = Oe();
    return n == null ? void 0 : n.before(r), oe(r), r;
  }
  return t && We(n), oe(n), n;
}
function xr(e, t = false) {
  if (!se) {
    var n = He(e);
    return n instanceof Comment && n.data === "" ? $(n) : n;
  }
  if (t) {
    if ((S == null ? void 0 : S.nodeType) !== Ie) {
      var r = Oe();
      return S == null ? void 0 : S.before(r), oe(r), r;
    }
    We(S);
  }
  return S;
}
function Nr(e, t = 1, n = false) {
  let r = se ? S : e;
  for (var s; t--; ) s = r, r = $(r);
  if (!se) return r;
  if (n) {
    if ((r == null ? void 0 : r.nodeType) !== Ie) {
      var i = Oe();
      return r === null ? s == null ? void 0 : s.after(i) : r.before(i), oe(i), i;
    }
    We(r);
  }
  return oe(r), r;
}
function Or(e) {
  e.textContent = "";
}
function Ir() {
  return false;
}
function Dr(e, t, n) {
  return document.createElementNS(t ?? un, e, void 0);
}
function Pr(e = "") {
  return document.createComment(e);
}
function We(e) {
  if (e.nodeValue.length < 65536) return;
  let t = e.nextSibling;
  for (; t !== null && t.nodeType === Ie; ) t.remove(), e.nodeValue += t.nodeValue, t = e.nextSibling;
}
let lt = false;
function xn() {
  lt || (lt = true, document.addEventListener("reset", (e) => {
    Promise.resolve().then(() => {
      var _a3;
      if (!e.defaultPrevented) for (const t of e.target.elements) (_a3 = t.__on_r) == null ? void 0 : _a3.call(t);
    });
  }, { capture: true }));
}
function Je(e) {
  var t = d, n = v;
  K(null), ue(null);
  try {
    return e();
  } finally {
    K(t), ue(n);
  }
}
function Cr(e, t, n, r = n) {
  e.addEventListener(t, () => Je(n));
  const s = e.__on_r;
  s ? e.__on_r = () => {
    s(), r(true);
  } : e.__on_r = () => r(true), xn();
}
function Nt(e) {
  v === null && (d === null && tn(), en()), z && Qt();
}
function Nn(e, t) {
  var n = t.last;
  n === null ? t.last = t.first = e : (n.next = e, e.prev = n, t.last = e);
}
function M(e, t) {
  var n = v;
  n !== null && n.f & N && (e |= N);
  var r = { ctx: T, deps: null, nodes: null, f: e | b | x, first: null, fn: t, last: null, next: null, parent: n, b: n && n.b, prev: null, teardown: null, wv: 0, ac: null };
  w == null ? void 0 : w.register_created_effect(r);
  var s = r;
  if (e & ne) le !== null ? le.push(r) : G.ensure().schedule(r);
  else if (t !== null) {
    try {
      ce(r);
    } catch (o) {
      throw ie(r), o;
    }
    s.deps === null && s.teardown === null && s.nodes === null && s.first === s.last && !(s.f & ge) && (s = s.first, e & F && e & Se && s !== null && (s.f |= Se));
  }
  if (s !== null && (s.parent = n, n !== null && Nn(s, n), d !== null && d.f & m && !(e & B))) {
    var i = d;
    (i.effects ?? (i.effects = [])).push(s);
  }
  return r;
}
function Ot() {
  return d !== null && !P;
}
function On(e) {
  const t = M(ye, null);
  return y(t, g), t.teardown = e, t;
}
function Mr(e) {
  Nt();
  var t = v.f, n = !d && (t & L) !== 0 && (t & ae) === 0;
  if (n) {
    var r = T;
    (r.e ?? (r.e = [])).push(e);
  } else return It(e);
}
function It(e) {
  return M(ne | dt, e);
}
function Fr(e) {
  return Nt(), M(ye | dt, e);
}
function Lr(e) {
  G.ensure();
  const t = M(B | ge, e);
  return (n = {}) => new Promise((r) => {
    n.outro ? Cn(t, () => {
      ie(t), r(void 0);
    }) : (ie(t), r(void 0));
  });
}
function jr(e) {
  return M(ne, e);
}
function In(e) {
  return M(pe | ge, e);
}
function Yr(e, t = 0) {
  return M(ye | t, e);
}
function Hr(e, t = [], n = [], r = []) {
  mt(r, t, n, (s) => {
    M(ye, () => e(...s.map(J)));
  });
}
function qr(e, t = [], n = [], r = []) {
  if (n.length > 0 || r.length > 0) var s = Ke();
  mt(r, t, n, (i) => {
    M(ne, () => e(...i.map(J))), s && s();
  });
}
function Ur(e, t = 0) {
  var n = M(F | t, e);
  return n;
}
function Vr(e) {
  return M(L | ge, e);
}
function Dt(e) {
  var t = e.teardown;
  if (t !== null) {
    const n = z, r = d;
    ft(true), K(null);
    try {
      t.call(null);
    } finally {
      ft(n), K(r);
    }
  }
}
function Qe(e, t = false) {
  var n = e.first;
  for (e.first = e.last = null; n !== null; ) {
    const s = n.ac;
    s !== null && Je(() => {
      s.abort(H);
    });
    var r = n.next;
    n.f & B ? n.parent = null : ie(n, t), n = r;
  }
}
function Dn(e) {
  for (var t = e.first; t !== null; ) {
    var n = t.next;
    t.f & L || ie(t), t = n;
  }
}
function ie(e, t = true) {
  var n = false;
  (t || e.f & Wt) && e.nodes !== null && e.nodes.end !== null && (Pn(e.nodes.start, e.nodes.end), n = true), y(e, tt), Qe(e, t && !n), we(e, 0);
  var r = e.nodes && e.nodes.t;
  if (r !== null) for (const i of r) i.stop();
  Dt(e), e.f ^= tt, e.f |= C;
  var s = e.parent;
  s !== null && s.first !== null && Pt(e), e.next = e.prev = e.teardown = e.ctx = e.deps = e.fn = e.nodes = e.ac = e.b = null;
}
function Pn(e, t) {
  for (; e !== null; ) {
    var n = e === t ? null : $(e);
    e.remove(), e = n;
  }
}
function Pt(e) {
  var t = e.parent, n = e.prev, r = e.next;
  n !== null && (n.next = r), r !== null && (r.prev = n), t !== null && (t.first === e && (t.first = r), t.last === e && (t.last = n));
}
function Cn(e, t, n = true) {
  var r = [];
  Ct(e, r, true);
  var s = () => {
    n && ie(e), t && t();
  }, i = r.length;
  if (i > 0) {
    var o = () => --i || s();
    for (var a of r) a.out(o);
  } else s();
}
function Ct(e, t, n) {
  if (!(e.f & N)) {
    e.f ^= N;
    var r = e.nodes && e.nodes.t;
    if (r !== null) for (const a of r) (a.is_global || n) && t.push(a);
    for (var s = e.first; s !== null; ) {
      var i = s.next;
      if (!(s.f & B)) {
        var o = (s.f & Se) !== 0 || (s.f & L) !== 0 && (e.f & F) !== 0;
        Ct(s, t, o ? n : false);
      }
      s = i;
    }
  }
}
function Br(e) {
  Mt(e, true);
}
function Mt(e, t) {
  if (e.f & N) {
    e.f ^= N, e.f & g || (y(e, b), G.ensure().schedule(e));
    for (var n = e.first; n !== null; ) {
      var r = n.next, s = (n.f & Se) !== 0 || (n.f & L) !== 0;
      Mt(n, s ? t : false), n = r;
    }
    var i = e.nodes && e.nodes.t;
    if (i !== null) for (const o of i) (o.is_global || t) && o.in();
  }
}
function Gr(e, t) {
  if (e.nodes) for (var n = e.nodes.start, r = e.nodes.end; n !== null; ) {
    var s = n === r ? null : $(n);
    t.append(n), n = s;
  }
}
let Ae = false, z = false;
function ft(e) {
  z = e;
}
let d = null, P = false;
function K(e) {
  d = e;
}
let v = null;
function ue(e) {
  v = e;
}
let O = null;
function Ft(e) {
  d !== null && (O === null ? O = [e] : O.push(e));
}
let A = null, R = 0, k = null;
function Mn(e) {
  k = e;
}
let Lt = 1, W = 0, te = W;
function ot(e) {
  te = e;
}
function jt() {
  return ++Lt;
}
function be(e) {
  var t = e.f;
  if (t & b) return true;
  if (t & m && (e.f &= ~re), t & j) {
    for (var n = e.deps, r = n.length, s = 0; s < r; s++) {
      var i = n[s];
      if (be(i) && Tt(i), i.wv > e.wv) return true;
    }
    t & x && D === null && y(e, g);
  }
  return false;
}
function Yt(e, t, n = true) {
  var r = e.reactions;
  if (r !== null && !(O !== null && fe.call(O, e))) for (var s = 0; s < r.length; s++) {
    var i = r[s];
    i.f & m ? Yt(i, t, false) : t === i && (n ? y(i, b) : i.f & g && y(i, j), ze(i));
  }
}
function Ht(e) {
  var _a3;
  var t = A, n = R, r = k, s = d, i = O, o = T, a = P, l = te, u = e.f;
  A = null, R = 0, k = null, d = u & (L | B) ? null : e, O = null, ke(e.ctx), P = false, te = ++W, e.ac !== null && (Je(() => {
    e.ac.abort(H);
  }), e.ac = null);
  try {
    e.f |= Re;
    var f = e.fn, c = f();
    e.f |= ae;
    var _ = e.deps, p = w == null ? void 0 : w.is_fork;
    if (A !== null) {
      var h;
      if (p || we(e, R), _ !== null && R > 0) for (_.length = R + A.length, h = 0; h < A.length; h++) _[R + h] = A[h];
      else e.deps = _ = A;
      if (Ot() && e.f & x) for (h = R; h < _.length; h++) ((_a3 = _[h]).reactions ?? (_a3.reactions = [])).push(e);
    } else !p && _ !== null && R < _.length && (we(e, R), _.length = R);
    if (Ee() && k !== null && !P && _ !== null && !(e.f & (m | j | b))) for (h = 0; h < k.length; h++) Yt(k[h], e);
    if (s !== null && s !== e) {
      if (W++, s.deps !== null) for (let I = 0; I < n; I += 1) s.deps[I].rv = W;
      if (t !== null) for (const I of t) I.rv = W;
      k !== null && (r === null ? r = k : r.push(...k));
    }
    return e.f & V && (e.f ^= V), c;
  } catch (I) {
    return vn(I);
  } finally {
    e.f ^= Re, A = t, R = n, k = r, d = s, O = i, ke(o), P = a, te = l;
  }
}
function Fn(e, t) {
  let n = t.reactions;
  if (n !== null) {
    var r = Bt.call(n, e);
    if (r !== -1) {
      var s = n.length - 1;
      s === 0 ? n = t.reactions = null : (n[r] = n[s], n.pop());
    }
  }
  if (n === null && t.f & m && (A === null || !fe.call(A, t))) {
    var i = t;
    i.f & x && (i.f ^= x, i.f &= ~re), i.v !== E && Be(i), An(i), we(i, 0);
  }
}
function we(e, t) {
  var n = e.deps;
  if (n !== null) for (var r = t; r < n.length; r++) Fn(e, n[r]);
}
function ce(e) {
  var t = e.f;
  if (!(t & C)) {
    y(e, g);
    var n = v, r = Ae;
    v = e, Ae = true;
    try {
      t & (F | _t) ? Dn(e) : Qe(e), Dt(e);
      var s = Ht(e);
      e.teardown = typeof s == "function" ? s : null, e.wv = Lt;
      var i;
    } finally {
      Ae = r, v = n;
    }
  }
}
async function zr() {
  await Promise.resolve(), yn();
}
function Kr() {
  return G.ensure().settled();
}
function J(e) {
  var t = e.f, n = (t & m) !== 0;
  if (d !== null && !P) {
    var r = v !== null && (v.f & C) !== 0;
    if (!r && (O === null || !fe.call(O, e))) {
      var s = d.deps;
      if (d.f & Re) e.rv < W && (e.rv = W, A === null && s !== null && s[R] === e ? R++ : A === null ? A = [e] : A.push(e));
      else {
        (d.deps ?? (d.deps = [])).push(e);
        var i = e.reactions;
        i === null ? e.reactions = [d] : fe.call(i, d) || i.push(d);
      }
    }
  }
  if (z && ee.has(e)) return ee.get(e);
  if (n) {
    var o = e;
    if (z) {
      var a = o.v;
      return (!(o.f & g) && o.reactions !== null || Ut(o)) && (a = Xe(o)), ee.set(o, a), a;
    }
    var l = (o.f & x) === 0 && !P && d !== null && (Ae || (d.f & x) !== 0), u = (o.f & ae) === 0;
    be(o) && (l && (o.f |= x), Tt(o)), l && !u && (At(o), qt(o));
  }
  if (D == null ? void 0 : D.has(e)) return D.get(e);
  if (e.f & V) throw e.v;
  return e.v;
}
function qt(e) {
  if (e.f |= x, e.deps !== null) for (const t of e.deps) (t.reactions ?? (t.reactions = [])).push(e), t.f & m && !(t.f & x) && (At(t), qt(t));
}
function Ut(e) {
  if (e.v === E) return true;
  if (e.deps === null) return false;
  for (const t of e.deps) if (ee.has(t) || t.f & m && Ut(t)) return true;
  return false;
}
function $r(e) {
  var t = P;
  try {
    return P = true, e();
  } finally {
    P = t;
  }
}
function Xr(e) {
  if (!(typeof e != "object" || !e || e instanceof EventTarget)) {
    if (Q in e) qe(e);
    else if (!Array.isArray(e)) for (let t in e) {
      const n = e[t];
      typeof n == "object" && n && Q in n && qe(n);
    }
  }
}
function qe(e, t = /* @__PURE__ */ new Set()) {
  if (typeof e == "object" && e !== null && !(e instanceof EventTarget) && !t.has(e)) {
    t.add(e), e instanceof Date && e.getTime();
    for (let r in e) try {
      qe(e[r], t);
    } catch {
    }
    const n = ut(e);
    if (n !== Object.prototype && n !== Array.prototype && n !== Map.prototype && n !== Set.prototype && n !== Date.prototype) {
      const r = Gt(n);
      for (let s in r) {
        const i = r[s].get;
        if (i) try {
          i.call(e);
        } catch {
        }
      }
    }
  }
}
export {
  Rn as $,
  Fr as A,
  Mr as B,
  vt as C,
  tt as D,
  Yn as E,
  Xt as F,
  Xr as G,
  Ue as H,
  $e as I,
  gr as J,
  Br as K,
  ie as L,
  Cn as M,
  or as N,
  Oe as O,
  Vr as P,
  w as Q,
  Gr as R,
  Q as S,
  Ir as T,
  Ur as U,
  Se as V,
  yr as W,
  wr as X,
  dr as Y,
  De as Z,
  Wt as _,
  br as a,
  Sr as a$,
  ge as a0,
  un as a1,
  ut as a2,
  Gt as a3,
  Vn as a4,
  Gn as a5,
  nt as a6,
  xn as a7,
  q as a8,
  U as a9,
  Zt as aA,
  fn as aB,
  fr as aC,
  pn as aD,
  ue as aE,
  K as aF,
  ke as aG,
  G as aH,
  vn as aI,
  d as aJ,
  Ye as aK,
  pr as aL,
  xe as aM,
  Xn as aN,
  _r as aO,
  On as aP,
  Je as aQ,
  Rr as aR,
  Kn as aS,
  Or as aT,
  Lr as aU,
  Ln as aV,
  on as aW,
  Ee as aX,
  _n as aY,
  Vt as aZ,
  cr as a_,
  ln as aa,
  ve as ab,
  $n as ac,
  rr as ad,
  de as ae,
  z as af,
  C as ag,
  sr as ah,
  nr as ai,
  tr as aj,
  mn as ak,
  ir as al,
  Un as am,
  kn as an,
  ar as ao,
  lr as ap,
  ae as aq,
  Ie as ar,
  We as as,
  yn as at,
  jn as au,
  Tr as av,
  zr as aw,
  Ot as ax,
  Ze as ay,
  Me as az,
  oe as b,
  Cr as b0,
  Pr as b1,
  Ar as b2,
  at as b3,
  $t as b4,
  Kr as b5,
  Jn as b6,
  qn as b7,
  zn as b8,
  Zn as b9,
  er as ba,
  Wn as bb,
  N as bc,
  L as bd,
  Qn as be,
  kr as c,
  vr as d,
  v as e,
  xr as f,
  He as g,
  se as h,
  Pn as i,
  S as j,
  $ as k,
  Ve as l,
  Dr as m,
  ur as n,
  T as o,
  Er as p,
  jr as q,
  hr as r,
  Nr as s,
  Hr as t,
  Yr as u,
  $r as v,
  J as w,
  mr as x,
  Hn as y,
  qr as z
};
