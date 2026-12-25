var __typeError = (msg) => {
  throw TypeError(msg);
};
var __accessCheck = (obj, member, msg) => member.has(obj) || __typeError("Cannot " + msg);
var __privateGet = (obj, member, getter) => (__accessCheck(obj, member, "read from private field"), getter ? getter.call(obj) : member.get(obj));
var __privateAdd = (obj, member, value) => member.has(obj) ? __typeError("Cannot add the same private member more than once") : member instanceof WeakSet ? member.add(obj) : member.set(obj, value);
var _a, _b, _c, _e2, _t2, _n2, _r, _a2, _o, _s, _i, _d, _e3, _e4, _e5, _f;
import { b4 as Ee, aY as St, a8 as P, w as j, a9 as O, aw as ie, b5 as Rt } from "./CA2ViqGK.js";
import { o as He } from "./BDiDAp2H.js";
const V = [];
function je(e, t = Ee) {
  let n = null;
  const r = /* @__PURE__ */ new Set();
  function a(i) {
    if (St(e, i) && (e = i, n)) {
      const s = !V.length;
      for (const l of r) l[1](), V.push(l, e);
      if (s) {
        for (let l = 0; l < V.length; l += 2) V[l][0](V[l + 1]);
        V.length = 0;
      }
    }
  }
  function c(i) {
    a(i(e));
  }
  function o(i, s = Ee) {
    const l = [i, s];
    return r.add(l), r.size === 1 && (n = t(a, c) || Ee), i(e), () => {
      r.delete(l), r.size === 0 && n && (n(), n = null);
    };
  }
  return { set: a, update: c, subscribe: o };
}
class me {
  constructor(t, n) {
    this.status = t, typeof n == "string" ? this.body = { message: n } : n ? this.body = n : this.body = { message: `Error: ${t}` };
  }
  toString() {
    return JSON.stringify(this.body);
  }
}
class Oe {
  constructor(t, n) {
    try {
      new Headers({ location: n });
    } catch {
      throw new Error(`Invalid redirect location ${JSON.stringify(n)}: this string contains characters that cannot be used in HTTP headers`);
    }
    this.status = t, this.location = n;
  }
}
class Ne extends Error {
  constructor(t, n, r) {
    super(r), this.status = t, this.text = n;
  }
}
new URL("sveltekit-internal://");
function It(e, t) {
  return e === "/" || t === "ignore" ? e : t === "never" ? e.endsWith("/") ? e.slice(0, -1) : e : t === "always" && !e.endsWith("/") ? e + "/" : e;
}
function Tt(e) {
  return e.split("%25").map(decodeURI).join("%25");
}
function Ut(e) {
  for (const t in e) e[t] = decodeURIComponent(e[t]);
  return e;
}
function Ae({ href: e }) {
  return e.split("#")[0];
}
function Lt(e, t, n, r = false) {
  const a = new URL(e);
  Object.defineProperty(a, "searchParams", { value: new Proxy(a.searchParams, { get(o, i) {
    if (i === "get" || i === "getAll" || i === "has") return (l, ...u) => (n(l), o[i](l, ...u));
    t();
    const s = Reflect.get(o, i);
    return typeof s == "function" ? s.bind(o) : s;
  } }), enumerable: true, configurable: true });
  const c = ["href", "pathname", "search", "toString", "toJSON"];
  r && c.push("hash");
  for (const o of c) Object.defineProperty(a, o, { get() {
    return t(), e[o];
  }, enumerable: true, configurable: true });
  return a;
}
function C() {
}
function Pt(...e) {
  let t = 5381;
  for (const n of e) if (typeof n == "string") {
    let r = n.length;
    for (; r; ) t = t * 33 ^ n.charCodeAt(--r);
  } else if (ArrayBuffer.isView(n)) {
    const r = new Uint8Array(n.buffer, n.byteOffset, n.byteLength);
    let a = r.length;
    for (; a; ) t = t * 33 ^ r[--a];
  } else throw new TypeError("value must be a string or TypedArray");
  return (t >>> 0).toString(36);
}
new TextEncoder();
function jt(e) {
  const t = atob(e), n = new Uint8Array(t.length);
  for (let r = 0; r < t.length; r++) n[r] = t.charCodeAt(r);
  return n;
}
const Ot = window.fetch;
window.fetch = (e, t) => ((e instanceof Request ? e.method : (t == null ? void 0 : t.method) || "GET") !== "GET" && Z.delete(xe(e)), Ot(e, t));
const Z = /* @__PURE__ */ new Map();
function Nt(e, t) {
  const n = xe(e, t), r = document.querySelector(n);
  if (r == null ? void 0 : r.textContent) {
    r.remove();
    let { body: a, ...c } = JSON.parse(r.textContent);
    const o = r.getAttribute("data-ttl");
    return o && Z.set(n, { body: a, init: c, ttl: 1e3 * Number(o) }), r.getAttribute("data-b64") !== null && (a = jt(a)), Promise.resolve(new Response(a, c));
  }
  return window.fetch(e, t);
}
function xt(e, t, n) {
  if (Z.size > 0) {
    const r = xe(e, n), a = Z.get(r);
    if (a) {
      if (performance.now() < a.ttl && ["default", "force-cache", "only-if-cached", void 0].includes(n == null ? void 0 : n.cache)) return new Response(a.body, a.init);
      Z.delete(r);
    }
  }
  return window.fetch(t, n);
}
function xe(e, t) {
  let r = `script[data-sveltekit-fetched][data-url=${JSON.stringify(e instanceof Request ? e.url : e)}]`;
  if ((t == null ? void 0 : t.headers) || (t == null ? void 0 : t.body)) {
    const a = [];
    t.headers && a.push([...new Headers(t.headers)].join(",")), t.body && (typeof t.body == "string" || ArrayBuffer.isView(t.body)) && a.push(t.body), r += `[data-hash="${Pt(...a)}"]`;
  }
  return r;
}
const Ct = /^(\[)?(\.\.\.)?(\w+)(?:=(\w+))?(\])?$/;
function $t(e) {
  const t = [];
  return { pattern: e === "/" ? /^\/$/ : new RegExp(`^${Bt(e).map((r) => {
    const a = /^\[\.\.\.(\w+)(?:=(\w+))?\]$/.exec(r);
    if (a) return t.push({ name: a[1], matcher: a[2], optional: false, rest: true, chained: true }), "(?:/([^]*))?";
    const c = /^\[\[(\w+)(?:=(\w+))?\]\]$/.exec(r);
    if (c) return t.push({ name: c[1], matcher: c[2], optional: true, rest: false, chained: true }), "(?:/([^/]+))?";
    if (!r) return;
    const o = r.split(/\[(.+?)\](?!\])/);
    return "/" + o.map((s, l) => {
      if (l % 2) {
        if (s.startsWith("x+")) return Se(String.fromCharCode(parseInt(s.slice(2), 16)));
        if (s.startsWith("u+")) return Se(String.fromCharCode(...s.slice(2).split("-").map((_) => parseInt(_, 16))));
        const u = Ct.exec(s), [, h, d, p, f] = u;
        return t.push({ name: p, matcher: f, optional: !!h, rest: !!d, chained: d ? l === 1 && o[0] === "" : false }), d ? "([^]*?)" : h ? "([^/]*)?" : "([^/]+?)";
      }
      return Se(s);
    }).join("");
  }).join("")}/?$`), params: t };
}
function Dt(e) {
  return e !== "" && !/^\([^)]+\)$/.test(e);
}
function Bt(e) {
  return e.slice(1).split("/").filter(Dt);
}
function qt(e, t, n) {
  const r = {}, a = e.slice(1), c = a.filter((i) => i !== void 0);
  let o = 0;
  for (let i = 0; i < t.length; i += 1) {
    const s = t[i];
    let l = a[i - o];
    if (s.chained && s.rest && o && (l = a.slice(i - o, i + 1).filter((u) => u).join("/"), o = 0), l === void 0) if (s.rest) l = "";
    else continue;
    if (!s.matcher || n[s.matcher](l)) {
      r[s.name] = l;
      const u = t[i + 1], h = a[i + 1];
      u && !u.rest && u.optional && h && s.chained && (o = 0), !u && !h && Object.keys(r).length === c.length && (o = 0);
      continue;
    }
    if (s.optional && s.chained) {
      o++;
      continue;
    }
    return;
  }
  if (!o) return r;
}
function Se(e) {
  return e.normalize().replace(/[[\]]/g, "\\$&").replace(/%/g, "%25").replace(/\//g, "%2[Ff]").replace(/\?/g, "%3[Ff]").replace(/#/g, "%23").replace(/[.*+?^${}()|\\]/g, "\\$&");
}
function Ft({ nodes: e, server_loads: t, dictionary: n, matchers: r }) {
  const a = new Set(t);
  return Object.entries(n).map(([i, [s, l, u]]) => {
    const { pattern: h, params: d } = $t(i), p = { id: i, exec: (f) => {
      const _ = h.exec(f);
      if (_) return qt(_, d, r);
    }, errors: [1, ...u || []].map((f) => e[f]), layouts: [0, ...l || []].map(o), leaf: c(s) };
    return p.errors.length = p.layouts.length = Math.max(p.errors.length, p.layouts.length), p;
  });
  function c(i) {
    const s = i < 0;
    return s && (i = ~i), [s, e[i]];
  }
  function o(i) {
    return i === void 0 ? i : [a.has(i), e[i]];
  }
}
function nt(e, t = JSON.parse) {
  try {
    return t(sessionStorage[e]);
  } catch {
  }
}
function Ge(e, t, n = JSON.stringify) {
  const r = n(t);
  try {
    sessionStorage[e] = r;
  } catch {
  }
}
const L = ((_a = globalThis.__sveltekit_1elji49) == null ? void 0 : _a.base) ?? "", Mt = ((_b = globalThis.__sveltekit_1elji49) == null ? void 0 : _b.assets) ?? L ?? "", Vt = "1798241141585", rt = "sveltekit:snapshot", at = "sveltekit:scroll", ot = "sveltekit:states", Ht = "sveltekit:pageurl", G = "sveltekit:history", te = "sveltekit:navigation", q = { tap: 1, hover: 2, viewport: 3, eager: 4, off: -1, false: -1 }, we = location.origin;
function st(e) {
  if (e instanceof URL) return e;
  let t = document.baseURI;
  if (!t) {
    const n = document.getElementsByTagName("base");
    t = n.length ? n[0].href : document.URL;
  }
  return new URL(e, t);
}
function M() {
  return { x: pageXOffset, y: pageYOffset };
}
function H(e, t) {
  return e.getAttribute(`data-sveltekit-${t}`);
}
const Ye = { ...q, "": q.hover };
function it(e) {
  let t = e.assignedSlot ?? e.parentNode;
  return (t == null ? void 0 : t.nodeType) === 11 && (t = t.host), t;
}
function ct(e, t) {
  for (; e && e !== t; ) {
    if (e.nodeName.toUpperCase() === "A" && e.hasAttribute("href")) return e;
    e = it(e);
  }
}
function Te(e, t, n) {
  let r;
  try {
    if (r = new URL(e instanceof SVGAElement ? e.href.baseVal : e.href, document.baseURI), n && r.hash.match(/^#[^/]/)) {
      const i = location.hash.split("#")[1] || "/";
      r.hash = `#${i}${r.hash}`;
    }
  } catch {
  }
  const a = e instanceof SVGAElement ? e.target.baseVal : e.target, c = !r || !!a || ye(r, t, n) || (e.getAttribute("rel") || "").split(/\s+/).includes("external"), o = (r == null ? void 0 : r.origin) === we && e.hasAttribute("download");
  return { url: r, external: c, target: a, download: o };
}
function ce(e) {
  let t = null, n = null, r = null, a = null, c = null, o = null, i = e;
  for (; i && i !== document.documentElement; ) r === null && (r = H(i, "preload-code")), a === null && (a = H(i, "preload-data")), t === null && (t = H(i, "keepfocus")), n === null && (n = H(i, "noscroll")), c === null && (c = H(i, "reload")), o === null && (o = H(i, "replacestate")), i = it(i);
  function s(l) {
    switch (l) {
      case "":
      case "true":
        return true;
      case "off":
      case "false":
        return false;
      default:
        return;
    }
  }
  return { preload_code: Ye[r ?? "off"], preload_data: Ye[a ?? "off"], keepfocus: s(t), noscroll: s(n), reload: s(c), replace_state: s(o) };
}
function Je(e) {
  const t = je(e);
  let n = true;
  function r() {
    n = true, t.update((o) => o);
  }
  function a(o) {
    n = false, t.set(o);
  }
  function c(o) {
    let i;
    return t.subscribe((s) => {
      (i === void 0 || n && s !== i) && o(i = s);
    });
  }
  return { notify: r, set: a, subscribe: c };
}
const lt = { v: C };
function Gt() {
  const { set: e, subscribe: t } = je(false);
  let n;
  async function r() {
    clearTimeout(n);
    try {
      const a = await fetch(`${Mt}/_app/version.json`, { headers: { pragma: "no-cache", "cache-control": "no-cache" } });
      if (!a.ok) return false;
      const o = (await a.json()).version !== Vt;
      return o && (e(true), lt.v(), clearTimeout(n)), o;
    } catch {
      return false;
    }
  }
  return { subscribe: t, check: r };
}
function ye(e, t, n) {
  return e.origin !== we || !e.pathname.startsWith(t) ? true : n ? e.pathname !== location.pathname : false;
}
function $n(e) {
}
function Yt(e) {
  return Uint8Array.fromBase64(e).buffer;
}
function Jt(e) {
  return Uint8Array.from(Buffer.from(e, "base64")).buffer;
}
function Kt(e) {
  const t = atob(e), n = t.length, r = new Uint8Array(n);
  for (let a = 0; a < n; a++) r[a] = t.charCodeAt(a);
  return r.buffer;
}
const Wt = typeof Uint8Array.fromBase64 == "function", zt = typeof process == "object" && ((_c = process.versions) == null ? void 0 : _c.node) !== void 0, Xt = Wt ? Yt : zt ? Jt : Kt, Zt = -1, Qt = -2, en = -3, tn = -4, nn = -5, rn = -6, an = -7;
function on(e, t) {
  if (typeof e == "number") return c(e, true);
  if (!Array.isArray(e) || e.length === 0) throw new Error("Invalid input");
  const n = e, r = Array(n.length);
  let a = null;
  function c(o, i = false) {
    if (o === Zt) return;
    if (o === en) return NaN;
    if (o === tn) return 1 / 0;
    if (o === nn) return -1 / 0;
    if (o === rn) return -0;
    if (i || typeof o != "number") throw new Error("Invalid input");
    if (o in r) return r[o];
    const s = n[o];
    if (!s || typeof s != "object") r[o] = s;
    else if (Array.isArray(s)) if (typeof s[0] == "string") {
      const l = s[0], u = t && Object.hasOwn(t, l) ? t[l] : void 0;
      if (u) {
        let h = s[1];
        if (typeof h != "number" && (h = n.push(s[1]) - 1), a ?? (a = /* @__PURE__ */ new Set()), a.has(h)) throw new Error("Invalid circular reference");
        return a.add(h), r[o] = u(c(h)), a.delete(h), r[o];
      }
      switch (l) {
        case "Date":
          r[o] = new Date(s[1]);
          break;
        case "Set":
          const h = /* @__PURE__ */ new Set();
          r[o] = h;
          for (let f = 1; f < s.length; f += 1) h.add(c(s[f]));
          break;
        case "Map":
          const d = /* @__PURE__ */ new Map();
          r[o] = d;
          for (let f = 1; f < s.length; f += 2) d.set(c(s[f]), c(s[f + 1]));
          break;
        case "RegExp":
          r[o] = new RegExp(s[1], s[2]);
          break;
        case "Object": {
          const f = s[1];
          if (typeof n[f] == "object" && n[f][0] !== "BigInt") throw new Error("Invalid input");
          r[o] = Object(c(f));
          break;
        }
        case "BigInt":
          r[o] = BigInt(s[1]);
          break;
        case "null":
          const p = /* @__PURE__ */ Object.create(null);
          r[o] = p;
          for (let f = 1; f < s.length; f += 2) {
            if (s[f] === "__proto__") throw new Error("Cannot parse an object with a `__proto__` property");
            p[s[f]] = c(s[f + 1]);
          }
          break;
        case "Int8Array":
        case "Uint8Array":
        case "Uint8ClampedArray":
        case "Int16Array":
        case "Uint16Array":
        case "Float16Array":
        case "Int32Array":
        case "Uint32Array":
        case "Float32Array":
        case "Float64Array":
        case "BigInt64Array":
        case "BigUint64Array":
        case "DataView": {
          if (n[s[1]][0] !== "ArrayBuffer") throw new Error("Invalid data");
          const f = globalThis[l], _ = c(s[1]);
          r[o] = s[2] !== void 0 ? new f(_, s[2], s[3]) : new f(_);
          break;
        }
        case "ArrayBuffer": {
          const f = s[1];
          if (typeof f != "string") throw new Error("Invalid ArrayBuffer encoding");
          const _ = Xt(f);
          r[o] = _;
          break;
        }
        case "Temporal.Duration":
        case "Temporal.Instant":
        case "Temporal.PlainDate":
        case "Temporal.PlainTime":
        case "Temporal.PlainDateTime":
        case "Temporal.PlainMonthDay":
        case "Temporal.PlainYearMonth":
        case "Temporal.ZonedDateTime": {
          const f = l.slice(9);
          r[o] = Temporal[f].from(s[1]);
          break;
        }
        case "URL": {
          const f = new URL(s[1]);
          r[o] = f;
          break;
        }
        case "URLSearchParams": {
          const f = new URLSearchParams(s[1]);
          r[o] = f;
          break;
        }
        default:
          throw new Error(`Unknown type ${l}`);
      }
    } else if (s[0] === an) {
      const l = s[1];
      if (!Number.isInteger(l) || l < 0) throw new Error("Invalid input");
      const u = new Array(l);
      r[o] = u;
      for (let h = 2; h < s.length; h += 2) {
        const d = s[h];
        if (!Number.isInteger(d) || d < 0 || d >= l) throw new Error("Invalid input");
        u[d] = c(s[h + 1]);
      }
    } else {
      const l = new Array(s.length);
      r[o] = l;
      for (let u = 0; u < s.length; u += 1) {
        const h = s[u];
        h !== Qt && (l[u] = c(h));
      }
    }
    else {
      const l = {};
      r[o] = l;
      for (const u of Object.keys(s)) {
        if (u === "__proto__") throw new Error("Cannot parse an object with a `__proto__` property");
        const h = s[u];
        l[u] = c(h);
      }
    }
    return r[o];
  }
  return c(0);
}
const ft = /* @__PURE__ */ new Set(["load", "prerender", "csr", "ssr", "trailingSlash", "config"]);
[...ft];
const sn = /* @__PURE__ */ new Set([...ft]);
[...sn];
function cn(e) {
  return e.filter((t) => t != null);
}
const ln = "x-sveltekit-invalidated", fn = "x-sveltekit-trailing-slash";
function oe(e, t) {
  return e + "/" + t;
}
function le(e) {
  return e instanceof me || e instanceof Ne ? e.status : 500;
}
function un(e) {
  return e instanceof Ne ? e.text : "Internal Error";
}
let R, ne, Re;
const dn = He.toString().includes("$$") || /function \w+\(\) \{\}/.test(He.toString()), Ke = "a:";
dn ? (R = { data: {}, form: null, error: null, params: {}, route: { id: null }, state: {}, status: -1, url: new URL(Ke) }, ne = { current: null }, Re = { current: false }) : (R = new (_d = class {
  constructor() {
    __privateAdd(this, _e2, P({}));
    __privateAdd(this, _t2, P(null));
    __privateAdd(this, _n2, P(null));
    __privateAdd(this, _r, P({}));
    __privateAdd(this, _a2, P({ id: null }));
    __privateAdd(this, _o, P({}));
    __privateAdd(this, _s, P(-1));
    __privateAdd(this, _i, P(new URL(Ke)));
  }
  get data() {
    return j(__privateGet(this, _e2));
  }
  set data(t) {
    O(__privateGet(this, _e2), t);
  }
  get form() {
    return j(__privateGet(this, _t2));
  }
  set form(t) {
    O(__privateGet(this, _t2), t);
  }
  get error() {
    return j(__privateGet(this, _n2));
  }
  set error(t) {
    O(__privateGet(this, _n2), t);
  }
  get params() {
    return j(__privateGet(this, _r));
  }
  set params(t) {
    O(__privateGet(this, _r), t);
  }
  get route() {
    return j(__privateGet(this, _a2));
  }
  set route(t) {
    O(__privateGet(this, _a2), t);
  }
  get state() {
    return j(__privateGet(this, _o));
  }
  set state(t) {
    O(__privateGet(this, _o), t);
  }
  get status() {
    return j(__privateGet(this, _s));
  }
  set status(t) {
    O(__privateGet(this, _s), t);
  }
  get url() {
    return j(__privateGet(this, _i));
  }
  set url(t) {
    O(__privateGet(this, _i), t);
  }
}, _e2 = new WeakMap(), _t2 = new WeakMap(), _n2 = new WeakMap(), _r = new WeakMap(), _a2 = new WeakMap(), _o = new WeakMap(), _s = new WeakMap(), _i = new WeakMap(), _d)(), ne = new (_e4 = class {
  constructor() {
    __privateAdd(this, _e3, P(null));
  }
  get current() {
    return j(__privateGet(this, _e3));
  }
  set current(t) {
    O(__privateGet(this, _e3), t);
  }
}, _e3 = new WeakMap(), _e4)(), Re = new (_f = class {
  constructor() {
    __privateAdd(this, _e5, P(false));
  }
  get current() {
    return j(__privateGet(this, _e5));
  }
  set current(t) {
    O(__privateGet(this, _e5), t);
  }
}, _e5 = new WeakMap(), _f)(), lt.v = () => Re.current = true);
function hn(e) {
  Object.assign(R, e);
}
const pn = "/__data.json", _n = ".html__data.json";
function gn(e) {
  return e.endsWith(".html") ? e.replace(/\.html$/, _n) : e.replace(/\/$/, "") + pn;
}
const We = { spanContext() {
  return mn;
}, setAttribute() {
  return this;
}, setAttributes() {
  return this;
}, addEvent() {
  return this;
}, setStatus() {
  return this;
}, updateName() {
  return this;
}, end() {
  return this;
}, isRecording() {
  return false;
}, recordException() {
  return this;
}, addLink() {
  return this;
}, addLinks() {
  return this;
} }, mn = { traceId: "", spanId: "", traceFlags: 0 };
async function* wn(e) {
  let t = false, n = "";
  const r = new TextDecoder();
  for (; ; ) {
    let a = n.indexOf(`
`);
    for (; a !== -1; ) {
      const o = n.slice(0, a).trim();
      n = n.slice(a + 1), o && (yield JSON.parse(o)), a = n.indexOf(`
`);
    }
    if (t) {
      const o = n.trim();
      o && (yield JSON.parse(o));
      return;
    }
    const c = await e.read();
    t = c.done, c.value && (n += r.decode(c.value, { stream: true })), t && (n += r.decode());
  }
}
const yn = /* @__PURE__ */ new Set(["icon", "shortcut icon", "apple-touch-icon"]);
let z = null;
const D = nt(at) ?? {}, re = nt(rt) ?? {}, $ = { url: Je({}), page: Je({}), navigating: je(null), updated: Gt() };
function Ce(e) {
  D[e] = M();
}
function vn(e, t) {
  let n = e + 1;
  for (; D[n]; ) delete D[n], n += 1;
  for (n = t + 1; re[n]; ) delete re[n], n += 1;
}
function K(e, t = false) {
  return t ? location.replace(e.href) : location.href = e.href, new Promise(C);
}
async function ut() {
  if ("serviceWorker" in navigator) {
    const e = await navigator.serviceWorker.getRegistration(L || "/");
    e && await e.update();
  }
}
let $e, Ue, fe, x, Le, b;
const ue = [], de = [];
let T = null;
function he() {
  var _a3;
  (_a3 = T == null ? void 0 : T.fork) == null ? void 0 : _a3.then((e) => e == null ? void 0 : e.discard()), T = null;
}
const se = /* @__PURE__ */ new Map(), dt = /* @__PURE__ */ new Set(), bn = /* @__PURE__ */ new Set(), Q = /* @__PURE__ */ new Set();
let w = { branch: [], error: null, url: null }, De = false, pe = false, ze = true, ae = false, X = false, ht = false, Be = false, pt, S, U, F;
const ee = /* @__PURE__ */ new Set(), Xe = /* @__PURE__ */ new Map(), Ze = /* @__PURE__ */ new Map();
async function Fn(e, t, n) {
  var _a3, _b2, _c2, _d2;
  globalThis.__sveltekit_1elji49 && (globalThis.__sveltekit_1elji49.query, globalThis.__sveltekit_1elji49.prerender), document.URL !== location.href && (location.href = location.href), b = e, await ((_b2 = (_a3 = e.hooks).init) == null ? void 0 : _b2.call(_a3)), $e = Ft(e), x = document.documentElement, Le = t, Ue = e.nodes[0], fe = e.nodes[1], Ue(), fe(), S = (_c2 = history.state) == null ? void 0 : _c2[G], U = (_d2 = history.state) == null ? void 0 : _d2[te], S || (S = U = Date.now(), history.replaceState({ ...history.state, [G]: S, [te]: U }, ""));
  const r = D[S];
  function a() {
    r && (history.scrollRestoration = "manual", scrollTo(r.x, r.y));
  }
  n ? (a(), await jn(Le, n)) : (await Y({ type: "enter", url: st(b.hash ? Nn(new URL(location.href)) : location.href), replace_state: true }), a()), Pn();
}
function kn() {
  ue.length = 0, Be = false;
}
function _t(e) {
  de.some((t) => t == null ? void 0 : t.snapshot) && (re[e] = de.map((t) => {
    var _a3;
    return (_a3 = t == null ? void 0 : t.snapshot) == null ? void 0 : _a3.capture();
  }));
}
function gt(e) {
  var _a3;
  (_a3 = re[e]) == null ? void 0 : _a3.forEach((t, n) => {
    var _a4, _b2;
    (_b2 = (_a4 = de[n]) == null ? void 0 : _a4.snapshot) == null ? void 0 : _b2.restore(t);
  });
}
function Qe() {
  Ce(S), Ge(at, D), _t(U), Ge(rt, re);
}
async function En(e, t, n, r) {
  let a, c;
  t.invalidateAll && he(), await Y({ type: "goto", url: st(e), keepfocus: t.keepFocus, noscroll: t.noScroll, replace_state: t.replaceState, state: t.state, redirect_count: n, nav_token: r, accept: () => {
    if (t.invalidateAll) {
      Be = true, a = /* @__PURE__ */ new Set();
      for (const [o, i] of Xe) for (const s of i.keys()) a.add(oe(o, s));
      c = /* @__PURE__ */ new Set();
      for (const [o, i] of Ze) for (const s of i.keys()) c.add(oe(o, s));
    }
    t.invalidate && t.invalidate.forEach(Ln);
  } }), t.invalidateAll && ie().then(ie).then(() => {
    for (const [o, i] of Xe) for (const [s, { resource: l }] of i) (a == null ? void 0 : a.has(oe(o, s))) && l.refresh();
    for (const [o, i] of Ze) for (const [s, { resource: l }] of i) (c == null ? void 0 : c.has(oe(o, s))) && l.reconnect();
  });
}
async function An(e) {
  if (e.id !== (T == null ? void 0 : T.id)) {
    he();
    const t = {};
    ee.add(t), T = { id: e.id, token: t, promise: yt({ ...e, preload: t }).then((n) => (ee.delete(t), n.type === "loaded" && n.state.error && he(), n)), fork: null };
  }
  return T.promise;
}
async function Ie(e) {
  var _a3;
  const t = (_a3 = await be(e, false)) == null ? void 0 : _a3.route;
  t && await Promise.all([...t.layouts, t.leaf].filter(Boolean).map((n) => n[1]()));
}
async function mt(e, t, n) {
  var _a3;
  const r = { params: w.params, route: { id: ((_a3 = w.route) == null ? void 0 : _a3.id) ?? null }, url: new URL(location.href) };
  w = { ...e.state, nav: r };
  const a = document.querySelector("style[data-sveltekit]");
  if (a && a.remove(), Object.assign(R, e.props.page), pt = new b.root({ target: t, props: { ...e.props, stores: $, components: de }, hydrate: n, sync: false, transformError: void 0 }), await Promise.resolve(), gt(U), n) {
    const c = { from: null, to: { ...r, scroll: D[S] ?? M() }, willUnload: false, type: "enter", complete: Promise.resolve() };
    Q.forEach((o) => o(c));
  }
  pe = true;
}
async function _e({ url: e, params: t, branch: n, errors: r, status: a, error: c, route: o, form: i }) {
  let s = "never";
  if (L && (e.pathname === L || e.pathname === L + "/")) s = "always";
  else for (const f of n) (f == null ? void 0 : f.slash) !== void 0 && (s = f.slash);
  e.pathname = It(e.pathname, s), e.search = e.search;
  const l = { type: "loaded", state: { url: e, params: t, branch: n, error: c, route: o }, props: { constructors: cn(n).map((f) => f.node.component), page: Ve(R) } };
  i !== void 0 && (l.props.form = i);
  let u = {}, h = !R, d = 0;
  for (let f = 0; f < Math.max(n.length, w.branch.length); f += 1) {
    const _ = n[f], k = w.branch[f];
    (_ == null ? void 0 : _.data) !== (k == null ? void 0 : k.data) && (h = true), _ && (u = { ...u, ..._.data }, h && (l.props[`data_${d}`] = u), d += 1);
  }
  return (!w.url || e.href !== w.url.href || w.error !== c || i !== void 0 && i !== R.form || h) && (l.props.page = { error: c, params: t, route: { id: (o == null ? void 0 : o.id) ?? null }, state: {}, status: a, url: new URL(e), form: i ?? null, data: h ? u : R.data }), l;
}
async function qe({ loader: e, parent: t, url: n, params: r, route: a, server_data_node: c }) {
  var _a3, _b2, _c2;
  let o = null, i = true;
  const s = { dependencies: /* @__PURE__ */ new Set(), params: /* @__PURE__ */ new Set(), parent: false, route: false, url: false, search_params: /* @__PURE__ */ new Set() }, l = await e();
  if ((_a3 = l.universal) == null ? void 0 : _a3.load) {
    let u = function(...d) {
      for (const p of d) {
        const { href: f } = new URL(p, n);
        s.dependencies.add(f);
      }
    };
    const h = { tracing: { enabled: false, root: We, current: We }, route: new Proxy(a, { get: (d, p) => (i && (s.route = true), d[p]) }), params: new Proxy(r, { get: (d, p) => (i && s.params.add(p), d[p]) }), data: (c == null ? void 0 : c.data) ?? null, url: Lt(n, () => {
      i && (s.url = true);
    }, (d) => {
      i && s.search_params.add(d);
    }, b.hash), async fetch(d, p) {
      d instanceof Request && (p = { body: d.method === "GET" || d.method === "HEAD" ? void 0 : await d.blob(), cache: d.cache, credentials: d.credentials, headers: [...d.headers].length > 0 ? d == null ? void 0 : d.headers : void 0, integrity: d.integrity, keepalive: d.keepalive, method: d.method, mode: d.mode, redirect: d.redirect, referrer: d.referrer, referrerPolicy: d.referrerPolicy, signal: d.signal, ...p });
      const { resolved: f, promise: _ } = wt(d, p, n);
      return i && u(f.href), _;
    }, setHeaders: C, depends: u, parent() {
      return i && (s.parent = true), t();
    }, untrack(d) {
      i = false;
      try {
        return d();
      } finally {
        i = true;
      }
    } };
    o = await l.universal.load.call(null, h) ?? null;
  }
  return { node: l, loader: e, server: c, universal: ((_b2 = l.universal) == null ? void 0 : _b2.load) ? { type: "data", data: o, uses: s } : null, data: o ?? (c == null ? void 0 : c.data) ?? null, slash: ((_c2 = l.universal) == null ? void 0 : _c2.trailingSlash) ?? (c == null ? void 0 : c.slash) };
}
function wt(e, t, n) {
  let r = e instanceof Request ? e.url : e;
  const a = new URL(r, n);
  a.origin === n.origin && (r = a.href.slice(n.origin.length));
  const c = pe ? xt(r, a.href, t) : Nt(r, t);
  return { resolved: a, promise: c };
}
function et(e, t, n, r, a, c) {
  if (Be) return true;
  if (!a) return false;
  if (a.parent && e || a.route && t || a.url && n) return true;
  for (const o of a.search_params) if (r.has(o)) return true;
  for (const o of a.params) if (c[o] !== w.params[o]) return true;
  for (const o of a.dependencies) if (ue.some((i) => i(new URL(o)))) return true;
  return false;
}
function Fe(e, t) {
  return (e == null ? void 0 : e.type) === "data" ? e : (e == null ? void 0 : e.type) === "skip" ? t ?? null : null;
}
function Sn(e, t) {
  if (!e) return new Set(t.searchParams.keys());
  const n = /* @__PURE__ */ new Set([...e.searchParams.keys(), ...t.searchParams.keys()]);
  for (const r of n) {
    const a = e.searchParams.getAll(r), c = t.searchParams.getAll(r);
    a.every((o) => c.includes(o)) && c.every((o) => a.includes(o)) && n.delete(r);
  }
  return n;
}
function tt({ error: e, url: t, route: n, params: r }) {
  return { type: "loaded", state: { error: e, url: t, route: n, params: r, branch: [] }, props: { page: Ve(R), constructors: [] } };
}
async function yt({ id: e, invalidating: t, url: n, params: r, route: a, preload: c }) {
  if ((T == null ? void 0 : T.id) === e) return ee.delete(T.token), T.promise;
  const { errors: o, layouts: i, leaf: s } = a, l = [...i, s];
  o.forEach((m) => m == null ? void 0 : m().catch(C)), l.forEach((m) => m == null ? void 0 : m[1]().catch(C));
  let u = null;
  const h = w.url ? e !== ge(w.url) : false, d = w.route ? a.id !== w.route.id : false, p = Sn(w.url, n);
  let f = false;
  {
    const m = l.map((y, E) => {
      var _a3;
      const A = w.branch[E], v = !!(y == null ? void 0 : y[0]) && ((A == null ? void 0 : A.loader) !== y[1] || et(f, d, h, p, (_a3 = A.server) == null ? void 0 : _a3.uses, r));
      return v && (f = true), v;
    });
    if (m.some(Boolean)) {
      try {
        u = await kt(n, m);
      } catch (y) {
        const E = await J(y, { url: n, params: r, route: { id: e } });
        return ee.has(c) ? tt({ error: E, url: n, params: r, route: a }) : ve({ status: le(y), error: E, url: n, route: a });
      }
      if (u.type === "redirect") return u;
    }
  }
  const _ = u == null ? void 0 : u.nodes;
  let k = false;
  const g = l.map(async (m, y) => {
    var _a3;
    if (!m) return;
    const E = w.branch[y], A = _ == null ? void 0 : _[y];
    if ((!A || A.type === "skip") && m[1] === (E == null ? void 0 : E.loader) && !et(k, d, h, p, (_a3 = E.universal) == null ? void 0 : _a3.uses, r)) return E;
    if (k = true, (A == null ? void 0 : A.type) === "error") throw A;
    return qe({ loader: m[1], url: n, params: r, route: a, parent: async () => {
      var _a4;
      const N = {};
      for (let B = 0; B < y; B += 1) Object.assign(N, (_a4 = await g[B]) == null ? void 0 : _a4.data);
      return N;
    }, server_data_node: Fe(A === void 0 && m[0] ? { type: "skip" } : A ?? null, m[0] ? E == null ? void 0 : E.server : void 0) });
  });
  for (const m of g) m.catch(C);
  const I = [];
  for (let m = 0; m < l.length; m += 1) if (l[m]) try {
    I.push(await g[m]);
  } catch (y) {
    if (y instanceof Oe) return { type: "redirect", location: y.location };
    if (ee.has(c)) return tt({ error: await J(y, { params: r, url: n, route: { id: a.id } }), url: n, params: r, route: a });
    let E = le(y), A;
    if (_ == null ? void 0 : _.includes(y)) E = y.status ?? E, A = y.error;
    else if (y instanceof me) A = y.body;
    else {
      if (await $.updated.check()) return await ut(), await K(n);
      A = await J(y, { params: r, url: n, route: { id: a.id } });
    }
    const v = await Rn(m, I, o);
    return v ? _e({ url: n, params: r, branch: I.slice(0, v.idx).concat(v.node), errors: o, status: E, error: A, route: a }) : await bt(n, { id: a.id }, A, E);
  }
  else I.push(void 0);
  return _e({ url: n, params: r, branch: I, errors: o, status: 200, error: null, route: a, form: t ? void 0 : null });
}
async function Rn(e, t, n) {
  for (; e--; ) if (n[e]) {
    let r = e;
    for (; !t[r]; ) r -= 1;
    try {
      return { idx: r + 1, node: { node: await n[e](), loader: n[e], data: {}, server: null, universal: null } };
    } catch {
      continue;
    }
  }
}
async function ve({ status: e, error: t, url: n, route: r }) {
  const a = {};
  let c = null;
  if (b.server_loads[0] === 0) try {
    const i = await kt(n, [true]);
    if (i.type !== "data" || i.nodes[0] && i.nodes[0].type !== "data") throw 0;
    c = i.nodes[0] ?? null;
  } catch {
    (n.origin !== we || n.pathname !== location.pathname || De) && await K(n);
  }
  try {
    const o = await qe({ loader: Ue, url: n, params: a, route: r, parent: () => Promise.resolve({}), server_data_node: Fe(c) }), i = { node: await fe(), loader: fe, universal: null, server: null, data: null };
    return _e({ url: n, params: a, branch: [o, i], status: e, error: t, errors: [], route: null });
  } catch (o) {
    if (o instanceof Oe) return En(new URL(o.location, location.href), {}, 0);
    throw o;
  }
}
async function In(e) {
  const t = e.href;
  if (se.has(t)) return se.get(t);
  let n;
  try {
    const r = (async () => {
      let a = await b.hooks.reroute({ url: new URL(e), fetch: async (c, o) => wt(c, o, e).promise }) ?? e;
      if (typeof a == "string") {
        const c = new URL(e);
        b.hash ? c.hash = a : c.pathname = a, a = c;
      }
      return a;
    })();
    se.set(t, r), n = await r;
  } catch {
    se.delete(t);
    return;
  }
  return n;
}
async function be(e, t) {
  if (e && !ye(e, L, b.hash)) {
    const n = await In(e);
    if (!n) return;
    const r = Tn(n);
    for (const a of $e) {
      const c = a.exec(r);
      if (c) return { id: ge(e), invalidating: t, route: a, params: Ut(c), url: e };
    }
  }
}
function Tn(e) {
  return Tt(b.hash ? e.hash.replace(/^#/, "").replace(/[?#].+/, "") : e.pathname.slice(L.length)) || "/";
}
function ge(e) {
  return (b.hash ? e.hash.replace(/^#/, "") : e.pathname) + e.search;
}
function vt({ url: e, type: t, intent: n, delta: r, event: a, scroll: c }) {
  let o = false;
  const i = Me(w, n, e, t, c ?? null);
  r !== void 0 && (i.navigation.delta = r), a !== void 0 && (i.navigation.event = a);
  const s = { ...i.navigation, cancel: () => {
    o = true, i.reject(new Error("navigation cancelled"));
  } };
  return ae || dt.forEach((l) => l(s)), o ? null : i;
}
async function Y({ type: e, url: t, popped: n, keepfocus: r, noscroll: a, replace_state: c, state: o = {}, redirect_count: i = 0, nav_token: s = {}, accept: l = C, block: u = C, event: h }) {
  var _a3;
  const d = F;
  F = s;
  const p = await be(t, false), f = e === "enter" ? Me(w, p, t, e) : vt({ url: t, type: e, delta: n == null ? void 0 : n.delta, intent: p, scroll: n == null ? void 0 : n.scroll, event: h });
  if (!f) {
    u(), F === s && (F = d);
    return;
  }
  const _ = S, k = U;
  l(), ae = true, pe && f.navigation.type !== "enter" && $.navigating.set(ne.current = f.navigation);
  let g = p && await yt(p);
  if (!g) {
    if (ye(t, L, b.hash)) return await K(t, c);
    g = await bt(t, { id: null }, await J(new Ne(404, "Not Found", `Not found: ${t.pathname}`), { url: t, params: {}, route: { id: null } }), 404, c);
  }
  if (t = (p == null ? void 0 : p.url) || t, F !== s) return f.reject(new Error("navigation aborted")), false;
  if (g.type === "redirect") {
    if (i < 20) {
      await Y({ type: e, url: new URL(g.location, t), popped: n, keepfocus: r, noscroll: a, replace_state: c, state: o, redirect_count: i + 1, nav_token: s }), f.fulfil(void 0);
      return;
    }
    g = await ve({ status: 500, error: await J(new Error("Redirect loop"), { url: t, params: {}, route: { id: null } }), url: t, route: { id: null } });
  } else g.props.page.status >= 400 && await $.updated.check() && (await ut(), await K(t, c));
  if (kn(), Ce(_), _t(k), g.props.page.url.pathname !== t.pathname && (t.pathname = g.props.page.url.pathname), o = n ? n.state : o, !n) {
    const v = c ? 0 : 1, N = { [G]: S += v, [te]: U += v, [ot]: o };
    (c ? history.replaceState : history.pushState).call(history, N, "", t), c || vn(S, U);
  }
  const I = p && (T == null ? void 0 : T.id) === p.id ? T.fork : null;
  (T == null ? void 0 : T.fork) && !I && he(), T = null, g.props.page.state = o;
  let m;
  if (pe) {
    const v = (await Promise.all(Array.from(bn, (W) => W(f.navigation)))).filter((W) => typeof W == "function");
    if (v.length > 0) {
      let W = function() {
        v.forEach((ke) => {
          Q.delete(ke);
        });
      };
      v.push(W), v.forEach((ke) => {
        Q.add(ke);
      });
    }
    const N = f.navigation.to;
    w = { ...g.state, nav: { params: N.params, route: N.route, url: N.url } }, g.props.page && (g.props.page.url = t);
    const B = I && await I;
    B ? m = B.commit() : (z = null, pt.$set(g.props), z && Object.assign(g.props.page, z), hn(g.props.page), m = (_a3 = Rt) == null ? void 0 : _a3()), ht = true;
  } else await mt(g, Le, false);
  const { activeElement: y } = document;
  await m, await ie(), await ie();
  let E = null;
  if (ze) {
    const v = n ? n.scroll : a ? M() : null;
    v ? scrollTo(v.x, v.y) : (E = t.hash && document.getElementById(At(t))) ? E.scrollIntoView() : scrollTo(0, 0);
  }
  const A = document.activeElement !== y && document.activeElement !== document.body;
  !r && !A && On(t, !E), ze = true, g.props.page && (z && Object.assign(g.props.page, z), Object.assign(R, g.props.page)), ae = false, e === "popstate" && gt(U), f.fulfil(void 0), f.navigation.to && (f.navigation.to.scroll = M()), Q.forEach((v) => v(f.navigation)), $.navigating.set(ne.current = null);
}
async function bt(e, t, n, r, a) {
  return e.origin === we && e.pathname === location.pathname && !De ? await ve({ status: r, error: n, url: e, route: t }) : await K(e, a);
}
function Un() {
  let e, t = { element: void 0, href: void 0 }, n;
  x.addEventListener("mousemove", (i) => {
    const s = i.target;
    clearTimeout(e), e = setTimeout(() => {
      c(s, q.hover);
    }, 20);
  });
  function r(i) {
    i.defaultPrevented || c(i.composedPath()[0], q.tap);
  }
  x.addEventListener("mousedown", r), x.addEventListener("touchstart", r, { passive: true });
  const a = new IntersectionObserver((i) => {
    for (const s of i) s.isIntersecting && (Ie(new URL(s.target.href)), a.unobserve(s.target));
  }, { threshold: 0 });
  async function c(i, s) {
    const l = ct(i, x), u = l === t.element && (l == null ? void 0 : l.href) === t.href && s >= n;
    if (!l || u) return;
    const { url: h, external: d, download: p } = Te(l, L, b.hash);
    if (d || p) return;
    const f = ce(l), _ = h && ge(w.url) === ge(h);
    if (!(f.reload || _)) if (s <= f.preload_data) {
      t = { element: l, href: l.href }, n = q.tap;
      const k = await be(h, false);
      if (!k) return;
      An(k);
    } else s <= f.preload_code && (t = { element: l, href: l.href }, n = s, Ie(h));
  }
  function o() {
    a.disconnect();
    for (const i of x.querySelectorAll("a")) {
      const { url: s, external: l, download: u } = Te(i, L, b.hash);
      if (l || u) continue;
      const h = ce(i);
      h.reload || (h.preload_code === q.viewport && a.observe(i), h.preload_code === q.eager && Ie(s));
    }
  }
  Q.add(o), o();
}
function J(e, t) {
  if (e instanceof me) return e.body;
  const n = le(e), r = un(e);
  return b.hooks.handleError({ error: e, event: t, status: n, message: r }) ?? { message: r };
}
function Ln(e) {
  if (typeof e == "function") ue.push(e);
  else {
    const { href: t } = new URL(e, location.href);
    ue.push((n) => n.href === t);
  }
}
function Pn() {
  var _a3;
  history.scrollRestoration = "manual", addEventListener("beforeunload", (t) => {
    let n = false;
    if (Qe(), !ae) {
      const r = Me(w, void 0, null, "leave"), a = { ...r.navigation, cancel: () => {
        n = true, r.reject(new Error("navigation cancelled"));
      } };
      dt.forEach((c) => c(a));
    }
    n ? (t.preventDefault(), t.returnValue = "") : history.scrollRestoration = "auto";
  }), addEventListener("visibilitychange", () => {
    document.visibilityState === "hidden" && Qe();
  }), ((_a3 = navigator.connection) == null ? void 0 : _a3.saveData) || Un(), x.addEventListener("click", async (t) => {
    if (t.button || t.which !== 1 || t.metaKey || t.ctrlKey || t.shiftKey || t.altKey || t.defaultPrevented) return;
    const n = ct(t.composedPath()[0], x);
    if (!n) return;
    const { url: r, external: a, target: c, download: o } = Te(n, L, b.hash);
    if (!r) return;
    if (c === "_parent" || c === "_top") {
      if (window.parent !== window) return;
    } else if (c && c !== "_self") return;
    const i = ce(n);
    if (!(n instanceof SVGAElement) && r.protocol !== location.protocol && !(r.protocol === "https:" || r.protocol === "http:") || o) return;
    const [l, u] = (b.hash ? r.hash.replace(/^#/, "") : r.href).split("#"), h = l === Ae(location);
    if (a || i.reload && (!h || !u)) {
      vt({ url: r, type: "link", event: t }) ? ae = true : t.preventDefault();
      return;
    }
    if (u !== void 0 && h) {
      const [, d] = w.url.href.split("#");
      if (d === u) {
        if (t.preventDefault(), u === "" || u === "top" && n.ownerDocument.getElementById("top") === null) scrollTo({ top: 0 });
        else {
          const p = n.ownerDocument.getElementById(decodeURIComponent(u));
          p && (p.scrollIntoView(), p.focus());
        }
        return;
      }
      if (X = true, Ce(S), e(r), !i.replace_state) return;
      X = false;
    }
    t.preventDefault(), await new Promise((d) => {
      requestAnimationFrame(() => {
        setTimeout(d, 0);
      }), setTimeout(d, 100);
    }), await Y({ type: "link", url: r, keepfocus: i.keepfocus, noscroll: i.noscroll, replace_state: i.replace_state ?? r.href === location.href, event: t });
  }), x.addEventListener("submit", (t) => {
    if (t.defaultPrevented) return;
    const n = HTMLFormElement.prototype.cloneNode.call(t.target), r = t.submitter;
    if (((r == null ? void 0 : r.formTarget) || n.target) === "_blank" || ((r == null ? void 0 : r.formMethod) || n.method) !== "get") return;
    const o = new URL((r == null ? void 0 : r.hasAttribute("formaction")) && (r == null ? void 0 : r.formAction) || n.action);
    if (ye(o, L, false)) return;
    const i = t.target, s = ce(i);
    if (s.reload) return;
    t.preventDefault(), t.stopPropagation();
    const l = new FormData(i, r);
    o.search = new URLSearchParams(l).toString(), Y({ type: "form", url: o, keepfocus: s.keepfocus, noscroll: s.noscroll, replace_state: s.replace_state ?? o.href === location.href, event: t });
  }), addEventListener("popstate", async (t) => {
    var _a4;
    if (!Pe) {
      if ((_a4 = t.state) == null ? void 0 : _a4[G]) {
        const n = t.state[G];
        if (F = {}, n === S) return;
        const r = D[n], a = t.state[ot] ?? {}, c = new URL(t.state[Ht] ?? location.href), o = t.state[te], i = w.url ? Ae(location) === Ae(w.url) : false;
        if (o === U && (ht || i)) {
          a !== R.state && (R.state = a), e(c), D[S] = M(), r && scrollTo(r.x, r.y), S = n;
          return;
        }
        const l = n - S;
        await Y({ type: "popstate", url: c, popped: { state: a, scroll: r, delta: l }, accept: () => {
          S = n, U = o;
        }, block: () => {
          history.go(-l);
        }, nav_token: F, event: t });
      } else if (!X) {
        const n = new URL(location.href);
        e(n), b.hash && location.reload();
      }
    }
  }), addEventListener("hashchange", () => {
    X && (X = false, history.replaceState({ ...history.state, [G]: ++S, [te]: U }, "", location.href));
  });
  for (const t of document.querySelectorAll("link")) yn.has(t.rel) && (t.href = t.href);
  addEventListener("pageshow", (t) => {
    t.persisted && $.navigating.set(ne.current = null);
  });
  function e(t) {
    w.url = R.url = t, $.page.set(Ve(R)), $.page.notify();
  }
}
async function jn(e, { status: t = 200, error: n, node_ids: r, params: a, route: c, server_route: o, data: i, form: s }) {
  De = true;
  const l = new URL(location.href);
  let u;
  ({ params: a = {}, route: c = { id: null } } = await be(l, false) || {}), u = $e.find(({ id: p }) => p === c.id);
  let h, d = true;
  try {
    const p = r.map(async (_, k) => {
      const g = i[k];
      return (g == null ? void 0 : g.uses) && (g.uses = Et(g.uses)), qe({ loader: b.nodes[_], url: l, params: a, route: c, parent: async () => {
        const I = {};
        for (let m = 0; m < k; m += 1) Object.assign(I, (await p[m]).data);
        return I;
      }, server_data_node: Fe(g) });
    }), f = await Promise.all(p);
    if (u) {
      const _ = u.layouts;
      for (let k = 0; k < _.length; k++) _[k] || f.splice(k, 0, void 0);
    }
    h = await _e({ url: l, params: a, branch: f, status: t, error: n, errors: u == null ? void 0 : u.errors, form: s, route: u ?? null });
  } catch (p) {
    if (p instanceof Oe) {
      await K(new URL(p.location, location.href));
      return;
    }
    h = await ve({ status: le(p), error: await J(p, { url: l, params: a, route: c }), url: l, route: c }), e.textContent = "", d = false;
  } finally {
  }
  h.props.page && (h.props.page.state = {}), await mt(h, e, d);
}
async function kt(e, t) {
  var _a3;
  const n = new URL(e);
  n.pathname = gn(e.pathname), e.pathname.endsWith("/") && n.searchParams.append(fn, "1"), n.searchParams.append(ln, t.map((c) => c ? "1" : "0").join(""));
  const r = window.fetch, a = await r(n.href, {});
  if (!a.ok) {
    let c;
    throw ((_a3 = a.headers.get("content-type")) == null ? void 0 : _a3.includes("application/json")) ? c = await a.json() : a.status === 404 ? c = "Not Found" : a.status === 500 && (c = "Internal Error"), new me(a.status, c);
  }
  return new Promise(async (c) => {
    var _a4;
    const o = /* @__PURE__ */ new Map(), i = a.body.getReader();
    function s(l) {
      return on(l, { ...b.decoders, Promise: (u) => new Promise((h, d) => {
        o.set(u, { fulfil: h, reject: d });
      }) });
    }
    for await (const l of wn(i)) {
      if (l.type === "redirect") return c(l);
      if (l.type === "data") (_a4 = l.nodes) == null ? void 0 : _a4.forEach((u) => {
        (u == null ? void 0 : u.type) === "data" && (u.uses = Et(u.uses), u.data = s(u.data));
      }), c(l);
      else if (l.type === "chunk") {
        const { id: u, data: h, error: d } = l, p = o.get(u);
        o.delete(u), d ? p.reject(s(d)) : p.fulfil(s(h));
      }
    }
  });
}
function Et(e) {
  return { dependencies: new Set((e == null ? void 0 : e.dependencies) ?? []), params: new Set((e == null ? void 0 : e.params) ?? []), parent: !!(e == null ? void 0 : e.parent), route: !!(e == null ? void 0 : e.route), url: !!(e == null ? void 0 : e.url), search_params: new Set((e == null ? void 0 : e.search_params) ?? []) };
}
let Pe = false;
function On(e, t = true) {
  const n = document.querySelector("[autofocus]");
  if (n) n.focus();
  else {
    const r = At(e);
    if (r && document.getElementById(r)) {
      const { x: c, y: o } = M();
      setTimeout(() => {
        const i = history.state;
        Pe = true, location.replace(new URL(`#${r}`, location.href)), history.replaceState(i, "", e), t && scrollTo(c, o), Pe = false;
      });
    } else {
      const c = document.body, o = c.getAttribute("tabindex");
      c.tabIndex = -1, c.focus({ preventScroll: true, focusVisible: false }), o !== null ? c.setAttribute("tabindex", o) : c.removeAttribute("tabindex");
    }
    const a = getSelection();
    if (a && a.type !== "None") {
      const c = [];
      for (let o = 0; o < a.rangeCount; o += 1) c.push(a.getRangeAt(o));
      setTimeout(() => {
        if (a.rangeCount === c.length) {
          for (let o = 0; o < a.rangeCount; o += 1) {
            const i = c[o], s = a.getRangeAt(o);
            if (i.commonAncestorContainer !== s.commonAncestorContainer || i.startContainer !== s.startContainer || i.endContainer !== s.endContainer || i.startOffset !== s.startOffset || i.endOffset !== s.endOffset) return;
          }
          a.removeAllRanges();
        }
      });
    }
  }
}
function Me(e, t, n, r, a = null) {
  var _a3, _b2;
  let c, o;
  const i = new Promise((l, u) => {
    c = l, o = u;
  });
  return i.catch(C), { navigation: { from: { params: e.params, route: { id: ((_a3 = e.route) == null ? void 0 : _a3.id) ?? null }, url: e.url, scroll: M() }, to: n && { params: (t == null ? void 0 : t.params) ?? null, route: { id: ((_b2 = t == null ? void 0 : t.route) == null ? void 0 : _b2.id) ?? null }, url: n, scroll: a }, willUnload: !t, type: r, complete: i }, fulfil: c, reject: o };
}
function Ve(e) {
  return { data: e.data, error: e.error, form: e.form, params: e.params, route: e.route, state: e.state, status: e.status, url: e.url };
}
function Nn(e) {
  const t = new URL(e);
  return t.hash = decodeURIComponent(e.hash), t;
}
function At(e) {
  let t;
  if (b.hash) {
    const [, , n] = e.hash.split("#", 3);
    t = n ?? "";
  } else t = e.hash.slice(1);
  return decodeURIComponent(t);
}
export {
  Fn as a,
  $n as l,
  R as p,
  $ as s
};
