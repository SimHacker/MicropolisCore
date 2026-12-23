import { t as y, h as d, b as v, g as i, d as m, e as A, i as C, j as M, C as N, k as T, l as b, H as g, m as w, N as H, n as O } from "./BPZvntZR.js";
import { b as _ } from "./B8bUjyzX.js";
function k(h, E, u = false, f = false, t = false, R = false) {
  var n = h, a = "";
  if (u) {
    var l = h;
    d && (n = v(i(l)));
  }
  y(() => {
    var r = A;
    if (a === (a = E() ?? "")) {
      d && m();
      return;
    }
    if (u && !d) {
      r.nodes = null, l.innerHTML = a, a !== "" && _(i(l), l.lastChild);
      return;
    }
    if (r.nodes !== null && (C(r.nodes.start, r.nodes.end), r.nodes = null), a !== "") {
      if (d) {
        M.data;
        for (var e = m(), c = e; e !== null && (e.nodeType !== N || e.data !== ""); ) c = e, e = T(e);
        if (e === null) throw b(), g;
        _(M, c), n = v(e);
        return;
      }
      var p = f ? H : t ? O : void 0, o = w(f ? "svg" : t ? "math" : "template", p);
      o.innerHTML = a;
      var s = f || t ? o : o.content;
      if (_(i(s), s.lastChild), f || t) for (; i(s); ) n.before(i(s));
      else n.before(s);
    }
  });
}
export {
  k as h
};
