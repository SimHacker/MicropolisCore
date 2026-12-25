import { O as g, U as E, _ as h, a0 as y, h as o, C as p, k as f, Y as d, b as c, j as A, g as S, a1 as T, a2 as k, a3 as N, a4 as M, a5 as v, a6 as m, a7 as L } from "./CA2ViqGK.js";
function G(e, s) {
  let r = null, i = o;
  var a;
  if (o) {
    r = A;
    for (var t = S(document.head); t !== null && (t.nodeType !== p || t.data !== e); ) t = f(t);
    if (t === null) d(false);
    else {
      var _ = f(t);
      t.remove(), c(_);
    }
  }
  o || (a = document.head.appendChild(g()));
  try {
    E(() => s(a), h | y);
  } finally {
    i && (d(true), c(r));
  }
}
const O = Symbol("is custom element"), R = Symbol("is html"), b = v ? "link" : "LINK", C = v ? "progress" : "PROGRESS";
function D(e) {
  if (o) {
    var s = false, r = () => {
      if (!s) {
        if (s = true, e.hasAttribute("value")) {
          var i = e.value;
          u(e, "value", null), e.value = i;
        }
        if (e.hasAttribute("checked")) {
          var a = e.checked;
          u(e, "checked", null), e.checked = a;
        }
      }
    };
    e.__on_r = r, m(r), L();
  }
}
function F(e, s) {
  var r = n(e);
  r.value === (r.value = s ?? void 0) || e.value === s && (s !== 0 || e.nodeName !== C) || (e.value = s ?? "");
}
function H(e, s) {
  var r = n(e);
  r.checked !== (r.checked = s ?? void 0) && (e.checked = s);
}
function u(e, s, r, i) {
  var a = n(e);
  o && (a[s] = e.getAttribute(s), s === "src" || s === "srcset" || s === "href" && e.nodeName === b) || a[s] !== (a[s] = r) && (s === "loading" && (e[M] = r), r == null ? e.removeAttribute(s) : typeof r != "string" && I(e).includes(s) ? e[s] = r : e.setAttribute(s, r));
}
function n(e) {
  return e.__attributes ?? (e.__attributes = { [O]: e.nodeName.includes("-"), [R]: e.namespaceURI === T });
}
var l = /* @__PURE__ */ new Map();
function I(e) {
  var s = e.getAttribute("is") || e.nodeName, r = l.get(s);
  if (r) return r;
  l.set(s, r = []);
  for (var i, a = e, t = Element.prototype; t !== a; ) {
    i = N(a);
    for (var _ in i) i[_].set && r.push(_);
    a = k(a);
  }
  return r;
}
export {
  F as a,
  H as b,
  G as h,
  D as r,
  u as s
};
