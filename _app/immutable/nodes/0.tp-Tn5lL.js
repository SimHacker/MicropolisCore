import { c as K, a as n, f as p } from "../chunks/YxHnCgn6.js";
import { U as ie, V as ce, p as ee, c as t, s as E, f as N, w as e, r as a, aL as Q, t as L, a as ae, x as l } from "../chunks/ClJyjbNC.js";
import { B as fe, i as P } from "../chunks/BW9A9M9w.js";
import { e as X, i as Z } from "../chunks/BYXhIgl4.js";
import { h as z } from "../chunks/CqXbO0Rq.js";
import { s as _, h as he } from "../chunks/C3ibL9Ej.js";
import { s as j } from "../chunks/DbZXpVoD.js";
import { p as H } from "../chunks/F8jILdHI.js";
import { s as ue, f as se } from "../chunks/sOBOGnQu.js";
import { i as pe } from "../chunks/DFYZYsRE.js";
import { s as de } from "../chunks/dUS97I7w.js";
function me(g, y, ...i) {
  var m = new fe(g);
  ie(() => {
    const s = y() ?? null;
    m.ensure(s, s && ((f) => s(f, ...i)));
  }, ce);
}
const _e = true, ye = () => ({ layoutMode: "scrollable" }), Ue = Object.freeze(Object.defineProperty({ __proto__: null, load: ye, prerender: _e }, Symbol.toStringTag, { value: "Module" }));
var xe = p('<li class="svelte-vny38x"><a target="_blank" rel="noopener noreferrer" class="svelte-vny38x"><span class="tab-label svelte-vny38x"></span>&nbsp;<span class="external-link-icon svelte-vny38x">\u2197\uFE0F</span></a></li>'), be = p('<li class="svelte-vny38x"><a class="svelte-vny38x"><span class="tab-label svelte-vny38x"></span></a></li>'), ge = p('<header class="svelte-vny38x"><nav class="main-nav svelte-vny38x"><ul class="svelte-vny38x"><li class="logo-item svelte-vny38x"><a href="/" class="logo-link svelte-vny38x" title="Go to Micropolis Web Home"><div class="logo-placeholder svelte-vny38x"><svg width="40" height="40" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" class="svelte-vny38x"><rect width="100" height="100" rx="10" fill="#ddd"></rect><text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" font-size="12" fill="#555">LOGO</text></svg></div></a></li> <!></ul></nav></header>');
function we(g, y) {
  ee(y, true);
  const i = ue.filter((o) => !o.hideFromNav), m = l(() => se(H.url.pathname)), s = l(() => {
    var _a;
    return ((_a = e(m)) == null ? void 0 : _a.fullPath) ?? [];
  });
  function f(o) {
    return H.url.pathname === o.url || o.url !== "/" && H.url.pathname.startsWith(o.url) ? true : e(s).some((v) => v.url === o.url);
  }
  var d = ge(), M = t(d), G = t(M), U = E(t(G), 2);
  X(U, 17, () => i, Z, (o, v) => {
    var T = K(), Y = N(T);
    {
      var A = (x) => {
        var w = xe(), h = t(w), r = t(h);
        z(r, () => e(v).title.replace(" ", "<br/>"), true), a(r), Q(2), a(h), a(w), L(() => {
          _(h, "href", e(v).url), _(h, "title", e(v).tooltip);
        }), n(x, w);
      }, R = (x) => {
        const w = l(() => f(e(v)));
        var h = be(), r = t(h), b = t(r);
        z(b, () => e(v).title.replace(" ", "<br/>"), true), a(b), a(r), a(h), L(() => {
          _(h, "aria-current", e(w) ? "page" : void 0), _(r, "href", e(v).url), _(r, "title", e(v).tooltip);
        }), n(x, h);
      };
      P(Y, (x) => {
        e(v).external ? x(A) : x(R, -1);
      });
    }
    n(o, T);
  }), a(G), a(M), a(d), n(g, d), ae();
}
var qe = p('<footer class="site-footer svelte-lx0fvn"><div class="footer-content svelte-lx0fvn"><div class="copyright svelte-lx0fvn"> <a href="/pages/micropolis-license" class="svelte-lx0fvn">License</a></div> <div class="footer-links svelte-lx0fvn"><a href="https://github.com/SimHacker/MicropolisCore" target="_blank" rel="noopener noreferrer" class="svelte-lx0fvn">GitHub</a> <span class="footer-separator svelte-lx0fvn">|</span> <a href="https://www.patreon.com/DonHopkins" target="_blank" rel="noopener noreferrer" class="svelte-lx0fvn">Support on Patreon</a></div></div></footer>');
function ke(g, y) {
  ee(y, false);
  const i = (/* @__PURE__ */ new Date()).getFullYear();
  pe();
  var m = qe(), s = t(m), f = t(s), d = t(f);
  Q(), a(f), Q(2), a(s), a(m), L(() => de(d, `\xA9 ${i ?? ""} Micropolis. `)), n(g, m), ae();
}
var Se = p('<link rel="icon" href="/favicon.png"/>'), Fe = p('<li class="svelte-12qhfyh"><a><span class="tab-label svelte-12qhfyh"></span></a></li>'), Pe = p('<nav class="sub-nav dynamic-nav second-level svelte-12qhfyh"><ul class="svelte-12qhfyh"></ul></nav>'), Ae = p('<li class="svelte-12qhfyh"><a><span class="tab-label svelte-12qhfyh"></span></a></li>'), Le = p('<nav class="sub-nav dynamic-nav third-level svelte-12qhfyh"><ul class="svelte-12qhfyh"></ul></nav>'), He = p('<div class="navigation-area svelte-12qhfyh"><!> <!> <!></div>'), Me = p("<div><!> <main><!></main> <!></div>");
function Ye(g, y) {
  ee(y, true);
  const i = l(() => H.url.pathname.startsWith("/play/") || H.url.pathname === "/"), m = l(() => se(H.url.pathname)), s = l(() => {
    var _a;
    return ((_a = e(m)) == null ? void 0 : _a.fullPath) ?? [];
  }), f = l(() => e(s)[0] ?? null), d = l(() => e(s)[1] ?? null);
  function M(r) {
    return e(s).includes(r) || r.showSubTabs === true;
  }
  const G = l(() => !e(i) && !!(e(f) && M(e(f)))), U = l(() => !e(i) && !!(e(d) && M(e(d))));
  var o = Me();
  he("12qhfyh", (r) => {
    var b = Se();
    n(r, b);
  });
  let v;
  var T = t(o);
  {
    var Y = (r) => {
      var b = He(), re = t(b);
      we(re, {});
      var te = E(re, 2);
      {
        var le = (q) => {
          var k = Pe(), O = t(k);
          X(O, 21, () => {
            var _a;
            return ((_a = e(f)) == null ? void 0 : _a.children) ?? [];
          }, Z, ($, c) => {
            const B = l(() => e(c).url);
            var C = K(), I = N(C);
            {
              var V = (S) => {
                const J = l(() => e(s).includes(e(c)) || e(s).some((ve) => {
                  var _a;
                  return (_a = ve.url) == null ? void 0 : _a.startsWith(e(c).url + "/");
                }));
                var F = Fe(), u = t(F);
                let D;
                var W = t(u);
                z(W, () => e(c).title.replace(" ", "<br/>"), true), a(W), a(u), a(F), L(() => {
                  _(u, "href", e(B)), _(u, "title", e(c).tooltip || ""), D = j(u, 1, "svelte-12qhfyh", null, D, { active: e(J) });
                }), n(S, F);
              };
              P(I, (S) => {
                e(B) && !e(c).hideFromNav && S(V);
              });
            }
            n($, C);
          }), a(O), a(k), n(q, k);
        };
        P(te, (q) => {
          var _a;
          e(G) && (((_a = e(f)) == null ? void 0 : _a.children) ?? []).length > 0 && q(le);
        });
      }
      var ne = E(te, 2);
      {
        var oe = (q) => {
          var k = Le(), O = t(k);
          X(O, 21, () => {
            var _a;
            return ((_a = e(d)) == null ? void 0 : _a.children) ?? [];
          }, Z, ($, c) => {
            const B = l(() => e(c).url);
            var C = K(), I = N(C);
            {
              var V = (S) => {
                const J = l(() => e(s).includes(e(c)));
                var F = Ae(), u = t(F);
                let D;
                var W = t(u);
                z(W, () => e(c).title.replace(" ", "<br/>"), true), a(W), a(u), a(F), L(() => {
                  _(u, "href", e(B)), _(u, "title", e(c).tooltip || ""), D = j(u, 1, "svelte-12qhfyh", null, D, { active: e(J) });
                }), n(S, F);
              };
              P(I, (S) => {
                e(B) && !e(c).hideFromNav && S(V);
              });
            }
            n($, C);
          }), a(O), a(k), n(q, k);
        };
        P(ne, (q) => {
          var _a;
          e(U) && (((_a = e(d)) == null ? void 0 : _a.children) ?? []).length > 0 && q(oe);
        });
      }
      a(b), n(r, b);
    };
    P(T, (r) => {
      e(i) || r(Y);
    });
  }
  var A = E(T, 2);
  let R;
  var x = t(A);
  me(x, () => y.children), a(A);
  var w = E(A, 2);
  {
    var h = (r) => {
      ke(r, {});
    };
    P(w, (r) => {
      e(i) || r(h);
    });
  }
  a(o), L(() => {
    v = j(o, 1, "app-container svelte-12qhfyh", null, v, { "play-mode": e(i) }), R = j(A, 1, "content-area svelte-12qhfyh", null, R, { "play-fullscreen": e(i) });
  }), n(g, o), ae();
}
export {
  Ye as component,
  Ue as universal
};
