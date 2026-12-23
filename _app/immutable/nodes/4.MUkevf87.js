import { a as s, f as r } from "../chunks/YxHnCgn6.js";
import { i as te } from "../chunks/DFYZYsRE.js";
import { p as se, s as u, f as re, a as ie, q as le, c as t, $ as ve, r as e, w as a, t as b } from "../chunks/ClJyjbNC.js";
import { s as _ } from "../chunks/dUS97I7w.js";
import { i as h } from "../chunks/BW9A9M9w.js";
import { e as B, i as C } from "../chunks/BYXhIgl4.js";
import { h as ne, s as y } from "../chunks/C3ibL9Ej.js";
import { s as oe } from "../chunks/sOBOGnQu.js";
var ce = r('<meta name="description" content="Index of Micropolis content pages"/>'), pe = r('<p class="svelte-1bueben"> </p>'), ue = r('<p class="svelte-1bueben"> </p>'), be = r('<p class="svelte-1bueben"> </p>'), _e = r('<li class="svelte-1bueben"><div class="section-container svelte-1bueben"><a class="page-link svelte-1bueben"><h2 class="section-header svelte-1bueben"> </h2> <!></a></div></li>'), fe = r('<ul class="sub-sub-page-list svelte-1bueben"></ul>'), me = r('<li class="svelte-1bueben"><div class="section-container svelte-1bueben"><a class="page-link svelte-1bueben"><h2 class="section-header svelte-1bueben"> </h2> <!></a></div> <!></li>'), he = r('<ul class="sub-page-list svelte-1bueben"></ul>'), de = r('<li class="svelte-1bueben"><div class="section-container svelte-1bueben"><a class="page-link svelte-1bueben"><h2 class="section-header svelte-1bueben"> </h2> <!></a></div> <!></li>'), ge = r('<h1>Micropolis Content Pages</h1> <p class="svelte-1bueben">Browse all content pages from the Micropolis Web project.</p> <div class="pages-index svelte-1bueben"><ul class="page-list svelte-1bueben"></ul></div>', 1);
function We(G, H) {
  se(H, false);
  const J = oe.filter((l) => l.url.startsWith("/pages/") && l.contentSlug && !l.hideFromNav);
  te();
  var z = ge();
  ne("1bueben", (l) => {
    var i = ce();
    le(() => {
      ve.title = "Pages Index - Micropolis";
    }), s(l, i);
  });
  var A = u(re(z), 4), D = t(A);
  B(D, 5, () => J, C, (l, i) => {
    var g = de(), x = t(g), k = t(x), M = t(k), K = t(M, true);
    e(M);
    var L = u(M, 2);
    {
      var O = (v) => {
        var n = pe(), f = t(n, true);
        e(n), b(() => _(f, a(i).description)), s(v, n);
      };
      h(L, (v) => {
        a(i).description && v(O);
      });
    }
    e(k), e(x);
    var Q = u(x, 2);
    {
      var R = (v) => {
        var n = he();
        B(n, 5, () => a(i).children.filter((f) => !f.hideFromNav), C, (f, o) => {
          var F = me(), w = t(F), I = t(w), P = t(I), T = t(P, true);
          e(P);
          var U = u(P, 2);
          {
            var V = (c) => {
              var p = ue(), m = t(p, true);
              e(p), b(() => _(m, a(o).description)), s(c, p);
            };
            h(U, (c) => {
              a(o).description && c(V);
            });
          }
          e(I), e(w);
          var X = u(w, 2);
          {
            var Y = (c) => {
              var p = fe();
              B(p, 5, () => a(o).children.filter((m) => !m.hideFromNav), C, (m, d) => {
                var S = _e(), E = t(S), W = t(E), $ = t(W), Z = t($, true);
                e($);
                var N = u($, 2);
                {
                  var ee = (j) => {
                    var q = be(), ae = t(q, true);
                    e(q), b(() => _(ae, a(d).description)), s(j, q);
                  };
                  h(N, (j) => {
                    a(d).description && j(ee);
                  });
                }
                e(W), e(E), e(S), b(() => {
                  y(W, "href", a(d).url), _(Z, a(d).title);
                }), s(m, S);
              }), e(p), s(c, p);
            };
            h(X, (c) => {
              a(o).children && a(o).children.length > 0 && c(Y);
            });
          }
          e(F), b(() => {
            y(I, "href", a(o).url), _(T, a(o).title);
          }), s(f, F);
        }), e(n), s(v, n);
      };
      h(Q, (v) => {
        a(i).children && a(i).children.length > 0 && v(R);
      });
    }
    e(g), b(() => {
      y(k, "href", a(i).url), _(K, a(i).title);
    }), s(l, g);
  }), e(D), e(A), s(G, z), ie();
}
export {
  We as component
};
