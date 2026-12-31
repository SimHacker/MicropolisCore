const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./5TCgvSos.js","./BibXc_uT.js"])))=>i.map(i=>d[i]);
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
import { a as z, f as Z, c as tr, d as or, t as Co } from "./BBaKRkYp.js";
import { o as Sr, a as bc } from "./Chcop-zS.js";
import { aX as $m, U as Bm, h as Lo, d as Um, q as wc, v as _r, u as Zd, G as Wm, aY as zm, aP as jm, aZ as Hm, a_ as Vm, a$ as qm, b0 as eh, Q as qr, aw as xi, a8 as ne, ae as Wt, w as i, a9 as C, b1 as Zt, p as _t, B as kt, f as wt, a as St, t as ce, s as x, c as S, r as w, x as pe, aL as un, b2 as Qr, b3 as yo, y as wl, ak as Ym } from "./BibXc_uT.js";
import { d as wn, a as re, e as xn, s as ee } from "./UjEKd6iL.js";
import { B as Gm, i as Le } from "./C9OOmLQk.js";
import { b as bn } from "./DPFiOnzN.js";
import { _ as th, p as Lt, c as Pu } from "./tonAnPhM.js";
import { t as Xm, a as nt, c as Er, s as Km } from "./DY94xjQz.js";
import { D as Jm, C as Cu, c as Qm, t as Ji, p as Zm, a as ev, d as tv, r as nv, b as rv, P as Ca } from "./BtSAfBMJ.js";
import { s as ae, r as Nt, a as jn, b as Hn } from "./BSbfi04-.js";
import { e as Ze, i as hi } from "./5TCgvSos.js";
import { i as kc } from "./BhFDJXi6.js";
let Vx;
let __tla = (async () => {
  var _e, _t2, _n, __c_instances, r_fn, _e2, _t3;
  const sv = Symbol("NaN");
  function iv(n, e, t) {
    Lo && Um();
    var r = new Gm(n), s = !$m();
    Bm(() => {
      var o = e();
      o !== o && (o = sv), s && o !== null && typeof o == "object" && (o = {}), r.ensure(o, t);
    });
  }
  function sr(n, e, t) {
    wc(() => {
      var r = _r(() => e(n, t == null ? void 0 : t()) || {});
      if (t && (r == null ? void 0 : r.update)) {
        var s = false, o = {};
        Zd(() => {
          var l = t();
          Wm(l), s && zm(o, l) && (o = l, r.update(l));
        }), s = true;
      }
      if (r == null ? void 0 : r.destroy) return () => r.destroy();
    });
  }
  function La(n, e = {}, t, r) {
    for (var s in t) {
      var o = t[s];
      e[s] !== o && (t[s] == null ? n.style.removeProperty(s) : n.style.setProperty(s, o, r));
    }
  }
  function Dt(n, e, t, r) {
    var s = n.__style;
    if (Lo || s !== e) {
      var o = Xm(e, r);
      (!Lo || o !== n.getAttribute("style")) && (o == null ? n.removeAttribute("style") : n.style.cssText = o), n.__style = e;
    } else r && (Array.isArray(r) ? (La(n, t == null ? void 0 : t[0], r[0]), La(n, t == null ? void 0 : t[1], r[1], "important")) : La(n, t, r));
    return r;
  }
  function Xr(n, e, t = false) {
    if (n.multiple) {
      if (e == null) return;
      if (!Hm(e)) return Vm();
      for (var r of n.options) r.selected = e.includes(fi(r));
      return;
    }
    for (r of n.options) {
      var s = fi(r);
      if (qm(s, e)) {
        r.selected = true;
        return;
      }
    }
    (!t || e !== void 0) && (n.selectedIndex = -1);
  }
  function ps(n) {
    var e = new MutationObserver(() => {
      Xr(n, n.__value);
    });
    e.observe(n, {
      childList: true,
      subtree: true,
      attributes: true,
      attributeFilter: [
        "value"
      ]
    }), jm(() => {
      e.disconnect();
    });
  }
  function Ra(n, e, t = e) {
    var r = /* @__PURE__ */ new WeakSet(), s = true;
    eh(n, "change", (o) => {
      var l = o ? "[selected]" : ":checked", u;
      if (n.multiple) u = [].map.call(n.querySelectorAll(l), fi);
      else {
        var d = n.querySelector(l) ?? n.querySelector("option:not([disabled])");
        u = d && fi(d);
      }
      t(u), n.__value = u, qr !== null && r.add(qr);
    }), wc(() => {
      var o = e();
      if (n === document.activeElement) {
        var l = qr;
        if (r.has(l)) return;
      }
      if (Xr(n, o, s), s && o === void 0) {
        var u = n.querySelector(":checked");
        u !== null && (o = fi(u), t(o));
      }
      n.__value = o, s = false;
    }), ps(n);
  }
  function fi(n) {
    return "__value" in n ? n.__value : n.value;
  }
  function nh(n, e, t = e) {
    var r = /* @__PURE__ */ new WeakSet();
    eh(n, "input", async (s) => {
      var o = s ? n.defaultValue : n.value;
      if (o = Ia(n) ? Oa(o) : o, t(o), qr !== null && r.add(qr), await xi(), o !== (o = e())) {
        var l = n.selectionStart, u = n.selectionEnd, d = n.value.length;
        if (n.value = o ?? "", u !== null) {
          var f = n.value.length;
          l === u && u === d && f > d ? (n.selectionStart = f, n.selectionEnd = f) : (n.selectionStart = l, n.selectionEnd = Math.min(u, f));
        }
      }
    }), (Lo && n.defaultValue !== n.value || _r(e) == null && n.value) && (t(Ia(n) ? Oa(n.value) : n.value), qr !== null && r.add(qr)), Zd(() => {
      var s = e();
      if (n === document.activeElement) {
        var o = qr;
        if (r.has(o)) return;
      }
      Ia(n) && s === Oa(n.value) || n.type === "date" && !s && !n.value || s !== n.value && (n.value = s ?? "");
    });
  }
  function Ia(n) {
    var e = n.type;
    return e === "number" || e === "range";
  }
  function Oa(n) {
    return n === "" ? null : +n;
  }
  const __c = class __c {
    constructor(e) {
      __privateAdd(this, __c_instances);
      __privateAdd(this, _e, /* @__PURE__ */ new WeakMap());
      __privateAdd(this, _t2);
      __privateAdd(this, _n);
      __privateSet(this, _n, e);
    }
    observe(e, t) {
      var r = __privateGet(this, _e).get(e) || /* @__PURE__ */ new Set();
      return r.add(t), __privateGet(this, _e).set(e, r), __privateMethod(this, __c_instances, r_fn).call(this).observe(e, __privateGet(this, _n)), () => {
        var s = __privateGet(this, _e).get(e);
        s.delete(t), s.size === 0 && (__privateGet(this, _e).delete(e), __privateGet(this, _t2).unobserve(e));
      };
    }
  };
  _e = new WeakMap();
  _t2 = new WeakMap();
  _n = new WeakMap();
  __c_instances = new WeakSet();
  r_fn = function() {
    return __privateGet(this, _t2) ?? __privateSet(this, _t2, new ResizeObserver((e) => {
      for (var t of e) {
        __c.entries.set(t.target, t);
        for (var r of __privateGet(this, _e).get(t.target) || []) r(t);
      }
    }));
  };
  __publicField(__c, "entries", /* @__PURE__ */ new WeakMap());
  let _c = __c;
  var ov = new _c({
    box: "border-box"
  });
  function av(n, e, t) {
    var r = ov.observe(n, () => t(n[e]));
    wc(() => (_r(() => t(n[e])), r));
  }
  const kr = [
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
  ], ea = "normal";
  function Vs(n) {
    return kr.find((e) => e.id === n) ?? kr.find((e) => e.id === ea);
  }
  function rh(n) {
    const e = n.engineSpeed === 3 ? 1 : n.engineSpeed === 2 ? 0.3333333333333333 : 0.2;
    return n.ticksPerSecond * n.passes * e / (n.every ?? 1);
  }
  async function lv(n = {}) {
    var _a2, _b2, _c2, _d2, _e4, _f2;
    var e;
    (function() {
      var _a3;
      function a(X) {
        X = X.split("-")[0];
        for (var Ae = X.split(".").slice(0, 3); Ae.length < 3; ) Ae.push("00");
        return Ae = Ae.map((Fe, Ve, je) => Fe.padStart(2, "0")), Ae.join("");
      }
      var c = (X) => [
        X / 1e4 | 0,
        (X / 100 | 0) % 100,
        X % 100
      ].join("."), h = 2147483647, m = typeof process < "u" && ((_a3 = process.versions) == null ? void 0 : _a3.node) ? a(process.versions.node) : h;
      if (m < 180300) throw new Error(`This emscripten-generated code requires node v${c(180300)} (detected v${c(m)})`);
      var k = typeof navigator < "u" && navigator.userAgent;
      if (k) {
        var M = k.includes("Safari/") && !k.includes("Chrome/") && k.match(/Version\/(\d+\.?\d*\.?\d*)/) ? a(k.match(/Version\/(\d+\.?\d*\.?\d*)/)[1]) : h;
        if (M < 15e4) throw new Error(`This emscripten-generated code requires Safari v${c(15e4)} (detected v${M})`);
        var R = k.match(/Firefox\/(\d+(?:\.\d+)?)/) ? parseFloat(k.match(/Firefox\/(\d+(?:\.\d+)?)/)[1]) : h;
        if (R < 79) throw new Error(`This emscripten-generated code requires Firefox v79 (detected v${R})`);
        var $ = k.match(/Chrome\/(\d+(?:\.\d+)?)/) ? parseFloat(k.match(/Chrome\/(\d+(?:\.\d+)?)/)[1]) : h;
        if ($ < 85) throw new Error(`This emscripten-generated code requires Chrome v85 (detected v${$})`);
      }
    })();
    var t = n, r = !!globalThis.window, s = !!globalThis.WorkerGlobalScope, o = ((_b2 = (_a2 = globalThis.process) == null ? void 0 : _a2.versions) == null ? void 0 : _b2.node) && ((_c2 = globalThis.process) == null ? void 0 : _c2.type) != "renderer", l = !r && !o && !s;
    if (o) {
      const { createRequire: a } = await th(async () => {
        const { createRequire: c } = await import("./5TCgvSos.js").then((h) => h._);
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
      async function m(k) {
        typeof window == "object" ? window.encodeURIComponent(window.location.pathname.substring(0, window.location.pathname.lastIndexOf("/")) + "/") : typeof process > "u" && typeof location < "u" && encodeURIComponent(location.pathname.substring(0, location.pathname.lastIndexOf("/")) + "/");
        var M = "build/micropolisengine.data", R = "micropolisengine.data", $ = t.locateFile ? t.locateFile(R, "") : R, X = k.remote_package_size;
        async function Ae(Ne, at) {
          if (h) {
            var At = u("fs").readFileSync(Ne);
            return new Uint8Array(At).buffer;
          }
          t.dataFileDownloads || (t.dataFileDownloads = {});
          try {
            var Ht = await fetch(Ne);
          } catch (gr) {
            throw new Error(`Network Error: ${Ne}`, {
              e: gr
            });
          }
          if (!Ht.ok) throw new Error(`${Ht.status}: ${Ht.url}`);
          const Ut = [], Qt = Ht.headers, mn = Number(Qt.get("Content-Length") || at);
          let Ln = 0;
          t.setStatus && t.setStatus("Downloading data...");
          const Jn = Ht.body.getReader();
          for (; ; ) {
            var { done: yn, value: _s } = await Jn.read();
            if (yn) break;
            Ut.push(_s), Ln += _s.length, t.dataFileDownloads[Ne] = {
              loaded: Ln,
              total: mn
            };
            let gr = 0, Ki = 0;
            for (const Mu of Object.values(t.dataFileDownloads)) gr += Mu.loaded, Ki += Mu.total;
            t.setStatus && t.setStatus(`Downloading data... (${gr}/${Ki})`);
          }
          const Qs = new Uint8Array(Ut.map((gr) => gr.length).reduce((gr, Ki) => gr + Ki, 0));
          let Au = 0;
          for (const gr of Ut) Qs.set(gr, Au), Au += gr.length;
          return Qs.buffer;
        }
        var Fe, Ve = t.getPreloadedPackage && t.getPreloadedPackage($, X);
        Ve || (Fe = Ae($, X));
        async function je(Ne) {
          function at(Qt, mn) {
            if (!Qt) throw new Error(mn);
          }
          Ne.FS_createPath("/", "cities", true, true);
          for (var At of k.files) {
            var Ht = At.filename;
            Ne.addRunDependency(`fp ${Ht}`);
          }
          async function Ut(Qt) {
            at(Qt, "Loading data file failed."), at(Qt.constructor.name === ArrayBuffer.name, "bad input to processPackageData " + Qt.constructor.name);
            var mn = new Uint8Array(Qt);
            for (var Ln of k.files) {
              var Jn = Ln.filename, yn = mn.subarray(Ln.start, Ln.end);
              Ne.FS_createDataFile(Jn, null, yn, true, true, true), Ne.removeRunDependency(`fp ${Jn}`);
            }
            Ne.removeRunDependency("datafile_build/micropolisengine.data");
          }
          Ne.addRunDependency("datafile_build/micropolisengine.data"), Ne.preloadResults || (Ne.preloadResults = {}), Ne.preloadResults[M] = {
            fromCache: false
          }, Ve || (Ve = await Fe), Ut(Ve);
        }
        t.calledRun ? je(t) : (t.preRun || (t.preRun = []), t.preRun.push(je));
      }
      m({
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
    var _, E;
    if (o) {
      if (!(((_e4 = (_d2 = globalThis.process) == null ? void 0 : _d2.versions) == null ? void 0 : _e4.node) && ((_f2 = globalThis.process) == null ? void 0 : _f2.type) != "renderer")) throw new Error("not compiled for this environment (did you build to HTML and try to run it not on the web, or set ENVIRONMENT to something - like node - and run it someplace else - like on the web?)");
      var p = u("node:fs");
      v.startsWith("file:") && (g = u("node:path").dirname(u("node:url").fileURLToPath(v)) + "/"), E = (c) => {
        c = O(c) ? new URL(c) : c;
        var h = p.readFileSync(c);
        return P(Buffer.isBuffer(h)), h;
      }, _ = async (c, h = true) => {
        c = O(c) ? new URL(c) : c;
        var m = p.readFileSync(c, h ? void 0 : "utf8");
        return P(h ? Buffer.isBuffer(m) : typeof m == "string"), m;
      }, process.argv.length > 1 && process.argv[1].replace(/\\/g, "/"), process.argv.slice(2), f = (c, h) => {
        throw process.exitCode = c, h;
      };
    } else if (!l) if (r || s) {
      try {
        g = new URL(".", v).href;
      } catch {
      }
      if (!(globalThis.window || globalThis.WorkerGlobalScope)) throw new Error("not compiled for this environment (did you build to HTML and try to run it not on the web, or set ENVIRONMENT to something - like node - and run it someplace else - like on the web?)");
      s && (E = (a) => {
        var c = new XMLHttpRequest();
        return c.open("GET", a, false), c.responseType = "arraybuffer", c.send(null), new Uint8Array(c.response);
      }), _ = async (a) => {
        P(!O(a), "readAsync does not work with file:// URLs");
        var c = await fetch(a, {
          credentials: "same-origin"
        });
        if (c.ok) return c.arrayBuffer();
        throw new Error(c.status + " : " + c.url);
      };
    } else throw new Error("environment detection error");
    var A = console.log.bind(console), L = console.error.bind(console);
    P(!l, "shell environment detected but not enabled at build time.  Add `shell` to `-sENVIRONMENT` to enable.");
    var T;
    globalThis.WebAssembly || L("no native wasm support detected");
    var B = false;
    function P(a, c) {
      a || we("Assertion failed" + (c ? ": " + c : ""));
    }
    var O = (a) => a.startsWith("file://");
    function N() {
      var a = Aa();
      P((a & 3) == 0), a == 0 && (a += 4), Me[a >> 2] = 34821223, Me[a + 4 >> 2] = 2310721022, Me[0] = 1668509029;
    }
    function G() {
      if (!B) {
        var a = Aa();
        a == 0 && (a += 4);
        var c = Me[a >> 2], h = Me[a + 4 >> 2];
        (c != 34821223 || h != 2310721022) && we(`Stack overflow! Stack cookie has been overwritten at ${Te(a)}, expected hex dwords 0x89BACDFE and 0x2135467, but received ${Te(h)} ${Te(c)}`), Me[0] != 1668509029 && we("Runtime error: The application has corrupted its heap memory area (address zero)!");
      }
    }
    (() => {
      var a = new Int16Array(1), c = new Int8Array(a.buffer);
      a[0] = 25459, (c[0] !== 115 || c[1] !== 99) && we("Runtime error: expected the system to be little-endian! (Run with -sSUPPORT_BIG_ENDIAN to bypass)");
    })();
    function K(a) {
      Object.getOwnPropertyDescriptor(t, a) || Object.defineProperty(t, a, {
        configurable: true,
        set() {
          we(`Attempt to set \`Module.${a}\` after it has already been processed.  This can happen, for example, when code is injected via '--post-js' rather than '--pre-js'`);
        }
      });
    }
    function ke(a) {
      return () => P(false, `call to '${a}' via reference taken before Wasm module initialization`);
    }
    function Se(a) {
      Object.getOwnPropertyDescriptor(t, a) && we(`\`Module.${a}\` was supplied but \`${a}\` not included in INCOMING_MODULE_JS_API`);
    }
    function Ee(a) {
      return a === "FS_createPath" || a === "FS_createDataFile" || a === "FS_createPreloadedFile" || a === "FS_preloadFile" || a === "FS_unlink" || a === "addRunDependency" || a === "FS_createLazyFile" || a === "FS_createDevice" || a === "removeRunDependency";
    }
    function he(a) {
      _e3(a);
    }
    function _e3(a) {
      Object.getOwnPropertyDescriptor(t, a) || Object.defineProperty(t, a, {
        configurable: true,
        get() {
          var c = `'${a}' was not exported. add it to EXPORTED_RUNTIME_METHODS (see the Emscripten FAQ)`;
          Ee(a) && (c += ". Alternatively, forcing filesystem support (-sFORCE_FILESYSTEM) can export this for you"), we(c);
        }
      });
    }
    var D, V, ue = false;
    function H() {
      var a = Xi.buffer;
      Oe = new Int8Array(a), fe = new Int16Array(a), Qe = new Uint8Array(a), t.HEAPU16 = Xe = new Uint16Array(a), te = new Int32Array(a), Me = new Uint32Array(a), lt = new Float32Array(a), Je = new Float64Array(a), De = new BigInt64Array(a), xt = new BigUint64Array(a);
    }
    P(globalThis.Int32Array && globalThis.Float64Array && Int32Array.prototype.subarray && Int32Array.prototype.set, "JS engine does not provide full typed array support");
    function se() {
      if (t.preRun) for (typeof t.preRun == "function" && (t.preRun = [
        t.preRun
      ]); t.preRun.length; ) Y(t.preRun.shift());
      K("preRun"), ct(me);
    }
    function ve() {
      P(!ue), ue = true, G(), !t.noFSInit && !b.initialized && b.init(), ks.__wasm_call_ctors(), b.ignorePermissions = false;
    }
    function ie() {
      if (G(), t.postRun) for (typeof t.postRun == "function" && (t.postRun = [
        t.postRun
      ]); t.postRun.length; ) Gt(t.postRun.shift());
      K("postRun"), ct(an);
    }
    function we(a) {
      var _a3;
      (_a3 = t.onAbort) == null ? void 0 : _a3.call(t, a), a = `Aborted(${a})`, L(a), B = true;
      var c = new WebAssembly.RuntimeError(a);
      throw V == null ? void 0 : V(c), c;
    }
    function Q(a, c) {
      return (...h) => {
        P(ue, `native function \`${a}\` called before runtime initialization`);
        var m = ks[a];
        return P(m, `exported native function \`${a}\` not found`), P(h.length <= c, `native function \`${a}\` called with ${h.length} args but expects ${c}`), m(...h);
      };
    }
    var de;
    function ye() {
      return t.locateFile ? y("micropolisengine.wasm") : new URL("" + new URL("../assets/micropolisengine.B441rtZA.wasm", import.meta.url).href, import.meta.url).href;
    }
    function U(a) {
      if (a == de && T) return new Uint8Array(T);
      if (E) return E(a);
      throw "both async and sync fetching of the wasm failed";
    }
    async function q(a) {
      if (!T) try {
        var c = await _(a);
        return new Uint8Array(c);
      } catch {
      }
      return U(a);
    }
    async function Pe(a, c) {
      try {
        var h = await q(a), m = await WebAssembly.instantiate(h, c);
        return m;
      } catch (k) {
        L(`failed to asynchronously prepare wasm: ${k}`), O(a) && L(`warning: Loading from a file URI (${a}) is not supported in most browsers. See https://emscripten.org/docs/getting_started/FAQ.html#how-do-i-run-a-local-webserver-for-testing-why-does-my-program-stall-in-downloading-or-preparing`), we(k);
      }
    }
    async function Be(a, c, h) {
      if (!a && !o) try {
        var m = fetch(c, {
          credentials: "same-origin"
        }), k = await WebAssembly.instantiateStreaming(m, h);
        return k;
      } catch (M) {
        L(`wasm streaming compile failed: ${M}`), L("falling back to ArrayBuffer instantiation");
      }
      return Pe(c, h);
    }
    function He() {
      var a = {
        env: Tu,
        wasi_snapshot_preview1: Tu
      };
      return a;
    }
    async function oe() {
      function a(R, $) {
        return ks = R.exports, Fm(ks), H(), ks;
      }
      var c = t;
      function h(R) {
        return P(t === c, "the Module object should not be replaced during async compilation - perhaps the order of HTML elements is wrong?"), c = null, a(R.instance);
      }
      var m = He();
      if (t.instantiateWasm) return new Promise((R, $) => {
        try {
          t.instantiateWasm(m, (X, Ae) => {
            R(a(X, Ae));
          });
        } catch (X) {
          L(`Module.instantiateWasm callback failed with error: ${X}`), $(X);
        }
      });
      de ?? (de = ye());
      var k = await Be(T, de, m), M = h(k);
      return M;
    }
    class W {
      constructor(c) {
        __publicField(this, "name", "ExitStatus");
        this.message = `Program terminated with exit(${c})`, this.status = c;
      }
    }
    var fe, te, De, Oe, lt, Je, Xe, Me, xt, Qe, ct = (a) => {
      for (; a.length > 0; ) a.shift()(t);
    }, an = [], Gt = (a) => an.push(a), me = [], Y = (a) => me.push(a), ge = true;
    function Te(a) {
      return P(typeof a == "number", `ptrToString expects a number, got ${typeof a}`), a >>>= 0, "0x" + a.toString(16).padStart(8, "0");
    }
    var Ue = (a) => {
      Ue.shown || (Ue.shown = {}), Ue.shown[a] || (Ue.shown[a] = 1, o && (a = "warning: " + a), L(a));
    }, Ke = globalThis.TextDecoder && new TextDecoder(), Re = (a, c, h, m) => {
      var k = c + h;
      if (m) return k;
      for (; a[c] && !(c >= k); ) ++c;
      return c;
    }, Ce = (a, c = 0, h, m) => {
      var k = Re(a, c, h, m);
      if (k - c > 16 && a.buffer && Ke) return Ke.decode(a.subarray(c, k));
      for (var M = ""; c < k; ) {
        var R = a[c++];
        if (!(R & 128)) {
          M += String.fromCharCode(R);
          continue;
        }
        var $ = a[c++] & 63;
        if ((R & 224) == 192) {
          M += String.fromCharCode((R & 31) << 6 | $);
          continue;
        }
        var X = a[c++] & 63;
        if ((R & 240) == 224 ? R = (R & 15) << 12 | $ << 6 | X : ((R & 248) != 240 && Ue(`Invalid UTF-8 leading byte ${Te(R)} encountered when deserializing a UTF-8 string in wasm memory to a JS string!`), R = (R & 7) << 18 | $ << 12 | X << 6 | a[c++] & 63), R < 65536) M += String.fromCharCode(R);
        else {
          var Ae = R - 65536;
          M += String.fromCharCode(55296 | Ae >> 10, 56320 | Ae & 1023);
        }
      }
      return M;
    }, rt = (a, c, h) => (P(typeof a == "number", `UTF8ToString expects a number (got ${typeof a})`), a ? Ce(Qe, a, c, h) : ""), Tt = (a, c, h, m) => we(`Assertion failed: ${rt(a)}, at: ` + [
      c ? rt(c) : "unknown filename",
      h,
      m ? rt(m) : "unknown function"
    ]);
    class hn {
      constructor(c) {
        this.excPtr = c, this.ptr = c - 24;
      }
      set_type(c) {
        Me[this.ptr + 4 >> 2] = c;
      }
      get_type() {
        return Me[this.ptr + 4 >> 2];
      }
      set_destructor(c) {
        Me[this.ptr + 8 >> 2] = c;
      }
      get_destructor() {
        return Me[this.ptr + 8 >> 2];
      }
      set_caught(c) {
        c = c ? 1 : 0, Oe[this.ptr + 12] = c;
      }
      get_caught() {
        return Oe[this.ptr + 12] != 0;
      }
      set_rethrown(c) {
        c = c ? 1 : 0, Oe[this.ptr + 13] = c;
      }
      get_rethrown() {
        return Oe[this.ptr + 13] != 0;
      }
      init(c, h) {
        this.set_adjusted_ptr(0), this.set_type(c), this.set_destructor(h);
      }
      set_adjusted_ptr(c) {
        Me[this.ptr + 16 >> 2] = c;
      }
      get_adjusted_ptr() {
        return Me[this.ptr + 16 >> 2];
      }
    }
    var qt = (a, c, h) => {
      var m = new hn(a);
      m.init(c, h), P(false, "Exception thrown, but exception catching is not enabled. Compile with -sNO_DISABLE_EXCEPTION_CATCHING or -sEXCEPTION_CATCHING_ALLOWED=[..] to catch.");
    }, Ot = () => {
      P(vt.varargs != null);
      var a = te[+vt.varargs >> 2];
      return vt.varargs += 4, a;
    }, $t = Ot, ut = {
      isAbs: (a) => a.charAt(0) === "/",
      splitPath: (a) => {
        var c = /^(\/?|)([\s\S]*?)((?:\.{1,2}|[^\/]+?|)(\.[^.\/]*|))(?:[\/]*)$/;
        return c.exec(a).slice(1);
      },
      normalizeArray: (a, c) => {
        for (var h = 0, m = a.length - 1; m >= 0; m--) {
          var k = a[m];
          k === "." ? a.splice(m, 1) : k === ".." ? (a.splice(m, 1), h++) : h && (a.splice(m, 1), h--);
        }
        if (c) for (; h; h--) a.unshift("..");
        return a;
      },
      normalize: (a) => {
        var c = ut.isAbs(a), h = a.slice(-1) === "/";
        return a = ut.normalizeArray(a.split("/").filter((m) => !!m), !c).join("/"), !a && !c && (a = "."), a && h && (a += "/"), (c ? "/" : "") + a;
      },
      dirname: (a) => {
        var c = ut.splitPath(a), h = c[0], m = c[1];
        return !h && !m ? "." : (m && (m = m.slice(0, -1)), h + m);
      },
      basename: (a) => a && a.match(/([^\/]+|\/)\/*$/)[1],
      join: (...a) => ut.normalize(a.join("/")),
      join2: (a, c) => ut.normalize(a + "/" + c)
    }, tn = () => {
      if (o) {
        var a = u("node:crypto");
        return (c) => a.randomFillSync(c);
      }
      return (c) => (crypto.getRandomValues(c), 0);
    }, nn = (a) => (nn = tn())(a), ln = {
      resolve: (...a) => {
        for (var c = "", h = false, m = a.length - 1; m >= -1 && !h; m--) {
          var k = m >= 0 ? a[m] : b.cwd();
          if (typeof k != "string") throw new TypeError("Arguments to path.resolve must be strings");
          if (!k) return "";
          c = k + "/" + c, h = ut.isAbs(k);
        }
        return c = ut.normalizeArray(c.split("/").filter((M) => !!M), !h).join("/"), (h ? "/" : "") + c || ".";
      },
      relative: (a, c) => {
        a = ln.resolve(a).slice(1), c = ln.resolve(c).slice(1);
        function h(Ae) {
          for (var Fe = 0; Fe < Ae.length && Ae[Fe] === ""; Fe++) ;
          for (var Ve = Ae.length - 1; Ve >= 0 && Ae[Ve] === ""; Ve--) ;
          return Fe > Ve ? [] : Ae.slice(Fe, Ve - Fe + 1);
        }
        for (var m = h(a.split("/")), k = h(c.split("/")), M = Math.min(m.length, k.length), R = M, $ = 0; $ < M; $++) if (m[$] !== k[$]) {
          R = $;
          break;
        }
        for (var X = [], $ = R; $ < m.length; $++) X.push("..");
        return X = X.concat(k.slice(R)), X.join("/");
      }
    }, it = [], bt = (a) => {
      for (var c = 0, h = 0; h < a.length; ++h) {
        var m = a.charCodeAt(h);
        m <= 127 ? c++ : m <= 2047 ? c += 2 : m >= 55296 && m <= 57343 ? (c += 4, ++h) : c += 3;
      }
      return c;
    }, Tn = (a, c, h, m) => {
      if (P(typeof a == "string", `stringToUTF8Array expects a string (got ${typeof a})`), !(m > 0)) return 0;
      for (var k = h, M = h + m - 1, R = 0; R < a.length; ++R) {
        var $ = a.codePointAt(R);
        if ($ <= 127) {
          if (h >= M) break;
          c[h++] = $;
        } else if ($ <= 2047) {
          if (h + 1 >= M) break;
          c[h++] = 192 | $ >> 6, c[h++] = 128 | $ & 63;
        } else if ($ <= 65535) {
          if (h + 2 >= M) break;
          c[h++] = 224 | $ >> 12, c[h++] = 128 | $ >> 6 & 63, c[h++] = 128 | $ & 63;
        } else {
          if (h + 3 >= M) break;
          $ > 1114111 && Ue(`Invalid Unicode code point ${Te($)} encountered when serializing a JS string to a UTF-8 string in wasm memory! (Valid unicode code points should be in range 0-0x10FFFF).`), c[h++] = 240 | $ >> 18, c[h++] = 128 | $ >> 12 & 63, c[h++] = 128 | $ >> 6 & 63, c[h++] = 128 | $ & 63, R++;
        }
      }
      return c[h] = 0, h - k;
    }, kn = (a, c, h) => {
      var m = bt(a) + 1, k = new Array(m), M = Tn(a, k, 0, k.length);
      return k.length = M, k;
    }, Nn = () => {
      var _a3;
      if (!it.length) {
        var a = null;
        if (o) {
          var c = 256, h = Buffer.alloc(c), m = 0, k = process.stdin.fd;
          try {
            m = p.readSync(k, h, 0, c);
          } catch (M) {
            if (M.toString().includes("EOF")) m = 0;
            else throw M;
          }
          m > 0 && (a = h.slice(0, m).toString("utf-8"));
        } else ((_a3 = globalThis.window) == null ? void 0 : _a3.prompt) && (a = window.prompt("Input: "), a !== null && (a += `
`));
        if (!a) return null;
        it = kn(a);
      }
      return it.shift();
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
        read(a, c, h, m, k) {
          if (!a.tty || !a.tty.ops.get_char) throw new b.ErrnoError(60);
          for (var M = 0, R = 0; R < m; R++) {
            var $;
            try {
              $ = a.tty.ops.get_char(a.tty);
            } catch {
              throw new b.ErrnoError(29);
            }
            if ($ === void 0 && M === 0) throw new b.ErrnoError(6);
            if ($ == null) break;
            M++, c[h + R] = $;
          }
          return M && (a.node.atime = Date.now()), M;
        },
        write(a, c, h, m, k) {
          if (!a.tty || !a.tty.ops.put_char) throw new b.ErrnoError(60);
          try {
            for (var M = 0; M < m; M++) a.tty.ops.put_char(a.tty, c[h + M]);
          } catch {
            throw new b.ErrnoError(29);
          }
          return m && (a.node.mtime = a.node.ctime = Date.now()), M;
        }
      },
      default_tty_ops: {
        get_char(a) {
          return Nn();
        },
        put_char(a, c) {
          c === null || c === 10 ? (A(Ce(a.output)), a.output = []) : c != 0 && a.output.push(c);
        },
        fsync(a) {
          var _a3;
          ((_a3 = a.output) == null ? void 0 : _a3.length) > 0 && (A(Ce(a.output)), a.output = []);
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
          c === null || c === 10 ? (L(Ce(a.output)), a.output = []) : c != 0 && a.output.push(c);
        },
        fsync(a) {
          var _a3;
          ((_a3 = a.output) == null ? void 0 : _a3.length) > 0 && (L(Ce(a.output)), a.output = []);
        }
      }
    }, Vn = (a) => {
      we("internal error: mmapAlloc called but `emscripten_builtin_memalign` native symbol not exported");
    }, Ye = {
      ops_table: null,
      mount(a) {
        return Ye.createNode(null, "/", 16895, 0);
      },
      createNode(a, c, h, m) {
        if (b.isBlkdev(h) || b.isFIFO(h)) throw new b.ErrnoError(63);
        Ye.ops_table || (Ye.ops_table = {
          dir: {
            node: {
              getattr: Ye.node_ops.getattr,
              setattr: Ye.node_ops.setattr,
              lookup: Ye.node_ops.lookup,
              mknod: Ye.node_ops.mknod,
              rename: Ye.node_ops.rename,
              unlink: Ye.node_ops.unlink,
              rmdir: Ye.node_ops.rmdir,
              readdir: Ye.node_ops.readdir,
              symlink: Ye.node_ops.symlink
            },
            stream: {
              llseek: Ye.stream_ops.llseek
            }
          },
          file: {
            node: {
              getattr: Ye.node_ops.getattr,
              setattr: Ye.node_ops.setattr
            },
            stream: {
              llseek: Ye.stream_ops.llseek,
              read: Ye.stream_ops.read,
              write: Ye.stream_ops.write,
              mmap: Ye.stream_ops.mmap,
              msync: Ye.stream_ops.msync
            }
          },
          link: {
            node: {
              getattr: Ye.node_ops.getattr,
              setattr: Ye.node_ops.setattr,
              readlink: Ye.node_ops.readlink
            },
            stream: {}
          },
          chrdev: {
            node: {
              getattr: Ye.node_ops.getattr,
              setattr: Ye.node_ops.setattr
            },
            stream: b.chrdev_stream_ops
          }
        });
        var k = b.createNode(a, c, h, m);
        return b.isDir(k.mode) ? (k.node_ops = Ye.ops_table.dir.node, k.stream_ops = Ye.ops_table.dir.stream, k.contents = {}) : b.isFile(k.mode) ? (k.node_ops = Ye.ops_table.file.node, k.stream_ops = Ye.ops_table.file.stream, k.usedBytes = 0, k.contents = Ye.emptyFileContents ?? (Ye.emptyFileContents = new Uint8Array(0))) : b.isLink(k.mode) ? (k.node_ops = Ye.ops_table.link.node, k.stream_ops = Ye.ops_table.link.stream) : b.isChrdev(k.mode) && (k.node_ops = Ye.ops_table.chrdev.node, k.stream_ops = Ye.ops_table.chrdev.stream), k.atime = k.mtime = k.ctime = Date.now(), a && (a.contents[c] = k, a.atime = a.mtime = a.ctime = k.atime), k;
      },
      getFileDataAsTypedArray(a) {
        return P(b.isFile(a.mode), "getFileDataAsTypedArray called on non-file"), a.contents.subarray(0, a.usedBytes);
      },
      expandFileStorage(a, c) {
        var h = a.contents.length;
        if (!(h >= c)) {
          var m = 1024 * 1024;
          c = Math.max(c, h * (h < m ? 2 : 1.125) >>> 0), h && (c = Math.max(c, 256));
          var k = Ye.getFileDataAsTypedArray(a);
          a.contents = new Uint8Array(c), a.contents.set(k);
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
          c.size !== void 0 && Ye.resizeFileStorage(a, c.size);
        },
        lookup(a, c) {
          throw new b.ErrnoError(44);
        },
        mknod(a, c, h, m) {
          return Ye.createNode(a, c, h, m);
        },
        rename(a, c, h) {
          var m;
          try {
            m = b.lookupNode(c, h);
          } catch {
          }
          if (m) {
            if (b.isDir(a.mode)) for (var k in m.contents) throw new b.ErrnoError(55);
            b.hashRemoveNode(m);
          }
          delete a.parent.contents[a.name], c.contents[h] = a, a.name = h, c.ctime = c.mtime = a.parent.ctime = a.parent.mtime = Date.now();
        },
        unlink(a, c) {
          delete a.contents[c], a.ctime = a.mtime = Date.now();
        },
        rmdir(a, c) {
          var h = b.lookupNode(a, c);
          for (var m in h.contents) throw new b.ErrnoError(55);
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
          var m = Ye.createNode(a, c, 41471, 0);
          return m.link = h, m;
        },
        readlink(a) {
          if (!b.isLink(a.mode)) throw new b.ErrnoError(28);
          return a.link;
        }
      },
      stream_ops: {
        read(a, c, h, m, k) {
          var M = a.node.contents;
          if (k >= a.node.usedBytes) return 0;
          var R = Math.min(a.node.usedBytes - k, m);
          return P(R >= 0), c.set(M.subarray(k, k + R), h), R;
        },
        write(a, c, h, m, k, M) {
          if (P(c.subarray, "FS.write expects a TypedArray"), c.buffer === Oe.buffer && (M = false), !m) return 0;
          var R = a.node;
          return R.mtime = R.ctime = Date.now(), M ? (P(k === 0, "canOwn must imply no weird position inside the file"), R.contents = c.subarray(h, h + m), R.usedBytes = m) : R.usedBytes === 0 && k === 0 ? (R.contents = c.slice(h, h + m), R.usedBytes = m) : (Ye.expandFileStorage(R, k + m), R.contents.set(c.subarray(h, h + m), k), R.usedBytes = Math.max(R.usedBytes, k + m)), m;
        },
        llseek(a, c, h) {
          var m = c;
          if (h === 1 ? m += a.position : h === 2 && b.isFile(a.node.mode) && (m += a.node.usedBytes), m < 0) throw new b.ErrnoError(28);
          return m;
        },
        mmap(a, c, h, m, k) {
          if (!b.isFile(a.node.mode)) throw new b.ErrnoError(43);
          var M, R, $ = a.node.contents;
          if (!(k & 2) && $.buffer === Oe.buffer) R = false, M = $.byteOffset;
          else {
            if (R = true, M = Vn(), !M) throw new b.ErrnoError(48);
            $ && ((h > 0 || h + c < $.length) && ($.subarray ? $ = $.subarray(h, h + c) : $ = Array.prototype.slice.call($, h, h + c)), Oe.set($, M));
          }
          return {
            ptr: M,
            allocated: R
          };
        },
        msync(a, c, h, m, k) {
          return Ye.stream_ops.write(a, c, 0, m, h, false), 0;
        }
      }
    }, Rn = (a) => {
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
    }, $n = (a) => (typeof a == "string" && (a = kn(a)), a.subarray || (a = new Uint8Array(a)), a), Yt = (a, c) => {
      var h = 0;
      return a && (h |= 365), c && (h |= 146), h;
    }, Cn = (a) => rt(Su(a)), Xn = {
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
    }, Kn = async (a) => {
      var c = await _(a);
      return P(c, `Loading data file "${a}" failed (no arrayBuffer).`), new Uint8Array(c);
    }, nr = (...a) => b.createDataFile(...a), I = (a) => {
      for (var c = a; ; ) {
        if (!$e[a]) return a;
        a = c + Math.random();
      }
    }, j = 0, xe = null, $e = {}, We = null, qe = (a) => {
      var _a3;
      if (j--, (_a3 = t.monitorRunDependencies) == null ? void 0 : _a3.call(t, j), P(a, "removeRunDependency requires an ID"), P($e[a]), delete $e[a], j == 0 && (We !== null && (clearInterval(We), We = null), xe)) {
        var c = xe;
        xe = null, c();
      }
    }, et = (a) => {
      var _a3, _b3;
      j++, (_a3 = t.monitorRunDependencies) == null ? void 0 : _a3.call(t, j), P(a, "addRunDependency requires an ID"), P(!$e[a]), $e[a] = 1, We === null && globalThis.setInterval && (We = setInterval(() => {
        if (B) {
          clearInterval(We), We = null;
          return;
        }
        var c = false;
        for (var h in $e) c || (c = true, L("still waiting on run dependencies:")), L(`dependency: ${h}`);
        c && L("(end of list)");
      }, 1e4), (_b3 = We.unref) == null ? void 0 : _b3.call(We));
    }, st = [], Et = async (a, c) => {
      typeof Browser < "u" && Browser.init();
      for (var h of st) if (h.canHandle(c)) return P(h.handle.constructor.name === "AsyncFunction", "Filesystem plugin handlers must be async functions (See #24914)"), h.handle(a, c);
      return a;
    }, ht = async (a, c, h, m, k, M, R, $) => {
      var X = c ? ln.resolve(ut.join2(a, c)) : a, Ae = I(`cp ${X}`);
      et(Ae);
      try {
        var Fe = h;
        typeof h == "string" && (Fe = await Kn(h)), Fe = await Et(Fe, X), $ == null ? void 0 : $(), M || nr(a, c, Fe, m, k, R);
      } finally {
        qe(Ae);
      }
    }, Bt = (a, c, h, m, k, M, R, $, X, Ae) => {
      ht(a, c, h, m, k, $, X, Ae).then(M).catch(R);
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
          super(ue ? Cn(a) : "");
          __publicField(this, "name", "ErrnoError");
          this.errno = a;
          for (var c in Xn) if (Xn[c] === a) {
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
        constructor(a, c, h, m) {
          __publicField(this, "node_ops", {});
          __publicField(this, "stream_ops", {});
          __publicField(this, "readMode", 365);
          __publicField(this, "writeMode", 146);
          __publicField(this, "mounted", null);
          a || (a = this), this.parent = a, this.mount = a.mount, this.id = b.nextInode++, this.name = c, this.mode = h, this.rdev = m, this.atime = this.mtime = this.ctime = Date.now();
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
        c.follow_mount ?? (c.follow_mount = true), ut.isAbs(a) || (a = b.cwd() + "/" + a);
        e: for (var h = 0; h < 40; h++) {
          for (var m = a.split("/").filter((Ae) => !!Ae), k = b.root, M = "/", R = 0; R < m.length; R++) {
            var $ = R === m.length - 1;
            if ($ && c.parent) break;
            if (m[R] !== ".") {
              if (m[R] === "..") {
                if (M = ut.dirname(M), b.isRoot(k)) {
                  a = M + "/" + m.slice(R + 1).join("/"), h--;
                  continue e;
                } else k = k.parent;
                continue;
              }
              M = ut.join2(M, m[R]);
              try {
                k = b.lookupNode(k, m[R]);
              } catch (Ae) {
                if ((Ae == null ? void 0 : Ae.errno) === 44 && $ && c.noent_okay) return {
                  path: M
                };
                throw Ae;
              }
              if (b.isMountpoint(k) && (!$ || c.follow_mount) && (k = k.mounted.root), b.isLink(k.mode) && (!$ || c.follow)) {
                if (!k.node_ops.readlink) throw new b.ErrnoError(52);
                var X = k.node_ops.readlink(k);
                ut.isAbs(X) || (X = ut.dirname(M) + "/" + X), a = X + "/" + m.slice(R + 1).join("/");
                continue e;
              }
            }
          }
          return {
            path: M,
            node: k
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
        for (var h = 0, m = 0; m < c.length; m++) h = (h << 5) - h + c.charCodeAt(m) | 0;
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
        for (var m = b.hashName(a.id, c), k = b.nameTable[m]; k; k = k.name_next) {
          var M = k.name;
          if (k.parent.id === a.id && M === c) return k;
        }
        return b.lookup(a, c);
      },
      createNode(a, c, h, m) {
        P(typeof a == "object");
        var k = new b.FSNode(a, c, h, m);
        return b.hashAddNode(k), k;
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
        var m;
        try {
          m = b.lookupNode(a, c);
        } catch (M) {
          return M.errno;
        }
        var k = b.nodePermissions(a, "wx");
        if (k) return k;
        if (h) {
          if (!b.isDir(m.mode)) return 54;
          if (b.isRoot(m) || b.getPath(m) === b.cwd()) return 10;
        } else if (b.isDir(m.mode)) return 31;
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
        return P(c >= -1), a = Object.assign(new b.FSStream(), a), c == -1 && (c = b.nextfd()), a.fd = c, b.streams[c] = a, a;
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
        var m = a == null ? void 0 : a.stream_ops.setattr, k = m ? a : c;
        m ?? (m = c.node_ops.setattr), b.checkOpExists(m, 63), m(k, h);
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
          var m = h.pop();
          c.push(m), h.push(...m.mounts);
        }
        return c;
      },
      syncfs(a, c) {
        typeof a == "function" && (c = a, a = false), b.syncFSRequests++, b.syncFSRequests > 1 && L(`warning: ${b.syncFSRequests} FS.syncfs operations in flight at once, probably just doing extra work`);
        var h = b.getMounts(b.root.mount), m = 0;
        function k($) {
          return P(b.syncFSRequests > 0), b.syncFSRequests--, c($);
        }
        function M($) {
          if ($) return M.errored ? void 0 : (M.errored = true, k($));
          ++m >= h.length && k(null);
        }
        for (var R of h) R.type.syncfs ? R.type.syncfs(R, a, M) : M(null);
      },
      mount(a, c, h) {
        if (typeof a == "string") throw a;
        var m = h === "/", k = !h, M;
        if (m && b.root) throw new b.ErrnoError(10);
        if (!m && !k) {
          var R = b.lookupPath(h, {
            follow_mount: false
          });
          if (h = R.path, M = R.node, b.isMountpoint(M)) throw new b.ErrnoError(10);
          if (!b.isDir(M.mode)) throw new b.ErrnoError(54);
        }
        var $ = {
          type: a,
          opts: c,
          mountpoint: h,
          mounts: []
        }, X = a.mount($);
        return X.mount = $, $.root = X, m ? b.root = X : M && (M.mounted = $, M.mount && M.mount.mounts.push($)), X;
      },
      unmount(a) {
        var c = b.lookupPath(a, {
          follow_mount: false
        });
        if (!b.isMountpoint(c.node)) throw new b.ErrnoError(28);
        var h = c.node, m = h.mounted, k = b.getMounts(m);
        for (var [M, R] of Object.entries(b.nameTable)) for (; R; ) {
          var $ = R.name_next;
          k.includes(R.mount) && b.destroyNode(R), R = $;
        }
        h.mounted = null;
        var X = h.mount.mounts.indexOf(m);
        P(X !== -1), h.mount.mounts.splice(X, 1);
      },
      lookup(a, c) {
        return a.node_ops.lookup(a, c);
      },
      mknod(a, c, h) {
        var m = b.lookupPath(a, {
          parent: true
        }), k = m.node, M = ut.basename(a);
        if (!M) throw new b.ErrnoError(28);
        if (M === "." || M === "..") throw new b.ErrnoError(20);
        var R = b.mayCreate(k, M);
        if (R) throw new b.ErrnoError(R);
        if (!k.node_ops.mknod) throw new b.ErrnoError(63);
        return k.node_ops.mknod(k, M, c, h);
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
        var h = a.split("/"), m = "";
        for (var k of h) if (k) {
          (m || ut.isAbs(a)) && (m += "/"), m += k;
          try {
            b.mkdir(m, c);
          } catch (M) {
            if (M.errno != 20) throw M;
          }
        }
      },
      mkdev(a, c, h) {
        return typeof h > "u" && (h = c, c = 438), c |= 8192, b.mknod(a, c, h);
      },
      symlink(a, c) {
        if (!ln.resolve(a)) throw new b.ErrnoError(44);
        var h = b.lookupPath(c, {
          parent: true
        }), m = h.node;
        if (!m) throw new b.ErrnoError(44);
        var k = ut.basename(c), M = b.mayCreate(m, k);
        if (M) throw new b.ErrnoError(M);
        if (!m.node_ops.symlink) throw new b.ErrnoError(63);
        return m.node_ops.symlink(m, k, a);
      },
      rename(a, c) {
        var h = ut.dirname(a), m = ut.dirname(c), k = ut.basename(a), M = ut.basename(c), R, $, X;
        if (R = b.lookupPath(a, {
          parent: true
        }), $ = R.node, R = b.lookupPath(c, {
          parent: true
        }), X = R.node, !$ || !X) throw new b.ErrnoError(44);
        if ($.mount !== X.mount) throw new b.ErrnoError(75);
        var Ae = b.lookupNode($, k), Fe = ln.relative(a, m);
        if (Fe.charAt(0) !== ".") throw new b.ErrnoError(28);
        if (Fe = ln.relative(c, h), Fe.charAt(0) !== ".") throw new b.ErrnoError(55);
        var Ve;
        try {
          Ve = b.lookupNode(X, M);
        } catch {
        }
        if (Ae !== Ve) {
          var je = b.isDir(Ae.mode), Ne = b.mayDelete($, k, je);
          if (Ne) throw new b.ErrnoError(Ne);
          if (Ne = Ve ? b.mayDelete(X, M, je) : b.mayCreate(X, M), Ne) throw new b.ErrnoError(Ne);
          if (!$.node_ops.rename) throw new b.ErrnoError(63);
          if (b.isMountpoint(Ae) || Ve && b.isMountpoint(Ve)) throw new b.ErrnoError(10);
          if (X !== $ && (Ne = b.nodePermissions($, "w"), Ne)) throw new b.ErrnoError(Ne);
          b.hashRemoveNode(Ae);
          try {
            $.node_ops.rename(Ae, X, M), Ae.parent = X;
          } catch (at) {
            throw at;
          } finally {
            b.hashAddNode(Ae);
          }
        }
      },
      rmdir(a) {
        var c = b.lookupPath(a, {
          parent: true
        }), h = c.node, m = ut.basename(a), k = b.lookupNode(h, m), M = b.mayDelete(h, m, true);
        if (M) throw new b.ErrnoError(M);
        if (!h.node_ops.rmdir) throw new b.ErrnoError(63);
        if (b.isMountpoint(k)) throw new b.ErrnoError(10);
        h.node_ops.rmdir(h, m), b.destroyNode(k);
      },
      readdir(a) {
        var c = b.lookupPath(a, {
          follow: true
        }), h = c.node, m = b.checkOpExists(h.node_ops.readdir, 54);
        return m(h);
      },
      unlink(a) {
        var c = b.lookupPath(a, {
          parent: true
        }), h = c.node;
        if (!h) throw new b.ErrnoError(44);
        var m = ut.basename(a), k = b.lookupNode(h, m), M = b.mayDelete(h, m, false);
        if (M) throw new b.ErrnoError(M);
        if (!h.node_ops.unlink) throw new b.ErrnoError(63);
        if (b.isMountpoint(k)) throw new b.ErrnoError(10);
        h.node_ops.unlink(h, m), b.destroyNode(k);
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
        }), m = h.node, k = b.checkOpExists(m.node_ops.getattr, 63);
        return k(m);
      },
      fstat(a) {
        var c = b.getStreamChecked(a), h = c.node, m = c.stream_ops.getattr, k = m ? c : h;
        return m ?? (m = h.node_ops.getattr), b.checkOpExists(m, 63), m(k);
      },
      lstat(a) {
        return b.stat(a, true);
      },
      doChmod(a, c, h, m) {
        b.doSetAttr(a, c, {
          mode: h & 4095 | c.mode & -4096,
          ctime: Date.now(),
          dontFollow: m
        });
      },
      chmod(a, c, h) {
        var m;
        if (typeof a == "string") {
          var k = b.lookupPath(a, {
            follow: !h
          });
          m = k.node;
        } else m = a;
        b.doChmod(null, m, c, h);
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
      chown(a, c, h, m) {
        var k;
        if (typeof a == "string") {
          var M = b.lookupPath(a, {
            follow: !m
          });
          k = M.node;
        } else k = a;
        b.doChown(null, k, m);
      },
      lchown(a, c, h) {
        b.chown(a, c, h, true);
      },
      fchown(a, c, h) {
        var m = b.getStreamChecked(a);
        b.doChown(m, m.node, false);
      },
      doTruncate(a, c, h) {
        if (b.isDir(c.mode)) throw new b.ErrnoError(31);
        if (!b.isFile(c.mode)) throw new b.ErrnoError(28);
        var m = b.nodePermissions(c, "w");
        if (m) throw new b.ErrnoError(m);
        b.doSetAttr(a, c, {
          size: h,
          timestamp: Date.now()
        });
      },
      truncate(a, c) {
        if (c < 0) throw new b.ErrnoError(28);
        var h;
        if (typeof a == "string") {
          var m = b.lookupPath(a, {
            follow: true
          });
          h = m.node;
        } else h = a;
        b.doTruncate(null, h, c);
      },
      ftruncate(a, c) {
        var h = b.getStreamChecked(a);
        if (c < 0 || !(h.flags & 2097155)) throw new b.ErrnoError(28);
        b.doTruncate(h, h.node, c);
      },
      utime(a, c, h) {
        var m = b.lookupPath(a, {
          follow: true
        }), k = m.node, M = b.checkOpExists(k.node_ops.setattr, 63);
        M(k, {
          atime: c,
          mtime: h
        });
      },
      open(a, c, h = 438) {
        if (a === "") throw new b.ErrnoError(44);
        c = Rn(c), c & 64 ? h = h & 4095 | 32768 : h = 0;
        var m, k;
        if (typeof a == "object") m = a;
        else {
          k = a.endsWith("/");
          var M = b.lookupPath(a, {
            follow: !(c & 131072),
            noent_okay: true
          });
          m = M.node, a = M.path;
        }
        var R = false;
        if (c & 64) if (m) {
          if (c & 128) throw new b.ErrnoError(20);
        } else {
          if (k) throw new b.ErrnoError(31);
          m = b.mknod(a, h | 511, 0), R = true;
        }
        if (!m) throw new b.ErrnoError(44);
        if (b.isChrdev(m.mode) && (c &= -513), c & 65536 && !b.isDir(m.mode)) throw new b.ErrnoError(54);
        if (!R) {
          var $ = b.mayOpen(m, c);
          if ($) throw new b.ErrnoError($);
        }
        c & 512 && !R && b.truncate(m, 0), c &= -131713;
        var X = b.createStream({
          node: m,
          path: b.getPath(m),
          flags: c,
          seekable: true,
          position: 0,
          stream_ops: m.stream_ops,
          ungotten: [],
          error: false
        });
        return X.stream_ops.open && X.stream_ops.open(X), R && b.chmod(m, h & 511), X;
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
      read(a, c, h, m, k) {
        if (P(h >= 0), m < 0 || k < 0) throw new b.ErrnoError(28);
        if (b.isClosed(a)) throw new b.ErrnoError(8);
        if ((a.flags & 2097155) === 1) throw new b.ErrnoError(8);
        if (b.isDir(a.node.mode)) throw new b.ErrnoError(31);
        if (!a.stream_ops.read) throw new b.ErrnoError(28);
        var M = typeof k < "u";
        if (!M) k = a.position;
        else if (!a.seekable) throw new b.ErrnoError(70);
        var R = a.stream_ops.read(a, c, h, m, k);
        return M || (a.position += R), R;
      },
      write(a, c, h, m, k, M) {
        if (P(h >= 0), P(c.subarray, "FS.write expects a TypedArray"), m < 0 || k < 0) throw new b.ErrnoError(28);
        if (b.isClosed(a)) throw new b.ErrnoError(8);
        if (!(a.flags & 2097155)) throw new b.ErrnoError(8);
        if (b.isDir(a.node.mode)) throw new b.ErrnoError(31);
        if (!a.stream_ops.write) throw new b.ErrnoError(28);
        a.seekable && a.flags & 1024 && b.llseek(a, 0, 2);
        var R = typeof k < "u";
        if (!R) k = a.position;
        else if (!a.seekable) throw new b.ErrnoError(70);
        var $ = a.stream_ops.write(a, c, h, m, k, M);
        return R || (a.position += $), $;
      },
      mmap(a, c, h, m, k) {
        if (m & 2 && !(k & 2) && (a.flags & 2097155) !== 2) throw new b.ErrnoError(2);
        if ((a.flags & 2097155) === 1) throw new b.ErrnoError(2);
        if (!a.stream_ops.mmap) throw new b.ErrnoError(43);
        if (!c) throw new b.ErrnoError(28);
        return a.stream_ops.mmap(a, c, h, m, k);
      },
      msync(a, c, h, m, k) {
        return P(h >= 0), a.stream_ops.msync ? a.stream_ops.msync(a, c, h, m, k) : 0;
      },
      ioctl(a, c, h) {
        if (!a.stream_ops.ioctl) throw new b.ErrnoError(59);
        return a.stream_ops.ioctl(a, c, h);
      },
      readFile(a, c = {}) {
        c.flags = c.flags || 0, c.encoding = c.encoding || "binary", c.encoding !== "utf8" && c.encoding !== "binary" && we(`Invalid encoding type "${c.encoding}"`);
        var h = b.open(a, c.flags), m = b.stat(a), k = m.size, M = new Uint8Array(k);
        return b.read(h, M, 0, k, 0), c.encoding === "utf8" && (M = Ce(M)), b.close(h), M;
      },
      writeFile(a, c, h = {}) {
        h.flags = h.flags || 577;
        var m = b.open(a, h.flags, h.mode);
        c = $n(c), b.write(m, c, 0, c.byteLength, void 0, h.canOwn), b.close(m);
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
          write: (m, k, M, R, $) => R,
          llseek: () => 0
        }), b.mkdev("/dev/null", b.makedev(1, 3)), fn.register(b.makedev(5, 0), fn.default_tty_ops), fn.register(b.makedev(6, 0), fn.default_tty1_ops), b.mkdev("/dev/tty", b.makedev(5, 0)), b.mkdev("/dev/tty1", b.makedev(6, 0));
        var a = new Uint8Array(1024), c = 0, h = () => (c === 0 && (nn(a), c = a.byteLength), a[--c]);
        b.createDevice("/dev", "random", h), b.createDevice("/dev", "urandom", h), b.mkdir("/dev/shm"), b.mkdir("/dev/shm/tmp");
      },
      createSpecialDirectories() {
        b.mkdir("/proc");
        var a = b.mkdir("/proc/self");
        b.mkdir("/proc/self/fd"), b.mount({
          mount() {
            var c = b.createNode(a, "fd", 16895, 73);
            return c.stream_ops = {
              llseek: Ye.stream_ops.llseek
            }, c.node_ops = {
              lookup(h, m) {
                var k = +m, M = b.getStreamChecked(k), R = {
                  parent: null,
                  mount: {
                    mountpoint: "fake"
                  },
                  node_ops: {
                    readlink: () => M.path
                  },
                  id: k + 1
                };
                return R.parent = R, R;
              },
              readdir() {
                return Array.from(b.streams.entries()).filter(([h, m]) => m).map(([h, m]) => h.toString());
              }
            }, c;
          }
        }, {}, "/proc/self/fd");
      },
      createStandardStreams(a, c, h) {
        a ? b.createDevice("/dev", "stdin", a) : b.symlink("/dev/tty", "/dev/stdin"), c ? b.createDevice("/dev", "stdout", null, c) : b.symlink("/dev/tty", "/dev/stdout"), h ? b.createDevice("/dev", "stderr", null, h) : b.symlink("/dev/tty1", "/dev/stderr");
        var m = b.open("/dev/stdin", 0), k = b.open("/dev/stdout", 1), M = b.open("/dev/stderr", 1);
        P(m.fd === 0, `invalid handle for stdin (${m.fd})`), P(k.fd === 1, `invalid handle for stdout (${k.fd})`), P(M.fd === 2, `invalid handle for stderr (${M.fd})`);
      },
      staticInit() {
        b.nameTable = new Array(4096), b.mount(Ye, {}, "/"), b.createDefaultDirectories(), b.createDefaultDevices(), b.createSpecialDirectories(), b.filesystems = {
          MEMFS: Ye
        };
      },
      init(a, c, h) {
        P(!b.initialized, "FS.init was previously called. If you want to initialize later with custom parameters, remove any earlier calls (note that one is automatically added to the generated code)"), b.initialized = true, a ?? (a = t.stdin), c ?? (c = t.stdout), h ?? (h = t.stderr), b.createStandardStreams(a, c, h);
      },
      quit() {
        b.initialized = false, Ea(0);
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
        var m = {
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
          m.parentExists = true, m.parentPath = h.path, m.parentObject = h.node, m.name = ut.basename(a), h = b.lookupPath(a, {
            follow: !c
          }), m.exists = true, m.path = h.path, m.object = h.node, m.name = h.node.name, m.isRoot = h.path === "/";
        } catch (k) {
          m.error = k.errno;
        }
        return m;
      },
      createPath(a, c, h, m) {
        a = typeof a == "string" ? a : b.getPath(a);
        for (var k = c.split("/").reverse(); k.length; ) {
          var M = k.pop();
          if (M) {
            var R = ut.join2(a, M);
            try {
              b.mkdir(R);
            } catch ($) {
              if ($.errno != 20) throw $;
            }
            a = R;
          }
        }
        return R;
      },
      createFile(a, c, h, m, k) {
        var M = ut.join2(typeof a == "string" ? a : b.getPath(a), c), R = Yt(m, k);
        return b.create(M, R);
      },
      createDataFile(a, c, h, m, k, M) {
        var R = c;
        a && (a = typeof a == "string" ? a : b.getPath(a), R = c ? ut.join2(a, c) : a);
        var $ = Yt(m, k), X = b.create(R, $);
        if (h) {
          h = $n(h), b.chmod(X, $ | 146);
          var Ae = b.open(X, 577);
          b.write(Ae, h, 0, h.length, 0, M), b.close(Ae), b.chmod(X, $);
        }
      },
      createDevice(a, c, h, m) {
        var _a3;
        var k = ut.join2(typeof a == "string" ? a : b.getPath(a), c), M = Yt(!!h, !!m);
        (_a3 = b.createDevice).major ?? (_a3.major = 64);
        var R = b.makedev(b.createDevice.major++, 0);
        return b.registerDevice(R, {
          open($) {
            $.seekable = false;
          },
          close($) {
            var _a4;
            ((_a4 = m == null ? void 0 : m.buffer) == null ? void 0 : _a4.length) && m(10);
          },
          read($, X, Ae, Fe, Ve) {
            for (var je = 0, Ne = 0; Ne < Fe; Ne++) {
              var at;
              try {
                at = h();
              } catch {
                throw new b.ErrnoError(29);
              }
              if (at === void 0 && je === 0) throw new b.ErrnoError(6);
              if (at == null) break;
              je++, X[Ae + Ne] = at;
            }
            return je && ($.node.atime = Date.now()), je;
          },
          write($, X, Ae, Fe, Ve) {
            for (var je = 0; je < Fe; je++) try {
              m(X[Ae + je]);
            } catch {
              throw new b.ErrnoError(29);
            }
            return Fe && ($.node.mtime = $.node.ctime = Date.now()), je;
          }
        }), b.mkdev(k, M, R);
      },
      forceLoadFile(a) {
        if (a.isDevice || a.isFolder || a.link || a.contents) return true;
        if (globalThis.XMLHttpRequest) we("Lazy loading should have been performed (contents set) in createLazyFile, but it was not. Lazy loading only works in web workers. Use --embed-file or --preload-file in emcc on the main thread.");
        else try {
          a.contents = E(a.url);
        } catch {
          throw new b.ErrnoError(29);
        }
      },
      createLazyFile(a, c, h, m, k) {
        class M {
          constructor() {
            __publicField(this, "lengthKnown", false);
            __publicField(this, "chunks", []);
          }
          get(je) {
            if (!(je > this.length - 1 || je < 0)) {
              var Ne = je % this.chunkSize, at = je / this.chunkSize | 0;
              return this.getter(at)[Ne];
            }
          }
          setDataGetter(je) {
            this.getter = je;
          }
          cacheLength() {
            var je = new XMLHttpRequest();
            je.open("HEAD", h, false), je.send(null), je.status >= 200 && je.status < 300 || je.status === 304 || we("Couldn't load " + h + ". Status: " + je.status);
            var Ne = Number(je.getResponseHeader("Content-length")), at, At = (at = je.getResponseHeader("Accept-Ranges")) && at === "bytes", Ht = (at = je.getResponseHeader("Content-Encoding")) && at === "gzip", Ut = 1024 * 1024;
            At || (Ut = Ne);
            var Qt = (Ln, Jn) => {
              Ln > Jn && we("invalid range (" + Ln + ", " + Jn + ") or no bytes requested!"), Jn > Ne - 1 && we("only " + Ne + " bytes available! programmer error!");
              var yn = new XMLHttpRequest();
              return yn.open("GET", h, false), Ne !== Ut && yn.setRequestHeader("Range", "bytes=" + Ln + "-" + Jn), yn.responseType = "arraybuffer", yn.overrideMimeType && yn.overrideMimeType("text/plain; charset=x-user-defined"), yn.send(null), yn.status >= 200 && yn.status < 300 || yn.status === 304 || we("Couldn't load " + h + ". Status: " + yn.status), yn.response !== void 0 ? new Uint8Array(yn.response || []) : kn(yn.responseText || "");
            }, mn = this;
            mn.setDataGetter((Ln) => {
              var Jn = Ln * Ut, yn = (Ln + 1) * Ut - 1;
              return yn = Math.min(yn, Ne - 1), typeof mn.chunks[Ln] > "u" && (mn.chunks[Ln] = Qt(Jn, yn)), typeof mn.chunks[Ln] > "u" && we("doXHR failed!"), mn.chunks[Ln];
            }), (Ht || !Ne) && (Ut = Ne = 1, Ne = this.getter(0).length, Ut = Ne, A("LazyFiles on gzip forces download of the whole file when length is accessed")), this._length = Ne, this._chunkSize = Ut, this.lengthKnown = true;
          }
          get length() {
            return this.lengthKnown || this.cacheLength(), this._length;
          }
          get chunkSize() {
            return this.lengthKnown || this.cacheLength(), this._chunkSize;
          }
        }
        if (globalThis.XMLHttpRequest) {
          s || we("Cannot do synchronous binary XHRs outside webworkers in modern browsers. Use --embed-file or --preload-file in emcc");
          var R = new M(), $ = {
            isDevice: false,
            contents: R
          };
        } else var $ = {
          isDevice: false,
          url: h
        };
        var X = b.createFile(a, c, $, m, k);
        $.contents ? X.contents = $.contents : $.url && (X.contents = null, X.url = $.url), Object.defineProperties(X, {
          usedBytes: {
            get: function() {
              return this.contents.length;
            }
          }
        });
        var Ae = {};
        for (const [Ve, je] of Object.entries(X.stream_ops)) Ae[Ve] = (...Ne) => (b.forceLoadFile(X), je(...Ne));
        function Fe(Ve, je, Ne, at, At) {
          var Ht = Ve.node.contents;
          if (At >= Ht.length) return 0;
          var Ut = Math.min(Ht.length - At, at);
          if (P(Ut >= 0), Ht.slice) for (var Qt = 0; Qt < Ut; Qt++) je[Ne + Qt] = Ht[At + Qt];
          else for (var Qt = 0; Qt < Ut; Qt++) je[Ne + Qt] = Ht.get(At + Qt);
          return Ut;
        }
        return Ae.read = (Ve, je, Ne, at, At) => (b.forceLoadFile(X), Fe(Ve, je, Ne, at, At)), Ae.mmap = (Ve, je, Ne, at, At) => {
          b.forceLoadFile(X);
          var Ht = Vn();
          if (!Ht) throw new b.ErrnoError(48);
          return Fe(Ve, Oe, Ht, je, Ne), {
            ptr: Ht,
            allocated: true
          };
        }, X.stream_ops = Ae, X;
      }
    }, vt = {
      calculateAt(a, c, h) {
        if (ut.isAbs(c)) return c;
        var m;
        if (a === -100) m = b.cwd();
        else {
          var k = vt.getStreamFromFD(a);
          m = k.path;
        }
        if (c.length == 0) {
          if (!h) throw new b.ErrnoError(44);
          return m;
        }
        return m + "/" + c;
      },
      writeStat(a, c) {
        Me[a >> 2] = c.dev, Me[a + 4 >> 2] = c.mode, Me[a + 8 >> 2] = c.nlink, Me[a + 12 >> 2] = c.uid, Me[a + 16 >> 2] = c.gid, Me[a + 20 >> 2] = c.rdev, De[a + 24 >> 3] = BigInt(c.size), te[a + 32 >> 2] = 4096, te[a + 36 >> 2] = c.blocks;
        var h = c.atime.getTime(), m = c.mtime.getTime(), k = c.ctime.getTime();
        return De[a + 40 >> 3] = BigInt(Math.floor(h / 1e3)), Me[a + 48 >> 2] = h % 1e3 * 1e3 * 1e3, De[a + 56 >> 3] = BigInt(Math.floor(m / 1e3)), Me[a + 64 >> 2] = m % 1e3 * 1e3 * 1e3, De[a + 72 >> 3] = BigInt(Math.floor(k / 1e3)), Me[a + 80 >> 2] = k % 1e3 * 1e3 * 1e3, De[a + 88 >> 3] = BigInt(c.ino), 0;
      },
      writeStatFs(a, c) {
        Me[a + 4 >> 2] = c.bsize, Me[a + 60 >> 2] = c.bsize, De[a + 8 >> 3] = BigInt(c.blocks), De[a + 16 >> 3] = BigInt(c.bfree), De[a + 24 >> 3] = BigInt(c.bavail), De[a + 32 >> 3] = BigInt(c.files), De[a + 40 >> 3] = BigInt(c.ffree), Me[a + 48 >> 2] = c.fsid, Me[a + 64 >> 2] = c.flags, Me[a + 56 >> 2] = c.namelen;
      },
      doMsync(a, c, h, m, k) {
        if (!b.isFile(c.node.mode)) throw new b.ErrnoError(43);
        if (m & 2) return 0;
        var M = Qe.slice(a, a + h);
        b.msync(c, M, k, h, m);
      },
      getStreamFromFD(a) {
        var c = b.getStreamChecked(a);
        return c;
      },
      varargs: void 0,
      getStr(a) {
        var c = rt(a);
        return c;
      }
    };
    function Ge(a, c, h) {
      vt.varargs = h;
      try {
        var m = vt.getStreamFromFD(a);
        switch (c) {
          case 0: {
            var k = Ot();
            if (k < 0) return -28;
            for (; b.streams[k]; ) k++;
            var M;
            return M = b.dupStream(m, k), M.fd;
          }
          case 1:
          case 2:
            return 0;
          case 3:
            return m.flags;
          case 4: {
            var k = Ot();
            return m.flags |= k, 0;
          }
          case 12: {
            var k = $t(), R = 0;
            return fe[k + R >> 1] = 2, 0;
          }
          case 13:
          case 14:
            return 0;
        }
        return -28;
      } catch ($) {
        if (typeof b > "u" || $.name !== "ErrnoError") throw $;
        return -$.errno;
      }
    }
    function tt(a, c, h) {
      vt.varargs = h;
      try {
        var m = vt.getStreamFromFD(a);
        switch (c) {
          case 21509:
            return m.tty ? 0 : -59;
          case 21505: {
            if (!m.tty) return -59;
            if (m.tty.ops.ioctl_tcgets) {
              var k = m.tty.ops.ioctl_tcgets(m), M = $t();
              te[M >> 2] = k.c_iflag || 0, te[M + 4 >> 2] = k.c_oflag || 0, te[M + 8 >> 2] = k.c_cflag || 0, te[M + 12 >> 2] = k.c_lflag || 0;
              for (var R = 0; R < 32; R++) Oe[M + R + 17] = k.c_cc[R] || 0;
              return 0;
            }
            return 0;
          }
          case 21510:
          case 21511:
          case 21512:
            return m.tty ? 0 : -59;
          case 21506:
          case 21507:
          case 21508: {
            if (!m.tty) return -59;
            if (m.tty.ops.ioctl_tcsets) {
              for (var M = $t(), $ = te[M >> 2], X = te[M + 4 >> 2], Ae = te[M + 8 >> 2], Fe = te[M + 12 >> 2], Ve = [], R = 0; R < 32; R++) Ve.push(Oe[M + R + 17]);
              return m.tty.ops.ioctl_tcsets(m.tty, c, {
                c_iflag: $,
                c_oflag: X,
                c_cflag: Ae,
                c_lflag: Fe,
                c_cc: Ve
              });
            }
            return 0;
          }
          case 21519: {
            if (!m.tty) return -59;
            var M = $t();
            return te[M >> 2] = 0, 0;
          }
          case 21520:
            return m.tty ? -28 : -59;
          case 21537:
          case 21531: {
            var M = $t();
            return b.ioctl(m, c, M);
          }
          case 21523: {
            if (!m.tty) return -59;
            if (m.tty.ops.ioctl_tiocgwinsz) {
              var je = m.tty.ops.ioctl_tiocgwinsz(m.tty), M = $t();
              fe[M >> 1] = je[0], fe[M + 2 >> 1] = je[1];
            }
            return 0;
          }
          case 21524:
            return m.tty ? 0 : -59;
          case 21515:
            return m.tty ? 0 : -59;
          default:
            return -28;
        }
      } catch (Ne) {
        if (typeof b > "u" || Ne.name !== "ErrnoError") throw Ne;
        return -Ne.errno;
      }
    }
    function gt(a, c, h, m) {
      vt.varargs = m;
      try {
        c = vt.getStr(c), c = vt.calculateAt(a, c);
        var k = m ? Ot() : 0;
        return b.open(c, h, k).fd;
      } catch (M) {
        if (typeof b > "u" || M.name !== "ErrnoError") throw M;
        return -M.errno;
      }
    }
    var dt = () => we("native code called abort()"), Mt = (a) => {
      for (var c = ""; ; ) {
        var h = Qe[a++];
        if (!h) return c;
        c += String.fromCharCode(h);
      }
    }, vn = {}, pn = {}, Bn = {}, pt = class extends Error {
      constructor(c) {
        super(c), this.name = "BindingError";
      }
    }, ze = (a) => {
      throw new pt(a);
    };
    function Ct(a, c, h = {}) {
      var m = c.name;
      if (a || ze(`type "${m}" must have a positive integer typeid pointer`), pn.hasOwnProperty(a)) {
        if (h.ignoreDuplicateRegistrations) return;
        ze(`Cannot register type '${m}' twice`);
      }
      if (pn[a] = c, delete Bn[a], vn.hasOwnProperty(a)) {
        var k = vn[a];
        delete vn[a], k.forEach((M) => M());
      }
    }
    function Rt(a, c, h = {}) {
      return Ct(a, c, h);
    }
    var _n2 = (a, c, h) => {
      switch (c) {
        case 1:
          return h ? (m) => Oe[m] : (m) => Qe[m];
        case 2:
          return h ? (m) => fe[m >> 1] : (m) => Xe[m >> 1];
        case 4:
          return h ? (m) => te[m >> 2] : (m) => Me[m >> 2];
        case 8:
          return h ? (m) => De[m >> 3] : (m) => xt[m >> 3];
        default:
          throw new TypeError(`invalid integer width (${c}): ${a}`);
      }
    }, jt = (a) => {
      if (a === null) return "null";
      var c = typeof a;
      return c === "object" || c === "array" || c === "function" ? a.toString() : "" + a;
    }, Ft = (a, c, h, m) => {
      if (c < h || c > m) throw new TypeError(`Passing a number "${jt(c)}" from JS side to C/C++ side to an argument of type "${a}", which is outside the valid range [${h}, ${m}]!`);
    }, rn = (a, c, h, m, k) => {
      c = Mt(c);
      const M = m === 0n;
      let R = ($) => $;
      if (M) {
        const $ = h * 8;
        R = (X) => BigInt.asUintN($, X), k = R(k);
      }
      Rt(a, {
        name: c,
        fromWireType: R,
        toWireType: ($, X) => {
          if (typeof X == "number") X = BigInt(X);
          else if (typeof X != "bigint") throw new TypeError(`Cannot convert "${jt(X)}" to ${c}`);
          return Ft(c, X, m, k), X;
        },
        readValueFromPointer: _n2(c, h, !M),
        destructorFunction: null
      });
    }, rr = (a, c, h, m) => {
      c = Mt(c), Rt(a, {
        name: c,
        fromWireType: function(k) {
          return !!k;
        },
        toWireType: function(k, M) {
          return M ? h : m;
        },
        readValueFromPointer: function(k) {
          return this.fromWireType(Qe[k]);
        },
        destructorFunction: null
      });
    }, F = (a) => ({
      count: a.count,
      deleteScheduled: a.deleteScheduled,
      preservePointerOnDelete: a.preservePointerOnDelete,
      ptr: a.ptr,
      ptrType: a.ptrType,
      smartPtr: a.smartPtr,
      smartPtrType: a.smartPtrType
    }), J = (a) => {
      function c(h) {
        return h.$$.ptrType.registeredClass.name;
      }
      ze(c(a) + " instance already deleted");
    }, be = false, Ie = (a) => {
    }, ft = (a) => {
      a.smartPtr ? a.smartPtrType.rawDestructor(a.smartPtr) : a.ptrType.registeredClass.rawDestructor(a.ptr);
    }, ot = (a) => {
      a.count.value -= 1;
      var c = a.count.value === 0;
      c && ft(a);
    }, Xt = (a, c, h) => {
      if (c === h) return a;
      if (h.baseClass === void 0) return null;
      var m = Xt(a, c, h.baseClass);
      return m === null ? null : h.downcast(m);
    }, It = {}, Kt = {}, Jt = (a, c) => {
      for (c === void 0 && ze("ptr should not be undefined"); a.baseClass; ) c = a.upcast(c), a = a.baseClass;
      return c;
    }, Un = (a, c) => (c = Jt(a, c), Kt[c]), gn = class extends Error {
      constructor(c) {
        super(c), this.name = "InternalError";
      }
    }, Fn = (a) => {
      throw new gn(a);
    }, ar = (a, c) => {
      (!c.ptrType || !c.ptr) && Fn("makeClassHandle requires ptr and ptrType");
      var h = !!c.smartPtrType, m = !!c.smartPtr;
      return h !== m && Fn("Both smartPtrType and smartPtr must be specified"), c.count = {
        value: 1
      }, mr(Object.create(a, {
        $$: {
          value: c,
          writable: true
        }
      }));
    };
    function Hi(a) {
      var c = this.getPointee(a);
      if (!c) return this.destructor(a), null;
      var h = Un(this.registeredClass, c);
      if (h !== void 0) {
        if (h.$$.count.value === 0) return h.$$.ptr = c, h.$$.smartPtr = a, h.clone();
        var m = h.clone();
        return this.destructor(a), m;
      }
      function k() {
        return this.isSmartPointer ? ar(this.registeredClass.instancePrototype, {
          ptrType: this.pointeeType,
          ptr: c,
          smartPtrType: this,
          smartPtr: a
        }) : ar(this.registeredClass.instancePrototype, {
          ptrType: this,
          ptr: a
        });
      }
      var M = this.registeredClass.getActualType(c), R = It[M];
      if (!R) return k.call(this);
      var $;
      this.isConst ? $ = R.constPointerType : $ = R.pointerType;
      var X = Xt(c, this.registeredClass, $.registeredClass);
      return X === null ? k.call(this) : this.isSmartPointer ? ar($.registeredClass.instancePrototype, {
        ptrType: $,
        ptr: X,
        smartPtrType: this,
        smartPtr: a
      }) : ar($.registeredClass.instancePrototype, {
        ptrType: $,
        ptr: X
      });
    }
    var mr = (a) => globalThis.FinalizationRegistry ? (be = new FinalizationRegistry((c) => {
      console.warn(c.leakWarning), ot(c.$$);
    }), mr = (c) => {
      var h = c.$$, m = !!h.smartPtr;
      if (m) {
        var k = {
          $$: h
        }, M = h.ptrType.registeredClass, R = new Error(`Embind found a leaked C++ instance ${M.name} <${Te(h.ptr)}>.
We'll free it automatically in this case, but this functionality is not reliable across various environments.
Make sure to invoke .delete() manually once you're done with the instance instead.
Originally allocated`);
        "captureStackTrace" in Error && Error.captureStackTrace(R, Hi), k.leakWarning = R.stack.replace(/^Error: /, ""), be.register(c, k, c);
      }
      return c;
    }, Ie = (c) => be.unregister(c), mr(a)) : (mr = (c) => c, a), ya = () => {
      let a = bs.prototype;
      Object.assign(a, {
        isAliasOf(h) {
          if (!(this instanceof bs) || !(h instanceof bs)) return false;
          var m = this.$$.ptrType.registeredClass, k = this.$$.ptr;
          h.$$ = h.$$;
          for (var M = h.$$.ptrType.registeredClass, R = h.$$.ptr; m.baseClass; ) k = m.upcast(k), m = m.baseClass;
          for (; M.baseClass; ) R = M.upcast(R), M = M.baseClass;
          return m === M && k === R;
        },
        clone() {
          if (this.$$.ptr || J(this), this.$$.preservePointerOnDelete) return this.$$.count.value += 1, this;
          var h = mr(Object.create(Object.getPrototypeOf(this), {
            $$: {
              value: F(this.$$)
            }
          }));
          return h.$$.count.value += 1, h.$$.deleteScheduled = false, h;
        },
        delete() {
          this.$$.ptr || J(this), this.$$.deleteScheduled && !this.$$.preservePointerOnDelete && ze("Object already scheduled for deletion"), Ie(this), ot(this.$$), this.$$.preservePointerOnDelete || (this.$$.smartPtr = void 0, this.$$.ptr = void 0);
        },
        isDeleted() {
          return !this.$$.ptr;
        },
        deleteLater() {
          return this.$$.ptr || J(this), this.$$.deleteScheduled && !this.$$.preservePointerOnDelete && ze("Object already scheduled for deletion"), this.$$.deleteScheduled = true, this;
        }
      });
      const c = Symbol.dispose;
      c && (a[c] = a.delete);
    };
    function bs() {
    }
    var Vi = (a, c) => Object.defineProperty(c, "name", {
      value: a
    }), cu = (a, c, h) => {
      if (a[c].overloadTable === void 0) {
        var m = a[c];
        a[c] = function(...k) {
          return a[c].overloadTable.hasOwnProperty(k.length) || ze(`Function '${h}' called with an invalid number of arguments (${k.length}) - expects one of (${a[c].overloadTable})!`), a[c].overloadTable[k.length].apply(this, k);
        }, a[c].overloadTable = [], a[c].overloadTable[m.argCount] = m;
      }
    }, Js = (a, c, h) => {
      t.hasOwnProperty(a) ? ((h === void 0 || t[a].overloadTable !== void 0 && t[a].overloadTable[h] !== void 0) && ze(`Cannot register public name '${a}' twice`), cu(t, a, a), t[a].overloadTable.hasOwnProperty(h) && ze(`Cannot register multiple overloads of a function with the same number of arguments (${h})!`), t[a].overloadTable[h] = c) : (t[a] = c, t[a].argCount = h);
    }, mp = 48, vp = 57, gp = (a) => {
      P(typeof a == "string"), a = a.replace(/[^a-zA-Z0-9_]/g, "$");
      var c = a.charCodeAt(0);
      return c >= mp && c <= vp ? `_${a}` : a;
    };
    function yp(a, c, h, m, k, M, R, $) {
      this.name = a, this.constructor = c, this.instancePrototype = h, this.rawDestructor = m, this.baseClass = k, this.getActualType = M, this.upcast = R, this.downcast = $, this.pureVirtualFunctions = [];
    }
    var qi = (a, c, h) => {
      for (; c !== h; ) c.upcast || ze(`Expected null or instance of ${h.name}, got an instance of ${c.name}`), a = c.upcast(a), c = c.baseClass;
      return a;
    };
    function bp(a, c) {
      if (c === null) return this.isReference && ze(`null is not a valid ${this.name}`), 0;
      c.$$ || ze(`Cannot pass "${jt(c)}" as a ${this.name}`), c.$$.ptr || ze(`Cannot pass deleted object as a pointer of type ${this.name}`);
      var h = c.$$.ptrType.registeredClass, m = qi(c.$$.ptr, h, this.registeredClass);
      return m;
    }
    function wp(a, c) {
      var h;
      if (c === null) return this.isReference && ze(`null is not a valid ${this.name}`), this.isSmartPointer ? (h = this.rawConstructor(), a !== null && a.push(this.rawDestructor, h), h) : 0;
      (!c || !c.$$) && ze(`Cannot pass "${jt(c)}" as a ${this.name}`), c.$$.ptr || ze(`Cannot pass deleted object as a pointer of type ${this.name}`), !this.isConst && c.$$.ptrType.isConst && ze(`Cannot convert argument of type ${c.$$.smartPtrType ? c.$$.smartPtrType.name : c.$$.ptrType.name} to parameter type ${this.name}`);
      var m = c.$$.ptrType.registeredClass;
      if (h = qi(c.$$.ptr, m, this.registeredClass), this.isSmartPointer) switch (c.$$.smartPtr === void 0 && ze("Passing raw pointer to smart pointer is illegal"), this.sharingPolicy) {
        case 0:
          c.$$.smartPtrType === this ? h = c.$$.smartPtr : ze(`Cannot convert argument of type ${c.$$.smartPtrType ? c.$$.smartPtrType.name : c.$$.ptrType.name} to parameter type ${this.name}`);
          break;
        case 1:
          h = c.$$.smartPtr;
          break;
        case 2:
          if (c.$$.smartPtrType === this) h = c.$$.smartPtr;
          else {
            var k = c.clone();
            h = this.rawShare(h, lr.toHandle(() => k.delete())), a !== null && a.push(this.rawDestructor, h);
          }
          break;
        default:
          ze("Unsupported sharing policy");
      }
      return h;
    }
    function kp(a, c) {
      if (c === null) return this.isReference && ze(`null is not a valid ${this.name}`), 0;
      c.$$ || ze(`Cannot pass "${jt(c)}" as a ${this.name}`), c.$$.ptr || ze(`Cannot pass deleted object as a pointer of type ${this.name}`), c.$$.ptrType.isConst && ze(`Cannot convert argument of type ${c.$$.ptrType.name} to parameter type ${this.name}`);
      var h = c.$$.ptrType.registeredClass, m = qi(c.$$.ptr, h, this.registeredClass);
      return m;
    }
    function Yi(a) {
      return this.fromWireType(Me[a >> 2]);
    }
    var _p = () => {
      Object.assign(Gi.prototype, {
        getPointee(a) {
          return this.rawGetPointee && (a = this.rawGetPointee(a)), a;
        },
        destructor(a) {
          var _a3;
          (_a3 = this.rawDestructor) == null ? void 0 : _a3.call(this, a);
        },
        readValueFromPointer: Yi,
        fromWireType: Hi
      });
    };
    function Gi(a, c, h, m, k, M, R, $, X, Ae, Fe) {
      this.name = a, this.registeredClass = c, this.isReference = h, this.isConst = m, this.isSmartPointer = k, this.pointeeType = M, this.sharingPolicy = R, this.rawGetPointee = $, this.rawConstructor = X, this.rawShare = Ae, this.rawDestructor = Fe, !k && c.baseClass === void 0 ? m ? (this.toWireType = bp, this.destructorFunction = null) : (this.toWireType = kp, this.destructorFunction = null) : this.toWireType = wp;
    }
    var uu = (a, c, h) => {
      t.hasOwnProperty(a) || Fn("Replacing nonexistent public symbol"), t[a].overloadTable !== void 0 && h !== void 0 ? t[a].overloadTable[h] = c : (t[a] = c, t[a].argCount = h);
    }, du = [], Sp = (a) => {
      var c = du[a];
      return c || (du[a] = c = Ma.get(a)), P(Ma.get(a) == c, "JavaScript-side Wasm function table mirror is out of date!"), c;
    }, Cr = (a, c, h = false) => {
      P(!h, "Async bindings are only supported with JSPI."), a = Mt(a);
      function m() {
        var M = Sp(c);
        return M;
      }
      var k = m();
      return typeof k != "function" && ze(`unknown function pointer with signature ${a}: ${c}`), k;
    };
    class xp extends Error {
    }
    var hu = (a) => {
      var c = _u(a), h = Mt(c);
      return Ur(c), h;
    }, ws = (a, c) => {
      var h = [], m = {};
      function k(M) {
        if (!m[M] && !pn[M]) {
          if (Bn[M]) {
            Bn[M].forEach(k);
            return;
          }
          h.push(M), m[M] = true;
        }
      }
      throw c.forEach(k), new xp(`${a}: ` + h.map(hu).join([
        ", "
      ]));
    }, Lr = (a, c, h) => {
      a.forEach(($) => Bn[$] = c);
      function m($) {
        var X = h($);
        X.length !== a.length && Fn("Mismatched type converter count");
        for (var Ae = 0; Ae < a.length; ++Ae) Rt(a[Ae], X[Ae]);
      }
      var k = new Array(c.length), M = [], R = 0;
      for (let [$, X] of c.entries()) pn.hasOwnProperty(X) ? k[$] = pn[X] : (M.push(X), vn.hasOwnProperty(X) || (vn[X] = []), vn[X].push(() => {
        k[$] = pn[X], ++R, R === M.length && m(k);
      }));
      M.length === 0 && m(k);
    }, Tp = (a, c, h, m, k, M, R, $, X, Ae, Fe, Ve, je) => {
      Fe = Mt(Fe), M = Cr(k, M), $ && ($ = Cr(R, $)), Ae && (Ae = Cr(X, Ae)), je = Cr(Ve, je);
      var Ne = gp(Fe);
      Js(Ne, function() {
        ws(`Cannot construct ${Fe} due to unbound types`, [
          m
        ]);
      }), Lr([
        a,
        c,
        h
      ], m ? [
        m
      ] : [], (at) => {
        var _a3;
        at = at[0];
        var At, Ht;
        m ? (At = at.registeredClass, Ht = At.instancePrototype) : Ht = bs.prototype;
        var Ut = Vi(Fe, function(..._s) {
          if (Object.getPrototypeOf(this) !== Qt) throw new pt(`Use 'new' to construct ${Fe}`);
          if (mn.constructor_body === void 0) throw new pt(`${Fe} has no accessible constructor`);
          var Qs = mn.constructor_body[_s.length];
          if (Qs === void 0) throw new pt(`Tried to invoke ctor of ${Fe} with invalid number of parameters (${_s.length}) - expected (${Object.keys(mn.constructor_body).toString()}) parameters instead!`);
          return Qs.apply(this, _s);
        }), Qt = Object.create(Ht, {
          constructor: {
            value: Ut
          }
        });
        Ut.prototype = Qt;
        var mn = new yp(Fe, Ut, Qt, je, At, M, $, Ae);
        mn.baseClass && ((_a3 = mn.baseClass).__derivedClasses ?? (_a3.__derivedClasses = []), mn.baseClass.__derivedClasses.push(mn));
        var Ln = new Gi(Fe, mn, true, false, false), Jn = new Gi(Fe + "*", mn, false, false, false), yn = new Gi(Fe + " const*", mn, false, true, false);
        return It[a] = {
          pointerType: Jn,
          constPointerType: yn
        }, uu(Ne, Ut), [
          Ln,
          Jn,
          yn
        ];
      });
    }, ba = (a, c) => {
      for (var h = [], m = 0; m < a; m++) h.push(Me[c + m * 4 >> 2]);
      return h;
    }, wa = (a) => {
      for (; a.length; ) {
        var c = a.pop(), h = a.pop();
        h(c);
      }
    };
    function fu(a) {
      for (var c = 1; c < a.length; ++c) if (a[c] !== null && a[c].destructorFunction === void 0) return true;
      return false;
    }
    function Ep(a, c, h, m, k) {
      if (a < c || a > h) {
        var M = c == h ? c : `${c} to ${h}`;
        k(`function ${m} called with ${a} arguments, expected ${M}`);
      }
    }
    function Ap(a, c, h, m) {
      var k = fu(a), M = a.length - 2, R = [], $ = [
        "fn"
      ];
      c && $.push("thisWired");
      for (var X = 0; X < M; ++X) R.push(`arg${X}`), $.push(`arg${X}Wired`);
      R = R.join(","), $ = $.join(",");
      var Ae = `return function (${R}) {
`;
      Ae += `checkArgCount(arguments.length, minArgs, maxArgs, humanName, throwBindingError);
`, k && (Ae += `var destructors = [];
`);
      var Fe = k ? "destructors" : "null", Ve = [
        "humanName",
        "throwBindingError",
        "invoker",
        "fn",
        "runDestructors",
        "fromRetWire",
        "toClassParamWire"
      ];
      c && (Ae += `var thisWired = toClassParamWire(${Fe}, this);
`);
      for (var X = 0; X < M; ++X) {
        var je = `toArg${X}Wire`;
        Ae += `var arg${X}Wired = ${je}(${Fe}, arg${X});
`, Ve.push(je);
      }
      if (Ae += (h || m ? "var rv = " : "") + `invoker(${$});
`, k) Ae += `runDestructors(destructors);
`;
      else for (var X = c ? 1 : 2; X < a.length; ++X) {
        var Ne = X === 1 ? "thisWired" : "arg" + (X - 2) + "Wired";
        a[X].destructorFunction !== null && (Ae += `${Ne}_dtor(${Ne});
`, Ve.push(`${Ne}_dtor`));
      }
      return h && (Ae += `var ret = fromRetWire(rv);
return ret;
`), Ae += `}
`, Ve.push("checkArgCount", "minArgs", "maxArgs"), Ae = `if (arguments.length !== ${Ve.length}){ throw new Error(humanName + "Expected ${Ve.length} closure arguments " + arguments.length + " given."); }
${Ae}`, new Function(Ve, Ae);
    }
    function Mp(a) {
      for (var c = a.length - 2, h = a.length - 1; h >= 2 && a[h].optional; --h) c--;
      return c;
    }
    function ka(a, c, h, m, k, M) {
      var R = c.length;
      R < 2 && ze("argTypes array size mismatch! Must at least get return value and 'this' types!"), P(!M, "Async bindings are only supported with JSPI.");
      for (var $ = c[1] !== null && h !== null, X = fu(c), Ae = !c[0].isVoid, Fe = R - 2, Ve = Mp(c), je = c[0], Ne = c[1], at = [
        a,
        ze,
        m,
        k,
        wa,
        je.fromWireType.bind(je),
        Ne == null ? void 0 : Ne.toWireType.bind(Ne)
      ], At = 2; At < R; ++At) {
        var Ht = c[At];
        at.push(Ht.toWireType.bind(Ht));
      }
      if (!X) for (var At = $ ? 1 : 2; At < c.length; ++At) c[At].destructorFunction !== null && at.push(c[At].destructorFunction);
      at.push(Ep, Ve, Fe);
      var Qt = Ap(c, $, Ae, M)(...at);
      return Vi(a, Qt);
    }
    var Pp = (a, c, h, m, k, M) => {
      P(c > 0);
      var R = ba(c, h);
      k = Cr(m, k), Lr([], [
        a
      ], ($) => {
        $ = $[0];
        var X = `constructor ${$.name}`;
        if ($.registeredClass.constructor_body === void 0 && ($.registeredClass.constructor_body = []), $.registeredClass.constructor_body[c - 1] !== void 0) throw new pt(`Cannot register multiple constructors with identical number of parameters (${c - 1}) for class '${$.name}'! Overload resolution is currently only performed using the parameter count, not actual type info!`);
        return $.registeredClass.constructor_body[c - 1] = () => {
          ws(`Cannot construct ${$.name} due to unbound types`, R);
        }, Lr([], R, (Ae) => (Ae.splice(1, 0, null), $.registeredClass.constructor_body[c - 1] = ka(X, Ae, null, k, M), [])), [];
      });
    }, pu = (a) => {
      a = a.trim();
      const c = a.indexOf("(");
      return c === -1 ? a : (P(a.endsWith(")"), "Parentheses for argument names should match."), a.slice(0, c));
    }, Cp = (a, c, h, m, k, M, R, $, X, Ae) => {
      var Fe = ba(h, m);
      c = Mt(c), c = pu(c), M = Cr(k, M, X), Lr([], [
        a
      ], (Ve) => {
        Ve = Ve[0];
        var je = `${Ve.name}.${c}`;
        c.startsWith("@@") && (c = Symbol[c.substring(2)]), $ && Ve.registeredClass.pureVirtualFunctions.push(c);
        function Ne() {
          ws(`Cannot call ${je} due to unbound types`, Fe);
        }
        var at = Ve.registeredClass.instancePrototype, At = at[c];
        return At === void 0 || At.overloadTable === void 0 && At.className !== Ve.name && At.argCount === h - 2 ? (Ne.argCount = h - 2, Ne.className = Ve.name, at[c] = Ne) : (cu(at, c, je), at[c].overloadTable[h - 2] = Ne), Lr([], Fe, (Ht) => {
          var Ut = ka(je, Ht, Ve, M, R, X);
          return at[c].overloadTable === void 0 ? (Ut.argCount = h - 2, at[c] = Ut) : at[c].overloadTable[h - 2] = Ut, [];
        }), [];
      });
    }, mu = (a, c, h) => (a instanceof Object || ze(`${h} with invalid "this": ${a}`), a instanceof c.registeredClass.constructor || ze(`${h} incompatible with "this" of type ${a.constructor.name}`), a.$$.ptr || ze(`cannot call emscripten binding method ${h} on deleted object`), qi(a.$$.ptr, a.$$.ptrType.registeredClass, c.registeredClass)), Lp = (a, c, h, m, k, M, R, $, X, Ae) => {
      c = Mt(c), k = Cr(m, k), Lr([], [
        a
      ], (Fe) => {
        Fe = Fe[0];
        var Ve = `${Fe.name}.${c}`, je = {
          get() {
            ws(`Cannot access ${Ve} due to unbound types`, [
              h,
              R
            ]);
          },
          enumerable: true,
          configurable: true
        };
        return X ? je.set = () => ws(`Cannot access ${Ve} due to unbound types`, [
          h,
          R
        ]) : je.set = (Ne) => ze(Ve + " is a read-only property"), Object.defineProperty(Fe.registeredClass.instancePrototype, c, je), Lr([], X ? [
          h,
          R
        ] : [
          h
        ], (Ne) => {
          var at = Ne[0], At = {
            get() {
              var Ut = mu(this, Fe, Ve + " getter");
              return at.fromWireType(k(M, Ut));
            },
            enumerable: true
          };
          if (X) {
            X = Cr($, X);
            var Ht = Ne[1];
            At.set = function(Ut) {
              var Qt = mu(this, Fe, Ve + " setter"), mn = [];
              X(Ae, Qt, Ht.toWireType(mn, Ut)), wa(mn);
            };
          }
          return Object.defineProperty(Fe.registeredClass.instancePrototype, c, At), [];
        }), [];
      });
    }, Rp = (a, c, h) => {
      a = Mt(a), Lr([], [
        c
      ], (m) => (m = m[0], t[a] = m.fromWireType(h), []));
    }, vu = [], vr = [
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
    ], _a = (a) => {
      a > 9 && --vr[a + 1] === 0 && (P(vr[a] !== void 0, "Decref for unallocated handle."), vr[a], vr[a] = void 0, vu.push(a));
    }, lr = {
      toValue: (a) => (a || ze(`Cannot use deleted val. handle = ${a}`), P(a === 2 || vr[a] !== void 0 && a % 2 === 0, `invalid handle: ${a}`), vr[a]),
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
            const c = vu.pop() || vr.length;
            return vr[c] = a, vr[c + 1] = 1, c;
          }
        }
      }
    }, Ip = {
      name: "emscripten::val",
      fromWireType: (a) => {
        var c = lr.toValue(a);
        return _a(a), c;
      },
      toWireType: (a, c) => lr.toHandle(c),
      readValueFromPointer: Yi,
      destructorFunction: null
    }, Op = (a) => Rt(a, Ip), Sa = (a, c, h) => {
      switch (c) {
        case 1:
          return h ? function(m) {
            return this.fromWireType(Oe[m]);
          } : function(m) {
            return this.fromWireType(Qe[m]);
          };
        case 2:
          return h ? function(m) {
            return this.fromWireType(fe[m >> 1]);
          } : function(m) {
            return this.fromWireType(Xe[m >> 1]);
          };
        case 4:
          return h ? function(m) {
            return this.fromWireType(te[m >> 2]);
          } : function(m) {
            return this.fromWireType(Me[m >> 2]);
          };
        default:
          throw new TypeError(`invalid integer width (${c}): ${a}`);
      }
    };
    function Fp(a) {
      return a === 0 ? "object" : a === 1 ? "number" : "string";
    }
    var Dp = (a, c, h, m, k) => {
      c = Mt(c);
      const M = Fp(k);
      switch (M) {
        case "object": {
          let Ae = function() {
          };
          Ae.values = {}, Rt(a, {
            name: c,
            constructor: Ae,
            valueType: M,
            fromWireType: function(Fe) {
              return this.constructor.values[Fe];
            },
            toWireType: (Fe, Ve) => Ve.value,
            readValueFromPointer: Sa(c, h, m),
            destructorFunction: null
          }), Js(c, Ae);
          break;
        }
        case "number": {
          var R = {};
          Rt(a, {
            name: c,
            keysMap: R,
            valueType: M,
            fromWireType: (Ae) => Ae,
            toWireType: (Ae, Fe) => Fe,
            readValueFromPointer: Sa(c, h, m),
            destructorFunction: null
          }), Js(c, R), delete t[c].argCount;
          break;
        }
        case "string": {
          var $ = {}, X = {}, R = {};
          Rt(a, {
            name: c,
            valuesMap: $,
            reverseMap: X,
            keysMap: R,
            valueType: M,
            fromWireType: function(Fe) {
              return this.reverseMap[Fe];
            },
            toWireType: function(Fe, Ve) {
              return this.valuesMap[Ve];
            },
            readValueFromPointer: Sa(c, h, m),
            destructorFunction: null
          }), Js(c, R), delete t[c].argCount;
          break;
        }
      }
    }, gu = (a, c) => {
      var h = pn[a];
      return h === void 0 && ze(`${c} has unknown type ${hu(a)}`), h;
    }, Np = (a, c, h) => {
      var m = gu(a, "enum");
      switch (c = Mt(c), m.valueType) {
        case "object": {
          var k = m.constructor, M = Object.create(m.constructor.prototype, {
            value: {
              value: h
            },
            constructor: {
              value: Vi(`${m.name}_${c}`, function() {
              })
            }
          });
          k.values[h] = M, k[c] = M;
          break;
        }
        case "number": {
          m.keysMap[c] = h;
          break;
        }
        case "string": {
          m.valuesMap[c] = h, m.reverseMap[h] = c, m.keysMap[c] = c;
          break;
        }
      }
    }, $p = (a, c) => {
      switch (c) {
        case 4:
          return function(h) {
            return this.fromWireType(lt[h >> 2]);
          };
        case 8:
          return function(h) {
            return this.fromWireType(Je[h >> 3]);
          };
        default:
          throw new TypeError(`invalid float width (${c}): ${a}`);
      }
    }, Bp = (a, c, h) => {
      c = Mt(c), Rt(a, {
        name: c,
        fromWireType: (m) => m,
        toWireType: (m, k) => {
          if (typeof k != "number" && typeof k != "boolean") throw new TypeError(`Cannot convert ${jt(k)} to ${c}`);
          return k;
        },
        readValueFromPointer: $p(c, h),
        destructorFunction: null
      });
    }, Up = (a, c, h, m, k, M, R, $) => {
      var X = ba(c, h);
      a = Mt(a), a = pu(a), k = Cr(m, k, R), Js(a, function() {
        ws(`Cannot call ${a} due to unbound types`, X);
      }, c - 1), Lr([], X, (Ae) => {
        var Fe = [
          Ae[0],
          null
        ].concat(Ae.slice(1));
        return uu(a, ka(a, Fe, null, k, M, R), c - 1), [];
      });
    }, Wp = (a, c, h, m, k) => {
      c = Mt(c);
      const M = m === 0;
      let R = (X) => X;
      if (M) {
        var $ = 32 - 8 * h;
        R = (X) => X << $ >>> $, k = R(k);
      }
      Rt(a, {
        name: c,
        fromWireType: R,
        toWireType: (X, Ae) => {
          if (typeof Ae != "number" && typeof Ae != "boolean") throw new TypeError(`Cannot convert "${jt(Ae)}" to ${c}`);
          return Ft(c, Ae, m, k), Ae;
        },
        readValueFromPointer: _n2(c, h, m !== 0),
        destructorFunction: null
      });
    }, zp = (a, c, h) => {
      var m = [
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
      ], k = m[c];
      function M(R) {
        var $ = Me[R >> 2], X = Me[R + 4 >> 2];
        return new k(Oe.buffer, X, $);
      }
      h = Mt(h), Rt(a, {
        name: h,
        fromWireType: M,
        readValueFromPointer: M
      }, {
        ignoreDuplicateRegistrations: true
      });
    }, jp = (a, c, h) => (P(typeof h == "number", "stringToUTF8(str, outPtr, maxBytesToWrite) is missing the third parameter that specifies the length of the output buffer!"), Tn(a, Qe, c, h)), Hp = (a, c) => {
      c = Mt(c), Rt(a, {
        name: c,
        fromWireType(h) {
          var m = Me[h >> 2], k = h + 4, M;
          return M = rt(k, m, true), Ur(h), M;
        },
        toWireType(h, m) {
          m instanceof ArrayBuffer && (m = new Uint8Array(m));
          var k, M = typeof m == "string";
          M || ArrayBuffer.isView(m) && m.BYTES_PER_ELEMENT == 1 || ze("Cannot pass non-string to std::string"), M ? k = bt(m) : k = m.length;
          var R = Ta(4 + k + 1), $ = R + 4;
          return Me[R >> 2] = k, M ? jp(m, $, k + 1) : Qe.set(m, $), h !== null && h.push(Ur, R), R;
        },
        readValueFromPointer: Yi,
        destructorFunction(h) {
          Ur(h);
        }
      });
    }, yu = globalThis.TextDecoder ? new TextDecoder("utf-16le") : void 0, Vp = (a, c, h) => {
      P(a % 2 == 0, "Pointer passed to UTF16ToString must be aligned to two bytes!");
      var m = a >> 1, k = Re(Xe, m, c / 2, h);
      if (k - m > 16 && yu) return yu.decode(Xe.subarray(m, k));
      for (var M = "", R = m; R < k; ++R) {
        var $ = Xe[R];
        M += String.fromCharCode($);
      }
      return M;
    }, qp = (a, c, h) => {
      if (P(c % 2 == 0, "Pointer passed to stringToUTF16 must be aligned to two bytes!"), P(typeof h == "number", "stringToUTF16(str, outPtr, maxBytesToWrite) is missing the third parameter that specifies the length of the output buffer!"), h ?? (h = 2147483647), h < 2) return 0;
      h -= 2;
      for (var m = c, k = h < a.length * 2 ? h / 2 : a.length, M = 0; M < k; ++M) {
        var R = a.charCodeAt(M);
        fe[c >> 1] = R, c += 2;
      }
      return fe[c >> 1] = 0, c - m;
    }, Yp = (a) => a.length * 2, Gp = (a, c, h) => {
      P(a % 4 == 0, "Pointer passed to UTF32ToString must be aligned to four bytes!");
      for (var m = "", k = a >> 2, M = 0; !(M >= c / 4); M++) {
        var R = Me[k + M];
        if (!R && !h) break;
        m += String.fromCodePoint(R);
      }
      return m;
    }, Xp = (a, c, h) => {
      if (P(c % 4 == 0, "Pointer passed to stringToUTF32 must be aligned to four bytes!"), P(typeof h == "number", "stringToUTF32(str, outPtr, maxBytesToWrite) is missing the third parameter that specifies the length of the output buffer!"), h ?? (h = 2147483647), h < 4) return 0;
      for (var m = c, k = m + h - 4, M = 0; M < a.length; ++M) {
        var R = a.codePointAt(M);
        if (R > 65535 && M++, te[c >> 2] = R, c += 4, c + 4 > k) break;
      }
      return te[c >> 2] = 0, c - m;
    }, Kp = (a) => {
      for (var c = 0, h = 0; h < a.length; ++h) {
        var m = a.codePointAt(h);
        m > 65535 && h++, c += 4;
      }
      return c;
    }, Jp = (a, c, h) => {
      h = Mt(h);
      var m, k, M;
      c === 2 ? (m = Vp, k = qp, M = Yp) : (P(c === 4, "only 2-byte and 4-byte strings are currently supported"), m = Gp, k = Xp, M = Kp), Rt(a, {
        name: h,
        fromWireType: (R) => {
          var $ = Me[R >> 2], X = m(R + 4, $ * c, true);
          return Ur(R), X;
        },
        toWireType: (R, $) => {
          typeof $ != "string" && ze(`Cannot pass non-string to C++ string type ${h}`);
          var X = M($), Ae = Ta(4 + X + c);
          return Me[Ae >> 2] = X / c, k($, Ae + 4, X + c), R !== null && R.push(Ur, Ae), Ae;
        },
        readValueFromPointer: Yi,
        destructorFunction(R) {
          Ur(R);
        }
      });
    }, Qp = (a, c) => {
      c = Mt(c), Rt(a, {
        isVoid: true,
        name: c,
        fromWireType: () => {
        },
        toWireType: (h, m) => {
        }
      });
    }, xa = [], Zp = (a) => {
      var c = xa.length;
      return xa.push(a), c;
    }, em = (a, c) => {
      for (var h = new Array(a), m = 0; m < a; ++m) h[m] = gu(Me[c + m * 4 >> 2], `parameter ${m}`);
      return h;
    }, tm = (a, c, h) => {
      var m = [], k = a(m, h);
      return m.length && (Me[c >> 2] = lr.toHandle(m)), k;
    }, nm = {}, bu = (a) => {
      var c = nm[a];
      return c === void 0 ? Mt(a) : c;
    }, rm = (a, c, h) => {
      var m = 8, [k, ...M] = em(a, c), R = k.toWireType.bind(k), $ = M.map((Ne) => Ne.readValueFromPointer.bind(Ne));
      a--;
      var X = {
        toValue: lr.toValue
      }, Ae = $.map((Ne, at) => {
        var At = `argFromPtr${at}`;
        return X[At] = Ne, `${At}(args${at ? "+" + at * m : ""})`;
      }), Fe;
      switch (h) {
        case 0:
          Fe = "toValue(handle)";
          break;
        case 2:
          Fe = "new (toValue(handle))";
          break;
        case 3:
          Fe = "";
          break;
        case 1:
          X.getStringOrSymbol = bu, Fe = "toValue(handle)[getStringOrSymbol(methodName)]";
          break;
      }
      Fe += `(${Ae})`, k.isVoid || (X.toReturnWire = R, X.emval_returnValue = tm, Fe = `return emval_returnValue(toReturnWire, destructorsRef, ${Fe})`), Fe = `return function (handle, methodName, destructorsRef, args) {
${Fe}
}`;
      var Ve = new Function(Object.keys(X), Fe)(...Object.values(X)), je = `methodCaller<(${M.map((Ne) => Ne.name)}) => ${k.name}>`;
      return Zp(Vi(je, Ve));
    }, sm = (a) => {
      a > 9 && (vr[a + 1] += 1);
    }, im = (a, c, h, m, k) => xa[a](c, h, m, k), om = () => lr.toHandle([]), am = (a) => lr.toHandle(bu(a)), lm = () => lr.toHandle({}), cm = (a) => {
      var c = lr.toValue(a);
      wa(c), _a(a);
    }, um = (a, c, h) => {
      a = lr.toValue(a), c = lr.toValue(c), h = lr.toValue(h), a[c] = h;
    }, dm = () => Date.now(), hm = () => 2147483648, fm = (a, c) => (P(c, "alignment argument is required"), Math.ceil(a / c) * c), pm = (a) => {
      var c = Xi.buffer.byteLength, h = (a - c + 65535) / 65536 | 0;
      try {
        return Xi.grow(h), H(), 1;
      } catch (m) {
        L(`growMemory: Attempted to grow heap from ${c} bytes to ${a} bytes, but got error: ${m}`);
      }
    }, mm = (a) => {
      var c = Qe.length;
      a >>>= 0, P(a > c);
      var h = hm();
      if (a > h) return L(`Cannot enlarge memory, requested ${a} bytes, but the limit is ${h} bytes!`), false;
      for (var m = 1; m <= 4; m *= 2) {
        var k = c * (1 + 0.2 / m);
        k = Math.min(k, a + 100663296);
        var M = Math.min(h, fm(Math.max(a, k), 65536)), R = pm(M);
        if (R) return true;
      }
      return L(`Failed to grow the heap from ${c} bytes to ${M} bytes, not enough memory!`), false;
    }, wu = 0, ku = () => ge || wu > 0, vm = (a) => {
      var _a3;
      ku() || ((_a3 = t.onExit) == null ? void 0 : _a3.call(t, a), B = true), f(a, new W(a));
    }, gm = (a, c) => {
      if (Nm(), ku() && !c) {
        var h = `program exited (with status: ${a}), but keepRuntimeAlive() is set (counter=${wu}) due to an async operation, so halting execution but not exiting the runtime or preventing further async execution (you can use emscripten_force_exit, if you want to force a true shutdown)`;
        V == null ? void 0 : V(h), L(h);
      }
      vm(a);
    }, ym = gm;
    function bm(a) {
      try {
        var c = vt.getStreamFromFD(a);
        return b.close(c), 0;
      } catch (h) {
        if (typeof b > "u" || h.name !== "ErrnoError") throw h;
        return h.errno;
      }
    }
    var wm = (a, c, h, m) => {
      for (var k = 0, M = 0; M < h; M++) {
        var R = Me[c >> 2], $ = Me[c + 4 >> 2];
        c += 8;
        var X = b.read(a, Oe, R, $, m);
        if (X < 0) return -1;
        if (k += X, X < $) break;
      }
      return k;
    };
    function km(a, c, h, m) {
      try {
        var k = vt.getStreamFromFD(a), M = wm(k, c, h);
        return Me[m >> 2] = M, 0;
      } catch (R) {
        if (typeof b > "u" || R.name !== "ErrnoError") throw R;
        return R.errno;
      }
    }
    var _m = 9007199254740992, Sm = -9007199254740992, xm = (a) => a < Sm || a > _m ? NaN : Number(a);
    function Tm(a, c, h, m) {
      c = xm(c);
      try {
        if (isNaN(c)) return 61;
        var k = vt.getStreamFromFD(a);
        return b.llseek(k, c, h), De[m >> 3] = BigInt(k.position), k.getdents && c === 0 && h === 0 && (k.getdents = null), 0;
      } catch (M) {
        if (typeof b > "u" || M.name !== "ErrnoError") throw M;
        return M.errno;
      }
    }
    var Em = (a, c, h, m) => {
      for (var k = 0, M = 0; M < h; M++) {
        var R = Me[c >> 2], $ = Me[c + 4 >> 2];
        c += 8;
        var X = b.write(a, Oe, R, $, m);
        if (X < 0) return -1;
        if (k += X, X < $) break;
      }
      return k;
    };
    function Am(a, c, h, m) {
      try {
        var k = vt.getStreamFromFD(a), M = Em(k, c, h);
        return Me[m >> 2] = M, 0;
      } catch (R) {
        if (typeof b > "u" || R.name !== "ErrnoError") throw R;
        return R.errno;
      }
    }
    var Mm = (...a) => b.createPath(...a), Pm = (...a) => b.unlink(...a), Cm = (...a) => b.createLazyFile(...a), Lm = (...a) => b.createDevice(...a);
    b.createPreloadedFile = Bt, b.preloadFile = ht, b.staticInit(), ya(), _p(), P(vr.length === 5 * 2);
    {
      if (t.noExitRuntime && (ge = t.noExitRuntime), t.preloadPlugins && (st = t.preloadPlugins), t.print && (A = t.print), t.printErr && (L = t.printErr), t.wasmBinary && (T = t.wasmBinary), Om(), t.arguments && t.arguments, t.thisProgram && t.thisProgram, P(typeof t.memoryInitializerPrefixURL > "u", "Module.memoryInitializerPrefixURL option was removed, use Module.locateFile instead"), P(typeof t.pthreadMainPrefixURL > "u", "Module.pthreadMainPrefixURL option was removed, use Module.locateFile instead"), P(typeof t.cdInitializerPrefixURL > "u", "Module.cdInitializerPrefixURL option was removed, use Module.locateFile instead"), P(typeof t.filePackagePrefixURL > "u", "Module.filePackagePrefixURL option was removed, use Module.locateFile instead"), P(typeof t.read > "u", "Module.read option was removed"), P(typeof t.readAsync > "u", "Module.readAsync option was removed (modify readAsync in JS)"), P(typeof t.readBinary > "u", "Module.readBinary option was removed (modify readBinary in JS)"), P(typeof t.setWindowTitle > "u", "Module.setWindowTitle option was removed (modify emscripten_set_window_title in JS)"), P(typeof t.TOTAL_MEMORY > "u", "Module.TOTAL_MEMORY has been renamed Module.INITIAL_MEMORY"), P(typeof t.ENVIRONMENT > "u", "Module.ENVIRONMENT has been deprecated. To force the environment, use the ENVIRONMENT compile-time option (for example, -sENVIRONMENT=web or -sENVIRONMENT=node)"), P(typeof t.STACK_SIZE > "u", "STACK_SIZE can no longer be set at runtime.  Use -sSTACK_SIZE at link time"), P(typeof t.wasmMemory > "u", "Use of `wasmMemory` detected.  Use -sIMPORTED_MEMORY to define wasmMemory externally"), P(typeof t.INITIAL_MEMORY > "u", "Detected runtime INITIAL_MEMORY setting.  Use -sIMPORTED_MEMORY to define wasmMemory dynamically"), t.preInit) for (typeof t.preInit == "function" && (t.preInit = [
        t.preInit
      ]); t.preInit.length > 0; ) t.preInit.shift()();
      K("preInit");
    }
    t.addRunDependency = et, t.removeRunDependency = qe, t.FS_preloadFile = ht, t.FS_unlink = Pm, t.FS_createPath = Mm, t.FS_createDevice = Lm, t.FS = b, t.FS_createDataFile = nr, t.FS_createLazyFile = Cm;
    var Rm = [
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
    Rm.forEach(he);
    var Im = [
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
    Im.forEach(_e3);
    function Om() {
      Se("fetchSettings"), Se("logReadFiles"), Se("loadSplitModule"), Se("onMalloc"), Se("onRealloc"), Se("onFree"), Se("onSbrkGrow");
    }
    var _u = ke("___getTypeName"), Ta = ke("_malloc"), Ur = ke("_free"), Ea = ke("_fflush"), Aa = ke("_emscripten_stack_get_end"), Su = ke("_strerror"), xu = ke("_emscripten_stack_init"), Xi = ke("wasmMemory"), Ma = ke("wasmTable");
    function Fm(a) {
      P(typeof a.__getTypeName < "u", "missing Wasm export: __getTypeName"), P(typeof a.malloc < "u", "missing Wasm export: malloc"), P(typeof a.free < "u", "missing Wasm export: free"), P(typeof a.fflush < "u", "missing Wasm export: fflush"), P(typeof a.emscripten_stack_get_end < "u", "missing Wasm export: emscripten_stack_get_end"), P(typeof a.emscripten_stack_get_base < "u", "missing Wasm export: emscripten_stack_get_base"), P(typeof a.strerror < "u", "missing Wasm export: strerror"), P(typeof a.emscripten_stack_init < "u", "missing Wasm export: emscripten_stack_init"), P(typeof a.emscripten_stack_get_free < "u", "missing Wasm export: emscripten_stack_get_free"), P(typeof a._emscripten_stack_restore < "u", "missing Wasm export: _emscripten_stack_restore"), P(typeof a._emscripten_stack_alloc < "u", "missing Wasm export: _emscripten_stack_alloc"), P(typeof a.emscripten_stack_get_current < "u", "missing Wasm export: emscripten_stack_get_current"), P(typeof a.memory < "u", "missing Wasm export: memory"), P(typeof a.__indirect_function_table < "u", "missing Wasm export: __indirect_function_table"), _u = Q("__getTypeName", 1), Ta = Q("malloc", 1), Ur = Q("free", 1), Ea = Q("fflush", 1), Aa = a.emscripten_stack_get_end, a.emscripten_stack_get_base, Su = Q("strerror", 1), xu = a.emscripten_stack_init, a.emscripten_stack_get_free, a._emscripten_stack_restore, a._emscripten_stack_alloc, a.emscripten_stack_get_current, Xi = t.wasmMemory = a.memory, Ma = a.__indirect_function_table;
    }
    var Tu = {
      __assert_fail: Tt,
      __cxa_throw: qt,
      __syscall_fcntl64: Ge,
      __syscall_ioctl: tt,
      __syscall_openat: gt,
      _abort_js: dt,
      _embind_register_bigint: rn,
      _embind_register_bool: rr,
      _embind_register_class: Tp,
      _embind_register_class_constructor: Pp,
      _embind_register_class_function: Cp,
      _embind_register_class_property: Lp,
      _embind_register_constant: Rp,
      _embind_register_emval: Op,
      _embind_register_enum: Dp,
      _embind_register_enum_value: Np,
      _embind_register_float: Bp,
      _embind_register_function: Up,
      _embind_register_integer: Wp,
      _embind_register_memory_view: zp,
      _embind_register_std_string: Hp,
      _embind_register_std_wstring: Jp,
      _embind_register_void: Qp,
      _emval_create_invoker: rm,
      _emval_decref: _a,
      _emval_incref: sm,
      _emval_invoke: im,
      _emval_new_array: om,
      _emval_new_cstring: am,
      _emval_new_object: lm,
      _emval_run_destructors: cm,
      _emval_set_property: um,
      emscripten_date_now: dm,
      emscripten_resize_heap: mm,
      exit: ym,
      fd_close: bm,
      fd_read: km,
      fd_seek: Tm,
      fd_write: Am
    }, Eu;
    function Dm() {
      xu(), N();
    }
    function Pa() {
      if (j > 0) {
        xe = Pa;
        return;
      }
      if (Dm(), se(), j > 0) {
        xe = Pa;
        return;
      }
      function a() {
        var _a3;
        P(!Eu), Eu = true, t.calledRun = true, !B && (ve(), D == null ? void 0 : D(t), (_a3 = t.onRuntimeInitialized) == null ? void 0 : _a3.call(t), K("onRuntimeInitialized"), P(!t._main, 'compiled without a main, but one is present. if you added it from JS, use Module["onRuntimeInitialized"]'), ie());
      }
      t.setStatus ? (t.setStatus("Running..."), setTimeout(() => {
        setTimeout(() => t.setStatus(""), 1), a();
      }, 1)) : a(), G();
    }
    function Nm() {
      var _a3;
      var a = A, c = L, h = false;
      A = L = (X) => {
        h = true;
      };
      try {
        Ea(0);
        for (var m of [
          "stdout",
          "stderr"
        ]) {
          var k = b.analyzePath("/dev/" + m);
          if (!k) return;
          var M = k.object, R = M.rdev, $ = fn.ttys[R];
          ((_a3 = $ == null ? void 0 : $.output) == null ? void 0 : _a3.length) && (h = true);
        }
      } catch {
      }
      A = a, L = c, h && Ue("stdio streams had content in them that was not flushed. you should set EXIT_RUNTIME to 1 (see the Emscripten FAQ), or make sure to emit a newline when you printf etc.");
    }
    var ks;
    ks = await oe(), Pa(), ue ? e = t : e = new Promise((a, c) => {
      D = a, V = c;
    });
    for (const a of Object.keys(t)) a in n || Object.defineProperty(n, a, {
      configurable: true,
      get() {
        we(`Access to module property ('${a}') is no longer possible via the module constructor argument; Instead, use the result of the module constructor.`);
      }
    });
    return e;
  }
  const ir = (n) => n;
  function kl(n) {
    return true;
  }
  let Qi = null;
  function cv() {
    return Qi || (Qi = lv({
      print: (n) => console.log("micropolisengine:", n),
      printErr: (n) => console.error("micropolisengine: ERROR:", n),
      setStatus: (n) => console.log("micropolisengine: status:", n),
      locateFile: (n) => ir(n.startsWith("/") ? n : `/${n}`),
      onRuntimeInitialized: () => console.log("micropolisengine: runtime initialized")
    }), Qi);
  }
  function sh(n) {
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
  function Lu(n, e) {
    const t = sh(n);
    if (!t) return null;
    const r = e.getMapAddress() / 2, s = r + e.getMapSize() / 2, o = t.subarray(r, s), l = e.getMopAddress() / 2, u = l + e.getMopSize() / 2, d = t.subarray(l, u);
    return {
      mapData: o,
      mopData: d
    };
  }
  let Rr = null, Qn = null;
  const Fa = "__MICROPOLIS_SINGLETON__";
  function Sc() {
    const n = globalThis;
    return n[Fa] || (n[Fa] = {
      simulator: null,
      engine: null,
      viewCount: 0
    }), n[Fa];
  }
  async function uv() {
    const n = Sc();
    return n.engine ? (Rr = n.engine, Rr) : Rr ? (n.engine = Rr, Rr) : (Rr = await cv(), n.engine = Rr, Rr);
  }
  class dv {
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
      __publicField(this, "speed", Vs(ea));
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
      if (this.disposed = false, this.micropolisengine = await uv(), this.micropolisengine === null) {
        console.warn("MicropolisSimulator: error loading engine module.");
        return;
      }
      if (this.micropolis = new Rr.Micropolis(), this.micropolis === null) {
        console.warn("MicropolisSimulator: error creating Micropolis instance.");
        return;
      }
      e ? (this.callback = new this.micropolisengine.JSCallback(e), this.micropolis.setCallback(this.callback, this)) : this.callback = null, this.render = t || (() => {
      });
      const r = Lu(this.micropolisengine, this.micropolis);
      r ? (this.mapData = r.mapData, this.mopData = r.mopData) : console.warn("MicropolisSimulator: HEAPU16 view unavailable; mapData/mopData left null"), this.micropolis.init(), this.isInitialized = true;
    }
    syncMapViews() {
      if (!this.micropolisengine || !this.micropolis) return false;
      const e = Lu(this.micropolisengine, this.micropolis);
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
      var _a, _b2, _c2;
      this.disposed || (this.ticks % (((_a = this.speed) == null ? void 0 : _a.every) ?? 1) === 0 && ((_b2 = this.micropolis) == null ? void 0 : _b2.simTick()), this.ticks += 1, (_c2 = this.micropolis) == null ? void 0 : _c2.animateTiles(), this.drawViews());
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
      var _a;
      this.tileSet = e, this.fillMopTiles(e), this.render(), (_a = this.onTileSetChange) == null ? void 0 : _a.call(this, e);
    }
    setSpeed(e) {
      var _a;
      this.speed = e;
      const t = this.micropolis;
      if (t) {
        const r = t.simPaused;
        t.simPaused = false, t.setSpeed(e.engineSpeed), t.simPaused = r, t.setPasses(e.passes);
      }
      this.paused ? this.pausedFramesPerSecond = e.ticksPerSecond : this.setFramesPerSecond(e.ticksPerSecond), (_a = this.onSpeedChange) == null ? void 0 : _a.call(this, e);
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
      var _a;
      const t = this.paused;
      this.paused = e, this.micropolis.simPaused = e, (_a = this.onPausedChange) == null ? void 0 : _a.call(this, e), !t && e ? (this.framesPerSecond !== 0 && (this.pausedFramesPerSecond = this.framesPerSecond), this.setFramesPerSecond(0)) : t && !e ? (this.framesPerSecond = this.pausedFramesPerSecond, this.setFramesPerSecond(this.framesPerSecond)) : this.resetFramesPerSecond(), this.tick();
    }
    dispose() {
      var _a, _b2, _c2, _d2;
      this.tickIntervalId !== null && (clearInterval(this.tickIntervalId), this.tickIntervalId = null), this.disposed = true, this.render = () => {
      };
      try {
        (_b2 = (_a = this.callback) == null ? void 0 : _a.delete) == null ? void 0 : _b2.call(_a);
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
  async function hv(n, e) {
    const t = Sc();
    if (t.simulator && (Qn = t.simulator), Qn ? Qn.registerRenderCallback(e || (() => {
    })) : (Qn = new dv(), await Qn.initialize(n, e), Qn.registerRenderCallback(e || (() => {
    })), Qn.loadDefaultCityOnce(), Qn.micropolis.enableDisasters = true, Qn.setSpeed(Qn.speed), Qn.setPaused(false), t.simulator = Qn), t.viewCount = (t.viewCount || 0) + 1, t.viewCount === 1) try {
      Qn.setPaused(false);
    } catch {
    }
    return Qn;
  }
  function fv(n) {
    const e = Sc();
    if (e.simulator && (n && e.simulator.unregisterRenderCallback(n), e.viewCount = Math.max(0, (e.viewCount || 0) - 1), e.viewCount, e.viewCount === 0)) try {
      e.simulator.setPaused(true);
    } catch {
    }
  }
  const pv = {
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
  }, xc = 1e3;
  let ih = "";
  function oh(n) {
    ih = n;
  }
  function Us(n) {
    return n < 0 ? "" : n === xc ? `You have started playing ${ih || "your city"}.` : pv[n] ?? `City message #${n}`;
  }
  const ah = /* @__PURE__ */ new Set([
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
  ]), mv = /* @__PURE__ */ new Set([
    20,
    23,
    41,
    42
  ]), wr = [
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
  ], lh = "micropolis-tile-set";
  function vv() {
    var _a;
    try {
      const n = Number((_a = globalThis.localStorage) == null ? void 0 : _a.getItem(lh));
      return Number.isInteger(n) && n >= 0 && n < wr.length ? n : 0;
    } catch {
      return 0;
    }
  }
  function Tc(n) {
    var _a;
    try {
      (_a = globalThis.localStorage) == null ? void 0 : _a.setItem(lh, String(n));
    } catch {
    }
  }
  let cn = ne(null);
  function In() {
    var _a;
    const n = (_a = i(cn)) == null ? void 0 : _a.micropolis;
    if (!n) throw new Error("micropolisReactive: attach MicropolisSimulator before engine access");
    return n;
  }
  let Ro = ne(0), cs = ne(0), us = ne(0), Ti = ne(""), _l = ne(""), Sl = ne(0), xl = ne(0), Tl = ne(0), Io = ne(0), Oo = ne(0), Fo = ne(1), pi = ne(false), Da = ne(Wt(ea)), El = ne(0), Na = ne(0), Do = ne(0), Dn = ne(0), Ru = ne(0), Iu = ne(Wt({
    x: 0,
    y: 0,
    w: 0,
    h: 0
  })), No = ne(0), bo = ne(0), Al = ne(0), Ml = ne(-1), Pl = ne(0), Cl = ne(0), Ll = ne(false), Rl = ne(false), ai = ne(false), wo = ne(Wt({
    visible: false
  })), Il = ne(0), Ol = ne(0), Fl = ne(0);
  function sn() {
    var _a, _b2;
    const n = (_a = i(cn)) == null ? void 0 : _a.micropolis;
    n && (C(Ro, n.totalFunds, true), C(cs, n.cityYear, true), C(us, n.cityMonth, true), C(Ti, n.cityName, true), oh(i(Ti)), C(_l, n.cityFileName, true), C(Io, ((_b2 = n.gameLevel) == null ? void 0 : _b2.value) ?? Number(n.gameLevel), true), C(Oo, n.simSpeed, true), C(Fo, n.simPasses, true), C(pi, n.simPaused, true), C(Do, n.cityTax, true), C(Il, n.cityPop, true), C(Ol, n.cityScore, true), C(Fl, n.cityTime, true));
  }
  let $a = null, $o = ne(null), ch = null, uh = null, Dl = null;
  const Nl = /* @__PURE__ */ new Set();
  let $l = false;
  function Ba() {
    $l = true;
    for (const n of Nl) try {
      n();
    } catch (e) {
      console.warn("a city-replaced listener failed:", e);
    }
  }
  const Bl = /* @__PURE__ */ new Set();
  let Ul = ne(Wt({
    strength: 0,
    at: 0
  }));
  const Ou = 2e3;
  let ss = Wt([]);
  class gv {
    autoGoto(e, t, r, s, o) {
      var _a;
      (_a = i($o)) == null ? void 0 : _a(r, s, true);
    }
    didGenerateMap(e, t, r) {
      sn(), Zt(Dn), Ba();
    }
    didLoadCity(e, t, r) {
      sn(), Zt(Dn), Ba();
    }
    didLoadScenario(e, t, r, s) {
      sn(), Ba();
    }
    didLoseGame(e, t) {
      sn();
    }
    didSaveCity(e, t, r) {
      sn();
    }
    didTool(e, t, r, s, o) {
      Zt(Dn);
    }
    didWinGame(e, t) {
      sn();
    }
    didntLoadCity(e, t, r) {
    }
    didntSaveCity(e, t, r) {
    }
    makeSound(e, t, r, s, o, l) {
      ch == null ? void 0 : ch(r, s, o, l);
    }
    newGame(e, t) {
      sn(), Zt(Dn);
    }
    saveCityAs(e, t, r) {
      sn();
    }
    sendMessage(e, t, r, s, o, l, u) {
      var _a, _b2, _c2;
      C(Ml, r, true), C(Pl, s, true), C(Cl, o, true), C(Ll, l, true), C(Rl, u, true);
      const d = ss[ss.length - 1];
      if (r > 0 && !(d && d.index === r && d.year === i(cs) && d.month === i(us))) {
        ss.push({
          index: r,
          x: s,
          y: o,
          picture: l,
          important: u,
          year: i(cs),
          month: i(us)
        });
        for (const f of Bl) try {
          f({
            index: r,
            x: s,
            y: o,
            important: u,
            year: i(cs),
            month: i(us)
          });
        } catch (v) {
          console.warn("a city message listener failed:", v);
        }
        s >= 0 && o >= 0 && ah.has(r) && ((_b2 = (_a = i(cn)) == null ? void 0 : _a.micropolis) == null ? void 0 : _b2.autoGoto) && ((_c2 = i($o)) == null ? void 0 : _c2(s, o, true)), ss.length > Ou && ss.splice(0, ss.length - Ou);
      }
    }
    showBudgetAndWait(e, t) {
      C(ai, true), Zt(No), uh == null ? void 0 : uh();
    }
    showZoneStatus(e, t, r, s, o, l, u, d, f, v) {
      C(wo, {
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
      Zt(Dn), C(Ul, {
        strength: r,
        at: performance.now()
      }, true), Dl == null ? void 0 : Dl(r);
    }
    startGame(e, t) {
      sn();
    }
    startScenario(e, t, r) {
      sn();
    }
    updateBudget(e, t) {
      Zt(No);
    }
    updateCityName(e, t, r) {
      C(Ti, r, true), oh(r);
    }
    updateDate(e, t, r, s) {
      C(cs, r, true), C(us, s, true), $l && ($l = false, this.sendMessage(e, t, xc, 60, 50, false, true));
    }
    updateDemand(e, t, r, s, o) {
      C(Sl, r, true), C(xl, s, true), C(Tl, o, true);
    }
    updateEvaluation(e, t) {
      Zt(bo);
    }
    updateFunds(e, t, r) {
      C(Ro, r, true);
    }
    updateGameLevel(e, t, r) {
      C(Io, r, true);
    }
    updateHistory(e, t) {
      Zt(Al);
    }
    updateMap(e, t) {
      Zt(Dn);
    }
    updateOptions(e, t) {
      Zt(El), sn();
    }
    updatePasses(e, t, r) {
      C(Fo, r, true);
    }
    updatePaused(e, t, r) {
      C(pi, r, true);
    }
    updateSpeed(e, t, r) {
      C(Oo, r, true);
    }
    updateTaxRate(e, t, r) {
      C(Do, r, true);
    }
    delete() {
    }
  }
  const yv = new gv();
  function bv() {
    var _a, _b2, _c2;
    const n = (_a = i(cn)) == null ? void 0 : _a.micropolis;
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
  function dh() {
    var _a;
    const n = (_a = i(cn)) == null ? void 0 : _a.micropolisengine;
    return n ? {
      w: n.WORLD_W,
      h: n.WORLD_H
    } : null;
  }
  function Ua(n, e) {
    const t = dh();
    return !t || n < 0 || e < 0 || n >= t.w || e >= t.h ? null : e * t.w + n;
  }
  const le = {
    get engineCallback() {
      return yv;
    },
    attach(n) {
      var _a;
      C(cn, n, true), n.onPausedChange = (e) => {
        C(pi, e, true);
      }, n.onSpeedChange = (e) => {
        C(Da, e.id, true);
      }, n.onTileSetChange = (e) => {
        C(Na, e, true), Tc(e);
      }, C(Na, n.tileSet ?? 0, true), C(Da, ((_a = n.speed) == null ? void 0 : _a.id) ?? ea, true), sn();
    },
    detach() {
      i(cn) && (i(cn).onPausedChange = null, i(cn).onSpeedChange = null, i(cn).onTileSetChange = null), C(cn, null);
    },
    syncFromEngine: sn,
    get quake() {
      return i(Ul);
    },
    get simulator() {
      return i(cn);
    },
    get wasmModule() {
      var _a;
      return ((_a = i(cn)) == null ? void 0 : _a.micropolisengine) ?? null;
    },
    memory: {
      get mapU16() {
        var _a;
        return ((_a = i(cn)) == null ? void 0 : _a.mapData) ?? null;
      },
      get mopU16() {
        var _a;
        return ((_a = i(cn)) == null ? void 0 : _a.mopData) ?? null;
      },
      get heapU16() {
        var _a;
        const n = (_a = i(cn)) == null ? void 0 : _a.micropolisengine;
        return n ? sh(n) : null;
      },
      get mapWordLength() {
        var _a;
        const n = (_a = i(cn)) == null ? void 0 : _a.micropolis;
        return n ? n.getMapSize() / 2 : 0;
      },
      get mopWordLength() {
        var _a;
        const n = (_a = i(cn)) == null ? void 0 : _a.micropolis;
        return n ? n.getMopSize() / 2 : 0;
      },
      bounds: dh,
      tileLinearIndex: Ua,
      mapByteAddress() {
        var _a, _b2;
        return ((_b2 = (_a = i(cn)) == null ? void 0 : _a.micropolis) == null ? void 0 : _b2.getMapAddress()) ?? 0;
      },
      mopByteAddress() {
        var _a, _b2;
        return ((_b2 = (_a = i(cn)) == null ? void 0 : _a.micropolis) == null ? void 0 : _b2.getMopAddress()) ?? 0;
      }
    },
    peek: {
      scalars: bv,
      tile(n, e) {
        var _a;
        const t = (_a = i(cn)) == null ? void 0 : _a.micropolis;
        return !t || Ua(n, e) === null ? null : t.getTile(n, e);
      }
    },
    poke: {
      setTile(n, e, t) {
        const r = In();
        Ua(n, e) !== null && (r.setTile(n, e, t), Zt(Dn));
      },
      setFunds(n) {
        In().setFunds(n), sn();
      },
      setCityTax(n) {
        In().setCityTax(n), sn();
      },
      setPasses(n) {
        In().setPasses(n), sn();
      },
      setSpeed(n) {
        In().setSpeed(n), sn();
      },
      setGameLevel(n) {
        In().setGameLevel(n), sn();
      },
      pause() {
        In().pause(), sn();
      },
      resume() {
        In().resume(), sn();
      },
      doTool(n, e, t) {
        const r = In().doTool(n, e, t);
        return Zt(Dn), r;
      },
      loadCity(n) {
        const e = In().loadCity(n);
        return sn(), Zt(Dn), e;
      },
      generateSomeRandomCity() {
        In().generateSomeRandomCity(), sn(), Zt(Dn);
      },
      clearMap() {
        In().clearMap(), sn(), Zt(Dn);
      },
      generateMap(n) {
        In().generateMap(n), sn(), Zt(Dn);
      },
      updateMaps() {
        In().updateMaps(), Zt(Dn);
      },
      updateEvaluation() {
        In().updateEvaluation(), Zt(bo);
      },
      updateFundsFromEngine() {
        In().updateFunds(), sn();
      },
      doBudget() {
        In().doBudget(), sn(), C(ai, false);
      },
      setAutoBudget(n) {
        In().setAutoBudget(n), sn();
      },
      bumpMap() {
        Zt(Dn);
      }
    },
    registerMapPan(n) {
      C($o, n, true);
    },
    registerEarthquake(n) {
      Dl = n;
    },
    onCityReplaced(n) {
      return Nl.add(n), () => void Nl.delete(n);
    },
    onCityMessage(n) {
      return Bl.add(n), () => void Bl.delete(n);
    },
    shakeFor(n) {
      Zt(Dn), C(Ul, {
        strength: n,
        at: performance.now()
      }, true), Dl == null ? void 0 : Dl(n);
    },
    registerBudgetWait(n) {
      uh = n;
    },
    get messageLog() {
      return ss;
    },
    registerMapCamera(n) {
      $a = n;
    },
    get mapCamera() {
      return ($a == null ? void 0 : $a.get()) ?? null;
    },
    setMapCamera(n) {
      $a == null ? void 0 : $a.set(n);
    },
    panMapTo(n, e, t = false) {
      var _a;
      (_a = i($o)) == null ? void 0 : _a(n, e, t);
    },
    registerSound(n) {
      ch = n;
    },
    clearBudgetModalRequest() {
      C(ai, false);
    },
    clearZoneStatus() {
      C(wo, {
        visible: false
      }, true);
    },
    get attachedSimulator() {
      return i(cn);
    },
    get totalFunds() {
      return i(Ro);
    },
    get cityYear() {
      return i(cs);
    },
    get cityMonth() {
      return i(us);
    },
    get cityName() {
      return i(Ti);
    },
    get cityFileName() {
      return i(_l);
    },
    get demandR() {
      return i(Sl);
    },
    get demandC() {
      return i(xl);
    },
    get demandI() {
      return i(Tl);
    },
    get gameLevel() {
      return i(Io);
    },
    get simSpeed() {
      return i(Oo);
    },
    get simPasses() {
      return i(Fo);
    },
    get simPaused() {
      return i(pi);
    },
    get speedId() {
      return i(Da);
    },
    get tileSet() {
      return i(Na);
    },
    get optionsRevision() {
      return i(El);
    },
    bumpOptions() {
      Zt(El);
    },
    get cityTax() {
      return i(Do);
    },
    get mapRevision() {
      return i(Dn);
    },
    get mapCameraRevision() {
      return i(Ru);
    },
    bumpMapCameraRevision() {
      Zt(Ru);
    },
    get mapView() {
      return i(Iu);
    },
    setMapView(n, e, t, r) {
      C(Iu, {
        x: n,
        y: e,
        w: t,
        h: r
      }, true);
    },
    get budgetRevision() {
      return i(No);
    },
    get evaluationRevision() {
      return i(bo);
    },
    get historyRevision() {
      return i(Al);
    },
    get messageIndex() {
      return i(Ml);
    },
    get messageX() {
      return i(Pl);
    },
    get messageY() {
      return i(Cl);
    },
    get messagePicture() {
      return i(Ll);
    },
    get messageImportant() {
      return i(Rl);
    },
    get budgetModalRequested() {
      return i(ai);
    },
    get zoneStatus() {
      return i(wo);
    },
    get cityPop() {
      return i(Il);
    },
    get cityScore() {
      return i(Ol);
    },
    get cityTime() {
      return i(Fl);
    },
    get worldWidth() {
      var _a, _b2;
      return ((_b2 = (_a = i(cn)) == null ? void 0 : _a.micropolisengine) == null ? void 0 : _b2.WORLD_W) ?? 0;
    },
    get worldHeight() {
      var _a, _b2;
      return ((_b2 = (_a = i(cn)) == null ? void 0 : _a.micropolisengine) == null ? void 0 : _b2.WORLD_H) ?? 0;
    },
    getSnapshot() {
      var _a, _b2, _c2, _d2;
      return {
        totalFunds: i(Ro),
        cityYear: i(cs),
        cityMonth: i(us),
        cityName: i(Ti),
        cityFileName: i(_l),
        demandR: i(Sl),
        demandC: i(xl),
        demandI: i(Tl),
        gameLevel: i(Io),
        simSpeed: i(Oo),
        simPasses: i(Fo),
        simPaused: i(pi),
        cityTax: i(Do),
        mapRevision: i(Dn),
        budgetRevision: i(No),
        evaluationRevision: i(bo),
        historyRevision: i(Al),
        messageIndex: i(Ml),
        messageX: i(Pl),
        messageY: i(Cl),
        messagePicture: i(Ll),
        messageImportant: i(Rl),
        budgetModalRequested: i(ai),
        zoneStatus: i(wo),
        cityPop: i(Il),
        cityScore: i(Ol),
        cityTime: i(Fl),
        worldWidth: ((_b2 = (_a = i(cn)) == null ? void 0 : _a.micropolisengine) == null ? void 0 : _b2.WORLD_W) ?? 0,
        worldHeight: ((_d2 = (_c2 = i(cn)) == null ? void 0 : _c2.micropolisengine) == null ? void 0 : _d2.WORLD_H) ?? 0
      };
    }
  }, Ss = 1e-6;
  function Wa(n, e, t) {
    return Math.max(e, Math.min(t, n));
  }
  class wv {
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
      this.panX = Wa(e, this.panXMin, this.panXMax), this.panY = Wa(t, this.panYMin, this.panYMax);
    }
    panBy(e, t) {
      this.panTo(this.panX + e, this.panY + t);
    }
    panToKeepWorldAtScreen(e, t) {
      const r = this.effectiveZoom();
      if (Math.abs(r) < Ss || Math.abs(this.tileWidth) < Ss || Math.abs(this.tileHeight) < Ss) return;
      const [s, o] = e, [l, u] = t, d = s - (l - this.screenWidth * this.screenAnchorX) / (r * this.tileWidth), f = o - (u - this.screenHeight * this.screenAnchorY) / (r * this.tileHeight);
      this.panTo(d, f);
    }
    zoomTo(e) {
      this.zoom = Wa(e, this.zoomMin, this.zoomMax);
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
      if (Math.abs(r) < Ss || Math.abs(s) < Ss || Math.abs(o) < Ss) return t.fill(0), t[8] = 1, t;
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
  const kv = [
    "ok",
    "space",
    "bounds",
    "points",
    "_constraints",
    "_meta"
  ];
  function _v(n) {
    return kv.includes(n);
  }
  function Sv(n) {
    return n ? Object.keys(n).filter((e) => !_v(e)) : [];
  }
  function xv(n) {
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
  function Tv(n, e) {
    return xv({
      ok: (n == null ? void 0 : n.ok) ?? true,
      space: (n == null ? void 0 : n.space) ?? "screen",
      bounds: n == null ? void 0 : n.bounds,
      points: n == null ? void 0 : n.points,
      _constraints: n == null ? void 0 : n._constraints,
      _meta: n == null ? void 0 : n._meta,
      ...Ev(n),
      ...e
    });
  }
  function Ev(n) {
    if (!n) return {};
    const e = {};
    for (const t of Sv(n)) e[t] = n[t];
    return e;
  }
  function Av(n, e) {
    let t = false;
    e.frame > n.frame && (n.frame = e.frame);
    for (const r of e.removed ?? []) r in n.values && (delete n.values[r], t = true);
    for (const [r, s] of Object.entries(e.updates ?? {})) {
      const o = n.values[r];
      (!o || JSON.stringify(o) !== JSON.stringify(s)) && (n.values[r] = s, t = true);
    }
    for (const [r, s] of Object.entries(e.propUpdates ?? {})) {
      const o = Tv(n.values[r], s), l = n.values[r];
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
  function Mv(n) {
    return {
      frame: 0,
      values: {}
    };
  }
  function Pv(n, e, t) {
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
  class Ec {
    constructor() {
      __publicField(this, "canvas");
      __publicField(this, "context");
      __publicField(this, "mapData", new Uint16Array(1));
      __publicField(this, "mopData", new Uint16Array(1));
      __publicField(this, "mapWidth", 120);
      __publicField(this, "mapHeight", 100);
      __publicField(this, "viewport", new wv());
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
      this.canvas = e, this.context = t, this.mapData = r, this.mopData = s, this.mapWidth = o, this.mapHeight = l, this.atlasTileWidth = u, this.atlasTileHeight = d, this.tileLayers = f.map((v) => Pv(v, u, d)), this.tileTextureURLs = this.tileLayers.map((v) => v.url), this.panXMax = this.mapWidth, this.panYMax = this.mapHeight, this.syncViewportMapSize();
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
      var _a, _b2;
      const r = ((_a = this.canvas) == null ? void 0 : _a.width) ?? 0, s = ((_b2 = this.canvas) == null ? void 0 : _b2.height) ?? 0, o = this.atlasTileWidth * 4 * this.zoom, l = this.atlasTileHeight * 4 * this.zoom;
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
  class Ac {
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
  function Mc(n, e, t) {
    console.warn(`[${n}] sprite sheet ${e} did not load; its sprites will be missing:`, t);
  }
  const Zs = 24, Cv = [
    1,
    1,
    1,
    1
  ], za = "", Lv = `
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
  class Rv {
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
        code: Lv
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
              arrayStride: Zs * 4,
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
      }), this.upload(za, 1, 1, new Uint8Array([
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
      const u = new Float32Array(l.length * Zs), d = [];
      let f = 0;
      for (const y of l) {
        const _ = y.sheetUrl ?? za, E = this.sheet(_);
        if (typeof E == "string") continue;
        const p = _ !== za;
        let A = p ? y.srcX ?? 0 : 0, L = p ? y.srcY ?? 0 : 0, T = p ? y.srcW ?? E.width : 1, B = p ? y.srcH ?? E.height : 1;
        y.flipX && ([A, T] = [
          A + T,
          -T
        ]), y.flipY && ([L, B] = [
          L + B,
          -B
        ]);
        const P = y.color ?? Cv, O = f * Zs;
        u.set([
          y.x,
          y.y,
          y.w,
          y.h,
          A,
          L,
          T,
          B
        ], O), u.set(P, O + 8), u.set(y.color2 ?? P, O + 12), u.set([
          y.dash ?? 0,
          y.axis === "y" ? 1 : 0,
          y.origin ?? 0,
          y.offset ?? 0
        ], O + 16), u.set([
          y.opacity ?? 1,
          y.rotation ?? 0,
          y.pivotX ?? y.x + y.w / 2,
          y.pivotY ?? y.y + y.h / 2
        ], O + 20);
        const N = d[d.length - 1];
        N && N.bindGroup === E.bindGroup ? N.count++ : d.push({
          bindGroup: E.bindGroup,
          first: f,
          count: 1
        }), f++;
      }
      if (!f) return;
      const v = f * Zs * 4;
      let g = this.buffers[o] ?? null;
      (!g || g.size < v) && (g == null ? void 0 : g.destroy(), g = this.buffers[o] = this.device.createBuffer({
        size: Math.max(1024, 2 ** Math.ceil(Math.log2(v))),
        usage: GPUBufferUsage.VERTEX | GPUBufferUsage.COPY_DST
      })), this.device.queue.writeBuffer(g, 0, u, 0, f * Zs), e.setPipeline(this.pipeline), e.setVertexBuffer(0, g);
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
      return t || (this.sheets.set(e, "loading"), Pc(e).then(({ width: r, height: s, data: o }) => {
        var _a;
        this.upload(e, r, s, o), (_a = this.onSheetLoaded) == null ? void 0 : _a.call(this);
      }).catch((r) => {
        Mc("WebGPUTileRenderer", e, r), this.sheets.set(e, "failed");
      }), "loading");
    }
  }
  async function Pc(n) {
    const e = await fetch(n);
    if (!e.ok) throw new Error(`sprite sheet ${n}: ${e.status}`);
    const t = await createImageBitmap(await e.blob(), {
      premultiplyAlpha: "none",
      colorSpaceConversion: "none"
    }), s = new OffscreenCanvas(t.width, t.height).getContext("2d");
    s.drawImage(t, 0, 0);
    const o = s.getImageData(0, 0, t.width, t.height);
    return Iv(o.data), {
      width: o.width,
      height: o.height,
      data: o.data
    };
  }
  function Iv(n) {
    for (let s = 3; s < n.length; s += 4) if (n[s] < 255) return;
    const [e, t, r] = [
      n[0],
      n[1],
      n[2]
    ];
    for (let s = 0; s < n.length; s += 4) n[s] === e && n[s + 1] === t && n[s + 2] === r && (n[s + 3] = 0);
  }
  function ko(n) {
    return `rgba(${Math.round(n[0] * 255)},${Math.round(n[1] * 255)},${Math.round(n[2] * 255)},${n[3]})`;
  }
  function Ov(n) {
    return !n || n[0] >= 1 && n[1] >= 1 && n[2] >= 1;
  }
  class Fv {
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
        e.globalAlpha = s, r.sheetUrl ? this.drawSheetQuad(e, r) : r.dash && r.color2 ? this.drawDashedQuad(e, r) : (e.fillStyle = ko(r.color ?? [
          1,
          1,
          1,
          1
        ]), e.fillRect(r.x, r.y, r.w, r.h)), e.restore();
      }
    }
    drawFrames(e, t, r) {
      for (const s of t) Nv(e, s, r);
    }
    drawSheetQuad(e, t) {
      const r = this.sheet(t.sheetUrl);
      if (typeof r == "string") return;
      const s = t.srcX ?? 0, o = t.srcY ?? 0, l = t.srcW ?? r.width, u = t.srcH ?? r.height;
      let d = r, f = s, v = o;
      const g = t.color;
      if (!Ov(g)) {
        const y = this.scratch ?? (this.scratch = document.createElement("canvas"));
        (y.width < l || y.height < u) && (y.width = Math.max(y.width, l), y.height = Math.max(y.height, u));
        const _ = y.getContext("2d");
        _.globalCompositeOperation = "copy", _.drawImage(r, s, o, l, u, 0, 0, l, u), _.globalCompositeOperation = "multiply", _.fillStyle = ko([
          g[0],
          g[1],
          g[2],
          1
        ]), _.fillRect(0, 0, l, u), _.globalCompositeOperation = "destination-in", _.drawImage(r, s, o, l, u, 0, 0, l, u), _.globalCompositeOperation = "source-over", d = y, f = 0, v = 0;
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
      Dv(Math.ceil(o), f, (v, g, y) => {
        e.fillStyle = ko(y), r ? e.fillRect(t.x, t.y + v, t.w, g) : e.fillRect(t.x + v, t.y, g, t.h);
      });
    }
    sheet(e) {
      const t = this.sheets.get(e);
      return t || (this.sheets.set(e, "loading"), Pc(e).then(({ width: r, height: s, data: o }) => {
        var _a;
        const l = document.createElement("canvas");
        l.width = r, l.height = s, l.getContext("2d").putImageData(new ImageData(o, r, s), 0, 0), this.sheets.set(e, l), (_a = this.onSheetLoaded) == null ? void 0 : _a.call(this);
      }).catch((r) => {
        Mc("CanvasTileRenderer", e, r), this.sheets.set(e, "failed");
      }), "loading");
    }
  }
  function Dv(n, e, t) {
    let r = 0;
    for (; r < n; ) {
      const s = e(r);
      let o = r + 1;
      for (; o < n && e(o) === s; ) o++;
      t(r, o - r, s), r = o;
    }
  }
  function Nv(n, e, t) {
    const { l: r, t: s, r: o, b: l } = e, u = e.inner, d = e.code, f = e.outer, v = u + d + f;
    if (v <= 0) return;
    const g = u + d, y = r - g, _ = s - g, E = o + g, p = l + g, A = E - y, L = p - _, T = (e.march ?? 0) * t, B = (G, K) => {
      const ke = G + 0.5, Se = K + 0.5, Ee = Math.floor(Math.max(r - ke, ke - o, s - Se, Se - l));
      if (Ee < 0 || Ee >= v) return null;
      const he = Se < s, _e3 = Se > l, D = !he && !_e3 && ke < r, V = he || D;
      if (Ee < u) return V ? e.innerTL : e.innerBR;
      if (Ee < g) {
        if (e.dash <= 0) return e.code1;
        let ue;
        he ? ue = ke - y : !D && !_e3 ? ue = A + (Se - _) : _e3 ? ue = A + L + (E - ke) : ue = 2 * A + L + (p - Se);
        const H = Math.floor((ue - T) / e.dash);
        return H - 2 * Math.floor(H / 2) > 0.5 ? e.code2 : e.code1;
      }
      return V ? e.outerTL : e.outerBR;
    }, P = (G, K, ke, Se, Ee) => {
      !Se || Se[3] <= 0 || (n.fillStyle = ko(Se), Ee ? n.fillRect(G, K, 1, ke) : n.fillRect(G, K, ke, 1));
    }, O = (G) => {
      const K = r - v;
      let ke = 0;
      const Se = o - r + 2 * v;
      for (; ke < Se; ) {
        const Ee = B(K + ke, G);
        let he = ke + 1;
        for (; he < Se && B(K + he, G) === Ee; ) he++;
        P(K + ke, G, he - ke, Ee, false), ke = he;
      }
    };
    for (let G = s - v; G < s; G++) O(G);
    for (let G = l; G < l + v; G++) O(G);
    const N = (G) => {
      let K = 0;
      const ke = l - s;
      for (; K < ke; ) {
        const Se = B(G, s + K);
        let Ee = K + 1;
        for (; Ee < ke && B(G, s + Ee) === Se; ) Ee++;
        P(G, s + K, Ee - K, Se, true), K = Ee;
      }
    };
    for (let G = r - v; G < r; G++) N(G);
    for (let G = o; G < o + v; G++) N(G);
  }
  function Cc() {
    return {
      sprites: [],
      extra: [],
      tileCursors: [],
      pointers: [],
      cursorScale: "auto",
      cursorSteps: Jm,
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
  const $v = 0.6;
  function ta(n, e) {
    return n.cursorScale !== "auto" ? Math.max(1, Math.round(n.cursorScale)) : ev(e.devicePixelsPerTile(), n.cursorSteps);
  }
  function Lc(n) {
    return n.show.tileCursors && n.tileCursors.some((e) => !!e.march || !!e.throb);
  }
  function Rc(n, e, t) {
    if (!n.show.tileCursors) return [];
    const r = Cu[n.palette] ?? Cu.x11, s = ta(n, e), o = n.cursorStyle, l = 0.5 - 0.5 * Math.cos(2 * Math.PI * t / $v);
    return n.tileCursors.map((u) => {
      const [d, f] = e.worldTileToDevice(u.tileX, u.tileY), [v, g] = e.worldTileToDevice(u.tileX + u.tilesW, u.tileY + u.tilesH), y = s + Math.round((u.throb ?? 0) * s * l), _ = Qm(u, r, o.look ?? "bevel");
      return {
        l: Ji(d),
        t: Ji(f),
        r: Ji(v),
        b: Ji(g),
        inner: (o.inner ?? 1) * y,
        code: (o.color ?? 1) * y,
        outer: (o.outer ?? 1) * y,
        dash: _.dashed ? (o.dash ?? 4) * s : 0,
        march: (u.march ?? 0) * s,
        ..._
      };
    });
  }
  function Ic(n, e) {
    if (!n.show.pointers) return [];
    const t = n.pointerScale === "auto" ? Math.max(1, Math.round(e.backingStoreScale())) : n.pointerScale;
    return n.pointers.flatMap((r) => Zm(r, t));
  }
  class hh extends Ec {
    constructor() {
      super();
      __publicField(this, "atlases", []);
      __publicField(this, "overlayCanvas", new Fv());
      __publicField(this, "drawnTiles", null);
      __publicField(this, "drawnKey", "");
      __publicField(this, "drawnAtlas", null);
      __publicField(this, "drawnMap", null);
      __publicField(this, "drawnMop", null);
      __publicField(this, "overlays", Cc());
      __publicField(this, "onNeedsRender", null);
      this.overlayCanvas.onSheetLoaded = () => {
        var _a;
        return (_a = this.onNeedsRender) == null ? void 0 : _a.call(this);
      };
    }
    cursorUnit() {
      return ta(this.overlays, this);
    }
    animating() {
      return Lc(this.overlays);
    }
    async initialize(e, t, r, s, o, l, u, d, f) {
      await super.initialize(e, t, r, s, o, l, u, d, f), this.context = t, this.zoom = 1, this.atlases = await Promise.all(this.tileLayers.map((v) => v.url ? Bv(v) : null));
    }
    render() {
      var _a;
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
      ].join(","), r = !Fu(this.drawnMap, this.mapData) || !Fu(this.drawnMop, this.mopData);
      if (!this.drawnTiles || t !== this.drawnKey || e !== this.drawnAtlas || r) {
        const s = tv({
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
            tileset_url: ((_a = this.tileTextureURLs) == null ? void 0 : _a[this.tileLayer]) ?? void 0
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
        const o = nv(s, this.mapData, e, this.mopData), l = new Uint8ClampedArray(o.data), u = this.drawnTiles ?? (this.drawnTiles = document.createElement("canvas"));
        u.width = o.width, u.height = o.height, u.getContext("2d").putImageData(new ImageData(l, o.width, o.height), 0, 0), this.drawnKey = t, this.drawnAtlas = e, this.drawnMap = Du(this.drawnMap, this.mapData), this.drawnMop = Du(this.drawnMop, this.mopData);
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
      this.overlayCanvas.drawFrames(e, Rc(t, this, r), r), this.overlayCanvas.drawQuads(e, Ic(t, this)), e.restore();
    }
  }
  function Fu(n, e) {
    if (!n || !e || n.length !== e.length) return false;
    for (let t = 0; t < n.length; t++) if (n[t] !== e[t]) return false;
    return true;
  }
  function Du(n, e) {
    return e ? ((!n || n.length !== e.length) && (n = new Uint16Array(e.length)), n.set(e), n) : null;
  }
  async function Bv(n) {
    const e = await Uv(n.url), t = document.createElement("canvas");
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
  function Uv(n) {
    return new Promise((e, t) => {
      const r = new Image();
      r.crossOrigin = "anonymous", r.onload = () => e(r), r.onerror = () => t(new Error(`Failed to load tile atlas: ${n}`)), r.src = n;
    });
  }
  const Wv = `
vec2 hash2(uvec3 seed) {
	uvec3 v = seed * 1664525u + 1013904223u;
	v.x += v.y * v.z; v.y += v.z * v.x; v.z += v.x * v.y;
	v ^= v >> uvec3(16u);
	v.x += v.y * v.z; v.y += v.z * v.x; v.z += v.x * v.y;
	return vec2(v.xy) / 4294967296.0;
}`, zv = `#version 300 es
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
}`, jv = `#version 300 es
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
${Wv}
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
}`, Hv = `#version 300 es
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
}`, Vv = `#version 300 es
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
}`, qv = `#version 300 es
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
}`, Yv = `#version 300 es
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
}`, ei = 24, Zi = 36, Gv = [
    1,
    1,
    1,
    1
  ], ja = "";
  function Xv(n, e, t) {
    const r = n.atlasWidth ?? e - n.atlasX, s = n.atlasHeight ?? t - n.atlasY, o = Math.max(1, Math.floor(r / n.strideX)), l = Math.max(1, Math.floor(s / n.strideY)), u = o * l, d = n.tileCount ?? u, f = n.tilesPerSet ?? d, v = n.rowsPerSet ?? Math.max(1, Math.ceil(f / o)), g = Math.max(1, Math.floor(s / (v * n.strideY)));
    return {
      tilesPerRow: o,
      tilesPerSet: f,
      rowsPerSet: v,
      setsPerTexture: g,
      tileCount: d
    };
  }
  const Kv = {
    alpha: false,
    antialias: false,
    depth: false,
    stencil: false,
    premultipliedAlpha: true,
    preserveDrawingBuffer: false,
    powerPreference: "high-performance"
  };
  class Wl extends Ec {
    constructor() {
      super(...arguments);
      __publicField(this, "dither", true);
      __publicField(this, "ditherFrame", 0);
      __publicField(this, "overlays", Cc());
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
      __publicField(this, "errors", new Ac("[WebGLTileRenderer]"));
      __publicField(this, "destroyed", false);
      __publicField(this, "framesSinceErrorCheck", 0);
      __publicField(this, "lostTimer", null);
    }
    fail(e) {
      var _a;
      this.failure !== null || this.destroyed || (this.failure = e, console.error(`[WebGLTileRenderer] giving up: ${e}`), (_a = this.onFailure) == null ? void 0 : _a.call(this, e));
    }
    destroy() {
      var _a, _b2;
      this.destroyed = true, this.lostTimer && clearTimeout(this.lostTimer), (_b2 = (_a = this.gl) == null ? void 0 : _a.getExtension("WEBGL_lose_context")) == null ? void 0 : _b2.loseContext();
    }
    async initialize(e, t, r, s, o, l, u, d, f) {
      await super.initialize(e, t, r, s, o, l, u, d, f), this.context = t, this.gl = t, this.zoom = 1, this.tileImages = await Promise.all(this.tileLayers.map((v) => v.url ? Jv(v.url) : null)), this.createResources(), e.addEventListener("webglcontextlost", (v) => {
        v.preventDefault(), this.lost = true, !this.destroyed && (console.warn("[WebGLTileRenderer] WebGL context lost; waiting for the browser to give it back"), this.lostTimer = setTimeout(() => this.fail("WebGL context lost and not restored within 5 seconds"), 5e3));
      }), e.addEventListener("webglcontextrestored", () => {
        var _a;
        if (this.lostTimer && clearTimeout(this.lostTimer), this.lostTimer = null, !this.destroyed) {
          console.warn("[WebGLTileRenderer] WebGL context restored; making its textures and shaders again");
          try {
            this.lost = false, this.sheets = /* @__PURE__ */ new Map(), this.createResources(), (_a = this.onNeedsRender) == null ? void 0 : _a.call(this);
          } catch (v) {
            this.fail(`could not start again after the context came back: ${v instanceof Error ? v.message : String(v)}`);
          }
        }
      });
    }
    cursorUnit() {
      return ta(this.overlays, this);
    }
    animating() {
      return Lc(this.overlays);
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
      if (this.drawFrames(Rc(f, this, v), r, s, v), this.drawQuads(Ic(f, this), r, s), e.bindVertexArray(null), ++this.framesSinceErrorCheck >= 120) {
        this.framesSinceErrorCheck = 0;
        for (let g = e.getError(), y = 0; g !== e.NO_ERROR && y < 8 && g !== e.CONTEXT_LOST_WEBGL; g = e.getError(), y++) this.errors.report(`WebGL error 0x${g.toString(16)} while drawing`);
      }
    }
    createResources() {
      const e = this.gl;
      e.pixelStorei(e.UNPACK_ALIGNMENT, 1), e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false), e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL, false), e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL, e.NONE), this.tileProgram = Ha(e, zv, jv), this.quadProgram = Ha(e, Hv, Vv), this.frameProgram = Ha(e, qv, Yv), this.vao = e.createVertexArray(), [this.quadVao, this.quadBuffer] = $u(e, ei / 4), [this.frameVao, this.frameBuffer] = $u(e, Zi / 4), this.mapTexture = this.createMapTexture(), this.mopTexture = this.createMapTexture(), this.tileLayersGl = this.tileLayers.map((t, r) => {
        const s = this.tileImages[r];
        return s ? {
          layer: t,
          texture: Va(e, s),
          width: s.width,
          height: s.height,
          info: Xv(t, s.width, s.height)
        } : null;
      }), this.sheets.set(ja, {
        texture: Va(e, new Uint8Array([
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
      const s = this.gl, o = this.quadProgram, l = new Float32Array(e.length * ei), u = [];
      let d = 0;
      for (const f of e) {
        const v = f.sheetUrl ?? ja, g = this.sheet(v);
        if (typeof g == "string") continue;
        const y = v !== ja;
        let _ = y ? f.srcX ?? 0 : 0, E = y ? f.srcY ?? 0 : 0, p = y ? f.srcW ?? g.width : 1, A = y ? f.srcH ?? g.height : 1;
        f.flipX && ([_, p] = [
          _ + p,
          -p
        ]), f.flipY && ([E, A] = [
          E + A,
          -A
        ]);
        const L = f.color ?? Gv, T = d * ei;
        l.set([
          f.x,
          f.y,
          f.w,
          f.h,
          _,
          E,
          p,
          A
        ], T), l.set(L, T + 8), l.set(f.color2 ?? L, T + 12), l.set([
          f.dash ?? 0,
          f.axis === "y" ? 1 : 0,
          f.origin ?? 0,
          f.offset ?? 0
        ], T + 16), l.set([
          f.opacity ?? 1,
          f.rotation ?? 0,
          f.pivotX ?? f.x + f.w / 2,
          f.pivotY ?? f.y + f.h / 2
        ], T + 20);
        const B = u[u.length - 1];
        B && B.texture === g.texture ? B.count++ : u.push({
          texture: g.texture,
          first: d,
          count: 1
        }), d++;
      }
      if (d) {
        s.useProgram(o.program), s.uniform4f(o.uniforms.u_size, t, r, 0, 0), s.uniform1i(o.uniforms.u_sheet, 0), s.bindVertexArray(this.quadVao), s.bindBuffer(s.ARRAY_BUFFER, this.quadBuffer), s.bufferData(s.ARRAY_BUFFER, l.subarray(0, d * ei), s.STREAM_DRAW), s.activeTexture(s.TEXTURE0);
        for (const f of u) s.bindTexture(s.TEXTURE_2D, f.texture), Bu(s, ei / 4, f.first), s.drawArraysInstanced(s.TRIANGLES, 0, 6, f.count);
      }
    }
    drawFrames(e, t, r, s) {
      if (!e.length) return;
      const o = this.gl, l = this.frameProgram, u = new Float32Array(e.length * Zi);
      e.forEach((d, f) => {
        const v = f * Zi;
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
      }), o.useProgram(l.program), o.uniform4f(l.uniforms.u_size, t, r, s, 0), o.bindVertexArray(this.frameVao), o.bindBuffer(o.ARRAY_BUFFER, this.frameBuffer), o.bufferData(o.ARRAY_BUFFER, u, o.STREAM_DRAW), Bu(o, Zi / 4, 0), o.drawArraysInstanced(o.TRIANGLES, 0, 6, e.length);
    }
    sheet(e) {
      const t = this.sheets.get(e);
      return t || (this.sheets.set(e, "loading"), Pc(e).then(({ width: r, height: s, data: o }) => {
        var _a;
        !this.gl || this.gl.isContextLost() || (this.sheets.set(e, {
          texture: Va(this.gl, new Uint8Array(o.buffer, o.byteOffset, o.byteLength), r, s),
          width: r,
          height: s
        }), (_a = this.onNeedsRender) == null ? void 0 : _a.call(this));
      }).catch((r) => {
        Mc("WebGLTileRenderer", e, r), this.sheets.set(e, "failed");
      }), "loading");
    }
  }
  function Nu(n, e, t) {
    const r = n.createShader(e);
    if (n.shaderSource(r, t), n.compileShader(r), !n.getShaderParameter(r, n.COMPILE_STATUS) && !n.isContextLost()) throw new Error(`WebGLTileRenderer: shader: ${n.getShaderInfoLog(r)}`);
    return r;
  }
  function Ha(n, e, t) {
    const r = n.createProgram();
    if (n.attachShader(r, Nu(n, n.VERTEX_SHADER, e)), n.attachShader(r, Nu(n, n.FRAGMENT_SHADER, t)), n.linkProgram(r), !n.getProgramParameter(r, n.LINK_STATUS) && !n.isContextLost()) throw new Error(`WebGLTileRenderer: program: ${n.getProgramInfoLog(r)}`);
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
  function $u(n, e) {
    const t = n.createVertexArray(), r = n.createBuffer();
    n.bindVertexArray(t), n.bindBuffer(n.ARRAY_BUFFER, r);
    for (let s = 0; s < e; s++) n.enableVertexAttribArray(s), n.vertexAttribPointer(s, 4, n.FLOAT, false, e * 16, s * 16), n.vertexAttribDivisor(s, 1);
    return n.bindVertexArray(null), [
      t,
      r
    ];
  }
  function Bu(n, e, t) {
    const r = e * 16;
    for (let s = 0; s < e; s++) n.vertexAttribPointer(s, 4, n.FLOAT, false, r, t * r + s * 16);
  }
  function Va(n, e, t, r) {
    const s = n.createTexture();
    return n.bindTexture(n.TEXTURE_2D, s), e instanceof Uint8Array ? n.texImage2D(n.TEXTURE_2D, 0, n.RGBA8, t, r, 0, n.RGBA, n.UNSIGNED_BYTE, e) : n.texImage2D(n.TEXTURE_2D, 0, n.RGBA8, n.RGBA, n.UNSIGNED_BYTE, e), n.texParameteri(n.TEXTURE_2D, n.TEXTURE_MIN_FILTER, n.NEAREST), n.texParameteri(n.TEXTURE_2D, n.TEXTURE_MAG_FILTER, n.NEAREST), n.texParameteri(n.TEXTURE_2D, n.TEXTURE_WRAP_S, n.CLAMP_TO_EDGE), n.texParameteri(n.TEXTURE_2D, n.TEXTURE_WRAP_T, n.CLAMP_TO_EDGE), s;
  }
  async function Jv(n) {
    const e = await new Promise((t, r) => {
      const s = new Image();
      s.crossOrigin = "anonymous", s.onload = () => t(s), s.onerror = () => r(new Error(`Failed to load tile texture: ${n}`)), s.src = n;
    });
    return createImageBitmap(e, {
      premultiplyAlpha: "none",
      colorSpaceConversion: "none"
    });
  }
  const fh = 9, qa = fh * 4, Qv = `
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
  class Zv {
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
        code: Qv
      });
      this.pipeline = e.createRenderPipeline({
        layout: "auto",
        vertex: {
          module: r,
          entryPoint: "vs",
          buffers: [
            {
              arrayStride: qa * 4,
              stepMode: "instance",
              attributes: Array.from({
                length: fh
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
      var _a;
      if (!o.length) return;
      this.device.queue.writeBuffer(this.frameBuffer, 0, new Float32Array([
        t,
        r,
        s,
        0
      ]));
      const l = new Float32Array(o.length * qa);
      o.forEach((d, f) => {
        const v = f * qa;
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
      (!this.buffer || this.buffer.size < u) && ((_a = this.buffer) == null ? void 0 : _a.destroy(), this.buffer = this.device.createBuffer({
        size: Math.max(1024, 2 ** Math.ceil(Math.log2(u))),
        usage: GPUBufferUsage.VERTEX | GPUBufferUsage.COPY_DST
      })), this.device.queue.writeBuffer(this.buffer, 0, l), e.setPipeline(this.pipeline), e.setBindGroup(0, this.bindGroup), e.setVertexBuffer(0, this.buffer), e.draw(6, o.length);
    }
  }
  function eg(n, e, t) {
    const r = n.atlasWidth ?? e - n.atlasX, s = n.atlasHeight ?? t - n.atlasY, o = Math.max(1, Math.floor(r / n.strideX)), l = Math.max(1, Math.floor(s / n.strideY)), u = o * l, d = n.tileCount ?? u, f = n.tilesPerSet ?? d, v = n.rowsPerSet ?? Math.max(1, Math.ceil(f / o)), g = Math.max(1, Math.floor(s / (v * n.strideY)));
    return {
      tilesPerRow: o,
      tilesPerSet: f,
      rowsPerSet: v,
      setsPerTexture: g,
      tileCount: d
    };
  }
  class zl extends Ec {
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
      __publicField(this, "overlays", Cc());
      __publicField(this, "onNeedsRender", null);
      __publicField(this, "failure", null);
      __publicField(this, "onFailure", null);
      __publicField(this, "errors", new Ac("[WebGPUTileRenderer]"));
      __publicField(this, "destroyed", false);
    }
    fail(e) {
      var _a;
      this.failure !== null || this.destroyed || (this.failure = e, console.error(`[WebGPUTileRenderer] giving up: ${e}`), (_a = this.onFailure) == null ? void 0 : _a.call(this, e));
    }
    destroy() {
      var _a;
      this.destroyed = true, (_a = this.device) == null ? void 0 : _a.destroy();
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
        var _a;
        const L = A.error, T = `${((_a = L.constructor) == null ? void 0 : _a.name) ?? "GPUError"}: ${L.message || "(no message)"}`;
        this.errors.report(T), this.fail(T);
      }), y.lost.then((A) => {
        this.destroyed || (console.error(`[WebGPUTileRenderer] device lost (${A.reason}): ${A.message}`), this.fail(`device lost (${A.reason}): ${A.message}`));
      }), y.pushErrorScope("out-of-memory"), y.pushErrorScope("validation"), this.presentationFormat = v.getPreferredCanvasFormat(), this.context = t, this.context.configure({
        device: this.device,
        format: this.presentationFormat,
        alphaMode: "opaque"
      }), this.uniformBuffer = this.device.createBuffer({
        size: 7 * 16,
        usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST
      }), this.mapTexture = this.createUint16Texture(this.mapHeight, this.mapWidth), this.mopTexture = this.createUint16Texture(this.mapHeight, this.mapWidth), this.pipeline = this.createPipeline(), this.overlayGpu = new Rv(this.device, this.presentationFormat), this.frameGpu = new Zv(this.device, this.presentationFormat), this.overlayGpu.onSheetLoaded = () => {
        var _a;
        return (_a = this.onNeedsRender) == null ? void 0 : _a.call(this);
      }, this.tileLayersGpu = await Promise.all(this.tileLayers.map((A) => A.url ? this.loadTileLayer(A) : null));
      const _ = await y.popErrorScope(), E = await y.popErrorScope(), p = _ ?? E;
      if (p) throw this.destroy(), new Error(`WebGPU refused the renderer while starting: ${p.message}`);
    }
    render() {
      var _a, _b2, _c2;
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
      (_a = this.overlayGpu) == null ? void 0 : _a.encode(o, u, d, [
        {
          name: "sprites",
          quads: l.show.sprites ? l.sprites : []
        },
        ...l.extra
      ], 0);
      const f = performance.now() / 1e3;
      (_b2 = this.frameGpu) == null ? void 0 : _b2.encode(o, u, d, f, Rc(l, this, f)), (_c2 = this.overlayGpu) == null ? void 0 : _c2.encode(o, u, d, [
        {
          name: "pointers",
          quads: Ic(l, this)
        }
      ], 1), o.end(), this.device.queue.submit([
        s.finish()
      ]);
    }
    cursorUnit() {
      return ta(this.overlays, this);
    }
    animating() {
      return Lc(this.overlays);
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
      const o = tg(r * 2, 256), l = new Uint8Array(o * s), u = new Uint8Array(t.buffer, t.byteOffset, t.byteLength);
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
      const t = await ng(e.url), r = this.device.createTexture({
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
        info: eg(e, t.width, t.height)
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
  function tg(n, e) {
    return Math.ceil(n / e) * e;
  }
  async function ng(n) {
    const e = await new Promise((t, r) => {
      const s = new Image();
      s.crossOrigin = "anonymous", s.onload = () => t(s), s.onerror = () => r(new Error(`Failed to load tile texture: ${n}`)), s.src = n;
    });
    return createImageBitmap(e);
  }
  const _o = [
    "webgpu",
    "webgl",
    "canvas"
  ];
  function ph(n, e = {}) {
    const t = e.prefer ?? _o;
    for (const r of t) {
      if (r === "webgpu" && typeof navigator < "u" && navigator.gpu) {
        const s = n.getContext("webgpu");
        if (s) return {
          backend: "webgpu",
          renderer: new zl(),
          context: s,
          webglContext: null
        };
      }
      if (r === "webgl") {
        const s = n.getContext("webgl2", Kv);
        if (s) return {
          backend: "webgl",
          renderer: new Wl(),
          context: s,
          webglContext: s
        };
      }
      if (r === "canvas") {
        const s = n.getContext("2d");
        if (s) return {
          backend: "canvas",
          renderer: new hh(),
          context: s,
          webglContext: null
        };
      }
    }
    return null;
  }
  let mh = ne(Wt([])), vh = ne(Wt([]));
  function rg(n) {
    C(vh, n, true);
  }
  function sg(n) {
    C(mh, n, true);
  }
  function Ei() {
    return [
      ...i(vh),
      ...i(mh)
    ].sort((n, e) => (n.zIndex ?? 0) - (e.zIndex ?? 0));
  }
  const ig = [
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
  function og(n, e) {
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
  const na = {
    fullSpeedScreenPxPerSec: 2400,
    rampMs: 2e3,
    minFactor: 0.15,
    curve: "smoothstep"
  };
  function ag(n, e) {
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
  function lg(n, e = na) {
    if (e.rampMs <= 0) return 1;
    const t = ag(n / e.rampMs, e.curve);
    return e.minFactor + (1 - e.minFactor) * t;
  }
  const cg = {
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
  function ug(n, e, t, r = na) {
    const s = lg(e, r), o = r.fullSpeedScreenPxPerSec * s, [l, u] = cg[n];
    return {
      screenDx: l * o * t,
      screenDy: u * o * t
    };
  }
  function dg(n, e, t = na) {
    let r = 0, s = 0;
    for (const o of Object.keys(n)) {
      const l = n[o];
      if (l == null) continue;
      const u = ug(o, l, e, t);
      r += u.screenDx, s += u.screenDy;
    }
    return {
      screenDx: r,
      screenDy: s
    };
  }
  function hg(n, e, t, r = 1, s = 1) {
    const o = n.worldTileToScreenRect(e, t, r, s);
    return {
      x: o.x,
      y: o.y,
      w: o.w,
      h: o.h
    };
  }
  const fg = {
    edgePx: 64,
    maxVelocityPxPerSec: 1200,
    ramp: (n) => n * n
  };
  function eo(n, e) {
    return n >= e.edgePx ? 0 : e.ramp(Math.min(1, Math.max(0, (e.edgePx - n) / e.edgePx)));
  }
  function pg(n, e, t, r, s = fg) {
    const o = (eo(t - n, s) - eo(n, s)) * s.maxVelocityPxPerSec, l = (eo(r - e, s) - eo(e, s)) * s.maxVelocityPxPerSec;
    return {
      vx: o,
      vy: l
    };
  }
  let Bo = null, Uu = false;
  function mg() {
    const n = globalThis;
    return n.AudioContext ?? n.webkitAudioContext;
  }
  function gh() {
    const n = mg();
    if (!n) return null;
    try {
      Bo ?? (Bo = new n());
    } catch (r) {
      return console.warn("[SamplePlayer] could not make an AudioContext:", r), null;
    }
    const e = Bo, t = e.state;
    if ((t === "suspended" || t === "interrupted") && e.resume().catch((r) => console.warn(`[SamplePlayer] could not resume audio (${t}):`, r)), !Uu) try {
      const r = e.createBufferSource();
      r.buffer = e.createBuffer(1, 1, 22050), r.connect(e.destination), r.start(0), Uu = true;
    } catch (r) {
      console.warn("[SamplePlayer] could not start the silent unlocking sound:", r);
    }
    return e;
  }
  const Wu = [
    "pointerdown",
    "pointerup",
    "mousedown",
    "mouseup",
    "click",
    "touchend",
    "keydown"
  ];
  function vg(n = globalThis) {
    const e = () => {
      (Bo == null ? void 0 : Bo.state) !== "running" && gh();
    };
    for (const t of Wu) n.addEventListener(t, e, {
      capture: true
    });
    return () => {
      for (const t of Wu) n.removeEventListener(t, e, {
        capture: true
      });
    };
  }
  class yh {
    constructor(e) {
      this.urlOf = e, this.buffers = /* @__PURE__ */ new Map(), this.volume = 1, this.enabled = true, this.cutSource = null, this.cutAsked = 0, this.sounding = /* @__PURE__ */ new Set(), this.hushes = 0;
    }
    get context() {
      return Bo;
    }
    unlock() {
      gh();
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
      var _a;
      try {
        (_a = this.cutSource) == null ? void 0 : _a.stop();
      } catch {
      }
      this.cutSource = null;
    }
  }
  const jl = "cabinet-voice", zu = [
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
  ], ju = [
    ...zu.map((n) => new RegExp(`^${n} \\((Premium|Enhanced)\\)`)),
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
    ...zu.map((n) => new RegExp(`^${n}\\b`)),
    /^Microsoft (Zira|Hazel|Susan)\b/
  ], gg = /^(Albert|Bad News|Bahh|Bells|Boing|Bubbles|Cellos|Deranged|Good News|Hysterical|Jester|Junior|Organ|Pipe Organ|Superstar|Trinoids|Whisper|Wobble|Zarvox|Ralph|Fred|Grandma|Grandpa|Eddy|Flo|Reed|Rocko|Sandy|Shelley)\b/, Hu = (n) => {
    const e = ju.findIndex((r) => r.test(n.name)), t = e < 0 ? ju.length + (gg.test(n.name) ? 1 : 0) : e;
    return (n.localService === false ? 1e3 : 0) + t;
  }, Vu = [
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
  ], Hl = "cabinet-voice-you", ms = {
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
  }, zt = Wt({
    name: "",
    you: "",
    voices: [],
    volume: ms.volume.normal,
    rate: ms.rate.normal,
    pitch: ms.pitch.normal
  });
  let qu = false;
  function Yu() {
    var _a;
    const n = ((_a = globalThis.speechSynthesis) == null ? void 0 : _a.getVoices()) ?? [];
    zt.voices = n.filter((e) => /^en\b/i.test(e.lang)).sort((e, t) => Hu(e) - Hu(t) || e.name.localeCompare(t.name));
  }
  function Zr() {
    if (!(qu || typeof window > "u" || !globalThis.speechSynthesis)) {
      qu = true, zt.name = localStorage.getItem(jl) ?? "", zt.you = localStorage.getItem(Hl) ?? "";
      for (const [n, e] of Object.entries(ms)) {
        const t = Number(localStorage.getItem(e.key) ?? NaN);
        zt[n] = Number.isFinite(t) ? Math.min(e.max, Math.max(e.min, t)) : e.normal;
      }
      Yu(), speechSynthesis.addEventListener("voiceschanged", Yu);
    }
  }
  function Gu(n, e) {
    const t = ms[n];
    zt[n] = Math.min(t.max, Math.max(t.min, e)), zt[n] === t.normal ? localStorage.removeItem(t.key) : localStorage.setItem(t.key, String(zt[n]));
  }
  function yg() {
    return Zr(), {
      volume: zt.volume,
      rate: zt.rate,
      pitch: zt.pitch
    };
  }
  function bg(n) {
    zt.name = n, n ? localStorage.setItem(jl, n) : localStorage.removeItem(jl);
  }
  function Vl() {
    return Zr(), zt.voices.find((n) => n.name === zt.name) ?? zt.voices[0] ?? null;
  }
  function Xu() {
    return Zr(), zt.voices.find((n) => n.localService !== false) ?? null;
  }
  const wg = () => {
    var _a;
    return ((_a = zt.voices[0]) == null ? void 0 : _a.name) ?? "";
  }, kg = () => {
    var _a;
    return ((_a = bh()) == null ? void 0 : _a.name) ?? "";
  };
  function _g(n) {
    zt.you = n, n ? localStorage.setItem(Hl, n) : localStorage.removeItem(Hl);
  }
  function bh() {
    var _a;
    Zr();
    const n = (_a = Vl()) == null ? void 0 : _a.name, e = zt.voices.filter((r) => r.name !== n), t = (r) => {
      const s = Vu.findIndex((o) => o.test(r.name));
      return s < 0 ? Vu.length : s;
    };
    return [
      ...e
    ].sort((r, s) => t(r) - t(s))[0] ?? Vl();
  }
  function Sg() {
    return Zr(), zt.voices.find((n) => n.name === zt.you) ?? bh();
  }
  function Ai(n, e = Vl()) {
    const t = new SpeechSynthesisUtterance(n);
    return e && (t.voice = e, t.lang = e.lang), Object.assign(t, yg()), t;
  }
  const xg = (n) => Ai(n, Sg()), Oc = [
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
  ], Fc = Oc.flatMap((n) => n.tools), Oi = Object.fromEntries(Fc.map((n) => [
    n.id,
    n
  ])), Tg = Object.fromEntries(Fc.filter((n) => n.shortcut && !n.disabled).map((n) => [
    n.shortcut.toLowerCase(),
    n.id
  ]));
  function Dc(n) {
    return "$" + n.cost.toLocaleString("en-US");
  }
  function wh(n) {
    return `${n.label} ${Dc(n)}`;
  }
  function Eg(n, e) {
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
  const kh = {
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
  }, Ag = {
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
  function Mg(n, e, t, r) {
    const s = Ag[n];
    if (!s) return false;
    const o = Uo(e, t, n);
    for (let l = o.y; l < o.y + o.h; l++) for (let u = o.x; u < o.x + o.w; u++) {
      const d = r(u, l);
      if (d !== null && d >= s[0] && d <= s[1]) return true;
    }
    return false;
  }
  const Pg = (n) => kh[n] ?? 1;
  function Uo(n, e, t) {
    const r = kh[t];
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
  function Cg(n, e, t = false) {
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
  function Lg(n, e, t, r, s = false) {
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
  const _h = "micropolis-sound";
  function Rg() {
    var _a;
    const n = {
      effects: true,
      volume: 0.7,
      speech: true,
      speechSource: "custom",
      disabledVolume: 0.3,
      sorry: true
    };
    try {
      const e = JSON.parse(((_a = globalThis.localStorage) == null ? void 0 : _a.getItem(_h)) ?? "{}");
      return typeof e.speakPies == "boolean" && e.speech === void 0 && (e.speech = e.speakPies), delete e.speakPies, {
        ...n,
        ...e
      };
    } catch {
      return n;
    }
  }
  const on = Wt(Rg()), fr = new yh((n) => ir(`/sounds/${n}.mp3`)), Mi = new yh((n) => ir(`/sounds/${n}.mp3`)), Ig = {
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
  }, Og = {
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
  function Fg(n) {
    return Og[n] ?? null;
  }
  const Nc = (n) => `tools.${n}.label`;
  function Dg(n) {
    return typeof n.action == "string" && n.action in Oi ? Nc(n.action) : n.submenu && n.label ? `pies.${n.label.toLowerCase()}.label` : null;
  }
  const Mr = Wt({
    last: ""
  });
  function Ng() {
    if (!on.speech) {
      Mr.last = "Speech is off";
      return;
    }
    if (on.speechSource === "synth" && !globalThis.speechSynthesis) {
      Mr.last = "This browser has no speech synthesizer";
      return;
    }
    Mr.last = "Trying\u2026", Nr = {
      token: "",
      at: 0,
      heard: false
    }, $c(Nc("road"), "Road"), setTimeout(() => {
      Mr.last === "Trying\u2026" && (Mr.last = "Nothing started in two seconds: the synthesizer may be stuck. Reloading the page usually frees it.");
    }, 2e3);
  }
  let Nr = {
    token: "",
    at: 0,
    heard: false
  };
  const $g = 2e3;
  function $c(n, e, t = 1) {
    if (!on.speech || !e) return;
    Mi.stopCut();
    const r = {
      token: n ?? e,
      at: performance.now(),
      heard: false
    };
    Nr = r;
    const s = on.speechSource === "custom" && n ? Fg(n) : null;
    if (!s) return ql(e, t, r);
    Sh(), Mi.play(s, {
      cut: true,
      volume: zt.volume * t
    }).then((o) => {
      Nr === r && (o ? (r.heard = true, Mr.last = `Recording said "${e}"`) : ql(e, t, r));
    });
  }
  function Sh() {
    const n = globalThis.speechSynthesis;
    return !n || !(n.speaking || n.pending) ? false : (n.cancel(), true);
  }
  function ql(n, e, t) {
    const r = globalThis.speechSynthesis;
    if (!r) return;
    const s = (o = false) => {
      if (Nr !== t) return;
      const l = o ? Ai(n, Xu() ?? void 0) : Ai(n);
      l.onend = () => {
      }, l.volume *= e, l.onstart = () => {
        t.heard = true, Mr.last = `Synthesizer said "${n}"${l.voice ? ` (${l.voice.name})` : ""}`;
      }, l.onerror = (u) => {
        u.error !== "interrupted" && u.error !== "canceled" && (Mr.last = `Synthesizer could not say "${n}": ${u.error}`);
      }, r.paused && r.resume(), r.speak(l), !o && l.voice && l.voice.localService === false && Xu() && setTimeout(() => {
        Nr !== t || t.heard || (r.cancel(), setTimeout(() => s(true), 30));
      }, 1e3);
    };
    Sh() ? setTimeout(() => s(), 30) : s();
  }
  function xh() {
    var _a;
    fr.enabled = on.effects, fr.volume = on.volume, Mi.enabled = on.speech;
    try {
      (_a = globalThis.localStorage) == null ? void 0 : _a.setItem(_h, JSON.stringify(on));
    } catch {
    }
  }
  function ts(n) {
    var _a;
    Object.assign(on, n), xh(), (n.speech === false || n.speechSource) && ((_a = globalThis.speechSynthesis) == null ? void 0 : _a.cancel(), Mi.stopCut());
  }
  function Bg() {
    xh(), Zr();
    const n = vg();
    return le.registerSound((e, t) => {
      fr.play(t.replace("-", ""));
    }), () => {
      n(), le.registerSound(null);
    };
  }
  function Ug(n) {
    const e = Ig[n];
    e && fr.play(e[0], {
      speed: e[1] / 100
    });
  }
  function Wg(n) {
    var _a;
    const e = Nc(n);
    Nr.token === e && Nr.heard && performance.now() - Nr.at < $g || $c(e, ((_a = Oi[n]) == null ? void 0 : _a.label) ?? n);
  }
  const Ku = 0.6, zg = 1.8;
  function Th() {
    if (!on.sorry) {
      fr.play("bop", {
        volume: 0.5,
        speed: 0.6
      });
      return;
    }
    const n = Ku * (zg / Ku) ** Math.random();
    fr.play("Sorry", {
      speed: n
    });
  }
  function Wo(n) {
    if (!n) return;
    if (!on.speech) {
      fr.play("woosh", {
        volume: 0.4
      });
      return;
    }
    const e = n.label ?? "";
    $c(Dg(n), n.submenu && e ? `${e}?` : e, n.disabled ? on.disabledVolume : 1);
  }
  function jg() {
    const n = {
      token: "thanks",
      at: performance.now(),
      heard: false
    };
    Nr = n, Mi.stopCut(), ql("Thank you!", 1, n);
  }
  function Hg() {
    fr.play("bop", {
      volume: 0.8,
      speed: 0.7
    });
  }
  function zo() {
    fr.play("bop", {
      volume: 0.6
    });
  }
  function jo() {
    fr.play("oop", {
      volume: 0.8
    });
  }
  function Vg(n) {
    n <= 0.02 || fr.play("ExplosionLow", {
      volume: Math.min(1, n),
      speed: 0.55 + 0.25 * n
    });
  }
  function qg() {
    fr.stopAll();
  }
  function Yg(n, e, t = 1) {
    const [r, s] = n, [o, l] = e, u = o - r, d = l - s;
    if (u === 0 && d === 0) return [];
    const f = [];
    if (t <= 1) {
      let g = r, y = s;
      const _ = Math.sign(u), E = Math.sign(d), p = Math.abs(u), A = Math.abs(d);
      let L = 0, T = 0;
      for (; L < p || T < A; ) T >= A || L < p && (L + 0.5) / p < (T + 0.5) / A ? (g += _, L++) : (y += E, T++), f.push([
        g,
        y
      ]);
      return f;
    }
    const v = Math.ceil(Math.max(Math.abs(u), Math.abs(d)) / t);
    for (let g = 1; g <= v; g++) {
      const y = g / v, _ = [
        Math.round(r + u * y),
        Math.round(s + d * y)
      ], E = f[f.length - 1];
      (!E || E[0] !== _[0] || E[1] !== _[1]) && f.push(_);
    }
    return f;
  }
  const to = {
    webgpu: "WebGPU",
    webgl: "WebGL 2",
    canvas: "Canvas 2D"
  }, Ju = {
    webgpu: "webgpu",
    webgl: "webgl",
    canvas: "canvas2d"
  };
  class Gg {
    constructor() {
      __privateAdd(this, _e2, ne(null));
      __privateAdd(this, _t3, ne(false));
    }
    get backend() {
      return i(__privateGet(this, _e2));
    }
    set backend(e) {
      C(__privateGet(this, _e2), e, true);
    }
    get forced() {
      return i(__privateGet(this, _t3));
    }
    set forced(e) {
      C(__privateGet(this, _t3), e, true);
    }
  }
  _e2 = new WeakMap();
  _t3 = new WeakMap();
  const mi = new Gg(), Bc = "smoke-puff", Xg = 1, Kg = "airplane", Jg = 3, Qg = "x11-sprite-plane.png", Zg = 48, ey = 48, ty = {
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
  ], ry = {
    schema_version: Xg,
    id: Kg,
    engineType: Jg,
    sheet: Qg,
    frameWidth: Zg,
    frameHeight: ey,
    defaultMeasurements: ty,
    frames: ny
  }, sy = 1, iy = "helicopter", oy = 2, ay = "x11-sprite-chopper.png", ly = 32, cy = 32, uy = {
    hotspot: {
      kind: "attachment",
      x: 40,
      y: -8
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
  ], hy = {
    schema_version: sy,
    id: iy,
    engineType: oy,
    sheet: ay,
    frameWidth: ly,
    frameHeight: cy,
    defaultMeasurements: uy,
    frames: dy
  }, fy = 1, py = "train", my = 1, vy = "x11-sprite-train.png", gy = 32, yy = 32, by = {
    hotspot: {
      kind: "attachment",
      x: 40,
      y: -8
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
  ], ky = {
    schema_version: fy,
    id: py,
    engineType: my,
    sheet: vy,
    frameWidth: gy,
    frameHeight: yy,
    defaultMeasurements: by,
    frames: wy
  }, _y = 1, Sy = "ship", xy = 4, Ty = "x11-sprite-ship.png", Ey = 48, Ay = 48, My = {
    hotspot: {
      kind: "attachment",
      x: 48,
      y: 0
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
  ], Cy = {
    schema_version: _y,
    id: Sy,
    engineType: xy,
    sheet: Ty,
    frameWidth: Ey,
    frameHeight: Ay,
    defaultMeasurements: My,
    frames: Py
  }, Ly = 1, Ry = "monster", Iy = 5, Oy = "x11-sprite-monster.png", Fy = 48, Dy = 48, Ny = {
    hotspot: {
      kind: "attachment",
      x: 40,
      y: 16
    }
  }, $y = [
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
  ], By = {
    schema_version: Ly,
    id: Ry,
    engineType: Iy,
    sheet: Oy,
    frameWidth: Fy,
    frameHeight: Dy,
    defaultMeasurements: Ny,
    frames: $y
  }, Uy = 1, Wy = "tornado", zy = 6, jy = "x11-sprite-tornado.png", Hy = 48, Vy = 48, qy = {
    hotspot: {
      kind: "attachment",
      x: 40,
      y: 36
    }
  }, Yy = [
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
  ], Gy = {
    schema_version: Uy,
    id: Wy,
    engineType: zy,
    sheet: jy,
    frameWidth: Hy,
    frameHeight: Vy,
    defaultMeasurements: qy,
    frames: Yy
  }, Xy = 1, Ky = "explosion", Jy = 7, Qy = "x11-sprite-explode.png", Zy = 48, eb = 48, tb = {
    hotspot: {
      kind: "attachment",
      x: 40,
      y: 16
    }
  }, nb = [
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
  ], rb = {
    schema_version: Xy,
    id: Ky,
    engineType: Jy,
    sheet: Qy,
    frameWidth: Zy,
    frameHeight: eb,
    defaultMeasurements: tb,
    frames: nb
  }, sb = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAhAAAAAwCAYAAABAM0OWAAAOXElEQVR42u1d7XXjKhAd3tkmsg2kDEtlpAGnDKQynAZchlAZbiApg/cjHi3GfAgJoUGee05Odp3EBsTM3LnAAMBgMBgMBoORCMFDwGDkwzAMuus6aJpmek0pBUqN0DSnp9e7roO2bdkOGQwGw8TpdNI8CoxXgvZASqmHYXh6fRgGthEGg1El/tuaPDCJYLwSlFLO103lgXH8xAm/eDQYjBWZGGdY7FBiONoccSkNtgIxDEPVtsF2Hbd3rbU+nU5aSsljxWCkOtBXD5xSygdHwgTCP1eOGJBchKF24nD0Z5aLQGittZFHMYlgMFIczD1Y6mEYXtJ4pJST80BHwgTC7WiPHIyQMKACcTRixHM6njwwiWAwFmYor0ggTPKAZIqdh588HJlAYD+P1D97iYZJhNsHoO0ziWAwEh3M+fz9kgTCRR5eVYV5dfIAAHA+fx+yj0wi5pMIe6yO6gseOgmgD9OfA/RlK2x2CuPr6+9LOoyu6wDg3278rutAKQV93/NZfwDQGrTvpMKRHKmLNB5pGcOGUgq0pulo9VNsK4O+74VSCq7X94fTOV3XQS4SQSnAoe9DQ68dU38084fiBOJ8/qbv6Cf724Y8oOMoSR4oZwG/Wap+cDRKqUMXUjoqkW7bVthBEUDTPLZtmPhDkCtEIt7eLtC2bTYSYSoaEyvX+0c5+6gyhTbl7A+rJqxAPE7uyf7WSeku8tC2Lby9XYorD1SzgNPppE1VprQj3ws1EOkcc86c/5RIhB3E9ggKfd8LKeUqJQL3UQ3DoH19qD1gk48XrJqUAfU9EDoAbO9cJ2jvecC+79VnVw0CCuTBN9ZHlPT1r/lqKaU290BIKQ+1nupa36e2J4JS5c+7T5i9JwKPfvuqmFLbV+Fr41Hmdy1trn3cscgM6U2UZuCPEQmfM3SRB7gHDkpGTM2p2DURco4XBcOx9kA8zKc9A1jOsTE3CPqIxN7kkGKbkFT6SEQKaaC2Cdk8fXcEAmHHiBo2Ch9i7Gs5hZFioDaZoKY8UMwC7LaYioNZrU9Kqa26GasNnooDshWIvTPxNW0w3wPH2rQJF5HYmzCZ7aASbENKRCyxoXyXiq/ttZ7QoajyzCX2VY99DQpEKonwGTkV5YFqFhCqvmiSCBzbpe19eo4ElgpcCsQujtDyhUuCjusZ+dQ5ChU3fctmVHxRSIlI8UUl7HQtgdhzOXdNn+z+GAUSmfSwAhGf+D5joKg81JoFuArtpBIAqmuvVBSItZkrEpCaJN2QTVNqo0+JmIOt7HBpwA0lY3vM/bVF3Hx32uzRj7lEqMZll+oJhM/JziEPVJSHWD9qUoFSlAifs6UUICgtYaTOCV9Qo7z5FR3uVnaQU2FZokRsMY9s37bGjqnsPcE+remPa0mudFBO6Yfd5hpUkyfjNe/BSD3VQDVr2VJ5yO2QfBknxWdgr1GnOMlQxkNlPlHbA7FkrFzkgfImrZAdr7WxnOvLVpXaWSRiq0CcgyBSOykSIEX/Nv7e/50yj0rHs1QCUXLc/+QkDk3TAH59fv4AwG36+b0io1ZKwTiOJAsH9X0vmqZ5Omdtn3MH+K3zIKWEpmlAKaXX9AmrVeIEWFNYyXdGHJ/LOI6kxhzH9j6OU/vv4619dTSklN7z8JQqXX59/YXLZf84a46tayxD42wX/rKeEbkExtXPUP/X2NpaezLbdL2+A8Dj+Nq+Z4eia3oYhn/tbVtQw+BsR2yMS9ul+XlN0zh9q7r3zRecXW1GXwozl1m7rlsV88w23PsA5jOZ016llPbZ65r2/cllsMagTo7z42NwDjxlItG2rTCLtbjIw/X6PpGHXI6oRMDIQXa2IG0AoLu+h0brWSQiVExnKyertdZIdOzPM0mQ/frPz2eQ+Pj+3vyZEELknte2A2ma5sm5esmDENBJSbI8u+2HctpYaN6tsXv8rtQF2raHYRjA5X+2HG878BgBF9YGXHOeQcLepvWBd5zGDhOU3M8wJU4u7Qu2Hcc2JPwtTaqGYdBLxvvPmgFxEQfEbwW+W9DIqRKJtm0Fyj4h5WGLzN7HlHOQEqoqRN/3AqTUnScLM0lEzAFsmeW4GLwvG8fXbQXCtpdQNp/b0YUyRHveucjD9foOTQNkyYNPfZg7P4Zh0Jhhm76gRFvnKBHbZuvjkxL4e7/JvurZ0sD2O6Yn6LrnMS6phLRtC6fTaRWJwOfRNM2kVqMKYRI8+/+u111/syYeJBOIueuePgXC838NAFkyrS0Chk95ML9vmdmbbD8kIc6RESmqEEgi+r4HKaW+Xj+dJCIWVE2WvjV842y/7itl7fr7LWR21/iESIRNnE3y8PZ2ASHKEIfT6aSXBs3QHLg7Yq8PUx5p2EVc1841nz/0KREQWNJbn7j8C7aWX9sriZsC79Lga5J1s4z++/sVvr7+TraJ1y6cz9/T6ymv+X7ncnmD0+k0EcA1CgQ+i3EcRdM0WkoJSimQUj7MR58yju1A0uAgGNsuYaRumAopELHP2JtI+O62cJGHHJliQD4UPgcX2lATM/pUKTGHnJhCJKQEJ4mIBZRN1SwhHurLh4KwTaRdeyBmy+wZTWEcR6GUimbpPvJQQnVA4uBa0tkDWmttElMzO1dqXPx45syfmBqXl0A0ziW49/frNI/NgLsmsPrew/xuBjycuxlIifjt60X/Bt4L+vv7b1wAX//n62/3RPhmJMQ3uN1O8PFh/+zxd5S6TX3ItQfiHh8fSIAZJ1wbJo0Yln3eRN9QA+glF3OYnTQlmBSHLWa0rwR5QAfqIg+m011q2FqD7jr5JB8mj9mGQPmsFJG4b+x7yMJiROK+PLNp21KJ9OfnD1wubw/Z/9xnugWRNi81c81hx02pIAstWeDOdhyncRyBwkGP0HgtmW9IkkLzwNj34LSBvu+F1lrnmiOuJau2bQXu/VlDiubYbizor+mTY1/UtDE0pOiGNmqX8oNmsjhnLPB3TeVly7bGFQjLgNOk21v097zvqXXW7CsWFIQQIqQ8zMkcli4N+OTDHDIpFTlxmRIhdWxn+lzVJZ8Q8TspU5byUk9hbK3AuezNRR5wya7UfodxHIVNIpCExTLWOVnt3O92xn27dQ+b8SzCujrbdz0fHHOfDaCCqAF07kTLDLh2thtZQo2qWyVPkYSWNM12+trkShi3Dsg5xsxu767L1XohwKoDkVoyutQZc1eVPV+dh63OObvOYGPdhvP5W5/P3xoAnv699vuc38Hz7mabSqpBc8/I71VjIXbxkV0HwlWYZq9z5ZEiUdoY/+KwL+qa82XO09AX9mvOl92mHHMu5EdcS5Nzik3lmMe+mglzS8TXcGPo2udUW1Xlrf1KfAlj4fG1z88f+Pi4PWSHexxfmyNH+45qutZ9tzhC6JMPzZ8vYZ85pcTS2QOOM2YRPz+f8PFx8y5nlFi+iDlg16kkIQTo+/FUcwkD/79HhmAuY/iUB3PJrvSzX9OvOftkfIrKnFMYZrBesmwZ8h+h95NS6pgNrPGXJmlY+qxNm3X59BrmUMwvl1Yf1rZ5b7+4uBNA/DKtNRUmc1e6i5WRfbgyOVA5Dd9rTqZWE/OPVeujVOnUViRcCsTe7cU2hpQH+5puyqWr59pmrB+YYYdU0LWVKNcorqGqrRSqglK7CyNXjKipD3Ypa6gRpuRGmUC4yEOqMedYeoldZGNLiKHPqF1GDJXiDkm5FLNhLOm+11JFyjibxNkmDzU5UN89GDmJ0Jr3WmOTUsrJ/lOeTanbUUO2W2scq+1iqurJAwUFYo7BeMlDwuVYuS5yymngsQttKBtBjPzElAiK/aFyF0aMPPiUB8q3WZZSCLfKaJe0x/ZbthIXyka37n9tNwGn+qPa2lw1gdhLgXAZjG00pnxrG1lqW6ldJV2rjJh6pXoNSgRFArFEeahNxdr6Ns7FBMLiEEuDublkYauXoWe4NXmi5gtzJaI19WOy78Q6P6xARCayy7gMmRmy7qre8eHVdhvnHOWhViUCM3sqBGKt8lCTLB0ipHu2a4t5in4s9PxK2L5P/ayZQFSfzbMCsdyofI4Pg2lOo8p5pCqHg6ola0wJWLiHAJ8bdSWCkgIRUh7MIJRy5JoyifDZP4W5sYWPMFWXvdbuXfOm9jjGBKKwYdjZobn7fG8nYi5bbGFUFCZaTeuQc3bM26QhpHZRCxRUFIiQ8hDKaOeQCcrLGUfa0JcawPGZl7T7oxEICoryaxGI3/qR2qVA7PUQkETEjkoe0YlQNuS5xCFV8aIU3CgoEDHlYY79zCES1G2htuOoeey+rM+15xpHRMZiBcImEPvufoaXyURqWofMmSFSVCL2ViBSlYejkNPQHHsVArGH4khlHxijHP7b6o3x9jUKEAIElUupSsGqhkiyEpkQQuB9J+KOpdXq7ndnwPX6/lD/vus62JNE+K7zLkEect9t0bYtPiYxGRbRufVKsKtb7lV9UJjY4SJExoEIxF6O04f7PeoPRnbkpYxaIO5+J8d79X0v3t4u0LYtGRKxB5H2lEbPeiV3LUHCnlsULqfbOnGornQxg+EgEEWqn6UiVvWxdvA6JJ09EXvsgVi75+GIiJWnPoICcfS9XYwXUyButw+SHR7HURw5C3m4TOhF1WVUIjAj2zP7vFzein6e2Ufse07loUaIJ3X9WGjbVtR4WRWDEWTFFDZQhtrHT+n4SoRxZLd4MS37s7dWAVBdA4CpsNArKw8MBmNzcr6N48Tsx876mCUzSpMIzMZRnSm1Rox2YKogW342kiO8dhgAXlp5YDAYlakOrkIz9nlszv4ZpYHFkUofbyu532avPjIYDEZ28uC6rOoVijkxGBzUGQzG0ZFtE6WvzsLRj00xGCHgkgUfrWMwGEfDn1xvhOuu9q53pUZoGvX0+sNpAQbjBUgEg8FgMBgMBoPBYLw0/gcTjWyen08+0AAAAABJRU5ErkJggg==", ib = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAQAAAAAgCAYAAAD9qabkAAAHjklEQVR42u1d7XXzKgwWPVkiXcb2GO8C6RiYMZIF7hg4y6Rj6P5IlCgEgzBg0zack1O3tUGgr0cSJgoWNARA398VgIJ3+7MNEVCptwz8TuYCIH1y7nm339u01m++/7C2kyq/xLvze6TP5BqlNxJ5t7/ojCU6WH2wms/+dSSC2D7t1lrUWiP9/Ak0/wYUnqsfvH2U8Pwha1RSCYke+oTGpc8aRoAveinjoxSonwSpjTFqHHWzhqo1/ubIfkznUmT/I0f5tdYYE9JSSrjUGNUyAlwQ+KK7DMgRFmOMatmrDsOg+r5vHqVM0/SSn4it6xr8bVb2JQ/drCoCAEo81dahRGkkssYz5LlC6zvnndb0UETnWsYqZb4UnlCoElvPNfnbrOzHHrgtIHZddzcCt+viE9lacbcyZK7QcuWSKvlahiAXYtfM/fA8hdTzt5LzWkP2P1LgBi0iwb7z+T8AuIiEYQkcKV1JyA0H1sqJ8DWcpgmstff6ujQPwuPBmt4JAbAfhqqJ19zcT9/3MAyD0loH9ym0lPNaS/Z3KZ1M0/T0e9f9g/P5HLxnDe8zDIO60vNAIefzWdUQwlKMCPU1DINyDam1FvthgJxYsAT9XIioP86DuXu2in+n23peNykZ1QJ/c5tPzl0eVIEdWmvsug6pWWuRx1hd12EsXi0Jf2gsRHwKR2IhyRIksnVshwBorUVE3AyixuLsliA1yaakjxb4K33elXOeg1uS29ilEnazOAgAMI4jPIcEZ9X3/SqJIK01TtMEpBBXJHIBgM9VEUho0Ql6lkIfFuA+Z6WUcukwxkRDgqXeKfbcOI5gjCk2pvQZ37x5qJrrkamKMNdia14X9TzknfQhJAeitYghAPK45HXJ60usUCkE4NKBiDQ+AlyKIgDJve5YsYRoSt/uPXfPdmuHwwUlxqgmApIgk9Jr7s73cLjck30+emLJw9I8roV8Hgjgcvf+HIVn66BE8a67vp5DAFqQ2gbApcE1RAwaifpGhPviudcSmrkBcg1SbJ/EUnhK684NgWT9ayjj4XC508GNUc64KeEfd0Bzyh/qMybvvo/r9EobgdhzZASIlq7rxHro9p0cAnRdhwT9XbgLlUtOBG84DRye8U0pPjjqhUUKFADd+4BPoccPhwsej/sXCOxAwyR4npqMpbnS9TRNMI4jGmNUqfEkUHS/PwLAdfzjsYfTqX6CjMsBrUPpDUm3MfjvXjkjRfv+/oLT6VPFkBIleXP576OF66FUDlQK46lDsrBECP0MDZrK+ND97vjuwhhjVCgrOte3r4TZDwNM1opoJiMwjiMMw+DGaC/xYmxN5v5/OFxwvz8+Md+97vs+GJ9K+CHdDcqV0M1NpPYZ+z/FuqG5f319e5XR17fvb8/Kf+WhtfaJv6FGcsf75rmEmFLGSvHXqgaizyDExnD7/kixPNSpj8kPz2mqvolHMNOdNDdGWutFJRHezzAMivrg1y00Em4f4+majGDNxKcPZpJg1niPwVqLxhjFDY7PEMQ8ce1GoYh77dK7pNF+hpAB5HoSaztotM3BxeNx7xX8aZrgfD5HYU/IutLizSk7/Z088NzzD/rmvX8u/OXQv+97cEMiX6WgJPwPJcFC/8sJA0j4aa25R3ZDgZwwiCHZOw9preeaD3UgwIsjkhjG2BoRfUoppbVGmj/Rd70+ini6W8qkr69vOB6vg35/f8Ejjl4GJXNiIanySwQsxQNzhrqwlMeMJVGRE2ah61GoHNd1XVUDTeVg3/g1y8G+3A7RQGOXyIHQOs+FemR8JEYWEZDelBxHAwAa6XrpCUpcDqZpQu4QaE2kebDF2UiqBNTIhPqedSsPa5TAErKyIg+YQoe0IsNLQVCoFJoyNmWiqcX4sbQk5yuB8bZkXKk81OJx7rNuKdTdpBfrc5cDRUpkkaXjIyLy+PxmB5PgXg0kwiApOl4JS20ECnkAbvmvFn/9zVDrt08AuIAxn0+b0ZZ4/piM8+Sdj8fSZFupEDiEBE6nT0VVGNKXe9Iwh55QTX4OAZR+k8ln0WpY1NpzSe1T+GYmOHsgggigBPqYq7/TnoS6COAxv5Sk45K9AFvLTJbc3pBAEVrm3vbiSln6jTDajJM7iZ98nkDq24MEx3N3QkpCAM/r4Cg9w2Dp2L75SRxDzphbO4xc2ecbx3Id6Yui13oNlASIE7z1QQ1bGJKtvFPoHuLHc0x+eTIAISFbUxlLzXlLfpWQfb5dmCP3jyXE8PeuJ2tB8m56quenOjYvvUiPYXKPcypF1xbnCdQ6VzFn3Ne8xid03T8AAHjN06SP3+Kc18h5SWhLORSUaEG8liN5xSY7N8XheS3P71qrLZBIDWv8m9AHzz2UgOIteOSWjgRLkXtJ2FZMX30QvVTMz8cIGYAt2xbHk2+RB5EagVrnQm6V+/mNx88XPbPR9dS1lLRF5d8SifwV9NGSR27hWPDSektt8VZgvqOpZmtpD34oPltzLOmRW3RfLn2t7AeJzbnkUWRb8bd2o6Pms7/D8f09cG2jj1Zq27W/k+H9fZR5bfdegp/dWkQftTzxb/TIDcjP8oTC+6ug3+jjraA/u/0P+rggDXgUNLkAAAAASUVORK5CYII=", ob = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAKAAAAAgCAYAAACVf3P1AAACr0lEQVR42u1bUXKEIAxNOnsv4GTRkwEnoz8bG6nbKqgLbN5Mp2tbnUieL3nBAigUCoVCoXgDsOZk732Sx8451CVV3ALvfUopJQBIAJCMMctnXR3FLeRjAubIlVGheIVH6YkhBCajKOgIkNJwD1v+s5ZbDY7XOVfdYjWdFP4yxgyrgHmb0fr9ycok4255jb9q1G+apqHbDGstWGvBGLNSeWsttEZCjhfwt+gRUbMkfNReYGQSokhm4tbi+Z1J2EI5Xsgn4usFX0q+PxP7S/UlWlDCFfk2ckNEY5oQeaNbybnSBJTiiFqFEMBaC0QE1loIIWze6zuVsHfyVZsQY8yVJmRzxFODow25MSZ57xMRLfeaN/rvMiav4uBYiWj5PGwJvqoMczKXJxgrxUWcfyQhMUacpglYZVgBt1TnznL8n/JJFY8x4rAEvJp88zyf01g/z1+52YMkZPJxCX5XT/gX+TgmbhlaJ1+zCggAP+Q7ETHG0vOaUMKRlK8bF4yIi/LwXK7kGCvLeIwRpRG5Wwn3Kh/H2oufaHYO6L0H5xwQ0SrhkmBHjrmfrHHs8zwjAKTcFV/tjvcqn4ixG2DpguSLnZeA0oXna18x2jmrNBFRyokuS/RZa7FH+eTveiNfcQmW5DhbAZ1zKBPGSZbJ/i+2rb8/sy+a5xll8l/2hPXbdpvbayMoX7UC3DAHbB5754RQ9kLA5hy0tzlfty64B+xxx1vlc0/Z5W1Aub49u917XDDix5JQki/GCIhY7bx5Fppfq6c53yUElE/188XHZ9H4zBehpRKGEFYvMcQYiwbg+TrLfd1RyFftglfkg9XuxUf+c5J0x7Vkyftoec2RDEcxAXlBeMditXX2oQRkY5KrY80IRhJwRKeLNU/7qxEFKBR3uWAln0KhUCgUCoVCoTiCb0mdhBMUJkvTAAAAAElFTkSuQmCC", ab = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAYAAAAAwCAYAAAAYeq1+AAANKElEQVR42u1d25Xbug6FvPKbAq4bSAPzL00Bp4BpYBpIAbIKSAPTQAo4Bcj6nwbSgG8BKQDnw6YMQSBFUnx5TKzlNY7lyHxsABsgSAFUqVKlSpUqVapUqVKlSpUqVapUqVKlyrPKBesY1PGrsl/w9qpSpRo+q++UYjyrEa9jsdP4f/bv+Nm/P6sTcOh3CMNRpUqVSn7t5BC7823bzv+g759h4tu2xc/+HT77d7ADwbHZNvq671T29Tjt3duXlGNRCcdO8kv1v7ixjOYA8NbZX90P+Hn+A+r9E0QBs+G/9TeA8imj/+jKuKf91PGlGIe9vzG3F9evvU48Jgng/fb5rUfFqdTuMH0xO4J84/Ut1o0pavYbwtJBc2xUtEP7+vP8Z2ffufKZlPGC5UcHodqXop+7fwOV4nN5GT6QqcgXm6NHjVKldlPy5d8vZQsUHm4YuJlKft90uhwlAlDsX0r5fI000ColMzN+Fe1Qx0c/i9eWZ00NlRe9mPC/TwdqOibNfErX/PSLZT/mz+TUcHpdjuIAGmIAqfEjjBgfGzCLCULK8iTGP01T4hC9dEMRMgceq6/+qZBmI/K114EQ6ZhUqY+SMedq0MONs6T7FBdLJ6BLc16ipYyCOwBkwKadfexU0BoU4zjiOI5Gzx+e/dsY/EdIBYVaD4jVV7/7YlByk2oeTamPkG3N5SS22ha3XSZb8Ld7g3EcYRxHtMd4ONJ3yGsIHiWkVe28t7fvewQAOJ/P8Ld703p5xQAwGcBTsOPgSskXSquUrY+W81UKMdnSiTjtQhYFcAL8t3uD8/kMyo4om+I3P359+FaQEShEAUxs6PqXGv+u625/3+D7+ffif70MHzQtkIHN6RaXUi0yWf3OIoX28/wHpmlClk3xvXdWkYjBLAQbgcYxuj62bYvTNK0WtvWL2jnmRxqrFBHjWm46j8oW0HFTxl/ZDwCA0+kEAIDDMDR2RI/rsu69sY3hU0DNPUWi/d7r62tTrhLr26WM/+l0UhNGnEA3OwFq/DGpAyjVUIrtQKlKhhrPK05y9tFNqSj+27adMaLXgbLxDnddRgBYkRxGdjLotI7UlIF7igeAa85fMv4rfqB1AsGdVNiJ8FOA4tkcMiew+kLXdaAU5GXN7gqNdNwZQ0BjYzT+VEFSKUNohVfVPgobbkpejk70fY8SydE7gSom+6GIMWX+1E6ez2e+eNw46pb1d6JFAH3fwzAM0LatpwKkZj7awZtL+qZpAuwBmuHuBNTkqcnkq/5u7D+X0mf53dW+CV1oXAZW/BifhP9hGAokBjIGaF56ywmkdQCp05n+7UQ4ioOiw4ayMcrmhMGKPE6HsBMigpzmt1bvpf+bTuxyg2wiFv3jxp9GB1fjf/Fsj9OYbC3KbVyX1griCx9Tg/EHfdsfqzae6QXmNk4G/CNc89ELZqrmhq9vvDitaYRo83JdLqw++Nk8nU43AA0KGYRpmiScL/Qj3J4R2b41YSbkfnMTAxqGYWEg07I673THPJDKM9N+hWH+Vh4bpRBShYsKKOq9GvOt6xkjssVO2Q3jb8mG8q8FbOFfYHclslfkY071lkcCzPg7pLX2zZdUNUPxQvVStd90ves6eH19tbCRLu2+f5djg2OEpn6ordlvq/XtDRABaBdLxYnhXi4dk3OvBOj7fj7Mbsv4r5k/7Dy/536WDD1UjufNFWCmaZrfn7tp5Zh012lEdlvoQ0hYlvkyfMC/8L9FOZwuWthmQzFTAW740eHfnrXljWyo8Ue25KWMP2f+6GwrnEjY/GrbFtWiNM0mKAfL8W57XZErqmtt2xId8Nmpu8i3GyOBrutmjDfDfdz7vrcoEfXLLEStAtKlT1SnZMYZisWFYxfUM9szf5/fX7N+aaFUhd+qDRTYCjy0rVvXKbMDWFd63EozY2AGKU54OwAATjBwJpSZNZtzzxL+KU7CMrtoOrKKeqlDo07ab7HSLQqR1ol4O6iD5VhX65Gm6yb8E0fXhBhn20hAs0YQFC/fchjaK6iGyCzOK9RECigODBr+UuavwLVk/j798KvI6fteHE8a3pqu6xbplfH/1f0AuJ9rhKFSF7R4XAGet0kxIWU0EQBOfY/5KmiOzvNLjSTrT+YFf3nRlxIG7nyFCpXVXO6Fheuhijy6om3mxl+6Hl+W43yLBGYnoNrIsa8pHsCQDjdJCoiyO8aAEoW89safpnwocLquE5m/bPyTtNeYcuAMf+u6TiRFtH++gVl4SEzTVWqc27adjSb2iwF2WNROLybDwhl12nTo5qLp3EYaKVoYf4ecuF4HTYcquo61+nzrehqnq8c+tTM0HaRLXxF7uhsnh9Adk7yyZGTW+dxQSuuvPKZqHxpymnP+sRXYrAht284vPu6666a9GjpnEEps86LUIPGFPMhSTWOeY4obbmhkw5PyoT+Lti+ID2fL0gKlGfthyI0t1hR2OeE0jbl0PU0EsMq/Z6gOgtD5R7cqoO0qiGx1vZmqfcxtslkDCCVSDpSH32Q9IGgljkuFhMZpF4Ejmyq4wvYBIF/wlbDvz/yd52EzBZQS/0pi7nHIVx2UYSOYUA1RQriOapBtqn220z5Bjc9KIf52b1K52m5R5aUbi8COc2Y/FlJeVEpV5V8Y3i4DLRP/8nEcnPjwBV/K/OOkPPVkTLcIfDqdAh+zLuN/m/CE0YMt7EtOgJS25rChcgiMQslW3/d4q6qZ/4LTKYLxZBzHuX2k5Gtud9u2i8/VC9NtSkLTi47nnvcOr6hpONT8LscR9su5kMvk0qfi0LLdy/LCPO2lbaLjKenDNvbD9gMtsJgY+4HmR3+PLezT+VBz1Pc9ro+SzhlPahrPJ86+rjWqUswDSEEvGX/aB0yvuFjAKxrwTRii484VgRouN0zFI0Jb+Dc7gHRtpU7JxtjYG//0jiDmS9/fODpvg31u/Mn3nOWwD0j6QWA7fhfX7DbFKImWx0W1+4+uuvtV+8Ro44WXezWZrH4TJk1hf9yETYUEXxhmrDYhidiugpNy1aHTFy5t1TlKXc7fLuUZR3ebzNjXp7l8+rZtN12qg6jt8q3MO+wDvX4QTEael1jmkn/g//D9/HvlBOyrfWIYGf1uw+YGyJSv1IZTUgRqUKVdk1ROp5Ng4FKdcirjX9oHQBx7Ikd1vTc9znzL+NtjP/743jF5gcfFvt0eEpvqIJvTWS3HNXwIs38nZNwKjlt4u1pYpTtrpRxMk7zSJGUlS6rTFd3uv1UhoZPbuS5NuvOB9Ph32wkfV8ZxRF31jHu1Tyln8Jf/cKAQtpRjnxt/tXdimibrsdiZAtILPzxK6oQdOwzPiqZpWlUWqEhAMxEaBYgNumPg5zWYPjs2JfbJtlaaMtrlPB6zRDEU/9v7AGKvIc33R55GUONmx/y3TphMbYR10XLJj0W9WC8oc+xzgsOZ/6/uh3Nq8RBLiTmL9t94kQ5U38+/V+22r3WOm1LYf49jIY/sc1fUrbwoNWTsNNFEhuCCtviX9SCJ08XP/n2V7lTHmdvl/I/ZNzvajVueR0CGTAOZnMA0TbvSPgEcgJ9cz6SBRUool9Ct5oYQzDLnf2zSgVtSPpdFuJIYkb2i+uRFlwtjx2zrGcrQ0ocIJZ6XeUMhX/Nyz/lfEoxnDOJ08ajcK0NXTJFAZgfgPkCMAWXKF0IzTdPKCdB/bzP/nApgCr23WPUj5EplXJkiAd2iWKhzi1zbzJm++YFIUedltZtcl+5cM/9HxM+x2aczKfrqnqLiTkAisMvdytb3DYy2YM9E5QMWZTLQjfXTtuR6+HUVadekbhezUhaXhbGQ+M/9TOy2bVF3ro7aUauODNfj/ythb6sv5fdVtzgMHgU1wbf0+ylAzInI8eDz6hRi94srwTiOWuP/q/uR7Hm1tF3KKbljPyz7Nx2nTI/5iHy8wxfBYok659+mJqMCZEoBhWLzlZHnBjd3AtLBeXJ4HK+t9AHguvYkfHg6WoyJxvg/C75z9zNlRmH9Gwf3G9jL9/Nv7asM8Sl9zL0I9lgPQQ83R+u+87woNWg8Rxrq+Fz7tuafT95nOibV+LvM2SXi7vJQ5dd2D6jnnxziA/yrGbxctc4556Dcsdc5Ac1xwvgIfQrF/nUPVpGNf8rnEXwFJ1FqeambBC8DDZ9DjMWqSmXS1eDbj9H1r+QEXJ4oFRb/Fy3rtik9Di3cEeqZf8XZM0b0UfYB4Abgb59nrcvWPaUn/2RVRXQPmy9IDw0DuJaGckeQqm24jjxmYxwf+7K+vQwfi8VeuJ2rUzYZerbo4pL01F1LIHovUiCAvBDmtwiWMy9ZF3wfTTSlck3aJqzxn3ABmHIxgfFXqQLwzZ1tuTmXl+EDwVsRqeEN+cxg13tV4/9oktvQIQO5qRQz7jDk8X5VHoNkHuJ1ZoE7/spoeKsxr5LOAakUVK70T5VHkTx26aA34D75KF4ieSniMX0BnVmVKk5+gJ55lfv8qypVCjOe1bhWeQrJ8PjHKlWqVKlSpUoVjfwHayNAk4W2lYEAAAAASUVORK5CYII=", lb = "" + new URL("../assets/x11-sprite-monster.CQ0rjkuc.png", import.meta.url).href, cb = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAJAAAAAwCAYAAAD+WvNWAAAE20lEQVR42u1c7ZKrIAwNTt9LeDL1ydQn4/4xTjY3+NEaSHbLTGcr1e054eQDpAJ827dpt77v8zAMeRiGvHVl7Me/+JKuxfNbtHme7353pnwOOP24RtP273x2di49puN4F9+LGzulFKQTY4wwjiP0fZ9jjBBjzOM47p+v6xo2Q+a+73/0UxHhMen/0bb/81gr8MkAEAjfHTPyQBwoIo4LsW/9QUtA+L3DMORlWbhNRUHEGGGaph/n0GvWdQ10HD6xfSh57bIsME3T/vkwDDnGCMuyQIxxHxwEhX0AAEgUz6ef4/GZwTQi0TiOovE3g8MwDLAsC6zrCn3f/zcQxOgAAHyAdntKgrsbdej19HvGcQR0XG7zcRz3MaHnvSvajwREjylgBIpCQkFQYdGIRY+PxIOD9rSA0JjU+PSYi17iciZ6DSfA6Ij4ERPFjFyobT8UDtyNpl0hvENKKSBwFAASWJZlFxIVCBobX1IaRKCcpIZ45nn+LxJw3Gh0jvmKaDaDn/Z9knolwXDHpoJHQUl25320H3HfrYPCUfri3suB88h0pV2IRI+nMOTEIww1PMd0lHKPvPwp/LQepSkUswOPPKX3d6L/Ozw6SfkkUoQrnlBSOY8667rCNE37e8n478wEztJwSilIKZdHHu69JVFJTvX0jAzTF7UHFQ+3+VHUKYmHjEFAwWCB/VENhJGHe4DkhVIdwQfrJLyrzWBoHUELYCyWpRRAa42zwp/UbaqpuFTPHY3HEX4+DmwG+vksrLSGgCGUguTGx4E5CPEShqwppNIMR5osUFGd1UIFLirrQBQzFQsvpGndWgP72UW5VCfxviOwFyJRFfGU1oKucrHAA/GmlC5j18TdPRGhjmogPiU21MKdVWorPLCsuCMeTdzhU08orZuUZgSGItBtLi1SmHXM4UkiV0KoVHi2FpBXHhYwv7RJ8vUIjEhIZPubLYjoKgeh0MVBMcFDwivYvG0Ke6ewJjcDSySCpShknYMFvF3NAcIIhOsOfPUTGm77uDtZELD/SbyPCSilFPjWCX6/hd+ZtzYQpa0sZ8sUrSKoBbxqWyeuTjFrr07/Nuyt8Xa1PYOT7PvedDqQagqK3VIN1wJv15JsjLF4Y9V6XWEB99WFUE28oSbBs/029O6w1TUhi7hb4u1aejElZEU8vw23Nt5qAiqtT1hv3nDXxqsqIFpMH214slZEe8PdEm+zCFTIyeY92gvukohcFdFSkcc3OwlL7GZqCY+4b2D2UQMhoZIns7BqTjyecEuY6funxVNFQJifjzZ5W0wFXnFTzDXwvloS9DQb84ab71XXSrWvlgStbSr7ALvZwl8bq7qAeF4WPDd4EIx17K3s3Gwl+uli7ou9Ddauhld4bEfYrS18XsCqNg5VaiC6pcCL9/LfXVnG3xJrp+0VdBeip20bnvGznaDZpYCk2YDH2ZYn/C3wdjVIeRSPNDBeNtLXxKsiIJqP6eNdvDXEbp0D2rsF3k7bC7w26RcmViNQ6Rcx2jMwtVlYSimwp4q6TF/eZo8t8KqmMDJzcScebxzmecbHL1d9iohqET1Nk9vCmXFwlXJrYlZdSHzyR/wtBoSuBXngQZ8dtKWzrPW4vSoC+rb24gfy1H13KcxzI14M2l6sVb+5H4Avhy+Hv+0FXx6n7R/TxFVLNfJEQgAAAABJRU5ErkJggg==", ub = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAASAAAAAwCAYAAACxIqevAAAIBklEQVR42u1dWXbsKgzEd33Zx10GyTKyj7c/7kfifhhrBAnobukcn87goexGRUkInFJYWFhYWFhYWFhYWJiJlZRKSanEkwgLexKHFe+bUzm3+vfAPw9//dn+LLUjmn2Ye8NGGubx1df+Sk7lPPY8d/v76DVQx8w/56wxeD43y2uUlMox0ednPKOwlY5dUimlv9ccPV7TO156/VRtgl6zJoBLj8uEOL2K4oIv0dfT4P/OH1MUTo+SsTpf2BuSUC/xeJBPt7MLyaIlsBGiofBo9tHi5/4GkZ8H+fTgDwtDcwmi3qzY9o4m+IUkVPIvcTaKCFVahvg59SJx/IcyrBQRid8wiT1LfYV6evG8ySgJzVI9avwCEjr3o8jHijyp43ucGToGusa5X0tWns/f0tr7DAJ6M8IiHbjYhyweSojdJ+8VMtROZ600RsKxnZRSENGbhGJonqHsM9xLqjhEBZVC39/OivWmCgjls0vopMUfNqORTUzc1oli6TXPHEnbSFaQTzd+IBSzUG7aY0fwW4Zp4fRhtwY5m+TE+Z1TIZQqJyR03np/aOvFL8lPtaNZZvgzvPV0Mhr8EgLBckKP+y2pnEnq7/xRtKOF2/lPhGA2pOBJQK1SuVXLFpkjtQ5M1c7cHBdzsqIb5SE3IX5pY4bw30aWCl+xiw2H7xIacfkgMHR9R8d/NpaWOATmiNOGqvM9LMFwQ0TGqobB8Ex0nZqESl/tTPszVNSoLU1owyfu3rT1R+RzSfrRLquk9Cj+MEuFk2W9/40EZuaFIBIqBDml/z/b43vCk9GGitW3oESa4BqZ27mM7oEtQBSGWL25HFUie5Gy2ZqMsPzBDhW3ovAKIRcoBFt5bxwRPX5u8yAJDuUsGhVGFD2KU/sMrPBjUz56jC1cNCbLFcSwFRlx5PNMRIQpHOoep4+QIUnjG0kieSTvBkTN8r5gYJ7dlBCXmOOF4afajYWNVl6Lw6vy5OEV1JAwlbDN/CMBibSJTY6IZmLnlBCoioQVxFzuaTSHJcmhYfVAZJFiwkeu2NCQycO0BN5LkJb4tSHYSrXifm1WIeS9wrHbyBBDQFxINjUHlK6kghbtlXs4Rqo9QcJ6tNFxlcyaMI4kuQTnmTQq6Ny/ViJQoppSKuf/6s/e0bOVs9bb+3iavM+uOSGUSPKdVERqaeH8Ku75SsJiqv7H8juT1jFRf2dJtxphu5C143fUzt/qIo8CEN4k/M8dgj0hAXHhI7sBimJ1zgpqrC3mS16IqCmyTlBrcg8WyWCwhsrgfi7kIMQPqQdONZ2bNf5ZhhZZeuDXJGh3HBXrJqHiN5zNKoKC/50Lf6XFjEvwG4QZVslZiii0+FtVo/0/2F6T30JyI/gt8mGuCmiVYnBRc3mN8rn0KlzolZERs4zX2HgT/e2ZaxOqaSxP1XufKCEl//COUlkRhj0ZAVGJ2ZFtShI6X5PkoMzVhpNONUHUwutStSNdXsRL1VELx0uGysmixJJKN4mmOQvLafFr7bB0atEFjzkLeku+lOMrHSfu4/j5+fxUPcTjd0H03+Nd1c8ngwW4p8sOn81new+Di7pDjnEuhA7hh87fLjSPfXf1c7HCD91Djb9uv6dz/v3679A6NXVMfQ/g8/nFxy0w77UIPYd/qaLgRmG2UUBM4eFtS8xIkrMaassDWCVKfR/Zr6qby/tAy6pqVAwafjmrUO7c0tfraEMnMARLa3J3Zuf3wC8NvXZLQEsxk0PYE+aHUQR0wZIAAsowCVEVvqMNFzs3hl+LAyxUnISfIqfv/EF+948h+5TcVlH0yHN5YvUjorz3nDCyijvLcz4ezoydi8VHzAeDCMgVN5B4pvBrek2uhKCnV8aKEVlsBR89kswJkxCHp+NHjdFOpKko5JuFDXQ8hgRb5YPNx+J6dE3PKjmXFL8k3OTISRUiMktc3Gajj6otRiV5Lba/mrRiaQ+kd4OmZ1Bx/oovGs3rYAuMZfjeoHyQVz5Fi1+lgpT3JVFAOzjxqhKPFcrpz7sSEDaK0pKSVo6b48RGd+rRttz0Lp/N/5U90HGkw2o074b/83c7KkLJd/IEz5V+RqBuRJTgZ+NWxY0UA0Lzx3qfP7Qved40fzoQ10ZC7UgbUubXAN5hNrF0EmkbdpFLlU6siIaeqQh/ZvAn2eTWXgXErfQoydFA+7UTXaFjdkv6osWYQTavn6eCnBZyTIiAsIYyS+5TKzGy+DO91rMFAY3mMTTXl76kcFenluIPe5GkmKR+iiIbbkH2GQoIWrcZ3AfBT63DTFVMQ2s5e6kAyXeibYce+Gf6RhDTiygfqiGPvo7Zew4Y9yYMboIlN19MSkCjyq13lULJcSteMb0qjxT2RgQkfqle8ZldfXkVT9G/Dueh/hSz3C+jggPv0moX9Jc6OYSfIyYP/N3fWxBRmAUxaF8ouEL9iELP1B/CWKmHZ8QfqYywtyE7LnwZ6Y3FdUIOC9tLr00t1TGCf0V9UiiisCAggjyoXNFuzjeCfwfy8bY/4XZhXnL8LPY8P61kOrTEhGUIwBUaShQbRRwa/D3LaayaxhFzysKGYnSvBmShgERvXbVWcAmvMWrDL2iW+yj+Wepn5G0dEboFkbwkfpXjepYRpOb980n2eh/p8L12lcWwsLBO9TJKPtjL+zzxX4bUhTkZbOi+HV5f0aFo8Ie6CQuVJiAIa8eoc0AQaVgrq1mOPYM0gpjCwhY61G4OuDshxChYWJiheSwCHxYWFhbmYP8A30eM9u9EhssAAAAASUVORK5CYII=", db = {
    "x11-sprite-plane.png": sb,
    "x11-sprite-chopper.png": ib,
    "x11-sprite-train.png": ob,
    "x11-sprite-ship.png": ab,
    "x11-sprite-monster.png": lb,
    "x11-sprite-tornado.png": cb,
    "x11-sprite-explode.png": ub
  }, Eh = [
    ry,
    hy,
    ky,
    Cy,
    By,
    Gy,
    rb
  ];
  function hb(n) {
    const e = n.sheet ? db[n.sheet] ?? n.sheet : "";
    return {
      ...n,
      sheetUrl: e
    };
  }
  const fb = Eh.map(hb), pb = Object.fromEntries(Eh.filter((n) => n.engineType != null).map((n) => [
    n.engineType,
    n.id
  ]));
  function Ah(n, e) {
    return n !== "classic" ? null : fb.find((t) => t.id === e) ?? null;
  }
  function mb(n, e) {
    const t = pb[e];
    return t ? Ah(n, t) : null;
  }
  function vb() {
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
  function gb(n) {
    return n.zoom * n.tileWidth;
  }
  function yb(n) {
    return n.zoom * n.tileHeight;
  }
  function bb(n, e) {
    return n.frames.find((t) => t.index === e) ?? n.frames[0];
  }
  function Ya(n, e) {
    const t = bb(n, e);
    return {
      ...n.defaultMeasurements,
      ...t == null ? void 0 : t.measurements
    };
  }
  function ra(n, e) {
    return e === Bc ? vb() : Ah(n, e);
  }
  function wb(n, e) {
    var _a, _b2;
    const t = ra(e.packId, e.manifestId);
    if (!t) return null;
    const r = gb(n), s = yb(n), o = e.xHot ?? ((_a = Ya(t, e.frame).hotspot) == null ? void 0 : _a.x) ?? 0, l = e.yHot ?? ((_b2 = Ya(t, e.frame).hotspot) == null ? void 0 : _b2.y) ?? 0, u = e.scale ?? 1, d = t.frameWidth * r * u, f = t.frameHeight * s * u, [v, g] = n.worldPixelToScreen([
      e.worldX,
      e.worldY
    ]), y = {
      x: v - o * r * u,
      y: g - l * s * u,
      w: d,
      h: f
    }, _ = Ya(t, e.frame), E = Object.entries(_).map(([p, A]) => ({
      id: p,
      x: y.x + A.x * r * u,
      y: y.y + A.y * s * u
    }));
    return {
      bounds: y,
      attachments: E
    };
  }
  function kb(n, e) {
    const t = /^#([0-9a-f]{6})$/i.exec(n ?? "#ffffff"), r = t ? parseInt(t[1], 16) : 16777215;
    return [
      (r >> 16 & 255) / 255,
      (r >> 8 & 255) / 255,
      (r & 255) / 255,
      e
    ];
  }
  function _b(n, e) {
    var _a, _b2;
    const t = e.devicePixelsPerTile() / e.tileWidth, r = [];
    for (const s of n) {
      const o = ra(s.packId, s.manifestId);
      if (!o) continue;
      const l = o.frames.find((L) => L.index === s.frame) ?? o.frames[0], u = {
        ...o.defaultMeasurements,
        ...l == null ? void 0 : l.measurements
      }, d = s.xHot ?? ((_a = u.hotspot) == null ? void 0 : _a.x) ?? 0, f = s.yHot ?? ((_b2 = u.hotspot) == null ? void 0 : _b2.y) ?? 0, v = t * (s.scale ?? 1), [g, y] = e.worldPixelToDevice(s.worldX, s.worldY), _ = g - d * v, E = y - f * v, p = o.frameWidth * v, A = o.frameHeight * v;
      if (s.manifestId === Bc) {
        r.push({
          x: Math.round(_ + p / 4),
          y: Math.round(E + A / 4),
          w: Math.round(p / 2),
          h: Math.round(A / 2),
          color: kb(s.tint, s.opacity ?? 0.7)
        });
        continue;
      }
      !o.sheetUrl || !l || r.push({
        sheetUrl: o.sheetUrl,
        x: Math.round(_),
        y: Math.round(E),
        w: Math.round(p),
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
  const Sb = (n) => n.flag === true || n.type === "boolean";
  function xb(n, e = []) {
    const t = (r) => {
      const s = r.oneOf ? r.oneOf.join("|") : r.name.toUpperCase(), o = Sb(r) ? r.type === "boolean" ? `--${r.name}` : `--${r.name} ${s}` : s;
      return r.optional ? `[${o}]` : o;
    };
    return [
      n,
      ...e.map(t)
    ].join(" ");
  }
  function Tb(n) {
    const e = n.startsWith("$") ? /^\$[0-9a-f]+$/i.test(n) ? parseInt(n.slice(1), 16) : NaN : n.trim() === "" ? NaN : Number(n);
    if (!Number.isFinite(e)) throw new Error(`${n} is not a number`);
    return e;
  }
  function Eb(n, e, t = {}) {
    const r = {};
    for (const s of Object.keys(t)) if (!e.some((o) => o.name === s)) throw new Error(`${n} has no ${s}`);
    for (const s of e) {
      const o = t[s.name];
      if (o == null) {
        if (!s.optional) throw new Error(`${s.name} is missing: ${xb(n, e)}`);
        continue;
      }
      if (s.type === "boolean") {
        if (typeof o != "boolean") throw new Error(`${s.name} is true or false`);
        r[s.name] = o;
      } else if (s.type === "number" || s.type === "integer") {
        const l = typeof o == "number" ? o : Tb(String(o));
        if (s.type === "integer" && !Number.isInteger(l)) throw new Error(`${s.name} is a whole number`);
        r[s.name] = l;
      } else r[s.name] = String(o);
      if (s.oneOf && !s.oneOf.includes(String(o))) throw new Error(`${s.name} is one of ${s.oneOf.join(", ")}`);
    }
    return r;
  }
  function Ga(n, e) {
    return `commands.${n}.${e}`;
  }
  class Ab {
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
      const t = Mb(e);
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
      var _a;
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
        s = Eb(e, r.args, t.args ?? {});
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
      const l = await r.run(o), u = this.normalizeResult(l), d = u.undo ?? ((_a = r.undo) == null ? void 0 : _a.call(r, o));
      d && this.undoStack.push(d);
      const f = {
        command: r,
        context: o,
        result: u
      };
      return this.emit(f), u;
    }
    async dispatchShortcut(e, t = {}) {
      const r = this.shortcuts.get(Yl(e));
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
      var _a;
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
      if (s.source === "llm" && ((_a = r.policy) == null ? void 0 : _a.allowLLM) === false) throw new Error(`Command does not allow LLM proposals: ${e}`);
      const o = await this.preview(e, s), l = {
        id: Pb(e),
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
      for (const r of t) this.shortcuts.set(Yl(r), e.id);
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
      var _a, _b2;
      if (t.approvedProposalId) return false;
      const r = (_a = e.policy) == null ? void 0 : _a.requiresApproval;
      return typeof r == "boolean" ? r : typeof r == "function" ? r(t) : ((_b2 = e.policy) == null ? void 0 : _b2.risk) !== "safe";
    }
  }
  function Yl(n) {
    return n === " " ? "space" : n === "+" ? "plus" : n.split("+").map((e) => e.trim()).filter(Boolean).map((e) => {
      const t = e.toLowerCase();
      return t === "cmd" || t === "command" ? "meta" : t === "ctrl" ? "control" : t === "esc" ? "escape" : t === "space" ? "space" : t === "plus" ? "plus" : e.length === 1 ? e : t;
    }).sort((e, t) => Zu(e) - Zu(t) || e.localeCompare(t)).join("+");
  }
  function Mb(n) {
    return {
      ...n,
      labelKey: n.labelKey ?? Ga(n.id, "label"),
      descriptionKey: n.descriptionKey ?? (n.description ? Ga(n.id, "description") : void 0),
      groupKey: n.groupKey ?? (n.group ? Ga(n.id, "group") : void 0)
    };
  }
  function Qu(n) {
    const e = [];
    return n.altKey && e.push("alt"), n.ctrlKey && e.push("control"), n.metaKey && e.push("meta"), n.shiftKey && e.push("shift"), n.key === " " ? e.push("space") : n.key === "+" ? e.push("plus") : e.push(n.key.length === 1 ? n.key : n.key.toLowerCase()), Yl(e.join("+"));
  }
  function Zu(n) {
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
  function Pb(n) {
    const e = Math.random().toString(36).slice(2, 8);
    return `${n}:${Date.now().toString(36)}:${e}`;
  }
  function Cb(n, e, t = {}) {
    return {
      stream: n,
      timebase: e,
      devices: t,
      events: []
    };
  }
  const Lb = /* @__PURE__ */ new Map();
  function sa(n) {
    return Lb.set(n.name, n), n;
  }
  sa({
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
  sa({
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
  sa({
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
  const Mh = "command";
  sa({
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
  function Rb(n, e) {
    return n.subscribe(({ command: t, context: r, result: s }) => {
      r.source === "replay" || (s == null ? void 0 : s.handled) === false || e(Mh, "do", t.id, JSON.stringify(r.args ?? {}), String(r.source ?? ""), String(r.actor ?? ""));
    });
  }
  class Ib {
    constructor(e = () => 0, t = 1, r = 1e4) {
      __publicField(this, "now");
      __publicField(this, "timebase");
      __publicField(this, "limit");
      __publicField(this, "events", []);
      __publicField(this, "stop", null);
      this.now = e, this.timebase = t, this.limit = r;
    }
    attach(e) {
      var _a;
      return (_a = this.stop) == null ? void 0 : _a.call(this), this.stop = Rb(e, (t, r, ...s) => {
        this.events.push([
          this.now(),
          t,
          r,
          ...s
        ]), this.events.length > this.limit && this.events.shift();
      }), this;
    }
    detach() {
      var _a;
      (_a = this.stop) == null ? void 0 : _a.call(this), this.stop = null;
    }
    clear() {
      this.events = [];
    }
    stream(e = "commands") {
      const t = Cb(e, this.timebase, {
        [Mh]: {
          dialect: "command"
        }
      });
      return t.events = [
        ...this.events
      ], t;
    }
  }
  const en = new Ab();
  let Ph = () => 0;
  function Ob(n) {
    Ph = n;
  }
  const Fb = new Ib(() => Ph(), 1).attach(en), Pi = [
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
  ], Ch = Object.fromEntries(Pi.map((n) => [
    n.id,
    n
  ])), Lh = 1023, Db = 816, Nb = 0, $b = 2, Bb = 20, Ub = 48, ed = 4096, td = 8192, Wb = 42;
  function zb(n, e, t) {
    const r = Math.floor(e.length / t), s = (g) => g === Nb || (g & (ed | td)) === (ed | td), o = (g, y) => {
      if (g < 0 || y < 0 || g >= r || y >= t) return false;
      const _ = e[g * t + y] & Lh;
      return _ >= $b && _ <= Bb;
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
    return n.setTile(f, v, Ub), n.floodCount = 30, n.sendMessage(Wb, f, v, true, true), {
      ok: true
    };
  }
  const jb = 5, Hb = 6, nd = (n, e) => {
    try {
      return (n.getActiveSprites() ?? []).some((t) => t.type === e && t.frame !== 0);
    } catch {
      return false;
    }
  }, rd = (n) => {
    if (!n) return 0;
    let e = 0;
    for (let t = 0; t < n.length; t++) e = e * 31 + n[t] | 0;
    return e;
  };
  function sd(n, e, t, r) {
    if (!n) return t(), {
      ok: true
    };
    const s = rd(n);
    for (let o = 0; o < e; o++) if (t(), rd(n) !== s) return {
      ok: true
    };
    return {
      ok: false,
      why: r
    };
  }
  const no = {
    ok: true
  }, Gl = [
    {
      id: "monster",
      label: "Monster",
      make: (n) => nd(n, jb) ? {
        ok: false,
        busy: true,
        why: "The monster is still about"
      } : (n.makeMonster(), no)
    },
    {
      id: "fire",
      label: "Fire",
      make: (n, e) => sd(e, 40, () => n.makeFire(), "Nothing here will burn")
    },
    {
      id: "flood",
      label: "Flood",
      make: (n, e, t) => {
        const r = sd(e, 20, () => n.makeFlood(), "");
        return r.ok || !e ? r : zb(n, e, t);
      }
    },
    {
      id: "meltdown",
      label: "Meltdown",
      make: (n, e) => e && !e.some((t) => (t & Lh) === Db) ? {
        ok: false,
        why: "There is no nuclear power plant to melt down"
      } : (n.makeMeltdown(), no)
    },
    {
      id: "tornado",
      label: "Tornado",
      make: (n) => nd(n, Hb) ? {
        ok: false,
        busy: true,
        why: "The tornado is still about"
      } : (n.makeTornado(), no)
    },
    {
      id: "earthquake",
      label: "Earthquake",
      make: (n) => (n.makeEarthquake(), no)
    }
  ], Ho = [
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
  ], Gr = {
    waiting: () => false,
    accept: () => {
    }
  };
  function jr(n, e = false) {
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
  function As(n) {
    if (typeof n.cssPixelsPerTile == "function") return n.cssPixelsPerTile();
    const e = n.canvas;
    if (!e) return 0;
    const t = e.getBoundingClientRect(), r = t.width > 0 ? t.width : e.clientWidth;
    return r <= 0 ? 0 : n.atlasTileWidth * 4 * n.zoom / (e.width / r);
  }
  function Vb(n, e, t) {
    if (typeof n.panToKeepWorldAtScreen == "function") {
      n.panToKeepWorldAtScreen(e, t);
      return;
    }
    n.viewport.panToKeepWorldAtScreen(e, t);
  }
  const Vo = 3, qb = 9, Rh = 2e3, Ih = (n) => n >= Rh ? Math.min(10, n / 600) : Math.max(0.4, Math.min(1.5, n / 600)), Oh = 10, Yb = 4, Gb = 2;
  let Fh = Oh;
  function Xb(n) {
    Fh = Math.max(3, Math.min(30, n));
  }
  const Dh = (n) => n >= Rh ? Fh : Vo, id = (n) => {
    const e = Math.max(0, Math.min(1, n));
    return e * e * e * (e * (e * 6 - 15) + 10);
  };
  function li(n, e = Vo) {
    if (n < 0 || n >= e) return 0;
    if (e <= Vo) return Math.sin(Math.PI * n / e);
    const t = Math.min(Yb, e * 0.4), r = Math.min(Gb, e * 0.25);
    return Math.min(id(n / t) ** 2, id((e - n) / r));
  }
  function Nh(n, e, t = 0, r = Vo) {
    if (n < 0 || n >= r) return null;
    const s = qb * e * li(n, r), o = 1 + 0.25 * Math.sin(t * 2.399), l = t * 1.618, u = 0.6 * Math.sin(2 * Math.PI * 13 * o * n + l) + 0.4 * Math.sin(2 * Math.PI * 21 * n + 1.3 + 2 * l), d = 0.6 * Math.sin(2 * Math.PI * 11 * o * n + 0.7 + 3 * l) + 0.4 * Math.sin(2 * Math.PI * 17 * n + 2.1 + l);
    return [
      s * u,
      s * d
    ];
  }
  function Uc(n, e, t = performance.now(), r = 0) {
    const s = Ih(e), o = Dh(e);
    let l = 0;
    const u = () => {
      const d = Nh((performance.now() - t) / 1e3, s, r, o);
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
  function Kb(n, e, t) {
    const r = [
      ...n.querySelectorAll("[data-shake]")
    ].map((s, o) => Uc(s, e, t, o + 1));
    return () => r.forEach((s) => s());
  }
  const $h = [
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
  ], Fi = [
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
  ], Cs = 128, vi = 960, Bh = 10, Pt = {
    melting: false,
    rule: "melt",
    flow: -7,
    edges: "wrap",
    steps: 1,
    offset: 0,
    quakeEnergy: 10,
    quakeSeconds: Oh,
    quaking: false
  }, Xl = /* @__PURE__ */ new Set();
  function Jb(n) {
    return Xl.add(n), n({
      ...Pt
    }), () => void Xl.delete(n);
  }
  const Yn = () => Xl.forEach((n) => n({
    ...Pt
  }));
  function Qb(n, e) {
    var _a;
    const t = n == null ? void 0 : n.micropolis;
    t && (Pt.melting = t.heatSteps > 0, Pt.rule = t.heatRule === 1 ? "eco" : "melt", Pt.flow = t.heatFlow, Pt.edges = ((_a = Fi.find((r) => r.wrap === t.heatWrap)) == null ? void 0 : _a.id) ?? "wrap", t.heatSteps > 0 && (Pt.steps = t.heatSteps), Yn());
  }
  const ia = (n, e, t) => Math.max(e, Math.min(t, Math.round(n)));
  function Zb(n, e) {
    Pt.flow = ia(e, -Cs, Cs), n.micropolis.heatFlow = Pt.flow, Yn();
  }
  function ew(n, e) {
    Pt.edges = e, n.micropolis.heatWrap = Fi.find((t) => t.id === e).wrap, Yn();
  }
  function tw(n, e) {
    Pt.steps = ia(e, 1, Bh), Pt.melting && (n.micropolis.heatSteps = Pt.steps), Yn();
  }
  function nw(n, e, t) {
    Pt.offset = (Math.round(t) % vi + vi) % vi, Pt.melting && e && Uh(n, e, Pt.offset), Yn();
  }
  function Uh(n, e, t) {
    e.tileRotate && n.rotateMapTiles(e.tileRotate), e.tileRotate = t, gi = t ? e : null, t && n.rotateMapTiles(-t), n.render();
  }
  let gi = null;
  function rw(n) {
    gi && (gi.tileRotate = 0), gi = null;
    const e = n == null ? void 0 : n.micropolis;
    e && (e.heatSteps = 0), Pt.melting && (Pt.melting = false, Yn());
  }
  function sw(n, e, t) {
    const r = n.micropolis;
    Pt.rule = e, !Pt.melting && t && Uh(n, t, Pt.offset), r.heatRule = e === "eco" ? 1 : 0, r.heatFlow = Pt.flow, r.heatWrap = Fi.find((s) => s.id === Pt.edges).wrap, r.heatSteps = Pt.steps, Pt.melting = true, n.render(), Yn();
  }
  function iw(n, e) {
    const t = n.micropolis;
    (e == null ? void 0 : e.tileRotate) && (n.rotateMapTiles(e.tileRotate), e.tileRotate = 0), gi = null, t.heatSteps = 0, Pt.melting = false, n.render(), Yn();
  }
  const ow = [
    1e4,
    1e5,
    1e6
  ], aw = 2e9;
  function Wh(n, e) {
    const t = n.micropolis, r = Math.max(0, Math.min(aw, Number(t.totalFunds) + Math.round(e)));
    return t.setFunds(r), n.render(), r;
  }
  const lw = 1e4;
  function cw(n, e = Math.random) {
    const t = Wh(n, lw), r = e() < 0.25;
    return r && n.micropolis.makeEarthquake(), {
      funds: t,
      quake: r
    };
  }
  const yi = /* @__PURE__ */ new Set(), Kl = /* @__PURE__ */ new Set();
  function uw(n) {
    return Kl.add(n), () => void Kl.delete(n);
  }
  function dw(n) {
    return yi.add(n), () => void yi.delete(n);
  }
  function hw(n) {
    Pt.quakeEnergy = ia(n, 1, 10), Yn();
  }
  function fw(n) {
    Pt.quakeSeconds = ia(n, 3, 30), Yn();
  }
  let is = null;
  function pw() {
    is == null ? void 0 : is();
  }
  const mw = (n) => 2e3 + 400 * n, od = 1023, ad = 20, vw = 44, gw = 56, yw = 2048, bw = 4096;
  function ww(n, e = Math.random, t = setInterval, r = clearInterval, s = () => Date.now()) {
    const o = n.micropolis, l = n.mapData, u = Pt.quakeSeconds, d = 0.3 + 0.7 * (Pt.quakeEnergy - 1) / 9;
    if (Xb(u), Pt.quaking = true, Yn(), o.makeEarthquake(), yi.forEach((T) => T(mw(Pt.quakeEnergy))), !l) {
      const T = setTimeout(() => {
        is = null, Pt.quaking = false, Yn();
      }, u * 1e3);
      return is = () => {
        clearTimeout(T), is = null, Pt.quaking = false, yi.forEach((B) => B(0)), Yn();
      }, 0;
    }
    const f = [];
    for (let T = 0; T < l.length; T++) (l[T] & od) > ad && f.push(T);
    for (let T = f.length - 1; T > 0; T--) {
      const B = Math.floor(e() * (T + 1));
      [f[T], f[B]] = [
        f[B],
        f[T]
      ];
    }
    const v = 0.05, g = Array.from({
      length: Math.ceil(u / v)
    }, (T, B) => li(B * v, u)).reduce((T, B) => T + B, 0), y = (T) => {
      let B = 0;
      for (let P = 0; P * v < Math.min(T, u); P++) B += li(P * v, u);
      return d * (T >= u ? 1 : B / g);
    }, _ = s();
    let E = 0, p = -1, A;
    return is = () => {
      r(A), is = null, Pt.quaking = false, yi.forEach((T) => T(0)), Yn();
    }, A = t(() => {
      const T = (s() - _) / 1e3;
      if (T - p >= 0.8 && T < u) {
        p = T;
        const P = li(T, u);
        Kl.forEach((O) => O(P));
      }
      const B = Math.floor(f.length * y(T));
      for (; E < B; E++) {
        const P = f[E];
        if ((l[P] & od) <= ad) continue;
        const O = e() < 0.15 + 0.3 * li(T, u);
        l[P] = O ? gw + Math.floor(e() * 8) | yw : vw + Math.floor(e() * 4) | bw;
      }
      n.syncMapViews(), n.render(), T >= u && (r(A), is = null, Pt.quaking = false, Yn());
    }, 100), Math.floor(f.length * d);
  }
  let Xa = false;
  function kw() {
    if (!Xa) {
      if (en.get("sim.toggle-pause")) {
        Xa = true;
        return;
      }
      en.registerAll(_w()), Xa = true;
    }
  }
  function _w() {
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
            oneOf: Fc.filter((n) => !n.disabled).map((n) => n.id)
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
        enabled: Pn,
        run: (n) => {
          const e = n.simulator.micropolis, t = n.simulator.micropolisengine, r = n.args, s = e.getTile(r.x, r.y) & 1023, o = t.WORLD_W, l = t.WORLD_H, u = Mg(r.tool, r.x, r.y, (g, y) => g < 0 || y < 0 || g >= o || y >= l ? null : e.getTile(g, y) & 1023), d = e.doTool(Eg(t, r.tool), r.x, r.y);
          n.simulator.render();
          const f = Lg(t, d, r.tool, s, u);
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
        enabled: Ka,
        preview: ({ simulator: n }) => ({
          label: (n == null ? void 0 : n.paused) ? "Resume simulation" : "Pause simulation"
        }),
        run: ({ simulator: n }) => {
          if (n) {
            if (n.paused && Gr.waiting()) {
              Gr.accept(), n.setPaused(false);
              return;
            }
            n.setPaused(!n.paused);
          }
        }
      },
      ...kr.map((n) => ({
        id: `sim.speed.${n.id}`,
        label: n.label,
        description: `Run the city at ${n.label}: about ${Math.round(rh(n))} steps a second`,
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
        enabled: Ka,
        run: ({ simulator: e }) => {
          e && (e.setSpeed(n), Gr.waiting() && Gr.accept(), e.setPaused(false));
        }
      })),
      ...Gl.map((n) => ({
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
        enabled: Pn,
        run: ({ simulator: e }) => {
          var _a;
          if (!(e == null ? void 0 : e.micropolis)) return;
          e.syncMapViews();
          const t = n.make(e.micropolis, e.mapData, ((_a = e.micropolisengine) == null ? void 0 : _a.WORLD_H) ?? 100);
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
            oneOf: Pi.map((n) => n.id)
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
        enabled: Pn,
        run: (n) => {
          var _a;
          const e = (_a = n.simulator) == null ? void 0 : _a.micropolis, t = n.args, r = Ch[t.option];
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
            oneOf: Ho.map((n) => n.label.toLowerCase())
          }
        ],
        policy: {
          risk: "reversible",
          allowLLM: true
        },
        enabled: Pn,
        run: (n) => {
          var _a;
          const e = (_a = n.simulator) == null ? void 0 : _a.micropolis, t = n.args, r = Ho.find((s) => s.label.toLowerCase() === t.level);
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
        enabled: Pn,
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
        enabled: Tr,
        run: ({ simulator: n }) => {
          n && n.setTileSet((n.tileSet + 1) % wr.length);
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
        enabled: Tr,
        run: ({ simulator: n }) => {
          n && n.setTileSet((n.tileSet + wr.length - 1) % wr.length);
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
            oneOf: wr.map((n) => n.id)
          }
        ],
        policy: {
          risk: "safe",
          allowLLM: true
        },
        enabled: Ka,
        run: (n) => {
          const e = wr.findIndex((t) => t.id === n.args.set);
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
        enabled: Tr,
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
        enabled: Tr,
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
            oneOf: $h.map((n) => n.id)
          }
        ],
        policy: {
          risk: "destructive",
          allowLLM: true,
          requiresApproval: true
        },
        enabled: Pn,
        run: (n) => sw(n.simulator, n.args.rule, n.tileRenderer)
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
        enabled: Pn,
        run: (n) => iw(n.simulator, n.tileRenderer)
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
        enabled: Pn,
        run: (n) => nw(n.simulator, n.tileRenderer, n.args.offset)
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
        enabled: Pn,
        run: (n) => ({
          handled: true,
          message: `Funds: $${Wh(n.simulator, n.args.amount).toLocaleString()}`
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
        enabled: Pn,
        run: (n) => {
          const e = cw(n.simulator);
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
        enabled: Pn,
        run: ({ simulator: n }) => {
          var _a;
          const e = n.micropolis, t = ((_a = n.micropolisengine) == null ? void 0 : _a.WORLD_H) ?? 100, r = Gl.map((s) => [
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
        enabled: Pn,
        run: (n) => ({
          handled: true,
          message: `${ww(n.simulator).toLocaleString()} tiles going`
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
        enabled: Pn,
        run: () => (pw(), {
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
        enabled: Pn,
        run: (n) => hw(n.args.energy)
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
        enabled: Pn,
        run: (n) => fw(n.args.seconds)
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
        enabled: Pn,
        run: (n) => Zb(n.simulator, n.args.flow)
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
            oneOf: Fi.map((n) => n.id)
          }
        ],
        policy: {
          risk: "reversible",
          allowLLM: true
        },
        enabled: Pn,
        run: (n) => ew(n.simulator, n.args.edges)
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
        enabled: Pn,
        run: (n) => tw(n.simulator, n.args.steps)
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
        enabled: Tr,
        run: (n) => ro(n, -1, 0)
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
        enabled: Tr,
        run: (n) => ro(n, 1, 0)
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
        enabled: Tr,
        run: (n) => ro(n, 0, -1)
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
        enabled: Tr,
        run: (n) => ro(n, 0, 1)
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
        enabled: Tr,
        run: (n) => cd(n, ld(n, 1.025))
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
        enabled: Tr,
        run: (n) => cd(n, ld(n, 0.975))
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
        enabled: Pn,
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
        enabled: Pn,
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
  function Ka(n) {
    return !!n.simulator;
  }
  function Pn(n) {
    var _a;
    return !!((_a = n.simulator) == null ? void 0 : _a.micropolis);
  }
  function Tr(n) {
    return !!n.simulator && !!n.tileRenderer;
  }
  function ro(n, e, t) {
    var _a;
    const { simulator: r, tileRenderer: s } = n;
    if (!r || !s) return;
    jr(s, false);
    const o = As(s);
    if (o <= 0) return;
    const l = 48 * Number(((_a = n.args) == null ? void 0 : _a.scale) ?? 1);
    s.panBy(e * l / o, t * l / o), r.render();
  }
  function ld(n, e) {
    var _a;
    const t = Number((_a = n.args) == null ? void 0 : _a.factor);
    return Number.isFinite(t) && t > 0.5 && t < 2 ? t : e;
  }
  function cd(n, e) {
    const { simulator: t, tileRenderer: r } = n;
    !t || !r || (r.zoomBy(e), t.render());
  }
  let so = ne("road"), xs = ne(null), Ja = ne(null), Qa = ne(0), ti = ne(0);
  const Vt = {
    get activeToolId() {
      return i(so);
    },
    get toolRevision() {
      return i(Qa);
    },
    setActiveTool(n) {
      var _a;
      ((_a = Oi[n]) == null ? void 0 : _a.disabled) || i(so) !== n && (i(so) === "query" && le.clearZoneStatus(), C(so, n, true), C(Ja, null), C(Qa, i(Qa) + 1), Wg(n));
    },
    get hoverTile() {
      return i(xs);
    },
    get hoverRevision() {
      return i(ti);
    },
    setHoverTile(n) {
      var _a, _b2;
      if (n === null) {
        i(xs) !== null && (C(xs, null), C(ti, i(ti) + 1));
        return;
      }
      const e = Math.floor(n[0]), t = Math.floor(n[1]);
      ((_a = i(xs)) == null ? void 0 : _a[0]) === e && ((_b2 = i(xs)) == null ? void 0 : _b2[1]) === t || (C(xs, [
        e,
        t
      ], true), C(ti, i(ti) + 1));
    },
    get lastToolFeedback() {
      return i(Ja);
    },
    setLastToolFeedback(n) {
      C(Ja, n, true);
    }
  }, zh = "" + new URL("../assets/all.BfktESpU.png", import.meta.url).href;
  var Sw = Z('<canvas class="tileview-canvas svelte-1ogsnyu" tabindex="0"></canvas>'), xw = Z('<div class="renderer-problem svelte-1ogsnyu" role="alert"> </div>'), Tw = Z("<!> <!>", 1);
  function Ew(n, e) {
    _t(e, true);
    const t = {
      ...na
    }, r = [
      {
        url: zh,
        tileCount: 960,
        tilesPerSet: 960,
        rowsPerSet: 32
      }
    ], s = 16, o = 16;
    let l = ne(null);
    const u = new Ac("TileView.svelte:");
    let d = null, f = ne(null);
    function v(F) {
      switch ((F ?? "").toLowerCase()) {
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
    function g(F) {
      return F.addEventListener("wheel", pn, {
        passive: false
      }), {
        destroy: () => F.removeEventListener("wheel", pn)
      };
    }
    let y = ne(0), _ = null, E = null, p = null, A = false, L = false, T = ne(false), B = ne(null), P = null, O = false, N = false, G = ne(false);
    function K(F) {
      return F instanceof zl || F instanceof Wl || F instanceof hh ? F : null;
    }
    let ke = true, Se = 0, Ee = null, he = false, _e3 = null;
    function D(F, J) {
      if (!he || !_e3) return [
        F,
        J
      ];
      const be = F - _e3[0], Ie = J - _e3[1];
      return Math.abs(be) >= Math.abs(Ie) ? [
        F,
        _e3[1]
      ] : [
        _e3[0],
        J
      ];
    }
    function V(F) {
      if (!he || !ve) return F;
      const J = F[0] - ve[0], be = F[1] - ve[1];
      return Math.abs(J) >= Math.abs(be) ? [
        F[0],
        ve[1]
      ] : [
        ve[0],
        F[1]
      ];
    }
    let ue = ne(false), H = [
      0,
      0
    ], se = [
      0,
      0
    ], ve = [
      0,
      0
    ], ie = false, we = false, Q = false, de = false, ye = false, U = false, q = 0.05, Pe = null, Be = 1e3 / 60, He = [], oe = null, W = 0;
    const fe = {};
    let te = null, De = null, Oe = "";
    function lt(F) {
      if (!i(l)) return [
        0,
        0
      ];
      const J = i(l).getBoundingClientRect();
      return [
        F.clientX - J.left,
        F.clientY - J.top
      ];
    }
    function Je(F) {
      !p || !i(T) || !P || (jr(p, false), H = lt(F), he = F.ctrlKey, F.shiftKey !== i(ue) && C(ue, F.shiftKey, true), Vb(p, P, V(H)), Ot(), it(), Qe());
    }
    let Xe = 0, Me = 0;
    function xt() {
      if (!i(l)) return {
        vx: 0,
        vy: 0
      };
      const F = i(l).getBoundingClientRect();
      return pg(H[0], H[1], F.width, F.height);
    }
    function Qe() {
      if (Xe || !(O || i(T)) || !p) return;
      const F = xt();
      !F.vx && !F.vy || (Me = performance.now(), Xe = requestAnimationFrame(ct));
    }
    function ct(F) {
      if (Xe = 0, !(O || i(T)) || !p) return;
      const J = xt();
      if (he && i(T) && ve && (Math.abs(H[0] - ve[0]) >= Math.abs(H[1] - ve[1]) ? J.vy = 0 : J.vx = 0), !J.vx && !J.vy) return;
      const be = Math.min(0.05, Math.max(0, (F - Me) / 1e3));
      Me = F, jr(p, false);
      const Ie = As(p);
      if (Ie > 0) {
        const ft = i(T) ? -1 : 1;
        p.panBy(ft * J.vx * be / Ie, ft * J.vy * be / Ie), i(T) ? P = p.viewport.screenToWorldTile(H) : (se = Yt(), Vt.setHoverTile(se), Bt(se[0], se[1])), Ot(), it();
      }
      Xe = requestAnimationFrame(ct);
    }
    function an(F) {
      i(T) && (F && i(B) !== null && F.button !== i(B) || (C(T, false), C(B, null), P = null, window.removeEventListener("mousemove", Je), window.removeEventListener("mouseup", an), it()));
    }
    function Gt() {
      window.addEventListener("mousemove", Je), window.addEventListener("mouseup", an);
    }
    function me() {
      return {
        source: "keyboard",
        simulator: te,
        tileRenderer: p,
        tileLayersLength: r.length,
        args: {}
      };
    }
    function Y() {
      return ie || we || Q || de;
    }
    function ge(F) {
      const J = {};
      return ie && fe.left != null && (J.left = F - fe.left), we && fe.right != null && (J.right = F - fe.right), Q && fe.up != null && (J.up = F - fe.up), de && fe.down != null && (J.down = F - fe.down), J;
    }
    function Te(F, J = performance.now()) {
      if (!p || !te || F <= 0) return false;
      const be = ge(J);
      if (Object.keys(be).length === 0) return false;
      jr(p, false);
      const Ie = As(p);
      if (Ie <= 0) return false;
      const { screenDx: ft, screenDy: ot } = dg(be, F, t);
      return ft === 0 && ot === 0 ? false : (p.panBy(ft / Ie, ot / Ie), Ot(), it(), true);
    }
    function Ue(F) {
      if (!Y() || !p || !te) {
        oe = null, W = 0;
        return;
      }
      oe = requestAnimationFrame(Ue);
      const J = W;
      W = F, !(J <= 0) && Te(Math.min((F - J) / 1e3, 0.05), F);
    }
    function Ke() {
      typeof window > "u" || oe === null && (W = 0, oe = requestAnimationFrame(Ue));
    }
    function Re() {
      oe !== null && typeof window < "u" && (cancelAnimationFrame(oe), oe = null), W = 0;
    }
    function Ce(F) {
      Rn();
      const J = performance.now();
      fe[F] = J, Te(1 / 60, J), Ke();
    }
    function rt(F) {
      delete fe[F], Y() || Re();
    }
    function Tt(F) {
      He.indexOf(F) < 0 && He.push(F), Pe === null && (Pe = setInterval(qt, Be));
    }
    function hn(F) {
      F === null ? He = [] : He.indexOf(F) >= 0 && He.splice(He.indexOf(F), 1), He.length === 0 && Pe !== null && (clearInterval(Pe), Pe = null);
    }
    function qt() {
      if (!p || !te) return;
      const F = me();
      ye && en.dispatch("view.zoom-in", F), U && en.dispatch("view.zoom-out", F);
    }
    function Ot() {
      const F = p == null ? void 0 : p.viewport;
      if (!F) return;
      const J = `${F.panX},${F.panY},${F.zoom},${F.screenWidth},${F.screenHeight},${F.screenZoomFactor}`;
      if (J === Oe) return;
      Oe = J;
      const be = p ? As(p) : 0;
      be > 0 && le.setMapView(F.panX, F.panY, F.screenWidth / be, F.screenHeight / be), le.bumpMapCameraRevision();
    }
    kw(), kt(() => {
      le.mapRevision, L && p && it();
    });
    async function $t(F) {
      var _a, _b2;
      const J = te == null ? void 0 : te.micropolisengine;
      if (!J || !te) return null;
      let be = [
        ...F
      ];
      for (; be.length && i(l); ) {
        const Ie = ph(i(l), {
          prefer: be
        });
        if (Ie == null) {
          console.warn(`TileView.svelte: this browser offers none of ${be.join(", ")}`);
          break;
        }
        try {
          return await Ie.renderer.initialize(i(l), Ie.context, te.mapData, te.mopData, J.WORLD_W, J.WORLD_H, s, o, r), {
            renderer: Ie.renderer,
            backend: Ie.backend,
            webglContext: Ie.webglContext
          };
        } catch (ft) {
          const ot = be.slice(be.indexOf(Ie.backend) + 1);
          console.warn(`TileView.svelte: the ${Ie.backend} renderer did not start${ot.length ? `, trying ${ot[0]}` : ""}:`, ft), (_b2 = (_a = Ie.renderer).destroy) == null ? void 0 : _b2.call(_a), be = ot, C(y, i(y) + 1), await xi();
        }
      }
      return null;
    }
    function ut(F, J, be) {
      p = F, E = J, _ = be, console.log(`TileView.svelte: using ${J} tile renderer`), mi.backend = J, mi.forced = d !== null, F.zoomMin = 1 / 64;
      const Ie = K(F);
      Ie && (Ie.onNeedsRender = () => it()), (F instanceof zl || F instanceof Wl) && (F.onFailure = (ft) => void nn(F, J, ft), F.failure !== null && nn(F, J, F.failure)), te && en.setDefaultContext({
        simulator: te,
        tileRenderer: F
      });
    }
    let tn = false;
    async function nn(F, J, be) {
      var _a;
      if (!(tn || F !== p)) {
        tn = true;
        try {
          const Ie = qe(), ft = F.tileLayer;
          L = false, p = null, (_a = F.destroy) == null ? void 0 : _a.call(F);
          const ot = d ? [] : _o.slice(_o.indexOf(J) + 1);
          if (console.warn(`TileView.svelte: the ${J} renderer failed (${be})${ot.length ? `; moving to ${ot[0]}` : ""}`), !ot.length) {
            C(f, `The ${J} renderer stopped working: ${be}`);
            return;
          }
          C(y, i(y) + 1), await xi();
          const Xt = await $t(ot);
          if (!Xt) {
            C(f, `The ${J} renderer stopped working, and no other would start. (${be})`), console.error(`TileView.svelte: no renderer would start after ${J} failed`);
            return;
          }
          ut(Xt.renderer, Xt.backend, Xt.webglContext), Xt.renderer.tileLayer = ft, Ie && (Xt.renderer.zoomTo(Ie.zoom), Xt.renderer.panTo(Ie.panX, Ie.panY)), L = true, Et(), it(), ze();
        } finally {
          tn = false;
        }
      }
    }
    async function ln(F) {
      var _a;
      console.log("TileView.svelte: initialize:", "micropolisSimulator:", F), te = F;
      const J = F;
      if (Ob(() => J.ticks), !te || !i(l)) return;
      if (A && p) {
        console.log("TileView.svelte: initialize skipped (already initialized)"), Et();
        return;
      }
      if (i(l) == null) {
        console.log("TileView.svelte: initialize: canvasGL is null!");
        return;
      }
      const be = v(new URLSearchParams(location.search).get("renderer"));
      d = be;
      const Ie = be ? [
        be
      ] : _o, ft = new URLSearchParams(location.search), ot = (gn, Fn) => {
        if (!ft.has(gn)) return Fn;
        const ar = ft.get(gn);
        return ar !== "0" && ar !== "off" && ar !== "false";
      }, Xt = ot("pointer", true), It = ot("ghost", false);
      ke = ot("ants", true);
      const Kt = te.micropolisengine;
      if (!Kt) return;
      const Jt = await $t(Ie);
      if (!Jt || !i(l)) {
        const gn = be ? `?renderer=${be} was asked for, and this browser can't run it.` : "This browser offers none of WebGPU, WebGL 2 or a 2D canvas.";
        console.error(`TileView.svelte: no map renderer: ${gn}`), C(f, gn, true);
        return;
      }
      if (ut(Jt.renderer, Jt.backend, Jt.webglContext), C(G, Xt && K(Jt.renderer) !== null, true), It) {
        const gn = Math.floor(Kt.WORLD_W / 2), Fn = Math.floor(Kt.WORLD_H / 2);
        Xn = [
          {
            tileX: gn + 3,
            tileY: Fn - 1,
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
      if (L = true, Jt.renderer.panTo(Kt.WORLD_W * 0.5, Kt.WORLD_H * 0.5), Jt.renderer.zoomTo(1), Jt.renderer.tileLayer = 0, te.setTileSet(vv()), le.registerEarthquake((gn) => fn(gn)), le.registerMapCamera({
        get: qe,
        set: et
      }), le.registerMapPan((gn, Fn, ar) => {
        ar ? $n(gn, Fn) : (Rn(), p == null ? void 0 : p.panTo(gn, Fn), it());
      }), A = true, Et(), ze(), typeof document < "u") {
        const gn = () => {
          const Fn = document.hidden;
          te && te.setPaused(Fn), Fn || requestAnimationFrame(() => {
            Et(), it();
          });
        };
        document.addEventListener("visibilitychange", gn);
      }
      const Un = (_a = i(l)) == null ? void 0 : _a.parentElement;
      Un && typeof ResizeObserver < "u" ? (De = new ResizeObserver((gn) => {
        requestAnimationFrame(Et);
      }), De.observe(Un), console.log("TileView.svelte: ResizeObserver attached to parent."), requestAnimationFrame(Et)) : (console.warn("TileView.svelte: ResizeObserver not supported or parentElement not found. Falling back to window resize."), typeof window < "u" && window.addEventListener("resize", Rt), requestAnimationFrame(Et));
    }
    function it() {
      if (!L || !p || !te || !te.syncMapViews()) return;
      p.mapData = te.mapData, p.mopData = te.mopData;
      const F = K(p);
      F && We(F);
      try {
        const J = Cn();
        J && (p.panX += J[0], p.panY += J[1]), p.render(), J && (p.panX -= J[0], p.panY -= J[1]), Ot(), F && F.animating() && !Se && (Se = requestAnimationFrame(() => {
          Se = 0, it();
        }));
      } catch (J) {
        u.report(`render failed: ${J instanceof Error ? J.message : String(J)}`);
      }
    }
    let bt = 0, Tn = 0, kn = 0, Nn = 0;
    function fn(F = 600) {
      if (F <= 0) {
        bt = 0;
        return;
      }
      bt = performance.now(), Tn = Ih(F), kn = Dh(F), Nn || (Nn = requestAnimationFrame(Vn));
    }
    function Vn() {
      Nn = 0, p && Vt.hoverTile !== null && !i(T) && (se = Yt(), Vt.setHoverTile(se), O && Bt(se[0], se[1])), it(), performance.now() - bt < kn * 1e3 && (Nn = requestAnimationFrame(Vn));
    }
    let Ye = 0;
    function Rn() {
      Ye && cancelAnimationFrame(Ye), Ye = 0;
    }
    function $n(F, J) {
      if (!p) return;
      Rn();
      const be = p.panX, Ie = p.panY, ft = As(p) || 1, ot = Math.hypot(F - be, J - Ie) * ft / Math.max(1, Math.min(p.viewport.screenWidth, p.viewport.screenHeight)), Xt = Math.max(350, Math.min(1400, 350 + 450 * Math.sqrt(ot))), It = performance.now(), Kt = () => {
        if (!p) return;
        const Jt = Math.min(1, (performance.now() - It) / Xt), Un = Jt < 0.5 ? 4 * Jt * Jt * Jt : 1 - (-2 * Jt + 2) ** 3 / 2;
        p.panTo(be + (F - be) * Un, Ie + (J - Ie) * Un), it(), Ye = Jt < 1 ? requestAnimationFrame(Kt) : 0;
      };
      Ye = requestAnimationFrame(Kt);
    }
    function Yt() {
      const F = p.viewport.screenToWorldTile(H), J = Cn();
      return J ? [
        F[0] + J[0],
        F[1] + J[1]
      ] : F;
    }
    function Cn() {
      if (!bt || !p) return null;
      const F = (performance.now() - bt) / 1e3;
      if (F >= kn) return bt = 0, null;
      const J = As(p), be = Nh(F, Tn, 0, kn);
      return J <= 0 || !be ? null : [
        be[0] / J,
        be[1] / J
      ];
    }
    let Xn = [], Kn = [];
    function nr(F, J = []) {
      Xn = F, Kn = J, it();
    }
    function I() {
      return i(G);
    }
    let j = false;
    function xe(F) {
      j = F, it();
    }
    function $e() {
      return K(p) !== null;
    }
    function We(F) {
      var _a;
      const J = F.overlays;
      J.sprites = _b(Ei(), {
        worldPixelToDevice: (It, Kt) => F.worldPixelToDevice(It, Kt),
        devicePixelsPerTile: () => F.devicePixelsPerTile(),
        tileWidth: s
      });
      const be = Xn.map((It) => ({
        march: 8,
        ...It
      })), Ie = Vt.hoverTile, ft = Vt.activeToolId;
      if (Ie && !i(T) && !i(ue)) {
        const It = Uo(Ie[0], Ie[1], ft), Jt = (((_a = Oi[ft]) == null ? void 0 : _a.cost) ?? 0) > le.totalFunds ? rv : {};
        J.tileCursors = [
          ...be,
          {
            tileX: It.x,
            tileY: It.y,
            tilesW: It.w,
            tilesH: It.h,
            tool: ft,
            pressed: N,
            ...N ? {
              throb: 1
            } : {},
            ...ke ? {
              march: 8
            } : {},
            ...Jt
          }
        ];
      } else J.tileCursors = be;
      const ot = F.backingStoreScale(), Xt = Kn.map((It) => ({
        ...It,
        x: It.x * ot,
        y: It.y * ot
      }));
      J.pointers = i(G) && Ie && !j ? [
        ...Xt,
        {
          x: H[0] * ot,
          y: H[1] * ot,
          shape: i(T) ? "hand" : i(ue) ? "open-hand" : "arrow"
        }
      ] : Xt;
    }
    kt(() => {
      Ei(), _r(() => {
        K(p) && it();
      });
    });
    function qe() {
      return p ? {
        panX: p.panX,
        panY: p.panY,
        zoom: p.zoom
      } : null;
    }
    function et(F) {
      p && (p.zoomTo(F.zoom), p.panTo(F.panX, F.panY), it());
    }
    function st() {
      return p && jr(p, false), (p == null ? void 0 : p.viewport) ?? null;
    }
    function Et() {
      if (!i(l) || !p) return;
      const F = i(l).getBoundingClientRect(), J = F.width, be = F.height, Ie = window.devicePixelRatio || 1, ft = Math.round(J * Ie), ot = Math.round(be * Ie);
      if (i(l).width !== ft || i(l).height !== ot || ft < 100 || ot < 100) {
        const Xt = Math.max(ft, 100), It = Math.max(ot, 100);
        if (i(l).width = Xt, i(l).height = It, console.log(`TileView.svelte: Resized canvas drawing buffer to ${i(l).width}x${i(l).height}`), _ && _.viewport(0, 0, i(l).width, i(l).height), E === "canvas") {
          const Jt = i(l).getContext("2d");
          Jt && (p.context = Jt);
        }
        const Kt = J > 0 ? i(l).width / J : Ie;
        p.setScreenSize(J, be, Kt, true), it();
      } else {
        const Xt = J > 0 ? i(l).width / J : Ie;
        p.setScreenSize(J, be, Xt, true), it();
      }
    }
    function ht(F) {
      H = lt(F), he = F.ctrlKey, F.shiftKey !== i(ue) && C(ue, F.shiftKey, true), p != null && (jr(p, false), se = Yt(), Vt.setHoverTile(se));
    }
    function Bt(F, J) {
      if (!(te == null ? void 0 : te.micropolis)) return;
      Ee || (_e3 = [
        Math.floor(F),
        Math.floor(J)
      ]);
      const [be, Ie] = D(Math.floor(F), Math.floor(J));
      if ((Ee == null ? void 0 : Ee[0]) === be && Ee[1] === Ie) return;
      const ft = Vt.activeToolId, ot = Ee ? Yg(Ee, [
        be,
        Ie
      ], Pg(ft)) : [
        [
          be,
          Ie
        ]
      ];
      if (Ee = [
        be,
        Ie
      ], !ot.length) return;
      const Xt = te;
      (async () => {
        let It = false, Kt = null;
        for (const [Jt, Un] of ot) {
          const gn = await en.dispatch("tool.apply", {
            source: "pointer",
            simulator: Xt,
            tileRenderer: p,
            args: {
              tool: ft,
              x: Jt,
              y: Un
            }
          });
          gn.message ? Kt = gn.message : gn.handled !== false && (It = true);
        }
        Vt.setLastToolFeedback(It ? null : Kt), It ? Ug(ft) : Kt && Th(), le.poke.bumpMap();
      })();
    }
    function b(F) {
      return F === 1 || F === 2 && !e.onpie;
    }
    function vt(F) {
      return i(ue) || b(F.button) || F.button === 0 && F.shiftKey;
    }
    function Ge(F) {
      if (p) {
        if (Rn(), ht(F), F.button === 2 && e.onpie && !F.shiftKey) {
          F.preventDefault(), e.onpie(F.clientX, F.clientY);
          return;
        }
        if (vt(F)) {
          F.preventDefault(), jr(p, false), C(T, true), C(B, F.button, true), ve = H, p.panX, p.panY, P = p.viewport.screenToWorldTile(H), Gt();
          return;
        }
        F.button === 0 && (Ee = null, O = true, N = true, Bt(se[0], se[1]), it());
      }
    }
    function tt(F) {
      p && (ht(F), !i(T) && (O && F.buttons & 1 && (Bt(se[0], se[1]), Qe()), K(p) && it()));
    }
    function gt(F) {
      i(T) && an(F), F.button === 0 && (O = false, N = false, Ee = null, it());
    }
    function dt(F) {
      if (!te || !te.micropolis || !p || !te) return;
      const J = F.key;
      if (J === "Shift" && (C(ue, true), it()), J === "Control" && (he = true), J.length === 1 && !F.ctrlKey && !F.metaKey && !F.altKey) {
        const be = Tg[J.toLowerCase()];
        if (be) {
          Vt.setActiveTool(be);
          return;
        }
      }
      switch (J) {
        case " ":
          F.preventDefault(), en.dispatchShortcut(Qu(F), Mt(F));
          break;
        case "ArrowLeft":
          ie || (ie = true, Ce("left"));
          break;
        case "ArrowRight":
          we || (we = true, Ce("right"));
          break;
        case "ArrowUp":
          Q || (Q = true, Ce("up"));
          break;
        case "ArrowDown":
          de || (de = true, Ce("down"));
          break;
        case ",":
          ye || (ye = true, en.dispatch("view.zoom-in", me()), Tt(J));
          break;
        case ".":
          U || (U = true, en.dispatch("view.zoom-out", me()), Tt(J));
          break;
        case "+":
          F.preventDefault(), en.dispatch("tile-layer.next", Mt(F));
          break;
        case "_":
          F.preventDefault(), en.dispatch("tile-layer.previous", Mt(F));
          break;
        default:
          en.dispatchShortcut(Qu(F), Mt(F));
          break;
      }
    }
    function Mt(F, J = {}) {
      return {
        source: "keyboard",
        event: F,
        target: F.target,
        simulator: te,
        tileRenderer: p,
        tileLayersLength: r.length,
        args: J
      };
    }
    function vn(F) {
      const J = F.key;
      switch (J === "Shift" && (C(ue, false), it()), J === "Control" && (he = false), J) {
        case "ArrowLeft":
          ie = false, rt("left");
          break;
        case "ArrowRight":
          we = false, rt("right");
          break;
        case "ArrowDown":
          de = false, rt("down");
          break;
        case "ArrowUp":
          Q = false, rt("up");
          break;
        case ",":
          ye = false, hn(J);
          break;
        case ".":
          U = false, hn(J);
          break;
      }
    }
    function pn(F) {
      if (!p || !te) return;
      F.preventDefault(), F.stopPropagation();
      const be = 1 + (F.deltaY > 0 ? -q : q);
      p.zoomBy(be), te.render();
    }
    function Bn(F) {
      te && te.setTileSet(F);
    }
    function pt(F) {
      !p || !te || (p.tileLayer = F, te.render());
    }
    function ze() {
      i(l) && document.activeElement !== i(l) && i(l).focus();
    }
    function Ct(F) {
      if (F.rotationRate) {
        const { alpha: J, beta: be, gamma: Ie } = F.rotationRate;
        console.log(`TileView: handleDeviceMotion: event: ${F} alpha: ${J} beta: ${be} gamma: ${Ie}`);
      }
    }
    Sr(() => {
      if (console.log("TileView.svelte: onMount"), typeof window < "u" && (window.addEventListener("devicemotion", Ct, false), i(l))) {
        const F = i(l);
        F.addEventListener("mouseenter", () => {
          F.focus();
        });
      }
    }), bc(() => {
      if (console.log("TileView.svelte: onDestroy"), hn(null), Re(), typeof window < "u") {
        if (window.removeEventListener("mousemove", Je), window.removeEventListener("mouseup", an), window.removeEventListener("devicemotion", Ct), i(l)) {
          const F = i(l);
          F.removeEventListener("wheel", pn), F.removeEventListener("mouseenter", () => {
            F.focus();
          });
        }
        window.removeEventListener("resize", Rt);
      }
      A = false, L = false, p = null, De && (De.disconnect(), console.log("TileView.svelte: ResizeObserver disconnected."));
    });
    function Rt() {
      requestAnimationFrame(Et);
    }
    var _n2 = {
      initialize: ln,
      render: it,
      shake: fn,
      setRemoteCursors: nr,
      drawsPointer: I,
      liftPointer: xe,
      drawsOverlays: $e,
      getView: qe,
      setView: et,
      getMapViewport: st,
      trackMouse: ht,
      onmousedown: Ge,
      onmousemove: tt,
      onmouseup: gt,
      onkeydown: dt,
      onkeyup: vn,
      onwheel: pn,
      setTileSet: Bn,
      setTileLayer: pt,
      refocusCanvas: ze
    }, jt = Tw(), Ft = wt(jt);
    iv(Ft, () => i(y), (F) => {
      var J = Sw();
      let be;
      sr(J, (Ie) => g == null ? void 0 : g(Ie)), bn(J, (Ie) => C(l, Ie), () => i(l)), ce((Ie) => be = Dt(J, "", be, Ie), [
        () => ({
          cursor: i(G) ? "none" : Cg(Vt.activeToolId, i(T), i(ue))
        })
      ]), re("mousedown", J, Ge), re("mousemove", J, tt), re("mouseup", J, gt), re("keydown", J, dt), re("keyup", J, vn), xn("mouseleave", J, () => {
        i(T) || (O = false, N = false, Ee = null, Vt.setHoverTile(null), it());
      }), re("contextmenu", J, (Ie) => Ie.preventDefault()), z(F, J);
    });
    var rn = x(Ft, 2);
    {
      var rr = (F) => {
        var J = xw(), be = S(J, true);
        w(J), ce(() => ee(be, i(f))), z(F, J);
      };
      Le(rn, (F) => {
        i(f) && F(rr);
      });
    }
    return z(n, jt), St(_n2);
  }
  wn([
    "mousedown",
    "mousemove",
    "mouseup",
    "keydown",
    "keyup",
    "contextmenu"
  ]);
  const Jl = "micropolis-tools-shown", Ql = "micropolis-tools-width", Hr = 110, jh = 360;
  function Aw() {
    var _a;
    try {
      return ((_a = globalThis.localStorage) == null ? void 0 : _a.getItem(Jl)) !== "0";
    } catch {
      return true;
    }
  }
  function Mw() {
    var _a;
    try {
      const n = Number((_a = globalThis.localStorage) == null ? void 0 : _a.getItem(Ql));
      return Number.isFinite(n) && n > 0 ? Math.max(Hr, Math.min(jh, n)) : null;
    } catch {
      return null;
    }
  }
  const Sn = Wt({
    shown: Aw(),
    width: Mw()
  });
  function Ms(n) {
    Sn.width = n === null ? null : Math.round(Math.max(Hr, Math.min(jh, n)));
    try {
      Sn.width === null ? localStorage.removeItem(Ql) : localStorage.setItem(Ql, String(Sn.width));
    } catch {
    }
  }
  function So() {
    Sn.shown = !Sn.shown;
    try {
      Sn.shown ? localStorage.removeItem(Jl) : localStorage.setItem(Jl, "0");
    } catch {
    }
  }
  let Hh = null;
  function ud(n) {
    Hh = n;
  }
  function dd(n, e) {
    Hh == null ? void 0 : Hh(n, e);
  }
  var Pw = Z('<span class="ghost svelte-1r4g0cb" aria-hidden="true"> </span>'), Cw = Z('<span class="afterimage svelte-1r4g0cb" data-part="afterimage"><!> <span class="now svelte-1r4g0cb"> </span></span>');
  function Zl(n, e) {
    _t(e, true);
    let t = Lt(e, "ghosts", 19, () => []), r = Lt(e, "linger", 3, 240), s = ne(Wt([])), o = ne(0), l = null, u = 0;
    kt(() => {
      const _ = e.value, E = t();
      if (l !== null && l !== _) {
        const p = performance.now(), A = [
          l,
          ...E
        ].filter((T) => T !== _), L = _r(() => i(s).filter((T) => p - T.at < r()));
        C(s, [
          ...L,
          ...A.map((T) => ({
            text: T,
            at: p,
            id: u++
          }))
        ], true);
      }
      l = _;
    }), kt(() => {
      if (!i(s).length) return;
      let _ = requestAnimationFrame(function E(p) {
        C(o, p, true), i(s).some((A) => p - A.at < r()) ? _ = requestAnimationFrame(E) : C(s, [], true);
      });
      return () => cancelAnimationFrame(_);
    });
    const d = (_) => Math.max(0, 1 - (i(o) - _.at) / r());
    var f = Cw(), v = S(f);
    Ze(v, 17, () => i(s), (_) => _.id, (_, E) => {
      var p = Pw();
      let A;
      var L = S(p, true);
      w(p), ce((T) => {
        A = Dt(p, "", A, T), ee(L, i(E).text);
      }, [
        () => ({
          "--fade": d(i(E))
        })
      ]), z(_, p);
    });
    var g = x(v, 2), y = S(g, true);
    w(g), w(f), ce(() => ee(y, e.value)), z(n, f), St();
  }
  var Lw = Z('<span class="date svelte-12d2vi7" data-part="date"><!> <!></span>');
  function Rw(n, e) {
    _t(e, true);
    let t = Lt(e, "monthNames", 3, ig), r = Lt(e, "linger", 3, 240), s = null;
    const o = pe(() => {
      const v = {
        month: e.month,
        year: e.year
      }, g = s ? og(s, v) : {
        months: [],
        years: []
      };
      return s = v, g;
    }), l = (v) => t()[(v % 12 + 12) % 12] ?? "";
    var u = Lw(), d = S(u);
    {
      let v = pe(() => l(e.month)), g = pe(() => i(o).months.map(l));
      Zl(d, {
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
      let v = pe(() => String(e.year)), g = pe(() => i(o).years.map(String));
      Zl(f, {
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
    w(u), z(n, u), St();
  }
  var Iw = Z('<div class="gauge svelte-14mg002" role="meter"><div class="track svelte-14mg002"><div class="bar svelte-14mg002"></div> <div class="zero svelte-14mg002"></div></div> <span class="key svelte-14mg002"> </span></div>'), Ow = Z('<div data-panel-body="demand"></div>');
  function Vh(n, e) {
    _t(e, true);
    let t = Lt(e, "compact", 3, false);
    const r = pe(() => {
      var _a, _b2;
      le.demandR, le.demandC, le.demandI, le.cityTime;
      const u = ((_b2 = (_a = le.attachedSimulator) == null ? void 0 : _a.micropolis) == null ? void 0 : _b2.getDemands()) ?? {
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
    var s = Ow();
    let o;
    Ze(s, 21, () => i(r), (l) => l.key, (l, u) => {
      var d = Iw();
      ae(d, "aria-valuemin", -100), ae(d, "aria-valuemax", 100);
      var f = S(d), v = S(f);
      let g;
      un(2), w(f);
      var y = x(f, 2), _ = S(y, true);
      w(y), w(d), ce((E, p) => {
        ae(d, "aria-label", `${i(u).name ?? ""} demand`), ae(d, "aria-valuenow", E), g = Dt(v, "", g, p), ee(_, i(u).key);
      }, [
        () => Math.round(i(u).value * 100),
        () => ({
          background: i(u).colour,
          height: `${Math.abs(i(u).value) * 50}%`,
          bottom: i(u).value >= 0 ? "50%" : `${50 - Math.abs(i(u).value) * 50}%`
        })
      ]), z(l, d);
    }), w(s), ce(() => o = nt(s, 1, "demand svelte-14mg002", null, o, {
      compact: t()
    })), z(n, s), St();
  }
  const qo = Wt({
    open: false
  });
  function qh() {
    qo.open = !qo.open;
  }
  const zn = Wt({
    text: "",
    x: 0,
    y: 0,
    below: 0
  });
  function ni() {
    zn.text = "";
  }
  function ur(n, e) {
    let t = e;
    const r = () => {
      const s = n.getBoundingClientRect();
      zn.text = t, zn.x = s.left + s.width / 2, zn.y = s.bottom + 6, zn.below = s.top;
    };
    return n.addEventListener("pointerenter", r), n.addEventListener("pointerleave", ni), n.addEventListener("pointerdown", ni), {
      update(s) {
        t = s, zn.text && r();
      },
      destroy() {
        n.removeEventListener("pointerenter", r), n.removeEventListener("pointerleave", ni), n.removeEventListener("pointerdown", ni), ni();
      }
    };
  }
  const ec = [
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
  ], Fw = (n) => typeof n == "string" && ec.includes(n), Yh = "micropolis-stack", Ps = 220, Dw = 640;
  function tc() {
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
  function Gh(n) {
    const e = tc();
    if (!n || typeof n != "object") return e;
    const t = n;
    if (t.format !== "micropolis-stack") return e;
    const r = /* @__PURE__ */ new Set(), s = [];
    for (const o of Array.isArray(t.entries) ? t.entries : []) {
      if (!o || !Fw(o.panel) || r.has(o.panel)) continue;
      r.add(o.panel);
      const l = typeof o.height == "number" ? Qh(o.height) : void 0, u = {
        panel: o.panel,
        open: !!o.open
      };
      l !== void 0 && (u.height = l), o.folded === true && (u.folded = true), s.push(u);
    }
    return ec.forEach((o, l) => {
      if (r.has(o)) return;
      const u = ec.slice(0, l).reverse().find((f) => r.has(f)), d = u ? s.findIndex((f) => f.panel === u) + 1 : s.length;
      s.splice(d, 0, {
        panel: o,
        open: false
      }), r.add(o);
    }), {
      ...e,
      name: typeof t.name == "string" ? t.name : e.name,
      shown: typeof t.shown == "boolean" ? t.shown : e.shown,
      width: typeof t.width == "number" ? Xh(t.width) : e.width,
      entries: s
    };
  }
  const Xh = (n) => Math.round(Math.max(Ps, Math.min(Dw, n))), Kh = 40, Jh = 2e3, Qh = (n) => Math.round(Math.max(Kh, Math.min(Jh, n)));
  function Nw() {
    var _a;
    try {
      const n = (_a = globalThis.localStorage) == null ? void 0 : _a.getItem(Yh);
      return n ? Gh(JSON.parse(n)) : tc();
    } catch {
      return tc();
    }
  }
  const yt = Wt(Nw()), Yo = Wt({
    panel: null,
    at: 0
  });
  function es() {
    var _a;
    try {
      (_a = globalThis.localStorage) == null ? void 0 : _a.setItem(Yh, JSON.stringify(yt));
    } catch {
    }
  }
  function oa(n) {
    return yt.entries.find((e) => e.panel === n);
  }
  function Ci(n, e) {
    const t = oa(n);
    t && (t.open = e, es());
  }
  function hd(n, e) {
    const t = oa(n);
    t && (e ? t.folded = true : delete t.folded, es());
  }
  function Za(n) {
    const e = oa(n);
    e && Ci(n, !e.open);
  }
  function nc(n, e) {
    const t = yt.entries.findIndex((r) => r.panel === n);
    if (t < 0) return -1;
    for (let r = t + e; r >= 0 && r < yt.entries.length; r += e) if (yt.entries[r].open) return r;
    return -1;
  }
  function fd(n, e) {
    const t = yt.entries.findIndex((o) => o.panel === n), r = nc(n, e);
    if (t < 0 || r < 0) return;
    const [s] = yt.entries.splice(t, 1);
    yt.entries.splice(r, 0, s), es();
  }
  function ls(n, e) {
    const t = oa(n);
    t && (e === null ? delete t.height : t.height = Qh(e), es());
  }
  function pd(n, e) {
    const t = yt.entries.findIndex((s) => s.panel === n);
    if (t < 0) return;
    const [r] = yt.entries.splice(t, 1);
    e === "top" ? yt.entries.unshift(r) : yt.entries.push(r), es();
  }
  function xo(n) {
    yt.shown = n, es();
  }
  function io(n) {
    yt.width = Xh(n), es();
  }
  function Ws(n) {
    yt.shown = true, Ci(n, true), Yo.panel = n, Yo.at = Date.now();
  }
  let rc = null;
  function md(n) {
    rc = n;
  }
  let os = null;
  const vd = () => JSON.stringify({
    shown: yt.shown,
    entries: yt.entries
  });
  function $w(n, e) {
    if (os && os.key === n && os.after === vd()) {
      const o = os;
      if (os = null, !o.shown) xo(false);
      else if (o.opened.length) for (const l of o.opened) Ci(l, false);
      else rc == null ? void 0 : rc.set(o.scroll);
      return;
    }
    const t = yt.shown, r = (rc == null ? void 0 : rc.get()) ?? 0, s = e.filter((o) => {
      var _a;
      return !((_a = yt.entries.find((l) => l.panel === o)) == null ? void 0 : _a.open);
    });
    for (const o of e) Ws(o);
    os = {
      key: n,
      shown: t,
      opened: s,
      scroll: r,
      after: vd()
    };
  }
  function Bw() {
    os = null;
  }
  const Uw = () => JSON.stringify(yt, null, 2);
  function Ww(n) {
    const e = Gh(JSON.parse(n));
    Object.assign(yt, e), es();
  }
  const Zh = [
    "road",
    "police",
    "fire"
  ], zw = {
    road: 0,
    police: 1,
    fire: 2
  }, jw = {
    road: "Transportation",
    police: "Police",
    fire: "Fire"
  };
  let vs = null, $r = ne(false), Di = ne(0);
  function Ni() {
    var _a;
    return ((_a = le.attachedSimulator) == null ? void 0 : _a.micropolis) ?? null;
  }
  function ef() {
    le.budgetRevision, le.totalFunds, le.cityTax;
    const n = Ni(), e = (d) => {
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
      previous: l - (i($r) ? u : 0),
      current: l,
      auto: (n == null ? void 0 : n.autoBudget) ?? true,
      waiting: i($r)
    };
  }
  function Wc(n) {
    Ni() && (le.poke.setCityTax(Math.max(0, Math.min(20, Math.round(n)))), Zt(Di));
  }
  function tf(n, e) {
    const t = Ni();
    t && (t.setFundingPercent(zw[n], Math.max(0, Math.min(1, e))), Zt(Di));
  }
  function Hw(n) {
    Ni() && (le.poke.setAutoBudget(n), Zt(Di));
  }
  function Vw() {
    const n = le.attachedSimulator;
    n && vs && !vs.wasPaused && n.setPaused(false), le.syncFromEngine();
  }
  function zc() {
    i($r) && (C($r, false), le.clearBudgetModalRequest(), Vw(), vs = null, Zt(Di));
  }
  function qw() {
    if (!(!i($r) || !vs)) {
      Wc(vs.tax);
      for (const n of Zh) tf(n, vs.percents[n]);
      zc();
    }
  }
  function Yw() {
    const n = Ni(), e = le.attachedSimulator;
    !n || !e || (i($r) || (vs = {
      tax: n.cityTax,
      percents: {
        road: n.roadPercent,
        police: n.policePercent,
        fire: n.firePercent
      },
      wasPaused: e.paused
    }), C($r, true), queueMicrotask(() => {
      i($r) && (e.setPaused(true), le.syncFromEngine());
    }), Zt(Di));
  }
  function Gw() {
    return le.registerBudgetWait(Yw), Gr.waiting = jc, Gr.accept = zc, () => {
      le.registerBudgetWait(null), Gr.waiting = () => false, Gr.accept = () => {
      };
    };
  }
  function jc() {
    return i($r);
  }
  var Xw = Z('<div class="scrub svelte-15fxgtu" role="group"><div class="scrub-head svelte-15fxgtu"><span> </span><span class="scrub-value svelte-15fxgtu"> </span></div> <input type="range" step="1" class="svelte-15fxgtu"/> <div class="scrub-ends svelte-15fxgtu"><span> </span><span> </span></div></div>'), Kw = Z('<div class="hud-feedback svelte-15fxgtu"> </div>'), Jw = Z('<div data-shake="" aria-live="polite"><div class="hud-row hud-row-primary svelte-15fxgtu"><button type="button" class="hot hud-funds svelte-15fxgtu"><!></button> <span class="hud-date svelte-15fxgtu"><button type="button" class="hot svelte-15fxgtu"><!></button> \xB7 <button type="button" class="hot svelte-15fxgtu"> </button></span></div> <div class="hud-row hud-meta svelte-15fxgtu"><button type="button" class="hot hud-rci svelte-15fxgtu"><!></button> <button type="button" class="hot hud-tax svelte-15fxgtu"> </button> <button type="button"> </button> <button type="button" class="hot hud-help svelte-15fxgtu" aria-label="Keys and help">?</button></div> <!> <!></div>');
  function Qw(n, e) {
    _t(e, true);
    const t = pe(() => le.totalFunds), r = pe(() => `${le.cityMonth}/${le.cityYear} \xB7 ${le.cityName || "Micropolis"}`), s = pe(() => le.simPaused ? "Paused" : Vs(le.speedId).label), o = pe(() => `Tax: ${le.cityTax}%`);
    let l = ne(null), u = ne(null), d = ne(false);
    const f = (oe, W) => {
      const fe = W == null ? void 0 : W.getBoundingClientRect();
      return !!fe && oe.clientX >= fe.left && oe.clientX <= fe.right && oe.clientY >= fe.top && oe.clientY <= fe.bottom;
    };
    kt(() => {
      const oe = (W) => {
        C(d, f(W, i(l)) || i(y) !== null, true);
      };
      return addEventListener("pointermove", oe, {
        passive: true
      }), () => removeEventListener("pointermove", oe);
    });
    const v = (...oe) => $w(`hud-${oe.join("+")}`, oe), g = 240;
    let y = ne(null);
    const _ = (oe) => oe === "tax" ? {
      min: 0,
      max: 20
    } : {
      min: 0,
      max: kr.length - 1
    }, E = (oe) => oe === "tax" ? le.cityTax : Math.max(0, kr.findIndex((W) => W.id === le.speedId));
    function p(oe, W) {
      if (oe === "tax") W !== le.cityTax && Wc(W);
      else {
        const fe = kr[W];
        fe && fe.id !== le.speedId && en.dispatch(`sim.speed.${fe.id}`, {
          source: "panel"
        });
      }
    }
    const A = pe(() => i(y) ? E(i(y).kind) : 0), L = pe(() => {
      var _a;
      return i(y) ? i(y).kind === "tax" ? `${i(A)}%` : ((_a = kr[i(A)]) == null ? void 0 : _a.label) ?? "" : "";
    });
    function T(oe, W) {
      if (oe.button !== 0) return;
      oe.preventDefault();
      const fe = oe.currentTarget;
      fe.setPointerCapture(oe.pointerId);
      const { min: te, max: De } = _(W), Oe = E(W), lt = fe.getBoundingClientRect(), Je = Math.max(4, Math.min(innerWidth - g - 4, oe.clientX - (Oe - te) / (De - te) * g));
      C(y, {
        kind: W,
        left: Je,
        top: lt.bottom + 6,
        startX: oe.clientX,
        start: Oe,
        dragging: true,
        moved: false
      }, true);
    }
    function B(oe) {
      var _a;
      if (!((_a = i(y)) == null ? void 0 : _a.dragging)) return;
      const { min: W, max: fe } = _(i(y).kind);
      Math.abs(oe.clientX - i(y).startX) > 3 && (i(y).moved = true);
      const te = Math.max(W, Math.min(fe, Math.round(i(y).start + (oe.clientX - i(y).startX) / g * (fe - W))));
      p(i(y).kind, te);
    }
    function P() {
      if (!i(y)) return;
      const { kind: oe, moved: W } = i(y);
      C(y, null), !W && oe === "speed" && le.simPaused && jc() ? en.dispatch("sim.toggle-pause", {
        source: "hud"
      }) : W || v(oe === "tax" ? "budget" : "speed");
    }
    function O(oe) {
      var _a;
      !i(y) || i(y).dragging || ((_a = oe.target) == null ? void 0 : _a.closest(".scrub, .hud-tax, .hud-speed")) || C(y, null);
    }
    function N(oe) {
      if (!i(y)) return;
      if (oe.key === "Escape") {
        C(y, null);
        return;
      }
      const W = oe.key === "ArrowRight" || oe.key === "ArrowUp" ? 1 : oe.key === "ArrowLeft" || oe.key === "ArrowDown" ? -1 : 0;
      if (!W) return;
      oe.preventDefault(), oe.stopPropagation();
      const { min: fe, max: te } = _(i(y).kind);
      p(i(y).kind, Math.max(fe, Math.min(te, E(i(y).kind) + W)));
    }
    var G = Jw();
    xn("pointerdown", Qr, O), xn("keydown", Qr, N, true);
    let K;
    var ke = S(G), Se = S(ke), Ee = S(Se);
    {
      let oe = pe(() => `$${i(t).toLocaleString()}`);
      Zl(Ee, {
        get value() {
          return i(oe);
        }
      });
    }
    w(Se), sr(Se, (oe, W) => ur == null ? void 0 : ur(oe, W), () => "Money: click to see the Budget; click again to put it away");
    var he = x(Se, 2), _e3 = S(he), D = S(_e3);
    Rw(D, {
      get month() {
        return le.cityMonth;
      },
      get year() {
        return le.cityYear;
      }
    }), w(_e3), sr(_e3, (oe, W) => ur == null ? void 0 : ur(oe, W), () => "The date: click to see the Graphs; click again to put them away");
    var V = x(_e3, 2), ue = S(V, true);
    w(V), sr(V, (oe, W) => ur == null ? void 0 : ur(oe, W), () => "The city: click to see how it is doing, its Evaluation; click again to put it away"), w(he), w(ke);
    var H = x(ke, 2), se = S(H), ve = S(se);
    Vh(ve, {
      compact: true
    }), w(se), sr(se, (oe, W) => ur == null ? void 0 : ur(oe, W), () => "Demand for residential, commercial and industrial zones: click to see the Demand panel");
    var ie = x(se, 2), we = S(ie, true);
    w(ie), sr(ie, (oe, W) => ur == null ? void 0 : ur(oe, W), () => "Tax: press and drag right for higher, left for lower. Click to see the Budget; click again to put it away");
    var Q = x(ie, 2);
    let de;
    var ye = S(Q, true);
    w(Q), sr(Q, (oe, W) => ur == null ? void 0 : ur(oe, W), () => "Speed: press and drag right for faster, left for slower. Click to see the Speed panel; click again to put it away. Paused for the year's budget, click to go on with the budget as it is");
    var U = x(Q, 2);
    bn(U, (oe) => C(u, oe), () => i(u)), sr(U, (oe, W) => ur == null ? void 0 : ur(oe, W), () => "Keys and help (or press ?)"), w(H);
    var q = x(H, 2);
    {
      var Pe = (oe) => {
        const W = pe(() => _(i(y).kind));
        var fe = Xw();
        let te;
        var De = S(fe), Oe = S(De), lt = S(Oe, true);
        w(Oe);
        var Je = x(Oe), Xe = S(Je, true);
        w(Je), w(De);
        var Me = x(De, 2);
        Nt(Me);
        var xt = x(Me, 2), Qe = S(xt), ct = S(Qe, true);
        w(Qe);
        var an = x(Qe), Gt = S(an, true);
        w(an), w(xt), w(fe), ce(() => {
          ae(fe, "aria-label", i(y).kind === "tax" ? "Tax rate" : "Speed"), te = Dt(fe, "", te, {
            left: `${i(y).left ?? ""}px`,
            top: `${i(y).top ?? ""}px`,
            width: "240px"
          }), ee(lt, i(y).kind === "tax" ? "Tax" : "Speed"), ee(Xe, i(L)), ae(Me, "min", i(W).min), ae(Me, "max", i(W).max), jn(Me, i(A)), ae(Me, "aria-label", i(y).kind === "tax" ? "Tax rate" : "Speed"), ee(ct, i(y).kind === "tax" ? "lower" : "slower"), ee(Gt, i(y).kind === "tax" ? "higher" : "faster");
        }), re("input", Me, (me) => i(y) && p(i(y).kind, Number(me.currentTarget.value))), z(oe, fe);
      };
      Le(q, (oe) => {
        i(y) && oe(Pe);
      });
    }
    var Be = x(q, 2);
    {
      var He = (oe) => {
        var W = Kw(), fe = S(W, true);
        w(W), ce(() => ee(fe, Vt.lastToolFeedback)), z(oe, W);
      };
      Le(Be, (oe) => {
        Vt.lastToolFeedback && oe(He);
      });
    }
    w(G), bn(G, (oe) => C(l, oe), () => i(l)), ce(() => {
      K = nt(G, 1, "game-hud svelte-15fxgtu", null, K, {
        "beside-toggle": !Sn.shown,
        "see-through": i(d)
      }), ae(he, "title", i(r)), ee(ue, le.cityName || "Micropolis"), ee(we, i(o)), de = nt(Q, 1, "hot hud-speed svelte-15fxgtu", null, de, {
        paused: le.simPaused
      }), ee(ye, i(s));
    }), re("click", Se, () => v("budget")), re("click", _e3, () => v("graph")), re("click", V, () => v("evaluation")), re("click", se, () => v("demand")), re("pointerdown", ie, (oe) => T(oe, "tax")), re("pointermove", ie, B), re("pointerup", ie, P), xn("pointercancel", ie, P), re("pointerdown", Q, (oe) => T(oe, "speed")), re("pointermove", Q, B), re("pointerup", Q, P), xn("pointercancel", Q, P), re("click", U, function(...oe) {
      qh == null ? void 0 : qh.apply(this, oe);
    }), z(n, G), St();
  }
  wn([
    "click",
    "pointerdown",
    "pointermove",
    "pointerup",
    "input"
  ]);
  const Zw = [
    {
      title: "Tools",
      rows: Oc.flatMap((n) => n.tools.filter((e) => e.shortcut).map((e) => ({
        keys: e.shortcut,
        action: wh(e)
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
  var e0 = Z('<div class="help-row svelte-11f9ikf"><dt class="svelte-11f9ikf"><kbd class="svelte-11f9ikf"> </kbd></dt> <dd class="svelte-11f9ikf"> </dd></div>'), t0 = Z('<section class="help-section svelte-11f9ikf"><h3 class="svelte-11f9ikf"> </h3> <dl class="help-list svelte-11f9ikf"></dl></section>'), n0 = Z('<div class="help-backdrop svelte-11f9ikf" role="presentation"></div> <div class="help-modal svelte-11f9ikf" role="dialog" aria-labelledby="help-title" aria-modal="true"><header class="help-header svelte-11f9ikf"><h2 id="help-title" class="svelte-11f9ikf">Keyboard shortcuts</h2> <button type="button" class="help-close svelte-11f9ikf" aria-label="Close help">\xD7</button></header> <div class="help-body svelte-11f9ikf"></div> <section class="help-section help-more svelte-11f9ikf"><h3 class="svelte-11f9ikf">Read more</h3> <ul class="svelte-11f9ikf"><li><a target="_blank" rel="noopener" class="svelte-11f9ikf">Playing Micropolis</a>: this screen, its panels and keys</li> <li><a target="_blank" rel="noopener" class="svelte-11f9ikf">Tutorial</a>: build a city step by step</li> <li><a target="_blank" rel="noopener" class="svelte-11f9ikf">Reference</a>: every tool, window and menu</li> <li><a target="_blank" rel="noopener" class="svelte-11f9ikf">Inside the simulator</a>: how the city works</li> <li><a target="_blank" rel="noopener" class="svelte-11f9ikf">The whole manual</a></li> <li><a target="_blank" rel="noopener" class="svelte-11f9ikf">About Micropolis</a></li></ul></section> <p class="help-footer svelte-11f9ikf">Micropolis in WebAssembly \u2014 classic SimCity lineage, ported by Don Hopkins. <a href="https://github.com/SimHacker/MicropolisCore" target="_blank" rel="noopener noreferrer" class="svelte-11f9ikf">GitHub</a></p></div>', 1);
  function r0(n, e) {
    _t(e, true);
    const t = pe(() => qo.open);
    function r() {
      qo.open = false;
    }
    const s = qh;
    function o(f) {
      return f.key === "?" || f.key === "/" && f.shiftKey;
    }
    Sr(() => {
      const f = (v) => {
        if (!(!i(t) && !kl())) {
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
    var l = tr(), u = wt(l);
    {
      var d = (f) => {
        var v = n0(), g = wt(v), y = x(g, 2), _ = S(y), E = x(S(_), 2);
        w(_);
        var p = x(_, 2);
        Ze(p, 21, () => Zw, (D) => D.title, (D, V) => {
          var ue = t0(), H = S(ue), se = S(H, true);
          w(H);
          var ve = x(H, 2);
          Ze(ve, 21, () => i(V).rows, (ie) => ie.keys + ie.action, (ie, we) => {
            var Q = e0(), de = S(Q), ye = S(de), U = S(ye, true);
            w(ye), w(de);
            var q = x(de, 2), Pe = S(q, true);
            w(q), w(Q), ce(() => {
              ee(U, i(we).keys), ee(Pe, i(we).action);
            }), z(ie, Q);
          }), w(ve), w(ue), ce(() => ee(se, i(V).title)), z(D, ue);
        }), w(p);
        var A = x(p, 2), L = x(S(A), 2), T = S(L), B = S(T);
        un(), w(T);
        var P = x(T, 2), O = S(P);
        un(), w(P);
        var N = x(P, 2), G = S(N);
        un(), w(N);
        var K = x(N, 2), ke = S(K);
        un(), w(K);
        var Se = x(K, 2), Ee = S(Se);
        w(Se);
        var he = x(Se, 2), _e3 = S(he);
        w(he), w(L), w(A), un(2), w(y), ce((D, V, ue, H, se, ve) => {
          ae(B, "href", D), ae(O, "href", V), ae(G, "href", ue), ae(ke, "href", H), ae(Ee, "href", se), ae(_e3, "href", ve);
        }, [
          () => ir("/guide.html"),
          () => ir("/manual/tutorial.html"),
          () => ir("/manual/reference.html"),
          () => ir("/manual/inside.html"),
          () => ir("/manual/index.html"),
          () => ir("/about.html")
        ]), re("click", g, r), re("click", E, r), z(f, v);
      };
      Le(u, (f) => {
        i(t) && f(d);
      });
    }
    z(n, l), St();
  }
  wn([
    "click"
  ]);
  const On = "center", er = (n) => (n % 360 + 360) % 360, Hc = (n, e) => er(Math.atan2(n, -e) * 180 / Math.PI), Vc = (n) => {
    const e = n * Math.PI / 180;
    return {
      x: Math.sin(e),
      y: -Math.cos(e)
    };
  }, ds = (n, e) => {
    const t = Math.abs(er(n) - er(e));
    return t > 180 ? 360 - t : t;
  }, sc = 1e-9, nf = (n, e) => n.subtend >= 360 || ds(e, n.direction) <= n.subtend / 2 + sc, rf = (n, e) => e.inner ?? n.center.radius, s0 = (n, e, t) => t >= rf(n, e) && (e.outer == null || t < e.outer);
  function i0(n, e, t) {
    const r = Math.hypot(e, t);
    if (r < n.center.radius) return n.center.target ? On : null;
    const s = Hc(e, t);
    let o = null;
    for (const l of n.slices) l.enabled === false || !s0(n, l, r) || !nf(l, s) || (!o || ds(s, l.direction) < ds(s, o.direction) - sc || Math.abs(ds(s, l.direction) - ds(s, o.direction)) <= sc && (l.ring ?? 0) < (o.ring ?? 0)) && (o = l);
    return (o == null ? void 0 : o.id) ?? null;
  }
  function gd(n, e, t) {
    for (let r = n.length - 1; r >= 0; r--) {
      const s = n[r];
      if (e >= s.x && e < s.x + s.w && t >= s.y && t < s.y + s.h) return s.id;
    }
    return null;
  }
  function ic(n, e, t) {
    const r = n.slices.filter((l) => l.enabled !== false);
    if (!r.length) return null;
    const s = Math.min(...r.map((l) => l.ring ?? 0));
    let o = null;
    for (const l of r) (l.ring ?? 0) !== s || !nf(l, e) || (!o || ds(e, l.direction) < ds(e, o.direction)) && (o = l);
    return (o == null ? void 0 : o.id) ?? null;
  }
  function yd(n, e, t) {
    const r = rf(n, e), s = e.outer ?? t, o = (g) => +g.toFixed(3);
    if (e.subtend >= 360) {
      const g = (y) => `M ${o(y)} 0 A ${o(y)} ${o(y)} 0 1 1 ${o(-y)} 0 A ${o(y)} ${o(y)} 0 1 1 ${o(y)} 0 Z`;
      return r > 0 ? `${g(s)} ${g(r)}` : g(s);
    }
    const l = e.direction - e.subtend / 2, u = e.direction + e.subtend / 2, d = (g, y) => {
      const _ = Vc(g);
      return `${o(_.x * y)} ${o(_.y * y)}`;
    }, f = e.subtend > 180 ? 1 : 0, v = r > 0 ? `L ${d(u, r)} A ${o(r)} ${o(r)} 0 ${f} 0 ${d(l, r)}` : "L 0 0";
    return `M ${d(l, s)} A ${o(s)} ${o(s)} 0 ${f} 1 ${d(u, s)} ${v} Z`;
  }
  function sf(n) {
    const { count: e, first: t = 0, clockwise: r = true, gap: s = 0, inner: o, outer: l, ring: u } = n;
    if (!(e >= 1)) return [];
    const d = 360 / e, f = n.prefix ?? (u ? `r${u}s` : "s");
    return Array.from({
      length: e
    }, (v, g) => {
      var _a;
      const y = {
        id: ((_a = n.ids) == null ? void 0 : _a[g]) ?? `${f}${g}`,
        direction: er(t + (r ? 1 : -1) * g * d),
        subtend: Math.max(0, d - s)
      };
      return o !== void 0 && (y.inner = o), l !== void 0 && (y.outer = l), u !== void 0 && (y.ring = u), y;
    });
  }
  function o0(n, e = {}) {
    const t = [
      ...n
    ].map((o) => ({
      ...o,
      direction: er(o.direction)
    })).sort((o, l) => o.direction - l.direction), r = t.length, s = e.gap ?? 0;
    return t.map((o, l) => {
      const u = t[(l + r - 1) % r].direction, d = t[(l + 1) % r].direction, f = r === 1 ? 180 : er(o.direction - u) / 2, v = r === 1 ? 180 : er(d - o.direction) / 2, g = {
        id: o.id,
        direction: er(o.direction + (v - f) / 2),
        subtend: Math.max(0, f + v - s)
      };
      return e.inner !== void 0 && (g.inner = e.inner), e.outer !== void 0 && (g.outer = e.outer), e.ring !== void 0 && (g.ring = e.ring), g;
    });
  }
  const el = 10;
  function a0(n, e, t = false, r = {}) {
    const s = er(n), o = Vc(s), l = s <= el || s >= 360 - el, u = Math.abs(s - 180) <= el;
    if (t) {
      const E = s < 180;
      return {
        x: o.x * e,
        y: o.y * e,
        anchor: E ? "start" : "end",
        baseline: "middle",
        rotate: E ? s - 90 : s + 90,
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
    const f = s < 180, v = Math.abs(s - 90) <= 22.5 || Math.abs(s - 270) <= 22.5, g = s < 90 || s > 270, y = r.justify === "away" ? v ? "middle" : g ? "bottom" : "top" : "first", _ = r.flow === "away" ? f ? "right" : "left" : y === "bottom" ? "up" : "down";
    return {
      ...d,
      anchor: f ? "start" : "end",
      baseline: "middle",
      justify: y,
      flow: _
    };
  }
  function l0(n, e, t = {}) {
    if (!n.length) return sf({
      ...t,
      count: e.length,
      ids: e
    });
    const r = [
      ...n
    ].map((E) => ({
      ...E,
      direction: er(E.direction)
    })).sort((E, p) => E.direction - p.direction), s = r.map((E, p) => {
      const A = r[(p + 1) % r.length], L = r.length === 1 ? 360 : er(A.direction - E.direction) || 360;
      return {
        from: E.direction,
        size: L,
        count: 0,
        share: 0
      };
    }), o = s.reduce((E, p) => E + p.size, 0);
    for (const E of s) E.share = e.length * E.size / o, E.count = Math.floor(E.share);
    let l = e.length - s.reduce((E, p) => E + p.count, 0);
    for (const E of [
      ...s
    ].sort((p, A) => A.share - A.count - (p.share - p.count))) {
      if (l-- <= 0) break;
      E.count++;
    }
    const u = r.map((E) => ({
      ...E,
      pinned: true
    }));
    let d = 0;
    for (const E of s) for (let p = 1; p <= E.count; p++) u.push({
      id: e[d++],
      direction: er(E.from + E.size * p / (E.count + 1)),
      pinned: false
    });
    u.sort((E, p) => E.direction - p.direction);
    const f = u.length;
    if (f === 1) return o0(u, t);
    const v = (E) => er(u[(E + 1) % f].direction - u[E].direction) || 360, g = u.map((E, p) => v(p) / 2), y = u.map((E, p) => v((p + f - 1) % f) / 2);
    u.forEach((E, p) => {
      if (!E.pinned) return;
      const A = Math.min(y[p], g[p]);
      y[p] = g[p] = A, g[(p + f - 1) % f] = v((p + f - 1) % f) - A, y[(p + 1) % f] = v(p) - A;
    });
    const _ = t.gap ?? 0;
    return u.map((E, p) => {
      const A = E.direction - y[p], L = E.direction + g[p], T = {
        id: E.id,
        direction: er((A + L) / 2),
        subtend: Math.max(0, L - A - _)
      };
      return t.inner !== void 0 && (T.inner = t.inner), t.outer !== void 0 && (T.outer = t.outer), t.ring !== void 0 && (T.ring = t.ring), T;
    });
  }
  function c0(n, e, t, r = {}) {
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
        const y = f[v], _ = f[g];
        if (y.left < _.right + s && _.left < y.right + s && y.top < _.bottom + s && _.top < y.bottom + s) return true;
      }
      return false;
    };
    for (let d = t; d < l; d += o) if (!u(d)) return d;
    return l;
  }
  const u0 = 12;
  function gs(n, e = []) {
    const t = n.count ?? e.length, r = n.evenify === false ? 0 : n.evenify === "always" ? 1 / 0 : n.evenify === true || n.evenify === void 0 ? u0 : n.evenify, s = t % 2 === 1 && t + 1 <= r ? t + 1 : t, o = sf({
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
  const bd = (n) => !!n && n.kind !== "linear";
  function Wn(n, e) {
    var _a;
    const t = e.lastIndexOf(".");
    if (t < 0 || n.items[e]) return n.items[e];
    const r = n.items[e.slice(0, t)], s = Number(e.slice(t + 1));
    return Number.isInteger(s) ? (_a = r == null ? void 0 : r.list) == null ? void 0 : _a[s] : void 0;
  }
  Object.fromEntries(Array.from({
    length: 12
  }, (n, e) => [
    String(e === 0 ? 12 : e),
    e * 30
  ]));
  const bi = "back";
  function d0(n, e, t = "Back") {
    if (n.keepShape) return n;
    const r = n.shape.slices.map((u) => n.items[u.id]).filter((u) => !!u), s = r.map((u, d) => `i${d}`), o = l0([
      {
        id: bi,
        direction: e + 180
      }
    ], s), l = {
      [bi]: {
        label: t,
        action: bi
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
  const wd = /* @__PURE__ */ new Set();
  function tl(n) {
    if (!(n == null ? void 0 : n.disabled)) return "";
    const e = typeof n.whyDisabled == "function" ? n.whyDisabled(n) : n.whyDisabled;
    if (e) return e;
    const t = n.label ?? "(no label)";
    return wd.has(t) || (wd.add(t), console.warn(`pie: "${t}" is disabled and does not say why: give it whyDisabled`)), "";
  }
  const kd = {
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
  function _d(n) {
    return n ? Object.keys(kd).filter((e) => n[e]).map((e) => `${kd[e]}:${n[e]}`).join(";") : "";
  }
  const h0 = {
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
  class f0 {
    constructor(e, t = {}) {
      this.pie = e, this.phase = "closed", this.current = null, this.targets = [], this.x = 0, this.y = 0, this.movedAt = 0, this.furthest = 0, this.sx = 0, this.sy = 0, this.visible = false, this.restX = 0, this.restY = 0, this.nudged = 0, this.policy = {
        ...h0,
        ...t
      };
    }
    get open() {
      return this.phase !== "closed";
    }
    get pulled() {
      var _a, _b2;
      const e = this.current;
      if (e === null || e === On) return 0;
      const t = (_a = Wn(this.pie, e)) == null ? void 0 : _a.pull;
      if (!t) return 1;
      const s = (((_b2 = this.pie.shape.slices.find((v) => v.id === e.split(".")[0])) == null ? void 0 : _b2.direction) ?? 0) * Math.PI / 180, o = (v, g) => v * Math.sin(s) - g * Math.cos(s), l = t.most ?? 1 / 0, [u, d] = [
        this.pullFrom(e),
        this.pie.shape.center.radius
      ], f = this.visible && Math.hypot(this.x, this.y) >= d ? o(this.x, this.y) - u : 0;
      return t.smooth ? Math.min(l, Math.max(0, 1 + f / (f > 0 ? t.step : Math.max(1, u - d)) + this.nudged / 10)) : Math.min(l, Math.max(1, 1 + Math.max(0, Math.floor(f / t.step)) + this.nudged));
    }
    pullFrom(e) {
      var _a, _b2;
      const r = (((_a = this.pie.shape.slices.find((o) => o.id === e.split(".")[0])) == null ? void 0 : _a.direction) ?? 0) * Math.PI / 180, s = this.targets.find((o) => o.id === e);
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
      this.phase = "pressed", this.movedAt = e, this.visible = false, this.nudged = 0, this.x = this.y = this.sx = this.sy = this.furthest = this.restX = this.restY = 0, this.current = this.pie.shape.center.target && !this.pie.linear ? On : null, this.pie.linear && (this.visible = true), this.clock(e);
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
      this.current = ic(this.pie.shape, e) ?? this.current, this.current !== r && (this.nudged = 0), this.visible = true, this.clock(t);
    }
    choices() {
      var _a, _b2;
      const e = this.pie.shape.center.target ? [
        On
      ] : [];
      for (const t of this.pie.shape.slices) {
        const r = this.pie.items[t.id];
        t.enabled === false || !r || ((r.label || !((_a = r.list) == null ? void 0 : _a.length)) && e.push(t.id), (_b2 = r.list) == null ? void 0 : _b2.forEach((s, o) => e.push(`${t.id}.${o}`)));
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
      if (this.pie.linear) return gd(this.targets, this.x, this.y);
      const e = this.pie.shape, t = () => Math.hypot(this.sx, this.sy) >= this.policy.minMotion ? ic(e, Hc(this.sx, this.sy)) : this.current;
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
      return gd(this.targets, this.x, this.y) ?? i0(this.pie.shape, this.x, this.y);
    }
    choosable(e) {
      if (e === null) return false;
      if (e === On) return !!this.pie.shape.center.target;
      const t = Wn(this.pie, e);
      return t && t.list && !t.label ? false : t ? !t.disabled && (!(t.readout || t.info) || !!t.submenu) : this.policy.chooseEmpty;
    }
    release(e) {
      if (this.clock(e), this.phase === "closed") return null;
      if (this.phase === "pressed" && this.furthest <= this.policy.clickRadius && (this.current !== On || !this.policy.clickChoosesCenter) && this.policy.stayOpenOnClick) return this.phase = "clicked", this.visible = true, null;
      const r = this.current;
      if (this.readable(r)) return this.stayToRead(r);
      const s = r !== null && r !== On ? Wn(this.pie, r) : void 0;
      return (s == null ? void 0 : s.tap) && !s.disabled && this.pulled <= 1 ? (s.tap(e), this.phase = "clicked", this.visible = true, {
        tapped: r
      }) : (this.close(), this.choosable(r) ? {
        chosen: r
      } : {
        cancelled: true
      });
    }
    readable(e) {
      if (e === null || e === On) return false;
      const t = Wn(this.pie, e);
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
  var p0 = Z('<span class="state svelte-aa7qmt" aria-hidden="true"> </span>'), m0 = Z('<span class="mark svelte-aa7qmt" aria-hidden="true"> </span>'), v0 = Z('<span tabindex="-1"><!> <!></span>'), g0 = or('<circle class="shadow svelte-aa7qmt"></circle>'), y0 = or("<path></path>"), b0 = or('<path class="lit svelte-aa7qmt"></path>'), w0 = or('<line class="edge svelte-aa7qmt"></line>'), k0 = or("<line></line>"), _0 = or('<line class="notch passed svelte-aa7qmt"></line>'), S0 = Z("<div><!> <!></div>"), x0 = Z('<span class="title svelte-aa7qmt"> </span>'), T0 = Z("<span> </span>"), E0 = Z('<div role="menu"><svg width="2" height="2" viewBox="-1 -1 2 2" overflow="visible" aria-hidden="true" class="svelte-aa7qmt"><defs><radialGradient gradientUnits="userSpaceOnUse" cx="0" cy="0"><stop offset="0"></stop><stop></stop><stop></stop><stop offset="1" stop-opacity="0"></stop></radialGradient></defs><!><!><!><!><!><!><circle></circle></svg> <!> <!> <!> <span class="spoken svelte-aa7qmt" aria-live="assertive"> </span> <span class="spoken svelte-aa7qmt" aria-live="polite"> </span></div>'), A0 = or('<svg class="virtual-pointer svelte-aa7qmt" width="13" height="20" viewBox="0 0 13 20" aria-hidden="true"><path d="M1 1 L1 16 L5 12 L8 19 L10 18 L7 11 L12 11 Z" fill="#000" stroke="#fff" stroke-width="1.2" stroke-linejoin="round"></path></svg>'), M0 = Z("<!>  <!>", 1);
  function Go(n, e) {
    _t(e, true);
    const t = (I, j = yo, xe = yo, $e = yo) => {
      const We = pe(() => j().radio ? "menuitemradio" : j().checked !== void 0 ? "menuitemcheckbox" : "menuitem");
      var qe = v0(), et = S(qe);
      {
        var st = (vt) => {
          var Ge = p0(), tt = S(Ge, true);
          w(Ge), ce(() => ee(tt, j().radio ? j().checked ? "\u25C9" : "\u25CB" : j().checked ? "\u2611" : "\u2610")), z(vt, Ge);
        };
        Le(et, (vt) => {
          i(We) !== "menuitem" && vt(st);
        });
      }
      var Et = x(et, 1, true), ht = x(Et);
      {
        var Bt = (vt) => {
          var Ge = m0(), tt = S(Ge, true);
          w(Ge), ce((gt) => ee(tt, gt), [
            () => A(j())
          ]), z(vt, Ge);
        }, b = pe(() => A(j()));
        Le(ht, (vt) => {
          i(b) && vt(Bt);
        });
      }
      w(qe), ce((vt, Ge, tt) => {
        nt(qe, 1, Er([
          "label",
          {
            entry: $e(),
            current: i(O) === xe(),
            off: j().disabled,
            readout: j().readout,
            info: j().info || j().readout,
            wrap: j().wrap
          }
        ]), "svelte-aa7qmt"), ae(qe, "role", i(We)), ae(qe, "aria-checked", i(We) === "menuitem" ? void 0 : !!j().checked), Dt(qe, vt), ae(qe, "aria-disabled", j().disabled || void 0), ae(qe, "aria-haspopup", j().submenu ? "menu" : void 0), ae(qe, "aria-roledescription", j().info || j().readout ? "information" : void 0), ae(qe, "title", Ge), ae(qe, "data-target", xe()), ee(Et, tt);
      }, [
        () => _d(j().colors),
        () => tl(j()) || j().about,
        () => tn(j(), xe())
      ]), re("click", qe, () => Nn(xe())), z(I, qe);
    }, r = {
      pie: "\u{1F967}",
      menu: "\u2630",
      command: ""
    };
    let s = Lt(e, "pressed", 3, true), o = Lt(e, "pinned", 3, false), l = Lt(e, "policy", 19, () => ({})), u = Lt(e, "shadow", 19, () => ({})), d = Lt(e, "lock", 3, false), f = Lt(e, "backSlice", 3, false), v = Lt(e, "title", 3, true), g = Lt(e, "describe", 3, true), y = Lt(e, "edgeSlide", 3, false), _ = Lt(e, "marks", 3, r), E = Lt(e, "layout", 19, () => ({})), p = null;
    const A = (I) => {
      if (!_()) return "";
      const j = {
        ...r,
        ..._()
      };
      return I.submenu ? bd(I.submenu) ? j.pie : j.menu : I.info || I.readout || I.disabled ? "" : j.command;
    };
    let L = ne(Wt([]));
    const T = pe(() => i(L).length ? i(L)[i(L).length - 1].pie : e.pie), B = pe(() => i(L).length ? i(L)[i(L).length - 1].at : e.at);
    let P = {
      x: 0,
      y: 0
    }, O = ne(null), N = ne(false), G = ne(0), K = ne(0), ke = 0, Se = ne(void 0), Ee = ne(null);
    const he = pe(() => {
      var _a;
      return ((_a = i(T).labels) == null ? void 0 : _a.radius) ?? 60;
    }), _e3 = pe(() => i(Ee) && i(Ee).pie === i(T) ? i(Ee).radius : i(he)), D = pe(() => e.radius ?? i(_e3) + 44), V = pe(() => i(T).shape.center.radius), ue = pe(() => e.edge ?? i(V) + Math.max(12, (i(_e3) - i(V)) * 0.55)), H = pe(() => u().radius ?? i(_e3) + 64), se = pe(() => i(H) + 96), ve = pe(() => u().opacity ?? 0.72), ie = pe(() => i(ve) * 0.55), we = pe(() => i(T).linear ? 4 : 10), Q = pe(() => !!i(T).linear), de = 96;
    let ye = ne(Wt({
      top: -(i(_e3) + 24),
      bottom: i(_e3) + 24
    }));
    const U = (I, j) => {
      const xe = I * Math.PI / 180;
      return {
        x: +(Math.sin(xe) * j).toFixed(3),
        y: +(-Math.cos(xe) * j).toFixed(3)
      };
    }, q = pe(() => i(T).shape.slices.length < 2 ? [] : i(T).shape.slices.map((I) => I.direction - I.subtend / 2)), Pe = pe(() => i(O) && i(O) !== On ? i(T).shape.slices.find((I) => (I.id === i(O) || i(O).startsWith(`${I.id}.`)) && !!i(T).items[I.id]) : void 0), Be = `pie-shadow-${Math.random().toString(36).slice(2, 9)}`, He = {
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
    let oe = null;
    function W(I, j) {
      oe && oe.item !== I && fe(), !(!(I == null ? void 0 : I.preview) || I.disabled || (oe == null ? void 0 : oe.n) === j) && (oe = {
        item: I,
        n: j
      }, I.preview(j));
    }
    function fe() {
      var _a, _b2;
      const I = oe;
      oe = null, (_b2 = I == null ? void 0 : (_a = I.item).preview) == null ? void 0 : _b2.call(_a, null);
    }
    function te() {
      var _a;
      if (p) {
        if (C(G, p.pulled, true), p.open) {
          const I = p.current && p.current !== On ? Wn(i(T), p.current) : void 0;
          (I == null ? void 0 : I.pull) && C(K, p.pullFrom(p.current), true), W(I, i(G));
        }
        p.current !== i(O) && (C(O, p.current, true), (_a = e.onhighlight) == null ? void 0 : _a.call(e, i(O), i(O) ? Wn(i(T), i(O)) : void 0)), C(N, o() || p.visible, true);
      }
    }
    function De(I, j = false) {
      var _a, _b2;
      if (te(), !!I) {
        if ("read" in I) {
          $n(I.read);
          return;
        }
        if (!("tapped" in I)) {
          if ("cancelled" in I && !j && i(L).length && (I = {
            chosen: bi
          }), "chosen" in I) {
            const xe = I.chosen, $e = xe === On ? void 0 : Wn(i(T), xe);
            if (($e == null ? void 0 : $e.preview) && ((oe == null ? void 0 : oe.item) !== $e && W($e, 1), oe = null), xe === bi && i(L).length) {
              C(L, i(L).slice(0, -1).map((We, qe, et) => qe === et.length - 1 ? {
                ...We,
                at: {
                  ...P
                }
              } : We), true), i(L).length || C(Oe, {
                ...P
              }, true), qt(false);
              return;
            }
            if ($e && bd($e.submenu)) {
              const We = i(T).shape.slices.find((qe) => qe.id === xe.split(".")[0]);
              C(L, [
                ...i(L),
                {
                  pie: f() ? d0($e.submenu, (We == null ? void 0 : We.direction) ?? 0) : $e.submenu,
                  at: {
                    ...P
                  }
                }
              ], true), qt(false);
              return;
            }
            Ot(), C(L, [], true), Gt(), (_a = e.onchoose) == null ? void 0 : _a.call(e, xe, $e);
            return;
          }
          Ot(), C(L, [], true), Gt(), (_b2 = e.oncancel) == null ? void 0 : _b2.call(e);
        }
      }
    }
    let Oe = ne(null);
    const lt = pe(() => i(Oe) ?? e.at);
    let Je = ne(Wt({
      x: 0,
      y: 0
    }));
    const Xe = pe(() => {
      const I = (i(L).length ? i(B) : i(lt)) ?? e.at;
      return I ? {
        x: I.x + i(Je).x,
        y: I.y + i(Je).y
      } : null;
    });
    let Me = ne(null), xt = false, Qe = false;
    const ct = () => typeof document < "u" && !!document.pointerLockElement;
    function an() {
      var _a, _b2;
      if (ct() || typeof document > "u") return;
      const I = document.documentElement;
      try {
        const j = (_a = I.requestPointerLock) == null ? void 0 : _a.call(I);
        Qe = true, (_b2 = j == null ? void 0 : j.catch) == null ? void 0 : _b2.call(j, () => Qe = false);
      } catch {
        Qe = false;
      }
    }
    function Gt() {
      Qe && (Qe = false, typeof document < "u" && document.pointerLockElement === document.documentElement && document.exitPointerLock());
    }
    function me() {
      const I = i(Xe);
      p && I && ct() && C(Me, {
        x: I.x + p.x,
        y: I.y + p.y
      }, true);
    }
    kt(() => (i(Xe), _r(me), document.addEventListener("pointerlockchange", me), () => document.removeEventListener("pointerlockchange", me)));
    function Y(I) {
      P = {
        x: I.clientX,
        y: I.clientY
      };
      const j = i(Xe);
      if (I.clientX, I.clientY, !p || !j) return;
      const xe = !!document.pointerLockElement;
      xe ? p.motion(I.movementX, I.movementY, I.timeStamp) : p.pointer(I.clientX - j.x, I.clientY - j.y, I.timeStamp), C(Me, xe ? {
        x: j.x + p.x,
        y: j.y + p.y
      } : null, true), te();
    }
    function ge(I) {
      !p || o() || (I.preventDefault(), I.stopPropagation());
    }
    function Te() {
      const I = ($e) => {
        $e.preventDefault(), $e.stopPropagation(), j();
      }, j = () => {
        window.removeEventListener("click", I, true), clearTimeout(xe);
      };
      window.addEventListener("click", I, true);
      const xe = setTimeout(j, 400);
    }
    function Ue(I) {
      !p || o() || (I.preventDefault(), I.stopPropagation(), p.press(I.timeStamp), te());
    }
    function Ke(I) {
      !p || o() || (I.preventDefault(), I.stopPropagation(), xt = false, ct() || C(Me, null), De(p.release(I.timeStamp)), p || Te());
    }
    const Re = /* @__PURE__ */ new Set(), Ce = {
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
    function rt(I) {
      Re.delete(I.key);
    }
    function Tt(I) {
      var _a, _b2;
      if (!p) return;
      if (I.key === "Escape") {
        I.preventDefault(), De(p.cancel(), true);
        return;
      }
      if (Ce[I.key] && i(Q)) {
        I.preventDefault(), I.stopPropagation(), p.step(I.key === "ArrowDown" || I.key === "ArrowRight" ? 1 : -1, I.timeStamp), te();
        return;
      }
      if (Ce[I.key]) {
        I.preventDefault(), I.stopPropagation(), Re.add(I.key);
        let $e = 0, We = 0;
        for (const qe of Re) $e += Ce[qe][0], We += Ce[qe][1];
        ($e || We) && p.aim(Hc($e, We), I.timeStamp), te();
        return;
      }
      if (I.key === "Tab") {
        I.preventDefault(), I.stopPropagation(), p.step(I.shiftKey ? -1 : 1, I.timeStamp), te();
        return;
      }
      if (I.key === "Enter" || I.key === " ") {
        I.preventDefault(), I.stopPropagation(), De(p.choose(I.timeStamp), true);
        return;
      }
      if ((I.key === "+" || I.key === "=" || I.key === "-") && i(O) && ((_a = Wn(i(T), i(O))) == null ? void 0 : _a.pull)) {
        I.preventDefault(), I.stopPropagation(), p.nudge(I.key === "-" ? -1 : 1), te();
        return;
      }
      const j = He[I.code];
      if (j === void 0) return;
      I.preventDefault();
      const xe = j === "center" ? i(T).shape.center.target ? On : null : ic(i(T).shape, j);
      xe && (xe === On || i(T).items[xe] && !((_b2 = i(T).items[xe]) == null ? void 0 : _b2.disabled)) && De({
        chosen: xe
      });
    }
    function hn() {
      p && (p.tick(performance.now()), te(), i(N) || (ke = requestAnimationFrame(hn)));
    }
    function qt(I = s()) {
      if (Ot(), !e.at) return;
      C(Je, {
        x: 0,
        y: 0
      }, true), C(Me, null), i(L).length || i(Oe) ? {
        ...P
      } : {
        ...e.at
      }, p = new f0(i(T), l());
      const j = performance.now();
      xt = I && !o(), xt && !i(L).length && !i(Oe) && ({
        ...e.at
      }, d() && an()), I && !o() ? p.press(j) : p.openClicked(j), te(), me(), window.addEventListener("pointermove", Y, true), window.addEventListener("pointerdown", Ue, true), window.addEventListener("pointerup", Ke, true), window.addEventListener("keydown", Tt, true), window.addEventListener("keyup", rt, true);
      for (const xe of [
        "mousedown",
        "mouseup",
        "click",
        "auxclick",
        "contextmenu"
      ]) window.addEventListener(xe, ge, true);
      i(N) || (ke = requestAnimationFrame(hn));
    }
    function Ot() {
      if (fe(), p = null, C(O, null), C(G, 0), C(N, false), !(typeof window > "u")) {
        cancelAnimationFrame(ke), window.removeEventListener("pointermove", Y, true), window.removeEventListener("pointerdown", Ue, true), window.removeEventListener("pointerup", Ke, true), window.removeEventListener("keydown", Tt, true), window.removeEventListener("keyup", rt, true);
        for (const I of [
          "mousedown",
          "mouseup",
          "click",
          "auxclick",
          "contextmenu"
        ]) window.removeEventListener(I, ge, true);
        Re.clear();
      }
    }
    kt(() => (e.at, e.pie, o(), _r(() => {
      C(L, [], true), C(Oe, null), qt();
    }), () => _r(Ot))), bc(() => {
      Ot(), Gt();
    }), kt(() => {
      if (!i(N) || !i(Se) || !e.at) return;
      const I = i(Se), j = i(Xe) ?? e.at, xe = i(_e3), $e = requestAnimationFrame(() => {
        var _a, _b2;
        if (!p) return;
        const We = (_a = i(T).labels) == null ? void 0 : _a.fit;
        if (We && !i(Q)) {
          const et = [
            ...I.querySelectorAll(".group[data-dir]")
          ].map((ht) => {
            const Bt = ht.getBoundingClientRect(), b = Vc(Number(ht.dataset.dir));
            return {
              left: Bt.left - j.x,
              right: Bt.right - j.x,
              top: Bt.top - j.y,
              bottom: Bt.bottom - j.y,
              dx: b.x,
              dy: b.y
            };
          }), st = typeof We == "object" ? We : {}, Et = c0(et, xe, i(he), st);
          if (Et !== xe) {
            C(Ee, {
              pie: i(T),
              radius: Et
            });
            return;
          }
        }
        const qe = [
          ...I.querySelectorAll(".group")
        ].map((et) => et.getBoundingClientRect());
        if (qe.length) {
          const et = i(Q) ? -1 / 0 : i(ue), st = Math.round(Math.min(-et, ...qe.map((ht) => ht.top - j.y))), Et = Math.round(Math.max(et, ...qe.map((ht) => ht.bottom - j.y)));
          (st !== i(ye).top || Et !== i(ye).bottom) && C(ye, {
            top: st,
            bottom: Et
          }, true);
        }
        if (qe.length && !i(Je).x && !i(Je).y && !$t && typeof innerWidth == "number") {
          const st = (_b2 = I.querySelector(".title")) == null ? void 0 : _b2.getBoundingClientRect(), ht = g() && (!!i(T).note || Object.values(i(T).items).some((dt) => (dt == null ? void 0 : dt.about) || (dt == null ? void 0 : dt.disabled) && (dt == null ? void 0 : dt.whyDisabled))) ? [
            ...qe,
            {
              left: j.x,
              right: j.x,
              top: j.y + i(ye).bottom + i(we),
              bottom: j.y + i(ye).bottom + i(we) + de
            }
          ] : [
            ...qe
          ];
          st && ht.push({
            left: j.x - st.width / 2,
            right: j.x + st.width / 2,
            top: j.y + i(ye).top - i(we) - st.height,
            bottom: j.y + i(ye).top - i(we)
          });
          const Bt = Math.min(...ht.map((dt) => dt.left)), b = Math.max(...ht.map((dt) => dt.right)), vt = Math.min(...ht.map((dt) => dt.top)), Ge = Math.max(...ht.map((dt) => dt.bottom)), tt = Bt < 4 ? 4 - Bt : b > innerWidth - 4 ? innerWidth - 4 - b : 0, gt = vt < 4 ? 4 - vt : Ge > innerHeight - 4 ? innerHeight - 4 - Ge : 0;
          if (tt || gt) {
            const dt = {
              x: Math.round(tt),
              y: Math.round(gt)
            };
            y() ? ut(dt) : C(Je, dt, true);
            return;
          }
        }
        p.targets = [
          ...I.querySelectorAll("[data-target]")
        ].map((et) => {
          const st = et.getBoundingClientRect();
          return {
            id: et.dataset.target ?? "",
            x: st.left - j.x,
            y: st.top - j.y,
            w: st.width,
            h: st.height
          };
        });
      });
      return () => cancelAnimationFrame($e);
    });
    let $t = false;
    function ut(I) {
      $t = true;
      const j = performance.now(), xe = 180, $e = (We) => {
        const qe = Math.min(1, (We - j) / xe), et = 1 - (1 - qe) ** 3;
        C(Je, {
          x: Math.round(I.x * et),
          y: Math.round(I.y * et)
        }, true);
        const st = i(Xe);
        p && st && ct() && C(Me, {
          x: st.x + p.x,
          y: st.y + p.y
        }, true), qe < 1 && p ? requestAnimationFrame($e) : $t = false;
      };
      requestAnimationFrame($e);
    }
    const tn = (I, j) => {
      var _a;
      return ((_a = I == null ? void 0 : I.pull) == null ? void 0 : _a.text) && i(O) === j && i(G) ? I.pull.text(i(G)) : I == null ? void 0 : I.label;
    }, nn = pe(() => {
      const I = i(O) && i(O) !== On ? Wn(i(T), i(O)) : void 0, j = (I == null ? void 0 : I.pull) && i(T).shape.slices.find((We) => {
        var _a;
        return We.id === ((_a = i(O)) == null ? void 0 : _a.split(".")[0]);
      });
      if (!(I == null ? void 0 : I.pull) || !j) return [];
      const { step: xe, most: $e = 1 / 0 } = I.pull;
      return Array.from({
        length: Math.max(0, Math.min($e, Math.floor(i(G)) + Math.ceil(120 / xe), 400) - 1)
      }, (We, qe) => {
        const et = U(j.direction, i(K) + (qe + 1) * xe), [st, Et] = [
          U(j.direction + 90, 1).x,
          U(j.direction + 90, 1).y
        ], ht = (qe + 2) % 10 && xe < 10 ? 4 : 9;
        return {
          x1: et.x - st * ht,
          y1: et.y - Et * ht,
          x2: et.x + st * ht,
          y2: et.y + Et * ht,
          passed: qe + 2 <= i(G)
        };
      });
    }), ln = pe(() => {
      var _a;
      const I = i(O) && i(O) !== On ? Wn(i(T), i(O)) : void 0, j = ((_a = I == null ? void 0 : I.pull) == null ? void 0 : _a.smooth) && i(T).shape.slices.find((xe) => {
        var _a2;
        return xe.id === ((_a2 = i(O)) == null ? void 0 : _a2.split(".")[0]);
      });
      return !(I == null ? void 0 : I.pull) || !j ? null : {
        a: U(j.direction, i(V)),
        b: U(j.direction, i(G) <= 1 ? i(V) + (i(K) - i(V)) * i(G) : i(K) + (i(G) - 1) * I.pull.step)
      };
    });
    let it = ne(null), bt = ne(0);
    kt(() => {
      i(kn), i(Xe), i(Je);
      const I = i(it);
      if (!I || typeof innerWidth != "number") return;
      const j = requestAnimationFrame(() => {
        const xe = I.getBoundingClientRect(), $e = 4, We = xe.left - i(bt), qe = xe.right - i(bt);
        C(bt, We < $e ? $e - We : qe > innerWidth - $e ? innerWidth - $e - qe : 0, true);
      });
      return () => cancelAnimationFrame(j);
    });
    const Tn = pe(() => {
      var _a;
      return i(O) && i(O) !== On ? tl(Wn(i(T), i(O))) || (((_a = Wn(i(T), i(O))) == null ? void 0 : _a.about) ?? "") : "";
    }), kn = pe(() => i(Tn) || (i(O) ? "" : i(T).note ?? ""));
    function Nn(I) {
      var _a;
      const j = Wn(i(T), I);
      !o() || !j || j.disabled || ((j.info || j.readout) && !j.submenu ? $n(I) : (_a = e.onchoose) == null ? void 0 : _a.call(e, I, j));
    }
    function fn(I) {
      const j = {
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
      }[I.anchor], xe = {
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
      }[I.justify], We = I.flow === "up" || I.flow === "down" ? {
        start: "flex-start",
        middle: "center",
        end: "flex-end"
      }[I.anchor] : {
        first: "flex-start",
        top: "flex-start",
        middle: "center",
        bottom: "flex-end"
      }[I.justify];
      return {
        translate: `${j[0]} ${xe[0]}`,
        origin: `${j[1]} ${xe[1]}`,
        align: We
      };
    }
    const Vn = (I) => (I ?? "").replace(/\s*\n\s*/g, " "), Ye = (I) => I ? I.submenu ? ", submenu" : I.info || I.readout ? ", information" : I.disabled ? ", unavailable" : I.radio || I.checked !== void 0 ? I.checked ? ", checked" : ", not checked" : "" : "";
    let Rn = ne("");
    function $n(I) {
      var _a;
      const j = Wn(i(T), I), xe = tl(j), $e = [
        Vn(j == null ? void 0 : j.label),
        xe ? `unavailable: ${xe}` : j == null ? void 0 : j.about
      ].filter(Boolean).join(". ");
      C(Rn, i(Rn) === $e ? `${$e} ` : $e, true), (_a = e.onread) == null ? void 0 : _a.call(e, I, j);
    }
    var Yt = M0(), Cn = wt(Yt);
    {
      var Xn = (I) => {
        const j = pe(() => i(Xe) ?? e.at);
        var xe = E0();
        let $e;
        var We = S(xe), qe = S(We), et = S(qe), st = S(et);
        Dt(st, "", {}, {
          "stop-color": "var(--pie-shadow)"
        });
        var Et = x(st);
        Dt(Et, "", {}, {
          "stop-color": "var(--pie-shadow)"
        });
        var ht = x(Et);
        Dt(ht, "", {}, {
          "stop-color": "var(--pie-shadow)"
        });
        var Bt = x(ht);
        Dt(Bt, "", {}, {
          "stop-color": "var(--pie-shadow)"
        }), w(et), w(qe);
        var b = x(qe);
        {
          var vt = (J) => {
            var be = g0();
            ce(() => {
              ae(be, "r", i(se)), ae(be, "fill", `url(#${Be})`);
            }), z(J, be);
          };
          Le(b, (J) => {
            i(Q) || J(vt);
          });
        }
        var Ge = x(b);
        {
          var tt = (J) => {
            var be = tr(), Ie = wt(be);
            Ze(Ie, 17, () => i(T).shape.slices, (ft) => ft.id, (ft, ot) => {
              const Xt = pe(() => i(T).items[i(ot).id]);
              var It = y0();
              ce((Kt) => {
                var _a;
                ae(It, "d", Kt), ae(It, "data-slot", i(ot).id), nt(It, 0, Er([
                  "hit",
                  {
                    off: !i(Xt) || i(ot).enabled === false || ((_a = i(Xt)) == null ? void 0 : _a.disabled)
                  }
                ]), "svelte-aa7qmt");
              }, [
                () => yd(i(T).shape, i(ot), i(D))
              ]), re("click", It, () => Nn(i(ot).id)), z(ft, It);
            }), z(J, be);
          };
          Le(Ge, (J) => {
            o() && !i(Q) && J(tt);
          });
        }
        var gt = x(Ge);
        {
          var dt = (J) => {
            var be = b0();
            ce((Ie) => ae(be, "d", Ie), [
              () => yd(i(T).shape, i(Pe), i(ue))
            ]), z(J, be);
          };
          Le(gt, (J) => {
            i(Pe) && !i(Q) && J(dt);
          });
        }
        var Mt = x(gt);
        Ze(Mt, 17, () => i(Q) ? [] : i(q), hi, (J, be) => {
          const Ie = pe(() => U(i(be), i(V))), ft = pe(() => U(i(be), i(ue)));
          var ot = w0();
          ce(() => {
            ae(ot, "x1", i(Ie).x), ae(ot, "y1", i(Ie).y), ae(ot, "x2", i(ft).x), ae(ot, "y2", i(ft).y);
          }), z(J, ot);
        });
        var vn = x(Mt);
        Ze(vn, 17, () => i(nn), hi, (J, be) => {
          var Ie = k0();
          ce(() => {
            ae(Ie, "x1", i(be).x1), ae(Ie, "y1", i(be).y1), ae(Ie, "x2", i(be).x2), ae(Ie, "y2", i(be).y2), nt(Ie, 0, Er([
              "notch",
              {
                passed: i(be).passed
              }
            ]), "svelte-aa7qmt");
          }), z(J, Ie);
        });
        var pn = x(vn);
        {
          var Bn = (J) => {
            var be = _0();
            ce(() => {
              ae(be, "x1", i(ln).a.x), ae(be, "y1", i(ln).a.y), ae(be, "x2", i(ln).b.x), ae(be, "y2", i(ln).b.y);
            }), z(J, be);
          };
          Le(pn, (J) => {
            i(ln) && J(Bn);
          });
        }
        var pt = x(pn);
        w(We);
        var ze = x(We, 2);
        Ze(ze, 17, () => i(T).shape.slices, (J) => J.id, (J, be) => {
          const Ie = pe(() => i(T).items[i(be).id]);
          var ft = tr(), ot = wt(ft);
          {
            var Xt = (It) => {
              const Kt = pe(() => {
                var _a;
                return a0(i(be).direction, i(_e3), (_a = i(T).labels) == null ? void 0 : _a.rotate, {
                  ...E(),
                  ...i(T).labels,
                  ...i(Ie).layout
                });
              }), Jt = pe(() => fn(i(Kt)));
              var Un = S0();
              let gn;
              var Fn = S(Un);
              {
                var ar = (mr) => {
                  t(mr, () => i(Ie), () => i(be).id, () => false);
                };
                Le(Fn, (mr) => {
                  i(Ie).label && mr(ar);
                });
              }
              var Hi = x(Fn, 2);
              Ze(Hi, 17, () => i(Ie).list ?? [], hi, (mr, ya, bs) => {
                t(mr, () => i(ya), () => `${i(be).id}.${bs}`, () => true);
              }), w(Un), ce(() => {
                nt(Un, 1, Er([
                  "group",
                  `flow-${i(Kt).flow}`
                ]), "svelte-aa7qmt"), ae(Un, "data-dir", i(be).direction), gn = Dt(Un, "", gn, {
                  left: `${i(Kt).x ?? ""}px`,
                  top: `${i(Kt).y ?? ""}px`,
                  translate: i(Jt).translate,
                  "transform-origin": i(Jt).origin,
                  "align-items": i(Q) ? "stretch" : i(Jt).align,
                  transform: i(Kt).rotate ? `rotate(${i(Kt).rotate}deg)` : void 0
                });
              }), z(It, Un);
            };
            Le(ot, (It) => {
              var _a;
              i(Ie) && (i(Ie).label || ((_a = i(Ie).list) == null ? void 0 : _a.length)) && It(Xt);
            });
          }
          z(J, ft);
        });
        var Ct = x(ze, 2);
        {
          var Rt = (J) => {
            var be = x0();
            let Ie;
            var ft = S(be, true);
            w(be), ce(() => {
              Ie = Dt(be, "", Ie, {
                "--t": `${i(ye).top - i(we)}px`
              }), ee(ft, i(T).label);
            }), z(J, be);
          };
          Le(Ct, (J) => {
            v() && i(T).label && J(Rt);
          });
        }
        var _n2 = x(Ct, 2);
        {
          var jt = (J) => {
            var be = T0();
            let Ie;
            var ft = S(be, true);
            w(be), bn(be, (ot) => C(it, ot), () => i(it)), ce(() => {
              nt(be, 1, Er([
                "about",
                {
                  note: !i(Tn)
                }
              ]), "svelte-aa7qmt"), Ie = Dt(be, "", Ie, {
                "--d": `${i(ye).bottom + i(we)}px`,
                "--dw": "416px",
                "--dh": "96px",
                "--ds": `${i(bt) ?? ""}px`
              }), ee(ft, i(kn));
            }), z(J, be);
          };
          Le(_n2, (J) => {
            g() && i(kn) && J(jt);
          });
        }
        var Ft = x(_n2, 2), rn = S(Ft, true);
        w(Ft);
        var rr = x(Ft, 2), F = S(rr, true);
        w(rr), w(xe), bn(xe, (J) => C(Se, J), () => i(Se)), ce((J, be) => {
          nt(xe, 1, Er([
            "pie",
            {
              pinned: o(),
              linear: i(Q)
            }
          ]), "svelte-aa7qmt"), $e = Dt(xe, J, $e, {
            left: `${i(j).x ?? ""}px`,
            top: `${i(j).y ?? ""}px`
          }), ae(xe, "aria-label", i(T).label ?? "Pie menu"), ae(et, "id", Be), ae(et, "r", i(se)), ae(st, "stop-opacity", i(ie)), ae(Et, "offset", 0.55 * i(_e3) / i(se)), ae(Et, "stop-opacity", i(ie)), ae(ht, "offset", i(H) / i(se)), ae(ht, "stop-opacity", i(ve)), ae(pt, "r", i(Q) ? 0 : i(V)), nt(pt, 0, Er([
            "center",
            {
              current: i(O) === On,
              target: i(T).shape.center.target
            }
          ]), "svelte-aa7qmt"), ee(rn, be), ee(F, i(Rn));
        }, [
          () => _d({
            ...e.colors,
            ...i(T).colors
          }),
          () => i(O) === On ? "Centre" : i(O) ? `${Vn(tn(Wn(i(T), i(O)), i(O)))}${Ye(Wn(i(T), i(O)))}${i(Tn) ? `. ${i(Tn)}` : ""}` : ""
        ]), z(I, xe);
      };
      Le(Cn, (I) => {
        e.at && i(N) && I(Xn);
      });
    }
    var Kn = x(Cn, 2);
    {
      var nr = (I) => {
        var j = A0();
        let xe;
        ce(() => xe = Dt(j, "", xe, {
          left: `${i(Me).x ?? ""}px`,
          top: `${i(Me).y ?? ""}px`
        })), z(I, j);
      };
      Le(Kn, (I) => {
        i(Me) && I(nr);
      });
    }
    z(n, Yt), St();
  }
  wn([
    "click"
  ]);
  var P0 = or('<rect height="1"></rect>'), C0 = or('<svg class="svg-pointer svelte-psqoir" data-part="pointer" aria-hidden="true" shape-rendering="crispEdges"></svg>');
  function L0(n, e) {
    _t(e, true);
    let t = Lt(e, "hotX", 3, 0), r = Lt(e, "hotY", 3, 0), s = Lt(e, "at", 19, () => ({
      x: 0,
      y: 0
    })), o = Lt(e, "scale", 3, 1), l = Lt(e, "dark", 3, "#000"), u = Lt(e, "light", 3, "#fff"), d = ne(Wt(s().x)), f = ne(Wt(s().y));
    const v = pe(() => {
      const p = [];
      return e.rows.forEach((A, L) => {
        let T = 0;
        for (; T < A.length; ) {
          const B = A[T];
          if (B !== "X" && B !== ".") {
            T++;
            continue;
          }
          let P = T;
          for (; P < A.length && A[P] === B; ) P++;
          p.push({
            x: T,
            y: L,
            w: P - T,
            dark: B === "X"
          }), T = P;
        }
      }), p;
    }), g = pe(() => Math.max(...e.rows.map((p) => p.length)));
    function y(p) {
      C(d, p.clientX, true), C(f, p.clientY, true);
    }
    var _ = C0();
    xn("pointermove", Qr, y), xn("pointerdown", Qr, y);
    let E;
    Ze(_, 21, () => i(v), hi, (p, A) => {
      var L = P0();
      ce(() => {
        ae(L, "x", i(A).x), ae(L, "y", i(A).y), ae(L, "width", i(A).w), ae(L, "fill", i(A).dark ? l() : u());
      }), z(p, L);
    }), w(_), ce(() => {
      ae(_, "width", i(g) * o()), ae(_, "height", e.rows.length * o()), ae(_, "viewBox", `0 0 ${i(g) ?? ""} ${e.rows.length ?? ""}`), E = Dt(_, "", E, {
        left: `${i(d) - t() * o()}px`,
        top: `${i(f) - r() * o()}px`
      });
    }), z(n, _), St();
  }
  const nl = {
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
  function Wr(n) {
    const e = Oi[n];
    return {
      label: e.label,
      about: e.disabled ? [
        `${e.label}: not ready yet`,
        nl[n]
      ].filter(Boolean).join(`
`) : [
        `${e.label}, ${Dc(e)}`,
        nl[n]
      ].filter(Boolean).join(`
`),
      action: n,
      ...e.disabled ? {
        disabled: true,
        whyDisabled: [
          `${e.label}: not ready yet`,
          nl[n]
        ].filter(Boolean).join(`
`)
      } : {}
    };
  }
  const rl = (n) => ((90 - n) % 360 + 360) % 360;
  function R0() {
    const n = gs({
      count: 6,
      first: rl(270),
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
    ].map(Wr)), e = gs({
      count: 6,
      first: rl(270),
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
    ].map(Wr));
    return gs({
      count: 8,
      first: rl(0),
      clockwise: false,
      label: "Tools",
      note: `Every tool, around the pointer:
point at one and let go,
or flick without looking`
    }, [
      Wr("road"),
      Wr("bulldoze"),
      {
        label: "Zone",
        about: "Zones, police, fire, query",
        submenu: n
      },
      Wr("wire"),
      Wr("rail"),
      Wr("chalk"),
      {
        label: "Build",
        about: "Power, ports, stadium, park",
        submenu: e
      },
      Wr("eraser")
    ]);
  }
  var I0 = Z('<div class="instant-tip svelte-g597px" role="tooltip"> </div>');
  function O0(n, e) {
    _t(e, true);
    let t = ne(null), r = ne(0), s = ne(0);
    kt(() => {
      if (zn.text, zn.x, zn.y, !i(t) || !zn.text) return;
      const d = i(t).getBoundingClientRect();
      C(r, Math.max(6, Math.min(innerWidth - d.width - 6, zn.x - d.width / 2)), true), C(s, zn.y + d.height > innerHeight - 6 ? Math.max(6, zn.below - d.height - 6) : zn.y, true);
    });
    var o = tr(), l = wt(o);
    {
      var u = (d) => {
        var f = I0();
        let v;
        var g = S(f, true);
        w(f), bn(f, (y) => C(t, y), () => i(t)), ce(() => {
          v = Dt(f, "", v, {
            left: `${i(r) ?? ""}px`,
            top: `${i(s) ?? ""}px`
          }), ee(g, zn.text);
        }), z(d, f);
      };
      Le(l, (d) => {
        zn.text && d(u);
      });
    }
    z(n, o), St();
  }
  const Kr = Wt({
    open: 0,
    x: 0,
    y: 0
  });
  if (typeof window < "u") {
    const n = (e) => {
      Kr.x = e.clientX, Kr.y = e.clientY;
    };
    addEventListener("pointermove", n, {
      capture: true,
      passive: true
    }), addEventListener("pointerdown", n, {
      capture: true,
      passive: true
    });
  }
  function Xo() {
    return _r(() => Kr.open++), () => {
      _r(() => Kr.open = Math.max(0, Kr.open - 1));
    };
  }
  const Ko = typeof location > "u" ? false : new URLSearchParams(location.search).get("lock") === "1", F0 = new Intl.NumberFormat("en-US", {
    maximumFractionDigits: 0
  }), of = new Intl.NumberFormat("en-US", {
    maximumFractionDigits: 0
  }), Ar = (n) => (n < 0 ? "-$" : "$") + F0.format(Math.abs(n)), wi = (n) => of.format(n), Sd = (n) => (n > 0 ? "+" : "") + of.format(n), D0 = [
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
  ], qc = (n, e) => `${D0[n] ?? ""} ${e}`;
  var N0 = Z('<p class="waiting svelte-16u5g1o" role="status">The year is waiting for its budget.</p>'), $0 = Z('<div class="service indent svelte-16u5g1o"><label class="slider svelte-16u5g1o"><span class="name svelte-16u5g1o"> </span> <input type="range" min="0" max="100" step="1" class="svelte-16u5g1o"/> <span class="num svelte-16u5g1o"> </span></label> <div class="detail svelte-16u5g1o"> </div></div>'), B0 = Z('<button type="button" class="svelte-16u5g1o">Cancel</button>'), U0 = Z('<div data-panel-body="budget"><!> <section class="group"><h3 class="group-title">Taxes</h3> <label class="slider indent svelte-16u5g1o"><span class="name svelte-16u5g1o">Tax rate:</span> <input type="range" min="0" max="20" step="1" class="svelte-16u5g1o"/> <span class="num svelte-16u5g1o"> </span></label></section> <section class="group"><h3 class="group-title">Funding</h3> <!></section> <section class="group"><h3 class="group-title">This year</h3> <dl class="rows"><dt>Taxes collected</dt> <dd> </dd> <dt>Cash flow</dt> <dd> </dd> <dt>Previous funds</dt> <dd> </dd> <dt>Current funds</dt> <dd> </dd></dl></section> <div class="controls svelte-16u5g1o"><label class="check svelte-16u5g1o"><input type="checkbox"/> Auto-budget</label> <label class="check svelte-16u5g1o"><input type="checkbox"/> Pause</label></div> <div class="actions svelte-16u5g1o"><!> <button type="button" class="continue svelte-16u5g1o"> </button></div></div>');
  function W0(n, e) {
    _t(e, true);
    const t = pe(ef), r = pe(() => le.simPaused), s = () => void en.dispatch("sim.toggle-pause", {
      source: "panel"
    });
    function o() {
      i(t).waiting && zc(), le.simPaused && s();
    }
    var l = U0(), u = S(l);
    {
      var d = (we) => {
        var Q = N0();
        z(we, Q);
      };
      Le(u, (we) => {
        i(t).waiting && we(d);
      });
    }
    var f = x(u, 2), v = x(S(f), 2), g = x(S(v), 2);
    Nt(g);
    var y = x(g, 2), _ = S(y);
    w(y), w(v), w(f);
    var E = x(f, 2), p = x(S(E), 2);
    Ze(p, 16, () => Zh, (we) => we, (we, Q) => {
      const de = pe(() => i(t)[Q]);
      var ye = $0(), U = S(ye), q = S(U), Pe = S(q);
      w(q);
      var Be = x(q, 2);
      Nt(Be);
      var He = x(Be, 2), oe = S(He);
      w(He), w(U);
      var W = x(U, 2), fe = S(W);
      w(W), w(ye), ce((te, De, Oe, lt) => {
        ee(Pe, `${jw[Q] ?? ""}:`), jn(Be, te), ee(oe, `${De ?? ""}%`), ee(fe, `${Oe ?? ""} of ${lt ?? ""} requested`);
      }, [
        () => Math.round(i(de).percent * 100),
        () => Math.round(i(de).percent * 100),
        () => Ar(i(de).granted),
        () => Ar(i(de).requested)
      ]), re("input", Be, (te) => tf(Q, Number(te.currentTarget.value) / 100)), z(we, ye);
    }), w(E);
    var A = x(E, 2), L = x(S(A), 2), T = x(S(L), 2), B = S(T, true);
    w(T);
    var P = x(T, 4);
    let O;
    var N = S(P, true);
    w(P);
    var G = x(P, 4), K = S(G, true);
    w(G);
    var ke = x(G, 4), Se = S(ke, true);
    w(ke), w(L), w(A);
    var Ee = x(A, 2), he = S(Ee), _e3 = S(he);
    Nt(_e3), un(), w(he);
    var D = x(he, 2), V = S(D);
    Nt(V), un(), w(D), w(Ee);
    var ue = x(Ee, 2), H = S(ue);
    {
      var se = (we) => {
        var Q = B0();
        re("click", Q, function(...de) {
          qw == null ? void 0 : qw.apply(this, de);
        }), z(we, Q);
      };
      Le(H, (we) => {
        i(t).waiting && we(se);
      });
    }
    var ve = x(H, 2), ie = S(ve, true);
    w(ve), w(ue), w(l), ce((we, Q, de, ye) => {
      jn(g, i(t).tax), ee(_, `${i(t).tax ?? ""}%`), ee(B, we), O = nt(P, 1, "", null, O, {
        negative: i(t).cashFlow < 0,
        positive: i(t).cashFlow > 0
      }), ee(N, Q), ee(K, de), ee(Se, ye), Hn(_e3, i(t).auto), Hn(V, i(r)), ve.disabled = !i(r) && !i(t).waiting, ee(ie, i(t).waiting ? "Accept and continue" : "Continue");
    }, [
      () => Ar(i(t).collected),
      () => Ar(i(t).cashFlow),
      () => Ar(i(t).previous),
      () => Ar(i(t).current)
    ]), re("input", g, (we) => Wc(Number(we.currentTarget.value))), re("change", _e3, (we) => Hw(we.currentTarget.checked)), re("change", V, s), re("click", ve, o), z(n, l), St();
  }
  wn([
    "input",
    "change",
    "click"
  ]);
  const Fs = "/tmp/micropolis-scratch.cty";
  function af(n) {
    const e = n.FS;
    if (!e) throw new Error("the engine was built without its file system exported (makefile EXPORTED_RUNTIME_METHODS)");
    try {
      e.mkdir("/tmp");
    } catch {
    }
    return e;
  }
  function To(n, e) {
    const t = af(n);
    if (!e.saveFile(Fs)) throw new Error("the engine could not save the city");
    const r = t.readFile(Fs).slice();
    return t.unlink(Fs), r;
  }
  function oc(n, e, t) {
    const r = af(n);
    r.writeFile(Fs, t);
    const s = e.loadCity(Fs);
    return r.unlink(Fs), s;
  }
  const z0 = "micropolis", Jo = "cities";
  function j0() {
    return new Promise((n, e) => {
      const t = indexedDB.open(z0, 1);
      t.onupgradeneeded = () => {
        t.result.objectStoreNames.contains(Jo) || t.result.createObjectStore(Jo, {
          keyPath: "id"
        });
      }, t.onsuccess = () => n(t.result), t.onerror = () => e(t.error);
    });
  }
  async function aa(n, e) {
    const t = await j0();
    try {
      return await new Promise((r, s) => {
        const o = e(t.transaction(Jo, n).objectStore(Jo));
        o.onsuccess = () => r(o.result), o.onerror = () => s(o.error);
      });
    } finally {
      t.close();
    }
  }
  async function H0() {
    return (await aa("readonly", (e) => e.getAll())).map(({ bytes: e, game: t, ...r }) => r).sort((e, t) => t.savedAt - e.savedAt);
  }
  async function V0(n) {
    const e = {
      ...n,
      id: n.id ?? crypto.randomUUID(),
      savedAt: Date.now()
    };
    await aa("readwrite", (o) => o.put(e));
    const { bytes: t, game: r, ...s } = e;
    return s;
  }
  async function sl(n) {
    return aa("readonly", (e) => e.get(n));
  }
  async function q0(n) {
    await aa("readwrite", (e) => e.delete(n));
  }
  function oo(n, e) {
    const t = URL.createObjectURL(new Blob([
      n
    ], {
      type: "application/octet-stream"
    })), r = document.createElement("a");
    r.href = t, r.download = e, r.click(), setTimeout(() => URL.revokeObjectURL(t), 1e3);
  }
  const Y0 = (n) => `${n.trim().replace(/[^A-Za-z0-9]+/g, "-").replace(/^-|-$/g, "") || "city"}.cty`, Yc = Symbol.for("yaml.alias"), ac = Symbol.for("yaml.document"), Jr = Symbol.for("yaml.map"), lf = Symbol.for("yaml.pair"), Pr = Symbol.for("yaml.scalar"), qs = Symbol.for("yaml.seq"), pr = Symbol.for("yaml.node.type"), Ys = (n) => !!n && typeof n == "object" && n[pr] === Yc, $i = (n) => !!n && typeof n == "object" && n[pr] === ac, Bi = (n) => !!n && typeof n == "object" && n[pr] === Jr, Mn = (n) => !!n && typeof n == "object" && n[pr] === lf, dn = (n) => !!n && typeof n == "object" && n[pr] === Pr, Ui = (n) => !!n && typeof n == "object" && n[pr] === qs;
  function En(n) {
    if (n && typeof n == "object") switch (n[pr]) {
      case Jr:
      case qs:
        return true;
    }
    return false;
  }
  function An(n) {
    if (n && typeof n == "object") switch (n[pr]) {
      case Yc:
      case Jr:
      case Pr:
      case qs:
        return true;
    }
    return false;
  }
  const cf = (n) => (dn(n) || En(n)) && !!n.anchor, as = Symbol("break visit"), G0 = Symbol("skip children"), ki = Symbol("remove node");
  function Gs(n, e) {
    const t = X0(e);
    $i(n) ? Ls(null, n.contents, t, Object.freeze([
      n
    ])) === ki && (n.contents = null) : Ls(null, n, t, Object.freeze([]));
  }
  Gs.BREAK = as;
  Gs.SKIP = G0;
  Gs.REMOVE = ki;
  function Ls(n, e, t, r) {
    const s = K0(n, e, t, r);
    if (An(s) || Mn(s)) return J0(n, r, s), Ls(n, s, t, r);
    if (typeof s != "symbol") {
      if (En(e)) {
        r = Object.freeze(r.concat(e));
        for (let o = 0; o < e.items.length; ++o) {
          const l = Ls(o, e.items[o], t, r);
          if (typeof l == "number") o = l - 1;
          else {
            if (l === as) return as;
            l === ki && (e.items.splice(o, 1), o -= 1);
          }
        }
      } else if (Mn(e)) {
        r = Object.freeze(r.concat(e));
        const o = Ls("key", e.key, t, r);
        if (o === as) return as;
        o === ki && (e.key = null);
        const l = Ls("value", e.value, t, r);
        if (l === as) return as;
        l === ki && (e.value = null);
      }
    }
    return s;
  }
  function X0(n) {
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
  function K0(n, e, t, r) {
    var _a, _b2, _c2, _d2, _e3;
    if (typeof t == "function") return t(n, e, r);
    if (Bi(e)) return (_a = t.Map) == null ? void 0 : _a.call(t, n, e, r);
    if (Ui(e)) return (_b2 = t.Seq) == null ? void 0 : _b2.call(t, n, e, r);
    if (Mn(e)) return (_c2 = t.Pair) == null ? void 0 : _c2.call(t, n, e, r);
    if (dn(e)) return (_d2 = t.Scalar) == null ? void 0 : _d2.call(t, n, e, r);
    if (Ys(e)) return (_e3 = t.Alias) == null ? void 0 : _e3.call(t, n, e, r);
  }
  function J0(n, e, t) {
    const r = e[e.length - 1];
    if (En(r)) r.items[n] = t;
    else if (Mn(r)) n === "key" ? r.key = t : r.value = t;
    else if ($i(r)) r.contents = t;
    else {
      const s = Ys(r) ? "alias" : "scalar";
      throw new Error(`Cannot replace node with ${s} parent`);
    }
  }
  const Q0 = {
    "!": "%21",
    ",": "%2C",
    "[": "%5B",
    "]": "%5D",
    "{": "%7B",
    "}": "%7D"
  }, Z0 = (n) => n.replace(/[!,[\]{}]/g, (e) => Q0[e]);
  class qn {
    constructor(e, t) {
      this.docStart = null, this.docEnd = false, this.yaml = Object.assign({}, qn.defaultYaml, e), this.tags = Object.assign({}, qn.defaultTags, t);
    }
    clone() {
      const e = new qn(this.yaml, this.tags);
      return e.docStart = this.docStart, e;
    }
    atDocument() {
      const e = new qn(this.yaml, this.tags);
      switch (this.yaml.version) {
        case "1.1":
          this.atNextDocument = true;
          break;
        case "1.2":
          this.atNextDocument = false, this.yaml = {
            explicit: qn.defaultYaml.explicit,
            version: "1.2"
          }, this.tags = Object.assign({}, qn.defaultTags);
          break;
      }
      return e;
    }
    add(e, t) {
      this.atNextDocument && (this.yaml = {
        explicit: qn.defaultYaml.explicit,
        version: "1.1"
      }, this.tags = Object.assign({}, qn.defaultTags), this.atNextDocument = false);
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
      for (const [t, r] of Object.entries(this.tags)) if (e.startsWith(r)) return t + Z0(e.substring(r.length));
      return e[0] === "!" ? e : `!<${e}>`;
    }
    toString(e) {
      const t = this.yaml.explicit ? [
        `%YAML ${this.yaml.version || "1.2"}`
      ] : [], r = Object.entries(this.tags);
      let s;
      if (e && r.length > 0 && An(e.contents)) {
        const o = {};
        Gs(e.contents, (l, u) => {
          An(u) && u.tag && (o[u.tag] = true);
        }), s = Object.keys(o);
      } else s = [];
      for (const [o, l] of r) o === "!!" && l === "tag:yaml.org,2002:" || (!e || s.some((u) => u.startsWith(l))) && t.push(`%TAG ${o} ${l}`);
      return t.join(`
`);
    }
  }
  qn.defaultYaml = {
    explicit: false,
    version: "1.2"
  };
  qn.defaultTags = {
    "!!": "tag:yaml.org,2002:"
  };
  function uf(n) {
    if (/[\x00-\x19\s,[\]{}]/.test(n)) {
      const t = `Anchor must not contain whitespace or control characters: ${JSON.stringify(n)}`;
      throw new Error(t);
    }
    return true;
  }
  function df(n) {
    const e = /* @__PURE__ */ new Set();
    return Gs(n, {
      Value(t, r) {
        r.anchor && e.add(r.anchor);
      }
    }), e;
  }
  function hf(n, e) {
    for (let t = 1; ; ++t) {
      const r = `${n}${t}`;
      if (!e.has(r)) return r;
    }
  }
  function e1(n, e) {
    const t = [], r = /* @__PURE__ */ new Map();
    let s = null;
    return {
      onAnchor: (o) => {
        t.push(o), s ?? (s = df(n));
        const l = hf(e, s);
        return s.add(l), l;
      },
      setAnchors: () => {
        for (const o of t) {
          const l = r.get(o);
          if (typeof l == "object" && l.anchor && (dn(l.node) || En(l.node))) l.node.anchor = l.anchor;
          else {
            const u = new Error("Failed to resolve repeated object (this should not happen)");
            throw u.source = o, u;
          }
        }
      },
      sourceObjects: r
    };
  }
  function Rs(n, e, t, r) {
    if (r && typeof r == "object") if (Array.isArray(r)) for (let s = 0, o = r.length; s < o; ++s) {
      const l = r[s], u = Rs(n, r, String(s), l);
      u === void 0 ? delete r[s] : u !== l && (r[s] = u);
    }
    else if (r instanceof Map) for (const s of Array.from(r.keys())) {
      const o = r.get(s), l = Rs(n, r, s, o);
      l === void 0 ? r.delete(s) : l !== o && r.set(s, l);
    }
    else if (r instanceof Set) for (const s of Array.from(r)) {
      const o = Rs(n, r, s, s);
      o === void 0 ? r.delete(s) : o !== s && (r.delete(s), r.add(o));
    }
    else for (const [s, o] of Object.entries(r)) {
      const l = Rs(n, r, s, o);
      l === void 0 ? delete r[s] : l !== o && (r[s] = l);
    }
    return n.call(e, t, r);
  }
  function hr(n, e, t) {
    if (Array.isArray(n)) return n.map((r, s) => hr(r, String(s), t));
    if (n && typeof n.toJSON == "function") {
      if (!t || !cf(n)) return n.toJSON(e, t);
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
  class Gc {
    constructor(e) {
      Object.defineProperty(this, pr, {
        value: e
      });
    }
    clone() {
      const e = Object.create(Object.getPrototypeOf(this), Object.getOwnPropertyDescriptors(this));
      return this.range && (e.range = this.range.slice()), e;
    }
    toJS(e, { mapAsMap: t, maxAliasCount: r, onAnchor: s, reviver: o } = {}) {
      if (!$i(e)) throw new TypeError("A document argument is required");
      const l = {
        anchors: /* @__PURE__ */ new Map(),
        doc: e,
        keep: true,
        mapAsMap: t === true,
        mapKeyWarned: false,
        maxAliasCount: typeof r == "number" ? r : 100
      }, u = hr(this, "", l);
      if (typeof s == "function") for (const { count: d, res: f } of l.anchors.values()) s(f, d);
      return typeof o == "function" ? Rs(o, {
        "": u
      }, "", u) : u;
    }
  }
  class Xc extends Gc {
    constructor(e) {
      super(Yc), this.source = e, Object.defineProperty(this, "tag", {
        set() {
          throw new Error("Alias nodes cannot have tags");
        }
      });
    }
    resolve(e, t) {
      if ((t == null ? void 0 : t.maxAliasCount) === 0) throw new ReferenceError("Alias resolution is disabled");
      let r;
      (t == null ? void 0 : t.aliasResolveCache) ? r = t.aliasResolveCache : (r = [], Gs(e, {
        Node: (o, l) => {
          (Ys(l) || cf(l)) && r.push(l);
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
      if (u || (hr(l, null, t), u = r.get(l)), (u == null ? void 0 : u.res) === void 0) {
        const d = "This should not happen: Alias anchor was not resolved?";
        throw new ReferenceError(d);
      }
      if (o >= 0 && (u.count += 1, u.aliasCount === 0 && (u.aliasCount = Eo(s, l, r)), u.count * u.aliasCount > o)) {
        const d = "Excessive alias count indicates a resource exhaustion attack";
        throw new ReferenceError(d);
      }
      return u.res;
    }
    toString(e, t, r) {
      const s = `*${this.source}`;
      if (e) {
        if (uf(this.source), e.options.verifyAliasOrder && !e.anchors.has(this.source)) {
          const o = `Unresolved alias (the anchor must be set before the alias): ${this.source}`;
          throw new Error(o);
        }
        if (e.implicitKey) return `${s} `;
      }
      return s;
    }
  }
  function Eo(n, e, t) {
    if (Ys(e)) {
      const r = e.resolve(n), s = t && r && t.get(r);
      return s ? s.count * s.aliasCount : 0;
    } else if (En(e)) {
      let r = 0;
      for (const s of e.items) {
        const o = Eo(n, s, t);
        o > r && (r = o);
      }
      return r;
    } else if (Mn(e)) {
      const r = Eo(n, e.key, t), s = Eo(n, e.value, t);
      return Math.max(r, s);
    }
    return 1;
  }
  const ff = (n) => !n || typeof n != "function" && typeof n != "object";
  class mt extends Gc {
    constructor(e) {
      super(Pr), this.value = e;
    }
    toJSON(e, t) {
      return (t == null ? void 0 : t.keep) ? this.value : hr(this.value, e, t);
    }
    toString() {
      return String(this.value);
    }
  }
  mt.BLOCK_FOLDED = "BLOCK_FOLDED";
  mt.BLOCK_LITERAL = "BLOCK_LITERAL";
  mt.PLAIN = "PLAIN";
  mt.QUOTE_DOUBLE = "QUOTE_DOUBLE";
  mt.QUOTE_SINGLE = "QUOTE_SINGLE";
  const t1 = "tag:yaml.org,2002:";
  function n1(n, e, t) {
    if (e) {
      const r = t.filter((o) => o.tag === e), s = r.find((o) => !o.format) ?? r[0];
      if (!s) throw new Error(`Tag ${e} not found`);
      return s;
    }
    return t.find((r) => {
      var _a;
      return ((_a = r.identify) == null ? void 0 : _a.call(r, n)) && !r.format;
    });
  }
  function Li(n, e, t) {
    var _a, _b2, _c2;
    if ($i(n) && (n = n.contents), An(n)) return n;
    if (Mn(n)) {
      const g = (_b2 = (_a = t.schema[Jr]).createNode) == null ? void 0 : _b2.call(_a, t.schema, null, t);
      return g.items.push(n), g;
    }
    (n instanceof String || n instanceof Number || n instanceof Boolean || typeof BigInt < "u" && n instanceof BigInt) && (n = n.valueOf());
    const { aliasDuplicateObjects: r, onAnchor: s, onTagObj: o, schema: l, sourceObjects: u } = t;
    let d;
    if (r && n && typeof n == "object") {
      if (d = u.get(n), d) return d.anchor ?? (d.anchor = s(n)), new Xc(d.anchor);
      d = {
        anchor: null,
        node: null
      }, u.set(n, d);
    }
    (e == null ? void 0 : e.startsWith("!!")) && (e = t1 + e.slice(2));
    let f = n1(n, e, l.tags);
    if (!f) {
      if (n && typeof n.toJSON == "function" && (n = n.toJSON()), !n || typeof n != "object") {
        const g = new mt(n);
        return d && (d.node = g), g;
      }
      f = n instanceof Map ? l[Jr] : Symbol.iterator in Object(n) ? l[qs] : l[Jr];
    }
    o && (o(f), delete t.onTagObj);
    const v = (f == null ? void 0 : f.createNode) ? f.createNode(t.schema, n, t) : typeof ((_c2 = f == null ? void 0 : f.nodeClass) == null ? void 0 : _c2.from) == "function" ? f.nodeClass.from(t.schema, n, t) : new mt(n);
    return e ? v.tag = e : f.default || (v.tag = f.tag), d && (d.node = v), v;
  }
  function Qo(n, e, t) {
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
    return Li(r, void 0, {
      aliasDuplicateObjects: false,
      keepUndefined: false,
      onAnchor: () => {
        throw new Error("This should not happen, please report a bug.");
      },
      schema: n,
      sourceObjects: /* @__PURE__ */ new Map()
    });
  }
  const ci = (n) => n == null || typeof n == "object" && !!n[Symbol.iterator]().next().done;
  class pf extends Gc {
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
      return e && (t.schema = e), t.items = t.items.map((r) => An(r) || Mn(r) ? r.clone(e) : r), this.range && (t.range = this.range.slice()), t;
    }
    addIn(e, t) {
      if (ci(e)) this.add(t);
      else {
        const [r, ...s] = e, o = this.get(r, true);
        if (En(o)) o.addIn(s, t);
        else if (o === void 0 && this.schema) this.set(r, Qo(this.schema, s, t));
        else throw new Error(`Expected YAML collection at ${r}. Remaining path: ${s}`);
      }
    }
    deleteIn(e) {
      const [t, ...r] = e;
      if (r.length === 0) return this.delete(t);
      const s = this.get(t, true);
      if (En(s)) return s.deleteIn(r);
      throw new Error(`Expected YAML collection at ${t}. Remaining path: ${r}`);
    }
    getIn(e, t) {
      const [r, ...s] = e, o = this.get(r, true);
      return s.length === 0 ? !t && dn(o) ? o.value : o : En(o) ? o.getIn(s, t) : void 0;
    }
    hasAllNullValues(e) {
      return this.items.every((t) => {
        if (!Mn(t)) return false;
        const r = t.value;
        return r == null || e && dn(r) && r.value == null && !r.commentBefore && !r.comment && !r.tag;
      });
    }
    hasIn(e) {
      const [t, ...r] = e;
      if (r.length === 0) return this.has(t);
      const s = this.get(t, true);
      return En(s) ? s.hasIn(r) : false;
    }
    setIn(e, t) {
      const [r, ...s] = e;
      if (s.length === 0) this.set(r, t);
      else {
        const o = this.get(r, true);
        if (En(o)) o.setIn(s, t);
        else if (o === void 0 && this.schema) this.set(r, Qo(this.schema, s, t));
        else throw new Error(`Expected YAML collection at ${r}. Remaining path: ${s}`);
      }
    }
  }
  const r1 = (n) => n.replace(/^(?!$)(?: $)?/gm, "#");
  function Ir(n, e) {
    return /^\n+$/.test(n) ? n.substring(1) : e ? n.replace(/^(?! *$)/gm, e) : n;
  }
  const hs = (n, e, t) => n.endsWith(`
`) ? Ir(t, e) : t.includes(`
`) ? `
` + Ir(t, e) : (n.endsWith(" ") ? "" : " ") + t, mf = "flow", lc = "block", Ao = "quoted";
  function la(n, e, t = "flow", { indentAtStart: r, lineWidth: s = 80, minContentWidth: o = 20, onFold: l, onOverflow: u } = {}) {
    if (!s || s < 0) return n;
    s < o && (o = 0);
    const d = Math.max(1 + o, 1 + s - e.length);
    if (n.length <= d) return n;
    const f = [], v = {};
    let g = s - e.length;
    typeof r == "number" && (r > s - Math.max(2, o) ? f.push(0) : g = s - r);
    let y, _, E = false, p = -1, A = -1, L = -1;
    t === lc && (p = xd(n, p, e.length), p !== -1 && (g = p + d));
    for (let B; B = n[p += 1]; ) {
      if (t === Ao && B === "\\") {
        switch (A = p, n[p + 1]) {
          case "x":
            p += 3;
            break;
          case "u":
            p += 5;
            break;
          case "U":
            p += 9;
            break;
          default:
            p += 1;
        }
        L = p;
      }
      if (B === `
`) t === lc && (p = xd(n, p, e.length)), g = p + e.length + d, y = void 0;
      else {
        if (B === " " && _ && _ !== " " && _ !== `
` && _ !== "	") {
          const P = n[p + 1];
          P && P !== " " && P !== `
` && P !== "	" && (y = p);
        }
        if (p >= g) if (y) f.push(y), g = y + d, y = void 0;
        else if (t === Ao) {
          for (; _ === " " || _ === "	"; ) _ = B, B = n[p += 1], E = true;
          const P = p > L + 1 ? p - 2 : A - 1;
          if (v[P]) return n;
          f.push(P), v[P] = true, g = P + d, y = void 0;
        } else E = true;
      }
      _ = B;
    }
    if (E && u && u(), f.length === 0) return n;
    l && l();
    let T = n.slice(0, f[0]);
    for (let B = 0; B < f.length; ++B) {
      const P = f[B], O = f[B + 1] || n.length;
      P === 0 ? T = `
${e}${n.slice(0, O)}` : (t === Ao && v[P] && (T += `${n[P]}\\`), T += `
${e}${n.slice(P + 1, O)}`);
    }
    return T;
  }
  function xd(n, e, t) {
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
  const ca = (n, e) => ({
    indentAtStart: e ? n.indent.length : n.indentAtStart,
    lineWidth: n.options.lineWidth,
    minContentWidth: n.options.minContentWidth
  }), ua = (n) => /^(%|---|\.\.\.)/m.test(n);
  function s1(n, e, t) {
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
    const { implicitKey: r } = e, s = e.options.doubleQuotedMinMultiLineLength, o = e.indent || (ua(n) ? "  " : "");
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
    return l = u ? l + t.slice(u) : t, r ? l : la(l, o, Ao, ca(e, false));
  }
  function cc(n, e) {
    if (e.options.singleQuote === false || e.implicitKey && n.includes(`
`) || /[ \t]\n|\n[ \t]/.test(n)) return _i(n, e);
    const t = e.indent || (ua(n) ? "  " : ""), r = "'" + n.replace(/'/g, "''").replace(/\n+/g, `$&
${t}`) + "'";
    return e.implicitKey ? r : la(r, t, mf, ca(e, false));
  }
  function Is(n, e) {
    const { singleQuote: t } = e.options;
    let r;
    if (t === false) r = _i;
    else {
      const s = n.includes('"'), o = n.includes("'");
      s && !o ? r = cc : o && !s ? r = _i : r = t ? cc : _i;
    }
    return r(n, e);
  }
  let uc;
  try {
    uc = new RegExp(`(^|(?<!
))
+(?!
|$)`, "g");
  } catch {
    uc = /\n+(?!\n|$)/g;
  }
  function Mo({ comment: n, type: e, value: t }, r, s, o) {
    const { blockQuote: l, commentString: u, lineWidth: d } = r.options;
    if (!l || /\n[\t ]+$/.test(t)) return Is(t, r);
    const f = r.indent || (r.forceBlockIndent || ua(t) ? "  " : ""), v = l === "literal" ? true : l === "folded" || e === mt.BLOCK_FOLDED ? false : e === mt.BLOCK_LITERAL ? true : !s1(t, d, f.length);
    if (!t) return v ? `|
` : `>
`;
    let g, y;
    for (y = t.length; y > 0; --y) {
      const O = t[y - 1];
      if (O !== `
` && O !== "	" && O !== " ") break;
    }
    let _ = t.substring(y);
    const E = _.indexOf(`
`);
    E === -1 ? g = "-" : t === _ || E !== _.length - 1 ? (g = "+", o && o()) : g = "", _ && (t = t.slice(0, -_.length), _[_.length - 1] === `
` && (_ = _.slice(0, -1)), _ = _.replace(uc, `$&${f}`));
    let p = false, A, L = -1;
    for (A = 0; A < t.length; ++A) {
      const O = t[A];
      if (O === " ") p = true;
      else if (O === `
`) L = A;
      else break;
    }
    let T = t.substring(0, L < A ? L + 1 : A);
    T && (t = t.substring(T.length), T = T.replace(/\n+/g, `$&${f}`));
    let P = (p ? f ? "2" : "1" : "") + g;
    if (n && (P += " " + u(n.replace(/ ?[\r\n]+/g, " ")), s && s()), !v) {
      const O = t.replace(/\n+/g, `
$&`).replace(/(?:^|\n)([\t ].*)(?:([\n\t ]*)\n(?![\n\t ]))?/g, "$1$2").replace(/\n+/g, `$&${f}`);
      let N = false;
      const G = ca(r, true);
      l !== "folded" && e !== mt.BLOCK_FOLDED && (G.onOverflow = () => {
        N = true;
      });
      const K = la(`${T}${O}${_}`, f, lc, G);
      if (!N) return `>${P}
${f}${K}`;
    }
    return t = t.replace(/\n+/g, `$&${f}`), `|${P}
${f}${T}${t}${_}`;
  }
  function i1(n, e, t, r) {
    const { type: s, value: o } = n, { actualString: l, implicitKey: u, indent: d, indentStep: f, inFlow: v } = e;
    if (u && o.includes(`
`) || v && /[[\]{},]/.test(o)) return Is(o, e);
    if (/^[\n\t ,[\]{}#&*!|>'"%@`]|^[?-]$|^[?-][ \t]|[\n:][ \t]|[ \t]\n|[\n\t ]#|[\n\t :]$/.test(o)) return u || v || !o.includes(`
`) ? Is(o, e) : Mo(n, e, t, r);
    if (!u && !v && s !== mt.PLAIN && o.includes(`
`)) return Mo(n, e, t, r);
    if (ua(o)) {
      if (d === "") return e.forceBlockIndent = true, Mo(n, e, t, r);
      if (u && d === f) return Is(o, e);
    }
    const g = o.replace(/\n+/g, `$&
${d}`);
    if (l) {
      const y = (p) => {
        var _a;
        return p.default && p.tag !== "tag:yaml.org,2002:str" && ((_a = p.test) == null ? void 0 : _a.test(g));
      }, { compat: _, tags: E } = e.doc.schema;
      if (E.some(y) || (_ == null ? void 0 : _.some(y))) return Is(o, e);
    }
    return u ? g : la(g, d, mf, ca(e, false));
  }
  function Kc(n, e, t, r) {
    const { implicitKey: s, inFlow: o } = e, l = typeof n.value == "string" ? n : Object.assign({}, n, {
      value: String(n.value)
    });
    let { type: u } = n;
    u !== mt.QUOTE_DOUBLE && /[\x00-\x08\x0b-\x1f\x7f-\x9f\u{D800}-\u{DFFF}]/u.test(l.value) && (u = mt.QUOTE_DOUBLE);
    const d = (v) => {
      switch (v) {
        case mt.BLOCK_FOLDED:
        case mt.BLOCK_LITERAL:
          return s || o ? Is(l.value, e) : Mo(l, e, t, r);
        case mt.QUOTE_DOUBLE:
          return _i(l.value, e);
        case mt.QUOTE_SINGLE:
          return cc(l.value, e);
        case mt.PLAIN:
          return i1(l, e, t, r);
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
  function vf(n, e) {
    const t = Object.assign({
      blockQuote: true,
      commentString: r1,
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
  function o1(n, e) {
    var _a;
    if (e.tag) {
      const s = n.filter((o) => o.tag === e.tag);
      if (s.length > 0) return s.find((o) => o.format === e.format) ?? s[0];
    }
    let t, r;
    if (dn(e)) {
      r = e.value;
      let s = n.filter((o) => {
        var _a2;
        return (_a2 = o.identify) == null ? void 0 : _a2.call(o, r);
      });
      if (s.length > 1) {
        const o = s.filter((l) => l.test);
        o.length > 0 && (s = o);
      }
      t = s.find((o) => o.format === e.format) ?? s.find((o) => !o.format);
    } else r = e, t = n.find((s) => s.nodeClass && r instanceof s.nodeClass);
    if (!t) {
      const s = ((_a = r == null ? void 0 : r.constructor) == null ? void 0 : _a.name) ?? (r === null ? "null" : typeof r);
      throw new Error(`Tag not resolved for ${s} value`);
    }
    return t;
  }
  function a1(n, e, { anchors: t, doc: r }) {
    if (!r.directives) return "";
    const s = [], o = (dn(n) || En(n)) && n.anchor;
    o && uf(o) && (t.add(o), s.push(`&${o}`));
    const l = n.tag ?? (e.default ? null : e.tag);
    return l && s.push(r.directives.tagString(l)), s.join(" ");
  }
  function zs(n, e, t, r) {
    var _a;
    if (Mn(n)) return n.toString(e, t, r);
    if (Ys(n)) {
      if (e.doc.directives) return n.toString(e);
      if ((_a = e.resolvedAliases) == null ? void 0 : _a.has(n)) throw new TypeError("Cannot stringify circular structure without alias nodes");
      e.resolvedAliases ? e.resolvedAliases.add(n) : e.resolvedAliases = /* @__PURE__ */ new Set([
        n
      ]), n = n.resolve(e.doc);
    }
    let s;
    const o = An(n) ? n : e.doc.createNode(n, {
      onTagObj: (d) => s = d
    });
    s ?? (s = o1(e.doc.schema.tags, o));
    const l = a1(o, s, e);
    l.length > 0 && (e.indentAtStart = (e.indentAtStart ?? 0) + l.length + 1);
    const u = typeof s.stringify == "function" ? s.stringify(o, e, t, r) : dn(o) ? Kc(o, e, t, r) : o.toString(e, t, r);
    return l ? dn(o) || u[0] === "{" || u[0] === "[" ? `${l} ${u}` : `${l}
${e.indent}${u}` : u;
  }
  function l1({ key: n, value: e }, t, r, s) {
    const { allNullValues: o, doc: l, indent: u, indentStep: d, options: { commentString: f, indentSeq: v, simpleKeys: g } } = t;
    let y = An(n) && n.comment || null;
    if (g) {
      if (y) throw new Error("With simple keys, key nodes cannot have comments");
      if (En(n) || !An(n) && typeof n == "object") {
        const G = "With simple keys, collection cannot be used as a key value";
        throw new Error(G);
      }
    }
    let _ = !g && (!n || y && e == null && !t.inFlow || En(n) || (dn(n) ? n.type === mt.BLOCK_FOLDED || n.type === mt.BLOCK_LITERAL : typeof n == "object"));
    t = Object.assign({}, t, {
      allNullValues: false,
      implicitKey: !_ && (g || !o),
      indent: u + d
    });
    let E = false, p = false, A = zs(n, t, () => E = true, () => p = true);
    if (!_ && !t.inFlow && A.length > 1024) {
      if (g) throw new Error("With simple keys, single line scalar must not span more than 1024 characters");
      _ = true;
    }
    if (t.inFlow) {
      if (o || e == null) return E && r && r(), A === "" ? "?" : _ ? `? ${A}` : A;
    } else if (o && !g || e == null && _) return A = `? ${A}`, y && !E ? A += hs(A, t.indent, f(y)) : p && s && s(), A;
    E && (y = null), _ ? (y && (A += hs(A, t.indent, f(y))), A = `? ${A}
${u}:`) : (A = `${A}:`, y && (A += hs(A, t.indent, f(y))));
    let L, T, B;
    An(e) ? (L = !!e.spaceBefore, T = e.commentBefore, B = e.comment) : (L = false, T = null, B = null, e && typeof e == "object" && (e = l.createNode(e))), t.implicitKey = false, !_ && !y && dn(e) && (t.indentAtStart = A.length + 1), p = false, !v && d.length >= 2 && !t.inFlow && !_ && Ui(e) && !e.flow && !e.tag && !e.anchor && (t.indent = t.indent.substring(2));
    let P = false;
    const O = zs(e, t, () => P = true, () => p = true);
    let N = " ";
    if (y || L || T) {
      if (N = L ? `
` : "", T) {
        const G = f(T);
        N += `
${Ir(G, t.indent)}`;
      }
      O === "" && !t.inFlow ? N === `
` && B && (N = `

`) : N += `
${t.indent}`;
    } else if (!_ && En(e)) {
      const G = O[0], K = O.indexOf(`
`), ke = K !== -1, Se = t.inFlow ?? e.flow ?? e.items.length === 0;
      if (ke || !Se) {
        let Ee = false;
        if (ke && (G === "&" || G === "!")) {
          let he = O.indexOf(" ");
          G === "&" && he !== -1 && he < K && O[he + 1] === "!" && (he = O.indexOf(" ", he + 1)), (he === -1 || K < he) && (Ee = true);
        }
        Ee || (N = `
${t.indent}`);
      }
    } else (O === "" || O[0] === `
`) && (N = "");
    return A += N + O, t.inFlow ? P && r && r() : B && !P ? A += hs(A, t.indent, f(B)) : p && s && s(), A;
  }
  function gf(n, e) {
    (n === "debug" || n === "warn") && console.warn(e);
  }
  const ao = "<<", Br = {
    identify: (n) => n === ao || typeof n == "symbol" && n.description === ao,
    default: "key",
    tag: "tag:yaml.org,2002:merge",
    test: /^<<$/,
    resolve: () => Object.assign(new mt(Symbol(ao)), {
      addToJSMap: yf
    }),
    stringify: () => ao
  }, c1 = (n, e) => (Br.identify(e) || dn(e) && (!e.type || e.type === mt.PLAIN) && Br.identify(e.value)) && (n == null ? void 0 : n.doc.schema.tags.some((t) => t.tag === Br.tag && t.default));
  function yf(n, e, t) {
    const r = bf(n, t);
    if (Ui(r)) for (const s of r.items) il(n, e, s);
    else if (Array.isArray(r)) for (const s of r) il(n, e, s);
    else il(n, e, r);
  }
  function il(n, e, t) {
    const r = bf(n, t);
    if (!Bi(r)) throw new Error("Merge sources must be maps or map aliases");
    const s = r.toJSON(null, n, Map);
    for (const [o, l] of s) e instanceof Map ? e.has(o) || e.set(o, l) : e instanceof Set ? e.add(o) : Object.prototype.hasOwnProperty.call(e, o) || Object.defineProperty(e, o, {
      value: l,
      writable: true,
      enumerable: true,
      configurable: true
    });
    return e;
  }
  function bf(n, e) {
    return n && Ys(e) ? e.resolve(n.doc, n) : e;
  }
  function wf(n, e, { key: t, value: r }) {
    if (An(t) && t.addToJSMap) t.addToJSMap(n, e, r);
    else if (c1(n, t)) yf(n, e, r);
    else {
      const s = hr(t, "", n);
      if (e instanceof Map) e.set(s, hr(r, s, n));
      else if (e instanceof Set) e.add(s);
      else {
        const o = u1(t, s, n), l = hr(r, o, n);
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
  function u1(n, e, t) {
    if (e === null) return "";
    if (typeof e != "object") return String(e);
    if (An(n) && (t == null ? void 0 : t.doc)) {
      const r = vf(t.doc, {});
      r.anchors = /* @__PURE__ */ new Set();
      for (const o of t.anchors.keys()) r.anchors.add(o.anchor);
      r.inFlow = true, r.inStringifyKey = true;
      const s = n.toString(r);
      if (!t.mapKeyWarned) {
        let o = JSON.stringify(s);
        o.length > 40 && (o = o.substring(0, 36) + '..."'), gf(t.doc.options.logLevel, `Keys with collection values will be stringified due to JS Object restrictions: ${o}. Set mapAsMap: true to use object keys.`), t.mapKeyWarned = true;
      }
      return s;
    }
    return JSON.stringify(e);
  }
  function Jc(n, e, t) {
    const r = Li(n, void 0, t), s = Li(e, void 0, t);
    return new Gn(r, s);
  }
  class Gn {
    constructor(e, t = null) {
      Object.defineProperty(this, pr, {
        value: lf
      }), this.key = e, this.value = t;
    }
    clone(e) {
      let { key: t, value: r } = this;
      return An(t) && (t = t.clone(e)), An(r) && (r = r.clone(e)), new Gn(t, r);
    }
    toJSON(e, t) {
      const r = (t == null ? void 0 : t.mapAsMap) ? /* @__PURE__ */ new Map() : {};
      return wf(t, r, this);
    }
    toString(e, t, r) {
      return (e == null ? void 0 : e.doc) ? l1(this, e, t, r) : JSON.stringify(this);
    }
  }
  function kf(n, e, t) {
    return (e.inFlow ?? n.flow ? h1 : d1)(n, e, t);
  }
  function d1({ comment: n, items: e }, t, { blockItemPrefix: r, flowChars: s, itemIndent: o, onChompKeep: l, onComment: u }) {
    const { indent: d, options: { commentString: f } } = t, v = Object.assign({}, t, {
      indent: o,
      type: null
    });
    let g = false;
    const y = [];
    for (let E = 0; E < e.length; ++E) {
      const p = e[E];
      let A = null;
      if (An(p)) !g && p.spaceBefore && y.push(""), Zo(t, y, p.commentBefore, g), p.comment && (A = p.comment);
      else if (Mn(p)) {
        const T = An(p.key) ? p.key : null;
        T && (!g && T.spaceBefore && y.push(""), Zo(t, y, T.commentBefore, g));
      }
      g = false;
      let L = zs(p, v, () => A = null, () => g = true);
      A && (L += hs(L, o, f(A))), g && A && (g = false), y.push(r + L);
    }
    let _;
    if (y.length === 0) _ = s.start + s.end;
    else {
      _ = y[0];
      for (let E = 1; E < y.length; ++E) {
        const p = y[E];
        _ += p ? `
${d}${p}` : `
`;
      }
    }
    return n ? (_ += `
` + Ir(f(n), d), u && u()) : g && l && l(), _;
  }
  function h1({ items: n }, e, { flowChars: t, itemIndent: r }) {
    const { indent: s, indentStep: o, flowCollectionPadding: l, options: { commentString: u } } = e;
    r += o;
    const d = Object.assign({}, e, {
      indent: r,
      inFlow: true,
      type: null
    });
    let f = false, v = 0;
    const g = [];
    for (let E = 0; E < n.length; ++E) {
      const p = n[E];
      let A = null;
      if (An(p)) p.spaceBefore && g.push(""), Zo(e, g, p.commentBefore, false), p.comment && (A = p.comment);
      else if (Mn(p)) {
        const T = An(p.key) ? p.key : null;
        T && (T.spaceBefore && g.push(""), Zo(e, g, T.commentBefore, false), T.comment && (f = true));
        const B = An(p.value) ? p.value : null;
        B ? (B.comment && (A = B.comment), B.commentBefore && (f = true)) : p.value == null && (T == null ? void 0 : T.comment) && (A = T.comment);
      }
      A && (f = true);
      let L = zs(p, d, () => A = null);
      f || (f = g.length > v || L.includes(`
`)), E < n.length - 1 ? L += "," : e.options.trailingComma && (e.options.lineWidth > 0 && (f || (f = g.reduce((T, B) => T + B.length + 2, 2) + (L.length + 2) > e.options.lineWidth)), f && (L += ",")), A && (L += hs(L, r, u(A))), g.push(L), v = g.length;
    }
    const { start: y, end: _ } = t;
    if (g.length === 0) return y + _;
    if (!f) {
      const E = g.reduce((p, A) => p + A.length + 2, 2);
      f = e.options.lineWidth > 0 && E > e.options.lineWidth;
    }
    if (f) {
      let E = y;
      for (const p of g) E += p ? `
${o}${s}${p}` : `
`;
      return `${E}
${s}${_}`;
    } else return `${y}${l}${g.join(" ")}${l}${_}`;
  }
  function Zo({ indent: n, options: { commentString: e } }, t, r, s) {
    if (r && s && (r = r.replace(/^\n+/, "")), r) {
      const o = Ir(e(r), n);
      t.push(o.trimStart());
    }
  }
  function fs(n, e) {
    const t = dn(e) ? e.value : e;
    for (const r of n) if (Mn(r) && (r.key === e || r.key === t || dn(r.key) && r.key.value === t)) return r;
  }
  class dr extends pf {
    static get tagName() {
      return "tag:yaml.org,2002:map";
    }
    constructor(e) {
      super(Jr, e), this.items = [];
    }
    static from(e, t, r) {
      const { keepUndefined: s, replacer: o } = r, l = new this(e), u = (d, f) => {
        if (typeof o == "function") f = o.call(t, d, f);
        else if (Array.isArray(o) && !o.includes(d)) return;
        (f !== void 0 || s) && l.items.push(Jc(d, f, r));
      };
      if (t instanceof Map) for (const [d, f] of t) u(d, f);
      else if (t && typeof t == "object") for (const d of Object.keys(t)) u(d, t[d]);
      return typeof e.sortMapEntries == "function" && l.items.sort(e.sortMapEntries), l;
    }
    add(e, t) {
      var _a;
      let r;
      Mn(e) ? r = e : !e || typeof e != "object" || !("key" in e) ? r = new Gn(e, e == null ? void 0 : e.value) : r = new Gn(e.key, e.value);
      const s = fs(this.items, r.key), o = (_a = this.schema) == null ? void 0 : _a.sortMapEntries;
      if (s) {
        if (!t) throw new Error(`Key ${r.key} already set`);
        dn(s.value) && ff(r.value) ? s.value.value = r.value : s.value = r.value;
      } else if (o) {
        const l = this.items.findIndex((u) => o(r, u) < 0);
        l === -1 ? this.items.push(r) : this.items.splice(l, 0, r);
      } else this.items.push(r);
    }
    delete(e) {
      const t = fs(this.items, e);
      return t ? this.items.splice(this.items.indexOf(t), 1).length > 0 : false;
    }
    get(e, t) {
      var _a;
      const s = (_a = fs(this.items, e)) == null ? void 0 : _a.value;
      return (!t && dn(s) ? s.value : s) ?? void 0;
    }
    has(e) {
      return !!fs(this.items, e);
    }
    set(e, t) {
      this.add(new Gn(e, t), true);
    }
    toJSON(e, t, r) {
      const s = r ? new r() : (t == null ? void 0 : t.mapAsMap) ? /* @__PURE__ */ new Map() : {};
      (t == null ? void 0 : t.onCreate) && t.onCreate(s);
      for (const o of this.items) wf(t, s, o);
      return s;
    }
    toString(e, t, r) {
      if (!e) return JSON.stringify(this);
      for (const s of this.items) if (!Mn(s)) throw new Error(`Map items must all be pairs; found ${JSON.stringify(s)} instead`);
      return !e.allNullValues && this.hasAllNullValues(false) && (e = Object.assign({}, e, {
        allNullValues: true
      })), kf(this, e, {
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
  const Xs = {
    collection: "map",
    default: true,
    nodeClass: dr,
    tag: "tag:yaml.org,2002:map",
    resolve(n, e) {
      return Bi(n) || e("Expected a mapping for this tag"), n;
    },
    createNode: (n, e, t) => dr.from(n, e, t)
  };
  class ys extends pf {
    static get tagName() {
      return "tag:yaml.org,2002:seq";
    }
    constructor(e) {
      super(qs, e), this.items = [];
    }
    add(e) {
      this.items.push(e);
    }
    delete(e) {
      const t = lo(e);
      return typeof t != "number" ? false : this.items.splice(t, 1).length > 0;
    }
    get(e, t) {
      const r = lo(e);
      if (typeof r != "number") return;
      const s = this.items[r];
      return !t && dn(s) ? s.value : s;
    }
    has(e) {
      const t = lo(e);
      return typeof t == "number" && t < this.items.length;
    }
    set(e, t) {
      const r = lo(e);
      if (typeof r != "number") throw new Error(`Expected a valid index, not ${e}.`);
      const s = this.items[r];
      dn(s) && ff(t) ? s.value = t : this.items[r] = t;
    }
    toJSON(e, t) {
      const r = [];
      (t == null ? void 0 : t.onCreate) && t.onCreate(r);
      let s = 0;
      for (const o of this.items) r.push(hr(o, String(s++), t));
      return r;
    }
    toString(e, t, r) {
      return e ? kf(this, e, {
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
          o.items.push(Li(u, void 0, r));
        }
      }
      return o;
    }
  }
  function lo(n) {
    let e = dn(n) ? n.value : n;
    return e && typeof e == "string" && (e = Number(e)), typeof e == "number" && Number.isInteger(e) && e >= 0 ? e : null;
  }
  const Ks = {
    collection: "seq",
    default: true,
    nodeClass: ys,
    tag: "tag:yaml.org,2002:seq",
    resolve(n, e) {
      return Ui(n) || e("Expected a sequence for this tag"), n;
    },
    createNode: (n, e, t) => ys.from(n, e, t)
  }, da = {
    identify: (n) => typeof n == "string",
    default: true,
    tag: "tag:yaml.org,2002:str",
    resolve: (n) => n,
    stringify(n, e, t, r) {
      return e = Object.assign({
        actualString: true
      }, e), Kc(n, e, t, r);
    }
  }, ha = {
    identify: (n) => n == null,
    createNode: () => new mt(null),
    default: true,
    tag: "tag:yaml.org,2002:null",
    test: /^(?:~|[Nn]ull|NULL)?$/,
    resolve: () => new mt(null),
    stringify: ({ source: n }, e) => typeof n == "string" && ha.test.test(n) ? n : e.options.nullStr
  }, Qc = {
    identify: (n) => typeof n == "boolean",
    default: true,
    tag: "tag:yaml.org,2002:bool",
    test: /^(?:[Tt]rue|TRUE|[Ff]alse|FALSE)$/,
    resolve: (n) => new mt(n[0] === "t" || n[0] === "T"),
    stringify({ source: n, value: e }, t) {
      if (n && Qc.test.test(n)) {
        const r = n[0] === "t" || n[0] === "T";
        if (e === r) return n;
      }
      return e ? t.options.trueStr : t.options.falseStr;
    }
  };
  function xr({ format: n, minFractionDigits: e, tag: t, value: r }) {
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
  const _f = {
    identify: (n) => typeof n == "number",
    default: true,
    tag: "tag:yaml.org,2002:float",
    test: /^(?:[-+]?\.(?:inf|Inf|INF)|\.nan|\.NaN|\.NAN)$/,
    resolve: (n) => n.slice(-3).toLowerCase() === "nan" ? NaN : n[0] === "-" ? Number.NEGATIVE_INFINITY : Number.POSITIVE_INFINITY,
    stringify: xr
  }, Sf = {
    identify: (n) => typeof n == "number",
    default: true,
    tag: "tag:yaml.org,2002:float",
    format: "EXP",
    test: /^[-+]?(?:\.[0-9]+|[0-9]+(?:\.[0-9]*)?)[eE][-+]?[0-9]+$/,
    resolve: (n) => parseFloat(n),
    stringify(n) {
      const e = Number(n.value);
      return isFinite(e) ? e.toExponential() : xr(n);
    }
  }, xf = {
    identify: (n) => typeof n == "number",
    default: true,
    tag: "tag:yaml.org,2002:float",
    test: /^[-+]?(?:\.[0-9]+|[0-9]+\.[0-9]*)$/,
    resolve(n) {
      const e = new mt(parseFloat(n)), t = n.indexOf(".");
      return t !== -1 && n[n.length - 1] === "0" && (e.minFractionDigits = n.length - t - 1), e;
    },
    stringify: xr
  }, fa = (n) => typeof n == "bigint" || Number.isInteger(n), Zc = (n, e, t, { intAsBigInt: r }) => r ? BigInt(n) : parseInt(n.substring(e), t);
  function Tf(n, e, t) {
    const { value: r } = n;
    return fa(r) && r >= 0 ? t + r.toString(e) : xr(n);
  }
  const Ef = {
    identify: (n) => fa(n) && n >= 0,
    default: true,
    tag: "tag:yaml.org,2002:int",
    format: "OCT",
    test: /^0o[0-7]+$/,
    resolve: (n, e, t) => Zc(n, 2, 8, t),
    stringify: (n) => Tf(n, 8, "0o")
  }, Af = {
    identify: fa,
    default: true,
    tag: "tag:yaml.org,2002:int",
    test: /^[-+]?[0-9]+$/,
    resolve: (n, e, t) => Zc(n, 0, 10, t),
    stringify: xr
  }, Mf = {
    identify: (n) => fa(n) && n >= 0,
    default: true,
    tag: "tag:yaml.org,2002:int",
    format: "HEX",
    test: /^0x[0-9a-fA-F]+$/,
    resolve: (n, e, t) => Zc(n, 2, 16, t),
    stringify: (n) => Tf(n, 16, "0x")
  }, f1 = [
    Xs,
    Ks,
    da,
    ha,
    Qc,
    Ef,
    Af,
    Mf,
    _f,
    Sf,
    xf
  ];
  function Td(n) {
    return typeof n == "bigint" || Number.isInteger(n);
  }
  const co = ({ value: n }) => JSON.stringify(n), p1 = [
    {
      identify: (n) => typeof n == "string",
      default: true,
      tag: "tag:yaml.org,2002:str",
      resolve: (n) => n,
      stringify: co
    },
    {
      identify: (n) => n == null,
      createNode: () => new mt(null),
      default: true,
      tag: "tag:yaml.org,2002:null",
      test: /^null$/,
      resolve: () => null,
      stringify: co
    },
    {
      identify: (n) => typeof n == "boolean",
      default: true,
      tag: "tag:yaml.org,2002:bool",
      test: /^true$|^false$/,
      resolve: (n) => n === "true",
      stringify: co
    },
    {
      identify: Td,
      default: true,
      tag: "tag:yaml.org,2002:int",
      test: /^-?(?:0|[1-9][0-9]*)$/,
      resolve: (n, e, { intAsBigInt: t }) => t ? BigInt(n) : parseInt(n, 10),
      stringify: ({ value: n }) => Td(n) ? n.toString() : JSON.stringify(n)
    },
    {
      identify: (n) => typeof n == "number",
      default: true,
      tag: "tag:yaml.org,2002:float",
      test: /^-?(?:0|[1-9][0-9]*)(?:\.[0-9]*)?(?:[eE][-+]?[0-9]+)?$/,
      resolve: (n) => parseFloat(n),
      stringify: co
    }
  ], m1 = {
    default: true,
    tag: "",
    test: /^/,
    resolve(n, e) {
      return e(`Unresolved plain scalar ${JSON.stringify(n)}`), n;
    }
  }, v1 = [
    Xs,
    Ks
  ].concat(p1, m1), eu = {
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
      if (e ?? (e = mt.BLOCK_LITERAL), e !== mt.QUOTE_DOUBLE) {
        const d = Math.max(r.options.lineWidth - r.indent.length, r.options.minContentWidth), f = Math.ceil(u.length / d), v = new Array(f);
        for (let g = 0, y = 0; g < f; ++g, y += d) v[g] = u.substr(y, d);
        u = v.join(e === mt.BLOCK_LITERAL ? `
` : " ");
      }
      return Kc({
        comment: n,
        type: e,
        value: u
      }, r, s, o);
    }
  };
  function Pf(n, e) {
    if (Ui(n)) for (let t = 0; t < n.items.length; ++t) {
      let r = n.items[t];
      if (!Mn(r)) {
        if (Bi(r)) {
          r.items.length > 1 && e("Each pair must have its own sequence indicator");
          const s = r.items[0] || new Gn(new mt(null));
          if (r.commentBefore && (s.key.commentBefore = s.key.commentBefore ? `${r.commentBefore}
${s.key.commentBefore}` : r.commentBefore), r.comment) {
            const o = s.value ?? s.key;
            o.comment = o.comment ? `${r.comment}
${o.comment}` : r.comment;
          }
          r = s;
        }
        n.items[t] = Mn(r) ? r : new Gn(r);
      }
    }
    else e("Expected a sequence for this tag");
    return n;
  }
  function Cf(n, e, t) {
    const { replacer: r } = t, s = new ys(n);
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
      s.items.push(Jc(u, d, t));
    }
    return s;
  }
  const tu = {
    collection: "seq",
    default: false,
    tag: "tag:yaml.org,2002:pairs",
    resolve: Pf,
    createNode: Cf
  };
  class Ds extends ys {
    constructor() {
      super(), this.add = dr.prototype.add.bind(this), this.delete = dr.prototype.delete.bind(this), this.get = dr.prototype.get.bind(this), this.has = dr.prototype.has.bind(this), this.set = dr.prototype.set.bind(this), this.tag = Ds.tag;
    }
    toJSON(e, t) {
      if (!t) return super.toJSON(e);
      const r = /* @__PURE__ */ new Map();
      (t == null ? void 0 : t.onCreate) && t.onCreate(r);
      for (const s of this.items) {
        let o, l;
        if (Mn(s) ? (o = hr(s.key, "", t), l = hr(s.value, o, t)) : o = hr(s, "", t), r.has(o)) throw new Error("Ordered maps must not include duplicate keys");
        r.set(o, l);
      }
      return r;
    }
    static from(e, t, r) {
      const s = Cf(e, t, r), o = new this();
      return o.items = s.items, o;
    }
  }
  Ds.tag = "tag:yaml.org,2002:omap";
  const nu = {
    collection: "seq",
    identify: (n) => n instanceof Map,
    nodeClass: Ds,
    default: false,
    tag: "tag:yaml.org,2002:omap",
    resolve(n, e) {
      const t = Pf(n, e), r = [];
      for (const { key: s } of t.items) dn(s) && (r.includes(s.value) ? e(`Ordered maps must not include duplicate keys: ${s.value}`) : r.push(s.value));
      return Object.assign(new Ds(), t);
    },
    createNode: (n, e, t) => Ds.from(n, e, t)
  };
  function Lf({ value: n, source: e }, t) {
    return e && (n ? Rf : If).test.test(e) ? e : n ? t.options.trueStr : t.options.falseStr;
  }
  const Rf = {
    identify: (n) => n === true,
    default: true,
    tag: "tag:yaml.org,2002:bool",
    test: /^(?:Y|y|[Yy]es|YES|[Tt]rue|TRUE|[Oo]n|ON)$/,
    resolve: () => new mt(true),
    stringify: Lf
  }, If = {
    identify: (n) => n === false,
    default: true,
    tag: "tag:yaml.org,2002:bool",
    test: /^(?:N|n|[Nn]o|NO|[Ff]alse|FALSE|[Oo]ff|OFF)$/,
    resolve: () => new mt(false),
    stringify: Lf
  }, g1 = {
    identify: (n) => typeof n == "number",
    default: true,
    tag: "tag:yaml.org,2002:float",
    test: /^(?:[-+]?\.(?:inf|Inf|INF)|\.nan|\.NaN|\.NAN)$/,
    resolve: (n) => n.slice(-3).toLowerCase() === "nan" ? NaN : n[0] === "-" ? Number.NEGATIVE_INFINITY : Number.POSITIVE_INFINITY,
    stringify: xr
  }, y1 = {
    identify: (n) => typeof n == "number",
    default: true,
    tag: "tag:yaml.org,2002:float",
    format: "EXP",
    test: /^[-+]?(?:[0-9][0-9_]*)?(?:\.[0-9_]*)?[eE][-+]?[0-9]+$/,
    resolve: (n) => parseFloat(n.replace(/_/g, "")),
    stringify(n) {
      const e = Number(n.value);
      return isFinite(e) ? e.toExponential() : xr(n);
    }
  }, b1 = {
    identify: (n) => typeof n == "number",
    default: true,
    tag: "tag:yaml.org,2002:float",
    test: /^[-+]?(?:[0-9][0-9_]*)?\.[0-9_]*$/,
    resolve(n) {
      const e = new mt(parseFloat(n.replace(/_/g, ""))), t = n.indexOf(".");
      if (t !== -1) {
        const r = n.substring(t + 1).replace(/_/g, "");
        r[r.length - 1] === "0" && (e.minFractionDigits = r.length);
      }
      return e;
    },
    stringify: xr
  }, Wi = (n) => typeof n == "bigint" || Number.isInteger(n);
  function pa(n, e, t, { intAsBigInt: r }) {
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
  function ru(n, e, t) {
    const { value: r } = n;
    if (Wi(r)) {
      const s = r.toString(e);
      return r < 0 ? "-" + t + s.substr(1) : t + s;
    }
    return xr(n);
  }
  const w1 = {
    identify: Wi,
    default: true,
    tag: "tag:yaml.org,2002:int",
    format: "BIN",
    test: /^[-+]?0b[0-1_]+$/,
    resolve: (n, e, t) => pa(n, 2, 2, t),
    stringify: (n) => ru(n, 2, "0b")
  }, k1 = {
    identify: Wi,
    default: true,
    tag: "tag:yaml.org,2002:int",
    format: "OCT",
    test: /^[-+]?0[0-7_]+$/,
    resolve: (n, e, t) => pa(n, 1, 8, t),
    stringify: (n) => ru(n, 8, "0")
  }, _1 = {
    identify: Wi,
    default: true,
    tag: "tag:yaml.org,2002:int",
    test: /^[-+]?[0-9][0-9_]*$/,
    resolve: (n, e, t) => pa(n, 0, 10, t),
    stringify: xr
  }, S1 = {
    identify: Wi,
    default: true,
    tag: "tag:yaml.org,2002:int",
    format: "HEX",
    test: /^[-+]?0x[0-9a-fA-F_]+$/,
    resolve: (n, e, t) => pa(n, 2, 16, t),
    stringify: (n) => ru(n, 16, "0x")
  };
  class Ns extends dr {
    constructor(e) {
      super(e), this.tag = Ns.tag;
    }
    add(e) {
      let t;
      Mn(e) ? t = e : e && typeof e == "object" && "key" in e && "value" in e && e.value === null ? t = new Gn(e.key, null) : t = new Gn(e, null), fs(this.items, t.key) || this.items.push(t);
    }
    get(e, t) {
      const r = fs(this.items, e);
      return !t && Mn(r) ? dn(r.key) ? r.key.value : r.key : r;
    }
    set(e, t) {
      if (typeof t != "boolean") throw new Error(`Expected boolean value for set(key, value) in a YAML set, not ${typeof t}`);
      const r = fs(this.items, e);
      r && !t ? this.items.splice(this.items.indexOf(r), 1) : !r && t && this.items.push(new Gn(e));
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
      if (t && Symbol.iterator in Object(t)) for (let l of t) typeof s == "function" && (l = s.call(t, l, l)), o.items.push(Jc(l, null, r));
      return o;
    }
  }
  Ns.tag = "tag:yaml.org,2002:set";
  const su = {
    collection: "map",
    identify: (n) => n instanceof Set,
    nodeClass: Ns,
    default: false,
    tag: "tag:yaml.org,2002:set",
    createNode: (n, e, t) => Ns.from(n, e, t),
    resolve(n, e) {
      if (Bi(n)) {
        if (n.hasAllNullValues(true)) return Object.assign(new Ns(), n);
        e("Set items must all have null values");
      } else e("Expected a mapping for this tag");
      return n;
    }
  };
  function iu(n, e) {
    const t = n[0], r = t === "-" || t === "+" ? n.substring(1) : n, s = (l) => e ? BigInt(l) : Number(l), o = r.replace(/_/g, "").split(":").reduce((l, u) => l * s(60) + s(u), s(0));
    return t === "-" ? s(-1) * o : o;
  }
  function Of(n) {
    let { value: e } = n, t = (l) => l;
    if (typeof e == "bigint") t = (l) => BigInt(l);
    else if (isNaN(e) || !isFinite(e)) return xr(n);
    let r = "";
    e < 0 && (r = "-", e *= t(-1));
    const s = t(60), o = [
      e % s
    ];
    return e < 60 ? o.unshift(0) : (e = (e - o[0]) / s, o.unshift(e % s), e >= 60 && (e = (e - o[0]) / s, o.unshift(e))), r + o.map((l) => String(l).padStart(2, "0")).join(":").replace(/000000\d*$/, "");
  }
  const Ff = {
    identify: (n) => typeof n == "bigint" || Number.isInteger(n),
    default: true,
    tag: "tag:yaml.org,2002:int",
    format: "TIME",
    test: /^[-+]?[0-9][0-9_]*(?::[0-5]?[0-9])+$/,
    resolve: (n, e, { intAsBigInt: t }) => iu(n, t),
    stringify: Of
  }, Df = {
    identify: (n) => typeof n == "number",
    default: true,
    tag: "tag:yaml.org,2002:float",
    format: "TIME",
    test: /^[-+]?[0-9][0-9_]*(?::[0-5]?[0-9])+\.[0-9_]*$/,
    resolve: (n) => iu(n, false),
    stringify: Of
  }, ma = {
    identify: (n) => n instanceof Date,
    default: true,
    tag: "tag:yaml.org,2002:timestamp",
    test: RegExp("^([0-9]{4})-([0-9]{1,2})-([0-9]{1,2})(?:(?:t|T|[ \\t]+)([0-9]{1,2}):([0-9]{1,2}):([0-9]{1,2}(\\.[0-9]+)?)(?:[ \\t]*(Z|[-+][012]?[0-9](?::[0-9]{2})?))?)?$"),
    resolve(n) {
      const e = n.match(ma.test);
      if (!e) throw new Error("!!timestamp expects a date, starting with yyyy-mm-dd");
      const [, t, r, s, o, l, u] = e.map(Number), d = e[7] ? Number((e[7] + "00").substr(1, 3)) : 0;
      let f = Date.UTC(t, r - 1, s, o || 0, l || 0, u || 0, d);
      const v = e[8];
      if (v && v !== "Z") {
        let g = iu(v, false);
        Math.abs(g) < 30 && (g *= 60), f -= 6e4 * g;
      }
      return new Date(f);
    },
    stringify: ({ value: n }) => (n == null ? void 0 : n.toISOString().replace(/(T00:00:00)?\.000Z$/, "")) ?? ""
  }, Ed = [
    Xs,
    Ks,
    da,
    ha,
    Rf,
    If,
    w1,
    k1,
    _1,
    S1,
    g1,
    y1,
    b1,
    eu,
    Br,
    nu,
    tu,
    su,
    Ff,
    Df,
    ma
  ], Ad = /* @__PURE__ */ new Map([
    [
      "core",
      f1
    ],
    [
      "failsafe",
      [
        Xs,
        Ks,
        da
      ]
    ],
    [
      "json",
      v1
    ],
    [
      "yaml11",
      Ed
    ],
    [
      "yaml-1.1",
      Ed
    ]
  ]), Md = {
    binary: eu,
    bool: Qc,
    float: xf,
    floatExp: Sf,
    floatNaN: _f,
    floatTime: Df,
    int: Af,
    intHex: Mf,
    intOct: Ef,
    intTime: Ff,
    map: Xs,
    merge: Br,
    null: ha,
    omap: nu,
    pairs: tu,
    seq: Ks,
    set: su,
    timestamp: ma
  }, x1 = {
    "tag:yaml.org,2002:binary": eu,
    "tag:yaml.org,2002:merge": Br,
    "tag:yaml.org,2002:omap": nu,
    "tag:yaml.org,2002:pairs": tu,
    "tag:yaml.org,2002:set": su,
    "tag:yaml.org,2002:timestamp": ma
  };
  function ol(n, e, t) {
    const r = Ad.get(e);
    if (r && !n) return t && !r.includes(Br) ? r.concat(Br) : r.slice();
    let s = r;
    if (!s) if (Array.isArray(n)) s = [];
    else {
      const o = Array.from(Ad.keys()).filter((l) => l !== "yaml11").map((l) => JSON.stringify(l)).join(", ");
      throw new Error(`Unknown schema "${e}"; use one of ${o} or define customTags array`);
    }
    if (Array.isArray(n)) for (const o of n) s = s.concat(o);
    else typeof n == "function" && (s = n(s.slice()));
    return t && (s = s.concat(Br)), s.reduce((o, l) => {
      const u = typeof l == "string" ? Md[l] : l;
      if (!u) {
        const d = JSON.stringify(l), f = Object.keys(Md).map((v) => JSON.stringify(v)).join(", ");
        throw new Error(`Unknown custom tag ${d}; use one of ${f}`);
      }
      return o.includes(u) || o.push(u), o;
    }, []);
  }
  const T1 = (n, e) => n.key < e.key ? -1 : n.key > e.key ? 1 : 0;
  class ou {
    constructor({ compat: e, customTags: t, merge: r, resolveKnownTags: s, schema: o, sortMapEntries: l, toStringDefaults: u }) {
      this.compat = Array.isArray(e) ? ol(e, "compat") : e ? ol(null, e) : null, this.name = typeof o == "string" && o || "core", this.knownTags = s ? x1 : {}, this.tags = ol(t, this.name, r), this.toStringOptions = u ?? null, Object.defineProperty(this, Jr, {
        value: Xs
      }), Object.defineProperty(this, Pr, {
        value: da
      }), Object.defineProperty(this, qs, {
        value: Ks
      }), this.sortMapEntries = typeof l == "function" ? l : l === true ? T1 : null;
    }
    clone() {
      const e = Object.create(ou.prototype, Object.getOwnPropertyDescriptors(this));
      return e.tags = this.tags.slice(), e;
    }
  }
  function E1(n, e) {
    var _a;
    const t = [];
    let r = e.directives === true;
    if (e.directives !== false && n.directives) {
      const d = n.directives.toString(n);
      d ? (t.push(d), r = true) : n.directives.docStart && (r = true);
    }
    r && t.push("---");
    const s = vf(n, e), { commentString: o } = s.options;
    if (n.commentBefore) {
      t.length !== 1 && t.unshift("");
      const d = o(n.commentBefore);
      t.unshift(Ir(d, ""));
    }
    let l = false, u = null;
    if (n.contents) {
      if (An(n.contents)) {
        if (n.contents.spaceBefore && r && t.push(""), n.contents.commentBefore) {
          const v = o(n.contents.commentBefore);
          t.push(Ir(v, ""));
        }
        s.forceBlockIndent = !!n.comment, u = n.contents.comment;
      }
      const d = u ? void 0 : () => l = true;
      let f = zs(n.contents, s, () => u = null, d);
      u && (f += hs(f, "", o(u))), (f[0] === "|" || f[0] === ">") && t[t.length - 1] === "---" ? t[t.length - 1] = `--- ${f}` : t.push(f);
    } else t.push(zs(n.contents, s));
    if ((_a = n.directives) == null ? void 0 : _a.docEnd) if (n.comment) {
      const d = o(n.comment);
      d.includes(`
`) ? (t.push("..."), t.push(Ir(d, ""))) : t.push(`... ${d}`);
    } else t.push("...");
    else {
      let d = n.comment;
      d && l && (d = d.replace(/^\n+/, "")), d && ((!l || u) && t[t.length - 1] !== "" && t.push(""), t.push(Ir(o(d), "")));
    }
    return t.join(`
`) + `
`;
  }
  class zi {
    constructor(e, t, r) {
      this.commentBefore = null, this.comment = null, this.errors = [], this.warnings = [], Object.defineProperty(this, pr, {
        value: ac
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
      (r == null ? void 0 : r._directives) ? (this.directives = r._directives.atDocument(), this.directives.yaml.explicit && (l = this.directives.yaml.version)) : this.directives = new qn({
        version: l
      }), this.setSchema(l, r), this.contents = e === void 0 ? null : this.createNode(e, s, r);
    }
    clone() {
      const e = Object.create(zi.prototype, {
        [pr]: {
          value: ac
        }
      });
      return e.commentBefore = this.commentBefore, e.comment = this.comment, e.errors = this.errors.slice(), e.warnings = this.warnings.slice(), e.options = Object.assign({}, this.options), this.directives && (e.directives = this.directives.clone()), e.schema = this.schema.clone(), e.contents = An(this.contents) ? this.contents.clone(e.schema) : this.contents, this.range && (e.range = this.range.slice()), e;
    }
    add(e) {
      Ts(this.contents) && this.contents.add(e);
    }
    addIn(e, t) {
      Ts(this.contents) && this.contents.addIn(e, t);
    }
    createAlias(e, t) {
      if (!e.anchor) {
        const r = df(this);
        e.anchor = !t || r.has(t) ? hf(t || "a", r) : t;
      }
      return new Xc(e.anchor);
    }
    createNode(e, t, r) {
      let s;
      if (typeof t == "function") e = t.call({
        "": e
      }, "", e), s = t;
      else if (Array.isArray(t)) {
        const A = (T) => typeof T == "number" || T instanceof String || T instanceof Number, L = t.filter(A).map(String);
        L.length > 0 && (t = t.concat(L)), s = t;
      } else r === void 0 && t && (r = t, t = void 0);
      const { aliasDuplicateObjects: o, anchorPrefix: l, flow: u, keepUndefined: d, onTagObj: f, tag: v } = r ?? {}, { onAnchor: g, setAnchors: y, sourceObjects: _ } = e1(this, l || "a"), E = {
        aliasDuplicateObjects: o ?? true,
        keepUndefined: d ?? false,
        onAnchor: g,
        onTagObj: f,
        replacer: s,
        schema: this.schema,
        sourceObjects: _
      }, p = Li(e, v, E);
      return u && En(p) && (p.flow = true), y(), p;
    }
    createPair(e, t, r = {}) {
      const s = this.createNode(e, null, r), o = this.createNode(t, null, r);
      return new Gn(s, o);
    }
    delete(e) {
      return Ts(this.contents) ? this.contents.delete(e) : false;
    }
    deleteIn(e) {
      return ci(e) ? this.contents == null ? false : (this.contents = null, true) : Ts(this.contents) ? this.contents.deleteIn(e) : false;
    }
    get(e, t) {
      return En(this.contents) ? this.contents.get(e, t) : void 0;
    }
    getIn(e, t) {
      return ci(e) ? !t && dn(this.contents) ? this.contents.value : this.contents : En(this.contents) ? this.contents.getIn(e, t) : void 0;
    }
    has(e) {
      return En(this.contents) ? this.contents.has(e) : false;
    }
    hasIn(e) {
      return ci(e) ? this.contents !== void 0 : En(this.contents) ? this.contents.hasIn(e) : false;
    }
    set(e, t) {
      this.contents == null ? this.contents = Qo(this.schema, [
        e
      ], t) : Ts(this.contents) && this.contents.set(e, t);
    }
    setIn(e, t) {
      ci(e) ? this.contents = t : this.contents == null ? this.contents = Qo(this.schema, Array.from(e), t) : Ts(this.contents) && this.contents.setIn(e, t);
    }
    setSchema(e, t = {}) {
      typeof e == "number" && (e = String(e));
      let r;
      switch (e) {
        case "1.1":
          this.directives ? this.directives.yaml.version = "1.1" : this.directives = new qn({
            version: "1.1"
          }), r = {
            resolveKnownTags: false,
            schema: "yaml-1.1"
          };
          break;
        case "1.2":
        case "next":
          this.directives ? this.directives.yaml.version = e : this.directives = new qn({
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
      else if (r) this.schema = new ou(Object.assign(r, t));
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
      }, d = hr(this.contents, t ?? "", u);
      if (typeof o == "function") for (const { count: f, res: v } of u.anchors.values()) o(v, f);
      return typeof l == "function" ? Rs(l, {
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
      return E1(this, e);
    }
  }
  function Ts(n) {
    if (En(n)) return true;
    throw new Error("Expected a YAML collection as document contents");
  }
  class Nf extends Error {
    constructor(e, t, r, s) {
      super(), this.name = e, this.code = r, this.message = s, this.pos = t;
    }
  }
  class ui extends Nf {
    constructor(e, t, r) {
      super("YAMLParseError", e, t, r);
    }
  }
  class A1 extends Nf {
    constructor(e, t, r) {
      super("YAMLWarning", e, t, r);
    }
  }
  const Pd = (n, e) => (t) => {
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
  function js(n, { flow: e, indicator: t, next: r, offset: s, onError: o, parentIndent: l, startOnNewline: u }) {
    let d = false, f = u, v = u, g = "", y = "", _ = false, E = false, p = null, A = null, L = null, T = null, B = null, P = null, O = null;
    for (const K of n) switch (E && (K.type !== "space" && K.type !== "newline" && K.type !== "comma" && o(K.offset, "MISSING_CHAR", "Tags and anchors must be separated from the next token by white space"), E = false), p && (f && K.type !== "comment" && K.type !== "newline" && o(p, "TAB_AS_INDENT", "Tabs are not allowed as indentation"), p = null), K.type) {
      case "space":
        !e && (t !== "doc-start" || (r == null ? void 0 : r.type) !== "flow-collection") && K.source.includes("	") && (p = K), v = true;
        break;
      case "comment": {
        v || o(K, "MISSING_CHAR", "Comments must be separated from other tokens by white space characters");
        const ke = K.source.substring(1) || " ";
        g ? g += y + ke : g = ke, y = "", f = false;
        break;
      }
      case "newline":
        f ? g ? g += K.source : (!P || t !== "seq-item-ind") && (d = true) : y += K.source, f = true, _ = true, (A || L) && (T = K), v = true;
        break;
      case "anchor":
        A && o(K, "MULTIPLE_ANCHORS", "A node can have at most one anchor"), K.source.endsWith(":") && o(K.offset + K.source.length - 1, "BAD_ALIAS", "Anchor ending in : is ambiguous", true), A = K, O ?? (O = K.offset), f = false, v = false, E = true;
        break;
      case "tag": {
        L && o(K, "MULTIPLE_TAGS", "A node can have at most one tag"), L = K, O ?? (O = K.offset), f = false, v = false, E = true;
        break;
      }
      case t:
        (A || L) && o(K, "BAD_PROP_ORDER", `Anchors and tags must be after the ${K.source} indicator`), P && o(K, "UNEXPECTED_TOKEN", `Unexpected ${K.source} in ${e ?? "collection"}`), P = K, f = t === "seq-item-ind" || t === "explicit-key-ind", v = false;
        break;
      case "comma":
        if (e) {
          B && o(K, "UNEXPECTED_TOKEN", `Unexpected , in ${e}`), B = K, f = false, v = false;
          break;
        }
      default:
        o(K, "UNEXPECTED_TOKEN", `Unexpected ${K.type} token`), f = false, v = false;
    }
    const N = n[n.length - 1], G = N ? N.offset + N.source.length : s;
    return E && r && r.type !== "space" && r.type !== "newline" && r.type !== "comma" && (r.type !== "scalar" || r.source !== "") && o(r.offset, "MISSING_CHAR", "Tags and anchors must be separated from the next token by white space"), p && (f && p.indent <= l || (r == null ? void 0 : r.type) === "block-map" || (r == null ? void 0 : r.type) === "block-seq") && o(p, "TAB_AS_INDENT", "Tabs are not allowed as indentation"), {
      comma: B,
      found: P,
      spaceBefore: d,
      comment: g,
      hasNewline: _,
      anchor: A,
      tag: L,
      newlineAfterProp: T,
      end: G,
      start: O ?? G
    };
  }
  function Ri(n) {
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
          if (Ri(e.key) || Ri(e.value)) return true;
        }
        return false;
      default:
        return true;
    }
  }
  function dc(n, e, t) {
    if ((e == null ? void 0 : e.type) === "flow-collection") {
      const r = e.end[0];
      r.indent === n && (r.source === "]" || r.source === "}") && Ri(e) && t(r, "BAD_INDENT", "Flow end indicator should be more indented than parent", true);
    }
  }
  function $f(n, e, t) {
    const { uniqueKeys: r } = n.options;
    if (r === false) return false;
    const s = typeof r == "function" ? r : (o, l) => o === l || dn(o) && dn(l) && o.value === l.value;
    return e.some((o) => s(o.key, t));
  }
  const Cd = "All mapping items must start at the same column";
  function M1({ composeNode: n, composeEmptyNode: e }, t, r, s, o) {
    var _a;
    const l = (o == null ? void 0 : o.nodeClass) ?? dr, u = new l(t.schema);
    t.atRoot && (t.atRoot = false);
    let d = r.offset, f = null;
    for (const v of r.items) {
      const { start: g, key: y, sep: _, value: E } = v, p = js(g, {
        indicator: "explicit-key-ind",
        next: y ?? (_ == null ? void 0 : _[0]),
        offset: d,
        onError: s,
        parentIndent: r.indent,
        startOnNewline: true
      }), A = !p.found;
      if (A) {
        if (y && (y.type === "block-seq" ? s(d, "BLOCK_AS_IMPLICIT_KEY", "A block sequence may not be used as an implicit map key") : "indent" in y && y.indent !== r.indent && s(d, "BAD_INDENT", Cd)), !p.anchor && !p.tag && !_) {
          f = p.end, p.comment && (u.comment ? u.comment += `
` + p.comment : u.comment = p.comment);
          continue;
        }
        (p.newlineAfterProp || Ri(y)) && s(y ?? g[g.length - 1], "MULTILINE_IMPLICIT_KEY", "Implicit keys need to be on a single line");
      } else ((_a = p.found) == null ? void 0 : _a.indent) !== r.indent && s(d, "BAD_INDENT", Cd);
      t.atKey = true;
      const L = p.end, T = y ? n(t, y, p, s) : e(t, L, g, null, p, s);
      t.schema.compat && dc(r.indent, y, s), t.atKey = false, $f(t, u.items, T) && s(L, "DUPLICATE_KEY", "Map keys must be unique");
      const B = js(_ ?? [], {
        indicator: "map-value-ind",
        next: E,
        offset: T.range[2],
        onError: s,
        parentIndent: r.indent,
        startOnNewline: !y || y.type === "block-scalar"
      });
      if (d = B.end, B.found) {
        A && ((E == null ? void 0 : E.type) === "block-map" && !B.hasNewline && s(d, "BLOCK_AS_IMPLICIT_KEY", "Nested mappings are not allowed in compact mappings"), t.options.strict && p.start < B.found.offset - 1024 && s(T.range, "KEY_OVER_1024_CHARS", "The : indicator must be at most 1024 chars after the start of an implicit block mapping key"));
        const P = E ? n(t, E, B, s) : e(t, d, _, null, B, s);
        t.schema.compat && dc(r.indent, E, s), d = P.range[2];
        const O = new Gn(T, P);
        t.options.keepSourceTokens && (O.srcToken = v), u.items.push(O);
      } else {
        A && s(T.range, "MISSING_CHAR", "Implicit map keys need to be followed by map values"), B.comment && (T.comment ? T.comment += `
` + B.comment : T.comment = B.comment);
        const P = new Gn(T);
        t.options.keepSourceTokens && (P.srcToken = v), u.items.push(P);
      }
    }
    return f && f < d && s(f, "IMPOSSIBLE", "Map comment with trailing content"), u.range = [
      r.offset,
      d,
      f ?? d
    ], u;
  }
  function P1({ composeNode: n, composeEmptyNode: e }, t, r, s, o) {
    const l = (o == null ? void 0 : o.nodeClass) ?? ys, u = new l(t.schema);
    t.atRoot && (t.atRoot = false), t.atKey && (t.atKey = false);
    let d = r.offset, f = null;
    for (const { start: v, value: g } of r.items) {
      const y = js(v, {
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
      const _ = g ? n(t, g, y, s) : e(t, y.end, v, null, y, s);
      t.schema.compat && dc(r.indent, g, s), d = _.range[2], u.items.push(_);
    }
    return u.range = [
      r.offset,
      d,
      f ?? d
    ], u;
  }
  function ji(n, e, t, r) {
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
  const al = "Block collections are not allowed within flow collections", ll = (n) => n && (n.type === "block-map" || n.type === "block-seq");
  function C1({ composeNode: n, composeEmptyNode: e }, t, r, s, o) {
    var _a;
    const l = r.start.source === "{", u = l ? "flow map" : "flow sequence", d = (o == null ? void 0 : o.nodeClass) ?? (l ? dr : ys), f = new d(t.schema);
    f.flow = true;
    const v = t.atRoot;
    v && (t.atRoot = false), t.atKey && (t.atKey = false);
    let g = r.offset + r.start.source.length;
    for (let A = 0; A < r.items.length; ++A) {
      const L = r.items[A], { start: T, key: B, sep: P, value: O } = L, N = js(T, {
        flow: u,
        indicator: "explicit-key-ind",
        next: B ?? (P == null ? void 0 : P[0]),
        offset: g,
        onError: s,
        parentIndent: r.indent,
        startOnNewline: false
      });
      if (!N.found) {
        if (!N.anchor && !N.tag && !P && !O) {
          A === 0 && N.comma ? s(N.comma, "UNEXPECTED_TOKEN", `Unexpected , in ${u}`) : A < r.items.length - 1 && s(N.start, "UNEXPECTED_TOKEN", `Unexpected empty item in ${u}`), N.comment && (f.comment ? f.comment += `
` + N.comment : f.comment = N.comment), g = N.end;
          continue;
        }
        !l && t.options.strict && Ri(B) && s(B, "MULTILINE_IMPLICIT_KEY", "Implicit keys of flow sequence pairs need to be on a single line");
      }
      if (A === 0) N.comma && s(N.comma, "UNEXPECTED_TOKEN", `Unexpected , in ${u}`);
      else if (N.comma || s(N.start, "MISSING_CHAR", `Missing , between ${u} items`), N.comment) {
        let G = "";
        e: for (const K of T) switch (K.type) {
          case "comma":
          case "space":
            break;
          case "comment":
            G = K.source.substring(1);
            break e;
          default:
            break e;
        }
        if (G) {
          let K = f.items[f.items.length - 1];
          Mn(K) && (K = K.value ?? K.key), K.comment ? K.comment += `
` + G : K.comment = G, N.comment = N.comment.substring(G.length + 1);
        }
      }
      if (!l && !P && !N.found) {
        const G = O ? n(t, O, N, s) : e(t, N.end, P, null, N, s);
        f.items.push(G), g = G.range[2], ll(O) && s(G.range, "BLOCK_IN_FLOW", al);
      } else {
        t.atKey = true;
        const G = N.end, K = B ? n(t, B, N, s) : e(t, G, T, null, N, s);
        ll(B) && s(K.range, "BLOCK_IN_FLOW", al), t.atKey = false;
        const ke = js(P ?? [], {
          flow: u,
          indicator: "map-value-ind",
          next: O,
          offset: K.range[2],
          onError: s,
          parentIndent: r.indent,
          startOnNewline: false
        });
        if (ke.found) {
          if (!l && !N.found && t.options.strict) {
            if (P) for (const he of P) {
              if (he === ke.found) break;
              if (he.type === "newline") {
                s(he, "MULTILINE_IMPLICIT_KEY", "Implicit keys of flow sequence pairs need to be on a single line");
                break;
              }
            }
            N.start < ke.found.offset - 1024 && s(ke.found, "KEY_OVER_1024_CHARS", "The : indicator must be at most 1024 chars after the start of an implicit flow sequence key");
          }
        } else O && ("source" in O && ((_a = O.source) == null ? void 0 : _a[0]) === ":" ? s(O, "MISSING_CHAR", `Missing space after : in ${u}`) : s(ke.start, "MISSING_CHAR", `Missing , or : between ${u} items`));
        const Se = O ? n(t, O, ke, s) : ke.found ? e(t, ke.end, P, null, ke, s) : null;
        Se ? ll(O) && s(Se.range, "BLOCK_IN_FLOW", al) : ke.comment && (K.comment ? K.comment += `
` + ke.comment : K.comment = ke.comment);
        const Ee = new Gn(K, Se);
        if (t.options.keepSourceTokens && (Ee.srcToken = L), l) {
          const he = f;
          $f(t, he.items, K) && s(G, "DUPLICATE_KEY", "Map keys must be unique"), he.items.push(Ee);
        } else {
          const he = new dr(t.schema);
          he.flow = true, he.items.push(Ee);
          const _e3 = (Se ?? K).range;
          he.range = [
            K.range[0],
            _e3[1],
            _e3[2]
          ], f.items.push(he);
        }
        g = Se ? Se.range[2] : ke.end;
      }
    }
    const y = l ? "}" : "]", [_, ...E] = r.end;
    let p = g;
    if ((_ == null ? void 0 : _.source) === y) p = _.offset + _.source.length;
    else {
      const A = u[0].toUpperCase() + u.substring(1), L = v ? `${A} must end with a ${y}` : `${A} in block collection must be sufficiently indented and end with a ${y}`;
      s(g, v ? "MISSING_CHAR" : "BAD_INDENT", L), _ && _.source.length !== 1 && E.unshift(_);
    }
    if (E.length > 0) {
      const A = ji(E, p, t.options.strict, s);
      A.comment && (f.comment ? f.comment += `
` + A.comment : f.comment = A.comment), f.range = [
        r.offset,
        p,
        A.offset
      ];
    } else f.range = [
      r.offset,
      p,
      p
    ];
    return f;
  }
  function cl(n, e, t, r, s, o) {
    const l = t.type === "block-map" ? M1(n, e, t, r, o) : t.type === "block-seq" ? P1(n, e, t, r, o) : C1(n, e, t, r, o), u = l.constructor;
    return s === "!" || s === u.tagName ? (l.tag = u.tagName, l) : (s && (l.tag = s), l);
  }
  function L1(n, e, t, r, s) {
    var _a;
    const o = r.tag, l = o ? e.directives.tagName(o.source, (y) => s(o, "TAG_RESOLVE_FAILED", y)) : null;
    if (t.type === "block-seq") {
      const { anchor: y, newlineAfterProp: _ } = r, E = y && o ? y.offset > o.offset ? y : o : y ?? o;
      E && (!_ || _.offset < E.offset) && s(E, "MISSING_CHAR", "Missing newline after block sequence props");
    }
    const u = t.type === "block-map" ? "map" : t.type === "block-seq" ? "seq" : t.start.source === "{" ? "map" : "seq";
    if (!o || !l || l === "!" || l === dr.tagName && u === "map" || l === ys.tagName && u === "seq") return cl(n, e, t, s, l);
    let d = e.schema.tags.find((y) => y.tag === l && y.collection === u);
    if (!d) {
      const y = e.schema.knownTags[l];
      if ((y == null ? void 0 : y.collection) === u) e.schema.tags.push(Object.assign({}, y, {
        default: false
      })), d = y;
      else return y ? s(o, "BAD_COLLECTION_TYPE", `${y.tag} used for ${u} collection, but expects ${y.collection ?? "scalar"}`, true) : s(o, "TAG_RESOLVE_FAILED", `Unresolved tag: ${l}`, true), cl(n, e, t, s, l);
    }
    const f = cl(n, e, t, s, l, d), v = ((_a = d.resolve) == null ? void 0 : _a.call(d, f, (y) => s(o, "TAG_RESOLVE_FAILED", y), e.options)) ?? f, g = An(v) ? v : new mt(v);
    return g.range = f.range, g.tag = l, (d == null ? void 0 : d.format) && (g.format = d.format), g;
  }
  function R1(n, e, t) {
    const r = e.offset, s = I1(e, n.options.strict, t);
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
    const o = s.mode === ">" ? mt.BLOCK_FOLDED : mt.BLOCK_LITERAL, l = e.source ? O1(e.source) : [];
    let u = l.length;
    for (let p = l.length - 1; p >= 0; --p) {
      const A = l[p][1];
      if (A === "" || A === "\r") u = p;
      else break;
    }
    if (u === 0) {
      const p = s.chomp === "+" && l.length > 0 ? `
`.repeat(Math.max(1, l.length - 1)) : "";
      let A = r + s.length;
      return e.source && (A += e.source.length), {
        value: p,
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
    for (let p = 0; p < u; ++p) {
      const [A, L] = l[p];
      if (L === "" || L === "\r") s.indent === 0 && A.length > d && (d = A.length);
      else {
        A.length < d && t(f + A.length, "MISSING_CHAR", "Block scalars with more-indented leading empty lines must use an explicit indentation indicator"), s.indent === 0 && (d = A.length), v = p, d === 0 && !n.atRoot && t(f, "BAD_INDENT", "Block scalar values in collections must be indented");
        break;
      }
      f += A.length + L.length + 1;
    }
    for (let p = l.length - 1; p >= u; --p) l[p][0].length > d && (u = p + 1);
    let g = "", y = "", _ = false;
    for (let p = 0; p < v; ++p) g += l[p][0].slice(d) + `
`;
    for (let p = v; p < u; ++p) {
      let [A, L] = l[p];
      f += A.length + L.length + 1;
      const T = L[L.length - 1] === "\r";
      if (T && (L = L.slice(0, -1)), L && A.length < d) {
        const P = `Block scalar lines must not be less indented than their ${s.indent ? "explicit indentation indicator" : "first line"}`;
        t(f - L.length - (T ? 2 : 1), "BAD_INDENT", P), A = "";
      }
      o === mt.BLOCK_LITERAL ? (g += y + A.slice(d) + L, y = `
`) : A.length > d || L[0] === "	" ? (y === " " ? y = `
` : !_ && y === `
` && (y = `

`), g += y + A.slice(d) + L, y = `
`, _ = true) : L === "" ? y === `
` ? g += `
` : y = `
` : (g += y + L, y = " ", _ = false);
    }
    switch (s.chomp) {
      case "-":
        break;
      case "+":
        for (let p = u; p < l.length; ++p) g += `
` + l[p][0].slice(d);
        g[g.length - 1] !== `
` && (g += `
`);
        break;
      default:
        g += `
`;
    }
    const E = r + s.length + e.source.length;
    return {
      value: g,
      type: o,
      comment: s.comment,
      range: [
        r,
        E,
        E
      ]
    };
  }
  function I1({ offset: n, props: e }, t, r) {
    if (e[0].type !== "block-scalar-header") return r(e[0], "IMPOSSIBLE", "Block scalar header not found"), null;
    const { source: s } = e[0], o = s[0];
    let l = 0, u = "", d = -1;
    for (let y = 1; y < s.length; ++y) {
      const _ = s[y];
      if (!u && (_ === "-" || _ === "+")) u = _;
      else {
        const E = Number(_);
        !l && E ? l = E : d === -1 && (d = n + y);
      }
    }
    d !== -1 && r(d, "UNEXPECTED_TOKEN", `Block scalar header includes extra characters: ${s}`);
    let f = false, v = "", g = s.length;
    for (let y = 1; y < e.length; ++y) {
      const _ = e[y];
      switch (_.type) {
        case "space":
          f = true;
        case "newline":
          g += _.source.length;
          break;
        case "comment":
          t && !f && r(_, "MISSING_CHAR", "Comments must be separated from other tokens by white space characters"), g += _.source.length, v = _.source.substring(1);
          break;
        case "error":
          r(_, "UNEXPECTED_TOKEN", _.message), g += _.source.length;
          break;
        default: {
          const E = `Unexpected token in block scalar header: ${_.type}`;
          r(_, "UNEXPECTED_TOKEN", E);
          const p = _.source;
          p && typeof p == "string" && (g += p.length);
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
  function O1(n) {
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
  function F1(n, e, t) {
    const { offset: r, type: s, source: o, end: l } = n;
    let u, d;
    const f = (y, _, E) => t(r + y, _, E);
    switch (s) {
      case "scalar":
        u = mt.PLAIN, d = D1(o, f);
        break;
      case "single-quoted-scalar":
        u = mt.QUOTE_SINGLE, d = N1(o, f);
        break;
      case "double-quoted-scalar":
        u = mt.QUOTE_DOUBLE, d = $1(o, f);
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
    const v = r + o.length, g = ji(l, v, e, t);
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
  function D1(n, e) {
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
    return t && e(0, "BAD_SCALAR_START", `Plain value cannot start with ${t}`), Bf(n);
  }
  function N1(n, e) {
    return (n[n.length - 1] !== "'" || n.length === 1) && e(n.length, "MISSING_CHAR", "Missing closing 'quote"), Bf(n.slice(1, -1)).replace(/''/g, "'");
  }
  function Bf(n) {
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
  function $1(n, e) {
    let t = "";
    for (let r = 1; r < n.length - 1; ++r) {
      const s = n[r];
      if (!(s === "\r" && n[r + 1] === `
`)) if (s === `
`) {
        const { fold: o, offset: l } = B1(n, r);
        t += o, r = l;
      } else if (s === "\\") {
        let o = n[++r];
        const l = U1[o];
        if (l) t += l;
        else if (o === `
`) for (o = n[r + 1]; o === " " || o === "	"; ) o = n[++r + 1];
        else if (o === "\r" && n[r + 1] === `
`) for (o = n[++r + 1]; o === " " || o === "	"; ) o = n[++r + 1];
        else if (o === "x" || o === "u" || o === "U") {
          const u = o === "x" ? 2 : o === "u" ? 4 : 8;
          t += W1(n, r + 1, u, e), r += u;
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
  function B1(n, e) {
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
  const U1 = {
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
  function W1(n, e, t, r) {
    const s = n.substr(e, t), l = s.length === t && /^[0-9a-fA-F]+$/.test(s) ? parseInt(s, 16) : NaN;
    try {
      return String.fromCodePoint(l);
    } catch {
      const u = n.substr(e - 2, t + 2);
      return r(e - 2, "BAD_DQ_ESCAPE", `Invalid escape sequence ${u}`), u;
    }
  }
  function Uf(n, e, t, r) {
    const { value: s, type: o, comment: l, range: u } = e.type === "block-scalar" ? R1(n, e, r) : F1(e, n.options.strict, r), d = t ? n.directives.tagName(t.source, (g) => r(t, "TAG_RESOLVE_FAILED", g)) : null;
    let f;
    n.options.stringKeys && n.atKey ? f = n.schema[Pr] : d ? f = z1(n.schema, s, d, t, r) : e.type === "scalar" ? f = j1(n, s, e, r) : f = n.schema[Pr];
    let v;
    try {
      const g = f.resolve(s, (y) => r(t ?? e, "TAG_RESOLVE_FAILED", y), n.options);
      v = dn(g) ? g : new mt(g);
    } catch (g) {
      const y = g instanceof Error ? g.message : String(g);
      r(t ?? e, "TAG_RESOLVE_FAILED", y), v = new mt(s);
    }
    return v.range = u, v.source = s, o && (v.type = o), d && (v.tag = d), f.format && (v.format = f.format), l && (v.comment = l), v;
  }
  function z1(n, e, t, r, s) {
    var _a;
    if (t === "!") return n[Pr];
    const o = [];
    for (const u of n.tags) if (!u.collection && u.tag === t) if (u.default && u.test) o.push(u);
    else return u;
    for (const u of o) if ((_a = u.test) == null ? void 0 : _a.test(e)) return u;
    const l = n.knownTags[t];
    return l && !l.collection ? (n.tags.push(Object.assign({}, l, {
      default: false,
      test: void 0
    })), l) : (s(r, "TAG_RESOLVE_FAILED", `Unresolved tag: ${t}`, t !== "tag:yaml.org,2002:str"), n[Pr]);
  }
  function j1({ atKey: n, directives: e, schema: t }, r, s, o) {
    const l = t.tags.find((u) => {
      var _a;
      return (u.default === true || n && u.default === "key") && ((_a = u.test) == null ? void 0 : _a.test(r));
    }) || t[Pr];
    if (t.compat) {
      const u = t.compat.find((d) => {
        var _a;
        return d.default && ((_a = d.test) == null ? void 0 : _a.test(r));
      }) ?? t[Pr];
      if (l.tag !== u.tag) {
        const d = e.tagString(l.tag), f = e.tagString(u.tag), v = `Value may be parsed as either ${d} or ${f}`;
        o(s, "TAG_RESOLVE_FAILED", v, true);
      }
    }
    return l;
  }
  function H1(n, e, t) {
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
  const V1 = {
    composeNode: Wf,
    composeEmptyNode: au
  };
  function Wf(n, e, t, r) {
    const s = n.atKey, { spaceBefore: o, comment: l, anchor: u, tag: d } = t;
    let f, v = true;
    switch (e.type) {
      case "alias":
        f = q1(n, e, r), (u || d) && r(e, "ALIAS_PROPS", "An alias node must not specify any properties");
        break;
      case "scalar":
      case "single-quoted-scalar":
      case "double-quoted-scalar":
      case "block-scalar":
        f = Uf(n, e, d, r), u && (f.anchor = u.source.substring(1));
        break;
      case "block-map":
      case "block-seq":
      case "flow-collection":
        try {
          f = L1(V1, n, e, t, r), u && (f.anchor = u.source.substring(1));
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
    return f ?? (f = au(n, e.offset, void 0, null, t, r)), u && f.anchor === "" && r(u, "BAD_ALIAS", "Anchor cannot be an empty string"), s && n.options.stringKeys && (!dn(f) || typeof f.value != "string" || f.tag && f.tag !== "tag:yaml.org,2002:str") && r(d ?? e, "NON_STRING_KEY", "With stringKeys, all keys must be strings"), o && (f.spaceBefore = true), l && (e.type === "scalar" && e.source === "" ? f.comment = l : f.commentBefore = l), n.options.keepSourceTokens && v && (f.srcToken = e), f;
  }
  function au(n, e, t, r, { spaceBefore: s, comment: o, anchor: l, tag: u, end: d }, f) {
    const v = {
      type: "scalar",
      offset: H1(e, t, r),
      indent: -1,
      source: ""
    }, g = Uf(n, v, u, f);
    return l && (g.anchor = l.source.substring(1), g.anchor === "" && f(l, "BAD_ALIAS", "Anchor cannot be an empty string")), s && (g.spaceBefore = true), o && (g.comment = o, g.range[2] = d), g;
  }
  function q1({ options: n }, { offset: e, source: t, end: r }, s) {
    const o = new Xc(t.substring(1));
    o.source === "" && s(e, "BAD_ALIAS", "Alias cannot be an empty string"), o.source.endsWith(":") && s(e + t.length - 1, "BAD_ALIAS", "Alias ending in : is ambiguous", true);
    const l = e + t.length, u = ji(r, l, n.strict, s);
    return o.range = [
      e,
      l,
      u.offset
    ], u.comment && (o.comment = u.comment), o;
  }
  function Y1(n, e, { offset: t, start: r, value: s, end: o }, l) {
    const u = Object.assign({
      _directives: e
    }, n), d = new zi(void 0, u), f = {
      atKey: false,
      atRoot: true,
      directives: d.directives,
      options: d.options,
      schema: d.schema
    }, v = js(r, {
      indicator: "doc-start",
      next: s ?? (o == null ? void 0 : o[0]),
      offset: t,
      onError: l,
      parentIndent: 0,
      startOnNewline: true
    });
    v.found && (d.directives.docStart = true, s && (s.type === "block-map" || s.type === "block-seq") && !v.hasNewline && l(v.end, "MISSING_CHAR", "Block collection cannot start on same line with directives-end marker")), d.contents = s ? Wf(f, s, v, l) : au(f, v.end, r, null, v, l);
    const g = d.contents.range[2], y = ji(o, g, false, l);
    return y.comment && (d.comment = y.comment), d.range = [
      t,
      g,
      y.offset
    ], d;
  }
  function ri(n) {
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
  function Ld(n) {
    var _a;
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
          ((_a = n[s + 1]) == null ? void 0 : _a[0]) !== "#" && (s += 1), t = false;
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
  class G1 {
    constructor(e = {}) {
      this.doc = null, this.atDirectives = false, this.prelude = [], this.errors = [], this.warnings = [], this.onError = (t, r, s, o) => {
        const l = ri(t);
        o ? this.warnings.push(new A1(l, r, s)) : this.errors.push(new ui(l, r, s));
      }, this.directives = new qn({
        version: e.version || "1.2"
      }), this.options = e;
    }
    decorate(e, t) {
      const { comment: r, afterEmptyLine: s } = Ld(this.prelude);
      if (r) {
        const o = e.contents;
        if (t) e.comment = e.comment ? `${e.comment}
${r}` : r;
        else if (s || e.directives.docStart || !o) e.commentBefore = r;
        else if (En(o) && !o.flow && o.items.length > 0) {
          let l = o.items[0];
          Mn(l) && (l = l.key);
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
        comment: Ld(this.prelude).comment,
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
            const o = ri(e);
            o[0] += t, this.onError(o, "BAD_DIRECTIVE", r, s);
          }), this.prelude.push(e.source), this.atDirectives = true;
          break;
        case "document": {
          const t = Y1(this.options, this.directives, e, this.onError);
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
          const t = e.source ? `${e.message}: ${JSON.stringify(e.source)}` : e.message, r = new ui(ri(e), "UNEXPECTED_TOKEN", t);
          this.atDirectives || !this.doc ? this.errors.push(r) : this.doc.errors.push(r);
          break;
        }
        case "doc-end": {
          if (!this.doc) {
            const r = "Unexpected doc-end without preceding document";
            this.errors.push(new ui(ri(e), "UNEXPECTED_TOKEN", r));
            break;
          }
          this.doc.directives.docEnd = true;
          const t = ji(e.end, e.offset + e.source.length, this.doc.options.strict, this.onError);
          if (this.decorate(this.doc, true), t.comment) {
            const r = this.doc.comment;
            this.doc.comment = r ? `${r}
${t.comment}` : t.comment;
          }
          this.doc.range[2] = t.offset;
          break;
        }
        default:
          this.errors.push(new ui(ri(e), "UNEXPECTED_TOKEN", `Unsupported token ${e.type}`));
      }
    }
    *end(e = false, t = -1) {
      if (this.doc) this.decorate(this.doc, true), yield this.doc, this.doc = null;
      else if (e) {
        const r = Object.assign({
          _directives: this.directives
        }, this.options), s = new zi(void 0, r);
        this.atDirectives && this.onError(t, "MISSING_CHAR", "Missing directives-end indicator line"), s.range = [
          0,
          t,
          t
        ], this.decorate(s, false), yield s;
      }
    }
  }
  const zf = "\uFEFF", jf = "", Hf = "", hc = "";
  function X1(n) {
    switch (n) {
      case zf:
        return "byte-order-mark";
      case jf:
        return "doc-mode";
      case Hf:
        return "flow-error-end";
      case hc:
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
  function yr(n) {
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
  const Rd = new Set("0123456789ABCDEFabcdef"), K1 = new Set("0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz-#;/?:@&=+$_.!~*'()"), uo = new Set(",[]{}"), J1 = new Set(` ,[]{}
\r	`), ul = (n) => !n || J1.has(n);
  class Q1 {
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
        if ((r === "---" || r === "...") && yr(this.buffer[e + 3])) return -1;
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
      if (e[0] === zf && (yield* this.pushCount(1), e = e.substring(1)), e[0] === "%") {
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
      return yield jf, yield* this.parseLineStart();
    }
    *parseLineStart() {
      const e = this.charAt(0);
      if (!e && !this.atEnd) return this.setNext("line-start");
      if (e === "-" || e === ".") {
        if (!this.atEnd && !this.hasChars(4)) return this.setNext("line-start");
        const t = this.peek(3);
        if ((t === "---" || t === "...") && yr(this.charAt(3))) return yield* this.pushCount(3), this.indentValue = 0, this.indentNext = 0, t === "---" ? "doc" : "stream";
      }
      return this.indentValue = yield* this.pushSpaces(false), this.indentNext > this.indentValue && !yr(this.charAt(1)) && (this.indentNext = this.indentValue), yield* this.parseBlockStart();
    }
    *parseBlockStart() {
      const [e, t] = this.peek(2);
      if (!t && !this.atEnd) return this.setNext("block-start");
      if ((e === "-" || e === "?" || e === ":") && yr(t)) {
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
          return yield* this.pushUntil(ul), "doc";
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
      if ((r !== -1 && r < this.indentNext && s[0] !== "#" || r === 0 && (s.startsWith("---") || s.startsWith("...")) && yr(s[3])) && !(r === this.indentNext - 1 && this.flowLevel === 1 && (s[0] === "]" || s[0] === "}"))) return this.flowLevel = 0, yield Hf, yield* this.parseLineStart();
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
          return yield* this.pushUntil(ul), "flow";
        case '"':
        case "'":
          return this.flowKey = true, yield* this.parseQuotedScalar();
        case ":": {
          const l = this.charAt(1);
          if (this.flowKey || yr(l) || l === ",") return this.flowKey = false, yield* this.pushCount(1), yield* this.pushSpaces(true), "flow";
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
      return yield* this.pushUntil((t) => yr(t) || t === "#");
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
      return yield hc, yield* this.pushToIndex(e + 1, true), yield* this.parseLineStart();
    }
    *parsePlainScalar() {
      const e = this.flowLevel > 0;
      let t = this.pos - 1, r = this.pos - 1, s;
      for (; s = this.buffer[++r]; ) if (s === ":") {
        const o = this.buffer[r + 1];
        if (yr(o) || e && uo.has(o)) break;
        t = r;
      } else if (yr(s)) {
        let o = this.buffer[r + 1];
        if (s === "\r" && (o === `
` ? (r += 1, s = `
`, o = this.buffer[r + 1]) : t = r), o === "#" || e && uo.has(o)) break;
        if (s === `
`) {
          const l = this.continueScalar(r + 1);
          if (l === -1) break;
          r = Math.max(r, l - 2);
        }
      } else {
        if (e && uo.has(s)) break;
        t = r;
      }
      return !s && !this.atEnd ? this.setNext("plain-scalar") : (yield hc, yield* this.pushToIndex(t + 1, true), e ? "flow" : "doc");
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
          return (yield* this.pushUntil(ul)) + (yield* this.pushSpaces(true)) + (yield* this.pushIndicators());
        case "-":
        case "?":
        case ":": {
          const e = this.flowLevel > 0, t = this.charAt(1);
          if (yr(t) || e && uo.has(t)) return e ? this.flowKey && (this.flowKey = false) : this.indentNext = this.indentValue + 1, (yield* this.pushCount(1)) + (yield* this.pushSpaces(true)) + (yield* this.pushIndicators());
        }
      }
      return 0;
    }
    *pushTag() {
      if (this.charAt(1) === "<") {
        let e = this.pos + 2, t = this.buffer[e];
        for (; !yr(t) && t !== ">"; ) t = this.buffer[++e];
        return yield* this.pushToIndex(t === ">" ? e + 1 : e, false);
      } else {
        let e = this.pos + 1, t = this.buffer[e];
        for (; t; ) if (K1.has(t)) t = this.buffer[++e];
        else if (t === "%" && Rd.has(this.buffer[e + 1]) && Rd.has(this.buffer[e + 2])) t = this.buffer[e += 3];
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
  class Z1 {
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
  function Vr(n, e) {
    for (let t = 0; t < n.length; ++t) if (n[t].type === e) return true;
    return false;
  }
  function Id(n) {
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
  function Vf(n) {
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
  function ho(n) {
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
  function Es(n) {
    var _a;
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
    for (; ((_a = n[++e]) == null ? void 0 : _a.type) === "space"; ) ;
    return n.splice(e, n.length);
  }
  function Od(n) {
    if (n.start.type === "flow-seq-start") for (const e of n.items) e.sep && !e.value && !Vr(e.start, "explicit-key-ind") && !Vr(e.sep, "map-value-ind") && (e.key && (e.value = e.key), delete e.key, Vf(e.value) ? e.value.end ? Array.prototype.push.apply(e.value.end, e.sep) : e.value.end = e.sep : Array.prototype.push.apply(e.start, e.sep), delete e.sep);
  }
  class ek {
    constructor(e) {
      this.atNewLine = true, this.atScalar = false, this.indent = 0, this.offset = 0, this.onKeyLine = false, this.stack = [], this.source = "", this.type = "", this.lexer = new Q1(), this.onNewLine = e;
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
      const t = X1(e);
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
        switch (t.type === "block-scalar" ? t.indent = "indent" in r ? r.indent : 0 : t.type === "flow-collection" && r.type === "document" && (t.indent = 0), t.type === "flow-collection" && Od(t), r.type) {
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
          s && !s.sep && !s.value && s.start.length > 0 && Id(s.start) === -1 && (t.indent === 0 || s.start.every((o) => o.type !== "comment" || o.indent < t.indent)) && (r.type === "document" ? r.end = s.start : r.items.push({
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
          Id(e.start) !== -1 ? (yield* this.pop(), yield* this.step()) : e.start.push(this.sourceToken);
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
        const t = ho(this.peek(2)), r = Es(t);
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
      var _a, _b2, _c2;
      const t = e.items[e.items.length - 1];
      switch (this.type) {
        case "newline":
          if (this.onKeyLine = false, t.value) {
            const r = "end" in t.value ? t.value.end : void 0;
            ((_a = Array.isArray(r) ? r[r.length - 1] : void 0) == null ? void 0 : _a.type) === "comment" ? r == null ? void 0 : r.push(this.sourceToken) : e.items.push({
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
            else if (Vr(t.sep, "map-value-ind")) this.stack.push({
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
            else if (Vf(t.key) && !Vr(t.sep, "newline")) {
              const l = Es(t.start), u = t.key, d = t.sep;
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
            else if (Vr(t.start, "newline")) Object.assign(t, {
              key: null,
              sep: [
                this.sourceToken
              ]
            });
            else {
              const l = Es(t.start);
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
            }) : Vr(t.sep, "map-value-ind") ? this.stack.push({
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
                if (!t.explicitKey && t.sep && !Vr(t.sep, "newline")) {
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
      var _a, _b2, _c2;
      const t = e.items[e.items.length - 1];
      switch (this.type) {
        case "newline":
          if (t.value) {
            const r = "end" in t.value ? t.value.end : void 0;
            ((_a = Array.isArray(r) ? r[r.length - 1] : void 0) == null ? void 0 : _a.type) === "comment" ? r == null ? void 0 : r.push(this.sourceToken) : e.items.push({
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
          t.value || Vr(t.start, "seq-item-ind") ? e.items.push({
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
          const s = ho(r), o = Es(s);
          Od(e);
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
          const t = ho(e), r = Es(t);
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
          const t = ho(e), r = Es(t);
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
  function tk(n) {
    const e = n.prettyErrors !== false;
    return {
      lineCounter: n.lineCounter || e && new Z1() || null,
      prettyErrors: e
    };
  }
  function nk(n, e = {}) {
    const { lineCounter: t, prettyErrors: r } = tk(e), s = new ek(t == null ? void 0 : t.addNewLine), o = new G1(e);
    let l = null;
    for (const u of o.compose(s.parse(n), true, n.length)) if (!l) l = u;
    else if (l.options.logLevel !== "silent") {
      l.errors.push(new ui(u.range.slice(0, 2), "MULTIPLE_DOCS", "Source contains multiple documents; please use YAML.parseAllDocuments()"));
      break;
    }
    return r && t && (l.errors.forEach(Pd(n, t)), l.warnings.forEach(Pd(n, t))), l;
  }
  function $s(n, e, t) {
    let r;
    const s = nk(n, t);
    if (!s) return null;
    if (s.warnings.forEach((o) => gf(s.options.logLevel, o)), s.errors.length > 0) {
      if (s.options.logLevel !== "silent") throw s.errors[0];
      s.errors = [];
    }
    return s.toJS(Object.assign({
      reviver: r
    }, t));
  }
  function fc(n, e, t) {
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
    return $i(n) && !r ? n.toString(t) : new zi(n, r, t).toString(t);
  }
  const rk = (() => {
    const n = new Uint32Array(256);
    for (let e = 0; e < 256; e++) {
      let t = e;
      for (let r = 0; r < 8; r++) t = t & 1 ? 3988292384 ^ t >>> 1 : t >>> 1;
      n[e] = t >>> 0;
    }
    return n;
  })();
  function sk(n) {
    let e = 4294967295;
    for (let t = 0; t < n.length; t++) e = rk[(e ^ n[t]) & 255] ^ e >>> 8;
    return (e ^ 4294967295) >>> 0;
  }
  function ik(n) {
    const e = n.getHours() << 11 | n.getMinutes() << 5 | Math.floor(n.getSeconds() / 2), t = Math.max(1980, n.getFullYear()) - 1980 << 9 | n.getMonth() + 1 << 5 | n.getDate();
    return [
      e,
      t
    ];
  }
  function ok(n, e = /* @__PURE__ */ new Date()) {
    const t = new TextEncoder(), [r, s] = ik(e), o = [], l = [];
    let u = 0;
    for (const [_, E] of n) {
      const p = t.encode(_), A = sk(E), L = new Uint8Array(30 + p.length), T = new DataView(L.buffer);
      T.setUint32(0, 67324752, true), T.setUint16(4, 20, true), T.setUint16(6, 2048, true), T.setUint16(8, 0, true), T.setUint16(10, r, true), T.setUint16(12, s, true), T.setUint32(14, A, true), T.setUint32(18, E.length, true), T.setUint32(22, E.length, true), T.setUint16(26, p.length, true), L.set(p, 30);
      const B = new Uint8Array(46 + p.length), P = new DataView(B.buffer);
      P.setUint32(0, 33639248, true), P.setUint16(4, 20, true), P.setUint16(6, 20, true), P.setUint16(8, 2048, true), P.setUint16(10, 0, true), P.setUint16(12, r, true), P.setUint16(14, s, true), P.setUint32(16, A, true), P.setUint32(20, E.length, true), P.setUint32(24, E.length, true), P.setUint16(28, p.length, true), P.setUint32(42, u, true), B.set(p, 46), o.push(L, E), l.push(B), u += L.length + E.length;
    }
    const d = l.reduce((_, E) => _ + E.length, 0), f = new Uint8Array(22), v = new DataView(f.buffer);
    v.setUint32(0, 101010256, true), v.setUint16(8, n.length, true), v.setUint16(10, n.length, true), v.setUint32(12, d, true), v.setUint32(16, u, true);
    const g = new Uint8Array(u + d + f.length);
    let y = 0;
    for (const _ of [
      ...o,
      ...l,
      f
    ]) g.set(_, y), y += _.length;
    return g;
  }
  const qf = (n) => n.length > 4 && n[0] === 80 && n[1] === 75 && n[2] === 3 && n[3] === 4;
  async function ak(n) {
    const e = new Blob([
      n
    ]).stream().pipeThrough(new DecompressionStream("deflate-raw"));
    return new Uint8Array(await new Response(e).arrayBuffer());
  }
  async function lk(n) {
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
      const d = e.getUint16(s + 10, true), f = e.getUint32(s + 20, true), v = e.getUint16(s + 28, true), g = e.getUint16(s + 30, true), y = e.getUint16(s + 32, true), _ = e.getUint32(s + 42, true), E = o.decode(n.subarray(s + 46, s + 46 + v)), p = _ + 30 + e.getUint16(_ + 26, true) + e.getUint16(_ + 28, true), A = n.subarray(p, p + f);
      E.endsWith("/") || (d === 0 ? l.set(E, A.slice()) : d === 8 && l.set(E, await ak(A))), s += 46 + v + g + y;
    }
    return l;
  }
  const Yf = "MICROPOLIS-GAME.yml", Gf = "city.cty", Xf = "city.mop", Kf = 27120, ck = `# MICROPOLIS-GAME.yml: a Micropolis game, saved with everything about how it was being played.
# It is an instance of the micropolis-game skill (skills/micropolis-game in MicropolisCore): the
# city is city.cty, the standard SimCity file any SimCity plays; city.mop adds each tile's tile
# set. Recorded play, snapshots and the journal go in the folders this file names.
`, uk = (n) => ck + fc(n, {
    lineWidth: 100
  });
  function dk(n, e, t = []) {
    const r = new TextEncoder();
    return [
      [
        Yf,
        r.encode(uk(n))
      ],
      [
        Gf,
        e.slice(0, Kf)
      ],
      [
        Xf,
        e
      ],
      ...t
    ];
  }
  const dl = (n, e, t = []) => ok(dk(n, e, t));
  async function hl(n) {
    var _a, _b2;
    if (!qf(n)) return {
      game: null,
      city: n,
      files: /* @__PURE__ */ new Map()
    };
    const e = await lk(n), t = e.get(Yf), r = t ? $s(new TextDecoder().decode(t)) : null, s = e.get(((_a = r == null ? void 0 : r.city) == null ? void 0 : _a.tiles) ?? Xf) ?? e.get(((_b2 = r == null ? void 0 : r.city) == null ? void 0 : _b2.file) ?? Gf) ?? null;
    return {
      game: r,
      city: s,
      files: e
    };
  }
  const fl = (n) => `${n.trim().replace(/[^A-Za-z0-9]+/g, "-").replace(/^-|-$/g, "") || "city"}.micropolis.zip`, Po = [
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
  ], va = (n) => Po.find((e) => e.id === n) ?? null;
  function hk(n, e) {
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
  const fk = 0.5;
  function Fd(n) {
    const e = parseInt(n.slice(1), 16), t = e >> 16 & 255, r = e >> 8 & 255, s = e & 255;
    return (255 << 24 | s << 16 | r << 8 | t) >>> 0;
  }
  const pc = "micropolis-map-overlay";
  function pk() {
    var _a, _b2;
    try {
      return ((_b2 = va((_a = globalThis.localStorage) == null ? void 0 : _a.getItem(pc))) == null ? void 0 : _b2.id) ?? "";
    } catch {
      return "";
    }
  }
  const br = Wt({
    id: pk()
  });
  function di(n) {
    var _a;
    br.id = ((_a = va(n)) == null ? void 0 : _a.id) ?? "";
    try {
      br.id ? localStorage.setItem(pc, br.id) : localStorage.removeItem(pc);
    } catch {
    }
  }
  const mk = "Micropolis City - Don Hopkins' Web Edition";
  function mc(n, e = crypto.randomUUID(), t) {
    var _a;
    const r = le, s = (_a = r.simulator) == null ? void 0 : _a.micropolis, o = r.mapCamera, l = {
      ...o ? {
        view: {
          panX: pl(o.panX),
          panY: pl(o.panY),
          zoom: pl(o.zoom, 4)
        }
      } : {},
      tool: Vt.activeToolId,
      speed: r.speedId,
      paused: r.simPaused,
      tile_set: r.tileSet,
      overlay: br.id || void 0,
      panels: JSON.parse(Uw()),
      tool_palette: {
        shown: Sn.shown,
        width: Sn.width
      }
    }, u = r.messageLog.slice(-500).map((d) => ({
      year: d.year,
      month: d.month,
      index: d.index,
      text: Us(d.index),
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
      saved_by: mk,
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
  const pl = (n, e = 2) => Math.round(n * 10 ** e) / 10 ** e;
  function Jf(n) {
    const e = n.ui ?? {}, t = le.simulator;
    if (e.panels) try {
      Ww(JSON.stringify(e.panels));
    } catch {
    }
    e.tool_palette && (e.tool_palette.shown !== Sn.shown && So(), Ms(e.tool_palette.width ?? null)), typeof e.tile_set == "number" && t && (t.setTileSet(e.tile_set), Tc(e.tile_set)), e.overlay !== void 0 && di(e.overlay ?? ""), e.tool && Vt.setActiveTool(e.tool), e.speed && Vs(e.speed).id === e.speed && en.dispatch(`sim.speed.${e.speed}`, {
      source: "panel"
    }), typeof e.paused == "boolean" && t && t.setPaused(e.paused), e.view && le.setMapCamera(e.view);
  }
  var vk = Z('<li class="svelte-1m9rd6u"><button type="button" role="option" title="Click to see it; double-click to load it"><span class="city-name svelte-1m9rd6u"> </span> <span class="facts svelte-1m9rd6u"> </span></button></li>'), gk = Z("<dt>Score</dt><dd> </dd>", 1), yk = Z("<dt>Level</dt><dd> </dd>", 1), bk = Z("<dt>Speed</dt><dd> </dd>", 1), wk = Z("<dt>Tile set</dt><dd> </dd>", 1), kk = Z("<dt>Overlay</dt><dd> </dd>", 1), _k = Z("<dt>Messages</dt><dd> </dd>", 1), Sk = Z("<!> <!> <!> <!> <!> <!>", 1), xk = Z('<div class="detail svelte-1m9rd6u"><dl class="rows"><dt>Saved</dt> <dd> </dd> <!></dl> <div class="buttons svelte-1m9rd6u"><button type="button" class="primary svelte-1m9rd6u">Load</button> <button type="button" class="svelte-1m9rd6u">Overwrite</button> <button type="button" class="svelte-1m9rd6u">Download</button> <button type="button" class="danger svelte-1m9rd6u">Delete</button></div></div>'), Tk = Z('<ul class="saved svelte-1m9rd6u" role="listbox" aria-label="Saved games"></ul> <!>', 1), Ek = Z('<p class="none">No games saved yet.</p>'), Ak = Z("<option> </option>"), Mk = Z("<option> </option>"), Pk = Z("<option> </option>"), Ck = Z('<select aria-label="Load one of your cities" class="svelte-1m9rd6u"><option>Your cities\u2026</option><!></select>'), Lk = Z('<p class="note svelte-1m9rd6u" role="status"> </p>'), Rk = Z('<div data-panel-body="city"><section class="group"><h3 class="group-title">This city</h3> <div class="indent stack svelte-1m9rd6u"><label class="name-row svelte-1m9rd6u"><span>Name:</span> <input type="text" class="svelte-1m9rd6u"/></label> <div class="buttons svelte-1m9rd6u"><button type="button" class="primary svelte-1m9rd6u" title="Save the game in this browser, as a new saved game">Save in browser</button> <button type="button" title="The city as a standard .cty file, which any SimCity plays" class="svelte-1m9rd6u">Download City</button> <button type="button" title="The whole game as a zip: the city, the panels, the view and the rest, as you have it now" class="svelte-1m9rd6u">Download Game</button> <button type="button" class="svelte-1m9rd6u">Open file\u2026</button></div> <input type="file" accept=".cty,.mop,.zip,application/zip,application/octet-stream" hidden=""/></div></section> <section class="group"><h3 class="group-title">Saved in this browser</h3> <!></section> <section class="group"><h3 class="group-title">Start over</h3> <div class="indent stack svelte-1m9rd6u"><select aria-label="Load a scenario" class="svelte-1m9rd6u"><option>Load scenario\u2026</option><!></select> <select aria-label="Load a city" class="svelte-1m9rd6u"><option>Load city\u2026</option><!></select> <!> <button type="button" class="svelte-1m9rd6u">New random city</button></div></section> <!></div>');
  function Ik(n, e) {
    _t(e, true);
    let t = ne(Wt([])), r = ne(""), s = ne(null), o = ne(null), l = ne(""), u = ne("");
    const d = () => le.attachedSimulator, f = pe(() => {
      var _a;
      return (((_a = d()) == null ? void 0 : _a.cityFileNames) ?? []).map((Y) => {
        const ge = Y.split("/").pop().replace(/\.cty$/, ""), Te = ge.startsWith("scenario_"), Ue = ge.replace(/^scenario_/, "").replace(/_/g, " ").replace(/\b\w/g, (Ke) => Ke.toUpperCase());
        return {
          path: Y,
          name: Ue,
          scenario: Te
        };
      }).sort((Y, ge) => Number(ge.scenario) - Number(Y.scenario) || Y.name.localeCompare(ge.name));
    }), v = pe(() => i(f).filter((Y) => Y.scenario)), g = pe(() => i(f).filter((Y) => !Y.scenario));
    async function y() {
      try {
        C(t, await H0(), true);
      } catch {
        C(s, "This browser will not keep cities.");
      }
    }
    Sr(() => {
      y(), C(r, le.cityName || "", true);
    });
    function _(Y, ge) {
      const Te = d();
      Te && (ge && Te.micropolis && Te.micropolis.setCityName(ge), Te.syncMapViews(), Te.render(), le.syncFromEngine(), le.poke.bumpMap(), C(r, le.cityName || i(r), true), C(s, `Loaded ${Y}.`));
    }
    let E = null;
    const p = () => i(r).trim() || le.cityName || "My City";
    function A() {
      const Y = p(), ge = mc(Y, E == null ? void 0 : E.id, E);
      return E = ge, ge;
    }
    function L(Y, ge) {
      const Te = new Set(i(t).filter((Re) => Re.id !== ge).map((Re) => Re.name.toLowerCase()));
      if (!Te.has(Y.toLowerCase())) return Y;
      const Ue = Y.replace(/\s+\d+$/, "");
      let Ke = 2;
      for (; Te.has(`${Ue} ${Ke}`.toLowerCase()); ) Ke++;
      return `${Ue} ${Ke}`;
    }
    async function T(Y) {
      const ge = d();
      if (!(ge == null ? void 0 : ge.micropolis) || !ge.micropolisengine) return;
      const Te = ge.micropolis, Ue = Y ? Y.name : L(p()), Ke = {
        ...A(),
        name: Ue
      }, Re = await V0({
        ...Y ? {
          id: Y.id
        } : {},
        name: Ue,
        year: le.cityYear,
        month: le.cityMonth,
        population: Number(Te.cityPop),
        funds: Number(Te.totalFunds),
        bytes: dl(Ke, To(ge.micropolisengine, Te))
      });
      C(s, Y ? `Saved over ${Ue}.` : `Saved ${Ue} in this browser.`, true), await y(), await G(Re.id);
    }
    const B = () => T();
    let P = ne(null), O = ne(null);
    const N = pe(() => i(t).find((Y) => Y.id === i(P)) ?? null);
    async function G(Y) {
      C(P, Y, true), C(O, null);
      const ge = await sl(Y);
      !ge || i(P) !== Y || C(O, ge.game ? $s(ge.game) : (await hl(ge.bytes)).game, true);
    }
    async function K() {
      var _a;
      if (!i(P)) return;
      const Y = (_a = i(N)) == null ? void 0 : _a.name;
      await q0(i(P)), C(P, null), C(O, null), await y(), C(s, `Deleted ${Y}.`);
    }
    async function ke(Y) {
      const ge = d(), Te = await sl(Y);
      if (!(ge == null ? void 0 : ge.micropolis) || !ge.micropolisengine || !Te) return;
      const Ue = await hl(Te.bytes), Ke = Ue.game ?? (Te.game ? $s(Te.game) : null);
      if (!Ue.city || !oc(ge.micropolisengine, ge.micropolis, Ue.city)) {
        C(s, `Could not load ${Te.name}.`);
        return;
      }
      _(Te.name, Te.name), Se(Ke);
    }
    function Se(Y) {
      E = Y, Y && Jf(Y);
    }
    async function Ee(Y) {
      const ge = await sl(Y);
      ge && (qf(ge.bytes) ? oo(ge.bytes, fl(ge.name)) : oo(dl(ge.game ? $s(ge.game) : mc(ge.name), ge.bytes), fl(ge.name)));
    }
    function he() {
      const Y = d();
      !(Y == null ? void 0 : Y.micropolis) || !Y.micropolisengine || oo(To(Y.micropolisengine, Y.micropolis).slice(0, Kf), Y0(p()));
    }
    function _e3() {
      const Y = d();
      !(Y == null ? void 0 : Y.micropolis) || !Y.micropolisengine || oo(dl(A(), To(Y.micropolisengine, Y.micropolis)), fl(p()));
    }
    async function D(Y) {
      var _a;
      const ge = d();
      if (!Y || !(ge == null ? void 0 : ge.micropolis) || !ge.micropolisengine) return;
      let Te;
      try {
        Te = await hl(new Uint8Array(await Y.arrayBuffer()));
      } catch {
        C(s, `${Y.name} is not a city or a game.`);
        return;
      }
      const Ue = ((_a = Te.game) == null ? void 0 : _a.name) ?? Y.name.replace(/(\.micropolis)?\.(zip|cty|mop)$/i, "").replace(/[_-]+/g, " ");
      if (!Te.city || !oc(ge.micropolisengine, ge.micropolis, Te.city)) {
        C(s, `${Y.name} is not a city or a game.`);
        return;
      }
      _(Y.name, Ue), Se(Te.game);
    }
    function V(Y) {
      const ge = d();
      if (!(ge == null ? void 0 : ge.micropolis) || !Y) return;
      const Te = i(f).find((Ke) => Ke.path === Y), Ue = Te ? Te.scenario ? `the ${Te.name} scenario` : Te.name : Y;
      E = null, ge.micropolis.loadCity(Y) ? _(Ue, Te == null ? void 0 : Te.name) : C(s, `Could not load ${Y}.`), C(l, "");
    }
    async function ue(Y) {
      Y && (await ke(Y), C(u, ""));
    }
    async function H() {
      E = null, await en.dispatch("city.generate-random", {
        source: "panel"
      }), _("a new random city");
    }
    var se = Rk(), ve = S(se), ie = x(S(ve), 2), we = S(ie), Q = x(S(we), 2);
    Nt(Q), w(we);
    var de = x(we, 2), ye = S(de), U = x(ye, 2), q = x(U, 2), Pe = x(q, 2);
    w(de);
    var Be = x(de, 2);
    bn(Be, (Y) => C(o, Y), () => i(o)), w(ie), w(ve);
    var He = x(ve, 2), oe = x(S(He), 2);
    {
      var W = (Y) => {
        var ge = Tk(), Te = wt(ge);
        Ze(Te, 21, () => i(t), (Re) => Re.id, (Re, Ce) => {
          var rt = vk(), Tt = S(rt);
          let hn;
          var qt = S(Tt), Ot = S(qt, true);
          w(qt);
          var $t = x(qt, 2), ut = S($t);
          w($t), w(Tt), w(rt), ce((tn, nn, ln) => {
            hn = nt(Tt, 1, "open svelte-1m9rd6u", null, hn, {
              selected: i(P) === i(Ce).id
            }), ae(Tt, "aria-selected", i(P) === i(Ce).id), ee(Ot, i(Ce).name), ee(ut, `${tn ?? ""} \xB7 pop. ${nn ?? ""} \xB7 ${ln ?? ""}`);
          }, [
            () => qc(i(Ce).month, i(Ce).year),
            () => wi(i(Ce).population),
            () => Ar(i(Ce).funds)
          ]), re("click", Tt, () => G(i(Ce).id)), re("dblclick", Tt, () => ke(i(Ce).id)), z(Re, rt);
        }), w(Te);
        var Ue = x(Te, 2);
        {
          var Ke = (Re) => {
            var Ce = xk(), rt = S(Ce), Tt = x(S(rt), 2), hn = S(Tt, true);
            w(Tt);
            var qt = x(Tt, 2);
            {
              var Ot = (it) => {
                const bt = pe(() => i(O));
                var Tn = Sk(), kn = wt(Tn);
                {
                  var Nn = (I) => {
                    var j = gk(), xe = x(wt(j)), $e = S(xe, true);
                    w(xe), ce((We) => ee($e, We), [
                      () => wi(i(bt).city.score)
                    ]), z(I, j);
                  };
                  Le(kn, (I) => {
                    i(bt).city.score !== void 0 && I(Nn);
                  });
                }
                var fn = x(kn, 2);
                {
                  var Vn = (I) => {
                    var j = yk(), xe = x(wt(j)), $e = S(xe, true);
                    w(xe), ce((We) => ee($e, We), [
                      () => {
                        var _a;
                        return ((_a = Ho.find((We) => We.value === i(bt).city.level)) == null ? void 0 : _a.label) ?? i(bt).city.level;
                      }
                    ]), z(I, j);
                  };
                  Le(fn, (I) => {
                    i(bt).city.level !== void 0 && I(Vn);
                  });
                }
                var Ye = x(fn, 2);
                {
                  var Rn = (I) => {
                    var j = bk(), xe = x(wt(j)), $e = S(xe);
                    w(xe), ce((We) => ee($e, `${We ?? ""}${i(bt).ui.paused ? ", paused" : ""}`), [
                      () => Vs(i(bt).ui.speed).label
                    ]), z(I, j);
                  };
                  Le(Ye, (I) => {
                    var _a;
                    ((_a = i(bt).ui) == null ? void 0 : _a.speed) && I(Rn);
                  });
                }
                var $n = x(Ye, 2);
                {
                  var Yt = (I) => {
                    var j = wk(), xe = x(wt(j)), $e = S(xe, true);
                    w(xe), ce(() => {
                      var _a;
                      return ee($e, ((_a = wr[i(bt).ui.tile_set]) == null ? void 0 : _a.label) ?? i(bt).ui.tile_set);
                    }), z(I, j);
                  };
                  Le($n, (I) => {
                    var _a;
                    ((_a = i(bt).ui) == null ? void 0 : _a.tile_set) !== void 0 && I(Yt);
                  });
                }
                var Cn = x($n, 2);
                {
                  var Xn = (I) => {
                    var j = kk(), xe = x(wt(j)), $e = S(xe, true);
                    w(xe), ce((We) => ee($e, We), [
                      () => {
                        var _a;
                        return ((_a = va(i(bt).ui.overlay)) == null ? void 0 : _a.label) ?? i(bt).ui.overlay;
                      }
                    ]), z(I, j);
                  };
                  Le(Cn, (I) => {
                    var _a;
                    ((_a = i(bt).ui) == null ? void 0 : _a.overlay) && I(Xn);
                  });
                }
                var Kn = x(Cn, 2);
                {
                  var nr = (I) => {
                    var j = _k(), xe = x(wt(j)), $e = S(xe, true);
                    w(xe), ce((We) => ee($e, We), [
                      () => wi(i(bt).messages.length)
                    ]), z(I, j);
                  };
                  Le(Kn, (I) => {
                    var _a;
                    ((_a = i(bt).messages) == null ? void 0 : _a.length) && I(nr);
                  });
                }
                z(it, Tn);
              };
              Le(qt, (it) => {
                i(O) && it(Ot);
              });
            }
            w(rt);
            var $t = x(rt, 2), ut = S($t), tn = x(ut, 2), nn = x(tn, 2), ln = x(nn, 2);
            w($t), w(Ce), ce((it) => {
              ee(hn, it), ae(tn, "title", `Save the game as it is now over ${i(N).name ?? ""}`);
            }, [
              () => new Date(i(N).savedAt).toLocaleString()
            ]), re("click", ut, () => ke(i(N).id)), re("click", tn, () => T(i(N))), re("click", nn, () => Ee(i(N).id)), re("click", ln, K), z(Re, Ce);
          };
          Le(Ue, (Re) => {
            i(N) && Re(Ke);
          });
        }
        z(Y, ge);
      }, fe = (Y) => {
        var ge = Ek();
        z(Y, ge);
      };
      Le(oe, (Y) => {
        i(t).length ? Y(W) : Y(fe, -1);
      });
    }
    w(He);
    var te = x(He, 2), De = x(S(te), 2), Oe = S(De), lt = S(Oe);
    lt.value = lt.__value = "";
    var Je = x(lt);
    Ze(Je, 17, () => i(v), (Y) => Y.path, (Y, ge) => {
      var Te = Ak(), Ue = S(Te, true);
      w(Te);
      var Ke = {};
      ce(() => {
        ee(Ue, i(ge).name), Ke !== (Ke = i(ge).path) && (Te.value = (Te.__value = i(ge).path) ?? "");
      }), z(Y, Te);
    }), w(Oe);
    var Xe = x(Oe, 2), Me = S(Xe);
    Me.value = Me.__value = "";
    var xt = x(Me);
    Ze(xt, 17, () => i(g), (Y) => Y.path, (Y, ge) => {
      var Te = Mk(), Ue = S(Te, true);
      w(Te);
      var Ke = {};
      ce(() => {
        ee(Ue, i(ge).name), Ke !== (Ke = i(ge).path) && (Te.value = (Te.__value = i(ge).path) ?? "");
      }), z(Y, Te);
    }), w(Xe);
    var Qe = x(Xe, 2);
    {
      var ct = (Y) => {
        var ge = Ck(), Te = S(ge);
        Te.value = Te.__value = "";
        var Ue = x(Te);
        Ze(Ue, 17, () => i(t), (Ke) => Ke.id, (Ke, Re) => {
          var Ce = Pk(), rt = S(Ce, true);
          w(Ce);
          var Tt = {};
          ce(() => {
            ee(rt, i(Re).name), Tt !== (Tt = i(Re).id) && (Ce.value = (Ce.__value = i(Re).id) ?? "");
          }), z(Ke, Ce);
        }), w(ge), re("change", ge, () => ue(i(u))), Ra(ge, () => i(u), (Ke) => C(u, Ke)), z(Y, ge);
      };
      Le(Qe, (Y) => {
        i(t).length && Y(ct);
      });
    }
    var an = x(Qe, 2);
    w(De), w(te);
    var Gt = x(te, 2);
    {
      var me = (Y) => {
        var ge = Lk(), Te = S(ge, true);
        w(ge), ce(() => ee(Te, i(s))), z(Y, ge);
      };
      Le(Gt, (Y) => {
        i(s) && Y(me);
      });
    }
    w(se), ce(() => ae(Q, "placeholder", le.cityName || "My City")), nh(Q, () => i(r), (Y) => C(r, Y)), re("click", ye, B), re("click", U, he), re("click", q, _e3), re("click", Pe, () => {
      var _a;
      return (_a = i(o)) == null ? void 0 : _a.click();
    }), re("change", Be, (Y) => {
      var _a;
      return D((_a = Y.currentTarget.files) == null ? void 0 : _a[0]);
    }), re("change", Oe, () => V(i(l))), Ra(Oe, () => i(l), (Y) => C(l, Y)), re("change", Xe, () => V(i(l))), Ra(Xe, () => i(l), (Y) => C(l, Y)), re("click", an, H), z(n, se), St();
  }
  wn([
    "click",
    "change",
    "dblclick"
  ]);
  const Bs = {
    helicopter: 2,
    monster: 5,
    tornado: 6
  }, Ok = {
    21: Bs.monster,
    22: Bs.tornado,
    41: Bs.helicopter
  }, Fk = (n) => Ok[n.index] ?? null, Qf = (n) => n.important || mv.has(n.index), Dk = (n) => ah.has(n.index), si = () => le.messageLog.filter(Qf), zr = Wt({
    at: null
  }), cr = {
    get list() {
      return si();
    },
    get index() {
      const n = si().length;
      return zr.at === null ? n - 1 : Math.min(zr.at, n - 1);
    },
    get current() {
      return si()[this.index] ?? null;
    },
    get following() {
      return zr.at === null;
    },
    previous() {
      const n = this.index;
      n > 0 && (zr.at = n - 1);
    },
    next() {
      const n = this.index, e = si().length;
      zr.at = n + 1 >= e - 1 ? null : n + 1;
    },
    newest() {
      zr.at = null;
    },
    hold(n) {
      n >= 0 && (zr.at = n);
    },
    show(n) {
      const e = si();
      for (let t = e.length - 1; t >= 0; t--) if (e[t].index === n) return zr.at = t === e.length - 1 ? null : t, true;
      return false;
    }
  };
  var Nk = Z('<button type="button" class="svelte-1dqtq2z"> </button>'), $k = Z('<div data-panel-body="disasters"><section class="group"><h3 class="group-title">Do not click!</h3> <div class="indent buttons svelte-1dqtq2z"></div></section> <label class="check svelte-1dqtq2z"><input type="checkbox"/> Disasters also happen on their own</label></div>');
  function Bk(n, e) {
    _t(e, true);
    const t = pe(() => {
      var _a;
      le.optionsRevision;
      const g = (_a = le.attachedSimulator) == null ? void 0 : _a.micropolis;
      return g ? Ch.disasters.get(g) : false;
    }), r = {
      monster: 21,
      tornado: 22
    };
    async function s(g) {
      var _a;
      const y = await en.dispatch(`disaster.${g}`, {
        source: "panel"
      });
      if (y.handled !== false) {
        const _ = le.messageX, E = le.messageY;
        _ >= 0 && E >= 0 && le.panMapTo(_, E, true), Ws("notice");
        return;
      }
      if ((_a = y.data) == null ? void 0 : _a.busy) {
        Hg(), r[g] !== void 0 && cr.show(r[g]) && Ws("notice"), Vt.setLastToolFeedback(y.message ?? null);
        return;
      }
      y.message && (Th(), Vt.setLastToolFeedback(y.message));
    }
    async function o(g) {
      await en.dispatch("options.set", {
        source: "panel",
        args: {
          option: "disasters",
          on: g
        }
      }), le.bumpOptions();
    }
    var l = $k(), u = S(l), d = x(S(u), 2);
    Ze(d, 21, () => Gl, (g) => g.id, (g, y) => {
      var _ = Nk(), E = S(_, true);
      w(_), ce(() => ee(E, i(y).label)), re("click", _, () => s(i(y).id)), z(g, _);
    }), w(d), w(u);
    var f = x(u, 2), v = S(f);
    Nt(v), un(), w(f), w(l), ce(() => Hn(v, i(t))), re("change", v, (g) => o(g.currentTarget.checked)), z(n, l), St();
  }
  wn([
    "click",
    "change"
  ]);
  const Uk = [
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
  function Wk() {
    try {
      for (const n of Uk) localStorage.removeItem(n);
    } catch {
    }
    location.reload();
  }
  function zk(n) {
    for (const e of Pi) e.set(n, e.normal);
  }
  var jk = Z('<label class="check svelte-1kbrrw1"><input type="checkbox"/> <span> </span></label>'), Hk = Z("<option> </option>"), Vk = Z('<label class="check svelte-1kbrrw1"><input type="radio" name="game-level"/> </label>'), qk = Z('<a target="_blank" rel="noopener" class="svelte-1kbrrw1"> </a>'), Yk = Z('<div data-panel-body="options"><section class="group"><h3 class="group-title">Options</h3> <div class="indent list svelte-1kbrrw1"></div></section> <section class="group"><h3 class="group-title">Tile set</h3> <div class="indent"><select aria-label="Tile set" class="svelte-1kbrrw1"></select></div></section> <section class="group"><h3 class="group-title">Game level</h3> <div class="indent levels svelte-1kbrrw1" role="radiogroup" aria-label="Game level"></div></section> <section class="group"><h3 class="group-title">Map drawing</h3> <div class="indent"><p class="renderer-now svelte-1kbrrw1"><!></p> <p class="renderer-try svelte-1kbrrw1">Try another in a new tab; this city stays here.</p> <div class="renderer-links svelte-1kbrrw1"><a target="_blank" rel="noopener" title="WebGPU, else WebGL 2, else Canvas 2D" class="svelte-1kbrrw1">Best</a> <!></div></div></section> <section class="group"><h3 class="group-title">Start fresh</h3> <div class="indent resets svelte-1kbrrw1"><button type="button" title="The options above to their starting values, and the tile set to Classic; the level stays">Reset Options</button> <button type="button" title="Panels, tool palette, overlay, sound and voice as a new player finds them; saved games are kept. Adding ?reset to the address does the same.">Reset Interface</button></div></section></div>');
  function Gk(n, e) {
    _t(e, true);
    function t(D) {
      const V = new URL(location.href);
      return D ? V.searchParams.set("renderer", Ju[D]) : V.searchParams.delete("renderer"), V.toString();
    }
    function r() {
      const D = le.attachedSimulator;
      (D == null ? void 0 : D.micropolis) && (zk(D.micropolis), D.setTileSet(0), Tc(0), le.bumpOptions());
    }
    function s() {
      confirm("Reset the interface? The panels, the tool palette, the overlay, sound and the voice go back to how a new player finds them. Your saved games are kept.") && Wk();
    }
    const o = pe(() => {
      var _a;
      le.optionsRevision, le.gameLevel;
      const D = (_a = le.attachedSimulator) == null ? void 0 : _a.micropolis;
      return {
        on: Object.fromEntries(Pi.map((V) => [
          V.id,
          D ? V.get(D) : false
        ])),
        level: le.gameLevel
      };
    });
    async function l(D, V) {
      await en.dispatch("options.set", {
        source: "panel",
        args: {
          option: D,
          on: V
        }
      }), le.bumpOptions();
    }
    async function u(D) {
      await en.dispatch("options.level", {
        source: "panel",
        args: {
          level: D.toLowerCase()
        }
      }), le.syncFromEngine();
    }
    var d = Yk(), f = S(d), v = x(S(f), 2);
    Ze(v, 21, () => Pi, (D) => D.id, (D, V) => {
      var ue = jk(), H = S(ue);
      Nt(H);
      var se = x(H, 2), ve = S(se, true);
      w(se), w(ue), ce(() => {
        ae(ue, "title", i(V).about), Hn(H, i(o).on[i(V).id]), ee(ve, i(V).label);
      }), re("change", H, (ie) => l(i(V).id, ie.currentTarget.checked)), z(D, ue);
    }), w(v), w(f);
    var g = x(f, 2), y = x(S(g), 2), _ = S(y);
    Ze(_, 21, () => wr, (D) => D.id, (D, V) => {
      var ue = Hk(), H = S(ue, true);
      w(ue);
      var se = {};
      ce(() => {
        ee(H, i(V).label), se !== (se = i(V).id) && (ue.value = (ue.__value = i(V).id) ?? "");
      }), z(D, ue);
    }), w(_);
    var E;
    ps(_), w(y), w(g);
    var p = x(g, 2), A = x(S(p), 2);
    Ze(A, 21, () => Ho, (D) => D.value, (D, V) => {
      var ue = Vk(), H = S(ue);
      Nt(H);
      var se = x(H);
      w(ue), ce(() => {
        Hn(H, i(o).level === i(V).value), ee(se, ` ${i(V).label ?? ""}`);
      }), re("change", H, () => u(i(V).label)), z(D, ue);
    }), w(A), w(p);
    var L = x(p, 2), T = x(S(L), 2), B = S(T), P = S(B);
    {
      var O = (D) => {
        var V = Co();
        ce(() => ee(V, `Drawn with ${to[mi.backend] ?? ""}${mi.forced ? ", as the address asks" : ", the best this browser offers"}.`)), z(D, V);
      }, N = (D) => {
        var V = Co("Not drawn yet.");
        z(D, V);
      };
      Le(P, (D) => {
        mi.backend ? D(O) : D(N, -1);
      });
    }
    w(B);
    var G = x(B, 4), K = S(G), ke = x(K, 2);
    Ze(ke, 16, () => Object.keys(to), (D) => D, (D, V) => {
      var ue = qk(), H = S(ue, true);
      w(ue), ce((se) => {
        ae(ue, "href", se), ae(ue, "title", `?renderer=${Ju[V]}: ${to[V]} only, no fallback`), ee(H, to[V]);
      }, [
        () => t(V)
      ]), z(D, ue);
    }), w(G), w(T), w(L);
    var Se = x(L, 2), Ee = x(S(Se), 2), he = S(Ee), _e3 = x(he, 2);
    w(Ee), w(Se), w(d), ce((D) => {
      var _a, _b2, _c2;
      E !== (E = (_a = wr[le.tileSet]) == null ? void 0 : _a.id) && (_.value = (_.__value = (_b2 = wr[le.tileSet]) == null ? void 0 : _b2.id) ?? "", Xr(_, (_c2 = wr[le.tileSet]) == null ? void 0 : _c2.id)), ae(K, "href", D);
    }, [
      () => t(null)
    ]), re("change", _, (D) => void en.dispatch("tile-set.set", {
      source: "panel",
      args: {
        set: D.currentTarget.value
      }
    })), re("click", he, r), re("click", _e3, s), z(n, d), St();
  }
  wn([
    "change",
    "click"
  ]);
  var Xk = Z("<span> </span>"), Kk = Z('<div data-panel-body="speed"><section class="group"><h3 class="group-title">Speed</h3> <label class="indent speed svelte-pp38xc"><span class="name"> </span> <span class="rate svelte-pp38xc" title="Simulation steps a second"> </span> <kbd title="Its key" class="svelte-pp38xc"> </kbd> <input type="range" min="0" step="1" class="svelte-pp38xc"/> <span class="notches svelte-pp38xc" aria-hidden="true"></span></label></section> <label class="pause svelte-pp38xc"><input type="checkbox"/> Pause <kbd class="svelte-pp38xc">0</kbd></label></div>');
  function Jk(n, e) {
    _t(e, true);
    const t = pe(() => Vs(le.speedId)), r = pe(() => kr.indexOf(i(t))), s = (B) => {
      const P = kr[B];
      P && P.id !== le.speedId && en.dispatch(`sim.speed.${P.id}`, {
        source: "panel"
      });
    }, o = () => void en.dispatch("sim.toggle-pause", {
      source: "panel"
    });
    var l = Kk(), u = S(l), d = x(S(u), 2), f = S(d), v = S(f, true);
    w(f);
    var g = x(f, 2), y = S(g);
    w(g);
    var _ = x(g, 2), E = S(_, true);
    w(_);
    var p = x(_, 2);
    Nt(p);
    var A = x(p, 2);
    Ze(A, 23, () => kr, (B) => B.id, (B, P, O) => {
      var N = Xk();
      let G;
      var K = S(N, true);
      w(N), ce(() => {
        ae(N, "title", i(P).label), G = nt(N, 1, "svelte-pp38xc", null, G, {
          on: i(O) === i(r)
        }), ee(K, i(P).key);
      }), z(B, N);
    }), w(A), w(d), w(u);
    var L = x(u, 2), T = S(L);
    Nt(T), un(2), w(L), w(l), ce((B) => {
      ee(v, i(t).label), ee(y, `${B ?? ""} steps/s`), ee(E, i(t).key), ae(p, "max", kr.length - 1), jn(p, i(r)), ae(p, "aria-valuetext", i(t).label), Hn(T, le.simPaused);
    }, [
      () => Math.round(rh(i(t)))
    ]), re("input", p, (B) => s(Number(B.currentTarget.value))), re("change", T, o), z(n, l), St();
  }
  wn([
    "input",
    "change"
  ]);
  const Qk = [
    "Crime",
    "Pollution",
    "Housing costs",
    "Taxes",
    "Traffic",
    "Unemployment",
    "Fires"
  ], Zk = [
    "Village",
    "Town",
    "City",
    "Capital",
    "Metropolis",
    "Megalopolis"
  ], e_ = [
    "Easy",
    "Medium",
    "Hard"
  ], Dd = (n) => (n == null ? void 0 : n.value) ?? Number(n);
  function Zf() {
    var _a;
    le.evaluationRevision, le.cityPop, le.cityScore;
    const n = ((_a = le.attachedSimulator) == null ? void 0 : _a.micropolis) ?? null;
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
        name: Qk[o] ?? `Problem ${o}`,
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
      cityClass: Zk[Dd(n.cityClass)] ?? "",
      gameLevel: e_[Dd(n.gameLevel)] ?? "",
      score: n.cityScore,
      scoreChange: n.cityScoreDelta
    };
  }
  var t_ = Z("<dt> </dt> <dd> </dd>", 1), n_ = Z('<dl class="rows"></dl>'), r_ = Z('<p class="none">No complaints yet.</p>'), s_ = Z('<div data-panel-body="evaluation"><section class="group"><h3 class="group-title">Public opinion</h3> <p class="question indent">Is the mayor doing a good job?</p> <dl class="rows"><dt>Yes</dt> <dd> </dd> <dt>No</dt> <dd> </dd></dl></section> <section class="group"><h3 class="group-title">Worst problems</h3> <!></section> <section class="group"><h3 class="group-title">Statistics</h3> <dl class="rows"><dt>Population</dt> <dd> </dd> <dt>Net migration</dt> <dd> </dd> <dt>Assessed value</dt> <dd> </dd> <dt>Category</dt> <dd> </dd> <dt>Game level</dt> <dd> </dd></dl></section> <section class="group"><h3 class="group-title">Score</h3> <dl class="rows"><dt>Overall</dt> <dd> </dd> <dt>Annual change</dt> <dd> </dd></dl></section></div>');
  function i_(n, e) {
    _t(e, true);
    const t = pe(Zf);
    var r = s_(), s = S(r), o = x(S(s), 4), l = x(S(o), 2), u = S(l);
    w(l);
    var d = x(l, 4), f = S(d);
    w(d), w(o), w(s);
    var v = x(s, 2), g = x(S(v), 2);
    {
      var y = (se) => {
        var ve = n_();
        Ze(ve, 21, () => i(t).problems, (ie) => ie.name, (ie, we) => {
          var Q = t_(), de = wt(Q), ye = S(de, true);
          w(de);
          var U = x(de, 2), q = S(U);
          w(U), ce(() => {
            ee(ye, i(we).name), ee(q, `${i(we).percent ?? ""}%`);
          }), z(ie, Q);
        }), w(ve), z(se, ve);
      }, _ = (se) => {
        var ve = r_();
        z(se, ve);
      };
      Le(g, (se) => {
        i(t).problems.length ? se(y) : se(_, -1);
      });
    }
    w(v);
    var E = x(v, 2), p = x(S(E), 2), A = x(S(p), 2), L = S(A, true);
    w(A);
    var T = x(A, 4);
    let B;
    var P = S(T, true);
    w(T);
    var O = x(T, 4), N = S(O, true);
    w(O);
    var G = x(O, 4), K = S(G, true);
    w(G);
    var ke = x(G, 4), Se = S(ke, true);
    w(ke), w(p), w(E);
    var Ee = x(E, 2), he = x(S(Ee), 2), _e3 = x(S(he), 2), D = S(_e3, true);
    w(_e3);
    var V = x(_e3, 4);
    let ue;
    var H = S(V, true);
    w(V), w(he), w(Ee), w(r), ce((se, ve, ie, we, Q) => {
      ee(u, `${i(t).yes ?? ""}%`), ee(f, `${i(t).no ?? ""}%`), ee(L, se), B = nt(T, 1, "", null, B, {
        positive: i(t).migration > 0,
        negative: i(t).migration < 0
      }), ee(P, ve), ee(N, ie), ee(K, i(t).cityClass), ee(Se, i(t).gameLevel), ee(D, we), ue = nt(V, 1, "", null, ue, {
        positive: i(t).scoreChange > 0,
        negative: i(t).scoreChange < 0
      }), ee(H, Q);
    }, [
      () => wi(i(t).population),
      () => Sd(i(t).migration),
      () => Ar(i(t).assessedValue),
      () => wi(i(t).score),
      () => Sd(i(t).scoreChange)
    ]), z(n, r), St();
  }
  const Si = [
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
  ], o_ = {
    ten: "10 years",
    "hundred-twenty": "120 years"
  }, a_ = {
    ten: 0,
    "hundred-twenty": 1
  }, Nd = [
    "res",
    "com",
    "ind"
  ];
  function l_(n) {
    var _a;
    le.historyRevision, le.cityTime;
    const e = ((_a = le.attachedSimulator) == null ? void 0 : _a.micropolis) ?? null;
    if (!e) return [];
    const t = /* @__PURE__ */ new Map();
    for (const o of Si) {
      const l = e.getHistorySeries(o.type, a_[n]);
      t.set(o.id, l.slice().reverse());
    }
    const r = Math.max(...Nd.flatMap((o) => t.get(o))), s = r > 128 ? 128 / r : 1;
    return Si.map((o) => {
      const l = Nd.includes(o.id) ? s : 1;
      return {
        info: o,
        values: t.get(o.id).map((u) => Math.max(0, Math.min(255, u * l)) / 256)
      };
    });
  }
  var c_ = or('<line x1="0" stroke="#a0a0a0" stroke-width="0.5" vector-effect="non-scaling-stroke"></line>'), u_ = or('<polyline fill="none" stroke-width="2" vector-effect="non-scaling-stroke"></polyline>'), d_ = Z('<label class="svelte-13wj123"><input type="radio" name="graph-scale"/> </label>'), h_ = Z('<span class="shown-count svelte-13wj123"> </span>'), f_ = Z('<label class="key svelte-13wj123"><input type="checkbox"/> <span class="swatch svelte-13wj123"></span> </label>'), p_ = Z('<div class="legend svelte-13wj123"></div>'), m_ = Z('<div class="graph svelte-13wj123" data-panel-body="graph"><svg preserveAspectRatio="none" role="img" aria-label="City history graph" class="svelte-13wj123"><rect fill="#bfbfbf"></rect><!><!></svg> <div role="separator" aria-orientation="horizontal" aria-label="Make the graph taller or shorter" title="Drag to make the graph taller or shorter; double-click for its own height"></div> <div class="scales svelte-13wj123" role="radiogroup" aria-label="Time span"></div> <button type="button" class="fold svelte-13wj123"><span aria-hidden="true">\u25B8</span> Histories <!></button> <!></div>');
  function v_(n, e) {
    var _a;
    _t(e, true);
    let t = ne(false);
    const r = "micropolis-graph-histories-folded";
    let s = ne(((_a = globalThis.localStorage) == null ? void 0 : _a.getItem(r)) === "1");
    function o() {
      C(s, !i(s));
      try {
        i(s) ? localStorage.setItem(r, "1") : localStorage.removeItem(r);
      } catch {
      }
    }
    function l(he) {
      if (he.button !== 0) return;
      const _e3 = he.currentTarget, D = _e3.closest(".body");
      if (!D) return;
      he.preventDefault(), _e3.setPointerCapture(he.pointerId), C(t, true);
      const V = he.clientY, ue = D.getBoundingClientRect().height, H = (ve) => ls("graph", ue + (ve.clientY - V)), se = () => {
        C(t, false), _e3.removeEventListener("pointermove", H), _e3.removeEventListener("pointerup", se), _e3.removeEventListener("pointercancel", se);
      };
      _e3.addEventListener("pointermove", H), _e3.addEventListener("pointerup", se), _e3.addEventListener("pointercancel", se);
    }
    let u = ne("ten"), d = Wt({
      res: true,
      com: true,
      ind: true,
      money: true,
      crime: true,
      pollution: true
    });
    const f = pe(() => l_(i(u))), v = 240, g = 128;
    function y(he) {
      const _e3 = he.length > 1 ? v / (he.length - 1) : v;
      return he.map((D, V) => `${(V * _e3).toFixed(1)},${(g - D * g).toFixed(1)}`).join(" ");
    }
    var _ = m_(), E = S(_);
    ae(E, "viewBox", "0 0 240 128");
    var p = S(E);
    ae(p, "width", v), ae(p, "height", g);
    var A = x(p);
    Ze(A, 16, () => [
      0.25,
      0.5,
      0.75
    ], (he) => he, (he, _e3) => {
      var D = c_();
      ae(D, "x2", v), ce(() => {
        ae(D, "y1", g * _e3), ae(D, "y2", g * _e3);
      }), z(he, D);
    });
    var L = x(A);
    Ze(L, 17, () => i(f), (he) => he.info.id, (he, _e3) => {
      var D = tr(), V = wt(D);
      {
        var ue = (H) => {
          var se = u_();
          ce((ve) => {
            ae(se, "points", ve), ae(se, "stroke", i(_e3).info.colour);
          }, [
            () => y(i(_e3).values)
          ]), z(H, se);
        };
        Le(V, (H) => {
          d[i(_e3).info.id] && H(ue);
        });
      }
      z(he, D);
    }), w(E);
    var T = x(E, 2);
    let B;
    var P = x(T, 2);
    Ze(P, 21, () => Object.entries(o_), ([he, _e3]) => he, (he, _e3) => {
      var D = pe(() => wl(i(_e3), 2));
      let V = () => i(D)[0], ue = () => i(D)[1];
      var H = d_(), se = S(H);
      Nt(se);
      var ve = x(se);
      w(H), ce(() => {
        jn(se, V()), Hn(se, i(u) === V()), ee(ve, ` ${ue() ?? ""}`);
      }), re("change", se, () => C(u, V(), true)), z(he, H);
    }), w(P);
    var O = x(P, 2), N = S(O);
    let G;
    var K = x(N, 2);
    {
      var ke = (he) => {
        var _e3 = h_(), D = S(_e3);
        w(_e3), ce((V) => ee(D, `${V ?? ""} of ${Si.length ?? ""} shown`), [
          () => Si.filter((V) => d[V.id]).length
        ]), z(he, _e3);
      };
      Le(K, (he) => {
        i(s) && he(ke);
      });
    }
    w(O);
    var Se = x(O, 2);
    {
      var Ee = (he) => {
        var _e3 = p_();
        Ze(_e3, 21, () => Si, (D) => D.id, (D, V) => {
          var ue = f_(), H = S(ue);
          Nt(H);
          var se = x(H, 2);
          let ve;
          var ie = x(se);
          w(ue), ce(() => {
            Hn(H, d[i(V).id]), ve = Dt(se, "", ve, {
              background: i(V).colour
            }), ee(ie, ` ${i(V).label ?? ""}`);
          }), re("change", H, (we) => d[i(V).id] = we.currentTarget.checked), z(D, ue);
        }), w(_e3), z(he, _e3);
      };
      Le(Se, (he) => {
        i(s) || he(Ee);
      });
    }
    w(_), ce(() => {
      B = nt(T, 1, "split svelte-13wj123", null, B, {
        active: i(t)
      }), ae(O, "aria-expanded", !i(s)), ae(O, "title", i(s) ? "Show the histories to choose from" : "Fold the histories away"), G = nt(N, 1, "chevron svelte-13wj123", null, G, {
        open: !i(s)
      });
    }), re("pointerdown", T, l), re("dblclick", T, () => ls("graph", null)), re("click", O, o), z(n, _), St();
  }
  wn([
    "pointerdown",
    "dblclick",
    "change",
    "click"
  ]);
  var g_ = Z('<button type="button" class="text place svelte-61lacj" title="Go there"> </button>'), y_ = Z('<span class="text svelte-61lacj"> </span>'), b_ = Z('<li><span class="when svelte-61lacj"> </span> <!></li>'), w_ = Z('<ol class="svelte-61lacj"></ol>'), k_ = Z('<p class="none svelte-61lacj">No messages yet.</p>'), __ = Z('<div class="messages svelte-61lacj" data-panel-body="messages"><!></div>');
  function S_(n, e) {
    _t(e, true);
    const t = pe(() => [
      ...le.messageLog
    ].reverse());
    var r = __(), s = S(r);
    {
      var o = (u) => {
        var d = w_();
        Ze(d, 23, () => i(t), (f, v) => i(t).length - v, (f, v) => {
          var g = b_();
          let y;
          var _ = S(g), E = S(_, true);
          w(_);
          var p = x(_, 2);
          {
            var A = (T) => {
              var B = g_(), P = S(B, true);
              w(B), ce((O) => ee(P, O), [
                () => Us(i(v).index)
              ]), re("click", B, () => le.panMapTo(i(v).x, i(v).y, true)), z(T, B);
            }, L = (T) => {
              var B = y_(), P = S(B, true);
              w(B), ce((O) => ee(P, O), [
                () => Us(i(v).index)
              ]), z(T, B);
            };
            Le(p, (T) => {
              i(v).x >= 0 && i(v).y >= 0 ? T(A) : T(L, -1);
            });
          }
          w(g), ce((T) => {
            y = nt(g, 1, "svelte-61lacj", null, y, {
              important: i(v).important
            }), ee(E, T);
          }, [
            () => qc(i(v).month, i(v).year)
          ]), z(f, g);
        }), w(d), z(u, d);
      }, l = (u) => {
        var d = k_();
        z(u, d);
      };
      Le(s, (u) => {
        i(t).length ? u(o) : u(l, -1);
      });
    }
    w(r), z(n, r), St();
  }
  wn([
    "click"
  ]);
  const x_ = "" + new URL("../assets/tilessm.CqZprp4v.png", import.meta.url).href;
  var T_ = Z("<option> </option>"), E_ = Z('<span class="swatch svelte-6tafd5" title="Falling"></span>'), A_ = Z('<span class="swatch svelte-6tafd5" title="More of it, more of these pixels"></span> <!>', 1), M_ = Z('<div data-panel-body="map" class="map-panel svelte-6tafd5"><label class="choose svelte-6tafd5"><span>Overlay:</span> <button type="button" class="pie-button svelte-6tafd5" title="Choose an overlay from a pie menu" aria-label="Choose an overlay from a pie menu">\u{1F967}</button> <select class="svelte-6tafd5"><option>None</option><!></select> <!></label> <div class="map svelte-6tafd5" role="img" aria-label="The whole city; press or drag to move the map there"><canvas></canvas> <canvas class="over svelte-6tafd5"></canvas></div></div> <!>', 1);
  function P_(n, e) {
    _t(e, true);
    const t = gs({
      count: 10,
      first: 0,
      clockwise: true,
      label: "Overlay",
      note: `Point to see one on the map,
let go to keep it`
    }, [
      ...Po.slice(0, 5).map((me) => ({
        label: me.label,
        about: me.about,
        action: `overlay:${me.id}`
      })),
      {
        label: "None",
        about: "Just the city",
        action: "overlay:"
      },
      ...Po.slice(5).map((me) => ({
        label: me.label,
        about: me.about,
        action: `overlay:${me.id}`
      }))
    ]);
    let r = ne(null);
    kt(() => {
      if (i(r)) return Xo();
    });
    let s = ne(true), o = "";
    function l(me) {
      Wo(me), di(typeof (me == null ? void 0 : me.action) == "string" ? me.action.replace(/^overlay:/, "") : o);
    }
    function u(me) {
      o = br.id, me.preventDefault(), me.currentTarget.setPointerCapture(me.pointerId), C(s, true), C(r, {
        x: me.clientX,
        y: me.clientY
      }, true);
    }
    function d(me) {
      if (me.key !== "Enter" && me.key !== " ") return;
      me.preventDefault();
      const Y = me.currentTarget.getBoundingClientRect();
      o = br.id, C(s, false), C(r, {
        x: Y.left + Y.width / 2,
        y: Y.top + Y.height / 2
      }, true);
    }
    function f(me, Y) {
      C(r, null), zo(), typeof (Y == null ? void 0 : Y.action) == "string" && di(Y.action.replace(/^overlay:/, ""));
    }
    function v() {
      C(r, null), di(o), jo();
    }
    const g = 3, y = 1023, _ = 250, E = 100;
    let p = ne(null), A = ne(null), L = ne(null), T = ne(120), B = ne(100), P = ne(Wt({
      left: 0,
      top: 0,
      width: 0,
      height: 0
    }));
    const O = pe(() => va(br.id));
    let N = null, G = 0, K = null;
    async function ke() {
      const me = new Image();
      me.crossOrigin = "anonymous", me.src = x_, await me.decode();
      const Y = document.createElement("canvas");
      Y.width = me.width, Y.height = me.height;
      const ge = Y.getContext("2d");
      ge.drawImage(me, 0, 0);
      const Te = new Uint32Array(ge.getImageData(0, 0, me.width, me.height).data.buffer);
      G = Math.floor(me.height / g), N = new Uint32Array(G * g * g);
      for (let Ue = 0; Ue < G; Ue++) for (let Ke = 0; Ke < g; Ke++) for (let Re = 0; Re < g; Re++) N[Ue * 9 + Ke * g + Re] = Te[(Ue * g + Ke) * me.width + Re];
    }
    function Se() {
      const me = le.memory.mapU16, Y = le.memory.bounds();
      if (!me || !Y || !N || !i(A)) return;
      (Y.w !== i(T) || Y.h !== i(B)) && (C(T, Y.w, true), C(B, Y.h, true));
      const ge = i(T) * g, Te = i(B) * g;
      (!K || K.width !== ge || K.height !== Te) && (K = new ImageData(ge, Te));
      const Ue = new Uint32Array(K.data.buffer);
      for (let Ke = 0; Ke < i(T); Ke++) for (let Re = 0; Re < i(B); Re++) {
        let Ce = me[Ke * i(B) + Re] & y;
        Ce >= G && (Ce = 0);
        const rt = Ce * 9, Tt = Re * g * ge + Ke * g;
        for (let hn = 0; hn < g; hn++) for (let qt = 0; qt < g; qt++) Ue[Tt + hn * ge + qt] = N[rt + hn * g + qt];
      }
      (i(A).width !== ge || i(A).height !== Te) && (i(A).width = ge, i(A).height = Te, Ee()), i(A).getContext("2d").putImageData(K, 0, 0);
    }
    function Ee() {
      if (!i(p) || !i(A) || !i(L) || !i(A).width) return;
      const me = i(p).getBoundingClientRect(), Y = Math.min(me.width / i(A).width, me.height / i(A).height), ge = i(A).width * Y, Te = i(A).height * Y;
      C(P, {
        left: (me.width - ge) / 2,
        top: (me.height - Te) / 2,
        width: ge,
        height: Te
      }, true), C(ve, Y < 1);
      const Ue = window.devicePixelRatio || 1, Ke = Math.max(1, Math.round(ge * Ue)), Re = Math.max(1, Math.round(Te * Ue));
      (i(L).width !== Ke || i(L).height !== Re) && (i(L).width = Ke, i(L).height = Re), se();
    }
    let he = null, _e3 = null, D = null, V = 2654435769;
    function ue() {
      return V ^= V << 13, V ^= V >>> 17, V ^= V << 5, (V >>> 0) / 4294967296;
    }
    function H() {
      var _a;
      const me = (_a = le.simulator) == null ? void 0 : _a.micropolis;
      if (!i(O) || !(me == null ? void 0 : me.getDataMap)) {
        he = null;
        return;
      }
      const Y = me.getDataMap(i(O).which);
      (Y == null ? void 0 : Y.data) && (_e3 = {
        data: [],
        blockSize: Y.blockSize,
        width: Y.width,
        height: Y.height
      }, he = hk(i(O), Y));
    }
    function se() {
      if (!i(L) || !i(L).width) return;
      const me = i(L).getContext("2d"), Y = i(L).width, ge = i(L).height;
      if (me.clearRect(0, 0, Y, ge), i(O) && he && _e3) {
        (!D || D.width !== Y || D.height !== ge) && (D = new ImageData(Y, ge));
        const Tt = new Uint32Array(D.data.buffer);
        Tt.fill(0);
        const hn = Fd(i(O).color), qt = Fd(i(O).negative ?? i(O).color), Ot = _e3.blockSize, $t = _e3.height, ut = i(T) / Y, tn = i(B) / ge;
        for (let nn = 0; nn < ge; nn++) {
          const ln = Math.floor((nn + 0.5) * tn / Ot), it = nn * Y;
          for (let bt = 0; bt < Y; bt++) {
            const Tn = Math.floor((bt + 0.5) * ut / Ot), kn = he[Tn * $t + ln];
            kn !== 0 && ue() < Math.abs(kn) * fk && (Tt[it + bt] = kn > 0 ? hn : qt);
          }
        }
        me.putImageData(D, 0, 0);
      }
      const Te = le.mapView;
      if (Te.w <= 0) return;
      const Ue = Y / i(T), Ke = ge / i(B), Re = window.devicePixelRatio || 1, Ce = (Te.x - Te.w / 2) * Ue, rt = (Te.y - Te.h / 2) * Ke;
      me.lineWidth = 2 * Re, me.strokeStyle = "rgba(0, 0, 0, 0.7)", me.strokeRect(Ce + Re, rt + Re, Te.w * Ue, Te.h * Ke), me.lineWidth = 1.5 * Re, me.strokeStyle = "#ffffff", me.strokeRect(Ce, rt, Te.w * Ue, Te.h * Ke);
    }
    kt(() => {
      le.mapView, se();
    }), kt(() => {
      le.mapRevision, Se(), H();
    }), kt(() => {
      br.id, H(), se();
    });
    let ve = ne(false);
    kt(() => {
      const me = le.quake;
      if (!(!me.strength || !i(p))) return Uc(i(p), me.strength, me.at);
    }), Sr(() => {
      const me = new ResizeObserver(Ee);
      i(p) && me.observe(i(p));
      let Y = 0, ge = 0;
      return ke().then(() => {
        Se(), H(), Ee(), Y = window.setInterval(() => {
          Se(), H();
        }, _), ge = window.setInterval(() => {
          i(O) && se();
        }, E);
      }), () => {
        clearInterval(Y), clearInterval(ge), me.disconnect();
      };
    });
    function ie(me) {
      if (!i(p) || i(P).width <= 0) return null;
      const Y = i(p).getBoundingClientRect(), ge = (me.clientX - Y.left - i(P).left) / i(P).width * i(T), Te = (me.clientY - Y.top - i(P).top) / i(P).height * i(B);
      return [
        Math.max(0, Math.min(i(T), ge)),
        Math.max(0, Math.min(i(B), Te))
      ];
    }
    function we(me) {
      me.preventDefault();
      const Y = Math.exp(-me.deltaY * (me.deltaMode === 1 ? 0.05 : 15e-4)), ge = Math.max(0.8, Math.min(1.25, Y));
      en.dispatch(ge > 1 ? "view.zoom-in" : "view.zoom-out", {
        source: "panel",
        args: {
          factor: ge
        }
      });
    }
    let Q = false;
    function de(me) {
      const Y = ie(me);
      Y && le.panMapTo(Y[0], Y[1]);
    }
    function ye(me) {
      var _a;
      me.button === 0 && (Q = true, (_a = i(p)) == null ? void 0 : _a.setPointerCapture(me.pointerId), de(me));
    }
    function U(me) {
      Q && de(me);
    }
    function q(me) {
      var _a;
      Q = false, (_a = i(p)) == null ? void 0 : _a.releasePointerCapture(me.pointerId);
    }
    var Pe = M_(), Be = wt(Pe), He = S(Be), oe = x(S(He), 2), W = x(oe, 2), fe = S(W);
    fe.value = fe.__value = "";
    var te = x(fe);
    Ze(te, 17, () => Po, (me) => me.id, (me, Y) => {
      var ge = T_(), Te = S(ge, true);
      w(ge);
      var Ue = {};
      ce(() => {
        ee(Te, i(Y).label), Ue !== (Ue = i(Y).id) && (ge.value = (ge.__value = i(Y).id) ?? "");
      }), z(me, ge);
    }), w(W);
    var De;
    ps(W);
    var Oe = x(W, 2);
    {
      var lt = (me) => {
        var Y = A_(), ge = wt(Y);
        let Te;
        var Ue = x(ge, 2);
        {
          var Ke = (Re) => {
            var Ce = E_();
            let rt;
            ce(() => rt = Dt(Ce, "", rt, {
              background: i(O).negative
            })), z(Re, Ce);
          };
          Le(Ue, (Re) => {
            i(O).negative && Re(Ke);
          });
        }
        ce(() => Te = Dt(ge, "", Te, {
          background: i(O).color
        })), z(me, Y);
      };
      Le(Oe, (me) => {
        i(O) && me(lt);
      });
    }
    w(He);
    var Je = x(He, 2);
    let Xe;
    var Me = S(Je);
    let xt;
    bn(Me, (me) => C(A, me), () => i(A));
    var Qe = x(Me, 2);
    let ct;
    bn(Qe, (me) => C(L, me), () => i(L)), w(Je), bn(Je, (me) => C(p, me), () => i(p)), w(Be);
    var an = x(Be, 2);
    {
      var Gt = (me) => {
        {
          let Y = pe(() => Ko && i(s));
          Go(me, {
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
              return i(Y);
            },
            onchoose: f,
            oncancel: v,
            onhighlight: (ge, Te) => l(Te)
          });
        }
      };
      Le(an, (me) => {
        i(r) && me(Gt);
      });
    }
    ce(() => {
      De !== (De = br.id) && (W.value = (W.__value = br.id) ?? "", Xr(W, br.id)), Xe = Dt(Je, "", Xe, {
        "aspect-ratio": `${i(T) ?? ""} / ${i(B) ?? ""}`
      }), xt = nt(Me, 1, "city svelte-6tafd5", null, xt, {
        shrunk: i(ve)
      }), ct = Dt(Qe, "", ct, {
        left: `${i(P).left ?? ""}px`,
        top: `${i(P).top ?? ""}px`,
        width: `${i(P).width ?? ""}px`,
        height: `${i(P).height ?? ""}px`
      });
    }), re("pointerdown", oe, u), re("contextmenu", oe, (me) => me.preventDefault()), re("keydown", oe, d), re("change", W, (me) => di(me.currentTarget.value)), re("pointerdown", Je, ye), re("pointermove", Je, U), re("pointerup", Je, q), xn("pointercancel", Je, q), xn("wheel", Je, we), z(n, Pe), St();
  }
  wn([
    "pointerdown",
    "contextmenu",
    "keydown",
    "change",
    "pointermove",
    "pointerup"
  ]);
  var C_ = Z('<div class="sprite-smoke svelte-1mg280h"></div>'), L_ = Z('<div class="sprite-sheet svelte-1mg280h"></div>');
  function ep(n, e) {
    _t(e, true);
    const t = pe(() => wb(e.viewport, e.instance)), r = pe(() => ra(e.instance.packId, e.instance.manifestId)), s = pe(() => {
      var _a, _b2;
      return ((_a = i(r)) == null ? void 0 : _a.frames.find((f) => f.index === e.instance.frame)) ?? ((_b2 = i(r)) == null ? void 0 : _b2.frames[0]);
    }), o = pe(() => e.instance.manifestId === Bc);
    var l = tr(), u = wt(l);
    {
      var d = (f) => {
        var v = tr(), g = wt(v);
        {
          var y = (E) => {
            var p = C_();
            let A;
            ce(() => A = Dt(p, "", A, {
              left: `${i(t).bounds.x + i(t).bounds.w * 0.25}px`,
              top: `${i(t).bounds.y + i(t).bounds.h * 0.25}px`,
              width: `${i(t).bounds.w * 0.5}px`,
              height: `${i(t).bounds.h * 0.5}px`,
              "background-color": e.instance.tint ?? "#ffffff",
              opacity: e.instance.opacity ?? 0.7,
              "z-index": e.instance.zIndex ?? 50
            })), z(E, p);
          }, _ = (E) => {
            var p = L_();
            let A;
            ce(() => {
              var _a, _b2;
              return A = Dt(p, "", A, {
                left: `${i(t).bounds.x ?? ""}px`,
                top: `${i(t).bounds.y ?? ""}px`,
                width: `${i(t).bounds.w ?? ""}px`,
                height: `${i(t).bounds.h ?? ""}px`,
                "background-image": `url(${i(r).sheetUrl ?? ""})`,
                "background-position": `-${(((_a = i(s)) == null ? void 0 : _a.atlas.x) ?? 0) * (i(t).bounds.w / i(r).frameWidth)}px -${(((_b2 = i(s)) == null ? void 0 : _b2.atlas.y) ?? 0) * (i(t).bounds.h / i(r).frameHeight)}px`,
                "background-size": `${(i(r).frames.length > 0 ? (i(r).frames[i(r).frames.length - 1].atlas.x + i(r).frameWidth) * (i(t).bounds.w / i(r).frameWidth) : i(t).bounds.w) ?? ""}px ${i(t).bounds.h ?? ""}px`,
                opacity: e.instance.opacity ?? 1,
                "z-index": e.instance.zIndex ?? 10,
                transform: e.instance.heading != null ? `rotate(${e.instance.heading}rad)` : void 0,
                "transform-origin": "center center"
              });
            }), z(E, p);
          };
          Le(g, (E) => {
            i(o) ? E(y) : E(_, -1);
          });
        }
        z(f, v);
      };
      Le(u, (f) => {
        i(t) && i(r) && f(d);
      });
    }
    z(n, l), St();
  }
  var R_ = Z('<div class="head svelte-1qhr7s7"><button type="button" class="step svelte-1qhr7s7" title="Earlier notice">\u2039</button> <span class="count svelte-1qhr7s7"> </span> <button type="button" class="step svelte-1qhr7s7" title="Later notice">\u203A</button> <span class="when svelte-1qhr7s7"> </span></div> <p class="text svelte-1qhr7s7"> </p>', 1), I_ = Z('<p class="none">No notices yet. Disasters and other news show here, with a view of the place.</p>'), O_ = Z('<div class="sprites svelte-1qhr7s7" aria-hidden="true"></div>'), F_ = Z('<span class="follow svelte-1qhr7s7"> </span>'), D_ = Z('<div data-panel-body="notice" class="notice svelte-1qhr7s7"><!> <div><canvas aria-label="A live view of the place; press to take the map there" class="svelte-1qhr7s7"></canvas> <!> <!></div></div>');
  function N_(n, e) {
    _t(e, true);
    const t = 16, r = 0, s = {
      23: r,
      [xc]: r,
      42: 9,
      20: 18,
      21: 30,
      22: 30,
      41: 30
    }, o = 24, l = pe(() => cr.current), u = pe(() => cr.list.length), d = pe(() => cr.index), f = pe(() => i(l) !== null && i(l).x >= 0 && i(l).y >= 0), v = pe(() => i(l) ? Fk(i(l)) : null), g = pe(() => i(v) === Bs.monster ? "the monster" : i(v) === Bs.tornado ? "the tornado" : i(v) === Bs.helicopter ? "the helicopter" : null);
    let y = ne(null), _ = ne(null), E = null, p = o, A = ne(false);
    kt(() => {
      const Q = i(l) ? s[i(l).index] ?? o : o;
      C(A, Q === r), i(A) || (p = Q), N(), G();
    });
    let L = {
      x: 0,
      y: 0
    }, T = ne(false), B = ne(null);
    const P = pe(() => i(B) ? Ei() : []);
    function O() {
      if (i(v) === null) return null;
      const Q = Ei().find((q) => q.id.startsWith(`engine-${i(v)}-`));
      if (!Q) return null;
      const de = ra(Q.packId, Q.manifestId), ye = (de == null ? void 0 : de.frameWidth) ?? 0, U = (de == null ? void 0 : de.frameHeight) ?? 0;
      return [
        (Q.worldX - (Q.xHot ?? 0) + ye / 2) / t,
        (Q.worldY - (Q.yHot ?? 0) + U / 2) / t
      ];
    }
    function N() {
      var _a;
      if (!E || !i(_)) return;
      const Q = i(_).getBoundingClientRect();
      if (Q.width <= 0 || Q.height <= 0) return;
      const de = window.devicePixelRatio || 1;
      if (i(A)) {
        const q = (_a = le.simulator) == null ? void 0 : _a.micropolisengine, Pe = (q == null ? void 0 : q.WORLD_W) ?? 120, Be = (q == null ? void 0 : q.WORLD_H) ?? 100;
        p = Math.min(Q.width / Pe, Q.height / Be);
      }
      const ye = Math.round(Q.width * de), U = Math.round(Q.height * de);
      (i(_).width !== ye || i(_).height !== U) && (i(_).width = ye, i(_).height = U), E.setScreenSize(Q.width, Q.height, de, false), E.zoomTo(p * de / (E.atlasTileWidth * 4)), jr(E, false);
    }
    function G() {
      const Q = le.simulator;
      if (!E || !Q || !i(f) || !i(l) || !Q.syncMapViews()) return;
      E.mapData = Q.mapData, E.mopData = Q.mopData;
      const de = O();
      C(T, de !== null);
      const ye = Q.micropolisengine;
      L = de ? {
        x: de[0],
        y: de[1]
      } : i(A) && ye ? {
        x: ye.WORLD_W / 2,
        y: ye.WORLD_H / 2
      } : {
        x: i(l).x + 0.5,
        y: i(l).y + 0.5
      }, E.panTo(L.x, L.y), E.render();
      const U = i(_).getBoundingClientRect(), q = p / t, Pe = L.x * t, Be = L.y * t;
      C(B, {
        zoom: q,
        tileWidth: 1,
        tileHeight: 1,
        worldPixelToScreen: ([He, oe]) => [
          (He - Pe) * q + U.width / 2,
          (oe - Be) * q + U.height / 2
        ]
      }, true);
    }
    let K = cr.list.length;
    kt(() => {
      const Q = cr.list;
      Q.length > K && Q.slice(K).some(Dk) ? cr.newest() : Q.length > K && cr.following && cr.hold(K - 1), K = Q.length;
    }), kt(() => {
      const Q = le.quake;
      if (!(!Q.strength || !i(y))) return Uc(i(y), Q.strength, Q.at);
    }), Sr(() => {
      let Q = 0, de = 0, ye = false;
      const U = new ResizeObserver(() => {
        N(), G();
      });
      i(y) && U.observe(i(y));
      let q = false;
      async function Pe() {
        const He = le.simulator, oe = He == null ? void 0 : He.micropolisengine;
        if (!i(_) || !He || !oe || !He.syncMapViews()) return;
        q = true;
        const W = ph(i(_), {
          prefer: [
            "canvas"
          ]
        });
        W && (await W.renderer.initialize(i(_), W.context, He.mapData, He.mopData, oe.WORLD_W, oe.WORLD_H, t, t, [
          {
            url: zh,
            tileCount: 960,
            tilesPerSet: 960,
            rowsPerSet: 32
          }
        ]), !ye && (E = W.renderer, N()));
      }
      const Be = (He) => {
        !E && !q && Pe(), E && He - de > 50 && (de = He, G()), Q = requestAnimationFrame(Be);
      };
      return Q = requestAnimationFrame(Be), () => {
        ye = true, cancelAnimationFrame(Q), U.disconnect();
      };
    });
    function ke() {
      le.panMapTo(L.x, L.y, true);
    }
    function Se(Q) {
      Q.preventDefault(), C(A, false), p = Math.max(2, Math.min(64, p * (Q.deltaY > 0 ? 0.9 : 1.1))), N(), G();
    }
    var Ee = D_(), he = S(Ee);
    {
      var _e3 = (Q) => {
        var de = R_(), ye = wt(de), U = S(ye), q = x(U, 2), Pe = S(q);
        w(q);
        var Be = x(q, 2), He = x(Be, 2), oe = S(He, true);
        w(He), w(ye);
        var W = x(ye, 2), fe = S(W, true);
        w(W), ce((te, De) => {
          U.disabled = i(d) <= 0, ee(Pe, `${i(d) + 1} of ${i(u) ?? ""}`), Be.disabled = i(d) >= i(u) - 1, ee(oe, te), ee(fe, De);
        }, [
          () => qc(i(l).month, i(l).year),
          () => Us(i(l).index)
        ]), re("click", U, () => cr.previous()), re("click", Be, () => cr.next()), z(Q, de);
      }, D = (Q) => {
        var de = I_();
        z(Q, de);
      };
      Le(he, (Q) => {
        i(l) ? Q(_e3) : Q(D, -1);
      });
    }
    var V = x(he, 2);
    let ue;
    var H = S(V);
    bn(H, (Q) => C(_, Q), () => i(_));
    var se = x(H, 2);
    {
      var ve = (Q) => {
        var de = O_();
        Ze(de, 21, () => i(P), (ye) => ye.id, (ye, U) => {
          ep(ye, {
            get instance() {
              return i(U);
            },
            get viewport() {
              return i(B);
            }
          });
        }), w(de), z(Q, de);
      };
      Le(se, (Q) => {
        i(B) && Q(ve);
      });
    }
    var ie = x(se, 2);
    {
      var we = (Q) => {
        var de = F_(), ye = S(de, true);
        w(de), ce((U) => ee(ye, U), [
          () => i(T) ? `Following ${i(g)}` : `${i(g)[0].toUpperCase()}${i(g).slice(1)} is gone`
        ]), z(Q, de);
      };
      Le(ie, (Q) => {
        i(g) && Q(we);
      });
    }
    w(V), bn(V, (Q) => C(y, Q), () => i(y)), w(Ee), ce(() => ue = nt(V, 1, "view svelte-1qhr7s7", null, ue, {
      hidden: !i(f)
    })), re("pointerdown", H, ke), xn("wheel", H, Se), z(n, Ee), St();
  }
  wn([
    "click",
    "pointerdown"
  ]);
  var $_ = Z("<option> </option>"), B_ = Z('<select class="voice svelte-gb7ov"><option> </option><!></select>');
  function U_(n, e) {
    _t(e, true);
    let t = Lt(e, "sample", 3, ""), r = Lt(e, "yours", 3, false);
    Sr(Zr);
    function s(d) {
      r() ? _g(d) : bg(d), speechSynthesis.cancel();
      const f = t() || (r() ? "This is how you will sound." : "This is how the Machine Room will sound.");
      speechSynthesis.speak(r() ? xg(f) : Ai(f));
    }
    var o = tr(), l = wt(o);
    {
      var u = (d) => {
        var f = B_(), v = S(f), g = S(v);
        w(v), v.value = v.__value = "";
        var y = x(v);
        Ze(y, 17, () => zt.voices, (E) => E.voiceURI, (E, p) => {
          var A = $_(), L = S(A);
          w(A);
          var T = {};
          ce(() => {
            ee(L, `${i(p).name ?? ""}${i(p).localService ? "" : " (online)"}`), T !== (T = i(p).name) && (A.value = (A.__value = i(p).name) ?? "");
          }), z(E, A);
        }), w(f);
        var _;
        ps(f), ce((E) => {
          ae(f, "aria-label", r() ? "Your voice" : "Voice"), ae(f, "title", r() ? "The voice that says what you type, when the machine reads aloud" : "The voice the Machine Room speaks with, on every page"), ee(g, `Default (${E ?? ""})`), _ !== (_ = r() ? zt.you : zt.name) && (f.value = (f.__value = r() ? zt.you : zt.name) ?? "", Xr(f, r() ? zt.you : zt.name));
        }, [
          () => r() ? kg() : wg()
        ]), re("change", f, (E) => s(E.currentTarget.value)), z(d, f);
      };
      Le(l, (d) => {
        zt.voices.length && d(u);
      });
    }
    z(n, o), St();
  }
  wn([
    "change"
  ]);
  var W_ = Z('<label class="svelte-1vahjyp"> <input type="range" class="svelte-1vahjyp"/> <output class="svelte-1vahjyp"> </output></label>'), z_ = Z('<span class="tone svelte-1vahjyp" role="group" aria-label="Volume, speed and pitch"></span>');
  function j_(n, e) {
    _t(e, false), Sr(Zr);
    const t = Object.keys(ms);
    function r() {
      const o = speechSynthesis.speaking || speechSynthesis.pending;
      o && speechSynthesis.cancel();
      const l = () => speechSynthesis.speak(Ai("This is how the Machine Room will sound."));
      o ? setTimeout(l, 30) : l();
    }
    kc();
    var s = z_();
    Ze(s, 5, () => t, (o) => o, (o, l) => {
      const u = Ym(() => ms[i(l)]);
      var d = W_(), f = S(d), v = x(f);
      Nt(v);
      var g = x(v, 2), y = S(g, true);
      w(g), w(d), ce((_) => {
        ae(d, "title", `${i(u).label ?? ""} of every voice, ${i(u).min ?? ""} to ${i(u).max ?? ""}; ${i(u).normal ?? ""} is normal. Double-click to set it back.`), ee(f, `${i(u).label ?? ""} `), ae(v, "min", i(u).min), ae(v, "max", i(u).max), ae(v, "step", i(u).step), jn(v, zt[i(l)]), ee(y, _);
      }, [
        () => zt[i(l)].toFixed(2)
      ]), re("input", v, (_) => Gu(i(l), Number(_.currentTarget.value))), re("change", v, r), re("dblclick", v, () => {
        Gu(i(l), i(u).normal), r();
      }), z(o, d);
    }), w(s), z(n, s), St();
  }
  wn([
    "input",
    "change",
    "dblclick"
  ]);
  var H_ = Z('<span class="status svelte-2nsgm5"> </span>'), V_ = Z(`<div class="sound-settings" data-part="sound-settings" data-panel-body="sound" role="group" aria-label="Sound and speech"><section class="group"><h3 class="group-title">Effects</h3> <div class="indent stack svelte-2nsgm5"><label class="check svelte-2nsgm5"><input type="checkbox"/> Play sound effects</label> <label title="Polite Canadian sorrow: off, a refusal is a quiet boop instead"><input type="checkbox"/> Say "Sorry" when a tool can't</label> <label><span>Volume:</span> <input type="range" min="0" max="1" step="0.05" class="svelte-2nsgm5"/></label></div></section> <section class="group"><h3 class="group-title">Speech</h3> <div class="indent stack svelte-2nsgm5"><label class="check svelte-2nsgm5"><input type="checkbox"/> Speak names of tools and pie items</label> <label><span>Disabled items:</span> <input type="range" min="0" max="1" step="0.05" title="How loud the names of items you cannot choose are" class="svelte-2nsgm5"/></label> <fieldset class="source svelte-2nsgm5"><legend class="svelte-2nsgm5">Spoken with:</legend> <label class="check indent svelte-2nsgm5"><input type="radio" name="speech-source" value="custom"/> Recordings, else the synthesizer</label> <label class="check indent svelte-2nsgm5"><input type="radio" name="speech-source" value="synth"/> The synthesizer only</label></fieldset> <div class="try indent svelte-2nsgm5"><button type="button">Try it</button> <!></div></div></section> <section class="group"><h3 class="group-title">Voice</h3> <div class="indent stack voice svelte-2nsgm5"><!> <!></div></section></div>`);
  function q_(n, e) {
    _t(e, false), kc();
    var t = V_(), r = S(t), s = x(S(r), 2), o = S(s), l = S(o);
    Nt(l), un(), w(o);
    var u = x(o, 2);
    let d;
    var f = S(u);
    Nt(f), un(), w(u);
    var v = x(u, 2);
    let g;
    var y = x(S(v), 2);
    Nt(y), w(v), w(s), w(r);
    var _ = x(r, 2), E = x(S(_), 2), p = S(E), A = S(p);
    Nt(A), un(), w(p);
    var L = x(p, 2);
    let T;
    var B = x(S(L), 2);
    Nt(B), w(L);
    var P = x(L, 2), O = x(S(P), 2), N = S(O);
    Nt(N), un(), w(O);
    var G = x(O, 2), K = S(G);
    Nt(K), un(), w(G), w(P);
    var ke = x(P, 2), Se = S(ke), Ee = x(Se, 2);
    {
      var he = (H) => {
        var se = H_(), ve = S(se, true);
        w(se), ce(() => ee(ve, Mr.last)), z(H, se);
      };
      Le(Ee, (H) => {
        Mr.last && H(he);
      });
    }
    w(ke), w(E), w(_);
    var _e3 = x(_, 2), D = x(S(_e3), 2), V = S(D);
    U_(V, {
      sample: "Residential"
    });
    var ue = x(V, 2);
    j_(ue, {}), w(D), w(_e3), w(t), ce(() => {
      Hn(l, on.effects), d = nt(u, 1, "check svelte-2nsgm5", null, d, {
        off: !on.effects
      }), Hn(f, on.sorry), f.disabled = !on.effects, g = nt(v, 1, "slider svelte-2nsgm5", null, g, {
        off: !on.effects
      }), jn(y, on.volume), y.disabled = !on.effects, Hn(A, on.speech), T = nt(L, 1, "slider svelte-2nsgm5", null, T, {
        off: !on.speech
      }), jn(B, on.disabledVolume), B.disabled = !on.speech, P.disabled = !on.speech, Hn(N, on.speechSource === "custom"), Hn(K, on.speechSource === "synth"), Se.disabled = !on.speech;
    }), re("change", l, (H) => ts({
      effects: H.currentTarget.checked
    })), re("change", f, (H) => ts({
      sorry: H.currentTarget.checked
    })), re("input", y, (H) => ts({
      volume: Number(H.currentTarget.value)
    })), re("change", A, (H) => ts({
      speech: H.currentTarget.checked
    })), re("input", B, (H) => ts({
      disabledVolume: Number(H.currentTarget.value)
    })), re("change", N, () => ts({
      speechSource: "custom"
    })), re("change", K, () => ts({
      speechSource: "synth"
    })), re("click", Se, function(...H) {
      Ng == null ? void 0 : Ng.apply(this, H);
    }), z(n, t), St();
  }
  wn([
    "change",
    "input",
    "click"
  ]);
  function fo(n, e) {
    let t = 0, r = n.length - 1, s = -1;
    for (; t <= r; ) {
      const o = t + r >> 1;
      n[o] <= e ? (s = o, t = o + 1) : r = o - 1;
    }
    return s;
  }
  function Y_(n, e) {
    var _a, _b2;
    const t = fo(n.beats, e), r = n.beats[t] ?? 0, s = n.beats[t + 1] ?? r + 60 / (n.tempo.bpm || 120), o = Math.max(1e-3, s - r), l = n.beats.slice(Math.max(0, t - 4), Math.max(0, t - 4) + 9), u = l.slice(1).map((A, L) => A - l[L]).sort((A, L) => A - L), d = u.length ? 60 / u[u.length >> 1] : n.tempo.bpm, f = fo(n.downbeats, r + 1e-3), v = f >= 0 && Math.abs(n.downbeats[f] - r) < 1e-3, g = n.downbeats[f] ?? 0, y = f >= 0 ? Math.max(0, t - fo(n.beats, g + 1e-3)) % 4 : t % 4, _ = Math.min(n.curves.energy.length - 1, Math.max(0, Math.floor(e * n.curves.hz))), E = Math.min(n.curves.onset_density.length - 1, Math.max(0, Math.floor(e * n.curves.onset_density_hz))), p = fo(n.sections, e);
    return {
      t: e,
      beat: Math.max(0, t),
      beatPhase: t < 0 ? 0 : Math.min(1, (e - r) / o),
      bpm: d,
      downbeat: v,
      barBeat: y,
      energy: n.curves.energy[_] ?? 0,
      brightness: n.curves.brightness[_] ?? 0,
      density: n.curves.onset_density[E] ?? 0,
      danceability: ((_b2 = n.curves.danceability) == null ? void 0 : _b2[Math.min((((_a = n.curves.danceability) == null ? void 0 : _a.length) ?? 1) - 1, Math.max(0, Math.floor((e - 4) * (n.curves.danceability_hz ?? 0.5))))]) ?? n.danceability,
      loudnessDb: n.curves.loudness_db[_] ?? -60,
      section: p + 1,
      sectionTime: e - (n.sections[p] ?? 0),
      analysis: n
    };
  }
  function G_(n, e) {
    let t = null;
    try {
      t = new URL(n.trim());
    } catch {
      return `"${n.trim()}" isn't a web address: paste one that starts with https://`;
    }
    const r = t.hostname.replace(/^www\.|^m\./, ""), s = /(^|\.)youtube(-nocookie)?\.com$|^youtu\.be$/.test(r);
    switch (e.kind) {
      case "youtube":
        return "Added a YouTube video.";
      case "youtube-list":
        return "Added a YouTube playlist: its videos play in turn, then the Jukebox goes on.";
      case "audio":
        return "Added an audio file.";
      case "bandcamp":
        return e.embed ? "Added a Bandcamp player: press play in it." : "A Bandcamp page opens in a tab of its own (Bandcamp pages can't play inside another page). Its Share / Embed link plays here.";
      case "page":
        return s ? "This YouTube page has no video or playlist in its address (a channel, a search, a home page): open a video or a playlist on YouTube and copy that address." : "This doesn't look like a YouTube video or playlist, a Bandcamp player or an audio file, so it will open in a tab of its own when its turn comes.";
      default:
        return "";
    }
  }
  function tp(n, e) {
    var _a, _b2;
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
      const l = r.searchParams.get("list"), u = s === "youtu.be" ? r.pathname.slice(1) : r.searchParams.get("v") ?? ((_a = r.pathname.match(/\/(?:embed|shorts|live)\/([\w-]{6,})/)) == null ? void 0 : _a[1]) ?? null, d = Number(((_b2 = r.searchParams.get("t")) == null ? void 0 : _b2.replace(/s$/, "")) ?? r.searchParams.get("start") ?? 0) || void 0;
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
  const X_ = "hyperties-jukebox", vc = "local";
  function K_() {
    return new Promise((n, e) => {
      const t = indexedDB.open(X_, 1);
      t.onupgradeneeded = () => t.result.createObjectStore(vc, {
        keyPath: "id"
      }), t.onsuccess = () => n(t.result), t.onerror = () => e(t.error);
    });
  }
  async function po(n, e) {
    const t = await K_();
    return new Promise((r, s) => {
      const o = e(t.transaction(vc, n).objectStore(vc));
      o.onsuccess = () => r(o.result), o.onerror = () => s(o.error);
    });
  }
  const J_ = (n) => `${n.name}|${n.size}|${n.lastModified}`, Q_ = (n) => n.replace(/\.[^.]+$/, "").replace(/[_]+/g, " "), np = (n) => n.type.startsWith("video/") || /\.(mp4|m4v|mov|webm|mkv|ogv)$/i.test(n.name), Z_ = (n) => n.type.startsWith("audio/") || np(n) || /\.(mp3|m4a|aac|wav|flac|ogg|oga|opus|aiff?)$/i.test(n.name), mo = (n, e = false) => {
    var _a, _b2;
    const t = n;
    return (e ? (_a = t.requestPermission) == null ? void 0 : _a.call(t, {
      mode: "read"
    }) : (_b2 = t.queryPermission) == null ? void 0 : _b2.call(t, {
      mode: "read"
    })) ?? Promise.resolve("granted");
  }, ns = /* @__PURE__ */ new Map();
  class e2 {
    constructor() {
      this.fns = /* @__PURE__ */ new Set();
    }
    onChange(e) {
      return this.fns.add(e), () => this.fns.delete(e);
    }
    changed() {
      for (const e of this.fns) e();
    }
    async list() {
      return (await po("readonly", (t) => t.getAll())).sort((t, r) => t.added - r.added);
    }
    async get(e) {
      return await po("readonly", (t) => t.get(e)) ?? null;
    }
    async put(e) {
      await po("readwrite", (t) => t.put(e));
    }
    async add(e) {
      const t = [];
      for (const { file: r, handle: s } of e) {
        if (!Z_(r)) continue;
        const o = J_(r), u = await this.get(o) ?? {
          id: o,
          name: r.name,
          size: r.size,
          lastModified: r.lastModified,
          type: r.type,
          video: np(r),
          title: Q_(r.name),
          added: Date.now(),
          analysis: null
        };
        s && (u.handle = s), ns.set(o, r), await this.put(u), t.push(u);
      }
      return this.changed(), t;
    }
    async remove(e) {
      ns.delete(e), await po("readwrite", (t) => t.delete(e)), this.changed();
    }
    async saveAnalysis(e, t) {
      const r = await this.get(e);
      r && (r.analysis = t, await this.put(r), this.changed());
    }
    async state(e) {
      if (ns.has(e.id)) return "ready";
      if (!e.handle) return "closed";
      try {
        return await mo(e.handle) !== "granted" ? "needs-permission" : (await e.handle.getFile(), "ready");
      } catch {
        return "missing";
      }
    }
    async file(e) {
      const t = ns.get(e);
      if (t) return t;
      const r = await this.get(e);
      if (!(r == null ? void 0 : r.handle)) return null;
      try {
        if (await mo(r.handle) !== "granted") return null;
        const s = await r.handle.getFile();
        return ns.set(e, s), s;
      } catch {
        return null;
      }
    }
    async reconnect(e) {
      let t = 0;
      for (const r of e) if (r.handle) try {
        (await mo(r.handle) === "granted" ? "granted" : await mo(r.handle, true)) === "granted" && (ns.set(r.id, await r.handle.getFile()), t++);
      } catch {
      }
      return this.changed(), t;
    }
    async findInFolder(e) {
      const t = window.showDirectoryPicker;
      if (!t) throw new Error("This browser cannot open folders: open the files again instead");
      const r = await t({
        mode: "read"
      }), s = new Map(e.map((u) => [
        `${u.name}|${u.size}`,
        u
      ]));
      let o = 0;
      const l = async (u, d) => {
        for await (const f of u.values()) {
          if (!s.size) return;
          if (f.kind === "directory" && d < 6) await l(f, d + 1);
          else if (f.kind === "file") {
            const v = f, g = await v.getFile(), y = s.get(`${g.name}|${g.size}`);
            if (!y) continue;
            s.delete(`${g.name}|${g.size}`), y.handle = v, ns.set(y.id, g), await this.put(y), o++;
          }
        }
      };
      return await l(r, 0), this.changed(), o;
    }
  }
  let $d = null;
  function Ii() {
    return $d ?? ($d = new e2());
  }
  async function t2() {
    const n = window.showOpenFilePicker;
    if (n) {
      const e = await n({
        multiple: true,
        types: [
          {
            description: "Music and video",
            accept: {
              "audio/*": [],
              "video/*": []
            }
          }
        ]
      });
      return Promise.all(e.map(async (t) => ({
        file: await t.getFile(),
        handle: t
      })));
    }
    return new Promise((e) => {
      const t = document.createElement("input");
      t.type = "file", t.multiple = true, t.accept = "audio/*,video/*", t.onchange = () => e(Array.from(t.files ?? []).map((r) => ({
        file: r
      }))), t.click();
    });
  }
  async function n2(n) {
    const e = Array.from(n.items).filter((l) => l.kind === "file"), t = e.map((l) => l.getAsFile()), r = e.map((l) => {
      const u = l.getAsFileSystemHandle;
      return u ? u.call(l).catch(() => null) : Promise.resolve(null);
    }), s = await Promise.all(r), o = [];
    for (let l = 0; l < e.length; l++) {
      const u = s[l];
      (u == null ? void 0 : u.kind) === "file" ? o.push({
        file: await u.getFile(),
        handle: u
      }) : (u == null ? void 0 : u.kind) !== "directory" && t[l] && o.push({
        file: t[l]
      });
    }
    return o;
  }
  async function r2(n) {
    const e = await n.arrayBuffer(), t = new AudioContext(), r = await t.decodeAudioData(e);
    t.close();
    const s = 22050, o = new OfflineAudioContext(1, Math.ceil(r.duration * s), s), l = o.createBufferSource();
    l.buffer = r, l.connect(o.destination), l.start();
    const d = {
      samples: (await o.startRendering()).getChannelData(0),
      rate: s
    };
    try {
      const f = new Worker(new URL("" + new URL("../workers/analyze-worker-CQdK6EPb.js", import.meta.url).href, import.meta.url), {
        type: "module"
      });
      return await new Promise((v, g) => {
        f.onmessage = (_) => {
          f.terminate(), _.data.analysis ? v(_.data.analysis) : g(new Error(_.data.error ?? "the analysis failed"));
        }, f.onerror = (_) => {
          f.terminate(), g(new Error(_.message || "the analysis worker failed"));
        };
        const y = d.samples.slice();
        f.postMessage({
          samples: y,
          rate: d.rate,
          piece: n.name
        }, [
          y.buffer
        ]);
      });
    } catch {
      await new Promise((v) => setTimeout(v, 50));
      const { analyzePcm: f } = await th(async () => {
        const { analyzePcm: v } = await import("./COmfwRzx.js");
        return {
          analyzePcm: v
        };
      }, [], import.meta.url);
      return f(d, n.name);
    }
  }
  class ga {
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
  class s2 extends ga {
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
        var _a, _b2;
        const e = ((_a = this.el.error) == null ? void 0 : _a.code) ?? 0;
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
  let ii = null;
  function i2() {
    var _a;
    return ((_a = window.YT) == null ? void 0 : _a.Player) ? Promise.resolve() : ii || (ii = new Promise((n, e) => {
      const t = window.onYouTubeIframeAPIReady;
      window.onYouTubeIframeAPIReady = () => {
        t == null ? void 0 : t(), n();
      };
      const r = document.createElement("script");
      r.src = "https://www.youtube.com/iframe_api", r.onerror = () => {
        ii = null, e(new Error("YouTube did not load: offline, or blocked"));
      }, document.head.appendChild(r);
    }), ii);
  }
  class ml extends ga {
    constructor(e) {
      super(), this.host = e, this.kind = "youtube", this.controllable = true, this.player = null, this.ready = null, this.volume = 100, this.inList = false, this.title = "", this.madeFor = "";
    }
    make(e) {
      const t = e ? `${e.id}#${e.index}` : "";
      if (this.ready && (!e || this.madeFor === t)) return this.ready;
      this.player && (this.player.destroy(), this.player = null), this.madeFor = t;
      const r = {
        playsinline: 1,
        rel: 0,
        modestbranding: 1
      };
      return e && Object.assign(r, {
        listType: "playlist",
        list: e.id,
        index: e.index
      }), this.ready = i2().then(() => new Promise((s) => {
        const o = document.createElement("div");
        this.host.replaceChildren(o), this.player = new window.YT.Player(o, {
          width: "100%",
          height: "100%",
          playerVars: r,
          events: {
            onReady: () => {
              var _a;
              (_a = this.player) == null ? void 0 : _a.setVolume(this.volume), s();
            },
            onStateChange: (l) => {
              var _a, _b2, _c2;
              if (l.data === 1) this.title = ((_b2 = (_a = this.player) == null ? void 0 : _a.getVideoData) == null ? void 0 : _b2.call(_a).title) ?? this.title, this.emit({
                type: "playing"
              });
              else if (l.data === 2) this.emit({
                type: "paused"
              });
              else if (l.data === 3) this.emit({
                type: "waiting"
              });
              else if (l.data === 0) {
                const u = (_c2 = this.player) == null ? void 0 : _c2.getPlaylist();
                (!this.inList || !u || this.player.getPlaylistIndex() >= u.length - 1) && this.emit({
                  type: "ended"
                });
              }
            },
            onError: (l) => {
              const u = l.data === 100 ? "the video is gone, or private" : l.data === 101 || l.data === 150 ? "its owner does not allow it to play outside YouTube" : l.data === 2 ? "the address does not name a YouTube video or playlist" : l.data === 5 ? "it cannot play in a web page player" : `YouTube error ${l.data}`;
              this.inList && this.nextWithin() || this.emit({
                type: "error",
                message: u,
                fatal: true
              });
            }
          }
        });
      })), this.ready;
    }
    async load(e, t = 0, r = false) {
      if (e.kind === "youtube-list") {
        await this.make({
          id: e.listId,
          index: e.at ?? 0
        }), this.inList = true, r || this.player.playVideo();
        return;
      }
      if (this.madeFor && (this.ready = null), await this.make(), e.kind === "youtube") {
        this.inList = false;
        const s = {
          videoId: e.videoId,
          startSeconds: t || e.start || 0
        };
        r ? this.player.cueVideoById(s) : this.player.loadVideoById(s);
      } else throw new Error(`YouTube cannot play ${e.kind}`);
    }
    play() {
      var _a;
      (_a = this.player) == null ? void 0 : _a.playVideo();
    }
    pause() {
      var _a;
      (_a = this.player) == null ? void 0 : _a.pauseVideo();
    }
    playlist() {
      var _a, _b2;
      if (!this.inList) return null;
      const e = (_b2 = (_a = this.player) == null ? void 0 : _a.getPlaylist) == null ? void 0 : _b2.call(_a);
      return e && e.length ? {
        ids: e,
        index: this.player.getPlaylistIndex()
      } : null;
    }
    playIndex(e) {
      return !this.inList || !this.player ? false : (this.player.playVideoAt(e), true);
    }
    position() {
      var _a, _b2;
      return ((_b2 = (_a = this.player) == null ? void 0 : _a.getCurrentTime) == null ? void 0 : _b2.call(_a)) ?? 0;
    }
    duration() {
      var _a, _b2;
      return ((_b2 = (_a = this.player) == null ? void 0 : _a.getDuration) == null ? void 0 : _b2.call(_a)) ?? 0;
    }
    setVolume(e) {
      var _a;
      this.volume = Math.round(Math.max(0, Math.min(1, e)) * 100), (_a = this.player) == null ? void 0 : _a.setVolume(this.volume);
    }
    nextWithin() {
      var _a;
      const e = (_a = this.player) == null ? void 0 : _a.getPlaylist();
      return !this.player || !e || this.player.getPlaylistIndex() >= e.length - 1 ? false : (this.player.nextVideo(), true);
    }
    destroy() {
      var _a;
      (_a = this.player) == null ? void 0 : _a.destroy(), this.player = null, this.ready = null, this.madeFor = "", this.host.replaceChildren();
    }
  }
  class o2 extends ga {
    constructor(e) {
      super(), this.host = e, this.kind = "local", this.controllable = true, this.url = "", this.id = "", this.el = document.createElement("video"), this.el.preload = "auto", this.el.playsInline = true, this.el.style.width = "100%", this.el.style.height = "100%", this.el.style.background = "#000", this.el.addEventListener("playing", () => this.emit({
        type: "playing"
      })), this.el.addEventListener("pause", () => {
        this.el.ended || this.emit({
          type: "paused"
        });
      }), this.el.addEventListener("ended", () => this.emit({
        type: "ended"
      })), this.el.addEventListener("waiting", () => this.emit({
        type: "waiting"
      })), this.el.addEventListener("error", () => {
        var _a;
        return this.emit({
          type: "error",
          message: `this file would not play${((_a = this.el.error) == null ? void 0 : _a.message) ? `: ${this.el.error.message}` : ""}`,
          fatal: true
        });
      });
    }
    async load(e, t = 0) {
      if (e.kind !== "local") throw new Error(`A local source cannot play ${e.kind}`);
      if (this.id !== e.id) {
        const s = await Ii().file(e.id);
        if (!s) throw new Error(`${e.title}: the file can't be read now. Reconnect it, or find it in a folder`);
        this.url && URL.revokeObjectURL(this.url), this.url = URL.createObjectURL(s), this.id = e.id, this.el.src = this.url;
      }
      if (e.video) this.host.replaceChildren(this.el);
      else {
        const s = document.createElement("div");
        s.className = "local-card", s.textContent = `\u266B ${e.title}`, s.style.cssText = "display:flex;align-items:center;justify-content:center;height:100%;padding:8px;text-align:center;font-weight:700;background:#123;color:#cde", this.host.replaceChildren(s);
      }
      const r = () => {
        try {
          this.el.currentTime = t;
        } catch {
        }
      };
      this.el.readyState >= 1 ? r() : this.el.addEventListener("loadedmetadata", r, {
        once: true
      });
    }
    play() {
      this.el.play().catch((e) => this.emit(e.name === "NotAllowedError" ? {
        type: "paused"
      } : {
        type: "error",
        message: e.message,
        fatal: false
      }));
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
      this.el.pause(), this.el.removeAttribute("src"), this.el.load(), this.url && URL.revokeObjectURL(this.url), this.url = this.id = "", this.host.replaceChildren();
    }
  }
  class a2 extends ga {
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
  const Bd = {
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
  }, l2 = 2.5, c2 = 100, vl = 8e-3, Ud = 16;
  let gl = null;
  function u2() {
    return gl || (gl = new AudioContext()), gl;
  }
  class yl {
    constructor(e, t = () => null) {
      this.analysisFor = e, this.hostOf = t, this.kind = "track", this.controllable = true, this.settings = {
        ...Bd,
        target: {
          ...Bd.target
        }
      }, this.fns = /* @__PURE__ */ new Set(), this.ctx = null, this.out = null, this.buffer = null, this.url = "", this.analysis = null, this.graph = null, this.from = /* @__PURE__ */ new Map(), this.mood = {
        energy: [],
        brightness: [],
        danceability: []
      }, this.voice = null, this.voices = [], this.anchors = [], this.next = -1, this.nextAt = 0, this.since = 0, this.recent = [], this.jumpCount = 0, this.jumpLog = [], this.playedBefore = 0, this.startedAt = 0, this.playing = false, this.pausedAt = 0, this.timer = null, this.volume = 0.8, this.forced = null, this.soon = null, this.soonTaken = null, this.loadId = 0, this.follower = null, this.followUrl = "", this.followTimer = null;
    }
    on(e) {
      return this.fns.add(e), () => this.fns.delete(e);
    }
    emit(e) {
      for (const t of this.fns) t(e);
    }
    async load(e, t = 0) {
      var _a;
      if (e.kind !== "track" && e.kind !== "local") throw new Error(`The Infinite Jukebox plays our own pieces and your own files, not ${e.kind}`);
      const r = e.kind === "track" ? e.track.audio : `local:${e.id}`, s = ++this.loadId;
      this.halt(), this.soon = this.soonTaken = null, this.emit({
        type: "waiting"
      }), this.ctx = u2(), this.out || (this.out = this.ctx.createGain(), this.out.connect(this.ctx.destination)), this.out.gain.value = this.volume;
      let o = null;
      if (e.kind === "local" && (o = await Ii().file(e.id), !o)) throw new Error(`${e.title}: the file can't be read now. Reconnect it, or find it in a folder`);
      if (this.url !== r || !this.buffer) {
        this.buffer = null;
        let u;
        if (e.kind === "track") {
          const d = await fetch(e.track.audio);
          if (!d.ok) throw new Error(`${d.status} ${d.statusText} for ${e.track.audio}`);
          u = await d.arrayBuffer();
        } else u = await o.arrayBuffer();
        if (s !== this.loadId) return;
        this.buffer = await this.ctx.decodeAudioData(u), this.url = r;
      }
      const l = e.kind === "track" ? e.track.analysis ? await this.analysisFor(e.track.analysis) : null : ((_a = await Ii().get(e.id)) == null ? void 0 : _a.analysis) ?? null;
      this.follow(e.kind === "local" && e.video ? o : null), s === this.loadId && (this.useAnalysis(l), this.playedBefore = 0, this.jumpCount = 0, this.jumpLog = [], this.recent = [], this.since = 0, this.pausedAt = Math.max(0, Math.min(t, this.buffer.duration - 0.05)));
    }
    useAnalysis(e) {
      var _a, _b2;
      this.analysis = e, this.graph = (e == null ? void 0 : e.infinite) ?? null, this.from = /* @__PURE__ */ new Map();
      for (const [l, u, d] of ((_a = this.graph) == null ? void 0 : _a.jumps) ?? []) {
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
    follow(e) {
      if (this.followTimer && clearInterval(this.followTimer), this.followTimer = null, !e) {
        this.follower && (this.follower.pause(), this.follower.remove()), this.followUrl && URL.revokeObjectURL(this.followUrl), this.follower = null, this.followUrl = "";
        return;
      }
      const t = this.hostOf();
      if (t) {
        if (!this.follower) {
          const r = document.createElement("video");
          r.muted = true, r.playsInline = true, r.preload = "auto", r.style.cssText = "width:100%;height:100%;background:#000", this.follower = r;
        }
        this.followUrl && URL.revokeObjectURL(this.followUrl), this.followUrl = URL.createObjectURL(e), this.follower.src = this.followUrl, t.replaceChildren(this.follower), this.followTimer = setInterval(() => {
          const r = this.follower;
          if (!r || r.readyState < 1) return;
          const s = this.position();
          Math.abs(r.currentTime - s) > 0.2 && (r.currentTime = s), this.playing && r.paused && r.play().catch(() => {
          }), !this.playing && !r.paused && r.pause();
        }, 100);
      }
    }
    refollow() {
      const e = this.hostOf();
      this.follower && e && this.follower.parentElement !== e && e.replaceChildren(this.follower);
    }
    play() {
      !this.ctx || !this.buffer || this.playing || (this.ctx.resume().then(() => {
        if (this.ctx.state !== "running") {
          this.emit({
            type: "paused"
          });
          return;
        }
      }), this.startFrom(this.pausedAt), this.playing = true, this.timer = setInterval(() => this.schedule(), c2), this.emit({
        type: "playing"
      }));
    }
    pause() {
      this.playing && (this.pausedAt = this.position(), this.playedBefore = this.played(), this.halt(), this.emit({
        type: "paused"
      }));
    }
    halt() {
      var _a;
      this.playing = false, this.timer && clearInterval(this.timer), this.timer = null;
      const e = ((_a = this.ctx) == null ? void 0 : _a.currentTime) ?? 0;
      for (const t of this.voices) this.stopVoice(t, e);
      this.voices = [], this.voice = null, this.anchors = [];
    }
    stopVoice(e, t) {
      if (e) try {
        if (e.start > t) {
          e.node.onended = null, e.node.stop(), e.node.disconnect(), this.voices = this.voices.filter((r) => r !== e);
          return;
        }
        e.gain.gain.cancelScheduledValues(t), e.gain.gain.setValueAtTime(e.gain.gain.value, t), e.gain.gain.linearRampToValueAtTime(0, t + vl), e.node.stop(t + vl + 0.01);
      } catch {
      }
    }
    startVoice(e, t) {
      const r = this.ctx, s = r.createBufferSource();
      s.buffer = this.buffer;
      const o = r.createGain();
      o.gain.setValueAtTime(0, e), o.gain.linearRampToValueAtTime(1, e + vl), s.connect(o).connect(this.out), s.start(e, t);
      const l = {
        node: s,
        gain: o,
        start: e
      };
      return this.voices.push(l), s.onended = () => {
        var _a;
        this.voices = this.voices.filter((u) => u !== l), ((_a = this.voice) == null ? void 0 : _a.node) === s && this.playing && this.next < 0 && (this.playing = false, this.timer && clearInterval(this.timer), this.timer = null, this.pausedAt = 0, this.emit({
          type: "ended"
        }));
      }, l;
    }
    startFrom(e) {
      var _a;
      const r = this.ctx.currentTime + 0.05;
      this.startedAt = r, this.voice = this.startVoice(r, e);
      const s = ((_a = this.analysis) == null ? void 0 : _a.beats) ?? [], o = this.graph ? this.graph.beats : 0;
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
      var _a, _b2;
      if (!this.ctx || !this.playing) return;
      const e = ((_a = this.analysis) == null ? void 0 : _a.beats) ?? [], t = ((_b2 = this.graph) == null ? void 0 : _b2.beats) ?? 0;
      let r = 0;
      for (; this.next >= 0 && this.nextAt < this.ctx.currentTime + l2 && r++ < 64; ) {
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
        const p = this.forced;
        return this.forced = null, p;
      }
      if (this.soon) {
        if (e === this.soon.from) {
          const p = this.soon.to;
          return this.soonTaken = {
            ...this.soon,
            at: this.nextAt
          }, this.soon = null, p;
        }
        if (e < this.soon.from) return e;
        this.soon = null;
      }
      const t = this.settings, r = t.length > 0 && this.playedAt(this.nextAt) >= t.length;
      if (!t.on || r || !this.graph) return e;
      const s = this.graph.last_jump_back, o = t.length === 0 && s !== null;
      if (o && e > s) return this.rescue(s) ?? e;
      const l = (this.from.get(e) ?? []).filter(([p]) => !o || p <= s);
      if (!l.length) return e;
      const u = o && e === s;
      if (this.since < t.minBeats && !u) return e;
      const d = Math.min(2, this.since / 32), f = this.moodGap(e), v = [];
      if (!u) {
        let p = t.stay * (1 - 0.3 * d) + t.guide * (f - this.moodGap(e + 1, Ud)) * 2;
        v.push([
          e,
          p
        ]);
      }
      for (const [p, A] of l) {
        if (u && p >= e) continue;
        const L = this.recentness(p);
        let T = t.jumpiness * (0.4 + 0.6 * A) * (0.5 + d);
        T += t.novelty * (0.5 - L), T += t.guide * (f - this.moodGap(p, Ud)) * 2, v.push([
          p,
          T
        ]);
      }
      if (!v.length) return e;
      for (const p of v) p[1] = p[1] * (1 + t.noise * (Math.random() * 2 - 1)) + t.noise * 0.3 * Math.random();
      v.sort((p, A) => A[1] - p[1]);
      const g = v.slice(0, Math.max(1, Math.round(t.dither))), y = Math.min(...g.map((p) => p[1])), _ = g.map((p) => p[1] - y + 0.05);
      let E = Math.random() * _.reduce((p, A) => p + A, 0);
      for (let p = 0; p < g.length; p++) if (E -= _[p], E <= 0) return g[p][0];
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
      var _a;
      return !!((_a = this.graph) == null ? void 0 : _a.jumps.length);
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
      var _a;
      return ((_a = this.buffer) == null ? void 0 : _a.duration) ?? 0;
    }
    setVolume(e) {
      this.volume = Math.max(0, Math.min(1, e)), this.out && this.ctx && this.out.gain.setTargetAtTime(this.volume, this.ctx.currentTime, 0.05);
    }
    goTo(e) {
      var _a, _b2;
      const t = ((_a = this.graph) == null ? void 0 : _a.beats) ?? 0;
      if (!(e < 0 || e >= t || !this.ctx)) {
        if (this.soon = this.soonTaken = null, !this.playing) {
          this.pausedAt = ((_b2 = this.analysis) == null ? void 0 : _b2.beats[e]) ?? 0;
          return;
        }
        this.undecide(), this.forced = e, this.schedule();
      }
    }
    exits(e, t) {
      var _a, _b2;
      const r = [], s = ((_a = this.graph) == null ? void 0 : _a.beats) ?? 0, o = ((_b2 = this.graph) == null ? void 0 : _b2.last_jump_back) ?? null, l = this.settings.length === 0 && o !== null;
      for (let u = Math.max(0, e); u < s && r.length < t; u++) {
        if (l && u > o) {
          const f = this.rescue(o);
          f !== null && r.push({
            from: u,
            to: f
          });
          break;
        }
        let d = null;
        for (const [f, v] of this.from.get(u) ?? []) l && f > o || (!d || v > d[1]) && (d = [
          f,
          v
        ]);
        if (d && r.push({
          from: u,
          to: d[0]
        }), l && u === o) break;
      }
      return r;
    }
    nextBeat() {
      var _a, _b2;
      if (this.playing) {
        const r = (((_a = this.ctx) == null ? void 0 : _a.currentTime) ?? 0) + 0.03, s = this.anchors.find((l) => l.ctx > r), o = [
          ...this.anchors
        ].reverse().find((l) => l.ctx <= r);
        return s && o ? o.beat + 1 : this.next;
      }
      const e = ((_b2 = this.analysis) == null ? void 0 : _b2.beats) ?? [];
      let t = 0;
      for (; t + 1 < e.length && e[t + 1] <= this.pausedAt; ) t++;
      return t + 1;
    }
    jumpSoon(e = 1) {
      if (!this.graph) return null;
      const t = this.exits(this.nextBeat(), Math.max(1, e)), r = t[Math.min(Math.max(1, e), t.length) - 1] ?? null;
      return r ? (this.forced = null, this.playing && this.undecide(), this.soon = r, this.soonTaken = null, this.playing && this.schedule(), r) : null;
    }
    jumpLater() {
      if (!this.graph) return null;
      this.playing && this.undecide();
      const e = this.soon ?? null;
      if (!e) return this.jumpSoon(1);
      const t = this.exits(e.from + 1, 1)[0] ?? null;
      return t && (this.soon = t), this.playing && this.schedule(), this.soon;
    }
    cancelJumpSoon() {
      this.playing && this.undecide(), this.soon = this.soonTaken = null, this.playing && this.schedule();
    }
    undecide() {
      if (!this.ctx) return;
      const e = this.ctx.currentTime + 0.03, t = this.anchors.findIndex((l) => l.ctx > e);
      if (t <= 0) return;
      const r = this.anchors[t - 1], s = this.anchors[t].ctx;
      this.soonTaken && this.soonTaken.at > e && (this.soon = {
        from: this.soonTaken.from,
        to: this.soonTaken.to
      }, this.soonTaken = null);
      for (const l of [
        ...this.voices
      ]) l.start > e && this.stopVoice(l, e);
      const o = this.jumpLog.filter((l) => l.at > e).length;
      this.jumpLog = this.jumpLog.filter((l) => l.at <= e), this.jumpCount -= o, this.voice = this.voices.filter((l) => l.start <= e).pop() ?? null, this.anchors = this.anchors.slice(0, t), this.next = r.beat + 1, this.nextAt = s;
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
      var _a, _b2, _c2;
      const e = this.position(), t = ((_a = this.analysis) == null ? void 0 : _a.beats) ?? [];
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
        soon: this.soon ?? (this.soonTaken && this.soonTaken.at > s ? {
          from: this.soonTaken.from,
          to: this.soonTaken.to
        } : null),
        graph: this.graph,
        beatTimes: t
      };
    }
    destroy() {
      this.halt(), this.follow(null), this.buffer = null, this.fns.clear();
    }
  }
  const Wd = /* @__PURE__ */ new Map();
  function d2(n) {
    let e = Wd.get(n);
    return e || (e = fetch(`https://www.youtube.com/oembed?format=json&url=${encodeURIComponent(`https://www.youtube.com/watch?v=${n}`)}`).then((t) => t.ok ? t.json() : null).then((t) => (t == null ? void 0 : t.title) ?? null).catch(() => null), Wd.set(n, e)), e;
  }
  const zd = 15, h2 = 0.15;
  function bl(n) {
    return n.kind === "track" ? `${n.track.title} \xB7 ${n.track.artist}` : n.title;
  }
  function rp(n, e) {
    const t = [];
    for (const r of n) if ("album" in r) {
      const s = e.find((o) => o.id === r.album);
      if (s) for (const o of s.tracks) t.push({
        kind: "track",
        track: o,
        album: s
      });
    } else t.push(tp(r.url, r.title));
    return t;
  }
  class f2 {
    constructor(e = null) {
      this.host = e, this.items = [], this.index = -1, this.state = "stopped", this.automatic = true, this.shuffle = false, this.volume = 0.8, this.note = "", this.sources = {}, this.infiniteOn = false, this.source = null, this.offSource = null, this.failures = 0, this.retries = 0, this.lastPos = -1, this.stillFor = 0, this.watchdog = null, this.holds = /* @__PURE__ */ new Map(), this.holdId = 0, this.resumeAfterHold = false, this.listeners = /* @__PURE__ */ new Set(), this.history = [], this.analysis = null, this.analyses = /* @__PURE__ */ new Map(), this.resumeAt = 0, this.namingList = /* @__PURE__ */ new Set(), this.wentOffline = () => {
        (this.state === "playing" || this.state === "waiting" || this.state === "loading") && (this.note = "Offline: the music carries on when the network is back", this.setState("offline"));
      }, this.cameOnline = () => {
        var _a;
        this.state === "offline" && this.index >= 0 && (this.note = "Back online", this.playAt(this.index, false, ((_a = this.source) == null ? void 0 : _a.position()) ?? 0));
      }, typeof window < "u" && (window.addEventListener("offline", this.wentOffline), window.addEventListener("online", this.cameOnline)), this.watchdog = setInterval(() => this.watch(), 1e3);
    }
    setHost(e) {
      var _a, _b2, _c2;
      if (e === this.host) return;
      this.host = e;
      const t = this.source;
      for (const o of [
        "youtube",
        "bandcamp",
        "local"
      ]) {
        const l = this.sources[o];
        l && (l === t && (this.resumeAt = l.position(), (_a = this.offSource) == null ? void 0 : _a.call(this), this.offSource = null, this.source = null, this.note = "Stopped when its panel closed: open it and press play to carry on", this.setState("paused")), l.destroy(), delete this.sources[o]);
      }
      const r = (_b2 = this.items[this.index]) == null ? void 0 : _b2.item, s = r && (r.kind === "youtube" || r.kind === "youtube-list" || r.kind === "bandcamp" || r.kind === "local");
      e && s && !this.source && this.playAt(this.index, false, this.resumeAt, false), e && ((_c2 = this.sources.infinite) == null ? void 0 : _c2.refollow());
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
    addLocal(e, t = false) {
      var _a;
      let r = -1;
      for (const s of e) {
        let o = this.items.findIndex((l) => l.item.kind === "local" && l.item.id === s.id);
        o < 0 && (this.items.push({
          item: {
            kind: "local",
            id: s.id,
            title: s.title,
            video: s.video,
            analyzed: !!((_a = s.analysis) == null ? void 0 : _a.infinite)
          },
          on: true
        }), o = this.items.length - 1), r < 0 && (r = o);
      }
      t && r >= 0 ? this.playAt(r) : this.changed();
    }
    markAnalyzed(e) {
      var _a, _b2;
      const t = this.items.findIndex((s) => s.item.kind === "local" && s.item.id === e);
      if (t < 0) return;
      const r = this.items[t].item;
      if (r.analyzed = true, t === this.index && this.infiniteOn) {
        const s = ((_a = this.source) == null ? void 0 : _a.position()) ?? 0, o = this.state === "playing" || this.state === "loading" || this.state === "waiting";
        (_b2 = this.source) == null ? void 0 : _b2.pause(), this.playAt(t, false, s, o);
      } else this.changed();
    }
    syncPlaylist() {
      var _a, _b2, _c2;
      const e = (_a = this.items[this.index]) == null ? void 0 : _a.item, t = this.source;
      if ((e == null ? void 0 : e.kind) !== "youtube-list" || !(t instanceof ml)) return;
      const r = t.playlist();
      if (!r) return;
      const s = new Map((e.videos ?? []).map((d) => [
        d.id,
        d.title
      ]));
      ((_b2 = e.videos) == null ? void 0 : _b2.length) === r.ids.length && e.at === r.index || (e.videos = r.ids.map((d) => ({
        id: d,
        title: s.get(d)
      })), e.at = r.index, this.changed()), e.title === "YouTube playlist" && !this.namingList.has(e.listId) && (this.namingList.add(e.listId), fetch(`https://www.youtube.com/oembed?format=json&url=${encodeURIComponent(`https://www.youtube.com/playlist?list=${e.listId}`)}`).then((d) => d.ok ? d.json() : null).then((d) => {
        (d == null ? void 0 : d.title) && (e.title = d.title, this.changed());
      }).catch(() => {
      }));
      const l = t.title, u = (_c2 = e.videos) == null ? void 0 : _c2[r.index];
      u && l && !u.title && (u.title = l, this.changed());
      for (const d of e.videos ?? []) d.title || d2(d.id).then((f) => {
        f && !d.title && (d.title = f, this.changed());
      });
    }
    playInList(e, t) {
      var _a;
      const r = (_a = this.items[e]) == null ? void 0 : _a.item;
      if ((r == null ? void 0 : r.kind) === "youtube-list") {
        if (r.at = t, e === this.index && this.source instanceof ml && this.source.playIndex(t)) {
          this.changed();
          return;
        }
        this.playAt(e);
      }
    }
    addUrl(e, t = true) {
      const r = tp(e), s = G_(e, r);
      let o = true;
      try {
        new URL(e.trim());
      } catch {
        o = false;
      }
      const l = r.kind === "page" && /youtube|youtu\.be/.test(r.url);
      o && !l && this.add(r, t), this.note = s, this.changed();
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
      var _a, _b2, _c2;
      if (e === this.infiniteOn) return;
      this.infiniteOn = e, this.note = e ? "Infinite: our pieces play on, jumping between beats that sound alike" : "Infinite off: each piece plays straight through";
      const t = (_a = this.items[this.index]) == null ? void 0 : _a.item, r = this.state === "playing" || this.state === "loading" || this.state === "waiting";
      if (((t == null ? void 0 : t.kind) === "track" || (t == null ? void 0 : t.kind) === "local" && t.analyzed) && this.index >= 0) {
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
      return e || (e = new yl((t) => this.analysisAt(t), () => this.host), this.sources.infinite = e), e;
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
      var _a;
      this.resumeAfterHold = false, (_a = this.source) == null ? void 0 : _a.pause(), this.source && !this.source.controllable && this.setState("paused");
    }
    toggle() {
      this.state === "playing" || this.state === "loading" || this.state === "waiting" ? this.pause() : this.play();
    }
    stop() {
      var _a;
      (_a = this.source) == null ? void 0 : _a.pause(), this.setState("stopped");
    }
    get rolling() {
      return this.state === "playing" || this.state === "loading" || this.state === "waiting" || this.index < 0;
    }
    async next(e = this.rolling) {
      var _a, _b2;
      if (e && ((_b2 = (_a = this.source) == null ? void 0 : _a.nextWithin) == null ? void 0 : _b2.call(_a))) return;
      const t = this.pick(1);
      if (t < 0) {
        this.note = "Nothing to play: check some pieces", this.setState("stopped");
        return;
      }
      await this.playAt(t, true, 0, e);
    }
    async prev(e = this.rolling) {
      var _a;
      const t = ((_a = this.source) == null ? void 0 : _a.position()) ?? 0;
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
      var _a, _b2;
      const o = this.items[e];
      if (!o) return;
      t && this.index >= 0 && this.index !== e && this.history.push(this.index), this.history.length > 100 && this.history.shift(), this.index = e, this.retries = 0, this.stillFor = 0, this.lastPos = -1;
      const l = o.item;
      if (this.analysis = null, l.kind === "track" && l.track.analysis && this.fetchAnalysis(l.track.analysis, e), l.kind === "local" && l.analyzed && Ii().get(l.id).then((d) => {
        this.index === e && (this.analysis = (d == null ? void 0 : d.analysis) ?? null, this.changed());
      }), l.kind === "page") {
        window.open(l.url, "_blank", "noopener"), this.note = `${l.title} opened in a tab of its own: it does not play inside another page`, this.setState("paused");
        return;
      }
      const u = this.sourceFor(l);
      u !== this.source && ((_a = this.source) == null ? void 0 : _a.pause(), (_b2 = this.offSource) == null ? void 0 : _b2.call(this), this.source = u, this.offSource = u.on((d) => this.heard(d))), this.setState("loading");
      try {
        if (await u.load(l, r, !s), this.applyVolume(), !u.controllable) {
          this.note = "Press play in the player below. The Jukebox cannot start or stop it, so it waits for you to choose the next piece.", this.setState("paused");
          return;
        }
        if (u instanceof yl && !u.hasMap() && (this.note = "This piece has no jump map (its analysis did not load): it plays straight through", console.warn("[jukebox] Infinite Jukebox: no jump map for", bl(l))), !s) {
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
      var _a;
      return !this.analysis || this.state !== "playing" ? null : Y_(this.analysis, ((_a = this.source) == null ? void 0 : _a.position()) ?? 0);
    }
    sourceFor(e) {
      if (this.infiniteOn && (e.kind === "track" && e.track.analysis || e.kind === "local" && e.analyzed)) return this.infiniteSource();
      const t = e.kind === "track" || e.kind === "audio" ? "audio" : e.kind === "bandcamp" ? "bandcamp" : e.kind === "local" ? "local" : "youtube";
      let r = this.sources[t];
      if (!r) {
        const s = this.host ?? document.createElement("div");
        r = t === "audio" ? new s2() : t === "bandcamp" ? new a2(s) : t === "local" ? new o2(s) : new ml(s), this.sources[t] = r;
      }
      return r;
    }
    heard(e) {
      var _a;
      switch (e.type) {
        case "playing": {
          this.failures = 0, this.retries = 0, /^(Offline|Back online|Cued at the start)|trying again/.test(this.note) && (this.note = "");
          const t = (_a = this.items[this.index]) == null ? void 0 : _a.item, r = this.source;
          t && t.kind === "youtube" && r.title && t.title === "YouTube video" && (t.title = r.title), this.setState("playing"), this.syncPlaylist();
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
      var _a;
      if (!navigator.onLine) {
        this.note = "Offline: the music carries on when the network is back", this.setState("offline");
        return;
      }
      const r = this.items[this.index] ? bl(this.items[this.index].item) : "the piece";
      if (!t && this.retries < 3) {
        this.retries++;
        const o = 1e3 * 2 ** this.retries;
        this.note = `${r}: ${e}; trying again in ${o / 1e3} s`, this.setState("waiting");
        const l = ((_a = this.source) == null ? void 0 : _a.position()) ?? 0, u = this.index;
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
      var _a;
      if (this.state !== "playing" && this.state !== "waiting") {
        this.stillFor = 0;
        return;
      }
      this.syncPlaylist();
      const e = ((_a = this.source) == null ? void 0 : _a.position()) ?? 0;
      Math.abs(e - this.lastPos) < 0.05 ? this.stillFor++ : this.stillFor = 0, this.lastPos = e, this.stillFor >= zd && (this.stillFor = 0, this.recover(`stuck for ${zd} s`, this.retries >= 2)), this.changed();
    }
    interrupt(e = "pause") {
      var _a;
      const t = ++this.holdId, r = this.state === "playing" || this.state === "loading" || this.state === "waiting";
      return this.holds.size || (this.resumeAfterHold = r), this.holds.set(t, e), e === "pause" && ((_a = this.source) == null ? void 0 : _a.pause()), this.applyVolume(), this.changed(), () => {
        var _a2;
        this.holds.delete(t) && (this.applyVolume(), !this.holds.size && this.resumeAfterHold && ((_a2 = this.source) == null ? void 0 : _a2.play()), this.changed());
      };
    }
    applyVolume() {
      var _a;
      const e = [
        ...this.holds.values()
      ].includes("duck");
      (_a = this.source) == null ? void 0 : _a.setVolume(e ? this.volume * h2 : this.volume);
    }
    setState(e) {
      this.state = e, this.changed();
    }
    get view() {
      var _a, _b2, _c2, _d2, _e3;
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
          label: bl(t.item)
        })),
        current: ((_a = this.items[this.index]) == null ? void 0 : _a.item) ?? null,
        position: ((_b2 = this.source) == null ? void 0 : _b2.position()) ?? 0,
        duration: ((_c2 = this.source) == null ? void 0 : _c2.duration()) || (((_d2 = this.items[this.index]) == null ? void 0 : _d2.item.kind) === "track" ? this.items[this.index].item.track.seconds ?? 0 : 0),
        volume: this.volume,
        note: this.note,
        interrupted: e.includes("pause") ? "pause" : e.length ? "duck" : null,
        manual: !!this.source && !this.source.controllable,
        infinite: this.infiniteOn,
        played: this.source instanceof yl ? this.source.played() : ((_e3 = this.source) == null ? void 0 : _e3.position()) ?? 0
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
  let vo = null;
  function sp(n) {
    return vo || (vo = new f2(), vo.setItems(n())), vo;
  }
  const ip = [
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
  ], op = [
    {
      album: "jerry-martin/be-tonal"
    }
  ];
  var p2 = Z('<div class="infinite-caption svelte-eean8a"><b class="svelte-eean8a"> </b> </div>'), m2 = Z(`<div class="infinite-room svelte-eean8a"><canvas class="infinite-map svelte-eean8a" title="The Infinite Jukebox's map: the piece's beats round the circle, colored by their sound, and the jumps between beats that sound alike. Click a beat on the ring to go there. Tap the middle to jump at the next place it can, again for the one after; press and hold to cancel."></canvas> <!></div>`);
  function v2(n, e) {
    _t(e, true);
    let t = Lt(e, "size", 3, 260), r = ne(null), s = ne(0);
    const o = pe(() => Math.max(80, Math.floor(i(s) ? Math.min(t(), i(s)) : t())));
    let l = null, u = "", d = 0, f = ne(""), v = ne("");
    const g = 450;
    let y = null, _ = null, E = false;
    const p = (D, V) => {
      const ue = V / 2, H = V / 2 - 2, se = H - Math.max(8, V * 0.06);
      return {
        c: ue,
        rOut: H,
        rIn: se,
        ang: (ie) => -Math.PI / 2 + 2 * Math.PI * (ie + 0.5) / D
      };
    };
    function A(D, V) {
      const ue = parseInt(D.slice(1), 16);
      return `rgba(${ue >> 16 & 255},${ue >> 8 & 255},${ue & 255},${V})`;
    }
    function L(D, V, ue, H) {
      const se = V.rIn - 1, ve = V.ang(ue), ie = V.ang(H), we = V.c + se * Math.cos(ve), Q = V.c + se * Math.sin(ve), de = V.c + se * Math.cos(ie), ye = V.c + se * Math.sin(ie);
      let U = Math.abs(ve - ie);
      U > Math.PI && (U = 2 * Math.PI - U);
      const q = 0.15 + 0.5 * (1 - U / Math.PI), Pe = V.c + ((we + de) / 2 - V.c) * q, Be = V.c + ((Q + ye) / 2 - V.c) * q;
      D.beginPath(), D.moveTo(we, Q), D.quadraticCurveTo(Pe, Be, de, ye), D.stroke();
    }
    function T(D, V, ue) {
      var _a, _b2, _c2;
      const H = D.graph;
      l = document.createElement("canvas"), l.width = l.height = V * ue;
      const se = l.getContext("2d");
      se.scale(ue, ue);
      const ve = H.beats, ie = p(ve, V);
      se.lineWidth = 1;
      const we = /* @__PURE__ */ new Map();
      for (const ye of H.jumps) {
        const U = we.get(ye[0]);
        (!U || ye[2] > U[2]) && we.set(ye[0], ye);
      }
      const Q = /* @__PURE__ */ new Set();
      for (const [ye, U, q] of we.values()) {
        const Pe = ye < U ? `${ye}:${U}` : `${U}:${ye}`;
        if (Q.has(Pe)) continue;
        Q.add(Pe);
        const Be = se.createLinearGradient(ie.c + ie.rIn * Math.cos(ie.ang(ye)), ie.c + ie.rIn * Math.sin(ie.ang(ye)), ie.c + ie.rIn * Math.cos(ie.ang(U)), ie.c + ie.rIn * Math.sin(ie.ang(U)));
        Be.addColorStop(0, A(((_a = H.colors) == null ? void 0 : _a[ye]) ?? "#888888", 0.25 + 0.45 * q)), Be.addColorStop(1, A(((_b2 = H.colors) == null ? void 0 : _b2[U]) ?? "#888888", 0.25 + 0.45 * q)), se.strokeStyle = Be, L(se, ie, ye, U);
      }
      const de = 2 * Math.PI / ve;
      for (let ye = 0; ye < ve; ye++) {
        const U = ie.ang(ye);
        se.beginPath(), se.arc(ie.c, ie.c, ie.rOut, U - de / 2, U + de / 2 + 2e-3), se.arc(ie.c, ie.c, ie.rIn, U + de / 2 + 2e-3, U - de / 2, true), se.closePath(), se.fillStyle = ((_c2 = H.colors) == null ? void 0 : _c2[ye]) ?? "#888", se.fill();
      }
    }
    let B = "";
    function P() {
      d = requestAnimationFrame(P);
      try {
        O();
      } catch (D) {
        const V = D.message;
        V !== B && (B = V, console.error("Infinite Jukebox map:", D));
      }
    }
    function O() {
      var _a, _b2;
      if (!i(r)) return;
      const D = i(r).getContext("2d");
      if (!D) return;
      const V = window.devicePixelRatio || 1, ue = i(o);
      i(r).width !== ue * V && (i(r).width = i(r).height = ue * V, u = ""), D.setTransform(1, 0, 0, 1, 0, 0), D.clearRect(0, 0, i(r).width, i(r).height);
      const H = (_a = e.source) == null ? void 0 : _a.state();
      if (!(H == null ? void 0 : H.graph)) {
        C(f, C(v, ""), true), D.scale(V, V), D.fillStyle = "rgba(255,255,255,0.5)", D.font = "12px system-ui, sans-serif", D.textAlign = "center", D.fillText(e.source ? "No map for this piece" : "Play one of our pieces", ue / 2, ue / 2);
        return;
      }
      const se = `${H.beatTimes.length}:${H.graph.jumps.length}:${(_b2 = H.graph.colors) == null ? void 0 : _b2[0]}:${ue}:${V}`;
      (se !== u || !l) && (T(H, ue, V), u = se), D.drawImage(l, 0, 0), D.scale(V, V);
      const ve = H.graph.beats, ie = p(ve, ue);
      D.lineWidth = 1.6;
      for (const [U, q] of H.graph.jumps) U === H.beat + 1 && (D.strokeStyle = "rgba(255,255,255,0.55)", L(D, ie, U, q));
      const we = (U) => (U - H.beat + ve) % ve;
      if (H.soon) {
        D.lineWidth = 3, D.setLineDash([
          6,
          4
        ]), D.strokeStyle = "rgba(255,220,40,0.95)", L(D, ie, H.soon.from, H.soon.to), D.setLineDash([]);
        const U = ie.ang(H.soon.from), q = 0.75 + 0.25 * Math.sin(performance.now() / 120), Pe = ie.rIn - 1, Be = Math.max(14, ue * 0.09), He = Math.max(6, ue * 0.035), oe = Math.cos(U), W = Math.sin(U), fe = -W, te = oe, De = ie.c + (Pe - Be) * oe, Oe = ie.c + (Pe - Be) * W;
        D.beginPath(), D.moveTo(ie.c + Pe * oe, ie.c + Pe * W), D.lineTo(De + He * fe, Oe + He * te), D.lineTo(De - He * fe, Oe - He * te), D.closePath(), D.fillStyle = `rgba(255,220,40,${q})`, D.fill(), D.strokeStyle = "#000", D.lineWidth = 1.5, D.stroke();
        const lt = ie.ang(H.soon.to);
        D.beginPath(), D.arc(ie.c + (ie.rIn - 4) * Math.cos(lt), ie.c + (ie.rIn - 4) * Math.sin(lt), 4, 0, 2 * Math.PI), D.fillStyle = "rgb(255,220,40)", D.fill();
      }
      if (y && !y.cancelled && H.soon) {
        const U = Math.min(1, (performance.now() - y.t) / g);
        D.lineWidth = 4, D.strokeStyle = "rgba(255,90,60,0.9)", D.beginPath(), D.arc(ie.c, ie.c, Math.max(12, ue * 0.08), -Math.PI / 2, -Math.PI / 2 + U * 2 * Math.PI), D.stroke();
      }
      if (H.lastJump) {
        const U = H.played - H.lastJump.played, q = Math.max(0.25, 1 - U / 4);
        D.lineWidth = 4, D.strokeStyle = `rgba(60,255,40,${q})`, L(D, ie, H.lastJump.from, H.lastJump.to);
      }
      if (H.beat >= 0 && H.beat < ve) {
        const U = ie.ang(H.beat);
        D.lineWidth = 2, D.strokeStyle = "rgba(255,255,255,0.9)", D.beginPath(), D.moveTo(ie.c + ie.rIn * 0.35 * Math.cos(U), ie.c + ie.rIn * 0.35 * Math.sin(U)), D.lineTo(ie.c + (ie.rIn - 2) * Math.cos(U), ie.c + (ie.rIn - 2) * Math.sin(U)), D.stroke(), D.beginPath(), D.arc(ie.c + (ie.rOut + ie.rIn) / 2 * Math.cos(U), ie.c + (ie.rOut + ie.rIn) / 2 * Math.sin(U), Math.max(3.5, (ie.rOut - ie.rIn) * 0.5 + 1), 0, 2 * Math.PI), D.fillStyle = "#ffffff", D.fill(), D.strokeStyle = "#000", D.lineWidth = 1.5, D.stroke();
      }
      const Q = (U) => `${Math.floor(U / 60)}:${String(Math.floor(U % 60)).padStart(2, "0")}`, de = `${H.jumps} jump${H.jumps === 1 ? "" : "s"} \xB7 ${Q(H.played)} played`;
      let ye = H.ending ? "heading for the ending" : `beat ${H.beat + 1} of ${ve}`;
      H.soon && (ye = `jump in ${we(H.soon.from)}`), de !== i(f) && C(f, de), ye !== i(v) && C(v, ye, true);
    }
    kt(() => (d = requestAnimationFrame(P), () => cancelAnimationFrame(d)));
    function N(D) {
      var _a;
      const V = (_a = e.source) == null ? void 0 : _a.state();
      if (!(V == null ? void 0 : V.graph) || !i(r)) return null;
      const ue = i(r).getBoundingClientRect(), H = D.clientX - ue.left - ue.width / 2, se = D.clientY - ue.top - ue.height / 2, ve = Math.hypot(H, se) / (ue.width / i(o)), ie = p(V.graph.beats, i(o));
      let we = Math.atan2(se, H) + Math.PI / 2;
      we < 0 && (we += 2 * Math.PI);
      const Q = Math.floor(we / (2 * Math.PI) * V.graph.beats);
      return {
        dist: ve,
        beat: Q,
        middle: ve < ie.rIn - 12,
        ring: ve >= ie.rIn - 12 && ve <= ie.rOut + 6
      };
    }
    function G(D) {
      var _a;
      if (D.button !== 0) return;
      const V = N(D);
      V && (V.middle ? (y = {
        t: performance.now(),
        cancelled: false
      }, (_a = i(r)) == null ? void 0 : _a.setPointerCapture(D.pointerId), D.preventDefault(), _ && clearTimeout(_), _ = setTimeout(() => {
        var _a2;
        _ = null, y && (y.cancelled = true, (_a2 = e.source) == null ? void 0 : _a2.cancelJumpSoon());
      }, g)) : E = V.ring);
    }
    function K(D) {
      var _a, _b2;
      if (y) {
        _ && clearTimeout(_), _ = null;
        const ue = !y.cancelled;
        y = null, ue && ((_a = e.source) == null ? void 0 : _a.jumpLater());
        return;
      }
      if (!E) return;
      E = false;
      const V = N(D);
      (V == null ? void 0 : V.ring) && ((_b2 = e.source) == null ? void 0 : _b2.goTo(V.beat));
    }
    function ke() {
      _ && clearTimeout(_), _ = null, y = null, E = false;
    }
    var Se = m2(), Ee = S(Se);
    bn(Ee, (D) => C(r, D), () => i(r));
    var he = x(Ee, 2);
    {
      var _e3 = (D) => {
        var V = p2(), ue = S(V), H = S(ue, true);
        w(ue);
        var se = x(ue);
        w(V), ce(() => {
          ee(H, i(f)), ee(se, ` \xB7 ${i(v) ?? ""}`);
        }), z(D, V);
      };
      Le(he, (D) => {
        i(f) && D(_e3);
      });
    }
    w(Se), ce(() => Dt(Ee, `width: ${i(o) ?? ""}px; height: ${i(o) ?? ""}px`)), re("pointerdown", Ee, G), re("pointerup", Ee, K), xn("pointercancel", Ee, ke), av(Se, "clientWidth", (D) => C(s, D)), z(n, Se), St();
  }
  wn([
    "pointerdown",
    "pointerup"
  ]);
  var g2 = Z('<img class="cover svelte-197vs7s"/>'), y2 = Z('<div class="by svelte-197vs7s"> </div>'), b2 = Z('<div class="by svelte-197vs7s"> <i> </i> </div>'), w2 = Z('<p class="note svelte-197vs7s"> </p>'), k2 = Z('<p class="inf-hint svelte-197vs7s">Analyzing this file for the Infinite Jukebox\u2026</p>'), _2 = Z("<option> </option>"), S2 = Z("<option> </option>"), x2 = Z("<option> </option>"), T2 = Z('<label class="inf-slider svelte-197vs7s"><span class="svelte-197vs7s"> </span> <input type="range" min="0" max="1" step="0.01"/></label>'), E2 = Z('<label class="inf-slider svelte-197vs7s"><span class="svelte-197vs7s"><input type="checkbox"/> </span> <input type="range" min="0" max="1" step="0.01"/></label>'), A2 = Z(`<div class="inf-row svelte-197vs7s"><label title="How long to play before heading for the piece's own ending" class="svelte-197vs7s">Length <select></select></label> <label title="Pick at random among the best this many choices, weighted by score (1: always the best)" class="svelte-197vs7s">Best of <select></select></label> <label title="Beats to play after a jump before the next" class="svelte-197vs7s">Gap <select></select></label></div> <details class="inf-more svelte-197vs7s"><summary class="svelte-197vs7s">How it chooses</summary> <p class="inf-gloss svelte-197vs7s">At every beat each choice, carrying on or one of the jumps from here, gets a score from these rules, each as strong as its slider. Noise is added, and one of the best is picked.</p> <!> <p class="inf-gloss svelte-197vs7s">The mood to head for (Essentia's measures of the piece, low to high):</p> <!></details>`, 1), M2 = Z('<div class="infinite svelte-197vs7s"><!> <!></div>'), P2 = Z("<span><b> </b> </span>"), C2 = Z('<p class="tnote svelte-197vs7s"> </p>'), L2 = Z('<a target="_blank" rel="noopener" class="svelte-197vs7s"> </a>'), R2 = Z('<div class="credits svelte-197vs7s"><div class="musicians svelte-197vs7s"></div> <!> <div class="links svelte-197vs7s"></div> <details class="svelte-197vs7s"><summary> </summary> <p class="svelte-197vs7s"> </p> <p class="perm svelte-197vs7s"> </p></details></div>'), I2 = Z('<span class="chip svelte-197vs7s">analyzing\u2026</span>'), O2 = Z('<button type="button" class="chip svelte-197vs7s" title="Let this page read the file again">reconnect</button>'), F2 = Z('<span class="chip svelte-197vs7s"> </span>'), D2 = Z('<span class="chip on svelte-197vs7s" title="Analyzed: the Infinite Jukebox can play it">\u221E</span>'), N2 = Z('<button type="button" class="chip svelte-197vs7s" title="Analyze it for the Infinite Jukebox">\u221E?</button>'), $2 = Z('<!> <button type="button" class="x svelte-197vs7s" title="Take it off the list (the file stays where it is)">\xD7</button>', 1), B2 = Z('<button type="button" class="x svelte-197vs7s" title="Take it off the list">\xD7</button>'), U2 = Z('<li><button type="button" class="pick svelte-197vs7s" title="Play this video, and the playlist on from it"> </button></li>'), W2 = Z(`<li class="sub svelte-197vs7s"><ol class="videos svelte-197vs7s" title="The playlist's videos, as YouTube lists them"></ol></li>`), z2 = Z('<li><input type="checkbox" class="svelte-197vs7s"/> <button type="button" class="pick svelte-197vs7s"> </button> <!></li> <!>', 1), j2 = Z('<button type="button" title="Let this page read your files again: the browser asks once" class="svelte-197vs7s">Reconnect all</button>'), H2 = Z('<button type="button" title="Moved them? Pick the folder they are in now" class="svelte-197vs7s">Find in a folder\u2026</button>'), V2 = Z('<p class="note svelte-197vs7s"> </p>'), q2 = Z('<div class="local-row svelte-197vs7s"><button type="button" title="Your own music and videos: they stay on your disk; this browser keeps a link to each, and its analysis" class="svelte-197vs7s">Open files\u2026</button> <!> <!> <span class="drop-hint svelte-197vs7s">or drop them here</span></div> <!>', 1), Y2 = Z(`<div class="now svelte-197vs7s"><!> <div class="what svelte-197vs7s"><div class="title svelte-197vs7s"> </div> <!> <!> <div class="state svelte-197vs7s"><span class="clock svelte-197vs7s"> </span> </div></div></div> <div class="controls svelte-197vs7s"><button type="button" title="Back: the start of this piece, or the one before. Paused, it waits there: cued to begin on the first note." class="svelte-197vs7s">\u23EE</button> <button type="button" class="big svelte-197vs7s"> </button> <button type="button" title="Next piece. Paused, it waits at its start: cued to begin on the first note." class="svelte-197vs7s">\u23ED</button> <button type="button"> </button> <button type="button"><span class="inf-sign svelte-197vs7s">\u221E</span> Infinite</button> <button type="button">\u{1F500}</button> <input type="range" min="0" max="1" step="0.01" aria-label="Volume" title="Volume" class="svelte-197vs7s"/> <!></div> <!> <!> <details class="inf-about svelte-197vs7s"><summary class="svelte-197vs7s">About the Infinite Jukebox</summary> <p class="inf-hint svelte-197vs7s">Press <b>\u221E Infinite</b> to play a piece on as long as you like: at each beat it may jump to another beat that sounds alike, so the music never has to end. The map shows the piece's beats round a circle and the jumps across it.</p> <p class="inf-hint svelte-197vs7s">It plays our own pieces and your own files: <button type="button" class="linkish svelte-197vs7s">open your files</button> or drop them here, and press \u221E beside one to analyze it, in this browser. YouTube and Bandcamp play straight through: a page can't hear them, so they can't be analyzed.</p> <p class="tribute svelte-197vs7s">The Infinite Jukebox is based on the work of <a href="https://musicmachinery.com/" target="_blank" rel="noopener" class="svelte-197vs7s">Paul Lamere</a> at <a href="https://en.wikipedia.org/wiki/The_Echo_Nest" target="_blank" rel="noopener" class="svelte-197vs7s">The Echo Nest</a>: his <a href="https://musicmachinery.com/2012/11/12/the-infinite-jukebox/" target="_blank" rel="noopener" class="svelte-197vs7s">Infinite Jukebox</a>,
			made at the Boston Music Hack Day in November 2012
			(<a href="https://musicmachinery.substack.com/p/the-infinite-jukebox-10-years-later" target="_blank" rel="noopener" class="svelte-197vs7s">ten years later</a>),
			which played a song forever by jumping between beats that sound alike, using The Echo Nest's analysis of music by <a href="https://www.media.mit.edu/people/tristan/overview/" target="_blank" rel="noopener" class="svelte-197vs7s">Tristan Jehan</a>, <a href="https://variogram.com/" target="_blank" rel="noopener" class="svelte-197vs7s">Brian Whitman</a> and their colleagues.
			Izzy Dahanela's <a href="https://github.com/UnderMybrella/EternalJukebox" target="_blank" rel="noopener" class="svelte-197vs7s">Eternal Jukebox</a> carried it on. This one makes its own analysis from the audio with <a href="https://essentia.upf.edu/" target="_blank" rel="noopener" class="svelte-197vs7s">Essentia</a>.</p></details> <!> <!> <details class="playlist svelte-197vs7s" open=""><summary class="svelte-197vs7s"> </summary> <ol class="list svelte-197vs7s"></ol></details> <!> <form class="add svelte-197vs7s"><input type="url" placeholder="Music URL" title="A YouTube video or playlist, a Bandcamp embed, or the address of an MP3 or another sound file" aria-label="Add music by its address: a YouTube video or playlist, a Bandcamp embed, an MP3" class="svelte-197vs7s"/> <button type="submit">Add</button></form>`, 1), G2 = Z('<div role="region" aria-label="The Jukebox: drop music or video files here"><div></div> <!></div>');
  function X2(n, e) {
    _t(e, true);
    let t = Lt(e, "jukebox", 3, null), r = Lt(e, "compact", 3, false), s = ne(void 0), o = ne(null), l = ne(""), u = null;
    const d = typeof indexedDB < "u" ? Ii() : null;
    let f = ne(Wt({})), v = Wt({}), g = ne(false), y = ne("");
    const _ = typeof window < "u" && "showDirectoryPicker" in window;
    async function E() {
      if (!d) return;
      const U = await d.list();
      C(f, Object.fromEntries(U.map((q) => [
        q.id,
        q
      ])), true);
      for (const q of U) v[q.id] !== "analyzing" && (v[q.id] = await d.state(q));
    }
    Sr(() => {
      u = t() ?? sp(() => rp(op, ip)), u.setHost(i(s) ?? null);
      const U = u.subscribe((Pe) => C(o, Pe, true));
      let q = () => {
      };
      return d && (q = d.onChange(() => void E()), d.list().then((Pe) => {
        u == null ? void 0 : u.addLocal(Pe), E();
      })), () => {
        U(), q(), u == null ? void 0 : u.setHost(null);
      };
    });
    async function p(U) {
      var _a;
      if (!d || !u) return;
      const q = await d.add(U), Pe = U.length - q.length;
      if (C(y, Pe ? `${Pe} of them ${Pe === 1 ? "is" : "are"} not music or video, and ${Pe === 1 ? "was" : "were"} left out.` : "", true), !!q.length) {
        u.addLocal(q, true);
        for (const Be of q) ((_a = Be.analysis) == null ? void 0 : _a.infinite) || await T(Be);
      }
    }
    async function A() {
      try {
        await p(await t2());
      } catch (U) {
        U.name !== "AbortError" && C(y, U.message, true);
      }
    }
    async function L(U) {
      U.preventDefault(), C(g, false), U.dataTransfer && await p(await n2(U.dataTransfer));
    }
    async function T(U) {
      if (!d || !u) return;
      const q = await d.file(U.id);
      if (q) {
        v[U.id] = "analyzing";
        try {
          const Pe = await r2(q);
          await d.saveAnalysis(U.id, Pe), u.markAnalyzed(U.id), C(y, Pe.infinite ? "" : `${U.title} is too short to jump in: it plays straight through.`, true);
        } catch (Pe) {
          C(y, `${U.title} could not be analyzed: ${Pe.message}`);
        }
        v[U.id] = await d.state(U) ?? "ready";
      }
    }
    const B = (U) => U === "needs-permission", P = (U) => U === "missing" || U === "closed";
    async function O() {
      if (!d) return;
      const U = await d.reconnect(Object.values(i(f)).filter((q) => B(v[q.id])));
      C(y, U ? `${U} file${U === 1 ? "" : "s"} reconnected.` : "None reconnected.", true);
    }
    async function N() {
      if (d) try {
        const U = await d.findInFolder(Object.values(i(f)).filter((q) => v[q.id] !== "ready" && v[q.id] !== "analyzing"));
        C(y, U ? `Found ${U} there.` : "None of them are in that folder.", true);
      } catch (U) {
        U.name !== "AbortError" && C(y, U.message, true);
      }
    }
    async function G(U, q) {
      u == null ? void 0 : u.remove(U), await (d == null ? void 0 : d.remove(q));
    }
    const K = (U) => (U == null ? void 0 : U.kind) === "track" || (U == null ? void 0 : U.kind) === "local" && U.analyzed, ke = (U) => Number.isFinite(U) && U > 0 ? `${Math.floor(U / 60)}:${String(Math.floor(U % 60)).padStart(2, "0")}` : "0:00", Se = (U) => U.state === "playing" || U.state === "loading" || U.state === "waiting";
    function Ee(U) {
      return (U == null ? void 0 : U.kind) === "track" ? U : null;
    }
    function he() {
      !i(l).trim() || !u || (u.addUrl(i(l).trim(), true), C(l, ""));
    }
    let _e3 = ne(null);
    function D(U) {
      u && C(_e3, structuredClone(u.infiniteSettings(U)), true);
    }
    function V(U, q) {
      D({
        target: {
          [U]: q ? 0.5 : null
        }
      });
    }
    const ue = [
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
    ], H = [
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
    ], se = {
      stopped: "Stopped",
      loading: "Loading\u2026",
      playing: "Playing",
      paused: "Paused",
      waiting: "Buffering\u2026",
      offline: "Offline",
      failed: "Nothing would play"
    };
    var ve = G2();
    let ie;
    var we = S(ve);
    let Q;
    bn(we, (U) => C(s, U), () => i(s));
    var de = x(we, 2);
    {
      var ye = (U) => {
        const q = pe(() => Ee(i(o).current)), Pe = pe(() => {
          var _a, _b2;
          return ((_a = i(o).current) == null ? void 0 : _a.kind) === "youtube-list" && ((_b2 = i(o).current.videos) == null ? void 0 : _b2.length) ? i(o).current : null;
        }), Be = pe(() => {
          var _a, _b2, _c2, _d2;
          return i(o).current ? i(q) ? i(q).track.title : i(Pe) ? ((_b2 = (_a = i(Pe).videos) == null ? void 0 : _a[i(Pe).at ?? 0]) == null ? void 0 : _b2.title) ?? ((_c2 = i(o).items[i(o).index]) == null ? void 0 : _c2.label) : (_d2 = i(o).items[i(o).index]) == null ? void 0 : _d2.label : "Nothing playing";
        });
        var He = Y2(), oe = wt(He), W = S(oe);
        {
          var fe = (I) => {
            var j = g2();
            ce(() => {
              ae(j, "src", i(q).album.cover), ae(j, "alt", `${i(q).album.title ?? ""} cover`);
            }), z(I, j);
          };
          Le(W, (I) => {
            var _a;
            ((_a = i(q)) == null ? void 0 : _a.album.cover) && I(fe);
          });
        }
        var te = x(W, 2), De = S(te), Oe = S(De, true);
        w(De);
        var lt = x(De, 2);
        {
          var Je = (I) => {
            var j = y2(), xe = S(j);
            w(j), ce(() => {
              var _a;
              ae(j, "title", i(Pe).title), ee(xe, `${i(Pe).title ?? ""} \xB7 video ${(i(Pe).at ?? 0) + 1} of ${((_a = i(Pe).videos) == null ? void 0 : _a.length) ?? ""}`);
            }), z(I, j);
          };
          Le(lt, (I) => {
            i(Pe) && I(Je);
          });
        }
        var Xe = x(lt, 2);
        {
          var Me = (I) => {
            var j = b2(), xe = S(j), $e = x(xe), We = S($e, true);
            w($e);
            var qe = x($e);
            w(j), ce(() => {
              ae(j, "title", `${i(q).track.artist ?? ""}, ${i(q).album.title ?? ""} (${i(q).album.year ?? ""}), track ${i(q).track.track ?? ""}`), ee(xe, `${i(q).track.artist ?? ""} \xB7 `), ee(We, i(q).album.title), ee(qe, ` (${i(q).album.year ?? ""}) \xB7 track ${i(q).track.track ?? ""}`);
            }), z(I, j);
          };
          Le(Xe, (I) => {
            i(q) && I(Me);
          });
        }
        var xt = x(Xe, 2), Qe = S(xt), ct = S(Qe);
        w(Qe);
        var an = x(Qe);
        w(xt), w(te), w(oe);
        var Gt = x(oe, 2), me = S(Gt), Y = x(me, 2), ge = S(Y, true);
        w(Y);
        var Te = x(Y, 2), Ue = x(Te, 2);
        let Ke;
        var Re = S(Ue, true);
        w(Ue);
        var Ce = x(Ue, 2);
        let rt;
        var Tt = x(Ce, 2);
        let hn;
        var qt = x(Tt, 2);
        Nt(qt);
        var Ot = x(qt, 2);
        Km(Ot, () => e.controls ?? yo), w(Gt);
        var $t = x(Gt, 2);
        {
          var ut = (I) => {
            var j = w2(), xe = S(j, true);
            w(j), ce(() => ee(xe, i(o).note)), z(I, j);
          };
          Le($t, (I) => {
            i(o).note && I(ut);
          });
        }
        var tn = x($t, 2);
        {
          var nn = (I) => {
            var j = k2();
            z(I, j);
          };
          Le(tn, (I) => {
            var _a;
            ((_a = i(o).current) == null ? void 0 : _a.kind) === "local" && !i(o).current.analyzed && v[i(o).current.id] === "analyzing" && I(nn);
          });
        }
        var ln = x(tn, 2), it = x(S(ln), 4), bt = x(S(it));
        un(), w(it), un(2), w(ln);
        var Tn = x(ln, 2);
        {
          var kn = (I) => {
            const j = pe(() => i(_e3) ?? (u == null ? void 0 : u.infiniteSettings()) ?? null);
            var xe = M2(), $e = S(xe);
            {
              let et = pe(() => (u == null ? void 0 : u.infinite()) ?? null), st = pe(() => r() ? 180 : 250);
              v2($e, {
                get source() {
                  return i(et);
                },
                get size() {
                  return i(st);
                }
              });
            }
            var We = x($e, 2);
            {
              var qe = (et) => {
                var st = A2(), Et = wt(st), ht = S(Et), Bt = x(S(ht));
                Ze(Bt, 21, () => H, ([pt, ze]) => pt, (pt, ze) => {
                  var Ct = pe(() => wl(i(ze), 2));
                  let Rt = () => i(Ct)[0], _n2 = () => i(Ct)[1];
                  var jt = _2(), Ft = S(jt, true);
                  w(jt);
                  var rn = {};
                  ce(() => {
                    ee(Ft, _n2()), rn !== (rn = Rt()) && (jt.value = (jt.__value = Rt()) ?? "");
                  }), z(pt, jt);
                }), w(Bt);
                var b;
                ps(Bt), w(ht);
                var vt = x(ht, 2), Ge = x(S(vt));
                Ze(Ge, 20, () => [
                  1,
                  2,
                  3,
                  4,
                  5
                ], (pt) => pt, (pt, ze) => {
                  var Ct = S2(), Rt = S(Ct, true);
                  w(Ct);
                  var _n2 = {};
                  ce(() => {
                    ee(Rt, ze), _n2 !== (_n2 = ze) && (Ct.value = (Ct.__value = ze) ?? "");
                  }), z(pt, Ct);
                }), w(Ge);
                var tt;
                ps(Ge), w(vt);
                var gt = x(vt, 2), dt = x(S(gt));
                Ze(dt, 20, () => [
                  4,
                  8,
                  16,
                  32,
                  64
                ], (pt) => pt, (pt, ze) => {
                  var Ct = x2(), Rt = S(Ct, true);
                  w(Ct);
                  var _n2 = {};
                  ce(() => {
                    ee(Rt, ze), _n2 !== (_n2 = ze) && (Ct.value = (Ct.__value = ze) ?? "");
                  }), z(pt, Ct);
                }), w(dt);
                var Mt;
                ps(dt), w(gt), w(Et);
                var vn = x(Et, 2), pn = x(S(vn), 4);
                Ze(pn, 17, () => ue, (pt) => pt.key, (pt, ze) => {
                  var Ct = T2(), Rt = S(Ct), _n2 = S(Rt, true);
                  w(Rt);
                  var jt = x(Rt, 2);
                  Nt(jt), w(Ct), ce(() => {
                    ae(Ct, "title", i(ze).about), ee(_n2, i(ze).label), jn(jt, i(j)[i(ze).key]);
                  }), re("input", jt, (Ft) => D({
                    [i(ze).key]: Ft.currentTarget.valueAsNumber
                  })), z(pt, Ct);
                });
                var Bn = x(pn, 4);
                Ze(Bn, 16, () => [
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
                ], ([pt, ze]) => pt, (pt, ze) => {
                  var Ct = pe(() => wl(ze, 2));
                  let Rt = () => i(Ct)[0], _n2 = () => i(Ct)[1];
                  const jt = pe(Rt);
                  var Ft = E2(), rn = S(Ft), rr = S(rn);
                  Nt(rr);
                  var F = x(rr);
                  w(rn);
                  var J = x(rn, 2);
                  Nt(J), w(Ft), ce((be) => {
                    ae(Ft, "title", `Head for ${be ?? ""} this high; unchecked, any`), Hn(rr, i(j).target[i(jt)] !== null), ee(F, ` ${_n2() ?? ""}`), J.disabled = i(j).target[i(jt)] === null, jn(J, i(j).target[i(jt)] ?? 0.5);
                  }, [
                    () => _n2().toLowerCase()
                  ]), re("change", rr, (be) => V(i(jt), be.currentTarget.checked)), re("input", J, (be) => D({
                    target: {
                      [i(jt)]: be.currentTarget.valueAsNumber
                    }
                  })), z(pt, Ft);
                }), w(vn), ce(() => {
                  b !== (b = i(j).length) && (Bt.value = (Bt.__value = i(j).length) ?? "", Xr(Bt, i(j).length)), tt !== (tt = i(j).dither) && (Ge.value = (Ge.__value = i(j).dither) ?? "", Xr(Ge, i(j).dither)), Mt !== (Mt = i(j).minBeats) && (dt.value = (dt.__value = i(j).minBeats) ?? "", Xr(dt, i(j).minBeats));
                }), re("change", Bt, (pt) => D({
                  length: Number(pt.currentTarget.value)
                })), re("change", Ge, (pt) => D({
                  dither: Number(pt.currentTarget.value)
                })), re("change", dt, (pt) => D({
                  minBeats: Number(pt.currentTarget.value)
                })), z(et, st);
              };
              Le(We, (et) => {
                i(j) && et(qe);
              });
            }
            w(xe), z(I, xe);
          }, Nn = pe(() => i(o).infinite && K(i(o).current));
          Le(Tn, (I) => {
            i(Nn) && I(kn);
          });
        }
        var fn = x(Tn, 2);
        {
          var Vn = (I) => {
            var j = R2(), xe = S(j);
            Ze(xe, 21, () => i(q).track.musicians, (Ge) => Ge.name + Ge.plays, (Ge, tt) => {
              var gt = P2(), dt = S(gt), Mt = S(dt, true);
              w(dt);
              var vn = x(dt);
              w(gt), ce(() => {
                ee(Mt, i(tt).name), ee(vn, ` ${i(tt).plays ?? ""}`);
              }), z(Ge, gt);
            }), w(xe);
            var $e = x(xe, 2);
            {
              var We = (Ge) => {
                var tt = C2(), gt = S(tt, true);
                w(tt), ce(() => ee(gt, i(q).track.note)), z(Ge, tt);
              };
              Le($e, (Ge) => {
                i(q).track.note && Ge(We);
              });
            }
            var qe = x($e, 2);
            Ze(qe, 21, () => i(q).track.links, (Ge) => Ge.url, (Ge, tt) => {
              var gt = L2(), dt = S(gt, true);
              w(gt), ce(() => {
                ae(gt, "href", i(tt).url), ee(dt, i(tt).title);
              }), z(Ge, gt);
            }), w(qe);
            var et = x(qe, 2), st = S(et), Et = S(st);
            w(st);
            var ht = x(st, 2), Bt = S(ht, true);
            w(ht);
            var b = x(ht, 2), vt = S(b, true);
            w(b), w(et), w(j), ce(() => {
              ee(Et, `About ${i(q).album.artist ?? ""} and ${i(q).album.title ?? ""}`), ee(Bt, i(q).album.about), ee(vt, i(q).album.permission);
            }), z(I, j);
          };
          Le(fn, (I) => {
            i(q) && !r() && I(Vn);
          });
        }
        var Ye = x(fn, 2), Rn = S(Ye), $n = S(Rn);
        w(Rn);
        var Yt = x(Rn, 2);
        Ze(Yt, 21, () => i(o).items, hi, (I, j, xe) => {
          var $e = z2(), We = wt($e);
          let qe;
          var et = S(We);
          Nt(et);
          var st = x(et, 2), Et = S(st, true);
          w(st);
          var ht = x(st, 2);
          {
            var Bt = (tt) => {
              const gt = pe(() => i(j).item.id), dt = pe(() => v[i(gt)]);
              var Mt = $2(), vn = wt(Mt);
              {
                var pn = (Ft) => {
                  var rn = I2();
                  z(Ft, rn);
                }, Bn = (Ft) => {
                  var rn = O2();
                  re("click", rn, () => i(f)[i(gt)] && void (d == null ? void 0 : d.reconnect([
                    i(f)[i(gt)]
                  ]))), z(Ft, rn);
                }, pt = pe(() => B(i(dt))), ze = (Ft) => {
                  var rn = F2(), rr = S(rn, true);
                  w(rn), ce(() => {
                    ae(rn, "title", i(dt) === "missing" ? "Moved or gone: Find in a folder looks for it" : "This browser keeps no link to it: open it again, and its analysis is still here"), ee(rr, i(dt) === "missing" ? "missing" : "open it again");
                  }), z(Ft, rn);
                }, Ct = pe(() => P(i(dt))), Rt = (Ft) => {
                  var rn = D2();
                  z(Ft, rn);
                }, _n2 = (Ft) => {
                  var rn = N2();
                  re("click", rn, () => i(f)[i(gt)] && void T(i(f)[i(gt)])), z(Ft, rn);
                };
                Le(vn, (Ft) => {
                  i(dt) === "analyzing" ? Ft(pn) : i(pt) ? Ft(Bn, 1) : i(Ct) ? Ft(ze, 2) : i(j).item.analyzed ? Ft(Rt, 3) : Ft(_n2, -1);
                });
              }
              var jt = x(vn, 2);
              re("click", jt, () => void G(xe, i(gt))), z(tt, Mt);
            }, b = (tt) => {
              var gt = B2();
              re("click", gt, () => u == null ? void 0 : u.remove(xe)), z(tt, gt);
            };
            Le(ht, (tt) => {
              i(j).item.kind === "local" ? tt(Bt) : i(j).item.kind !== "track" && tt(b, 1);
            });
          }
          w(We);
          var vt = x(We, 2);
          {
            var Ge = (tt) => {
              const gt = pe(() => i(j).item);
              var dt = W2(), Mt = S(dt);
              Ze(Mt, 23, () => i(gt).videos ?? [], (vn, pn) => vn.id + ":" + pn, (vn, pn, Bn) => {
                var pt = U2();
                let ze;
                var Ct = S(pt), Rt = S(Ct);
                w(Ct), w(pt), ce(() => {
                  ze = nt(pt, 1, "svelte-197vs7s", null, ze, {
                    current: xe === i(o).index && i(Bn) === i(gt).at
                  }), ee(Rt, `${i(Bn) + 1}. ${i(pn).title ?? i(pn).id ?? ""}`);
                }), re("click", Ct, () => u == null ? void 0 : u.playInList(xe, i(Bn))), z(vn, pt);
              }), w(Mt), w(dt), z(tt, dt);
            };
            Le(vt, (tt) => {
              var _a;
              i(j).item.kind === "youtube-list" && ((_a = i(j).item.videos) == null ? void 0 : _a.length) && tt(Ge);
            });
          }
          ce(() => {
            qe = nt(We, 1, "svelte-197vs7s", null, qe, {
              current: xe === i(o).index
            }), Hn(et, i(j).on), ae(et, "aria-label", `Play ${i(j).label ?? ""}`), ae(st, "title", `Play ${i(j).label ?? ""} (paused: cue it at its start)`), ee(Et, i(j).label);
          }), re("change", et, (tt) => u == null ? void 0 : u.setOn(xe, tt.currentTarget.checked)), re("click", st, () => void (u == null ? void 0 : u.choose(xe))), z(I, $e);
        }), w(Yt), w(Ye);
        var Cn = x(Ye, 2);
        {
          var Xn = (I) => {
            const j = pe(() => Object.keys(i(f)));
            var xe = q2(), $e = wt(xe), We = S($e), qe = x(We, 2);
            {
              var et = (Ge) => {
                var tt = j2();
                re("click", tt, () => void O()), z(Ge, tt);
              }, st = pe(() => i(j).some((Ge) => B(v[Ge])));
              Le(qe, (Ge) => {
                i(st) && Ge(et);
              });
            }
            var Et = x(qe, 2);
            {
              var ht = (Ge) => {
                var tt = H2();
                re("click", tt, () => void N()), z(Ge, tt);
              }, Bt = pe(() => _ && i(j).some((Ge) => P(v[Ge]) || B(v[Ge])));
              Le(Et, (Ge) => {
                i(Bt) && Ge(ht);
              });
            }
            un(2), w($e);
            var b = x($e, 2);
            {
              var vt = (Ge) => {
                var tt = V2(), gt = S(tt, true);
                w(tt), ce(() => ee(gt, i(y))), z(Ge, tt);
              };
              Le(b, (Ge) => {
                i(y) && Ge(vt);
              });
            }
            re("click", We, () => void A()), z(I, xe);
          };
          Le(Cn, (I) => {
            d && I(Xn);
          });
        }
        var Kn = x(Cn, 2), nr = S(Kn);
        Nt(nr), un(2), w(Kn), ce((I, j, xe, $e) => {
          ae(De, "title", i(Be)), ee(Oe, i(Be)), ae(xt, "title", `${se[i(o).state] ?? i(o).state ?? ""}${i(o).interrupted === "pause" ? ", held by the game" : i(o).interrupted === "duck" ? ", quieted by the game" : ""}`), ee(ct, `${I ?? ""} / ${j ?? ""}`), ee(an, ` \xB7 ${se[i(o).state] ?? i(o).state ?? ""}${i(o).interrupted === "pause" ? " (held)" : i(o).interrupted === "duck" ? " (quiet)" : ""}`), ae(Y, "title", xe), ee(ge, $e), ae(Ue, "aria-pressed", i(o).automatic), ae(Ue, "title", i(o).automatic ? "Automatic: on to the next piece by itself. Press for manual." : "Manual: stops at the end of each piece. Press for automatic."), Ke = nt(Ue, 1, "svelte-197vs7s", null, Ke, {
            on: i(o).automatic
          }), ee(Re, i(o).automatic ? "Auto" : "Manual"), ae(Ce, "aria-pressed", i(o).infinite), ae(Ce, "title", i(o).infinite ? "Infinite: our pieces play on as long as you like, jumping between beats that sound alike. Press to play them straight through." : "Press for the Infinite Jukebox: our pieces play on as long as you like, jumping between beats that sound alike"), rt = nt(Ce, 1, "svelte-197vs7s", null, rt, {
            on: i(o).infinite
          }), ae(Tt, "aria-pressed", i(o).shuffle), ae(Tt, "title", i(o).shuffle ? "At random. Press for in turn." : "In turn. Press for at random."), hn = nt(Tt, 1, "svelte-197vs7s", null, hn, {
            on: i(o).shuffle
          }), jn(qt, i(o).volume), ee($n, `Playlist \xB7 ${i(o).items.length ?? ""} piece${i(o).items.length === 1 ? "" : "s"}`);
        }, [
          () => ke(i(o).position),
          () => ke(i(o).duration),
          () => Se(i(o)) ? "Pause" : "Play",
          () => Se(i(o)) ? "\u23F8" : "\u25B6"
        ]), re("click", me, () => void (u == null ? void 0 : u.prev())), re("click", Y, () => u == null ? void 0 : u.toggle()), re("click", Te, () => void (u == null ? void 0 : u.next())), re("click", Ue, () => {
          var _a;
          return u == null ? void 0 : u.setAutomatic(!((_a = i(o)) == null ? void 0 : _a.automatic));
        }), re("click", Ce, () => {
          var _a;
          u == null ? void 0 : u.setInfinite(!((_a = i(o)) == null ? void 0 : _a.infinite)), !i(_e3) && u && C(_e3, structuredClone(u.infiniteSettings()), true);
        }), re("click", Tt, () => {
          var _a;
          return u == null ? void 0 : u.setShuffle(!((_a = i(o)) == null ? void 0 : _a.shuffle));
        }), re("input", qt, (I) => u == null ? void 0 : u.setVolume(I.currentTarget.valueAsNumber)), re("click", bt, () => void A()), xn("submit", Kn, (I) => {
          I.preventDefault(), he();
        }), nh(nr, () => i(l), (I) => C(l, I)), z(U, He);
      };
      Le(de, (U) => {
        i(o) && U(ye);
      });
    }
    w(ve), ce(() => {
      var _a;
      ie = nt(ve, 1, "jukebox svelte-197vs7s", null, ie, {
        compact: r(),
        dropping: i(g)
      }), Q = nt(we, 1, "player svelte-197vs7s", null, Q, {
        shown: !!((_a = i(o)) == null ? void 0 : _a.current) && (i(o).current.kind === "youtube" || i(o).current.kind === "youtube-list" || i(o).current.kind === "bandcamp" || i(o).current.kind === "local")
      });
    }), xn("dragover", ve, (U) => {
      var _a;
      ((_a = U.dataTransfer) == null ? void 0 : _a.types.includes("Files")) && (U.preventDefault(), C(g, true));
    }), xn("dragleave", ve, () => C(g, false)), xn("drop", ve, (U) => void L(U)), z(n, ve), St();
  }
  wn([
    "click",
    "input",
    "change"
  ]);
  var K2 = Z('<div class="panel-body"><!></div>');
  function J2(n) {
    var e = K2(), t = S(e);
    X2(t, {}), w(e), z(n, e);
  }
  var Q2 = Z('<li class="svelte-3b2j92"><a target="_blank" rel="noopener" class="svelte-3b2j92"> </a> <span class="svelte-3b2j92"> </span></li>'), Z2 = Z('<section class="svelte-3b2j92"><h3 class="svelte-3b2j92"> </h3> <p class="for svelte-3b2j92"> </p> <ul class="svelte-3b2j92"></ul></section>'), eS = Z(`<div class="about svelte-3b2j92"><p class="lead svelte-3b2j92">Micropolis is SimCity's own simulator. Will Wright designed SimCity at Maxis in 1989; Electronic Arts released its code under the GPL in 2008,
		as Micropolis, for the One Laptop per Child project. Don Hopkins made this web edition: the engine compiled to WebAssembly, with pie menus,
		panels and speech.</p> <p class="credits svelte-3b2j92"><b>Simulation:</b> Will Wright. <b>Unix version, interface, multi-player:</b> Don Hopkins. <b>Code cleanup and documentation:</b> Albert Hofkamp. <b>Graphic and multi-player game design:</b> Tom Tjon a Loi. <b>Motherboard tiles:</b> Corey Jackson. <a target="_blank" rel="noopener" class="svelte-3b2j92">Everyone else</a>.</p> <!> <p class="support svelte-3b2j92">Micropolis is free software. <a href="https://www.patreon.com/DonHopkins" target="_blank" rel="noopener noreferrer" class="svelte-3b2j92">Support its work on Patreon</a>.</p></div>`);
  function tS(n, e) {
    _t(e, false);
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
    kc();
    var s = eS(), o = x(S(s), 2), l = x(S(o), 10);
    un(), w(o);
    var u = x(o, 2);
    Ze(u, 1, () => r, (d) => d.title, (d, f) => {
      var v = Z2(), g = S(v), y = S(g, true);
      w(g);
      var _ = x(g, 2), E = S(_, true);
      w(_);
      var p = x(_, 2);
      Ze(p, 5, () => i(f).links, (A) => A.href, (A, L) => {
        var T = Q2(), B = S(T), P = S(B, true);
        w(B);
        var O = x(B, 2), N = S(O, true);
        w(O), w(T), ce((G) => {
          ae(B, "href", G), ee(P, i(L).label), ee(N, i(L).about);
        }, [
          () => i(L).href.startsWith("/") ? ir(i(L).href) : i(L).href
        ]), z(A, T);
      }), w(p), w(v), ce(() => {
        ee(y, i(f).title), ee(E, i(f).for);
      }), z(d, v);
    }), un(2), w(s), ce((d) => ae(l, "href", d), [
      () => ir("/manual/credits.html")
    ]), z(n, s), St();
  }
  var nS = Z('<label class="svelte-176qx86"><input type="radio" name="zap-edges"/> <span> <small class="svelte-176qx86"> </small></span></label>'), rS = Z('<div class="controls svelte-176qx86"><label class="slider svelte-176qx86"><span class="name">Flow: added at every tile, every step</span> <output class="svelte-176qx86"> </output> <button type="button" class="dice svelte-176qx86" aria-label="A random flow">\u{1F3B2}</button> <input type="range" step="1" class="svelte-176qx86"/> <span class="ends svelte-176qx86" aria-hidden="true"><span> </span><button type="button" class="svelte-176qx86">0</button><span> </span></span></label> <label class="slider svelte-176qx86"><span class="name">Tile map offset: shifts every tile number</span> <output class="svelte-176qx86"> </output> <button type="button" class="dice svelte-176qx86" aria-label="A random offset">\u{1F3B2}</button> <input type="range" min="0" step="1" class="svelte-176qx86"/></label> <label class="slider svelte-176qx86"><span class="name">Speed: steps each tick</span> <output class="svelte-176qx86"> </output> <span></span> <input type="range" min="1" step="1" class="svelte-176qx86"/></label> <fieldset class="edges svelte-176qx86"><legend>Edges</legend> <!></fieldset></div>'), sS = Z('<div><div class="head svelte-176qx86"><button type="button"> </button> <span class="about svelte-176qx86"> </span></div> <!></div>'), iS = Z('<button type="button" class="svelte-176qx86"> </button>'), oS = Z('<p class="said svelte-176qx86" role="status"> </p>'), aS = Z(`<div data-panel-body="egg"><p class="warn svelte-176qx86">Most of these change the city for good. Save it first in the City panel if you want it back.</p> <section class="group"><h3 class="group-title">Zap</h3> <!></section> <section class="group"><h3 class="group-title">Money</h3> <div class="row svelte-176qx86"><button type="button" class="fund svelte-176qx86">FUND</button> <span class="about svelte-176qx86">SimCity's own cheat, typed on its map: $10,000, and one time in four an earthquake to pay for it</span></div> <div class="gifts svelte-176qx86"></div></section> <section class="group"><h3 class="group-title">Mayhem</h3> <div class="row svelte-176qx86"><button type="button" class="svelte-176qx86">All Disasters</button> <span class="about svelte-176qx86">The monster, fire, flood, meltdown, tornado and earthquake, at once</span></div> <div class="row svelte-176qx86"><button type="button">Mega Earthquake</button> <span class="about svelte-176qx86">Rises, pounds and falls, scattering fires as it shakes; at full energy nothing solid is left. Press it again to stop it at once</span></div> <div class="quake svelte-176qx86"><label class="slider svelte-176qx86"><span class="name">Energy: how hard it shakes, and how much falls</span> <output class="svelte-176qx86"> </output> <span></span> <input type="range" min="1" max="10" step="1" class="svelte-176qx86"/></label> <label class="slider svelte-176qx86"><span class="name">Duration</span> <output class="svelte-176qx86"> </output> <span></span> <input type="range" min="3" max="30" step="1" class="svelte-176qx86"/></label></div></section> <!></div>`);
  function lS(n, e) {
    _t(e, true);
    const t = (H) => {
      var se = rS(), ve = S(se), ie = x(S(ve), 2), we = S(ie);
      w(ie);
      var Q = x(ie, 2);
      sr(Q, (Qe, ct) => ur == null ? void 0 : ur(Qe, ct), () => "A random flow");
      var de = x(Q, 2);
      Nt(de);
      var ye = x(de, 2), U = S(ye), q = S(U);
      w(U);
      var Pe = x(U), Be = x(Pe), He = S(Be);
      w(Be), w(ye), w(ve);
      var oe = x(ve, 2), W = x(S(oe), 2), fe = S(W, true);
      w(W);
      var te = x(W, 2);
      sr(te, (Qe, ct) => ur == null ? void 0 : ur(Qe, ct), () => "A random offset");
      var De = x(te, 2);
      Nt(De), w(oe);
      var Oe = x(oe, 2), lt = x(S(Oe), 2), Je = S(lt, true);
      w(lt);
      var Xe = x(lt, 4);
      Nt(Xe), w(Oe);
      var Me = x(Oe, 2), xt = x(S(Me), 2);
      Ze(xt, 17, () => Fi, (Qe) => Qe.id, (Qe, ct) => {
        var an = nS(), Gt = S(an);
        Nt(Gt);
        var me = x(Gt, 2), Y = S(me, true), ge = x(Y), Te = S(ge, true);
        w(ge), w(me), w(an), ce(() => {
          Hn(Gt, i(r).edges === i(ct).id), ee(Y, i(ct).label), ee(Te, i(ct).about);
        }), re("change", Gt, () => l("egg.edges", {
          edges: i(ct).id
        })), z(Qe, an);
      }), w(Me), w(se), ce(() => {
        ee(we, `${i(r).flow > 0 ? "+" : ""}${i(r).flow ?? ""}`), ae(de, "min", -Cs), ae(de, "max", Cs), jn(de, i(r).flow), ee(q, `\u2212${Cs}`), ee(He, `+${Cs}`), ee(fe, i(r).offset), ae(De, "max", vi - 1), jn(De, i(r).offset), ee(Je, i(r).steps), ae(Xe, "max", Bh), jn(Xe, i(r).steps);
      }), re("click", Q, d), re("input", de, (Qe) => l("egg.flow", {
        flow: Number(Qe.currentTarget.value)
      })), re("click", Pe, () => l("egg.flow", {
        flow: 0
      })), re("click", te, f), re("input", De, (Qe) => l("egg.offset", {
        offset: Number(Qe.currentTarget.value)
      })), re("input", Xe, (Qe) => l("egg.steps", {
        steps: Number(Qe.currentTarget.value)
      })), z(H, se);
    };
    let r = ne(Wt({
      ...Pt
    }));
    kt(() => Jb((H) => C(r, H, true))), kt(() => Qb(le.simulator));
    let s = ne("");
    const o = [
      "An apology.",
      "Nothing in physics can stop an earthquake halfway, and we regret any impression to the contrary. Press this button again while it shakes and the earthquake stops at once, as if nothing had happened, except for everything it broke and set on fire.",
      'We make this concession to reality for the sake of usability and accessibility. As Will Wright said of SimCity, "I just kind of optimized for game play."',
      "Any suggestion that a ruler who promises total annihilation, starts it, calls it off halfway and declares a great victory has anything to do with President Trump's war in Iran is fake news. Totally false. Very unfair. Many people are saying so. Nobody has ever stopped an earthquake better."
    ].join(`

`), l = async (H, se = {}) => {
      const ve = await en.dispatch(H, {
        source: "panel",
        args: se
      });
      C(s, ve.message ?? "", true);
    }, u = (H) => l("egg.zap", {
      rule: H
    }), d = () => l("egg.flow", {
      flow: Math.round((Math.random() * 2 - 1) * (Math.random() < 0.75 ? 4 : 100))
    }), f = () => l("egg.offset", {
      offset: Math.floor(Math.random() * vi)
    });
    var v = aS(), g = x(S(v), 2), y = x(S(g), 2);
    Ze(y, 17, () => $h, (H) => H.id, (H, se) => {
      const ve = pe(() => i(r).melting && i(r).rule === i(se).id);
      var ie = sS(), we = S(ie), Q = S(we), de = S(Q, true);
      w(Q);
      var ye = x(Q, 2), U = S(ye, true);
      w(ye), w(we);
      var q = x(we, 2);
      {
        var Pe = (Be) => {
          t(Be);
        };
        Le(q, (Be) => {
          i(ve) && Be(Pe);
        });
      }
      w(ie), ce(() => {
        nt(ie, 1, Er([
          "rule",
          {
            on: i(ve)
          }
        ]), "svelte-176qx86"), nt(Q, 1, Er([
          "go",
          {
            stop: i(ve)
          }
        ]), "svelte-176qx86"), ae(Q, "aria-label", i(ve) ? "Stop the zap and go back to simulating the city" : i(se).label), ee(de, i(ve) ? "Stop" : i(se).label), ee(U, i(se).about);
      }), re("click", Q, () => i(ve) ? l("egg.stop") : u(i(se).id)), z(H, ie);
    }), w(g);
    var _ = x(g, 2), E = x(S(_), 2), p = S(E);
    un(2), w(E);
    var A = x(E, 2);
    Ze(A, 20, () => ow, (H) => H, (H, se) => {
      var ve = iS(), ie = S(ve);
      w(ve), sr(ve, (we, Q) => ur == null ? void 0 : ur(we, Q), () => "No strings attached"), ce((we) => ee(ie, `+$${we ?? ""}`), [
        () => se.toLocaleString()
      ]), re("click", ve, () => l("egg.money", {
        amount: se
      })), z(H, ve);
    }), w(A), w(_);
    var L = x(_, 2), T = x(S(L), 2), B = S(T);
    un(2), w(T);
    var P = x(T, 2), O = S(P);
    un(2), w(P);
    var N = x(P, 2), G = S(N), K = x(S(G), 2), ke = S(K, true);
    w(K);
    var Se = x(K, 4);
    Nt(Se), w(G);
    var Ee = x(G, 2), he = x(S(Ee), 2), _e3 = S(he);
    w(he);
    var D = x(he, 4);
    Nt(D), w(Ee), w(N), w(L);
    var V = x(L, 2);
    {
      var ue = (H) => {
        var se = oS(), ve = S(se, true);
        w(se), ce(() => ee(ve, i(s))), z(H, se);
      };
      Le(V, (H) => {
        i(s) && H(ue);
      });
    }
    w(v), ce(() => {
      nt(O, 1, Er([
        "mega",
        {
          quaking: i(r).quaking
        }
      ]), "svelte-176qx86"), ae(O, "title", o), ee(ke, i(r).quakeEnergy), jn(Se, i(r).quakeEnergy), ee(_e3, `${i(r).quakeSeconds ?? ""} s`), jn(D, i(r).quakeSeconds);
    }), re("click", p, () => l("egg.fund")), re("click", B, () => l("egg.all-disasters")), re("click", O, () => l(i(r).quaking ? "egg.stop-quake" : "egg.mega-quake")), re("input", Se, (H) => l("egg.quake-energy", {
      energy: Number(H.currentTarget.value)
    })), re("input", D, (H) => l("egg.quake-duration", {
      seconds: Number(H.currentTarget.value)
    })), z(n, v), St();
  }
  wn([
    "click",
    "input",
    "change"
  ]);
  var cS = Z('<span class="summary-text"><!></span>');
  function uS(n, e) {
    _t(e, true);
    let t = ne(null);
    Sr(() => sp(() => rp(op, ip)).subscribe((v) => C(t, v, true)));
    const r = (v) => Number.isFinite(v) && v > 0 ? `${Math.floor(v / 60)}:${String(Math.floor(v % 60)).padStart(2, "0")}` : "", s = pe(() => {
      var _a, _b2;
      return ((_a = i(t)) == null ? void 0 : _a.current) ? ((_b2 = i(t).items[i(t).index]) == null ? void 0 : _b2.label) ?? "" : "";
    }), o = pe(() => {
      var _a, _b2, _c2, _d2;
      return ((_a = i(t)) == null ? void 0 : _a.state) === "playing" ? "\u25B6" : ((_b2 = i(t)) == null ? void 0 : _b2.state) === "paused" ? "\u275A\u275A" : ((_c2 = i(t)) == null ? void 0 : _c2.state) === "loading" || ((_d2 = i(t)) == null ? void 0 : _d2.state) === "waiting" ? "\u2026" : "\u25A0";
    });
    var l = cS(), u = S(l);
    {
      var d = (v) => {
        var g = Co();
        ce((y) => ee(g, `${i(o) ?? ""} ${i(s) ?? ""} ${y ?? ""}`), [
          () => {
            var _a;
            return r(((_a = i(t)) == null ? void 0 : _a.position) ?? 0);
          }
        ]), z(v, g);
      }, f = (v) => {
        var g = Co("Nothing playing");
        z(v, g);
      };
      Le(u, (v) => {
        i(s) ? v(d) : v(f, -1);
      });
    }
    w(l), ce(() => ae(l, "title", i(s))), z(n, l), St();
  }
  var dS = Z('<span class="summary-text"> </span>');
  function hS(n, e) {
    _t(e, true);
    const t = pe(ef);
    var r = dS(), s = S(r);
    w(r), ce((o, l) => ee(s, `${o ?? ""} \xB7 ${i(t).cashFlow >= 0 ? "+" : ""}${l ?? ""} a year \xB7 tax ${i(t).tax ?? ""}%`), [
      () => Ar(i(t).current),
      () => Ar(i(t).cashFlow)
    ]), z(n, r), St();
  }
  var fS = Z('<span class="summary-text"> </span>');
  function pS(n, e) {
    _t(e, true);
    const t = pe(Zf);
    var r = fS(), s = S(r);
    w(r), ce(() => ee(s, `${i(t).yes ?? ""}% approve \xB7 score ${i(t).score ?? ""} \xB7 ${i(t).cityClass ?? ""}`)), z(n, r), St();
  }
  var mS = or('<rect width="8"></rect>'), vS = or('<svg class="summary-graphic" width="30" height="14" role="img"><line x1="0" x2="30" stroke="currentColor" stroke-opacity="0.4" stroke-width="0.5"></line><!></svg>');
  function gS(n, e) {
    _t(e, true);
    const t = pe(() => {
      var _a, _b2;
      le.demandR, le.demandC, le.demandI, le.cityTime;
      const d = ((_b2 = (_a = le.attachedSimulator) == null ? void 0 : _a.micropolis) == null ? void 0 : _b2.getDemands()) ?? {
        res: 0,
        com: 0,
        ind: 0
      };
      return [
        {
          key: "R",
          value: d.res,
          color: "#00e600"
        },
        {
          key: "C",
          value: d.com,
          color: "#3c5cff"
        },
        {
          key: "I",
          value: d.ind,
          color: "#ffff00"
        }
      ];
    }), r = 7;
    var s = vS();
    ae(s, "viewBox", "0 0 30 14");
    var o = S(s);
    ae(o, "y1", r), ae(o, "y2", r);
    var l = x(o);
    Ze(l, 19, () => i(t), (u) => u.key, (u, d, f) => {
      const v = pe(() => Math.min(1, Math.abs(i(d).value)) * r);
      var g = mS();
      ce((y) => {
        ae(g, "x", 1 + i(f) * 10), ae(g, "y", i(d).value >= 0 ? r - i(v) : r), ae(g, "height", y), ae(g, "fill", i(d).color);
      }, [
        () => Math.max(0.5, i(v))
      ]), z(u, g);
    }), w(s), ce((u) => ae(s, "aria-label", `Demand: ${u ?? ""}`), [
      () => i(t).map((u) => `${u.key} ${Math.round(u.value * 100)}`).join(", ")
    ]), z(n, s), St();
  }
  var yS = Z('<canvas class="summary-graphic" aria-hidden="true"></canvas>');
  function ap(n, e) {
    _t(e, true);
    let t = Lt(e, "selector", 3, "canvas"), r = Lt(e, "width", 3, 44), s = Lt(e, "height", 3, 14), o = ne(void 0);
    Sr(() => {
      const d = () => {
        var _a;
        const v = document.querySelector(`[data-stack-panel="${e.panel}"] .body ${t()}`), g = (_a = i(o)) == null ? void 0 : _a.getContext("2d");
        if (!v || !g || !v.width || !v.height) return;
        const y = Math.min(i(o).width / v.width, i(o).height / v.height), _ = v.width * y, E = v.height * y;
        g.clearRect(0, 0, i(o).width, i(o).height), g.imageSmoothingEnabled = true, g.drawImage(v, (i(o).width - _) / 2, (i(o).height - E) / 2, _, E);
      };
      d();
      const f = setInterval(d, 500);
      return () => clearInterval(f);
    });
    var l = yS();
    let u;
    bn(l, (d) => C(o, d), () => i(o)), ce(() => {
      ae(l, "width", r() * 2), ae(l, "height", s() * 2), u = Dt(l, "", u, {
        width: `${r() ?? ""}px`,
        height: `${s() ?? ""}px`
      });
    }), z(n, l), St();
  }
  function bS(n) {
    ap(n, {
      panel: "map",
      selector: "canvas.city",
      width: 20,
      height: 17
    });
  }
  function wS(n) {
    ap(n, {
      panel: "notice",
      width: 30,
      height: 17
    });
  }
  const rs = {
    map: {
      id: "map",
      title: "Map",
      about: "The whole city small, with overlays",
      body: P_,
      summary: bS
    },
    city: {
      id: "city",
      title: "City",
      about: "Save, load, download and start cities",
      body: Ik
    },
    speed: {
      id: "speed",
      title: "Speed",
      about: "How fast time goes, and pause",
      body: Jk
    },
    demand: {
      id: "demand",
      title: "Demand",
      about: "What the city wants built next",
      body: Vh,
      summary: gS
    },
    budget: {
      id: "budget",
      title: "Budget",
      about: "Taxes and what the city spends",
      body: W0,
      summary: hS
    },
    evaluation: {
      id: "evaluation",
      title: "Evaluation",
      about: `How the city is doing,
and what people think`,
      body: i_,
      summary: pS
    },
    graph: {
      id: "graph",
      title: "Graphs",
      about: "The city over ten or 120 years",
      body: v_
    },
    notice: {
      id: "notice",
      title: "Notice",
      about: "The latest news, with a live view of it",
      body: N_,
      summary: wS
    },
    messages: {
      id: "messages",
      title: "Messages",
      about: "Everything the city has said",
      body: S_
    },
    options: {
      id: "options",
      title: "Options",
      about: "The city options, tile set and level",
      body: Gk
    },
    disasters: {
      id: "disasters",
      title: "Disasters",
      about: "Make one happen, if you dare",
      body: Bk
    },
    sound: {
      id: "sound",
      title: "Sound",
      about: "Sounds, speech and the voice",
      body: q_
    },
    jukebox: {
      id: "jukebox",
      title: "Infinite Jukebox",
      about: "Music to play: our pieces, each with its own credits, your own files, and any YouTube or Bandcamp link",
      body: J2,
      summary: uS
    },
    egg: {
      id: "egg",
      title: "Eggs",
      about: "Hidden things: zaps, money cheats, mayhem",
      body: lS
    },
    about: {
      id: "about",
      title: "About",
      about: "Who made Micropolis, and where to read more",
      body: tS
    }
  };
  var kS = Z('<div class="release svelte-f6d2vr" role="status">Release<br/>to<br/> </div>'), _S = Z('<button type="button" class="chip svelte-f6d2vr"> </button>'), SS = Z('<div role="status"> </div>'), xS = Z('<span class="summary svelte-f6d2vr"><!></span>'), TS = Z(`<section><header role="button" tabindex="0" aria-haspopup="menu" title="Press for the panel's pie: up, down, top, bottom, fit, close" class="svelte-f6d2vr"><button type="button" class="fold svelte-f6d2vr"> </button> <h2 class="svelte-f6d2vr"> </h2> <!> <button type="button" class="close svelte-f6d2vr" title="Close">\xD7</button></header> <div><!></div> <div class="edge svelte-f6d2vr" role="separator" aria-orientation="horizontal" title="Drag to resize; double-click for its own height"></div></section>`), ES = Z('<aside><!> <div role="separator" aria-orientation="vertical" aria-label="Resize panels"></div> <nav aria-label="Panels" data-shake=""><span class="corner svelte-f6d2vr" aria-hidden="true"></span> <button type="button" class="pie-button svelte-f6d2vr" aria-label="Open the panel pie">\u{1F967}</button> <!></nav> <!> <div role="separator" aria-orientation="horizontal" aria-label="Make the panel buttons shorter or taller" title="Click to hide the panel buttons or bring them back; drag to make them shorter or taller"></div> <div><!> <div class="panels-space svelte-f6d2vr" aria-hidden="true">Click here for the menu of panels</div></div></aside>'), AS = Z('<div role="separator" aria-orientation="vertical" aria-label="Pull out the panels" title="Pull out the panels"></div> <!> <button type="button" class="toggle svelte-f6d2vr" data-shake=""> </button> <!> <!>', 1);
  function MS(n, e) {
    _t(e, true);
    let t = ne(null);
    kt(() => {
      jc() && _r(() => Ws("budget"));
    });
    let r = ne(null);
    kt(() => {
      const W = Yo.panel;
      Yo.at, W && xi().then(() => {
        var _a;
        const fe = (_a = i(t)) == null ? void 0 : _a.querySelector(`[data-stack-panel="${W}"]`);
        fe == null ? void 0 : fe.scrollIntoView({
          block: "nearest",
          behavior: "smooth"
        }), fe == null ? void 0 : fe.animate([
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
        }), C(r, W, true), setTimeout(() => C(r, null), 1200);
      });
    });
    const s = "micropolis-strip-height";
    function o() {
      try {
        const W = Number(localStorage.getItem(s));
        return localStorage.getItem(s) !== null && Number.isFinite(W) && W >= 0 ? W : null;
      } catch {
        return null;
      }
    }
    let l = ne(Wt(o())), u = ne(null), d = ne(false);
    function f(W) {
      C(l, W === null ? null : Math.max(0, Math.round(W)), true);
      try {
        i(l) === null ? localStorage.removeItem(s) : localStorage.setItem(s, String(i(l)));
      } catch {
      }
    }
    let v = ne(null);
    function g(W) {
      if (W.button !== 0 || !i(u)) return;
      W.preventDefault();
      const fe = W.currentTarget;
      fe.setPointerCapture(W.pointerId), C(d, true);
      const te = W.clientY, De = i(u).getBoundingClientRect().height, Oe = i(u).scrollHeight;
      C(v, i(l) === 0 ? "open" : "close", true);
      let lt = false;
      const Je = (Me) => {
        if (!lt && Math.abs(Me.clientY - te) < 4) return;
        lt = true, C(v, null);
        const xt = De + (Me.clientY - te);
        f(xt >= Oe ? null : xt);
      }, Xe = () => {
        i(v) === "close" ? f(0) : i(v) === "open" && f(null), C(v, null), C(d, false), fe.removeEventListener("pointermove", Je), fe.removeEventListener("pointerup", Xe), fe.removeEventListener("pointercancel", Xe);
      };
      fe.addEventListener("pointermove", Je), fe.addEventListener("pointerup", Xe), fe.addEventListener("pointercancel", Xe);
    }
    const y = pe(() => i(l) !== null && i(l) < 30);
    let _ = ne(null);
    kt(() => (md({
      get: () => {
        var _a;
        return ((_a = i(_)) == null ? void 0 : _a.scrollTop) ?? 0;
      },
      set: (W) => {
        var _a;
        return (_a = i(_)) == null ? void 0 : _a.scrollTo({
          top: W,
          behavior: "smooth"
        });
      }
    }), () => md(null)));
    let E = ne(null);
    function p(W) {
      var _a, _b2;
      const fe = nc(W, -1) < 0, te = nc(W, 1) < 0, De = yt.entries.findIndex((ct) => ct.panel === W), Oe = (ct, an, Gt, me) => ({
        label: ct,
        action: an,
        about: me,
        ...Gt ? {
          disabled: true,
          whyDisabled: `${me}
${Gt}`
        } : {}
      }), lt = fe && `Already at the top;
move a panel above it first`, Je = te && `Already at the bottom;
move a panel below it first`, Xe = T(W), Me = (_a = yt.entries[De]) == null ? void 0 : _a.height, xt = (ct) => Me !== void 0 && Math.abs(Me - ct) <= 2, Qe = gs({
        count: 4,
        first: 0,
        clockwise: true,
        label: "Size",
        note: "Make this panel bigger or smaller"
      }, [
        Oe("Big", "big", xt(Xe.big) && `Already big;
Small or Own size makes it shorter`, "Taller, to see more of it"),
        Oe("Own size", "fit", Me === void 0 && `Already its own height;
Big or Small changes it`, "Back to its own height"),
        Oe("Small", "small", xt(Xe.small) && `Already small;
Big or Own size makes it taller`, "Shorter, to make room for others"),
        void 0
      ]);
      return gs({
        count: 8,
        first: 0,
        clockwise: true,
        label: rs[W].title,
        note: `${rs[W].about}
Move it, size it, or close it`
      }, [
        Oe("Up", "up", lt, "Up past the panel above"),
        Oe("Close", "close", false, "Close this panel"),
        {
          label: "Size",
          about: "Big, small, or its own size",
          submenu: Qe
        },
        ((_b2 = yt.entries.find((ct) => ct.panel === W)) == null ? void 0 : _b2.folded) ? Oe("Unfold", "fold", false, "Show the panel again") : Oe("Fold", "fold", false, "Down to its header: hidden, but still working, so music plays on"),
        Oe("Down", "down", Je, "Down past the panel below"),
        Oe("Bottom", "bottom", Je, "To the bottom of the stack"),
        {
          label: "Panels",
          about: "Open or close any panel",
          submenu: i(ue)
        },
        Oe("Top", "top", lt, "To the top of the stack")
      ]);
    }
    const A = {};
    function L(W) {
      var _a;
      return ((_a = i(t)) == null ? void 0 : _a.querySelector(`[data-stack-panel="${W}"] .body`)) ?? null;
    }
    function T(W) {
      const fe = L(W), te = yt.entries.find((Oe) => Oe.panel === W);
      fe && (te == null ? void 0 : te.height) === void 0 && (A[W] = fe.getBoundingClientRect().height);
      const De = A[W] ?? (te == null ? void 0 : te.height) ?? 200;
      return {
        own: De,
        big: Math.round(Math.min(Jh, De * 1.75)),
        small: Math.round(Math.max(Kh + 20, De * 0.5))
      };
    }
    function B(W) {
      xi().then(() => {
        var _a, _b2;
        return (_b2 = (_a = i(t)) == null ? void 0 : _a.querySelector(`[data-stack-panel="${W}"]`)) == null ? void 0 : _b2.scrollIntoView({
          block: "nearest",
          behavior: "smooth"
        });
      });
    }
    kt(() => {
      if (i(E)) return Xo();
    });
    function P(W, fe) {
      W.button !== 0 && W.button !== 2 || W.target.closest("button") || (W.preventDefault(), W.currentTarget.setPointerCapture(W.pointerId), C(E, {
        id: fe,
        pie: p(fe),
        at: {
          x: W.clientX,
          y: W.clientY
        },
        pressed: true
      }, true));
    }
    function O(W, fe) {
      if (W.key !== "Enter" && W.key !== " " || W.target !== W.currentTarget) return;
      W.preventDefault();
      const te = W.currentTarget.getBoundingClientRect();
      C(E, {
        id: fe,
        pie: p(fe),
        at: {
          x: te.left + te.width / 2,
          y: te.top + te.height / 2
        },
        pressed: false
      }, true);
    }
    function N(W, fe) {
      var _a, _b2;
      const te = (_a = i(E)) == null ? void 0 : _a.id;
      if (C(E, null), !(!te || typeof (fe == null ? void 0 : fe.action) != "string")) switch (zo(), fe.action) {
        case "up":
          fd(te, -1);
          break;
        case "down":
          fd(te, 1);
          break;
        case "top":
          pd(te, "top");
          break;
        case "bottom":
          pd(te, "bottom");
          break;
        case "fit":
          ls(te, null), B(te);
          break;
        case "big":
          ls(te, T(te).big), B(te);
          break;
        case "small":
          ls(te, T(te).small), B(te);
          break;
        default:
          fe.action.startsWith("toggle:") && Za(fe.action.slice(7));
          break;
        case "fold":
          hd(te, !((_b2 = yt.entries.find((De) => De.panel === te)) == null ? void 0 : _b2.folded));
          break;
        case "close":
          Ci(te, false);
          break;
      }
    }
    function G() {
      C(E, null), jo();
    }
    function K(W, fe) {
      var _a;
      const te = W.currentTarget, De = (_a = te.parentElement) == null ? void 0 : _a.querySelector(".body");
      if (!De) return;
      W.preventDefault(), te.setPointerCapture(W.pointerId);
      const Oe = W.clientY, lt = De.getBoundingClientRect().height, Je = (Me) => ls(fe, lt + (Me.clientY - Oe)), Xe = () => {
        te.removeEventListener("pointermove", Je), te.removeEventListener("pointerup", Xe);
      };
      te.addEventListener("pointermove", Je), te.addEventListener("pointerup", Xe);
    }
    const ke = 60, Se = 6;
    let Ee = ne(null), he = ne(false);
    function _e3(W, fe = false) {
      C(he, true);
      const te = W.currentTarget;
      te.setPointerCapture(W.pointerId);
      const De = W.clientX, Oe = W.clientY, lt = yt.width, Je = lt <= Ps && !fe;
      C(Ee, Je ? "close" : null, true);
      let Xe = false;
      const Me = (Qe) => {
        if (!Xe && Math.abs(Qe.clientX - De) < 4) return;
        Xe = true;
        const ct = lt + (De - Qe.clientX);
        C(Ee, Je ? ct > Ps + Se ? null : "close" : ct < Ps - ke ? "close" : null, true), io(ct);
      }, xt = () => {
        te.removeEventListener("pointermove", Me), te.removeEventListener("pointerup", xt), te.removeEventListener("pointercancel", xt), i(Ee) === "close" && (io(lt), xo(false)), C(Ee, null), C(he, false), fe && !Xe && C(V, {
          at: {
            x: De,
            y: Oe
          },
          pressed: false
        }, true);
      };
      te.addEventListener("pointermove", Me), te.addEventListener("pointerup", xt), te.addEventListener("pointercancel", xt);
    }
    function D(W) {
      const fe = W.target;
      if (!(fe !== W.currentTarget && !fe.classList.contains("panels") && !fe.closest(".panels-space"))) {
        if (W.preventDefault(), W.button === 2) {
          W.currentTarget.setPointerCapture(W.pointerId), C(V, {
            at: {
              x: W.clientX,
              y: W.clientY
            },
            pressed: true
          }, true);
          return;
        }
        W.button === 0 && _e3(W, true);
      }
    }
    let V = ne(null);
    const ue = pe(() => gs({
      count: yt.entries.length,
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
    }, yt.entries.map((W) => ({
      label: rs[W.panel].title,
      action: `toggle:${W.panel}`,
      checked: W.open,
      about: `${W.open ? "Close" : "Open"} ${rs[W.panel].title}
${rs[W.panel].about}`
    }))));
    function H(W, fe) {
      C(V, null), zo();
      const te = typeof (fe == null ? void 0 : fe.action) == "string" ? fe.action.replace(/^toggle:/, "") : "";
      te && Za(te);
    }
    function se() {
      C(V, null), jo();
    }
    kt(() => {
      if (i(V)) return Xo();
    });
    function ve(W) {
      if (yt.shown) return;
      C(he, true);
      const fe = W.currentTarget;
      fe.setPointerCapture(W.pointerId);
      const te = W.clientX;
      io(Ps), xo(true), C(Ee, "open");
      const De = (lt) => {
        io(Math.max(Ps, te - lt.clientX));
      }, Oe = () => {
        fe.removeEventListener("pointermove", De), fe.removeEventListener("pointerup", Oe), fe.removeEventListener("pointercancel", Oe), C(Ee, null), C(he, false);
      };
      fe.addEventListener("pointermove", De), fe.addEventListener("pointerup", Oe), fe.addEventListener("pointercancel", Oe);
    }
    var ie = AS(), we = wt(ie);
    let Q;
    var de = x(we, 2);
    {
      var ye = (W) => {
        var fe = ES();
        let te, De;
        var Oe = S(fe);
        {
          var lt = (Re) => {
            var Ce = kS(), rt = x(S(Ce), 4, true);
            w(Ce), ce(() => ee(rt, i(Ee) === "open" ? "Open" : "Close")), z(Re, Ce);
          };
          Le(Oe, (Re) => {
            i(Ee) && Re(lt);
          });
        }
        var Je = x(Oe, 2);
        let Xe;
        var Me = x(Je, 2);
        let xt, Qe;
        var ct = x(S(Me), 2);
        sr(ct, (Re, Ce) => ur == null ? void 0 : ur(Re, Ce), () => `The panel pie: every panel around the pointer, checked when open. Flick toward one to open or close it.
\u2022 Click a panel's name here to open or close it.
\u2022 Press a panel's title bar for its own pie: move it, size it, close it.
\u2022 Drag this column's edge or empty background to make it wider; drag or click it closed for more map.
\u2022 Click the city's name, money, date or bars at the top to peek at a panel; click again to put it away.
\u2022 Right-click empty space here for this pie anywhere.`);
        var an = x(ct, 2);
        Ze(an, 17, () => yt.entries, (Re) => Re.panel, (Re, Ce) => {
          var rt = _S(), Tt = S(rt, true);
          w(rt), ce(() => {
            ae(rt, "aria-pressed", i(Ce).open), ee(Tt, rs[i(Ce).panel].title);
          }), re("click", rt, () => Za(i(Ce).panel)), z(Re, rt);
        }), w(Me), bn(Me, (Re) => C(u, Re), () => i(u));
        var Gt = x(Me, 2);
        {
          var me = (Re) => {
            var Ce = SS();
            let rt;
            var Tt = S(Ce);
            w(Ce), ce(() => {
              rt = nt(Ce, 1, "strip-release svelte-f6d2vr", null, rt, {
                opening: i(v) === "open"
              }), ee(Tt, `Release to ${i(v) === "open" ? "Open" : "Close"}`);
            }), z(Re, Ce);
          };
          Le(Gt, (Re) => {
            i(v) && Re(me);
          });
        }
        var Y = x(Gt, 2);
        let ge;
        var Te = x(Y, 2);
        let Ue;
        var Ke = S(Te);
        Ze(Ke, 19, () => yt.entries, (Re) => Re.panel, (Re, Ce) => {
          var rt = tr(), Tt = wt(rt);
          {
            var hn = (qt) => {
              const Ot = pe(() => rs[i(Ce).panel]);
              var $t = TS();
              let ut;
              var tn = S($t), nn = S(tn), ln = S(nn, true);
              w(nn);
              var it = x(nn, 2), bt = S(it, true);
              w(it);
              var Tn = x(it, 2);
              {
                var kn = (Yt) => {
                  var Cn = xS(), Xn = S(Cn);
                  Pu(Xn, () => i(Ot).summary, (Kn, nr) => {
                    nr(Kn, {});
                  }), w(Cn), z(Yt, Cn);
                };
                Le(Tn, (Yt) => {
                  i(Ce).folded && i(Ot).summary && Yt(kn);
                });
              }
              var Nn = x(Tn, 2);
              w(tn);
              var fn = x(tn, 2);
              let Vn, Ye;
              var Rn = S(fn);
              Pu(Rn, () => i(Ot).body, (Yt, Cn) => {
                Cn(Yt, {});
              }), w(fn);
              var $n = x(fn, 2);
              w($t), ce(() => {
                ut = nt($t, 1, "panel svelte-f6d2vr", null, ut, {
                  flash: i(r) === i(Ce).panel
                }), ae($t, "data-shake", i(Ce).panel !== "egg" || void 0), ae($t, "data-stack-panel", i(Ce).panel), ae($t, "aria-label", i(Ot).title), ae(tn, "aria-label", `${i(Ot).title ?? ""}: panel menu`), ae(nn, "title", i(Ce).folded ? "Unfold" : "Fold to the header: hidden, but still working, so music plays on"), ae(nn, "aria-label", `${i(Ce).folded ? "Unfold" : "Fold"} ${i(Ot).title ?? ""}`), ae(nn, "aria-expanded", !i(Ce).folded), ee(ln, i(Ce).folded ? "\u25B8" : "\u25BE"), ee(bt, i(Ot).title), ae(Nn, "aria-label", `Close ${i(Ot).title ?? ""}`), Vn = nt(fn, 1, "body svelte-f6d2vr", null, Vn, {
                  sized: i(Ce).height !== void 0,
                  folded: i(Ce).folded
                }), Ye = Dt(fn, "", Ye, {
                  height: i(Ce).height !== void 0 && !i(Ce).folded ? `${i(Ce).height}px` : null
                }), ae($n, "aria-label", `Resize ${i(Ot).title ?? ""}`);
              }), re("pointerdown", tn, (Yt) => P(Yt, i(Ce).panel)), re("keydown", tn, (Yt) => O(Yt, i(Ce).panel)), re("contextmenu", tn, (Yt) => Yt.preventDefault()), re("click", nn, () => hd(i(Ce).panel, !i(Ce).folded)), re("click", Nn, () => Ci(i(Ce).panel, false)), re("pointerdown", $n, (Yt) => K(Yt, i(Ce).panel)), re("dblclick", $n, () => ls(i(Ce).panel, null)), z(qt, $t);
            };
            Le(Tt, (qt) => {
              i(Ce).open && qt(hn);
            });
          }
          z(Re, rt);
        }), un(2), w(Te), bn(Te, (Re) => C(_, Re), () => i(_)), w(fe), bn(fe, (Re) => C(t, Re), () => i(t)), ce(() => {
          te = nt(fe, 1, "stack svelte-f6d2vr", null, te, {
            closing: i(Ee) === "close",
            opening: i(Ee) === "open"
          }), ae(fe, "aria-label", `${yt.name ?? ""} panels`), De = Dt(fe, "", De, {
            width: `${yt.width ?? ""}px`
          }), Xe = nt(Je, 1, "resize svelte-f6d2vr", null, Xe, {
            active: i(he)
          }), xt = nt(Me, 1, "strip svelte-f6d2vr", null, xt, {
            hidden: i(l) === 0,
            releasing: i(v) === "close"
          }), Qe = Dt(Me, "", Qe, {
            height: i(l) !== null ? `${i(l)}px` : null
          }), ge = nt(Y, 1, "strip-edge svelte-f6d2vr", null, ge, {
            active: i(d)
          }), Ue = nt(Te, 1, "panels svelte-f6d2vr", null, Ue, {
            "strip-low": i(y)
          });
        }), re("pointerdown", fe, D), re("pointerdown", Je, _e3), re("pointerdown", ct, (Re) => {
          Re.preventDefault(), Re.currentTarget.setPointerCapture(Re.pointerId), C(V, {
            at: {
              x: Re.clientX,
              y: Re.clientY
            },
            pressed: true
          }, true);
        }), re("contextmenu", ct, (Re) => Re.preventDefault()), re("keydown", ct, (Re) => {
          if (Re.key !== "Enter" && Re.key !== " ") return;
          Re.preventDefault();
          const Ce = Re.currentTarget.getBoundingClientRect();
          C(V, {
            at: {
              x: Ce.left + Ce.width / 2,
              y: Ce.top + Ce.height / 2
            },
            pressed: false
          }, true);
        }), re("pointerdown", Y, g), xn("wheel", Te, function(...Re) {
          Bw == null ? void 0 : Bw.apply(this, Re);
        }), z(W, fe);
      };
      Le(de, (W) => {
        yt.shown && W(ye);
      });
    }
    var U = x(de, 2), q = S(U, true);
    w(U);
    var Pe = x(U, 2);
    {
      var Be = (W) => {
        {
          let fe = pe(() => Ko && i(V).pressed);
          Go(W, {
            get pie() {
              return i(ue);
            },
            get at() {
              return i(V).at;
            },
            get pressed() {
              return i(V).pressed;
            },
            get lock() {
              return i(fe);
            },
            onchoose: H,
            oncancel: se,
            onhighlight: (te, De) => Wo(De)
          });
        }
      };
      Le(Pe, (W) => {
        i(V) && W(Be);
      });
    }
    var He = x(Pe, 2);
    {
      var oe = (W) => {
        {
          let fe = pe(() => Ko && i(E).pressed);
          Go(W, {
            get pie() {
              return i(E).pie;
            },
            get at() {
              return i(E).at;
            },
            get pressed() {
              return i(E).pressed;
            },
            get lock() {
              return i(fe);
            },
            onchoose: N,
            oncancel: G,
            onhighlight: (te, De) => Wo(De)
          });
        }
      };
      Le(He, (W) => {
        i(E) && W(oe);
      });
    }
    ce(() => {
      Q = nt(we, 1, "grip svelte-f6d2vr", null, Q, {
        active: i(he),
        open: yt.shown
      }), ae(U, "aria-expanded", yt.shown), ae(U, "title", yt.shown ? "Hide the panels" : "Show the panels"), ae(U, "aria-label", yt.shown ? "Hide the panels" : "Show the panels"), ee(q, yt.shown ? "\xBB" : "\xAB");
    }), re("pointerdown", we, ve), re("click", U, () => xo(!yt.shown)), z(n, ie), St();
  }
  wn([
    "pointerdown",
    "contextmenu",
    "keydown",
    "click",
    "dblclick"
  ]);
  var PS = Z('<div class="release svelte-1dqac8y" role="status">Release<br/>to<br/> </div>'), CS = Z('<div class="tool-group-label svelte-1dqac8y"> </div>'), LS = Z('<button type="button"><span class="tool-key svelte-1dqac8y"> </span> <span class="tool-name svelte-1dqac8y"> </span> <span class="tool-price svelte-1dqac8y"> </span></button>'), RS = Z("<!> <!>", 1), IS = Z('<nav aria-label="City tools" data-shake=""><!> <div role="separator" aria-orientation="vertical" aria-label="Resize the tools" title="Drag to resize; double-click for its own width"></div> <h2><button type="button" class="pie-button svelte-1dqac8y" aria-label="Open the tool pie">\u{1F967}</button> Tools</h2> <div></div> <a class="support svelte-1dqac8y" href="https://www.patreon.com/DonHopkins" target="_blank" rel="noopener noreferrer" title="Don Hopkins on Patreon: Micropolis is free software"><span aria-hidden="true">\u{1F64F}</span> Please Support<br/>Free Software <span class="heart svelte-1dqac8y" aria-hidden="true">\u2665</span></a> <div class="info svelte-1dqac8y"><a target="_blank" rel="noopener" class="svelte-1dqac8y">About</a> <a target="_blank" rel="noopener" class="svelte-1dqac8y">License</a></div></nav>'), OS = Z('<div role="separator" aria-orientation="vertical" aria-label="Pull out the tools" title="Pull out the tools"></div> <button type="button" class="toggle svelte-1dqac8y" data-shake=""> </button> <!>', 1);
  function FS(n, e) {
    _t(e, true);
    function t(N) {
      Vt.setActiveTool(N);
    }
    const r = 4, s = 6;
    let o = ne(null), l = ne(false), u = ne(null), d = ne(null), f = ne(null), v = ne(false), g = ne(false);
    kt(() => {
      const N = i(d);
      if (!N) return;
      const G = () => {
        const ke = N.offsetWidth - N.clientWidth;
        if (C(v, ke <= 0 && N.scrollHeight > N.clientHeight, true), ke <= 0) {
          C(f, null);
          return;
        }
        const Se = N.style.width;
        N.style.width = "max-content";
        const Ee = N.getBoundingClientRect().width;
        N.style.width = Se, C(f, Math.ceil(Ee + ke), true);
      }, K = new ResizeObserver(G);
      return K.observe(N), G(), () => K.disconnect();
    });
    function y(N) {
      var _a;
      C(l, true);
      const G = N.currentTarget;
      G.setPointerCapture(N.pointerId);
      const K = N.clientX, ke = Sn.width, Se = ((_a = i(u)) == null ? void 0 : _a.getBoundingClientRect().width) ?? Hr, Ee = Se <= Hr + 1;
      C(o, Ee ? "close" : null, true);
      const he = (D) => {
        const V = Se + (D.clientX - K);
        C(o, Ee ? V > Hr + s ? null : "close" : V < Hr - r ? "close" : null, true), Ms(V);
      }, _e3 = () => {
        G.removeEventListener("pointermove", he), G.removeEventListener("pointerup", _e3), G.removeEventListener("pointercancel", _e3), i(o) === "close" && (Ms(ke), So()), C(o, null), C(l, false);
      };
      G.addEventListener("pointermove", he), G.addEventListener("pointerup", _e3), G.addEventListener("pointercancel", _e3);
    }
    function _(N) {
      const G = N.target;
      N.button !== 0 || G !== N.currentTarget && !G.classList.contains("tools") || (N.preventDefault(), y(N));
    }
    function E(N) {
      if (Sn.shown) return;
      C(l, true);
      const G = N.currentTarget;
      G.setPointerCapture(N.pointerId);
      const K = N.clientX;
      Ms(Hr), So(), C(o, "open");
      const ke = (Ee) => {
        Ms(Math.max(Hr, Ee.clientX - K));
      }, Se = () => {
        G.removeEventListener("pointermove", ke), G.removeEventListener("pointerup", Se), G.removeEventListener("pointercancel", Se), C(o, null), C(l, false);
      };
      G.addEventListener("pointermove", ke), G.addEventListener("pointerup", Se), G.addEventListener("pointercancel", Se);
    }
    var p = OS(), A = wt(p);
    let L;
    var T = x(A, 2), B = S(T, true);
    w(T);
    var P = x(T, 2);
    {
      var O = (N) => {
        var G = IS();
        let K, ke;
        var Se = S(G);
        {
          var Ee = (de) => {
            var ye = PS(), U = x(S(ye), 4, true);
            w(ye), ce(() => ee(U, i(o) === "open" ? "Open" : "Close")), z(de, ye);
          };
          Le(Se, (de) => {
            i(o) && de(Ee);
          });
        }
        var he = x(Se, 2);
        let _e3;
        var D = x(he, 2);
        let V;
        var ue = S(D);
        sr(ue, (de, ye) => ur == null ? void 0 : ur(de, ye), () => `The tool pie: every tool around the pointer. Press the right button anywhere on the map, flick toward a tool, let go.
\u2022 Shift-drag (or middle-drag) moves the map.
\u2022 Hold Ctrl to draw straight.
\u2022 Wheel zooms.
\u2022 Space pauses, 1 to 9 set the speed.
\u2022 Know the pie? Drag this palette's edge closed for more map. Press ? for every key.`), un(), w(D);
        var H = x(D, 2);
        let se;
        Ze(H, 21, () => Oc, (de) => de.id, (de, ye) => {
          var U = RS(), q = wt(U);
          {
            var Pe = (He) => {
              var oe = CS(), W = S(oe, true);
              w(oe), ce(() => ee(W, i(ye).label)), z(He, oe);
            };
            Le(q, (He) => {
              i(ye).label && He(Pe);
            });
          }
          var Be = x(q, 2);
          Ze(Be, 17, () => i(ye).tools, (He) => He.id, (He, oe) => {
            var W = LS();
            let fe;
            var te = S(W), De = S(te, true);
            w(te);
            var Oe = x(te, 2), lt = S(Oe, true);
            w(Oe);
            var Je = x(Oe, 2), Xe = S(Je, true);
            w(Je), w(W), ce((Me, xt) => {
              fe = nt(W, 1, "tool-item svelte-1dqac8y", null, fe, {
                active: Vt.activeToolId === i(oe).id
              }), W.disabled = i(oe).disabled, ae(W, "title", Me), ee(De, i(oe).shortcut ? `${i(oe).shortcut}:` : ""), ee(lt, i(oe).label), ee(Xe, xt);
            }, [
              () => i(oe).disabled ? `${i(oe).label}: not yet` : `${i(oe).shortcut}: ${wh(i(oe))}`,
              () => Dc(i(oe))
            ]), re("click", W, () => t(i(oe).id)), z(He, W);
          }), z(de, U);
        }), w(H), bn(H, (de) => C(d, de), () => i(d));
        var ve = x(H, 2), ie = x(ve, 2), we = S(ie), Q = x(we, 2);
        w(ie), w(G), bn(G, (de) => C(u, de), () => i(u)), ce((de, ye) => {
          K = nt(G, 1, "toolbar svelte-1dqac8y", null, K, {
            closing: i(o) === "close",
            opening: i(o) === "open",
            sized: Sn.width !== null
          }), ke = Dt(G, "", ke, {
            width: Sn.width !== null ? `${Sn.width}px` : null,
            "min-width": Sn.width === null && i(f) ? `${i(f)}px` : null
          }), _e3 = nt(he, 1, "resize svelte-1dqac8y", null, _e3, {
            active: i(l)
          }), V = nt(D, 1, "title svelte-1dqac8y", null, V, {
            under: i(g)
          }), se = nt(H, 1, "tools svelte-1dqac8y", null, se, {
            "overlay-bar": i(v)
          }), ae(we, "href", de), ae(Q, "href", ye);
        }, [
          () => ir("/about.html"),
          () => ir("/license.html")
        ]), re("pointerdown", G, _), re("pointerdown", he, y), re("dblclick", he, () => Ms(null)), re("pointerdown", ue, (de) => {
          de.preventDefault(), de.currentTarget.setPointerCapture(de.pointerId), dd(de.clientX, de.clientY);
        }), re("contextmenu", ue, (de) => de.preventDefault()), re("keydown", ue, (de) => {
          if (de.key !== "Enter" && de.key !== " ") return;
          de.preventDefault();
          const ye = de.currentTarget.getBoundingClientRect();
          dd(ye.left + ye.width / 2, ye.top + ye.height / 2);
        }), xn("scroll", H, (de) => C(g, de.currentTarget.scrollTop > 0)), re("click", ve, function(...de) {
          jg == null ? void 0 : jg.apply(this, de);
        }), z(N, G);
      };
      Le(P, (N) => {
        Sn.shown && N(O);
      });
    }
    ce(() => {
      L = nt(A, 1, "grip svelte-1dqac8y", null, L, {
        active: i(l),
        open: Sn.shown
      }), ae(T, "aria-expanded", Sn.shown), ae(T, "title", Sn.shown ? "Hide the tools (the tool pie has them all)" : "Show the tools"), ae(T, "aria-label", Sn.shown ? "Hide the tools" : "Show the tools"), ee(B, Sn.shown ? "\xAB" : "\xBB");
    }), re("pointerdown", A, E), re("click", T, function(...N) {
      So == null ? void 0 : So.apply(this, N);
    }), z(n, p), St();
  }
  wn([
    "pointerdown",
    "click",
    "dblclick",
    "contextmenu",
    "keydown"
  ]);
  var DS = Z('<span class="coords svelte-zc36ri"> </span>'), NS = Z('<div data-shake="" aria-live="polite" role="status"><button type="button" class="open svelte-zc36ri" title="Show in the side panel"><span class="message-text svelte-zc36ri"> </span> <!></button></div>');
  function $S(n, e) {
    _t(e, true);
    function t() {
      const _ = le.messageIndex;
      _ < 0 || (Qf({
        index: _,
        important: le.messageImportant
      }) && cr.show(_) ? Ws("notice") : Ws("messages"));
    }
    const r = "Welcome to Micropolis.", s = pe(() => le.messageIndex >= 0 ? Us(le.messageIndex) : r), o = pe(() => le.messageIndex >= 0 && le.messageX >= 0);
    var l = NS();
    let u;
    var d = S(l), f = S(d), v = S(f, true);
    w(f);
    var g = x(f, 2);
    {
      var y = (_) => {
        var E = DS(), p = S(E);
        w(E), ce(() => ee(p, `(${le.messageX ?? ""}, ${le.messageY ?? ""})`)), z(_, E);
      };
      Le(g, (_) => {
        i(o) && _(y);
      });
    }
    w(d), w(l), ce(() => {
      u = nt(l, 1, "message-bar svelte-zc36ri", null, u, {
        important: le.messageImportant
      }), d.disabled = le.messageIndex < 0, ee(v, i(s));
    }), re("click", d, t), z(n, l), St();
  }
  wn([
    "click"
  ]);
  const jd = [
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
  ], BS = [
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
  ], Hd = (n) => jd[n - 1] ?? jd[0], oi = (n) => BS[n - 1] ?? String(n);
  var US = Z('<div class="zone-panel svelte-149p5rt" data-shake="" role="dialog"><div class="zone-header svelte-149p5rt"><span class="zone-title svelte-149p5rt"> </span> <span class="zone-tile svelte-149p5rt"> </span> <button type="button" class="zone-close svelte-149p5rt">Close</button></div> <dl class="zone-stats svelte-149p5rt"><div class="stat svelte-149p5rt"><dt class="svelte-149p5rt">Density</dt> <dd class="svelte-149p5rt"> </dd></div> <div class="stat svelte-149p5rt"><dt class="svelte-149p5rt">Land value</dt> <dd class="svelte-149p5rt"> </dd></div> <div class="stat svelte-149p5rt"><dt class="svelte-149p5rt">Crime</dt> <dd class="svelte-149p5rt"> </dd></div> <div class="stat svelte-149p5rt"><dt class="svelte-149p5rt">Pollution</dt> <dd class="svelte-149p5rt"> </dd></div> <div class="stat svelte-149p5rt"><dt class="svelte-149p5rt">Growth</dt> <dd class="svelte-149p5rt"> </dd></div></dl></div>');
  function WS(n, e) {
    _t(e, true);
    const t = pe(() => le.zoneStatus);
    function r() {
      le.clearZoneStatus();
    }
    var s = tr(), o = wt(s);
    {
      var l = (u) => {
        var d = US(), f = S(d), v = S(f), g = S(v, true);
        w(v);
        var y = x(v, 2), _ = S(y);
        w(y);
        var E = x(y, 2);
        w(f);
        var p = x(f, 2), A = S(p), L = x(S(A), 2), T = S(L, true);
        w(L), w(A);
        var B = x(A, 2), P = x(S(B), 2), O = S(P, true);
        w(P), w(B);
        var N = x(B, 2), G = x(S(N), 2), K = S(G, true);
        w(G), w(N);
        var ke = x(N, 2), Se = x(S(ke), 2), Ee = S(Se, true);
        w(Se), w(ke);
        var he = x(ke, 2), _e3 = x(S(he), 2), D = S(_e3, true);
        w(_e3), w(he), w(p), w(d), ce((V, ue, H, se, ve, ie, we) => {
          ae(d, "aria-label", `Zone query: ${V ?? ""}`), ee(g, ue), ee(_, `Tile ${i(t).x ?? ""}, ${i(t).y ?? ""}`), ee(T, H), ee(O, se), ee(K, ve), ee(Ee, ie), ee(D, we);
        }, [
          () => Hd(i(t).tileCategory),
          () => Hd(i(t).tileCategory),
          () => oi(i(t).populationDensity),
          () => oi(i(t).landValue),
          () => oi(i(t).crimeRate),
          () => oi(i(t).pollution),
          () => oi(i(t).growthRate)
        ]), re("click", E, r), z(u, d);
      };
      Le(o, (u) => {
        i(t).visible && Vt.activeToolId === "query" && u(l);
      });
    }
    z(n, s), St();
  }
  wn([
    "click"
  ]);
  class zS {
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
      const [d, f] = this.worldToLayer(e, t), v = Math.max(1, u / this.scale), g = v * v, y = Math.max(0, Math.floor(d - v)), _ = Math.min(this.width - 1, Math.ceil(d + v)), E = Math.max(0, Math.floor(f - v)), p = Math.min(this.height - 1, Math.ceil(f + v));
      for (let A = E; A <= p; A++) for (let L = y; L <= _; L++) {
        const T = L - d, B = A - f;
        if (T * T + B * B > g) continue;
        const P = 1 - Math.sqrt(T * T + B * B) / v, O = (A * this.width + L) * 4, N = l * P;
        this.data[O] = Math.min(255, this.data[O] + r * N), this.data[O + 1] = Math.min(255, this.data[O + 1] + s * N), this.data[O + 2] = Math.min(255, this.data[O + 2] + o * N), this.data[O + 3] = Math.min(255, this.data[O + 3] + N * 255);
      }
    }
    depositHex(e, t, r, s, o) {
      const l = jS(r);
      this.deposit(e, t, l[0], l[1], l[2], s, o);
    }
    fillFromTileGrid(e, t, r, s, o = 16, l = 16) {
      const u = HS(e, t * r);
      for (let d = 0; d < this.height; d++) for (let f = 0; f < this.width; f++) {
        const v = (f + 0.5) * this.scale / o, g = (d + 0.5) * this.scale / l, y = Math.min(t - 1, Math.max(0, Math.floor(v))), _ = Math.min(r - 1, Math.max(0, Math.floor(g))), E = e[_ * t + y] ?? 0, p = u > 0 ? E / u : 0, [A, L, T, B] = s(p), P = (d * this.width + f) * 4;
        this.data[P] = A, this.data[P + 1] = L, this.data[P + 2] = T, this.data[P + 3] = B;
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
  function jS(n) {
    const e = n.replace("#", ""), t = parseInt(e.length === 3 ? e.split("").map((r) => r + r).join("") : e, 16);
    return [
      t >> 16 & 255,
      t >> 8 & 255,
      t & 255
    ];
  }
  function HS(n, e) {
    let t = 0;
    for (let r = 0; r < e; r++) {
      const s = n[r] ?? 0;
      s > t && (t = s);
    }
    return t;
  }
  const Hs = /* @__PURE__ */ new Map();
  function VS(n, e, t, r) {
    let s = Hs.get(n);
    return s || (s = {
      layer: new zS(n, {
        worldWidth: e,
        worldHeight: t,
        scale: 2,
        flow: (r == null ? void 0 : r.flow) ?? 0.4,
        fade: (r == null ? void 0 : r.fade) ?? 0.988
      }),
      blend: (r == null ? void 0 : r.blend) ?? "source-over",
      animate: r == null ? void 0 : r.animate
    }, Hs.set(n, s)), s.layer;
  }
  function qS(n) {
    var _a;
    return (_a = Hs.get(n)) == null ? void 0 : _a.layer;
  }
  function YS(n, e, t, r = "source-over") {
    const s = e.getCanvas(), o = t.screenToWorldPixel([
      0,
      0
    ]), l = t.screenToWorldPixel([
      t.screenWidth,
      t.screenHeight
    ]), u = Math.max(0, Math.min(o[0], l[0])), d = Math.max(0, Math.min(o[1], l[1])), f = Math.min(e.worldWidth, Math.max(o[0], l[0])), v = Math.min(e.worldHeight, Math.max(o[1], l[1])), g = Math.floor(u / e.scale), y = Math.floor(d / e.scale), _ = Math.max(1, Math.ceil((f - u) / e.scale)), E = Math.max(1, Math.ceil((v - d) / e.scale)), [p, A] = t.worldPixelToScreen([
      u,
      d
    ]), [L, T] = t.worldPixelToScreen([
      f,
      v
    ]), B = L - p, P = T - A;
    n.save(), n.globalCompositeOperation = r, n.drawImage(s, g, y, _, E, p, A, B, P), n.restore();
  }
  function GS() {
    for (const n of Hs.values()) n.animate && n.layer.step();
  }
  function XS() {
    return [
      ...Hs.keys()
    ];
  }
  function KS(n) {
    var _a;
    return ((_a = Hs.get(n)) == null ? void 0 : _a.blend) ?? "source-over";
  }
  var JS = Z('<canvas class="atmospheric-layer-canvas svelte-kh3ffg" aria-hidden="true"></canvas>');
  function QS(n, e) {
    _t(e, true);
    let t = ne(null);
    function r() {
      if (!i(t)) return;
      const l = i(t).getContext("2d");
      if (l) {
        l.clearRect(0, 0, i(t).width, i(t).height);
        for (const u of XS()) {
          const d = qS(u);
          d && YS(l, d, e.viewport, KS(u));
        }
      }
    }
    kt(() => {
      e.viewport.panX, e.viewport.panY, e.viewport.zoom, e.viewport.screenWidth, e.viewport.screenHeight, r();
    }), kt(() => {
      i(t) && (i(t).width = e.viewport.screenWidth, i(t).height = e.viewport.screenHeight, r());
    });
    var s = {
      refresh: r
    }, o = JS();
    return bn(o, (l) => C(t, l), () => i(t)), z(n, o), St(s);
  }
  function ZS(n, e) {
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
      const u = mb(e, l.type);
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
  const Vd = {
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
  }, ex = 6, tx = 2;
  function lp(n, e, t, r) {
    const s = [];
    let o = e;
    const l = n.toUpperCase();
    for (const u of l) {
      const d = Vd[u] ?? Vd[" "];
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
      o += (ex + tx) * r;
    }
    return s;
  }
  function cp(n, e) {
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
  const nx = [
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
  ], rx = "skywriting-smoke", go = 14, sx = 0.55, ix = 8, ox = 2;
  let Or = ne(false), Fr = ne(960), Dr = ne(320), Os = ne(0), lu = ne("#ff6688"), Yr = ne(false), Zn = ne(null);
  const qd = /* @__PURE__ */ new Set();
  function up() {
    const n = le.wasmModule, e = 16;
    return {
      w: ((n == null ? void 0 : n.WORLD_W) ?? 120) * e,
      h: ((n == null ? void 0 : n.WORLD_H) ?? 100) * e
    };
  }
  function ax() {
    const { w: n, h: e } = up();
    return VS(rx, n, e, {
      animate: true
    });
  }
  function Yd(n, e, t) {
    ax().depositHex(n, e, t, sx, ix);
  }
  function dp() {
    return C(Or, !i(Or)), i(Or) && C(Zn, null), i(Or);
  }
  function Gd() {
    return i(Or);
  }
  function lx(n) {
    if (!i(Or) || n.target instanceof HTMLInputElement || n.target instanceof HTMLTextAreaElement) return false;
    const e = n.key;
    return e === "ArrowLeft" ? (C(Fr, i(Fr) - go), C(Os, Math.PI, true), C(Yr, true), n.preventDefault(), true) : e === "ArrowRight" ? (C(Fr, i(Fr) + go), C(Os, 0), C(Yr, true), n.preventDefault(), true) : e === "ArrowUp" ? (C(Dr, i(Dr) - go), C(Os, -Math.PI / 2), C(Yr, true), n.preventDefault(), true) : e === "ArrowDown" ? (C(Dr, i(Dr) + go), C(Os, Math.PI / 2), C(Yr, true), n.preventDefault(), true) : e === " " ? (C(Yr, true), n.preventDefault(), true) : e.length === 1 && /[a-zA-Z0-9!?.\- ]/.test(e) ? (ux(e), n.preventDefault(), true) : false;
  }
  function cx(n) {
    return i(Or) ? n.key === " " ? (C(Yr, false), true) : [
      "ArrowLeft",
      "ArrowRight",
      "ArrowUp",
      "ArrowDown"
    ].includes(n.key) ? (C(Yr, false), true) : false : false;
  }
  function ux(n) {
    const t = lp(n, i(Fr), i(Dr), 12), r = cp(t, 4);
    r.length !== 0 && C(Zn, {
      text: n,
      color: i(lu),
      path: r,
      index: 0
    }, true);
  }
  function hp(n, e = {}) {
    const { w: t, h: r } = up(), s = e.pixelScale ?? 12, o = lp(n, e.centerWorldX ?? t * 0.15, e.centerWorldY ?? r * 0.2, s), l = cp(o, 4);
    l.length !== 0 && (C(Fr, l[0].x, true), C(Dr, l[0].y, true), C(Zn, {
      text: n,
      color: e.color ?? i(lu),
      path: l,
      index: 0
    }, true), fp());
  }
  function dx() {
    if (GS(), i(Or) && i(Yr) && Yd(i(Fr), i(Dr), i(lu)), i(Zn)) {
      for (let n = 0; n < ox && i(Zn).index < i(Zn).path.length; n++) {
        const e = i(Zn).path[i(Zn).index];
        i(Zn).index += 1, C(Fr, e.x, true), C(Dr, e.y, true), C(Os, e.heading, true), Yd(e.x, e.y, i(Zn).color);
      }
      i(Zn).index >= i(Zn).path.length && C(Zn, null);
    }
    fp();
  }
  function fp() {
    const n = [];
    (i(Or) || i(Zn)) && n.push({
      id: "skywriting-airplane",
      source: "plugin",
      manifestId: "airplane",
      packId: "classic",
      frame: 2,
      worldX: i(Fr),
      worldY: i(Dr),
      heading: i(Os),
      zIndex: 100
    }), sg(n);
  }
  function hx() {
    const n = le.cityPop;
    for (const e of nx) n >= e.pop && !qd.has(e.pop) && (qd.add(e.pop), hp(e.message, {
      color: e.color
    }));
  }
  var fx = Z("<!> <!>", 1), px = Z('<div class="software-sprite-layer svelte-ulsoaj" aria-hidden="true"><!></div>');
  function mx(n, e) {
    _t(e, true);
    let t = Lt(e, "simulator", 3, null), r = Lt(e, "draw", 3, true), s = ne(null);
    const o = pe(Ei), l = pe(() => e.getViewport() ?? null);
    function u() {
      var _a, _b2;
      const _ = ((_a = t()) == null ? void 0 : _a.micropolis) ?? null;
      _ && rg(ZS(_, "classic")), hx(), dx(), (_b2 = i(s)) == null ? void 0 : _b2.refresh();
    }
    function d(_) {
      if (_.key === "`" || _.key === "F9") {
        const E = dp();
        console.info(`Skywriting pilot: ${E ? "ON" : "OFF"} (arrows + space = smoke, type letters to paint)`), _.preventDefault();
        return;
      }
      Gd() && lx(_);
    }
    function f(_) {
      Gd() && cx(_);
    }
    kt(() => {
      le.cityPop, le.mapRevision, u();
    }), kt(() => {
      if (typeof requestAnimationFrame > "u") return;
      let _ = 0;
      const E = () => {
        u(), _ = requestAnimationFrame(E);
      };
      return _ = requestAnimationFrame(E), () => cancelAnimationFrame(_);
    });
    var v = px();
    xn("keydown", Qr, d), xn("keyup", Qr, f);
    var g = S(v);
    {
      var y = (_) => {
        var E = fx(), p = wt(E);
        bn(QS(p, {
          get viewport() {
            return i(l);
          }
        }), (T) => C(s, T, true), () => i(s));
        var A = x(p, 2);
        {
          var L = (T) => {
            var B = tr(), P = wt(B);
            Ze(P, 17, () => i(o), (O) => O.id, (O, N) => {
              ep(O, {
                get instance() {
                  return i(N);
                },
                get viewport() {
                  return i(l);
                }
              });
            }), z(T, B);
          };
          Le(A, (T) => {
            r() && T(L);
          });
        }
        z(_, E);
      };
      Le(g, (_) => {
        i(l) && _(y);
      });
    }
    w(v), z(n, v), St();
  }
  var vx = Z("<div></div>"), gx = Z('<div class="cursor-label svelte-fhhs4o"> </div>'), yx = Z('<div class="cursor-avatar svelte-fhhs4o" aria-hidden="true"></div>'), bx = Z("<!> <!> <!>", 1), wx = Z('<div class="cursor-layer-root" aria-hidden="true"></div>'), kx = Z('<div class="cursor-layer-dev svelte-fhhs4o" aria-hidden="true"></div>'), _x = Z("<!> <!>", 1);
  function Sx(n, e) {
    _t(e, true);
    let t = Lt(e, "backend", 3, "dom"), r = Lt(e, "presences", 19, () => []), s = Lt(e, "dev", 3, false), o = Lt(e, "domFrameRects", 19, () => ({}));
    const l = pe(() => t() === "webgpu" || t() === "both"), u = pe(() => t() === "dom" || t() === "svg" || t() === "both");
    kt(() => {
      i(l) && e.sink && e.sink.setPresences(r());
    });
    const d = Wt(Mv()), f = pe(() => r().filter((O) => {
      var _a;
      return O.visible ? (((_a = O.representations.dom) == null ? void 0 : _a.length) ?? 0) > 0 ? true : i(u) && O.anchorSpace === "world-tile" : false;
    }));
    function v(O) {
      var _a;
      const N = O.playerId, G = [];
      return O.anchorSpace === "world-tile" && G.push(`editing-tool-cursor/${N}/inner/bounds`, `editing-tool-cursor/${N}/outer/bounds`), (O.anchorSpace === "screen" || ((_a = O.avatar) == null ? void 0 : _a.attachTo) === "pointer") && G.push(`pointer-cursors/${N}/hotspot/point`), O.avatar && G.push(`player-avatars/${N}/icon/bounds`), G;
    }
    function g() {
      return [
        ...new Set(r().flatMap((O) => v(O)))
      ];
    }
    function y(O) {
      return O.representations.dom ?? [];
    }
    function _() {
      const O = {};
      for (const N of r()) N.visible && (N.anchorSpace === "world-tile" && N.tile && (O[`editing-tool-cursor/${N.playerId}`] = {
        toolId: N.toolId,
        tileX: N.tile.x,
        tileY: N.tile.y,
        tw: N.tile.w ?? 1,
        th: N.tile.h ?? 1,
        styleId: N.styleId,
        rimPolicy: N.rimPolicy ?? (N.local ? "fat" : "thin")
      }), N.anchorSpace === "world-pixel" && N.worldPx && (O[`world-strokes/${N.playerId}`] = {
        toolId: N.toolId,
        x: N.worldPx.x,
        y: N.worldPx.y,
        stroke: N.stroke
      }), N.screen && (O[`pointer-cursors/${N.playerId}`] = {
        x: N.screen.x,
        y: N.screen.y,
        visible: N.visible
      }), N.avatar && (O[`player-avatars/${N.playerId}`] = {
        spriteId: N.avatar.spriteId,
        attachTo: N.avatar.attachTo
      }));
      return O;
    }
    function E() {
      if (!i(l) || !e.stage) return;
      const O = _();
      Object.keys(O).length > 0 && e.stage.measureWrite({
        op: "write",
        schema_version: 1,
        patches: O
      }), e.stage.render();
      const N = g();
      if (N.length > 0) {
        const G = e.stage.measurePatch(N, d.frame);
        Av(d, G);
      }
    }
    function p(O) {
      return d.values[O];
    }
    kt(() => {
      r(), e.localPointer, E();
    });
    var A = _x(), L = wt(A);
    {
      var T = (O) => {
        var N = wx();
        Ze(N, 21, () => i(f), (G) => G.playerId, (G, K) => {
          var ke = bx(), Se = wt(ke);
          {
            var Ee = (ve) => {
              const ie = pe(() => o()[i(K).playerId]), we = pe(() => p(`editing-tool-cursor/${i(K).playerId}/outer/bounds`));
              var Q = tr(), de = wt(Q);
              {
                var ye = (U) => {
                  const q = pe(() => i(ie) ?? i(we).bounds);
                  var Pe = vx();
                  let Be;
                  ce(() => {
                    Be = nt(Pe, 1, "cursor-tool-frame svelte-fhhs4o", null, Be, {
                      local: i(K).local
                    }), Dt(Pe, `left:${i(q).x ?? ""}px; top:${i(q).y ?? ""}px; width:${i(q).w ?? ""}px; height:${i(q).h ?? ""}px;`);
                  }), z(U, Pe);
                };
                Le(de, (U) => {
                  var _a;
                  (i(ie) || ((_a = i(we)) == null ? void 0 : _a.bounds)) && U(ye);
                });
              }
              z(ve, Q);
            }, he = pe(() => y(i(K)).includes("label") || y(i(K)).length === 0 && i(K).anchorSpace === "world-tile");
            Le(Se, (ve) => {
              i(he) && ve(Ee);
            });
          }
          var _e3 = x(Se, 2);
          {
            var D = (ve) => {
              const ie = pe(() => p(`editing-tool-cursor/${i(K).playerId}/outer/bounds`));
              var we = tr(), Q = wt(we);
              {
                var de = (ye) => {
                  var U = gx(), q = S(U, true);
                  w(U), ce(() => {
                    Dt(U, `left:${i(ie).bounds.x ?? ""}px; top:${i(ie).bounds.y + i(ie).bounds.h}px;`), ee(q, i(K).toolId);
                  }), z(ye, U);
                };
                Le(Q, (ye) => {
                  var _a;
                  ((_a = i(ie)) == null ? void 0 : _a.bounds) && ye(de);
                });
              }
              z(ve, we);
            }, V = pe(() => y(i(K)).includes("label"));
            Le(_e3, (ve) => {
              i(V) && ve(D);
            });
          }
          var ue = x(_e3, 2);
          {
            var H = (ve) => {
              const ie = pe(() => p(`player-avatars/${i(K).playerId}/icon/bounds`));
              var we = tr(), Q = wt(we);
              {
                var de = (ye) => {
                  var U = yx();
                  ce(() => Dt(U, `left:${i(ie).bounds.x ?? ""}px; top:${i(ie).bounds.y ?? ""}px; width:${i(ie).bounds.w ?? ""}px; height:${i(ie).bounds.h ?? ""}px;`)), z(ye, U);
                };
                Le(Q, (ye) => {
                  var _a;
                  ((_a = i(ie)) == null ? void 0 : _a.bounds) && ye(de);
                });
              }
              z(ve, we);
            }, se = pe(() => y(i(K)).includes("avatar") && i(K).avatar);
            Le(ue, (ve) => {
              i(se) && ve(H);
            });
          }
          z(G, ke);
        }), w(N), z(O, N);
      };
      Le(L, (O) => {
        i(u) && O(T);
      });
    }
    var B = x(L, 2);
    {
      var P = (O) => {
        var N = kx();
        ce(() => Dt(N, `left:${e.localPointer.x ?? ""}px; top:${e.localPointer.y ?? ""}px;`)), z(O, N);
      };
      Le(B, (O) => {
        s() && e.localPointer && !e.stage && O(P);
      });
    }
    z(n, A), St();
  }
  const gc = "SNAPSHOT.yml", yc = "programs/micropolis/city.mop", pp = "programs/micropolis/city.yml", Xd = new TextEncoder(), Kd = new TextDecoder();
  function xx(n, e, t, r = {}, s = "micropolis") {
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
          gc,
          Xd.encode(fc(o))
        ],
        [
          yc,
          To(n, e)
        ],
        [
          pp,
          Xd.encode(fc(l))
        ]
      ]
    };
  }
  function Tx(n, e, t) {
    var _a;
    const r = (f) => {
      var _a2;
      return (_a2 = t.find(([v]) => v === f)) == null ? void 0 : _a2[1];
    }, s = r(gc);
    if (!s) throw new Error(`a snapshot has ${gc}`);
    const o = $s(Kd.decode(s));
    if ((o == null ? void 0 : o.format) !== "snapshot" || o.version !== 1 || ((_a = o.requires) == null ? void 0 : _a.program) !== "micropolis") throw new Error("not a Micropolis snapshot");
    const l = r(yc);
    if (!l) throw new Error(`the snapshot has no ${yc}`);
    if (!oc(n, e, l)) throw new Error("the engine could not load the snapshot's city");
    const u = r(pp), d = u ? $s(Kd.decode(u)) : {};
    return d.name && e.setCityName(d.name), {
      header: o,
      sidecar: d
    };
  }
  function Ex(n, e, t, r) {
    const s = {
      take() {
        const o = r.get();
        return xx(n.micropolisengine, n.micropolis, n.ticks, {
          ...o ? {
            view: o
          } : {},
          tool: r.tool(),
          speed: n.speed.id,
          paused: n.paused,
          ...Ax()
        });
      },
      put(o) {
        const l = o instanceof Map ? [
          ...o
        ] : o, { header: u, sidecar: d } = Tx(n.micropolisengine, n.micropolis, l);
        return n.ticks = u.cycles, d.view && r.set(d.view), d.speed && n.setSpeed(Vs(d.speed)), d.ui && Jf({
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
          text: Us(l.index)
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
        var _a;
        const l = n.micropolis, u = l.simPaused;
        l.simPaused = false, l.setSpeed(n.speed.engineSpeed), l.setPasses(n.speed.passes);
        for (let d = 0; d < o; d++) n.ticks % (((_a = n.speed) == null ? void 0 : _a.every) ?? 1) === 0 && l.simTick(), n.ticks += 1, l.animateTiles();
        l.simPaused = u, n.syncMapViews(), n.drawViews();
      }
    };
    return globalThis.micropolisPort = s, Px(s), s;
  }
  function Ax() {
    const { ui: n, messages: e } = mc("", "snapshot");
    return {
      ui: n,
      messages: e
    };
  }
  function Mx(n) {
    try {
      const { hostname: e, protocol: t } = new URL(n);
      return e === "localhost" || e === "127.0.0.1" ? true : t === "https:" && (e === "hyperties.org" || e.endsWith(".hyperties.org"));
    } catch {
      return false;
    }
  }
  let Jd = false, Qd = false;
  function Px(n) {
    typeof window > "u" || Jd || (Jd = true, window.addEventListener("message", async (e) => {
      const t = e.data;
      if (!t || t.micropolis !== "call" || !Mx(e.origin) || !e.source) return;
      const r = (s) => e.source.postMessage({
        micropolis: "reply",
        id: t.id,
        ...s
      }, e.origin);
      !Qd && e.source === window.parent && (Qd = true, n.onMessage((s) => window.parent.postMessage({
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
  var Cx = Z('<div class="view-container svelte-1cyu9st" role="application" aria-label="Micropolis"><!> <div class="play-main svelte-1cyu9st"><div class="map-stack svelte-1cyu9st"><!> <!> <!> <!> <!> <!> <!></div> <!></div> <!> <!> <!></div>');
  Vx = function(n, e) {
    _t(e, true);
    let t = null, r = ne(null), s = null, o = ne(false);
    const l = R0();
    let u = ne(null), d = ne(false);
    kt(() => {
      const q = () => C(d, !!document.pointerLockElement);
      return document.addEventListener("pointerlockchange", q), () => document.removeEventListener("pointerlockchange", q);
    });
    const f = pe(() => {
      var _a;
      return Kr.open > 0 && (((_a = i(r)) == null ? void 0 : _a.drawsPointer()) ?? false);
    });
    kt(() => {
      if (i(u)) return Xo();
    }), kt(() => {
      var _a;
      (_a = i(r)) == null ? void 0 : _a.liftPointer(i(f)), document.body.classList.toggle("pointer-lifted", i(f));
    });
    function v(q, Pe) {
      C(u, {
        x: q,
        y: Pe
      }, true);
    }
    ud(v);
    function g(q, Pe) {
      zo(), typeof (Pe == null ? void 0 : Pe.action) == "string" && Vt.setActiveTool(Pe.action), C(u, null);
    }
    function y() {
      jo(), C(u, null);
    }
    function _(q) {
      const Pe = q.target;
      if (!Pe || Pe.tagName === "CANVAS" || Pe.isContentEditable || Pe.tagName === "TEXTAREA" || Pe.tagName === "SELECT") return true;
      if (Pe.tagName === "INPUT") {
        const Be = Pe.type;
        if (![
          "range",
          "checkbox",
          "radio",
          "button",
          "submit",
          "reset"
        ].includes(Be) || Be === "range" && /^(Arrow|Page|Home|End)/.test(q.key)) return true;
      }
      return !!((q.key === " " || q.key === "Enter") && Pe.closest('input, button, [role="button"], a'));
    }
    function E(q) {
      var _a;
      q.defaultPrevented || _(q) || !kl() || ((_a = i(r)) == null ? void 0 : _a.onkeydown(q));
    }
    function p(q) {
      var _a, _b2;
      ((_a = q.target) == null ? void 0 : _a.tagName) === "CANVAS" || !kl() || ((_b2 = i(r)) == null ? void 0 : _b2.onkeyup(q));
    }
    kt(() => dw((q) => {
      le.shakeFor(q), q <= 0 && qg();
    })), kt(() => uw(Vg)), kt(() => le.onCityReplaced(() => rw(le.simulator)));
    let A = ne(null);
    kt(() => {
      const q = le.quake;
      if (!(!q.strength || !i(A))) return Kb(i(A), q.strength, q.at);
    });
    function L(q) {
      var _a;
      ((_a = q.target) == null ? void 0 : _a.closest('input:not([type=range]):not([type=checkbox]):not([type=radio]), textarea, [contenteditable="true"]')) || q.preventDefault();
    }
    function T() {
      var _a;
      return ((_a = i(r)) == null ? void 0 : _a.getMapViewport()) ?? null;
    }
    const B = "local", P = pe(() => {
      Vt.toolRevision, Vt.hoverRevision;
      const q = Vt.hoverTile, Pe = Vt.activeToolId;
      if (!q) return [];
      const Be = Uo(q[0], q[1], Pe);
      return [
        {
          playerId: B,
          local: true,
          toolId: Pe,
          anchorSpace: "world-tile",
          visible: true,
          tile: Be,
          rimPolicy: "fat",
          representations: {
            dom: []
          }
        }
      ];
    }), O = pe(() => {
      var _a, _b2;
      le.mapCameraRevision, Vt.toolRevision, Vt.hoverRevision;
      const q = Vt.hoverTile, Pe = Vt.activeToolId, Be = (_b2 = (_a = i(r)) == null ? void 0 : _a.getMapViewport) == null ? void 0 : _b2.call(_a);
      if (!q || !Be || Be.screenWidth <= 0 || Be.screenHeight <= 0) return {};
      const He = Uo(q[0], q[1], Pe), oe = hg(Be, He.x, He.y, He.w, He.h);
      return oe.w <= 0 || oe.h <= 0 ? {} : {
        [B]: oe
      };
    });
    let N = null, G = null;
    Sr(async () => {
      var _a;
      if (console.log("MicropolisView: onMount: initializing micropolisengine..."), N = Bg(), G = Gw(), s = () => {
        var _a2, _b2;
        (_b2 = (_a2 = i(r)) == null ? void 0 : _a2.render) == null ? void 0 : _b2.call(_a2);
      }, t = await hv(le.engineCallback, s), le.attach(t), t.setPaused(true), t.syncMapViews(), await i(r).initialize(t), C(o, ((_a = i(r)) == null ? void 0 : _a.drawsOverlays()) ?? false, true), Ex(t, en, Fb, {
        get: () => {
          var _a2;
          return ((_a2 = i(r)) == null ? void 0 : _a2.getView()) ?? null;
        },
        set: (q) => {
          var _a2;
          return (_a2 = i(r)) == null ? void 0 : _a2.setView(q);
        },
        tool: () => Vt.activeToolId
      }), t.setPaused(false), console.log("MicropolisView: onMount:", "micropolisSimulator:", t), typeof window < "u") {
        const q = window;
        q.micropolisSkywrite = hp, q.micropolisSkyPilot = dp;
      }
    }), bc(() => {
      console.log("MicropolisView: onDestroy"), N == null ? void 0 : N(), G == null ? void 0 : G(), le.registerMapPan(null), le.registerMapCamera(null), ud(null), le.registerEarthquake(null), le.detach(), fv(s || void 0);
    });
    var K = Cx();
    xn("keydown", Qr, E), xn("keyup", Qr, p);
    var ke = S(K);
    FS(ke, {});
    var Se = x(ke, 2), Ee = S(Se), he = S(Ee);
    bn(Ew(he, {
      onpie: v
    }), (q) => C(r, q, true), () => i(r));
    var _e3 = x(he, 2);
    {
      let q = pe(() => !i(o));
      mx(_e3, {
        getViewport: T,
        get simulator() {
          return t;
        },
        get draw() {
          return i(q);
        }
      });
    }
    var D = x(_e3, 2);
    {
      var V = (q) => {
        Sx(q, {
          backend: "dom",
          get presences() {
            return i(P);
          },
          get domFrameRects() {
            return i(O);
          }
        });
      };
      Le(D, (q) => {
        i(o) || q(V);
      });
    }
    var ue = x(D, 2);
    Qw(ue, {});
    var H = x(ue, 2);
    WS(H, {});
    var se = x(H, 2);
    r0(se, {});
    var ve = x(se, 2);
    {
      var ie = (q) => {
        Go(q, {
          get pie() {
            return l;
          },
          get at() {
            return i(u);
          },
          pressed: true,
          get lock() {
            return Ko;
          },
          onchoose: g,
          oncancel: y,
          onhighlight: (Pe, Be) => Wo(Be)
        });
      };
      Le(ve, (q) => {
        i(u) && q(ie);
      });
    }
    w(Ee);
    var we = x(Ee, 2);
    $S(we, {}), w(Se);
    var Q = x(Se, 2);
    MS(Q, {});
    var de = x(Q, 2);
    O0(de, {});
    var ye = x(de, 2);
    {
      var U = (q) => {
        {
          let Pe = pe(() => ({
            x: Kr.x,
            y: Kr.y
          }));
          L0(q, {
            get rows() {
              return Ca.rows;
            },
            get hotX() {
              return Ca.hotX;
            },
            get hotY() {
              return Ca.hotY;
            },
            get at() {
              return i(Pe);
            }
          });
        }
      };
      Le(ye, (q) => {
        i(f) && !i(d) && q(U);
      });
    }
    w(K), bn(K, (q) => C(A, q), () => i(A)), xn("dragstart", K, (q) => q.preventDefault()), re("contextmenu", K, L), z(n, K), St();
  };
  wn([
    "contextmenu"
  ]);
})();
export {
  Vx as M,
  __tla
};
