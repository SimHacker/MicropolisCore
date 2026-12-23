import { a, c as v, f as l } from "../chunks/BVDB9cu2.js";
import { p as u, a as _, f as g, z as x, w as s, $ as b, t as j, x as c } from "../chunks/ClJyjbNC.js";
import { i as y } from "../chunks/BW9A9M9w.js";
import { h as S, s as M } from "../chunks/C3ibL9Ej.js";
const w = false;
function T() {
  return { layoutMode: "scrollable" };
}
const D = Object.freeze(Object.defineProperty({ __proto__: null, load: T, prerender: w }, Symbol.toStringTag, { value: "Module" }));
var k = l('<meta name="description"/>'), O = l(`<div class="sims-play-placeholder svelte-1ij1mxs"><h1 class="svelte-1ij1mxs">VitaMoo \u2014 Sims 1 characters in the browser</h1> <p class="svelte-1ij1mxs">The standalone VitaMooSpace demo (WebGPU, mooshow, content exchange) currently ships from the SimObliterator
		Suite repo. This route will host the same experience inside this combined Micropolis + Sims site once the <code class="svelte-1ij1mxs">vitamoo</code> workspace packages are merged here.</p> <p class="actions svelte-1ij1mxs"><a class="primary svelte-1ij1mxs" href="https://vitamoo.space/" target="_blank" rel="noopener noreferrer">Open VitaMooSpace (current deployment)</a> <a class="secondary svelte-1ij1mxs" href="/play/micropolis">Micropolis City</a></p></div>`);
function G(n, e) {
  u(e, true);
  const m = c(() => {
    var _a, _b;
    return ((_b = (_a = e.data) == null ? void 0 : _a.node) == null ? void 0 : _b.title) ?? "The Sims";
  }), o = c(() => {
    var _a, _b;
    return ((_b = (_a = e.data) == null ? void 0 : _a.node) == null ? void 0 : _b.description) ?? "";
  });
  var p = O();
  S("1ij1mxs", (d) => {
    var r = v(), f = g(r);
    {
      var h = (t) => {
        var i = k();
        j(() => M(i, "content", s(o))), a(t, i);
      };
      y(f, (t) => {
        s(o) && t(h);
      });
    }
    x(() => {
      b.title = s(m) ?? "";
    }), a(d, r);
  }), a(n, p), _();
}
export {
  G as component,
  D as universal
};
