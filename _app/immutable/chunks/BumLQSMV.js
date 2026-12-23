import { O as z, U as $, b5 as W, h as x, b as F, g as j, d as ee, w as X, W as ne, aB as re, X as q, Y as L, j as H, C as fe, aW as ae, aK as K, Q as ie, b6 as T, P as Y, b7 as le, T as se, ak as ue, aX as oe, aV as V, b8 as te, b9 as de, av as ve, ay as P, ba as ce, ag as pe, K as Q, M as G, bb as B, a6 as _e, bc as ge, bd as he, aT as Ee, R as me, L as be, k as Te } from "./DC-H19Yu.js";
function Ie(e, r) {
  return r;
}
function we(e, r, s) {
  for (var o = [], c = r.length, l, i = r.length, p = 0; p < c; p++) {
    let h = r[p];
    G(h, () => {
      if (l) {
        if (l.pending.delete(h), l.done.add(h), l.pending.size === 0) {
          var t = e.outrogroups;
          y(e, V(l.done)), t.delete(l), t.size === 0 && (e.outrogroups = null);
        }
      } else i -= 1;
    }, false);
  }
  if (i === 0) {
    var a = o.length === 0 && s !== null;
    if (a) {
      var v = s, f = v.parentNode;
      Ee(f), f.append(v), e.items.clear();
    }
    y(e, r, !a);
  } else l = { pending: new Set(r), done: /* @__PURE__ */ new Set() }, (e.outrogroups ?? (e.outrogroups = /* @__PURE__ */ new Set())).add(l);
}
function y(e, r, s = true) {
  var o;
  if (e.pending.size > 0) {
    o = /* @__PURE__ */ new Set();
    for (const i of e.pending.values()) for (const p of i) o.add(e.items.get(p).e);
  }
  for (var c = 0; c < r.length; c++) {
    var l = r[c];
    if (o == null ? void 0 : o.has(l)) {
      l.f |= T;
      const i = document.createDocumentFragment();
      me(l, i);
    } else be(r[c], s);
  }
}
var U;
function Ne(e, r, s, o, c, l = null) {
  var i = e, p = /* @__PURE__ */ new Map(), a = (r & W) !== 0;
  if (a) {
    var v = e;
    i = x ? F(j(v)) : v.appendChild(z());
  }
  x && ee();
  var f = null, h = ue(() => {
    var d = s();
    return oe(d) ? d : d == null ? [] : V(d);
  }), t, E = /* @__PURE__ */ new Map(), m = true;
  function N(d) {
    S.effect.f & pe || (S.pending.delete(d), S.fallback = f, Se(S, t, i, r, o), f !== null && (t.length === 0 ? f.f & T ? (f.f ^= T, O(f, null, i)) : Q(f) : G(f, () => {
      f = null;
    })));
  }
  function n(d) {
    S.pending.delete(d);
  }
  var u = $(() => {
    t = X(h);
    var d = t.length;
    let g = false;
    if (x) {
      var R = ne(i) === re;
      R !== (d === 0) && (i = q(), F(i), L(false), g = true);
    }
    for (var C = /* @__PURE__ */ new Set(), _ = ie, k = se(), A = 0; A < d; A += 1) {
      x && H.nodeType === fe && H.data === ae && (i = H, g = true, L(false));
      var b = t[A], D = o(b, A), w = m ? null : p.get(D);
      w ? (w.v && K(w.v, b), w.i && K(w.i, A), k && _.unskip_effect(w.e)) : (w = Ce(p, m ? i : U ?? (U = z()), b, D, A, c, r, s), m || (w.e.f |= T), p.set(D, w)), C.add(D);
    }
    if (d === 0 && l && !f && (m ? f = Y(() => l(i)) : (f = Y(() => l(U ?? (U = z()))), f.f |= T)), d > C.size && le(), x && d > 0 && F(q()), !m) if (E.set(_, C), k) {
      for (const [J, Z] of p) C.has(J) || _.skip_effect(Z.e);
      _.oncommit(N), _.ondiscard(n);
    } else N(_);
    g && L(true), X(h);
  }), S = { effect: u, items: p, pending: E, outrogroups: null, fallback: f };
  m = false, x && (i = H);
}
function M(e) {
  for (; e !== null && !(e.f & ge); ) e = e.next;
  return e;
}
function Se(e, r, s, o, c) {
  var _a, _b, _c, _d, _e2, _f, _g, _h, _i;
  var l = (o & he) !== 0, i = r.length, p = e.items, a = M(e.effect.first), v, f = null, h, t = [], E = [], m, N, n, u;
  if (l) for (u = 0; u < i; u += 1) m = r[u], N = c(m, u), n = p.get(N).e, n.f & T || ((_b = (_a = n.nodes) == null ? void 0 : _a.a) == null ? void 0 : _b.measure(), (h ?? (h = /* @__PURE__ */ new Set())).add(n));
  for (u = 0; u < i; u += 1) {
    if (m = r[u], N = c(m, u), n = p.get(N).e, e.outrogroups !== null) for (const b of e.outrogroups) b.pending.delete(n), b.done.delete(n);
    if (n.f & B && (Q(n), l && ((_d = (_c = n.nodes) == null ? void 0 : _c.a) == null ? void 0 : _d.unfix(), (h ?? (h = /* @__PURE__ */ new Set())).delete(n))), n.f & T) if (n.f ^= T, n === a) O(n, null, s);
    else {
      var S = f ? f.next : a;
      n === e.effect.last && (e.effect.last = n.prev), n.prev && (n.prev.next = n.next), n.next && (n.next.prev = n.prev), I(e, f, n), I(e, n, S), O(n, S, s), f = n, t = [], E = [], a = M(f.next);
      continue;
    }
    if (n !== a) {
      if (v !== void 0 && v.has(n)) {
        if (t.length < E.length) {
          var d = E[0], g;
          f = d.prev;
          var R = t[0], C = t[t.length - 1];
          for (g = 0; g < t.length; g += 1) O(t[g], d, s);
          for (g = 0; g < E.length; g += 1) v.delete(E[g]);
          I(e, R.prev, C.next), I(e, f, R), I(e, C, d), a = d, f = C, u -= 1, t = [], E = [];
        } else v.delete(n), O(n, a, s), I(e, n.prev, n.next), I(e, n, f === null ? e.effect.first : f.next), I(e, f, n), f = n;
        continue;
      }
      for (t = [], E = []; a !== null && a !== n; ) (v ?? (v = /* @__PURE__ */ new Set())).add(a), E.push(a), a = M(a.next);
      if (a === null) continue;
    }
    n.f & T || t.push(n), f = n, a = M(n.next);
  }
  if (e.outrogroups !== null) {
    for (const b of e.outrogroups) b.pending.size === 0 && (y(e, V(b.done)), (_e2 = e.outrogroups) == null ? void 0 : _e2.delete(b));
    e.outrogroups.size === 0 && (e.outrogroups = null);
  }
  if (a !== null || v !== void 0) {
    var _ = [];
    if (v !== void 0) for (n of v) n.f & B || _.push(n);
    for (; a !== null; ) !(a.f & B) && a !== e.fallback && _.push(a), a = M(a.next);
    var k = _.length;
    if (k > 0) {
      var A = o & W && i === 0 ? s : null;
      if (l) {
        for (u = 0; u < k; u += 1) (_g = (_f = _[u].nodes) == null ? void 0 : _f.a) == null ? void 0 : _g.measure();
        for (u = 0; u < k; u += 1) (_i = (_h = _[u].nodes) == null ? void 0 : _h.a) == null ? void 0 : _i.fix();
      }
      we(e, _, A);
    }
  }
  l && _e(() => {
    var _a2, _b2;
    if (h !== void 0) for (n of h) (_b2 = (_a2 = n.nodes) == null ? void 0 : _a2.a) == null ? void 0 : _b2.apply();
  });
}
function Ce(e, r, s, o, c, l, i, p) {
  var a = i & te ? i & de ? P(s) : ve(s, false, false) : null, v = i & ce ? P(c) : null;
  return { v: a, i: v, e: Y(() => (l(r, a ?? s, v ?? c, p), () => {
    e.delete(o);
  })) };
}
function O(e, r, s) {
  if (e.nodes) for (var o = e.nodes.start, c = e.nodes.end, l = r && !(r.f & T) ? r.nodes.start : s; o !== null; ) {
    var i = Te(o);
    if (l.before(o), o === c) return;
    o = i;
  }
}
function I(e, r, s) {
  r === null ? e.effect.first = s : r.next = s, s === null ? e.effect.last = r : s.prev = r;
}
const ke = Object.freeze(Object.defineProperty({ __proto__: null }, Symbol.toStringTag, { value: "Module" }));
export {
  ke as _,
  Ne as e,
  Ie as i
};
