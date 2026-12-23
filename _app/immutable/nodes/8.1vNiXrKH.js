import { d as h, v as M, r as x } from "../chunks/DwoEiqi5.js";
import { a as j, f as S } from "../chunks/YxHnCgn6.js";
import { o as P } from "../chunks/atb9ixuJ.js";
import { p as R, t as A, a as O, q as k, s as f, c as u, w as C, a8 as J, a9 as _, $ as U, r as g } from "../chunks/ClJyjbNC.js";
import { s as I } from "../chunks/dUS97I7w.js";
import { h as N, s as q } from "../chunks/C3ibL9Ej.js";
import { b as z } from "../chunks/xghlidKw.js";
const E = false;
function H(c) {
  if (!c) return h();
  try {
    const a = JSON.parse(atob(c)), i = M(a);
    return i.ok ? i.value : h({ filters: { validation_errors: i.errors } });
  } catch (a) {
    return h({ filters: { parse_error: a instanceof Error ? a.message : String(a) } });
  }
}
const T = ({ url: c }) => ({ renderDescription: H(c.searchParams.get("job")) }), X = Object.freeze(Object.defineProperty({ __proto__: null, load: T, ssr: E }, Symbol.toStringTag, { value: "Module" }));
var W = S('<main class="svelte-eoyjih"><h1>Micropolis Render Preview</h1> <canvas aria-label="Micropolis render preview" class="svelte-eoyjih"></canvas> <details><summary>Render description</summary> <pre class="svelte-eoyjih"> </pre></details></main>');
function Y(c, a) {
  R(a, true);
  let i, m = J("pending");
  function b() {
    const e = a.data.renderDescription.map.tile_width, r = a.data.renderDescription.map.tile_height, o = new Uint8ClampedArray(e * r * 4 * 2);
    for (let t = 0; t < 2; t += 1) for (let d = 0; d < r; d += 1) for (let l = 0; l < e; l += 1) {
      const s = (d * (e * 2) + t * e + l) * 4, n = (l + d + t) % 2 === 0;
      o[s] = n ? 40 : 190, o[s + 1] = t === 0 ? n ? 90 : 220 : n ? 50 : 130, o[s + 2] = t === 0 ? 60 : 220, o[s + 3] = 255;
    }
    return { width: e * 2, height: r, tileWidth: e, tileHeight: r, data: o };
  }
  P(() => {
    const e = i.getContext("2d");
    if (!e) {
      _(m, "no-canvas-2d");
      return;
    }
    const r = a.data.renderDescription, o = new Uint16Array(r.map.width * r.map.height);
    for (let s = 0; s < r.map.width; s += 1) for (let n = 0; n < r.map.height; n += 1) o[s * r.map.height + n] = (s + n) % 2;
    const t = x(r, o, b()), d = new Uint8ClampedArray(t.data), l = new ImageData(d, t.width, t.height);
    i.width = t.width, i.height = t.height, e.putImageData(l, 0, 0), _(m, "ready");
  });
  var p = W();
  N("eoyjih", (e) => {
    k(() => {
      U.title = "Micropolis Render Preview";
    });
  });
  var v = f(u(p), 2);
  z(v, (e) => i = e, () => i);
  var w = f(v, 2), y = f(u(w), 2), D = u(y, true);
  g(y), g(w), g(p), A((e) => {
    q(p, "data-render-status", C(m)), I(D, e);
  }, [() => JSON.stringify(a.data.renderDescription, null, 2)]), j(c, p), O();
}
export {
  Y as component,
  X as universal
};
