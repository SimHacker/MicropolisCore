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
var _r, __, _i, _o, _t, _n, _e2, _s, _a, _l, _h, _d, _p, _g, _f, _m, _Me_instances, E_fn, w_fn, T_fn, v_fn, c_fn, u_fn, y_fn, b_fn;
import { ax as Z, w as q, u as ee, ay as z, v as te, az as Y, a6 as S, j as v, h as y, e as E, aA as B, U as re, d as se, aB as ie, aC as W, P as p, O as U, M as x, Q as g, R as ne, aD as ae, aE as A, aF as D, aG as $, aH as fe, aI as he, aJ as J, o as Q, aK as oe, L, b as O, aL as le, X as de, aM as R, V as ce, a0 as ue, aN as _e, aO as pe, aP as ge, aQ as ve, au as ye, aR as M, g as be, C as G, aa as me, k as Ee, H as C, Y as N, aS as we, aT as Te, aU as Se, aV as Re, p as Ne, aW as ke, l as Ae, a as De } from "./CA9PJL_Y.js";
import { b as Oe } from "./BAyo8LJ7.js";
function Fe(t) {
  let e = 0, r = z(0), i;
  return () => {
    Z() && (q(r), ee(() => (e === 0 && (i = te(() => t(() => Y(r)))), e += 1, () => {
      S(() => {
        e -= 1, e === 0 && (i == null ? void 0 : i(), i = void 0, Y(r));
      });
    })));
  };
}
var xe = ce | ue;
function Le(t, e, r, i) {
  new Me(t, e, r, i);
}
class Me {
  constructor(e, r, i, n) {
    __privateAdd(this, _Me_instances);
    __publicField(this, "parent");
    __publicField(this, "is_pending", false);
    __publicField(this, "transform_error");
    __privateAdd(this, _r);
    __privateAdd(this, __, y ? v : null);
    __privateAdd(this, _i);
    __privateAdd(this, _o);
    __privateAdd(this, _t);
    __privateAdd(this, _n, null);
    __privateAdd(this, _e2, null);
    __privateAdd(this, _s, null);
    __privateAdd(this, _a, null);
    __privateAdd(this, _l, 0);
    __privateAdd(this, _h, 0);
    __privateAdd(this, _d, false);
    __privateAdd(this, _p, /* @__PURE__ */ new Set());
    __privateAdd(this, _g, /* @__PURE__ */ new Set());
    __privateAdd(this, _f, null);
    __privateAdd(this, _m, Fe(() => (__privateSet(this, _f, z(__privateGet(this, _l))), () => {
      __privateSet(this, _f, null);
    })));
    var _a2;
    __privateSet(this, _r, e), __privateSet(this, _i, r), __privateSet(this, _o, (s) => {
      var a = E;
      a.b = this, a.f |= B, i(s);
    }), this.parent = E.b, this.transform_error = n ?? ((_a2 = this.parent) == null ? void 0 : _a2.transform_error) ?? ((s) => s), __privateSet(this, _t, re(() => {
      if (y) {
        const s = __privateGet(this, __);
        se();
        const a = s.data === ie;
        if (s.data.startsWith(W)) {
          const f = JSON.parse(s.data.slice(W.length));
          __privateMethod(this, _Me_instances, w_fn).call(this, f);
        } else a ? __privateMethod(this, _Me_instances, T_fn).call(this) : __privateMethod(this, _Me_instances, E_fn).call(this);
      } else __privateMethod(this, _Me_instances, v_fn).call(this);
    }, xe)), y && __privateSet(this, _r, v);
  }
  defer_effect(e) {
    ae(e, __privateGet(this, _p), __privateGet(this, _g));
  }
  is_rendered() {
    return !this.is_pending && (!this.parent || this.parent.is_rendered());
  }
  has_pending_snippet() {
    return !!__privateGet(this, _i).pending;
  }
  update_pending_count(e, r) {
    __privateMethod(this, _Me_instances, y_fn).call(this, e, r), __privateSet(this, _l, __privateGet(this, _l) + e), !(!__privateGet(this, _f) || __privateGet(this, _d)) && (__privateSet(this, _d, true), S(() => {
      __privateSet(this, _d, false), __privateGet(this, _f) && oe(__privateGet(this, _f), __privateGet(this, _l));
    }));
  }
  get_effect_pending() {
    return __privateGet(this, _m).call(this), q(__privateGet(this, _f));
  }
  error(e) {
    var _a2;
    if (!__privateGet(this, _i).onerror && !__privateGet(this, _i).failed) throw e;
    ((_a2 = g) == null ? void 0 : _a2.is_fork) ? (__privateGet(this, _n) && g.skip_effect(__privateGet(this, _n)), __privateGet(this, _e2) && g.skip_effect(__privateGet(this, _e2)), __privateGet(this, _s) && g.skip_effect(__privateGet(this, _s)), g.on_fork_commit(() => {
      __privateMethod(this, _Me_instances, b_fn).call(this, e);
    })) : __privateMethod(this, _Me_instances, b_fn).call(this, e);
  }
}
_r = new WeakMap();
__ = new WeakMap();
_i = new WeakMap();
_o = new WeakMap();
_t = new WeakMap();
_n = new WeakMap();
_e2 = new WeakMap();
_s = new WeakMap();
_a = new WeakMap();
_l = new WeakMap();
_h = new WeakMap();
_d = new WeakMap();
_p = new WeakMap();
_g = new WeakMap();
_f = new WeakMap();
_m = new WeakMap();
_Me_instances = new WeakSet();
E_fn = function() {
  try {
    __privateSet(this, _n, p(() => __privateGet(this, _o).call(this, __privateGet(this, _r))));
  } catch (e) {
    this.error(e);
  }
};
w_fn = function(e) {
  const r = __privateGet(this, _i).failed;
  r && __privateSet(this, _s, p(() => {
    r(__privateGet(this, _r), () => e, () => () => {
    });
  }));
};
T_fn = function() {
  const e = __privateGet(this, _i).pending;
  e && (this.is_pending = true, __privateSet(this, _e2, p(() => e(__privateGet(this, _r)))), S(() => {
    var r = __privateSet(this, _a, document.createDocumentFragment()), i = U();
    r.append(i), __privateSet(this, _n, __privateMethod(this, _Me_instances, u_fn).call(this, () => p(() => __privateGet(this, _o).call(this, i)))), __privateGet(this, _h) === 0 && (__privateGet(this, _r).before(r), __privateSet(this, _a, null), x(__privateGet(this, _e2), () => {
      __privateSet(this, _e2, null);
    }), __privateMethod(this, _Me_instances, c_fn).call(this, g));
  }));
};
v_fn = function() {
  try {
    if (this.is_pending = this.has_pending_snippet(), __privateSet(this, _h, 0), __privateSet(this, _l, 0), __privateSet(this, _n, p(() => {
      __privateGet(this, _o).call(this, __privateGet(this, _r));
    })), __privateGet(this, _h) > 0) {
      var e = __privateSet(this, _a, document.createDocumentFragment());
      ne(__privateGet(this, _n), e);
      const r = __privateGet(this, _i).pending;
      __privateSet(this, _e2, p(() => r(__privateGet(this, _r))));
    } else __privateMethod(this, _Me_instances, c_fn).call(this, g);
  } catch (r) {
    this.error(r);
  }
};
c_fn = function(e) {
  this.is_pending = false, e.transfer_effects(__privateGet(this, _p), __privateGet(this, _g));
};
u_fn = function(e) {
  var r = E, i = J, n = Q;
  A(__privateGet(this, _t)), D(__privateGet(this, _t)), $(__privateGet(this, _t).ctx);
  try {
    return fe.ensure(), e();
  } catch (s) {
    return he(s), null;
  } finally {
    A(r), D(i), $(n);
  }
};
y_fn = function(e, r) {
  var _a2;
  if (!this.has_pending_snippet()) {
    this.parent && __privateMethod(_a2 = this.parent, _Me_instances, y_fn).call(_a2, e, r);
    return;
  }
  __privateSet(this, _h, __privateGet(this, _h) + e), __privateGet(this, _h) === 0 && (__privateMethod(this, _Me_instances, c_fn).call(this, r), __privateGet(this, _e2) && x(__privateGet(this, _e2), () => {
    __privateSet(this, _e2, null);
  }), __privateGet(this, _a) && (__privateGet(this, _r).before(__privateGet(this, _a)), __privateSet(this, _a, null)));
};
b_fn = function(e) {
  __privateGet(this, _n) && (L(__privateGet(this, _n)), __privateSet(this, _n, null)), __privateGet(this, _e2) && (L(__privateGet(this, _e2)), __privateSet(this, _e2, null)), __privateGet(this, _s) && (L(__privateGet(this, _s)), __privateSet(this, _s, null)), y && (O(__privateGet(this, __)), le(), O(de()));
  var r = __privateGet(this, _i).onerror;
  let i = __privateGet(this, _i).failed;
  var n = false, s = false;
  const a = () => {
    if (n) {
      pe();
      return;
    }
    n = true, s && _e(), __privateGet(this, _s) !== null && x(__privateGet(this, _s), () => {
      __privateSet(this, _s, null);
    }), __privateMethod(this, _Me_instances, u_fn).call(this, () => {
      __privateMethod(this, _Me_instances, v_fn).call(this);
    });
  }, c = (f) => {
    try {
      s = true, r == null ? void 0 : r(f, a), s = false;
    } catch (h) {
      R(h, __privateGet(this, _t) && __privateGet(this, _t).parent);
    }
    i && __privateSet(this, _s, __privateMethod(this, _Me_instances, u_fn).call(this, () => {
      try {
        return p(() => {
          var h = E;
          h.b = this, h.f |= B, i(__privateGet(this, _r), () => f, () => a);
        });
      } catch (h) {
        return R(h, __privateGet(this, _t).parent), null;
      }
    }));
  };
  S(() => {
    var f;
    try {
      f = this.transform_error(e);
    } catch (h) {
      R(h, __privateGet(this, _t) && __privateGet(this, _t).parent);
      return;
    }
    f !== null && typeof f == "object" && typeof f.then == "function" ? f.then(c, (h) => R(h, __privateGet(this, _t) && __privateGet(this, _t).parent)) : c(f);
  });
};
const Ce = ["touchstart", "touchmove"];
function He(t) {
  return Ce.includes(t);
}
const T = Symbol("events"), K = /* @__PURE__ */ new Set(), H = /* @__PURE__ */ new Set();
function Ie(t, e, r, i = {}) {
  function n(s) {
    if (i.capture || I.call(e, s), !s.cancelBubble) return ve(() => r == null ? void 0 : r.call(this, s));
  }
  return t.startsWith("pointer") || t.startsWith("touch") || t === "wheel" ? S(() => {
    e.addEventListener(t, n, i);
  }) : e.addEventListener(t, n, i), n;
}
function Be(t, e, r, i, n) {
  var s = { capture: i, passive: n }, a = Ie(t, e, r, s);
  (e === document.body || e === window || e === document || e instanceof HTMLMediaElement) && ge(() => {
    e.removeEventListener(t, a, s);
  });
}
function We(t, e, r) {
  (e[T] ?? (e[T] = {}))[t] = r;
}
function $e(t) {
  for (var e = 0; e < t.length; e++) K.add(t[e]);
  for (var r of H) r(t);
}
let j = null;
function I(t) {
  var _a2, _b;
  var e = this, r = e.ownerDocument, i = t.type, n = ((_a2 = t.composedPath) == null ? void 0 : _a2.call(t)) || [], s = n[0] || t.target;
  j = t;
  var a = 0, c = j === t && t[T];
  if (c) {
    var f = n.indexOf(c);
    if (f !== -1 && (e === document || e === window)) {
      t[T] = e;
      return;
    }
    var h = n.indexOf(e);
    if (h === -1) return;
    f <= h && (a = f);
  }
  if (s = n[a] || t.target, s !== e) {
    ye(t, "currentTarget", { configurable: true, get() {
      return s || r;
    } });
    var b = J, w = E;
    D(null), A(null);
    try {
      for (var _, l = []; s !== null; ) {
        var o = s.assignedSlot || s.parentNode || s.host || null;
        try {
          var d = (_b = s[T]) == null ? void 0 : _b[i];
          d != null && (!s.disabled || t.target === s) && d.call(s, t);
        } catch (u) {
          _ ? l.push(u) : _ = u;
        }
        if (t.cancelBubble || o === e || o === null) break;
        s = o;
      }
      if (_) {
        for (let u of l) queueMicrotask(() => {
          throw u;
        });
        throw _;
      }
    } finally {
      t[T] = e, delete t.currentTarget, D(b), A(w);
    }
  }
}
function je(t, e) {
  var r = e == null ? "" : typeof e == "object" ? `${e}` : e;
  r !== (t.__t ?? (t.__t = t.nodeValue)) && (t.__t = r, t.nodeValue = `${r}`);
}
function Pe(t, e) {
  return X(t, e);
}
function qe(t, e) {
  M(), e.intro = e.intro ?? false;
  const r = e.target, i = y, n = v;
  try {
    for (var s = be(r); s && (s.nodeType !== G || s.data !== me); ) s = Ee(s);
    if (!s) throw C;
    N(true), O(s);
    const a = X(t, { ...e, anchor: s });
    return N(false), a;
  } catch (a) {
    if (a instanceof Error && a.message.split(`
`).some((c) => c.startsWith("https://svelte.dev/e/"))) throw a;
    return a !== C && console.warn("Failed to hydrate: ", a), e.recover === false && we(), M(), Te(r), N(false), Pe(t, e);
  } finally {
    N(i), O(n);
  }
}
const k = /* @__PURE__ */ new Map();
function X(t, { target: e, anchor: r, props: i = {}, events: n, context: s, intro: a = true, transformError: c }) {
  M();
  var f = void 0, h = Se(() => {
    var b = r ?? e.appendChild(U());
    Le(b, { pending: () => {
    } }, (l) => {
      Ne({});
      var o = Q;
      if (s && (o.c = s), n && (i.$$events = n), y && Oe(l, null), f = t(l, i) || {}, y && (E.nodes.end = v, v === null || v.nodeType !== G || v.data !== ke)) throw Ae(), C;
      De();
    }, c);
    var w = /* @__PURE__ */ new Set(), _ = (l) => {
      for (var o = 0; o < l.length; o++) {
        var d = l[o];
        if (!w.has(d)) {
          w.add(d);
          var u = He(d);
          for (const F of [e, document]) {
            var m = k.get(F);
            m === void 0 && (m = /* @__PURE__ */ new Map(), k.set(F, m));
            var V = m.get(d);
            V === void 0 ? (F.addEventListener(d, I, { passive: u }), m.set(d, 1)) : m.set(d, V + 1);
          }
        }
      }
    };
    return _(Re(K)), H.add(_), () => {
      var _a2;
      for (var l of w) for (const u of [e, document]) {
        var o = k.get(u), d = o.get(l);
        --d == 0 ? (u.removeEventListener(l, I), o.delete(l), o.size === 0 && k.delete(u)) : o.set(l, d);
      }
      H.delete(_), b !== r && ((_a2 = b.parentNode) == null ? void 0 : _a2.removeChild(b));
    };
  });
  return P.set(f, h), f;
}
let P = /* @__PURE__ */ new WeakMap();
function ze(t, e) {
  const r = P.get(t);
  return r ? (P.delete(t), r(e)) : Promise.resolve();
}
export {
  We as a,
  $e as d,
  Be as e,
  qe as h,
  Pe as m,
  je as s,
  ze as u
};
