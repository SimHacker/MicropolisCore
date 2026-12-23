import { h as v } from "./BPZvntZR.js";
function O(r) {
  var t, i, f = "";
  if (typeof r == "string" || typeof r == "number") f += r;
  else if (typeof r == "object") if (Array.isArray(r)) {
    var u = r.length;
    for (t = 0; t < u; t++) r[t] && (i = O(r[t])) && (f && (f += " "), f += i);
  } else for (i in r) r[i] && (f && (f += " "), f += i);
  return f;
}
function S() {
  for (var r, t, i = 0, f = "", u = arguments.length; i < u; i++) (r = arguments[i]) && (t = O(r)) && (f && (f += " "), f += t);
  return f;
}
function q(r) {
  return typeof r == "object" ? S(r) : r ?? "";
}
const A = [...` 	
\r\f\xA0\v\uFEFF`];
function C(r, t, i) {
  var f = r == null ? "" : "" + r;
  if (t && (f = f ? f + " " + t : t), i) {
    for (var u of Object.keys(i)) if (i[u]) f = f ? f + " " + u : u;
    else if (f.length) for (var g = u.length, o = 0; (o = f.indexOf(u, o)) >= 0; ) {
      var l = o + g;
      (o === 0 || A.includes(f[o - 1])) && (l === f.length || A.includes(f[l])) ? f = (o === 0 ? "" : f.substring(0, o)) + f.substring(l + 1) : o = l;
    }
  }
  return f === "" ? null : f;
}
function j(r, t = false) {
  var i = t ? " !important;" : ";", f = "";
  for (var u of Object.keys(r)) {
    var g = r[u];
    g != null && g !== "" && (f += " " + u + ": " + g + i);
  }
  return f;
}
function h(r) {
  return r[0] !== "-" || r[1] !== "-" ? r.toLowerCase() : r;
}
function z(r, t) {
  if (t) {
    var i = "", f, u;
    if (Array.isArray(t) ? (f = t[0], u = t[1]) : f = t, r) {
      r = String(r).replaceAll(/\s*\/\*.*?\*\/\s*/g, "").trim();
      var g = false, o = 0, l = false, c = [];
      f && c.push(...Object.keys(f).map(h)), u && c.push(...Object.keys(u).map(h));
      var a = 0, s = -1;
      const p = r.length;
      for (var n = 0; n < p; n++) {
        var b = r[n];
        if (l ? b === "/" && r[n - 1] === "*" && (l = false) : g ? g === b && (g = false) : b === "/" && r[n + 1] === "*" ? l = true : b === '"' || b === "'" ? g = b : b === "(" ? o++ : b === ")" && o--, !l && g === false && o === 0) {
          if (b === ":" && s === -1) s = n;
          else if (b === ";" || n === p - 1) {
            if (s !== -1) {
              var N = h(r.substring(a, s).trim());
              if (!c.includes(N)) {
                b !== ";" && n++;
                var L = r.substring(a, n).trim();
                i += " " + L + ";";
              }
            }
            a = n + 1, s = -1;
          }
        }
      }
    }
    return f && (i += j(f)), u && (i += j(u, true)), i = i.trim(), i === "" ? null : i;
  }
  return r == null ? null : String(r);
}
function B(r, t, i, f, u, g) {
  var o = r.__className;
  if (v || o !== i || o === void 0) {
    var l = C(i, f, g);
    (!v || l !== r.getAttribute("class")) && (l == null ? r.removeAttribute("class") : t ? r.className = l : r.setAttribute("class", l)), r.__className = i;
  } else if (g && u !== g) for (var c in g) {
    var a = !!g[c];
    (u == null || a !== !!u[c]) && r.classList.toggle(c, a);
  }
  return g;
}
export {
  q as c,
  B as s,
  z as t
};
