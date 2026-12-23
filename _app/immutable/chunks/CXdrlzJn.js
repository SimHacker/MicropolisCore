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
var _t, _s, _e, _a, _i, _r, _f;
import { K as m, L as c, M as b, O as u, P as _, Q as g, h as o, j as v, R as k, T as y, U as w, d as M, V as A, W as F, X as T, b as x, Y as p } from "./CA9PJL_Y.js";
class E {
  constructor(t, s = true) {
    __publicField(this, "anchor");
    __privateAdd(this, _t, /* @__PURE__ */ new Map());
    __privateAdd(this, _s, /* @__PURE__ */ new Map());
    __privateAdd(this, _e, /* @__PURE__ */ new Map());
    __privateAdd(this, _a, /* @__PURE__ */ new Set());
    __privateAdd(this, _i, true);
    __privateAdd(this, _r, (t) => {
      if (__privateGet(this, _t).has(t)) {
        var s = __privateGet(this, _t).get(t), e = __privateGet(this, _s).get(s);
        if (e) m(e), __privateGet(this, _a).delete(s);
        else {
          var r = __privateGet(this, _e).get(s);
          r && (__privateGet(this, _s).set(s, r.effect), __privateGet(this, _e).delete(s), r.fragment.lastChild.remove(), this.anchor.before(r.fragment), e = r.effect);
        }
        for (const [i, f] of __privateGet(this, _t)) {
          if (__privateGet(this, _t).delete(i), i === t) break;
          const a = __privateGet(this, _e).get(f);
          a && (c(a.effect), __privateGet(this, _e).delete(f));
        }
        for (const [i, f] of __privateGet(this, _s)) {
          if (i === s || __privateGet(this, _a).has(i)) continue;
          const a = () => {
            if (Array.from(__privateGet(this, _t).values()).includes(i)) {
              var h = document.createDocumentFragment();
              k(f, h), h.append(u()), __privateGet(this, _e).set(i, { effect: f, fragment: h });
            } else c(f);
            __privateGet(this, _a).delete(i), __privateGet(this, _s).delete(i);
          };
          __privateGet(this, _i) || !e ? (__privateGet(this, _a).add(i), b(f, a, false)) : a();
        }
      }
    });
    __privateAdd(this, _f, (t) => {
      __privateGet(this, _t).delete(t);
      const s = Array.from(__privateGet(this, _t).values());
      for (const [e, r] of __privateGet(this, _e)) s.includes(e) || (c(r.effect), __privateGet(this, _e).delete(e));
    });
    this.anchor = t, __privateSet(this, _i, s);
  }
  ensure(t, s) {
    var e = g, r = y();
    if (s && !__privateGet(this, _s).has(t) && !__privateGet(this, _e).has(t)) if (r) {
      var i = document.createDocumentFragment(), f = u();
      i.append(f), __privateGet(this, _e).set(t, { effect: _(() => s(f)), fragment: i });
    } else __privateGet(this, _s).set(t, _(() => s(this.anchor)));
    if (__privateGet(this, _t).set(e, t), r) {
      for (const [a, n] of __privateGet(this, _s)) a === t ? e.unskip_effect(n) : e.skip_effect(n);
      for (const [a, n] of __privateGet(this, _e)) a === t ? e.unskip_effect(n.effect) : e.skip_effect(n.effect);
      e.oncommit(__privateGet(this, _r)), e.ondiscard(__privateGet(this, _f));
    } else o && (this.anchor = v), __privateGet(this, _r).call(this, e);
  }
}
_t = new WeakMap();
_s = new WeakMap();
_e = new WeakMap();
_a = new WeakMap();
_i = new WeakMap();
_r = new WeakMap();
_f = new WeakMap();
function B(d, t, s = false) {
  var e;
  o && (e = v, M());
  var r = new E(d), i = s ? A : 0;
  function f(a, n) {
    if (o) {
      var h = F(e);
      if (a !== parseInt(h.substring(1))) {
        var l = T();
        x(l), r.anchor = l, p(false), r.ensure(a, n), p(true);
        return;
      }
    }
    r.ensure(a, n);
  }
  w(() => {
    var a = false;
    t((n, h = 0) => {
      a = true, f(h, n);
    }), a || f(-1, null);
  }, i);
}
export {
  E as B,
  B as i
};
