var _a, _b;
import { m as w, O as m, g as o, an as E, e as v, ao as p, ap as y, h as l, j as i, aq as N, d as M, ar as b, b as x, as as A } from "./ClJyjbNC.js";
const C = ((_a = globalThis == null ? void 0 : globalThis.window) == null ? void 0 : _a.trustedTypes) && globalThis.window.trustedTypes.createPolicy("svelte-trusted-html", { createHTML: (e) => e });
function L(e) {
  return (C == null ? void 0 : C.createHTML(e)) ?? e;
}
function h(e) {
  var t = w("template");
  return t.innerHTML = L(e.replaceAll("<!>", "<!---->")), t.content;
}
function n(e, t) {
  var r = v;
  r.nodes === null && (r.nodes = { start: e, end: t, a: null, t: null });
}
function D(e, t) {
  var r = (t & p) !== 0, f = (t & y) !== 0, s, c = !e.startsWith("<!>");
  return () => {
    if (l) return n(i, null), i;
    s === void 0 && (s = h(c ? e : "<!>" + e), r || (s = o(s)));
    var a = f || E ? document.importNode(s, true) : s.cloneNode(true);
    if (r) {
      var _ = o(a), d = a.lastChild;
      n(_, d);
    } else n(a, a);
    return a;
  };
}
function O(e, t, r = "svg") {
  var f = !e.startsWith("<!>"), s = (t & p) !== 0, c = `<${r}>${f ? e : "<!>" + e}</${r}>`, a;
  return () => {
    if (l) return n(i, null), i;
    if (!a) {
      var _ = h(c), d = o(_);
      if (s) for (a = document.createDocumentFragment(); o(d); ) a.appendChild(o(d));
      else a = o(d);
    }
    var u = a.cloneNode(true);
    if (s) {
      var T = o(u), g = u.lastChild;
      n(T, g);
    } else n(u, u);
    return u;
  };
}
function I(e, t) {
  return O(e, t, "svg");
}
function F(e = "") {
  if (!l) {
    var t = m(e + "");
    return n(t, t), t;
  }
  var r = i;
  return r.nodeType !== b ? (r.before(r = m()), x(r)) : A(r), n(r, r), r;
}
function H() {
  if (l) return n(i, null), i;
  var e = document.createDocumentFragment(), t = document.createComment(""), r = m();
  return e.append(t, r), n(t, r), e;
}
function S(e, t) {
  if (l) {
    var r = v;
    (!(r.f & N) || r.nodes.end === null) && (r.nodes.end = i), M();
    return;
  }
  e !== null && e.before(t);
}
const P = "5";
typeof window < "u" && ((_b = window.__svelte ?? (window.__svelte = {})).v ?? (_b.v = /* @__PURE__ */ new Set())).add(P);
export {
  S as a,
  n as b,
  H as c,
  L as d,
  I as e,
  D as f,
  F as t
};
