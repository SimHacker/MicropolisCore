import { c as Q, a as s, f as h } from "../chunks/B2n41Y6H.js";
import { p as ee, c as t, s as j, f as V, w as e, r as a, aL as X, t as F, a as ae, x as l } from "../chunks/CA2ViqGK.js";
import { s as ie, a as Y } from "../chunks/CAgwbJwO.js";
import { i as S } from "../chunks/qttXzvwW.js";
import { e as Z, i as N } from "../chunks/98dOq9ol.js";
import { h as $ } from "../chunks/DuSiV4aP.js";
import { s as m, h as ce } from "../chunks/D-ZxpiCb.js";
import { p as H } from "../chunks/DqJp1pDf.js";
import { s as fe, f as le } from "../chunks/sOBOGnQu.js";
import { i as he } from "../chunks/PcqeKypV.js";
import { s as ue } from "../chunks/nlfkhrBh.js";
const pe = true, de = () => ({ layoutMode: "scrollable" }), Be = Object.freeze(Object.defineProperty({ __proto__: null, load: de, prerender: pe }, Symbol.toStringTag, { value: "Module" }));
var me = h('<li class="svelte-vny38x"><a target="_blank" rel="noopener noreferrer" class="svelte-vny38x"><span class="tab-label svelte-vny38x"></span>&nbsp;<span class="external-link-icon svelte-vny38x">\u2197\uFE0F</span></a></li>'), _e = h('<li class="svelte-vny38x"><a class="svelte-vny38x"><span class="tab-label svelte-vny38x"></span></a></li>'), ye = h('<header class="svelte-vny38x"><nav class="main-nav svelte-vny38x"><ul class="svelte-vny38x"><li class="logo-item svelte-vny38x"><a href="/" class="logo-link svelte-vny38x" title="Go to Micropolis Web Home"><div class="logo-placeholder svelte-vny38x"><svg width="40" height="40" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" class="svelte-vny38x"><rect width="100" height="100" rx="10" fill="#ddd"></rect><text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" font-size="12" fill="#555">LOGO</text></svg></div></a></li> <!></ul></nav></header>');
function xe(A, L) {
  ee(L, true);
  const u = fe.filter((n) => !n.hideFromNav), x = l(() => le(H.url.pathname)), i = l(() => {
    var _a;
    return ((_a = e(x)) == null ? void 0 : _a.fullPath) ?? [];
  });
  function d(n) {
    return H.url.pathname === n.url || n.url !== "/" && H.url.pathname.startsWith(n.url) ? true : e(i).some((o) => o.url === n.url);
  }
  var p = ye(), M = t(p), z = t(M), I = j(t(z), 2);
  Z(I, 17, () => u, N, (n, o) => {
    var O = Q(), R = V(O);
    {
      var P = (_) => {
        var b = me(), c = t(b), r = t(c);
        $(r, () => e(o).title.replace(" ", "<br/>"), true), a(r), X(2), a(c), a(b), F(() => {
          m(c, "href", e(o).url), m(c, "title", e(o).tooltip);
        }), s(_, b);
      }, B = (_) => {
        const b = l(() => d(e(o)));
        var c = _e(), r = t(c), y = t(r);
        $(y, () => e(o).title.replace(" ", "<br/>"), true), a(y), a(r), a(c), F(() => {
          m(c, "aria-current", e(b) ? "page" : void 0), m(r, "href", e(o).url), m(r, "title", e(o).tooltip);
        }), s(_, c);
      };
      S(R, (_) => {
        e(o).external ? _(P) : _(B, -1);
      });
    }
    s(n, O);
  }), a(z), a(M), a(p), s(A, p), ae();
}
var be = h('<footer class="site-footer svelte-lx0fvn"><div class="footer-content svelte-lx0fvn"><div class="copyright svelte-lx0fvn"> <a href="/pages/micropolis-license" class="svelte-lx0fvn">License</a></div> <div class="footer-links svelte-lx0fvn"><a href="https://github.com/SimHacker/MicropolisCore" target="_blank" rel="noopener noreferrer" class="svelte-lx0fvn">GitHub</a> <span class="footer-separator svelte-lx0fvn">|</span> <a href="https://www.patreon.com/DonHopkins" target="_blank" rel="noopener noreferrer" class="svelte-lx0fvn">Support on Patreon</a></div></div></footer>');
function ge(A, L) {
  ee(L, false);
  const u = (/* @__PURE__ */ new Date()).getFullYear();
  he();
  var x = be(), i = t(x), d = t(i), p = t(d);
  X(), a(d), X(2), a(i), a(x), F(() => ue(p, `\xA9 ${u ?? ""} Micropolis. `)), s(A, x), ae();
}
var we = h('<link rel="icon" href="/favicon.png"/>'), qe = h('<li class="svelte-12qhfyh"><a><span class="tab-label svelte-12qhfyh"></span></a></li>'), ke = h('<nav class="sub-nav dynamic-nav second-level svelte-12qhfyh"><ul class="svelte-12qhfyh"></ul></nav>'), Se = h('<li class="svelte-12qhfyh"><a><span class="tab-label svelte-12qhfyh"></span></a></li>'), Le = h('<nav class="sub-nav dynamic-nav third-level svelte-12qhfyh"><ul class="svelte-12qhfyh"></ul></nav>'), Pe = h('<div class="navigation-area svelte-12qhfyh"><!> <!> <!></div>'), Fe = h("<div><!> <main><!></main> <!></div>");
function Ye(A, L) {
  ee(L, true);
  const u = l(() => H.url.pathname.startsWith("/play/") || H.url.pathname === "/"), x = l(() => le(H.url.pathname)), i = l(() => {
    var _a;
    return ((_a = e(x)) == null ? void 0 : _a.fullPath) ?? [];
  }), d = l(() => e(i)[0] ?? null), p = l(() => e(i)[1] ?? null);
  function M(r) {
    return e(i).includes(r) || r.showSubTabs === true;
  }
  const z = l(() => !e(u) && !!(e(d) && M(e(d)))), I = l(() => !e(u) && !!(e(p) && M(e(p))));
  var n = Fe();
  ce("12qhfyh", (r) => {
    var y = we();
    s(r, y);
  });
  let o;
  var O = t(n);
  {
    var R = (r) => {
      var y = Pe(), re = t(y);
      xe(re, {});
      var te = j(re, 2);
      {
        var se = (g) => {
          var w = ke(), D = t(w);
          Z(D, 21, () => {
            var _a;
            return ((_a = e(d)) == null ? void 0 : _a.children) ?? [];
          }, N, (U, v) => {
            const W = l(() => e(v).url);
            var C = Q(), E = V(C);
            {
              var J = (q) => {
                const K = l(() => e(i).includes(e(v)) || e(i).some((ve) => {
                  var _a;
                  return (_a = ve.url) == null ? void 0 : _a.startsWith(e(v).url + "/");
                }));
                var k = qe(), f = t(k);
                let G;
                var T = t(f);
                $(T, () => e(v).title.replace(" ", "<br/>"), true), a(T), a(f), a(k), F(() => {
                  m(f, "href", e(W)), m(f, "title", e(v).tooltip || ""), G = Y(f, 1, "svelte-12qhfyh", null, G, { active: e(K) });
                }), s(q, k);
              };
              S(E, (q) => {
                e(W) && !e(v).hideFromNav && q(J);
              });
            }
            s(U, C);
          }), a(D), a(w), s(g, w);
        };
        S(te, (g) => {
          var _a;
          e(z) && (((_a = e(d)) == null ? void 0 : _a.children) ?? []).length > 0 && g(se);
        });
      }
      var ne = j(te, 2);
      {
        var oe = (g) => {
          var w = Le(), D = t(w);
          Z(D, 21, () => {
            var _a;
            return ((_a = e(p)) == null ? void 0 : _a.children) ?? [];
          }, N, (U, v) => {
            const W = l(() => e(v).url);
            var C = Q(), E = V(C);
            {
              var J = (q) => {
                const K = l(() => e(i).includes(e(v)));
                var k = Se(), f = t(k);
                let G;
                var T = t(f);
                $(T, () => e(v).title.replace(" ", "<br/>"), true), a(T), a(f), a(k), F(() => {
                  m(f, "href", e(W)), m(f, "title", e(v).tooltip || ""), G = Y(f, 1, "svelte-12qhfyh", null, G, { active: e(K) });
                }), s(q, k);
              };
              S(E, (q) => {
                e(W) && !e(v).hideFromNav && q(J);
              });
            }
            s(U, C);
          }), a(D), a(w), s(g, w);
        };
        S(ne, (g) => {
          var _a;
          e(I) && (((_a = e(p)) == null ? void 0 : _a.children) ?? []).length > 0 && g(oe);
        });
      }
      a(y), s(r, y);
    };
    S(O, (r) => {
      e(u) || r(R);
    });
  }
  var P = j(O, 2);
  let B;
  var _ = t(P);
  ie(_, () => L.children), a(P);
  var b = j(P, 2);
  {
    var c = (r) => {
      ge(r, {});
    };
    S(b, (r) => {
      e(u) || r(c);
    });
  }
  a(n), F(() => {
    o = Y(n, 1, "app-container svelte-12qhfyh", null, o, { "play-mode": e(u) }), B = Y(P, 1, "content-area svelte-12qhfyh", null, B, { "play-fullscreen": e(u) });
  }), s(A, n), ae();
}
export {
  Ye as component,
  Be as universal
};
