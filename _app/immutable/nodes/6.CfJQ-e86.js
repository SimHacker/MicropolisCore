import { a as o, c as u, f as d } from "../chunks/YxHnCgn6.js";
import { p as g, a as b, f as h, z as y, c as M, w as r, $ as j, t as w, r as x, x as c } from "../chunks/ClJyjbNC.js";
import { i as z } from "../chunks/BW9A9M9w.js";
import { h as O, s as S } from "../chunks/C3ibL9Ej.js";
import { M as T } from "../chunks/DrCzBIoJ.js";
const k = false;
function C() {
  return { layoutMode: "fill" };
}
const E = Object.freeze(Object.defineProperty({ __proto__: null, load: C, prerender: k }, Symbol.toStringTag, { value: "Module" }));
var D = d('<meta name="description"/>'), H = d('<div class="micropolis-container svelte-3ycfbr"><!></div>');
function F(f, e) {
  g(e, true);
  const l = c(() => {
    var _a, _b;
    return ((_b = (_a = e.data) == null ? void 0 : _a.node) == null ? void 0 : _b.title) ?? "Micropolis City";
  }), i = c(() => {
    var _a, _b;
    return ((_b = (_a = e.data) == null ? void 0 : _a.node) == null ? void 0 : _b.description) ?? "";
  });
  var t = H();
  O("3ycfbr", (p) => {
    var s = u(), _ = h(s);
    {
      var v = (a) => {
        var n = D();
        w(() => S(n, "content", r(i))), o(a, n);
      };
      z(_, (a) => {
        r(i) && a(v);
      });
    }
    y(() => {
      j.title = r(l) ?? "";
    }), o(p, s);
  });
  var m = M(t);
  T(m, {}), x(t), o(f, t), b();
}
export {
  F as component,
  E as universal
};
