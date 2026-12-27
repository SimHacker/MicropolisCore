import { U as E, V as S, h as A } from "./CA2ViqGK.js";
import { B as T } from "./qttXzvwW.js";
function R(r, u, ...i) {
  var f = new T(r);
  E(() => {
    const t = u() ?? null;
    f.ensure(t, t && ((n) => t(n, ...i)));
  }, S);
}
function N(r) {
  var u, i, f = "";
  if (typeof r == "string" || typeof r == "number") f += r;
  else if (typeof r == "object") if (Array.isArray(r)) {
    var t = r.length;
    for (u = 0; u < t; u++) r[u] && (i = N(r[u])) && (f && (f += " "), f += i);
  } else for (i in r) r[i] && (f && (f += " "), f += i);
  return f;
}
function B() {
  for (var r, u, i = 0, f = "", t = arguments.length; i < t; i++) (r = arguments[i]) && (u = N(r)) && (f && (f += " "), f += u);
  return f;
}
function M(r) {
  return typeof r == "object" ? B(r) : r ?? "";
}
const v = [...` 	
\r\f\xA0\v\uFEFF`];
function C(r, u, i) {
  var f = r == null ? "" : "" + r;
  if (u && (f = f ? f + " " + u : u), i) {
    for (var t of Object.keys(i)) if (i[t]) f = f ? f + " " + t : t;
    else if (f.length) for (var n = t.length, o = 0; (o = f.indexOf(t, o)) >= 0; ) {
      var g = o + n;
      (o === 0 || v.includes(f[o - 1])) && (g === f.length || v.includes(f[g])) ? f = (o === 0 ? "" : f.substring(0, o)) + f.substring(g + 1) : o = g;
    }
  }
  return f === "" ? null : f;
}
function j(r, u = false) {
  var i = u ? " !important;" : ";", f = "";
  for (var t of Object.keys(r)) {
    var n = r[t];
    n != null && n !== "" && (f += " " + t + ": " + n + i);
  }
  return f;
}
function p(r) {
  return r[0] !== "-" || r[1] !== "-" ? r.toLowerCase() : r;
}
function P(r, u) {
  if (u) {
    var i = "", f, t;
    if (Array.isArray(u) ? (f = u[0], t = u[1]) : f = u, r) {
      r = String(r).replaceAll(/\s*\/\*.*?\*\/\s*/g, "").trim();
      var n = false, o = 0, g = false, l = [];
      f && l.push(...Object.keys(f).map(p)), t && l.push(...Object.keys(t).map(p));
      var c = 0, b = -1;
      const h = r.length;
      for (var s = 0; s < h; s++) {
        var a = r[s];
        if (g ? a === "/" && r[s - 1] === "*" && (g = false) : n ? n === a && (n = false) : a === "/" && r[s + 1] === "*" ? g = true : a === '"' || a === "'" ? n = a : a === "(" ? o++ : a === ")" && o--, !g && n === false && o === 0) {
          if (a === ":" && b === -1) b = s;
          else if (a === ";" || s === h - 1) {
            if (b !== -1) {
              var O = p(r.substring(c, b).trim());
              if (!l.includes(O)) {
                a !== ";" && s++;
                var e = r.substring(c, s).trim();
                i += " " + e + ";";
              }
            }
            c = s + 1, b = -1;
          }
        }
      }
    }
    return f && (i += j(f)), t && (i += j(t, true)), i = i.trim(), i === "" ? null : i;
  }
  return r == null ? null : String(r);
}
function U(r, u, i, f, t, n) {
  var o = r.__className;
  if (A || o !== i || o === void 0) {
    var g = C(i, f, n);
    (!A || g !== r.getAttribute("class")) && (g == null ? r.removeAttribute("class") : u ? r.className = g : r.setAttribute("class", g)), r.__className = i;
  } else if (n && t !== n) for (var l in n) {
    var c = !!n[l];
    (t == null || c !== !!t[l]) && r.classList.toggle(l, c);
  }
  return n;
}
export {
  U as a,
  M as c,
  R as s,
  P as t
};
