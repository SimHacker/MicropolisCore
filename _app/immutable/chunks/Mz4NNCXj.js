var _a, _b;
import { m as p, O as c, g as l, an as T, e as m, ao as h, ap as g, h as d, j as s, aq as E, d as w, ar as y, b as N, as as M } from "./DC-H19Yu.js";
const b = ((_a = globalThis == null ? void 0 : globalThis.window) == null ? void 0 : _a.trustedTypes) && globalThis.window.trustedTypes.createPolicy("svelte-trusted-html", { createHTML: (e) => e });
function x(e) {
  return (b == null ? void 0 : b.createHTML(e)) ?? e;
}
function v(e) {
  var t = p("template");
  return t.innerHTML = x(e.replaceAll("<!>", "<!---->")), t.content;
}
function a(e, t) {
  var r = m;
  r.nodes === null && (r.nodes = { start: e, end: t, a: null, t: null });
}
function P(e, t) {
  var r = (t & h) !== 0, f = (t & g) !== 0, n, i = !e.startsWith("<!>");
  return () => {
    if (d) return a(s, null), s;
    n === void 0 && (n = v(i ? e : "<!>" + e), r || (n = l(n)));
    var o = f || T ? document.importNode(n, true) : n.cloneNode(true);
    if (r) {
      var _ = l(o), u = o.lastChild;
      a(_, u);
    } else a(o, o);
    return o;
  };
}
function A(e, t, r = "svg") {
  var f = !e.startsWith("<!>"), n = `<${r}>${f ? e : "<!>" + e}</${r}>`, i;
  return () => {
    if (d) return a(s, null), s;
    if (!i) {
      var o = v(n), _ = l(o);
      i = l(_);
    }
    var u = i.cloneNode(true);
    return a(u, u), u;
  };
}
function R(e, t) {
  return A(e, t, "svg");
}
function C(e = "") {
  if (!d) {
    var t = c(e + "");
    return a(t, t), t;
  }
  var r = s;
  return r.nodeType !== y ? (r.before(r = c()), N(r)) : M(r), a(r, r), r;
}
function I() {
  if (d) return a(s, null), s;
  var e = document.createDocumentFragment(), t = document.createComment(""), r = c();
  return e.append(t, r), a(t, r), e;
}
function D(e, t) {
  if (d) {
    var r = m;
    (!(r.f & E) || r.nodes.end === null) && (r.nodes.end = s), w();
    return;
  }
  e !== null && e.before(t);
}
const L = "5";
typeof window < "u" && ((_b = window.__svelte ?? (window.__svelte = {})).v ?? (_b.v = /* @__PURE__ */ new Set())).add(L);
export {
  D as a,
  a as b,
  I as c,
  x as d,
  R as e,
  P as f,
  C as t
};
