const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["../nodes/0.B87H_B6q.js","../chunks/BAyo8LJ7.js","../chunks/CA9PJL_Y.js","../chunks/CXdrlzJn.js","../chunks/CDYpnzuA.js","../chunks/lS3ylxq0.js","../chunks/C7jpQuc8.js","../chunks/DxIA99IJ.js","../chunks/FHL4ScSv.js","../chunks/CR-jt5Sm.js","../chunks/Dc8Kb7To.js","../chunks/sOBOGnQu.js","../chunks/BSApA5TW.js","../chunks/D2oPMndJ.js","../assets/0.Ci6HwMn_.css","../nodes/1.Cq5qWSl2.js","../nodes/2.BeVeOTto.js","../chunks/DZ5ch9wI.js","../chunks/Tlk7i9BK.js","../chunks/BjLvNcFg.js","../chunks/D2cnA4pD.js","../assets/MicropolisView.D8uIu88T.css","../assets/2.DmlCikBf.css","../nodes/3.BddXnDbQ.js","../assets/3.C7fOmXrB.css","../nodes/4.nr1D59Db.js","../assets/4.DfPV_nme.css","../nodes/5.ues199gy.js","../assets/5.Bd69jrVG.css","../nodes/6.vb2k4Ljz.js","../assets/6.BRsZ-ous.css","../nodes/7.C_ak0-y8.js","../assets/7.NNf-V0dF.css","../nodes/8.M1fJf9x7.js","../assets/8.mWWpeuJQ.css"])))=>i.map(i=>d[i]);
var __typeError = (msg) => {
  throw TypeError(msg);
};
var __accessCheck = (obj, member, msg) => member.has(obj) || __typeError("Cannot " + msg);
var __privateGet = (obj, member, getter) => (__accessCheck(obj, member, "read from private field"), getter ? getter.call(obj) : member.get(obj));
var __privateAdd = (obj, member, value) => member.has(obj) ? __typeError("Cannot add the same private member more than once") : member instanceof WeakSet ? member.add(obj) : member.set(obj, value);
var __privateSet = (obj, member, value, setter) => (__accessCheck(obj, member, "write to private field"), setter ? setter.call(obj, value) : member.set(obj, value), value);
import { p as y, c as b, _ as m } from "../chunks/BjLvNcFg.js";
import { a9 as p, am as q, w as u, at as z, au as F, av as H, p as J, A as K, B as N, aw as Q, f as E, s as U, a as W, a8 as P, c as X, r as Z, t as $, x as O } from "../chunks/CA9PJL_Y.js";
import { h as tt, m as et, u as rt, s as at } from "../chunks/D2oPMndJ.js";
import { a as h, c as R, f as T, t as st } from "../chunks/BAyo8LJ7.js";
import { o as ot } from "../chunks/Dc8Kb7To.js";
import { i as x } from "../chunks/CXdrlzJn.js";
import { b as A } from "../chunks/Tlk7i9BK.js";
let Lt, _t, Rt, xt, At, V, yt, Pt, bt, Ot;
let __tla = (async () => {
  var _e, _t2;
  function nt(s) {
    return class extends it {
      constructor(t) {
        super({
          component: s,
          ...t
        });
      }
    };
  }
  class it {
    constructor(t) {
      __privateAdd(this, _e);
      __privateAdd(this, _t2);
      var _a;
      var a = /* @__PURE__ */ new Map(), n = (e, r) => {
        var c = H(r, false, false);
        return a.set(e, c), c;
      };
      const i = new Proxy({
        ...t.props || {},
        $$events: {}
      }, {
        get(e, r) {
          return u(a.get(r) ?? n(r, Reflect.get(e, r)));
        },
        has(e, r) {
          return r === q ? true : (u(a.get(r) ?? n(r, Reflect.get(e, r))), Reflect.has(e, r));
        },
        set(e, r, c) {
          return p(a.get(r) ?? n(r, c), c), Reflect.set(e, r, c);
        }
      });
      __privateSet(this, _t2, (t.hydrate ? tt : et)(t.component, {
        target: t.target,
        anchor: t.anchor,
        props: i,
        context: t.context,
        intro: t.intro ?? false,
        recover: t.recover,
        transformError: t.transformError
      })), (!((_a = t == null ? void 0 : t.props) == null ? void 0 : _a.$$host) || t.sync === false) && z(), __privateSet(this, _e, i.$$events);
      for (const e of Object.keys(__privateGet(this, _t2))) e === "$set" || e === "$destroy" || e === "$on" || F(this, e, {
        get() {
          return __privateGet(this, _t2)[e];
        },
        set(r) {
          __privateGet(this, _t2)[e] = r;
        },
        enumerable: true
      });
      __privateGet(this, _t2).$set = (e) => {
        Object.assign(i, e);
      }, __privateGet(this, _t2).$destroy = () => {
        rt(__privateGet(this, _t2));
      };
    }
    $set(t) {
      __privateGet(this, _t2).$set(t);
    }
    $on(t, a) {
      __privateGet(this, _e)[t] = __privateGet(this, _e)[t] || [];
      const n = (...i) => a.call(this, ...i);
      return __privateGet(this, _e)[t].push(n), () => {
        __privateGet(this, _e)[t] = __privateGet(this, _e)[t].filter((i) => i !== n);
      };
    }
    $destroy() {
      __privateGet(this, _t2).$destroy();
    }
  }
  _e = new WeakMap();
  _t2 = new WeakMap();
  yt = {};
  var ct = T('<div id="svelte-announcer" aria-live="assertive" aria-atomic="true" style="position: absolute; left: 0; top: 0; clip: rect(0 0 0 0); clip-path: inset(50%); overflow: hidden; white-space: nowrap; width: 1px; height: 1px"><!></div>'), mt = T("<!> <!>", 1);
  function ut(s, t) {
    J(t, true);
    let a = y(t, "components", 23, () => []), n = y(t, "data_0", 3, null), i = y(t, "data_1", 3, null);
    K(() => t.stores.page.set(t.page)), N(() => {
      t.stores, t.page, t.constructors, a(), t.form, n(), i(), t.stores.page.notify();
    });
    let e = P(false), r = P(false), c = P(null);
    ot(() => {
      const o = t.stores.page.subscribe(() => {
        u(e) && (p(r, true), Q().then(() => {
          p(c, document.title || "untitled page", true);
        }));
      });
      return p(e, true), o;
    });
    const w = O(() => t.constructors[1]);
    var L = mt(), D = E(L);
    {
      var j = (o) => {
        const _ = O(() => t.constructors[0]);
        var l = R(), v = E(l);
        b(v, () => u(_), (d, f) => {
          A(f(d, {
            get data() {
              return n();
            },
            get form() {
              return t.form;
            },
            get params() {
              return t.page.params;
            },
            children: (g, lt) => {
              var I = R(), M = E(I);
              b(M, () => u(w), (B, G) => {
                A(G(B, {
                  get data() {
                    return i();
                  },
                  get form() {
                    return t.form;
                  },
                  get params() {
                    return t.page.params;
                  }
                }), (Y) => a()[1] = Y, () => {
                  var _a;
                  return (_a = a()) == null ? void 0 : _a[1];
                });
              }), h(g, I);
            },
            $$slots: {
              default: true
            }
          }), (g) => a()[0] = g, () => {
            var _a;
            return (_a = a()) == null ? void 0 : _a[0];
          });
        }), h(o, l);
      }, k = (o) => {
        const _ = O(() => t.constructors[0]);
        var l = R(), v = E(l);
        b(v, () => u(_), (d, f) => {
          A(f(d, {
            get data() {
              return n();
            },
            get form() {
              return t.form;
            },
            get params() {
              return t.page.params;
            }
          }), (g) => a()[0] = g, () => {
            var _a;
            return (_a = a()) == null ? void 0 : _a[0];
          });
        }), h(o, l);
      };
      x(D, (o) => {
        t.constructors[1] ? o(j) : o(k, -1);
      });
    }
    var C = U(D, 2);
    {
      var S = (o) => {
        var _ = ct(), l = X(_);
        {
          var v = (d) => {
            var f = st();
            $(() => at(f, u(c))), h(d, f);
          };
          x(l, (d) => {
            u(r) && d(v);
          });
        }
        Z(_), h(o, _);
      };
      x(C, (o) => {
        u(e) && o(S);
      });
    }
    h(s, L), W();
  }
  bt = nt(ut);
  Pt = [
    () => m(() => import("../nodes/0.B87H_B6q.js"), __vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11,12,13,14]), import.meta.url),
    () => m(() => import("../nodes/1.Cq5qWSl2.js"), __vite__mapDeps([15,1,2,13,8,9,10]), import.meta.url),
    () => m(() => import("../nodes/2.BeVeOTto.js"), __vite__mapDeps([16,1,2,3,6,17,10,13,18,19,7,20,4,12,21,22]), import.meta.url),
    () => m(() => import("../nodes/3.BddXnDbQ.js"), __vite__mapDeps([23,1,2,13,3,4,5,6,24]), import.meta.url),
    () => m(() => import("../nodes/4.nr1D59Db.js"), __vite__mapDeps([25,1,2,12,13,3,4,6,11,26]), import.meta.url),
    () => m(() => import("../nodes/5.ues199gy.js"), __vite__mapDeps([27,1,2,13,3,5,6,28]), import.meta.url),
    () => m(() => import("../nodes/6.vb2k4Ljz.js"), __vite__mapDeps([29,1,2,3,6,17,10,13,18,19,7,20,4,12,21,30]), import.meta.url),
    () => m(() => import("../nodes/7.C_ak0-y8.js"), __vite__mapDeps([31,1,2,3,6,32]), import.meta.url),
    () => m(() => import("../nodes/8.M1fJf9x7.js"), __vite__mapDeps([33,20,1,2,10,13,6,18,34]), import.meta.url)
  ];
  Ot = [];
  Rt = {
    "/": [
      -3
    ],
    "/all": [
      -4
    ],
    "/pages": [
      4
    ],
    "/pages/[...path]": [
      -6
    ],
    "/play/micropolis": [
      -7
    ],
    "/play/sims": [
      -8
    ],
    "/render": [
      8
    ]
  };
  V = {
    handleError: ({ error: s }) => {
      console.error(s);
    },
    reroute: () => {
    },
    transport: {}
  };
  _t = Object.fromEntries(Object.entries(V.transport).map(([s, t]) => [
    s,
    t.decode
  ]));
  xt = Object.fromEntries(Object.entries(V.transport).map(([s, t]) => [
    s,
    t.encode
  ]));
  At = false;
  Lt = (s, t) => _t[s](t);
})();
export {
  __tla,
  Lt as decode,
  _t as decoders,
  Rt as dictionary,
  xt as encoders,
  At as hash,
  V as hooks,
  yt as matchers,
  Pt as nodes,
  bt as root,
  Ot as server_loads
};
