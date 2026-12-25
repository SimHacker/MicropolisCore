import { a as o, c as P, f as v } from "../chunks/B2n41Y6H.js";
import { p as T, f as u, t as c, a as j, z as q, s as x, w as t, $ as y, c as b, r as d, x as p } from "../chunks/CA2ViqGK.js";
import { s as k } from "../chunks/nlfkhrBh.js";
import { i as w } from "../chunks/qttXzvwW.js";
import { h as A } from "../chunks/DuSiV4aP.js";
import { h as B, s as E } from "../chunks/D-ZxpiCb.js";
var F = v('<meta name="description"/>'), G = v('<p class="content-description svelte-1hineet"> </p>'), I = v('<h1 class="content-title svelte-1hineet"> </h1> <!> <div class="markdown-content svelte-1hineet"></div>', 1);
function R(C, a) {
  T(a, true);
  const f = p(() => {
    var _a;
    return ((_a = a.data) == null ? void 0 : _a.title) ?? "Page";
  }), H = p(() => {
    var _a;
    return ((_a = a.data) == null ? void 0 : _a.header) ?? t(f);
  }), s = p(() => {
    var _a;
    return ((_a = a.data) == null ? void 0 : _a.description) ?? "";
  });
  var l = I();
  B("1hineet", (r) => {
    var e = P(), n = u(e);
    {
      var M = (m) => {
        var g = F();
        c(() => E(g, "content", t(s))), o(m, g);
      };
      w(n, (m) => {
        t(s) && m(M);
      });
    }
    q(() => {
      y.title = `${t(f) ?? ""} - Micropolis`;
    }), o(r, e);
  });
  var i = u(l), z = b(i, true);
  d(i);
  var h = x(i, 2);
  {
    var D = (r) => {
      var e = G(), n = b(e, true);
      d(e), c(() => k(n, t(s))), o(r, e);
    };
    w(h, (r) => {
      t(s) && r(D);
    });
  }
  var _ = x(h, 2);
  A(_, () => {
    var _a;
    return ((_a = a.data) == null ? void 0 : _a.pageContent) || "<p>Content not available.</p>";
  }, true), d(_), c(() => k(z, t(H))), o(C, l), j();
}
export {
  R as component
};
