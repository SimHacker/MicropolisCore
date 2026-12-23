import { a as o, c as v, f as d } from "../chunks/YxHnCgn6.js";
import { p as g, a as h, f as b, z as M, w as r, $ as y, t as j, c as w, r as x, x as c } from "../chunks/ClJyjbNC.js";
import { i as z } from "../chunks/BW9A9M9w.js";
import { h as O, s as S } from "../chunks/C3ibL9Ej.js";
import { M as T } from "../chunks/D4Q2jCgA.js";
const k = true, C = false;
function D() {
  return { layoutMode: "fill" };
}
const F = Object.freeze(Object.defineProperty({ __proto__: null, load: D, prerender: k, ssr: C }, Symbol.toStringTag, { value: "Module" }));
var H = d('<meta name="description"/>'), P = d('<div class="micropolis-container svelte-1uha8ag"><!></div>');
function G(l, e) {
  g(e, true);
  const m = c(() => {
    var _a, _b;
    return ((_b = (_a = e.data) == null ? void 0 : _a.node) == null ? void 0 : _b.title) ?? "Micropolis City";
  }), s = c(() => {
    var _a, _b;
    return ((_b = (_a = e.data) == null ? void 0 : _a.node) == null ? void 0 : _b.description) ?? "";
  });
  var t = P();
  O("1uha8ag", (f) => {
    var i = v(), u = b(i);
    {
      var _ = (a) => {
        var n = H();
        j(() => S(n, "content", r(s))), o(a, n);
      };
      z(u, (a) => {
        r(s) && a(_);
      });
    }
    M(() => {
      y.title = r(m) ?? "";
    }), o(f, i);
  });
  var p = w(t);
  T(p, {}), x(t), o(l, t), h();
}
export {
  G as component,
  F as universal
};
