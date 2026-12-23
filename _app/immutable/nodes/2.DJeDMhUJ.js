import { a, c as u, f as c } from "../chunks/BAyo8LJ7.js";
import { p as v, a as _, f as g, q as h, w as n, $ as b, t as M, c as y, r as j, x as k } from "../chunks/CA9PJL_Y.js";
import { i as w } from "../chunks/CXdrlzJn.js";
import { h as x, s as D } from "../chunks/C7jpQuc8.js";
import { M as O } from "../chunks/hyBKnsFT.js";
const S = true, q = false;
function z() {
  return { layoutMode: "fill" };
}
const $ = Object.freeze(Object.defineProperty({ __proto__: null, load: z, prerender: S, ssr: q }, Symbol.toStringTag, { value: "Module" }));
var C = c('<meta name="description"/>'), E = c('<div class="micropolis-container svelte-1uha8ag"><!></div>');
function A(p, o) {
  v(o, true);
  const r = k(() => {
    var _a, _b;
    return ((_b = (_a = o.data) == null ? void 0 : _a.node) == null ? void 0 : _b.description) ?? "";
  });
  var e = E();
  x("1uha8ag", (d) => {
    var s = u(), f = g(s);
    {
      var l = (t) => {
        var i = C();
        M(() => D(i, "content", n(r))), a(t, i);
      };
      w(f, (t) => {
        n(r) && t(l);
      });
    }
    h(() => {
      b.title = "Micropolis City - Don Hopkins' Web Edition";
    }), a(d, s);
  });
  var m = y(e);
  O(m, {}), j(e), a(p, e), _();
}
export {
  A as component,
  $ as universal
};
