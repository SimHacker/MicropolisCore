import { o as w, q as o, u as S, v as e, e as h, D as v, S as T } from "./CA9PJL_Y.js";
function n(r, s) {
  return r === s || (r == null ? void 0 : r[T]) === s;
}
function x(r = {}, s, i, b) {
  var c = w.r, d = h;
  return o(() => {
    var f, a;
    return S(() => {
      f = a, a = [], e(() => {
        r !== i(...a) && (s(r, ...a), f && n(i(...f), r) && s(null, ...f));
      });
    }), () => {
      let t = d;
      for (; t !== c && t.parent !== null && t.parent.f & v; ) t = t.parent;
      const p = () => {
        a && n(i(...a), r) && s(null, ...a);
      }, u = t.teardown;
      t.teardown = () => {
        p(), u == null ? void 0 : u();
      };
    };
  }), r;
}
export {
  x as b
};
