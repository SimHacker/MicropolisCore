const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./98dOq9ol.js","./CA2ViqGK.js"])))=>i.map(i=>d[i]);
var __defProp = Object.defineProperty;
var __typeError = (msg) => {
  throw TypeError(msg);
};
var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
var __publicField = (obj, key, value) => __defNormalProp(obj, typeof key !== "symbol" ? key + "" : key, value);
var __accessCheck = (obj, member, msg) => member.has(obj) || __typeError("Cannot " + msg);
var __privateGet = (obj, member, getter) => (__accessCheck(obj, member, "read from private field"), getter ? getter.call(obj) : member.get(obj));
var __privateAdd = (obj, member, value) => member.has(obj) ? __typeError("Cannot add the same private member more than once") : member instanceof WeakSet ? member.add(obj) : member.set(obj, value);
var __privateSet = (obj, member, value, setter) => (__accessCheck(obj, member, "write to private field"), setter ? setter.call(obj, value) : member.set(obj, value), value);
var __privateMethod = (obj, member, method) => (__accessCheck(obj, member, "access private method"), method);
import { d as hm, a as j, f as te, c as Vn, e as mr, t as mu } from "./B2n41Y6H.js";
import { o as Ir, a as oc } from "./BDiDAp2H.js";
import { aX as fm, U as pm, h as Ds, d as mm, q as ac, v as pr, u as Dd, G as vm, aY as gm, aP as ym, aZ as bm, a_ as wm, a$ as _m, b0 as Bd, Q as zr, Y as vu, b1 as km, r as _, b as Sm, m as xm, aw as Si, a8 as Z, ae as Ht, w as i, a9 as I, b2 as Kt, p as Mt, B as yt, f as kt, a as Pt, t as fe, s as x, c as T, x as ye, aL as un, b3 as Yr, b4 as _a, y as cl, ak as Tm } from "./CA2ViqGK.js";
import { d as dn, a as oe, e as Mn, s as ee } from "./nlfkhrBh.js";
import { B as Em, i as Ie } from "./qttXzvwW.js";
import { b as hn } from "./CWS0aOqh.js";
import { _ as Am, p as Rt, c as Mm } from "./wQEP9J7G.js";
import { t as Pm, s as et, c as br } from "./B0Vp23SB.js";
import { D as Cm, C as gu, c as Rm, t as Gi, p as Lm, a as Im, d as Om, r as Fm, b as Nm, P as ka } from "./BtSAfBMJ.js";
import { s as ce, r as Lt, a as In, b as On } from "./D-ZxpiCb.js";
import { e as tt, i as di } from "./98dOq9ol.js";
import { i as lc } from "./PcqeKypV.js";
let KS;
let __tla = (async () => {
  var _e, _t, _n, _cc_instances, r_fn, _e2, _t2;
  const Dm = Symbol("NaN");
  function Bm(n, e, t) {
    Ds && mm();
    var r = new Em(n), s = !fm();
    pm(() => {
      var o = e();
      o !== o && (o = Dm), s && o !== null && typeof o == "object" && (o = {}), r.ensure(o, t);
    });
  }
  function Gn(n, e, t) {
    ac(() => {
      var r = pr(() => e(n, t == null ? void 0 : t()) || {});
      if (t && (r == null ? void 0 : r.update)) {
        var s = false, o = {};
        Dd(() => {
          var l = t();
          vm(l), s && gm(o, l) && (o = l, r.update(l));
        }), s = true;
      }
      if (r == null ? void 0 : r.destroy) return () => r.destroy();
    });
  }
  function Sa(n, e = {}, t, r) {
    for (var s in t) {
      var o = t[s];
      e[s] !== o && (t[s] == null ? n.style.removeProperty(s) : n.style.setProperty(s, o, r));
    }
  }
  function $t(n, e, t, r) {
    var s = n.__style;
    if (Ds || s !== e) {
      var o = Pm(e, r);
      (!Ds || o !== n.getAttribute("style")) && (o == null ? n.removeAttribute("style") : n.style.cssText = o), n.__style = e;
    } else r && (Array.isArray(r) ? (Sa(n, t == null ? void 0 : t[0], r[0]), Sa(n, t == null ? void 0 : t[1], r[1], "important")) : Sa(n, t, r));
    return r;
  }
  function jr(n, e, t = false) {
    if (n.multiple) {
      if (e == null) return;
      if (!bm(e)) return wm();
      for (var r of n.options) r.selected = e.includes(hi(r));
      return;
    }
    for (r of n.options) {
      var s = hi(r);
      if (_m(s, e)) {
        r.selected = true;
        return;
      }
    }
    (!t || e !== void 0) && (n.selectedIndex = -1);
  }
  function cs(n) {
    var e = new MutationObserver(() => {
      jr(n, n.__value);
    });
    e.observe(n, {
      childList: true,
      subtree: true,
      attributes: true,
      attributeFilter: [
        "value"
      ]
    }), ym(() => {
      e.disconnect();
    });
  }
  function $m(n, e, t = e) {
    var r = /* @__PURE__ */ new WeakSet(), s = true;
    Bd(n, "change", (o) => {
      var l = o ? "[selected]" : ":checked", u;
      if (n.multiple) u = [].map.call(n.querySelectorAll(l), hi);
      else {
        var d = n.querySelector(l) ?? n.querySelector("option:not([disabled])");
        u = d && hi(d);
      }
      t(u), n.__value = u, zr !== null && r.add(zr);
    }), ac(() => {
      var o = e();
      if (n === document.activeElement) {
        var l = zr;
        if (r.has(l)) return;
      }
      if (jr(n, o, s), s && o === void 0) {
        var u = n.querySelector(":checked");
        u !== null && (o = hi(u), t(o));
      }
      n.__value = o, s = false;
    }), cs(n);
  }
  function hi(n) {
    return "__value" in n ? n.__value : n.value;
  }
  let xa = null;
  function Um() {
    var _a2, _b2;
    if (xa === null) {
      var n = xm("select");
      n.innerHTML = hm("<option><span>t</span></option>"), xa = ((_b2 = (_a2 = n.firstChild) == null ? void 0 : _a2.firstChild) == null ? void 0 : _b2.nodeType) === 1;
    }
    return xa;
  }
  function Wm(n, e) {
    var t = Ds;
    Um() || (vu(false), n.textContent = "", n.append(km("")));
    try {
      e();
    } finally {
      t && (Ds ? _(n) : (vu(true), Sm(n)));
    }
  }
  function $d(n, e, t = e) {
    var r = /* @__PURE__ */ new WeakSet();
    Bd(n, "input", async (s) => {
      var o = s ? n.defaultValue : n.value;
      if (o = Ta(n) ? Ea(o) : o, t(o), zr !== null && r.add(zr), await Si(), o !== (o = e())) {
        var l = n.selectionStart, u = n.selectionEnd, d = n.value.length;
        if (n.value = o ?? "", u !== null) {
          var f = n.value.length;
          l === u && u === d && f > d ? (n.selectionStart = f, n.selectionEnd = f) : (n.selectionStart = l, n.selectionEnd = Math.min(u, f));
        }
      }
    }), (Ds && n.defaultValue !== n.value || pr(e) == null && n.value) && (t(Ta(n) ? Ea(n.value) : n.value), zr !== null && r.add(zr)), Dd(() => {
      var s = e();
      if (n === document.activeElement) {
        var o = zr;
        if (r.has(o)) return;
      }
      Ta(n) && s === Ea(n.value) || n.type === "date" && !s && !n.value || s !== n.value && (n.value = s ?? "");
    });
  }
  function Ta(n) {
    var e = n.type;
    return e === "number" || e === "range";
  }
  function Ea(n) {
    return n === "" ? null : +n;
  }
  const _cc = class _cc {
    constructor(e) {
      __privateAdd(this, _cc_instances);
      __privateAdd(this, _e, /* @__PURE__ */ new WeakMap());
      __privateAdd(this, _t);
      __privateAdd(this, _n);
      __privateSet(this, _n, e);
    }
    observe(e, t) {
      var r = __privateGet(this, _e).get(e) || /* @__PURE__ */ new Set();
      return r.add(t), __privateGet(this, _e).set(e, r), __privateMethod(this, _cc_instances, r_fn).call(this).observe(e, __privateGet(this, _n)), () => {
        var s = __privateGet(this, _e).get(e);
        s.delete(t), s.size === 0 && (__privateGet(this, _e).delete(e), __privateGet(this, _t).unobserve(e));
      };
    }
  };
  _e = new WeakMap();
  _t = new WeakMap();
  _n = new WeakMap();
  _cc_instances = new WeakSet();
  r_fn = function() {
    return __privateGet(this, _t) ?? __privateSet(this, _t, new ResizeObserver((e) => {
      for (var t of e) {
        _cc.entries.set(t.target, t);
        for (var r of __privateGet(this, _e).get(t.target) || []) r(t);
      }
    }));
  };
  __publicField(_cc, "entries", /* @__PURE__ */ new WeakMap());
  let cc = _cc;
  var zm = new cc({
    box: "border-box"
  });
  function Hm(n, e, t) {
    var r = zm.observe(n, () => t(n[e]));
    ac(() => (pr(() => t(n[e])), r));
  }
  const fr = [
    {
      id: "super-slow",
      label: "Super Slow",
      engineSpeed: 1,
      ticksPerSecond: 30,
      passes: 1,
      every: 4,
      key: "1"
    },
    {
      id: "slow",
      label: "Slow",
      engineSpeed: 1,
      ticksPerSecond: 30,
      passes: 1,
      every: 2,
      key: "2"
    },
    {
      id: "normal",
      label: "Normal",
      engineSpeed: 2,
      ticksPerSecond: 30,
      passes: 1,
      key: "3"
    },
    {
      id: "fast",
      label: "Fast",
      engineSpeed: 3,
      ticksPerSecond: 30,
      passes: 1,
      key: "4"
    },
    {
      id: "faster",
      label: "Faster",
      engineSpeed: 3,
      ticksPerSecond: 60,
      passes: 1,
      key: "5"
    },
    {
      id: "quite-fast",
      label: "Quite Fast",
      engineSpeed: 3,
      ticksPerSecond: 60,
      passes: 2,
      key: "6"
    },
    {
      id: "super-fast",
      label: "Super Fast",
      engineSpeed: 3,
      ticksPerSecond: 60,
      passes: 4,
      key: "7"
    },
    {
      id: "ultra-fast",
      label: "Ultra Fast",
      engineSpeed: 3,
      ticksPerSecond: 60,
      passes: 10,
      key: "8"
    },
    {
      id: "flat-out",
      label: "Flat Out",
      engineSpeed: 3,
      ticksPerSecond: 60,
      passes: 50,
      key: "9"
    }
  ], Yo = "normal";
  function Hs(n) {
    return fr.find((e) => e.id === n) ?? fr.find((e) => e.id === Yo);
  }
  function Ud(n) {
    const e = n.engineSpeed === 3 ? 1 : n.engineSpeed === 2 ? 0.3333333333333333 : 0.2;
    return n.ticksPerSecond * n.passes * e / (n.every ?? 1);
  }
  async function jm(n = {}) {
    var _a2, _b2, _c2, _d2, _e4, _f2;
    var e;
    (function() {
      var _a3;
      function a(H) {
        H = H.split("-")[0];
        for (var ke = H.split(".").slice(0, 3); ke.length < 3; ) ke.push("00");
        return ke = ke.map((Le, je, He) => Le.padStart(2, "0")), ke.join("");
      }
      var c = (H) => [
        H / 1e4 | 0,
        (H / 100 | 0) % 100,
        H % 100
      ].join("."), h = 2147483647, p = typeof process < "u" && ((_a3 = process.versions) == null ? void 0 : _a3.node) ? a(process.versions.node) : h;
      if (p < 180300) throw new Error(`This emscripten-generated code requires node v${c(180300)} (detected v${c(p)})`);
      var w = typeof navigator < "u" && navigator.userAgent;
      if (w) {
        var P = w.includes("Safari/") && !w.includes("Chrome/") && w.match(/Version\/(\d+\.?\d*\.?\d*)/) ? a(w.match(/Version\/(\d+\.?\d*\.?\d*)/)[1]) : h;
        if (P < 15e4) throw new Error(`This emscripten-generated code requires Safari v${c(15e4)} (detected v${P})`);
        var O = w.match(/Firefox\/(\d+(?:\.\d+)?)/) ? parseFloat(w.match(/Firefox\/(\d+(?:\.\d+)?)/)[1]) : h;
        if (O < 79) throw new Error(`This emscripten-generated code requires Firefox v79 (detected v${O})`);
        var B = w.match(/Chrome\/(\d+(?:\.\d+)?)/) ? parseFloat(w.match(/Chrome\/(\d+(?:\.\d+)?)/)[1]) : h;
        if (B < 85) throw new Error(`This emscripten-generated code requires Chrome v85 (detected v${B})`);
      }
    })();
    var t = n, r = !!globalThis.window, s = !!globalThis.WorkerGlobalScope, o = ((_b2 = (_a2 = globalThis.process) == null ? void 0 : _a2.versions) == null ? void 0 : _b2.node) && ((_c2 = globalThis.process) == null ? void 0 : _c2.type) != "renderer", l = !r && !o && !s;
    if (o) {
      const { createRequire: a } = await Am(async () => {
        const { createRequire: c } = await import("./98dOq9ol.js").then((h) => h._);
        return {
          createRequire: c
        };
      }, __vite__mapDeps([0,1]), import.meta.url);
      var u = a(import.meta.url);
    }
    t.expectedDataFileDownloads || (t.expectedDataFileDownloads = 0), t.expectedDataFileDownloads++, (() => {
      var a = typeof ENVIRONMENT_IS_PTHREAD < "u" && ENVIRONMENT_IS_PTHREAD, c = typeof ENVIRONMENT_IS_WASM_WORKER < "u" && ENVIRONMENT_IS_WASM_WORKER;
      if (a || c) return;
      var h = globalThis.process && globalThis.process.versions && globalThis.process.versions.node && globalThis.process.type != "renderer";
      async function p(w) {
        typeof window == "object" ? window.encodeURIComponent(window.location.pathname.substring(0, window.location.pathname.lastIndexOf("/")) + "/") : typeof process > "u" && typeof location < "u" && encodeURIComponent(location.pathname.substring(0, location.pathname.lastIndexOf("/")) + "/");
        var P = "build/micropolisengine.data", O = "micropolisengine.data", B = t.locateFile ? t.locateFile(O, "") : O, H = w.remote_package_size;
        async function ke(Oe, it) {
          if (h) {
            var _t3 = u("fs").readFileSync(Oe);
            return new Uint8Array(_t3).buffer;
          }
          t.dataFileDownloads || (t.dataFileDownloads = {});
          try {
            var Wt = await fetch(Oe);
          } catch (cr) {
            throw new Error(`Network Error: ${Oe}`, {
              e: cr
            });
          }
          if (!Wt.ok) throw new Error(`${Wt.status}: ${Wt.url}`);
          const Bt = [], Xt = Wt.headers, on = Number(Xt.get("Content-Length") || it);
          let kn = 0;
          t.setStatus && t.setStatus("Downloading data...");
          const Wn = Wt.body.getReader();
          for (; ; ) {
            var { done: cn, value: bs } = await Wn.read();
            if (cn) break;
            Bt.push(bs), kn += bs.length, t.dataFileDownloads[Oe] = {
              loaded: kn,
              total: on
            };
            let cr = 0, Yi = 0;
            for (const pu of Object.values(t.dataFileDownloads)) cr += pu.loaded, Yi += pu.total;
            t.setStatus && t.setStatus(`Downloading data... (${cr}/${Yi})`);
          }
          const Js = new Uint8Array(Bt.map((cr) => cr.length).reduce((cr, Yi) => cr + Yi, 0));
          let fu = 0;
          for (const cr of Bt) Js.set(cr, fu), fu += cr.length;
          return Js.buffer;
        }
        var Le, je = t.getPreloadedPackage && t.getPreloadedPackage(B, H);
        je || (Le = ke(B, H));
        async function He(Oe) {
          function it(Xt, on) {
            if (!Xt) throw new Error(on);
          }
          Oe.FS_createPath("/", "cities", true, true);
          for (var _t3 of w.files) {
            var Wt = _t3.filename;
            Oe.addRunDependency(`fp ${Wt}`);
          }
          async function Bt(Xt) {
            it(Xt, "Loading data file failed."), it(Xt.constructor.name === ArrayBuffer.name, "bad input to processPackageData " + Xt.constructor.name);
            var on = new Uint8Array(Xt);
            for (var kn of w.files) {
              var Wn = kn.filename, cn = on.subarray(kn.start, kn.end);
              Oe.FS_createDataFile(Wn, null, cn, true, true, true), Oe.removeRunDependency(`fp ${Wn}`);
            }
            Oe.removeRunDependency("datafile_build/micropolisengine.data");
          }
          Oe.addRunDependency("datafile_build/micropolisengine.data"), Oe.preloadResults || (Oe.preloadResults = {}), Oe.preloadResults[P] = {
            fromCache: false
          }, je || (je = await Le), Bt(je);
        }
        t.calledRun ? He(t) : (t.preRun || (t.preRun = []), t.preRun.push(He));
      }
      p({
        files: [
          {
            filename: "/cities/about.cty",
            start: 0,
            end: 27120
          },
          {
            filename: "/cities/badnews.cty",
            start: 27120,
            end: 54240
          },
          {
            filename: "/cities/bluebird.cty",
            start: 54240,
            end: 81360
          },
          {
            filename: "/cities/bruce.cty",
            start: 81360,
            end: 108480
          },
          {
            filename: "/cities/deadwood.cty",
            start: 108480,
            end: 135600
          },
          {
            filename: "/cities/finnigan.cty",
            start: 135600,
            end: 162720
          },
          {
            filename: "/cities/freds.cty",
            start: 162720,
            end: 189840
          },
          {
            filename: "/cities/haight.cty",
            start: 189840,
            end: 216960
          },
          {
            filename: "/cities/happisle.cty",
            start: 216960,
            end: 244080
          },
          {
            filename: "/cities/joffburg.cty",
            start: 244080,
            end: 271200
          },
          {
            filename: "/cities/kamakura.cty",
            start: 271200,
            end: 298320
          },
          {
            filename: "/cities/kobe.cty",
            start: 298320,
            end: 325440
          },
          {
            filename: "/cities/kowloon.cty",
            start: 325440,
            end: 352560
          },
          {
            filename: "/cities/kyoto.cty",
            start: 352560,
            end: 379680
          },
          {
            filename: "/cities/linecity.cty",
            start: 379680,
            end: 406800
          },
          {
            filename: "/cities/med_isle.cty",
            start: 406800,
            end: 433920
          },
          {
            filename: "/cities/ndulls.cty",
            start: 433920,
            end: 461040
          },
          {
            filename: "/cities/neatmap.cty",
            start: 461040,
            end: 488160
          },
          {
            filename: "/cities/radial.cty",
            start: 488160,
            end: 515280
          },
          {
            filename: "/cities/scenario_bern.cty",
            start: 515280,
            end: 542400
          },
          {
            filename: "/cities/scenario_boston.cty",
            start: 542400,
            end: 569520
          },
          {
            filename: "/cities/scenario_detroit.cty",
            start: 569520,
            end: 596640
          },
          {
            filename: "/cities/scenario_dullsville.cty",
            start: 596640,
            end: 623760
          },
          {
            filename: "/cities/scenario_hamburg.cty",
            start: 623760,
            end: 650880
          },
          {
            filename: "/cities/scenario_rio_de_janeiro.cty",
            start: 650880,
            end: 678e3
          },
          {
            filename: "/cities/scenario_san_francisco.cty",
            start: 678e3,
            end: 705120
          },
          {
            filename: "/cities/scenario_tokyo.cty",
            start: 705120,
            end: 732240
          },
          {
            filename: "/cities/senri.cty",
            start: 732240,
            end: 759360
          },
          {
            filename: "/cities/southpac.cty",
            start: 759360,
            end: 786480
          },
          {
            filename: "/cities/splats.cty",
            start: 786480,
            end: 813600
          },
          {
            filename: "/cities/wetcity.cty",
            start: 813600,
            end: 840720
          },
          {
            filename: "/cities/yokohama.cty",
            start: 840720,
            end: 867840
          }
        ],
        remote_package_size: 867840
      });
    })(), (typeof ENVIRONMENT_IS_WASM_WORKER < "u" && ENVIRONMENT_IS_WASM_WORKER || typeof ENVIRONMENT_IS_PTHREAD < "u" && ENVIRONMENT_IS_PTHREAD || typeof ENVIRONMENT_IS_AUDIO_WORKLET < "u" && ENVIRONMENT_IS_AUDIO_WORKLET) && (t.preRun = []);
    var d = t.preRun.slice();
    if (!t.preRun) throw "Module.preRun should exist because file support used it; did a pre-js delete it?";
    d.forEach((a) => {
      if (t.preRun.indexOf(a) < 0) throw "All preRun tasks that exist before user pre-js code should remain after; did you replace Module or modify Module.preRun?";
    });
    var f = (a, c) => {
      throw c;
    }, v = import.meta.url, g = "";
    function y(a) {
      return t.locateFile ? t.locateFile(a, g) : g + a;
    }
    var k, M;
    if (o) {
      if (!(((_e4 = (_d2 = globalThis.process) == null ? void 0 : _d2.versions) == null ? void 0 : _e4.node) && ((_f2 = globalThis.process) == null ? void 0 : _f2.type) != "renderer")) throw new Error("not compiled for this environment (did you build to HTML and try to run it not on the web, or set ENVIRONMENT to something - like node - and run it someplace else - like on the web?)");
      var m = u("node:fs");
      v.startsWith("file:") && (g = u("node:path").dirname(u("node:url").fileURLToPath(v)) + "/"), M = (c) => {
        c = R(c) ? new URL(c) : c;
        var h = m.readFileSync(c);
        return E(Buffer.isBuffer(h)), h;
      }, k = async (c, h = true) => {
        c = R(c) ? new URL(c) : c;
        var p = m.readFileSync(c, h ? void 0 : "utf8");
        return E(h ? Buffer.isBuffer(p) : typeof p == "string"), p;
      }, process.argv.length > 1 && process.argv[1].replace(/\\/g, "/"), process.argv.slice(2), f = (c, h) => {
        throw process.exitCode = c, h;
      };
    } else if (!l) if (r || s) {
      try {
        g = new URL(".", v).href;
      } catch {
      }
      if (!(globalThis.window || globalThis.WorkerGlobalScope)) throw new Error("not compiled for this environment (did you build to HTML and try to run it not on the web, or set ENVIRONMENT to something - like node - and run it someplace else - like on the web?)");
      s && (M = (a) => {
        var c = new XMLHttpRequest();
        return c.open("GET", a, false), c.responseType = "arraybuffer", c.send(null), new Uint8Array(c.response);
      }), k = async (a) => {
        E(!R(a), "readAsync does not work with file:// URLs");
        var c = await fetch(a, {
          credentials: "same-origin"
        });
        if (c.ok) return c.arrayBuffer();
        throw new Error(c.status + " : " + c.url);
      };
    } else throw new Error("environment detection error");
    var A = console.log.bind(console), L = console.error.bind(console);
    E(!l, "shell environment detected but not enabled at build time.  Add `shell` to `-sENVIRONMENT` to enable.");
    var S;
    globalThis.WebAssembly || L("no native wasm support detected");
    var C = false;
    function E(a, c) {
      a || _e3("Assertion failed" + (c ? ": " + c : ""));
    }
    var R = (a) => a.startsWith("file://");
    function F() {
      var a = ya();
      E((a & 3) == 0), a == 0 && (a += 4), J[a >> 2] = 34821223, J[a + 4 >> 2] = 2310721022, J[0] = 1668509029;
    }
    function $() {
      if (!C) {
        var a = ya();
        a == 0 && (a += 4);
        var c = J[a >> 2], h = J[a + 4 >> 2];
        (c != 34821223 || h != 2310721022) && _e3(`Stack overflow! Stack cookie has been overwritten at ${Ke(a)}, expected hex dwords 0x89BACDFE and 0x2135467, but received ${Ke(h)} ${Ke(c)}`), J[0] != 1668509029 && _e3("Runtime error: The application has corrupted its heap memory area (address zero)!");
      }
    }
    (() => {
      var a = new Int16Array(1), c = new Int8Array(a.buffer);
      a[0] = 25459, (c[0] !== 115 || c[1] !== 99) && _e3("Runtime error: expected the system to be little-endian! (Run with -sSUPPORT_BIG_ENDIAN to bypass)");
    })();
    function D(a) {
      Object.getOwnPropertyDescriptor(t, a) || Object.defineProperty(t, a, {
        configurable: true,
        set() {
          _e3(`Attempt to set \`Module.${a}\` after it has already been processed.  This can happen, for example, when code is injected via '--post-js' rather than '--pre-js'`);
        }
      });
    }
    function W(a) {
      return () => E(false, `call to '${a}' via reference taken before Wasm module initialization`);
    }
    function me(a) {
      Object.getOwnPropertyDescriptor(t, a) && _e3(`\`Module.${a}\` was supplied but \`${a}\` not included in INCOMING_MODULE_JS_API`);
    }
    function be(a) {
      return a === "FS_createPath" || a === "FS_createDataFile" || a === "FS_createPreloadedFile" || a === "FS_preloadFile" || a === "FS_unlink" || a === "addRunDependency" || a === "FS_createLazyFile" || a === "FS_createDevice" || a === "removeRunDependency";
    }
    function K(a) {
      re(a);
    }
    function re(a) {
      Object.getOwnPropertyDescriptor(t, a) || Object.defineProperty(t, a, {
        configurable: true,
        get() {
          var c = `'${a}' was not exported. add it to EXPORTED_RUNTIME_METHODS (see the Emscripten FAQ)`;
          be(a) && (c += ". Alternatively, forcing filesystem support (-sFORCE_FILESYSTEM) can export this for you"), _e3(c);
        }
      });
    }
    var X, Q, ue = false;
    function Y() {
      var a = qi.buffer;
      Be = new Int8Array(a), ae = new Int16Array(a), We = new Uint8Array(a), t.HEAPU16 = we = new Uint16Array(a), G = new Int32Array(a), J = new Uint32Array(a), dt = new Float32Array(a), se = new Float64Array(a), De = new BigInt64Array(a), Ge = new BigUint64Array(a);
    }
    E(globalThis.Int32Array && globalThis.Float64Array && Int32Array.prototype.subarray && Int32Array.prototype.set, "JS engine does not provide full typed array support");
    function pe() {
      if (t.preRun) for (typeof t.preRun == "function" && (t.preRun = [
        t.preRun
      ]); t.preRun.length; ) Pe(t.preRun.shift());
      D("preRun"), ze(ne);
    }
    function Se() {
      E(!ue), ue = true, $(), !t.noFSInit && !b.initialized && b.init(), ys.__wasm_call_ctors(), b.ignorePermissions = false;
    }
    function Ce() {
      if ($(), t.postRun) for (typeof t.postRun == "function" && (t.postRun = [
        t.postRun
      ]); t.postRun.length; ) lt(t.postRun.shift());
      D("postRun"), ze(at);
    }
    function _e3(a) {
      var _a3;
      (_a3 = t.onAbort) == null ? void 0 : _a3.call(t, a), a = `Aborted(${a})`, L(a), C = true;
      var c = new WebAssembly.RuntimeError(a);
      throw Q == null ? void 0 : Q(c), c;
    }
    function q(a, c) {
      return (...h) => {
        E(ue, `native function \`${a}\` called before runtime initialization`);
        var p = ys[a];
        return E(p, `exported native function \`${a}\` not found`), E(h.length <= c, `native function \`${a}\` called with ${h.length} args but expects ${c}`), p(...h);
      };
    }
    var he;
    function xe() {
      return t.locateFile ? y("micropolisengine.wasm") : new URL("" + new URL("../assets/micropolisengine.B441rtZA.wasm", import.meta.url).href, import.meta.url).href;
    }
    function Me(a) {
      if (a == he && S) return new Uint8Array(S);
      if (M) return M(a);
      throw "both async and sync fetching of the wasm failed";
    }
    async function de(a) {
      if (!S) try {
        var c = await k(a);
        return new Uint8Array(c);
      } catch {
      }
      return Me(a);
    }
    async function Ue(a, c) {
      try {
        var h = await de(a), p = await WebAssembly.instantiate(h, c);
        return p;
      } catch (w) {
        L(`failed to asynchronously prepare wasm: ${w}`), R(a) && L(`warning: Loading from a file URI (${a}) is not supported in most browsers. See https://emscripten.org/docs/getting_started/FAQ.html#how-do-i-run-a-local-webserver-for-testing-why-does-my-program-stall-in-downloading-or-preparing`), _e3(w);
      }
    }
    async function Ye(a, c, h) {
      if (!a && !o) try {
        var p = fetch(c, {
          credentials: "same-origin"
        }), w = await WebAssembly.instantiateStreaming(p, h);
        return w;
      } catch (P) {
        L(`wasm streaming compile failed: ${P}`), L("falling back to ArrayBuffer instantiation");
      }
      return Ue(c, h);
    }
    function qe() {
      var a = {
        env: du,
        wasi_snapshot_preview1: du
      };
      return a;
    }
    async function ie() {
      function a(O, B) {
        return ys = O.exports, cm(ys), Y(), ys;
      }
      var c = t;
      function h(O) {
        return E(t === c, "the Module object should not be replaced during async compilation - perhaps the order of HTML elements is wrong?"), c = null, a(O.instance);
      }
      var p = qe();
      if (t.instantiateWasm) return new Promise((O, B) => {
        try {
          t.instantiateWasm(p, (H, ke) => {
            O(a(H, ke));
          });
        } catch (H) {
          L(`Module.instantiateWasm callback failed with error: ${H}`), B(H);
        }
      });
      he ?? (he = xe());
      var w = await Ye(S, he, p), P = h(w);
      return P;
    }
    class U {
      constructor(c) {
        __publicField(this, "name", "ExitStatus");
        this.message = `Program terminated with exit(${c})`, this.status = c;
      }
    }
    var ae, G, De, Be, dt, se, we, J, Ge, We, ze = (a) => {
      for (; a.length > 0; ) a.shift()(t);
    }, at = [], lt = (a) => at.push(a), ne = [], Pe = (a) => ne.push(a), Ve = true;
    function Ke(a) {
      return E(typeof a == "number", `ptrToString expects a number, got ${typeof a}`), a >>>= 0, "0x" + a.toString(16).padStart(8, "0");
    }
    var Fe = (a) => {
      Fe.shown || (Fe.shown = {}), Fe.shown[a] || (Fe.shown[a] = 1, o && (a = "warning: " + a), L(a));
    }, Ne = globalThis.TextDecoder && new TextDecoder(), Te = (a, c, h, p) => {
      var w = c + h;
      if (p) return w;
      for (; a[c] && !(c >= w); ) ++c;
      return c;
    }, Re = (a, c = 0, h, p) => {
      var w = Te(a, c, h, p);
      if (w - c > 16 && a.buffer && Ne) return Ne.decode(a.subarray(c, w));
      for (var P = ""; c < w; ) {
        var O = a[c++];
        if (!(O & 128)) {
          P += String.fromCharCode(O);
          continue;
        }
        var B = a[c++] & 63;
        if ((O & 224) == 192) {
          P += String.fromCharCode((O & 31) << 6 | B);
          continue;
        }
        var H = a[c++] & 63;
        if ((O & 240) == 224 ? O = (O & 15) << 12 | B << 6 | H : ((O & 248) != 240 && Fe(`Invalid UTF-8 leading byte ${Ke(O)} encountered when deserializing a UTF-8 string in wasm memory to a JS string!`), O = (O & 7) << 18 | B << 12 | H << 6 | a[c++] & 63), O < 65536) P += String.fromCharCode(O);
        else {
          var ke = O - 65536;
          P += String.fromCharCode(55296 | ke >> 10, 56320 | ke & 1023);
        }
      }
      return P;
    }, Qe = (a, c, h) => (E(typeof a == "number", `UTF8ToString expects a number (got ${typeof a})`), a ? Re(We, a, c, h) : ""), wt = (a, c, h, p) => _e3(`Assertion failed: ${Qe(a)}, at: ` + [
      c ? Qe(c) : "unknown filename",
      h,
      p ? Qe(p) : "unknown function"
    ]);
    class Ze {
      constructor(c) {
        this.excPtr = c, this.ptr = c - 24;
      }
      set_type(c) {
        J[this.ptr + 4 >> 2] = c;
      }
      get_type() {
        return J[this.ptr + 4 >> 2];
      }
      set_destructor(c) {
        J[this.ptr + 8 >> 2] = c;
      }
      get_destructor() {
        return J[this.ptr + 8 >> 2];
      }
      set_caught(c) {
        c = c ? 1 : 0, Be[this.ptr + 12] = c;
      }
      get_caught() {
        return Be[this.ptr + 12] != 0;
      }
      set_rethrown(c) {
        c = c ? 1 : 0, Be[this.ptr + 13] = c;
      }
      get_rethrown() {
        return Be[this.ptr + 13] != 0;
      }
      init(c, h) {
        this.set_adjusted_ptr(0), this.set_type(c), this.set_destructor(h);
      }
      set_adjusted_ptr(c) {
        J[this.ptr + 16 >> 2] = c;
      }
      get_adjusted_ptr() {
        return J[this.ptr + 16 >> 2];
      }
    }
    var It = (a, c, h) => {
      var p = new Ze(a);
      p.init(c, h), E(false, "Exception thrown, but exception catching is not enabled. Compile with -sNO_DISABLE_EXCEPTION_CATCHING or -sEXCEPTION_CATCHING_ALLOWED=[..] to catch.");
    }, xt = () => {
      E(Dt.varargs != null);
      var a = G[+Dt.varargs >> 2];
      return Dt.varargs += 4, a;
    }, Tt = xt, Xe = {
      isAbs: (a) => a.charAt(0) === "/",
      splitPath: (a) => {
        var c = /^(\/?|)([\s\S]*?)((?:\.{1,2}|[^\/]+?|)(\.[^.\/]*|))(?:[\/]*)$/;
        return c.exec(a).slice(1);
      },
      normalizeArray: (a, c) => {
        for (var h = 0, p = a.length - 1; p >= 0; p--) {
          var w = a[p];
          w === "." ? a.splice(p, 1) : w === ".." ? (a.splice(p, 1), h++) : h && (a.splice(p, 1), h--);
        }
        if (c) for (; h; h--) a.unshift("..");
        return a;
      },
      normalize: (a) => {
        var c = Xe.isAbs(a), h = a.slice(-1) === "/";
        return a = Xe.normalizeArray(a.split("/").filter((p) => !!p), !c).join("/"), !a && !c && (a = "."), a && h && (a += "/"), (c ? "/" : "") + a;
      },
      dirname: (a) => {
        var c = Xe.splitPath(a), h = c[0], p = c[1];
        return !h && !p ? "." : (p && (p = p.slice(0, -1)), h + p);
      },
      basename: (a) => a && a.match(/([^\/]+|\/)\/*$/)[1],
      join: (...a) => Xe.normalize(a.join("/")),
      join2: (a, c) => Xe.normalize(a + "/" + c)
    }, jt = () => {
      if (o) {
        var a = u("node:crypto");
        return (c) => a.randomFillSync(c);
      }
      return (c) => (crypto.getRandomValues(c), 0);
    }, sn = (a) => (sn = jt())(a), mt = {
      resolve: (...a) => {
        for (var c = "", h = false, p = a.length - 1; p >= -1 && !h; p--) {
          var w = p >= 0 ? a[p] : b.cwd();
          if (typeof w != "string") throw new TypeError("Arguments to path.resolve must be strings");
          if (!w) return "";
          c = w + "/" + c, h = Xe.isAbs(w);
        }
        return c = Xe.normalizeArray(c.split("/").filter((P) => !!P), !h).join("/"), (h ? "/" : "") + c || ".";
      },
      relative: (a, c) => {
        a = mt.resolve(a).slice(1), c = mt.resolve(c).slice(1);
        function h(ke) {
          for (var Le = 0; Le < ke.length && ke[Le] === ""; Le++) ;
          for (var je = ke.length - 1; je >= 0 && ke[je] === ""; je--) ;
          return Le > je ? [] : ke.slice(Le, je - Le + 1);
        }
        for (var p = h(a.split("/")), w = h(c.split("/")), P = Math.min(p.length, w.length), O = P, B = 0; B < P; B++) if (p[B] !== w[B]) {
          O = B;
          break;
        }
        for (var H = [], B = O; B < p.length; B++) H.push("..");
        return H = H.concat(w.slice(O)), H.join("/");
      }
    }, Je = [], vt = (a) => {
      for (var c = 0, h = 0; h < a.length; ++h) {
        var p = a.charCodeAt(h);
        p <= 127 ? c++ : p <= 2047 ? c += 2 : p >= 55296 && p <= 57343 ? (c += 4, ++h) : c += 3;
      }
      return c;
    }, Ot = (a, c, h, p) => {
      if (E(typeof a == "string", `stringToUTF8Array expects a string (got ${typeof a})`), !(p > 0)) return 0;
      for (var w = h, P = h + p - 1, O = 0; O < a.length; ++O) {
        var B = a.codePointAt(O);
        if (B <= 127) {
          if (h >= P) break;
          c[h++] = B;
        } else if (B <= 2047) {
          if (h + 1 >= P) break;
          c[h++] = 192 | B >> 6, c[h++] = 128 | B & 63;
        } else if (B <= 65535) {
          if (h + 2 >= P) break;
          c[h++] = 224 | B >> 12, c[h++] = 128 | B >> 6 & 63, c[h++] = 128 | B & 63;
        } else {
          if (h + 3 >= P) break;
          B > 1114111 && Fe(`Invalid Unicode code point ${Ke(B)} encountered when serializing a JS string to a UTF-8 string in wasm memory! (Valid unicode code points should be in range 0-0x10FFFF).`), c[h++] = 240 | B >> 18, c[h++] = 128 | B >> 12 & 63, c[h++] = 128 | B >> 6 & 63, c[h++] = 128 | B & 63, O++;
        }
      }
      return c[h] = 0, h - w;
    }, en = (a, c, h) => {
      var p = vt(a) + 1, w = new Array(p), P = Ot(a, w, 0, w.length);
      return w.length = P, w;
    }, Sn = () => {
      var _a3;
      if (!Je.length) {
        var a = null;
        if (o) {
          var c = 256, h = Buffer.alloc(c), p = 0, w = process.stdin.fd;
          try {
            p = m.readSync(w, h, 0, c);
          } catch (P) {
            if (P.toString().includes("EOF")) p = 0;
            else throw P;
          }
          p > 0 && (a = h.slice(0, p).toString("utf-8"));
        } else ((_a3 = globalThis.window) == null ? void 0 : _a3.prompt) && (a = window.prompt("Input: "), a !== null && (a += `
`));
        if (!a) return null;
        Je = en(a);
      }
      return Je.shift();
    }, fn = {
      ttys: [],
      init() {
      },
      shutdown() {
      },
      register(a, c) {
        fn.ttys[a] = {
          input: [],
          output: [],
          ops: c
        }, b.registerDevice(a, fn.stream_ops);
      },
      stream_ops: {
        open(a) {
          var c = fn.ttys[a.node.rdev];
          if (!c) throw new b.ErrnoError(43);
          a.tty = c, a.seekable = false;
        },
        close(a) {
          a.tty.ops.fsync(a.tty);
        },
        fsync(a) {
          a.tty.ops.fsync(a.tty);
        },
        read(a, c, h, p, w) {
          if (!a.tty || !a.tty.ops.get_char) throw new b.ErrnoError(60);
          for (var P = 0, O = 0; O < p; O++) {
            var B;
            try {
              B = a.tty.ops.get_char(a.tty);
            } catch {
              throw new b.ErrnoError(29);
            }
            if (B === void 0 && P === 0) throw new b.ErrnoError(6);
            if (B == null) break;
            P++, c[h + O] = B;
          }
          return P && (a.node.atime = Date.now()), P;
        },
        write(a, c, h, p, w) {
          if (!a.tty || !a.tty.ops.put_char) throw new b.ErrnoError(60);
          try {
            for (var P = 0; P < p; P++) a.tty.ops.put_char(a.tty, c[h + P]);
          } catch {
            throw new b.ErrnoError(29);
          }
          return p && (a.node.mtime = a.node.ctime = Date.now()), P;
        }
      },
      default_tty_ops: {
        get_char(a) {
          return Sn();
        },
        put_char(a, c) {
          c === null || c === 10 ? (A(Re(a.output)), a.output = []) : c != 0 && a.output.push(c);
        },
        fsync(a) {
          var _a3;
          ((_a3 = a.output) == null ? void 0 : _a3.length) > 0 && (A(Re(a.output)), a.output = []);
        },
        ioctl_tcgets(a) {
          return {
            c_iflag: 25856,
            c_oflag: 5,
            c_cflag: 191,
            c_lflag: 35387,
            c_cc: [
              3,
              28,
              127,
              21,
              4,
              0,
              1,
              0,
              17,
              19,
              26,
              0,
              18,
              15,
              23,
              22,
              0,
              0,
              0,
              0,
              0,
              0,
              0,
              0,
              0,
              0,
              0,
              0,
              0,
              0,
              0,
              0
            ]
          };
        },
        ioctl_tcsets(a, c, h) {
          return 0;
        },
        ioctl_tiocgwinsz(a) {
          return [
            24,
            80
          ];
        }
      },
      default_tty1_ops: {
        put_char(a, c) {
          c === null || c === 10 ? (L(Re(a.output)), a.output = []) : c != 0 && a.output.push(c);
        },
        fsync(a) {
          var _a3;
          ((_a3 = a.output) == null ? void 0 : _a3.length) > 0 && (L(Re(a.output)), a.output = []);
        }
      }
    }, ct = (a) => {
      _e3("internal error: mmapAlloc called but `emscripten_builtin_memalign` native symbol not exported");
    }, Ee = {
      ops_table: null,
      mount(a) {
        return Ee.createNode(null, "/", 16895, 0);
      },
      createNode(a, c, h, p) {
        if (b.isBlkdev(h) || b.isFIFO(h)) throw new b.ErrnoError(63);
        Ee.ops_table || (Ee.ops_table = {
          dir: {
            node: {
              getattr: Ee.node_ops.getattr,
              setattr: Ee.node_ops.setattr,
              lookup: Ee.node_ops.lookup,
              mknod: Ee.node_ops.mknod,
              rename: Ee.node_ops.rename,
              unlink: Ee.node_ops.unlink,
              rmdir: Ee.node_ops.rmdir,
              readdir: Ee.node_ops.readdir,
              symlink: Ee.node_ops.symlink
            },
            stream: {
              llseek: Ee.stream_ops.llseek
            }
          },
          file: {
            node: {
              getattr: Ee.node_ops.getattr,
              setattr: Ee.node_ops.setattr
            },
            stream: {
              llseek: Ee.stream_ops.llseek,
              read: Ee.stream_ops.read,
              write: Ee.stream_ops.write,
              mmap: Ee.stream_ops.mmap,
              msync: Ee.stream_ops.msync
            }
          },
          link: {
            node: {
              getattr: Ee.node_ops.getattr,
              setattr: Ee.node_ops.setattr,
              readlink: Ee.node_ops.readlink
            },
            stream: {}
          },
          chrdev: {
            node: {
              getattr: Ee.node_ops.getattr,
              setattr: Ee.node_ops.setattr
            },
            stream: b.chrdev_stream_ops
          }
        });
        var w = b.createNode(a, c, h, p);
        return b.isDir(w.mode) ? (w.node_ops = Ee.ops_table.dir.node, w.stream_ops = Ee.ops_table.dir.stream, w.contents = {}) : b.isFile(w.mode) ? (w.node_ops = Ee.ops_table.file.node, w.stream_ops = Ee.ops_table.file.stream, w.usedBytes = 0, w.contents = Ee.emptyFileContents ?? (Ee.emptyFileContents = new Uint8Array(0))) : b.isLink(w.mode) ? (w.node_ops = Ee.ops_table.link.node, w.stream_ops = Ee.ops_table.link.stream) : b.isChrdev(w.mode) && (w.node_ops = Ee.ops_table.chrdev.node, w.stream_ops = Ee.ops_table.chrdev.stream), w.atime = w.mtime = w.ctime = Date.now(), a && (a.contents[c] = w, a.atime = a.mtime = a.ctime = w.atime), w;
      },
      getFileDataAsTypedArray(a) {
        return E(b.isFile(a.mode), "getFileDataAsTypedArray called on non-file"), a.contents.subarray(0, a.usedBytes);
      },
      expandFileStorage(a, c) {
        var h = a.contents.length;
        if (!(h >= c)) {
          var p = 1024 * 1024;
          c = Math.max(c, h * (h < p ? 2 : 1.125) >>> 0), h && (c = Math.max(c, 256));
          var w = Ee.getFileDataAsTypedArray(a);
          a.contents = new Uint8Array(c), a.contents.set(w);
        }
      },
      resizeFileStorage(a, c) {
        if (a.usedBytes != c) {
          var h = a.contents;
          a.contents = new Uint8Array(c), a.contents.set(h.subarray(0, Math.min(c, a.usedBytes))), a.usedBytes = c;
        }
      },
      node_ops: {
        getattr(a) {
          var c = {};
          return c.dev = b.isChrdev(a.mode) ? a.id : 1, c.ino = a.id, c.mode = a.mode, c.nlink = 1, c.uid = 0, c.gid = 0, c.rdev = a.rdev, b.isDir(a.mode) ? c.size = 4096 : b.isFile(a.mode) ? c.size = a.usedBytes : b.isLink(a.mode) ? c.size = a.link.length : c.size = 0, c.atime = new Date(a.atime), c.mtime = new Date(a.mtime), c.ctime = new Date(a.ctime), c.blksize = 4096, c.blocks = Math.ceil(c.size / c.blksize), c;
        },
        setattr(a, c) {
          for (const h of [
            "mode",
            "atime",
            "mtime",
            "ctime"
          ]) c[h] != null && (a[h] = c[h]);
          c.size !== void 0 && Ee.resizeFileStorage(a, c.size);
        },
        lookup(a, c) {
          throw new b.ErrnoError(44);
        },
        mknod(a, c, h, p) {
          return Ee.createNode(a, c, h, p);
        },
        rename(a, c, h) {
          var p;
          try {
            p = b.lookupNode(c, h);
          } catch {
          }
          if (p) {
            if (b.isDir(a.mode)) for (var w in p.contents) throw new b.ErrnoError(55);
            b.hashRemoveNode(p);
          }
          delete a.parent.contents[a.name], c.contents[h] = a, a.name = h, c.ctime = c.mtime = a.parent.ctime = a.parent.mtime = Date.now();
        },
        unlink(a, c) {
          delete a.contents[c], a.ctime = a.mtime = Date.now();
        },
        rmdir(a, c) {
          var h = b.lookupNode(a, c);
          for (var p in h.contents) throw new b.ErrnoError(55);
          delete a.contents[c], a.ctime = a.mtime = Date.now();
        },
        readdir(a) {
          return [
            ".",
            "..",
            ...Object.keys(a.contents)
          ];
        },
        symlink(a, c, h) {
          var p = Ee.createNode(a, c, 41471, 0);
          return p.link = h, p;
        },
        readlink(a) {
          if (!b.isLink(a.mode)) throw new b.ErrnoError(28);
          return a.link;
        }
      },
      stream_ops: {
        read(a, c, h, p, w) {
          var P = a.node.contents;
          if (w >= a.node.usedBytes) return 0;
          var O = Math.min(a.node.usedBytes - w, p);
          return E(O >= 0), c.set(P.subarray(w, w + O), h), O;
        },
        write(a, c, h, p, w, P) {
          if (E(c.subarray, "FS.write expects a TypedArray"), c.buffer === Be.buffer && (P = false), !p) return 0;
          var O = a.node;
          return O.mtime = O.ctime = Date.now(), P ? (E(w === 0, "canOwn must imply no weird position inside the file"), O.contents = c.subarray(h, h + p), O.usedBytes = p) : O.usedBytes === 0 && w === 0 ? (O.contents = c.slice(h, h + p), O.usedBytes = p) : (Ee.expandFileStorage(O, w + p), O.contents.set(c.subarray(h, h + p), w), O.usedBytes = Math.max(O.usedBytes, w + p)), p;
        },
        llseek(a, c, h) {
          var p = c;
          if (h === 1 ? p += a.position : h === 2 && b.isFile(a.node.mode) && (p += a.node.usedBytes), p < 0) throw new b.ErrnoError(28);
          return p;
        },
        mmap(a, c, h, p, w) {
          if (!b.isFile(a.node.mode)) throw new b.ErrnoError(43);
          var P, O, B = a.node.contents;
          if (!(w & 2) && B.buffer === Be.buffer) O = false, P = B.byteOffset;
          else {
            if (O = true, P = ct(), !P) throw new b.ErrnoError(48);
            B && ((h > 0 || h + c < B.length) && (B.subarray ? B = B.subarray(h, h + c) : B = Array.prototype.slice.call(B, h, h + c)), Be.set(B, P));
          }
          return {
            ptr: P,
            allocated: O
          };
        },
        msync(a, c, h, p, w) {
          return Ee.stream_ops.write(a, c, 0, p, h, false), 0;
        }
      }
    }, ot = (a) => {
      if (typeof a != "string") return a;
      var c = {
        r: 0,
        "r+": 2,
        w: 577,
        "w+": 578,
        a: 1089,
        "a+": 1090
      }, h = c[a];
      if (typeof h > "u") throw new Error(`Unknown file open mode: ${a}`);
      return h;
    }, ft = (a) => (typeof a == "string" && (a = en(a)), a.subarray || (a = new Uint8Array(a)), a), Et = (a, c) => {
      var h = 0;
      return a && (h |= 365), c && (h |= 146), h;
    }, yn = (a) => Qe(cu(a)), an = {
      EPERM: 63,
      ENOENT: 44,
      ESRCH: 71,
      EINTR: 27,
      EIO: 29,
      ENXIO: 60,
      E2BIG: 1,
      ENOEXEC: 45,
      EBADF: 8,
      ECHILD: 12,
      EAGAIN: 6,
      EWOULDBLOCK: 6,
      ENOMEM: 48,
      EACCES: 2,
      EFAULT: 21,
      ENOTBLK: 105,
      EBUSY: 10,
      EEXIST: 20,
      EXDEV: 75,
      ENODEV: 43,
      ENOTDIR: 54,
      EISDIR: 31,
      EINVAL: 28,
      ENFILE: 41,
      EMFILE: 33,
      ENOTTY: 59,
      ETXTBSY: 74,
      EFBIG: 22,
      ENOSPC: 51,
      ESPIPE: 70,
      EROFS: 69,
      EMLINK: 34,
      EPIPE: 64,
      EDOM: 18,
      ERANGE: 68,
      ENOMSG: 49,
      EIDRM: 24,
      ECHRNG: 106,
      EL2NSYNC: 156,
      EL3HLT: 107,
      EL3RST: 108,
      ELNRNG: 109,
      EUNATCH: 110,
      ENOCSI: 111,
      EL2HLT: 112,
      EDEADLK: 16,
      ENOLCK: 46,
      EBADE: 113,
      EBADR: 114,
      EXFULL: 115,
      ENOANO: 104,
      EBADRQC: 103,
      EBADSLT: 102,
      EDEADLOCK: 16,
      EBFONT: 101,
      ENOSTR: 100,
      ENODATA: 116,
      ETIME: 117,
      ENOSR: 118,
      ENONET: 119,
      ENOPKG: 120,
      EREMOTE: 121,
      ENOLINK: 47,
      EADV: 122,
      ESRMNT: 123,
      ECOMM: 124,
      EPROTO: 65,
      EMULTIHOP: 36,
      EDOTDOT: 125,
      EBADMSG: 9,
      ENOTUNIQ: 126,
      EBADFD: 127,
      EREMCHG: 128,
      ELIBACC: 129,
      ELIBBAD: 130,
      ELIBSCN: 131,
      ELIBMAX: 132,
      ELIBEXEC: 133,
      ENOSYS: 52,
      ENOTEMPTY: 55,
      ENAMETOOLONG: 37,
      ELOOP: 32,
      EOPNOTSUPP: 138,
      EPFNOSUPPORT: 139,
      ECONNRESET: 15,
      ENOBUFS: 42,
      EAFNOSUPPORT: 5,
      EPROTOTYPE: 67,
      ENOTSOCK: 57,
      ENOPROTOOPT: 50,
      ESHUTDOWN: 140,
      ECONNREFUSED: 14,
      EADDRINUSE: 3,
      ECONNABORTED: 13,
      ENETUNREACH: 40,
      ENETDOWN: 38,
      ETIMEDOUT: 73,
      EHOSTDOWN: 142,
      EHOSTUNREACH: 23,
      EINPROGRESS: 26,
      EALREADY: 7,
      EDESTADDRREQ: 17,
      EMSGSIZE: 35,
      EPROTONOSUPPORT: 66,
      ESOCKTNOSUPPORT: 137,
      EADDRNOTAVAIL: 4,
      ENETRESET: 39,
      EISCONN: 30,
      ENOTCONN: 53,
      ETOOMANYREFS: 141,
      EUSERS: 136,
      EDQUOT: 19,
      ESTALE: 72,
      ENOTSUP: 138,
      ENOMEDIUM: 148,
      EILSEQ: 25,
      EOVERFLOW: 61,
      ECANCELED: 11,
      ENOTRECOVERABLE: 56,
      EOWNERDEAD: 62,
      ESTRPIPE: 135
    }, Fn = async (a) => {
      var c = await k(a);
      return E(c, `Loading data file "${a}" failed (no arrayBuffer).`), new Uint8Array(c);
    }, qn = (...a) => b.createDataFile(...a), z = (a) => {
      for (var c = a; ; ) {
        if (!nt[a]) return a;
        a = c + Math.random();
      }
    }, ve = 0, $e = null, nt = {}, gt = null, rt = (a) => {
      var _a3;
      if (ve--, (_a3 = t.monitorRunDependencies) == null ? void 0 : _a3.call(t, ve), E(a, "removeRunDependency requires an ID"), E(nt[a]), delete nt[a], ve == 0 && (gt !== null && (clearInterval(gt), gt = null), $e)) {
        var c = $e;
        $e = null, c();
      }
    }, Ct = (a) => {
      var _a3, _b3;
      ve++, (_a3 = t.monitorRunDependencies) == null ? void 0 : _a3.call(t, ve), E(a, "addRunDependency requires an ID"), E(!nt[a]), nt[a] = 1, gt === null && globalThis.setInterval && (gt = setInterval(() => {
        if (C) {
          clearInterval(gt), gt = null;
          return;
        }
        var c = false;
        for (var h in nt) c || (c = true, L("still waiting on run dependencies:")), L(`dependency: ${h}`);
        c && L("(end of list)");
      }, 1e4), (_b3 = gt.unref) == null ? void 0 : _b3.call(gt));
    }, Ft = [], Vt = async (a, c) => {
      typeof Browser < "u" && Browser.init();
      for (var h of Ft) if (h.canHandle(c)) return E(h.handle.constructor.name === "AsyncFunction", "Filesystem plugin handlers must be async functions (See #24914)"), h.handle(a, c);
      return a;
    }, Nt = async (a, c, h, p, w, P, O, B) => {
      var H = c ? mt.resolve(Xe.join2(a, c)) : a, ke = z(`cp ${H}`);
      Ct(ke);
      try {
        var Le = h;
        typeof h == "string" && (Le = await Fn(h)), Le = await Vt(Le, H), B == null ? void 0 : B(), P || qn(a, c, Le, p, w, O);
      } finally {
        rt(ke);
      }
    }, xn = (a, c, h, p, w, P, O, B, H, ke) => {
      Nt(a, c, h, p, w, B, H, ke).then(P).catch(O);
    }, b = {
      root: null,
      mounts: [],
      devices: {},
      streams: [],
      nextInode: 1,
      nameTable: null,
      currentPath: "/",
      initialized: false,
      ignorePermissions: true,
      filesystems: null,
      syncFSRequests: 0,
      ErrnoError: class extends Error {
        constructor(a) {
          super(ue ? yn(a) : "");
          __publicField(this, "name", "ErrnoError");
          this.errno = a;
          for (var c in an) if (an[c] === a) {
            this.code = c;
            break;
          }
        }
      },
      FSStream: class {
        constructor() {
          __publicField(this, "shared", {});
        }
        get object() {
          return this.node;
        }
        set object(a) {
          this.node = a;
        }
        get isRead() {
          return (this.flags & 2097155) !== 1;
        }
        get isWrite() {
          return (this.flags & 2097155) !== 0;
        }
        get isAppend() {
          return this.flags & 1024;
        }
        get flags() {
          return this.shared.flags;
        }
        set flags(a) {
          this.shared.flags = a;
        }
        get position() {
          return this.shared.position;
        }
        set position(a) {
          this.shared.position = a;
        }
      },
      FSNode: class {
        constructor(a, c, h, p) {
          __publicField(this, "node_ops", {});
          __publicField(this, "stream_ops", {});
          __publicField(this, "readMode", 365);
          __publicField(this, "writeMode", 146);
          __publicField(this, "mounted", null);
          a || (a = this), this.parent = a, this.mount = a.mount, this.id = b.nextInode++, this.name = c, this.mode = h, this.rdev = p, this.atime = this.mtime = this.ctime = Date.now();
        }
        get read() {
          return (this.mode & this.readMode) === this.readMode;
        }
        set read(a) {
          a ? this.mode |= this.readMode : this.mode &= ~this.readMode;
        }
        get write() {
          return (this.mode & this.writeMode) === this.writeMode;
        }
        set write(a) {
          a ? this.mode |= this.writeMode : this.mode &= ~this.writeMode;
        }
        get isFolder() {
          return b.isDir(this.mode);
        }
        get isDevice() {
          return b.isChrdev(this.mode);
        }
      },
      lookupPath(a, c = {}) {
        if (!a) throw new b.ErrnoError(44);
        c.follow_mount ?? (c.follow_mount = true), Xe.isAbs(a) || (a = b.cwd() + "/" + a);
        e: for (var h = 0; h < 40; h++) {
          for (var p = a.split("/").filter((ke) => !!ke), w = b.root, P = "/", O = 0; O < p.length; O++) {
            var B = O === p.length - 1;
            if (B && c.parent) break;
            if (p[O] !== ".") {
              if (p[O] === "..") {
                if (P = Xe.dirname(P), b.isRoot(w)) {
                  a = P + "/" + p.slice(O + 1).join("/"), h--;
                  continue e;
                } else w = w.parent;
                continue;
              }
              P = Xe.join2(P, p[O]);
              try {
                w = b.lookupNode(w, p[O]);
              } catch (ke) {
                if ((ke == null ? void 0 : ke.errno) === 44 && B && c.noent_okay) return {
                  path: P
                };
                throw ke;
              }
              if (b.isMountpoint(w) && (!B || c.follow_mount) && (w = w.mounted.root), b.isLink(w.mode) && (!B || c.follow)) {
                if (!w.node_ops.readlink) throw new b.ErrnoError(52);
                var H = w.node_ops.readlink(w);
                Xe.isAbs(H) || (H = Xe.dirname(P) + "/" + H), a = H + "/" + p.slice(O + 1).join("/");
                continue e;
              }
            }
          }
          return {
            path: P,
            node: w
          };
        }
        throw new b.ErrnoError(32);
      },
      getPath(a) {
        for (var c; ; ) {
          if (b.isRoot(a)) {
            var h = a.mount.mountpoint;
            return c ? h[h.length - 1] !== "/" ? `${h}/${c}` : h + c : h;
          }
          c = c ? `${a.name}/${c}` : a.name, a = a.parent;
        }
      },
      hashName(a, c) {
        for (var h = 0, p = 0; p < c.length; p++) h = (h << 5) - h + c.charCodeAt(p) | 0;
        return (a + h >>> 0) % b.nameTable.length;
      },
      hashAddNode(a) {
        var c = b.hashName(a.parent.id, a.name);
        a.name_next = b.nameTable[c], b.nameTable[c] = a;
      },
      hashRemoveNode(a) {
        var c = b.hashName(a.parent.id, a.name);
        if (b.nameTable[c] === a) b.nameTable[c] = a.name_next;
        else for (var h = b.nameTable[c]; h; ) {
          if (h.name_next === a) {
            h.name_next = a.name_next;
            break;
          }
          h = h.name_next;
        }
      },
      lookupNode(a, c) {
        var h = b.mayLookup(a);
        if (h) throw new b.ErrnoError(h);
        for (var p = b.hashName(a.id, c), w = b.nameTable[p]; w; w = w.name_next) {
          var P = w.name;
          if (w.parent.id === a.id && P === c) return w;
        }
        return b.lookup(a, c);
      },
      createNode(a, c, h, p) {
        E(typeof a == "object");
        var w = new b.FSNode(a, c, h, p);
        return b.hashAddNode(w), w;
      },
      destroyNode(a) {
        b.hashRemoveNode(a);
      },
      isRoot(a) {
        return a === a.parent;
      },
      isMountpoint(a) {
        return !!a.mounted;
      },
      isFile(a) {
        return (a & 61440) === 32768;
      },
      isDir(a) {
        return (a & 61440) === 16384;
      },
      isLink(a) {
        return (a & 61440) === 40960;
      },
      isChrdev(a) {
        return (a & 61440) === 8192;
      },
      isBlkdev(a) {
        return (a & 61440) === 24576;
      },
      isFIFO(a) {
        return (a & 61440) === 4096;
      },
      isSocket(a) {
        return (a & 49152) === 49152;
      },
      flagsToPermissionString(a) {
        var c = [
          "r",
          "w",
          "rw"
        ][a & 3];
        return a & 512 && (c += "w"), c;
      },
      nodePermissions(a, c) {
        return b.ignorePermissions ? 0 : c.includes("r") && !(a.mode & 292) || c.includes("w") && !(a.mode & 146) || c.includes("x") && !(a.mode & 73) ? 2 : 0;
      },
      mayLookup(a) {
        if (!b.isDir(a.mode)) return 54;
        var c = b.nodePermissions(a, "x");
        return c || (a.node_ops.lookup ? 0 : 2);
      },
      mayCreate(a, c) {
        if (!b.isDir(a.mode)) return 54;
        try {
          var h = b.lookupNode(a, c);
          return 20;
        } catch {
        }
        return b.nodePermissions(a, "wx");
      },
      mayDelete(a, c, h) {
        var p;
        try {
          p = b.lookupNode(a, c);
        } catch (P) {
          return P.errno;
        }
        var w = b.nodePermissions(a, "wx");
        if (w) return w;
        if (h) {
          if (!b.isDir(p.mode)) return 54;
          if (b.isRoot(p) || b.getPath(p) === b.cwd()) return 10;
        } else if (b.isDir(p.mode)) return 31;
        return 0;
      },
      mayOpen(a, c) {
        if (!a) return 44;
        if (b.isLink(a.mode)) return 32;
        var h = b.flagsToPermissionString(c);
        return b.isDir(a.mode) && (h !== "r" || c & 576) ? 31 : b.nodePermissions(a, h);
      },
      checkOpExists(a, c) {
        if (!a) throw new b.ErrnoError(c);
        return a;
      },
      MAX_OPEN_FDS: 4096,
      nextfd() {
        for (var a = 0; a <= b.MAX_OPEN_FDS; a++) if (!b.streams[a]) return a;
        throw new b.ErrnoError(33);
      },
      getStreamChecked(a) {
        var c = b.getStream(a);
        if (!c) throw new b.ErrnoError(8);
        return c;
      },
      getStream: (a) => b.streams[a],
      createStream(a, c = -1) {
        return E(c >= -1), a = Object.assign(new b.FSStream(), a), c == -1 && (c = b.nextfd()), a.fd = c, b.streams[c] = a, a;
      },
      closeStream(a) {
        b.streams[a] = null;
      },
      dupStream(a, c = -1) {
        var _a3, _b3;
        var h = b.createStream(a, c);
        return (_b3 = (_a3 = h.stream_ops) == null ? void 0 : _a3.dup) == null ? void 0 : _b3.call(_a3, h), h;
      },
      doSetAttr(a, c, h) {
        var p = a == null ? void 0 : a.stream_ops.setattr, w = p ? a : c;
        p ?? (p = c.node_ops.setattr), b.checkOpExists(p, 63), p(w, h);
      },
      chrdev_stream_ops: {
        open(a) {
          var _a3, _b3;
          var c = b.getDevice(a.node.rdev);
          a.stream_ops = c.stream_ops, (_b3 = (_a3 = a.stream_ops).open) == null ? void 0 : _b3.call(_a3, a);
        },
        llseek() {
          throw new b.ErrnoError(70);
        }
      },
      major: (a) => a >> 8,
      minor: (a) => a & 255,
      makedev: (a, c) => a << 8 | c,
      registerDevice(a, c) {
        b.devices[a] = {
          stream_ops: c
        };
      },
      getDevice: (a) => b.devices[a],
      getMounts(a) {
        for (var c = [], h = [
          a
        ]; h.length; ) {
          var p = h.pop();
          c.push(p), h.push(...p.mounts);
        }
        return c;
      },
      syncfs(a, c) {
        typeof a == "function" && (c = a, a = false), b.syncFSRequests++, b.syncFSRequests > 1 && L(`warning: ${b.syncFSRequests} FS.syncfs operations in flight at once, probably just doing extra work`);
        var h = b.getMounts(b.root.mount), p = 0;
        function w(B) {
          return E(b.syncFSRequests > 0), b.syncFSRequests--, c(B);
        }
        function P(B) {
          if (B) return P.errored ? void 0 : (P.errored = true, w(B));
          ++p >= h.length && w(null);
        }
        for (var O of h) O.type.syncfs ? O.type.syncfs(O, a, P) : P(null);
      },
      mount(a, c, h) {
        if (typeof a == "string") throw a;
        var p = h === "/", w = !h, P;
        if (p && b.root) throw new b.ErrnoError(10);
        if (!p && !w) {
          var O = b.lookupPath(h, {
            follow_mount: false
          });
          if (h = O.path, P = O.node, b.isMountpoint(P)) throw new b.ErrnoError(10);
          if (!b.isDir(P.mode)) throw new b.ErrnoError(54);
        }
        var B = {
          type: a,
          opts: c,
          mountpoint: h,
          mounts: []
        }, H = a.mount(B);
        return H.mount = B, B.root = H, p ? b.root = H : P && (P.mounted = B, P.mount && P.mount.mounts.push(B)), H;
      },
      unmount(a) {
        var c = b.lookupPath(a, {
          follow_mount: false
        });
        if (!b.isMountpoint(c.node)) throw new b.ErrnoError(28);
        var h = c.node, p = h.mounted, w = b.getMounts(p);
        for (var [P, O] of Object.entries(b.nameTable)) for (; O; ) {
          var B = O.name_next;
          w.includes(O.mount) && b.destroyNode(O), O = B;
        }
        h.mounted = null;
        var H = h.mount.mounts.indexOf(p);
        E(H !== -1), h.mount.mounts.splice(H, 1);
      },
      lookup(a, c) {
        return a.node_ops.lookup(a, c);
      },
      mknod(a, c, h) {
        var p = b.lookupPath(a, {
          parent: true
        }), w = p.node, P = Xe.basename(a);
        if (!P) throw new b.ErrnoError(28);
        if (P === "." || P === "..") throw new b.ErrnoError(20);
        var O = b.mayCreate(w, P);
        if (O) throw new b.ErrnoError(O);
        if (!w.node_ops.mknod) throw new b.ErrnoError(63);
        return w.node_ops.mknod(w, P, c, h);
      },
      statfs(a) {
        return b.statfsNode(b.lookupPath(a, {
          follow: true
        }).node);
      },
      statfsStream(a) {
        return b.statfsNode(a.node);
      },
      statfsNode(a) {
        var c = {
          bsize: 4096,
          frsize: 4096,
          blocks: 1e6,
          bfree: 5e5,
          bavail: 5e5,
          files: b.nextInode,
          ffree: b.nextInode - 1,
          fsid: 42,
          flags: 2,
          namelen: 255
        };
        return a.node_ops.statfs && Object.assign(c, a.node_ops.statfs(a.mount.opts.root)), c;
      },
      create(a, c = 438) {
        return c &= 4095, c |= 32768, b.mknod(a, c, 0);
      },
      mkdir(a, c = 511) {
        return c &= 1023, c |= 16384, b.mknod(a, c, 0);
      },
      mkdirTree(a, c) {
        var h = a.split("/"), p = "";
        for (var w of h) if (w) {
          (p || Xe.isAbs(a)) && (p += "/"), p += w;
          try {
            b.mkdir(p, c);
          } catch (P) {
            if (P.errno != 20) throw P;
          }
        }
      },
      mkdev(a, c, h) {
        return typeof h > "u" && (h = c, c = 438), c |= 8192, b.mknod(a, c, h);
      },
      symlink(a, c) {
        if (!mt.resolve(a)) throw new b.ErrnoError(44);
        var h = b.lookupPath(c, {
          parent: true
        }), p = h.node;
        if (!p) throw new b.ErrnoError(44);
        var w = Xe.basename(c), P = b.mayCreate(p, w);
        if (P) throw new b.ErrnoError(P);
        if (!p.node_ops.symlink) throw new b.ErrnoError(63);
        return p.node_ops.symlink(p, w, a);
      },
      rename(a, c) {
        var h = Xe.dirname(a), p = Xe.dirname(c), w = Xe.basename(a), P = Xe.basename(c), O, B, H;
        if (O = b.lookupPath(a, {
          parent: true
        }), B = O.node, O = b.lookupPath(c, {
          parent: true
        }), H = O.node, !B || !H) throw new b.ErrnoError(44);
        if (B.mount !== H.mount) throw new b.ErrnoError(75);
        var ke = b.lookupNode(B, w), Le = mt.relative(a, p);
        if (Le.charAt(0) !== ".") throw new b.ErrnoError(28);
        if (Le = mt.relative(c, h), Le.charAt(0) !== ".") throw new b.ErrnoError(55);
        var je;
        try {
          je = b.lookupNode(H, P);
        } catch {
        }
        if (ke !== je) {
          var He = b.isDir(ke.mode), Oe = b.mayDelete(B, w, He);
          if (Oe) throw new b.ErrnoError(Oe);
          if (Oe = je ? b.mayDelete(H, P, He) : b.mayCreate(H, P), Oe) throw new b.ErrnoError(Oe);
          if (!B.node_ops.rename) throw new b.ErrnoError(63);
          if (b.isMountpoint(ke) || je && b.isMountpoint(je)) throw new b.ErrnoError(10);
          if (H !== B && (Oe = b.nodePermissions(B, "w"), Oe)) throw new b.ErrnoError(Oe);
          b.hashRemoveNode(ke);
          try {
            B.node_ops.rename(ke, H, P), ke.parent = H;
          } catch (it) {
            throw it;
          } finally {
            b.hashAddNode(ke);
          }
        }
      },
      rmdir(a) {
        var c = b.lookupPath(a, {
          parent: true
        }), h = c.node, p = Xe.basename(a), w = b.lookupNode(h, p), P = b.mayDelete(h, p, true);
        if (P) throw new b.ErrnoError(P);
        if (!h.node_ops.rmdir) throw new b.ErrnoError(63);
        if (b.isMountpoint(w)) throw new b.ErrnoError(10);
        h.node_ops.rmdir(h, p), b.destroyNode(w);
      },
      readdir(a) {
        var c = b.lookupPath(a, {
          follow: true
        }), h = c.node, p = b.checkOpExists(h.node_ops.readdir, 54);
        return p(h);
      },
      unlink(a) {
        var c = b.lookupPath(a, {
          parent: true
        }), h = c.node;
        if (!h) throw new b.ErrnoError(44);
        var p = Xe.basename(a), w = b.lookupNode(h, p), P = b.mayDelete(h, p, false);
        if (P) throw new b.ErrnoError(P);
        if (!h.node_ops.unlink) throw new b.ErrnoError(63);
        if (b.isMountpoint(w)) throw new b.ErrnoError(10);
        h.node_ops.unlink(h, p), b.destroyNode(w);
      },
      readlink(a) {
        var c = b.lookupPath(a), h = c.node;
        if (!h) throw new b.ErrnoError(44);
        if (!h.node_ops.readlink) throw new b.ErrnoError(28);
        return h.node_ops.readlink(h);
      },
      stat(a, c) {
        var h = b.lookupPath(a, {
          follow: !c
        }), p = h.node, w = b.checkOpExists(p.node_ops.getattr, 63);
        return w(p);
      },
      fstat(a) {
        var c = b.getStreamChecked(a), h = c.node, p = c.stream_ops.getattr, w = p ? c : h;
        return p ?? (p = h.node_ops.getattr), b.checkOpExists(p, 63), p(w);
      },
      lstat(a) {
        return b.stat(a, true);
      },
      doChmod(a, c, h, p) {
        b.doSetAttr(a, c, {
          mode: h & 4095 | c.mode & -4096,
          ctime: Date.now(),
          dontFollow: p
        });
      },
      chmod(a, c, h) {
        var p;
        if (typeof a == "string") {
          var w = b.lookupPath(a, {
            follow: !h
          });
          p = w.node;
        } else p = a;
        b.doChmod(null, p, c, h);
      },
      lchmod(a, c) {
        b.chmod(a, c, true);
      },
      fchmod(a, c) {
        var h = b.getStreamChecked(a);
        b.doChmod(h, h.node, c, false);
      },
      doChown(a, c, h) {
        b.doSetAttr(a, c, {
          timestamp: Date.now(),
          dontFollow: h
        });
      },
      chown(a, c, h, p) {
        var w;
        if (typeof a == "string") {
          var P = b.lookupPath(a, {
            follow: !p
          });
          w = P.node;
        } else w = a;
        b.doChown(null, w, p);
      },
      lchown(a, c, h) {
        b.chown(a, c, h, true);
      },
      fchown(a, c, h) {
        var p = b.getStreamChecked(a);
        b.doChown(p, p.node, false);
      },
      doTruncate(a, c, h) {
        if (b.isDir(c.mode)) throw new b.ErrnoError(31);
        if (!b.isFile(c.mode)) throw new b.ErrnoError(28);
        var p = b.nodePermissions(c, "w");
        if (p) throw new b.ErrnoError(p);
        b.doSetAttr(a, c, {
          size: h,
          timestamp: Date.now()
        });
      },
      truncate(a, c) {
        if (c < 0) throw new b.ErrnoError(28);
        var h;
        if (typeof a == "string") {
          var p = b.lookupPath(a, {
            follow: true
          });
          h = p.node;
        } else h = a;
        b.doTruncate(null, h, c);
      },
      ftruncate(a, c) {
        var h = b.getStreamChecked(a);
        if (c < 0 || !(h.flags & 2097155)) throw new b.ErrnoError(28);
        b.doTruncate(h, h.node, c);
      },
      utime(a, c, h) {
        var p = b.lookupPath(a, {
          follow: true
        }), w = p.node, P = b.checkOpExists(w.node_ops.setattr, 63);
        P(w, {
          atime: c,
          mtime: h
        });
      },
      open(a, c, h = 438) {
        if (a === "") throw new b.ErrnoError(44);
        c = ot(c), c & 64 ? h = h & 4095 | 32768 : h = 0;
        var p, w;
        if (typeof a == "object") p = a;
        else {
          w = a.endsWith("/");
          var P = b.lookupPath(a, {
            follow: !(c & 131072),
            noent_okay: true
          });
          p = P.node, a = P.path;
        }
        var O = false;
        if (c & 64) if (p) {
          if (c & 128) throw new b.ErrnoError(20);
        } else {
          if (w) throw new b.ErrnoError(31);
          p = b.mknod(a, h | 511, 0), O = true;
        }
        if (!p) throw new b.ErrnoError(44);
        if (b.isChrdev(p.mode) && (c &= -513), c & 65536 && !b.isDir(p.mode)) throw new b.ErrnoError(54);
        if (!O) {
          var B = b.mayOpen(p, c);
          if (B) throw new b.ErrnoError(B);
        }
        c & 512 && !O && b.truncate(p, 0), c &= -131713;
        var H = b.createStream({
          node: p,
          path: b.getPath(p),
          flags: c,
          seekable: true,
          position: 0,
          stream_ops: p.stream_ops,
          ungotten: [],
          error: false
        });
        return H.stream_ops.open && H.stream_ops.open(H), O && b.chmod(p, h & 511), H;
      },
      close(a) {
        if (b.isClosed(a)) throw new b.ErrnoError(8);
        a.getdents && (a.getdents = null);
        try {
          a.stream_ops.close && a.stream_ops.close(a);
        } catch (c) {
          throw c;
        } finally {
          b.closeStream(a.fd);
        }
        a.fd = null;
      },
      isClosed(a) {
        return a.fd === null;
      },
      llseek(a, c, h) {
        if (b.isClosed(a)) throw new b.ErrnoError(8);
        if (!a.seekable || !a.stream_ops.llseek) throw new b.ErrnoError(70);
        if (h != 0 && h != 1 && h != 2) throw new b.ErrnoError(28);
        return a.position = a.stream_ops.llseek(a, c, h), a.ungotten = [], a.position;
      },
      read(a, c, h, p, w) {
        if (E(h >= 0), p < 0 || w < 0) throw new b.ErrnoError(28);
        if (b.isClosed(a)) throw new b.ErrnoError(8);
        if ((a.flags & 2097155) === 1) throw new b.ErrnoError(8);
        if (b.isDir(a.node.mode)) throw new b.ErrnoError(31);
        if (!a.stream_ops.read) throw new b.ErrnoError(28);
        var P = typeof w < "u";
        if (!P) w = a.position;
        else if (!a.seekable) throw new b.ErrnoError(70);
        var O = a.stream_ops.read(a, c, h, p, w);
        return P || (a.position += O), O;
      },
      write(a, c, h, p, w, P) {
        if (E(h >= 0), E(c.subarray, "FS.write expects a TypedArray"), p < 0 || w < 0) throw new b.ErrnoError(28);
        if (b.isClosed(a)) throw new b.ErrnoError(8);
        if (!(a.flags & 2097155)) throw new b.ErrnoError(8);
        if (b.isDir(a.node.mode)) throw new b.ErrnoError(31);
        if (!a.stream_ops.write) throw new b.ErrnoError(28);
        a.seekable && a.flags & 1024 && b.llseek(a, 0, 2);
        var O = typeof w < "u";
        if (!O) w = a.position;
        else if (!a.seekable) throw new b.ErrnoError(70);
        var B = a.stream_ops.write(a, c, h, p, w, P);
        return O || (a.position += B), B;
      },
      mmap(a, c, h, p, w) {
        if (p & 2 && !(w & 2) && (a.flags & 2097155) !== 2) throw new b.ErrnoError(2);
        if ((a.flags & 2097155) === 1) throw new b.ErrnoError(2);
        if (!a.stream_ops.mmap) throw new b.ErrnoError(43);
        if (!c) throw new b.ErrnoError(28);
        return a.stream_ops.mmap(a, c, h, p, w);
      },
      msync(a, c, h, p, w) {
        return E(h >= 0), a.stream_ops.msync ? a.stream_ops.msync(a, c, h, p, w) : 0;
      },
      ioctl(a, c, h) {
        if (!a.stream_ops.ioctl) throw new b.ErrnoError(59);
        return a.stream_ops.ioctl(a, c, h);
      },
      readFile(a, c = {}) {
        c.flags = c.flags || 0, c.encoding = c.encoding || "binary", c.encoding !== "utf8" && c.encoding !== "binary" && _e3(`Invalid encoding type "${c.encoding}"`);
        var h = b.open(a, c.flags), p = b.stat(a), w = p.size, P = new Uint8Array(w);
        return b.read(h, P, 0, w, 0), c.encoding === "utf8" && (P = Re(P)), b.close(h), P;
      },
      writeFile(a, c, h = {}) {
        h.flags = h.flags || 577;
        var p = b.open(a, h.flags, h.mode);
        c = ft(c), b.write(p, c, 0, c.byteLength, void 0, h.canOwn), b.close(p);
      },
      cwd: () => b.currentPath,
      chdir(a) {
        var c = b.lookupPath(a, {
          follow: true
        });
        if (c.node === null) throw new b.ErrnoError(44);
        if (!b.isDir(c.node.mode)) throw new b.ErrnoError(54);
        var h = b.nodePermissions(c.node, "x");
        if (h) throw new b.ErrnoError(h);
        b.currentPath = c.path;
      },
      createDefaultDirectories() {
        b.mkdir("/tmp"), b.mkdir("/home"), b.mkdir("/home/web_user");
      },
      createDefaultDevices() {
        b.mkdir("/dev"), b.registerDevice(b.makedev(1, 3), {
          read: () => 0,
          write: (p, w, P, O, B) => O,
          llseek: () => 0
        }), b.mkdev("/dev/null", b.makedev(1, 3)), fn.register(b.makedev(5, 0), fn.default_tty_ops), fn.register(b.makedev(6, 0), fn.default_tty1_ops), b.mkdev("/dev/tty", b.makedev(5, 0)), b.mkdev("/dev/tty1", b.makedev(6, 0));
        var a = new Uint8Array(1024), c = 0, h = () => (c === 0 && (sn(a), c = a.byteLength), a[--c]);
        b.createDevice("/dev", "random", h), b.createDevice("/dev", "urandom", h), b.mkdir("/dev/shm"), b.mkdir("/dev/shm/tmp");
      },
      createSpecialDirectories() {
        b.mkdir("/proc");
        var a = b.mkdir("/proc/self");
        b.mkdir("/proc/self/fd"), b.mount({
          mount() {
            var c = b.createNode(a, "fd", 16895, 73);
            return c.stream_ops = {
              llseek: Ee.stream_ops.llseek
            }, c.node_ops = {
              lookup(h, p) {
                var w = +p, P = b.getStreamChecked(w), O = {
                  parent: null,
                  mount: {
                    mountpoint: "fake"
                  },
                  node_ops: {
                    readlink: () => P.path
                  },
                  id: w + 1
                };
                return O.parent = O, O;
              },
              readdir() {
                return Array.from(b.streams.entries()).filter(([h, p]) => p).map(([h, p]) => h.toString());
              }
            }, c;
          }
        }, {}, "/proc/self/fd");
      },
      createStandardStreams(a, c, h) {
        a ? b.createDevice("/dev", "stdin", a) : b.symlink("/dev/tty", "/dev/stdin"), c ? b.createDevice("/dev", "stdout", null, c) : b.symlink("/dev/tty", "/dev/stdout"), h ? b.createDevice("/dev", "stderr", null, h) : b.symlink("/dev/tty1", "/dev/stderr");
        var p = b.open("/dev/stdin", 0), w = b.open("/dev/stdout", 1), P = b.open("/dev/stderr", 1);
        E(p.fd === 0, `invalid handle for stdin (${p.fd})`), E(w.fd === 1, `invalid handle for stdout (${w.fd})`), E(P.fd === 2, `invalid handle for stderr (${P.fd})`);
      },
      staticInit() {
        b.nameTable = new Array(4096), b.mount(Ee, {}, "/"), b.createDefaultDirectories(), b.createDefaultDevices(), b.createSpecialDirectories(), b.filesystems = {
          MEMFS: Ee
        };
      },
      init(a, c, h) {
        E(!b.initialized, "FS.init was previously called. If you want to initialize later with custom parameters, remove any earlier calls (note that one is automatically added to the generated code)"), b.initialized = true, a ?? (a = t.stdin), c ?? (c = t.stdout), h ?? (h = t.stderr), b.createStandardStreams(a, c, h);
      },
      quit() {
        b.initialized = false, ga(0);
        for (var a of b.streams) a && b.close(a);
      },
      findObject(a, c) {
        var h = b.analyzePath(a, c);
        return h.exists ? h.object : null;
      },
      analyzePath(a, c) {
        try {
          var h = b.lookupPath(a, {
            follow: !c
          });
          a = h.path;
        } catch {
        }
        var p = {
          isRoot: false,
          exists: false,
          error: 0,
          name: null,
          path: null,
          object: null,
          parentExists: false,
          parentPath: null,
          parentObject: null
        };
        try {
          var h = b.lookupPath(a, {
            parent: true
          });
          p.parentExists = true, p.parentPath = h.path, p.parentObject = h.node, p.name = Xe.basename(a), h = b.lookupPath(a, {
            follow: !c
          }), p.exists = true, p.path = h.path, p.object = h.node, p.name = h.node.name, p.isRoot = h.path === "/";
        } catch (w) {
          p.error = w.errno;
        }
        return p;
      },
      createPath(a, c, h, p) {
        a = typeof a == "string" ? a : b.getPath(a);
        for (var w = c.split("/").reverse(); w.length; ) {
          var P = w.pop();
          if (P) {
            var O = Xe.join2(a, P);
            try {
              b.mkdir(O);
            } catch (B) {
              if (B.errno != 20) throw B;
            }
            a = O;
          }
        }
        return O;
      },
      createFile(a, c, h, p, w) {
        var P = Xe.join2(typeof a == "string" ? a : b.getPath(a), c), O = Et(p, w);
        return b.create(P, O);
      },
      createDataFile(a, c, h, p, w, P) {
        var O = c;
        a && (a = typeof a == "string" ? a : b.getPath(a), O = c ? Xe.join2(a, c) : a);
        var B = Et(p, w), H = b.create(O, B);
        if (h) {
          h = ft(h), b.chmod(H, B | 146);
          var ke = b.open(H, 577);
          b.write(ke, h, 0, h.length, 0, P), b.close(ke), b.chmod(H, B);
        }
      },
      createDevice(a, c, h, p) {
        var _a3;
        var w = Xe.join2(typeof a == "string" ? a : b.getPath(a), c), P = Et(!!h, !!p);
        (_a3 = b.createDevice).major ?? (_a3.major = 64);
        var O = b.makedev(b.createDevice.major++, 0);
        return b.registerDevice(O, {
          open(B) {
            B.seekable = false;
          },
          close(B) {
            var _a4;
            ((_a4 = p == null ? void 0 : p.buffer) == null ? void 0 : _a4.length) && p(10);
          },
          read(B, H, ke, Le, je) {
            for (var He = 0, Oe = 0; Oe < Le; Oe++) {
              var it;
              try {
                it = h();
              } catch {
                throw new b.ErrnoError(29);
              }
              if (it === void 0 && He === 0) throw new b.ErrnoError(6);
              if (it == null) break;
              He++, H[ke + Oe] = it;
            }
            return He && (B.node.atime = Date.now()), He;
          },
          write(B, H, ke, Le, je) {
            for (var He = 0; He < Le; He++) try {
              p(H[ke + He]);
            } catch {
              throw new b.ErrnoError(29);
            }
            return Le && (B.node.mtime = B.node.ctime = Date.now()), He;
          }
        }), b.mkdev(w, P, O);
      },
      forceLoadFile(a) {
        if (a.isDevice || a.isFolder || a.link || a.contents) return true;
        if (globalThis.XMLHttpRequest) _e3("Lazy loading should have been performed (contents set) in createLazyFile, but it was not. Lazy loading only works in web workers. Use --embed-file or --preload-file in emcc on the main thread.");
        else try {
          a.contents = M(a.url);
        } catch {
          throw new b.ErrnoError(29);
        }
      },
      createLazyFile(a, c, h, p, w) {
        class P {
          constructor() {
            __publicField(this, "lengthKnown", false);
            __publicField(this, "chunks", []);
          }
          get(He) {
            if (!(He > this.length - 1 || He < 0)) {
              var Oe = He % this.chunkSize, it = He / this.chunkSize | 0;
              return this.getter(it)[Oe];
            }
          }
          setDataGetter(He) {
            this.getter = He;
          }
          cacheLength() {
            var He = new XMLHttpRequest();
            He.open("HEAD", h, false), He.send(null), He.status >= 200 && He.status < 300 || He.status === 304 || _e3("Couldn't load " + h + ". Status: " + He.status);
            var Oe = Number(He.getResponseHeader("Content-length")), it, _t3 = (it = He.getResponseHeader("Accept-Ranges")) && it === "bytes", Wt = (it = He.getResponseHeader("Content-Encoding")) && it === "gzip", Bt = 1024 * 1024;
            _t3 || (Bt = Oe);
            var Xt = (kn, Wn) => {
              kn > Wn && _e3("invalid range (" + kn + ", " + Wn + ") or no bytes requested!"), Wn > Oe - 1 && _e3("only " + Oe + " bytes available! programmer error!");
              var cn = new XMLHttpRequest();
              return cn.open("GET", h, false), Oe !== Bt && cn.setRequestHeader("Range", "bytes=" + kn + "-" + Wn), cn.responseType = "arraybuffer", cn.overrideMimeType && cn.overrideMimeType("text/plain; charset=x-user-defined"), cn.send(null), cn.status >= 200 && cn.status < 300 || cn.status === 304 || _e3("Couldn't load " + h + ". Status: " + cn.status), cn.response !== void 0 ? new Uint8Array(cn.response || []) : en(cn.responseText || "");
            }, on = this;
            on.setDataGetter((kn) => {
              var Wn = kn * Bt, cn = (kn + 1) * Bt - 1;
              return cn = Math.min(cn, Oe - 1), typeof on.chunks[kn] > "u" && (on.chunks[kn] = Xt(Wn, cn)), typeof on.chunks[kn] > "u" && _e3("doXHR failed!"), on.chunks[kn];
            }), (Wt || !Oe) && (Bt = Oe = 1, Oe = this.getter(0).length, Bt = Oe, A("LazyFiles on gzip forces download of the whole file when length is accessed")), this._length = Oe, this._chunkSize = Bt, this.lengthKnown = true;
          }
          get length() {
            return this.lengthKnown || this.cacheLength(), this._length;
          }
          get chunkSize() {
            return this.lengthKnown || this.cacheLength(), this._chunkSize;
          }
        }
        if (globalThis.XMLHttpRequest) {
          s || _e3("Cannot do synchronous binary XHRs outside webworkers in modern browsers. Use --embed-file or --preload-file in emcc");
          var O = new P(), B = {
            isDevice: false,
            contents: O
          };
        } else var B = {
          isDevice: false,
          url: h
        };
        var H = b.createFile(a, c, B, p, w);
        B.contents ? H.contents = B.contents : B.url && (H.contents = null, H.url = B.url), Object.defineProperties(H, {
          usedBytes: {
            get: function() {
              return this.contents.length;
            }
          }
        });
        var ke = {};
        for (const [je, He] of Object.entries(H.stream_ops)) ke[je] = (...Oe) => (b.forceLoadFile(H), He(...Oe));
        function Le(je, He, Oe, it, _t3) {
          var Wt = je.node.contents;
          if (_t3 >= Wt.length) return 0;
          var Bt = Math.min(Wt.length - _t3, it);
          if (E(Bt >= 0), Wt.slice) for (var Xt = 0; Xt < Bt; Xt++) He[Oe + Xt] = Wt[_t3 + Xt];
          else for (var Xt = 0; Xt < Bt; Xt++) He[Oe + Xt] = Wt.get(_t3 + Xt);
          return Bt;
        }
        return ke.read = (je, He, Oe, it, _t3) => (b.forceLoadFile(H), Le(je, He, Oe, it, _t3)), ke.mmap = (je, He, Oe, it, _t3) => {
          b.forceLoadFile(H);
          var Wt = ct();
          if (!Wt) throw new b.ErrnoError(48);
          return Le(je, Be, Wt, He, Oe), {
            ptr: Wt,
            allocated: true
          };
        }, H.stream_ops = ke, H;
      }
    }, Dt = {
      calculateAt(a, c, h) {
        if (Xe.isAbs(c)) return c;
        var p;
        if (a === -100) p = b.cwd();
        else {
          var w = Dt.getStreamFromFD(a);
          p = w.path;
        }
        if (c.length == 0) {
          if (!h) throw new b.ErrnoError(44);
          return p;
        }
        return p + "/" + c;
      },
      writeStat(a, c) {
        J[a >> 2] = c.dev, J[a + 4 >> 2] = c.mode, J[a + 8 >> 2] = c.nlink, J[a + 12 >> 2] = c.uid, J[a + 16 >> 2] = c.gid, J[a + 20 >> 2] = c.rdev, De[a + 24 >> 3] = BigInt(c.size), G[a + 32 >> 2] = 4096, G[a + 36 >> 2] = c.blocks;
        var h = c.atime.getTime(), p = c.mtime.getTime(), w = c.ctime.getTime();
        return De[a + 40 >> 3] = BigInt(Math.floor(h / 1e3)), J[a + 48 >> 2] = h % 1e3 * 1e3 * 1e3, De[a + 56 >> 3] = BigInt(Math.floor(p / 1e3)), J[a + 64 >> 2] = p % 1e3 * 1e3 * 1e3, De[a + 72 >> 3] = BigInt(Math.floor(w / 1e3)), J[a + 80 >> 2] = w % 1e3 * 1e3 * 1e3, De[a + 88 >> 3] = BigInt(c.ino), 0;
      },
      writeStatFs(a, c) {
        J[a + 4 >> 2] = c.bsize, J[a + 60 >> 2] = c.bsize, De[a + 8 >> 3] = BigInt(c.blocks), De[a + 16 >> 3] = BigInt(c.bfree), De[a + 24 >> 3] = BigInt(c.bavail), De[a + 32 >> 3] = BigInt(c.files), De[a + 40 >> 3] = BigInt(c.ffree), J[a + 48 >> 2] = c.fsid, J[a + 64 >> 2] = c.flags, J[a + 56 >> 2] = c.namelen;
      },
      doMsync(a, c, h, p, w) {
        if (!b.isFile(c.node.mode)) throw new b.ErrnoError(43);
        if (p & 2) return 0;
        var P = We.slice(a, a + h);
        b.msync(c, P, w, h, p);
      },
      getStreamFromFD(a) {
        var c = b.getStreamChecked(a);
        return c;
      },
      varargs: void 0,
      getStr(a) {
        var c = Qe(a);
        return c;
      }
    };
    function bn(a, c, h) {
      Dt.varargs = h;
      try {
        var p = Dt.getStreamFromFD(a);
        switch (c) {
          case 0: {
            var w = xt();
            if (w < 0) return -28;
            for (; b.streams[w]; ) w++;
            var P;
            return P = b.dupStream(p, w), P.fd;
          }
          case 1:
          case 2:
            return 0;
          case 3:
            return p.flags;
          case 4: {
            var w = xt();
            return p.flags |= w, 0;
          }
          case 12: {
            var w = Tt(), O = 0;
            return ae[w + O >> 1] = 2, 0;
          }
          case 13:
          case 14:
            return 0;
        }
        return -28;
      } catch (B) {
        if (typeof b > "u" || B.name !== "ErrnoError") throw B;
        return -B.errno;
      }
    }
    function Yn(a, c, h) {
      Dt.varargs = h;
      try {
        var p = Dt.getStreamFromFD(a);
        switch (c) {
          case 21509:
            return p.tty ? 0 : -59;
          case 21505: {
            if (!p.tty) return -59;
            if (p.tty.ops.ioctl_tcgets) {
              var w = p.tty.ops.ioctl_tcgets(p), P = Tt();
              G[P >> 2] = w.c_iflag || 0, G[P + 4 >> 2] = w.c_oflag || 0, G[P + 8 >> 2] = w.c_cflag || 0, G[P + 12 >> 2] = w.c_lflag || 0;
              for (var O = 0; O < 32; O++) Be[P + O + 17] = w.c_cc[O] || 0;
              return 0;
            }
            return 0;
          }
          case 21510:
          case 21511:
          case 21512:
            return p.tty ? 0 : -59;
          case 21506:
          case 21507:
          case 21508: {
            if (!p.tty) return -59;
            if (p.tty.ops.ioctl_tcsets) {
              for (var P = Tt(), B = G[P >> 2], H = G[P + 4 >> 2], ke = G[P + 8 >> 2], Le = G[P + 12 >> 2], je = [], O = 0; O < 32; O++) je.push(Be[P + O + 17]);
              return p.tty.ops.ioctl_tcsets(p.tty, c, {
                c_iflag: B,
                c_oflag: H,
                c_cflag: ke,
                c_lflag: Le,
                c_cc: je
              });
            }
            return 0;
          }
          case 21519: {
            if (!p.tty) return -59;
            var P = Tt();
            return G[P >> 2] = 0, 0;
          }
          case 21520:
            return p.tty ? -28 : -59;
          case 21537:
          case 21531: {
            var P = Tt();
            return b.ioctl(p, c, P);
          }
          case 21523: {
            if (!p.tty) return -59;
            if (p.tty.ops.ioctl_tiocgwinsz) {
              var He = p.tty.ops.ioctl_tiocgwinsz(p.tty), P = Tt();
              ae[P >> 1] = He[0], ae[P + 2 >> 1] = He[1];
            }
            return 0;
          }
          case 21524:
            return p.tty ? 0 : -59;
          case 21515:
            return p.tty ? 0 : -59;
          default:
            return -28;
        }
      } catch (Oe) {
        if (typeof b > "u" || Oe.name !== "ErrnoError") throw Oe;
        return -Oe.errno;
      }
    }
    function Kn(a, c, h, p) {
      Dt.varargs = p;
      try {
        c = Dt.getStr(c), c = Dt.calculateAt(a, c);
        var w = p ? xt() : 0;
        return b.open(c, h, w).fd;
      } catch (P) {
        if (typeof b > "u" || P.name !== "ErrnoError") throw P;
        return -P.errno;
      }
    }
    var _n2 = () => _e3("native code called abort()"), tn = (a) => {
      for (var c = ""; ; ) {
        var h = We[a++];
        if (!h) return c;
        c += String.fromCharCode(h);
      }
    }, Jn = {}, Nn = {}, Or = {}, gr = class extends Error {
      constructor(c) {
        super(c), this.name = "BindingError";
      }
    }, pt = (a) => {
      throw new gr(a);
    };
    function Xr(a, c, h = {}) {
      var p = c.name;
      if (a || pt(`type "${p}" must have a positive integer typeid pointer`), Nn.hasOwnProperty(a)) {
        if (h.ignoreDuplicateRegistrations) return;
        pt(`Cannot register type '${p}' twice`);
      }
      if (Nn[a] = c, delete Or[a], Jn.hasOwnProperty(a)) {
        var w = Jn[a];
        delete Jn[a], w.forEach((P) => P());
      }
    }
    function Tn(a, c, h = {}) {
      return Xr(a, c, h);
    }
    var Kr = (a, c, h) => {
      switch (c) {
        case 1:
          return h ? (p) => Be[p] : (p) => We[p];
        case 2:
          return h ? (p) => ae[p >> 1] : (p) => we[p >> 1];
        case 4:
          return h ? (p) => G[p >> 2] : (p) => J[p >> 2];
        case 8:
          return h ? (p) => De[p >> 3] : (p) => Ge[p >> 3];
        default:
          throw new TypeError(`invalid integer width (${c}): ${a}`);
      }
    }, Qn = (a) => {
      if (a === null) return "null";
      var c = typeof a;
      return c === "object" || c === "array" || c === "function" ? a.toString() : "" + a;
    }, kr = (a, c, h, p) => {
      if (c < h || c > p) throw new TypeError(`Passing a number "${Qn(c)}" from JS side to C/C++ side to an argument of type "${a}", which is outside the valid range [${h}, ${p}]!`);
    }, Xs = (a, c, h, p, w) => {
      c = tn(c);
      const P = p === 0n;
      let O = (B) => B;
      if (P) {
        const B = h * 8;
        O = (H) => BigInt.asUintN(B, H), w = O(w);
      }
      Tn(a, {
        name: c,
        fromWireType: O,
        toWireType: (B, H) => {
          if (typeof H == "number") H = BigInt(H);
          else if (typeof H != "bigint") throw new TypeError(`Cannot convert "${Qn(H)}" to ${c}`);
          return kr(c, H, p, w), H;
        },
        readValueFromPointer: Kr(c, h, !P),
        destructorFunction: null
      });
    }, ms = (a, c, h, p) => {
      c = tn(c), Tn(a, {
        name: c,
        fromWireType: function(w) {
          return !!w;
        },
        toWireType: function(w, P) {
          return P ? h : p;
        },
        readValueFromPointer: function(w) {
          return this.fromWireType(We[w]);
        },
        destructorFunction: null
      });
    }, N = (a) => ({
      count: a.count,
      deleteScheduled: a.deleteScheduled,
      preservePointerOnDelete: a.preservePointerOnDelete,
      ptr: a.ptr,
      ptrType: a.ptrType,
      smartPtr: a.smartPtr,
      smartPtrType: a.smartPtrType
    }), V = (a) => {
      function c(h) {
        return h.$$.ptrType.registeredClass.name;
      }
      pt(c(a) + " instance already deleted");
    }, ge = false, Ae = (a) => {
    }, ut = (a) => {
      a.smartPtr ? a.smartPtrType.rawDestructor(a.smartPtr) : a.ptrType.registeredClass.rawDestructor(a.ptr);
    }, st = (a) => {
      a.count.value -= 1;
      var c = a.count.value === 0;
      c && ut(a);
    }, qt = (a, c, h) => {
      if (c === h) return a;
      if (h.baseClass === void 0) return null;
      var p = qt(a, c, h.baseClass);
      return p === null ? null : h.downcast(p);
    }, At = {}, Yt = {}, Gt = (a, c) => {
      for (c === void 0 && pt("ptr should not be undefined"); a.baseClass; ) c = a.upcast(c), a = a.baseClass;
      return c;
    }, Rn = (a, c) => (c = Gt(a, c), Yt[c]), ln = class extends Error {
      constructor(c) {
        super(c), this.name = "InternalError";
      }
    }, Pn = (a) => {
      throw new ln(a);
    }, Zn = (a, c) => {
      (!c.ptrType || !c.ptr) && Pn("makeClassHandle requires ptr and ptrType");
      var h = !!c.smartPtrType, p = !!c.smartPtr;
      return h !== p && Pn("Both smartPtrType and smartPtr must be specified"), c.count = {
        value: 1
      }, ar(Object.create(a, {
        $$: {
          value: c,
          writable: true
        }
      }));
    };
    function Wi(a) {
      var c = this.getPointee(a);
      if (!c) return this.destructor(a), null;
      var h = Rn(this.registeredClass, c);
      if (h !== void 0) {
        if (h.$$.count.value === 0) return h.$$.ptr = c, h.$$.smartPtr = a, h.clone();
        var p = h.clone();
        return this.destructor(a), p;
      }
      function w() {
        return this.isSmartPointer ? Zn(this.registeredClass.instancePrototype, {
          ptrType: this.pointeeType,
          ptr: c,
          smartPtrType: this,
          smartPtr: a
        }) : Zn(this.registeredClass.instancePrototype, {
          ptrType: this,
          ptr: a
        });
      }
      var P = this.registeredClass.getActualType(c), O = At[P];
      if (!O) return w.call(this);
      var B;
      this.isConst ? B = O.constPointerType : B = O.pointerType;
      var H = qt(c, this.registeredClass, B.registeredClass);
      return H === null ? w.call(this) : this.isSmartPointer ? Zn(B.registeredClass.instancePrototype, {
        ptrType: B,
        ptr: H,
        smartPtrType: this,
        smartPtr: a
      }) : Zn(B.registeredClass.instancePrototype, {
        ptrType: B,
        ptr: H
      });
    }
    var ar = (a) => globalThis.FinalizationRegistry ? (ge = new FinalizationRegistry((c) => {
      console.warn(c.leakWarning), st(c.$$);
    }), ar = (c) => {
      var h = c.$$, p = !!h.smartPtr;
      if (p) {
        var w = {
          $$: h
        }, P = h.ptrType.registeredClass, O = new Error(`Embind found a leaked C++ instance ${P.name} <${Ke(h.ptr)}>.
We'll free it automatically in this case, but this functionality is not reliable across various environments.
Make sure to invoke .delete() manually once you're done with the instance instead.
Originally allocated`);
        "captureStackTrace" in Error && Error.captureStackTrace(O, Wi), w.leakWarning = O.stack.replace(/^Error: /, ""), ge.register(c, w, c);
      }
      return c;
    }, Ae = (c) => ge.unregister(c), ar(a)) : (ar = (c) => c, a), ca = () => {
      let a = vs.prototype;
      Object.assign(a, {
        isAliasOf(h) {
          if (!(this instanceof vs) || !(h instanceof vs)) return false;
          var p = this.$$.ptrType.registeredClass, w = this.$$.ptr;
          h.$$ = h.$$;
          for (var P = h.$$.ptrType.registeredClass, O = h.$$.ptr; p.baseClass; ) w = p.upcast(w), p = p.baseClass;
          for (; P.baseClass; ) O = P.upcast(O), P = P.baseClass;
          return p === P && w === O;
        },
        clone() {
          if (this.$$.ptr || V(this), this.$$.preservePointerOnDelete) return this.$$.count.value += 1, this;
          var h = ar(Object.create(Object.getPrototypeOf(this), {
            $$: {
              value: N(this.$$)
            }
          }));
          return h.$$.count.value += 1, h.$$.deleteScheduled = false, h;
        },
        delete() {
          this.$$.ptr || V(this), this.$$.deleteScheduled && !this.$$.preservePointerOnDelete && pt("Object already scheduled for deletion"), Ae(this), st(this.$$), this.$$.preservePointerOnDelete || (this.$$.smartPtr = void 0, this.$$.ptr = void 0);
        },
        isDeleted() {
          return !this.$$.ptr;
        },
        deleteLater() {
          return this.$$.ptr || V(this), this.$$.deleteScheduled && !this.$$.preservePointerOnDelete && pt("Object already scheduled for deletion"), this.$$.deleteScheduled = true, this;
        }
      });
      const c = Symbol.dispose;
      c && (a[c] = a.delete);
    };
    function vs() {
    }
    var zi = (a, c) => Object.defineProperty(c, "name", {
      value: a
    }), Xc = (a, c, h) => {
      if (a[c].overloadTable === void 0) {
        var p = a[c];
        a[c] = function(...w) {
          return a[c].overloadTable.hasOwnProperty(w.length) || pt(`Function '${h}' called with an invalid number of arguments (${w.length}) - expects one of (${a[c].overloadTable})!`), a[c].overloadTable[w.length].apply(this, w);
        }, a[c].overloadTable = [], a[c].overloadTable[p.argCount] = p;
      }
    }, Ks = (a, c, h) => {
      t.hasOwnProperty(a) ? ((h === void 0 || t[a].overloadTable !== void 0 && t[a].overloadTable[h] !== void 0) && pt(`Cannot register public name '${a}' twice`), Xc(t, a, a), t[a].overloadTable.hasOwnProperty(h) && pt(`Cannot register multiple overloads of a function with the same number of arguments (${h})!`), t[a].overloadTable[h] = c) : (t[a] = c, t[a].argCount = h);
    }, Hf = 48, jf = 57, Vf = (a) => {
      E(typeof a == "string"), a = a.replace(/[^a-zA-Z0-9_]/g, "$");
      var c = a.charCodeAt(0);
      return c >= Hf && c <= jf ? `_${a}` : a;
    };
    function qf(a, c, h, p, w, P, O, B) {
      this.name = a, this.constructor = c, this.instancePrototype = h, this.rawDestructor = p, this.baseClass = w, this.getActualType = P, this.upcast = O, this.downcast = B, this.pureVirtualFunctions = [];
    }
    var Hi = (a, c, h) => {
      for (; c !== h; ) c.upcast || pt(`Expected null or instance of ${h.name}, got an instance of ${c.name}`), a = c.upcast(a), c = c.baseClass;
      return a;
    };
    function Yf(a, c) {
      if (c === null) return this.isReference && pt(`null is not a valid ${this.name}`), 0;
      c.$$ || pt(`Cannot pass "${Qn(c)}" as a ${this.name}`), c.$$.ptr || pt(`Cannot pass deleted object as a pointer of type ${this.name}`);
      var h = c.$$.ptrType.registeredClass, p = Hi(c.$$.ptr, h, this.registeredClass);
      return p;
    }
    function Gf(a, c) {
      var h;
      if (c === null) return this.isReference && pt(`null is not a valid ${this.name}`), this.isSmartPointer ? (h = this.rawConstructor(), a !== null && a.push(this.rawDestructor, h), h) : 0;
      (!c || !c.$$) && pt(`Cannot pass "${Qn(c)}" as a ${this.name}`), c.$$.ptr || pt(`Cannot pass deleted object as a pointer of type ${this.name}`), !this.isConst && c.$$.ptrType.isConst && pt(`Cannot convert argument of type ${c.$$.smartPtrType ? c.$$.smartPtrType.name : c.$$.ptrType.name} to parameter type ${this.name}`);
      var p = c.$$.ptrType.registeredClass;
      if (h = Hi(c.$$.ptr, p, this.registeredClass), this.isSmartPointer) switch (c.$$.smartPtr === void 0 && pt("Passing raw pointer to smart pointer is illegal"), this.sharingPolicy) {
        case 0:
          c.$$.smartPtrType === this ? h = c.$$.smartPtr : pt(`Cannot convert argument of type ${c.$$.smartPtrType ? c.$$.smartPtrType.name : c.$$.ptrType.name} to parameter type ${this.name}`);
          break;
        case 1:
          h = c.$$.smartPtr;
          break;
        case 2:
          if (c.$$.smartPtrType === this) h = c.$$.smartPtr;
          else {
            var w = c.clone();
            h = this.rawShare(h, er.toHandle(() => w.delete())), a !== null && a.push(this.rawDestructor, h);
          }
          break;
        default:
          pt("Unsupported sharing policy");
      }
      return h;
    }
    function Xf(a, c) {
      if (c === null) return this.isReference && pt(`null is not a valid ${this.name}`), 0;
      c.$$ || pt(`Cannot pass "${Qn(c)}" as a ${this.name}`), c.$$.ptr || pt(`Cannot pass deleted object as a pointer of type ${this.name}`), c.$$.ptrType.isConst && pt(`Cannot convert argument of type ${c.$$.ptrType.name} to parameter type ${this.name}`);
      var h = c.$$.ptrType.registeredClass, p = Hi(c.$$.ptr, h, this.registeredClass);
      return p;
    }
    function ji(a) {
      return this.fromWireType(J[a >> 2]);
    }
    var Kf = () => {
      Object.assign(Vi.prototype, {
        getPointee(a) {
          return this.rawGetPointee && (a = this.rawGetPointee(a)), a;
        },
        destructor(a) {
          var _a3;
          (_a3 = this.rawDestructor) == null ? void 0 : _a3.call(this, a);
        },
        readValueFromPointer: ji,
        fromWireType: Wi
      });
    };
    function Vi(a, c, h, p, w, P, O, B, H, ke, Le) {
      this.name = a, this.registeredClass = c, this.isReference = h, this.isConst = p, this.isSmartPointer = w, this.pointeeType = P, this.sharingPolicy = O, this.rawGetPointee = B, this.rawConstructor = H, this.rawShare = ke, this.rawDestructor = Le, !w && c.baseClass === void 0 ? p ? (this.toWireType = Yf, this.destructorFunction = null) : (this.toWireType = Xf, this.destructorFunction = null) : this.toWireType = Gf;
    }
    var Kc = (a, c, h) => {
      t.hasOwnProperty(a) || Pn("Replacing nonexistent public symbol"), t[a].overloadTable !== void 0 && h !== void 0 ? t[a].overloadTable[h] = c : (t[a] = c, t[a].argCount = h);
    }, Jc = [], Jf = (a) => {
      var c = Jc[a];
      return c || (Jc[a] = c = ba.get(a)), E(ba.get(a) == c, "JavaScript-side Wasm function table mirror is out of date!"), c;
    }, Sr = (a, c, h = false) => {
      E(!h, "Async bindings are only supported with JSPI."), a = tn(a);
      function p() {
        var P = Jf(c);
        return P;
      }
      var w = p();
      return typeof w != "function" && pt(`unknown function pointer with signature ${a}: ${c}`), w;
    };
    class Qf extends Error {
    }
    var Qc = (a) => {
      var c = lu(a), h = tn(c);
      return Fr(c), h;
    }, gs = (a, c) => {
      var h = [], p = {};
      function w(P) {
        if (!p[P] && !Nn[P]) {
          if (Or[P]) {
            Or[P].forEach(w);
            return;
          }
          h.push(P), p[P] = true;
        }
      }
      throw c.forEach(w), new Qf(`${a}: ` + h.map(Qc).join([
        ", "
      ]));
    }, xr = (a, c, h) => {
      a.forEach((B) => Or[B] = c);
      function p(B) {
        var H = h(B);
        H.length !== a.length && Pn("Mismatched type converter count");
        for (var ke = 0; ke < a.length; ++ke) Tn(a[ke], H[ke]);
      }
      var w = new Array(c.length), P = [], O = 0;
      for (let [B, H] of c.entries()) Nn.hasOwnProperty(H) ? w[B] = Nn[H] : (P.push(H), Jn.hasOwnProperty(H) || (Jn[H] = []), Jn[H].push(() => {
        w[B] = Nn[H], ++O, O === P.length && p(w);
      }));
      P.length === 0 && p(w);
    }, Zf = (a, c, h, p, w, P, O, B, H, ke, Le, je, He) => {
      Le = tn(Le), P = Sr(w, P), B && (B = Sr(O, B)), ke && (ke = Sr(H, ke)), He = Sr(je, He);
      var Oe = Vf(Le);
      Ks(Oe, function() {
        gs(`Cannot construct ${Le} due to unbound types`, [
          p
        ]);
      }), xr([
        a,
        c,
        h
      ], p ? [
        p
      ] : [], (it) => {
        var _a3;
        it = it[0];
        var _t3, Wt;
        p ? (_t3 = it.registeredClass, Wt = _t3.instancePrototype) : Wt = vs.prototype;
        var Bt = zi(Le, function(...bs) {
          if (Object.getPrototypeOf(this) !== Xt) throw new gr(`Use 'new' to construct ${Le}`);
          if (on.constructor_body === void 0) throw new gr(`${Le} has no accessible constructor`);
          var Js = on.constructor_body[bs.length];
          if (Js === void 0) throw new gr(`Tried to invoke ctor of ${Le} with invalid number of parameters (${bs.length}) - expected (${Object.keys(on.constructor_body).toString()}) parameters instead!`);
          return Js.apply(this, bs);
        }), Xt = Object.create(Wt, {
          constructor: {
            value: Bt
          }
        });
        Bt.prototype = Xt;
        var on = new qf(Le, Bt, Xt, He, _t3, P, B, ke);
        on.baseClass && ((_a3 = on.baseClass).__derivedClasses ?? (_a3.__derivedClasses = []), on.baseClass.__derivedClasses.push(on));
        var kn = new Vi(Le, on, true, false, false), Wn = new Vi(Le + "*", on, false, false, false), cn = new Vi(Le + " const*", on, false, true, false);
        return At[a] = {
          pointerType: Wn,
          constPointerType: cn
        }, Kc(Oe, Bt), [
          kn,
          Wn,
          cn
        ];
      });
    }, ua = (a, c) => {
      for (var h = [], p = 0; p < a; p++) h.push(J[c + p * 4 >> 2]);
      return h;
    }, da = (a) => {
      for (; a.length; ) {
        var c = a.pop(), h = a.pop();
        h(c);
      }
    };
    function Zc(a) {
      for (var c = 1; c < a.length; ++c) if (a[c] !== null && a[c].destructorFunction === void 0) return true;
      return false;
    }
    function ep(a, c, h, p, w) {
      if (a < c || a > h) {
        var P = c == h ? c : `${c} to ${h}`;
        w(`function ${p} called with ${a} arguments, expected ${P}`);
      }
    }
    function tp(a, c, h, p) {
      var w = Zc(a), P = a.length - 2, O = [], B = [
        "fn"
      ];
      c && B.push("thisWired");
      for (var H = 0; H < P; ++H) O.push(`arg${H}`), B.push(`arg${H}Wired`);
      O = O.join(","), B = B.join(",");
      var ke = `return function (${O}) {
`;
      ke += `checkArgCount(arguments.length, minArgs, maxArgs, humanName, throwBindingError);
`, w && (ke += `var destructors = [];
`);
      var Le = w ? "destructors" : "null", je = [
        "humanName",
        "throwBindingError",
        "invoker",
        "fn",
        "runDestructors",
        "fromRetWire",
        "toClassParamWire"
      ];
      c && (ke += `var thisWired = toClassParamWire(${Le}, this);
`);
      for (var H = 0; H < P; ++H) {
        var He = `toArg${H}Wire`;
        ke += `var arg${H}Wired = ${He}(${Le}, arg${H});
`, je.push(He);
      }
      if (ke += (h || p ? "var rv = " : "") + `invoker(${B});
`, w) ke += `runDestructors(destructors);
`;
      else for (var H = c ? 1 : 2; H < a.length; ++H) {
        var Oe = H === 1 ? "thisWired" : "arg" + (H - 2) + "Wired";
        a[H].destructorFunction !== null && (ke += `${Oe}_dtor(${Oe});
`, je.push(`${Oe}_dtor`));
      }
      return h && (ke += `var ret = fromRetWire(rv);
return ret;
`), ke += `}
`, je.push("checkArgCount", "minArgs", "maxArgs"), ke = `if (arguments.length !== ${je.length}){ throw new Error(humanName + "Expected ${je.length} closure arguments " + arguments.length + " given."); }
${ke}`, new Function(je, ke);
    }
    function np(a) {
      for (var c = a.length - 2, h = a.length - 1; h >= 2 && a[h].optional; --h) c--;
      return c;
    }
    function ha(a, c, h, p, w, P) {
      var O = c.length;
      O < 2 && pt("argTypes array size mismatch! Must at least get return value and 'this' types!"), E(!P, "Async bindings are only supported with JSPI.");
      for (var B = c[1] !== null && h !== null, H = Zc(c), ke = !c[0].isVoid, Le = O - 2, je = np(c), He = c[0], Oe = c[1], it = [
        a,
        pt,
        p,
        w,
        da,
        He.fromWireType.bind(He),
        Oe == null ? void 0 : Oe.toWireType.bind(Oe)
      ], _t3 = 2; _t3 < O; ++_t3) {
        var Wt = c[_t3];
        it.push(Wt.toWireType.bind(Wt));
      }
      if (!H) for (var _t3 = B ? 1 : 2; _t3 < c.length; ++_t3) c[_t3].destructorFunction !== null && it.push(c[_t3].destructorFunction);
      it.push(ep, je, Le);
      var Xt = tp(c, B, ke, P)(...it);
      return zi(a, Xt);
    }
    var rp = (a, c, h, p, w, P) => {
      E(c > 0);
      var O = ua(c, h);
      w = Sr(p, w), xr([], [
        a
      ], (B) => {
        B = B[0];
        var H = `constructor ${B.name}`;
        if (B.registeredClass.constructor_body === void 0 && (B.registeredClass.constructor_body = []), B.registeredClass.constructor_body[c - 1] !== void 0) throw new gr(`Cannot register multiple constructors with identical number of parameters (${c - 1}) for class '${B.name}'! Overload resolution is currently only performed using the parameter count, not actual type info!`);
        return B.registeredClass.constructor_body[c - 1] = () => {
          gs(`Cannot construct ${B.name} due to unbound types`, O);
        }, xr([], O, (ke) => (ke.splice(1, 0, null), B.registeredClass.constructor_body[c - 1] = ha(H, ke, null, w, P), [])), [];
      });
    }, eu = (a) => {
      a = a.trim();
      const c = a.indexOf("(");
      return c === -1 ? a : (E(a.endsWith(")"), "Parentheses for argument names should match."), a.slice(0, c));
    }, sp = (a, c, h, p, w, P, O, B, H, ke) => {
      var Le = ua(h, p);
      c = tn(c), c = eu(c), P = Sr(w, P, H), xr([], [
        a
      ], (je) => {
        je = je[0];
        var He = `${je.name}.${c}`;
        c.startsWith("@@") && (c = Symbol[c.substring(2)]), B && je.registeredClass.pureVirtualFunctions.push(c);
        function Oe() {
          gs(`Cannot call ${He} due to unbound types`, Le);
        }
        var it = je.registeredClass.instancePrototype, _t3 = it[c];
        return _t3 === void 0 || _t3.overloadTable === void 0 && _t3.className !== je.name && _t3.argCount === h - 2 ? (Oe.argCount = h - 2, Oe.className = je.name, it[c] = Oe) : (Xc(it, c, He), it[c].overloadTable[h - 2] = Oe), xr([], Le, (Wt) => {
          var Bt = ha(He, Wt, je, P, O, H);
          return it[c].overloadTable === void 0 ? (Bt.argCount = h - 2, it[c] = Bt) : it[c].overloadTable[h - 2] = Bt, [];
        }), [];
      });
    }, tu = (a, c, h) => (a instanceof Object || pt(`${h} with invalid "this": ${a}`), a instanceof c.registeredClass.constructor || pt(`${h} incompatible with "this" of type ${a.constructor.name}`), a.$$.ptr || pt(`cannot call emscripten binding method ${h} on deleted object`), Hi(a.$$.ptr, a.$$.ptrType.registeredClass, c.registeredClass)), ip = (a, c, h, p, w, P, O, B, H, ke) => {
      c = tn(c), w = Sr(p, w), xr([], [
        a
      ], (Le) => {
        Le = Le[0];
        var je = `${Le.name}.${c}`, He = {
          get() {
            gs(`Cannot access ${je} due to unbound types`, [
              h,
              O
            ]);
          },
          enumerable: true,
          configurable: true
        };
        return H ? He.set = () => gs(`Cannot access ${je} due to unbound types`, [
          h,
          O
        ]) : He.set = (Oe) => pt(je + " is a read-only property"), Object.defineProperty(Le.registeredClass.instancePrototype, c, He), xr([], H ? [
          h,
          O
        ] : [
          h
        ], (Oe) => {
          var it = Oe[0], _t3 = {
            get() {
              var Bt = tu(this, Le, je + " getter");
              return it.fromWireType(w(P, Bt));
            },
            enumerable: true
          };
          if (H) {
            H = Sr(B, H);
            var Wt = Oe[1];
            _t3.set = function(Bt) {
              var Xt = tu(this, Le, je + " setter"), on = [];
              H(ke, Xt, Wt.toWireType(on, Bt)), da(on);
            };
          }
          return Object.defineProperty(Le.registeredClass.instancePrototype, c, _t3), [];
        }), [];
      });
    }, op = (a, c, h) => {
      a = tn(a), xr([], [
        c
      ], (p) => (p = p[0], t[a] = p.fromWireType(h), []));
    }, nu = [], lr = [
      0,
      1,
      ,
      1,
      null,
      1,
      true,
      1,
      false,
      1
    ], fa = (a) => {
      a > 9 && --lr[a + 1] === 0 && (E(lr[a] !== void 0, "Decref for unallocated handle."), lr[a], lr[a] = void 0, nu.push(a));
    }, er = {
      toValue: (a) => (a || pt(`Cannot use deleted val. handle = ${a}`), E(a === 2 || lr[a] !== void 0 && a % 2 === 0, `invalid handle: ${a}`), lr[a]),
      toHandle: (a) => {
        switch (a) {
          case void 0:
            return 2;
          case null:
            return 4;
          case true:
            return 6;
          case false:
            return 8;
          default: {
            const c = nu.pop() || lr.length;
            return lr[c] = a, lr[c + 1] = 1, c;
          }
        }
      }
    }, ap = {
      name: "emscripten::val",
      fromWireType: (a) => {
        var c = er.toValue(a);
        return fa(a), c;
      },
      toWireType: (a, c) => er.toHandle(c),
      readValueFromPointer: ji,
      destructorFunction: null
    }, lp = (a) => Tn(a, ap), pa = (a, c, h) => {
      switch (c) {
        case 1:
          return h ? function(p) {
            return this.fromWireType(Be[p]);
          } : function(p) {
            return this.fromWireType(We[p]);
          };
        case 2:
          return h ? function(p) {
            return this.fromWireType(ae[p >> 1]);
          } : function(p) {
            return this.fromWireType(we[p >> 1]);
          };
        case 4:
          return h ? function(p) {
            return this.fromWireType(G[p >> 2]);
          } : function(p) {
            return this.fromWireType(J[p >> 2]);
          };
        default:
          throw new TypeError(`invalid integer width (${c}): ${a}`);
      }
    };
    function cp(a) {
      return a === 0 ? "object" : a === 1 ? "number" : "string";
    }
    var up = (a, c, h, p, w) => {
      c = tn(c);
      const P = cp(w);
      switch (P) {
        case "object": {
          let ke = function() {
          };
          ke.values = {}, Tn(a, {
            name: c,
            constructor: ke,
            valueType: P,
            fromWireType: function(Le) {
              return this.constructor.values[Le];
            },
            toWireType: (Le, je) => je.value,
            readValueFromPointer: pa(c, h, p),
            destructorFunction: null
          }), Ks(c, ke);
          break;
        }
        case "number": {
          var O = {};
          Tn(a, {
            name: c,
            keysMap: O,
            valueType: P,
            fromWireType: (ke) => ke,
            toWireType: (ke, Le) => Le,
            readValueFromPointer: pa(c, h, p),
            destructorFunction: null
          }), Ks(c, O), delete t[c].argCount;
          break;
        }
        case "string": {
          var B = {}, H = {}, O = {};
          Tn(a, {
            name: c,
            valuesMap: B,
            reverseMap: H,
            keysMap: O,
            valueType: P,
            fromWireType: function(Le) {
              return this.reverseMap[Le];
            },
            toWireType: function(Le, je) {
              return this.valuesMap[je];
            },
            readValueFromPointer: pa(c, h, p),
            destructorFunction: null
          }), Ks(c, O), delete t[c].argCount;
          break;
        }
      }
    }, ru = (a, c) => {
      var h = Nn[a];
      return h === void 0 && pt(`${c} has unknown type ${Qc(a)}`), h;
    }, dp = (a, c, h) => {
      var p = ru(a, "enum");
      switch (c = tn(c), p.valueType) {
        case "object": {
          var w = p.constructor, P = Object.create(p.constructor.prototype, {
            value: {
              value: h
            },
            constructor: {
              value: zi(`${p.name}_${c}`, function() {
              })
            }
          });
          w.values[h] = P, w[c] = P;
          break;
        }
        case "number": {
          p.keysMap[c] = h;
          break;
        }
        case "string": {
          p.valuesMap[c] = h, p.reverseMap[h] = c, p.keysMap[c] = c;
          break;
        }
      }
    }, hp = (a, c) => {
      switch (c) {
        case 4:
          return function(h) {
            return this.fromWireType(dt[h >> 2]);
          };
        case 8:
          return function(h) {
            return this.fromWireType(se[h >> 3]);
          };
        default:
          throw new TypeError(`invalid float width (${c}): ${a}`);
      }
    }, fp = (a, c, h) => {
      c = tn(c), Tn(a, {
        name: c,
        fromWireType: (p) => p,
        toWireType: (p, w) => {
          if (typeof w != "number" && typeof w != "boolean") throw new TypeError(`Cannot convert ${Qn(w)} to ${c}`);
          return w;
        },
        readValueFromPointer: hp(c, h),
        destructorFunction: null
      });
    }, pp = (a, c, h, p, w, P, O, B) => {
      var H = ua(c, h);
      a = tn(a), a = eu(a), w = Sr(p, w, O), Ks(a, function() {
        gs(`Cannot call ${a} due to unbound types`, H);
      }, c - 1), xr([], H, (ke) => {
        var Le = [
          ke[0],
          null
        ].concat(ke.slice(1));
        return Kc(a, ha(a, Le, null, w, P, O), c - 1), [];
      });
    }, mp = (a, c, h, p, w) => {
      c = tn(c);
      const P = p === 0;
      let O = (H) => H;
      if (P) {
        var B = 32 - 8 * h;
        O = (H) => H << B >>> B, w = O(w);
      }
      Tn(a, {
        name: c,
        fromWireType: O,
        toWireType: (H, ke) => {
          if (typeof ke != "number" && typeof ke != "boolean") throw new TypeError(`Cannot convert "${Qn(ke)}" to ${c}`);
          return kr(c, ke, p, w), ke;
        },
        readValueFromPointer: Kr(c, h, p !== 0),
        destructorFunction: null
      });
    }, vp = (a, c, h) => {
      var p = [
        Int8Array,
        Uint8Array,
        Int16Array,
        Uint16Array,
        Int32Array,
        Uint32Array,
        Float32Array,
        Float64Array,
        BigInt64Array,
        BigUint64Array
      ], w = p[c];
      function P(O) {
        var B = J[O >> 2], H = J[O + 4 >> 2];
        return new w(Be.buffer, H, B);
      }
      h = tn(h), Tn(a, {
        name: h,
        fromWireType: P,
        readValueFromPointer: P
      }, {
        ignoreDuplicateRegistrations: true
      });
    }, gp = (a, c, h) => (E(typeof h == "number", "stringToUTF8(str, outPtr, maxBytesToWrite) is missing the third parameter that specifies the length of the output buffer!"), Ot(a, We, c, h)), yp = (a, c) => {
      c = tn(c), Tn(a, {
        name: c,
        fromWireType(h) {
          var p = J[h >> 2], w = h + 4, P;
          return P = Qe(w, p, true), Fr(h), P;
        },
        toWireType(h, p) {
          p instanceof ArrayBuffer && (p = new Uint8Array(p));
          var w, P = typeof p == "string";
          P || ArrayBuffer.isView(p) && p.BYTES_PER_ELEMENT == 1 || pt("Cannot pass non-string to std::string"), P ? w = vt(p) : w = p.length;
          var O = va(4 + w + 1), B = O + 4;
          return J[O >> 2] = w, P ? gp(p, B, w + 1) : We.set(p, B), h !== null && h.push(Fr, O), O;
        },
        readValueFromPointer: ji,
        destructorFunction(h) {
          Fr(h);
        }
      });
    }, su = globalThis.TextDecoder ? new TextDecoder("utf-16le") : void 0, bp = (a, c, h) => {
      E(a % 2 == 0, "Pointer passed to UTF16ToString must be aligned to two bytes!");
      var p = a >> 1, w = Te(we, p, c / 2, h);
      if (w - p > 16 && su) return su.decode(we.subarray(p, w));
      for (var P = "", O = p; O < w; ++O) {
        var B = we[O];
        P += String.fromCharCode(B);
      }
      return P;
    }, wp = (a, c, h) => {
      if (E(c % 2 == 0, "Pointer passed to stringToUTF16 must be aligned to two bytes!"), E(typeof h == "number", "stringToUTF16(str, outPtr, maxBytesToWrite) is missing the third parameter that specifies the length of the output buffer!"), h ?? (h = 2147483647), h < 2) return 0;
      h -= 2;
      for (var p = c, w = h < a.length * 2 ? h / 2 : a.length, P = 0; P < w; ++P) {
        var O = a.charCodeAt(P);
        ae[c >> 1] = O, c += 2;
      }
      return ae[c >> 1] = 0, c - p;
    }, _p = (a) => a.length * 2, kp = (a, c, h) => {
      E(a % 4 == 0, "Pointer passed to UTF32ToString must be aligned to four bytes!");
      for (var p = "", w = a >> 2, P = 0; !(P >= c / 4); P++) {
        var O = J[w + P];
        if (!O && !h) break;
        p += String.fromCodePoint(O);
      }
      return p;
    }, Sp = (a, c, h) => {
      if (E(c % 4 == 0, "Pointer passed to stringToUTF32 must be aligned to four bytes!"), E(typeof h == "number", "stringToUTF32(str, outPtr, maxBytesToWrite) is missing the third parameter that specifies the length of the output buffer!"), h ?? (h = 2147483647), h < 4) return 0;
      for (var p = c, w = p + h - 4, P = 0; P < a.length; ++P) {
        var O = a.codePointAt(P);
        if (O > 65535 && P++, G[c >> 2] = O, c += 4, c + 4 > w) break;
      }
      return G[c >> 2] = 0, c - p;
    }, xp = (a) => {
      for (var c = 0, h = 0; h < a.length; ++h) {
        var p = a.codePointAt(h);
        p > 65535 && h++, c += 4;
      }
      return c;
    }, Tp = (a, c, h) => {
      h = tn(h);
      var p, w, P;
      c === 2 ? (p = bp, w = wp, P = _p) : (E(c === 4, "only 2-byte and 4-byte strings are currently supported"), p = kp, w = Sp, P = xp), Tn(a, {
        name: h,
        fromWireType: (O) => {
          var B = J[O >> 2], H = p(O + 4, B * c, true);
          return Fr(O), H;
        },
        toWireType: (O, B) => {
          typeof B != "string" && pt(`Cannot pass non-string to C++ string type ${h}`);
          var H = P(B), ke = va(4 + H + c);
          return J[ke >> 2] = H / c, w(B, ke + 4, H + c), O !== null && O.push(Fr, ke), ke;
        },
        readValueFromPointer: ji,
        destructorFunction(O) {
          Fr(O);
        }
      });
    }, Ep = (a, c) => {
      c = tn(c), Tn(a, {
        isVoid: true,
        name: c,
        fromWireType: () => {
        },
        toWireType: (h, p) => {
        }
      });
    }, ma = [], Ap = (a) => {
      var c = ma.length;
      return ma.push(a), c;
    }, Mp = (a, c) => {
      for (var h = new Array(a), p = 0; p < a; ++p) h[p] = ru(J[c + p * 4 >> 2], `parameter ${p}`);
      return h;
    }, Pp = (a, c, h) => {
      var p = [], w = a(p, h);
      return p.length && (J[c >> 2] = er.toHandle(p)), w;
    }, Cp = {}, iu = (a) => {
      var c = Cp[a];
      return c === void 0 ? tn(a) : c;
    }, Rp = (a, c, h) => {
      var p = 8, [w, ...P] = Mp(a, c), O = w.toWireType.bind(w), B = P.map((Oe) => Oe.readValueFromPointer.bind(Oe));
      a--;
      var H = {
        toValue: er.toValue
      }, ke = B.map((Oe, it) => {
        var _t3 = `argFromPtr${it}`;
        return H[_t3] = Oe, `${_t3}(args${it ? "+" + it * p : ""})`;
      }), Le;
      switch (h) {
        case 0:
          Le = "toValue(handle)";
          break;
        case 2:
          Le = "new (toValue(handle))";
          break;
        case 3:
          Le = "";
          break;
        case 1:
          H.getStringOrSymbol = iu, Le = "toValue(handle)[getStringOrSymbol(methodName)]";
          break;
      }
      Le += `(${ke})`, w.isVoid || (H.toReturnWire = O, H.emval_returnValue = Pp, Le = `return emval_returnValue(toReturnWire, destructorsRef, ${Le})`), Le = `return function (handle, methodName, destructorsRef, args) {
${Le}
}`;
      var je = new Function(Object.keys(H), Le)(...Object.values(H)), He = `methodCaller<(${P.map((Oe) => Oe.name)}) => ${w.name}>`;
      return Ap(zi(He, je));
    }, Lp = (a) => {
      a > 9 && (lr[a + 1] += 1);
    }, Ip = (a, c, h, p, w) => ma[a](c, h, p, w), Op = () => er.toHandle([]), Fp = (a) => er.toHandle(iu(a)), Np = () => er.toHandle({}), Dp = (a) => {
      var c = er.toValue(a);
      da(c), fa(a);
    }, Bp = (a, c, h) => {
      a = er.toValue(a), c = er.toValue(c), h = er.toValue(h), a[c] = h;
    }, $p = () => Date.now(), Up = () => 2147483648, Wp = (a, c) => (E(c, "alignment argument is required"), Math.ceil(a / c) * c), zp = (a) => {
      var c = qi.buffer.byteLength, h = (a - c + 65535) / 65536 | 0;
      try {
        return qi.grow(h), Y(), 1;
      } catch (p) {
        L(`growMemory: Attempted to grow heap from ${c} bytes to ${a} bytes, but got error: ${p}`);
      }
    }, Hp = (a) => {
      var c = We.length;
      a >>>= 0, E(a > c);
      var h = Up();
      if (a > h) return L(`Cannot enlarge memory, requested ${a} bytes, but the limit is ${h} bytes!`), false;
      for (var p = 1; p <= 4; p *= 2) {
        var w = c * (1 + 0.2 / p);
        w = Math.min(w, a + 100663296);
        var P = Math.min(h, Wp(Math.max(a, w), 65536)), O = zp(P);
        if (O) return true;
      }
      return L(`Failed to grow the heap from ${c} bytes to ${P} bytes, not enough memory!`), false;
    }, ou = 0, au = () => Ve || ou > 0, jp = (a) => {
      var _a3;
      au() || ((_a3 = t.onExit) == null ? void 0 : _a3.call(t, a), C = true), f(a, new U(a));
    }, Vp = (a, c) => {
      if (dm(), au() && !c) {
        var h = `program exited (with status: ${a}), but keepRuntimeAlive() is set (counter=${ou}) due to an async operation, so halting execution but not exiting the runtime or preventing further async execution (you can use emscripten_force_exit, if you want to force a true shutdown)`;
        Q == null ? void 0 : Q(h), L(h);
      }
      jp(a);
    }, qp = Vp;
    function Yp(a) {
      try {
        var c = Dt.getStreamFromFD(a);
        return b.close(c), 0;
      } catch (h) {
        if (typeof b > "u" || h.name !== "ErrnoError") throw h;
        return h.errno;
      }
    }
    var Gp = (a, c, h, p) => {
      for (var w = 0, P = 0; P < h; P++) {
        var O = J[c >> 2], B = J[c + 4 >> 2];
        c += 8;
        var H = b.read(a, Be, O, B, p);
        if (H < 0) return -1;
        if (w += H, H < B) break;
      }
      return w;
    };
    function Xp(a, c, h, p) {
      try {
        var w = Dt.getStreamFromFD(a), P = Gp(w, c, h);
        return J[p >> 2] = P, 0;
      } catch (O) {
        if (typeof b > "u" || O.name !== "ErrnoError") throw O;
        return O.errno;
      }
    }
    var Kp = 9007199254740992, Jp = -9007199254740992, Qp = (a) => a < Jp || a > Kp ? NaN : Number(a);
    function Zp(a, c, h, p) {
      c = Qp(c);
      try {
        if (isNaN(c)) return 61;
        var w = Dt.getStreamFromFD(a);
        return b.llseek(w, c, h), De[p >> 3] = BigInt(w.position), w.getdents && c === 0 && h === 0 && (w.getdents = null), 0;
      } catch (P) {
        if (typeof b > "u" || P.name !== "ErrnoError") throw P;
        return P.errno;
      }
    }
    var em = (a, c, h, p) => {
      for (var w = 0, P = 0; P < h; P++) {
        var O = J[c >> 2], B = J[c + 4 >> 2];
        c += 8;
        var H = b.write(a, Be, O, B, p);
        if (H < 0) return -1;
        if (w += H, H < B) break;
      }
      return w;
    };
    function tm(a, c, h, p) {
      try {
        var w = Dt.getStreamFromFD(a), P = em(w, c, h);
        return J[p >> 2] = P, 0;
      } catch (O) {
        if (typeof b > "u" || O.name !== "ErrnoError") throw O;
        return O.errno;
      }
    }
    var nm = (...a) => b.createPath(...a), rm = (...a) => b.unlink(...a), sm = (...a) => b.createLazyFile(...a), im = (...a) => b.createDevice(...a);
    b.createPreloadedFile = xn, b.preloadFile = Nt, b.staticInit(), ca(), Kf(), E(lr.length === 5 * 2);
    {
      if (t.noExitRuntime && (Ve = t.noExitRuntime), t.preloadPlugins && (Ft = t.preloadPlugins), t.print && (A = t.print), t.printErr && (L = t.printErr), t.wasmBinary && (S = t.wasmBinary), lm(), t.arguments && t.arguments, t.thisProgram && t.thisProgram, E(typeof t.memoryInitializerPrefixURL > "u", "Module.memoryInitializerPrefixURL option was removed, use Module.locateFile instead"), E(typeof t.pthreadMainPrefixURL > "u", "Module.pthreadMainPrefixURL option was removed, use Module.locateFile instead"), E(typeof t.cdInitializerPrefixURL > "u", "Module.cdInitializerPrefixURL option was removed, use Module.locateFile instead"), E(typeof t.filePackagePrefixURL > "u", "Module.filePackagePrefixURL option was removed, use Module.locateFile instead"), E(typeof t.read > "u", "Module.read option was removed"), E(typeof t.readAsync > "u", "Module.readAsync option was removed (modify readAsync in JS)"), E(typeof t.readBinary > "u", "Module.readBinary option was removed (modify readBinary in JS)"), E(typeof t.setWindowTitle > "u", "Module.setWindowTitle option was removed (modify emscripten_set_window_title in JS)"), E(typeof t.TOTAL_MEMORY > "u", "Module.TOTAL_MEMORY has been renamed Module.INITIAL_MEMORY"), E(typeof t.ENVIRONMENT > "u", "Module.ENVIRONMENT has been deprecated. To force the environment, use the ENVIRONMENT compile-time option (for example, -sENVIRONMENT=web or -sENVIRONMENT=node)"), E(typeof t.STACK_SIZE > "u", "STACK_SIZE can no longer be set at runtime.  Use -sSTACK_SIZE at link time"), E(typeof t.wasmMemory > "u", "Use of `wasmMemory` detected.  Use -sIMPORTED_MEMORY to define wasmMemory externally"), E(typeof t.INITIAL_MEMORY > "u", "Detected runtime INITIAL_MEMORY setting.  Use -sIMPORTED_MEMORY to define wasmMemory dynamically"), t.preInit) for (typeof t.preInit == "function" && (t.preInit = [
        t.preInit
      ]); t.preInit.length > 0; ) t.preInit.shift()();
      D("preInit");
    }
    t.addRunDependency = Ct, t.removeRunDependency = rt, t.FS_preloadFile = Nt, t.FS_unlink = rm, t.FS_createPath = nm, t.FS_createDevice = im, t.FS = b, t.FS_createDataFile = qn, t.FS_createLazyFile = sm;
    var om = [
      "writeI53ToI64",
      "writeI53ToI64Clamped",
      "writeI53ToI64Signaling",
      "writeI53ToU64Clamped",
      "writeI53ToU64Signaling",
      "readI53FromI64",
      "readI53FromU64",
      "convertI32PairToI53",
      "convertI32PairToI53Checked",
      "convertU32PairToI53",
      "stackAlloc",
      "getTempRet0",
      "setTempRet0",
      "zeroMemory",
      "withStackSave",
      "inetPton4",
      "inetNtop4",
      "inetPton6",
      "inetNtop6",
      "readSockaddr",
      "writeSockaddr",
      "readEmAsmArgs",
      "jstoi_q",
      "getExecutableName",
      "autoResumeAudioContext",
      "getDynCaller",
      "dynCall",
      "handleException",
      "runtimeKeepalivePush",
      "runtimeKeepalivePop",
      "callUserCallback",
      "maybeExit",
      "asmjsMangle",
      "HandleAllocator",
      "addOnInit",
      "addOnPostCtor",
      "addOnPreMain",
      "addOnExit",
      "STACK_SIZE",
      "STACK_ALIGN",
      "POINTER_SIZE",
      "ASSERTIONS",
      "ccall",
      "cwrap",
      "convertJsFunctionToWasm",
      "getEmptyTableSlot",
      "updateTableMap",
      "getFunctionAddress",
      "addFunction",
      "removeFunction",
      "intArrayToString",
      "stringToAscii",
      "stringToNewUTF8",
      "stringToUTF8OnStack",
      "writeArrayToMemory",
      "registerKeyEventCallback",
      "maybeCStringToJsString",
      "findEventTarget",
      "getBoundingClientRect",
      "fillMouseEventData",
      "registerMouseEventCallback",
      "registerWheelEventCallback",
      "registerUiEventCallback",
      "registerFocusEventCallback",
      "fillDeviceOrientationEventData",
      "registerDeviceOrientationEventCallback",
      "fillDeviceMotionEventData",
      "registerDeviceMotionEventCallback",
      "screenOrientation",
      "fillOrientationChangeEventData",
      "registerOrientationChangeEventCallback",
      "fillFullscreenChangeEventData",
      "registerFullscreenChangeEventCallback",
      "JSEvents_requestFullscreen",
      "JSEvents_resizeCanvasForFullscreen",
      "registerRestoreOldStyle",
      "hideEverythingExceptGivenElement",
      "restoreHiddenElements",
      "setLetterbox",
      "softFullscreenResizeWebGLRenderTarget",
      "doRequestFullscreen",
      "fillPointerlockChangeEventData",
      "registerPointerlockChangeEventCallback",
      "registerPointerlockErrorEventCallback",
      "requestPointerLock",
      "fillVisibilityChangeEventData",
      "registerVisibilityChangeEventCallback",
      "registerTouchEventCallback",
      "fillGamepadEventData",
      "registerGamepadEventCallback",
      "registerBeforeUnloadEventCallback",
      "fillBatteryEventData",
      "registerBatteryEventCallback",
      "setCanvasElementSize",
      "getCanvasElementSize",
      "jsStackTrace",
      "getCallstack",
      "convertPCtoSourceLocation",
      "getEnvStrings",
      "checkWasiClock",
      "wasiRightsToMuslOFlags",
      "wasiOFlagsToMuslOFlags",
      "safeSetTimeout",
      "setImmediateWrapped",
      "safeRequestAnimationFrame",
      "clearImmediateWrapped",
      "registerPostMainLoop",
      "registerPreMainLoop",
      "getPromise",
      "makePromise",
      "idsToPromises",
      "makePromiseCallback",
      "findMatchingCatch",
      "incrementUncaughtExceptionCount",
      "decrementUncaughtExceptionCount",
      "Browser_asyncPrepareDataCounter",
      "isLeapYear",
      "ydayFromDate",
      "arraySum",
      "addDays",
      "getSocketFromFD",
      "getSocketAddress",
      "FS_mkdirTree",
      "_setNetworkCallback",
      "heapObjectForWebGLType",
      "toTypedArrayIndex",
      "webgl_enable_ANGLE_instanced_arrays",
      "webgl_enable_OES_vertex_array_object",
      "webgl_enable_WEBGL_draw_buffers",
      "webgl_enable_WEBGL_multi_draw",
      "webgl_enable_EXT_polygon_offset_clamp",
      "webgl_enable_EXT_clip_control",
      "webgl_enable_WEBGL_polygon_mode",
      "emscriptenWebGLGet",
      "computeUnpackAlignedImageSize",
      "colorChannelsInGlTextureFormat",
      "emscriptenWebGLGetTexPixelData",
      "emscriptenWebGLGetUniform",
      "webglGetUniformLocation",
      "webglPrepareUniformLocationsBeforeFirstUse",
      "webglGetLeftBracePos",
      "emscriptenWebGLGetVertexAttrib",
      "__glGetActiveAttribOrUniform",
      "writeGLArray",
      "registerWebGlEventCallback",
      "runAndAbortIfError",
      "ALLOC_NORMAL",
      "ALLOC_STACK",
      "allocate",
      "writeStringToMemory",
      "writeAsciiToMemory",
      "allocateUTF8",
      "allocateUTF8OnStack",
      "demangle",
      "stackTrace",
      "getNativeTypeSize",
      "getFunctionArgsName",
      "createJsInvokerSignature",
      "PureVirtualError",
      "registerInheritedInstance",
      "unregisterInheritedInstance",
      "getInheritedInstanceCount",
      "getLiveInheritedInstances",
      "installIndexedIterator",
      "setDelayFunction",
      "count_emval_handles"
    ];
    om.forEach(K);
    var am = [
      "run",
      "out",
      "err",
      "callMain",
      "abort",
      "wasmExports",
      "writeStackCookie",
      "checkStackCookie",
      "INT53_MAX",
      "INT53_MIN",
      "bigintToI53Checked",
      "HEAP8",
      "HEAPU8",
      "HEAP16",
      "HEAP32",
      "HEAPU32",
      "HEAPF32",
      "HEAPF64",
      "HEAP64",
      "HEAPU64",
      "stackSave",
      "stackRestore",
      "createNamedFunction",
      "ptrToString",
      "exitJS",
      "getHeapMax",
      "growMemory",
      "ENV",
      "ERRNO_CODES",
      "strError",
      "DNS",
      "Protocols",
      "Sockets",
      "timers",
      "warnOnce",
      "readEmAsmArgsArray",
      "keepRuntimeAlive",
      "asyncLoad",
      "alignMemory",
      "mmapAlloc",
      "wasmTable",
      "getUniqueRunDependency",
      "noExitRuntime",
      "addOnPreRun",
      "addOnPostRun",
      "freeTableIndexes",
      "functionsInTableMap",
      "setValue",
      "getValue",
      "PATH",
      "PATH_FS",
      "UTF8Decoder",
      "UTF8ArrayToString",
      "UTF8ToString",
      "stringToUTF8Array",
      "stringToUTF8",
      "lengthBytesUTF8",
      "intArrayFromString",
      "AsciiToString",
      "UTF16Decoder",
      "UTF16ToString",
      "stringToUTF16",
      "lengthBytesUTF16",
      "UTF32ToString",
      "stringToUTF32",
      "lengthBytesUTF32",
      "JSEvents",
      "specialHTMLTargets",
      "findCanvasEventTarget",
      "currentFullscreenStrategy",
      "restoreOldWindowedStyle",
      "UNWIND_CACHE",
      "ExitStatus",
      "doReadv",
      "doWritev",
      "initRandomFill",
      "randomFill",
      "emSetImmediate",
      "emClearImmediate_deps",
      "emClearImmediate",
      "promiseMap",
      "uncaughtExceptionCount",
      "exceptionCaught",
      "ExceptionInfo",
      "Browser",
      "requestFullscreen",
      "requestFullScreen",
      "setCanvasSize",
      "getUserMedia",
      "createContext",
      "getPreloadedImageData__data",
      "wget",
      "MONTH_DAYS_REGULAR",
      "MONTH_DAYS_LEAP",
      "MONTH_DAYS_REGULAR_CUMULATIVE",
      "MONTH_DAYS_LEAP_CUMULATIVE",
      "SYSCALLS",
      "preloadPlugins",
      "FS_createPreloadedFile",
      "FS_modeStringToFlags",
      "FS_getMode",
      "FS_fileDataToTypedArray",
      "FS_stdin_getChar_buffer",
      "FS_stdin_getChar",
      "FS_readFile",
      "FS_root",
      "FS_mounts",
      "FS_devices",
      "FS_streams",
      "FS_nextInode",
      "FS_nameTable",
      "FS_currentPath",
      "FS_initialized",
      "FS_ignorePermissions",
      "FS_filesystems",
      "FS_syncFSRequests",
      "FS_lookupPath",
      "FS_getPath",
      "FS_hashName",
      "FS_hashAddNode",
      "FS_hashRemoveNode",
      "FS_lookupNode",
      "FS_createNode",
      "FS_destroyNode",
      "FS_isRoot",
      "FS_isMountpoint",
      "FS_isFile",
      "FS_isDir",
      "FS_isLink",
      "FS_isChrdev",
      "FS_isBlkdev",
      "FS_isFIFO",
      "FS_isSocket",
      "FS_flagsToPermissionString",
      "FS_nodePermissions",
      "FS_mayLookup",
      "FS_mayCreate",
      "FS_mayDelete",
      "FS_mayOpen",
      "FS_checkOpExists",
      "FS_nextfd",
      "FS_getStreamChecked",
      "FS_getStream",
      "FS_createStream",
      "FS_closeStream",
      "FS_dupStream",
      "FS_doSetAttr",
      "FS_chrdev_stream_ops",
      "FS_major",
      "FS_minor",
      "FS_makedev",
      "FS_registerDevice",
      "FS_getDevice",
      "FS_getMounts",
      "FS_syncfs",
      "FS_mount",
      "FS_unmount",
      "FS_lookup",
      "FS_mknod",
      "FS_statfs",
      "FS_statfsStream",
      "FS_statfsNode",
      "FS_create",
      "FS_mkdir",
      "FS_mkdev",
      "FS_symlink",
      "FS_rename",
      "FS_rmdir",
      "FS_readdir",
      "FS_readlink",
      "FS_stat",
      "FS_fstat",
      "FS_lstat",
      "FS_doChmod",
      "FS_chmod",
      "FS_lchmod",
      "FS_fchmod",
      "FS_doChown",
      "FS_chown",
      "FS_lchown",
      "FS_fchown",
      "FS_doTruncate",
      "FS_truncate",
      "FS_ftruncate",
      "FS_utime",
      "FS_open",
      "FS_close",
      "FS_isClosed",
      "FS_llseek",
      "FS_read",
      "FS_write",
      "FS_mmap",
      "FS_msync",
      "FS_ioctl",
      "FS_writeFile",
      "FS_cwd",
      "FS_chdir",
      "FS_createDefaultDirectories",
      "FS_createDefaultDevices",
      "FS_createSpecialDirectories",
      "FS_createStandardStreams",
      "FS_staticInit",
      "FS_init",
      "FS_quit",
      "FS_findObject",
      "FS_analyzePath",
      "FS_createFile",
      "FS_forceLoadFile",
      "MEMFS",
      "TTY",
      "PIPEFS",
      "SOCKFS",
      "tempFixedLengthArray",
      "miniTempWebGLFloatBuffers",
      "miniTempWebGLIntBuffers",
      "GL",
      "AL",
      "GLUT",
      "EGL",
      "GLEW",
      "IDBStore",
      "SDL",
      "SDL_gfx",
      "print",
      "printErr",
      "jstoi_s",
      "InternalError",
      "BindingError",
      "throwInternalError",
      "throwBindingError",
      "registeredTypes",
      "awaitingDependencies",
      "typeDependencies",
      "tupleRegistrations",
      "structRegistrations",
      "sharedRegisterType",
      "whenDependentTypesAreResolved",
      "getTypeName",
      "getFunctionName",
      "heap32VectorToArray",
      "requireRegisteredType",
      "usesDestructorStack",
      "checkArgCount",
      "getEnumValueType",
      "getRequiredArgCount",
      "createJsInvoker",
      "UnboundTypeError",
      "EmValType",
      "EmValOptionalType",
      "throwUnboundTypeError",
      "ensureOverloadTable",
      "exposePublicSymbol",
      "replacePublicSymbol",
      "embindRepr",
      "registeredInstances",
      "getBasestPointer",
      "getInheritedInstance",
      "registeredPointers",
      "registerType",
      "integerReadValueFromPointer",
      "enumReadValueFromPointer",
      "floatReadValueFromPointer",
      "assertIntegerRange",
      "readPointer",
      "runDestructors",
      "craftInvokerFunction",
      "embind__requireFunction",
      "genericPointerToWireType",
      "constNoSmartPtrRawPointerToWireType",
      "nonConstNoSmartPtrRawPointerToWireType",
      "init_RegisteredPointer",
      "RegisteredPointer",
      "RegisteredPointer_fromWireType",
      "runDestructor",
      "releaseClassHandle",
      "finalizationRegistry",
      "detachFinalizer_deps",
      "detachFinalizer",
      "attachFinalizer",
      "makeClassHandle",
      "init_ClassHandle",
      "ClassHandle",
      "throwInstanceAlreadyDeleted",
      "deletionQueue",
      "flushPendingDeletes",
      "delayFunction",
      "RegisteredClass",
      "shallowCopyInternalPointer",
      "downcastPointer",
      "upcastPointer",
      "validateThis",
      "char_0",
      "char_9",
      "makeLegalFunctionName",
      "emval_freelist",
      "emval_handles",
      "emval_symbols",
      "getStringOrSymbol",
      "Emval",
      "emval_returnValue",
      "emval_lookupTypes",
      "emval_methodCallers",
      "emval_addMethodCaller"
    ];
    am.forEach(re);
    function lm() {
      me("fetchSettings"), me("logReadFiles"), me("loadSplitModule"), me("onMalloc"), me("onRealloc"), me("onFree"), me("onSbrkGrow");
    }
    var lu = W("___getTypeName"), va = W("_malloc"), Fr = W("_free"), ga = W("_fflush"), ya = W("_emscripten_stack_get_end"), cu = W("_strerror"), uu = W("_emscripten_stack_init"), qi = W("wasmMemory"), ba = W("wasmTable");
    function cm(a) {
      E(typeof a.__getTypeName < "u", "missing Wasm export: __getTypeName"), E(typeof a.malloc < "u", "missing Wasm export: malloc"), E(typeof a.free < "u", "missing Wasm export: free"), E(typeof a.fflush < "u", "missing Wasm export: fflush"), E(typeof a.emscripten_stack_get_end < "u", "missing Wasm export: emscripten_stack_get_end"), E(typeof a.emscripten_stack_get_base < "u", "missing Wasm export: emscripten_stack_get_base"), E(typeof a.strerror < "u", "missing Wasm export: strerror"), E(typeof a.emscripten_stack_init < "u", "missing Wasm export: emscripten_stack_init"), E(typeof a.emscripten_stack_get_free < "u", "missing Wasm export: emscripten_stack_get_free"), E(typeof a._emscripten_stack_restore < "u", "missing Wasm export: _emscripten_stack_restore"), E(typeof a._emscripten_stack_alloc < "u", "missing Wasm export: _emscripten_stack_alloc"), E(typeof a.emscripten_stack_get_current < "u", "missing Wasm export: emscripten_stack_get_current"), E(typeof a.memory < "u", "missing Wasm export: memory"), E(typeof a.__indirect_function_table < "u", "missing Wasm export: __indirect_function_table"), lu = q("__getTypeName", 1), va = q("malloc", 1), Fr = q("free", 1), ga = q("fflush", 1), ya = a.emscripten_stack_get_end, a.emscripten_stack_get_base, cu = q("strerror", 1), uu = a.emscripten_stack_init, a.emscripten_stack_get_free, a._emscripten_stack_restore, a._emscripten_stack_alloc, a.emscripten_stack_get_current, qi = t.wasmMemory = a.memory, ba = a.__indirect_function_table;
    }
    var du = {
      __assert_fail: wt,
      __cxa_throw: It,
      __syscall_fcntl64: bn,
      __syscall_ioctl: Yn,
      __syscall_openat: Kn,
      _abort_js: _n2,
      _embind_register_bigint: Xs,
      _embind_register_bool: ms,
      _embind_register_class: Zf,
      _embind_register_class_constructor: rp,
      _embind_register_class_function: sp,
      _embind_register_class_property: ip,
      _embind_register_constant: op,
      _embind_register_emval: lp,
      _embind_register_enum: up,
      _embind_register_enum_value: dp,
      _embind_register_float: fp,
      _embind_register_function: pp,
      _embind_register_integer: mp,
      _embind_register_memory_view: vp,
      _embind_register_std_string: yp,
      _embind_register_std_wstring: Tp,
      _embind_register_void: Ep,
      _emval_create_invoker: Rp,
      _emval_decref: fa,
      _emval_incref: Lp,
      _emval_invoke: Ip,
      _emval_new_array: Op,
      _emval_new_cstring: Fp,
      _emval_new_object: Np,
      _emval_run_destructors: Dp,
      _emval_set_property: Bp,
      emscripten_date_now: $p,
      emscripten_resize_heap: Hp,
      exit: qp,
      fd_close: Yp,
      fd_read: Xp,
      fd_seek: Zp,
      fd_write: tm
    }, hu;
    function um() {
      uu(), F();
    }
    function wa() {
      if (ve > 0) {
        $e = wa;
        return;
      }
      if (um(), pe(), ve > 0) {
        $e = wa;
        return;
      }
      function a() {
        var _a3;
        E(!hu), hu = true, t.calledRun = true, !C && (Se(), X == null ? void 0 : X(t), (_a3 = t.onRuntimeInitialized) == null ? void 0 : _a3.call(t), D("onRuntimeInitialized"), E(!t._main, 'compiled without a main, but one is present. if you added it from JS, use Module["onRuntimeInitialized"]'), Ce());
      }
      t.setStatus ? (t.setStatus("Running..."), setTimeout(() => {
        setTimeout(() => t.setStatus(""), 1), a();
      }, 1)) : a(), $();
    }
    function dm() {
      var _a3;
      var a = A, c = L, h = false;
      A = L = (H) => {
        h = true;
      };
      try {
        ga(0);
        for (var p of [
          "stdout",
          "stderr"
        ]) {
          var w = b.analyzePath("/dev/" + p);
          if (!w) return;
          var P = w.object, O = P.rdev, B = fn.ttys[O];
          ((_a3 = B == null ? void 0 : B.output) == null ? void 0 : _a3.length) && (h = true);
        }
      } catch {
      }
      A = a, L = c, h && Fe("stdio streams had content in them that was not flushed. you should set EXIT_RUNTIME to 1 (see the Emscripten FAQ), or make sure to emit a newline when you printf etc.");
    }
    var ys;
    ys = await ie(), wa(), ue ? e = t : e = new Promise((a, c) => {
      X = a, Q = c;
    });
    for (const a of Object.keys(t)) a in n || Object.defineProperty(n, a, {
      configurable: true,
      get() {
        _e3(`Access to module property ('${a}') is no longer possible via the module constructor argument; Instead, use the result of the module constructor.`);
      }
    });
    return e;
  }
  const Xn = (n) => n;
  function ul(n) {
    return true;
  }
  let Xi = null;
  function Vm() {
    return Xi || (Xi = jm({
      print: (n) => console.log("micropolisengine:", n),
      printErr: (n) => console.error("micropolisengine: ERROR:", n),
      setStatus: (n) => console.log("micropolisengine: status:", n),
      locateFile: (n) => Xn(n.startsWith("/") ? n : `/${n}`),
      onRuntimeInitialized: () => console.log("micropolisengine: runtime initialized")
    }), Xi);
  }
  function Wd(n) {
    if (!n) return null;
    try {
      const e = n.wasmMemory;
      if (e == null ? void 0 : e.buffer) return new Uint16Array(e.buffer);
    } catch {
    }
    try {
      const e = n.HEAPU16;
      if (e == null ? void 0 : e.buffer) return e;
    } catch {
    }
    return null;
  }
  function yu(n, e) {
    const t = Wd(n);
    if (!t) return null;
    const r = e.getMapAddress() / 2, s = r + e.getMapSize() / 2, o = t.subarray(r, s), l = e.getMopAddress() / 2, u = l + e.getMopSize() / 2, d = t.subarray(l, u);
    return {
      mapData: o,
      mopData: d
    };
  }
  let Tr = null, zn = null;
  const Aa = "__MICROPOLIS_SINGLETON__";
  function uc() {
    const n = globalThis;
    return n[Aa] || (n[Aa] = {
      simulator: null,
      engine: null,
      viewCount: 0
    }), n[Aa];
  }
  async function qm() {
    const n = uc();
    return n.engine ? (Tr = n.engine, Tr) : Tr ? (n.engine = Tr, Tr) : (Tr = await Vm(), n.engine = Tr, Tr);
  }
  class Ym {
    constructor() {
      __publicField(this, "micropolisengine", null);
      __publicField(this, "micropolis", null);
      __publicField(this, "callback", null);
      __publicField(this, "mapData", null);
      __publicField(this, "mopData", null);
      __publicField(this, "cityFileName", "/cities/haight.cty");
      __publicField(this, "cityFileNames", [
        "/cities/about.cty",
        "/cities/badnews.cty",
        "/cities/bluebird.cty",
        "/cities/bruce.cty",
        "/cities/deadwood.cty",
        "/cities/finnigan.cty",
        "/cities/freds.cty",
        "/cities/haight.cty",
        "/cities/happisle.cty",
        "/cities/joffburg.cty",
        "/cities/kamakura.cty",
        "/cities/kobe.cty",
        "/cities/kowloon.cty",
        "/cities/kyoto.cty",
        "/cities/linecity.cty",
        "/cities/med_isle.cty",
        "/cities/ndulls.cty",
        "/cities/neatmap.cty",
        "/cities/radial.cty",
        "/cities/scenario_bern.cty",
        "/cities/scenario_boston.cty",
        "/cities/scenario_detroit.cty",
        "/cities/scenario_dullsville.cty",
        "/cities/scenario_hamburg.cty",
        "/cities/scenario_rio_de_janeiro.cty",
        "/cities/scenario_san_francisco.cty",
        "/cities/scenario_tokyo.cty",
        "/cities/senri.cty",
        "/cities/southpac.cty",
        "/cities/splats.cty",
        "/cities/wetcity.cty",
        "/cities/yokohama.cty"
      ]);
      __publicField(this, "speed", Hs(Yo));
      __publicField(this, "tileSet", 0);
      __publicField(this, "onTileSetChange", null);
      __publicField(this, "onSpeedChange", null);
      __publicField(this, "tickIntervalId", null);
      __publicField(this, "ticks", 0);
      __publicField(this, "framesPerSecond", 0);
      __publicField(this, "pausedFramesPerSecond", 0);
      __publicField(this, "paused", false);
      __publicField(this, "render", () => {
      });
      __publicField(this, "disposed", false);
      __publicField(this, "isInitialized", false);
      __publicField(this, "hasLoadedCity", false);
      __publicField(this, "renderCallbacks", /* @__PURE__ */ new Set());
      __publicField(this, "onPausedChange", null);
    }
    async initialize(e = null, t) {
      if (this.micropolis || this.callback || this.tickIntervalId) try {
        this.dispose();
      } catch {
      }
      if (this.disposed = false, this.micropolisengine = await qm(), this.micropolisengine === null) {
        console.warn("MicropolisSimulator: error loading engine module.");
        return;
      }
      if (this.micropolis = new Tr.Micropolis(), this.micropolis === null) {
        console.warn("MicropolisSimulator: error creating Micropolis instance.");
        return;
      }
      e ? (this.callback = new this.micropolisengine.JSCallback(e), this.micropolis.setCallback(this.callback, this)) : this.callback = null, this.render = t || (() => {
      });
      const r = yu(this.micropolisengine, this.micropolis);
      r ? (this.mapData = r.mapData, this.mopData = r.mopData) : console.warn("MicropolisSimulator: HEAPU16 view unavailable; mapData/mopData left null"), this.micropolis.init(), this.isInitialized = true;
    }
    syncMapViews() {
      if (!this.micropolisengine || !this.micropolis) return false;
      const e = yu(this.micropolisengine, this.micropolis);
      return e ? (this.mapData = e.mapData, this.mopData = e.mopData, true) : false;
    }
    fillMopTiles(e) {
      if (this.mopData) for (let t = 0; t < this.mopData.length; t++) this.mopData[t] = e;
    }
    rotateMapTiles(e) {
      if (!this.mapData || !this.micropolisengine) return;
      const t = 1023, r = this.micropolisengine.WORLD_W * this.micropolisengine.WORLD_H;
      for (let s = 0; s < this.mapData.length; s++) {
        let o = this.mapData[s], l = o & t;
        l += e + 10 * r, l %= r, o = o & ~t | l & t, this.mapData[s] = o;
      }
    }
    tick() {
      var _a2, _b2, _c2;
      this.disposed || (this.ticks % (((_a2 = this.speed) == null ? void 0 : _a2.every) ?? 1) === 0 && ((_b2 = this.micropolis) == null ? void 0 : _b2.simTick()), this.ticks += 1, (_c2 = this.micropolis) == null ? void 0 : _c2.animateTiles(), this.drawViews());
    }
    drawViews() {
      if (this.renderCallbacks.size > 0) for (const e of this.renderCallbacks) try {
        e();
      } catch (t) {
        console.warn("MicropolisSimulator: view render failed:", t);
      }
      else try {
        this.render();
      } catch {
      }
    }
    setTileSet(e) {
      var _a2;
      this.tileSet = e, this.fillMopTiles(e), this.render(), (_a2 = this.onTileSetChange) == null ? void 0 : _a2.call(this, e);
    }
    setSpeed(e) {
      var _a2;
      this.speed = e;
      const t = this.micropolis;
      if (t) {
        const r = t.simPaused;
        t.simPaused = false, t.setSpeed(e.engineSpeed), t.simPaused = r, t.setPasses(e.passes);
      }
      this.paused ? this.pausedFramesPerSecond = e.ticksPerSecond : this.setFramesPerSecond(e.ticksPerSecond), (_a2 = this.onSpeedChange) == null ? void 0 : _a2.call(this, e);
    }
    resetFramesPerSecond() {
      const e = this.framesPerSecond;
      this.setFramesPerSecond(0), this.setFramesPerSecond(e);
    }
    setFramesPerSecond(e) {
      if (this.disposed || (this.framesPerSecond = e, this.tickIntervalId !== null && clearInterval(this.tickIntervalId), e <= 0)) return;
      const t = 1e3 / e;
      this.tickIntervalId = setInterval(() => this.tick(), t);
    }
    setPaused(e) {
      var _a2;
      const t = this.paused;
      this.paused = e, this.micropolis.simPaused = e, (_a2 = this.onPausedChange) == null ? void 0 : _a2.call(this, e), !t && e ? (this.framesPerSecond !== 0 && (this.pausedFramesPerSecond = this.framesPerSecond), this.setFramesPerSecond(0)) : t && !e ? (this.framesPerSecond = this.pausedFramesPerSecond, this.setFramesPerSecond(this.framesPerSecond)) : this.resetFramesPerSecond(), this.tick();
    }
    dispose() {
      var _a2, _b2, _c2, _d2;
      this.tickIntervalId !== null && (clearInterval(this.tickIntervalId), this.tickIntervalId = null), this.disposed = true, this.render = () => {
      };
      try {
        (_b2 = (_a2 = this.callback) == null ? void 0 : _a2.delete) == null ? void 0 : _b2.call(_a2);
      } catch {
      }
      try {
        (_d2 = (_c2 = this.micropolis) == null ? void 0 : _c2.delete) == null ? void 0 : _d2.call(_c2);
      } catch {
      }
      this.callback = null, this.micropolis = null, this.mapData = null, this.mopData = null, this.isInitialized = false, this.hasLoadedCity = false, this.renderCallbacks.clear();
    }
    registerRenderCallback(e) {
      e && this.renderCallbacks.add(e);
    }
    unregisterRenderCallback(e) {
      e && this.renderCallbacks.delete(e);
    }
    loadDefaultCityOnce() {
      this.micropolis && !this.hasLoadedCity && (this.micropolis.loadCity(this.cityFileName), this.hasLoadedCity = true, this.syncMapViews());
    }
  }
  async function Gm(n, e) {
    const t = uc();
    if (t.simulator && (zn = t.simulator), zn ? zn.registerRenderCallback(e || (() => {
    })) : (zn = new Ym(), await zn.initialize(n, e), zn.registerRenderCallback(e || (() => {
    })), zn.loadDefaultCityOnce(), zn.micropolis.enableDisasters = true, zn.setSpeed(zn.speed), zn.setPaused(false), t.simulator = zn), t.viewCount = (t.viewCount || 0) + 1, t.viewCount === 1) try {
      zn.setPaused(false);
    } catch {
    }
    return zn;
  }
  function Xm(n) {
    const e = uc();
    if (e.simulator && (n && e.simulator.unregisterRenderCallback(n), e.viewCount = Math.max(0, (e.viewCount || 0) - 1), e.viewCount, e.viewCount === 0)) try {
      e.simulator.setPaused(true);
    } catch {
    }
  }
  const Km = {
    1: "More residential zones needed.",
    2: "More commercial zones needed.",
    3: "More industrial zones needed.",
    4: "More roads required.",
    5: "Inadequate rail system.",
    6: "Build a Power Plant.",
    7: "Residents demand a Stadium.",
    8: "Industry requires a Sea Port.",
    9: "Commerce requires an Airport.",
    10: "Pollution very high.",
    11: "Crime very high.",
    12: "Frequent traffic jams reported.",
    13: "Citizens demand a Fire Department.",
    14: "Citizens demand a Police Department.",
    15: "Blackouts reported. Check power map.",
    16: "Citizens upset. The tax rate is too high.",
    17: "Roads deteriorating, due to lack of funds.",
    18: "Fire departments need funding.",
    19: "Police departments need funding.",
    20: "Fire reported!",
    21: "A Monster has been sighted!!",
    22: "Tornado reported!!",
    23: "Major earthquake reported!!!",
    24: "A plane has crashed!",
    25: "Shipwreck reported!",
    26: "A train crashed!",
    27: "A helicopter crashed!",
    28: "Unemployment rate is high.",
    29: "YOUR CITY HAS GONE BROKE!",
    30: "Firebombing reported!",
    31: "Need more parks.",
    32: "Explosion detected!",
    33: "Insufficient funds to build that.",
    34: "Area must be bulldozed first.",
    35: "Population has reached 2,000.",
    36: "Population has reached 10,000.",
    37: "Population has reached 50,000.",
    38: "Population has reached 100,000.",
    39: "Population has reached 500,000.",
    40: "Brownouts, build another Power Plant.",
    41: "Heavy Traffic reported.",
    42: "Flooding reported!!",
    43: "A Nuclear Meltdown has occurred!!!",
    44: "They're rioting in the streets!!",
    45: "Started a New City.",
    46: "Restored a Saved City.",
    47: "You won the scenario.",
    48: "You lose the scenario.",
    49: "About Micropolis.",
    50: "Dullsville scenario.",
    51: "San Francisco scenario.",
    52: "Hamburg scenario.",
    53: "Bern scenario.",
    54: "Tokyo scenario.",
    55: "Detroit scenario.",
    56: "Boston scenario.",
    57: "Rio de Janeiro scenario."
  };
  function Bs(n) {
    return n < 0 ? "" : Km[n] ?? `City message #${n}`;
  }
  const zd = /* @__PURE__ */ new Set([
    20,
    21,
    22,
    23,
    24,
    25,
    26,
    27,
    30,
    42,
    43
  ]), Jm = /* @__PURE__ */ new Set([
    20,
    23,
    41,
    42
  ]), hr = [
    {
      id: "classic",
      label: "Classic"
    },
    {
      id: "monochrome",
      label: "Monochrome"
    },
    {
      id: "asia",
      label: "Asia"
    },
    {
      id: "earth",
      label: "Earth"
    },
    {
      id: "future",
      label: "Future"
    },
    {
      id: "medieval",
      label: "Medieval"
    },
    {
      id: "moon",
      label: "Moon"
    },
    {
      id: "snow",
      label: "Snow"
    },
    {
      id: "wild-west",
      label: "Wild West"
    },
    {
      id: "motherboard",
      label: "Motherboard"
    }
  ], Hd = "micropolis-tile-set";
  function Qm() {
    var _a2;
    try {
      const n = Number((_a2 = globalThis.localStorage) == null ? void 0 : _a2.getItem(Hd));
      return Number.isInteger(n) && n >= 0 && n < hr.length ? n : 0;
    } catch {
      return 0;
    }
  }
  function dc(n) {
    var _a2;
    try {
      (_a2 = globalThis.localStorage) == null ? void 0 : _a2.setItem(Hd, String(n));
    } catch {
    }
  }
  let nn = Z(null);
  function En() {
    var _a2;
    const n = (_a2 = i(nn)) == null ? void 0 : _a2.micropolis;
    if (!n) throw new Error("micropolisReactive: attach MicropolisSimulator before engine access");
    return n;
  }
  let xo = Z(0), ss = Z(0), is = Z(0), To = Z(""), dl = Z(""), hl = Z(0), fl = Z(0), pl = Z(0), Eo = Z(0), Ao = Z(0), Mo = Z(1), fi = Z(false), Ma = Z(Ht(Yo)), ml = Z(0), Pa = Z(0), Po = Z(0), Cn = Z(0), bu = Z(0), wu = Z(Ht({
    x: 0,
    y: 0,
    w: 0,
    h: 0
  })), Co = Z(0), fo = Z(0), vl = Z(0), gl = Z(-1), yl = Z(0), bl = Z(0), wl = Z(false), _l = Z(false), oi = Z(false), po = Z(Ht({
    visible: false
  })), kl = Z(0), Sl = Z(0), xl = Z(0);
  function Jt() {
    var _a2, _b2;
    const n = (_a2 = i(nn)) == null ? void 0 : _a2.micropolis;
    n && (I(xo, n.totalFunds, true), I(ss, n.cityYear, true), I(is, n.cityMonth, true), I(To, n.cityName, true), I(dl, n.cityFileName, true), I(Eo, ((_b2 = n.gameLevel) == null ? void 0 : _b2.value) ?? Number(n.gameLevel), true), I(Ao, n.simSpeed, true), I(Mo, n.simPasses, true), I(fi, n.simPaused, true), I(Po, n.cityTax, true), I(kl, n.cityPop, true), I(Sl, n.cityScore, true), I(xl, n.cityTime, true));
  }
  let Ca = null, Ro = Z(null), jd = null, Vd = null, Tl = null;
  const El = /* @__PURE__ */ new Set();
  function Ra() {
    for (const n of El) try {
      n();
    } catch (e) {
      console.warn("a city-replaced listener failed:", e);
    }
  }
  const Al = /* @__PURE__ */ new Set();
  let Ml = Z(Ht({
    strength: 0,
    at: 0
  }));
  const _u = 2e3;
  let Zr = Ht([]);
  class Zm {
    autoGoto(e, t, r, s, o) {
      var _a2;
      (_a2 = i(Ro)) == null ? void 0 : _a2(r, s, true);
    }
    didGenerateMap(e, t, r) {
      Jt(), Kt(Cn), Ra();
    }
    didLoadCity(e, t, r) {
      Jt(), Kt(Cn), Ra();
    }
    didLoadScenario(e, t, r, s) {
      Jt(), Ra();
    }
    didLoseGame(e, t) {
      Jt();
    }
    didSaveCity(e, t, r) {
      Jt();
    }
    didTool(e, t, r, s, o) {
      Kt(Cn);
    }
    didWinGame(e, t) {
      Jt();
    }
    didntLoadCity(e, t, r) {
    }
    didntSaveCity(e, t, r) {
    }
    makeSound(e, t, r, s, o, l) {
      jd == null ? void 0 : jd(r, s, o, l);
    }
    newGame(e, t) {
      Jt(), Kt(Cn);
    }
    saveCityAs(e, t, r) {
      Jt();
    }
    sendMessage(e, t, r, s, o, l, u) {
      var _a2, _b2, _c2;
      I(gl, r, true), I(yl, s, true), I(bl, o, true), I(wl, l, true), I(_l, u, true);
      const d = Zr[Zr.length - 1];
      if (r > 0 && !(d && d.index === r && d.year === i(ss) && d.month === i(is))) {
        Zr.push({
          index: r,
          x: s,
          y: o,
          picture: l,
          important: u,
          year: i(ss),
          month: i(is)
        });
        for (const f of Al) try {
          f({
            index: r,
            x: s,
            y: o,
            important: u,
            year: i(ss),
            month: i(is)
          });
        } catch (v) {
          console.warn("a city message listener failed:", v);
        }
        s >= 0 && o >= 0 && zd.has(r) && ((_b2 = (_a2 = i(nn)) == null ? void 0 : _a2.micropolis) == null ? void 0 : _b2.autoGoto) && ((_c2 = i(Ro)) == null ? void 0 : _c2(s, o, true)), Zr.length > _u && Zr.splice(0, Zr.length - _u);
      }
    }
    showBudgetAndWait(e, t) {
      I(oi, true), Kt(Co), Vd == null ? void 0 : Vd();
    }
    showZoneStatus(e, t, r, s, o, l, u, d, f, v) {
      I(po, {
        visible: true,
        tileCategory: r,
        populationDensity: s,
        landValue: o,
        crimeRate: l,
        pollution: u,
        growthRate: d,
        x: f,
        y: v
      }, true);
    }
    simulateRobots(e, t) {
    }
    simulateChurch(e, t, r, s, o) {
    }
    startEarthquake(e, t, r) {
      Kt(Cn), I(Ml, {
        strength: r,
        at: performance.now()
      }, true), Tl == null ? void 0 : Tl(r);
    }
    startGame(e, t) {
      Jt();
    }
    startScenario(e, t, r) {
      Jt();
    }
    updateBudget(e, t) {
      Kt(Co);
    }
    updateCityName(e, t, r) {
      I(To, r, true);
    }
    updateDate(e, t, r, s) {
      I(ss, r, true), I(is, s, true);
    }
    updateDemand(e, t, r, s, o) {
      I(hl, r, true), I(fl, s, true), I(pl, o, true);
    }
    updateEvaluation(e, t) {
      Kt(fo);
    }
    updateFunds(e, t, r) {
      I(xo, r, true);
    }
    updateGameLevel(e, t, r) {
      I(Eo, r, true);
    }
    updateHistory(e, t) {
      Kt(vl);
    }
    updateMap(e, t) {
      Kt(Cn);
    }
    updateOptions(e, t) {
      Kt(ml), Jt();
    }
    updatePasses(e, t, r) {
      I(Mo, r, true);
    }
    updatePaused(e, t, r) {
      I(fi, r, true);
    }
    updateSpeed(e, t, r) {
      I(Ao, r, true);
    }
    updateTaxRate(e, t, r) {
      I(Po, r, true);
    }
    delete() {
    }
  }
  const ev = new Zm();
  function tv() {
    var _a2, _b2, _c2;
    const n = (_a2 = i(nn)) == null ? void 0 : _a2.micropolis;
    return n ? {
      totalFunds: n.totalFunds,
      cityYear: n.cityYear,
      cityMonth: n.cityMonth,
      cityTime: n.cityTime,
      cityPop: n.cityPop,
      cityScore: n.cityScore,
      cityYes: n.cityYes,
      cityClass: ((_b2 = n.cityClass) == null ? void 0 : _b2.value) ?? Number(n.cityClass),
      gameLevel: ((_c2 = n.gameLevel) == null ? void 0 : _c2.value) ?? Number(n.gameLevel),
      simSpeed: n.simSpeed,
      simPasses: n.simPasses,
      simPaused: n.simPaused,
      cityTax: n.cityTax,
      mapSerial: n.mapSerial,
      trafficAverage: n.trafficAverage,
      pollutionAverage: n.pollutionAverage,
      crimeAverage: n.crimeAverage,
      landValueAverage: n.landValueAverage,
      generatedCitySeed: n.generatedCitySeed,
      resPop: n.resPop,
      comPop: n.comPop,
      indPop: n.indPop,
      cashFlow: n.cashFlow,
      poweredZoneCount: n.poweredZoneCount,
      unpoweredZoneCount: n.unpoweredZoneCount
    } : null;
  }
  function qd() {
    var _a2;
    const n = (_a2 = i(nn)) == null ? void 0 : _a2.micropolisengine;
    return n ? {
      w: n.WORLD_W,
      h: n.WORLD_H
    } : null;
  }
  function La(n, e) {
    const t = qd();
    return !t || n < 0 || e < 0 || n >= t.w || e >= t.h ? null : e * t.w + n;
  }
  const le = {
    get engineCallback() {
      return ev;
    },
    attach(n) {
      var _a2;
      I(nn, n, true), n.onPausedChange = (e) => {
        I(fi, e, true);
      }, n.onSpeedChange = (e) => {
        I(Ma, e.id, true);
      }, n.onTileSetChange = (e) => {
        I(Pa, e, true), dc(e);
      }, I(Pa, n.tileSet ?? 0, true), I(Ma, ((_a2 = n.speed) == null ? void 0 : _a2.id) ?? Yo, true), Jt();
    },
    detach() {
      i(nn) && (i(nn).onPausedChange = null, i(nn).onSpeedChange = null, i(nn).onTileSetChange = null), I(nn, null);
    },
    syncFromEngine: Jt,
    get quake() {
      return i(Ml);
    },
    get simulator() {
      return i(nn);
    },
    get wasmModule() {
      var _a2;
      return ((_a2 = i(nn)) == null ? void 0 : _a2.micropolisengine) ?? null;
    },
    memory: {
      get mapU16() {
        var _a2;
        return ((_a2 = i(nn)) == null ? void 0 : _a2.mapData) ?? null;
      },
      get mopU16() {
        var _a2;
        return ((_a2 = i(nn)) == null ? void 0 : _a2.mopData) ?? null;
      },
      get heapU16() {
        var _a2;
        const n = (_a2 = i(nn)) == null ? void 0 : _a2.micropolisengine;
        return n ? Wd(n) : null;
      },
      get mapWordLength() {
        var _a2;
        const n = (_a2 = i(nn)) == null ? void 0 : _a2.micropolis;
        return n ? n.getMapSize() / 2 : 0;
      },
      get mopWordLength() {
        var _a2;
        const n = (_a2 = i(nn)) == null ? void 0 : _a2.micropolis;
        return n ? n.getMopSize() / 2 : 0;
      },
      bounds: qd,
      tileLinearIndex: La,
      mapByteAddress() {
        var _a2, _b2;
        return ((_b2 = (_a2 = i(nn)) == null ? void 0 : _a2.micropolis) == null ? void 0 : _b2.getMapAddress()) ?? 0;
      },
      mopByteAddress() {
        var _a2, _b2;
        return ((_b2 = (_a2 = i(nn)) == null ? void 0 : _a2.micropolis) == null ? void 0 : _b2.getMopAddress()) ?? 0;
      }
    },
    peek: {
      scalars: tv,
      tile(n, e) {
        var _a2;
        const t = (_a2 = i(nn)) == null ? void 0 : _a2.micropolis;
        return !t || La(n, e) === null ? null : t.getTile(n, e);
      }
    },
    poke: {
      setTile(n, e, t) {
        const r = En();
        La(n, e) !== null && (r.setTile(n, e, t), Kt(Cn));
      },
      setFunds(n) {
        En().setFunds(n), Jt();
      },
      setCityTax(n) {
        En().setCityTax(n), Jt();
      },
      setPasses(n) {
        En().setPasses(n), Jt();
      },
      setSpeed(n) {
        En().setSpeed(n), Jt();
      },
      setGameLevel(n) {
        En().setGameLevel(n), Jt();
      },
      pause() {
        En().pause(), Jt();
      },
      resume() {
        En().resume(), Jt();
      },
      doTool(n, e, t) {
        const r = En().doTool(n, e, t);
        return Kt(Cn), r;
      },
      loadCity(n) {
        const e = En().loadCity(n);
        return Jt(), Kt(Cn), e;
      },
      generateSomeRandomCity() {
        En().generateSomeRandomCity(), Jt(), Kt(Cn);
      },
      clearMap() {
        En().clearMap(), Jt(), Kt(Cn);
      },
      generateMap(n) {
        En().generateMap(n), Jt(), Kt(Cn);
      },
      updateMaps() {
        En().updateMaps(), Kt(Cn);
      },
      updateEvaluation() {
        En().updateEvaluation(), Kt(fo);
      },
      updateFundsFromEngine() {
        En().updateFunds(), Jt();
      },
      doBudget() {
        En().doBudget(), Jt(), I(oi, false);
      },
      setAutoBudget(n) {
        En().setAutoBudget(n), Jt();
      },
      bumpMap() {
        Kt(Cn);
      }
    },
    registerMapPan(n) {
      I(Ro, n, true);
    },
    registerEarthquake(n) {
      Tl = n;
    },
    onCityReplaced(n) {
      return El.add(n), () => void El.delete(n);
    },
    onCityMessage(n) {
      return Al.add(n), () => void Al.delete(n);
    },
    shakeFor(n) {
      Kt(Cn), I(Ml, {
        strength: n,
        at: performance.now()
      }, true), Tl == null ? void 0 : Tl(n);
    },
    registerBudgetWait(n) {
      Vd = n;
    },
    get messageLog() {
      return Zr;
    },
    registerMapCamera(n) {
      Ca = n;
    },
    get mapCamera() {
      return (Ca == null ? void 0 : Ca.get()) ?? null;
    },
    setMapCamera(n) {
      Ca == null ? void 0 : Ca.set(n);
    },
    panMapTo(n, e, t = false) {
      var _a2;
      (_a2 = i(Ro)) == null ? void 0 : _a2(n, e, t);
    },
    registerSound(n) {
      jd = n;
    },
    clearBudgetModalRequest() {
      I(oi, false);
    },
    clearZoneStatus() {
      I(po, {
        visible: false
      }, true);
    },
    get attachedSimulator() {
      return i(nn);
    },
    get totalFunds() {
      return i(xo);
    },
    get cityYear() {
      return i(ss);
    },
    get cityMonth() {
      return i(is);
    },
    get cityName() {
      return i(To);
    },
    get cityFileName() {
      return i(dl);
    },
    get demandR() {
      return i(hl);
    },
    get demandC() {
      return i(fl);
    },
    get demandI() {
      return i(pl);
    },
    get gameLevel() {
      return i(Eo);
    },
    get simSpeed() {
      return i(Ao);
    },
    get simPasses() {
      return i(Mo);
    },
    get simPaused() {
      return i(fi);
    },
    get speedId() {
      return i(Ma);
    },
    get tileSet() {
      return i(Pa);
    },
    get optionsRevision() {
      return i(ml);
    },
    bumpOptions() {
      Kt(ml);
    },
    get cityTax() {
      return i(Po);
    },
    get mapRevision() {
      return i(Cn);
    },
    get mapCameraRevision() {
      return i(bu);
    },
    bumpMapCameraRevision() {
      Kt(bu);
    },
    get mapView() {
      return i(wu);
    },
    setMapView(n, e, t, r) {
      I(wu, {
        x: n,
        y: e,
        w: t,
        h: r
      }, true);
    },
    get budgetRevision() {
      return i(Co);
    },
    get evaluationRevision() {
      return i(fo);
    },
    get historyRevision() {
      return i(vl);
    },
    get messageIndex() {
      return i(gl);
    },
    get messageX() {
      return i(yl);
    },
    get messageY() {
      return i(bl);
    },
    get messagePicture() {
      return i(wl);
    },
    get messageImportant() {
      return i(_l);
    },
    get budgetModalRequested() {
      return i(oi);
    },
    get zoneStatus() {
      return i(po);
    },
    get cityPop() {
      return i(kl);
    },
    get cityScore() {
      return i(Sl);
    },
    get cityTime() {
      return i(xl);
    },
    get worldWidth() {
      var _a2, _b2;
      return ((_b2 = (_a2 = i(nn)) == null ? void 0 : _a2.micropolisengine) == null ? void 0 : _b2.WORLD_W) ?? 0;
    },
    get worldHeight() {
      var _a2, _b2;
      return ((_b2 = (_a2 = i(nn)) == null ? void 0 : _a2.micropolisengine) == null ? void 0 : _b2.WORLD_H) ?? 0;
    },
    getSnapshot() {
      var _a2, _b2, _c2, _d2;
      return {
        totalFunds: i(xo),
        cityYear: i(ss),
        cityMonth: i(is),
        cityName: i(To),
        cityFileName: i(dl),
        demandR: i(hl),
        demandC: i(fl),
        demandI: i(pl),
        gameLevel: i(Eo),
        simSpeed: i(Ao),
        simPasses: i(Mo),
        simPaused: i(fi),
        cityTax: i(Po),
        mapRevision: i(Cn),
        budgetRevision: i(Co),
        evaluationRevision: i(fo),
        historyRevision: i(vl),
        messageIndex: i(gl),
        messageX: i(yl),
        messageY: i(bl),
        messagePicture: i(wl),
        messageImportant: i(_l),
        budgetModalRequested: i(oi),
        zoneStatus: i(po),
        cityPop: i(kl),
        cityScore: i(Sl),
        cityTime: i(xl),
        worldWidth: ((_b2 = (_a2 = i(nn)) == null ? void 0 : _a2.micropolisengine) == null ? void 0 : _b2.WORLD_W) ?? 0,
        worldHeight: ((_d2 = (_c2 = i(nn)) == null ? void 0 : _c2.micropolisengine) == null ? void 0 : _d2.WORLD_H) ?? 0
      };
    }
  }, ws = 1e-6;
  function Ia(n, e, t) {
    return Math.max(e, Math.min(t, n));
  }
  class nv {
    constructor() {
      __publicField(this, "mapWidth", 120);
      __publicField(this, "mapHeight", 100);
      __publicField(this, "tileWidth", 1);
      __publicField(this, "tileHeight", 1);
      __publicField(this, "screenWidth", 0);
      __publicField(this, "screenHeight", 0);
      __publicField(this, "screenAnchorX", 0.5);
      __publicField(this, "screenAnchorY", 0.5);
      __publicField(this, "panX", 0);
      __publicField(this, "panY", 0);
      __publicField(this, "panXMin", 0);
      __publicField(this, "panXMax", 120);
      __publicField(this, "panYMin", 0);
      __publicField(this, "panYMax", 100);
      __publicField(this, "zoom", 1);
      __publicField(this, "zoomMin", 1 / 32);
      __publicField(this, "zoomMax", 256);
      __publicField(this, "screenZoomFactor", 1);
    }
    configure(e) {
      e.mapWidth !== void 0 && (this.mapWidth = e.mapWidth), e.mapHeight !== void 0 && (this.mapHeight = e.mapHeight), e.tileWidth !== void 0 && (this.tileWidth = e.tileWidth), e.tileHeight !== void 0 && (this.tileHeight = e.tileHeight), e.screenWidth !== void 0 && (this.screenWidth = e.screenWidth), e.screenHeight !== void 0 && (this.screenHeight = e.screenHeight), e.screenAnchorX !== void 0 && (this.screenAnchorX = e.screenAnchorX), e.screenAnchorY !== void 0 && (this.screenAnchorY = e.screenAnchorY), e.panX !== void 0 && (this.panX = e.panX), e.panY !== void 0 && (this.panY = e.panY), e.panXMin !== void 0 && (this.panXMin = e.panXMin), e.panXMax !== void 0 && (this.panXMax = e.panXMax), e.panYMin !== void 0 && (this.panYMin = e.panYMin), e.panYMax !== void 0 && (this.panYMax = e.panYMax), e.zoom !== void 0 && (this.zoom = e.zoom), e.zoomMin !== void 0 && (this.zoomMin = e.zoomMin), e.zoomMax !== void 0 && (this.zoomMax = e.zoomMax), e.screenZoomFactor !== void 0 && (this.screenZoomFactor = e.screenZoomFactor);
    }
    effectiveZoom() {
      return this.zoom * this.screenZoomFactor;
    }
    setScreenSize(e, t) {
      this.screenWidth = e, this.screenHeight = t;
    }
    panTo(e, t) {
      this.panX = Ia(e, this.panXMin, this.panXMax), this.panY = Ia(t, this.panYMin, this.panYMax);
    }
    panBy(e, t) {
      this.panTo(this.panX + e, this.panY + t);
    }
    panToKeepWorldAtScreen(e, t) {
      const r = this.effectiveZoom();
      if (Math.abs(r) < ws || Math.abs(this.tileWidth) < ws || Math.abs(this.tileHeight) < ws) return;
      const [s, o] = e, [l, u] = t, d = s - (l - this.screenWidth * this.screenAnchorX) / (r * this.tileWidth), f = o - (u - this.screenHeight * this.screenAnchorY) / (r * this.tileHeight);
      this.panTo(d, f);
    }
    zoomTo(e) {
      this.zoom = Ia(e, this.zoomMin, this.zoomMax);
    }
    zoomBy(e) {
      this.zoomTo(this.zoom * e);
    }
    screenToWorldTile(e) {
      const [t, r] = e, s = t - this.screenWidth * this.screenAnchorX, o = r - this.screenHeight * this.screenAnchorY, l = s / this.effectiveZoom(), u = o / this.effectiveZoom(), d = l / this.tileWidth + this.panX, f = u / this.tileHeight + this.panY;
      return [
        d,
        f
      ];
    }
    screenToWorldTileDelta(e) {
      const [t, r] = e;
      return [
        t / this.effectiveZoom() / this.tileWidth,
        r / this.effectiveZoom() / this.tileHeight
      ];
    }
    worldTileToScreen(e) {
      const [t, r] = e, s = t - this.panX, o = r - this.panY, l = this.effectiveZoom(), u = s * l * this.tileWidth + this.screenWidth * this.screenAnchorX, d = o * l * this.tileHeight + this.screenHeight * this.screenAnchorY;
      return [
        u,
        d
      ];
    }
    worldTileToScreenDelta(e) {
      const [t, r] = e;
      return [
        t * this.effectiveZoom() * this.tileWidth,
        r * this.effectiveZoom() * this.tileHeight
      ];
    }
    worldTileToWorldPixel(e) {
      const [t, r] = e;
      return [
        t * this.tileWidth,
        r * this.tileHeight
      ];
    }
    worldPixelToWorldTile(e) {
      const [t, r] = e;
      return [
        t / this.tileWidth,
        r / this.tileHeight
      ];
    }
    screenToWorldPixel(e) {
      return this.worldTileToWorldPixel(this.screenToWorldTile(e));
    }
    worldPixelToScreen(e) {
      return this.worldTileToScreen(this.worldPixelToWorldTile(e));
    }
    worldTileToScreenMatrix(e) {
      const t = e ?? new Float32Array(9), r = this.effectiveZoom(), s = this.tileWidth, o = this.tileHeight;
      return t[0] = r * s, t[1] = 0, t[2] = 0, t[3] = 0, t[4] = r * o, t[5] = 0, t[6] = this.screenWidth * this.screenAnchorX - this.panX * r * s, t[7] = this.screenHeight * this.screenAnchorY - this.panY * r * o, t[8] = 1, t;
    }
    screenToWorldTileMatrix(e) {
      const t = e ?? new Float32Array(9), r = this.effectiveZoom(), s = this.tileWidth, o = this.tileHeight;
      if (Math.abs(r) < ws || Math.abs(s) < ws || Math.abs(o) < ws) return t.fill(0), t[8] = 1, t;
      const l = 1 / (r * s), u = 1 / (r * o);
      return t[0] = l, t[1] = 0, t[2] = 0, t[3] = 0, t[4] = u, t[5] = 0, t[6] = this.panX - this.screenWidth * this.screenAnchorX * l, t[7] = this.panY - this.screenHeight * this.screenAnchorY * u, t[8] = 1, t;
    }
    transformWorldTileToScreen(e, t) {
      const [r, s] = e, o = this.worldTileToScreenMatrix(), l = t ?? [
        0,
        0
      ];
      return l[0] = o[0] * r + o[3] * s + o[6], l[1] = o[1] * r + o[4] * s + o[7], l;
    }
    worldTileToScreenRect(e, t, r, s) {
      const [o, l] = this.worldTileToScreen([
        e,
        t
      ]), [u, d] = this.worldTileToScreen([
        e + r,
        t + s
      ]), f = Math.min(o, u), v = Math.min(l, d);
      return {
        x: f,
        y: v,
        w: Math.abs(u - o),
        h: Math.abs(d - l)
      };
    }
    containsWorldTile(e) {
      const [t, r] = e;
      return t >= 0 && t < this.mapWidth && r >= 0 && r < this.mapHeight;
    }
    visibleWorldTileBounds() {
      const e = [
        [
          0,
          0
        ],
        [
          this.screenWidth,
          0
        ],
        [
          0,
          this.screenHeight
        ],
        [
          this.screenWidth,
          this.screenHeight
        ]
      ];
      let t = 1 / 0, r = 1 / 0, s = -1 / 0, o = -1 / 0;
      for (const l of e) {
        const [u, d] = this.screenToWorldTile(l);
        t = Math.min(t, u), r = Math.min(r, d), s = Math.max(s, u), o = Math.max(o, d);
      }
      return {
        minX: t,
        minY: r,
        maxX: s,
        maxY: o
      };
    }
  }
  const rv = [
    "ok",
    "space",
    "bounds",
    "points",
    "_constraints",
    "_meta"
  ];
  function sv(n) {
    return rv.includes(n);
  }
  function iv(n) {
    return n ? Object.keys(n).filter((e) => !sv(e)) : [];
  }
  function ov(n) {
    const e = {
      ...n
    };
    return e.bounds ? ("left" in e || (e.left = e.bounds.x), "top" in e || (e.top = e.bounds.y), "width" in e || (e.width = e.bounds.w), "height" in e || (e.height = e.bounds.h)) : typeof e.left == "number" && typeof e.top == "number" && typeof e.width == "number" && typeof e.height == "number" && (e.bounds = {
      x: e.left,
      y: e.top,
      w: e.width,
      h: e.height
    }), typeof e.lineWidth == "number" && !("strokeWidth" in e) && (e.strokeWidth = e.lineWidth), e;
  }
  function av(n, e) {
    return ov({
      ok: (n == null ? void 0 : n.ok) ?? true,
      space: (n == null ? void 0 : n.space) ?? "screen",
      bounds: n == null ? void 0 : n.bounds,
      points: n == null ? void 0 : n.points,
      _constraints: n == null ? void 0 : n._constraints,
      _meta: n == null ? void 0 : n._meta,
      ...lv(n),
      ...e
    });
  }
  function lv(n) {
    if (!n) return {};
    const e = {};
    for (const t of iv(n)) e[t] = n[t];
    return e;
  }
  function cv(n, e) {
    let t = false;
    e.frame > n.frame && (n.frame = e.frame);
    for (const r of e.removed ?? []) r in n.values && (delete n.values[r], t = true);
    for (const [r, s] of Object.entries(e.updates ?? {})) {
      const o = n.values[r];
      (!o || JSON.stringify(o) !== JSON.stringify(s)) && (n.values[r] = s, t = true);
    }
    for (const [r, s] of Object.entries(e.propUpdates ?? {})) {
      const o = av(n.values[r], s), l = n.values[r];
      (!l || JSON.stringify(l) !== JSON.stringify(o)) && (n.values[r] = o, t = true);
    }
    for (const [r, s] of Object.entries(e.propRemoved ?? {})) {
      const o = n.values[r];
      if (!o) continue;
      let l = false;
      for (const u of s) u in o && (delete o[u], l = true);
      l && (t = true);
    }
    return t;
  }
  function uv(n) {
    return {
      frame: 0,
      values: {}
    };
  }
  function dv(n, e, t) {
    if (typeof n == "string" || n === null) return {
      url: n,
      atlasX: 0,
      atlasY: 0,
      tileWidth: e,
      tileHeight: t,
      strideX: e,
      strideY: t,
      pixelAspectX: 1,
      pixelAspectY: 1,
      wrap: "repeat",
      sampling: "pixel",
      mipmaps: false,
      gutterX: 0,
      gutterY: 0,
      pixelArt: true,
      blend: "replace",
      opacity: 1,
      colorSpace: "srgb",
      premultipliedAlpha: false
    };
    const r = n.tileWidth ?? e, s = n.tileHeight ?? t;
    return {
      id: n.id,
      url: n.url,
      atlasX: n.atlasX ?? 0,
      atlasY: n.atlasY ?? 0,
      atlasWidth: n.atlasWidth,
      atlasHeight: n.atlasHeight,
      tileWidth: r,
      tileHeight: s,
      strideX: n.strideX ?? r,
      strideY: n.strideY ?? s,
      tileCount: n.tileCount,
      tilesPerSet: n.tilesPerSet,
      rowsPerSet: n.rowsPerSet,
      pixelAspectX: n.pixelAspectX ?? 1,
      pixelAspectY: n.pixelAspectY ?? 1,
      wrap: n.wrap ?? "repeat",
      sampling: n.sampling ?? (n.pixelArt === false ? "linear" : "pixel"),
      mipmaps: n.mipmaps ?? false,
      gutterX: n.gutterX ?? 0,
      gutterY: n.gutterY ?? 0,
      pixelArt: n.pixelArt ?? ![
        "linear",
        "mipmap"
      ].includes(String(n.sampling)),
      blend: n.blend ?? "replace",
      opacity: n.opacity ?? 1,
      colorSpace: n.colorSpace ?? "srgb",
      premultipliedAlpha: n.premultipliedAlpha ?? false,
      tint: n.tint
    };
  }
  class hc {
    constructor() {
      __publicField(this, "canvas");
      __publicField(this, "context");
      __publicField(this, "mapData", new Uint16Array(1));
      __publicField(this, "mopData", new Uint16Array(1));
      __publicField(this, "mapWidth", 120);
      __publicField(this, "mapHeight", 100);
      __publicField(this, "viewport", new nv());
      __publicField(this, "tileRotate", 0);
      __publicField(this, "tileLayer", 0);
      __publicField(this, "atlasTileWidth", 16);
      __publicField(this, "atlasTileHeight", 16);
      __publicField(this, "tileLayers", []);
      __publicField(this, "tileTextureURLs", null);
    }
    get tileWidth() {
      return this.atlasTileWidth;
    }
    set tileWidth(e) {
      this.atlasTileWidth = e;
    }
    get tileHeight() {
      return this.atlasTileHeight;
    }
    set tileHeight(e) {
      this.atlasTileHeight = e;
    }
    get panX() {
      return this.viewport.panX;
    }
    set panX(e) {
      this.viewport.panX = e;
    }
    get panXMin() {
      return this.viewport.panXMin;
    }
    set panXMin(e) {
      this.viewport.panXMin = e;
    }
    get panXMax() {
      return this.viewport.panXMax;
    }
    set panXMax(e) {
      this.viewport.panXMax = e;
    }
    get panY() {
      return this.viewport.panY;
    }
    set panY(e) {
      this.viewport.panY = e;
    }
    get panYMin() {
      return this.viewport.panYMin;
    }
    set panYMin(e) {
      this.viewport.panYMin = e;
    }
    get panYMax() {
      return this.viewport.panYMax;
    }
    set panYMax(e) {
      this.viewport.panYMax = e;
    }
    get screenWidth() {
      return this.viewport.screenWidth;
    }
    set screenWidth(e) {
      this.viewport.screenWidth = e;
    }
    get screenHeight() {
      return this.viewport.screenHeight;
    }
    set screenHeight(e) {
      this.viewport.screenHeight = e;
    }
    get screenAnchorX() {
      return this.viewport.screenAnchorX;
    }
    set screenAnchorX(e) {
      this.viewport.screenAnchorX = e;
    }
    get screenAnchorY() {
      return this.viewport.screenAnchorY;
    }
    set screenAnchorY(e) {
      this.viewport.screenAnchorY = e;
    }
    get zoom() {
      return this.viewport.zoom;
    }
    set zoom(e) {
      this.viewport.zoom = e;
    }
    get zoomMin() {
      return this.viewport.zoomMin;
    }
    set zoomMin(e) {
      this.viewport.zoomMin = e;
    }
    get zoomMax() {
      return this.viewport.zoomMax;
    }
    set zoomMax(e) {
      this.viewport.zoomMax = e;
    }
    syncViewportMapSize() {
      this.viewport.configure({
        mapWidth: this.mapWidth,
        mapHeight: this.mapHeight,
        tileWidth: 1,
        tileHeight: 1
      });
    }
    async initialize(e, t, r, s, o, l, u, d, f) {
      this.canvas = e, this.context = t, this.mapData = r, this.mopData = s, this.mapWidth = o, this.mapHeight = l, this.atlasTileWidth = u, this.atlasTileHeight = d, this.tileLayers = f.map((v) => dv(v, u, d)), this.tileTextureURLs = this.tileLayers.map((v) => v.url), this.panXMax = this.mapWidth, this.panYMax = this.mapHeight, this.syncViewportMapSize();
    }
    cssLayoutSize() {
      if (!this.canvas) return {
        width: 0,
        height: 0,
        backingStoreScale: 1
      };
      const e = this.canvas.getBoundingClientRect(), t = e.width > 0 ? e.width : this.canvas.clientWidth, r = e.height > 0 ? e.height : this.canvas.clientHeight;
      return t <= 0 || r <= 0 ? {
        width: 0,
        height: 0,
        backingStoreScale: 1
      } : {
        width: t,
        height: r,
        backingStoreScale: this.canvas.width / t
      };
    }
    backingStoreScale() {
      return this.cssLayoutSize().backingStoreScale;
    }
    cssPixelsPerTile() {
      return this.atlasTileWidth * 4 * this.zoom / this.backingStoreScale();
    }
    setScreenSize(e, t, r, s = false) {
      this.viewport.setScreenSize(e, t), this.applyViewportScreenScale(r, s);
    }
    syncViewportScreenScale(e = false) {
      const { width: t, height: r, backingStoreScale: s } = this.cssLayoutSize();
      t <= 0 || r <= 0 || this.setScreenSize(t, r, s, e);
    }
    applyViewportScreenScale(e, t = false) {
      const r = e && e > 0 ? e : this.backingStoreScale(), s = this.viewport.zoom;
      if (s <= 0 || r <= 0) return;
      const o = this.atlasTileWidth * 4 * this.zoom / r;
      this.viewport.configure({
        tileWidth: 1,
        tileHeight: 1,
        screenZoomFactor: o / s
      }), t && this.updatePanBounds();
    }
    devicePixelsPerTile() {
      return this.atlasTileWidth * 4 * this.zoom;
    }
    worldTileToDevice(e, t) {
      var _a2, _b2;
      const r = ((_a2 = this.canvas) == null ? void 0 : _a2.width) ?? 0, s = ((_b2 = this.canvas) == null ? void 0 : _b2.height) ?? 0, o = this.atlasTileWidth * 4 * this.zoom, l = this.atlasTileHeight * 4 * this.zoom;
      return [
        r / 2 + (e - this.panX) * o,
        s / 2 + (t - this.panY) * l
      ];
    }
    worldPixelToDevice(e, t) {
      return this.worldTileToDevice(e / this.atlasTileWidth, t / this.atlasTileHeight);
    }
    updatePanBounds() {
      if (this.cssPixelsPerTile() <= 0 || this.viewport.screenWidth <= 0 || this.viewport.screenHeight <= 0) return;
      const t = 0, r = this.mapWidth, s = 0, o = this.mapHeight;
      this.viewport.configure({
        panXMin: t,
        panXMax: r,
        panYMin: s,
        panYMax: o
      }), (this.viewport.panX < t || this.viewport.panX > r || this.viewport.panY < s || this.viewport.panY > o) && this.viewport.panTo(this.viewport.panX, this.viewport.panY);
    }
    panTo(e, t) {
      this.viewport.panTo(e, t);
    }
    panBy(e, t) {
      this.viewport.panBy(e, t);
    }
    panToKeepWorldAtScreen(e, t) {
      this.viewport.panToKeepWorldAtScreen(e, t);
    }
    zoomTo(e) {
      this.viewport.zoomTo(e), this.updatePanBounds();
    }
    zoomBy(e) {
      this.zoomTo(this.zoom * e);
    }
  }
  class fc {
    constructor(e) {
      __publicField(this, "counts", /* @__PURE__ */ new Map());
      this.prefix = e;
    }
    report(e, t = "error") {
      const r = (this.counts.get(e) ?? 0) + 1;
      if (this.counts.set(e, r), r === 1 || Math.log10(r) % 1 === 0) {
        const s = `${this.prefix} ${e}${r > 1 ? ` (seen ${r} times)` : ""}`;
        t === "error" ? console.error(s) : console.warn(s);
      }
      return r;
    }
  }
  function pc(n, e, t) {
    console.warn(`[${n}] sprite sheet ${e} did not load; its sprites will be missing:`, t);
  }
  const Qs = 24, hv = [
    1,
    1,
    1,
    1
  ], Oa = "", fv = `
struct Screen { size: vec4<f32> };
@group(0) @binding(0) var<uniform> screen: Screen;
@group(0) @binding(1) var sheet: texture_2d<f32>;
@group(0) @binding(2) var sheetSampler: sampler;

struct QuadIn {
	@location(0) dest: vec4<f32>,   // x, y, w, h (device pixels)
	@location(1) src: vec4<f32>,    // x, y, w, h (sheet pixels; negative w or h flips)
	@location(2) color: vec4<f32>,
	@location(3) color2: vec4<f32>,
	@location(4) dash: vec4<f32>,   // length, axis (0 x, 1 y), origin, offset
	@location(5) xform: vec4<f32>,  // opacity, rotation, pivot x, pivot y
};

struct VOut {
	@builtin(position) position: vec4<f32>,
	@location(0) uv: vec2<f32>,
	@location(1) local: vec2<f32>,
	@location(2) color: vec4<f32>,
	@location(3) color2: vec4<f32>,
	@location(4) dash: vec4<f32>,
	@location(5) opacity: f32,
};

@vertex
fn vs(@builtin(vertex_index) v: u32, q: QuadIn) -> VOut {
	var corners = array<vec2<f32>, 6>(
		vec2<f32>(0.0, 0.0), vec2<f32>(1.0, 0.0), vec2<f32>(0.0, 1.0),
		vec2<f32>(1.0, 0.0), vec2<f32>(1.0, 1.0), vec2<f32>(0.0, 1.0)
	);
	let c = corners[v];
	let local = q.dest.xy + c * q.dest.zw;
	let d = local - q.xform.zw;
	let cs = cos(q.xform.y);
	let sn = sin(q.xform.y);
	let p = q.xform.zw + vec2<f32>(d.x * cs - d.y * sn, d.x * sn + d.y * cs);
	var out: VOut;
	out.position = vec4<f32>(p.x / screen.size.x * 2.0 - 1.0, 1.0 - p.y / screen.size.y * 2.0, 0.0, 1.0);
	out.uv = (q.src.xy + c * q.src.zw) / vec2<f32>(textureDimensions(sheet));
	out.local = local;
	out.color = q.color;
	out.color2 = q.color2;
	out.dash = q.dash;
	out.opacity = q.xform.x;
	return out;
}

@fragment
fn fs(i: VOut) -> @location(0) vec4<f32> {
	var c = i.color;
	if (i.dash.x > 0.0) {
		let along = select(i.local.x, i.local.y, i.dash.y > 0.5);
		let k = floor((along - i.dash.z + i.dash.w) / i.dash.x);
		if (k - 2.0 * floor(k / 2.0) > 0.5) { c = i.color2; }
	}
	let t = textureSampleLevel(sheet, sheetSampler, i.uv, 0.0) * c;
	let a = t.a * i.opacity;
	return vec4<f32>(t.rgb * a, a);
}`;
  class pv {
    constructor(e, t) {
      __publicField(this, "screenBuffer");
      __publicField(this, "pipeline");
      __publicField(this, "sampler");
      __publicField(this, "sheets", /* @__PURE__ */ new Map());
      __publicField(this, "buffers", []);
      __publicField(this, "onSheetLoaded", null);
      this.device = e, this.screenBuffer = e.createBuffer({
        size: 16,
        usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST
      }), this.sampler = e.createSampler({
        magFilter: "nearest",
        minFilter: "nearest"
      });
      const r = e.createShaderModule({
        code: fv
      }), s = GPUShaderStage.VERTEX | GPUShaderStage.FRAGMENT, o = e.createBindGroupLayout({
        entries: [
          {
            binding: 0,
            visibility: s,
            buffer: {
              type: "uniform"
            }
          },
          {
            binding: 1,
            visibility: s,
            texture: {
              sampleType: "float"
            }
          },
          {
            binding: 2,
            visibility: GPUShaderStage.FRAGMENT,
            sampler: {
              type: "filtering"
            }
          }
        ]
      });
      this.pipeline = e.createRenderPipeline({
        layout: e.createPipelineLayout({
          bindGroupLayouts: [
            o
          ]
        }),
        vertex: {
          module: r,
          entryPoint: "vs",
          buffers: [
            {
              arrayStride: Qs * 4,
              stepMode: "instance",
              attributes: [
                0,
                1,
                2,
                3,
                4,
                5
              ].map((l) => ({
                shaderLocation: l,
                offset: l * 16,
                format: "float32x4"
              }))
            }
          ]
        },
        fragment: {
          module: r,
          entryPoint: "fs",
          targets: [
            {
              format: t,
              blend: {
                color: {
                  srcFactor: "one",
                  dstFactor: "one-minus-src-alpha",
                  operation: "add"
                },
                alpha: {
                  srcFactor: "one",
                  dstFactor: "one-minus-src-alpha",
                  operation: "add"
                }
              }
            }
          ]
        },
        primitive: {
          topology: "triangle-list"
        }
      }), this.upload(Oa, 1, 1, new Uint8Array([
        255,
        255,
        255,
        255
      ]));
    }
    encode(e, t, r, s, o = 0) {
      const l = s.flatMap((y) => y.quads);
      if (!l.length) return;
      this.device.queue.writeBuffer(this.screenBuffer, 0, new Float32Array([
        t,
        r,
        0,
        0
      ]));
      const u = new Float32Array(l.length * Qs), d = [];
      let f = 0;
      for (const y of l) {
        const k = y.sheetUrl ?? Oa, M = this.sheet(k);
        if (typeof M == "string") continue;
        const m = k !== Oa;
        let A = m ? y.srcX ?? 0 : 0, L = m ? y.srcY ?? 0 : 0, S = m ? y.srcW ?? M.width : 1, C = m ? y.srcH ?? M.height : 1;
        y.flipX && ([A, S] = [
          A + S,
          -S
        ]), y.flipY && ([L, C] = [
          L + C,
          -C
        ]);
        const E = y.color ?? hv, R = f * Qs;
        u.set([
          y.x,
          y.y,
          y.w,
          y.h,
          A,
          L,
          S,
          C
        ], R), u.set(E, R + 8), u.set(y.color2 ?? E, R + 12), u.set([
          y.dash ?? 0,
          y.axis === "y" ? 1 : 0,
          y.origin ?? 0,
          y.offset ?? 0
        ], R + 16), u.set([
          y.opacity ?? 1,
          y.rotation ?? 0,
          y.pivotX ?? y.x + y.w / 2,
          y.pivotY ?? y.y + y.h / 2
        ], R + 20);
        const F = d[d.length - 1];
        F && F.bindGroup === M.bindGroup ? F.count++ : d.push({
          bindGroup: M.bindGroup,
          first: f,
          count: 1
        }), f++;
      }
      if (!f) return;
      const v = f * Qs * 4;
      let g = this.buffers[o] ?? null;
      (!g || g.size < v) && (g == null ? void 0 : g.destroy(), g = this.buffers[o] = this.device.createBuffer({
        size: Math.max(1024, 2 ** Math.ceil(Math.log2(v))),
        usage: GPUBufferUsage.VERTEX | GPUBufferUsage.COPY_DST
      })), this.device.queue.writeBuffer(g, 0, u, 0, f * Qs), e.setPipeline(this.pipeline), e.setVertexBuffer(0, g);
      for (const y of d) e.setBindGroup(0, y.bindGroup), e.draw(6, y.count, 0, y.first);
    }
    upload(e, t, r, s) {
      const o = this.device.createTexture({
        size: [
          t,
          r,
          1
        ],
        format: "rgba8unorm",
        usage: GPUTextureUsage.TEXTURE_BINDING | GPUTextureUsage.COPY_DST
      });
      this.device.queue.writeTexture({
        texture: o
      }, s, {
        bytesPerRow: t * 4,
        rowsPerImage: r
      }, [
        t,
        r,
        1
      ]);
      const l = this.device.createBindGroup({
        layout: this.pipeline.getBindGroupLayout(0),
        entries: [
          {
            binding: 0,
            resource: {
              buffer: this.screenBuffer
            }
          },
          {
            binding: 1,
            resource: o.createView()
          },
          {
            binding: 2,
            resource: this.sampler
          }
        ]
      });
      this.sheets.set(e, {
        bindGroup: l,
        width: t,
        height: r
      });
    }
    sheet(e) {
      const t = this.sheets.get(e);
      return t || (this.sheets.set(e, "loading"), mc(e).then(({ width: r, height: s, data: o }) => {
        var _a2;
        this.upload(e, r, s, o), (_a2 = this.onSheetLoaded) == null ? void 0 : _a2.call(this);
      }).catch((r) => {
        pc("WebGPUTileRenderer", e, r), this.sheets.set(e, "failed");
      }), "loading");
    }
  }
  async function mc(n) {
    const e = await fetch(n);
    if (!e.ok) throw new Error(`sprite sheet ${n}: ${e.status}`);
    const t = await createImageBitmap(await e.blob(), {
      premultiplyAlpha: "none",
      colorSpaceConversion: "none"
    }), s = new OffscreenCanvas(t.width, t.height).getContext("2d");
    s.drawImage(t, 0, 0);
    const o = s.getImageData(0, 0, t.width, t.height);
    return mv(o.data), {
      width: o.width,
      height: o.height,
      data: o.data
    };
  }
  function mv(n) {
    for (let s = 3; s < n.length; s += 4) if (n[s] < 255) return;
    const [e, t, r] = [
      n[0],
      n[1],
      n[2]
    ];
    for (let s = 0; s < n.length; s += 4) n[s] === e && n[s + 1] === t && n[s + 2] === r && (n[s + 3] = 0);
  }
  function mo(n) {
    return `rgba(${Math.round(n[0] * 255)},${Math.round(n[1] * 255)},${Math.round(n[2] * 255)},${n[3]})`;
  }
  function vv(n) {
    return !n || n[0] >= 1 && n[1] >= 1 && n[2] >= 1;
  }
  class gv {
    constructor() {
      __publicField(this, "sheets", /* @__PURE__ */ new Map());
      __publicField(this, "scratch", null);
      __publicField(this, "onSheetLoaded", null);
    }
    drawQuads(e, t) {
      for (const r of t) {
        const s = r.opacity ?? 1;
        if (s <= 0) continue;
        e.save();
        const o = r.rotation ?? 0;
        if (o) {
          const l = r.pivotX ?? r.x + r.w / 2, u = r.pivotY ?? r.y + r.h / 2;
          e.translate(l, u), e.rotate(o), e.translate(-l, -u);
        }
        e.globalAlpha = s, r.sheetUrl ? this.drawSheetQuad(e, r) : r.dash && r.color2 ? this.drawDashedQuad(e, r) : (e.fillStyle = mo(r.color ?? [
          1,
          1,
          1,
          1
        ]), e.fillRect(r.x, r.y, r.w, r.h)), e.restore();
      }
    }
    drawFrames(e, t, r) {
      for (const s of t) bv(e, s, r);
    }
    drawSheetQuad(e, t) {
      const r = this.sheet(t.sheetUrl);
      if (typeof r == "string") return;
      const s = t.srcX ?? 0, o = t.srcY ?? 0, l = t.srcW ?? r.width, u = t.srcH ?? r.height;
      let d = r, f = s, v = o;
      const g = t.color;
      if (!vv(g)) {
        const y = this.scratch ?? (this.scratch = document.createElement("canvas"));
        (y.width < l || y.height < u) && (y.width = Math.max(y.width, l), y.height = Math.max(y.height, u));
        const k = y.getContext("2d");
        k.globalCompositeOperation = "copy", k.drawImage(r, s, o, l, u, 0, 0, l, u), k.globalCompositeOperation = "multiply", k.fillStyle = mo([
          g[0],
          g[1],
          g[2],
          1
        ]), k.fillRect(0, 0, l, u), k.globalCompositeOperation = "destination-in", k.drawImage(r, s, o, l, u, 0, 0, l, u), k.globalCompositeOperation = "source-over", d = y, f = 0, v = 0;
      }
      g && g[3] < 1 && (e.globalAlpha *= g[3]), e.imageSmoothingEnabled = false, e.translate(t.x + (t.flipX ? t.w : 0), t.y + (t.flipY ? t.h : 0)), e.scale(t.flipX ? -1 : 1, t.flipY ? -1 : 1), e.drawImage(d, f, v, l, u, 0, 0, t.w, t.h);
    }
    drawDashedQuad(e, t) {
      const r = t.axis === "y", s = r ? t.y : t.x, o = r ? t.h : t.w, l = t.dash, u = t.origin ?? 0, d = t.offset ?? 0, f = (v) => {
        const g = Math.floor((s + v + 0.5 - u + d) / l);
        return g - 2 * Math.floor(g / 2) > 0.5 ? t.color2 : t.color ?? [
          1,
          1,
          1,
          1
        ];
      };
      yv(Math.ceil(o), f, (v, g, y) => {
        e.fillStyle = mo(y), r ? e.fillRect(t.x, t.y + v, t.w, g) : e.fillRect(t.x + v, t.y, g, t.h);
      });
    }
    sheet(e) {
      const t = this.sheets.get(e);
      return t || (this.sheets.set(e, "loading"), mc(e).then(({ width: r, height: s, data: o }) => {
        var _a2;
        const l = document.createElement("canvas");
        l.width = r, l.height = s, l.getContext("2d").putImageData(new ImageData(o, r, s), 0, 0), this.sheets.set(e, l), (_a2 = this.onSheetLoaded) == null ? void 0 : _a2.call(this);
      }).catch((r) => {
        pc("CanvasTileRenderer", e, r), this.sheets.set(e, "failed");
      }), "loading");
    }
  }
  function yv(n, e, t) {
    let r = 0;
    for (; r < n; ) {
      const s = e(r);
      let o = r + 1;
      for (; o < n && e(o) === s; ) o++;
      t(r, o - r, s), r = o;
    }
  }
  function bv(n, e, t) {
    const { l: r, t: s, r: o, b: l } = e, u = e.inner, d = e.code, f = e.outer, v = u + d + f;
    if (v <= 0) return;
    const g = u + d, y = r - g, k = s - g, M = o + g, m = l + g, A = M - y, L = m - k, S = (e.march ?? 0) * t, C = ($, D) => {
      const W = $ + 0.5, me = D + 0.5, be = Math.floor(Math.max(r - W, W - o, s - me, me - l));
      if (be < 0 || be >= v) return null;
      const K = me < s, re = me > l, X = !K && !re && W < r, Q = K || X;
      if (be < u) return Q ? e.innerTL : e.innerBR;
      if (be < g) {
        if (e.dash <= 0) return e.code1;
        let ue;
        K ? ue = W - y : !X && !re ? ue = A + (me - k) : re ? ue = A + L + (M - W) : ue = 2 * A + L + (m - me);
        const Y = Math.floor((ue - S) / e.dash);
        return Y - 2 * Math.floor(Y / 2) > 0.5 ? e.code2 : e.code1;
      }
      return Q ? e.outerTL : e.outerBR;
    }, E = ($, D, W, me, be) => {
      !me || me[3] <= 0 || (n.fillStyle = mo(me), be ? n.fillRect($, D, 1, W) : n.fillRect($, D, W, 1));
    }, R = ($) => {
      const D = r - v;
      let W = 0;
      const me = o - r + 2 * v;
      for (; W < me; ) {
        const be = C(D + W, $);
        let K = W + 1;
        for (; K < me && C(D + K, $) === be; ) K++;
        E(D + W, $, K - W, be, false), W = K;
      }
    };
    for (let $ = s - v; $ < s; $++) R($);
    for (let $ = l; $ < l + v; $++) R($);
    const F = ($) => {
      let D = 0;
      const W = l - s;
      for (; D < W; ) {
        const me = C($, s + D);
        let be = D + 1;
        for (; be < W && C($, s + be) === me; ) be++;
        E($, s + D, be - D, me, true), D = be;
      }
    };
    for (let $ = r - v; $ < r; $++) F($);
    for (let $ = o; $ < o + v; $++) F($);
  }
  function vc() {
    return {
      sprites: [],
      extra: [],
      tileCursors: [],
      pointers: [],
      cursorScale: "auto",
      cursorSteps: Cm,
      cursorStyle: {},
      palette: "x11",
      pointerScale: "auto",
      show: {
        sprites: true,
        tileCursors: true,
        pointers: true
      }
    };
  }
  const wv = 0.6;
  function Go(n, e) {
    return n.cursorScale !== "auto" ? Math.max(1, Math.round(n.cursorScale)) : Im(e.devicePixelsPerTile(), n.cursorSteps);
  }
  function gc(n) {
    return n.show.tileCursors && n.tileCursors.some((e) => !!e.march || !!e.throb);
  }
  function yc(n, e, t) {
    if (!n.show.tileCursors) return [];
    const r = gu[n.palette] ?? gu.x11, s = Go(n, e), o = n.cursorStyle, l = 0.5 - 0.5 * Math.cos(2 * Math.PI * t / wv);
    return n.tileCursors.map((u) => {
      const [d, f] = e.worldTileToDevice(u.tileX, u.tileY), [v, g] = e.worldTileToDevice(u.tileX + u.tilesW, u.tileY + u.tilesH), y = s + Math.round((u.throb ?? 0) * s * l), k = Rm(u, r, o.look ?? "bevel");
      return {
        l: Gi(d),
        t: Gi(f),
        r: Gi(v),
        b: Gi(g),
        inner: (o.inner ?? 1) * y,
        code: (o.color ?? 1) * y,
        outer: (o.outer ?? 1) * y,
        dash: k.dashed ? (o.dash ?? 4) * s : 0,
        march: (u.march ?? 0) * s,
        ...k
      };
    });
  }
  function bc(n, e) {
    if (!n.show.pointers) return [];
    const t = n.pointerScale === "auto" ? Math.max(1, Math.round(e.backingStoreScale())) : n.pointerScale;
    return n.pointers.flatMap((r) => Lm(r, t));
  }
  class Yd extends hc {
    constructor() {
      super();
      __publicField(this, "atlases", []);
      __publicField(this, "overlayCanvas", new gv());
      __publicField(this, "drawnTiles", null);
      __publicField(this, "drawnKey", "");
      __publicField(this, "drawnAtlas", null);
      __publicField(this, "drawnMap", null);
      __publicField(this, "drawnMop", null);
      __publicField(this, "overlays", vc());
      __publicField(this, "onNeedsRender", null);
      this.overlayCanvas.onSheetLoaded = () => {
        var _a2;
        return (_a2 = this.onNeedsRender) == null ? void 0 : _a2.call(this);
      };
    }
    cursorUnit() {
      return Go(this.overlays, this);
    }
    animating() {
      return gc(this.overlays);
    }
    async initialize(e, t, r, s, o, l, u, d, f) {
      await super.initialize(e, t, r, s, o, l, u, d, f), this.context = t, this.zoom = 1, this.atlases = await Promise.all(this.tileLayers.map((v) => v.url ? _v(v) : null));
    }
    render() {
      var _a2;
      if (!this.canvas || !this.context) throw new Error("CanvasTileRenderer requires an initialized canvas and 2D context.");
      const e = this.atlases[this.tileLayer] ?? this.atlases.find((s) => s !== null);
      if (!e) return;
      this.syncViewportScreenScale(false);
      const t = [
        this.canvas.width,
        this.canvas.height,
        this.panX,
        this.panY,
        this.zoom,
        this.tileLayer,
        this.tileWidth,
        this.tileHeight
      ].join(","), r = !ku(this.drawnMap, this.mapData) || !ku(this.drawnMop, this.mopData);
      if (!this.drawnTiles || t !== this.drawnKey || e !== this.drawnAtlas || r) {
        const s = Om({
          renderer: "canvas",
          output: {
            format: "rgba8",
            width: this.canvas.width,
            height: this.canvas.height
          },
          map: {
            width: this.mapWidth,
            height: this.mapHeight,
            tile_width: this.tileWidth,
            tile_height: this.tileHeight,
            tileset_url: ((_a2 = this.tileTextureURLs) == null ? void 0 : _a2[this.tileLayer]) ?? void 0
          },
          viewport: {
            width: this.canvas.width,
            height: this.canvas.height,
            centerX: this.panX,
            centerY: this.panY,
            zoom: 4 * this.zoom
          }
        });
        this.context.imageSmoothingEnabled = ![
          "pixel",
          "nearest"
        ].includes(e.sampling ?? "pixel");
        const o = Fm(s, this.mapData, e, this.mopData), l = new Uint8ClampedArray(o.data), u = this.drawnTiles ?? (this.drawnTiles = document.createElement("canvas"));
        u.width = o.width, u.height = o.height, u.getContext("2d").putImageData(new ImageData(l, o.width, o.height), 0, 0), this.drawnKey = t, this.drawnAtlas = e, this.drawnMap = Su(this.drawnMap, this.mapData), this.drawnMop = Su(this.drawnMop, this.mopData);
      }
      this.context.save(), this.context.globalCompositeOperation = "copy", this.context.imageSmoothingEnabled = false, this.context.drawImage(this.drawnTiles, 0, 0), this.context.restore(), this.drawOverlays(this.context);
    }
    drawOverlays(e) {
      const t = this.overlays;
      e.save(), e.imageSmoothingEnabled = false, e.globalCompositeOperation = "source-over", this.overlayCanvas.drawQuads(e, [
        ...t.show.sprites ? t.sprites : [],
        ...t.extra.flatMap((s) => s.quads)
      ]);
      const r = performance.now() / 1e3;
      this.overlayCanvas.drawFrames(e, yc(t, this, r), r), this.overlayCanvas.drawQuads(e, bc(t, this)), e.restore();
    }
  }
  function ku(n, e) {
    if (!n || !e || n.length !== e.length) return false;
    for (let t = 0; t < n.length; t++) if (n[t] !== e[t]) return false;
    return true;
  }
  function Su(n, e) {
    return e ? ((!n || n.length !== e.length) && (n = new Uint16Array(e.length)), n.set(e), n) : null;
  }
  async function _v(n) {
    const e = await kv(n.url), t = document.createElement("canvas");
    t.width = e.width, t.height = e.height;
    const r = t.getContext("2d");
    if (!r) throw new Error("Could not create temporary 2D context for tile atlas.");
    r.drawImage(e, 0, 0);
    const s = r.getImageData(0, 0, e.width, e.height);
    return {
      width: e.width,
      height: e.height,
      atlasX: n.atlasX,
      atlasY: n.atlasY,
      atlasWidth: n.atlasWidth,
      atlasHeight: n.atlasHeight,
      tileWidth: n.tileWidth,
      tileHeight: n.tileHeight,
      strideX: n.strideX,
      strideY: n.strideY,
      tileCount: n.tileCount,
      tilesPerSet: n.tilesPerSet,
      rowsPerSet: n.rowsPerSet,
      pixelAspectX: n.pixelAspectX,
      pixelAspectY: n.pixelAspectY,
      sampling: n.sampling,
      mipmaps: n.mipmaps,
      gutterX: n.gutterX,
      gutterY: n.gutterY,
      wrap: n.wrap,
      blend: n.blend,
      opacity: n.opacity,
      tint: n.tint,
      data: s.data
    };
  }
  function kv(n) {
    return new Promise((e, t) => {
      const r = new Image();
      r.crossOrigin = "anonymous", r.onload = () => e(r), r.onerror = () => t(new Error(`Failed to load tile atlas: ${n}`)), r.src = n;
    });
  }
  const Sv = `
vec2 hash2(uvec3 seed) {
	uvec3 v = seed * 1664525u + 1013904223u;
	v.x += v.y * v.z; v.y += v.z * v.x; v.z += v.x * v.y;
	v ^= v >> uvec3(16u);
	v.x += v.y * v.z; v.y += v.z * v.x; v.z += v.x * v.y;
	return vec2(v.xy) / 4294967296.0;
}`, xv = `#version 300 es
precision highp float;
uniform vec4 u_screen;
uniform vec4 u_map;
uniform vec4 u_params;
out vec2 v_screenTile;
void main() {
	vec2 positions[6] = vec2[6](
		vec2(-1.0,  1.0), vec2( 1.0,  1.0), vec2(-1.0, -1.0),
		vec2( 1.0,  1.0), vec2(-1.0, -1.0), vec2( 1.0, -1.0));
	vec2 position = positions[gl_VertexID];
	float px = u_screen.z * u_map.z;
	float py = u_screen.w * u_map.w;
	float z = u_params.x;
	float worldX = (px + (position.x * u_screen.x * 0.5 / z)) / u_map.z;
	float worldY = (py - (position.y * u_screen.y * 0.5 / z)) / u_map.w;
	gl_Position = vec4(position, 0.0, 1.0);
	v_screenTile = vec2(worldX, worldY);
}`, Tv = `#version 300 es
precision highp float;
precision highp int;
precision highp usampler2D;
uniform vec4 u_screen;
uniform vec4 u_map;
uniform vec4 u_atlas;
uniform vec4 u_sets;
uniform vec4 u_atlasRect;
uniform vec4 u_policy;
uniform vec4 u_params;
uniform usampler2D u_mapTexture;
uniform usampler2D u_mopTexture;
uniform sampler2D u_tiles;
in vec2 v_screenTile;
out vec4 outColor;
${Sv}
void main() {
	// As the WebGPU renderer's shader: see its comments.
	float footprint = 1.0 / (u_params.x * u_map.z);
	float texelsPerPixel = footprint * u_atlas.x;
	float ditherAmount = u_params.z * footprint * smoothstep(0.75, 1.5, texelsPerPixel);
	vec2 pixel = vec2(gl_FragCoord.x, u_screen.y - gl_FragCoord.y);
	uvec3 seed = uvec3(uvec2(pixel), uint(u_params.w));
	vec2 screenTile = v_screenTile + (hash2(seed) - vec2(0.5)) * ditherAmount;
	vec2 tileCoord = floor(screenTile);
	bool outside = tileCoord.x < 0.0 || tileCoord.y < 0.0 || tileCoord.x >= u_map.x || tileCoord.y >= u_map.y;
	ivec2 mapCoord = ivec2(clamp(int(tileCoord.y), 0, int(u_map.y) - 1), clamp(int(tileCoord.x), 0, int(u_map.x) - 1));
	int cellValue = outside ? 0 : int(texelFetch(u_mapTexture, mapCoord, 0).x);
	int mopValue = outside ? 0 : int(texelFetch(u_mopTexture, mapCoord, 0).x);
	int tileSet = mopValue & 0xff;
	int tilesPerRow = int(u_sets.x);
	int tilesPerSet = int(u_sets.y);
	int rowsPerSet = int(u_sets.z);
	int setsPerTexture = int(u_sets.w);
	int tileCount = int(u_policy.x);
	bool wrapTiles = u_policy.y > 0.5;
	int rawTileValue = ((cellValue & 0x03ff) + int(u_params.y) + (10 * tilesPerSet)) % tilesPerSet;
	int mapTileValue = wrapTiles ? rawTileValue % tileCount : clamp(rawTileValue, 0, tileCount - 1);
	int tileValue = outside ? 0 : mapTileValue;
	int tileCol = tileValue % tilesPerRow;
	int tileRow = (tileValue / tilesPerRow) + ((tileSet % setsPerTexture) * rowsPerSet);
	vec2 positionInTile = outside ? vec2(0.5) : fract(screenTile);
	vec2 tilePixel = u_atlasRect.xy + vec2(float(tileCol), float(tileRow)) * u_atlas.zw + positionInTile * u_atlas.xy;
	vec2 tileUv = tilePixel / vec2(textureSize(u_tiles, 0));
	outColor = textureLod(u_tiles, tileUv, 0.0);
}`, Ev = `#version 300 es
precision highp float;
uniform vec4 u_size;
uniform sampler2D u_sheet;
layout(location = 0) in vec4 a_dest;
layout(location = 1) in vec4 a_src;
layout(location = 2) in vec4 a_color;
layout(location = 3) in vec4 a_color2;
layout(location = 4) in vec4 a_dash;
layout(location = 5) in vec4 a_xform;
out vec2 v_uv;
out vec2 v_local;
out vec4 v_color;
out vec4 v_color2;
out vec4 v_dash;
out float v_opacity;
void main() {
	vec2 corners[6] = vec2[6](
		vec2(0.0, 0.0), vec2(1.0, 0.0), vec2(0.0, 1.0),
		vec2(1.0, 0.0), vec2(1.0, 1.0), vec2(0.0, 1.0));
	vec2 c = corners[gl_VertexID];
	vec2 local = a_dest.xy + c * a_dest.zw;
	vec2 d = local - a_xform.zw;
	float cs = cos(a_xform.y);
	float sn = sin(a_xform.y);
	vec2 p = a_xform.zw + vec2(d.x * cs - d.y * sn, d.x * sn + d.y * cs);
	gl_Position = vec4(p.x / u_size.x * 2.0 - 1.0, 1.0 - p.y / u_size.y * 2.0, 0.0, 1.0);
	v_uv = (a_src.xy + c * a_src.zw) / vec2(textureSize(u_sheet, 0));
	v_local = local;
	v_color = a_color;
	v_color2 = a_color2;
	v_dash = a_dash;
	v_opacity = a_xform.x;
}`, Av = `#version 300 es
precision highp float;
uniform sampler2D u_sheet;
in vec2 v_uv;
in vec2 v_local;
in vec4 v_color;
in vec4 v_color2;
in vec4 v_dash;
in float v_opacity;
out vec4 outColor;
void main() {
	vec4 c = v_color;
	if (v_dash.x > 0.0) {
		float along = v_dash.y > 0.5 ? v_local.y : v_local.x;
		float k = floor((along - v_dash.z + v_dash.w) / v_dash.x);
		if (k - 2.0 * floor(k / 2.0) > 0.5) { c = v_color2; }
	}
	vec4 t = textureLod(u_sheet, v_uv, 0.0) * c;
	float a = t.a * v_opacity;
	outColor = vec4(t.rgb * a, a);
}`, Mv = `#version 300 es
precision highp float;
uniform vec4 u_size;
layout(location = 0) in vec4 a_box;
layout(location = 1) in vec4 a_widths;
layout(location = 2) in vec4 a_innerTL;
layout(location = 3) in vec4 a_innerBR;
layout(location = 4) in vec4 a_code1;
layout(location = 5) in vec4 a_code2;
layout(location = 6) in vec4 a_outerTL;
layout(location = 7) in vec4 a_outerBR;
layout(location = 8) in vec4 a_params;
flat out vec4 v_box;
flat out vec4 v_widths;
flat out vec4 v_innerTL;
flat out vec4 v_innerBR;
flat out vec4 v_code1;
flat out vec4 v_code2;
flat out vec4 v_outerTL;
flat out vec4 v_outerBR;
flat out vec4 v_params;
void main() {
	vec2 corners[6] = vec2[6](
		vec2(0.0, 0.0), vec2(1.0, 0.0), vec2(0.0, 1.0),
		vec2(1.0, 0.0), vec2(1.0, 1.0), vec2(0.0, 1.0));
	float w = a_widths.x + a_widths.y + a_widths.z;
	vec2 p = mix(a_box.xy - vec2(w), a_box.zw + vec2(w), corners[gl_VertexID]);
	gl_Position = vec4(p.x / u_size.x * 2.0 - 1.0, 1.0 - p.y / u_size.y * 2.0, 0.0, 1.0);
	v_box = a_box; v_widths = a_widths;
	v_innerTL = a_innerTL; v_innerBR = a_innerBR;
	v_code1 = a_code1; v_code2 = a_code2;
	v_outerTL = a_outerTL; v_outerBR = a_outerBR;
	v_params = a_params;
}`, Pv = `#version 300 es
precision highp float;
uniform vec4 u_size;
flat in vec4 v_box;
flat in vec4 v_widths;
flat in vec4 v_innerTL;
flat in vec4 v_innerBR;
flat in vec4 v_code1;
flat in vec4 v_code2;
flat in vec4 v_outerTL;
flat in vec4 v_outerBR;
flat in vec4 v_params;
out vec4 outColor;
void main() {
	// As frameGpu.ts's shader: pixel centres from the top left.
	vec2 p = vec2(gl_FragCoord.x, u_size.y - gl_FragCoord.y);
	float l = v_box.x; float t = v_box.y; float r = v_box.z; float b = v_box.w;
	float d = floor(max(max(l - p.x, p.x - r), max(t - p.y, p.y - b)));
	float wi = v_widths.x; float wc = v_widths.y; float wo = v_widths.z;
	if (d < 0.0 || d >= wi + wc + wo) { discard; }
	bool top = p.y < t;
	bool bottom = p.y > b;
	bool left = !top && !bottom && p.x < l;
	bool topLeft = top || left;
	vec4 c;
	if (d < wi) {
		c = topLeft ? v_innerTL : v_innerBR;
	} else if (d < wi + wc) {
		c = v_code1;
		float dash = v_widths.w;
		if (dash > 0.0) {
			float o = wi + wc;
			float L = l - o; float T = t - o; float R = r + o; float B = b + o;
			float W = R - L; float H = B - T;
			float s;
			if (top) { s = p.x - L; }
			else if (!left && !bottom) { s = W + (p.y - T); }
			else if (bottom) { s = W + H + (R - p.x); }
			else { s = 2.0 * W + H + (B - p.y); }
			float k = floor((s - v_params.x * u_size.z) / dash);
			if (k - 2.0 * floor(k / 2.0) > 0.5) { c = v_code2; }
		}
	} else {
		c = topLeft ? v_outerTL : v_outerBR;
	}
	outColor = vec4(c.rgb * c.a, c.a);
}`, Zs = 24, Ki = 36, Cv = [
    1,
    1,
    1,
    1
  ], Fa = "";
  function Rv(n, e, t) {
    const r = n.atlasWidth ?? e - n.atlasX, s = n.atlasHeight ?? t - n.atlasY, o = Math.max(1, Math.floor(r / n.strideX)), l = Math.max(1, Math.floor(s / n.strideY)), u = o * l, d = n.tileCount ?? u, f = n.tilesPerSet ?? d, v = n.rowsPerSet ?? Math.max(1, Math.ceil(f / o)), g = Math.max(1, Math.floor(s / (v * n.strideY)));
    return {
      tilesPerRow: o,
      tilesPerSet: f,
      rowsPerSet: v,
      setsPerTexture: g,
      tileCount: d
    };
  }
  const Lv = {
    alpha: false,
    antialias: false,
    depth: false,
    stencil: false,
    premultipliedAlpha: true,
    preserveDrawingBuffer: false,
    powerPreference: "high-performance"
  };
  class Pl extends hc {
    constructor() {
      super(...arguments);
      __publicField(this, "dither", true);
      __publicField(this, "ditherFrame", 0);
      __publicField(this, "overlays", vc());
      __publicField(this, "onNeedsRender", null);
      __publicField(this, "gl", null);
      __publicField(this, "tileProgram", null);
      __publicField(this, "quadProgram", null);
      __publicField(this, "frameProgram", null);
      __publicField(this, "vao", null);
      __publicField(this, "quadVao", null);
      __publicField(this, "frameVao", null);
      __publicField(this, "quadBuffer", null);
      __publicField(this, "frameBuffer", null);
      __publicField(this, "mapTexture", null);
      __publicField(this, "mopTexture", null);
      __publicField(this, "tileLayersGl", []);
      __publicField(this, "sheets", /* @__PURE__ */ new Map());
      __publicField(this, "tileImages", []);
      __publicField(this, "lost", false);
      __publicField(this, "failure", null);
      __publicField(this, "onFailure", null);
      __publicField(this, "errors", new fc("[WebGLTileRenderer]"));
      __publicField(this, "destroyed", false);
      __publicField(this, "framesSinceErrorCheck", 0);
      __publicField(this, "lostTimer", null);
    }
    fail(e) {
      var _a2;
      this.failure !== null || this.destroyed || (this.failure = e, console.error(`[WebGLTileRenderer] giving up: ${e}`), (_a2 = this.onFailure) == null ? void 0 : _a2.call(this, e));
    }
    destroy() {
      var _a2, _b2;
      this.destroyed = true, this.lostTimer && clearTimeout(this.lostTimer), (_b2 = (_a2 = this.gl) == null ? void 0 : _a2.getExtension("WEBGL_lose_context")) == null ? void 0 : _b2.loseContext();
    }
    async initialize(e, t, r, s, o, l, u, d, f) {
      await super.initialize(e, t, r, s, o, l, u, d, f), this.context = t, this.gl = t, this.zoom = 1, this.tileImages = await Promise.all(this.tileLayers.map((v) => v.url ? Iv(v.url) : null)), this.createResources(), e.addEventListener("webglcontextlost", (v) => {
        v.preventDefault(), this.lost = true, !this.destroyed && (console.warn("[WebGLTileRenderer] WebGL context lost; waiting for the browser to give it back"), this.lostTimer = setTimeout(() => this.fail("WebGL context lost and not restored within 5 seconds"), 5e3));
      }), e.addEventListener("webglcontextrestored", () => {
        var _a2;
        if (this.lostTimer && clearTimeout(this.lostTimer), this.lostTimer = null, !this.destroyed) {
          console.warn("[WebGLTileRenderer] WebGL context restored; making its textures and shaders again");
          try {
            this.lost = false, this.sheets = /* @__PURE__ */ new Map(), this.createResources(), (_a2 = this.onNeedsRender) == null ? void 0 : _a2.call(this);
          } catch (v) {
            this.fail(`could not start again after the context came back: ${v instanceof Error ? v.message : String(v)}`);
          }
        }
      });
    }
    cursorUnit() {
      return Go(this.overlays, this);
    }
    animating() {
      return gc(this.overlays);
    }
    render() {
      const e = this.gl;
      if (!e || !this.canvas || !this.tileProgram || !this.mapTexture || !this.mopTexture) throw new Error("WebGLTileRenderer is not initialized.");
      if (this.lost || this.destroyed || this.failure !== null || e.isContextLost()) return;
      const t = this.tileLayersGl[this.tileLayer] ?? this.tileLayersGl.find((g) => g !== null);
      if (!t) throw new Error("WebGLTileRenderer requires at least one tile texture.");
      this.syncViewportScreenScale(false);
      const r = this.canvas.width, s = this.canvas.height;
      e.viewport(0, 0, r, s), e.disable(e.BLEND), e.clearColor(0, 0, 0, 1), e.clear(e.COLOR_BUFFER_BIT), this.uploadMap(this.mapTexture, this.mapData), this.uploadMap(this.mopTexture, this.mopData);
      const o = this.tileProgram;
      e.useProgram(o.program);
      const l = t.layer.sampling === "linear";
      e.activeTexture(e.TEXTURE0), e.bindTexture(e.TEXTURE_2D, this.mapTexture), e.activeTexture(e.TEXTURE1), e.bindTexture(e.TEXTURE_2D, this.mopTexture), e.activeTexture(e.TEXTURE2), e.bindTexture(e.TEXTURE_2D, t.texture), e.texParameteri(e.TEXTURE_2D, e.TEXTURE_MIN_FILTER, l ? e.LINEAR : e.NEAREST), e.texParameteri(e.TEXTURE_2D, e.TEXTURE_MAG_FILTER, l ? e.LINEAR : e.NEAREST), e.uniform1i(o.uniforms.u_mapTexture, 0), e.uniform1i(o.uniforms.u_mopTexture, 1), e.uniform1i(o.uniforms.u_tiles, 2);
      const u = t.layer, d = t.info;
      e.uniform4f(o.uniforms.u_screen, r, s, this.panX, this.panY), e.uniform4f(o.uniforms.u_map, this.mapWidth, this.mapHeight, this.tileWidth, this.tileHeight), e.uniform4f(o.uniforms.u_atlas, u.tileWidth, u.tileHeight, u.strideX, u.strideY), e.uniform4f(o.uniforms.u_sets, d.tilesPerRow, d.tilesPerSet, d.rowsPerSet, d.setsPerTexture), e.uniform4f(o.uniforms.u_atlasRect, u.atlasX, u.atlasY, u.atlasWidth ?? t.width - u.atlasX, u.atlasHeight ?? t.height - u.atlasY), e.uniform4f(o.uniforms.u_policy, d.tileCount, u.wrap === "repeat" ? 1 : 0, u.opacity, 0), this.ditherFrame = (this.ditherFrame + 1) % 65536, e.uniform4f(o.uniforms.u_params, 4 * this.zoom, this.tileRotate, this.dither ? 1 : 0, this.ditherFrame), e.bindVertexArray(this.vao), e.drawArrays(e.TRIANGLES, 0, 6), e.enable(e.BLEND), e.blendFunc(e.ONE, e.ONE_MINUS_SRC_ALPHA);
      const f = this.overlays;
      this.drawQuads([
        ...f.show.sprites ? f.sprites : [],
        ...f.extra.flatMap((g) => g.quads)
      ], r, s);
      const v = performance.now() / 1e3;
      if (this.drawFrames(yc(f, this, v), r, s, v), this.drawQuads(bc(f, this), r, s), e.bindVertexArray(null), ++this.framesSinceErrorCheck >= 120) {
        this.framesSinceErrorCheck = 0;
        for (let g = e.getError(), y = 0; g !== e.NO_ERROR && y < 8 && g !== e.CONTEXT_LOST_WEBGL; g = e.getError(), y++) this.errors.report(`WebGL error 0x${g.toString(16)} while drawing`);
      }
    }
    createResources() {
      const e = this.gl;
      e.pixelStorei(e.UNPACK_ALIGNMENT, 1), e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false), e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL, false), e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL, e.NONE), this.tileProgram = Na(e, xv, Tv), this.quadProgram = Na(e, Ev, Av), this.frameProgram = Na(e, Mv, Pv), this.vao = e.createVertexArray(), [this.quadVao, this.quadBuffer] = Tu(e, Zs / 4), [this.frameVao, this.frameBuffer] = Tu(e, Ki / 4), this.mapTexture = this.createMapTexture(), this.mopTexture = this.createMapTexture(), this.tileLayersGl = this.tileLayers.map((t, r) => {
        const s = this.tileImages[r];
        return s ? {
          layer: t,
          texture: Da(e, s),
          width: s.width,
          height: s.height,
          info: Rv(t, s.width, s.height)
        } : null;
      }), this.sheets.set(Fa, {
        texture: Da(e, new Uint8Array([
          255,
          255,
          255,
          255
        ]), 1, 1),
        width: 1,
        height: 1
      });
    }
    createMapTexture() {
      const e = this.gl, t = e.createTexture();
      return e.bindTexture(e.TEXTURE_2D, t), e.texStorage2D(e.TEXTURE_2D, 1, e.R16UI, this.mapHeight, this.mapWidth), e.texParameteri(e.TEXTURE_2D, e.TEXTURE_MIN_FILTER, e.NEAREST), e.texParameteri(e.TEXTURE_2D, e.TEXTURE_MAG_FILTER, e.NEAREST), e.texParameteri(e.TEXTURE_2D, e.TEXTURE_WRAP_S, e.CLAMP_TO_EDGE), e.texParameteri(e.TEXTURE_2D, e.TEXTURE_WRAP_T, e.CLAMP_TO_EDGE), t;
    }
    uploadMap(e, t) {
      const r = this.gl;
      r.bindTexture(r.TEXTURE_2D, e), r.texSubImage2D(r.TEXTURE_2D, 0, 0, 0, this.mapHeight, this.mapWidth, r.RED_INTEGER, r.UNSIGNED_SHORT, t);
    }
    drawQuads(e, t, r) {
      if (!e.length) return;
      const s = this.gl, o = this.quadProgram, l = new Float32Array(e.length * Zs), u = [];
      let d = 0;
      for (const f of e) {
        const v = f.sheetUrl ?? Fa, g = this.sheet(v);
        if (typeof g == "string") continue;
        const y = v !== Fa;
        let k = y ? f.srcX ?? 0 : 0, M = y ? f.srcY ?? 0 : 0, m = y ? f.srcW ?? g.width : 1, A = y ? f.srcH ?? g.height : 1;
        f.flipX && ([k, m] = [
          k + m,
          -m
        ]), f.flipY && ([M, A] = [
          M + A,
          -A
        ]);
        const L = f.color ?? Cv, S = d * Zs;
        l.set([
          f.x,
          f.y,
          f.w,
          f.h,
          k,
          M,
          m,
          A
        ], S), l.set(L, S + 8), l.set(f.color2 ?? L, S + 12), l.set([
          f.dash ?? 0,
          f.axis === "y" ? 1 : 0,
          f.origin ?? 0,
          f.offset ?? 0
        ], S + 16), l.set([
          f.opacity ?? 1,
          f.rotation ?? 0,
          f.pivotX ?? f.x + f.w / 2,
          f.pivotY ?? f.y + f.h / 2
        ], S + 20);
        const C = u[u.length - 1];
        C && C.texture === g.texture ? C.count++ : u.push({
          texture: g.texture,
          first: d,
          count: 1
        }), d++;
      }
      if (d) {
        s.useProgram(o.program), s.uniform4f(o.uniforms.u_size, t, r, 0, 0), s.uniform1i(o.uniforms.u_sheet, 0), s.bindVertexArray(this.quadVao), s.bindBuffer(s.ARRAY_BUFFER, this.quadBuffer), s.bufferData(s.ARRAY_BUFFER, l.subarray(0, d * Zs), s.STREAM_DRAW), s.activeTexture(s.TEXTURE0);
        for (const f of u) s.bindTexture(s.TEXTURE_2D, f.texture), Eu(s, Zs / 4, f.first), s.drawArraysInstanced(s.TRIANGLES, 0, 6, f.count);
      }
    }
    drawFrames(e, t, r, s) {
      if (!e.length) return;
      const o = this.gl, l = this.frameProgram, u = new Float32Array(e.length * Ki);
      e.forEach((d, f) => {
        const v = f * Ki;
        u.set([
          d.l,
          d.t,
          d.r,
          d.b,
          d.inner,
          d.code,
          d.outer,
          d.dash
        ], v), u.set(d.innerTL, v + 8), u.set(d.innerBR, v + 12), u.set(d.code1, v + 16), u.set(d.code2, v + 20), u.set(d.outerTL, v + 24), u.set(d.outerBR, v + 28), u.set([
          d.march ?? 0,
          0,
          0,
          0
        ], v + 32);
      }), o.useProgram(l.program), o.uniform4f(l.uniforms.u_size, t, r, s, 0), o.bindVertexArray(this.frameVao), o.bindBuffer(o.ARRAY_BUFFER, this.frameBuffer), o.bufferData(o.ARRAY_BUFFER, u, o.STREAM_DRAW), Eu(o, Ki / 4, 0), o.drawArraysInstanced(o.TRIANGLES, 0, 6, e.length);
    }
    sheet(e) {
      const t = this.sheets.get(e);
      return t || (this.sheets.set(e, "loading"), mc(e).then(({ width: r, height: s, data: o }) => {
        var _a2;
        !this.gl || this.gl.isContextLost() || (this.sheets.set(e, {
          texture: Da(this.gl, new Uint8Array(o.buffer, o.byteOffset, o.byteLength), r, s),
          width: r,
          height: s
        }), (_a2 = this.onNeedsRender) == null ? void 0 : _a2.call(this));
      }).catch((r) => {
        pc("WebGLTileRenderer", e, r), this.sheets.set(e, "failed");
      }), "loading");
    }
  }
  function xu(n, e, t) {
    const r = n.createShader(e);
    if (n.shaderSource(r, t), n.compileShader(r), !n.getShaderParameter(r, n.COMPILE_STATUS) && !n.isContextLost()) throw new Error(`WebGLTileRenderer: shader: ${n.getShaderInfoLog(r)}`);
    return r;
  }
  function Na(n, e, t) {
    const r = n.createProgram();
    if (n.attachShader(r, xu(n, n.VERTEX_SHADER, e)), n.attachShader(r, xu(n, n.FRAGMENT_SHADER, t)), n.linkProgram(r), !n.getProgramParameter(r, n.LINK_STATUS) && !n.isContextLost()) throw new Error(`WebGLTileRenderer: program: ${n.getProgramInfoLog(r)}`);
    const s = {}, o = n.getProgramParameter(r, n.ACTIVE_UNIFORMS);
    for (let l = 0; l < o; l++) {
      const u = n.getActiveUniform(r, l).name;
      s[u] = n.getUniformLocation(r, u);
    }
    return {
      program: r,
      uniforms: s
    };
  }
  function Tu(n, e) {
    const t = n.createVertexArray(), r = n.createBuffer();
    n.bindVertexArray(t), n.bindBuffer(n.ARRAY_BUFFER, r);
    for (let s = 0; s < e; s++) n.enableVertexAttribArray(s), n.vertexAttribPointer(s, 4, n.FLOAT, false, e * 16, s * 16), n.vertexAttribDivisor(s, 1);
    return n.bindVertexArray(null), [
      t,
      r
    ];
  }
  function Eu(n, e, t) {
    const r = e * 16;
    for (let s = 0; s < e; s++) n.vertexAttribPointer(s, 4, n.FLOAT, false, r, t * r + s * 16);
  }
  function Da(n, e, t, r) {
    const s = n.createTexture();
    return n.bindTexture(n.TEXTURE_2D, s), e instanceof Uint8Array ? n.texImage2D(n.TEXTURE_2D, 0, n.RGBA8, t, r, 0, n.RGBA, n.UNSIGNED_BYTE, e) : n.texImage2D(n.TEXTURE_2D, 0, n.RGBA8, n.RGBA, n.UNSIGNED_BYTE, e), n.texParameteri(n.TEXTURE_2D, n.TEXTURE_MIN_FILTER, n.NEAREST), n.texParameteri(n.TEXTURE_2D, n.TEXTURE_MAG_FILTER, n.NEAREST), n.texParameteri(n.TEXTURE_2D, n.TEXTURE_WRAP_S, n.CLAMP_TO_EDGE), n.texParameteri(n.TEXTURE_2D, n.TEXTURE_WRAP_T, n.CLAMP_TO_EDGE), s;
  }
  async function Iv(n) {
    const e = await new Promise((t, r) => {
      const s = new Image();
      s.crossOrigin = "anonymous", s.onload = () => t(s), s.onerror = () => r(new Error(`Failed to load tile texture: ${n}`)), s.src = n;
    });
    return createImageBitmap(e, {
      premultiplyAlpha: "none",
      colorSpaceConversion: "none"
    });
  }
  const Gd = 9, Ba = Gd * 4, Ov = `
struct Frame { size: vec4<f32> }; // width, height, time (seconds), unused
@group(0) @binding(0) var<uniform> frame: Frame;

struct FrameIn {
	@location(0) box: vec4<f32>,     // l, t, r, b
	@location(1) widths: vec4<f32>,  // inner, code, outer, dash
	@location(2) innerTL: vec4<f32>,
	@location(3) innerBR: vec4<f32>,
	@location(4) code1: vec4<f32>,
	@location(5) code2: vec4<f32>,
	@location(6) outerTL: vec4<f32>,
	@location(7) outerBR: vec4<f32>,
	@location(8) params: vec4<f32>,  // march (px/s)
};

struct VOut {
	@builtin(position) position: vec4<f32>,
	@location(0) @interpolate(flat) box: vec4<f32>,
	@location(1) @interpolate(flat) widths: vec4<f32>,
	@location(2) @interpolate(flat) innerTL: vec4<f32>,
	@location(3) @interpolate(flat) innerBR: vec4<f32>,
	@location(4) @interpolate(flat) code1: vec4<f32>,
	@location(5) @interpolate(flat) code2: vec4<f32>,
	@location(6) @interpolate(flat) outerTL: vec4<f32>,
	@location(7) @interpolate(flat) outerBR: vec4<f32>,
	@location(8) @interpolate(flat) params: vec4<f32>,
};

@vertex
fn vs(@builtin(vertex_index) v: u32, f: FrameIn) -> VOut {
	var corners = array<vec2<f32>, 6>(
		vec2<f32>(0.0, 0.0), vec2<f32>(1.0, 0.0), vec2<f32>(0.0, 1.0),
		vec2<f32>(1.0, 0.0), vec2<f32>(1.0, 1.0), vec2<f32>(0.0, 1.0)
	);
	let w = f.widths.x + f.widths.y + f.widths.z;
	let p = mix(f.box.xy - vec2<f32>(w, w), f.box.zw + vec2<f32>(w, w), corners[v]);
	var out: VOut;
	out.position = vec4<f32>(p.x / frame.size.x * 2.0 - 1.0, 1.0 - p.y / frame.size.y * 2.0, 0.0, 1.0);
	out.box = f.box;
	out.widths = f.widths;
	out.innerTL = f.innerTL;
	out.innerBR = f.innerBR;
	out.code1 = f.code1;
	out.code2 = f.code2;
	out.outerTL = f.outerTL;
	out.outerBR = f.outerBR;
	out.params = f.params;
	return out;
}

@fragment
fn fs(i: VOut) -> @location(0) vec4<f32> {
	let p = i.position.xy;
	let l = i.box.x; let t = i.box.y; let r = i.box.z; let b = i.box.w;
	// Distance outside the box in whole pixels (pixel centres sit at .5).
	let d = floor(max(max(l - p.x, p.x - r), max(t - p.y, p.y - b)));
	let wi = i.widths.x; let wc = i.widths.y; let wo = i.widths.z;
	if (d < 0.0 || d >= wi + wc + wo) { discard; }
	// Top and bottom own the corners.
	let top = p.y < t;
	let bottom = p.y > b;
	let left = !top && !bottom && p.x < l;
	let topLeft = top || left;

	var c: vec4<f32>;
	if (d < wi) {
		c = select(i.innerBR, i.innerTL, topLeft);
	} else if (d < wi + wc) {
		c = i.code1;
		let dash = i.widths.w;
		if (dash > 0.0) {
			// Position clockwise round the code band from its top-left corner.
			let o = wi + wc;
			let L = l - o; let T = t - o; let R = r + o; let B = b + o;
			let W = R - L; let H = B - T;
			var s: f32;
			if (top) { s = p.x - L; }
			else if (!left && !bottom) { s = W + (p.y - T); }
			else if (bottom) { s = W + H + (R - p.x); }
			else { s = 2.0 * W + H + (B - p.y); }
			let k = floor((s - i.params.x * frame.size.z) / dash);
			if (k - 2.0 * floor(k / 2.0) > 0.5) { c = i.code2; }
		}
	} else {
		c = select(i.outerBR, i.outerTL, topLeft);
	}
	return vec4<f32>(c.rgb * c.a, c.a);
}`;
  class Fv {
    constructor(e, t) {
      __publicField(this, "frameBuffer");
      __publicField(this, "pipeline");
      __publicField(this, "bindGroup");
      __publicField(this, "buffer", null);
      this.device = e, this.frameBuffer = e.createBuffer({
        size: 16,
        usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST
      });
      const r = e.createShaderModule({
        code: Ov
      });
      this.pipeline = e.createRenderPipeline({
        layout: "auto",
        vertex: {
          module: r,
          entryPoint: "vs",
          buffers: [
            {
              arrayStride: Ba * 4,
              stepMode: "instance",
              attributes: Array.from({
                length: Gd
              }, (s, o) => ({
                shaderLocation: o,
                offset: o * 16,
                format: "float32x4"
              }))
            }
          ]
        },
        fragment: {
          module: r,
          entryPoint: "fs",
          targets: [
            {
              format: t,
              blend: {
                color: {
                  srcFactor: "one",
                  dstFactor: "one-minus-src-alpha",
                  operation: "add"
                },
                alpha: {
                  srcFactor: "one",
                  dstFactor: "one-minus-src-alpha",
                  operation: "add"
                }
              }
            }
          ]
        },
        primitive: {
          topology: "triangle-list"
        }
      }), this.bindGroup = e.createBindGroup({
        layout: this.pipeline.getBindGroupLayout(0),
        entries: [
          {
            binding: 0,
            resource: {
              buffer: this.frameBuffer
            }
          }
        ]
      });
    }
    encode(e, t, r, s, o) {
      var _a2;
      if (!o.length) return;
      this.device.queue.writeBuffer(this.frameBuffer, 0, new Float32Array([
        t,
        r,
        s,
        0
      ]));
      const l = new Float32Array(o.length * Ba);
      o.forEach((d, f) => {
        const v = f * Ba;
        l.set([
          d.l,
          d.t,
          d.r,
          d.b,
          d.inner,
          d.code,
          d.outer,
          d.dash
        ], v), l.set(d.innerTL, v + 8), l.set(d.innerBR, v + 12), l.set(d.code1, v + 16), l.set(d.code2, v + 20), l.set(d.outerTL, v + 24), l.set(d.outerBR, v + 28), l.set([
          d.march ?? 0,
          0,
          0,
          0
        ], v + 32);
      });
      const u = l.byteLength;
      (!this.buffer || this.buffer.size < u) && ((_a2 = this.buffer) == null ? void 0 : _a2.destroy(), this.buffer = this.device.createBuffer({
        size: Math.max(1024, 2 ** Math.ceil(Math.log2(u))),
        usage: GPUBufferUsage.VERTEX | GPUBufferUsage.COPY_DST
      })), this.device.queue.writeBuffer(this.buffer, 0, l), e.setPipeline(this.pipeline), e.setBindGroup(0, this.bindGroup), e.setVertexBuffer(0, this.buffer), e.draw(6, o.length);
    }
  }
  function Nv(n, e, t) {
    const r = n.atlasWidth ?? e - n.atlasX, s = n.atlasHeight ?? t - n.atlasY, o = Math.max(1, Math.floor(r / n.strideX)), l = Math.max(1, Math.floor(s / n.strideY)), u = o * l, d = n.tileCount ?? u, f = n.tilesPerSet ?? d, v = n.rowsPerSet ?? Math.max(1, Math.ceil(f / o)), g = Math.max(1, Math.floor(s / (v * n.strideY)));
    return {
      tilesPerRow: o,
      tilesPerSet: f,
      rowsPerSet: v,
      setsPerTexture: g,
      tileCount: d
    };
  }
  class Cl extends hc {
    constructor() {
      super(...arguments);
      __publicField(this, "dither", true);
      __publicField(this, "ditherFrame", 0);
      __publicField(this, "device");
      __publicField(this, "pipeline");
      __publicField(this, "sampler");
      __publicField(this, "uniformBuffer");
      __publicField(this, "mapTexture");
      __publicField(this, "mopTexture");
      __publicField(this, "tileLayersGpu", []);
      __publicField(this, "presentationFormat", "bgra8unorm");
      __publicField(this, "overlayGpu");
      __publicField(this, "frameGpu");
      __publicField(this, "overlays", vc());
      __publicField(this, "onNeedsRender", null);
      __publicField(this, "failure", null);
      __publicField(this, "onFailure", null);
      __publicField(this, "errors", new fc("[WebGPUTileRenderer]"));
      __publicField(this, "destroyed", false);
    }
    fail(e) {
      var _a2;
      this.failure !== null || this.destroyed || (this.failure = e, console.error(`[WebGPUTileRenderer] giving up: ${e}`), (_a2 = this.onFailure) == null ? void 0 : _a2.call(this, e));
    }
    destroy() {
      var _a2;
      this.destroyed = true, (_a2 = this.device) == null ? void 0 : _a2.destroy();
    }
    async initialize(e, t, r, s, o, l, u, d, f) {
      await super.initialize(e, t, r, s, o, l, u, d, f), this.zoom = 1;
      const v = navigator.gpu;
      if (!v) throw new Error("WebGPU is not available in this browser.");
      const g = await v.requestAdapter();
      if (!g) throw new Error("WebGPU adapter unavailable.");
      this.device = await g.requestDevice();
      const y = this.device;
      y.addEventListener("uncapturederror", (A) => {
        var _a2;
        const L = A.error, S = `${((_a2 = L.constructor) == null ? void 0 : _a2.name) ?? "GPUError"}: ${L.message || "(no message)"}`;
        this.errors.report(S), this.fail(S);
      }), y.lost.then((A) => {
        this.destroyed || (console.error(`[WebGPUTileRenderer] device lost (${A.reason}): ${A.message}`), this.fail(`device lost (${A.reason}): ${A.message}`));
      }), y.pushErrorScope("out-of-memory"), y.pushErrorScope("validation"), this.presentationFormat = v.getPreferredCanvasFormat(), this.context = t, this.context.configure({
        device: this.device,
        format: this.presentationFormat,
        alphaMode: "opaque"
      }), this.uniformBuffer = this.device.createBuffer({
        size: 7 * 16,
        usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST
      }), this.mapTexture = this.createUint16Texture(this.mapHeight, this.mapWidth), this.mopTexture = this.createUint16Texture(this.mapHeight, this.mapWidth), this.pipeline = this.createPipeline(), this.overlayGpu = new pv(this.device, this.presentationFormat), this.frameGpu = new Fv(this.device, this.presentationFormat), this.overlayGpu.onSheetLoaded = () => {
        var _a2;
        return (_a2 = this.onNeedsRender) == null ? void 0 : _a2.call(this);
      }, this.tileLayersGpu = await Promise.all(this.tileLayers.map((A) => A.url ? this.loadTileLayer(A) : null));
      const k = await y.popErrorScope(), M = await y.popErrorScope(), m = k ?? M;
      if (m) throw this.destroy(), new Error(`WebGPU refused the renderer while starting: ${m.message}`);
    }
    render() {
      var _a2, _b2, _c2;
      if (!this.canvas || !this.context || !this.device || !this.pipeline || !this.uniformBuffer || !this.mapTexture || !this.mopTexture) throw new Error("WebGPUTileRenderer is not initialized.");
      if (this.failure !== null || this.destroyed) return;
      const e = this.tileLayersGpu[this.tileLayer] ?? this.tileLayersGpu.find((v) => v !== null);
      if (!e) throw new Error("WebGPUTileRenderer requires at least one tile texture.");
      const t = this.device.createSampler({
        magFilter: e.layer.sampling === "linear" ? "linear" : "nearest",
        minFilter: e.layer.sampling === "linear" ? "linear" : "nearest"
      });
      this.syncViewportScreenScale(false), this.uploadUint16Texture(this.mapTexture, this.mapData, this.mapHeight, this.mapWidth), this.uploadUint16Texture(this.mopTexture, this.mopData, this.mapHeight, this.mapWidth), this.writeUniforms(e);
      const r = this.device.createBindGroup({
        layout: this.pipeline.getBindGroupLayout(0),
        entries: [
          {
            binding: 0,
            resource: this.mapTexture.createView()
          },
          {
            binding: 1,
            resource: this.mopTexture.createView()
          },
          {
            binding: 2,
            resource: e.view
          },
          {
            binding: 3,
            resource: t
          },
          {
            binding: 4,
            resource: {
              buffer: this.uniformBuffer
            }
          }
        ]
      }), s = this.device.createCommandEncoder(), o = s.beginRenderPass({
        colorAttachments: [
          {
            view: this.context.getCurrentTexture().createView(),
            clearValue: {
              r: 0,
              g: 0,
              b: 0,
              a: 1
            },
            loadOp: "clear",
            storeOp: "store"
          }
        ]
      });
      o.setPipeline(this.pipeline), o.setBindGroup(0, r), o.draw(6);
      const l = this.overlays, u = this.canvas.width, d = this.canvas.height;
      (_a2 = this.overlayGpu) == null ? void 0 : _a2.encode(o, u, d, [
        {
          name: "sprites",
          quads: l.show.sprites ? l.sprites : []
        },
        ...l.extra
      ], 0);
      const f = performance.now() / 1e3;
      (_b2 = this.frameGpu) == null ? void 0 : _b2.encode(o, u, d, f, yc(l, this, f)), (_c2 = this.overlayGpu) == null ? void 0 : _c2.encode(o, u, d, [
        {
          name: "pointers",
          quads: bc(l, this)
        }
      ], 1), o.end(), this.device.queue.submit([
        s.finish()
      ]);
    }
    cursorUnit() {
      return Go(this.overlays, this);
    }
    animating() {
      return gc(this.overlays);
    }
    createUint16Texture(e, t) {
      return this.device.createTexture({
        size: [
          e,
          t,
          1
        ],
        format: "r16uint",
        usage: GPUTextureUsage.TEXTURE_BINDING | GPUTextureUsage.COPY_DST
      });
    }
    uploadUint16Texture(e, t, r, s) {
      const o = Dv(r * 2, 256), l = new Uint8Array(o * s), u = new Uint8Array(t.buffer, t.byteOffset, t.byteLength);
      for (let d = 0; d < s; d += 1) l.set(u.subarray(d * r * 2, (d + 1) * r * 2), d * o);
      this.device.queue.writeTexture({
        texture: e
      }, l, {
        bytesPerRow: o,
        rowsPerImage: s
      }, [
        r,
        s,
        1
      ]);
    }
    async loadTileLayer(e) {
      const t = await Bv(e.url), r = this.device.createTexture({
        size: [
          t.width,
          t.height,
          1
        ],
        format: "rgba8unorm",
        usage: GPUTextureUsage.TEXTURE_BINDING | GPUTextureUsage.COPY_DST | GPUTextureUsage.RENDER_ATTACHMENT
      });
      return this.device.queue.copyExternalImageToTexture({
        source: t
      }, {
        texture: r
      }, [
        t.width,
        t.height,
        1
      ]), {
        layer: e,
        texture: r,
        view: r.createView(),
        width: t.width,
        height: t.height,
        info: Nv(e, t.width, t.height)
      };
    }
    writeUniforms(e) {
      const t = new Float32Array([
        this.canvas.width,
        this.canvas.height,
        this.panX,
        this.panY,
        this.mapWidth,
        this.mapHeight,
        this.tileWidth,
        this.tileHeight,
        e.layer.tileWidth,
        e.layer.tileHeight,
        e.layer.strideX,
        e.layer.strideY,
        e.info.tilesPerRow,
        e.info.tilesPerSet,
        e.info.rowsPerSet,
        e.info.setsPerTexture,
        e.layer.atlasX,
        e.layer.atlasY,
        e.layer.atlasWidth ?? e.width - e.layer.atlasX,
        e.layer.atlasHeight ?? e.height - e.layer.atlasY,
        e.info.tileCount,
        e.layer.wrap === "repeat" ? 1 : 0,
        e.layer.opacity,
        0,
        4 * this.zoom,
        this.tileRotate,
        this.dither ? 1 : 0,
        this.ditherFrame = (this.ditherFrame + 1) % 65536
      ]);
      this.device.queue.writeBuffer(this.uniformBuffer, 0, t);
    }
    createPipeline() {
      const e = this.device.createShaderModule({
        code: `
struct Uniforms {
	screen: vec4<f32>,
	map: vec4<f32>,
	atlas: vec4<f32>,
	sets: vec4<f32>,
	atlasRect: vec4<f32>,
	policy: vec4<f32>,
	params: vec4<f32>,
};

@group(0) @binding(0) var mapTexture: texture_2d<u32>;
@group(0) @binding(1) var mopTexture: texture_2d<u32>;
@group(0) @binding(2) var tilesTexture: texture_2d<f32>;
@group(0) @binding(3) var tilesSampler: sampler;
@group(0) @binding(4) var<uniform> uniforms: Uniforms;

struct VertexOut {
	@builtin(position) position: vec4<f32>,
	@location(0) screenTile: vec2<f32>,
};

@vertex
fn vs(@builtin(vertex_index) vertexIndex: u32) -> VertexOut {
	var positions = array<vec2<f32>, 6>(
		vec2<f32>(-1.0,  1.0),
		vec2<f32>( 1.0,  1.0),
		vec2<f32>(-1.0, -1.0),
		vec2<f32>( 1.0,  1.0),
		vec2<f32>(-1.0, -1.0),
		vec2<f32>( 1.0, -1.0)
	);
	let position = positions[vertexIndex];
	let screen = uniforms.screen;
	let map = uniforms.map;
	let params = uniforms.params;
	let px = screen.z * map.z;
	let py = screen.w * map.w;
	let z = params.x;
	let worldX = (px + (position.x * screen.x * 0.5 / z)) / map.z;
	let worldY = (py - (position.y * screen.y * 0.5 / z)) / map.w;
	var out: VertexOut;
	out.position = vec4<f32>(position, 0.0, 1.0);
	out.screenTile = vec2<f32>(worldX, worldY);
	return out;
}

/** Two numbers in [0, 1) from a pixel and a frame (PCG3D, Jarzynski and Olano 2020). */
fn hash2(seed: vec3<u32>) -> vec2<f32> {
	var v = seed * 1664525u + 1013904223u;
	v.x += v.y * v.z; v.y += v.z * v.x; v.z += v.x * v.y;
	v ^= v >> vec3<u32>(16u);
	v.x += v.y * v.z; v.y += v.z * v.x; v.z += v.x * v.y;
	return vec2<f32>(v.xy) / 4294967296.0;
}

@fragment
fn fs(input: VertexOut) -> @location(0) vec4<f32> {
	let map = uniforms.map;
	let atlas = uniforms.atlas;
	let sets = uniforms.sets;
	let atlasRect = uniforms.atlasRect;
	let policy = uniforms.policy;
	let params = uniforms.params;
	// Zoomed out, a screen pixel covers more of a tile than one texel, and sampling one point of it
	// beats against the pixel grid: moving traffic throbs as moir\xE9. Then the point sampled moves
	// within the pixel's footprint in the map, by a different random amount each frame, so the
	// pixel shows the footprint's average over time instead. It grows with the footprint and is
	// off where a pixel is a texel or smaller.
	let footprint = 1.0 / (params.x * map.z);
	let texelsPerPixel = footprint * atlas.x;
	let ditherAmount = params.z * footprint * smoothstep(0.75, 1.5, texelsPerPixel);
	let seed = vec3<u32>(vec2<u32>(input.position.xy), u32(params.w));
	let screenTile = input.screenTile + (hash2(seed) - vec2<f32>(0.5, 0.5)) * ditherAmount;
	let tileCoord = floor(screenTile);
	// Past the map's edge is bare ground: one solid colour, the middle texel of tile 0 (dirt), so
	// the view may be centred on any point of the map at any zoom.
	let outside = tileCoord.x < 0.0 || tileCoord.y < 0.0 || tileCoord.x >= map.x || tileCoord.y >= map.y;
	let mapCoord = vec2<i32>(clamp(i32(tileCoord.y), 0, i32(map.y) - 1), clamp(i32(tileCoord.x), 0, i32(map.x) - 1));
	let cellValue = select(i32(textureLoad(mapTexture, mapCoord, 0).x), 0, outside);
	let mopValue = select(i32(textureLoad(mopTexture, mapCoord, 0).x), 0, outside);
	let tileSet = mopValue & 0xff;
	let tilesPerRow = i32(sets.x);
	let tilesPerSet = i32(sets.y);
	let rowsPerSet = i32(sets.z);
	let setsPerTexture = i32(sets.w);
	let tileCount = i32(policy.x);
	let wrapTiles = policy.y > 0.5;
	let rawTileValue = ((cellValue & 0x03ff) + i32(params.y) + (10 * tilesPerSet)) % tilesPerSet;
	let mapTileValue = select(clamp(rawTileValue, 0, tileCount - 1), rawTileValue % tileCount, wrapTiles);
	let tileValue = select(mapTileValue, 0, outside);
	let tileCol = tileValue % tilesPerRow;
	let tileRow = (tileValue / tilesPerRow) + ((tileSet % setsPerTexture) * rowsPerSet);
	let positionInTile = select(fract(screenTile), vec2<f32>(0.5, 0.5), outside);
	let tilePixel = atlasRect.xy + vec2<f32>(f32(tileCol), f32(tileRow)) * atlas.zw + positionInTile * atlas.xy;
	let tileUv = tilePixel / vec2<f32>(textureDimensions(tilesTexture));
	return textureSampleLevel(tilesTexture, tilesSampler, tileUv, 0.0);
}`
      });
      return this.device.createRenderPipeline({
        layout: "auto",
        vertex: {
          module: e,
          entryPoint: "vs"
        },
        fragment: {
          module: e,
          entryPoint: "fs",
          targets: [
            {
              format: this.presentationFormat
            }
          ]
        },
        primitive: {
          topology: "triangle-list"
        }
      });
    }
  }
  function Dv(n, e) {
    return Math.ceil(n / e) * e;
  }
  async function Bv(n) {
    const e = await new Promise((t, r) => {
      const s = new Image();
      s.crossOrigin = "anonymous", s.onload = () => t(s), s.onerror = () => r(new Error(`Failed to load tile texture: ${n}`)), s.src = n;
    });
    return createImageBitmap(e);
  }
  const vo = [
    "webgpu",
    "webgl",
    "canvas"
  ];
  function Xd(n, e = {}) {
    const t = e.prefer ?? vo;
    for (const r of t) {
      if (r === "webgpu" && typeof navigator < "u" && navigator.gpu) {
        const s = n.getContext("webgpu");
        if (s) return {
          backend: "webgpu",
          renderer: new Cl(),
          context: s,
          webglContext: null
        };
      }
      if (r === "webgl") {
        const s = n.getContext("webgl2", Lv);
        if (s) return {
          backend: "webgl",
          renderer: new Pl(),
          context: s,
          webglContext: s
        };
      }
      if (r === "canvas") {
        const s = n.getContext("2d");
        if (s) return {
          backend: "canvas",
          renderer: new Yd(),
          context: s,
          webglContext: null
        };
      }
    }
    return null;
  }
  let Kd = Z(Ht([])), Jd = Z(Ht([]));
  function $v(n) {
    I(Jd, n, true);
  }
  function Uv(n) {
    I(Kd, n, true);
  }
  function xi() {
    return [
      ...i(Jd),
      ...i(Kd)
    ].sort((n, e) => (n.zIndex ?? 0) - (e.zIndex ?? 0));
  }
  const Wv = [
    "Jan",
    "Feb",
    "Mar",
    "Apr",
    "May",
    "Jun",
    "Jul",
    "Aug",
    "Sep",
    "Oct",
    "Nov",
    "Dec"
  ];
  function zv(n, e) {
    let t = e.year - n.year;
    t < 0 && (t = 1), t > 9 && (t = 9);
    let r = e.month - n.month + 12 * t;
    r > 11 && (r = 11), (r === 1 || r < 0) && (r = 0);
    const s = [];
    for (let l = 0, u = n.month; l < r; l++, u = (u + 1) % 12) s.push(u);
    const o = [];
    if (r && e.year !== n.year) for (let l = Math.max(n.year, e.year - 10); l < e.year; l++) o.push(l);
    return {
      months: s,
      years: o
    };
  }
  const Xo = {
    fullSpeedScreenPxPerSec: 2400,
    rampMs: 2e3,
    minFactor: 0.15,
    curve: "smoothstep"
  };
  function Hv(n, e) {
    const t = Math.max(0, Math.min(1, n));
    switch (e) {
      case "linear":
        return t;
      case "ease-in-quad":
        return t * t;
      case "ease-in-cubic":
        return t * t * t;
      case "smoothstep":
        return t * t * (3 - 2 * t);
    }
  }
  function jv(n, e = Xo) {
    if (e.rampMs <= 0) return 1;
    const t = Hv(n / e.rampMs, e.curve);
    return e.minFactor + (1 - e.minFactor) * t;
  }
  const Vv = {
    left: [
      -1,
      0
    ],
    right: [
      1,
      0
    ],
    up: [
      0,
      -1
    ],
    down: [
      0,
      1
    ]
  };
  function qv(n, e, t, r = Xo) {
    const s = jv(e, r), o = r.fullSpeedScreenPxPerSec * s, [l, u] = Vv[n];
    return {
      screenDx: l * o * t,
      screenDy: u * o * t
    };
  }
  function Yv(n, e, t = Xo) {
    let r = 0, s = 0;
    for (const o of Object.keys(n)) {
      const l = n[o];
      if (l == null) continue;
      const u = qv(o, l, e, t);
      r += u.screenDx, s += u.screenDy;
    }
    return {
      screenDx: r,
      screenDy: s
    };
  }
  function Gv(n, e, t, r = 1, s = 1) {
    const o = n.worldTileToScreenRect(e, t, r, s);
    return {
      x: o.x,
      y: o.y,
      w: o.w,
      h: o.h
    };
  }
  const Xv = {
    edgePx: 64,
    maxVelocityPxPerSec: 1200,
    ramp: (n) => n * n
  };
  function Ji(n, e) {
    return n >= e.edgePx ? 0 : e.ramp(Math.min(1, Math.max(0, (e.edgePx - n) / e.edgePx)));
  }
  function Kv(n, e, t, r, s = Xv) {
    const o = (Ji(t - n, s) - Ji(n, s)) * s.maxVelocityPxPerSec, l = (Ji(r - e, s) - Ji(e, s)) * s.maxVelocityPxPerSec;
    return {
      vx: o,
      vy: l
    };
  }
  let Lo = null, Au = false;
  function Jv() {
    const n = globalThis;
    return n.AudioContext ?? n.webkitAudioContext;
  }
  function Qd() {
    const n = Jv();
    if (!n) return null;
    try {
      Lo ?? (Lo = new n());
    } catch (r) {
      return console.warn("[SamplePlayer] could not make an AudioContext:", r), null;
    }
    const e = Lo, t = e.state;
    if ((t === "suspended" || t === "interrupted") && e.resume().catch((r) => console.warn(`[SamplePlayer] could not resume audio (${t}):`, r)), !Au) try {
      const r = e.createBufferSource();
      r.buffer = e.createBuffer(1, 1, 22050), r.connect(e.destination), r.start(0), Au = true;
    } catch (r) {
      console.warn("[SamplePlayer] could not start the silent unlocking sound:", r);
    }
    return e;
  }
  const Mu = [
    "pointerdown",
    "pointerup",
    "mousedown",
    "mouseup",
    "click",
    "touchend",
    "keydown"
  ];
  function Qv(n = globalThis) {
    const e = () => {
      (Lo == null ? void 0 : Lo.state) !== "running" && Qd();
    };
    for (const t of Mu) n.addEventListener(t, e, {
      capture: true
    });
    return () => {
      for (const t of Mu) n.removeEventListener(t, e, {
        capture: true
      });
    };
  }
  class Zd {
    constructor(e) {
      this.urlOf = e, this.buffers = /* @__PURE__ */ new Map(), this.volume = 1, this.enabled = true, this.cutSource = null, this.cutAsked = 0, this.sounding = /* @__PURE__ */ new Set(), this.hushes = 0;
    }
    get context() {
      return Lo;
    }
    unlock() {
      Qd();
    }
    buffer(e) {
      let t = this.buffers.get(e);
      if (!t) {
        const r = this.context, s = this.urlOf(e);
        t = fetch(s).then((o) => o.ok ? o.arrayBuffer() : Promise.reject(new Error(`HTTP ${o.status}`))).then((o) => new Promise((l, u) => {
          const d = r.decodeAudioData(o, l, u);
          d && typeof d.then == "function" && d.then(l, u);
        })).catch((o) => (console.warn(`[SamplePlayer] sample "${e}" (${s}) did not load or decode; it will be silent:`, o), null)), this.buffers.set(e, t);
      }
      return t;
    }
    play(e, t = {}) {
      if (!this.enabled || !this.context) return Promise.resolve(false);
      const r = this.context, s = r.state;
      if (s === "closed") return Promise.resolve(false);
      if (s !== "running") return r.resume().then(() => r.state === "running" ? this.play(e, t) : false, () => false);
      const o = t.cut ? ++this.cutAsked : 0, l = this.hushes;
      return t.cut && this.stopCut(), this.buffer(e).then((u) => {
        if (!u || t.cut && o !== this.cutAsked || l !== this.hushes) return false;
        const d = r.createBufferSource();
        d.buffer = u, d.playbackRate.value = t.speed ?? 1;
        const f = r.createGain();
        return f.gain.value = Math.max(0, Math.min(1, (t.volume ?? 1) * this.volume)), d.connect(f).connect(r.destination), d.start(), this.sounding.add(d), d.onended = () => this.sounding.delete(d), t.cut && (this.cutSource = d), true;
      });
    }
    stopAll() {
      this.hushes += 1;
      for (const e of this.sounding) try {
        e.stop();
      } catch {
      }
      this.sounding.clear(), this.cutSource = null;
    }
    stopCut() {
      var _a2;
      try {
        (_a2 = this.cutSource) == null ? void 0 : _a2.stop();
      } catch {
      }
      this.cutSource = null;
    }
  }
  const Rl = "cabinet-voice", Pu = [
    "Ava",
    "Samantha",
    "Zoe",
    "Allison",
    "Serena",
    "Susan",
    "Kate",
    "Moira",
    "Karen",
    "Tessa",
    "Fiona",
    "Victoria"
  ], Cu = [
    ...Pu.map((n) => new RegExp(`^${n} \\((Premium|Enhanced)\\)`)),
    ...[
      "Ava",
      "Aria",
      "Jenny",
      "Emma",
      "Sonia",
      "Libby"
    ].map((n) => new RegExp(`^Microsoft ${n} Online \\(Natural\\)`)),
    /^Google US English$/,
    /^Google UK English Female$/,
    ...Pu.map((n) => new RegExp(`^${n}\\b`)),
    /^Microsoft (Zira|Hazel|Susan)\b/
  ], Zv = /^(Albert|Bad News|Bahh|Bells|Boing|Bubbles|Cellos|Deranged|Good News|Hysterical|Jester|Junior|Organ|Pipe Organ|Superstar|Trinoids|Whisper|Wobble|Zarvox|Ralph|Fred|Grandma|Grandpa|Eddy|Flo|Reed|Rocko|Sandy|Shelley)\b/, Ru = (n) => {
    const e = Cu.findIndex((r) => r.test(n.name)), t = e < 0 ? Cu.length + (Zv.test(n.name) ? 1 : 0) : e;
    return (n.localService === false ? 1e3 : 0) + t;
  }, Lu = [
    ...[
      "Daniel",
      "Alex",
      "Tom",
      "Aaron",
      "Arthur",
      "Oliver",
      "Evan",
      "Nathan",
      "Lee",
      "Rishi"
    ].map((n) => new RegExp(`^${n} \\((Premium|Enhanced)\\)`)),
    ...[
      "Andrew",
      "Guy",
      "Brian",
      "Ryan",
      "Christopher",
      "Eric"
    ].map((n) => new RegExp(`^Microsoft ${n} Online \\(Natural\\)`)),
    /^Google UK English Male$/,
    ...[
      "Daniel",
      "Alex",
      "Tom",
      "Aaron",
      "Arthur",
      "Oliver",
      "Evan",
      "Nathan",
      "Lee",
      "Rishi"
    ].map((n) => new RegExp(`^${n}\\b`)),
    /^Microsoft (David|Mark|George)\b/
  ], Ll = "cabinet-voice-you", us = {
    volume: {
      label: "Volume",
      min: 0,
      max: 1,
      step: 0.05,
      normal: 1,
      key: "cabinet-voice-volume"
    },
    rate: {
      label: "Speed",
      min: 0.5,
      max: 3,
      step: 0.05,
      normal: 1,
      key: "cabinet-voice-rate"
    },
    pitch: {
      label: "Pitch",
      min: 0,
      max: 2,
      step: 0.05,
      normal: 1,
      key: "cabinet-voice-pitch"
    }
  }, Ut = Ht({
    name: "",
    you: "",
    voices: [],
    volume: us.volume.normal,
    rate: us.rate.normal,
    pitch: us.pitch.normal
  });
  let Iu = false;
  function Ou() {
    var _a2;
    const n = ((_a2 = globalThis.speechSynthesis) == null ? void 0 : _a2.getVoices()) ?? [];
    Ut.voices = n.filter((e) => /^en\b/i.test(e.lang)).sort((e, t) => Ru(e) - Ru(t) || e.name.localeCompare(t.name));
  }
  function Gr() {
    if (!(Iu || typeof window > "u" || !globalThis.speechSynthesis)) {
      Iu = true, Ut.name = localStorage.getItem(Rl) ?? "", Ut.you = localStorage.getItem(Ll) ?? "";
      for (const [n, e] of Object.entries(us)) {
        const t = Number(localStorage.getItem(e.key) ?? NaN);
        Ut[n] = Number.isFinite(t) ? Math.min(e.max, Math.max(e.min, t)) : e.normal;
      }
      Ou(), speechSynthesis.addEventListener("voiceschanged", Ou);
    }
  }
  function Fu(n, e) {
    const t = us[n];
    Ut[n] = Math.min(t.max, Math.max(t.min, e)), Ut[n] === t.normal ? localStorage.removeItem(t.key) : localStorage.setItem(t.key, String(Ut[n]));
  }
  function eg() {
    return Gr(), {
      volume: Ut.volume,
      rate: Ut.rate,
      pitch: Ut.pitch
    };
  }
  function tg(n) {
    Ut.name = n, n ? localStorage.setItem(Rl, n) : localStorage.removeItem(Rl);
  }
  function Il() {
    return Gr(), Ut.voices.find((n) => n.name === Ut.name) ?? Ut.voices[0] ?? null;
  }
  function Nu() {
    return Gr(), Ut.voices.find((n) => n.localService !== false) ?? null;
  }
  const ng = () => {
    var _a2;
    return ((_a2 = Ut.voices[0]) == null ? void 0 : _a2.name) ?? "";
  }, rg = () => {
    var _a2;
    return ((_a2 = eh()) == null ? void 0 : _a2.name) ?? "";
  };
  function sg(n) {
    Ut.you = n, n ? localStorage.setItem(Ll, n) : localStorage.removeItem(Ll);
  }
  function eh() {
    var _a2;
    Gr();
    const n = (_a2 = Il()) == null ? void 0 : _a2.name, e = Ut.voices.filter((r) => r.name !== n), t = (r) => {
      const s = Lu.findIndex((o) => o.test(r.name));
      return s < 0 ? Lu.length : s;
    };
    return [
      ...e
    ].sort((r, s) => t(r) - t(s))[0] ?? Il();
  }
  function ig() {
    return Gr(), Ut.voices.find((n) => n.name === Ut.you) ?? eh();
  }
  function Ti(n, e = Il()) {
    const t = new SpeechSynthesisUtterance(n);
    return e && (t.voice = e, t.lang = e.lang), Object.assign(t, eg()), t;
  }
  const og = (n) => Ti(n, ig()), wc = [
    {
      id: "inspect",
      label: "Query & Clear",
      tools: [
        {
          id: "query",
          label: "Query",
          shortcut: "Q",
          cost: 0
        }
      ]
    },
    {
      id: "clear",
      tools: [
        {
          id: "bulldoze",
          label: "Bulldozer",
          shortcut: "B",
          cost: 1
        }
      ]
    },
    {
      id: "transport",
      label: "Transport",
      tools: [
        {
          id: "wire",
          label: "Wire",
          shortcut: "W",
          cost: 5
        },
        {
          id: "road",
          label: "Road",
          shortcut: "D",
          cost: 10
        },
        {
          id: "rail",
          label: "Rail",
          shortcut: "L",
          cost: 20
        }
      ]
    },
    {
      id: "zones",
      label: "Zones",
      tools: [
        {
          id: "res",
          label: "Residential",
          shortcut: "R",
          cost: 100
        },
        {
          id: "com",
          label: "Commercial",
          shortcut: "C",
          cost: 100
        },
        {
          id: "ind",
          label: "Industrial",
          shortcut: "I",
          cost: 100
        }
      ]
    },
    {
      id: "civic",
      label: "Civic",
      tools: [
        {
          id: "park",
          label: "Park",
          shortcut: "P",
          cost: 10
        },
        {
          id: "police",
          label: "Police Station",
          shortcut: "K",
          cost: 500
        },
        {
          id: "fire",
          label: "Fire Station",
          shortcut: "F",
          cost: 500
        }
      ]
    },
    {
      id: "major",
      label: "Major",
      tools: [
        {
          id: "stadium",
          label: "Stadium",
          shortcut: "S",
          cost: 5e3
        },
        {
          id: "coal",
          label: "Coal Power",
          shortcut: "Y",
          cost: 3e3
        },
        {
          id: "nuclear",
          label: "Nuclear Power",
          shortcut: "N",
          cost: 5e3
        },
        {
          id: "seaport",
          label: "Seaport",
          shortcut: "H",
          cost: 3e3
        },
        {
          id: "airport",
          label: "Airport",
          shortcut: "A",
          cost: 1e4
        }
      ]
    },
    {
      id: "draw",
      label: "Draw",
      tools: [
        {
          id: "chalk",
          label: "Ink",
          shortcut: "",
          cost: 0,
          disabled: true
        },
        {
          id: "eraser",
          label: "Eraser",
          shortcut: "",
          cost: 0,
          disabled: true
        }
      ]
    }
  ], _c = wc.flatMap((n) => n.tools), Ri = Object.fromEntries(_c.map((n) => [
    n.id,
    n
  ])), ag = Object.fromEntries(_c.filter((n) => n.shortcut && !n.disabled).map((n) => [
    n.shortcut.toLowerCase(),
    n.id
  ]));
  function kc(n) {
    return "$" + n.cost.toLocaleString("en-US");
  }
  function th(n) {
    return `${n.label} ${kc(n)}`;
  }
  function lg(n, e) {
    const t = n.EditingTool;
    switch (e) {
      case "query":
        return t.TOOL_QUERY;
      case "bulldoze":
        return t.TOOL_BULLDOZER;
      case "wire":
        return t.TOOL_WIRE;
      case "road":
        return t.TOOL_ROAD;
      case "rail":
        return t.TOOL_RAILROAD;
      case "park":
        return t.TOOL_PARK;
      case "res":
        return t.TOOL_RESIDENTIAL;
      case "com":
        return t.TOOL_COMMERCIAL;
      case "ind":
        return t.TOOL_INDUSTRIAL;
      case "police":
        return t.TOOL_POLICESTATION;
      case "fire":
        return t.TOOL_FIRESTATION;
      case "seaport":
        return t.TOOL_SEAPORT;
      case "coal":
        return t.TOOL_COALPOWER;
      case "stadium":
        return t.TOOL_STADIUM;
      case "nuclear":
        return t.TOOL_NUCLEARPOWER;
      case "airport":
        return t.TOOL_AIRPORT;
      default:
        return t.TOOL_ROAD;
    }
  }
  const nh = {
    query: 1,
    bulldoze: 1,
    wire: 1,
    road: 1,
    rail: 1,
    park: 1,
    res: 3,
    com: 3,
    ind: 3,
    police: 3,
    fire: 3,
    seaport: 4,
    coal: 4,
    stadium: 4,
    nuclear: 4,
    airport: 6,
    chalk: 1,
    eraser: 1
  }, cg = {
    res: [
      240,
      422
    ],
    com: [
      423,
      611
    ],
    ind: [
      612,
      692
    ],
    seaport: [
      693,
      708
    ],
    airport: [
      709,
      744
    ],
    coal: [
      745,
      760
    ],
    fire: [
      761,
      769
    ],
    police: [
      770,
      778
    ],
    stadium: [
      779,
      810
    ],
    nuclear: [
      811,
      826
    ]
  };
  function ug(n, e, t, r) {
    const s = cg[n];
    if (!s) return false;
    const o = Io(e, t, n);
    for (let l = o.y; l < o.y + o.h; l++) for (let u = o.x; u < o.x + o.w; u++) {
      const d = r(u, l);
      if (d !== null && d >= s[0] && d <= s[1]) return true;
    }
    return false;
  }
  const dg = (n) => nh[n] ?? 1;
  function Io(n, e, t) {
    const r = nh[t];
    return r <= 1 ? {
      x: n,
      y: e,
      w: 1,
      h: 1
    } : {
      x: n - 1,
      y: e - 1,
      w: r,
      h: r
    };
  }
  function hg(n, e, t = false) {
    if (e) return "grabbing";
    if (t) return "grab";
    switch (n) {
      case "query":
        return "crosshair";
      case "bulldoze":
        return "cell";
      default:
        return "default";
    }
  }
  function fg(n, e, t, r, s = false) {
    const o = typeof e == "number" ? e : e.value, l = n.ToolResult;
    if (s && o !== l.TOOLRESULT_NO_MONEY.value) return null;
    if (o === l.TOOLRESULT_NO_MONEY.value) return "Not enough money";
    if (o === l.TOOLRESULT_NEED_BULLDOZE.value) return "Bulldoze first";
    if (o !== l.TOOLRESULT_FAILED.value || t === "query") return null;
    if (t === "bulldoze") {
      const u = n.Tiles;
      return r === void 0 || r === u.DIRT.value ? null : r >= u.WATER_LOW.value && r <= u.WATER_HIGH.value ? "Can't bulldoze water" : null;
    }
    return "Can't build here";
  }
  const rh = "micropolis-sound";
  function pg() {
    var _a2;
    const n = {
      effects: true,
      volume: 0.7,
      speech: true,
      speechSource: "custom",
      disabledVolume: 0.3,
      sorry: true
    };
    try {
      const e = JSON.parse(((_a2 = globalThis.localStorage) == null ? void 0 : _a2.getItem(rh)) ?? "{}");
      return typeof e.speakPies == "boolean" && e.speech === void 0 && (e.speech = e.speakPies), delete e.speakPies, {
        ...n,
        ...e
      };
    } catch {
      return n;
    }
  }
  const Qt = Ht(pg()), ir = new Zd((n) => Xn(`/sounds/${n}.mp3`)), Ei = new Zd((n) => Xn(`/sounds/${n}.mp3`)), mg = {
    res: [
      "o",
      140
    ],
    com: [
      "a",
      140
    ],
    ind: [
      "e",
      140
    ],
    fire: [
      "o",
      130
    ],
    query: [
      "e",
      200
    ],
    police: [
      "e",
      130
    ],
    wire: [
      "o",
      120
    ],
    bulldoze: [
      "rumble",
      100
    ],
    rail: [
      "o",
      100
    ],
    road: [
      "e",
      100
    ],
    stadium: [
      "o",
      90
    ],
    park: [
      "a",
      130
    ],
    seaport: [
      "e",
      90
    ],
    coal: [
      "o",
      75
    ],
    nuclear: [
      "e",
      75
    ],
    airport: [
      "a",
      50
    ]
  }, vg = {
    "tools.res.label": "res",
    "tools.com.label": "com",
    "tools.ind.label": "ind",
    "tools.fire.label": "fire",
    "tools.query.label": "query",
    "tools.police.label": "police",
    "tools.wire.label": "wire",
    "tools.bulldoze.label": "bulldozer",
    "tools.rail.label": "rail",
    "tools.road.label": "road",
    "tools.eraser.label": "eraser",
    "tools.stadium.label": "stadium",
    "tools.park.label": "park",
    "tools.seaport.label": "seaport",
    "tools.coal.label": "coal",
    "tools.nuclear.label": "nuclear",
    "tools.airport.label": "airport",
    "pies.zone.label": "zone",
    "pies.build.label": "build"
  };
  function gg(n) {
    return vg[n] ?? null;
  }
  const Sc = (n) => `tools.${n}.label`;
  function yg(n) {
    return typeof n.action == "string" && n.action in Ri ? Sc(n.action) : n.submenu && n.label ? `pies.${n.label.toLowerCase()}.label` : null;
  }
  const wr = Ht({
    last: ""
  });
  function bg() {
    if (!Qt.speech) {
      wr.last = "Speech is off";
      return;
    }
    if (Qt.speechSource === "synth" && !globalThis.speechSynthesis) {
      wr.last = "This browser has no speech synthesizer";
      return;
    }
    wr.last = "Trying\u2026", Cr = {
      token: "",
      at: 0,
      heard: false
    }, xc(Sc("road"), "Road"), setTimeout(() => {
      wr.last === "Trying\u2026" && (wr.last = "Nothing started in two seconds: the synthesizer may be stuck. Reloading the page usually frees it.");
    }, 2e3);
  }
  let Cr = {
    token: "",
    at: 0,
    heard: false
  };
  const wg = 2e3;
  function xc(n, e, t = 1) {
    if (!Qt.speech || !e) return;
    Ei.stopCut();
    const r = {
      token: n ?? e,
      at: performance.now(),
      heard: false
    };
    Cr = r;
    const s = Qt.speechSource === "custom" && n ? gg(n) : null;
    if (!s) return Ol(e, t, r);
    sh(), Ei.play(s, {
      cut: true,
      volume: Ut.volume * t
    }).then((o) => {
      Cr === r && (o ? (r.heard = true, wr.last = `Recording said "${e}"`) : Ol(e, t, r));
    });
  }
  function sh() {
    const n = globalThis.speechSynthesis;
    return !n || !(n.speaking || n.pending) ? false : (n.cancel(), true);
  }
  function Ol(n, e, t) {
    const r = globalThis.speechSynthesis;
    if (!r) return;
    const s = (o = false) => {
      if (Cr !== t) return;
      const l = o ? Ti(n, Nu() ?? void 0) : Ti(n);
      l.onend = () => {
      }, l.volume *= e, l.onstart = () => {
        t.heard = true, wr.last = `Synthesizer said "${n}"${l.voice ? ` (${l.voice.name})` : ""}`;
      }, l.onerror = (u) => {
        u.error !== "interrupted" && u.error !== "canceled" && (wr.last = `Synthesizer could not say "${n}": ${u.error}`);
      }, r.paused && r.resume(), r.speak(l), !o && l.voice && l.voice.localService === false && Nu() && setTimeout(() => {
        Cr !== t || t.heard || (r.cancel(), setTimeout(() => s(true), 30));
      }, 1e3);
    };
    sh() ? setTimeout(() => s(), 30) : s();
  }
  function ih() {
    var _a2;
    ir.enabled = Qt.effects, ir.volume = Qt.volume, Ei.enabled = Qt.speech;
    try {
      (_a2 = globalThis.localStorage) == null ? void 0 : _a2.setItem(rh, JSON.stringify(Qt));
    } catch {
    }
  }
  function Jr(n) {
    var _a2;
    Object.assign(Qt, n), ih(), (n.speech === false || n.speechSource) && ((_a2 = globalThis.speechSynthesis) == null ? void 0 : _a2.cancel(), Ei.stopCut());
  }
  function _g() {
    ih(), Gr();
    const n = Qv();
    return le.registerSound((e, t) => {
      ir.play(t.replace("-", ""));
    }), () => {
      n(), le.registerSound(null);
    };
  }
  function kg(n) {
    const e = mg[n];
    e && ir.play(e[0], {
      speed: e[1] / 100
    });
  }
  function Sg(n) {
    var _a2;
    const e = Sc(n);
    Cr.token === e && Cr.heard && performance.now() - Cr.at < wg || xc(e, ((_a2 = Ri[n]) == null ? void 0 : _a2.label) ?? n);
  }
  const Du = 0.6, xg = 1.8;
  function oh() {
    if (!Qt.sorry) {
      ir.play("bop", {
        volume: 0.5,
        speed: 0.6
      });
      return;
    }
    const n = Du * (xg / Du) ** Math.random();
    ir.play("Sorry", {
      speed: n
    });
  }
  function Oo(n) {
    if (!n) return;
    if (!Qt.speech) {
      ir.play("woosh", {
        volume: 0.4
      });
      return;
    }
    const e = n.label ?? "";
    xc(yg(n), n.submenu && e ? `${e}?` : e, n.disabled ? Qt.disabledVolume : 1);
  }
  function Tg() {
    const n = {
      token: "thanks",
      at: performance.now(),
      heard: false
    };
    Cr = n, Ei.stopCut(), Ol("Thank you!", 1, n);
  }
  function Eg() {
    ir.play("bop", {
      volume: 0.8,
      speed: 0.7
    });
  }
  function Fo() {
    ir.play("bop", {
      volume: 0.6
    });
  }
  function No() {
    ir.play("oop", {
      volume: 0.8
    });
  }
  function Ag(n) {
    n <= 0.02 || ir.play("ExplosionLow", {
      volume: Math.min(1, n),
      speed: 0.55 + 0.25 * n
    });
  }
  function Mg() {
    ir.stopAll();
  }
  function Pg(n, e, t = 1) {
    const [r, s] = n, [o, l] = e, u = o - r, d = l - s;
    if (u === 0 && d === 0) return [];
    const f = [];
    if (t <= 1) {
      let g = r, y = s;
      const k = Math.sign(u), M = Math.sign(d), m = Math.abs(u), A = Math.abs(d);
      let L = 0, S = 0;
      for (; L < m || S < A; ) S >= A || L < m && (L + 0.5) / m < (S + 0.5) / A ? (g += k, L++) : (y += M, S++), f.push([
        g,
        y
      ]);
      return f;
    }
    const v = Math.ceil(Math.max(Math.abs(u), Math.abs(d)) / t);
    for (let g = 1; g <= v; g++) {
      const y = g / v, k = [
        Math.round(r + u * y),
        Math.round(s + d * y)
      ], M = f[f.length - 1];
      (!M || M[0] !== k[0] || M[1] !== k[1]) && f.push(k);
    }
    return f;
  }
  const Qi = {
    webgpu: "WebGPU",
    webgl: "WebGL 2",
    canvas: "Canvas 2D"
  }, Bu = {
    webgpu: "webgpu",
    webgl: "webgl",
    canvas: "canvas2d"
  };
  class Cg {
    constructor() {
      __privateAdd(this, _e2, Z(null));
      __privateAdd(this, _t2, Z(false));
    }
    get backend() {
      return i(__privateGet(this, _e2));
    }
    set backend(e) {
      I(__privateGet(this, _e2), e, true);
    }
    get forced() {
      return i(__privateGet(this, _t2));
    }
    set forced(e) {
      I(__privateGet(this, _t2), e, true);
    }
  }
  _e2 = new WeakMap();
  _t2 = new WeakMap();
  const pi = new Cg(), Tc = "smoke-puff", Rg = 1, Lg = "airplane", Ig = 3, Og = "x11-sprite-plane.png", Fg = 48, Ng = 48, Dg = {
    hotspot: {
      kind: "attachment",
      x: 48,
      y: 16
    },
    exhaust: {
      kind: "attachment",
      x: 4,
      y: 24
    }
  }, Bg = [
    {
      index: 0,
      atlas: {
        x: 0,
        y: 0
      }
    },
    {
      index: 1,
      atlas: {
        x: 48,
        y: 0
      }
    },
    {
      index: 2,
      atlas: {
        x: 96,
        y: 0
      }
    },
    {
      index: 3,
      atlas: {
        x: 144,
        y: 0
      }
    },
    {
      index: 4,
      atlas: {
        x: 192,
        y: 0
      }
    },
    {
      index: 5,
      atlas: {
        x: 240,
        y: 0
      }
    },
    {
      index: 6,
      atlas: {
        x: 288,
        y: 0
      }
    },
    {
      index: 7,
      atlas: {
        x: 336,
        y: 0
      }
    },
    {
      index: 8,
      atlas: {
        x: 384,
        y: 0
      }
    },
    {
      index: 9,
      atlas: {
        x: 432,
        y: 0
      }
    },
    {
      index: 10,
      atlas: {
        x: 480,
        y: 0
      }
    }
  ], $g = {
    schema_version: Rg,
    id: Lg,
    engineType: Ig,
    sheet: Og,
    frameWidth: Fg,
    frameHeight: Ng,
    defaultMeasurements: Dg,
    frames: Bg
  }, Ug = 1, Wg = "helicopter", zg = 2, Hg = "x11-sprite-chopper.png", jg = 32, Vg = 32, qg = {
    hotspot: {
      kind: "attachment",
      x: 40,
      y: -8
    }
  }, Yg = [
    {
      index: 0,
      atlas: {
        x: 0,
        y: 0
      }
    },
    {
      index: 1,
      atlas: {
        x: 32,
        y: 0
      }
    },
    {
      index: 2,
      atlas: {
        x: 64,
        y: 0
      }
    },
    {
      index: 3,
      atlas: {
        x: 96,
        y: 0
      }
    },
    {
      index: 4,
      atlas: {
        x: 128,
        y: 0
      }
    },
    {
      index: 5,
      atlas: {
        x: 160,
        y: 0
      }
    },
    {
      index: 6,
      atlas: {
        x: 192,
        y: 0
      }
    },
    {
      index: 7,
      atlas: {
        x: 224,
        y: 0
      }
    }
  ], Gg = {
    schema_version: Ug,
    id: Wg,
    engineType: zg,
    sheet: Hg,
    frameWidth: jg,
    frameHeight: Vg,
    defaultMeasurements: qg,
    frames: Yg
  }, Xg = 1, Kg = "train", Jg = 1, Qg = "x11-sprite-train.png", Zg = 32, ey = 32, ty = {
    hotspot: {
      kind: "attachment",
      x: 40,
      y: -8
    }
  }, ny = [
    {
      index: 0,
      atlas: {
        x: 0,
        y: 0
      }
    },
    {
      index: 1,
      atlas: {
        x: 32,
        y: 0
      }
    },
    {
      index: 2,
      atlas: {
        x: 64,
        y: 0
      }
    },
    {
      index: 3,
      atlas: {
        x: 96,
        y: 0
      }
    },
    {
      index: 4,
      atlas: {
        x: 128,
        y: 0
      }
    }
  ], ry = {
    schema_version: Xg,
    id: Kg,
    engineType: Jg,
    sheet: Qg,
    frameWidth: Zg,
    frameHeight: ey,
    defaultMeasurements: ty,
    frames: ny
  }, sy = 1, iy = "ship", oy = 4, ay = "x11-sprite-ship.png", ly = 48, cy = 48, uy = {
    hotspot: {
      kind: "attachment",
      x: 48,
      y: 0
    }
  }, dy = [
    {
      index: 0,
      atlas: {
        x: 0,
        y: 0
      }
    },
    {
      index: 1,
      atlas: {
        x: 48,
        y: 0
      }
    },
    {
      index: 2,
      atlas: {
        x: 96,
        y: 0
      }
    },
    {
      index: 3,
      atlas: {
        x: 144,
        y: 0
      }
    },
    {
      index: 4,
      atlas: {
        x: 192,
        y: 0
      }
    },
    {
      index: 5,
      atlas: {
        x: 240,
        y: 0
      }
    },
    {
      index: 6,
      atlas: {
        x: 288,
        y: 0
      }
    },
    {
      index: 7,
      atlas: {
        x: 336,
        y: 0
      }
    }
  ], hy = {
    schema_version: sy,
    id: iy,
    engineType: oy,
    sheet: ay,
    frameWidth: ly,
    frameHeight: cy,
    defaultMeasurements: uy,
    frames: dy
  }, fy = 1, py = "monster", my = 5, vy = "x11-sprite-monster.png", gy = 48, yy = 48, by = {
    hotspot: {
      kind: "attachment",
      x: 40,
      y: 16
    }
  }, wy = [
    {
      index: 0,
      atlas: {
        x: 0,
        y: 0
      }
    },
    {
      index: 1,
      atlas: {
        x: 48,
        y: 0
      }
    },
    {
      index: 2,
      atlas: {
        x: 96,
        y: 0
      }
    },
    {
      index: 3,
      atlas: {
        x: 144,
        y: 0
      }
    },
    {
      index: 4,
      atlas: {
        x: 192,
        y: 0
      }
    },
    {
      index: 5,
      atlas: {
        x: 240,
        y: 0
      }
    },
    {
      index: 6,
      atlas: {
        x: 288,
        y: 0
      }
    },
    {
      index: 7,
      atlas: {
        x: 336,
        y: 0
      }
    },
    {
      index: 8,
      atlas: {
        x: 384,
        y: 0
      }
    },
    {
      index: 9,
      atlas: {
        x: 432,
        y: 0
      }
    },
    {
      index: 10,
      atlas: {
        x: 480,
        y: 0
      }
    },
    {
      index: 11,
      atlas: {
        x: 528,
        y: 0
      }
    },
    {
      index: 12,
      atlas: {
        x: 576,
        y: 0
      }
    },
    {
      index: 13,
      atlas: {
        x: 624,
        y: 0
      }
    },
    {
      index: 14,
      atlas: {
        x: 672,
        y: 0
      }
    },
    {
      index: 15,
      atlas: {
        x: 720,
        y: 0
      }
    }
  ], _y = {
    schema_version: fy,
    id: py,
    engineType: my,
    sheet: vy,
    frameWidth: gy,
    frameHeight: yy,
    defaultMeasurements: by,
    frames: wy
  }, ky = 1, Sy = "tornado", xy = 6, Ty = "x11-sprite-tornado.png", Ey = 48, Ay = 48, My = {
    hotspot: {
      kind: "attachment",
      x: 40,
      y: 36
    }
  }, Py = [
    {
      index: 0,
      atlas: {
        x: 0,
        y: 0
      }
    },
    {
      index: 1,
      atlas: {
        x: 48,
        y: 0
      }
    },
    {
      index: 2,
      atlas: {
        x: 96,
        y: 0
      }
    }
  ], Cy = {
    schema_version: ky,
    id: Sy,
    engineType: xy,
    sheet: Ty,
    frameWidth: Ey,
    frameHeight: Ay,
    defaultMeasurements: My,
    frames: Py
  }, Ry = 1, Ly = "explosion", Iy = 7, Oy = "x11-sprite-explode.png", Fy = 48, Ny = 48, Dy = {
    hotspot: {
      kind: "attachment",
      x: 40,
      y: 16
    }
  }, By = [
    {
      index: 0,
      atlas: {
        x: 0,
        y: 0
      }
    },
    {
      index: 1,
      atlas: {
        x: 48,
        y: 0
      }
    },
    {
      index: 2,
      atlas: {
        x: 96,
        y: 0
      }
    },
    {
      index: 3,
      atlas: {
        x: 144,
        y: 0
      }
    },
    {
      index: 4,
      atlas: {
        x: 192,
        y: 0
      }
    },
    {
      index: 5,
      atlas: {
        x: 240,
        y: 0
      }
    }
  ], $y = {
    schema_version: Ry,
    id: Ly,
    engineType: Iy,
    sheet: Oy,
    frameWidth: Fy,
    frameHeight: Ny,
    defaultMeasurements: Dy,
    frames: By
  }, Uy = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAhAAAAAwCAYAAABAM0OWAAAOXElEQVR42u1d7XXjKhAd3tkmsg2kDEtlpAGnDKQynAZchlAZbiApg/cjHi3GfAgJoUGee05Odp3EBsTM3LnAAMBgMBgMBoORCMFDwGDkwzAMuus6aJpmek0pBUqN0DSnp9e7roO2bdkOGQwGw8TpdNI8CoxXgvZASqmHYXh6fRgGthEGg1El/tuaPDCJYLwSlFLO103lgXH8xAm/eDQYjBWZGGdY7FBiONoccSkNtgIxDEPVtsF2Hbd3rbU+nU5aSsljxWCkOtBXD5xSygdHwgTCP1eOGJBchKF24nD0Z5aLQGittZFHMYlgMFIczD1Y6mEYXtJ4pJST80BHwgTC7WiPHIyQMKACcTRixHM6njwwiWAwFmYor0ggTPKAZIqdh588HJlAYD+P1D97iYZJhNsHoO0ziWAwEh3M+fz9kgTCRR5eVYV5dfIAAHA+fx+yj0wi5pMIe6yO6gseOgmgD9OfA/RlK2x2CuPr6+9LOoyu6wDg3278rutAKQV93/NZfwDQGrTvpMKRHKmLNB5pGcOGUgq0pulo9VNsK4O+74VSCq7X94fTOV3XQS4SQSnAoe9DQ68dU38084fiBOJ8/qbv6Cf724Y8oOMoSR4oZwG/Wap+cDRKqUMXUjoqkW7bVthBEUDTPLZtmPhDkCtEIt7eLtC2bTYSYSoaEyvX+0c5+6gyhTbl7A+rJqxAPE7uyf7WSeku8tC2Lby9XYorD1SzgNPppE1VprQj3ws1EOkcc86c/5RIhB3E9ggKfd8LKeUqJQL3UQ3DoH19qD1gk48XrJqUAfU9EDoAbO9cJ2jvecC+79VnVw0CCuTBN9ZHlPT1r/lqKaU290BIKQ+1nupa36e2J4JS5c+7T5i9JwKPfvuqmFLbV+Fr41Hmdy1trn3cscgM6U2UZuCPEQmfM3SRB7gHDkpGTM2p2DURco4XBcOx9kA8zKc9A1jOsTE3CPqIxN7kkGKbkFT6SEQKaaC2Cdk8fXcEAmHHiBo2Ch9i7Gs5hZFioDaZoKY8UMwC7LaYioNZrU9Kqa26GasNnooDshWIvTPxNW0w3wPH2rQJF5HYmzCZ7aASbENKRCyxoXyXiq/ttZ7QoajyzCX2VY99DQpEKonwGTkV5YFqFhCqvmiSCBzbpe19eo4ElgpcCsQujtDyhUuCjusZ+dQ5ChU3fctmVHxRSIlI8UUl7HQtgdhzOXdNn+z+GAUSmfSwAhGf+D5joKg81JoFuArtpBIAqmuvVBSItZkrEpCaJN2QTVNqo0+JmIOt7HBpwA0lY3vM/bVF3Hx32uzRj7lEqMZll+oJhM/JziEPVJSHWD9qUoFSlAifs6UUICgtYaTOCV9Qo7z5FR3uVnaQU2FZokRsMY9s37bGjqnsPcE+remPa0mudFBO6Yfd5hpUkyfjNe/BSD3VQDVr2VJ5yO2QfBknxWdgr1GnOMlQxkNlPlHbA7FkrFzkgfImrZAdr7WxnOvLVpXaWSRiq0CcgyBSOykSIEX/Nv7e/50yj0rHs1QCUXLc/+QkDk3TAH59fv4AwG36+b0io1ZKwTiOJAsH9X0vmqZ5Omdtn3MH+K3zIKWEpmlAKaXX9AmrVeIEWFNYyXdGHJ/LOI6kxhzH9j6OU/vv4619dTSklN7z8JQqXX59/YXLZf84a46tayxD42wX/rKeEbkExtXPUP/X2NpaezLbdL2+A8Dj+Nq+Z4eia3oYhn/tbVtQw+BsR2yMS9ul+XlN0zh9q7r3zRecXW1GXwozl1m7rlsV88w23PsA5jOZ016llPbZ65r2/cllsMagTo7z42NwDjxlItG2rTCLtbjIw/X6PpGHXI6oRMDIQXa2IG0AoLu+h0brWSQiVExnKyertdZIdOzPM0mQ/frPz2eQ+Pj+3vyZEELknte2A2ma5sm5esmDENBJSbI8u+2HctpYaN6tsXv8rtQF2raHYRjA5X+2HG878BgBF9YGXHOeQcLepvWBd5zGDhOU3M8wJU4u7Qu2Hcc2JPwtTaqGYdBLxvvPmgFxEQfEbwW+W9DIqRKJtm0Fyj4h5WGLzN7HlHOQEqoqRN/3AqTUnScLM0lEzAFsmeW4GLwvG8fXbQXCtpdQNp/b0YUyRHveucjD9foOTQNkyYNPfZg7P4Zh0Jhhm76gRFvnKBHbZuvjkxL4e7/JvurZ0sD2O6Yn6LrnMS6phLRtC6fTaRWJwOfRNM2kVqMKYRI8+/+u111/syYeJBOIueuePgXC838NAFkyrS0Chk95ML9vmdmbbD8kIc6RESmqEEgi+r4HKaW+Xj+dJCIWVE2WvjV842y/7itl7fr7LWR21/iESIRNnE3y8PZ2ASHKEIfT6aSXBs3QHLg7Yq8PUx5p2EVc1841nz/0KREQWNJbn7j8C7aWX9sriZsC79Lga5J1s4z++/sVvr7+TraJ1y6cz9/T6ymv+X7ncnmD0+k0EcA1CgQ+i3EcRdM0WkoJSimQUj7MR58yju1A0uAgGNsuYaRumAopELHP2JtI+O62cJGHHJliQD4UPgcX2lATM/pUKTGHnJhCJKQEJ4mIBZRN1SwhHurLh4KwTaRdeyBmy+wZTWEcR6GUimbpPvJQQnVA4uBa0tkDWmttElMzO1dqXPx45syfmBqXl0A0ziW49/frNI/NgLsmsPrew/xuBjycuxlIifjt60X/Bt4L+vv7b1wAX//n62/3RPhmJMQ3uN1O8PFh/+zxd5S6TX3ItQfiHh8fSIAZJ1wbJo0Yln3eRN9QA+glF3OYnTQlmBSHLWa0rwR5QAfqIg+m011q2FqD7jr5JB8mj9mGQPmsFJG4b+x7yMJiROK+PLNp21KJ9OfnD1wubw/Z/9xnugWRNi81c81hx02pIAstWeDOdhyncRyBwkGP0HgtmW9IkkLzwNj34LSBvu+F1lrnmiOuJau2bQXu/VlDiubYbizor+mTY1/UtDE0pOiGNmqX8oNmsjhnLPB3TeVly7bGFQjLgNOk21v097zvqXXW7CsWFIQQIqQ8zMkcli4N+OTDHDIpFTlxmRIhdWxn+lzVJZ8Q8TspU5byUk9hbK3AuezNRR5wya7UfodxHIVNIpCExTLWOVnt3O92xn27dQ+b8SzCujrbdz0fHHOfDaCCqAF07kTLDLh2thtZQo2qWyVPkYSWNM12+trkShi3Dsg5xsxu767L1XohwKoDkVoyutQZc1eVPV+dh63OObvOYGPdhvP5W5/P3xoAnv699vuc38Hz7mabSqpBc8/I71VjIXbxkV0HwlWYZq9z5ZEiUdoY/+KwL+qa82XO09AX9mvOl92mHHMu5EdcS5Nzik3lmMe+mglzS8TXcGPo2udUW1Xlrf1KfAlj4fG1z88f+Pi4PWSHexxfmyNH+45qutZ9tzhC6JMPzZ8vYZ85pcTS2QOOM2YRPz+f8PFx8y5nlFi+iDlg16kkIQTo+/FUcwkD/79HhmAuY/iUB3PJrvSzX9OvOftkfIrKnFMYZrBesmwZ8h+h95NS6pgNrPGXJmlY+qxNm3X59BrmUMwvl1Yf1rZ5b7+4uBNA/DKtNRUmc1e6i5WRfbgyOVA5Dd9rTqZWE/OPVeujVOnUViRcCsTe7cU2hpQH+5puyqWr59pmrB+YYYdU0LWVKNcorqGqrRSqglK7CyNXjKipD3Ypa6gRpuRGmUC4yEOqMedYeoldZGNLiKHPqF1GDJXiDkm5FLNhLOm+11JFyjibxNkmDzU5UN89GDmJ0Jr3WmOTUsrJ/lOeTanbUUO2W2scq+1iqurJAwUFYo7BeMlDwuVYuS5yymngsQttKBtBjPzElAiK/aFyF0aMPPiUB8q3WZZSCLfKaJe0x/ZbthIXyka37n9tNwGn+qPa2lw1gdhLgXAZjG00pnxrG1lqW6ldJV2rjJh6pXoNSgRFArFEeahNxdr6Ns7FBMLiEEuDublkYauXoWe4NXmi5gtzJaI19WOy78Q6P6xARCayy7gMmRmy7qre8eHVdhvnHOWhViUCM3sqBGKt8lCTLB0ipHu2a4t5in4s9PxK2L5P/ayZQFSfzbMCsdyofI4Pg2lOo8p5pCqHg6ola0wJWLiHAJ8bdSWCkgIRUh7MIJRy5JoyifDZP4W5sYWPMFWXvdbuXfOm9jjGBKKwYdjZobn7fG8nYi5bbGFUFCZaTeuQc3bM26QhpHZRCxRUFIiQ8hDKaOeQCcrLGUfa0JcawPGZl7T7oxEICoryaxGI3/qR2qVA7PUQkETEjkoe0YlQNuS5xCFV8aIU3CgoEDHlYY79zCES1G2htuOoeey+rM+15xpHRMZiBcImEPvufoaXyURqWofMmSFSVCL2ViBSlYejkNPQHHsVArGH4khlHxijHP7b6o3x9jUKEAIElUupSsGqhkiyEpkQQuB9J+KOpdXq7ndnwPX6/lD/vus62JNE+K7zLkEect9t0bYtPiYxGRbRufVKsKtb7lV9UJjY4SJExoEIxF6O04f7PeoPRnbkpYxaIO5+J8d79X0v3t4u0LYtGRKxB5H2lEbPeiV3LUHCnlsULqfbOnGornQxg+EgEEWqn6UiVvWxdvA6JJ09EXvsgVi75+GIiJWnPoICcfS9XYwXUyButw+SHR7HURw5C3m4TOhF1WVUIjAj2zP7vFzein6e2Ufse07loUaIJ3X9WGjbVtR4WRWDEWTFFDZQhtrHT+n4SoRxZLd4MS37s7dWAVBdA4CpsNArKw8MBmNzcr6N48Tsx876mCUzSpMIzMZRnSm1Rox2YKogW342kiO8dhgAXlp5YDAYlakOrkIz9nlszv4ZpYHFkUofbyu532avPjIYDEZ28uC6rOoVijkxGBzUGQzG0ZFtE6WvzsLRj00xGCHgkgUfrWMwGEfDn1xvhOuu9q53pUZoGvX0+sNpAQbjBUgEg8FgMBgMBoPBYLw0/gcTjWyen08+0AAAAABJRU5ErkJggg==", Wy = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAQAAAAAgCAYAAAD9qabkAAAHjklEQVR42u1d7XXzKgwWPVkiXcb2GO8C6RiYMZIF7hg4y6Rj6P5IlCgEgzBg0zack1O3tUGgr0cSJgoWNARA398VgIJ3+7MNEVCptwz8TuYCIH1y7nm339u01m++/7C2kyq/xLvze6TP5BqlNxJ5t7/ojCU6WH2wms/+dSSC2D7t1lrUWiP9/Ak0/wYUnqsfvH2U8Pwha1RSCYke+oTGpc8aRoAveinjoxSonwSpjTFqHHWzhqo1/ubIfkznUmT/I0f5tdYYE9JSSrjUGNUyAlwQ+KK7DMgRFmOMatmrDsOg+r5vHqVM0/SSn4it6xr8bVb2JQ/drCoCAEo81dahRGkkssYz5LlC6zvnndb0UETnWsYqZb4UnlCoElvPNfnbrOzHHrgtIHZddzcCt+viE9lacbcyZK7QcuWSKvlahiAXYtfM/fA8hdTzt5LzWkP2P1LgBi0iwb7z+T8AuIiEYQkcKV1JyA0H1sqJ8DWcpgmstff6ujQPwuPBmt4JAbAfhqqJ19zcT9/3MAyD0loH9ym0lPNaS/Z3KZ1M0/T0e9f9g/P5HLxnDe8zDIO60vNAIefzWdUQwlKMCPU1DINyDam1FvthgJxYsAT9XIioP86DuXu2in+n23peNykZ1QJ/c5tPzl0eVIEdWmvsug6pWWuRx1hd12EsXi0Jf2gsRHwKR2IhyRIksnVshwBorUVE3AyixuLsliA1yaakjxb4K33elXOeg1uS29ilEnazOAgAMI4jPIcEZ9X3/SqJIK01TtMEpBBXJHIBgM9VEUho0Ql6lkIfFuA+Z6WUcukwxkRDgqXeKfbcOI5gjCk2pvQZ37x5qJrrkamKMNdia14X9TzknfQhJAeitYghAPK45HXJ60usUCkE4NKBiDQ+AlyKIgDJve5YsYRoSt/uPXfPdmuHwwUlxqgmApIgk9Jr7s73cLjck30+emLJw9I8roV8Hgjgcvf+HIVn66BE8a67vp5DAFqQ2gbApcE1RAwaifpGhPviudcSmrkBcg1SbJ/EUnhK684NgWT9ayjj4XC508GNUc64KeEfd0Bzyh/qMybvvo/r9EobgdhzZASIlq7rxHro9p0cAnRdhwT9XbgLlUtOBG84DRye8U0pPjjqhUUKFADd+4BPoccPhwsej/sXCOxAwyR4npqMpbnS9TRNMI4jGmNUqfEkUHS/PwLAdfzjsYfTqX6CjMsBrUPpDUm3MfjvXjkjRfv+/oLT6VPFkBIleXP576OF66FUDlQK46lDsrBECP0MDZrK+ND97vjuwhhjVCgrOte3r4TZDwNM1opoJiMwjiMMw+DGaC/xYmxN5v5/OFxwvz8+Md+97vs+GJ9K+CHdDcqV0M1NpPYZ+z/FuqG5f319e5XR17fvb8/Kf+WhtfaJv6FGcsf75rmEmFLGSvHXqgaizyDExnD7/kixPNSpj8kPz2mqvolHMNOdNDdGWutFJRHezzAMivrg1y00Em4f4+majGDNxKcPZpJg1niPwVqLxhjFDY7PEMQ8ce1GoYh77dK7pNF+hpAB5HoSaztotM3BxeNx7xX8aZrgfD5HYU/IutLizSk7/Z088NzzD/rmvX8u/OXQv+97cEMiX6WgJPwPJcFC/8sJA0j4aa25R3ZDgZwwiCHZOw9preeaD3UgwIsjkhjG2BoRfUoppbVGmj/Rd70+ini6W8qkr69vOB6vg35/f8Ejjl4GJXNiIanySwQsxQNzhrqwlMeMJVGRE2ah61GoHNd1XVUDTeVg3/g1y8G+3A7RQGOXyIHQOs+FemR8JEYWEZDelBxHAwAa6XrpCUpcDqZpQu4QaE2kebDF2UiqBNTIhPqedSsPa5TAErKyIg+YQoe0IsNLQVCoFJoyNmWiqcX4sbQk5yuB8bZkXKk81OJx7rNuKdTdpBfrc5cDRUpkkaXjIyLy+PxmB5PgXg0kwiApOl4JS20ECnkAbvmvFn/9zVDrt08AuIAxn0+b0ZZ4/piM8+Sdj8fSZFupEDiEBE6nT0VVGNKXe9Iwh55QTX4OAZR+k8ln0WpY1NpzSe1T+GYmOHsgggigBPqYq7/TnoS6COAxv5Sk45K9AFvLTJbc3pBAEVrm3vbiSln6jTDajJM7iZ98nkDq24MEx3N3QkpCAM/r4Cg9w2Dp2L75SRxDzphbO4xc2ecbx3Id6Yui13oNlASIE7z1QQ1bGJKtvFPoHuLHc0x+eTIAISFbUxlLzXlLfpWQfb5dmCP3jyXE8PeuJ2tB8m56quenOjYvvUiPYXKPcypF1xbnCdQ6VzFn3Ne8xid03T8AAHjN06SP3+Kc18h5SWhLORSUaEG8liN5xSY7N8XheS3P71qrLZBIDWv8m9AHzz2UgOIteOSWjgRLkXtJ2FZMX30QvVTMz8cIGYAt2xbHk2+RB5EagVrnQm6V+/mNx88XPbPR9dS1lLRF5d8SifwV9NGSR27hWPDSektt8VZgvqOpZmtpD34oPltzLOmRW3RfLn2t7AeJzbnkUWRb8bd2o6Pms7/D8f09cG2jj1Zq27W/k+H9fZR5bfdegp/dWkQftTzxb/TIDcjP8oTC+6ug3+jjraA/u/0P+rggDXgUNLkAAAAASUVORK5CYII=", zy = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAKAAAAAgCAYAAACVf3P1AAACr0lEQVR42u1bUXKEIAxNOnsv4GTRkwEnoz8bG6nbKqgLbN5Mp2tbnUieL3nBAigUCoVCoXgDsOZk732Sx8451CVV3ALvfUopJQBIAJCMMctnXR3FLeRjAubIlVGheIVH6YkhBCajKOgIkNJwD1v+s5ZbDY7XOVfdYjWdFP4yxgyrgHmb0fr9ycok4255jb9q1G+apqHbDGstWGvBGLNSeWsttEZCjhfwt+gRUbMkfNReYGQSokhm4tbi+Z1J2EI5Xsgn4usFX0q+PxP7S/UlWlDCFfk2ckNEY5oQeaNbybnSBJTiiFqFEMBaC0QE1loIIWze6zuVsHfyVZsQY8yVJmRzxFODow25MSZ57xMRLfeaN/rvMiav4uBYiWj5PGwJvqoMczKXJxgrxUWcfyQhMUacpglYZVgBt1TnznL8n/JJFY8x4rAEvJp88zyf01g/z1+52YMkZPJxCX5XT/gX+TgmbhlaJ1+zCggAP+Q7ETHG0vOaUMKRlK8bF4yIi/LwXK7kGCvLeIwRpRG5Wwn3Kh/H2oufaHYO6L0H5xwQ0SrhkmBHjrmfrHHs8zwjAKTcFV/tjvcqn4ixG2DpguSLnZeA0oXna18x2jmrNBFRyokuS/RZa7FH+eTveiNfcQmW5DhbAZ1zKBPGSZbJ/i+2rb8/sy+a5xll8l/2hPXbdpvbayMoX7UC3DAHbB5754RQ9kLA5hy0tzlfty64B+xxx1vlc0/Z5W1Aub49u917XDDix5JQki/GCIhY7bx5Fppfq6c53yUElE/188XHZ9H4zBehpRKGEFYvMcQYiwbg+TrLfd1RyFftglfkg9XuxUf+c5J0x7Vkyftoec2RDEcxAXlBeMditXX2oQRkY5KrY80IRhJwRKeLNU/7qxEFKBR3uWAln0KhUCgUCoVCoTiCb0mdhBMUJkvTAAAAAElFTkSuQmCC", Hy = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAYAAAAAwCAYAAAAYeq1+AAANKElEQVR42u1d25Xbug6FvPKbAq4bSAPzL00Bp4BpYBpIAbIKSAPTQAo4Bcj6nwbSgG8BKQDnw6YMQSBFUnx5TKzlNY7lyHxsABsgSAFUqVKlSpUqVapUqVKlSpUqVapUqVKlyrPKBesY1PGrsl/w9qpSpRo+q++UYjyrEa9jsdP4f/bv+Nm/P6sTcOh3CMNRpUqVSn7t5BC7823bzv+g759h4tu2xc/+HT77d7ADwbHZNvq671T29Tjt3duXlGNRCcdO8kv1v7ixjOYA8NbZX90P+Hn+A+r9E0QBs+G/9TeA8imj/+jKuKf91PGlGIe9vzG3F9evvU48Jgng/fb5rUfFqdTuMH0xO4J84/Ut1o0pavYbwtJBc2xUtEP7+vP8Z2ffufKZlPGC5UcHodqXop+7fwOV4nN5GT6QqcgXm6NHjVKldlPy5d8vZQsUHm4YuJlKft90uhwlAlDsX0r5fI000ColMzN+Fe1Qx0c/i9eWZ00NlRe9mPC/TwdqOibNfErX/PSLZT/mz+TUcHpdjuIAGmIAqfEjjBgfGzCLCULK8iTGP01T4hC9dEMRMgceq6/+qZBmI/K114EQ6ZhUqY+SMedq0MONs6T7FBdLJ6BLc16ipYyCOwBkwKadfexU0BoU4zjiOI5Gzx+e/dsY/EdIBYVaD4jVV7/7YlByk2oeTamPkG3N5SS22ha3XSZb8Ld7g3EcYRxHtMd4ONJ3yGsIHiWkVe28t7fvewQAOJ/P8Ld703p5xQAwGcBTsOPgSskXSquUrY+W81UKMdnSiTjtQhYFcAL8t3uD8/kMyo4om+I3P359+FaQEShEAUxs6PqXGv+u625/3+D7+ffif70MHzQtkIHN6RaXUi0yWf3OIoX28/wHpmlClk3xvXdWkYjBLAQbgcYxuj62bYvTNK0WtvWL2jnmRxqrFBHjWm46j8oW0HFTxl/ZDwCA0+kEAIDDMDR2RI/rsu69sY3hU0DNPUWi/d7r62tTrhLr26WM/+l0UhNGnEA3OwFq/DGpAyjVUIrtQKlKhhrPK05y9tFNqSj+27adMaLXgbLxDnddRgBYkRxGdjLotI7UlIF7igeAa85fMv4rfqB1AsGdVNiJ8FOA4tkcMiew+kLXdaAU5GXN7gqNdNwZQ0BjYzT+VEFSKUNohVfVPgobbkpejk70fY8SydE7gSom+6GIMWX+1E6ez2e+eNw46pb1d6JFAH3fwzAM0LatpwKkZj7awZtL+qZpAuwBmuHuBNTkqcnkq/5u7D+X0mf53dW+CV1oXAZW/BifhP9hGAokBjIGaF56ywmkdQCp05n+7UQ4ioOiw4ayMcrmhMGKPE6HsBMigpzmt1bvpf+bTuxyg2wiFv3jxp9GB1fjf/Fsj9OYbC3KbVyX1griCx9Tg/EHfdsfqzae6QXmNk4G/CNc89ELZqrmhq9vvDitaYRo83JdLqw++Nk8nU43AA0KGYRpmiScL/Qj3J4R2b41YSbkfnMTAxqGYWEg07I673THPJDKM9N+hWH+Vh4bpRBShYsKKOq9GvOt6xkjssVO2Q3jb8mG8q8FbOFfYHclslfkY071lkcCzPg7pLX2zZdUNUPxQvVStd90ves6eH19tbCRLu2+f5djg2OEpn6ordlvq/XtDRABaBdLxYnhXi4dk3OvBOj7fj7Mbsv4r5k/7Dy/536WDD1UjufNFWCmaZrfn7tp5Zh012lEdlvoQ0hYlvkyfMC/8L9FOZwuWthmQzFTAW740eHfnrXljWyo8Ue25KWMP2f+6GwrnEjY/GrbFtWiNM0mKAfL8W57XZErqmtt2xId8Nmpu8i3GyOBrutmjDfDfdz7vrcoEfXLLEStAtKlT1SnZMYZisWFYxfUM9szf5/fX7N+aaFUhd+qDRTYCjy0rVvXKbMDWFd63EozY2AGKU54OwAATjBwJpSZNZtzzxL+KU7CMrtoOrKKeqlDo07ab7HSLQqR1ol4O6iD5VhX65Gm6yb8E0fXhBhn20hAs0YQFC/fchjaK6iGyCzOK9RECigODBr+UuavwLVk/j798KvI6fteHE8a3pqu6xbplfH/1f0AuJ9rhKFSF7R4XAGet0kxIWU0EQBOfY/5KmiOzvNLjSTrT+YFf3nRlxIG7nyFCpXVXO6Fheuhijy6om3mxl+6Hl+W43yLBGYnoNrIsa8pHsCQDjdJCoiyO8aAEoW89safpnwocLquE5m/bPyTtNeYcuAMf+u6TiRFtH++gVl4SEzTVWqc27adjSb2iwF2WNROLybDwhl12nTo5qLp3EYaKVoYf4ecuF4HTYcquo61+nzrehqnq8c+tTM0HaRLXxF7uhsnh9Adk7yyZGTW+dxQSuuvPKZqHxpymnP+sRXYrAht284vPu6666a9GjpnEEps86LUIPGFPMhSTWOeY4obbmhkw5PyoT+Lti+ID2fL0gKlGfthyI0t1hR2OeE0jbl0PU0EsMq/Z6gOgtD5R7cqoO0qiGx1vZmqfcxtslkDCCVSDpSH32Q9IGgljkuFhMZpF4Ejmyq4wvYBIF/wlbDvz/yd52EzBZQS/0pi7nHIVx2UYSOYUA1RQriOapBtqn220z5Bjc9KIf52b1K52m5R5aUbi8COc2Y/FlJeVEpV5V8Y3i4DLRP/8nEcnPjwBV/K/OOkPPVkTLcIfDqdAh+zLuN/m/CE0YMt7EtOgJS25rChcgiMQslW3/d4q6qZ/4LTKYLxZBzHuX2k5Gtud9u2i8/VC9NtSkLTi47nnvcOr6hpONT8LscR9su5kMvk0qfi0LLdy/LCPO2lbaLjKenDNvbD9gMtsJgY+4HmR3+PLezT+VBz1Pc9ro+SzhlPahrPJ86+rjWqUswDSEEvGX/aB0yvuFjAKxrwTRii484VgRouN0zFI0Jb+Dc7gHRtpU7JxtjYG//0jiDmS9/fODpvg31u/Mn3nOWwD0j6QWA7fhfX7DbFKImWx0W1+4+uuvtV+8Ro44WXezWZrH4TJk1hf9yETYUEXxhmrDYhidiugpNy1aHTFy5t1TlKXc7fLuUZR3ebzNjXp7l8+rZtN12qg6jt8q3MO+wDvX4QTEael1jmkn/g//D9/HvlBOyrfWIYGf1uw+YGyJSv1IZTUgRqUKVdk1ROp5Ng4FKdcirjX9oHQBx7Ikd1vTc9znzL+NtjP/743jF5gcfFvt0eEpvqIJvTWS3HNXwIs38nZNwKjlt4u1pYpTtrpRxMk7zSJGUlS6rTFd3uv1UhoZPbuS5NuvOB9Ph32wkfV8ZxRF31jHu1Tyln8Jf/cKAQtpRjnxt/tXdimibrsdiZAtILPzxK6oQdOwzPiqZpWlUWqEhAMxEaBYgNumPg5zWYPjs2JfbJtlaaMtrlPB6zRDEU/9v7AGKvIc33R55GUONmx/y3TphMbYR10XLJj0W9WC8oc+xzgsOZ/6/uh3Nq8RBLiTmL9t94kQ5U38+/V+22r3WOm1LYf49jIY/sc1fUrbwoNWTsNNFEhuCCtviX9SCJ08XP/n2V7lTHmdvl/I/ZNzvajVueR0CGTAOZnMA0TbvSPgEcgJ9cz6SBRUool9Ct5oYQzDLnf2zSgVtSPpdFuJIYkb2i+uRFlwtjx2zrGcrQ0ocIJZ6XeUMhX/Nyz/lfEoxnDOJ08ajcK0NXTJFAZgfgPkCMAWXKF0IzTdPKCdB/bzP/nApgCr23WPUj5EplXJkiAd2iWKhzi1zbzJm++YFIUedltZtcl+5cM/9HxM+x2aczKfrqnqLiTkAisMvdytb3DYy2YM9E5QMWZTLQjfXTtuR6+HUVadekbhezUhaXhbGQ+M/9TOy2bVF3ro7aUauODNfj/ythb6sv5fdVtzgMHgU1wbf0+ylAzInI8eDz6hRi94srwTiOWuP/q/uR7Hm1tF3KKbljPyz7Nx2nTI/5iHy8wxfBYok659+mJqMCZEoBhWLzlZHnBjd3AtLBeXJ4HK+t9AHguvYkfHg6WoyJxvg/C75z9zNlRmH9Gwf3G9jL9/Nv7asM8Sl9zL0I9lgPQQ83R+u+87woNWg8Rxrq+Fz7tuafT95nOibV+LvM2SXi7vJQ5dd2D6jnnxziA/yrGbxctc4556Dcsdc5Ac1xwvgIfQrF/nUPVpGNf8rnEXwFJ1FqeambBC8DDZ9DjMWqSmXS1eDbj9H1r+QEXJ4oFRb/Fy3rtik9Di3cEeqZf8XZM0b0UfYB4Abgb59nrcvWPaUn/2RVRXQPmy9IDw0DuJaGckeQqm24jjxmYxwf+7K+vQwfi8VeuJ2rUzYZerbo4pL01F1LIHovUiCAvBDmtwiWMy9ZF3wfTTSlck3aJqzxn3ABmHIxgfFXqQLwzZ1tuTmXl+EDwVsRqeEN+cxg13tV4/9oktvQIQO5qRQz7jDk8X5VHoNkHuJ1ZoE7/spoeKsxr5LOAakUVK70T5VHkTx26aA34D75KF4ieSniMX0BnVmVKk5+gJ55lfv8qypVCjOe1bhWeQrJ8PjHKlWqVKlSpUoVjfwHayNAk4W2lYEAAAAASUVORK5CYII=", jy = "" + new URL("../assets/x11-sprite-monster.CQ0rjkuc.png", import.meta.url).href, Vy = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAJAAAAAwCAYAAAD+WvNWAAAE20lEQVR42u1c7ZKrIAwNTt9LeDL1ydQn4/4xTjY3+NEaSHbLTGcr1e054eQDpAJ827dpt77v8zAMeRiGvHVl7Me/+JKuxfNbtHme7353pnwOOP24RtP273x2di49puN4F9+LGzulFKQTY4wwjiP0fZ9jjBBjzOM47p+v6xo2Q+a+73/0UxHhMen/0bb/81gr8MkAEAjfHTPyQBwoIo4LsW/9QUtA+L3DMORlWbhNRUHEGGGaph/n0GvWdQ10HD6xfSh57bIsME3T/vkwDDnGCMuyQIxxHxwEhX0AAEgUz6ef4/GZwTQi0TiOovE3g8MwDLAsC6zrCn3f/zcQxOgAAHyAdntKgrsbdej19HvGcQR0XG7zcRz3MaHnvSvajwREjylgBIpCQkFQYdGIRY+PxIOD9rSA0JjU+PSYi17iciZ6DSfA6Ij4ERPFjFyobT8UDtyNpl0hvENKKSBwFAASWJZlFxIVCBobX1IaRKCcpIZ45nn+LxJw3Gh0jvmKaDaDn/Z9knolwXDHpoJHQUl25320H3HfrYPCUfri3suB88h0pV2IRI+nMOTEIww1PMd0lHKPvPwp/LQepSkUswOPPKX3d6L/Ozw6SfkkUoQrnlBSOY8667rCNE37e8n478wEztJwSilIKZdHHu69JVFJTvX0jAzTF7UHFQ+3+VHUKYmHjEFAwWCB/VENhJGHe4DkhVIdwQfrJLyrzWBoHUELYCyWpRRAa42zwp/UbaqpuFTPHY3HEX4+DmwG+vksrLSGgCGUguTGx4E5CPEShqwppNIMR5osUFGd1UIFLirrQBQzFQsvpGndWgP72UW5VCfxviOwFyJRFfGU1oKucrHAA/GmlC5j18TdPRGhjmogPiU21MKdVWorPLCsuCMeTdzhU08orZuUZgSGItBtLi1SmHXM4UkiV0KoVHi2FpBXHhYwv7RJ8vUIjEhIZPubLYjoKgeh0MVBMcFDwivYvG0Ke6ewJjcDSySCpShknYMFvF3NAcIIhOsOfPUTGm77uDtZELD/SbyPCSilFPjWCX6/hd+ZtzYQpa0sZ8sUrSKoBbxqWyeuTjFrr07/Nuyt8Xa1PYOT7PvedDqQagqK3VIN1wJv15JsjLF4Y9V6XWEB99WFUE28oSbBs/029O6w1TUhi7hb4u1aejElZEU8vw23Nt5qAiqtT1hv3nDXxqsqIFpMH214slZEe8PdEm+zCFTIyeY92gvukohcFdFSkcc3OwlL7GZqCY+4b2D2UQMhoZIns7BqTjyecEuY6funxVNFQJifjzZ5W0wFXnFTzDXwvloS9DQb84ab71XXSrWvlgStbSr7ALvZwl8bq7qAeF4WPDd4EIx17K3s3Gwl+uli7ou9Ddauhld4bEfYrS18XsCqNg5VaiC6pcCL9/LfXVnG3xJrp+0VdBeip20bnvGznaDZpYCk2YDH2ZYn/C3wdjVIeRSPNDBeNtLXxKsiIJqP6eNdvDXEbp0D2rsF3k7bC7w26RcmViNQ6Rcx2jMwtVlYSimwp4q6TF/eZo8t8KqmMDJzcScebxzmecbHL1d9iohqET1Nk9vCmXFwlXJrYlZdSHzyR/wtBoSuBXngQZ8dtKWzrPW4vSoC+rb24gfy1H13KcxzI14M2l6sVb+5H4Avhy+Hv+0FXx6n7R/TxFVLNfJEQgAAAABJRU5ErkJggg==", qy = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAASAAAAAwCAYAAACxIqevAAAIBklEQVR42u1dWXbsKgzEd33Zx10GyTKyj7c/7kfifhhrBAnobukcn87goexGRUkInFJYWFhYWFhYWFhYWJiJlZRKSanEkwgLexKHFe+bUzm3+vfAPw9//dn+LLUjmn2Ye8NGGubx1df+Sk7lPPY8d/v76DVQx8w/56wxeD43y2uUlMox0ednPKOwlY5dUimlv9ccPV7TO156/VRtgl6zJoBLj8uEOL2K4oIv0dfT4P/OH1MUTo+SsTpf2BuSUC/xeJBPt7MLyaIlsBGiofBo9tHi5/4GkZ8H+fTgDwtDcwmi3qzY9o4m+IUkVPIvcTaKCFVahvg59SJx/IcyrBQRid8wiT1LfYV6evG8ySgJzVI9avwCEjr3o8jHijyp43ucGToGusa5X0tWns/f0tr7DAJ6M8IiHbjYhyweSojdJ+8VMtROZ600RsKxnZRSENGbhGJonqHsM9xLqjhEBZVC39/OivWmCgjls0vopMUfNqORTUzc1oli6TXPHEnbSFaQTzd+IBSzUG7aY0fwW4Zp4fRhtwY5m+TE+Z1TIZQqJyR03np/aOvFL8lPtaNZZvgzvPV0Mhr8EgLBckKP+y2pnEnq7/xRtKOF2/lPhGA2pOBJQK1SuVXLFpkjtQ5M1c7cHBdzsqIb5SE3IX5pY4bw30aWCl+xiw2H7xIacfkgMHR9R8d/NpaWOATmiNOGqvM9LMFwQ0TGqobB8Ex0nZqESl/tTPszVNSoLU1owyfu3rT1R+RzSfrRLquk9Cj+MEuFk2W9/40EZuaFIBIqBDml/z/b43vCk9GGitW3oESa4BqZ27mM7oEtQBSGWL25HFUie5Gy2ZqMsPzBDhW3ovAKIRcoBFt5bxwRPX5u8yAJDuUsGhVGFD2KU/sMrPBjUz56jC1cNCbLFcSwFRlx5PNMRIQpHOoep4+QIUnjG0kieSTvBkTN8r5gYJ7dlBCXmOOF4afajYWNVl6Lw6vy5OEV1JAwlbDN/CMBibSJTY6IZmLnlBCoioQVxFzuaTSHJcmhYfVAZJFiwkeu2NCQycO0BN5LkJb4tSHYSrXifm1WIeS9wrHbyBBDQFxINjUHlK6kghbtlXs4Rqo9QcJ6tNFxlcyaMI4kuQTnmTQq6Ny/ViJQoppSKuf/6s/e0bOVs9bb+3iavM+uOSGUSPKdVERqaeH8Ku75SsJiqv7H8juT1jFRf2dJtxphu5C143fUzt/qIo8CEN4k/M8dgj0hAXHhI7sBimJ1zgpqrC3mS16IqCmyTlBrcg8WyWCwhsrgfi7kIMQPqQdONZ2bNf5ZhhZZeuDXJGh3HBXrJqHiN5zNKoKC/50Lf6XFjEvwG4QZVslZiii0+FtVo/0/2F6T30JyI/gt8mGuCmiVYnBRc3mN8rn0KlzolZERs4zX2HgT/e2ZaxOqaSxP1XufKCEl//COUlkRhj0ZAVGJ2ZFtShI6X5PkoMzVhpNONUHUwutStSNdXsRL1VELx0uGysmixJJKN4mmOQvLafFr7bB0atEFjzkLeku+lOMrHSfu4/j5+fxUPcTjd0H03+Nd1c8ngwW4p8sOn81new+Di7pDjnEuhA7hh87fLjSPfXf1c7HCD91Djb9uv6dz/v3679A6NXVMfQ/g8/nFxy0w77UIPYd/qaLgRmG2UUBM4eFtS8xIkrMaassDWCVKfR/Zr6qby/tAy6pqVAwafjmrUO7c0tfraEMnMARLa3J3Zuf3wC8NvXZLQEsxk0PYE+aHUQR0wZIAAsowCVEVvqMNFzs3hl+LAyxUnISfIqfv/EF+948h+5TcVlH0yHN5YvUjorz3nDCyijvLcz4ezoydi8VHzAeDCMgVN5B4pvBrek2uhKCnV8aKEVlsBR89kswJkxCHp+NHjdFOpKko5JuFDXQ8hgRb5YPNx+J6dE3PKjmXFL8k3OTISRUiMktc3Gajj6otRiV5Lba/mrRiaQ+kd4OmZ1Bx/oovGs3rYAuMZfjeoHyQVz5Fi1+lgpT3JVFAOzjxqhKPFcrpz7sSEDaK0pKSVo6b48RGd+rRttz0Lp/N/5U90HGkw2o074b/83c7KkLJd/IEz5V+RqBuRJTgZ+NWxY0UA0Lzx3qfP7Qved40fzoQ10ZC7UgbUubXAN5hNrF0EmkbdpFLlU6siIaeqQh/ZvAn2eTWXgXErfQoydFA+7UTXaFjdkv6osWYQTavn6eCnBZyTIiAsIYyS+5TKzGy+DO91rMFAY3mMTTXl76kcFenluIPe5GkmKR+iiIbbkH2GQoIWrcZ3AfBT63DTFVMQ2s5e6kAyXeibYce+Gf6RhDTiygfqiGPvo7Zew4Y9yYMboIlN19MSkCjyq13lULJcSteMb0qjxT2RgQkfqle8ZldfXkVT9G/Dueh/hSz3C+jggPv0moX9Jc6OYSfIyYP/N3fWxBRmAUxaF8ouEL9iELP1B/CWKmHZ8QfqYywtyE7LnwZ6Y3FdUIOC9tLr00t1TGCf0V9UiiisCAggjyoXNFuzjeCfwfy8bY/4XZhXnL8LPY8P61kOrTEhGUIwBUaShQbRRwa/D3LaayaxhFzysKGYnSvBmShgERvXbVWcAmvMWrDL2iW+yj+Wepn5G0dEboFkbwkfpXjepYRpOb980n2eh/p8L12lcWwsLBO9TJKPtjL+zzxX4bUhTkZbOi+HV5f0aFo8Ie6CQuVJiAIa8eoc0AQaVgrq1mOPYM0gpjCwhY61G4OuDshxChYWJiheSwCHxYWFhbmYP8A30eM9u9EhssAAAAASUVORK5CYII=", Yy = {
    "x11-sprite-plane.png": Uy,
    "x11-sprite-chopper.png": Wy,
    "x11-sprite-train.png": zy,
    "x11-sprite-ship.png": Hy,
    "x11-sprite-monster.png": jy,
    "x11-sprite-tornado.png": Vy,
    "x11-sprite-explode.png": qy
  }, ah = [
    $g,
    Gg,
    ry,
    hy,
    _y,
    Cy,
    $y
  ];
  function Gy(n) {
    const e = n.sheet ? Yy[n.sheet] ?? n.sheet : "";
    return {
      ...n,
      sheetUrl: e
    };
  }
  const Xy = ah.map(Gy), Ky = Object.fromEntries(ah.filter((n) => n.engineType != null).map((n) => [
    n.engineType,
    n.id
  ]));
  function lh(n, e) {
    return n !== "classic" ? null : Xy.find((t) => t.id === e) ?? null;
  }
  function Jy(n, e) {
    const t = Ky[e];
    return t ? lh(n, t) : null;
  }
  function Qy() {
    return {
      schema_version: 1,
      id: "smoke-puff",
      sheetUrl: "",
      frameWidth: 16,
      frameHeight: 16,
      frames: [
        {
          index: 0,
          atlas: {
            x: 0,
            y: 0
          }
        }
      ],
      defaultMeasurements: {
        hotspot: {
          kind: "attachment",
          x: 8,
          y: 8
        }
      }
    };
  }
  function Zy(n) {
    return n.zoom * n.tileWidth;
  }
  function eb(n) {
    return n.zoom * n.tileHeight;
  }
  function tb(n, e) {
    return n.frames.find((t) => t.index === e) ?? n.frames[0];
  }
  function $a(n, e) {
    const t = tb(n, e);
    return {
      ...n.defaultMeasurements,
      ...t == null ? void 0 : t.measurements
    };
  }
  function Ko(n, e) {
    return e === Tc ? Qy() : lh(n, e);
  }
  function nb(n, e) {
    var _a2, _b2;
    const t = Ko(e.packId, e.manifestId);
    if (!t) return null;
    const r = Zy(n), s = eb(n), o = e.xHot ?? ((_a2 = $a(t, e.frame).hotspot) == null ? void 0 : _a2.x) ?? 0, l = e.yHot ?? ((_b2 = $a(t, e.frame).hotspot) == null ? void 0 : _b2.y) ?? 0, u = e.scale ?? 1, d = t.frameWidth * r * u, f = t.frameHeight * s * u, [v, g] = n.worldPixelToScreen([
      e.worldX,
      e.worldY
    ]), y = {
      x: v - o * r * u,
      y: g - l * s * u,
      w: d,
      h: f
    }, k = $a(t, e.frame), M = Object.entries(k).map(([m, A]) => ({
      id: m,
      x: y.x + A.x * r * u,
      y: y.y + A.y * s * u
    }));
    return {
      bounds: y,
      attachments: M
    };
  }
  function rb(n, e) {
    const t = /^#([0-9a-f]{6})$/i.exec(n ?? "#ffffff"), r = t ? parseInt(t[1], 16) : 16777215;
    return [
      (r >> 16 & 255) / 255,
      (r >> 8 & 255) / 255,
      (r & 255) / 255,
      e
    ];
  }
  function sb(n, e) {
    var _a2, _b2;
    const t = e.devicePixelsPerTile() / e.tileWidth, r = [];
    for (const s of n) {
      const o = Ko(s.packId, s.manifestId);
      if (!o) continue;
      const l = o.frames.find((L) => L.index === s.frame) ?? o.frames[0], u = {
        ...o.defaultMeasurements,
        ...l == null ? void 0 : l.measurements
      }, d = s.xHot ?? ((_a2 = u.hotspot) == null ? void 0 : _a2.x) ?? 0, f = s.yHot ?? ((_b2 = u.hotspot) == null ? void 0 : _b2.y) ?? 0, v = t * (s.scale ?? 1), [g, y] = e.worldPixelToDevice(s.worldX, s.worldY), k = g - d * v, M = y - f * v, m = o.frameWidth * v, A = o.frameHeight * v;
      if (s.manifestId === Tc) {
        r.push({
          x: Math.round(k + m / 4),
          y: Math.round(M + A / 4),
          w: Math.round(m / 2),
          h: Math.round(A / 2),
          color: rb(s.tint, s.opacity ?? 0.7)
        });
        continue;
      }
      !o.sheetUrl || !l || r.push({
        sheetUrl: o.sheetUrl,
        x: Math.round(k),
        y: Math.round(M),
        w: Math.round(m),
        h: Math.round(A),
        srcX: l.atlas.x,
        srcY: l.atlas.y,
        srcW: o.frameWidth,
        srcH: o.frameHeight,
        opacity: s.opacity,
        rotation: s.heading
      });
    }
    return r;
  }
  const ib = (n) => n.flag === true || n.type === "boolean";
  function ob(n, e = []) {
    const t = (r) => {
      const s = r.oneOf ? r.oneOf.join("|") : r.name.toUpperCase(), o = ib(r) ? r.type === "boolean" ? `--${r.name}` : `--${r.name} ${s}` : s;
      return r.optional ? `[${o}]` : o;
    };
    return [
      n,
      ...e.map(t)
    ].join(" ");
  }
  function ab(n) {
    const e = n.startsWith("$") ? /^\$[0-9a-f]+$/i.test(n) ? parseInt(n.slice(1), 16) : NaN : n.trim() === "" ? NaN : Number(n);
    if (!Number.isFinite(e)) throw new Error(`${n} is not a number`);
    return e;
  }
  function lb(n, e, t = {}) {
    const r = {};
    for (const s of Object.keys(t)) if (!e.some((o) => o.name === s)) throw new Error(`${n} has no ${s}`);
    for (const s of e) {
      const o = t[s.name];
      if (o == null) {
        if (!s.optional) throw new Error(`${s.name} is missing: ${ob(n, e)}`);
        continue;
      }
      if (s.type === "boolean") {
        if (typeof o != "boolean") throw new Error(`${s.name} is true or false`);
        r[s.name] = o;
      } else if (s.type === "number" || s.type === "integer") {
        const l = typeof o == "number" ? o : ab(String(o));
        if (s.type === "integer" && !Number.isInteger(l)) throw new Error(`${s.name} is a whole number`);
        r[s.name] = l;
      } else r[s.name] = String(o);
      if (s.oneOf && !s.oneOf.includes(String(o))) throw new Error(`${s.name} is one of ${s.oneOf.join(", ")}`);
    }
    return r;
  }
  function Ua(n, e) {
    return `commands.${n}.${e}`;
  }
  class cb {
    constructor() {
      __publicField(this, "commands", /* @__PURE__ */ new Map());
      __publicField(this, "shortcuts", /* @__PURE__ */ new Map());
      __publicField(this, "listeners", /* @__PURE__ */ new Set());
      __publicField(this, "undoStack", []);
      __publicField(this, "proposals", /* @__PURE__ */ new Map());
      __publicField(this, "aliases", /* @__PURE__ */ new Map());
      __publicField(this, "defaults", {});
    }
    setDefaultContext(e) {
      this.defaults = e;
    }
    register(e) {
      if (this.commands.has(e.id)) throw new Error(`Command already registered: ${e.id}`);
      const t = ub(e);
      this.commands.set(e.id, t), this.registerShortcuts(t);
      for (const r of e.aliases ?? []) this.aliases.set(r, e.id);
      return () => this.unregister(e.id);
    }
    registerAll(e) {
      const t = e.map((r) => this.register(r));
      return () => {
        for (let r = t.length - 1; r >= 0; r -= 1) t[r]();
      };
    }
    unregister(e) {
      if (this.commands.get(e)) {
        this.commands.delete(e);
        for (const [r, s] of this.aliases) s === e && this.aliases.delete(r);
        for (const [r, s] of this.shortcuts) s === e && this.shortcuts.delete(r);
      }
    }
    get(e) {
      return this.commands.get(e) ?? this.commands.get(this.aliases.get(e) ?? "");
    }
    resolve(e) {
      return this.commands.has(e) ? e : this.aliases.get(e) ?? e;
    }
    list(e) {
      const t = [
        ...this.commands.values()
      ];
      return e ? t.filter((r) => this.isEnabled(r.id, e)) : t;
    }
    isEnabled(e, t = {}) {
      e = this.resolve(e), t = {
        ...this.defaults,
        ...t
      };
      const r = this.commands.get(e);
      return r ? r.enabled === void 0 ? true : typeof r.enabled == "boolean" ? r.enabled : r.enabled({
        ...t,
        commandId: e
      }) : false;
    }
    async preview(e, t = {}) {
      e = this.resolve(e), t = {
        ...this.defaults,
        ...t
      };
      const r = this.commands.get(e);
      if (!(!(r == null ? void 0 : r.preview) || !this.isEnabled(e, t))) return r.preview({
        ...t,
        commandId: e
      });
    }
    async dispatch(e, t = {}) {
      var _a2;
      e = this.resolve(e), t = {
        ...this.defaults,
        ...t
      };
      const r = this.commands.get(e);
      if (!r) return {
        handled: false,
        message: `Unknown command: ${e}`
      };
      let s = t.args;
      if (r.args) try {
        s = lb(e, r.args, t.args ?? {});
      } catch (v) {
        return {
          handled: false,
          message: v.message
        };
      }
      const o = {
        ...t,
        ...s ? {
          args: s
        } : {},
        commandId: e,
        now: t.now ?? Date.now()
      };
      if (!this.isEnabled(e, o)) return {
        handled: false,
        message: `Command disabled: ${e}`
      };
      if (t.source === "llm" && this.requiresApproval(r, o)) {
        const v = await this.propose(e, o);
        return {
          handled: true,
          message: `Command proposal queued for approval: ${v.id}`,
          data: v
        };
      }
      const l = await r.run(o), u = this.normalizeResult(l), d = u.undo ?? ((_a2 = r.undo) == null ? void 0 : _a2.call(r, o));
      d && this.undoStack.push(d);
      const f = {
        command: r,
        context: o,
        result: u
      };
      return this.emit(f), u;
    }
    async dispatchShortcut(e, t = {}) {
      const r = this.shortcuts.get(Fl(e));
      return r ? this.dispatch(r, {
        ...t,
        source: t.source ?? "keyboard"
      }) : {
        handled: false,
        message: `No command bound to shortcut: ${e}`
      };
    }
    async undo(e = {}) {
      const t = this.undoStack.pop();
      return t ? (await t.run({
        ...e,
        source: e.source ?? "system"
      }), {
        handled: true,
        message: t.label ? `Undid ${t.label}` : "Undo complete"
      }) : {
        handled: false,
        message: "Nothing to undo"
      };
    }
    async propose(e, t = {}) {
      var _a2;
      e = this.resolve(e), t = {
        ...this.defaults,
        ...t
      };
      const r = this.commands.get(e);
      if (!r) throw new Error(`Unknown command: ${e}`);
      const s = {
        ...t,
        commandId: e,
        source: t.source ?? "llm",
        now: t.now ?? Date.now()
      };
      if (s.source === "llm" && ((_a2 = r.policy) == null ? void 0 : _a2.allowLLM) === false) throw new Error(`Command does not allow LLM proposals: ${e}`);
      const o = await this.preview(e, s), l = {
        id: db(e),
        commandId: e,
        label: r.label,
        labelKey: r.labelKey,
        icon: r.icon,
        actor: s.actor,
        reason: s.reason,
        context: s,
        preview: o,
        status: "pending",
        createdAt: Date.now()
      };
      return this.proposals.set(l.id, l), l;
    }
    getProposal(e) {
      return this.proposals.get(e);
    }
    restoreProposal(e) {
      this.proposals.set(e.id, e);
    }
    restoreProposals(e) {
      for (const t of e) this.restoreProposal(t);
    }
    listProposals(e) {
      const t = [
        ...this.proposals.values()
      ];
      return e ? t.filter((r) => r.status === e) : t;
    }
    rejectProposal(e, t) {
      const r = this.proposals.get(e);
      return !r || r.status !== "pending" || (r.status = "rejected", r.decidedAt = Date.now(), r.result = {
        handled: true,
        message: t ?? "Proposal rejected"
      }), r;
    }
    async approveProposal(e, t = {}) {
      const r = this.proposals.get(e);
      if (!r) return {
        handled: false,
        message: `Unknown proposal: ${e}`
      };
      if (r.status !== "pending") return {
        handled: false,
        message: `Proposal is not pending: ${e}`
      };
      r.status = "approved", r.decidedAt = Date.now();
      const s = await this.dispatch(r.commandId, {
        ...r.context,
        ...t,
        source: t.source ?? "button",
        approvedProposalId: r.id
      });
      return r.status = s.handled === false ? "approved" : "executed", r.result = s, s;
    }
    subscribe(e) {
      return this.listeners.add(e), () => this.listeners.delete(e);
    }
    registerShortcuts(e) {
      const t = Array.isArray(e.shortcut) ? e.shortcut : e.shortcut ? [
        e.shortcut
      ] : [];
      for (const r of t) this.shortcuts.set(Fl(r), e.id);
    }
    normalizeResult(e) {
      return e === void 0 ? {
        handled: true
      } : {
        handled: true,
        ...e
      };
    }
    emit(e) {
      for (const t of this.listeners) t(e);
    }
    requiresApproval(e, t) {
      var _a2, _b2;
      if (t.approvedProposalId) return false;
      const r = (_a2 = e.policy) == null ? void 0 : _a2.requiresApproval;
      return typeof r == "boolean" ? r : typeof r == "function" ? r(t) : ((_b2 = e.policy) == null ? void 0 : _b2.risk) !== "safe";
    }
  }
  function Fl(n) {
    return n === " " ? "space" : n === "+" ? "plus" : n.split("+").map((e) => e.trim()).filter(Boolean).map((e) => {
      const t = e.toLowerCase();
      return t === "cmd" || t === "command" ? "meta" : t === "ctrl" ? "control" : t === "esc" ? "escape" : t === "space" ? "space" : t === "plus" ? "plus" : e.length === 1 ? e : t;
    }).sort((e, t) => Uu(e) - Uu(t) || e.localeCompare(t)).join("+");
  }
  function ub(n) {
    return {
      ...n,
      labelKey: n.labelKey ?? Ua(n.id, "label"),
      descriptionKey: n.descriptionKey ?? (n.description ? Ua(n.id, "description") : void 0),
      groupKey: n.groupKey ?? (n.group ? Ua(n.id, "group") : void 0)
    };
  }
  function $u(n) {
    const e = [];
    return n.altKey && e.push("alt"), n.ctrlKey && e.push("control"), n.metaKey && e.push("meta"), n.shiftKey && e.push("shift"), n.key === " " ? e.push("space") : n.key === "+" ? e.push("plus") : e.push(n.key.length === 1 ? n.key : n.key.toLowerCase()), Fl(e.join("+"));
  }
  function Uu(n) {
    switch (n) {
      case "control":
        return 0;
      case "meta":
        return 1;
      case "alt":
        return 2;
      case "shift":
        return 3;
      default:
        return 4;
    }
  }
  function db(n) {
    const e = Math.random().toString(36).slice(2, 8);
    return `${n}:${Date.now().toString(36)}:${e}`;
  }
  function hb(n, e, t = {}) {
    return {
      stream: n,
      timebase: e,
      devices: t,
      events: []
    };
  }
  const fb = /* @__PURE__ */ new Map();
  function Jo(n) {
    return fb.set(n.name, n), n;
  }
  Jo({
    name: "page-state",
    about: "The page around the machine, a piece at a time, whole, as JSON. It never reaches the machine.",
    kinds: {
      set: {
        args: [
          "id",
          "json"
        ]
      }
    }
  });
  Jo({
    name: "web-pointer",
    about: "A page's pointer, as the browser tells it: places in CSS pixels, Shift, Ctrl, Alt and Meta as bits 0 to 3 of mods, a wheel's time in milliseconds, a pinch's scale, and the size of the window it is in.",
    kinds: {
      down: {
        args: [
          "x",
          "y",
          "mods",
          "type"
        ]
      },
      move: {
        args: [
          "x",
          "y",
          "mods",
          "type"
        ]
      },
      up: {
        args: [
          "x",
          "y",
          "mods",
          "type"
        ]
      },
      wheel: {
        args: [
          "dx",
          "dy",
          "mods",
          "ms"
        ]
      },
      pinch: {
        args: [
          "scale",
          "first",
          "mods"
        ]
      },
      size: {
        args: [
          "w",
          "h"
        ],
        level: true
      }
    }
  });
  Jo({
    name: "web-keys",
    about: "A page's keyboard, as the browser tells it: the key's meaning, the key itself, and Shift, Ctrl, Alt and Meta as bits 0 to 3.",
    kinds: {
      down: {
        args: [
          "key",
          "code",
          "mods"
        ]
      },
      up: {
        args: [
          "key",
          "code",
          "mods"
        ]
      },
      blur: {
        args: []
      }
    }
  });
  const ch = "command";
  Jo({
    name: "command",
    about: "Commands dispatched on a command bus, to be dispatched again on replay.",
    kinds: {
      do: {
        args: [
          "id",
          "args",
          "source?",
          "actor?"
        ],
        about: "A command, its arguments as JSON, who asked, on whose behalf."
      }
    }
  });
  function pb(n, e) {
    return n.subscribe(({ command: t, context: r, result: s }) => {
      r.source === "replay" || (s == null ? void 0 : s.handled) === false || e(ch, "do", t.id, JSON.stringify(r.args ?? {}), String(r.source ?? ""), String(r.actor ?? ""));
    });
  }
  class mb {
    constructor(e = () => 0, t = 1, r = 1e4) {
      __publicField(this, "now");
      __publicField(this, "timebase");
      __publicField(this, "limit");
      __publicField(this, "events", []);
      __publicField(this, "stop", null);
      this.now = e, this.timebase = t, this.limit = r;
    }
    attach(e) {
      var _a2;
      return (_a2 = this.stop) == null ? void 0 : _a2.call(this), this.stop = pb(e, (t, r, ...s) => {
        this.events.push([
          this.now(),
          t,
          r,
          ...s
        ]), this.events.length > this.limit && this.events.shift();
      }), this;
    }
    detach() {
      var _a2;
      (_a2 = this.stop) == null ? void 0 : _a2.call(this), this.stop = null;
    }
    clear() {
      this.events = [];
    }
    stream(e = "commands") {
      const t = hb(e, this.timebase, {
        [ch]: {
          dialect: "command"
        }
      });
      return t.events = [
        ...this.events
      ], t;
    }
  }
  const Zt = new cb();
  let uh = () => 0;
  function vb(n) {
    uh = n;
  }
  const gb = new mb(() => uh(), 1).attach(Zt), Ai = [
    {
      id: "auto-budget",
      normal: true,
      label: "Auto Budget",
      about: "The city sets its own funding each year",
      get: (n) => n.autoBudget,
      set: (n, e) => n.setAutoBudget(e)
    },
    {
      id: "auto-bulldoze",
      normal: true,
      label: "Auto Bulldoze",
      about: "Building clears trees and rubble in the way",
      get: (n) => n.autoBulldoze,
      set: (n, e) => n.setAutoBulldoze(e)
    },
    {
      id: "auto-goto",
      normal: false,
      label: "Auto Goto",
      about: "The map slides to where something happens",
      get: (n) => n.autoGoto,
      set: (n, e) => n.setAutoGoto(e)
    },
    {
      id: "disasters",
      normal: true,
      label: "Disasters",
      about: "Disasters happen on their own",
      get: (n) => n.enableDisasters,
      set: (n, e) => n.setEnableDisasters(e)
    },
    {
      id: "sound",
      normal: false,
      label: "City Sounds",
      about: "The city makes its own sounds: sirens, horns, explosions",
      get: (n) => n.enableSound,
      set: (n, e) => n.setEnableSound(e)
    },
    {
      id: "animation",
      normal: true,
      label: "Animation",
      about: "Tiles animate: traffic, smoke, water",
      get: (n) => n.doAnimation,
      set: (n, e) => n.setDoAnimation(e)
    },
    {
      id: "messages",
      normal: true,
      label: "Messages",
      about: "The city tells you what it needs",
      get: (n) => n.doMessages,
      set: (n, e) => n.setDoMessages(e)
    },
    {
      id: "notices",
      normal: true,
      label: "Notices",
      about: "Important events are announced",
      get: (n) => n.doNotices,
      set: (n, e) => n.setDoNotices(e)
    }
  ], dh = Object.fromEntries(Ai.map((n) => [
    n.id,
    n
  ])), hh = 1023, yb = 816, bb = 0, wb = 2, _b = 20, kb = 48, Wu = 4096, zu = 8192, Sb = 42;
  function xb(n, e, t) {
    const r = Math.floor(e.length / t), s = (g) => g === bb || (g & (Wu | zu)) === (Wu | zu), o = (g, y) => {
      if (g < 0 || y < 0 || g >= r || y >= t) return false;
      const k = e[g * t + y] & hh;
      return k >= wb && k <= _b;
    }, l = [], u = [];
    for (let g = 0; g < r; g++) for (let y = 0; y < t; y++) s(e[g * t + y]) && (u.push([
      g,
      y
    ]), (o(g - 1, y) || o(g + 1, y) || o(g, y - 1) || o(g, y + 1)) && l.push([
      g,
      y
    ]));
    const d = l.length ? l : u;
    if (!d.length) return {
      ok: false,
      why: "There is nowhere here that can flood"
    };
    const [f, v] = d[Math.floor(Math.random() * d.length)];
    return n.setTile(f, v, kb), n.floodCount = 30, n.sendMessage(Sb, f, v, true, true), {
      ok: true
    };
  }
  const Tb = 5, Eb = 6, Hu = (n, e) => {
    try {
      return (n.getActiveSprites() ?? []).some((t) => t.type === e && t.frame !== 0);
    } catch {
      return false;
    }
  }, ju = (n) => {
    if (!n) return 0;
    let e = 0;
    for (let t = 0; t < n.length; t++) e = e * 31 + n[t] | 0;
    return e;
  };
  function Vu(n, e, t, r) {
    if (!n) return t(), {
      ok: true
    };
    const s = ju(n);
    for (let o = 0; o < e; o++) if (t(), ju(n) !== s) return {
      ok: true
    };
    return {
      ok: false,
      why: r
    };
  }
  const Zi = {
    ok: true
  }, Nl = [
    {
      id: "monster",
      label: "Monster",
      make: (n) => Hu(n, Tb) ? {
        ok: false,
        busy: true,
        why: "The monster is still about"
      } : (n.makeMonster(), Zi)
    },
    {
      id: "fire",
      label: "Fire",
      make: (n, e) => Vu(e, 40, () => n.makeFire(), "Nothing here will burn")
    },
    {
      id: "flood",
      label: "Flood",
      make: (n, e, t) => {
        const r = Vu(e, 20, () => n.makeFlood(), "");
        return r.ok || !e ? r : xb(n, e, t);
      }
    },
    {
      id: "meltdown",
      label: "Meltdown",
      make: (n, e) => e && !e.some((t) => (t & hh) === yb) ? {
        ok: false,
        why: "There is no nuclear power plant to melt down"
      } : (n.makeMeltdown(), Zi)
    },
    {
      id: "tornado",
      label: "Tornado",
      make: (n) => Hu(n, Eb) ? {
        ok: false,
        busy: true,
        why: "The tornado is still about"
      } : (n.makeTornado(), Zi)
    },
    {
      id: "earthquake",
      label: "Earthquake",
      make: (n) => (n.makeEarthquake(), Zi)
    }
  ], Do = [
    {
      value: 0,
      label: "Easy"
    },
    {
      value: 1,
      label: "Medium"
    },
    {
      value: 2,
      label: "Hard"
    }
  ];
  function Br(n, e = false) {
    if (typeof n.syncViewportScreenScale == "function") {
      n.syncViewportScreenScale(e);
      return;
    }
    const t = n.canvas;
    if (!t) return;
    const r = t.getBoundingClientRect(), s = r.width > 0 ? r.width : t.clientWidth, o = r.height > 0 ? r.height : t.clientHeight;
    if (s <= 0 || o <= 0) return;
    const l = t.width / s;
    if (typeof n.setScreenSize == "function" && n.setScreenSize.length >= 3) {
      n.setScreenSize(s, o, l, e);
      return;
    }
    const u = n.viewport.zoom;
    if (u <= 0 || l <= 0) return;
    const d = n.atlasTileWidth * 4 * n.zoom / l;
    n.viewport.setScreenSize(s, o), n.viewport.configure({
      tileWidth: 1,
      tileHeight: 1,
      screenZoomFactor: d / u
    });
  }
  function xs(n) {
    if (typeof n.cssPixelsPerTile == "function") return n.cssPixelsPerTile();
    const e = n.canvas;
    if (!e) return 0;
    const t = e.getBoundingClientRect(), r = t.width > 0 ? t.width : e.clientWidth;
    return r <= 0 ? 0 : n.atlasTileWidth * 4 * n.zoom / (e.width / r);
  }
  function Ab(n, e, t) {
    if (typeof n.panToKeepWorldAtScreen == "function") {
      n.panToKeepWorldAtScreen(e, t);
      return;
    }
    n.viewport.panToKeepWorldAtScreen(e, t);
  }
  const Bo = 3, Mb = 9, fh = 2e3, ph = (n) => n >= fh ? Math.min(10, n / 600) : Math.max(0.4, Math.min(1.5, n / 600)), mh = 10, Pb = 4, Cb = 2;
  let vh = mh;
  function Rb(n) {
    vh = Math.max(3, Math.min(30, n));
  }
  const gh = (n) => n >= fh ? vh : Bo, qu = (n) => {
    const e = Math.max(0, Math.min(1, n));
    return e * e * e * (e * (e * 6 - 15) + 10);
  };
  function ai(n, e = Bo) {
    if (n < 0 || n >= e) return 0;
    if (e <= Bo) return Math.sin(Math.PI * n / e);
    const t = Math.min(Pb, e * 0.4), r = Math.min(Cb, e * 0.25);
    return Math.min(qu(n / t) ** 2, qu((e - n) / r));
  }
  function yh(n, e, t = 0, r = Bo) {
    if (n < 0 || n >= r) return null;
    const s = Mb * e * ai(n, r), o = 1 + 0.25 * Math.sin(t * 2.399), l = t * 1.618, u = 0.6 * Math.sin(2 * Math.PI * 13 * o * n + l) + 0.4 * Math.sin(2 * Math.PI * 21 * n + 1.3 + 2 * l), d = 0.6 * Math.sin(2 * Math.PI * 11 * o * n + 0.7 + 3 * l) + 0.4 * Math.sin(2 * Math.PI * 17 * n + 2.1 + l);
    return [
      s * u,
      s * d
    ];
  }
  function Ec(n, e, t = performance.now(), r = 0) {
    const s = ph(e), o = gh(e);
    let l = 0;
    const u = () => {
      const d = yh((performance.now() - t) / 1e3, s, r, o);
      if (!d) {
        n.style.transform = "", l = 0;
        return;
      }
      n.style.transform = `translate(${d[0].toFixed(2)}px, ${d[1].toFixed(2)}px)`, l = requestAnimationFrame(u);
    };
    return l = requestAnimationFrame(u), () => {
      cancelAnimationFrame(l), n.style.transform = "";
    };
  }
  function Lb(n, e, t) {
    const r = [
      ...n.querySelectorAll("[data-shake]")
    ].map((s, o) => Ec(s, e, t, o + 1));
    return () => r.forEach((s) => s());
  }
  const bh = [
    {
      id: "melt",
      label: "Melt",
      about: "Each tile becomes the average of its neighbours, plus the flow: the city runs together like wax"
    },
    {
      id: "eco",
      label: "Eco",
      about: "Brian's Brain where enough neighbours are on, anti-life where not: patterns that crawl"
    }
  ], Li = [
    {
      id: "wrap",
      wrap: 3,
      label: "Wrap round",
      about: "Each step reads the last; what leaves one edge comes in the other"
    },
    {
      id: "fixed",
      wrap: 1,
      label: "Fixed edges",
      about: "Each step reads the last; beyond the edges stays as it was"
    },
    {
      id: "repeat",
      wrap: 4,
      label: "Edges repeat",
      about: "Each step reads the last; beyond each edge is the edge again"
    },
    {
      id: "wrap-only",
      wrap: 2,
      label: "Wrap, no reread",
      about: "Edges wrap, but each step reads the same old tiles"
    },
    {
      id: "none",
      wrap: 0,
      label: "No reread",
      about: "Each step reads the same old tiles: it settles at once"
    }
  ], As = 128, mi = 960, wh = 10, St = {
    melting: false,
    rule: "melt",
    flow: -7,
    edges: "wrap",
    steps: 1,
    offset: 0,
    quakeEnergy: 10,
    quakeSeconds: mh,
    quaking: false
  }, Dl = /* @__PURE__ */ new Set();
  function Ib(n) {
    return Dl.add(n), n({
      ...St
    }), () => void Dl.delete(n);
  }
  const $n = () => Dl.forEach((n) => n({
    ...St
  }));
  function Ob(n, e) {
    var _a2;
    const t = n == null ? void 0 : n.micropolis;
    t && (St.melting = t.heatSteps > 0, St.rule = t.heatRule === 1 ? "eco" : "melt", St.flow = t.heatFlow, St.edges = ((_a2 = Li.find((r) => r.wrap === t.heatWrap)) == null ? void 0 : _a2.id) ?? "wrap", t.heatSteps > 0 && (St.steps = t.heatSteps), $n());
  }
  const Qo = (n, e, t) => Math.max(e, Math.min(t, Math.round(n)));
  function Fb(n, e) {
    St.flow = Qo(e, -As, As), n.micropolis.heatFlow = St.flow, $n();
  }
  function Nb(n, e) {
    St.edges = e, n.micropolis.heatWrap = Li.find((t) => t.id === e).wrap, $n();
  }
  function Db(n, e) {
    St.steps = Qo(e, 1, wh), St.melting && (n.micropolis.heatSteps = St.steps), $n();
  }
  function Bb(n, e, t) {
    St.offset = (Math.round(t) % mi + mi) % mi, St.melting && e && _h(n, e, St.offset), $n();
  }
  function _h(n, e, t) {
    e.tileRotate && n.rotateMapTiles(e.tileRotate), e.tileRotate = t, vi = t ? e : null, t && n.rotateMapTiles(-t), n.render();
  }
  let vi = null;
  function $b(n) {
    vi && (vi.tileRotate = 0), vi = null;
    const e = n == null ? void 0 : n.micropolis;
    e && (e.heatSteps = 0), St.melting && (St.melting = false, $n());
  }
  function Ub(n, e, t) {
    const r = n.micropolis;
    St.rule = e, !St.melting && t && _h(n, t, St.offset), r.heatRule = e === "eco" ? 1 : 0, r.heatFlow = St.flow, r.heatWrap = Li.find((s) => s.id === St.edges).wrap, r.heatSteps = St.steps, St.melting = true, n.render(), $n();
  }
  function Wb(n, e) {
    const t = n.micropolis;
    (e == null ? void 0 : e.tileRotate) && (n.rotateMapTiles(e.tileRotate), e.tileRotate = 0), vi = null, t.heatSteps = 0, St.melting = false, n.render(), $n();
  }
  const zb = [
    1e4,
    1e5,
    1e6
  ], Hb = 2e9;
  function kh(n, e) {
    const t = n.micropolis, r = Math.max(0, Math.min(Hb, Number(t.totalFunds) + Math.round(e)));
    return t.setFunds(r), n.render(), r;
  }
  const jb = 1e4;
  function Vb(n, e = Math.random) {
    const t = kh(n, jb), r = e() < 0.25;
    return r && n.micropolis.makeEarthquake(), {
      funds: t,
      quake: r
    };
  }
  const gi = /* @__PURE__ */ new Set(), Bl = /* @__PURE__ */ new Set();
  function qb(n) {
    return Bl.add(n), () => void Bl.delete(n);
  }
  function Yb(n) {
    return gi.add(n), () => void gi.delete(n);
  }
  function Gb(n) {
    St.quakeEnergy = Qo(n, 1, 10), $n();
  }
  function Xb(n) {
    St.quakeSeconds = Qo(n, 3, 30), $n();
  }
  let es = null;
  function Kb() {
    es == null ? void 0 : es();
  }
  const Jb = (n) => 2e3 + 400 * n, Yu = 1023, Gu = 20, Qb = 44, Zb = 56, ew = 2048, tw = 4096;
  function nw(n, e = Math.random, t = setInterval, r = clearInterval, s = () => Date.now()) {
    const o = n.micropolis, l = n.mapData, u = St.quakeSeconds, d = 0.3 + 0.7 * (St.quakeEnergy - 1) / 9;
    if (Rb(u), St.quaking = true, $n(), o.makeEarthquake(), gi.forEach((S) => S(Jb(St.quakeEnergy))), !l) {
      const S = setTimeout(() => {
        es = null, St.quaking = false, $n();
      }, u * 1e3);
      return es = () => {
        clearTimeout(S), es = null, St.quaking = false, gi.forEach((C) => C(0)), $n();
      }, 0;
    }
    const f = [];
    for (let S = 0; S < l.length; S++) (l[S] & Yu) > Gu && f.push(S);
    for (let S = f.length - 1; S > 0; S--) {
      const C = Math.floor(e() * (S + 1));
      [f[S], f[C]] = [
        f[C],
        f[S]
      ];
    }
    const v = 0.05, g = Array.from({
      length: Math.ceil(u / v)
    }, (S, C) => ai(C * v, u)).reduce((S, C) => S + C, 0), y = (S) => {
      let C = 0;
      for (let E = 0; E * v < Math.min(S, u); E++) C += ai(E * v, u);
      return d * (S >= u ? 1 : C / g);
    }, k = s();
    let M = 0, m = -1, A;
    return es = () => {
      r(A), es = null, St.quaking = false, gi.forEach((S) => S(0)), $n();
    }, A = t(() => {
      const S = (s() - k) / 1e3;
      if (S - m >= 0.8 && S < u) {
        m = S;
        const E = ai(S, u);
        Bl.forEach((R) => R(E));
      }
      const C = Math.floor(f.length * y(S));
      for (; M < C; M++) {
        const E = f[M];
        if ((l[E] & Yu) <= Gu) continue;
        const R = e() < 0.15 + 0.3 * ai(S, u);
        l[E] = R ? Zb + Math.floor(e() * 8) | ew : Qb + Math.floor(e() * 4) | tw;
      }
      n.syncMapViews(), n.render(), S >= u && (r(A), es = null, St.quaking = false, $n());
    }, 100), Math.floor(f.length * d);
  }
  let Wa = false;
  function rw() {
    if (!Wa) {
      if (Zt.get("sim.toggle-pause")) {
        Wa = true;
        return;
      }
      Zt.registerAll(sw()), Wa = true;
    }
  }
  function sw() {
    return [
      {
        id: "tool.apply",
        label: "Apply Tool",
        description: "Use a tool at a tile, as a click on the map does",
        group: "Tools",
        context: "map",
        args: [
          {
            name: "tool",
            about: "The tool",
            oneOf: _c.filter((n) => !n.disabled).map((n) => n.id)
          },
          {
            name: "x",
            about: "Tile column",
            type: "integer"
          },
          {
            name: "y",
            about: "Tile row",
            type: "integer"
          }
        ],
        policy: {
          risk: "reversible",
          allowLLM: true
        },
        enabled: wn,
        run: (n) => {
          const e = n.simulator.micropolis, t = n.simulator.micropolisengine, r = n.args, s = e.getTile(r.x, r.y) & 1023, o = t.WORLD_W, l = t.WORLD_H, u = ug(r.tool, r.x, r.y, (g, y) => g < 0 || y < 0 || g >= o || y >= l ? null : e.getTile(g, y) & 1023), d = e.doTool(lg(t, r.tool), r.x, r.y);
          n.simulator.render();
          const f = fg(t, d, r.tool, s, u);
          return {
            handled: d.value === t.ToolResult.TOOLRESULT_OK.value,
            ...f ? {
              message: f
            } : {},
            data: {
              result: d.value
            }
          };
        }
      },
      {
        id: "sim.toggle-pause",
        label: "Pause / Resume",
        icon: "pause",
        context: [
          "simulator",
          "keyboard",
          "pie-menu",
          "chat",
          "llm"
        ],
        shortcut: [
          "0",
          "space"
        ],
        policy: {
          risk: "safe",
          allowLLM: true
        },
        enabled: za,
        preview: ({ simulator: n }) => ({
          label: (n == null ? void 0 : n.paused) ? "Resume simulation" : "Pause simulation"
        }),
        run: ({ simulator: n }) => {
          n && n.setPaused(!n.paused);
        }
      },
      ...fr.map((n) => ({
        id: `sim.speed.${n.id}`,
        label: n.label,
        description: `Run the city at ${n.label}: about ${Math.round(Ud(n))} steps a second`,
        group: "Speed",
        icon: "speed",
        context: [
          "simulator",
          "keyboard",
          "pie-menu",
          "chat",
          "llm"
        ],
        shortcut: n.key,
        policy: {
          risk: "safe",
          allowLLM: true
        },
        enabled: za,
        run: ({ simulator: e }) => {
          e && (e.setSpeed(n), e.setPaused(false));
        }
      })),
      ...Nl.map((n) => ({
        id: `disaster.${n.id}`,
        label: n.label,
        description: `Make a ${n.label.toLowerCase()} happen now`,
        group: "Disasters",
        icon: "disaster",
        context: [
          "simulator",
          "pie-menu",
          "chat",
          "llm"
        ],
        policy: {
          risk: "destructive",
          allowLLM: true,
          requiresApproval: true
        },
        enabled: wn,
        run: ({ simulator: e }) => {
          var _a2;
          if (!(e == null ? void 0 : e.micropolis)) return;
          e.syncMapViews();
          const t = n.make(e.micropolis, e.mapData, ((_a2 = e.micropolisengine) == null ? void 0 : _a2.WORLD_H) ?? 100);
          return t.ok ? {
            handled: true
          } : {
            handled: false,
            message: t.why,
            data: {
              busy: !!t.busy
            }
          };
        }
      })),
      {
        id: "options.set",
        label: "Set Option",
        description: "Turn one of the city's options on or off",
        group: "Options",
        context: [
          "simulator",
          "chat",
          "llm"
        ],
        args: [
          {
            name: "option",
            about: "The option",
            oneOf: Ai.map((n) => n.id)
          },
          {
            name: "on",
            about: "On or off",
            type: "boolean"
          }
        ],
        policy: {
          risk: "safe",
          allowLLM: true
        },
        enabled: wn,
        run: (n) => {
          var _a2;
          const e = (_a2 = n.simulator) == null ? void 0 : _a2.micropolis, t = n.args, r = dh[t.option];
          if (!e || !r) return {
            handled: false,
            message: `No option ${t.option}`
          };
          r.set(e, t.on);
        }
      },
      {
        id: "options.level",
        label: "Set Game Level",
        description: "Easy, medium or hard",
        group: "Options",
        context: [
          "simulator",
          "chat",
          "llm"
        ],
        args: [
          {
            name: "level",
            about: "The level",
            oneOf: Do.map((n) => n.label.toLowerCase())
          }
        ],
        policy: {
          risk: "reversible",
          allowLLM: true
        },
        enabled: wn,
        run: (n) => {
          var _a2;
          const e = (_a2 = n.simulator) == null ? void 0 : _a2.micropolis, t = n.args, r = Do.find((s) => s.label.toLowerCase() === t.level);
          if (!e || !r) return {
            handled: false,
            message: `No level ${t.level}`
          };
          e.setGameLevel(r.value);
        }
      },
      {
        id: "city.generate-random",
        label: "Generate Random City",
        icon: "random",
        context: [
          "simulator",
          "keyboard",
          "pie-menu",
          "chat",
          "llm"
        ],
        policy: {
          risk: "destructive",
          allowLLM: true,
          requiresApproval: true
        },
        enabled: wn,
        preview: () => ({
          label: "Generate a new random terrain and city",
          message: "This changes the current city. Wire through undo/checkpoints before exposing broadly."
        }),
        run: ({ simulator: n }) => {
          (n == null ? void 0 : n.micropolis) && (n.micropolis.generateSomeRandomCity(), n.render());
        }
      },
      {
        id: "tile-set.next",
        label: "Next Tile Set",
        icon: "tiles",
        context: [
          "view",
          "pie-menu"
        ],
        policy: {
          risk: "safe",
          allowLLM: true
        },
        enabled: yr,
        run: ({ simulator: n }) => {
          n && n.setTileSet((n.tileSet + 1) % hr.length);
        }
      },
      {
        id: "tile-set.previous",
        label: "Previous Tile Set",
        icon: "tiles",
        context: [
          "view",
          "pie-menu"
        ],
        policy: {
          risk: "safe",
          allowLLM: true
        },
        enabled: yr,
        run: ({ simulator: n }) => {
          n && n.setTileSet((n.tileSet + hr.length - 1) % hr.length);
        }
      },
      {
        id: "tile-set.set",
        label: "Tile Set",
        description: "Draw the city in one of its tile sets",
        group: "Options",
        icon: "tiles",
        context: [
          "view",
          "pie-menu",
          "chat",
          "llm"
        ],
        args: [
          {
            name: "set",
            about: "The tile set",
            oneOf: hr.map((n) => n.id)
          }
        ],
        policy: {
          risk: "safe",
          allowLLM: true
        },
        enabled: za,
        run: (n) => {
          const e = hr.findIndex((t) => t.id === n.args.set);
          if (!n.simulator || e < 0) return {
            handled: false,
            message: "No such tile set"
          };
          n.simulator.setTileSet(e);
        }
      },
      {
        id: "tile-layer.next",
        label: "Next Tile Layer",
        icon: "layers",
        context: [
          "view",
          "pie-menu"
        ],
        policy: {
          risk: "safe",
          allowLLM: true
        },
        enabled: yr,
        run: ({ simulator: n, tileRenderer: e, tileLayersLength: t }) => {
          !n || !e || !t || (e.tileLayer = (e.tileLayer + 1) % t, n.render());
        }
      },
      {
        id: "tile-layer.previous",
        label: "Previous Tile Layer",
        icon: "layers",
        context: [
          "view",
          "pie-menu"
        ],
        policy: {
          risk: "safe",
          allowLLM: true
        },
        enabled: yr,
        run: ({ simulator: n, tileRenderer: e, tileLayersLength: t }) => {
          !n || !e || !t || (e.tileLayer = (e.tileLayer + t - 1) % t, n.render());
        }
      },
      {
        id: "egg.zap",
        label: "Zap",
        description: "Run one of the hidden cellular automata on the city: melt runs it together, eco makes patterns that crawl",
        group: "Egg",
        context: [
          "panel",
          "llm"
        ],
        args: [
          {
            name: "rule",
            about: "melt or eco",
            oneOf: bh.map((n) => n.id)
          }
        ],
        policy: {
          risk: "destructive",
          allowLLM: true,
          requiresApproval: true
        },
        enabled: wn,
        run: (n) => Ub(n.simulator, n.args.rule, n.tileRenderer)
      },
      {
        id: "egg.stop",
        label: "Stop Zap",
        description: "Stop the zap and go back to simulating the city",
        group: "Egg",
        context: [
          "panel",
          "llm"
        ],
        policy: {
          risk: "safe",
          allowLLM: true
        },
        enabled: wn,
        run: (n) => Wb(n.simulator, n.tileRenderer)
      },
      {
        id: "egg.offset",
        label: "Set Tile Map Offset",
        description: "Shift every tile number the zap works on, from 0 to 959; drawn back, so it shows only as the zap runs",
        group: "Egg",
        context: [
          "panel",
          "llm"
        ],
        args: [
          {
            name: "offset",
            about: "From 0 to 959",
            type: "integer"
          }
        ],
        policy: {
          risk: "reversible",
          allowLLM: true
        },
        enabled: wn,
        run: (n) => Bb(n.simulator, n.tileRenderer, n.args.offset)
      },
      {
        id: "egg.money",
        label: "Add Money",
        description: "A money cheat: add to the city's funds, or take away with a negative amount",
        group: "Egg",
        context: [
          "panel",
          "llm"
        ],
        args: [
          {
            name: "amount",
            about: "Dollars to add",
            type: "integer"
          }
        ],
        policy: {
          risk: "reversible",
          allowLLM: true
        },
        enabled: wn,
        run: (n) => ({
          handled: true,
          message: `Funds: $${kh(n.simulator, n.args.amount).toLocaleString()}`
        })
      },
      {
        id: "egg.fund",
        label: "FUND",
        description: "SimCity's own cheat: $10,000, and one time in four an earthquake",
        group: "Egg",
        context: [
          "panel",
          "llm"
        ],
        policy: {
          risk: "destructive",
          allowLLM: true,
          requiresApproval: true
        },
        enabled: wn,
        run: (n) => {
          const e = Vb(n.simulator);
          return {
            handled: true,
            message: `Funds: $${e.funds.toLocaleString()}${e.quake ? ". The ground shakes." : ""}`
          };
        }
      },
      {
        id: "egg.all-disasters",
        label: "All Disasters",
        description: "Every disaster at once; any that cannot happen now says why",
        group: "Egg",
        context: [
          "panel",
          "llm"
        ],
        policy: {
          risk: "destructive",
          allowLLM: true,
          requiresApproval: true
        },
        enabled: wn,
        run: ({ simulator: n }) => {
          var _a2;
          const e = n.micropolis, t = ((_a2 = n.micropolisengine) == null ? void 0 : _a2.WORLD_H) ?? 100, r = Nl.map((s) => [
            s.label,
            s.make(e, n.mapData, t)
          ]).filter(([, s]) => !s.ok).map(([s, o]) => `${s}: ${o.why || "not now"}`);
          return n.render(), {
            handled: true,
            message: r.length ? `All but: ${r.join("; ")}` : "All of them"
          };
        }
      },
      {
        id: "egg.mega-quake",
        label: "Mega Earthquake",
        description: "Rises slowly, pounds and falls, scattering fires as it shakes, and leaves nothing solid: rubble and embers",
        group: "Egg",
        context: [
          "panel",
          "llm"
        ],
        policy: {
          risk: "destructive",
          allowLLM: true,
          requiresApproval: true
        },
        enabled: wn,
        run: (n) => ({
          handled: true,
          message: `${nw(n.simulator).toLocaleString()} tiles going`
        })
      },
      {
        id: "egg.stop-quake",
        label: "Stop Mega Earthquake",
        description: "Stop the mega earthquake at once; what it broke stays broken",
        group: "Egg",
        context: [
          "panel",
          "llm"
        ],
        policy: {
          risk: "safe",
          allowLLM: true
        },
        enabled: wn,
        run: () => (Kb(), {
          handled: true,
          message: "The earthquake stops, as earthquakes never do. Victory."
        })
      },
      {
        id: "egg.quake-energy",
        label: "Set Mega Earthquake Energy",
        description: "How hard the mega earthquake shakes and how much of the city falls, from 1 to 10; at 10 nothing solid is left",
        group: "Egg",
        context: [
          "panel",
          "llm"
        ],
        args: [
          {
            name: "energy",
            about: "From 1 to 10",
            type: "integer"
          }
        ],
        policy: {
          risk: "safe",
          allowLLM: true
        },
        enabled: wn,
        run: (n) => Gb(n.args.energy)
      },
      {
        id: "egg.quake-duration",
        label: "Set Mega Earthquake Duration",
        description: "How many seconds the mega earthquake lasts, from 3 to 30",
        group: "Egg",
        context: [
          "panel",
          "llm"
        ],
        args: [
          {
            name: "seconds",
            about: "From 3 to 30",
            type: "integer"
          }
        ],
        policy: {
          risk: "safe",
          allowLLM: true
        },
        enabled: wn,
        run: (n) => Xb(n.args.seconds)
      },
      {
        id: "egg.flow",
        label: "Set Melt Flow",
        description: "What the melt adds at every tile, every step, from -128 to 128",
        group: "Egg",
        context: [
          "panel",
          "llm"
        ],
        args: [
          {
            name: "flow",
            about: "From -128 to 128",
            type: "integer"
          }
        ],
        policy: {
          risk: "reversible",
          allowLLM: true
        },
        enabled: wn,
        run: (n) => Fb(n.simulator, n.args.flow)
      },
      {
        id: "egg.edges",
        label: "Set Melt Edges",
        description: "What is beyond the map's edges, and whether each step reads the last",
        group: "Egg",
        context: [
          "panel",
          "llm"
        ],
        args: [
          {
            name: "edges",
            about: "How the edges behave",
            oneOf: Li.map((n) => n.id)
          }
        ],
        policy: {
          risk: "reversible",
          allowLLM: true
        },
        enabled: wn,
        run: (n) => Nb(n.simulator, n.args.edges)
      },
      {
        id: "egg.steps",
        label: "Set Melt Speed",
        description: "How many melt steps each tick, from 1 to 10",
        group: "Egg",
        context: [
          "panel",
          "llm"
        ],
        args: [
          {
            name: "steps",
            about: "From 1 to 10",
            type: "integer"
          }
        ],
        policy: {
          risk: "reversible",
          allowLLM: true
        },
        enabled: wn,
        run: (n) => Db(n.simulator, n.args.steps)
      },
      {
        id: "view.pan-left",
        label: "Pan Left",
        icon: "arrow-left",
        context: [
          "view",
          "keyboard",
          "pie-menu"
        ],
        shortcut: "arrowleft",
        policy: {
          risk: "safe",
          allowLLM: true
        },
        enabled: yr,
        run: (n) => eo(n, -1, 0)
      },
      {
        id: "view.pan-right",
        label: "Pan Right",
        icon: "arrow-right",
        context: [
          "view",
          "keyboard",
          "pie-menu"
        ],
        shortcut: "arrowright",
        policy: {
          risk: "safe",
          allowLLM: true
        },
        enabled: yr,
        run: (n) => eo(n, 1, 0)
      },
      {
        id: "view.pan-up",
        label: "Pan Up",
        icon: "arrow-up",
        context: [
          "view",
          "keyboard",
          "pie-menu"
        ],
        shortcut: "arrowup",
        policy: {
          risk: "safe",
          allowLLM: true
        },
        enabled: yr,
        run: (n) => eo(n, 0, -1)
      },
      {
        id: "view.pan-down",
        label: "Pan Down",
        icon: "arrow-down",
        context: [
          "view",
          "keyboard",
          "pie-menu"
        ],
        shortcut: "arrowdown",
        policy: {
          risk: "safe",
          allowLLM: true
        },
        enabled: yr,
        run: (n) => eo(n, 0, 1)
      },
      {
        id: "view.zoom-in",
        label: "Zoom In",
        icon: "zoom-in",
        context: [
          "view",
          "keyboard",
          "pie-menu"
        ],
        shortcut: ",",
        policy: {
          risk: "safe",
          allowLLM: true
        },
        enabled: yr,
        run: (n) => Ku(n, Xu(n, 1.025))
      },
      {
        id: "view.zoom-out",
        label: "Zoom Out",
        icon: "zoom-out",
        context: [
          "view",
          "keyboard",
          "pie-menu"
        ],
        shortcut: ".",
        policy: {
          risk: "safe",
          allowLLM: true
        },
        enabled: yr,
        run: (n) => Ku(n, Xu(n, 0.975))
      },
      {
        id: "tax.decrease",
        label: "Decrease Tax",
        icon: "tax-down",
        context: [
          "simulator",
          "keyboard",
          "pie-menu",
          "chat",
          "llm"
        ],
        shortcut: "[",
        policy: {
          risk: "reversible",
          allowLLM: true,
          requiresApproval: true
        },
        enabled: wn,
        run: ({ simulator: n }) => {
          const e = n == null ? void 0 : n.micropolis;
          e && e.setCityTax(Math.max(0, e.cityTax - 1));
        }
      },
      {
        id: "tax.increase",
        label: "Increase Tax",
        icon: "tax-up",
        context: [
          "simulator",
          "keyboard",
          "pie-menu",
          "chat",
          "llm"
        ],
        shortcut: "]",
        policy: {
          risk: "reversible",
          allowLLM: true,
          requiresApproval: true
        },
        enabled: wn,
        run: ({ simulator: n }) => {
          const e = n == null ? void 0 : n.micropolis;
          e && e.setCityTax(Math.min(20, e.cityTax + 1));
        }
      },
      {
        id: "recorder.mark",
        label: "Record Marker",
        icon: "record",
        description: "Safe diagnostic command for testing command recording without mutating simulator state.",
        context: [
          "script",
          "cli",
          "mcp",
          "llm"
        ],
        policy: {
          risk: "safe",
          allowLLM: true
        },
        preview: ({ args: n }) => ({
          label: "Record a diagnostic marker",
          message: typeof (n == null ? void 0 : n.message) == "string" ? n.message : void 0
        }),
        run: ({ args: n }) => ({
          handled: true,
          message: typeof (n == null ? void 0 : n.message) == "string" ? n.message : "Recorded diagnostic marker",
          data: n
        })
      }
    ];
  }
  function za(n) {
    return !!n.simulator;
  }
  function wn(n) {
    var _a2;
    return !!((_a2 = n.simulator) == null ? void 0 : _a2.micropolis);
  }
  function yr(n) {
    return !!n.simulator && !!n.tileRenderer;
  }
  function eo(n, e, t) {
    var _a2;
    const { simulator: r, tileRenderer: s } = n;
    if (!r || !s) return;
    Br(s, false);
    const o = xs(s);
    if (o <= 0) return;
    const l = 48 * Number(((_a2 = n.args) == null ? void 0 : _a2.scale) ?? 1);
    s.panBy(e * l / o, t * l / o), r.render();
  }
  function Xu(n, e) {
    var _a2;
    const t = Number((_a2 = n.args) == null ? void 0 : _a2.factor);
    return Number.isFinite(t) && t > 0.5 && t < 2 ? t : e;
  }
  function Ku(n, e) {
    const { simulator: t, tileRenderer: r } = n;
    !t || !r || (r.zoomBy(e), t.render());
  }
  let to = Z("road"), _s = Z(null), Ha = Z(null), ja = Z(0), ei = Z(0);
  const zt = {
    get activeToolId() {
      return i(to);
    },
    get toolRevision() {
      return i(ja);
    },
    setActiveTool(n) {
      var _a2;
      ((_a2 = Ri[n]) == null ? void 0 : _a2.disabled) || i(to) !== n && (i(to) === "query" && le.clearZoneStatus(), I(to, n, true), I(Ha, null), I(ja, i(ja) + 1), Sg(n));
    },
    get hoverTile() {
      return i(_s);
    },
    get hoverRevision() {
      return i(ei);
    },
    setHoverTile(n) {
      var _a2, _b2;
      if (n === null) {
        i(_s) !== null && (I(_s, null), I(ei, i(ei) + 1));
        return;
      }
      const e = Math.floor(n[0]), t = Math.floor(n[1]);
      ((_a2 = i(_s)) == null ? void 0 : _a2[0]) === e && ((_b2 = i(_s)) == null ? void 0 : _b2[1]) === t || (I(_s, [
        e,
        t
      ], true), I(ei, i(ei) + 1));
    },
    get lastToolFeedback() {
      return i(Ha);
    },
    setLastToolFeedback(n) {
      I(Ha, n, true);
    }
  }, Sh = "" + new URL("../assets/all.BfktESpU.png", import.meta.url).href;
  var iw = te('<canvas class="tileview-canvas svelte-1ogsnyu" tabindex="0"></canvas>'), ow = te('<div class="renderer-problem svelte-1ogsnyu" role="alert"> </div>'), aw = te("<!> <!>", 1);
  function lw(n, e) {
    Mt(e, true);
    const t = {
      ...Xo
    }, r = [
      {
        url: Sh,
        tileCount: 960,
        tilesPerSet: 960,
        rowsPerSet: 32
      }
    ], s = 16, o = 16;
    let l = Z(null);
    const u = new fc("TileView.svelte:");
    let d = null, f = Z(null);
    function v(N) {
      switch ((N ?? "").toLowerCase()) {
        case "webgpu":
        case "gpu":
          return "webgpu";
        case "webgl":
        case "webgl2":
        case "gl":
          return "webgl";
        case "canvas2d":
        case "canvas":
        case "2d":
          return "canvas";
        default:
          return null;
      }
    }
    function g(N) {
      return N.addEventListener("wheel", Nn, {
        passive: false
      }), {
        destroy: () => N.removeEventListener("wheel", Nn)
      };
    }
    let y = Z(0), k = null, M = null, m = null, A = false, L = false, S = Z(false), C = Z(null), E = null, R = false, F = false, $ = Z(false);
    function D(N) {
      return N instanceof Cl || N instanceof Pl || N instanceof Yd ? N : null;
    }
    let W = true, me = 0, be = null, K = false, re = null;
    function X(N, V) {
      if (!K || !re) return [
        N,
        V
      ];
      const ge = N - re[0], Ae = V - re[1];
      return Math.abs(ge) >= Math.abs(Ae) ? [
        N,
        re[1]
      ] : [
        re[0],
        V
      ];
    }
    function Q(N) {
      if (!K || !Se) return N;
      const V = N[0] - Se[0], ge = N[1] - Se[1];
      return Math.abs(V) >= Math.abs(ge) ? [
        N[0],
        Se[1]
      ] : [
        Se[0],
        N[1]
      ];
    }
    let ue = Z(false), Y = [
      0,
      0
    ], pe = [
      0,
      0
    ], Se = [
      0,
      0
    ], Ce = false, _e3 = false, q = false, he = false, xe = false, Me = false, de = 0.05, Ue = null, Ye = 1e3 / 60, qe = [], ie = null, U = 0;
    const ae = {};
    let G = null, De = null, Be = "";
    function dt(N) {
      if (!i(l)) return [
        0,
        0
      ];
      const V = i(l).getBoundingClientRect();
      return [
        N.clientX - V.left,
        N.clientY - V.top
      ];
    }
    function se(N) {
      !m || !i(S) || !E || (Br(m, false), Y = dt(N), K = N.ctrlKey, N.shiftKey !== i(ue) && I(ue, N.shiftKey, true), Ab(m, E, Q(Y)), xt(), Je(), We());
    }
    let we = 0, J = 0;
    function Ge() {
      if (!i(l)) return {
        vx: 0,
        vy: 0
      };
      const N = i(l).getBoundingClientRect();
      return Kv(Y[0], Y[1], N.width, N.height);
    }
    function We() {
      if (we || !(R || i(S)) || !m) return;
      const N = Ge();
      !N.vx && !N.vy || (J = performance.now(), we = requestAnimationFrame(ze));
    }
    function ze(N) {
      if (we = 0, !(R || i(S)) || !m) return;
      const V = Ge();
      if (K && i(S) && Se && (Math.abs(Y[0] - Se[0]) >= Math.abs(Y[1] - Se[1]) ? V.vy = 0 : V.vx = 0), !V.vx && !V.vy) return;
      const ge = Math.min(0.05, Math.max(0, (N - J) / 1e3));
      J = N, Br(m, false);
      const Ae = xs(m);
      if (Ae > 0) {
        const ut = i(S) ? -1 : 1;
        m.panBy(ut * V.vx * ge / Ae, ut * V.vy * ge / Ae), i(S) ? E = m.viewport.screenToWorldTile(Y) : (pe = Et(), zt.setHoverTile(pe), xn(pe[0], pe[1])), xt(), Je();
      }
      we = requestAnimationFrame(ze);
    }
    function at(N) {
      i(S) && (N && i(C) !== null && N.button !== i(C) || (I(S, false), I(C, null), E = null, window.removeEventListener("mousemove", se), window.removeEventListener("mouseup", at), Je()));
    }
    function lt() {
      window.addEventListener("mousemove", se), window.addEventListener("mouseup", at);
    }
    function ne() {
      return {
        source: "keyboard",
        simulator: G,
        tileRenderer: m,
        tileLayersLength: r.length,
        args: {}
      };
    }
    function Pe() {
      return Ce || _e3 || q || he;
    }
    function Ve(N) {
      const V = {};
      return Ce && ae.left != null && (V.left = N - ae.left), _e3 && ae.right != null && (V.right = N - ae.right), q && ae.up != null && (V.up = N - ae.up), he && ae.down != null && (V.down = N - ae.down), V;
    }
    function Ke(N, V = performance.now()) {
      if (!m || !G || N <= 0) return false;
      const ge = Ve(V);
      if (Object.keys(ge).length === 0) return false;
      Br(m, false);
      const Ae = xs(m);
      if (Ae <= 0) return false;
      const { screenDx: ut, screenDy: st } = Yv(ge, N, t);
      return ut === 0 && st === 0 ? false : (m.panBy(ut / Ae, st / Ae), xt(), Je(), true);
    }
    function Fe(N) {
      if (!Pe() || !m || !G) {
        ie = null, U = 0;
        return;
      }
      ie = requestAnimationFrame(Fe);
      const V = U;
      U = N, !(V <= 0) && Ke(Math.min((N - V) / 1e3, 0.05), N);
    }
    function Ne() {
      typeof window > "u" || ie === null && (U = 0, ie = requestAnimationFrame(Fe));
    }
    function Te() {
      ie !== null && typeof window < "u" && (cancelAnimationFrame(ie), ie = null), U = 0;
    }
    function Re(N) {
      ot();
      const V = performance.now();
      ae[N] = V, Ke(1 / 60, V), Ne();
    }
    function Qe(N) {
      delete ae[N], Pe() || Te();
    }
    function wt(N) {
      qe.indexOf(N) < 0 && qe.push(N), Ue === null && (Ue = setInterval(It, Ye));
    }
    function Ze(N) {
      N === null ? qe = [] : qe.indexOf(N) >= 0 && qe.splice(qe.indexOf(N), 1), qe.length === 0 && Ue !== null && (clearInterval(Ue), Ue = null);
    }
    function It() {
      if (!m || !G) return;
      const N = ne();
      xe && Zt.dispatch("view.zoom-in", N), Me && Zt.dispatch("view.zoom-out", N);
    }
    function xt() {
      const N = m == null ? void 0 : m.viewport;
      if (!N) return;
      const V = `${N.panX},${N.panY},${N.zoom},${N.screenWidth},${N.screenHeight},${N.screenZoomFactor}`;
      if (V === Be) return;
      Be = V;
      const ge = m ? xs(m) : 0;
      ge > 0 && le.setMapView(N.panX, N.panY, N.screenWidth / ge, N.screenHeight / ge), le.bumpMapCameraRevision();
    }
    rw(), yt(() => {
      le.mapRevision, L && m && Je();
    });
    async function Tt(N) {
      var _a2, _b2;
      const V = G == null ? void 0 : G.micropolisengine;
      if (!V || !G) return null;
      let ge = [
        ...N
      ];
      for (; ge.length && i(l); ) {
        const Ae = Xd(i(l), {
          prefer: ge
        });
        if (Ae == null) {
          console.warn(`TileView.svelte: this browser offers none of ${ge.join(", ")}`);
          break;
        }
        try {
          return await Ae.renderer.initialize(i(l), Ae.context, G.mapData, G.mopData, V.WORLD_W, V.WORLD_H, s, o, r), {
            renderer: Ae.renderer,
            backend: Ae.backend,
            webglContext: Ae.webglContext
          };
        } catch (ut) {
          const st = ge.slice(ge.indexOf(Ae.backend) + 1);
          console.warn(`TileView.svelte: the ${Ae.backend} renderer did not start${st.length ? `, trying ${st[0]}` : ""}:`, ut), (_b2 = (_a2 = Ae.renderer).destroy) == null ? void 0 : _b2.call(_a2), ge = st, I(y, i(y) + 1), await Si();
        }
      }
      return null;
    }
    function Xe(N, V, ge) {
      m = N, M = V, k = ge, console.log(`TileView.svelte: using ${V} tile renderer`), pi.backend = V, pi.forced = d !== null, N.zoomMin = 1 / 64;
      const Ae = D(N);
      Ae && (Ae.onNeedsRender = () => Je()), (N instanceof Cl || N instanceof Pl) && (N.onFailure = (ut) => void sn(N, V, ut), N.failure !== null && sn(N, V, N.failure)), G && Zt.setDefaultContext({
        simulator: G,
        tileRenderer: N
      });
    }
    let jt = false;
    async function sn(N, V, ge) {
      var _a2;
      if (!(jt || N !== m)) {
        jt = true;
        try {
          const Ae = rt(), ut = N.tileLayer;
          L = false, m = null, (_a2 = N.destroy) == null ? void 0 : _a2.call(N);
          const st = d ? [] : vo.slice(vo.indexOf(V) + 1);
          if (console.warn(`TileView.svelte: the ${V} renderer failed (${ge})${st.length ? `; moving to ${st[0]}` : ""}`), !st.length) {
            I(f, `The ${V} renderer stopped working: ${ge}`);
            return;
          }
          I(y, i(y) + 1), await Si();
          const qt = await Tt(st);
          if (!qt) {
            I(f, `The ${V} renderer stopped working, and no other would start. (${ge})`), console.error(`TileView.svelte: no renderer would start after ${V} failed`);
            return;
          }
          Xe(qt.renderer, qt.backend, qt.webglContext), qt.renderer.tileLayer = ut, Ae && (qt.renderer.zoomTo(Ae.zoom), qt.renderer.panTo(Ae.panX, Ae.panY)), L = true, Vt(), Je(), pt();
        } finally {
          jt = false;
        }
      }
    }
    async function mt(N) {
      var _a2;
      console.log("TileView.svelte: initialize:", "micropolisSimulator:", N), G = N;
      const V = N;
      if (vb(() => V.ticks), !G || !i(l)) return;
      if (A && m) {
        console.log("TileView.svelte: initialize skipped (already initialized)"), Vt();
        return;
      }
      if (i(l) == null) {
        console.log("TileView.svelte: initialize: canvasGL is null!");
        return;
      }
      const ge = v(new URLSearchParams(location.search).get("renderer"));
      d = ge;
      const Ae = ge ? [
        ge
      ] : vo, ut = new URLSearchParams(location.search), st = (ln, Pn) => {
        if (!ut.has(ln)) return Pn;
        const Zn = ut.get(ln);
        return Zn !== "0" && Zn !== "off" && Zn !== "false";
      }, qt = st("pointer", true), At = st("ghost", false);
      W = st("ants", true);
      const Yt = G.micropolisengine;
      if (!Yt) return;
      const Gt = await Tt(Ae);
      if (!Gt || !i(l)) {
        const ln = ge ? `?renderer=${ge} was asked for, and this browser can't run it.` : "This browser offers none of WebGPU, WebGL 2 or a 2D canvas.";
        console.error(`TileView.svelte: no map renderer: ${ln}`), I(f, ln, true);
        return;
      }
      if (Xe(Gt.renderer, Gt.backend, Gt.webglContext), I($, qt && D(Gt.renderer) !== null, true), At) {
        const ln = Math.floor(Yt.WORLD_W / 2), Pn = Math.floor(Yt.WORLD_H / 2);
        an = [
          {
            tileX: ln + 3,
            tileY: Pn - 1,
            tilesW: 3,
            tilesH: 3,
            tool: "res",
            playerColor: [
              1,
              0.5,
              0,
              1
            ]
          }
        ];
      }
      if (L = true, Gt.renderer.panTo(Yt.WORLD_W * 0.5, Yt.WORLD_H * 0.5), Gt.renderer.zoomTo(1), Gt.renderer.tileLayer = 0, G.setTileSet(Qm()), le.registerEarthquake((ln) => fn(ln)), le.registerMapCamera({
        get: rt,
        set: Ct
      }), le.registerMapPan((ln, Pn, Zn) => {
        Zn ? ft(ln, Pn) : (ot(), m == null ? void 0 : m.panTo(ln, Pn), Je());
      }), A = true, Vt(), pt(), typeof document < "u") {
        const ln = () => {
          const Pn = document.hidden;
          G && G.setPaused(Pn), Pn || requestAnimationFrame(() => {
            Vt(), Je();
          });
        };
        document.addEventListener("visibilitychange", ln);
      }
      const Rn = (_a2 = i(l)) == null ? void 0 : _a2.parentElement;
      Rn && typeof ResizeObserver < "u" ? (De = new ResizeObserver((ln) => {
        requestAnimationFrame(Vt);
      }), De.observe(Rn), console.log("TileView.svelte: ResizeObserver attached to parent."), requestAnimationFrame(Vt)) : (console.warn("TileView.svelte: ResizeObserver not supported or parentElement not found. Falling back to window resize."), typeof window < "u" && window.addEventListener("resize", Tn), requestAnimationFrame(Vt));
    }
    function Je() {
      if (!L || !m || !G || !G.syncMapViews()) return;
      m.mapData = G.mapData, m.mopData = G.mopData;
      const N = D(m);
      N && gt(N);
      try {
        const V = yn();
        V && (m.panX += V[0], m.panY += V[1]), m.render(), V && (m.panX -= V[0], m.panY -= V[1]), xt(), N && N.animating() && !me && (me = requestAnimationFrame(() => {
          me = 0, Je();
        }));
      } catch (V) {
        u.report(`render failed: ${V instanceof Error ? V.message : String(V)}`);
      }
    }
    let vt = 0, Ot = 0, en = 0, Sn = 0;
    function fn(N = 600) {
      if (N <= 0) {
        vt = 0;
        return;
      }
      vt = performance.now(), Ot = ph(N), en = gh(N), Sn || (Sn = requestAnimationFrame(ct));
    }
    function ct() {
      Sn = 0, m && zt.hoverTile !== null && !i(S) && (pe = Et(), zt.setHoverTile(pe), R && xn(pe[0], pe[1])), Je(), performance.now() - vt < en * 1e3 && (Sn = requestAnimationFrame(ct));
    }
    let Ee = 0;
    function ot() {
      Ee && cancelAnimationFrame(Ee), Ee = 0;
    }
    function ft(N, V) {
      if (!m) return;
      ot();
      const ge = m.panX, Ae = m.panY, ut = xs(m) || 1, st = Math.hypot(N - ge, V - Ae) * ut / Math.max(1, Math.min(m.viewport.screenWidth, m.viewport.screenHeight)), qt = Math.max(350, Math.min(1400, 350 + 450 * Math.sqrt(st))), At = performance.now(), Yt = () => {
        if (!m) return;
        const Gt = Math.min(1, (performance.now() - At) / qt), Rn = Gt < 0.5 ? 4 * Gt * Gt * Gt : 1 - (-2 * Gt + 2) ** 3 / 2;
        m.panTo(ge + (N - ge) * Rn, Ae + (V - Ae) * Rn), Je(), Ee = Gt < 1 ? requestAnimationFrame(Yt) : 0;
      };
      Ee = requestAnimationFrame(Yt);
    }
    function Et() {
      const N = m.viewport.screenToWorldTile(Y), V = yn();
      return V ? [
        N[0] + V[0],
        N[1] + V[1]
      ] : N;
    }
    function yn() {
      if (!vt || !m) return null;
      const N = (performance.now() - vt) / 1e3;
      if (N >= en) return vt = 0, null;
      const V = xs(m), ge = yh(N, Ot, 0, en);
      return V <= 0 || !ge ? null : [
        ge[0] / V,
        ge[1] / V
      ];
    }
    let an = [], Fn = [];
    function qn(N, V = []) {
      an = N, Fn = V, Je();
    }
    function z() {
      return i($);
    }
    let ve = false;
    function $e(N) {
      ve = N, Je();
    }
    function nt() {
      return D(m) !== null;
    }
    function gt(N) {
      var _a2;
      const V = N.overlays;
      V.sprites = sb(xi(), {
        worldPixelToDevice: (At, Yt) => N.worldPixelToDevice(At, Yt),
        devicePixelsPerTile: () => N.devicePixelsPerTile(),
        tileWidth: s
      });
      const ge = an.map((At) => ({
        march: 8,
        ...At
      })), Ae = zt.hoverTile, ut = zt.activeToolId;
      if (Ae && !i(S) && !i(ue)) {
        const At = Io(Ae[0], Ae[1], ut), Gt = (((_a2 = Ri[ut]) == null ? void 0 : _a2.cost) ?? 0) > le.totalFunds ? Nm : {};
        V.tileCursors = [
          ...ge,
          {
            tileX: At.x,
            tileY: At.y,
            tilesW: At.w,
            tilesH: At.h,
            tool: ut,
            pressed: F,
            ...F ? {
              throb: 1
            } : {},
            ...W ? {
              march: 8
            } : {},
            ...Gt
          }
        ];
      } else V.tileCursors = ge;
      const st = N.backingStoreScale(), qt = Fn.map((At) => ({
        ...At,
        x: At.x * st,
        y: At.y * st
      }));
      V.pointers = i($) && Ae && !ve ? [
        ...qt,
        {
          x: Y[0] * st,
          y: Y[1] * st,
          shape: i(S) ? "hand" : i(ue) ? "open-hand" : "arrow"
        }
      ] : qt;
    }
    yt(() => {
      xi(), pr(() => {
        D(m) && Je();
      });
    });
    function rt() {
      return m ? {
        panX: m.panX,
        panY: m.panY,
        zoom: m.zoom
      } : null;
    }
    function Ct(N) {
      m && (m.zoomTo(N.zoom), m.panTo(N.panX, N.panY), Je());
    }
    function Ft() {
      return m && Br(m, false), (m == null ? void 0 : m.viewport) ?? null;
    }
    function Vt() {
      if (!i(l) || !m) return;
      const N = i(l).getBoundingClientRect(), V = N.width, ge = N.height, Ae = window.devicePixelRatio || 1, ut = Math.round(V * Ae), st = Math.round(ge * Ae);
      if (i(l).width !== ut || i(l).height !== st || ut < 100 || st < 100) {
        const qt = Math.max(ut, 100), At = Math.max(st, 100);
        if (i(l).width = qt, i(l).height = At, console.log(`TileView.svelte: Resized canvas drawing buffer to ${i(l).width}x${i(l).height}`), k && k.viewport(0, 0, i(l).width, i(l).height), M === "canvas") {
          const Gt = i(l).getContext("2d");
          Gt && (m.context = Gt);
        }
        const Yt = V > 0 ? i(l).width / V : Ae;
        m.setScreenSize(V, ge, Yt, true), Je();
      } else {
        const qt = V > 0 ? i(l).width / V : Ae;
        m.setScreenSize(V, ge, qt, true), Je();
      }
    }
    function Nt(N) {
      Y = dt(N), K = N.ctrlKey, N.shiftKey !== i(ue) && I(ue, N.shiftKey, true), m != null && (Br(m, false), pe = Et(), zt.setHoverTile(pe));
    }
    function xn(N, V) {
      if (!(G == null ? void 0 : G.micropolis)) return;
      be || (re = [
        Math.floor(N),
        Math.floor(V)
      ]);
      const [ge, Ae] = X(Math.floor(N), Math.floor(V));
      if ((be == null ? void 0 : be[0]) === ge && be[1] === Ae) return;
      const ut = zt.activeToolId, st = be ? Pg(be, [
        ge,
        Ae
      ], dg(ut)) : [
        [
          ge,
          Ae
        ]
      ];
      if (be = [
        ge,
        Ae
      ], !st.length) return;
      const qt = G;
      (async () => {
        let At = false, Yt = null;
        for (const [Gt, Rn] of st) {
          const ln = await Zt.dispatch("tool.apply", {
            source: "pointer",
            simulator: qt,
            tileRenderer: m,
            args: {
              tool: ut,
              x: Gt,
              y: Rn
            }
          });
          ln.message ? Yt = ln.message : ln.handled !== false && (At = true);
        }
        zt.setLastToolFeedback(At ? null : Yt), At ? kg(ut) : Yt && oh(), le.poke.bumpMap();
      })();
    }
    function b(N) {
      return N === 1 || N === 2 && !e.onpie;
    }
    function Dt(N) {
      return i(ue) || b(N.button) || N.button === 0 && N.shiftKey;
    }
    function bn(N) {
      if (m) {
        if (ot(), Nt(N), N.button === 2 && e.onpie && !N.shiftKey) {
          N.preventDefault(), e.onpie(N.clientX, N.clientY);
          return;
        }
        if (Dt(N)) {
          N.preventDefault(), Br(m, false), I(S, true), I(C, N.button, true), Se = Y, m.panX, m.panY, E = m.viewport.screenToWorldTile(Y), lt();
          return;
        }
        N.button === 0 && (be = null, R = true, F = true, xn(pe[0], pe[1]), Je());
      }
    }
    function Yn(N) {
      m && (Nt(N), !i(S) && (R && N.buttons & 1 && (xn(pe[0], pe[1]), We()), D(m) && Je()));
    }
    function Kn(N) {
      i(S) && at(N), N.button === 0 && (R = false, F = false, be = null, Je());
    }
    function _n2(N) {
      if (!G || !G.micropolis || !m || !G) return;
      const V = N.key;
      if (V === "Shift" && (I(ue, true), Je()), V === "Control" && (K = true), V.length === 1 && !N.ctrlKey && !N.metaKey && !N.altKey) {
        const ge = ag[V.toLowerCase()];
        if (ge) {
          zt.setActiveTool(ge);
          return;
        }
      }
      switch (V) {
        case " ":
          N.preventDefault(), Zt.dispatchShortcut($u(N), tn(N));
          break;
        case "ArrowLeft":
          Ce || (Ce = true, Re("left"));
          break;
        case "ArrowRight":
          _e3 || (_e3 = true, Re("right"));
          break;
        case "ArrowUp":
          q || (q = true, Re("up"));
          break;
        case "ArrowDown":
          he || (he = true, Re("down"));
          break;
        case ",":
          xe || (xe = true, Zt.dispatch("view.zoom-in", ne()), wt(V));
          break;
        case ".":
          Me || (Me = true, Zt.dispatch("view.zoom-out", ne()), wt(V));
          break;
        case "+":
          N.preventDefault(), Zt.dispatch("tile-layer.next", tn(N));
          break;
        case "_":
          N.preventDefault(), Zt.dispatch("tile-layer.previous", tn(N));
          break;
        default:
          Zt.dispatchShortcut($u(N), tn(N));
          break;
      }
    }
    function tn(N, V = {}) {
      return {
        source: "keyboard",
        event: N,
        target: N.target,
        simulator: G,
        tileRenderer: m,
        tileLayersLength: r.length,
        args: V
      };
    }
    function Jn(N) {
      const V = N.key;
      switch (V === "Shift" && (I(ue, false), Je()), V === "Control" && (K = false), V) {
        case "ArrowLeft":
          Ce = false, Qe("left");
          break;
        case "ArrowRight":
          _e3 = false, Qe("right");
          break;
        case "ArrowDown":
          he = false, Qe("down");
          break;
        case "ArrowUp":
          q = false, Qe("up");
          break;
        case ",":
          xe = false, Ze(V);
          break;
        case ".":
          Me = false, Ze(V);
          break;
      }
    }
    function Nn(N) {
      if (!m || !G) return;
      N.preventDefault(), N.stopPropagation();
      const ge = 1 + (N.deltaY > 0 ? -de : de);
      m.zoomBy(ge), G.render();
    }
    function Or(N) {
      G && G.setTileSet(N);
    }
    function gr(N) {
      !m || !G || (m.tileLayer = N, G.render());
    }
    function pt() {
      i(l) && document.activeElement !== i(l) && i(l).focus();
    }
    function Xr(N) {
      if (N.rotationRate) {
        const { alpha: V, beta: ge, gamma: Ae } = N.rotationRate;
        console.log(`TileView: handleDeviceMotion: event: ${N} alpha: ${V} beta: ${ge} gamma: ${Ae}`);
      }
    }
    Ir(() => {
      if (console.log("TileView.svelte: onMount"), typeof window < "u" && (window.addEventListener("devicemotion", Xr, false), i(l))) {
        const N = i(l);
        N.addEventListener("mouseenter", () => {
          N.focus();
        });
      }
    }), oc(() => {
      if (console.log("TileView.svelte: onDestroy"), Ze(null), Te(), typeof window < "u") {
        if (window.removeEventListener("mousemove", se), window.removeEventListener("mouseup", at), window.removeEventListener("devicemotion", Xr), i(l)) {
          const N = i(l);
          N.removeEventListener("wheel", Nn), N.removeEventListener("mouseenter", () => {
            N.focus();
          });
        }
        window.removeEventListener("resize", Tn);
      }
      A = false, L = false, m = null, De && (De.disconnect(), console.log("TileView.svelte: ResizeObserver disconnected."));
    });
    function Tn() {
      requestAnimationFrame(Vt);
    }
    var Kr = {
      initialize: mt,
      render: Je,
      shake: fn,
      setRemoteCursors: qn,
      drawsPointer: z,
      liftPointer: $e,
      drawsOverlays: nt,
      getView: rt,
      setView: Ct,
      getMapViewport: Ft,
      trackMouse: Nt,
      onmousedown: bn,
      onmousemove: Yn,
      onmouseup: Kn,
      onkeydown: _n2,
      onkeyup: Jn,
      onwheel: Nn,
      setTileSet: Or,
      setTileLayer: gr,
      refocusCanvas: pt
    }, Qn = aw(), kr = kt(Qn);
    Bm(kr, () => i(y), (N) => {
      var V = iw();
      let ge;
      Gn(V, (Ae) => g == null ? void 0 : g(Ae)), hn(V, (Ae) => I(l, Ae), () => i(l)), fe((Ae) => ge = $t(V, "", ge, Ae), [
        () => ({
          cursor: i($) ? "none" : hg(zt.activeToolId, i(S), i(ue))
        })
      ]), oe("mousedown", V, bn), oe("mousemove", V, Yn), oe("mouseup", V, Kn), oe("keydown", V, _n2), oe("keyup", V, Jn), Mn("mouseleave", V, () => {
        i(S) || (R = false, F = false, be = null, zt.setHoverTile(null), Je());
      }), oe("contextmenu", V, (Ae) => Ae.preventDefault()), j(N, V);
    });
    var Xs = x(kr, 2);
    {
      var ms = (N) => {
        var V = ow(), ge = T(V, true);
        _(V), fe(() => ee(ge, i(f))), j(N, V);
      };
      Ie(Xs, (N) => {
        i(f) && N(ms);
      });
    }
    return j(n, Qn), Pt(Kr);
  }
  dn([
    "mousedown",
    "mousemove",
    "mouseup",
    "keydown",
    "keyup",
    "contextmenu"
  ]);
  const $l = "micropolis-tools-shown", Ul = "micropolis-tools-width", $r = 110, xh = 360;
  function cw() {
    var _a2;
    try {
      return ((_a2 = globalThis.localStorage) == null ? void 0 : _a2.getItem($l)) !== "0";
    } catch {
      return true;
    }
  }
  function uw() {
    var _a2;
    try {
      const n = Number((_a2 = globalThis.localStorage) == null ? void 0 : _a2.getItem(Ul));
      return Number.isFinite(n) && n > 0 ? Math.max($r, Math.min(xh, n)) : null;
    } catch {
      return null;
    }
  }
  const pn = Ht({
    shown: cw(),
    width: uw()
  });
  function Ts(n) {
    pn.width = n === null ? null : Math.round(Math.max($r, Math.min(xh, n)));
    try {
      pn.width === null ? localStorage.removeItem(Ul) : localStorage.setItem(Ul, String(pn.width));
    } catch {
    }
  }
  function go() {
    pn.shown = !pn.shown;
    try {
      pn.shown ? localStorage.removeItem($l) : localStorage.setItem($l, "0");
    } catch {
    }
  }
  let Th = null;
  function Ju(n) {
    Th = n;
  }
  function Qu(n, e) {
    Th == null ? void 0 : Th(n, e);
  }
  var dw = te('<span class="ghost svelte-1r4g0cb" aria-hidden="true"> </span>'), hw = te('<span class="afterimage svelte-1r4g0cb" data-part="afterimage"><!> <span class="now svelte-1r4g0cb"> </span></span>');
  function Wl(n, e) {
    Mt(e, true);
    let t = Rt(e, "ghosts", 19, () => []), r = Rt(e, "linger", 3, 240), s = Z(Ht([])), o = Z(0), l = null, u = 0;
    yt(() => {
      const k = e.value, M = t();
      if (l !== null && l !== k) {
        const m = performance.now(), A = [
          l,
          ...M
        ].filter((S) => S !== k), L = pr(() => i(s).filter((S) => m - S.at < r()));
        I(s, [
          ...L,
          ...A.map((S) => ({
            text: S,
            at: m,
            id: u++
          }))
        ], true);
      }
      l = k;
    }), yt(() => {
      if (!i(s).length) return;
      let k = requestAnimationFrame(function M(m) {
        I(o, m, true), i(s).some((A) => m - A.at < r()) ? k = requestAnimationFrame(M) : I(s, [], true);
      });
      return () => cancelAnimationFrame(k);
    });
    const d = (k) => Math.max(0, 1 - (i(o) - k.at) / r());
    var f = hw(), v = T(f);
    tt(v, 17, () => i(s), (k) => k.id, (k, M) => {
      var m = dw();
      let A;
      var L = T(m, true);
      _(m), fe((S) => {
        A = $t(m, "", A, S), ee(L, i(M).text);
      }, [
        () => ({
          "--fade": d(i(M))
        })
      ]), j(k, m);
    });
    var g = x(v, 2), y = T(g, true);
    _(g), _(f), fe(() => ee(y, e.value)), j(n, f), Pt();
  }
  var fw = te('<span class="date svelte-12d2vi7" data-part="date"><!> <!></span>');
  function pw(n, e) {
    Mt(e, true);
    let t = Rt(e, "monthNames", 3, Wv), r = Rt(e, "linger", 3, 240), s = null;
    const o = ye(() => {
      const v = {
        month: e.month,
        year: e.year
      }, g = s ? zv(s, v) : {
        months: [],
        years: []
      };
      return s = v, g;
    }), l = (v) => t()[(v % 12 + 12) % 12] ?? "";
    var u = fw(), d = T(u);
    {
      let v = ye(() => l(e.month)), g = ye(() => i(o).months.map(l));
      Wl(d, {
        get value() {
          return i(v);
        },
        get ghosts() {
          return i(g);
        },
        get linger() {
          return r();
        }
      });
    }
    var f = x(d, 2);
    {
      let v = ye(() => String(e.year)), g = ye(() => i(o).years.map(String));
      Wl(f, {
        get value() {
          return i(v);
        },
        get ghosts() {
          return i(g);
        },
        get linger() {
          return r();
        }
      });
    }
    _(u), j(n, u), Pt();
  }
  var mw = te('<div class="gauge svelte-14mg002" role="meter"><div class="track svelte-14mg002"><div class="bar svelte-14mg002"></div> <div class="zero svelte-14mg002"></div></div> <span class="key svelte-14mg002"> </span></div>'), vw = te('<div data-panel-body="demand"></div>');
  function Eh(n, e) {
    Mt(e, true);
    let t = Rt(e, "compact", 3, false);
    const r = ye(() => {
      var _a2, _b2;
      le.demandR, le.demandC, le.demandI, le.cityTime;
      const u = ((_b2 = (_a2 = le.attachedSimulator) == null ? void 0 : _a2.micropolis) == null ? void 0 : _b2.getDemands()) ?? {
        res: 0,
        com: 0,
        ind: 0
      };
      return [
        {
          key: "R",
          name: "Residential",
          value: u.res,
          colour: "#00e600"
        },
        {
          key: "C",
          name: "Commercial",
          value: u.com,
          colour: "#3c5cff"
        },
        {
          key: "I",
          name: "Industrial",
          value: u.ind,
          colour: "#ffff00"
        }
      ];
    });
    var s = vw();
    let o;
    tt(s, 21, () => i(r), (l) => l.key, (l, u) => {
      var d = mw();
      ce(d, "aria-valuemin", -100), ce(d, "aria-valuemax", 100);
      var f = T(d), v = T(f);
      let g;
      un(2), _(f);
      var y = x(f, 2), k = T(y, true);
      _(y), _(d), fe((M, m) => {
        ce(d, "aria-label", `${i(u).name ?? ""} demand`), ce(d, "aria-valuenow", M), g = $t(v, "", g, m), ee(k, i(u).key);
      }, [
        () => Math.round(i(u).value * 100),
        () => ({
          background: i(u).colour,
          height: `${Math.abs(i(u).value) * 50}%`,
          bottom: i(u).value >= 0 ? "50%" : `${50 - Math.abs(i(u).value) * 50}%`
        })
      ]), j(l, d);
    }), _(s), fe(() => o = et(s, 1, "demand svelte-14mg002", null, o, {
      compact: t()
    })), j(n, s), Pt();
  }
  const $o = Ht({
    open: false
  });
  function Ah() {
    $o.open = !$o.open;
  }
  const Ln = Ht({
    text: "",
    x: 0,
    y: 0,
    below: 0
  });
  function ti() {
    Ln.text = "";
  }
  function nr(n, e) {
    let t = e;
    const r = () => {
      const s = n.getBoundingClientRect();
      Ln.text = t, Ln.x = s.left + s.width / 2, Ln.y = s.bottom + 6, Ln.below = s.top;
    };
    return n.addEventListener("pointerenter", r), n.addEventListener("pointerleave", ti), n.addEventListener("pointerdown", ti), {
      update(s) {
        t = s, Ln.text && r();
      },
      destroy() {
        n.removeEventListener("pointerenter", r), n.removeEventListener("pointerleave", ti), n.removeEventListener("pointerdown", ti), ti();
      }
    };
  }
  const zl = [
    "map",
    "city",
    "speed",
    "demand",
    "budget",
    "evaluation",
    "graph",
    "notice",
    "messages",
    "options",
    "disasters",
    "sound",
    "jukebox",
    "egg",
    "about"
  ], gw = (n) => typeof n == "string" && zl.includes(n), Mh = "micropolis-stack", Es = 220, yw = 640;
  function Hl() {
    return {
      format: "micropolis-stack",
      version: 1,
      name: "Play",
      layout: "tiled",
      shown: true,
      width: 300,
      entries: [
        {
          panel: "map",
          open: true
        },
        {
          panel: "city",
          open: false
        },
        {
          panel: "speed",
          open: false
        },
        {
          panel: "demand",
          open: false
        },
        {
          panel: "graph",
          open: true
        },
        {
          panel: "evaluation",
          open: false
        },
        {
          panel: "budget",
          open: false
        },
        {
          panel: "notice",
          open: true
        },
        {
          panel: "messages",
          open: true
        },
        {
          panel: "options",
          open: false
        },
        {
          panel: "disasters",
          open: false
        },
        {
          panel: "sound",
          open: false
        },
        {
          panel: "jukebox",
          open: false
        },
        {
          panel: "egg",
          open: false
        },
        {
          panel: "about",
          open: false
        }
      ]
    };
  }
  function Ph(n) {
    const e = Hl();
    if (!n || typeof n != "object") return e;
    const t = n;
    if (t.format !== "micropolis-stack") return e;
    const r = /* @__PURE__ */ new Set(), s = [];
    for (const o of Array.isArray(t.entries) ? t.entries : []) {
      if (!o || !gw(o.panel) || r.has(o.panel)) continue;
      r.add(o.panel);
      const l = typeof o.height == "number" ? Ih(o.height) : void 0;
      s.push(l === void 0 ? {
        panel: o.panel,
        open: !!o.open
      } : {
        panel: o.panel,
        open: !!o.open,
        height: l
      });
    }
    return zl.forEach((o, l) => {
      if (r.has(o)) return;
      const u = zl.slice(0, l).reverse().find((f) => r.has(f)), d = u ? s.findIndex((f) => f.panel === u) + 1 : s.length;
      s.splice(d, 0, {
        panel: o,
        open: false
      }), r.add(o);
    }), {
      ...e,
      name: typeof t.name == "string" ? t.name : e.name,
      shown: typeof t.shown == "boolean" ? t.shown : e.shown,
      width: typeof t.width == "number" ? Ch(t.width) : e.width,
      entries: s
    };
  }
  const Ch = (n) => Math.round(Math.max(Es, Math.min(yw, n))), Rh = 40, Lh = 2e3, Ih = (n) => Math.round(Math.max(Rh, Math.min(Lh, n)));
  function bw() {
    var _a2;
    try {
      const n = (_a2 = globalThis.localStorage) == null ? void 0 : _a2.getItem(Mh);
      return n ? Ph(JSON.parse(n)) : Hl();
    } catch {
      return Hl();
    }
  }
  const bt = Ht(bw()), Uo = Ht({
    panel: null,
    at: 0
  });
  function ps() {
    var _a2;
    try {
      (_a2 = globalThis.localStorage) == null ? void 0 : _a2.setItem(Mh, JSON.stringify(bt));
    } catch {
    }
  }
  function Ac(n) {
    return bt.entries.find((e) => e.panel === n);
  }
  function Mi(n, e) {
    const t = Ac(n);
    t && (t.open = e, ps());
  }
  function Va(n) {
    const e = Ac(n);
    e && Mi(n, !e.open);
  }
  function jl(n, e) {
    const t = bt.entries.findIndex((r) => r.panel === n);
    if (t < 0) return -1;
    for (let r = t + e; r >= 0 && r < bt.entries.length; r += e) if (bt.entries[r].open) return r;
    return -1;
  }
  function Zu(n, e) {
    const t = bt.entries.findIndex((o) => o.panel === n), r = jl(n, e);
    if (t < 0 || r < 0) return;
    const [s] = bt.entries.splice(t, 1);
    bt.entries.splice(r, 0, s), ps();
  }
  function rs(n, e) {
    const t = Ac(n);
    t && (e === null ? delete t.height : t.height = Ih(e), ps());
  }
  function ed(n, e) {
    const t = bt.entries.findIndex((s) => s.panel === n);
    if (t < 0) return;
    const [r] = bt.entries.splice(t, 1);
    e === "top" ? bt.entries.unshift(r) : bt.entries.push(r), ps();
  }
  function yo(n) {
    bt.shown = n, ps();
  }
  function no(n) {
    bt.width = Ch(n), ps();
  }
  function $s(n) {
    bt.shown = true, Mi(n, true), Uo.panel = n, Uo.at = Date.now();
  }
  let Vl = null;
  function td(n) {
    Vl = n;
  }
  let ts = null;
  const nd = () => JSON.stringify({
    shown: bt.shown,
    entries: bt.entries
  });
  function ww(n, e) {
    if (ts && ts.key === n && ts.after === nd()) {
      const o = ts;
      if (ts = null, !o.shown) yo(false);
      else if (o.opened.length) for (const l of o.opened) Mi(l, false);
      else Vl == null ? void 0 : Vl.set(o.scroll);
      return;
    }
    const t = bt.shown, r = (Vl == null ? void 0 : Vl.get()) ?? 0, s = e.filter((o) => {
      var _a2;
      return !((_a2 = bt.entries.find((l) => l.panel === o)) == null ? void 0 : _a2.open);
    });
    for (const o of e) $s(o);
    ts = {
      key: n,
      shown: t,
      opened: s,
      scroll: r,
      after: nd()
    };
  }
  function _w() {
    ts = null;
  }
  const kw = () => JSON.stringify(bt, null, 2);
  function Sw(n) {
    const e = Ph(JSON.parse(n));
    Object.assign(bt, e), ps();
  }
  const Oh = [
    "road",
    "police",
    "fire"
  ], xw = {
    road: 0,
    police: 1,
    fire: 2
  }, Tw = {
    road: "Transportation",
    police: "Police",
    fire: "Fire"
  };
  let ds = null, Rr = Z(false), Ii = Z(0);
  function Oi() {
    var _a2;
    return ((_a2 = le.attachedSimulator) == null ? void 0 : _a2.micropolis) ?? null;
  }
  function Ew() {
    le.budgetRevision, le.totalFunds, le.cityTax;
    const n = Oi(), e = (d) => {
      if (!n) return {
        percent: 1,
        requested: 0,
        granted: 0
      };
      const f = n[`${d}Percent`], v = Number(n[`${d}Fund`]);
      return {
        percent: f,
        requested: v,
        granted: Math.floor(v * f)
      };
    }, t = e("road"), r = e("police"), s = e("fire"), o = n ? Number(n.taxFund) : 0, l = n ? Number(n.totalFunds) : 0, u = o - t.granted - r.granted - s.granted;
    return {
      tax: (n == null ? void 0 : n.cityTax) ?? 0,
      road: t,
      police: r,
      fire: s,
      collected: o,
      cashFlow: u,
      previous: l - (i(Rr) ? u : 0),
      current: l,
      auto: (n == null ? void 0 : n.autoBudget) ?? true,
      waiting: i(Rr)
    };
  }
  function Mc(n) {
    Oi() && (le.poke.setCityTax(Math.max(0, Math.min(20, Math.round(n)))), Kt(Ii));
  }
  function Fh(n, e) {
    const t = Oi();
    t && (t.setFundingPercent(xw[n], Math.max(0, Math.min(1, e))), Kt(Ii));
  }
  function Aw(n) {
    Oi() && (le.poke.setAutoBudget(n), Kt(Ii));
  }
  function Mw() {
    const n = le.attachedSimulator;
    n && ds && !ds.wasPaused && n.setPaused(false), le.syncFromEngine();
  }
  function Nh() {
    i(Rr) && (I(Rr, false), le.clearBudgetModalRequest(), Mw(), ds = null, Kt(Ii));
  }
  function Pw() {
    if (!(!i(Rr) || !ds)) {
      Mc(ds.tax);
      for (const n of Oh) Fh(n, ds.percents[n]);
      Nh();
    }
  }
  function Cw() {
    const n = Oi(), e = le.attachedSimulator;
    !n || !e || (i(Rr) || (ds = {
      tax: n.cityTax,
      percents: {
        road: n.roadPercent,
        police: n.policePercent,
        fire: n.firePercent
      },
      wasPaused: e.paused
    }), I(Rr, true), queueMicrotask(() => {
      i(Rr) && (e.setPaused(true), le.syncFromEngine());
    }), Kt(Ii));
  }
  function Rw() {
    return le.registerBudgetWait(Cw), () => le.registerBudgetWait(null);
  }
  function Lw() {
    return i(Rr);
  }
  var Iw = te('<div class="scrub svelte-15fxgtu" role="group"><div class="scrub-head svelte-15fxgtu"><span> </span><span class="scrub-value svelte-15fxgtu"> </span></div> <input type="range" step="1" class="svelte-15fxgtu"/> <div class="scrub-ends svelte-15fxgtu"><span> </span><span> </span></div></div>'), Ow = te('<div class="hud-feedback svelte-15fxgtu"> </div>'), Fw = te('<div data-shake="" aria-live="polite"><div class="hud-row hud-row-primary svelte-15fxgtu"><button type="button" class="hot hud-funds svelte-15fxgtu"><!></button> <span class="hud-date svelte-15fxgtu"><button type="button" class="hot svelte-15fxgtu"><!></button> \xB7 <button type="button" class="hot svelte-15fxgtu"> </button></span></div> <div class="hud-row hud-meta svelte-15fxgtu"><button type="button" class="hot hud-rci svelte-15fxgtu"><!></button> <button type="button" class="hot hud-tax svelte-15fxgtu"> </button> <button type="button"> </button> <button type="button" class="hot hud-help svelte-15fxgtu" aria-label="Keys and help">?</button></div> <!> <!></div>');
  function Nw(n, e) {
    Mt(e, true);
    const t = ye(() => le.totalFunds), r = ye(() => `${le.cityMonth}/${le.cityYear} \xB7 ${le.cityName || "Micropolis"}`), s = ye(() => le.simPaused ? "Paused" : Hs(le.speedId).label), o = ye(() => `Tax: ${le.cityTax}%`);
    let l = Z(null), u = Z(null), d = Z(false);
    const f = (ie, U) => {
      const ae = U == null ? void 0 : U.getBoundingClientRect();
      return !!ae && ie.clientX >= ae.left && ie.clientX <= ae.right && ie.clientY >= ae.top && ie.clientY <= ae.bottom;
    };
    yt(() => {
      const ie = (U) => {
        I(d, f(U, i(l)) || i(y) !== null, true);
      };
      return addEventListener("pointermove", ie, {
        passive: true
      }), () => removeEventListener("pointermove", ie);
    });
    const v = (...ie) => ww(`hud-${ie.join("+")}`, ie), g = 240;
    let y = Z(null);
    const k = (ie) => ie === "tax" ? {
      min: 0,
      max: 20
    } : {
      min: 0,
      max: fr.length - 1
    }, M = (ie) => ie === "tax" ? le.cityTax : Math.max(0, fr.findIndex((U) => U.id === le.speedId));
    function m(ie, U) {
      if (ie === "tax") U !== le.cityTax && Mc(U);
      else {
        const ae = fr[U];
        ae && ae.id !== le.speedId && Zt.dispatch(`sim.speed.${ae.id}`, {
          source: "panel"
        });
      }
    }
    const A = ye(() => i(y) ? M(i(y).kind) : 0), L = ye(() => {
      var _a2;
      return i(y) ? i(y).kind === "tax" ? `${i(A)}%` : ((_a2 = fr[i(A)]) == null ? void 0 : _a2.label) ?? "" : "";
    });
    function S(ie, U) {
      if (ie.button !== 0) return;
      ie.preventDefault();
      const ae = ie.currentTarget;
      ae.setPointerCapture(ie.pointerId);
      const { min: G, max: De } = k(U), Be = M(U), dt = ae.getBoundingClientRect(), se = Math.max(4, Math.min(innerWidth - g - 4, ie.clientX - (Be - G) / (De - G) * g));
      I(y, {
        kind: U,
        left: se,
        top: dt.bottom + 6,
        startX: ie.clientX,
        start: Be,
        dragging: true,
        moved: false
      }, true);
    }
    function C(ie) {
      var _a2;
      if (!((_a2 = i(y)) == null ? void 0 : _a2.dragging)) return;
      const { min: U, max: ae } = k(i(y).kind);
      Math.abs(ie.clientX - i(y).startX) > 3 && (i(y).moved = true);
      const G = Math.max(U, Math.min(ae, Math.round(i(y).start + (ie.clientX - i(y).startX) / g * (ae - U))));
      m(i(y).kind, G);
    }
    function E() {
      if (!i(y)) return;
      const { kind: ie, moved: U } = i(y);
      I(y, null), U || v(ie === "tax" ? "budget" : "speed");
    }
    function R(ie) {
      var _a2;
      !i(y) || i(y).dragging || ((_a2 = ie.target) == null ? void 0 : _a2.closest(".scrub, .hud-tax, .hud-speed")) || I(y, null);
    }
    function F(ie) {
      if (!i(y)) return;
      if (ie.key === "Escape") {
        I(y, null);
        return;
      }
      const U = ie.key === "ArrowRight" || ie.key === "ArrowUp" ? 1 : ie.key === "ArrowLeft" || ie.key === "ArrowDown" ? -1 : 0;
      if (!U) return;
      ie.preventDefault(), ie.stopPropagation();
      const { min: ae, max: G } = k(i(y).kind);
      m(i(y).kind, Math.max(ae, Math.min(G, M(i(y).kind) + U)));
    }
    var $ = Fw();
    Mn("pointerdown", Yr, R), Mn("keydown", Yr, F, true);
    let D;
    var W = T($), me = T(W), be = T(me);
    {
      let ie = ye(() => `$${i(t).toLocaleString()}`);
      Wl(be, {
        get value() {
          return i(ie);
        }
      });
    }
    _(me), Gn(me, (ie, U) => nr == null ? void 0 : nr(ie, U), () => "Money: click to see the Budget; click again to put it away");
    var K = x(me, 2), re = T(K), X = T(re);
    pw(X, {
      get month() {
        return le.cityMonth;
      },
      get year() {
        return le.cityYear;
      }
    }), _(re), Gn(re, (ie, U) => nr == null ? void 0 : nr(ie, U), () => "The date: click to see the Graphs; click again to put them away");
    var Q = x(re, 2), ue = T(Q, true);
    _(Q), Gn(Q, (ie, U) => nr == null ? void 0 : nr(ie, U), () => "The city: click to see how it is doing, its Evaluation; click again to put it away"), _(K), _(W);
    var Y = x(W, 2), pe = T(Y), Se = T(pe);
    Eh(Se, {
      compact: true
    }), _(pe), Gn(pe, (ie, U) => nr == null ? void 0 : nr(ie, U), () => "Demand for residential, commercial and industrial zones: click to see the Demand panel");
    var Ce = x(pe, 2), _e3 = T(Ce, true);
    _(Ce), Gn(Ce, (ie, U) => nr == null ? void 0 : nr(ie, U), () => "Tax: press and drag right for higher, left for lower. Click to see the Budget; click again to put it away");
    var q = x(Ce, 2);
    let he;
    var xe = T(q, true);
    _(q), Gn(q, (ie, U) => nr == null ? void 0 : nr(ie, U), () => "Speed: press and drag right for faster, left for slower. Click to see the Speed panel; click again to put it away");
    var Me = x(q, 2);
    hn(Me, (ie) => I(u, ie), () => i(u)), Gn(Me, (ie, U) => nr == null ? void 0 : nr(ie, U), () => "Keys and help (or press ?)"), _(Y);
    var de = x(Y, 2);
    {
      var Ue = (ie) => {
        const U = ye(() => k(i(y).kind));
        var ae = Iw();
        let G;
        var De = T(ae), Be = T(De), dt = T(Be, true);
        _(Be);
        var se = x(Be), we = T(se, true);
        _(se), _(De);
        var J = x(De, 2);
        Lt(J);
        var Ge = x(J, 2), We = T(Ge), ze = T(We, true);
        _(We);
        var at = x(We), lt = T(at, true);
        _(at), _(Ge), _(ae), fe(() => {
          ce(ae, "aria-label", i(y).kind === "tax" ? "Tax rate" : "Speed"), G = $t(ae, "", G, {
            left: `${i(y).left ?? ""}px`,
            top: `${i(y).top ?? ""}px`,
            width: "240px"
          }), ee(dt, i(y).kind === "tax" ? "Tax" : "Speed"), ee(we, i(L)), ce(J, "min", i(U).min), ce(J, "max", i(U).max), In(J, i(A)), ce(J, "aria-label", i(y).kind === "tax" ? "Tax rate" : "Speed"), ee(ze, i(y).kind === "tax" ? "lower" : "slower"), ee(lt, i(y).kind === "tax" ? "higher" : "faster");
        }), oe("input", J, (ne) => i(y) && m(i(y).kind, Number(ne.currentTarget.value))), j(ie, ae);
      };
      Ie(de, (ie) => {
        i(y) && ie(Ue);
      });
    }
    var Ye = x(de, 2);
    {
      var qe = (ie) => {
        var U = Ow(), ae = T(U, true);
        _(U), fe(() => ee(ae, zt.lastToolFeedback)), j(ie, U);
      };
      Ie(Ye, (ie) => {
        zt.lastToolFeedback && ie(qe);
      });
    }
    _($), hn($, (ie) => I(l, ie), () => i(l)), fe(() => {
      D = et($, 1, "game-hud svelte-15fxgtu", null, D, {
        "beside-toggle": !pn.shown,
        "see-through": i(d)
      }), ce(K, "title", i(r)), ee(ue, le.cityName || "Micropolis"), ee(_e3, i(o)), he = et(q, 1, "hot hud-speed svelte-15fxgtu", null, he, {
        paused: le.simPaused
      }), ee(xe, i(s));
    }), oe("click", me, () => v("budget")), oe("click", re, () => v("graph")), oe("click", Q, () => v("evaluation")), oe("click", pe, () => v("demand")), oe("pointerdown", Ce, (ie) => S(ie, "tax")), oe("pointermove", Ce, C), oe("pointerup", Ce, E), Mn("pointercancel", Ce, E), oe("pointerdown", q, (ie) => S(ie, "speed")), oe("pointermove", q, C), oe("pointerup", q, E), Mn("pointercancel", q, E), oe("click", Me, function(...ie) {
      Ah == null ? void 0 : Ah.apply(this, ie);
    }), j(n, $), Pt();
  }
  dn([
    "click",
    "pointerdown",
    "pointermove",
    "pointerup",
    "input"
  ]);
  const Dw = [
    {
      title: "Tools",
      rows: wc.flatMap((n) => n.tools.filter((e) => e.shortcut).map((e) => ({
        keys: e.shortcut,
        action: th(e)
      })))
    },
    {
      title: "View",
      rows: [
        {
          keys: "Right button",
          action: "Tool pie: Zone and Build open from it"
        },
        {
          keys: "Panel title",
          action: "Press for the panel pie: up, down, top, bottom, fit, close"
        },
        {
          keys: "Middle drag",
          action: "Pan map"
        },
        {
          keys: "Shift+drag",
          action: "Pan map"
        },
        {
          keys: "Ctrl+drag",
          action: "Keep a stroke or pan straight"
        },
        {
          keys: "Wheel",
          action: "Zoom in / out"
        },
        {
          keys: "\u2190 \u2192 \u2191 \u2193",
          action: "Pan map"
        },
        {
          keys: ", .",
          action: "Zoom in / out"
        }
      ]
    },
    {
      title: "Simulation",
      rows: [
        {
          keys: "Space or 0",
          action: "Pause / resume"
        },
        {
          keys: "1\u20139",
          action: "Speed, from Super Slow (1) through Normal (3) to Flat Out (9)"
        },
        {
          keys: "[ ]",
          action: "Lower / raise tax rate"
        }
      ]
    },
    {
      title: "Appearance",
      rows: []
    },
    {
      title: "Other",
      rows: [
        {
          keys: "?",
          action: "Show / hide this help"
        },
        {
          keys: "Esc",
          action: "Close this help"
        }
      ]
    }
  ];
  var Bw = te('<div class="help-row svelte-11f9ikf"><dt class="svelte-11f9ikf"><kbd class="svelte-11f9ikf"> </kbd></dt> <dd class="svelte-11f9ikf"> </dd></div>'), $w = te('<section class="help-section svelte-11f9ikf"><h3 class="svelte-11f9ikf"> </h3> <dl class="help-list svelte-11f9ikf"></dl></section>'), Uw = te('<div class="help-backdrop svelte-11f9ikf" role="presentation"></div> <div class="help-modal svelte-11f9ikf" role="dialog" aria-labelledby="help-title" aria-modal="true"><header class="help-header svelte-11f9ikf"><h2 id="help-title" class="svelte-11f9ikf">Keyboard shortcuts</h2> <button type="button" class="help-close svelte-11f9ikf" aria-label="Close help">\xD7</button></header> <div class="help-body svelte-11f9ikf"></div> <section class="help-section help-more svelte-11f9ikf"><h3 class="svelte-11f9ikf">Read more</h3> <ul class="svelte-11f9ikf"><li><a target="_blank" rel="noopener" class="svelte-11f9ikf">Playing Micropolis</a>: this screen, its panels and keys</li> <li><a target="_blank" rel="noopener" class="svelte-11f9ikf">Tutorial</a>: build a city step by step</li> <li><a target="_blank" rel="noopener" class="svelte-11f9ikf">Reference</a>: every tool, window and menu</li> <li><a target="_blank" rel="noopener" class="svelte-11f9ikf">Inside the simulator</a>: how the city works</li> <li><a target="_blank" rel="noopener" class="svelte-11f9ikf">The whole manual</a></li> <li><a target="_blank" rel="noopener" class="svelte-11f9ikf">About Micropolis</a></li></ul></section> <p class="help-footer svelte-11f9ikf">Micropolis in WebAssembly \u2014 classic SimCity lineage, ported by Don Hopkins. <a href="https://github.com/SimHacker/MicropolisCore" target="_blank" rel="noopener noreferrer" class="svelte-11f9ikf">GitHub</a></p></div>', 1);
  function Ww(n, e) {
    Mt(e, true);
    const t = ye(() => $o.open);
    function r() {
      $o.open = false;
    }
    const s = Ah;
    function o(f) {
      return f.key === "?" || f.key === "/" && f.shiftKey;
    }
    Ir(() => {
      const f = (v) => {
        if (!(!i(t) && !ul())) {
          if (o(v)) {
            v.preventDefault(), v.stopImmediatePropagation(), s();
            return;
          }
          if (i(t)) {
            if (v.key === "Escape") {
              v.preventDefault(), v.stopImmediatePropagation(), r();
              return;
            }
            v.stopImmediatePropagation();
          }
        }
      };
      return window.addEventListener("keydown", f, true), () => window.removeEventListener("keydown", f, true);
    });
    var l = Vn(), u = kt(l);
    {
      var d = (f) => {
        var v = Uw(), g = kt(v), y = x(g, 2), k = T(y), M = x(T(k), 2);
        _(k);
        var m = x(k, 2);
        tt(m, 21, () => Dw, (X) => X.title, (X, Q) => {
          var ue = $w(), Y = T(ue), pe = T(Y, true);
          _(Y);
          var Se = x(Y, 2);
          tt(Se, 21, () => i(Q).rows, (Ce) => Ce.keys + Ce.action, (Ce, _e3) => {
            var q = Bw(), he = T(q), xe = T(he), Me = T(xe, true);
            _(xe), _(he);
            var de = x(he, 2), Ue = T(de, true);
            _(de), _(q), fe(() => {
              ee(Me, i(_e3).keys), ee(Ue, i(_e3).action);
            }), j(Ce, q);
          }), _(Se), _(ue), fe(() => ee(pe, i(Q).title)), j(X, ue);
        }), _(m);
        var A = x(m, 2), L = x(T(A), 2), S = T(L), C = T(S);
        un(), _(S);
        var E = x(S, 2), R = T(E);
        un(), _(E);
        var F = x(E, 2), $ = T(F);
        un(), _(F);
        var D = x(F, 2), W = T(D);
        un(), _(D);
        var me = x(D, 2), be = T(me);
        _(me);
        var K = x(me, 2), re = T(K);
        _(K), _(L), _(A), un(2), _(y), fe((X, Q, ue, Y, pe, Se) => {
          ce(C, "href", X), ce(R, "href", Q), ce($, "href", ue), ce(W, "href", Y), ce(be, "href", pe), ce(re, "href", Se);
        }, [
          () => Xn("/guide.html"),
          () => Xn("/manual/tutorial.html"),
          () => Xn("/manual/reference.html"),
          () => Xn("/manual/inside.html"),
          () => Xn("/manual/index.html"),
          () => Xn("/about.html")
        ]), oe("click", g, r), oe("click", M, r), j(f, v);
      };
      Ie(u, (f) => {
        i(t) && f(d);
      });
    }
    j(n, l), Pt();
  }
  dn([
    "click"
  ]);
  const An = "center", jn = (n) => (n % 360 + 360) % 360, Pc = (n, e) => jn(Math.atan2(n, -e) * 180 / Math.PI), Cc = (n) => {
    const e = n * Math.PI / 180;
    return {
      x: Math.sin(e),
      y: -Math.cos(e)
    };
  }, os = (n, e) => {
    const t = Math.abs(jn(n) - jn(e));
    return t > 180 ? 360 - t : t;
  }, ql = 1e-9, Dh = (n, e) => n.subtend >= 360 || os(e, n.direction) <= n.subtend / 2 + ql, Bh = (n, e) => e.inner ?? n.center.radius, zw = (n, e, t) => t >= Bh(n, e) && (e.outer == null || t < e.outer);
  function Hw(n, e, t) {
    const r = Math.hypot(e, t);
    if (r < n.center.radius) return n.center.target ? An : null;
    const s = Pc(e, t);
    let o = null;
    for (const l of n.slices) l.enabled === false || !zw(n, l, r) || !Dh(l, s) || (!o || os(s, l.direction) < os(s, o.direction) - ql || Math.abs(os(s, l.direction) - os(s, o.direction)) <= ql && (l.ring ?? 0) < (o.ring ?? 0)) && (o = l);
    return (o == null ? void 0 : o.id) ?? null;
  }
  function rd(n, e, t) {
    for (let r = n.length - 1; r >= 0; r--) {
      const s = n[r];
      if (e >= s.x && e < s.x + s.w && t >= s.y && t < s.y + s.h) return s.id;
    }
    return null;
  }
  function Yl(n, e, t) {
    const r = n.slices.filter((l) => l.enabled !== false);
    if (!r.length) return null;
    const s = Math.min(...r.map((l) => l.ring ?? 0));
    let o = null;
    for (const l of r) (l.ring ?? 0) !== s || !Dh(l, e) || (!o || os(e, l.direction) < os(e, o.direction)) && (o = l);
    return (o == null ? void 0 : o.id) ?? null;
  }
  function sd(n, e, t) {
    const r = Bh(n, e), s = e.outer ?? t, o = (g) => +g.toFixed(3);
    if (e.subtend >= 360) {
      const g = (y) => `M ${o(y)} 0 A ${o(y)} ${o(y)} 0 1 1 ${o(-y)} 0 A ${o(y)} ${o(y)} 0 1 1 ${o(y)} 0 Z`;
      return r > 0 ? `${g(s)} ${g(r)}` : g(s);
    }
    const l = e.direction - e.subtend / 2, u = e.direction + e.subtend / 2, d = (g, y) => {
      const k = Cc(g);
      return `${o(k.x * y)} ${o(k.y * y)}`;
    }, f = e.subtend > 180 ? 1 : 0, v = r > 0 ? `L ${d(u, r)} A ${o(r)} ${o(r)} 0 ${f} 0 ${d(l, r)}` : "L 0 0";
    return `M ${d(l, s)} A ${o(s)} ${o(s)} 0 ${f} 1 ${d(u, s)} ${v} Z`;
  }
  function $h(n) {
    const { count: e, first: t = 0, clockwise: r = true, gap: s = 0, inner: o, outer: l, ring: u } = n;
    if (!(e >= 1)) return [];
    const d = 360 / e, f = n.prefix ?? (u ? `r${u}s` : "s");
    return Array.from({
      length: e
    }, (v, g) => {
      var _a2;
      const y = {
        id: ((_a2 = n.ids) == null ? void 0 : _a2[g]) ?? `${f}${g}`,
        direction: jn(t + (r ? 1 : -1) * g * d),
        subtend: Math.max(0, d - s)
      };
      return o !== void 0 && (y.inner = o), l !== void 0 && (y.outer = l), u !== void 0 && (y.ring = u), y;
    });
  }
  function jw(n, e = {}) {
    const t = [
      ...n
    ].map((o) => ({
      ...o,
      direction: jn(o.direction)
    })).sort((o, l) => o.direction - l.direction), r = t.length, s = e.gap ?? 0;
    return t.map((o, l) => {
      const u = t[(l + r - 1) % r].direction, d = t[(l + 1) % r].direction, f = r === 1 ? 180 : jn(o.direction - u) / 2, v = r === 1 ? 180 : jn(d - o.direction) / 2, g = {
        id: o.id,
        direction: jn(o.direction + (v - f) / 2),
        subtend: Math.max(0, f + v - s)
      };
      return e.inner !== void 0 && (g.inner = e.inner), e.outer !== void 0 && (g.outer = e.outer), e.ring !== void 0 && (g.ring = e.ring), g;
    });
  }
  const qa = 10;
  function Vw(n, e, t = false, r = {}) {
    const s = jn(n), o = Cc(s), l = s <= qa || s >= 360 - qa, u = Math.abs(s - 180) <= qa;
    if (t) {
      const M = s < 180;
      return {
        x: o.x * e,
        y: o.y * e,
        anchor: M ? "start" : "end",
        baseline: "middle",
        rotate: M ? s - 90 : s + 90,
        justify: "first",
        flow: "down"
      };
    }
    const d = {
      x: o.x * e,
      y: o.y * e,
      rotate: 0
    };
    if (l) return {
      ...d,
      anchor: "middle",
      baseline: "auto",
      justify: "bottom",
      flow: "up"
    };
    if (u) return {
      ...d,
      anchor: "middle",
      baseline: "hanging",
      justify: "top",
      flow: "down"
    };
    const f = s < 180, v = Math.abs(s - 90) <= 22.5 || Math.abs(s - 270) <= 22.5, g = s < 90 || s > 270, y = r.justify === "away" ? v ? "middle" : g ? "bottom" : "top" : "first", k = r.flow === "away" ? f ? "right" : "left" : y === "bottom" ? "up" : "down";
    return {
      ...d,
      anchor: f ? "start" : "end",
      baseline: "middle",
      justify: y,
      flow: k
    };
  }
  function qw(n, e, t = {}) {
    if (!n.length) return $h({
      ...t,
      count: e.length,
      ids: e
    });
    const r = [
      ...n
    ].map((M) => ({
      ...M,
      direction: jn(M.direction)
    })).sort((M, m) => M.direction - m.direction), s = r.map((M, m) => {
      const A = r[(m + 1) % r.length], L = r.length === 1 ? 360 : jn(A.direction - M.direction) || 360;
      return {
        from: M.direction,
        size: L,
        count: 0,
        share: 0
      };
    }), o = s.reduce((M, m) => M + m.size, 0);
    for (const M of s) M.share = e.length * M.size / o, M.count = Math.floor(M.share);
    let l = e.length - s.reduce((M, m) => M + m.count, 0);
    for (const M of [
      ...s
    ].sort((m, A) => A.share - A.count - (m.share - m.count))) {
      if (l-- <= 0) break;
      M.count++;
    }
    const u = r.map((M) => ({
      ...M,
      pinned: true
    }));
    let d = 0;
    for (const M of s) for (let m = 1; m <= M.count; m++) u.push({
      id: e[d++],
      direction: jn(M.from + M.size * m / (M.count + 1)),
      pinned: false
    });
    u.sort((M, m) => M.direction - m.direction);
    const f = u.length;
    if (f === 1) return jw(u, t);
    const v = (M) => jn(u[(M + 1) % f].direction - u[M].direction) || 360, g = u.map((M, m) => v(m) / 2), y = u.map((M, m) => v((m + f - 1) % f) / 2);
    u.forEach((M, m) => {
      if (!M.pinned) return;
      const A = Math.min(y[m], g[m]);
      y[m] = g[m] = A, g[(m + f - 1) % f] = v((m + f - 1) % f) - A, y[(m + 1) % f] = v(m) - A;
    });
    const k = t.gap ?? 0;
    return u.map((M, m) => {
      const A = M.direction - y[m], L = M.direction + g[m], S = {
        id: M.id,
        direction: jn((A + L) / 2),
        subtend: Math.max(0, L - A - k)
      };
      return t.inner !== void 0 && (S.inner = t.inner), t.outer !== void 0 && (S.outer = t.outer), t.ring !== void 0 && (S.ring = t.ring), S;
    });
  }
  function Yw(n, e, t, r = {}) {
    const s = r.gap ?? 4, o = r.step ?? 2, l = r.max ?? t + 240, u = (d) => {
      const f = n.map((v) => {
        const g = d - e;
        return {
          left: v.left + v.dx * g,
          right: v.right + v.dx * g,
          top: v.top + v.dy * g,
          bottom: v.bottom + v.dy * g
        };
      });
      for (let v = 0; v < f.length; v++) for (let g = v + 1; g < f.length; g++) {
        const y = f[v], k = f[g];
        if (y.left < k.right + s && k.left < y.right + s && y.top < k.bottom + s && k.top < y.bottom + s) return true;
      }
      return false;
    };
    for (let d = t; d < l; d += o) if (!u(d)) return d;
    return l;
  }
  const Gw = 12;
  function hs(n, e = []) {
    const t = n.count ?? e.length, r = n.evenify === false ? 0 : n.evenify === "always" ? 1 / 0 : n.evenify === true || n.evenify === void 0 ? Gw : n.evenify, s = t % 2 === 1 && t + 1 <= r ? t + 1 : t, o = $h({
      ...n,
      count: s
    }), l = {};
    return o.forEach((u, d) => {
      const f = e[d];
      f && (l[u.id] = f);
    }), {
      kind: "pie",
      label: n.label,
      shape: {
        center: n.center ?? {
          radius: 12
        },
        slices: o
      },
      items: l,
      labels: n.labels ?? {
        radius: 60
      },
      ...n.note ? {
        note: n.note
      } : {}
    };
  }
  const id = (n) => !!n && n.kind !== "linear";
  function Dn(n, e) {
    var _a2;
    const t = e.lastIndexOf(".");
    if (t < 0 || n.items[e]) return n.items[e];
    const r = n.items[e.slice(0, t)], s = Number(e.slice(t + 1));
    return Number.isInteger(s) ? (_a2 = r == null ? void 0 : r.list) == null ? void 0 : _a2[s] : void 0;
  }
  Object.fromEntries(Array.from({
    length: 12
  }, (n, e) => [
    String(e === 0 ? 12 : e),
    e * 30
  ]));
  const yi = "back";
  function Xw(n, e, t = "Back") {
    if (n.keepShape) return n;
    const r = n.shape.slices.map((u) => n.items[u.id]).filter((u) => !!u), s = r.map((u, d) => `i${d}`), o = qw([
      {
        id: yi,
        direction: e + 180
      }
    ], s), l = {
      [yi]: {
        label: t,
        action: yi
      }
    };
    return r.forEach((u, d) => l[s[d]] = u), {
      ...n,
      shape: {
        ...n.shape,
        slices: o
      },
      items: l
    };
  }
  const od = {
    shadow: "--pie-shadow",
    line: "--pie-edge",
    lit: "--pie-hot",
    text: "--pie-label",
    back: "--pie-label-bg",
    currentText: "--pie-label-current",
    currentBack: "--pie-label-current-bg",
    infoText: "--pie-info",
    infoBack: "--pie-info-bg",
    infoRule: "--pie-info-rule"
  };
  function ad(n) {
    return n ? Object.keys(od).filter((e) => n[e]).map((e) => `${od[e]}:${n[e]}`).join(";") : "";
  }
  const Kw = {
    selectBy: "angle",
    smoothing: 0.75,
    minMotion: 1,
    clickRadius: 4,
    showDelay: 250,
    stillRadius: 3,
    stayOpenOnClick: true,
    clickChoosesCenter: true,
    chooseEmpty: false
  };
  class Jw {
    constructor(e, t = {}) {
      this.pie = e, this.phase = "closed", this.current = null, this.targets = [], this.x = 0, this.y = 0, this.movedAt = 0, this.furthest = 0, this.sx = 0, this.sy = 0, this.visible = false, this.restX = 0, this.restY = 0, this.nudged = 0, this.policy = {
        ...Kw,
        ...t
      };
    }
    get open() {
      return this.phase !== "closed";
    }
    get pulled() {
      var _a2, _b2;
      const e = this.current;
      if (e === null || e === An) return 0;
      const t = (_a2 = Dn(this.pie, e)) == null ? void 0 : _a2.pull;
      if (!t) return 1;
      const s = (((_b2 = this.pie.shape.slices.find((v) => v.id === e.split(".")[0])) == null ? void 0 : _b2.direction) ?? 0) * Math.PI / 180, o = (v, g) => v * Math.sin(s) - g * Math.cos(s), l = t.most ?? 1 / 0, [u, d] = [
        this.pullFrom(e),
        this.pie.shape.center.radius
      ], f = this.visible && Math.hypot(this.x, this.y) >= d ? o(this.x, this.y) - u : 0;
      return t.smooth ? Math.min(l, Math.max(0, 1 + f / (f > 0 ? t.step : Math.max(1, u - d)) + this.nudged / 10)) : Math.min(l, Math.max(1, 1 + Math.max(0, Math.floor(f / t.step)) + this.nudged));
    }
    pullFrom(e) {
      var _a2, _b2;
      const r = (((_a2 = this.pie.shape.slices.find((o) => o.id === e.split(".")[0])) == null ? void 0 : _a2.direction) ?? 0) * Math.PI / 180, s = this.targets.find((o) => o.id === e);
      return s ? Math.max(...[
        s.x,
        s.x + s.w
      ].flatMap((o) => [
        s.y,
        s.y + s.h
      ].map((l) => o * Math.sin(r) - l * Math.cos(r)))) : (((_b2 = this.pie.labels) == null ? void 0 : _b2.radius) ?? 60) + 40;
    }
    nudge(e) {
      const t = this.pulled;
      this.nudged += e, this.pulled === t && (this.nudged -= e);
    }
    clock(e) {
      this.phase === "clicked" ? this.visible = true : this.phase === "pressed" && !this.visible && e - this.movedAt >= this.policy.showDelay && (this.visible = true);
    }
    press(e) {
      if (this.phase === "clicked") {
        this.phase = "pressed", this.furthest = 1 / 0, this.clock(e);
        return;
      }
      this.phase = "pressed", this.movedAt = e, this.visible = false, this.nudged = 0, this.x = this.y = this.sx = this.sy = this.furthest = this.restX = this.restY = 0, this.current = this.pie.shape.center.target && !this.pie.linear ? An : null, this.pie.linear && (this.visible = true), this.clock(e);
    }
    openClicked(e) {
      this.press(e), this.phase = "clicked", this.clock(e);
    }
    pointer(e, t, r) {
      this.motion(e - this.x, t - this.y, r);
    }
    motion(e, t, r) {
      if (this.phase === "closed") return;
      this.x += e, this.y += t, Math.hypot(this.x - this.restX, this.y - this.restY) > this.policy.stillRadius && (this.movedAt = r, this.restX = this.x, this.restY = this.y), this.clock(r), this.furthest = Math.max(this.furthest, Math.hypot(this.x, this.y));
      const s = this.policy.smoothing;
      this.sx = this.sx * s + e * (1 - s), this.sy = this.sy * s + t * (1 - s);
      const o = this.current;
      this.current = this.pick(), this.current !== o && (this.nudged = 0);
    }
    aim(e, t) {
      if (this.phase === "closed") return;
      const r = this.current;
      this.current = Yl(this.pie.shape, e) ?? this.current, this.current !== r && (this.nudged = 0), this.visible = true, this.clock(t);
    }
    choices() {
      var _a2, _b2;
      const e = this.pie.shape.center.target ? [
        An
      ] : [];
      for (const t of this.pie.shape.slices) {
        const r = this.pie.items[t.id];
        t.enabled === false || !r || ((r.label || !((_a2 = r.list) == null ? void 0 : _a2.length)) && e.push(t.id), (_b2 = r.list) == null ? void 0 : _b2.forEach((s, o) => e.push(`${t.id}.${o}`)));
      }
      return e.filter((t) => this.choosable(t));
    }
    step(e, t) {
      if (this.phase === "closed") return;
      const r = this.choices();
      if (!r.length) return;
      const s = this.current === null ? -1 : r.indexOf(this.current);
      this.current = r[(s + e + r.length) % r.length] ?? this.current, this.nudged = 0, this.visible = true, this.clock(t);
    }
    choose(e) {
      if (this.phase === "closed") return null;
      this.clock(e);
      const t = this.current;
      return this.readable(t) ? this.stayToRead(t) : (this.close(), this.choosable(t) ? {
        chosen: t
      } : {
        cancelled: true
      });
    }
    tick(e) {
      this.clock(e);
    }
    pick() {
      if (this.pie.linear) return rd(this.targets, this.x, this.y);
      const e = this.pie.shape, t = () => Math.hypot(this.sx, this.sy) >= this.policy.minMotion ? Yl(e, Pc(this.sx, this.sy)) : this.current;
      switch (this.policy.selectBy) {
        case "direction":
          return t();
        case "both":
          return Math.hypot(this.x, this.y) < e.center.radius ? t() : this.byAngle();
        default:
          return this.byAngle();
      }
    }
    byAngle() {
      return rd(this.targets, this.x, this.y) ?? Hw(this.pie.shape, this.x, this.y);
    }
    choosable(e) {
      if (e === null) return false;
      if (e === An) return !!this.pie.shape.center.target;
      const t = Dn(this.pie, e);
      return t && t.list && !t.label ? false : t ? !t.disabled && (!(t.readout || t.info) || !!t.submenu) : this.policy.chooseEmpty;
    }
    release(e) {
      if (this.clock(e), this.phase === "closed") return null;
      if (this.phase === "pressed" && this.furthest <= this.policy.clickRadius && (this.current !== An || !this.policy.clickChoosesCenter) && this.policy.stayOpenOnClick) return this.phase = "clicked", this.visible = true, null;
      const r = this.current;
      if (this.readable(r)) return this.stayToRead(r);
      const s = r !== null && r !== An ? Dn(this.pie, r) : void 0;
      return (s == null ? void 0 : s.tap) && !s.disabled && this.pulled <= 1 ? (s.tap(e), this.phase = "clicked", this.visible = true, {
        tapped: r
      }) : (this.close(), this.choosable(r) ? {
        chosen: r
      } : {
        cancelled: true
      });
    }
    readable(e) {
      if (e === null || e === An) return false;
      const t = Dn(this.pie, e);
      return !!t && !t.disabled && !!(t.info || t.readout) && !t.submenu;
    }
    stayToRead(e) {
      return this.phase = "clicked", this.visible = true, {
        read: e
      };
    }
    cancel() {
      return this.phase === "closed" ? null : (this.close(), {
        cancelled: true
      });
    }
    close() {
      this.phase = "closed", this.current = null, this.visible = false;
    }
  }
  var Qw = te('<span class="state svelte-aa7qmt" aria-hidden="true"> </span>'), Zw = te('<span class="mark svelte-aa7qmt" aria-hidden="true"> </span>'), e0 = te('<span tabindex="-1"><!> <!></span>'), t0 = mr('<circle class="shadow svelte-aa7qmt"></circle>'), n0 = mr("<path></path>"), r0 = mr('<path class="lit svelte-aa7qmt"></path>'), s0 = mr('<line class="edge svelte-aa7qmt"></line>'), i0 = mr("<line></line>"), o0 = mr('<line class="notch passed svelte-aa7qmt"></line>'), a0 = te("<div><!> <!></div>"), l0 = te('<span class="title svelte-aa7qmt"> </span>'), c0 = te("<span> </span>"), u0 = te('<div role="menu"><svg width="2" height="2" viewBox="-1 -1 2 2" overflow="visible" aria-hidden="true" class="svelte-aa7qmt"><defs><radialGradient gradientUnits="userSpaceOnUse" cx="0" cy="0"><stop offset="0"></stop><stop></stop><stop></stop><stop offset="1" stop-opacity="0"></stop></radialGradient></defs><!><!><!><!><!><!><circle></circle></svg> <!> <!> <!> <span class="spoken svelte-aa7qmt" aria-live="assertive"> </span> <span class="spoken svelte-aa7qmt" aria-live="polite"> </span></div>'), d0 = mr('<svg class="virtual-pointer svelte-aa7qmt" width="13" height="20" viewBox="0 0 13 20" aria-hidden="true"><path d="M1 1 L1 16 L5 12 L8 19 L10 18 L7 11 L12 11 Z" fill="#000" stroke="#fff" stroke-width="1.2" stroke-linejoin="round"></path></svg>'), h0 = te("<!>  <!>", 1);
  function Wo(n, e) {
    Mt(e, true);
    const t = (z, ve = _a, $e = _a, nt = _a) => {
      const gt = ye(() => ve().radio ? "menuitemradio" : ve().checked !== void 0 ? "menuitemcheckbox" : "menuitem");
      var rt = e0(), Ct = T(rt);
      {
        var Ft = (Dt) => {
          var bn = Qw(), Yn = T(bn, true);
          _(bn), fe(() => ee(Yn, ve().radio ? ve().checked ? "\u25C9" : "\u25CB" : ve().checked ? "\u2611" : "\u2610")), j(Dt, bn);
        };
        Ie(Ct, (Dt) => {
          i(gt) !== "menuitem" && Dt(Ft);
        });
      }
      var Vt = x(Ct, 1, true), Nt = x(Vt);
      {
        var xn = (Dt) => {
          var bn = Zw(), Yn = T(bn, true);
          _(bn), fe((Kn) => ee(Yn, Kn), [
            () => A(ve())
          ]), j(Dt, bn);
        }, b = ye(() => A(ve()));
        Ie(Nt, (Dt) => {
          i(b) && Dt(xn);
        });
      }
      _(rt), fe((Dt, bn) => {
        et(rt, 1, br([
          "label",
          {
            entry: nt(),
            current: i(R) === $e(),
            off: ve().disabled,
            readout: ve().readout,
            info: ve().info || ve().readout,
            wrap: ve().wrap
          }
        ]), "svelte-aa7qmt"), ce(rt, "role", i(gt)), ce(rt, "aria-checked", i(gt) === "menuitem" ? void 0 : !!ve().checked), $t(rt, Dt), ce(rt, "aria-disabled", ve().disabled || void 0), ce(rt, "aria-haspopup", ve().submenu ? "menu" : void 0), ce(rt, "aria-roledescription", ve().info || ve().readout ? "information" : void 0), ce(rt, "title", ve().about), ce(rt, "data-target", $e()), ee(Vt, bn);
      }, [
        () => ad(ve().colors),
        () => jt(ve(), $e())
      ]), oe("click", rt, () => Sn($e())), j(z, rt);
    }, r = {
      pie: "\u{1F967}",
      menu: "\u2630",
      command: ""
    };
    let s = Rt(e, "pressed", 3, true), o = Rt(e, "pinned", 3, false), l = Rt(e, "policy", 19, () => ({})), u = Rt(e, "shadow", 19, () => ({})), d = Rt(e, "lock", 3, false), f = Rt(e, "backSlice", 3, false), v = Rt(e, "title", 3, true), g = Rt(e, "describe", 3, true), y = Rt(e, "edgeSlide", 3, false), k = Rt(e, "marks", 3, r), M = Rt(e, "layout", 19, () => ({})), m = null;
    const A = (z) => {
      if (!k()) return "";
      const ve = {
        ...r,
        ...k()
      };
      return z.submenu ? id(z.submenu) ? ve.pie : ve.menu : z.info || z.readout || z.disabled ? "" : ve.command;
    };
    let L = Z(Ht([]));
    const S = ye(() => i(L).length ? i(L)[i(L).length - 1].pie : e.pie), C = ye(() => i(L).length ? i(L)[i(L).length - 1].at : e.at);
    let E = {
      x: 0,
      y: 0
    }, R = Z(null), F = Z(false), $ = Z(0), D = Z(0), W = 0, me = Z(void 0), be = Z(null);
    const K = ye(() => {
      var _a2;
      return ((_a2 = i(S).labels) == null ? void 0 : _a2.radius) ?? 60;
    }), re = ye(() => i(be) && i(be).pie === i(S) ? i(be).radius : i(K)), X = ye(() => e.radius ?? i(re) + 44), Q = ye(() => i(S).shape.center.radius), ue = ye(() => e.edge ?? i(Q) + Math.max(12, (i(re) - i(Q)) * 0.55)), Y = ye(() => u().radius ?? i(re) + 64), pe = ye(() => i(Y) + 96), Se = ye(() => u().opacity ?? 0.72), Ce = ye(() => i(Se) * 0.55), _e3 = ye(() => i(S).linear ? 4 : 10), q = ye(() => !!i(S).linear), he = 96;
    let xe = Z(Ht({
      top: -(i(re) + 24),
      bottom: i(re) + 24
    }));
    const Me = (z, ve) => {
      const $e = z * Math.PI / 180;
      return {
        x: +(Math.sin($e) * ve).toFixed(3),
        y: +(-Math.cos($e) * ve).toFixed(3)
      };
    }, de = ye(() => i(S).shape.slices.length < 2 ? [] : i(S).shape.slices.map((z) => z.direction - z.subtend / 2)), Ue = ye(() => i(R) && i(R) !== An ? i(S).shape.slices.find((z) => (z.id === i(R) || i(R).startsWith(`${z.id}.`)) && !!i(S).items[z.id]) : void 0), Ye = `pie-shadow-${Math.random().toString(36).slice(2, 9)}`, qe = {
      Numpad8: 0,
      Numpad9: 45,
      Numpad6: 90,
      Numpad3: 135,
      Numpad2: 180,
      Numpad1: 225,
      Numpad4: 270,
      Numpad7: 315,
      Numpad5: "center"
    };
    let ie = null;
    function U(z, ve) {
      ie && ie.item !== z && ae(), !(!(z == null ? void 0 : z.preview) || z.disabled || (ie == null ? void 0 : ie.n) === ve) && (ie = {
        item: z,
        n: ve
      }, z.preview(ve));
    }
    function ae() {
      var _a2, _b2;
      const z = ie;
      ie = null, (_b2 = z == null ? void 0 : (_a2 = z.item).preview) == null ? void 0 : _b2.call(_a2, null);
    }
    function G() {
      var _a2;
      if (m) {
        if (I($, m.pulled, true), m.open) {
          const z = m.current && m.current !== An ? Dn(i(S), m.current) : void 0;
          (z == null ? void 0 : z.pull) && I(D, m.pullFrom(m.current), true), U(z, i($));
        }
        m.current !== i(R) && (I(R, m.current, true), (_a2 = e.onhighlight) == null ? void 0 : _a2.call(e, i(R), i(R) ? Dn(i(S), i(R)) : void 0)), I(F, o() || m.visible, true);
      }
    }
    function De(z, ve = false) {
      var _a2, _b2;
      if (G(), !!z) {
        if ("read" in z) {
          ft(z.read);
          return;
        }
        if (!("tapped" in z)) {
          if ("cancelled" in z && !ve && i(L).length && (z = {
            chosen: yi
          }), "chosen" in z) {
            const $e = z.chosen, nt = $e === An ? void 0 : Dn(i(S), $e);
            if ((nt == null ? void 0 : nt.preview) && ((ie == null ? void 0 : ie.item) !== nt && U(nt, 1), ie = null), $e === yi && i(L).length) {
              I(L, i(L).slice(0, -1).map((gt, rt, Ct) => rt === Ct.length - 1 ? {
                ...gt,
                at: {
                  ...E
                }
              } : gt), true), i(L).length || I(Be, {
                ...E
              }, true), It(false);
              return;
            }
            if (nt && id(nt.submenu)) {
              const gt = i(S).shape.slices.find((rt) => rt.id === $e.split(".")[0]);
              I(L, [
                ...i(L),
                {
                  pie: f() ? Xw(nt.submenu, (gt == null ? void 0 : gt.direction) ?? 0) : nt.submenu,
                  at: {
                    ...E
                  }
                }
              ], true), It(false);
              return;
            }
            xt(), I(L, [], true), lt(), (_a2 = e.onchoose) == null ? void 0 : _a2.call(e, $e, nt);
            return;
          }
          xt(), I(L, [], true), lt(), (_b2 = e.oncancel) == null ? void 0 : _b2.call(e);
        }
      }
    }
    let Be = Z(null);
    const dt = ye(() => i(Be) ?? e.at);
    let se = Z(Ht({
      x: 0,
      y: 0
    }));
    const we = ye(() => {
      const z = (i(L).length ? i(C) : i(dt)) ?? e.at;
      return z ? {
        x: z.x + i(se).x,
        y: z.y + i(se).y
      } : null;
    });
    let J = Z(null), Ge = false, We = false;
    const ze = () => typeof document < "u" && !!document.pointerLockElement;
    function at() {
      var _a2, _b2;
      if (ze() || typeof document > "u") return;
      const z = document.documentElement;
      try {
        const ve = (_a2 = z.requestPointerLock) == null ? void 0 : _a2.call(z);
        We = true, (_b2 = ve == null ? void 0 : ve.catch) == null ? void 0 : _b2.call(ve, () => We = false);
      } catch {
        We = false;
      }
    }
    function lt() {
      We && (We = false, typeof document < "u" && document.pointerLockElement === document.documentElement && document.exitPointerLock());
    }
    function ne() {
      const z = i(we);
      m && z && ze() && I(J, {
        x: z.x + m.x,
        y: z.y + m.y
      }, true);
    }
    yt(() => (i(we), pr(ne), document.addEventListener("pointerlockchange", ne), () => document.removeEventListener("pointerlockchange", ne)));
    function Pe(z) {
      E = {
        x: z.clientX,
        y: z.clientY
      };
      const ve = i(we);
      if (z.clientX, z.clientY, !m || !ve) return;
      const $e = !!document.pointerLockElement;
      $e ? m.motion(z.movementX, z.movementY, z.timeStamp) : m.pointer(z.clientX - ve.x, z.clientY - ve.y, z.timeStamp), I(J, $e ? {
        x: ve.x + m.x,
        y: ve.y + m.y
      } : null, true), G();
    }
    function Ve(z) {
      !m || o() || (z.preventDefault(), z.stopPropagation());
    }
    function Ke() {
      const z = (nt) => {
        nt.preventDefault(), nt.stopPropagation(), ve();
      }, ve = () => {
        window.removeEventListener("click", z, true), clearTimeout($e);
      };
      window.addEventListener("click", z, true);
      const $e = setTimeout(ve, 400);
    }
    function Fe(z) {
      !m || o() || (z.preventDefault(), z.stopPropagation(), m.press(z.timeStamp), G());
    }
    function Ne(z) {
      !m || o() || (z.preventDefault(), z.stopPropagation(), Ge = false, ze() || I(J, null), De(m.release(z.timeStamp)), m || Ke());
    }
    const Te = /* @__PURE__ */ new Set(), Re = {
      ArrowUp: [
        0,
        -1
      ],
      ArrowRight: [
        1,
        0
      ],
      ArrowDown: [
        0,
        1
      ],
      ArrowLeft: [
        -1,
        0
      ]
    };
    function Qe(z) {
      Te.delete(z.key);
    }
    function wt(z) {
      var _a2, _b2;
      if (!m) return;
      if (z.key === "Escape") {
        z.preventDefault(), De(m.cancel(), true);
        return;
      }
      if (Re[z.key] && i(q)) {
        z.preventDefault(), z.stopPropagation(), m.step(z.key === "ArrowDown" || z.key === "ArrowRight" ? 1 : -1, z.timeStamp), G();
        return;
      }
      if (Re[z.key]) {
        z.preventDefault(), z.stopPropagation(), Te.add(z.key);
        let nt = 0, gt = 0;
        for (const rt of Te) nt += Re[rt][0], gt += Re[rt][1];
        (nt || gt) && m.aim(Pc(nt, gt), z.timeStamp), G();
        return;
      }
      if (z.key === "Tab") {
        z.preventDefault(), z.stopPropagation(), m.step(z.shiftKey ? -1 : 1, z.timeStamp), G();
        return;
      }
      if (z.key === "Enter" || z.key === " ") {
        z.preventDefault(), z.stopPropagation(), De(m.choose(z.timeStamp), true);
        return;
      }
      if ((z.key === "+" || z.key === "=" || z.key === "-") && i(R) && ((_a2 = Dn(i(S), i(R))) == null ? void 0 : _a2.pull)) {
        z.preventDefault(), z.stopPropagation(), m.nudge(z.key === "-" ? -1 : 1), G();
        return;
      }
      const ve = qe[z.code];
      if (ve === void 0) return;
      z.preventDefault();
      const $e = ve === "center" ? i(S).shape.center.target ? An : null : Yl(i(S).shape, ve);
      $e && ($e === An || i(S).items[$e] && !((_b2 = i(S).items[$e]) == null ? void 0 : _b2.disabled)) && De({
        chosen: $e
      });
    }
    function Ze() {
      m && (m.tick(performance.now()), G(), i(F) || (W = requestAnimationFrame(Ze)));
    }
    function It(z = s()) {
      if (xt(), !e.at) return;
      I(se, {
        x: 0,
        y: 0
      }, true), I(J, null), i(L).length || i(Be) ? {
        ...E
      } : {
        ...e.at
      }, m = new Jw(i(S), l());
      const ve = performance.now();
      Ge = z && !o(), Ge && !i(L).length && !i(Be) && ({
        ...e.at
      }, d() && at()), z && !o() ? m.press(ve) : m.openClicked(ve), G(), ne(), window.addEventListener("pointermove", Pe, true), window.addEventListener("pointerdown", Fe, true), window.addEventListener("pointerup", Ne, true), window.addEventListener("keydown", wt, true), window.addEventListener("keyup", Qe, true);
      for (const $e of [
        "mousedown",
        "mouseup",
        "click",
        "auxclick",
        "contextmenu"
      ]) window.addEventListener($e, Ve, true);
      i(F) || (W = requestAnimationFrame(Ze));
    }
    function xt() {
      if (ae(), m = null, I(R, null), I($, 0), I(F, false), !(typeof window > "u")) {
        cancelAnimationFrame(W), window.removeEventListener("pointermove", Pe, true), window.removeEventListener("pointerdown", Fe, true), window.removeEventListener("pointerup", Ne, true), window.removeEventListener("keydown", wt, true), window.removeEventListener("keyup", Qe, true);
        for (const z of [
          "mousedown",
          "mouseup",
          "click",
          "auxclick",
          "contextmenu"
        ]) window.removeEventListener(z, Ve, true);
        Te.clear();
      }
    }
    yt(() => (e.at, e.pie, o(), pr(() => {
      I(L, [], true), I(Be, null), It();
    }), () => pr(xt))), oc(() => {
      xt(), lt();
    }), yt(() => {
      if (!i(F) || !i(me) || !e.at) return;
      const z = i(me), ve = i(we) ?? e.at, $e = i(re), nt = requestAnimationFrame(() => {
        var _a2, _b2;
        if (!m) return;
        const gt = (_a2 = i(S).labels) == null ? void 0 : _a2.fit;
        if (gt && !i(q)) {
          const Ct = [
            ...z.querySelectorAll(".group[data-dir]")
          ].map((Nt) => {
            const xn = Nt.getBoundingClientRect(), b = Cc(Number(Nt.dataset.dir));
            return {
              left: xn.left - ve.x,
              right: xn.right - ve.x,
              top: xn.top - ve.y,
              bottom: xn.bottom - ve.y,
              dx: b.x,
              dy: b.y
            };
          }), Ft = typeof gt == "object" ? gt : {}, Vt = Yw(Ct, $e, i(K), Ft);
          if (Vt !== $e) {
            I(be, {
              pie: i(S),
              radius: Vt
            });
            return;
          }
        }
        const rt = [
          ...z.querySelectorAll(".group")
        ].map((Ct) => Ct.getBoundingClientRect());
        if (rt.length) {
          const Ct = i(q) ? -1 / 0 : i(ue), Ft = Math.round(Math.min(-Ct, ...rt.map((Nt) => Nt.top - ve.y))), Vt = Math.round(Math.max(Ct, ...rt.map((Nt) => Nt.bottom - ve.y)));
          (Ft !== i(xe).top || Vt !== i(xe).bottom) && I(xe, {
            top: Ft,
            bottom: Vt
          }, true);
        }
        if (rt.length && !i(se).x && !i(se).y && !Tt && typeof innerWidth == "number") {
          const Ft = (_b2 = z.querySelector(".title")) == null ? void 0 : _b2.getBoundingClientRect(), Nt = g() && (!!i(S).note || Object.values(i(S).items).some((_n2) => _n2 == null ? void 0 : _n2.about)) ? [
            ...rt,
            {
              left: ve.x,
              right: ve.x,
              top: ve.y + i(xe).bottom + i(_e3),
              bottom: ve.y + i(xe).bottom + i(_e3) + he
            }
          ] : [
            ...rt
          ];
          Ft && Nt.push({
            left: ve.x - Ft.width / 2,
            right: ve.x + Ft.width / 2,
            top: ve.y + i(xe).top - i(_e3) - Ft.height,
            bottom: ve.y + i(xe).top - i(_e3)
          });
          const xn = Math.min(...Nt.map((_n2) => _n2.left)), b = Math.max(...Nt.map((_n2) => _n2.right)), Dt = Math.min(...Nt.map((_n2) => _n2.top)), bn = Math.max(...Nt.map((_n2) => _n2.bottom)), Yn = xn < 4 ? 4 - xn : b > innerWidth - 4 ? innerWidth - 4 - b : 0, Kn = Dt < 4 ? 4 - Dt : bn > innerHeight - 4 ? innerHeight - 4 - bn : 0;
          if (Yn || Kn) {
            const _n2 = {
              x: Math.round(Yn),
              y: Math.round(Kn)
            };
            y() ? Xe(_n2) : I(se, _n2, true);
            return;
          }
        }
        m.targets = [
          ...z.querySelectorAll("[data-target]")
        ].map((Ct) => {
          const Ft = Ct.getBoundingClientRect();
          return {
            id: Ct.dataset.target ?? "",
            x: Ft.left - ve.x,
            y: Ft.top - ve.y,
            w: Ft.width,
            h: Ft.height
          };
        });
      });
      return () => cancelAnimationFrame(nt);
    });
    let Tt = false;
    function Xe(z) {
      Tt = true;
      const ve = performance.now(), $e = 180, nt = (gt) => {
        const rt = Math.min(1, (gt - ve) / $e), Ct = 1 - (1 - rt) ** 3;
        I(se, {
          x: Math.round(z.x * Ct),
          y: Math.round(z.y * Ct)
        }, true);
        const Ft = i(we);
        m && Ft && ze() && I(J, {
          x: Ft.x + m.x,
          y: Ft.y + m.y
        }, true), rt < 1 && m ? requestAnimationFrame(nt) : Tt = false;
      };
      requestAnimationFrame(nt);
    }
    const jt = (z, ve) => {
      var _a2;
      return ((_a2 = z == null ? void 0 : z.pull) == null ? void 0 : _a2.text) && i(R) === ve && i($) ? z.pull.text(i($)) : z == null ? void 0 : z.label;
    }, sn = ye(() => {
      const z = i(R) && i(R) !== An ? Dn(i(S), i(R)) : void 0, ve = (z == null ? void 0 : z.pull) && i(S).shape.slices.find((gt) => {
        var _a2;
        return gt.id === ((_a2 = i(R)) == null ? void 0 : _a2.split(".")[0]);
      });
      if (!(z == null ? void 0 : z.pull) || !ve) return [];
      const { step: $e, most: nt = 1 / 0 } = z.pull;
      return Array.from({
        length: Math.max(0, Math.min(nt, Math.floor(i($)) + Math.ceil(120 / $e), 400) - 1)
      }, (gt, rt) => {
        const Ct = Me(ve.direction, i(D) + (rt + 1) * $e), [Ft, Vt] = [
          Me(ve.direction + 90, 1).x,
          Me(ve.direction + 90, 1).y
        ], Nt = (rt + 2) % 10 && $e < 10 ? 4 : 9;
        return {
          x1: Ct.x - Ft * Nt,
          y1: Ct.y - Vt * Nt,
          x2: Ct.x + Ft * Nt,
          y2: Ct.y + Vt * Nt,
          passed: rt + 2 <= i($)
        };
      });
    }), mt = ye(() => {
      var _a2;
      const z = i(R) && i(R) !== An ? Dn(i(S), i(R)) : void 0, ve = ((_a2 = z == null ? void 0 : z.pull) == null ? void 0 : _a2.smooth) && i(S).shape.slices.find(($e) => {
        var _a3;
        return $e.id === ((_a3 = i(R)) == null ? void 0 : _a3.split(".")[0]);
      });
      return !(z == null ? void 0 : z.pull) || !ve ? null : {
        a: Me(ve.direction, i(Q)),
        b: Me(ve.direction, i($) <= 1 ? i(Q) + (i(D) - i(Q)) * i($) : i(D) + (i($) - 1) * z.pull.step)
      };
    });
    let Je = Z(null), vt = Z(0);
    yt(() => {
      i(en), i(we), i(se);
      const z = i(Je);
      if (!z || typeof innerWidth != "number") return;
      const ve = requestAnimationFrame(() => {
        const $e = z.getBoundingClientRect(), nt = 4, gt = $e.left - i(vt), rt = $e.right - i(vt);
        I(vt, gt < nt ? nt - gt : rt > innerWidth - nt ? innerWidth - nt - rt : 0, true);
      });
      return () => cancelAnimationFrame(ve);
    });
    const Ot = ye(() => {
      var _a2;
      return i(R) && i(R) !== An ? ((_a2 = Dn(i(S), i(R))) == null ? void 0 : _a2.about) ?? "" : "";
    }), en = ye(() => i(Ot) || (i(R) ? "" : i(S).note ?? ""));
    function Sn(z) {
      var _a2;
      const ve = Dn(i(S), z);
      !o() || !ve || ve.disabled || ((ve.info || ve.readout) && !ve.submenu ? ft(z) : (_a2 = e.onchoose) == null ? void 0 : _a2.call(e, z, ve));
    }
    function fn(z) {
      const ve = {
        start: [
          "0",
          "0"
        ],
        middle: [
          "-50%",
          "50%"
        ],
        end: [
          "-100%",
          "100%"
        ]
      }[z.anchor], $e = {
        first: [
          "-0.7em",
          "0.7em"
        ],
        top: [
          "0",
          "0"
        ],
        middle: [
          "-50%",
          "50%"
        ],
        bottom: [
          "-100%",
          "100%"
        ]
      }[z.justify], gt = z.flow === "up" || z.flow === "down" ? {
        start: "flex-start",
        middle: "center",
        end: "flex-end"
      }[z.anchor] : {
        first: "flex-start",
        top: "flex-start",
        middle: "center",
        bottom: "flex-end"
      }[z.justify];
      return {
        translate: `${ve[0]} ${$e[0]}`,
        origin: `${ve[1]} ${$e[1]}`,
        align: gt
      };
    }
    const ct = (z) => (z ?? "").replace(/\s*\n\s*/g, " "), Ee = (z) => z ? z.submenu ? ", submenu" : z.info || z.readout ? ", information" : z.disabled ? ", unavailable" : z.radio || z.checked !== void 0 ? z.checked ? ", checked" : ", not checked" : "" : "";
    let ot = Z("");
    function ft(z) {
      var _a2;
      const ve = Dn(i(S), z), $e = [
        ct(ve == null ? void 0 : ve.label),
        ve == null ? void 0 : ve.about
      ].filter(Boolean).join(". ");
      I(ot, i(ot) === $e ? `${$e} ` : $e, true), (_a2 = e.onread) == null ? void 0 : _a2.call(e, z, ve);
    }
    var Et = h0(), yn = kt(Et);
    {
      var an = (z) => {
        const ve = ye(() => i(we) ?? e.at);
        var $e = u0();
        let nt;
        var gt = T($e), rt = T(gt), Ct = T(rt), Ft = T(Ct);
        $t(Ft, "", {}, {
          "stop-color": "var(--pie-shadow)"
        });
        var Vt = x(Ft);
        $t(Vt, "", {}, {
          "stop-color": "var(--pie-shadow)"
        });
        var Nt = x(Vt);
        $t(Nt, "", {}, {
          "stop-color": "var(--pie-shadow)"
        });
        var xn = x(Nt);
        $t(xn, "", {}, {
          "stop-color": "var(--pie-shadow)"
        }), _(Ct), _(rt);
        var b = x(rt);
        {
          var Dt = (V) => {
            var ge = t0();
            fe(() => {
              ce(ge, "r", i(pe)), ce(ge, "fill", `url(#${Ye})`);
            }), j(V, ge);
          };
          Ie(b, (V) => {
            i(q) || V(Dt);
          });
        }
        var bn = x(b);
        {
          var Yn = (V) => {
            var ge = Vn(), Ae = kt(ge);
            tt(Ae, 17, () => i(S).shape.slices, (ut) => ut.id, (ut, st) => {
              const qt = ye(() => i(S).items[i(st).id]);
              var At = n0();
              fe((Yt) => {
                var _a2;
                ce(At, "d", Yt), ce(At, "data-slot", i(st).id), et(At, 0, br([
                  "hit",
                  {
                    off: !i(qt) || i(st).enabled === false || ((_a2 = i(qt)) == null ? void 0 : _a2.disabled)
                  }
                ]), "svelte-aa7qmt");
              }, [
                () => sd(i(S).shape, i(st), i(X))
              ]), oe("click", At, () => Sn(i(st).id)), j(ut, At);
            }), j(V, ge);
          };
          Ie(bn, (V) => {
            o() && !i(q) && V(Yn);
          });
        }
        var Kn = x(bn);
        {
          var _n2 = (V) => {
            var ge = r0();
            fe((Ae) => ce(ge, "d", Ae), [
              () => sd(i(S).shape, i(Ue), i(ue))
            ]), j(V, ge);
          };
          Ie(Kn, (V) => {
            i(Ue) && !i(q) && V(_n2);
          });
        }
        var tn = x(Kn);
        tt(tn, 17, () => i(q) ? [] : i(de), di, (V, ge) => {
          const Ae = ye(() => Me(i(ge), i(Q))), ut = ye(() => Me(i(ge), i(ue)));
          var st = s0();
          fe(() => {
            ce(st, "x1", i(Ae).x), ce(st, "y1", i(Ae).y), ce(st, "x2", i(ut).x), ce(st, "y2", i(ut).y);
          }), j(V, st);
        });
        var Jn = x(tn);
        tt(Jn, 17, () => i(sn), di, (V, ge) => {
          var Ae = i0();
          fe(() => {
            ce(Ae, "x1", i(ge).x1), ce(Ae, "y1", i(ge).y1), ce(Ae, "x2", i(ge).x2), ce(Ae, "y2", i(ge).y2), et(Ae, 0, br([
              "notch",
              {
                passed: i(ge).passed
              }
            ]), "svelte-aa7qmt");
          }), j(V, Ae);
        });
        var Nn = x(Jn);
        {
          var Or = (V) => {
            var ge = o0();
            fe(() => {
              ce(ge, "x1", i(mt).a.x), ce(ge, "y1", i(mt).a.y), ce(ge, "x2", i(mt).b.x), ce(ge, "y2", i(mt).b.y);
            }), j(V, ge);
          };
          Ie(Nn, (V) => {
            i(mt) && V(Or);
          });
        }
        var gr = x(Nn);
        _(gt);
        var pt = x(gt, 2);
        tt(pt, 17, () => i(S).shape.slices, (V) => V.id, (V, ge) => {
          const Ae = ye(() => i(S).items[i(ge).id]);
          var ut = Vn(), st = kt(ut);
          {
            var qt = (At) => {
              const Yt = ye(() => {
                var _a2;
                return Vw(i(ge).direction, i(re), (_a2 = i(S).labels) == null ? void 0 : _a2.rotate, {
                  ...M(),
                  ...i(S).labels,
                  ...i(Ae).layout
                });
              }), Gt = ye(() => fn(i(Yt)));
              var Rn = a0();
              let ln;
              var Pn = T(Rn);
              {
                var Zn = (ar) => {
                  t(ar, () => i(Ae), () => i(ge).id, () => false);
                };
                Ie(Pn, (ar) => {
                  i(Ae).label && ar(Zn);
                });
              }
              var Wi = x(Pn, 2);
              tt(Wi, 17, () => i(Ae).list ?? [], di, (ar, ca, vs) => {
                t(ar, () => i(ca), () => `${i(ge).id}.${vs}`, () => true);
              }), _(Rn), fe(() => {
                et(Rn, 1, br([
                  "group",
                  `flow-${i(Yt).flow}`
                ]), "svelte-aa7qmt"), ce(Rn, "data-dir", i(ge).direction), ln = $t(Rn, "", ln, {
                  left: `${i(Yt).x ?? ""}px`,
                  top: `${i(Yt).y ?? ""}px`,
                  translate: i(Gt).translate,
                  "transform-origin": i(Gt).origin,
                  "align-items": i(q) ? "stretch" : i(Gt).align,
                  transform: i(Yt).rotate ? `rotate(${i(Yt).rotate}deg)` : void 0
                });
              }), j(At, Rn);
            };
            Ie(st, (At) => {
              var _a2;
              i(Ae) && (i(Ae).label || ((_a2 = i(Ae).list) == null ? void 0 : _a2.length)) && At(qt);
            });
          }
          j(V, ut);
        });
        var Xr = x(pt, 2);
        {
          var Tn = (V) => {
            var ge = l0();
            let Ae;
            var ut = T(ge, true);
            _(ge), fe(() => {
              Ae = $t(ge, "", Ae, {
                "--t": `${i(xe).top - i(_e3)}px`
              }), ee(ut, i(S).label);
            }), j(V, ge);
          };
          Ie(Xr, (V) => {
            v() && i(S).label && V(Tn);
          });
        }
        var Kr = x(Xr, 2);
        {
          var Qn = (V) => {
            var ge = c0();
            let Ae;
            var ut = T(ge, true);
            _(ge), hn(ge, (st) => I(Je, st), () => i(Je)), fe(() => {
              et(ge, 1, br([
                "about",
                {
                  note: !i(Ot)
                }
              ]), "svelte-aa7qmt"), Ae = $t(ge, "", Ae, {
                "--d": `${i(xe).bottom + i(_e3)}px`,
                "--dw": "416px",
                "--dh": "96px",
                "--ds": `${i(vt) ?? ""}px`
              }), ee(ut, i(en));
            }), j(V, ge);
          };
          Ie(Kr, (V) => {
            g() && i(en) && V(Qn);
          });
        }
        var kr = x(Kr, 2), Xs = T(kr, true);
        _(kr);
        var ms = x(kr, 2), N = T(ms, true);
        _(ms), _($e), hn($e, (V) => I(me, V), () => i(me)), fe((V, ge) => {
          et($e, 1, br([
            "pie",
            {
              pinned: o(),
              linear: i(q)
            }
          ]), "svelte-aa7qmt"), nt = $t($e, V, nt, {
            left: `${i(ve).x ?? ""}px`,
            top: `${i(ve).y ?? ""}px`
          }), ce($e, "aria-label", i(S).label ?? "Pie menu"), ce(Ct, "id", Ye), ce(Ct, "r", i(pe)), ce(Ft, "stop-opacity", i(Ce)), ce(Vt, "offset", 0.55 * i(re) / i(pe)), ce(Vt, "stop-opacity", i(Ce)), ce(Nt, "offset", i(Y) / i(pe)), ce(Nt, "stop-opacity", i(Se)), ce(gr, "r", i(q) ? 0 : i(Q)), et(gr, 0, br([
            "center",
            {
              current: i(R) === An,
              target: i(S).shape.center.target
            }
          ]), "svelte-aa7qmt"), ee(Xs, ge), ee(N, i(ot));
        }, [
          () => ad({
            ...e.colors,
            ...i(S).colors
          }),
          () => i(R) === An ? "Centre" : i(R) ? `${ct(jt(Dn(i(S), i(R)), i(R)))}${Ee(Dn(i(S), i(R)))}${i(Ot) ? `. ${i(Ot)}` : ""}` : ""
        ]), j(z, $e);
      };
      Ie(yn, (z) => {
        e.at && i(F) && z(an);
      });
    }
    var Fn = x(yn, 2);
    {
      var qn = (z) => {
        var ve = d0();
        let $e;
        fe(() => $e = $t(ve, "", $e, {
          left: `${i(J).x ?? ""}px`,
          top: `${i(J).y ?? ""}px`
        })), j(z, ve);
      };
      Ie(Fn, (z) => {
        i(J) && z(qn);
      });
    }
    j(n, Et), Pt();
  }
  dn([
    "click"
  ]);
  var f0 = mr('<rect height="1"></rect>'), p0 = mr('<svg class="svg-pointer svelte-psqoir" data-part="pointer" aria-hidden="true" shape-rendering="crispEdges"></svg>');
  function m0(n, e) {
    Mt(e, true);
    let t = Rt(e, "hotX", 3, 0), r = Rt(e, "hotY", 3, 0), s = Rt(e, "at", 19, () => ({
      x: 0,
      y: 0
    })), o = Rt(e, "scale", 3, 1), l = Rt(e, "dark", 3, "#000"), u = Rt(e, "light", 3, "#fff"), d = Z(Ht(s().x)), f = Z(Ht(s().y));
    const v = ye(() => {
      const m = [];
      return e.rows.forEach((A, L) => {
        let S = 0;
        for (; S < A.length; ) {
          const C = A[S];
          if (C !== "X" && C !== ".") {
            S++;
            continue;
          }
          let E = S;
          for (; E < A.length && A[E] === C; ) E++;
          m.push({
            x: S,
            y: L,
            w: E - S,
            dark: C === "X"
          }), S = E;
        }
      }), m;
    }), g = ye(() => Math.max(...e.rows.map((m) => m.length)));
    function y(m) {
      I(d, m.clientX, true), I(f, m.clientY, true);
    }
    var k = p0();
    Mn("pointermove", Yr, y), Mn("pointerdown", Yr, y);
    let M;
    tt(k, 21, () => i(v), di, (m, A) => {
      var L = f0();
      fe(() => {
        ce(L, "x", i(A).x), ce(L, "y", i(A).y), ce(L, "width", i(A).w), ce(L, "fill", i(A).dark ? l() : u());
      }), j(m, L);
    }), _(k), fe(() => {
      ce(k, "width", i(g) * o()), ce(k, "height", e.rows.length * o()), ce(k, "viewBox", `0 0 ${i(g) ?? ""} ${e.rows.length ?? ""}`), M = $t(k, "", M, {
        left: `${i(d) - t() * o()}px`,
        top: `${i(f) - r() * o()}px`
      });
    }), j(n, k), Pt();
  }
  const ld = {
    query: `Click a tile to see what is there
and how it is doing`,
    bulldoze: `Clears land, rubble and buildings;
on a building, click its centre`,
    wire: `Carries power from plants to zones;
zones need it to grow`,
    road: `Joins zones so people and goods
can get about; traffic runs on it`,
    rail: `Moves people without traffic jams;
costs more than road`,
    res: `Homes: people move in
when there are jobs and services`,
    com: `Shops and offices:
jobs, and somewhere to spend`,
    ind: "Factories: jobs, and pollution",
    police: `Brings crime down around it;
needs funding`,
    fire: `Puts fires out around it;
needs funding`,
    park: "Raises land value around it",
    stadium: `A big city wants one;
residents grow restless without`,
    coal: `Power for many zones, cheap,
but it pollutes`,
    nuclear: `More power, clean,
but it can melt down`,
    seaport: `Lets industry grow;
build on the shore`,
    airport: `Lets commerce grow;
needs a lot of room`,
    chalk: `Drawing on the map is still being built;
it turns on in a later version`,
    eraser: `Rubbing drawings out comes with Ink;
it turns on in a later version`
  };
  function Nr(n) {
    const e = Ri[n];
    return {
      label: e.label,
      about: e.disabled ? [
        `${e.label}: not ready yet`,
        ld[n]
      ].filter(Boolean).join(`
`) : [
        `${e.label}, ${kc(e)}`,
        ld[n]
      ].filter(Boolean).join(`
`),
      action: n,
      ...e.disabled ? {
        disabled: true
      } : {}
    };
  }
  const Ya = (n) => ((90 - n) % 360 + 360) % 360;
  function v0() {
    const n = hs({
      count: 6,
      first: Ya(270),
      clockwise: false,
      label: "Zone",
      note: `Zones, stations and the query:
point at one, let go`
    }, [
      "query",
      "police",
      "ind",
      "com",
      "res",
      "fire"
    ].map(Nr)), e = hs({
      count: 6,
      first: Ya(270),
      clockwise: false,
      label: "Build",
      note: `Power, ports, stadium and park:
point at one, let go`
    }, [
      "airport",
      "nuclear",
      "seaport",
      "park",
      "stadium",
      "coal"
    ].map(Nr));
    return hs({
      count: 8,
      first: Ya(0),
      clockwise: false,
      label: "Tools",
      note: `Every tool, around the pointer:
point at one and let go,
or flick without looking`
    }, [
      Nr("road"),
      Nr("bulldoze"),
      {
        label: "Zone",
        about: "Zones, police, fire, query",
        submenu: n
      },
      Nr("wire"),
      Nr("rail"),
      Nr("chalk"),
      {
        label: "Build",
        about: "Power, ports, stadium, park",
        submenu: e
      },
      Nr("eraser")
    ]);
  }
  var g0 = te('<div class="instant-tip svelte-g597px" role="tooltip"> </div>');
  function y0(n, e) {
    Mt(e, true);
    let t = Z(null), r = Z(0), s = Z(0);
    yt(() => {
      if (Ln.text, Ln.x, Ln.y, !i(t) || !Ln.text) return;
      const d = i(t).getBoundingClientRect();
      I(r, Math.max(6, Math.min(innerWidth - d.width - 6, Ln.x - d.width / 2)), true), I(s, Ln.y + d.height > innerHeight - 6 ? Math.max(6, Ln.below - d.height - 6) : Ln.y, true);
    });
    var o = Vn(), l = kt(o);
    {
      var u = (d) => {
        var f = g0();
        let v;
        var g = T(f, true);
        _(f), hn(f, (y) => I(t, y), () => i(t)), fe(() => {
          v = $t(f, "", v, {
            left: `${i(r) ?? ""}px`,
            top: `${i(s) ?? ""}px`
          }), ee(g, Ln.text);
        }), j(d, f);
      };
      Ie(l, (d) => {
        Ln.text && d(u);
      });
    }
    j(n, o), Pt();
  }
  const Vr = Ht({
    open: 0,
    x: 0,
    y: 0
  });
  if (typeof window < "u") {
    const n = (e) => {
      Vr.x = e.clientX, Vr.y = e.clientY;
    };
    addEventListener("pointermove", n, {
      capture: true,
      passive: true
    }), addEventListener("pointerdown", n, {
      capture: true,
      passive: true
    });
  }
  function zo() {
    return pr(() => Vr.open++), () => {
      pr(() => Vr.open = Math.max(0, Vr.open - 1));
    };
  }
  const Ho = typeof location > "u" ? false : new URLSearchParams(location.search).get("lock") === "1", b0 = new Intl.NumberFormat("en-US", {
    maximumFractionDigits: 0
  }), Uh = new Intl.NumberFormat("en-US", {
    maximumFractionDigits: 0
  }), Ur = (n) => (n < 0 ? "-$" : "$") + b0.format(Math.abs(n)), bi = (n) => Uh.format(n), cd = (n) => (n > 0 ? "+" : "") + Uh.format(n), w0 = [
    "Jan",
    "Feb",
    "Mar",
    "Apr",
    "May",
    "Jun",
    "Jul",
    "Aug",
    "Sep",
    "Oct",
    "Nov",
    "Dec"
  ], Rc = (n, e) => `${w0[n] ?? ""} ${e}`;
  var _0 = te('<p class="waiting svelte-16u5g1o" role="status">The year is waiting for its budget.</p>'), k0 = te('<div class="service indent svelte-16u5g1o"><label class="slider svelte-16u5g1o"><span class="name svelte-16u5g1o"> </span> <input type="range" min="0" max="100" step="1" class="svelte-16u5g1o"/> <span class="num svelte-16u5g1o"> </span></label> <div class="detail svelte-16u5g1o"> </div></div>'), S0 = te('<button type="button" class="svelte-16u5g1o">Cancel</button>'), x0 = te('<div data-panel-body="budget"><!> <section class="group"><h3 class="group-title">Taxes</h3> <label class="slider indent svelte-16u5g1o"><span class="name svelte-16u5g1o">Tax rate:</span> <input type="range" min="0" max="20" step="1" class="svelte-16u5g1o"/> <span class="num svelte-16u5g1o"> </span></label></section> <section class="group"><h3 class="group-title">Funding</h3> <!></section> <section class="group"><h3 class="group-title">This year</h3> <dl class="rows"><dt>Taxes collected</dt> <dd> </dd> <dt>Cash flow</dt> <dd> </dd> <dt>Previous funds</dt> <dd> </dd> <dt>Current funds</dt> <dd> </dd></dl></section> <div class="controls svelte-16u5g1o"><label class="check svelte-16u5g1o"><input type="checkbox"/> Auto-budget</label> <label class="check svelte-16u5g1o"><input type="checkbox"/> Pause</label></div> <div class="actions svelte-16u5g1o"><!> <button type="button" class="continue svelte-16u5g1o"> </button></div></div>');
  function T0(n, e) {
    Mt(e, true);
    const t = ye(Ew), r = ye(() => le.simPaused), s = () => void Zt.dispatch("sim.toggle-pause", {
      source: "panel"
    });
    function o() {
      i(t).waiting && Nh(), le.simPaused && s();
    }
    var l = x0(), u = T(l);
    {
      var d = (_e3) => {
        var q = _0();
        j(_e3, q);
      };
      Ie(u, (_e3) => {
        i(t).waiting && _e3(d);
      });
    }
    var f = x(u, 2), v = x(T(f), 2), g = x(T(v), 2);
    Lt(g);
    var y = x(g, 2), k = T(y);
    _(y), _(v), _(f);
    var M = x(f, 2), m = x(T(M), 2);
    tt(m, 16, () => Oh, (_e3) => _e3, (_e3, q) => {
      const he = ye(() => i(t)[q]);
      var xe = k0(), Me = T(xe), de = T(Me), Ue = T(de);
      _(de);
      var Ye = x(de, 2);
      Lt(Ye);
      var qe = x(Ye, 2), ie = T(qe);
      _(qe), _(Me);
      var U = x(Me, 2), ae = T(U);
      _(U), _(xe), fe((G, De, Be, dt) => {
        ee(Ue, `${Tw[q] ?? ""}:`), In(Ye, G), ee(ie, `${De ?? ""}%`), ee(ae, `${Be ?? ""} of ${dt ?? ""} requested`);
      }, [
        () => Math.round(i(he).percent * 100),
        () => Math.round(i(he).percent * 100),
        () => Ur(i(he).granted),
        () => Ur(i(he).requested)
      ]), oe("input", Ye, (G) => Fh(q, Number(G.currentTarget.value) / 100)), j(_e3, xe);
    }), _(M);
    var A = x(M, 2), L = x(T(A), 2), S = x(T(L), 2), C = T(S, true);
    _(S);
    var E = x(S, 4);
    let R;
    var F = T(E, true);
    _(E);
    var $ = x(E, 4), D = T($, true);
    _($);
    var W = x($, 4), me = T(W, true);
    _(W), _(L), _(A);
    var be = x(A, 2), K = T(be), re = T(K);
    Lt(re), un(), _(K);
    var X = x(K, 2), Q = T(X);
    Lt(Q), un(), _(X), _(be);
    var ue = x(be, 2), Y = T(ue);
    {
      var pe = (_e3) => {
        var q = S0();
        oe("click", q, function(...he) {
          Pw == null ? void 0 : Pw.apply(this, he);
        }), j(_e3, q);
      };
      Ie(Y, (_e3) => {
        i(t).waiting && _e3(pe);
      });
    }
    var Se = x(Y, 2), Ce = T(Se, true);
    _(Se), _(ue), _(l), fe((_e3, q, he, xe) => {
      In(g, i(t).tax), ee(k, `${i(t).tax ?? ""}%`), ee(C, _e3), R = et(E, 1, "", null, R, {
        negative: i(t).cashFlow < 0,
        positive: i(t).cashFlow > 0
      }), ee(F, q), ee(D, he), ee(me, xe), On(re, i(t).auto), On(Q, i(r)), Se.disabled = !i(r) && !i(t).waiting, ee(Ce, i(t).waiting ? "Accept and continue" : "Continue");
    }, [
      () => Ur(i(t).collected),
      () => Ur(i(t).cashFlow),
      () => Ur(i(t).previous),
      () => Ur(i(t).current)
    ]), oe("input", g, (_e3) => Mc(Number(_e3.currentTarget.value))), oe("change", re, (_e3) => Aw(_e3.currentTarget.checked)), oe("change", Q, s), oe("click", Se, o), j(n, l), Pt();
  }
  dn([
    "input",
    "change",
    "click"
  ]);
  const Ls = "/tmp/micropolis-scratch.cty";
  function Wh(n) {
    const e = n.FS;
    if (!e) throw new Error("the engine was built without its file system exported (makefile EXPORTED_RUNTIME_METHODS)");
    try {
      e.mkdir("/tmp");
    } catch {
    }
    return e;
  }
  function bo(n, e) {
    const t = Wh(n);
    if (!e.saveFile(Ls)) throw new Error("the engine could not save the city");
    const r = t.readFile(Ls).slice();
    return t.unlink(Ls), r;
  }
  function Gl(n, e, t) {
    const r = Wh(n);
    r.writeFile(Ls, t);
    const s = e.loadCity(Ls);
    return r.unlink(Ls), s;
  }
  const E0 = "micropolis", jo = "cities";
  function A0() {
    return new Promise((n, e) => {
      const t = indexedDB.open(E0, 1);
      t.onupgradeneeded = () => {
        t.result.objectStoreNames.contains(jo) || t.result.createObjectStore(jo, {
          keyPath: "id"
        });
      }, t.onsuccess = () => n(t.result), t.onerror = () => e(t.error);
    });
  }
  async function Zo(n, e) {
    const t = await A0();
    try {
      return await new Promise((r, s) => {
        const o = e(t.transaction(jo, n).objectStore(jo));
        o.onsuccess = () => r(o.result), o.onerror = () => s(o.error);
      });
    } finally {
      t.close();
    }
  }
  async function M0() {
    return (await Zo("readonly", (e) => e.getAll())).map(({ bytes: e, game: t, ...r }) => r).sort((e, t) => t.savedAt - e.savedAt);
  }
  async function P0(n) {
    const e = {
      ...n,
      id: n.id ?? crypto.randomUUID(),
      savedAt: Date.now()
    };
    await Zo("readwrite", (o) => o.put(e));
    const { bytes: t, game: r, ...s } = e;
    return s;
  }
  async function Ga(n) {
    return Zo("readonly", (e) => e.get(n));
  }
  async function C0(n) {
    await Zo("readwrite", (e) => e.delete(n));
  }
  function ro(n, e) {
    const t = URL.createObjectURL(new Blob([
      n
    ], {
      type: "application/octet-stream"
    })), r = document.createElement("a");
    r.href = t, r.download = e, r.click(), setTimeout(() => URL.revokeObjectURL(t), 1e3);
  }
  const R0 = (n) => `${n.trim().replace(/[^A-Za-z0-9]+/g, "-").replace(/^-|-$/g, "") || "city"}.cty`, Lc = Symbol.for("yaml.alias"), Xl = Symbol.for("yaml.document"), qr = Symbol.for("yaml.map"), zh = Symbol.for("yaml.pair"), _r = Symbol.for("yaml.scalar"), js = Symbol.for("yaml.seq"), or = Symbol.for("yaml.node.type"), Vs = (n) => !!n && typeof n == "object" && n[or] === Lc, Fi = (n) => !!n && typeof n == "object" && n[or] === Xl, Ni = (n) => !!n && typeof n == "object" && n[or] === qr, gn = (n) => !!n && typeof n == "object" && n[or] === zh, rn = (n) => !!n && typeof n == "object" && n[or] === _r, Di = (n) => !!n && typeof n == "object" && n[or] === js;
  function mn(n) {
    if (n && typeof n == "object") switch (n[or]) {
      case qr:
      case js:
        return true;
    }
    return false;
  }
  function vn(n) {
    if (n && typeof n == "object") switch (n[or]) {
      case Lc:
      case qr:
      case _r:
      case js:
        return true;
    }
    return false;
  }
  const Hh = (n) => (rn(n) || mn(n)) && !!n.anchor, ns = Symbol("break visit"), L0 = Symbol("skip children"), wi = Symbol("remove node");
  function qs(n, e) {
    const t = I0(e);
    Fi(n) ? Ms(null, n.contents, t, Object.freeze([
      n
    ])) === wi && (n.contents = null) : Ms(null, n, t, Object.freeze([]));
  }
  qs.BREAK = ns;
  qs.SKIP = L0;
  qs.REMOVE = wi;
  function Ms(n, e, t, r) {
    const s = O0(n, e, t, r);
    if (vn(s) || gn(s)) return F0(n, r, s), Ms(n, s, t, r);
    if (typeof s != "symbol") {
      if (mn(e)) {
        r = Object.freeze(r.concat(e));
        for (let o = 0; o < e.items.length; ++o) {
          const l = Ms(o, e.items[o], t, r);
          if (typeof l == "number") o = l - 1;
          else {
            if (l === ns) return ns;
            l === wi && (e.items.splice(o, 1), o -= 1);
          }
        }
      } else if (gn(e)) {
        r = Object.freeze(r.concat(e));
        const o = Ms("key", e.key, t, r);
        if (o === ns) return ns;
        o === wi && (e.key = null);
        const l = Ms("value", e.value, t, r);
        if (l === ns) return ns;
        l === wi && (e.value = null);
      }
    }
    return s;
  }
  function I0(n) {
    return typeof n == "object" && (n.Collection || n.Node || n.Value) ? Object.assign({
      Alias: n.Node,
      Map: n.Node,
      Scalar: n.Node,
      Seq: n.Node
    }, n.Value && {
      Map: n.Value,
      Scalar: n.Value,
      Seq: n.Value
    }, n.Collection && {
      Map: n.Collection,
      Seq: n.Collection
    }, n) : n;
  }
  function O0(n, e, t, r) {
    var _a2, _b2, _c2, _d2, _e3;
    if (typeof t == "function") return t(n, e, r);
    if (Ni(e)) return (_a2 = t.Map) == null ? void 0 : _a2.call(t, n, e, r);
    if (Di(e)) return (_b2 = t.Seq) == null ? void 0 : _b2.call(t, n, e, r);
    if (gn(e)) return (_c2 = t.Pair) == null ? void 0 : _c2.call(t, n, e, r);
    if (rn(e)) return (_d2 = t.Scalar) == null ? void 0 : _d2.call(t, n, e, r);
    if (Vs(e)) return (_e3 = t.Alias) == null ? void 0 : _e3.call(t, n, e, r);
  }
  function F0(n, e, t) {
    const r = e[e.length - 1];
    if (mn(r)) r.items[n] = t;
    else if (gn(r)) n === "key" ? r.key = t : r.value = t;
    else if (Fi(r)) r.contents = t;
    else {
      const s = Vs(r) ? "alias" : "scalar";
      throw new Error(`Cannot replace node with ${s} parent`);
    }
  }
  const N0 = {
    "!": "%21",
    ",": "%2C",
    "[": "%5B",
    "]": "%5D",
    "{": "%7B",
    "}": "%7D"
  }, D0 = (n) => n.replace(/[!,[\]{}]/g, (e) => N0[e]);
  class Bn {
    constructor(e, t) {
      this.docStart = null, this.docEnd = false, this.yaml = Object.assign({}, Bn.defaultYaml, e), this.tags = Object.assign({}, Bn.defaultTags, t);
    }
    clone() {
      const e = new Bn(this.yaml, this.tags);
      return e.docStart = this.docStart, e;
    }
    atDocument() {
      const e = new Bn(this.yaml, this.tags);
      switch (this.yaml.version) {
        case "1.1":
          this.atNextDocument = true;
          break;
        case "1.2":
          this.atNextDocument = false, this.yaml = {
            explicit: Bn.defaultYaml.explicit,
            version: "1.2"
          }, this.tags = Object.assign({}, Bn.defaultTags);
          break;
      }
      return e;
    }
    add(e, t) {
      this.atNextDocument && (this.yaml = {
        explicit: Bn.defaultYaml.explicit,
        version: "1.1"
      }, this.tags = Object.assign({}, Bn.defaultTags), this.atNextDocument = false);
      const r = e.trim().split(/[ \t]+/), s = r.shift();
      switch (s) {
        case "%TAG": {
          if (r.length !== 2 && (t(0, "%TAG directive should contain exactly two parts"), r.length < 2)) return false;
          const [o, l] = r;
          return this.tags[o] = l, true;
        }
        case "%YAML": {
          if (this.yaml.explicit = true, r.length !== 1) return t(0, "%YAML directive should contain exactly one part"), false;
          const [o] = r;
          if (o === "1.1" || o === "1.2") return this.yaml.version = o, true;
          {
            const l = /^\d+\.\d+$/.test(o);
            return t(6, `Unsupported YAML version ${o}`, l), false;
          }
        }
        default:
          return t(0, `Unknown directive ${s}`, true), false;
      }
    }
    tagName(e, t) {
      if (e === "!") return "!";
      if (e[0] !== "!") return t(`Not a valid tag: ${e}`), null;
      if (e[1] === "<") {
        const l = e.slice(2, -1);
        return l === "!" || l === "!!" ? (t(`Verbatim tags aren't resolved, so ${e} is invalid.`), null) : (e[e.length - 1] !== ">" && t("Verbatim tags must end with a >"), l);
      }
      const [, r, s] = e.match(/^(.*!)([^!]*)$/s);
      s || t(`The ${e} tag has no suffix`);
      const o = this.tags[r];
      if (o) try {
        return o + decodeURIComponent(s);
      } catch (l) {
        return t(String(l)), null;
      }
      return r === "!" ? e : (t(`Could not resolve tag: ${e}`), null);
    }
    tagString(e) {
      for (const [t, r] of Object.entries(this.tags)) if (e.startsWith(r)) return t + D0(e.substring(r.length));
      return e[0] === "!" ? e : `!<${e}>`;
    }
    toString(e) {
      const t = this.yaml.explicit ? [
        `%YAML ${this.yaml.version || "1.2"}`
      ] : [], r = Object.entries(this.tags);
      let s;
      if (e && r.length > 0 && vn(e.contents)) {
        const o = {};
        qs(e.contents, (l, u) => {
          vn(u) && u.tag && (o[u.tag] = true);
        }), s = Object.keys(o);
      } else s = [];
      for (const [o, l] of r) o === "!!" && l === "tag:yaml.org,2002:" || (!e || s.some((u) => u.startsWith(l))) && t.push(`%TAG ${o} ${l}`);
      return t.join(`
`);
    }
  }
  Bn.defaultYaml = {
    explicit: false,
    version: "1.2"
  };
  Bn.defaultTags = {
    "!!": "tag:yaml.org,2002:"
  };
  function jh(n) {
    if (/[\x00-\x19\s,[\]{}]/.test(n)) {
      const t = `Anchor must not contain whitespace or control characters: ${JSON.stringify(n)}`;
      throw new Error(t);
    }
    return true;
  }
  function Vh(n) {
    const e = /* @__PURE__ */ new Set();
    return qs(n, {
      Value(t, r) {
        r.anchor && e.add(r.anchor);
      }
    }), e;
  }
  function qh(n, e) {
    for (let t = 1; ; ++t) {
      const r = `${n}${t}`;
      if (!e.has(r)) return r;
    }
  }
  function B0(n, e) {
    const t = [], r = /* @__PURE__ */ new Map();
    let s = null;
    return {
      onAnchor: (o) => {
        t.push(o), s ?? (s = Vh(n));
        const l = qh(e, s);
        return s.add(l), l;
      },
      setAnchors: () => {
        for (const o of t) {
          const l = r.get(o);
          if (typeof l == "object" && l.anchor && (rn(l.node) || mn(l.node))) l.node.anchor = l.anchor;
          else {
            const u = new Error("Failed to resolve repeated object (this should not happen)");
            throw u.source = o, u;
          }
        }
      },
      sourceObjects: r
    };
  }
  function Ps(n, e, t, r) {
    if (r && typeof r == "object") if (Array.isArray(r)) for (let s = 0, o = r.length; s < o; ++s) {
      const l = r[s], u = Ps(n, r, String(s), l);
      u === void 0 ? delete r[s] : u !== l && (r[s] = u);
    }
    else if (r instanceof Map) for (const s of Array.from(r.keys())) {
      const o = r.get(s), l = Ps(n, r, s, o);
      l === void 0 ? r.delete(s) : l !== o && r.set(s, l);
    }
    else if (r instanceof Set) for (const s of Array.from(r)) {
      const o = Ps(n, r, s, s);
      o === void 0 ? r.delete(s) : o !== s && (r.delete(s), r.add(o));
    }
    else for (const [s, o] of Object.entries(r)) {
      const l = Ps(n, r, s, o);
      l === void 0 ? delete r[s] : l !== o && (r[s] = l);
    }
    return n.call(e, t, r);
  }
  function sr(n, e, t) {
    if (Array.isArray(n)) return n.map((r, s) => sr(r, String(s), t));
    if (n && typeof n.toJSON == "function") {
      if (!t || !Hh(n)) return n.toJSON(e, t);
      const r = {
        aliasCount: 0,
        count: 1,
        res: void 0
      };
      t.anchors.set(n, r), t.onCreate = (o) => {
        r.res = o, delete t.onCreate;
      };
      const s = n.toJSON(e, t);
      return t.onCreate && t.onCreate(s), s;
    }
    return typeof n == "bigint" && !(t == null ? void 0 : t.keep) ? Number(n) : n;
  }
  class Ic {
    constructor(e) {
      Object.defineProperty(this, or, {
        value: e
      });
    }
    clone() {
      const e = Object.create(Object.getPrototypeOf(this), Object.getOwnPropertyDescriptors(this));
      return this.range && (e.range = this.range.slice()), e;
    }
    toJS(e, { mapAsMap: t, maxAliasCount: r, onAnchor: s, reviver: o } = {}) {
      if (!Fi(e)) throw new TypeError("A document argument is required");
      const l = {
        anchors: /* @__PURE__ */ new Map(),
        doc: e,
        keep: true,
        mapAsMap: t === true,
        mapKeyWarned: false,
        maxAliasCount: typeof r == "number" ? r : 100
      }, u = sr(this, "", l);
      if (typeof s == "function") for (const { count: d, res: f } of l.anchors.values()) s(f, d);
      return typeof o == "function" ? Ps(o, {
        "": u
      }, "", u) : u;
    }
  }
  class Oc extends Ic {
    constructor(e) {
      super(Lc), this.source = e, Object.defineProperty(this, "tag", {
        set() {
          throw new Error("Alias nodes cannot have tags");
        }
      });
    }
    resolve(e, t) {
      if ((t == null ? void 0 : t.maxAliasCount) === 0) throw new ReferenceError("Alias resolution is disabled");
      let r;
      (t == null ? void 0 : t.aliasResolveCache) ? r = t.aliasResolveCache : (r = [], qs(e, {
        Node: (o, l) => {
          (Vs(l) || Hh(l)) && r.push(l);
        }
      }), t && (t.aliasResolveCache = r));
      let s;
      for (const o of r) {
        if (o === this) break;
        o.anchor === this.source && (s = o);
      }
      return s;
    }
    toJSON(e, t) {
      if (!t) return {
        source: this.source
      };
      const { anchors: r, doc: s, maxAliasCount: o } = t, l = this.resolve(s, t);
      if (!l) {
        const d = `Unresolved alias (the anchor must be set before the alias): ${this.source}`;
        throw new ReferenceError(d);
      }
      let u = r.get(l);
      if (u || (sr(l, null, t), u = r.get(l)), (u == null ? void 0 : u.res) === void 0) {
        const d = "This should not happen: Alias anchor was not resolved?";
        throw new ReferenceError(d);
      }
      if (o >= 0 && (u.count += 1, u.aliasCount === 0 && (u.aliasCount = wo(s, l, r)), u.count * u.aliasCount > o)) {
        const d = "Excessive alias count indicates a resource exhaustion attack";
        throw new ReferenceError(d);
      }
      return u.res;
    }
    toString(e, t, r) {
      const s = `*${this.source}`;
      if (e) {
        if (jh(this.source), e.options.verifyAliasOrder && !e.anchors.has(this.source)) {
          const o = `Unresolved alias (the anchor must be set before the alias): ${this.source}`;
          throw new Error(o);
        }
        if (e.implicitKey) return `${s} `;
      }
      return s;
    }
  }
  function wo(n, e, t) {
    if (Vs(e)) {
      const r = e.resolve(n), s = t && r && t.get(r);
      return s ? s.count * s.aliasCount : 0;
    } else if (mn(e)) {
      let r = 0;
      for (const s of e.items) {
        const o = wo(n, s, t);
        o > r && (r = o);
      }
      return r;
    } else if (gn(e)) {
      const r = wo(n, e.key, t), s = wo(n, e.value, t);
      return Math.max(r, s);
    }
    return 1;
  }
  const Yh = (n) => !n || typeof n != "function" && typeof n != "object";
  class ht extends Ic {
    constructor(e) {
      super(_r), this.value = e;
    }
    toJSON(e, t) {
      return (t == null ? void 0 : t.keep) ? this.value : sr(this.value, e, t);
    }
    toString() {
      return String(this.value);
    }
  }
  ht.BLOCK_FOLDED = "BLOCK_FOLDED";
  ht.BLOCK_LITERAL = "BLOCK_LITERAL";
  ht.PLAIN = "PLAIN";
  ht.QUOTE_DOUBLE = "QUOTE_DOUBLE";
  ht.QUOTE_SINGLE = "QUOTE_SINGLE";
  const $0 = "tag:yaml.org,2002:";
  function U0(n, e, t) {
    if (e) {
      const r = t.filter((o) => o.tag === e), s = r.find((o) => !o.format) ?? r[0];
      if (!s) throw new Error(`Tag ${e} not found`);
      return s;
    }
    return t.find((r) => {
      var _a2;
      return ((_a2 = r.identify) == null ? void 0 : _a2.call(r, n)) && !r.format;
    });
  }
  function Pi(n, e, t) {
    var _a2, _b2, _c2;
    if (Fi(n) && (n = n.contents), vn(n)) return n;
    if (gn(n)) {
      const g = (_b2 = (_a2 = t.schema[qr]).createNode) == null ? void 0 : _b2.call(_a2, t.schema, null, t);
      return g.items.push(n), g;
    }
    (n instanceof String || n instanceof Number || n instanceof Boolean || typeof BigInt < "u" && n instanceof BigInt) && (n = n.valueOf());
    const { aliasDuplicateObjects: r, onAnchor: s, onTagObj: o, schema: l, sourceObjects: u } = t;
    let d;
    if (r && n && typeof n == "object") {
      if (d = u.get(n), d) return d.anchor ?? (d.anchor = s(n)), new Oc(d.anchor);
      d = {
        anchor: null,
        node: null
      }, u.set(n, d);
    }
    (e == null ? void 0 : e.startsWith("!!")) && (e = $0 + e.slice(2));
    let f = U0(n, e, l.tags);
    if (!f) {
      if (n && typeof n.toJSON == "function" && (n = n.toJSON()), !n || typeof n != "object") {
        const g = new ht(n);
        return d && (d.node = g), g;
      }
      f = n instanceof Map ? l[qr] : Symbol.iterator in Object(n) ? l[js] : l[qr];
    }
    o && (o(f), delete t.onTagObj);
    const v = (f == null ? void 0 : f.createNode) ? f.createNode(t.schema, n, t) : typeof ((_c2 = f == null ? void 0 : f.nodeClass) == null ? void 0 : _c2.from) == "function" ? f.nodeClass.from(t.schema, n, t) : new ht(n);
    return e ? v.tag = e : f.default || (v.tag = f.tag), d && (d.node = v), v;
  }
  function Vo(n, e, t) {
    let r = t;
    for (let s = e.length - 1; s >= 0; --s) {
      const o = e[s];
      if (typeof o == "number" && Number.isInteger(o) && o >= 0) {
        const l = [];
        l[o] = r, r = l;
      } else r = /* @__PURE__ */ new Map([
        [
          o,
          r
        ]
      ]);
    }
    return Pi(r, void 0, {
      aliasDuplicateObjects: false,
      keepUndefined: false,
      onAnchor: () => {
        throw new Error("This should not happen, please report a bug.");
      },
      schema: n,
      sourceObjects: /* @__PURE__ */ new Map()
    });
  }
  const li = (n) => n == null || typeof n == "object" && !!n[Symbol.iterator]().next().done;
  class Gh extends Ic {
    constructor(e, t) {
      super(e), Object.defineProperty(this, "schema", {
        value: t,
        configurable: true,
        enumerable: false,
        writable: true
      });
    }
    clone(e) {
      const t = Object.create(Object.getPrototypeOf(this), Object.getOwnPropertyDescriptors(this));
      return e && (t.schema = e), t.items = t.items.map((r) => vn(r) || gn(r) ? r.clone(e) : r), this.range && (t.range = this.range.slice()), t;
    }
    addIn(e, t) {
      if (li(e)) this.add(t);
      else {
        const [r, ...s] = e, o = this.get(r, true);
        if (mn(o)) o.addIn(s, t);
        else if (o === void 0 && this.schema) this.set(r, Vo(this.schema, s, t));
        else throw new Error(`Expected YAML collection at ${r}. Remaining path: ${s}`);
      }
    }
    deleteIn(e) {
      const [t, ...r] = e;
      if (r.length === 0) return this.delete(t);
      const s = this.get(t, true);
      if (mn(s)) return s.deleteIn(r);
      throw new Error(`Expected YAML collection at ${t}. Remaining path: ${r}`);
    }
    getIn(e, t) {
      const [r, ...s] = e, o = this.get(r, true);
      return s.length === 0 ? !t && rn(o) ? o.value : o : mn(o) ? o.getIn(s, t) : void 0;
    }
    hasAllNullValues(e) {
      return this.items.every((t) => {
        if (!gn(t)) return false;
        const r = t.value;
        return r == null || e && rn(r) && r.value == null && !r.commentBefore && !r.comment && !r.tag;
      });
    }
    hasIn(e) {
      const [t, ...r] = e;
      if (r.length === 0) return this.has(t);
      const s = this.get(t, true);
      return mn(s) ? s.hasIn(r) : false;
    }
    setIn(e, t) {
      const [r, ...s] = e;
      if (s.length === 0) this.set(r, t);
      else {
        const o = this.get(r, true);
        if (mn(o)) o.setIn(s, t);
        else if (o === void 0 && this.schema) this.set(r, Vo(this.schema, s, t));
        else throw new Error(`Expected YAML collection at ${r}. Remaining path: ${s}`);
      }
    }
  }
  const W0 = (n) => n.replace(/^(?!$)(?: $)?/gm, "#");
  function Er(n, e) {
    return /^\n+$/.test(n) ? n.substring(1) : e ? n.replace(/^(?! *$)/gm, e) : n;
  }
  const as = (n, e, t) => n.endsWith(`
`) ? Er(t, e) : t.includes(`
`) ? `
` + Er(t, e) : (n.endsWith(" ") ? "" : " ") + t, Xh = "flow", Kl = "block", _o = "quoted";
  function ea(n, e, t = "flow", { indentAtStart: r, lineWidth: s = 80, minContentWidth: o = 20, onFold: l, onOverflow: u } = {}) {
    if (!s || s < 0) return n;
    s < o && (o = 0);
    const d = Math.max(1 + o, 1 + s - e.length);
    if (n.length <= d) return n;
    const f = [], v = {};
    let g = s - e.length;
    typeof r == "number" && (r > s - Math.max(2, o) ? f.push(0) : g = s - r);
    let y, k, M = false, m = -1, A = -1, L = -1;
    t === Kl && (m = ud(n, m, e.length), m !== -1 && (g = m + d));
    for (let C; C = n[m += 1]; ) {
      if (t === _o && C === "\\") {
        switch (A = m, n[m + 1]) {
          case "x":
            m += 3;
            break;
          case "u":
            m += 5;
            break;
          case "U":
            m += 9;
            break;
          default:
            m += 1;
        }
        L = m;
      }
      if (C === `
`) t === Kl && (m = ud(n, m, e.length)), g = m + e.length + d, y = void 0;
      else {
        if (C === " " && k && k !== " " && k !== `
` && k !== "	") {
          const E = n[m + 1];
          E && E !== " " && E !== `
` && E !== "	" && (y = m);
        }
        if (m >= g) if (y) f.push(y), g = y + d, y = void 0;
        else if (t === _o) {
          for (; k === " " || k === "	"; ) k = C, C = n[m += 1], M = true;
          const E = m > L + 1 ? m - 2 : A - 1;
          if (v[E]) return n;
          f.push(E), v[E] = true, g = E + d, y = void 0;
        } else M = true;
      }
      k = C;
    }
    if (M && u && u(), f.length === 0) return n;
    l && l();
    let S = n.slice(0, f[0]);
    for (let C = 0; C < f.length; ++C) {
      const E = f[C], R = f[C + 1] || n.length;
      E === 0 ? S = `
${e}${n.slice(0, R)}` : (t === _o && v[E] && (S += `${n[E]}\\`), S += `
${e}${n.slice(E + 1, R)}`);
    }
    return S;
  }
  function ud(n, e, t) {
    let r = e, s = e + 1, o = n[s];
    for (; o === " " || o === "	"; ) if (e < s + t) o = n[++e];
    else {
      do
        o = n[++e];
      while (o && o !== `
`);
      r = e, s = e + 1, o = n[s];
    }
    return r;
  }
  const ta = (n, e) => ({
    indentAtStart: e ? n.indent.length : n.indentAtStart,
    lineWidth: n.options.lineWidth,
    minContentWidth: n.options.minContentWidth
  }), na = (n) => /^(%|---|\.\.\.)/m.test(n);
  function z0(n, e, t) {
    if (!e || e < 0) return false;
    const r = e - t, s = n.length;
    if (s <= r) return false;
    for (let o = 0, l = 0; o < s; ++o) if (n[o] === `
`) {
      if (o - l > r) return true;
      if (l = o + 1, s - l <= r) return false;
    }
    return true;
  }
  function _i(n, e) {
    const t = JSON.stringify(n);
    if (e.options.doubleQuotedAsJSON) return t;
    const { implicitKey: r } = e, s = e.options.doubleQuotedMinMultiLineLength, o = e.indent || (na(n) ? "  " : "");
    let l = "", u = 0;
    for (let d = 0, f = t[d]; f; f = t[++d]) if (f === " " && t[d + 1] === "\\" && t[d + 2] === "n" && (l += t.slice(u, d) + "\\ ", d += 1, u = d, f = "\\"), f === "\\") switch (t[d + 1]) {
      case "u":
        {
          l += t.slice(u, d);
          const v = t.substr(d + 2, 4);
          switch (v) {
            case "0000":
              l += "\\0";
              break;
            case "0007":
              l += "\\a";
              break;
            case "000b":
              l += "\\v";
              break;
            case "001b":
              l += "\\e";
              break;
            case "0085":
              l += "\\N";
              break;
            case "00a0":
              l += "\\_";
              break;
            case "2028":
              l += "\\L";
              break;
            case "2029":
              l += "\\P";
              break;
            default:
              v.substr(0, 2) === "00" ? l += "\\x" + v.substr(2) : l += t.substr(d, 6);
          }
          d += 5, u = d + 1;
        }
        break;
      case "n":
        if (r || t[d + 2] === '"' || t.length < s) d += 1;
        else {
          for (l += t.slice(u, d) + `

`; t[d + 2] === "\\" && t[d + 3] === "n" && t[d + 4] !== '"'; ) l += `
`, d += 2;
          l += o, t[d + 2] === " " && (l += "\\"), d += 1, u = d + 1;
        }
        break;
      default:
        d += 1;
    }
    return l = u ? l + t.slice(u) : t, r ? l : ea(l, o, _o, ta(e, false));
  }
  function Jl(n, e) {
    if (e.options.singleQuote === false || e.implicitKey && n.includes(`
`) || /[ \t]\n|\n[ \t]/.test(n)) return _i(n, e);
    const t = e.indent || (na(n) ? "  " : ""), r = "'" + n.replace(/'/g, "''").replace(/\n+/g, `$&
${t}`) + "'";
    return e.implicitKey ? r : ea(r, t, Xh, ta(e, false));
  }
  function Cs(n, e) {
    const { singleQuote: t } = e.options;
    let r;
    if (t === false) r = _i;
    else {
      const s = n.includes('"'), o = n.includes("'");
      s && !o ? r = Jl : o && !s ? r = _i : r = t ? Jl : _i;
    }
    return r(n, e);
  }
  let Ql;
  try {
    Ql = new RegExp(`(^|(?<!
))
+(?!
|$)`, "g");
  } catch {
    Ql = /\n+(?!\n|$)/g;
  }
  function ko({ comment: n, type: e, value: t }, r, s, o) {
    const { blockQuote: l, commentString: u, lineWidth: d } = r.options;
    if (!l || /\n[\t ]+$/.test(t)) return Cs(t, r);
    const f = r.indent || (r.forceBlockIndent || na(t) ? "  " : ""), v = l === "literal" ? true : l === "folded" || e === ht.BLOCK_FOLDED ? false : e === ht.BLOCK_LITERAL ? true : !z0(t, d, f.length);
    if (!t) return v ? `|
` : `>
`;
    let g, y;
    for (y = t.length; y > 0; --y) {
      const R = t[y - 1];
      if (R !== `
` && R !== "	" && R !== " ") break;
    }
    let k = t.substring(y);
    const M = k.indexOf(`
`);
    M === -1 ? g = "-" : t === k || M !== k.length - 1 ? (g = "+", o && o()) : g = "", k && (t = t.slice(0, -k.length), k[k.length - 1] === `
` && (k = k.slice(0, -1)), k = k.replace(Ql, `$&${f}`));
    let m = false, A, L = -1;
    for (A = 0; A < t.length; ++A) {
      const R = t[A];
      if (R === " ") m = true;
      else if (R === `
`) L = A;
      else break;
    }
    let S = t.substring(0, L < A ? L + 1 : A);
    S && (t = t.substring(S.length), S = S.replace(/\n+/g, `$&${f}`));
    let E = (m ? f ? "2" : "1" : "") + g;
    if (n && (E += " " + u(n.replace(/ ?[\r\n]+/g, " ")), s && s()), !v) {
      const R = t.replace(/\n+/g, `
$&`).replace(/(?:^|\n)([\t ].*)(?:([\n\t ]*)\n(?![\n\t ]))?/g, "$1$2").replace(/\n+/g, `$&${f}`);
      let F = false;
      const $ = ta(r, true);
      l !== "folded" && e !== ht.BLOCK_FOLDED && ($.onOverflow = () => {
        F = true;
      });
      const D = ea(`${S}${R}${k}`, f, Kl, $);
      if (!F) return `>${E}
${f}${D}`;
    }
    return t = t.replace(/\n+/g, `$&${f}`), `|${E}
${f}${S}${t}${k}`;
  }
  function H0(n, e, t, r) {
    const { type: s, value: o } = n, { actualString: l, implicitKey: u, indent: d, indentStep: f, inFlow: v } = e;
    if (u && o.includes(`
`) || v && /[[\]{},]/.test(o)) return Cs(o, e);
    if (/^[\n\t ,[\]{}#&*!|>'"%@`]|^[?-]$|^[?-][ \t]|[\n:][ \t]|[ \t]\n|[\n\t ]#|[\n\t :]$/.test(o)) return u || v || !o.includes(`
`) ? Cs(o, e) : ko(n, e, t, r);
    if (!u && !v && s !== ht.PLAIN && o.includes(`
`)) return ko(n, e, t, r);
    if (na(o)) {
      if (d === "") return e.forceBlockIndent = true, ko(n, e, t, r);
      if (u && d === f) return Cs(o, e);
    }
    const g = o.replace(/\n+/g, `$&
${d}`);
    if (l) {
      const y = (m) => {
        var _a2;
        return m.default && m.tag !== "tag:yaml.org,2002:str" && ((_a2 = m.test) == null ? void 0 : _a2.test(g));
      }, { compat: k, tags: M } = e.doc.schema;
      if (M.some(y) || (k == null ? void 0 : k.some(y))) return Cs(o, e);
    }
    return u ? g : ea(g, d, Xh, ta(e, false));
  }
  function Fc(n, e, t, r) {
    const { implicitKey: s, inFlow: o } = e, l = typeof n.value == "string" ? n : Object.assign({}, n, {
      value: String(n.value)
    });
    let { type: u } = n;
    u !== ht.QUOTE_DOUBLE && /[\x00-\x08\x0b-\x1f\x7f-\x9f\u{D800}-\u{DFFF}]/u.test(l.value) && (u = ht.QUOTE_DOUBLE);
    const d = (v) => {
      switch (v) {
        case ht.BLOCK_FOLDED:
        case ht.BLOCK_LITERAL:
          return s || o ? Cs(l.value, e) : ko(l, e, t, r);
        case ht.QUOTE_DOUBLE:
          return _i(l.value, e);
        case ht.QUOTE_SINGLE:
          return Jl(l.value, e);
        case ht.PLAIN:
          return H0(l, e, t, r);
        default:
          return null;
      }
    };
    let f = d(u);
    if (f === null) {
      const { defaultKeyType: v, defaultStringType: g } = e.options, y = s && v || g;
      if (f = d(y), f === null) throw new Error(`Unsupported default string type ${y}`);
    }
    return f;
  }
  function Kh(n, e) {
    const t = Object.assign({
      blockQuote: true,
      commentString: W0,
      defaultKeyType: null,
      defaultStringType: "PLAIN",
      directives: null,
      doubleQuotedAsJSON: false,
      doubleQuotedMinMultiLineLength: 40,
      falseStr: "false",
      flowCollectionPadding: true,
      indentSeq: true,
      lineWidth: 80,
      minContentWidth: 20,
      nullStr: "null",
      simpleKeys: false,
      singleQuote: null,
      trailingComma: false,
      trueStr: "true",
      verifyAliasOrder: true
    }, n.schema.toStringOptions, e);
    let r;
    switch (t.collectionStyle) {
      case "block":
        r = false;
        break;
      case "flow":
        r = true;
        break;
      default:
        r = null;
    }
    return {
      anchors: /* @__PURE__ */ new Set(),
      doc: n,
      flowCollectionPadding: t.flowCollectionPadding ? " " : "",
      indent: "",
      indentStep: typeof t.indent == "number" ? " ".repeat(t.indent) : "  ",
      inFlow: r,
      options: t
    };
  }
  function j0(n, e) {
    var _a2;
    if (e.tag) {
      const s = n.filter((o) => o.tag === e.tag);
      if (s.length > 0) return s.find((o) => o.format === e.format) ?? s[0];
    }
    let t, r;
    if (rn(e)) {
      r = e.value;
      let s = n.filter((o) => {
        var _a3;
        return (_a3 = o.identify) == null ? void 0 : _a3.call(o, r);
      });
      if (s.length > 1) {
        const o = s.filter((l) => l.test);
        o.length > 0 && (s = o);
      }
      t = s.find((o) => o.format === e.format) ?? s.find((o) => !o.format);
    } else r = e, t = n.find((s) => s.nodeClass && r instanceof s.nodeClass);
    if (!t) {
      const s = ((_a2 = r == null ? void 0 : r.constructor) == null ? void 0 : _a2.name) ?? (r === null ? "null" : typeof r);
      throw new Error(`Tag not resolved for ${s} value`);
    }
    return t;
  }
  function V0(n, e, { anchors: t, doc: r }) {
    if (!r.directives) return "";
    const s = [], o = (rn(n) || mn(n)) && n.anchor;
    o && jh(o) && (t.add(o), s.push(`&${o}`));
    const l = n.tag ?? (e.default ? null : e.tag);
    return l && s.push(r.directives.tagString(l)), s.join(" ");
  }
  function Us(n, e, t, r) {
    var _a2;
    if (gn(n)) return n.toString(e, t, r);
    if (Vs(n)) {
      if (e.doc.directives) return n.toString(e);
      if ((_a2 = e.resolvedAliases) == null ? void 0 : _a2.has(n)) throw new TypeError("Cannot stringify circular structure without alias nodes");
      e.resolvedAliases ? e.resolvedAliases.add(n) : e.resolvedAliases = /* @__PURE__ */ new Set([
        n
      ]), n = n.resolve(e.doc);
    }
    let s;
    const o = vn(n) ? n : e.doc.createNode(n, {
      onTagObj: (d) => s = d
    });
    s ?? (s = j0(e.doc.schema.tags, o));
    const l = V0(o, s, e);
    l.length > 0 && (e.indentAtStart = (e.indentAtStart ?? 0) + l.length + 1);
    const u = typeof s.stringify == "function" ? s.stringify(o, e, t, r) : rn(o) ? Fc(o, e, t, r) : o.toString(e, t, r);
    return l ? rn(o) || u[0] === "{" || u[0] === "[" ? `${l} ${u}` : `${l}
${e.indent}${u}` : u;
  }
  function q0({ key: n, value: e }, t, r, s) {
    const { allNullValues: o, doc: l, indent: u, indentStep: d, options: { commentString: f, indentSeq: v, simpleKeys: g } } = t;
    let y = vn(n) && n.comment || null;
    if (g) {
      if (y) throw new Error("With simple keys, key nodes cannot have comments");
      if (mn(n) || !vn(n) && typeof n == "object") {
        const $ = "With simple keys, collection cannot be used as a key value";
        throw new Error($);
      }
    }
    let k = !g && (!n || y && e == null && !t.inFlow || mn(n) || (rn(n) ? n.type === ht.BLOCK_FOLDED || n.type === ht.BLOCK_LITERAL : typeof n == "object"));
    t = Object.assign({}, t, {
      allNullValues: false,
      implicitKey: !k && (g || !o),
      indent: u + d
    });
    let M = false, m = false, A = Us(n, t, () => M = true, () => m = true);
    if (!k && !t.inFlow && A.length > 1024) {
      if (g) throw new Error("With simple keys, single line scalar must not span more than 1024 characters");
      k = true;
    }
    if (t.inFlow) {
      if (o || e == null) return M && r && r(), A === "" ? "?" : k ? `? ${A}` : A;
    } else if (o && !g || e == null && k) return A = `? ${A}`, y && !M ? A += as(A, t.indent, f(y)) : m && s && s(), A;
    M && (y = null), k ? (y && (A += as(A, t.indent, f(y))), A = `? ${A}
${u}:`) : (A = `${A}:`, y && (A += as(A, t.indent, f(y))));
    let L, S, C;
    vn(e) ? (L = !!e.spaceBefore, S = e.commentBefore, C = e.comment) : (L = false, S = null, C = null, e && typeof e == "object" && (e = l.createNode(e))), t.implicitKey = false, !k && !y && rn(e) && (t.indentAtStart = A.length + 1), m = false, !v && d.length >= 2 && !t.inFlow && !k && Di(e) && !e.flow && !e.tag && !e.anchor && (t.indent = t.indent.substring(2));
    let E = false;
    const R = Us(e, t, () => E = true, () => m = true);
    let F = " ";
    if (y || L || S) {
      if (F = L ? `
` : "", S) {
        const $ = f(S);
        F += `
${Er($, t.indent)}`;
      }
      R === "" && !t.inFlow ? F === `
` && C && (F = `

`) : F += `
${t.indent}`;
    } else if (!k && mn(e)) {
      const $ = R[0], D = R.indexOf(`
`), W = D !== -1, me = t.inFlow ?? e.flow ?? e.items.length === 0;
      if (W || !me) {
        let be = false;
        if (W && ($ === "&" || $ === "!")) {
          let K = R.indexOf(" ");
          $ === "&" && K !== -1 && K < D && R[K + 1] === "!" && (K = R.indexOf(" ", K + 1)), (K === -1 || D < K) && (be = true);
        }
        be || (F = `
${t.indent}`);
      }
    } else (R === "" || R[0] === `
`) && (F = "");
    return A += F + R, t.inFlow ? E && r && r() : C && !E ? A += as(A, t.indent, f(C)) : m && s && s(), A;
  }
  function Jh(n, e) {
    (n === "debug" || n === "warn") && console.warn(e);
  }
  const so = "<<", Lr = {
    identify: (n) => n === so || typeof n == "symbol" && n.description === so,
    default: "key",
    tag: "tag:yaml.org,2002:merge",
    test: /^<<$/,
    resolve: () => Object.assign(new ht(Symbol(so)), {
      addToJSMap: Qh
    }),
    stringify: () => so
  }, Y0 = (n, e) => (Lr.identify(e) || rn(e) && (!e.type || e.type === ht.PLAIN) && Lr.identify(e.value)) && (n == null ? void 0 : n.doc.schema.tags.some((t) => t.tag === Lr.tag && t.default));
  function Qh(n, e, t) {
    const r = Zh(n, t);
    if (Di(r)) for (const s of r.items) Xa(n, e, s);
    else if (Array.isArray(r)) for (const s of r) Xa(n, e, s);
    else Xa(n, e, r);
  }
  function Xa(n, e, t) {
    const r = Zh(n, t);
    if (!Ni(r)) throw new Error("Merge sources must be maps or map aliases");
    const s = r.toJSON(null, n, Map);
    for (const [o, l] of s) e instanceof Map ? e.has(o) || e.set(o, l) : e instanceof Set ? e.add(o) : Object.prototype.hasOwnProperty.call(e, o) || Object.defineProperty(e, o, {
      value: l,
      writable: true,
      enumerable: true,
      configurable: true
    });
    return e;
  }
  function Zh(n, e) {
    return n && Vs(e) ? e.resolve(n.doc, n) : e;
  }
  function ef(n, e, { key: t, value: r }) {
    if (vn(t) && t.addToJSMap) t.addToJSMap(n, e, r);
    else if (Y0(n, t)) Qh(n, e, r);
    else {
      const s = sr(t, "", n);
      if (e instanceof Map) e.set(s, sr(r, s, n));
      else if (e instanceof Set) e.add(s);
      else {
        const o = G0(t, s, n), l = sr(r, o, n);
        o in e ? Object.defineProperty(e, o, {
          value: l,
          writable: true,
          enumerable: true,
          configurable: true
        }) : e[o] = l;
      }
    }
    return e;
  }
  function G0(n, e, t) {
    if (e === null) return "";
    if (typeof e != "object") return String(e);
    if (vn(n) && (t == null ? void 0 : t.doc)) {
      const r = Kh(t.doc, {});
      r.anchors = /* @__PURE__ */ new Set();
      for (const o of t.anchors.keys()) r.anchors.add(o.anchor);
      r.inFlow = true, r.inStringifyKey = true;
      const s = n.toString(r);
      if (!t.mapKeyWarned) {
        let o = JSON.stringify(s);
        o.length > 40 && (o = o.substring(0, 36) + '..."'), Jh(t.doc.options.logLevel, `Keys with collection values will be stringified due to JS Object restrictions: ${o}. Set mapAsMap: true to use object keys.`), t.mapKeyWarned = true;
      }
      return s;
    }
    return JSON.stringify(e);
  }
  function Nc(n, e, t) {
    const r = Pi(n, void 0, t), s = Pi(e, void 0, t);
    return new Un(r, s);
  }
  class Un {
    constructor(e, t = null) {
      Object.defineProperty(this, or, {
        value: zh
      }), this.key = e, this.value = t;
    }
    clone(e) {
      let { key: t, value: r } = this;
      return vn(t) && (t = t.clone(e)), vn(r) && (r = r.clone(e)), new Un(t, r);
    }
    toJSON(e, t) {
      const r = (t == null ? void 0 : t.mapAsMap) ? /* @__PURE__ */ new Map() : {};
      return ef(t, r, this);
    }
    toString(e, t, r) {
      return (e == null ? void 0 : e.doc) ? q0(this, e, t, r) : JSON.stringify(this);
    }
  }
  function tf(n, e, t) {
    return (e.inFlow ?? n.flow ? K0 : X0)(n, e, t);
  }
  function X0({ comment: n, items: e }, t, { blockItemPrefix: r, flowChars: s, itemIndent: o, onChompKeep: l, onComment: u }) {
    const { indent: d, options: { commentString: f } } = t, v = Object.assign({}, t, {
      indent: o,
      type: null
    });
    let g = false;
    const y = [];
    for (let M = 0; M < e.length; ++M) {
      const m = e[M];
      let A = null;
      if (vn(m)) !g && m.spaceBefore && y.push(""), qo(t, y, m.commentBefore, g), m.comment && (A = m.comment);
      else if (gn(m)) {
        const S = vn(m.key) ? m.key : null;
        S && (!g && S.spaceBefore && y.push(""), qo(t, y, S.commentBefore, g));
      }
      g = false;
      let L = Us(m, v, () => A = null, () => g = true);
      A && (L += as(L, o, f(A))), g && A && (g = false), y.push(r + L);
    }
    let k;
    if (y.length === 0) k = s.start + s.end;
    else {
      k = y[0];
      for (let M = 1; M < y.length; ++M) {
        const m = y[M];
        k += m ? `
${d}${m}` : `
`;
      }
    }
    return n ? (k += `
` + Er(f(n), d), u && u()) : g && l && l(), k;
  }
  function K0({ items: n }, e, { flowChars: t, itemIndent: r }) {
    const { indent: s, indentStep: o, flowCollectionPadding: l, options: { commentString: u } } = e;
    r += o;
    const d = Object.assign({}, e, {
      indent: r,
      inFlow: true,
      type: null
    });
    let f = false, v = 0;
    const g = [];
    for (let M = 0; M < n.length; ++M) {
      const m = n[M];
      let A = null;
      if (vn(m)) m.spaceBefore && g.push(""), qo(e, g, m.commentBefore, false), m.comment && (A = m.comment);
      else if (gn(m)) {
        const S = vn(m.key) ? m.key : null;
        S && (S.spaceBefore && g.push(""), qo(e, g, S.commentBefore, false), S.comment && (f = true));
        const C = vn(m.value) ? m.value : null;
        C ? (C.comment && (A = C.comment), C.commentBefore && (f = true)) : m.value == null && (S == null ? void 0 : S.comment) && (A = S.comment);
      }
      A && (f = true);
      let L = Us(m, d, () => A = null);
      f || (f = g.length > v || L.includes(`
`)), M < n.length - 1 ? L += "," : e.options.trailingComma && (e.options.lineWidth > 0 && (f || (f = g.reduce((S, C) => S + C.length + 2, 2) + (L.length + 2) > e.options.lineWidth)), f && (L += ",")), A && (L += as(L, r, u(A))), g.push(L), v = g.length;
    }
    const { start: y, end: k } = t;
    if (g.length === 0) return y + k;
    if (!f) {
      const M = g.reduce((m, A) => m + A.length + 2, 2);
      f = e.options.lineWidth > 0 && M > e.options.lineWidth;
    }
    if (f) {
      let M = y;
      for (const m of g) M += m ? `
${o}${s}${m}` : `
`;
      return `${M}
${s}${k}`;
    } else return `${y}${l}${g.join(" ")}${l}${k}`;
  }
  function qo({ indent: n, options: { commentString: e } }, t, r, s) {
    if (r && s && (r = r.replace(/^\n+/, "")), r) {
      const o = Er(e(r), n);
      t.push(o.trimStart());
    }
  }
  function ls(n, e) {
    const t = rn(e) ? e.value : e;
    for (const r of n) if (gn(r) && (r.key === e || r.key === t || rn(r.key) && r.key.value === t)) return r;
  }
  class rr extends Gh {
    static get tagName() {
      return "tag:yaml.org,2002:map";
    }
    constructor(e) {
      super(qr, e), this.items = [];
    }
    static from(e, t, r) {
      const { keepUndefined: s, replacer: o } = r, l = new this(e), u = (d, f) => {
        if (typeof o == "function") f = o.call(t, d, f);
        else if (Array.isArray(o) && !o.includes(d)) return;
        (f !== void 0 || s) && l.items.push(Nc(d, f, r));
      };
      if (t instanceof Map) for (const [d, f] of t) u(d, f);
      else if (t && typeof t == "object") for (const d of Object.keys(t)) u(d, t[d]);
      return typeof e.sortMapEntries == "function" && l.items.sort(e.sortMapEntries), l;
    }
    add(e, t) {
      var _a2;
      let r;
      gn(e) ? r = e : !e || typeof e != "object" || !("key" in e) ? r = new Un(e, e == null ? void 0 : e.value) : r = new Un(e.key, e.value);
      const s = ls(this.items, r.key), o = (_a2 = this.schema) == null ? void 0 : _a2.sortMapEntries;
      if (s) {
        if (!t) throw new Error(`Key ${r.key} already set`);
        rn(s.value) && Yh(r.value) ? s.value.value = r.value : s.value = r.value;
      } else if (o) {
        const l = this.items.findIndex((u) => o(r, u) < 0);
        l === -1 ? this.items.push(r) : this.items.splice(l, 0, r);
      } else this.items.push(r);
    }
    delete(e) {
      const t = ls(this.items, e);
      return t ? this.items.splice(this.items.indexOf(t), 1).length > 0 : false;
    }
    get(e, t) {
      var _a2;
      const s = (_a2 = ls(this.items, e)) == null ? void 0 : _a2.value;
      return (!t && rn(s) ? s.value : s) ?? void 0;
    }
    has(e) {
      return !!ls(this.items, e);
    }
    set(e, t) {
      this.add(new Un(e, t), true);
    }
    toJSON(e, t, r) {
      const s = r ? new r() : (t == null ? void 0 : t.mapAsMap) ? /* @__PURE__ */ new Map() : {};
      (t == null ? void 0 : t.onCreate) && t.onCreate(s);
      for (const o of this.items) ef(t, s, o);
      return s;
    }
    toString(e, t, r) {
      if (!e) return JSON.stringify(this);
      for (const s of this.items) if (!gn(s)) throw new Error(`Map items must all be pairs; found ${JSON.stringify(s)} instead`);
      return !e.allNullValues && this.hasAllNullValues(false) && (e = Object.assign({}, e, {
        allNullValues: true
      })), tf(this, e, {
        blockItemPrefix: "",
        flowChars: {
          start: "{",
          end: "}"
        },
        itemIndent: e.indent || "",
        onChompKeep: r,
        onComment: t
      });
    }
  }
  const Ys = {
    collection: "map",
    default: true,
    nodeClass: rr,
    tag: "tag:yaml.org,2002:map",
    resolve(n, e) {
      return Ni(n) || e("Expected a mapping for this tag"), n;
    },
    createNode: (n, e, t) => rr.from(n, e, t)
  };
  class fs extends Gh {
    static get tagName() {
      return "tag:yaml.org,2002:seq";
    }
    constructor(e) {
      super(js, e), this.items = [];
    }
    add(e) {
      this.items.push(e);
    }
    delete(e) {
      const t = io(e);
      return typeof t != "number" ? false : this.items.splice(t, 1).length > 0;
    }
    get(e, t) {
      const r = io(e);
      if (typeof r != "number") return;
      const s = this.items[r];
      return !t && rn(s) ? s.value : s;
    }
    has(e) {
      const t = io(e);
      return typeof t == "number" && t < this.items.length;
    }
    set(e, t) {
      const r = io(e);
      if (typeof r != "number") throw new Error(`Expected a valid index, not ${e}.`);
      const s = this.items[r];
      rn(s) && Yh(t) ? s.value = t : this.items[r] = t;
    }
    toJSON(e, t) {
      const r = [];
      (t == null ? void 0 : t.onCreate) && t.onCreate(r);
      let s = 0;
      for (const o of this.items) r.push(sr(o, String(s++), t));
      return r;
    }
    toString(e, t, r) {
      return e ? tf(this, e, {
        blockItemPrefix: "- ",
        flowChars: {
          start: "[",
          end: "]"
        },
        itemIndent: (e.indent || "") + "  ",
        onChompKeep: r,
        onComment: t
      }) : JSON.stringify(this);
    }
    static from(e, t, r) {
      const { replacer: s } = r, o = new this(e);
      if (t && Symbol.iterator in Object(t)) {
        let l = 0;
        for (let u of t) {
          if (typeof s == "function") {
            const d = t instanceof Set ? u : String(l++);
            u = s.call(t, d, u);
          }
          o.items.push(Pi(u, void 0, r));
        }
      }
      return o;
    }
  }
  function io(n) {
    let e = rn(n) ? n.value : n;
    return e && typeof e == "string" && (e = Number(e)), typeof e == "number" && Number.isInteger(e) && e >= 0 ? e : null;
  }
  const Gs = {
    collection: "seq",
    default: true,
    nodeClass: fs,
    tag: "tag:yaml.org,2002:seq",
    resolve(n, e) {
      return Di(n) || e("Expected a sequence for this tag"), n;
    },
    createNode: (n, e, t) => fs.from(n, e, t)
  }, ra = {
    identify: (n) => typeof n == "string",
    default: true,
    tag: "tag:yaml.org,2002:str",
    resolve: (n) => n,
    stringify(n, e, t, r) {
      return e = Object.assign({
        actualString: true
      }, e), Fc(n, e, t, r);
    }
  }, sa = {
    identify: (n) => n == null,
    createNode: () => new ht(null),
    default: true,
    tag: "tag:yaml.org,2002:null",
    test: /^(?:~|[Nn]ull|NULL)?$/,
    resolve: () => new ht(null),
    stringify: ({ source: n }, e) => typeof n == "string" && sa.test.test(n) ? n : e.options.nullStr
  }, Dc = {
    identify: (n) => typeof n == "boolean",
    default: true,
    tag: "tag:yaml.org,2002:bool",
    test: /^(?:[Tt]rue|TRUE|[Ff]alse|FALSE)$/,
    resolve: (n) => new ht(n[0] === "t" || n[0] === "T"),
    stringify({ source: n, value: e }, t) {
      if (n && Dc.test.test(n)) {
        const r = n[0] === "t" || n[0] === "T";
        if (e === r) return n;
      }
      return e ? t.options.trueStr : t.options.falseStr;
    }
  };
  function vr({ format: n, minFractionDigits: e, tag: t, value: r }) {
    if (typeof r == "bigint") return String(r);
    const s = typeof r == "number" ? r : Number(r);
    if (!isFinite(s)) return isNaN(s) ? ".nan" : s < 0 ? "-.inf" : ".inf";
    let o = Object.is(r, -0) ? "-0" : JSON.stringify(r);
    if (!n && e && (!t || t === "tag:yaml.org,2002:float") && /^-?\d/.test(o) && !o.includes("e")) {
      let l = o.indexOf(".");
      l < 0 && (l = o.length, o += ".");
      let u = e - (o.length - l - 1);
      for (; u-- > 0; ) o += "0";
    }
    return o;
  }
  const nf = {
    identify: (n) => typeof n == "number",
    default: true,
    tag: "tag:yaml.org,2002:float",
    test: /^(?:[-+]?\.(?:inf|Inf|INF)|\.nan|\.NaN|\.NAN)$/,
    resolve: (n) => n.slice(-3).toLowerCase() === "nan" ? NaN : n[0] === "-" ? Number.NEGATIVE_INFINITY : Number.POSITIVE_INFINITY,
    stringify: vr
  }, rf = {
    identify: (n) => typeof n == "number",
    default: true,
    tag: "tag:yaml.org,2002:float",
    format: "EXP",
    test: /^[-+]?(?:\.[0-9]+|[0-9]+(?:\.[0-9]*)?)[eE][-+]?[0-9]+$/,
    resolve: (n) => parseFloat(n),
    stringify(n) {
      const e = Number(n.value);
      return isFinite(e) ? e.toExponential() : vr(n);
    }
  }, sf = {
    identify: (n) => typeof n == "number",
    default: true,
    tag: "tag:yaml.org,2002:float",
    test: /^[-+]?(?:\.[0-9]+|[0-9]+\.[0-9]*)$/,
    resolve(n) {
      const e = new ht(parseFloat(n)), t = n.indexOf(".");
      return t !== -1 && n[n.length - 1] === "0" && (e.minFractionDigits = n.length - t - 1), e;
    },
    stringify: vr
  }, ia = (n) => typeof n == "bigint" || Number.isInteger(n), Bc = (n, e, t, { intAsBigInt: r }) => r ? BigInt(n) : parseInt(n.substring(e), t);
  function of(n, e, t) {
    const { value: r } = n;
    return ia(r) && r >= 0 ? t + r.toString(e) : vr(n);
  }
  const af = {
    identify: (n) => ia(n) && n >= 0,
    default: true,
    tag: "tag:yaml.org,2002:int",
    format: "OCT",
    test: /^0o[0-7]+$/,
    resolve: (n, e, t) => Bc(n, 2, 8, t),
    stringify: (n) => of(n, 8, "0o")
  }, lf = {
    identify: ia,
    default: true,
    tag: "tag:yaml.org,2002:int",
    test: /^[-+]?[0-9]+$/,
    resolve: (n, e, t) => Bc(n, 0, 10, t),
    stringify: vr
  }, cf = {
    identify: (n) => ia(n) && n >= 0,
    default: true,
    tag: "tag:yaml.org,2002:int",
    format: "HEX",
    test: /^0x[0-9a-fA-F]+$/,
    resolve: (n, e, t) => Bc(n, 2, 16, t),
    stringify: (n) => of(n, 16, "0x")
  }, J0 = [
    Ys,
    Gs,
    ra,
    sa,
    Dc,
    af,
    lf,
    cf,
    nf,
    rf,
    sf
  ];
  function dd(n) {
    return typeof n == "bigint" || Number.isInteger(n);
  }
  const oo = ({ value: n }) => JSON.stringify(n), Q0 = [
    {
      identify: (n) => typeof n == "string",
      default: true,
      tag: "tag:yaml.org,2002:str",
      resolve: (n) => n,
      stringify: oo
    },
    {
      identify: (n) => n == null,
      createNode: () => new ht(null),
      default: true,
      tag: "tag:yaml.org,2002:null",
      test: /^null$/,
      resolve: () => null,
      stringify: oo
    },
    {
      identify: (n) => typeof n == "boolean",
      default: true,
      tag: "tag:yaml.org,2002:bool",
      test: /^true$|^false$/,
      resolve: (n) => n === "true",
      stringify: oo
    },
    {
      identify: dd,
      default: true,
      tag: "tag:yaml.org,2002:int",
      test: /^-?(?:0|[1-9][0-9]*)$/,
      resolve: (n, e, { intAsBigInt: t }) => t ? BigInt(n) : parseInt(n, 10),
      stringify: ({ value: n }) => dd(n) ? n.toString() : JSON.stringify(n)
    },
    {
      identify: (n) => typeof n == "number",
      default: true,
      tag: "tag:yaml.org,2002:float",
      test: /^-?(?:0|[1-9][0-9]*)(?:\.[0-9]*)?(?:[eE][-+]?[0-9]+)?$/,
      resolve: (n) => parseFloat(n),
      stringify: oo
    }
  ], Z0 = {
    default: true,
    tag: "",
    test: /^/,
    resolve(n, e) {
      return e(`Unresolved plain scalar ${JSON.stringify(n)}`), n;
    }
  }, e1 = [
    Ys,
    Gs
  ].concat(Q0, Z0), $c = {
    identify: (n) => n instanceof Uint8Array,
    default: false,
    tag: "tag:yaml.org,2002:binary",
    resolve(n, e) {
      if (typeof atob == "function") {
        const t = atob(n.replace(/[\n\r]/g, "")), r = new Uint8Array(t.length);
        for (let s = 0; s < t.length; ++s) r[s] = t.charCodeAt(s);
        return r;
      } else return e("This environment does not support reading binary tags; either Buffer or atob is required"), n;
    },
    stringify({ comment: n, type: e, value: t }, r, s, o) {
      if (!t) return "";
      const l = t;
      let u;
      if (typeof btoa == "function") {
        let d = "";
        for (let f = 0; f < l.length; ++f) d += String.fromCharCode(l[f]);
        u = btoa(d);
      } else throw new Error("This environment does not support writing binary tags; either Buffer or btoa is required");
      if (e ?? (e = ht.BLOCK_LITERAL), e !== ht.QUOTE_DOUBLE) {
        const d = Math.max(r.options.lineWidth - r.indent.length, r.options.minContentWidth), f = Math.ceil(u.length / d), v = new Array(f);
        for (let g = 0, y = 0; g < f; ++g, y += d) v[g] = u.substr(y, d);
        u = v.join(e === ht.BLOCK_LITERAL ? `
` : " ");
      }
      return Fc({
        comment: n,
        type: e,
        value: u
      }, r, s, o);
    }
  };
  function uf(n, e) {
    if (Di(n)) for (let t = 0; t < n.items.length; ++t) {
      let r = n.items[t];
      if (!gn(r)) {
        if (Ni(r)) {
          r.items.length > 1 && e("Each pair must have its own sequence indicator");
          const s = r.items[0] || new Un(new ht(null));
          if (r.commentBefore && (s.key.commentBefore = s.key.commentBefore ? `${r.commentBefore}
${s.key.commentBefore}` : r.commentBefore), r.comment) {
            const o = s.value ?? s.key;
            o.comment = o.comment ? `${r.comment}
${o.comment}` : r.comment;
          }
          r = s;
        }
        n.items[t] = gn(r) ? r : new Un(r);
      }
    }
    else e("Expected a sequence for this tag");
    return n;
  }
  function df(n, e, t) {
    const { replacer: r } = t, s = new fs(n);
    s.tag = "tag:yaml.org,2002:pairs";
    let o = 0;
    if (e && Symbol.iterator in Object(e)) for (let l of e) {
      typeof r == "function" && (l = r.call(e, String(o++), l));
      let u, d;
      if (Array.isArray(l)) if (l.length === 2) u = l[0], d = l[1];
      else throw new TypeError(`Expected [key, value] tuple: ${l}`);
      else if (l && l instanceof Object) {
        const f = Object.keys(l);
        if (f.length === 1) u = f[0], d = l[u];
        else throw new TypeError(`Expected tuple with one key, not ${f.length} keys`);
      } else u = l;
      s.items.push(Nc(u, d, t));
    }
    return s;
  }
  const Uc = {
    collection: "seq",
    default: false,
    tag: "tag:yaml.org,2002:pairs",
    resolve: uf,
    createNode: df
  };
  class Is extends fs {
    constructor() {
      super(), this.add = rr.prototype.add.bind(this), this.delete = rr.prototype.delete.bind(this), this.get = rr.prototype.get.bind(this), this.has = rr.prototype.has.bind(this), this.set = rr.prototype.set.bind(this), this.tag = Is.tag;
    }
    toJSON(e, t) {
      if (!t) return super.toJSON(e);
      const r = /* @__PURE__ */ new Map();
      (t == null ? void 0 : t.onCreate) && t.onCreate(r);
      for (const s of this.items) {
        let o, l;
        if (gn(s) ? (o = sr(s.key, "", t), l = sr(s.value, o, t)) : o = sr(s, "", t), r.has(o)) throw new Error("Ordered maps must not include duplicate keys");
        r.set(o, l);
      }
      return r;
    }
    static from(e, t, r) {
      const s = df(e, t, r), o = new this();
      return o.items = s.items, o;
    }
  }
  Is.tag = "tag:yaml.org,2002:omap";
  const Wc = {
    collection: "seq",
    identify: (n) => n instanceof Map,
    nodeClass: Is,
    default: false,
    tag: "tag:yaml.org,2002:omap",
    resolve(n, e) {
      const t = uf(n, e), r = [];
      for (const { key: s } of t.items) rn(s) && (r.includes(s.value) ? e(`Ordered maps must not include duplicate keys: ${s.value}`) : r.push(s.value));
      return Object.assign(new Is(), t);
    },
    createNode: (n, e, t) => Is.from(n, e, t)
  };
  function hf({ value: n, source: e }, t) {
    return e && (n ? ff : pf).test.test(e) ? e : n ? t.options.trueStr : t.options.falseStr;
  }
  const ff = {
    identify: (n) => n === true,
    default: true,
    tag: "tag:yaml.org,2002:bool",
    test: /^(?:Y|y|[Yy]es|YES|[Tt]rue|TRUE|[Oo]n|ON)$/,
    resolve: () => new ht(true),
    stringify: hf
  }, pf = {
    identify: (n) => n === false,
    default: true,
    tag: "tag:yaml.org,2002:bool",
    test: /^(?:N|n|[Nn]o|NO|[Ff]alse|FALSE|[Oo]ff|OFF)$/,
    resolve: () => new ht(false),
    stringify: hf
  }, t1 = {
    identify: (n) => typeof n == "number",
    default: true,
    tag: "tag:yaml.org,2002:float",
    test: /^(?:[-+]?\.(?:inf|Inf|INF)|\.nan|\.NaN|\.NAN)$/,
    resolve: (n) => n.slice(-3).toLowerCase() === "nan" ? NaN : n[0] === "-" ? Number.NEGATIVE_INFINITY : Number.POSITIVE_INFINITY,
    stringify: vr
  }, n1 = {
    identify: (n) => typeof n == "number",
    default: true,
    tag: "tag:yaml.org,2002:float",
    format: "EXP",
    test: /^[-+]?(?:[0-9][0-9_]*)?(?:\.[0-9_]*)?[eE][-+]?[0-9]+$/,
    resolve: (n) => parseFloat(n.replace(/_/g, "")),
    stringify(n) {
      const e = Number(n.value);
      return isFinite(e) ? e.toExponential() : vr(n);
    }
  }, r1 = {
    identify: (n) => typeof n == "number",
    default: true,
    tag: "tag:yaml.org,2002:float",
    test: /^[-+]?(?:[0-9][0-9_]*)?\.[0-9_]*$/,
    resolve(n) {
      const e = new ht(parseFloat(n.replace(/_/g, ""))), t = n.indexOf(".");
      if (t !== -1) {
        const r = n.substring(t + 1).replace(/_/g, "");
        r[r.length - 1] === "0" && (e.minFractionDigits = r.length);
      }
      return e;
    },
    stringify: vr
  }, Bi = (n) => typeof n == "bigint" || Number.isInteger(n);
  function oa(n, e, t, { intAsBigInt: r }) {
    const s = n[0];
    if ((s === "-" || s === "+") && (e += 1), n = n.substring(e).replace(/_/g, ""), r) {
      switch (t) {
        case 2:
          n = `0b${n}`;
          break;
        case 8:
          n = `0o${n}`;
          break;
        case 16:
          n = `0x${n}`;
          break;
      }
      const l = BigInt(n);
      return s === "-" ? BigInt(-1) * l : l;
    }
    const o = parseInt(n, t);
    return s === "-" ? -1 * o : o;
  }
  function zc(n, e, t) {
    const { value: r } = n;
    if (Bi(r)) {
      const s = r.toString(e);
      return r < 0 ? "-" + t + s.substr(1) : t + s;
    }
    return vr(n);
  }
  const s1 = {
    identify: Bi,
    default: true,
    tag: "tag:yaml.org,2002:int",
    format: "BIN",
    test: /^[-+]?0b[0-1_]+$/,
    resolve: (n, e, t) => oa(n, 2, 2, t),
    stringify: (n) => zc(n, 2, "0b")
  }, i1 = {
    identify: Bi,
    default: true,
    tag: "tag:yaml.org,2002:int",
    format: "OCT",
    test: /^[-+]?0[0-7_]+$/,
    resolve: (n, e, t) => oa(n, 1, 8, t),
    stringify: (n) => zc(n, 8, "0")
  }, o1 = {
    identify: Bi,
    default: true,
    tag: "tag:yaml.org,2002:int",
    test: /^[-+]?[0-9][0-9_]*$/,
    resolve: (n, e, t) => oa(n, 0, 10, t),
    stringify: vr
  }, a1 = {
    identify: Bi,
    default: true,
    tag: "tag:yaml.org,2002:int",
    format: "HEX",
    test: /^[-+]?0x[0-9a-fA-F_]+$/,
    resolve: (n, e, t) => oa(n, 2, 16, t),
    stringify: (n) => zc(n, 16, "0x")
  };
  class Os extends rr {
    constructor(e) {
      super(e), this.tag = Os.tag;
    }
    add(e) {
      let t;
      gn(e) ? t = e : e && typeof e == "object" && "key" in e && "value" in e && e.value === null ? t = new Un(e.key, null) : t = new Un(e, null), ls(this.items, t.key) || this.items.push(t);
    }
    get(e, t) {
      const r = ls(this.items, e);
      return !t && gn(r) ? rn(r.key) ? r.key.value : r.key : r;
    }
    set(e, t) {
      if (typeof t != "boolean") throw new Error(`Expected boolean value for set(key, value) in a YAML set, not ${typeof t}`);
      const r = ls(this.items, e);
      r && !t ? this.items.splice(this.items.indexOf(r), 1) : !r && t && this.items.push(new Un(e));
    }
    toJSON(e, t) {
      return super.toJSON(e, t, Set);
    }
    toString(e, t, r) {
      if (!e) return JSON.stringify(this);
      if (this.hasAllNullValues(true)) return super.toString(Object.assign({}, e, {
        allNullValues: true
      }), t, r);
      throw new Error("Set items must all have null values");
    }
    static from(e, t, r) {
      const { replacer: s } = r, o = new this(e);
      if (t && Symbol.iterator in Object(t)) for (let l of t) typeof s == "function" && (l = s.call(t, l, l)), o.items.push(Nc(l, null, r));
      return o;
    }
  }
  Os.tag = "tag:yaml.org,2002:set";
  const Hc = {
    collection: "map",
    identify: (n) => n instanceof Set,
    nodeClass: Os,
    default: false,
    tag: "tag:yaml.org,2002:set",
    createNode: (n, e, t) => Os.from(n, e, t),
    resolve(n, e) {
      if (Ni(n)) {
        if (n.hasAllNullValues(true)) return Object.assign(new Os(), n);
        e("Set items must all have null values");
      } else e("Expected a mapping for this tag");
      return n;
    }
  };
  function jc(n, e) {
    const t = n[0], r = t === "-" || t === "+" ? n.substring(1) : n, s = (l) => e ? BigInt(l) : Number(l), o = r.replace(/_/g, "").split(":").reduce((l, u) => l * s(60) + s(u), s(0));
    return t === "-" ? s(-1) * o : o;
  }
  function mf(n) {
    let { value: e } = n, t = (l) => l;
    if (typeof e == "bigint") t = (l) => BigInt(l);
    else if (isNaN(e) || !isFinite(e)) return vr(n);
    let r = "";
    e < 0 && (r = "-", e *= t(-1));
    const s = t(60), o = [
      e % s
    ];
    return e < 60 ? o.unshift(0) : (e = (e - o[0]) / s, o.unshift(e % s), e >= 60 && (e = (e - o[0]) / s, o.unshift(e))), r + o.map((l) => String(l).padStart(2, "0")).join(":").replace(/000000\d*$/, "");
  }
  const vf = {
    identify: (n) => typeof n == "bigint" || Number.isInteger(n),
    default: true,
    tag: "tag:yaml.org,2002:int",
    format: "TIME",
    test: /^[-+]?[0-9][0-9_]*(?::[0-5]?[0-9])+$/,
    resolve: (n, e, { intAsBigInt: t }) => jc(n, t),
    stringify: mf
  }, gf = {
    identify: (n) => typeof n == "number",
    default: true,
    tag: "tag:yaml.org,2002:float",
    format: "TIME",
    test: /^[-+]?[0-9][0-9_]*(?::[0-5]?[0-9])+\.[0-9_]*$/,
    resolve: (n) => jc(n, false),
    stringify: mf
  }, aa = {
    identify: (n) => n instanceof Date,
    default: true,
    tag: "tag:yaml.org,2002:timestamp",
    test: RegExp("^([0-9]{4})-([0-9]{1,2})-([0-9]{1,2})(?:(?:t|T|[ \\t]+)([0-9]{1,2}):([0-9]{1,2}):([0-9]{1,2}(\\.[0-9]+)?)(?:[ \\t]*(Z|[-+][012]?[0-9](?::[0-9]{2})?))?)?$"),
    resolve(n) {
      const e = n.match(aa.test);
      if (!e) throw new Error("!!timestamp expects a date, starting with yyyy-mm-dd");
      const [, t, r, s, o, l, u] = e.map(Number), d = e[7] ? Number((e[7] + "00").substr(1, 3)) : 0;
      let f = Date.UTC(t, r - 1, s, o || 0, l || 0, u || 0, d);
      const v = e[8];
      if (v && v !== "Z") {
        let g = jc(v, false);
        Math.abs(g) < 30 && (g *= 60), f -= 6e4 * g;
      }
      return new Date(f);
    },
    stringify: ({ value: n }) => (n == null ? void 0 : n.toISOString().replace(/(T00:00:00)?\.000Z$/, "")) ?? ""
  }, hd = [
    Ys,
    Gs,
    ra,
    sa,
    ff,
    pf,
    s1,
    i1,
    o1,
    a1,
    t1,
    n1,
    r1,
    $c,
    Lr,
    Wc,
    Uc,
    Hc,
    vf,
    gf,
    aa
  ], fd = /* @__PURE__ */ new Map([
    [
      "core",
      J0
    ],
    [
      "failsafe",
      [
        Ys,
        Gs,
        ra
      ]
    ],
    [
      "json",
      e1
    ],
    [
      "yaml11",
      hd
    ],
    [
      "yaml-1.1",
      hd
    ]
  ]), pd = {
    binary: $c,
    bool: Dc,
    float: sf,
    floatExp: rf,
    floatNaN: nf,
    floatTime: gf,
    int: lf,
    intHex: cf,
    intOct: af,
    intTime: vf,
    map: Ys,
    merge: Lr,
    null: sa,
    omap: Wc,
    pairs: Uc,
    seq: Gs,
    set: Hc,
    timestamp: aa
  }, l1 = {
    "tag:yaml.org,2002:binary": $c,
    "tag:yaml.org,2002:merge": Lr,
    "tag:yaml.org,2002:omap": Wc,
    "tag:yaml.org,2002:pairs": Uc,
    "tag:yaml.org,2002:set": Hc,
    "tag:yaml.org,2002:timestamp": aa
  };
  function Ka(n, e, t) {
    const r = fd.get(e);
    if (r && !n) return t && !r.includes(Lr) ? r.concat(Lr) : r.slice();
    let s = r;
    if (!s) if (Array.isArray(n)) s = [];
    else {
      const o = Array.from(fd.keys()).filter((l) => l !== "yaml11").map((l) => JSON.stringify(l)).join(", ");
      throw new Error(`Unknown schema "${e}"; use one of ${o} or define customTags array`);
    }
    if (Array.isArray(n)) for (const o of n) s = s.concat(o);
    else typeof n == "function" && (s = n(s.slice()));
    return t && (s = s.concat(Lr)), s.reduce((o, l) => {
      const u = typeof l == "string" ? pd[l] : l;
      if (!u) {
        const d = JSON.stringify(l), f = Object.keys(pd).map((v) => JSON.stringify(v)).join(", ");
        throw new Error(`Unknown custom tag ${d}; use one of ${f}`);
      }
      return o.includes(u) || o.push(u), o;
    }, []);
  }
  const c1 = (n, e) => n.key < e.key ? -1 : n.key > e.key ? 1 : 0;
  class Vc {
    constructor({ compat: e, customTags: t, merge: r, resolveKnownTags: s, schema: o, sortMapEntries: l, toStringDefaults: u }) {
      this.compat = Array.isArray(e) ? Ka(e, "compat") : e ? Ka(null, e) : null, this.name = typeof o == "string" && o || "core", this.knownTags = s ? l1 : {}, this.tags = Ka(t, this.name, r), this.toStringOptions = u ?? null, Object.defineProperty(this, qr, {
        value: Ys
      }), Object.defineProperty(this, _r, {
        value: ra
      }), Object.defineProperty(this, js, {
        value: Gs
      }), this.sortMapEntries = typeof l == "function" ? l : l === true ? c1 : null;
    }
    clone() {
      const e = Object.create(Vc.prototype, Object.getOwnPropertyDescriptors(this));
      return e.tags = this.tags.slice(), e;
    }
  }
  function u1(n, e) {
    var _a2;
    const t = [];
    let r = e.directives === true;
    if (e.directives !== false && n.directives) {
      const d = n.directives.toString(n);
      d ? (t.push(d), r = true) : n.directives.docStart && (r = true);
    }
    r && t.push("---");
    const s = Kh(n, e), { commentString: o } = s.options;
    if (n.commentBefore) {
      t.length !== 1 && t.unshift("");
      const d = o(n.commentBefore);
      t.unshift(Er(d, ""));
    }
    let l = false, u = null;
    if (n.contents) {
      if (vn(n.contents)) {
        if (n.contents.spaceBefore && r && t.push(""), n.contents.commentBefore) {
          const v = o(n.contents.commentBefore);
          t.push(Er(v, ""));
        }
        s.forceBlockIndent = !!n.comment, u = n.contents.comment;
      }
      const d = u ? void 0 : () => l = true;
      let f = Us(n.contents, s, () => u = null, d);
      u && (f += as(f, "", o(u))), (f[0] === "|" || f[0] === ">") && t[t.length - 1] === "---" ? t[t.length - 1] = `--- ${f}` : t.push(f);
    } else t.push(Us(n.contents, s));
    if ((_a2 = n.directives) == null ? void 0 : _a2.docEnd) if (n.comment) {
      const d = o(n.comment);
      d.includes(`
`) ? (t.push("..."), t.push(Er(d, ""))) : t.push(`... ${d}`);
    } else t.push("...");
    else {
      let d = n.comment;
      d && l && (d = d.replace(/^\n+/, "")), d && ((!l || u) && t[t.length - 1] !== "" && t.push(""), t.push(Er(o(d), "")));
    }
    return t.join(`
`) + `
`;
  }
  class $i {
    constructor(e, t, r) {
      this.commentBefore = null, this.comment = null, this.errors = [], this.warnings = [], Object.defineProperty(this, or, {
        value: Xl
      });
      let s = null;
      typeof t == "function" || Array.isArray(t) ? s = t : r === void 0 && t && (r = t, t = void 0);
      const o = Object.assign({
        intAsBigInt: false,
        keepSourceTokens: false,
        logLevel: "warn",
        prettyErrors: true,
        strict: true,
        stringKeys: false,
        uniqueKeys: true,
        version: "1.2"
      }, r);
      this.options = o;
      let { version: l } = o;
      (r == null ? void 0 : r._directives) ? (this.directives = r._directives.atDocument(), this.directives.yaml.explicit && (l = this.directives.yaml.version)) : this.directives = new Bn({
        version: l
      }), this.setSchema(l, r), this.contents = e === void 0 ? null : this.createNode(e, s, r);
    }
    clone() {
      const e = Object.create($i.prototype, {
        [or]: {
          value: Xl
        }
      });
      return e.commentBefore = this.commentBefore, e.comment = this.comment, e.errors = this.errors.slice(), e.warnings = this.warnings.slice(), e.options = Object.assign({}, this.options), this.directives && (e.directives = this.directives.clone()), e.schema = this.schema.clone(), e.contents = vn(this.contents) ? this.contents.clone(e.schema) : this.contents, this.range && (e.range = this.range.slice()), e;
    }
    add(e) {
      ks(this.contents) && this.contents.add(e);
    }
    addIn(e, t) {
      ks(this.contents) && this.contents.addIn(e, t);
    }
    createAlias(e, t) {
      if (!e.anchor) {
        const r = Vh(this);
        e.anchor = !t || r.has(t) ? qh(t || "a", r) : t;
      }
      return new Oc(e.anchor);
    }
    createNode(e, t, r) {
      let s;
      if (typeof t == "function") e = t.call({
        "": e
      }, "", e), s = t;
      else if (Array.isArray(t)) {
        const A = (S) => typeof S == "number" || S instanceof String || S instanceof Number, L = t.filter(A).map(String);
        L.length > 0 && (t = t.concat(L)), s = t;
      } else r === void 0 && t && (r = t, t = void 0);
      const { aliasDuplicateObjects: o, anchorPrefix: l, flow: u, keepUndefined: d, onTagObj: f, tag: v } = r ?? {}, { onAnchor: g, setAnchors: y, sourceObjects: k } = B0(this, l || "a"), M = {
        aliasDuplicateObjects: o ?? true,
        keepUndefined: d ?? false,
        onAnchor: g,
        onTagObj: f,
        replacer: s,
        schema: this.schema,
        sourceObjects: k
      }, m = Pi(e, v, M);
      return u && mn(m) && (m.flow = true), y(), m;
    }
    createPair(e, t, r = {}) {
      const s = this.createNode(e, null, r), o = this.createNode(t, null, r);
      return new Un(s, o);
    }
    delete(e) {
      return ks(this.contents) ? this.contents.delete(e) : false;
    }
    deleteIn(e) {
      return li(e) ? this.contents == null ? false : (this.contents = null, true) : ks(this.contents) ? this.contents.deleteIn(e) : false;
    }
    get(e, t) {
      return mn(this.contents) ? this.contents.get(e, t) : void 0;
    }
    getIn(e, t) {
      return li(e) ? !t && rn(this.contents) ? this.contents.value : this.contents : mn(this.contents) ? this.contents.getIn(e, t) : void 0;
    }
    has(e) {
      return mn(this.contents) ? this.contents.has(e) : false;
    }
    hasIn(e) {
      return li(e) ? this.contents !== void 0 : mn(this.contents) ? this.contents.hasIn(e) : false;
    }
    set(e, t) {
      this.contents == null ? this.contents = Vo(this.schema, [
        e
      ], t) : ks(this.contents) && this.contents.set(e, t);
    }
    setIn(e, t) {
      li(e) ? this.contents = t : this.contents == null ? this.contents = Vo(this.schema, Array.from(e), t) : ks(this.contents) && this.contents.setIn(e, t);
    }
    setSchema(e, t = {}) {
      typeof e == "number" && (e = String(e));
      let r;
      switch (e) {
        case "1.1":
          this.directives ? this.directives.yaml.version = "1.1" : this.directives = new Bn({
            version: "1.1"
          }), r = {
            resolveKnownTags: false,
            schema: "yaml-1.1"
          };
          break;
        case "1.2":
        case "next":
          this.directives ? this.directives.yaml.version = e : this.directives = new Bn({
            version: e
          }), r = {
            resolveKnownTags: true,
            schema: "core"
          };
          break;
        case null:
          this.directives && delete this.directives, r = null;
          break;
        default: {
          const s = JSON.stringify(e);
          throw new Error(`Expected '1.1', '1.2' or null as first argument, but found: ${s}`);
        }
      }
      if (t.schema instanceof Object) this.schema = t.schema;
      else if (r) this.schema = new Vc(Object.assign(r, t));
      else throw new Error("With a null YAML version, the { schema: Schema } option is required");
    }
    toJS({ json: e, jsonArg: t, mapAsMap: r, maxAliasCount: s, onAnchor: o, reviver: l } = {}) {
      const u = {
        anchors: /* @__PURE__ */ new Map(),
        doc: this,
        keep: !e,
        mapAsMap: r === true,
        mapKeyWarned: false,
        maxAliasCount: typeof s == "number" ? s : 100
      }, d = sr(this.contents, t ?? "", u);
      if (typeof o == "function") for (const { count: f, res: v } of u.anchors.values()) o(v, f);
      return typeof l == "function" ? Ps(l, {
        "": d
      }, "", d) : d;
    }
    toJSON(e, t) {
      return this.toJS({
        json: true,
        jsonArg: e,
        mapAsMap: false,
        onAnchor: t
      });
    }
    toString(e = {}) {
      if (this.errors.length > 0) throw new Error("Document with errors cannot be stringified");
      if ("indent" in e && (!Number.isInteger(e.indent) || Number(e.indent) <= 0)) {
        const t = JSON.stringify(e.indent);
        throw new Error(`"indent" option must be a positive integer, not ${t}`);
      }
      return u1(this, e);
    }
  }
  function ks(n) {
    if (mn(n)) return true;
    throw new Error("Expected a YAML collection as document contents");
  }
  class yf extends Error {
    constructor(e, t, r, s) {
      super(), this.name = e, this.code = r, this.message = s, this.pos = t;
    }
  }
  class ci extends yf {
    constructor(e, t, r) {
      super("YAMLParseError", e, t, r);
    }
  }
  class d1 extends yf {
    constructor(e, t, r) {
      super("YAMLWarning", e, t, r);
    }
  }
  const md = (n, e) => (t) => {
    if (t.pos[0] === -1) return;
    t.linePos = t.pos.map((u) => e.linePos(u));
    const { line: r, col: s } = t.linePos[0];
    t.message += ` at line ${r}, column ${s}`;
    let o = s - 1, l = n.substring(e.lineStarts[r - 1], e.lineStarts[r]).replace(/[\n\r]+$/, "");
    if (o >= 60 && l.length > 80) {
      const u = Math.min(o - 39, l.length - 79);
      l = "\u2026" + l.substring(u), o -= u - 1;
    }
    if (l.length > 80 && (l = l.substring(0, 79) + "\u2026"), r > 1 && /^ *$/.test(l.substring(0, o))) {
      let u = n.substring(e.lineStarts[r - 2], e.lineStarts[r - 1]);
      u.length > 80 && (u = u.substring(0, 79) + `\u2026
`), l = u + l;
    }
    if (/[^ ]/.test(l)) {
      let u = 1;
      const d = t.linePos[1];
      (d == null ? void 0 : d.line) === r && d.col > s && (u = Math.max(1, Math.min(d.col - s, 80 - o)));
      const f = " ".repeat(o) + "^".repeat(u);
      t.message += `:

${l}
${f}
`;
    }
  };
  function Ws(n, { flow: e, indicator: t, next: r, offset: s, onError: o, parentIndent: l, startOnNewline: u }) {
    let d = false, f = u, v = u, g = "", y = "", k = false, M = false, m = null, A = null, L = null, S = null, C = null, E = null, R = null;
    for (const D of n) switch (M && (D.type !== "space" && D.type !== "newline" && D.type !== "comma" && o(D.offset, "MISSING_CHAR", "Tags and anchors must be separated from the next token by white space"), M = false), m && (f && D.type !== "comment" && D.type !== "newline" && o(m, "TAB_AS_INDENT", "Tabs are not allowed as indentation"), m = null), D.type) {
      case "space":
        !e && (t !== "doc-start" || (r == null ? void 0 : r.type) !== "flow-collection") && D.source.includes("	") && (m = D), v = true;
        break;
      case "comment": {
        v || o(D, "MISSING_CHAR", "Comments must be separated from other tokens by white space characters");
        const W = D.source.substring(1) || " ";
        g ? g += y + W : g = W, y = "", f = false;
        break;
      }
      case "newline":
        f ? g ? g += D.source : (!E || t !== "seq-item-ind") && (d = true) : y += D.source, f = true, k = true, (A || L) && (S = D), v = true;
        break;
      case "anchor":
        A && o(D, "MULTIPLE_ANCHORS", "A node can have at most one anchor"), D.source.endsWith(":") && o(D.offset + D.source.length - 1, "BAD_ALIAS", "Anchor ending in : is ambiguous", true), A = D, R ?? (R = D.offset), f = false, v = false, M = true;
        break;
      case "tag": {
        L && o(D, "MULTIPLE_TAGS", "A node can have at most one tag"), L = D, R ?? (R = D.offset), f = false, v = false, M = true;
        break;
      }
      case t:
        (A || L) && o(D, "BAD_PROP_ORDER", `Anchors and tags must be after the ${D.source} indicator`), E && o(D, "UNEXPECTED_TOKEN", `Unexpected ${D.source} in ${e ?? "collection"}`), E = D, f = t === "seq-item-ind" || t === "explicit-key-ind", v = false;
        break;
      case "comma":
        if (e) {
          C && o(D, "UNEXPECTED_TOKEN", `Unexpected , in ${e}`), C = D, f = false, v = false;
          break;
        }
      default:
        o(D, "UNEXPECTED_TOKEN", `Unexpected ${D.type} token`), f = false, v = false;
    }
    const F = n[n.length - 1], $ = F ? F.offset + F.source.length : s;
    return M && r && r.type !== "space" && r.type !== "newline" && r.type !== "comma" && (r.type !== "scalar" || r.source !== "") && o(r.offset, "MISSING_CHAR", "Tags and anchors must be separated from the next token by white space"), m && (f && m.indent <= l || (r == null ? void 0 : r.type) === "block-map" || (r == null ? void 0 : r.type) === "block-seq") && o(m, "TAB_AS_INDENT", "Tabs are not allowed as indentation"), {
      comma: C,
      found: E,
      spaceBefore: d,
      comment: g,
      hasNewline: k,
      anchor: A,
      tag: L,
      newlineAfterProp: S,
      end: $,
      start: R ?? $
    };
  }
  function Ci(n) {
    if (!n) return null;
    switch (n.type) {
      case "alias":
      case "scalar":
      case "double-quoted-scalar":
      case "single-quoted-scalar":
        if (n.source.includes(`
`)) return true;
        if (n.end) {
          for (const e of n.end) if (e.type === "newline") return true;
        }
        return false;
      case "flow-collection":
        for (const e of n.items) {
          for (const t of e.start) if (t.type === "newline") return true;
          if (e.sep) {
            for (const t of e.sep) if (t.type === "newline") return true;
          }
          if (Ci(e.key) || Ci(e.value)) return true;
        }
        return false;
      default:
        return true;
    }
  }
  function Zl(n, e, t) {
    if ((e == null ? void 0 : e.type) === "flow-collection") {
      const r = e.end[0];
      r.indent === n && (r.source === "]" || r.source === "}") && Ci(e) && t(r, "BAD_INDENT", "Flow end indicator should be more indented than parent", true);
    }
  }
  function bf(n, e, t) {
    const { uniqueKeys: r } = n.options;
    if (r === false) return false;
    const s = typeof r == "function" ? r : (o, l) => o === l || rn(o) && rn(l) && o.value === l.value;
    return e.some((o) => s(o.key, t));
  }
  const vd = "All mapping items must start at the same column";
  function h1({ composeNode: n, composeEmptyNode: e }, t, r, s, o) {
    var _a2;
    const l = (o == null ? void 0 : o.nodeClass) ?? rr, u = new l(t.schema);
    t.atRoot && (t.atRoot = false);
    let d = r.offset, f = null;
    for (const v of r.items) {
      const { start: g, key: y, sep: k, value: M } = v, m = Ws(g, {
        indicator: "explicit-key-ind",
        next: y ?? (k == null ? void 0 : k[0]),
        offset: d,
        onError: s,
        parentIndent: r.indent,
        startOnNewline: true
      }), A = !m.found;
      if (A) {
        if (y && (y.type === "block-seq" ? s(d, "BLOCK_AS_IMPLICIT_KEY", "A block sequence may not be used as an implicit map key") : "indent" in y && y.indent !== r.indent && s(d, "BAD_INDENT", vd)), !m.anchor && !m.tag && !k) {
          f = m.end, m.comment && (u.comment ? u.comment += `
` + m.comment : u.comment = m.comment);
          continue;
        }
        (m.newlineAfterProp || Ci(y)) && s(y ?? g[g.length - 1], "MULTILINE_IMPLICIT_KEY", "Implicit keys need to be on a single line");
      } else ((_a2 = m.found) == null ? void 0 : _a2.indent) !== r.indent && s(d, "BAD_INDENT", vd);
      t.atKey = true;
      const L = m.end, S = y ? n(t, y, m, s) : e(t, L, g, null, m, s);
      t.schema.compat && Zl(r.indent, y, s), t.atKey = false, bf(t, u.items, S) && s(L, "DUPLICATE_KEY", "Map keys must be unique");
      const C = Ws(k ?? [], {
        indicator: "map-value-ind",
        next: M,
        offset: S.range[2],
        onError: s,
        parentIndent: r.indent,
        startOnNewline: !y || y.type === "block-scalar"
      });
      if (d = C.end, C.found) {
        A && ((M == null ? void 0 : M.type) === "block-map" && !C.hasNewline && s(d, "BLOCK_AS_IMPLICIT_KEY", "Nested mappings are not allowed in compact mappings"), t.options.strict && m.start < C.found.offset - 1024 && s(S.range, "KEY_OVER_1024_CHARS", "The : indicator must be at most 1024 chars after the start of an implicit block mapping key"));
        const E = M ? n(t, M, C, s) : e(t, d, k, null, C, s);
        t.schema.compat && Zl(r.indent, M, s), d = E.range[2];
        const R = new Un(S, E);
        t.options.keepSourceTokens && (R.srcToken = v), u.items.push(R);
      } else {
        A && s(S.range, "MISSING_CHAR", "Implicit map keys need to be followed by map values"), C.comment && (S.comment ? S.comment += `
` + C.comment : S.comment = C.comment);
        const E = new Un(S);
        t.options.keepSourceTokens && (E.srcToken = v), u.items.push(E);
      }
    }
    return f && f < d && s(f, "IMPOSSIBLE", "Map comment with trailing content"), u.range = [
      r.offset,
      d,
      f ?? d
    ], u;
  }
  function f1({ composeNode: n, composeEmptyNode: e }, t, r, s, o) {
    const l = (o == null ? void 0 : o.nodeClass) ?? fs, u = new l(t.schema);
    t.atRoot && (t.atRoot = false), t.atKey && (t.atKey = false);
    let d = r.offset, f = null;
    for (const { start: v, value: g } of r.items) {
      const y = Ws(v, {
        indicator: "seq-item-ind",
        next: g,
        offset: d,
        onError: s,
        parentIndent: r.indent,
        startOnNewline: true
      });
      if (!y.found) if (y.anchor || y.tag || g) (g == null ? void 0 : g.type) === "block-seq" ? s(y.end, "BAD_INDENT", "All sequence items must start at the same column") : s(d, "MISSING_CHAR", "Sequence item without - indicator");
      else {
        f = y.end, y.comment && (u.comment = y.comment);
        continue;
      }
      const k = g ? n(t, g, y, s) : e(t, y.end, v, null, y, s);
      t.schema.compat && Zl(r.indent, g, s), d = k.range[2], u.items.push(k);
    }
    return u.range = [
      r.offset,
      d,
      f ?? d
    ], u;
  }
  function Ui(n, e, t, r) {
    let s = "";
    if (n) {
      let o = false, l = "";
      for (const u of n) {
        const { source: d, type: f } = u;
        switch (f) {
          case "space":
            o = true;
            break;
          case "comment": {
            t && !o && r(u, "MISSING_CHAR", "Comments must be separated from other tokens by white space characters");
            const v = d.substring(1) || " ";
            s ? s += l + v : s = v, l = "";
            break;
          }
          case "newline":
            s && (l += d), o = true;
            break;
          default:
            r(u, "UNEXPECTED_TOKEN", `Unexpected ${f} at node end`);
        }
        e += d.length;
      }
    }
    return {
      comment: s,
      offset: e
    };
  }
  const Ja = "Block collections are not allowed within flow collections", Qa = (n) => n && (n.type === "block-map" || n.type === "block-seq");
  function p1({ composeNode: n, composeEmptyNode: e }, t, r, s, o) {
    var _a2;
    const l = r.start.source === "{", u = l ? "flow map" : "flow sequence", d = (o == null ? void 0 : o.nodeClass) ?? (l ? rr : fs), f = new d(t.schema);
    f.flow = true;
    const v = t.atRoot;
    v && (t.atRoot = false), t.atKey && (t.atKey = false);
    let g = r.offset + r.start.source.length;
    for (let A = 0; A < r.items.length; ++A) {
      const L = r.items[A], { start: S, key: C, sep: E, value: R } = L, F = Ws(S, {
        flow: u,
        indicator: "explicit-key-ind",
        next: C ?? (E == null ? void 0 : E[0]),
        offset: g,
        onError: s,
        parentIndent: r.indent,
        startOnNewline: false
      });
      if (!F.found) {
        if (!F.anchor && !F.tag && !E && !R) {
          A === 0 && F.comma ? s(F.comma, "UNEXPECTED_TOKEN", `Unexpected , in ${u}`) : A < r.items.length - 1 && s(F.start, "UNEXPECTED_TOKEN", `Unexpected empty item in ${u}`), F.comment && (f.comment ? f.comment += `
` + F.comment : f.comment = F.comment), g = F.end;
          continue;
        }
        !l && t.options.strict && Ci(C) && s(C, "MULTILINE_IMPLICIT_KEY", "Implicit keys of flow sequence pairs need to be on a single line");
      }
      if (A === 0) F.comma && s(F.comma, "UNEXPECTED_TOKEN", `Unexpected , in ${u}`);
      else if (F.comma || s(F.start, "MISSING_CHAR", `Missing , between ${u} items`), F.comment) {
        let $ = "";
        e: for (const D of S) switch (D.type) {
          case "comma":
          case "space":
            break;
          case "comment":
            $ = D.source.substring(1);
            break e;
          default:
            break e;
        }
        if ($) {
          let D = f.items[f.items.length - 1];
          gn(D) && (D = D.value ?? D.key), D.comment ? D.comment += `
` + $ : D.comment = $, F.comment = F.comment.substring($.length + 1);
        }
      }
      if (!l && !E && !F.found) {
        const $ = R ? n(t, R, F, s) : e(t, F.end, E, null, F, s);
        f.items.push($), g = $.range[2], Qa(R) && s($.range, "BLOCK_IN_FLOW", Ja);
      } else {
        t.atKey = true;
        const $ = F.end, D = C ? n(t, C, F, s) : e(t, $, S, null, F, s);
        Qa(C) && s(D.range, "BLOCK_IN_FLOW", Ja), t.atKey = false;
        const W = Ws(E ?? [], {
          flow: u,
          indicator: "map-value-ind",
          next: R,
          offset: D.range[2],
          onError: s,
          parentIndent: r.indent,
          startOnNewline: false
        });
        if (W.found) {
          if (!l && !F.found && t.options.strict) {
            if (E) for (const K of E) {
              if (K === W.found) break;
              if (K.type === "newline") {
                s(K, "MULTILINE_IMPLICIT_KEY", "Implicit keys of flow sequence pairs need to be on a single line");
                break;
              }
            }
            F.start < W.found.offset - 1024 && s(W.found, "KEY_OVER_1024_CHARS", "The : indicator must be at most 1024 chars after the start of an implicit flow sequence key");
          }
        } else R && ("source" in R && ((_a2 = R.source) == null ? void 0 : _a2[0]) === ":" ? s(R, "MISSING_CHAR", `Missing space after : in ${u}`) : s(W.start, "MISSING_CHAR", `Missing , or : between ${u} items`));
        const me = R ? n(t, R, W, s) : W.found ? e(t, W.end, E, null, W, s) : null;
        me ? Qa(R) && s(me.range, "BLOCK_IN_FLOW", Ja) : W.comment && (D.comment ? D.comment += `
` + W.comment : D.comment = W.comment);
        const be = new Un(D, me);
        if (t.options.keepSourceTokens && (be.srcToken = L), l) {
          const K = f;
          bf(t, K.items, D) && s($, "DUPLICATE_KEY", "Map keys must be unique"), K.items.push(be);
        } else {
          const K = new rr(t.schema);
          K.flow = true, K.items.push(be);
          const re = (me ?? D).range;
          K.range = [
            D.range[0],
            re[1],
            re[2]
          ], f.items.push(K);
        }
        g = me ? me.range[2] : W.end;
      }
    }
    const y = l ? "}" : "]", [k, ...M] = r.end;
    let m = g;
    if ((k == null ? void 0 : k.source) === y) m = k.offset + k.source.length;
    else {
      const A = u[0].toUpperCase() + u.substring(1), L = v ? `${A} must end with a ${y}` : `${A} in block collection must be sufficiently indented and end with a ${y}`;
      s(g, v ? "MISSING_CHAR" : "BAD_INDENT", L), k && k.source.length !== 1 && M.unshift(k);
    }
    if (M.length > 0) {
      const A = Ui(M, m, t.options.strict, s);
      A.comment && (f.comment ? f.comment += `
` + A.comment : f.comment = A.comment), f.range = [
        r.offset,
        m,
        A.offset
      ];
    } else f.range = [
      r.offset,
      m,
      m
    ];
    return f;
  }
  function Za(n, e, t, r, s, o) {
    const l = t.type === "block-map" ? h1(n, e, t, r, o) : t.type === "block-seq" ? f1(n, e, t, r, o) : p1(n, e, t, r, o), u = l.constructor;
    return s === "!" || s === u.tagName ? (l.tag = u.tagName, l) : (s && (l.tag = s), l);
  }
  function m1(n, e, t, r, s) {
    var _a2;
    const o = r.tag, l = o ? e.directives.tagName(o.source, (y) => s(o, "TAG_RESOLVE_FAILED", y)) : null;
    if (t.type === "block-seq") {
      const { anchor: y, newlineAfterProp: k } = r, M = y && o ? y.offset > o.offset ? y : o : y ?? o;
      M && (!k || k.offset < M.offset) && s(M, "MISSING_CHAR", "Missing newline after block sequence props");
    }
    const u = t.type === "block-map" ? "map" : t.type === "block-seq" ? "seq" : t.start.source === "{" ? "map" : "seq";
    if (!o || !l || l === "!" || l === rr.tagName && u === "map" || l === fs.tagName && u === "seq") return Za(n, e, t, s, l);
    let d = e.schema.tags.find((y) => y.tag === l && y.collection === u);
    if (!d) {
      const y = e.schema.knownTags[l];
      if ((y == null ? void 0 : y.collection) === u) e.schema.tags.push(Object.assign({}, y, {
        default: false
      })), d = y;
      else return y ? s(o, "BAD_COLLECTION_TYPE", `${y.tag} used for ${u} collection, but expects ${y.collection ?? "scalar"}`, true) : s(o, "TAG_RESOLVE_FAILED", `Unresolved tag: ${l}`, true), Za(n, e, t, s, l);
    }
    const f = Za(n, e, t, s, l, d), v = ((_a2 = d.resolve) == null ? void 0 : _a2.call(d, f, (y) => s(o, "TAG_RESOLVE_FAILED", y), e.options)) ?? f, g = vn(v) ? v : new ht(v);
    return g.range = f.range, g.tag = l, (d == null ? void 0 : d.format) && (g.format = d.format), g;
  }
  function v1(n, e, t) {
    const r = e.offset, s = g1(e, n.options.strict, t);
    if (!s) return {
      value: "",
      type: null,
      comment: "",
      range: [
        r,
        r,
        r
      ]
    };
    const o = s.mode === ">" ? ht.BLOCK_FOLDED : ht.BLOCK_LITERAL, l = e.source ? y1(e.source) : [];
    let u = l.length;
    for (let m = l.length - 1; m >= 0; --m) {
      const A = l[m][1];
      if (A === "" || A === "\r") u = m;
      else break;
    }
    if (u === 0) {
      const m = s.chomp === "+" && l.length > 0 ? `
`.repeat(Math.max(1, l.length - 1)) : "";
      let A = r + s.length;
      return e.source && (A += e.source.length), {
        value: m,
        type: o,
        comment: s.comment,
        range: [
          r,
          A,
          A
        ]
      };
    }
    let d = e.indent + s.indent, f = e.offset + s.length, v = 0;
    for (let m = 0; m < u; ++m) {
      const [A, L] = l[m];
      if (L === "" || L === "\r") s.indent === 0 && A.length > d && (d = A.length);
      else {
        A.length < d && t(f + A.length, "MISSING_CHAR", "Block scalars with more-indented leading empty lines must use an explicit indentation indicator"), s.indent === 0 && (d = A.length), v = m, d === 0 && !n.atRoot && t(f, "BAD_INDENT", "Block scalar values in collections must be indented");
        break;
      }
      f += A.length + L.length + 1;
    }
    for (let m = l.length - 1; m >= u; --m) l[m][0].length > d && (u = m + 1);
    let g = "", y = "", k = false;
    for (let m = 0; m < v; ++m) g += l[m][0].slice(d) + `
`;
    for (let m = v; m < u; ++m) {
      let [A, L] = l[m];
      f += A.length + L.length + 1;
      const S = L[L.length - 1] === "\r";
      if (S && (L = L.slice(0, -1)), L && A.length < d) {
        const E = `Block scalar lines must not be less indented than their ${s.indent ? "explicit indentation indicator" : "first line"}`;
        t(f - L.length - (S ? 2 : 1), "BAD_INDENT", E), A = "";
      }
      o === ht.BLOCK_LITERAL ? (g += y + A.slice(d) + L, y = `
`) : A.length > d || L[0] === "	" ? (y === " " ? y = `
` : !k && y === `
` && (y = `

`), g += y + A.slice(d) + L, y = `
`, k = true) : L === "" ? y === `
` ? g += `
` : y = `
` : (g += y + L, y = " ", k = false);
    }
    switch (s.chomp) {
      case "-":
        break;
      case "+":
        for (let m = u; m < l.length; ++m) g += `
` + l[m][0].slice(d);
        g[g.length - 1] !== `
` && (g += `
`);
        break;
      default:
        g += `
`;
    }
    const M = r + s.length + e.source.length;
    return {
      value: g,
      type: o,
      comment: s.comment,
      range: [
        r,
        M,
        M
      ]
    };
  }
  function g1({ offset: n, props: e }, t, r) {
    if (e[0].type !== "block-scalar-header") return r(e[0], "IMPOSSIBLE", "Block scalar header not found"), null;
    const { source: s } = e[0], o = s[0];
    let l = 0, u = "", d = -1;
    for (let y = 1; y < s.length; ++y) {
      const k = s[y];
      if (!u && (k === "-" || k === "+")) u = k;
      else {
        const M = Number(k);
        !l && M ? l = M : d === -1 && (d = n + y);
      }
    }
    d !== -1 && r(d, "UNEXPECTED_TOKEN", `Block scalar header includes extra characters: ${s}`);
    let f = false, v = "", g = s.length;
    for (let y = 1; y < e.length; ++y) {
      const k = e[y];
      switch (k.type) {
        case "space":
          f = true;
        case "newline":
          g += k.source.length;
          break;
        case "comment":
          t && !f && r(k, "MISSING_CHAR", "Comments must be separated from other tokens by white space characters"), g += k.source.length, v = k.source.substring(1);
          break;
        case "error":
          r(k, "UNEXPECTED_TOKEN", k.message), g += k.source.length;
          break;
        default: {
          const M = `Unexpected token in block scalar header: ${k.type}`;
          r(k, "UNEXPECTED_TOKEN", M);
          const m = k.source;
          m && typeof m == "string" && (g += m.length);
        }
      }
    }
    return {
      mode: o,
      indent: l,
      chomp: u,
      comment: v,
      length: g
    };
  }
  function y1(n) {
    const e = n.split(/\n( *)/), t = e[0], r = t.match(/^( *)/), o = [
      (r == null ? void 0 : r[1]) ? [
        r[1],
        t.slice(r[1].length)
      ] : [
        "",
        t
      ]
    ];
    for (let l = 1; l < e.length; l += 2) o.push([
      e[l],
      e[l + 1]
    ]);
    return o;
  }
  function b1(n, e, t) {
    const { offset: r, type: s, source: o, end: l } = n;
    let u, d;
    const f = (y, k, M) => t(r + y, k, M);
    switch (s) {
      case "scalar":
        u = ht.PLAIN, d = w1(o, f);
        break;
      case "single-quoted-scalar":
        u = ht.QUOTE_SINGLE, d = _1(o, f);
        break;
      case "double-quoted-scalar":
        u = ht.QUOTE_DOUBLE, d = k1(o, f);
        break;
      default:
        return t(n, "UNEXPECTED_TOKEN", `Expected a flow scalar value, but found: ${s}`), {
          value: "",
          type: null,
          comment: "",
          range: [
            r,
            r + o.length,
            r + o.length
          ]
        };
    }
    const v = r + o.length, g = Ui(l, v, e, t);
    return {
      value: d,
      type: u,
      comment: g.comment,
      range: [
        r,
        v,
        g.offset
      ]
    };
  }
  function w1(n, e) {
    let t = "";
    switch (n[0]) {
      case "	":
        t = "a tab character";
        break;
      case ",":
        t = "flow indicator character ,";
        break;
      case "%":
        t = "directive indicator character %";
        break;
      case "|":
      case ">": {
        t = `block scalar indicator ${n[0]}`;
        break;
      }
      case "@":
      case "`": {
        t = `reserved character ${n[0]}`;
        break;
      }
    }
    return t && e(0, "BAD_SCALAR_START", `Plain value cannot start with ${t}`), wf(n);
  }
  function _1(n, e) {
    return (n[n.length - 1] !== "'" || n.length === 1) && e(n.length, "MISSING_CHAR", "Missing closing 'quote"), wf(n.slice(1, -1)).replace(/''/g, "'");
  }
  function wf(n) {
    let e, t;
    try {
      e = new RegExp(`(.*?)(?<![ 	])[ 	]*\r?
`, "sy"), t = new RegExp(`[ 	]*(.*?)(?:(?<![ 	])[ 	]*)?\r?
`, "sy");
    } catch {
      e = /(.*?)[ \t]*\r?\n/sy, t = /[ \t]*(.*?)[ \t]*\r?\n/sy;
    }
    let r = e.exec(n);
    if (!r) return n;
    let s = r[1], o = " ", l = e.lastIndex;
    for (t.lastIndex = l; r = t.exec(n); ) r[1] === "" ? o === `
` ? s += o : o = `
` : (s += o + r[1], o = " "), l = t.lastIndex;
    const u = /[ \t]*(.*)/sy;
    return u.lastIndex = l, r = u.exec(n), s + o + ((r == null ? void 0 : r[1]) ?? "");
  }
  function k1(n, e) {
    let t = "";
    for (let r = 1; r < n.length - 1; ++r) {
      const s = n[r];
      if (!(s === "\r" && n[r + 1] === `
`)) if (s === `
`) {
        const { fold: o, offset: l } = S1(n, r);
        t += o, r = l;
      } else if (s === "\\") {
        let o = n[++r];
        const l = x1[o];
        if (l) t += l;
        else if (o === `
`) for (o = n[r + 1]; o === " " || o === "	"; ) o = n[++r + 1];
        else if (o === "\r" && n[r + 1] === `
`) for (o = n[++r + 1]; o === " " || o === "	"; ) o = n[++r + 1];
        else if (o === "x" || o === "u" || o === "U") {
          const u = o === "x" ? 2 : o === "u" ? 4 : 8;
          t += T1(n, r + 1, u, e), r += u;
        } else {
          const u = n.substr(r - 1, 2);
          e(r - 1, "BAD_DQ_ESCAPE", `Invalid escape sequence ${u}`), t += u;
        }
      } else if (s === " " || s === "	") {
        const o = r;
        let l = n[r + 1];
        for (; l === " " || l === "	"; ) l = n[++r + 1];
        l !== `
` && !(l === "\r" && n[r + 2] === `
`) && (t += r > o ? n.slice(o, r + 1) : s);
      } else t += s;
    }
    return (n[n.length - 1] !== '"' || n.length === 1) && e(n.length, "MISSING_CHAR", 'Missing closing "quote'), t;
  }
  function S1(n, e) {
    let t = "", r = n[e + 1];
    for (; (r === " " || r === "	" || r === `
` || r === "\r") && !(r === "\r" && n[e + 2] !== `
`); ) r === `
` && (t += `
`), e += 1, r = n[e + 1];
    return t || (t = " "), {
      fold: t,
      offset: e
    };
  }
  const x1 = {
    0: "\0",
    a: "\x07",
    b: "\b",
    e: "\x1B",
    f: "\f",
    n: `
`,
    r: "\r",
    t: "	",
    v: "\v",
    N: "\x85",
    _: "\xA0",
    L: "\u2028",
    P: "\u2029",
    " ": " ",
    '"': '"',
    "/": "/",
    "\\": "\\",
    "	": "	"
  };
  function T1(n, e, t, r) {
    const s = n.substr(e, t), l = s.length === t && /^[0-9a-fA-F]+$/.test(s) ? parseInt(s, 16) : NaN;
    try {
      return String.fromCodePoint(l);
    } catch {
      const u = n.substr(e - 2, t + 2);
      return r(e - 2, "BAD_DQ_ESCAPE", `Invalid escape sequence ${u}`), u;
    }
  }
  function _f(n, e, t, r) {
    const { value: s, type: o, comment: l, range: u } = e.type === "block-scalar" ? v1(n, e, r) : b1(e, n.options.strict, r), d = t ? n.directives.tagName(t.source, (g) => r(t, "TAG_RESOLVE_FAILED", g)) : null;
    let f;
    n.options.stringKeys && n.atKey ? f = n.schema[_r] : d ? f = E1(n.schema, s, d, t, r) : e.type === "scalar" ? f = A1(n, s, e, r) : f = n.schema[_r];
    let v;
    try {
      const g = f.resolve(s, (y) => r(t ?? e, "TAG_RESOLVE_FAILED", y), n.options);
      v = rn(g) ? g : new ht(g);
    } catch (g) {
      const y = g instanceof Error ? g.message : String(g);
      r(t ?? e, "TAG_RESOLVE_FAILED", y), v = new ht(s);
    }
    return v.range = u, v.source = s, o && (v.type = o), d && (v.tag = d), f.format && (v.format = f.format), l && (v.comment = l), v;
  }
  function E1(n, e, t, r, s) {
    var _a2;
    if (t === "!") return n[_r];
    const o = [];
    for (const u of n.tags) if (!u.collection && u.tag === t) if (u.default && u.test) o.push(u);
    else return u;
    for (const u of o) if ((_a2 = u.test) == null ? void 0 : _a2.test(e)) return u;
    const l = n.knownTags[t];
    return l && !l.collection ? (n.tags.push(Object.assign({}, l, {
      default: false,
      test: void 0
    })), l) : (s(r, "TAG_RESOLVE_FAILED", `Unresolved tag: ${t}`, t !== "tag:yaml.org,2002:str"), n[_r]);
  }
  function A1({ atKey: n, directives: e, schema: t }, r, s, o) {
    const l = t.tags.find((u) => {
      var _a2;
      return (u.default === true || n && u.default === "key") && ((_a2 = u.test) == null ? void 0 : _a2.test(r));
    }) || t[_r];
    if (t.compat) {
      const u = t.compat.find((d) => {
        var _a2;
        return d.default && ((_a2 = d.test) == null ? void 0 : _a2.test(r));
      }) ?? t[_r];
      if (l.tag !== u.tag) {
        const d = e.tagString(l.tag), f = e.tagString(u.tag), v = `Value may be parsed as either ${d} or ${f}`;
        o(s, "TAG_RESOLVE_FAILED", v, true);
      }
    }
    return l;
  }
  function M1(n, e, t) {
    if (e) {
      t ?? (t = e.length);
      for (let r = t - 1; r >= 0; --r) {
        let s = e[r];
        switch (s.type) {
          case "space":
          case "comment":
          case "newline":
            n -= s.source.length;
            continue;
        }
        for (s = e[++r]; (s == null ? void 0 : s.type) === "space"; ) n += s.source.length, s = e[++r];
        break;
      }
    }
    return n;
  }
  const P1 = {
    composeNode: kf,
    composeEmptyNode: qc
  };
  function kf(n, e, t, r) {
    const s = n.atKey, { spaceBefore: o, comment: l, anchor: u, tag: d } = t;
    let f, v = true;
    switch (e.type) {
      case "alias":
        f = C1(n, e, r), (u || d) && r(e, "ALIAS_PROPS", "An alias node must not specify any properties");
        break;
      case "scalar":
      case "single-quoted-scalar":
      case "double-quoted-scalar":
      case "block-scalar":
        f = _f(n, e, d, r), u && (f.anchor = u.source.substring(1));
        break;
      case "block-map":
      case "block-seq":
      case "flow-collection":
        try {
          f = m1(P1, n, e, t, r), u && (f.anchor = u.source.substring(1));
        } catch (g) {
          const y = g instanceof Error ? g.message : String(g);
          r(e, "RESOURCE_EXHAUSTION", y);
        }
        break;
      default: {
        const g = e.type === "error" ? e.message : `Unsupported token (type: ${e.type})`;
        r(e, "UNEXPECTED_TOKEN", g), v = false;
      }
    }
    return f ?? (f = qc(n, e.offset, void 0, null, t, r)), u && f.anchor === "" && r(u, "BAD_ALIAS", "Anchor cannot be an empty string"), s && n.options.stringKeys && (!rn(f) || typeof f.value != "string" || f.tag && f.tag !== "tag:yaml.org,2002:str") && r(d ?? e, "NON_STRING_KEY", "With stringKeys, all keys must be strings"), o && (f.spaceBefore = true), l && (e.type === "scalar" && e.source === "" ? f.comment = l : f.commentBefore = l), n.options.keepSourceTokens && v && (f.srcToken = e), f;
  }
  function qc(n, e, t, r, { spaceBefore: s, comment: o, anchor: l, tag: u, end: d }, f) {
    const v = {
      type: "scalar",
      offset: M1(e, t, r),
      indent: -1,
      source: ""
    }, g = _f(n, v, u, f);
    return l && (g.anchor = l.source.substring(1), g.anchor === "" && f(l, "BAD_ALIAS", "Anchor cannot be an empty string")), s && (g.spaceBefore = true), o && (g.comment = o, g.range[2] = d), g;
  }
  function C1({ options: n }, { offset: e, source: t, end: r }, s) {
    const o = new Oc(t.substring(1));
    o.source === "" && s(e, "BAD_ALIAS", "Alias cannot be an empty string"), o.source.endsWith(":") && s(e + t.length - 1, "BAD_ALIAS", "Alias ending in : is ambiguous", true);
    const l = e + t.length, u = Ui(r, l, n.strict, s);
    return o.range = [
      e,
      l,
      u.offset
    ], u.comment && (o.comment = u.comment), o;
  }
  function R1(n, e, { offset: t, start: r, value: s, end: o }, l) {
    const u = Object.assign({
      _directives: e
    }, n), d = new $i(void 0, u), f = {
      atKey: false,
      atRoot: true,
      directives: d.directives,
      options: d.options,
      schema: d.schema
    }, v = Ws(r, {
      indicator: "doc-start",
      next: s ?? (o == null ? void 0 : o[0]),
      offset: t,
      onError: l,
      parentIndent: 0,
      startOnNewline: true
    });
    v.found && (d.directives.docStart = true, s && (s.type === "block-map" || s.type === "block-seq") && !v.hasNewline && l(v.end, "MISSING_CHAR", "Block collection cannot start on same line with directives-end marker")), d.contents = s ? kf(f, s, v, l) : qc(f, v.end, r, null, v, l);
    const g = d.contents.range[2], y = Ui(o, g, false, l);
    return y.comment && (d.comment = y.comment), d.range = [
      t,
      g,
      y.offset
    ], d;
  }
  function ni(n) {
    if (typeof n == "number") return [
      n,
      n + 1
    ];
    if (Array.isArray(n)) return n.length === 2 ? n : [
      n[0],
      n[1]
    ];
    const { offset: e, source: t } = n;
    return [
      e,
      e + (typeof t == "string" ? t.length : 1)
    ];
  }
  function gd(n) {
    var _a2;
    let e = "", t = false, r = false;
    for (let s = 0; s < n.length; ++s) {
      const o = n[s];
      switch (o[0]) {
        case "#":
          e += (e === "" ? "" : r ? `

` : `
`) + (o.substring(1) || " "), t = true, r = false;
          break;
        case "%":
          ((_a2 = n[s + 1]) == null ? void 0 : _a2[0]) !== "#" && (s += 1), t = false;
          break;
        default:
          t || (r = true), t = false;
      }
    }
    return {
      comment: e,
      afterEmptyLine: r
    };
  }
  class L1 {
    constructor(e = {}) {
      this.doc = null, this.atDirectives = false, this.prelude = [], this.errors = [], this.warnings = [], this.onError = (t, r, s, o) => {
        const l = ni(t);
        o ? this.warnings.push(new d1(l, r, s)) : this.errors.push(new ci(l, r, s));
      }, this.directives = new Bn({
        version: e.version || "1.2"
      }), this.options = e;
    }
    decorate(e, t) {
      const { comment: r, afterEmptyLine: s } = gd(this.prelude);
      if (r) {
        const o = e.contents;
        if (t) e.comment = e.comment ? `${e.comment}
${r}` : r;
        else if (s || e.directives.docStart || !o) e.commentBefore = r;
        else if (mn(o) && !o.flow && o.items.length > 0) {
          let l = o.items[0];
          gn(l) && (l = l.key);
          const u = l.commentBefore;
          l.commentBefore = u ? `${r}
${u}` : r;
        } else {
          const l = o.commentBefore;
          o.commentBefore = l ? `${r}
${l}` : r;
        }
      }
      t ? (Array.prototype.push.apply(e.errors, this.errors), Array.prototype.push.apply(e.warnings, this.warnings)) : (e.errors = this.errors, e.warnings = this.warnings), this.prelude = [], this.errors = [], this.warnings = [];
    }
    streamInfo() {
      return {
        comment: gd(this.prelude).comment,
        directives: this.directives,
        errors: this.errors,
        warnings: this.warnings
      };
    }
    *compose(e, t = false, r = -1) {
      for (const s of e) yield* this.next(s);
      yield* this.end(t, r);
    }
    *next(e) {
      switch (e.type) {
        case "directive":
          this.directives.add(e.source, (t, r, s) => {
            const o = ni(e);
            o[0] += t, this.onError(o, "BAD_DIRECTIVE", r, s);
          }), this.prelude.push(e.source), this.atDirectives = true;
          break;
        case "document": {
          const t = R1(this.options, this.directives, e, this.onError);
          this.atDirectives && !t.directives.docStart && this.onError(e, "MISSING_CHAR", "Missing directives-end/doc-start indicator line"), this.decorate(t, false), this.doc && (yield this.doc), this.doc = t, this.atDirectives = false;
          break;
        }
        case "byte-order-mark":
        case "space":
          break;
        case "comment":
        case "newline":
          this.prelude.push(e.source);
          break;
        case "error": {
          const t = e.source ? `${e.message}: ${JSON.stringify(e.source)}` : e.message, r = new ci(ni(e), "UNEXPECTED_TOKEN", t);
          this.atDirectives || !this.doc ? this.errors.push(r) : this.doc.errors.push(r);
          break;
        }
        case "doc-end": {
          if (!this.doc) {
            const r = "Unexpected doc-end without preceding document";
            this.errors.push(new ci(ni(e), "UNEXPECTED_TOKEN", r));
            break;
          }
          this.doc.directives.docEnd = true;
          const t = Ui(e.end, e.offset + e.source.length, this.doc.options.strict, this.onError);
          if (this.decorate(this.doc, true), t.comment) {
            const r = this.doc.comment;
            this.doc.comment = r ? `${r}
${t.comment}` : t.comment;
          }
          this.doc.range[2] = t.offset;
          break;
        }
        default:
          this.errors.push(new ci(ni(e), "UNEXPECTED_TOKEN", `Unsupported token ${e.type}`));
      }
    }
    *end(e = false, t = -1) {
      if (this.doc) this.decorate(this.doc, true), yield this.doc, this.doc = null;
      else if (e) {
        const r = Object.assign({
          _directives: this.directives
        }, this.options), s = new $i(void 0, r);
        this.atDirectives && this.onError(t, "MISSING_CHAR", "Missing directives-end indicator line"), s.range = [
          0,
          t,
          t
        ], this.decorate(s, false), yield s;
      }
    }
  }
  const Sf = "\uFEFF", xf = "", Tf = "", ec = "";
  function I1(n) {
    switch (n) {
      case Sf:
        return "byte-order-mark";
      case xf:
        return "doc-mode";
      case Tf:
        return "flow-error-end";
      case ec:
        return "scalar";
      case "---":
        return "doc-start";
      case "...":
        return "doc-end";
      case "":
      case `
`:
      case `\r
`:
        return "newline";
      case "-":
        return "seq-item-ind";
      case "?":
        return "explicit-key-ind";
      case ":":
        return "map-value-ind";
      case "{":
        return "flow-map-start";
      case "}":
        return "flow-map-end";
      case "[":
        return "flow-seq-start";
      case "]":
        return "flow-seq-end";
      case ",":
        return "comma";
    }
    switch (n[0]) {
      case " ":
      case "	":
        return "space";
      case "#":
        return "comment";
      case "%":
        return "directive-line";
      case "*":
        return "alias";
      case "&":
        return "anchor";
      case "!":
        return "tag";
      case "'":
        return "single-quoted-scalar";
      case '"':
        return "double-quoted-scalar";
      case "|":
      case ">":
        return "block-scalar-header";
    }
    return null;
  }
  function ur(n) {
    switch (n) {
      case void 0:
      case " ":
      case `
`:
      case "\r":
      case "	":
        return true;
      default:
        return false;
    }
  }
  const yd = new Set("0123456789ABCDEFabcdef"), O1 = new Set("0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz-#;/?:@&=+$_.!~*'()"), ao = new Set(",[]{}"), F1 = new Set(` ,[]{}
\r	`), el = (n) => !n || F1.has(n);
  class N1 {
    constructor() {
      this.atEnd = false, this.blockScalarIndent = -1, this.blockScalarKeep = false, this.buffer = "", this.flowKey = false, this.flowLevel = 0, this.indentNext = 0, this.indentValue = 0, this.lineEndPos = null, this.next = null, this.pos = 0;
    }
    *lex(e, t = false) {
      if (e) {
        if (typeof e != "string") throw TypeError("source is not a string");
        this.buffer = this.buffer ? this.buffer + e : e, this.lineEndPos = null;
      }
      this.atEnd = !t;
      let r = this.next ?? "stream";
      for (; r && (t || this.hasChars(1)); ) r = yield* this.parseNext(r);
    }
    atLineEnd() {
      let e = this.pos, t = this.buffer[e];
      for (; t === " " || t === "	"; ) t = this.buffer[++e];
      return !t || t === "#" || t === `
` ? true : t === "\r" ? this.buffer[e + 1] === `
` : false;
    }
    charAt(e) {
      return this.buffer[this.pos + e];
    }
    continueScalar(e) {
      let t = this.buffer[e];
      if (this.indentNext > 0) {
        let r = 0;
        for (; t === " "; ) t = this.buffer[++r + e];
        if (t === "\r") {
          const s = this.buffer[r + e + 1];
          if (s === `
` || !s && !this.atEnd) return e + r + 1;
        }
        return t === `
` || r >= this.indentNext || !t && !this.atEnd ? e + r : -1;
      }
      if (t === "-" || t === ".") {
        const r = this.buffer.substr(e, 3);
        if ((r === "---" || r === "...") && ur(this.buffer[e + 3])) return -1;
      }
      return e;
    }
    getLine() {
      let e = this.lineEndPos;
      return (typeof e != "number" || e !== -1 && e < this.pos) && (e = this.buffer.indexOf(`
`, this.pos), this.lineEndPos = e), e === -1 ? this.atEnd ? this.buffer.substring(this.pos) : null : (this.buffer[e - 1] === "\r" && (e -= 1), this.buffer.substring(this.pos, e));
    }
    hasChars(e) {
      return this.pos + e <= this.buffer.length;
    }
    setNext(e) {
      return this.buffer = this.buffer.substring(this.pos), this.pos = 0, this.lineEndPos = null, this.next = e, null;
    }
    peek(e) {
      return this.buffer.substr(this.pos, e);
    }
    *parseNext(e) {
      switch (e) {
        case "stream":
          return yield* this.parseStream();
        case "line-start":
          return yield* this.parseLineStart();
        case "block-start":
          return yield* this.parseBlockStart();
        case "doc":
          return yield* this.parseDocument();
        case "flow":
          return yield* this.parseFlowCollection();
        case "quoted-scalar":
          return yield* this.parseQuotedScalar();
        case "block-scalar":
          return yield* this.parseBlockScalar();
        case "plain-scalar":
          return yield* this.parsePlainScalar();
      }
    }
    *parseStream() {
      let e = this.getLine();
      if (e === null) return this.setNext("stream");
      if (e[0] === Sf && (yield* this.pushCount(1), e = e.substring(1)), e[0] === "%") {
        let t = e.length, r = e.indexOf("#");
        for (; r !== -1; ) {
          const o = e[r - 1];
          if (o === " " || o === "	") {
            t = r - 1;
            break;
          } else r = e.indexOf("#", r + 1);
        }
        for (; ; ) {
          const o = e[t - 1];
          if (o === " " || o === "	") t -= 1;
          else break;
        }
        const s = (yield* this.pushCount(t)) + (yield* this.pushSpaces(true));
        return yield* this.pushCount(e.length - s), this.pushNewline(), "stream";
      }
      if (this.atLineEnd()) {
        const t = yield* this.pushSpaces(true);
        return yield* this.pushCount(e.length - t), yield* this.pushNewline(), "stream";
      }
      return yield xf, yield* this.parseLineStart();
    }
    *parseLineStart() {
      const e = this.charAt(0);
      if (!e && !this.atEnd) return this.setNext("line-start");
      if (e === "-" || e === ".") {
        if (!this.atEnd && !this.hasChars(4)) return this.setNext("line-start");
        const t = this.peek(3);
        if ((t === "---" || t === "...") && ur(this.charAt(3))) return yield* this.pushCount(3), this.indentValue = 0, this.indentNext = 0, t === "---" ? "doc" : "stream";
      }
      return this.indentValue = yield* this.pushSpaces(false), this.indentNext > this.indentValue && !ur(this.charAt(1)) && (this.indentNext = this.indentValue), yield* this.parseBlockStart();
    }
    *parseBlockStart() {
      const [e, t] = this.peek(2);
      if (!t && !this.atEnd) return this.setNext("block-start");
      if ((e === "-" || e === "?" || e === ":") && ur(t)) {
        const r = (yield* this.pushCount(1)) + (yield* this.pushSpaces(true));
        return this.indentNext = this.indentValue + 1, this.indentValue += r, yield* this.parseBlockStart();
      }
      return "doc";
    }
    *parseDocument() {
      yield* this.pushSpaces(true);
      const e = this.getLine();
      if (e === null) return this.setNext("doc");
      let t = yield* this.pushIndicators();
      switch (e[t]) {
        case "#":
          yield* this.pushCount(e.length - t);
        case void 0:
          return yield* this.pushNewline(), yield* this.parseLineStart();
        case "{":
        case "[":
          return yield* this.pushCount(1), this.flowKey = false, this.flowLevel = 1, "flow";
        case "}":
        case "]":
          return yield* this.pushCount(1), "doc";
        case "*":
          return yield* this.pushUntil(el), "doc";
        case '"':
        case "'":
          return yield* this.parseQuotedScalar();
        case "|":
        case ">":
          return t += yield* this.parseBlockScalarHeader(), t += yield* this.pushSpaces(true), yield* this.pushCount(e.length - t), yield* this.pushNewline(), yield* this.parseBlockScalar();
        default:
          return yield* this.parsePlainScalar();
      }
    }
    *parseFlowCollection() {
      let e, t, r = -1;
      do
        e = yield* this.pushNewline(), e > 0 ? (t = yield* this.pushSpaces(false), this.indentValue = r = t) : t = 0, t += yield* this.pushSpaces(true);
      while (e + t > 0);
      const s = this.getLine();
      if (s === null) return this.setNext("flow");
      if ((r !== -1 && r < this.indentNext && s[0] !== "#" || r === 0 && (s.startsWith("---") || s.startsWith("...")) && ur(s[3])) && !(r === this.indentNext - 1 && this.flowLevel === 1 && (s[0] === "]" || s[0] === "}"))) return this.flowLevel = 0, yield Tf, yield* this.parseLineStart();
      let o = 0;
      for (; s[o] === ","; ) o += yield* this.pushCount(1), o += yield* this.pushSpaces(true), this.flowKey = false;
      switch (o += yield* this.pushIndicators(), s[o]) {
        case void 0:
          return "flow";
        case "#":
          return yield* this.pushCount(s.length - o), "flow";
        case "{":
        case "[":
          return yield* this.pushCount(1), this.flowKey = false, this.flowLevel += 1, "flow";
        case "}":
        case "]":
          return yield* this.pushCount(1), this.flowKey = true, this.flowLevel -= 1, this.flowLevel ? "flow" : "doc";
        case "*":
          return yield* this.pushUntil(el), "flow";
        case '"':
        case "'":
          return this.flowKey = true, yield* this.parseQuotedScalar();
        case ":": {
          const l = this.charAt(1);
          if (this.flowKey || ur(l) || l === ",") return this.flowKey = false, yield* this.pushCount(1), yield* this.pushSpaces(true), "flow";
        }
        default:
          return this.flowKey = false, yield* this.parsePlainScalar();
      }
    }
    *parseQuotedScalar() {
      const e = this.charAt(0);
      let t = this.buffer.indexOf(e, this.pos + 1);
      if (e === "'") for (; t !== -1 && this.buffer[t + 1] === "'"; ) t = this.buffer.indexOf("'", t + 2);
      else for (; t !== -1; ) {
        let o = 0;
        for (; this.buffer[t - 1 - o] === "\\"; ) o += 1;
        if (o % 2 === 0) break;
        t = this.buffer.indexOf('"', t + 1);
      }
      const r = this.buffer.substring(0, t);
      let s = r.indexOf(`
`, this.pos);
      if (s !== -1) {
        for (; s !== -1; ) {
          const o = this.continueScalar(s + 1);
          if (o === -1) break;
          s = r.indexOf(`
`, o);
        }
        s !== -1 && (t = s - (r[s - 1] === "\r" ? 2 : 1));
      }
      if (t === -1) {
        if (!this.atEnd) return this.setNext("quoted-scalar");
        t = this.buffer.length;
      }
      return yield* this.pushToIndex(t + 1, false), this.flowLevel ? "flow" : "doc";
    }
    *parseBlockScalarHeader() {
      this.blockScalarIndent = -1, this.blockScalarKeep = false;
      let e = this.pos;
      for (; ; ) {
        const t = this.buffer[++e];
        if (t === "+") this.blockScalarKeep = true;
        else if (t > "0" && t <= "9") this.blockScalarIndent = Number(t) - 1;
        else if (t !== "-") break;
      }
      return yield* this.pushUntil((t) => ur(t) || t === "#");
    }
    *parseBlockScalar() {
      let e = this.pos - 1, t = 0, r;
      e: for (let o = this.pos; r = this.buffer[o]; ++o) switch (r) {
        case " ":
          t += 1;
          break;
        case `
`:
          e = o, t = 0;
          break;
        case "\r": {
          const l = this.buffer[o + 1];
          if (!l && !this.atEnd) return this.setNext("block-scalar");
          if (l === `
`) break;
        }
        default:
          break e;
      }
      if (!r && !this.atEnd) return this.setNext("block-scalar");
      if (t >= this.indentNext) {
        this.blockScalarIndent === -1 ? this.indentNext = t : this.indentNext = this.blockScalarIndent + (this.indentNext === 0 ? 1 : this.indentNext);
        do {
          const o = this.continueScalar(e + 1);
          if (o === -1) break;
          e = this.buffer.indexOf(`
`, o);
        } while (e !== -1);
        if (e === -1) {
          if (!this.atEnd) return this.setNext("block-scalar");
          e = this.buffer.length;
        }
      }
      let s = e + 1;
      for (r = this.buffer[s]; r === " "; ) r = this.buffer[++s];
      if (r === "	") {
        for (; r === "	" || r === " " || r === "\r" || r === `
`; ) r = this.buffer[++s];
        e = s - 1;
      } else if (!this.blockScalarKeep) do {
        let o = e - 1, l = this.buffer[o];
        l === "\r" && (l = this.buffer[--o]);
        const u = o;
        for (; l === " "; ) l = this.buffer[--o];
        if (l === `
` && o >= this.pos && o + 1 + t > u) e = o;
        else break;
      } while (true);
      return yield ec, yield* this.pushToIndex(e + 1, true), yield* this.parseLineStart();
    }
    *parsePlainScalar() {
      const e = this.flowLevel > 0;
      let t = this.pos - 1, r = this.pos - 1, s;
      for (; s = this.buffer[++r]; ) if (s === ":") {
        const o = this.buffer[r + 1];
        if (ur(o) || e && ao.has(o)) break;
        t = r;
      } else if (ur(s)) {
        let o = this.buffer[r + 1];
        if (s === "\r" && (o === `
` ? (r += 1, s = `
`, o = this.buffer[r + 1]) : t = r), o === "#" || e && ao.has(o)) break;
        if (s === `
`) {
          const l = this.continueScalar(r + 1);
          if (l === -1) break;
          r = Math.max(r, l - 2);
        }
      } else {
        if (e && ao.has(s)) break;
        t = r;
      }
      return !s && !this.atEnd ? this.setNext("plain-scalar") : (yield ec, yield* this.pushToIndex(t + 1, true), e ? "flow" : "doc");
    }
    *pushCount(e) {
      return e > 0 ? (yield this.buffer.substr(this.pos, e), this.pos += e, e) : 0;
    }
    *pushToIndex(e, t) {
      const r = this.buffer.slice(this.pos, e);
      return r ? (yield r, this.pos += r.length, r.length) : (t && (yield ""), 0);
    }
    *pushIndicators() {
      switch (this.charAt(0)) {
        case "!":
          return (yield* this.pushTag()) + (yield* this.pushSpaces(true)) + (yield* this.pushIndicators());
        case "&":
          return (yield* this.pushUntil(el)) + (yield* this.pushSpaces(true)) + (yield* this.pushIndicators());
        case "-":
        case "?":
        case ":": {
          const e = this.flowLevel > 0, t = this.charAt(1);
          if (ur(t) || e && ao.has(t)) return e ? this.flowKey && (this.flowKey = false) : this.indentNext = this.indentValue + 1, (yield* this.pushCount(1)) + (yield* this.pushSpaces(true)) + (yield* this.pushIndicators());
        }
      }
      return 0;
    }
    *pushTag() {
      if (this.charAt(1) === "<") {
        let e = this.pos + 2, t = this.buffer[e];
        for (; !ur(t) && t !== ">"; ) t = this.buffer[++e];
        return yield* this.pushToIndex(t === ">" ? e + 1 : e, false);
      } else {
        let e = this.pos + 1, t = this.buffer[e];
        for (; t; ) if (O1.has(t)) t = this.buffer[++e];
        else if (t === "%" && yd.has(this.buffer[e + 1]) && yd.has(this.buffer[e + 2])) t = this.buffer[e += 3];
        else break;
        return yield* this.pushToIndex(e, false);
      }
    }
    *pushNewline() {
      const e = this.buffer[this.pos];
      return e === `
` ? yield* this.pushCount(1) : e === "\r" && this.charAt(1) === `
` ? yield* this.pushCount(2) : 0;
    }
    *pushSpaces(e) {
      let t = this.pos - 1, r;
      do
        r = this.buffer[++t];
      while (r === " " || e && r === "	");
      const s = t - this.pos;
      return s > 0 && (yield this.buffer.substr(this.pos, s), this.pos = t), s;
    }
    *pushUntil(e) {
      let t = this.pos, r = this.buffer[t];
      for (; !e(r); ) r = this.buffer[++t];
      return yield* this.pushToIndex(t, false);
    }
  }
  class D1 {
    constructor() {
      this.lineStarts = [], this.addNewLine = (e) => this.lineStarts.push(e), this.linePos = (e) => {
        let t = 0, r = this.lineStarts.length;
        for (; t < r; ) {
          const o = t + r >> 1;
          this.lineStarts[o] < e ? t = o + 1 : r = o;
        }
        if (this.lineStarts[t] === e) return {
          line: t + 1,
          col: 1
        };
        if (t === 0) return {
          line: 0,
          col: e
        };
        const s = this.lineStarts[t - 1];
        return {
          line: t,
          col: e - s + 1
        };
      };
    }
  }
  function Wr(n, e) {
    for (let t = 0; t < n.length; ++t) if (n[t].type === e) return true;
    return false;
  }
  function bd(n) {
    for (let e = 0; e < n.length; ++e) switch (n[e].type) {
      case "space":
      case "comment":
      case "newline":
        break;
      default:
        return e;
    }
    return -1;
  }
  function Ef(n) {
    switch (n == null ? void 0 : n.type) {
      case "alias":
      case "scalar":
      case "single-quoted-scalar":
      case "double-quoted-scalar":
      case "flow-collection":
        return true;
      default:
        return false;
    }
  }
  function lo(n) {
    switch (n.type) {
      case "document":
        return n.start;
      case "block-map": {
        const e = n.items[n.items.length - 1];
        return e.sep ?? e.start;
      }
      case "block-seq":
        return n.items[n.items.length - 1].start;
      default:
        return [];
    }
  }
  function Ss(n) {
    var _a2;
    if (n.length === 0) return [];
    let e = n.length;
    e: for (; --e >= 0; ) switch (n[e].type) {
      case "doc-start":
      case "explicit-key-ind":
      case "map-value-ind":
      case "seq-item-ind":
      case "newline":
        break e;
    }
    for (; ((_a2 = n[++e]) == null ? void 0 : _a2.type) === "space"; ) ;
    return n.splice(e, n.length);
  }
  function wd(n) {
    if (n.start.type === "flow-seq-start") for (const e of n.items) e.sep && !e.value && !Wr(e.start, "explicit-key-ind") && !Wr(e.sep, "map-value-ind") && (e.key && (e.value = e.key), delete e.key, Ef(e.value) ? e.value.end ? Array.prototype.push.apply(e.value.end, e.sep) : e.value.end = e.sep : Array.prototype.push.apply(e.start, e.sep), delete e.sep);
  }
  class B1 {
    constructor(e) {
      this.atNewLine = true, this.atScalar = false, this.indent = 0, this.offset = 0, this.onKeyLine = false, this.stack = [], this.source = "", this.type = "", this.lexer = new N1(), this.onNewLine = e;
    }
    *parse(e, t = false) {
      this.onNewLine && this.offset === 0 && this.onNewLine(0);
      for (const r of this.lexer.lex(e, t)) yield* this.next(r);
      t || (yield* this.end());
    }
    *next(e) {
      if (this.source = e, this.atScalar) {
        this.atScalar = false, yield* this.step(), this.offset += e.length;
        return;
      }
      const t = I1(e);
      if (t) if (t === "scalar") this.atNewLine = false, this.atScalar = true, this.type = "scalar";
      else {
        switch (this.type = t, yield* this.step(), t) {
          case "newline":
            this.atNewLine = true, this.indent = 0, this.onNewLine && this.onNewLine(this.offset + e.length);
            break;
          case "space":
            this.atNewLine && e[0] === " " && (this.indent += e.length);
            break;
          case "explicit-key-ind":
          case "map-value-ind":
          case "seq-item-ind":
            this.atNewLine && (this.indent += e.length);
            break;
          case "doc-mode":
          case "flow-error-end":
            return;
          default:
            this.atNewLine = false;
        }
        this.offset += e.length;
      }
      else {
        const r = `Not a YAML token: ${e}`;
        yield* this.pop({
          type: "error",
          offset: this.offset,
          message: r,
          source: e
        }), this.offset += e.length;
      }
    }
    *end() {
      for (; this.stack.length > 0; ) yield* this.pop();
    }
    get sourceToken() {
      return {
        type: this.type,
        offset: this.offset,
        indent: this.indent,
        source: this.source
      };
    }
    *step() {
      const e = this.peek(1);
      if (this.type === "doc-end" && (e == null ? void 0 : e.type) !== "doc-end") {
        for (; this.stack.length > 0; ) yield* this.pop();
        this.stack.push({
          type: "doc-end",
          offset: this.offset,
          source: this.source
        });
        return;
      }
      if (!e) return yield* this.stream();
      switch (e.type) {
        case "document":
          return yield* this.document(e);
        case "alias":
        case "scalar":
        case "single-quoted-scalar":
        case "double-quoted-scalar":
          return yield* this.scalar(e);
        case "block-scalar":
          return yield* this.blockScalar(e);
        case "block-map":
          return yield* this.blockMap(e);
        case "block-seq":
          return yield* this.blockSequence(e);
        case "flow-collection":
          return yield* this.flowCollection(e);
        case "doc-end":
          return yield* this.documentEnd(e);
      }
      yield* this.pop();
    }
    peek(e) {
      return this.stack[this.stack.length - e];
    }
    *pop(e) {
      const t = e ?? this.stack.pop();
      if (!t) yield {
        type: "error",
        offset: this.offset,
        source: "",
        message: "Tried to pop an empty stack"
      };
      else if (this.stack.length === 0) yield t;
      else {
        const r = this.peek(1);
        switch (t.type === "block-scalar" ? t.indent = "indent" in r ? r.indent : 0 : t.type === "flow-collection" && r.type === "document" && (t.indent = 0), t.type === "flow-collection" && wd(t), r.type) {
          case "document":
            r.value = t;
            break;
          case "block-scalar":
            r.props.push(t);
            break;
          case "block-map": {
            const s = r.items[r.items.length - 1];
            if (s.value) {
              r.items.push({
                start: [],
                key: t,
                sep: []
              }), this.onKeyLine = true;
              return;
            } else if (s.sep) s.value = t;
            else {
              Object.assign(s, {
                key: t,
                sep: []
              }), this.onKeyLine = !s.explicitKey;
              return;
            }
            break;
          }
          case "block-seq": {
            const s = r.items[r.items.length - 1];
            s.value ? r.items.push({
              start: [],
              value: t
            }) : s.value = t;
            break;
          }
          case "flow-collection": {
            const s = r.items[r.items.length - 1];
            !s || s.value ? r.items.push({
              start: [],
              key: t,
              sep: []
            }) : s.sep ? s.value = t : Object.assign(s, {
              key: t,
              sep: []
            });
            return;
          }
          default:
            yield* this.pop(), yield* this.pop(t);
        }
        if ((r.type === "document" || r.type === "block-map" || r.type === "block-seq") && (t.type === "block-map" || t.type === "block-seq")) {
          const s = t.items[t.items.length - 1];
          s && !s.sep && !s.value && s.start.length > 0 && bd(s.start) === -1 && (t.indent === 0 || s.start.every((o) => o.type !== "comment" || o.indent < t.indent)) && (r.type === "document" ? r.end = s.start : r.items.push({
            start: s.start
          }), t.items.splice(-1, 1));
        }
      }
    }
    *stream() {
      switch (this.type) {
        case "directive-line":
          yield {
            type: "directive",
            offset: this.offset,
            source: this.source
          };
          return;
        case "byte-order-mark":
        case "space":
        case "comment":
        case "newline":
          yield this.sourceToken;
          return;
        case "doc-mode":
        case "doc-start": {
          const e = {
            type: "document",
            offset: this.offset,
            start: []
          };
          this.type === "doc-start" && e.start.push(this.sourceToken), this.stack.push(e);
          return;
        }
      }
      yield {
        type: "error",
        offset: this.offset,
        message: `Unexpected ${this.type} token in YAML stream`,
        source: this.source
      };
    }
    *document(e) {
      if (e.value) return yield* this.lineEnd(e);
      switch (this.type) {
        case "doc-start": {
          bd(e.start) !== -1 ? (yield* this.pop(), yield* this.step()) : e.start.push(this.sourceToken);
          return;
        }
        case "anchor":
        case "tag":
        case "space":
        case "comment":
        case "newline":
          e.start.push(this.sourceToken);
          return;
      }
      const t = this.startBlockValue(e);
      t ? this.stack.push(t) : yield {
        type: "error",
        offset: this.offset,
        message: `Unexpected ${this.type} token in YAML document`,
        source: this.source
      };
    }
    *scalar(e) {
      if (this.type === "map-value-ind") {
        const t = lo(this.peek(2)), r = Ss(t);
        let s;
        e.end ? (s = e.end, s.push(this.sourceToken), delete e.end) : s = [
          this.sourceToken
        ];
        const o = {
          type: "block-map",
          offset: e.offset,
          indent: e.indent,
          items: [
            {
              start: r,
              key: e,
              sep: s
            }
          ]
        };
        this.onKeyLine = true, this.stack[this.stack.length - 1] = o;
      } else yield* this.lineEnd(e);
    }
    *blockScalar(e) {
      switch (this.type) {
        case "space":
        case "comment":
        case "newline":
          e.props.push(this.sourceToken);
          return;
        case "scalar":
          if (e.source = this.source, this.atNewLine = true, this.indent = 0, this.onNewLine) {
            let t = this.source.indexOf(`
`) + 1;
            for (; t !== 0; ) this.onNewLine(this.offset + t), t = this.source.indexOf(`
`, t) + 1;
          }
          yield* this.pop();
          break;
        default:
          yield* this.pop(), yield* this.step();
      }
    }
    *blockMap(e) {
      var _a2, _b2, _c2;
      const t = e.items[e.items.length - 1];
      switch (this.type) {
        case "newline":
          if (this.onKeyLine = false, t.value) {
            const r = "end" in t.value ? t.value.end : void 0;
            ((_a2 = Array.isArray(r) ? r[r.length - 1] : void 0) == null ? void 0 : _a2.type) === "comment" ? r == null ? void 0 : r.push(this.sourceToken) : e.items.push({
              start: [
                this.sourceToken
              ]
            });
          } else t.sep ? t.sep.push(this.sourceToken) : t.start.push(this.sourceToken);
          return;
        case "space":
        case "comment":
          if (t.value) e.items.push({
            start: [
              this.sourceToken
            ]
          });
          else if (t.sep) t.sep.push(this.sourceToken);
          else {
            if (this.atIndentedComment(t.start, e.indent)) {
              const s = (_c2 = (_b2 = e.items[e.items.length - 2]) == null ? void 0 : _b2.value) == null ? void 0 : _c2.end;
              if (Array.isArray(s)) {
                Array.prototype.push.apply(s, t.start), s.push(this.sourceToken), e.items.pop();
                return;
              }
            }
            t.start.push(this.sourceToken);
          }
          return;
      }
      if (this.indent >= e.indent) {
        const r = !this.onKeyLine && this.indent === e.indent, s = r && (t.sep || t.explicitKey) && this.type !== "seq-item-ind";
        let o = [];
        if (s && t.sep && !t.value) {
          const l = [];
          for (let u = 0; u < t.sep.length; ++u) {
            const d = t.sep[u];
            switch (d.type) {
              case "newline":
                l.push(u);
                break;
              case "space":
                break;
              case "comment":
                d.indent > e.indent && (l.length = 0);
                break;
              default:
                l.length = 0;
            }
          }
          l.length >= 2 && (o = t.sep.splice(l[1]));
        }
        switch (this.type) {
          case "anchor":
          case "tag":
            s || t.value ? (o.push(this.sourceToken), e.items.push({
              start: o
            }), this.onKeyLine = true) : t.sep ? t.sep.push(this.sourceToken) : t.start.push(this.sourceToken);
            return;
          case "explicit-key-ind":
            !t.sep && !t.explicitKey ? (t.start.push(this.sourceToken), t.explicitKey = true) : s || t.value ? (o.push(this.sourceToken), e.items.push({
              start: o,
              explicitKey: true
            })) : this.stack.push({
              type: "block-map",
              offset: this.offset,
              indent: this.indent,
              items: [
                {
                  start: [
                    this.sourceToken
                  ],
                  explicitKey: true
                }
              ]
            }), this.onKeyLine = true;
            return;
          case "map-value-ind":
            if (t.explicitKey) if (t.sep) if (t.value) e.items.push({
              start: [],
              key: null,
              sep: [
                this.sourceToken
              ]
            });
            else if (Wr(t.sep, "map-value-ind")) this.stack.push({
              type: "block-map",
              offset: this.offset,
              indent: this.indent,
              items: [
                {
                  start: o,
                  key: null,
                  sep: [
                    this.sourceToken
                  ]
                }
              ]
            });
            else if (Ef(t.key) && !Wr(t.sep, "newline")) {
              const l = Ss(t.start), u = t.key, d = t.sep;
              d.push(this.sourceToken), delete t.key, delete t.sep, this.stack.push({
                type: "block-map",
                offset: this.offset,
                indent: this.indent,
                items: [
                  {
                    start: l,
                    key: u,
                    sep: d
                  }
                ]
              });
            } else o.length > 0 ? t.sep = t.sep.concat(o, this.sourceToken) : t.sep.push(this.sourceToken);
            else if (Wr(t.start, "newline")) Object.assign(t, {
              key: null,
              sep: [
                this.sourceToken
              ]
            });
            else {
              const l = Ss(t.start);
              this.stack.push({
                type: "block-map",
                offset: this.offset,
                indent: this.indent,
                items: [
                  {
                    start: l,
                    key: null,
                    sep: [
                      this.sourceToken
                    ]
                  }
                ]
              });
            }
            else t.sep ? t.value || s ? e.items.push({
              start: o,
              key: null,
              sep: [
                this.sourceToken
              ]
            }) : Wr(t.sep, "map-value-ind") ? this.stack.push({
              type: "block-map",
              offset: this.offset,
              indent: this.indent,
              items: [
                {
                  start: [],
                  key: null,
                  sep: [
                    this.sourceToken
                  ]
                }
              ]
            }) : t.sep.push(this.sourceToken) : Object.assign(t, {
              key: null,
              sep: [
                this.sourceToken
              ]
            });
            this.onKeyLine = true;
            return;
          case "alias":
          case "scalar":
          case "single-quoted-scalar":
          case "double-quoted-scalar": {
            const l = this.flowScalar(this.type);
            s || t.value ? (e.items.push({
              start: o,
              key: l,
              sep: []
            }), this.onKeyLine = true) : t.sep ? this.stack.push(l) : (Object.assign(t, {
              key: l,
              sep: []
            }), this.onKeyLine = true);
            return;
          }
          default: {
            const l = this.startBlockValue(e);
            if (l) {
              if (l.type === "block-seq") {
                if (!t.explicitKey && t.sep && !Wr(t.sep, "newline")) {
                  yield* this.pop({
                    type: "error",
                    offset: this.offset,
                    message: "Unexpected block-seq-ind on same line with key",
                    source: this.source
                  });
                  return;
                }
              } else r && e.items.push({
                start: o
              });
              this.stack.push(l);
              return;
            }
          }
        }
      }
      yield* this.pop(), yield* this.step();
    }
    *blockSequence(e) {
      var _a2, _b2, _c2;
      const t = e.items[e.items.length - 1];
      switch (this.type) {
        case "newline":
          if (t.value) {
            const r = "end" in t.value ? t.value.end : void 0;
            ((_a2 = Array.isArray(r) ? r[r.length - 1] : void 0) == null ? void 0 : _a2.type) === "comment" ? r == null ? void 0 : r.push(this.sourceToken) : e.items.push({
              start: [
                this.sourceToken
              ]
            });
          } else t.start.push(this.sourceToken);
          return;
        case "space":
        case "comment":
          if (t.value) e.items.push({
            start: [
              this.sourceToken
            ]
          });
          else {
            if (this.atIndentedComment(t.start, e.indent)) {
              const s = (_c2 = (_b2 = e.items[e.items.length - 2]) == null ? void 0 : _b2.value) == null ? void 0 : _c2.end;
              if (Array.isArray(s)) {
                Array.prototype.push.apply(s, t.start), s.push(this.sourceToken), e.items.pop();
                return;
              }
            }
            t.start.push(this.sourceToken);
          }
          return;
        case "anchor":
        case "tag":
          if (t.value || this.indent <= e.indent) break;
          t.start.push(this.sourceToken);
          return;
        case "seq-item-ind":
          if (this.indent !== e.indent) break;
          t.value || Wr(t.start, "seq-item-ind") ? e.items.push({
            start: [
              this.sourceToken
            ]
          }) : t.start.push(this.sourceToken);
          return;
      }
      if (this.indent > e.indent) {
        const r = this.startBlockValue(e);
        if (r) {
          this.stack.push(r);
          return;
        }
      }
      yield* this.pop(), yield* this.step();
    }
    *flowCollection(e) {
      const t = e.items[e.items.length - 1];
      if (this.type === "flow-error-end") {
        let r;
        do
          yield* this.pop(), r = this.peek(1);
        while ((r == null ? void 0 : r.type) === "flow-collection");
      } else if (e.end.length === 0) {
        switch (this.type) {
          case "comma":
          case "explicit-key-ind":
            !t || t.sep ? e.items.push({
              start: [
                this.sourceToken
              ]
            }) : t.start.push(this.sourceToken);
            return;
          case "map-value-ind":
            !t || t.value ? e.items.push({
              start: [],
              key: null,
              sep: [
                this.sourceToken
              ]
            }) : t.sep ? t.sep.push(this.sourceToken) : Object.assign(t, {
              key: null,
              sep: [
                this.sourceToken
              ]
            });
            return;
          case "space":
          case "comment":
          case "newline":
          case "anchor":
          case "tag":
            !t || t.value ? e.items.push({
              start: [
                this.sourceToken
              ]
            }) : t.sep ? t.sep.push(this.sourceToken) : t.start.push(this.sourceToken);
            return;
          case "alias":
          case "scalar":
          case "single-quoted-scalar":
          case "double-quoted-scalar": {
            const s = this.flowScalar(this.type);
            !t || t.value ? e.items.push({
              start: [],
              key: s,
              sep: []
            }) : t.sep ? this.stack.push(s) : Object.assign(t, {
              key: s,
              sep: []
            });
            return;
          }
          case "flow-map-end":
          case "flow-seq-end":
            e.end.push(this.sourceToken);
            return;
        }
        const r = this.startBlockValue(e);
        r ? this.stack.push(r) : (yield* this.pop(), yield* this.step());
      } else {
        const r = this.peek(2);
        if (r.type === "block-map" && (this.type === "map-value-ind" && r.indent === e.indent || this.type === "newline" && !r.items[r.items.length - 1].sep)) yield* this.pop(), yield* this.step();
        else if (this.type === "map-value-ind" && r.type !== "flow-collection") {
          const s = lo(r), o = Ss(s);
          wd(e);
          const l = e.end.splice(1, e.end.length);
          l.push(this.sourceToken);
          const u = {
            type: "block-map",
            offset: e.offset,
            indent: e.indent,
            items: [
              {
                start: o,
                key: e,
                sep: l
              }
            ]
          };
          this.onKeyLine = true, this.stack[this.stack.length - 1] = u;
        } else yield* this.lineEnd(e);
      }
    }
    flowScalar(e) {
      if (this.onNewLine) {
        let t = this.source.indexOf(`
`) + 1;
        for (; t !== 0; ) this.onNewLine(this.offset + t), t = this.source.indexOf(`
`, t) + 1;
      }
      return {
        type: e,
        offset: this.offset,
        indent: this.indent,
        source: this.source
      };
    }
    startBlockValue(e) {
      switch (this.type) {
        case "alias":
        case "scalar":
        case "single-quoted-scalar":
        case "double-quoted-scalar":
          return this.flowScalar(this.type);
        case "block-scalar-header":
          return {
            type: "block-scalar",
            offset: this.offset,
            indent: this.indent,
            props: [
              this.sourceToken
            ],
            source: ""
          };
        case "flow-map-start":
        case "flow-seq-start":
          return {
            type: "flow-collection",
            offset: this.offset,
            indent: this.indent,
            start: this.sourceToken,
            items: [],
            end: []
          };
        case "seq-item-ind":
          return {
            type: "block-seq",
            offset: this.offset,
            indent: this.indent,
            items: [
              {
                start: [
                  this.sourceToken
                ]
              }
            ]
          };
        case "explicit-key-ind": {
          this.onKeyLine = true;
          const t = lo(e), r = Ss(t);
          return r.push(this.sourceToken), {
            type: "block-map",
            offset: this.offset,
            indent: this.indent,
            items: [
              {
                start: r,
                explicitKey: true
              }
            ]
          };
        }
        case "map-value-ind": {
          this.onKeyLine = true;
          const t = lo(e), r = Ss(t);
          return {
            type: "block-map",
            offset: this.offset,
            indent: this.indent,
            items: [
              {
                start: r,
                key: null,
                sep: [
                  this.sourceToken
                ]
              }
            ]
          };
        }
      }
      return null;
    }
    atIndentedComment(e, t) {
      return this.type !== "comment" || this.indent <= t ? false : e.every((r) => r.type === "newline" || r.type === "space");
    }
    *documentEnd(e) {
      this.type !== "doc-mode" && (e.end ? e.end.push(this.sourceToken) : e.end = [
        this.sourceToken
      ], this.type === "newline" && (yield* this.pop()));
    }
    *lineEnd(e) {
      switch (this.type) {
        case "comma":
        case "doc-start":
        case "doc-end":
        case "flow-seq-end":
        case "flow-map-end":
        case "map-value-ind":
          yield* this.pop(), yield* this.step();
          break;
        case "newline":
          this.onKeyLine = false;
        case "space":
        case "comment":
        default:
          e.end ? e.end.push(this.sourceToken) : e.end = [
            this.sourceToken
          ], this.type === "newline" && (yield* this.pop());
      }
    }
  }
  function $1(n) {
    const e = n.prettyErrors !== false;
    return {
      lineCounter: n.lineCounter || e && new D1() || null,
      prettyErrors: e
    };
  }
  function U1(n, e = {}) {
    const { lineCounter: t, prettyErrors: r } = $1(e), s = new B1(t == null ? void 0 : t.addNewLine), o = new L1(e);
    let l = null;
    for (const u of o.compose(s.parse(n), true, n.length)) if (!l) l = u;
    else if (l.options.logLevel !== "silent") {
      l.errors.push(new ci(u.range.slice(0, 2), "MULTIPLE_DOCS", "Source contains multiple documents; please use YAML.parseAllDocuments()"));
      break;
    }
    return r && t && (l.errors.forEach(md(n, t)), l.warnings.forEach(md(n, t))), l;
  }
  function Fs(n, e, t) {
    let r;
    const s = U1(n, t);
    if (!s) return null;
    if (s.warnings.forEach((o) => Jh(s.options.logLevel, o)), s.errors.length > 0) {
      if (s.options.logLevel !== "silent") throw s.errors[0];
      s.errors = [];
    }
    return s.toJS(Object.assign({
      reviver: r
    }, t));
  }
  function tc(n, e, t) {
    let r = null;
    if (typeof e == "function" || Array.isArray(e) ? r = e : t === void 0 && e && (t = e), typeof t == "string" && (t = t.length), typeof t == "number") {
      const s = Math.round(t);
      t = s < 1 ? void 0 : s > 8 ? {
        indent: 8
      } : {
        indent: s
      };
    }
    if (n === void 0) {
      const { keepUndefined: s } = t ?? e ?? {};
      if (!s) return;
    }
    return Fi(n) && !r ? n.toString(t) : new $i(n, r, t).toString(t);
  }
  const W1 = (() => {
    const n = new Uint32Array(256);
    for (let e = 0; e < 256; e++) {
      let t = e;
      for (let r = 0; r < 8; r++) t = t & 1 ? 3988292384 ^ t >>> 1 : t >>> 1;
      n[e] = t >>> 0;
    }
    return n;
  })();
  function z1(n) {
    let e = 4294967295;
    for (let t = 0; t < n.length; t++) e = W1[(e ^ n[t]) & 255] ^ e >>> 8;
    return (e ^ 4294967295) >>> 0;
  }
  function H1(n) {
    const e = n.getHours() << 11 | n.getMinutes() << 5 | Math.floor(n.getSeconds() / 2), t = Math.max(1980, n.getFullYear()) - 1980 << 9 | n.getMonth() + 1 << 5 | n.getDate();
    return [
      e,
      t
    ];
  }
  function j1(n, e = /* @__PURE__ */ new Date()) {
    const t = new TextEncoder(), [r, s] = H1(e), o = [], l = [];
    let u = 0;
    for (const [k, M] of n) {
      const m = t.encode(k), A = z1(M), L = new Uint8Array(30 + m.length), S = new DataView(L.buffer);
      S.setUint32(0, 67324752, true), S.setUint16(4, 20, true), S.setUint16(6, 2048, true), S.setUint16(8, 0, true), S.setUint16(10, r, true), S.setUint16(12, s, true), S.setUint32(14, A, true), S.setUint32(18, M.length, true), S.setUint32(22, M.length, true), S.setUint16(26, m.length, true), L.set(m, 30);
      const C = new Uint8Array(46 + m.length), E = new DataView(C.buffer);
      E.setUint32(0, 33639248, true), E.setUint16(4, 20, true), E.setUint16(6, 20, true), E.setUint16(8, 2048, true), E.setUint16(10, 0, true), E.setUint16(12, r, true), E.setUint16(14, s, true), E.setUint32(16, A, true), E.setUint32(20, M.length, true), E.setUint32(24, M.length, true), E.setUint16(28, m.length, true), E.setUint32(42, u, true), C.set(m, 46), o.push(L, M), l.push(C), u += L.length + M.length;
    }
    const d = l.reduce((k, M) => k + M.length, 0), f = new Uint8Array(22), v = new DataView(f.buffer);
    v.setUint32(0, 101010256, true), v.setUint16(8, n.length, true), v.setUint16(10, n.length, true), v.setUint32(12, d, true), v.setUint32(16, u, true);
    const g = new Uint8Array(u + d + f.length);
    let y = 0;
    for (const k of [
      ...o,
      ...l,
      f
    ]) g.set(k, y), y += k.length;
    return g;
  }
  const Af = (n) => n.length > 4 && n[0] === 80 && n[1] === 75 && n[2] === 3 && n[3] === 4;
  async function V1(n) {
    const e = new Blob([
      n
    ]).stream().pipeThrough(new DecompressionStream("deflate-raw"));
    return new Uint8Array(await new Response(e).arrayBuffer());
  }
  async function q1(n) {
    const e = new DataView(n.buffer, n.byteOffset, n.byteLength);
    let t = -1;
    for (let u = n.length - 22; u >= Math.max(0, n.length - 22 - 65535); u--) if (e.getUint32(u, true) === 101010256) {
      t = u;
      break;
    }
    if (t < 0) throw new Error("not a zip file");
    const r = e.getUint16(t + 10, true);
    let s = e.getUint32(t + 16, true);
    const o = new TextDecoder(), l = /* @__PURE__ */ new Map();
    for (let u = 0; u < r && e.getUint32(s, true) === 33639248; u++) {
      const d = e.getUint16(s + 10, true), f = e.getUint32(s + 20, true), v = e.getUint16(s + 28, true), g = e.getUint16(s + 30, true), y = e.getUint16(s + 32, true), k = e.getUint32(s + 42, true), M = o.decode(n.subarray(s + 46, s + 46 + v)), m = k + 30 + e.getUint16(k + 26, true) + e.getUint16(k + 28, true), A = n.subarray(m, m + f);
      M.endsWith("/") || (d === 0 ? l.set(M, A.slice()) : d === 8 && l.set(M, await V1(A))), s += 46 + v + g + y;
    }
    return l;
  }
  const Mf = "MICROPOLIS-GAME.yml", Pf = "city.cty", Cf = "city.mop", Rf = 27120, Y1 = `# MICROPOLIS-GAME.yml: a Micropolis game, saved with everything about how it was being played.
# It is an instance of the micropolis-game skill (skills/micropolis-game in MicropolisCore): the
# city is city.cty, the standard SimCity file any SimCity plays; city.mop adds each tile's tile
# set. Recorded play, snapshots and the journal go in the folders this file names.
`, G1 = (n) => Y1 + tc(n, {
    lineWidth: 100
  });
  function X1(n, e, t = []) {
    const r = new TextEncoder();
    return [
      [
        Mf,
        r.encode(G1(n))
      ],
      [
        Pf,
        e.slice(0, Rf)
      ],
      [
        Cf,
        e
      ],
      ...t
    ];
  }
  const tl = (n, e, t = []) => j1(X1(n, e, t));
  async function nl(n) {
    var _a2, _b2;
    if (!Af(n)) return {
      game: null,
      city: n,
      files: /* @__PURE__ */ new Map()
    };
    const e = await q1(n), t = e.get(Mf), r = t ? Fs(new TextDecoder().decode(t)) : null, s = e.get(((_a2 = r == null ? void 0 : r.city) == null ? void 0 : _a2.tiles) ?? Cf) ?? e.get(((_b2 = r == null ? void 0 : r.city) == null ? void 0 : _b2.file) ?? Pf) ?? null;
    return {
      game: r,
      city: s,
      files: e
    };
  }
  const rl = (n) => `${n.trim().replace(/[^A-Za-z0-9]+/g, "-").replace(/^-|-$/g, "") || "city"}.micropolis.zip`, So = [
    {
      id: "population",
      label: "Population density",
      about: `Where people live,
thickest where most do`,
      which: 0,
      color: "#ff40ff",
      range: "max",
      floor: 64
    },
    {
      id: "growth",
      label: "Rate of growth",
      about: `Green where the city grows,
red where it shrinks`,
      which: 6,
      color: "#30ff60",
      negative: "#ff3030",
      range: "max",
      floor: 32,
      signed: true
    },
    {
      id: "traffic",
      label: "Traffic density",
      about: "Where the roads are busiest",
      which: 1,
      color: "#ff3030",
      range: "max",
      floor: 64
    },
    {
      id: "pollution",
      label: "Pollution",
      about: "From industry, traffic and coal power",
      which: 2,
      color: "#e0c000",
      range: 255
    },
    {
      id: "crime",
      label: "Crime rate",
      about: "Highest far from police stations",
      which: 4,
      color: "#ff2050",
      range: 255
    },
    {
      id: "land-value",
      label: "Land value",
      about: `What the land is worth:
high near parks and water`,
      which: 3,
      color: "#00e0ff",
      range: "max",
      floor: 64
    },
    {
      id: "power",
      label: "Power grid",
      about: `What has power;
zones without it do not grow`,
      which: 5,
      color: "#ffff00",
      range: 1
    },
    {
      id: "fire",
      label: "Fire coverage",
      about: "Where fire stations reach",
      which: 7,
      color: "#ff7000",
      range: "max",
      floor: 100
    },
    {
      id: "police",
      label: "Police coverage",
      about: "Where police stations reach",
      which: 8,
      color: "#4070ff",
      range: "max",
      floor: 100
    }
  ], la = (n) => So.find((e) => e.id === n) ?? null;
  function K1(n, e) {
    const t = e.width * e.height, r = new Float32Array(t);
    let s = typeof n.range == "number" ? n.range : 0;
    if (n.range === "max") {
      for (let o = 0; o < t; o++) s = Math.max(s, Math.abs(e.data[o]));
      s = Math.max(s, n.floor ?? 1);
    }
    for (let o = 0; o < t; o++) {
      const l = e.data[o] / s;
      r[o] = n.signed ? Math.max(-1, Math.min(1, l)) : Math.max(0, Math.min(1, l));
    }
    return r;
  }
  const J1 = 0.5;
  function _d(n) {
    const e = parseInt(n.slice(1), 16), t = e >> 16 & 255, r = e >> 8 & 255, s = e & 255;
    return (255 << 24 | s << 16 | r << 8 | t) >>> 0;
  }
  const nc = "micropolis-map-overlay";
  function Q1() {
    var _a2, _b2;
    try {
      return ((_b2 = la((_a2 = globalThis.localStorage) == null ? void 0 : _a2.getItem(nc))) == null ? void 0 : _b2.id) ?? "";
    } catch {
      return "";
    }
  }
  const dr = Ht({
    id: Q1()
  });
  function ui(n) {
    var _a2;
    dr.id = ((_a2 = la(n)) == null ? void 0 : _a2.id) ?? "";
    try {
      dr.id ? localStorage.setItem(nc, dr.id) : localStorage.removeItem(nc);
    } catch {
    }
  }
  const Z1 = "Micropolis City - Don Hopkins' Web Edition";
  function rc(n, e = crypto.randomUUID(), t) {
    var _a2;
    const r = le, s = (_a2 = r.simulator) == null ? void 0 : _a2.micropolis, o = r.mapCamera, l = {
      ...o ? {
        view: {
          panX: sl(o.panX),
          panY: sl(o.panY),
          zoom: sl(o.zoom, 4)
        }
      } : {},
      tool: zt.activeToolId,
      speed: r.speedId,
      paused: r.simPaused,
      tile_set: r.tileSet,
      overlay: dr.id || void 0,
      panels: JSON.parse(kw()),
      tool_palette: {
        shown: pn.shown,
        width: pn.width
      }
    }, u = r.messageLog.slice(-500).map((d) => ({
      year: d.year,
      month: d.month,
      index: d.index,
      text: Bs(d.index),
      ...d.x >= 0 && d.y >= 0 ? {
        x: d.x,
        y: d.y
      } : {},
      ...d.important ? {
        important: true
      } : {}
    }));
    return {
      ...t ?? {},
      inherits: [
        "skills/micropolis-game"
      ],
      type: "micropolis-game",
      version: 1,
      id: e,
      name: n,
      saved: (/* @__PURE__ */ new Date()).toISOString(),
      saved_by: Z1,
      city: {
        file: "city.cty",
        tiles: "city.mop",
        year: r.cityYear,
        month: r.cityMonth,
        population: Number((s == null ? void 0 : s.cityPop) ?? r.cityPop),
        funds: Number((s == null ? void 0 : s.totalFunds) ?? r.totalFunds),
        score: Number((s == null ? void 0 : s.cityScore) ?? r.cityScore),
        level: r.gameLevel
      },
      music: (t == null ? void 0 : t.music) ?? null,
      ui: l,
      messages: u,
      recordings: (t == null ? void 0 : t.recordings) ?? [],
      snapshots: (t == null ? void 0 : t.snapshots) ?? [],
      journal: (t == null ? void 0 : t.journal) ?? []
    };
  }
  const sl = (n, e = 2) => Math.round(n * 10 ** e) / 10 ** e;
  function Lf(n) {
    const e = n.ui ?? {}, t = le.simulator;
    if (e.panels) try {
      Sw(JSON.stringify(e.panels));
    } catch {
    }
    e.tool_palette && (e.tool_palette.shown !== pn.shown && go(), Ts(e.tool_palette.width ?? null)), typeof e.tile_set == "number" && t && (t.setTileSet(e.tile_set), dc(e.tile_set)), e.overlay !== void 0 && ui(e.overlay ?? ""), e.tool && zt.setActiveTool(e.tool), e.speed && Hs(e.speed).id === e.speed && Zt.dispatch(`sim.speed.${e.speed}`, {
      source: "panel"
    }), typeof e.paused == "boolean" && t && t.setPaused(e.paused), e.view && le.setMapCamera(e.view);
  }
  var e_ = te('<li class="svelte-1m9rd6u"><button type="button" role="option" title="Click to see it; double-click to load it"><span class="city-name svelte-1m9rd6u"> </span> <span class="facts svelte-1m9rd6u"> </span></button></li>'), t_ = te("<dt>Score</dt><dd> </dd>", 1), n_ = te("<dt>Level</dt><dd> </dd>", 1), r_ = te("<dt>Speed</dt><dd> </dd>", 1), s_ = te("<dt>Tile set</dt><dd> </dd>", 1), i_ = te("<dt>Overlay</dt><dd> </dd>", 1), o_ = te("<dt>Messages</dt><dd> </dd>", 1), a_ = te("<!> <!> <!> <!> <!> <!>", 1), l_ = te('<div class="detail svelte-1m9rd6u"><dl class="rows"><dt>Saved</dt> <dd> </dd> <!></dl> <div class="buttons svelte-1m9rd6u"><button type="button" class="primary svelte-1m9rd6u">Load</button> <button type="button" class="svelte-1m9rd6u">Overwrite</button> <button type="button" class="svelte-1m9rd6u">Download</button> <button type="button" class="danger svelte-1m9rd6u">Delete</button></div></div>'), c_ = te('<ul class="saved svelte-1m9rd6u" role="listbox" aria-label="Saved games"></ul> <!>', 1), u_ = te('<p class="none">No games saved yet.</p>'), d_ = te("<option> </option>"), h_ = te("<option> </option>"), f_ = te('<option>Load scenario or city\u2026</option><optgroup label="Scenarios"></optgroup><hr/><optgroup label="Cities"></optgroup>', 1), p_ = te('<p class="note svelte-1m9rd6u" role="status"> </p>'), m_ = te('<div data-panel-body="city"><section class="group"><h3 class="group-title">This city</h3> <div class="indent stack svelte-1m9rd6u"><label class="name-row svelte-1m9rd6u"><span>Name:</span> <input type="text" class="svelte-1m9rd6u"/></label> <div class="buttons svelte-1m9rd6u"><button type="button" class="primary svelte-1m9rd6u" title="Save the game in this browser, as a new saved game">Save in browser</button> <button type="button" title="The city as a standard .cty file, which any SimCity plays" class="svelte-1m9rd6u">Download City</button> <button type="button" title="The whole game as a zip: the city, the panels, the view and the rest, as you have it now" class="svelte-1m9rd6u">Download Game</button> <button type="button" class="svelte-1m9rd6u">Open file\u2026</button></div> <input type="file" accept=".cty,.mop,.zip,application/zip,application/octet-stream" hidden=""/></div></section> <section class="group"><h3 class="group-title">Saved in this browser</h3> <!></section> <section class="group"><h3 class="group-title">Start over</h3> <div class="indent stack svelte-1m9rd6u"><select aria-label="Load scenario or city" class="svelte-1m9rd6u"><!></select> <button type="button" class="svelte-1m9rd6u">New random city</button></div></section> <!></div>');
  function v_(n, e) {
    Mt(e, true);
    let t = Z(Ht([])), r = Z(""), s = Z(null), o = Z(null), l = Z("");
    const u = () => le.attachedSimulator, d = ye(() => {
      var _a2;
      return (((_a2 = u()) == null ? void 0 : _a2.cityFileNames) ?? []).map((se) => {
        const we = se.split("/").pop().replace(/\.cty$/, ""), J = we.startsWith("scenario_"), Ge = we.replace(/^scenario_/, "").replace(/_/g, " ").replace(/\b\w/g, (We) => We.toUpperCase());
        return {
          path: se,
          name: Ge,
          scenario: J
        };
      }).sort((se, we) => Number(we.scenario) - Number(se.scenario) || se.name.localeCompare(we.name));
    }), f = ye(() => i(d).filter((se) => se.scenario)), v = ye(() => i(d).filter((se) => !se.scenario));
    async function g() {
      try {
        I(t, await M0(), true);
      } catch {
        I(s, "This browser will not keep cities.");
      }
    }
    Ir(() => {
      g(), I(r, le.cityName || "", true);
    });
    function y(se, we) {
      const J = u();
      J && (we && J.micropolis && J.micropolis.setCityName(we), J.syncMapViews(), J.render(), le.syncFromEngine(), le.poke.bumpMap(), I(r, le.cityName || i(r), true), I(s, `Loaded ${se}.`));
    }
    let k = null;
    const M = () => i(r).trim() || le.cityName || "My City";
    function m() {
      const se = M(), we = rc(se, k == null ? void 0 : k.id, k);
      return k = we, we;
    }
    function A(se, we) {
      const J = new Set(i(t).filter((ze) => ze.id !== we).map((ze) => ze.name.toLowerCase()));
      if (!J.has(se.toLowerCase())) return se;
      const Ge = se.replace(/\s+\d+$/, "");
      let We = 2;
      for (; J.has(`${Ge} ${We}`.toLowerCase()); ) We++;
      return `${Ge} ${We}`;
    }
    async function L(se) {
      const we = u();
      if (!(we == null ? void 0 : we.micropolis) || !we.micropolisengine) return;
      const J = we.micropolis, Ge = se ? se.name : A(M()), We = {
        ...m(),
        name: Ge
      }, ze = await P0({
        ...se ? {
          id: se.id
        } : {},
        name: Ge,
        year: le.cityYear,
        month: le.cityMonth,
        population: Number(J.cityPop),
        funds: Number(J.totalFunds),
        bytes: tl(We, bo(we.micropolisengine, J))
      });
      I(s, se ? `Saved over ${Ge}.` : `Saved ${Ge} in this browser.`, true), await g(), await F(ze.id);
    }
    const S = () => L();
    let C = Z(null), E = Z(null);
    const R = ye(() => i(t).find((se) => se.id === i(C)) ?? null);
    async function F(se) {
      I(C, se, true), I(E, null);
      const we = await Ga(se);
      !we || i(C) !== se || I(E, we.game ? Fs(we.game) : (await nl(we.bytes)).game, true);
    }
    async function $() {
      var _a2;
      if (!i(C)) return;
      const se = (_a2 = i(R)) == null ? void 0 : _a2.name;
      await C0(i(C)), I(C, null), I(E, null), await g(), I(s, `Deleted ${se}.`);
    }
    async function D(se) {
      const we = u(), J = await Ga(se);
      if (!(we == null ? void 0 : we.micropolis) || !we.micropolisengine || !J) return;
      const Ge = await nl(J.bytes), We = Ge.game ?? (J.game ? Fs(J.game) : null);
      if (!Ge.city || !Gl(we.micropolisengine, we.micropolis, Ge.city)) {
        I(s, `Could not load ${J.name}.`);
        return;
      }
      y(J.name, J.name), W(We);
    }
    function W(se) {
      k = se, se && Lf(se);
    }
    async function me(se) {
      const we = await Ga(se);
      we && (Af(we.bytes) ? ro(we.bytes, rl(we.name)) : ro(tl(we.game ? Fs(we.game) : rc(we.name), we.bytes), rl(we.name)));
    }
    function be() {
      const se = u();
      !(se == null ? void 0 : se.micropolis) || !se.micropolisengine || ro(bo(se.micropolisengine, se.micropolis).slice(0, Rf), R0(M()));
    }
    function K() {
      const se = u();
      !(se == null ? void 0 : se.micropolis) || !se.micropolisengine || ro(tl(m(), bo(se.micropolisengine, se.micropolis)), rl(M()));
    }
    async function re(se) {
      var _a2;
      const we = u();
      if (!se || !(we == null ? void 0 : we.micropolis) || !we.micropolisengine) return;
      let J;
      try {
        J = await nl(new Uint8Array(await se.arrayBuffer()));
      } catch {
        I(s, `${se.name} is not a city or a game.`);
        return;
      }
      const Ge = ((_a2 = J.game) == null ? void 0 : _a2.name) ?? se.name.replace(/(\.micropolis)?\.(zip|cty|mop)$/i, "").replace(/[_-]+/g, " ");
      if (!J.city || !Gl(we.micropolisengine, we.micropolis, J.city)) {
        I(s, `${se.name} is not a city or a game.`);
        return;
      }
      y(se.name, Ge), W(J.game);
    }
    function X(se) {
      const we = u();
      if (!(we == null ? void 0 : we.micropolis) || !se) return;
      const J = i(d).find((We) => We.path === se), Ge = J ? J.scenario ? `the ${J.name} scenario` : J.name : se;
      k = null, we.micropolis.loadCity(se) ? y(Ge, J == null ? void 0 : J.name) : I(s, `Could not load ${se}.`), I(l, "");
    }
    async function Q() {
      k = null, await Zt.dispatch("city.generate-random", {
        source: "panel"
      }), y("a new random city");
    }
    var ue = m_(), Y = T(ue), pe = x(T(Y), 2), Se = T(pe), Ce = x(T(Se), 2);
    Lt(Ce), _(Se);
    var _e3 = x(Se, 2), q = T(_e3), he = x(q, 2), xe = x(he, 2), Me = x(xe, 2);
    _(_e3);
    var de = x(_e3, 2);
    hn(de, (se) => I(o, se), () => i(o)), _(pe), _(Y);
    var Ue = x(Y, 2), Ye = x(T(Ue), 2);
    {
      var qe = (se) => {
        var we = c_(), J = kt(we);
        tt(J, 21, () => i(t), (ze) => ze.id, (ze, at) => {
          var lt = e_(), ne = T(lt);
          let Pe;
          var Ve = T(ne), Ke = T(Ve, true);
          _(Ve);
          var Fe = x(Ve, 2), Ne = T(Fe);
          _(Fe), _(ne), _(lt), fe((Te, Re, Qe) => {
            Pe = et(ne, 1, "open svelte-1m9rd6u", null, Pe, {
              selected: i(C) === i(at).id
            }), ce(ne, "aria-selected", i(C) === i(at).id), ee(Ke, i(at).name), ee(Ne, `${Te ?? ""} \xB7 pop. ${Re ?? ""} \xB7 ${Qe ?? ""}`);
          }, [
            () => Rc(i(at).month, i(at).year),
            () => bi(i(at).population),
            () => Ur(i(at).funds)
          ]), oe("click", ne, () => F(i(at).id)), oe("dblclick", ne, () => D(i(at).id)), j(ze, lt);
        }), _(J);
        var Ge = x(J, 2);
        {
          var We = (ze) => {
            var at = l_(), lt = T(at), ne = x(T(lt), 2), Pe = T(ne, true);
            _(ne);
            var Ve = x(ne, 2);
            {
              var Ke = (wt) => {
                const Ze = ye(() => i(E));
                var It = a_(), xt = kt(It);
                {
                  var Tt = (ct) => {
                    var Ee = t_(), ot = x(kt(Ee)), ft = T(ot, true);
                    _(ot), fe((Et) => ee(ft, Et), [
                      () => bi(i(Ze).city.score)
                    ]), j(ct, Ee);
                  };
                  Ie(xt, (ct) => {
                    i(Ze).city.score !== void 0 && ct(Tt);
                  });
                }
                var Xe = x(xt, 2);
                {
                  var jt = (ct) => {
                    var Ee = n_(), ot = x(kt(Ee)), ft = T(ot, true);
                    _(ot), fe((Et) => ee(ft, Et), [
                      () => {
                        var _a2;
                        return ((_a2 = Do.find((Et) => Et.value === i(Ze).city.level)) == null ? void 0 : _a2.label) ?? i(Ze).city.level;
                      }
                    ]), j(ct, Ee);
                  };
                  Ie(Xe, (ct) => {
                    i(Ze).city.level !== void 0 && ct(jt);
                  });
                }
                var sn = x(Xe, 2);
                {
                  var mt = (ct) => {
                    var Ee = r_(), ot = x(kt(Ee)), ft = T(ot);
                    _(ot), fe((Et) => ee(ft, `${Et ?? ""}${i(Ze).ui.paused ? ", paused" : ""}`), [
                      () => Hs(i(Ze).ui.speed).label
                    ]), j(ct, Ee);
                  };
                  Ie(sn, (ct) => {
                    var _a2;
                    ((_a2 = i(Ze).ui) == null ? void 0 : _a2.speed) && ct(mt);
                  });
                }
                var Je = x(sn, 2);
                {
                  var vt = (ct) => {
                    var Ee = s_(), ot = x(kt(Ee)), ft = T(ot, true);
                    _(ot), fe(() => {
                      var _a2;
                      return ee(ft, ((_a2 = hr[i(Ze).ui.tile_set]) == null ? void 0 : _a2.label) ?? i(Ze).ui.tile_set);
                    }), j(ct, Ee);
                  };
                  Ie(Je, (ct) => {
                    var _a2;
                    ((_a2 = i(Ze).ui) == null ? void 0 : _a2.tile_set) !== void 0 && ct(vt);
                  });
                }
                var Ot = x(Je, 2);
                {
                  var en = (ct) => {
                    var Ee = i_(), ot = x(kt(Ee)), ft = T(ot, true);
                    _(ot), fe((Et) => ee(ft, Et), [
                      () => {
                        var _a2;
                        return ((_a2 = la(i(Ze).ui.overlay)) == null ? void 0 : _a2.label) ?? i(Ze).ui.overlay;
                      }
                    ]), j(ct, Ee);
                  };
                  Ie(Ot, (ct) => {
                    var _a2;
                    ((_a2 = i(Ze).ui) == null ? void 0 : _a2.overlay) && ct(en);
                  });
                }
                var Sn = x(Ot, 2);
                {
                  var fn = (ct) => {
                    var Ee = o_(), ot = x(kt(Ee)), ft = T(ot, true);
                    _(ot), fe((Et) => ee(ft, Et), [
                      () => bi(i(Ze).messages.length)
                    ]), j(ct, Ee);
                  };
                  Ie(Sn, (ct) => {
                    var _a2;
                    ((_a2 = i(Ze).messages) == null ? void 0 : _a2.length) && ct(fn);
                  });
                }
                j(wt, It);
              };
              Ie(Ve, (wt) => {
                i(E) && wt(Ke);
              });
            }
            _(lt);
            var Fe = x(lt, 2), Ne = T(Fe), Te = x(Ne, 2), Re = x(Te, 2), Qe = x(Re, 2);
            _(Fe), _(at), fe((wt) => {
              ee(Pe, wt), ce(Te, "title", `Save the game as it is now over ${i(R).name ?? ""}`);
            }, [
              () => new Date(i(R).savedAt).toLocaleString()
            ]), oe("click", Ne, () => D(i(R).id)), oe("click", Te, () => L(i(R))), oe("click", Re, () => me(i(R).id)), oe("click", Qe, $), j(ze, at);
          };
          Ie(Ge, (ze) => {
            i(R) && ze(We);
          });
        }
        j(se, we);
      }, ie = (se) => {
        var we = u_();
        j(se, we);
      };
      Ie(Ye, (se) => {
        i(t).length ? se(qe) : se(ie, -1);
      });
    }
    _(Ue);
    var U = x(Ue, 2), ae = x(T(U), 2), G = T(ae);
    Wm(G, () => {
      var se = T(G), we = f_(), J = kt(we);
      J.value = J.__value = "";
      var Ge = x(J);
      tt(Ge, 21, () => i(f), (ze) => ze.path, (ze, at) => {
        var lt = d_(), ne = T(lt, true);
        _(lt);
        var Pe = {};
        fe(() => {
          ee(ne, i(at).name), Pe !== (Pe = i(at).path) && (lt.value = (lt.__value = i(at).path) ?? "");
        }), j(ze, lt);
      }), _(Ge);
      var We = x(Ge, 2);
      tt(We, 21, () => i(v), (ze) => ze.path, (ze, at) => {
        var lt = h_(), ne = T(lt, true);
        _(lt);
        var Pe = {};
        fe(() => {
          ee(ne, i(at).name), Pe !== (Pe = i(at).path) && (lt.value = (lt.__value = i(at).path) ?? "");
        }), j(ze, lt);
      }), _(We), j(se, we);
    });
    var De = x(G, 2);
    _(ae), _(U);
    var Be = x(U, 2);
    {
      var dt = (se) => {
        var we = p_(), J = T(we, true);
        _(we), fe(() => ee(J, i(s))), j(se, we);
      };
      Ie(Be, (se) => {
        i(s) && se(dt);
      });
    }
    _(ue), fe(() => ce(Ce, "placeholder", le.cityName || "My City")), $d(Ce, () => i(r), (se) => I(r, se)), oe("click", q, S), oe("click", he, be), oe("click", xe, K), oe("click", Me, () => {
      var _a2;
      return (_a2 = i(o)) == null ? void 0 : _a2.click();
    }), oe("change", de, (se) => {
      var _a2;
      return re((_a2 = se.currentTarget.files) == null ? void 0 : _a2[0]);
    }), oe("change", G, () => X(i(l))), $m(G, () => i(l), (se) => I(l, se)), oe("click", De, Q), j(n, ue), Pt();
  }
  dn([
    "click",
    "change",
    "dblclick"
  ]);
  const Ns = {
    helicopter: 2,
    monster: 5,
    tornado: 6
  }, g_ = {
    21: Ns.monster,
    22: Ns.tornado,
    41: Ns.helicopter
  }, y_ = (n) => g_[n.index] ?? null, If = (n) => n.important || Jm.has(n.index), b_ = (n) => zd.has(n.index), ri = () => le.messageLog.filter(If), Dr = Ht({
    at: null
  }), tr = {
    get list() {
      return ri();
    },
    get index() {
      const n = ri().length;
      return Dr.at === null ? n - 1 : Math.min(Dr.at, n - 1);
    },
    get current() {
      return ri()[this.index] ?? null;
    },
    get following() {
      return Dr.at === null;
    },
    previous() {
      const n = this.index;
      n > 0 && (Dr.at = n - 1);
    },
    next() {
      const n = this.index, e = ri().length;
      Dr.at = n + 1 >= e - 1 ? null : n + 1;
    },
    newest() {
      Dr.at = null;
    },
    hold(n) {
      n >= 0 && (Dr.at = n);
    },
    show(n) {
      const e = ri();
      for (let t = e.length - 1; t >= 0; t--) if (e[t].index === n) return Dr.at = t === e.length - 1 ? null : t, true;
      return false;
    }
  };
  var w_ = te('<button type="button" class="svelte-1dqtq2z"> </button>'), __ = te('<div data-panel-body="disasters"><section class="group"><h3 class="group-title">Do not click!</h3> <div class="indent buttons svelte-1dqtq2z"></div></section> <label class="check svelte-1dqtq2z"><input type="checkbox"/> Disasters also happen on their own</label></div>');
  function k_(n, e) {
    Mt(e, true);
    const t = ye(() => {
      var _a2;
      le.optionsRevision;
      const g = (_a2 = le.attachedSimulator) == null ? void 0 : _a2.micropolis;
      return g ? dh.disasters.get(g) : false;
    }), r = {
      monster: 21,
      tornado: 22
    };
    async function s(g) {
      var _a2;
      const y = await Zt.dispatch(`disaster.${g}`, {
        source: "panel"
      });
      if (y.handled !== false) {
        const k = le.messageX, M = le.messageY;
        k >= 0 && M >= 0 && le.panMapTo(k, M, true), $s("notice");
        return;
      }
      if ((_a2 = y.data) == null ? void 0 : _a2.busy) {
        Eg(), r[g] !== void 0 && tr.show(r[g]) && $s("notice"), zt.setLastToolFeedback(y.message ?? null);
        return;
      }
      y.message && (oh(), zt.setLastToolFeedback(y.message));
    }
    async function o(g) {
      await Zt.dispatch("options.set", {
        source: "panel",
        args: {
          option: "disasters",
          on: g
        }
      }), le.bumpOptions();
    }
    var l = __(), u = T(l), d = x(T(u), 2);
    tt(d, 21, () => Nl, (g) => g.id, (g, y) => {
      var k = w_(), M = T(k, true);
      _(k), fe(() => ee(M, i(y).label)), oe("click", k, () => s(i(y).id)), j(g, k);
    }), _(d), _(u);
    var f = x(u, 2), v = T(f);
    Lt(v), un(), _(f), _(l), fe(() => On(v, i(t))), oe("change", v, (g) => o(g.currentTarget.checked)), j(n, l), Pt();
  }
  dn([
    "click",
    "change"
  ]);
  const S_ = [
    "micropolis-sound",
    "micropolis-stack",
    "micropolis-tools-shown",
    "micropolis-tools-width",
    "micropolis-map-overlay",
    "micropolis-tile-set",
    "micropolis-strip-height",
    "micropolis-graph-histories-folded",
    "cabinet-voice",
    "cabinet-voice-you",
    "cabinet-voice-volume",
    "cabinet-voice-rate",
    "cabinet-voice-pitch"
  ];
  function x_() {
    try {
      for (const n of S_) localStorage.removeItem(n);
    } catch {
    }
    location.reload();
  }
  function T_(n) {
    for (const e of Ai) e.set(n, e.normal);
  }
  var E_ = te('<label class="check svelte-1kbrrw1"><input type="checkbox"/> <span> </span></label>'), A_ = te("<option> </option>"), M_ = te('<label class="check svelte-1kbrrw1"><input type="radio" name="game-level"/> </label>'), P_ = te('<a target="_blank" rel="noopener" class="svelte-1kbrrw1"> </a>'), C_ = te('<div data-panel-body="options"><section class="group"><h3 class="group-title">Options</h3> <div class="indent list svelte-1kbrrw1"></div></section> <section class="group"><h3 class="group-title">Tile set</h3> <div class="indent"><select aria-label="Tile set" class="svelte-1kbrrw1"></select></div></section> <section class="group"><h3 class="group-title">Game level</h3> <div class="indent levels svelte-1kbrrw1" role="radiogroup" aria-label="Game level"></div></section> <section class="group"><h3 class="group-title">Map drawing</h3> <div class="indent"><p class="renderer-now svelte-1kbrrw1"><!></p> <p class="renderer-try svelte-1kbrrw1">Try another in a new tab; this city stays here.</p> <div class="renderer-links svelte-1kbrrw1"><a target="_blank" rel="noopener" title="WebGPU, else WebGL 2, else Canvas 2D" class="svelte-1kbrrw1">Best</a> <!></div></div></section> <section class="group"><h3 class="group-title">Start fresh</h3> <div class="indent resets svelte-1kbrrw1"><button type="button" title="The options above to their starting values, and the tile set to Classic; the level stays">Reset Options</button> <button type="button" title="Panels, tool palette, overlay, sound and voice as a new player finds them; saved games are kept. Adding ?reset to the address does the same.">Reset Interface</button></div></section></div>');
  function R_(n, e) {
    Mt(e, true);
    function t(X) {
      const Q = new URL(location.href);
      return X ? Q.searchParams.set("renderer", Bu[X]) : Q.searchParams.delete("renderer"), Q.toString();
    }
    function r() {
      const X = le.attachedSimulator;
      (X == null ? void 0 : X.micropolis) && (T_(X.micropolis), X.setTileSet(0), dc(0), le.bumpOptions());
    }
    function s() {
      confirm("Reset the interface? The panels, the tool palette, the overlay, sound and the voice go back to how a new player finds them. Your saved games are kept.") && x_();
    }
    const o = ye(() => {
      var _a2;
      le.optionsRevision, le.gameLevel;
      const X = (_a2 = le.attachedSimulator) == null ? void 0 : _a2.micropolis;
      return {
        on: Object.fromEntries(Ai.map((Q) => [
          Q.id,
          X ? Q.get(X) : false
        ])),
        level: le.gameLevel
      };
    });
    async function l(X, Q) {
      await Zt.dispatch("options.set", {
        source: "panel",
        args: {
          option: X,
          on: Q
        }
      }), le.bumpOptions();
    }
    async function u(X) {
      await Zt.dispatch("options.level", {
        source: "panel",
        args: {
          level: X.toLowerCase()
        }
      }), le.syncFromEngine();
    }
    var d = C_(), f = T(d), v = x(T(f), 2);
    tt(v, 21, () => Ai, (X) => X.id, (X, Q) => {
      var ue = E_(), Y = T(ue);
      Lt(Y);
      var pe = x(Y, 2), Se = T(pe, true);
      _(pe), _(ue), fe(() => {
        ce(ue, "title", i(Q).about), On(Y, i(o).on[i(Q).id]), ee(Se, i(Q).label);
      }), oe("change", Y, (Ce) => l(i(Q).id, Ce.currentTarget.checked)), j(X, ue);
    }), _(v), _(f);
    var g = x(f, 2), y = x(T(g), 2), k = T(y);
    tt(k, 21, () => hr, (X) => X.id, (X, Q) => {
      var ue = A_(), Y = T(ue, true);
      _(ue);
      var pe = {};
      fe(() => {
        ee(Y, i(Q).label), pe !== (pe = i(Q).id) && (ue.value = (ue.__value = i(Q).id) ?? "");
      }), j(X, ue);
    }), _(k);
    var M;
    cs(k), _(y), _(g);
    var m = x(g, 2), A = x(T(m), 2);
    tt(A, 21, () => Do, (X) => X.value, (X, Q) => {
      var ue = M_(), Y = T(ue);
      Lt(Y);
      var pe = x(Y);
      _(ue), fe(() => {
        On(Y, i(o).level === i(Q).value), ee(pe, ` ${i(Q).label ?? ""}`);
      }), oe("change", Y, () => u(i(Q).label)), j(X, ue);
    }), _(A), _(m);
    var L = x(m, 2), S = x(T(L), 2), C = T(S), E = T(C);
    {
      var R = (X) => {
        var Q = mu();
        fe(() => ee(Q, `Drawn with ${Qi[pi.backend] ?? ""}${pi.forced ? ", as the address asks" : ", the best this browser offers"}.`)), j(X, Q);
      }, F = (X) => {
        var Q = mu("Not drawn yet.");
        j(X, Q);
      };
      Ie(E, (X) => {
        pi.backend ? X(R) : X(F, -1);
      });
    }
    _(C);
    var $ = x(C, 4), D = T($), W = x(D, 2);
    tt(W, 16, () => Object.keys(Qi), (X) => X, (X, Q) => {
      var ue = P_(), Y = T(ue, true);
      _(ue), fe((pe) => {
        ce(ue, "href", pe), ce(ue, "title", `?renderer=${Bu[Q]}: ${Qi[Q]} only, no fallback`), ee(Y, Qi[Q]);
      }, [
        () => t(Q)
      ]), j(X, ue);
    }), _($), _(S), _(L);
    var me = x(L, 2), be = x(T(me), 2), K = T(be), re = x(K, 2);
    _(be), _(me), _(d), fe((X) => {
      var _a2, _b2, _c2;
      M !== (M = (_a2 = hr[le.tileSet]) == null ? void 0 : _a2.id) && (k.value = (k.__value = (_b2 = hr[le.tileSet]) == null ? void 0 : _b2.id) ?? "", jr(k, (_c2 = hr[le.tileSet]) == null ? void 0 : _c2.id)), ce(D, "href", X);
    }, [
      () => t(null)
    ]), oe("change", k, (X) => void Zt.dispatch("tile-set.set", {
      source: "panel",
      args: {
        set: X.currentTarget.value
      }
    })), oe("click", K, r), oe("click", re, s), j(n, d), Pt();
  }
  dn([
    "change",
    "click"
  ]);
  var L_ = te("<span> </span>"), I_ = te('<div data-panel-body="speed"><section class="group"><h3 class="group-title">Speed</h3> <label class="indent speed svelte-pp38xc"><span class="name"> </span> <span class="rate svelte-pp38xc" title="Simulation steps a second"> </span> <kbd title="Its key" class="svelte-pp38xc"> </kbd> <input type="range" min="0" step="1" class="svelte-pp38xc"/> <span class="notches svelte-pp38xc" aria-hidden="true"></span></label></section> <label class="pause svelte-pp38xc"><input type="checkbox"/> Pause <kbd class="svelte-pp38xc">0</kbd></label></div>');
  function O_(n, e) {
    Mt(e, true);
    const t = ye(() => Hs(le.speedId)), r = ye(() => fr.indexOf(i(t))), s = (C) => {
      const E = fr[C];
      E && E.id !== le.speedId && Zt.dispatch(`sim.speed.${E.id}`, {
        source: "panel"
      });
    }, o = () => void Zt.dispatch("sim.toggle-pause", {
      source: "panel"
    });
    var l = I_(), u = T(l), d = x(T(u), 2), f = T(d), v = T(f, true);
    _(f);
    var g = x(f, 2), y = T(g);
    _(g);
    var k = x(g, 2), M = T(k, true);
    _(k);
    var m = x(k, 2);
    Lt(m);
    var A = x(m, 2);
    tt(A, 23, () => fr, (C) => C.id, (C, E, R) => {
      var F = L_();
      let $;
      var D = T(F, true);
      _(F), fe(() => {
        ce(F, "title", i(E).label), $ = et(F, 1, "svelte-pp38xc", null, $, {
          on: i(R) === i(r)
        }), ee(D, i(E).key);
      }), j(C, F);
    }), _(A), _(d), _(u);
    var L = x(u, 2), S = T(L);
    Lt(S), un(2), _(L), _(l), fe((C) => {
      ee(v, i(t).label), ee(y, `${C ?? ""} steps/s`), ee(M, i(t).key), ce(m, "max", fr.length - 1), In(m, i(r)), ce(m, "aria-valuetext", i(t).label), On(S, le.simPaused);
    }, [
      () => Math.round(Ud(i(t)))
    ]), oe("input", m, (C) => s(Number(C.currentTarget.value))), oe("change", S, o), j(n, l), Pt();
  }
  dn([
    "input",
    "change"
  ]);
  const F_ = [
    "Crime",
    "Pollution",
    "Housing costs",
    "Taxes",
    "Traffic",
    "Unemployment",
    "Fires"
  ], N_ = [
    "Village",
    "Town",
    "City",
    "Capital",
    "Metropolis",
    "Megalopolis"
  ], D_ = [
    "Easy",
    "Medium",
    "Hard"
  ], kd = (n) => (n == null ? void 0 : n.value) ?? Number(n);
  function B_() {
    var _a2;
    le.evaluationRevision, le.cityPop, le.cityScore;
    const n = ((_a2 = le.attachedSimulator) == null ? void 0 : _a2.micropolis) ?? null;
    if (!n) return {
      yes: 0,
      no: 0,
      problems: [],
      population: 0,
      migration: 0,
      assessedValue: 0,
      cityClass: "",
      gameLevel: "",
      score: 0,
      scoreChange: 0
    };
    const e = [], t = n.countProblems();
    for (let s = 0; s < t; s++) {
      const o = n.getProblemNumber(s);
      if (o < 0) break;
      e.push({
        name: F_[o] ?? `Problem ${o}`,
        percent: n.getProblemVotes(s)
      });
    }
    const r = n.cityYes;
    return {
      yes: r,
      no: 100 - r,
      problems: e,
      population: Number(n.cityPop),
      migration: Number(n.cityPopDelta),
      assessedValue: Number(n.cityAssessedValue),
      cityClass: N_[kd(n.cityClass)] ?? "",
      gameLevel: D_[kd(n.gameLevel)] ?? "",
      score: n.cityScore,
      scoreChange: n.cityScoreDelta
    };
  }
  var $_ = te("<dt> </dt> <dd> </dd>", 1), U_ = te('<dl class="rows"></dl>'), W_ = te('<p class="none">No complaints yet.</p>'), z_ = te('<div data-panel-body="evaluation"><section class="group"><h3 class="group-title">Public opinion</h3> <p class="question indent">Is the mayor doing a good job?</p> <dl class="rows"><dt>Yes</dt> <dd> </dd> <dt>No</dt> <dd> </dd></dl></section> <section class="group"><h3 class="group-title">Worst problems</h3> <!></section> <section class="group"><h3 class="group-title">Statistics</h3> <dl class="rows"><dt>Population</dt> <dd> </dd> <dt>Net migration</dt> <dd> </dd> <dt>Assessed value</dt> <dd> </dd> <dt>Category</dt> <dd> </dd> <dt>Game level</dt> <dd> </dd></dl></section> <section class="group"><h3 class="group-title">Score</h3> <dl class="rows"><dt>Overall</dt> <dd> </dd> <dt>Annual change</dt> <dd> </dd></dl></section></div>');
  function H_(n, e) {
    Mt(e, true);
    const t = ye(B_);
    var r = z_(), s = T(r), o = x(T(s), 4), l = x(T(o), 2), u = T(l);
    _(l);
    var d = x(l, 4), f = T(d);
    _(d), _(o), _(s);
    var v = x(s, 2), g = x(T(v), 2);
    {
      var y = (pe) => {
        var Se = U_();
        tt(Se, 21, () => i(t).problems, (Ce) => Ce.name, (Ce, _e3) => {
          var q = $_(), he = kt(q), xe = T(he, true);
          _(he);
          var Me = x(he, 2), de = T(Me);
          _(Me), fe(() => {
            ee(xe, i(_e3).name), ee(de, `${i(_e3).percent ?? ""}%`);
          }), j(Ce, q);
        }), _(Se), j(pe, Se);
      }, k = (pe) => {
        var Se = W_();
        j(pe, Se);
      };
      Ie(g, (pe) => {
        i(t).problems.length ? pe(y) : pe(k, -1);
      });
    }
    _(v);
    var M = x(v, 2), m = x(T(M), 2), A = x(T(m), 2), L = T(A, true);
    _(A);
    var S = x(A, 4);
    let C;
    var E = T(S, true);
    _(S);
    var R = x(S, 4), F = T(R, true);
    _(R);
    var $ = x(R, 4), D = T($, true);
    _($);
    var W = x($, 4), me = T(W, true);
    _(W), _(m), _(M);
    var be = x(M, 2), K = x(T(be), 2), re = x(T(K), 2), X = T(re, true);
    _(re);
    var Q = x(re, 4);
    let ue;
    var Y = T(Q, true);
    _(Q), _(K), _(be), _(r), fe((pe, Se, Ce, _e3, q) => {
      ee(u, `${i(t).yes ?? ""}%`), ee(f, `${i(t).no ?? ""}%`), ee(L, pe), C = et(S, 1, "", null, C, {
        positive: i(t).migration > 0,
        negative: i(t).migration < 0
      }), ee(E, Se), ee(F, Ce), ee(D, i(t).cityClass), ee(me, i(t).gameLevel), ee(X, _e3), ue = et(Q, 1, "", null, ue, {
        positive: i(t).scoreChange > 0,
        negative: i(t).scoreChange < 0
      }), ee(Y, q);
    }, [
      () => bi(i(t).population),
      () => cd(i(t).migration),
      () => Ur(i(t).assessedValue),
      () => bi(i(t).score),
      () => cd(i(t).scoreChange)
    ]), j(n, r), Pt();
  }
  const ki = [
    {
      id: "res",
      label: "Residential",
      type: 0,
      colour: "#00e600"
    },
    {
      id: "com",
      label: "Commercial",
      type: 1,
      colour: "#0000e6"
    },
    {
      id: "ind",
      label: "Industrial",
      type: 2,
      colour: "#ffff00"
    },
    {
      id: "money",
      label: "Cash flow",
      type: 3,
      colour: "#007f00"
    },
    {
      id: "crime",
      label: "Crime",
      type: 4,
      colour: "#ff0000"
    },
    {
      id: "pollution",
      label: "Pollution",
      type: 5,
      colour: "#997f4c"
    }
  ], j_ = {
    ten: "10 years",
    "hundred-twenty": "120 years"
  }, V_ = {
    ten: 0,
    "hundred-twenty": 1
  }, Sd = [
    "res",
    "com",
    "ind"
  ];
  function q_(n) {
    var _a2;
    le.historyRevision, le.cityTime;
    const e = ((_a2 = le.attachedSimulator) == null ? void 0 : _a2.micropolis) ?? null;
    if (!e) return [];
    const t = /* @__PURE__ */ new Map();
    for (const o of ki) {
      const l = e.getHistorySeries(o.type, V_[n]);
      t.set(o.id, l.slice().reverse());
    }
    const r = Math.max(...Sd.flatMap((o) => t.get(o))), s = r > 128 ? 128 / r : 1;
    return ki.map((o) => {
      const l = Sd.includes(o.id) ? s : 1;
      return {
        info: o,
        values: t.get(o.id).map((u) => Math.max(0, Math.min(255, u * l)) / 256)
      };
    });
  }
  var Y_ = mr('<line x1="0" stroke="#a0a0a0" stroke-width="0.5" vector-effect="non-scaling-stroke"></line>'), G_ = mr('<polyline fill="none" stroke-width="2" vector-effect="non-scaling-stroke"></polyline>'), X_ = te('<label class="svelte-13wj123"><input type="radio" name="graph-scale"/> </label>'), K_ = te('<span class="shown-count svelte-13wj123"> </span>'), J_ = te('<label class="key svelte-13wj123"><input type="checkbox"/> <span class="swatch svelte-13wj123"></span> </label>'), Q_ = te('<div class="legend svelte-13wj123"></div>'), Z_ = te('<div class="graph svelte-13wj123" data-panel-body="graph"><svg preserveAspectRatio="none" role="img" aria-label="City history graph" class="svelte-13wj123"><rect fill="#bfbfbf"></rect><!><!></svg> <div role="separator" aria-orientation="horizontal" aria-label="Make the graph taller or shorter" title="Drag to make the graph taller or shorter; double-click for its own height"></div> <div class="scales svelte-13wj123" role="radiogroup" aria-label="Time span"></div> <button type="button" class="fold svelte-13wj123"><span aria-hidden="true">\u25B8</span> Histories <!></button> <!></div>');
  function ek(n, e) {
    var _a2;
    Mt(e, true);
    let t = Z(false);
    const r = "micropolis-graph-histories-folded";
    let s = Z(((_a2 = globalThis.localStorage) == null ? void 0 : _a2.getItem(r)) === "1");
    function o() {
      I(s, !i(s));
      try {
        i(s) ? localStorage.setItem(r, "1") : localStorage.removeItem(r);
      } catch {
      }
    }
    function l(K) {
      if (K.button !== 0) return;
      const re = K.currentTarget, X = re.closest(".body");
      if (!X) return;
      K.preventDefault(), re.setPointerCapture(K.pointerId), I(t, true);
      const Q = K.clientY, ue = X.getBoundingClientRect().height, Y = (Se) => rs("graph", ue + (Se.clientY - Q)), pe = () => {
        I(t, false), re.removeEventListener("pointermove", Y), re.removeEventListener("pointerup", pe), re.removeEventListener("pointercancel", pe);
      };
      re.addEventListener("pointermove", Y), re.addEventListener("pointerup", pe), re.addEventListener("pointercancel", pe);
    }
    let u = Z("ten"), d = Ht({
      res: true,
      com: true,
      ind: true,
      money: true,
      crime: true,
      pollution: true
    });
    const f = ye(() => q_(i(u))), v = 240, g = 128;
    function y(K) {
      const re = K.length > 1 ? v / (K.length - 1) : v;
      return K.map((X, Q) => `${(Q * re).toFixed(1)},${(g - X * g).toFixed(1)}`).join(" ");
    }
    var k = Z_(), M = T(k);
    ce(M, "viewBox", "0 0 240 128");
    var m = T(M);
    ce(m, "width", v), ce(m, "height", g);
    var A = x(m);
    tt(A, 16, () => [
      0.25,
      0.5,
      0.75
    ], (K) => K, (K, re) => {
      var X = Y_();
      ce(X, "x2", v), fe(() => {
        ce(X, "y1", g * re), ce(X, "y2", g * re);
      }), j(K, X);
    });
    var L = x(A);
    tt(L, 17, () => i(f), (K) => K.info.id, (K, re) => {
      var X = Vn(), Q = kt(X);
      {
        var ue = (Y) => {
          var pe = G_();
          fe((Se) => {
            ce(pe, "points", Se), ce(pe, "stroke", i(re).info.colour);
          }, [
            () => y(i(re).values)
          ]), j(Y, pe);
        };
        Ie(Q, (Y) => {
          d[i(re).info.id] && Y(ue);
        });
      }
      j(K, X);
    }), _(M);
    var S = x(M, 2);
    let C;
    var E = x(S, 2);
    tt(E, 21, () => Object.entries(j_), ([K, re]) => K, (K, re) => {
      var X = ye(() => cl(i(re), 2));
      let Q = () => i(X)[0], ue = () => i(X)[1];
      var Y = X_(), pe = T(Y);
      Lt(pe);
      var Se = x(pe);
      _(Y), fe(() => {
        In(pe, Q()), On(pe, i(u) === Q()), ee(Se, ` ${ue() ?? ""}`);
      }), oe("change", pe, () => I(u, Q(), true)), j(K, Y);
    }), _(E);
    var R = x(E, 2), F = T(R);
    let $;
    var D = x(F, 2);
    {
      var W = (K) => {
        var re = K_(), X = T(re);
        _(re), fe((Q) => ee(X, `${Q ?? ""} of ${ki.length ?? ""} shown`), [
          () => ki.filter((Q) => d[Q.id]).length
        ]), j(K, re);
      };
      Ie(D, (K) => {
        i(s) && K(W);
      });
    }
    _(R);
    var me = x(R, 2);
    {
      var be = (K) => {
        var re = Q_();
        tt(re, 21, () => ki, (X) => X.id, (X, Q) => {
          var ue = J_(), Y = T(ue);
          Lt(Y);
          var pe = x(Y, 2);
          let Se;
          var Ce = x(pe);
          _(ue), fe(() => {
            On(Y, d[i(Q).id]), Se = $t(pe, "", Se, {
              background: i(Q).colour
            }), ee(Ce, ` ${i(Q).label ?? ""}`);
          }), oe("change", Y, (_e3) => d[i(Q).id] = _e3.currentTarget.checked), j(X, ue);
        }), _(re), j(K, re);
      };
      Ie(me, (K) => {
        i(s) || K(be);
      });
    }
    _(k), fe(() => {
      C = et(S, 1, "split svelte-13wj123", null, C, {
        active: i(t)
      }), ce(R, "aria-expanded", !i(s)), ce(R, "title", i(s) ? "Show the histories to choose from" : "Fold the histories away"), $ = et(F, 1, "chevron svelte-13wj123", null, $, {
        open: !i(s)
      });
    }), oe("pointerdown", S, l), oe("dblclick", S, () => rs("graph", null)), oe("click", R, o), j(n, k), Pt();
  }
  dn([
    "pointerdown",
    "dblclick",
    "change",
    "click"
  ]);
  var tk = te('<button type="button" class="text place svelte-61lacj" title="Go there"> </button>'), nk = te('<span class="text svelte-61lacj"> </span>'), rk = te('<li><span class="when svelte-61lacj"> </span> <!></li>'), sk = te('<ol class="svelte-61lacj"></ol>'), ik = te('<p class="none svelte-61lacj">No messages yet.</p>'), ok = te('<div class="messages svelte-61lacj" data-panel-body="messages"><!></div>');
  function ak(n, e) {
    Mt(e, true);
    const t = ye(() => [
      ...le.messageLog
    ].reverse());
    var r = ok(), s = T(r);
    {
      var o = (u) => {
        var d = sk();
        tt(d, 23, () => i(t), (f, v) => i(t).length - v, (f, v) => {
          var g = rk();
          let y;
          var k = T(g), M = T(k, true);
          _(k);
          var m = x(k, 2);
          {
            var A = (S) => {
              var C = tk(), E = T(C, true);
              _(C), fe((R) => ee(E, R), [
                () => Bs(i(v).index)
              ]), oe("click", C, () => le.panMapTo(i(v).x, i(v).y, true)), j(S, C);
            }, L = (S) => {
              var C = nk(), E = T(C, true);
              _(C), fe((R) => ee(E, R), [
                () => Bs(i(v).index)
              ]), j(S, C);
            };
            Ie(m, (S) => {
              i(v).x >= 0 && i(v).y >= 0 ? S(A) : S(L, -1);
            });
          }
          _(g), fe((S) => {
            y = et(g, 1, "svelte-61lacj", null, y, {
              important: i(v).important
            }), ee(M, S);
          }, [
            () => Rc(i(v).month, i(v).year)
          ]), j(f, g);
        }), _(d), j(u, d);
      }, l = (u) => {
        var d = ik();
        j(u, d);
      };
      Ie(s, (u) => {
        i(t).length ? u(o) : u(l, -1);
      });
    }
    _(r), j(n, r), Pt();
  }
  dn([
    "click"
  ]);
  const lk = "" + new URL("../assets/tilessm.CqZprp4v.png", import.meta.url).href;
  var ck = te("<option> </option>"), uk = te('<span class="swatch svelte-6tafd5" title="Falling"></span>'), dk = te('<span class="swatch svelte-6tafd5" title="More of it, more of these pixels"></span> <!>', 1), hk = te('<div data-panel-body="map" class="map-panel svelte-6tafd5"><label class="choose svelte-6tafd5"><span>Overlay:</span> <button type="button" class="pie-button svelte-6tafd5" title="Choose an overlay from a pie menu" aria-label="Choose an overlay from a pie menu">\u{1F967}</button> <select class="svelte-6tafd5"><option>None</option><!></select> <!></label> <div class="map svelte-6tafd5" role="img" aria-label="The whole city; press or drag to move the map there"><canvas></canvas> <canvas class="over svelte-6tafd5"></canvas></div></div> <!>', 1);
  function fk(n, e) {
    Mt(e, true);
    const t = hs({
      count: 10,
      first: 0,
      clockwise: true,
      label: "Overlay",
      note: `Point to see one on the map,
let go to keep it`
    }, [
      ...So.slice(0, 5).map((ne) => ({
        label: ne.label,
        about: ne.about,
        action: `overlay:${ne.id}`
      })),
      {
        label: "None",
        about: "Just the city",
        action: "overlay:"
      },
      ...So.slice(5).map((ne) => ({
        label: ne.label,
        about: ne.about,
        action: `overlay:${ne.id}`
      }))
    ]);
    let r = Z(null);
    yt(() => {
      if (i(r)) return zo();
    });
    let s = Z(true), o = "";
    function l(ne) {
      Oo(ne), ui(typeof (ne == null ? void 0 : ne.action) == "string" ? ne.action.replace(/^overlay:/, "") : o);
    }
    function u(ne) {
      o = dr.id, ne.preventDefault(), ne.currentTarget.setPointerCapture(ne.pointerId), I(s, true), I(r, {
        x: ne.clientX,
        y: ne.clientY
      }, true);
    }
    function d(ne) {
      if (ne.key !== "Enter" && ne.key !== " ") return;
      ne.preventDefault();
      const Pe = ne.currentTarget.getBoundingClientRect();
      o = dr.id, I(s, false), I(r, {
        x: Pe.left + Pe.width / 2,
        y: Pe.top + Pe.height / 2
      }, true);
    }
    function f(ne, Pe) {
      I(r, null), Fo(), typeof (Pe == null ? void 0 : Pe.action) == "string" && ui(Pe.action.replace(/^overlay:/, ""));
    }
    function v() {
      I(r, null), ui(o), No();
    }
    const g = 3, y = 1023, k = 250, M = 100;
    let m = Z(null), A = Z(null), L = Z(null), S = Z(120), C = Z(100), E = Z(Ht({
      left: 0,
      top: 0,
      width: 0,
      height: 0
    }));
    const R = ye(() => la(dr.id));
    let F = null, $ = 0, D = null;
    async function W() {
      const ne = new Image();
      ne.crossOrigin = "anonymous", ne.src = lk, await ne.decode();
      const Pe = document.createElement("canvas");
      Pe.width = ne.width, Pe.height = ne.height;
      const Ve = Pe.getContext("2d");
      Ve.drawImage(ne, 0, 0);
      const Ke = new Uint32Array(Ve.getImageData(0, 0, ne.width, ne.height).data.buffer);
      $ = Math.floor(ne.height / g), F = new Uint32Array($ * g * g);
      for (let Fe = 0; Fe < $; Fe++) for (let Ne = 0; Ne < g; Ne++) for (let Te = 0; Te < g; Te++) F[Fe * 9 + Ne * g + Te] = Ke[(Fe * g + Ne) * ne.width + Te];
    }
    function me() {
      const ne = le.memory.mapU16, Pe = le.memory.bounds();
      if (!ne || !Pe || !F || !i(A)) return;
      (Pe.w !== i(S) || Pe.h !== i(C)) && (I(S, Pe.w, true), I(C, Pe.h, true));
      const Ve = i(S) * g, Ke = i(C) * g;
      (!D || D.width !== Ve || D.height !== Ke) && (D = new ImageData(Ve, Ke));
      const Fe = new Uint32Array(D.data.buffer);
      for (let Ne = 0; Ne < i(S); Ne++) for (let Te = 0; Te < i(C); Te++) {
        let Re = ne[Ne * i(C) + Te] & y;
        Re >= $ && (Re = 0);
        const Qe = Re * 9, wt = Te * g * Ve + Ne * g;
        for (let Ze = 0; Ze < g; Ze++) for (let It = 0; It < g; It++) Fe[wt + Ze * Ve + It] = F[Qe + Ze * g + It];
      }
      (i(A).width !== Ve || i(A).height !== Ke) && (i(A).width = Ve, i(A).height = Ke, be()), i(A).getContext("2d").putImageData(D, 0, 0);
    }
    function be() {
      if (!i(m) || !i(A) || !i(L) || !i(A).width) return;
      const ne = i(m).getBoundingClientRect(), Pe = Math.min(ne.width / i(A).width, ne.height / i(A).height), Ve = i(A).width * Pe, Ke = i(A).height * Pe;
      I(E, {
        left: (ne.width - Ve) / 2,
        top: (ne.height - Ke) / 2,
        width: Ve,
        height: Ke
      }, true), I(Se, Pe < 1);
      const Fe = window.devicePixelRatio || 1, Ne = Math.max(1, Math.round(Ve * Fe)), Te = Math.max(1, Math.round(Ke * Fe));
      (i(L).width !== Ne || i(L).height !== Te) && (i(L).width = Ne, i(L).height = Te), pe();
    }
    let K = null, re = null, X = null, Q = 2654435769;
    function ue() {
      return Q ^= Q << 13, Q ^= Q >>> 17, Q ^= Q << 5, (Q >>> 0) / 4294967296;
    }
    function Y() {
      var _a2;
      const ne = (_a2 = le.simulator) == null ? void 0 : _a2.micropolis;
      if (!i(R) || !(ne == null ? void 0 : ne.getDataMap)) {
        K = null;
        return;
      }
      const Pe = ne.getDataMap(i(R).which);
      (Pe == null ? void 0 : Pe.data) && (re = {
        data: [],
        blockSize: Pe.blockSize,
        width: Pe.width,
        height: Pe.height
      }, K = K1(i(R), Pe));
    }
    function pe() {
      if (!i(L) || !i(L).width) return;
      const ne = i(L).getContext("2d"), Pe = i(L).width, Ve = i(L).height;
      if (ne.clearRect(0, 0, Pe, Ve), i(R) && K && re) {
        (!X || X.width !== Pe || X.height !== Ve) && (X = new ImageData(Pe, Ve));
        const wt = new Uint32Array(X.data.buffer);
        wt.fill(0);
        const Ze = _d(i(R).color), It = _d(i(R).negative ?? i(R).color), xt = re.blockSize, Tt = re.height, Xe = i(S) / Pe, jt = i(C) / Ve;
        for (let sn = 0; sn < Ve; sn++) {
          const mt = Math.floor((sn + 0.5) * jt / xt), Je = sn * Pe;
          for (let vt = 0; vt < Pe; vt++) {
            const Ot = Math.floor((vt + 0.5) * Xe / xt), en = K[Ot * Tt + mt];
            en !== 0 && ue() < Math.abs(en) * J1 && (wt[Je + vt] = en > 0 ? Ze : It);
          }
        }
        ne.putImageData(X, 0, 0);
      }
      const Ke = le.mapView;
      if (Ke.w <= 0) return;
      const Fe = Pe / i(S), Ne = Ve / i(C), Te = window.devicePixelRatio || 1, Re = (Ke.x - Ke.w / 2) * Fe, Qe = (Ke.y - Ke.h / 2) * Ne;
      ne.lineWidth = 2 * Te, ne.strokeStyle = "rgba(0, 0, 0, 0.7)", ne.strokeRect(Re + Te, Qe + Te, Ke.w * Fe, Ke.h * Ne), ne.lineWidth = 1.5 * Te, ne.strokeStyle = "#ffffff", ne.strokeRect(Re, Qe, Ke.w * Fe, Ke.h * Ne);
    }
    yt(() => {
      le.mapView, pe();
    }), yt(() => {
      le.mapRevision, me(), Y();
    }), yt(() => {
      dr.id, Y(), pe();
    });
    let Se = Z(false);
    yt(() => {
      const ne = le.quake;
      if (!(!ne.strength || !i(m))) return Ec(i(m), ne.strength, ne.at);
    }), Ir(() => {
      const ne = new ResizeObserver(be);
      i(m) && ne.observe(i(m));
      let Pe = 0, Ve = 0;
      return W().then(() => {
        me(), Y(), be(), Pe = window.setInterval(() => {
          me(), Y();
        }, k), Ve = window.setInterval(() => {
          i(R) && pe();
        }, M);
      }), () => {
        clearInterval(Pe), clearInterval(Ve), ne.disconnect();
      };
    });
    function Ce(ne) {
      if (!i(m) || i(E).width <= 0) return null;
      const Pe = i(m).getBoundingClientRect(), Ve = (ne.clientX - Pe.left - i(E).left) / i(E).width * i(S), Ke = (ne.clientY - Pe.top - i(E).top) / i(E).height * i(C);
      return [
        Math.max(0, Math.min(i(S), Ve)),
        Math.max(0, Math.min(i(C), Ke))
      ];
    }
    function _e3(ne) {
      ne.preventDefault();
      const Pe = Math.exp(-ne.deltaY * (ne.deltaMode === 1 ? 0.05 : 15e-4)), Ve = Math.max(0.8, Math.min(1.25, Pe));
      Zt.dispatch(Ve > 1 ? "view.zoom-in" : "view.zoom-out", {
        source: "panel",
        args: {
          factor: Ve
        }
      });
    }
    let q = false;
    function he(ne) {
      const Pe = Ce(ne);
      Pe && le.panMapTo(Pe[0], Pe[1]);
    }
    function xe(ne) {
      var _a2;
      ne.button === 0 && (q = true, (_a2 = i(m)) == null ? void 0 : _a2.setPointerCapture(ne.pointerId), he(ne));
    }
    function Me(ne) {
      q && he(ne);
    }
    function de(ne) {
      var _a2;
      q = false, (_a2 = i(m)) == null ? void 0 : _a2.releasePointerCapture(ne.pointerId);
    }
    var Ue = hk(), Ye = kt(Ue), qe = T(Ye), ie = x(T(qe), 2), U = x(ie, 2), ae = T(U);
    ae.value = ae.__value = "";
    var G = x(ae);
    tt(G, 17, () => So, (ne) => ne.id, (ne, Pe) => {
      var Ve = ck(), Ke = T(Ve, true);
      _(Ve);
      var Fe = {};
      fe(() => {
        ee(Ke, i(Pe).label), Fe !== (Fe = i(Pe).id) && (Ve.value = (Ve.__value = i(Pe).id) ?? "");
      }), j(ne, Ve);
    }), _(U);
    var De;
    cs(U);
    var Be = x(U, 2);
    {
      var dt = (ne) => {
        var Pe = dk(), Ve = kt(Pe);
        let Ke;
        var Fe = x(Ve, 2);
        {
          var Ne = (Te) => {
            var Re = uk();
            let Qe;
            fe(() => Qe = $t(Re, "", Qe, {
              background: i(R).negative
            })), j(Te, Re);
          };
          Ie(Fe, (Te) => {
            i(R).negative && Te(Ne);
          });
        }
        fe(() => Ke = $t(Ve, "", Ke, {
          background: i(R).color
        })), j(ne, Pe);
      };
      Ie(Be, (ne) => {
        i(R) && ne(dt);
      });
    }
    _(qe);
    var se = x(qe, 2);
    let we;
    var J = T(se);
    let Ge;
    hn(J, (ne) => I(A, ne), () => i(A));
    var We = x(J, 2);
    let ze;
    hn(We, (ne) => I(L, ne), () => i(L)), _(se), hn(se, (ne) => I(m, ne), () => i(m)), _(Ye);
    var at = x(Ye, 2);
    {
      var lt = (ne) => {
        {
          let Pe = ye(() => Ho && i(s));
          Wo(ne, {
            get pie() {
              return t;
            },
            get at() {
              return i(r);
            },
            get pressed() {
              return i(s);
            },
            get lock() {
              return i(Pe);
            },
            onchoose: f,
            oncancel: v,
            onhighlight: (Ve, Ke) => l(Ke)
          });
        }
      };
      Ie(at, (ne) => {
        i(r) && ne(lt);
      });
    }
    fe(() => {
      De !== (De = dr.id) && (U.value = (U.__value = dr.id) ?? "", jr(U, dr.id)), we = $t(se, "", we, {
        "aspect-ratio": `${i(S) ?? ""} / ${i(C) ?? ""}`
      }), Ge = et(J, 1, "city svelte-6tafd5", null, Ge, {
        shrunk: i(Se)
      }), ze = $t(We, "", ze, {
        left: `${i(E).left ?? ""}px`,
        top: `${i(E).top ?? ""}px`,
        width: `${i(E).width ?? ""}px`,
        height: `${i(E).height ?? ""}px`
      });
    }), oe("pointerdown", ie, u), oe("contextmenu", ie, (ne) => ne.preventDefault()), oe("keydown", ie, d), oe("change", U, (ne) => ui(ne.currentTarget.value)), oe("pointerdown", se, xe), oe("pointermove", se, Me), oe("pointerup", se, de), Mn("pointercancel", se, de), Mn("wheel", se, _e3), j(n, Ue), Pt();
  }
  dn([
    "pointerdown",
    "contextmenu",
    "keydown",
    "change",
    "pointermove",
    "pointerup"
  ]);
  var pk = te('<div class="sprite-smoke svelte-1mg280h"></div>'), mk = te('<div class="sprite-sheet svelte-1mg280h"></div>');
  function Of(n, e) {
    Mt(e, true);
    const t = ye(() => nb(e.viewport, e.instance)), r = ye(() => Ko(e.instance.packId, e.instance.manifestId)), s = ye(() => {
      var _a2, _b2;
      return ((_a2 = i(r)) == null ? void 0 : _a2.frames.find((f) => f.index === e.instance.frame)) ?? ((_b2 = i(r)) == null ? void 0 : _b2.frames[0]);
    }), o = ye(() => e.instance.manifestId === Tc);
    var l = Vn(), u = kt(l);
    {
      var d = (f) => {
        var v = Vn(), g = kt(v);
        {
          var y = (M) => {
            var m = pk();
            let A;
            fe(() => A = $t(m, "", A, {
              left: `${i(t).bounds.x + i(t).bounds.w * 0.25}px`,
              top: `${i(t).bounds.y + i(t).bounds.h * 0.25}px`,
              width: `${i(t).bounds.w * 0.5}px`,
              height: `${i(t).bounds.h * 0.5}px`,
              "background-color": e.instance.tint ?? "#ffffff",
              opacity: e.instance.opacity ?? 0.7,
              "z-index": e.instance.zIndex ?? 50
            })), j(M, m);
          }, k = (M) => {
            var m = mk();
            let A;
            fe(() => {
              var _a2, _b2;
              return A = $t(m, "", A, {
                left: `${i(t).bounds.x ?? ""}px`,
                top: `${i(t).bounds.y ?? ""}px`,
                width: `${i(t).bounds.w ?? ""}px`,
                height: `${i(t).bounds.h ?? ""}px`,
                "background-image": `url(${i(r).sheetUrl ?? ""})`,
                "background-position": `-${(((_a2 = i(s)) == null ? void 0 : _a2.atlas.x) ?? 0) * (i(t).bounds.w / i(r).frameWidth)}px -${(((_b2 = i(s)) == null ? void 0 : _b2.atlas.y) ?? 0) * (i(t).bounds.h / i(r).frameHeight)}px`,
                "background-size": `${(i(r).frames.length > 0 ? (i(r).frames[i(r).frames.length - 1].atlas.x + i(r).frameWidth) * (i(t).bounds.w / i(r).frameWidth) : i(t).bounds.w) ?? ""}px ${i(t).bounds.h ?? ""}px`,
                opacity: e.instance.opacity ?? 1,
                "z-index": e.instance.zIndex ?? 10,
                transform: e.instance.heading != null ? `rotate(${e.instance.heading}rad)` : void 0,
                "transform-origin": "center center"
              });
            }), j(M, m);
          };
          Ie(g, (M) => {
            i(o) ? M(y) : M(k, -1);
          });
        }
        j(f, v);
      };
      Ie(u, (f) => {
        i(t) && i(r) && f(d);
      });
    }
    j(n, l), Pt();
  }
  var vk = te('<div class="head svelte-1qhr7s7"><button type="button" class="step svelte-1qhr7s7" title="Earlier notice">\u2039</button> <span class="count svelte-1qhr7s7"> </span> <button type="button" class="step svelte-1qhr7s7" title="Later notice">\u203A</button> <span class="when svelte-1qhr7s7"> </span></div> <p class="text svelte-1qhr7s7"> </p>', 1), gk = te('<p class="none">No notices yet. Disasters and other news show here, with a view of the place.</p>'), yk = te('<div class="sprites svelte-1qhr7s7" aria-hidden="true"></div>'), bk = te('<span class="follow svelte-1qhr7s7"> </span>'), wk = te('<div data-panel-body="notice" class="notice svelte-1qhr7s7"><!> <div><canvas aria-label="A live view of the place; press to take the map there" class="svelte-1qhr7s7"></canvas> <!> <!></div></div>');
  function _k(n, e) {
    Mt(e, true);
    const t = 16, r = 0, s = {
      23: r,
      42: 9,
      20: 18,
      21: 30,
      22: 30,
      41: 30
    }, o = 24, l = ye(() => tr.current), u = ye(() => tr.list.length), d = ye(() => tr.index), f = ye(() => i(l) !== null && i(l).x >= 0 && i(l).y >= 0), v = ye(() => i(l) ? y_(i(l)) : null), g = ye(() => i(v) === Ns.monster ? "the monster" : i(v) === Ns.tornado ? "the tornado" : i(v) === Ns.helicopter ? "the helicopter" : null);
    let y = Z(null), k = Z(null), M = null, m = o, A = Z(false);
    yt(() => {
      const q = i(l) ? s[i(l).index] ?? o : o;
      I(A, q === r), i(A) || (m = q), F(), $();
    });
    let L = {
      x: 0,
      y: 0
    }, S = Z(false), C = Z(null);
    const E = ye(() => i(C) ? xi() : []);
    function R() {
      if (i(v) === null) return null;
      const q = xi().find((de) => de.id.startsWith(`engine-${i(v)}-`));
      if (!q) return null;
      const he = Ko(q.packId, q.manifestId), xe = (he == null ? void 0 : he.frameWidth) ?? 0, Me = (he == null ? void 0 : he.frameHeight) ?? 0;
      return [
        (q.worldX - (q.xHot ?? 0) + xe / 2) / t,
        (q.worldY - (q.yHot ?? 0) + Me / 2) / t
      ];
    }
    function F() {
      var _a2;
      if (!M || !i(k)) return;
      const q = i(k).getBoundingClientRect();
      if (q.width <= 0 || q.height <= 0) return;
      const he = window.devicePixelRatio || 1;
      if (i(A)) {
        const de = (_a2 = le.simulator) == null ? void 0 : _a2.micropolisengine, Ue = (de == null ? void 0 : de.WORLD_W) ?? 120, Ye = (de == null ? void 0 : de.WORLD_H) ?? 100;
        m = Math.min(q.width / Ue, q.height / Ye);
      }
      const xe = Math.round(q.width * he), Me = Math.round(q.height * he);
      (i(k).width !== xe || i(k).height !== Me) && (i(k).width = xe, i(k).height = Me), M.setScreenSize(q.width, q.height, he, false), M.zoomTo(m * he / (M.atlasTileWidth * 4)), Br(M, false);
    }
    function $() {
      const q = le.simulator;
      if (!M || !q || !i(f) || !i(l) || !q.syncMapViews()) return;
      M.mapData = q.mapData, M.mopData = q.mopData;
      const he = R();
      I(S, he !== null);
      const xe = q.micropolisengine;
      L = he ? {
        x: he[0],
        y: he[1]
      } : i(A) && xe ? {
        x: xe.WORLD_W / 2,
        y: xe.WORLD_H / 2
      } : {
        x: i(l).x + 0.5,
        y: i(l).y + 0.5
      }, M.panTo(L.x, L.y), M.render();
      const Me = i(k).getBoundingClientRect(), de = m / t, Ue = L.x * t, Ye = L.y * t;
      I(C, {
        zoom: de,
        tileWidth: 1,
        tileHeight: 1,
        worldPixelToScreen: ([qe, ie]) => [
          (qe - Ue) * de + Me.width / 2,
          (ie - Ye) * de + Me.height / 2
        ]
      }, true);
    }
    let D = tr.list.length;
    yt(() => {
      const q = tr.list;
      q.length > D && q.slice(D).some(b_) ? tr.newest() : q.length > D && tr.following && tr.hold(D - 1), D = q.length;
    }), yt(() => {
      const q = le.quake;
      if (!(!q.strength || !i(y))) return Ec(i(y), q.strength, q.at);
    }), Ir(() => {
      let q = 0, he = 0, xe = false;
      const Me = new ResizeObserver(() => {
        F(), $();
      });
      i(y) && Me.observe(i(y));
      let de = false;
      async function Ue() {
        const qe = le.simulator, ie = qe == null ? void 0 : qe.micropolisengine;
        if (!i(k) || !qe || !ie || !qe.syncMapViews()) return;
        de = true;
        const U = Xd(i(k), {
          prefer: [
            "canvas"
          ]
        });
        U && (await U.renderer.initialize(i(k), U.context, qe.mapData, qe.mopData, ie.WORLD_W, ie.WORLD_H, t, t, [
          {
            url: Sh,
            tileCount: 960,
            tilesPerSet: 960,
            rowsPerSet: 32
          }
        ]), !xe && (M = U.renderer, F()));
      }
      const Ye = (qe) => {
        !M && !de && Ue(), M && qe - he > 50 && (he = qe, $()), q = requestAnimationFrame(Ye);
      };
      return q = requestAnimationFrame(Ye), () => {
        xe = true, cancelAnimationFrame(q), Me.disconnect();
      };
    });
    function W() {
      le.panMapTo(L.x, L.y, true);
    }
    function me(q) {
      q.preventDefault(), I(A, false), m = Math.max(2, Math.min(64, m * (q.deltaY > 0 ? 0.9 : 1.1))), F(), $();
    }
    var be = wk(), K = T(be);
    {
      var re = (q) => {
        var he = vk(), xe = kt(he), Me = T(xe), de = x(Me, 2), Ue = T(de);
        _(de);
        var Ye = x(de, 2), qe = x(Ye, 2), ie = T(qe, true);
        _(qe), _(xe);
        var U = x(xe, 2), ae = T(U, true);
        _(U), fe((G, De) => {
          Me.disabled = i(d) <= 0, ee(Ue, `${i(d) + 1} of ${i(u) ?? ""}`), Ye.disabled = i(d) >= i(u) - 1, ee(ie, G), ee(ae, De);
        }, [
          () => Rc(i(l).month, i(l).year),
          () => Bs(i(l).index)
        ]), oe("click", Me, () => tr.previous()), oe("click", Ye, () => tr.next()), j(q, he);
      }, X = (q) => {
        var he = gk();
        j(q, he);
      };
      Ie(K, (q) => {
        i(l) ? q(re) : q(X, -1);
      });
    }
    var Q = x(K, 2);
    let ue;
    var Y = T(Q);
    hn(Y, (q) => I(k, q), () => i(k));
    var pe = x(Y, 2);
    {
      var Se = (q) => {
        var he = yk();
        tt(he, 21, () => i(E), (xe) => xe.id, (xe, Me) => {
          Of(xe, {
            get instance() {
              return i(Me);
            },
            get viewport() {
              return i(C);
            }
          });
        }), _(he), j(q, he);
      };
      Ie(pe, (q) => {
        i(C) && q(Se);
      });
    }
    var Ce = x(pe, 2);
    {
      var _e3 = (q) => {
        var he = bk(), xe = T(he, true);
        _(he), fe((Me) => ee(xe, Me), [
          () => i(S) ? `Following ${i(g)}` : `${i(g)[0].toUpperCase()}${i(g).slice(1)} is gone`
        ]), j(q, he);
      };
      Ie(Ce, (q) => {
        i(g) && q(_e3);
      });
    }
    _(Q), hn(Q, (q) => I(y, q), () => i(y)), _(be), fe(() => ue = et(Q, 1, "view svelte-1qhr7s7", null, ue, {
      hidden: !i(f)
    })), oe("pointerdown", Y, W), Mn("wheel", Y, me), j(n, be), Pt();
  }
  dn([
    "click",
    "pointerdown"
  ]);
  var kk = te("<option> </option>"), Sk = te('<select class="voice svelte-gb7ov"><option> </option><!></select>');
  function xk(n, e) {
    Mt(e, true);
    let t = Rt(e, "sample", 3, ""), r = Rt(e, "yours", 3, false);
    Ir(Gr);
    function s(d) {
      r() ? sg(d) : tg(d), speechSynthesis.cancel();
      const f = t() || (r() ? "This is how you will sound." : "This is how the Machine Room will sound.");
      speechSynthesis.speak(r() ? og(f) : Ti(f));
    }
    var o = Vn(), l = kt(o);
    {
      var u = (d) => {
        var f = Sk(), v = T(f), g = T(v);
        _(v), v.value = v.__value = "";
        var y = x(v);
        tt(y, 17, () => Ut.voices, (M) => M.voiceURI, (M, m) => {
          var A = kk(), L = T(A);
          _(A);
          var S = {};
          fe(() => {
            ee(L, `${i(m).name ?? ""}${i(m).localService ? "" : " (online)"}`), S !== (S = i(m).name) && (A.value = (A.__value = i(m).name) ?? "");
          }), j(M, A);
        }), _(f);
        var k;
        cs(f), fe((M) => {
          ce(f, "aria-label", r() ? "Your voice" : "Voice"), ce(f, "title", r() ? "The voice that says what you type, when the machine reads aloud" : "The voice the Machine Room speaks with, on every page"), ee(g, `Default (${M ?? ""})`), k !== (k = r() ? Ut.you : Ut.name) && (f.value = (f.__value = r() ? Ut.you : Ut.name) ?? "", jr(f, r() ? Ut.you : Ut.name));
        }, [
          () => r() ? rg() : ng()
        ]), oe("change", f, (M) => s(M.currentTarget.value)), j(d, f);
      };
      Ie(l, (d) => {
        Ut.voices.length && d(u);
      });
    }
    j(n, o), Pt();
  }
  dn([
    "change"
  ]);
  var Tk = te('<label class="svelte-1vahjyp"> <input type="range" class="svelte-1vahjyp"/> <output class="svelte-1vahjyp"> </output></label>'), Ek = te('<span class="tone svelte-1vahjyp" role="group" aria-label="Volume, speed and pitch"></span>');
  function Ak(n, e) {
    Mt(e, false), Ir(Gr);
    const t = Object.keys(us);
    function r() {
      const o = speechSynthesis.speaking || speechSynthesis.pending;
      o && speechSynthesis.cancel();
      const l = () => speechSynthesis.speak(Ti("This is how the Machine Room will sound."));
      o ? setTimeout(l, 30) : l();
    }
    lc();
    var s = Ek();
    tt(s, 5, () => t, (o) => o, (o, l) => {
      const u = Tm(() => us[i(l)]);
      var d = Tk(), f = T(d), v = x(f);
      Lt(v);
      var g = x(v, 2), y = T(g, true);
      _(g), _(d), fe((k) => {
        ce(d, "title", `${i(u).label ?? ""} of every voice, ${i(u).min ?? ""} to ${i(u).max ?? ""}; ${i(u).normal ?? ""} is normal. Double-click to set it back.`), ee(f, `${i(u).label ?? ""} `), ce(v, "min", i(u).min), ce(v, "max", i(u).max), ce(v, "step", i(u).step), In(v, Ut[i(l)]), ee(y, k);
      }, [
        () => Ut[i(l)].toFixed(2)
      ]), oe("input", v, (k) => Fu(i(l), Number(k.currentTarget.value))), oe("change", v, r), oe("dblclick", v, () => {
        Fu(i(l), i(u).normal), r();
      }), j(o, d);
    }), _(s), j(n, s), Pt();
  }
  dn([
    "input",
    "change",
    "dblclick"
  ]);
  var Mk = te('<span class="status svelte-2nsgm5"> </span>'), Pk = te(`<div class="sound-settings" data-part="sound-settings" data-panel-body="sound" role="group" aria-label="Sound and speech"><section class="group"><h3 class="group-title">Effects</h3> <div class="indent stack svelte-2nsgm5"><label class="check svelte-2nsgm5"><input type="checkbox"/> Play sound effects</label> <label title="Polite Canadian sorrow: off, a refusal is a quiet boop instead"><input type="checkbox"/> Say "Sorry" when a tool can't</label> <label><span>Volume:</span> <input type="range" min="0" max="1" step="0.05" class="svelte-2nsgm5"/></label></div></section> <section class="group"><h3 class="group-title">Speech</h3> <div class="indent stack svelte-2nsgm5"><label class="check svelte-2nsgm5"><input type="checkbox"/> Speak names of tools and pie items</label> <label><span>Disabled items:</span> <input type="range" min="0" max="1" step="0.05" title="How loud the names of items you cannot choose are" class="svelte-2nsgm5"/></label> <fieldset class="source svelte-2nsgm5"><legend class="svelte-2nsgm5">Spoken with:</legend> <label class="check indent svelte-2nsgm5"><input type="radio" name="speech-source" value="custom"/> Recordings, else the synthesizer</label> <label class="check indent svelte-2nsgm5"><input type="radio" name="speech-source" value="synth"/> The synthesizer only</label></fieldset> <div class="try indent svelte-2nsgm5"><button type="button">Try it</button> <!></div></div></section> <section class="group"><h3 class="group-title">Voice</h3> <div class="indent stack voice svelte-2nsgm5"><!> <!></div></section></div>`);
  function Ck(n, e) {
    Mt(e, false), lc();
    var t = Pk(), r = T(t), s = x(T(r), 2), o = T(s), l = T(o);
    Lt(l), un(), _(o);
    var u = x(o, 2);
    let d;
    var f = T(u);
    Lt(f), un(), _(u);
    var v = x(u, 2);
    let g;
    var y = x(T(v), 2);
    Lt(y), _(v), _(s), _(r);
    var k = x(r, 2), M = x(T(k), 2), m = T(M), A = T(m);
    Lt(A), un(), _(m);
    var L = x(m, 2);
    let S;
    var C = x(T(L), 2);
    Lt(C), _(L);
    var E = x(L, 2), R = x(T(E), 2), F = T(R);
    Lt(F), un(), _(R);
    var $ = x(R, 2), D = T($);
    Lt(D), un(), _($), _(E);
    var W = x(E, 2), me = T(W), be = x(me, 2);
    {
      var K = (Y) => {
        var pe = Mk(), Se = T(pe, true);
        _(pe), fe(() => ee(Se, wr.last)), j(Y, pe);
      };
      Ie(be, (Y) => {
        wr.last && Y(K);
      });
    }
    _(W), _(M), _(k);
    var re = x(k, 2), X = x(T(re), 2), Q = T(X);
    xk(Q, {
      sample: "Residential"
    });
    var ue = x(Q, 2);
    Ak(ue, {}), _(X), _(re), _(t), fe(() => {
      On(l, Qt.effects), d = et(u, 1, "check svelte-2nsgm5", null, d, {
        off: !Qt.effects
      }), On(f, Qt.sorry), f.disabled = !Qt.effects, g = et(v, 1, "slider svelte-2nsgm5", null, g, {
        off: !Qt.effects
      }), In(y, Qt.volume), y.disabled = !Qt.effects, On(A, Qt.speech), S = et(L, 1, "slider svelte-2nsgm5", null, S, {
        off: !Qt.speech
      }), In(C, Qt.disabledVolume), C.disabled = !Qt.speech, E.disabled = !Qt.speech, On(F, Qt.speechSource === "custom"), On(D, Qt.speechSource === "synth"), me.disabled = !Qt.speech;
    }), oe("change", l, (Y) => Jr({
      effects: Y.currentTarget.checked
    })), oe("change", f, (Y) => Jr({
      sorry: Y.currentTarget.checked
    })), oe("input", y, (Y) => Jr({
      volume: Number(Y.currentTarget.value)
    })), oe("change", A, (Y) => Jr({
      speech: Y.currentTarget.checked
    })), oe("input", C, (Y) => Jr({
      disabledVolume: Number(Y.currentTarget.value)
    })), oe("change", F, () => Jr({
      speechSource: "custom"
    })), oe("change", D, () => Jr({
      speechSource: "synth"
    })), oe("click", me, function(...Y) {
      bg == null ? void 0 : bg.apply(this, Y);
    }), j(n, t), Pt();
  }
  dn([
    "change",
    "input",
    "click"
  ]);
  function co(n, e) {
    let t = 0, r = n.length - 1, s = -1;
    for (; t <= r; ) {
      const o = t + r >> 1;
      n[o] <= e ? (s = o, t = o + 1) : r = o - 1;
    }
    return s;
  }
  function Rk(n, e) {
    var _a2, _b2;
    const t = co(n.beats, e), r = n.beats[t] ?? 0, s = n.beats[t + 1] ?? r + 60 / (n.tempo.bpm || 120), o = Math.max(1e-3, s - r), l = n.beats.slice(Math.max(0, t - 4), Math.max(0, t - 4) + 9), u = l.slice(1).map((A, L) => A - l[L]).sort((A, L) => A - L), d = u.length ? 60 / u[u.length >> 1] : n.tempo.bpm, f = co(n.downbeats, r + 1e-3), v = f >= 0 && Math.abs(n.downbeats[f] - r) < 1e-3, g = n.downbeats[f] ?? 0, y = f >= 0 ? Math.max(0, t - co(n.beats, g + 1e-3)) % 4 : t % 4, k = Math.min(n.curves.energy.length - 1, Math.max(0, Math.floor(e * n.curves.hz))), M = Math.min(n.curves.onset_density.length - 1, Math.max(0, Math.floor(e * n.curves.onset_density_hz))), m = co(n.sections, e);
    return {
      t: e,
      beat: Math.max(0, t),
      beatPhase: t < 0 ? 0 : Math.min(1, (e - r) / o),
      bpm: d,
      downbeat: v,
      barBeat: y,
      energy: n.curves.energy[k] ?? 0,
      brightness: n.curves.brightness[k] ?? 0,
      density: n.curves.onset_density[M] ?? 0,
      danceability: ((_b2 = n.curves.danceability) == null ? void 0 : _b2[Math.min((((_a2 = n.curves.danceability) == null ? void 0 : _a2.length) ?? 1) - 1, Math.max(0, Math.floor((e - 4) * (n.curves.danceability_hz ?? 0.5))))]) ?? n.danceability,
      loudnessDb: n.curves.loudness_db[k] ?? -60,
      section: m + 1,
      sectionTime: e - (n.sections[m] ?? 0),
      analysis: n
    };
  }
  function Ff(n, e) {
    var _a2, _b2;
    const t = n.trim();
    let r;
    try {
      r = new URL(t);
    } catch {
      return {
        kind: "page",
        url: t,
        title: e || t
      };
    }
    const s = r.hostname.replace(/^www\.|^m\./, ""), o = e || "";
    if (s === "youtube.com" || s === "youtu.be" || s === "music.youtube.com" || s === "youtube-nocookie.com") {
      const l = r.searchParams.get("list"), u = s === "youtu.be" ? r.pathname.slice(1) : r.searchParams.get("v") ?? ((_a2 = r.pathname.match(/\/(?:embed|shorts|live)\/([\w-]{6,})/)) == null ? void 0 : _a2[1]) ?? null, d = Number(((_b2 = r.searchParams.get("t")) == null ? void 0 : _b2.replace(/s$/, "")) ?? r.searchParams.get("start") ?? 0) || void 0;
      if (l && !u) return {
        kind: "youtube-list",
        listId: l,
        title: o || "YouTube playlist"
      };
      if (u) return {
        kind: "youtube",
        videoId: u,
        title: o || "YouTube video",
        start: d
      };
      if (l) return {
        kind: "youtube-list",
        listId: l,
        title: o || "YouTube playlist"
      };
    }
    if (s.endsWith("bandcamp.com")) {
      const l = r.pathname.startsWith("/EmbeddedPlayer") ? t : "";
      return {
        kind: "bandcamp",
        embed: l,
        page: l ? "" : t,
        title: o || "Bandcamp"
      };
    }
    return /\.(mp3|m4a|aac|ogg|oga|opus|wav|flac)$/i.test(r.pathname) ? {
      kind: "audio",
      url: t,
      title: o || decodeURIComponent(r.pathname.split("/").pop() ?? t)
    } : {
      kind: "page",
      url: t,
      title: o || s
    };
  }
  class Yc {
    constructor() {
      this.fns = /* @__PURE__ */ new Set();
    }
    on(e) {
      return this.fns.add(e), () => this.fns.delete(e);
    }
    emit(e) {
      for (const t of this.fns) t(e);
    }
  }
  class Lk extends Yc {
    constructor() {
      super(), this.kind = "audio", this.controllable = true, this.el = new Audio(), this.el.preload = "auto", this.el.addEventListener("playing", () => this.emit({
        type: "playing"
      })), this.el.addEventListener("pause", () => {
        this.el.ended || this.emit({
          type: "paused"
        });
      }), this.el.addEventListener("ended", () => this.emit({
        type: "ended"
      })), this.el.addEventListener("waiting", () => this.emit({
        type: "waiting"
      })), this.el.addEventListener("stalled", () => this.emit({
        type: "waiting"
      })), this.el.addEventListener("error", () => {
        var _a2, _b2;
        const e = ((_a2 = this.el.error) == null ? void 0 : _a2.code) ?? 0;
        this.emit({
          type: "error",
          message: `audio error ${e}${((_b2 = this.el.error) == null ? void 0 : _b2.message) ? `: ${this.el.error.message}` : ""}`,
          fatal: e === 3 || e === 4
        });
      });
    }
    async load(e, t = 0) {
      const r = e.kind === "track" ? e.track.audio : e.kind === "audio" ? e.url : "";
      if (!r) throw new Error(`An audio source cannot play ${e.kind}`);
      this.el.src !== r && (this.el.src = r);
      const s = () => {
        try {
          this.el.currentTime = t;
        } catch {
        }
      };
      this.el.readyState >= 1 ? s() : this.el.addEventListener("loadedmetadata", s, {
        once: true
      });
    }
    play() {
      this.el.play().catch((e) => {
        this.emit(e.name === "NotAllowedError" ? {
          type: "paused"
        } : {
          type: "error",
          message: e.message,
          fatal: false
        });
      });
    }
    pause() {
      this.el.pause();
    }
    position() {
      return this.el.currentTime || 0;
    }
    duration() {
      return Number.isFinite(this.el.duration) ? this.el.duration : 0;
    }
    setVolume(e) {
      this.el.volume = Math.max(0, Math.min(1, e));
    }
    destroy() {
      this.el.pause(), this.el.removeAttribute("src"), this.el.load();
    }
  }
  let si = null;
  function Ik() {
    var _a2;
    return ((_a2 = window.YT) == null ? void 0 : _a2.Player) ? Promise.resolve() : si || (si = new Promise((n, e) => {
      const t = window.onYouTubeIframeAPIReady;
      window.onYouTubeIframeAPIReady = () => {
        t == null ? void 0 : t(), n();
      };
      const r = document.createElement("script");
      r.src = "https://www.youtube.com/iframe_api", r.onerror = () => {
        si = null, e(new Error("YouTube did not load: offline, or blocked"));
      }, document.head.appendChild(r);
    }), si);
  }
  class Ok extends Yc {
    constructor(e) {
      super(), this.host = e, this.kind = "youtube", this.controllable = true, this.player = null, this.ready = null, this.volume = 100, this.inList = false, this.title = "";
    }
    make() {
      return this.ready ? this.ready : (this.ready = Ik().then(() => new Promise((e) => {
        const t = document.createElement("div");
        this.host.replaceChildren(t), this.player = new window.YT.Player(t, {
          width: "100%",
          height: "100%",
          playerVars: {
            playsinline: 1,
            rel: 0,
            modestbranding: 1
          },
          events: {
            onReady: () => {
              var _a2;
              (_a2 = this.player) == null ? void 0 : _a2.setVolume(this.volume), e();
            },
            onStateChange: (r) => {
              var _a2, _b2, _c2;
              if (r.data === 1) this.title = ((_b2 = (_a2 = this.player) == null ? void 0 : _a2.getVideoData) == null ? void 0 : _b2.call(_a2).title) ?? this.title, this.emit({
                type: "playing"
              });
              else if (r.data === 2) this.emit({
                type: "paused"
              });
              else if (r.data === 3) this.emit({
                type: "waiting"
              });
              else if (r.data === 0) {
                const s = (_c2 = this.player) == null ? void 0 : _c2.getPlaylist();
                (!this.inList || !s || this.player.getPlaylistIndex() >= s.length - 1) && this.emit({
                  type: "ended"
                });
              }
            },
            onError: (r) => {
              const s = r.data === 100 ? "the video is gone" : r.data === 101 || r.data === 150 ? "its owner does not allow it to play here" : `YouTube error ${r.data}`;
              this.inList && this.nextWithin() || this.emit({
                type: "error",
                message: s,
                fatal: true
              });
            }
          }
        });
      })), this.ready);
    }
    async load(e, t = 0) {
      if (await this.make(), e.kind === "youtube") this.inList = false, this.player.loadVideoById({
        videoId: e.videoId,
        startSeconds: t || e.start || 0
      });
      else if (e.kind === "youtube-list") this.inList = true, this.player.loadPlaylist({
        list: e.listId,
        listType: "playlist"
      });
      else throw new Error(`YouTube cannot play ${e.kind}`);
    }
    play() {
      var _a2;
      (_a2 = this.player) == null ? void 0 : _a2.playVideo();
    }
    pause() {
      var _a2;
      (_a2 = this.player) == null ? void 0 : _a2.pauseVideo();
    }
    position() {
      var _a2, _b2;
      return ((_b2 = (_a2 = this.player) == null ? void 0 : _a2.getCurrentTime) == null ? void 0 : _b2.call(_a2)) ?? 0;
    }
    duration() {
      var _a2, _b2;
      return ((_b2 = (_a2 = this.player) == null ? void 0 : _a2.getDuration) == null ? void 0 : _b2.call(_a2)) ?? 0;
    }
    setVolume(e) {
      var _a2;
      this.volume = Math.round(Math.max(0, Math.min(1, e)) * 100), (_a2 = this.player) == null ? void 0 : _a2.setVolume(this.volume);
    }
    nextWithin() {
      var _a2;
      const e = (_a2 = this.player) == null ? void 0 : _a2.getPlaylist();
      return !this.player || !e || this.player.getPlaylistIndex() >= e.length - 1 ? false : (this.player.nextVideo(), true);
    }
    destroy() {
      var _a2;
      (_a2 = this.player) == null ? void 0 : _a2.destroy(), this.player = null, this.ready = null, this.host.replaceChildren();
    }
  }
  class Fk extends Yc {
    constructor(e) {
      super(), this.host = e, this.kind = "bandcamp", this.controllable = false;
    }
    async load(e) {
      if (e.kind !== "bandcamp") throw new Error(`Bandcamp cannot play ${e.kind}`);
      if (!e.embed) {
        this.host.replaceChildren(), window.open(e.page, "_blank", "noopener");
        return;
      }
      const t = document.createElement("iframe");
      t.src = e.embed, t.style.cssText = "border:0;width:100%;height:120px", t.allow = "autoplay", this.host.replaceChildren(t);
    }
    play() {
    }
    pause() {
    }
    position() {
      return 0;
    }
    duration() {
      return 0;
    }
    setVolume() {
    }
    destroy() {
      this.host.replaceChildren();
    }
  }
  const xd = {
    on: true,
    length: 0,
    stay: 0.6,
    jumpiness: 0.5,
    novelty: 0.5,
    guide: 0.6,
    noise: 0.3,
    dither: 3,
    minBeats: 8,
    target: {
      energy: null,
      brightness: null,
      danceability: null
    }
  }, Nk = 2.5, Dk = 100, il = 8e-3, Td = 16;
  let ol = null;
  function Bk() {
    return ol || (ol = new AudioContext()), ol;
  }
  class al {
    constructor(e) {
      this.analysisFor = e, this.kind = "track", this.controllable = true, this.settings = {
        ...xd,
        target: {
          ...xd.target
        }
      }, this.fns = /* @__PURE__ */ new Set(), this.ctx = null, this.out = null, this.buffer = null, this.url = "", this.analysis = null, this.graph = null, this.from = /* @__PURE__ */ new Map(), this.mood = {
        energy: [],
        brightness: [],
        danceability: []
      }, this.voice = null, this.voices = [], this.anchors = [], this.next = -1, this.nextAt = 0, this.since = 0, this.recent = [], this.jumpCount = 0, this.jumpLog = [], this.playedBefore = 0, this.startedAt = 0, this.playing = false, this.pausedAt = 0, this.timer = null, this.volume = 0.8, this.forced = null, this.loadId = 0;
    }
    on(e) {
      return this.fns.add(e), () => this.fns.delete(e);
    }
    emit(e) {
      for (const t of this.fns) t(e);
    }
    async load(e, t = 0) {
      if (e.kind !== "track") throw new Error(`The Infinite Jukebox plays our own pieces, not ${e.kind}`);
      const r = ++this.loadId;
      if (this.halt(), this.emit({
        type: "waiting"
      }), this.ctx = Bk(), this.out || (this.out = this.ctx.createGain(), this.out.connect(this.ctx.destination)), this.out.gain.value = this.volume, this.url !== e.track.audio || !this.buffer) {
        this.buffer = null;
        const o = await fetch(e.track.audio);
        if (!o.ok) throw new Error(`${o.status} ${o.statusText} for ${e.track.audio}`);
        const l = await o.arrayBuffer();
        if (r !== this.loadId) return;
        this.buffer = await this.ctx.decodeAudioData(l), this.url = e.track.audio;
      }
      const s = e.track.analysis ? await this.analysisFor(e.track.analysis) : null;
      r === this.loadId && (this.useAnalysis(s), this.playedBefore = 0, this.jumpCount = 0, this.jumpLog = [], this.recent = [], this.since = 0, this.pausedAt = Math.max(0, Math.min(t, this.buffer.duration - 0.05)));
    }
    useAnalysis(e) {
      var _a2, _b2;
      this.analysis = e, this.graph = (e == null ? void 0 : e.infinite) ?? null, this.from = /* @__PURE__ */ new Map();
      for (const [l, u, d] of ((_a2 = this.graph) == null ? void 0 : _a2.jumps) ?? []) {
        let f = this.from.get(l);
        f || this.from.set(l, f = []), f.push([
          u,
          d
        ]);
      }
      const t = ((_b2 = this.graph) == null ? void 0 : _b2.beats) ?? 0, r = [], s = [], o = [];
      if (e) {
        const l = e.curves;
        for (let u = 0; u < t; u++) {
          const d = e.beats[u], f = Math.min(l.energy.length - 1, Math.floor(d * l.hz));
          r.push(l.energy[f] ?? 0), s.push(l.brightness[f] ?? 0);
          const v = l.danceability, g = v ? Math.min(v.length - 1, Math.max(0, Math.floor((d - 4) * (l.danceability_hz ?? 0.5)))) : 0;
          o.push(Math.min(1, ((v == null ? void 0 : v[g]) ?? e.danceability) / 2.5));
        }
      }
      this.mood = {
        energy: r,
        brightness: s,
        danceability: o
      };
    }
    play() {
      !this.ctx || !this.buffer || this.playing || (this.ctx.resume().then(() => {
        if (this.ctx.state !== "running") {
          this.emit({
            type: "paused"
          });
          return;
        }
      }), this.startFrom(this.pausedAt), this.playing = true, this.timer = setInterval(() => this.schedule(), Dk), this.emit({
        type: "playing"
      }));
    }
    pause() {
      this.playing && (this.pausedAt = this.position(), this.playedBefore = this.played(), this.halt(), this.emit({
        type: "paused"
      }));
    }
    halt() {
      var _a2;
      this.playing = false, this.timer && clearInterval(this.timer), this.timer = null;
      const e = ((_a2 = this.ctx) == null ? void 0 : _a2.currentTime) ?? 0;
      for (const t of this.voices) this.stopVoice(t, e);
      this.voices = [], this.voice = null, this.anchors = [];
    }
    stopVoice(e, t) {
      if (e) try {
        if (e.start > t) {
          e.node.onended = null, e.node.stop(), e.node.disconnect(), this.voices = this.voices.filter((r) => r !== e);
          return;
        }
        e.gain.gain.cancelScheduledValues(t), e.gain.gain.setValueAtTime(e.gain.gain.value, t), e.gain.gain.linearRampToValueAtTime(0, t + il), e.node.stop(t + il + 0.01);
      } catch {
      }
    }
    startVoice(e, t) {
      const r = this.ctx, s = r.createBufferSource();
      s.buffer = this.buffer;
      const o = r.createGain();
      o.gain.setValueAtTime(0, e), o.gain.linearRampToValueAtTime(1, e + il), s.connect(o).connect(this.out), s.start(e, t);
      const l = {
        node: s,
        gain: o,
        start: e
      };
      return this.voices.push(l), s.onended = () => {
        var _a2;
        this.voices = this.voices.filter((u) => u !== l), ((_a2 = this.voice) == null ? void 0 : _a2.node) === s && this.playing && this.next < 0 && (this.playing = false, this.timer && clearInterval(this.timer), this.timer = null, this.pausedAt = 0, this.emit({
          type: "ended"
        }));
      }, l;
    }
    startFrom(e) {
      var _a2;
      const r = this.ctx.currentTime + 0.05;
      this.startedAt = r, this.voice = this.startVoice(r, e);
      const s = ((_a2 = this.analysis) == null ? void 0 : _a2.beats) ?? [], o = this.graph ? this.graph.beats : 0;
      let l = 0;
      for (; l < o && s[l] < e + 1e-3; ) l++;
      this.anchors = [
        {
          ctx: r,
          song: e,
          beat: l - 1
        }
      ], this.next = l < o ? l : -1, this.nextAt = l < o ? r + (s[l] - e) : 0, this.schedule();
    }
    schedule() {
      var _a2, _b2;
      if (!this.ctx || !this.playing) return;
      const e = ((_a2 = this.analysis) == null ? void 0 : _a2.beats) ?? [], t = ((_b2 = this.graph) == null ? void 0 : _b2.beats) ?? 0;
      let r = 0;
      for (; this.next >= 0 && this.nextAt < this.ctx.currentTime + Nk && r++ < 64; ) {
        const o = this.next, l = this.choose(o), u = this.nextAt;
        l !== o ? (this.stopVoice(this.voice, u), this.voice = this.startVoice(u, e[l]), this.jumpCount++, this.jumpLog.push({
          from: o,
          to: l,
          at: u,
          played: this.playedAt(u)
        }), this.jumpLog.length > 32 && this.jumpLog.shift(), this.since = 0) : this.since++, this.anchors.push({
          ctx: u,
          song: e[l],
          beat: l
        }), this.anchors.length > 64 && this.anchors.splice(0, this.anchors.length - 64), this.recent.push(l), this.recent.length > 96 && this.recent.shift();
        const d = l + 1 < t ? e[l + 1] : -1;
        if (d < 0) {
          this.next = -1;
          break;
        }
        this.nextAt = u + (d - e[l]), this.next = l + 1;
      }
      const s = this.ctx.currentTime;
      for (; this.anchors.length > 2 && this.anchors[1].ctx <= s - 1; ) this.anchors.shift();
    }
    choose(e) {
      if (this.forced !== null) {
        const m = this.forced;
        return this.forced = null, m;
      }
      const t = this.settings, r = t.length > 0 && this.playedAt(this.nextAt) >= t.length;
      if (!t.on || r || !this.graph) return e;
      const s = this.graph.last_jump_back, o = t.length === 0 && s !== null;
      if (o && e > s) return this.rescue(s) ?? e;
      const l = (this.from.get(e) ?? []).filter(([m]) => !o || m <= s);
      if (!l.length) return e;
      const u = o && e === s;
      if (this.since < t.minBeats && !u) return e;
      const d = Math.min(2, this.since / 32), f = this.moodGap(e), v = [];
      if (!u) {
        let m = t.stay * (1 - 0.3 * d) + t.guide * (f - this.moodGap(e + 1, Td)) * 2;
        v.push([
          e,
          m
        ]);
      }
      for (const [m, A] of l) {
        if (u && m >= e) continue;
        const L = this.recentness(m);
        let S = t.jumpiness * (0.4 + 0.6 * A) * (0.5 + d);
        S += t.novelty * (0.5 - L), S += t.guide * (f - this.moodGap(m, Td)) * 2, v.push([
          m,
          S
        ]);
      }
      if (!v.length) return e;
      for (const m of v) m[1] = m[1] * (1 + t.noise * (Math.random() * 2 - 1)) + t.noise * 0.3 * Math.random();
      v.sort((m, A) => A[1] - m[1]);
      const g = v.slice(0, Math.max(1, Math.round(t.dither))), y = Math.min(...g.map((m) => m[1])), k = g.map((m) => m[1] - y + 0.05);
      let M = Math.random() * k.reduce((m, A) => m + A, 0);
      for (let m = 0; m < g.length; m++) if (M -= k[m], M <= 0) return g[m][0];
      return g[0][0];
    }
    rescue(e) {
      let t = null;
      for (const [r, s] of this.from.get(e) ?? []) r < e && (!t || s > t[1]) && (t = [
        r,
        s
      ]);
      return t ? t[0] : null;
    }
    moodGap(e, t = 1) {
      const r = this.settings.target, s = [
        "energy",
        "brightness",
        "danceability"
      ].filter((d) => r[d] !== null);
      if (!s.length) return 0;
      let o = 0, l = 0;
      const u = this.mood.energy.length;
      for (let d = e; d < Math.min(u, e + t); d++) for (const f of s) o += Math.abs((this.mood[f][d] ?? 0) - r[f]), l++;
      return l ? o / l : 1;
    }
    recentness(e) {
      for (let t = this.recent.length - 1; t >= 0; t--) if (Math.abs(this.recent[t] - e) < 4) return 1 - (this.recent.length - 1 - t) / this.recent.length;
      return 0;
    }
    hasMap() {
      var _a2;
      return !!((_a2 = this.graph) == null ? void 0 : _a2.jumps.length);
    }
    position() {
      if (!this.playing || !this.ctx) return this.pausedAt;
      const e = this.ctx.currentTime;
      let t = this.anchors[0];
      for (const r of this.anchors) r.ctx <= e && (t = r);
      return t ? Math.max(0, t.song + (e - t.ctx)) : this.pausedAt;
    }
    played() {
      return this.playing && this.ctx ? this.playedAt(this.ctx.currentTime) : this.playedBefore;
    }
    playedAt(e) {
      return this.playedBefore + Math.max(0, e - this.startedAt);
    }
    duration() {
      var _a2;
      return ((_a2 = this.buffer) == null ? void 0 : _a2.duration) ?? 0;
    }
    setVolume(e) {
      this.volume = Math.max(0, Math.min(1, e)), this.out && this.ctx && this.out.gain.setTargetAtTime(this.volume, this.ctx.currentTime, 0.05);
    }
    goTo(e) {
      var _a2, _b2;
      const t = ((_a2 = this.graph) == null ? void 0 : _a2.beats) ?? 0;
      if (e < 0 || e >= t || !this.ctx) return;
      if (!this.playing) {
        this.pausedAt = ((_b2 = this.analysis) == null ? void 0 : _b2.beats[e]) ?? 0;
        return;
      }
      const s = this.ctx.currentTime + 0.03, o = this.anchors.findIndex((f) => f.ctx > s);
      if (o <= 0) {
        this.forced = e;
        return;
      }
      const l = this.anchors[o - 1], u = this.anchors[o].ctx;
      for (const f of [
        ...this.voices
      ]) f.start > s && this.stopVoice(f, s);
      const d = this.jumpLog.filter((f) => f.at > s).length;
      this.jumpLog = this.jumpLog.filter((f) => f.at <= s), this.jumpCount -= d, this.voice = this.voices.filter((f) => f.start <= s).pop() ?? null, this.anchors = this.anchors.slice(0, o), this.next = l.beat + 1, this.nextAt = u, this.forced = e, this.schedule();
    }
    setSettings(e) {
      this.settings = {
        ...this.settings,
        ...e,
        target: {
          ...this.settings.target,
          ...e.target ?? {}
        }
      };
    }
    state() {
      var _a2, _b2, _c2;
      const e = this.position(), t = ((_a2 = this.analysis) == null ? void 0 : _a2.beats) ?? [];
      let r = 0;
      for (; r + 1 < t.length && t[r + 1] <= e; ) r++;
      const s = ((_b2 = this.ctx) == null ? void 0 : _b2.currentTime) ?? 0, o = this.playing ? this.jumpLog.filter((u) => u.at <= s) : this.jumpLog, l = this.jumpLog.length - o.length;
      return {
        beat: r,
        beats: ((_c2 = this.graph) == null ? void 0 : _c2.beats) ?? 0,
        jumps: this.jumpCount - l,
        played: this.played(),
        lastJump: o[o.length - 1] ?? null,
        ending: this.settings.length > 0 && this.played() >= this.settings.length,
        graph: this.graph,
        beatTimes: t
      };
    }
    destroy() {
      this.halt(), this.buffer = null, this.fns.clear();
    }
  }
  const Ed = 15, $k = 0.15;
  function ll(n) {
    return n.kind === "track" ? `${n.track.title} \xB7 ${n.track.artist}` : n.title;
  }
  function Uk(n, e) {
    const t = [];
    for (const r of n) if ("album" in r) {
      const s = e.find((o) => o.id === r.album);
      if (s) for (const o of s.tracks) t.push({
        kind: "track",
        track: o,
        album: s
      });
    } else t.push(Ff(r.url, r.title));
    return t;
  }
  class Wk {
    constructor(e = null) {
      this.host = e, this.items = [], this.index = -1, this.state = "stopped", this.automatic = true, this.shuffle = false, this.volume = 0.8, this.note = "", this.sources = {}, this.infiniteOn = false, this.source = null, this.offSource = null, this.failures = 0, this.retries = 0, this.lastPos = -1, this.stillFor = 0, this.watchdog = null, this.holds = /* @__PURE__ */ new Map(), this.holdId = 0, this.resumeAfterHold = false, this.listeners = /* @__PURE__ */ new Set(), this.history = [], this.analysis = null, this.analyses = /* @__PURE__ */ new Map(), this.wentOffline = () => {
        (this.state === "playing" || this.state === "waiting" || this.state === "loading") && (this.note = "Offline: the music carries on when the network is back", this.setState("offline"));
      }, this.cameOnline = () => {
        var _a2;
        this.state === "offline" && this.index >= 0 && (this.note = "Back online", this.playAt(this.index, false, ((_a2 = this.source) == null ? void 0 : _a2.position()) ?? 0));
      }, typeof window < "u" && (window.addEventListener("offline", this.wentOffline), window.addEventListener("online", this.cameOnline)), this.watchdog = setInterval(() => this.watch(), 1e3);
    }
    setHost(e) {
      this.host = e;
    }
    setItems(e) {
      this.items = e.map((t) => ({
        item: t,
        on: true
      })), this.index = -1, this.changed();
    }
    add(e, t = false) {
      this.items.push({
        item: e,
        on: true
      }), t ? this.playAt(this.items.length - 1) : this.changed();
    }
    addUrl(e, t = true) {
      this.add(Ff(e), t);
    }
    remove(e) {
      e === this.index && this.stop(), this.items.splice(e, 1), this.index > e && this.index--, this.changed();
    }
    setOn(e, t) {
      const r = this.items[e];
      r && (r.on = t), this.changed();
    }
    setAutomatic(e) {
      this.automatic = e, this.note = e ? "Automatic: on to the next piece by itself" : "Manual: stops at the end of each piece", this.changed();
    }
    setShuffle(e) {
      this.shuffle = e, this.changed();
    }
    setVolume(e) {
      this.volume = Math.max(0, Math.min(1, e)), this.applyVolume(), this.changed();
    }
    setInfinite(e) {
      var _a2, _b2, _c2;
      if (e === this.infiniteOn) return;
      this.infiniteOn = e, this.note = e ? "Infinite: our pieces play on, jumping between beats that sound alike" : "Infinite off: each piece plays straight through";
      const t = (_a2 = this.items[this.index]) == null ? void 0 : _a2.item, r = this.state === "playing" || this.state === "loading" || this.state === "waiting";
      if ((t == null ? void 0 : t.kind) === "track" && this.index >= 0) {
        const s = ((_b2 = this.source) == null ? void 0 : _b2.position()) ?? 0;
        (_c2 = this.source) == null ? void 0 : _c2.pause(), this.playAt(this.index, false, s, r);
      } else this.changed();
    }
    infinite() {
      return this.sources.infinite ?? null;
    }
    infiniteSettings(e) {
      const t = this.infiniteSource();
      return e && (t.setSettings(e), this.changed()), t.settings;
    }
    infiniteSource() {
      let e = this.sources.infinite;
      return e || (e = new al((t) => this.analysisAt(t)), this.sources.infinite = e), e;
    }
    analysisAt(e) {
      let t = this.analyses.get(e);
      return t || (t = fetch(e).then((r) => {
        if (!r.ok) throw new Error(`${r.status} ${r.statusText}`);
        return r.json();
      }).catch((r) => (console.warn(`[jukebox] analysis ${e} did not load:`, r), this.analyses.delete(e), null)), this.analyses.set(e, t)), t;
    }
    play() {
      if (this.holds.size) {
        this.resumeAfterHold = true, this.changed();
        return;
      }
      if (this.index < 0 || !this.source) {
        this.next(true);
        return;
      }
      this.state === "failed" && (this.failures = 0), this.source.play();
    }
    pause() {
      var _a2;
      this.resumeAfterHold = false, (_a2 = this.source) == null ? void 0 : _a2.pause(), this.source && !this.source.controllable && this.setState("paused");
    }
    toggle() {
      this.state === "playing" || this.state === "loading" || this.state === "waiting" ? this.pause() : this.play();
    }
    stop() {
      var _a2;
      (_a2 = this.source) == null ? void 0 : _a2.pause(), this.setState("stopped");
    }
    get rolling() {
      return this.state === "playing" || this.state === "loading" || this.state === "waiting" || this.index < 0;
    }
    async next(e = this.rolling) {
      var _a2, _b2;
      if (e && ((_b2 = (_a2 = this.source) == null ? void 0 : _a2.nextWithin) == null ? void 0 : _b2.call(_a2))) return;
      const t = this.pick(1);
      if (t < 0) {
        this.note = "Nothing to play: check some pieces", this.setState("stopped");
        return;
      }
      await this.playAt(t, true, 0, e);
    }
    async prev(e = this.rolling) {
      var _a2;
      const t = ((_a2 = this.source) == null ? void 0 : _a2.position()) ?? 0;
      if (this.source && this.index >= 0 && t > (e ? 4 : 0.25)) {
        await this.playAt(this.index, false, 0, e);
        return;
      }
      const r = this.history.pop();
      if (r !== void 0 && r !== this.index) {
        await this.playAt(r, false, 0, e);
        return;
      }
      const s = this.pick(-1);
      s >= 0 && await this.playAt(s, false, 0, e);
    }
    async choose(e) {
      await this.playAt(e, true, 0, this.rolling);
    }
    pick(e) {
      const t = this.items.map((s, o) => s.on ? o : -1).filter((s) => s >= 0);
      if (!t.length) return -1;
      if (this.shuffle && e > 0) {
        const s = t.filter((l) => l !== this.index), o = s.length ? s : t;
        return o[Math.floor(Math.random() * o.length)];
      }
      const r = this.items.length;
      for (let s = 1; s <= r; s++) {
        const o = ((this.index + e * s) % r + r) % r;
        if (this.items[o].on) return o;
      }
      return -1;
    }
    async playAt(e, t = true, r = 0, s = true) {
      var _a2, _b2;
      const o = this.items[e];
      if (!o) return;
      t && this.index >= 0 && this.index !== e && this.history.push(this.index), this.history.length > 100 && this.history.shift(), this.index = e, this.retries = 0, this.stillFor = 0, this.lastPos = -1;
      const l = o.item;
      if (this.analysis = null, l.kind === "track" && l.track.analysis && this.fetchAnalysis(l.track.analysis, e), l.kind === "page") {
        window.open(l.url, "_blank", "noopener"), this.note = `${l.title} opened in a tab of its own: it does not play inside another page`, this.setState("paused");
        return;
      }
      const u = this.sourceFor(l);
      u !== this.source && ((_a2 = this.source) == null ? void 0 : _a2.pause(), (_b2 = this.offSource) == null ? void 0 : _b2.call(this), this.source = u, this.offSource = u.on((d) => this.heard(d))), this.setState("loading");
      try {
        if (await u.load(l, r), this.applyVolume(), !u.controllable) {
          this.note = "Press play in the player below. The Jukebox cannot start or stop it, so it waits for you to choose the next piece.", this.setState("paused");
          return;
        }
        if (u instanceof al && !u.hasMap() && (this.note = "This piece has no jump map (its analysis did not load): it plays straight through", console.warn("[jukebox] Infinite Jukebox: no jump map for", ll(l))), !s) {
          u.pause(), this.note = r > 0 ? "" : "Cued at the start: press play to begin on the first note", this.setState("paused");
          return;
        }
        if (this.holds.size) {
          this.resumeAfterHold = true, u.pause(), this.setState("paused");
          return;
        }
        u.play();
      } catch (d) {
        this.heard({
          type: "error",
          message: d.message,
          fatal: !!navigator.onLine
        });
      }
    }
    fetchAnalysis(e, t) {
      return this.analysisAt(e).then((r) => (this.index === t && (this.analysis = r, this.changed()), r));
    }
    music() {
      var _a2;
      return !this.analysis || this.state !== "playing" ? null : Rk(this.analysis, ((_a2 = this.source) == null ? void 0 : _a2.position()) ?? 0);
    }
    sourceFor(e) {
      if (this.infiniteOn && e.kind === "track" && e.track.analysis) return this.infiniteSource();
      const t = e.kind === "track" || e.kind === "audio" ? "audio" : e.kind === "bandcamp" ? "bandcamp" : "youtube";
      let r = this.sources[t];
      if (!r) {
        const s = this.host ?? document.createElement("div");
        r = t === "audio" ? new Lk() : t === "bandcamp" ? new Fk(s) : new Ok(s), this.sources[t] = r;
      }
      return r;
    }
    heard(e) {
      var _a2;
      switch (e.type) {
        case "playing": {
          this.failures = 0, this.retries = 0, /^(Offline|Back online|Cued at the start)|trying again/.test(this.note) && (this.note = "");
          const t = (_a2 = this.items[this.index]) == null ? void 0 : _a2.item, r = this.source;
          t && (t.kind === "youtube" || t.kind === "youtube-list") && r.title && /^YouTube (video|playlist)$/.test(t.title) && (t.title = r.title), this.setState("playing");
          break;
        }
        case "paused":
          this.state !== "stopped" && this.setState("paused");
          break;
        case "waiting":
          this.setState(navigator.onLine ? "waiting" : "offline");
          break;
        case "ended":
          this.automatic && !this.holds.size ? this.next() : this.setState("stopped");
          break;
        case "error":
          this.recover(e.message, e.fatal);
          break;
      }
    }
    async recover(e, t) {
      var _a2;
      if (!navigator.onLine) {
        this.note = "Offline: the music carries on when the network is back", this.setState("offline");
        return;
      }
      const r = this.items[this.index] ? ll(this.items[this.index].item) : "the piece";
      if (!t && this.retries < 3) {
        this.retries++;
        const o = 1e3 * 2 ** this.retries;
        this.note = `${r}: ${e}; trying again in ${o / 1e3} s`, this.setState("waiting");
        const l = ((_a2 = this.source) == null ? void 0 : _a2.position()) ?? 0, u = this.index;
        setTimeout(() => {
          this.index === u && this.state === "waiting" && this.playAt(u, false, l);
        }, o);
        return;
      }
      this.failures++;
      const s = this.items.filter((o) => o.on).length;
      if (this.failures >= Math.max(1, s)) {
        this.note = `Stopped: none of the pieces would play (last: ${r}, ${e})`, this.setState("failed");
        return;
      }
      this.note = `Skipped ${r}: ${e}`, this.automatic ? await this.next() : this.setState("stopped");
    }
    watch() {
      var _a2;
      if (this.state !== "playing" && this.state !== "waiting") {
        this.stillFor = 0;
        return;
      }
      const e = ((_a2 = this.source) == null ? void 0 : _a2.position()) ?? 0;
      Math.abs(e - this.lastPos) < 0.05 ? this.stillFor++ : this.stillFor = 0, this.lastPos = e, this.stillFor >= Ed && (this.stillFor = 0, this.recover(`stuck for ${Ed} s`, this.retries >= 2)), this.changed();
    }
    interrupt(e = "pause") {
      var _a2;
      const t = ++this.holdId, r = this.state === "playing" || this.state === "loading" || this.state === "waiting";
      return this.holds.size || (this.resumeAfterHold = r), this.holds.set(t, e), e === "pause" && ((_a2 = this.source) == null ? void 0 : _a2.pause()), this.applyVolume(), this.changed(), () => {
        var _a3;
        this.holds.delete(t) && (this.applyVolume(), !this.holds.size && this.resumeAfterHold && ((_a3 = this.source) == null ? void 0 : _a3.play()), this.changed());
      };
    }
    applyVolume() {
      var _a2;
      const e = [
        ...this.holds.values()
      ].includes("duck");
      (_a2 = this.source) == null ? void 0 : _a2.setVolume(e ? this.volume * $k : this.volume);
    }
    setState(e) {
      this.state = e, this.changed();
    }
    get view() {
      var _a2, _b2, _c2, _d2, _e3;
      const e = [
        ...this.holds.values()
      ];
      return {
        state: this.state,
        automatic: this.automatic,
        shuffle: this.shuffle,
        index: this.index,
        items: this.items.map((t) => ({
          item: t.item,
          on: t.on,
          label: ll(t.item)
        })),
        current: ((_a2 = this.items[this.index]) == null ? void 0 : _a2.item) ?? null,
        position: ((_b2 = this.source) == null ? void 0 : _b2.position()) ?? 0,
        duration: ((_c2 = this.source) == null ? void 0 : _c2.duration()) || (((_d2 = this.items[this.index]) == null ? void 0 : _d2.item.kind) === "track" ? this.items[this.index].item.track.seconds ?? 0 : 0),
        volume: this.volume,
        note: this.note,
        interrupted: e.includes("pause") ? "pause" : e.length ? "duck" : null,
        manual: !!this.source && !this.source.controllable,
        infinite: this.infiniteOn,
        played: this.source instanceof al ? this.source.played() : ((_e3 = this.source) == null ? void 0 : _e3.position()) ?? 0
      };
    }
    subscribe(e) {
      return this.listeners.add(e), e(this.view), () => this.listeners.delete(e);
    }
    changed() {
      const e = this.view;
      for (const t of this.listeners) t(e);
    }
    destroy() {
      this.watchdog && clearInterval(this.watchdog), window.removeEventListener("offline", this.wentOffline), window.removeEventListener("online", this.cameOnline);
      for (const e of Object.values(this.sources)) e == null ? void 0 : e.destroy();
      this.listeners.clear();
    }
  }
  let uo = null;
  function zk(n) {
    return uo || (uo = new Wk(), uo.setItems(n())), uo;
  }
  const Hk = [
    {
      id: "jerry-martin/be-tonal",
      title: "Be Tonal",
      artist: "Jerry Martin",
      year: 2024,
      genre: "jazz fusion",
      cover: "https://raw.githubusercontent.com/SimHacker/MicropolisCore/main/content/music/jerry-martin/be-tonal/cover.jpg",
      about: `Jerry Martin was the audio director and lead composer at Maxis from 1996 to 2004: the music of The
Sims and its expansions, SimCity 3000, SimCity 4, SimCopter, SimTunes and SimPark. Before that he
wrote jazz for television commercials, and after it founded Jerry Martin Music. Be Tonal is his own
album of 2024: ten jazz pieces made with Marc Russo and Rock Hendricks on saxophone, Eddie Ramirez
on trumpet, John R. Burr on piano, Abou Diarrassouba on drums, Richard Harrington on sarod and
Richard De Graffenreid on percussion, with Jerry on guitar, bass and virtual instruments.`,
      permission: `Jerry Martin gave permission by email on 25 December 2026 to use anything from Be Tonal; it was a
personal project of his. No license is named yet. The Jukebox credits him and every musician, and
links to where the album is sold.`,
      links: [
        {
          title: "Buy Be Tonal from Jerry Martin (MP3, FLAC, WAV)",
          url: "https://boombamboom.com/be-tonal-get/"
        },
        {
          title: "Jerry Martin Music",
          url: "https://jerrymartinmusic.com/"
        },
        {
          title: "BoomBamBoom",
          url: "https://boombamboom.com/"
        },
        {
          title: "Jerry Martin on Wikipedia",
          url: "https://en.wikipedia.org/wiki/Jerry_Martin_(composer)"
        },
        {
          title: "Jerry Martin on MusicBrainz",
          url: "https://musicbrainz.org/artist/a5f1a171-993c-4f51-b860-062f920806fd"
        }
      ],
      tracks: [
        {
          id: "jerry-martin/be-tonal/01-spider-bite",
          title: "Spider Bite",
          artist: "Jerry Martin",
          album: "Be Tonal",
          track: 1,
          year: 2024,
          seconds: 360.5,
          audio: "https://hyperties.org/packs/music/jerry-martin/be-tonal/01-spider-bite.mp3",
          musicians: [
            {
              name: "Marc Russo",
              plays: "sax"
            },
            {
              name: "Jerry Martin",
              plays: "virtual instruments"
            }
          ],
          note: null,
          links: [
            {
              title: "Buy Be Tonal from Jerry Martin (MP3, FLAC, WAV)",
              url: "https://boombamboom.com/be-tonal-get/"
            },
            {
              title: "Jerry Martin Music",
              url: "https://jerrymartinmusic.com/"
            },
            {
              title: "BoomBamBoom, Jerry's music outlet",
              url: "https://boombamboom.com/"
            },
            {
              title: "The album's credits (PDF)",
              url: "https://boombamboom.com/wp-content/uploads/2024/04/Be-Tonal-Credits.pdf"
            }
          ],
          analysis: "https://raw.githubusercontent.com/SimHacker/MicropolisCore/main/content/music/jerry-martin/be-tonal/analysis/01-spider-bite.json"
        },
        {
          id: "jerry-martin/be-tonal/02-open-doors",
          title: "Open Doors",
          artist: "Jerry Martin",
          album: "Be Tonal",
          track: 2,
          year: 2024,
          seconds: 265.8,
          audio: "https://hyperties.org/packs/music/jerry-martin/be-tonal/02-open-doors.mp3",
          musicians: [
            {
              name: "Eddie Ramirez",
              plays: "trumpet"
            },
            {
              name: "Rock Hendricks",
              plays: "sax"
            },
            {
              name: "John R. Burr",
              plays: "piano"
            },
            {
              name: "Abou Diarrassouba",
              plays: "drums"
            },
            {
              name: "Jerry Martin",
              plays: "virtual acoustic bass"
            }
          ],
          note: null,
          links: [
            {
              title: "Buy Be Tonal from Jerry Martin (MP3, FLAC, WAV)",
              url: "https://boombamboom.com/be-tonal-get/"
            },
            {
              title: "Jerry Martin Music",
              url: "https://jerrymartinmusic.com/"
            },
            {
              title: "BoomBamBoom, Jerry's music outlet",
              url: "https://boombamboom.com/"
            },
            {
              title: "The album's credits (PDF)",
              url: "https://boombamboom.com/wp-content/uploads/2024/04/Be-Tonal-Credits.pdf"
            }
          ],
          analysis: "https://raw.githubusercontent.com/SimHacker/MicropolisCore/main/content/music/jerry-martin/be-tonal/analysis/02-open-doors.json"
        },
        {
          id: "jerry-martin/be-tonal/03-noise-of-art",
          title: "Noise Of Art",
          artist: "Jerry Martin",
          album: "Be Tonal",
          track: 3,
          year: 2024,
          seconds: 288.2,
          audio: "https://hyperties.org/packs/music/jerry-martin/be-tonal/03-noise-of-art.mp3",
          musicians: [
            {
              name: "Eddie Ramirez",
              plays: "trumpet"
            },
            {
              name: "Jerry Martin",
              plays: "virtual instruments"
            }
          ],
          note: null,
          links: [
            {
              title: "Buy Be Tonal from Jerry Martin (MP3, FLAC, WAV)",
              url: "https://boombamboom.com/be-tonal-get/"
            },
            {
              title: "Jerry Martin Music",
              url: "https://jerrymartinmusic.com/"
            },
            {
              title: "BoomBamBoom, Jerry's music outlet",
              url: "https://boombamboom.com/"
            },
            {
              title: "The album's credits (PDF)",
              url: "https://boombamboom.com/wp-content/uploads/2024/04/Be-Tonal-Credits.pdf"
            }
          ],
          analysis: "https://raw.githubusercontent.com/SimHacker/MicropolisCore/main/content/music/jerry-martin/be-tonal/analysis/03-noise-of-art.json"
        },
        {
          id: "jerry-martin/be-tonal/04-too-funky",
          title: "Too Funky",
          artist: "Jerry Martin",
          album: "Be Tonal",
          track: 4,
          year: 2024,
          seconds: 293.1,
          audio: "https://hyperties.org/packs/music/jerry-martin/be-tonal/04-too-funky.mp3",
          musicians: [
            {
              name: "Marc Russo",
              plays: "sax"
            },
            {
              name: "Jerry Martin",
              plays: "electric guitar, virtual instruments"
            }
          ],
          note: null,
          links: [
            {
              title: "Buy Be Tonal from Jerry Martin (MP3, FLAC, WAV)",
              url: "https://boombamboom.com/be-tonal-get/"
            },
            {
              title: "Jerry Martin Music",
              url: "https://jerrymartinmusic.com/"
            },
            {
              title: "BoomBamBoom, Jerry's music outlet",
              url: "https://boombamboom.com/"
            },
            {
              title: "The album's credits (PDF)",
              url: "https://boombamboom.com/wp-content/uploads/2024/04/Be-Tonal-Credits.pdf"
            }
          ],
          analysis: "https://raw.githubusercontent.com/SimHacker/MicropolisCore/main/content/music/jerry-martin/be-tonal/analysis/04-too-funky.json"
        },
        {
          id: "jerry-martin/be-tonal/05-it-was-such-a-beautiful-life",
          title: "It Was Such A Beautiful Life",
          artist: "Jerry Martin",
          album: "Be Tonal",
          track: 5,
          year: 2024,
          seconds: 304.4,
          audio: "https://hyperties.org/packs/music/jerry-martin/be-tonal/05-it-was-such-a-beautiful-life.mp3",
          musicians: [
            {
              name: "Eddie Ramirez",
              plays: "trumpet"
            },
            {
              name: "Jerry Martin",
              plays: "virtual instruments"
            }
          ],
          note: null,
          links: [
            {
              title: "Buy Be Tonal from Jerry Martin (MP3, FLAC, WAV)",
              url: "https://boombamboom.com/be-tonal-get/"
            },
            {
              title: "Jerry Martin Music",
              url: "https://jerrymartinmusic.com/"
            },
            {
              title: "BoomBamBoom, Jerry's music outlet",
              url: "https://boombamboom.com/"
            },
            {
              title: "The album's credits (PDF)",
              url: "https://boombamboom.com/wp-content/uploads/2024/04/Be-Tonal-Credits.pdf"
            }
          ],
          analysis: "https://raw.githubusercontent.com/SimHacker/MicropolisCore/main/content/music/jerry-martin/be-tonal/analysis/05-it-was-such-a-beautiful-life.json"
        },
        {
          id: "jerry-martin/be-tonal/06-chill-resolve",
          title: "Chill Resolve",
          artist: "Jerry Martin",
          album: "Be Tonal",
          track: 6,
          year: 2024,
          seconds: 414.8,
          audio: "https://hyperties.org/packs/music/jerry-martin/be-tonal/06-chill-resolve.mp3",
          musicians: [
            {
              name: "Marc Russo",
              plays: "sax"
            },
            {
              name: "Jerry Martin",
              plays: "virtual instruments"
            }
          ],
          note: "The first piece Jerry offered for Micropolis, before opening the whole album to it.",
          links: [
            {
              title: "Buy Be Tonal from Jerry Martin (MP3, FLAC, WAV)",
              url: "https://boombamboom.com/be-tonal-get/"
            },
            {
              title: "Jerry Martin Music",
              url: "https://jerrymartinmusic.com/"
            },
            {
              title: "BoomBamBoom, Jerry's music outlet",
              url: "https://boombamboom.com/"
            },
            {
              title: "The album's credits (PDF)",
              url: "https://boombamboom.com/wp-content/uploads/2024/04/Be-Tonal-Credits.pdf"
            }
          ],
          analysis: "https://raw.githubusercontent.com/SimHacker/MicropolisCore/main/content/music/jerry-martin/be-tonal/analysis/06-chill-resolve.json"
        },
        {
          id: "jerry-martin/be-tonal/07-the-couple",
          title: "The Couple",
          artist: "Jerry Martin",
          album: "Be Tonal",
          track: 7,
          year: 2024,
          seconds: 308,
          audio: "https://hyperties.org/packs/music/jerry-martin/be-tonal/07-the-couple.mp3",
          musicians: [
            {
              name: "Eddie Ramirez",
              plays: "trumpet"
            },
            {
              name: "Marc Russo",
              plays: "sax"
            },
            {
              name: "John R. Burr",
              plays: "piano"
            },
            {
              name: "Abou Diarrassouba",
              plays: "drums"
            },
            {
              name: "Jerry Martin",
              plays: "virtual acoustic bass"
            }
          ],
          note: "Shares its name with VitaMoo's two-Sim scene, The Couple.",
          links: [
            {
              title: "Buy Be Tonal from Jerry Martin (MP3, FLAC, WAV)",
              url: "https://boombamboom.com/be-tonal-get/"
            },
            {
              title: "Jerry Martin Music",
              url: "https://jerrymartinmusic.com/"
            },
            {
              title: "BoomBamBoom, Jerry's music outlet",
              url: "https://boombamboom.com/"
            },
            {
              title: "The album's credits (PDF)",
              url: "https://boombamboom.com/wp-content/uploads/2024/04/Be-Tonal-Credits.pdf"
            }
          ],
          analysis: "https://raw.githubusercontent.com/SimHacker/MicropolisCore/main/content/music/jerry-martin/be-tonal/analysis/07-the-couple.json"
        },
        {
          id: "jerry-martin/be-tonal/08-space-walk",
          title: "Space Walk",
          artist: "Jerry Martin",
          album: "Be Tonal",
          track: 8,
          year: 2024,
          seconds: 363.1,
          audio: "https://hyperties.org/packs/music/jerry-martin/be-tonal/08-space-walk.mp3",
          musicians: [
            {
              name: "Eddie Ramirez",
              plays: "trumpet"
            },
            {
              name: "Marc Russo",
              plays: "sax"
            },
            {
              name: "John R. Burr",
              plays: "piano"
            },
            {
              name: "Abou Diarrassouba",
              plays: "drums"
            },
            {
              name: "Jerry Martin",
              plays: "virtual acoustic bass"
            }
          ],
          note: "Ready-made for the moonwalk.",
          links: [
            {
              title: "Buy Be Tonal from Jerry Martin (MP3, FLAC, WAV)",
              url: "https://boombamboom.com/be-tonal-get/"
            },
            {
              title: "Jerry Martin Music",
              url: "https://jerrymartinmusic.com/"
            },
            {
              title: "BoomBamBoom, Jerry's music outlet",
              url: "https://boombamboom.com/"
            },
            {
              title: "The album's credits (PDF)",
              url: "https://boombamboom.com/wp-content/uploads/2024/04/Be-Tonal-Credits.pdf"
            }
          ],
          analysis: "https://raw.githubusercontent.com/SimHacker/MicropolisCore/main/content/music/jerry-martin/be-tonal/analysis/08-space-walk.json"
        },
        {
          id: "jerry-martin/be-tonal/09-unexplored-forest",
          title: "Unexplored Forest",
          artist: "Jerry Martin",
          album: "Be Tonal",
          track: 9,
          year: 2024,
          seconds: 332.4,
          audio: "https://hyperties.org/packs/music/jerry-martin/be-tonal/09-unexplored-forest.mp3",
          musicians: [
            {
              name: "Eddie Ramirez",
              plays: "trumpet"
            },
            {
              name: "Richard Harrington",
              plays: "sarod"
            },
            {
              name: "Jerry Martin",
              plays: "virtual instruments"
            }
          ],
          note: null,
          links: [
            {
              title: "Buy Be Tonal from Jerry Martin (MP3, FLAC, WAV)",
              url: "https://boombamboom.com/be-tonal-get/"
            },
            {
              title: "Jerry Martin Music",
              url: "https://jerrymartinmusic.com/"
            },
            {
              title: "BoomBamBoom, Jerry's music outlet",
              url: "https://boombamboom.com/"
            },
            {
              title: "The album's credits (PDF)",
              url: "https://boombamboom.com/wp-content/uploads/2024/04/Be-Tonal-Credits.pdf"
            }
          ],
          analysis: "https://raw.githubusercontent.com/SimHacker/MicropolisCore/main/content/music/jerry-martin/be-tonal/analysis/09-unexplored-forest.json"
        },
        {
          id: "jerry-martin/be-tonal/10-be-tonal",
          title: "Be Tonal",
          artist: "Jerry Martin",
          album: "Be Tonal",
          track: 10,
          year: 2024,
          seconds: 401.2,
          audio: "https://hyperties.org/packs/music/jerry-martin/be-tonal/10-be-tonal.mp3",
          musicians: [
            {
              name: "Eddie Ramirez",
              plays: "trumpet"
            },
            {
              name: "Marc Russo",
              plays: "sax"
            },
            {
              name: "Abou Diarrassouba",
              plays: "drums"
            },
            {
              name: "Richard De Graffenreid",
              plays: "percussion"
            },
            {
              name: "Jerry Martin",
              plays: "electric guitar, virtual instruments"
            }
          ],
          note: null,
          links: [
            {
              title: "Buy Be Tonal from Jerry Martin (MP3, FLAC, WAV)",
              url: "https://boombamboom.com/be-tonal-get/"
            },
            {
              title: "Jerry Martin Music",
              url: "https://jerrymartinmusic.com/"
            },
            {
              title: "BoomBamBoom, Jerry's music outlet",
              url: "https://boombamboom.com/"
            },
            {
              title: "The album's credits (PDF)",
              url: "https://boombamboom.com/wp-content/uploads/2024/04/Be-Tonal-Credits.pdf"
            }
          ],
          analysis: "https://raw.githubusercontent.com/SimHacker/MicropolisCore/main/content/music/jerry-martin/be-tonal/analysis/10-be-tonal.json"
        }
      ]
    }
  ], jk = [
    {
      album: "jerry-martin/be-tonal"
    }
  ];
  var Vk = te(`<div class="infinite-room svelte-eean8a"><canvas class="infinite-map svelte-eean8a" title="The Infinite Jukebox's map: the piece's beats round the circle, colored by their sound, and the jumps between beats that sound alike. Click a beat to go there."></canvas></div>`);
  function qk(n, e) {
    Mt(e, true);
    let t = Rt(e, "size", 3, 260), r = Z(null), s = Z(0);
    const o = ye(() => Math.max(80, Math.floor(i(s) ? Math.min(t(), i(s)) : t())));
    let l = null, u = "", d = 0;
    const f = (C, E) => {
      const R = E / 2, F = E / 2 - 2, $ = F - Math.max(8, E * 0.06);
      return {
        c: R,
        rOut: F,
        rIn: $,
        ang: (W) => -Math.PI / 2 + 2 * Math.PI * (W + 0.5) / C
      };
    };
    function v(C, E) {
      const R = parseInt(C.slice(1), 16);
      return `rgba(${R >> 16 & 255},${R >> 8 & 255},${R & 255},${E})`;
    }
    function g(C, E, R, F) {
      const $ = E.rIn - 1, D = E.ang(R), W = E.ang(F), me = E.c + $ * Math.cos(D), be = E.c + $ * Math.sin(D), K = E.c + $ * Math.cos(W), re = E.c + $ * Math.sin(W);
      let X = Math.abs(D - W);
      X > Math.PI && (X = 2 * Math.PI - X);
      const Q = 0.15 + 0.5 * (1 - X / Math.PI), ue = E.c + ((me + K) / 2 - E.c) * Q, Y = E.c + ((be + re) / 2 - E.c) * Q;
      C.beginPath(), C.moveTo(me, be), C.quadraticCurveTo(ue, Y, K, re), C.stroke();
    }
    function y(C, E, R) {
      var _a2, _b2, _c2;
      const F = C.graph;
      l = document.createElement("canvas"), l.width = l.height = E * R;
      const $ = l.getContext("2d");
      $.scale(R, R);
      const D = F.beats, W = f(D, E);
      $.lineWidth = 1;
      const me = /* @__PURE__ */ new Map();
      for (const re of F.jumps) {
        const X = me.get(re[0]);
        (!X || re[2] > X[2]) && me.set(re[0], re);
      }
      const be = /* @__PURE__ */ new Set();
      for (const [re, X, Q] of me.values()) {
        const ue = re < X ? `${re}:${X}` : `${X}:${re}`;
        if (be.has(ue)) continue;
        be.add(ue);
        const Y = $.createLinearGradient(W.c + W.rIn * Math.cos(W.ang(re)), W.c + W.rIn * Math.sin(W.ang(re)), W.c + W.rIn * Math.cos(W.ang(X)), W.c + W.rIn * Math.sin(W.ang(X)));
        Y.addColorStop(0, v(((_a2 = F.colors) == null ? void 0 : _a2[re]) ?? "#888888", 0.25 + 0.45 * Q)), Y.addColorStop(1, v(((_b2 = F.colors) == null ? void 0 : _b2[X]) ?? "#888888", 0.25 + 0.45 * Q)), $.strokeStyle = Y, g($, W, re, X);
      }
      const K = 2 * Math.PI / D;
      for (let re = 0; re < D; re++) {
        const X = W.ang(re);
        $.beginPath(), $.arc(W.c, W.c, W.rOut, X - K / 2, X + K / 2 + 2e-3), $.arc(W.c, W.c, W.rIn, X + K / 2 + 2e-3, X - K / 2, true), $.closePath(), $.fillStyle = ((_c2 = F.colors) == null ? void 0 : _c2[re]) ?? "#888", $.fill();
      }
    }
    let k = "";
    function M() {
      d = requestAnimationFrame(M);
      try {
        m();
      } catch (C) {
        const E = C.message;
        E !== k && (k = E, console.error("Infinite Jukebox map:", C));
      }
    }
    function m() {
      var _a2, _b2;
      if (!i(r)) return;
      const C = i(r).getContext("2d");
      if (!C) return;
      const E = window.devicePixelRatio || 1, R = i(o);
      i(r).width !== R * E && (i(r).width = i(r).height = R * E, u = ""), C.setTransform(1, 0, 0, 1, 0, 0), C.clearRect(0, 0, i(r).width, i(r).height);
      const F = (_a2 = e.source) == null ? void 0 : _a2.state();
      if (!(F == null ? void 0 : F.graph)) {
        C.scale(E, E), C.fillStyle = "rgba(255,255,255,0.5)", C.font = "12px system-ui, sans-serif", C.textAlign = "center", C.fillText(e.source ? "No map for this piece" : "Play one of our pieces", R / 2, R / 2);
        return;
      }
      const $ = `${F.beatTimes.length}:${F.graph.jumps.length}:${(_b2 = F.graph.colors) == null ? void 0 : _b2[0]}:${R}:${E}`;
      ($ !== u || !l) && (y(F, R, E), u = $), C.drawImage(l, 0, 0), C.scale(E, E);
      const D = F.graph.beats, W = f(D, R);
      C.lineWidth = 1.6;
      for (const [ue, Y] of F.graph.jumps) ue === F.beat + 1 && (C.strokeStyle = "rgba(255,255,255,0.55)", g(C, W, ue, Y));
      if (F.lastJump) {
        const ue = F.played - F.lastJump.played, Y = Math.max(0.25, 1 - ue / 4);
        C.lineWidth = 4, C.strokeStyle = `rgba(60,255,40,${Y})`, g(C, W, F.lastJump.from, F.lastJump.to);
      }
      if (F.beat >= 0 && F.beat < D) {
        const ue = W.ang(F.beat);
        C.lineWidth = 2, C.strokeStyle = "rgba(255,255,255,0.9)", C.beginPath(), C.moveTo(W.c + W.rIn * 0.35 * Math.cos(ue), W.c + W.rIn * 0.35 * Math.sin(ue)), C.lineTo(W.c + (W.rIn - 2) * Math.cos(ue), W.c + (W.rIn - 2) * Math.sin(ue)), C.stroke(), C.beginPath(), C.arc(W.c + (W.rOut + W.rIn) / 2 * Math.cos(ue), W.c + (W.rOut + W.rIn) / 2 * Math.sin(ue), Math.max(3.5, (W.rOut - W.rIn) * 0.5 + 1), 0, 2 * Math.PI), C.fillStyle = "#ffffff", C.fill(), C.strokeStyle = "#000", C.lineWidth = 1.5, C.stroke();
      }
      const me = (ue) => `${Math.floor(ue / 60)}:${String(Math.floor(ue % 60)).padStart(2, "0")}`, be = `${F.jumps} jump${F.jumps === 1 ? "" : "s"} \xB7 ${me(F.played)} played`, K = F.ending ? "heading for the ending" : `beat ${F.beat + 1} of ${D}`, re = Math.max(11, Math.round(R / 20));
      C.font = `600 ${re}px system-ui, sans-serif`, C.textAlign = "center", C.textBaseline = "middle";
      const X = Math.max(C.measureText(be).width, C.measureText(K).width) + re * 1.4, Q = re * 3;
      C.fillStyle = "rgba(0,0,0,0.78)", C.beginPath(), C.roundRect(R / 2 - X / 2, R / 2 - Q / 2, X, Q, re * 0.6), C.fill(), C.fillStyle = "#ffffff", C.fillText(be, R / 2, R / 2 - re * 0.6), C.font = `${re}px system-ui, sans-serif`, C.fillStyle = "rgba(255,255,255,0.75)", C.fillText(K, R / 2, R / 2 + re * 0.65);
    }
    yt(() => (d = requestAnimationFrame(M), () => cancelAnimationFrame(d)));
    function A(C) {
      var _a2, _b2;
      const E = (_a2 = e.source) == null ? void 0 : _a2.state();
      if (!(E == null ? void 0 : E.graph) || !i(r)) return;
      const R = i(r).getBoundingClientRect(), F = C.clientX - R.left - R.width / 2, $ = C.clientY - R.top - R.height / 2, D = Math.hypot(F, $) / (R.width / i(o)), W = f(E.graph.beats, i(o));
      if (D < W.rIn - 12 || D > W.rOut + 6) return;
      let me = Math.atan2($, F) + Math.PI / 2;
      me < 0 && (me += 2 * Math.PI), (_b2 = e.source) == null ? void 0 : _b2.goTo(Math.floor(me / (2 * Math.PI) * E.graph.beats));
    }
    var L = Vk(), S = T(L);
    hn(S, (C) => I(r, C), () => i(r)), _(L), fe(() => $t(S, `width: ${i(o) ?? ""}px; height: ${i(o) ?? ""}px`)), oe("click", S, A), Hm(L, "clientWidth", (C) => I(s, C)), j(n, L), Pt();
  }
  dn([
    "click"
  ]);
  var Yk = te('<img class="cover svelte-197vs7s"/>'), Gk = te('<div class="by svelte-197vs7s"> <i> </i> </div>'), Xk = te('<p class="note svelte-197vs7s"> </p>'), Kk = te('<p class="inf-hint svelte-197vs7s">Press <b>\u221E Infinite</b> to play our pieces on as long as you like, jumping between beats that sound alike, and see the map.</p>'), Jk = te('<p class="inf-hint svelte-197vs7s">The Infinite Jukebox plays our own pieces: pick one from the list below to see its map.</p>'), Qk = te("<option> </option>"), Zk = te("<option> </option>"), e2 = te("<option> </option>"), t2 = te('<label class="inf-slider svelte-197vs7s"><span class="svelte-197vs7s"> </span> <input type="range" min="0" max="1" step="0.01"/></label>'), n2 = te('<label class="inf-slider svelte-197vs7s"><span class="svelte-197vs7s"><input type="checkbox"/> </span> <input type="range" min="0" max="1" step="0.01"/></label>'), r2 = te(`<div class="inf-row svelte-197vs7s"><label title="How long to play before heading for the piece's own ending" class="svelte-197vs7s">Length <select></select></label> <label title="Pick at random among the best this many choices, weighted by score (1: always the best)" class="svelte-197vs7s">Best of <select></select></label> <label title="Beats to play after a jump before the next" class="svelte-197vs7s">Gap <select></select></label></div> <details class="inf-more svelte-197vs7s"><summary class="svelte-197vs7s">How it chooses</summary> <p class="inf-gloss svelte-197vs7s">At every beat each choice, carrying on or one of the jumps from here, gets a score from these rules, each as strong as its slider. Noise is added, and one of the best is picked.</p> <!> <p class="inf-gloss svelte-197vs7s">The mood to head for (Essentia's measures of the piece, low to high):</p> <!></details>`, 1), s2 = te('<div class="infinite svelte-197vs7s"><!> <!></div>'), i2 = te("<span><b> </b> </span>"), o2 = te('<p class="tnote svelte-197vs7s"> </p>'), a2 = te('<a target="_blank" rel="noopener" class="svelte-197vs7s"> </a>'), l2 = te('<div class="credits"><div class="musicians svelte-197vs7s"></div> <!> <div class="links svelte-197vs7s"></div> <details class="svelte-197vs7s"><summary> </summary> <p class="svelte-197vs7s"> </p> <p class="perm svelte-197vs7s"> </p></details></div>'), c2 = te('<button type="button" class="x svelte-197vs7s" title="Take it off the list">\xD7</button>'), u2 = te('<li><input type="checkbox" class="svelte-197vs7s"/> <button type="button" class="pick svelte-197vs7s"> </button> <!></li>'), d2 = te(`<div class="now svelte-197vs7s"><!> <div class="what svelte-197vs7s"><div class="title svelte-197vs7s"> </div> <!> <div class="state svelte-197vs7s"><span class="clock svelte-197vs7s"> </span> </div></div></div> <div class="controls svelte-197vs7s"><button type="button" title="Back: the start of this piece, or the one before. Paused, it waits there: cued to begin on the first note." class="svelte-197vs7s">\u23EE</button> <button type="button" class="big svelte-197vs7s"> </button> <button type="button" title="Next piece. Paused, it waits at its start: cued to begin on the first note." class="svelte-197vs7s">\u23ED</button> <button type="button"> </button> <button type="button"><span class="inf-sign svelte-197vs7s">\u221E</span> Infinite</button> <button type="button">\u{1F500}</button> <input type="range" min="0" max="1" step="0.01" aria-label="Volume" title="Volume" class="svelte-197vs7s"/></div> <!> <!> <!> <!> <ol class="list svelte-197vs7s"></ol> <form class="add svelte-197vs7s"><input type="url" placeholder="A YouTube video or playlist, a Bandcamp embed, an MP3\u2026" aria-label="Add music by its address" class="svelte-197vs7s"/> <button type="submit">Add</button></form> <p class="tribute svelte-197vs7s">The Infinite Jukebox is based on the work of <a href="https://musicmachinery.com/" target="_blank" rel="noopener" class="svelte-197vs7s">Paul Lamere</a> at <a href="https://en.wikipedia.org/wiki/The_Echo_Nest" target="_blank" rel="noopener" class="svelte-197vs7s">The Echo Nest</a>: his <a href="https://musicmachinery.com/2012/11/12/the-infinite-jukebox/" target="_blank" rel="noopener" class="svelte-197vs7s">Infinite Jukebox</a>,
			made at the Boston Music Hack Day in November 2012
			(<a href="https://musicmachinery.substack.com/p/the-infinite-jukebox-10-years-later" target="_blank" rel="noopener" class="svelte-197vs7s">ten years later</a>),
			which played a song forever by jumping between beats that sound alike, using The Echo Nest's analysis of music by <a href="https://www.media.mit.edu/people/tristan/overview/" target="_blank" rel="noopener" class="svelte-197vs7s">Tristan Jehan</a>, <a href="https://variogram.com/" target="_blank" rel="noopener" class="svelte-197vs7s">Brian Whitman</a> and their colleagues.
			Izzy Dahanela's <a href="https://github.com/UnderMybrella/EternalJukebox" target="_blank" rel="noopener" class="svelte-197vs7s">Eternal Jukebox</a> carried it on. This one makes its own analysis from the audio with <a href="https://essentia.upf.edu/" target="_blank" rel="noopener" class="svelte-197vs7s">Essentia</a>.</p>`, 1), h2 = te("<div><div></div> <!></div>");
  function f2(n, e) {
    Mt(e, true);
    let t = Rt(e, "jukebox", 3, null), r = Rt(e, "compact", 3, false), s = Z(void 0), o = Z(null), l = Z(""), u = null;
    Ir(() => {
      u = t() ?? zk(() => Uk(jk, Hk)), u.setHost(i(s) ?? null);
      const D = u.subscribe((W) => I(o, W, true));
      return () => {
        D(), u == null ? void 0 : u.setHost(null);
      };
    });
    const d = (D) => Number.isFinite(D) && D > 0 ? `${Math.floor(D / 60)}:${String(Math.floor(D % 60)).padStart(2, "0")}` : "0:00", f = (D) => D.state === "playing" || D.state === "loading" || D.state === "waiting";
    function v(D) {
      return (D == null ? void 0 : D.kind) === "track" ? D : null;
    }
    function g() {
      !i(l).trim() || !u || (u.addUrl(i(l).trim(), true), I(l, ""));
    }
    let y = Z(null);
    function k(D) {
      u && I(y, structuredClone(u.infiniteSettings(D)), true);
    }
    function M(D, W) {
      k({
        target: {
          [D]: W ? 0.5 : null
        }
      });
    }
    const m = [
      {
        key: "jumpiness",
        label: "Jump",
        about: "How strongly it wants to jump: more the longer since the last jump, and more for a closer match"
      },
      {
        key: "stay",
        label: "Stay",
        about: "How strongly it wants to carry on as the piece goes"
      },
      {
        key: "novelty",
        label: "Novelty",
        about: "How strongly it prefers to land somewhere it has not played lately"
      },
      {
        key: "guide",
        label: "Mood",
        about: "How strongly it heads toward the mood set below, looking a few bars ahead on each path"
      },
      {
        key: "noise",
        label: "Noise",
        about: "Randomness added to every choice's score, so it never settles into a rut"
      }
    ], A = [
      [
        0,
        "Forever"
      ],
      [
        180,
        "3 min"
      ],
      [
        300,
        "5 min"
      ],
      [
        600,
        "10 min"
      ],
      [
        1200,
        "20 min"
      ],
      [
        1800,
        "30 min"
      ],
      [
        3600,
        "1 hour"
      ]
    ], L = {
      stopped: "Stopped",
      loading: "Loading\u2026",
      playing: "Playing",
      paused: "Paused",
      waiting: "Buffering\u2026",
      offline: "Offline",
      failed: "Nothing would play"
    };
    var S = h2();
    let C;
    var E = T(S);
    let R;
    hn(E, (D) => I(s, D), () => i(s));
    var F = x(E, 2);
    {
      var $ = (D) => {
        const W = ye(() => v(i(o).current)), me = ye(() => {
          var _a2;
          return i(o).current ? i(W) ? i(W).track.title : (_a2 = i(o).items[i(o).index]) == null ? void 0 : _a2.label : "Nothing playing";
        });
        var be = d2(), K = kt(be), re = T(K);
        {
          var X = (Fe) => {
            var Ne = Yk();
            fe(() => {
              ce(Ne, "src", i(W).album.cover), ce(Ne, "alt", `${i(W).album.title ?? ""} cover`);
            }), j(Fe, Ne);
          };
          Ie(re, (Fe) => {
            var _a2;
            ((_a2 = i(W)) == null ? void 0 : _a2.album.cover) && Fe(X);
          });
        }
        var Q = x(re, 2), ue = T(Q), Y = T(ue, true);
        _(ue);
        var pe = x(ue, 2);
        {
          var Se = (Fe) => {
            var Ne = Gk(), Te = T(Ne), Re = x(Te), Qe = T(Re, true);
            _(Re);
            var wt = x(Re);
            _(Ne), fe(() => {
              ce(Ne, "title", `${i(W).track.artist ?? ""}, ${i(W).album.title ?? ""} (${i(W).album.year ?? ""}), track ${i(W).track.track ?? ""}`), ee(Te, `${i(W).track.artist ?? ""} \xB7 `), ee(Qe, i(W).album.title), ee(wt, ` (${i(W).album.year ?? ""}) \xB7 track ${i(W).track.track ?? ""}`);
            }), j(Fe, Ne);
          };
          Ie(pe, (Fe) => {
            i(W) && Fe(Se);
          });
        }
        var Ce = x(pe, 2), _e3 = T(Ce), q = T(_e3);
        _(_e3);
        var he = x(_e3);
        _(Ce), _(Q), _(K);
        var xe = x(K, 2), Me = T(xe), de = x(Me, 2), Ue = T(de, true);
        _(de);
        var Ye = x(de, 2), qe = x(Ye, 2);
        let ie;
        var U = T(qe, true);
        _(qe);
        var ae = x(qe, 2);
        let G;
        var De = x(ae, 2);
        let Be;
        var dt = x(De, 2);
        Lt(dt), _(xe);
        var se = x(xe, 2);
        {
          var we = (Fe) => {
            var Ne = Xk(), Te = T(Ne, true);
            _(Ne), fe(() => ee(Te, i(o).note)), j(Fe, Ne);
          };
          Ie(se, (Fe) => {
            i(o).note && Fe(we);
          });
        }
        var J = x(se, 2);
        {
          var Ge = (Fe) => {
            var Ne = Kk();
            j(Fe, Ne);
          }, We = (Fe) => {
            var Ne = Jk();
            j(Fe, Ne);
          };
          Ie(J, (Fe) => {
            var _a2;
            i(o).infinite ? ((_a2 = i(o).current) == null ? void 0 : _a2.kind) !== "track" && Fe(We, 1) : Fe(Ge);
          });
        }
        var ze = x(J, 2);
        {
          var at = (Fe) => {
            const Ne = ye(() => i(y) ?? (u == null ? void 0 : u.infiniteSettings()) ?? null);
            var Te = s2(), Re = T(Te);
            {
              let Ze = ye(() => (u == null ? void 0 : u.infinite()) ?? null), It = ye(() => r() ? 180 : 250);
              qk(Re, {
                get source() {
                  return i(Ze);
                },
                get size() {
                  return i(It);
                }
              });
            }
            var Qe = x(Re, 2);
            {
              var wt = (Ze) => {
                var It = r2(), xt = kt(It), Tt = T(xt), Xe = x(T(Tt));
                tt(Xe, 21, () => A, ([Ee, ot]) => Ee, (Ee, ot) => {
                  var ft = ye(() => cl(i(ot), 2));
                  let Et = () => i(ft)[0], yn = () => i(ft)[1];
                  var an = Qk(), Fn = T(an, true);
                  _(an);
                  var qn = {};
                  fe(() => {
                    ee(Fn, yn()), qn !== (qn = Et()) && (an.value = (an.__value = Et()) ?? "");
                  }), j(Ee, an);
                }), _(Xe);
                var jt;
                cs(Xe), _(Tt);
                var sn = x(Tt, 2), mt = x(T(sn));
                tt(mt, 20, () => [
                  1,
                  2,
                  3,
                  4,
                  5
                ], (Ee) => Ee, (Ee, ot) => {
                  var ft = Zk(), Et = T(ft, true);
                  _(ft);
                  var yn = {};
                  fe(() => {
                    ee(Et, ot), yn !== (yn = ot) && (ft.value = (ft.__value = ot) ?? "");
                  }), j(Ee, ft);
                }), _(mt);
                var Je;
                cs(mt), _(sn);
                var vt = x(sn, 2), Ot = x(T(vt));
                tt(Ot, 20, () => [
                  4,
                  8,
                  16,
                  32,
                  64
                ], (Ee) => Ee, (Ee, ot) => {
                  var ft = e2(), Et = T(ft, true);
                  _(ft);
                  var yn = {};
                  fe(() => {
                    ee(Et, ot), yn !== (yn = ot) && (ft.value = (ft.__value = ot) ?? "");
                  }), j(Ee, ft);
                }), _(Ot);
                var en;
                cs(Ot), _(vt), _(xt);
                var Sn = x(xt, 2), fn = x(T(Sn), 4);
                tt(fn, 17, () => m, (Ee) => Ee.key, (Ee, ot) => {
                  var ft = t2(), Et = T(ft), yn = T(Et, true);
                  _(Et);
                  var an = x(Et, 2);
                  Lt(an), _(ft), fe(() => {
                    ce(ft, "title", i(ot).about), ee(yn, i(ot).label), In(an, i(Ne)[i(ot).key]);
                  }), oe("input", an, (Fn) => k({
                    [i(ot).key]: Fn.currentTarget.valueAsNumber
                  })), j(Ee, ft);
                });
                var ct = x(fn, 4);
                tt(ct, 16, () => [
                  [
                    "energy",
                    "Energy"
                  ],
                  [
                    "brightness",
                    "Brightness"
                  ],
                  [
                    "danceability",
                    "Danceability"
                  ]
                ], ([Ee, ot]) => Ee, (Ee, ot) => {
                  var ft = ye(() => cl(ot, 2));
                  let Et = () => i(ft)[0], yn = () => i(ft)[1];
                  const an = ye(Et);
                  var Fn = n2(), qn = T(Fn), z = T(qn);
                  Lt(z);
                  var ve = x(z);
                  _(qn);
                  var $e = x(qn, 2);
                  Lt($e), _(Fn), fe((nt) => {
                    ce(Fn, "title", `Head for ${nt ?? ""} this high; unchecked, any`), On(z, i(Ne).target[i(an)] !== null), ee(ve, ` ${yn() ?? ""}`), $e.disabled = i(Ne).target[i(an)] === null, In($e, i(Ne).target[i(an)] ?? 0.5);
                  }, [
                    () => yn().toLowerCase()
                  ]), oe("change", z, (nt) => M(i(an), nt.currentTarget.checked)), oe("input", $e, (nt) => k({
                    target: {
                      [i(an)]: nt.currentTarget.valueAsNumber
                    }
                  })), j(Ee, Fn);
                }), _(Sn), fe(() => {
                  jt !== (jt = i(Ne).length) && (Xe.value = (Xe.__value = i(Ne).length) ?? "", jr(Xe, i(Ne).length)), Je !== (Je = i(Ne).dither) && (mt.value = (mt.__value = i(Ne).dither) ?? "", jr(mt, i(Ne).dither)), en !== (en = i(Ne).minBeats) && (Ot.value = (Ot.__value = i(Ne).minBeats) ?? "", jr(Ot, i(Ne).minBeats));
                }), oe("change", Xe, (Ee) => k({
                  length: Number(Ee.currentTarget.value)
                })), oe("change", mt, (Ee) => k({
                  dither: Number(Ee.currentTarget.value)
                })), oe("change", Ot, (Ee) => k({
                  minBeats: Number(Ee.currentTarget.value)
                })), j(Ze, It);
              };
              Ie(Qe, (Ze) => {
                i(Ne) && Ze(wt);
              });
            }
            _(Te), j(Fe, Te);
          };
          Ie(ze, (Fe) => {
            var _a2;
            i(o).infinite && ((_a2 = i(o).current) == null ? void 0 : _a2.kind) === "track" && Fe(at);
          });
        }
        var lt = x(ze, 2);
        {
          var ne = (Fe) => {
            var Ne = l2(), Te = T(Ne);
            tt(Te, 21, () => i(W).track.musicians, (mt) => mt.name + mt.plays, (mt, Je) => {
              var vt = i2(), Ot = T(vt), en = T(Ot, true);
              _(Ot);
              var Sn = x(Ot);
              _(vt), fe(() => {
                ee(en, i(Je).name), ee(Sn, ` ${i(Je).plays ?? ""}`);
              }), j(mt, vt);
            }), _(Te);
            var Re = x(Te, 2);
            {
              var Qe = (mt) => {
                var Je = o2(), vt = T(Je, true);
                _(Je), fe(() => ee(vt, i(W).track.note)), j(mt, Je);
              };
              Ie(Re, (mt) => {
                i(W).track.note && mt(Qe);
              });
            }
            var wt = x(Re, 2);
            tt(wt, 21, () => i(W).track.links, (mt) => mt.url, (mt, Je) => {
              var vt = a2(), Ot = T(vt, true);
              _(vt), fe(() => {
                ce(vt, "href", i(Je).url), ee(Ot, i(Je).title);
              }), j(mt, vt);
            }), _(wt);
            var Ze = x(wt, 2), It = T(Ze), xt = T(It);
            _(It);
            var Tt = x(It, 2), Xe = T(Tt, true);
            _(Tt);
            var jt = x(Tt, 2), sn = T(jt, true);
            _(jt), _(Ze), _(Ne), fe(() => {
              ee(xt, `About ${i(W).album.artist ?? ""} and ${i(W).album.title ?? ""}`), ee(Xe, i(W).album.about), ee(sn, i(W).album.permission);
            }), j(Fe, Ne);
          };
          Ie(lt, (Fe) => {
            i(W) && !r() && Fe(ne);
          });
        }
        var Pe = x(lt, 2);
        tt(Pe, 21, () => i(o).items, di, (Fe, Ne, Te) => {
          var Re = u2();
          let Qe;
          var wt = T(Re);
          Lt(wt);
          var Ze = x(wt, 2), It = T(Ze, true);
          _(Ze);
          var xt = x(Ze, 2);
          {
            var Tt = (Xe) => {
              var jt = c2();
              oe("click", jt, () => u == null ? void 0 : u.remove(Te)), j(Xe, jt);
            };
            Ie(xt, (Xe) => {
              i(Ne).item.kind !== "track" && Xe(Tt);
            });
          }
          _(Re), fe(() => {
            Qe = et(Re, 1, "svelte-197vs7s", null, Qe, {
              current: Te === i(o).index
            }), On(wt, i(Ne).on), ce(wt, "aria-label", `Play ${i(Ne).label ?? ""}`), ce(Ze, "title", `Play ${i(Ne).label ?? ""} (paused: cue it at its start)`), ee(It, i(Ne).label);
          }), oe("change", wt, (Xe) => u == null ? void 0 : u.setOn(Te, Xe.currentTarget.checked)), oe("click", Ze, () => void (u == null ? void 0 : u.choose(Te))), j(Fe, Re);
        }), _(Pe);
        var Ve = x(Pe, 2), Ke = T(Ve);
        Lt(Ke), un(2), _(Ve), un(2), fe((Fe, Ne, Te, Re) => {
          ce(ue, "title", i(me)), ee(Y, i(me)), ce(Ce, "title", `${L[i(o).state] ?? i(o).state ?? ""}${i(o).interrupted === "pause" ? ", held by the game" : i(o).interrupted === "duck" ? ", quieted by the game" : ""}`), ee(q, `${Fe ?? ""} / ${Ne ?? ""}`), ee(he, ` \xB7 ${L[i(o).state] ?? i(o).state ?? ""}${i(o).interrupted === "pause" ? " (held)" : i(o).interrupted === "duck" ? " (quiet)" : ""}`), ce(de, "title", Te), ee(Ue, Re), ce(qe, "aria-pressed", i(o).automatic), ce(qe, "title", i(o).automatic ? "Automatic: on to the next piece by itself. Press for manual." : "Manual: stops at the end of each piece. Press for automatic."), ie = et(qe, 1, "svelte-197vs7s", null, ie, {
            on: i(o).automatic
          }), ee(U, i(o).automatic ? "Auto" : "Manual"), ce(ae, "aria-pressed", i(o).infinite), ce(ae, "title", i(o).infinite ? "Infinite: our pieces play on as long as you like, jumping between beats that sound alike. Press to play them straight through." : "Press for the Infinite Jukebox: our pieces play on as long as you like, jumping between beats that sound alike"), G = et(ae, 1, "svelte-197vs7s", null, G, {
            on: i(o).infinite
          }), ce(De, "aria-pressed", i(o).shuffle), ce(De, "title", i(o).shuffle ? "At random. Press for in turn." : "In turn. Press for at random."), Be = et(De, 1, "svelte-197vs7s", null, Be, {
            on: i(o).shuffle
          }), In(dt, i(o).volume);
        }, [
          () => d(i(o).position),
          () => d(i(o).duration),
          () => f(i(o)) ? "Pause" : "Play",
          () => f(i(o)) ? "\u23F8" : "\u25B6"
        ]), oe("click", Me, () => void (u == null ? void 0 : u.prev())), oe("click", de, () => u == null ? void 0 : u.toggle()), oe("click", Ye, () => void (u == null ? void 0 : u.next())), oe("click", qe, () => {
          var _a2;
          return u == null ? void 0 : u.setAutomatic(!((_a2 = i(o)) == null ? void 0 : _a2.automatic));
        }), oe("click", ae, () => {
          var _a2;
          u == null ? void 0 : u.setInfinite(!((_a2 = i(o)) == null ? void 0 : _a2.infinite)), !i(y) && u && I(y, structuredClone(u.infiniteSettings()), true);
        }), oe("click", De, () => {
          var _a2;
          return u == null ? void 0 : u.setShuffle(!((_a2 = i(o)) == null ? void 0 : _a2.shuffle));
        }), oe("input", dt, (Fe) => u == null ? void 0 : u.setVolume(Fe.currentTarget.valueAsNumber)), Mn("submit", Ve, (Fe) => {
          Fe.preventDefault(), g();
        }), $d(Ke, () => i(l), (Fe) => I(l, Fe)), j(D, be);
      };
      Ie(F, (D) => {
        i(o) && D($);
      });
    }
    _(S), fe(() => {
      var _a2;
      C = et(S, 1, "jukebox svelte-197vs7s", null, C, {
        compact: r()
      }), R = et(E, 1, "player svelte-197vs7s", null, R, {
        shown: !!((_a2 = i(o)) == null ? void 0 : _a2.current) && (i(o).current.kind === "youtube" || i(o).current.kind === "youtube-list" || i(o).current.kind === "bandcamp")
      });
    }), j(n, S), Pt();
  }
  dn([
    "click",
    "input",
    "change"
  ]);
  var p2 = te('<div class="panel-body"><!></div>');
  function m2(n) {
    var e = p2(), t = T(e);
    f2(t, {}), _(e), j(n, e);
  }
  var v2 = te('<li class="svelte-3b2j92"><a target="_blank" rel="noopener" class="svelte-3b2j92"> </a> <span class="svelte-3b2j92"> </span></li>'), g2 = te('<section class="svelte-3b2j92"><h3 class="svelte-3b2j92"> </h3> <p class="for svelte-3b2j92"> </p> <ul class="svelte-3b2j92"></ul></section>'), y2 = te(`<div class="about svelte-3b2j92"><p class="lead svelte-3b2j92">Micropolis is SimCity's own simulator. Will Wright designed SimCity at Maxis in 1989; Electronic Arts released its code under the GPL in 2008,
		as Micropolis, for the One Laptop per Child project. Don Hopkins made this web edition: the engine compiled to WebAssembly, with pie menus,
		panels and speech.</p> <p class="credits svelte-3b2j92"><b>Simulation:</b> Will Wright. <b>Unix version, interface, multi-player:</b> Don Hopkins. <b>Code cleanup and documentation:</b> Albert Hofkamp. <b>Graphic and multi-player game design:</b> Tom Tjon a Loi. <b>Motherboard tiles:</b> Corey Jackson. <a target="_blank" rel="noopener" class="svelte-3b2j92">Everyone else</a>.</p> <!> <p class="support svelte-3b2j92">Micropolis is free software. <a href="https://www.patreon.com/DonHopkins" target="_blank" rel="noopener noreferrer" class="svelte-3b2j92">Support its work on Patreon</a>.</p></div>`);
  function b2(n, e) {
    Mt(e, false);
    const t = "https://github.com/SimHacker/MicropolisCore", r = [
      {
        title: "Playing",
        for: "If you want to build a better city",
        links: [
          {
            href: "/guide.html",
            label: "How to play",
            about: "This edition: the pies, the panels, the keys"
          },
          {
            href: "/manual/tutorial.html",
            label: "Tutorial",
            about: "Your first city, step by step"
          },
          {
            href: "/manual/reference.html",
            label: "Reference",
            about: "Every tool and window, explained"
          },
          {
            href: "/manual/index.html",
            label: "The manual",
            about: "All of it, to read or print"
          }
        ]
      },
      {
        title: "The people",
        for: "If you want to know who made it, and who it learned from",
        links: [
          {
            href: "/pages/about/will-wright",
            label: "Will Wright",
            about: "Designed SimCity, The Sims and Spore"
          },
          {
            href: "/pages/about/don-hopkins",
            label: "Don Hopkins",
            about: "Ported SimCity to Unix, worked on The Sims, made this edition"
          },
          {
            href: "/pages/about/chaim-gingold",
            label: "Chaim Gingold",
            about: "Wrote Building SimCity, drew its reverse diagrams"
          },
          {
            href: "/pages/about/stone-librande",
            label: "Stone Librande",
            about: "Whole game systems on one page"
          },
          {
            href: "/pages/about/yoot-saito",
            label: "Yoot Saito",
            about: "The Tower (SimTower), Seaman"
          },
          {
            href: "/pages/about/richard-bartle",
            label: "Richard Bartle",
            about: "MUD1, and the player types"
          },
          {
            href: "/manual/credits.html",
            label: "Full credits",
            about: "Everyone who worked on Micropolis"
          }
        ]
      },
      {
        title: "Learning by building",
        for: "If you teach, or want to learn how people learn",
        links: [
          {
            href: "/pages/about/constructionist-education",
            label: "Constructionist education",
            about: "Knowledge built by making and sharing things"
          },
          {
            href: "/pages/about/constructionist-education/seymour-papert",
            label: "Seymour Papert",
            about: "Logo, and learning by building"
          },
          {
            href: "/pages/about/constructionist-education/alan-kay",
            label: "Alan Kay",
            about: "The Dynabook and Smalltalk"
          },
          {
            href: "/pages/about/constructionist-education/marvin-minsky",
            label: "Marvin Minsky",
            about: "The Society of Mind"
          },
          {
            href: "/pages/about/constructionist-education/jean-piaget",
            label: "Jean Piaget",
            about: "Children as builders of their own knowledge"
          },
          {
            href: "/pages/about/constructionist-education/doreen-nelson",
            label: "Doreen Nelson",
            about: "Design-Based Learning: students build model cities"
          }
        ]
      },
      {
        title: "Interfaces",
        for: "If you design how people use software",
        links: [
          {
            href: "/pages/about/ben-shneiderman",
            label: "Ben Shneiderman",
            about: "Direct manipulation, and the dynamic zone finder"
          },
          {
            href: "/pages/about/bret-victor",
            label: "Bret Victor",
            about: "Explorable explanations"
          },
          {
            href: `${t}/blob/main/skills/pie-menu-design/PRINCIPLES.md`,
            label: "Why pie menus work",
            about: "Fitts' law, direct manipulation, an interface to agency"
          },
          {
            href: `${t}/blob/main/skills/pie-menu-design/EXAMPLES.md`,
            label: "Pie menus in this game",
            about: "What each one does here, and why"
          }
        ]
      },
      {
        title: "How SimCity works",
        for: "If you design games or study their history",
        links: [
          {
            href: "/pages/building-simcity",
            label: "Building SimCity",
            about: "Chaim Gingold's book on how it was made"
          },
          {
            href: "/pages/reverse-diagrams",
            label: "Reverse diagrams",
            about: "The simulation drawn out, loop by loop"
          },
          {
            href: "/manual/inside.html",
            label: "Inside the simulator",
            about: "What the city computes, and when"
          },
          {
            href: "/manual/history.html",
            label: "Cities and city planning",
            about: "A history, from the manual"
          },
          {
            href: "/manual/bibliography.html",
            label: "Bibliography",
            about: "Books on cities and planning, to read further"
          }
        ]
      },
      {
        title: "The code",
        for: "If you want to read it, change it, or build on it",
        links: [
          {
            href: t,
            label: "MicropolisCore",
            about: "All the source: the engine, this interface, the site"
          },
          {
            href: "/doc/",
            label: "The engine, documented",
            about: "The C++ simulator's classes and functions"
          },
          {
            href: "/license.html",
            label: "Licenses",
            about: "The simulator is GPL; everything else is MIT"
          },
          {
            href: "/pages/micropolis-license",
            label: "The name, and EA\u2019s terms",
            about: "The GPL notice and the Micropolis Public Name License"
          }
        ]
      },
      {
        title: "More places to play with it",
        for: "If you want Micropolis beside other old machines",
        links: [
          {
            href: "https://hyperties.org/machine/applications/micropolis/",
            label: "Micropolis in the Machine Room",
            about: "This game on a shelf beside old computers, with snapshots"
          },
          {
            href: "/pages/about/hosted-content",
            label: "Hosted content",
            about: "From The Sims\u2019 dialog cards to cities others can publish"
          },
          {
            href: "/pages/about",
            label: "About Micropolis",
            about: "The longer story, from PostScript to WebAssembly"
          }
        ]
      }
    ];
    lc();
    var s = y2(), o = x(T(s), 2), l = x(T(o), 10);
    un(), _(o);
    var u = x(o, 2);
    tt(u, 1, () => r, (d) => d.title, (d, f) => {
      var v = g2(), g = T(v), y = T(g, true);
      _(g);
      var k = x(g, 2), M = T(k, true);
      _(k);
      var m = x(k, 2);
      tt(m, 5, () => i(f).links, (A) => A.href, (A, L) => {
        var S = v2(), C = T(S), E = T(C, true);
        _(C);
        var R = x(C, 2), F = T(R, true);
        _(R), _(S), fe(($) => {
          ce(C, "href", $), ee(E, i(L).label), ee(F, i(L).about);
        }, [
          () => i(L).href.startsWith("/") ? Xn(i(L).href) : i(L).href
        ]), j(A, S);
      }), _(m), _(v), fe(() => {
        ee(y, i(f).title), ee(M, i(f).for);
      }), j(d, v);
    }), un(2), _(s), fe((d) => ce(l, "href", d), [
      () => Xn("/manual/credits.html")
    ]), j(n, s), Pt();
  }
  var w2 = te('<label class="svelte-176qx86"><input type="radio" name="zap-edges"/> <span> <small class="svelte-176qx86"> </small></span></label>'), _2 = te('<div class="controls svelte-176qx86"><label class="slider svelte-176qx86"><span class="name">Flow: added at every tile, every step</span> <output class="svelte-176qx86"> </output> <button type="button" class="dice svelte-176qx86" aria-label="A random flow">\u{1F3B2}</button> <input type="range" step="1" class="svelte-176qx86"/> <span class="ends svelte-176qx86" aria-hidden="true"><span> </span><button type="button" class="svelte-176qx86">0</button><span> </span></span></label> <label class="slider svelte-176qx86"><span class="name">Tile map offset: shifts every tile number</span> <output class="svelte-176qx86"> </output> <button type="button" class="dice svelte-176qx86" aria-label="A random offset">\u{1F3B2}</button> <input type="range" min="0" step="1" class="svelte-176qx86"/></label> <label class="slider svelte-176qx86"><span class="name">Speed: steps each tick</span> <output class="svelte-176qx86"> </output> <span></span> <input type="range" min="1" step="1" class="svelte-176qx86"/></label> <fieldset class="edges svelte-176qx86"><legend>Edges</legend> <!></fieldset></div>'), k2 = te('<div><div class="head svelte-176qx86"><button type="button"> </button> <span class="about svelte-176qx86"> </span></div> <!></div>'), S2 = te('<button type="button" class="svelte-176qx86"> </button>'), x2 = te('<p class="said svelte-176qx86" role="status"> </p>'), T2 = te(`<div data-panel-body="egg"><p class="warn svelte-176qx86">Most of these change the city for good. Save it first in the City panel if you want it back.</p> <section class="group"><h3 class="group-title">Zap</h3> <!></section> <section class="group"><h3 class="group-title">Money</h3> <div class="row svelte-176qx86"><button type="button" class="fund svelte-176qx86">FUND</button> <span class="about svelte-176qx86">SimCity's own cheat, typed on its map: $10,000, and one time in four an earthquake to pay for it</span></div> <div class="gifts svelte-176qx86"></div></section> <section class="group"><h3 class="group-title">Mayhem</h3> <div class="row svelte-176qx86"><button type="button" class="svelte-176qx86">All Disasters</button> <span class="about svelte-176qx86">The monster, fire, flood, meltdown, tornado and earthquake, at once</span></div> <div class="row svelte-176qx86"><button type="button">Mega Earthquake</button> <span class="about svelte-176qx86">Rises, pounds and falls, scattering fires as it shakes; at full energy nothing solid is left. Press it again to stop it at once</span></div> <div class="quake svelte-176qx86"><label class="slider svelte-176qx86"><span class="name">Energy: how hard it shakes, and how much falls</span> <output class="svelte-176qx86"> </output> <span></span> <input type="range" min="1" max="10" step="1" class="svelte-176qx86"/></label> <label class="slider svelte-176qx86"><span class="name">Duration</span> <output class="svelte-176qx86"> </output> <span></span> <input type="range" min="3" max="30" step="1" class="svelte-176qx86"/></label></div></section> <!></div>`);
  function E2(n, e) {
    Mt(e, true);
    const t = (Y) => {
      var pe = _2(), Se = T(pe), Ce = x(T(Se), 2), _e3 = T(Ce);
      _(Ce);
      var q = x(Ce, 2);
      Gn(q, (We, ze) => nr == null ? void 0 : nr(We, ze), () => "A random flow");
      var he = x(q, 2);
      Lt(he);
      var xe = x(he, 2), Me = T(xe), de = T(Me);
      _(Me);
      var Ue = x(Me), Ye = x(Ue), qe = T(Ye);
      _(Ye), _(xe), _(Se);
      var ie = x(Se, 2), U = x(T(ie), 2), ae = T(U, true);
      _(U);
      var G = x(U, 2);
      Gn(G, (We, ze) => nr == null ? void 0 : nr(We, ze), () => "A random offset");
      var De = x(G, 2);
      Lt(De), _(ie);
      var Be = x(ie, 2), dt = x(T(Be), 2), se = T(dt, true);
      _(dt);
      var we = x(dt, 4);
      Lt(we), _(Be);
      var J = x(Be, 2), Ge = x(T(J), 2);
      tt(Ge, 17, () => Li, (We) => We.id, (We, ze) => {
        var at = w2(), lt = T(at);
        Lt(lt);
        var ne = x(lt, 2), Pe = T(ne, true), Ve = x(Pe), Ke = T(Ve, true);
        _(Ve), _(ne), _(at), fe(() => {
          On(lt, i(r).edges === i(ze).id), ee(Pe, i(ze).label), ee(Ke, i(ze).about);
        }), oe("change", lt, () => l("egg.edges", {
          edges: i(ze).id
        })), j(We, at);
      }), _(J), _(pe), fe(() => {
        ee(_e3, `${i(r).flow > 0 ? "+" : ""}${i(r).flow ?? ""}`), ce(he, "min", -As), ce(he, "max", As), In(he, i(r).flow), ee(de, `\u2212${As}`), ee(qe, `+${As}`), ee(ae, i(r).offset), ce(De, "max", mi - 1), In(De, i(r).offset), ee(se, i(r).steps), ce(we, "max", wh), In(we, i(r).steps);
      }), oe("click", q, d), oe("input", he, (We) => l("egg.flow", {
        flow: Number(We.currentTarget.value)
      })), oe("click", Ue, () => l("egg.flow", {
        flow: 0
      })), oe("click", G, f), oe("input", De, (We) => l("egg.offset", {
        offset: Number(We.currentTarget.value)
      })), oe("input", we, (We) => l("egg.steps", {
        steps: Number(We.currentTarget.value)
      })), j(Y, pe);
    };
    let r = Z(Ht({
      ...St
    }));
    yt(() => Ib((Y) => I(r, Y, true))), yt(() => Ob(le.simulator));
    let s = Z("");
    const o = [
      "An apology.",
      "Nothing in physics can stop an earthquake halfway, and we regret any impression to the contrary. Press this button again while it shakes and the earthquake stops at once, as if nothing had happened, except for everything it broke and set on fire.",
      'We make this concession to reality for the sake of usability and accessibility. As Will Wright said of SimCity, "I just kind of optimized for game play."',
      "Any suggestion that a ruler who promises total annihilation, starts it, calls it off halfway and declares a great victory has anything to do with President Trump's war in Iran is fake news. Totally false. Very unfair. Many people are saying so. Nobody has ever stopped an earthquake better."
    ].join(`

`), l = async (Y, pe = {}) => {
      const Se = await Zt.dispatch(Y, {
        source: "panel",
        args: pe
      });
      I(s, Se.message ?? "", true);
    }, u = (Y) => l("egg.zap", {
      rule: Y
    }), d = () => l("egg.flow", {
      flow: Math.round((Math.random() * 2 - 1) * (Math.random() < 0.75 ? 4 : 100))
    }), f = () => l("egg.offset", {
      offset: Math.floor(Math.random() * mi)
    });
    var v = T2(), g = x(T(v), 2), y = x(T(g), 2);
    tt(y, 17, () => bh, (Y) => Y.id, (Y, pe) => {
      const Se = ye(() => i(r).melting && i(r).rule === i(pe).id);
      var Ce = k2(), _e3 = T(Ce), q = T(_e3), he = T(q, true);
      _(q);
      var xe = x(q, 2), Me = T(xe, true);
      _(xe), _(_e3);
      var de = x(_e3, 2);
      {
        var Ue = (Ye) => {
          t(Ye);
        };
        Ie(de, (Ye) => {
          i(Se) && Ye(Ue);
        });
      }
      _(Ce), fe(() => {
        et(Ce, 1, br([
          "rule",
          {
            on: i(Se)
          }
        ]), "svelte-176qx86"), et(q, 1, br([
          "go",
          {
            stop: i(Se)
          }
        ]), "svelte-176qx86"), ce(q, "aria-label", i(Se) ? "Stop the zap and go back to simulating the city" : i(pe).label), ee(he, i(Se) ? "Stop" : i(pe).label), ee(Me, i(pe).about);
      }), oe("click", q, () => i(Se) ? l("egg.stop") : u(i(pe).id)), j(Y, Ce);
    }), _(g);
    var k = x(g, 2), M = x(T(k), 2), m = T(M);
    un(2), _(M);
    var A = x(M, 2);
    tt(A, 20, () => zb, (Y) => Y, (Y, pe) => {
      var Se = S2(), Ce = T(Se);
      _(Se), Gn(Se, (_e3, q) => nr == null ? void 0 : nr(_e3, q), () => "No strings attached"), fe((_e3) => ee(Ce, `+$${_e3 ?? ""}`), [
        () => pe.toLocaleString()
      ]), oe("click", Se, () => l("egg.money", {
        amount: pe
      })), j(Y, Se);
    }), _(A), _(k);
    var L = x(k, 2), S = x(T(L), 2), C = T(S);
    un(2), _(S);
    var E = x(S, 2), R = T(E);
    un(2), _(E);
    var F = x(E, 2), $ = T(F), D = x(T($), 2), W = T(D, true);
    _(D);
    var me = x(D, 4);
    Lt(me), _($);
    var be = x($, 2), K = x(T(be), 2), re = T(K);
    _(K);
    var X = x(K, 4);
    Lt(X), _(be), _(F), _(L);
    var Q = x(L, 2);
    {
      var ue = (Y) => {
        var pe = x2(), Se = T(pe, true);
        _(pe), fe(() => ee(Se, i(s))), j(Y, pe);
      };
      Ie(Q, (Y) => {
        i(s) && Y(ue);
      });
    }
    _(v), fe(() => {
      et(R, 1, br([
        "mega",
        {
          quaking: i(r).quaking
        }
      ]), "svelte-176qx86"), ce(R, "title", o), ee(W, i(r).quakeEnergy), In(me, i(r).quakeEnergy), ee(re, `${i(r).quakeSeconds ?? ""} s`), In(X, i(r).quakeSeconds);
    }), oe("click", m, () => l("egg.fund")), oe("click", C, () => l("egg.all-disasters")), oe("click", R, () => l(i(r).quaking ? "egg.stop-quake" : "egg.mega-quake")), oe("input", me, (Y) => l("egg.quake-energy", {
      energy: Number(Y.currentTarget.value)
    })), oe("input", X, (Y) => l("egg.quake-duration", {
      seconds: Number(Y.currentTarget.value)
    })), j(n, v), Pt();
  }
  dn([
    "click",
    "input",
    "change"
  ]);
  const Qr = {
    map: {
      id: "map",
      title: "Map",
      about: "The whole city small, with overlays",
      body: fk
    },
    city: {
      id: "city",
      title: "City",
      about: "Save, load, download and start cities",
      body: v_
    },
    speed: {
      id: "speed",
      title: "Speed",
      about: "How fast time goes, and pause",
      body: O_
    },
    demand: {
      id: "demand",
      title: "Demand",
      about: "What the city wants built next",
      body: Eh
    },
    budget: {
      id: "budget",
      title: "Budget",
      about: "Taxes and what the city spends",
      body: T0
    },
    evaluation: {
      id: "evaluation",
      title: "Evaluation",
      about: `How the city is doing,
and what people think`,
      body: H_
    },
    graph: {
      id: "graph",
      title: "Graphs",
      about: "The city over ten or 120 years",
      body: ek
    },
    notice: {
      id: "notice",
      title: "Notice",
      about: "The latest news, with a live view of it",
      body: _k
    },
    messages: {
      id: "messages",
      title: "Messages",
      about: "Everything the city has said",
      body: ak
    },
    options: {
      id: "options",
      title: "Options",
      about: "The city options, tile set and level",
      body: R_
    },
    disasters: {
      id: "disasters",
      title: "Disasters",
      about: "Make one happen, if you dare",
      body: k_
    },
    sound: {
      id: "sound",
      title: "Sound",
      about: "Sounds, speech and the voice",
      body: Ck
    },
    jukebox: {
      id: "jukebox",
      title: "Infinite Jukebox",
      about: "Recorded music: Jerry Martin's Be Tonal, and any YouTube or Bandcamp link",
      body: m2
    },
    egg: {
      id: "egg",
      title: "Eggs",
      about: "Hidden things: zaps, money cheats, mayhem",
      body: E2
    },
    about: {
      id: "about",
      title: "About",
      about: "Who made Micropolis, and where to read more",
      body: b2
    }
  };
  var A2 = te('<div class="release svelte-f6d2vr" role="status">Release<br/>to<br/> </div>'), M2 = te('<button type="button" class="chip svelte-f6d2vr"> </button>'), P2 = te('<div role="status"> </div>'), C2 = te(`<section><header role="button" tabindex="0" aria-haspopup="menu" title="Press for the panel's pie: up, down, top, bottom, fit, close" class="svelte-f6d2vr"><h2 class="svelte-f6d2vr"> </h2> <button type="button" class="close svelte-f6d2vr" title="Close">\xD7</button></header> <div><!></div> <div class="edge svelte-f6d2vr" role="separator" aria-orientation="horizontal" title="Drag to resize; double-click for its own height"></div></section>`), R2 = te('<aside><!> <div role="separator" aria-orientation="vertical" aria-label="Resize panels"></div> <nav aria-label="Panels" data-shake=""><span class="corner svelte-f6d2vr" aria-hidden="true"></span> <button type="button" class="pie-button svelte-f6d2vr" aria-label="Open the panel pie">\u{1F967}</button> <!></nav> <!> <div role="separator" aria-orientation="horizontal" aria-label="Make the panel buttons shorter or taller" title="Click to hide the panel buttons or bring them back; drag to make them shorter or taller"></div> <div><!> <div class="panels-space svelte-f6d2vr" aria-hidden="true">Click here for the menu of panels</div></div></aside>'), L2 = te('<div role="separator" aria-orientation="vertical" aria-label="Pull out the panels" title="Pull out the panels"></div> <!> <button type="button" class="toggle svelte-f6d2vr" data-shake=""> </button> <!> <!>', 1);
  function I2(n, e) {
    Mt(e, true);
    let t = Z(null);
    yt(() => {
      Lw() && pr(() => $s("budget"));
    });
    let r = Z(null);
    yt(() => {
      const U = Uo.panel;
      Uo.at, U && Si().then(() => {
        var _a2;
        const ae = (_a2 = i(t)) == null ? void 0 : _a2.querySelector(`[data-stack-panel="${U}"]`);
        ae == null ? void 0 : ae.scrollIntoView({
          block: "nearest",
          behavior: "smooth"
        }), ae == null ? void 0 : ae.animate([
          {
            scale: "1"
          },
          {
            scale: "1.035",
            offset: 0.4
          },
          {
            scale: "1"
          }
        ], {
          duration: 650,
          easing: "ease-in-out"
        }), I(r, U, true), setTimeout(() => I(r, null), 1200);
      });
    });
    const s = "micropolis-strip-height";
    function o() {
      try {
        const U = Number(localStorage.getItem(s));
        return localStorage.getItem(s) !== null && Number.isFinite(U) && U >= 0 ? U : null;
      } catch {
        return null;
      }
    }
    let l = Z(Ht(o())), u = Z(null), d = Z(false);
    function f(U) {
      I(l, U === null ? null : Math.max(0, Math.round(U)), true);
      try {
        i(l) === null ? localStorage.removeItem(s) : localStorage.setItem(s, String(i(l)));
      } catch {
      }
    }
    let v = Z(null);
    function g(U) {
      if (U.button !== 0 || !i(u)) return;
      U.preventDefault();
      const ae = U.currentTarget;
      ae.setPointerCapture(U.pointerId), I(d, true);
      const G = U.clientY, De = i(u).getBoundingClientRect().height, Be = i(u).scrollHeight;
      I(v, i(l) === 0 ? "open" : "close", true);
      let dt = false;
      const se = (J) => {
        if (!dt && Math.abs(J.clientY - G) < 4) return;
        dt = true, I(v, null);
        const Ge = De + (J.clientY - G);
        f(Ge >= Be ? null : Ge);
      }, we = () => {
        i(v) === "close" ? f(0) : i(v) === "open" && f(null), I(v, null), I(d, false), ae.removeEventListener("pointermove", se), ae.removeEventListener("pointerup", we), ae.removeEventListener("pointercancel", we);
      };
      ae.addEventListener("pointermove", se), ae.addEventListener("pointerup", we), ae.addEventListener("pointercancel", we);
    }
    const y = ye(() => i(l) !== null && i(l) < 30);
    let k = Z(null);
    yt(() => (td({
      get: () => {
        var _a2;
        return ((_a2 = i(k)) == null ? void 0 : _a2.scrollTop) ?? 0;
      },
      set: (U) => {
        var _a2;
        return (_a2 = i(k)) == null ? void 0 : _a2.scrollTo({
          top: U,
          behavior: "smooth"
        });
      }
    }), () => td(null)));
    let M = Z(null);
    function m(U) {
      var _a2;
      const ae = jl(U, -1) < 0, G = jl(U, 1) < 0, De = bt.entries.findIndex((ze) => ze.panel === U), Be = (ze, at, lt, ne) => ({
        label: ze,
        action: at,
        about: lt ? `${ne}
${lt}` : ne,
        ...lt ? {
          disabled: true
        } : {}
      }), dt = ae && `Already at the top;
move a panel above it first`, se = G && `Already at the bottom;
move a panel below it first`, we = S(U), J = (_a2 = bt.entries[De]) == null ? void 0 : _a2.height, Ge = (ze) => J !== void 0 && Math.abs(J - ze) <= 2, We = hs({
        count: 4,
        first: 0,
        clockwise: true,
        label: "Size",
        note: "Make this panel bigger or smaller"
      }, [
        Be("Big", "big", Ge(we.big) && `Already big;
Small or Own size makes it shorter`, "Taller, to see more of it"),
        Be("Own size", "fit", J === void 0 && `Already its own height;
Big or Small changes it`, "Back to its own height"),
        Be("Small", "small", Ge(we.small) && `Already small;
Big or Own size makes it taller`, "Shorter, to make room for others"),
        void 0
      ]);
      return hs({
        count: 8,
        first: 0,
        clockwise: true,
        label: Qr[U].title,
        note: `${Qr[U].about}
Move it, size it, or close it`
      }, [
        Be("Up", "up", dt, "Up past the panel above"),
        Be("Close", "close", false, "Close this panel"),
        {
          label: "Size",
          about: "Big, small, or its own size",
          submenu: We
        },
        void 0,
        Be("Down", "down", se, "Down past the panel below"),
        Be("Bottom", "bottom", se, "To the bottom of the stack"),
        {
          label: "Panels",
          about: "Open or close any panel",
          submenu: i(ue)
        },
        Be("Top", "top", dt, "To the top of the stack")
      ]);
    }
    const A = {};
    function L(U) {
      var _a2;
      return ((_a2 = i(t)) == null ? void 0 : _a2.querySelector(`[data-stack-panel="${U}"] .body`)) ?? null;
    }
    function S(U) {
      const ae = L(U), G = bt.entries.find((Be) => Be.panel === U);
      ae && (G == null ? void 0 : G.height) === void 0 && (A[U] = ae.getBoundingClientRect().height);
      const De = A[U] ?? (G == null ? void 0 : G.height) ?? 200;
      return {
        own: De,
        big: Math.round(Math.min(Lh, De * 1.75)),
        small: Math.round(Math.max(Rh + 20, De * 0.5))
      };
    }
    function C(U) {
      Si().then(() => {
        var _a2, _b2;
        return (_b2 = (_a2 = i(t)) == null ? void 0 : _a2.querySelector(`[data-stack-panel="${U}"]`)) == null ? void 0 : _b2.scrollIntoView({
          block: "nearest",
          behavior: "smooth"
        });
      });
    }
    yt(() => {
      if (i(M)) return zo();
    });
    function E(U, ae) {
      U.button !== 0 && U.button !== 2 || U.target.closest("button") || (U.preventDefault(), U.currentTarget.setPointerCapture(U.pointerId), I(M, {
        id: ae,
        pie: m(ae),
        at: {
          x: U.clientX,
          y: U.clientY
        },
        pressed: true
      }, true));
    }
    function R(U, ae) {
      if (U.key !== "Enter" && U.key !== " " || U.target !== U.currentTarget) return;
      U.preventDefault();
      const G = U.currentTarget.getBoundingClientRect();
      I(M, {
        id: ae,
        pie: m(ae),
        at: {
          x: G.left + G.width / 2,
          y: G.top + G.height / 2
        },
        pressed: false
      }, true);
    }
    function F(U, ae) {
      var _a2;
      const G = (_a2 = i(M)) == null ? void 0 : _a2.id;
      if (I(M, null), !(!G || typeof (ae == null ? void 0 : ae.action) != "string")) switch (Fo(), ae.action) {
        case "up":
          Zu(G, -1);
          break;
        case "down":
          Zu(G, 1);
          break;
        case "top":
          ed(G, "top");
          break;
        case "bottom":
          ed(G, "bottom");
          break;
        case "fit":
          rs(G, null), C(G);
          break;
        case "big":
          rs(G, S(G).big), C(G);
          break;
        case "small":
          rs(G, S(G).small), C(G);
          break;
        default:
          ae.action.startsWith("toggle:") && Va(ae.action.slice(7));
        case "close":
          Mi(G, false);
          break;
      }
    }
    function $() {
      I(M, null), No();
    }
    function D(U, ae) {
      var _a2;
      const G = U.currentTarget, De = (_a2 = G.parentElement) == null ? void 0 : _a2.querySelector(".body");
      if (!De) return;
      U.preventDefault(), G.setPointerCapture(U.pointerId);
      const Be = U.clientY, dt = De.getBoundingClientRect().height, se = (J) => rs(ae, dt + (J.clientY - Be)), we = () => {
        G.removeEventListener("pointermove", se), G.removeEventListener("pointerup", we);
      };
      G.addEventListener("pointermove", se), G.addEventListener("pointerup", we);
    }
    const W = 60, me = 6;
    let be = Z(null), K = Z(false);
    function re(U, ae = false) {
      I(K, true);
      const G = U.currentTarget;
      G.setPointerCapture(U.pointerId);
      const De = U.clientX, Be = U.clientY, dt = bt.width, se = dt <= Es && !ae;
      I(be, se ? "close" : null, true);
      let we = false;
      const J = (We) => {
        if (!we && Math.abs(We.clientX - De) < 4) return;
        we = true;
        const ze = dt + (De - We.clientX);
        I(be, se ? ze > Es + me ? null : "close" : ze < Es - W ? "close" : null, true), no(ze);
      }, Ge = () => {
        G.removeEventListener("pointermove", J), G.removeEventListener("pointerup", Ge), G.removeEventListener("pointercancel", Ge), i(be) === "close" && (no(dt), yo(false)), I(be, null), I(K, false), ae && !we && I(Q, {
          at: {
            x: De,
            y: Be
          },
          pressed: false
        }, true);
      };
      G.addEventListener("pointermove", J), G.addEventListener("pointerup", Ge), G.addEventListener("pointercancel", Ge);
    }
    function X(U) {
      const ae = U.target;
      if (!(ae !== U.currentTarget && !ae.classList.contains("panels") && !ae.closest(".panels-space"))) {
        if (U.preventDefault(), U.button === 2) {
          U.currentTarget.setPointerCapture(U.pointerId), I(Q, {
            at: {
              x: U.clientX,
              y: U.clientY
            },
            pressed: true
          }, true);
          return;
        }
        U.button === 0 && re(U, true);
      }
    }
    let Q = Z(null);
    const ue = ye(() => hs({
      count: bt.entries.length,
      first: 0,
      clockwise: true,
      label: "Panels",
      note: `Check a panel to open it,
uncheck to close it`,
      evenify: "always",
      labels: {
        radius: 60,
        fit: true
      }
    }, bt.entries.map((U) => ({
      label: Qr[U.panel].title,
      action: `toggle:${U.panel}`,
      checked: U.open,
      about: `${U.open ? "Close" : "Open"} ${Qr[U.panel].title}
${Qr[U.panel].about}`
    }))));
    function Y(U, ae) {
      I(Q, null), Fo();
      const G = typeof (ae == null ? void 0 : ae.action) == "string" ? ae.action.replace(/^toggle:/, "") : "";
      G && Va(G);
    }
    function pe() {
      I(Q, null), No();
    }
    yt(() => {
      if (i(Q)) return zo();
    });
    function Se(U) {
      if (bt.shown) return;
      I(K, true);
      const ae = U.currentTarget;
      ae.setPointerCapture(U.pointerId);
      const G = U.clientX;
      no(Es), yo(true), I(be, "open");
      const De = (dt) => {
        no(Math.max(Es, G - dt.clientX));
      }, Be = () => {
        ae.removeEventListener("pointermove", De), ae.removeEventListener("pointerup", Be), ae.removeEventListener("pointercancel", Be), I(be, null), I(K, false);
      };
      ae.addEventListener("pointermove", De), ae.addEventListener("pointerup", Be), ae.addEventListener("pointercancel", Be);
    }
    var Ce = L2(), _e3 = kt(Ce);
    let q;
    var he = x(_e3, 2);
    {
      var xe = (U) => {
        var ae = R2();
        let G, De;
        var Be = T(ae);
        {
          var dt = (Te) => {
            var Re = A2(), Qe = x(T(Re), 4, true);
            _(Re), fe(() => ee(Qe, i(be) === "open" ? "Open" : "Close")), j(Te, Re);
          };
          Ie(Be, (Te) => {
            i(be) && Te(dt);
          });
        }
        var se = x(Be, 2);
        let we;
        var J = x(se, 2);
        let Ge, We;
        var ze = x(T(J), 2);
        Gn(ze, (Te, Re) => nr == null ? void 0 : nr(Te, Re), () => `The panel pie: every panel around the pointer, checked when open. Flick toward one to open or close it.
\u2022 Click a panel's name here to open or close it.
\u2022 Press a panel's title bar for its own pie: move it, size it, close it.
\u2022 Drag this column's edge or empty background to make it wider; drag or click it closed for more map.
\u2022 Click the city's name, money, date or bars at the top to peek at a panel; click again to put it away.
\u2022 Right-click empty space here for this pie anywhere.`);
        var at = x(ze, 2);
        tt(at, 17, () => bt.entries, (Te) => Te.panel, (Te, Re) => {
          var Qe = M2(), wt = T(Qe, true);
          _(Qe), fe(() => {
            ce(Qe, "aria-pressed", i(Re).open), ee(wt, Qr[i(Re).panel].title);
          }), oe("click", Qe, () => Va(i(Re).panel)), j(Te, Qe);
        }), _(J), hn(J, (Te) => I(u, Te), () => i(u));
        var lt = x(J, 2);
        {
          var ne = (Te) => {
            var Re = P2();
            let Qe;
            var wt = T(Re);
            _(Re), fe(() => {
              Qe = et(Re, 1, "strip-release svelte-f6d2vr", null, Qe, {
                opening: i(v) === "open"
              }), ee(wt, `Release to ${i(v) === "open" ? "Open" : "Close"}`);
            }), j(Te, Re);
          };
          Ie(lt, (Te) => {
            i(v) && Te(ne);
          });
        }
        var Pe = x(lt, 2);
        let Ve;
        var Ke = x(Pe, 2);
        let Fe;
        var Ne = T(Ke);
        tt(Ne, 19, () => bt.entries, (Te) => Te.panel, (Te, Re) => {
          var Qe = Vn(), wt = kt(Qe);
          {
            var Ze = (It) => {
              const xt = ye(() => Qr[i(Re).panel]);
              var Tt = C2();
              let Xe;
              var jt = T(Tt), sn = T(jt), mt = T(sn, true);
              _(sn);
              var Je = x(sn, 2);
              _(jt);
              var vt = x(jt, 2);
              let Ot, en;
              var Sn = T(vt);
              Mm(Sn, () => i(xt).body, (ct, Ee) => {
                Ee(ct, {});
              }), _(vt);
              var fn = x(vt, 2);
              _(Tt), fe(() => {
                Xe = et(Tt, 1, "panel svelte-f6d2vr", null, Xe, {
                  flash: i(r) === i(Re).panel
                }), ce(Tt, "data-shake", i(Re).panel !== "egg" || void 0), ce(Tt, "data-stack-panel", i(Re).panel), ce(Tt, "aria-label", i(xt).title), ce(jt, "aria-label", `${i(xt).title ?? ""}: panel menu`), ee(mt, i(xt).title), ce(Je, "aria-label", `Close ${i(xt).title ?? ""}`), Ot = et(vt, 1, "body svelte-f6d2vr", null, Ot, {
                  sized: i(Re).height !== void 0
                }), en = $t(vt, "", en, {
                  height: i(Re).height !== void 0 ? `${i(Re).height}px` : null
                }), ce(fn, "aria-label", `Resize ${i(xt).title ?? ""}`);
              }), oe("pointerdown", jt, (ct) => E(ct, i(Re).panel)), oe("keydown", jt, (ct) => R(ct, i(Re).panel)), oe("contextmenu", jt, (ct) => ct.preventDefault()), oe("click", Je, () => Mi(i(Re).panel, false)), oe("pointerdown", fn, (ct) => D(ct, i(Re).panel)), oe("dblclick", fn, () => rs(i(Re).panel, null)), j(It, Tt);
            };
            Ie(wt, (It) => {
              i(Re).open && It(Ze);
            });
          }
          j(Te, Qe);
        }), un(2), _(Ke), hn(Ke, (Te) => I(k, Te), () => i(k)), _(ae), hn(ae, (Te) => I(t, Te), () => i(t)), fe(() => {
          G = et(ae, 1, "stack svelte-f6d2vr", null, G, {
            closing: i(be) === "close",
            opening: i(be) === "open"
          }), ce(ae, "aria-label", `${bt.name ?? ""} panels`), De = $t(ae, "", De, {
            width: `${bt.width ?? ""}px`
          }), we = et(se, 1, "resize svelte-f6d2vr", null, we, {
            active: i(K)
          }), Ge = et(J, 1, "strip svelte-f6d2vr", null, Ge, {
            hidden: i(l) === 0,
            releasing: i(v) === "close"
          }), We = $t(J, "", We, {
            height: i(l) !== null ? `${i(l)}px` : null
          }), Ve = et(Pe, 1, "strip-edge svelte-f6d2vr", null, Ve, {
            active: i(d)
          }), Fe = et(Ke, 1, "panels svelte-f6d2vr", null, Fe, {
            "strip-low": i(y)
          });
        }), oe("pointerdown", ae, X), oe("pointerdown", se, re), oe("pointerdown", ze, (Te) => {
          Te.preventDefault(), Te.currentTarget.setPointerCapture(Te.pointerId), I(Q, {
            at: {
              x: Te.clientX,
              y: Te.clientY
            },
            pressed: true
          }, true);
        }), oe("contextmenu", ze, (Te) => Te.preventDefault()), oe("keydown", ze, (Te) => {
          if (Te.key !== "Enter" && Te.key !== " ") return;
          Te.preventDefault();
          const Re = Te.currentTarget.getBoundingClientRect();
          I(Q, {
            at: {
              x: Re.left + Re.width / 2,
              y: Re.top + Re.height / 2
            },
            pressed: false
          }, true);
        }), oe("pointerdown", Pe, g), Mn("wheel", Ke, function(...Te) {
          _w == null ? void 0 : _w.apply(this, Te);
        }), j(U, ae);
      };
      Ie(he, (U) => {
        bt.shown && U(xe);
      });
    }
    var Me = x(he, 2), de = T(Me, true);
    _(Me);
    var Ue = x(Me, 2);
    {
      var Ye = (U) => {
        {
          let ae = ye(() => Ho && i(Q).pressed);
          Wo(U, {
            get pie() {
              return i(ue);
            },
            get at() {
              return i(Q).at;
            },
            get pressed() {
              return i(Q).pressed;
            },
            get lock() {
              return i(ae);
            },
            onchoose: Y,
            oncancel: pe,
            onhighlight: (G, De) => Oo(De)
          });
        }
      };
      Ie(Ue, (U) => {
        i(Q) && U(Ye);
      });
    }
    var qe = x(Ue, 2);
    {
      var ie = (U) => {
        {
          let ae = ye(() => Ho && i(M).pressed);
          Wo(U, {
            get pie() {
              return i(M).pie;
            },
            get at() {
              return i(M).at;
            },
            get pressed() {
              return i(M).pressed;
            },
            get lock() {
              return i(ae);
            },
            onchoose: F,
            oncancel: $,
            onhighlight: (G, De) => Oo(De)
          });
        }
      };
      Ie(qe, (U) => {
        i(M) && U(ie);
      });
    }
    fe(() => {
      q = et(_e3, 1, "grip svelte-f6d2vr", null, q, {
        active: i(K),
        open: bt.shown
      }), ce(Me, "aria-expanded", bt.shown), ce(Me, "title", bt.shown ? "Hide the panels" : "Show the panels"), ce(Me, "aria-label", bt.shown ? "Hide the panels" : "Show the panels"), ee(de, bt.shown ? "\xBB" : "\xAB");
    }), oe("pointerdown", _e3, Se), oe("click", Me, () => yo(!bt.shown)), j(n, Ce), Pt();
  }
  dn([
    "pointerdown",
    "contextmenu",
    "keydown",
    "click",
    "dblclick"
  ]);
  var O2 = te('<div class="release svelte-1dqac8y" role="status">Release<br/>to<br/> </div>'), F2 = te('<div class="tool-group-label svelte-1dqac8y"> </div>'), N2 = te('<button type="button"><span class="tool-key svelte-1dqac8y"> </span> <span class="tool-name svelte-1dqac8y"> </span> <span class="tool-price svelte-1dqac8y"> </span></button>'), D2 = te("<!> <!>", 1), B2 = te('<nav aria-label="City tools" data-shake=""><!> <div role="separator" aria-orientation="vertical" aria-label="Resize the tools" title="Drag to resize; double-click for its own width"></div> <h2><button type="button" class="pie-button svelte-1dqac8y" aria-label="Open the tool pie">\u{1F967}</button> Tools</h2> <div></div> <a class="support svelte-1dqac8y" href="https://www.patreon.com/DonHopkins" target="_blank" rel="noopener noreferrer" title="Don Hopkins on Patreon: Micropolis is free software"><span aria-hidden="true">\u{1F64F}</span> Please Support<br/>Free Software <span class="heart svelte-1dqac8y" aria-hidden="true">\u2665</span></a> <div class="info svelte-1dqac8y"><a target="_blank" rel="noopener" class="svelte-1dqac8y">About</a> <a target="_blank" rel="noopener" class="svelte-1dqac8y">License</a></div></nav>'), $2 = te('<div role="separator" aria-orientation="vertical" aria-label="Pull out the tools" title="Pull out the tools"></div> <button type="button" class="toggle svelte-1dqac8y" data-shake=""> </button> <!>', 1);
  function U2(n, e) {
    Mt(e, true);
    function t(F) {
      zt.setActiveTool(F);
    }
    const r = 4, s = 6;
    let o = Z(null), l = Z(false), u = Z(null), d = Z(null), f = Z(null), v = Z(false), g = Z(false);
    yt(() => {
      const F = i(d);
      if (!F) return;
      const $ = () => {
        const W = F.offsetWidth - F.clientWidth;
        if (I(v, W <= 0 && F.scrollHeight > F.clientHeight, true), W <= 0) {
          I(f, null);
          return;
        }
        const me = F.style.width;
        F.style.width = "max-content";
        const be = F.getBoundingClientRect().width;
        F.style.width = me, I(f, Math.ceil(be + W), true);
      }, D = new ResizeObserver($);
      return D.observe(F), $(), () => D.disconnect();
    });
    function y(F) {
      var _a2;
      I(l, true);
      const $ = F.currentTarget;
      $.setPointerCapture(F.pointerId);
      const D = F.clientX, W = pn.width, me = ((_a2 = i(u)) == null ? void 0 : _a2.getBoundingClientRect().width) ?? $r, be = me <= $r + 1;
      I(o, be ? "close" : null, true);
      const K = (X) => {
        const Q = me + (X.clientX - D);
        I(o, be ? Q > $r + s ? null : "close" : Q < $r - r ? "close" : null, true), Ts(Q);
      }, re = () => {
        $.removeEventListener("pointermove", K), $.removeEventListener("pointerup", re), $.removeEventListener("pointercancel", re), i(o) === "close" && (Ts(W), go()), I(o, null), I(l, false);
      };
      $.addEventListener("pointermove", K), $.addEventListener("pointerup", re), $.addEventListener("pointercancel", re);
    }
    function k(F) {
      const $ = F.target;
      F.button !== 0 || $ !== F.currentTarget && !$.classList.contains("tools") || (F.preventDefault(), y(F));
    }
    function M(F) {
      if (pn.shown) return;
      I(l, true);
      const $ = F.currentTarget;
      $.setPointerCapture(F.pointerId);
      const D = F.clientX;
      Ts($r), go(), I(o, "open");
      const W = (be) => {
        Ts(Math.max($r, be.clientX - D));
      }, me = () => {
        $.removeEventListener("pointermove", W), $.removeEventListener("pointerup", me), $.removeEventListener("pointercancel", me), I(o, null), I(l, false);
      };
      $.addEventListener("pointermove", W), $.addEventListener("pointerup", me), $.addEventListener("pointercancel", me);
    }
    var m = $2(), A = kt(m);
    let L;
    var S = x(A, 2), C = T(S, true);
    _(S);
    var E = x(S, 2);
    {
      var R = (F) => {
        var $ = B2();
        let D, W;
        var me = T($);
        {
          var be = (he) => {
            var xe = O2(), Me = x(T(xe), 4, true);
            _(xe), fe(() => ee(Me, i(o) === "open" ? "Open" : "Close")), j(he, xe);
          };
          Ie(me, (he) => {
            i(o) && he(be);
          });
        }
        var K = x(me, 2);
        let re;
        var X = x(K, 2);
        let Q;
        var ue = T(X);
        Gn(ue, (he, xe) => nr == null ? void 0 : nr(he, xe), () => `The tool pie: every tool around the pointer. Press the right button anywhere on the map, flick toward a tool, let go.
\u2022 Shift-drag (or middle-drag) moves the map.
\u2022 Hold Ctrl to draw straight.
\u2022 Wheel zooms.
\u2022 Space pauses, 1 to 9 set the speed.
\u2022 Know the pie? Drag this palette's edge closed for more map. Press ? for every key.`), un(), _(X);
        var Y = x(X, 2);
        let pe;
        tt(Y, 21, () => wc, (he) => he.id, (he, xe) => {
          var Me = D2(), de = kt(Me);
          {
            var Ue = (qe) => {
              var ie = F2(), U = T(ie, true);
              _(ie), fe(() => ee(U, i(xe).label)), j(qe, ie);
            };
            Ie(de, (qe) => {
              i(xe).label && qe(Ue);
            });
          }
          var Ye = x(de, 2);
          tt(Ye, 17, () => i(xe).tools, (qe) => qe.id, (qe, ie) => {
            var U = N2();
            let ae;
            var G = T(U), De = T(G, true);
            _(G);
            var Be = x(G, 2), dt = T(Be, true);
            _(Be);
            var se = x(Be, 2), we = T(se, true);
            _(se), _(U), fe((J, Ge) => {
              ae = et(U, 1, "tool-item svelte-1dqac8y", null, ae, {
                active: zt.activeToolId === i(ie).id
              }), U.disabled = i(ie).disabled, ce(U, "title", J), ee(De, i(ie).shortcut ? `${i(ie).shortcut}:` : ""), ee(dt, i(ie).label), ee(we, Ge);
            }, [
              () => i(ie).disabled ? `${i(ie).label}: not yet` : `${i(ie).shortcut}: ${th(i(ie))}`,
              () => kc(i(ie))
            ]), oe("click", U, () => t(i(ie).id)), j(qe, U);
          }), j(he, Me);
        }), _(Y), hn(Y, (he) => I(d, he), () => i(d));
        var Se = x(Y, 2), Ce = x(Se, 2), _e3 = T(Ce), q = x(_e3, 2);
        _(Ce), _($), hn($, (he) => I(u, he), () => i(u)), fe((he, xe) => {
          D = et($, 1, "toolbar svelte-1dqac8y", null, D, {
            closing: i(o) === "close",
            opening: i(o) === "open",
            sized: pn.width !== null
          }), W = $t($, "", W, {
            width: pn.width !== null ? `${pn.width}px` : null,
            "min-width": pn.width === null && i(f) ? `${i(f)}px` : null
          }), re = et(K, 1, "resize svelte-1dqac8y", null, re, {
            active: i(l)
          }), Q = et(X, 1, "title svelte-1dqac8y", null, Q, {
            under: i(g)
          }), pe = et(Y, 1, "tools svelte-1dqac8y", null, pe, {
            "overlay-bar": i(v)
          }), ce(_e3, "href", he), ce(q, "href", xe);
        }, [
          () => Xn("/about.html"),
          () => Xn("/license.html")
        ]), oe("pointerdown", $, k), oe("pointerdown", K, y), oe("dblclick", K, () => Ts(null)), oe("pointerdown", ue, (he) => {
          he.preventDefault(), he.currentTarget.setPointerCapture(he.pointerId), Qu(he.clientX, he.clientY);
        }), oe("contextmenu", ue, (he) => he.preventDefault()), oe("keydown", ue, (he) => {
          if (he.key !== "Enter" && he.key !== " ") return;
          he.preventDefault();
          const xe = he.currentTarget.getBoundingClientRect();
          Qu(xe.left + xe.width / 2, xe.top + xe.height / 2);
        }), Mn("scroll", Y, (he) => I(g, he.currentTarget.scrollTop > 0)), oe("click", Se, function(...he) {
          Tg == null ? void 0 : Tg.apply(this, he);
        }), j(F, $);
      };
      Ie(E, (F) => {
        pn.shown && F(R);
      });
    }
    fe(() => {
      L = et(A, 1, "grip svelte-1dqac8y", null, L, {
        active: i(l),
        open: pn.shown
      }), ce(S, "aria-expanded", pn.shown), ce(S, "title", pn.shown ? "Hide the tools (the tool pie has them all)" : "Show the tools"), ce(S, "aria-label", pn.shown ? "Hide the tools" : "Show the tools"), ee(C, pn.shown ? "\xAB" : "\xBB");
    }), oe("pointerdown", A, M), oe("click", S, function(...F) {
      go == null ? void 0 : go.apply(this, F);
    }), j(n, m), Pt();
  }
  dn([
    "pointerdown",
    "click",
    "dblclick",
    "contextmenu",
    "keydown"
  ]);
  var W2 = te('<span class="coords svelte-zc36ri"> </span>'), z2 = te('<div data-shake="" aria-live="polite" role="status"><button type="button" class="open svelte-zc36ri" title="Show in the side panel"><span class="message-text svelte-zc36ri"> </span> <!></button></div>');
  function H2(n, e) {
    Mt(e, true);
    function t() {
      const k = le.messageIndex;
      k < 0 || (If({
        index: k,
        important: le.messageImportant
      }) && tr.show(k) ? $s("notice") : $s("messages"));
    }
    const r = "Welcome to Micropolis.", s = ye(() => le.messageIndex >= 0 ? Bs(le.messageIndex) : r), o = ye(() => le.messageIndex >= 0 && le.messageX >= 0);
    var l = z2();
    let u;
    var d = T(l), f = T(d), v = T(f, true);
    _(f);
    var g = x(f, 2);
    {
      var y = (k) => {
        var M = W2(), m = T(M);
        _(M), fe(() => ee(m, `(${le.messageX ?? ""}, ${le.messageY ?? ""})`)), j(k, M);
      };
      Ie(g, (k) => {
        i(o) && k(y);
      });
    }
    _(d), _(l), fe(() => {
      u = et(l, 1, "message-bar svelte-zc36ri", null, u, {
        important: le.messageImportant
      }), d.disabled = le.messageIndex < 0, ee(v, i(s));
    }), oe("click", d, t), j(n, l), Pt();
  }
  dn([
    "click"
  ]);
  const Ad = [
    "Clear",
    "Water",
    "Trees",
    "Rubble",
    "Flood",
    "Radioactive Waste",
    "Fire",
    "Road",
    "Power",
    "Rail",
    "Residential",
    "Commercial",
    "Industrial",
    "Seaport",
    "Airport",
    "Coal Power",
    "Fire Department",
    "Police Department",
    "Stadium",
    "Nuclear Power",
    "Draw Bridge",
    "Radar Dish",
    "Fountain",
    "Industrial",
    "Steelers 38  Bears 3",
    "Draw Bridge",
    "Ur 238"
  ], j2 = [
    "Low",
    "Medium",
    "High",
    "Very High",
    "Slum",
    "Low",
    "Medium",
    "High",
    "Safe",
    "Light",
    "Moderate",
    "Dangerous",
    "None",
    "Moderate",
    "Heavy",
    "Very Heavy",
    "Declining",
    "Stable",
    "Slow Growth",
    "Fast Growth"
  ], Md = (n) => Ad[n - 1] ?? Ad[0], ii = (n) => j2[n - 1] ?? String(n);
  var V2 = te('<div class="zone-panel svelte-149p5rt" data-shake="" role="dialog"><div class="zone-header svelte-149p5rt"><span class="zone-title svelte-149p5rt"> </span> <span class="zone-tile svelte-149p5rt"> </span> <button type="button" class="zone-close svelte-149p5rt">Close</button></div> <dl class="zone-stats svelte-149p5rt"><div class="stat svelte-149p5rt"><dt class="svelte-149p5rt">Density</dt> <dd class="svelte-149p5rt"> </dd></div> <div class="stat svelte-149p5rt"><dt class="svelte-149p5rt">Land value</dt> <dd class="svelte-149p5rt"> </dd></div> <div class="stat svelte-149p5rt"><dt class="svelte-149p5rt">Crime</dt> <dd class="svelte-149p5rt"> </dd></div> <div class="stat svelte-149p5rt"><dt class="svelte-149p5rt">Pollution</dt> <dd class="svelte-149p5rt"> </dd></div> <div class="stat svelte-149p5rt"><dt class="svelte-149p5rt">Growth</dt> <dd class="svelte-149p5rt"> </dd></div></dl></div>');
  function q2(n, e) {
    Mt(e, true);
    const t = ye(() => le.zoneStatus);
    function r() {
      le.clearZoneStatus();
    }
    var s = Vn(), o = kt(s);
    {
      var l = (u) => {
        var d = V2(), f = T(d), v = T(f), g = T(v, true);
        _(v);
        var y = x(v, 2), k = T(y);
        _(y);
        var M = x(y, 2);
        _(f);
        var m = x(f, 2), A = T(m), L = x(T(A), 2), S = T(L, true);
        _(L), _(A);
        var C = x(A, 2), E = x(T(C), 2), R = T(E, true);
        _(E), _(C);
        var F = x(C, 2), $ = x(T(F), 2), D = T($, true);
        _($), _(F);
        var W = x(F, 2), me = x(T(W), 2), be = T(me, true);
        _(me), _(W);
        var K = x(W, 2), re = x(T(K), 2), X = T(re, true);
        _(re), _(K), _(m), _(d), fe((Q, ue, Y, pe, Se, Ce, _e3) => {
          ce(d, "aria-label", `Zone query: ${Q ?? ""}`), ee(g, ue), ee(k, `Tile ${i(t).x ?? ""}, ${i(t).y ?? ""}`), ee(S, Y), ee(R, pe), ee(D, Se), ee(be, Ce), ee(X, _e3);
        }, [
          () => Md(i(t).tileCategory),
          () => Md(i(t).tileCategory),
          () => ii(i(t).populationDensity),
          () => ii(i(t).landValue),
          () => ii(i(t).crimeRate),
          () => ii(i(t).pollution),
          () => ii(i(t).growthRate)
        ]), oe("click", M, r), j(u, d);
      };
      Ie(o, (u) => {
        i(t).visible && zt.activeToolId === "query" && u(l);
      });
    }
    j(n, s), Pt();
  }
  dn([
    "click"
  ]);
  class Y2 {
    constructor(e, t) {
      __publicField(this, "id");
      __publicField(this, "worldWidth");
      __publicField(this, "worldHeight");
      __publicField(this, "scale");
      __publicField(this, "width");
      __publicField(this, "height");
      __publicField(this, "flow");
      __publicField(this, "fade");
      __publicField(this, "data");
      __publicField(this, "scratch");
      __publicField(this, "canvas", null);
      __publicField(this, "ctx", null);
      this.id = e, this.worldWidth = t.worldWidth, this.worldHeight = t.worldHeight, this.scale = t.scale ?? 2, this.width = Math.ceil(this.worldWidth / this.scale), this.height = Math.ceil(this.worldHeight / this.scale), this.flow = t.flow ?? 0.35, this.fade = t.fade ?? 0.992, this.data = new Uint8ClampedArray(this.width * this.height * 4), this.scratch = new Uint8ClampedArray(this.data.length);
    }
    worldToLayer(e, t) {
      return [
        e / this.scale,
        t / this.scale
      ];
    }
    deposit(e, t, r, s, o, l, u = 6) {
      const [d, f] = this.worldToLayer(e, t), v = Math.max(1, u / this.scale), g = v * v, y = Math.max(0, Math.floor(d - v)), k = Math.min(this.width - 1, Math.ceil(d + v)), M = Math.max(0, Math.floor(f - v)), m = Math.min(this.height - 1, Math.ceil(f + v));
      for (let A = M; A <= m; A++) for (let L = y; L <= k; L++) {
        const S = L - d, C = A - f;
        if (S * S + C * C > g) continue;
        const E = 1 - Math.sqrt(S * S + C * C) / v, R = (A * this.width + L) * 4, F = l * E;
        this.data[R] = Math.min(255, this.data[R] + r * F), this.data[R + 1] = Math.min(255, this.data[R + 1] + s * F), this.data[R + 2] = Math.min(255, this.data[R + 2] + o * F), this.data[R + 3] = Math.min(255, this.data[R + 3] + F * 255);
      }
    }
    depositHex(e, t, r, s, o) {
      const l = G2(r);
      this.deposit(e, t, l[0], l[1], l[2], s, o);
    }
    fillFromTileGrid(e, t, r, s, o = 16, l = 16) {
      const u = X2(e, t * r);
      for (let d = 0; d < this.height; d++) for (let f = 0; f < this.width; f++) {
        const v = (f + 0.5) * this.scale / o, g = (d + 0.5) * this.scale / l, y = Math.min(t - 1, Math.max(0, Math.floor(v))), k = Math.min(r - 1, Math.max(0, Math.floor(g))), M = e[k * t + y] ?? 0, m = u > 0 ? M / u : 0, [A, L, S, C] = s(m), E = (d * this.width + f) * 4;
        this.data[E] = A, this.data[E + 1] = L, this.data[E + 2] = S, this.data[E + 3] = C;
      }
    }
    smooth(e = 1) {
      for (let t = 0; t < e; t++) this.diffuse(1);
    }
    step() {
      this.diffuse(this.fade);
    }
    diffuse(e) {
      const { data: t, scratch: r, width: s, height: o, flow: l } = this;
      for (let u = 1; u < o - 1; u++) for (let d = 1; d < s - 1; d++) {
        const f = (u * s + d) * 4;
        for (let v = 0; v < 4; v++) {
          const g = f + v, y = (t[g - 4] + t[g + 4] + t[g - s * 4] + t[g + s * 4] + t[g]) / 5;
          r[g] = Math.min(255, y * l + t[g] * (1 - l) * e);
        }
      }
      t.set(r);
    }
    getCanvas() {
      return this.canvas || (this.canvas = document.createElement("canvas"), this.canvas.width = this.width, this.canvas.height = this.height, this.ctx = this.canvas.getContext("2d")), this.ctx && this.ctx.putImageData(this.createImageData(), 0, 0), this.canvas;
    }
    getPixelAlpha(e, t) {
      const r = Math.floor(e), s = Math.floor(t);
      return r < 0 || s < 0 || r >= this.width || s >= this.height ? 0 : this.data[(s * this.width + r) * 4 + 3];
    }
    getImageData() {
      return this.createImageData();
    }
    createImageData() {
      const e = new Uint8ClampedArray(this.data);
      return new ImageData(e, this.width, this.height);
    }
  }
  function G2(n) {
    const e = n.replace("#", ""), t = parseInt(e.length === 3 ? e.split("").map((r) => r + r).join("") : e, 16);
    return [
      t >> 16 & 255,
      t >> 8 & 255,
      t & 255
    ];
  }
  function X2(n, e) {
    let t = 0;
    for (let r = 0; r < e; r++) {
      const s = n[r] ?? 0;
      s > t && (t = s);
    }
    return t;
  }
  const zs = /* @__PURE__ */ new Map();
  function K2(n, e, t, r) {
    let s = zs.get(n);
    return s || (s = {
      layer: new Y2(n, {
        worldWidth: e,
        worldHeight: t,
        scale: 2,
        flow: (r == null ? void 0 : r.flow) ?? 0.4,
        fade: (r == null ? void 0 : r.fade) ?? 0.988
      }),
      blend: (r == null ? void 0 : r.blend) ?? "source-over",
      animate: r == null ? void 0 : r.animate
    }, zs.set(n, s)), s.layer;
  }
  function J2(n) {
    var _a2;
    return (_a2 = zs.get(n)) == null ? void 0 : _a2.layer;
  }
  function Q2(n, e, t, r = "source-over") {
    const s = e.getCanvas(), o = t.screenToWorldPixel([
      0,
      0
    ]), l = t.screenToWorldPixel([
      t.screenWidth,
      t.screenHeight
    ]), u = Math.max(0, Math.min(o[0], l[0])), d = Math.max(0, Math.min(o[1], l[1])), f = Math.min(e.worldWidth, Math.max(o[0], l[0])), v = Math.min(e.worldHeight, Math.max(o[1], l[1])), g = Math.floor(u / e.scale), y = Math.floor(d / e.scale), k = Math.max(1, Math.ceil((f - u) / e.scale)), M = Math.max(1, Math.ceil((v - d) / e.scale)), [m, A] = t.worldPixelToScreen([
      u,
      d
    ]), [L, S] = t.worldPixelToScreen([
      f,
      v
    ]), C = L - m, E = S - A;
    n.save(), n.globalCompositeOperation = r, n.drawImage(s, g, y, k, M, m, A, C, E), n.restore();
  }
  function Z2() {
    for (const n of zs.values()) n.animate && n.layer.step();
  }
  function eS() {
    return [
      ...zs.keys()
    ];
  }
  function tS(n) {
    var _a2;
    return ((_a2 = zs.get(n)) == null ? void 0 : _a2.blend) ?? "source-over";
  }
  var nS = te('<canvas class="atmospheric-layer-canvas svelte-kh3ffg" aria-hidden="true"></canvas>');
  function rS(n, e) {
    Mt(e, true);
    let t = Z(null);
    function r() {
      if (!i(t)) return;
      const l = i(t).getContext("2d");
      if (l) {
        l.clearRect(0, 0, i(t).width, i(t).height);
        for (const u of eS()) {
          const d = J2(u);
          d && Q2(l, d, e.viewport, tS(u));
        }
      }
    }
    yt(() => {
      e.viewport.panX, e.viewport.panY, e.viewport.zoom, e.viewport.screenWidth, e.viewport.screenHeight, r();
    }), yt(() => {
      i(t) && (i(t).width = e.viewport.screenWidth, i(t).height = e.viewport.screenHeight, r());
    });
    var s = {
      refresh: r
    }, o = nS();
    return hn(o, (l) => I(t, l), () => i(t)), j(n, o), Pt(s);
  }
  function sS(n, e) {
    if (!n) return [];
    const t = n.getActiveSprites;
    if (typeof t != "function") return [];
    let r;
    try {
      r = t.call(n);
    } catch {
      return [];
    }
    if (!(r == null ? void 0 : r.length)) return [];
    const s = [];
    for (let o = 0; o < r.length; o++) {
      const l = r[o];
      if (!l || l.frame === 0) continue;
      const u = Jy(e, l.type);
      u && s.push({
        id: `engine-${l.type}-${o}`,
        source: "engine",
        manifestId: u.id,
        packId: e,
        frame: l.frame - 1,
        worldX: l.x + (l.xOffset ?? 0),
        worldY: l.y + (l.yOffset ?? 0),
        xHot: 0,
        yHot: 0
      });
    }
    return s;
  }
  const Pd = {
    A: [
      [
        [
          1,
          7
        ],
        [
          3,
          0
        ],
        [
          5,
          7
        ]
      ],
      [
        [
          1.5,
          4
        ],
        [
          4.5,
          4
        ]
      ]
    ],
    B: [
      [
        [
          0,
          0
        ],
        [
          0,
          7
        ],
        [
          3,
          7
        ],
        [
          4,
          6
        ],
        [
          4,
          4
        ],
        [
          3,
          3
        ],
        [
          0,
          3
        ]
      ],
      [
        [
          3,
          3
        ],
        [
          4,
          2
        ],
        [
          4,
          0
        ],
        [
          3,
          0
        ],
        [
          0,
          0
        ]
      ]
    ],
    C: [
      [
        [
          4,
          1
        ],
        [
          2,
          0
        ],
        [
          1,
          2
        ],
        [
          1,
          5
        ],
        [
          2,
          7
        ],
        [
          4,
          6
        ]
      ]
    ],
    D: [
      [
        [
          0,
          0
        ],
        [
          0,
          7
        ],
        [
          3,
          7
        ],
        [
          4,
          5
        ],
        [
          4,
          2
        ],
        [
          3,
          0
        ],
        [
          0,
          0
        ]
      ]
    ],
    E: [
      [
        [
          4,
          0
        ],
        [
          0,
          0
        ],
        [
          0,
          7
        ],
        [
          4,
          7
        ]
      ],
      [
        [
          0,
          3.5
        ],
        [
          3,
          3.5
        ]
      ]
    ],
    G: [
      [
        [
          4,
          1
        ],
        [
          2,
          0
        ],
        [
          1,
          2
        ],
        [
          1,
          5
        ],
        [
          2,
          7
        ],
        [
          4,
          7
        ],
        [
          4,
          4
        ],
        [
          2.5,
          4
        ]
      ]
    ],
    H: [
      [
        [
          0,
          0
        ],
        [
          0,
          7
        ]
      ],
      [
        [
          4,
          0
        ],
        [
          4,
          7
        ]
      ],
      [
        [
          0,
          3.5
        ],
        [
          4,
          3.5
        ]
      ]
    ],
    I: [
      [
        [
          2,
          0
        ],
        [
          2,
          7
        ]
      ]
    ],
    L: [
      [
        [
          0,
          0
        ],
        [
          0,
          7
        ],
        [
          4,
          7
        ]
      ]
    ],
    O: [
      [
        [
          1,
          0
        ],
        [
          4,
          0
        ],
        [
          4,
          7
        ],
        [
          1,
          7
        ],
        [
          1,
          0
        ]
      ]
    ],
    P: [
      [
        [
          0,
          7
        ],
        [
          0,
          0
        ],
        [
          3,
          0
        ],
        [
          4,
          1
        ],
        [
          4,
          3
        ],
        [
          3,
          4
        ],
        [
          0,
          4
        ]
      ]
    ],
    R: [
      [
        [
          0,
          7
        ],
        [
          0,
          0
        ],
        [
          3,
          0
        ],
        [
          4,
          1
        ],
        [
          4,
          3
        ],
        [
          3,
          4
        ],
        [
          0,
          4
        ]
      ],
      [
        [
          3,
          4
        ],
        [
          4,
          7
        ]
      ]
    ],
    S: [
      [
        [
          4,
          1
        ],
        [
          3,
          0
        ],
        [
          1,
          0
        ],
        [
          0,
          1
        ],
        [
          0,
          3
        ],
        [
          1,
          4
        ],
        [
          3,
          4
        ],
        [
          4,
          5
        ],
        [
          4,
          7
        ],
        [
          3,
          7
        ],
        [
          1,
          7
        ],
        [
          0,
          6
        ]
      ]
    ],
    T: [
      [
        [
          0,
          0
        ],
        [
          4,
          0
        ]
      ],
      [
        [
          2,
          0
        ],
        [
          2,
          7
        ]
      ]
    ],
    U: [
      [
        [
          0,
          0
        ],
        [
          0,
          6
        ],
        [
          1,
          7
        ],
        [
          3,
          7
        ],
        [
          4,
          6
        ],
        [
          4,
          0
        ]
      ]
    ],
    V: [
      [
        [
          0,
          0
        ],
        [
          2,
          7
        ],
        [
          4,
          0
        ]
      ]
    ],
    W: [
      [
        [
          0,
          0
        ],
        [
          1,
          7
        ],
        [
          2.5,
          3
        ],
        [
          4,
          7
        ],
        [
          5,
          0
        ]
      ]
    ],
    Y: [
      [
        [
          0,
          0
        ],
        [
          2,
          3.5
        ],
        [
          4,
          0
        ]
      ],
      [
        [
          2,
          3.5
        ],
        [
          2,
          7
        ]
      ]
    ],
    Z: [
      [
        [
          0,
          0
        ],
        [
          4,
          0
        ],
        [
          0,
          7
        ],
        [
          4,
          7
        ]
      ]
    ],
    0: [
      [
        [
          1,
          0
        ],
        [
          4,
          0
        ],
        [
          4,
          7
        ],
        [
          1,
          7
        ],
        [
          1,
          0
        ]
      ]
    ],
    1: [
      [
        [
          2,
          0
        ],
        [
          2,
          7
        ]
      ]
    ],
    2: [
      [
        [
          0,
          1
        ],
        [
          1,
          0
        ],
        [
          3,
          0
        ],
        [
          4,
          2
        ],
        [
          0,
          7
        ],
        [
          4,
          7
        ]
      ]
    ],
    "!": [
      [
        [
          2,
          0
        ],
        [
          2,
          5
        ]
      ],
      [
        [
          2,
          6.5
        ],
        [
          2,
          7
        ]
      ]
    ],
    " ": []
  }, iS = 6, oS = 2;
  function Nf(n, e, t, r) {
    const s = [];
    let o = e;
    const l = n.toUpperCase();
    for (const u of l) {
      const d = Pd[u] ?? Pd[" "];
      for (const f of d) {
        for (const [v, g] of f) s.push({
          x: o + v * r,
          y: t + g * r
        });
        if (s.length > 0) {
          const v = s[s.length - 1];
          s.push({
            x: v.x,
            y: v.y
          });
        }
      }
      o += (iS + oS) * r;
    }
    return s;
  }
  function Df(n, e) {
    const t = [];
    for (let r = 0; r < n.length - 1; r++) {
      const s = n[r], o = n[r + 1], l = o.x - s.x, u = o.y - s.y, d = Math.hypot(l, u);
      if (d < 0.5) continue;
      const f = Math.atan2(u, l), v = Math.max(1, Math.ceil(d / e));
      for (let g = 0; g < v; g++) {
        const y = g / v;
        t.push({
          x: s.x + l * y,
          y: s.y + u * y,
          heading: f
        });
      }
    }
    if (n.length > 0) {
      const r = n[n.length - 1], s = t[t.length - 1];
      t.push({
        x: r.x,
        y: r.y,
        heading: (s == null ? void 0 : s.heading) ?? 0
      });
    }
    return t;
  }
  const aS = [
    {
      pop: 1e4,
      message: "POP 10K",
      color: "#ff6688"
    },
    {
      pop: 5e4,
      message: "POP 50K",
      color: "#66ccff"
    },
    {
      pop: 1e5,
      message: "POP 100K",
      color: "#ffcc44"
    },
    {
      pop: 5e5,
      message: "POP 500K",
      color: "#aa88ff"
    }
  ], lS = "skywriting-smoke", ho = 14, cS = 0.55, uS = 8, dS = 2;
  let Ar = Z(false), Mr = Z(960), Pr = Z(320), Rs = Z(0), Gc = Z("#ff6688"), Hr = Z(false), Hn = Z(null);
  const Cd = /* @__PURE__ */ new Set();
  function Bf() {
    const n = le.wasmModule, e = 16;
    return {
      w: ((n == null ? void 0 : n.WORLD_W) ?? 120) * e,
      h: ((n == null ? void 0 : n.WORLD_H) ?? 100) * e
    };
  }
  function hS() {
    const { w: n, h: e } = Bf();
    return K2(lS, n, e, {
      animate: true
    });
  }
  function Rd(n, e, t) {
    hS().depositHex(n, e, t, cS, uS);
  }
  function $f() {
    return I(Ar, !i(Ar)), i(Ar) && I(Hn, null), i(Ar);
  }
  function Ld() {
    return i(Ar);
  }
  function fS(n) {
    if (!i(Ar) || n.target instanceof HTMLInputElement || n.target instanceof HTMLTextAreaElement) return false;
    const e = n.key;
    return e === "ArrowLeft" ? (I(Mr, i(Mr) - ho), I(Rs, Math.PI, true), I(Hr, true), n.preventDefault(), true) : e === "ArrowRight" ? (I(Mr, i(Mr) + ho), I(Rs, 0), I(Hr, true), n.preventDefault(), true) : e === "ArrowUp" ? (I(Pr, i(Pr) - ho), I(Rs, -Math.PI / 2), I(Hr, true), n.preventDefault(), true) : e === "ArrowDown" ? (I(Pr, i(Pr) + ho), I(Rs, Math.PI / 2), I(Hr, true), n.preventDefault(), true) : e === " " ? (I(Hr, true), n.preventDefault(), true) : e.length === 1 && /[a-zA-Z0-9!?.\- ]/.test(e) ? (mS(e), n.preventDefault(), true) : false;
  }
  function pS(n) {
    return i(Ar) ? n.key === " " ? (I(Hr, false), true) : [
      "ArrowLeft",
      "ArrowRight",
      "ArrowUp",
      "ArrowDown"
    ].includes(n.key) ? (I(Hr, false), true) : false : false;
  }
  function mS(n) {
    const t = Nf(n, i(Mr), i(Pr), 12), r = Df(t, 4);
    r.length !== 0 && I(Hn, {
      text: n,
      color: i(Gc),
      path: r,
      index: 0
    }, true);
  }
  function Uf(n, e = {}) {
    const { w: t, h: r } = Bf(), s = e.pixelScale ?? 12, o = Nf(n, e.centerWorldX ?? t * 0.15, e.centerWorldY ?? r * 0.2, s), l = Df(o, 4);
    l.length !== 0 && (I(Mr, l[0].x, true), I(Pr, l[0].y, true), I(Hn, {
      text: n,
      color: e.color ?? i(Gc),
      path: l,
      index: 0
    }, true), Wf());
  }
  function vS() {
    if (Z2(), i(Ar) && i(Hr) && Rd(i(Mr), i(Pr), i(Gc)), i(Hn)) {
      for (let n = 0; n < dS && i(Hn).index < i(Hn).path.length; n++) {
        const e = i(Hn).path[i(Hn).index];
        i(Hn).index += 1, I(Mr, e.x, true), I(Pr, e.y, true), I(Rs, e.heading, true), Rd(e.x, e.y, i(Hn).color);
      }
      i(Hn).index >= i(Hn).path.length && I(Hn, null);
    }
    Wf();
  }
  function Wf() {
    const n = [];
    (i(Ar) || i(Hn)) && n.push({
      id: "skywriting-airplane",
      source: "plugin",
      manifestId: "airplane",
      packId: "classic",
      frame: 2,
      worldX: i(Mr),
      worldY: i(Pr),
      heading: i(Rs),
      zIndex: 100
    }), Uv(n);
  }
  function gS() {
    const n = le.cityPop;
    for (const e of aS) n >= e.pop && !Cd.has(e.pop) && (Cd.add(e.pop), Uf(e.message, {
      color: e.color
    }));
  }
  var yS = te("<!> <!>", 1), bS = te('<div class="software-sprite-layer svelte-ulsoaj" aria-hidden="true"><!></div>');
  function wS(n, e) {
    Mt(e, true);
    let t = Rt(e, "simulator", 3, null), r = Rt(e, "draw", 3, true), s = Z(null);
    const o = ye(xi), l = ye(() => e.getViewport() ?? null);
    function u() {
      var _a2, _b2;
      const k = ((_a2 = t()) == null ? void 0 : _a2.micropolis) ?? null;
      k && $v(sS(k, "classic")), gS(), vS(), (_b2 = i(s)) == null ? void 0 : _b2.refresh();
    }
    function d(k) {
      if (k.key === "`" || k.key === "F9") {
        const M = $f();
        console.info(`Skywriting pilot: ${M ? "ON" : "OFF"} (arrows + space = smoke, type letters to paint)`), k.preventDefault();
        return;
      }
      Ld() && fS(k);
    }
    function f(k) {
      Ld() && pS(k);
    }
    yt(() => {
      le.cityPop, le.mapRevision, u();
    }), yt(() => {
      if (typeof requestAnimationFrame > "u") return;
      let k = 0;
      const M = () => {
        u(), k = requestAnimationFrame(M);
      };
      return k = requestAnimationFrame(M), () => cancelAnimationFrame(k);
    });
    var v = bS();
    Mn("keydown", Yr, d), Mn("keyup", Yr, f);
    var g = T(v);
    {
      var y = (k) => {
        var M = yS(), m = kt(M);
        hn(rS(m, {
          get viewport() {
            return i(l);
          }
        }), (S) => I(s, S, true), () => i(s));
        var A = x(m, 2);
        {
          var L = (S) => {
            var C = Vn(), E = kt(C);
            tt(E, 17, () => i(o), (R) => R.id, (R, F) => {
              Of(R, {
                get instance() {
                  return i(F);
                },
                get viewport() {
                  return i(l);
                }
              });
            }), j(S, C);
          };
          Ie(A, (S) => {
            r() && S(L);
          });
        }
        j(k, M);
      };
      Ie(g, (k) => {
        i(l) && k(y);
      });
    }
    _(v), j(n, v), Pt();
  }
  var _S = te("<div></div>"), kS = te('<div class="cursor-label svelte-fhhs4o"> </div>'), SS = te('<div class="cursor-avatar svelte-fhhs4o" aria-hidden="true"></div>'), xS = te("<!> <!> <!>", 1), TS = te('<div class="cursor-layer-root" aria-hidden="true"></div>'), ES = te('<div class="cursor-layer-dev svelte-fhhs4o" aria-hidden="true"></div>'), AS = te("<!> <!>", 1);
  function MS(n, e) {
    Mt(e, true);
    let t = Rt(e, "backend", 3, "dom"), r = Rt(e, "presences", 19, () => []), s = Rt(e, "dev", 3, false), o = Rt(e, "domFrameRects", 19, () => ({}));
    const l = ye(() => t() === "webgpu" || t() === "both"), u = ye(() => t() === "dom" || t() === "svg" || t() === "both");
    yt(() => {
      i(l) && e.sink && e.sink.setPresences(r());
    });
    const d = Ht(uv()), f = ye(() => r().filter((R) => {
      var _a2;
      return R.visible ? (((_a2 = R.representations.dom) == null ? void 0 : _a2.length) ?? 0) > 0 ? true : i(u) && R.anchorSpace === "world-tile" : false;
    }));
    function v(R) {
      var _a2;
      const F = R.playerId, $ = [];
      return R.anchorSpace === "world-tile" && $.push(`editing-tool-cursor/${F}/inner/bounds`, `editing-tool-cursor/${F}/outer/bounds`), (R.anchorSpace === "screen" || ((_a2 = R.avatar) == null ? void 0 : _a2.attachTo) === "pointer") && $.push(`pointer-cursors/${F}/hotspot/point`), R.avatar && $.push(`player-avatars/${F}/icon/bounds`), $;
    }
    function g() {
      return [
        ...new Set(r().flatMap((R) => v(R)))
      ];
    }
    function y(R) {
      return R.representations.dom ?? [];
    }
    function k() {
      const R = {};
      for (const F of r()) F.visible && (F.anchorSpace === "world-tile" && F.tile && (R[`editing-tool-cursor/${F.playerId}`] = {
        toolId: F.toolId,
        tileX: F.tile.x,
        tileY: F.tile.y,
        tw: F.tile.w ?? 1,
        th: F.tile.h ?? 1,
        styleId: F.styleId,
        rimPolicy: F.rimPolicy ?? (F.local ? "fat" : "thin")
      }), F.anchorSpace === "world-pixel" && F.worldPx && (R[`world-strokes/${F.playerId}`] = {
        toolId: F.toolId,
        x: F.worldPx.x,
        y: F.worldPx.y,
        stroke: F.stroke
      }), F.screen && (R[`pointer-cursors/${F.playerId}`] = {
        x: F.screen.x,
        y: F.screen.y,
        visible: F.visible
      }), F.avatar && (R[`player-avatars/${F.playerId}`] = {
        spriteId: F.avatar.spriteId,
        attachTo: F.avatar.attachTo
      }));
      return R;
    }
    function M() {
      if (!i(l) || !e.stage) return;
      const R = k();
      Object.keys(R).length > 0 && e.stage.measureWrite({
        op: "write",
        schema_version: 1,
        patches: R
      }), e.stage.render();
      const F = g();
      if (F.length > 0) {
        const $ = e.stage.measurePatch(F, d.frame);
        cv(d, $);
      }
    }
    function m(R) {
      return d.values[R];
    }
    yt(() => {
      r(), e.localPointer, M();
    });
    var A = AS(), L = kt(A);
    {
      var S = (R) => {
        var F = TS();
        tt(F, 21, () => i(f), ($) => $.playerId, ($, D) => {
          var W = xS(), me = kt(W);
          {
            var be = (Se) => {
              const Ce = ye(() => o()[i(D).playerId]), _e3 = ye(() => m(`editing-tool-cursor/${i(D).playerId}/outer/bounds`));
              var q = Vn(), he = kt(q);
              {
                var xe = (Me) => {
                  const de = ye(() => i(Ce) ?? i(_e3).bounds);
                  var Ue = _S();
                  let Ye;
                  fe(() => {
                    Ye = et(Ue, 1, "cursor-tool-frame svelte-fhhs4o", null, Ye, {
                      local: i(D).local
                    }), $t(Ue, `left:${i(de).x ?? ""}px; top:${i(de).y ?? ""}px; width:${i(de).w ?? ""}px; height:${i(de).h ?? ""}px;`);
                  }), j(Me, Ue);
                };
                Ie(he, (Me) => {
                  var _a2;
                  (i(Ce) || ((_a2 = i(_e3)) == null ? void 0 : _a2.bounds)) && Me(xe);
                });
              }
              j(Se, q);
            }, K = ye(() => y(i(D)).includes("label") || y(i(D)).length === 0 && i(D).anchorSpace === "world-tile");
            Ie(me, (Se) => {
              i(K) && Se(be);
            });
          }
          var re = x(me, 2);
          {
            var X = (Se) => {
              const Ce = ye(() => m(`editing-tool-cursor/${i(D).playerId}/outer/bounds`));
              var _e3 = Vn(), q = kt(_e3);
              {
                var he = (xe) => {
                  var Me = kS(), de = T(Me, true);
                  _(Me), fe(() => {
                    $t(Me, `left:${i(Ce).bounds.x ?? ""}px; top:${i(Ce).bounds.y + i(Ce).bounds.h}px;`), ee(de, i(D).toolId);
                  }), j(xe, Me);
                };
                Ie(q, (xe) => {
                  var _a2;
                  ((_a2 = i(Ce)) == null ? void 0 : _a2.bounds) && xe(he);
                });
              }
              j(Se, _e3);
            }, Q = ye(() => y(i(D)).includes("label"));
            Ie(re, (Se) => {
              i(Q) && Se(X);
            });
          }
          var ue = x(re, 2);
          {
            var Y = (Se) => {
              const Ce = ye(() => m(`player-avatars/${i(D).playerId}/icon/bounds`));
              var _e3 = Vn(), q = kt(_e3);
              {
                var he = (xe) => {
                  var Me = SS();
                  fe(() => $t(Me, `left:${i(Ce).bounds.x ?? ""}px; top:${i(Ce).bounds.y ?? ""}px; width:${i(Ce).bounds.w ?? ""}px; height:${i(Ce).bounds.h ?? ""}px;`)), j(xe, Me);
                };
                Ie(q, (xe) => {
                  var _a2;
                  ((_a2 = i(Ce)) == null ? void 0 : _a2.bounds) && xe(he);
                });
              }
              j(Se, _e3);
            }, pe = ye(() => y(i(D)).includes("avatar") && i(D).avatar);
            Ie(ue, (Se) => {
              i(pe) && Se(Y);
            });
          }
          j($, W);
        }), _(F), j(R, F);
      };
      Ie(L, (R) => {
        i(u) && R(S);
      });
    }
    var C = x(L, 2);
    {
      var E = (R) => {
        var F = ES();
        fe(() => $t(F, `left:${e.localPointer.x ?? ""}px; top:${e.localPointer.y ?? ""}px;`)), j(R, F);
      };
      Ie(C, (R) => {
        s() && e.localPointer && !e.stage && R(E);
      });
    }
    j(n, A), Pt();
  }
  const sc = "SNAPSHOT.yml", ic = "programs/micropolis/city.mop", zf = "programs/micropolis/city.yml", Id = new TextEncoder(), Od = new TextDecoder();
  function PS(n, e, t, r = {}, s = "micropolis") {
    const o = {
      format: "snapshot",
      version: 1,
      id: s,
      requires: {
        program: "micropolis"
      },
      cycles: t
    }, l = {
      name: e.cityName,
      ...r
    };
    return {
      cycles: t,
      files: [
        [
          sc,
          Id.encode(tc(o))
        ],
        [
          ic,
          bo(n, e)
        ],
        [
          zf,
          Id.encode(tc(l))
        ]
      ]
    };
  }
  function CS(n, e, t) {
    var _a2;
    const r = (f) => {
      var _a3;
      return (_a3 = t.find(([v]) => v === f)) == null ? void 0 : _a3[1];
    }, s = r(sc);
    if (!s) throw new Error(`a snapshot has ${sc}`);
    const o = Fs(Od.decode(s));
    if ((o == null ? void 0 : o.format) !== "snapshot" || o.version !== 1 || ((_a2 = o.requires) == null ? void 0 : _a2.program) !== "micropolis") throw new Error("not a Micropolis snapshot");
    const l = r(ic);
    if (!l) throw new Error(`the snapshot has no ${ic}`);
    if (!Gl(n, e, l)) throw new Error("the engine could not load the snapshot's city");
    const u = r(zf), d = u ? Fs(Od.decode(u)) : {};
    return d.name && e.setCityName(d.name), {
      header: o,
      sidecar: d
    };
  }
  function RS(n, e, t, r) {
    const s = {
      take() {
        const o = r.get();
        return PS(n.micropolisengine, n.micropolis, n.ticks, {
          ...o ? {
            view: o
          } : {},
          tool: r.tool(),
          speed: n.speed.id,
          paused: n.paused,
          ...LS()
        });
      },
      put(o) {
        const l = o instanceof Map ? [
          ...o
        ] : o, { header: u, sidecar: d } = CS(n.micropolisengine, n.micropolis, l);
        return n.ticks = u.cycles, d.view && r.set(d.view), d.speed && n.setSpeed(Hs(d.speed)), d.ui && Lf({
          ui: d.ui
        }), n.syncMapViews(), n.render(), d;
      },
      commands: e,
      log: t,
      ticks: () => n.ticks,
      onMessage(o) {
        return le.onCityMessage((l) => o({
          ...l,
          month: l.month + 1,
          text: Bs(l.index)
        }));
      },
      stats() {
        const o = n.micropolis;
        return {
          name: String(o.cityName),
          ticks: n.ticks,
          year: Number(o.cityYear),
          month: Number(o.cityMonth) + 1,
          funds: Number(o.totalFunds),
          population: Number(o.cityPop),
          score: Number(o.cityScore),
          tax: Number(o.cityTax),
          paused: n.paused
        };
      },
      restart(o) {
        n.setPaused(true);
        const l = n.micropolis;
        l.seedRandom(o), l.loadCity(n.cityFileName), l.seedRandom(o), l.speedCycle = 0, l.simLoops = 0, n.ticks = 0, n.syncMapViews(), n.drawViews();
      },
      step(o) {
        var _a2;
        const l = n.micropolis, u = l.simPaused;
        l.simPaused = false, l.setSpeed(n.speed.engineSpeed), l.setPasses(n.speed.passes);
        for (let d = 0; d < o; d++) n.ticks % (((_a2 = n.speed) == null ? void 0 : _a2.every) ?? 1) === 0 && l.simTick(), n.ticks += 1, l.animateTiles();
        l.simPaused = u, n.syncMapViews(), n.drawViews();
      }
    };
    return globalThis.micropolisPort = s, OS(s), s;
  }
  function LS() {
    const { ui: n, messages: e } = rc("", "snapshot");
    return {
      ui: n,
      messages: e
    };
  }
  function IS(n) {
    try {
      const { hostname: e, protocol: t } = new URL(n);
      return e === "localhost" || e === "127.0.0.1" ? true : t === "https:" && (e === "hyperties.org" || e.endsWith(".hyperties.org"));
    } catch {
      return false;
    }
  }
  let Fd = false, Nd = false;
  function OS(n) {
    typeof window > "u" || Fd || (Fd = true, window.addEventListener("message", async (e) => {
      const t = e.data;
      if (!t || t.micropolis !== "call" || !IS(e.origin) || !e.source) return;
      const r = (s) => e.source.postMessage({
        micropolis: "reply",
        id: t.id,
        ...s
      }, e.origin);
      !Nd && e.source === window.parent && (Nd = true, n.onMessage((s) => window.parent.postMessage({
        micropolis: "event",
        kind: "message",
        message: s
      }, e.origin)));
      try {
        const s = Array.isArray(t.args) ? t.args : [];
        let o;
        if (t.method === "take") o = n.take();
        else if (t.method === "put") o = n.put(s[0]);
        else if (t.method === "ticks") o = n.ticks();
        else if (t.method === "stats") o = n.stats();
        else if (t.method === "restart") o = n.restart(Number(s[0] ?? 1));
        else if (t.method === "step") o = n.step(Number(s[0] ?? 1));
        else if (t.method === "dispatch") o = await n.commands.dispatch(String(s[0]), {
          source: "panel",
          ...s[1] ?? {}
        });
        else throw new Error(`no such call: ${t.method}`);
        r({
          ok: true,
          result: structuredClone(o)
        });
      } catch (s) {
        r({
          ok: false,
          error: s instanceof Error ? s.message : String(s)
        });
      }
    }), window.parent !== window && window.parent.postMessage({
      micropolis: "ready"
    }, "*"));
  }
  var FS = te('<div class="view-container svelte-1cyu9st" role="application" aria-label="Micropolis"><!> <div class="play-main svelte-1cyu9st"><div class="map-stack svelte-1cyu9st"><!> <!> <!> <!> <!> <!> <!></div> <!></div> <!> <!> <!></div>');
  KS = function(n, e) {
    Mt(e, true);
    let t = null, r = Z(null), s = null, o = Z(false);
    const l = v0();
    let u = Z(null), d = Z(false);
    yt(() => {
      const de = () => I(d, !!document.pointerLockElement);
      return document.addEventListener("pointerlockchange", de), () => document.removeEventListener("pointerlockchange", de);
    });
    const f = ye(() => {
      var _a2;
      return Vr.open > 0 && (((_a2 = i(r)) == null ? void 0 : _a2.drawsPointer()) ?? false);
    });
    yt(() => {
      if (i(u)) return zo();
    }), yt(() => {
      var _a2;
      (_a2 = i(r)) == null ? void 0 : _a2.liftPointer(i(f)), document.body.classList.toggle("pointer-lifted", i(f));
    });
    function v(de, Ue) {
      I(u, {
        x: de,
        y: Ue
      }, true);
    }
    Ju(v);
    function g(de, Ue) {
      Fo(), typeof (Ue == null ? void 0 : Ue.action) == "string" && zt.setActiveTool(Ue.action), I(u, null);
    }
    function y() {
      No(), I(u, null);
    }
    function k(de) {
      const Ue = de.target;
      if (!Ue || Ue.tagName === "CANVAS" || Ue.isContentEditable || Ue.tagName === "TEXTAREA" || Ue.tagName === "SELECT") return true;
      if (Ue.tagName === "INPUT") {
        const Ye = Ue.type;
        if (![
          "range",
          "checkbox",
          "radio",
          "button",
          "submit",
          "reset"
        ].includes(Ye) || Ye === "range" && /^(Arrow|Page|Home|End)/.test(de.key)) return true;
      }
      return !!((de.key === " " || de.key === "Enter") && Ue.closest('input, button, [role="button"], a'));
    }
    function M(de) {
      var _a2;
      de.defaultPrevented || k(de) || !ul() || ((_a2 = i(r)) == null ? void 0 : _a2.onkeydown(de));
    }
    function m(de) {
      var _a2, _b2;
      ((_a2 = de.target) == null ? void 0 : _a2.tagName) === "CANVAS" || !ul() || ((_b2 = i(r)) == null ? void 0 : _b2.onkeyup(de));
    }
    yt(() => Yb((de) => {
      le.shakeFor(de), de <= 0 && Mg();
    })), yt(() => qb(Ag)), yt(() => le.onCityReplaced(() => $b(le.simulator)));
    let A = Z(null);
    yt(() => {
      const de = le.quake;
      if (!(!de.strength || !i(A))) return Lb(i(A), de.strength, de.at);
    });
    function L(de) {
      var _a2;
      ((_a2 = de.target) == null ? void 0 : _a2.closest('input:not([type=range]):not([type=checkbox]):not([type=radio]), textarea, [contenteditable="true"]')) || de.preventDefault();
    }
    function S() {
      var _a2;
      return ((_a2 = i(r)) == null ? void 0 : _a2.getMapViewport()) ?? null;
    }
    const C = "local", E = ye(() => {
      zt.toolRevision, zt.hoverRevision;
      const de = zt.hoverTile, Ue = zt.activeToolId;
      if (!de) return [];
      const Ye = Io(de[0], de[1], Ue);
      return [
        {
          playerId: C,
          local: true,
          toolId: Ue,
          anchorSpace: "world-tile",
          visible: true,
          tile: Ye,
          rimPolicy: "fat",
          representations: {
            dom: []
          }
        }
      ];
    }), R = ye(() => {
      var _a2, _b2;
      le.mapCameraRevision, zt.toolRevision, zt.hoverRevision;
      const de = zt.hoverTile, Ue = zt.activeToolId, Ye = (_b2 = (_a2 = i(r)) == null ? void 0 : _a2.getMapViewport) == null ? void 0 : _b2.call(_a2);
      if (!de || !Ye || Ye.screenWidth <= 0 || Ye.screenHeight <= 0) return {};
      const qe = Io(de[0], de[1], Ue), ie = Gv(Ye, qe.x, qe.y, qe.w, qe.h);
      return ie.w <= 0 || ie.h <= 0 ? {} : {
        [C]: ie
      };
    });
    let F = null, $ = null;
    Ir(async () => {
      var _a2;
      if (console.log("MicropolisView: onMount: initializing micropolisengine..."), F = _g(), $ = Rw(), s = () => {
        var _a3, _b2;
        (_b2 = (_a3 = i(r)) == null ? void 0 : _a3.render) == null ? void 0 : _b2.call(_a3);
      }, t = await Gm(le.engineCallback, s), le.attach(t), t.setPaused(true), t.syncMapViews(), await i(r).initialize(t), I(o, ((_a2 = i(r)) == null ? void 0 : _a2.drawsOverlays()) ?? false, true), RS(t, Zt, gb, {
        get: () => {
          var _a3;
          return ((_a3 = i(r)) == null ? void 0 : _a3.getView()) ?? null;
        },
        set: (de) => {
          var _a3;
          return (_a3 = i(r)) == null ? void 0 : _a3.setView(de);
        },
        tool: () => zt.activeToolId
      }), t.setPaused(false), console.log("MicropolisView: onMount:", "micropolisSimulator:", t), typeof window < "u") {
        const de = window;
        de.micropolisSkywrite = Uf, de.micropolisSkyPilot = $f;
      }
    }), oc(() => {
      console.log("MicropolisView: onDestroy"), F == null ? void 0 : F(), $ == null ? void 0 : $(), le.registerMapPan(null), le.registerMapCamera(null), Ju(null), le.registerEarthquake(null), le.detach(), Xm(s || void 0);
    });
    var D = FS();
    Mn("keydown", Yr, M), Mn("keyup", Yr, m);
    var W = T(D);
    U2(W, {});
    var me = x(W, 2), be = T(me), K = T(be);
    hn(lw(K, {
      onpie: v
    }), (de) => I(r, de, true), () => i(r));
    var re = x(K, 2);
    {
      let de = ye(() => !i(o));
      wS(re, {
        getViewport: S,
        get simulator() {
          return t;
        },
        get draw() {
          return i(de);
        }
      });
    }
    var X = x(re, 2);
    {
      var Q = (de) => {
        MS(de, {
          backend: "dom",
          get presences() {
            return i(E);
          },
          get domFrameRects() {
            return i(R);
          }
        });
      };
      Ie(X, (de) => {
        i(o) || de(Q);
      });
    }
    var ue = x(X, 2);
    Nw(ue, {});
    var Y = x(ue, 2);
    q2(Y, {});
    var pe = x(Y, 2);
    Ww(pe, {});
    var Se = x(pe, 2);
    {
      var Ce = (de) => {
        Wo(de, {
          get pie() {
            return l;
          },
          get at() {
            return i(u);
          },
          pressed: true,
          get lock() {
            return Ho;
          },
          onchoose: g,
          oncancel: y,
          onhighlight: (Ue, Ye) => Oo(Ye)
        });
      };
      Ie(Se, (de) => {
        i(u) && de(Ce);
      });
    }
    _(be);
    var _e3 = x(be, 2);
    H2(_e3, {}), _(me);
    var q = x(me, 2);
    I2(q, {});
    var he = x(q, 2);
    y0(he, {});
    var xe = x(he, 2);
    {
      var Me = (de) => {
        {
          let Ue = ye(() => ({
            x: Vr.x,
            y: Vr.y
          }));
          m0(de, {
            get rows() {
              return ka.rows;
            },
            get hotX() {
              return ka.hotX;
            },
            get hotY() {
              return ka.hotY;
            },
            get at() {
              return i(Ue);
            }
          });
        }
      };
      Ie(xe, (de) => {
        i(f) && !i(d) && de(Me);
      });
    }
    _(D), hn(D, (de) => I(A, de), () => i(A)), Mn("dragstart", D, (de) => de.preventDefault()), oe("contextmenu", D, L), j(n, D), Pt();
  };
  dn([
    "contextmenu"
  ]);
})();
export {
  KS as M,
  __tla
};
