import { a as o, c as v, f as c } from "../chunks/Mz4NNCXj.js";
import { p as u, a as _, f as b, q as g, c as h, w as n, $ as y, t as M, r as j, x as k } from "../chunks/DC-H19Yu.js";
import { i as w } from "../chunks/BZk5UivL.js";
import { h as x, s as D } from "../chunks/DhGVzK4Z.js";
import { M as O } from "../chunks/CSs28DHf.js";
const S = true, q = false;
function z() {
  return { layoutMode: "fill" };
}
const $ = Object.freeze(Object.defineProperty({ __proto__: null, load: z, prerender: S, ssr: q }, Symbol.toStringTag, { value: "Module" }));
var C = c('<meta name="description"/>'), E = c('<div class="micropolis-container svelte-3ycfbr"><!></div>');
function A(p, r) {
  u(r, true);
  const a = k(() => {
    var _a, _b;
    return ((_b = (_a = r.data) == null ? void 0 : _a.node) == null ? void 0 : _b.description) ?? "";
  });
  var e = E();
  x("3ycfbr", (m) => {
    var s = v(), d = b(s);
    {
      var l = (t) => {
        var i = C();
        M(() => D(i, "content", n(a))), o(t, i);
      };
      w(d, (t) => {
        n(a) && t(l);
      });
    }
    g(() => {
      y.title = "Micropolis City - Don Hopkins' Web Edition";
    }), o(m, s);
  });
  var f = h(e);
  O(f, {}), j(e), o(p, e), _();
}
export {
  A as component,
  $ as universal
};
