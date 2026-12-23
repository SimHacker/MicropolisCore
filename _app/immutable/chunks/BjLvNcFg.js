import { h as b, d as w, U as L, V as O, W as B, X as N, b as D, Y as A, aa as U, j as Y, ab as C, ac as M, ad as $, w as y, ae as k, a9 as p, af as j, e as q, ag as x, ah as F, v as W, Z, ai as z, aj as G, I as H, ak as V, al as X, S as J, am as K } from "./CA9PJL_Y.js";
import { B as Q } from "./CXdrlzJn.js";
let g = false;
function ee(n) {
  var t = g;
  try {
    return g = false, [n(), g];
  } finally {
    g = t;
  }
}
function se(n, t, o) {
  var d;
  b && (d = Y, w());
  var u = new Q(n);
  L(() => {
    var r = t() ?? null;
    if (b) {
      var c = B(d), e = c === U, _ = r !== null;
      if (e !== _) {
        var a = N();
        D(a), u.anchor = a, A(false), u.ensure(r, r && ((s) => o(s, r))), A(true);
        return;
      }
    }
    u.ensure(r, r && ((s) => o(s, r)));
  }, O);
}
function ie(n, t, o, d) {
  var _a;
  var u = !Z || (o & z) !== 0, r = (o & F) !== 0, c = (o & X) !== 0, e = d, _ = true, a = () => (_ && (_ = false, e = c ? W(d) : d), e);
  let s;
  if (r) {
    var E = J in n || K in n;
    s = ((_a = C(n, t)) == null ? void 0 : _a.set) ?? (E && t in n ? (i) => n[t] = i : void 0);
  }
  var v, f = false;
  r ? [v, f] = ee(() => n[t]) : v = n[t], v === void 0 && d !== void 0 && (v = a(), s && (u && M(), s(v)));
  var l;
  if (u ? l = () => {
    var i = n[t];
    return i === void 0 ? a() : (_ = true, i);
  } : l = () => {
    var i = n[t];
    return i !== void 0 && (e = void 0), i === void 0 ? e : i;
  }, u && !(o & $)) return l;
  if (s) {
    var h = n.$$legacy;
    return function(i, S) {
      return arguments.length > 0 ? ((!u || !S || h || f) && s(S ? l() : i), i) : l();
    };
  }
  var P = false, m = (o & G ? H : V)(() => (P = false, l()));
  r && y(m);
  var I = q;
  return function(i, S) {
    if (arguments.length > 0) {
      const R = S ? y(m) : u && r ? k(i) : i;
      return p(m, R), P = true, e !== void 0 && (e = R), i;
    }
    return j && P || I.f & x ? m.v : y(m);
  };
}
const ne = "modulepreload", te = function(n, t) {
  return new URL(n, t).href;
}, T = {}, oe = function(t, o, d) {
  let u = Promise.resolve();
  if (o && o.length > 0) {
    const c = document.getElementsByTagName("link"), e = document.querySelector("meta[property=csp-nonce]"), _ = (e == null ? void 0 : e.nonce) || (e == null ? void 0 : e.getAttribute("nonce"));
    u = Promise.allSettled(o.map((a) => {
      if (a = te(a, d), a in T) return;
      T[a] = true;
      const s = a.endsWith(".css"), E = s ? '[rel="stylesheet"]' : "";
      if (!!d) for (let l = c.length - 1; l >= 0; l--) {
        const h = c[l];
        if (h.href === a && (!s || h.rel === "stylesheet")) return;
      }
      else if (document.querySelector(`link[href="${a}"]${E}`)) return;
      const f = document.createElement("link");
      if (f.rel = s ? "stylesheet" : ne, s || (f.as = "script"), f.crossOrigin = "", f.href = a, _ && f.setAttribute("nonce", _), document.head.appendChild(f), s) return new Promise((l, h) => {
        f.addEventListener("load", l), f.addEventListener("error", () => h(new Error(`Unable to preload CSS for ${a}`)));
      });
    }));
  }
  function r(c) {
    const e = new Event("vite:preloadError", { cancelable: true });
    if (e.payload = c, window.dispatchEvent(e), !e.defaultPrevented) throw c;
  }
  return u.then((c) => {
    for (const e of c || []) e.status === "rejected" && r(e.reason);
    return t().catch(r);
  });
};
export {
  oe as _,
  se as c,
  ie as p
};
