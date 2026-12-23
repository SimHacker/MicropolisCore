import { a as s, c as g, f as n } from "../chunks/B8bUjyzX.js";
import { p as f, a as v, f as _, z as b, w as t, $ as y, t as M, x as l } from "../chunks/BPZvntZR.js";
import { i as w } from "../chunks/DI2Qphga.js";
import { h as S, s as P } from "../chunks/BSBYg75e.js";
const T = true;
function W() {
  return { layoutMode: "scrollable" };
}
const V = Object.freeze(Object.defineProperty({ __proto__: null, load: W, prerender: T }, Symbol.toStringTag, { value: "Module" }));
var x = n('<meta name="description"/>'), z = n(`<div class="hub svelte-1uha8ag"><p class="lede svelte-1uha8ag">Experimental playground for <strong>Micropolis</strong> (city tiles / WASM) and <strong>The Sims</strong> mesh
		animation (VitaMoo). Shared chrome, pie menus, and tabbed windows will grow from here.</p> <ul class="cards svelte-1uha8ag"><li><a href="/play/micropolis" class="card micropolis svelte-1uha8ag"><span class="card-title svelte-1uha8ag">Micropolis City</span> <span class="card-desc svelte-1uha8ag">Pan and zoom the tile engine; WebGL / WebGPU renderers.</span></a></li> <li><a href="/play/sims" class="card sims svelte-1uha8ag"><span class="card-title svelte-1uha8ag">The Sims</span> <span class="card-desc svelte-1uha8ag">VitaMoo character demo \u2014 WebGPU, mooshow (embed in progress).</span></a></li></ul></div>`);
function k(c, e) {
  f(e, true);
  const d = l(() => {
    var _a, _b;
    return ((_b = (_a = e.data) == null ? void 0 : _a.node) == null ? void 0 : _b.title) ?? "Micropolis";
  }), r = l(() => {
    var _a, _b;
    return ((_b = (_a = e.data) == null ? void 0 : _a.node) == null ? void 0 : _b.description) ?? "";
  });
  var p = z();
  S("1uha8ag", (m) => {
    var o = g(), u = _(o);
    {
      var h = (a) => {
        var i = x();
        M(() => P(i, "content", t(r))), s(a, i);
      };
      w(u, (a) => {
        t(r) && a(h);
      });
    }
    b(() => {
      y.title = t(d) ?? "";
    }), s(m, o);
  }), s(c, p), v();
}
export {
  k as component,
  V as universal
};
