import { a as r, c as u, f as d } from "../chunks/YxHnCgn6.js";
import { p as g, a as b, f as h, z as y, c as M, w as o, $ as j, t as w, r as x, x as c } from "../chunks/ClJyjbNC.js";
import { i as z } from "../chunks/BW9A9M9w.js";
import { h as O, s as S } from "../chunks/C3ibL9Ej.js";
import { M as T } from "../chunks/1hbgN9Rp.js";
const k = true, C = false;
function D() {
  return { layoutMode: "fill" };
}
const F = Object.freeze(Object.defineProperty({ __proto__: null, load: D, prerender: k, ssr: C }, Symbol.toStringTag, { value: "Module" }));
var H = d('<meta name="description"/>'), P = d('<div class="micropolis-container svelte-3ycfbr"><!></div>');
function G(f, e) {
  g(e, true);
  const l = c(() => {
    var _a, _b;
    return ((_b = (_a = e.data) == null ? void 0 : _a.node) == null ? void 0 : _b.title) ?? "Micropolis City";
  }), s = c(() => {
    var _a, _b;
    return ((_b = (_a = e.data) == null ? void 0 : _a.node) == null ? void 0 : _b.description) ?? "";
  });
  var t = P();
  O("3ycfbr", (p) => {
    var i = u(), _ = h(i);
    {
      var v = (a) => {
        var n = H();
        w(() => S(n, "content", o(s))), r(a, n);
      };
      z(_, (a) => {
        o(s) && a(v);
      });
    }
    y(() => {
      j.title = o(l) ?? "";
    }), r(p, i);
  });
  var m = M(t);
  T(m, {}), x(t), r(f, t), b();
}
export {
  G as component,
  F as universal
};
