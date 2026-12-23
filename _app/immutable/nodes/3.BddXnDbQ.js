import { a, f as s, c as b } from "../chunks/BAyo8LJ7.js";
import { p as zt, a as Tt, q as jt, s as h, c as v, $ as qt, r, f as S, w as t, t as g, x as q, y as Ft } from "../chunks/CA9PJL_Y.js";
import { s as y } from "../chunks/D2oPMndJ.js";
import { i } from "../chunks/CXdrlzJn.js";
import { e as F, i as I } from "../chunks/CDYpnzuA.js";
import { h as ht } from "../chunks/lS3ylxq0.js";
import { h as It, s as C } from "../chunks/C7jpQuc8.js";
var Ot = s('<meta name="description" content="All Micropolis Web Content on a single page."/>'), Vt = s('<div class="anchor-target svelte-1hphv84"></div>'), Wt = s("<li><a> </a></li>"), Bt = s('<ul class="svelte-1hphv84"></ul>'), Dt = s("<li><a> </a> <!></li>"), Et = s('<ul class="svelte-1hphv84"></ul>'), Gt = s("<li><a> </a> <!></li>"), Ht = s('<p class="description svelte-1hphv84"> </p>'), Jt = s('<div class="markdown-content svelte-1hphv84"></div>'), Kt = s('<p class="description svelte-1hphv84"> </p>'), Lt = s('<div class="markdown-content svelte-1hphv84"></div>'), Pt = s('<p class="description svelte-1hphv84"> </p>'), Qt = s('<div class="markdown-content svelte-1hphv84"></div>'), Rt = s('<section class="content-section level-3 svelte-1hphv84"><h4 class="svelte-1hphv84"> </h4> <!> <!></section>'), Ut = s('<section class="content-section level-2 svelte-1hphv84"><h3 class="svelte-1hphv84"> </h3> <!> <!> <!></section>'), Xt = s('<section class="content-section level-1 svelte-1hphv84"><h2 class="svelte-1hphv84"> </h2> <!> <!> <!></section>'), Yt = s('<div class="all-content-container svelte-1hphv84"><h1 class="svelte-1hphv84">All Micropolis Content</h1> <p class="intro svelte-1hphv84">This page contains all Micropolis content displayed on a single page for easy reading, printing, or searching.</p> <div aria-hidden="true" class="hidden-anchors svelte-1hphv84"><!></div> <div class="table-of-contents print-friendly svelte-1hphv84"><h2 class="svelte-1hphv84">Contents</h2> <ul class="toc-list svelte-1hphv84"></ul></div> <div class="content-sections"></div></div>');
function va(dt, u) {
  zt(u, true);
  function O(o) {
    return "nav_" + o.replace(/^\//, "").replace(/\//g, "_");
  }
  function V(o) {
    return o.contentSlug && !o.excludeFromAll && !o.external;
  }
  var Z = Yt();
  It("1hphv84", (o) => {
    var e = Ot();
    jt(() => {
      qt.title = "All Content - Micropolis";
    }), a(o, e);
  });
  var $ = h(v(Z), 4), gt = v($);
  {
    var xt = (o) => {
      var e = b(), z = S(e);
      F(z, 17, () => Object.entries(u.data.anchors), I, (G, H) => {
        var W = q(() => Ft(t(H), 2));
        let x = () => t(W)[0], m = () => t(W)[1];
        var p = Vt();
        g(() => {
          C(p, "id", x()), C(p, "title", m().title);
        }), a(G, p);
      }), a(o, e);
    };
    i(gt, (o) => {
      u.data.anchors && o(xt);
    });
  }
  r($);
  var N = h($, 2), pt = h(v(N), 2);
  F(pt, 21, () => u.data.tree, I, (o, e) => {
    var z = b(), G = S(z);
    {
      var H = (x) => {
        var m = Gt(), p = v(m), tt = v(p, true);
        r(p);
        var R = h(p, 2);
        {
          var at = (A) => {
            var J = Et();
            F(J, 21, () => t(e).children, I, (rt, k) => {
              var l = b(), f = S(l);
              {
                var K = (c) => {
                  var B = Dt(), D = v(B), vt = v(D, true);
                  r(D);
                  var nt = h(D, 2);
                  {
                    var L = (d) => {
                      var T = Bt();
                      F(T, 21, () => t(k).children, I, (it, E) => {
                        var U = b(), X = S(U);
                        {
                          var st = (P) => {
                            var n = Wt(), _ = v(n), Q = v(_, true);
                            r(_), r(n), g((ot) => {
                              C(_, "href", `#${ot ?? ""}`), y(Q, t(E).title);
                            }, [() => O(t(E).url)]), a(P, n);
                          }, lt = q(() => V(t(E)));
                          i(X, (P) => {
                            t(lt) && P(st);
                          });
                        }
                        a(it, U);
                      }), r(T), a(d, T);
                    };
                    i(nt, (d) => {
                      t(k).children && t(k).children.length > 0 && d(L);
                    });
                  }
                  r(B), g((d) => {
                    C(D, "href", `#${d ?? ""}`), y(vt, t(k).title);
                  }, [() => O(t(k).url)]), a(c, B);
                }, et = q(() => V(t(k)));
                i(f, (c) => {
                  t(et) && c(K);
                });
              }
              a(rt, l);
            }), r(J), a(A, J);
          };
          i(R, (A) => {
            t(e).children && t(e).children.length > 0 && A(at);
          });
        }
        r(m), g((A) => {
          C(p, "href", `#${A ?? ""}`), y(tt, t(e).title);
        }, [() => O(t(e).url)]), a(x, m);
      }, W = q(() => V(t(e)));
      i(G, (x) => {
        t(W) && x(H);
      });
    }
    a(o, z);
  }), r(pt), r(N);
  var ft = h(N, 2);
  F(ft, 21, () => u.data.tree, I, (o, e) => {
    var z = b(), G = S(z);
    {
      var H = (x) => {
        var m = Xt(), p = v(m), tt = v(p, true);
        r(p);
        var R = h(p, 2);
        {
          var at = (l) => {
            var f = Ht(), K = v(f, true);
            r(f), g(() => y(K, t(e).description)), a(l, f);
          };
          i(R, (l) => {
            t(e).description && l(at);
          });
        }
        var A = h(R, 2);
        {
          var J = (l) => {
            var f = Jt();
            ht(f, () => u.data.contentMap[t(e).contentSlug], true), r(f), a(l, f);
          };
          i(A, (l) => {
            u.data.contentMap[t(e).contentSlug] && l(J);
          });
        }
        var rt = h(A, 2);
        {
          var k = (l) => {
            var f = b(), K = S(f);
            F(K, 17, () => t(e).children, I, (et, c) => {
              var B = b(), D = S(B);
              {
                var vt = (L) => {
                  var d = Ut(), T = v(d), it = v(T, true);
                  r(T);
                  var E = h(T, 2);
                  {
                    var U = (n) => {
                      var _ = Kt(), Q = v(_, true);
                      r(_), g(() => y(Q, t(c).description)), a(n, _);
                    };
                    i(E, (n) => {
                      t(c).description && n(U);
                    });
                  }
                  var X = h(E, 2);
                  {
                    var st = (n) => {
                      var _ = Lt();
                      ht(_, () => u.data.contentMap[t(c).contentSlug], true), r(_), a(n, _);
                    };
                    i(X, (n) => {
                      u.data.contentMap[t(c).contentSlug] && n(st);
                    });
                  }
                  var lt = h(X, 2);
                  {
                    var P = (n) => {
                      var _ = b(), Q = S(_);
                      F(Q, 17, () => t(c).children, I, (ot, w) => {
                        var ut = b(), Mt = S(ut);
                        {
                          var bt = (ct) => {
                            var Y = Rt(), _t = v(Y), yt = v(_t, true);
                            r(_t);
                            var mt = h(_t, 2);
                            {
                              var At = (M) => {
                                var j = Pt(), Ct = v(j, true);
                                r(j), g(() => y(Ct, t(w).description)), a(M, j);
                              };
                              i(mt, (M) => {
                                t(w).description && M(At);
                              });
                            }
                            var kt = h(mt, 2);
                            {
                              var wt = (M) => {
                                var j = Qt();
                                ht(j, () => u.data.contentMap[t(w).contentSlug], true), r(j), a(M, j);
                              };
                              i(kt, (M) => {
                                u.data.contentMap[t(w).contentSlug] && M(wt);
                              });
                            }
                            r(Y), g((M) => {
                              C(Y, "id", M), y(yt, t(w).header || t(w).title);
                            }, [() => O(t(w).url)]), a(ct, Y);
                          }, St = q(() => V(t(w)));
                          i(Mt, (ct) => {
                            t(St) && ct(bt);
                          });
                        }
                        a(ot, ut);
                      }), a(n, _);
                    };
                    i(lt, (n) => {
                      t(c).children && t(c).children.length > 0 && n(P);
                    });
                  }
                  r(d), g((n) => {
                    C(d, "id", n), y(it, t(c).header || t(c).title);
                  }, [() => O(t(c).url)]), a(L, d);
                }, nt = q(() => V(t(c)));
                i(D, (L) => {
                  t(nt) && L(vt);
                });
              }
              a(et, B);
            }), a(l, f);
          };
          i(rt, (l) => {
            t(e).children && t(e).children.length > 0 && l(k);
          });
        }
        r(m), g((l) => {
          C(m, "id", l), y(tt, t(e).header || t(e).title);
        }, [() => O(t(e).url)]), a(x, m);
      }, W = q(() => V(t(e)));
      i(G, (x) => {
        t(W) && x(H);
      });
    }
    a(o, z);
  }), r(ft), r(Z), a(dt, Z), Tt();
}
export {
  va as component
};
