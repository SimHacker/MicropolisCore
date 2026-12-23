const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./CDYpnzuA.js","./CA9PJL_Y.js"])))=>i.map(i=>d[i]);
var __defProp = Object.defineProperty;
var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
var __publicField = (obj, key, value) => __defNormalProp(obj, typeof key !== "symbol" ? key + "" : key, value);
import { d as $h, a as q, f as re, c as Rn, e as er } from "./BAyo8LJ7.js";
import { o as Fr, a as cl } from "./Dc8Kb7To.js";
import { q as vu, v as sr, u as yu, G as Wh, aX as zh, h as ns, aP as Hh, aY as Vh, aZ as Yh, a_ as qh, a$ as wu, Q as Mr, Y as fc, b0 as jh, r as E, b as Xh, m as Gh, aw as bu, a8 as K, ae as It, w as a, a9 as I, b1 as Dt, p as At, B as bt, t as ce, a as Pt, c as L, s as R, x as oe, aL as Cn, b2 as Lr, f as mt, b3 as Vo, y as Kh, ak as Jh } from "./CA9PJL_Y.js";
import { d as Zt, a as ie, e as vn, s as ae } from "./D2oPMndJ.js";
import { i as Ee } from "./CXdrlzJn.js";
import { b as Gt } from "./Tlk7i9BK.js";
import { _ as Zh, p as Ct, c as Qh } from "./BjLvNcFg.js";
import { t as ep, s as ct, c as $r } from "./DxIA99IJ.js";
import { d as tp, r as np, c as rp, C as hc, a as ip, t as Cs, p as sp, D as op, b as ap, P as Yo } from "./D2cnA4pD.js";
import { s as fe, r as jt, a as Or, b as Nn } from "./C7jpQuc8.js";
import { e as gt, i as Vs } from "./CDYpnzuA.js";
import { i as _u } from "./BSApA5TW.js";
let M_;
let __tla = (async () => {
  function Sr(n, e, t) {
    vu(() => {
      var r = sr(() => e(n, t == null ? void 0 : t()) || {});
      if (t && (r == null ? void 0 : r.update)) {
        var i = false, o = {};
        yu(() => {
          var c = t();
          Wh(c), i && zh(o, c) && (o = c, r.update(c));
        }), i = true;
      }
      if (r == null ? void 0 : r.destroy) return () => r.destroy();
    });
  }
  function qo(n, e = {}, t, r) {
    for (var i in t) {
      var o = t[i];
      e[i] !== o && (t[i] == null ? n.style.removeProperty(i) : n.style.setProperty(i, o, r));
    }
  }
  function Tt(n, e, t, r) {
    var i = n.__style;
    if (ns || i !== e) {
      var o = ep(e, r);
      (!ns || o !== n.getAttribute("style")) && (o == null ? n.removeAttribute("style") : n.style.cssText = o), n.__style = e;
    } else r && (Array.isArray(r) ? (qo(n, t == null ? void 0 : t[0], r[0]), qo(n, t == null ? void 0 : t[1], r[1], "important")) : qo(n, t, r));
    return r;
  }
  function us(n, e, t = false) {
    if (n.multiple) {
      if (e == null) return;
      if (!Vh(e)) return Yh();
      for (var r of n.options) r.selected = e.includes(Xi(r));
      return;
    }
    for (r of n.options) {
      var i = Xi(r);
      if (qh(i, e)) {
        r.selected = true;
        return;
      }
    }
    (!t || e !== void 0) && (n.selectedIndex = -1);
  }
  function vo(n) {
    var e = new MutationObserver(() => {
      us(n, n.__value);
    });
    e.observe(n, {
      childList: true,
      subtree: true,
      attributes: true,
      attributeFilter: [
        "value"
      ]
    }), Hh(() => {
      e.disconnect();
    });
  }
  function lp(n, e, t = e) {
    var r = /* @__PURE__ */ new WeakSet(), i = true;
    wu(n, "change", (o) => {
      var c = o ? "[selected]" : ":checked", d;
      if (n.multiple) d = [].map.call(n.querySelectorAll(c), Xi);
      else {
        var h = n.querySelector(c) ?? n.querySelector("option:not([disabled])");
        d = h && Xi(h);
      }
      t(d), n.__value = d, Mr !== null && r.add(Mr);
    }), vu(() => {
      var o = e();
      if (n === document.activeElement) {
        var c = Mr;
        if (r.has(c)) return;
      }
      if (us(n, o, i), i && o === void 0) {
        var d = n.querySelector(":checked");
        d !== null && (o = Xi(d), t(o));
      }
      n.__value = o, i = false;
    }), vo(n);
  }
  function Xi(n) {
    return "__value" in n ? n.__value : n.value;
  }
  let jo = null;
  function cp() {
    var _a2, _b2;
    if (jo === null) {
      var n = Gh("select");
      n.innerHTML = $h("<option><span>t</span></option>"), jo = ((_b2 = (_a2 = n.firstChild) == null ? void 0 : _a2.firstChild) == null ? void 0 : _b2.nodeType) === 1;
    }
    return jo;
  }
  function up(n, e) {
    var t = ns;
    cp() || (fc(false), n.textContent = "", n.append(jh("")));
    try {
      e();
    } finally {
      t && (ns ? E(n) : (fc(true), Xh(n)));
    }
  }
  function dp(n, e, t = e) {
    var r = /* @__PURE__ */ new WeakSet();
    wu(n, "input", async (i) => {
      var o = i ? n.defaultValue : n.value;
      if (o = Xo(n) ? Go(o) : o, t(o), Mr !== null && r.add(Mr), await bu(), o !== (o = e())) {
        var c = n.selectionStart, d = n.selectionEnd, h = n.value.length;
        if (n.value = o ?? "", d !== null) {
          var f = n.value.length;
          c === d && d === h && f > h ? (n.selectionStart = f, n.selectionEnd = f) : (n.selectionStart = c, n.selectionEnd = Math.min(d, f));
        }
      }
    }), (ns && n.defaultValue !== n.value || sr(e) == null && n.value) && (t(Xo(n) ? Go(n.value) : n.value), Mr !== null && r.add(Mr)), yu(() => {
      var i = e();
      if (n === document.activeElement) {
        var o = Mr;
        if (r.has(o)) return;
      }
      Xo(n) && i === Go(n.value) || n.type === "date" && !i && !n.value || i !== n.value && (n.value = i ?? "");
    });
  }
  function Xo(n) {
    var e = n.type;
    return e === "number" || e === "range";
  }
  function Go(n) {
    return n === "" ? null : +n;
  }
  const Zn = [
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
  ], yo = "normal";
  function Pi(n) {
    return Zn.find((e) => e.id === n) ?? Zn.find((e) => e.id === yo);
  }
  function Su(n) {
    const e = n.engineSpeed === 3 ? 1 : n.engineSpeed === 2 ? 0.3333333333333333 : 0.2;
    return n.ticksPerSecond * n.passes * e / (n.every ?? 1);
  }
  async function fp(n = {}) {
    var _a2, _b2, _c2, _d2, _e2, _f2;
    var e;
    (function() {
      var _a3;
      function s(U) {
        U = U.split("-")[0];
        for (var ne = U.split(".").slice(0, 3); ne.length < 3; ) ne.push("00");
        return ne = ne.map((me, Pe, Te) => me.padStart(2, "0")), ne.join("");
      }
      var l = (U) => [
        U / 1e4 | 0,
        (U / 100 | 0) % 100,
        U % 100
      ].join("."), u = 2147483647, p = typeof process < "u" && ((_a3 = process.versions) == null ? void 0 : _a3.node) ? s(process.versions.node) : u;
      if (p < 180300) throw new Error(`This emscripten-generated code requires node v${l(180300)} (detected v${l(p)})`);
      var y = typeof navigator < "u" && navigator.userAgent;
      if (y) {
        var k = y.includes("Safari/") && !y.includes("Chrome/") && y.match(/Version\/(\d+\.?\d*\.?\d*)/) ? s(y.match(/Version\/(\d+\.?\d*\.?\d*)/)[1]) : u;
        if (k < 15e4) throw new Error(`This emscripten-generated code requires Safari v${l(15e4)} (detected v${k})`);
        var A = y.match(/Firefox\/(\d+(?:\.\d+)?)/) ? parseFloat(y.match(/Firefox\/(\d+(?:\.\d+)?)/)[1]) : u;
        if (A < 79) throw new Error(`This emscripten-generated code requires Firefox v79 (detected v${A})`);
        var N = y.match(/Chrome\/(\d+(?:\.\d+)?)/) ? parseFloat(y.match(/Chrome\/(\d+(?:\.\d+)?)/)[1]) : u;
        if (N < 85) throw new Error(`This emscripten-generated code requires Chrome v85 (detected v${N})`);
      }
    })();
    var t = n, r = !!globalThis.window, i = !!globalThis.WorkerGlobalScope, o = ((_b2 = (_a2 = globalThis.process) == null ? void 0 : _a2.versions) == null ? void 0 : _b2.node) && ((_c2 = globalThis.process) == null ? void 0 : _c2.type) != "renderer", c = !r && !o && !i;
    if (o) {
      const { createRequire: s } = await Zh(async () => {
        const { createRequire: l } = await import("./CDYpnzuA.js").then((u) => u._);
        return {
          createRequire: l
        };
      }, __vite__mapDeps([0,1]), import.meta.url);
      var d = s(import.meta.url);
    }
    t.expectedDataFileDownloads || (t.expectedDataFileDownloads = 0), t.expectedDataFileDownloads++, (() => {
      var s = typeof ENVIRONMENT_IS_PTHREAD < "u" && ENVIRONMENT_IS_PTHREAD, l = typeof ENVIRONMENT_IS_WASM_WORKER < "u" && ENVIRONMENT_IS_WASM_WORKER;
      if (s || l) return;
      var u = globalThis.process && globalThis.process.versions && globalThis.process.versions.node && globalThis.process.type != "renderer";
      async function p(y) {
        typeof window == "object" ? window.encodeURIComponent(window.location.pathname.substring(0, window.location.pathname.lastIndexOf("/")) + "/") : typeof process > "u" && typeof location < "u" && encodeURIComponent(location.pathname.substring(0, location.pathname.lastIndexOf("/")) + "/");
        var k = "build/micropolisengine.data", A = "micropolisengine.data", N = t.locateFile ? t.locateFile(A, "") : A, U = y.remote_package_size;
        async function ne(ye, Ye) {
          if (u) {
            var lt = d("fs").readFileSync(ye);
            return new Uint8Array(lt).buffer;
          }
          t.dataFileDownloads || (t.dataFileDownloads = {});
          try {
            var Mt = await fetch(ye);
          } catch (jn) {
            throw new Error(`Network Error: ${ye}`, {
              e: jn
            });
          }
          if (!Mt.ok) throw new Error(`${Mt.status}: ${Mt.url}`);
          const St = [], Lt = Mt.headers, Wt = Number(Lt.get("Content-Length") || Ye);
          let rn = 0;
          t.setStatus && t.setStatus("Downloading data...");
          const En = Mt.body.getReader();
          for (; ; ) {
            var { done: Vt, value: ii } = await En.read();
            if (Vt) break;
            St.push(ii), rn += ii.length, t.dataFileDownloads[ye] = {
              loaded: rn,
              total: Wt
            };
            let jn = 0, Ms = 0;
            for (const dc of Object.values(t.dataFileDownloads)) jn += dc.loaded, Ms += dc.total;
            t.setStatus && t.setStatus(`Downloading data... (${jn}/${Ms})`);
          }
          const Di = new Uint8Array(St.map((jn) => jn.length).reduce((jn, Ms) => jn + Ms, 0));
          let uc = 0;
          for (const jn of St) Di.set(jn, uc), uc += jn.length;
          return Di.buffer;
        }
        var me, Pe = t.getPreloadedPackage && t.getPreloadedPackage(N, U);
        Pe || (me = ne(N, U));
        async function Te(ye) {
          function Ye(Lt, Wt) {
            if (!Lt) throw new Error(Wt);
          }
          ye.FS_createPath("/", "cities", true, true);
          for (var lt of y.files) {
            var Mt = lt.filename;
            ye.addRunDependency(`fp ${Mt}`);
          }
          async function St(Lt) {
            Ye(Lt, "Loading data file failed."), Ye(Lt.constructor.name === ArrayBuffer.name, "bad input to processPackageData " + Lt.constructor.name);
            var Wt = new Uint8Array(Lt);
            for (var rn of y.files) {
              var En = rn.filename, Vt = Wt.subarray(rn.start, rn.end);
              ye.FS_createDataFile(En, null, Vt, true, true, true), ye.removeRunDependency(`fp ${En}`);
            }
            ye.removeRunDependency("datafile_build/micropolisengine.data");
          }
          ye.addRunDependency("datafile_build/micropolisengine.data"), ye.preloadResults || (ye.preloadResults = {}), ye.preloadResults[k] = {
            fromCache: false
          }, Pe || (Pe = await me), St(Pe);
        }
        t.calledRun ? Te(t) : (t.preRun || (t.preRun = []), t.preRun.push(Te));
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
    var h = t.preRun.slice();
    if (!t.preRun) throw "Module.preRun should exist because file support used it; did a pre-js delete it?";
    h.forEach((s) => {
      if (t.preRun.indexOf(s) < 0) throw "All preRun tasks that exist before user pre-js code should remain after; did you replace Module or modify Module.preRun?";
    });
    var f = (s, l) => {
      throw l;
    }, b = import.meta.url, v = "";
    function g(s) {
      return t.locateFile ? t.locateFile(s, v) : v + s;
    }
    var S, T;
    if (o) {
      if (!(((_e2 = (_d2 = globalThis.process) == null ? void 0 : _d2.versions) == null ? void 0 : _e2.node) && ((_f2 = globalThis.process) == null ? void 0 : _f2.type) != "renderer")) throw new Error("not compiled for this environment (did you build to HTML and try to run it not on the web, or set ENVIRONMENT to something - like node - and run it someplace else - like on the web?)");
      var w = d("node:fs");
      b.startsWith("file:") && (v = d("node:path").dirname(d("node:url").fileURLToPath(b)) + "/"), T = (l) => {
        l = M(l) ? new URL(l) : l;
        var u = w.readFileSync(l);
        return _(Buffer.isBuffer(u)), u;
      }, S = async (l, u = true) => {
        l = M(l) ? new URL(l) : l;
        var p = w.readFileSync(l, u ? void 0 : "utf8");
        return _(u ? Buffer.isBuffer(p) : typeof p == "string"), p;
      }, process.argv.length > 1 && process.argv[1].replace(/\\/g, "/"), process.argv.slice(2), f = (l, u) => {
        throw process.exitCode = l, u;
      };
    } else if (!c) if (r || i) {
      try {
        v = new URL(".", b).href;
      } catch {
      }
      if (!(globalThis.window || globalThis.WorkerGlobalScope)) throw new Error("not compiled for this environment (did you build to HTML and try to run it not on the web, or set ENVIRONMENT to something - like node - and run it someplace else - like on the web?)");
      i && (T = (s) => {
        var l = new XMLHttpRequest();
        return l.open("GET", s, false), l.responseType = "arraybuffer", l.send(null), new Uint8Array(l.response);
      }), S = async (s) => {
        _(!M(s), "readAsync does not work with file:// URLs");
        var l = await fetch(s, {
          credentials: "same-origin"
        });
        if (l.ok) return l.arrayBuffer();
        throw new Error(l.status + " : " + l.url);
      };
    } else throw new Error("environment detection error");
    var x = console.log.bind(console), O = console.error.bind(console);
    _(!c, "shell environment detected but not enabled at build time.  Add `shell` to `-sENVIRONMENT` to enable.");
    var P;
    globalThis.WebAssembly || O("no native wasm support detected");
    var D = false;
    function _(s, l) {
      s || V("Assertion failed" + (l ? ": " + l : ""));
    }
    var M = (s) => s.startsWith("file://");
    function C() {
      var s = Wo();
      _((s & 3) == 0), s == 0 && (s += 4), J[s >> 2] = 34821223, J[s + 4 >> 2] = 2310721022, J[0] = 1668509029;
    }
    function H() {
      if (!D) {
        var s = Wo();
        s == 0 && (s += 4);
        var l = J[s >> 2], u = J[s + 4 >> 2];
        (l != 34821223 || u != 2310721022) && V(`Stack overflow! Stack cookie has been overwritten at ${Be(s)}, expected hex dwords 0x89BACDFE and 0x2135467, but received ${Be(u)} ${Be(l)}`), J[0] != 1668509029 && V("Runtime error: The application has corrupted its heap memory area (address zero)!");
      }
    }
    (() => {
      var s = new Int16Array(1), l = new Int8Array(s.buffer);
      s[0] = 25459, (l[0] !== 115 || l[1] !== 99) && V("Runtime error: expected the system to be little-endian! (Run with -sSUPPORT_BIG_ENDIAN to bypass)");
    })();
    function W(s) {
      Object.getOwnPropertyDescriptor(t, s) || Object.defineProperty(t, s, {
        configurable: true,
        set() {
          V(`Attempt to set \`Module.${s}\` after it has already been processed.  This can happen, for example, when code is injected via '--post-js' rather than '--pre-js'`);
        }
      });
    }
    function Z(s) {
      return () => _(false, `call to '${s}' via reference taken before Wasm module initialization`);
    }
    function le(s) {
      Object.getOwnPropertyDescriptor(t, s) && V(`\`Module.${s}\` was supplied but \`${s}\` not included in INCOMING_MODULE_JS_API`);
    }
    function _e(s) {
      return s === "FS_createPath" || s === "FS_createDataFile" || s === "FS_createPreloadedFile" || s === "FS_preloadFile" || s === "FS_unlink" || s === "addRunDependency" || s === "FS_createLazyFile" || s === "FS_createDevice" || s === "removeRunDependency";
    }
    function we(s) {
      Se(s);
    }
    function Se(s) {
      Object.getOwnPropertyDescriptor(t, s) || Object.defineProperty(t, s, {
        configurable: true,
        get() {
          var l = `'${s}' was not exported. add it to EXPORTED_RUNTIME_METHODS (see the Emscripten FAQ)`;
          _e(s) && (l += ". Alternatively, forcing filesystem support (-sFORCE_FILESYSTEM) can export this for you"), V(l);
        }
      });
    }
    var ze, Re, De = false;
    function ke() {
      var s = Ps.buffer;
      Ae = new Int8Array(s), Me = new Int16Array(s), je = new Uint8Array(s), t.HEAPU16 = he = new Uint16Array(s), Ie = new Int32Array(s), J = new Uint32Array(s), qe = new Float32Array(s), j = new Float64Array(s), tt = new BigInt64Array(s), Ge = new BigUint64Array(s);
    }
    _(globalThis.Int32Array && globalThis.Float64Array && Int32Array.prototype.subarray && Int32Array.prototype.set, "JS engine does not provide full typed array support");
    function We() {
      if (t.preRun) for (typeof t.preRun == "function" && (t.preRun = [
        t.preRun
      ]); t.preRun.length; ) be(t.preRun.shift());
      W("preRun"), Qe(X);
    }
    function Fe() {
      _(!De), De = true, H(), !t.noFSInit && !m.initialized && m.init(), ri.__wasm_call_ctors(), m.ignorePermissions = false;
    }
    function z() {
      if (H(), t.postRun) for (typeof t.postRun == "function" && (t.postRun = [
        t.postRun
      ]); t.postRun.length; ) it(t.postRun.shift());
      W("postRun"), Qe(nt);
    }
    function V(s) {
      var _a3;
      (_a3 = t.onAbort) == null ? void 0 : _a3.call(t, s), s = `Aborted(${s})`, O(s), D = true;
      var l = new WebAssembly.RuntimeError(s);
      throw Re == null ? void 0 : Re(l), l;
    }
    function $(s, l) {
      return (...u) => {
        _(De, `native function \`${s}\` called before runtime initialization`);
        var p = ri[s];
        return _(p, `exported native function \`${s}\` not found`), _(u.length <= l, `native function \`${s}\` called with ${u.length} args but expects ${l}`), p(...u);
      };
    }
    var se;
    function pe() {
      return t.locateFile ? g("micropolisengine.wasm") : new URL("" + new URL("../assets/micropolisengine.B441rtZA.wasm", import.meta.url).href, import.meta.url).href;
    }
    function ge(s) {
      if (s == se && P) return new Uint8Array(P);
      if (T) return T(s);
      throw "both async and sync fetching of the wasm failed";
    }
    async function Y(s) {
      if (!P) try {
        var l = await S(s);
        return new Uint8Array(l);
      } catch {
      }
      return ge(s);
    }
    async function ve(s, l) {
      try {
        var u = await Y(s), p = await WebAssembly.instantiate(u, l);
        return p;
      } catch (y) {
        O(`failed to asynchronously prepare wasm: ${y}`), M(s) && O(`warning: Loading from a file URI (${s}) is not supported in most browsers. See https://emscripten.org/docs/getting_started/FAQ.html#how-do-i-run-a-local-webserver-for-testing-why-does-my-program-stall-in-downloading-or-preparing`), V(y);
      }
    }
    async function Q(s, l, u) {
      if (!s && !o) try {
        var p = fetch(l, {
          credentials: "same-origin"
        }), y = await WebAssembly.instantiateStreaming(p, u);
        return y;
      } catch (k) {
        O(`wasm streaming compile failed: ${k}`), O("falling back to ArrayBuffer instantiation");
      }
      return ve(l, u);
    }
    function Xe() {
      var s = {
        env: lc,
        wasi_snapshot_preview1: lc
      };
      return s;
    }
    async function ee() {
      function s(A, N) {
        return ri = A.exports, Dh(ri), ke(), ri;
      }
      var l = t;
      function u(A) {
        return _(t === l, "the Module object should not be replaced during async compilation - perhaps the order of HTML elements is wrong?"), l = null, s(A.instance);
      }
      var p = Xe();
      if (t.instantiateWasm) return new Promise((A, N) => {
        try {
          t.instantiateWasm(p, (U, ne) => {
            A(s(U, ne));
          });
        } catch (U) {
          O(`Module.instantiateWasm callback failed with error: ${U}`), N(U);
        }
      });
      se ?? (se = pe());
      var y = await Q(P, se, p), k = u(y);
      return k;
    }
    class de {
      constructor(l) {
        __publicField(this, "name", "ExitStatus");
        this.message = `Program terminated with exit(${l})`, this.status = l;
      }
    }
    var Me, Ie, tt, Ae, qe, j, he, J, Ge, je, Qe = (s) => {
      for (; s.length > 0; ) s.shift()(t);
    }, nt = [], it = (s) => nt.push(s), X = [], be = (s) => X.push(s), Le = true;
    function Be(s) {
      return _(typeof s == "number", `ptrToString expects a number, got ${typeof s}`), s >>>= 0, "0x" + s.toString(16).padStart(8, "0");
    }
    var et = (s) => {
      et.shown || (et.shown = {}), et.shown[s] || (et.shown[s] = 1, o && (s = "warning: " + s), O(s));
    }, st = globalThis.TextDecoder && new TextDecoder(), ut = (s, l, u, p) => {
      var y = l + u;
      if (p) return y;
      for (; s[l] && !(l >= y); ) ++l;
      return l;
    }, vt = (s, l = 0, u, p) => {
      var y = ut(s, l, u, p);
      if (y - l > 16 && s.buffer && st) return st.decode(s.subarray(l, y));
      for (var k = ""; l < y; ) {
        var A = s[l++];
        if (!(A & 128)) {
          k += String.fromCharCode(A);
          continue;
        }
        var N = s[l++] & 63;
        if ((A & 224) == 192) {
          k += String.fromCharCode((A & 31) << 6 | N);
          continue;
        }
        var U = s[l++] & 63;
        if ((A & 240) == 224 ? A = (A & 15) << 12 | N << 6 | U : ((A & 248) != 240 && et(`Invalid UTF-8 leading byte ${Be(A)} encountered when deserializing a UTF-8 string in wasm memory to a JS string!`), A = (A & 7) << 18 | N << 12 | U << 6 | s[l++] & 63), A < 65536) k += String.fromCharCode(A);
        else {
          var ne = A - 65536;
          k += String.fromCharCode(55296 | ne >> 10, 56320 | ne & 1023);
        }
      }
      return k;
    }, yt = (s, l, u) => (_(typeof s == "number", `UTF8ToString expects a number (got ${typeof s})`), s ? vt(je, s, l, u) : ""), Je = (s, l, u, p) => V(`Assertion failed: ${yt(s)}, at: ` + [
      l ? yt(l) : "unknown filename",
      u,
      p ? yt(p) : "unknown function"
    ]);
    class dt {
      constructor(l) {
        this.excPtr = l, this.ptr = l - 24;
      }
      set_type(l) {
        J[this.ptr + 4 >> 2] = l;
      }
      get_type() {
        return J[this.ptr + 4 >> 2];
      }
      set_destructor(l) {
        J[this.ptr + 8 >> 2] = l;
      }
      get_destructor() {
        return J[this.ptr + 8 >> 2];
      }
      set_caught(l) {
        l = l ? 1 : 0, Ae[this.ptr + 12] = l;
      }
      get_caught() {
        return Ae[this.ptr + 12] != 0;
      }
      set_rethrown(l) {
        l = l ? 1 : 0, Ae[this.ptr + 13] = l;
      }
      get_rethrown() {
        return Ae[this.ptr + 13] != 0;
      }
      init(l, u) {
        this.set_adjusted_ptr(0), this.set_type(l), this.set_destructor(u);
      }
      set_adjusted_ptr(l) {
        J[this.ptr + 16 >> 2] = l;
      }
      get_adjusted_ptr() {
        return J[this.ptr + 16 >> 2];
      }
    }
    var sn = (s, l, u) => {
      var p = new dt(s);
      p.init(l, u), _(false, "Exception thrown, but exception catching is not enabled. Compile with -sNO_DISABLE_EXCEPTION_CATCHING or -sEXCEPTION_CATCHING_ALLOWED=[..] to catch.");
    }, un = () => {
      _(ft.varargs != null);
      var s = Ie[+ft.varargs >> 2];
      return ft.varargs += 4, s;
    }, yn = un, ot = {
      isAbs: (s) => s.charAt(0) === "/",
      splitPath: (s) => {
        var l = /^(\/?|)([\s\S]*?)((?:\.{1,2}|[^\/]+?|)(\.[^.\/]*|))(?:[\/]*)$/;
        return l.exec(s).slice(1);
      },
      normalizeArray: (s, l) => {
        for (var u = 0, p = s.length - 1; p >= 0; p--) {
          var y = s[p];
          y === "." ? s.splice(p, 1) : y === ".." ? (s.splice(p, 1), u++) : u && (s.splice(p, 1), u--);
        }
        if (l) for (; u; u--) s.unshift("..");
        return s;
      },
      normalize: (s) => {
        var l = ot.isAbs(s), u = s.slice(-1) === "/";
        return s = ot.normalizeArray(s.split("/").filter((p) => !!p), !l).join("/"), !s && !l && (s = "."), s && u && (s += "/"), (l ? "/" : "") + s;
      },
      dirname: (s) => {
        var l = ot.splitPath(s), u = l[0], p = l[1];
        return !u && !p ? "." : (p && (p = p.slice(0, -1)), u + p);
      },
      basename: (s) => s && s.match(/([^\/]+|\/)\/*$/)[1],
      join: (...s) => ot.normalize(s.join("/")),
      join2: (s, l) => ot.normalize(s + "/" + l)
    }, dn = () => {
      if (o) {
        var s = d("node:crypto");
        return (l) => s.randomFillSync(l);
      }
      return (l) => (crypto.getRandomValues(l), 0);
    }, nn = (s) => (nn = dn())(s), fn = {
      resolve: (...s) => {
        for (var l = "", u = false, p = s.length - 1; p >= -1 && !u; p--) {
          var y = p >= 0 ? s[p] : m.cwd();
          if (typeof y != "string") throw new TypeError("Arguments to path.resolve must be strings");
          if (!y) return "";
          l = y + "/" + l, u = ot.isAbs(y);
        }
        return l = ot.normalizeArray(l.split("/").filter((k) => !!k), !u).join("/"), (u ? "/" : "") + l || ".";
      },
      relative: (s, l) => {
        s = fn.resolve(s).slice(1), l = fn.resolve(l).slice(1);
        function u(ne) {
          for (var me = 0; me < ne.length && ne[me] === ""; me++) ;
          for (var Pe = ne.length - 1; Pe >= 0 && ne[Pe] === ""; Pe--) ;
          return me > Pe ? [] : ne.slice(me, Pe - me + 1);
        }
        for (var p = u(s.split("/")), y = u(l.split("/")), k = Math.min(p.length, y.length), A = k, N = 0; N < k; N++) if (p[N] !== y[N]) {
          A = N;
          break;
        }
        for (var U = [], N = A; N < p.length; N++) U.push("..");
        return U = U.concat(y.slice(A)), U.join("/");
      }
    }, _n = [], hn = (s) => {
      for (var l = 0, u = 0; u < s.length; ++u) {
        var p = s.charCodeAt(u);
        p <= 127 ? l++ : p <= 2047 ? l += 2 : p >= 55296 && p <= 57343 ? (l += 4, ++u) : l += 3;
      }
      return l;
    }, Ln = (s, l, u, p) => {
      if (_(typeof s == "string", `stringToUTF8Array expects a string (got ${typeof s})`), !(p > 0)) return 0;
      for (var y = u, k = u + p - 1, A = 0; A < s.length; ++A) {
        var N = s.codePointAt(A);
        if (N <= 127) {
          if (u >= k) break;
          l[u++] = N;
        } else if (N <= 2047) {
          if (u + 1 >= k) break;
          l[u++] = 192 | N >> 6, l[u++] = 128 | N & 63;
        } else if (N <= 65535) {
          if (u + 2 >= k) break;
          l[u++] = 224 | N >> 12, l[u++] = 128 | N >> 6 & 63, l[u++] = 128 | N & 63;
        } else {
          if (u + 3 >= k) break;
          N > 1114111 && et(`Invalid Unicode code point ${Be(N)} encountered when serializing a JS string to a UTF-8 string in wasm memory! (Valid unicode code points should be in range 0-0x10FFFF).`), l[u++] = 240 | N >> 18, l[u++] = 128 | N >> 12 & 63, l[u++] = 128 | N >> 6 & 63, l[u++] = 128 | N & 63, A++;
        }
      }
      return l[u] = 0, u - y;
    }, On = (s, l, u) => {
      var p = hn(s) + 1, y = new Array(p), k = Ln(s, y, 0, y.length);
      return y.length = k, y;
    }, yr = () => {
      var _a3;
      if (!_n.length) {
        var s = null;
        if (o) {
          var l = 256, u = Buffer.alloc(l), p = 0, y = process.stdin.fd;
          try {
            p = w.readSync(y, u, 0, l);
          } catch (k) {
            if (k.toString().includes("EOF")) p = 0;
            else throw k;
          }
          p > 0 && (s = u.slice(0, p).toString("utf-8"));
        } else ((_a3 = globalThis.window) == null ? void 0 : _a3.prompt) && (s = window.prompt("Input: "), s !== null && (s += `
`));
        if (!s) return null;
        _n = On(s);
      }
      return _n.shift();
    }, Sn = {
      ttys: [],
      init() {
      },
      shutdown() {
      },
      register(s, l) {
        Sn.ttys[s] = {
          input: [],
          output: [],
          ops: l
        }, m.registerDevice(s, Sn.stream_ops);
      },
      stream_ops: {
        open(s) {
          var l = Sn.ttys[s.node.rdev];
          if (!l) throw new m.ErrnoError(43);
          s.tty = l, s.seekable = false;
        },
        close(s) {
          s.tty.ops.fsync(s.tty);
        },
        fsync(s) {
          s.tty.ops.fsync(s.tty);
        },
        read(s, l, u, p, y) {
          if (!s.tty || !s.tty.ops.get_char) throw new m.ErrnoError(60);
          for (var k = 0, A = 0; A < p; A++) {
            var N;
            try {
              N = s.tty.ops.get_char(s.tty);
            } catch {
              throw new m.ErrnoError(29);
            }
            if (N === void 0 && k === 0) throw new m.ErrnoError(6);
            if (N == null) break;
            k++, l[u + A] = N;
          }
          return k && (s.node.atime = Date.now()), k;
        },
        write(s, l, u, p, y) {
          if (!s.tty || !s.tty.ops.put_char) throw new m.ErrnoError(60);
          try {
            for (var k = 0; k < p; k++) s.tty.ops.put_char(s.tty, l[u + k]);
          } catch {
            throw new m.ErrnoError(29);
          }
          return p && (s.node.mtime = s.node.ctime = Date.now()), k;
        }
      },
      default_tty_ops: {
        get_char(s) {
          return yr();
        },
        put_char(s, l) {
          l === null || l === 10 ? (x(vt(s.output)), s.output = []) : l != 0 && s.output.push(l);
        },
        fsync(s) {
          var _a3;
          ((_a3 = s.output) == null ? void 0 : _a3.length) > 0 && (x(vt(s.output)), s.output = []);
        },
        ioctl_tcgets(s) {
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
        ioctl_tcsets(s, l, u) {
          return 0;
        },
        ioctl_tiocgwinsz(s) {
          return [
            24,
            80
          ];
        }
      },
      default_tty1_ops: {
        put_char(s, l) {
          l === null || l === 10 ? (O(vt(s.output)), s.output = []) : l != 0 && s.output.push(l);
        },
        fsync(s) {
          var _a3;
          ((_a3 = s.output) == null ? void 0 : _a3.length) > 0 && (O(vt(s.output)), s.output = []);
        }
      }
    }, _t = (s) => {
      V("internal error: mmapAlloc called but `emscripten_builtin_memalign` native symbol not exported");
    }, xe = {
      ops_table: null,
      mount(s) {
        return xe.createNode(null, "/", 16895, 0);
      },
      createNode(s, l, u, p) {
        if (m.isBlkdev(u) || m.isFIFO(u)) throw new m.ErrnoError(63);
        xe.ops_table || (xe.ops_table = {
          dir: {
            node: {
              getattr: xe.node_ops.getattr,
              setattr: xe.node_ops.setattr,
              lookup: xe.node_ops.lookup,
              mknod: xe.node_ops.mknod,
              rename: xe.node_ops.rename,
              unlink: xe.node_ops.unlink,
              rmdir: xe.node_ops.rmdir,
              readdir: xe.node_ops.readdir,
              symlink: xe.node_ops.symlink
            },
            stream: {
              llseek: xe.stream_ops.llseek
            }
          },
          file: {
            node: {
              getattr: xe.node_ops.getattr,
              setattr: xe.node_ops.setattr
            },
            stream: {
              llseek: xe.stream_ops.llseek,
              read: xe.stream_ops.read,
              write: xe.stream_ops.write,
              mmap: xe.stream_ops.mmap,
              msync: xe.stream_ops.msync
            }
          },
          link: {
            node: {
              getattr: xe.node_ops.getattr,
              setattr: xe.node_ops.setattr,
              readlink: xe.node_ops.readlink
            },
            stream: {}
          },
          chrdev: {
            node: {
              getattr: xe.node_ops.getattr,
              setattr: xe.node_ops.setattr
            },
            stream: m.chrdev_stream_ops
          }
        });
        var y = m.createNode(s, l, u, p);
        return m.isDir(y.mode) ? (y.node_ops = xe.ops_table.dir.node, y.stream_ops = xe.ops_table.dir.stream, y.contents = {}) : m.isFile(y.mode) ? (y.node_ops = xe.ops_table.file.node, y.stream_ops = xe.ops_table.file.stream, y.usedBytes = 0, y.contents = xe.emptyFileContents ?? (xe.emptyFileContents = new Uint8Array(0))) : m.isLink(y.mode) ? (y.node_ops = xe.ops_table.link.node, y.stream_ops = xe.ops_table.link.stream) : m.isChrdev(y.mode) && (y.node_ops = xe.ops_table.chrdev.node, y.stream_ops = xe.ops_table.chrdev.stream), y.atime = y.mtime = y.ctime = Date.now(), s && (s.contents[l] = y, s.atime = s.mtime = s.ctime = y.atime), y;
      },
      getFileDataAsTypedArray(s) {
        return _(m.isFile(s.mode), "getFileDataAsTypedArray called on non-file"), s.contents.subarray(0, s.usedBytes);
      },
      expandFileStorage(s, l) {
        var u = s.contents.length;
        if (!(u >= l)) {
          var p = 1024 * 1024;
          l = Math.max(l, u * (u < p ? 2 : 1.125) >>> 0), u && (l = Math.max(l, 256));
          var y = xe.getFileDataAsTypedArray(s);
          s.contents = new Uint8Array(l), s.contents.set(y);
        }
      },
      resizeFileStorage(s, l) {
        if (s.usedBytes != l) {
          var u = s.contents;
          s.contents = new Uint8Array(l), s.contents.set(u.subarray(0, Math.min(l, s.usedBytes))), s.usedBytes = l;
        }
      },
      node_ops: {
        getattr(s) {
          var l = {};
          return l.dev = m.isChrdev(s.mode) ? s.id : 1, l.ino = s.id, l.mode = s.mode, l.nlink = 1, l.uid = 0, l.gid = 0, l.rdev = s.rdev, m.isDir(s.mode) ? l.size = 4096 : m.isFile(s.mode) ? l.size = s.usedBytes : m.isLink(s.mode) ? l.size = s.link.length : l.size = 0, l.atime = new Date(s.atime), l.mtime = new Date(s.mtime), l.ctime = new Date(s.ctime), l.blksize = 4096, l.blocks = Math.ceil(l.size / l.blksize), l;
        },
        setattr(s, l) {
          for (const u of [
            "mode",
            "atime",
            "mtime",
            "ctime"
          ]) l[u] != null && (s[u] = l[u]);
          l.size !== void 0 && xe.resizeFileStorage(s, l.size);
        },
        lookup(s, l) {
          throw new m.ErrnoError(44);
        },
        mknod(s, l, u, p) {
          return xe.createNode(s, l, u, p);
        },
        rename(s, l, u) {
          var p;
          try {
            p = m.lookupNode(l, u);
          } catch {
          }
          if (p) {
            if (m.isDir(s.mode)) for (var y in p.contents) throw new m.ErrnoError(55);
            m.hashRemoveNode(p);
          }
          delete s.parent.contents[s.name], l.contents[u] = s, s.name = u, l.ctime = l.mtime = s.parent.ctime = s.parent.mtime = Date.now();
        },
        unlink(s, l) {
          delete s.contents[l], s.ctime = s.mtime = Date.now();
        },
        rmdir(s, l) {
          var u = m.lookupNode(s, l);
          for (var p in u.contents) throw new m.ErrnoError(55);
          delete s.contents[l], s.ctime = s.mtime = Date.now();
        },
        readdir(s) {
          return [
            ".",
            "..",
            ...Object.keys(s.contents)
          ];
        },
        symlink(s, l, u) {
          var p = xe.createNode(s, l, 41471, 0);
          return p.link = u, p;
        },
        readlink(s) {
          if (!m.isLink(s.mode)) throw new m.ErrnoError(28);
          return s.link;
        }
      },
      stream_ops: {
        read(s, l, u, p, y) {
          var k = s.node.contents;
          if (y >= s.node.usedBytes) return 0;
          var A = Math.min(s.node.usedBytes - y, p);
          return _(A >= 0), l.set(k.subarray(y, y + A), u), A;
        },
        write(s, l, u, p, y, k) {
          if (_(l.subarray, "FS.write expects a TypedArray"), l.buffer === Ae.buffer && (k = false), !p) return 0;
          var A = s.node;
          return A.mtime = A.ctime = Date.now(), k ? (_(y === 0, "canOwn must imply no weird position inside the file"), A.contents = l.subarray(u, u + p), A.usedBytes = p) : A.usedBytes === 0 && y === 0 ? (A.contents = l.slice(u, u + p), A.usedBytes = p) : (xe.expandFileStorage(A, y + p), A.contents.set(l.subarray(u, u + p), y), A.usedBytes = Math.max(A.usedBytes, y + p)), p;
        },
        llseek(s, l, u) {
          var p = l;
          if (u === 1 ? p += s.position : u === 2 && m.isFile(s.node.mode) && (p += s.node.usedBytes), p < 0) throw new m.ErrnoError(28);
          return p;
        },
        mmap(s, l, u, p, y) {
          if (!m.isFile(s.node.mode)) throw new m.ErrnoError(43);
          var k, A, N = s.node.contents;
          if (!(y & 2) && N.buffer === Ae.buffer) A = false, k = N.byteOffset;
          else {
            if (A = true, k = _t(), !k) throw new m.ErrnoError(48);
            N && ((u > 0 || u + l < N.length) && (N.subarray ? N = N.subarray(u, u + l) : N = Array.prototype.slice.call(N, u, u + l)), Ae.set(N, k));
          }
          return {
            ptr: k,
            allocated: A
          };
        },
        msync(s, l, u, p, y) {
          return xe.stream_ops.write(s, l, 0, p, u, false), 0;
        }
      }
    }, zt = (s) => {
      if (typeof s != "string") return s;
      var l = {
        r: 0,
        "r+": 2,
        w: 577,
        "w+": 578,
        a: 1089,
        "a+": 1090
      }, u = l[s];
      if (typeof u > "u") throw new Error(`Unknown file open mode: ${s}`);
      return u;
    }, Qt = (s) => (typeof s == "string" && (s = On(s)), s.subarray || (s = new Uint8Array(s)), s), en = (s, l) => {
      var u = 0;
      return s && (u |= 365), l && (u |= 146), u;
    }, Oi = (s) => yt(oc(s)), Dn = {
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
    }, B = async (s) => {
      var l = await S(s);
      return _(l, `Loading data file "${s}" failed (no arrayBuffer).`), new Uint8Array(l);
    }, te = (...s) => m.createDataFile(...s), Ce = (s) => {
      for (var l = s; ; ) {
        if (!Ne[s]) return s;
        s = l + Math.random();
      }
    }, Ve = 0, Ke = null, Ne = {}, wt = null, Rt = (s) => {
      var _a3;
      if (Ve--, (_a3 = t.monitorRunDependencies) == null ? void 0 : _a3.call(t, Ve), _(s, "removeRunDependency requires an ID"), _(Ne[s]), delete Ne[s], Ve == 0 && (wt !== null && (clearInterval(wt), wt = null), Ke)) {
        var l = Ke;
        Ke = null, l();
      }
    }, qt = (s) => {
      var _a3, _b3;
      Ve++, (_a3 = t.monitorRunDependencies) == null ? void 0 : _a3.call(t, Ve), _(s, "addRunDependency requires an ID"), _(!Ne[s]), Ne[s] = 1, wt === null && globalThis.setInterval && (wt = setInterval(() => {
        if (D) {
          clearInterval(wt), wt = null;
          return;
        }
        var l = false;
        for (var u in Ne) l || (l = true, O("still waiting on run dependencies:")), O(`dependency: ${u}`);
        l && O("(end of list)");
      }, 1e4), (_b3 = wt.unref) == null ? void 0 : _b3.call(wt));
    }, tn = [], Un = async (s, l) => {
      typeof Browser < "u" && Browser.init();
      for (var u of tn) if (u.canHandle(l)) return _(u.handle.constructor.name === "AsyncFunction", "Filesystem plugin handlers must be async functions (See #24914)"), u.handle(s, l);
      return s;
    }, Fn = async (s, l, u, p, y, k, A, N) => {
      var U = l ? fn.resolve(ot.join2(s, l)) : s, ne = Ce(`cp ${U}`);
      qt(ne);
      try {
        var me = u;
        typeof u == "string" && (me = await B(u)), me = await Un(me, U), N == null ? void 0 : N(), k || te(s, l, me, p, y, A);
      } finally {
        Rt(ne);
      }
    }, on = (s, l, u, p, y, k, A, N, U, ne) => {
      Fn(s, l, u, p, y, N, U, ne).then(k).catch(A);
    }, m = {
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
        constructor(s) {
          super(De ? Oi(s) : "");
          __publicField(this, "name", "ErrnoError");
          this.errno = s;
          for (var l in Dn) if (Dn[l] === s) {
            this.code = l;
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
        set object(s) {
          this.node = s;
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
        set flags(s) {
          this.shared.flags = s;
        }
        get position() {
          return this.shared.position;
        }
        set position(s) {
          this.shared.position = s;
        }
      },
      FSNode: class {
        constructor(s, l, u, p) {
          __publicField(this, "node_ops", {});
          __publicField(this, "stream_ops", {});
          __publicField(this, "readMode", 365);
          __publicField(this, "writeMode", 146);
          __publicField(this, "mounted", null);
          s || (s = this), this.parent = s, this.mount = s.mount, this.id = m.nextInode++, this.name = l, this.mode = u, this.rdev = p, this.atime = this.mtime = this.ctime = Date.now();
        }
        get read() {
          return (this.mode & this.readMode) === this.readMode;
        }
        set read(s) {
          s ? this.mode |= this.readMode : this.mode &= ~this.readMode;
        }
        get write() {
          return (this.mode & this.writeMode) === this.writeMode;
        }
        set write(s) {
          s ? this.mode |= this.writeMode : this.mode &= ~this.writeMode;
        }
        get isFolder() {
          return m.isDir(this.mode);
        }
        get isDevice() {
          return m.isChrdev(this.mode);
        }
      },
      lookupPath(s, l = {}) {
        if (!s) throw new m.ErrnoError(44);
        l.follow_mount ?? (l.follow_mount = true), ot.isAbs(s) || (s = m.cwd() + "/" + s);
        e: for (var u = 0; u < 40; u++) {
          for (var p = s.split("/").filter((ne) => !!ne), y = m.root, k = "/", A = 0; A < p.length; A++) {
            var N = A === p.length - 1;
            if (N && l.parent) break;
            if (p[A] !== ".") {
              if (p[A] === "..") {
                if (k = ot.dirname(k), m.isRoot(y)) {
                  s = k + "/" + p.slice(A + 1).join("/"), u--;
                  continue e;
                } else y = y.parent;
                continue;
              }
              k = ot.join2(k, p[A]);
              try {
                y = m.lookupNode(y, p[A]);
              } catch (ne) {
                if ((ne == null ? void 0 : ne.errno) === 44 && N && l.noent_okay) return {
                  path: k
                };
                throw ne;
              }
              if (m.isMountpoint(y) && (!N || l.follow_mount) && (y = y.mounted.root), m.isLink(y.mode) && (!N || l.follow)) {
                if (!y.node_ops.readlink) throw new m.ErrnoError(52);
                var U = y.node_ops.readlink(y);
                ot.isAbs(U) || (U = ot.dirname(k) + "/" + U), s = U + "/" + p.slice(A + 1).join("/");
                continue e;
              }
            }
          }
          return {
            path: k,
            node: y
          };
        }
        throw new m.ErrnoError(32);
      },
      getPath(s) {
        for (var l; ; ) {
          if (m.isRoot(s)) {
            var u = s.mount.mountpoint;
            return l ? u[u.length - 1] !== "/" ? `${u}/${l}` : u + l : u;
          }
          l = l ? `${s.name}/${l}` : s.name, s = s.parent;
        }
      },
      hashName(s, l) {
        for (var u = 0, p = 0; p < l.length; p++) u = (u << 5) - u + l.charCodeAt(p) | 0;
        return (s + u >>> 0) % m.nameTable.length;
      },
      hashAddNode(s) {
        var l = m.hashName(s.parent.id, s.name);
        s.name_next = m.nameTable[l], m.nameTable[l] = s;
      },
      hashRemoveNode(s) {
        var l = m.hashName(s.parent.id, s.name);
        if (m.nameTable[l] === s) m.nameTable[l] = s.name_next;
        else for (var u = m.nameTable[l]; u; ) {
          if (u.name_next === s) {
            u.name_next = s.name_next;
            break;
          }
          u = u.name_next;
        }
      },
      lookupNode(s, l) {
        var u = m.mayLookup(s);
        if (u) throw new m.ErrnoError(u);
        for (var p = m.hashName(s.id, l), y = m.nameTable[p]; y; y = y.name_next) {
          var k = y.name;
          if (y.parent.id === s.id && k === l) return y;
        }
        return m.lookup(s, l);
      },
      createNode(s, l, u, p) {
        _(typeof s == "object");
        var y = new m.FSNode(s, l, u, p);
        return m.hashAddNode(y), y;
      },
      destroyNode(s) {
        m.hashRemoveNode(s);
      },
      isRoot(s) {
        return s === s.parent;
      },
      isMountpoint(s) {
        return !!s.mounted;
      },
      isFile(s) {
        return (s & 61440) === 32768;
      },
      isDir(s) {
        return (s & 61440) === 16384;
      },
      isLink(s) {
        return (s & 61440) === 40960;
      },
      isChrdev(s) {
        return (s & 61440) === 8192;
      },
      isBlkdev(s) {
        return (s & 61440) === 24576;
      },
      isFIFO(s) {
        return (s & 61440) === 4096;
      },
      isSocket(s) {
        return (s & 49152) === 49152;
      },
      flagsToPermissionString(s) {
        var l = [
          "r",
          "w",
          "rw"
        ][s & 3];
        return s & 512 && (l += "w"), l;
      },
      nodePermissions(s, l) {
        return m.ignorePermissions ? 0 : l.includes("r") && !(s.mode & 292) || l.includes("w") && !(s.mode & 146) || l.includes("x") && !(s.mode & 73) ? 2 : 0;
      },
      mayLookup(s) {
        if (!m.isDir(s.mode)) return 54;
        var l = m.nodePermissions(s, "x");
        return l || (s.node_ops.lookup ? 0 : 2);
      },
      mayCreate(s, l) {
        if (!m.isDir(s.mode)) return 54;
        try {
          var u = m.lookupNode(s, l);
          return 20;
        } catch {
        }
        return m.nodePermissions(s, "wx");
      },
      mayDelete(s, l, u) {
        var p;
        try {
          p = m.lookupNode(s, l);
        } catch (k) {
          return k.errno;
        }
        var y = m.nodePermissions(s, "wx");
        if (y) return y;
        if (u) {
          if (!m.isDir(p.mode)) return 54;
          if (m.isRoot(p) || m.getPath(p) === m.cwd()) return 10;
        } else if (m.isDir(p.mode)) return 31;
        return 0;
      },
      mayOpen(s, l) {
        if (!s) return 44;
        if (m.isLink(s.mode)) return 32;
        var u = m.flagsToPermissionString(l);
        return m.isDir(s.mode) && (u !== "r" || l & 576) ? 31 : m.nodePermissions(s, u);
      },
      checkOpExists(s, l) {
        if (!s) throw new m.ErrnoError(l);
        return s;
      },
      MAX_OPEN_FDS: 4096,
      nextfd() {
        for (var s = 0; s <= m.MAX_OPEN_FDS; s++) if (!m.streams[s]) return s;
        throw new m.ErrnoError(33);
      },
      getStreamChecked(s) {
        var l = m.getStream(s);
        if (!l) throw new m.ErrnoError(8);
        return l;
      },
      getStream: (s) => m.streams[s],
      createStream(s, l = -1) {
        return _(l >= -1), s = Object.assign(new m.FSStream(), s), l == -1 && (l = m.nextfd()), s.fd = l, m.streams[l] = s, s;
      },
      closeStream(s) {
        m.streams[s] = null;
      },
      dupStream(s, l = -1) {
        var _a3, _b3;
        var u = m.createStream(s, l);
        return (_b3 = (_a3 = u.stream_ops) == null ? void 0 : _a3.dup) == null ? void 0 : _b3.call(_a3, u), u;
      },
      doSetAttr(s, l, u) {
        var p = s == null ? void 0 : s.stream_ops.setattr, y = p ? s : l;
        p ?? (p = l.node_ops.setattr), m.checkOpExists(p, 63), p(y, u);
      },
      chrdev_stream_ops: {
        open(s) {
          var _a3, _b3;
          var l = m.getDevice(s.node.rdev);
          s.stream_ops = l.stream_ops, (_b3 = (_a3 = s.stream_ops).open) == null ? void 0 : _b3.call(_a3, s);
        },
        llseek() {
          throw new m.ErrnoError(70);
        }
      },
      major: (s) => s >> 8,
      minor: (s) => s & 255,
      makedev: (s, l) => s << 8 | l,
      registerDevice(s, l) {
        m.devices[s] = {
          stream_ops: l
        };
      },
      getDevice: (s) => m.devices[s],
      getMounts(s) {
        for (var l = [], u = [
          s
        ]; u.length; ) {
          var p = u.pop();
          l.push(p), u.push(...p.mounts);
        }
        return l;
      },
      syncfs(s, l) {
        typeof s == "function" && (l = s, s = false), m.syncFSRequests++, m.syncFSRequests > 1 && O(`warning: ${m.syncFSRequests} FS.syncfs operations in flight at once, probably just doing extra work`);
        var u = m.getMounts(m.root.mount), p = 0;
        function y(N) {
          return _(m.syncFSRequests > 0), m.syncFSRequests--, l(N);
        }
        function k(N) {
          if (N) return k.errored ? void 0 : (k.errored = true, y(N));
          ++p >= u.length && y(null);
        }
        for (var A of u) A.type.syncfs ? A.type.syncfs(A, s, k) : k(null);
      },
      mount(s, l, u) {
        if (typeof s == "string") throw s;
        var p = u === "/", y = !u, k;
        if (p && m.root) throw new m.ErrnoError(10);
        if (!p && !y) {
          var A = m.lookupPath(u, {
            follow_mount: false
          });
          if (u = A.path, k = A.node, m.isMountpoint(k)) throw new m.ErrnoError(10);
          if (!m.isDir(k.mode)) throw new m.ErrnoError(54);
        }
        var N = {
          type: s,
          opts: l,
          mountpoint: u,
          mounts: []
        }, U = s.mount(N);
        return U.mount = N, N.root = U, p ? m.root = U : k && (k.mounted = N, k.mount && k.mount.mounts.push(N)), U;
      },
      unmount(s) {
        var l = m.lookupPath(s, {
          follow_mount: false
        });
        if (!m.isMountpoint(l.node)) throw new m.ErrnoError(28);
        var u = l.node, p = u.mounted, y = m.getMounts(p);
        for (var [k, A] of Object.entries(m.nameTable)) for (; A; ) {
          var N = A.name_next;
          y.includes(A.mount) && m.destroyNode(A), A = N;
        }
        u.mounted = null;
        var U = u.mount.mounts.indexOf(p);
        _(U !== -1), u.mount.mounts.splice(U, 1);
      },
      lookup(s, l) {
        return s.node_ops.lookup(s, l);
      },
      mknod(s, l, u) {
        var p = m.lookupPath(s, {
          parent: true
        }), y = p.node, k = ot.basename(s);
        if (!k) throw new m.ErrnoError(28);
        if (k === "." || k === "..") throw new m.ErrnoError(20);
        var A = m.mayCreate(y, k);
        if (A) throw new m.ErrnoError(A);
        if (!y.node_ops.mknod) throw new m.ErrnoError(63);
        return y.node_ops.mknod(y, k, l, u);
      },
      statfs(s) {
        return m.statfsNode(m.lookupPath(s, {
          follow: true
        }).node);
      },
      statfsStream(s) {
        return m.statfsNode(s.node);
      },
      statfsNode(s) {
        var l = {
          bsize: 4096,
          frsize: 4096,
          blocks: 1e6,
          bfree: 5e5,
          bavail: 5e5,
          files: m.nextInode,
          ffree: m.nextInode - 1,
          fsid: 42,
          flags: 2,
          namelen: 255
        };
        return s.node_ops.statfs && Object.assign(l, s.node_ops.statfs(s.mount.opts.root)), l;
      },
      create(s, l = 438) {
        return l &= 4095, l |= 32768, m.mknod(s, l, 0);
      },
      mkdir(s, l = 511) {
        return l &= 1023, l |= 16384, m.mknod(s, l, 0);
      },
      mkdirTree(s, l) {
        var u = s.split("/"), p = "";
        for (var y of u) if (y) {
          (p || ot.isAbs(s)) && (p += "/"), p += y;
          try {
            m.mkdir(p, l);
          } catch (k) {
            if (k.errno != 20) throw k;
          }
        }
      },
      mkdev(s, l, u) {
        return typeof u > "u" && (u = l, l = 438), l |= 8192, m.mknod(s, l, u);
      },
      symlink(s, l) {
        if (!fn.resolve(s)) throw new m.ErrnoError(44);
        var u = m.lookupPath(l, {
          parent: true
        }), p = u.node;
        if (!p) throw new m.ErrnoError(44);
        var y = ot.basename(l), k = m.mayCreate(p, y);
        if (k) throw new m.ErrnoError(k);
        if (!p.node_ops.symlink) throw new m.ErrnoError(63);
        return p.node_ops.symlink(p, y, s);
      },
      rename(s, l) {
        var u = ot.dirname(s), p = ot.dirname(l), y = ot.basename(s), k = ot.basename(l), A, N, U;
        if (A = m.lookupPath(s, {
          parent: true
        }), N = A.node, A = m.lookupPath(l, {
          parent: true
        }), U = A.node, !N || !U) throw new m.ErrnoError(44);
        if (N.mount !== U.mount) throw new m.ErrnoError(75);
        var ne = m.lookupNode(N, y), me = fn.relative(s, p);
        if (me.charAt(0) !== ".") throw new m.ErrnoError(28);
        if (me = fn.relative(l, u), me.charAt(0) !== ".") throw new m.ErrnoError(55);
        var Pe;
        try {
          Pe = m.lookupNode(U, k);
        } catch {
        }
        if (ne !== Pe) {
          var Te = m.isDir(ne.mode), ye = m.mayDelete(N, y, Te);
          if (ye) throw new m.ErrnoError(ye);
          if (ye = Pe ? m.mayDelete(U, k, Te) : m.mayCreate(U, k), ye) throw new m.ErrnoError(ye);
          if (!N.node_ops.rename) throw new m.ErrnoError(63);
          if (m.isMountpoint(ne) || Pe && m.isMountpoint(Pe)) throw new m.ErrnoError(10);
          if (U !== N && (ye = m.nodePermissions(N, "w"), ye)) throw new m.ErrnoError(ye);
          m.hashRemoveNode(ne);
          try {
            N.node_ops.rename(ne, U, k), ne.parent = U;
          } catch (Ye) {
            throw Ye;
          } finally {
            m.hashAddNode(ne);
          }
        }
      },
      rmdir(s) {
        var l = m.lookupPath(s, {
          parent: true
        }), u = l.node, p = ot.basename(s), y = m.lookupNode(u, p), k = m.mayDelete(u, p, true);
        if (k) throw new m.ErrnoError(k);
        if (!u.node_ops.rmdir) throw new m.ErrnoError(63);
        if (m.isMountpoint(y)) throw new m.ErrnoError(10);
        u.node_ops.rmdir(u, p), m.destroyNode(y);
      },
      readdir(s) {
        var l = m.lookupPath(s, {
          follow: true
        }), u = l.node, p = m.checkOpExists(u.node_ops.readdir, 54);
        return p(u);
      },
      unlink(s) {
        var l = m.lookupPath(s, {
          parent: true
        }), u = l.node;
        if (!u) throw new m.ErrnoError(44);
        var p = ot.basename(s), y = m.lookupNode(u, p), k = m.mayDelete(u, p, false);
        if (k) throw new m.ErrnoError(k);
        if (!u.node_ops.unlink) throw new m.ErrnoError(63);
        if (m.isMountpoint(y)) throw new m.ErrnoError(10);
        u.node_ops.unlink(u, p), m.destroyNode(y);
      },
      readlink(s) {
        var l = m.lookupPath(s), u = l.node;
        if (!u) throw new m.ErrnoError(44);
        if (!u.node_ops.readlink) throw new m.ErrnoError(28);
        return u.node_ops.readlink(u);
      },
      stat(s, l) {
        var u = m.lookupPath(s, {
          follow: !l
        }), p = u.node, y = m.checkOpExists(p.node_ops.getattr, 63);
        return y(p);
      },
      fstat(s) {
        var l = m.getStreamChecked(s), u = l.node, p = l.stream_ops.getattr, y = p ? l : u;
        return p ?? (p = u.node_ops.getattr), m.checkOpExists(p, 63), p(y);
      },
      lstat(s) {
        return m.stat(s, true);
      },
      doChmod(s, l, u, p) {
        m.doSetAttr(s, l, {
          mode: u & 4095 | l.mode & -4096,
          ctime: Date.now(),
          dontFollow: p
        });
      },
      chmod(s, l, u) {
        var p;
        if (typeof s == "string") {
          var y = m.lookupPath(s, {
            follow: !u
          });
          p = y.node;
        } else p = s;
        m.doChmod(null, p, l, u);
      },
      lchmod(s, l) {
        m.chmod(s, l, true);
      },
      fchmod(s, l) {
        var u = m.getStreamChecked(s);
        m.doChmod(u, u.node, l, false);
      },
      doChown(s, l, u) {
        m.doSetAttr(s, l, {
          timestamp: Date.now(),
          dontFollow: u
        });
      },
      chown(s, l, u, p) {
        var y;
        if (typeof s == "string") {
          var k = m.lookupPath(s, {
            follow: !p
          });
          y = k.node;
        } else y = s;
        m.doChown(null, y, p);
      },
      lchown(s, l, u) {
        m.chown(s, l, u, true);
      },
      fchown(s, l, u) {
        var p = m.getStreamChecked(s);
        m.doChown(p, p.node, false);
      },
      doTruncate(s, l, u) {
        if (m.isDir(l.mode)) throw new m.ErrnoError(31);
        if (!m.isFile(l.mode)) throw new m.ErrnoError(28);
        var p = m.nodePermissions(l, "w");
        if (p) throw new m.ErrnoError(p);
        m.doSetAttr(s, l, {
          size: u,
          timestamp: Date.now()
        });
      },
      truncate(s, l) {
        if (l < 0) throw new m.ErrnoError(28);
        var u;
        if (typeof s == "string") {
          var p = m.lookupPath(s, {
            follow: true
          });
          u = p.node;
        } else u = s;
        m.doTruncate(null, u, l);
      },
      ftruncate(s, l) {
        var u = m.getStreamChecked(s);
        if (l < 0 || !(u.flags & 2097155)) throw new m.ErrnoError(28);
        m.doTruncate(u, u.node, l);
      },
      utime(s, l, u) {
        var p = m.lookupPath(s, {
          follow: true
        }), y = p.node, k = m.checkOpExists(y.node_ops.setattr, 63);
        k(y, {
          atime: l,
          mtime: u
        });
      },
      open(s, l, u = 438) {
        if (s === "") throw new m.ErrnoError(44);
        l = zt(l), l & 64 ? u = u & 4095 | 32768 : u = 0;
        var p, y;
        if (typeof s == "object") p = s;
        else {
          y = s.endsWith("/");
          var k = m.lookupPath(s, {
            follow: !(l & 131072),
            noent_okay: true
          });
          p = k.node, s = k.path;
        }
        var A = false;
        if (l & 64) if (p) {
          if (l & 128) throw new m.ErrnoError(20);
        } else {
          if (y) throw new m.ErrnoError(31);
          p = m.mknod(s, u | 511, 0), A = true;
        }
        if (!p) throw new m.ErrnoError(44);
        if (m.isChrdev(p.mode) && (l &= -513), l & 65536 && !m.isDir(p.mode)) throw new m.ErrnoError(54);
        if (!A) {
          var N = m.mayOpen(p, l);
          if (N) throw new m.ErrnoError(N);
        }
        l & 512 && !A && m.truncate(p, 0), l &= -131713;
        var U = m.createStream({
          node: p,
          path: m.getPath(p),
          flags: l,
          seekable: true,
          position: 0,
          stream_ops: p.stream_ops,
          ungotten: [],
          error: false
        });
        return U.stream_ops.open && U.stream_ops.open(U), A && m.chmod(p, u & 511), U;
      },
      close(s) {
        if (m.isClosed(s)) throw new m.ErrnoError(8);
        s.getdents && (s.getdents = null);
        try {
          s.stream_ops.close && s.stream_ops.close(s);
        } catch (l) {
          throw l;
        } finally {
          m.closeStream(s.fd);
        }
        s.fd = null;
      },
      isClosed(s) {
        return s.fd === null;
      },
      llseek(s, l, u) {
        if (m.isClosed(s)) throw new m.ErrnoError(8);
        if (!s.seekable || !s.stream_ops.llseek) throw new m.ErrnoError(70);
        if (u != 0 && u != 1 && u != 2) throw new m.ErrnoError(28);
        return s.position = s.stream_ops.llseek(s, l, u), s.ungotten = [], s.position;
      },
      read(s, l, u, p, y) {
        if (_(u >= 0), p < 0 || y < 0) throw new m.ErrnoError(28);
        if (m.isClosed(s)) throw new m.ErrnoError(8);
        if ((s.flags & 2097155) === 1) throw new m.ErrnoError(8);
        if (m.isDir(s.node.mode)) throw new m.ErrnoError(31);
        if (!s.stream_ops.read) throw new m.ErrnoError(28);
        var k = typeof y < "u";
        if (!k) y = s.position;
        else if (!s.seekable) throw new m.ErrnoError(70);
        var A = s.stream_ops.read(s, l, u, p, y);
        return k || (s.position += A), A;
      },
      write(s, l, u, p, y, k) {
        if (_(u >= 0), _(l.subarray, "FS.write expects a TypedArray"), p < 0 || y < 0) throw new m.ErrnoError(28);
        if (m.isClosed(s)) throw new m.ErrnoError(8);
        if (!(s.flags & 2097155)) throw new m.ErrnoError(8);
        if (m.isDir(s.node.mode)) throw new m.ErrnoError(31);
        if (!s.stream_ops.write) throw new m.ErrnoError(28);
        s.seekable && s.flags & 1024 && m.llseek(s, 0, 2);
        var A = typeof y < "u";
        if (!A) y = s.position;
        else if (!s.seekable) throw new m.ErrnoError(70);
        var N = s.stream_ops.write(s, l, u, p, y, k);
        return A || (s.position += N), N;
      },
      mmap(s, l, u, p, y) {
        if (p & 2 && !(y & 2) && (s.flags & 2097155) !== 2) throw new m.ErrnoError(2);
        if ((s.flags & 2097155) === 1) throw new m.ErrnoError(2);
        if (!s.stream_ops.mmap) throw new m.ErrnoError(43);
        if (!l) throw new m.ErrnoError(28);
        return s.stream_ops.mmap(s, l, u, p, y);
      },
      msync(s, l, u, p, y) {
        return _(u >= 0), s.stream_ops.msync ? s.stream_ops.msync(s, l, u, p, y) : 0;
      },
      ioctl(s, l, u) {
        if (!s.stream_ops.ioctl) throw new m.ErrnoError(59);
        return s.stream_ops.ioctl(s, l, u);
      },
      readFile(s, l = {}) {
        l.flags = l.flags || 0, l.encoding = l.encoding || "binary", l.encoding !== "utf8" && l.encoding !== "binary" && V(`Invalid encoding type "${l.encoding}"`);
        var u = m.open(s, l.flags), p = m.stat(s), y = p.size, k = new Uint8Array(y);
        return m.read(u, k, 0, y, 0), l.encoding === "utf8" && (k = vt(k)), m.close(u), k;
      },
      writeFile(s, l, u = {}) {
        u.flags = u.flags || 577;
        var p = m.open(s, u.flags, u.mode);
        l = Qt(l), m.write(p, l, 0, l.byteLength, void 0, u.canOwn), m.close(p);
      },
      cwd: () => m.currentPath,
      chdir(s) {
        var l = m.lookupPath(s, {
          follow: true
        });
        if (l.node === null) throw new m.ErrnoError(44);
        if (!m.isDir(l.node.mode)) throw new m.ErrnoError(54);
        var u = m.nodePermissions(l.node, "x");
        if (u) throw new m.ErrnoError(u);
        m.currentPath = l.path;
      },
      createDefaultDirectories() {
        m.mkdir("/tmp"), m.mkdir("/home"), m.mkdir("/home/web_user");
      },
      createDefaultDevices() {
        m.mkdir("/dev"), m.registerDevice(m.makedev(1, 3), {
          read: () => 0,
          write: (p, y, k, A, N) => A,
          llseek: () => 0
        }), m.mkdev("/dev/null", m.makedev(1, 3)), Sn.register(m.makedev(5, 0), Sn.default_tty_ops), Sn.register(m.makedev(6, 0), Sn.default_tty1_ops), m.mkdev("/dev/tty", m.makedev(5, 0)), m.mkdev("/dev/tty1", m.makedev(6, 0));
        var s = new Uint8Array(1024), l = 0, u = () => (l === 0 && (nn(s), l = s.byteLength), s[--l]);
        m.createDevice("/dev", "random", u), m.createDevice("/dev", "urandom", u), m.mkdir("/dev/shm"), m.mkdir("/dev/shm/tmp");
      },
      createSpecialDirectories() {
        m.mkdir("/proc");
        var s = m.mkdir("/proc/self");
        m.mkdir("/proc/self/fd"), m.mount({
          mount() {
            var l = m.createNode(s, "fd", 16895, 73);
            return l.stream_ops = {
              llseek: xe.stream_ops.llseek
            }, l.node_ops = {
              lookup(u, p) {
                var y = +p, k = m.getStreamChecked(y), A = {
                  parent: null,
                  mount: {
                    mountpoint: "fake"
                  },
                  node_ops: {
                    readlink: () => k.path
                  },
                  id: y + 1
                };
                return A.parent = A, A;
              },
              readdir() {
                return Array.from(m.streams.entries()).filter(([u, p]) => p).map(([u, p]) => u.toString());
              }
            }, l;
          }
        }, {}, "/proc/self/fd");
      },
      createStandardStreams(s, l, u) {
        s ? m.createDevice("/dev", "stdin", s) : m.symlink("/dev/tty", "/dev/stdin"), l ? m.createDevice("/dev", "stdout", null, l) : m.symlink("/dev/tty", "/dev/stdout"), u ? m.createDevice("/dev", "stderr", null, u) : m.symlink("/dev/tty1", "/dev/stderr");
        var p = m.open("/dev/stdin", 0), y = m.open("/dev/stdout", 1), k = m.open("/dev/stderr", 1);
        _(p.fd === 0, `invalid handle for stdin (${p.fd})`), _(y.fd === 1, `invalid handle for stdout (${y.fd})`), _(k.fd === 2, `invalid handle for stderr (${k.fd})`);
      },
      staticInit() {
        m.nameTable = new Array(4096), m.mount(xe, {}, "/"), m.createDefaultDirectories(), m.createDefaultDevices(), m.createSpecialDirectories(), m.filesystems = {
          MEMFS: xe
        };
      },
      init(s, l, u) {
        _(!m.initialized, "FS.init was previously called. If you want to initialize later with custom parameters, remove any earlier calls (note that one is automatically added to the generated code)"), m.initialized = true, s ?? (s = t.stdin), l ?? (l = t.stdout), u ?? (u = t.stderr), m.createStandardStreams(s, l, u);
      },
      quit() {
        m.initialized = false, $o(0);
        for (var s of m.streams) s && m.close(s);
      },
      findObject(s, l) {
        var u = m.analyzePath(s, l);
        return u.exists ? u.object : null;
      },
      analyzePath(s, l) {
        try {
          var u = m.lookupPath(s, {
            follow: !l
          });
          s = u.path;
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
          var u = m.lookupPath(s, {
            parent: true
          });
          p.parentExists = true, p.parentPath = u.path, p.parentObject = u.node, p.name = ot.basename(s), u = m.lookupPath(s, {
            follow: !l
          }), p.exists = true, p.path = u.path, p.object = u.node, p.name = u.node.name, p.isRoot = u.path === "/";
        } catch (y) {
          p.error = y.errno;
        }
        return p;
      },
      createPath(s, l, u, p) {
        s = typeof s == "string" ? s : m.getPath(s);
        for (var y = l.split("/").reverse(); y.length; ) {
          var k = y.pop();
          if (k) {
            var A = ot.join2(s, k);
            try {
              m.mkdir(A);
            } catch (N) {
              if (N.errno != 20) throw N;
            }
            s = A;
          }
        }
        return A;
      },
      createFile(s, l, u, p, y) {
        var k = ot.join2(typeof s == "string" ? s : m.getPath(s), l), A = en(p, y);
        return m.create(k, A);
      },
      createDataFile(s, l, u, p, y, k) {
        var A = l;
        s && (s = typeof s == "string" ? s : m.getPath(s), A = l ? ot.join2(s, l) : s);
        var N = en(p, y), U = m.create(A, N);
        if (u) {
          u = Qt(u), m.chmod(U, N | 146);
          var ne = m.open(U, 577);
          m.write(ne, u, 0, u.length, 0, k), m.close(ne), m.chmod(U, N);
        }
      },
      createDevice(s, l, u, p) {
        var _a3;
        var y = ot.join2(typeof s == "string" ? s : m.getPath(s), l), k = en(!!u, !!p);
        (_a3 = m.createDevice).major ?? (_a3.major = 64);
        var A = m.makedev(m.createDevice.major++, 0);
        return m.registerDevice(A, {
          open(N) {
            N.seekable = false;
          },
          close(N) {
            var _a4;
            ((_a4 = p == null ? void 0 : p.buffer) == null ? void 0 : _a4.length) && p(10);
          },
          read(N, U, ne, me, Pe) {
            for (var Te = 0, ye = 0; ye < me; ye++) {
              var Ye;
              try {
                Ye = u();
              } catch {
                throw new m.ErrnoError(29);
              }
              if (Ye === void 0 && Te === 0) throw new m.ErrnoError(6);
              if (Ye == null) break;
              Te++, U[ne + ye] = Ye;
            }
            return Te && (N.node.atime = Date.now()), Te;
          },
          write(N, U, ne, me, Pe) {
            for (var Te = 0; Te < me; Te++) try {
              p(U[ne + Te]);
            } catch {
              throw new m.ErrnoError(29);
            }
            return me && (N.node.mtime = N.node.ctime = Date.now()), Te;
          }
        }), m.mkdev(y, k, A);
      },
      forceLoadFile(s) {
        if (s.isDevice || s.isFolder || s.link || s.contents) return true;
        if (globalThis.XMLHttpRequest) V("Lazy loading should have been performed (contents set) in createLazyFile, but it was not. Lazy loading only works in web workers. Use --embed-file or --preload-file in emcc on the main thread.");
        else try {
          s.contents = T(s.url);
        } catch {
          throw new m.ErrnoError(29);
        }
      },
      createLazyFile(s, l, u, p, y) {
        class k {
          constructor() {
            __publicField(this, "lengthKnown", false);
            __publicField(this, "chunks", []);
          }
          get(Te) {
            if (!(Te > this.length - 1 || Te < 0)) {
              var ye = Te % this.chunkSize, Ye = Te / this.chunkSize | 0;
              return this.getter(Ye)[ye];
            }
          }
          setDataGetter(Te) {
            this.getter = Te;
          }
          cacheLength() {
            var Te = new XMLHttpRequest();
            Te.open("HEAD", u, false), Te.send(null), Te.status >= 200 && Te.status < 300 || Te.status === 304 || V("Couldn't load " + u + ". Status: " + Te.status);
            var ye = Number(Te.getResponseHeader("Content-length")), Ye, lt = (Ye = Te.getResponseHeader("Accept-Ranges")) && Ye === "bytes", Mt = (Ye = Te.getResponseHeader("Content-Encoding")) && Ye === "gzip", St = 1024 * 1024;
            lt || (St = ye);
            var Lt = (rn, En) => {
              rn > En && V("invalid range (" + rn + ", " + En + ") or no bytes requested!"), En > ye - 1 && V("only " + ye + " bytes available! programmer error!");
              var Vt = new XMLHttpRequest();
              return Vt.open("GET", u, false), ye !== St && Vt.setRequestHeader("Range", "bytes=" + rn + "-" + En), Vt.responseType = "arraybuffer", Vt.overrideMimeType && Vt.overrideMimeType("text/plain; charset=x-user-defined"), Vt.send(null), Vt.status >= 200 && Vt.status < 300 || Vt.status === 304 || V("Couldn't load " + u + ". Status: " + Vt.status), Vt.response !== void 0 ? new Uint8Array(Vt.response || []) : On(Vt.responseText || "");
            }, Wt = this;
            Wt.setDataGetter((rn) => {
              var En = rn * St, Vt = (rn + 1) * St - 1;
              return Vt = Math.min(Vt, ye - 1), typeof Wt.chunks[rn] > "u" && (Wt.chunks[rn] = Lt(En, Vt)), typeof Wt.chunks[rn] > "u" && V("doXHR failed!"), Wt.chunks[rn];
            }), (Mt || !ye) && (St = ye = 1, ye = this.getter(0).length, St = ye, x("LazyFiles on gzip forces download of the whole file when length is accessed")), this._length = ye, this._chunkSize = St, this.lengthKnown = true;
          }
          get length() {
            return this.lengthKnown || this.cacheLength(), this._length;
          }
          get chunkSize() {
            return this.lengthKnown || this.cacheLength(), this._chunkSize;
          }
        }
        if (globalThis.XMLHttpRequest) {
          i || V("Cannot do synchronous binary XHRs outside webworkers in modern browsers. Use --embed-file or --preload-file in emcc");
          var A = new k(), N = {
            isDevice: false,
            contents: A
          };
        } else var N = {
          isDevice: false,
          url: u
        };
        var U = m.createFile(s, l, N, p, y);
        N.contents ? U.contents = N.contents : N.url && (U.contents = null, U.url = N.url), Object.defineProperties(U, {
          usedBytes: {
            get: function() {
              return this.contents.length;
            }
          }
        });
        var ne = {};
        for (const [Pe, Te] of Object.entries(U.stream_ops)) ne[Pe] = (...ye) => (m.forceLoadFile(U), Te(...ye));
        function me(Pe, Te, ye, Ye, lt) {
          var Mt = Pe.node.contents;
          if (lt >= Mt.length) return 0;
          var St = Math.min(Mt.length - lt, Ye);
          if (_(St >= 0), Mt.slice) for (var Lt = 0; Lt < St; Lt++) Te[ye + Lt] = Mt[lt + Lt];
          else for (var Lt = 0; Lt < St; Lt++) Te[ye + Lt] = Mt.get(lt + Lt);
          return St;
        }
        return ne.read = (Pe, Te, ye, Ye, lt) => (m.forceLoadFile(U), me(Pe, Te, ye, Ye, lt)), ne.mmap = (Pe, Te, ye, Ye, lt) => {
          m.forceLoadFile(U);
          var Mt = _t();
          if (!Mt) throw new m.ErrnoError(48);
          return me(Pe, Ae, Mt, Te, ye), {
            ptr: Mt,
            allocated: true
          };
        }, U.stream_ops = ne, U;
      }
    }, ft = {
      calculateAt(s, l, u) {
        if (ot.isAbs(l)) return l;
        var p;
        if (s === -100) p = m.cwd();
        else {
          var y = ft.getStreamFromFD(s);
          p = y.path;
        }
        if (l.length == 0) {
          if (!u) throw new m.ErrnoError(44);
          return p;
        }
        return p + "/" + l;
      },
      writeStat(s, l) {
        J[s >> 2] = l.dev, J[s + 4 >> 2] = l.mode, J[s + 8 >> 2] = l.nlink, J[s + 12 >> 2] = l.uid, J[s + 16 >> 2] = l.gid, J[s + 20 >> 2] = l.rdev, tt[s + 24 >> 3] = BigInt(l.size), Ie[s + 32 >> 2] = 4096, Ie[s + 36 >> 2] = l.blocks;
        var u = l.atime.getTime(), p = l.mtime.getTime(), y = l.ctime.getTime();
        return tt[s + 40 >> 3] = BigInt(Math.floor(u / 1e3)), J[s + 48 >> 2] = u % 1e3 * 1e3 * 1e3, tt[s + 56 >> 3] = BigInt(Math.floor(p / 1e3)), J[s + 64 >> 2] = p % 1e3 * 1e3 * 1e3, tt[s + 72 >> 3] = BigInt(Math.floor(y / 1e3)), J[s + 80 >> 2] = y % 1e3 * 1e3 * 1e3, tt[s + 88 >> 3] = BigInt(l.ino), 0;
      },
      writeStatFs(s, l) {
        J[s + 4 >> 2] = l.bsize, J[s + 60 >> 2] = l.bsize, tt[s + 8 >> 3] = BigInt(l.blocks), tt[s + 16 >> 3] = BigInt(l.bfree), tt[s + 24 >> 3] = BigInt(l.bavail), tt[s + 32 >> 3] = BigInt(l.files), tt[s + 40 >> 3] = BigInt(l.ffree), J[s + 48 >> 2] = l.fsid, J[s + 64 >> 2] = l.flags, J[s + 56 >> 2] = l.namelen;
      },
      doMsync(s, l, u, p, y) {
        if (!m.isFile(l.node.mode)) throw new m.ErrnoError(43);
        if (p & 2) return 0;
        var k = je.slice(s, s + u);
        m.msync(l, k, y, u, p);
      },
      getStreamFromFD(s) {
        var l = m.getStreamChecked(s);
        return l;
      },
      varargs: void 0,
      getStr(s) {
        var l = yt(s);
        return l;
      }
    };
    function ar(s, l, u) {
      ft.varargs = u;
      try {
        var p = ft.getStreamFromFD(s);
        switch (l) {
          case 0: {
            var y = un();
            if (y < 0) return -28;
            for (; m.streams[y]; ) y++;
            var k;
            return k = m.dupStream(p, y), k.fd;
          }
          case 1:
          case 2:
            return 0;
          case 3:
            return p.flags;
          case 4: {
            var y = un();
            return p.flags |= y, 0;
          }
          case 12: {
            var y = yn(), A = 0;
            return Me[y + A >> 1] = 2, 0;
          }
          case 13:
          case 14:
            return 0;
        }
        return -28;
      } catch (N) {
        if (typeof m > "u" || N.name !== "ErrnoError") throw N;
        return -N.errno;
      }
    }
    function Fi(s, l, u) {
      ft.varargs = u;
      try {
        var p = ft.getStreamFromFD(s);
        switch (l) {
          case 21509:
            return p.tty ? 0 : -59;
          case 21505: {
            if (!p.tty) return -59;
            if (p.tty.ops.ioctl_tcgets) {
              var y = p.tty.ops.ioctl_tcgets(p), k = yn();
              Ie[k >> 2] = y.c_iflag || 0, Ie[k + 4 >> 2] = y.c_oflag || 0, Ie[k + 8 >> 2] = y.c_cflag || 0, Ie[k + 12 >> 2] = y.c_lflag || 0;
              for (var A = 0; A < 32; A++) Ae[k + A + 17] = y.c_cc[A] || 0;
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
              for (var k = yn(), N = Ie[k >> 2], U = Ie[k + 4 >> 2], ne = Ie[k + 8 >> 2], me = Ie[k + 12 >> 2], Pe = [], A = 0; A < 32; A++) Pe.push(Ae[k + A + 17]);
              return p.tty.ops.ioctl_tcsets(p.tty, l, {
                c_iflag: N,
                c_oflag: U,
                c_cflag: ne,
                c_lflag: me,
                c_cc: Pe
              });
            }
            return 0;
          }
          case 21519: {
            if (!p.tty) return -59;
            var k = yn();
            return Ie[k >> 2] = 0, 0;
          }
          case 21520:
            return p.tty ? -28 : -59;
          case 21537:
          case 21531: {
            var k = yn();
            return m.ioctl(p, l, k);
          }
          case 21523: {
            if (!p.tty) return -59;
            if (p.tty.ops.ioctl_tiocgwinsz) {
              var Te = p.tty.ops.ioctl_tiocgwinsz(p.tty), k = yn();
              Me[k >> 1] = Te[0], Me[k + 2 >> 1] = Te[1];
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
      } catch (ye) {
        if (typeof m > "u" || ye.name !== "ErrnoError") throw ye;
        return -ye.errno;
      }
    }
    function kn(s, l, u, p) {
      ft.varargs = p;
      try {
        l = ft.getStr(l), l = ft.calculateAt(s, l);
        var y = p ? un() : 0;
        return m.open(l, u, y).fd;
      } catch (k) {
        if (typeof m > "u" || k.name !== "ErrnoError") throw k;
        return -k.errno;
      }
    }
    var Dr = () => V("native code called abort()"), F = (s) => {
      for (var l = ""; ; ) {
        var u = je[s++];
        if (!u) return l;
        l += String.fromCharCode(u);
      }
    }, ue = {}, $e = {}, rt = {}, kt = class extends Error {
      constructor(l) {
        super(l), this.name = "BindingError";
      }
    }, Oe = (s) => {
      throw new kt(s);
    };
    function pn(s, l, u = {}) {
      var p = l.name;
      if (s || Oe(`type "${p}" must have a positive integer typeid pointer`), $e.hasOwnProperty(s)) {
        if (u.ignoreDuplicateRegistrations) return;
        Oe(`Cannot register type '${p}' twice`);
      }
      if ($e[s] = l, delete rt[s], ue.hasOwnProperty(s)) {
        var y = ue[s];
        delete ue[s], y.forEach((k) => k());
      }
    }
    function at(s, l, u = {}) {
      return pn(s, l, u);
    }
    var Ht = (s, l, u) => {
      switch (l) {
        case 1:
          return u ? (p) => Ae[p] : (p) => je[p];
        case 2:
          return u ? (p) => Me[p >> 1] : (p) => he[p >> 1];
        case 4:
          return u ? (p) => Ie[p >> 2] : (p) => J[p >> 2];
        case 8:
          return u ? (p) => tt[p >> 3] : (p) => Ge[p >> 3];
        default:
          throw new TypeError(`invalid integer width (${l}): ${s}`);
      }
    }, xt = (s) => {
      if (s === null) return "null";
      var l = typeof s;
      return l === "object" || l === "array" || l === "function" ? s.toString() : "" + s;
    }, an = (s, l, u, p) => {
      if (l < u || l > p) throw new TypeError(`Passing a number "${xt(l)}" from JS side to C/C++ side to an argument of type "${s}", which is outside the valid range [${u}, ${p}]!`);
    }, nr = (s, l, u, p, y) => {
      l = F(l);
      const k = p === 0n;
      let A = (N) => N;
      if (k) {
        const N = u * 8;
        A = (U) => BigInt.asUintN(N, U), y = A(y);
      }
      at(s, {
        name: l,
        fromWireType: A,
        toWireType: (N, U) => {
          if (typeof U == "number") U = BigInt(U);
          else if (typeof U != "bigint") throw new TypeError(`Cannot convert "${xt(U)}" to ${l}`);
          return an(l, U, p, y), U;
        },
        readValueFromPointer: Ht(l, u, !k),
        destructorFunction: null
      });
    }, He = (s, l, u, p) => {
      l = F(l), at(s, {
        name: l,
        fromWireType: function(y) {
          return !!y;
        },
        toWireType: function(y, k) {
          return k ? u : p;
        },
        readValueFromPointer: function(y) {
          return this.fromWireType(je[y]);
        },
        destructorFunction: null
      });
    }, Ue = (s) => ({
      count: s.count,
      deleteScheduled: s.deleteScheduled,
      preservePointerOnDelete: s.preservePointerOnDelete,
      ptr: s.ptr,
      ptrType: s.ptrType,
      smartPtr: s.smartPtr,
      smartPtrType: s.smartPtrType
    }), ht = (s) => {
      function l(u) {
        return u.$$.ptrType.registeredClass.name;
      }
      Oe(l(s) + " instance already deleted");
    }, mn = false, ln = (s) => {
    }, Qr = (s) => {
      s.smartPtr ? s.smartPtrType.rawDestructor(s.smartPtr) : s.ptrType.registeredClass.rawDestructor(s.ptr);
    }, Bn = (s) => {
      s.count.value -= 1;
      var l = s.count.value === 0;
      l && Qr(s);
    }, Yn = (s, l, u) => {
      if (l === u) return s;
      if (u.baseClass === void 0) return null;
      var p = Yn(s, l, u.baseClass);
      return p === null ? null : u.downcast(p);
    }, ei = {}, Ur = {}, bs = (s, l) => {
      for (l === void 0 && Oe("ptr should not be undefined"); s.baseClass; ) l = s.upcast(l), s = s.baseClass;
      return l;
    }, _s = (s, l) => (l = bs(s, l), Ur[l]), Ro = class extends Error {
      constructor(l) {
        super(l), this.name = "InternalError";
      }
    }, ti = (s) => {
      throw new Ro(s);
    }, rr = (s, l) => {
      (!l.ptrType || !l.ptr) && ti("makeClassHandle requires ptr and ptrType");
      var u = !!l.smartPtrType, p = !!l.smartPtr;
      return u !== p && ti("Both smartPtrType and smartPtr must be specified"), l.count = {
        value: 1
      }, Br(Object.create(s, {
        $$: {
          value: l,
          writable: true
        }
      }));
    };
    function Ss(s) {
      var l = this.getPointee(s);
      if (!l) return this.destructor(s), null;
      var u = _s(this.registeredClass, l);
      if (u !== void 0) {
        if (u.$$.count.value === 0) return u.$$.ptr = l, u.$$.smartPtr = s, u.clone();
        var p = u.clone();
        return this.destructor(s), p;
      }
      function y() {
        return this.isSmartPointer ? rr(this.registeredClass.instancePrototype, {
          ptrType: this.pointeeType,
          ptr: l,
          smartPtrType: this,
          smartPtr: s
        }) : rr(this.registeredClass.instancePrototype, {
          ptrType: this,
          ptr: s
        });
      }
      var k = this.registeredClass.getActualType(l), A = ei[k];
      if (!A) return y.call(this);
      var N;
      this.isConst ? N = A.constPointerType : N = A.pointerType;
      var U = Yn(l, this.registeredClass, N.registeredClass);
      return U === null ? y.call(this) : this.isSmartPointer ? rr(N.registeredClass.instancePrototype, {
        ptrType: N,
        ptr: U,
        smartPtrType: this,
        smartPtr: s
      }) : rr(N.registeredClass.instancePrototype, {
        ptrType: N,
        ptr: U
      });
    }
    var Br = (s) => globalThis.FinalizationRegistry ? (mn = new FinalizationRegistry((l) => {
      console.warn(l.leakWarning), Bn(l.$$);
    }), Br = (l) => {
      var u = l.$$, p = !!u.smartPtr;
      if (p) {
        var y = {
          $$: u
        }, k = u.ptrType.registeredClass, A = new Error(`Embind found a leaked C++ instance ${k.name} <${Be(u.ptr)}>.
We'll free it automatically in this case, but this functionality is not reliable across various environments.
Make sure to invoke .delete() manually once you're done with the instance instead.
Originally allocated`);
        "captureStackTrace" in Error && Error.captureStackTrace(A, Ss), y.leakWarning = A.stack.replace(/^Error: /, ""), mn.register(l, y, l);
      }
      return l;
    }, ln = (l) => mn.unregister(l), Br(s)) : (Br = (l) => l, s), gf = () => {
      let s = ks.prototype;
      Object.assign(s, {
        isAliasOf(u) {
          if (!(this instanceof ks) || !(u instanceof ks)) return false;
          var p = this.$$.ptrType.registeredClass, y = this.$$.ptr;
          u.$$ = u.$$;
          for (var k = u.$$.ptrType.registeredClass, A = u.$$.ptr; p.baseClass; ) y = p.upcast(y), p = p.baseClass;
          for (; k.baseClass; ) A = k.upcast(A), k = k.baseClass;
          return p === k && y === A;
        },
        clone() {
          if (this.$$.ptr || ht(this), this.$$.preservePointerOnDelete) return this.$$.count.value += 1, this;
          var u = Br(Object.create(Object.getPrototypeOf(this), {
            $$: {
              value: Ue(this.$$)
            }
          }));
          return u.$$.count.value += 1, u.$$.deleteScheduled = false, u;
        },
        delete() {
          this.$$.ptr || ht(this), this.$$.deleteScheduled && !this.$$.preservePointerOnDelete && Oe("Object already scheduled for deletion"), ln(this), Bn(this.$$), this.$$.preservePointerOnDelete || (this.$$.smartPtr = void 0, this.$$.ptr = void 0);
        },
        isDeleted() {
          return !this.$$.ptr;
        },
        deleteLater() {
          return this.$$.ptr || ht(this), this.$$.deleteScheduled && !this.$$.preservePointerOnDelete && Oe("Object already scheduled for deletion"), this.$$.deleteScheduled = true, this;
        }
      });
      const l = Symbol.dispose;
      l && (s[l] = s.delete);
    };
    function ks() {
    }
    var xs = (s, l) => Object.defineProperty(l, "name", {
      value: s
    }), ql = (s, l, u) => {
      if (s[l].overloadTable === void 0) {
        var p = s[l];
        s[l] = function(...y) {
          return s[l].overloadTable.hasOwnProperty(y.length) || Oe(`Function '${u}' called with an invalid number of arguments (${y.length}) - expects one of (${s[l].overloadTable})!`), s[l].overloadTable[y.length].apply(this, y);
        }, s[l].overloadTable = [], s[l].overloadTable[p.argCount] = p;
      }
    }, Ni = (s, l, u) => {
      t.hasOwnProperty(s) ? ((u === void 0 || t[s].overloadTable !== void 0 && t[s].overloadTable[u] !== void 0) && Oe(`Cannot register public name '${s}' twice`), ql(t, s, s), t[s].overloadTable.hasOwnProperty(u) && Oe(`Cannot register multiple overloads of a function with the same number of arguments (${u})!`), t[s].overloadTable[u] = l) : (t[s] = l, t[s].argCount = u);
    }, vf = 48, yf = 57, wf = (s) => {
      _(typeof s == "string"), s = s.replace(/[^a-zA-Z0-9_]/g, "$");
      var l = s.charCodeAt(0);
      return l >= vf && l <= yf ? `_${s}` : s;
    };
    function bf(s, l, u, p, y, k, A, N) {
      this.name = s, this.constructor = l, this.instancePrototype = u, this.rawDestructor = p, this.baseClass = y, this.getActualType = k, this.upcast = A, this.downcast = N, this.pureVirtualFunctions = [];
    }
    var Ts = (s, l, u) => {
      for (; l !== u; ) l.upcast || Oe(`Expected null or instance of ${u.name}, got an instance of ${l.name}`), s = l.upcast(s), l = l.baseClass;
      return s;
    };
    function _f(s, l) {
      if (l === null) return this.isReference && Oe(`null is not a valid ${this.name}`), 0;
      l.$$ || Oe(`Cannot pass "${xt(l)}" as a ${this.name}`), l.$$.ptr || Oe(`Cannot pass deleted object as a pointer of type ${this.name}`);
      var u = l.$$.ptrType.registeredClass, p = Ts(l.$$.ptr, u, this.registeredClass);
      return p;
    }
    function Sf(s, l) {
      var u;
      if (l === null) return this.isReference && Oe(`null is not a valid ${this.name}`), this.isSmartPointer ? (u = this.rawConstructor(), s !== null && s.push(this.rawDestructor, u), u) : 0;
      (!l || !l.$$) && Oe(`Cannot pass "${xt(l)}" as a ${this.name}`), l.$$.ptr || Oe(`Cannot pass deleted object as a pointer of type ${this.name}`), !this.isConst && l.$$.ptrType.isConst && Oe(`Cannot convert argument of type ${l.$$.smartPtrType ? l.$$.smartPtrType.name : l.$$.ptrType.name} to parameter type ${this.name}`);
      var p = l.$$.ptrType.registeredClass;
      if (u = Ts(l.$$.ptr, p, this.registeredClass), this.isSmartPointer) switch (l.$$.smartPtr === void 0 && Oe("Passing raw pointer to smart pointer is illegal"), this.sharingPolicy) {
        case 0:
          l.$$.smartPtrType === this ? u = l.$$.smartPtr : Oe(`Cannot convert argument of type ${l.$$.smartPtrType ? l.$$.smartPtrType.name : l.$$.ptrType.name} to parameter type ${this.name}`);
          break;
        case 1:
          u = l.$$.smartPtr;
          break;
        case 2:
          if (l.$$.smartPtrType === this) u = l.$$.smartPtr;
          else {
            var y = l.clone();
            u = this.rawShare(u, $n.toHandle(() => y.delete())), s !== null && s.push(this.rawDestructor, u);
          }
          break;
        default:
          Oe("Unsupported sharing policy");
      }
      return u;
    }
    function kf(s, l) {
      if (l === null) return this.isReference && Oe(`null is not a valid ${this.name}`), 0;
      l.$$ || Oe(`Cannot pass "${xt(l)}" as a ${this.name}`), l.$$.ptr || Oe(`Cannot pass deleted object as a pointer of type ${this.name}`), l.$$.ptrType.isConst && Oe(`Cannot convert argument of type ${l.$$.ptrType.name} to parameter type ${this.name}`);
      var u = l.$$.ptrType.registeredClass, p = Ts(l.$$.ptr, u, this.registeredClass);
      return p;
    }
    function Es(s) {
      return this.fromWireType(J[s >> 2]);
    }
    var xf = () => {
      Object.assign(As.prototype, {
        getPointee(s) {
          return this.rawGetPointee && (s = this.rawGetPointee(s)), s;
        },
        destructor(s) {
          var _a3;
          (_a3 = this.rawDestructor) == null ? void 0 : _a3.call(this, s);
        },
        readValueFromPointer: Es,
        fromWireType: Ss
      });
    };
    function As(s, l, u, p, y, k, A, N, U, ne, me) {
      this.name = s, this.registeredClass = l, this.isReference = u, this.isConst = p, this.isSmartPointer = y, this.pointeeType = k, this.sharingPolicy = A, this.rawGetPointee = N, this.rawConstructor = U, this.rawShare = ne, this.rawDestructor = me, !y && l.baseClass === void 0 ? p ? (this.toWireType = _f, this.destructorFunction = null) : (this.toWireType = kf, this.destructorFunction = null) : this.toWireType = Sf;
    }
    var jl = (s, l, u) => {
      t.hasOwnProperty(s) || ti("Replacing nonexistent public symbol"), t[s].overloadTable !== void 0 && u !== void 0 ? t[s].overloadTable[u] = l : (t[s] = l, t[s].argCount = u);
    }, Xl = [], Tf = (s) => {
      var l = Xl[s];
      return l || (Xl[s] = l = zo.get(s)), _(zo.get(s) == l, "JavaScript-side Wasm function table mirror is out of date!"), l;
    }, lr = (s, l, u = false) => {
      _(!u, "Async bindings are only supported with JSPI."), s = F(s);
      function p() {
        var k = Tf(l);
        return k;
      }
      var y = p();
      return typeof y != "function" && Oe(`unknown function pointer with signature ${s}: ${l}`), y;
    };
    class Ef extends Error {
    }
    var Gl = (s) => {
      var l = sc(s), u = F(l);
      return wr(l), u;
    }, ni = (s, l) => {
      var u = [], p = {};
      function y(k) {
        if (!p[k] && !$e[k]) {
          if (rt[k]) {
            rt[k].forEach(y);
            return;
          }
          u.push(k), p[k] = true;
        }
      }
      throw l.forEach(y), new Ef(`${s}: ` + u.map(Gl).join([
        ", "
      ]));
    }, cr = (s, l, u) => {
      s.forEach((N) => rt[N] = l);
      function p(N) {
        var U = u(N);
        U.length !== s.length && ti("Mismatched type converter count");
        for (var ne = 0; ne < s.length; ++ne) at(s[ne], U[ne]);
      }
      var y = new Array(l.length), k = [], A = 0;
      for (let [N, U] of l.entries()) $e.hasOwnProperty(U) ? y[N] = $e[U] : (k.push(U), ue.hasOwnProperty(U) || (ue[U] = []), ue[U].push(() => {
        y[N] = $e[U], ++A, A === k.length && p(y);
      }));
      k.length === 0 && p(y);
    }, Af = (s, l, u, p, y, k, A, N, U, ne, me, Pe, Te) => {
      me = F(me), k = lr(y, k), N && (N = lr(A, N)), ne && (ne = lr(U, ne)), Te = lr(Pe, Te);
      var ye = wf(me);
      Ni(ye, function() {
        ni(`Cannot construct ${me} due to unbound types`, [
          p
        ]);
      }), cr([
        s,
        l,
        u
      ], p ? [
        p
      ] : [], (Ye) => {
        var _a3;
        Ye = Ye[0];
        var lt, Mt;
        p ? (lt = Ye.registeredClass, Mt = lt.instancePrototype) : Mt = ks.prototype;
        var St = xs(me, function(...ii) {
          if (Object.getPrototypeOf(this) !== Lt) throw new kt(`Use 'new' to construct ${me}`);
          if (Wt.constructor_body === void 0) throw new kt(`${me} has no accessible constructor`);
          var Di = Wt.constructor_body[ii.length];
          if (Di === void 0) throw new kt(`Tried to invoke ctor of ${me} with invalid number of parameters (${ii.length}) - expected (${Object.keys(Wt.constructor_body).toString()}) parameters instead!`);
          return Di.apply(this, ii);
        }), Lt = Object.create(Mt, {
          constructor: {
            value: St
          }
        });
        St.prototype = Lt;
        var Wt = new bf(me, St, Lt, Te, lt, k, N, ne);
        Wt.baseClass && ((_a3 = Wt.baseClass).__derivedClasses ?? (_a3.__derivedClasses = []), Wt.baseClass.__derivedClasses.push(Wt));
        var rn = new As(me, Wt, true, false, false), En = new As(me + "*", Wt, false, false, false), Vt = new As(me + " const*", Wt, false, true, false);
        return ei[s] = {
          pointerType: En,
          constPointerType: Vt
        }, jl(ye, St), [
          rn,
          En,
          Vt
        ];
      });
    }, Lo = (s, l) => {
      for (var u = [], p = 0; p < s; p++) u.push(J[l + p * 4 >> 2]);
      return u;
    }, Oo = (s) => {
      for (; s.length; ) {
        var l = s.pop(), u = s.pop();
        u(l);
      }
    };
    function Kl(s) {
      for (var l = 1; l < s.length; ++l) if (s[l] !== null && s[l].destructorFunction === void 0) return true;
      return false;
    }
    function Pf(s, l, u, p, y) {
      if (s < l || s > u) {
        var k = l == u ? l : `${l} to ${u}`;
        y(`function ${p} called with ${s} arguments, expected ${k}`);
      }
    }
    function Mf(s, l, u, p) {
      var y = Kl(s), k = s.length - 2, A = [], N = [
        "fn"
      ];
      l && N.push("thisWired");
      for (var U = 0; U < k; ++U) A.push(`arg${U}`), N.push(`arg${U}Wired`);
      A = A.join(","), N = N.join(",");
      var ne = `return function (${A}) {
`;
      ne += `checkArgCount(arguments.length, minArgs, maxArgs, humanName, throwBindingError);
`, y && (ne += `var destructors = [];
`);
      var me = y ? "destructors" : "null", Pe = [
        "humanName",
        "throwBindingError",
        "invoker",
        "fn",
        "runDestructors",
        "fromRetWire",
        "toClassParamWire"
      ];
      l && (ne += `var thisWired = toClassParamWire(${me}, this);
`);
      for (var U = 0; U < k; ++U) {
        var Te = `toArg${U}Wire`;
        ne += `var arg${U}Wired = ${Te}(${me}, arg${U});
`, Pe.push(Te);
      }
      if (ne += (u || p ? "var rv = " : "") + `invoker(${N});
`, y) ne += `runDestructors(destructors);
`;
      else for (var U = l ? 1 : 2; U < s.length; ++U) {
        var ye = U === 1 ? "thisWired" : "arg" + (U - 2) + "Wired";
        s[U].destructorFunction !== null && (ne += `${ye}_dtor(${ye});
`, Pe.push(`${ye}_dtor`));
      }
      return u && (ne += `var ret = fromRetWire(rv);
return ret;
`), ne += `}
`, Pe.push("checkArgCount", "minArgs", "maxArgs"), ne = `if (arguments.length !== ${Pe.length}){ throw new Error(humanName + "Expected ${Pe.length} closure arguments " + arguments.length + " given."); }
${ne}`, new Function(Pe, ne);
    }
    function Cf(s) {
      for (var l = s.length - 2, u = s.length - 1; u >= 2 && s[u].optional; --u) l--;
      return l;
    }
    function Fo(s, l, u, p, y, k) {
      var A = l.length;
      A < 2 && Oe("argTypes array size mismatch! Must at least get return value and 'this' types!"), _(!k, "Async bindings are only supported with JSPI.");
      for (var N = l[1] !== null && u !== null, U = Kl(l), ne = !l[0].isVoid, me = A - 2, Pe = Cf(l), Te = l[0], ye = l[1], Ye = [
        s,
        Oe,
        p,
        y,
        Oo,
        Te.fromWireType.bind(Te),
        ye == null ? void 0 : ye.toWireType.bind(ye)
      ], lt = 2; lt < A; ++lt) {
        var Mt = l[lt];
        Ye.push(Mt.toWireType.bind(Mt));
      }
      if (!U) for (var lt = N ? 1 : 2; lt < l.length; ++lt) l[lt].destructorFunction !== null && Ye.push(l[lt].destructorFunction);
      Ye.push(Pf, Pe, me);
      var Lt = Mf(l, N, ne, k)(...Ye);
      return xs(s, Lt);
    }
    var If = (s, l, u, p, y, k) => {
      _(l > 0);
      var A = Lo(l, u);
      y = lr(p, y), cr([], [
        s
      ], (N) => {
        N = N[0];
        var U = `constructor ${N.name}`;
        if (N.registeredClass.constructor_body === void 0 && (N.registeredClass.constructor_body = []), N.registeredClass.constructor_body[l - 1] !== void 0) throw new kt(`Cannot register multiple constructors with identical number of parameters (${l - 1}) for class '${N.name}'! Overload resolution is currently only performed using the parameter count, not actual type info!`);
        return N.registeredClass.constructor_body[l - 1] = () => {
          ni(`Cannot construct ${N.name} due to unbound types`, A);
        }, cr([], A, (ne) => (ne.splice(1, 0, null), N.registeredClass.constructor_body[l - 1] = Fo(U, ne, null, y, k), [])), [];
      });
    }, Jl = (s) => {
      s = s.trim();
      const l = s.indexOf("(");
      return l === -1 ? s : (_(s.endsWith(")"), "Parentheses for argument names should match."), s.slice(0, l));
    }, Rf = (s, l, u, p, y, k, A, N, U, ne) => {
      var me = Lo(u, p);
      l = F(l), l = Jl(l), k = lr(y, k, U), cr([], [
        s
      ], (Pe) => {
        Pe = Pe[0];
        var Te = `${Pe.name}.${l}`;
        l.startsWith("@@") && (l = Symbol[l.substring(2)]), N && Pe.registeredClass.pureVirtualFunctions.push(l);
        function ye() {
          ni(`Cannot call ${Te} due to unbound types`, me);
        }
        var Ye = Pe.registeredClass.instancePrototype, lt = Ye[l];
        return lt === void 0 || lt.overloadTable === void 0 && lt.className !== Pe.name && lt.argCount === u - 2 ? (ye.argCount = u - 2, ye.className = Pe.name, Ye[l] = ye) : (ql(Ye, l, Te), Ye[l].overloadTable[u - 2] = ye), cr([], me, (Mt) => {
          var St = Fo(Te, Mt, Pe, k, A, U);
          return Ye[l].overloadTable === void 0 ? (St.argCount = u - 2, Ye[l] = St) : Ye[l].overloadTable[u - 2] = St, [];
        }), [];
      });
    }, Zl = (s, l, u) => (s instanceof Object || Oe(`${u} with invalid "this": ${s}`), s instanceof l.registeredClass.constructor || Oe(`${u} incompatible with "this" of type ${s.constructor.name}`), s.$$.ptr || Oe(`cannot call emscripten binding method ${u} on deleted object`), Ts(s.$$.ptr, s.$$.ptrType.registeredClass, l.registeredClass)), Lf = (s, l, u, p, y, k, A, N, U, ne) => {
      l = F(l), y = lr(p, y), cr([], [
        s
      ], (me) => {
        me = me[0];
        var Pe = `${me.name}.${l}`, Te = {
          get() {
            ni(`Cannot access ${Pe} due to unbound types`, [
              u,
              A
            ]);
          },
          enumerable: true,
          configurable: true
        };
        return U ? Te.set = () => ni(`Cannot access ${Pe} due to unbound types`, [
          u,
          A
        ]) : Te.set = (ye) => Oe(Pe + " is a read-only property"), Object.defineProperty(me.registeredClass.instancePrototype, l, Te), cr([], U ? [
          u,
          A
        ] : [
          u
        ], (ye) => {
          var Ye = ye[0], lt = {
            get() {
              var St = Zl(this, me, Pe + " getter");
              return Ye.fromWireType(y(k, St));
            },
            enumerable: true
          };
          if (U) {
            U = lr(N, U);
            var Mt = ye[1];
            lt.set = function(St) {
              var Lt = Zl(this, me, Pe + " setter"), Wt = [];
              U(ne, Lt, Mt.toWireType(Wt, St)), Oo(Wt);
            };
          }
          return Object.defineProperty(me.registeredClass.instancePrototype, l, lt), [];
        }), [];
      });
    }, Of = (s, l, u) => {
      s = F(s), cr([], [
        l
      ], (p) => (p = p[0], t[s] = p.fromWireType(u), []));
    }, Ql = [], qn = [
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
    ], No = (s) => {
      s > 9 && --qn[s + 1] === 0 && (_(qn[s] !== void 0, "Decref for unallocated handle."), qn[s], qn[s] = void 0, Ql.push(s));
    }, $n = {
      toValue: (s) => (s || Oe(`Cannot use deleted val. handle = ${s}`), _(s === 2 || qn[s] !== void 0 && s % 2 === 0, `invalid handle: ${s}`), qn[s]),
      toHandle: (s) => {
        switch (s) {
          case void 0:
            return 2;
          case null:
            return 4;
          case true:
            return 6;
          case false:
            return 8;
          default: {
            const l = Ql.pop() || qn.length;
            return qn[l] = s, qn[l + 1] = 1, l;
          }
        }
      }
    }, Ff = {
      name: "emscripten::val",
      fromWireType: (s) => {
        var l = $n.toValue(s);
        return No(s), l;
      },
      toWireType: (s, l) => $n.toHandle(l),
      readValueFromPointer: Es,
      destructorFunction: null
    }, Nf = (s) => at(s, Ff), Do = (s, l, u) => {
      switch (l) {
        case 1:
          return u ? function(p) {
            return this.fromWireType(Ae[p]);
          } : function(p) {
            return this.fromWireType(je[p]);
          };
        case 2:
          return u ? function(p) {
            return this.fromWireType(Me[p >> 1]);
          } : function(p) {
            return this.fromWireType(he[p >> 1]);
          };
        case 4:
          return u ? function(p) {
            return this.fromWireType(Ie[p >> 2]);
          } : function(p) {
            return this.fromWireType(J[p >> 2]);
          };
        default:
          throw new TypeError(`invalid integer width (${l}): ${s}`);
      }
    };
    function Df(s) {
      return s === 0 ? "object" : s === 1 ? "number" : "string";
    }
    var Uf = (s, l, u, p, y) => {
      l = F(l);
      const k = Df(y);
      switch (k) {
        case "object": {
          let ne = function() {
          };
          ne.values = {}, at(s, {
            name: l,
            constructor: ne,
            valueType: k,
            fromWireType: function(me) {
              return this.constructor.values[me];
            },
            toWireType: (me, Pe) => Pe.value,
            readValueFromPointer: Do(l, u, p),
            destructorFunction: null
          }), Ni(l, ne);
          break;
        }
        case "number": {
          var A = {};
          at(s, {
            name: l,
            keysMap: A,
            valueType: k,
            fromWireType: (ne) => ne,
            toWireType: (ne, me) => me,
            readValueFromPointer: Do(l, u, p),
            destructorFunction: null
          }), Ni(l, A), delete t[l].argCount;
          break;
        }
        case "string": {
          var N = {}, U = {}, A = {};
          at(s, {
            name: l,
            valuesMap: N,
            reverseMap: U,
            keysMap: A,
            valueType: k,
            fromWireType: function(me) {
              return this.reverseMap[me];
            },
            toWireType: function(me, Pe) {
              return this.valuesMap[Pe];
            },
            readValueFromPointer: Do(l, u, p),
            destructorFunction: null
          }), Ni(l, A), delete t[l].argCount;
          break;
        }
      }
    }, ec = (s, l) => {
      var u = $e[s];
      return u === void 0 && Oe(`${l} has unknown type ${Gl(s)}`), u;
    }, Bf = (s, l, u) => {
      var p = ec(s, "enum");
      switch (l = F(l), p.valueType) {
        case "object": {
          var y = p.constructor, k = Object.create(p.constructor.prototype, {
            value: {
              value: u
            },
            constructor: {
              value: xs(`${p.name}_${l}`, function() {
              })
            }
          });
          y.values[u] = k, y[l] = k;
          break;
        }
        case "number": {
          p.keysMap[l] = u;
          break;
        }
        case "string": {
          p.valuesMap[l] = u, p.reverseMap[u] = l, p.keysMap[l] = l;
          break;
        }
      }
    }, $f = (s, l) => {
      switch (l) {
        case 4:
          return function(u) {
            return this.fromWireType(qe[u >> 2]);
          };
        case 8:
          return function(u) {
            return this.fromWireType(j[u >> 3]);
          };
        default:
          throw new TypeError(`invalid float width (${l}): ${s}`);
      }
    }, Wf = (s, l, u) => {
      l = F(l), at(s, {
        name: l,
        fromWireType: (p) => p,
        toWireType: (p, y) => {
          if (typeof y != "number" && typeof y != "boolean") throw new TypeError(`Cannot convert ${xt(y)} to ${l}`);
          return y;
        },
        readValueFromPointer: $f(l, u),
        destructorFunction: null
      });
    }, zf = (s, l, u, p, y, k, A, N) => {
      var U = Lo(l, u);
      s = F(s), s = Jl(s), y = lr(p, y, A), Ni(s, function() {
        ni(`Cannot call ${s} due to unbound types`, U);
      }, l - 1), cr([], U, (ne) => {
        var me = [
          ne[0],
          null
        ].concat(ne.slice(1));
        return jl(s, Fo(s, me, null, y, k, A), l - 1), [];
      });
    }, Hf = (s, l, u, p, y) => {
      l = F(l);
      const k = p === 0;
      let A = (U) => U;
      if (k) {
        var N = 32 - 8 * u;
        A = (U) => U << N >>> N, y = A(y);
      }
      at(s, {
        name: l,
        fromWireType: A,
        toWireType: (U, ne) => {
          if (typeof ne != "number" && typeof ne != "boolean") throw new TypeError(`Cannot convert "${xt(ne)}" to ${l}`);
          return an(l, ne, p, y), ne;
        },
        readValueFromPointer: Ht(l, u, p !== 0),
        destructorFunction: null
      });
    }, Vf = (s, l, u) => {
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
      ], y = p[l];
      function k(A) {
        var N = J[A >> 2], U = J[A + 4 >> 2];
        return new y(Ae.buffer, U, N);
      }
      u = F(u), at(s, {
        name: u,
        fromWireType: k,
        readValueFromPointer: k
      }, {
        ignoreDuplicateRegistrations: true
      });
    }, Yf = (s, l, u) => (_(typeof u == "number", "stringToUTF8(str, outPtr, maxBytesToWrite) is missing the third parameter that specifies the length of the output buffer!"), Ln(s, je, l, u)), qf = (s, l) => {
      l = F(l), at(s, {
        name: l,
        fromWireType(u) {
          var p = J[u >> 2], y = u + 4, k;
          return k = yt(y, p, true), wr(u), k;
        },
        toWireType(u, p) {
          p instanceof ArrayBuffer && (p = new Uint8Array(p));
          var y, k = typeof p == "string";
          k || ArrayBuffer.isView(p) && p.BYTES_PER_ELEMENT == 1 || Oe("Cannot pass non-string to std::string"), k ? y = hn(p) : y = p.length;
          var A = Bo(4 + y + 1), N = A + 4;
          return J[A >> 2] = y, k ? Yf(p, N, y + 1) : je.set(p, N), u !== null && u.push(wr, A), A;
        },
        readValueFromPointer: Es,
        destructorFunction(u) {
          wr(u);
        }
      });
    }, tc = globalThis.TextDecoder ? new TextDecoder("utf-16le") : void 0, jf = (s, l, u) => {
      _(s % 2 == 0, "Pointer passed to UTF16ToString must be aligned to two bytes!");
      var p = s >> 1, y = ut(he, p, l / 2, u);
      if (y - p > 16 && tc) return tc.decode(he.subarray(p, y));
      for (var k = "", A = p; A < y; ++A) {
        var N = he[A];
        k += String.fromCharCode(N);
      }
      return k;
    }, Xf = (s, l, u) => {
      if (_(l % 2 == 0, "Pointer passed to stringToUTF16 must be aligned to two bytes!"), _(typeof u == "number", "stringToUTF16(str, outPtr, maxBytesToWrite) is missing the third parameter that specifies the length of the output buffer!"), u ?? (u = 2147483647), u < 2) return 0;
      u -= 2;
      for (var p = l, y = u < s.length * 2 ? u / 2 : s.length, k = 0; k < y; ++k) {
        var A = s.charCodeAt(k);
        Me[l >> 1] = A, l += 2;
      }
      return Me[l >> 1] = 0, l - p;
    }, Gf = (s) => s.length * 2, Kf = (s, l, u) => {
      _(s % 4 == 0, "Pointer passed to UTF32ToString must be aligned to four bytes!");
      for (var p = "", y = s >> 2, k = 0; !(k >= l / 4); k++) {
        var A = J[y + k];
        if (!A && !u) break;
        p += String.fromCodePoint(A);
      }
      return p;
    }, Jf = (s, l, u) => {
      if (_(l % 4 == 0, "Pointer passed to stringToUTF32 must be aligned to four bytes!"), _(typeof u == "number", "stringToUTF32(str, outPtr, maxBytesToWrite) is missing the third parameter that specifies the length of the output buffer!"), u ?? (u = 2147483647), u < 4) return 0;
      for (var p = l, y = p + u - 4, k = 0; k < s.length; ++k) {
        var A = s.codePointAt(k);
        if (A > 65535 && k++, Ie[l >> 2] = A, l += 4, l + 4 > y) break;
      }
      return Ie[l >> 2] = 0, l - p;
    }, Zf = (s) => {
      for (var l = 0, u = 0; u < s.length; ++u) {
        var p = s.codePointAt(u);
        p > 65535 && u++, l += 4;
      }
      return l;
    }, Qf = (s, l, u) => {
      u = F(u);
      var p, y, k;
      l === 2 ? (p = jf, y = Xf, k = Gf) : (_(l === 4, "only 2-byte and 4-byte strings are currently supported"), p = Kf, y = Jf, k = Zf), at(s, {
        name: u,
        fromWireType: (A) => {
          var N = J[A >> 2], U = p(A + 4, N * l, true);
          return wr(A), U;
        },
        toWireType: (A, N) => {
          typeof N != "string" && Oe(`Cannot pass non-string to C++ string type ${u}`);
          var U = k(N), ne = Bo(4 + U + l);
          return J[ne >> 2] = U / l, y(N, ne + 4, U + l), A !== null && A.push(wr, ne), ne;
        },
        readValueFromPointer: Es,
        destructorFunction(A) {
          wr(A);
        }
      });
    }, eh = (s, l) => {
      l = F(l), at(s, {
        isVoid: true,
        name: l,
        fromWireType: () => {
        },
        toWireType: (u, p) => {
        }
      });
    }, Uo = [], th = (s) => {
      var l = Uo.length;
      return Uo.push(s), l;
    }, nh = (s, l) => {
      for (var u = new Array(s), p = 0; p < s; ++p) u[p] = ec(J[l + p * 4 >> 2], `parameter ${p}`);
      return u;
    }, rh = (s, l, u) => {
      var p = [], y = s(p, u);
      return p.length && (J[l >> 2] = $n.toHandle(p)), y;
    }, ih = {}, nc = (s) => {
      var l = ih[s];
      return l === void 0 ? F(s) : l;
    }, sh = (s, l, u) => {
      var p = 8, [y, ...k] = nh(s, l), A = y.toWireType.bind(y), N = k.map((ye) => ye.readValueFromPointer.bind(ye));
      s--;
      var U = {
        toValue: $n.toValue
      }, ne = N.map((ye, Ye) => {
        var lt = `argFromPtr${Ye}`;
        return U[lt] = ye, `${lt}(args${Ye ? "+" + Ye * p : ""})`;
      }), me;
      switch (u) {
        case 0:
          me = "toValue(handle)";
          break;
        case 2:
          me = "new (toValue(handle))";
          break;
        case 3:
          me = "";
          break;
        case 1:
          U.getStringOrSymbol = nc, me = "toValue(handle)[getStringOrSymbol(methodName)]";
          break;
      }
      me += `(${ne})`, y.isVoid || (U.toReturnWire = A, U.emval_returnValue = rh, me = `return emval_returnValue(toReturnWire, destructorsRef, ${me})`), me = `return function (handle, methodName, destructorsRef, args) {
${me}
}`;
      var Pe = new Function(Object.keys(U), me)(...Object.values(U)), Te = `methodCaller<(${k.map((ye) => ye.name)}) => ${y.name}>`;
      return th(xs(Te, Pe));
    }, oh = (s) => {
      s > 9 && (qn[s + 1] += 1);
    }, ah = (s, l, u, p, y) => Uo[s](l, u, p, y), lh = () => $n.toHandle([]), ch = (s) => $n.toHandle(nc(s)), uh = () => $n.toHandle({}), dh = (s) => {
      var l = $n.toValue(s);
      Oo(l), No(s);
    }, fh = (s, l, u) => {
      s = $n.toValue(s), l = $n.toValue(l), u = $n.toValue(u), s[l] = u;
    }, hh = () => Date.now(), ph = () => 2147483648, mh = (s, l) => (_(l, "alignment argument is required"), Math.ceil(s / l) * l), gh = (s) => {
      var l = Ps.buffer.byteLength, u = (s - l + 65535) / 65536 | 0;
      try {
        return Ps.grow(u), ke(), 1;
      } catch (p) {
        O(`growMemory: Attempted to grow heap from ${l} bytes to ${s} bytes, but got error: ${p}`);
      }
    }, vh = (s) => {
      var l = je.length;
      s >>>= 0, _(s > l);
      var u = ph();
      if (s > u) return O(`Cannot enlarge memory, requested ${s} bytes, but the limit is ${u} bytes!`), false;
      for (var p = 1; p <= 4; p *= 2) {
        var y = l * (1 + 0.2 / p);
        y = Math.min(y, s + 100663296);
        var k = Math.min(u, mh(Math.max(s, y), 65536)), A = gh(k);
        if (A) return true;
      }
      return O(`Failed to grow the heap from ${l} bytes to ${k} bytes, not enough memory!`), false;
    }, rc = 0, ic = () => Le || rc > 0, yh = (s) => {
      var _a3;
      ic() || ((_a3 = t.onExit) == null ? void 0 : _a3.call(t, s), D = true), f(s, new de(s));
    }, wh = (s, l) => {
      if (Bh(), ic() && !l) {
        var u = `program exited (with status: ${s}), but keepRuntimeAlive() is set (counter=${rc}) due to an async operation, so halting execution but not exiting the runtime or preventing further async execution (you can use emscripten_force_exit, if you want to force a true shutdown)`;
        Re == null ? void 0 : Re(u), O(u);
      }
      yh(s);
    }, bh = wh;
    function _h(s) {
      try {
        var l = ft.getStreamFromFD(s);
        return m.close(l), 0;
      } catch (u) {
        if (typeof m > "u" || u.name !== "ErrnoError") throw u;
        return u.errno;
      }
    }
    var Sh = (s, l, u, p) => {
      for (var y = 0, k = 0; k < u; k++) {
        var A = J[l >> 2], N = J[l + 4 >> 2];
        l += 8;
        var U = m.read(s, Ae, A, N, p);
        if (U < 0) return -1;
        if (y += U, U < N) break;
      }
      return y;
    };
    function kh(s, l, u, p) {
      try {
        var y = ft.getStreamFromFD(s), k = Sh(y, l, u);
        return J[p >> 2] = k, 0;
      } catch (A) {
        if (typeof m > "u" || A.name !== "ErrnoError") throw A;
        return A.errno;
      }
    }
    var xh = 9007199254740992, Th = -9007199254740992, Eh = (s) => s < Th || s > xh ? NaN : Number(s);
    function Ah(s, l, u, p) {
      l = Eh(l);
      try {
        if (isNaN(l)) return 61;
        var y = ft.getStreamFromFD(s);
        return m.llseek(y, l, u), tt[p >> 3] = BigInt(y.position), y.getdents && l === 0 && u === 0 && (y.getdents = null), 0;
      } catch (k) {
        if (typeof m > "u" || k.name !== "ErrnoError") throw k;
        return k.errno;
      }
    }
    var Ph = (s, l, u, p) => {
      for (var y = 0, k = 0; k < u; k++) {
        var A = J[l >> 2], N = J[l + 4 >> 2];
        l += 8;
        var U = m.write(s, Ae, A, N, p);
        if (U < 0) return -1;
        if (y += U, U < N) break;
      }
      return y;
    };
    function Mh(s, l, u, p) {
      try {
        var y = ft.getStreamFromFD(s), k = Ph(y, l, u);
        return J[p >> 2] = k, 0;
      } catch (A) {
        if (typeof m > "u" || A.name !== "ErrnoError") throw A;
        return A.errno;
      }
    }
    var Ch = (...s) => m.createPath(...s), Ih = (...s) => m.unlink(...s), Rh = (...s) => m.createLazyFile(...s), Lh = (...s) => m.createDevice(...s);
    m.createPreloadedFile = on, m.preloadFile = Fn, m.staticInit(), gf(), xf(), _(qn.length === 5 * 2);
    {
      if (t.noExitRuntime && (Le = t.noExitRuntime), t.preloadPlugins && (tn = t.preloadPlugins), t.print && (x = t.print), t.printErr && (O = t.printErr), t.wasmBinary && (P = t.wasmBinary), Nh(), t.arguments && t.arguments, t.thisProgram && t.thisProgram, _(typeof t.memoryInitializerPrefixURL > "u", "Module.memoryInitializerPrefixURL option was removed, use Module.locateFile instead"), _(typeof t.pthreadMainPrefixURL > "u", "Module.pthreadMainPrefixURL option was removed, use Module.locateFile instead"), _(typeof t.cdInitializerPrefixURL > "u", "Module.cdInitializerPrefixURL option was removed, use Module.locateFile instead"), _(typeof t.filePackagePrefixURL > "u", "Module.filePackagePrefixURL option was removed, use Module.locateFile instead"), _(typeof t.read > "u", "Module.read option was removed"), _(typeof t.readAsync > "u", "Module.readAsync option was removed (modify readAsync in JS)"), _(typeof t.readBinary > "u", "Module.readBinary option was removed (modify readBinary in JS)"), _(typeof t.setWindowTitle > "u", "Module.setWindowTitle option was removed (modify emscripten_set_window_title in JS)"), _(typeof t.TOTAL_MEMORY > "u", "Module.TOTAL_MEMORY has been renamed Module.INITIAL_MEMORY"), _(typeof t.ENVIRONMENT > "u", "Module.ENVIRONMENT has been deprecated. To force the environment, use the ENVIRONMENT compile-time option (for example, -sENVIRONMENT=web or -sENVIRONMENT=node)"), _(typeof t.STACK_SIZE > "u", "STACK_SIZE can no longer be set at runtime.  Use -sSTACK_SIZE at link time"), _(typeof t.wasmMemory > "u", "Use of `wasmMemory` detected.  Use -sIMPORTED_MEMORY to define wasmMemory externally"), _(typeof t.INITIAL_MEMORY > "u", "Detected runtime INITIAL_MEMORY setting.  Use -sIMPORTED_MEMORY to define wasmMemory dynamically"), t.preInit) for (typeof t.preInit == "function" && (t.preInit = [
        t.preInit
      ]); t.preInit.length > 0; ) t.preInit.shift()();
      W("preInit");
    }
    t.addRunDependency = qt, t.removeRunDependency = Rt, t.FS_preloadFile = Fn, t.FS_unlink = Ih, t.FS_createPath = Ch, t.FS_createDevice = Lh, t.FS = m, t.FS_createDataFile = te, t.FS_createLazyFile = Rh;
    var Oh = [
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
    Oh.forEach(we);
    var Fh = [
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
    Fh.forEach(Se);
    function Nh() {
      le("fetchSettings"), le("logReadFiles"), le("loadSplitModule"), le("onMalloc"), le("onRealloc"), le("onFree"), le("onSbrkGrow");
    }
    var sc = Z("___getTypeName"), Bo = Z("_malloc"), wr = Z("_free"), $o = Z("_fflush"), Wo = Z("_emscripten_stack_get_end"), oc = Z("_strerror"), ac = Z("_emscripten_stack_init"), Ps = Z("wasmMemory"), zo = Z("wasmTable");
    function Dh(s) {
      _(typeof s.__getTypeName < "u", "missing Wasm export: __getTypeName"), _(typeof s.malloc < "u", "missing Wasm export: malloc"), _(typeof s.free < "u", "missing Wasm export: free"), _(typeof s.fflush < "u", "missing Wasm export: fflush"), _(typeof s.emscripten_stack_get_end < "u", "missing Wasm export: emscripten_stack_get_end"), _(typeof s.emscripten_stack_get_base < "u", "missing Wasm export: emscripten_stack_get_base"), _(typeof s.strerror < "u", "missing Wasm export: strerror"), _(typeof s.emscripten_stack_init < "u", "missing Wasm export: emscripten_stack_init"), _(typeof s.emscripten_stack_get_free < "u", "missing Wasm export: emscripten_stack_get_free"), _(typeof s._emscripten_stack_restore < "u", "missing Wasm export: _emscripten_stack_restore"), _(typeof s._emscripten_stack_alloc < "u", "missing Wasm export: _emscripten_stack_alloc"), _(typeof s.emscripten_stack_get_current < "u", "missing Wasm export: emscripten_stack_get_current"), _(typeof s.memory < "u", "missing Wasm export: memory"), _(typeof s.__indirect_function_table < "u", "missing Wasm export: __indirect_function_table"), sc = $("__getTypeName", 1), Bo = $("malloc", 1), wr = $("free", 1), $o = $("fflush", 1), Wo = s.emscripten_stack_get_end, s.emscripten_stack_get_base, oc = $("strerror", 1), ac = s.emscripten_stack_init, s.emscripten_stack_get_free, s._emscripten_stack_restore, s._emscripten_stack_alloc, s.emscripten_stack_get_current, Ps = t.wasmMemory = s.memory, zo = s.__indirect_function_table;
    }
    var lc = {
      __assert_fail: Je,
      __cxa_throw: sn,
      __syscall_fcntl64: ar,
      __syscall_ioctl: Fi,
      __syscall_openat: kn,
      _abort_js: Dr,
      _embind_register_bigint: nr,
      _embind_register_bool: He,
      _embind_register_class: Af,
      _embind_register_class_constructor: If,
      _embind_register_class_function: Rf,
      _embind_register_class_property: Lf,
      _embind_register_constant: Of,
      _embind_register_emval: Nf,
      _embind_register_enum: Uf,
      _embind_register_enum_value: Bf,
      _embind_register_float: Wf,
      _embind_register_function: zf,
      _embind_register_integer: Hf,
      _embind_register_memory_view: Vf,
      _embind_register_std_string: qf,
      _embind_register_std_wstring: Qf,
      _embind_register_void: eh,
      _emval_create_invoker: sh,
      _emval_decref: No,
      _emval_incref: oh,
      _emval_invoke: ah,
      _emval_new_array: lh,
      _emval_new_cstring: ch,
      _emval_new_object: uh,
      _emval_run_destructors: dh,
      _emval_set_property: fh,
      emscripten_date_now: hh,
      emscripten_resize_heap: vh,
      exit: bh,
      fd_close: _h,
      fd_read: kh,
      fd_seek: Ah,
      fd_write: Mh
    }, cc;
    function Uh() {
      ac(), C();
    }
    function Ho() {
      if (Ve > 0) {
        Ke = Ho;
        return;
      }
      if (Uh(), We(), Ve > 0) {
        Ke = Ho;
        return;
      }
      function s() {
        var _a3;
        _(!cc), cc = true, t.calledRun = true, !D && (Fe(), ze == null ? void 0 : ze(t), (_a3 = t.onRuntimeInitialized) == null ? void 0 : _a3.call(t), W("onRuntimeInitialized"), _(!t._main, 'compiled without a main, but one is present. if you added it from JS, use Module["onRuntimeInitialized"]'), z());
      }
      t.setStatus ? (t.setStatus("Running..."), setTimeout(() => {
        setTimeout(() => t.setStatus(""), 1), s();
      }, 1)) : s(), H();
    }
    function Bh() {
      var _a3;
      var s = x, l = O, u = false;
      x = O = (U) => {
        u = true;
      };
      try {
        $o(0);
        for (var p of [
          "stdout",
          "stderr"
        ]) {
          var y = m.analyzePath("/dev/" + p);
          if (!y) return;
          var k = y.object, A = k.rdev, N = Sn.ttys[A];
          ((_a3 = N == null ? void 0 : N.output) == null ? void 0 : _a3.length) && (u = true);
        }
      } catch {
      }
      x = s, O = l, u && et("stdio streams had content in them that was not flushed. you should set EXIT_RUNTIME to 1 (see the Emscripten FAQ), or make sure to emit a newline when you printf etc.");
    }
    var ri;
    ri = await ee(), Ho(), De ? e = t : e = new Promise((s, l) => {
      ze = s, Re = l;
    });
    for (const s of Object.keys(t)) s in n || Object.defineProperty(n, s, {
      configurable: true,
      get() {
        V(`Access to module property ('${s}') is no longer possible via the module constructor argument; Instead, use the result of the module constructor.`);
      }
    });
    return e;
  }
  let Is = null;
  function hp() {
    return Is || (Is = fp({
      print: (n) => console.log("micropolisengine:", n),
      printErr: (n) => console.error("micropolisengine: ERROR:", n),
      setStatus: (n) => console.log("micropolisengine: status:", n),
      locateFile: (n) => n.startsWith("/") ? n : `/${n}`,
      onRuntimeInitialized: () => console.log("micropolisengine: runtime initialized")
    }), Is);
  }
  function ku(n) {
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
  function pc(n, e) {
    const t = ku(n);
    if (!t) return null;
    const r = e.getMapAddress() / 2, i = r + e.getMapSize() / 2, o = t.subarray(r, i), c = e.getMopAddress() / 2, d = c + e.getMopSize() / 2, h = t.subarray(c, d);
    return {
      mapData: o,
      mopData: h
    };
  }
  let ur = null, An = null;
  const Ko = "__MICROPOLIS_SINGLETON__";
  function ul() {
    const n = globalThis;
    return n[Ko] || (n[Ko] = {
      simulator: null,
      engine: null,
      viewCount: 0
    }), n[Ko];
  }
  async function pp() {
    const n = ul();
    return n.engine ? (ur = n.engine, ur) : ur ? (n.engine = ur, ur) : (ur = await hp(), n.engine = ur, ur);
  }
  class mp {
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
      __publicField(this, "speed", Pi(yo));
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
      if (this.disposed = false, this.micropolisengine = await pp(), this.micropolisengine === null) {
        console.warn("MicropolisSimulator: error loading engine module.");
        return;
      }
      if (this.micropolis = new ur.Micropolis(), this.micropolis === null) {
        console.warn("MicropolisSimulator: error creating Micropolis instance.");
        return;
      }
      e ? (this.callback = new this.micropolisengine.JSCallback(e), this.micropolis.setCallback(this.callback, this)) : this.callback = null, this.render = t || (() => {
      });
      const r = pc(this.micropolisengine, this.micropolis);
      r ? (this.mapData = r.mapData, this.mopData = r.mopData) : console.warn("MicropolisSimulator: HEAPU16 view unavailable; mapData/mopData left null"), this.micropolis.init(), this.isInitialized = true;
    }
    syncMapViews() {
      if (!this.micropolisengine || !this.micropolis) return false;
      const e = pc(this.micropolisengine, this.micropolis);
      return e ? (this.mapData = e.mapData, this.mopData = e.mopData, true) : false;
    }
    fillMopTiles(e) {
      if (this.mopData) for (let t = 0; t < this.mopData.length; t++) this.mopData[t] = e;
    }
    rotateMapTiles(e) {
      if (!this.mapData || !this.micropolisengine) return;
      const t = 1023, r = this.micropolisengine.WORLD_W * this.micropolisengine.WORLD_H;
      for (let i = 0; i < this.mapData.length; i++) {
        let o = this.mapData[i], c = o & t;
        c += e + 10 * r, c %= r, o = o & ~t | c & t, this.mapData[i] = o;
      }
    }
    tick() {
      var _a2, _b2, _c2;
      if (!this.disposed) if (this.ticks % (((_a2 = this.speed) == null ? void 0 : _a2.every) ?? 1) === 0 && ((_b2 = this.micropolis) == null ? void 0 : _b2.simTick()), this.ticks += 1, (_c2 = this.micropolis) == null ? void 0 : _c2.animateTiles(), this.renderCallbacks.size > 0) for (const e of this.renderCallbacks) try {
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
  async function gp(n, e) {
    const t = ul();
    if (t.simulator && (An = t.simulator), An ? An.registerRenderCallback(e || (() => {
    })) : (An = new mp(), await An.initialize(n, e), An.registerRenderCallback(e || (() => {
    })), An.loadDefaultCityOnce(), An.micropolis.enableDisasters = true, An.setSpeed(An.speed), An.setPaused(false), t.simulator = An), t.viewCount = (t.viewCount || 0) + 1, t.viewCount === 1) try {
      An.setPaused(false);
    } catch {
    }
    return An;
  }
  function vp(n) {
    const e = ul();
    if (e.simulator && (n && e.simulator.unregisterRenderCallback(n), e.viewCount = Math.max(0, (e.viewCount || 0) - 1), e.viewCount, e.viewCount === 0)) try {
      e.simulator.setPaused(true);
    } catch {
    }
  }
  const yp = {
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
  function rs(n) {
    return n < 0 ? "" : yp[n] ?? `City message #${n}`;
  }
  const xu = /* @__PURE__ */ new Set([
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
  ]), wp = /* @__PURE__ */ new Set([
    20,
    23,
    41,
    42
  ]), Jn = [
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
  ], Tu = "micropolis-tile-set";
  function bp() {
    var _a2;
    try {
      const n = Number((_a2 = globalThis.localStorage) == null ? void 0 : _a2.getItem(Tu));
      return Number.isInteger(n) && n >= 0 && n < Jn.length ? n : 0;
    } catch {
      return 0;
    }
  }
  function dl(n) {
    var _a2;
    try {
      (_a2 = globalThis.localStorage) == null ? void 0 : _a2.setItem(Tu, String(n));
    } catch {
    }
  }
  let Ut = K(null);
  function cn() {
    var _a2;
    const n = (_a2 = a(Ut)) == null ? void 0 : _a2.micropolis;
    if (!n) throw new Error("micropolisReactive: attach MicropolisSimulator before engine access");
    return n;
  }
  let eo = K(0), gi = K(0), vi = K(0), to = K(""), xa = K(""), Ta = K(0), Ea = K(0), Aa = K(0), no = K(0), ro = K(0), io = K(1), Gi = K(false), Jo = K(It(yo)), Pa = K(0), Zo = K(0), so = K(0), wn = K(0), mc = K(0), gc = K(It({
    x: 0,
    y: 0,
    w: 0,
    h: 0
  })), oo = K(0), Ys = K(0), Ma = K(0), Ca = K(-1), Ia = K(0), Ra = K(0), La = K(false), Oa = K(false), Vi = K(false), qs = K(It({
    visible: false
  })), Fa = K(0), Na = K(0), Da = K(0);
  function Ft() {
    var _a2, _b2;
    const n = (_a2 = a(Ut)) == null ? void 0 : _a2.micropolis;
    n && (I(eo, n.totalFunds, true), I(gi, n.cityYear, true), I(vi, n.cityMonth, true), I(to, n.cityName, true), I(xa, n.cityFileName, true), I(no, ((_b2 = n.gameLevel) == null ? void 0 : _b2.value) ?? Number(n.gameLevel), true), I(ro, n.simSpeed, true), I(io, n.simPasses, true), I(Gi, n.simPaused, true), I(so, n.cityTax, true), I(Fa, n.cityPop, true), I(Na, n.cityScore, true), I(Da, n.cityTime, true));
  }
  let Qo = null, ao = K(null), Eu = null, Au = null, Pu = null, Mu = K(It({
    strength: 0,
    at: 0
  }));
  const vc = 2e3;
  let Hr = It([]);
  class _p {
    autoGoto(e, t, r, i, o) {
      var _a2;
      (_a2 = a(ao)) == null ? void 0 : _a2(r, i, true);
    }
    didGenerateMap(e, t, r) {
      Ft(), Dt(wn);
    }
    didLoadCity(e, t, r) {
      Ft(), Dt(wn);
    }
    didLoadScenario(e, t, r, i) {
      Ft();
    }
    didLoseGame(e, t) {
      Ft();
    }
    didSaveCity(e, t, r) {
      Ft();
    }
    didTool(e, t, r, i, o) {
      Dt(wn);
    }
    didWinGame(e, t) {
      Ft();
    }
    didntLoadCity(e, t, r) {
    }
    didntSaveCity(e, t, r) {
    }
    makeSound(e, t, r, i, o, c) {
      Eu == null ? void 0 : Eu(r, i, o, c);
    }
    newGame(e, t) {
      Ft(), Dt(wn);
    }
    saveCityAs(e, t, r) {
      Ft();
    }
    sendMessage(e, t, r, i, o, c, d) {
      var _a2, _b2, _c2;
      I(Ca, r, true), I(Ia, i, true), I(Ra, o, true), I(La, c, true), I(Oa, d, true);
      const h = Hr[Hr.length - 1];
      r > 0 && !(h && h.index === r && h.year === a(gi) && h.month === a(vi)) && (Hr.push({
        index: r,
        x: i,
        y: o,
        picture: c,
        important: d,
        year: a(gi),
        month: a(vi)
      }), i >= 0 && o >= 0 && xu.has(r) && ((_b2 = (_a2 = a(Ut)) == null ? void 0 : _a2.micropolis) == null ? void 0 : _b2.autoGoto) && ((_c2 = a(ao)) == null ? void 0 : _c2(i, o, true)), Hr.length > vc && Hr.splice(0, Hr.length - vc));
    }
    showBudgetAndWait(e, t) {
      I(Vi, true), Dt(oo), Au == null ? void 0 : Au();
    }
    showZoneStatus(e, t, r, i, o, c, d, h, f, b) {
      I(qs, {
        visible: true,
        tileCategory: r,
        populationDensity: i,
        landValue: o,
        crimeRate: c,
        pollution: d,
        growthRate: h,
        x: f,
        y: b
      }, true);
    }
    simulateRobots(e, t) {
    }
    simulateChurch(e, t, r, i, o) {
    }
    startEarthquake(e, t, r) {
      Dt(wn), I(Mu, {
        strength: r,
        at: performance.now()
      }, true), Pu == null ? void 0 : Pu(r);
    }
    startGame(e, t) {
      Ft();
    }
    startScenario(e, t, r) {
      Ft();
    }
    updateBudget(e, t) {
      Dt(oo);
    }
    updateCityName(e, t, r) {
      I(to, r, true);
    }
    updateDate(e, t, r, i) {
      I(gi, r, true), I(vi, i, true);
    }
    updateDemand(e, t, r, i, o) {
      I(Ta, r, true), I(Ea, i, true), I(Aa, o, true);
    }
    updateEvaluation(e, t) {
      Dt(Ys);
    }
    updateFunds(e, t, r) {
      I(eo, r, true);
    }
    updateGameLevel(e, t, r) {
      I(no, r, true);
    }
    updateHistory(e, t) {
      Dt(Ma);
    }
    updateMap(e, t) {
      Dt(wn);
    }
    updateOptions(e, t) {
      Dt(Pa), Ft();
    }
    updatePasses(e, t, r) {
      I(io, r, true);
    }
    updatePaused(e, t, r) {
      I(Gi, r, true);
    }
    updateSpeed(e, t, r) {
      I(ro, r, true);
    }
    updateTaxRate(e, t, r) {
      I(so, r, true);
    }
    delete() {
    }
  }
  const Sp = new _p();
  function kp() {
    var _a2, _b2, _c2;
    const n = (_a2 = a(Ut)) == null ? void 0 : _a2.micropolis;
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
  function Cu() {
    var _a2;
    const n = (_a2 = a(Ut)) == null ? void 0 : _a2.micropolisengine;
    return n ? {
      w: n.WORLD_W,
      h: n.WORLD_H
    } : null;
  }
  function ea(n, e) {
    const t = Cu();
    return !t || n < 0 || e < 0 || n >= t.w || e >= t.h ? null : e * t.w + n;
  }
  const G = {
    get engineCallback() {
      return Sp;
    },
    attach(n) {
      var _a2;
      I(Ut, n, true), n.onPausedChange = (e) => {
        I(Gi, e, true);
      }, n.onSpeedChange = (e) => {
        I(Jo, e.id, true);
      }, n.onTileSetChange = (e) => {
        I(Zo, e, true), dl(e);
      }, I(Zo, n.tileSet ?? 0, true), I(Jo, ((_a2 = n.speed) == null ? void 0 : _a2.id) ?? yo, true), Ft();
    },
    detach() {
      a(Ut) && (a(Ut).onPausedChange = null, a(Ut).onSpeedChange = null, a(Ut).onTileSetChange = null), I(Ut, null);
    },
    syncFromEngine: Ft,
    get quake() {
      return a(Mu);
    },
    get simulator() {
      return a(Ut);
    },
    get wasmModule() {
      var _a2;
      return ((_a2 = a(Ut)) == null ? void 0 : _a2.micropolisengine) ?? null;
    },
    memory: {
      get mapU16() {
        var _a2;
        return ((_a2 = a(Ut)) == null ? void 0 : _a2.mapData) ?? null;
      },
      get mopU16() {
        var _a2;
        return ((_a2 = a(Ut)) == null ? void 0 : _a2.mopData) ?? null;
      },
      get heapU16() {
        var _a2;
        const n = (_a2 = a(Ut)) == null ? void 0 : _a2.micropolisengine;
        return n ? ku(n) : null;
      },
      get mapWordLength() {
        var _a2;
        const n = (_a2 = a(Ut)) == null ? void 0 : _a2.micropolis;
        return n ? n.getMapSize() / 2 : 0;
      },
      get mopWordLength() {
        var _a2;
        const n = (_a2 = a(Ut)) == null ? void 0 : _a2.micropolis;
        return n ? n.getMopSize() / 2 : 0;
      },
      bounds: Cu,
      tileLinearIndex: ea,
      mapByteAddress() {
        var _a2, _b2;
        return ((_b2 = (_a2 = a(Ut)) == null ? void 0 : _a2.micropolis) == null ? void 0 : _b2.getMapAddress()) ?? 0;
      },
      mopByteAddress() {
        var _a2, _b2;
        return ((_b2 = (_a2 = a(Ut)) == null ? void 0 : _a2.micropolis) == null ? void 0 : _b2.getMopAddress()) ?? 0;
      }
    },
    peek: {
      scalars: kp,
      tile(n, e) {
        var _a2;
        const t = (_a2 = a(Ut)) == null ? void 0 : _a2.micropolis;
        return !t || ea(n, e) === null ? null : t.getTile(n, e);
      }
    },
    poke: {
      setTile(n, e, t) {
        const r = cn();
        ea(n, e) !== null && (r.setTile(n, e, t), Dt(wn));
      },
      setFunds(n) {
        cn().setFunds(n), Ft();
      },
      setCityTax(n) {
        cn().setCityTax(n), Ft();
      },
      setPasses(n) {
        cn().setPasses(n), Ft();
      },
      setSpeed(n) {
        cn().setSpeed(n), Ft();
      },
      setGameLevel(n) {
        cn().setGameLevel(n), Ft();
      },
      pause() {
        cn().pause(), Ft();
      },
      resume() {
        cn().resume(), Ft();
      },
      doTool(n, e, t) {
        const r = cn().doTool(n, e, t);
        return Dt(wn), r;
      },
      loadCity(n) {
        const e = cn().loadCity(n);
        return Ft(), Dt(wn), e;
      },
      generateSomeRandomCity() {
        cn().generateSomeRandomCity(), Ft(), Dt(wn);
      },
      clearMap() {
        cn().clearMap(), Ft(), Dt(wn);
      },
      generateMap(n) {
        cn().generateMap(n), Ft(), Dt(wn);
      },
      updateMaps() {
        cn().updateMaps(), Dt(wn);
      },
      updateEvaluation() {
        cn().updateEvaluation(), Dt(Ys);
      },
      updateFundsFromEngine() {
        cn().updateFunds(), Ft();
      },
      doBudget() {
        cn().doBudget(), Ft(), I(Vi, false);
      },
      setAutoBudget(n) {
        cn().setAutoBudget(n), Ft();
      },
      bumpMap() {
        Dt(wn);
      }
    },
    registerMapPan(n) {
      I(ao, n, true);
    },
    registerEarthquake(n) {
      Pu = n;
    },
    registerBudgetWait(n) {
      Au = n;
    },
    get messageLog() {
      return Hr;
    },
    registerMapCamera(n) {
      Qo = n;
    },
    get mapCamera() {
      return (Qo == null ? void 0 : Qo.get()) ?? null;
    },
    setMapCamera(n) {
      Qo == null ? void 0 : Qo.set(n);
    },
    panMapTo(n, e, t = false) {
      var _a2;
      (_a2 = a(ao)) == null ? void 0 : _a2(n, e, t);
    },
    registerSound(n) {
      Eu = n;
    },
    clearBudgetModalRequest() {
      I(Vi, false);
    },
    clearZoneStatus() {
      I(qs, {
        visible: false
      }, true);
    },
    get attachedSimulator() {
      return a(Ut);
    },
    get totalFunds() {
      return a(eo);
    },
    get cityYear() {
      return a(gi);
    },
    get cityMonth() {
      return a(vi);
    },
    get cityName() {
      return a(to);
    },
    get cityFileName() {
      return a(xa);
    },
    get demandR() {
      return a(Ta);
    },
    get demandC() {
      return a(Ea);
    },
    get demandI() {
      return a(Aa);
    },
    get gameLevel() {
      return a(no);
    },
    get simSpeed() {
      return a(ro);
    },
    get simPasses() {
      return a(io);
    },
    get simPaused() {
      return a(Gi);
    },
    get speedId() {
      return a(Jo);
    },
    get tileSet() {
      return a(Zo);
    },
    get optionsRevision() {
      return a(Pa);
    },
    bumpOptions() {
      Dt(Pa);
    },
    get cityTax() {
      return a(so);
    },
    get mapRevision() {
      return a(wn);
    },
    get mapCameraRevision() {
      return a(mc);
    },
    bumpMapCameraRevision() {
      Dt(mc);
    },
    get mapView() {
      return a(gc);
    },
    setMapView(n, e, t, r) {
      I(gc, {
        x: n,
        y: e,
        w: t,
        h: r
      }, true);
    },
    get budgetRevision() {
      return a(oo);
    },
    get evaluationRevision() {
      return a(Ys);
    },
    get historyRevision() {
      return a(Ma);
    },
    get messageIndex() {
      return a(Ca);
    },
    get messageX() {
      return a(Ia);
    },
    get messageY() {
      return a(Ra);
    },
    get messagePicture() {
      return a(La);
    },
    get messageImportant() {
      return a(Oa);
    },
    get budgetModalRequested() {
      return a(Vi);
    },
    get zoneStatus() {
      return a(qs);
    },
    get cityPop() {
      return a(Fa);
    },
    get cityScore() {
      return a(Na);
    },
    get cityTime() {
      return a(Da);
    },
    get worldWidth() {
      var _a2, _b2;
      return ((_b2 = (_a2 = a(Ut)) == null ? void 0 : _a2.micropolisengine) == null ? void 0 : _b2.WORLD_W) ?? 0;
    },
    get worldHeight() {
      var _a2, _b2;
      return ((_b2 = (_a2 = a(Ut)) == null ? void 0 : _a2.micropolisengine) == null ? void 0 : _b2.WORLD_H) ?? 0;
    },
    getSnapshot() {
      var _a2, _b2, _c2, _d2;
      return {
        totalFunds: a(eo),
        cityYear: a(gi),
        cityMonth: a(vi),
        cityName: a(to),
        cityFileName: a(xa),
        demandR: a(Ta),
        demandC: a(Ea),
        demandI: a(Aa),
        gameLevel: a(no),
        simSpeed: a(ro),
        simPasses: a(io),
        simPaused: a(Gi),
        cityTax: a(so),
        mapRevision: a(wn),
        budgetRevision: a(oo),
        evaluationRevision: a(Ys),
        historyRevision: a(Ma),
        messageIndex: a(Ca),
        messageX: a(Ia),
        messageY: a(Ra),
        messagePicture: a(La),
        messageImportant: a(Oa),
        budgetModalRequested: a(Vi),
        zoneStatus: a(qs),
        cityPop: a(Fa),
        cityScore: a(Na),
        cityTime: a(Da),
        worldWidth: ((_b2 = (_a2 = a(Ut)) == null ? void 0 : _a2.micropolisengine) == null ? void 0 : _b2.WORLD_W) ?? 0,
        worldHeight: ((_d2 = (_c2 = a(Ut)) == null ? void 0 : _c2.micropolisengine) == null ? void 0 : _d2.WORLD_H) ?? 0
      };
    }
  }, si = 1e-6;
  function ta(n, e, t) {
    return Math.max(e, Math.min(t, n));
  }
  class xp {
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
      this.panX = ta(e, this.panXMin, this.panXMax), this.panY = ta(t, this.panYMin, this.panYMax);
    }
    panBy(e, t) {
      this.panTo(this.panX + e, this.panY + t);
    }
    panToKeepWorldAtScreen(e, t) {
      const r = this.effectiveZoom();
      if (Math.abs(r) < si || Math.abs(this.tileWidth) < si || Math.abs(this.tileHeight) < si) return;
      const [i, o] = e, [c, d] = t, h = i - (c - this.screenWidth * this.screenAnchorX) / (r * this.tileWidth), f = o - (d - this.screenHeight * this.screenAnchorY) / (r * this.tileHeight);
      this.panTo(h, f);
    }
    zoomTo(e) {
      this.zoom = ta(e, this.zoomMin, this.zoomMax);
    }
    zoomBy(e) {
      this.zoomTo(this.zoom * e);
    }
    screenToWorldTile(e) {
      const [t, r] = e, i = t - this.screenWidth * this.screenAnchorX, o = r - this.screenHeight * this.screenAnchorY, c = i / this.effectiveZoom(), d = o / this.effectiveZoom(), h = c / this.tileWidth + this.panX, f = d / this.tileHeight + this.panY;
      return [
        h,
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
      const [t, r] = e, i = t - this.panX, o = r - this.panY, c = this.effectiveZoom(), d = i * c * this.tileWidth + this.screenWidth * this.screenAnchorX, h = o * c * this.tileHeight + this.screenHeight * this.screenAnchorY;
      return [
        d,
        h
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
      const t = e ?? new Float32Array(9), r = this.effectiveZoom(), i = this.tileWidth, o = this.tileHeight;
      return t[0] = r * i, t[1] = 0, t[2] = 0, t[3] = 0, t[4] = r * o, t[5] = 0, t[6] = this.screenWidth * this.screenAnchorX - this.panX * r * i, t[7] = this.screenHeight * this.screenAnchorY - this.panY * r * o, t[8] = 1, t;
    }
    screenToWorldTileMatrix(e) {
      const t = e ?? new Float32Array(9), r = this.effectiveZoom(), i = this.tileWidth, o = this.tileHeight;
      if (Math.abs(r) < si || Math.abs(i) < si || Math.abs(o) < si) return t.fill(0), t[8] = 1, t;
      const c = 1 / (r * i), d = 1 / (r * o);
      return t[0] = c, t[1] = 0, t[2] = 0, t[3] = 0, t[4] = d, t[5] = 0, t[6] = this.panX - this.screenWidth * this.screenAnchorX * c, t[7] = this.panY - this.screenHeight * this.screenAnchorY * d, t[8] = 1, t;
    }
    transformWorldTileToScreen(e, t) {
      const [r, i] = e, o = this.worldTileToScreenMatrix(), c = t ?? [
        0,
        0
      ];
      return c[0] = o[0] * r + o[3] * i + o[6], c[1] = o[1] * r + o[4] * i + o[7], c;
    }
    worldTileToScreenRect(e, t, r, i) {
      const [o, c] = this.worldTileToScreen([
        e,
        t
      ]), [d, h] = this.worldTileToScreen([
        e + r,
        t + i
      ]), f = Math.min(o, d), b = Math.min(c, h);
      return {
        x: f,
        y: b,
        w: Math.abs(d - o),
        h: Math.abs(h - c)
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
      let t = 1 / 0, r = 1 / 0, i = -1 / 0, o = -1 / 0;
      for (const c of e) {
        const [d, h] = this.screenToWorldTile(c);
        t = Math.min(t, d), r = Math.min(r, h), i = Math.max(i, d), o = Math.max(o, h);
      }
      return {
        minX: t,
        minY: r,
        maxX: i,
        maxY: o
      };
    }
  }
  const Tp = [
    "ok",
    "space",
    "bounds",
    "points",
    "_constraints",
    "_meta"
  ];
  function Ep(n) {
    return Tp.includes(n);
  }
  function Ap(n) {
    return n ? Object.keys(n).filter((e) => !Ep(e)) : [];
  }
  function Pp(n) {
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
  function Mp(n, e) {
    return Pp({
      ok: (n == null ? void 0 : n.ok) ?? true,
      space: (n == null ? void 0 : n.space) ?? "screen",
      bounds: n == null ? void 0 : n.bounds,
      points: n == null ? void 0 : n.points,
      _constraints: n == null ? void 0 : n._constraints,
      _meta: n == null ? void 0 : n._meta,
      ...Cp(n),
      ...e
    });
  }
  function Cp(n) {
    if (!n) return {};
    const e = {};
    for (const t of Ap(n)) e[t] = n[t];
    return e;
  }
  function Ip(n, e) {
    let t = false;
    e.frame > n.frame && (n.frame = e.frame);
    for (const r of e.removed ?? []) r in n.values && (delete n.values[r], t = true);
    for (const [r, i] of Object.entries(e.updates ?? {})) {
      const o = n.values[r];
      (!o || JSON.stringify(o) !== JSON.stringify(i)) && (n.values[r] = i, t = true);
    }
    for (const [r, i] of Object.entries(e.propUpdates ?? {})) {
      const o = Mp(n.values[r], i), c = n.values[r];
      (!c || JSON.stringify(c) !== JSON.stringify(o)) && (n.values[r] = o, t = true);
    }
    for (const [r, i] of Object.entries(e.propRemoved ?? {})) {
      const o = n.values[r];
      if (!o) continue;
      let c = false;
      for (const d of i) d in o && (delete o[d], c = true);
      c && (t = true);
    }
    return t;
  }
  function Rp(n) {
    return {
      frame: 0,
      values: {}
    };
  }
  function Lp(n, e, t) {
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
    const r = n.tileWidth ?? e, i = n.tileHeight ?? t;
    return {
      id: n.id,
      url: n.url,
      atlasX: n.atlasX ?? 0,
      atlasY: n.atlasY ?? 0,
      atlasWidth: n.atlasWidth,
      atlasHeight: n.atlasHeight,
      tileWidth: r,
      tileHeight: i,
      strideX: n.strideX ?? r,
      strideY: n.strideY ?? i,
      tileCount: n.tileCount,
      tilesPerSet: n.tilesPerSet,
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
  class fl {
    constructor() {
      __publicField(this, "canvas");
      __publicField(this, "context");
      __publicField(this, "mapData", new Uint16Array(1));
      __publicField(this, "mopData", new Uint16Array(1));
      __publicField(this, "mapWidth", 120);
      __publicField(this, "mapHeight", 100);
      __publicField(this, "viewport", new xp());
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
    async initialize(e, t, r, i, o, c, d, h, f) {
      this.canvas = e, this.context = t, this.mapData = r, this.mopData = i, this.mapWidth = o, this.mapHeight = c, this.atlasTileWidth = d, this.atlasTileHeight = h, this.tileLayers = f.map((b) => Lp(b, d, h)), this.tileTextureURLs = this.tileLayers.map((b) => b.url), this.panXMax = this.mapWidth, this.panYMax = this.mapHeight, this.syncViewportMapSize();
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
    setScreenSize(e, t, r, i = false) {
      this.viewport.setScreenSize(e, t), this.applyViewportScreenScale(r, i);
    }
    syncViewportScreenScale(e = false) {
      const { width: t, height: r, backingStoreScale: i } = this.cssLayoutSize();
      t <= 0 || r <= 0 || this.setScreenSize(t, r, i, e);
    }
    applyViewportScreenScale(e, t = false) {
      const r = e && e > 0 ? e : this.backingStoreScale(), i = this.viewport.zoom;
      if (i <= 0 || r <= 0) return;
      const o = this.atlasTileWidth * 4 * this.zoom / r;
      this.viewport.configure({
        tileWidth: 1,
        tileHeight: 1,
        screenZoomFactor: o / i
      }), t && this.updatePanBounds();
    }
    devicePixelsPerTile() {
      return this.atlasTileWidth * 4 * this.zoom;
    }
    worldTileToDevice(e, t) {
      var _a2, _b2;
      const r = ((_a2 = this.canvas) == null ? void 0 : _a2.width) ?? 0, i = ((_b2 = this.canvas) == null ? void 0 : _b2.height) ?? 0, o = this.atlasTileWidth * 4 * this.zoom, c = this.atlasTileHeight * 4 * this.zoom;
      return [
        r / 2 + (e - this.panX) * o,
        i / 2 + (t - this.panY) * c
      ];
    }
    worldPixelToDevice(e, t) {
      return this.worldTileToDevice(e / this.atlasTileWidth, t / this.atlasTileHeight);
    }
    updatePanBounds() {
      if (this.cssPixelsPerTile() <= 0 || this.viewport.screenWidth <= 0 || this.viewport.screenHeight <= 0) return;
      const t = 0, r = this.mapWidth, i = 0, o = this.mapHeight;
      this.viewport.configure({
        panXMin: t,
        panXMax: r,
        panYMin: i,
        panYMax: o
      }), (this.viewport.panX < t || this.viewport.panX > r || this.viewport.panY < i || this.viewport.panY > o) && this.viewport.panTo(this.viewport.panX, this.viewport.panY);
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
  class Op extends fl {
    constructor() {
      super(...arguments);
      __publicField(this, "atlases", []);
    }
    async initialize(e, t, r, i, o, c, d, h, f) {
      await super.initialize(e, t, r, i, o, c, d, h, f), this.context = t, this.zoom = 1, this.atlases = await Promise.all(this.tileLayers.map((b) => b.url ? Fp(b) : null));
    }
    render() {
      var _a2;
      if (!this.canvas || !this.context) throw new Error("CanvasTileRenderer requires an initialized canvas and 2D context.");
      const e = this.atlases[this.tileLayer] ?? this.atlases.find((o) => o !== null);
      if (!e) return;
      this.syncViewportScreenScale(false);
      const t = tp({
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
      const r = np(t, this.mapData, e, this.mopData), i = new Uint8ClampedArray(r.data);
      this.context.putImageData(new ImageData(i, r.width, r.height), 0, 0);
    }
  }
  async function Fp(n) {
    const e = await Np(n.url), t = document.createElement("canvas");
    t.width = e.width, t.height = e.height;
    const r = t.getContext("2d");
    if (!r) throw new Error("Could not create temporary 2D context for tile atlas.");
    r.drawImage(e, 0, 0);
    const i = r.getImageData(0, 0, e.width, e.height);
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
      data: i.data
    };
  }
  function Np(n) {
    return new Promise((e, t) => {
      const r = new Image();
      r.onload = () => e(r), r.onerror = () => t(new Error(`Failed to load tile atlas: ${n}`)), r.src = n;
    });
  }
  function Dp(n, e, t) {
    const r = (n == null ? void 0 : n.strideX) ?? (n == null ? void 0 : n.tileWidth) ?? 16, i = (n == null ? void 0 : n.strideY) ?? (n == null ? void 0 : n.tileHeight) ?? 16, o = (n == null ? void 0 : n.atlasWidth) ?? e - ((n == null ? void 0 : n.atlasX) ?? 0), c = (n == null ? void 0 : n.atlasHeight) ?? t - ((n == null ? void 0 : n.atlasY) ?? 0), d = Math.max(1, Math.floor(o / r)), h = Math.max(1, Math.floor(c / i)), f = d * h, b = (n == null ? void 0 : n.tileCount) ?? f, v = (n == null ? void 0 : n.tilesPerSet) ?? b, g = Math.max(1, Math.ceil(v / d)), S = Math.max(1, Math.floor(c / (g * i)));
    return {
      tilesPerRow: d,
      tilesPerSet: v,
      rowsPerSet: g,
      setsPerTexture: S,
      tileCount: b
    };
  }
  function Up(n) {
    return n.sampling === "pixel" || n.sampling === "nearest" ? 0 : 1;
  }
  class Bp extends fl {
    constructor() {
      super();
      __publicField(this, "tilesTextures", null);
      __publicField(this, "mapTexture", null);
      __publicField(this, "mopTexture", null);
      __publicField(this, "tilesWidth", 0);
      __publicField(this, "tilesHeight", 0);
      __publicField(this, "tileSetInfos", []);
      __publicField(this, "tileProgramInfo", null);
      __publicField(this, "tileBufferInfo", null);
      __publicField(this, "screenTileArray", new Float32Array([
        0,
        0,
        1,
        0,
        0,
        1,
        0,
        1,
        1,
        0,
        1,
        1
      ]));
      __publicField(this, "tileLayerCount", 8);
    }
    textureMagFilter(e) {
      return this.context ? (e == null ? void 0 : e.sampling) === "linear" || (e == null ? void 0 : e.sampling) === "mipmap" ? this.context.LINEAR : this.context.NEAREST : 0;
    }
    textureMinFilter(e) {
      return this.context ? (e == null ? void 0 : e.mipmaps) === "gpu" ? e.sampling === "nearest" || e.sampling === "pixel" ? this.context.NEAREST_MIPMAP_NEAREST : this.context.LINEAR_MIPMAP_LINEAR : this.textureMagFilter(e) : 0;
    }
    async initialize(e, t, r, i, o, c, d, h, f) {
      await super.initialize(e, t, r, i, o, c, d, h, f), this.context = t, this.zoom = 1, this.tileProgramInfo = this.createShaderProgram(), this.tileBufferInfo = this.createBuffers(), this.mapTexture = this.createMapTexture(r, o, c), this.mopTexture = this.createMapTexture(i, o, c), await this.loadTextures(f);
    }
    createMapTexture(e, t, r) {
      if (!this.context) return console.error("GL context is not initialized."), null;
      const i = this.context.createTexture();
      return this.context.bindTexture(this.context.TEXTURE_2D, i), this.context.texImage2D(this.context.TEXTURE_2D, 0, this.context.R16UI, this.mapHeight, this.mapWidth, 0, this.context.RED_INTEGER, this.context.UNSIGNED_SHORT, e), this.context.texParameteri(this.context.TEXTURE_2D, this.context.TEXTURE_WRAP_S, this.context.CLAMP_TO_EDGE), this.context.texParameteri(this.context.TEXTURE_2D, this.context.TEXTURE_WRAP_T, this.context.CLAMP_TO_EDGE), this.context.texParameteri(this.context.TEXTURE_2D, this.context.TEXTURE_MIN_FILTER, this.context.NEAREST), this.context.texParameteri(this.context.TEXTURE_2D, this.context.TEXTURE_MAG_FILTER, this.context.NEAREST), i;
    }
    updateMapData(e, t) {
      if (!this.context || !this.mapTexture) throw new Error("The WebGL context or map texture is not initialized.");
      this.context.bindTexture(this.context.TEXTURE_2D, this.mapTexture), this.context.texImage2D(this.context.TEXTURE_2D, 0, this.context.R16UI, this.mapHeight, this.mapWidth, 0, this.context.RED_INTEGER, this.context.UNSIGNED_SHORT, e), this.context.bindTexture(this.context.TEXTURE_2D, this.mopTexture), this.context.texImage2D(this.context.TEXTURE_2D, 0, this.context.R16UI, this.mapHeight, this.mapWidth, 0, this.context.RED_INTEGER, this.context.UNSIGNED_SHORT, t);
    }
    async loadTextures(e) {
      var _a2;
      if (!this.context) throw new Error("GL context or tileTextureURLs are not initialized.");
      const t = [];
      this.tilesTextures = [];
      for (let r = 0; r < this.tileLayerCount; r++) {
        const i = this.tilesTextures[r] = this.context.createTexture(), o = ((_a2 = this.tileLayers[r]) == null ? void 0 : _a2.url) || null;
        if (o) {
          const c = new Promise((d, h) => {
            if (!this.context) {
              h(new Error("GL context is not initialized."));
              return;
            }
            this.context.bindTexture(this.context.TEXTURE_2D, i), this.context.texImage2D(this.context.TEXTURE_2D, 0, this.context.RGBA, 1, 1, 0, this.context.RGBA, this.context.UNSIGNED_BYTE, new Uint8Array([
              0,
              0,
              0,
              255
            ]));
            const f = new Image();
            f.onload = () => {
              var _a3;
              if (!this.context) {
                h(new Error("GL context is not initialized."));
                return;
              }
              this.tilesWidth = f.width, this.tilesHeight = f.height, this.tileSetInfos[r] = Dp(this.tileLayers[r], f.width, f.height), this.context.bindTexture(this.context.TEXTURE_2D, i), this.context.texImage2D(this.context.TEXTURE_2D, 0, this.context.RGBA, this.context.RGBA, this.context.UNSIGNED_BYTE, f), this.context.texParameteri(this.context.TEXTURE_2D, this.context.TEXTURE_WRAP_S, this.context.CLAMP_TO_EDGE), this.context.texParameteri(this.context.TEXTURE_2D, this.context.TEXTURE_WRAP_T, this.context.CLAMP_TO_EDGE), this.context.texParameteri(this.context.TEXTURE_2D, this.context.TEXTURE_MIN_FILTER, this.textureMinFilter(this.tileLayers[r])), this.context.texParameteri(this.context.TEXTURE_2D, this.context.TEXTURE_MAG_FILTER, this.textureMagFilter(this.tileLayers[r])), ((_a3 = this.tileLayers[r]) == null ? void 0 : _a3.mipmaps) === "gpu" && this.context.generateMipmap(this.context.TEXTURE_2D), d();
            }, f.onerror = () => {
              h(new Error(`Failed to load texture ${r} at ${o}`));
            }, f.src = o;
          });
          t.push(c);
        }
      }
      await Promise.all(t);
    }
    createShaderProgram() {
      if (!this.context) throw new Error("The WebGL context is not initialized.");
      const r = this.compileShaders(`#version 300 es
            precision mediump float;
            in vec3 a_position;
            in vec2 a_screenTile;
            out vec2 v_screenTile;

            void main() {
                gl_Position = vec4(a_position, 1.0);
                v_screenTile = a_screenTile;
            }
        `, `#version 300 es
            precision highp float;
            precision highp usampler2D;
            uniform vec4 u_tileSourceStride;
            uniform vec4 u_tileSetInfo;
            uniform vec4 u_tileAtlasRect;
            uniform vec4 u_tilePolicy;
            uniform vec2 u_tileRotateLayer;
            uniform vec2 u_mapSize;
            uniform usampler2D u_map;
            uniform usampler2D u_mop;
            uniform sampler2D u_tiles[8];
            in vec2 v_screenTile;
            out vec4 fragColor;

            const vec4 color_brown = vec4(0.8, 0.5, 0.4, 1.0);
            
            void main() {

                // Calculate the screen tile coordinate.
                vec2 screenTileColRow = floor(v_screenTile);
                vec2 screenTilePosition = fract(v_screenTile);

                int cellValue = 0;
                vec2 cellUV;
                bool outOfBounds = false;

                // Check if the screen tile coordinate is out of the map bounds.
                // u_mapSize is the map size in tiles in column-major order so x is rows and y is columns
                if (screenTileColRow.x <  0.0         || screenTileColRow.y <  0.0 || 
                    screenTileColRow.x >= u_mapSize.y || screenTileColRow.y >= u_mapSize.x) {
                    outOfBounds = true;
                } else {

                    // Calculate cell column and row
                    vec2 cellColRow = screenTileColRow;
                    vec2 cellRowCol = vec2(cellColRow.y, cellColRow.x);
                    cellUV = cellRowCol / u_mapSize;

                    // XXX: Mystery fudge factor to prevent sampling from adjacent cells every 6 rows!
                    cellUV.x = cellUV.x * 1.00001;

                    cellValue =
                        int(texture(u_map, cellUV).r);
                }

                int mopValue =
                    int(texture(u_mop, cellUV).r);
                int tileSet =
                    mopValue & 0xff;

                int tileRotate =
                    int(u_tileRotateLayer.x);
                int tileLayer =
                    int(u_tileRotateLayer.y);

                ivec2 tilesSize;
                switch (tileLayer) {
                    case 0: tilesSize = textureSize(u_tiles[0], 0); break;
                    case 1: tilesSize = textureSize(u_tiles[1], 0); break;
                    case 2: tilesSize = textureSize(u_tiles[2], 0); break;
                    case 3: tilesSize = textureSize(u_tiles[3], 0); break;
                    case 4: tilesSize = textureSize(u_tiles[4], 0); break;
                    case 5: tilesSize = textureSize(u_tiles[5], 0); break;
                    case 6: tilesSize = textureSize(u_tiles[6], 0); break;
                    case 7: tilesSize = textureSize(u_tiles[7], 0); break;
                }

                vec2 tileSourceSize = u_tileSourceStride.xy;
                vec2 tileStride = u_tileSourceStride.zw;
                int tilesPerRow = int(u_tileSetInfo.x);
                int tilesPerSet = 
                    int(u_tileSetInfo.y);
                int rowsPerSet =
                    int(u_tileSetInfo.z);
                int setsPerTexture =
                    int(u_tileSetInfo.w);
                int tileCount =
                    int(u_tilePolicy.x);
                bool wrapTiles =
                    u_tilePolicy.y > 0.5;
                bool pixelSampling =
                    u_tilePolicy.z < 0.5;
                int setRow =
                    (tileSet % setsPerTexture) * rowsPerSet;

                int cellRotatedValue =
                    outOfBounds
                        ? cellValue
                        : ((cellValue & 0x03ff) + 
                           tileRotate +
                           (10 * tilesPerSet));
                int rawTileValue =
                    int(mod(float(cellRotatedValue), float(tilesPerSet)));
                int tileValue =
                    wrapTiles
                        ? int(mod(float(rawTileValue), float(tileCount)))
                        : clamp(rawTileValue, 0, tileCount - 1);

                // Calculate tile row and column from cell value
                int tileRow = int(floor(float(tileValue) / float(tilesPerRow))) + setRow;
                int tileCol = int(mod(float(tileValue), float(tilesPerRow)));

                // Calculate which pixel of the tile to sample
                vec2 tileCorner = u_tileAtlasRect.xy + vec2(tileCol, tileRow) * tileStride;
                vec2 tilePixel = tileCorner + (screenTilePosition * tileSourceSize);
                vec2 uv = tilePixel / vec2(tilesSize.x, tilesSize.y);

                // Sample the tile
                vec4 tileColor;
                if (pixelSampling) {
                    ivec2 texel = ivec2(clamp(floor(tilePixel), vec2(0.0), vec2(tilesSize) - vec2(1.0)));
                    switch (tileLayer) {
                        case 0: tileColor = texelFetch(u_tiles[0], texel, 0); break;
                        case 1: tileColor = texelFetch(u_tiles[1], texel, 0); break;
                        case 2: tileColor = texelFetch(u_tiles[2], texel, 0); break;
                        case 3: tileColor = texelFetch(u_tiles[3], texel, 0); break;
                        case 4: tileColor = texelFetch(u_tiles[4], texel, 0); break;
                        case 5: tileColor = texelFetch(u_tiles[5], texel, 0); break;
                        case 6: tileColor = texelFetch(u_tiles[6], texel, 0); break;
                        case 7: tileColor = texelFetch(u_tiles[7], texel, 0); break;
                    }
                } else {
                    switch (tileLayer) {
                        case 0: tileColor = texture(u_tiles[0], uv); break;
                        case 1: tileColor = texture(u_tiles[1], uv); break;
                        case 2: tileColor = texture(u_tiles[2], uv); break;
                        case 3: tileColor = texture(u_tiles[3], uv); break;
                        case 4: tileColor = texture(u_tiles[4], uv); break;
                        case 5: tileColor = texture(u_tiles[5], uv); break;
                        case 6: tileColor = texture(u_tiles[6], uv); break;
                        case 7: tileColor = texture(u_tiles[7], uv); break;
                    }
                }

                fragColor = tileColor;
            }
        `);
      if (!r) throw new Error("Unable to create shader program");
      const i = {
        position: this.context.getAttribLocation(r, "a_position"),
        screenTile: this.context.getAttribLocation(r, "a_screenTile")
      }, o = {
        tileSourceStride: this.context.getUniformLocation(r, "u_tileSourceStride"),
        tileSetInfo: this.context.getUniformLocation(r, "u_tileSetInfo"),
        tileAtlasRect: this.context.getUniformLocation(r, "u_tileAtlasRect"),
        tilePolicy: this.context.getUniformLocation(r, "u_tilePolicy"),
        tileRotateLayer: this.context.getUniformLocation(r, "u_tileRotateLayer"),
        tiles: [],
        mapSize: this.context.getUniformLocation(r, "u_mapSize"),
        map: this.context.getUniformLocation(r, "u_map"),
        mop: this.context.getUniformLocation(r, "u_mop")
      };
      for (let c = 0; c < this.tileLayerCount; c++) o.tiles[c] = this.context.getUniformLocation(r, `u_tiles[${c}]`);
      for (const [c, d] of Object.entries(i)) if (d === -1) throw new Error(`Shader attribute location not found: ${c}`);
      for (const [c, d] of Object.entries(o)) {
        if (d === null) throw new Error(`Shader uniform location not found: ${c}`);
        if (c == "tiles") {
          if (d.length != this.tileLayerCount) throw new Error(`Shader uniform location not found: ${c}`);
          for (const [h, f] of Object.entries(d)) if (d === null) throw new Error(`Shader uniform location not found: ${c} ${h}`);
        }
      }
      return {
        program: r,
        attributeLocations: i,
        uniformLocations: o
      };
    }
    compileShaders(e, t) {
      if (!this.context) throw new Error("The WebGL context is not initialized.");
      const r = this.loadShader(this.context.VERTEX_SHADER, e), i = this.loadShader(this.context.FRAGMENT_SHADER, t), o = this.context.createProgram();
      if (!o) throw new Error("Unable to create shader program");
      if (this.context.attachShader(o, r), this.context.attachShader(o, i), this.context.linkProgram(o), !this.context.getProgramParameter(o, this.context.LINK_STATUS)) {
        const c = this.context.getProgramInfoLog(o);
        throw this.context.deleteProgram(o), new Error("Failed to link shader program: " + c);
      }
      return o;
    }
    loadShader(e, t) {
      if (!this.context) throw new Error("The WebGL context is not initialized.");
      const r = this.context.createShader(e);
      if (!r) throw new Error("Unable to create shader.");
      if (this.context.shaderSource(r, t), this.context.compileShader(r), !this.context.getShaderParameter(r, this.context.COMPILE_STATUS)) {
        const i = this.context.getShaderInfoLog(r);
        throw this.context.deleteShader(r), new Error("An error occurred compiling the shaders: " + i);
      }
      return r;
    }
    createBuffers() {
      if (!this.context) throw new Error("The WebGL context is not initialized.");
      const e = this.context.createBuffer();
      this.context.bindBuffer(this.context.ARRAY_BUFFER, e);
      const t = [
        -1,
        1,
        0,
        1,
        1,
        0,
        -1,
        -1,
        0,
        1,
        1,
        0,
        -1,
        -1,
        0,
        1,
        -1,
        0
      ];
      this.context.bufferData(this.context.ARRAY_BUFFER, new Float32Array(t), this.context.STATIC_DRAW);
      const r = this.context.createBuffer();
      this.context.bindBuffer(this.context.ARRAY_BUFFER, r), this.context.bufferData(this.context.ARRAY_BUFFER, this.screenTileArray, this.context.DYNAMIC_DRAW);
      const i = this.context.createBuffer();
      this.context.bindBuffer(this.context.ELEMENT_ARRAY_BUFFER, i);
      const o = [
        0,
        1,
        2,
        3,
        4,
        5
      ];
      return this.context.bufferData(this.context.ELEMENT_ARRAY_BUFFER, new Uint16Array(o), this.context.STATIC_DRAW), {
        position: e,
        screenTile: r,
        indices: i
      };
    }
    updateScreenTileArray() {
      if (!this.context || !this.tileBufferInfo) throw new Error("The WebGL context is not initialized.");
      var e = this.panX * this.tileWidth, t = this.panY * this.tileHeight, r = 4 * this.zoom, i = (e - this.screenWidth / r) / this.tileWidth, o = (e + this.screenWidth / r) / this.tileWidth, c = (t - this.screenHeight / r) / this.tileHeight, d = (t + this.screenHeight / r) / this.tileHeight;
      this.screenTileArray.set([
        i,
        c,
        o,
        c,
        i,
        d,
        o,
        c,
        i,
        d,
        o,
        d
      ]), this.context.bindBuffer(this.context.ARRAY_BUFFER, this.tileBufferInfo.screenTile), this.context.bufferSubData(this.context.ARRAY_BUFFER, 0, this.screenTileArray);
    }
    render() {
      if (!this.canvas || !this.context || !this.tileProgramInfo || !this.tileBufferInfo || !this.tilesTextures || !this.mapTexture || !this.mopTexture) throw new Error("The canvas, WebGL context, shaders, or textures are not properly initialized.");
      this.syncViewportScreenScale(false), this.context.viewport(0, 0, this.context.drawingBufferWidth, this.context.drawingBufferHeight), this.context.useProgram(this.tileProgramInfo.program);
      const e = this.tileLayers[this.tileLayer] ?? this.tileLayers.find((r) => r.url), t = this.tileSetInfos[this.tileLayer] ?? this.tileSetInfos.find(Boolean);
      if (!e || !t) throw new Error("The selected tile layer is not loaded.");
      this.context.uniform4f(this.tileProgramInfo.uniformLocations.tileSourceStride, e.tileWidth, e.tileHeight, e.strideX, e.strideY), this.context.uniform4f(this.tileProgramInfo.uniformLocations.tileSetInfo, t.tilesPerRow, t.tilesPerSet, t.rowsPerSet, t.setsPerTexture), this.context.uniform4f(this.tileProgramInfo.uniformLocations.tileAtlasRect, e.atlasX, e.atlasY, e.atlasWidth ?? this.tilesWidth - e.atlasX, e.atlasHeight ?? this.tilesHeight - e.atlasY), this.context.uniform4f(this.tileProgramInfo.uniformLocations.tilePolicy, t.tileCount, e.wrap === "repeat" ? 1 : 0, Up(e), 0), this.context.uniform2f(this.tileProgramInfo.uniformLocations.tileRotateLayer, this.tileRotate, this.tileLayer), this.context.activeTexture(this.context.TEXTURE0), this.context.bindTexture(this.context.TEXTURE_2D, this.mapTexture), this.context.texSubImage2D(this.context.TEXTURE_2D, 0, 0, 0, this.mapHeight, this.mapWidth, this.context.RED_INTEGER, this.context.UNSIGNED_SHORT, this.mapData), this.context.uniform1i(this.tileProgramInfo.uniformLocations.map, 0), this.context.activeTexture(this.context.TEXTURE1), this.context.bindTexture(this.context.TEXTURE_2D, this.mopTexture), this.context.texSubImage2D(this.context.TEXTURE_2D, 0, 0, 0, this.mapHeight, this.mapWidth, this.context.RED_INTEGER, this.context.UNSIGNED_SHORT, this.mopData), this.context.uniform1i(this.tileProgramInfo.uniformLocations.mop, 1);
      for (let r = 0; r < this.tileLayerCount; r++) {
        const i = this.tilesTextures[r], o = this.tileProgramInfo.uniformLocations.tiles[r], c = this.context.TEXTURE2 + r;
        this.context.activeTexture(c), this.context.bindTexture(this.context.TEXTURE_2D, i), this.context.uniform1i(o, 2 + r);
      }
      this.context.uniform2f(this.tileProgramInfo.uniformLocations.mapSize, this.mapHeight, this.mapWidth), this.context.bindBuffer(this.context.ARRAY_BUFFER, this.tileBufferInfo.position), this.context.vertexAttribPointer(this.tileProgramInfo.attributeLocations.position, 3, this.context.FLOAT, false, 0, 0), this.context.enableVertexAttribArray(this.tileProgramInfo.attributeLocations.position), this.updateScreenTileArray(), this.context.bindBuffer(this.context.ARRAY_BUFFER, this.tileBufferInfo.screenTile), this.context.vertexAttribPointer(this.tileProgramInfo.attributeLocations.screenTile, 2, this.context.FLOAT, false, 0, 0), this.context.enableVertexAttribArray(this.tileProgramInfo.attributeLocations.screenTile), this.context.bindBuffer(this.context.ELEMENT_ARRAY_BUFFER, this.tileBufferInfo.indices), this.context.drawElements(this.context.TRIANGLES, 6, this.context.UNSIGNED_SHORT, 0);
    }
  }
  const Ui = 24, $p = [
    1,
    1,
    1,
    1
  ], na = "", Wp = `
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
  class zp {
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
        code: Wp
      });
      this.pipeline = e.createRenderPipeline({
        layout: "auto",
        vertex: {
          module: r,
          entryPoint: "vs",
          buffers: [
            {
              arrayStride: Ui * 4,
              stepMode: "instance",
              attributes: [
                0,
                1,
                2,
                3,
                4,
                5
              ].map((i) => ({
                shaderLocation: i,
                offset: i * 16,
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
      }), this.upload(na, 1, 1, new Uint8Array([
        255,
        255,
        255,
        255
      ]));
    }
    encode(e, t, r, i, o = 0) {
      const c = i.flatMap((g) => g.quads);
      if (!c.length) return;
      this.device.queue.writeBuffer(this.screenBuffer, 0, new Float32Array([
        t,
        r,
        0,
        0
      ]));
      const d = new Float32Array(c.length * Ui), h = [];
      let f = 0;
      for (const g of c) {
        const S = g.sheetUrl ?? na, T = this.sheet(S);
        if (typeof T == "string") continue;
        const w = S !== na;
        let x = w ? g.srcX ?? 0 : 0, O = w ? g.srcY ?? 0 : 0, P = w ? g.srcW ?? T.width : 1, D = w ? g.srcH ?? T.height : 1;
        g.flipX && ([x, P] = [
          x + P,
          -P
        ]), g.flipY && ([O, D] = [
          O + D,
          -D
        ]);
        const _ = g.color ?? $p, M = f * Ui;
        d.set([
          g.x,
          g.y,
          g.w,
          g.h,
          x,
          O,
          P,
          D
        ], M), d.set(_, M + 8), d.set(g.color2 ?? _, M + 12), d.set([
          g.dash ?? 0,
          g.axis === "y" ? 1 : 0,
          g.origin ?? 0,
          g.offset ?? 0
        ], M + 16), d.set([
          g.opacity ?? 1,
          g.rotation ?? 0,
          g.pivotX ?? g.x + g.w / 2,
          g.pivotY ?? g.y + g.h / 2
        ], M + 20);
        const C = h[h.length - 1];
        C && C.bindGroup === T.bindGroup ? C.count++ : h.push({
          bindGroup: T.bindGroup,
          first: f,
          count: 1
        }), f++;
      }
      if (!f) return;
      const b = f * Ui * 4;
      let v = this.buffers[o] ?? null;
      (!v || v.size < b) && (v == null ? void 0 : v.destroy(), v = this.buffers[o] = this.device.createBuffer({
        size: Math.max(1024, 2 ** Math.ceil(Math.log2(b))),
        usage: GPUBufferUsage.VERTEX | GPUBufferUsage.COPY_DST
      })), this.device.queue.writeBuffer(v, 0, d, 0, f * Ui), e.setPipeline(this.pipeline), e.setVertexBuffer(0, v);
      for (const g of h) e.setBindGroup(0, g.bindGroup), e.draw(6, g.count, 0, g.first);
    }
    upload(e, t, r, i) {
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
      }, i, {
        bytesPerRow: t * 4,
        rowsPerImage: r
      }, [
        t,
        r,
        1
      ]);
      const c = this.device.createBindGroup({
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
        bindGroup: c,
        width: t,
        height: r
      });
    }
    sheet(e) {
      const t = this.sheets.get(e);
      return t || (this.sheets.set(e, "loading"), Hp(e).then(({ width: r, height: i, data: o }) => {
        var _a2;
        this.upload(e, r, i, o), (_a2 = this.onSheetLoaded) == null ? void 0 : _a2.call(this);
      }).catch(() => this.sheets.set(e, "failed")), "loading");
    }
  }
  async function Hp(n) {
    const e = await fetch(n);
    if (!e.ok) throw new Error(`sprite sheet ${n}: ${e.status}`);
    const t = await createImageBitmap(await e.blob(), {
      premultiplyAlpha: "none",
      colorSpaceConversion: "none"
    }), i = new OffscreenCanvas(t.width, t.height).getContext("2d");
    i.drawImage(t, 0, 0);
    const o = i.getImageData(0, 0, t.width, t.height);
    return Vp(o.data), {
      width: o.width,
      height: o.height,
      data: o.data
    };
  }
  function Vp(n) {
    for (let i = 3; i < n.length; i += 4) if (n[i] < 255) return;
    const [e, t, r] = [
      n[0],
      n[1],
      n[2]
    ];
    for (let i = 0; i < n.length; i += 4) n[i] === e && n[i + 1] === t && n[i + 2] === r && (n[i + 3] = 0);
  }
  const Iu = 9, ra = Iu * 4, Yp = `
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
  class qp {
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
        code: Yp
      });
      this.pipeline = e.createRenderPipeline({
        layout: "auto",
        vertex: {
          module: r,
          entryPoint: "vs",
          buffers: [
            {
              arrayStride: ra * 4,
              stepMode: "instance",
              attributes: Array.from({
                length: Iu
              }, (i, o) => ({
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
    encode(e, t, r, i, o) {
      var _a2;
      if (!o.length) return;
      this.device.queue.writeBuffer(this.frameBuffer, 0, new Float32Array([
        t,
        r,
        i,
        0
      ]));
      const c = new Float32Array(o.length * ra);
      o.forEach((h, f) => {
        const b = f * ra;
        c.set([
          h.l,
          h.t,
          h.r,
          h.b,
          h.inner,
          h.code,
          h.outer,
          h.dash
        ], b), c.set(h.innerTL, b + 8), c.set(h.innerBR, b + 12), c.set(h.code1, b + 16), c.set(h.code2, b + 20), c.set(h.outerTL, b + 24), c.set(h.outerBR, b + 28), c.set([
          h.march ?? 0,
          0,
          0,
          0
        ], b + 32);
      });
      const d = c.byteLength;
      (!this.buffer || this.buffer.size < d) && ((_a2 = this.buffer) == null ? void 0 : _a2.destroy(), this.buffer = this.device.createBuffer({
        size: Math.max(1024, 2 ** Math.ceil(Math.log2(d))),
        usage: GPUBufferUsage.VERTEX | GPUBufferUsage.COPY_DST
      })), this.device.queue.writeBuffer(this.buffer, 0, c), e.setPipeline(this.pipeline), e.setBindGroup(0, this.bindGroup), e.setVertexBuffer(0, this.buffer), e.draw(6, o.length);
    }
  }
  function jp() {
    return {
      sprites: [],
      extra: [],
      tileCursors: [],
      pointers: [],
      cursorScale: "auto",
      cursorSteps: op,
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
  function Xp(n, e, t) {
    const r = n.atlasWidth ?? e - n.atlasX, i = n.atlasHeight ?? t - n.atlasY, o = Math.max(1, Math.floor(r / n.strideX)), c = Math.max(1, Math.floor(i / n.strideY)), d = o * c, h = n.tileCount ?? d, f = n.tilesPerSet ?? h, b = Math.max(1, Math.ceil(f / o)), v = Math.max(1, Math.floor(i / (b * n.strideY)));
    return {
      tilesPerRow: o,
      tilesPerSet: f,
      rowsPerSet: b,
      setsPerTexture: v,
      tileCount: h
    };
  }
  class kr extends fl {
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
      __publicField(this, "overlays", jp());
      __publicField(this, "onNeedsRender", null);
      __publicField(this, "throbPeriod", 0.6);
    }
    async initialize(e, t, r, i, o, c, d, h, f) {
      await super.initialize(e, t, r, i, o, c, d, h, f), this.zoom = 1;
      const b = navigator.gpu;
      if (!b) throw new Error("WebGPU is not available in this browser.");
      const v = await b.requestAdapter();
      if (!v) throw new Error("WebGPU adapter unavailable.");
      this.device = await v.requestDevice(), this.presentationFormat = b.getPreferredCanvasFormat(), this.context = t, this.context.configure({
        device: this.device,
        format: this.presentationFormat,
        alphaMode: "opaque"
      }), this.uniformBuffer = this.device.createBuffer({
        size: 7 * 16,
        usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST
      }), this.mapTexture = this.createUint16Texture(this.mapHeight, this.mapWidth), this.mopTexture = this.createUint16Texture(this.mapHeight, this.mapWidth), this.pipeline = this.createPipeline(), this.overlayGpu = new zp(this.device, this.presentationFormat), this.frameGpu = new qp(this.device, this.presentationFormat), this.overlayGpu.onSheetLoaded = () => {
        var _a2;
        return (_a2 = this.onNeedsRender) == null ? void 0 : _a2.call(this);
      }, this.tileLayersGpu = await Promise.all(this.tileLayers.map((g) => g.url ? this.loadTileLayer(g) : null));
    }
    render() {
      var _a2, _b2, _c2;
      if (!this.canvas || !this.context || !this.device || !this.pipeline || !this.uniformBuffer || !this.mapTexture || !this.mopTexture) throw new Error("WebGPUTileRenderer is not initialized.");
      const e = this.tileLayersGpu[this.tileLayer] ?? this.tileLayersGpu.find((b) => b !== null);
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
      }), i = this.device.createCommandEncoder(), o = i.beginRenderPass({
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
      const c = this.overlays, d = this.canvas.width, h = this.canvas.height;
      (_a2 = this.overlayGpu) == null ? void 0 : _a2.encode(o, d, h, [
        {
          name: "sprites",
          quads: c.show.sprites ? c.sprites : []
        },
        ...c.extra
      ], 0);
      const f = performance.now() / 1e3;
      c.show.tileCursors && ((_b2 = this.frameGpu) == null ? void 0 : _b2.encode(o, d, h, f, this.tileCursorLayer(f))), (_c2 = this.overlayGpu) == null ? void 0 : _c2.encode(o, d, h, [
        {
          name: "pointers",
          quads: c.show.pointers ? this.pointerLayer() : []
        }
      ], 1), o.end(), this.device.queue.submit([
        i.finish()
      ]);
    }
    cursorUnit() {
      const e = this.overlays;
      return e.cursorScale !== "auto" ? Math.max(1, Math.round(e.cursorScale)) : rp(this.devicePixelsPerTile(), e.cursorSteps);
    }
    animating() {
      return this.overlays.show.tileCursors && this.overlays.tileCursors.some((e) => !!e.march || !!e.throb);
    }
    tileCursorLayer(e) {
      const t = this.overlays, r = hc[t.palette] ?? hc.x11, i = this.cursorUnit(), o = t.cursorStyle, c = 0.5 - 0.5 * Math.cos(2 * Math.PI * e / this.throbPeriod);
      return t.tileCursors.map((d) => {
        const [h, f] = this.worldTileToDevice(d.tileX, d.tileY), [b, v] = this.worldTileToDevice(d.tileX + d.tilesW, d.tileY + d.tilesH), g = i + Math.round((d.throb ?? 0) * i * c), S = ip(d, r, o.look ?? "bevel");
        return {
          l: Cs(h),
          t: Cs(f),
          r: Cs(b),
          b: Cs(v),
          inner: (o.inner ?? 1) * g,
          code: (o.color ?? 1) * g,
          outer: (o.outer ?? 1) * g,
          dash: S.dashed ? (o.dash ?? 4) * i : 0,
          march: (d.march ?? 0) * i,
          ...S
        };
      });
    }
    pointerLayer() {
      const e = this.overlays, t = e.pointerScale === "auto" ? Math.max(1, Math.round(this.backingStoreScale())) : e.pointerScale;
      return e.pointers.flatMap((r) => sp(r, t));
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
    uploadUint16Texture(e, t, r, i) {
      const o = Gp(r * 2, 256), c = new Uint8Array(o * i), d = new Uint8Array(t.buffer, t.byteOffset, t.byteLength);
      for (let h = 0; h < i; h += 1) c.set(d.subarray(h * r * 2, (h + 1) * r * 2), h * o);
      this.device.queue.writeTexture({
        texture: e
      }, c, {
        bytesPerRow: o,
        rowsPerImage: i
      }, [
        r,
        i,
        1
      ]);
    }
    async loadTileLayer(e) {
      const t = await Kp(e.url), r = this.device.createTexture({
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
        info: Xp(e, t.width, t.height)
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
  function Gp(n, e) {
    return Math.ceil(n / e) * e;
  }
  async function Kp(n) {
    const e = await new Promise((t, r) => {
      const i = new Image();
      i.onload = () => t(i), i.onerror = () => r(new Error(`Failed to load tile texture: ${n}`)), i.src = n;
    });
    return createImageBitmap(e);
  }
  const Jp = [
    "webgpu",
    "canvas"
  ];
  function Ru(n, e = {}) {
    const t = e.prefer ?? Jp;
    for (const r of t) {
      if (r === "webgpu" && typeof navigator < "u" && navigator.gpu) {
        const i = n.getContext("webgpu");
        if (i) return {
          backend: "webgpu",
          renderer: new kr(),
          context: i,
          webglContext: null
        };
      }
      if (r === "webgl") {
        const i = n.getContext("webgl2");
        if (i) return {
          backend: "webgl",
          renderer: new Bp(),
          context: i,
          webglContext: i
        };
      }
      if (r === "canvas") {
        const i = n.getContext("2d");
        if (i) return {
          backend: "canvas",
          renderer: new Op(),
          context: i,
          webglContext: null
        };
      }
    }
    return null;
  }
  let Lu = K(It([])), Ou = K(It([]));
  function Zp(n) {
    I(Ou, n, true);
  }
  function Qp(n) {
    I(Lu, n, true);
  }
  function is() {
    return [
      ...a(Ou),
      ...a(Lu)
    ].sort((n, e) => (n.zIndex ?? 0) - (e.zIndex ?? 0));
  }
  const em = [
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
  function tm(n, e) {
    let t = e.year - n.year;
    t < 0 && (t = 1), t > 9 && (t = 9);
    let r = e.month - n.month + 12 * t;
    r > 11 && (r = 11), (r === 1 || r < 0) && (r = 0);
    const i = [];
    for (let c = 0, d = n.month; c < r; c++, d = (d + 1) % 12) i.push(d);
    const o = [];
    if (r && e.year !== n.year) for (let c = Math.max(n.year, e.year - 10); c < e.year; c++) o.push(c);
    return {
      months: i,
      years: o
    };
  }
  const wo = {
    fullSpeedScreenPxPerSec: 2400,
    rampMs: 2e3,
    minFactor: 0.15,
    curve: "smoothstep"
  };
  function nm(n, e) {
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
  function rm(n, e = wo) {
    if (e.rampMs <= 0) return 1;
    const t = nm(n / e.rampMs, e.curve);
    return e.minFactor + (1 - e.minFactor) * t;
  }
  const im = {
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
  function sm(n, e, t, r = wo) {
    const i = rm(e, r), o = r.fullSpeedScreenPxPerSec * i, [c, d] = im[n];
    return {
      screenDx: c * o * t,
      screenDy: d * o * t
    };
  }
  function om(n, e, t = wo) {
    let r = 0, i = 0;
    for (const o of Object.keys(n)) {
      const c = n[o];
      if (c == null) continue;
      const d = sm(o, c, e, t);
      r += d.screenDx, i += d.screenDy;
    }
    return {
      screenDx: r,
      screenDy: i
    };
  }
  function am(n, e, t, r = 1, i = 1) {
    const o = n.worldTileToScreenRect(e, t, r, i);
    return {
      x: o.x,
      y: o.y,
      w: o.w,
      h: o.h
    };
  }
  const lm = {
    edgePx: 64,
    maxVelocityPxPerSec: 1200,
    ramp: (n) => n * n
  };
  function Rs(n, e) {
    return n >= e.edgePx ? 0 : e.ramp(Math.min(1, Math.max(0, (e.edgePx - n) / e.edgePx)));
  }
  function cm(n, e, t, r, i = lm) {
    const o = (Rs(t - n, i) - Rs(n, i)) * i.maxVelocityPxPerSec, c = (Rs(r - e, i) - Rs(e, i)) * i.maxVelocityPxPerSec;
    return {
      vx: o,
      vy: c
    };
  }
  class Fu {
    constructor(e) {
      this.urlOf = e, this.context = null, this.buffers = /* @__PURE__ */ new Map(), this.volume = 1, this.enabled = true, this.cutSource = null, this.cutAsked = 0;
    }
    unlock() {
      typeof AudioContext > "u" || (this.context ?? (this.context = new AudioContext()), this.context.state === "suspended" && this.context.resume());
    }
    buffer(e) {
      let t = this.buffers.get(e);
      if (!t) {
        const r = this.context;
        t = fetch(this.urlOf(e)).then((i) => i.ok ? i.arrayBuffer() : Promise.reject(new Error(String(i.status)))).then((i) => r.decodeAudioData(i)).catch(() => null), this.buffers.set(e, t);
      }
      return t;
    }
    play(e, t = {}) {
      if (!this.enabled || !this.context || this.context.state !== "running") return Promise.resolve(false);
      const r = this.context, i = t.cut ? ++this.cutAsked : 0;
      return t.cut && this.stopCut(), this.buffer(e).then((o) => {
        if (!o || t.cut && i !== this.cutAsked) return false;
        const c = r.createBufferSource();
        c.buffer = o, c.playbackRate.value = t.speed ?? 1;
        const d = r.createGain();
        return d.gain.value = Math.max(0, Math.min(1, (t.volume ?? 1) * this.volume)), c.connect(d).connect(r.destination), c.start(), t.cut && (this.cutSource = c), true;
      });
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
  const Ua = "cabinet-voice", yc = [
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
  ], wc = [
    ...yc.map((n) => new RegExp(`^${n} \\((Premium|Enhanced)\\)`)),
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
    ...yc.map((n) => new RegExp(`^${n}\\b`)),
    /^Microsoft (Zira|Hazel|Susan)\b/
  ], um = /^(Albert|Bad News|Bahh|Bells|Boing|Bubbles|Cellos|Deranged|Good News|Hysterical|Jester|Junior|Organ|Pipe Organ|Superstar|Trinoids|Whisper|Wobble|Zarvox|Ralph|Fred|Grandma|Grandpa|Eddy|Flo|Reed|Rocko|Sandy|Shelley)\b/, bc = (n) => {
    const e = wc.findIndex((r) => r.test(n.name)), t = e < 0 ? wc.length + (um.test(n.name) ? 1 : 0) : e;
    return (n.localService === false ? 1e3 : 0) + t;
  }, _c = [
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
  ], Ba = "cabinet-voice-you", Gr = {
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
  }, Et = It({
    name: "",
    you: "",
    voices: [],
    volume: Gr.volume.normal,
    rate: Gr.rate.normal,
    pitch: Gr.pitch.normal
  });
  let Sc = false;
  function kc() {
    var _a2;
    const n = ((_a2 = globalThis.speechSynthesis) == null ? void 0 : _a2.getVoices()) ?? [];
    Et.voices = n.filter((e) => /^en\b/i.test(e.lang)).sort((e, t) => bc(e) - bc(t) || e.name.localeCompare(t.name));
  }
  function Nr() {
    if (!(Sc || typeof window > "u" || !globalThis.speechSynthesis)) {
      Sc = true, Et.name = localStorage.getItem(Ua) ?? "", Et.you = localStorage.getItem(Ba) ?? "";
      for (const [n, e] of Object.entries(Gr)) {
        const t = Number(localStorage.getItem(e.key) ?? NaN);
        Et[n] = Number.isFinite(t) ? Math.min(e.max, Math.max(e.min, t)) : e.normal;
      }
      kc(), speechSynthesis.addEventListener("voiceschanged", kc);
    }
  }
  function xc(n, e) {
    const t = Gr[n];
    Et[n] = Math.min(t.max, Math.max(t.min, e)), Et[n] === t.normal ? localStorage.removeItem(t.key) : localStorage.setItem(t.key, String(Et[n]));
  }
  function dm() {
    return Nr(), {
      volume: Et.volume,
      rate: Et.rate,
      pitch: Et.pitch
    };
  }
  function fm(n) {
    Et.name = n, n ? localStorage.setItem(Ua, n) : localStorage.removeItem(Ua);
  }
  function $a() {
    return Nr(), Et.voices.find((n) => n.name === Et.name) ?? Et.voices[0] ?? null;
  }
  function Tc() {
    return Nr(), Et.voices.find((n) => n.localService !== false) ?? null;
  }
  const hm = () => {
    var _a2;
    return ((_a2 = Et.voices[0]) == null ? void 0 : _a2.name) ?? "";
  }, pm = () => {
    var _a2;
    return ((_a2 = Nu()) == null ? void 0 : _a2.name) ?? "";
  };
  function mm(n) {
    Et.you = n, n ? localStorage.setItem(Ba, n) : localStorage.removeItem(Ba);
  }
  function Nu() {
    var _a2;
    Nr();
    const n = (_a2 = $a()) == null ? void 0 : _a2.name, e = Et.voices.filter((r) => r.name !== n), t = (r) => {
      const i = _c.findIndex((o) => o.test(r.name));
      return i < 0 ? _c.length : i;
    };
    return [
      ...e
    ].sort((r, i) => t(r) - t(i))[0] ?? $a();
  }
  function gm() {
    return Nr(), Et.voices.find((n) => n.name === Et.you) ?? Nu();
  }
  function ss(n, e = $a()) {
    const t = new SpeechSynthesisUtterance(n);
    return e && (t.voice = e, t.lang = e.lang), Object.assign(t, dm()), t;
  }
  const vm = (n) => ss(n, gm()), hl = [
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
  ], pl = hl.flatMap((n) => n.tools), ds = Object.fromEntries(pl.map((n) => [
    n.id,
    n
  ])), ym = Object.fromEntries(pl.filter((n) => n.shortcut && !n.disabled).map((n) => [
    n.shortcut.toLowerCase(),
    n.id
  ]));
  function ml(n) {
    return "$" + n.cost.toLocaleString("en-US");
  }
  function Du(n) {
    return `${n.label} ${ml(n)}`;
  }
  function wm(n, e) {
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
  const Uu = {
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
  }, bm = {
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
  function _m(n, e, t, r) {
    const i = bm[n];
    if (!i) return false;
    const o = lo(e, t, n);
    for (let c = o.y; c < o.y + o.h; c++) for (let d = o.x; d < o.x + o.w; d++) {
      const h = r(d, c);
      if (h !== null && h >= i[0] && h <= i[1]) return true;
    }
    return false;
  }
  const Sm = (n) => Uu[n] ?? 1;
  function lo(n, e, t) {
    const r = Uu[t];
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
  function km(n, e, t = false) {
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
  function xm(n, e, t, r, i = false) {
    const o = typeof e == "number" ? e : e.value, c = n.ToolResult;
    if (i && o !== c.TOOLRESULT_NO_MONEY.value) return null;
    if (o === c.TOOLRESULT_NO_MONEY.value) return "Not enough money";
    if (o === c.TOOLRESULT_NEED_BULLDOZE.value) return "Bulldoze first";
    if (o !== c.TOOLRESULT_FAILED.value || t === "query") return null;
    if (t === "bulldoze") {
      const d = n.Tiles;
      return r === void 0 || r === d.DIRT.value ? null : r >= d.WATER_LOW.value && r <= d.WATER_HIGH.value ? "Can't bulldoze water" : null;
    }
    return "Can't build here";
  }
  const Bu = "micropolis-sound";
  function Tm() {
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
      const e = JSON.parse(((_a2 = globalThis.localStorage) == null ? void 0 : _a2.getItem(Bu)) ?? "{}");
      return typeof e.speakPies == "boolean" && e.speech === void 0 && (e.speech = e.speakPies), delete e.speakPies, {
        ...n,
        ...e
      };
    } catch {
      return n;
    }
  }
  const Nt = It(Tm()), Qn = new Fu((n) => `/sounds/${n}.mp3`), ki = new Fu((n) => `/sounds/${n}.mp3`), Em = {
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
  }, Am = {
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
  function Pm(n) {
    return Am[n] ?? null;
  }
  const gl = (n) => `tools.${n}.label`;
  function Mm(n) {
    return typeof n.action == "string" && n.action in ds ? gl(n.action) : n.submenu && n.label ? `pies.${n.label.toLowerCase()}.label` : null;
  }
  const ir = It({
    last: ""
  });
  function Cm() {
    if (!Nt.speech) {
      ir.last = "Speech is off";
      return;
    }
    if (Nt.speechSource === "synth" && !globalThis.speechSynthesis) {
      ir.last = "This browser has no speech synthesizer";
      return;
    }
    ir.last = "Trying\u2026", mr = {
      token: "",
      at: 0,
      heard: false
    }, vl(gl("road"), "Road"), setTimeout(() => {
      ir.last === "Trying\u2026" && (ir.last = "Nothing started in two seconds: the synthesizer may be stuck. Reloading the page usually frees it.");
    }, 2e3);
  }
  let mr = {
    token: "",
    at: 0,
    heard: false
  };
  const Im = 2e3;
  function vl(n, e, t = 1) {
    if (!Nt.speech || !e) return;
    ki.stopCut();
    const r = {
      token: n ?? e,
      at: performance.now(),
      heard: false
    };
    mr = r;
    const i = Nt.speechSource === "custom" && n ? Pm(n) : null;
    if (!i) return Wa(e, t, r);
    $u(), ki.play(i, {
      cut: true,
      volume: Et.volume * t
    }).then((o) => {
      mr === r && (o ? (r.heard = true, ir.last = `Recording said "${e}"`) : Wa(e, t, r));
    });
  }
  function $u() {
    const n = globalThis.speechSynthesis;
    return !n || !(n.speaking || n.pending) ? false : (n.cancel(), true);
  }
  function Wa(n, e, t) {
    const r = globalThis.speechSynthesis;
    if (!r) return;
    const i = (o = false) => {
      if (mr !== t) return;
      const c = o ? ss(n, Tc() ?? void 0) : ss(n);
      c.onend = () => {
      }, c.volume *= e, c.onstart = () => {
        t.heard = true, ir.last = `Synthesizer said "${n}"${c.voice ? ` (${c.voice.name})` : ""}`;
      }, c.onerror = (d) => {
        d.error !== "interrupted" && d.error !== "canceled" && (ir.last = `Synthesizer could not say "${n}": ${d.error}`);
      }, r.paused && r.resume(), r.speak(c), !o && c.voice && c.voice.localService === false && Tc() && setTimeout(() => {
        mr !== t || t.heard || (r.cancel(), setTimeout(() => i(true), 30));
      }, 1e3);
    };
    $u() ? setTimeout(() => i(), 30) : i();
  }
  function Wu() {
    var _a2;
    Qn.enabled = Nt.effects, Qn.volume = Nt.volume, ki.enabled = Nt.speech;
    try {
      (_a2 = globalThis.localStorage) == null ? void 0 : _a2.setItem(Bu, JSON.stringify(Nt));
    } catch {
    }
  }
  function Wr(n) {
    var _a2;
    Object.assign(Nt, n), Wu(), (n.speech === false || n.speechSource) && ((_a2 = globalThis.speechSynthesis) == null ? void 0 : _a2.cancel(), ki.stopCut());
  }
  function Rm() {
    Wu(), Nr();
    const n = () => {
      Qn.unlock(), ki.unlock();
    };
    return addEventListener("pointerdown", n, {
      capture: true
    }), addEventListener("keydown", n, {
      capture: true
    }), G.registerSound((e, t) => {
      Qn.play(t.replace("-", ""));
    }), () => {
      removeEventListener("pointerdown", n, {
        capture: true
      }), removeEventListener("keydown", n, {
        capture: true
      }), G.registerSound(null);
    };
  }
  function Lm(n) {
    const e = Em[n];
    e && Qn.play(e[0], {
      speed: e[1] / 100
    });
  }
  function Om(n) {
    var _a2;
    const e = gl(n);
    mr.token === e && mr.heard && performance.now() - mr.at < Im || vl(e, ((_a2 = ds[n]) == null ? void 0 : _a2.label) ?? n);
  }
  const Ec = 0.6, Fm = 1.8;
  function zu() {
    if (!Nt.sorry) {
      Qn.play("bop", {
        volume: 0.5,
        speed: 0.6
      });
      return;
    }
    const n = Ec * (Fm / Ec) ** Math.random();
    Qn.play("Sorry", {
      speed: n
    });
  }
  function yl(n) {
    if (!n) return;
    if (!Nt.speech) {
      Qn.play("woosh", {
        volume: 0.4
      });
      return;
    }
    const e = n.label ?? "";
    vl(Mm(n), n.submenu && e ? `${e}?` : e, n.disabled ? Nt.disabledVolume : 1);
  }
  function Nm() {
    const n = {
      token: "thanks",
      at: performance.now(),
      heard: false
    };
    mr = n, ki.stopCut(), Wa("Thank you!", 1, n);
  }
  function Dm() {
    Qn.play("bop", {
      volume: 0.8,
      speed: 0.7
    });
  }
  function wl() {
    Qn.play("bop", {
      volume: 0.6
    });
  }
  function bl() {
    Qn.play("oop", {
      volume: 0.8
    });
  }
  function Um(n, e, t = 1) {
    const [r, i] = n, [o, c] = e, d = o - r, h = c - i;
    if (d === 0 && h === 0) return [];
    const f = [];
    if (t <= 1) {
      let v = r, g = i;
      const S = Math.sign(d), T = Math.sign(h), w = Math.abs(d), x = Math.abs(h);
      let O = 0, P = 0;
      for (; O < w || P < x; ) P >= x || O < w && (O + 0.5) / w < (P + 0.5) / x ? (v += S, O++) : (g += T, P++), f.push([
        v,
        g
      ]);
      return f;
    }
    const b = Math.ceil(Math.max(Math.abs(d), Math.abs(h)) / t);
    for (let v = 1; v <= b; v++) {
      const g = v / b, S = [
        Math.round(r + d * g),
        Math.round(i + h * g)
      ], T = f[f.length - 1];
      (!T || T[0] !== S[0] || T[1] !== S[1]) && f.push(S);
    }
    return f;
  }
  const _l = "smoke-puff", Bm = 1, $m = "airplane", Wm = 3, zm = "x11-sprite-plane.png", Hm = 48, Vm = 48, Ym = {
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
  }, qm = [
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
  ], jm = {
    schema_version: Bm,
    id: $m,
    engineType: Wm,
    sheet: zm,
    frameWidth: Hm,
    frameHeight: Vm,
    defaultMeasurements: Ym,
    frames: qm
  }, Xm = 1, Gm = "helicopter", Km = 2, Jm = "x11-sprite-chopper.png", Zm = 32, Qm = 32, eg = {
    hotspot: {
      kind: "attachment",
      x: 40,
      y: -8
    }
  }, tg = [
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
  ], ng = {
    schema_version: Xm,
    id: Gm,
    engineType: Km,
    sheet: Jm,
    frameWidth: Zm,
    frameHeight: Qm,
    defaultMeasurements: eg,
    frames: tg
  }, rg = 1, ig = "train", sg = 1, og = "x11-sprite-train.png", ag = 32, lg = 32, cg = {
    hotspot: {
      kind: "attachment",
      x: 40,
      y: -8
    }
  }, ug = [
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
  ], dg = {
    schema_version: rg,
    id: ig,
    engineType: sg,
    sheet: og,
    frameWidth: ag,
    frameHeight: lg,
    defaultMeasurements: cg,
    frames: ug
  }, fg = 1, hg = "ship", pg = 4, mg = "x11-sprite-ship.png", gg = 48, vg = 48, yg = {
    hotspot: {
      kind: "attachment",
      x: 48,
      y: 0
    }
  }, wg = [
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
  ], bg = {
    schema_version: fg,
    id: hg,
    engineType: pg,
    sheet: mg,
    frameWidth: gg,
    frameHeight: vg,
    defaultMeasurements: yg,
    frames: wg
  }, _g = 1, Sg = "monster", kg = 5, xg = "x11-sprite-monster.png", Tg = 48, Eg = 48, Ag = {
    hotspot: {
      kind: "attachment",
      x: 40,
      y: 16
    }
  }, Pg = [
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
  ], Mg = {
    schema_version: _g,
    id: Sg,
    engineType: kg,
    sheet: xg,
    frameWidth: Tg,
    frameHeight: Eg,
    defaultMeasurements: Ag,
    frames: Pg
  }, Cg = 1, Ig = "tornado", Rg = 6, Lg = "x11-sprite-tornado.png", Og = 48, Fg = 48, Ng = {
    hotspot: {
      kind: "attachment",
      x: 40,
      y: 36
    }
  }, Dg = [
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
  ], Ug = {
    schema_version: Cg,
    id: Ig,
    engineType: Rg,
    sheet: Lg,
    frameWidth: Og,
    frameHeight: Fg,
    defaultMeasurements: Ng,
    frames: Dg
  }, Bg = 1, $g = "explosion", Wg = 7, zg = "x11-sprite-explode.png", Hg = 48, Vg = 48, Yg = {
    hotspot: {
      kind: "attachment",
      x: 40,
      y: 16
    }
  }, qg = [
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
  ], jg = {
    schema_version: Bg,
    id: $g,
    engineType: Wg,
    sheet: zg,
    frameWidth: Hg,
    frameHeight: Vg,
    defaultMeasurements: Yg,
    frames: qg
  }, Xg = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAhAAAAAwCAYAAABAM0OWAAAOXElEQVR42u1d7XXjKhAd3tkmsg2kDEtlpAGnDKQynAZchlAZbiApg/cjHi3GfAgJoUGee05Odp3EBsTM3LnAAMBgMBgMBoORCMFDwGDkwzAMuus6aJpmek0pBUqN0DSnp9e7roO2bdkOGQwGw8TpdNI8CoxXgvZASqmHYXh6fRgGthEGg1El/tuaPDCJYLwSlFLO103lgXH8xAm/eDQYjBWZGGdY7FBiONoccSkNtgIxDEPVtsF2Hbd3rbU+nU5aSsljxWCkOtBXD5xSygdHwgTCP1eOGJBchKF24nD0Z5aLQGittZFHMYlgMFIczD1Y6mEYXtJ4pJST80BHwgTC7WiPHIyQMKACcTRixHM6njwwiWAwFmYor0ggTPKAZIqdh588HJlAYD+P1D97iYZJhNsHoO0ziWAwEh3M+fz9kgTCRR5eVYV5dfIAAHA+fx+yj0wi5pMIe6yO6gseOgmgD9OfA/RlK2x2CuPr6+9LOoyu6wDg3278rutAKQV93/NZfwDQGrTvpMKRHKmLNB5pGcOGUgq0pulo9VNsK4O+74VSCq7X94fTOV3XQS4SQSnAoe9DQ68dU38084fiBOJ8/qbv6Cf724Y8oOMoSR4oZwG/Wap+cDRKqUMXUjoqkW7bVthBEUDTPLZtmPhDkCtEIt7eLtC2bTYSYSoaEyvX+0c5+6gyhTbl7A+rJqxAPE7uyf7WSeku8tC2Lby9XYorD1SzgNPppE1VprQj3ws1EOkcc86c/5RIhB3E9ggKfd8LKeUqJQL3UQ3DoH19qD1gk48XrJqUAfU9EDoAbO9cJ2jvecC+79VnVw0CCuTBN9ZHlPT1r/lqKaU290BIKQ+1nupa36e2J4JS5c+7T5i9JwKPfvuqmFLbV+Fr41Hmdy1trn3cscgM6U2UZuCPEQmfM3SRB7gHDkpGTM2p2DURco4XBcOx9kA8zKc9A1jOsTE3CPqIxN7kkGKbkFT6SEQKaaC2Cdk8fXcEAmHHiBo2Ch9i7Gs5hZFioDaZoKY8UMwC7LaYioNZrU9Kqa26GasNnooDshWIvTPxNW0w3wPH2rQJF5HYmzCZ7aASbENKRCyxoXyXiq/ttZ7QoajyzCX2VY99DQpEKonwGTkV5YFqFhCqvmiSCBzbpe19eo4ElgpcCsQujtDyhUuCjusZ+dQ5ChU3fctmVHxRSIlI8UUl7HQtgdhzOXdNn+z+GAUSmfSwAhGf+D5joKg81JoFuArtpBIAqmuvVBSItZkrEpCaJN2QTVNqo0+JmIOt7HBpwA0lY3vM/bVF3Hx32uzRj7lEqMZll+oJhM/JziEPVJSHWD9qUoFSlAifs6UUICgtYaTOCV9Qo7z5FR3uVnaQU2FZokRsMY9s37bGjqnsPcE+remPa0mudFBO6Yfd5hpUkyfjNe/BSD3VQDVr2VJ5yO2QfBknxWdgr1GnOMlQxkNlPlHbA7FkrFzkgfImrZAdr7WxnOvLVpXaWSRiq0CcgyBSOykSIEX/Nv7e/50yj0rHs1QCUXLc/+QkDk3TAH59fv4AwG36+b0io1ZKwTiOJAsH9X0vmqZ5Omdtn3MH+K3zIKWEpmlAKaXX9AmrVeIEWFNYyXdGHJ/LOI6kxhzH9j6OU/vv4619dTSklN7z8JQqXX59/YXLZf84a46tayxD42wX/rKeEbkExtXPUP/X2NpaezLbdL2+A8Dj+Nq+Z4eia3oYhn/tbVtQw+BsR2yMS9ul+XlN0zh9q7r3zRecXW1GXwozl1m7rlsV88w23PsA5jOZ016llPbZ65r2/cllsMagTo7z42NwDjxlItG2rTCLtbjIw/X6PpGHXI6oRMDIQXa2IG0AoLu+h0brWSQiVExnKyertdZIdOzPM0mQ/frPz2eQ+Pj+3vyZEELknte2A2ma5sm5esmDENBJSbI8u+2HctpYaN6tsXv8rtQF2raHYRjA5X+2HG878BgBF9YGXHOeQcLepvWBd5zGDhOU3M8wJU4u7Qu2Hcc2JPwtTaqGYdBLxvvPmgFxEQfEbwW+W9DIqRKJtm0Fyj4h5WGLzN7HlHOQEqoqRN/3AqTUnScLM0lEzAFsmeW4GLwvG8fXbQXCtpdQNp/b0YUyRHveucjD9foOTQNkyYNPfZg7P4Zh0Jhhm76gRFvnKBHbZuvjkxL4e7/JvurZ0sD2O6Yn6LrnMS6phLRtC6fTaRWJwOfRNM2kVqMKYRI8+/+u111/syYeJBOIueuePgXC838NAFkyrS0Chk95ML9vmdmbbD8kIc6RESmqEEgi+r4HKaW+Xj+dJCIWVE2WvjV842y/7itl7fr7LWR21/iESIRNnE3y8PZ2ASHKEIfT6aSXBs3QHLg7Yq8PUx5p2EVc1841nz/0KREQWNJbn7j8C7aWX9sriZsC79Lga5J1s4z++/sVvr7+TraJ1y6cz9/T6ymv+X7ncnmD0+k0EcA1CgQ+i3EcRdM0WkoJSimQUj7MR58yju1A0uAgGNsuYaRumAopELHP2JtI+O62cJGHHJliQD4UPgcX2lATM/pUKTGHnJhCJKQEJ4mIBZRN1SwhHurLh4KwTaRdeyBmy+wZTWEcR6GUimbpPvJQQnVA4uBa0tkDWmttElMzO1dqXPx45syfmBqXl0A0ziW49/frNI/NgLsmsPrew/xuBjycuxlIifjt60X/Bt4L+vv7b1wAX//n62/3RPhmJMQ3uN1O8PFh/+zxd5S6TX3ItQfiHh8fSIAZJ1wbJo0Yln3eRN9QA+glF3OYnTQlmBSHLWa0rwR5QAfqIg+m011q2FqD7jr5JB8mj9mGQPmsFJG4b+x7yMJiROK+PLNp21KJ9OfnD1wubw/Z/9xnugWRNi81c81hx02pIAstWeDOdhyncRyBwkGP0HgtmW9IkkLzwNj34LSBvu+F1lrnmiOuJau2bQXu/VlDiubYbizor+mTY1/UtDE0pOiGNmqX8oNmsjhnLPB3TeVly7bGFQjLgNOk21v097zvqXXW7CsWFIQQIqQ8zMkcli4N+OTDHDIpFTlxmRIhdWxn+lzVJZ8Q8TspU5byUk9hbK3AuezNRR5wya7UfodxHIVNIpCExTLWOVnt3O92xn27dQ+b8SzCujrbdz0fHHOfDaCCqAF07kTLDLh2thtZQo2qWyVPkYSWNM12+trkShi3Dsg5xsxu767L1XohwKoDkVoyutQZc1eVPV+dh63OObvOYGPdhvP5W5/P3xoAnv699vuc38Hz7mabSqpBc8/I71VjIXbxkV0HwlWYZq9z5ZEiUdoY/+KwL+qa82XO09AX9mvOl92mHHMu5EdcS5Nzik3lmMe+mglzS8TXcGPo2udUW1Xlrf1KfAlj4fG1z88f+Pi4PWSHexxfmyNH+45qutZ9tzhC6JMPzZ8vYZ85pcTS2QOOM2YRPz+f8PFx8y5nlFi+iDlg16kkIQTo+/FUcwkD/79HhmAuY/iUB3PJrvSzX9OvOftkfIrKnFMYZrBesmwZ8h+h95NS6pgNrPGXJmlY+qxNm3X59BrmUMwvl1Yf1rZ5b7+4uBNA/DKtNRUmc1e6i5WRfbgyOVA5Dd9rTqZWE/OPVeujVOnUViRcCsTe7cU2hpQH+5puyqWr59pmrB+YYYdU0LWVKNcorqGqrRSqglK7CyNXjKipD3Ypa6gRpuRGmUC4yEOqMedYeoldZGNLiKHPqF1GDJXiDkm5FLNhLOm+11JFyjibxNkmDzU5UN89GDmJ0Jr3WmOTUsrJ/lOeTanbUUO2W2scq+1iqurJAwUFYo7BeMlDwuVYuS5yymngsQttKBtBjPzElAiK/aFyF0aMPPiUB8q3WZZSCLfKaJe0x/ZbthIXyka37n9tNwGn+qPa2lw1gdhLgXAZjG00pnxrG1lqW6ldJV2rjJh6pXoNSgRFArFEeahNxdr6Ns7FBMLiEEuDublkYauXoWe4NXmi5gtzJaI19WOy78Q6P6xARCayy7gMmRmy7qre8eHVdhvnHOWhViUCM3sqBGKt8lCTLB0ipHu2a4t5in4s9PxK2L5P/ayZQFSfzbMCsdyofI4Pg2lOo8p5pCqHg6ola0wJWLiHAJ8bdSWCkgIRUh7MIJRy5JoyifDZP4W5sYWPMFWXvdbuXfOm9jjGBKKwYdjZobn7fG8nYi5bbGFUFCZaTeuQc3bM26QhpHZRCxRUFIiQ8hDKaOeQCcrLGUfa0JcawPGZl7T7oxEICoryaxGI3/qR2qVA7PUQkETEjkoe0YlQNuS5xCFV8aIU3CgoEDHlYY79zCES1G2htuOoeey+rM+15xpHRMZiBcImEPvufoaXyURqWofMmSFSVCL2ViBSlYejkNPQHHsVArGH4khlHxijHP7b6o3x9jUKEAIElUupSsGqhkiyEpkQQuB9J+KOpdXq7ndnwPX6/lD/vus62JNE+K7zLkEect9t0bYtPiYxGRbRufVKsKtb7lV9UJjY4SJExoEIxF6O04f7PeoPRnbkpYxaIO5+J8d79X0v3t4u0LYtGRKxB5H2lEbPeiV3LUHCnlsULqfbOnGornQxg+EgEEWqn6UiVvWxdvA6JJ09EXvsgVi75+GIiJWnPoICcfS9XYwXUyButw+SHR7HURw5C3m4TOhF1WVUIjAj2zP7vFzein6e2Ufse07loUaIJ3X9WGjbVtR4WRWDEWTFFDZQhtrHT+n4SoRxZLd4MS37s7dWAVBdA4CpsNArKw8MBmNzcr6N48Tsx876mCUzSpMIzMZRnSm1Rox2YKogW342kiO8dhgAXlp5YDAYlakOrkIz9nlszv4ZpYHFkUofbyu532avPjIYDEZ28uC6rOoVijkxGBzUGQzG0ZFtE6WvzsLRj00xGCHgkgUfrWMwGEfDn1xvhOuu9q53pUZoGvX0+sNpAQbjBUgEg8FgMBgMBoPBYLw0/gcTjWyen08+0AAAAABJRU5ErkJggg==", Gg = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAQAAAAAgCAYAAAD9qabkAAAHjklEQVR42u1d7XXzKgwWPVkiXcb2GO8C6RiYMZIF7hg4y6Rj6P5IlCgEgzBg0zack1O3tUGgr0cSJgoWNARA398VgIJ3+7MNEVCptwz8TuYCIH1y7nm339u01m++/7C2kyq/xLvze6TP5BqlNxJ5t7/ojCU6WH2wms/+dSSC2D7t1lrUWiP9/Ak0/wYUnqsfvH2U8Pwha1RSCYke+oTGpc8aRoAveinjoxSonwSpjTFqHHWzhqo1/ubIfkznUmT/I0f5tdYYE9JSSrjUGNUyAlwQ+KK7DMgRFmOMatmrDsOg+r5vHqVM0/SSn4it6xr8bVb2JQ/drCoCAEo81dahRGkkssYz5LlC6zvnndb0UETnWsYqZb4UnlCoElvPNfnbrOzHHrgtIHZddzcCt+viE9lacbcyZK7QcuWSKvlahiAXYtfM/fA8hdTzt5LzWkP2P1LgBi0iwb7z+T8AuIiEYQkcKV1JyA0H1sqJ8DWcpgmstff6ujQPwuPBmt4JAbAfhqqJ19zcT9/3MAyD0loH9ym0lPNaS/Z3KZ1M0/T0e9f9g/P5HLxnDe8zDIO60vNAIefzWdUQwlKMCPU1DINyDam1FvthgJxYsAT9XIioP86DuXu2in+n23peNykZ1QJ/c5tPzl0eVIEdWmvsug6pWWuRx1hd12EsXi0Jf2gsRHwKR2IhyRIksnVshwBorUVE3AyixuLsliA1yaakjxb4K33elXOeg1uS29ilEnazOAgAMI4jPIcEZ9X3/SqJIK01TtMEpBBXJHIBgM9VEUho0Ql6lkIfFuA+Z6WUcukwxkRDgqXeKfbcOI5gjCk2pvQZ37x5qJrrkamKMNdia14X9TzknfQhJAeitYghAPK45HXJ60usUCkE4NKBiDQ+AlyKIgDJve5YsYRoSt/uPXfPdmuHwwUlxqgmApIgk9Jr7s73cLjck30+emLJw9I8roV8Hgjgcvf+HIVn66BE8a67vp5DAFqQ2gbApcE1RAwaifpGhPviudcSmrkBcg1SbJ/EUnhK684NgWT9ayjj4XC508GNUc64KeEfd0Bzyh/qMybvvo/r9EobgdhzZASIlq7rxHro9p0cAnRdhwT9XbgLlUtOBG84DRye8U0pPjjqhUUKFADd+4BPoccPhwsej/sXCOxAwyR4npqMpbnS9TRNMI4jGmNUqfEkUHS/PwLAdfzjsYfTqX6CjMsBrUPpDUm3MfjvXjkjRfv+/oLT6VPFkBIleXP576OF66FUDlQK46lDsrBECP0MDZrK+ND97vjuwhhjVCgrOte3r4TZDwNM1opoJiMwjiMMw+DGaC/xYmxN5v5/OFxwvz8+Md+97vs+GJ9K+CHdDcqV0M1NpPYZ+z/FuqG5f319e5XR17fvb8/Kf+WhtfaJv6FGcsf75rmEmFLGSvHXqgaizyDExnD7/kixPNSpj8kPz2mqvolHMNOdNDdGWutFJRHezzAMivrg1y00Em4f4+majGDNxKcPZpJg1niPwVqLxhjFDY7PEMQ8ce1GoYh77dK7pNF+hpAB5HoSaztotM3BxeNx7xX8aZrgfD5HYU/IutLizSk7/Z088NzzD/rmvX8u/OXQv+97cEMiX6WgJPwPJcFC/8sJA0j4aa25R3ZDgZwwiCHZOw9preeaD3UgwIsjkhjG2BoRfUoppbVGmj/Rd70+ini6W8qkr69vOB6vg35/f8Ejjl4GJXNiIanySwQsxQNzhrqwlMeMJVGRE2ah61GoHNd1XVUDTeVg3/g1y8G+3A7RQGOXyIHQOs+FemR8JEYWEZDelBxHAwAa6XrpCUpcDqZpQu4QaE2kebDF2UiqBNTIhPqedSsPa5TAErKyIg+YQoe0IsNLQVCoFJoyNmWiqcX4sbQk5yuB8bZkXKk81OJx7rNuKdTdpBfrc5cDRUpkkaXjIyLy+PxmB5PgXg0kwiApOl4JS20ECnkAbvmvFn/9zVDrt08AuIAxn0+b0ZZ4/piM8+Sdj8fSZFupEDiEBE6nT0VVGNKXe9Iwh55QTX4OAZR+k8ln0WpY1NpzSe1T+GYmOHsgggigBPqYq7/TnoS6COAxv5Sk45K9AFvLTJbc3pBAEVrm3vbiSln6jTDajJM7iZ98nkDq24MEx3N3QkpCAM/r4Cg9w2Dp2L75SRxDzphbO4xc2ecbx3Id6Yui13oNlASIE7z1QQ1bGJKtvFPoHuLHc0x+eTIAISFbUxlLzXlLfpWQfb5dmCP3jyXE8PeuJ2tB8m56quenOjYvvUiPYXKPcypF1xbnCdQ6VzFn3Ne8xid03T8AAHjN06SP3+Kc18h5SWhLORSUaEG8liN5xSY7N8XheS3P71qrLZBIDWv8m9AHzz2UgOIteOSWjgRLkXtJ2FZMX30QvVTMz8cIGYAt2xbHk2+RB5EagVrnQm6V+/mNx88XPbPR9dS1lLRF5d8SifwV9NGSR27hWPDSektt8VZgvqOpZmtpD34oPltzLOmRW3RfLn2t7AeJzbnkUWRb8bd2o6Pms7/D8f09cG2jj1Zq27W/k+H9fZR5bfdegp/dWkQftTzxb/TIDcjP8oTC+6ug3+jjraA/u/0P+rggDXgUNLkAAAAASUVORK5CYII=", Kg = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAKAAAAAgCAYAAACVf3P1AAACr0lEQVR42u1bUXKEIAxNOnsv4GTRkwEnoz8bG6nbKqgLbN5Mp2tbnUieL3nBAigUCoVCoXgDsOZk732Sx8451CVV3ALvfUopJQBIAJCMMctnXR3FLeRjAubIlVGheIVH6YkhBCajKOgIkNJwD1v+s5ZbDY7XOVfdYjWdFP4yxgyrgHmb0fr9ycok4255jb9q1G+apqHbDGstWGvBGLNSeWsttEZCjhfwt+gRUbMkfNReYGQSokhm4tbi+Z1J2EI5Xsgn4usFX0q+PxP7S/UlWlDCFfk2ckNEY5oQeaNbybnSBJTiiFqFEMBaC0QE1loIIWze6zuVsHfyVZsQY8yVJmRzxFODow25MSZ57xMRLfeaN/rvMiav4uBYiWj5PGwJvqoMczKXJxgrxUWcfyQhMUacpglYZVgBt1TnznL8n/JJFY8x4rAEvJp88zyf01g/z1+52YMkZPJxCX5XT/gX+TgmbhlaJ1+zCggAP+Q7ETHG0vOaUMKRlK8bF4yIi/LwXK7kGCvLeIwRpRG5Wwn3Kh/H2oufaHYO6L0H5xwQ0SrhkmBHjrmfrHHs8zwjAKTcFV/tjvcqn4ixG2DpguSLnZeA0oXna18x2jmrNBFRyokuS/RZa7FH+eTveiNfcQmW5DhbAZ1zKBPGSZbJ/i+2rb8/sy+a5xll8l/2hPXbdpvbayMoX7UC3DAHbB5754RQ9kLA5hy0tzlfty64B+xxx1vlc0/Z5W1Aub49u917XDDix5JQki/GCIhY7bx5Fppfq6c53yUElE/188XHZ9H4zBehpRKGEFYvMcQYiwbg+TrLfd1RyFftglfkg9XuxUf+c5J0x7Vkyftoec2RDEcxAXlBeMditXX2oQRkY5KrY80IRhJwRKeLNU/7qxEFKBR3uWAln0KhUCgUCoVCoTiCb0mdhBMUJkvTAAAAAElFTkSuQmCC", Jg = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAYAAAAAwCAYAAAAYeq1+AAANKElEQVR42u1d25Xbug6FvPKbAq4bSAPzL00Bp4BpYBpIAbIKSAPTQAo4Bcj6nwbSgG8BKQDnw6YMQSBFUnx5TKzlNY7lyHxsABsgSAFUqVKlSpUqVapUqVKlSpUqVapUqVKlyrPKBesY1PGrsl/w9qpSpRo+q++UYjyrEa9jsdP4f/bv+Nm/P6sTcOh3CMNRpUqVSn7t5BC7823bzv+g759h4tu2xc/+HT77d7ADwbHZNvq671T29Tjt3duXlGNRCcdO8kv1v7ixjOYA8NbZX90P+Hn+A+r9E0QBs+G/9TeA8imj/+jKuKf91PGlGIe9vzG3F9evvU48Jgng/fb5rUfFqdTuMH0xO4J84/Ut1o0pavYbwtJBc2xUtEP7+vP8Z2ffufKZlPGC5UcHodqXop+7fwOV4nN5GT6QqcgXm6NHjVKldlPy5d8vZQsUHm4YuJlKft90uhwlAlDsX0r5fI000ColMzN+Fe1Qx0c/i9eWZ00NlRe9mPC/TwdqOibNfErX/PSLZT/mz+TUcHpdjuIAGmIAqfEjjBgfGzCLCULK8iTGP01T4hC9dEMRMgceq6/+qZBmI/K114EQ6ZhUqY+SMedq0MONs6T7FBdLJ6BLc16ipYyCOwBkwKadfexU0BoU4zjiOI5Gzx+e/dsY/EdIBYVaD4jVV7/7YlByk2oeTamPkG3N5SS22ha3XSZb8Ld7g3EcYRxHtMd4ONJ3yGsIHiWkVe28t7fvewQAOJ/P8Ld703p5xQAwGcBTsOPgSskXSquUrY+W81UKMdnSiTjtQhYFcAL8t3uD8/kMyo4om+I3P359+FaQEShEAUxs6PqXGv+u625/3+D7+ffif70MHzQtkIHN6RaXUi0yWf3OIoX28/wHpmlClk3xvXdWkYjBLAQbgcYxuj62bYvTNK0WtvWL2jnmRxqrFBHjWm46j8oW0HFTxl/ZDwCA0+kEAIDDMDR2RI/rsu69sY3hU0DNPUWi/d7r62tTrhLr26WM/+l0UhNGnEA3OwFq/DGpAyjVUIrtQKlKhhrPK05y9tFNqSj+27adMaLXgbLxDnddRgBYkRxGdjLotI7UlIF7igeAa85fMv4rfqB1AsGdVNiJ8FOA4tkcMiew+kLXdaAU5GXN7gqNdNwZQ0BjYzT+VEFSKUNohVfVPgobbkpejk70fY8SydE7gSom+6GIMWX+1E6ez2e+eNw46pb1d6JFAH3fwzAM0LatpwKkZj7awZtL+qZpAuwBmuHuBNTkqcnkq/5u7D+X0mf53dW+CV1oXAZW/BifhP9hGAokBjIGaF56ywmkdQCp05n+7UQ4ioOiw4ayMcrmhMGKPE6HsBMigpzmt1bvpf+bTuxyg2wiFv3jxp9GB1fjf/Fsj9OYbC3KbVyX1griCx9Tg/EHfdsfqzae6QXmNk4G/CNc89ELZqrmhq9vvDitaYRo83JdLqw++Nk8nU43AA0KGYRpmiScL/Qj3J4R2b41YSbkfnMTAxqGYWEg07I673THPJDKM9N+hWH+Vh4bpRBShYsKKOq9GvOt6xkjssVO2Q3jb8mG8q8FbOFfYHclslfkY071lkcCzPg7pLX2zZdUNUPxQvVStd90ves6eH19tbCRLu2+f5djg2OEpn6ordlvq/XtDRABaBdLxYnhXi4dk3OvBOj7fj7Mbsv4r5k/7Dy/536WDD1UjufNFWCmaZrfn7tp5Zh012lEdlvoQ0hYlvkyfMC/8L9FOZwuWthmQzFTAW740eHfnrXljWyo8Ue25KWMP2f+6GwrnEjY/GrbFtWiNM0mKAfL8W57XZErqmtt2xId8Nmpu8i3GyOBrutmjDfDfdz7vrcoEfXLLEStAtKlT1SnZMYZisWFYxfUM9szf5/fX7N+aaFUhd+qDRTYCjy0rVvXKbMDWFd63EozY2AGKU54OwAATjBwJpSZNZtzzxL+KU7CMrtoOrKKeqlDo07ab7HSLQqR1ol4O6iD5VhX65Gm6yb8E0fXhBhn20hAs0YQFC/fchjaK6iGyCzOK9RECigODBr+UuavwLVk/j798KvI6fteHE8a3pqu6xbplfH/1f0AuJ9rhKFSF7R4XAGet0kxIWU0EQBOfY/5KmiOzvNLjSTrT+YFf3nRlxIG7nyFCpXVXO6Fheuhijy6om3mxl+6Hl+W43yLBGYnoNrIsa8pHsCQDjdJCoiyO8aAEoW89safpnwocLquE5m/bPyTtNeYcuAMf+u6TiRFtH++gVl4SEzTVWqc27adjSb2iwF2WNROLybDwhl12nTo5qLp3EYaKVoYf4ecuF4HTYcquo61+nzrehqnq8c+tTM0HaRLXxF7uhsnh9Adk7yyZGTW+dxQSuuvPKZqHxpymnP+sRXYrAht284vPu6666a9GjpnEEps86LUIPGFPMhSTWOeY4obbmhkw5PyoT+Lti+ID2fL0gKlGfthyI0t1hR2OeE0jbl0PU0EsMq/Z6gOgtD5R7cqoO0qiGx1vZmqfcxtslkDCCVSDpSH32Q9IGgljkuFhMZpF4Ejmyq4wvYBIF/wlbDvz/yd52EzBZQS/0pi7nHIVx2UYSOYUA1RQriOapBtqn220z5Bjc9KIf52b1K52m5R5aUbi8COc2Y/FlJeVEpV5V8Y3i4DLRP/8nEcnPjwBV/K/OOkPPVkTLcIfDqdAh+zLuN/m/CE0YMt7EtOgJS25rChcgiMQslW3/d4q6qZ/4LTKYLxZBzHuX2k5Gtud9u2i8/VC9NtSkLTi47nnvcOr6hpONT8LscR9su5kMvk0qfi0LLdy/LCPO2lbaLjKenDNvbD9gMtsJgY+4HmR3+PLezT+VBz1Pc9ro+SzhlPahrPJ86+rjWqUswDSEEvGX/aB0yvuFjAKxrwTRii484VgRouN0zFI0Jb+Dc7gHRtpU7JxtjYG//0jiDmS9/fODpvg31u/Mn3nOWwD0j6QWA7fhfX7DbFKImWx0W1+4+uuvtV+8Ro44WXezWZrH4TJk1hf9yETYUEXxhmrDYhidiugpNy1aHTFy5t1TlKXc7fLuUZR3ebzNjXp7l8+rZtN12qg6jt8q3MO+wDvX4QTEael1jmkn/g//D9/HvlBOyrfWIYGf1uw+YGyJSv1IZTUgRqUKVdk1ROp5Ng4FKdcirjX9oHQBx7Ikd1vTc9znzL+NtjP/743jF5gcfFvt0eEpvqIJvTWS3HNXwIs38nZNwKjlt4u1pYpTtrpRxMk7zSJGUlS6rTFd3uv1UhoZPbuS5NuvOB9Ph32wkfV8ZxRF31jHu1Tyln8Jf/cKAQtpRjnxt/tXdimibrsdiZAtILPzxK6oQdOwzPiqZpWlUWqEhAMxEaBYgNumPg5zWYPjs2JfbJtlaaMtrlPB6zRDEU/9v7AGKvIc33R55GUONmx/y3TphMbYR10XLJj0W9WC8oc+xzgsOZ/6/uh3Nq8RBLiTmL9t94kQ5U38+/V+22r3WOm1LYf49jIY/sc1fUrbwoNWTsNNFEhuCCtviX9SCJ08XP/n2V7lTHmdvl/I/ZNzvajVueR0CGTAOZnMA0TbvSPgEcgJ9cz6SBRUool9Ct5oYQzDLnf2zSgVtSPpdFuJIYkb2i+uRFlwtjx2zrGcrQ0ocIJZ6XeUMhX/Nyz/lfEoxnDOJ08ajcK0NXTJFAZgfgPkCMAWXKF0IzTdPKCdB/bzP/nApgCr23WPUj5EplXJkiAd2iWKhzi1zbzJm++YFIUedltZtcl+5cM/9HxM+x2aczKfrqnqLiTkAisMvdytb3DYy2YM9E5QMWZTLQjfXTtuR6+HUVadekbhezUhaXhbGQ+M/9TOy2bVF3ro7aUauODNfj/ythb6sv5fdVtzgMHgU1wbf0+ylAzInI8eDz6hRi94srwTiOWuP/q/uR7Hm1tF3KKbljPyz7Nx2nTI/5iHy8wxfBYok659+mJqMCZEoBhWLzlZHnBjd3AtLBeXJ4HK+t9AHguvYkfHg6WoyJxvg/C75z9zNlRmH9Gwf3G9jL9/Nv7asM8Sl9zL0I9lgPQQ83R+u+87woNWg8Rxrq+Fz7tuafT95nOibV+LvM2SXi7vJQ5dd2D6jnnxziA/yrGbxctc4556Dcsdc5Ac1xwvgIfQrF/nUPVpGNf8rnEXwFJ1FqeambBC8DDZ9DjMWqSmXS1eDbj9H1r+QEXJ4oFRb/Fy3rtik9Di3cEeqZf8XZM0b0UfYB4Abgb59nrcvWPaUn/2RVRXQPmy9IDw0DuJaGckeQqm24jjxmYxwf+7K+vQwfi8VeuJ2rUzYZerbo4pL01F1LIHovUiCAvBDmtwiWMy9ZF3wfTTSlck3aJqzxn3ABmHIxgfFXqQLwzZ1tuTmXl+EDwVsRqeEN+cxg13tV4/9oktvQIQO5qRQz7jDk8X5VHoNkHuJ1ZoE7/spoeKsxr5LOAakUVK70T5VHkTx26aA34D75KF4ieSniMX0BnVmVKk5+gJ55lfv8qypVCjOe1bhWeQrJ8PjHKlWqVKlSpUoVjfwHayNAk4W2lYEAAAAASUVORK5CYII=", Zg = "" + new URL("../assets/x11-sprite-monster.CQ0rjkuc.png", import.meta.url).href, Qg = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAJAAAAAwCAYAAAD+WvNWAAAE20lEQVR42u1c7ZKrIAwNTt9LeDL1ydQn4/4xTjY3+NEaSHbLTGcr1e054eQDpAJ827dpt77v8zAMeRiGvHVl7Me/+JKuxfNbtHme7353pnwOOP24RtP273x2di49puN4F9+LGzulFKQTY4wwjiP0fZ9jjBBjzOM47p+v6xo2Q+a+73/0UxHhMen/0bb/81gr8MkAEAjfHTPyQBwoIo4LsW/9QUtA+L3DMORlWbhNRUHEGGGaph/n0GvWdQ10HD6xfSh57bIsME3T/vkwDDnGCMuyQIxxHxwEhX0AAEgUz6ef4/GZwTQi0TiOovE3g8MwDLAsC6zrCn3f/zcQxOgAAHyAdntKgrsbdej19HvGcQR0XG7zcRz3MaHnvSvajwREjylgBIpCQkFQYdGIRY+PxIOD9rSA0JjU+PSYi17iciZ6DSfA6Ij4ERPFjFyobT8UDtyNpl0hvENKKSBwFAASWJZlFxIVCBobX1IaRKCcpIZ45nn+LxJw3Gh0jvmKaDaDn/Z9knolwXDHpoJHQUl25320H3HfrYPCUfri3suB88h0pV2IRI+nMOTEIww1PMd0lHKPvPwp/LQepSkUswOPPKX3d6L/Ozw6SfkkUoQrnlBSOY8667rCNE37e8n478wEztJwSilIKZdHHu69JVFJTvX0jAzTF7UHFQ+3+VHUKYmHjEFAwWCB/VENhJGHe4DkhVIdwQfrJLyrzWBoHUELYCyWpRRAa42zwp/UbaqpuFTPHY3HEX4+DmwG+vksrLSGgCGUguTGx4E5CPEShqwppNIMR5osUFGd1UIFLirrQBQzFQsvpGndWgP72UW5VCfxviOwFyJRFfGU1oKucrHAA/GmlC5j18TdPRGhjmogPiU21MKdVWorPLCsuCMeTdzhU08orZuUZgSGItBtLi1SmHXM4UkiV0KoVHi2FpBXHhYwv7RJ8vUIjEhIZPubLYjoKgeh0MVBMcFDwivYvG0Ke6ewJjcDSySCpShknYMFvF3NAcIIhOsOfPUTGm77uDtZELD/SbyPCSilFPjWCX6/hd+ZtzYQpa0sZ8sUrSKoBbxqWyeuTjFrr07/Nuyt8Xa1PYOT7PvedDqQagqK3VIN1wJv15JsjLF4Y9V6XWEB99WFUE28oSbBs/029O6w1TUhi7hb4u1aejElZEU8vw23Nt5qAiqtT1hv3nDXxqsqIFpMH214slZEe8PdEm+zCFTIyeY92gvukohcFdFSkcc3OwlL7GZqCY+4b2D2UQMhoZIns7BqTjyecEuY6funxVNFQJifjzZ5W0wFXnFTzDXwvloS9DQb84ab71XXSrWvlgStbSr7ALvZwl8bq7qAeF4WPDd4EIx17K3s3Gwl+uli7ou9Ddauhld4bEfYrS18XsCqNg5VaiC6pcCL9/LfXVnG3xJrp+0VdBeip20bnvGznaDZpYCk2YDH2ZYn/C3wdjVIeRSPNDBeNtLXxKsiIJqP6eNdvDXEbp0D2rsF3k7bC7w26RcmViNQ6Rcx2jMwtVlYSimwp4q6TF/eZo8t8KqmMDJzcScebxzmecbHL1d9iohqET1Nk9vCmXFwlXJrYlZdSHzyR/wtBoSuBXngQZ8dtKWzrPW4vSoC+rb24gfy1H13KcxzI14M2l6sVb+5H4Avhy+Hv+0FXx6n7R/TxFVLNfJEQgAAAABJRU5ErkJggg==", ev = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAASAAAAAwCAYAAACxIqevAAAIBklEQVR42u1dWXbsKgzEd33Zx10GyTKyj7c/7kfifhhrBAnobukcn87goexGRUkInFJYWFhYWFhYWFhYWJiJlZRKSanEkwgLexKHFe+bUzm3+vfAPw9//dn+LLUjmn2Ye8NGGubx1df+Sk7lPPY8d/v76DVQx8w/56wxeD43y2uUlMox0ednPKOwlY5dUimlv9ccPV7TO156/VRtgl6zJoBLj8uEOL2K4oIv0dfT4P/OH1MUTo+SsTpf2BuSUC/xeJBPt7MLyaIlsBGiofBo9tHi5/4GkZ8H+fTgDwtDcwmi3qzY9o4m+IUkVPIvcTaKCFVahvg59SJx/IcyrBQRid8wiT1LfYV6evG8ySgJzVI9avwCEjr3o8jHijyp43ucGToGusa5X0tWns/f0tr7DAJ6M8IiHbjYhyweSojdJ+8VMtROZ600RsKxnZRSENGbhGJonqHsM9xLqjhEBZVC39/OivWmCgjls0vopMUfNqORTUzc1oli6TXPHEnbSFaQTzd+IBSzUG7aY0fwW4Zp4fRhtwY5m+TE+Z1TIZQqJyR03np/aOvFL8lPtaNZZvgzvPV0Mhr8EgLBckKP+y2pnEnq7/xRtKOF2/lPhGA2pOBJQK1SuVXLFpkjtQ5M1c7cHBdzsqIb5SE3IX5pY4bw30aWCl+xiw2H7xIacfkgMHR9R8d/NpaWOATmiNOGqvM9LMFwQ0TGqobB8Ex0nZqESl/tTPszVNSoLU1owyfu3rT1R+RzSfrRLquk9Cj+MEuFk2W9/40EZuaFIBIqBDml/z/b43vCk9GGitW3oESa4BqZ27mM7oEtQBSGWL25HFUie5Gy2ZqMsPzBDhW3ovAKIRcoBFt5bxwRPX5u8yAJDuUsGhVGFD2KU/sMrPBjUz56jC1cNCbLFcSwFRlx5PNMRIQpHOoep4+QIUnjG0kieSTvBkTN8r5gYJ7dlBCXmOOF4afajYWNVl6Lw6vy5OEV1JAwlbDN/CMBibSJTY6IZmLnlBCoioQVxFzuaTSHJcmhYfVAZJFiwkeu2NCQycO0BN5LkJb4tSHYSrXifm1WIeS9wrHbyBBDQFxINjUHlK6kghbtlXs4Rqo9QcJ6tNFxlcyaMI4kuQTnmTQq6Ny/ViJQoppSKuf/6s/e0bOVs9bb+3iavM+uOSGUSPKdVERqaeH8Ku75SsJiqv7H8juT1jFRf2dJtxphu5C143fUzt/qIo8CEN4k/M8dgj0hAXHhI7sBimJ1zgpqrC3mS16IqCmyTlBrcg8WyWCwhsrgfi7kIMQPqQdONZ2bNf5ZhhZZeuDXJGh3HBXrJqHiN5zNKoKC/50Lf6XFjEvwG4QZVslZiii0+FtVo/0/2F6T30JyI/gt8mGuCmiVYnBRc3mN8rn0KlzolZERs4zX2HgT/e2ZaxOqaSxP1XufKCEl//COUlkRhj0ZAVGJ2ZFtShI6X5PkoMzVhpNONUHUwutStSNdXsRL1VELx0uGysmixJJKN4mmOQvLafFr7bB0atEFjzkLeku+lOMrHSfu4/j5+fxUPcTjd0H03+Nd1c8ngwW4p8sOn81new+Di7pDjnEuhA7hh87fLjSPfXf1c7HCD91Djb9uv6dz/v3679A6NXVMfQ/g8/nFxy0w77UIPYd/qaLgRmG2UUBM4eFtS8xIkrMaassDWCVKfR/Zr6qby/tAy6pqVAwafjmrUO7c0tfraEMnMARLa3J3Zuf3wC8NvXZLQEsxk0PYE+aHUQR0wZIAAsowCVEVvqMNFzs3hl+LAyxUnISfIqfv/EF+948h+5TcVlH0yHN5YvUjorz3nDCyijvLcz4ezoydi8VHzAeDCMgVN5B4pvBrek2uhKCnV8aKEVlsBR89kswJkxCHp+NHjdFOpKko5JuFDXQ8hgRb5YPNx+J6dE3PKjmXFL8k3OTISRUiMktc3Gajj6otRiV5Lba/mrRiaQ+kd4OmZ1Bx/oovGs3rYAuMZfjeoHyQVz5Fi1+lgpT3JVFAOzjxqhKPFcrpz7sSEDaK0pKSVo6b48RGd+rRttz0Lp/N/5U90HGkw2o074b/83c7KkLJd/IEz5V+RqBuRJTgZ+NWxY0UA0Lzx3qfP7Qved40fzoQ10ZC7UgbUubXAN5hNrF0EmkbdpFLlU6siIaeqQh/ZvAn2eTWXgXErfQoydFA+7UTXaFjdkv6osWYQTavn6eCnBZyTIiAsIYyS+5TKzGy+DO91rMFAY3mMTTXl76kcFenluIPe5GkmKR+iiIbbkH2GQoIWrcZ3AfBT63DTFVMQ2s5e6kAyXeibYce+Gf6RhDTiygfqiGPvo7Zew4Y9yYMboIlN19MSkCjyq13lULJcSteMb0qjxT2RgQkfqle8ZldfXkVT9G/Dueh/hSz3C+jggPv0moX9Jc6OYSfIyYP/N3fWxBRmAUxaF8ouEL9iELP1B/CWKmHZ8QfqYywtyE7LnwZ6Y3FdUIOC9tLr00t1TGCf0V9UiiisCAggjyoXNFuzjeCfwfy8bY/4XZhXnL8LPY8P61kOrTEhGUIwBUaShQbRRwa/D3LaayaxhFzysKGYnSvBmShgERvXbVWcAmvMWrDL2iW+yj+Wepn5G0dEboFkbwkfpXjepYRpOb980n2eh/p8L12lcWwsLBO9TJKPtjL+zzxX4bUhTkZbOi+HV5f0aFo8Ie6CQuVJiAIa8eoc0AQaVgrq1mOPYM0gpjCwhY61G4OuDshxChYWJiheSwCHxYWFhbmYP8A30eM9u9EhssAAAAASUVORK5CYII=", tv = {
    "x11-sprite-plane.png": Xg,
    "x11-sprite-chopper.png": Gg,
    "x11-sprite-train.png": Kg,
    "x11-sprite-ship.png": Jg,
    "x11-sprite-monster.png": Zg,
    "x11-sprite-tornado.png": Qg,
    "x11-sprite-explode.png": ev
  }, Hu = [
    jm,
    ng,
    dg,
    bg,
    Mg,
    Ug,
    jg
  ];
  function nv(n) {
    const e = n.sheet ? tv[n.sheet] ?? n.sheet : "";
    return {
      ...n,
      sheetUrl: e
    };
  }
  const rv = Hu.map(nv), iv = Object.fromEntries(Hu.filter((n) => n.engineType != null).map((n) => [
    n.engineType,
    n.id
  ]));
  function Vu(n, e) {
    return n !== "classic" ? null : rv.find((t) => t.id === e) ?? null;
  }
  function sv(n, e) {
    const t = iv[e];
    return t ? Vu(n, t) : null;
  }
  function ov() {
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
  function av(n) {
    return n.zoom * n.tileWidth;
  }
  function lv(n) {
    return n.zoom * n.tileHeight;
  }
  function cv(n, e) {
    return n.frames.find((t) => t.index === e) ?? n.frames[0];
  }
  function ia(n, e) {
    const t = cv(n, e);
    return {
      ...n.defaultMeasurements,
      ...t == null ? void 0 : t.measurements
    };
  }
  function bo(n, e) {
    return e === _l ? ov() : Vu(n, e);
  }
  function uv(n, e) {
    var _a2, _b2;
    const t = bo(e.packId, e.manifestId);
    if (!t) return null;
    const r = av(n), i = lv(n), o = e.xHot ?? ((_a2 = ia(t, e.frame).hotspot) == null ? void 0 : _a2.x) ?? 0, c = e.yHot ?? ((_b2 = ia(t, e.frame).hotspot) == null ? void 0 : _b2.y) ?? 0, d = e.scale ?? 1, h = t.frameWidth * r * d, f = t.frameHeight * i * d, [b, v] = n.worldPixelToScreen([
      e.worldX,
      e.worldY
    ]), g = {
      x: b - o * r * d,
      y: v - c * i * d,
      w: h,
      h: f
    }, S = ia(t, e.frame), T = Object.entries(S).map(([w, x]) => ({
      id: w,
      x: g.x + x.x * r * d,
      y: g.y + x.y * i * d
    }));
    return {
      bounds: g,
      attachments: T
    };
  }
  function dv(n, e) {
    const t = /^#([0-9a-f]{6})$/i.exec(n ?? "#ffffff"), r = t ? parseInt(t[1], 16) : 16777215;
    return [
      (r >> 16 & 255) / 255,
      (r >> 8 & 255) / 255,
      (r & 255) / 255,
      e
    ];
  }
  function fv(n, e) {
    var _a2, _b2;
    const t = e.devicePixelsPerTile() / e.tileWidth, r = [];
    for (const i of n) {
      const o = bo(i.packId, i.manifestId);
      if (!o) continue;
      const c = o.frames.find((O) => O.index === i.frame) ?? o.frames[0], d = {
        ...o.defaultMeasurements,
        ...c == null ? void 0 : c.measurements
      }, h = i.xHot ?? ((_a2 = d.hotspot) == null ? void 0 : _a2.x) ?? 0, f = i.yHot ?? ((_b2 = d.hotspot) == null ? void 0 : _b2.y) ?? 0, b = t * (i.scale ?? 1), [v, g] = e.worldPixelToDevice(i.worldX, i.worldY), S = v - h * b, T = g - f * b, w = o.frameWidth * b, x = o.frameHeight * b;
      if (i.manifestId === _l) {
        r.push({
          x: Math.round(S + w / 4),
          y: Math.round(T + x / 4),
          w: Math.round(w / 2),
          h: Math.round(x / 2),
          color: dv(i.tint, i.opacity ?? 0.7)
        });
        continue;
      }
      !o.sheetUrl || !c || r.push({
        sheetUrl: o.sheetUrl,
        x: Math.round(S),
        y: Math.round(T),
        w: Math.round(w),
        h: Math.round(x),
        srcX: c.atlas.x,
        srcY: c.atlas.y,
        srcW: o.frameWidth,
        srcH: o.frameHeight,
        opacity: i.opacity,
        rotation: i.heading
      });
    }
    return r;
  }
  const hv = (n) => n.flag === true || n.type === "boolean";
  function pv(n, e = []) {
    const t = (r) => {
      const i = r.oneOf ? r.oneOf.join("|") : r.name.toUpperCase(), o = hv(r) ? r.type === "boolean" ? `--${r.name}` : `--${r.name} ${i}` : i;
      return r.optional ? `[${o}]` : o;
    };
    return [
      n,
      ...e.map(t)
    ].join(" ");
  }
  function mv(n) {
    const e = n.startsWith("$") ? /^\$[0-9a-f]+$/i.test(n) ? parseInt(n.slice(1), 16) : NaN : n.trim() === "" ? NaN : Number(n);
    if (!Number.isFinite(e)) throw new Error(`${n} is not a number`);
    return e;
  }
  function gv(n, e, t = {}) {
    const r = {};
    for (const i of Object.keys(t)) if (!e.some((o) => o.name === i)) throw new Error(`${n} has no ${i}`);
    for (const i of e) {
      const o = t[i.name];
      if (o == null) {
        if (!i.optional) throw new Error(`${i.name} is missing: ${pv(n, e)}`);
        continue;
      }
      if (i.type === "boolean") {
        if (typeof o != "boolean") throw new Error(`${i.name} is true or false`);
        r[i.name] = o;
      } else if (i.type === "number" || i.type === "integer") {
        const c = typeof o == "number" ? o : mv(String(o));
        if (i.type === "integer" && !Number.isInteger(c)) throw new Error(`${i.name} is a whole number`);
        r[i.name] = c;
      } else r[i.name] = String(o);
      if (i.oneOf && !i.oneOf.includes(String(o))) throw new Error(`${i.name} is one of ${i.oneOf.join(", ")}`);
    }
    return r;
  }
  function sa(n, e) {
    return `commands.${n}.${e}`;
  }
  class vv {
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
      const t = yv(e);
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
        for (const [r, i] of this.aliases) i === e && this.aliases.delete(r);
        for (const [r, i] of this.shortcuts) i === e && this.shortcuts.delete(r);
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
      let i = t.args;
      if (r.args) try {
        i = gv(e, r.args, t.args ?? {});
      } catch (b) {
        return {
          handled: false,
          message: b.message
        };
      }
      const o = {
        ...t,
        ...i ? {
          args: i
        } : {},
        commandId: e,
        now: t.now ?? Date.now()
      };
      if (!this.isEnabled(e, o)) return {
        handled: false,
        message: `Command disabled: ${e}`
      };
      if (t.source === "llm" && this.requiresApproval(r, o)) {
        const b = await this.propose(e, o);
        return {
          handled: true,
          message: `Command proposal queued for approval: ${b.id}`,
          data: b
        };
      }
      const c = await r.run(o), d = this.normalizeResult(c), h = d.undo ?? ((_a2 = r.undo) == null ? void 0 : _a2.call(r, o));
      h && this.undoStack.push(h);
      const f = {
        command: r,
        context: o,
        result: d
      };
      return this.emit(f), d;
    }
    async dispatchShortcut(e, t = {}) {
      const r = this.shortcuts.get(za(e));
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
      const i = {
        ...t,
        commandId: e,
        source: t.source ?? "llm",
        now: t.now ?? Date.now()
      };
      if (i.source === "llm" && ((_a2 = r.policy) == null ? void 0 : _a2.allowLLM) === false) throw new Error(`Command does not allow LLM proposals: ${e}`);
      const o = await this.preview(e, i), c = {
        id: wv(e),
        commandId: e,
        label: r.label,
        labelKey: r.labelKey,
        icon: r.icon,
        actor: i.actor,
        reason: i.reason,
        context: i,
        preview: o,
        status: "pending",
        createdAt: Date.now()
      };
      return this.proposals.set(c.id, c), c;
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
      const i = await this.dispatch(r.commandId, {
        ...r.context,
        ...t,
        source: t.source ?? "button",
        approvedProposalId: r.id
      });
      return r.status = i.handled === false ? "approved" : "executed", r.result = i, i;
    }
    subscribe(e) {
      return this.listeners.add(e), () => this.listeners.delete(e);
    }
    registerShortcuts(e) {
      const t = Array.isArray(e.shortcut) ? e.shortcut : e.shortcut ? [
        e.shortcut
      ] : [];
      for (const r of t) this.shortcuts.set(za(r), e.id);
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
  function za(n) {
    return n === " " ? "space" : n === "+" ? "plus" : n.split("+").map((e) => e.trim()).filter(Boolean).map((e) => {
      const t = e.toLowerCase();
      return t === "cmd" || t === "command" ? "meta" : t === "ctrl" ? "control" : t === "esc" ? "escape" : t === "space" ? "space" : t === "plus" ? "plus" : e.length === 1 ? e : t;
    }).sort((e, t) => Pc(e) - Pc(t) || e.localeCompare(t)).join("+");
  }
  function yv(n) {
    return {
      ...n,
      labelKey: n.labelKey ?? sa(n.id, "label"),
      descriptionKey: n.descriptionKey ?? (n.description ? sa(n.id, "description") : void 0),
      groupKey: n.groupKey ?? (n.group ? sa(n.id, "group") : void 0)
    };
  }
  function Ac(n) {
    const e = [];
    return n.altKey && e.push("alt"), n.ctrlKey && e.push("control"), n.metaKey && e.push("meta"), n.shiftKey && e.push("shift"), n.key === " " ? e.push("space") : n.key === "+" ? e.push("plus") : e.push(n.key.length === 1 ? n.key : n.key.toLowerCase()), za(e.join("+"));
  }
  function Pc(n) {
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
  function wv(n) {
    const e = Math.random().toString(36).slice(2, 8);
    return `${n}:${Date.now().toString(36)}:${e}`;
  }
  function bv(n, e, t = {}) {
    return {
      stream: n,
      timebase: e,
      devices: t,
      events: []
    };
  }
  const _v = /* @__PURE__ */ new Map();
  function _o(n) {
    return _v.set(n.name, n), n;
  }
  _o({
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
  _o({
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
  _o({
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
  const Yu = "command";
  _o({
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
  function Sv(n, e) {
    return n.subscribe(({ command: t, context: r, result: i }) => {
      r.source === "replay" || (i == null ? void 0 : i.handled) === false || e(Yu, "do", t.id, JSON.stringify(r.args ?? {}), String(r.source ?? ""), String(r.actor ?? ""));
    });
  }
  class kv {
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
      return (_a2 = this.stop) == null ? void 0 : _a2.call(this), this.stop = Sv(e, (t, r, ...i) => {
        this.events.push([
          this.now(),
          t,
          r,
          ...i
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
      const t = bv(e, this.timebase, {
        [Yu]: {
          dialect: "command"
        }
      });
      return t.events = [
        ...this.events
      ], t;
    }
  }
  const Bt = new vv();
  let qu = () => 0;
  function xv(n) {
    qu = n;
  }
  const Tv = new kv(() => qu(), 1).attach(Bt), os = [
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
  ], ju = Object.fromEntries(os.map((n) => [
    n.id,
    n
  ])), Xu = 1023, Ev = 816, Av = 0, Pv = 2, Mv = 20, Cv = 48, Mc = 4096, Cc = 8192, Iv = 42;
  function Rv(n, e, t) {
    const r = Math.floor(e.length / t), i = (v) => v === Av || (v & (Mc | Cc)) === (Mc | Cc), o = (v, g) => {
      if (v < 0 || g < 0 || v >= r || g >= t) return false;
      const S = e[v * t + g] & Xu;
      return S >= Pv && S <= Mv;
    }, c = [], d = [];
    for (let v = 0; v < r; v++) for (let g = 0; g < t; g++) i(e[v * t + g]) && (d.push([
      v,
      g
    ]), (o(v - 1, g) || o(v + 1, g) || o(v, g - 1) || o(v, g + 1)) && c.push([
      v,
      g
    ]));
    const h = c.length ? c : d;
    if (!h.length) return {
      ok: false,
      why: "There is nowhere here that can flood"
    };
    const [f, b] = h[Math.floor(Math.random() * h.length)];
    return n.setTile(f, b, Cv), n.floodCount = 30, n.sendMessage(Iv, f, b, true, true), {
      ok: true
    };
  }
  const Lv = 5, Ov = 6, Ic = (n, e) => {
    try {
      return (n.getActiveSprites() ?? []).some((t) => t.type === e && t.frame !== 0);
    } catch {
      return false;
    }
  }, Rc = (n) => {
    if (!n) return 0;
    let e = 0;
    for (let t = 0; t < n.length; t++) e = e * 31 + n[t] | 0;
    return e;
  };
  function Lc(n, e, t, r) {
    if (!n) return t(), {
      ok: true
    };
    const i = Rc(n);
    for (let o = 0; o < e; o++) if (t(), Rc(n) !== i) return {
      ok: true
    };
    return {
      ok: false,
      why: r
    };
  }
  const Ls = {
    ok: true
  }, Gu = [
    {
      id: "monster",
      label: "Monster",
      make: (n) => Ic(n, Lv) ? {
        ok: false,
        busy: true,
        why: "The monster is still about"
      } : (n.makeMonster(), Ls)
    },
    {
      id: "fire",
      label: "Fire",
      make: (n, e) => Lc(e, 40, () => n.makeFire(), "Nothing here will burn")
    },
    {
      id: "flood",
      label: "Flood",
      make: (n, e, t) => {
        const r = Lc(e, 20, () => n.makeFlood(), "");
        return r.ok || !e ? r : Rv(n, e, t);
      }
    },
    {
      id: "meltdown",
      label: "Meltdown",
      make: (n, e) => e && !e.some((t) => (t & Xu) === Ev) ? {
        ok: false,
        why: "There is no nuclear power plant to melt down"
      } : (n.makeMeltdown(), Ls)
    },
    {
      id: "tornado",
      label: "Tornado",
      make: (n) => Ic(n, Ov) ? {
        ok: false,
        busy: true,
        why: "The tornado is still about"
      } : (n.makeTornado(), Ls)
    },
    {
      id: "earthquake",
      label: "Earthquake",
      make: (n) => (n.makeEarthquake(), Ls)
    }
  ], co = [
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
  function Tr(n, e = false) {
    if (typeof n.syncViewportScreenScale == "function") {
      n.syncViewportScreenScale(e);
      return;
    }
    const t = n.canvas;
    if (!t) return;
    const r = t.getBoundingClientRect(), i = r.width > 0 ? r.width : t.clientWidth, o = r.height > 0 ? r.height : t.clientHeight;
    if (i <= 0 || o <= 0) return;
    const c = t.width / i;
    if (typeof n.setScreenSize == "function" && n.setScreenSize.length >= 3) {
      n.setScreenSize(i, o, c, e);
      return;
    }
    const d = n.viewport.zoom;
    if (d <= 0 || c <= 0) return;
    const h = n.atlasTileWidth * 4 * n.zoom / c;
    n.viewport.setScreenSize(i, o), n.viewport.configure({
      tileWidth: 1,
      tileHeight: 1,
      screenZoomFactor: h / d
    });
  }
  function ci(n) {
    if (typeof n.cssPixelsPerTile == "function") return n.cssPixelsPerTile();
    const e = n.canvas;
    if (!e) return 0;
    const t = e.getBoundingClientRect(), r = t.width > 0 ? t.width : e.clientWidth;
    return r <= 0 ? 0 : n.atlasTileWidth * 4 * n.zoom / (e.width / r);
  }
  function Fv(n, e, t) {
    if (typeof n.panToKeepWorldAtScreen == "function") {
      n.panToKeepWorldAtScreen(e, t);
      return;
    }
    n.viewport.panToKeepWorldAtScreen(e, t);
  }
  let oa = false;
  function Nv() {
    if (!oa) {
      if (Bt.get("sim.toggle-pause")) {
        oa = true;
        return;
      }
      Bt.registerAll(Dv()), oa = true;
    }
  }
  function Dv() {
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
            oneOf: pl.filter((n) => !n.disabled).map((n) => n.id)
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
        enabled: zr,
        run: (n) => {
          const e = n.simulator.micropolis, t = n.simulator.micropolisengine, r = n.args, i = e.getTile(r.x, r.y) & 1023, o = t.WORLD_W, c = t.WORLD_H, d = _m(r.tool, r.x, r.y, (v, g) => v < 0 || g < 0 || v >= o || g >= c ? null : e.getTile(v, g) & 1023), h = e.doTool(wm(t, r.tool), r.x, r.y);
          n.simulator.render();
          const f = xm(t, h, r.tool, i, d);
          return {
            handled: h.value === t.ToolResult.TOOLRESULT_OK.value,
            ...f ? {
              message: f
            } : {},
            data: {
              result: h.value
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
        enabled: aa,
        preview: ({ simulator: n }) => ({
          label: (n == null ? void 0 : n.paused) ? "Resume simulation" : "Pause simulation"
        }),
        run: ({ simulator: n }) => {
          n && n.setPaused(!n.paused);
        }
      },
      ...Zn.map((n) => ({
        id: `sim.speed.${n.id}`,
        label: n.label,
        description: `Run the city at ${n.label}: about ${Math.round(Su(n))} steps a second`,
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
        enabled: aa,
        run: ({ simulator: e }) => {
          e && (e.setSpeed(n), e.setPaused(false));
        }
      })),
      ...Gu.map((n) => ({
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
        enabled: zr,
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
            oneOf: os.map((n) => n.id)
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
        enabled: zr,
        run: (n) => {
          var _a2;
          const e = (_a2 = n.simulator) == null ? void 0 : _a2.micropolis, t = n.args, r = ju[t.option];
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
            oneOf: co.map((n) => n.label.toLowerCase())
          }
        ],
        policy: {
          risk: "reversible",
          allowLLM: true
        },
        enabled: zr,
        run: (n) => {
          var _a2;
          const e = (_a2 = n.simulator) == null ? void 0 : _a2.micropolis, t = n.args, r = co.find((i) => i.label.toLowerCase() === t.level);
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
        enabled: zr,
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
          "keyboard",
          "pie-menu"
        ],
        shortcut: "=",
        policy: {
          risk: "safe",
          allowLLM: true
        },
        enabled: Xn,
        run: ({ simulator: n }) => {
          n && n.setTileSet((n.tileSet + 1) % Jn.length);
        }
      },
      {
        id: "tile-set.previous",
        label: "Previous Tile Set",
        icon: "tiles",
        context: [
          "view",
          "keyboard",
          "pie-menu"
        ],
        shortcut: "-",
        policy: {
          risk: "safe",
          allowLLM: true
        },
        enabled: Xn,
        run: ({ simulator: n }) => {
          n && n.setTileSet((n.tileSet + Jn.length - 1) % Jn.length);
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
            oneOf: Jn.map((n) => n.id)
          }
        ],
        policy: {
          risk: "safe",
          allowLLM: true
        },
        enabled: aa,
        run: (n) => {
          const e = Jn.findIndex((t) => t.id === n.args.set);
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
          "keyboard",
          "pie-menu"
        ],
        shortcut: "plus",
        policy: {
          risk: "safe",
          allowLLM: true
        },
        enabled: Xn,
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
          "keyboard",
          "pie-menu"
        ],
        shortcut: "_",
        policy: {
          risk: "safe",
          allowLLM: true
        },
        enabled: Xn,
        run: ({ simulator: n, tileRenderer: e, tileLayersLength: t }) => {
          !n || !e || !t || (e.tileLayer = (e.tileLayer + t - 1) % t, n.render());
        }
      },
      {
        id: "sim.toggle-heat",
        label: "Toggle Cellular Automata",
        icon: "heat",
        context: [
          "view",
          "keyboard",
          "pie-menu",
          "llm"
        ],
        policy: {
          risk: "destructive",
          allowLLM: true,
          requiresApproval: true
        },
        enabled: Xn,
        preview: ({ simulator: n }) => {
          var _a2;
          return {
            label: ((_a2 = n == null ? void 0 : n.micropolis) == null ? void 0 : _a2.heatSteps) ? "Stop cellular automata" : "Start cellular automata"
          };
        },
        run: ({ simulator: n, tileRenderer: e, heatFlowRangeLow: t = 4, heatFlowRangeHigh: r = 100 }) => {
          const i = n == null ? void 0 : n.micropolis;
          !n || !i || !e || (i.heatSteps ? (n.rotateMapTiles(e.tileRotate), e.tileRotate = 0, i.heatSteps = 0) : (e.tileRotate = Math.floor(Math.random() * 960), n.rotateMapTiles(-e.tileRotate), i.heatSteps = 1, Math.random() < 0.75 ? (i.heatRule = 0, i.heatFlow = Math.round((Math.random() * 2 - 1) * (Math.random() < 0.75 ? t : r))) : i.heatRule = 1), n.render());
        }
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
        enabled: Xn,
        run: (n) => Os(n, -1, 0)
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
        enabled: Xn,
        run: (n) => Os(n, 1, 0)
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
        enabled: Xn,
        run: (n) => Os(n, 0, -1)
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
        enabled: Xn,
        run: (n) => Os(n, 0, 1)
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
        enabled: Xn,
        run: (n) => Fc(n, Oc(n, 1.025))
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
        enabled: Xn,
        run: (n) => Fc(n, Oc(n, 0.975))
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
        enabled: zr,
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
        enabled: zr,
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
  function aa(n) {
    return !!n.simulator;
  }
  function zr(n) {
    var _a2;
    return !!((_a2 = n.simulator) == null ? void 0 : _a2.micropolis);
  }
  function Xn(n) {
    return !!n.simulator && !!n.tileRenderer;
  }
  function Os(n, e, t) {
    var _a2;
    const { simulator: r, tileRenderer: i } = n;
    if (!r || !i) return;
    Tr(i, false);
    const o = ci(i);
    if (o <= 0) return;
    const c = 48 * Number(((_a2 = n.args) == null ? void 0 : _a2.scale) ?? 1);
    i.panBy(e * c / o, t * c / o), r.render();
  }
  function Oc(n, e) {
    var _a2;
    const t = Number((_a2 = n.args) == null ? void 0 : _a2.factor);
    return Number.isFinite(t) && t > 0.5 && t < 2 ? t : e;
  }
  function Fc(n, e) {
    const { simulator: t, tileRenderer: r } = n;
    !t || !r || (r.zoomBy(e), t.render());
  }
  let Fs = K("road"), oi = K(null), la = K(null), ca = K(0), Bi = K(0);
  const Ot = {
    get activeToolId() {
      return a(Fs);
    },
    get toolRevision() {
      return a(ca);
    },
    setActiveTool(n) {
      var _a2;
      ((_a2 = ds[n]) == null ? void 0 : _a2.disabled) || a(Fs) !== n && (a(Fs) === "query" && G.clearZoneStatus(), I(Fs, n, true), I(la, null), I(ca, a(ca) + 1), Om(n));
    },
    get hoverTile() {
      return a(oi);
    },
    get hoverRevision() {
      return a(Bi);
    },
    setHoverTile(n) {
      var _a2, _b2;
      if (n === null) {
        a(oi) !== null && (I(oi, null), I(Bi, a(Bi) + 1));
        return;
      }
      const e = Math.floor(n[0]), t = Math.floor(n[1]);
      ((_a2 = a(oi)) == null ? void 0 : _a2[0]) === e && ((_b2 = a(oi)) == null ? void 0 : _b2[1]) === t || (I(oi, [
        e,
        t
      ], true), I(Bi, a(Bi) + 1));
    },
    get lastToolFeedback() {
      return a(la);
    },
    setLastToolFeedback(n) {
      I(la, n, true);
    }
  }, Ku = "" + new URL("../assets/all.BfktESpU.png", import.meta.url).href, uo = 3, Uv = 9, Ju = (n) => Math.max(0.4, Math.min(1.5, n / 600));
  function Zu(n, e, t = 0) {
    if (n < 0 || n >= uo) return null;
    const r = Uv * e * Math.sin(Math.PI * n / uo), i = 1 + 0.25 * Math.sin(t * 2.399), o = t * 1.618, c = 0.6 * Math.sin(2 * Math.PI * 13 * i * n + o) + 0.4 * Math.sin(2 * Math.PI * 21 * n + 1.3 + 2 * o), d = 0.6 * Math.sin(2 * Math.PI * 11 * i * n + 0.7 + 3 * o) + 0.4 * Math.sin(2 * Math.PI * 17 * n + 2.1 + o);
    return [
      r * c,
      r * d
    ];
  }
  function Sl(n, e, t = performance.now(), r = 0) {
    const i = Ju(e);
    let o = 0;
    const c = () => {
      const d = Zu((performance.now() - t) / 1e3, i, r);
      if (!d) {
        n.style.transform = "", o = 0;
        return;
      }
      n.style.transform = `translate(${d[0].toFixed(2)}px, ${d[1].toFixed(2)}px)`, o = requestAnimationFrame(c);
    };
    return o = requestAnimationFrame(c), () => {
      cancelAnimationFrame(o), n.style.transform = "";
    };
  }
  function Bv(n, e, t) {
    const r = [
      ...n.querySelectorAll("[data-shake]")
    ].map((i, o) => Sl(i, e, t, o + 1));
    return () => r.forEach((i) => i());
  }
  var $v = re('<canvas class="tileview-canvas svelte-1ogsnyu" tabindex="0"></canvas>');
  function Wv(n, e) {
    At(e, true);
    const t = {
      ...wo
    }, r = [
      Ku
    ], i = 16, o = 16;
    let c = null, d = null, h = null, f = null, b = false, v = false, g = K(false), S = K(null), T = null, w = false, x = false, O = K(false), P = true, D = 0, _ = null, M = false, C = null;
    function H(F, ue) {
      if (!M || !C) return [
        F,
        ue
      ];
      const $e = F - C[0], rt = ue - C[1];
      return Math.abs($e) >= Math.abs(rt) ? [
        F,
        C[1]
      ] : [
        C[0],
        ue
      ];
    }
    function W(F) {
      if (!M || !we) return F;
      const ue = F[0] - we[0], $e = F[1] - we[1];
      return Math.abs(ue) >= Math.abs($e) ? [
        F[0],
        we[1]
      ] : [
        we[0],
        F[1]
      ];
    }
    let Z = K(false), le = [
      0,
      0
    ], _e = [
      0,
      0
    ], we = [
      0,
      0
    ], Se = false, ze = false, Re = false, De = false, ke = false, We = false, Fe = 0.05, z = null, V = 1e3 / 60, $ = [], se = null, pe = 0;
    const ge = {};
    let Y = 4, ve = 100, Q = null, Xe = null, ee = "";
    function de(F) {
      if (!c) return [
        0,
        0
      ];
      const ue = c.getBoundingClientRect();
      return [
        F.clientX - ue.left,
        F.clientY - ue.top
      ];
    }
    function Me(F) {
      !f || !a(g) || !T || (Tr(f, false), le = de(F), M = F.ctrlKey, F.shiftKey !== a(Z) && I(Z, F.shiftKey, true), Fv(f, T, W(le)), vt(), Je(), qe());
    }
    let Ie = 0, tt = 0;
    function Ae() {
      if (!c) return {
        vx: 0,
        vy: 0
      };
      const F = c.getBoundingClientRect();
      return cm(le[0], le[1], F.width, F.height);
    }
    function qe() {
      if (Ie || !(w || a(g)) || !f) return;
      const F = Ae();
      !F.vx && !F.vy || (tt = performance.now(), Ie = requestAnimationFrame(j));
    }
    function j(F) {
      if (Ie = 0, !(w || a(g)) || !f) return;
      const ue = Ae();
      if (M && a(g) && we && (Math.abs(le[0] - we[0]) >= Math.abs(le[1] - we[1]) ? ue.vy = 0 : ue.vx = 0), !ue.vx && !ue.vy) return;
      const $e = Math.min(0.05, Math.max(0, (F - tt) / 1e3));
      tt = F, Tr(f, false);
      const rt = ci(f);
      if (rt > 0) {
        const kt = a(g) ? -1 : 1;
        f.panBy(kt * ue.vx * $e / rt, kt * ue.vy * $e / rt), a(g) ? T = f.viewport.screenToWorldTile(le) : (_e = f.viewport.screenToWorldTile(le), Ot.setHoverTile(_e), te(_e[0], _e[1])), vt(), Je();
      }
      Ie = requestAnimationFrame(j);
    }
    function he(F) {
      a(g) && (F && a(S) !== null && F.button !== a(S) || (I(g, false), I(S, null), T = null, window.removeEventListener("mousemove", Me), window.removeEventListener("mouseup", he), Je()));
    }
    function J() {
      window.addEventListener("mousemove", Me), window.addEventListener("mouseup", he);
    }
    function Ge() {
      return {
        source: "keyboard",
        simulator: Q,
        tileRenderer: f,
        tileLayersLength: r.length,
        heatFlowRangeLow: Y,
        heatFlowRangeHigh: ve,
        args: {}
      };
    }
    function je() {
      return Se || ze || Re || De;
    }
    function Qe(F) {
      const ue = {};
      return Se && ge.left != null && (ue.left = F - ge.left), ze && ge.right != null && (ue.right = F - ge.right), Re && ge.up != null && (ue.up = F - ge.up), De && ge.down != null && (ue.down = F - ge.down), ue;
    }
    function nt(F, ue = performance.now()) {
      if (!f || !Q || F <= 0) return false;
      const $e = Qe(ue);
      if (Object.keys($e).length === 0) return false;
      Tr(f, false);
      const rt = ci(f);
      if (rt <= 0) return false;
      const { screenDx: kt, screenDy: Oe } = om($e, F, t);
      return kt === 0 && Oe === 0 ? false : (f.panBy(kt / rt, Oe / rt), vt(), Je(), true);
    }
    function it(F) {
      if (!je() || !f || !Q) {
        se = null, pe = 0;
        return;
      }
      se = requestAnimationFrame(it);
      const ue = pe;
      pe = F, !(ue <= 0) && nt(Math.min((F - ue) / 1e3, 0.05), F);
    }
    function X() {
      typeof window > "u" || se === null && (pe = 0, se = requestAnimationFrame(it));
    }
    function be() {
      se !== null && typeof window < "u" && (cancelAnimationFrame(se), se = null), pe = 0;
    }
    function Le(F) {
      nn();
      const ue = performance.now();
      ge[F] = ue, nt(1 / 60, ue), X();
    }
    function Be(F) {
      delete ge[F], je() || be();
    }
    function et(F) {
      $.indexOf(F) < 0 && $.push(F), z === null && (z = setInterval(ut, V));
    }
    function st(F) {
      F === null ? $ = [] : $.indexOf(F) >= 0 && $.splice($.indexOf(F), 1), $.length === 0 && z !== null && (clearInterval(z), z = null);
    }
    function ut() {
      if (!f || !Q) return;
      const F = Ge();
      ke && Bt.dispatch("view.zoom-in", F), We && Bt.dispatch("view.zoom-out", F);
    }
    function vt() {
      const F = f == null ? void 0 : f.viewport;
      if (!F) return;
      const ue = `${F.panX},${F.panY},${F.zoom},${F.screenWidth},${F.screenHeight},${F.screenZoomFactor}`;
      if (ue === ee) return;
      ee = ue;
      const $e = f ? ci(f) : 0;
      $e > 0 && G.setMapView(F.panX, F.panY, F.screenWidth / $e, F.screenHeight / $e), G.bumpMapCameraRevision();
    }
    Nv(), bt(() => {
      G.mapRevision, v && f && Je();
    });
    async function yt(F) {
      console.log("TileView.svelte: initialize:", "micropolisSimulator:", F), Q = F;
      const ue = F;
      if (xv(() => ue.ticks), !Q || !c) return;
      if (b && f) {
        console.log("TileView.svelte: initialize skipped (already initialized)"), Dn();
        return;
      }
      if (c == null) {
        console.log("TileView.svelte: initialize: canvasGL is null!");
        return;
      }
      const $e = new URLSearchParams(location.search).get("renderer"), rt = $e ? [
        $e,
        "canvas"
      ] : [
        "webgpu",
        "canvas"
      ], kt = new URLSearchParams(location.search), Oe = (He, Ue) => {
        if (!kt.has(He)) return Ue;
        const ht = kt.get(He);
        return ht !== "0" && ht !== "off" && ht !== "false";
      }, pn = Oe("pointer", true), at = Oe("ghost", false);
      P = Oe("ants", true);
      const Ht = Ru(c, {
        prefer: rt
      });
      if (Ht == null) {
        console.log("TileView.svelte: initialize: no supported renderer backend!");
        return;
      }
      h = Ht.backend, d = Ht.webglContext, console.log(`TileView.svelte: using ${h} tile renderer`);
      const xt = Q.micropolisengine;
      if (!xt) return;
      const an = Ht.renderer;
      if (await an.initialize(c, Ht.context, Q.mapData, Q.mopData, xt.WORLD_W, xt.WORLD_H, i, o, r), f = an, an.zoomMin = 1 / 64, I(O, pn && an instanceof kr, true), Bt.setDefaultContext({
        simulator: Q,
        tileRenderer: an
      }), an instanceof kr && (an.onNeedsRender = () => Je(), at)) {
        const He = Math.floor(xt.WORLD_W / 2), Ue = Math.floor(xt.WORLD_H / 2);
        hn = [
          {
            tileX: He + 3,
            tileY: Ue - 1,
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
      if (v = true, f.panTo(xt.WORLD_W * 0.5, xt.WORLD_H * 0.5), f.zoomTo(1), f.tileLayer = 0, Q.setTileSet(bp()), G.registerEarthquake((He) => yn(He)), G.registerMapCamera({
        get: Qt,
        set: en
      }), G.registerMapPan((He, Ue, ht) => {
        ht ? fn(He, Ue) : (nn(), f == null ? void 0 : f.panTo(He, Ue), Je());
      }), typeof window < "u" && c.addEventListener("wheel", Un, {
        passive: false
      }), b = true, Dn(), m(), typeof document < "u") {
        const He = () => {
          const Ue = document.hidden;
          Q && Q.setPaused(Ue), Ue || requestAnimationFrame(() => {
            Dn(), Je();
          });
        };
        document.addEventListener("visibilitychange", He);
      }
      const nr = c == null ? void 0 : c.parentElement;
      nr && typeof ResizeObserver < "u" ? (Xe = new ResizeObserver((He) => {
        requestAnimationFrame(Dn);
      }), Xe.observe(nr), console.log("TileView.svelte: ResizeObserver attached to parent."), requestAnimationFrame(Dn)) : (console.warn("TileView.svelte: ResizeObserver not supported or parentElement not found. Falling back to window resize."), typeof window < "u" && window.addEventListener("resize", ar), requestAnimationFrame(Dn));
    }
    function Je() {
      if (!(!v || !f || !Q) && Q.syncMapViews()) {
        f.mapData = Q.mapData, f.mopData = Q.mopData, f instanceof kr && zt(f);
        try {
          const F = _n();
          F && (f.panX += F[0], f.panY += F[1]), f.render(), F && (f.panX -= F[0], f.panY -= F[1]), vt(), f instanceof kr && f.animating() && !D && (D = requestAnimationFrame(() => {
            D = 0, Je();
          }));
        } catch (F) {
          console.warn("TileView.svelte: render failed:", F);
        }
      }
    }
    let dt = 0, sn = 0, un = 0;
    function yn(F = 600) {
      dt = performance.now(), sn = Ju(F), un || (un = requestAnimationFrame(ot));
    }
    function ot() {
      un = 0, Je(), performance.now() - dt < uo * 1e3 && (un = requestAnimationFrame(ot));
    }
    let dn = 0;
    function nn() {
      dn && cancelAnimationFrame(dn), dn = 0;
    }
    function fn(F, ue) {
      if (!f) return;
      nn();
      const $e = f.panX, rt = f.panY, kt = ci(f) || 1, Oe = Math.hypot(F - $e, ue - rt) * kt / Math.max(1, Math.min(f.viewport.screenWidth, f.viewport.screenHeight)), pn = Math.max(350, Math.min(1400, 350 + 450 * Math.sqrt(Oe))), at = performance.now(), Ht = () => {
        if (!f) return;
        const xt = Math.min(1, (performance.now() - at) / pn), an = xt < 0.5 ? 4 * xt * xt * xt : 1 - (-2 * xt + 2) ** 3 / 2;
        f.panTo($e + (F - $e) * an, rt + (ue - rt) * an), Je(), dn = xt < 1 ? requestAnimationFrame(Ht) : 0;
      };
      dn = requestAnimationFrame(Ht);
    }
    function _n() {
      if (!dt || !f) return null;
      const F = (performance.now() - dt) / 1e3;
      if (F >= uo) return dt = 0, null;
      const ue = ci(f), $e = Zu(F, sn);
      return ue <= 0 || !$e ? null : [
        $e[0] / ue,
        $e[1] / ue
      ];
    }
    let hn = [], Ln = [];
    function On(F, ue = []) {
      hn = F, Ln = ue, Je();
    }
    function yr() {
      return a(O);
    }
    let Sn = false;
    function _t(F) {
      Sn = F, Je();
    }
    function xe() {
      return f instanceof kr;
    }
    function zt(F) {
      var _a2;
      const ue = F.overlays;
      ue.sprites = fv(is(), {
        worldPixelToDevice: (at, Ht) => F.worldPixelToDevice(at, Ht),
        devicePixelsPerTile: () => F.devicePixelsPerTile(),
        tileWidth: i
      });
      const $e = hn.map((at) => ({
        march: 8,
        ...at
      })), rt = Ot.hoverTile, kt = Ot.activeToolId;
      if (rt && !a(g) && !a(Z)) {
        const at = lo(rt[0], rt[1], kt), xt = (((_a2 = ds[kt]) == null ? void 0 : _a2.cost) ?? 0) > G.totalFunds ? ap : {};
        ue.tileCursors = [
          ...$e,
          {
            tileX: at.x,
            tileY: at.y,
            tilesW: at.w,
            tilesH: at.h,
            tool: kt,
            pressed: x,
            ...x ? {
              throb: 1
            } : {},
            ...P ? {
              march: 8
            } : {},
            ...xt
          }
        ];
      } else ue.tileCursors = $e;
      const Oe = F.backingStoreScale(), pn = Ln.map((at) => ({
        ...at,
        x: at.x * Oe,
        y: at.y * Oe
      }));
      ue.pointers = a(O) && rt && !Sn ? [
        ...pn,
        {
          x: le[0] * Oe,
          y: le[1] * Oe,
          shape: a(g) ? "hand" : a(Z) ? "open-hand" : "arrow"
        }
      ] : pn;
    }
    bt(() => {
      is(), sr(() => {
        f instanceof kr && Je();
      });
    });
    function Qt() {
      return f ? {
        panX: f.panX,
        panY: f.panY,
        zoom: f.zoom
      } : null;
    }
    function en(F) {
      f && (f.zoomTo(F.zoom), f.panTo(F.panX, F.panY), Je());
    }
    function Oi() {
      return f && Tr(f, false), (f == null ? void 0 : f.viewport) ?? null;
    }
    function Dn() {
      if (!c || !f) return;
      const F = c.getBoundingClientRect(), ue = F.width, $e = F.height, rt = window.devicePixelRatio || 1, kt = Math.round(ue * rt), Oe = Math.round($e * rt);
      if (c.width !== kt || c.height !== Oe || kt < 100 || Oe < 100) {
        const pn = Math.max(kt, 100), at = Math.max(Oe, 100);
        if (c.width = pn, c.height = at, console.log(`TileView.svelte: Resized canvas drawing buffer to ${c.width}x${c.height}`), d && d.viewport(0, 0, c.width, c.height), h === "canvas") {
          const xt = c.getContext("2d");
          xt && (f.context = xt);
        }
        const Ht = ue > 0 ? c.width / ue : rt;
        f.setScreenSize(ue, $e, Ht, true), Je();
      } else {
        const pn = ue > 0 ? c.width / ue : rt;
        f.setScreenSize(ue, $e, pn, true), Je();
      }
    }
    function B(F) {
      le = de(F), M = F.ctrlKey, F.shiftKey !== a(Z) && I(Z, F.shiftKey, true), f != null && (Tr(f, false), _e = f.viewport.screenToWorldTile(le), Ot.setHoverTile(_e));
    }
    function te(F, ue) {
      if (!(Q == null ? void 0 : Q.micropolis)) return;
      _ || (C = [
        Math.floor(F),
        Math.floor(ue)
      ]);
      const [$e, rt] = H(Math.floor(F), Math.floor(ue));
      if ((_ == null ? void 0 : _[0]) === $e && _[1] === rt) return;
      const kt = Ot.activeToolId, Oe = _ ? Um(_, [
        $e,
        rt
      ], Sm(kt)) : [
        [
          $e,
          rt
        ]
      ];
      if (_ = [
        $e,
        rt
      ], !Oe.length) return;
      const pn = Q;
      (async () => {
        let at = false, Ht = null;
        for (const [xt, an] of Oe) {
          const nr = await Bt.dispatch("tool.apply", {
            source: "pointer",
            simulator: pn,
            tileRenderer: f,
            args: {
              tool: kt,
              x: xt,
              y: an
            }
          });
          nr.message ? Ht = nr.message : nr.handled !== false && (at = true);
        }
        Ot.setLastToolFeedback(at ? null : Ht), at ? Lm(kt) : Ht && zu(), G.poke.bumpMap();
      })();
    }
    function Ce(F) {
      return F === 1 || F === 2 && !e.onpie;
    }
    function Ve(F) {
      return a(Z) || Ce(F.button) || F.button === 0 && F.shiftKey;
    }
    function Ke(F) {
      if (f) {
        if (nn(), B(F), F.button === 2 && e.onpie && !F.shiftKey) {
          F.preventDefault(), e.onpie(F.clientX, F.clientY);
          return;
        }
        if (Ve(F)) {
          F.preventDefault(), Tr(f, false), I(g, true), I(S, F.button, true), we = le, f.panX, f.panY, T = f.viewport.screenToWorldTile(le), J();
          return;
        }
        F.button === 0 && (_ = null, w = true, x = true, te(_e[0], _e[1]), Je());
      }
    }
    function Ne(F) {
      f && (B(F), !a(g) && (w && F.buttons & 1 && (te(_e[0], _e[1]), qe()), f instanceof kr && Je()));
    }
    function wt(F) {
      a(g) && he(F), F.button === 0 && (w = false, x = false, _ = null, Je());
    }
    function Rt(F) {
      if (!Q || !Q.micropolis || !f || !Q) return;
      const ue = F.key;
      if (ue === "Shift" && (I(Z, true), Je()), ue === "Control" && (M = true), ue.length === 1 && !F.ctrlKey && !F.metaKey && !F.altKey) {
        const $e = ym[ue.toLowerCase()];
        if ($e) {
          Ot.setActiveTool($e);
          return;
        }
      }
      switch (ue) {
        case " ":
          F.preventDefault(), Bt.dispatchShortcut(Ac(F), qt(F));
          break;
        case "ArrowLeft":
          Se || (Se = true, Le("left"));
          break;
        case "ArrowRight":
          ze || (ze = true, Le("right"));
          break;
        case "ArrowUp":
          Re || (Re = true, Le("up"));
          break;
        case "ArrowDown":
          De || (De = true, Le("down"));
          break;
        case ",":
          ke || (ke = true, Bt.dispatch("view.zoom-in", Ge()), et(ue));
          break;
        case ".":
          We || (We = true, Bt.dispatch("view.zoom-out", Ge()), et(ue));
          break;
        case "+":
          F.preventDefault(), Bt.dispatch("tile-layer.next", qt(F));
          break;
        case "_":
          F.preventDefault(), Bt.dispatch("tile-layer.previous", qt(F));
          break;
        default:
          Bt.dispatchShortcut(Ac(F), qt(F));
          break;
      }
    }
    function qt(F, ue = {}) {
      return {
        source: "keyboard",
        event: F,
        target: F.target,
        simulator: Q,
        tileRenderer: f,
        tileLayersLength: r.length,
        heatFlowRangeLow: Y,
        heatFlowRangeHigh: ve,
        args: ue
      };
    }
    function tn(F) {
      const ue = F.key;
      switch (ue === "Shift" && (I(Z, false), Je()), ue === "Control" && (M = false), ue) {
        case "ArrowLeft":
          Se = false, Be("left");
          break;
        case "ArrowRight":
          ze = false, Be("right");
          break;
        case "ArrowDown":
          De = false, Be("down");
          break;
        case "ArrowUp":
          Re = false, Be("up");
          break;
        case ",":
          ke = false, st(ue);
          break;
        case ".":
          We = false, st(ue);
          break;
      }
    }
    function Un(F) {
      if (!f || !Q) return;
      F.preventDefault(), F.stopPropagation();
      const $e = 1 + (F.deltaY > 0 ? -Fe : Fe);
      f.zoomBy($e), Q.render();
    }
    function Fn(F) {
      Q && Q.setTileSet(F);
    }
    function on(F) {
      !f || !Q || (f.tileLayer = F, Q.render());
    }
    function m() {
      c && document.activeElement !== c && c.focus();
    }
    function ft(F) {
      if (F.rotationRate) {
        const { alpha: ue, beta: $e, gamma: rt } = F.rotationRate;
        console.log(`TileView: handleDeviceMotion: event: ${F} alpha: ${ue} beta: ${$e} gamma: ${rt}`);
      }
    }
    Fr(() => {
      if (console.log("TileView.svelte: onMount"), typeof window < "u" && (window.addEventListener("devicemotion", ft, false), c)) {
        const F = c;
        F.addEventListener("mouseenter", () => {
          F.focus();
        });
      }
    }), cl(() => {
      if (console.log("TileView.svelte: onDestroy"), st(null), be(), typeof window < "u") {
        if (window.removeEventListener("mousemove", Me), window.removeEventListener("mouseup", he), window.removeEventListener("devicemotion", ft), c) {
          const F = c;
          F.removeEventListener("wheel", Un), F.removeEventListener("mouseenter", () => {
            F.focus();
          });
        }
        window.removeEventListener("resize", ar);
      }
      b = false, v = false, f = null, Xe && (Xe.disconnect(), console.log("TileView.svelte: ResizeObserver disconnected."));
    });
    function ar() {
      requestAnimationFrame(Dn);
    }
    var Fi = {
      initialize: yt,
      render: Je,
      shake: yn,
      setRemoteCursors: On,
      drawsPointer: yr,
      liftPointer: _t,
      drawsOverlays: xe,
      getView: Qt,
      setView: en,
      getMapViewport: Oi,
      trackMouse: B,
      onmousedown: Ke,
      onmousemove: Ne,
      onmouseup: wt,
      onkeydown: Rt,
      onkeyup: tn,
      onwheel: Un,
      setTileSet: Fn,
      setTileLayer: on,
      refocusCanvas: m
    }, kn = $v();
    let Dr;
    return Gt(kn, (F) => c = F, () => c), ce((F) => Dr = Tt(kn, "", Dr, F), [
      () => ({
        cursor: a(O) ? "none" : km(Ot.activeToolId, a(g), a(Z))
      })
    ]), ie("mousedown", kn, Ke), ie("mousemove", kn, Ne), ie("mouseup", kn, wt), ie("keydown", kn, Rt), ie("keyup", kn, tn), vn("mouseleave", kn, () => {
      a(g) || (w = false, x = false, _ = null, Ot.setHoverTile(null), Je());
    }), ie("contextmenu", kn, (F) => F.preventDefault()), q(n, kn), Pt(Fi);
  }
  Zt([
    "mousedown",
    "mousemove",
    "mouseup",
    "keydown",
    "keyup",
    "contextmenu"
  ]);
  const Ha = "micropolis-tools-shown", Va = "micropolis-tools-width", Er = 110, Qu = 360;
  function zv() {
    var _a2;
    try {
      return ((_a2 = globalThis.localStorage) == null ? void 0 : _a2.getItem(Ha)) !== "0";
    } catch {
      return true;
    }
  }
  function Hv() {
    var _a2;
    try {
      const n = Number((_a2 = globalThis.localStorage) == null ? void 0 : _a2.getItem(Va));
      return Number.isFinite(n) && n > 0 ? Math.max(Er, Math.min(Qu, n)) : null;
    } catch {
      return null;
    }
  }
  const Yt = It({
    shown: zv(),
    width: Hv()
  });
  function ui(n) {
    Yt.width = n === null ? null : Math.round(Math.max(Er, Math.min(Qu, n)));
    try {
      Yt.width === null ? localStorage.removeItem(Va) : localStorage.setItem(Va, String(Yt.width));
    } catch {
    }
  }
  function js() {
    Yt.shown = !Yt.shown;
    try {
      Yt.shown ? localStorage.removeItem(Ha) : localStorage.setItem(Ha, "0");
    } catch {
    }
  }
  let ed = null;
  function Nc(n) {
    ed = n;
  }
  function Dc(n, e) {
    ed == null ? void 0 : ed(n, e);
  }
  var Vv = re('<span class="ghost svelte-1r4g0cb" aria-hidden="true"> </span>'), Yv = re('<span class="afterimage svelte-1r4g0cb" data-part="afterimage"><!> <span class="now svelte-1r4g0cb"> </span></span>');
  function Ya(n, e) {
    At(e, true);
    let t = Ct(e, "ghosts", 19, () => []), r = Ct(e, "linger", 3, 240), i = K(It([])), o = K(0), c = null, d = 0;
    bt(() => {
      const S = e.value, T = t();
      if (c !== null && c !== S) {
        const w = performance.now(), x = [
          c,
          ...T
        ].filter((P) => P !== S), O = sr(() => a(i).filter((P) => w - P.at < r()));
        I(i, [
          ...O,
          ...x.map((P) => ({
            text: P,
            at: w,
            id: d++
          }))
        ], true);
      }
      c = S;
    }), bt(() => {
      if (!a(i).length) return;
      let S = requestAnimationFrame(function T(w) {
        I(o, w, true), a(i).some((x) => w - x.at < r()) ? S = requestAnimationFrame(T) : I(i, [], true);
      });
      return () => cancelAnimationFrame(S);
    });
    const h = (S) => Math.max(0, 1 - (a(o) - S.at) / r());
    var f = Yv(), b = L(f);
    gt(b, 17, () => a(i), (S) => S.id, (S, T) => {
      var w = Vv();
      let x;
      var O = L(w, true);
      E(w), ce((P) => {
        x = Tt(w, "", x, P), ae(O, a(T).text);
      }, [
        () => ({
          "--fade": h(a(T))
        })
      ]), q(S, w);
    });
    var v = R(b, 2), g = L(v, true);
    E(v), E(f), ce(() => ae(g, e.value)), q(n, f), Pt();
  }
  var qv = re('<span class="date svelte-12d2vi7" data-part="date"><!> <!></span>');
  function jv(n, e) {
    At(e, true);
    let t = Ct(e, "monthNames", 3, em), r = Ct(e, "linger", 3, 240), i = null;
    const o = oe(() => {
      const b = {
        month: e.month,
        year: e.year
      }, v = i ? tm(i, b) : {
        months: [],
        years: []
      };
      return i = b, v;
    }), c = (b) => t()[(b % 12 + 12) % 12] ?? "";
    var d = qv(), h = L(d);
    {
      let b = oe(() => c(e.month)), v = oe(() => a(o).months.map(c));
      Ya(h, {
        get value() {
          return a(b);
        },
        get ghosts() {
          return a(v);
        },
        get linger() {
          return r();
        }
      });
    }
    var f = R(h, 2);
    {
      let b = oe(() => String(e.year)), v = oe(() => a(o).years.map(String));
      Ya(f, {
        get value() {
          return a(b);
        },
        get ghosts() {
          return a(v);
        },
        get linger() {
          return r();
        }
      });
    }
    E(d), q(n, d), Pt();
  }
  var Xv = re('<div class="gauge svelte-14mg002" role="meter"><div class="track svelte-14mg002"><div class="bar svelte-14mg002"></div> <div class="zero svelte-14mg002"></div></div> <span class="key svelte-14mg002"> </span></div>'), Gv = re('<div data-panel-body="demand"></div>');
  function td(n, e) {
    At(e, true);
    let t = Ct(e, "compact", 3, false);
    const r = oe(() => {
      var _a2, _b2;
      G.demandR, G.demandC, G.demandI, G.cityTime;
      const d = ((_b2 = (_a2 = G.attachedSimulator) == null ? void 0 : _a2.micropolis) == null ? void 0 : _b2.getDemands()) ?? {
        res: 0,
        com: 0,
        ind: 0
      };
      return [
        {
          key: "R",
          name: "Residential",
          value: d.res,
          colour: "#00e600"
        },
        {
          key: "C",
          name: "Commercial",
          value: d.com,
          colour: "#3c5cff"
        },
        {
          key: "I",
          name: "Industrial",
          value: d.ind,
          colour: "#ffff00"
        }
      ];
    });
    var i = Gv();
    let o;
    gt(i, 21, () => a(r), (c) => c.key, (c, d) => {
      var h = Xv();
      fe(h, "aria-valuemin", -100), fe(h, "aria-valuemax", 100);
      var f = L(h), b = L(f);
      let v;
      Cn(2), E(f);
      var g = R(f, 2), S = L(g, true);
      E(g), E(h), ce((T, w) => {
        fe(h, "aria-label", `${a(d).name ?? ""} demand`), fe(h, "aria-valuenow", T), v = Tt(b, "", v, w), ae(S, a(d).key);
      }, [
        () => Math.round(a(d).value * 100),
        () => ({
          background: a(d).colour,
          height: `${Math.abs(a(d).value) * 50}%`,
          bottom: a(d).value >= 0 ? "50%" : `${50 - Math.abs(a(d).value) * 50}%`
        })
      ]), q(c, h);
    }), E(i), ce(() => o = ct(i, 1, "demand svelte-14mg002", null, o, {
      compact: t()
    })), q(n, i), Pt();
  }
  const fo = It({
    open: false
  });
  function nd() {
    fo.open = !fo.open;
  }
  const bn = It({
    text: "",
    x: 0,
    y: 0,
    below: 0
  });
  function $i() {
    bn.text = "";
  }
  function xr(n, e) {
    let t = e;
    const r = () => {
      const i = n.getBoundingClientRect();
      bn.text = t, bn.x = i.left + i.width / 2, bn.y = i.bottom + 6, bn.below = i.top;
    };
    return n.addEventListener("pointerenter", r), n.addEventListener("pointerleave", $i), n.addEventListener("pointerdown", $i), {
      update(i) {
        t = i, bn.text && r();
      },
      destroy() {
        n.removeEventListener("pointerenter", r), n.removeEventListener("pointerleave", $i), n.removeEventListener("pointerdown", $i), $i();
      }
    };
  }
  const rd = [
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
    "sound"
  ], Kv = (n) => typeof n == "string" && rd.includes(n), id = "micropolis-stack", di = 220, Jv = 640;
  function qa() {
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
          open: true
        },
        {
          panel: "demand",
          open: true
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
        }
      ]
    };
  }
  function sd(n) {
    const e = qa();
    if (!n || typeof n != "object") return e;
    const t = n;
    if (t.format !== "micropolis-stack") return e;
    const r = /* @__PURE__ */ new Set(), i = [];
    for (const o of Array.isArray(t.entries) ? t.entries : []) {
      if (!o || !Kv(o.panel) || r.has(o.panel)) continue;
      r.add(o.panel);
      const c = typeof o.height == "number" ? ad(o.height) : void 0;
      i.push(c === void 0 ? {
        panel: o.panel,
        open: !!o.open
      } : {
        panel: o.panel,
        open: !!o.open,
        height: c
      });
    }
    for (const o of rd) r.has(o) || i.push({
      panel: o,
      open: false
    });
    return {
      ...e,
      name: typeof t.name == "string" ? t.name : e.name,
      shown: typeof t.shown == "boolean" ? t.shown : e.shown,
      width: typeof t.width == "number" ? od(t.width) : e.width,
      entries: i
    };
  }
  const od = (n) => Math.round(Math.max(di, Math.min(Jv, n))), Zv = 40, Qv = 2e3, ad = (n) => Math.round(Math.max(Zv, Math.min(Qv, n)));
  function ey() {
    var _a2;
    try {
      const n = (_a2 = globalThis.localStorage) == null ? void 0 : _a2.getItem(id);
      return n ? sd(JSON.parse(n)) : qa();
    } catch {
      return qa();
    }
  }
  const pt = It(ey()), ho = It({
    panel: null,
    at: 0
  });
  function Zr() {
    var _a2;
    try {
      (_a2 = globalThis.localStorage) == null ? void 0 : _a2.setItem(id, JSON.stringify(pt));
    } catch {
    }
  }
  function kl(n) {
    return pt.entries.find((e) => e.panel === n);
  }
  function as(n, e) {
    const t = kl(n);
    t && (t.open = e, Zr());
  }
  function ty(n) {
    const e = kl(n);
    e && as(n, !e.open);
  }
  function ja(n, e) {
    const t = pt.entries.findIndex((r) => r.panel === n);
    if (t < 0) return -1;
    for (let r = t + e; r >= 0 && r < pt.entries.length; r += e) if (pt.entries[r].open) return r;
    return -1;
  }
  function Uc(n, e) {
    const t = pt.entries.findIndex((o) => o.panel === n), r = ja(n, e);
    if (t < 0 || r < 0) return;
    const [i] = pt.entries.splice(t, 1);
    pt.entries.splice(r, 0, i), Zr();
  }
  function Ki(n, e) {
    const t = kl(n);
    t && (e === null ? delete t.height : t.height = ad(e), Zr());
  }
  function Bc(n, e) {
    const t = pt.entries.findIndex((i) => i.panel === n);
    if (t < 0) return;
    const [r] = pt.entries.splice(t, 1);
    e === "top" ? pt.entries.unshift(r) : pt.entries.push(r), Zr();
  }
  function Xs(n) {
    pt.shown = n, Zr();
  }
  function Ns(n) {
    pt.width = od(n), Zr();
  }
  function xi(n) {
    pt.shown = true, as(n, true), ho.panel = n, ho.at = Date.now();
  }
  let Xa = null;
  function $c(n) {
    Xa = n;
  }
  let Vr = null;
  const Wc = () => JSON.stringify({
    shown: pt.shown,
    entries: pt.entries
  });
  function ny(n, e) {
    if (Vr && Vr.key === n && Vr.after === Wc()) {
      const o = Vr;
      if (Vr = null, !o.shown) Xs(false);
      else if (o.opened.length) for (const c of o.opened) as(c, false);
      else Xa == null ? void 0 : Xa.set(o.scroll);
      return;
    }
    const t = pt.shown, r = (Xa == null ? void 0 : Xa.get()) ?? 0, i = e.filter((o) => {
      var _a2;
      return !((_a2 = pt.entries.find((c) => c.panel === o)) == null ? void 0 : _a2.open);
    });
    for (const o of e) xi(o);
    Vr = {
      key: n,
      shown: t,
      opened: i,
      scroll: r,
      after: Wc()
    };
  }
  function ry() {
    Vr = null;
  }
  const iy = () => JSON.stringify(pt, null, 2);
  function sy(n) {
    const e = sd(JSON.parse(n));
    Object.assign(pt, e), Zr();
  }
  const ld = [
    "road",
    "police",
    "fire"
  ], oy = {
    road: 0,
    police: 1,
    fire: 2
  }, ay = {
    road: "Transportation",
    police: "Police",
    fire: "Fire"
  };
  let Kr = null, gr = K(false), fs = K(0);
  function hs() {
    var _a2;
    return ((_a2 = G.attachedSimulator) == null ? void 0 : _a2.micropolis) ?? null;
  }
  function ly() {
    G.budgetRevision, G.totalFunds, G.cityTax;
    const n = hs(), e = (h) => {
      if (!n) return {
        percent: 1,
        requested: 0,
        granted: 0
      };
      const f = n[`${h}Percent`], b = Number(n[`${h}Fund`]);
      return {
        percent: f,
        requested: b,
        granted: Math.floor(b * f)
      };
    }, t = e("road"), r = e("police"), i = e("fire"), o = n ? Number(n.taxFund) : 0, c = n ? Number(n.totalFunds) : 0, d = o - t.granted - r.granted - i.granted;
    return {
      tax: (n == null ? void 0 : n.cityTax) ?? 0,
      road: t,
      police: r,
      fire: i,
      collected: o,
      cashFlow: d,
      previous: c - (a(gr) ? d : 0),
      current: c,
      auto: (n == null ? void 0 : n.autoBudget) ?? true,
      waiting: a(gr)
    };
  }
  function xl(n) {
    hs() && (G.poke.setCityTax(Math.max(0, Math.min(20, Math.round(n)))), Dt(fs));
  }
  function cd(n, e) {
    const t = hs();
    t && (t.setFundingPercent(oy[n], Math.max(0, Math.min(1, e))), Dt(fs));
  }
  function cy(n) {
    hs() && (G.poke.setAutoBudget(n), Dt(fs));
  }
  function uy() {
    const n = G.attachedSimulator;
    n && Kr && !Kr.wasPaused && n.setPaused(false), G.syncFromEngine();
  }
  function ud() {
    a(gr) && (I(gr, false), G.clearBudgetModalRequest(), uy(), Kr = null, Dt(fs));
  }
  function dy() {
    if (!(!a(gr) || !Kr)) {
      xl(Kr.tax);
      for (const n of ld) cd(n, Kr.percents[n]);
      ud();
    }
  }
  function fy() {
    const n = hs(), e = G.attachedSimulator;
    !n || !e || (a(gr) || (Kr = {
      tax: n.cityTax,
      percents: {
        road: n.roadPercent,
        police: n.policePercent,
        fire: n.firePercent
      },
      wasPaused: e.paused
    }), I(gr, true), queueMicrotask(() => {
      a(gr) && (e.setPaused(true), G.syncFromEngine());
    }), Dt(fs));
  }
  function hy() {
    return G.registerBudgetWait(fy), () => G.registerBudgetWait(null);
  }
  function py() {
    return a(gr);
  }
  var my = re('<div class="scrub svelte-15fxgtu" role="group"><div class="scrub-head svelte-15fxgtu"><span> </span><span class="scrub-value svelte-15fxgtu"> </span></div> <input type="range" step="1" class="svelte-15fxgtu"/> <div class="scrub-ends svelte-15fxgtu"><span> </span><span> </span></div></div>'), gy = re('<div class="hud-feedback svelte-15fxgtu"> </div>'), vy = re('<div data-shake="" aria-live="polite"><div class="hud-row hud-row-primary svelte-15fxgtu"><button type="button" class="hot hud-funds svelte-15fxgtu"><!></button> <span class="hud-date svelte-15fxgtu"><button type="button" class="hot svelte-15fxgtu"><!></button> \xB7 <button type="button" class="hot svelte-15fxgtu"> </button></span></div> <div class="hud-row hud-meta svelte-15fxgtu"><button type="button" class="hot hud-rci svelte-15fxgtu"><!></button> <button type="button" class="hot hud-tax svelte-15fxgtu"> </button> <button type="button"> </button> <button type="button" class="hot hud-help svelte-15fxgtu" aria-label="Keys and help">?</button></div> <!> <!></div>');
  function yy(n, e) {
    At(e, true);
    const t = oe(() => G.totalFunds), r = oe(() => `${G.cityMonth}/${G.cityYear} \xB7 ${G.cityName || "Micropolis"}`), i = oe(() => G.simPaused ? "Paused" : Pi(G.speedId).label), o = oe(() => `Tax: ${G.cityTax}%`);
    let c = K(null), d = K(null), h = K(false);
    const f = (ee, de) => {
      const Me = de == null ? void 0 : de.getBoundingClientRect();
      return !!Me && ee.clientX >= Me.left && ee.clientX <= Me.right && ee.clientY >= Me.top && ee.clientY <= Me.bottom;
    };
    bt(() => {
      const ee = (de) => {
        I(h, f(de, a(c)) || a(g) !== null, true);
      };
      return addEventListener("pointermove", ee, {
        passive: true
      }), () => removeEventListener("pointermove", ee);
    });
    const b = (...ee) => ny(`hud-${ee.join("+")}`, ee), v = 240;
    let g = K(null);
    const S = (ee) => ee === "tax" ? {
      min: 0,
      max: 20
    } : {
      min: 0,
      max: Zn.length - 1
    }, T = (ee) => ee === "tax" ? G.cityTax : Math.max(0, Zn.findIndex((de) => de.id === G.speedId));
    function w(ee, de) {
      if (ee === "tax") de !== G.cityTax && xl(de);
      else {
        const Me = Zn[de];
        Me && Me.id !== G.speedId && Bt.dispatch(`sim.speed.${Me.id}`, {
          source: "panel"
        });
      }
    }
    const x = oe(() => a(g) ? T(a(g).kind) : 0), O = oe(() => {
      var _a2;
      return a(g) ? a(g).kind === "tax" ? `${a(x)}%` : ((_a2 = Zn[a(x)]) == null ? void 0 : _a2.label) ?? "" : "";
    });
    function P(ee, de) {
      if (ee.button !== 0) return;
      ee.preventDefault();
      const Me = ee.currentTarget;
      Me.setPointerCapture(ee.pointerId);
      const { min: Ie, max: tt } = S(de), Ae = T(de), qe = Me.getBoundingClientRect(), j = Math.max(4, Math.min(innerWidth - v - 4, ee.clientX - (Ae - Ie) / (tt - Ie) * v));
      I(g, {
        kind: de,
        left: j,
        top: qe.bottom + 6,
        startX: ee.clientX,
        start: Ae,
        dragging: true,
        moved: false
      }, true);
    }
    function D(ee) {
      var _a2;
      if (!((_a2 = a(g)) == null ? void 0 : _a2.dragging)) return;
      const { min: de, max: Me } = S(a(g).kind);
      Math.abs(ee.clientX - a(g).startX) > 3 && (a(g).moved = true);
      const Ie = Math.max(de, Math.min(Me, Math.round(a(g).start + (ee.clientX - a(g).startX) / v * (Me - de))));
      w(a(g).kind, Ie);
    }
    function _() {
      a(g) && (a(g).moved ? I(g, null) : a(g).dragging = false);
    }
    function M(ee) {
      var _a2;
      !a(g) || a(g).dragging || ((_a2 = ee.target) == null ? void 0 : _a2.closest(".scrub, .hud-tax, .hud-speed")) || I(g, null);
    }
    function C(ee) {
      if (!a(g)) return;
      if (ee.key === "Escape") {
        I(g, null);
        return;
      }
      const de = ee.key === "ArrowRight" || ee.key === "ArrowUp" ? 1 : ee.key === "ArrowLeft" || ee.key === "ArrowDown" ? -1 : 0;
      if (!de) return;
      ee.preventDefault(), ee.stopPropagation();
      const { min: Me, max: Ie } = S(a(g).kind);
      w(a(g).kind, Math.max(Me, Math.min(Ie, T(a(g).kind) + de)));
    }
    var H = vy();
    vn("pointerdown", Lr, M), vn("keydown", Lr, C, true);
    let W;
    var Z = L(H), le = L(Z), _e = L(le);
    {
      let ee = oe(() => `$${a(t).toLocaleString()}`);
      Ya(_e, {
        get value() {
          return a(ee);
        }
      });
    }
    E(le), Sr(le, (ee, de) => xr == null ? void 0 : xr(ee, de), () => "Money: click to see the Budget; click again to put it away");
    var we = R(le, 2), Se = L(we), ze = L(Se);
    jv(ze, {
      get month() {
        return G.cityMonth;
      },
      get year() {
        return G.cityYear;
      }
    }), E(Se), Sr(Se, (ee, de) => xr == null ? void 0 : xr(ee, de), () => "The date: click to see the Graphs; click again to put them away");
    var Re = R(Se, 2), De = L(Re, true);
    E(Re), Sr(Re, (ee, de) => xr == null ? void 0 : xr(ee, de), () => "The city: click to see it and its Evaluation; click again to put them away"), E(we), E(Z);
    var ke = R(Z, 2), We = L(ke), Fe = L(We);
    td(Fe, {
      compact: true
    }), E(We), Sr(We, (ee, de) => xr == null ? void 0 : xr(ee, de), () => "Demand for residential, commercial and industrial zones: click to see the Demand panel");
    var z = R(We, 2), V = L(z, true);
    E(z), Sr(z, (ee, de) => xr == null ? void 0 : xr(ee, de), () => "Tax: press and drag right for higher, left for lower; click to keep the slider up");
    var $ = R(z, 2);
    let se;
    var pe = L($, true);
    E($), Sr($, (ee, de) => xr == null ? void 0 : xr(ee, de), () => "Speed: press and drag right for faster, left for slower; click to keep the slider up");
    var ge = R($, 2);
    Gt(ge, (ee) => I(d, ee), () => a(d)), Sr(ge, (ee, de) => xr == null ? void 0 : xr(ee, de), () => "Keys and help (or press ?)"), E(ke);
    var Y = R(ke, 2);
    {
      var ve = (ee) => {
        const de = oe(() => S(a(g).kind));
        var Me = my();
        let Ie;
        var tt = L(Me), Ae = L(tt), qe = L(Ae, true);
        E(Ae);
        var j = R(Ae), he = L(j, true);
        E(j), E(tt);
        var J = R(tt, 2);
        jt(J);
        var Ge = R(J, 2), je = L(Ge), Qe = L(je, true);
        E(je);
        var nt = R(je), it = L(nt, true);
        E(nt), E(Ge), E(Me), ce(() => {
          fe(Me, "aria-label", a(g).kind === "tax" ? "Tax rate" : "Speed"), Ie = Tt(Me, "", Ie, {
            left: `${a(g).left ?? ""}px`,
            top: `${a(g).top ?? ""}px`,
            width: "240px"
          }), ae(qe, a(g).kind === "tax" ? "Tax" : "Speed"), ae(he, a(O)), fe(J, "min", a(de).min), fe(J, "max", a(de).max), Or(J, a(x)), fe(J, "aria-label", a(g).kind === "tax" ? "Tax rate" : "Speed"), ae(Qe, a(g).kind === "tax" ? "lower" : "slower"), ae(it, a(g).kind === "tax" ? "higher" : "faster");
        }), ie("input", J, (X) => a(g) && w(a(g).kind, Number(X.currentTarget.value))), q(ee, Me);
      };
      Ee(Y, (ee) => {
        a(g) && ee(ve);
      });
    }
    var Q = R(Y, 2);
    {
      var Xe = (ee) => {
        var de = gy(), Me = L(de, true);
        E(de), ce(() => ae(Me, Ot.lastToolFeedback)), q(ee, de);
      };
      Ee(Q, (ee) => {
        Ot.lastToolFeedback && ee(Xe);
      });
    }
    E(H), Gt(H, (ee) => I(c, ee), () => a(c)), ce(() => {
      W = ct(H, 1, "game-hud svelte-15fxgtu", null, W, {
        "beside-toggle": !Yt.shown,
        "see-through": a(h)
      }), fe(we, "title", a(r)), ae(De, G.cityName || "Micropolis"), ae(V, a(o)), se = ct($, 1, "hot hud-speed svelte-15fxgtu", null, se, {
        paused: G.simPaused
      }), ae(pe, a(i));
    }), ie("click", le, () => b("budget")), ie("click", Se, () => b("graph")), ie("click", Re, () => b("city", "evaluation")), ie("click", We, () => b("demand")), ie("pointerdown", z, (ee) => P(ee, "tax")), ie("pointermove", z, D), ie("pointerup", z, _), vn("pointercancel", z, _), ie("pointerdown", $, (ee) => P(ee, "speed")), ie("pointermove", $, D), ie("pointerup", $, _), vn("pointercancel", $, _), ie("click", ge, function(...ee) {
      nd == null ? void 0 : nd.apply(this, ee);
    }), q(n, H), Pt();
  }
  Zt([
    "click",
    "pointerdown",
    "pointermove",
    "pointerup",
    "input"
  ]);
  const wy = [
    {
      title: "Tools",
      rows: hl.flatMap((n) => n.tools.filter((e) => e.shortcut).map((e) => ({
        keys: e.shortcut,
        action: Du(e)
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
      rows: [
        {
          keys: "= \u2212",
          action: "Next / previous tile set (also in Options)"
        }
      ]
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
  var by = re('<div class="help-row svelte-11f9ikf"><dt class="svelte-11f9ikf"><kbd class="svelte-11f9ikf"> </kbd></dt> <dd class="svelte-11f9ikf"> </dd></div>'), _y = re('<section class="help-section svelte-11f9ikf"><h3 class="svelte-11f9ikf"> </h3> <dl class="help-list svelte-11f9ikf"></dl></section>'), Sy = re('<div class="help-backdrop svelte-11f9ikf" role="presentation"></div> <div class="help-modal svelte-11f9ikf" role="dialog" aria-labelledby="help-title" aria-modal="true"><header class="help-header svelte-11f9ikf"><h2 id="help-title" class="svelte-11f9ikf">Keyboard shortcuts</h2> <button type="button" class="help-close svelte-11f9ikf" aria-label="Close help">\xD7</button></header> <div class="help-body svelte-11f9ikf"></div> <section class="help-section help-more svelte-11f9ikf"><h3 class="svelte-11f9ikf">Read more</h3> <ul class="svelte-11f9ikf"><li><a href="/guide.html" target="_blank" rel="noopener" class="svelte-11f9ikf">Playing Micropolis</a>: this screen, its panels and keys</li> <li><a href="/manual/tutorial.html" target="_blank" rel="noopener" class="svelte-11f9ikf">Tutorial</a>: build a city step by step</li> <li><a href="/manual/reference.html" target="_blank" rel="noopener" class="svelte-11f9ikf">Reference</a>: every tool, window and menu</li> <li><a href="/manual/inside.html" target="_blank" rel="noopener" class="svelte-11f9ikf">Inside the simulator</a>: how the city works</li> <li><a href="/manual/index.html" target="_blank" rel="noopener" class="svelte-11f9ikf">The whole manual</a></li> <li><a href="/about.html" target="_blank" rel="noopener" class="svelte-11f9ikf">About Micropolis</a></li></ul></section> <p class="help-footer svelte-11f9ikf">Micropolis in WebAssembly \u2014 classic SimCity lineage, ported by Don Hopkins. <a href="https://github.com/SimHacker/MicropolisCore" target="_blank" rel="noopener noreferrer" class="svelte-11f9ikf">GitHub</a></p></div>', 1);
  function ky(n, e) {
    At(e, true);
    const t = oe(() => fo.open);
    function r() {
      fo.open = false;
    }
    const i = nd;
    function o(f) {
      return f.key === "?" || f.key === "/" && f.shiftKey;
    }
    Fr(() => {
      const f = (b) => {
        if (o(b)) {
          b.preventDefault(), b.stopImmediatePropagation(), i();
          return;
        }
        if (a(t)) {
          if (b.key === "Escape") {
            b.preventDefault(), b.stopImmediatePropagation(), r();
            return;
          }
          b.stopImmediatePropagation();
        }
      };
      return window.addEventListener("keydown", f, true), () => window.removeEventListener("keydown", f, true);
    });
    var c = Rn(), d = mt(c);
    {
      var h = (f) => {
        var b = Sy(), v = mt(b), g = R(v, 2), S = L(g), T = R(L(S), 2);
        E(S);
        var w = R(S, 2);
        gt(w, 21, () => wy, (x) => x.title, (x, O) => {
          var P = _y(), D = L(P), _ = L(D, true);
          E(D);
          var M = R(D, 2);
          gt(M, 21, () => a(O).rows, (C) => C.keys + C.action, (C, H) => {
            var W = by(), Z = L(W), le = L(Z), _e = L(le, true);
            E(le), E(Z);
            var we = R(Z, 2), Se = L(we, true);
            E(we), E(W), ce(() => {
              ae(_e, a(H).keys), ae(Se, a(H).action);
            }), q(C, W);
          }), E(M), E(P), ce(() => ae(_, a(O).title)), q(x, P);
        }), E(w), Cn(4), E(g), ie("click", v, r), ie("click", T, r), q(f, b);
      };
      Ee(d, (f) => {
        a(t) && f(h);
      });
    }
    q(n, c), Pt();
  }
  Zt([
    "click"
  ]);
  const gn = "center", In = (n) => (n % 360 + 360) % 360, Tl = (n, e) => In(Math.atan2(n, -e) * 180 / Math.PI), dd = (n) => {
    const e = n * Math.PI / 180;
    return {
      x: Math.sin(e),
      y: -Math.cos(e)
    };
  }, qr = (n, e) => {
    const t = Math.abs(In(n) - In(e));
    return t > 180 ? 360 - t : t;
  }, Ga = 1e-9, fd = (n, e) => n.subtend >= 360 || qr(e, n.direction) <= n.subtend / 2 + Ga, hd = (n, e) => e.inner ?? n.center.radius, xy = (n, e, t) => t >= hd(n, e) && (e.outer == null || t < e.outer);
  function Ty(n, e, t) {
    const r = Math.hypot(e, t);
    if (r < n.center.radius) return n.center.target ? gn : null;
    const i = Tl(e, t);
    let o = null;
    for (const c of n.slices) c.enabled === false || !xy(n, c, r) || !fd(c, i) || (!o || qr(i, c.direction) < qr(i, o.direction) - Ga || Math.abs(qr(i, c.direction) - qr(i, o.direction)) <= Ga && (c.ring ?? 0) < (o.ring ?? 0)) && (o = c);
    return (o == null ? void 0 : o.id) ?? null;
  }
  function zc(n, e, t) {
    for (let r = n.length - 1; r >= 0; r--) {
      const i = n[r];
      if (e >= i.x && e < i.x + i.w && t >= i.y && t < i.y + i.h) return i.id;
    }
    return null;
  }
  function Ka(n, e, t) {
    const r = n.slices.filter((c) => c.enabled !== false);
    if (!r.length) return null;
    const i = Math.min(...r.map((c) => c.ring ?? 0));
    let o = null;
    for (const c of r) (c.ring ?? 0) !== i || !fd(c, e) || (!o || qr(e, c.direction) < qr(e, o.direction)) && (o = c);
    return (o == null ? void 0 : o.id) ?? null;
  }
  function Hc(n, e, t) {
    const r = hd(n, e), i = e.outer ?? t, o = (v) => +v.toFixed(3);
    if (e.subtend >= 360) {
      const v = (g) => `M ${o(g)} 0 A ${o(g)} ${o(g)} 0 1 1 ${o(-g)} 0 A ${o(g)} ${o(g)} 0 1 1 ${o(g)} 0 Z`;
      return r > 0 ? `${v(i)} ${v(r)}` : v(i);
    }
    const c = e.direction - e.subtend / 2, d = e.direction + e.subtend / 2, h = (v, g) => {
      const S = dd(v);
      return `${o(S.x * g)} ${o(S.y * g)}`;
    }, f = e.subtend > 180 ? 1 : 0, b = r > 0 ? `L ${h(d, r)} A ${o(r)} ${o(r)} 0 ${f} 0 ${h(c, r)}` : "L 0 0";
    return `M ${h(c, i)} A ${o(i)} ${o(i)} 0 ${f} 1 ${h(d, i)} ${b} Z`;
  }
  function pd(n) {
    const { count: e, first: t = 0, clockwise: r = true, gap: i = 0, inner: o, outer: c, ring: d } = n;
    if (!(e >= 1)) return [];
    const h = 360 / e, f = n.prefix ?? (d ? `r${d}s` : "s");
    return Array.from({
      length: e
    }, (b, v) => {
      var _a2;
      const g = {
        id: ((_a2 = n.ids) == null ? void 0 : _a2[v]) ?? `${f}${v}`,
        direction: In(t + (r ? 1 : -1) * v * h),
        subtend: Math.max(0, h - i)
      };
      return o !== void 0 && (g.inner = o), c !== void 0 && (g.outer = c), d !== void 0 && (g.ring = d), g;
    });
  }
  function Ey(n, e = {}) {
    const t = [
      ...n
    ].map((o) => ({
      ...o,
      direction: In(o.direction)
    })).sort((o, c) => o.direction - c.direction), r = t.length, i = e.gap ?? 0;
    return t.map((o, c) => {
      const d = t[(c + r - 1) % r].direction, h = t[(c + 1) % r].direction, f = r === 1 ? 180 : In(o.direction - d) / 2, b = r === 1 ? 180 : In(h - o.direction) / 2, v = {
        id: o.id,
        direction: In(o.direction + (b - f) / 2),
        subtend: Math.max(0, f + b - i)
      };
      return e.inner !== void 0 && (v.inner = e.inner), e.outer !== void 0 && (v.outer = e.outer), e.ring !== void 0 && (v.ring = e.ring), v;
    });
  }
  const ua = 10;
  function Ay(n, e, t = false, r = {}) {
    const i = In(n), o = dd(i), c = i <= ua || i >= 360 - ua, d = Math.abs(i - 180) <= ua;
    if (t) {
      const T = i < 180;
      return {
        x: o.x * e,
        y: o.y * e,
        anchor: T ? "start" : "end",
        baseline: "middle",
        rotate: T ? i - 90 : i + 90,
        justify: "first",
        flow: "down"
      };
    }
    const h = {
      x: o.x * e,
      y: o.y * e,
      rotate: 0
    };
    if (c) return {
      ...h,
      anchor: "middle",
      baseline: "auto",
      justify: "bottom",
      flow: "up"
    };
    if (d) return {
      ...h,
      anchor: "middle",
      baseline: "hanging",
      justify: "top",
      flow: "down"
    };
    const f = i < 180, b = Math.abs(i - 90) <= 22.5 || Math.abs(i - 270) <= 22.5, v = i < 90 || i > 270, g = r.justify === "away" ? b ? "middle" : v ? "bottom" : "top" : "first", S = r.flow === "away" ? f ? "right" : "left" : g === "bottom" ? "up" : "down";
    return {
      ...h,
      anchor: f ? "start" : "end",
      baseline: "middle",
      justify: g,
      flow: S
    };
  }
  function Py(n, e, t = {}) {
    if (!n.length) return pd({
      ...t,
      count: e.length,
      ids: e
    });
    const r = [
      ...n
    ].map((T) => ({
      ...T,
      direction: In(T.direction)
    })).sort((T, w) => T.direction - w.direction), i = r.map((T, w) => {
      const x = r[(w + 1) % r.length], O = r.length === 1 ? 360 : In(x.direction - T.direction) || 360;
      return {
        from: T.direction,
        size: O,
        count: 0,
        share: 0
      };
    }), o = i.reduce((T, w) => T + w.size, 0);
    for (const T of i) T.share = e.length * T.size / o, T.count = Math.floor(T.share);
    let c = e.length - i.reduce((T, w) => T + w.count, 0);
    for (const T of [
      ...i
    ].sort((w, x) => x.share - x.count - (w.share - w.count))) {
      if (c-- <= 0) break;
      T.count++;
    }
    const d = r.map((T) => ({
      ...T,
      pinned: true
    }));
    let h = 0;
    for (const T of i) for (let w = 1; w <= T.count; w++) d.push({
      id: e[h++],
      direction: In(T.from + T.size * w / (T.count + 1)),
      pinned: false
    });
    d.sort((T, w) => T.direction - w.direction);
    const f = d.length;
    if (f === 1) return Ey(d, t);
    const b = (T) => In(d[(T + 1) % f].direction - d[T].direction) || 360, v = d.map((T, w) => b(w) / 2), g = d.map((T, w) => b((w + f - 1) % f) / 2);
    d.forEach((T, w) => {
      if (!T.pinned) return;
      const x = Math.min(g[w], v[w]);
      g[w] = v[w] = x, v[(w + f - 1) % f] = b((w + f - 1) % f) - x, g[(w + 1) % f] = b(w) - x;
    });
    const S = t.gap ?? 0;
    return d.map((T, w) => {
      const x = T.direction - g[w], O = T.direction + v[w], P = {
        id: T.id,
        direction: In((x + O) / 2),
        subtend: Math.max(0, O - x - S)
      };
      return t.inner !== void 0 && (P.inner = t.inner), t.outer !== void 0 && (P.outer = t.outer), t.ring !== void 0 && (P.ring = t.ring), P;
    });
  }
  const My = 12;
  function Ji(n, e = []) {
    const t = n.count ?? e.length, r = n.evenify === false ? 0 : n.evenify === true || n.evenify === void 0 ? My : n.evenify, i = t % 2 === 1 && t + 1 <= r ? t + 1 : t, o = pd({
      ...n,
      count: i
    }), c = {};
    return o.forEach((d, h) => {
      const f = e[h];
      f && (c[d.id] = f);
    }), {
      kind: "pie",
      label: n.label,
      shape: {
        center: n.center ?? {
          radius: 12
        },
        slices: o
      },
      items: c,
      labels: n.labels ?? {
        radius: 60
      },
      ...n.note ? {
        note: n.note
      } : {}
    };
  }
  const Vc = (n) => !!n && n.kind !== "linear";
  function Pn(n, e) {
    var _a2;
    const t = e.lastIndexOf(".");
    if (t < 0 || n.items[e]) return n.items[e];
    const r = n.items[e.slice(0, t)], i = Number(e.slice(t + 1));
    return Number.isInteger(i) ? (_a2 = r == null ? void 0 : r.list) == null ? void 0 : _a2[i] : void 0;
  }
  Object.fromEntries(Array.from({
    length: 12
  }, (n, e) => [
    String(e === 0 ? 12 : e),
    e * 30
  ]));
  const Zi = "back";
  function Cy(n, e, t = "Back") {
    if (n.keepShape) return n;
    const r = n.shape.slices.map((d) => n.items[d.id]).filter((d) => !!d), i = r.map((d, h) => `i${h}`), o = Py([
      {
        id: Zi,
        direction: e + 180
      }
    ], i), c = {
      [Zi]: {
        label: t,
        action: Zi
      }
    };
    return r.forEach((d, h) => c[i[h]] = d), {
      ...n,
      shape: {
        ...n.shape,
        slices: o
      },
      items: c
    };
  }
  const Yc = {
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
  function qc(n) {
    return n ? Object.keys(Yc).filter((e) => n[e]).map((e) => `${Yc[e]}:${n[e]}`).join(";") : "";
  }
  const Iy = {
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
  class Ry {
    constructor(e, t = {}) {
      this.pie = e, this.phase = "closed", this.current = null, this.targets = [], this.x = 0, this.y = 0, this.movedAt = 0, this.furthest = 0, this.sx = 0, this.sy = 0, this.visible = false, this.restX = 0, this.restY = 0, this.nudged = 0, this.policy = {
        ...Iy,
        ...t
      };
    }
    get open() {
      return this.phase !== "closed";
    }
    get pulled() {
      var _a2, _b2;
      const e = this.current;
      if (e === null || e === gn) return 0;
      const t = (_a2 = Pn(this.pie, e)) == null ? void 0 : _a2.pull;
      if (!t) return 1;
      const i = (((_b2 = this.pie.shape.slices.find((b) => b.id === e.split(".")[0])) == null ? void 0 : _b2.direction) ?? 0) * Math.PI / 180, o = (b, v) => b * Math.sin(i) - v * Math.cos(i), c = t.most ?? 1 / 0, [d, h] = [
        this.pullFrom(e),
        this.pie.shape.center.radius
      ], f = this.visible && Math.hypot(this.x, this.y) >= h ? o(this.x, this.y) - d : 0;
      return t.smooth ? Math.min(c, Math.max(0, 1 + f / (f > 0 ? t.step : Math.max(1, d - h)) + this.nudged / 10)) : Math.min(c, Math.max(1, 1 + Math.max(0, Math.floor(f / t.step)) + this.nudged));
    }
    pullFrom(e) {
      var _a2, _b2;
      const r = (((_a2 = this.pie.shape.slices.find((o) => o.id === e.split(".")[0])) == null ? void 0 : _a2.direction) ?? 0) * Math.PI / 180, i = this.targets.find((o) => o.id === e);
      return i ? Math.max(...[
        i.x,
        i.x + i.w
      ].flatMap((o) => [
        i.y,
        i.y + i.h
      ].map((c) => o * Math.sin(r) - c * Math.cos(r)))) : (((_b2 = this.pie.labels) == null ? void 0 : _b2.radius) ?? 60) + 40;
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
      this.phase = "pressed", this.movedAt = e, this.visible = false, this.nudged = 0, this.x = this.y = this.sx = this.sy = this.furthest = this.restX = this.restY = 0, this.current = this.pie.shape.center.target && !this.pie.linear ? gn : null, this.pie.linear && (this.visible = true), this.clock(e);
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
      const i = this.policy.smoothing;
      this.sx = this.sx * i + e * (1 - i), this.sy = this.sy * i + t * (1 - i);
      const o = this.current;
      this.current = this.pick(), this.current !== o && (this.nudged = 0);
    }
    aim(e, t) {
      if (this.phase === "closed") return;
      const r = this.current;
      this.current = Ka(this.pie.shape, e) ?? this.current, this.current !== r && (this.nudged = 0), this.visible = true, this.clock(t);
    }
    choices() {
      var _a2, _b2;
      const e = this.pie.shape.center.target ? [
        gn
      ] : [];
      for (const t of this.pie.shape.slices) {
        const r = this.pie.items[t.id];
        t.enabled === false || !r || ((r.label || !((_a2 = r.list) == null ? void 0 : _a2.length)) && e.push(t.id), (_b2 = r.list) == null ? void 0 : _b2.forEach((i, o) => e.push(`${t.id}.${o}`)));
      }
      return e.filter((t) => this.choosable(t));
    }
    step(e, t) {
      if (this.phase === "closed") return;
      const r = this.choices();
      if (!r.length) return;
      const i = this.current === null ? -1 : r.indexOf(this.current);
      this.current = r[(i + e + r.length) % r.length] ?? this.current, this.nudged = 0, this.visible = true, this.clock(t);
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
      if (this.pie.linear) return zc(this.targets, this.x, this.y);
      const e = this.pie.shape, t = () => Math.hypot(this.sx, this.sy) >= this.policy.minMotion ? Ka(e, Tl(this.sx, this.sy)) : this.current;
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
      return zc(this.targets, this.x, this.y) ?? Ty(this.pie.shape, this.x, this.y);
    }
    choosable(e) {
      if (e === null) return false;
      if (e === gn) return !!this.pie.shape.center.target;
      const t = Pn(this.pie, e);
      return t && t.list && !t.label ? false : t ? !t.disabled && (!(t.readout || t.info) || !!t.submenu) : this.policy.chooseEmpty;
    }
    release(e) {
      if (this.clock(e), this.phase === "closed") return null;
      if (this.phase === "pressed" && this.furthest <= this.policy.clickRadius && (this.current !== gn || !this.policy.clickChoosesCenter) && this.policy.stayOpenOnClick) return this.phase = "clicked", this.visible = true, null;
      const r = this.current;
      return this.readable(r) ? this.stayToRead(r) : (this.close(), this.choosable(r) ? {
        chosen: r
      } : {
        cancelled: true
      });
    }
    readable(e) {
      if (e === null || e === gn) return false;
      const t = Pn(this.pie, e);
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
  var Ly = re('<span class="state svelte-aa7qmt" aria-hidden="true"> </span>'), Oy = re('<span class="mark svelte-aa7qmt" aria-hidden="true"> </span>'), Fy = re('<span tabindex="-1"><!> <!></span>'), Ny = er('<circle class="shadow svelte-aa7qmt"></circle>'), Dy = er("<path></path>"), Uy = er('<path class="lit svelte-aa7qmt"></path>'), By = er('<line class="edge svelte-aa7qmt"></line>'), $y = er("<line></line>"), Wy = er('<line class="notch passed svelte-aa7qmt"></line>'), zy = re("<div><!> <!></div>"), Hy = re('<span class="title svelte-aa7qmt"> </span>'), Vy = re("<span> </span>"), Yy = re('<div role="menu"><svg width="2" height="2" viewBox="-1 -1 2 2" overflow="visible" aria-hidden="true" class="svelte-aa7qmt"><defs><radialGradient gradientUnits="userSpaceOnUse" cx="0" cy="0"><stop offset="0"></stop><stop></stop><stop></stop><stop offset="1" stop-opacity="0"></stop></radialGradient></defs><!><!><!><!><!><!><circle></circle></svg> <!> <!> <!> <span class="spoken svelte-aa7qmt" aria-live="assertive"> </span> <span class="spoken svelte-aa7qmt" aria-live="polite"> </span></div>'), qy = er('<svg class="virtual-pointer svelte-aa7qmt" width="13" height="20" viewBox="0 0 13 20" aria-hidden="true"><path d="M1 1 L1 16 L5 12 L8 19 L10 18 L7 11 L12 11 Z" fill="#000" stroke="#fff" stroke-width="1.2" stroke-linejoin="round"></path></svg>'), jy = re("<!>  <!>", 1);
  function El(n, e) {
    At(e, true);
    const t = (B, te = Vo, Ce = Vo, Ve = Vo) => {
      const Ke = oe(() => te().radio ? "menuitemradio" : te().checked !== void 0 ? "menuitemcheckbox" : "menuitem");
      var Ne = Fy(), wt = L(Ne);
      {
        var Rt = (on) => {
          var m = Ly(), ft = L(m, true);
          E(m), ce(() => ae(ft, te().radio ? te().checked ? "\u25C9" : "\u25CB" : te().checked ? "\u2611" : "\u2610")), q(on, m);
        };
        Ee(wt, (on) => {
          a(Ke) !== "menuitem" && on(Rt);
        });
      }
      var qt = R(wt, 1, true), tn = R(qt);
      {
        var Un = (on) => {
          var m = Oy(), ft = L(m, true);
          E(m), ce((ar) => ae(ft, ar), [
            () => x(te())
          ]), q(on, m);
        }, Fn = oe(() => x(te()));
        Ee(tn, (on) => {
          a(Fn) && on(Un);
        });
      }
      E(Ne), ce((on, m) => {
        ct(Ne, 1, $r([
          "label",
          {
            entry: Ve(),
            current: a(M) === Ce(),
            off: te().disabled,
            readout: te().readout,
            info: te().info || te().readout,
            wrap: te().wrap
          }
        ]), "svelte-aa7qmt"), fe(Ne, "role", a(Ke)), fe(Ne, "aria-checked", a(Ke) === "menuitem" ? void 0 : !!te().checked), Tt(Ne, on), fe(Ne, "aria-disabled", te().disabled || void 0), fe(Ne, "aria-haspopup", te().submenu ? "menu" : void 0), fe(Ne, "aria-roledescription", te().info || te().readout ? "information" : void 0), fe(Ne, "title", te().about), fe(Ne, "data-target", Ce()), ae(qt, m);
      }, [
        () => qc(te().colors),
        () => yn(te(), Ce())
      ]), ie("click", Ne, () => Ln(Ce())), q(B, Ne);
    }, r = {
      pie: "\u{1F967}",
      menu: "\u2630",
      command: ""
    };
    let i = Ct(e, "pressed", 3, true), o = Ct(e, "pinned", 3, false), c = Ct(e, "policy", 19, () => ({})), d = Ct(e, "shadow", 19, () => ({})), h = Ct(e, "lock", 3, false), f = Ct(e, "backSlice", 3, false), b = Ct(e, "title", 3, true), v = Ct(e, "describe", 3, true), g = Ct(e, "edgeSlide", 3, false), S = Ct(e, "marks", 3, r), T = Ct(e, "layout", 19, () => ({})), w = null;
    const x = (B) => {
      if (!S()) return "";
      const te = {
        ...r,
        ...S()
      };
      return B.submenu ? Vc(B.submenu) ? te.pie : te.menu : B.info || B.readout || B.disabled ? "" : te.command;
    };
    let O = K(It([]));
    const P = oe(() => a(O).length ? a(O)[a(O).length - 1].pie : e.pie), D = oe(() => a(O).length ? a(O)[a(O).length - 1].at : e.at);
    let _ = {
      x: 0,
      y: 0
    }, M = K(null), C = K(false), H = K(0), W = K(0), Z = 0, le = K(void 0);
    const _e = oe(() => {
      var _a2;
      return ((_a2 = a(P).labels) == null ? void 0 : _a2.radius) ?? 60;
    }), we = oe(() => e.radius ?? a(_e) + 44), Se = oe(() => a(P).shape.center.radius), ze = oe(() => e.edge ?? a(Se) + Math.max(12, (a(_e) - a(Se)) * 0.55)), Re = oe(() => d().radius ?? a(_e) + 64), De = oe(() => a(Re) + 96), ke = oe(() => d().opacity ?? 0.72), We = oe(() => a(ke) * 0.55), Fe = oe(() => a(P).linear ? 4 : 10), z = oe(() => !!a(P).linear), V = 96;
    let $ = K(It({
      top: -(a(_e) + 24),
      bottom: a(_e) + 24
    }));
    const se = (B, te) => {
      const Ce = B * Math.PI / 180;
      return {
        x: +(Math.sin(Ce) * te).toFixed(3),
        y: +(-Math.cos(Ce) * te).toFixed(3)
      };
    }, pe = oe(() => a(P).shape.slices.length < 2 ? [] : a(P).shape.slices.map((B) => B.direction - B.subtend / 2)), ge = oe(() => a(M) && a(M) !== gn ? a(P).shape.slices.find((B) => (B.id === a(M) || a(M).startsWith(`${B.id}.`)) && !!a(P).items[B.id]) : void 0), Y = `pie-shadow-${Math.random().toString(36).slice(2, 9)}`, ve = {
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
    let Q = null;
    function Xe(B, te) {
      Q && Q.item !== B && ee(), !(!(B == null ? void 0 : B.preview) || B.disabled || (Q == null ? void 0 : Q.n) === te) && (Q = {
        item: B,
        n: te
      }, B.preview(te));
    }
    function ee() {
      var _a2, _b2;
      const B = Q;
      Q = null, (_b2 = B == null ? void 0 : (_a2 = B.item).preview) == null ? void 0 : _b2.call(_a2, null);
    }
    function de() {
      var _a2;
      if (w) {
        if (I(H, w.pulled, true), w.open) {
          const B = w.current && w.current !== gn ? Pn(a(P), w.current) : void 0;
          (B == null ? void 0 : B.pull) && I(W, w.pullFrom(w.current), true), Xe(B, a(H));
        }
        w.current !== a(M) && (I(M, w.current, true), (_a2 = e.onhighlight) == null ? void 0 : _a2.call(e, a(M), a(M) ? Pn(a(P), a(M)) : void 0)), I(C, o() || w.visible, true);
      }
    }
    function Me(B, te = false) {
      var _a2, _b2;
      if (de(), !!B) {
        if ("read" in B) {
          xe(B.read);
          return;
        }
        if ("cancelled" in B && !te && a(O).length && (B = {
          chosen: Zi
        }), "chosen" in B) {
          const Ce = B.chosen, Ve = Ce === gn ? void 0 : Pn(a(P), Ce);
          if ((Ve == null ? void 0 : Ve.preview) && ((Q == null ? void 0 : Q.item) !== Ve && Xe(Ve, 1), Q = null), Ce === Zi && a(O).length) {
            I(O, a(O).slice(0, -1).map((Ke, Ne, wt) => Ne === wt.length - 1 ? {
              ...Ke,
              at: {
                ..._
              }
            } : Ke), true), a(O).length || I(Ie, {
              ..._
            }, true), Je(false);
            return;
          }
          if (Ve && Vc(Ve.submenu)) {
            const Ke = a(P).shape.slices.find((Ne) => Ne.id === Ce.split(".")[0]);
            I(O, [
              ...a(O),
              {
                pie: f() ? Cy(Ve.submenu, (Ke == null ? void 0 : Ke.direction) ?? 0) : Ve.submenu,
                at: {
                  ..._
                }
              }
            ], true), Je(false);
            return;
          }
          dt(), I(O, [], true), Qe(), (_a2 = e.onchoose) == null ? void 0 : _a2.call(e, Ce, Ve);
          return;
        }
        dt(), I(O, [], true), Qe(), (_b2 = e.oncancel) == null ? void 0 : _b2.call(e);
      }
    }
    let Ie = K(null);
    const tt = oe(() => a(Ie) ?? e.at);
    let Ae = K(It({
      x: 0,
      y: 0
    }));
    const qe = oe(() => {
      const B = (a(O).length ? a(D) : a(tt)) ?? e.at;
      return B ? {
        x: B.x + a(Ae).x,
        y: B.y + a(Ae).y
      } : null;
    });
    let j = K(null), he = false, J = false;
    const Ge = () => typeof document < "u" && !!document.pointerLockElement;
    function je() {
      var _a2, _b2;
      if (Ge() || typeof document > "u") return;
      const B = document.documentElement;
      try {
        const te = (_a2 = B.requestPointerLock) == null ? void 0 : _a2.call(B);
        J = true, (_b2 = te == null ? void 0 : te.catch) == null ? void 0 : _b2.call(te, () => J = false);
      } catch {
        J = false;
      }
    }
    function Qe() {
      J && (J = false, typeof document < "u" && document.pointerLockElement === document.documentElement && document.exitPointerLock());
    }
    function nt() {
      const B = a(qe);
      w && B && Ge() && I(j, {
        x: B.x + w.x,
        y: B.y + w.y
      }, true);
    }
    bt(() => (a(qe), sr(nt), document.addEventListener("pointerlockchange", nt), () => document.removeEventListener("pointerlockchange", nt)));
    function it(B) {
      _ = {
        x: B.clientX,
        y: B.clientY
      };
      const te = a(qe);
      if (B.clientX, B.clientY, !w || !te) return;
      const Ce = !!document.pointerLockElement;
      Ce ? w.motion(B.movementX, B.movementY, B.timeStamp) : w.pointer(B.clientX - te.x, B.clientY - te.y, B.timeStamp), I(j, Ce ? {
        x: te.x + w.x,
        y: te.y + w.y
      } : null, true), de();
    }
    function X(B) {
      !w || o() || (B.preventDefault(), B.stopPropagation());
    }
    function be() {
      const B = (Ve) => {
        Ve.preventDefault(), Ve.stopPropagation(), te();
      }, te = () => {
        window.removeEventListener("click", B, true), clearTimeout(Ce);
      };
      window.addEventListener("click", B, true);
      const Ce = setTimeout(te, 400);
    }
    function Le(B) {
      !w || o() || (B.preventDefault(), B.stopPropagation(), w.press(B.timeStamp), de());
    }
    function Be(B) {
      !w || o() || (B.preventDefault(), B.stopPropagation(), he = false, Ge() || I(j, null), Me(w.release(B.timeStamp)), w || be());
    }
    const et = /* @__PURE__ */ new Set(), st = {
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
    function ut(B) {
      et.delete(B.key);
    }
    function vt(B) {
      var _a2, _b2;
      if (!w) return;
      if (B.key === "Escape") {
        B.preventDefault(), Me(w.cancel(), true);
        return;
      }
      if (st[B.key] && a(z)) {
        B.preventDefault(), B.stopPropagation(), w.step(B.key === "ArrowDown" || B.key === "ArrowRight" ? 1 : -1, B.timeStamp), de();
        return;
      }
      if (st[B.key]) {
        B.preventDefault(), B.stopPropagation(), et.add(B.key);
        let Ve = 0, Ke = 0;
        for (const Ne of et) Ve += st[Ne][0], Ke += st[Ne][1];
        (Ve || Ke) && w.aim(Tl(Ve, Ke), B.timeStamp), de();
        return;
      }
      if (B.key === "Tab") {
        B.preventDefault(), B.stopPropagation(), w.step(B.shiftKey ? -1 : 1, B.timeStamp), de();
        return;
      }
      if (B.key === "Enter" || B.key === " ") {
        B.preventDefault(), B.stopPropagation(), Me(w.choose(B.timeStamp), true);
        return;
      }
      if ((B.key === "+" || B.key === "=" || B.key === "-") && a(M) && ((_a2 = Pn(a(P), a(M))) == null ? void 0 : _a2.pull)) {
        B.preventDefault(), B.stopPropagation(), w.nudge(B.key === "-" ? -1 : 1), de();
        return;
      }
      const te = ve[B.code];
      if (te === void 0) return;
      B.preventDefault();
      const Ce = te === "center" ? a(P).shape.center.target ? gn : null : Ka(a(P).shape, te);
      Ce && (Ce === gn || a(P).items[Ce] && !((_b2 = a(P).items[Ce]) == null ? void 0 : _b2.disabled)) && Me({
        chosen: Ce
      });
    }
    function yt() {
      w && (w.tick(performance.now()), de(), a(C) || (Z = requestAnimationFrame(yt)));
    }
    function Je(B = i()) {
      if (dt(), !e.at) return;
      I(Ae, {
        x: 0,
        y: 0
      }, true), I(j, null), a(O).length || a(Ie) ? {
        ..._
      } : {
        ...e.at
      }, w = new Ry(a(P), c());
      const te = performance.now();
      he = B && !o(), he && !a(O).length && !a(Ie) && ({
        ...e.at
      }, h() && je()), B && !o() ? w.press(te) : w.openClicked(te), de(), nt(), window.addEventListener("pointermove", it, true), window.addEventListener("pointerdown", Le, true), window.addEventListener("pointerup", Be, true), window.addEventListener("keydown", vt, true), window.addEventListener("keyup", ut, true);
      for (const Ce of [
        "mousedown",
        "mouseup",
        "click",
        "auxclick",
        "contextmenu"
      ]) window.addEventListener(Ce, X, true);
      a(C) || (Z = requestAnimationFrame(yt));
    }
    function dt() {
      if (ee(), w = null, I(M, null), I(H, 0), I(C, false), !(typeof window > "u")) {
        cancelAnimationFrame(Z), window.removeEventListener("pointermove", it, true), window.removeEventListener("pointerdown", Le, true), window.removeEventListener("pointerup", Be, true), window.removeEventListener("keydown", vt, true), window.removeEventListener("keyup", ut, true);
        for (const B of [
          "mousedown",
          "mouseup",
          "click",
          "auxclick",
          "contextmenu"
        ]) window.removeEventListener(B, X, true);
        et.clear();
      }
    }
    bt(() => (e.at, e.pie, o(), sr(() => {
      I(O, [], true), I(Ie, null), Je();
    }), () => sr(dt))), cl(() => {
      dt(), Qe();
    }), bt(() => {
      if (!a(C) || !a(le) || !e.at) return;
      const B = a(le), te = a(qe) ?? e.at, Ce = requestAnimationFrame(() => {
        var _a2;
        if (!w) return;
        const Ve = [
          ...B.querySelectorAll(".group")
        ].map((Ke) => Ke.getBoundingClientRect());
        if (Ve.length) {
          const Ke = a(z) ? -1 / 0 : a(ze), Ne = Math.round(Math.min(-Ke, ...Ve.map((Rt) => Rt.top - te.y))), wt = Math.round(Math.max(Ke, ...Ve.map((Rt) => Rt.bottom - te.y)));
          (Ne !== a($).top || wt !== a($).bottom) && I($, {
            top: Ne,
            bottom: wt
          }, true);
        }
        if (Ve.length && !a(Ae).x && !a(Ae).y && !sn && typeof innerWidth == "number") {
          const Ne = (_a2 = B.querySelector(".title")) == null ? void 0 : _a2.getBoundingClientRect(), Rt = v() && (!!a(P).note || Object.values(a(P).items).some((ft) => ft == null ? void 0 : ft.about)) ? [
            ...Ve,
            {
              left: te.x,
              right: te.x,
              top: te.y + a($).bottom + a(Fe),
              bottom: te.y + a($).bottom + a(Fe) + V
            }
          ] : [
            ...Ve
          ];
          Ne && Rt.push({
            left: te.x - Ne.width / 2,
            right: te.x + Ne.width / 2,
            top: te.y + a($).top - a(Fe) - Ne.height,
            bottom: te.y + a($).top - a(Fe)
          });
          const qt = Math.min(...Rt.map((ft) => ft.left)), tn = Math.max(...Rt.map((ft) => ft.right)), Un = Math.min(...Rt.map((ft) => ft.top)), Fn = Math.max(...Rt.map((ft) => ft.bottom)), on = qt < 4 ? 4 - qt : tn > innerWidth - 4 ? innerWidth - 4 - tn : 0, m = Un < 4 ? 4 - Un : Fn > innerHeight - 4 ? innerHeight - 4 - Fn : 0;
          if (on || m) {
            const ft = {
              x: Math.round(on),
              y: Math.round(m)
            };
            g() ? un(ft) : I(Ae, ft, true);
            return;
          }
        }
        w.targets = [
          ...B.querySelectorAll("[data-target]")
        ].map((Ke) => {
          const Ne = Ke.getBoundingClientRect();
          return {
            id: Ke.dataset.target ?? "",
            x: Ne.left - te.x,
            y: Ne.top - te.y,
            w: Ne.width,
            h: Ne.height
          };
        });
      });
      return () => cancelAnimationFrame(Ce);
    });
    let sn = false;
    function un(B) {
      sn = true;
      const te = performance.now(), Ce = 180, Ve = (Ke) => {
        const Ne = Math.min(1, (Ke - te) / Ce), wt = 1 - (1 - Ne) ** 3;
        I(Ae, {
          x: Math.round(B.x * wt),
          y: Math.round(B.y * wt)
        }, true);
        const Rt = a(qe);
        w && Rt && Ge() && I(j, {
          x: Rt.x + w.x,
          y: Rt.y + w.y
        }, true), Ne < 1 && w ? requestAnimationFrame(Ve) : sn = false;
      };
      requestAnimationFrame(Ve);
    }
    const yn = (B, te) => {
      var _a2;
      return ((_a2 = B == null ? void 0 : B.pull) == null ? void 0 : _a2.text) && a(M) === te && a(H) ? B.pull.text(a(H)) : B == null ? void 0 : B.label;
    }, ot = oe(() => {
      const B = a(M) && a(M) !== gn ? Pn(a(P), a(M)) : void 0, te = (B == null ? void 0 : B.pull) && a(P).shape.slices.find((Ke) => {
        var _a2;
        return Ke.id === ((_a2 = a(M)) == null ? void 0 : _a2.split(".")[0]);
      });
      if (!(B == null ? void 0 : B.pull) || !te) return [];
      const { step: Ce, most: Ve = 1 / 0 } = B.pull;
      return Array.from({
        length: Math.max(0, Math.min(Ve, Math.floor(a(H)) + Math.ceil(120 / Ce), 400) - 1)
      }, (Ke, Ne) => {
        const wt = se(te.direction, a(W) + (Ne + 1) * Ce), [Rt, qt] = [
          se(te.direction + 90, 1).x,
          se(te.direction + 90, 1).y
        ], tn = (Ne + 2) % 10 && Ce < 10 ? 4 : 9;
        return {
          x1: wt.x - Rt * tn,
          y1: wt.y - qt * tn,
          x2: wt.x + Rt * tn,
          y2: wt.y + qt * tn,
          passed: Ne + 2 <= a(H)
        };
      });
    }), dn = oe(() => {
      var _a2;
      const B = a(M) && a(M) !== gn ? Pn(a(P), a(M)) : void 0, te = ((_a2 = B == null ? void 0 : B.pull) == null ? void 0 : _a2.smooth) && a(P).shape.slices.find((Ce) => {
        var _a3;
        return Ce.id === ((_a3 = a(M)) == null ? void 0 : _a3.split(".")[0]);
      });
      return !(B == null ? void 0 : B.pull) || !te ? null : {
        a: se(te.direction, a(Se)),
        b: se(te.direction, a(H) <= 1 ? a(Se) + (a(W) - a(Se)) * a(H) : a(W) + (a(H) - 1) * B.pull.step)
      };
    });
    let nn = K(null), fn = K(0);
    bt(() => {
      a(hn), a(qe), a(Ae);
      const B = a(nn);
      if (!B || typeof innerWidth != "number") return;
      const te = requestAnimationFrame(() => {
        const Ce = B.getBoundingClientRect(), Ve = 4, Ke = Ce.left - a(fn), Ne = Ce.right - a(fn);
        I(fn, Ke < Ve ? Ve - Ke : Ne > innerWidth - Ve ? innerWidth - Ve - Ne : 0, true);
      });
      return () => cancelAnimationFrame(te);
    });
    const _n = oe(() => {
      var _a2;
      return a(M) && a(M) !== gn ? ((_a2 = Pn(a(P), a(M))) == null ? void 0 : _a2.about) ?? "" : "";
    }), hn = oe(() => a(_n) || (a(M) ? "" : a(P).note ?? ""));
    function Ln(B) {
      var _a2;
      const te = Pn(a(P), B);
      !o() || !te || te.disabled || ((te.info || te.readout) && !te.submenu ? xe(B) : (_a2 = e.onchoose) == null ? void 0 : _a2.call(e, B, te));
    }
    function On(B) {
      const te = {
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
      }[B.anchor], Ce = {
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
      }[B.justify], Ke = B.flow === "up" || B.flow === "down" ? {
        start: "flex-start",
        middle: "center",
        end: "flex-end"
      }[B.anchor] : {
        first: "flex-start",
        top: "flex-start",
        middle: "center",
        bottom: "flex-end"
      }[B.justify];
      return {
        translate: `${te[0]} ${Ce[0]}`,
        origin: `${te[1]} ${Ce[1]}`,
        align: Ke
      };
    }
    const yr = (B) => (B ?? "").replace(/\s*\n\s*/g, " "), Sn = (B) => B ? B.submenu ? ", submenu" : B.info || B.readout ? ", information" : B.disabled ? ", unavailable" : B.radio || B.checked !== void 0 ? B.checked ? ", checked" : ", not checked" : "" : "";
    let _t = K("");
    function xe(B) {
      var _a2;
      const te = Pn(a(P), B), Ce = [
        yr(te == null ? void 0 : te.label),
        te == null ? void 0 : te.about
      ].filter(Boolean).join(". ");
      I(_t, a(_t) === Ce ? `${Ce} ` : Ce, true), (_a2 = e.onread) == null ? void 0 : _a2.call(e, B, te);
    }
    var zt = jy(), Qt = mt(zt);
    {
      var en = (B) => {
        const te = oe(() => a(qe) ?? e.at);
        var Ce = Yy();
        let Ve;
        var Ke = L(Ce), Ne = L(Ke), wt = L(Ne), Rt = L(wt);
        Tt(Rt, "", {}, {
          "stop-color": "var(--pie-shadow)"
        });
        var qt = R(Rt);
        Tt(qt, "", {}, {
          "stop-color": "var(--pie-shadow)"
        });
        var tn = R(qt);
        Tt(tn, "", {}, {
          "stop-color": "var(--pie-shadow)"
        });
        var Un = R(tn);
        Tt(Un, "", {}, {
          "stop-color": "var(--pie-shadow)"
        }), E(wt), E(Ne);
        var Fn = R(Ne);
        {
          var on = (He) => {
            var Ue = Ny();
            ce(() => {
              fe(Ue, "r", a(De)), fe(Ue, "fill", `url(#${Y})`);
            }), q(He, Ue);
          };
          Ee(Fn, (He) => {
            a(z) || He(on);
          });
        }
        var m = R(Fn);
        {
          var ft = (He) => {
            var Ue = Rn(), ht = mt(Ue);
            gt(ht, 17, () => a(P).shape.slices, (mn) => mn.id, (mn, ln) => {
              const Qr = oe(() => a(P).items[a(ln).id]);
              var Bn = Dy();
              ce((Yn) => {
                var _a2;
                fe(Bn, "d", Yn), fe(Bn, "data-slot", a(ln).id), ct(Bn, 0, $r([
                  "hit",
                  {
                    off: !a(Qr) || a(ln).enabled === false || ((_a2 = a(Qr)) == null ? void 0 : _a2.disabled)
                  }
                ]), "svelte-aa7qmt");
              }, [
                () => Hc(a(P).shape, a(ln), a(we))
              ]), ie("click", Bn, () => Ln(a(ln).id)), q(mn, Bn);
            }), q(He, Ue);
          };
          Ee(m, (He) => {
            o() && !a(z) && He(ft);
          });
        }
        var ar = R(m);
        {
          var Fi = (He) => {
            var Ue = Uy();
            ce((ht) => fe(Ue, "d", ht), [
              () => Hc(a(P).shape, a(ge), a(ze))
            ]), q(He, Ue);
          };
          Ee(ar, (He) => {
            a(ge) && !a(z) && He(Fi);
          });
        }
        var kn = R(ar);
        gt(kn, 17, () => a(z) ? [] : a(pe), Vs, (He, Ue) => {
          const ht = oe(() => se(a(Ue), a(Se))), mn = oe(() => se(a(Ue), a(ze)));
          var ln = By();
          ce(() => {
            fe(ln, "x1", a(ht).x), fe(ln, "y1", a(ht).y), fe(ln, "x2", a(mn).x), fe(ln, "y2", a(mn).y);
          }), q(He, ln);
        });
        var Dr = R(kn);
        gt(Dr, 17, () => a(ot), Vs, (He, Ue) => {
          var ht = $y();
          ce(() => {
            fe(ht, "x1", a(Ue).x1), fe(ht, "y1", a(Ue).y1), fe(ht, "x2", a(Ue).x2), fe(ht, "y2", a(Ue).y2), ct(ht, 0, $r([
              "notch",
              {
                passed: a(Ue).passed
              }
            ]), "svelte-aa7qmt");
          }), q(He, ht);
        });
        var F = R(Dr);
        {
          var ue = (He) => {
            var Ue = Wy();
            ce(() => {
              fe(Ue, "x1", a(dn).a.x), fe(Ue, "y1", a(dn).a.y), fe(Ue, "x2", a(dn).b.x), fe(Ue, "y2", a(dn).b.y);
            }), q(He, Ue);
          };
          Ee(F, (He) => {
            a(dn) && He(ue);
          });
        }
        var $e = R(F);
        E(Ke);
        var rt = R(Ke, 2);
        gt(rt, 17, () => a(P).shape.slices, (He) => He.id, (He, Ue) => {
          const ht = oe(() => a(P).items[a(Ue).id]);
          var mn = Rn(), ln = mt(mn);
          {
            var Qr = (Bn) => {
              const Yn = oe(() => {
                var _a2;
                return Ay(a(Ue).direction, a(_e), (_a2 = a(P).labels) == null ? void 0 : _a2.rotate, {
                  ...T(),
                  ...a(P).labels,
                  ...a(ht).layout
                });
              }), ei = oe(() => On(a(Yn)));
              var Ur = zy();
              let bs;
              var _s = L(Ur);
              {
                var Ro = (rr) => {
                  t(rr, () => a(ht), () => a(Ue).id, () => false);
                };
                Ee(_s, (rr) => {
                  a(ht).label && rr(Ro);
                });
              }
              var ti = R(_s, 2);
              gt(ti, 17, () => a(ht).list ?? [], Vs, (rr, Ss, Br) => {
                t(rr, () => a(Ss), () => `${a(Ue).id}.${Br}`, () => true);
              }), E(Ur), ce(() => {
                ct(Ur, 1, $r([
                  "group",
                  `flow-${a(Yn).flow}`
                ]), "svelte-aa7qmt"), bs = Tt(Ur, "", bs, {
                  left: `${a(Yn).x ?? ""}px`,
                  top: `${a(Yn).y ?? ""}px`,
                  translate: a(ei).translate,
                  "transform-origin": a(ei).origin,
                  "align-items": a(z) ? "stretch" : a(ei).align,
                  transform: a(Yn).rotate ? `rotate(${a(Yn).rotate}deg)` : void 0
                });
              }), q(Bn, Ur);
            };
            Ee(ln, (Bn) => {
              var _a2;
              a(ht) && (a(ht).label || ((_a2 = a(ht).list) == null ? void 0 : _a2.length)) && Bn(Qr);
            });
          }
          q(He, mn);
        });
        var kt = R(rt, 2);
        {
          var Oe = (He) => {
            var Ue = Hy();
            let ht;
            var mn = L(Ue, true);
            E(Ue), ce(() => {
              ht = Tt(Ue, "", ht, {
                "--t": `${a($).top - a(Fe)}px`
              }), ae(mn, a(P).label);
            }), q(He, Ue);
          };
          Ee(kt, (He) => {
            b() && a(P).label && He(Oe);
          });
        }
        var pn = R(kt, 2);
        {
          var at = (He) => {
            var Ue = Vy();
            let ht;
            var mn = L(Ue, true);
            E(Ue), Gt(Ue, (ln) => I(nn, ln), () => a(nn)), ce(() => {
              ct(Ue, 1, $r([
                "about",
                {
                  note: !a(_n)
                }
              ]), "svelte-aa7qmt"), ht = Tt(Ue, "", ht, {
                "--d": `${a($).bottom + a(Fe)}px`,
                "--dw": "416px",
                "--dh": "96px",
                "--ds": `${a(fn) ?? ""}px`
              }), ae(mn, a(hn));
            }), q(He, Ue);
          };
          Ee(pn, (He) => {
            v() && a(hn) && He(at);
          });
        }
        var Ht = R(pn, 2), xt = L(Ht, true);
        E(Ht);
        var an = R(Ht, 2), nr = L(an, true);
        E(an), E(Ce), Gt(Ce, (He) => I(le, He), () => a(le)), ce((He, Ue) => {
          ct(Ce, 1, $r([
            "pie",
            {
              pinned: o(),
              linear: a(z)
            }
          ]), "svelte-aa7qmt"), Ve = Tt(Ce, He, Ve, {
            left: `${a(te).x ?? ""}px`,
            top: `${a(te).y ?? ""}px`
          }), fe(Ce, "aria-label", a(P).label ?? "Pie menu"), fe(wt, "id", Y), fe(wt, "r", a(De)), fe(Rt, "stop-opacity", a(We)), fe(qt, "offset", 0.55 * a(_e) / a(De)), fe(qt, "stop-opacity", a(We)), fe(tn, "offset", a(Re) / a(De)), fe(tn, "stop-opacity", a(ke)), fe($e, "r", a(z) ? 0 : a(Se)), ct($e, 0, $r([
            "center",
            {
              current: a(M) === gn,
              target: a(P).shape.center.target
            }
          ]), "svelte-aa7qmt"), ae(xt, Ue), ae(nr, a(_t));
        }, [
          () => qc({
            ...e.colors,
            ...a(P).colors
          }),
          () => a(M) === gn ? "Centre" : a(M) ? `${yr(yn(Pn(a(P), a(M)), a(M)))}${Sn(Pn(a(P), a(M)))}${a(_n) ? `. ${a(_n)}` : ""}` : ""
        ]), q(B, Ce);
      };
      Ee(Qt, (B) => {
        e.at && a(C) && B(en);
      });
    }
    var Oi = R(Qt, 2);
    {
      var Dn = (B) => {
        var te = qy();
        let Ce;
        ce(() => Ce = Tt(te, "", Ce, {
          left: `${a(j).x ?? ""}px`,
          top: `${a(j).y ?? ""}px`
        })), q(B, te);
      };
      Ee(Oi, (B) => {
        a(j) && B(Dn);
      });
    }
    q(n, zt), Pt();
  }
  Zt([
    "click"
  ]);
  var Xy = er('<rect height="1"></rect>'), Gy = er('<svg class="svg-pointer svelte-psqoir" data-part="pointer" aria-hidden="true" shape-rendering="crispEdges"></svg>');
  function Ky(n, e) {
    At(e, true);
    let t = Ct(e, "hotX", 3, 0), r = Ct(e, "hotY", 3, 0), i = Ct(e, "at", 19, () => ({
      x: 0,
      y: 0
    })), o = Ct(e, "scale", 3, 1), c = Ct(e, "dark", 3, "#000"), d = Ct(e, "light", 3, "#fff"), h = K(It(i().x)), f = K(It(i().y));
    const b = oe(() => {
      const w = [];
      return e.rows.forEach((x, O) => {
        let P = 0;
        for (; P < x.length; ) {
          const D = x[P];
          if (D !== "X" && D !== ".") {
            P++;
            continue;
          }
          let _ = P;
          for (; _ < x.length && x[_] === D; ) _++;
          w.push({
            x: P,
            y: O,
            w: _ - P,
            dark: D === "X"
          }), P = _;
        }
      }), w;
    }), v = oe(() => Math.max(...e.rows.map((w) => w.length)));
    function g(w) {
      I(h, w.clientX, true), I(f, w.clientY, true);
    }
    var S = Gy();
    vn("pointermove", Lr, g), vn("pointerdown", Lr, g);
    let T;
    gt(S, 21, () => a(b), Vs, (w, x) => {
      var O = Xy();
      ce(() => {
        fe(O, "x", a(x).x), fe(O, "y", a(x).y), fe(O, "width", a(x).w), fe(O, "fill", a(x).dark ? c() : d());
      }), q(w, O);
    }), E(S), ce(() => {
      fe(S, "width", a(v) * o()), fe(S, "height", e.rows.length * o()), fe(S, "viewBox", `0 0 ${a(v) ?? ""} ${e.rows.length ?? ""}`), T = Tt(S, "", T, {
        left: `${a(h) - t() * o()}px`,
        top: `${a(f) - r() * o()}px`
      });
    }), q(n, S), Pt();
  }
  function br(n) {
    const e = ds[n];
    return {
      label: e.label,
      about: e.disabled ? `${e.label}: not yet` : `${e.label}, ${ml(e)}`,
      action: n,
      ...e.disabled ? {
        disabled: true
      } : {}
    };
  }
  const da = (n) => ((90 - n) % 360 + 360) % 360;
  function Jy() {
    const n = Ji({
      count: 6,
      first: da(270),
      clockwise: false,
      label: "Zone",
      note: "Point at one, let go"
    }, [
      "query",
      "police",
      "ind",
      "com",
      "res",
      "fire"
    ].map(br)), e = Ji({
      count: 6,
      first: da(270),
      clockwise: false,
      label: "Build",
      note: "Point at one, let go"
    }, [
      "airport",
      "nuclear",
      "seaport",
      "park",
      "stadium",
      "coal"
    ].map(br));
    return Ji({
      count: 8,
      first: da(0),
      clockwise: false,
      label: "Tools",
      note: "Point at a tool, let go"
    }, [
      br("road"),
      br("bulldoze"),
      {
        label: "Zone",
        about: "Zones, police, fire, query",
        submenu: n
      },
      br("wire"),
      br("rail"),
      br("chalk"),
      {
        label: "Build",
        about: "Power, ports, stadium, park",
        submenu: e
      },
      br("eraser")
    ]);
  }
  var Zy = re('<div class="instant-tip svelte-g597px" role="tooltip"> </div>');
  function Qy(n, e) {
    At(e, true);
    let t = K(null), r = K(0), i = K(0);
    bt(() => {
      if (bn.text, bn.x, bn.y, !a(t) || !bn.text) return;
      const h = a(t).getBoundingClientRect();
      I(r, Math.max(6, Math.min(innerWidth - h.width - 6, bn.x - h.width / 2)), true), I(i, bn.y + h.height > innerHeight - 6 ? Math.max(6, bn.below - h.height - 6) : bn.y, true);
    });
    var o = Rn(), c = mt(o);
    {
      var d = (h) => {
        var f = Zy();
        let b;
        var v = L(f, true);
        E(f), Gt(f, (g) => I(t, g), () => a(t)), ce(() => {
          b = Tt(f, "", b, {
            left: `${a(r) ?? ""}px`,
            top: `${a(i) ?? ""}px`
          }), ae(v, bn.text);
        }), q(h, f);
      };
      Ee(c, (h) => {
        bn.text && h(d);
      });
    }
    q(n, o), Pt();
  }
  const Ir = It({
    open: 0,
    x: 0,
    y: 0
  });
  if (typeof window < "u") {
    const n = (e) => {
      Ir.x = e.clientX, Ir.y = e.clientY;
    };
    addEventListener("pointermove", n, {
      capture: true,
      passive: true
    }), addEventListener("pointerdown", n, {
      capture: true,
      passive: true
    });
  }
  function Al() {
    return sr(() => Ir.open++), () => {
      sr(() => Ir.open = Math.max(0, Ir.open - 1));
    };
  }
  const Pl = typeof location > "u" ? false : new URLSearchParams(location.search).get("lock") === "1", e0 = new Intl.NumberFormat("en-US", {
    maximumFractionDigits: 0
  }), md = new Intl.NumberFormat("en-US", {
    maximumFractionDigits: 0
  }), Ar = (n) => (n < 0 ? "-$" : "$") + e0.format(Math.abs(n)), Qi = (n) => md.format(n), jc = (n) => (n > 0 ? "+" : "") + md.format(n), t0 = [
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
  ], Ml = (n, e) => `${t0[n] ?? ""} ${e}`;
  var n0 = re('<p class="waiting svelte-16u5g1o" role="status">The year is waiting for its budget.</p>'), r0 = re('<div class="service indent svelte-16u5g1o"><label class="slider svelte-16u5g1o"><span class="name svelte-16u5g1o"> </span> <input type="range" min="0" max="100" step="1" class="svelte-16u5g1o"/> <span class="num svelte-16u5g1o"> </span></label> <div class="detail svelte-16u5g1o"> </div></div>'), i0 = re('<button type="button" class="svelte-16u5g1o">Cancel</button>'), s0 = re('<div data-panel-body="budget"><!> <section class="group"><h3 class="group-title">Taxes</h3> <label class="slider indent svelte-16u5g1o"><span class="name svelte-16u5g1o">Tax rate:</span> <input type="range" min="0" max="20" step="1" class="svelte-16u5g1o"/> <span class="num svelte-16u5g1o"> </span></label></section> <section class="group"><h3 class="group-title">Funding</h3> <!></section> <section class="group"><h3 class="group-title">This year</h3> <dl class="rows"><dt>Taxes collected</dt> <dd> </dd> <dt>Cash flow</dt> <dd> </dd> <dt>Previous funds</dt> <dd> </dd> <dt>Current funds</dt> <dd> </dd></dl></section> <div class="controls svelte-16u5g1o"><label class="check svelte-16u5g1o"><input type="checkbox"/> Auto-budget</label> <label class="check svelte-16u5g1o"><input type="checkbox"/> Pause</label></div> <div class="actions svelte-16u5g1o"><!> <button type="button" class="continue svelte-16u5g1o"> </button></div></div>');
  function o0(n, e) {
    At(e, true);
    const t = oe(ly), r = oe(() => G.simPaused), i = () => void Bt.dispatch("sim.toggle-pause", {
      source: "panel"
    });
    function o() {
      a(t).waiting && ud(), G.simPaused && i();
    }
    var c = s0(), d = L(c);
    {
      var h = (V) => {
        var $ = n0();
        q(V, $);
      };
      Ee(d, (V) => {
        a(t).waiting && V(h);
      });
    }
    var f = R(d, 2), b = R(L(f), 2), v = R(L(b), 2);
    jt(v);
    var g = R(v, 2), S = L(g);
    E(g), E(b), E(f);
    var T = R(f, 2), w = R(L(T), 2);
    gt(w, 16, () => ld, (V) => V, (V, $) => {
      const se = oe(() => a(t)[$]);
      var pe = r0(), ge = L(pe), Y = L(ge), ve = L(Y);
      E(Y);
      var Q = R(Y, 2);
      jt(Q);
      var Xe = R(Q, 2), ee = L(Xe);
      E(Xe), E(ge);
      var de = R(ge, 2), Me = L(de);
      E(de), E(pe), ce((Ie, tt, Ae, qe) => {
        ae(ve, `${ay[$] ?? ""}:`), Or(Q, Ie), ae(ee, `${tt ?? ""}%`), ae(Me, `${Ae ?? ""} of ${qe ?? ""} requested`);
      }, [
        () => Math.round(a(se).percent * 100),
        () => Math.round(a(se).percent * 100),
        () => Ar(a(se).granted),
        () => Ar(a(se).requested)
      ]), ie("input", Q, (Ie) => cd($, Number(Ie.currentTarget.value) / 100)), q(V, pe);
    }), E(T);
    var x = R(T, 2), O = R(L(x), 2), P = R(L(O), 2), D = L(P, true);
    E(P);
    var _ = R(P, 4);
    let M;
    var C = L(_, true);
    E(_);
    var H = R(_, 4), W = L(H, true);
    E(H);
    var Z = R(H, 4), le = L(Z, true);
    E(Z), E(O), E(x);
    var _e = R(x, 2), we = L(_e), Se = L(we);
    jt(Se), Cn(), E(we);
    var ze = R(we, 2), Re = L(ze);
    jt(Re), Cn(), E(ze), E(_e);
    var De = R(_e, 2), ke = L(De);
    {
      var We = (V) => {
        var $ = i0();
        ie("click", $, function(...se) {
          dy == null ? void 0 : dy.apply(this, se);
        }), q(V, $);
      };
      Ee(ke, (V) => {
        a(t).waiting && V(We);
      });
    }
    var Fe = R(ke, 2), z = L(Fe, true);
    E(Fe), E(De), E(c), ce((V, $, se, pe) => {
      Or(v, a(t).tax), ae(S, `${a(t).tax ?? ""}%`), ae(D, V), M = ct(_, 1, "", null, M, {
        negative: a(t).cashFlow < 0,
        positive: a(t).cashFlow > 0
      }), ae(C, $), ae(W, se), ae(le, pe), Nn(Se, a(t).auto), Nn(Re, a(r)), Fe.disabled = !a(r) && !a(t).waiting, ae(z, a(t).waiting ? "Accept and continue" : "Continue");
    }, [
      () => Ar(a(t).collected),
      () => Ar(a(t).cashFlow),
      () => Ar(a(t).previous),
      () => Ar(a(t).current)
    ]), ie("input", v, (V) => xl(Number(V.currentTarget.value))), ie("change", Se, (V) => cy(V.currentTarget.checked)), ie("change", Re, i), ie("click", Fe, o), q(n, c), Pt();
  }
  Zt([
    "input",
    "change",
    "click"
  ]);
  const yi = "/tmp/micropolis-scratch.cty";
  function gd(n) {
    const e = n.FS;
    if (!e) throw new Error("the engine was built without its file system exported (makefile EXPORTED_RUNTIME_METHODS)");
    try {
      e.mkdir("/tmp");
    } catch {
    }
    return e;
  }
  function Gs(n, e) {
    const t = gd(n);
    if (!e.saveFile(yi)) throw new Error("the engine could not save the city");
    const r = t.readFile(yi).slice();
    return t.unlink(yi), r;
  }
  function Ja(n, e, t) {
    const r = gd(n);
    r.writeFile(yi, t);
    const i = e.loadCity(yi);
    return r.unlink(yi), i;
  }
  const a0 = "micropolis", po = "cities";
  function l0() {
    return new Promise((n, e) => {
      const t = indexedDB.open(a0, 1);
      t.onupgradeneeded = () => {
        t.result.objectStoreNames.contains(po) || t.result.createObjectStore(po, {
          keyPath: "id"
        });
      }, t.onsuccess = () => n(t.result), t.onerror = () => e(t.error);
    });
  }
  async function So(n, e) {
    const t = await l0();
    try {
      return await new Promise((r, i) => {
        const o = e(t.transaction(po, n).objectStore(po));
        o.onsuccess = () => r(o.result), o.onerror = () => i(o.error);
      });
    } finally {
      t.close();
    }
  }
  async function c0() {
    return (await So("readonly", (e) => e.getAll())).map(({ bytes: e, game: t, ...r }) => r).sort((e, t) => t.savedAt - e.savedAt);
  }
  async function u0(n) {
    const e = {
      ...n,
      id: n.id ?? crypto.randomUUID(),
      savedAt: Date.now()
    };
    await So("readwrite", (o) => o.put(e));
    const { bytes: t, game: r, ...i } = e;
    return i;
  }
  async function fa(n) {
    return So("readonly", (e) => e.get(n));
  }
  async function d0(n) {
    await So("readwrite", (e) => e.delete(n));
  }
  function Ds(n, e) {
    const t = URL.createObjectURL(new Blob([
      n
    ], {
      type: "application/octet-stream"
    })), r = document.createElement("a");
    r.href = t, r.download = e, r.click(), setTimeout(() => URL.revokeObjectURL(t), 1e3);
  }
  const f0 = (n) => `${n.trim().replace(/[^A-Za-z0-9]+/g, "-").replace(/^-|-$/g, "") || "city"}.cty`, Cl = Symbol.for("yaml.alias"), Za = Symbol.for("yaml.document"), Rr = Symbol.for("yaml.map"), vd = Symbol.for("yaml.pair"), or = Symbol.for("yaml.scalar"), Mi = Symbol.for("yaml.seq"), Vn = Symbol.for("yaml.node.type"), Ci = (n) => !!n && typeof n == "object" && n[Vn] === Cl, ps = (n) => !!n && typeof n == "object" && n[Vn] === Za, ms = (n) => !!n && typeof n == "object" && n[Vn] === Rr, Jt = (n) => !!n && typeof n == "object" && n[Vn] === vd, $t = (n) => !!n && typeof n == "object" && n[Vn] === or, gs = (n) => !!n && typeof n == "object" && n[Vn] === Mi;
  function Xt(n) {
    if (n && typeof n == "object") switch (n[Vn]) {
      case Rr:
      case Mi:
        return true;
    }
    return false;
  }
  function Kt(n) {
    if (n && typeof n == "object") switch (n[Vn]) {
      case Cl:
      case Rr:
      case or:
      case Mi:
        return true;
    }
    return false;
  }
  const yd = (n) => ($t(n) || Xt(n)) && !!n.anchor, Yr = Symbol("break visit"), h0 = Symbol("skip children"), es = Symbol("remove node");
  function Ii(n, e) {
    const t = p0(e);
    ps(n) ? fi(null, n.contents, t, Object.freeze([
      n
    ])) === es && (n.contents = null) : fi(null, n, t, Object.freeze([]));
  }
  Ii.BREAK = Yr;
  Ii.SKIP = h0;
  Ii.REMOVE = es;
  function fi(n, e, t, r) {
    const i = m0(n, e, t, r);
    if (Kt(i) || Jt(i)) return g0(n, r, i), fi(n, i, t, r);
    if (typeof i != "symbol") {
      if (Xt(e)) {
        r = Object.freeze(r.concat(e));
        for (let o = 0; o < e.items.length; ++o) {
          const c = fi(o, e.items[o], t, r);
          if (typeof c == "number") o = c - 1;
          else {
            if (c === Yr) return Yr;
            c === es && (e.items.splice(o, 1), o -= 1);
          }
        }
      } else if (Jt(e)) {
        r = Object.freeze(r.concat(e));
        const o = fi("key", e.key, t, r);
        if (o === Yr) return Yr;
        o === es && (e.key = null);
        const c = fi("value", e.value, t, r);
        if (c === Yr) return Yr;
        c === es && (e.value = null);
      }
    }
    return i;
  }
  function p0(n) {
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
  function m0(n, e, t, r) {
    var _a2, _b2, _c2, _d2, _e;
    if (typeof t == "function") return t(n, e, r);
    if (ms(e)) return (_a2 = t.Map) == null ? void 0 : _a2.call(t, n, e, r);
    if (gs(e)) return (_b2 = t.Seq) == null ? void 0 : _b2.call(t, n, e, r);
    if (Jt(e)) return (_c2 = t.Pair) == null ? void 0 : _c2.call(t, n, e, r);
    if ($t(e)) return (_d2 = t.Scalar) == null ? void 0 : _d2.call(t, n, e, r);
    if (Ci(e)) return (_e = t.Alias) == null ? void 0 : _e.call(t, n, e, r);
  }
  function g0(n, e, t) {
    const r = e[e.length - 1];
    if (Xt(r)) r.items[n] = t;
    else if (Jt(r)) n === "key" ? r.key = t : r.value = t;
    else if (ps(r)) r.contents = t;
    else {
      const i = Ci(r) ? "alias" : "scalar";
      throw new Error(`Cannot replace node with ${i} parent`);
    }
  }
  const v0 = {
    "!": "%21",
    ",": "%2C",
    "[": "%5B",
    "]": "%5D",
    "{": "%7B",
    "}": "%7D"
  }, y0 = (n) => n.replace(/[!,[\]{}]/g, (e) => v0[e]);
  class xn {
    constructor(e, t) {
      this.docStart = null, this.docEnd = false, this.yaml = Object.assign({}, xn.defaultYaml, e), this.tags = Object.assign({}, xn.defaultTags, t);
    }
    clone() {
      const e = new xn(this.yaml, this.tags);
      return e.docStart = this.docStart, e;
    }
    atDocument() {
      const e = new xn(this.yaml, this.tags);
      switch (this.yaml.version) {
        case "1.1":
          this.atNextDocument = true;
          break;
        case "1.2":
          this.atNextDocument = false, this.yaml = {
            explicit: xn.defaultYaml.explicit,
            version: "1.2"
          }, this.tags = Object.assign({}, xn.defaultTags);
          break;
      }
      return e;
    }
    add(e, t) {
      this.atNextDocument && (this.yaml = {
        explicit: xn.defaultYaml.explicit,
        version: "1.1"
      }, this.tags = Object.assign({}, xn.defaultTags), this.atNextDocument = false);
      const r = e.trim().split(/[ \t]+/), i = r.shift();
      switch (i) {
        case "%TAG": {
          if (r.length !== 2 && (t(0, "%TAG directive should contain exactly two parts"), r.length < 2)) return false;
          const [o, c] = r;
          return this.tags[o] = c, true;
        }
        case "%YAML": {
          if (this.yaml.explicit = true, r.length !== 1) return t(0, "%YAML directive should contain exactly one part"), false;
          const [o] = r;
          if (o === "1.1" || o === "1.2") return this.yaml.version = o, true;
          {
            const c = /^\d+\.\d+$/.test(o);
            return t(6, `Unsupported YAML version ${o}`, c), false;
          }
        }
        default:
          return t(0, `Unknown directive ${i}`, true), false;
      }
    }
    tagName(e, t) {
      if (e === "!") return "!";
      if (e[0] !== "!") return t(`Not a valid tag: ${e}`), null;
      if (e[1] === "<") {
        const c = e.slice(2, -1);
        return c === "!" || c === "!!" ? (t(`Verbatim tags aren't resolved, so ${e} is invalid.`), null) : (e[e.length - 1] !== ">" && t("Verbatim tags must end with a >"), c);
      }
      const [, r, i] = e.match(/^(.*!)([^!]*)$/s);
      i || t(`The ${e} tag has no suffix`);
      const o = this.tags[r];
      if (o) try {
        return o + decodeURIComponent(i);
      } catch (c) {
        return t(String(c)), null;
      }
      return r === "!" ? e : (t(`Could not resolve tag: ${e}`), null);
    }
    tagString(e) {
      for (const [t, r] of Object.entries(this.tags)) if (e.startsWith(r)) return t + y0(e.substring(r.length));
      return e[0] === "!" ? e : `!<${e}>`;
    }
    toString(e) {
      const t = this.yaml.explicit ? [
        `%YAML ${this.yaml.version || "1.2"}`
      ] : [], r = Object.entries(this.tags);
      let i;
      if (e && r.length > 0 && Kt(e.contents)) {
        const o = {};
        Ii(e.contents, (c, d) => {
          Kt(d) && d.tag && (o[d.tag] = true);
        }), i = Object.keys(o);
      } else i = [];
      for (const [o, c] of r) o === "!!" && c === "tag:yaml.org,2002:" || (!e || i.some((d) => d.startsWith(c))) && t.push(`%TAG ${o} ${c}`);
      return t.join(`
`);
    }
  }
  xn.defaultYaml = {
    explicit: false,
    version: "1.2"
  };
  xn.defaultTags = {
    "!!": "tag:yaml.org,2002:"
  };
  function wd(n) {
    if (/[\x00-\x19\s,[\]{}]/.test(n)) {
      const t = `Anchor must not contain whitespace or control characters: ${JSON.stringify(n)}`;
      throw new Error(t);
    }
    return true;
  }
  function bd(n) {
    const e = /* @__PURE__ */ new Set();
    return Ii(n, {
      Value(t, r) {
        r.anchor && e.add(r.anchor);
      }
    }), e;
  }
  function _d(n, e) {
    for (let t = 1; ; ++t) {
      const r = `${n}${t}`;
      if (!e.has(r)) return r;
    }
  }
  function w0(n, e) {
    const t = [], r = /* @__PURE__ */ new Map();
    let i = null;
    return {
      onAnchor: (o) => {
        t.push(o), i ?? (i = bd(n));
        const c = _d(e, i);
        return i.add(c), c;
      },
      setAnchors: () => {
        for (const o of t) {
          const c = r.get(o);
          if (typeof c == "object" && c.anchor && ($t(c.node) || Xt(c.node))) c.node.anchor = c.anchor;
          else {
            const d = new Error("Failed to resolve repeated object (this should not happen)");
            throw d.source = o, d;
          }
        }
      },
      sourceObjects: r
    };
  }
  function hi(n, e, t, r) {
    if (r && typeof r == "object") if (Array.isArray(r)) for (let i = 0, o = r.length; i < o; ++i) {
      const c = r[i], d = hi(n, r, String(i), c);
      d === void 0 ? delete r[i] : d !== c && (r[i] = d);
    }
    else if (r instanceof Map) for (const i of Array.from(r.keys())) {
      const o = r.get(i), c = hi(n, r, i, o);
      c === void 0 ? r.delete(i) : c !== o && r.set(i, c);
    }
    else if (r instanceof Set) for (const i of Array.from(r)) {
      const o = hi(n, r, i, i);
      o === void 0 ? r.delete(i) : o !== i && (r.delete(i), r.add(o));
    }
    else for (const [i, o] of Object.entries(r)) {
      const c = hi(n, r, i, o);
      c === void 0 ? delete r[i] : c !== o && (r[i] = c);
    }
    return n.call(e, t, r);
  }
  function Hn(n, e, t) {
    if (Array.isArray(n)) return n.map((r, i) => Hn(r, String(i), t));
    if (n && typeof n.toJSON == "function") {
      if (!t || !yd(n)) return n.toJSON(e, t);
      const r = {
        aliasCount: 0,
        count: 1,
        res: void 0
      };
      t.anchors.set(n, r), t.onCreate = (o) => {
        r.res = o, delete t.onCreate;
      };
      const i = n.toJSON(e, t);
      return t.onCreate && t.onCreate(i), i;
    }
    return typeof n == "bigint" && !(t == null ? void 0 : t.keep) ? Number(n) : n;
  }
  class Il {
    constructor(e) {
      Object.defineProperty(this, Vn, {
        value: e
      });
    }
    clone() {
      const e = Object.create(Object.getPrototypeOf(this), Object.getOwnPropertyDescriptors(this));
      return this.range && (e.range = this.range.slice()), e;
    }
    toJS(e, { mapAsMap: t, maxAliasCount: r, onAnchor: i, reviver: o } = {}) {
      if (!ps(e)) throw new TypeError("A document argument is required");
      const c = {
        anchors: /* @__PURE__ */ new Map(),
        doc: e,
        keep: true,
        mapAsMap: t === true,
        mapKeyWarned: false,
        maxAliasCount: typeof r == "number" ? r : 100
      }, d = Hn(this, "", c);
      if (typeof i == "function") for (const { count: h, res: f } of c.anchors.values()) i(f, h);
      return typeof o == "function" ? hi(o, {
        "": d
      }, "", d) : d;
    }
  }
  class Rl extends Il {
    constructor(e) {
      super(Cl), this.source = e, Object.defineProperty(this, "tag", {
        set() {
          throw new Error("Alias nodes cannot have tags");
        }
      });
    }
    resolve(e, t) {
      if ((t == null ? void 0 : t.maxAliasCount) === 0) throw new ReferenceError("Alias resolution is disabled");
      let r;
      (t == null ? void 0 : t.aliasResolveCache) ? r = t.aliasResolveCache : (r = [], Ii(e, {
        Node: (o, c) => {
          (Ci(c) || yd(c)) && r.push(c);
        }
      }), t && (t.aliasResolveCache = r));
      let i;
      for (const o of r) {
        if (o === this) break;
        o.anchor === this.source && (i = o);
      }
      return i;
    }
    toJSON(e, t) {
      if (!t) return {
        source: this.source
      };
      const { anchors: r, doc: i, maxAliasCount: o } = t, c = this.resolve(i, t);
      if (!c) {
        const h = `Unresolved alias (the anchor must be set before the alias): ${this.source}`;
        throw new ReferenceError(h);
      }
      let d = r.get(c);
      if (d || (Hn(c, null, t), d = r.get(c)), (d == null ? void 0 : d.res) === void 0) {
        const h = "This should not happen: Alias anchor was not resolved?";
        throw new ReferenceError(h);
      }
      if (o >= 0 && (d.count += 1, d.aliasCount === 0 && (d.aliasCount = Ks(i, c, r)), d.count * d.aliasCount > o)) {
        const h = "Excessive alias count indicates a resource exhaustion attack";
        throw new ReferenceError(h);
      }
      return d.res;
    }
    toString(e, t, r) {
      const i = `*${this.source}`;
      if (e) {
        if (wd(this.source), e.options.verifyAliasOrder && !e.anchors.has(this.source)) {
          const o = `Unresolved alias (the anchor must be set before the alias): ${this.source}`;
          throw new Error(o);
        }
        if (e.implicitKey) return `${i} `;
      }
      return i;
    }
  }
  function Ks(n, e, t) {
    if (Ci(e)) {
      const r = e.resolve(n), i = t && r && t.get(r);
      return i ? i.count * i.aliasCount : 0;
    } else if (Xt(e)) {
      let r = 0;
      for (const i of e.items) {
        const o = Ks(n, i, t);
        o > r && (r = o);
      }
      return r;
    } else if (Jt(e)) {
      const r = Ks(n, e.key, t), i = Ks(n, e.value, t);
      return Math.max(r, i);
    }
    return 1;
  }
  const Sd = (n) => !n || typeof n != "function" && typeof n != "object";
  class Ze extends Il {
    constructor(e) {
      super(or), this.value = e;
    }
    toJSON(e, t) {
      return (t == null ? void 0 : t.keep) ? this.value : Hn(this.value, e, t);
    }
    toString() {
      return String(this.value);
    }
  }
  Ze.BLOCK_FOLDED = "BLOCK_FOLDED";
  Ze.BLOCK_LITERAL = "BLOCK_LITERAL";
  Ze.PLAIN = "PLAIN";
  Ze.QUOTE_DOUBLE = "QUOTE_DOUBLE";
  Ze.QUOTE_SINGLE = "QUOTE_SINGLE";
  const b0 = "tag:yaml.org,2002:";
  function _0(n, e, t) {
    if (e) {
      const r = t.filter((o) => o.tag === e), i = r.find((o) => !o.format) ?? r[0];
      if (!i) throw new Error(`Tag ${e} not found`);
      return i;
    }
    return t.find((r) => {
      var _a2;
      return ((_a2 = r.identify) == null ? void 0 : _a2.call(r, n)) && !r.format;
    });
  }
  function ls(n, e, t) {
    var _a2, _b2, _c2;
    if (ps(n) && (n = n.contents), Kt(n)) return n;
    if (Jt(n)) {
      const v = (_b2 = (_a2 = t.schema[Rr]).createNode) == null ? void 0 : _b2.call(_a2, t.schema, null, t);
      return v.items.push(n), v;
    }
    (n instanceof String || n instanceof Number || n instanceof Boolean || typeof BigInt < "u" && n instanceof BigInt) && (n = n.valueOf());
    const { aliasDuplicateObjects: r, onAnchor: i, onTagObj: o, schema: c, sourceObjects: d } = t;
    let h;
    if (r && n && typeof n == "object") {
      if (h = d.get(n), h) return h.anchor ?? (h.anchor = i(n)), new Rl(h.anchor);
      h = {
        anchor: null,
        node: null
      }, d.set(n, h);
    }
    (e == null ? void 0 : e.startsWith("!!")) && (e = b0 + e.slice(2));
    let f = _0(n, e, c.tags);
    if (!f) {
      if (n && typeof n.toJSON == "function" && (n = n.toJSON()), !n || typeof n != "object") {
        const v = new Ze(n);
        return h && (h.node = v), v;
      }
      f = n instanceof Map ? c[Rr] : Symbol.iterator in Object(n) ? c[Mi] : c[Rr];
    }
    o && (o(f), delete t.onTagObj);
    const b = (f == null ? void 0 : f.createNode) ? f.createNode(t.schema, n, t) : typeof ((_c2 = f == null ? void 0 : f.nodeClass) == null ? void 0 : _c2.from) == "function" ? f.nodeClass.from(t.schema, n, t) : new Ze(n);
    return e ? b.tag = e : f.default || (b.tag = f.tag), h && (h.node = b), b;
  }
  function mo(n, e, t) {
    let r = t;
    for (let i = e.length - 1; i >= 0; --i) {
      const o = e[i];
      if (typeof o == "number" && Number.isInteger(o) && o >= 0) {
        const c = [];
        c[o] = r, r = c;
      } else r = /* @__PURE__ */ new Map([
        [
          o,
          r
        ]
      ]);
    }
    return ls(r, void 0, {
      aliasDuplicateObjects: false,
      keepUndefined: false,
      onAnchor: () => {
        throw new Error("This should not happen, please report a bug.");
      },
      schema: n,
      sourceObjects: /* @__PURE__ */ new Map()
    });
  }
  const Yi = (n) => n == null || typeof n == "object" && !!n[Symbol.iterator]().next().done;
  class kd extends Il {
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
      return e && (t.schema = e), t.items = t.items.map((r) => Kt(r) || Jt(r) ? r.clone(e) : r), this.range && (t.range = this.range.slice()), t;
    }
    addIn(e, t) {
      if (Yi(e)) this.add(t);
      else {
        const [r, ...i] = e, o = this.get(r, true);
        if (Xt(o)) o.addIn(i, t);
        else if (o === void 0 && this.schema) this.set(r, mo(this.schema, i, t));
        else throw new Error(`Expected YAML collection at ${r}. Remaining path: ${i}`);
      }
    }
    deleteIn(e) {
      const [t, ...r] = e;
      if (r.length === 0) return this.delete(t);
      const i = this.get(t, true);
      if (Xt(i)) return i.deleteIn(r);
      throw new Error(`Expected YAML collection at ${t}. Remaining path: ${r}`);
    }
    getIn(e, t) {
      const [r, ...i] = e, o = this.get(r, true);
      return i.length === 0 ? !t && $t(o) ? o.value : o : Xt(o) ? o.getIn(i, t) : void 0;
    }
    hasAllNullValues(e) {
      return this.items.every((t) => {
        if (!Jt(t)) return false;
        const r = t.value;
        return r == null || e && $t(r) && r.value == null && !r.commentBefore && !r.comment && !r.tag;
      });
    }
    hasIn(e) {
      const [t, ...r] = e;
      if (r.length === 0) return this.has(t);
      const i = this.get(t, true);
      return Xt(i) ? i.hasIn(r) : false;
    }
    setIn(e, t) {
      const [r, ...i] = e;
      if (i.length === 0) this.set(r, t);
      else {
        const o = this.get(r, true);
        if (Xt(o)) o.setIn(i, t);
        else if (o === void 0 && this.schema) this.set(r, mo(this.schema, i, t));
        else throw new Error(`Expected YAML collection at ${r}. Remaining path: ${i}`);
      }
    }
  }
  const S0 = (n) => n.replace(/^(?!$)(?: $)?/gm, "#");
  function dr(n, e) {
    return /^\n+$/.test(n) ? n.substring(1) : e ? n.replace(/^(?! *$)/gm, e) : n;
  }
  const jr = (n, e, t) => n.endsWith(`
`) ? dr(t, e) : t.includes(`
`) ? `
` + dr(t, e) : (n.endsWith(" ") ? "" : " ") + t, xd = "flow", Qa = "block", Js = "quoted";
  function ko(n, e, t = "flow", { indentAtStart: r, lineWidth: i = 80, minContentWidth: o = 20, onFold: c, onOverflow: d } = {}) {
    if (!i || i < 0) return n;
    i < o && (o = 0);
    const h = Math.max(1 + o, 1 + i - e.length);
    if (n.length <= h) return n;
    const f = [], b = {};
    let v = i - e.length;
    typeof r == "number" && (r > i - Math.max(2, o) ? f.push(0) : v = i - r);
    let g, S, T = false, w = -1, x = -1, O = -1;
    t === Qa && (w = Xc(n, w, e.length), w !== -1 && (v = w + h));
    for (let D; D = n[w += 1]; ) {
      if (t === Js && D === "\\") {
        switch (x = w, n[w + 1]) {
          case "x":
            w += 3;
            break;
          case "u":
            w += 5;
            break;
          case "U":
            w += 9;
            break;
          default:
            w += 1;
        }
        O = w;
      }
      if (D === `
`) t === Qa && (w = Xc(n, w, e.length)), v = w + e.length + h, g = void 0;
      else {
        if (D === " " && S && S !== " " && S !== `
` && S !== "	") {
          const _ = n[w + 1];
          _ && _ !== " " && _ !== `
` && _ !== "	" && (g = w);
        }
        if (w >= v) if (g) f.push(g), v = g + h, g = void 0;
        else if (t === Js) {
          for (; S === " " || S === "	"; ) S = D, D = n[w += 1], T = true;
          const _ = w > O + 1 ? w - 2 : x - 1;
          if (b[_]) return n;
          f.push(_), b[_] = true, v = _ + h, g = void 0;
        } else T = true;
      }
      S = D;
    }
    if (T && d && d(), f.length === 0) return n;
    c && c();
    let P = n.slice(0, f[0]);
    for (let D = 0; D < f.length; ++D) {
      const _ = f[D], M = f[D + 1] || n.length;
      _ === 0 ? P = `
${e}${n.slice(0, M)}` : (t === Js && b[_] && (P += `${n[_]}\\`), P += `
${e}${n.slice(_ + 1, M)}`);
    }
    return P;
  }
  function Xc(n, e, t) {
    let r = e, i = e + 1, o = n[i];
    for (; o === " " || o === "	"; ) if (e < i + t) o = n[++e];
    else {
      do
        o = n[++e];
      while (o && o !== `
`);
      r = e, i = e + 1, o = n[i];
    }
    return r;
  }
  const xo = (n, e) => ({
    indentAtStart: e ? n.indent.length : n.indentAtStart,
    lineWidth: n.options.lineWidth,
    minContentWidth: n.options.minContentWidth
  }), To = (n) => /^(%|---|\.\.\.)/m.test(n);
  function k0(n, e, t) {
    if (!e || e < 0) return false;
    const r = e - t, i = n.length;
    if (i <= r) return false;
    for (let o = 0, c = 0; o < i; ++o) if (n[o] === `
`) {
      if (o - c > r) return true;
      if (c = o + 1, i - c <= r) return false;
    }
    return true;
  }
  function ts(n, e) {
    const t = JSON.stringify(n);
    if (e.options.doubleQuotedAsJSON) return t;
    const { implicitKey: r } = e, i = e.options.doubleQuotedMinMultiLineLength, o = e.indent || (To(n) ? "  " : "");
    let c = "", d = 0;
    for (let h = 0, f = t[h]; f; f = t[++h]) if (f === " " && t[h + 1] === "\\" && t[h + 2] === "n" && (c += t.slice(d, h) + "\\ ", h += 1, d = h, f = "\\"), f === "\\") switch (t[h + 1]) {
      case "u":
        {
          c += t.slice(d, h);
          const b = t.substr(h + 2, 4);
          switch (b) {
            case "0000":
              c += "\\0";
              break;
            case "0007":
              c += "\\a";
              break;
            case "000b":
              c += "\\v";
              break;
            case "001b":
              c += "\\e";
              break;
            case "0085":
              c += "\\N";
              break;
            case "00a0":
              c += "\\_";
              break;
            case "2028":
              c += "\\L";
              break;
            case "2029":
              c += "\\P";
              break;
            default:
              b.substr(0, 2) === "00" ? c += "\\x" + b.substr(2) : c += t.substr(h, 6);
          }
          h += 5, d = h + 1;
        }
        break;
      case "n":
        if (r || t[h + 2] === '"' || t.length < i) h += 1;
        else {
          for (c += t.slice(d, h) + `

`; t[h + 2] === "\\" && t[h + 3] === "n" && t[h + 4] !== '"'; ) c += `
`, h += 2;
          c += o, t[h + 2] === " " && (c += "\\"), h += 1, d = h + 1;
        }
        break;
      default:
        h += 1;
    }
    return c = d ? c + t.slice(d) : t, r ? c : ko(c, o, Js, xo(e, false));
  }
  function el(n, e) {
    if (e.options.singleQuote === false || e.implicitKey && n.includes(`
`) || /[ \t]\n|\n[ \t]/.test(n)) return ts(n, e);
    const t = e.indent || (To(n) ? "  " : ""), r = "'" + n.replace(/'/g, "''").replace(/\n+/g, `$&
${t}`) + "'";
    return e.implicitKey ? r : ko(r, t, xd, xo(e, false));
  }
  function pi(n, e) {
    const { singleQuote: t } = e.options;
    let r;
    if (t === false) r = ts;
    else {
      const i = n.includes('"'), o = n.includes("'");
      i && !o ? r = el : o && !i ? r = ts : r = t ? el : ts;
    }
    return r(n, e);
  }
  let tl;
  try {
    tl = new RegExp(`(^|(?<!
))
+(?!
|$)`, "g");
  } catch {
    tl = /\n+(?!\n|$)/g;
  }
  function Zs({ comment: n, type: e, value: t }, r, i, o) {
    const { blockQuote: c, commentString: d, lineWidth: h } = r.options;
    if (!c || /\n[\t ]+$/.test(t)) return pi(t, r);
    const f = r.indent || (r.forceBlockIndent || To(t) ? "  " : ""), b = c === "literal" ? true : c === "folded" || e === Ze.BLOCK_FOLDED ? false : e === Ze.BLOCK_LITERAL ? true : !k0(t, h, f.length);
    if (!t) return b ? `|
` : `>
`;
    let v, g;
    for (g = t.length; g > 0; --g) {
      const M = t[g - 1];
      if (M !== `
` && M !== "	" && M !== " ") break;
    }
    let S = t.substring(g);
    const T = S.indexOf(`
`);
    T === -1 ? v = "-" : t === S || T !== S.length - 1 ? (v = "+", o && o()) : v = "", S && (t = t.slice(0, -S.length), S[S.length - 1] === `
` && (S = S.slice(0, -1)), S = S.replace(tl, `$&${f}`));
    let w = false, x, O = -1;
    for (x = 0; x < t.length; ++x) {
      const M = t[x];
      if (M === " ") w = true;
      else if (M === `
`) O = x;
      else break;
    }
    let P = t.substring(0, O < x ? O + 1 : x);
    P && (t = t.substring(P.length), P = P.replace(/\n+/g, `$&${f}`));
    let _ = (w ? f ? "2" : "1" : "") + v;
    if (n && (_ += " " + d(n.replace(/ ?[\r\n]+/g, " ")), i && i()), !b) {
      const M = t.replace(/\n+/g, `
$&`).replace(/(?:^|\n)([\t ].*)(?:([\n\t ]*)\n(?![\n\t ]))?/g, "$1$2").replace(/\n+/g, `$&${f}`);
      let C = false;
      const H = xo(r, true);
      c !== "folded" && e !== Ze.BLOCK_FOLDED && (H.onOverflow = () => {
        C = true;
      });
      const W = ko(`${P}${M}${S}`, f, Qa, H);
      if (!C) return `>${_}
${f}${W}`;
    }
    return t = t.replace(/\n+/g, `$&${f}`), `|${_}
${f}${P}${t}${S}`;
  }
  function x0(n, e, t, r) {
    const { type: i, value: o } = n, { actualString: c, implicitKey: d, indent: h, indentStep: f, inFlow: b } = e;
    if (d && o.includes(`
`) || b && /[[\]{},]/.test(o)) return pi(o, e);
    if (/^[\n\t ,[\]{}#&*!|>'"%@`]|^[?-]$|^[?-][ \t]|[\n:][ \t]|[ \t]\n|[\n\t ]#|[\n\t :]$/.test(o)) return d || b || !o.includes(`
`) ? pi(o, e) : Zs(n, e, t, r);
    if (!d && !b && i !== Ze.PLAIN && o.includes(`
`)) return Zs(n, e, t, r);
    if (To(o)) {
      if (h === "") return e.forceBlockIndent = true, Zs(n, e, t, r);
      if (d && h === f) return pi(o, e);
    }
    const v = o.replace(/\n+/g, `$&
${h}`);
    if (c) {
      const g = (w) => {
        var _a2;
        return w.default && w.tag !== "tag:yaml.org,2002:str" && ((_a2 = w.test) == null ? void 0 : _a2.test(v));
      }, { compat: S, tags: T } = e.doc.schema;
      if (T.some(g) || (S == null ? void 0 : S.some(g))) return pi(o, e);
    }
    return d ? v : ko(v, h, xd, xo(e, false));
  }
  function Ll(n, e, t, r) {
    const { implicitKey: i, inFlow: o } = e, c = typeof n.value == "string" ? n : Object.assign({}, n, {
      value: String(n.value)
    });
    let { type: d } = n;
    d !== Ze.QUOTE_DOUBLE && /[\x00-\x08\x0b-\x1f\x7f-\x9f\u{D800}-\u{DFFF}]/u.test(c.value) && (d = Ze.QUOTE_DOUBLE);
    const h = (b) => {
      switch (b) {
        case Ze.BLOCK_FOLDED:
        case Ze.BLOCK_LITERAL:
          return i || o ? pi(c.value, e) : Zs(c, e, t, r);
        case Ze.QUOTE_DOUBLE:
          return ts(c.value, e);
        case Ze.QUOTE_SINGLE:
          return el(c.value, e);
        case Ze.PLAIN:
          return x0(c, e, t, r);
        default:
          return null;
      }
    };
    let f = h(d);
    if (f === null) {
      const { defaultKeyType: b, defaultStringType: v } = e.options, g = i && b || v;
      if (f = h(g), f === null) throw new Error(`Unsupported default string type ${g}`);
    }
    return f;
  }
  function Td(n, e) {
    const t = Object.assign({
      blockQuote: true,
      commentString: S0,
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
  function T0(n, e) {
    var _a2;
    if (e.tag) {
      const i = n.filter((o) => o.tag === e.tag);
      if (i.length > 0) return i.find((o) => o.format === e.format) ?? i[0];
    }
    let t, r;
    if ($t(e)) {
      r = e.value;
      let i = n.filter((o) => {
        var _a3;
        return (_a3 = o.identify) == null ? void 0 : _a3.call(o, r);
      });
      if (i.length > 1) {
        const o = i.filter((c) => c.test);
        o.length > 0 && (i = o);
      }
      t = i.find((o) => o.format === e.format) ?? i.find((o) => !o.format);
    } else r = e, t = n.find((i) => i.nodeClass && r instanceof i.nodeClass);
    if (!t) {
      const i = ((_a2 = r == null ? void 0 : r.constructor) == null ? void 0 : _a2.name) ?? (r === null ? "null" : typeof r);
      throw new Error(`Tag not resolved for ${i} value`);
    }
    return t;
  }
  function E0(n, e, { anchors: t, doc: r }) {
    if (!r.directives) return "";
    const i = [], o = ($t(n) || Xt(n)) && n.anchor;
    o && wd(o) && (t.add(o), i.push(`&${o}`));
    const c = n.tag ?? (e.default ? null : e.tag);
    return c && i.push(r.directives.tagString(c)), i.join(" ");
  }
  function Ti(n, e, t, r) {
    var _a2;
    if (Jt(n)) return n.toString(e, t, r);
    if (Ci(n)) {
      if (e.doc.directives) return n.toString(e);
      if ((_a2 = e.resolvedAliases) == null ? void 0 : _a2.has(n)) throw new TypeError("Cannot stringify circular structure without alias nodes");
      e.resolvedAliases ? e.resolvedAliases.add(n) : e.resolvedAliases = /* @__PURE__ */ new Set([
        n
      ]), n = n.resolve(e.doc);
    }
    let i;
    const o = Kt(n) ? n : e.doc.createNode(n, {
      onTagObj: (h) => i = h
    });
    i ?? (i = T0(e.doc.schema.tags, o));
    const c = E0(o, i, e);
    c.length > 0 && (e.indentAtStart = (e.indentAtStart ?? 0) + c.length + 1);
    const d = typeof i.stringify == "function" ? i.stringify(o, e, t, r) : $t(o) ? Ll(o, e, t, r) : o.toString(e, t, r);
    return c ? $t(o) || d[0] === "{" || d[0] === "[" ? `${c} ${d}` : `${c}
${e.indent}${d}` : d;
  }
  function A0({ key: n, value: e }, t, r, i) {
    const { allNullValues: o, doc: c, indent: d, indentStep: h, options: { commentString: f, indentSeq: b, simpleKeys: v } } = t;
    let g = Kt(n) && n.comment || null;
    if (v) {
      if (g) throw new Error("With simple keys, key nodes cannot have comments");
      if (Xt(n) || !Kt(n) && typeof n == "object") {
        const H = "With simple keys, collection cannot be used as a key value";
        throw new Error(H);
      }
    }
    let S = !v && (!n || g && e == null && !t.inFlow || Xt(n) || ($t(n) ? n.type === Ze.BLOCK_FOLDED || n.type === Ze.BLOCK_LITERAL : typeof n == "object"));
    t = Object.assign({}, t, {
      allNullValues: false,
      implicitKey: !S && (v || !o),
      indent: d + h
    });
    let T = false, w = false, x = Ti(n, t, () => T = true, () => w = true);
    if (!S && !t.inFlow && x.length > 1024) {
      if (v) throw new Error("With simple keys, single line scalar must not span more than 1024 characters");
      S = true;
    }
    if (t.inFlow) {
      if (o || e == null) return T && r && r(), x === "" ? "?" : S ? `? ${x}` : x;
    } else if (o && !v || e == null && S) return x = `? ${x}`, g && !T ? x += jr(x, t.indent, f(g)) : w && i && i(), x;
    T && (g = null), S ? (g && (x += jr(x, t.indent, f(g))), x = `? ${x}
${d}:`) : (x = `${x}:`, g && (x += jr(x, t.indent, f(g))));
    let O, P, D;
    Kt(e) ? (O = !!e.spaceBefore, P = e.commentBefore, D = e.comment) : (O = false, P = null, D = null, e && typeof e == "object" && (e = c.createNode(e))), t.implicitKey = false, !S && !g && $t(e) && (t.indentAtStart = x.length + 1), w = false, !b && h.length >= 2 && !t.inFlow && !S && gs(e) && !e.flow && !e.tag && !e.anchor && (t.indent = t.indent.substring(2));
    let _ = false;
    const M = Ti(e, t, () => _ = true, () => w = true);
    let C = " ";
    if (g || O || P) {
      if (C = O ? `
` : "", P) {
        const H = f(P);
        C += `
${dr(H, t.indent)}`;
      }
      M === "" && !t.inFlow ? C === `
` && D && (C = `

`) : C += `
${t.indent}`;
    } else if (!S && Xt(e)) {
      const H = M[0], W = M.indexOf(`
`), Z = W !== -1, le = t.inFlow ?? e.flow ?? e.items.length === 0;
      if (Z || !le) {
        let _e = false;
        if (Z && (H === "&" || H === "!")) {
          let we = M.indexOf(" ");
          H === "&" && we !== -1 && we < W && M[we + 1] === "!" && (we = M.indexOf(" ", we + 1)), (we === -1 || W < we) && (_e = true);
        }
        _e || (C = `
${t.indent}`);
      }
    } else (M === "" || M[0] === `
`) && (C = "");
    return x += C + M, t.inFlow ? _ && r && r() : D && !_ ? x += jr(x, t.indent, f(D)) : w && i && i(), x;
  }
  function Ed(n, e) {
    (n === "debug" || n === "warn") && console.warn(e);
  }
  const Us = "<<", vr = {
    identify: (n) => n === Us || typeof n == "symbol" && n.description === Us,
    default: "key",
    tag: "tag:yaml.org,2002:merge",
    test: /^<<$/,
    resolve: () => Object.assign(new Ze(Symbol(Us)), {
      addToJSMap: Ad
    }),
    stringify: () => Us
  }, P0 = (n, e) => (vr.identify(e) || $t(e) && (!e.type || e.type === Ze.PLAIN) && vr.identify(e.value)) && (n == null ? void 0 : n.doc.schema.tags.some((t) => t.tag === vr.tag && t.default));
  function Ad(n, e, t) {
    const r = Pd(n, t);
    if (gs(r)) for (const i of r.items) ha(n, e, i);
    else if (Array.isArray(r)) for (const i of r) ha(n, e, i);
    else ha(n, e, r);
  }
  function ha(n, e, t) {
    const r = Pd(n, t);
    if (!ms(r)) throw new Error("Merge sources must be maps or map aliases");
    const i = r.toJSON(null, n, Map);
    for (const [o, c] of i) e instanceof Map ? e.has(o) || e.set(o, c) : e instanceof Set ? e.add(o) : Object.prototype.hasOwnProperty.call(e, o) || Object.defineProperty(e, o, {
      value: c,
      writable: true,
      enumerable: true,
      configurable: true
    });
    return e;
  }
  function Pd(n, e) {
    return n && Ci(e) ? e.resolve(n.doc, n) : e;
  }
  function Md(n, e, { key: t, value: r }) {
    if (Kt(t) && t.addToJSMap) t.addToJSMap(n, e, r);
    else if (P0(n, t)) Ad(n, e, r);
    else {
      const i = Hn(t, "", n);
      if (e instanceof Map) e.set(i, Hn(r, i, n));
      else if (e instanceof Set) e.add(i);
      else {
        const o = M0(t, i, n), c = Hn(r, o, n);
        o in e ? Object.defineProperty(e, o, {
          value: c,
          writable: true,
          enumerable: true,
          configurable: true
        }) : e[o] = c;
      }
    }
    return e;
  }
  function M0(n, e, t) {
    if (e === null) return "";
    if (typeof e != "object") return String(e);
    if (Kt(n) && (t == null ? void 0 : t.doc)) {
      const r = Td(t.doc, {});
      r.anchors = /* @__PURE__ */ new Set();
      for (const o of t.anchors.keys()) r.anchors.add(o.anchor);
      r.inFlow = true, r.inStringifyKey = true;
      const i = n.toString(r);
      if (!t.mapKeyWarned) {
        let o = JSON.stringify(i);
        o.length > 40 && (o = o.substring(0, 36) + '..."'), Ed(t.doc.options.logLevel, `Keys with collection values will be stringified due to JS Object restrictions: ${o}. Set mapAsMap: true to use object keys.`), t.mapKeyWarned = true;
      }
      return i;
    }
    return JSON.stringify(e);
  }
  function Ol(n, e, t) {
    const r = ls(n, void 0, t), i = ls(e, void 0, t);
    return new Tn(r, i);
  }
  class Tn {
    constructor(e, t = null) {
      Object.defineProperty(this, Vn, {
        value: vd
      }), this.key = e, this.value = t;
    }
    clone(e) {
      let { key: t, value: r } = this;
      return Kt(t) && (t = t.clone(e)), Kt(r) && (r = r.clone(e)), new Tn(t, r);
    }
    toJSON(e, t) {
      const r = (t == null ? void 0 : t.mapAsMap) ? /* @__PURE__ */ new Map() : {};
      return Md(t, r, this);
    }
    toString(e, t, r) {
      return (e == null ? void 0 : e.doc) ? A0(this, e, t, r) : JSON.stringify(this);
    }
  }
  function Cd(n, e, t) {
    return (e.inFlow ?? n.flow ? I0 : C0)(n, e, t);
  }
  function C0({ comment: n, items: e }, t, { blockItemPrefix: r, flowChars: i, itemIndent: o, onChompKeep: c, onComment: d }) {
    const { indent: h, options: { commentString: f } } = t, b = Object.assign({}, t, {
      indent: o,
      type: null
    });
    let v = false;
    const g = [];
    for (let T = 0; T < e.length; ++T) {
      const w = e[T];
      let x = null;
      if (Kt(w)) !v && w.spaceBefore && g.push(""), go(t, g, w.commentBefore, v), w.comment && (x = w.comment);
      else if (Jt(w)) {
        const P = Kt(w.key) ? w.key : null;
        P && (!v && P.spaceBefore && g.push(""), go(t, g, P.commentBefore, v));
      }
      v = false;
      let O = Ti(w, b, () => x = null, () => v = true);
      x && (O += jr(O, o, f(x))), v && x && (v = false), g.push(r + O);
    }
    let S;
    if (g.length === 0) S = i.start + i.end;
    else {
      S = g[0];
      for (let T = 1; T < g.length; ++T) {
        const w = g[T];
        S += w ? `
${h}${w}` : `
`;
      }
    }
    return n ? (S += `
` + dr(f(n), h), d && d()) : v && c && c(), S;
  }
  function I0({ items: n }, e, { flowChars: t, itemIndent: r }) {
    const { indent: i, indentStep: o, flowCollectionPadding: c, options: { commentString: d } } = e;
    r += o;
    const h = Object.assign({}, e, {
      indent: r,
      inFlow: true,
      type: null
    });
    let f = false, b = 0;
    const v = [];
    for (let T = 0; T < n.length; ++T) {
      const w = n[T];
      let x = null;
      if (Kt(w)) w.spaceBefore && v.push(""), go(e, v, w.commentBefore, false), w.comment && (x = w.comment);
      else if (Jt(w)) {
        const P = Kt(w.key) ? w.key : null;
        P && (P.spaceBefore && v.push(""), go(e, v, P.commentBefore, false), P.comment && (f = true));
        const D = Kt(w.value) ? w.value : null;
        D ? (D.comment && (x = D.comment), D.commentBefore && (f = true)) : w.value == null && (P == null ? void 0 : P.comment) && (x = P.comment);
      }
      x && (f = true);
      let O = Ti(w, h, () => x = null);
      f || (f = v.length > b || O.includes(`
`)), T < n.length - 1 ? O += "," : e.options.trailingComma && (e.options.lineWidth > 0 && (f || (f = v.reduce((P, D) => P + D.length + 2, 2) + (O.length + 2) > e.options.lineWidth)), f && (O += ",")), x && (O += jr(O, r, d(x))), v.push(O), b = v.length;
    }
    const { start: g, end: S } = t;
    if (v.length === 0) return g + S;
    if (!f) {
      const T = v.reduce((w, x) => w + x.length + 2, 2);
      f = e.options.lineWidth > 0 && T > e.options.lineWidth;
    }
    if (f) {
      let T = g;
      for (const w of v) T += w ? `
${o}${i}${w}` : `
`;
      return `${T}
${i}${S}`;
    } else return `${g}${c}${v.join(" ")}${c}${S}`;
  }
  function go({ indent: n, options: { commentString: e } }, t, r, i) {
    if (r && i && (r = r.replace(/^\n+/, "")), r) {
      const o = dr(e(r), n);
      t.push(o.trimStart());
    }
  }
  function Xr(n, e) {
    const t = $t(e) ? e.value : e;
    for (const r of n) if (Jt(r) && (r.key === e || r.key === t || $t(r.key) && r.key.value === t)) return r;
  }
  class zn extends kd {
    static get tagName() {
      return "tag:yaml.org,2002:map";
    }
    constructor(e) {
      super(Rr, e), this.items = [];
    }
    static from(e, t, r) {
      const { keepUndefined: i, replacer: o } = r, c = new this(e), d = (h, f) => {
        if (typeof o == "function") f = o.call(t, h, f);
        else if (Array.isArray(o) && !o.includes(h)) return;
        (f !== void 0 || i) && c.items.push(Ol(h, f, r));
      };
      if (t instanceof Map) for (const [h, f] of t) d(h, f);
      else if (t && typeof t == "object") for (const h of Object.keys(t)) d(h, t[h]);
      return typeof e.sortMapEntries == "function" && c.items.sort(e.sortMapEntries), c;
    }
    add(e, t) {
      var _a2;
      let r;
      Jt(e) ? r = e : !e || typeof e != "object" || !("key" in e) ? r = new Tn(e, e == null ? void 0 : e.value) : r = new Tn(e.key, e.value);
      const i = Xr(this.items, r.key), o = (_a2 = this.schema) == null ? void 0 : _a2.sortMapEntries;
      if (i) {
        if (!t) throw new Error(`Key ${r.key} already set`);
        $t(i.value) && Sd(r.value) ? i.value.value = r.value : i.value = r.value;
      } else if (o) {
        const c = this.items.findIndex((d) => o(r, d) < 0);
        c === -1 ? this.items.push(r) : this.items.splice(c, 0, r);
      } else this.items.push(r);
    }
    delete(e) {
      const t = Xr(this.items, e);
      return t ? this.items.splice(this.items.indexOf(t), 1).length > 0 : false;
    }
    get(e, t) {
      var _a2;
      const i = (_a2 = Xr(this.items, e)) == null ? void 0 : _a2.value;
      return (!t && $t(i) ? i.value : i) ?? void 0;
    }
    has(e) {
      return !!Xr(this.items, e);
    }
    set(e, t) {
      this.add(new Tn(e, t), true);
    }
    toJSON(e, t, r) {
      const i = r ? new r() : (t == null ? void 0 : t.mapAsMap) ? /* @__PURE__ */ new Map() : {};
      (t == null ? void 0 : t.onCreate) && t.onCreate(i);
      for (const o of this.items) Md(t, i, o);
      return i;
    }
    toString(e, t, r) {
      if (!e) return JSON.stringify(this);
      for (const i of this.items) if (!Jt(i)) throw new Error(`Map items must all be pairs; found ${JSON.stringify(i)} instead`);
      return !e.allNullValues && this.hasAllNullValues(false) && (e = Object.assign({}, e, {
        allNullValues: true
      })), Cd(this, e, {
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
  const Ri = {
    collection: "map",
    default: true,
    nodeClass: zn,
    tag: "tag:yaml.org,2002:map",
    resolve(n, e) {
      return ms(n) || e("Expected a mapping for this tag"), n;
    },
    createNode: (n, e, t) => zn.from(n, e, t)
  };
  class Jr extends kd {
    static get tagName() {
      return "tag:yaml.org,2002:seq";
    }
    constructor(e) {
      super(Mi, e), this.items = [];
    }
    add(e) {
      this.items.push(e);
    }
    delete(e) {
      const t = Bs(e);
      return typeof t != "number" ? false : this.items.splice(t, 1).length > 0;
    }
    get(e, t) {
      const r = Bs(e);
      if (typeof r != "number") return;
      const i = this.items[r];
      return !t && $t(i) ? i.value : i;
    }
    has(e) {
      const t = Bs(e);
      return typeof t == "number" && t < this.items.length;
    }
    set(e, t) {
      const r = Bs(e);
      if (typeof r != "number") throw new Error(`Expected a valid index, not ${e}.`);
      const i = this.items[r];
      $t(i) && Sd(t) ? i.value = t : this.items[r] = t;
    }
    toJSON(e, t) {
      const r = [];
      (t == null ? void 0 : t.onCreate) && t.onCreate(r);
      let i = 0;
      for (const o of this.items) r.push(Hn(o, String(i++), t));
      return r;
    }
    toString(e, t, r) {
      return e ? Cd(this, e, {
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
      const { replacer: i } = r, o = new this(e);
      if (t && Symbol.iterator in Object(t)) {
        let c = 0;
        for (let d of t) {
          if (typeof i == "function") {
            const h = t instanceof Set ? d : String(c++);
            d = i.call(t, h, d);
          }
          o.items.push(ls(d, void 0, r));
        }
      }
      return o;
    }
  }
  function Bs(n) {
    let e = $t(n) ? n.value : n;
    return e && typeof e == "string" && (e = Number(e)), typeof e == "number" && Number.isInteger(e) && e >= 0 ? e : null;
  }
  const Li = {
    collection: "seq",
    default: true,
    nodeClass: Jr,
    tag: "tag:yaml.org,2002:seq",
    resolve(n, e) {
      return gs(n) || e("Expected a sequence for this tag"), n;
    },
    createNode: (n, e, t) => Jr.from(n, e, t)
  }, Eo = {
    identify: (n) => typeof n == "string",
    default: true,
    tag: "tag:yaml.org,2002:str",
    resolve: (n) => n,
    stringify(n, e, t, r) {
      return e = Object.assign({
        actualString: true
      }, e), Ll(n, e, t, r);
    }
  }, Ao = {
    identify: (n) => n == null,
    createNode: () => new Ze(null),
    default: true,
    tag: "tag:yaml.org,2002:null",
    test: /^(?:~|[Nn]ull|NULL)?$/,
    resolve: () => new Ze(null),
    stringify: ({ source: n }, e) => typeof n == "string" && Ao.test.test(n) ? n : e.options.nullStr
  }, Fl = {
    identify: (n) => typeof n == "boolean",
    default: true,
    tag: "tag:yaml.org,2002:bool",
    test: /^(?:[Tt]rue|TRUE|[Ff]alse|FALSE)$/,
    resolve: (n) => new Ze(n[0] === "t" || n[0] === "T"),
    stringify({ source: n, value: e }, t) {
      if (n && Fl.test.test(n)) {
        const r = n[0] === "t" || n[0] === "T";
        if (e === r) return n;
      }
      return e ? t.options.trueStr : t.options.falseStr;
    }
  };
  function tr({ format: n, minFractionDigits: e, tag: t, value: r }) {
    if (typeof r == "bigint") return String(r);
    const i = typeof r == "number" ? r : Number(r);
    if (!isFinite(i)) return isNaN(i) ? ".nan" : i < 0 ? "-.inf" : ".inf";
    let o = Object.is(r, -0) ? "-0" : JSON.stringify(r);
    if (!n && e && (!t || t === "tag:yaml.org,2002:float") && /^-?\d/.test(o) && !o.includes("e")) {
      let c = o.indexOf(".");
      c < 0 && (c = o.length, o += ".");
      let d = e - (o.length - c - 1);
      for (; d-- > 0; ) o += "0";
    }
    return o;
  }
  const Id = {
    identify: (n) => typeof n == "number",
    default: true,
    tag: "tag:yaml.org,2002:float",
    test: /^(?:[-+]?\.(?:inf|Inf|INF)|\.nan|\.NaN|\.NAN)$/,
    resolve: (n) => n.slice(-3).toLowerCase() === "nan" ? NaN : n[0] === "-" ? Number.NEGATIVE_INFINITY : Number.POSITIVE_INFINITY,
    stringify: tr
  }, Rd = {
    identify: (n) => typeof n == "number",
    default: true,
    tag: "tag:yaml.org,2002:float",
    format: "EXP",
    test: /^[-+]?(?:\.[0-9]+|[0-9]+(?:\.[0-9]*)?)[eE][-+]?[0-9]+$/,
    resolve: (n) => parseFloat(n),
    stringify(n) {
      const e = Number(n.value);
      return isFinite(e) ? e.toExponential() : tr(n);
    }
  }, Ld = {
    identify: (n) => typeof n == "number",
    default: true,
    tag: "tag:yaml.org,2002:float",
    test: /^[-+]?(?:\.[0-9]+|[0-9]+\.[0-9]*)$/,
    resolve(n) {
      const e = new Ze(parseFloat(n)), t = n.indexOf(".");
      return t !== -1 && n[n.length - 1] === "0" && (e.minFractionDigits = n.length - t - 1), e;
    },
    stringify: tr
  }, Po = (n) => typeof n == "bigint" || Number.isInteger(n), Nl = (n, e, t, { intAsBigInt: r }) => r ? BigInt(n) : parseInt(n.substring(e), t);
  function Od(n, e, t) {
    const { value: r } = n;
    return Po(r) && r >= 0 ? t + r.toString(e) : tr(n);
  }
  const Fd = {
    identify: (n) => Po(n) && n >= 0,
    default: true,
    tag: "tag:yaml.org,2002:int",
    format: "OCT",
    test: /^0o[0-7]+$/,
    resolve: (n, e, t) => Nl(n, 2, 8, t),
    stringify: (n) => Od(n, 8, "0o")
  }, Nd = {
    identify: Po,
    default: true,
    tag: "tag:yaml.org,2002:int",
    test: /^[-+]?[0-9]+$/,
    resolve: (n, e, t) => Nl(n, 0, 10, t),
    stringify: tr
  }, Dd = {
    identify: (n) => Po(n) && n >= 0,
    default: true,
    tag: "tag:yaml.org,2002:int",
    format: "HEX",
    test: /^0x[0-9a-fA-F]+$/,
    resolve: (n, e, t) => Nl(n, 2, 16, t),
    stringify: (n) => Od(n, 16, "0x")
  }, R0 = [
    Ri,
    Li,
    Eo,
    Ao,
    Fl,
    Fd,
    Nd,
    Dd,
    Id,
    Rd,
    Ld
  ];
  function Gc(n) {
    return typeof n == "bigint" || Number.isInteger(n);
  }
  const $s = ({ value: n }) => JSON.stringify(n), L0 = [
    {
      identify: (n) => typeof n == "string",
      default: true,
      tag: "tag:yaml.org,2002:str",
      resolve: (n) => n,
      stringify: $s
    },
    {
      identify: (n) => n == null,
      createNode: () => new Ze(null),
      default: true,
      tag: "tag:yaml.org,2002:null",
      test: /^null$/,
      resolve: () => null,
      stringify: $s
    },
    {
      identify: (n) => typeof n == "boolean",
      default: true,
      tag: "tag:yaml.org,2002:bool",
      test: /^true$|^false$/,
      resolve: (n) => n === "true",
      stringify: $s
    },
    {
      identify: Gc,
      default: true,
      tag: "tag:yaml.org,2002:int",
      test: /^-?(?:0|[1-9][0-9]*)$/,
      resolve: (n, e, { intAsBigInt: t }) => t ? BigInt(n) : parseInt(n, 10),
      stringify: ({ value: n }) => Gc(n) ? n.toString() : JSON.stringify(n)
    },
    {
      identify: (n) => typeof n == "number",
      default: true,
      tag: "tag:yaml.org,2002:float",
      test: /^-?(?:0|[1-9][0-9]*)(?:\.[0-9]*)?(?:[eE][-+]?[0-9]+)?$/,
      resolve: (n) => parseFloat(n),
      stringify: $s
    }
  ], O0 = {
    default: true,
    tag: "",
    test: /^/,
    resolve(n, e) {
      return e(`Unresolved plain scalar ${JSON.stringify(n)}`), n;
    }
  }, F0 = [
    Ri,
    Li
  ].concat(L0, O0), Dl = {
    identify: (n) => n instanceof Uint8Array,
    default: false,
    tag: "tag:yaml.org,2002:binary",
    resolve(n, e) {
      if (typeof atob == "function") {
        const t = atob(n.replace(/[\n\r]/g, "")), r = new Uint8Array(t.length);
        for (let i = 0; i < t.length; ++i) r[i] = t.charCodeAt(i);
        return r;
      } else return e("This environment does not support reading binary tags; either Buffer or atob is required"), n;
    },
    stringify({ comment: n, type: e, value: t }, r, i, o) {
      if (!t) return "";
      const c = t;
      let d;
      if (typeof btoa == "function") {
        let h = "";
        for (let f = 0; f < c.length; ++f) h += String.fromCharCode(c[f]);
        d = btoa(h);
      } else throw new Error("This environment does not support writing binary tags; either Buffer or btoa is required");
      if (e ?? (e = Ze.BLOCK_LITERAL), e !== Ze.QUOTE_DOUBLE) {
        const h = Math.max(r.options.lineWidth - r.indent.length, r.options.minContentWidth), f = Math.ceil(d.length / h), b = new Array(f);
        for (let v = 0, g = 0; v < f; ++v, g += h) b[v] = d.substr(g, h);
        d = b.join(e === Ze.BLOCK_LITERAL ? `
` : " ");
      }
      return Ll({
        comment: n,
        type: e,
        value: d
      }, r, i, o);
    }
  };
  function Ud(n, e) {
    if (gs(n)) for (let t = 0; t < n.items.length; ++t) {
      let r = n.items[t];
      if (!Jt(r)) {
        if (ms(r)) {
          r.items.length > 1 && e("Each pair must have its own sequence indicator");
          const i = r.items[0] || new Tn(new Ze(null));
          if (r.commentBefore && (i.key.commentBefore = i.key.commentBefore ? `${r.commentBefore}
${i.key.commentBefore}` : r.commentBefore), r.comment) {
            const o = i.value ?? i.key;
            o.comment = o.comment ? `${r.comment}
${o.comment}` : r.comment;
          }
          r = i;
        }
        n.items[t] = Jt(r) ? r : new Tn(r);
      }
    }
    else e("Expected a sequence for this tag");
    return n;
  }
  function Bd(n, e, t) {
    const { replacer: r } = t, i = new Jr(n);
    i.tag = "tag:yaml.org,2002:pairs";
    let o = 0;
    if (e && Symbol.iterator in Object(e)) for (let c of e) {
      typeof r == "function" && (c = r.call(e, String(o++), c));
      let d, h;
      if (Array.isArray(c)) if (c.length === 2) d = c[0], h = c[1];
      else throw new TypeError(`Expected [key, value] tuple: ${c}`);
      else if (c && c instanceof Object) {
        const f = Object.keys(c);
        if (f.length === 1) d = f[0], h = c[d];
        else throw new TypeError(`Expected tuple with one key, not ${f.length} keys`);
      } else d = c;
      i.items.push(Ol(d, h, t));
    }
    return i;
  }
  const Ul = {
    collection: "seq",
    default: false,
    tag: "tag:yaml.org,2002:pairs",
    resolve: Ud,
    createNode: Bd
  };
  class wi extends Jr {
    constructor() {
      super(), this.add = zn.prototype.add.bind(this), this.delete = zn.prototype.delete.bind(this), this.get = zn.prototype.get.bind(this), this.has = zn.prototype.has.bind(this), this.set = zn.prototype.set.bind(this), this.tag = wi.tag;
    }
    toJSON(e, t) {
      if (!t) return super.toJSON(e);
      const r = /* @__PURE__ */ new Map();
      (t == null ? void 0 : t.onCreate) && t.onCreate(r);
      for (const i of this.items) {
        let o, c;
        if (Jt(i) ? (o = Hn(i.key, "", t), c = Hn(i.value, o, t)) : o = Hn(i, "", t), r.has(o)) throw new Error("Ordered maps must not include duplicate keys");
        r.set(o, c);
      }
      return r;
    }
    static from(e, t, r) {
      const i = Bd(e, t, r), o = new this();
      return o.items = i.items, o;
    }
  }
  wi.tag = "tag:yaml.org,2002:omap";
  const Bl = {
    collection: "seq",
    identify: (n) => n instanceof Map,
    nodeClass: wi,
    default: false,
    tag: "tag:yaml.org,2002:omap",
    resolve(n, e) {
      const t = Ud(n, e), r = [];
      for (const { key: i } of t.items) $t(i) && (r.includes(i.value) ? e(`Ordered maps must not include duplicate keys: ${i.value}`) : r.push(i.value));
      return Object.assign(new wi(), t);
    },
    createNode: (n, e, t) => wi.from(n, e, t)
  };
  function $d({ value: n, source: e }, t) {
    return e && (n ? Wd : zd).test.test(e) ? e : n ? t.options.trueStr : t.options.falseStr;
  }
  const Wd = {
    identify: (n) => n === true,
    default: true,
    tag: "tag:yaml.org,2002:bool",
    test: /^(?:Y|y|[Yy]es|YES|[Tt]rue|TRUE|[Oo]n|ON)$/,
    resolve: () => new Ze(true),
    stringify: $d
  }, zd = {
    identify: (n) => n === false,
    default: true,
    tag: "tag:yaml.org,2002:bool",
    test: /^(?:N|n|[Nn]o|NO|[Ff]alse|FALSE|[Oo]ff|OFF)$/,
    resolve: () => new Ze(false),
    stringify: $d
  }, N0 = {
    identify: (n) => typeof n == "number",
    default: true,
    tag: "tag:yaml.org,2002:float",
    test: /^(?:[-+]?\.(?:inf|Inf|INF)|\.nan|\.NaN|\.NAN)$/,
    resolve: (n) => n.slice(-3).toLowerCase() === "nan" ? NaN : n[0] === "-" ? Number.NEGATIVE_INFINITY : Number.POSITIVE_INFINITY,
    stringify: tr
  }, D0 = {
    identify: (n) => typeof n == "number",
    default: true,
    tag: "tag:yaml.org,2002:float",
    format: "EXP",
    test: /^[-+]?(?:[0-9][0-9_]*)?(?:\.[0-9_]*)?[eE][-+]?[0-9]+$/,
    resolve: (n) => parseFloat(n.replace(/_/g, "")),
    stringify(n) {
      const e = Number(n.value);
      return isFinite(e) ? e.toExponential() : tr(n);
    }
  }, U0 = {
    identify: (n) => typeof n == "number",
    default: true,
    tag: "tag:yaml.org,2002:float",
    test: /^[-+]?(?:[0-9][0-9_]*)?\.[0-9_]*$/,
    resolve(n) {
      const e = new Ze(parseFloat(n.replace(/_/g, ""))), t = n.indexOf(".");
      if (t !== -1) {
        const r = n.substring(t + 1).replace(/_/g, "");
        r[r.length - 1] === "0" && (e.minFractionDigits = r.length);
      }
      return e;
    },
    stringify: tr
  }, vs = (n) => typeof n == "bigint" || Number.isInteger(n);
  function Mo(n, e, t, { intAsBigInt: r }) {
    const i = n[0];
    if ((i === "-" || i === "+") && (e += 1), n = n.substring(e).replace(/_/g, ""), r) {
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
      const c = BigInt(n);
      return i === "-" ? BigInt(-1) * c : c;
    }
    const o = parseInt(n, t);
    return i === "-" ? -1 * o : o;
  }
  function $l(n, e, t) {
    const { value: r } = n;
    if (vs(r)) {
      const i = r.toString(e);
      return r < 0 ? "-" + t + i.substr(1) : t + i;
    }
    return tr(n);
  }
  const B0 = {
    identify: vs,
    default: true,
    tag: "tag:yaml.org,2002:int",
    format: "BIN",
    test: /^[-+]?0b[0-1_]+$/,
    resolve: (n, e, t) => Mo(n, 2, 2, t),
    stringify: (n) => $l(n, 2, "0b")
  }, $0 = {
    identify: vs,
    default: true,
    tag: "tag:yaml.org,2002:int",
    format: "OCT",
    test: /^[-+]?0[0-7_]+$/,
    resolve: (n, e, t) => Mo(n, 1, 8, t),
    stringify: (n) => $l(n, 8, "0")
  }, W0 = {
    identify: vs,
    default: true,
    tag: "tag:yaml.org,2002:int",
    test: /^[-+]?[0-9][0-9_]*$/,
    resolve: (n, e, t) => Mo(n, 0, 10, t),
    stringify: tr
  }, z0 = {
    identify: vs,
    default: true,
    tag: "tag:yaml.org,2002:int",
    format: "HEX",
    test: /^[-+]?0x[0-9a-fA-F_]+$/,
    resolve: (n, e, t) => Mo(n, 2, 16, t),
    stringify: (n) => $l(n, 16, "0x")
  };
  class bi extends zn {
    constructor(e) {
      super(e), this.tag = bi.tag;
    }
    add(e) {
      let t;
      Jt(e) ? t = e : e && typeof e == "object" && "key" in e && "value" in e && e.value === null ? t = new Tn(e.key, null) : t = new Tn(e, null), Xr(this.items, t.key) || this.items.push(t);
    }
    get(e, t) {
      const r = Xr(this.items, e);
      return !t && Jt(r) ? $t(r.key) ? r.key.value : r.key : r;
    }
    set(e, t) {
      if (typeof t != "boolean") throw new Error(`Expected boolean value for set(key, value) in a YAML set, not ${typeof t}`);
      const r = Xr(this.items, e);
      r && !t ? this.items.splice(this.items.indexOf(r), 1) : !r && t && this.items.push(new Tn(e));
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
      const { replacer: i } = r, o = new this(e);
      if (t && Symbol.iterator in Object(t)) for (let c of t) typeof i == "function" && (c = i.call(t, c, c)), o.items.push(Ol(c, null, r));
      return o;
    }
  }
  bi.tag = "tag:yaml.org,2002:set";
  const Wl = {
    collection: "map",
    identify: (n) => n instanceof Set,
    nodeClass: bi,
    default: false,
    tag: "tag:yaml.org,2002:set",
    createNode: (n, e, t) => bi.from(n, e, t),
    resolve(n, e) {
      if (ms(n)) {
        if (n.hasAllNullValues(true)) return Object.assign(new bi(), n);
        e("Set items must all have null values");
      } else e("Expected a mapping for this tag");
      return n;
    }
  };
  function zl(n, e) {
    const t = n[0], r = t === "-" || t === "+" ? n.substring(1) : n, i = (c) => e ? BigInt(c) : Number(c), o = r.replace(/_/g, "").split(":").reduce((c, d) => c * i(60) + i(d), i(0));
    return t === "-" ? i(-1) * o : o;
  }
  function Hd(n) {
    let { value: e } = n, t = (c) => c;
    if (typeof e == "bigint") t = (c) => BigInt(c);
    else if (isNaN(e) || !isFinite(e)) return tr(n);
    let r = "";
    e < 0 && (r = "-", e *= t(-1));
    const i = t(60), o = [
      e % i
    ];
    return e < 60 ? o.unshift(0) : (e = (e - o[0]) / i, o.unshift(e % i), e >= 60 && (e = (e - o[0]) / i, o.unshift(e))), r + o.map((c) => String(c).padStart(2, "0")).join(":").replace(/000000\d*$/, "");
  }
  const Vd = {
    identify: (n) => typeof n == "bigint" || Number.isInteger(n),
    default: true,
    tag: "tag:yaml.org,2002:int",
    format: "TIME",
    test: /^[-+]?[0-9][0-9_]*(?::[0-5]?[0-9])+$/,
    resolve: (n, e, { intAsBigInt: t }) => zl(n, t),
    stringify: Hd
  }, Yd = {
    identify: (n) => typeof n == "number",
    default: true,
    tag: "tag:yaml.org,2002:float",
    format: "TIME",
    test: /^[-+]?[0-9][0-9_]*(?::[0-5]?[0-9])+\.[0-9_]*$/,
    resolve: (n) => zl(n, false),
    stringify: Hd
  }, Co = {
    identify: (n) => n instanceof Date,
    default: true,
    tag: "tag:yaml.org,2002:timestamp",
    test: RegExp("^([0-9]{4})-([0-9]{1,2})-([0-9]{1,2})(?:(?:t|T|[ \\t]+)([0-9]{1,2}):([0-9]{1,2}):([0-9]{1,2}(\\.[0-9]+)?)(?:[ \\t]*(Z|[-+][012]?[0-9](?::[0-9]{2})?))?)?$"),
    resolve(n) {
      const e = n.match(Co.test);
      if (!e) throw new Error("!!timestamp expects a date, starting with yyyy-mm-dd");
      const [, t, r, i, o, c, d] = e.map(Number), h = e[7] ? Number((e[7] + "00").substr(1, 3)) : 0;
      let f = Date.UTC(t, r - 1, i, o || 0, c || 0, d || 0, h);
      const b = e[8];
      if (b && b !== "Z") {
        let v = zl(b, false);
        Math.abs(v) < 30 && (v *= 60), f -= 6e4 * v;
      }
      return new Date(f);
    },
    stringify: ({ value: n }) => (n == null ? void 0 : n.toISOString().replace(/(T00:00:00)?\.000Z$/, "")) ?? ""
  }, Kc = [
    Ri,
    Li,
    Eo,
    Ao,
    Wd,
    zd,
    B0,
    $0,
    W0,
    z0,
    N0,
    D0,
    U0,
    Dl,
    vr,
    Bl,
    Ul,
    Wl,
    Vd,
    Yd,
    Co
  ], Jc = /* @__PURE__ */ new Map([
    [
      "core",
      R0
    ],
    [
      "failsafe",
      [
        Ri,
        Li,
        Eo
      ]
    ],
    [
      "json",
      F0
    ],
    [
      "yaml11",
      Kc
    ],
    [
      "yaml-1.1",
      Kc
    ]
  ]), Zc = {
    binary: Dl,
    bool: Fl,
    float: Ld,
    floatExp: Rd,
    floatNaN: Id,
    floatTime: Yd,
    int: Nd,
    intHex: Dd,
    intOct: Fd,
    intTime: Vd,
    map: Ri,
    merge: vr,
    null: Ao,
    omap: Bl,
    pairs: Ul,
    seq: Li,
    set: Wl,
    timestamp: Co
  }, H0 = {
    "tag:yaml.org,2002:binary": Dl,
    "tag:yaml.org,2002:merge": vr,
    "tag:yaml.org,2002:omap": Bl,
    "tag:yaml.org,2002:pairs": Ul,
    "tag:yaml.org,2002:set": Wl,
    "tag:yaml.org,2002:timestamp": Co
  };
  function pa(n, e, t) {
    const r = Jc.get(e);
    if (r && !n) return t && !r.includes(vr) ? r.concat(vr) : r.slice();
    let i = r;
    if (!i) if (Array.isArray(n)) i = [];
    else {
      const o = Array.from(Jc.keys()).filter((c) => c !== "yaml11").map((c) => JSON.stringify(c)).join(", ");
      throw new Error(`Unknown schema "${e}"; use one of ${o} or define customTags array`);
    }
    if (Array.isArray(n)) for (const o of n) i = i.concat(o);
    else typeof n == "function" && (i = n(i.slice()));
    return t && (i = i.concat(vr)), i.reduce((o, c) => {
      const d = typeof c == "string" ? Zc[c] : c;
      if (!d) {
        const h = JSON.stringify(c), f = Object.keys(Zc).map((b) => JSON.stringify(b)).join(", ");
        throw new Error(`Unknown custom tag ${h}; use one of ${f}`);
      }
      return o.includes(d) || o.push(d), o;
    }, []);
  }
  const V0 = (n, e) => n.key < e.key ? -1 : n.key > e.key ? 1 : 0;
  class Hl {
    constructor({ compat: e, customTags: t, merge: r, resolveKnownTags: i, schema: o, sortMapEntries: c, toStringDefaults: d }) {
      this.compat = Array.isArray(e) ? pa(e, "compat") : e ? pa(null, e) : null, this.name = typeof o == "string" && o || "core", this.knownTags = i ? H0 : {}, this.tags = pa(t, this.name, r), this.toStringOptions = d ?? null, Object.defineProperty(this, Rr, {
        value: Ri
      }), Object.defineProperty(this, or, {
        value: Eo
      }), Object.defineProperty(this, Mi, {
        value: Li
      }), this.sortMapEntries = typeof c == "function" ? c : c === true ? V0 : null;
    }
    clone() {
      const e = Object.create(Hl.prototype, Object.getOwnPropertyDescriptors(this));
      return e.tags = this.tags.slice(), e;
    }
  }
  function Y0(n, e) {
    var _a2;
    const t = [];
    let r = e.directives === true;
    if (e.directives !== false && n.directives) {
      const h = n.directives.toString(n);
      h ? (t.push(h), r = true) : n.directives.docStart && (r = true);
    }
    r && t.push("---");
    const i = Td(n, e), { commentString: o } = i.options;
    if (n.commentBefore) {
      t.length !== 1 && t.unshift("");
      const h = o(n.commentBefore);
      t.unshift(dr(h, ""));
    }
    let c = false, d = null;
    if (n.contents) {
      if (Kt(n.contents)) {
        if (n.contents.spaceBefore && r && t.push(""), n.contents.commentBefore) {
          const b = o(n.contents.commentBefore);
          t.push(dr(b, ""));
        }
        i.forceBlockIndent = !!n.comment, d = n.contents.comment;
      }
      const h = d ? void 0 : () => c = true;
      let f = Ti(n.contents, i, () => d = null, h);
      d && (f += jr(f, "", o(d))), (f[0] === "|" || f[0] === ">") && t[t.length - 1] === "---" ? t[t.length - 1] = `--- ${f}` : t.push(f);
    } else t.push(Ti(n.contents, i));
    if ((_a2 = n.directives) == null ? void 0 : _a2.docEnd) if (n.comment) {
      const h = o(n.comment);
      h.includes(`
`) ? (t.push("..."), t.push(dr(h, ""))) : t.push(`... ${h}`);
    } else t.push("...");
    else {
      let h = n.comment;
      h && c && (h = h.replace(/^\n+/, "")), h && ((!c || d) && t[t.length - 1] !== "" && t.push(""), t.push(dr(o(h), "")));
    }
    return t.join(`
`) + `
`;
  }
  class ys {
    constructor(e, t, r) {
      this.commentBefore = null, this.comment = null, this.errors = [], this.warnings = [], Object.defineProperty(this, Vn, {
        value: Za
      });
      let i = null;
      typeof t == "function" || Array.isArray(t) ? i = t : r === void 0 && t && (r = t, t = void 0);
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
      let { version: c } = o;
      (r == null ? void 0 : r._directives) ? (this.directives = r._directives.atDocument(), this.directives.yaml.explicit && (c = this.directives.yaml.version)) : this.directives = new xn({
        version: c
      }), this.setSchema(c, r), this.contents = e === void 0 ? null : this.createNode(e, i, r);
    }
    clone() {
      const e = Object.create(ys.prototype, {
        [Vn]: {
          value: Za
        }
      });
      return e.commentBefore = this.commentBefore, e.comment = this.comment, e.errors = this.errors.slice(), e.warnings = this.warnings.slice(), e.options = Object.assign({}, this.options), this.directives && (e.directives = this.directives.clone()), e.schema = this.schema.clone(), e.contents = Kt(this.contents) ? this.contents.clone(e.schema) : this.contents, this.range && (e.range = this.range.slice()), e;
    }
    add(e) {
      ai(this.contents) && this.contents.add(e);
    }
    addIn(e, t) {
      ai(this.contents) && this.contents.addIn(e, t);
    }
    createAlias(e, t) {
      if (!e.anchor) {
        const r = bd(this);
        e.anchor = !t || r.has(t) ? _d(t || "a", r) : t;
      }
      return new Rl(e.anchor);
    }
    createNode(e, t, r) {
      let i;
      if (typeof t == "function") e = t.call({
        "": e
      }, "", e), i = t;
      else if (Array.isArray(t)) {
        const x = (P) => typeof P == "number" || P instanceof String || P instanceof Number, O = t.filter(x).map(String);
        O.length > 0 && (t = t.concat(O)), i = t;
      } else r === void 0 && t && (r = t, t = void 0);
      const { aliasDuplicateObjects: o, anchorPrefix: c, flow: d, keepUndefined: h, onTagObj: f, tag: b } = r ?? {}, { onAnchor: v, setAnchors: g, sourceObjects: S } = w0(this, c || "a"), T = {
        aliasDuplicateObjects: o ?? true,
        keepUndefined: h ?? false,
        onAnchor: v,
        onTagObj: f,
        replacer: i,
        schema: this.schema,
        sourceObjects: S
      }, w = ls(e, b, T);
      return d && Xt(w) && (w.flow = true), g(), w;
    }
    createPair(e, t, r = {}) {
      const i = this.createNode(e, null, r), o = this.createNode(t, null, r);
      return new Tn(i, o);
    }
    delete(e) {
      return ai(this.contents) ? this.contents.delete(e) : false;
    }
    deleteIn(e) {
      return Yi(e) ? this.contents == null ? false : (this.contents = null, true) : ai(this.contents) ? this.contents.deleteIn(e) : false;
    }
    get(e, t) {
      return Xt(this.contents) ? this.contents.get(e, t) : void 0;
    }
    getIn(e, t) {
      return Yi(e) ? !t && $t(this.contents) ? this.contents.value : this.contents : Xt(this.contents) ? this.contents.getIn(e, t) : void 0;
    }
    has(e) {
      return Xt(this.contents) ? this.contents.has(e) : false;
    }
    hasIn(e) {
      return Yi(e) ? this.contents !== void 0 : Xt(this.contents) ? this.contents.hasIn(e) : false;
    }
    set(e, t) {
      this.contents == null ? this.contents = mo(this.schema, [
        e
      ], t) : ai(this.contents) && this.contents.set(e, t);
    }
    setIn(e, t) {
      Yi(e) ? this.contents = t : this.contents == null ? this.contents = mo(this.schema, Array.from(e), t) : ai(this.contents) && this.contents.setIn(e, t);
    }
    setSchema(e, t = {}) {
      typeof e == "number" && (e = String(e));
      let r;
      switch (e) {
        case "1.1":
          this.directives ? this.directives.yaml.version = "1.1" : this.directives = new xn({
            version: "1.1"
          }), r = {
            resolveKnownTags: false,
            schema: "yaml-1.1"
          };
          break;
        case "1.2":
        case "next":
          this.directives ? this.directives.yaml.version = e : this.directives = new xn({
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
          const i = JSON.stringify(e);
          throw new Error(`Expected '1.1', '1.2' or null as first argument, but found: ${i}`);
        }
      }
      if (t.schema instanceof Object) this.schema = t.schema;
      else if (r) this.schema = new Hl(Object.assign(r, t));
      else throw new Error("With a null YAML version, the { schema: Schema } option is required");
    }
    toJS({ json: e, jsonArg: t, mapAsMap: r, maxAliasCount: i, onAnchor: o, reviver: c } = {}) {
      const d = {
        anchors: /* @__PURE__ */ new Map(),
        doc: this,
        keep: !e,
        mapAsMap: r === true,
        mapKeyWarned: false,
        maxAliasCount: typeof i == "number" ? i : 100
      }, h = Hn(this.contents, t ?? "", d);
      if (typeof o == "function") for (const { count: f, res: b } of d.anchors.values()) o(b, f);
      return typeof c == "function" ? hi(c, {
        "": h
      }, "", h) : h;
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
      return Y0(this, e);
    }
  }
  function ai(n) {
    if (Xt(n)) return true;
    throw new Error("Expected a YAML collection as document contents");
  }
  class qd extends Error {
    constructor(e, t, r, i) {
      super(), this.name = e, this.code = r, this.message = i, this.pos = t;
    }
  }
  class qi extends qd {
    constructor(e, t, r) {
      super("YAMLParseError", e, t, r);
    }
  }
  class q0 extends qd {
    constructor(e, t, r) {
      super("YAMLWarning", e, t, r);
    }
  }
  const Qc = (n, e) => (t) => {
    if (t.pos[0] === -1) return;
    t.linePos = t.pos.map((d) => e.linePos(d));
    const { line: r, col: i } = t.linePos[0];
    t.message += ` at line ${r}, column ${i}`;
    let o = i - 1, c = n.substring(e.lineStarts[r - 1], e.lineStarts[r]).replace(/[\n\r]+$/, "");
    if (o >= 60 && c.length > 80) {
      const d = Math.min(o - 39, c.length - 79);
      c = "\u2026" + c.substring(d), o -= d - 1;
    }
    if (c.length > 80 && (c = c.substring(0, 79) + "\u2026"), r > 1 && /^ *$/.test(c.substring(0, o))) {
      let d = n.substring(e.lineStarts[r - 2], e.lineStarts[r - 1]);
      d.length > 80 && (d = d.substring(0, 79) + `\u2026
`), c = d + c;
    }
    if (/[^ ]/.test(c)) {
      let d = 1;
      const h = t.linePos[1];
      (h == null ? void 0 : h.line) === r && h.col > i && (d = Math.max(1, Math.min(h.col - i, 80 - o)));
      const f = " ".repeat(o) + "^".repeat(d);
      t.message += `:

${c}
${f}
`;
    }
  };
  function Ei(n, { flow: e, indicator: t, next: r, offset: i, onError: o, parentIndent: c, startOnNewline: d }) {
    let h = false, f = d, b = d, v = "", g = "", S = false, T = false, w = null, x = null, O = null, P = null, D = null, _ = null, M = null;
    for (const W of n) switch (T && (W.type !== "space" && W.type !== "newline" && W.type !== "comma" && o(W.offset, "MISSING_CHAR", "Tags and anchors must be separated from the next token by white space"), T = false), w && (f && W.type !== "comment" && W.type !== "newline" && o(w, "TAB_AS_INDENT", "Tabs are not allowed as indentation"), w = null), W.type) {
      case "space":
        !e && (t !== "doc-start" || (r == null ? void 0 : r.type) !== "flow-collection") && W.source.includes("	") && (w = W), b = true;
        break;
      case "comment": {
        b || o(W, "MISSING_CHAR", "Comments must be separated from other tokens by white space characters");
        const Z = W.source.substring(1) || " ";
        v ? v += g + Z : v = Z, g = "", f = false;
        break;
      }
      case "newline":
        f ? v ? v += W.source : (!_ || t !== "seq-item-ind") && (h = true) : g += W.source, f = true, S = true, (x || O) && (P = W), b = true;
        break;
      case "anchor":
        x && o(W, "MULTIPLE_ANCHORS", "A node can have at most one anchor"), W.source.endsWith(":") && o(W.offset + W.source.length - 1, "BAD_ALIAS", "Anchor ending in : is ambiguous", true), x = W, M ?? (M = W.offset), f = false, b = false, T = true;
        break;
      case "tag": {
        O && o(W, "MULTIPLE_TAGS", "A node can have at most one tag"), O = W, M ?? (M = W.offset), f = false, b = false, T = true;
        break;
      }
      case t:
        (x || O) && o(W, "BAD_PROP_ORDER", `Anchors and tags must be after the ${W.source} indicator`), _ && o(W, "UNEXPECTED_TOKEN", `Unexpected ${W.source} in ${e ?? "collection"}`), _ = W, f = t === "seq-item-ind" || t === "explicit-key-ind", b = false;
        break;
      case "comma":
        if (e) {
          D && o(W, "UNEXPECTED_TOKEN", `Unexpected , in ${e}`), D = W, f = false, b = false;
          break;
        }
      default:
        o(W, "UNEXPECTED_TOKEN", `Unexpected ${W.type} token`), f = false, b = false;
    }
    const C = n[n.length - 1], H = C ? C.offset + C.source.length : i;
    return T && r && r.type !== "space" && r.type !== "newline" && r.type !== "comma" && (r.type !== "scalar" || r.source !== "") && o(r.offset, "MISSING_CHAR", "Tags and anchors must be separated from the next token by white space"), w && (f && w.indent <= c || (r == null ? void 0 : r.type) === "block-map" || (r == null ? void 0 : r.type) === "block-seq") && o(w, "TAB_AS_INDENT", "Tabs are not allowed as indentation"), {
      comma: D,
      found: _,
      spaceBefore: h,
      comment: v,
      hasNewline: S,
      anchor: x,
      tag: O,
      newlineAfterProp: P,
      end: H,
      start: M ?? H
    };
  }
  function cs(n) {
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
          if (cs(e.key) || cs(e.value)) return true;
        }
        return false;
      default:
        return true;
    }
  }
  function nl(n, e, t) {
    if ((e == null ? void 0 : e.type) === "flow-collection") {
      const r = e.end[0];
      r.indent === n && (r.source === "]" || r.source === "}") && cs(e) && t(r, "BAD_INDENT", "Flow end indicator should be more indented than parent", true);
    }
  }
  function jd(n, e, t) {
    const { uniqueKeys: r } = n.options;
    if (r === false) return false;
    const i = typeof r == "function" ? r : (o, c) => o === c || $t(o) && $t(c) && o.value === c.value;
    return e.some((o) => i(o.key, t));
  }
  const eu = "All mapping items must start at the same column";
  function j0({ composeNode: n, composeEmptyNode: e }, t, r, i, o) {
    var _a2;
    const c = (o == null ? void 0 : o.nodeClass) ?? zn, d = new c(t.schema);
    t.atRoot && (t.atRoot = false);
    let h = r.offset, f = null;
    for (const b of r.items) {
      const { start: v, key: g, sep: S, value: T } = b, w = Ei(v, {
        indicator: "explicit-key-ind",
        next: g ?? (S == null ? void 0 : S[0]),
        offset: h,
        onError: i,
        parentIndent: r.indent,
        startOnNewline: true
      }), x = !w.found;
      if (x) {
        if (g && (g.type === "block-seq" ? i(h, "BLOCK_AS_IMPLICIT_KEY", "A block sequence may not be used as an implicit map key") : "indent" in g && g.indent !== r.indent && i(h, "BAD_INDENT", eu)), !w.anchor && !w.tag && !S) {
          f = w.end, w.comment && (d.comment ? d.comment += `
` + w.comment : d.comment = w.comment);
          continue;
        }
        (w.newlineAfterProp || cs(g)) && i(g ?? v[v.length - 1], "MULTILINE_IMPLICIT_KEY", "Implicit keys need to be on a single line");
      } else ((_a2 = w.found) == null ? void 0 : _a2.indent) !== r.indent && i(h, "BAD_INDENT", eu);
      t.atKey = true;
      const O = w.end, P = g ? n(t, g, w, i) : e(t, O, v, null, w, i);
      t.schema.compat && nl(r.indent, g, i), t.atKey = false, jd(t, d.items, P) && i(O, "DUPLICATE_KEY", "Map keys must be unique");
      const D = Ei(S ?? [], {
        indicator: "map-value-ind",
        next: T,
        offset: P.range[2],
        onError: i,
        parentIndent: r.indent,
        startOnNewline: !g || g.type === "block-scalar"
      });
      if (h = D.end, D.found) {
        x && ((T == null ? void 0 : T.type) === "block-map" && !D.hasNewline && i(h, "BLOCK_AS_IMPLICIT_KEY", "Nested mappings are not allowed in compact mappings"), t.options.strict && w.start < D.found.offset - 1024 && i(P.range, "KEY_OVER_1024_CHARS", "The : indicator must be at most 1024 chars after the start of an implicit block mapping key"));
        const _ = T ? n(t, T, D, i) : e(t, h, S, null, D, i);
        t.schema.compat && nl(r.indent, T, i), h = _.range[2];
        const M = new Tn(P, _);
        t.options.keepSourceTokens && (M.srcToken = b), d.items.push(M);
      } else {
        x && i(P.range, "MISSING_CHAR", "Implicit map keys need to be followed by map values"), D.comment && (P.comment ? P.comment += `
` + D.comment : P.comment = D.comment);
        const _ = new Tn(P);
        t.options.keepSourceTokens && (_.srcToken = b), d.items.push(_);
      }
    }
    return f && f < h && i(f, "IMPOSSIBLE", "Map comment with trailing content"), d.range = [
      r.offset,
      h,
      f ?? h
    ], d;
  }
  function X0({ composeNode: n, composeEmptyNode: e }, t, r, i, o) {
    const c = (o == null ? void 0 : o.nodeClass) ?? Jr, d = new c(t.schema);
    t.atRoot && (t.atRoot = false), t.atKey && (t.atKey = false);
    let h = r.offset, f = null;
    for (const { start: b, value: v } of r.items) {
      const g = Ei(b, {
        indicator: "seq-item-ind",
        next: v,
        offset: h,
        onError: i,
        parentIndent: r.indent,
        startOnNewline: true
      });
      if (!g.found) if (g.anchor || g.tag || v) (v == null ? void 0 : v.type) === "block-seq" ? i(g.end, "BAD_INDENT", "All sequence items must start at the same column") : i(h, "MISSING_CHAR", "Sequence item without - indicator");
      else {
        f = g.end, g.comment && (d.comment = g.comment);
        continue;
      }
      const S = v ? n(t, v, g, i) : e(t, g.end, b, null, g, i);
      t.schema.compat && nl(r.indent, v, i), h = S.range[2], d.items.push(S);
    }
    return d.range = [
      r.offset,
      h,
      f ?? h
    ], d;
  }
  function ws(n, e, t, r) {
    let i = "";
    if (n) {
      let o = false, c = "";
      for (const d of n) {
        const { source: h, type: f } = d;
        switch (f) {
          case "space":
            o = true;
            break;
          case "comment": {
            t && !o && r(d, "MISSING_CHAR", "Comments must be separated from other tokens by white space characters");
            const b = h.substring(1) || " ";
            i ? i += c + b : i = b, c = "";
            break;
          }
          case "newline":
            i && (c += h), o = true;
            break;
          default:
            r(d, "UNEXPECTED_TOKEN", `Unexpected ${f} at node end`);
        }
        e += h.length;
      }
    }
    return {
      comment: i,
      offset: e
    };
  }
  const ma = "Block collections are not allowed within flow collections", ga = (n) => n && (n.type === "block-map" || n.type === "block-seq");
  function G0({ composeNode: n, composeEmptyNode: e }, t, r, i, o) {
    var _a2;
    const c = r.start.source === "{", d = c ? "flow map" : "flow sequence", h = (o == null ? void 0 : o.nodeClass) ?? (c ? zn : Jr), f = new h(t.schema);
    f.flow = true;
    const b = t.atRoot;
    b && (t.atRoot = false), t.atKey && (t.atKey = false);
    let v = r.offset + r.start.source.length;
    for (let x = 0; x < r.items.length; ++x) {
      const O = r.items[x], { start: P, key: D, sep: _, value: M } = O, C = Ei(P, {
        flow: d,
        indicator: "explicit-key-ind",
        next: D ?? (_ == null ? void 0 : _[0]),
        offset: v,
        onError: i,
        parentIndent: r.indent,
        startOnNewline: false
      });
      if (!C.found) {
        if (!C.anchor && !C.tag && !_ && !M) {
          x === 0 && C.comma ? i(C.comma, "UNEXPECTED_TOKEN", `Unexpected , in ${d}`) : x < r.items.length - 1 && i(C.start, "UNEXPECTED_TOKEN", `Unexpected empty item in ${d}`), C.comment && (f.comment ? f.comment += `
` + C.comment : f.comment = C.comment), v = C.end;
          continue;
        }
        !c && t.options.strict && cs(D) && i(D, "MULTILINE_IMPLICIT_KEY", "Implicit keys of flow sequence pairs need to be on a single line");
      }
      if (x === 0) C.comma && i(C.comma, "UNEXPECTED_TOKEN", `Unexpected , in ${d}`);
      else if (C.comma || i(C.start, "MISSING_CHAR", `Missing , between ${d} items`), C.comment) {
        let H = "";
        e: for (const W of P) switch (W.type) {
          case "comma":
          case "space":
            break;
          case "comment":
            H = W.source.substring(1);
            break e;
          default:
            break e;
        }
        if (H) {
          let W = f.items[f.items.length - 1];
          Jt(W) && (W = W.value ?? W.key), W.comment ? W.comment += `
` + H : W.comment = H, C.comment = C.comment.substring(H.length + 1);
        }
      }
      if (!c && !_ && !C.found) {
        const H = M ? n(t, M, C, i) : e(t, C.end, _, null, C, i);
        f.items.push(H), v = H.range[2], ga(M) && i(H.range, "BLOCK_IN_FLOW", ma);
      } else {
        t.atKey = true;
        const H = C.end, W = D ? n(t, D, C, i) : e(t, H, P, null, C, i);
        ga(D) && i(W.range, "BLOCK_IN_FLOW", ma), t.atKey = false;
        const Z = Ei(_ ?? [], {
          flow: d,
          indicator: "map-value-ind",
          next: M,
          offset: W.range[2],
          onError: i,
          parentIndent: r.indent,
          startOnNewline: false
        });
        if (Z.found) {
          if (!c && !C.found && t.options.strict) {
            if (_) for (const we of _) {
              if (we === Z.found) break;
              if (we.type === "newline") {
                i(we, "MULTILINE_IMPLICIT_KEY", "Implicit keys of flow sequence pairs need to be on a single line");
                break;
              }
            }
            C.start < Z.found.offset - 1024 && i(Z.found, "KEY_OVER_1024_CHARS", "The : indicator must be at most 1024 chars after the start of an implicit flow sequence key");
          }
        } else M && ("source" in M && ((_a2 = M.source) == null ? void 0 : _a2[0]) === ":" ? i(M, "MISSING_CHAR", `Missing space after : in ${d}`) : i(Z.start, "MISSING_CHAR", `Missing , or : between ${d} items`));
        const le = M ? n(t, M, Z, i) : Z.found ? e(t, Z.end, _, null, Z, i) : null;
        le ? ga(M) && i(le.range, "BLOCK_IN_FLOW", ma) : Z.comment && (W.comment ? W.comment += `
` + Z.comment : W.comment = Z.comment);
        const _e = new Tn(W, le);
        if (t.options.keepSourceTokens && (_e.srcToken = O), c) {
          const we = f;
          jd(t, we.items, W) && i(H, "DUPLICATE_KEY", "Map keys must be unique"), we.items.push(_e);
        } else {
          const we = new zn(t.schema);
          we.flow = true, we.items.push(_e);
          const Se = (le ?? W).range;
          we.range = [
            W.range[0],
            Se[1],
            Se[2]
          ], f.items.push(we);
        }
        v = le ? le.range[2] : Z.end;
      }
    }
    const g = c ? "}" : "]", [S, ...T] = r.end;
    let w = v;
    if ((S == null ? void 0 : S.source) === g) w = S.offset + S.source.length;
    else {
      const x = d[0].toUpperCase() + d.substring(1), O = b ? `${x} must end with a ${g}` : `${x} in block collection must be sufficiently indented and end with a ${g}`;
      i(v, b ? "MISSING_CHAR" : "BAD_INDENT", O), S && S.source.length !== 1 && T.unshift(S);
    }
    if (T.length > 0) {
      const x = ws(T, w, t.options.strict, i);
      x.comment && (f.comment ? f.comment += `
` + x.comment : f.comment = x.comment), f.range = [
        r.offset,
        w,
        x.offset
      ];
    } else f.range = [
      r.offset,
      w,
      w
    ];
    return f;
  }
  function va(n, e, t, r, i, o) {
    const c = t.type === "block-map" ? j0(n, e, t, r, o) : t.type === "block-seq" ? X0(n, e, t, r, o) : G0(n, e, t, r, o), d = c.constructor;
    return i === "!" || i === d.tagName ? (c.tag = d.tagName, c) : (i && (c.tag = i), c);
  }
  function K0(n, e, t, r, i) {
    var _a2;
    const o = r.tag, c = o ? e.directives.tagName(o.source, (g) => i(o, "TAG_RESOLVE_FAILED", g)) : null;
    if (t.type === "block-seq") {
      const { anchor: g, newlineAfterProp: S } = r, T = g && o ? g.offset > o.offset ? g : o : g ?? o;
      T && (!S || S.offset < T.offset) && i(T, "MISSING_CHAR", "Missing newline after block sequence props");
    }
    const d = t.type === "block-map" ? "map" : t.type === "block-seq" ? "seq" : t.start.source === "{" ? "map" : "seq";
    if (!o || !c || c === "!" || c === zn.tagName && d === "map" || c === Jr.tagName && d === "seq") return va(n, e, t, i, c);
    let h = e.schema.tags.find((g) => g.tag === c && g.collection === d);
    if (!h) {
      const g = e.schema.knownTags[c];
      if ((g == null ? void 0 : g.collection) === d) e.schema.tags.push(Object.assign({}, g, {
        default: false
      })), h = g;
      else return g ? i(o, "BAD_COLLECTION_TYPE", `${g.tag} used for ${d} collection, but expects ${g.collection ?? "scalar"}`, true) : i(o, "TAG_RESOLVE_FAILED", `Unresolved tag: ${c}`, true), va(n, e, t, i, c);
    }
    const f = va(n, e, t, i, c, h), b = ((_a2 = h.resolve) == null ? void 0 : _a2.call(h, f, (g) => i(o, "TAG_RESOLVE_FAILED", g), e.options)) ?? f, v = Kt(b) ? b : new Ze(b);
    return v.range = f.range, v.tag = c, (h == null ? void 0 : h.format) && (v.format = h.format), v;
  }
  function J0(n, e, t) {
    const r = e.offset, i = Z0(e, n.options.strict, t);
    if (!i) return {
      value: "",
      type: null,
      comment: "",
      range: [
        r,
        r,
        r
      ]
    };
    const o = i.mode === ">" ? Ze.BLOCK_FOLDED : Ze.BLOCK_LITERAL, c = e.source ? Q0(e.source) : [];
    let d = c.length;
    for (let w = c.length - 1; w >= 0; --w) {
      const x = c[w][1];
      if (x === "" || x === "\r") d = w;
      else break;
    }
    if (d === 0) {
      const w = i.chomp === "+" && c.length > 0 ? `
`.repeat(Math.max(1, c.length - 1)) : "";
      let x = r + i.length;
      return e.source && (x += e.source.length), {
        value: w,
        type: o,
        comment: i.comment,
        range: [
          r,
          x,
          x
        ]
      };
    }
    let h = e.indent + i.indent, f = e.offset + i.length, b = 0;
    for (let w = 0; w < d; ++w) {
      const [x, O] = c[w];
      if (O === "" || O === "\r") i.indent === 0 && x.length > h && (h = x.length);
      else {
        x.length < h && t(f + x.length, "MISSING_CHAR", "Block scalars with more-indented leading empty lines must use an explicit indentation indicator"), i.indent === 0 && (h = x.length), b = w, h === 0 && !n.atRoot && t(f, "BAD_INDENT", "Block scalar values in collections must be indented");
        break;
      }
      f += x.length + O.length + 1;
    }
    for (let w = c.length - 1; w >= d; --w) c[w][0].length > h && (d = w + 1);
    let v = "", g = "", S = false;
    for (let w = 0; w < b; ++w) v += c[w][0].slice(h) + `
`;
    for (let w = b; w < d; ++w) {
      let [x, O] = c[w];
      f += x.length + O.length + 1;
      const P = O[O.length - 1] === "\r";
      if (P && (O = O.slice(0, -1)), O && x.length < h) {
        const _ = `Block scalar lines must not be less indented than their ${i.indent ? "explicit indentation indicator" : "first line"}`;
        t(f - O.length - (P ? 2 : 1), "BAD_INDENT", _), x = "";
      }
      o === Ze.BLOCK_LITERAL ? (v += g + x.slice(h) + O, g = `
`) : x.length > h || O[0] === "	" ? (g === " " ? g = `
` : !S && g === `
` && (g = `

`), v += g + x.slice(h) + O, g = `
`, S = true) : O === "" ? g === `
` ? v += `
` : g = `
` : (v += g + O, g = " ", S = false);
    }
    switch (i.chomp) {
      case "-":
        break;
      case "+":
        for (let w = d; w < c.length; ++w) v += `
` + c[w][0].slice(h);
        v[v.length - 1] !== `
` && (v += `
`);
        break;
      default:
        v += `
`;
    }
    const T = r + i.length + e.source.length;
    return {
      value: v,
      type: o,
      comment: i.comment,
      range: [
        r,
        T,
        T
      ]
    };
  }
  function Z0({ offset: n, props: e }, t, r) {
    if (e[0].type !== "block-scalar-header") return r(e[0], "IMPOSSIBLE", "Block scalar header not found"), null;
    const { source: i } = e[0], o = i[0];
    let c = 0, d = "", h = -1;
    for (let g = 1; g < i.length; ++g) {
      const S = i[g];
      if (!d && (S === "-" || S === "+")) d = S;
      else {
        const T = Number(S);
        !c && T ? c = T : h === -1 && (h = n + g);
      }
    }
    h !== -1 && r(h, "UNEXPECTED_TOKEN", `Block scalar header includes extra characters: ${i}`);
    let f = false, b = "", v = i.length;
    for (let g = 1; g < e.length; ++g) {
      const S = e[g];
      switch (S.type) {
        case "space":
          f = true;
        case "newline":
          v += S.source.length;
          break;
        case "comment":
          t && !f && r(S, "MISSING_CHAR", "Comments must be separated from other tokens by white space characters"), v += S.source.length, b = S.source.substring(1);
          break;
        case "error":
          r(S, "UNEXPECTED_TOKEN", S.message), v += S.source.length;
          break;
        default: {
          const T = `Unexpected token in block scalar header: ${S.type}`;
          r(S, "UNEXPECTED_TOKEN", T);
          const w = S.source;
          w && typeof w == "string" && (v += w.length);
        }
      }
    }
    return {
      mode: o,
      indent: c,
      chomp: d,
      comment: b,
      length: v
    };
  }
  function Q0(n) {
    const e = n.split(/\n( *)/), t = e[0], r = t.match(/^( *)/), o = [
      (r == null ? void 0 : r[1]) ? [
        r[1],
        t.slice(r[1].length)
      ] : [
        "",
        t
      ]
    ];
    for (let c = 1; c < e.length; c += 2) o.push([
      e[c],
      e[c + 1]
    ]);
    return o;
  }
  function ew(n, e, t) {
    const { offset: r, type: i, source: o, end: c } = n;
    let d, h;
    const f = (g, S, T) => t(r + g, S, T);
    switch (i) {
      case "scalar":
        d = Ze.PLAIN, h = tw(o, f);
        break;
      case "single-quoted-scalar":
        d = Ze.QUOTE_SINGLE, h = nw(o, f);
        break;
      case "double-quoted-scalar":
        d = Ze.QUOTE_DOUBLE, h = rw(o, f);
        break;
      default:
        return t(n, "UNEXPECTED_TOKEN", `Expected a flow scalar value, but found: ${i}`), {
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
    const b = r + o.length, v = ws(c, b, e, t);
    return {
      value: h,
      type: d,
      comment: v.comment,
      range: [
        r,
        b,
        v.offset
      ]
    };
  }
  function tw(n, e) {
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
    return t && e(0, "BAD_SCALAR_START", `Plain value cannot start with ${t}`), Xd(n);
  }
  function nw(n, e) {
    return (n[n.length - 1] !== "'" || n.length === 1) && e(n.length, "MISSING_CHAR", "Missing closing 'quote"), Xd(n.slice(1, -1)).replace(/''/g, "'");
  }
  function Xd(n) {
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
    let i = r[1], o = " ", c = e.lastIndex;
    for (t.lastIndex = c; r = t.exec(n); ) r[1] === "" ? o === `
` ? i += o : o = `
` : (i += o + r[1], o = " "), c = t.lastIndex;
    const d = /[ \t]*(.*)/sy;
    return d.lastIndex = c, r = d.exec(n), i + o + ((r == null ? void 0 : r[1]) ?? "");
  }
  function rw(n, e) {
    let t = "";
    for (let r = 1; r < n.length - 1; ++r) {
      const i = n[r];
      if (!(i === "\r" && n[r + 1] === `
`)) if (i === `
`) {
        const { fold: o, offset: c } = iw(n, r);
        t += o, r = c;
      } else if (i === "\\") {
        let o = n[++r];
        const c = sw[o];
        if (c) t += c;
        else if (o === `
`) for (o = n[r + 1]; o === " " || o === "	"; ) o = n[++r + 1];
        else if (o === "\r" && n[r + 1] === `
`) for (o = n[++r + 1]; o === " " || o === "	"; ) o = n[++r + 1];
        else if (o === "x" || o === "u" || o === "U") {
          const d = o === "x" ? 2 : o === "u" ? 4 : 8;
          t += ow(n, r + 1, d, e), r += d;
        } else {
          const d = n.substr(r - 1, 2);
          e(r - 1, "BAD_DQ_ESCAPE", `Invalid escape sequence ${d}`), t += d;
        }
      } else if (i === " " || i === "	") {
        const o = r;
        let c = n[r + 1];
        for (; c === " " || c === "	"; ) c = n[++r + 1];
        c !== `
` && !(c === "\r" && n[r + 2] === `
`) && (t += r > o ? n.slice(o, r + 1) : i);
      } else t += i;
    }
    return (n[n.length - 1] !== '"' || n.length === 1) && e(n.length, "MISSING_CHAR", 'Missing closing "quote'), t;
  }
  function iw(n, e) {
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
  const sw = {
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
  function ow(n, e, t, r) {
    const i = n.substr(e, t), c = i.length === t && /^[0-9a-fA-F]+$/.test(i) ? parseInt(i, 16) : NaN;
    try {
      return String.fromCodePoint(c);
    } catch {
      const d = n.substr(e - 2, t + 2);
      return r(e - 2, "BAD_DQ_ESCAPE", `Invalid escape sequence ${d}`), d;
    }
  }
  function Gd(n, e, t, r) {
    const { value: i, type: o, comment: c, range: d } = e.type === "block-scalar" ? J0(n, e, r) : ew(e, n.options.strict, r), h = t ? n.directives.tagName(t.source, (v) => r(t, "TAG_RESOLVE_FAILED", v)) : null;
    let f;
    n.options.stringKeys && n.atKey ? f = n.schema[or] : h ? f = aw(n.schema, i, h, t, r) : e.type === "scalar" ? f = lw(n, i, e, r) : f = n.schema[or];
    let b;
    try {
      const v = f.resolve(i, (g) => r(t ?? e, "TAG_RESOLVE_FAILED", g), n.options);
      b = $t(v) ? v : new Ze(v);
    } catch (v) {
      const g = v instanceof Error ? v.message : String(v);
      r(t ?? e, "TAG_RESOLVE_FAILED", g), b = new Ze(i);
    }
    return b.range = d, b.source = i, o && (b.type = o), h && (b.tag = h), f.format && (b.format = f.format), c && (b.comment = c), b;
  }
  function aw(n, e, t, r, i) {
    var _a2;
    if (t === "!") return n[or];
    const o = [];
    for (const d of n.tags) if (!d.collection && d.tag === t) if (d.default && d.test) o.push(d);
    else return d;
    for (const d of o) if ((_a2 = d.test) == null ? void 0 : _a2.test(e)) return d;
    const c = n.knownTags[t];
    return c && !c.collection ? (n.tags.push(Object.assign({}, c, {
      default: false,
      test: void 0
    })), c) : (i(r, "TAG_RESOLVE_FAILED", `Unresolved tag: ${t}`, t !== "tag:yaml.org,2002:str"), n[or]);
  }
  function lw({ atKey: n, directives: e, schema: t }, r, i, o) {
    const c = t.tags.find((d) => {
      var _a2;
      return (d.default === true || n && d.default === "key") && ((_a2 = d.test) == null ? void 0 : _a2.test(r));
    }) || t[or];
    if (t.compat) {
      const d = t.compat.find((h) => {
        var _a2;
        return h.default && ((_a2 = h.test) == null ? void 0 : _a2.test(r));
      }) ?? t[or];
      if (c.tag !== d.tag) {
        const h = e.tagString(c.tag), f = e.tagString(d.tag), b = `Value may be parsed as either ${h} or ${f}`;
        o(i, "TAG_RESOLVE_FAILED", b, true);
      }
    }
    return c;
  }
  function cw(n, e, t) {
    if (e) {
      t ?? (t = e.length);
      for (let r = t - 1; r >= 0; --r) {
        let i = e[r];
        switch (i.type) {
          case "space":
          case "comment":
          case "newline":
            n -= i.source.length;
            continue;
        }
        for (i = e[++r]; (i == null ? void 0 : i.type) === "space"; ) n += i.source.length, i = e[++r];
        break;
      }
    }
    return n;
  }
  const uw = {
    composeNode: Kd,
    composeEmptyNode: Vl
  };
  function Kd(n, e, t, r) {
    const i = n.atKey, { spaceBefore: o, comment: c, anchor: d, tag: h } = t;
    let f, b = true;
    switch (e.type) {
      case "alias":
        f = dw(n, e, r), (d || h) && r(e, "ALIAS_PROPS", "An alias node must not specify any properties");
        break;
      case "scalar":
      case "single-quoted-scalar":
      case "double-quoted-scalar":
      case "block-scalar":
        f = Gd(n, e, h, r), d && (f.anchor = d.source.substring(1));
        break;
      case "block-map":
      case "block-seq":
      case "flow-collection":
        try {
          f = K0(uw, n, e, t, r), d && (f.anchor = d.source.substring(1));
        } catch (v) {
          const g = v instanceof Error ? v.message : String(v);
          r(e, "RESOURCE_EXHAUSTION", g);
        }
        break;
      default: {
        const v = e.type === "error" ? e.message : `Unsupported token (type: ${e.type})`;
        r(e, "UNEXPECTED_TOKEN", v), b = false;
      }
    }
    return f ?? (f = Vl(n, e.offset, void 0, null, t, r)), d && f.anchor === "" && r(d, "BAD_ALIAS", "Anchor cannot be an empty string"), i && n.options.stringKeys && (!$t(f) || typeof f.value != "string" || f.tag && f.tag !== "tag:yaml.org,2002:str") && r(h ?? e, "NON_STRING_KEY", "With stringKeys, all keys must be strings"), o && (f.spaceBefore = true), c && (e.type === "scalar" && e.source === "" ? f.comment = c : f.commentBefore = c), n.options.keepSourceTokens && b && (f.srcToken = e), f;
  }
  function Vl(n, e, t, r, { spaceBefore: i, comment: o, anchor: c, tag: d, end: h }, f) {
    const b = {
      type: "scalar",
      offset: cw(e, t, r),
      indent: -1,
      source: ""
    }, v = Gd(n, b, d, f);
    return c && (v.anchor = c.source.substring(1), v.anchor === "" && f(c, "BAD_ALIAS", "Anchor cannot be an empty string")), i && (v.spaceBefore = true), o && (v.comment = o, v.range[2] = h), v;
  }
  function dw({ options: n }, { offset: e, source: t, end: r }, i) {
    const o = new Rl(t.substring(1));
    o.source === "" && i(e, "BAD_ALIAS", "Alias cannot be an empty string"), o.source.endsWith(":") && i(e + t.length - 1, "BAD_ALIAS", "Alias ending in : is ambiguous", true);
    const c = e + t.length, d = ws(r, c, n.strict, i);
    return o.range = [
      e,
      c,
      d.offset
    ], d.comment && (o.comment = d.comment), o;
  }
  function fw(n, e, { offset: t, start: r, value: i, end: o }, c) {
    const d = Object.assign({
      _directives: e
    }, n), h = new ys(void 0, d), f = {
      atKey: false,
      atRoot: true,
      directives: h.directives,
      options: h.options,
      schema: h.schema
    }, b = Ei(r, {
      indicator: "doc-start",
      next: i ?? (o == null ? void 0 : o[0]),
      offset: t,
      onError: c,
      parentIndent: 0,
      startOnNewline: true
    });
    b.found && (h.directives.docStart = true, i && (i.type === "block-map" || i.type === "block-seq") && !b.hasNewline && c(b.end, "MISSING_CHAR", "Block collection cannot start on same line with directives-end marker")), h.contents = i ? Kd(f, i, b, c) : Vl(f, b.end, r, null, b, c);
    const v = h.contents.range[2], g = ws(o, v, false, c);
    return g.comment && (h.comment = g.comment), h.range = [
      t,
      v,
      g.offset
    ], h;
  }
  function Wi(n) {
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
  function tu(n) {
    var _a2;
    let e = "", t = false, r = false;
    for (let i = 0; i < n.length; ++i) {
      const o = n[i];
      switch (o[0]) {
        case "#":
          e += (e === "" ? "" : r ? `

` : `
`) + (o.substring(1) || " "), t = true, r = false;
          break;
        case "%":
          ((_a2 = n[i + 1]) == null ? void 0 : _a2[0]) !== "#" && (i += 1), t = false;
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
  class hw {
    constructor(e = {}) {
      this.doc = null, this.atDirectives = false, this.prelude = [], this.errors = [], this.warnings = [], this.onError = (t, r, i, o) => {
        const c = Wi(t);
        o ? this.warnings.push(new q0(c, r, i)) : this.errors.push(new qi(c, r, i));
      }, this.directives = new xn({
        version: e.version || "1.2"
      }), this.options = e;
    }
    decorate(e, t) {
      const { comment: r, afterEmptyLine: i } = tu(this.prelude);
      if (r) {
        const o = e.contents;
        if (t) e.comment = e.comment ? `${e.comment}
${r}` : r;
        else if (i || e.directives.docStart || !o) e.commentBefore = r;
        else if (Xt(o) && !o.flow && o.items.length > 0) {
          let c = o.items[0];
          Jt(c) && (c = c.key);
          const d = c.commentBefore;
          c.commentBefore = d ? `${r}
${d}` : r;
        } else {
          const c = o.commentBefore;
          o.commentBefore = c ? `${r}
${c}` : r;
        }
      }
      t ? (Array.prototype.push.apply(e.errors, this.errors), Array.prototype.push.apply(e.warnings, this.warnings)) : (e.errors = this.errors, e.warnings = this.warnings), this.prelude = [], this.errors = [], this.warnings = [];
    }
    streamInfo() {
      return {
        comment: tu(this.prelude).comment,
        directives: this.directives,
        errors: this.errors,
        warnings: this.warnings
      };
    }
    *compose(e, t = false, r = -1) {
      for (const i of e) yield* this.next(i);
      yield* this.end(t, r);
    }
    *next(e) {
      switch (e.type) {
        case "directive":
          this.directives.add(e.source, (t, r, i) => {
            const o = Wi(e);
            o[0] += t, this.onError(o, "BAD_DIRECTIVE", r, i);
          }), this.prelude.push(e.source), this.atDirectives = true;
          break;
        case "document": {
          const t = fw(this.options, this.directives, e, this.onError);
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
          const t = e.source ? `${e.message}: ${JSON.stringify(e.source)}` : e.message, r = new qi(Wi(e), "UNEXPECTED_TOKEN", t);
          this.atDirectives || !this.doc ? this.errors.push(r) : this.doc.errors.push(r);
          break;
        }
        case "doc-end": {
          if (!this.doc) {
            const r = "Unexpected doc-end without preceding document";
            this.errors.push(new qi(Wi(e), "UNEXPECTED_TOKEN", r));
            break;
          }
          this.doc.directives.docEnd = true;
          const t = ws(e.end, e.offset + e.source.length, this.doc.options.strict, this.onError);
          if (this.decorate(this.doc, true), t.comment) {
            const r = this.doc.comment;
            this.doc.comment = r ? `${r}
${t.comment}` : t.comment;
          }
          this.doc.range[2] = t.offset;
          break;
        }
        default:
          this.errors.push(new qi(Wi(e), "UNEXPECTED_TOKEN", `Unsupported token ${e.type}`));
      }
    }
    *end(e = false, t = -1) {
      if (this.doc) this.decorate(this.doc, true), yield this.doc, this.doc = null;
      else if (e) {
        const r = Object.assign({
          _directives: this.directives
        }, this.options), i = new ys(void 0, r);
        this.atDirectives && this.onError(t, "MISSING_CHAR", "Missing directives-end indicator line"), i.range = [
          0,
          t,
          t
        ], this.decorate(i, false), yield i;
      }
    }
  }
  const Jd = "\uFEFF", Zd = "", Qd = "", rl = "";
  function pw(n) {
    switch (n) {
      case Jd:
        return "byte-order-mark";
      case Zd:
        return "doc-mode";
      case Qd:
        return "flow-error-end";
      case rl:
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
  function Gn(n) {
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
  const nu = new Set("0123456789ABCDEFabcdef"), mw = new Set("0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz-#;/?:@&=+$_.!~*'()"), Ws = new Set(",[]{}"), gw = new Set(` ,[]{}
\r	`), ya = (n) => !n || gw.has(n);
  class vw {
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
          const i = this.buffer[r + e + 1];
          if (i === `
` || !i && !this.atEnd) return e + r + 1;
        }
        return t === `
` || r >= this.indentNext || !t && !this.atEnd ? e + r : -1;
      }
      if (t === "-" || t === ".") {
        const r = this.buffer.substr(e, 3);
        if ((r === "---" || r === "...") && Gn(this.buffer[e + 3])) return -1;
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
      if (e[0] === Jd && (yield* this.pushCount(1), e = e.substring(1)), e[0] === "%") {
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
        const i = (yield* this.pushCount(t)) + (yield* this.pushSpaces(true));
        return yield* this.pushCount(e.length - i), this.pushNewline(), "stream";
      }
      if (this.atLineEnd()) {
        const t = yield* this.pushSpaces(true);
        return yield* this.pushCount(e.length - t), yield* this.pushNewline(), "stream";
      }
      return yield Zd, yield* this.parseLineStart();
    }
    *parseLineStart() {
      const e = this.charAt(0);
      if (!e && !this.atEnd) return this.setNext("line-start");
      if (e === "-" || e === ".") {
        if (!this.atEnd && !this.hasChars(4)) return this.setNext("line-start");
        const t = this.peek(3);
        if ((t === "---" || t === "...") && Gn(this.charAt(3))) return yield* this.pushCount(3), this.indentValue = 0, this.indentNext = 0, t === "---" ? "doc" : "stream";
      }
      return this.indentValue = yield* this.pushSpaces(false), this.indentNext > this.indentValue && !Gn(this.charAt(1)) && (this.indentNext = this.indentValue), yield* this.parseBlockStart();
    }
    *parseBlockStart() {
      const [e, t] = this.peek(2);
      if (!t && !this.atEnd) return this.setNext("block-start");
      if ((e === "-" || e === "?" || e === ":") && Gn(t)) {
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
          return yield* this.pushUntil(ya), "doc";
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
      const i = this.getLine();
      if (i === null) return this.setNext("flow");
      if ((r !== -1 && r < this.indentNext && i[0] !== "#" || r === 0 && (i.startsWith("---") || i.startsWith("...")) && Gn(i[3])) && !(r === this.indentNext - 1 && this.flowLevel === 1 && (i[0] === "]" || i[0] === "}"))) return this.flowLevel = 0, yield Qd, yield* this.parseLineStart();
      let o = 0;
      for (; i[o] === ","; ) o += yield* this.pushCount(1), o += yield* this.pushSpaces(true), this.flowKey = false;
      switch (o += yield* this.pushIndicators(), i[o]) {
        case void 0:
          return "flow";
        case "#":
          return yield* this.pushCount(i.length - o), "flow";
        case "{":
        case "[":
          return yield* this.pushCount(1), this.flowKey = false, this.flowLevel += 1, "flow";
        case "}":
        case "]":
          return yield* this.pushCount(1), this.flowKey = true, this.flowLevel -= 1, this.flowLevel ? "flow" : "doc";
        case "*":
          return yield* this.pushUntil(ya), "flow";
        case '"':
        case "'":
          return this.flowKey = true, yield* this.parseQuotedScalar();
        case ":": {
          const c = this.charAt(1);
          if (this.flowKey || Gn(c) || c === ",") return this.flowKey = false, yield* this.pushCount(1), yield* this.pushSpaces(true), "flow";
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
      let i = r.indexOf(`
`, this.pos);
      if (i !== -1) {
        for (; i !== -1; ) {
          const o = this.continueScalar(i + 1);
          if (o === -1) break;
          i = r.indexOf(`
`, o);
        }
        i !== -1 && (t = i - (r[i - 1] === "\r" ? 2 : 1));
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
      return yield* this.pushUntil((t) => Gn(t) || t === "#");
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
          const c = this.buffer[o + 1];
          if (!c && !this.atEnd) return this.setNext("block-scalar");
          if (c === `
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
      let i = e + 1;
      for (r = this.buffer[i]; r === " "; ) r = this.buffer[++i];
      if (r === "	") {
        for (; r === "	" || r === " " || r === "\r" || r === `
`; ) r = this.buffer[++i];
        e = i - 1;
      } else if (!this.blockScalarKeep) do {
        let o = e - 1, c = this.buffer[o];
        c === "\r" && (c = this.buffer[--o]);
        const d = o;
        for (; c === " "; ) c = this.buffer[--o];
        if (c === `
` && o >= this.pos && o + 1 + t > d) e = o;
        else break;
      } while (true);
      return yield rl, yield* this.pushToIndex(e + 1, true), yield* this.parseLineStart();
    }
    *parsePlainScalar() {
      const e = this.flowLevel > 0;
      let t = this.pos - 1, r = this.pos - 1, i;
      for (; i = this.buffer[++r]; ) if (i === ":") {
        const o = this.buffer[r + 1];
        if (Gn(o) || e && Ws.has(o)) break;
        t = r;
      } else if (Gn(i)) {
        let o = this.buffer[r + 1];
        if (i === "\r" && (o === `
` ? (r += 1, i = `
`, o = this.buffer[r + 1]) : t = r), o === "#" || e && Ws.has(o)) break;
        if (i === `
`) {
          const c = this.continueScalar(r + 1);
          if (c === -1) break;
          r = Math.max(r, c - 2);
        }
      } else {
        if (e && Ws.has(i)) break;
        t = r;
      }
      return !i && !this.atEnd ? this.setNext("plain-scalar") : (yield rl, yield* this.pushToIndex(t + 1, true), e ? "flow" : "doc");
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
          return (yield* this.pushUntil(ya)) + (yield* this.pushSpaces(true)) + (yield* this.pushIndicators());
        case "-":
        case "?":
        case ":": {
          const e = this.flowLevel > 0, t = this.charAt(1);
          if (Gn(t) || e && Ws.has(t)) return e ? this.flowKey && (this.flowKey = false) : this.indentNext = this.indentValue + 1, (yield* this.pushCount(1)) + (yield* this.pushSpaces(true)) + (yield* this.pushIndicators());
        }
      }
      return 0;
    }
    *pushTag() {
      if (this.charAt(1) === "<") {
        let e = this.pos + 2, t = this.buffer[e];
        for (; !Gn(t) && t !== ">"; ) t = this.buffer[++e];
        return yield* this.pushToIndex(t === ">" ? e + 1 : e, false);
      } else {
        let e = this.pos + 1, t = this.buffer[e];
        for (; t; ) if (mw.has(t)) t = this.buffer[++e];
        else if (t === "%" && nu.has(this.buffer[e + 1]) && nu.has(this.buffer[e + 2])) t = this.buffer[e += 3];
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
      const i = t - this.pos;
      return i > 0 && (yield this.buffer.substr(this.pos, i), this.pos = t), i;
    }
    *pushUntil(e) {
      let t = this.pos, r = this.buffer[t];
      for (; !e(r); ) r = this.buffer[++t];
      return yield* this.pushToIndex(t, false);
    }
  }
  class yw {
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
        const i = this.lineStarts[t - 1];
        return {
          line: t,
          col: e - i + 1
        };
      };
    }
  }
  function Pr(n, e) {
    for (let t = 0; t < n.length; ++t) if (n[t].type === e) return true;
    return false;
  }
  function ru(n) {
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
  function ef(n) {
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
  function zs(n) {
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
  function li(n) {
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
  function iu(n) {
    if (n.start.type === "flow-seq-start") for (const e of n.items) e.sep && !e.value && !Pr(e.start, "explicit-key-ind") && !Pr(e.sep, "map-value-ind") && (e.key && (e.value = e.key), delete e.key, ef(e.value) ? e.value.end ? Array.prototype.push.apply(e.value.end, e.sep) : e.value.end = e.sep : Array.prototype.push.apply(e.start, e.sep), delete e.sep);
  }
  class ww {
    constructor(e) {
      this.atNewLine = true, this.atScalar = false, this.indent = 0, this.offset = 0, this.onKeyLine = false, this.stack = [], this.source = "", this.type = "", this.lexer = new vw(), this.onNewLine = e;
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
      const t = pw(e);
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
        switch (t.type === "block-scalar" ? t.indent = "indent" in r ? r.indent : 0 : t.type === "flow-collection" && r.type === "document" && (t.indent = 0), t.type === "flow-collection" && iu(t), r.type) {
          case "document":
            r.value = t;
            break;
          case "block-scalar":
            r.props.push(t);
            break;
          case "block-map": {
            const i = r.items[r.items.length - 1];
            if (i.value) {
              r.items.push({
                start: [],
                key: t,
                sep: []
              }), this.onKeyLine = true;
              return;
            } else if (i.sep) i.value = t;
            else {
              Object.assign(i, {
                key: t,
                sep: []
              }), this.onKeyLine = !i.explicitKey;
              return;
            }
            break;
          }
          case "block-seq": {
            const i = r.items[r.items.length - 1];
            i.value ? r.items.push({
              start: [],
              value: t
            }) : i.value = t;
            break;
          }
          case "flow-collection": {
            const i = r.items[r.items.length - 1];
            !i || i.value ? r.items.push({
              start: [],
              key: t,
              sep: []
            }) : i.sep ? i.value = t : Object.assign(i, {
              key: t,
              sep: []
            });
            return;
          }
          default:
            yield* this.pop(), yield* this.pop(t);
        }
        if ((r.type === "document" || r.type === "block-map" || r.type === "block-seq") && (t.type === "block-map" || t.type === "block-seq")) {
          const i = t.items[t.items.length - 1];
          i && !i.sep && !i.value && i.start.length > 0 && ru(i.start) === -1 && (t.indent === 0 || i.start.every((o) => o.type !== "comment" || o.indent < t.indent)) && (r.type === "document" ? r.end = i.start : r.items.push({
            start: i.start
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
          ru(e.start) !== -1 ? (yield* this.pop(), yield* this.step()) : e.start.push(this.sourceToken);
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
        const t = zs(this.peek(2)), r = li(t);
        let i;
        e.end ? (i = e.end, i.push(this.sourceToken), delete e.end) : i = [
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
              sep: i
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
              const i = (_c2 = (_b2 = e.items[e.items.length - 2]) == null ? void 0 : _b2.value) == null ? void 0 : _c2.end;
              if (Array.isArray(i)) {
                Array.prototype.push.apply(i, t.start), i.push(this.sourceToken), e.items.pop();
                return;
              }
            }
            t.start.push(this.sourceToken);
          }
          return;
      }
      if (this.indent >= e.indent) {
        const r = !this.onKeyLine && this.indent === e.indent, i = r && (t.sep || t.explicitKey) && this.type !== "seq-item-ind";
        let o = [];
        if (i && t.sep && !t.value) {
          const c = [];
          for (let d = 0; d < t.sep.length; ++d) {
            const h = t.sep[d];
            switch (h.type) {
              case "newline":
                c.push(d);
                break;
              case "space":
                break;
              case "comment":
                h.indent > e.indent && (c.length = 0);
                break;
              default:
                c.length = 0;
            }
          }
          c.length >= 2 && (o = t.sep.splice(c[1]));
        }
        switch (this.type) {
          case "anchor":
          case "tag":
            i || t.value ? (o.push(this.sourceToken), e.items.push({
              start: o
            }), this.onKeyLine = true) : t.sep ? t.sep.push(this.sourceToken) : t.start.push(this.sourceToken);
            return;
          case "explicit-key-ind":
            !t.sep && !t.explicitKey ? (t.start.push(this.sourceToken), t.explicitKey = true) : i || t.value ? (o.push(this.sourceToken), e.items.push({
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
            else if (Pr(t.sep, "map-value-ind")) this.stack.push({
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
            else if (ef(t.key) && !Pr(t.sep, "newline")) {
              const c = li(t.start), d = t.key, h = t.sep;
              h.push(this.sourceToken), delete t.key, delete t.sep, this.stack.push({
                type: "block-map",
                offset: this.offset,
                indent: this.indent,
                items: [
                  {
                    start: c,
                    key: d,
                    sep: h
                  }
                ]
              });
            } else o.length > 0 ? t.sep = t.sep.concat(o, this.sourceToken) : t.sep.push(this.sourceToken);
            else if (Pr(t.start, "newline")) Object.assign(t, {
              key: null,
              sep: [
                this.sourceToken
              ]
            });
            else {
              const c = li(t.start);
              this.stack.push({
                type: "block-map",
                offset: this.offset,
                indent: this.indent,
                items: [
                  {
                    start: c,
                    key: null,
                    sep: [
                      this.sourceToken
                    ]
                  }
                ]
              });
            }
            else t.sep ? t.value || i ? e.items.push({
              start: o,
              key: null,
              sep: [
                this.sourceToken
              ]
            }) : Pr(t.sep, "map-value-ind") ? this.stack.push({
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
            const c = this.flowScalar(this.type);
            i || t.value ? (e.items.push({
              start: o,
              key: c,
              sep: []
            }), this.onKeyLine = true) : t.sep ? this.stack.push(c) : (Object.assign(t, {
              key: c,
              sep: []
            }), this.onKeyLine = true);
            return;
          }
          default: {
            const c = this.startBlockValue(e);
            if (c) {
              if (c.type === "block-seq") {
                if (!t.explicitKey && t.sep && !Pr(t.sep, "newline")) {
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
              this.stack.push(c);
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
              const i = (_c2 = (_b2 = e.items[e.items.length - 2]) == null ? void 0 : _b2.value) == null ? void 0 : _c2.end;
              if (Array.isArray(i)) {
                Array.prototype.push.apply(i, t.start), i.push(this.sourceToken), e.items.pop();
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
          t.value || Pr(t.start, "seq-item-ind") ? e.items.push({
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
            const i = this.flowScalar(this.type);
            !t || t.value ? e.items.push({
              start: [],
              key: i,
              sep: []
            }) : t.sep ? this.stack.push(i) : Object.assign(t, {
              key: i,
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
          const i = zs(r), o = li(i);
          iu(e);
          const c = e.end.splice(1, e.end.length);
          c.push(this.sourceToken);
          const d = {
            type: "block-map",
            offset: e.offset,
            indent: e.indent,
            items: [
              {
                start: o,
                key: e,
                sep: c
              }
            ]
          };
          this.onKeyLine = true, this.stack[this.stack.length - 1] = d;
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
          const t = zs(e), r = li(t);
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
          const t = zs(e), r = li(t);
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
  function bw(n) {
    const e = n.prettyErrors !== false;
    return {
      lineCounter: n.lineCounter || e && new yw() || null,
      prettyErrors: e
    };
  }
  function _w(n, e = {}) {
    const { lineCounter: t, prettyErrors: r } = bw(e), i = new ww(t == null ? void 0 : t.addNewLine), o = new hw(e);
    let c = null;
    for (const d of o.compose(i.parse(n), true, n.length)) if (!c) c = d;
    else if (c.options.logLevel !== "silent") {
      c.errors.push(new qi(d.range.slice(0, 2), "MULTIPLE_DOCS", "Source contains multiple documents; please use YAML.parseAllDocuments()"));
      break;
    }
    return r && t && (c.errors.forEach(Qc(n, t)), c.warnings.forEach(Qc(n, t))), c;
  }
  function _i(n, e, t) {
    let r;
    const i = _w(n, t);
    if (!i) return null;
    if (i.warnings.forEach((o) => Ed(i.options.logLevel, o)), i.errors.length > 0) {
      if (i.options.logLevel !== "silent") throw i.errors[0];
      i.errors = [];
    }
    return i.toJS(Object.assign({
      reviver: r
    }, t));
  }
  function il(n, e, t) {
    let r = null;
    if (typeof e == "function" || Array.isArray(e) ? r = e : t === void 0 && e && (t = e), typeof t == "string" && (t = t.length), typeof t == "number") {
      const i = Math.round(t);
      t = i < 1 ? void 0 : i > 8 ? {
        indent: 8
      } : {
        indent: i
      };
    }
    if (n === void 0) {
      const { keepUndefined: i } = t ?? e ?? {};
      if (!i) return;
    }
    return ps(n) && !r ? n.toString(t) : new ys(n, r, t).toString(t);
  }
  const Sw = (() => {
    const n = new Uint32Array(256);
    for (let e = 0; e < 256; e++) {
      let t = e;
      for (let r = 0; r < 8; r++) t = t & 1 ? 3988292384 ^ t >>> 1 : t >>> 1;
      n[e] = t >>> 0;
    }
    return n;
  })();
  function kw(n) {
    let e = 4294967295;
    for (let t = 0; t < n.length; t++) e = Sw[(e ^ n[t]) & 255] ^ e >>> 8;
    return (e ^ 4294967295) >>> 0;
  }
  function xw(n) {
    const e = n.getHours() << 11 | n.getMinutes() << 5 | Math.floor(n.getSeconds() / 2), t = Math.max(1980, n.getFullYear()) - 1980 << 9 | n.getMonth() + 1 << 5 | n.getDate();
    return [
      e,
      t
    ];
  }
  function Tw(n, e = /* @__PURE__ */ new Date()) {
    const t = new TextEncoder(), [r, i] = xw(e), o = [], c = [];
    let d = 0;
    for (const [S, T] of n) {
      const w = t.encode(S), x = kw(T), O = new Uint8Array(30 + w.length), P = new DataView(O.buffer);
      P.setUint32(0, 67324752, true), P.setUint16(4, 20, true), P.setUint16(6, 2048, true), P.setUint16(8, 0, true), P.setUint16(10, r, true), P.setUint16(12, i, true), P.setUint32(14, x, true), P.setUint32(18, T.length, true), P.setUint32(22, T.length, true), P.setUint16(26, w.length, true), O.set(w, 30);
      const D = new Uint8Array(46 + w.length), _ = new DataView(D.buffer);
      _.setUint32(0, 33639248, true), _.setUint16(4, 20, true), _.setUint16(6, 20, true), _.setUint16(8, 2048, true), _.setUint16(10, 0, true), _.setUint16(12, r, true), _.setUint16(14, i, true), _.setUint32(16, x, true), _.setUint32(20, T.length, true), _.setUint32(24, T.length, true), _.setUint16(28, w.length, true), _.setUint32(42, d, true), D.set(w, 46), o.push(O, T), c.push(D), d += O.length + T.length;
    }
    const h = c.reduce((S, T) => S + T.length, 0), f = new Uint8Array(22), b = new DataView(f.buffer);
    b.setUint32(0, 101010256, true), b.setUint16(8, n.length, true), b.setUint16(10, n.length, true), b.setUint32(12, h, true), b.setUint32(16, d, true);
    const v = new Uint8Array(d + h + f.length);
    let g = 0;
    for (const S of [
      ...o,
      ...c,
      f
    ]) v.set(S, g), g += S.length;
    return v;
  }
  const tf = (n) => n.length > 4 && n[0] === 80 && n[1] === 75 && n[2] === 3 && n[3] === 4;
  async function Ew(n) {
    const e = new Blob([
      n
    ]).stream().pipeThrough(new DecompressionStream("deflate-raw"));
    return new Uint8Array(await new Response(e).arrayBuffer());
  }
  async function Aw(n) {
    const e = new DataView(n.buffer, n.byteOffset, n.byteLength);
    let t = -1;
    for (let d = n.length - 22; d >= Math.max(0, n.length - 22 - 65535); d--) if (e.getUint32(d, true) === 101010256) {
      t = d;
      break;
    }
    if (t < 0) throw new Error("not a zip file");
    const r = e.getUint16(t + 10, true);
    let i = e.getUint32(t + 16, true);
    const o = new TextDecoder(), c = /* @__PURE__ */ new Map();
    for (let d = 0; d < r && e.getUint32(i, true) === 33639248; d++) {
      const h = e.getUint16(i + 10, true), f = e.getUint32(i + 20, true), b = e.getUint16(i + 28, true), v = e.getUint16(i + 30, true), g = e.getUint16(i + 32, true), S = e.getUint32(i + 42, true), T = o.decode(n.subarray(i + 46, i + 46 + b)), w = S + 30 + e.getUint16(S + 26, true) + e.getUint16(S + 28, true), x = n.subarray(w, w + f);
      T.endsWith("/") || (h === 0 ? c.set(T, x.slice()) : h === 8 && c.set(T, await Ew(x))), i += 46 + b + v + g;
    }
    return c;
  }
  const nf = "MICROPOLIS-GAME.yml", rf = "city.cty", sf = "city.mop", of = 27120, Pw = `# MICROPOLIS-GAME.yml: a Micropolis game, saved with everything about how it was being played.
# It is an instance of the micropolis-game skill (skills/micropolis-game in MicropolisCore): the
# city is city.cty, the standard SimCity file any SimCity plays; city.mop adds each tile's tile
# set. Recorded play, snapshots and the journal go in the folders this file names.
`, Mw = (n) => Pw + il(n, {
    lineWidth: 100
  });
  function Cw(n, e, t = []) {
    const r = new TextEncoder();
    return [
      [
        nf,
        r.encode(Mw(n))
      ],
      [
        rf,
        e.slice(0, of)
      ],
      [
        sf,
        e
      ],
      ...t
    ];
  }
  const wa = (n, e, t = []) => Tw(Cw(n, e, t));
  async function ba(n) {
    var _a2, _b2;
    if (!tf(n)) return {
      game: null,
      city: n,
      files: /* @__PURE__ */ new Map()
    };
    const e = await Aw(n), t = e.get(nf), r = t ? _i(new TextDecoder().decode(t)) : null, i = e.get(((_a2 = r == null ? void 0 : r.city) == null ? void 0 : _a2.tiles) ?? sf) ?? e.get(((_b2 = r == null ? void 0 : r.city) == null ? void 0 : _b2.file) ?? rf) ?? null;
    return {
      game: r,
      city: i,
      files: e
    };
  }
  const _a = (n) => `${n.trim().replace(/[^A-Za-z0-9]+/g, "-").replace(/^-|-$/g, "") || "city"}.micropolis.zip`, Qs = [
    {
      id: "population",
      label: "Population density",
      which: 0,
      color: "#ff40ff",
      range: "max",
      floor: 64
    },
    {
      id: "growth",
      label: "Rate of growth",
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
      which: 1,
      color: "#ff3030",
      range: "max",
      floor: 64
    },
    {
      id: "pollution",
      label: "Pollution",
      which: 2,
      color: "#e0c000",
      range: 255
    },
    {
      id: "crime",
      label: "Crime rate",
      which: 4,
      color: "#ff2050",
      range: 255
    },
    {
      id: "land-value",
      label: "Land value",
      which: 3,
      color: "#00e0ff",
      range: "max",
      floor: 64
    },
    {
      id: "power",
      label: "Power grid",
      which: 5,
      color: "#ffff00",
      range: 1
    },
    {
      id: "fire",
      label: "Fire coverage",
      which: 7,
      color: "#ff7000",
      range: "max",
      floor: 100
    },
    {
      id: "police",
      label: "Police coverage",
      which: 8,
      color: "#4070ff",
      range: "max",
      floor: 100
    }
  ], Io = (n) => Qs.find((e) => e.id === n) ?? null;
  function Iw(n, e) {
    const t = e.width * e.height, r = new Float32Array(t);
    let i = typeof n.range == "number" ? n.range : 0;
    if (n.range === "max") {
      for (let o = 0; o < t; o++) i = Math.max(i, Math.abs(e.data[o]));
      i = Math.max(i, n.floor ?? 1);
    }
    for (let o = 0; o < t; o++) {
      const c = e.data[o] / i;
      r[o] = n.signed ? Math.max(-1, Math.min(1, c)) : Math.max(0, Math.min(1, c));
    }
    return r;
  }
  const Rw = 0.5;
  function su(n) {
    const e = parseInt(n.slice(1), 16), t = e >> 16 & 255, r = e >> 8 & 255, i = e & 255;
    return (255 << 24 | i << 16 | r << 8 | t) >>> 0;
  }
  const sl = "micropolis-map-overlay";
  function Lw() {
    var _a2, _b2;
    try {
      return ((_b2 = Io((_a2 = globalThis.localStorage) == null ? void 0 : _a2.getItem(sl))) == null ? void 0 : _b2.id) ?? "";
    } catch {
      return "";
    }
  }
  const Kn = It({
    id: Lw()
  });
  function ji(n) {
    var _a2;
    Kn.id = ((_a2 = Io(n)) == null ? void 0 : _a2.id) ?? "";
    try {
      Kn.id ? localStorage.setItem(sl, Kn.id) : localStorage.removeItem(sl);
    } catch {
    }
  }
  const Ow = "Micropolis City - Don Hopkins' Web Edition";
  function ou(n, e = crypto.randomUUID(), t) {
    var _a2;
    const r = G, i = (_a2 = r.simulator) == null ? void 0 : _a2.micropolis, o = r.mapCamera, c = {
      ...o ? {
        view: {
          panX: Sa(o.panX),
          panY: Sa(o.panY),
          zoom: Sa(o.zoom, 4)
        }
      } : {},
      tool: Ot.activeToolId,
      speed: r.speedId,
      paused: r.simPaused,
      tile_set: r.tileSet,
      overlay: Kn.id || void 0,
      panels: JSON.parse(iy()),
      tool_palette: {
        shown: Yt.shown,
        width: Yt.width
      }
    }, d = r.messageLog.slice(-500).map((h) => ({
      year: h.year,
      month: h.month,
      index: h.index,
      text: rs(h.index),
      ...h.x >= 0 && h.y >= 0 ? {
        x: h.x,
        y: h.y
      } : {},
      ...h.important ? {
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
      saved_by: Ow,
      city: {
        file: "city.cty",
        tiles: "city.mop",
        year: r.cityYear,
        month: r.cityMonth,
        population: Number((i == null ? void 0 : i.cityPop) ?? r.cityPop),
        funds: Number((i == null ? void 0 : i.totalFunds) ?? r.totalFunds),
        score: Number((i == null ? void 0 : i.cityScore) ?? r.cityScore),
        level: r.gameLevel
      },
      music: (t == null ? void 0 : t.music) ?? null,
      ui: c,
      messages: d,
      recordings: (t == null ? void 0 : t.recordings) ?? [],
      snapshots: (t == null ? void 0 : t.snapshots) ?? [],
      journal: (t == null ? void 0 : t.journal) ?? []
    };
  }
  const Sa = (n, e = 2) => Math.round(n * 10 ** e) / 10 ** e;
  function Fw(n) {
    const e = n.ui ?? {}, t = G.simulator;
    if (e.panels) try {
      sy(JSON.stringify(e.panels));
    } catch {
    }
    e.tool_palette && (e.tool_palette.shown !== Yt.shown && js(), ui(e.tool_palette.width ?? null)), typeof e.tile_set == "number" && t && (t.setTileSet(e.tile_set), dl(e.tile_set)), e.overlay !== void 0 && ji(e.overlay ?? ""), e.tool && Ot.setActiveTool(e.tool), e.speed && Pi(e.speed).id === e.speed && Bt.dispatch(`sim.speed.${e.speed}`, {
      source: "panel"
    }), typeof e.paused == "boolean" && t && t.setPaused(e.paused), e.view && G.setMapCamera(e.view);
  }
  var Nw = re('<li class="svelte-1m9rd6u"><button type="button" role="option" title="Click to see it; double-click to load it"><span class="city-name svelte-1m9rd6u"> </span> <span class="facts svelte-1m9rd6u"> </span></button></li>'), Dw = re("<dt>Score</dt><dd> </dd>", 1), Uw = re("<dt>Level</dt><dd> </dd>", 1), Bw = re("<dt>Speed</dt><dd> </dd>", 1), $w = re("<dt>Tile set</dt><dd> </dd>", 1), Ww = re("<dt>Overlay</dt><dd> </dd>", 1), zw = re("<dt>Messages</dt><dd> </dd>", 1), Hw = re("<!> <!> <!> <!> <!> <!>", 1), Vw = re('<div class="detail svelte-1m9rd6u"><dl class="rows"><dt>Saved</dt> <dd> </dd> <!></dl> <div class="buttons svelte-1m9rd6u"><button type="button" class="primary svelte-1m9rd6u">Load</button> <button type="button" class="svelte-1m9rd6u">Overwrite</button> <button type="button" class="svelte-1m9rd6u">Download</button> <button type="button" class="danger svelte-1m9rd6u">Delete</button></div></div>'), Yw = re('<ul class="saved svelte-1m9rd6u" role="listbox" aria-label="Saved games"></ul> <!>', 1), qw = re('<p class="none">No games saved yet.</p>'), jw = re("<option> </option>"), Xw = re("<option> </option>"), Gw = re('<option>Load scenario or city\u2026</option><optgroup label="Scenarios"></optgroup><hr/><optgroup label="Cities"></optgroup>', 1), Kw = re('<p class="note svelte-1m9rd6u" role="status"> </p>'), Jw = re('<div data-panel-body="city"><section class="group"><h3 class="group-title">This city</h3> <div class="indent stack svelte-1m9rd6u"><label class="name-row svelte-1m9rd6u"><span>Name:</span> <input type="text" class="svelte-1m9rd6u"/></label> <div class="buttons svelte-1m9rd6u"><button type="button" class="primary svelte-1m9rd6u" title="Save the game in this browser, as a new saved game">Save in browser</button> <button type="button" title="The city as a standard .cty file, which any SimCity plays" class="svelte-1m9rd6u">Download City</button> <button type="button" title="The whole game as a zip: the city, the panels, the view and the rest, as you have it now" class="svelte-1m9rd6u">Download Game</button> <button type="button" class="svelte-1m9rd6u">Open file\u2026</button></div> <input type="file" accept=".cty,.mop,.zip,application/zip,application/octet-stream" hidden=""/></div></section> <section class="group"><h3 class="group-title">Saved in this browser</h3> <!></section> <section class="group"><h3 class="group-title">Start over</h3> <div class="indent stack svelte-1m9rd6u"><select aria-label="Load scenario or city" class="svelte-1m9rd6u"><!></select> <button type="button" class="svelte-1m9rd6u">New random city</button></div></section> <!></div>');
  function Zw(n, e) {
    At(e, true);
    let t = K(It([])), r = K(""), i = K(null), o = K(null), c = K("");
    const d = () => G.attachedSimulator, h = oe(() => {
      var _a2;
      return (((_a2 = d()) == null ? void 0 : _a2.cityFileNames) ?? []).map((j) => {
        const he = j.split("/").pop().replace(/\.cty$/, ""), J = he.startsWith("scenario_"), Ge = he.replace(/^scenario_/, "").replace(/_/g, " ").replace(/\b\w/g, (je) => je.toUpperCase());
        return {
          path: j,
          name: Ge,
          scenario: J
        };
      }).sort((j, he) => Number(he.scenario) - Number(j.scenario) || j.name.localeCompare(he.name));
    }), f = oe(() => a(h).filter((j) => j.scenario)), b = oe(() => a(h).filter((j) => !j.scenario));
    async function v() {
      try {
        I(t, await c0(), true);
      } catch {
        I(i, "This browser will not keep cities.");
      }
    }
    Fr(() => {
      v(), I(r, G.cityName || "", true);
    });
    function g(j, he) {
      const J = d();
      J && (he && J.micropolis && J.micropolis.setCityName(he), J.syncMapViews(), J.render(), G.syncFromEngine(), G.poke.bumpMap(), I(r, G.cityName || a(r), true), I(i, `Loaded ${j}.`));
    }
    let S = null;
    const T = () => a(r).trim() || G.cityName || "My City";
    function w() {
      const j = T(), he = ou(j, S == null ? void 0 : S.id, S);
      return S = he, he;
    }
    function x(j, he) {
      const J = new Set(a(t).filter((Qe) => Qe.id !== he).map((Qe) => Qe.name.toLowerCase()));
      if (!J.has(j.toLowerCase())) return j;
      const Ge = j.replace(/\s+\d+$/, "");
      let je = 2;
      for (; J.has(`${Ge} ${je}`.toLowerCase()); ) je++;
      return `${Ge} ${je}`;
    }
    async function O(j) {
      const he = d();
      if (!(he == null ? void 0 : he.micropolis) || !he.micropolisengine) return;
      const J = he.micropolis, Ge = j ? j.name : x(T()), je = {
        ...w(),
        name: Ge
      }, Qe = await u0({
        ...j ? {
          id: j.id
        } : {},
        name: Ge,
        year: G.cityYear,
        month: G.cityMonth,
        population: Number(J.cityPop),
        funds: Number(J.totalFunds),
        bytes: wa(je, Gs(he.micropolisengine, J))
      });
      I(i, j ? `Saved over ${Ge}.` : `Saved ${Ge} in this browser.`, true), await v(), await C(Qe.id);
    }
    const P = () => O();
    let D = K(null), _ = K(null);
    const M = oe(() => a(t).find((j) => j.id === a(D)) ?? null);
    async function C(j) {
      I(D, j, true), I(_, null);
      const he = await fa(j);
      !he || a(D) !== j || I(_, he.game ? _i(he.game) : (await ba(he.bytes)).game, true);
    }
    async function H() {
      var _a2;
      if (!a(D)) return;
      const j = (_a2 = a(M)) == null ? void 0 : _a2.name;
      await d0(a(D)), I(D, null), I(_, null), await v(), I(i, `Deleted ${j}.`);
    }
    async function W(j) {
      const he = d(), J = await fa(j);
      if (!(he == null ? void 0 : he.micropolis) || !he.micropolisengine || !J) return;
      const Ge = await ba(J.bytes), je = Ge.game ?? (J.game ? _i(J.game) : null);
      if (!Ge.city || !Ja(he.micropolisengine, he.micropolis, Ge.city)) {
        I(i, `Could not load ${J.name}.`);
        return;
      }
      g(J.name, J.name), Z(je);
    }
    function Z(j) {
      S = j, j && Fw(j);
    }
    async function le(j) {
      const he = await fa(j);
      he && (tf(he.bytes) ? Ds(he.bytes, _a(he.name)) : Ds(wa(he.game ? _i(he.game) : ou(he.name), he.bytes), _a(he.name)));
    }
    function _e() {
      const j = d();
      !(j == null ? void 0 : j.micropolis) || !j.micropolisengine || Ds(Gs(j.micropolisengine, j.micropolis).slice(0, of), f0(T()));
    }
    function we() {
      const j = d();
      !(j == null ? void 0 : j.micropolis) || !j.micropolisengine || Ds(wa(w(), Gs(j.micropolisengine, j.micropolis)), _a(T()));
    }
    async function Se(j) {
      var _a2;
      const he = d();
      if (!j || !(he == null ? void 0 : he.micropolis) || !he.micropolisengine) return;
      let J;
      try {
        J = await ba(new Uint8Array(await j.arrayBuffer()));
      } catch {
        I(i, `${j.name} is not a city or a game.`);
        return;
      }
      const Ge = ((_a2 = J.game) == null ? void 0 : _a2.name) ?? j.name.replace(/(\.micropolis)?\.(zip|cty|mop)$/i, "").replace(/[_-]+/g, " ");
      if (!J.city || !Ja(he.micropolisengine, he.micropolis, J.city)) {
        I(i, `${j.name} is not a city or a game.`);
        return;
      }
      g(j.name, Ge), Z(J.game);
    }
    function ze(j) {
      const he = d();
      if (!(he == null ? void 0 : he.micropolis) || !j) return;
      const J = a(h).find((je) => je.path === j), Ge = J ? J.scenario ? `the ${J.name} scenario` : J.name : j;
      S = null, he.micropolis.loadCity(j) ? g(Ge, J == null ? void 0 : J.name) : I(i, `Could not load ${j}.`), I(c, "");
    }
    async function Re() {
      S = null, await Bt.dispatch("city.generate-random", {
        source: "panel"
      }), g("a new random city");
    }
    var De = Jw(), ke = L(De), We = R(L(ke), 2), Fe = L(We), z = R(L(Fe), 2);
    jt(z), E(Fe);
    var V = R(Fe, 2), $ = L(V), se = R($, 2), pe = R(se, 2), ge = R(pe, 2);
    E(V);
    var Y = R(V, 2);
    Gt(Y, (j) => I(o, j), () => a(o)), E(We), E(ke);
    var ve = R(ke, 2), Q = R(L(ve), 2);
    {
      var Xe = (j) => {
        var he = Yw(), J = mt(he);
        gt(J, 21, () => a(t), (Qe) => Qe.id, (Qe, nt) => {
          var it = Nw(), X = L(it);
          let be;
          var Le = L(X), Be = L(Le, true);
          E(Le);
          var et = R(Le, 2), st = L(et);
          E(et), E(X), E(it), ce((ut, vt, yt) => {
            be = ct(X, 1, "open svelte-1m9rd6u", null, be, {
              selected: a(D) === a(nt).id
            }), fe(X, "aria-selected", a(D) === a(nt).id), ae(Be, a(nt).name), ae(st, `${ut ?? ""} \xB7 pop. ${vt ?? ""} \xB7 ${yt ?? ""}`);
          }, [
            () => Ml(a(nt).month, a(nt).year),
            () => Qi(a(nt).population),
            () => Ar(a(nt).funds)
          ]), ie("click", X, () => C(a(nt).id)), ie("dblclick", X, () => W(a(nt).id)), q(Qe, it);
        }), E(J);
        var Ge = R(J, 2);
        {
          var je = (Qe) => {
            var nt = Vw(), it = L(nt), X = R(L(it), 2), be = L(X, true);
            E(X);
            var Le = R(X, 2);
            {
              var Be = (Je) => {
                const dt = oe(() => a(_));
                var sn = Hw(), un = mt(sn);
                {
                  var yn = (_t) => {
                    var xe = Dw(), zt = R(mt(xe)), Qt = L(zt, true);
                    E(zt), ce((en) => ae(Qt, en), [
                      () => Qi(a(dt).city.score)
                    ]), q(_t, xe);
                  };
                  Ee(un, (_t) => {
                    a(dt).city.score !== void 0 && _t(yn);
                  });
                }
                var ot = R(un, 2);
                {
                  var dn = (_t) => {
                    var xe = Uw(), zt = R(mt(xe)), Qt = L(zt, true);
                    E(zt), ce((en) => ae(Qt, en), [
                      () => {
                        var _a2;
                        return ((_a2 = co.find((en) => en.value === a(dt).city.level)) == null ? void 0 : _a2.label) ?? a(dt).city.level;
                      }
                    ]), q(_t, xe);
                  };
                  Ee(ot, (_t) => {
                    a(dt).city.level !== void 0 && _t(dn);
                  });
                }
                var nn = R(ot, 2);
                {
                  var fn = (_t) => {
                    var xe = Bw(), zt = R(mt(xe)), Qt = L(zt);
                    E(zt), ce((en) => ae(Qt, `${en ?? ""}${a(dt).ui.paused ? ", paused" : ""}`), [
                      () => Pi(a(dt).ui.speed).label
                    ]), q(_t, xe);
                  };
                  Ee(nn, (_t) => {
                    var _a2;
                    ((_a2 = a(dt).ui) == null ? void 0 : _a2.speed) && _t(fn);
                  });
                }
                var _n = R(nn, 2);
                {
                  var hn = (_t) => {
                    var xe = $w(), zt = R(mt(xe)), Qt = L(zt, true);
                    E(zt), ce(() => {
                      var _a2;
                      return ae(Qt, ((_a2 = Jn[a(dt).ui.tile_set]) == null ? void 0 : _a2.label) ?? a(dt).ui.tile_set);
                    }), q(_t, xe);
                  };
                  Ee(_n, (_t) => {
                    var _a2;
                    ((_a2 = a(dt).ui) == null ? void 0 : _a2.tile_set) !== void 0 && _t(hn);
                  });
                }
                var Ln = R(_n, 2);
                {
                  var On = (_t) => {
                    var xe = Ww(), zt = R(mt(xe)), Qt = L(zt, true);
                    E(zt), ce((en) => ae(Qt, en), [
                      () => {
                        var _a2;
                        return ((_a2 = Io(a(dt).ui.overlay)) == null ? void 0 : _a2.label) ?? a(dt).ui.overlay;
                      }
                    ]), q(_t, xe);
                  };
                  Ee(Ln, (_t) => {
                    var _a2;
                    ((_a2 = a(dt).ui) == null ? void 0 : _a2.overlay) && _t(On);
                  });
                }
                var yr = R(Ln, 2);
                {
                  var Sn = (_t) => {
                    var xe = zw(), zt = R(mt(xe)), Qt = L(zt, true);
                    E(zt), ce((en) => ae(Qt, en), [
                      () => Qi(a(dt).messages.length)
                    ]), q(_t, xe);
                  };
                  Ee(yr, (_t) => {
                    var _a2;
                    ((_a2 = a(dt).messages) == null ? void 0 : _a2.length) && _t(Sn);
                  });
                }
                q(Je, sn);
              };
              Ee(Le, (Je) => {
                a(_) && Je(Be);
              });
            }
            E(it);
            var et = R(it, 2), st = L(et), ut = R(st, 2), vt = R(ut, 2), yt = R(vt, 2);
            E(et), E(nt), ce((Je) => {
              ae(be, Je), fe(ut, "title", `Save the game as it is now over ${a(M).name ?? ""}`);
            }, [
              () => new Date(a(M).savedAt).toLocaleString()
            ]), ie("click", st, () => W(a(M).id)), ie("click", ut, () => O(a(M))), ie("click", vt, () => le(a(M).id)), ie("click", yt, H), q(Qe, nt);
          };
          Ee(Ge, (Qe) => {
            a(M) && Qe(je);
          });
        }
        q(j, he);
      }, ee = (j) => {
        var he = qw();
        q(j, he);
      };
      Ee(Q, (j) => {
        a(t).length ? j(Xe) : j(ee, -1);
      });
    }
    E(ve);
    var de = R(ve, 2), Me = R(L(de), 2), Ie = L(Me);
    up(Ie, () => {
      var j = L(Ie), he = Gw(), J = mt(he);
      J.value = J.__value = "";
      var Ge = R(J);
      gt(Ge, 21, () => a(f), (Qe) => Qe.path, (Qe, nt) => {
        var it = jw(), X = L(it, true);
        E(it);
        var be = {};
        ce(() => {
          ae(X, a(nt).name), be !== (be = a(nt).path) && (it.value = (it.__value = a(nt).path) ?? "");
        }), q(Qe, it);
      }), E(Ge);
      var je = R(Ge, 2);
      gt(je, 21, () => a(b), (Qe) => Qe.path, (Qe, nt) => {
        var it = Xw(), X = L(it, true);
        E(it);
        var be = {};
        ce(() => {
          ae(X, a(nt).name), be !== (be = a(nt).path) && (it.value = (it.__value = a(nt).path) ?? "");
        }), q(Qe, it);
      }), E(je), q(j, he);
    });
    var tt = R(Ie, 2);
    E(Me), E(de);
    var Ae = R(de, 2);
    {
      var qe = (j) => {
        var he = Kw(), J = L(he, true);
        E(he), ce(() => ae(J, a(i))), q(j, he);
      };
      Ee(Ae, (j) => {
        a(i) && j(qe);
      });
    }
    E(De), ce(() => fe(z, "placeholder", G.cityName || "My City")), dp(z, () => a(r), (j) => I(r, j)), ie("click", $, P), ie("click", se, _e), ie("click", pe, we), ie("click", ge, () => {
      var _a2;
      return (_a2 = a(o)) == null ? void 0 : _a2.click();
    }), ie("change", Y, (j) => {
      var _a2;
      return Se((_a2 = j.currentTarget.files) == null ? void 0 : _a2[0]);
    }), ie("change", Ie, () => ze(a(c))), lp(Ie, () => a(c), (j) => I(c, j)), ie("click", tt, Re), q(n, De), Pt();
  }
  Zt([
    "click",
    "change",
    "dblclick"
  ]);
  const Si = {
    helicopter: 2,
    monster: 5,
    tornado: 6
  }, Qw = {
    21: Si.monster,
    22: Si.tornado,
    41: Si.helicopter
  }, eb = (n) => Qw[n.index] ?? null, af = (n) => n.important || wp.has(n.index), tb = (n) => xu.has(n.index), zi = () => G.messageLog.filter(af), _r = It({
    at: null
  }), Wn = {
    get list() {
      return zi();
    },
    get index() {
      const n = zi().length;
      return _r.at === null ? n - 1 : Math.min(_r.at, n - 1);
    },
    get current() {
      return zi()[this.index] ?? null;
    },
    get following() {
      return _r.at === null;
    },
    previous() {
      const n = this.index;
      n > 0 && (_r.at = n - 1);
    },
    next() {
      const n = this.index, e = zi().length;
      _r.at = n + 1 >= e - 1 ? null : n + 1;
    },
    newest() {
      _r.at = null;
    },
    hold(n) {
      n >= 0 && (_r.at = n);
    },
    show(n) {
      const e = zi();
      for (let t = e.length - 1; t >= 0; t--) if (e[t].index === n) return _r.at = t === e.length - 1 ? null : t, true;
      return false;
    }
  };
  var nb = re('<button type="button" class="svelte-1dqtq2z"> </button>'), rb = re('<div data-panel-body="disasters"><section class="group"><h3 class="group-title">Do not click!</h3> <div class="indent buttons svelte-1dqtq2z"></div></section> <label class="check svelte-1dqtq2z"><input type="checkbox"/> Disasters also happen on their own</label></div>');
  function ib(n, e) {
    At(e, true);
    const t = oe(() => {
      var _a2;
      G.optionsRevision;
      const v = (_a2 = G.attachedSimulator) == null ? void 0 : _a2.micropolis;
      return v ? ju.disasters.get(v) : false;
    }), r = {
      monster: 21,
      tornado: 22
    };
    async function i(v) {
      var _a2;
      const g = await Bt.dispatch(`disaster.${v}`, {
        source: "panel"
      });
      if (g.handled !== false) {
        const S = G.messageX, T = G.messageY;
        S >= 0 && T >= 0 && G.panMapTo(S, T, true), xi("notice");
        return;
      }
      if ((_a2 = g.data) == null ? void 0 : _a2.busy) {
        Dm(), r[v] !== void 0 && Wn.show(r[v]) && xi("notice"), Ot.setLastToolFeedback(g.message ?? null);
        return;
      }
      g.message && (zu(), Ot.setLastToolFeedback(g.message));
    }
    async function o(v) {
      await Bt.dispatch("options.set", {
        source: "panel",
        args: {
          option: "disasters",
          on: v
        }
      }), G.bumpOptions();
    }
    var c = rb(), d = L(c), h = R(L(d), 2);
    gt(h, 21, () => Gu, (v) => v.id, (v, g) => {
      var S = nb(), T = L(S, true);
      E(S), ce(() => ae(T, a(g).label)), ie("click", S, () => i(a(g).id)), q(v, S);
    }), E(h), E(d);
    var f = R(d, 2), b = L(f);
    jt(b), Cn(), E(f), E(c), ce(() => Nn(b, a(t))), ie("change", b, (v) => o(v.currentTarget.checked)), q(n, c), Pt();
  }
  Zt([
    "click",
    "change"
  ]);
  const sb = [
    "micropolis-sound",
    "micropolis-stack",
    "micropolis-tools-shown",
    "micropolis-tools-width",
    "micropolis-map-overlay",
    "micropolis-tile-set",
    "micropolis-strip-height",
    "cabinet-voice",
    "cabinet-voice-you",
    "cabinet-voice-volume",
    "cabinet-voice-rate",
    "cabinet-voice-pitch"
  ];
  function ob() {
    try {
      for (const n of sb) localStorage.removeItem(n);
    } catch {
    }
    location.reload();
  }
  function ab(n) {
    for (const e of os) e.set(n, e.normal);
  }
  var lb = re('<label class="check svelte-1kbrrw1"><input type="checkbox"/> <span> </span></label>'), cb = re("<option> </option>"), ub = re('<label class="check svelte-1kbrrw1"><input type="radio" name="game-level"/> </label>'), db = re('<div data-panel-body="options"><section class="group"><h3 class="group-title">Options</h3> <div class="indent list svelte-1kbrrw1"></div></section> <section class="group"><h3 class="group-title">Tile set</h3> <div class="indent"><select aria-label="Tile set" class="svelte-1kbrrw1"></select> <span class="keys svelte-1kbrrw1"><kbd class="svelte-1kbrrw1">-</kbd> <kbd class="svelte-1kbrrw1">=</kbd></span></div></section> <section class="group"><h3 class="group-title">Game level</h3> <div class="indent levels svelte-1kbrrw1" role="radiogroup" aria-label="Game level"></div></section> <section class="group"><h3 class="group-title">Start fresh</h3> <div class="indent resets svelte-1kbrrw1"><button type="button" title="The options above to their starting values, and the tile set to Classic; the level stays">Reset Options</button> <button type="button" title="Panels, tool palette, overlay, sound and voice as a new player finds them; saved games are kept. Adding ?reset to the address does the same.">Reset Interface</button></div></section></div>');
  function fb(n, e) {
    At(e, true);
    function t() {
      const _ = G.attachedSimulator;
      (_ == null ? void 0 : _.micropolis) && (ab(_.micropolis), _.setTileSet(0), dl(0), G.bumpOptions());
    }
    function r() {
      confirm("Reset the interface? The panels, the tool palette, the overlay, sound and the voice go back to how a new player finds them. Your saved games are kept.") && ob();
    }
    const i = oe(() => {
      var _a2;
      G.optionsRevision, G.gameLevel;
      const _ = (_a2 = G.attachedSimulator) == null ? void 0 : _a2.micropolis;
      return {
        on: Object.fromEntries(os.map((M) => [
          M.id,
          _ ? M.get(_) : false
        ])),
        level: G.gameLevel
      };
    });
    async function o(_, M) {
      await Bt.dispatch("options.set", {
        source: "panel",
        args: {
          option: _,
          on: M
        }
      }), G.bumpOptions();
    }
    async function c(_) {
      await Bt.dispatch("options.level", {
        source: "panel",
        args: {
          level: _.toLowerCase()
        }
      }), G.syncFromEngine();
    }
    var d = db(), h = L(d), f = R(L(h), 2);
    gt(f, 21, () => os, (_) => _.id, (_, M) => {
      var C = lb(), H = L(C);
      jt(H);
      var W = R(H, 2), Z = L(W, true);
      E(W), E(C), ce(() => {
        fe(C, "title", a(M).about), Nn(H, a(i).on[a(M).id]), ae(Z, a(M).label);
      }), ie("change", H, (le) => o(a(M).id, le.currentTarget.checked)), q(_, C);
    }), E(f), E(h);
    var b = R(h, 2), v = R(L(b), 2), g = L(v);
    gt(g, 21, () => Jn, (_) => _.id, (_, M) => {
      var C = cb(), H = L(C, true);
      E(C);
      var W = {};
      ce(() => {
        ae(H, a(M).label), W !== (W = a(M).id) && (C.value = (C.__value = a(M).id) ?? "");
      }), q(_, C);
    }), E(g);
    var S;
    vo(g), Cn(2), E(v), E(b);
    var T = R(b, 2), w = R(L(T), 2);
    gt(w, 21, () => co, (_) => _.value, (_, M) => {
      var C = ub(), H = L(C);
      jt(H);
      var W = R(H);
      E(C), ce(() => {
        Nn(H, a(i).level === a(M).value), ae(W, ` ${a(M).label ?? ""}`);
      }), ie("change", H, () => c(a(M).label)), q(_, C);
    }), E(w), E(T);
    var x = R(T, 2), O = R(L(x), 2), P = L(O), D = R(P, 2);
    E(O), E(x), E(d), ce(() => {
      var _a2, _b2, _c2;
      S !== (S = (_a2 = Jn[G.tileSet]) == null ? void 0 : _a2.id) && (g.value = (g.__value = (_b2 = Jn[G.tileSet]) == null ? void 0 : _b2.id) ?? "", us(g, (_c2 = Jn[G.tileSet]) == null ? void 0 : _c2.id));
    }), ie("change", g, (_) => void Bt.dispatch("tile-set.set", {
      source: "panel",
      args: {
        set: _.currentTarget.value
      }
    })), ie("click", P, t), ie("click", D, r), q(n, d), Pt();
  }
  Zt([
    "change",
    "click"
  ]);
  var hb = re("<span> </span>"), pb = re('<div data-panel-body="speed"><section class="group"><h3 class="group-title">Speed</h3> <label class="indent speed svelte-pp38xc"><span class="name"> </span> <span class="rate svelte-pp38xc" title="Simulation steps a second"> </span> <kbd title="Its key" class="svelte-pp38xc"> </kbd> <input type="range" min="0" step="1" class="svelte-pp38xc"/> <span class="notches svelte-pp38xc" aria-hidden="true"></span></label></section> <label class="pause svelte-pp38xc"><input type="checkbox"/> Pause <kbd class="svelte-pp38xc">0</kbd></label></div>');
  function mb(n, e) {
    At(e, true);
    const t = oe(() => Pi(G.speedId)), r = oe(() => Zn.indexOf(a(t))), i = (D) => {
      const _ = Zn[D];
      _ && _.id !== G.speedId && Bt.dispatch(`sim.speed.${_.id}`, {
        source: "panel"
      });
    }, o = () => void Bt.dispatch("sim.toggle-pause", {
      source: "panel"
    });
    var c = pb(), d = L(c), h = R(L(d), 2), f = L(h), b = L(f, true);
    E(f);
    var v = R(f, 2), g = L(v);
    E(v);
    var S = R(v, 2), T = L(S, true);
    E(S);
    var w = R(S, 2);
    jt(w);
    var x = R(w, 2);
    gt(x, 23, () => Zn, (D) => D.id, (D, _, M) => {
      var C = hb();
      let H;
      var W = L(C, true);
      E(C), ce(() => {
        fe(C, "title", a(_).label), H = ct(C, 1, "svelte-pp38xc", null, H, {
          on: a(M) === a(r)
        }), ae(W, a(_).key);
      }), q(D, C);
    }), E(x), E(h), E(d);
    var O = R(d, 2), P = L(O);
    jt(P), Cn(2), E(O), E(c), ce((D) => {
      ae(b, a(t).label), ae(g, `${D ?? ""} steps/s`), ae(T, a(t).key), fe(w, "max", Zn.length - 1), Or(w, a(r)), fe(w, "aria-valuetext", a(t).label), Nn(P, G.simPaused);
    }, [
      () => Math.round(Su(a(t)))
    ]), ie("input", w, (D) => i(Number(D.currentTarget.value))), ie("change", P, o), q(n, c), Pt();
  }
  Zt([
    "input",
    "change"
  ]);
  const gb = [
    "Crime",
    "Pollution",
    "Housing costs",
    "Taxes",
    "Traffic",
    "Unemployment",
    "Fires"
  ], vb = [
    "Village",
    "Town",
    "City",
    "Capital",
    "Metropolis",
    "Megalopolis"
  ], yb = [
    "Easy",
    "Medium",
    "Hard"
  ], au = (n) => (n == null ? void 0 : n.value) ?? Number(n);
  function wb() {
    var _a2;
    G.evaluationRevision, G.cityPop, G.cityScore;
    const n = ((_a2 = G.attachedSimulator) == null ? void 0 : _a2.micropolis) ?? null;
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
    for (let i = 0; i < t; i++) {
      const o = n.getProblemNumber(i);
      if (o < 0) break;
      e.push({
        name: gb[o] ?? `Problem ${o}`,
        percent: n.getProblemVotes(i)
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
      cityClass: vb[au(n.cityClass)] ?? "",
      gameLevel: yb[au(n.gameLevel)] ?? "",
      score: n.cityScore,
      scoreChange: n.cityScoreDelta
    };
  }
  var bb = re("<dt> </dt> <dd> </dd>", 1), _b = re('<dl class="rows"></dl>'), Sb = re('<p class="none">No complaints yet.</p>'), kb = re('<div data-panel-body="evaluation"><section class="group"><h3 class="group-title">Public opinion</h3> <p class="question indent">Is the mayor doing a good job?</p> <dl class="rows"><dt>Yes</dt> <dd> </dd> <dt>No</dt> <dd> </dd></dl></section> <section class="group"><h3 class="group-title">Worst problems</h3> <!></section> <section class="group"><h3 class="group-title">Statistics</h3> <dl class="rows"><dt>Population</dt> <dd> </dd> <dt>Net migration</dt> <dd> </dd> <dt>Assessed value</dt> <dd> </dd> <dt>Category</dt> <dd> </dd> <dt>Game level</dt> <dd> </dd></dl></section> <section class="group"><h3 class="group-title">Score</h3> <dl class="rows"><dt>Overall</dt> <dd> </dd> <dt>Annual change</dt> <dd> </dd></dl></section></div>');
  function xb(n, e) {
    At(e, true);
    const t = oe(wb);
    var r = kb(), i = L(r), o = R(L(i), 4), c = R(L(o), 2), d = L(c);
    E(c);
    var h = R(c, 4), f = L(h);
    E(h), E(o), E(i);
    var b = R(i, 2), v = R(L(b), 2);
    {
      var g = (We) => {
        var Fe = _b();
        gt(Fe, 21, () => a(t).problems, (z) => z.name, (z, V) => {
          var $ = bb(), se = mt($), pe = L(se, true);
          E(se);
          var ge = R(se, 2), Y = L(ge);
          E(ge), ce(() => {
            ae(pe, a(V).name), ae(Y, `${a(V).percent ?? ""}%`);
          }), q(z, $);
        }), E(Fe), q(We, Fe);
      }, S = (We) => {
        var Fe = Sb();
        q(We, Fe);
      };
      Ee(v, (We) => {
        a(t).problems.length ? We(g) : We(S, -1);
      });
    }
    E(b);
    var T = R(b, 2), w = R(L(T), 2), x = R(L(w), 2), O = L(x, true);
    E(x);
    var P = R(x, 4);
    let D;
    var _ = L(P, true);
    E(P);
    var M = R(P, 4), C = L(M, true);
    E(M);
    var H = R(M, 4), W = L(H, true);
    E(H);
    var Z = R(H, 4), le = L(Z, true);
    E(Z), E(w), E(T);
    var _e = R(T, 2), we = R(L(_e), 2), Se = R(L(we), 2), ze = L(Se, true);
    E(Se);
    var Re = R(Se, 4);
    let De;
    var ke = L(Re, true);
    E(Re), E(we), E(_e), E(r), ce((We, Fe, z, V, $) => {
      ae(d, `${a(t).yes ?? ""}%`), ae(f, `${a(t).no ?? ""}%`), ae(O, We), D = ct(P, 1, "", null, D, {
        positive: a(t).migration > 0,
        negative: a(t).migration < 0
      }), ae(_, Fe), ae(C, z), ae(W, a(t).cityClass), ae(le, a(t).gameLevel), ae(ze, V), De = ct(Re, 1, "", null, De, {
        positive: a(t).scoreChange > 0,
        negative: a(t).scoreChange < 0
      }), ae(ke, $);
    }, [
      () => Qi(a(t).population),
      () => jc(a(t).migration),
      () => Ar(a(t).assessedValue),
      () => Qi(a(t).score),
      () => jc(a(t).scoreChange)
    ]), q(n, r), Pt();
  }
  const ol = [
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
  ], Tb = {
    ten: "10 years",
    "hundred-twenty": "120 years"
  }, Eb = {
    ten: 0,
    "hundred-twenty": 1
  }, lu = [
    "res",
    "com",
    "ind"
  ];
  function Ab(n) {
    var _a2;
    G.historyRevision, G.cityTime;
    const e = ((_a2 = G.attachedSimulator) == null ? void 0 : _a2.micropolis) ?? null;
    if (!e) return [];
    const t = /* @__PURE__ */ new Map();
    for (const o of ol) {
      const c = e.getHistorySeries(o.type, Eb[n]);
      t.set(o.id, c.slice().reverse());
    }
    const r = Math.max(...lu.flatMap((o) => t.get(o))), i = r > 128 ? 128 / r : 1;
    return ol.map((o) => {
      const c = lu.includes(o.id) ? i : 1;
      return {
        info: o,
        values: t.get(o.id).map((d) => Math.max(0, Math.min(255, d * c)) / 256)
      };
    });
  }
  var Pb = re('<label class="svelte-13wj123"><input type="radio" name="graph-scale"/> </label>'), Mb = er('<line x1="0" stroke="#a0a0a0" stroke-width="0.5" vector-effect="non-scaling-stroke"></line>'), Cb = er('<polyline fill="none" stroke-width="2" vector-effect="non-scaling-stroke"></polyline>'), Ib = re('<label class="key svelte-13wj123"><input type="checkbox"/> <span class="swatch svelte-13wj123"></span> </label>'), Rb = re('<div class="graph svelte-13wj123" data-panel-body="graph"><div class="scales svelte-13wj123" role="radiogroup" aria-label="Time span"></div> <svg preserveAspectRatio="none" role="img" aria-label="City history graph" class="svelte-13wj123"><rect fill="#bfbfbf"></rect><!><!></svg> <div role="separator" aria-orientation="horizontal" aria-label="Make the graph taller or shorter" title="Drag to make the graph taller or shorter; double-click for its own height"></div> <div class="legend svelte-13wj123"></div></div>');
  function Lb(n, e) {
    At(e, true);
    let t = K(false);
    function r(D) {
      if (D.button !== 0) return;
      const _ = D.currentTarget, M = _.closest(".body");
      if (!M) return;
      D.preventDefault(), _.setPointerCapture(D.pointerId), I(t, true);
      const C = D.clientY, H = M.getBoundingClientRect().height, W = (le) => Ki("graph", H + (le.clientY - C)), Z = () => {
        I(t, false), _.removeEventListener("pointermove", W), _.removeEventListener("pointerup", Z), _.removeEventListener("pointercancel", Z);
      };
      _.addEventListener("pointermove", W), _.addEventListener("pointerup", Z), _.addEventListener("pointercancel", Z);
    }
    let i = K("ten"), o = It({
      res: true,
      com: true,
      ind: true,
      money: true,
      crime: true,
      pollution: true
    });
    const c = oe(() => Ab(a(i))), d = 240, h = 128;
    function f(D) {
      const _ = D.length > 1 ? d / (D.length - 1) : d;
      return D.map((M, C) => `${(C * _).toFixed(1)},${(h - M * h).toFixed(1)}`).join(" ");
    }
    var b = Rb(), v = L(b);
    gt(v, 21, () => Object.entries(Tb), ([D, _]) => D, (D, _) => {
      var M = oe(() => Kh(a(_), 2));
      let C = () => a(M)[0], H = () => a(M)[1];
      var W = Pb(), Z = L(W);
      jt(Z);
      var le = R(Z);
      E(W), ce(() => {
        Or(Z, C()), Nn(Z, a(i) === C()), ae(le, ` ${H() ?? ""}`);
      }), ie("change", Z, () => I(i, C(), true)), q(D, W);
    }), E(v);
    var g = R(v, 2);
    fe(g, "viewBox", "0 0 240 128");
    var S = L(g);
    fe(S, "width", d), fe(S, "height", h);
    var T = R(S);
    gt(T, 16, () => [
      0.25,
      0.5,
      0.75
    ], (D) => D, (D, _) => {
      var M = Mb();
      fe(M, "x2", d), ce(() => {
        fe(M, "y1", h * _), fe(M, "y2", h * _);
      }), q(D, M);
    });
    var w = R(T);
    gt(w, 17, () => a(c), (D) => D.info.id, (D, _) => {
      var M = Rn(), C = mt(M);
      {
        var H = (W) => {
          var Z = Cb();
          ce((le) => {
            fe(Z, "points", le), fe(Z, "stroke", a(_).info.colour);
          }, [
            () => f(a(_).values)
          ]), q(W, Z);
        };
        Ee(C, (W) => {
          o[a(_).info.id] && W(H);
        });
      }
      q(D, M);
    }), E(g);
    var x = R(g, 2);
    let O;
    var P = R(x, 2);
    gt(P, 21, () => ol, (D) => D.id, (D, _) => {
      var M = Ib(), C = L(M);
      jt(C);
      var H = R(C, 2);
      let W;
      var Z = R(H);
      E(M), ce(() => {
        Nn(C, o[a(_).id]), W = Tt(H, "", W, {
          background: a(_).colour
        }), ae(Z, ` ${a(_).label ?? ""}`);
      }), ie("change", C, (le) => o[a(_).id] = le.currentTarget.checked), q(D, M);
    }), E(P), E(b), ce(() => O = ct(x, 1, "split svelte-13wj123", null, O, {
      active: a(t)
    })), ie("pointerdown", x, r), ie("dblclick", x, () => Ki("graph", null)), q(n, b), Pt();
  }
  Zt([
    "change",
    "pointerdown",
    "dblclick"
  ]);
  var Ob = re('<button type="button" class="text place svelte-61lacj" title="Go there"> </button>'), Fb = re('<span class="text svelte-61lacj"> </span>'), Nb = re('<li><span class="when svelte-61lacj"> </span> <!></li>'), Db = re('<ol class="svelte-61lacj"></ol>'), Ub = re('<p class="none svelte-61lacj">No messages yet.</p>'), Bb = re('<div class="messages svelte-61lacj" data-panel-body="messages"><!></div>');
  function $b(n, e) {
    At(e, true);
    const t = oe(() => [
      ...G.messageLog
    ].reverse());
    var r = Bb(), i = L(r);
    {
      var o = (d) => {
        var h = Db();
        gt(h, 23, () => a(t), (f, b) => a(t).length - b, (f, b) => {
          var v = Nb();
          let g;
          var S = L(v), T = L(S, true);
          E(S);
          var w = R(S, 2);
          {
            var x = (P) => {
              var D = Ob(), _ = L(D, true);
              E(D), ce((M) => ae(_, M), [
                () => rs(a(b).index)
              ]), ie("click", D, () => G.panMapTo(a(b).x, a(b).y, true)), q(P, D);
            }, O = (P) => {
              var D = Fb(), _ = L(D, true);
              E(D), ce((M) => ae(_, M), [
                () => rs(a(b).index)
              ]), q(P, D);
            };
            Ee(w, (P) => {
              a(b).x >= 0 && a(b).y >= 0 ? P(x) : P(O, -1);
            });
          }
          E(v), ce((P) => {
            g = ct(v, 1, "svelte-61lacj", null, g, {
              important: a(b).important
            }), ae(T, P);
          }, [
            () => Ml(a(b).month, a(b).year)
          ]), q(f, v);
        }), E(h), q(d, h);
      }, c = (d) => {
        var h = Ub();
        q(d, h);
      };
      Ee(i, (d) => {
        a(t).length ? d(o) : d(c, -1);
      });
    }
    E(r), q(n, r), Pt();
  }
  Zt([
    "click"
  ]);
  const Wb = "" + new URL("../assets/tilessm.CqZprp4v.png", import.meta.url).href;
  var zb = re("<option> </option>"), Hb = re('<span class="swatch svelte-6tafd5" title="Falling"></span>'), Vb = re('<span class="swatch svelte-6tafd5" title="More of it, more of these pixels"></span> <!>', 1), Yb = re('<div data-panel-body="map" class="map-panel svelte-6tafd5"><label class="choose svelte-6tafd5"><span>Overlay:</span> <button type="button" class="pie-button svelte-6tafd5" title="Choose an overlay from a pie menu" aria-label="Choose an overlay from a pie menu">\u{1F967}</button> <select class="svelte-6tafd5"><option>None</option><!></select> <!></label> <div class="map svelte-6tafd5" role="img" aria-label="The whole city; press or drag to move the map there"><canvas></canvas> <canvas class="over svelte-6tafd5"></canvas></div></div> <!>', 1);
  function qb(n, e) {
    At(e, true);
    const t = Ji({
      count: 10,
      first: 0,
      clockwise: true,
      label: "Overlay"
    }, [
      ...Qs.slice(0, 5).map((X) => ({
        label: X.label,
        action: `overlay:${X.id}`
      })),
      {
        label: "None",
        action: "overlay:"
      },
      ...Qs.slice(5).map((X) => ({
        label: X.label,
        action: `overlay:${X.id}`
      }))
    ]);
    let r = K(null);
    bt(() => {
      if (a(r)) return Al();
    });
    let i = K(true), o = "";
    function c(X) {
      yl(X), ji(typeof (X == null ? void 0 : X.action) == "string" ? X.action.replace(/^overlay:/, "") : o);
    }
    function d(X) {
      o = Kn.id, X.preventDefault(), X.currentTarget.setPointerCapture(X.pointerId), I(i, true), I(r, {
        x: X.clientX,
        y: X.clientY
      }, true);
    }
    function h(X) {
      if (X.key !== "Enter" && X.key !== " ") return;
      X.preventDefault();
      const be = X.currentTarget.getBoundingClientRect();
      o = Kn.id, I(i, false), I(r, {
        x: be.left + be.width / 2,
        y: be.top + be.height / 2
      }, true);
    }
    function f(X, be) {
      I(r, null), wl(), typeof (be == null ? void 0 : be.action) == "string" && ji(be.action.replace(/^overlay:/, ""));
    }
    function b() {
      I(r, null), ji(o), bl();
    }
    const v = 3, g = 1023, S = 250, T = 100;
    let w = K(null), x = K(null), O = K(null), P = K(120), D = K(100), _ = K(It({
      left: 0,
      top: 0,
      width: 0,
      height: 0
    }));
    const M = oe(() => Io(Kn.id));
    let C = null, H = 0, W = null;
    async function Z() {
      const X = new Image();
      X.src = Wb, await X.decode();
      const be = document.createElement("canvas");
      be.width = X.width, be.height = X.height;
      const Le = be.getContext("2d");
      Le.drawImage(X, 0, 0);
      const Be = new Uint32Array(Le.getImageData(0, 0, X.width, X.height).data.buffer);
      H = Math.floor(X.height / v), C = new Uint32Array(H * v * v);
      for (let et = 0; et < H; et++) for (let st = 0; st < v; st++) for (let ut = 0; ut < v; ut++) C[et * 9 + st * v + ut] = Be[(et * v + st) * X.width + ut];
    }
    function le() {
      const X = G.memory.mapU16, be = G.memory.bounds();
      if (!X || !be || !C || !a(x)) return;
      (be.w !== a(P) || be.h !== a(D)) && (I(P, be.w, true), I(D, be.h, true));
      const Le = a(P) * v, Be = a(D) * v;
      (!W || W.width !== Le || W.height !== Be) && (W = new ImageData(Le, Be));
      const et = new Uint32Array(W.data.buffer);
      for (let st = 0; st < a(P); st++) for (let ut = 0; ut < a(D); ut++) {
        let vt = X[st * a(D) + ut] & g;
        vt >= H && (vt = 0);
        const yt = vt * 9, Je = ut * v * Le + st * v;
        for (let dt = 0; dt < v; dt++) for (let sn = 0; sn < v; sn++) et[Je + dt * Le + sn] = C[yt + dt * v + sn];
      }
      (a(x).width !== Le || a(x).height !== Be) && (a(x).width = Le, a(x).height = Be, _e()), a(x).getContext("2d").putImageData(W, 0, 0);
    }
    function _e() {
      if (!a(w) || !a(x) || !a(O) || !a(x).width) return;
      const X = a(w).getBoundingClientRect(), be = Math.min(X.width / a(x).width, X.height / a(x).height), Le = a(x).width * be, Be = a(x).height * be;
      I(_, {
        left: (X.width - Le) / 2,
        top: (X.height - Be) / 2,
        width: Le,
        height: Be
      }, true), I(Fe, be < 1);
      const et = window.devicePixelRatio || 1, st = Math.max(1, Math.round(Le * et)), ut = Math.max(1, Math.round(Be * et));
      (a(O).width !== st || a(O).height !== ut) && (a(O).width = st, a(O).height = ut), We();
    }
    let we = null, Se = null, ze = null, Re = 2654435769;
    function De() {
      return Re ^= Re << 13, Re ^= Re >>> 17, Re ^= Re << 5, (Re >>> 0) / 4294967296;
    }
    function ke() {
      var _a2;
      const X = (_a2 = G.simulator) == null ? void 0 : _a2.micropolis;
      if (!a(M) || !(X == null ? void 0 : X.getDataMap)) {
        we = null;
        return;
      }
      const be = X.getDataMap(a(M).which);
      (be == null ? void 0 : be.data) && (Se = {
        data: [],
        blockSize: be.blockSize,
        width: be.width,
        height: be.height
      }, we = Iw(a(M), be));
    }
    function We() {
      if (!a(O) || !a(O).width) return;
      const X = a(O).getContext("2d"), be = a(O).width, Le = a(O).height;
      if (X.clearRect(0, 0, be, Le), a(M) && we && Se) {
        (!ze || ze.width !== be || ze.height !== Le) && (ze = new ImageData(be, Le));
        const Je = new Uint32Array(ze.data.buffer);
        Je.fill(0);
        const dt = su(a(M).color), sn = su(a(M).negative ?? a(M).color), un = Se.blockSize, yn = Se.height, ot = a(P) / be, dn = a(D) / Le;
        for (let nn = 0; nn < Le; nn++) {
          const fn = Math.floor((nn + 0.5) * dn / un), _n = nn * be;
          for (let hn = 0; hn < be; hn++) {
            const Ln = Math.floor((hn + 0.5) * ot / un), On = we[Ln * yn + fn];
            On !== 0 && De() < Math.abs(On) * Rw && (Je[_n + hn] = On > 0 ? dt : sn);
          }
        }
        X.putImageData(ze, 0, 0);
      }
      const Be = G.mapView;
      if (Be.w <= 0) return;
      const et = be / a(P), st = Le / a(D), ut = window.devicePixelRatio || 1, vt = (Be.x - Be.w / 2) * et, yt = (Be.y - Be.h / 2) * st;
      X.lineWidth = 2 * ut, X.strokeStyle = "rgba(0, 0, 0, 0.7)", X.strokeRect(vt + ut, yt + ut, Be.w * et, Be.h * st), X.lineWidth = 1.5 * ut, X.strokeStyle = "#ffffff", X.strokeRect(vt, yt, Be.w * et, Be.h * st);
    }
    bt(() => {
      G.mapView, We();
    }), bt(() => {
      G.mapRevision, le(), ke();
    }), bt(() => {
      Kn.id, ke(), We();
    });
    let Fe = K(false);
    bt(() => {
      const X = G.quake;
      if (!(!X.strength || !a(w))) return Sl(a(w), X.strength, X.at);
    }), Fr(() => {
      const X = new ResizeObserver(_e);
      a(w) && X.observe(a(w));
      let be = 0, Le = 0;
      return Z().then(() => {
        le(), ke(), _e(), be = window.setInterval(() => {
          le(), ke();
        }, S), Le = window.setInterval(() => {
          a(M) && We();
        }, T);
      }), () => {
        clearInterval(be), clearInterval(Le), X.disconnect();
      };
    });
    function z(X) {
      if (!a(w) || a(_).width <= 0) return null;
      const be = a(w).getBoundingClientRect(), Le = (X.clientX - be.left - a(_).left) / a(_).width * a(P), Be = (X.clientY - be.top - a(_).top) / a(_).height * a(D);
      return [
        Math.max(0, Math.min(a(P), Le)),
        Math.max(0, Math.min(a(D), Be))
      ];
    }
    function V(X) {
      X.preventDefault();
      const be = Math.exp(-X.deltaY * (X.deltaMode === 1 ? 0.05 : 15e-4)), Le = Math.max(0.8, Math.min(1.25, be));
      Bt.dispatch(Le > 1 ? "view.zoom-in" : "view.zoom-out", {
        source: "panel",
        args: {
          factor: Le
        }
      });
    }
    let $ = false;
    function se(X) {
      const be = z(X);
      be && G.panMapTo(be[0], be[1]);
    }
    function pe(X) {
      var _a2;
      X.button === 0 && ($ = true, (_a2 = a(w)) == null ? void 0 : _a2.setPointerCapture(X.pointerId), se(X));
    }
    function ge(X) {
      $ && se(X);
    }
    function Y(X) {
      var _a2;
      $ = false, (_a2 = a(w)) == null ? void 0 : _a2.releasePointerCapture(X.pointerId);
    }
    var ve = Yb(), Q = mt(ve), Xe = L(Q), ee = R(L(Xe), 2), de = R(ee, 2), Me = L(de);
    Me.value = Me.__value = "";
    var Ie = R(Me);
    gt(Ie, 17, () => Qs, (X) => X.id, (X, be) => {
      var Le = zb(), Be = L(Le, true);
      E(Le);
      var et = {};
      ce(() => {
        ae(Be, a(be).label), et !== (et = a(be).id) && (Le.value = (Le.__value = a(be).id) ?? "");
      }), q(X, Le);
    }), E(de);
    var tt;
    vo(de);
    var Ae = R(de, 2);
    {
      var qe = (X) => {
        var be = Vb(), Le = mt(be);
        let Be;
        var et = R(Le, 2);
        {
          var st = (ut) => {
            var vt = Hb();
            let yt;
            ce(() => yt = Tt(vt, "", yt, {
              background: a(M).negative
            })), q(ut, vt);
          };
          Ee(et, (ut) => {
            a(M).negative && ut(st);
          });
        }
        ce(() => Be = Tt(Le, "", Be, {
          background: a(M).color
        })), q(X, be);
      };
      Ee(Ae, (X) => {
        a(M) && X(qe);
      });
    }
    E(Xe);
    var j = R(Xe, 2);
    let he;
    var J = L(j);
    let Ge;
    Gt(J, (X) => I(x, X), () => a(x));
    var je = R(J, 2);
    let Qe;
    Gt(je, (X) => I(O, X), () => a(O)), E(j), Gt(j, (X) => I(w, X), () => a(w)), E(Q);
    var nt = R(Q, 2);
    {
      var it = (X) => {
        {
          let be = oe(() => Pl && a(i));
          El(X, {
            get pie() {
              return t;
            },
            get at() {
              return a(r);
            },
            get pressed() {
              return a(i);
            },
            get lock() {
              return a(be);
            },
            onchoose: f,
            oncancel: b,
            onhighlight: (Le, Be) => c(Be)
          });
        }
      };
      Ee(nt, (X) => {
        a(r) && X(it);
      });
    }
    ce(() => {
      tt !== (tt = Kn.id) && (de.value = (de.__value = Kn.id) ?? "", us(de, Kn.id)), he = Tt(j, "", he, {
        "aspect-ratio": `${a(P) ?? ""} / ${a(D) ?? ""}`
      }), Ge = ct(J, 1, "city svelte-6tafd5", null, Ge, {
        shrunk: a(Fe)
      }), Qe = Tt(je, "", Qe, {
        left: `${a(_).left ?? ""}px`,
        top: `${a(_).top ?? ""}px`,
        width: `${a(_).width ?? ""}px`,
        height: `${a(_).height ?? ""}px`
      });
    }), ie("pointerdown", ee, d), ie("contextmenu", ee, (X) => X.preventDefault()), ie("keydown", ee, h), ie("change", de, (X) => ji(X.currentTarget.value)), ie("pointerdown", j, pe), ie("pointermove", j, ge), ie("pointerup", j, Y), vn("pointercancel", j, Y), vn("wheel", j, V), q(n, ve), Pt();
  }
  Zt([
    "pointerdown",
    "contextmenu",
    "keydown",
    "change",
    "pointermove",
    "pointerup"
  ]);
  var jb = re('<div class="sprite-smoke svelte-1mg280h"></div>'), Xb = re('<div class="sprite-sheet svelte-1mg280h"></div>');
  function lf(n, e) {
    At(e, true);
    const t = oe(() => uv(e.viewport, e.instance)), r = oe(() => bo(e.instance.packId, e.instance.manifestId)), i = oe(() => {
      var _a2, _b2;
      return ((_a2 = a(r)) == null ? void 0 : _a2.frames.find((f) => f.index === e.instance.frame)) ?? ((_b2 = a(r)) == null ? void 0 : _b2.frames[0]);
    }), o = oe(() => e.instance.manifestId === _l);
    var c = Rn(), d = mt(c);
    {
      var h = (f) => {
        var b = Rn(), v = mt(b);
        {
          var g = (T) => {
            var w = jb();
            let x;
            ce(() => x = Tt(w, "", x, {
              left: `${a(t).bounds.x + a(t).bounds.w * 0.25}px`,
              top: `${a(t).bounds.y + a(t).bounds.h * 0.25}px`,
              width: `${a(t).bounds.w * 0.5}px`,
              height: `${a(t).bounds.h * 0.5}px`,
              "background-color": e.instance.tint ?? "#ffffff",
              opacity: e.instance.opacity ?? 0.7,
              "z-index": e.instance.zIndex ?? 50
            })), q(T, w);
          }, S = (T) => {
            var w = Xb();
            let x;
            ce(() => {
              var _a2, _b2;
              return x = Tt(w, "", x, {
                left: `${a(t).bounds.x ?? ""}px`,
                top: `${a(t).bounds.y ?? ""}px`,
                width: `${a(t).bounds.w ?? ""}px`,
                height: `${a(t).bounds.h ?? ""}px`,
                "background-image": `url(${a(r).sheetUrl ?? ""})`,
                "background-position": `-${(((_a2 = a(i)) == null ? void 0 : _a2.atlas.x) ?? 0) * (a(t).bounds.w / a(r).frameWidth)}px -${(((_b2 = a(i)) == null ? void 0 : _b2.atlas.y) ?? 0) * (a(t).bounds.h / a(r).frameHeight)}px`,
                "background-size": `${(a(r).frames.length > 0 ? (a(r).frames[a(r).frames.length - 1].atlas.x + a(r).frameWidth) * (a(t).bounds.w / a(r).frameWidth) : a(t).bounds.w) ?? ""}px ${a(t).bounds.h ?? ""}px`,
                opacity: e.instance.opacity ?? 1,
                "z-index": e.instance.zIndex ?? 10,
                transform: e.instance.heading != null ? `rotate(${e.instance.heading}rad)` : void 0,
                "transform-origin": "center center"
              });
            }), q(T, w);
          };
          Ee(v, (T) => {
            a(o) ? T(g) : T(S, -1);
          });
        }
        q(f, b);
      };
      Ee(d, (f) => {
        a(t) && a(r) && f(h);
      });
    }
    q(n, c), Pt();
  }
  var Gb = re('<div class="head svelte-1qhr7s7"><button type="button" class="step svelte-1qhr7s7" title="Earlier notice">\u2039</button> <span class="count svelte-1qhr7s7"> </span> <button type="button" class="step svelte-1qhr7s7" title="Later notice">\u203A</button> <span class="when svelte-1qhr7s7"> </span></div> <p class="text svelte-1qhr7s7"> </p>', 1), Kb = re('<p class="none">No notices yet. Disasters and other news show here, with a view of the place.</p>'), Jb = re('<div class="sprites svelte-1qhr7s7" aria-hidden="true"></div>'), Zb = re('<span class="follow svelte-1qhr7s7"> </span>'), Qb = re('<div data-panel-body="notice" class="notice svelte-1qhr7s7"><!> <div><canvas aria-label="A live view of the place; press to take the map there" class="svelte-1qhr7s7"></canvas> <!> <!></div></div>');
  function e1(n, e) {
    At(e, true);
    const t = 16, r = 0, i = {
      23: r,
      42: 9,
      20: 18,
      21: 30,
      22: 30,
      41: 30
    }, o = 24, c = oe(() => Wn.current), d = oe(() => Wn.list.length), h = oe(() => Wn.index), f = oe(() => a(c) !== null && a(c).x >= 0 && a(c).y >= 0), b = oe(() => a(c) ? eb(a(c)) : null), v = oe(() => a(b) === Si.monster ? "the monster" : a(b) === Si.tornado ? "the tornado" : a(b) === Si.helicopter ? "the helicopter" : null);
    let g = K(null), S = K(null), T = null, w = o, x = K(false);
    bt(() => {
      const $ = a(c) ? i[a(c).index] ?? o : o;
      I(x, $ === r), a(x) || (w = $), C(), H();
    });
    let O = {
      x: 0,
      y: 0
    }, P = K(false), D = K(null);
    const _ = oe(() => a(D) ? is() : []);
    function M() {
      if (a(b) === null) return null;
      const $ = is().find((Y) => Y.id.startsWith(`engine-${a(b)}-`));
      if (!$) return null;
      const se = bo($.packId, $.manifestId), pe = (se == null ? void 0 : se.frameWidth) ?? 0, ge = (se == null ? void 0 : se.frameHeight) ?? 0;
      return [
        ($.worldX - ($.xHot ?? 0) + pe / 2) / t,
        ($.worldY - ($.yHot ?? 0) + ge / 2) / t
      ];
    }
    function C() {
      var _a2;
      if (!T || !a(S)) return;
      const $ = a(S).getBoundingClientRect();
      if ($.width <= 0 || $.height <= 0) return;
      const se = window.devicePixelRatio || 1;
      if (a(x)) {
        const Y = (_a2 = G.simulator) == null ? void 0 : _a2.micropolisengine, ve = (Y == null ? void 0 : Y.WORLD_W) ?? 120, Q = (Y == null ? void 0 : Y.WORLD_H) ?? 100;
        w = Math.min($.width / ve, $.height / Q);
      }
      const pe = Math.round($.width * se), ge = Math.round($.height * se);
      (a(S).width !== pe || a(S).height !== ge) && (a(S).width = pe, a(S).height = ge), T.setScreenSize($.width, $.height, se, false), T.zoomTo(w * se / (T.atlasTileWidth * 4)), Tr(T, false);
    }
    function H() {
      const $ = G.simulator;
      if (!T || !$ || !a(f) || !a(c) || !$.syncMapViews()) return;
      T.mapData = $.mapData, T.mopData = $.mopData;
      const se = M();
      I(P, se !== null);
      const pe = $.micropolisengine;
      O = se ? {
        x: se[0],
        y: se[1]
      } : a(x) && pe ? {
        x: pe.WORLD_W / 2,
        y: pe.WORLD_H / 2
      } : {
        x: a(c).x + 0.5,
        y: a(c).y + 0.5
      }, T.panTo(O.x, O.y), T.render();
      const ge = a(S).getBoundingClientRect(), Y = w / t, ve = O.x * t, Q = O.y * t;
      I(D, {
        zoom: Y,
        tileWidth: 1,
        tileHeight: 1,
        worldPixelToScreen: ([Xe, ee]) => [
          (Xe - ve) * Y + ge.width / 2,
          (ee - Q) * Y + ge.height / 2
        ]
      }, true);
    }
    let W = Wn.list.length;
    bt(() => {
      const $ = Wn.list;
      $.length > W && $.slice(W).some(tb) ? Wn.newest() : $.length > W && Wn.following && Wn.hold(W - 1), W = $.length;
    }), bt(() => {
      const $ = G.quake;
      if (!(!$.strength || !a(g))) return Sl(a(g), $.strength, $.at);
    }), Fr(() => {
      let $ = 0, se = 0, pe = false;
      const ge = new ResizeObserver(() => {
        C(), H();
      });
      a(g) && ge.observe(a(g));
      let Y = false;
      async function ve() {
        const Xe = G.simulator, ee = Xe == null ? void 0 : Xe.micropolisengine;
        if (!a(S) || !Xe || !ee || !Xe.syncMapViews()) return;
        Y = true;
        const de = Ru(a(S), {
          prefer: [
            "canvas"
          ]
        });
        de && (await de.renderer.initialize(a(S), de.context, Xe.mapData, Xe.mopData, ee.WORLD_W, ee.WORLD_H, t, t, [
          Ku
        ]), !pe && (T = de.renderer, C()));
      }
      const Q = (Xe) => {
        !T && !Y && ve(), T && Xe - se > 50 && (se = Xe, H()), $ = requestAnimationFrame(Q);
      };
      return $ = requestAnimationFrame(Q), () => {
        pe = true, cancelAnimationFrame($), ge.disconnect();
      };
    });
    function Z() {
      G.panMapTo(O.x, O.y, true);
    }
    function le($) {
      $.preventDefault(), I(x, false), w = Math.max(2, Math.min(64, w * ($.deltaY > 0 ? 0.9 : 1.1))), C(), H();
    }
    var _e = Qb(), we = L(_e);
    {
      var Se = ($) => {
        var se = Gb(), pe = mt(se), ge = L(pe), Y = R(ge, 2), ve = L(Y);
        E(Y);
        var Q = R(Y, 2), Xe = R(Q, 2), ee = L(Xe, true);
        E(Xe), E(pe);
        var de = R(pe, 2), Me = L(de, true);
        E(de), ce((Ie, tt) => {
          ge.disabled = a(h) <= 0, ae(ve, `${a(h) + 1} of ${a(d) ?? ""}`), Q.disabled = a(h) >= a(d) - 1, ae(ee, Ie), ae(Me, tt);
        }, [
          () => Ml(a(c).month, a(c).year),
          () => rs(a(c).index)
        ]), ie("click", ge, () => Wn.previous()), ie("click", Q, () => Wn.next()), q($, se);
      }, ze = ($) => {
        var se = Kb();
        q($, se);
      };
      Ee(we, ($) => {
        a(c) ? $(Se) : $(ze, -1);
      });
    }
    var Re = R(we, 2);
    let De;
    var ke = L(Re);
    Gt(ke, ($) => I(S, $), () => a(S));
    var We = R(ke, 2);
    {
      var Fe = ($) => {
        var se = Jb();
        gt(se, 21, () => a(_), (pe) => pe.id, (pe, ge) => {
          lf(pe, {
            get instance() {
              return a(ge);
            },
            get viewport() {
              return a(D);
            }
          });
        }), E(se), q($, se);
      };
      Ee(We, ($) => {
        a(D) && $(Fe);
      });
    }
    var z = R(We, 2);
    {
      var V = ($) => {
        var se = Zb(), pe = L(se, true);
        E(se), ce((ge) => ae(pe, ge), [
          () => a(P) ? `Following ${a(v)}` : `${a(v)[0].toUpperCase()}${a(v).slice(1)} is gone`
        ]), q($, se);
      };
      Ee(z, ($) => {
        a(v) && $(V);
      });
    }
    E(Re), Gt(Re, ($) => I(g, $), () => a(g)), E(_e), ce(() => De = ct(Re, 1, "view svelte-1qhr7s7", null, De, {
      hidden: !a(f)
    })), ie("pointerdown", ke, Z), vn("wheel", ke, le), q(n, _e), Pt();
  }
  Zt([
    "click",
    "pointerdown"
  ]);
  var t1 = re("<option> </option>"), n1 = re('<select class="voice svelte-gb7ov"><option> </option><!></select>');
  function r1(n, e) {
    At(e, true);
    let t = Ct(e, "sample", 3, ""), r = Ct(e, "yours", 3, false);
    Fr(Nr);
    function i(h) {
      r() ? mm(h) : fm(h), speechSynthesis.cancel();
      const f = t() || (r() ? "This is how you will sound." : "This is how the Machine Room will sound.");
      speechSynthesis.speak(r() ? vm(f) : ss(f));
    }
    var o = Rn(), c = mt(o);
    {
      var d = (h) => {
        var f = n1(), b = L(f), v = L(b);
        E(b), b.value = b.__value = "";
        var g = R(b);
        gt(g, 17, () => Et.voices, (T) => T.voiceURI, (T, w) => {
          var x = t1(), O = L(x);
          E(x);
          var P = {};
          ce(() => {
            ae(O, `${a(w).name ?? ""}${a(w).localService ? "" : " (online)"}`), P !== (P = a(w).name) && (x.value = (x.__value = a(w).name) ?? "");
          }), q(T, x);
        }), E(f);
        var S;
        vo(f), ce((T) => {
          fe(f, "aria-label", r() ? "Your voice" : "Voice"), fe(f, "title", r() ? "The voice that says what you type, when the machine reads aloud" : "The voice the Machine Room speaks with, on every page"), ae(v, `Default (${T ?? ""})`), S !== (S = r() ? Et.you : Et.name) && (f.value = (f.__value = r() ? Et.you : Et.name) ?? "", us(f, r() ? Et.you : Et.name));
        }, [
          () => r() ? pm() : hm()
        ]), ie("change", f, (T) => i(T.currentTarget.value)), q(h, f);
      };
      Ee(c, (h) => {
        Et.voices.length && h(d);
      });
    }
    q(n, o), Pt();
  }
  Zt([
    "change"
  ]);
  var i1 = re('<label class="svelte-1vahjyp"> <input type="range" class="svelte-1vahjyp"/> <output class="svelte-1vahjyp"> </output></label>'), s1 = re('<span class="tone svelte-1vahjyp" role="group" aria-label="Volume, speed and pitch"></span>');
  function o1(n, e) {
    At(e, false), Fr(Nr);
    const t = Object.keys(Gr);
    function r() {
      const o = speechSynthesis.speaking || speechSynthesis.pending;
      o && speechSynthesis.cancel();
      const c = () => speechSynthesis.speak(ss("This is how the Machine Room will sound."));
      o ? setTimeout(c, 30) : c();
    }
    _u();
    var i = s1();
    gt(i, 5, () => t, (o) => o, (o, c) => {
      const d = Jh(() => Gr[a(c)]);
      var h = i1(), f = L(h), b = R(f);
      jt(b);
      var v = R(b, 2), g = L(v, true);
      E(v), E(h), ce((S) => {
        fe(h, "title", `${a(d).label ?? ""} of every voice, ${a(d).min ?? ""} to ${a(d).max ?? ""}; ${a(d).normal ?? ""} is normal. Double-click to set it back.`), ae(f, `${a(d).label ?? ""} `), fe(b, "min", a(d).min), fe(b, "max", a(d).max), fe(b, "step", a(d).step), Or(b, Et[a(c)]), ae(g, S);
      }, [
        () => Et[a(c)].toFixed(2)
      ]), ie("input", b, (S) => xc(a(c), Number(S.currentTarget.value))), ie("change", b, r), ie("dblclick", b, () => {
        xc(a(c), a(d).normal), r();
      }), q(o, h);
    }), E(i), q(n, i), Pt();
  }
  Zt([
    "input",
    "change",
    "dblclick"
  ]);
  var a1 = re('<span class="status svelte-2nsgm5"> </span>'), l1 = re(`<div class="sound-settings" data-part="sound-settings" data-panel-body="sound" role="group" aria-label="Sound and speech"><section class="group"><h3 class="group-title">Effects</h3> <div class="indent stack svelte-2nsgm5"><label class="check svelte-2nsgm5"><input type="checkbox"/> Play sound effects</label> <label title="Polite Canadian sorrow: off, a refusal is a quiet boop instead"><input type="checkbox"/> Say "Sorry" when a tool can't</label> <label><span>Volume:</span> <input type="range" min="0" max="1" step="0.05" class="svelte-2nsgm5"/></label></div></section> <section class="group"><h3 class="group-title">Speech</h3> <div class="indent stack svelte-2nsgm5"><label class="check svelte-2nsgm5"><input type="checkbox"/> Speak names of tools and pie items</label> <label><span>Disabled items:</span> <input type="range" min="0" max="1" step="0.05" title="How loud the names of items you cannot choose are" class="svelte-2nsgm5"/></label> <fieldset class="source svelte-2nsgm5"><legend class="svelte-2nsgm5">Spoken with:</legend> <label class="check indent svelte-2nsgm5"><input type="radio" name="speech-source" value="custom"/> Recordings, else the synthesizer</label> <label class="check indent svelte-2nsgm5"><input type="radio" name="speech-source" value="synth"/> The synthesizer only</label></fieldset> <div class="try indent svelte-2nsgm5"><button type="button">Try it</button> <!></div></div></section> <section class="group"><h3 class="group-title">Voice</h3> <div class="indent stack voice svelte-2nsgm5"><!> <!></div></section></div>`);
  function c1(n, e) {
    At(e, false), _u();
    var t = l1(), r = L(t), i = R(L(r), 2), o = L(i), c = L(o);
    jt(c), Cn(), E(o);
    var d = R(o, 2);
    let h;
    var f = L(d);
    jt(f), Cn(), E(d);
    var b = R(d, 2);
    let v;
    var g = R(L(b), 2);
    jt(g), E(b), E(i), E(r);
    var S = R(r, 2), T = R(L(S), 2), w = L(T), x = L(w);
    jt(x), Cn(), E(w);
    var O = R(w, 2);
    let P;
    var D = R(L(O), 2);
    jt(D), E(O);
    var _ = R(O, 2), M = R(L(_), 2), C = L(M);
    jt(C), Cn(), E(M);
    var H = R(M, 2), W = L(H);
    jt(W), Cn(), E(H), E(_);
    var Z = R(_, 2), le = L(Z), _e = R(le, 2);
    {
      var we = (ke) => {
        var We = a1(), Fe = L(We, true);
        E(We), ce(() => ae(Fe, ir.last)), q(ke, We);
      };
      Ee(_e, (ke) => {
        ir.last && ke(we);
      });
    }
    E(Z), E(T), E(S);
    var Se = R(S, 2), ze = R(L(Se), 2), Re = L(ze);
    r1(Re, {
      sample: "Residential"
    });
    var De = R(Re, 2);
    o1(De, {}), E(ze), E(Se), E(t), ce(() => {
      Nn(c, Nt.effects), h = ct(d, 1, "check svelte-2nsgm5", null, h, {
        off: !Nt.effects
      }), Nn(f, Nt.sorry), f.disabled = !Nt.effects, v = ct(b, 1, "slider svelte-2nsgm5", null, v, {
        off: !Nt.effects
      }), Or(g, Nt.volume), g.disabled = !Nt.effects, Nn(x, Nt.speech), P = ct(O, 1, "slider svelte-2nsgm5", null, P, {
        off: !Nt.speech
      }), Or(D, Nt.disabledVolume), D.disabled = !Nt.speech, _.disabled = !Nt.speech, Nn(C, Nt.speechSource === "custom"), Nn(W, Nt.speechSource === "synth"), le.disabled = !Nt.speech;
    }), ie("change", c, (ke) => Wr({
      effects: ke.currentTarget.checked
    })), ie("change", f, (ke) => Wr({
      sorry: ke.currentTarget.checked
    })), ie("input", g, (ke) => Wr({
      volume: Number(ke.currentTarget.value)
    })), ie("change", x, (ke) => Wr({
      speech: ke.currentTarget.checked
    })), ie("input", D, (ke) => Wr({
      disabledVolume: Number(ke.currentTarget.value)
    })), ie("change", C, () => Wr({
      speechSource: "custom"
    })), ie("change", W, () => Wr({
      speechSource: "synth"
    })), ie("click", le, function(...ke) {
      Cm == null ? void 0 : Cm.apply(this, ke);
    }), q(n, t), Pt();
  }
  Zt([
    "change",
    "input",
    "click"
  ]);
  const ka = {
    map: {
      id: "map",
      title: "Map",
      body: qb
    },
    city: {
      id: "city",
      title: "City",
      body: Zw
    },
    speed: {
      id: "speed",
      title: "Speed",
      body: mb
    },
    demand: {
      id: "demand",
      title: "Demand",
      body: td
    },
    budget: {
      id: "budget",
      title: "Budget",
      body: o0
    },
    evaluation: {
      id: "evaluation",
      title: "Evaluation",
      body: xb
    },
    graph: {
      id: "graph",
      title: "Graphs",
      body: Lb
    },
    notice: {
      id: "notice",
      title: "Notice",
      body: e1
    },
    messages: {
      id: "messages",
      title: "Messages",
      body: $b
    },
    options: {
      id: "options",
      title: "Options",
      body: fb
    },
    disasters: {
      id: "disasters",
      title: "Disasters",
      body: ib
    },
    sound: {
      id: "sound",
      title: "Sound",
      body: c1
    }
  };
  var u1 = re('<div class="release svelte-f6d2vr" role="status">Release<br/>to<br/> </div>'), d1 = re('<button type="button" class="chip svelte-f6d2vr"> </button>'), f1 = re(`<section data-shake=""><header role="button" tabindex="0" aria-haspopup="menu" title="Press for the panel's pie: up, down, top, bottom, fit, close" class="svelte-f6d2vr"><h2 class="svelte-f6d2vr"> </h2> <button type="button" class="close svelte-f6d2vr" title="Close">\xD7</button></header> <div><!></div> <div class="edge svelte-f6d2vr" role="separator" aria-orientation="horizontal" title="Drag to resize; double-click for its own height"></div></section>`), h1 = re('<aside><!> <div role="separator" aria-orientation="vertical" aria-label="Resize panels"></div> <nav aria-label="Panels" data-shake=""></nav> <div role="separator" aria-orientation="horizontal" aria-label="Make the panel buttons shorter or taller" title="Drag up to make the panel buttons shorter, all the way to hidden; double-click for their own height"></div> <div></div></aside>'), p1 = re('<div role="separator" aria-orientation="vertical" aria-label="Pull out the panels" title="Pull out the panels"></div> <!> <button type="button" class="toggle svelte-f6d2vr" data-shake=""> </button> <!>', 1);
  function m1(n, e) {
    At(e, true);
    let t = K(null);
    bt(() => {
      py() && sr(() => xi("budget"));
    });
    let r = K(null);
    bt(() => {
      const z = ho.panel;
      ho.at, z && bu().then(() => {
        var _a2;
        const V = (_a2 = a(t)) == null ? void 0 : _a2.querySelector(`[data-stack-panel="${z}"]`);
        V == null ? void 0 : V.scrollIntoView({
          block: "nearest",
          behavior: "smooth"
        }), V == null ? void 0 : V.animate([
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
        }), I(r, z, true), setTimeout(() => I(r, null), 1200);
      });
    });
    const i = "micropolis-strip-height";
    function o() {
      try {
        const z = Number(localStorage.getItem(i));
        return localStorage.getItem(i) !== null && Number.isFinite(z) && z >= 0 ? z : null;
      } catch {
        return null;
      }
    }
    let c = K(It(o())), d = K(null), h = K(false);
    function f(z) {
      I(c, z === null ? null : Math.max(0, Math.round(z)), true);
      try {
        a(c) === null ? localStorage.removeItem(i) : localStorage.setItem(i, String(a(c)));
      } catch {
      }
    }
    function b(z) {
      if (z.button !== 0 || !a(d)) return;
      z.preventDefault();
      const V = z.currentTarget;
      V.setPointerCapture(z.pointerId), I(h, true);
      const $ = z.clientY, se = a(d).getBoundingClientRect().height, pe = a(d).scrollHeight, ge = (ve) => {
        const Q = se + (ve.clientY - $);
        f(Q >= pe ? null : Q);
      }, Y = () => {
        I(h, false), V.removeEventListener("pointermove", ge), V.removeEventListener("pointerup", Y), V.removeEventListener("pointercancel", Y);
      };
      V.addEventListener("pointermove", ge), V.addEventListener("pointerup", Y), V.addEventListener("pointercancel", Y);
    }
    const v = oe(() => a(c) !== null && a(c) < 30);
    let g = K(null);
    bt(() => ($c({
      get: () => {
        var _a2;
        return ((_a2 = a(g)) == null ? void 0 : _a2.scrollTop) ?? 0;
      },
      set: (z) => {
        var _a2;
        return (_a2 = a(g)) == null ? void 0 : _a2.scrollTo({
          top: z,
          behavior: "smooth"
        });
      }
    }), () => $c(null)));
    let S = K(null);
    function T(z) {
      var _a2;
      const V = ja(z, -1) < 0, $ = ja(z, 1) < 0, se = pt.entries.findIndex((ge) => ge.panel === z), pe = (ge, Y, ve = false, Q) => ({
        label: ge,
        action: Y,
        ...Q ? {
          about: Q
        } : {},
        ...ve ? {
          disabled: true
        } : {}
      });
      return Ji({
        count: 6,
        first: 0,
        clockwise: true,
        label: ka[z].title
      }, [
        pe("Up", "up", V, "Up past the panel above"),
        pe("Close", "close", false, "Close this panel"),
        pe("Fit", "fit", ((_a2 = pt.entries[se]) == null ? void 0 : _a2.height) === void 0, "Back to its own height"),
        pe("Down", "down", $, "Down past the panel below"),
        pe("Bottom", "bottom", $, "To the bottom of the stack"),
        pe("Top", "top", V, "To the top of the stack")
      ]);
    }
    bt(() => {
      if (a(S)) return Al();
    });
    function w(z, V) {
      z.button !== 0 && z.button !== 2 || z.target.closest("button") || (z.preventDefault(), z.currentTarget.setPointerCapture(z.pointerId), I(S, {
        id: V,
        pie: T(V),
        at: {
          x: z.clientX,
          y: z.clientY
        },
        pressed: true
      }, true));
    }
    function x(z, V) {
      if (z.key !== "Enter" && z.key !== " " || z.target !== z.currentTarget) return;
      z.preventDefault();
      const $ = z.currentTarget.getBoundingClientRect();
      I(S, {
        id: V,
        pie: T(V),
        at: {
          x: $.left + $.width / 2,
          y: $.top + $.height / 2
        },
        pressed: false
      }, true);
    }
    function O(z, V) {
      var _a2;
      const $ = (_a2 = a(S)) == null ? void 0 : _a2.id;
      if (I(S, null), !(!$ || typeof (V == null ? void 0 : V.action) != "string")) switch (wl(), V.action) {
        case "up":
          Uc($, -1);
          break;
        case "down":
          Uc($, 1);
          break;
        case "top":
          Bc($, "top");
          break;
        case "bottom":
          Bc($, "bottom");
          break;
        case "fit":
          Ki($, null);
          break;
        case "close":
          as($, false);
          break;
      }
    }
    function P() {
      I(S, null), bl();
    }
    function D(z, V) {
      var _a2;
      const $ = z.currentTarget, se = (_a2 = $.parentElement) == null ? void 0 : _a2.querySelector(".body");
      if (!se) return;
      z.preventDefault(), $.setPointerCapture(z.pointerId);
      const pe = z.clientY, ge = se.getBoundingClientRect().height, Y = (Q) => Ki(V, ge + (Q.clientY - pe)), ve = () => {
        $.removeEventListener("pointermove", Y), $.removeEventListener("pointerup", ve);
      };
      $.addEventListener("pointermove", Y), $.addEventListener("pointerup", ve);
    }
    const _ = 60, M = 6;
    let C = K(null), H = K(false);
    function W(z) {
      I(H, true);
      const V = z.currentTarget;
      V.setPointerCapture(z.pointerId);
      const $ = z.clientX, se = pt.width, pe = se <= di;
      I(C, pe ? "close" : null, true);
      const ge = (ve) => {
        const Q = se + ($ - ve.clientX);
        I(C, pe ? Q > di + M ? null : "close" : Q < di - _ ? "close" : null, true), Ns(Q);
      }, Y = () => {
        V.removeEventListener("pointermove", ge), V.removeEventListener("pointerup", Y), V.removeEventListener("pointercancel", Y), a(C) === "close" && (Ns(se), Xs(false)), I(C, null), I(H, false);
      };
      V.addEventListener("pointermove", ge), V.addEventListener("pointerup", Y), V.addEventListener("pointercancel", Y);
    }
    function Z(z) {
      const V = z.target;
      z.button !== 0 || V !== z.currentTarget && !V.classList.contains("panels") || (z.preventDefault(), W(z));
    }
    function le(z) {
      if (pt.shown) return;
      I(H, true);
      const V = z.currentTarget;
      V.setPointerCapture(z.pointerId);
      const $ = z.clientX;
      Ns(di), Xs(true), I(C, "open");
      const se = (ge) => {
        Ns(Math.max(di, $ - ge.clientX));
      }, pe = () => {
        V.removeEventListener("pointermove", se), V.removeEventListener("pointerup", pe), V.removeEventListener("pointercancel", pe), I(C, null), I(H, false);
      };
      V.addEventListener("pointermove", se), V.addEventListener("pointerup", pe), V.addEventListener("pointercancel", pe);
    }
    var _e = p1(), we = mt(_e);
    let Se;
    var ze = R(we, 2);
    {
      var Re = (z) => {
        var V = h1();
        let $, se;
        var pe = L(V);
        {
          var ge = (Ae) => {
            var qe = u1(), j = R(L(qe), 4, true);
            E(qe), ce(() => ae(j, a(C) === "open" ? "Open" : "Close")), q(Ae, qe);
          };
          Ee(pe, (Ae) => {
            a(C) && Ae(ge);
          });
        }
        var Y = R(pe, 2);
        let ve;
        var Q = R(Y, 2);
        let Xe, ee;
        gt(Q, 21, () => pt.entries, (Ae) => Ae.panel, (Ae, qe) => {
          var j = d1(), he = L(j, true);
          E(j), ce(() => {
            fe(j, "aria-pressed", a(qe).open), ae(he, ka[a(qe).panel].title);
          }), ie("click", j, () => ty(a(qe).panel)), q(Ae, j);
        }), E(Q), Gt(Q, (Ae) => I(d, Ae), () => a(d));
        var de = R(Q, 2);
        let Me;
        var Ie = R(de, 2);
        let tt;
        gt(Ie, 23, () => pt.entries, (Ae) => Ae.panel, (Ae, qe) => {
          var j = Rn(), he = mt(j);
          {
            var J = (Ge) => {
              const je = oe(() => ka[a(qe).panel]);
              var Qe = f1();
              let nt;
              var it = L(Qe), X = L(it), be = L(X, true);
              E(X);
              var Le = R(X, 2);
              E(it);
              var Be = R(it, 2);
              let et, st;
              var ut = L(Be);
              Qh(ut, () => a(je).body, (yt, Je) => {
                Je(yt, {});
              }), E(Be);
              var vt = R(Be, 2);
              E(Qe), ce(() => {
                nt = ct(Qe, 1, "panel svelte-f6d2vr", null, nt, {
                  flash: a(r) === a(qe).panel
                }), fe(Qe, "data-stack-panel", a(qe).panel), fe(Qe, "aria-label", a(je).title), fe(it, "aria-label", `${a(je).title ?? ""}: panel menu`), ae(be, a(je).title), fe(Le, "aria-label", `Close ${a(je).title ?? ""}`), et = ct(Be, 1, "body svelte-f6d2vr", null, et, {
                  sized: a(qe).height !== void 0
                }), st = Tt(Be, "", st, {
                  height: a(qe).height !== void 0 ? `${a(qe).height}px` : null
                }), fe(vt, "aria-label", `Resize ${a(je).title ?? ""}`);
              }), ie("pointerdown", it, (yt) => w(yt, a(qe).panel)), ie("keydown", it, (yt) => x(yt, a(qe).panel)), ie("contextmenu", it, (yt) => yt.preventDefault()), ie("click", Le, () => as(a(qe).panel, false)), ie("pointerdown", vt, (yt) => D(yt, a(qe).panel)), ie("dblclick", vt, () => Ki(a(qe).panel, null)), q(Ge, Qe);
            };
            Ee(he, (Ge) => {
              a(qe).open && Ge(J);
            });
          }
          q(Ae, j);
        }), E(Ie), Gt(Ie, (Ae) => I(g, Ae), () => a(g)), E(V), Gt(V, (Ae) => I(t, Ae), () => a(t)), ce(() => {
          $ = ct(V, 1, "stack svelte-f6d2vr", null, $, {
            closing: a(C) === "close",
            opening: a(C) === "open"
          }), fe(V, "aria-label", `${pt.name ?? ""} panels`), se = Tt(V, "", se, {
            width: `${pt.width ?? ""}px`
          }), ve = ct(Y, 1, "resize svelte-f6d2vr", null, ve, {
            active: a(H)
          }), Xe = ct(Q, 1, "strip svelte-f6d2vr", null, Xe, {
            hidden: a(c) === 0
          }), ee = Tt(Q, "", ee, {
            height: a(c) !== null ? `${a(c)}px` : null
          }), Me = ct(de, 1, "strip-edge svelte-f6d2vr", null, Me, {
            active: a(h)
          }), tt = ct(Ie, 1, "panels svelte-f6d2vr", null, tt, {
            "strip-low": a(v)
          });
        }), ie("pointerdown", V, Z), ie("pointerdown", Y, W), ie("pointerdown", de, b), ie("dblclick", de, () => f(null)), vn("wheel", Ie, function(...Ae) {
          ry == null ? void 0 : ry.apply(this, Ae);
        }), q(z, V);
      };
      Ee(ze, (z) => {
        pt.shown && z(Re);
      });
    }
    var De = R(ze, 2), ke = L(De, true);
    E(De);
    var We = R(De, 2);
    {
      var Fe = (z) => {
        {
          let V = oe(() => Pl && a(S).pressed);
          El(z, {
            get pie() {
              return a(S).pie;
            },
            get at() {
              return a(S).at;
            },
            get pressed() {
              return a(S).pressed;
            },
            get lock() {
              return a(V);
            },
            onchoose: O,
            oncancel: P,
            onhighlight: ($, se) => yl(se)
          });
        }
      };
      Ee(We, (z) => {
        a(S) && z(Fe);
      });
    }
    ce(() => {
      Se = ct(we, 1, "grip svelte-f6d2vr", null, Se, {
        active: a(H),
        open: pt.shown
      }), fe(De, "aria-expanded", pt.shown), fe(De, "title", pt.shown ? "Hide the panels" : "Show the panels"), fe(De, "aria-label", pt.shown ? "Hide the panels" : "Show the panels"), ae(ke, pt.shown ? "\xBB" : "\xAB");
    }), ie("pointerdown", we, le), ie("click", De, () => Xs(!pt.shown)), q(n, _e), Pt();
  }
  Zt([
    "pointerdown",
    "click",
    "dblclick",
    "keydown",
    "contextmenu"
  ]);
  var g1 = re('<div class="release svelte-1dqac8y" role="status">Release<br/>to<br/> </div>'), v1 = re('<div class="tool-group-label svelte-1dqac8y"> </div>'), y1 = re('<button type="button"><span class="tool-key svelte-1dqac8y"> </span> <span class="tool-name svelte-1dqac8y"> </span> <span class="tool-price svelte-1dqac8y"> </span></button>'), w1 = re("<!> <!>", 1), b1 = re('<nav aria-label="City tools" data-shake=""><!> <div role="separator" aria-orientation="vertical" aria-label="Resize the tools" title="Drag to resize; double-click for its own width"></div> <h2><button type="button" class="pie-button svelte-1dqac8y" aria-label="Open the tool pie">\u{1F967}</button> Tools</h2> <div></div> <a class="support svelte-1dqac8y" href="https://www.patreon.com/DonHopkins" target="_blank" rel="noopener noreferrer" title="Don Hopkins on Patreon: Micropolis is free software"><span aria-hidden="true">\u{1F64F}</span> Please Support<br/>Free Software <span class="heart svelte-1dqac8y" aria-hidden="true">\u2665</span></a> <div class="info svelte-1dqac8y"><a href="/about.html" target="_blank" rel="noopener" class="svelte-1dqac8y">About</a> <a href="/license.html" target="_blank" rel="noopener" class="svelte-1dqac8y">License</a></div></nav>'), _1 = re('<div role="separator" aria-orientation="vertical" aria-label="Pull out the tools" title="Pull out the tools"></div> <button type="button" class="toggle svelte-1dqac8y" data-shake=""> </button> <!>', 1);
  function S1(n, e) {
    At(e, true);
    function t(C) {
      Ot.setActiveTool(C);
    }
    const r = 4, i = 6;
    let o = K(null), c = K(false), d = K(null), h = K(null), f = K(null), b = K(false), v = K(false);
    bt(() => {
      const C = a(h);
      if (!C) return;
      const H = () => {
        const Z = C.offsetWidth - C.clientWidth;
        if (I(b, Z <= 0 && C.scrollHeight > C.clientHeight, true), Z <= 0) {
          I(f, null);
          return;
        }
        const le = C.style.width;
        C.style.width = "max-content";
        const _e = C.getBoundingClientRect().width;
        C.style.width = le, I(f, Math.ceil(_e + Z), true);
      }, W = new ResizeObserver(H);
      return W.observe(C), H(), () => W.disconnect();
    });
    function g(C) {
      var _a2;
      I(c, true);
      const H = C.currentTarget;
      H.setPointerCapture(C.pointerId);
      const W = C.clientX, Z = Yt.width, le = ((_a2 = a(d)) == null ? void 0 : _a2.getBoundingClientRect().width) ?? Er, _e = le <= Er + 1;
      I(o, _e ? "close" : null, true);
      const we = (ze) => {
        const Re = le + (ze.clientX - W);
        I(o, _e ? Re > Er + i ? null : "close" : Re < Er - r ? "close" : null, true), ui(Re);
      }, Se = () => {
        H.removeEventListener("pointermove", we), H.removeEventListener("pointerup", Se), H.removeEventListener("pointercancel", Se), a(o) === "close" && (ui(Z), js()), I(o, null), I(c, false);
      };
      H.addEventListener("pointermove", we), H.addEventListener("pointerup", Se), H.addEventListener("pointercancel", Se);
    }
    function S(C) {
      const H = C.target;
      C.button !== 0 || H !== C.currentTarget && !H.classList.contains("tools") || (C.preventDefault(), g(C));
    }
    function T(C) {
      if (Yt.shown) return;
      I(c, true);
      const H = C.currentTarget;
      H.setPointerCapture(C.pointerId);
      const W = C.clientX;
      ui(Er), js(), I(o, "open");
      const Z = (_e) => {
        ui(Math.max(Er, _e.clientX - W));
      }, le = () => {
        H.removeEventListener("pointermove", Z), H.removeEventListener("pointerup", le), H.removeEventListener("pointercancel", le), I(o, null), I(c, false);
      };
      H.addEventListener("pointermove", Z), H.addEventListener("pointerup", le), H.addEventListener("pointercancel", le);
    }
    var w = _1(), x = mt(w);
    let O;
    var P = R(x, 2), D = L(P, true);
    E(P);
    var _ = R(P, 2);
    {
      var M = (C) => {
        var H = b1();
        let W, Z;
        var le = L(H);
        {
          var _e = (z) => {
            var V = g1(), $ = R(L(V), 4, true);
            E(V), ce(() => ae($, a(o) === "open" ? "Open" : "Close")), q(z, V);
          };
          Ee(le, (z) => {
            a(o) && z(_e);
          });
        }
        var we = R(le, 2);
        let Se;
        var ze = R(we, 2);
        let Re;
        var De = L(ze);
        Sr(De, (z, V) => xr == null ? void 0 : xr(z, V), () => `The tool pie: every tool around the pointer. Press the right button anywhere on the map, flick toward a tool, let go.
\u2022 Shift-drag (or middle-drag) moves the map.
\u2022 Hold Ctrl to draw straight.
\u2022 Wheel zooms.
\u2022 Space pauses, 1 to 9 set the speed.
\u2022 - and = change the tile set.
\u2022 Know the pie? Drag this palette's edge closed for more map. Press ? for every key.`), Cn(), E(ze);
        var ke = R(ze, 2);
        let We;
        gt(ke, 21, () => hl, (z) => z.id, (z, V) => {
          var $ = w1(), se = mt($);
          {
            var pe = (Y) => {
              var ve = v1(), Q = L(ve, true);
              E(ve), ce(() => ae(Q, a(V).label)), q(Y, ve);
            };
            Ee(se, (Y) => {
              a(V).label && Y(pe);
            });
          }
          var ge = R(se, 2);
          gt(ge, 17, () => a(V).tools, (Y) => Y.id, (Y, ve) => {
            var Q = y1();
            let Xe;
            var ee = L(Q), de = L(ee, true);
            E(ee);
            var Me = R(ee, 2), Ie = L(Me, true);
            E(Me);
            var tt = R(Me, 2), Ae = L(tt, true);
            E(tt), E(Q), ce((qe, j) => {
              Xe = ct(Q, 1, "tool-item svelte-1dqac8y", null, Xe, {
                active: Ot.activeToolId === a(ve).id
              }), Q.disabled = a(ve).disabled, fe(Q, "title", qe), ae(de, a(ve).shortcut ? `${a(ve).shortcut}:` : ""), ae(Ie, a(ve).label), ae(Ae, j);
            }, [
              () => a(ve).disabled ? `${a(ve).label}: not yet` : `${a(ve).shortcut}: ${Du(a(ve))}`,
              () => ml(a(ve))
            ]), ie("click", Q, () => t(a(ve).id)), q(Y, Q);
          }), q(z, $);
        }), E(ke), Gt(ke, (z) => I(h, z), () => a(h));
        var Fe = R(ke, 2);
        Cn(2), E(H), Gt(H, (z) => I(d, z), () => a(d)), ce(() => {
          W = ct(H, 1, "toolbar svelte-1dqac8y", null, W, {
            closing: a(o) === "close",
            opening: a(o) === "open",
            sized: Yt.width !== null
          }), Z = Tt(H, "", Z, {
            width: Yt.width !== null ? `${Yt.width}px` : null,
            "min-width": Yt.width === null && a(f) ? `${a(f)}px` : null
          }), Se = ct(we, 1, "resize svelte-1dqac8y", null, Se, {
            active: a(c)
          }), Re = ct(ze, 1, "title svelte-1dqac8y", null, Re, {
            under: a(v)
          }), We = ct(ke, 1, "tools svelte-1dqac8y", null, We, {
            "overlay-bar": a(b)
          });
        }), ie("pointerdown", H, S), ie("pointerdown", we, g), ie("dblclick", we, () => ui(null)), ie("pointerdown", De, (z) => {
          z.preventDefault(), z.currentTarget.setPointerCapture(z.pointerId), Dc(z.clientX, z.clientY);
        }), ie("contextmenu", De, (z) => z.preventDefault()), ie("keydown", De, (z) => {
          if (z.key !== "Enter" && z.key !== " ") return;
          z.preventDefault();
          const V = z.currentTarget.getBoundingClientRect();
          Dc(V.left + V.width / 2, V.top + V.height / 2);
        }), vn("scroll", ke, (z) => I(v, z.currentTarget.scrollTop > 0)), ie("click", Fe, function(...z) {
          Nm == null ? void 0 : Nm.apply(this, z);
        }), q(C, H);
      };
      Ee(_, (C) => {
        Yt.shown && C(M);
      });
    }
    ce(() => {
      O = ct(x, 1, "grip svelte-1dqac8y", null, O, {
        active: a(c),
        open: Yt.shown
      }), fe(P, "aria-expanded", Yt.shown), fe(P, "title", Yt.shown ? "Hide the tools (the tool pie has them all)" : "Show the tools"), fe(P, "aria-label", Yt.shown ? "Hide the tools" : "Show the tools"), ae(D, Yt.shown ? "\xAB" : "\xBB");
    }), ie("pointerdown", x, T), ie("click", P, function(...C) {
      js == null ? void 0 : js.apply(this, C);
    }), q(n, w), Pt();
  }
  Zt([
    "pointerdown",
    "click",
    "dblclick",
    "contextmenu",
    "keydown"
  ]);
  var k1 = re('<span class="coords svelte-zc36ri"> </span>'), x1 = re('<div data-shake="" aria-live="polite" role="status"><button type="button" class="open svelte-zc36ri" title="Show in the side panel"><span class="message-text svelte-zc36ri"> </span> <!></button></div>');
  function T1(n, e) {
    At(e, true);
    function t() {
      const S = G.messageIndex;
      S < 0 || (af({
        index: S,
        important: G.messageImportant
      }) && Wn.show(S) ? xi("notice") : xi("messages"));
    }
    const r = "Welcome to Micropolis.", i = oe(() => G.messageIndex >= 0 ? rs(G.messageIndex) : r), o = oe(() => G.messageIndex >= 0 && G.messageX >= 0);
    var c = x1();
    let d;
    var h = L(c), f = L(h), b = L(f, true);
    E(f);
    var v = R(f, 2);
    {
      var g = (S) => {
        var T = k1(), w = L(T);
        E(T), ce(() => ae(w, `(${G.messageX ?? ""}, ${G.messageY ?? ""})`)), q(S, T);
      };
      Ee(v, (S) => {
        a(o) && S(g);
      });
    }
    E(h), E(c), ce(() => {
      d = ct(c, 1, "message-bar svelte-zc36ri", null, d, {
        important: G.messageImportant
      }), h.disabled = G.messageIndex < 0, ae(b, a(i));
    }), ie("click", h, t), q(n, c), Pt();
  }
  Zt([
    "click"
  ]);
  const cu = [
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
  ], E1 = [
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
  ], uu = (n) => cu[n - 1] ?? cu[0], Hi = (n) => E1[n - 1] ?? String(n);
  var A1 = re('<div class="zone-panel svelte-149p5rt" data-shake="" role="dialog"><div class="zone-header svelte-149p5rt"><span class="zone-title svelte-149p5rt"> </span> <span class="zone-tile svelte-149p5rt"> </span> <button type="button" class="zone-close svelte-149p5rt">Close</button></div> <dl class="zone-stats svelte-149p5rt"><div class="stat svelte-149p5rt"><dt class="svelte-149p5rt">Density</dt> <dd class="svelte-149p5rt"> </dd></div> <div class="stat svelte-149p5rt"><dt class="svelte-149p5rt">Land value</dt> <dd class="svelte-149p5rt"> </dd></div> <div class="stat svelte-149p5rt"><dt class="svelte-149p5rt">Crime</dt> <dd class="svelte-149p5rt"> </dd></div> <div class="stat svelte-149p5rt"><dt class="svelte-149p5rt">Pollution</dt> <dd class="svelte-149p5rt"> </dd></div> <div class="stat svelte-149p5rt"><dt class="svelte-149p5rt">Growth</dt> <dd class="svelte-149p5rt"> </dd></div></dl></div>');
  function P1(n, e) {
    At(e, true);
    const t = oe(() => G.zoneStatus);
    function r() {
      G.clearZoneStatus();
    }
    var i = Rn(), o = mt(i);
    {
      var c = (d) => {
        var h = A1(), f = L(h), b = L(f), v = L(b, true);
        E(b);
        var g = R(b, 2), S = L(g);
        E(g);
        var T = R(g, 2);
        E(f);
        var w = R(f, 2), x = L(w), O = R(L(x), 2), P = L(O, true);
        E(O), E(x);
        var D = R(x, 2), _ = R(L(D), 2), M = L(_, true);
        E(_), E(D);
        var C = R(D, 2), H = R(L(C), 2), W = L(H, true);
        E(H), E(C);
        var Z = R(C, 2), le = R(L(Z), 2), _e = L(le, true);
        E(le), E(Z);
        var we = R(Z, 2), Se = R(L(we), 2), ze = L(Se, true);
        E(Se), E(we), E(w), E(h), ce((Re, De, ke, We, Fe, z, V) => {
          fe(h, "aria-label", `Zone query: ${Re ?? ""}`), ae(v, De), ae(S, `Tile ${a(t).x ?? ""}, ${a(t).y ?? ""}`), ae(P, ke), ae(M, We), ae(W, Fe), ae(_e, z), ae(ze, V);
        }, [
          () => uu(a(t).tileCategory),
          () => uu(a(t).tileCategory),
          () => Hi(a(t).populationDensity),
          () => Hi(a(t).landValue),
          () => Hi(a(t).crimeRate),
          () => Hi(a(t).pollution),
          () => Hi(a(t).growthRate)
        ]), ie("click", T, r), q(d, h);
      };
      Ee(o, (d) => {
        a(t).visible && Ot.activeToolId === "query" && d(c);
      });
    }
    q(n, i), Pt();
  }
  Zt([
    "click"
  ]);
  class M1 {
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
    deposit(e, t, r, i, o, c, d = 6) {
      const [h, f] = this.worldToLayer(e, t), b = Math.max(1, d / this.scale), v = b * b, g = Math.max(0, Math.floor(h - b)), S = Math.min(this.width - 1, Math.ceil(h + b)), T = Math.max(0, Math.floor(f - b)), w = Math.min(this.height - 1, Math.ceil(f + b));
      for (let x = T; x <= w; x++) for (let O = g; O <= S; O++) {
        const P = O - h, D = x - f;
        if (P * P + D * D > v) continue;
        const _ = 1 - Math.sqrt(P * P + D * D) / b, M = (x * this.width + O) * 4, C = c * _;
        this.data[M] = Math.min(255, this.data[M] + r * C), this.data[M + 1] = Math.min(255, this.data[M + 1] + i * C), this.data[M + 2] = Math.min(255, this.data[M + 2] + o * C), this.data[M + 3] = Math.min(255, this.data[M + 3] + C * 255);
      }
    }
    depositHex(e, t, r, i, o) {
      const c = C1(r);
      this.deposit(e, t, c[0], c[1], c[2], i, o);
    }
    fillFromTileGrid(e, t, r, i, o = 16, c = 16) {
      const d = I1(e, t * r);
      for (let h = 0; h < this.height; h++) for (let f = 0; f < this.width; f++) {
        const b = (f + 0.5) * this.scale / o, v = (h + 0.5) * this.scale / c, g = Math.min(t - 1, Math.max(0, Math.floor(b))), S = Math.min(r - 1, Math.max(0, Math.floor(v))), T = e[S * t + g] ?? 0, w = d > 0 ? T / d : 0, [x, O, P, D] = i(w), _ = (h * this.width + f) * 4;
        this.data[_] = x, this.data[_ + 1] = O, this.data[_ + 2] = P, this.data[_ + 3] = D;
      }
    }
    smooth(e = 1) {
      for (let t = 0; t < e; t++) this.diffuse(1);
    }
    step() {
      this.diffuse(this.fade);
    }
    diffuse(e) {
      const { data: t, scratch: r, width: i, height: o, flow: c } = this;
      for (let d = 1; d < o - 1; d++) for (let h = 1; h < i - 1; h++) {
        const f = (d * i + h) * 4;
        for (let b = 0; b < 4; b++) {
          const v = f + b, g = (t[v - 4] + t[v + 4] + t[v - i * 4] + t[v + i * 4] + t[v]) / 5;
          r[v] = Math.min(255, g * c + t[v] * (1 - c) * e);
        }
      }
      t.set(r);
    }
    getCanvas() {
      return this.canvas || (this.canvas = document.createElement("canvas"), this.canvas.width = this.width, this.canvas.height = this.height, this.ctx = this.canvas.getContext("2d")), this.ctx && this.ctx.putImageData(this.createImageData(), 0, 0), this.canvas;
    }
    getPixelAlpha(e, t) {
      const r = Math.floor(e), i = Math.floor(t);
      return r < 0 || i < 0 || r >= this.width || i >= this.height ? 0 : this.data[(i * this.width + r) * 4 + 3];
    }
    getImageData() {
      return this.createImageData();
    }
    createImageData() {
      const e = new Uint8ClampedArray(this.data);
      return new ImageData(e, this.width, this.height);
    }
  }
  function C1(n) {
    const e = n.replace("#", ""), t = parseInt(e.length === 3 ? e.split("").map((r) => r + r).join("") : e, 16);
    return [
      t >> 16 & 255,
      t >> 8 & 255,
      t & 255
    ];
  }
  function I1(n, e) {
    let t = 0;
    for (let r = 0; r < e; r++) {
      const i = n[r] ?? 0;
      i > t && (t = i);
    }
    return t;
  }
  const Ai = /* @__PURE__ */ new Map();
  function R1(n, e, t, r) {
    let i = Ai.get(n);
    return i || (i = {
      layer: new M1(n, {
        worldWidth: e,
        worldHeight: t,
        scale: 2,
        flow: (r == null ? void 0 : r.flow) ?? 0.4,
        fade: (r == null ? void 0 : r.fade) ?? 0.988
      }),
      blend: (r == null ? void 0 : r.blend) ?? "source-over",
      animate: r == null ? void 0 : r.animate
    }, Ai.set(n, i)), i.layer;
  }
  function L1(n) {
    var _a2;
    return (_a2 = Ai.get(n)) == null ? void 0 : _a2.layer;
  }
  function O1(n, e, t, r = "source-over") {
    const i = e.getCanvas(), o = t.screenToWorldPixel([
      0,
      0
    ]), c = t.screenToWorldPixel([
      t.screenWidth,
      t.screenHeight
    ]), d = Math.max(0, Math.min(o[0], c[0])), h = Math.max(0, Math.min(o[1], c[1])), f = Math.min(e.worldWidth, Math.max(o[0], c[0])), b = Math.min(e.worldHeight, Math.max(o[1], c[1])), v = Math.floor(d / e.scale), g = Math.floor(h / e.scale), S = Math.max(1, Math.ceil((f - d) / e.scale)), T = Math.max(1, Math.ceil((b - h) / e.scale)), [w, x] = t.worldPixelToScreen([
      d,
      h
    ]), [O, P] = t.worldPixelToScreen([
      f,
      b
    ]), D = O - w, _ = P - x;
    n.save(), n.globalCompositeOperation = r, n.drawImage(i, v, g, S, T, w, x, D, _), n.restore();
  }
  function F1() {
    for (const n of Ai.values()) n.animate && n.layer.step();
  }
  function N1() {
    return [
      ...Ai.keys()
    ];
  }
  function D1(n) {
    var _a2;
    return ((_a2 = Ai.get(n)) == null ? void 0 : _a2.blend) ?? "source-over";
  }
  var U1 = re('<canvas class="atmospheric-layer-canvas svelte-kh3ffg" aria-hidden="true"></canvas>');
  function B1(n, e) {
    At(e, true);
    let t = K(null);
    function r() {
      if (!a(t)) return;
      const c = a(t).getContext("2d");
      if (c) {
        c.clearRect(0, 0, a(t).width, a(t).height);
        for (const d of N1()) {
          const h = L1(d);
          h && O1(c, h, e.viewport, D1(d));
        }
      }
    }
    bt(() => {
      e.viewport.panX, e.viewport.panY, e.viewport.zoom, e.viewport.screenWidth, e.viewport.screenHeight, r();
    }), bt(() => {
      a(t) && (a(t).width = e.viewport.screenWidth, a(t).height = e.viewport.screenHeight, r());
    });
    var i = {
      refresh: r
    }, o = U1();
    return Gt(o, (c) => I(t, c), () => a(t)), q(n, o), Pt(i);
  }
  function $1(n, e) {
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
    const i = [];
    for (let o = 0; o < r.length; o++) {
      const c = r[o];
      if (!c || c.frame === 0) continue;
      const d = sv(e, c.type);
      d && i.push({
        id: `engine-${c.type}-${o}`,
        source: "engine",
        manifestId: d.id,
        packId: e,
        frame: c.frame - 1,
        worldX: c.x + (c.xOffset ?? 0),
        worldY: c.y + (c.yOffset ?? 0),
        xHot: 0,
        yHot: 0
      });
    }
    return i;
  }
  const du = {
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
  }, W1 = 6, z1 = 2;
  function cf(n, e, t, r) {
    const i = [];
    let o = e;
    const c = n.toUpperCase();
    for (const d of c) {
      const h = du[d] ?? du[" "];
      for (const f of h) {
        for (const [b, v] of f) i.push({
          x: o + b * r,
          y: t + v * r
        });
        if (i.length > 0) {
          const b = i[i.length - 1];
          i.push({
            x: b.x,
            y: b.y
          });
        }
      }
      o += (W1 + z1) * r;
    }
    return i;
  }
  function uf(n, e) {
    const t = [];
    for (let r = 0; r < n.length - 1; r++) {
      const i = n[r], o = n[r + 1], c = o.x - i.x, d = o.y - i.y, h = Math.hypot(c, d);
      if (h < 0.5) continue;
      const f = Math.atan2(d, c), b = Math.max(1, Math.ceil(h / e));
      for (let v = 0; v < b; v++) {
        const g = v / b;
        t.push({
          x: i.x + c * g,
          y: i.y + d * g,
          heading: f
        });
      }
    }
    if (n.length > 0) {
      const r = n[n.length - 1], i = t[t.length - 1];
      t.push({
        x: r.x,
        y: r.y,
        heading: (i == null ? void 0 : i.heading) ?? 0
      });
    }
    return t;
  }
  const H1 = [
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
  ], V1 = "skywriting-smoke", Hs = 14, Y1 = 0.55, q1 = 8, j1 = 2;
  let fr = K(false), hr = K(960), pr = K(320), mi = K(0), Yl = K("#ff6688"), Cr = K(false), Mn = K(null);
  const fu = /* @__PURE__ */ new Set();
  function df() {
    const n = G.wasmModule, e = 16;
    return {
      w: ((n == null ? void 0 : n.WORLD_W) ?? 120) * e,
      h: ((n == null ? void 0 : n.WORLD_H) ?? 100) * e
    };
  }
  function X1() {
    const { w: n, h: e } = df();
    return R1(V1, n, e, {
      animate: true
    });
  }
  function hu(n, e, t) {
    X1().depositHex(n, e, t, Y1, q1);
  }
  function ff() {
    return I(fr, !a(fr)), a(fr) && I(Mn, null), a(fr);
  }
  function pu() {
    return a(fr);
  }
  function G1(n) {
    if (!a(fr) || n.target instanceof HTMLInputElement || n.target instanceof HTMLTextAreaElement) return false;
    const e = n.key;
    return e === "ArrowLeft" ? (I(hr, a(hr) - Hs), I(mi, Math.PI, true), I(Cr, true), n.preventDefault(), true) : e === "ArrowRight" ? (I(hr, a(hr) + Hs), I(mi, 0), I(Cr, true), n.preventDefault(), true) : e === "ArrowUp" ? (I(pr, a(pr) - Hs), I(mi, -Math.PI / 2), I(Cr, true), n.preventDefault(), true) : e === "ArrowDown" ? (I(pr, a(pr) + Hs), I(mi, Math.PI / 2), I(Cr, true), n.preventDefault(), true) : e === " " ? (I(Cr, true), n.preventDefault(), true) : e.length === 1 && /[a-zA-Z0-9!?.\- ]/.test(e) ? (J1(e), n.preventDefault(), true) : false;
  }
  function K1(n) {
    return a(fr) ? n.key === " " ? (I(Cr, false), true) : [
      "ArrowLeft",
      "ArrowRight",
      "ArrowUp",
      "ArrowDown"
    ].includes(n.key) ? (I(Cr, false), true) : false : false;
  }
  function J1(n) {
    const t = cf(n, a(hr), a(pr), 12), r = uf(t, 4);
    r.length !== 0 && I(Mn, {
      text: n,
      color: a(Yl),
      path: r,
      index: 0
    }, true);
  }
  function hf(n, e = {}) {
    const { w: t, h: r } = df(), i = e.pixelScale ?? 12, o = cf(n, e.centerWorldX ?? t * 0.15, e.centerWorldY ?? r * 0.2, i), c = uf(o, 4);
    c.length !== 0 && (I(hr, c[0].x, true), I(pr, c[0].y, true), I(Mn, {
      text: n,
      color: e.color ?? a(Yl),
      path: c,
      index: 0
    }, true), pf());
  }
  function Z1() {
    if (F1(), a(fr) && a(Cr) && hu(a(hr), a(pr), a(Yl)), a(Mn)) {
      for (let n = 0; n < j1 && a(Mn).index < a(Mn).path.length; n++) {
        const e = a(Mn).path[a(Mn).index];
        a(Mn).index += 1, I(hr, e.x, true), I(pr, e.y, true), I(mi, e.heading, true), hu(e.x, e.y, a(Mn).color);
      }
      a(Mn).index >= a(Mn).path.length && I(Mn, null);
    }
    pf();
  }
  function pf() {
    const n = [];
    (a(fr) || a(Mn)) && n.push({
      id: "skywriting-airplane",
      source: "plugin",
      manifestId: "airplane",
      packId: "classic",
      frame: 2,
      worldX: a(hr),
      worldY: a(pr),
      heading: a(mi),
      zIndex: 100
    }), Qp(n);
  }
  function Q1() {
    const n = G.cityPop;
    for (const e of H1) n >= e.pop && !fu.has(e.pop) && (fu.add(e.pop), hf(e.message, {
      color: e.color
    }));
  }
  var e_ = re("<!> <!>", 1), t_ = re('<div class="software-sprite-layer svelte-ulsoaj" aria-hidden="true"><!></div>');
  function n_(n, e) {
    At(e, true);
    let t = Ct(e, "simulator", 3, null), r = Ct(e, "draw", 3, true), i = K(null);
    const o = oe(is), c = oe(() => e.getViewport() ?? null);
    function d() {
      var _a2, _b2;
      const S = ((_a2 = t()) == null ? void 0 : _a2.micropolis) ?? null;
      S && Zp($1(S, "classic")), Q1(), Z1(), (_b2 = a(i)) == null ? void 0 : _b2.refresh();
    }
    function h(S) {
      if (S.key === "`" || S.key === "F9") {
        const T = ff();
        console.info(`Skywriting pilot: ${T ? "ON" : "OFF"} (arrows + space = smoke, type letters to paint)`), S.preventDefault();
        return;
      }
      pu() && G1(S);
    }
    function f(S) {
      pu() && K1(S);
    }
    bt(() => {
      G.cityPop, G.mapRevision, d();
    }), bt(() => {
      if (typeof requestAnimationFrame > "u") return;
      let S = 0;
      const T = () => {
        d(), S = requestAnimationFrame(T);
      };
      return S = requestAnimationFrame(T), () => cancelAnimationFrame(S);
    });
    var b = t_();
    vn("keydown", Lr, h), vn("keyup", Lr, f);
    var v = L(b);
    {
      var g = (S) => {
        var T = e_(), w = mt(T);
        Gt(B1(w, {
          get viewport() {
            return a(c);
          }
        }), (P) => I(i, P, true), () => a(i));
        var x = R(w, 2);
        {
          var O = (P) => {
            var D = Rn(), _ = mt(D);
            gt(_, 17, () => a(o), (M) => M.id, (M, C) => {
              lf(M, {
                get instance() {
                  return a(C);
                },
                get viewport() {
                  return a(c);
                }
              });
            }), q(P, D);
          };
          Ee(x, (P) => {
            r() && P(O);
          });
        }
        q(S, T);
      };
      Ee(v, (S) => {
        a(c) && S(g);
      });
    }
    E(b), q(n, b), Pt();
  }
  var r_ = re("<div></div>"), i_ = re('<div class="cursor-label svelte-fhhs4o"> </div>'), s_ = re('<div class="cursor-avatar svelte-fhhs4o" aria-hidden="true"></div>'), o_ = re("<!> <!> <!>", 1), a_ = re('<div class="cursor-layer-root" aria-hidden="true"></div>'), l_ = re('<div class="cursor-layer-dev svelte-fhhs4o" aria-hidden="true"></div>'), c_ = re("<!> <!>", 1);
  function u_(n, e) {
    At(e, true);
    let t = Ct(e, "backend", 3, "dom"), r = Ct(e, "presences", 19, () => []), i = Ct(e, "dev", 3, false), o = Ct(e, "domFrameRects", 19, () => ({}));
    const c = oe(() => t() === "webgpu" || t() === "both"), d = oe(() => t() === "dom" || t() === "svg" || t() === "both");
    bt(() => {
      a(c) && e.sink && e.sink.setPresences(r());
    });
    const h = It(Rp()), f = oe(() => r().filter((M) => {
      var _a2;
      return M.visible ? (((_a2 = M.representations.dom) == null ? void 0 : _a2.length) ?? 0) > 0 ? true : a(d) && M.anchorSpace === "world-tile" : false;
    }));
    function b(M) {
      var _a2;
      const C = M.playerId, H = [];
      return M.anchorSpace === "world-tile" && H.push(`editing-tool-cursor/${C}/inner/bounds`, `editing-tool-cursor/${C}/outer/bounds`), (M.anchorSpace === "screen" || ((_a2 = M.avatar) == null ? void 0 : _a2.attachTo) === "pointer") && H.push(`pointer-cursors/${C}/hotspot/point`), M.avatar && H.push(`player-avatars/${C}/icon/bounds`), H;
    }
    function v() {
      return [
        ...new Set(r().flatMap((M) => b(M)))
      ];
    }
    function g(M) {
      return M.representations.dom ?? [];
    }
    function S() {
      const M = {};
      for (const C of r()) C.visible && (C.anchorSpace === "world-tile" && C.tile && (M[`editing-tool-cursor/${C.playerId}`] = {
        toolId: C.toolId,
        tileX: C.tile.x,
        tileY: C.tile.y,
        tw: C.tile.w ?? 1,
        th: C.tile.h ?? 1,
        styleId: C.styleId,
        rimPolicy: C.rimPolicy ?? (C.local ? "fat" : "thin")
      }), C.anchorSpace === "world-pixel" && C.worldPx && (M[`world-strokes/${C.playerId}`] = {
        toolId: C.toolId,
        x: C.worldPx.x,
        y: C.worldPx.y,
        stroke: C.stroke
      }), C.screen && (M[`pointer-cursors/${C.playerId}`] = {
        x: C.screen.x,
        y: C.screen.y,
        visible: C.visible
      }), C.avatar && (M[`player-avatars/${C.playerId}`] = {
        spriteId: C.avatar.spriteId,
        attachTo: C.avatar.attachTo
      }));
      return M;
    }
    function T() {
      if (!a(c) || !e.stage) return;
      const M = S();
      Object.keys(M).length > 0 && e.stage.measureWrite({
        op: "write",
        schema_version: 1,
        patches: M
      }), e.stage.render();
      const C = v();
      if (C.length > 0) {
        const H = e.stage.measurePatch(C, h.frame);
        Ip(h, H);
      }
    }
    function w(M) {
      return h.values[M];
    }
    bt(() => {
      r(), e.localPointer, T();
    });
    var x = c_(), O = mt(x);
    {
      var P = (M) => {
        var C = a_();
        gt(C, 21, () => a(f), (H) => H.playerId, (H, W) => {
          var Z = o_(), le = mt(Z);
          {
            var _e = (Fe) => {
              const z = oe(() => o()[a(W).playerId]), V = oe(() => w(`editing-tool-cursor/${a(W).playerId}/outer/bounds`));
              var $ = Rn(), se = mt($);
              {
                var pe = (ge) => {
                  const Y = oe(() => a(z) ?? a(V).bounds);
                  var ve = r_();
                  let Q;
                  ce(() => {
                    Q = ct(ve, 1, "cursor-tool-frame svelte-fhhs4o", null, Q, {
                      local: a(W).local
                    }), Tt(ve, `left:${a(Y).x ?? ""}px; top:${a(Y).y ?? ""}px; width:${a(Y).w ?? ""}px; height:${a(Y).h ?? ""}px;`);
                  }), q(ge, ve);
                };
                Ee(se, (ge) => {
                  var _a2;
                  (a(z) || ((_a2 = a(V)) == null ? void 0 : _a2.bounds)) && ge(pe);
                });
              }
              q(Fe, $);
            }, we = oe(() => g(a(W)).includes("label") || g(a(W)).length === 0 && a(W).anchorSpace === "world-tile");
            Ee(le, (Fe) => {
              a(we) && Fe(_e);
            });
          }
          var Se = R(le, 2);
          {
            var ze = (Fe) => {
              const z = oe(() => w(`editing-tool-cursor/${a(W).playerId}/outer/bounds`));
              var V = Rn(), $ = mt(V);
              {
                var se = (pe) => {
                  var ge = i_(), Y = L(ge, true);
                  E(ge), ce(() => {
                    Tt(ge, `left:${a(z).bounds.x ?? ""}px; top:${a(z).bounds.y + a(z).bounds.h}px;`), ae(Y, a(W).toolId);
                  }), q(pe, ge);
                };
                Ee($, (pe) => {
                  var _a2;
                  ((_a2 = a(z)) == null ? void 0 : _a2.bounds) && pe(se);
                });
              }
              q(Fe, V);
            }, Re = oe(() => g(a(W)).includes("label"));
            Ee(Se, (Fe) => {
              a(Re) && Fe(ze);
            });
          }
          var De = R(Se, 2);
          {
            var ke = (Fe) => {
              const z = oe(() => w(`player-avatars/${a(W).playerId}/icon/bounds`));
              var V = Rn(), $ = mt(V);
              {
                var se = (pe) => {
                  var ge = s_();
                  ce(() => Tt(ge, `left:${a(z).bounds.x ?? ""}px; top:${a(z).bounds.y ?? ""}px; width:${a(z).bounds.w ?? ""}px; height:${a(z).bounds.h ?? ""}px;`)), q(pe, ge);
                };
                Ee($, (pe) => {
                  var _a2;
                  ((_a2 = a(z)) == null ? void 0 : _a2.bounds) && pe(se);
                });
              }
              q(Fe, V);
            }, We = oe(() => g(a(W)).includes("avatar") && a(W).avatar);
            Ee(De, (Fe) => {
              a(We) && Fe(ke);
            });
          }
          q(H, Z);
        }), E(C), q(M, C);
      };
      Ee(O, (M) => {
        a(d) && M(P);
      });
    }
    var D = R(O, 2);
    {
      var _ = (M) => {
        var C = l_();
        ce(() => Tt(C, `left:${e.localPointer.x ?? ""}px; top:${e.localPointer.y ?? ""}px;`)), q(M, C);
      };
      Ee(D, (M) => {
        i() && e.localPointer && !e.stage && M(_);
      });
    }
    q(n, x), Pt();
  }
  const al = "SNAPSHOT.yml", ll = "programs/micropolis/city.mop", mf = "programs/micropolis/city.yml", mu = new TextEncoder(), gu = new TextDecoder();
  function d_(n, e, t, r = {}, i = "micropolis") {
    const o = {
      format: "snapshot",
      version: 1,
      id: i,
      requires: {
        program: "micropolis"
      },
      cycles: t
    }, c = {
      name: e.cityName,
      ...r
    };
    return {
      cycles: t,
      files: [
        [
          al,
          mu.encode(il(o))
        ],
        [
          ll,
          Gs(n, e)
        ],
        [
          mf,
          mu.encode(il(c))
        ]
      ]
    };
  }
  function f_(n, e, t) {
    var _a2;
    const r = (f) => {
      var _a3;
      return (_a3 = t.find(([b]) => b === f)) == null ? void 0 : _a3[1];
    }, i = r(al);
    if (!i) throw new Error(`a snapshot has ${al}`);
    const o = _i(gu.decode(i));
    if ((o == null ? void 0 : o.format) !== "snapshot" || o.version !== 1 || ((_a2 = o.requires) == null ? void 0 : _a2.program) !== "micropolis") throw new Error("not a Micropolis snapshot");
    const c = r(ll);
    if (!c) throw new Error(`the snapshot has no ${ll}`);
    if (!Ja(n, e, c)) throw new Error("the engine could not load the snapshot's city");
    const d = r(mf), h = d ? _i(gu.decode(d)) : {};
    return h.name && e.setCityName(h.name), {
      header: o,
      sidecar: h
    };
  }
  function h_(n, e, t, r) {
    const i = {
      take() {
        const o = r.get();
        return d_(n.micropolisengine, n.micropolis, n.ticks, {
          ...o ? {
            view: o
          } : {},
          tool: r.tool(),
          speed: n.speed.id,
          paused: n.paused
        });
      },
      put(o) {
        const { header: c, sidecar: d } = f_(n.micropolisengine, n.micropolis, o);
        return n.ticks = c.cycles, d.view && r.set(d.view), d.speed && n.setSpeed(Pi(d.speed)), n.syncMapViews(), n.render(), d;
      },
      commands: e,
      log: t,
      ticks: () => n.ticks
    };
    return globalThis.micropolisPort = i, i;
  }
  var p_ = re('<div class="view-container svelte-1cyu9st" role="application" aria-label="Micropolis"><!> <div class="play-main svelte-1cyu9st"><div class="map-stack svelte-1cyu9st"><!> <!> <!> <!> <!> <!> <!></div> <!></div> <!> <!> <!></div>');
  M_ = function(n, e) {
    At(e, true);
    let t = null, r = K(null), i = null, o = K(false);
    const c = Jy();
    let d = K(null), h = K(false);
    bt(() => {
      const Y = () => I(h, !!document.pointerLockElement);
      return document.addEventListener("pointerlockchange", Y), () => document.removeEventListener("pointerlockchange", Y);
    });
    const f = oe(() => {
      var _a2;
      return Ir.open > 0 && (((_a2 = a(r)) == null ? void 0 : _a2.drawsPointer()) ?? false);
    });
    bt(() => {
      if (a(d)) return Al();
    }), bt(() => {
      var _a2;
      (_a2 = a(r)) == null ? void 0 : _a2.liftPointer(a(f)), document.body.classList.toggle("pointer-lifted", a(f));
    });
    function b(Y, ve) {
      I(d, {
        x: Y,
        y: ve
      }, true);
    }
    Nc(b);
    function v(Y, ve) {
      wl(), typeof (ve == null ? void 0 : ve.action) == "string" && Ot.setActiveTool(ve.action), I(d, null);
    }
    function g() {
      bl(), I(d, null);
    }
    function S(Y) {
      const ve = Y.target;
      if (!ve || ve.tagName === "CANVAS" || ve.isContentEditable || ve.tagName === "TEXTAREA" || ve.tagName === "SELECT") return true;
      if (ve.tagName === "INPUT") {
        const Q = ve.type;
        if (![
          "range",
          "checkbox",
          "radio",
          "button",
          "submit",
          "reset"
        ].includes(Q) || Q === "range" && /^(Arrow|Page|Home|End)/.test(Y.key)) return true;
      }
      return !!((Y.key === " " || Y.key === "Enter") && ve.closest('input, button, [role="button"], a'));
    }
    function T(Y) {
      var _a2;
      Y.defaultPrevented || S(Y) || ((_a2 = a(r)) == null ? void 0 : _a2.onkeydown(Y));
    }
    function w(Y) {
      var _a2, _b2;
      ((_a2 = Y.target) == null ? void 0 : _a2.tagName) !== "CANVAS" && ((_b2 = a(r)) == null ? void 0 : _b2.onkeyup(Y));
    }
    let x = K(null);
    bt(() => {
      const Y = G.quake;
      if (!(!Y.strength || !a(x))) return Bv(a(x), Y.strength, Y.at);
    });
    function O(Y) {
      var _a2;
      ((_a2 = Y.target) == null ? void 0 : _a2.closest('input:not([type=range]):not([type=checkbox]):not([type=radio]), textarea, [contenteditable="true"]')) || Y.preventDefault();
    }
    function P() {
      var _a2;
      return ((_a2 = a(r)) == null ? void 0 : _a2.getMapViewport()) ?? null;
    }
    const D = "local", _ = oe(() => {
      Ot.toolRevision, Ot.hoverRevision;
      const Y = Ot.hoverTile, ve = Ot.activeToolId;
      if (!Y) return [];
      const Q = lo(Y[0], Y[1], ve);
      return [
        {
          playerId: D,
          local: true,
          toolId: ve,
          anchorSpace: "world-tile",
          visible: true,
          tile: Q,
          rimPolicy: "fat",
          representations: {
            dom: []
          }
        }
      ];
    }), M = oe(() => {
      var _a2, _b2;
      G.mapCameraRevision, Ot.toolRevision, Ot.hoverRevision;
      const Y = Ot.hoverTile, ve = Ot.activeToolId, Q = (_b2 = (_a2 = a(r)) == null ? void 0 : _a2.getMapViewport) == null ? void 0 : _b2.call(_a2);
      if (!Y || !Q || Q.screenWidth <= 0 || Q.screenHeight <= 0) return {};
      const Xe = lo(Y[0], Y[1], ve), ee = am(Q, Xe.x, Xe.y, Xe.w, Xe.h);
      return ee.w <= 0 || ee.h <= 0 ? {} : {
        [D]: ee
      };
    });
    let C = null, H = null;
    Fr(async () => {
      var _a2;
      if (console.log("MicropolisView: onMount: initializing micropolisengine..."), C = Rm(), H = hy(), i = () => {
        var _a3, _b2;
        (_b2 = (_a3 = a(r)) == null ? void 0 : _a3.render) == null ? void 0 : _b2.call(_a3);
      }, t = await gp(G.engineCallback, i), G.attach(t), t.setPaused(true), t.syncMapViews(), await a(r).initialize(t), I(o, ((_a2 = a(r)) == null ? void 0 : _a2.drawsOverlays()) ?? false, true), h_(t, Bt, Tv, {
        get: () => {
          var _a3;
          return ((_a3 = a(r)) == null ? void 0 : _a3.getView()) ?? null;
        },
        set: (Y) => {
          var _a3;
          return (_a3 = a(r)) == null ? void 0 : _a3.setView(Y);
        },
        tool: () => Ot.activeToolId
      }), t.setPaused(false), console.log("MicropolisView: onMount:", "micropolisSimulator:", t), typeof window < "u") {
        const Y = window;
        Y.micropolisSkywrite = hf, Y.micropolisSkyPilot = ff;
      }
    }), cl(() => {
      console.log("MicropolisView: onDestroy"), C == null ? void 0 : C(), H == null ? void 0 : H(), G.registerMapPan(null), G.registerMapCamera(null), Nc(null), G.registerEarthquake(null), G.detach(), vp(i || void 0);
    });
    var W = p_();
    vn("keydown", Lr, T), vn("keyup", Lr, w);
    var Z = L(W);
    S1(Z, {});
    var le = R(Z, 2), _e = L(le), we = L(_e);
    Gt(Wv(we, {
      onpie: b
    }), (Y) => I(r, Y, true), () => a(r));
    var Se = R(we, 2);
    {
      let Y = oe(() => !a(o));
      n_(Se, {
        getViewport: P,
        get simulator() {
          return t;
        },
        get draw() {
          return a(Y);
        }
      });
    }
    var ze = R(Se, 2);
    {
      var Re = (Y) => {
        u_(Y, {
          backend: "dom",
          get presences() {
            return a(_);
          },
          get domFrameRects() {
            return a(M);
          }
        });
      };
      Ee(ze, (Y) => {
        a(o) || Y(Re);
      });
    }
    var De = R(ze, 2);
    yy(De, {});
    var ke = R(De, 2);
    P1(ke, {});
    var We = R(ke, 2);
    ky(We, {});
    var Fe = R(We, 2);
    {
      var z = (Y) => {
        El(Y, {
          get pie() {
            return c;
          },
          get at() {
            return a(d);
          },
          pressed: true,
          get lock() {
            return Pl;
          },
          onchoose: v,
          oncancel: g,
          onhighlight: (ve, Q) => yl(Q)
        });
      };
      Ee(Fe, (Y) => {
        a(d) && Y(z);
      });
    }
    E(_e);
    var V = R(_e, 2);
    T1(V, {}), E(le);
    var $ = R(le, 2);
    m1($, {});
    var se = R($, 2);
    Qy(se, {});
    var pe = R(se, 2);
    {
      var ge = (Y) => {
        {
          let ve = oe(() => ({
            x: Ir.x,
            y: Ir.y
          }));
          Ky(Y, {
            get rows() {
              return Yo.rows;
            },
            get hotX() {
              return Yo.hotX;
            },
            get hotY() {
              return Yo.hotY;
            },
            get at() {
              return a(ve);
            }
          });
        }
      };
      Ee(pe, (Y) => {
        a(f) && !a(h) && Y(ge);
      });
    }
    E(W), Gt(W, (Y) => I(x, Y), () => a(x)), vn("dragstart", W, (Y) => Y.preventDefault()), ie("contextmenu", W, O), q(n, W), Pt();
  };
  Zt([
    "contextmenu"
  ]);
})();
export {
  M_ as M,
  __tla
};
