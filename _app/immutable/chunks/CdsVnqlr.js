const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./CDYpnzuA.js","./CA9PJL_Y.js"])))=>i.map(i=>d[i]);
var __defProp = Object.defineProperty;
var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
var __publicField = (obj, key, value) => __defNormalProp(obj, typeof key !== "symbol" ? key + "" : key, value);
import { d as $h, a as z, f as ne, c as Rn, e as er } from "./BAyo8LJ7.js";
import { o as Fr, a as cl } from "./Dc8Kb7To.js";
import { q as gu, v as sr, u as vu, G as Wh, aX as zh, h as ns, aP as Hh, aY as Vh, aZ as Yh, a_ as qh, a$ as yu, Q as Mr, Y as dc, b0 as jh, r as P, b as Xh, m as Gh, aw as wu, a8 as q, ae as Rt, w as a, a9 as O, b1 as Ft, p as kt, B as yt, t as ce, a as xt, c as I, s as R, x as oe, aL as Cn, b2 as Lr, f as ft, b3 as Vo, y as Kh, ak as Jh } from "./CA9PJL_Y.js";
import { d as Jt, a as ie, e as bn, s as ae } from "./D2oPMndJ.js";
import { i as Ce } from "./CXdrlzJn.js";
import { b as rn } from "./Tlk7i9BK.js";
import { _ as Zh, p as Et, c as Qh } from "./BjLvNcFg.js";
import { t as ep, s as mt, c as $r } from "./DxIA99IJ.js";
import { d as tp, r as np, c as rp, C as fc, a as ip, t as Ms, p as sp, D as op, b as ap, P as Yo } from "./D2cnA4pD.js";
import { s as pe, r as jt, a as Or, b as Nn } from "./C7jpQuc8.js";
import { e as ht, i as Hs } from "./CDYpnzuA.js";
import { i as bu } from "./BSApA5TW.js";
let E_;
let __tla = (async () => {
  function Sr(n, e, t) {
    gu(() => {
      var r = sr(() => e(n, t == null ? void 0 : t()) || {});
      if (t && (r == null ? void 0 : r.update)) {
        var i = false, o = {};
        vu(() => {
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
  function At(n, e, t, r) {
    var i = n.__style;
    if (ns || i !== e) {
      var o = ep(e, r);
      (!ns || o !== n.getAttribute("style")) && (o == null ? n.removeAttribute("style") : n.style.cssText = o), n.__style = e;
    } else r && (Array.isArray(r) ? (qo(n, t == null ? void 0 : t[0], r[0]), qo(n, t == null ? void 0 : t[1], r[1], "important")) : qo(n, t, r));
    return r;
  }
  function cs(n, e, t = false) {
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
      cs(n, n.__value);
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
    yu(n, "change", (o) => {
      var c = o ? "[selected]" : ":checked", d;
      if (n.multiple) d = [].map.call(n.querySelectorAll(c), Xi);
      else {
        var h = n.querySelector(c) ?? n.querySelector("option:not([disabled])");
        d = h && Xi(h);
      }
      t(d), n.__value = d, Mr !== null && r.add(Mr);
    }), gu(() => {
      var o = e();
      if (n === document.activeElement) {
        var c = Mr;
        if (r.has(c)) return;
      }
      if (cs(n, o, i), i && o === void 0) {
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
    cp() || (dc(false), n.textContent = "", n.append(jh("")));
    try {
      e();
    } finally {
      t && (ns ? P(n) : (dc(true), Xh(n)));
    }
  }
  function dp(n, e, t = e) {
    var r = /* @__PURE__ */ new WeakSet();
    yu(n, "input", async (i) => {
      var o = i ? n.defaultValue : n.value;
      if (o = Xo(n) ? Go(o) : o, t(o), Mr !== null && r.add(Mr), await wu(), o !== (o = e())) {
        var c = n.selectionStart, d = n.selectionEnd, h = n.value.length;
        if (n.value = o ?? "", d !== null) {
          var f = n.value.length;
          c === d && d === h && f > h ? (n.selectionStart = f, n.selectionEnd = f) : (n.selectionStart = c, n.selectionEnd = Math.min(d, f));
        }
      }
    }), (ns && n.defaultValue !== n.value || sr(e) == null && n.value) && (t(Xo(n) ? Go(n.value) : n.value), Mr !== null && r.add(Mr)), vu(() => {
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
  function _u(n) {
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
        for (var ee = U.split(".").slice(0, 3); ee.length < 3; ) ee.push("00");
        return ee = ee.map((me, Ie, Pe) => me.padStart(2, "0")), ee.join("");
      }
      var l = (U) => [
        U / 1e4 | 0,
        (U / 100 | 0) % 100,
        U % 100
      ].join("."), u = 2147483647, p = typeof process < "u" && ((_a3 = process.versions) == null ? void 0 : _a3.node) ? s(process.versions.node) : u;
      if (p < 180300) throw new Error(`This emscripten-generated code requires node v${l(180300)} (detected v${l(p)})`);
      var w = typeof navigator < "u" && navigator.userAgent;
      if (w) {
        var S = w.includes("Safari/") && !w.includes("Chrome/") && w.match(/Version\/(\d+\.?\d*\.?\d*)/) ? s(w.match(/Version\/(\d+\.?\d*\.?\d*)/)[1]) : u;
        if (S < 15e4) throw new Error(`This emscripten-generated code requires Safari v${l(15e4)} (detected v${S})`);
        var A = w.match(/Firefox\/(\d+(?:\.\d+)?)/) ? parseFloat(w.match(/Firefox\/(\d+(?:\.\d+)?)/)[1]) : u;
        if (A < 79) throw new Error(`This emscripten-generated code requires Firefox v79 (detected v${A})`);
        var N = w.match(/Chrome\/(\d+(?:\.\d+)?)/) ? parseFloat(w.match(/Chrome\/(\d+(?:\.\d+)?)/)[1]) : u;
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
      async function p(w) {
        typeof window == "object" ? window.encodeURIComponent(window.location.pathname.substring(0, window.location.pathname.lastIndexOf("/")) + "/") : typeof process > "u" && typeof location < "u" && encodeURIComponent(location.pathname.substring(0, location.pathname.lastIndexOf("/")) + "/");
        var S = "build/micropolisengine.data", A = "micropolisengine.data", N = t.locateFile ? t.locateFile(A, "") : A, U = w.remote_package_size;
        async function ee(we, qe) {
          if (u) {
            var nt = d("fs").readFileSync(we);
            return new Uint8Array(nt).buffer;
          }
          t.dataFileDownloads || (t.dataFileDownloads = {});
          try {
            var Tt = await fetch(we);
          } catch (jn) {
            throw new Error(`Network Error: ${we}`, {
              e: jn
            });
          }
          if (!Tt.ok) throw new Error(`${Tt.status}: ${Tt.url}`);
          const vt = [], Ct = Tt.headers, $t = Number(Ct.get("Content-Length") || qe);
          let nn = 0;
          t.setStatus && t.setStatus("Downloading data...");
          const En = Tt.body.getReader();
          for (; ; ) {
            var { done: Ht, value: ii } = await En.read();
            if (Ht) break;
            vt.push(ii), nn += ii.length, t.dataFileDownloads[we] = {
              loaded: nn,
              total: $t
            };
            let jn = 0, Ps = 0;
            for (const uc of Object.values(t.dataFileDownloads)) jn += uc.loaded, Ps += uc.total;
            t.setStatus && t.setStatus(`Downloading data... (${jn}/${Ps})`);
          }
          const Di = new Uint8Array(vt.map((jn) => jn.length).reduce((jn, Ps) => jn + Ps, 0));
          let cc = 0;
          for (const jn of vt) Di.set(jn, cc), cc += jn.length;
          return Di.buffer;
        }
        var me, Ie = t.getPreloadedPackage && t.getPreloadedPackage(N, U);
        Ie || (me = ee(N, U));
        async function Pe(we) {
          function qe(Ct, $t) {
            if (!Ct) throw new Error($t);
          }
          we.FS_createPath("/", "cities", true, true);
          for (var nt of w.files) {
            var Tt = nt.filename;
            we.addRunDependency(`fp ${Tt}`);
          }
          async function vt(Ct) {
            qe(Ct, "Loading data file failed."), qe(Ct.constructor.name === ArrayBuffer.name, "bad input to processPackageData " + Ct.constructor.name);
            var $t = new Uint8Array(Ct);
            for (var nn of w.files) {
              var En = nn.filename, Ht = $t.subarray(nn.start, nn.end);
              we.FS_createDataFile(En, null, Ht, true, true, true), we.removeRunDependency(`fp ${En}`);
            }
            we.removeRunDependency("datafile_build/micropolisengine.data");
          }
          we.addRunDependency("datafile_build/micropolisengine.data"), we.preloadResults || (we.preloadResults = {}), we.preloadResults[S] = {
            fromCache: false
          }, Ie || (Ie = await me), vt(Ie);
        }
        t.calledRun ? Pe(t) : (t.preRun || (t.preRun = []), t.preRun.push(Pe));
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
    }, b = import.meta.url, y = "";
    function g(s) {
      return t.locateFile ? t.locateFile(s, y) : y + s;
    }
    var k, _;
    if (o) {
      if (!(((_e2 = (_d2 = globalThis.process) == null ? void 0 : _d2.versions) == null ? void 0 : _e2.node) && ((_f2 = globalThis.process) == null ? void 0 : _f2.type) != "renderer")) throw new Error("not compiled for this environment (did you build to HTML and try to run it not on the web, or set ENVIRONMENT to something - like node - and run it someplace else - like on the web?)");
      var v = d("node:fs");
      b.startsWith("file:") && (y = d("node:path").dirname(d("node:url").fileURLToPath(b)) + "/"), _ = (l) => {
        l = C(l) ? new URL(l) : l;
        var u = v.readFileSync(l);
        return x(Buffer.isBuffer(u)), u;
      }, k = async (l, u = true) => {
        l = C(l) ? new URL(l) : l;
        var p = v.readFileSync(l, u ? void 0 : "utf8");
        return x(u ? Buffer.isBuffer(p) : typeof p == "string"), p;
      }, process.argv.length > 1 && process.argv[1].replace(/\\/g, "/"), process.argv.slice(2), f = (l, u) => {
        throw process.exitCode = l, u;
      };
    } else if (!c) if (r || i) {
      try {
        y = new URL(".", b).href;
      } catch {
      }
      if (!(globalThis.window || globalThis.WorkerGlobalScope)) throw new Error("not compiled for this environment (did you build to HTML and try to run it not on the web, or set ENVIRONMENT to something - like node - and run it someplace else - like on the web?)");
      i && (_ = (s) => {
        var l = new XMLHttpRequest();
        return l.open("GET", s, false), l.responseType = "arraybuffer", l.send(null), new Uint8Array(l.response);
      }), k = async (s) => {
        x(!C(s), "readAsync does not work with file:// URLs");
        var l = await fetch(s, {
          credentials: "same-origin"
        });
        if (l.ok) return l.arrayBuffer();
        throw new Error(l.status + " : " + l.url);
      };
    } else throw new Error("environment detection error");
    var T = console.log.bind(console), M = console.error.bind(console);
    x(!c, "shell environment detected but not enabled at build time.  Add `shell` to `-sENVIRONMENT` to enable.");
    var E;
    globalThis.WebAssembly || M("no native wasm support detected");
    var L = false;
    function x(s, l) {
      s || le("Assertion failed" + (l ? ": " + l : ""));
    }
    var C = (s) => s.startsWith("file://");
    function D() {
      var s = Wo();
      x((s & 3) == 0), s == 0 && (s += 4), X[s >> 2] = 34821223, X[s + 4 >> 2] = 2310721022, X[0] = 1668509029;
    }
    function G() {
      if (!L) {
        var s = Wo();
        s == 0 && (s += 4);
        var l = X[s >> 2], u = X[s + 4 >> 2];
        (l != 34821223 || u != 2310721022) && le(`Stack overflow! Stack cookie has been overwritten at ${Ve(s)}, expected hex dwords 0x89BACDFE and 0x2135467, but received ${Ve(u)} ${Ve(l)}`), X[0] != 1668509029 && le("Runtime error: The application has corrupted its heap memory area (address zero)!");
      }
    }
    (() => {
      var s = new Int16Array(1), l = new Int8Array(s.buffer);
      s[0] = 25459, (l[0] !== 115 || l[1] !== 99) && le("Runtime error: expected the system to be little-endian! (Run with -sSUPPORT_BIG_ENDIAN to bypass)");
    })();
    function $(s) {
      Object.getOwnPropertyDescriptor(t, s) || Object.defineProperty(t, s, {
        configurable: true,
        set() {
          le(`Attempt to set \`Module.${s}\` after it has already been processed.  This can happen, for example, when code is injected via '--post-js' rather than '--pre-js'`);
        }
      });
    }
    function Z(s) {
      return () => x(false, `call to '${s}' via reference taken before Wasm module initialization`);
    }
    function fe(s) {
      Object.getOwnPropertyDescriptor(t, s) && le(`\`Module.${s}\` was supplied but \`${s}\` not included in INCOMING_MODULE_JS_API`);
    }
    function ke(s) {
      return s === "FS_createPath" || s === "FS_createDataFile" || s === "FS_createPreloadedFile" || s === "FS_preloadFile" || s === "FS_unlink" || s === "addRunDependency" || s === "FS_createLazyFile" || s === "FS_createDevice" || s === "removeRunDependency";
    }
    function H(s) {
      Q(s);
    }
    function Q(s) {
      Object.getOwnPropertyDescriptor(t, s) || Object.defineProperty(t, s, {
        configurable: true,
        get() {
          var l = `'${s}' was not exported. add it to EXPORTED_RUNTIME_METHODS (see the Emscripten FAQ)`;
          ke(s) && (l += ". Alternatively, forcing filesystem support (-sFORCE_FILESYSTEM) can export this for you"), le(l);
        }
      });
    }
    var se, ge, Te = false;
    function Se() {
      var s = As.buffer;
      je = new Int8Array(s), Oe = new Int16Array(s), Ke = new Uint8Array(s), t.HEAPU16 = ye = new Uint16Array(s), Be = new Int32Array(s), X = new Uint32Array(s), Nt = new Float32Array(s), j = new Float64Array(s), rt = new BigInt64Array(s), We = new BigUint64Array(s);
    }
    x(globalThis.Int32Array && globalThis.Float64Array && Int32Array.prototype.subarray && Int32Array.prototype.set, "JS engine does not provide full typed array support");
    function Me() {
      if (t.preRun) for (typeof t.preRun == "function" && (t.preRun = [
        t.preRun
      ]); t.preRun.length; ) be(t.preRun.shift());
      $("preRun"), ct(Y);
    }
    function Ee() {
      x(!Te), Te = true, G(), !t.noFSInit && !m.initialized && m.init(), ri.__wasm_call_ctors(), m.ignorePermissions = false;
    }
    function ve() {
      if (G(), t.postRun) for (typeof t.postRun == "function" && (t.postRun = [
        t.postRun
      ]); t.postRun.length; ) wt(t.postRun.shift());
      $("postRun"), ct(it);
    }
    function le(s) {
      var _a3;
      (_a3 = t.onAbort) == null ? void 0 : _a3.call(t, s), s = `Aborted(${s})`, M(s), L = true;
      var l = new WebAssembly.RuntimeError(s);
      throw ge == null ? void 0 : ge(l), l;
    }
    function W(s, l) {
      return (...u) => {
        x(Te, `native function \`${s}\` called before runtime initialization`);
        var p = ri[s];
        return x(p, `exported native function \`${s}\` not found`), x(u.length <= l, `native function \`${s}\` called with ${u.length} args but expects ${l}`), p(...u);
      };
    }
    var re;
    function _e() {
      return t.locateFile ? g("micropolisengine.wasm") : new URL("" + new URL("../assets/micropolisengine.B441rtZA.wasm", import.meta.url).href, import.meta.url).href;
    }
    function xe(s) {
      if (s == re && E) return new Uint8Array(E);
      if (_) return _(s);
      throw "both async and sync fetching of the wasm failed";
    }
    async function K(s) {
      if (!E) try {
        var l = await k(s);
        return new Uint8Array(l);
      } catch {
      }
      return xe(s);
    }
    async function Le(s, l) {
      try {
        var u = await K(s), p = await WebAssembly.instantiate(u, l);
        return p;
      } catch (w) {
        M(`failed to asynchronously prepare wasm: ${w}`), C(s) && M(`warning: Loading from a file URI (${s}) is not supported in most browsers. See https://emscripten.org/docs/getting_started/FAQ.html#how-do-i-run-a-local-webserver-for-testing-why-does-my-program-stall-in-downloading-or-preparing`), le(w);
      }
    }
    async function ue(s, l, u) {
      if (!s && !o) try {
        var p = fetch(l, {
          credentials: "same-origin"
        }), w = await WebAssembly.instantiateStreaming(p, u);
        return w;
      } catch (S) {
        M(`wasm streaming compile failed: ${S}`), M("falling back to ArrayBuffer instantiation");
      }
      return Le(l, u);
    }
    function He() {
      var s = {
        env: ac,
        wasi_snapshot_preview1: ac
      };
      return s;
    }
    async function te() {
      function s(A, N) {
        return ri = A.exports, Dh(ri), Se(), ri;
      }
      var l = t;
      function u(A) {
        return x(t === l, "the Module object should not be replaced during async compilation - perhaps the order of HTML elements is wrong?"), l = null, s(A.instance);
      }
      var p = He();
      if (t.instantiateWasm) return new Promise((A, N) => {
        try {
          t.instantiateWasm(p, (U, ee) => {
            A(s(U, ee));
          });
        } catch (U) {
          M(`Module.instantiateWasm callback failed with error: ${U}`), N(U);
        }
      });
      re ?? (re = _e());
      var w = await ue(E, re, p), S = u(w);
      return S;
    }
    class de {
      constructor(l) {
        __publicField(this, "name", "ExitStatus");
        this.message = `Program terminated with exit(${l})`, this.status = l;
      }
    }
    var Oe, Be, rt, je, Nt, j, ye, X, We, Ke, ct = (s) => {
      for (; s.length > 0; ) s.shift()(t);
    }, it = [], wt = (s) => it.push(s), Y = [], be = (s) => Y.push(s), De = true;
    function Ve(s) {
      return x(typeof s == "number", `ptrToString expects a number, got ${typeof s}`), s >>>= 0, "0x" + s.toString(16).padStart(8, "0");
    }
    var Qe = (s) => {
      Qe.shown || (Qe.shown = {}), Qe.shown[s] || (Qe.shown[s] = 1, o && (s = "warning: " + s), M(s));
    }, ut = globalThis.TextDecoder && new TextDecoder(), dt = (s, l, u, p) => {
      var w = l + u;
      if (p) return w;
      for (; s[l] && !(l >= w); ) ++l;
      return l;
    }, Pt = (s, l = 0, u, p) => {
      var w = dt(s, l, u, p);
      if (w - l > 16 && s.buffer && ut) return ut.decode(s.subarray(l, w));
      for (var S = ""; l < w; ) {
        var A = s[l++];
        if (!(A & 128)) {
          S += String.fromCharCode(A);
          continue;
        }
        var N = s[l++] & 63;
        if ((A & 224) == 192) {
          S += String.fromCharCode((A & 31) << 6 | N);
          continue;
        }
        var U = s[l++] & 63;
        if ((A & 240) == 224 ? A = (A & 15) << 12 | N << 6 | U : ((A & 248) != 240 && Qe(`Invalid UTF-8 leading byte ${Ve(A)} encountered when deserializing a UTF-8 string in wasm memory to a JS string!`), A = (A & 7) << 18 | N << 12 | U << 6 | s[l++] & 63), A < 65536) S += String.fromCharCode(A);
        else {
          var ee = A - 65536;
          S += String.fromCharCode(55296 | ee >> 10, 56320 | ee & 1023);
        }
      }
      return S;
    }, Vt = (s, l, u) => (x(typeof s == "number", `UTF8ToString expects a number (got ${typeof s})`), s ? Pt(Ke, s, l, u) : ""), Je = (s, l, u, p) => le(`Assertion failed: ${Vt(s)}, at: ` + [
      l ? Vt(l) : "unknown filename",
      u,
      p ? Vt(p) : "unknown function"
    ]);
    class st {
      constructor(l) {
        this.excPtr = l, this.ptr = l - 24;
      }
      set_type(l) {
        X[this.ptr + 4 >> 2] = l;
      }
      get_type() {
        return X[this.ptr + 4 >> 2];
      }
      set_destructor(l) {
        X[this.ptr + 8 >> 2] = l;
      }
      get_destructor() {
        return X[this.ptr + 8 >> 2];
      }
      set_caught(l) {
        l = l ? 1 : 0, je[this.ptr + 12] = l;
      }
      get_caught() {
        return je[this.ptr + 12] != 0;
      }
      set_rethrown(l) {
        l = l ? 1 : 0, je[this.ptr + 13] = l;
      }
      get_rethrown() {
        return je[this.ptr + 13] != 0;
      }
      init(l, u) {
        this.set_adjusted_ptr(0), this.set_type(l), this.set_destructor(u);
      }
      set_adjusted_ptr(l) {
        X[this.ptr + 16 >> 2] = l;
      }
      get_adjusted_ptr() {
        return X[this.ptr + 16 >> 2];
      }
    }
    var sn = (s, l, u) => {
      var p = new st(s);
      p.init(l, u), x(false, "Exception thrown, but exception catching is not enabled. Compile with -sNO_DISABLE_EXCEPTION_CATCHING or -sEXCEPTION_CATCHING_ALLOWED=[..] to catch.");
    }, un = () => {
      x(ot.varargs != null);
      var s = Be[+ot.varargs >> 2];
      return ot.varargs += 4, s;
    }, vn = un, et = {
      isAbs: (s) => s.charAt(0) === "/",
      splitPath: (s) => {
        var l = /^(\/?|)([\s\S]*?)((?:\.{1,2}|[^\/]+?|)(\.[^.\/]*|))(?:[\/]*)$/;
        return l.exec(s).slice(1);
      },
      normalizeArray: (s, l) => {
        for (var u = 0, p = s.length - 1; p >= 0; p--) {
          var w = s[p];
          w === "." ? s.splice(p, 1) : w === ".." ? (s.splice(p, 1), u++) : u && (s.splice(p, 1), u--);
        }
        if (l) for (; u; u--) s.unshift("..");
        return s;
      },
      normalize: (s) => {
        var l = et.isAbs(s), u = s.slice(-1) === "/";
        return s = et.normalizeArray(s.split("/").filter((p) => !!p), !l).join("/"), !s && !l && (s = "."), s && u && (s += "/"), (l ? "/" : "") + s;
      },
      dirname: (s) => {
        var l = et.splitPath(s), u = l[0], p = l[1];
        return !u && !p ? "." : (p && (p = p.slice(0, -1)), u + p);
      },
      basename: (s) => s && s.match(/([^\/]+|\/)\/*$/)[1],
      join: (...s) => et.normalize(s.join("/")),
      join2: (s, l) => et.normalize(s + "/" + l)
    }, dn = () => {
      if (o) {
        var s = d("node:crypto");
        return (l) => s.randomFillSync(l);
      }
      return (l) => (crypto.getRandomValues(l), 0);
    }, tn = (s) => (tn = dn())(s), fn = {
      resolve: (...s) => {
        for (var l = "", u = false, p = s.length - 1; p >= -1 && !u; p--) {
          var w = p >= 0 ? s[p] : m.cwd();
          if (typeof w != "string") throw new TypeError("Arguments to path.resolve must be strings");
          if (!w) return "";
          l = w + "/" + l, u = et.isAbs(w);
        }
        return l = et.normalizeArray(l.split("/").filter((S) => !!S), !u).join("/"), (u ? "/" : "") + l || ".";
      },
      relative: (s, l) => {
        s = fn.resolve(s).slice(1), l = fn.resolve(l).slice(1);
        function u(ee) {
          for (var me = 0; me < ee.length && ee[me] === ""; me++) ;
          for (var Ie = ee.length - 1; Ie >= 0 && ee[Ie] === ""; Ie--) ;
          return me > Ie ? [] : ee.slice(me, Ie - me + 1);
        }
        for (var p = u(s.split("/")), w = u(l.split("/")), S = Math.min(p.length, w.length), A = S, N = 0; N < S; N++) if (p[N] !== w[N]) {
          A = N;
          break;
        }
        for (var U = [], N = A; N < p.length; N++) U.push("..");
        return U = U.concat(w.slice(A)), U.join("/");
      }
    }, _n = [], hn = (s) => {
      for (var l = 0, u = 0; u < s.length; ++u) {
        var p = s.charCodeAt(u);
        p <= 127 ? l++ : p <= 2047 ? l += 2 : p >= 55296 && p <= 57343 ? (l += 4, ++u) : l += 3;
      }
      return l;
    }, Ln = (s, l, u, p) => {
      if (x(typeof s == "string", `stringToUTF8Array expects a string (got ${typeof s})`), !(p > 0)) return 0;
      for (var w = u, S = u + p - 1, A = 0; A < s.length; ++A) {
        var N = s.codePointAt(A);
        if (N <= 127) {
          if (u >= S) break;
          l[u++] = N;
        } else if (N <= 2047) {
          if (u + 1 >= S) break;
          l[u++] = 192 | N >> 6, l[u++] = 128 | N & 63;
        } else if (N <= 65535) {
          if (u + 2 >= S) break;
          l[u++] = 224 | N >> 12, l[u++] = 128 | N >> 6 & 63, l[u++] = 128 | N & 63;
        } else {
          if (u + 3 >= S) break;
          N > 1114111 && Qe(`Invalid Unicode code point ${Ve(N)} encountered when serializing a JS string to a UTF-8 string in wasm memory! (Valid unicode code points should be in range 0-0x10FFFF).`), l[u++] = 240 | N >> 18, l[u++] = 128 | N >> 12 & 63, l[u++] = 128 | N >> 6 & 63, l[u++] = 128 | N & 63, A++;
        }
      }
      return l[u] = 0, u - w;
    }, On = (s, l, u) => {
      var p = hn(s) + 1, w = new Array(p), S = Ln(s, w, 0, w.length);
      return w.length = S, w;
    }, yr = () => {
      var _a3;
      if (!_n.length) {
        var s = null;
        if (o) {
          var l = 256, u = Buffer.alloc(l), p = 0, w = process.stdin.fd;
          try {
            p = v.readSync(w, u, 0, l);
          } catch (S) {
            if (S.toString().includes("EOF")) p = 0;
            else throw S;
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
        read(s, l, u, p, w) {
          if (!s.tty || !s.tty.ops.get_char) throw new m.ErrnoError(60);
          for (var S = 0, A = 0; A < p; A++) {
            var N;
            try {
              N = s.tty.ops.get_char(s.tty);
            } catch {
              throw new m.ErrnoError(29);
            }
            if (N === void 0 && S === 0) throw new m.ErrnoError(6);
            if (N == null) break;
            S++, l[u + A] = N;
          }
          return S && (s.node.atime = Date.now()), S;
        },
        write(s, l, u, p, w) {
          if (!s.tty || !s.tty.ops.put_char) throw new m.ErrnoError(60);
          try {
            for (var S = 0; S < p; S++) s.tty.ops.put_char(s.tty, l[u + S]);
          } catch {
            throw new m.ErrnoError(29);
          }
          return p && (s.node.mtime = s.node.ctime = Date.now()), S;
        }
      },
      default_tty_ops: {
        get_char(s) {
          return yr();
        },
        put_char(s, l) {
          l === null || l === 10 ? (T(Pt(s.output)), s.output = []) : l != 0 && s.output.push(l);
        },
        fsync(s) {
          var _a3;
          ((_a3 = s.output) == null ? void 0 : _a3.length) > 0 && (T(Pt(s.output)), s.output = []);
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
          l === null || l === 10 ? (M(Pt(s.output)), s.output = []) : l != 0 && s.output.push(l);
        },
        fsync(s) {
          var _a3;
          ((_a3 = s.output) == null ? void 0 : _a3.length) > 0 && (M(Pt(s.output)), s.output = []);
        }
      }
    }, gt = (s) => {
      le("internal error: mmapAlloc called but `emscripten_builtin_memalign` native symbol not exported");
    }, Ae = {
      ops_table: null,
      mount(s) {
        return Ae.createNode(null, "/", 16895, 0);
      },
      createNode(s, l, u, p) {
        if (m.isBlkdev(u) || m.isFIFO(u)) throw new m.ErrnoError(63);
        Ae.ops_table || (Ae.ops_table = {
          dir: {
            node: {
              getattr: Ae.node_ops.getattr,
              setattr: Ae.node_ops.setattr,
              lookup: Ae.node_ops.lookup,
              mknod: Ae.node_ops.mknod,
              rename: Ae.node_ops.rename,
              unlink: Ae.node_ops.unlink,
              rmdir: Ae.node_ops.rmdir,
              readdir: Ae.node_ops.readdir,
              symlink: Ae.node_ops.symlink
            },
            stream: {
              llseek: Ae.stream_ops.llseek
            }
          },
          file: {
            node: {
              getattr: Ae.node_ops.getattr,
              setattr: Ae.node_ops.setattr
            },
            stream: {
              llseek: Ae.stream_ops.llseek,
              read: Ae.stream_ops.read,
              write: Ae.stream_ops.write,
              mmap: Ae.stream_ops.mmap,
              msync: Ae.stream_ops.msync
            }
          },
          link: {
            node: {
              getattr: Ae.node_ops.getattr,
              setattr: Ae.node_ops.setattr,
              readlink: Ae.node_ops.readlink
            },
            stream: {}
          },
          chrdev: {
            node: {
              getattr: Ae.node_ops.getattr,
              setattr: Ae.node_ops.setattr
            },
            stream: m.chrdev_stream_ops
          }
        });
        var w = m.createNode(s, l, u, p);
        return m.isDir(w.mode) ? (w.node_ops = Ae.ops_table.dir.node, w.stream_ops = Ae.ops_table.dir.stream, w.contents = {}) : m.isFile(w.mode) ? (w.node_ops = Ae.ops_table.file.node, w.stream_ops = Ae.ops_table.file.stream, w.usedBytes = 0, w.contents = Ae.emptyFileContents ?? (Ae.emptyFileContents = new Uint8Array(0))) : m.isLink(w.mode) ? (w.node_ops = Ae.ops_table.link.node, w.stream_ops = Ae.ops_table.link.stream) : m.isChrdev(w.mode) && (w.node_ops = Ae.ops_table.chrdev.node, w.stream_ops = Ae.ops_table.chrdev.stream), w.atime = w.mtime = w.ctime = Date.now(), s && (s.contents[l] = w, s.atime = s.mtime = s.ctime = w.atime), w;
      },
      getFileDataAsTypedArray(s) {
        return x(m.isFile(s.mode), "getFileDataAsTypedArray called on non-file"), s.contents.subarray(0, s.usedBytes);
      },
      expandFileStorage(s, l) {
        var u = s.contents.length;
        if (!(u >= l)) {
          var p = 1024 * 1024;
          l = Math.max(l, u * (u < p ? 2 : 1.125) >>> 0), u && (l = Math.max(l, 256));
          var w = Ae.getFileDataAsTypedArray(s);
          s.contents = new Uint8Array(l), s.contents.set(w);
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
          l.size !== void 0 && Ae.resizeFileStorage(s, l.size);
        },
        lookup(s, l) {
          throw new m.ErrnoError(44);
        },
        mknod(s, l, u, p) {
          return Ae.createNode(s, l, u, p);
        },
        rename(s, l, u) {
          var p;
          try {
            p = m.lookupNode(l, u);
          } catch {
          }
          if (p) {
            if (m.isDir(s.mode)) for (var w in p.contents) throw new m.ErrnoError(55);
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
          var p = Ae.createNode(s, l, 41471, 0);
          return p.link = u, p;
        },
        readlink(s) {
          if (!m.isLink(s.mode)) throw new m.ErrnoError(28);
          return s.link;
        }
      },
      stream_ops: {
        read(s, l, u, p, w) {
          var S = s.node.contents;
          if (w >= s.node.usedBytes) return 0;
          var A = Math.min(s.node.usedBytes - w, p);
          return x(A >= 0), l.set(S.subarray(w, w + A), u), A;
        },
        write(s, l, u, p, w, S) {
          if (x(l.subarray, "FS.write expects a TypedArray"), l.buffer === je.buffer && (S = false), !p) return 0;
          var A = s.node;
          return A.mtime = A.ctime = Date.now(), S ? (x(w === 0, "canOwn must imply no weird position inside the file"), A.contents = l.subarray(u, u + p), A.usedBytes = p) : A.usedBytes === 0 && w === 0 ? (A.contents = l.slice(u, u + p), A.usedBytes = p) : (Ae.expandFileStorage(A, w + p), A.contents.set(l.subarray(u, u + p), w), A.usedBytes = Math.max(A.usedBytes, w + p)), p;
        },
        llseek(s, l, u) {
          var p = l;
          if (u === 1 ? p += s.position : u === 2 && m.isFile(s.node.mode) && (p += s.node.usedBytes), p < 0) throw new m.ErrnoError(28);
          return p;
        },
        mmap(s, l, u, p, w) {
          if (!m.isFile(s.node.mode)) throw new m.ErrnoError(43);
          var S, A, N = s.node.contents;
          if (!(w & 2) && N.buffer === je.buffer) A = false, S = N.byteOffset;
          else {
            if (A = true, S = gt(), !S) throw new m.ErrnoError(48);
            N && ((u > 0 || u + l < N.length) && (N.subarray ? N = N.subarray(u, u + l) : N = Array.prototype.slice.call(N, u, u + l)), je.set(N, S));
          }
          return {
            ptr: S,
            allocated: A
          };
        },
        msync(s, l, u, p, w) {
          return Ae.stream_ops.write(s, l, 0, p, u, false), 0;
        }
      }
    }, Wt = (s) => {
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
    }, Zt = (s) => (typeof s == "string" && (s = On(s)), s.subarray || (s = new Uint8Array(s)), s), Qt = (s, l) => {
      var u = 0;
      return s && (u |= 365), l && (u |= 146), u;
    }, Oi = (s) => Vt(sc(s)), Dn = {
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
      var l = await k(s);
      return x(l, `Loading data file "${s}" failed (no arrayBuffer).`), new Uint8Array(l);
    }, J = (...s) => m.createDataFile(...s), Re = (s) => {
      for (var l = s; ; ) {
        if (!Ne[s]) return s;
        s = l + Math.random();
      }
    }, Ye = 0, Xe = null, Ne = {}, pt = null, Mt = (s) => {
      var _a3;
      if (Ye--, (_a3 = t.monitorRunDependencies) == null ? void 0 : _a3.call(t, Ye), x(s, "removeRunDependency requires an ID"), x(Ne[s]), delete Ne[s], Ye == 0 && (pt !== null && (clearInterval(pt), pt = null), Xe)) {
        var l = Xe;
        Xe = null, l();
      }
    }, Yt = (s) => {
      var _a3, _b3;
      Ye++, (_a3 = t.monitorRunDependencies) == null ? void 0 : _a3.call(t, Ye), x(s, "addRunDependency requires an ID"), x(!Ne[s]), Ne[s] = 1, pt === null && globalThis.setInterval && (pt = setInterval(() => {
        if (L) {
          clearInterval(pt), pt = null;
          return;
        }
        var l = false;
        for (var u in Ne) l || (l = true, M("still waiting on run dependencies:")), M(`dependency: ${u}`);
        l && M("(end of list)");
      }, 1e4), (_b3 = pt.unref) == null ? void 0 : _b3.call(pt));
    }, en = [], Un = async (s, l) => {
      typeof Browser < "u" && Browser.init();
      for (var u of en) if (u.canHandle(l)) return x(u.handle.constructor.name === "AsyncFunction", "Filesystem plugin handlers must be async functions (See #24914)"), u.handle(s, l);
      return s;
    }, Fn = async (s, l, u, p, w, S, A, N) => {
      var U = l ? fn.resolve(et.join2(s, l)) : s, ee = Re(`cp ${U}`);
      Yt(ee);
      try {
        var me = u;
        typeof u == "string" && (me = await B(u)), me = await Un(me, U), N == null ? void 0 : N(), S || J(s, l, me, p, w, A);
      } finally {
        Mt(ee);
      }
    }, on = (s, l, u, p, w, S, A, N, U, ee) => {
      Fn(s, l, u, p, w, N, U, ee).then(S).catch(A);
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
          super(Te ? Oi(s) : "");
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
        l.follow_mount ?? (l.follow_mount = true), et.isAbs(s) || (s = m.cwd() + "/" + s);
        e: for (var u = 0; u < 40; u++) {
          for (var p = s.split("/").filter((ee) => !!ee), w = m.root, S = "/", A = 0; A < p.length; A++) {
            var N = A === p.length - 1;
            if (N && l.parent) break;
            if (p[A] !== ".") {
              if (p[A] === "..") {
                if (S = et.dirname(S), m.isRoot(w)) {
                  s = S + "/" + p.slice(A + 1).join("/"), u--;
                  continue e;
                } else w = w.parent;
                continue;
              }
              S = et.join2(S, p[A]);
              try {
                w = m.lookupNode(w, p[A]);
              } catch (ee) {
                if ((ee == null ? void 0 : ee.errno) === 44 && N && l.noent_okay) return {
                  path: S
                };
                throw ee;
              }
              if (m.isMountpoint(w) && (!N || l.follow_mount) && (w = w.mounted.root), m.isLink(w.mode) && (!N || l.follow)) {
                if (!w.node_ops.readlink) throw new m.ErrnoError(52);
                var U = w.node_ops.readlink(w);
                et.isAbs(U) || (U = et.dirname(S) + "/" + U), s = U + "/" + p.slice(A + 1).join("/");
                continue e;
              }
            }
          }
          return {
            path: S,
            node: w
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
        for (var p = m.hashName(s.id, l), w = m.nameTable[p]; w; w = w.name_next) {
          var S = w.name;
          if (w.parent.id === s.id && S === l) return w;
        }
        return m.lookup(s, l);
      },
      createNode(s, l, u, p) {
        x(typeof s == "object");
        var w = new m.FSNode(s, l, u, p);
        return m.hashAddNode(w), w;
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
        } catch (S) {
          return S.errno;
        }
        var w = m.nodePermissions(s, "wx");
        if (w) return w;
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
        return x(l >= -1), s = Object.assign(new m.FSStream(), s), l == -1 && (l = m.nextfd()), s.fd = l, m.streams[l] = s, s;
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
        var p = s == null ? void 0 : s.stream_ops.setattr, w = p ? s : l;
        p ?? (p = l.node_ops.setattr), m.checkOpExists(p, 63), p(w, u);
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
        typeof s == "function" && (l = s, s = false), m.syncFSRequests++, m.syncFSRequests > 1 && M(`warning: ${m.syncFSRequests} FS.syncfs operations in flight at once, probably just doing extra work`);
        var u = m.getMounts(m.root.mount), p = 0;
        function w(N) {
          return x(m.syncFSRequests > 0), m.syncFSRequests--, l(N);
        }
        function S(N) {
          if (N) return S.errored ? void 0 : (S.errored = true, w(N));
          ++p >= u.length && w(null);
        }
        for (var A of u) A.type.syncfs ? A.type.syncfs(A, s, S) : S(null);
      },
      mount(s, l, u) {
        if (typeof s == "string") throw s;
        var p = u === "/", w = !u, S;
        if (p && m.root) throw new m.ErrnoError(10);
        if (!p && !w) {
          var A = m.lookupPath(u, {
            follow_mount: false
          });
          if (u = A.path, S = A.node, m.isMountpoint(S)) throw new m.ErrnoError(10);
          if (!m.isDir(S.mode)) throw new m.ErrnoError(54);
        }
        var N = {
          type: s,
          opts: l,
          mountpoint: u,
          mounts: []
        }, U = s.mount(N);
        return U.mount = N, N.root = U, p ? m.root = U : S && (S.mounted = N, S.mount && S.mount.mounts.push(N)), U;
      },
      unmount(s) {
        var l = m.lookupPath(s, {
          follow_mount: false
        });
        if (!m.isMountpoint(l.node)) throw new m.ErrnoError(28);
        var u = l.node, p = u.mounted, w = m.getMounts(p);
        for (var [S, A] of Object.entries(m.nameTable)) for (; A; ) {
          var N = A.name_next;
          w.includes(A.mount) && m.destroyNode(A), A = N;
        }
        u.mounted = null;
        var U = u.mount.mounts.indexOf(p);
        x(U !== -1), u.mount.mounts.splice(U, 1);
      },
      lookup(s, l) {
        return s.node_ops.lookup(s, l);
      },
      mknod(s, l, u) {
        var p = m.lookupPath(s, {
          parent: true
        }), w = p.node, S = et.basename(s);
        if (!S) throw new m.ErrnoError(28);
        if (S === "." || S === "..") throw new m.ErrnoError(20);
        var A = m.mayCreate(w, S);
        if (A) throw new m.ErrnoError(A);
        if (!w.node_ops.mknod) throw new m.ErrnoError(63);
        return w.node_ops.mknod(w, S, l, u);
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
        for (var w of u) if (w) {
          (p || et.isAbs(s)) && (p += "/"), p += w;
          try {
            m.mkdir(p, l);
          } catch (S) {
            if (S.errno != 20) throw S;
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
        var w = et.basename(l), S = m.mayCreate(p, w);
        if (S) throw new m.ErrnoError(S);
        if (!p.node_ops.symlink) throw new m.ErrnoError(63);
        return p.node_ops.symlink(p, w, s);
      },
      rename(s, l) {
        var u = et.dirname(s), p = et.dirname(l), w = et.basename(s), S = et.basename(l), A, N, U;
        if (A = m.lookupPath(s, {
          parent: true
        }), N = A.node, A = m.lookupPath(l, {
          parent: true
        }), U = A.node, !N || !U) throw new m.ErrnoError(44);
        if (N.mount !== U.mount) throw new m.ErrnoError(75);
        var ee = m.lookupNode(N, w), me = fn.relative(s, p);
        if (me.charAt(0) !== ".") throw new m.ErrnoError(28);
        if (me = fn.relative(l, u), me.charAt(0) !== ".") throw new m.ErrnoError(55);
        var Ie;
        try {
          Ie = m.lookupNode(U, S);
        } catch {
        }
        if (ee !== Ie) {
          var Pe = m.isDir(ee.mode), we = m.mayDelete(N, w, Pe);
          if (we) throw new m.ErrnoError(we);
          if (we = Ie ? m.mayDelete(U, S, Pe) : m.mayCreate(U, S), we) throw new m.ErrnoError(we);
          if (!N.node_ops.rename) throw new m.ErrnoError(63);
          if (m.isMountpoint(ee) || Ie && m.isMountpoint(Ie)) throw new m.ErrnoError(10);
          if (U !== N && (we = m.nodePermissions(N, "w"), we)) throw new m.ErrnoError(we);
          m.hashRemoveNode(ee);
          try {
            N.node_ops.rename(ee, U, S), ee.parent = U;
          } catch (qe) {
            throw qe;
          } finally {
            m.hashAddNode(ee);
          }
        }
      },
      rmdir(s) {
        var l = m.lookupPath(s, {
          parent: true
        }), u = l.node, p = et.basename(s), w = m.lookupNode(u, p), S = m.mayDelete(u, p, true);
        if (S) throw new m.ErrnoError(S);
        if (!u.node_ops.rmdir) throw new m.ErrnoError(63);
        if (m.isMountpoint(w)) throw new m.ErrnoError(10);
        u.node_ops.rmdir(u, p), m.destroyNode(w);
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
        var p = et.basename(s), w = m.lookupNode(u, p), S = m.mayDelete(u, p, false);
        if (S) throw new m.ErrnoError(S);
        if (!u.node_ops.unlink) throw new m.ErrnoError(63);
        if (m.isMountpoint(w)) throw new m.ErrnoError(10);
        u.node_ops.unlink(u, p), m.destroyNode(w);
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
        }), p = u.node, w = m.checkOpExists(p.node_ops.getattr, 63);
        return w(p);
      },
      fstat(s) {
        var l = m.getStreamChecked(s), u = l.node, p = l.stream_ops.getattr, w = p ? l : u;
        return p ?? (p = u.node_ops.getattr), m.checkOpExists(p, 63), p(w);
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
          var w = m.lookupPath(s, {
            follow: !u
          });
          p = w.node;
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
        var w;
        if (typeof s == "string") {
          var S = m.lookupPath(s, {
            follow: !p
          });
          w = S.node;
        } else w = s;
        m.doChown(null, w, p);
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
        }), w = p.node, S = m.checkOpExists(w.node_ops.setattr, 63);
        S(w, {
          atime: l,
          mtime: u
        });
      },
      open(s, l, u = 438) {
        if (s === "") throw new m.ErrnoError(44);
        l = Wt(l), l & 64 ? u = u & 4095 | 32768 : u = 0;
        var p, w;
        if (typeof s == "object") p = s;
        else {
          w = s.endsWith("/");
          var S = m.lookupPath(s, {
            follow: !(l & 131072),
            noent_okay: true
          });
          p = S.node, s = S.path;
        }
        var A = false;
        if (l & 64) if (p) {
          if (l & 128) throw new m.ErrnoError(20);
        } else {
          if (w) throw new m.ErrnoError(31);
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
      read(s, l, u, p, w) {
        if (x(u >= 0), p < 0 || w < 0) throw new m.ErrnoError(28);
        if (m.isClosed(s)) throw new m.ErrnoError(8);
        if ((s.flags & 2097155) === 1) throw new m.ErrnoError(8);
        if (m.isDir(s.node.mode)) throw new m.ErrnoError(31);
        if (!s.stream_ops.read) throw new m.ErrnoError(28);
        var S = typeof w < "u";
        if (!S) w = s.position;
        else if (!s.seekable) throw new m.ErrnoError(70);
        var A = s.stream_ops.read(s, l, u, p, w);
        return S || (s.position += A), A;
      },
      write(s, l, u, p, w, S) {
        if (x(u >= 0), x(l.subarray, "FS.write expects a TypedArray"), p < 0 || w < 0) throw new m.ErrnoError(28);
        if (m.isClosed(s)) throw new m.ErrnoError(8);
        if (!(s.flags & 2097155)) throw new m.ErrnoError(8);
        if (m.isDir(s.node.mode)) throw new m.ErrnoError(31);
        if (!s.stream_ops.write) throw new m.ErrnoError(28);
        s.seekable && s.flags & 1024 && m.llseek(s, 0, 2);
        var A = typeof w < "u";
        if (!A) w = s.position;
        else if (!s.seekable) throw new m.ErrnoError(70);
        var N = s.stream_ops.write(s, l, u, p, w, S);
        return A || (s.position += N), N;
      },
      mmap(s, l, u, p, w) {
        if (p & 2 && !(w & 2) && (s.flags & 2097155) !== 2) throw new m.ErrnoError(2);
        if ((s.flags & 2097155) === 1) throw new m.ErrnoError(2);
        if (!s.stream_ops.mmap) throw new m.ErrnoError(43);
        if (!l) throw new m.ErrnoError(28);
        return s.stream_ops.mmap(s, l, u, p, w);
      },
      msync(s, l, u, p, w) {
        return x(u >= 0), s.stream_ops.msync ? s.stream_ops.msync(s, l, u, p, w) : 0;
      },
      ioctl(s, l, u) {
        if (!s.stream_ops.ioctl) throw new m.ErrnoError(59);
        return s.stream_ops.ioctl(s, l, u);
      },
      readFile(s, l = {}) {
        l.flags = l.flags || 0, l.encoding = l.encoding || "binary", l.encoding !== "utf8" && l.encoding !== "binary" && le(`Invalid encoding type "${l.encoding}"`);
        var u = m.open(s, l.flags), p = m.stat(s), w = p.size, S = new Uint8Array(w);
        return m.read(u, S, 0, w, 0), l.encoding === "utf8" && (S = Pt(S)), m.close(u), S;
      },
      writeFile(s, l, u = {}) {
        u.flags = u.flags || 577;
        var p = m.open(s, u.flags, u.mode);
        l = Zt(l), m.write(p, l, 0, l.byteLength, void 0, u.canOwn), m.close(p);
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
          write: (p, w, S, A, N) => A,
          llseek: () => 0
        }), m.mkdev("/dev/null", m.makedev(1, 3)), Sn.register(m.makedev(5, 0), Sn.default_tty_ops), Sn.register(m.makedev(6, 0), Sn.default_tty1_ops), m.mkdev("/dev/tty", m.makedev(5, 0)), m.mkdev("/dev/tty1", m.makedev(6, 0));
        var s = new Uint8Array(1024), l = 0, u = () => (l === 0 && (tn(s), l = s.byteLength), s[--l]);
        m.createDevice("/dev", "random", u), m.createDevice("/dev", "urandom", u), m.mkdir("/dev/shm"), m.mkdir("/dev/shm/tmp");
      },
      createSpecialDirectories() {
        m.mkdir("/proc");
        var s = m.mkdir("/proc/self");
        m.mkdir("/proc/self/fd"), m.mount({
          mount() {
            var l = m.createNode(s, "fd", 16895, 73);
            return l.stream_ops = {
              llseek: Ae.stream_ops.llseek
            }, l.node_ops = {
              lookup(u, p) {
                var w = +p, S = m.getStreamChecked(w), A = {
                  parent: null,
                  mount: {
                    mountpoint: "fake"
                  },
                  node_ops: {
                    readlink: () => S.path
                  },
                  id: w + 1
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
        var p = m.open("/dev/stdin", 0), w = m.open("/dev/stdout", 1), S = m.open("/dev/stderr", 1);
        x(p.fd === 0, `invalid handle for stdin (${p.fd})`), x(w.fd === 1, `invalid handle for stdout (${w.fd})`), x(S.fd === 2, `invalid handle for stderr (${S.fd})`);
      },
      staticInit() {
        m.nameTable = new Array(4096), m.mount(Ae, {}, "/"), m.createDefaultDirectories(), m.createDefaultDevices(), m.createSpecialDirectories(), m.filesystems = {
          MEMFS: Ae
        };
      },
      init(s, l, u) {
        x(!m.initialized, "FS.init was previously called. If you want to initialize later with custom parameters, remove any earlier calls (note that one is automatically added to the generated code)"), m.initialized = true, s ?? (s = t.stdin), l ?? (l = t.stdout), u ?? (u = t.stderr), m.createStandardStreams(s, l, u);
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
          p.parentExists = true, p.parentPath = u.path, p.parentObject = u.node, p.name = et.basename(s), u = m.lookupPath(s, {
            follow: !l
          }), p.exists = true, p.path = u.path, p.object = u.node, p.name = u.node.name, p.isRoot = u.path === "/";
        } catch (w) {
          p.error = w.errno;
        }
        return p;
      },
      createPath(s, l, u, p) {
        s = typeof s == "string" ? s : m.getPath(s);
        for (var w = l.split("/").reverse(); w.length; ) {
          var S = w.pop();
          if (S) {
            var A = et.join2(s, S);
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
      createFile(s, l, u, p, w) {
        var S = et.join2(typeof s == "string" ? s : m.getPath(s), l), A = Qt(p, w);
        return m.create(S, A);
      },
      createDataFile(s, l, u, p, w, S) {
        var A = l;
        s && (s = typeof s == "string" ? s : m.getPath(s), A = l ? et.join2(s, l) : s);
        var N = Qt(p, w), U = m.create(A, N);
        if (u) {
          u = Zt(u), m.chmod(U, N | 146);
          var ee = m.open(U, 577);
          m.write(ee, u, 0, u.length, 0, S), m.close(ee), m.chmod(U, N);
        }
      },
      createDevice(s, l, u, p) {
        var _a3;
        var w = et.join2(typeof s == "string" ? s : m.getPath(s), l), S = Qt(!!u, !!p);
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
          read(N, U, ee, me, Ie) {
            for (var Pe = 0, we = 0; we < me; we++) {
              var qe;
              try {
                qe = u();
              } catch {
                throw new m.ErrnoError(29);
              }
              if (qe === void 0 && Pe === 0) throw new m.ErrnoError(6);
              if (qe == null) break;
              Pe++, U[ee + we] = qe;
            }
            return Pe && (N.node.atime = Date.now()), Pe;
          },
          write(N, U, ee, me, Ie) {
            for (var Pe = 0; Pe < me; Pe++) try {
              p(U[ee + Pe]);
            } catch {
              throw new m.ErrnoError(29);
            }
            return me && (N.node.mtime = N.node.ctime = Date.now()), Pe;
          }
        }), m.mkdev(w, S, A);
      },
      forceLoadFile(s) {
        if (s.isDevice || s.isFolder || s.link || s.contents) return true;
        if (globalThis.XMLHttpRequest) le("Lazy loading should have been performed (contents set) in createLazyFile, but it was not. Lazy loading only works in web workers. Use --embed-file or --preload-file in emcc on the main thread.");
        else try {
          s.contents = _(s.url);
        } catch {
          throw new m.ErrnoError(29);
        }
      },
      createLazyFile(s, l, u, p, w) {
        class S {
          constructor() {
            __publicField(this, "lengthKnown", false);
            __publicField(this, "chunks", []);
          }
          get(Pe) {
            if (!(Pe > this.length - 1 || Pe < 0)) {
              var we = Pe % this.chunkSize, qe = Pe / this.chunkSize | 0;
              return this.getter(qe)[we];
            }
          }
          setDataGetter(Pe) {
            this.getter = Pe;
          }
          cacheLength() {
            var Pe = new XMLHttpRequest();
            Pe.open("HEAD", u, false), Pe.send(null), Pe.status >= 200 && Pe.status < 300 || Pe.status === 304 || le("Couldn't load " + u + ". Status: " + Pe.status);
            var we = Number(Pe.getResponseHeader("Content-length")), qe, nt = (qe = Pe.getResponseHeader("Accept-Ranges")) && qe === "bytes", Tt = (qe = Pe.getResponseHeader("Content-Encoding")) && qe === "gzip", vt = 1024 * 1024;
            nt || (vt = we);
            var Ct = (nn, En) => {
              nn > En && le("invalid range (" + nn + ", " + En + ") or no bytes requested!"), En > we - 1 && le("only " + we + " bytes available! programmer error!");
              var Ht = new XMLHttpRequest();
              return Ht.open("GET", u, false), we !== vt && Ht.setRequestHeader("Range", "bytes=" + nn + "-" + En), Ht.responseType = "arraybuffer", Ht.overrideMimeType && Ht.overrideMimeType("text/plain; charset=x-user-defined"), Ht.send(null), Ht.status >= 200 && Ht.status < 300 || Ht.status === 304 || le("Couldn't load " + u + ". Status: " + Ht.status), Ht.response !== void 0 ? new Uint8Array(Ht.response || []) : On(Ht.responseText || "");
            }, $t = this;
            $t.setDataGetter((nn) => {
              var En = nn * vt, Ht = (nn + 1) * vt - 1;
              return Ht = Math.min(Ht, we - 1), typeof $t.chunks[nn] > "u" && ($t.chunks[nn] = Ct(En, Ht)), typeof $t.chunks[nn] > "u" && le("doXHR failed!"), $t.chunks[nn];
            }), (Tt || !we) && (vt = we = 1, we = this.getter(0).length, vt = we, T("LazyFiles on gzip forces download of the whole file when length is accessed")), this._length = we, this._chunkSize = vt, this.lengthKnown = true;
          }
          get length() {
            return this.lengthKnown || this.cacheLength(), this._length;
          }
          get chunkSize() {
            return this.lengthKnown || this.cacheLength(), this._chunkSize;
          }
        }
        if (globalThis.XMLHttpRequest) {
          i || le("Cannot do synchronous binary XHRs outside webworkers in modern browsers. Use --embed-file or --preload-file in emcc");
          var A = new S(), N = {
            isDevice: false,
            contents: A
          };
        } else var N = {
          isDevice: false,
          url: u
        };
        var U = m.createFile(s, l, N, p, w);
        N.contents ? U.contents = N.contents : N.url && (U.contents = null, U.url = N.url), Object.defineProperties(U, {
          usedBytes: {
            get: function() {
              return this.contents.length;
            }
          }
        });
        var ee = {};
        for (const [Ie, Pe] of Object.entries(U.stream_ops)) ee[Ie] = (...we) => (m.forceLoadFile(U), Pe(...we));
        function me(Ie, Pe, we, qe, nt) {
          var Tt = Ie.node.contents;
          if (nt >= Tt.length) return 0;
          var vt = Math.min(Tt.length - nt, qe);
          if (x(vt >= 0), Tt.slice) for (var Ct = 0; Ct < vt; Ct++) Pe[we + Ct] = Tt[nt + Ct];
          else for (var Ct = 0; Ct < vt; Ct++) Pe[we + Ct] = Tt.get(nt + Ct);
          return vt;
        }
        return ee.read = (Ie, Pe, we, qe, nt) => (m.forceLoadFile(U), me(Ie, Pe, we, qe, nt)), ee.mmap = (Ie, Pe, we, qe, nt) => {
          m.forceLoadFile(U);
          var Tt = gt();
          if (!Tt) throw new m.ErrnoError(48);
          return me(Ie, je, Tt, Pe, we), {
            ptr: Tt,
            allocated: true
          };
        }, U.stream_ops = ee, U;
      }
    }, ot = {
      calculateAt(s, l, u) {
        if (et.isAbs(l)) return l;
        var p;
        if (s === -100) p = m.cwd();
        else {
          var w = ot.getStreamFromFD(s);
          p = w.path;
        }
        if (l.length == 0) {
          if (!u) throw new m.ErrnoError(44);
          return p;
        }
        return p + "/" + l;
      },
      writeStat(s, l) {
        X[s >> 2] = l.dev, X[s + 4 >> 2] = l.mode, X[s + 8 >> 2] = l.nlink, X[s + 12 >> 2] = l.uid, X[s + 16 >> 2] = l.gid, X[s + 20 >> 2] = l.rdev, rt[s + 24 >> 3] = BigInt(l.size), Be[s + 32 >> 2] = 4096, Be[s + 36 >> 2] = l.blocks;
        var u = l.atime.getTime(), p = l.mtime.getTime(), w = l.ctime.getTime();
        return rt[s + 40 >> 3] = BigInt(Math.floor(u / 1e3)), X[s + 48 >> 2] = u % 1e3 * 1e3 * 1e3, rt[s + 56 >> 3] = BigInt(Math.floor(p / 1e3)), X[s + 64 >> 2] = p % 1e3 * 1e3 * 1e3, rt[s + 72 >> 3] = BigInt(Math.floor(w / 1e3)), X[s + 80 >> 2] = w % 1e3 * 1e3 * 1e3, rt[s + 88 >> 3] = BigInt(l.ino), 0;
      },
      writeStatFs(s, l) {
        X[s + 4 >> 2] = l.bsize, X[s + 60 >> 2] = l.bsize, rt[s + 8 >> 3] = BigInt(l.blocks), rt[s + 16 >> 3] = BigInt(l.bfree), rt[s + 24 >> 3] = BigInt(l.bavail), rt[s + 32 >> 3] = BigInt(l.files), rt[s + 40 >> 3] = BigInt(l.ffree), X[s + 48 >> 2] = l.fsid, X[s + 64 >> 2] = l.flags, X[s + 56 >> 2] = l.namelen;
      },
      doMsync(s, l, u, p, w) {
        if (!m.isFile(l.node.mode)) throw new m.ErrnoError(43);
        if (p & 2) return 0;
        var S = Ke.slice(s, s + u);
        m.msync(l, S, w, u, p);
      },
      getStreamFromFD(s) {
        var l = m.getStreamChecked(s);
        return l;
      },
      varargs: void 0,
      getStr(s) {
        var l = Vt(s);
        return l;
      }
    };
    function ar(s, l, u) {
      ot.varargs = u;
      try {
        var p = ot.getStreamFromFD(s);
        switch (l) {
          case 0: {
            var w = un();
            if (w < 0) return -28;
            for (; m.streams[w]; ) w++;
            var S;
            return S = m.dupStream(p, w), S.fd;
          }
          case 1:
          case 2:
            return 0;
          case 3:
            return p.flags;
          case 4: {
            var w = un();
            return p.flags |= w, 0;
          }
          case 12: {
            var w = vn(), A = 0;
            return Oe[w + A >> 1] = 2, 0;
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
      ot.varargs = u;
      try {
        var p = ot.getStreamFromFD(s);
        switch (l) {
          case 21509:
            return p.tty ? 0 : -59;
          case 21505: {
            if (!p.tty) return -59;
            if (p.tty.ops.ioctl_tcgets) {
              var w = p.tty.ops.ioctl_tcgets(p), S = vn();
              Be[S >> 2] = w.c_iflag || 0, Be[S + 4 >> 2] = w.c_oflag || 0, Be[S + 8 >> 2] = w.c_cflag || 0, Be[S + 12 >> 2] = w.c_lflag || 0;
              for (var A = 0; A < 32; A++) je[S + A + 17] = w.c_cc[A] || 0;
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
              for (var S = vn(), N = Be[S >> 2], U = Be[S + 4 >> 2], ee = Be[S + 8 >> 2], me = Be[S + 12 >> 2], Ie = [], A = 0; A < 32; A++) Ie.push(je[S + A + 17]);
              return p.tty.ops.ioctl_tcsets(p.tty, l, {
                c_iflag: N,
                c_oflag: U,
                c_cflag: ee,
                c_lflag: me,
                c_cc: Ie
              });
            }
            return 0;
          }
          case 21519: {
            if (!p.tty) return -59;
            var S = vn();
            return Be[S >> 2] = 0, 0;
          }
          case 21520:
            return p.tty ? -28 : -59;
          case 21537:
          case 21531: {
            var S = vn();
            return m.ioctl(p, l, S);
          }
          case 21523: {
            if (!p.tty) return -59;
            if (p.tty.ops.ioctl_tiocgwinsz) {
              var Pe = p.tty.ops.ioctl_tiocgwinsz(p.tty), S = vn();
              Oe[S >> 1] = Pe[0], Oe[S + 2 >> 1] = Pe[1];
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
      } catch (we) {
        if (typeof m > "u" || we.name !== "ErrnoError") throw we;
        return -we.errno;
      }
    }
    function kn(s, l, u, p) {
      ot.varargs = p;
      try {
        l = ot.getStr(l), l = ot.calculateAt(s, l);
        var w = p ? un() : 0;
        return m.open(l, u, w).fd;
      } catch (S) {
        if (typeof m > "u" || S.name !== "ErrnoError") throw S;
        return -S.errno;
      }
    }
    var Dr = () => le("native code called abort()"), F = (s) => {
      for (var l = ""; ; ) {
        var u = Ke[s++];
        if (!u) return l;
        l += String.fromCharCode(u);
      }
    }, he = {}, $e = {}, Ze = {}, bt = class extends Error {
      constructor(l) {
        super(l), this.name = "BindingError";
      }
    }, Fe = (s) => {
      throw new bt(s);
    };
    function pn(s, l, u = {}) {
      var p = l.name;
      if (s || Fe(`type "${p}" must have a positive integer typeid pointer`), $e.hasOwnProperty(s)) {
        if (u.ignoreDuplicateRegistrations) return;
        Fe(`Cannot register type '${p}' twice`);
      }
      if ($e[s] = l, delete Ze[s], he.hasOwnProperty(s)) {
        var w = he[s];
        delete he[s], w.forEach((S) => S());
      }
    }
    function tt(s, l, u = {}) {
      return pn(s, l, u);
    }
    var zt = (s, l, u) => {
      switch (l) {
        case 1:
          return u ? (p) => je[p] : (p) => Ke[p];
        case 2:
          return u ? (p) => Oe[p >> 1] : (p) => ye[p >> 1];
        case 4:
          return u ? (p) => Be[p >> 2] : (p) => X[p >> 2];
        case 8:
          return u ? (p) => rt[p >> 3] : (p) => We[p >> 3];
        default:
          throw new TypeError(`invalid integer width (${l}): ${s}`);
      }
    }, _t = (s) => {
      if (s === null) return "null";
      var l = typeof s;
      return l === "object" || l === "array" || l === "function" ? s.toString() : "" + s;
    }, an = (s, l, u, p) => {
      if (l < u || l > p) throw new TypeError(`Passing a number "${_t(l)}" from JS side to C/C++ side to an argument of type "${s}", which is outside the valid range [${u}, ${p}]!`);
    }, nr = (s, l, u, p, w) => {
      l = F(l);
      const S = p === 0n;
      let A = (N) => N;
      if (S) {
        const N = u * 8;
        A = (U) => BigInt.asUintN(N, U), w = A(w);
      }
      tt(s, {
        name: l,
        fromWireType: A,
        toWireType: (N, U) => {
          if (typeof U == "number") U = BigInt(U);
          else if (typeof U != "bigint") throw new TypeError(`Cannot convert "${_t(U)}" to ${l}`);
          return an(l, U, p, w), U;
        },
        readValueFromPointer: zt(l, u, !S),
        destructorFunction: null
      });
    }, ze = (s, l, u, p) => {
      l = F(l), tt(s, {
        name: l,
        fromWireType: function(w) {
          return !!w;
        },
        toWireType: function(w, S) {
          return S ? u : p;
        },
        readValueFromPointer: function(w) {
          return this.fromWireType(Ke[w]);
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
    }), at = (s) => {
      function l(u) {
        return u.$$.ptrType.registeredClass.name;
      }
      Fe(l(s) + " instance already deleted");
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
    }, ei = {}, Ur = {}, ws = (s, l) => {
      for (l === void 0 && Fe("ptr should not be undefined"); s.baseClass; ) l = s.upcast(l), s = s.baseClass;
      return l;
    }, bs = (s, l) => (l = ws(s, l), Ur[l]), Ro = class extends Error {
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
    function _s(s) {
      var l = this.getPointee(s);
      if (!l) return this.destructor(s), null;
      var u = bs(this.registeredClass, l);
      if (u !== void 0) {
        if (u.$$.count.value === 0) return u.$$.ptr = l, u.$$.smartPtr = s, u.clone();
        var p = u.clone();
        return this.destructor(s), p;
      }
      function w() {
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
      var S = this.registeredClass.getActualType(l), A = ei[S];
      if (!A) return w.call(this);
      var N;
      this.isConst ? N = A.constPointerType : N = A.pointerType;
      var U = Yn(l, this.registeredClass, N.registeredClass);
      return U === null ? w.call(this) : this.isSmartPointer ? rr(N.registeredClass.instancePrototype, {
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
        var w = {
          $$: u
        }, S = u.ptrType.registeredClass, A = new Error(`Embind found a leaked C++ instance ${S.name} <${Ve(u.ptr)}>.
We'll free it automatically in this case, but this functionality is not reliable across various environments.
Make sure to invoke .delete() manually once you're done with the instance instead.
Originally allocated`);
        "captureStackTrace" in Error && Error.captureStackTrace(A, _s), w.leakWarning = A.stack.replace(/^Error: /, ""), mn.register(l, w, l);
      }
      return l;
    }, ln = (l) => mn.unregister(l), Br(s)) : (Br = (l) => l, s), gf = () => {
      let s = Ss.prototype;
      Object.assign(s, {
        isAliasOf(u) {
          if (!(this instanceof Ss) || !(u instanceof Ss)) return false;
          var p = this.$$.ptrType.registeredClass, w = this.$$.ptr;
          u.$$ = u.$$;
          for (var S = u.$$.ptrType.registeredClass, A = u.$$.ptr; p.baseClass; ) w = p.upcast(w), p = p.baseClass;
          for (; S.baseClass; ) A = S.upcast(A), S = S.baseClass;
          return p === S && w === A;
        },
        clone() {
          if (this.$$.ptr || at(this), this.$$.preservePointerOnDelete) return this.$$.count.value += 1, this;
          var u = Br(Object.create(Object.getPrototypeOf(this), {
            $$: {
              value: Ue(this.$$)
            }
          }));
          return u.$$.count.value += 1, u.$$.deleteScheduled = false, u;
        },
        delete() {
          this.$$.ptr || at(this), this.$$.deleteScheduled && !this.$$.preservePointerOnDelete && Fe("Object already scheduled for deletion"), ln(this), Bn(this.$$), this.$$.preservePointerOnDelete || (this.$$.smartPtr = void 0, this.$$.ptr = void 0);
        },
        isDeleted() {
          return !this.$$.ptr;
        },
        deleteLater() {
          return this.$$.ptr || at(this), this.$$.deleteScheduled && !this.$$.preservePointerOnDelete && Fe("Object already scheduled for deletion"), this.$$.deleteScheduled = true, this;
        }
      });
      const l = Symbol.dispose;
      l && (s[l] = s.delete);
    };
    function Ss() {
    }
    var ks = (s, l) => Object.defineProperty(l, "name", {
      value: s
    }), Yl = (s, l, u) => {
      if (s[l].overloadTable === void 0) {
        var p = s[l];
        s[l] = function(...w) {
          return s[l].overloadTable.hasOwnProperty(w.length) || Fe(`Function '${u}' called with an invalid number of arguments (${w.length}) - expects one of (${s[l].overloadTable})!`), s[l].overloadTable[w.length].apply(this, w);
        }, s[l].overloadTable = [], s[l].overloadTable[p.argCount] = p;
      }
    }, Ni = (s, l, u) => {
      t.hasOwnProperty(s) ? ((u === void 0 || t[s].overloadTable !== void 0 && t[s].overloadTable[u] !== void 0) && Fe(`Cannot register public name '${s}' twice`), Yl(t, s, s), t[s].overloadTable.hasOwnProperty(u) && Fe(`Cannot register multiple overloads of a function with the same number of arguments (${u})!`), t[s].overloadTable[u] = l) : (t[s] = l, t[s].argCount = u);
    }, vf = 48, yf = 57, wf = (s) => {
      x(typeof s == "string"), s = s.replace(/[^a-zA-Z0-9_]/g, "$");
      var l = s.charCodeAt(0);
      return l >= vf && l <= yf ? `_${s}` : s;
    };
    function bf(s, l, u, p, w, S, A, N) {
      this.name = s, this.constructor = l, this.instancePrototype = u, this.rawDestructor = p, this.baseClass = w, this.getActualType = S, this.upcast = A, this.downcast = N, this.pureVirtualFunctions = [];
    }
    var xs = (s, l, u) => {
      for (; l !== u; ) l.upcast || Fe(`Expected null or instance of ${u.name}, got an instance of ${l.name}`), s = l.upcast(s), l = l.baseClass;
      return s;
    };
    function _f(s, l) {
      if (l === null) return this.isReference && Fe(`null is not a valid ${this.name}`), 0;
      l.$$ || Fe(`Cannot pass "${_t(l)}" as a ${this.name}`), l.$$.ptr || Fe(`Cannot pass deleted object as a pointer of type ${this.name}`);
      var u = l.$$.ptrType.registeredClass, p = xs(l.$$.ptr, u, this.registeredClass);
      return p;
    }
    function Sf(s, l) {
      var u;
      if (l === null) return this.isReference && Fe(`null is not a valid ${this.name}`), this.isSmartPointer ? (u = this.rawConstructor(), s !== null && s.push(this.rawDestructor, u), u) : 0;
      (!l || !l.$$) && Fe(`Cannot pass "${_t(l)}" as a ${this.name}`), l.$$.ptr || Fe(`Cannot pass deleted object as a pointer of type ${this.name}`), !this.isConst && l.$$.ptrType.isConst && Fe(`Cannot convert argument of type ${l.$$.smartPtrType ? l.$$.smartPtrType.name : l.$$.ptrType.name} to parameter type ${this.name}`);
      var p = l.$$.ptrType.registeredClass;
      if (u = xs(l.$$.ptr, p, this.registeredClass), this.isSmartPointer) switch (l.$$.smartPtr === void 0 && Fe("Passing raw pointer to smart pointer is illegal"), this.sharingPolicy) {
        case 0:
          l.$$.smartPtrType === this ? u = l.$$.smartPtr : Fe(`Cannot convert argument of type ${l.$$.smartPtrType ? l.$$.smartPtrType.name : l.$$.ptrType.name} to parameter type ${this.name}`);
          break;
        case 1:
          u = l.$$.smartPtr;
          break;
        case 2:
          if (l.$$.smartPtrType === this) u = l.$$.smartPtr;
          else {
            var w = l.clone();
            u = this.rawShare(u, $n.toHandle(() => w.delete())), s !== null && s.push(this.rawDestructor, u);
          }
          break;
        default:
          Fe("Unsupported sharing policy");
      }
      return u;
    }
    function kf(s, l) {
      if (l === null) return this.isReference && Fe(`null is not a valid ${this.name}`), 0;
      l.$$ || Fe(`Cannot pass "${_t(l)}" as a ${this.name}`), l.$$.ptr || Fe(`Cannot pass deleted object as a pointer of type ${this.name}`), l.$$.ptrType.isConst && Fe(`Cannot convert argument of type ${l.$$.ptrType.name} to parameter type ${this.name}`);
      var u = l.$$.ptrType.registeredClass, p = xs(l.$$.ptr, u, this.registeredClass);
      return p;
    }
    function Ts(s) {
      return this.fromWireType(X[s >> 2]);
    }
    var xf = () => {
      Object.assign(Es.prototype, {
        getPointee(s) {
          return this.rawGetPointee && (s = this.rawGetPointee(s)), s;
        },
        destructor(s) {
          var _a3;
          (_a3 = this.rawDestructor) == null ? void 0 : _a3.call(this, s);
        },
        readValueFromPointer: Ts,
        fromWireType: _s
      });
    };
    function Es(s, l, u, p, w, S, A, N, U, ee, me) {
      this.name = s, this.registeredClass = l, this.isReference = u, this.isConst = p, this.isSmartPointer = w, this.pointeeType = S, this.sharingPolicy = A, this.rawGetPointee = N, this.rawConstructor = U, this.rawShare = ee, this.rawDestructor = me, !w && l.baseClass === void 0 ? p ? (this.toWireType = _f, this.destructorFunction = null) : (this.toWireType = kf, this.destructorFunction = null) : this.toWireType = Sf;
    }
    var ql = (s, l, u) => {
      t.hasOwnProperty(s) || ti("Replacing nonexistent public symbol"), t[s].overloadTable !== void 0 && u !== void 0 ? t[s].overloadTable[u] = l : (t[s] = l, t[s].argCount = u);
    }, jl = [], Tf = (s) => {
      var l = jl[s];
      return l || (jl[s] = l = zo.get(s)), x(zo.get(s) == l, "JavaScript-side Wasm function table mirror is out of date!"), l;
    }, lr = (s, l, u = false) => {
      x(!u, "Async bindings are only supported with JSPI."), s = F(s);
      function p() {
        var S = Tf(l);
        return S;
      }
      var w = p();
      return typeof w != "function" && Fe(`unknown function pointer with signature ${s}: ${l}`), w;
    };
    class Ef extends Error {
    }
    var Xl = (s) => {
      var l = ic(s), u = F(l);
      return wr(l), u;
    }, ni = (s, l) => {
      var u = [], p = {};
      function w(S) {
        if (!p[S] && !$e[S]) {
          if (Ze[S]) {
            Ze[S].forEach(w);
            return;
          }
          u.push(S), p[S] = true;
        }
      }
      throw l.forEach(w), new Ef(`${s}: ` + u.map(Xl).join([
        ", "
      ]));
    }, cr = (s, l, u) => {
      s.forEach((N) => Ze[N] = l);
      function p(N) {
        var U = u(N);
        U.length !== s.length && ti("Mismatched type converter count");
        for (var ee = 0; ee < s.length; ++ee) tt(s[ee], U[ee]);
      }
      var w = new Array(l.length), S = [], A = 0;
      for (let [N, U] of l.entries()) $e.hasOwnProperty(U) ? w[N] = $e[U] : (S.push(U), he.hasOwnProperty(U) || (he[U] = []), he[U].push(() => {
        w[N] = $e[U], ++A, A === S.length && p(w);
      }));
      S.length === 0 && p(w);
    }, Af = (s, l, u, p, w, S, A, N, U, ee, me, Ie, Pe) => {
      me = F(me), S = lr(w, S), N && (N = lr(A, N)), ee && (ee = lr(U, ee)), Pe = lr(Ie, Pe);
      var we = wf(me);
      Ni(we, function() {
        ni(`Cannot construct ${me} due to unbound types`, [
          p
        ]);
      }), cr([
        s,
        l,
        u
      ], p ? [
        p
      ] : [], (qe) => {
        var _a3;
        qe = qe[0];
        var nt, Tt;
        p ? (nt = qe.registeredClass, Tt = nt.instancePrototype) : Tt = Ss.prototype;
        var vt = ks(me, function(...ii) {
          if (Object.getPrototypeOf(this) !== Ct) throw new bt(`Use 'new' to construct ${me}`);
          if ($t.constructor_body === void 0) throw new bt(`${me} has no accessible constructor`);
          var Di = $t.constructor_body[ii.length];
          if (Di === void 0) throw new bt(`Tried to invoke ctor of ${me} with invalid number of parameters (${ii.length}) - expected (${Object.keys($t.constructor_body).toString()}) parameters instead!`);
          return Di.apply(this, ii);
        }), Ct = Object.create(Tt, {
          constructor: {
            value: vt
          }
        });
        vt.prototype = Ct;
        var $t = new bf(me, vt, Ct, Pe, nt, S, N, ee);
        $t.baseClass && ((_a3 = $t.baseClass).__derivedClasses ?? (_a3.__derivedClasses = []), $t.baseClass.__derivedClasses.push($t));
        var nn = new Es(me, $t, true, false, false), En = new Es(me + "*", $t, false, false, false), Ht = new Es(me + " const*", $t, false, true, false);
        return ei[s] = {
          pointerType: En,
          constPointerType: Ht
        }, ql(we, vt), [
          nn,
          En,
          Ht
        ];
      });
    }, Lo = (s, l) => {
      for (var u = [], p = 0; p < s; p++) u.push(X[l + p * 4 >> 2]);
      return u;
    }, Oo = (s) => {
      for (; s.length; ) {
        var l = s.pop(), u = s.pop();
        u(l);
      }
    };
    function Gl(s) {
      for (var l = 1; l < s.length; ++l) if (s[l] !== null && s[l].destructorFunction === void 0) return true;
      return false;
    }
    function Pf(s, l, u, p, w) {
      if (s < l || s > u) {
        var S = l == u ? l : `${l} to ${u}`;
        w(`function ${p} called with ${s} arguments, expected ${S}`);
      }
    }
    function Mf(s, l, u, p) {
      var w = Gl(s), S = s.length - 2, A = [], N = [
        "fn"
      ];
      l && N.push("thisWired");
      for (var U = 0; U < S; ++U) A.push(`arg${U}`), N.push(`arg${U}Wired`);
      A = A.join(","), N = N.join(",");
      var ee = `return function (${A}) {
`;
      ee += `checkArgCount(arguments.length, minArgs, maxArgs, humanName, throwBindingError);
`, w && (ee += `var destructors = [];
`);
      var me = w ? "destructors" : "null", Ie = [
        "humanName",
        "throwBindingError",
        "invoker",
        "fn",
        "runDestructors",
        "fromRetWire",
        "toClassParamWire"
      ];
      l && (ee += `var thisWired = toClassParamWire(${me}, this);
`);
      for (var U = 0; U < S; ++U) {
        var Pe = `toArg${U}Wire`;
        ee += `var arg${U}Wired = ${Pe}(${me}, arg${U});
`, Ie.push(Pe);
      }
      if (ee += (u || p ? "var rv = " : "") + `invoker(${N});
`, w) ee += `runDestructors(destructors);
`;
      else for (var U = l ? 1 : 2; U < s.length; ++U) {
        var we = U === 1 ? "thisWired" : "arg" + (U - 2) + "Wired";
        s[U].destructorFunction !== null && (ee += `${we}_dtor(${we});
`, Ie.push(`${we}_dtor`));
      }
      return u && (ee += `var ret = fromRetWire(rv);
return ret;
`), ee += `}
`, Ie.push("checkArgCount", "minArgs", "maxArgs"), ee = `if (arguments.length !== ${Ie.length}){ throw new Error(humanName + "Expected ${Ie.length} closure arguments " + arguments.length + " given."); }
${ee}`, new Function(Ie, ee);
    }
    function Cf(s) {
      for (var l = s.length - 2, u = s.length - 1; u >= 2 && s[u].optional; --u) l--;
      return l;
    }
    function Fo(s, l, u, p, w, S) {
      var A = l.length;
      A < 2 && Fe("argTypes array size mismatch! Must at least get return value and 'this' types!"), x(!S, "Async bindings are only supported with JSPI.");
      for (var N = l[1] !== null && u !== null, U = Gl(l), ee = !l[0].isVoid, me = A - 2, Ie = Cf(l), Pe = l[0], we = l[1], qe = [
        s,
        Fe,
        p,
        w,
        Oo,
        Pe.fromWireType.bind(Pe),
        we == null ? void 0 : we.toWireType.bind(we)
      ], nt = 2; nt < A; ++nt) {
        var Tt = l[nt];
        qe.push(Tt.toWireType.bind(Tt));
      }
      if (!U) for (var nt = N ? 1 : 2; nt < l.length; ++nt) l[nt].destructorFunction !== null && qe.push(l[nt].destructorFunction);
      qe.push(Pf, Ie, me);
      var Ct = Mf(l, N, ee, S)(...qe);
      return ks(s, Ct);
    }
    var If = (s, l, u, p, w, S) => {
      x(l > 0);
      var A = Lo(l, u);
      w = lr(p, w), cr([], [
        s
      ], (N) => {
        N = N[0];
        var U = `constructor ${N.name}`;
        if (N.registeredClass.constructor_body === void 0 && (N.registeredClass.constructor_body = []), N.registeredClass.constructor_body[l - 1] !== void 0) throw new bt(`Cannot register multiple constructors with identical number of parameters (${l - 1}) for class '${N.name}'! Overload resolution is currently only performed using the parameter count, not actual type info!`);
        return N.registeredClass.constructor_body[l - 1] = () => {
          ni(`Cannot construct ${N.name} due to unbound types`, A);
        }, cr([], A, (ee) => (ee.splice(1, 0, null), N.registeredClass.constructor_body[l - 1] = Fo(U, ee, null, w, S), [])), [];
      });
    }, Kl = (s) => {
      s = s.trim();
      const l = s.indexOf("(");
      return l === -1 ? s : (x(s.endsWith(")"), "Parentheses for argument names should match."), s.slice(0, l));
    }, Rf = (s, l, u, p, w, S, A, N, U, ee) => {
      var me = Lo(u, p);
      l = F(l), l = Kl(l), S = lr(w, S, U), cr([], [
        s
      ], (Ie) => {
        Ie = Ie[0];
        var Pe = `${Ie.name}.${l}`;
        l.startsWith("@@") && (l = Symbol[l.substring(2)]), N && Ie.registeredClass.pureVirtualFunctions.push(l);
        function we() {
          ni(`Cannot call ${Pe} due to unbound types`, me);
        }
        var qe = Ie.registeredClass.instancePrototype, nt = qe[l];
        return nt === void 0 || nt.overloadTable === void 0 && nt.className !== Ie.name && nt.argCount === u - 2 ? (we.argCount = u - 2, we.className = Ie.name, qe[l] = we) : (Yl(qe, l, Pe), qe[l].overloadTable[u - 2] = we), cr([], me, (Tt) => {
          var vt = Fo(Pe, Tt, Ie, S, A, U);
          return qe[l].overloadTable === void 0 ? (vt.argCount = u - 2, qe[l] = vt) : qe[l].overloadTable[u - 2] = vt, [];
        }), [];
      });
    }, Jl = (s, l, u) => (s instanceof Object || Fe(`${u} with invalid "this": ${s}`), s instanceof l.registeredClass.constructor || Fe(`${u} incompatible with "this" of type ${s.constructor.name}`), s.$$.ptr || Fe(`cannot call emscripten binding method ${u} on deleted object`), xs(s.$$.ptr, s.$$.ptrType.registeredClass, l.registeredClass)), Lf = (s, l, u, p, w, S, A, N, U, ee) => {
      l = F(l), w = lr(p, w), cr([], [
        s
      ], (me) => {
        me = me[0];
        var Ie = `${me.name}.${l}`, Pe = {
          get() {
            ni(`Cannot access ${Ie} due to unbound types`, [
              u,
              A
            ]);
          },
          enumerable: true,
          configurable: true
        };
        return U ? Pe.set = () => ni(`Cannot access ${Ie} due to unbound types`, [
          u,
          A
        ]) : Pe.set = (we) => Fe(Ie + " is a read-only property"), Object.defineProperty(me.registeredClass.instancePrototype, l, Pe), cr([], U ? [
          u,
          A
        ] : [
          u
        ], (we) => {
          var qe = we[0], nt = {
            get() {
              var vt = Jl(this, me, Ie + " getter");
              return qe.fromWireType(w(S, vt));
            },
            enumerable: true
          };
          if (U) {
            U = lr(N, U);
            var Tt = we[1];
            nt.set = function(vt) {
              var Ct = Jl(this, me, Ie + " setter"), $t = [];
              U(ee, Ct, Tt.toWireType($t, vt)), Oo($t);
            };
          }
          return Object.defineProperty(me.registeredClass.instancePrototype, l, nt), [];
        }), [];
      });
    }, Of = (s, l, u) => {
      s = F(s), cr([], [
        l
      ], (p) => (p = p[0], t[s] = p.fromWireType(u), []));
    }, Zl = [], qn = [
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
      s > 9 && --qn[s + 1] === 0 && (x(qn[s] !== void 0, "Decref for unallocated handle."), qn[s], qn[s] = void 0, Zl.push(s));
    }, $n = {
      toValue: (s) => (s || Fe(`Cannot use deleted val. handle = ${s}`), x(s === 2 || qn[s] !== void 0 && s % 2 === 0, `invalid handle: ${s}`), qn[s]),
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
            const l = Zl.pop() || qn.length;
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
      readValueFromPointer: Ts,
      destructorFunction: null
    }, Nf = (s) => tt(s, Ff), Do = (s, l, u) => {
      switch (l) {
        case 1:
          return u ? function(p) {
            return this.fromWireType(je[p]);
          } : function(p) {
            return this.fromWireType(Ke[p]);
          };
        case 2:
          return u ? function(p) {
            return this.fromWireType(Oe[p >> 1]);
          } : function(p) {
            return this.fromWireType(ye[p >> 1]);
          };
        case 4:
          return u ? function(p) {
            return this.fromWireType(Be[p >> 2]);
          } : function(p) {
            return this.fromWireType(X[p >> 2]);
          };
        default:
          throw new TypeError(`invalid integer width (${l}): ${s}`);
      }
    };
    function Df(s) {
      return s === 0 ? "object" : s === 1 ? "number" : "string";
    }
    var Uf = (s, l, u, p, w) => {
      l = F(l);
      const S = Df(w);
      switch (S) {
        case "object": {
          let ee = function() {
          };
          ee.values = {}, tt(s, {
            name: l,
            constructor: ee,
            valueType: S,
            fromWireType: function(me) {
              return this.constructor.values[me];
            },
            toWireType: (me, Ie) => Ie.value,
            readValueFromPointer: Do(l, u, p),
            destructorFunction: null
          }), Ni(l, ee);
          break;
        }
        case "number": {
          var A = {};
          tt(s, {
            name: l,
            keysMap: A,
            valueType: S,
            fromWireType: (ee) => ee,
            toWireType: (ee, me) => me,
            readValueFromPointer: Do(l, u, p),
            destructorFunction: null
          }), Ni(l, A), delete t[l].argCount;
          break;
        }
        case "string": {
          var N = {}, U = {}, A = {};
          tt(s, {
            name: l,
            valuesMap: N,
            reverseMap: U,
            keysMap: A,
            valueType: S,
            fromWireType: function(me) {
              return this.reverseMap[me];
            },
            toWireType: function(me, Ie) {
              return this.valuesMap[Ie];
            },
            readValueFromPointer: Do(l, u, p),
            destructorFunction: null
          }), Ni(l, A), delete t[l].argCount;
          break;
        }
      }
    }, Ql = (s, l) => {
      var u = $e[s];
      return u === void 0 && Fe(`${l} has unknown type ${Xl(s)}`), u;
    }, Bf = (s, l, u) => {
      var p = Ql(s, "enum");
      switch (l = F(l), p.valueType) {
        case "object": {
          var w = p.constructor, S = Object.create(p.constructor.prototype, {
            value: {
              value: u
            },
            constructor: {
              value: ks(`${p.name}_${l}`, function() {
              })
            }
          });
          w.values[u] = S, w[l] = S;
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
            return this.fromWireType(Nt[u >> 2]);
          };
        case 8:
          return function(u) {
            return this.fromWireType(j[u >> 3]);
          };
        default:
          throw new TypeError(`invalid float width (${l}): ${s}`);
      }
    }, Wf = (s, l, u) => {
      l = F(l), tt(s, {
        name: l,
        fromWireType: (p) => p,
        toWireType: (p, w) => {
          if (typeof w != "number" && typeof w != "boolean") throw new TypeError(`Cannot convert ${_t(w)} to ${l}`);
          return w;
        },
        readValueFromPointer: $f(l, u),
        destructorFunction: null
      });
    }, zf = (s, l, u, p, w, S, A, N) => {
      var U = Lo(l, u);
      s = F(s), s = Kl(s), w = lr(p, w, A), Ni(s, function() {
        ni(`Cannot call ${s} due to unbound types`, U);
      }, l - 1), cr([], U, (ee) => {
        var me = [
          ee[0],
          null
        ].concat(ee.slice(1));
        return ql(s, Fo(s, me, null, w, S, A), l - 1), [];
      });
    }, Hf = (s, l, u, p, w) => {
      l = F(l);
      const S = p === 0;
      let A = (U) => U;
      if (S) {
        var N = 32 - 8 * u;
        A = (U) => U << N >>> N, w = A(w);
      }
      tt(s, {
        name: l,
        fromWireType: A,
        toWireType: (U, ee) => {
          if (typeof ee != "number" && typeof ee != "boolean") throw new TypeError(`Cannot convert "${_t(ee)}" to ${l}`);
          return an(l, ee, p, w), ee;
        },
        readValueFromPointer: zt(l, u, p !== 0),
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
      ], w = p[l];
      function S(A) {
        var N = X[A >> 2], U = X[A + 4 >> 2];
        return new w(je.buffer, U, N);
      }
      u = F(u), tt(s, {
        name: u,
        fromWireType: S,
        readValueFromPointer: S
      }, {
        ignoreDuplicateRegistrations: true
      });
    }, Yf = (s, l, u) => (x(typeof u == "number", "stringToUTF8(str, outPtr, maxBytesToWrite) is missing the third parameter that specifies the length of the output buffer!"), Ln(s, Ke, l, u)), qf = (s, l) => {
      l = F(l), tt(s, {
        name: l,
        fromWireType(u) {
          var p = X[u >> 2], w = u + 4, S;
          return S = Vt(w, p, true), wr(u), S;
        },
        toWireType(u, p) {
          p instanceof ArrayBuffer && (p = new Uint8Array(p));
          var w, S = typeof p == "string";
          S || ArrayBuffer.isView(p) && p.BYTES_PER_ELEMENT == 1 || Fe("Cannot pass non-string to std::string"), S ? w = hn(p) : w = p.length;
          var A = Bo(4 + w + 1), N = A + 4;
          return X[A >> 2] = w, S ? Yf(p, N, w + 1) : Ke.set(p, N), u !== null && u.push(wr, A), A;
        },
        readValueFromPointer: Ts,
        destructorFunction(u) {
          wr(u);
        }
      });
    }, ec = globalThis.TextDecoder ? new TextDecoder("utf-16le") : void 0, jf = (s, l, u) => {
      x(s % 2 == 0, "Pointer passed to UTF16ToString must be aligned to two bytes!");
      var p = s >> 1, w = dt(ye, p, l / 2, u);
      if (w - p > 16 && ec) return ec.decode(ye.subarray(p, w));
      for (var S = "", A = p; A < w; ++A) {
        var N = ye[A];
        S += String.fromCharCode(N);
      }
      return S;
    }, Xf = (s, l, u) => {
      if (x(l % 2 == 0, "Pointer passed to stringToUTF16 must be aligned to two bytes!"), x(typeof u == "number", "stringToUTF16(str, outPtr, maxBytesToWrite) is missing the third parameter that specifies the length of the output buffer!"), u ?? (u = 2147483647), u < 2) return 0;
      u -= 2;
      for (var p = l, w = u < s.length * 2 ? u / 2 : s.length, S = 0; S < w; ++S) {
        var A = s.charCodeAt(S);
        Oe[l >> 1] = A, l += 2;
      }
      return Oe[l >> 1] = 0, l - p;
    }, Gf = (s) => s.length * 2, Kf = (s, l, u) => {
      x(s % 4 == 0, "Pointer passed to UTF32ToString must be aligned to four bytes!");
      for (var p = "", w = s >> 2, S = 0; !(S >= l / 4); S++) {
        var A = X[w + S];
        if (!A && !u) break;
        p += String.fromCodePoint(A);
      }
      return p;
    }, Jf = (s, l, u) => {
      if (x(l % 4 == 0, "Pointer passed to stringToUTF32 must be aligned to four bytes!"), x(typeof u == "number", "stringToUTF32(str, outPtr, maxBytesToWrite) is missing the third parameter that specifies the length of the output buffer!"), u ?? (u = 2147483647), u < 4) return 0;
      for (var p = l, w = p + u - 4, S = 0; S < s.length; ++S) {
        var A = s.codePointAt(S);
        if (A > 65535 && S++, Be[l >> 2] = A, l += 4, l + 4 > w) break;
      }
      return Be[l >> 2] = 0, l - p;
    }, Zf = (s) => {
      for (var l = 0, u = 0; u < s.length; ++u) {
        var p = s.codePointAt(u);
        p > 65535 && u++, l += 4;
      }
      return l;
    }, Qf = (s, l, u) => {
      u = F(u);
      var p, w, S;
      l === 2 ? (p = jf, w = Xf, S = Gf) : (x(l === 4, "only 2-byte and 4-byte strings are currently supported"), p = Kf, w = Jf, S = Zf), tt(s, {
        name: u,
        fromWireType: (A) => {
          var N = X[A >> 2], U = p(A + 4, N * l, true);
          return wr(A), U;
        },
        toWireType: (A, N) => {
          typeof N != "string" && Fe(`Cannot pass non-string to C++ string type ${u}`);
          var U = S(N), ee = Bo(4 + U + l);
          return X[ee >> 2] = U / l, w(N, ee + 4, U + l), A !== null && A.push(wr, ee), ee;
        },
        readValueFromPointer: Ts,
        destructorFunction(A) {
          wr(A);
        }
      });
    }, eh = (s, l) => {
      l = F(l), tt(s, {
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
      for (var u = new Array(s), p = 0; p < s; ++p) u[p] = Ql(X[l + p * 4 >> 2], `parameter ${p}`);
      return u;
    }, rh = (s, l, u) => {
      var p = [], w = s(p, u);
      return p.length && (X[l >> 2] = $n.toHandle(p)), w;
    }, ih = {}, tc = (s) => {
      var l = ih[s];
      return l === void 0 ? F(s) : l;
    }, sh = (s, l, u) => {
      var p = 8, [w, ...S] = nh(s, l), A = w.toWireType.bind(w), N = S.map((we) => we.readValueFromPointer.bind(we));
      s--;
      var U = {
        toValue: $n.toValue
      }, ee = N.map((we, qe) => {
        var nt = `argFromPtr${qe}`;
        return U[nt] = we, `${nt}(args${qe ? "+" + qe * p : ""})`;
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
          U.getStringOrSymbol = tc, me = "toValue(handle)[getStringOrSymbol(methodName)]";
          break;
      }
      me += `(${ee})`, w.isVoid || (U.toReturnWire = A, U.emval_returnValue = rh, me = `return emval_returnValue(toReturnWire, destructorsRef, ${me})`), me = `return function (handle, methodName, destructorsRef, args) {
${me}
}`;
      var Ie = new Function(Object.keys(U), me)(...Object.values(U)), Pe = `methodCaller<(${S.map((we) => we.name)}) => ${w.name}>`;
      return th(ks(Pe, Ie));
    }, oh = (s) => {
      s > 9 && (qn[s + 1] += 1);
    }, ah = (s, l, u, p, w) => Uo[s](l, u, p, w), lh = () => $n.toHandle([]), ch = (s) => $n.toHandle(tc(s)), uh = () => $n.toHandle({}), dh = (s) => {
      var l = $n.toValue(s);
      Oo(l), No(s);
    }, fh = (s, l, u) => {
      s = $n.toValue(s), l = $n.toValue(l), u = $n.toValue(u), s[l] = u;
    }, hh = () => Date.now(), ph = () => 2147483648, mh = (s, l) => (x(l, "alignment argument is required"), Math.ceil(s / l) * l), gh = (s) => {
      var l = As.buffer.byteLength, u = (s - l + 65535) / 65536 | 0;
      try {
        return As.grow(u), Se(), 1;
      } catch (p) {
        M(`growMemory: Attempted to grow heap from ${l} bytes to ${s} bytes, but got error: ${p}`);
      }
    }, vh = (s) => {
      var l = Ke.length;
      s >>>= 0, x(s > l);
      var u = ph();
      if (s > u) return M(`Cannot enlarge memory, requested ${s} bytes, but the limit is ${u} bytes!`), false;
      for (var p = 1; p <= 4; p *= 2) {
        var w = l * (1 + 0.2 / p);
        w = Math.min(w, s + 100663296);
        var S = Math.min(u, mh(Math.max(s, w), 65536)), A = gh(S);
        if (A) return true;
      }
      return M(`Failed to grow the heap from ${l} bytes to ${S} bytes, not enough memory!`), false;
    }, nc = 0, rc = () => De || nc > 0, yh = (s) => {
      var _a3;
      rc() || ((_a3 = t.onExit) == null ? void 0 : _a3.call(t, s), L = true), f(s, new de(s));
    }, wh = (s, l) => {
      if (Bh(), rc() && !l) {
        var u = `program exited (with status: ${s}), but keepRuntimeAlive() is set (counter=${nc}) due to an async operation, so halting execution but not exiting the runtime or preventing further async execution (you can use emscripten_force_exit, if you want to force a true shutdown)`;
        ge == null ? void 0 : ge(u), M(u);
      }
      yh(s);
    }, bh = wh;
    function _h(s) {
      try {
        var l = ot.getStreamFromFD(s);
        return m.close(l), 0;
      } catch (u) {
        if (typeof m > "u" || u.name !== "ErrnoError") throw u;
        return u.errno;
      }
    }
    var Sh = (s, l, u, p) => {
      for (var w = 0, S = 0; S < u; S++) {
        var A = X[l >> 2], N = X[l + 4 >> 2];
        l += 8;
        var U = m.read(s, je, A, N, p);
        if (U < 0) return -1;
        if (w += U, U < N) break;
      }
      return w;
    };
    function kh(s, l, u, p) {
      try {
        var w = ot.getStreamFromFD(s), S = Sh(w, l, u);
        return X[p >> 2] = S, 0;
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
        var w = ot.getStreamFromFD(s);
        return m.llseek(w, l, u), rt[p >> 3] = BigInt(w.position), w.getdents && l === 0 && u === 0 && (w.getdents = null), 0;
      } catch (S) {
        if (typeof m > "u" || S.name !== "ErrnoError") throw S;
        return S.errno;
      }
    }
    var Ph = (s, l, u, p) => {
      for (var w = 0, S = 0; S < u; S++) {
        var A = X[l >> 2], N = X[l + 4 >> 2];
        l += 8;
        var U = m.write(s, je, A, N, p);
        if (U < 0) return -1;
        if (w += U, U < N) break;
      }
      return w;
    };
    function Mh(s, l, u, p) {
      try {
        var w = ot.getStreamFromFD(s), S = Ph(w, l, u);
        return X[p >> 2] = S, 0;
      } catch (A) {
        if (typeof m > "u" || A.name !== "ErrnoError") throw A;
        return A.errno;
      }
    }
    var Ch = (...s) => m.createPath(...s), Ih = (...s) => m.unlink(...s), Rh = (...s) => m.createLazyFile(...s), Lh = (...s) => m.createDevice(...s);
    m.createPreloadedFile = on, m.preloadFile = Fn, m.staticInit(), gf(), xf(), x(qn.length === 5 * 2);
    {
      if (t.noExitRuntime && (De = t.noExitRuntime), t.preloadPlugins && (en = t.preloadPlugins), t.print && (T = t.print), t.printErr && (M = t.printErr), t.wasmBinary && (E = t.wasmBinary), Nh(), t.arguments && t.arguments, t.thisProgram && t.thisProgram, x(typeof t.memoryInitializerPrefixURL > "u", "Module.memoryInitializerPrefixURL option was removed, use Module.locateFile instead"), x(typeof t.pthreadMainPrefixURL > "u", "Module.pthreadMainPrefixURL option was removed, use Module.locateFile instead"), x(typeof t.cdInitializerPrefixURL > "u", "Module.cdInitializerPrefixURL option was removed, use Module.locateFile instead"), x(typeof t.filePackagePrefixURL > "u", "Module.filePackagePrefixURL option was removed, use Module.locateFile instead"), x(typeof t.read > "u", "Module.read option was removed"), x(typeof t.readAsync > "u", "Module.readAsync option was removed (modify readAsync in JS)"), x(typeof t.readBinary > "u", "Module.readBinary option was removed (modify readBinary in JS)"), x(typeof t.setWindowTitle > "u", "Module.setWindowTitle option was removed (modify emscripten_set_window_title in JS)"), x(typeof t.TOTAL_MEMORY > "u", "Module.TOTAL_MEMORY has been renamed Module.INITIAL_MEMORY"), x(typeof t.ENVIRONMENT > "u", "Module.ENVIRONMENT has been deprecated. To force the environment, use the ENVIRONMENT compile-time option (for example, -sENVIRONMENT=web or -sENVIRONMENT=node)"), x(typeof t.STACK_SIZE > "u", "STACK_SIZE can no longer be set at runtime.  Use -sSTACK_SIZE at link time"), x(typeof t.wasmMemory > "u", "Use of `wasmMemory` detected.  Use -sIMPORTED_MEMORY to define wasmMemory externally"), x(typeof t.INITIAL_MEMORY > "u", "Detected runtime INITIAL_MEMORY setting.  Use -sIMPORTED_MEMORY to define wasmMemory dynamically"), t.preInit) for (typeof t.preInit == "function" && (t.preInit = [
        t.preInit
      ]); t.preInit.length > 0; ) t.preInit.shift()();
      $("preInit");
    }
    t.addRunDependency = Yt, t.removeRunDependency = Mt, t.FS_preloadFile = Fn, t.FS_unlink = Ih, t.FS_createPath = Ch, t.FS_createDevice = Lh, t.FS = m, t.FS_createDataFile = J, t.FS_createLazyFile = Rh;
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
    Oh.forEach(H);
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
    Fh.forEach(Q);
    function Nh() {
      fe("fetchSettings"), fe("logReadFiles"), fe("loadSplitModule"), fe("onMalloc"), fe("onRealloc"), fe("onFree"), fe("onSbrkGrow");
    }
    var ic = Z("___getTypeName"), Bo = Z("_malloc"), wr = Z("_free"), $o = Z("_fflush"), Wo = Z("_emscripten_stack_get_end"), sc = Z("_strerror"), oc = Z("_emscripten_stack_init"), As = Z("wasmMemory"), zo = Z("wasmTable");
    function Dh(s) {
      x(typeof s.__getTypeName < "u", "missing Wasm export: __getTypeName"), x(typeof s.malloc < "u", "missing Wasm export: malloc"), x(typeof s.free < "u", "missing Wasm export: free"), x(typeof s.fflush < "u", "missing Wasm export: fflush"), x(typeof s.emscripten_stack_get_end < "u", "missing Wasm export: emscripten_stack_get_end"), x(typeof s.emscripten_stack_get_base < "u", "missing Wasm export: emscripten_stack_get_base"), x(typeof s.strerror < "u", "missing Wasm export: strerror"), x(typeof s.emscripten_stack_init < "u", "missing Wasm export: emscripten_stack_init"), x(typeof s.emscripten_stack_get_free < "u", "missing Wasm export: emscripten_stack_get_free"), x(typeof s._emscripten_stack_restore < "u", "missing Wasm export: _emscripten_stack_restore"), x(typeof s._emscripten_stack_alloc < "u", "missing Wasm export: _emscripten_stack_alloc"), x(typeof s.emscripten_stack_get_current < "u", "missing Wasm export: emscripten_stack_get_current"), x(typeof s.memory < "u", "missing Wasm export: memory"), x(typeof s.__indirect_function_table < "u", "missing Wasm export: __indirect_function_table"), ic = W("__getTypeName", 1), Bo = W("malloc", 1), wr = W("free", 1), $o = W("fflush", 1), Wo = s.emscripten_stack_get_end, s.emscripten_stack_get_base, sc = W("strerror", 1), oc = s.emscripten_stack_init, s.emscripten_stack_get_free, s._emscripten_stack_restore, s._emscripten_stack_alloc, s.emscripten_stack_get_current, As = t.wasmMemory = s.memory, zo = s.__indirect_function_table;
    }
    var ac = {
      __assert_fail: Je,
      __cxa_throw: sn,
      __syscall_fcntl64: ar,
      __syscall_ioctl: Fi,
      __syscall_openat: kn,
      _abort_js: Dr,
      _embind_register_bigint: nr,
      _embind_register_bool: ze,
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
    }, lc;
    function Uh() {
      oc(), D();
    }
    function Ho() {
      if (Ye > 0) {
        Xe = Ho;
        return;
      }
      if (Uh(), Me(), Ye > 0) {
        Xe = Ho;
        return;
      }
      function s() {
        var _a3;
        x(!lc), lc = true, t.calledRun = true, !L && (Ee(), se == null ? void 0 : se(t), (_a3 = t.onRuntimeInitialized) == null ? void 0 : _a3.call(t), $("onRuntimeInitialized"), x(!t._main, 'compiled without a main, but one is present. if you added it from JS, use Module["onRuntimeInitialized"]'), ve());
      }
      t.setStatus ? (t.setStatus("Running..."), setTimeout(() => {
        setTimeout(() => t.setStatus(""), 1), s();
      }, 1)) : s(), G();
    }
    function Bh() {
      var _a3;
      var s = T, l = M, u = false;
      T = M = (U) => {
        u = true;
      };
      try {
        $o(0);
        for (var p of [
          "stdout",
          "stderr"
        ]) {
          var w = m.analyzePath("/dev/" + p);
          if (!w) return;
          var S = w.object, A = S.rdev, N = Sn.ttys[A];
          ((_a3 = N == null ? void 0 : N.output) == null ? void 0 : _a3.length) && (u = true);
        }
      } catch {
      }
      T = s, M = l, u && Qe("stdio streams had content in them that was not flushed. you should set EXIT_RUNTIME to 1 (see the Emscripten FAQ), or make sure to emit a newline when you printf etc.");
    }
    var ri;
    ri = await te(), Ho(), Te ? e = t : e = new Promise((s, l) => {
      se = s, ge = l;
    });
    for (const s of Object.keys(t)) s in n || Object.defineProperty(n, s, {
      configurable: true,
      get() {
        le(`Access to module property ('${s}') is no longer possible via the module constructor argument; Instead, use the result of the module constructor.`);
      }
    });
    return e;
  }
  let Cs = null;
  function hp() {
    return Cs || (Cs = fp({
      print: (n) => console.log("micropolisengine:", n),
      printErr: (n) => console.error("micropolisengine: ERROR:", n),
      setStatus: (n) => console.log("micropolisengine: status:", n),
      locateFile: (n) => n.startsWith("/") ? n : `/${n}`,
      onRuntimeInitialized: () => console.log("micropolisengine: runtime initialized")
    }), Cs);
  }
  function Su(n) {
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
  function hc(n, e) {
    const t = Su(n);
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
      const r = hc(this.micropolisengine, this.micropolis);
      r ? (this.mapData = r.mapData, this.mopData = r.mopData) : console.warn("MicropolisSimulator: HEAPU16 view unavailable; mapData/mopData left null"), this.micropolis.init(), this.isInitialized = true;
    }
    syncMapViews() {
      if (!this.micropolisengine || !this.micropolis) return false;
      const e = hc(this.micropolisengine, this.micropolis);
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
  const ku = /* @__PURE__ */ new Set([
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
  ], xu = "micropolis-tile-set";
  function bp() {
    var _a2;
    try {
      const n = Number((_a2 = globalThis.localStorage) == null ? void 0 : _a2.getItem(xu));
      return Number.isInteger(n) && n >= 0 && n < Jn.length ? n : 0;
    } catch {
      return 0;
    }
  }
  function Tu(n) {
    var _a2;
    try {
      (_a2 = globalThis.localStorage) == null ? void 0 : _a2.setItem(xu, String(n));
    } catch {
    }
  }
  let Dt = q(null);
  function cn() {
    var _a2;
    const n = (_a2 = a(Dt)) == null ? void 0 : _a2.micropolis;
    if (!n) throw new Error("micropolisReactive: attach MicropolisSimulator before engine access");
    return n;
  }
  let Qs = q(0), gi = q(0), vi = q(0), eo = q(""), xa = q(""), Ta = q(0), Ea = q(0), Aa = q(0), to = q(0), no = q(0), ro = q(1), Gi = q(false), Jo = q(Rt(yo)), Pa = q(0), Zo = q(0), io = q(0), yn = q(0), pc = q(0), mc = q(Rt({
    x: 0,
    y: 0,
    w: 0,
    h: 0
  })), so = q(0), Vs = q(0), Ma = q(0), Ca = q(-1), Ia = q(0), Ra = q(0), La = q(false), Oa = q(false), Vi = q(false), Ys = q(Rt({
    visible: false
  })), Fa = q(0), Na = q(0), Da = q(0);
  function Lt() {
    var _a2, _b2;
    const n = (_a2 = a(Dt)) == null ? void 0 : _a2.micropolis;
    n && (O(Qs, n.totalFunds, true), O(gi, n.cityYear, true), O(vi, n.cityMonth, true), O(eo, n.cityName, true), O(xa, n.cityFileName, true), O(to, ((_b2 = n.gameLevel) == null ? void 0 : _b2.value) ?? Number(n.gameLevel), true), O(no, n.simSpeed, true), O(ro, n.simPasses, true), O(Gi, n.simPaused, true), O(io, n.cityTax, true), O(Fa, n.cityPop, true), O(Na, n.cityScore, true), O(Da, n.cityTime, true));
  }
  let Qo = null, oo = q(null), Eu = null, Au = null, Pu = null, Mu = q(Rt({
    strength: 0,
    at: 0
  }));
  const gc = 2e3;
  let Hr = Rt([]);
  class _p {
    autoGoto(e, t, r, i, o) {
      var _a2;
      (_a2 = a(oo)) == null ? void 0 : _a2(r, i, true);
    }
    didGenerateMap(e, t, r) {
      Lt(), Ft(yn);
    }
    didLoadCity(e, t, r) {
      Lt(), Ft(yn);
    }
    didLoadScenario(e, t, r, i) {
      Lt();
    }
    didLoseGame(e, t) {
      Lt();
    }
    didSaveCity(e, t, r) {
      Lt();
    }
    didTool(e, t, r, i, o) {
      Ft(yn);
    }
    didWinGame(e, t) {
      Lt();
    }
    didntLoadCity(e, t, r) {
    }
    didntSaveCity(e, t, r) {
    }
    makeSound(e, t, r, i, o, c) {
      Eu == null ? void 0 : Eu(r, i, o, c);
    }
    newGame(e, t) {
      Lt(), Ft(yn);
    }
    saveCityAs(e, t, r) {
      Lt();
    }
    sendMessage(e, t, r, i, o, c, d) {
      var _a2, _b2, _c2;
      O(Ca, r, true), O(Ia, i, true), O(Ra, o, true), O(La, c, true), O(Oa, d, true);
      const h = Hr[Hr.length - 1];
      r > 0 && !(h && h.index === r && h.year === a(gi) && h.month === a(vi)) && (Hr.push({
        index: r,
        x: i,
        y: o,
        picture: c,
        important: d,
        year: a(gi),
        month: a(vi)
      }), i >= 0 && o >= 0 && ku.has(r) && ((_b2 = (_a2 = a(Dt)) == null ? void 0 : _a2.micropolis) == null ? void 0 : _b2.autoGoto) && ((_c2 = a(oo)) == null ? void 0 : _c2(i, o, true)), Hr.length > gc && Hr.splice(0, Hr.length - gc));
    }
    showBudgetAndWait(e, t) {
      O(Vi, true), Ft(so), Au == null ? void 0 : Au();
    }
    showZoneStatus(e, t, r, i, o, c, d, h, f, b) {
      O(Ys, {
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
      Ft(yn), O(Mu, {
        strength: r,
        at: performance.now()
      }, true), Pu == null ? void 0 : Pu(r);
    }
    startGame(e, t) {
      Lt();
    }
    startScenario(e, t, r) {
      Lt();
    }
    updateBudget(e, t) {
      Ft(so);
    }
    updateCityName(e, t, r) {
      O(eo, r, true);
    }
    updateDate(e, t, r, i) {
      O(gi, r, true), O(vi, i, true);
    }
    updateDemand(e, t, r, i, o) {
      O(Ta, r, true), O(Ea, i, true), O(Aa, o, true);
    }
    updateEvaluation(e, t) {
      Ft(Vs);
    }
    updateFunds(e, t, r) {
      O(Qs, r, true);
    }
    updateGameLevel(e, t, r) {
      O(to, r, true);
    }
    updateHistory(e, t) {
      Ft(Ma);
    }
    updateMap(e, t) {
      Ft(yn);
    }
    updateOptions(e, t) {
      Ft(Pa), Lt();
    }
    updatePasses(e, t, r) {
      O(ro, r, true);
    }
    updatePaused(e, t, r) {
      O(Gi, r, true);
    }
    updateSpeed(e, t, r) {
      O(no, r, true);
    }
    updateTaxRate(e, t, r) {
      O(io, r, true);
    }
    delete() {
    }
  }
  const Sp = new _p();
  function kp() {
    var _a2, _b2, _c2;
    const n = (_a2 = a(Dt)) == null ? void 0 : _a2.micropolis;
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
    const n = (_a2 = a(Dt)) == null ? void 0 : _a2.micropolisengine;
    return n ? {
      w: n.WORLD_W,
      h: n.WORLD_H
    } : null;
  }
  function ea(n, e) {
    const t = Cu();
    return !t || n < 0 || e < 0 || n >= t.w || e >= t.h ? null : e * t.w + n;
  }
  const V = {
    get engineCallback() {
      return Sp;
    },
    attach(n) {
      var _a2;
      O(Dt, n, true), n.onPausedChange = (e) => {
        O(Gi, e, true);
      }, n.onSpeedChange = (e) => {
        O(Jo, e.id, true);
      }, n.onTileSetChange = (e) => {
        O(Zo, e, true), Tu(e);
      }, O(Zo, n.tileSet ?? 0, true), O(Jo, ((_a2 = n.speed) == null ? void 0 : _a2.id) ?? yo, true), Lt();
    },
    detach() {
      a(Dt) && (a(Dt).onPausedChange = null, a(Dt).onSpeedChange = null, a(Dt).onTileSetChange = null), O(Dt, null);
    },
    syncFromEngine: Lt,
    get quake() {
      return a(Mu);
    },
    get simulator() {
      return a(Dt);
    },
    get wasmModule() {
      var _a2;
      return ((_a2 = a(Dt)) == null ? void 0 : _a2.micropolisengine) ?? null;
    },
    memory: {
      get mapU16() {
        var _a2;
        return ((_a2 = a(Dt)) == null ? void 0 : _a2.mapData) ?? null;
      },
      get mopU16() {
        var _a2;
        return ((_a2 = a(Dt)) == null ? void 0 : _a2.mopData) ?? null;
      },
      get heapU16() {
        var _a2;
        const n = (_a2 = a(Dt)) == null ? void 0 : _a2.micropolisengine;
        return n ? Su(n) : null;
      },
      get mapWordLength() {
        var _a2;
        const n = (_a2 = a(Dt)) == null ? void 0 : _a2.micropolis;
        return n ? n.getMapSize() / 2 : 0;
      },
      get mopWordLength() {
        var _a2;
        const n = (_a2 = a(Dt)) == null ? void 0 : _a2.micropolis;
        return n ? n.getMopSize() / 2 : 0;
      },
      bounds: Cu,
      tileLinearIndex: ea,
      mapByteAddress() {
        var _a2, _b2;
        return ((_b2 = (_a2 = a(Dt)) == null ? void 0 : _a2.micropolis) == null ? void 0 : _b2.getMapAddress()) ?? 0;
      },
      mopByteAddress() {
        var _a2, _b2;
        return ((_b2 = (_a2 = a(Dt)) == null ? void 0 : _a2.micropolis) == null ? void 0 : _b2.getMopAddress()) ?? 0;
      }
    },
    peek: {
      scalars: kp,
      tile(n, e) {
        var _a2;
        const t = (_a2 = a(Dt)) == null ? void 0 : _a2.micropolis;
        return !t || ea(n, e) === null ? null : t.getTile(n, e);
      }
    },
    poke: {
      setTile(n, e, t) {
        const r = cn();
        ea(n, e) !== null && (r.setTile(n, e, t), Ft(yn));
      },
      setFunds(n) {
        cn().setFunds(n), Lt();
      },
      setCityTax(n) {
        cn().setCityTax(n), Lt();
      },
      setPasses(n) {
        cn().setPasses(n), Lt();
      },
      setSpeed(n) {
        cn().setSpeed(n), Lt();
      },
      setGameLevel(n) {
        cn().setGameLevel(n), Lt();
      },
      pause() {
        cn().pause(), Lt();
      },
      resume() {
        cn().resume(), Lt();
      },
      doTool(n, e, t) {
        const r = cn().doTool(n, e, t);
        return Ft(yn), r;
      },
      loadCity(n) {
        const e = cn().loadCity(n);
        return Lt(), Ft(yn), e;
      },
      generateSomeRandomCity() {
        cn().generateSomeRandomCity(), Lt(), Ft(yn);
      },
      clearMap() {
        cn().clearMap(), Lt(), Ft(yn);
      },
      generateMap(n) {
        cn().generateMap(n), Lt(), Ft(yn);
      },
      updateMaps() {
        cn().updateMaps(), Ft(yn);
      },
      updateEvaluation() {
        cn().updateEvaluation(), Ft(Vs);
      },
      updateFundsFromEngine() {
        cn().updateFunds(), Lt();
      },
      doBudget() {
        cn().doBudget(), Lt(), O(Vi, false);
      },
      setAutoBudget(n) {
        cn().setAutoBudget(n), Lt();
      },
      bumpMap() {
        Ft(yn);
      }
    },
    registerMapPan(n) {
      O(oo, n, true);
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
      (_a2 = a(oo)) == null ? void 0 : _a2(n, e, t);
    },
    registerSound(n) {
      Eu = n;
    },
    clearBudgetModalRequest() {
      O(Vi, false);
    },
    clearZoneStatus() {
      O(Ys, {
        visible: false
      }, true);
    },
    get attachedSimulator() {
      return a(Dt);
    },
    get totalFunds() {
      return a(Qs);
    },
    get cityYear() {
      return a(gi);
    },
    get cityMonth() {
      return a(vi);
    },
    get cityName() {
      return a(eo);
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
      return a(to);
    },
    get simSpeed() {
      return a(no);
    },
    get simPasses() {
      return a(ro);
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
      Ft(Pa);
    },
    get cityTax() {
      return a(io);
    },
    get mapRevision() {
      return a(yn);
    },
    get mapCameraRevision() {
      return a(pc);
    },
    bumpMapCameraRevision() {
      Ft(pc);
    },
    get mapView() {
      return a(mc);
    },
    setMapView(n, e, t, r) {
      O(mc, {
        x: n,
        y: e,
        w: t,
        h: r
      }, true);
    },
    get budgetRevision() {
      return a(so);
    },
    get evaluationRevision() {
      return a(Vs);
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
      return a(Ys);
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
      return ((_b2 = (_a2 = a(Dt)) == null ? void 0 : _a2.micropolisengine) == null ? void 0 : _b2.WORLD_W) ?? 0;
    },
    get worldHeight() {
      var _a2, _b2;
      return ((_b2 = (_a2 = a(Dt)) == null ? void 0 : _a2.micropolisengine) == null ? void 0 : _b2.WORLD_H) ?? 0;
    },
    getSnapshot() {
      var _a2, _b2, _c2, _d2;
      return {
        totalFunds: a(Qs),
        cityYear: a(gi),
        cityMonth: a(vi),
        cityName: a(eo),
        cityFileName: a(xa),
        demandR: a(Ta),
        demandC: a(Ea),
        demandI: a(Aa),
        gameLevel: a(to),
        simSpeed: a(no),
        simPasses: a(ro),
        simPaused: a(Gi),
        cityTax: a(io),
        mapRevision: a(yn),
        budgetRevision: a(so),
        evaluationRevision: a(Vs),
        historyRevision: a(Ma),
        messageIndex: a(Ca),
        messageX: a(Ia),
        messageY: a(Ra),
        messagePicture: a(La),
        messageImportant: a(Oa),
        budgetModalRequested: a(Vi),
        zoneStatus: a(Ys),
        cityPop: a(Fa),
        cityScore: a(Na),
        cityTime: a(Da),
        worldWidth: ((_b2 = (_a2 = a(Dt)) == null ? void 0 : _a2.micropolisengine) == null ? void 0 : _b2.WORLD_W) ?? 0,
        worldHeight: ((_d2 = (_c2 = a(Dt)) == null ? void 0 : _c2.micropolisengine) == null ? void 0 : _d2.WORLD_H) ?? 0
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
  class dl {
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
  class Op extends dl {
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
    const r = (n == null ? void 0 : n.strideX) ?? (n == null ? void 0 : n.tileWidth) ?? 16, i = (n == null ? void 0 : n.strideY) ?? (n == null ? void 0 : n.tileHeight) ?? 16, o = (n == null ? void 0 : n.atlasWidth) ?? e - ((n == null ? void 0 : n.atlasX) ?? 0), c = (n == null ? void 0 : n.atlasHeight) ?? t - ((n == null ? void 0 : n.atlasY) ?? 0), d = Math.max(1, Math.floor(o / r)), h = Math.max(1, Math.floor(c / i)), f = d * h, b = (n == null ? void 0 : n.tileCount) ?? f, y = (n == null ? void 0 : n.tilesPerSet) ?? b, g = Math.max(1, Math.ceil(y / d)), k = Math.max(1, Math.floor(c / (g * i)));
    return {
      tilesPerRow: d,
      tilesPerSet: y,
      rowsPerSet: g,
      setsPerTexture: k,
      tileCount: b
    };
  }
  function Up(n) {
    return n.sampling === "pixel" || n.sampling === "nearest" ? 0 : 1;
  }
  class Bp extends dl {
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
        const k = g.sheetUrl ?? na, _ = this.sheet(k);
        if (typeof _ == "string") continue;
        const v = k !== na;
        let T = v ? g.srcX ?? 0 : 0, M = v ? g.srcY ?? 0 : 0, E = v ? g.srcW ?? _.width : 1, L = v ? g.srcH ?? _.height : 1;
        g.flipX && ([T, E] = [
          T + E,
          -E
        ]), g.flipY && ([M, L] = [
          M + L,
          -L
        ]);
        const x = g.color ?? $p, C = f * Ui;
        d.set([
          g.x,
          g.y,
          g.w,
          g.h,
          T,
          M,
          E,
          L
        ], C), d.set(x, C + 8), d.set(g.color2 ?? x, C + 12), d.set([
          g.dash ?? 0,
          g.axis === "y" ? 1 : 0,
          g.origin ?? 0,
          g.offset ?? 0
        ], C + 16), d.set([
          g.opacity ?? 1,
          g.rotation ?? 0,
          g.pivotX ?? g.x + g.w / 2,
          g.pivotY ?? g.y + g.h / 2
        ], C + 20);
        const D = h[h.length - 1];
        D && D.bindGroup === _.bindGroup ? D.count++ : h.push({
          bindGroup: _.bindGroup,
          first: f,
          count: 1
        }), f++;
      }
      if (!f) return;
      const b = f * Ui * 4;
      let y = this.buffers[o] ?? null;
      (!y || y.size < b) && (y == null ? void 0 : y.destroy(), y = this.buffers[o] = this.device.createBuffer({
        size: Math.max(1024, 2 ** Math.ceil(Math.log2(b))),
        usage: GPUBufferUsage.VERTEX | GPUBufferUsage.COPY_DST
      })), this.device.queue.writeBuffer(y, 0, d, 0, f * Ui), e.setPipeline(this.pipeline), e.setVertexBuffer(0, y);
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
    const r = n.atlasWidth ?? e - n.atlasX, i = n.atlasHeight ?? t - n.atlasY, o = Math.max(1, Math.floor(r / n.strideX)), c = Math.max(1, Math.floor(i / n.strideY)), d = o * c, h = n.tileCount ?? d, f = n.tilesPerSet ?? h, b = Math.max(1, Math.ceil(f / o)), y = Math.max(1, Math.floor(i / (b * n.strideY)));
    return {
      tilesPerRow: o,
      tilesPerSet: f,
      rowsPerSet: b,
      setsPerTexture: y,
      tileCount: h
    };
  }
  class kr extends dl {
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
      const y = await b.requestAdapter();
      if (!y) throw new Error("WebGPU adapter unavailable.");
      this.device = await y.requestDevice(), this.presentationFormat = b.getPreferredCanvasFormat(), this.context = t, this.context.configure({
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
      const t = this.overlays, r = fc[t.palette] ?? fc.x11, i = this.cursorUnit(), o = t.cursorStyle, c = 0.5 - 0.5 * Math.cos(2 * Math.PI * e / this.throbPeriod);
      return t.tileCursors.map((d) => {
        const [h, f] = this.worldTileToDevice(d.tileX, d.tileY), [b, y] = this.worldTileToDevice(d.tileX + d.tilesW, d.tileY + d.tilesH), g = i + Math.round((d.throb ?? 0) * i * c), k = ip(d, r, o.look ?? "bevel");
        return {
          l: Ms(h),
          t: Ms(f),
          r: Ms(b),
          b: Ms(y),
          inner: (o.inner ?? 1) * g,
          code: (o.color ?? 1) * g,
          outer: (o.outer ?? 1) * g,
          dash: k.dashed ? (o.dash ?? 4) * i : 0,
          march: (d.march ?? 0) * i,
          ...k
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
  let Lu = q(Rt([])), Ou = q(Rt([]));
  function Zp(n) {
    O(Ou, n, true);
  }
  function Qp(n) {
    O(Lu, n, true);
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
  function Is(n, e) {
    return n >= e.edgePx ? 0 : e.ramp(Math.min(1, Math.max(0, (e.edgePx - n) / e.edgePx)));
  }
  function cm(n, e, t, r, i = lm) {
    const o = (Is(t - n, i) - Is(n, i)) * i.maxVelocityPxPerSec, c = (Is(r - e, i) - Is(e, i)) * i.maxVelocityPxPerSec;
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
  const Ua = "cabinet-voice", vc = [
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
  ], yc = [
    ...vc.map((n) => new RegExp(`^${n} \\((Premium|Enhanced)\\)`)),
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
    ...vc.map((n) => new RegExp(`^${n}\\b`)),
    /^Microsoft (Zira|Hazel|Susan)\b/
  ], um = /^(Albert|Bad News|Bahh|Bells|Boing|Bubbles|Cellos|Deranged|Good News|Hysterical|Jester|Junior|Organ|Pipe Organ|Superstar|Trinoids|Whisper|Wobble|Zarvox|Ralph|Fred|Grandma|Grandpa|Eddy|Flo|Reed|Rocko|Sandy|Shelley)\b/, wc = (n) => {
    const e = yc.findIndex((r) => r.test(n.name)), t = e < 0 ? yc.length + (um.test(n.name) ? 1 : 0) : e;
    return (n.localService === false ? 1e3 : 0) + t;
  }, bc = [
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
  }, St = Rt({
    name: "",
    you: "",
    voices: [],
    volume: Gr.volume.normal,
    rate: Gr.rate.normal,
    pitch: Gr.pitch.normal
  });
  let _c = false;
  function Sc() {
    var _a2;
    const n = ((_a2 = globalThis.speechSynthesis) == null ? void 0 : _a2.getVoices()) ?? [];
    St.voices = n.filter((e) => /^en\b/i.test(e.lang)).sort((e, t) => wc(e) - wc(t) || e.name.localeCompare(t.name));
  }
  function Nr() {
    if (!(_c || typeof window > "u" || !globalThis.speechSynthesis)) {
      _c = true, St.name = localStorage.getItem(Ua) ?? "", St.you = localStorage.getItem(Ba) ?? "";
      for (const [n, e] of Object.entries(Gr)) {
        const t = Number(localStorage.getItem(e.key) ?? NaN);
        St[n] = Number.isFinite(t) ? Math.min(e.max, Math.max(e.min, t)) : e.normal;
      }
      Sc(), speechSynthesis.addEventListener("voiceschanged", Sc);
    }
  }
  function kc(n, e) {
    const t = Gr[n];
    St[n] = Math.min(t.max, Math.max(t.min, e)), St[n] === t.normal ? localStorage.removeItem(t.key) : localStorage.setItem(t.key, String(St[n]));
  }
  function dm() {
    return Nr(), {
      volume: St.volume,
      rate: St.rate,
      pitch: St.pitch
    };
  }
  function fm(n) {
    St.name = n, n ? localStorage.setItem(Ua, n) : localStorage.removeItem(Ua);
  }
  function $a() {
    return Nr(), St.voices.find((n) => n.name === St.name) ?? St.voices[0] ?? null;
  }
  function xc() {
    return Nr(), St.voices.find((n) => n.localService !== false) ?? null;
  }
  const hm = () => {
    var _a2;
    return ((_a2 = St.voices[0]) == null ? void 0 : _a2.name) ?? "";
  }, pm = () => {
    var _a2;
    return ((_a2 = Nu()) == null ? void 0 : _a2.name) ?? "";
  };
  function mm(n) {
    St.you = n, n ? localStorage.setItem(Ba, n) : localStorage.removeItem(Ba);
  }
  function Nu() {
    var _a2;
    Nr();
    const n = (_a2 = $a()) == null ? void 0 : _a2.name, e = St.voices.filter((r) => r.name !== n), t = (r) => {
      const i = bc.findIndex((o) => o.test(r.name));
      return i < 0 ? bc.length : i;
    };
    return [
      ...e
    ].sort((r, i) => t(r) - t(i))[0] ?? $a();
  }
  function gm() {
    return Nr(), St.voices.find((n) => n.name === St.you) ?? Nu();
  }
  function ss(n, e = $a()) {
    const t = new SpeechSynthesisUtterance(n);
    return e && (t.voice = e, t.lang = e.lang), Object.assign(t, dm()), t;
  }
  const vm = (n) => ss(n, gm()), fl = [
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
  ], hl = fl.flatMap((n) => n.tools), us = Object.fromEntries(hl.map((n) => [
    n.id,
    n
  ])), ym = Object.fromEntries(hl.filter((n) => n.shortcut && !n.disabled).map((n) => [
    n.shortcut.toLowerCase(),
    n.id
  ]));
  function pl(n) {
    return "$" + n.cost.toLocaleString("en-US");
  }
  function Du(n) {
    return `${n.label} ${pl(n)}`;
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
    const o = ao(e, t, n);
    for (let c = o.y; c < o.y + o.h; c++) for (let d = o.x; d < o.x + o.w; d++) {
      const h = r(d, c);
      if (h !== null && h >= i[0] && h <= i[1]) return true;
    }
    return false;
  }
  const Sm = (n) => Uu[n] ?? 1;
  function ao(n, e, t) {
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
  const Ot = Rt(Tm()), Qn = new Fu((n) => `/sounds/${n}.mp3`), ki = new Fu((n) => `/sounds/${n}.mp3`), Em = {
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
  const ml = (n) => `tools.${n}.label`;
  function Mm(n) {
    return typeof n.action == "string" && n.action in us ? ml(n.action) : n.submenu && n.label ? `pies.${n.label.toLowerCase()}.label` : null;
  }
  const ir = Rt({
    last: ""
  });
  function Cm() {
    if (!Ot.speech) {
      ir.last = "Speech is off";
      return;
    }
    if (Ot.speechSource === "synth" && !globalThis.speechSynthesis) {
      ir.last = "This browser has no speech synthesizer";
      return;
    }
    ir.last = "Trying\u2026", mr = {
      token: "",
      at: 0,
      heard: false
    }, gl(ml("road"), "Road"), setTimeout(() => {
      ir.last === "Trying\u2026" && (ir.last = "Nothing started in two seconds: the synthesizer may be stuck. Reloading the page usually frees it.");
    }, 2e3);
  }
  let mr = {
    token: "",
    at: 0,
    heard: false
  };
  const Im = 2e3;
  function gl(n, e, t = 1) {
    if (!Ot.speech || !e) return;
    ki.stopCut();
    const r = {
      token: n ?? e,
      at: performance.now(),
      heard: false
    };
    mr = r;
    const i = Ot.speechSource === "custom" && n ? Pm(n) : null;
    if (!i) return Wa(e, t, r);
    $u(), ki.play(i, {
      cut: true,
      volume: St.volume * t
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
      const c = o ? ss(n, xc() ?? void 0) : ss(n);
      c.onend = () => {
      }, c.volume *= e, c.onstart = () => {
        t.heard = true, ir.last = `Synthesizer said "${n}"${c.voice ? ` (${c.voice.name})` : ""}`;
      }, c.onerror = (d) => {
        d.error !== "interrupted" && d.error !== "canceled" && (ir.last = `Synthesizer could not say "${n}": ${d.error}`);
      }, r.paused && r.resume(), r.speak(c), !o && c.voice && c.voice.localService === false && xc() && setTimeout(() => {
        mr !== t || t.heard || (r.cancel(), setTimeout(() => i(true), 30));
      }, 1e3);
    };
    $u() ? setTimeout(() => i(), 30) : i();
  }
  function Wu() {
    var _a2;
    Qn.enabled = Ot.effects, Qn.volume = Ot.volume, ki.enabled = Ot.speech;
    try {
      (_a2 = globalThis.localStorage) == null ? void 0 : _a2.setItem(Bu, JSON.stringify(Ot));
    } catch {
    }
  }
  function Wr(n) {
    var _a2;
    Object.assign(Ot, n), Wu(), (n.speech === false || n.speechSource) && ((_a2 = globalThis.speechSynthesis) == null ? void 0 : _a2.cancel(), ki.stopCut());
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
    }), V.registerSound((e, t) => {
      Qn.play(t.replace("-", ""));
    }), () => {
      removeEventListener("pointerdown", n, {
        capture: true
      }), removeEventListener("keydown", n, {
        capture: true
      }), V.registerSound(null);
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
    const e = ml(n);
    mr.token === e && mr.heard && performance.now() - mr.at < Im || gl(e, ((_a2 = us[n]) == null ? void 0 : _a2.label) ?? n);
  }
  const Tc = 0.6, Fm = 1.8;
  function zu() {
    if (!Ot.sorry) {
      Qn.play("bop", {
        volume: 0.5,
        speed: 0.6
      });
      return;
    }
    const n = Tc * (Fm / Tc) ** Math.random();
    Qn.play("Sorry", {
      speed: n
    });
  }
  function vl(n) {
    if (!n) return;
    if (!Ot.speech) {
      Qn.play("woosh", {
        volume: 0.4
      });
      return;
    }
    const e = n.label ?? "";
    gl(Mm(n), n.submenu && e ? `${e}?` : e, n.disabled ? Ot.disabledVolume : 1);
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
  function yl() {
    Qn.play("bop", {
      volume: 0.6
    });
  }
  function wl() {
    Qn.play("oop", {
      volume: 0.8
    });
  }
  function Um(n, e, t = 1) {
    const [r, i] = n, [o, c] = e, d = o - r, h = c - i;
    if (d === 0 && h === 0) return [];
    const f = [];
    if (t <= 1) {
      let y = r, g = i;
      const k = Math.sign(d), _ = Math.sign(h), v = Math.abs(d), T = Math.abs(h);
      let M = 0, E = 0;
      for (; M < v || E < T; ) E >= T || M < v && (M + 0.5) / v < (E + 0.5) / T ? (y += k, M++) : (g += _, E++), f.push([
        y,
        g
      ]);
      return f;
    }
    const b = Math.ceil(Math.max(Math.abs(d), Math.abs(h)) / t);
    for (let y = 1; y <= b; y++) {
      const g = y / b, k = [
        Math.round(r + d * g),
        Math.round(i + h * g)
      ], _ = f[f.length - 1];
      (!_ || _[0] !== k[0] || _[1] !== k[1]) && f.push(k);
    }
    return f;
  }
  const bl = "smoke-puff", Bm = 1, $m = "airplane", Wm = 3, zm = "x11-sprite-plane.png", Hm = 48, Vm = 48, Ym = {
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
    return e === bl ? ov() : Vu(n, e);
  }
  function uv(n, e) {
    var _a2, _b2;
    const t = bo(e.packId, e.manifestId);
    if (!t) return null;
    const r = av(n), i = lv(n), o = e.xHot ?? ((_a2 = ia(t, e.frame).hotspot) == null ? void 0 : _a2.x) ?? 0, c = e.yHot ?? ((_b2 = ia(t, e.frame).hotspot) == null ? void 0 : _b2.y) ?? 0, d = e.scale ?? 1, h = t.frameWidth * r * d, f = t.frameHeight * i * d, [b, y] = n.worldPixelToScreen([
      e.worldX,
      e.worldY
    ]), g = {
      x: b - o * r * d,
      y: y - c * i * d,
      w: h,
      h: f
    }, k = ia(t, e.frame), _ = Object.entries(k).map(([v, T]) => ({
      id: v,
      x: g.x + T.x * r * d,
      y: g.y + T.y * i * d
    }));
    return {
      bounds: g,
      attachments: _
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
      const c = o.frames.find((M) => M.index === i.frame) ?? o.frames[0], d = {
        ...o.defaultMeasurements,
        ...c == null ? void 0 : c.measurements
      }, h = i.xHot ?? ((_a2 = d.hotspot) == null ? void 0 : _a2.x) ?? 0, f = i.yHot ?? ((_b2 = d.hotspot) == null ? void 0 : _b2.y) ?? 0, b = t * (i.scale ?? 1), [y, g] = e.worldPixelToDevice(i.worldX, i.worldY), k = y - h * b, _ = g - f * b, v = o.frameWidth * b, T = o.frameHeight * b;
      if (i.manifestId === bl) {
        r.push({
          x: Math.round(k + v / 4),
          y: Math.round(_ + T / 4),
          w: Math.round(v / 2),
          h: Math.round(T / 2),
          color: dv(i.tint, i.opacity ?? 0.7)
        });
        continue;
      }
      !o.sheetUrl || !c || r.push({
        sheetUrl: o.sheetUrl,
        x: Math.round(k),
        y: Math.round(_),
        w: Math.round(v),
        h: Math.round(T),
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
    }).sort((e, t) => Ac(e) - Ac(t) || e.localeCompare(t)).join("+");
  }
  function yv(n) {
    return {
      ...n,
      labelKey: n.labelKey ?? sa(n.id, "label"),
      descriptionKey: n.descriptionKey ?? (n.description ? sa(n.id, "description") : void 0),
      groupKey: n.groupKey ?? (n.group ? sa(n.id, "group") : void 0)
    };
  }
  function Ec(n) {
    const e = [];
    return n.altKey && e.push("alt"), n.ctrlKey && e.push("control"), n.metaKey && e.push("meta"), n.shiftKey && e.push("shift"), n.key === " " ? e.push("space") : n.key === "+" ? e.push("plus") : e.push(n.key.length === 1 ? n.key : n.key.toLowerCase()), za(e.join("+"));
  }
  function Ac(n) {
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
  const Ut = new vv();
  let qu = () => 0;
  function xv(n) {
    qu = n;
  }
  const Tv = new kv(() => qu(), 1).attach(Ut), lo = [
    {
      id: "auto-budget",
      label: "Auto Budget",
      about: "The city sets its own funding each year",
      get: (n) => n.autoBudget,
      set: (n, e) => n.setAutoBudget(e)
    },
    {
      id: "auto-bulldoze",
      label: "Auto Bulldoze",
      about: "Building clears trees and rubble in the way",
      get: (n) => n.autoBulldoze,
      set: (n, e) => n.setAutoBulldoze(e)
    },
    {
      id: "auto-goto",
      label: "Auto Goto",
      about: "The map slides to where something happens",
      get: (n) => n.autoGoto,
      set: (n, e) => n.setAutoGoto(e)
    },
    {
      id: "disasters",
      label: "Disasters",
      about: "Disasters happen on their own",
      get: (n) => n.enableDisasters,
      set: (n, e) => n.setEnableDisasters(e)
    },
    {
      id: "sound",
      label: "City Sounds",
      about: "The city makes its own sounds: sirens, horns, explosions",
      get: (n) => n.enableSound,
      set: (n, e) => n.setEnableSound(e)
    },
    {
      id: "animation",
      label: "Animation",
      about: "Tiles animate: traffic, smoke, water",
      get: (n) => n.doAnimation,
      set: (n, e) => n.setDoAnimation(e)
    },
    {
      id: "messages",
      label: "Messages",
      about: "The city tells you what it needs",
      get: (n) => n.doMessages,
      set: (n, e) => n.setDoMessages(e)
    },
    {
      id: "notices",
      label: "Notices",
      about: "Important events are announced",
      get: (n) => n.doNotices,
      set: (n, e) => n.setDoNotices(e)
    }
  ], ju = Object.fromEntries(lo.map((n) => [
    n.id,
    n
  ])), Xu = 1023, Ev = 816, Av = 0, Pv = 2, Mv = 20, Cv = 48, Pc = 4096, Mc = 8192, Iv = 42;
  function Rv(n, e, t) {
    const r = Math.floor(e.length / t), i = (y) => y === Av || (y & (Pc | Mc)) === (Pc | Mc), o = (y, g) => {
      if (y < 0 || g < 0 || y >= r || g >= t) return false;
      const k = e[y * t + g] & Xu;
      return k >= Pv && k <= Mv;
    }, c = [], d = [];
    for (let y = 0; y < r; y++) for (let g = 0; g < t; g++) i(e[y * t + g]) && (d.push([
      y,
      g
    ]), (o(y - 1, g) || o(y + 1, g) || o(y, g - 1) || o(y, g + 1)) && c.push([
      y,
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
  const Lv = 5, Ov = 6, Cc = (n, e) => {
    try {
      return (n.getActiveSprites() ?? []).some((t) => t.type === e && t.frame !== 0);
    } catch {
      return false;
    }
  }, Ic = (n) => {
    if (!n) return 0;
    let e = 0;
    for (let t = 0; t < n.length; t++) e = e * 31 + n[t] | 0;
    return e;
  };
  function Rc(n, e, t, r) {
    if (!n) return t(), {
      ok: true
    };
    const i = Ic(n);
    for (let o = 0; o < e; o++) if (t(), Ic(n) !== i) return {
      ok: true
    };
    return {
      ok: false,
      why: r
    };
  }
  const Rs = {
    ok: true
  }, Gu = [
    {
      id: "monster",
      label: "Monster",
      make: (n) => Cc(n, Lv) ? {
        ok: false,
        busy: true,
        why: "The monster is still about"
      } : (n.makeMonster(), Rs)
    },
    {
      id: "fire",
      label: "Fire",
      make: (n, e) => Rc(e, 40, () => n.makeFire(), "Nothing here will burn")
    },
    {
      id: "flood",
      label: "Flood",
      make: (n, e, t) => {
        const r = Rc(e, 20, () => n.makeFlood(), "");
        return r.ok || !e ? r : Rv(n, e, t);
      }
    },
    {
      id: "meltdown",
      label: "Meltdown",
      make: (n, e) => e && !e.some((t) => (t & Xu) === Ev) ? {
        ok: false,
        why: "There is no nuclear power plant to melt down"
      } : (n.makeMeltdown(), Rs)
    },
    {
      id: "tornado",
      label: "Tornado",
      make: (n) => Cc(n, Ov) ? {
        ok: false,
        busy: true,
        why: "The tornado is still about"
      } : (n.makeTornado(), Rs)
    },
    {
      id: "earthquake",
      label: "Earthquake",
      make: (n) => (n.makeEarthquake(), Rs)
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
      if (Ut.get("sim.toggle-pause")) {
        oa = true;
        return;
      }
      Ut.registerAll(Dv()), oa = true;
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
            oneOf: hl.filter((n) => !n.disabled).map((n) => n.id)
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
          const e = n.simulator.micropolis, t = n.simulator.micropolisengine, r = n.args, i = e.getTile(r.x, r.y) & 1023, o = t.WORLD_W, c = t.WORLD_H, d = _m(r.tool, r.x, r.y, (y, g) => y < 0 || g < 0 || y >= o || g >= c ? null : e.getTile(y, g) & 1023), h = e.doTool(wm(t, r.tool), r.x, r.y);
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
        description: `Run the city at ${n.label}: about ${Math.round(_u(n))} steps a second`,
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
            oneOf: lo.map((n) => n.id)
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
        run: (n) => Ls(n, -1, 0)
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
        run: (n) => Ls(n, 1, 0)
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
        run: (n) => Ls(n, 0, -1)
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
        run: (n) => Ls(n, 0, 1)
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
        run: (n) => Oc(n, Lc(n, 1.025))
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
        run: (n) => Oc(n, Lc(n, 0.975))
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
  function Ls(n, e, t) {
    var _a2;
    const { simulator: r, tileRenderer: i } = n;
    if (!r || !i) return;
    Tr(i, false);
    const o = ci(i);
    if (o <= 0) return;
    const c = 48 * Number(((_a2 = n.args) == null ? void 0 : _a2.scale) ?? 1);
    i.panBy(e * c / o, t * c / o), r.render();
  }
  function Lc(n, e) {
    var _a2;
    const t = Number((_a2 = n.args) == null ? void 0 : _a2.factor);
    return Number.isFinite(t) && t > 0.5 && t < 2 ? t : e;
  }
  function Oc(n, e) {
    const { simulator: t, tileRenderer: r } = n;
    !t || !r || (r.zoomBy(e), t.render());
  }
  let Os = q("road"), oi = q(null), la = q(null), ca = q(0), Bi = q(0);
  const It = {
    get activeToolId() {
      return a(Os);
    },
    get toolRevision() {
      return a(ca);
    },
    setActiveTool(n) {
      var _a2;
      ((_a2 = us[n]) == null ? void 0 : _a2.disabled) || a(Os) !== n && (a(Os) === "query" && V.clearZoneStatus(), O(Os, n, true), O(la, null), O(ca, a(ca) + 1), Om(n));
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
        a(oi) !== null && (O(oi, null), O(Bi, a(Bi) + 1));
        return;
      }
      const e = Math.floor(n[0]), t = Math.floor(n[1]);
      ((_a2 = a(oi)) == null ? void 0 : _a2[0]) === e && ((_b2 = a(oi)) == null ? void 0 : _b2[1]) === t || (O(oi, [
        e,
        t
      ], true), O(Bi, a(Bi) + 1));
    },
    get lastToolFeedback() {
      return a(la);
    },
    setLastToolFeedback(n) {
      O(la, n, true);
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
  function _l(n, e, t = performance.now(), r = 0) {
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
    ].map((i, o) => _l(i, e, t, o + 1));
    return () => r.forEach((i) => i());
  }
  var $v = ne('<canvas class="tileview-canvas svelte-1ogsnyu" tabindex="0"></canvas>');
  function Wv(n, e) {
    kt(e, true);
    const t = {
      ...wo
    }, r = [
      Ku
    ], i = 16, o = 16;
    let c = null, d = null, h = null, f = null, b = false, y = false, g = q(false), k = q(null), _ = null, v = false, T = false, M = q(false), E = true, L = 0, x = null, C = false, D = null;
    function G(F, he) {
      if (!C || !D) return [
        F,
        he
      ];
      const $e = F - D[0], Ze = he - D[1];
      return Math.abs($e) >= Math.abs(Ze) ? [
        F,
        D[1]
      ] : [
        D[0],
        he
      ];
    }
    function $(F) {
      if (!C || !H) return F;
      const he = F[0] - H[0], $e = F[1] - H[1];
      return Math.abs(he) >= Math.abs($e) ? [
        F[0],
        H[1]
      ] : [
        H[0],
        F[1]
      ];
    }
    let Z = q(false), fe = [
      0,
      0
    ], ke = [
      0,
      0
    ], H = [
      0,
      0
    ], Q = false, se = false, ge = false, Te = false, Se = false, Me = false, Ee = 0.05, ve = null, le = 1e3 / 60, W = [], re = null, _e = 0;
    const xe = {};
    let K = 4, Le = 100, ue = null, He = null, te = "";
    function de(F) {
      if (!c) return [
        0,
        0
      ];
      const he = c.getBoundingClientRect();
      return [
        F.clientX - he.left,
        F.clientY - he.top
      ];
    }
    function Oe(F) {
      !f || !a(g) || !_ || (Tr(f, false), fe = de(F), C = F.ctrlKey, F.shiftKey !== a(Z) && O(Z, F.shiftKey, true), Fv(f, _, $(fe)), Pt(), Je(), Nt());
    }
    let Be = 0, rt = 0;
    function je() {
      if (!c) return {
        vx: 0,
        vy: 0
      };
      const F = c.getBoundingClientRect();
      return cm(fe[0], fe[1], F.width, F.height);
    }
    function Nt() {
      if (Be || !(v || a(g)) || !f) return;
      const F = je();
      !F.vx && !F.vy || (rt = performance.now(), Be = requestAnimationFrame(j));
    }
    function j(F) {
      if (Be = 0, !(v || a(g)) || !f) return;
      const he = je();
      if (C && a(g) && H && (Math.abs(fe[0] - H[0]) >= Math.abs(fe[1] - H[1]) ? he.vy = 0 : he.vx = 0), !he.vx && !he.vy) return;
      const $e = Math.min(0.05, Math.max(0, (F - rt) / 1e3));
      rt = F, Tr(f, false);
      const Ze = ci(f);
      if (Ze > 0) {
        const bt = a(g) ? -1 : 1;
        f.panBy(bt * he.vx * $e / Ze, bt * he.vy * $e / Ze), a(g) ? _ = f.viewport.screenToWorldTile(fe) : (ke = f.viewport.screenToWorldTile(fe), It.setHoverTile(ke), J(ke[0], ke[1])), Pt(), Je();
      }
      Be = requestAnimationFrame(j);
    }
    function ye(F) {
      a(g) && (F && a(k) !== null && F.button !== a(k) || (O(g, false), O(k, null), _ = null, window.removeEventListener("mousemove", Oe), window.removeEventListener("mouseup", ye), Je()));
    }
    function X() {
      window.addEventListener("mousemove", Oe), window.addEventListener("mouseup", ye);
    }
    function We() {
      return {
        source: "keyboard",
        simulator: ue,
        tileRenderer: f,
        tileLayersLength: r.length,
        heatFlowRangeLow: K,
        heatFlowRangeHigh: Le,
        args: {}
      };
    }
    function Ke() {
      return Q || se || ge || Te;
    }
    function ct(F) {
      const he = {};
      return Q && xe.left != null && (he.left = F - xe.left), se && xe.right != null && (he.right = F - xe.right), ge && xe.up != null && (he.up = F - xe.up), Te && xe.down != null && (he.down = F - xe.down), he;
    }
    function it(F, he = performance.now()) {
      if (!f || !ue || F <= 0) return false;
      const $e = ct(he);
      if (Object.keys($e).length === 0) return false;
      Tr(f, false);
      const Ze = ci(f);
      if (Ze <= 0) return false;
      const { screenDx: bt, screenDy: Fe } = om($e, F, t);
      return bt === 0 && Fe === 0 ? false : (f.panBy(bt / Ze, Fe / Ze), Pt(), Je(), true);
    }
    function wt(F) {
      if (!Ke() || !f || !ue) {
        re = null, _e = 0;
        return;
      }
      re = requestAnimationFrame(wt);
      const he = _e;
      _e = F, !(he <= 0) && it(Math.min((F - he) / 1e3, 0.05), F);
    }
    function Y() {
      typeof window > "u" || re === null && (_e = 0, re = requestAnimationFrame(wt));
    }
    function be() {
      re !== null && typeof window < "u" && (cancelAnimationFrame(re), re = null), _e = 0;
    }
    function De(F) {
      tn();
      const he = performance.now();
      xe[F] = he, it(1 / 60, he), Y();
    }
    function Ve(F) {
      delete xe[F], Ke() || be();
    }
    function Qe(F) {
      W.indexOf(F) < 0 && W.push(F), ve === null && (ve = setInterval(dt, le));
    }
    function ut(F) {
      F === null ? W = [] : W.indexOf(F) >= 0 && W.splice(W.indexOf(F), 1), W.length === 0 && ve !== null && (clearInterval(ve), ve = null);
    }
    function dt() {
      if (!f || !ue) return;
      const F = We();
      Se && Ut.dispatch("view.zoom-in", F), Me && Ut.dispatch("view.zoom-out", F);
    }
    function Pt() {
      const F = f == null ? void 0 : f.viewport;
      if (!F) return;
      const he = `${F.panX},${F.panY},${F.zoom},${F.screenWidth},${F.screenHeight},${F.screenZoomFactor}`;
      if (he === te) return;
      te = he;
      const $e = f ? ci(f) : 0;
      $e > 0 && V.setMapView(F.panX, F.panY, F.screenWidth / $e, F.screenHeight / $e), V.bumpMapCameraRevision();
    }
    Nv(), yt(() => {
      V.mapRevision, y && f && Je();
    });
    async function Vt(F) {
      console.log("TileView.svelte: initialize:", "micropolisSimulator:", F), ue = F;
      const he = F;
      if (xv(() => he.ticks), !ue || !c) return;
      if (b && f) {
        console.log("TileView.svelte: initialize skipped (already initialized)"), Dn();
        return;
      }
      if (c == null) {
        console.log("TileView.svelte: initialize: canvasGL is null!");
        return;
      }
      const $e = new URLSearchParams(location.search).get("renderer"), Ze = $e ? [
        $e,
        "canvas"
      ] : [
        "webgpu",
        "canvas"
      ], bt = new URLSearchParams(location.search), Fe = (ze, Ue) => {
        if (!bt.has(ze)) return Ue;
        const at = bt.get(ze);
        return at !== "0" && at !== "off" && at !== "false";
      }, pn = Fe("pointer", true), tt = Fe("ghost", false);
      E = Fe("ants", true);
      const zt = Ru(c, {
        prefer: Ze
      });
      if (zt == null) {
        console.log("TileView.svelte: initialize: no supported renderer backend!");
        return;
      }
      h = zt.backend, d = zt.webglContext, console.log(`TileView.svelte: using ${h} tile renderer`);
      const _t = ue.micropolisengine;
      if (!_t) return;
      const an = zt.renderer;
      if (await an.initialize(c, zt.context, ue.mapData, ue.mopData, _t.WORLD_W, _t.WORLD_H, i, o, r), f = an, an.zoomMin = 1 / 64, O(M, pn && an instanceof kr, true), Ut.setDefaultContext({
        simulator: ue,
        tileRenderer: an
      }), an instanceof kr && (an.onNeedsRender = () => Je(), tt)) {
        const ze = Math.floor(_t.WORLD_W / 2), Ue = Math.floor(_t.WORLD_H / 2);
        hn = [
          {
            tileX: ze + 3,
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
      if (y = true, f.panTo(_t.WORLD_W * 0.5, _t.WORLD_H * 0.5), f.zoomTo(1), f.tileLayer = 0, ue.setTileSet(bp()), V.registerEarthquake((ze) => vn(ze)), V.registerMapCamera({
        get: Zt,
        set: Qt
      }), V.registerMapPan((ze, Ue, at) => {
        at ? fn(ze, Ue) : (tn(), f == null ? void 0 : f.panTo(ze, Ue), Je());
      }), typeof window < "u" && c.addEventListener("wheel", Un, {
        passive: false
      }), b = true, Dn(), m(), typeof document < "u") {
        const ze = () => {
          const Ue = document.hidden;
          ue && ue.setPaused(Ue), Ue || requestAnimationFrame(() => {
            Dn(), Je();
          });
        };
        document.addEventListener("visibilitychange", ze);
      }
      const nr = c == null ? void 0 : c.parentElement;
      nr && typeof ResizeObserver < "u" ? (He = new ResizeObserver((ze) => {
        requestAnimationFrame(Dn);
      }), He.observe(nr), console.log("TileView.svelte: ResizeObserver attached to parent."), requestAnimationFrame(Dn)) : (console.warn("TileView.svelte: ResizeObserver not supported or parentElement not found. Falling back to window resize."), typeof window < "u" && window.addEventListener("resize", ar), requestAnimationFrame(Dn));
    }
    function Je() {
      if (!(!y || !f || !ue) && ue.syncMapViews()) {
        f.mapData = ue.mapData, f.mopData = ue.mopData, f instanceof kr && Wt(f);
        try {
          const F = _n();
          F && (f.panX += F[0], f.panY += F[1]), f.render(), F && (f.panX -= F[0], f.panY -= F[1]), Pt(), f instanceof kr && f.animating() && !L && (L = requestAnimationFrame(() => {
            L = 0, Je();
          }));
        } catch (F) {
          console.warn("TileView.svelte: render failed:", F);
        }
      }
    }
    let st = 0, sn = 0, un = 0;
    function vn(F = 600) {
      st = performance.now(), sn = Ju(F), un || (un = requestAnimationFrame(et));
    }
    function et() {
      un = 0, Je(), performance.now() - st < uo * 1e3 && (un = requestAnimationFrame(et));
    }
    let dn = 0;
    function tn() {
      dn && cancelAnimationFrame(dn), dn = 0;
    }
    function fn(F, he) {
      if (!f) return;
      tn();
      const $e = f.panX, Ze = f.panY, bt = ci(f) || 1, Fe = Math.hypot(F - $e, he - Ze) * bt / Math.max(1, Math.min(f.viewport.screenWidth, f.viewport.screenHeight)), pn = Math.max(350, Math.min(1400, 350 + 450 * Math.sqrt(Fe))), tt = performance.now(), zt = () => {
        if (!f) return;
        const _t = Math.min(1, (performance.now() - tt) / pn), an = _t < 0.5 ? 4 * _t * _t * _t : 1 - (-2 * _t + 2) ** 3 / 2;
        f.panTo($e + (F - $e) * an, Ze + (he - Ze) * an), Je(), dn = _t < 1 ? requestAnimationFrame(zt) : 0;
      };
      dn = requestAnimationFrame(zt);
    }
    function _n() {
      if (!st || !f) return null;
      const F = (performance.now() - st) / 1e3;
      if (F >= uo) return st = 0, null;
      const he = ci(f), $e = Zu(F, sn);
      return he <= 0 || !$e ? null : [
        $e[0] / he,
        $e[1] / he
      ];
    }
    let hn = [], Ln = [];
    function On(F, he = []) {
      hn = F, Ln = he, Je();
    }
    function yr() {
      return a(M);
    }
    let Sn = false;
    function gt(F) {
      Sn = F, Je();
    }
    function Ae() {
      return f instanceof kr;
    }
    function Wt(F) {
      var _a2;
      const he = F.overlays;
      he.sprites = fv(is(), {
        worldPixelToDevice: (tt, zt) => F.worldPixelToDevice(tt, zt),
        devicePixelsPerTile: () => F.devicePixelsPerTile(),
        tileWidth: i
      });
      const $e = hn.map((tt) => ({
        march: 8,
        ...tt
      })), Ze = It.hoverTile, bt = It.activeToolId;
      if (Ze && !a(g) && !a(Z)) {
        const tt = ao(Ze[0], Ze[1], bt), _t = (((_a2 = us[bt]) == null ? void 0 : _a2.cost) ?? 0) > V.totalFunds ? ap : {};
        he.tileCursors = [
          ...$e,
          {
            tileX: tt.x,
            tileY: tt.y,
            tilesW: tt.w,
            tilesH: tt.h,
            tool: bt,
            pressed: T,
            ...T ? {
              throb: 1
            } : {},
            ...E ? {
              march: 8
            } : {},
            ..._t
          }
        ];
      } else he.tileCursors = $e;
      const Fe = F.backingStoreScale(), pn = Ln.map((tt) => ({
        ...tt,
        x: tt.x * Fe,
        y: tt.y * Fe
      }));
      he.pointers = a(M) && Ze && !Sn ? [
        ...pn,
        {
          x: fe[0] * Fe,
          y: fe[1] * Fe,
          shape: a(g) ? "hand" : a(Z) ? "open-hand" : "arrow"
        }
      ] : pn;
    }
    yt(() => {
      is(), sr(() => {
        f instanceof kr && Je();
      });
    });
    function Zt() {
      return f ? {
        panX: f.panX,
        panY: f.panY,
        zoom: f.zoom
      } : null;
    }
    function Qt(F) {
      f && (f.zoomTo(F.zoom), f.panTo(F.panX, F.panY), Je());
    }
    function Oi() {
      return f && Tr(f, false), (f == null ? void 0 : f.viewport) ?? null;
    }
    function Dn() {
      if (!c || !f) return;
      const F = c.getBoundingClientRect(), he = F.width, $e = F.height, Ze = window.devicePixelRatio || 1, bt = Math.round(he * Ze), Fe = Math.round($e * Ze);
      if (c.width !== bt || c.height !== Fe || bt < 100 || Fe < 100) {
        const pn = Math.max(bt, 100), tt = Math.max(Fe, 100);
        if (c.width = pn, c.height = tt, console.log(`TileView.svelte: Resized canvas drawing buffer to ${c.width}x${c.height}`), d && d.viewport(0, 0, c.width, c.height), h === "canvas") {
          const _t = c.getContext("2d");
          _t && (f.context = _t);
        }
        const zt = he > 0 ? c.width / he : Ze;
        f.setScreenSize(he, $e, zt, true), Je();
      } else {
        const pn = he > 0 ? c.width / he : Ze;
        f.setScreenSize(he, $e, pn, true), Je();
      }
    }
    function B(F) {
      fe = de(F), C = F.ctrlKey, F.shiftKey !== a(Z) && O(Z, F.shiftKey, true), f != null && (Tr(f, false), ke = f.viewport.screenToWorldTile(fe), It.setHoverTile(ke));
    }
    function J(F, he) {
      if (!(ue == null ? void 0 : ue.micropolis)) return;
      x || (D = [
        Math.floor(F),
        Math.floor(he)
      ]);
      const [$e, Ze] = G(Math.floor(F), Math.floor(he));
      if ((x == null ? void 0 : x[0]) === $e && x[1] === Ze) return;
      const bt = It.activeToolId, Fe = x ? Um(x, [
        $e,
        Ze
      ], Sm(bt)) : [
        [
          $e,
          Ze
        ]
      ];
      if (x = [
        $e,
        Ze
      ], !Fe.length) return;
      const pn = ue;
      (async () => {
        let tt = false, zt = null;
        for (const [_t, an] of Fe) {
          const nr = await Ut.dispatch("tool.apply", {
            source: "pointer",
            simulator: pn,
            tileRenderer: f,
            args: {
              tool: bt,
              x: _t,
              y: an
            }
          });
          nr.message ? zt = nr.message : nr.handled !== false && (tt = true);
        }
        It.setLastToolFeedback(tt ? null : zt), tt ? Lm(bt) : zt && zu(), V.poke.bumpMap();
      })();
    }
    function Re(F) {
      return F === 1 || F === 2 && !e.onpie;
    }
    function Ye(F) {
      return a(Z) || Re(F.button) || F.button === 0 && F.shiftKey;
    }
    function Xe(F) {
      if (f) {
        if (tn(), B(F), F.button === 2 && e.onpie && !F.shiftKey) {
          F.preventDefault(), e.onpie(F.clientX, F.clientY);
          return;
        }
        if (Ye(F)) {
          F.preventDefault(), Tr(f, false), O(g, true), O(k, F.button, true), H = fe, f.panX, f.panY, _ = f.viewport.screenToWorldTile(fe), X();
          return;
        }
        F.button === 0 && (x = null, v = true, T = true, J(ke[0], ke[1]), Je());
      }
    }
    function Ne(F) {
      f && (B(F), !a(g) && (v && F.buttons & 1 && (J(ke[0], ke[1]), Nt()), f instanceof kr && Je()));
    }
    function pt(F) {
      a(g) && ye(F), F.button === 0 && (v = false, T = false, x = null, Je());
    }
    function Mt(F) {
      if (!ue || !ue.micropolis || !f || !ue) return;
      const he = F.key;
      if (he === "Shift" && (O(Z, true), Je()), he === "Control" && (C = true), he.length === 1 && !F.ctrlKey && !F.metaKey && !F.altKey) {
        const $e = ym[he.toLowerCase()];
        if ($e) {
          It.setActiveTool($e);
          return;
        }
      }
      switch (he) {
        case " ":
          F.preventDefault(), Ut.dispatchShortcut(Ec(F), Yt(F));
          break;
        case "ArrowLeft":
          Q || (Q = true, De("left"));
          break;
        case "ArrowRight":
          se || (se = true, De("right"));
          break;
        case "ArrowUp":
          ge || (ge = true, De("up"));
          break;
        case "ArrowDown":
          Te || (Te = true, De("down"));
          break;
        case ",":
          Se || (Se = true, Ut.dispatch("view.zoom-in", We()), Qe(he));
          break;
        case ".":
          Me || (Me = true, Ut.dispatch("view.zoom-out", We()), Qe(he));
          break;
        case "+":
          F.preventDefault(), Ut.dispatch("tile-layer.next", Yt(F));
          break;
        case "_":
          F.preventDefault(), Ut.dispatch("tile-layer.previous", Yt(F));
          break;
        default:
          Ut.dispatchShortcut(Ec(F), Yt(F));
          break;
      }
    }
    function Yt(F, he = {}) {
      return {
        source: "keyboard",
        event: F,
        target: F.target,
        simulator: ue,
        tileRenderer: f,
        tileLayersLength: r.length,
        heatFlowRangeLow: K,
        heatFlowRangeHigh: Le,
        args: he
      };
    }
    function en(F) {
      const he = F.key;
      switch (he === "Shift" && (O(Z, false), Je()), he === "Control" && (C = false), he) {
        case "ArrowLeft":
          Q = false, Ve("left");
          break;
        case "ArrowRight":
          se = false, Ve("right");
          break;
        case "ArrowDown":
          Te = false, Ve("down");
          break;
        case "ArrowUp":
          ge = false, Ve("up");
          break;
        case ",":
          Se = false, ut(he);
          break;
        case ".":
          Me = false, ut(he);
          break;
      }
    }
    function Un(F) {
      if (!f || !ue) return;
      F.preventDefault(), F.stopPropagation();
      const $e = 1 + (F.deltaY > 0 ? -Ee : Ee);
      f.zoomBy($e), ue.render();
    }
    function Fn(F) {
      ue && ue.setTileSet(F);
    }
    function on(F) {
      !f || !ue || (f.tileLayer = F, ue.render());
    }
    function m() {
      c && document.activeElement !== c && c.focus();
    }
    function ot(F) {
      if (F.rotationRate) {
        const { alpha: he, beta: $e, gamma: Ze } = F.rotationRate;
        console.log(`TileView: handleDeviceMotion: event: ${F} alpha: ${he} beta: ${$e} gamma: ${Ze}`);
      }
    }
    Fr(() => {
      if (console.log("TileView.svelte: onMount"), typeof window < "u" && (window.addEventListener("devicemotion", ot, false), c)) {
        const F = c;
        F.addEventListener("mouseenter", () => {
          F.focus();
        });
      }
    }), cl(() => {
      if (console.log("TileView.svelte: onDestroy"), ut(null), be(), typeof window < "u") {
        if (window.removeEventListener("mousemove", Oe), window.removeEventListener("mouseup", ye), window.removeEventListener("devicemotion", ot), c) {
          const F = c;
          F.removeEventListener("wheel", Un), F.removeEventListener("mouseenter", () => {
            F.focus();
          });
        }
        window.removeEventListener("resize", ar);
      }
      b = false, y = false, f = null, He && (He.disconnect(), console.log("TileView.svelte: ResizeObserver disconnected."));
    });
    function ar() {
      requestAnimationFrame(Dn);
    }
    var Fi = {
      initialize: Vt,
      render: Je,
      shake: vn,
      setRemoteCursors: On,
      drawsPointer: yr,
      liftPointer: gt,
      drawsOverlays: Ae,
      getView: Zt,
      setView: Qt,
      getMapViewport: Oi,
      trackMouse: B,
      onmousedown: Xe,
      onmousemove: Ne,
      onmouseup: pt,
      onkeydown: Mt,
      onkeyup: en,
      onwheel: Un,
      setTileSet: Fn,
      setTileLayer: on,
      refocusCanvas: m
    }, kn = $v();
    let Dr;
    return rn(kn, (F) => c = F, () => c), ce((F) => Dr = At(kn, "", Dr, F), [
      () => ({
        cursor: a(M) ? "none" : km(It.activeToolId, a(g), a(Z))
      })
    ]), ie("mousedown", kn, Xe), ie("mousemove", kn, Ne), ie("mouseup", kn, pt), ie("keydown", kn, Mt), ie("keyup", kn, en), bn("mouseleave", kn, () => {
      a(g) || (v = false, T = false, x = null, It.setHoverTile(null), Je());
    }), ie("contextmenu", kn, (F) => F.preventDefault()), z(n, kn), xt(Fi);
  }
  Jt([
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
  const qt = Rt({
    shown: zv(),
    width: Hv()
  });
  function ui(n) {
    qt.width = n === null ? null : Math.round(Math.max(Er, Math.min(Qu, n)));
    try {
      qt.width === null ? localStorage.removeItem(Va) : localStorage.setItem(Va, String(qt.width));
    } catch {
    }
  }
  function qs() {
    qt.shown = !qt.shown;
    try {
      qt.shown ? localStorage.removeItem(Ha) : localStorage.setItem(Ha, "0");
    } catch {
    }
  }
  let ed = null;
  function Fc(n) {
    ed = n;
  }
  function Nc(n, e) {
    ed == null ? void 0 : ed(n, e);
  }
  var Vv = ne('<span class="ghost svelte-1r4g0cb" aria-hidden="true"> </span>'), Yv = ne('<span class="afterimage svelte-1r4g0cb" data-part="afterimage"><!> <span class="now svelte-1r4g0cb"> </span></span>');
  function Ya(n, e) {
    kt(e, true);
    let t = Et(e, "ghosts", 19, () => []), r = Et(e, "linger", 3, 240), i = q(Rt([])), o = q(0), c = null, d = 0;
    yt(() => {
      const k = e.value, _ = t();
      if (c !== null && c !== k) {
        const v = performance.now(), T = [
          c,
          ..._
        ].filter((E) => E !== k), M = sr(() => a(i).filter((E) => v - E.at < r()));
        O(i, [
          ...M,
          ...T.map((E) => ({
            text: E,
            at: v,
            id: d++
          }))
        ], true);
      }
      c = k;
    }), yt(() => {
      if (!a(i).length) return;
      let k = requestAnimationFrame(function _(v) {
        O(o, v, true), a(i).some((T) => v - T.at < r()) ? k = requestAnimationFrame(_) : O(i, [], true);
      });
      return () => cancelAnimationFrame(k);
    });
    const h = (k) => Math.max(0, 1 - (a(o) - k.at) / r());
    var f = Yv(), b = I(f);
    ht(b, 17, () => a(i), (k) => k.id, (k, _) => {
      var v = Vv();
      let T;
      var M = I(v, true);
      P(v), ce((E) => {
        T = At(v, "", T, E), ae(M, a(_).text);
      }, [
        () => ({
          "--fade": h(a(_))
        })
      ]), z(k, v);
    });
    var y = R(b, 2), g = I(y, true);
    P(y), P(f), ce(() => ae(g, e.value)), z(n, f), xt();
  }
  var qv = ne('<span class="date svelte-12d2vi7" data-part="date"><!> <!></span>');
  function jv(n, e) {
    kt(e, true);
    let t = Et(e, "monthNames", 3, em), r = Et(e, "linger", 3, 240), i = null;
    const o = oe(() => {
      const b = {
        month: e.month,
        year: e.year
      }, y = i ? tm(i, b) : {
        months: [],
        years: []
      };
      return i = b, y;
    }), c = (b) => t()[(b % 12 + 12) % 12] ?? "";
    var d = qv(), h = I(d);
    {
      let b = oe(() => c(e.month)), y = oe(() => a(o).months.map(c));
      Ya(h, {
        get value() {
          return a(b);
        },
        get ghosts() {
          return a(y);
        },
        get linger() {
          return r();
        }
      });
    }
    var f = R(h, 2);
    {
      let b = oe(() => String(e.year)), y = oe(() => a(o).years.map(String));
      Ya(f, {
        get value() {
          return a(b);
        },
        get ghosts() {
          return a(y);
        },
        get linger() {
          return r();
        }
      });
    }
    P(d), z(n, d), xt();
  }
  var Xv = ne('<div class="gauge svelte-14mg002" role="meter"><div class="track svelte-14mg002"><div class="bar svelte-14mg002"></div> <div class="zero svelte-14mg002"></div></div> <span class="key svelte-14mg002"> </span></div>'), Gv = ne('<div data-panel-body="demand"></div>');
  function td(n, e) {
    kt(e, true);
    let t = Et(e, "compact", 3, false);
    const r = oe(() => {
      var _a2, _b2;
      V.demandR, V.demandC, V.demandI, V.cityTime;
      const d = ((_b2 = (_a2 = V.attachedSimulator) == null ? void 0 : _a2.micropolis) == null ? void 0 : _b2.getDemands()) ?? {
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
    ht(i, 21, () => a(r), (c) => c.key, (c, d) => {
      var h = Xv();
      pe(h, "aria-valuemin", -100), pe(h, "aria-valuemax", 100);
      var f = I(h), b = I(f);
      let y;
      Cn(2), P(f);
      var g = R(f, 2), k = I(g, true);
      P(g), P(h), ce((_, v) => {
        pe(h, "aria-label", `${a(d).name ?? ""} demand`), pe(h, "aria-valuenow", _), y = At(b, "", y, v), ae(k, a(d).key);
      }, [
        () => Math.round(a(d).value * 100),
        () => ({
          background: a(d).colour,
          height: `${Math.abs(a(d).value) * 50}%`,
          bottom: a(d).value >= 0 ? "50%" : `${50 - Math.abs(a(d).value) * 50}%`
        })
      ]), z(c, h);
    }), P(i), ce(() => o = mt(i, 1, "demand svelte-14mg002", null, o, {
      compact: t()
    })), z(n, i), xt();
  }
  const fo = Rt({
    open: false
  });
  function nd() {
    fo.open = !fo.open;
  }
  const wn = Rt({
    text: "",
    x: 0,
    y: 0,
    below: 0
  });
  function $i() {
    wn.text = "";
  }
  function xr(n, e) {
    let t = e;
    const r = () => {
      const i = n.getBoundingClientRect();
      wn.text = t, wn.x = i.left + i.width / 2, wn.y = i.bottom + 6, wn.below = i.top;
    };
    return n.addEventListener("pointerenter", r), n.addEventListener("pointerleave", $i), n.addEventListener("pointerdown", $i), {
      update(i) {
        t = i, wn.text && r();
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
  const lt = Rt(ey()), ho = Rt({
    panel: null,
    at: 0
  });
  function Zr() {
    var _a2;
    try {
      (_a2 = globalThis.localStorage) == null ? void 0 : _a2.setItem(id, JSON.stringify(lt));
    } catch {
    }
  }
  function Sl(n) {
    return lt.entries.find((e) => e.panel === n);
  }
  function os(n, e) {
    const t = Sl(n);
    t && (t.open = e, Zr());
  }
  function ty(n) {
    const e = Sl(n);
    e && os(n, !e.open);
  }
  function ja(n, e) {
    const t = lt.entries.findIndex((r) => r.panel === n);
    if (t < 0) return -1;
    for (let r = t + e; r >= 0 && r < lt.entries.length; r += e) if (lt.entries[r].open) return r;
    return -1;
  }
  function Dc(n, e) {
    const t = lt.entries.findIndex((o) => o.panel === n), r = ja(n, e);
    if (t < 0 || r < 0) return;
    const [i] = lt.entries.splice(t, 1);
    lt.entries.splice(r, 0, i), Zr();
  }
  function Ki(n, e) {
    const t = Sl(n);
    t && (e === null ? delete t.height : t.height = ad(e), Zr());
  }
  function Uc(n, e) {
    const t = lt.entries.findIndex((i) => i.panel === n);
    if (t < 0) return;
    const [r] = lt.entries.splice(t, 1);
    e === "top" ? lt.entries.unshift(r) : lt.entries.push(r), Zr();
  }
  function js(n) {
    lt.shown = n, Zr();
  }
  function Fs(n) {
    lt.width = od(n), Zr();
  }
  function xi(n) {
    lt.shown = true, os(n, true), ho.panel = n, ho.at = Date.now();
  }
  let Xa = null;
  function Bc(n) {
    Xa = n;
  }
  let Vr = null;
  const $c = () => JSON.stringify({
    shown: lt.shown,
    entries: lt.entries
  });
  function ny(n, e) {
    if (Vr && Vr.key === n && Vr.after === $c()) {
      const o = Vr;
      if (Vr = null, !o.shown) js(false);
      else if (o.opened.length) for (const c of o.opened) os(c, false);
      else Xa == null ? void 0 : Xa.set(o.scroll);
      return;
    }
    const t = lt.shown, r = (Xa == null ? void 0 : Xa.get()) ?? 0, i = e.filter((o) => {
      var _a2;
      return !((_a2 = lt.entries.find((c) => c.panel === o)) == null ? void 0 : _a2.open);
    });
    for (const o of e) xi(o);
    Vr = {
      key: n,
      shown: t,
      opened: i,
      scroll: r,
      after: $c()
    };
  }
  function ry() {
    Vr = null;
  }
  const iy = () => JSON.stringify(lt, null, 2);
  function sy(n) {
    const e = sd(JSON.parse(n));
    Object.assign(lt, e), Zr();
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
  let Kr = null, gr = q(false), ds = q(0);
  function fs() {
    var _a2;
    return ((_a2 = V.attachedSimulator) == null ? void 0 : _a2.micropolis) ?? null;
  }
  function ly() {
    V.budgetRevision, V.totalFunds, V.cityTax;
    const n = fs(), e = (h) => {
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
  function kl(n) {
    fs() && (V.poke.setCityTax(Math.max(0, Math.min(20, Math.round(n)))), Ft(ds));
  }
  function cd(n, e) {
    const t = fs();
    t && (t.setFundingPercent(oy[n], Math.max(0, Math.min(1, e))), Ft(ds));
  }
  function cy(n) {
    fs() && (V.poke.setAutoBudget(n), Ft(ds));
  }
  function uy() {
    const n = V.attachedSimulator;
    n && Kr && !Kr.wasPaused && n.setPaused(false), V.syncFromEngine();
  }
  function ud() {
    a(gr) && (O(gr, false), V.clearBudgetModalRequest(), uy(), Kr = null, Ft(ds));
  }
  function dy() {
    if (!(!a(gr) || !Kr)) {
      kl(Kr.tax);
      for (const n of ld) cd(n, Kr.percents[n]);
      ud();
    }
  }
  function fy() {
    const n = fs(), e = V.attachedSimulator;
    !n || !e || (a(gr) || (Kr = {
      tax: n.cityTax,
      percents: {
        road: n.roadPercent,
        police: n.policePercent,
        fire: n.firePercent
      },
      wasPaused: e.paused
    }), O(gr, true), queueMicrotask(() => {
      a(gr) && (e.setPaused(true), V.syncFromEngine());
    }), Ft(ds));
  }
  function hy() {
    return V.registerBudgetWait(fy), () => V.registerBudgetWait(null);
  }
  function py() {
    return a(gr);
  }
  var my = ne('<div class="scrub svelte-15fxgtu" role="group"><div class="scrub-head svelte-15fxgtu"><span> </span><span class="scrub-value svelte-15fxgtu"> </span></div> <input type="range" step="1" class="svelte-15fxgtu"/> <div class="scrub-ends svelte-15fxgtu"><span> </span><span> </span></div></div>'), gy = ne('<div class="hud-feedback svelte-15fxgtu"> </div>'), vy = ne('<div data-shake="" aria-live="polite"><div class="hud-row hud-row-primary svelte-15fxgtu"><button type="button" class="hot hud-funds svelte-15fxgtu"><!></button> <span class="hud-date svelte-15fxgtu"><button type="button" class="hot svelte-15fxgtu"><!></button> \xB7 <button type="button" class="hot svelte-15fxgtu"> </button></span></div> <div class="hud-row hud-meta svelte-15fxgtu"><button type="button" class="hot hud-rci svelte-15fxgtu"><!></button> <button type="button" class="hot hud-tax svelte-15fxgtu"> </button> <button type="button"> </button> <button type="button" class="hot hud-help svelte-15fxgtu" aria-label="Keys and help">?</button></div> <!> <!></div>');
  function yy(n, e) {
    kt(e, true);
    const t = oe(() => V.totalFunds), r = oe(() => `${V.cityMonth}/${V.cityYear} \xB7 ${V.cityName || "Micropolis"}`), i = oe(() => V.simPaused ? "Paused" : Pi(V.speedId).label), o = oe(() => `Tax: ${V.cityTax}%`);
    let c = q(null), d = q(null), h = q(false);
    const f = (te, de) => {
      const Oe = de == null ? void 0 : de.getBoundingClientRect();
      return !!Oe && te.clientX >= Oe.left && te.clientX <= Oe.right && te.clientY >= Oe.top && te.clientY <= Oe.bottom;
    };
    yt(() => {
      const te = (de) => {
        O(h, f(de, a(c)) || a(g) !== null, true);
      };
      return addEventListener("pointermove", te, {
        passive: true
      }), () => removeEventListener("pointermove", te);
    });
    const b = (...te) => ny(`hud-${te.join("+")}`, te), y = 240;
    let g = q(null);
    const k = (te) => te === "tax" ? {
      min: 0,
      max: 20
    } : {
      min: 0,
      max: Zn.length - 1
    }, _ = (te) => te === "tax" ? V.cityTax : Math.max(0, Zn.findIndex((de) => de.id === V.speedId));
    function v(te, de) {
      if (te === "tax") de !== V.cityTax && kl(de);
      else {
        const Oe = Zn[de];
        Oe && Oe.id !== V.speedId && Ut.dispatch(`sim.speed.${Oe.id}`, {
          source: "panel"
        });
      }
    }
    const T = oe(() => a(g) ? _(a(g).kind) : 0), M = oe(() => {
      var _a2;
      return a(g) ? a(g).kind === "tax" ? `${a(T)}%` : ((_a2 = Zn[a(T)]) == null ? void 0 : _a2.label) ?? "" : "";
    });
    function E(te, de) {
      if (te.button !== 0) return;
      te.preventDefault();
      const Oe = te.currentTarget;
      Oe.setPointerCapture(te.pointerId);
      const { min: Be, max: rt } = k(de), je = _(de), Nt = Oe.getBoundingClientRect(), j = Math.max(4, Math.min(innerWidth - y - 4, te.clientX - (je - Be) / (rt - Be) * y));
      O(g, {
        kind: de,
        left: j,
        top: Nt.bottom + 6,
        startX: te.clientX,
        start: je,
        dragging: true,
        moved: false
      }, true);
    }
    function L(te) {
      var _a2;
      if (!((_a2 = a(g)) == null ? void 0 : _a2.dragging)) return;
      const { min: de, max: Oe } = k(a(g).kind);
      Math.abs(te.clientX - a(g).startX) > 3 && (a(g).moved = true);
      const Be = Math.max(de, Math.min(Oe, Math.round(a(g).start + (te.clientX - a(g).startX) / y * (Oe - de))));
      v(a(g).kind, Be);
    }
    function x() {
      a(g) && (a(g).moved ? O(g, null) : a(g).dragging = false);
    }
    function C(te) {
      var _a2;
      !a(g) || a(g).dragging || ((_a2 = te.target) == null ? void 0 : _a2.closest(".scrub, .hud-tax, .hud-speed")) || O(g, null);
    }
    function D(te) {
      if (!a(g)) return;
      if (te.key === "Escape") {
        O(g, null);
        return;
      }
      const de = te.key === "ArrowRight" || te.key === "ArrowUp" ? 1 : te.key === "ArrowLeft" || te.key === "ArrowDown" ? -1 : 0;
      if (!de) return;
      te.preventDefault(), te.stopPropagation();
      const { min: Oe, max: Be } = k(a(g).kind);
      v(a(g).kind, Math.max(Oe, Math.min(Be, _(a(g).kind) + de)));
    }
    var G = vy();
    bn("pointerdown", Lr, C), bn("keydown", Lr, D, true);
    let $;
    var Z = I(G), fe = I(Z), ke = I(fe);
    {
      let te = oe(() => `$${a(t).toLocaleString()}`);
      Ya(ke, {
        get value() {
          return a(te);
        }
      });
    }
    P(fe), Sr(fe, (te, de) => xr == null ? void 0 : xr(te, de), () => "Money: click to see the Budget; click again to put it away");
    var H = R(fe, 2), Q = I(H), se = I(Q);
    jv(se, {
      get month() {
        return V.cityMonth;
      },
      get year() {
        return V.cityYear;
      }
    }), P(Q), Sr(Q, (te, de) => xr == null ? void 0 : xr(te, de), () => "The date: click to see the Graphs; click again to put them away");
    var ge = R(Q, 2), Te = I(ge, true);
    P(ge), Sr(ge, (te, de) => xr == null ? void 0 : xr(te, de), () => "The city: click to see it and its Evaluation; click again to put them away"), P(H), P(Z);
    var Se = R(Z, 2), Me = I(Se), Ee = I(Me);
    td(Ee, {
      compact: true
    }), P(Me), Sr(Me, (te, de) => xr == null ? void 0 : xr(te, de), () => "Demand for residential, commercial and industrial zones: click to see the Demand panel");
    var ve = R(Me, 2), le = I(ve, true);
    P(ve), Sr(ve, (te, de) => xr == null ? void 0 : xr(te, de), () => "Tax: press and drag right for higher, left for lower; click to keep the slider up");
    var W = R(ve, 2);
    let re;
    var _e = I(W, true);
    P(W), Sr(W, (te, de) => xr == null ? void 0 : xr(te, de), () => "Speed: press and drag right for faster, left for slower; click to keep the slider up");
    var xe = R(W, 2);
    rn(xe, (te) => O(d, te), () => a(d)), Sr(xe, (te, de) => xr == null ? void 0 : xr(te, de), () => "Keys and help (or press ?)"), P(Se);
    var K = R(Se, 2);
    {
      var Le = (te) => {
        const de = oe(() => k(a(g).kind));
        var Oe = my();
        let Be;
        var rt = I(Oe), je = I(rt), Nt = I(je, true);
        P(je);
        var j = R(je), ye = I(j, true);
        P(j), P(rt);
        var X = R(rt, 2);
        jt(X);
        var We = R(X, 2), Ke = I(We), ct = I(Ke, true);
        P(Ke);
        var it = R(Ke), wt = I(it, true);
        P(it), P(We), P(Oe), ce(() => {
          pe(Oe, "aria-label", a(g).kind === "tax" ? "Tax rate" : "Speed"), Be = At(Oe, "", Be, {
            left: `${a(g).left ?? ""}px`,
            top: `${a(g).top ?? ""}px`,
            width: "240px"
          }), ae(Nt, a(g).kind === "tax" ? "Tax" : "Speed"), ae(ye, a(M)), pe(X, "min", a(de).min), pe(X, "max", a(de).max), Or(X, a(T)), pe(X, "aria-label", a(g).kind === "tax" ? "Tax rate" : "Speed"), ae(ct, a(g).kind === "tax" ? "lower" : "slower"), ae(wt, a(g).kind === "tax" ? "higher" : "faster");
        }), ie("input", X, (Y) => a(g) && v(a(g).kind, Number(Y.currentTarget.value))), z(te, Oe);
      };
      Ce(K, (te) => {
        a(g) && te(Le);
      });
    }
    var ue = R(K, 2);
    {
      var He = (te) => {
        var de = gy(), Oe = I(de, true);
        P(de), ce(() => ae(Oe, It.lastToolFeedback)), z(te, de);
      };
      Ce(ue, (te) => {
        It.lastToolFeedback && te(He);
      });
    }
    P(G), rn(G, (te) => O(c, te), () => a(c)), ce(() => {
      $ = mt(G, 1, "game-hud svelte-15fxgtu", null, $, {
        "beside-toggle": !qt.shown,
        "see-through": a(h)
      }), pe(H, "title", a(r)), ae(Te, V.cityName || "Micropolis"), ae(le, a(o)), re = mt(W, 1, "hot hud-speed svelte-15fxgtu", null, re, {
        paused: V.simPaused
      }), ae(_e, a(i));
    }), ie("click", fe, () => b("budget")), ie("click", Q, () => b("graph")), ie("click", ge, () => b("city", "evaluation")), ie("click", Me, () => b("demand")), ie("pointerdown", ve, (te) => E(te, "tax")), ie("pointermove", ve, L), ie("pointerup", ve, x), bn("pointercancel", ve, x), ie("pointerdown", W, (te) => E(te, "speed")), ie("pointermove", W, L), ie("pointerup", W, x), bn("pointercancel", W, x), ie("click", xe, function(...te) {
      nd == null ? void 0 : nd.apply(this, te);
    }), z(n, G), xt();
  }
  Jt([
    "click",
    "pointerdown",
    "pointermove",
    "pointerup",
    "input"
  ]);
  const wy = [
    {
      title: "Tools",
      rows: fl.flatMap((n) => n.tools.filter((e) => e.shortcut).map((e) => ({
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
  var by = ne('<div class="help-row svelte-11f9ikf"><dt class="svelte-11f9ikf"><kbd class="svelte-11f9ikf"> </kbd></dt> <dd class="svelte-11f9ikf"> </dd></div>'), _y = ne('<section class="help-section svelte-11f9ikf"><h3 class="svelte-11f9ikf"> </h3> <dl class="help-list svelte-11f9ikf"></dl></section>'), Sy = ne('<div class="help-backdrop svelte-11f9ikf" role="presentation"></div> <div class="help-modal svelte-11f9ikf" role="dialog" aria-labelledby="help-title" aria-modal="true"><header class="help-header svelte-11f9ikf"><h2 id="help-title" class="svelte-11f9ikf">Keyboard shortcuts</h2> <button type="button" class="help-close svelte-11f9ikf" aria-label="Close help">\xD7</button></header> <div class="help-body svelte-11f9ikf"></div> <section class="help-section help-more svelte-11f9ikf"><h3 class="svelte-11f9ikf">Read more</h3> <ul class="svelte-11f9ikf"><li><a href="/guide.html" target="_blank" rel="noopener" class="svelte-11f9ikf">Playing Micropolis</a>: this screen, its panels and keys</li> <li><a href="/manual/tutorial.html" target="_blank" rel="noopener" class="svelte-11f9ikf">Tutorial</a>: build a city step by step</li> <li><a href="/manual/reference.html" target="_blank" rel="noopener" class="svelte-11f9ikf">Reference</a>: every tool, window and menu</li> <li><a href="/manual/inside.html" target="_blank" rel="noopener" class="svelte-11f9ikf">Inside the simulator</a>: how the city works</li> <li><a href="/manual/index.html" target="_blank" rel="noopener" class="svelte-11f9ikf">The whole manual</a></li> <li><a href="/about.html" target="_blank" rel="noopener" class="svelte-11f9ikf">About Micropolis</a></li></ul></section> <p class="help-footer svelte-11f9ikf">Micropolis in WebAssembly \u2014 classic SimCity lineage, ported by Don Hopkins. <a href="https://github.com/SimHacker/MicropolisCore" target="_blank" rel="noopener noreferrer" class="svelte-11f9ikf">GitHub</a></p></div>', 1);
  function ky(n, e) {
    kt(e, true);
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
    var c = Rn(), d = ft(c);
    {
      var h = (f) => {
        var b = Sy(), y = ft(b), g = R(y, 2), k = I(g), _ = R(I(k), 2);
        P(k);
        var v = R(k, 2);
        ht(v, 21, () => wy, (T) => T.title, (T, M) => {
          var E = _y(), L = I(E), x = I(L, true);
          P(L);
          var C = R(L, 2);
          ht(C, 21, () => a(M).rows, (D) => D.keys + D.action, (D, G) => {
            var $ = by(), Z = I($), fe = I(Z), ke = I(fe, true);
            P(fe), P(Z);
            var H = R(Z, 2), Q = I(H, true);
            P(H), P($), ce(() => {
              ae(ke, a(G).keys), ae(Q, a(G).action);
            }), z(D, $);
          }), P(C), P(E), ce(() => ae(x, a(M).title)), z(T, E);
        }), P(v), Cn(4), P(g), ie("click", y, r), ie("click", _, r), z(f, b);
      };
      Ce(d, (f) => {
        a(t) && f(h);
      });
    }
    z(n, c), xt();
  }
  Jt([
    "click"
  ]);
  const gn = "center", In = (n) => (n % 360 + 360) % 360, xl = (n, e) => In(Math.atan2(n, -e) * 180 / Math.PI), dd = (n) => {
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
    const i = xl(e, t);
    let o = null;
    for (const c of n.slices) c.enabled === false || !xy(n, c, r) || !fd(c, i) || (!o || qr(i, c.direction) < qr(i, o.direction) - Ga || Math.abs(qr(i, c.direction) - qr(i, o.direction)) <= Ga && (c.ring ?? 0) < (o.ring ?? 0)) && (o = c);
    return (o == null ? void 0 : o.id) ?? null;
  }
  function Wc(n, e, t) {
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
  function zc(n, e, t) {
    const r = hd(n, e), i = e.outer ?? t, o = (y) => +y.toFixed(3);
    if (e.subtend >= 360) {
      const y = (g) => `M ${o(g)} 0 A ${o(g)} ${o(g)} 0 1 1 ${o(-g)} 0 A ${o(g)} ${o(g)} 0 1 1 ${o(g)} 0 Z`;
      return r > 0 ? `${y(i)} ${y(r)}` : y(i);
    }
    const c = e.direction - e.subtend / 2, d = e.direction + e.subtend / 2, h = (y, g) => {
      const k = dd(y);
      return `${o(k.x * g)} ${o(k.y * g)}`;
    }, f = e.subtend > 180 ? 1 : 0, b = r > 0 ? `L ${h(d, r)} A ${o(r)} ${o(r)} 0 ${f} 0 ${h(c, r)}` : "L 0 0";
    return `M ${h(c, i)} A ${o(i)} ${o(i)} 0 ${f} 1 ${h(d, i)} ${b} Z`;
  }
  function pd(n) {
    const { count: e, first: t = 0, clockwise: r = true, gap: i = 0, inner: o, outer: c, ring: d } = n;
    if (!(e >= 1)) return [];
    const h = 360 / e, f = n.prefix ?? (d ? `r${d}s` : "s");
    return Array.from({
      length: e
    }, (b, y) => {
      var _a2;
      const g = {
        id: ((_a2 = n.ids) == null ? void 0 : _a2[y]) ?? `${f}${y}`,
        direction: In(t + (r ? 1 : -1) * y * h),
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
      const d = t[(c + r - 1) % r].direction, h = t[(c + 1) % r].direction, f = r === 1 ? 180 : In(o.direction - d) / 2, b = r === 1 ? 180 : In(h - o.direction) / 2, y = {
        id: o.id,
        direction: In(o.direction + (b - f) / 2),
        subtend: Math.max(0, f + b - i)
      };
      return e.inner !== void 0 && (y.inner = e.inner), e.outer !== void 0 && (y.outer = e.outer), e.ring !== void 0 && (y.ring = e.ring), y;
    });
  }
  const ua = 10;
  function Ay(n, e, t = false, r = {}) {
    const i = In(n), o = dd(i), c = i <= ua || i >= 360 - ua, d = Math.abs(i - 180) <= ua;
    if (t) {
      const _ = i < 180;
      return {
        x: o.x * e,
        y: o.y * e,
        anchor: _ ? "start" : "end",
        baseline: "middle",
        rotate: _ ? i - 90 : i + 90,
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
    const f = i < 180, b = Math.abs(i - 90) <= 22.5 || Math.abs(i - 270) <= 22.5, y = i < 90 || i > 270, g = r.justify === "away" ? b ? "middle" : y ? "bottom" : "top" : "first", k = r.flow === "away" ? f ? "right" : "left" : g === "bottom" ? "up" : "down";
    return {
      ...h,
      anchor: f ? "start" : "end",
      baseline: "middle",
      justify: g,
      flow: k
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
    ].map((_) => ({
      ..._,
      direction: In(_.direction)
    })).sort((_, v) => _.direction - v.direction), i = r.map((_, v) => {
      const T = r[(v + 1) % r.length], M = r.length === 1 ? 360 : In(T.direction - _.direction) || 360;
      return {
        from: _.direction,
        size: M,
        count: 0,
        share: 0
      };
    }), o = i.reduce((_, v) => _ + v.size, 0);
    for (const _ of i) _.share = e.length * _.size / o, _.count = Math.floor(_.share);
    let c = e.length - i.reduce((_, v) => _ + v.count, 0);
    for (const _ of [
      ...i
    ].sort((v, T) => T.share - T.count - (v.share - v.count))) {
      if (c-- <= 0) break;
      _.count++;
    }
    const d = r.map((_) => ({
      ..._,
      pinned: true
    }));
    let h = 0;
    for (const _ of i) for (let v = 1; v <= _.count; v++) d.push({
      id: e[h++],
      direction: In(_.from + _.size * v / (_.count + 1)),
      pinned: false
    });
    d.sort((_, v) => _.direction - v.direction);
    const f = d.length;
    if (f === 1) return Ey(d, t);
    const b = (_) => In(d[(_ + 1) % f].direction - d[_].direction) || 360, y = d.map((_, v) => b(v) / 2), g = d.map((_, v) => b((v + f - 1) % f) / 2);
    d.forEach((_, v) => {
      if (!_.pinned) return;
      const T = Math.min(g[v], y[v]);
      g[v] = y[v] = T, y[(v + f - 1) % f] = b((v + f - 1) % f) - T, g[(v + 1) % f] = b(v) - T;
    });
    const k = t.gap ?? 0;
    return d.map((_, v) => {
      const T = _.direction - g[v], M = _.direction + y[v], E = {
        id: _.id,
        direction: In((T + M) / 2),
        subtend: Math.max(0, M - T - k)
      };
      return t.inner !== void 0 && (E.inner = t.inner), t.outer !== void 0 && (E.outer = t.outer), t.ring !== void 0 && (E.ring = t.ring), E;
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
  const Hc = (n) => !!n && n.kind !== "linear";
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
  const Vc = {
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
  function Yc(n) {
    return n ? Object.keys(Vc).filter((e) => n[e]).map((e) => `${Vc[e]}:${n[e]}`).join(";") : "";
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
      const i = (((_b2 = this.pie.shape.slices.find((b) => b.id === e.split(".")[0])) == null ? void 0 : _b2.direction) ?? 0) * Math.PI / 180, o = (b, y) => b * Math.sin(i) - y * Math.cos(i), c = t.most ?? 1 / 0, [d, h] = [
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
      if (this.pie.linear) return Wc(this.targets, this.x, this.y);
      const e = this.pie.shape, t = () => Math.hypot(this.sx, this.sy) >= this.policy.minMotion ? Ka(e, xl(this.sx, this.sy)) : this.current;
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
      return Wc(this.targets, this.x, this.y) ?? Ty(this.pie.shape, this.x, this.y);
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
  var Ly = ne('<span class="state svelte-aa7qmt" aria-hidden="true"> </span>'), Oy = ne('<span class="mark svelte-aa7qmt" aria-hidden="true"> </span>'), Fy = ne('<span tabindex="-1"><!> <!></span>'), Ny = er('<circle class="shadow svelte-aa7qmt"></circle>'), Dy = er("<path></path>"), Uy = er('<path class="lit svelte-aa7qmt"></path>'), By = er('<line class="edge svelte-aa7qmt"></line>'), $y = er("<line></line>"), Wy = er('<line class="notch passed svelte-aa7qmt"></line>'), zy = ne("<div><!> <!></div>"), Hy = ne('<span class="title svelte-aa7qmt"> </span>'), Vy = ne("<span> </span>"), Yy = ne('<div role="menu"><svg width="2" height="2" viewBox="-1 -1 2 2" overflow="visible" aria-hidden="true" class="svelte-aa7qmt"><defs><radialGradient gradientUnits="userSpaceOnUse" cx="0" cy="0"><stop offset="0"></stop><stop></stop><stop></stop><stop offset="1" stop-opacity="0"></stop></radialGradient></defs><!><!><!><!><!><!><circle></circle></svg> <!> <!> <!> <span class="spoken svelte-aa7qmt" aria-live="assertive"> </span> <span class="spoken svelte-aa7qmt" aria-live="polite"> </span></div>'), qy = er('<svg class="virtual-pointer svelte-aa7qmt" width="13" height="20" viewBox="0 0 13 20" aria-hidden="true"><path d="M1 1 L1 16 L5 12 L8 19 L10 18 L7 11 L12 11 Z" fill="#000" stroke="#fff" stroke-width="1.2" stroke-linejoin="round"></path></svg>'), jy = ne("<!>  <!>", 1);
  function Tl(n, e) {
    kt(e, true);
    const t = (B, J = Vo, Re = Vo, Ye = Vo) => {
      const Xe = oe(() => J().radio ? "menuitemradio" : J().checked !== void 0 ? "menuitemcheckbox" : "menuitem");
      var Ne = Fy(), pt = I(Ne);
      {
        var Mt = (on) => {
          var m = Ly(), ot = I(m, true);
          P(m), ce(() => ae(ot, J().radio ? J().checked ? "\u25C9" : "\u25CB" : J().checked ? "\u2611" : "\u2610")), z(on, m);
        };
        Ce(pt, (on) => {
          a(Xe) !== "menuitem" && on(Mt);
        });
      }
      var Yt = R(pt, 1, true), en = R(Yt);
      {
        var Un = (on) => {
          var m = Oy(), ot = I(m, true);
          P(m), ce((ar) => ae(ot, ar), [
            () => T(J())
          ]), z(on, m);
        }, Fn = oe(() => T(J()));
        Ce(en, (on) => {
          a(Fn) && on(Un);
        });
      }
      P(Ne), ce((on, m) => {
        mt(Ne, 1, $r([
          "label",
          {
            entry: Ye(),
            current: a(C) === Re(),
            off: J().disabled,
            readout: J().readout,
            info: J().info || J().readout,
            wrap: J().wrap
          }
        ]), "svelte-aa7qmt"), pe(Ne, "role", a(Xe)), pe(Ne, "aria-checked", a(Xe) === "menuitem" ? void 0 : !!J().checked), At(Ne, on), pe(Ne, "aria-disabled", J().disabled || void 0), pe(Ne, "aria-haspopup", J().submenu ? "menu" : void 0), pe(Ne, "aria-roledescription", J().info || J().readout ? "information" : void 0), pe(Ne, "title", J().about), pe(Ne, "data-target", Re()), ae(Yt, m);
      }, [
        () => Yc(J().colors),
        () => vn(J(), Re())
      ]), ie("click", Ne, () => Ln(Re())), z(B, Ne);
    }, r = {
      pie: "\u{1F967}",
      menu: "\u2630",
      command: ""
    };
    let i = Et(e, "pressed", 3, true), o = Et(e, "pinned", 3, false), c = Et(e, "policy", 19, () => ({})), d = Et(e, "shadow", 19, () => ({})), h = Et(e, "lock", 3, false), f = Et(e, "backSlice", 3, false), b = Et(e, "title", 3, true), y = Et(e, "describe", 3, true), g = Et(e, "edgeSlide", 3, false), k = Et(e, "marks", 3, r), _ = Et(e, "layout", 19, () => ({})), v = null;
    const T = (B) => {
      if (!k()) return "";
      const J = {
        ...r,
        ...k()
      };
      return B.submenu ? Hc(B.submenu) ? J.pie : J.menu : B.info || B.readout || B.disabled ? "" : J.command;
    };
    let M = q(Rt([]));
    const E = oe(() => a(M).length ? a(M)[a(M).length - 1].pie : e.pie), L = oe(() => a(M).length ? a(M)[a(M).length - 1].at : e.at);
    let x = {
      x: 0,
      y: 0
    }, C = q(null), D = q(false), G = q(0), $ = q(0), Z = 0, fe = q(void 0);
    const ke = oe(() => {
      var _a2;
      return ((_a2 = a(E).labels) == null ? void 0 : _a2.radius) ?? 60;
    }), H = oe(() => e.radius ?? a(ke) + 44), Q = oe(() => a(E).shape.center.radius), se = oe(() => e.edge ?? a(Q) + Math.max(12, (a(ke) - a(Q)) * 0.55)), ge = oe(() => d().radius ?? a(ke) + 64), Te = oe(() => a(ge) + 96), Se = oe(() => d().opacity ?? 0.72), Me = oe(() => a(Se) * 0.55), Ee = oe(() => a(E).linear ? 4 : 10), ve = oe(() => !!a(E).linear), le = 96;
    let W = q(Rt({
      top: -(a(ke) + 24),
      bottom: a(ke) + 24
    }));
    const re = (B, J) => {
      const Re = B * Math.PI / 180;
      return {
        x: +(Math.sin(Re) * J).toFixed(3),
        y: +(-Math.cos(Re) * J).toFixed(3)
      };
    }, _e = oe(() => a(E).shape.slices.length < 2 ? [] : a(E).shape.slices.map((B) => B.direction - B.subtend / 2)), xe = oe(() => a(C) && a(C) !== gn ? a(E).shape.slices.find((B) => (B.id === a(C) || a(C).startsWith(`${B.id}.`)) && !!a(E).items[B.id]) : void 0), K = `pie-shadow-${Math.random().toString(36).slice(2, 9)}`, Le = {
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
    let ue = null;
    function He(B, J) {
      ue && ue.item !== B && te(), !(!(B == null ? void 0 : B.preview) || B.disabled || (ue == null ? void 0 : ue.n) === J) && (ue = {
        item: B,
        n: J
      }, B.preview(J));
    }
    function te() {
      var _a2, _b2;
      const B = ue;
      ue = null, (_b2 = B == null ? void 0 : (_a2 = B.item).preview) == null ? void 0 : _b2.call(_a2, null);
    }
    function de() {
      var _a2;
      if (v) {
        if (O(G, v.pulled, true), v.open) {
          const B = v.current && v.current !== gn ? Pn(a(E), v.current) : void 0;
          (B == null ? void 0 : B.pull) && O($, v.pullFrom(v.current), true), He(B, a(G));
        }
        v.current !== a(C) && (O(C, v.current, true), (_a2 = e.onhighlight) == null ? void 0 : _a2.call(e, a(C), a(C) ? Pn(a(E), a(C)) : void 0)), O(D, o() || v.visible, true);
      }
    }
    function Oe(B, J = false) {
      var _a2, _b2;
      if (de(), !!B) {
        if ("read" in B) {
          Ae(B.read);
          return;
        }
        if ("cancelled" in B && !J && a(M).length && (B = {
          chosen: Zi
        }), "chosen" in B) {
          const Re = B.chosen, Ye = Re === gn ? void 0 : Pn(a(E), Re);
          if ((Ye == null ? void 0 : Ye.preview) && ((ue == null ? void 0 : ue.item) !== Ye && He(Ye, 1), ue = null), Re === Zi && a(M).length) {
            O(M, a(M).slice(0, -1).map((Xe, Ne, pt) => Ne === pt.length - 1 ? {
              ...Xe,
              at: {
                ...x
              }
            } : Xe), true), a(M).length || O(Be, {
              ...x
            }, true), Je(false);
            return;
          }
          if (Ye && Hc(Ye.submenu)) {
            const Xe = a(E).shape.slices.find((Ne) => Ne.id === Re.split(".")[0]);
            O(M, [
              ...a(M),
              {
                pie: f() ? Cy(Ye.submenu, (Xe == null ? void 0 : Xe.direction) ?? 0) : Ye.submenu,
                at: {
                  ...x
                }
              }
            ], true), Je(false);
            return;
          }
          st(), O(M, [], true), ct(), (_a2 = e.onchoose) == null ? void 0 : _a2.call(e, Re, Ye);
          return;
        }
        st(), O(M, [], true), ct(), (_b2 = e.oncancel) == null ? void 0 : _b2.call(e);
      }
    }
    let Be = q(null);
    const rt = oe(() => a(Be) ?? e.at);
    let je = q(Rt({
      x: 0,
      y: 0
    }));
    const Nt = oe(() => {
      const B = (a(M).length ? a(L) : a(rt)) ?? e.at;
      return B ? {
        x: B.x + a(je).x,
        y: B.y + a(je).y
      } : null;
    });
    let j = q(null), ye = false, X = false;
    const We = () => typeof document < "u" && !!document.pointerLockElement;
    function Ke() {
      var _a2, _b2;
      if (We() || typeof document > "u") return;
      const B = document.documentElement;
      try {
        const J = (_a2 = B.requestPointerLock) == null ? void 0 : _a2.call(B);
        X = true, (_b2 = J == null ? void 0 : J.catch) == null ? void 0 : _b2.call(J, () => X = false);
      } catch {
        X = false;
      }
    }
    function ct() {
      X && (X = false, typeof document < "u" && document.pointerLockElement === document.documentElement && document.exitPointerLock());
    }
    function it() {
      const B = a(Nt);
      v && B && We() && O(j, {
        x: B.x + v.x,
        y: B.y + v.y
      }, true);
    }
    yt(() => (a(Nt), sr(it), document.addEventListener("pointerlockchange", it), () => document.removeEventListener("pointerlockchange", it)));
    function wt(B) {
      x = {
        x: B.clientX,
        y: B.clientY
      };
      const J = a(Nt);
      if (B.clientX, B.clientY, !v || !J) return;
      const Re = !!document.pointerLockElement;
      Re ? v.motion(B.movementX, B.movementY, B.timeStamp) : v.pointer(B.clientX - J.x, B.clientY - J.y, B.timeStamp), O(j, Re ? {
        x: J.x + v.x,
        y: J.y + v.y
      } : null, true), de();
    }
    function Y(B) {
      !v || o() || (B.preventDefault(), B.stopPropagation());
    }
    function be() {
      const B = (Ye) => {
        Ye.preventDefault(), Ye.stopPropagation(), J();
      }, J = () => {
        window.removeEventListener("click", B, true), clearTimeout(Re);
      };
      window.addEventListener("click", B, true);
      const Re = setTimeout(J, 400);
    }
    function De(B) {
      !v || o() || (B.preventDefault(), B.stopPropagation(), v.press(B.timeStamp), de());
    }
    function Ve(B) {
      !v || o() || (B.preventDefault(), B.stopPropagation(), ye = false, We() || O(j, null), Oe(v.release(B.timeStamp)), v || be());
    }
    const Qe = /* @__PURE__ */ new Set(), ut = {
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
    function dt(B) {
      Qe.delete(B.key);
    }
    function Pt(B) {
      var _a2, _b2;
      if (!v) return;
      if (B.key === "Escape") {
        B.preventDefault(), Oe(v.cancel(), true);
        return;
      }
      if (ut[B.key] && a(ve)) {
        B.preventDefault(), B.stopPropagation(), v.step(B.key === "ArrowDown" || B.key === "ArrowRight" ? 1 : -1, B.timeStamp), de();
        return;
      }
      if (ut[B.key]) {
        B.preventDefault(), B.stopPropagation(), Qe.add(B.key);
        let Ye = 0, Xe = 0;
        for (const Ne of Qe) Ye += ut[Ne][0], Xe += ut[Ne][1];
        (Ye || Xe) && v.aim(xl(Ye, Xe), B.timeStamp), de();
        return;
      }
      if (B.key === "Tab") {
        B.preventDefault(), B.stopPropagation(), v.step(B.shiftKey ? -1 : 1, B.timeStamp), de();
        return;
      }
      if (B.key === "Enter" || B.key === " ") {
        B.preventDefault(), B.stopPropagation(), Oe(v.choose(B.timeStamp), true);
        return;
      }
      if ((B.key === "+" || B.key === "=" || B.key === "-") && a(C) && ((_a2 = Pn(a(E), a(C))) == null ? void 0 : _a2.pull)) {
        B.preventDefault(), B.stopPropagation(), v.nudge(B.key === "-" ? -1 : 1), de();
        return;
      }
      const J = Le[B.code];
      if (J === void 0) return;
      B.preventDefault();
      const Re = J === "center" ? a(E).shape.center.target ? gn : null : Ka(a(E).shape, J);
      Re && (Re === gn || a(E).items[Re] && !((_b2 = a(E).items[Re]) == null ? void 0 : _b2.disabled)) && Oe({
        chosen: Re
      });
    }
    function Vt() {
      v && (v.tick(performance.now()), de(), a(D) || (Z = requestAnimationFrame(Vt)));
    }
    function Je(B = i()) {
      if (st(), !e.at) return;
      O(je, {
        x: 0,
        y: 0
      }, true), O(j, null), a(M).length || a(Be) ? {
        ...x
      } : {
        ...e.at
      }, v = new Ry(a(E), c());
      const J = performance.now();
      ye = B && !o(), ye && !a(M).length && !a(Be) && ({
        ...e.at
      }, h() && Ke()), B && !o() ? v.press(J) : v.openClicked(J), de(), it(), window.addEventListener("pointermove", wt, true), window.addEventListener("pointerdown", De, true), window.addEventListener("pointerup", Ve, true), window.addEventListener("keydown", Pt, true), window.addEventListener("keyup", dt, true);
      for (const Re of [
        "mousedown",
        "mouseup",
        "click",
        "auxclick",
        "contextmenu"
      ]) window.addEventListener(Re, Y, true);
      a(D) || (Z = requestAnimationFrame(Vt));
    }
    function st() {
      if (te(), v = null, O(C, null), O(G, 0), O(D, false), !(typeof window > "u")) {
        cancelAnimationFrame(Z), window.removeEventListener("pointermove", wt, true), window.removeEventListener("pointerdown", De, true), window.removeEventListener("pointerup", Ve, true), window.removeEventListener("keydown", Pt, true), window.removeEventListener("keyup", dt, true);
        for (const B of [
          "mousedown",
          "mouseup",
          "click",
          "auxclick",
          "contextmenu"
        ]) window.removeEventListener(B, Y, true);
        Qe.clear();
      }
    }
    yt(() => (e.at, e.pie, o(), sr(() => {
      O(M, [], true), O(Be, null), Je();
    }), () => sr(st))), cl(() => {
      st(), ct();
    }), yt(() => {
      if (!a(D) || !a(fe) || !e.at) return;
      const B = a(fe), J = a(Nt) ?? e.at, Re = requestAnimationFrame(() => {
        var _a2;
        if (!v) return;
        const Ye = [
          ...B.querySelectorAll(".group")
        ].map((Xe) => Xe.getBoundingClientRect());
        if (Ye.length) {
          const Xe = a(ve) ? -1 / 0 : a(se), Ne = Math.round(Math.min(-Xe, ...Ye.map((Mt) => Mt.top - J.y))), pt = Math.round(Math.max(Xe, ...Ye.map((Mt) => Mt.bottom - J.y)));
          (Ne !== a(W).top || pt !== a(W).bottom) && O(W, {
            top: Ne,
            bottom: pt
          }, true);
        }
        if (Ye.length && !a(je).x && !a(je).y && !sn && typeof innerWidth == "number") {
          const Ne = (_a2 = B.querySelector(".title")) == null ? void 0 : _a2.getBoundingClientRect(), Mt = y() && (!!a(E).note || Object.values(a(E).items).some((ot) => ot == null ? void 0 : ot.about)) ? [
            ...Ye,
            {
              left: J.x,
              right: J.x,
              top: J.y + a(W).bottom + a(Ee),
              bottom: J.y + a(W).bottom + a(Ee) + le
            }
          ] : [
            ...Ye
          ];
          Ne && Mt.push({
            left: J.x - Ne.width / 2,
            right: J.x + Ne.width / 2,
            top: J.y + a(W).top - a(Ee) - Ne.height,
            bottom: J.y + a(W).top - a(Ee)
          });
          const Yt = Math.min(...Mt.map((ot) => ot.left)), en = Math.max(...Mt.map((ot) => ot.right)), Un = Math.min(...Mt.map((ot) => ot.top)), Fn = Math.max(...Mt.map((ot) => ot.bottom)), on = Yt < 4 ? 4 - Yt : en > innerWidth - 4 ? innerWidth - 4 - en : 0, m = Un < 4 ? 4 - Un : Fn > innerHeight - 4 ? innerHeight - 4 - Fn : 0;
          if (on || m) {
            const ot = {
              x: Math.round(on),
              y: Math.round(m)
            };
            g() ? un(ot) : O(je, ot, true);
            return;
          }
        }
        v.targets = [
          ...B.querySelectorAll("[data-target]")
        ].map((Xe) => {
          const Ne = Xe.getBoundingClientRect();
          return {
            id: Xe.dataset.target ?? "",
            x: Ne.left - J.x,
            y: Ne.top - J.y,
            w: Ne.width,
            h: Ne.height
          };
        });
      });
      return () => cancelAnimationFrame(Re);
    });
    let sn = false;
    function un(B) {
      sn = true;
      const J = performance.now(), Re = 180, Ye = (Xe) => {
        const Ne = Math.min(1, (Xe - J) / Re), pt = 1 - (1 - Ne) ** 3;
        O(je, {
          x: Math.round(B.x * pt),
          y: Math.round(B.y * pt)
        }, true);
        const Mt = a(Nt);
        v && Mt && We() && O(j, {
          x: Mt.x + v.x,
          y: Mt.y + v.y
        }, true), Ne < 1 && v ? requestAnimationFrame(Ye) : sn = false;
      };
      requestAnimationFrame(Ye);
    }
    const vn = (B, J) => {
      var _a2;
      return ((_a2 = B == null ? void 0 : B.pull) == null ? void 0 : _a2.text) && a(C) === J && a(G) ? B.pull.text(a(G)) : B == null ? void 0 : B.label;
    }, et = oe(() => {
      const B = a(C) && a(C) !== gn ? Pn(a(E), a(C)) : void 0, J = (B == null ? void 0 : B.pull) && a(E).shape.slices.find((Xe) => {
        var _a2;
        return Xe.id === ((_a2 = a(C)) == null ? void 0 : _a2.split(".")[0]);
      });
      if (!(B == null ? void 0 : B.pull) || !J) return [];
      const { step: Re, most: Ye = 1 / 0 } = B.pull;
      return Array.from({
        length: Math.max(0, Math.min(Ye, Math.floor(a(G)) + Math.ceil(120 / Re), 400) - 1)
      }, (Xe, Ne) => {
        const pt = re(J.direction, a($) + (Ne + 1) * Re), [Mt, Yt] = [
          re(J.direction + 90, 1).x,
          re(J.direction + 90, 1).y
        ], en = (Ne + 2) % 10 && Re < 10 ? 4 : 9;
        return {
          x1: pt.x - Mt * en,
          y1: pt.y - Yt * en,
          x2: pt.x + Mt * en,
          y2: pt.y + Yt * en,
          passed: Ne + 2 <= a(G)
        };
      });
    }), dn = oe(() => {
      var _a2;
      const B = a(C) && a(C) !== gn ? Pn(a(E), a(C)) : void 0, J = ((_a2 = B == null ? void 0 : B.pull) == null ? void 0 : _a2.smooth) && a(E).shape.slices.find((Re) => {
        var _a3;
        return Re.id === ((_a3 = a(C)) == null ? void 0 : _a3.split(".")[0]);
      });
      return !(B == null ? void 0 : B.pull) || !J ? null : {
        a: re(J.direction, a(Q)),
        b: re(J.direction, a(G) <= 1 ? a(Q) + (a($) - a(Q)) * a(G) : a($) + (a(G) - 1) * B.pull.step)
      };
    });
    let tn = q(null), fn = q(0);
    yt(() => {
      a(hn), a(Nt), a(je);
      const B = a(tn);
      if (!B || typeof innerWidth != "number") return;
      const J = requestAnimationFrame(() => {
        const Re = B.getBoundingClientRect(), Ye = 4, Xe = Re.left - a(fn), Ne = Re.right - a(fn);
        O(fn, Xe < Ye ? Ye - Xe : Ne > innerWidth - Ye ? innerWidth - Ye - Ne : 0, true);
      });
      return () => cancelAnimationFrame(J);
    });
    const _n = oe(() => {
      var _a2;
      return a(C) && a(C) !== gn ? ((_a2 = Pn(a(E), a(C))) == null ? void 0 : _a2.about) ?? "" : "";
    }), hn = oe(() => a(_n) || (a(C) ? "" : a(E).note ?? ""));
    function Ln(B) {
      var _a2;
      const J = Pn(a(E), B);
      !o() || !J || J.disabled || ((J.info || J.readout) && !J.submenu ? Ae(B) : (_a2 = e.onchoose) == null ? void 0 : _a2.call(e, B, J));
    }
    function On(B) {
      const J = {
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
      }[B.anchor], Re = {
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
      }[B.justify], Xe = B.flow === "up" || B.flow === "down" ? {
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
        translate: `${J[0]} ${Re[0]}`,
        origin: `${J[1]} ${Re[1]}`,
        align: Xe
      };
    }
    const yr = (B) => (B ?? "").replace(/\s*\n\s*/g, " "), Sn = (B) => B ? B.submenu ? ", submenu" : B.info || B.readout ? ", information" : B.disabled ? ", unavailable" : B.radio || B.checked !== void 0 ? B.checked ? ", checked" : ", not checked" : "" : "";
    let gt = q("");
    function Ae(B) {
      var _a2;
      const J = Pn(a(E), B), Re = [
        yr(J == null ? void 0 : J.label),
        J == null ? void 0 : J.about
      ].filter(Boolean).join(". ");
      O(gt, a(gt) === Re ? `${Re} ` : Re, true), (_a2 = e.onread) == null ? void 0 : _a2.call(e, B, J);
    }
    var Wt = jy(), Zt = ft(Wt);
    {
      var Qt = (B) => {
        const J = oe(() => a(Nt) ?? e.at);
        var Re = Yy();
        let Ye;
        var Xe = I(Re), Ne = I(Xe), pt = I(Ne), Mt = I(pt);
        At(Mt, "", {}, {
          "stop-color": "var(--pie-shadow)"
        });
        var Yt = R(Mt);
        At(Yt, "", {}, {
          "stop-color": "var(--pie-shadow)"
        });
        var en = R(Yt);
        At(en, "", {}, {
          "stop-color": "var(--pie-shadow)"
        });
        var Un = R(en);
        At(Un, "", {}, {
          "stop-color": "var(--pie-shadow)"
        }), P(pt), P(Ne);
        var Fn = R(Ne);
        {
          var on = (ze) => {
            var Ue = Ny();
            ce(() => {
              pe(Ue, "r", a(Te)), pe(Ue, "fill", `url(#${K})`);
            }), z(ze, Ue);
          };
          Ce(Fn, (ze) => {
            a(ve) || ze(on);
          });
        }
        var m = R(Fn);
        {
          var ot = (ze) => {
            var Ue = Rn(), at = ft(Ue);
            ht(at, 17, () => a(E).shape.slices, (mn) => mn.id, (mn, ln) => {
              const Qr = oe(() => a(E).items[a(ln).id]);
              var Bn = Dy();
              ce((Yn) => {
                var _a2;
                pe(Bn, "d", Yn), pe(Bn, "data-slot", a(ln).id), mt(Bn, 0, $r([
                  "hit",
                  {
                    off: !a(Qr) || a(ln).enabled === false || ((_a2 = a(Qr)) == null ? void 0 : _a2.disabled)
                  }
                ]), "svelte-aa7qmt");
              }, [
                () => zc(a(E).shape, a(ln), a(H))
              ]), ie("click", Bn, () => Ln(a(ln).id)), z(mn, Bn);
            }), z(ze, Ue);
          };
          Ce(m, (ze) => {
            o() && !a(ve) && ze(ot);
          });
        }
        var ar = R(m);
        {
          var Fi = (ze) => {
            var Ue = Uy();
            ce((at) => pe(Ue, "d", at), [
              () => zc(a(E).shape, a(xe), a(se))
            ]), z(ze, Ue);
          };
          Ce(ar, (ze) => {
            a(xe) && !a(ve) && ze(Fi);
          });
        }
        var kn = R(ar);
        ht(kn, 17, () => a(ve) ? [] : a(_e), Hs, (ze, Ue) => {
          const at = oe(() => re(a(Ue), a(Q))), mn = oe(() => re(a(Ue), a(se)));
          var ln = By();
          ce(() => {
            pe(ln, "x1", a(at).x), pe(ln, "y1", a(at).y), pe(ln, "x2", a(mn).x), pe(ln, "y2", a(mn).y);
          }), z(ze, ln);
        });
        var Dr = R(kn);
        ht(Dr, 17, () => a(et), Hs, (ze, Ue) => {
          var at = $y();
          ce(() => {
            pe(at, "x1", a(Ue).x1), pe(at, "y1", a(Ue).y1), pe(at, "x2", a(Ue).x2), pe(at, "y2", a(Ue).y2), mt(at, 0, $r([
              "notch",
              {
                passed: a(Ue).passed
              }
            ]), "svelte-aa7qmt");
          }), z(ze, at);
        });
        var F = R(Dr);
        {
          var he = (ze) => {
            var Ue = Wy();
            ce(() => {
              pe(Ue, "x1", a(dn).a.x), pe(Ue, "y1", a(dn).a.y), pe(Ue, "x2", a(dn).b.x), pe(Ue, "y2", a(dn).b.y);
            }), z(ze, Ue);
          };
          Ce(F, (ze) => {
            a(dn) && ze(he);
          });
        }
        var $e = R(F);
        P(Xe);
        var Ze = R(Xe, 2);
        ht(Ze, 17, () => a(E).shape.slices, (ze) => ze.id, (ze, Ue) => {
          const at = oe(() => a(E).items[a(Ue).id]);
          var mn = Rn(), ln = ft(mn);
          {
            var Qr = (Bn) => {
              const Yn = oe(() => {
                var _a2;
                return Ay(a(Ue).direction, a(ke), (_a2 = a(E).labels) == null ? void 0 : _a2.rotate, {
                  ..._(),
                  ...a(E).labels,
                  ...a(at).layout
                });
              }), ei = oe(() => On(a(Yn)));
              var Ur = zy();
              let ws;
              var bs = I(Ur);
              {
                var Ro = (rr) => {
                  t(rr, () => a(at), () => a(Ue).id, () => false);
                };
                Ce(bs, (rr) => {
                  a(at).label && rr(Ro);
                });
              }
              var ti = R(bs, 2);
              ht(ti, 17, () => a(at).list ?? [], Hs, (rr, _s, Br) => {
                t(rr, () => a(_s), () => `${a(Ue).id}.${Br}`, () => true);
              }), P(Ur), ce(() => {
                mt(Ur, 1, $r([
                  "group",
                  `flow-${a(Yn).flow}`
                ]), "svelte-aa7qmt"), ws = At(Ur, "", ws, {
                  left: `${a(Yn).x ?? ""}px`,
                  top: `${a(Yn).y ?? ""}px`,
                  translate: a(ei).translate,
                  "transform-origin": a(ei).origin,
                  "align-items": a(ve) ? "stretch" : a(ei).align,
                  transform: a(Yn).rotate ? `rotate(${a(Yn).rotate}deg)` : void 0
                });
              }), z(Bn, Ur);
            };
            Ce(ln, (Bn) => {
              var _a2;
              a(at) && (a(at).label || ((_a2 = a(at).list) == null ? void 0 : _a2.length)) && Bn(Qr);
            });
          }
          z(ze, mn);
        });
        var bt = R(Ze, 2);
        {
          var Fe = (ze) => {
            var Ue = Hy();
            let at;
            var mn = I(Ue, true);
            P(Ue), ce(() => {
              at = At(Ue, "", at, {
                "--t": `${a(W).top - a(Ee)}px`
              }), ae(mn, a(E).label);
            }), z(ze, Ue);
          };
          Ce(bt, (ze) => {
            b() && a(E).label && ze(Fe);
          });
        }
        var pn = R(bt, 2);
        {
          var tt = (ze) => {
            var Ue = Vy();
            let at;
            var mn = I(Ue, true);
            P(Ue), rn(Ue, (ln) => O(tn, ln), () => a(tn)), ce(() => {
              mt(Ue, 1, $r([
                "about",
                {
                  note: !a(_n)
                }
              ]), "svelte-aa7qmt"), at = At(Ue, "", at, {
                "--d": `${a(W).bottom + a(Ee)}px`,
                "--dw": "416px",
                "--dh": "96px",
                "--ds": `${a(fn) ?? ""}px`
              }), ae(mn, a(hn));
            }), z(ze, Ue);
          };
          Ce(pn, (ze) => {
            y() && a(hn) && ze(tt);
          });
        }
        var zt = R(pn, 2), _t = I(zt, true);
        P(zt);
        var an = R(zt, 2), nr = I(an, true);
        P(an), P(Re), rn(Re, (ze) => O(fe, ze), () => a(fe)), ce((ze, Ue) => {
          mt(Re, 1, $r([
            "pie",
            {
              pinned: o(),
              linear: a(ve)
            }
          ]), "svelte-aa7qmt"), Ye = At(Re, ze, Ye, {
            left: `${a(J).x ?? ""}px`,
            top: `${a(J).y ?? ""}px`
          }), pe(Re, "aria-label", a(E).label ?? "Pie menu"), pe(pt, "id", K), pe(pt, "r", a(Te)), pe(Mt, "stop-opacity", a(Me)), pe(Yt, "offset", 0.55 * a(ke) / a(Te)), pe(Yt, "stop-opacity", a(Me)), pe(en, "offset", a(ge) / a(Te)), pe(en, "stop-opacity", a(Se)), pe($e, "r", a(ve) ? 0 : a(Q)), mt($e, 0, $r([
            "center",
            {
              current: a(C) === gn,
              target: a(E).shape.center.target
            }
          ]), "svelte-aa7qmt"), ae(_t, Ue), ae(nr, a(gt));
        }, [
          () => Yc({
            ...e.colors,
            ...a(E).colors
          }),
          () => a(C) === gn ? "Centre" : a(C) ? `${yr(vn(Pn(a(E), a(C)), a(C)))}${Sn(Pn(a(E), a(C)))}${a(_n) ? `. ${a(_n)}` : ""}` : ""
        ]), z(B, Re);
      };
      Ce(Zt, (B) => {
        e.at && a(D) && B(Qt);
      });
    }
    var Oi = R(Zt, 2);
    {
      var Dn = (B) => {
        var J = qy();
        let Re;
        ce(() => Re = At(J, "", Re, {
          left: `${a(j).x ?? ""}px`,
          top: `${a(j).y ?? ""}px`
        })), z(B, J);
      };
      Ce(Oi, (B) => {
        a(j) && B(Dn);
      });
    }
    z(n, Wt), xt();
  }
  Jt([
    "click"
  ]);
  var Xy = er('<rect height="1"></rect>'), Gy = er('<svg class="svg-pointer svelte-psqoir" data-part="pointer" aria-hidden="true" shape-rendering="crispEdges"></svg>');
  function Ky(n, e) {
    kt(e, true);
    let t = Et(e, "hotX", 3, 0), r = Et(e, "hotY", 3, 0), i = Et(e, "at", 19, () => ({
      x: 0,
      y: 0
    })), o = Et(e, "scale", 3, 1), c = Et(e, "dark", 3, "#000"), d = Et(e, "light", 3, "#fff"), h = q(Rt(i().x)), f = q(Rt(i().y));
    const b = oe(() => {
      const v = [];
      return e.rows.forEach((T, M) => {
        let E = 0;
        for (; E < T.length; ) {
          const L = T[E];
          if (L !== "X" && L !== ".") {
            E++;
            continue;
          }
          let x = E;
          for (; x < T.length && T[x] === L; ) x++;
          v.push({
            x: E,
            y: M,
            w: x - E,
            dark: L === "X"
          }), E = x;
        }
      }), v;
    }), y = oe(() => Math.max(...e.rows.map((v) => v.length)));
    function g(v) {
      O(h, v.clientX, true), O(f, v.clientY, true);
    }
    var k = Gy();
    bn("pointermove", Lr, g), bn("pointerdown", Lr, g);
    let _;
    ht(k, 21, () => a(b), Hs, (v, T) => {
      var M = Xy();
      ce(() => {
        pe(M, "x", a(T).x), pe(M, "y", a(T).y), pe(M, "width", a(T).w), pe(M, "fill", a(T).dark ? c() : d());
      }), z(v, M);
    }), P(k), ce(() => {
      pe(k, "width", a(y) * o()), pe(k, "height", e.rows.length * o()), pe(k, "viewBox", `0 0 ${a(y) ?? ""} ${e.rows.length ?? ""}`), _ = At(k, "", _, {
        left: `${a(h) - t() * o()}px`,
        top: `${a(f) - r() * o()}px`
      });
    }), z(n, k), xt();
  }
  function br(n) {
    const e = us[n];
    return {
      label: e.label,
      about: e.disabled ? `${e.label}: not yet` : `${e.label}, ${pl(e)}`,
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
  var Zy = ne('<div class="instant-tip svelte-g597px" role="tooltip"> </div>');
  function Qy(n, e) {
    kt(e, true);
    let t = q(null), r = q(0), i = q(0);
    yt(() => {
      if (wn.text, wn.x, wn.y, !a(t) || !wn.text) return;
      const h = a(t).getBoundingClientRect();
      O(r, Math.max(6, Math.min(innerWidth - h.width - 6, wn.x - h.width / 2)), true), O(i, wn.y + h.height > innerHeight - 6 ? Math.max(6, wn.below - h.height - 6) : wn.y, true);
    });
    var o = Rn(), c = ft(o);
    {
      var d = (h) => {
        var f = Zy();
        let b;
        var y = I(f, true);
        P(f), rn(f, (g) => O(t, g), () => a(t)), ce(() => {
          b = At(f, "", b, {
            left: `${a(r) ?? ""}px`,
            top: `${a(i) ?? ""}px`
          }), ae(y, wn.text);
        }), z(h, f);
      };
      Ce(c, (h) => {
        wn.text && h(d);
      });
    }
    z(n, o), xt();
  }
  const Ir = Rt({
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
  function El() {
    return sr(() => Ir.open++), () => {
      sr(() => Ir.open = Math.max(0, Ir.open - 1));
    };
  }
  const Al = typeof location > "u" ? false : new URLSearchParams(location.search).get("lock") === "1", e0 = new Intl.NumberFormat("en-US", {
    maximumFractionDigits: 0
  }), md = new Intl.NumberFormat("en-US", {
    maximumFractionDigits: 0
  }), Ar = (n) => (n < 0 ? "-$" : "$") + e0.format(Math.abs(n)), Qi = (n) => md.format(n), qc = (n) => (n > 0 ? "+" : "") + md.format(n), t0 = [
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
  ], Pl = (n, e) => `${t0[n] ?? ""} ${e}`;
  var n0 = ne('<p class="waiting svelte-16u5g1o" role="status">The year is waiting for its budget.</p>'), r0 = ne('<div class="service indent svelte-16u5g1o"><label class="slider svelte-16u5g1o"><span class="name svelte-16u5g1o"> </span> <input type="range" min="0" max="100" step="1" class="svelte-16u5g1o"/> <span class="num svelte-16u5g1o"> </span></label> <div class="detail svelte-16u5g1o"> </div></div>'), i0 = ne('<button type="button" class="svelte-16u5g1o">Cancel</button>'), s0 = ne('<div data-panel-body="budget"><!> <section class="group"><h3 class="group-title">Taxes</h3> <label class="slider indent svelte-16u5g1o"><span class="name svelte-16u5g1o">Tax rate:</span> <input type="range" min="0" max="20" step="1" class="svelte-16u5g1o"/> <span class="num svelte-16u5g1o"> </span></label></section> <section class="group"><h3 class="group-title">Funding</h3> <!></section> <section class="group"><h3 class="group-title">This year</h3> <dl class="rows"><dt>Taxes collected</dt> <dd> </dd> <dt>Cash flow</dt> <dd> </dd> <dt>Previous funds</dt> <dd> </dd> <dt>Current funds</dt> <dd> </dd></dl></section> <div class="controls svelte-16u5g1o"><label class="check svelte-16u5g1o"><input type="checkbox"/> Auto-budget</label> <label class="check svelte-16u5g1o"><input type="checkbox"/> Pause</label></div> <div class="actions svelte-16u5g1o"><!> <button type="button" class="continue svelte-16u5g1o"> </button></div></div>');
  function o0(n, e) {
    kt(e, true);
    const t = oe(ly), r = oe(() => V.simPaused), i = () => void Ut.dispatch("sim.toggle-pause", {
      source: "panel"
    });
    function o() {
      a(t).waiting && ud(), V.simPaused && i();
    }
    var c = s0(), d = I(c);
    {
      var h = (le) => {
        var W = n0();
        z(le, W);
      };
      Ce(d, (le) => {
        a(t).waiting && le(h);
      });
    }
    var f = R(d, 2), b = R(I(f), 2), y = R(I(b), 2);
    jt(y);
    var g = R(y, 2), k = I(g);
    P(g), P(b), P(f);
    var _ = R(f, 2), v = R(I(_), 2);
    ht(v, 16, () => ld, (le) => le, (le, W) => {
      const re = oe(() => a(t)[W]);
      var _e = r0(), xe = I(_e), K = I(xe), Le = I(K);
      P(K);
      var ue = R(K, 2);
      jt(ue);
      var He = R(ue, 2), te = I(He);
      P(He), P(xe);
      var de = R(xe, 2), Oe = I(de);
      P(de), P(_e), ce((Be, rt, je, Nt) => {
        ae(Le, `${ay[W] ?? ""}:`), Or(ue, Be), ae(te, `${rt ?? ""}%`), ae(Oe, `${je ?? ""} of ${Nt ?? ""} requested`);
      }, [
        () => Math.round(a(re).percent * 100),
        () => Math.round(a(re).percent * 100),
        () => Ar(a(re).granted),
        () => Ar(a(re).requested)
      ]), ie("input", ue, (Be) => cd(W, Number(Be.currentTarget.value) / 100)), z(le, _e);
    }), P(_);
    var T = R(_, 2), M = R(I(T), 2), E = R(I(M), 2), L = I(E, true);
    P(E);
    var x = R(E, 4);
    let C;
    var D = I(x, true);
    P(x);
    var G = R(x, 4), $ = I(G, true);
    P(G);
    var Z = R(G, 4), fe = I(Z, true);
    P(Z), P(M), P(T);
    var ke = R(T, 2), H = I(ke), Q = I(H);
    jt(Q), Cn(), P(H);
    var se = R(H, 2), ge = I(se);
    jt(ge), Cn(), P(se), P(ke);
    var Te = R(ke, 2), Se = I(Te);
    {
      var Me = (le) => {
        var W = i0();
        ie("click", W, function(...re) {
          dy == null ? void 0 : dy.apply(this, re);
        }), z(le, W);
      };
      Ce(Se, (le) => {
        a(t).waiting && le(Me);
      });
    }
    var Ee = R(Se, 2), ve = I(Ee, true);
    P(Ee), P(Te), P(c), ce((le, W, re, _e) => {
      Or(y, a(t).tax), ae(k, `${a(t).tax ?? ""}%`), ae(L, le), C = mt(x, 1, "", null, C, {
        negative: a(t).cashFlow < 0,
        positive: a(t).cashFlow > 0
      }), ae(D, W), ae($, re), ae(fe, _e), Nn(Q, a(t).auto), Nn(ge, a(r)), Ee.disabled = !a(r) && !a(t).waiting, ae(ve, a(t).waiting ? "Accept and continue" : "Continue");
    }, [
      () => Ar(a(t).collected),
      () => Ar(a(t).cashFlow),
      () => Ar(a(t).previous),
      () => Ar(a(t).current)
    ]), ie("input", y, (le) => kl(Number(le.currentTarget.value))), ie("change", Q, (le) => cy(le.currentTarget.checked)), ie("change", ge, i), ie("click", Ee, o), z(n, c), xt();
  }
  Jt([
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
  function Xs(n, e) {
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
  function Ns(n, e) {
    const t = URL.createObjectURL(new Blob([
      n
    ], {
      type: "application/octet-stream"
    })), r = document.createElement("a");
    r.href = t, r.download = e, r.click(), setTimeout(() => URL.revokeObjectURL(t), 1e3);
  }
  const f0 = (n) => `${n.trim().replace(/[^A-Za-z0-9]+/g, "-").replace(/^-|-$/g, "") || "city"}.cty`, Ml = Symbol.for("yaml.alias"), Za = Symbol.for("yaml.document"), Rr = Symbol.for("yaml.map"), vd = Symbol.for("yaml.pair"), or = Symbol.for("yaml.scalar"), Mi = Symbol.for("yaml.seq"), Vn = Symbol.for("yaml.node.type"), Ci = (n) => !!n && typeof n == "object" && n[Vn] === Ml, hs = (n) => !!n && typeof n == "object" && n[Vn] === Za, ps = (n) => !!n && typeof n == "object" && n[Vn] === Rr, Kt = (n) => !!n && typeof n == "object" && n[Vn] === vd, Bt = (n) => !!n && typeof n == "object" && n[Vn] === or, ms = (n) => !!n && typeof n == "object" && n[Vn] === Mi;
  function Xt(n) {
    if (n && typeof n == "object") switch (n[Vn]) {
      case Rr:
      case Mi:
        return true;
    }
    return false;
  }
  function Gt(n) {
    if (n && typeof n == "object") switch (n[Vn]) {
      case Ml:
      case Rr:
      case or:
      case Mi:
        return true;
    }
    return false;
  }
  const yd = (n) => (Bt(n) || Xt(n)) && !!n.anchor, Yr = Symbol("break visit"), h0 = Symbol("skip children"), es = Symbol("remove node");
  function Ii(n, e) {
    const t = p0(e);
    hs(n) ? fi(null, n.contents, t, Object.freeze([
      n
    ])) === es && (n.contents = null) : fi(null, n, t, Object.freeze([]));
  }
  Ii.BREAK = Yr;
  Ii.SKIP = h0;
  Ii.REMOVE = es;
  function fi(n, e, t, r) {
    const i = m0(n, e, t, r);
    if (Gt(i) || Kt(i)) return g0(n, r, i), fi(n, i, t, r);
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
      } else if (Kt(e)) {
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
    if (ps(e)) return (_a2 = t.Map) == null ? void 0 : _a2.call(t, n, e, r);
    if (ms(e)) return (_b2 = t.Seq) == null ? void 0 : _b2.call(t, n, e, r);
    if (Kt(e)) return (_c2 = t.Pair) == null ? void 0 : _c2.call(t, n, e, r);
    if (Bt(e)) return (_d2 = t.Scalar) == null ? void 0 : _d2.call(t, n, e, r);
    if (Ci(e)) return (_e = t.Alias) == null ? void 0 : _e.call(t, n, e, r);
  }
  function g0(n, e, t) {
    const r = e[e.length - 1];
    if (Xt(r)) r.items[n] = t;
    else if (Kt(r)) n === "key" ? r.key = t : r.value = t;
    else if (hs(r)) r.contents = t;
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
      if (e && r.length > 0 && Gt(e.contents)) {
        const o = {};
        Ii(e.contents, (c, d) => {
          Gt(d) && d.tag && (o[d.tag] = true);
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
          if (typeof c == "object" && c.anchor && (Bt(c.node) || Xt(c.node))) c.node.anchor = c.anchor;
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
  class Cl {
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
      if (!hs(e)) throw new TypeError("A document argument is required");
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
  class Il extends Cl {
    constructor(e) {
      super(Ml), this.source = e, Object.defineProperty(this, "tag", {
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
      if (o >= 0 && (d.count += 1, d.aliasCount === 0 && (d.aliasCount = Gs(i, c, r)), d.count * d.aliasCount > o)) {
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
  function Gs(n, e, t) {
    if (Ci(e)) {
      const r = e.resolve(n), i = t && r && t.get(r);
      return i ? i.count * i.aliasCount : 0;
    } else if (Xt(e)) {
      let r = 0;
      for (const i of e.items) {
        const o = Gs(n, i, t);
        o > r && (r = o);
      }
      return r;
    } else if (Kt(e)) {
      const r = Gs(n, e.key, t), i = Gs(n, e.value, t);
      return Math.max(r, i);
    }
    return 1;
  }
  const Sd = (n) => !n || typeof n != "function" && typeof n != "object";
  class Ge extends Cl {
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
  Ge.BLOCK_FOLDED = "BLOCK_FOLDED";
  Ge.BLOCK_LITERAL = "BLOCK_LITERAL";
  Ge.PLAIN = "PLAIN";
  Ge.QUOTE_DOUBLE = "QUOTE_DOUBLE";
  Ge.QUOTE_SINGLE = "QUOTE_SINGLE";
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
  function as(n, e, t) {
    var _a2, _b2, _c2;
    if (hs(n) && (n = n.contents), Gt(n)) return n;
    if (Kt(n)) {
      const y = (_b2 = (_a2 = t.schema[Rr]).createNode) == null ? void 0 : _b2.call(_a2, t.schema, null, t);
      return y.items.push(n), y;
    }
    (n instanceof String || n instanceof Number || n instanceof Boolean || typeof BigInt < "u" && n instanceof BigInt) && (n = n.valueOf());
    const { aliasDuplicateObjects: r, onAnchor: i, onTagObj: o, schema: c, sourceObjects: d } = t;
    let h;
    if (r && n && typeof n == "object") {
      if (h = d.get(n), h) return h.anchor ?? (h.anchor = i(n)), new Il(h.anchor);
      h = {
        anchor: null,
        node: null
      }, d.set(n, h);
    }
    (e == null ? void 0 : e.startsWith("!!")) && (e = b0 + e.slice(2));
    let f = _0(n, e, c.tags);
    if (!f) {
      if (n && typeof n.toJSON == "function" && (n = n.toJSON()), !n || typeof n != "object") {
        const y = new Ge(n);
        return h && (h.node = y), y;
      }
      f = n instanceof Map ? c[Rr] : Symbol.iterator in Object(n) ? c[Mi] : c[Rr];
    }
    o && (o(f), delete t.onTagObj);
    const b = (f == null ? void 0 : f.createNode) ? f.createNode(t.schema, n, t) : typeof ((_c2 = f == null ? void 0 : f.nodeClass) == null ? void 0 : _c2.from) == "function" ? f.nodeClass.from(t.schema, n, t) : new Ge(n);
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
    return as(r, void 0, {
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
  class kd extends Cl {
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
      return e && (t.schema = e), t.items = t.items.map((r) => Gt(r) || Kt(r) ? r.clone(e) : r), this.range && (t.range = this.range.slice()), t;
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
      return i.length === 0 ? !t && Bt(o) ? o.value : o : Xt(o) ? o.getIn(i, t) : void 0;
    }
    hasAllNullValues(e) {
      return this.items.every((t) => {
        if (!Kt(t)) return false;
        const r = t.value;
        return r == null || e && Bt(r) && r.value == null && !r.commentBefore && !r.comment && !r.tag;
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
` + dr(t, e) : (n.endsWith(" ") ? "" : " ") + t, xd = "flow", Qa = "block", Ks = "quoted";
  function ko(n, e, t = "flow", { indentAtStart: r, lineWidth: i = 80, minContentWidth: o = 20, onFold: c, onOverflow: d } = {}) {
    if (!i || i < 0) return n;
    i < o && (o = 0);
    const h = Math.max(1 + o, 1 + i - e.length);
    if (n.length <= h) return n;
    const f = [], b = {};
    let y = i - e.length;
    typeof r == "number" && (r > i - Math.max(2, o) ? f.push(0) : y = i - r);
    let g, k, _ = false, v = -1, T = -1, M = -1;
    t === Qa && (v = jc(n, v, e.length), v !== -1 && (y = v + h));
    for (let L; L = n[v += 1]; ) {
      if (t === Ks && L === "\\") {
        switch (T = v, n[v + 1]) {
          case "x":
            v += 3;
            break;
          case "u":
            v += 5;
            break;
          case "U":
            v += 9;
            break;
          default:
            v += 1;
        }
        M = v;
      }
      if (L === `
`) t === Qa && (v = jc(n, v, e.length)), y = v + e.length + h, g = void 0;
      else {
        if (L === " " && k && k !== " " && k !== `
` && k !== "	") {
          const x = n[v + 1];
          x && x !== " " && x !== `
` && x !== "	" && (g = v);
        }
        if (v >= y) if (g) f.push(g), y = g + h, g = void 0;
        else if (t === Ks) {
          for (; k === " " || k === "	"; ) k = L, L = n[v += 1], _ = true;
          const x = v > M + 1 ? v - 2 : T - 1;
          if (b[x]) return n;
          f.push(x), b[x] = true, y = x + h, g = void 0;
        } else _ = true;
      }
      k = L;
    }
    if (_ && d && d(), f.length === 0) return n;
    c && c();
    let E = n.slice(0, f[0]);
    for (let L = 0; L < f.length; ++L) {
      const x = f[L], C = f[L + 1] || n.length;
      x === 0 ? E = `
${e}${n.slice(0, C)}` : (t === Ks && b[x] && (E += `${n[x]}\\`), E += `
${e}${n.slice(x + 1, C)}`);
    }
    return E;
  }
  function jc(n, e, t) {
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
    return c = d ? c + t.slice(d) : t, r ? c : ko(c, o, Ks, xo(e, false));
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
  function Js({ comment: n, type: e, value: t }, r, i, o) {
    const { blockQuote: c, commentString: d, lineWidth: h } = r.options;
    if (!c || /\n[\t ]+$/.test(t)) return pi(t, r);
    const f = r.indent || (r.forceBlockIndent || To(t) ? "  " : ""), b = c === "literal" ? true : c === "folded" || e === Ge.BLOCK_FOLDED ? false : e === Ge.BLOCK_LITERAL ? true : !k0(t, h, f.length);
    if (!t) return b ? `|
` : `>
`;
    let y, g;
    for (g = t.length; g > 0; --g) {
      const C = t[g - 1];
      if (C !== `
` && C !== "	" && C !== " ") break;
    }
    let k = t.substring(g);
    const _ = k.indexOf(`
`);
    _ === -1 ? y = "-" : t === k || _ !== k.length - 1 ? (y = "+", o && o()) : y = "", k && (t = t.slice(0, -k.length), k[k.length - 1] === `
` && (k = k.slice(0, -1)), k = k.replace(tl, `$&${f}`));
    let v = false, T, M = -1;
    for (T = 0; T < t.length; ++T) {
      const C = t[T];
      if (C === " ") v = true;
      else if (C === `
`) M = T;
      else break;
    }
    let E = t.substring(0, M < T ? M + 1 : T);
    E && (t = t.substring(E.length), E = E.replace(/\n+/g, `$&${f}`));
    let x = (v ? f ? "2" : "1" : "") + y;
    if (n && (x += " " + d(n.replace(/ ?[\r\n]+/g, " ")), i && i()), !b) {
      const C = t.replace(/\n+/g, `
$&`).replace(/(?:^|\n)([\t ].*)(?:([\n\t ]*)\n(?![\n\t ]))?/g, "$1$2").replace(/\n+/g, `$&${f}`);
      let D = false;
      const G = xo(r, true);
      c !== "folded" && e !== Ge.BLOCK_FOLDED && (G.onOverflow = () => {
        D = true;
      });
      const $ = ko(`${E}${C}${k}`, f, Qa, G);
      if (!D) return `>${x}
${f}${$}`;
    }
    return t = t.replace(/\n+/g, `$&${f}`), `|${x}
${f}${E}${t}${k}`;
  }
  function x0(n, e, t, r) {
    const { type: i, value: o } = n, { actualString: c, implicitKey: d, indent: h, indentStep: f, inFlow: b } = e;
    if (d && o.includes(`
`) || b && /[[\]{},]/.test(o)) return pi(o, e);
    if (/^[\n\t ,[\]{}#&*!|>'"%@`]|^[?-]$|^[?-][ \t]|[\n:][ \t]|[ \t]\n|[\n\t ]#|[\n\t :]$/.test(o)) return d || b || !o.includes(`
`) ? pi(o, e) : Js(n, e, t, r);
    if (!d && !b && i !== Ge.PLAIN && o.includes(`
`)) return Js(n, e, t, r);
    if (To(o)) {
      if (h === "") return e.forceBlockIndent = true, Js(n, e, t, r);
      if (d && h === f) return pi(o, e);
    }
    const y = o.replace(/\n+/g, `$&
${h}`);
    if (c) {
      const g = (v) => {
        var _a2;
        return v.default && v.tag !== "tag:yaml.org,2002:str" && ((_a2 = v.test) == null ? void 0 : _a2.test(y));
      }, { compat: k, tags: _ } = e.doc.schema;
      if (_.some(g) || (k == null ? void 0 : k.some(g))) return pi(o, e);
    }
    return d ? y : ko(y, h, xd, xo(e, false));
  }
  function Rl(n, e, t, r) {
    const { implicitKey: i, inFlow: o } = e, c = typeof n.value == "string" ? n : Object.assign({}, n, {
      value: String(n.value)
    });
    let { type: d } = n;
    d !== Ge.QUOTE_DOUBLE && /[\x00-\x08\x0b-\x1f\x7f-\x9f\u{D800}-\u{DFFF}]/u.test(c.value) && (d = Ge.QUOTE_DOUBLE);
    const h = (b) => {
      switch (b) {
        case Ge.BLOCK_FOLDED:
        case Ge.BLOCK_LITERAL:
          return i || o ? pi(c.value, e) : Js(c, e, t, r);
        case Ge.QUOTE_DOUBLE:
          return ts(c.value, e);
        case Ge.QUOTE_SINGLE:
          return el(c.value, e);
        case Ge.PLAIN:
          return x0(c, e, t, r);
        default:
          return null;
      }
    };
    let f = h(d);
    if (f === null) {
      const { defaultKeyType: b, defaultStringType: y } = e.options, g = i && b || y;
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
    if (Bt(e)) {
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
    const i = [], o = (Bt(n) || Xt(n)) && n.anchor;
    o && wd(o) && (t.add(o), i.push(`&${o}`));
    const c = n.tag ?? (e.default ? null : e.tag);
    return c && i.push(r.directives.tagString(c)), i.join(" ");
  }
  function Ti(n, e, t, r) {
    var _a2;
    if (Kt(n)) return n.toString(e, t, r);
    if (Ci(n)) {
      if (e.doc.directives) return n.toString(e);
      if ((_a2 = e.resolvedAliases) == null ? void 0 : _a2.has(n)) throw new TypeError("Cannot stringify circular structure without alias nodes");
      e.resolvedAliases ? e.resolvedAliases.add(n) : e.resolvedAliases = /* @__PURE__ */ new Set([
        n
      ]), n = n.resolve(e.doc);
    }
    let i;
    const o = Gt(n) ? n : e.doc.createNode(n, {
      onTagObj: (h) => i = h
    });
    i ?? (i = T0(e.doc.schema.tags, o));
    const c = E0(o, i, e);
    c.length > 0 && (e.indentAtStart = (e.indentAtStart ?? 0) + c.length + 1);
    const d = typeof i.stringify == "function" ? i.stringify(o, e, t, r) : Bt(o) ? Rl(o, e, t, r) : o.toString(e, t, r);
    return c ? Bt(o) || d[0] === "{" || d[0] === "[" ? `${c} ${d}` : `${c}
${e.indent}${d}` : d;
  }
  function A0({ key: n, value: e }, t, r, i) {
    const { allNullValues: o, doc: c, indent: d, indentStep: h, options: { commentString: f, indentSeq: b, simpleKeys: y } } = t;
    let g = Gt(n) && n.comment || null;
    if (y) {
      if (g) throw new Error("With simple keys, key nodes cannot have comments");
      if (Xt(n) || !Gt(n) && typeof n == "object") {
        const G = "With simple keys, collection cannot be used as a key value";
        throw new Error(G);
      }
    }
    let k = !y && (!n || g && e == null && !t.inFlow || Xt(n) || (Bt(n) ? n.type === Ge.BLOCK_FOLDED || n.type === Ge.BLOCK_LITERAL : typeof n == "object"));
    t = Object.assign({}, t, {
      allNullValues: false,
      implicitKey: !k && (y || !o),
      indent: d + h
    });
    let _ = false, v = false, T = Ti(n, t, () => _ = true, () => v = true);
    if (!k && !t.inFlow && T.length > 1024) {
      if (y) throw new Error("With simple keys, single line scalar must not span more than 1024 characters");
      k = true;
    }
    if (t.inFlow) {
      if (o || e == null) return _ && r && r(), T === "" ? "?" : k ? `? ${T}` : T;
    } else if (o && !y || e == null && k) return T = `? ${T}`, g && !_ ? T += jr(T, t.indent, f(g)) : v && i && i(), T;
    _ && (g = null), k ? (g && (T += jr(T, t.indent, f(g))), T = `? ${T}
${d}:`) : (T = `${T}:`, g && (T += jr(T, t.indent, f(g))));
    let M, E, L;
    Gt(e) ? (M = !!e.spaceBefore, E = e.commentBefore, L = e.comment) : (M = false, E = null, L = null, e && typeof e == "object" && (e = c.createNode(e))), t.implicitKey = false, !k && !g && Bt(e) && (t.indentAtStart = T.length + 1), v = false, !b && h.length >= 2 && !t.inFlow && !k && ms(e) && !e.flow && !e.tag && !e.anchor && (t.indent = t.indent.substring(2));
    let x = false;
    const C = Ti(e, t, () => x = true, () => v = true);
    let D = " ";
    if (g || M || E) {
      if (D = M ? `
` : "", E) {
        const G = f(E);
        D += `
${dr(G, t.indent)}`;
      }
      C === "" && !t.inFlow ? D === `
` && L && (D = `

`) : D += `
${t.indent}`;
    } else if (!k && Xt(e)) {
      const G = C[0], $ = C.indexOf(`
`), Z = $ !== -1, fe = t.inFlow ?? e.flow ?? e.items.length === 0;
      if (Z || !fe) {
        let ke = false;
        if (Z && (G === "&" || G === "!")) {
          let H = C.indexOf(" ");
          G === "&" && H !== -1 && H < $ && C[H + 1] === "!" && (H = C.indexOf(" ", H + 1)), (H === -1 || $ < H) && (ke = true);
        }
        ke || (D = `
${t.indent}`);
      }
    } else (C === "" || C[0] === `
`) && (D = "");
    return T += D + C, t.inFlow ? x && r && r() : L && !x ? T += jr(T, t.indent, f(L)) : v && i && i(), T;
  }
  function Ed(n, e) {
    (n === "debug" || n === "warn") && console.warn(e);
  }
  const Ds = "<<", vr = {
    identify: (n) => n === Ds || typeof n == "symbol" && n.description === Ds,
    default: "key",
    tag: "tag:yaml.org,2002:merge",
    test: /^<<$/,
    resolve: () => Object.assign(new Ge(Symbol(Ds)), {
      addToJSMap: Ad
    }),
    stringify: () => Ds
  }, P0 = (n, e) => (vr.identify(e) || Bt(e) && (!e.type || e.type === Ge.PLAIN) && vr.identify(e.value)) && (n == null ? void 0 : n.doc.schema.tags.some((t) => t.tag === vr.tag && t.default));
  function Ad(n, e, t) {
    const r = Pd(n, t);
    if (ms(r)) for (const i of r.items) ha(n, e, i);
    else if (Array.isArray(r)) for (const i of r) ha(n, e, i);
    else ha(n, e, r);
  }
  function ha(n, e, t) {
    const r = Pd(n, t);
    if (!ps(r)) throw new Error("Merge sources must be maps or map aliases");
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
    if (Gt(t) && t.addToJSMap) t.addToJSMap(n, e, r);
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
    if (Gt(n) && (t == null ? void 0 : t.doc)) {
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
  function Ll(n, e, t) {
    const r = as(n, void 0, t), i = as(e, void 0, t);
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
      return Gt(t) && (t = t.clone(e)), Gt(r) && (r = r.clone(e)), new Tn(t, r);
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
    let y = false;
    const g = [];
    for (let _ = 0; _ < e.length; ++_) {
      const v = e[_];
      let T = null;
      if (Gt(v)) !y && v.spaceBefore && g.push(""), go(t, g, v.commentBefore, y), v.comment && (T = v.comment);
      else if (Kt(v)) {
        const E = Gt(v.key) ? v.key : null;
        E && (!y && E.spaceBefore && g.push(""), go(t, g, E.commentBefore, y));
      }
      y = false;
      let M = Ti(v, b, () => T = null, () => y = true);
      T && (M += jr(M, o, f(T))), y && T && (y = false), g.push(r + M);
    }
    let k;
    if (g.length === 0) k = i.start + i.end;
    else {
      k = g[0];
      for (let _ = 1; _ < g.length; ++_) {
        const v = g[_];
        k += v ? `
${h}${v}` : `
`;
      }
    }
    return n ? (k += `
` + dr(f(n), h), d && d()) : y && c && c(), k;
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
    const y = [];
    for (let _ = 0; _ < n.length; ++_) {
      const v = n[_];
      let T = null;
      if (Gt(v)) v.spaceBefore && y.push(""), go(e, y, v.commentBefore, false), v.comment && (T = v.comment);
      else if (Kt(v)) {
        const E = Gt(v.key) ? v.key : null;
        E && (E.spaceBefore && y.push(""), go(e, y, E.commentBefore, false), E.comment && (f = true));
        const L = Gt(v.value) ? v.value : null;
        L ? (L.comment && (T = L.comment), L.commentBefore && (f = true)) : v.value == null && (E == null ? void 0 : E.comment) && (T = E.comment);
      }
      T && (f = true);
      let M = Ti(v, h, () => T = null);
      f || (f = y.length > b || M.includes(`
`)), _ < n.length - 1 ? M += "," : e.options.trailingComma && (e.options.lineWidth > 0 && (f || (f = y.reduce((E, L) => E + L.length + 2, 2) + (M.length + 2) > e.options.lineWidth)), f && (M += ",")), T && (M += jr(M, r, d(T))), y.push(M), b = y.length;
    }
    const { start: g, end: k } = t;
    if (y.length === 0) return g + k;
    if (!f) {
      const _ = y.reduce((v, T) => v + T.length + 2, 2);
      f = e.options.lineWidth > 0 && _ > e.options.lineWidth;
    }
    if (f) {
      let _ = g;
      for (const v of y) _ += v ? `
${o}${i}${v}` : `
`;
      return `${_}
${i}${k}`;
    } else return `${g}${c}${y.join(" ")}${c}${k}`;
  }
  function go({ indent: n, options: { commentString: e } }, t, r, i) {
    if (r && i && (r = r.replace(/^\n+/, "")), r) {
      const o = dr(e(r), n);
      t.push(o.trimStart());
    }
  }
  function Xr(n, e) {
    const t = Bt(e) ? e.value : e;
    for (const r of n) if (Kt(r) && (r.key === e || r.key === t || Bt(r.key) && r.key.value === t)) return r;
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
        (f !== void 0 || i) && c.items.push(Ll(h, f, r));
      };
      if (t instanceof Map) for (const [h, f] of t) d(h, f);
      else if (t && typeof t == "object") for (const h of Object.keys(t)) d(h, t[h]);
      return typeof e.sortMapEntries == "function" && c.items.sort(e.sortMapEntries), c;
    }
    add(e, t) {
      var _a2;
      let r;
      Kt(e) ? r = e : !e || typeof e != "object" || !("key" in e) ? r = new Tn(e, e == null ? void 0 : e.value) : r = new Tn(e.key, e.value);
      const i = Xr(this.items, r.key), o = (_a2 = this.schema) == null ? void 0 : _a2.sortMapEntries;
      if (i) {
        if (!t) throw new Error(`Key ${r.key} already set`);
        Bt(i.value) && Sd(r.value) ? i.value.value = r.value : i.value = r.value;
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
      return (!t && Bt(i) ? i.value : i) ?? void 0;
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
      for (const i of this.items) if (!Kt(i)) throw new Error(`Map items must all be pairs; found ${JSON.stringify(i)} instead`);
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
      return ps(n) || e("Expected a mapping for this tag"), n;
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
      const t = Us(e);
      return typeof t != "number" ? false : this.items.splice(t, 1).length > 0;
    }
    get(e, t) {
      const r = Us(e);
      if (typeof r != "number") return;
      const i = this.items[r];
      return !t && Bt(i) ? i.value : i;
    }
    has(e) {
      const t = Us(e);
      return typeof t == "number" && t < this.items.length;
    }
    set(e, t) {
      const r = Us(e);
      if (typeof r != "number") throw new Error(`Expected a valid index, not ${e}.`);
      const i = this.items[r];
      Bt(i) && Sd(t) ? i.value = t : this.items[r] = t;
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
          o.items.push(as(d, void 0, r));
        }
      }
      return o;
    }
  }
  function Us(n) {
    let e = Bt(n) ? n.value : n;
    return e && typeof e == "string" && (e = Number(e)), typeof e == "number" && Number.isInteger(e) && e >= 0 ? e : null;
  }
  const Li = {
    collection: "seq",
    default: true,
    nodeClass: Jr,
    tag: "tag:yaml.org,2002:seq",
    resolve(n, e) {
      return ms(n) || e("Expected a sequence for this tag"), n;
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
      }, e), Rl(n, e, t, r);
    }
  }, Ao = {
    identify: (n) => n == null,
    createNode: () => new Ge(null),
    default: true,
    tag: "tag:yaml.org,2002:null",
    test: /^(?:~|[Nn]ull|NULL)?$/,
    resolve: () => new Ge(null),
    stringify: ({ source: n }, e) => typeof n == "string" && Ao.test.test(n) ? n : e.options.nullStr
  }, Ol = {
    identify: (n) => typeof n == "boolean",
    default: true,
    tag: "tag:yaml.org,2002:bool",
    test: /^(?:[Tt]rue|TRUE|[Ff]alse|FALSE)$/,
    resolve: (n) => new Ge(n[0] === "t" || n[0] === "T"),
    stringify({ source: n, value: e }, t) {
      if (n && Ol.test.test(n)) {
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
      const e = new Ge(parseFloat(n)), t = n.indexOf(".");
      return t !== -1 && n[n.length - 1] === "0" && (e.minFractionDigits = n.length - t - 1), e;
    },
    stringify: tr
  }, Po = (n) => typeof n == "bigint" || Number.isInteger(n), Fl = (n, e, t, { intAsBigInt: r }) => r ? BigInt(n) : parseInt(n.substring(e), t);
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
    resolve: (n, e, t) => Fl(n, 2, 8, t),
    stringify: (n) => Od(n, 8, "0o")
  }, Nd = {
    identify: Po,
    default: true,
    tag: "tag:yaml.org,2002:int",
    test: /^[-+]?[0-9]+$/,
    resolve: (n, e, t) => Fl(n, 0, 10, t),
    stringify: tr
  }, Dd = {
    identify: (n) => Po(n) && n >= 0,
    default: true,
    tag: "tag:yaml.org,2002:int",
    format: "HEX",
    test: /^0x[0-9a-fA-F]+$/,
    resolve: (n, e, t) => Fl(n, 2, 16, t),
    stringify: (n) => Od(n, 16, "0x")
  }, R0 = [
    Ri,
    Li,
    Eo,
    Ao,
    Ol,
    Fd,
    Nd,
    Dd,
    Id,
    Rd,
    Ld
  ];
  function Xc(n) {
    return typeof n == "bigint" || Number.isInteger(n);
  }
  const Bs = ({ value: n }) => JSON.stringify(n), L0 = [
    {
      identify: (n) => typeof n == "string",
      default: true,
      tag: "tag:yaml.org,2002:str",
      resolve: (n) => n,
      stringify: Bs
    },
    {
      identify: (n) => n == null,
      createNode: () => new Ge(null),
      default: true,
      tag: "tag:yaml.org,2002:null",
      test: /^null$/,
      resolve: () => null,
      stringify: Bs
    },
    {
      identify: (n) => typeof n == "boolean",
      default: true,
      tag: "tag:yaml.org,2002:bool",
      test: /^true$|^false$/,
      resolve: (n) => n === "true",
      stringify: Bs
    },
    {
      identify: Xc,
      default: true,
      tag: "tag:yaml.org,2002:int",
      test: /^-?(?:0|[1-9][0-9]*)$/,
      resolve: (n, e, { intAsBigInt: t }) => t ? BigInt(n) : parseInt(n, 10),
      stringify: ({ value: n }) => Xc(n) ? n.toString() : JSON.stringify(n)
    },
    {
      identify: (n) => typeof n == "number",
      default: true,
      tag: "tag:yaml.org,2002:float",
      test: /^-?(?:0|[1-9][0-9]*)(?:\.[0-9]*)?(?:[eE][-+]?[0-9]+)?$/,
      resolve: (n) => parseFloat(n),
      stringify: Bs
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
  ].concat(L0, O0), Nl = {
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
      if (e ?? (e = Ge.BLOCK_LITERAL), e !== Ge.QUOTE_DOUBLE) {
        const h = Math.max(r.options.lineWidth - r.indent.length, r.options.minContentWidth), f = Math.ceil(d.length / h), b = new Array(f);
        for (let y = 0, g = 0; y < f; ++y, g += h) b[y] = d.substr(g, h);
        d = b.join(e === Ge.BLOCK_LITERAL ? `
` : " ");
      }
      return Rl({
        comment: n,
        type: e,
        value: d
      }, r, i, o);
    }
  };
  function Ud(n, e) {
    if (ms(n)) for (let t = 0; t < n.items.length; ++t) {
      let r = n.items[t];
      if (!Kt(r)) {
        if (ps(r)) {
          r.items.length > 1 && e("Each pair must have its own sequence indicator");
          const i = r.items[0] || new Tn(new Ge(null));
          if (r.commentBefore && (i.key.commentBefore = i.key.commentBefore ? `${r.commentBefore}
${i.key.commentBefore}` : r.commentBefore), r.comment) {
            const o = i.value ?? i.key;
            o.comment = o.comment ? `${r.comment}
${o.comment}` : r.comment;
          }
          r = i;
        }
        n.items[t] = Kt(r) ? r : new Tn(r);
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
      i.items.push(Ll(d, h, t));
    }
    return i;
  }
  const Dl = {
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
        if (Kt(i) ? (o = Hn(i.key, "", t), c = Hn(i.value, o, t)) : o = Hn(i, "", t), r.has(o)) throw new Error("Ordered maps must not include duplicate keys");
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
  const Ul = {
    collection: "seq",
    identify: (n) => n instanceof Map,
    nodeClass: wi,
    default: false,
    tag: "tag:yaml.org,2002:omap",
    resolve(n, e) {
      const t = Ud(n, e), r = [];
      for (const { key: i } of t.items) Bt(i) && (r.includes(i.value) ? e(`Ordered maps must not include duplicate keys: ${i.value}`) : r.push(i.value));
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
    resolve: () => new Ge(true),
    stringify: $d
  }, zd = {
    identify: (n) => n === false,
    default: true,
    tag: "tag:yaml.org,2002:bool",
    test: /^(?:N|n|[Nn]o|NO|[Ff]alse|FALSE|[Oo]ff|OFF)$/,
    resolve: () => new Ge(false),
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
      const e = new Ge(parseFloat(n.replace(/_/g, ""))), t = n.indexOf(".");
      if (t !== -1) {
        const r = n.substring(t + 1).replace(/_/g, "");
        r[r.length - 1] === "0" && (e.minFractionDigits = r.length);
      }
      return e;
    },
    stringify: tr
  }, gs = (n) => typeof n == "bigint" || Number.isInteger(n);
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
  function Bl(n, e, t) {
    const { value: r } = n;
    if (gs(r)) {
      const i = r.toString(e);
      return r < 0 ? "-" + t + i.substr(1) : t + i;
    }
    return tr(n);
  }
  const B0 = {
    identify: gs,
    default: true,
    tag: "tag:yaml.org,2002:int",
    format: "BIN",
    test: /^[-+]?0b[0-1_]+$/,
    resolve: (n, e, t) => Mo(n, 2, 2, t),
    stringify: (n) => Bl(n, 2, "0b")
  }, $0 = {
    identify: gs,
    default: true,
    tag: "tag:yaml.org,2002:int",
    format: "OCT",
    test: /^[-+]?0[0-7_]+$/,
    resolve: (n, e, t) => Mo(n, 1, 8, t),
    stringify: (n) => Bl(n, 8, "0")
  }, W0 = {
    identify: gs,
    default: true,
    tag: "tag:yaml.org,2002:int",
    test: /^[-+]?[0-9][0-9_]*$/,
    resolve: (n, e, t) => Mo(n, 0, 10, t),
    stringify: tr
  }, z0 = {
    identify: gs,
    default: true,
    tag: "tag:yaml.org,2002:int",
    format: "HEX",
    test: /^[-+]?0x[0-9a-fA-F_]+$/,
    resolve: (n, e, t) => Mo(n, 2, 16, t),
    stringify: (n) => Bl(n, 16, "0x")
  };
  class bi extends zn {
    constructor(e) {
      super(e), this.tag = bi.tag;
    }
    add(e) {
      let t;
      Kt(e) ? t = e : e && typeof e == "object" && "key" in e && "value" in e && e.value === null ? t = new Tn(e.key, null) : t = new Tn(e, null), Xr(this.items, t.key) || this.items.push(t);
    }
    get(e, t) {
      const r = Xr(this.items, e);
      return !t && Kt(r) ? Bt(r.key) ? r.key.value : r.key : r;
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
      if (t && Symbol.iterator in Object(t)) for (let c of t) typeof i == "function" && (c = i.call(t, c, c)), o.items.push(Ll(c, null, r));
      return o;
    }
  }
  bi.tag = "tag:yaml.org,2002:set";
  const $l = {
    collection: "map",
    identify: (n) => n instanceof Set,
    nodeClass: bi,
    default: false,
    tag: "tag:yaml.org,2002:set",
    createNode: (n, e, t) => bi.from(n, e, t),
    resolve(n, e) {
      if (ps(n)) {
        if (n.hasAllNullValues(true)) return Object.assign(new bi(), n);
        e("Set items must all have null values");
      } else e("Expected a mapping for this tag");
      return n;
    }
  };
  function Wl(n, e) {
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
    resolve: (n, e, { intAsBigInt: t }) => Wl(n, t),
    stringify: Hd
  }, Yd = {
    identify: (n) => typeof n == "number",
    default: true,
    tag: "tag:yaml.org,2002:float",
    format: "TIME",
    test: /^[-+]?[0-9][0-9_]*(?::[0-5]?[0-9])+\.[0-9_]*$/,
    resolve: (n) => Wl(n, false),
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
        let y = Wl(b, false);
        Math.abs(y) < 30 && (y *= 60), f -= 6e4 * y;
      }
      return new Date(f);
    },
    stringify: ({ value: n }) => (n == null ? void 0 : n.toISOString().replace(/(T00:00:00)?\.000Z$/, "")) ?? ""
  }, Gc = [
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
    Nl,
    vr,
    Ul,
    Dl,
    $l,
    Vd,
    Yd,
    Co
  ], Kc = /* @__PURE__ */ new Map([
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
      Gc
    ],
    [
      "yaml-1.1",
      Gc
    ]
  ]), Jc = {
    binary: Nl,
    bool: Ol,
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
    omap: Ul,
    pairs: Dl,
    seq: Li,
    set: $l,
    timestamp: Co
  }, H0 = {
    "tag:yaml.org,2002:binary": Nl,
    "tag:yaml.org,2002:merge": vr,
    "tag:yaml.org,2002:omap": Ul,
    "tag:yaml.org,2002:pairs": Dl,
    "tag:yaml.org,2002:set": $l,
    "tag:yaml.org,2002:timestamp": Co
  };
  function pa(n, e, t) {
    const r = Kc.get(e);
    if (r && !n) return t && !r.includes(vr) ? r.concat(vr) : r.slice();
    let i = r;
    if (!i) if (Array.isArray(n)) i = [];
    else {
      const o = Array.from(Kc.keys()).filter((c) => c !== "yaml11").map((c) => JSON.stringify(c)).join(", ");
      throw new Error(`Unknown schema "${e}"; use one of ${o} or define customTags array`);
    }
    if (Array.isArray(n)) for (const o of n) i = i.concat(o);
    else typeof n == "function" && (i = n(i.slice()));
    return t && (i = i.concat(vr)), i.reduce((o, c) => {
      const d = typeof c == "string" ? Jc[c] : c;
      if (!d) {
        const h = JSON.stringify(c), f = Object.keys(Jc).map((b) => JSON.stringify(b)).join(", ");
        throw new Error(`Unknown custom tag ${h}; use one of ${f}`);
      }
      return o.includes(d) || o.push(d), o;
    }, []);
  }
  const V0 = (n, e) => n.key < e.key ? -1 : n.key > e.key ? 1 : 0;
  class zl {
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
      const e = Object.create(zl.prototype, Object.getOwnPropertyDescriptors(this));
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
      if (Gt(n.contents)) {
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
  class vs {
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
      const e = Object.create(vs.prototype, {
        [Vn]: {
          value: Za
        }
      });
      return e.commentBefore = this.commentBefore, e.comment = this.comment, e.errors = this.errors.slice(), e.warnings = this.warnings.slice(), e.options = Object.assign({}, this.options), this.directives && (e.directives = this.directives.clone()), e.schema = this.schema.clone(), e.contents = Gt(this.contents) ? this.contents.clone(e.schema) : this.contents, this.range && (e.range = this.range.slice()), e;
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
      return new Il(e.anchor);
    }
    createNode(e, t, r) {
      let i;
      if (typeof t == "function") e = t.call({
        "": e
      }, "", e), i = t;
      else if (Array.isArray(t)) {
        const T = (E) => typeof E == "number" || E instanceof String || E instanceof Number, M = t.filter(T).map(String);
        M.length > 0 && (t = t.concat(M)), i = t;
      } else r === void 0 && t && (r = t, t = void 0);
      const { aliasDuplicateObjects: o, anchorPrefix: c, flow: d, keepUndefined: h, onTagObj: f, tag: b } = r ?? {}, { onAnchor: y, setAnchors: g, sourceObjects: k } = w0(this, c || "a"), _ = {
        aliasDuplicateObjects: o ?? true,
        keepUndefined: h ?? false,
        onAnchor: y,
        onTagObj: f,
        replacer: i,
        schema: this.schema,
        sourceObjects: k
      }, v = as(e, b, _);
      return d && Xt(v) && (v.flow = true), g(), v;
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
      return Yi(e) ? !t && Bt(this.contents) ? this.contents.value : this.contents : Xt(this.contents) ? this.contents.getIn(e, t) : void 0;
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
      else if (r) this.schema = new zl(Object.assign(r, t));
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
  const Zc = (n, e) => (t) => {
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
    let h = false, f = d, b = d, y = "", g = "", k = false, _ = false, v = null, T = null, M = null, E = null, L = null, x = null, C = null;
    for (const $ of n) switch (_ && ($.type !== "space" && $.type !== "newline" && $.type !== "comma" && o($.offset, "MISSING_CHAR", "Tags and anchors must be separated from the next token by white space"), _ = false), v && (f && $.type !== "comment" && $.type !== "newline" && o(v, "TAB_AS_INDENT", "Tabs are not allowed as indentation"), v = null), $.type) {
      case "space":
        !e && (t !== "doc-start" || (r == null ? void 0 : r.type) !== "flow-collection") && $.source.includes("	") && (v = $), b = true;
        break;
      case "comment": {
        b || o($, "MISSING_CHAR", "Comments must be separated from other tokens by white space characters");
        const Z = $.source.substring(1) || " ";
        y ? y += g + Z : y = Z, g = "", f = false;
        break;
      }
      case "newline":
        f ? y ? y += $.source : (!x || t !== "seq-item-ind") && (h = true) : g += $.source, f = true, k = true, (T || M) && (E = $), b = true;
        break;
      case "anchor":
        T && o($, "MULTIPLE_ANCHORS", "A node can have at most one anchor"), $.source.endsWith(":") && o($.offset + $.source.length - 1, "BAD_ALIAS", "Anchor ending in : is ambiguous", true), T = $, C ?? (C = $.offset), f = false, b = false, _ = true;
        break;
      case "tag": {
        M && o($, "MULTIPLE_TAGS", "A node can have at most one tag"), M = $, C ?? (C = $.offset), f = false, b = false, _ = true;
        break;
      }
      case t:
        (T || M) && o($, "BAD_PROP_ORDER", `Anchors and tags must be after the ${$.source} indicator`), x && o($, "UNEXPECTED_TOKEN", `Unexpected ${$.source} in ${e ?? "collection"}`), x = $, f = t === "seq-item-ind" || t === "explicit-key-ind", b = false;
        break;
      case "comma":
        if (e) {
          L && o($, "UNEXPECTED_TOKEN", `Unexpected , in ${e}`), L = $, f = false, b = false;
          break;
        }
      default:
        o($, "UNEXPECTED_TOKEN", `Unexpected ${$.type} token`), f = false, b = false;
    }
    const D = n[n.length - 1], G = D ? D.offset + D.source.length : i;
    return _ && r && r.type !== "space" && r.type !== "newline" && r.type !== "comma" && (r.type !== "scalar" || r.source !== "") && o(r.offset, "MISSING_CHAR", "Tags and anchors must be separated from the next token by white space"), v && (f && v.indent <= c || (r == null ? void 0 : r.type) === "block-map" || (r == null ? void 0 : r.type) === "block-seq") && o(v, "TAB_AS_INDENT", "Tabs are not allowed as indentation"), {
      comma: L,
      found: x,
      spaceBefore: h,
      comment: y,
      hasNewline: k,
      anchor: T,
      tag: M,
      newlineAfterProp: E,
      end: G,
      start: C ?? G
    };
  }
  function ls(n) {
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
          if (ls(e.key) || ls(e.value)) return true;
        }
        return false;
      default:
        return true;
    }
  }
  function nl(n, e, t) {
    if ((e == null ? void 0 : e.type) === "flow-collection") {
      const r = e.end[0];
      r.indent === n && (r.source === "]" || r.source === "}") && ls(e) && t(r, "BAD_INDENT", "Flow end indicator should be more indented than parent", true);
    }
  }
  function jd(n, e, t) {
    const { uniqueKeys: r } = n.options;
    if (r === false) return false;
    const i = typeof r == "function" ? r : (o, c) => o === c || Bt(o) && Bt(c) && o.value === c.value;
    return e.some((o) => i(o.key, t));
  }
  const Qc = "All mapping items must start at the same column";
  function j0({ composeNode: n, composeEmptyNode: e }, t, r, i, o) {
    var _a2;
    const c = (o == null ? void 0 : o.nodeClass) ?? zn, d = new c(t.schema);
    t.atRoot && (t.atRoot = false);
    let h = r.offset, f = null;
    for (const b of r.items) {
      const { start: y, key: g, sep: k, value: _ } = b, v = Ei(y, {
        indicator: "explicit-key-ind",
        next: g ?? (k == null ? void 0 : k[0]),
        offset: h,
        onError: i,
        parentIndent: r.indent,
        startOnNewline: true
      }), T = !v.found;
      if (T) {
        if (g && (g.type === "block-seq" ? i(h, "BLOCK_AS_IMPLICIT_KEY", "A block sequence may not be used as an implicit map key") : "indent" in g && g.indent !== r.indent && i(h, "BAD_INDENT", Qc)), !v.anchor && !v.tag && !k) {
          f = v.end, v.comment && (d.comment ? d.comment += `
` + v.comment : d.comment = v.comment);
          continue;
        }
        (v.newlineAfterProp || ls(g)) && i(g ?? y[y.length - 1], "MULTILINE_IMPLICIT_KEY", "Implicit keys need to be on a single line");
      } else ((_a2 = v.found) == null ? void 0 : _a2.indent) !== r.indent && i(h, "BAD_INDENT", Qc);
      t.atKey = true;
      const M = v.end, E = g ? n(t, g, v, i) : e(t, M, y, null, v, i);
      t.schema.compat && nl(r.indent, g, i), t.atKey = false, jd(t, d.items, E) && i(M, "DUPLICATE_KEY", "Map keys must be unique");
      const L = Ei(k ?? [], {
        indicator: "map-value-ind",
        next: _,
        offset: E.range[2],
        onError: i,
        parentIndent: r.indent,
        startOnNewline: !g || g.type === "block-scalar"
      });
      if (h = L.end, L.found) {
        T && ((_ == null ? void 0 : _.type) === "block-map" && !L.hasNewline && i(h, "BLOCK_AS_IMPLICIT_KEY", "Nested mappings are not allowed in compact mappings"), t.options.strict && v.start < L.found.offset - 1024 && i(E.range, "KEY_OVER_1024_CHARS", "The : indicator must be at most 1024 chars after the start of an implicit block mapping key"));
        const x = _ ? n(t, _, L, i) : e(t, h, k, null, L, i);
        t.schema.compat && nl(r.indent, _, i), h = x.range[2];
        const C = new Tn(E, x);
        t.options.keepSourceTokens && (C.srcToken = b), d.items.push(C);
      } else {
        T && i(E.range, "MISSING_CHAR", "Implicit map keys need to be followed by map values"), L.comment && (E.comment ? E.comment += `
` + L.comment : E.comment = L.comment);
        const x = new Tn(E);
        t.options.keepSourceTokens && (x.srcToken = b), d.items.push(x);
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
    for (const { start: b, value: y } of r.items) {
      const g = Ei(b, {
        indicator: "seq-item-ind",
        next: y,
        offset: h,
        onError: i,
        parentIndent: r.indent,
        startOnNewline: true
      });
      if (!g.found) if (g.anchor || g.tag || y) (y == null ? void 0 : y.type) === "block-seq" ? i(g.end, "BAD_INDENT", "All sequence items must start at the same column") : i(h, "MISSING_CHAR", "Sequence item without - indicator");
      else {
        f = g.end, g.comment && (d.comment = g.comment);
        continue;
      }
      const k = y ? n(t, y, g, i) : e(t, g.end, b, null, g, i);
      t.schema.compat && nl(r.indent, y, i), h = k.range[2], d.items.push(k);
    }
    return d.range = [
      r.offset,
      h,
      f ?? h
    ], d;
  }
  function ys(n, e, t, r) {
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
    let y = r.offset + r.start.source.length;
    for (let T = 0; T < r.items.length; ++T) {
      const M = r.items[T], { start: E, key: L, sep: x, value: C } = M, D = Ei(E, {
        flow: d,
        indicator: "explicit-key-ind",
        next: L ?? (x == null ? void 0 : x[0]),
        offset: y,
        onError: i,
        parentIndent: r.indent,
        startOnNewline: false
      });
      if (!D.found) {
        if (!D.anchor && !D.tag && !x && !C) {
          T === 0 && D.comma ? i(D.comma, "UNEXPECTED_TOKEN", `Unexpected , in ${d}`) : T < r.items.length - 1 && i(D.start, "UNEXPECTED_TOKEN", `Unexpected empty item in ${d}`), D.comment && (f.comment ? f.comment += `
` + D.comment : f.comment = D.comment), y = D.end;
          continue;
        }
        !c && t.options.strict && ls(L) && i(L, "MULTILINE_IMPLICIT_KEY", "Implicit keys of flow sequence pairs need to be on a single line");
      }
      if (T === 0) D.comma && i(D.comma, "UNEXPECTED_TOKEN", `Unexpected , in ${d}`);
      else if (D.comma || i(D.start, "MISSING_CHAR", `Missing , between ${d} items`), D.comment) {
        let G = "";
        e: for (const $ of E) switch ($.type) {
          case "comma":
          case "space":
            break;
          case "comment":
            G = $.source.substring(1);
            break e;
          default:
            break e;
        }
        if (G) {
          let $ = f.items[f.items.length - 1];
          Kt($) && ($ = $.value ?? $.key), $.comment ? $.comment += `
` + G : $.comment = G, D.comment = D.comment.substring(G.length + 1);
        }
      }
      if (!c && !x && !D.found) {
        const G = C ? n(t, C, D, i) : e(t, D.end, x, null, D, i);
        f.items.push(G), y = G.range[2], ga(C) && i(G.range, "BLOCK_IN_FLOW", ma);
      } else {
        t.atKey = true;
        const G = D.end, $ = L ? n(t, L, D, i) : e(t, G, E, null, D, i);
        ga(L) && i($.range, "BLOCK_IN_FLOW", ma), t.atKey = false;
        const Z = Ei(x ?? [], {
          flow: d,
          indicator: "map-value-ind",
          next: C,
          offset: $.range[2],
          onError: i,
          parentIndent: r.indent,
          startOnNewline: false
        });
        if (Z.found) {
          if (!c && !D.found && t.options.strict) {
            if (x) for (const H of x) {
              if (H === Z.found) break;
              if (H.type === "newline") {
                i(H, "MULTILINE_IMPLICIT_KEY", "Implicit keys of flow sequence pairs need to be on a single line");
                break;
              }
            }
            D.start < Z.found.offset - 1024 && i(Z.found, "KEY_OVER_1024_CHARS", "The : indicator must be at most 1024 chars after the start of an implicit flow sequence key");
          }
        } else C && ("source" in C && ((_a2 = C.source) == null ? void 0 : _a2[0]) === ":" ? i(C, "MISSING_CHAR", `Missing space after : in ${d}`) : i(Z.start, "MISSING_CHAR", `Missing , or : between ${d} items`));
        const fe = C ? n(t, C, Z, i) : Z.found ? e(t, Z.end, x, null, Z, i) : null;
        fe ? ga(C) && i(fe.range, "BLOCK_IN_FLOW", ma) : Z.comment && ($.comment ? $.comment += `
` + Z.comment : $.comment = Z.comment);
        const ke = new Tn($, fe);
        if (t.options.keepSourceTokens && (ke.srcToken = M), c) {
          const H = f;
          jd(t, H.items, $) && i(G, "DUPLICATE_KEY", "Map keys must be unique"), H.items.push(ke);
        } else {
          const H = new zn(t.schema);
          H.flow = true, H.items.push(ke);
          const Q = (fe ?? $).range;
          H.range = [
            $.range[0],
            Q[1],
            Q[2]
          ], f.items.push(H);
        }
        y = fe ? fe.range[2] : Z.end;
      }
    }
    const g = c ? "}" : "]", [k, ..._] = r.end;
    let v = y;
    if ((k == null ? void 0 : k.source) === g) v = k.offset + k.source.length;
    else {
      const T = d[0].toUpperCase() + d.substring(1), M = b ? `${T} must end with a ${g}` : `${T} in block collection must be sufficiently indented and end with a ${g}`;
      i(y, b ? "MISSING_CHAR" : "BAD_INDENT", M), k && k.source.length !== 1 && _.unshift(k);
    }
    if (_.length > 0) {
      const T = ys(_, v, t.options.strict, i);
      T.comment && (f.comment ? f.comment += `
` + T.comment : f.comment = T.comment), f.range = [
        r.offset,
        v,
        T.offset
      ];
    } else f.range = [
      r.offset,
      v,
      v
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
      const { anchor: g, newlineAfterProp: k } = r, _ = g && o ? g.offset > o.offset ? g : o : g ?? o;
      _ && (!k || k.offset < _.offset) && i(_, "MISSING_CHAR", "Missing newline after block sequence props");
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
    const f = va(n, e, t, i, c, h), b = ((_a2 = h.resolve) == null ? void 0 : _a2.call(h, f, (g) => i(o, "TAG_RESOLVE_FAILED", g), e.options)) ?? f, y = Gt(b) ? b : new Ge(b);
    return y.range = f.range, y.tag = c, (h == null ? void 0 : h.format) && (y.format = h.format), y;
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
    const o = i.mode === ">" ? Ge.BLOCK_FOLDED : Ge.BLOCK_LITERAL, c = e.source ? Q0(e.source) : [];
    let d = c.length;
    for (let v = c.length - 1; v >= 0; --v) {
      const T = c[v][1];
      if (T === "" || T === "\r") d = v;
      else break;
    }
    if (d === 0) {
      const v = i.chomp === "+" && c.length > 0 ? `
`.repeat(Math.max(1, c.length - 1)) : "";
      let T = r + i.length;
      return e.source && (T += e.source.length), {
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
    let h = e.indent + i.indent, f = e.offset + i.length, b = 0;
    for (let v = 0; v < d; ++v) {
      const [T, M] = c[v];
      if (M === "" || M === "\r") i.indent === 0 && T.length > h && (h = T.length);
      else {
        T.length < h && t(f + T.length, "MISSING_CHAR", "Block scalars with more-indented leading empty lines must use an explicit indentation indicator"), i.indent === 0 && (h = T.length), b = v, h === 0 && !n.atRoot && t(f, "BAD_INDENT", "Block scalar values in collections must be indented");
        break;
      }
      f += T.length + M.length + 1;
    }
    for (let v = c.length - 1; v >= d; --v) c[v][0].length > h && (d = v + 1);
    let y = "", g = "", k = false;
    for (let v = 0; v < b; ++v) y += c[v][0].slice(h) + `
`;
    for (let v = b; v < d; ++v) {
      let [T, M] = c[v];
      f += T.length + M.length + 1;
      const E = M[M.length - 1] === "\r";
      if (E && (M = M.slice(0, -1)), M && T.length < h) {
        const x = `Block scalar lines must not be less indented than their ${i.indent ? "explicit indentation indicator" : "first line"}`;
        t(f - M.length - (E ? 2 : 1), "BAD_INDENT", x), T = "";
      }
      o === Ge.BLOCK_LITERAL ? (y += g + T.slice(h) + M, g = `
`) : T.length > h || M[0] === "	" ? (g === " " ? g = `
` : !k && g === `
` && (g = `

`), y += g + T.slice(h) + M, g = `
`, k = true) : M === "" ? g === `
` ? y += `
` : g = `
` : (y += g + M, g = " ", k = false);
    }
    switch (i.chomp) {
      case "-":
        break;
      case "+":
        for (let v = d; v < c.length; ++v) y += `
` + c[v][0].slice(h);
        y[y.length - 1] !== `
` && (y += `
`);
        break;
      default:
        y += `
`;
    }
    const _ = r + i.length + e.source.length;
    return {
      value: y,
      type: o,
      comment: i.comment,
      range: [
        r,
        _,
        _
      ]
    };
  }
  function Z0({ offset: n, props: e }, t, r) {
    if (e[0].type !== "block-scalar-header") return r(e[0], "IMPOSSIBLE", "Block scalar header not found"), null;
    const { source: i } = e[0], o = i[0];
    let c = 0, d = "", h = -1;
    for (let g = 1; g < i.length; ++g) {
      const k = i[g];
      if (!d && (k === "-" || k === "+")) d = k;
      else {
        const _ = Number(k);
        !c && _ ? c = _ : h === -1 && (h = n + g);
      }
    }
    h !== -1 && r(h, "UNEXPECTED_TOKEN", `Block scalar header includes extra characters: ${i}`);
    let f = false, b = "", y = i.length;
    for (let g = 1; g < e.length; ++g) {
      const k = e[g];
      switch (k.type) {
        case "space":
          f = true;
        case "newline":
          y += k.source.length;
          break;
        case "comment":
          t && !f && r(k, "MISSING_CHAR", "Comments must be separated from other tokens by white space characters"), y += k.source.length, b = k.source.substring(1);
          break;
        case "error":
          r(k, "UNEXPECTED_TOKEN", k.message), y += k.source.length;
          break;
        default: {
          const _ = `Unexpected token in block scalar header: ${k.type}`;
          r(k, "UNEXPECTED_TOKEN", _);
          const v = k.source;
          v && typeof v == "string" && (y += v.length);
        }
      }
    }
    return {
      mode: o,
      indent: c,
      chomp: d,
      comment: b,
      length: y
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
    const f = (g, k, _) => t(r + g, k, _);
    switch (i) {
      case "scalar":
        d = Ge.PLAIN, h = tw(o, f);
        break;
      case "single-quoted-scalar":
        d = Ge.QUOTE_SINGLE, h = nw(o, f);
        break;
      case "double-quoted-scalar":
        d = Ge.QUOTE_DOUBLE, h = rw(o, f);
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
    const b = r + o.length, y = ys(c, b, e, t);
    return {
      value: h,
      type: d,
      comment: y.comment,
      range: [
        r,
        b,
        y.offset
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
    const { value: i, type: o, comment: c, range: d } = e.type === "block-scalar" ? J0(n, e, r) : ew(e, n.options.strict, r), h = t ? n.directives.tagName(t.source, (y) => r(t, "TAG_RESOLVE_FAILED", y)) : null;
    let f;
    n.options.stringKeys && n.atKey ? f = n.schema[or] : h ? f = aw(n.schema, i, h, t, r) : e.type === "scalar" ? f = lw(n, i, e, r) : f = n.schema[or];
    let b;
    try {
      const y = f.resolve(i, (g) => r(t ?? e, "TAG_RESOLVE_FAILED", g), n.options);
      b = Bt(y) ? y : new Ge(y);
    } catch (y) {
      const g = y instanceof Error ? y.message : String(y);
      r(t ?? e, "TAG_RESOLVE_FAILED", g), b = new Ge(i);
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
    composeEmptyNode: Hl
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
        } catch (y) {
          const g = y instanceof Error ? y.message : String(y);
          r(e, "RESOURCE_EXHAUSTION", g);
        }
        break;
      default: {
        const y = e.type === "error" ? e.message : `Unsupported token (type: ${e.type})`;
        r(e, "UNEXPECTED_TOKEN", y), b = false;
      }
    }
    return f ?? (f = Hl(n, e.offset, void 0, null, t, r)), d && f.anchor === "" && r(d, "BAD_ALIAS", "Anchor cannot be an empty string"), i && n.options.stringKeys && (!Bt(f) || typeof f.value != "string" || f.tag && f.tag !== "tag:yaml.org,2002:str") && r(h ?? e, "NON_STRING_KEY", "With stringKeys, all keys must be strings"), o && (f.spaceBefore = true), c && (e.type === "scalar" && e.source === "" ? f.comment = c : f.commentBefore = c), n.options.keepSourceTokens && b && (f.srcToken = e), f;
  }
  function Hl(n, e, t, r, { spaceBefore: i, comment: o, anchor: c, tag: d, end: h }, f) {
    const b = {
      type: "scalar",
      offset: cw(e, t, r),
      indent: -1,
      source: ""
    }, y = Gd(n, b, d, f);
    return c && (y.anchor = c.source.substring(1), y.anchor === "" && f(c, "BAD_ALIAS", "Anchor cannot be an empty string")), i && (y.spaceBefore = true), o && (y.comment = o, y.range[2] = h), y;
  }
  function dw({ options: n }, { offset: e, source: t, end: r }, i) {
    const o = new Il(t.substring(1));
    o.source === "" && i(e, "BAD_ALIAS", "Alias cannot be an empty string"), o.source.endsWith(":") && i(e + t.length - 1, "BAD_ALIAS", "Alias ending in : is ambiguous", true);
    const c = e + t.length, d = ys(r, c, n.strict, i);
    return o.range = [
      e,
      c,
      d.offset
    ], d.comment && (o.comment = d.comment), o;
  }
  function fw(n, e, { offset: t, start: r, value: i, end: o }, c) {
    const d = Object.assign({
      _directives: e
    }, n), h = new vs(void 0, d), f = {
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
    b.found && (h.directives.docStart = true, i && (i.type === "block-map" || i.type === "block-seq") && !b.hasNewline && c(b.end, "MISSING_CHAR", "Block collection cannot start on same line with directives-end marker")), h.contents = i ? Kd(f, i, b, c) : Hl(f, b.end, r, null, b, c);
    const y = h.contents.range[2], g = ys(o, y, false, c);
    return g.comment && (h.comment = g.comment), h.range = [
      t,
      y,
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
  function eu(n) {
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
      const { comment: r, afterEmptyLine: i } = eu(this.prelude);
      if (r) {
        const o = e.contents;
        if (t) e.comment = e.comment ? `${e.comment}
${r}` : r;
        else if (i || e.directives.docStart || !o) e.commentBefore = r;
        else if (Xt(o) && !o.flow && o.items.length > 0) {
          let c = o.items[0];
          Kt(c) && (c = c.key);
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
        comment: eu(this.prelude).comment,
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
          const t = ys(e.end, e.offset + e.source.length, this.doc.options.strict, this.onError);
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
        }, this.options), i = new vs(void 0, r);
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
  const tu = new Set("0123456789ABCDEFabcdef"), mw = new Set("0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz-#;/?:@&=+$_.!~*'()"), $s = new Set(",[]{}"), gw = new Set(` ,[]{}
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
        if (Gn(o) || e && $s.has(o)) break;
        t = r;
      } else if (Gn(i)) {
        let o = this.buffer[r + 1];
        if (i === "\r" && (o === `
` ? (r += 1, i = `
`, o = this.buffer[r + 1]) : t = r), o === "#" || e && $s.has(o)) break;
        if (i === `
`) {
          const c = this.continueScalar(r + 1);
          if (c === -1) break;
          r = Math.max(r, c - 2);
        }
      } else {
        if (e && $s.has(i)) break;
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
          if (Gn(t) || e && $s.has(t)) return e ? this.flowKey && (this.flowKey = false) : this.indentNext = this.indentValue + 1, (yield* this.pushCount(1)) + (yield* this.pushSpaces(true)) + (yield* this.pushIndicators());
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
        else if (t === "%" && tu.has(this.buffer[e + 1]) && tu.has(this.buffer[e + 2])) t = this.buffer[e += 3];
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
  function nu(n) {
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
  function Ws(n) {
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
  function ru(n) {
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
        switch (t.type === "block-scalar" ? t.indent = "indent" in r ? r.indent : 0 : t.type === "flow-collection" && r.type === "document" && (t.indent = 0), t.type === "flow-collection" && ru(t), r.type) {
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
          i && !i.sep && !i.value && i.start.length > 0 && nu(i.start) === -1 && (t.indent === 0 || i.start.every((o) => o.type !== "comment" || o.indent < t.indent)) && (r.type === "document" ? r.end = i.start : r.items.push({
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
          nu(e.start) !== -1 ? (yield* this.pop(), yield* this.step()) : e.start.push(this.sourceToken);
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
        const t = Ws(this.peek(2)), r = li(t);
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
          const i = Ws(r), o = li(i);
          ru(e);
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
          const t = Ws(e), r = li(t);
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
          const t = Ws(e), r = li(t);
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
    return r && t && (c.errors.forEach(Zc(n, t)), c.warnings.forEach(Zc(n, t))), c;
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
    return hs(n) && !r ? n.toString(t) : new vs(n, r, t).toString(t);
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
    for (const [k, _] of n) {
      const v = t.encode(k), T = kw(_), M = new Uint8Array(30 + v.length), E = new DataView(M.buffer);
      E.setUint32(0, 67324752, true), E.setUint16(4, 20, true), E.setUint16(6, 2048, true), E.setUint16(8, 0, true), E.setUint16(10, r, true), E.setUint16(12, i, true), E.setUint32(14, T, true), E.setUint32(18, _.length, true), E.setUint32(22, _.length, true), E.setUint16(26, v.length, true), M.set(v, 30);
      const L = new Uint8Array(46 + v.length), x = new DataView(L.buffer);
      x.setUint32(0, 33639248, true), x.setUint16(4, 20, true), x.setUint16(6, 20, true), x.setUint16(8, 2048, true), x.setUint16(10, 0, true), x.setUint16(12, r, true), x.setUint16(14, i, true), x.setUint32(16, T, true), x.setUint32(20, _.length, true), x.setUint32(24, _.length, true), x.setUint16(28, v.length, true), x.setUint32(42, d, true), L.set(v, 46), o.push(M, _), c.push(L), d += M.length + _.length;
    }
    const h = c.reduce((k, _) => k + _.length, 0), f = new Uint8Array(22), b = new DataView(f.buffer);
    b.setUint32(0, 101010256, true), b.setUint16(8, n.length, true), b.setUint16(10, n.length, true), b.setUint32(12, h, true), b.setUint32(16, d, true);
    const y = new Uint8Array(d + h + f.length);
    let g = 0;
    for (const k of [
      ...o,
      ...c,
      f
    ]) y.set(k, g), g += k.length;
    return y;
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
      const h = e.getUint16(i + 10, true), f = e.getUint32(i + 20, true), b = e.getUint16(i + 28, true), y = e.getUint16(i + 30, true), g = e.getUint16(i + 32, true), k = e.getUint32(i + 42, true), _ = o.decode(n.subarray(i + 46, i + 46 + b)), v = k + 30 + e.getUint16(k + 26, true) + e.getUint16(k + 28, true), T = n.subarray(v, v + f);
      _.endsWith("/") || (h === 0 ? c.set(_, T.slice()) : h === 8 && c.set(_, await Ew(T))), i += 46 + b + y + g;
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
  const _a = (n) => `${n.trim().replace(/[^A-Za-z0-9]+/g, "-").replace(/^-|-$/g, "") || "city"}.micropolis.zip`, Zs = [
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
  ], Io = (n) => Zs.find((e) => e.id === n) ?? null;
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
  function iu(n) {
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
  const Kn = Rt({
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
  function su(n, e = crypto.randomUUID(), t) {
    var _a2;
    const r = V, i = (_a2 = r.simulator) == null ? void 0 : _a2.micropolis, o = r.mapCamera, c = {
      ...o ? {
        view: {
          panX: Sa(o.panX),
          panY: Sa(o.panY),
          zoom: Sa(o.zoom, 4)
        }
      } : {},
      tool: It.activeToolId,
      speed: r.speedId,
      paused: r.simPaused,
      tile_set: r.tileSet,
      overlay: Kn.id || void 0,
      panels: JSON.parse(iy()),
      tool_palette: {
        shown: qt.shown,
        width: qt.width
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
    const e = n.ui ?? {}, t = V.simulator;
    if (e.panels) try {
      sy(JSON.stringify(e.panels));
    } catch {
    }
    e.tool_palette && (e.tool_palette.shown !== qt.shown && qs(), ui(e.tool_palette.width ?? null)), typeof e.tile_set == "number" && t && (t.setTileSet(e.tile_set), Tu(e.tile_set)), e.overlay !== void 0 && ji(e.overlay ?? ""), e.tool && It.setActiveTool(e.tool), e.speed && Pi(e.speed).id === e.speed && Ut.dispatch(`sim.speed.${e.speed}`, {
      source: "panel"
    }), typeof e.paused == "boolean" && t && t.setPaused(e.paused), e.view && V.setMapCamera(e.view);
  }
  var Nw = ne('<li class="svelte-1m9rd6u"><button type="button" role="option" title="Click to see it; double-click to load it"><span class="city-name svelte-1m9rd6u"> </span> <span class="facts svelte-1m9rd6u"> </span></button></li>'), Dw = ne("<dt>Score</dt><dd> </dd>", 1), Uw = ne("<dt>Level</dt><dd> </dd>", 1), Bw = ne("<dt>Speed</dt><dd> </dd>", 1), $w = ne("<dt>Tile set</dt><dd> </dd>", 1), Ww = ne("<dt>Overlay</dt><dd> </dd>", 1), zw = ne("<dt>Messages</dt><dd> </dd>", 1), Hw = ne("<!> <!> <!> <!> <!> <!>", 1), Vw = ne('<div class="detail svelte-1m9rd6u"><dl class="rows"><dt>Saved</dt> <dd> </dd> <!></dl> <div class="buttons svelte-1m9rd6u"><button type="button" class="primary svelte-1m9rd6u">Load</button> <button type="button" class="svelte-1m9rd6u">Overwrite</button> <button type="button" class="svelte-1m9rd6u">Download</button> <button type="button" class="danger svelte-1m9rd6u">Delete</button></div></div>'), Yw = ne('<ul class="saved svelte-1m9rd6u" role="listbox" aria-label="Saved games"></ul> <!>', 1), qw = ne('<p class="none">No games saved yet.</p>'), jw = ne("<option> </option>"), Xw = ne("<option> </option>"), Gw = ne('<option>Load scenario or city\u2026</option><optgroup label="Scenarios"></optgroup><hr/><optgroup label="Cities"></optgroup>', 1), Kw = ne('<p class="note svelte-1m9rd6u" role="status"> </p>'), Jw = ne('<div data-panel-body="city"><section class="group"><h3 class="group-title">This city</h3> <div class="indent stack svelte-1m9rd6u"><label class="name-row svelte-1m9rd6u"><span>Name:</span> <input type="text" class="svelte-1m9rd6u"/></label> <div class="buttons svelte-1m9rd6u"><button type="button" class="primary svelte-1m9rd6u" title="Save the game in this browser, as a new saved game">Save in browser</button> <button type="button" title="The city as a standard .cty file, which any SimCity plays" class="svelte-1m9rd6u">Download City</button> <button type="button" title="The whole game as a zip: the city, the panels, the view and the rest, as you have it now" class="svelte-1m9rd6u">Download Game</button> <button type="button" class="svelte-1m9rd6u">Open file\u2026</button></div> <input type="file" accept=".cty,.mop,.zip,application/zip,application/octet-stream" hidden=""/></div></section> <section class="group"><h3 class="group-title">Saved in this browser</h3> <!></section> <section class="group"><h3 class="group-title">Start over</h3> <div class="indent stack svelte-1m9rd6u"><select aria-label="Load scenario or city" class="svelte-1m9rd6u"><!></select> <button type="button" class="svelte-1m9rd6u">New random city</button></div></section> <!></div>');
  function Zw(n, e) {
    kt(e, true);
    let t = q(Rt([])), r = q(""), i = q(null), o = q(null), c = q("");
    const d = () => V.attachedSimulator, h = oe(() => {
      var _a2;
      return (((_a2 = d()) == null ? void 0 : _a2.cityFileNames) ?? []).map((j) => {
        const ye = j.split("/").pop().replace(/\.cty$/, ""), X = ye.startsWith("scenario_"), We = ye.replace(/^scenario_/, "").replace(/_/g, " ").replace(/\b\w/g, (Ke) => Ke.toUpperCase());
        return {
          path: j,
          name: We,
          scenario: X
        };
      }).sort((j, ye) => Number(ye.scenario) - Number(j.scenario) || j.name.localeCompare(ye.name));
    }), f = oe(() => a(h).filter((j) => j.scenario)), b = oe(() => a(h).filter((j) => !j.scenario));
    async function y() {
      try {
        O(t, await c0(), true);
      } catch {
        O(i, "This browser will not keep cities.");
      }
    }
    Fr(() => {
      y(), O(r, V.cityName || "", true);
    });
    function g(j, ye) {
      const X = d();
      X && (ye && X.micropolis && X.micropolis.setCityName(ye), X.syncMapViews(), X.render(), V.syncFromEngine(), V.poke.bumpMap(), O(r, V.cityName || a(r), true), O(i, `Loaded ${j}.`));
    }
    let k = null;
    const _ = () => a(r).trim() || V.cityName || "My City";
    function v() {
      const j = _(), ye = su(j, k == null ? void 0 : k.id, k);
      return k = ye, ye;
    }
    function T(j, ye) {
      const X = new Set(a(t).filter((ct) => ct.id !== ye).map((ct) => ct.name.toLowerCase()));
      if (!X.has(j.toLowerCase())) return j;
      const We = j.replace(/\s+\d+$/, "");
      let Ke = 2;
      for (; X.has(`${We} ${Ke}`.toLowerCase()); ) Ke++;
      return `${We} ${Ke}`;
    }
    async function M(j) {
      const ye = d();
      if (!(ye == null ? void 0 : ye.micropolis) || !ye.micropolisengine) return;
      const X = ye.micropolis, We = j ? j.name : T(_()), Ke = {
        ...v(),
        name: We
      }, ct = await u0({
        ...j ? {
          id: j.id
        } : {},
        name: We,
        year: V.cityYear,
        month: V.cityMonth,
        population: Number(X.cityPop),
        funds: Number(X.totalFunds),
        bytes: wa(Ke, Xs(ye.micropolisengine, X))
      });
      O(i, j ? `Saved over ${We}.` : `Saved ${We} in this browser.`, true), await y(), await D(ct.id);
    }
    const E = () => M();
    let L = q(null), x = q(null);
    const C = oe(() => a(t).find((j) => j.id === a(L)) ?? null);
    async function D(j) {
      O(L, j, true), O(x, null);
      const ye = await fa(j);
      !ye || a(L) !== j || O(x, ye.game ? _i(ye.game) : (await ba(ye.bytes)).game, true);
    }
    async function G() {
      var _a2;
      if (!a(L)) return;
      const j = (_a2 = a(C)) == null ? void 0 : _a2.name;
      await d0(a(L)), O(L, null), O(x, null), await y(), O(i, `Deleted ${j}.`);
    }
    async function $(j) {
      const ye = d(), X = await fa(j);
      if (!(ye == null ? void 0 : ye.micropolis) || !ye.micropolisengine || !X) return;
      const We = await ba(X.bytes), Ke = We.game ?? (X.game ? _i(X.game) : null);
      if (!We.city || !Ja(ye.micropolisengine, ye.micropolis, We.city)) {
        O(i, `Could not load ${X.name}.`);
        return;
      }
      g(X.name, X.name), Z(Ke);
    }
    function Z(j) {
      k = j, j && Fw(j);
    }
    async function fe(j) {
      const ye = await fa(j);
      ye && (tf(ye.bytes) ? Ns(ye.bytes, _a(ye.name)) : Ns(wa(ye.game ? _i(ye.game) : su(ye.name), ye.bytes), _a(ye.name)));
    }
    function ke() {
      const j = d();
      !(j == null ? void 0 : j.micropolis) || !j.micropolisengine || Ns(Xs(j.micropolisengine, j.micropolis).slice(0, of), f0(_()));
    }
    function H() {
      const j = d();
      !(j == null ? void 0 : j.micropolis) || !j.micropolisengine || Ns(wa(v(), Xs(j.micropolisengine, j.micropolis)), _a(_()));
    }
    async function Q(j) {
      var _a2;
      const ye = d();
      if (!j || !(ye == null ? void 0 : ye.micropolis) || !ye.micropolisengine) return;
      let X;
      try {
        X = await ba(new Uint8Array(await j.arrayBuffer()));
      } catch {
        O(i, `${j.name} is not a city or a game.`);
        return;
      }
      const We = ((_a2 = X.game) == null ? void 0 : _a2.name) ?? j.name.replace(/(\.micropolis)?\.(zip|cty|mop)$/i, "").replace(/[_-]+/g, " ");
      if (!X.city || !Ja(ye.micropolisengine, ye.micropolis, X.city)) {
        O(i, `${j.name} is not a city or a game.`);
        return;
      }
      g(j.name, We), Z(X.game);
    }
    function se(j) {
      const ye = d();
      if (!(ye == null ? void 0 : ye.micropolis) || !j) return;
      const X = a(h).find((Ke) => Ke.path === j), We = X ? X.scenario ? `the ${X.name} scenario` : X.name : j;
      k = null, ye.micropolis.loadCity(j) ? g(We, X == null ? void 0 : X.name) : O(i, `Could not load ${j}.`), O(c, "");
    }
    async function ge() {
      k = null, await Ut.dispatch("city.generate-random", {
        source: "panel"
      }), g("a new random city");
    }
    var Te = Jw(), Se = I(Te), Me = R(I(Se), 2), Ee = I(Me), ve = R(I(Ee), 2);
    jt(ve), P(Ee);
    var le = R(Ee, 2), W = I(le), re = R(W, 2), _e = R(re, 2), xe = R(_e, 2);
    P(le);
    var K = R(le, 2);
    rn(K, (j) => O(o, j), () => a(o)), P(Me), P(Se);
    var Le = R(Se, 2), ue = R(I(Le), 2);
    {
      var He = (j) => {
        var ye = Yw(), X = ft(ye);
        ht(X, 21, () => a(t), (ct) => ct.id, (ct, it) => {
          var wt = Nw(), Y = I(wt);
          let be;
          var De = I(Y), Ve = I(De, true);
          P(De);
          var Qe = R(De, 2), ut = I(Qe);
          P(Qe), P(Y), P(wt), ce((dt, Pt, Vt) => {
            be = mt(Y, 1, "open svelte-1m9rd6u", null, be, {
              selected: a(L) === a(it).id
            }), pe(Y, "aria-selected", a(L) === a(it).id), ae(Ve, a(it).name), ae(ut, `${dt ?? ""} \xB7 pop. ${Pt ?? ""} \xB7 ${Vt ?? ""}`);
          }, [
            () => Pl(a(it).month, a(it).year),
            () => Qi(a(it).population),
            () => Ar(a(it).funds)
          ]), ie("click", Y, () => D(a(it).id)), ie("dblclick", Y, () => $(a(it).id)), z(ct, wt);
        }), P(X);
        var We = R(X, 2);
        {
          var Ke = (ct) => {
            var it = Vw(), wt = I(it), Y = R(I(wt), 2), be = I(Y, true);
            P(Y);
            var De = R(Y, 2);
            {
              var Ve = (Je) => {
                const st = oe(() => a(x));
                var sn = Hw(), un = ft(sn);
                {
                  var vn = (gt) => {
                    var Ae = Dw(), Wt = R(ft(Ae)), Zt = I(Wt, true);
                    P(Wt), ce((Qt) => ae(Zt, Qt), [
                      () => Qi(a(st).city.score)
                    ]), z(gt, Ae);
                  };
                  Ce(un, (gt) => {
                    a(st).city.score !== void 0 && gt(vn);
                  });
                }
                var et = R(un, 2);
                {
                  var dn = (gt) => {
                    var Ae = Uw(), Wt = R(ft(Ae)), Zt = I(Wt, true);
                    P(Wt), ce((Qt) => ae(Zt, Qt), [
                      () => {
                        var _a2;
                        return ((_a2 = co.find((Qt) => Qt.value === a(st).city.level)) == null ? void 0 : _a2.label) ?? a(st).city.level;
                      }
                    ]), z(gt, Ae);
                  };
                  Ce(et, (gt) => {
                    a(st).city.level !== void 0 && gt(dn);
                  });
                }
                var tn = R(et, 2);
                {
                  var fn = (gt) => {
                    var Ae = Bw(), Wt = R(ft(Ae)), Zt = I(Wt);
                    P(Wt), ce((Qt) => ae(Zt, `${Qt ?? ""}${a(st).ui.paused ? ", paused" : ""}`), [
                      () => Pi(a(st).ui.speed).label
                    ]), z(gt, Ae);
                  };
                  Ce(tn, (gt) => {
                    var _a2;
                    ((_a2 = a(st).ui) == null ? void 0 : _a2.speed) && gt(fn);
                  });
                }
                var _n = R(tn, 2);
                {
                  var hn = (gt) => {
                    var Ae = $w(), Wt = R(ft(Ae)), Zt = I(Wt, true);
                    P(Wt), ce(() => {
                      var _a2;
                      return ae(Zt, ((_a2 = Jn[a(st).ui.tile_set]) == null ? void 0 : _a2.label) ?? a(st).ui.tile_set);
                    }), z(gt, Ae);
                  };
                  Ce(_n, (gt) => {
                    var _a2;
                    ((_a2 = a(st).ui) == null ? void 0 : _a2.tile_set) !== void 0 && gt(hn);
                  });
                }
                var Ln = R(_n, 2);
                {
                  var On = (gt) => {
                    var Ae = Ww(), Wt = R(ft(Ae)), Zt = I(Wt, true);
                    P(Wt), ce((Qt) => ae(Zt, Qt), [
                      () => {
                        var _a2;
                        return ((_a2 = Io(a(st).ui.overlay)) == null ? void 0 : _a2.label) ?? a(st).ui.overlay;
                      }
                    ]), z(gt, Ae);
                  };
                  Ce(Ln, (gt) => {
                    var _a2;
                    ((_a2 = a(st).ui) == null ? void 0 : _a2.overlay) && gt(On);
                  });
                }
                var yr = R(Ln, 2);
                {
                  var Sn = (gt) => {
                    var Ae = zw(), Wt = R(ft(Ae)), Zt = I(Wt, true);
                    P(Wt), ce((Qt) => ae(Zt, Qt), [
                      () => Qi(a(st).messages.length)
                    ]), z(gt, Ae);
                  };
                  Ce(yr, (gt) => {
                    var _a2;
                    ((_a2 = a(st).messages) == null ? void 0 : _a2.length) && gt(Sn);
                  });
                }
                z(Je, sn);
              };
              Ce(De, (Je) => {
                a(x) && Je(Ve);
              });
            }
            P(wt);
            var Qe = R(wt, 2), ut = I(Qe), dt = R(ut, 2), Pt = R(dt, 2), Vt = R(Pt, 2);
            P(Qe), P(it), ce((Je) => {
              ae(be, Je), pe(dt, "title", `Save the game as it is now over ${a(C).name ?? ""}`);
            }, [
              () => new Date(a(C).savedAt).toLocaleString()
            ]), ie("click", ut, () => $(a(C).id)), ie("click", dt, () => M(a(C))), ie("click", Pt, () => fe(a(C).id)), ie("click", Vt, G), z(ct, it);
          };
          Ce(We, (ct) => {
            a(C) && ct(Ke);
          });
        }
        z(j, ye);
      }, te = (j) => {
        var ye = qw();
        z(j, ye);
      };
      Ce(ue, (j) => {
        a(t).length ? j(He) : j(te, -1);
      });
    }
    P(Le);
    var de = R(Le, 2), Oe = R(I(de), 2), Be = I(Oe);
    up(Be, () => {
      var j = I(Be), ye = Gw(), X = ft(ye);
      X.value = X.__value = "";
      var We = R(X);
      ht(We, 21, () => a(f), (ct) => ct.path, (ct, it) => {
        var wt = jw(), Y = I(wt, true);
        P(wt);
        var be = {};
        ce(() => {
          ae(Y, a(it).name), be !== (be = a(it).path) && (wt.value = (wt.__value = a(it).path) ?? "");
        }), z(ct, wt);
      }), P(We);
      var Ke = R(We, 2);
      ht(Ke, 21, () => a(b), (ct) => ct.path, (ct, it) => {
        var wt = Xw(), Y = I(wt, true);
        P(wt);
        var be = {};
        ce(() => {
          ae(Y, a(it).name), be !== (be = a(it).path) && (wt.value = (wt.__value = a(it).path) ?? "");
        }), z(ct, wt);
      }), P(Ke), z(j, ye);
    });
    var rt = R(Be, 2);
    P(Oe), P(de);
    var je = R(de, 2);
    {
      var Nt = (j) => {
        var ye = Kw(), X = I(ye, true);
        P(ye), ce(() => ae(X, a(i))), z(j, ye);
      };
      Ce(je, (j) => {
        a(i) && j(Nt);
      });
    }
    P(Te), ce(() => pe(ve, "placeholder", V.cityName || "My City")), dp(ve, () => a(r), (j) => O(r, j)), ie("click", W, E), ie("click", re, ke), ie("click", _e, H), ie("click", xe, () => {
      var _a2;
      return (_a2 = a(o)) == null ? void 0 : _a2.click();
    }), ie("change", K, (j) => {
      var _a2;
      return Q((_a2 = j.currentTarget.files) == null ? void 0 : _a2[0]);
    }), ie("change", Be, () => se(a(c))), lp(Be, () => a(c), (j) => O(c, j)), ie("click", rt, ge), z(n, Te), xt();
  }
  Jt([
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
  }, eb = (n) => Qw[n.index] ?? null, af = (n) => n.important || wp.has(n.index), tb = (n) => ku.has(n.index), zi = () => V.messageLog.filter(af), _r = Rt({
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
  var nb = ne('<button type="button" class="svelte-1dqtq2z"> </button>'), rb = ne('<div data-panel-body="disasters"><section class="group"><h3 class="group-title">Do not click!</h3> <div class="indent buttons svelte-1dqtq2z"></div></section> <label class="check svelte-1dqtq2z"><input type="checkbox"/> Disasters also happen on their own</label></div>');
  function ib(n, e) {
    kt(e, true);
    const t = oe(() => {
      var _a2;
      V.optionsRevision;
      const y = (_a2 = V.attachedSimulator) == null ? void 0 : _a2.micropolis;
      return y ? ju.disasters.get(y) : false;
    }), r = {
      monster: 21,
      tornado: 22
    };
    async function i(y) {
      var _a2;
      const g = await Ut.dispatch(`disaster.${y}`, {
        source: "panel"
      });
      if (g.handled !== false) {
        const k = V.messageX, _ = V.messageY;
        k >= 0 && _ >= 0 && V.panMapTo(k, _, true), xi("notice");
        return;
      }
      if ((_a2 = g.data) == null ? void 0 : _a2.busy) {
        Dm(), r[y] !== void 0 && Wn.show(r[y]) && xi("notice"), It.setLastToolFeedback(g.message ?? null);
        return;
      }
      g.message && (zu(), It.setLastToolFeedback(g.message));
    }
    async function o(y) {
      await Ut.dispatch("options.set", {
        source: "panel",
        args: {
          option: "disasters",
          on: y
        }
      }), V.bumpOptions();
    }
    var c = rb(), d = I(c), h = R(I(d), 2);
    ht(h, 21, () => Gu, (y) => y.id, (y, g) => {
      var k = nb(), _ = I(k, true);
      P(k), ce(() => ae(_, a(g).label)), ie("click", k, () => i(a(g).id)), z(y, k);
    }), P(h), P(d);
    var f = R(d, 2), b = I(f);
    jt(b), Cn(), P(f), P(c), ce(() => Nn(b, a(t))), ie("change", b, (y) => o(y.currentTarget.checked)), z(n, c), xt();
  }
  Jt([
    "click",
    "change"
  ]);
  var sb = ne('<label class="check svelte-1kbrrw1"><input type="checkbox"/> <span> </span></label>'), ob = ne("<option> </option>"), ab = ne('<label class="check svelte-1kbrrw1"><input type="radio" name="game-level"/> </label>'), lb = ne('<div data-panel-body="options"><section class="group"><h3 class="group-title">Options</h3> <div class="indent list svelte-1kbrrw1"></div></section> <section class="group"><h3 class="group-title">Tile set</h3> <div class="indent"><select aria-label="Tile set" class="svelte-1kbrrw1"></select> <span class="keys svelte-1kbrrw1"><kbd class="svelte-1kbrrw1">-</kbd> <kbd class="svelte-1kbrrw1">=</kbd></span></div></section> <section class="group"><h3 class="group-title">Game level</h3> <div class="indent levels svelte-1kbrrw1" role="radiogroup" aria-label="Game level"></div></section></div>');
  function cb(n, e) {
    kt(e, true);
    const t = oe(() => {
      var _a2;
      V.optionsRevision, V.gameLevel;
      const _ = (_a2 = V.attachedSimulator) == null ? void 0 : _a2.micropolis;
      return {
        on: Object.fromEntries(lo.map((v) => [
          v.id,
          _ ? v.get(_) : false
        ])),
        level: V.gameLevel
      };
    });
    async function r(_, v) {
      await Ut.dispatch("options.set", {
        source: "panel",
        args: {
          option: _,
          on: v
        }
      }), V.bumpOptions();
    }
    async function i(_) {
      await Ut.dispatch("options.level", {
        source: "panel",
        args: {
          level: _.toLowerCase()
        }
      }), V.syncFromEngine();
    }
    var o = lb(), c = I(o), d = R(I(c), 2);
    ht(d, 21, () => lo, (_) => _.id, (_, v) => {
      var T = sb(), M = I(T);
      jt(M);
      var E = R(M, 2), L = I(E, true);
      P(E), P(T), ce(() => {
        pe(T, "title", a(v).about), Nn(M, a(t).on[a(v).id]), ae(L, a(v).label);
      }), ie("change", M, (x) => r(a(v).id, x.currentTarget.checked)), z(_, T);
    }), P(d), P(c);
    var h = R(c, 2), f = R(I(h), 2), b = I(f);
    ht(b, 21, () => Jn, (_) => _.id, (_, v) => {
      var T = ob(), M = I(T, true);
      P(T);
      var E = {};
      ce(() => {
        ae(M, a(v).label), E !== (E = a(v).id) && (T.value = (T.__value = a(v).id) ?? "");
      }), z(_, T);
    }), P(b);
    var y;
    vo(b), Cn(2), P(f), P(h);
    var g = R(h, 2), k = R(I(g), 2);
    ht(k, 21, () => co, (_) => _.value, (_, v) => {
      var T = ab(), M = I(T);
      jt(M);
      var E = R(M);
      P(T), ce(() => {
        Nn(M, a(t).level === a(v).value), ae(E, ` ${a(v).label ?? ""}`);
      }), ie("change", M, () => i(a(v).label)), z(_, T);
    }), P(k), P(g), P(o), ce(() => {
      var _a2, _b2, _c2;
      y !== (y = (_a2 = Jn[V.tileSet]) == null ? void 0 : _a2.id) && (b.value = (b.__value = (_b2 = Jn[V.tileSet]) == null ? void 0 : _b2.id) ?? "", cs(b, (_c2 = Jn[V.tileSet]) == null ? void 0 : _c2.id));
    }), ie("change", b, (_) => void Ut.dispatch("tile-set.set", {
      source: "panel",
      args: {
        set: _.currentTarget.value
      }
    })), z(n, o), xt();
  }
  Jt([
    "change"
  ]);
  var ub = ne("<span> </span>"), db = ne('<div data-panel-body="speed"><section class="group"><h3 class="group-title">Speed</h3> <label class="indent speed svelte-pp38xc"><span class="name"> </span> <span class="rate svelte-pp38xc" title="Simulation steps a second"> </span> <kbd title="Its key" class="svelte-pp38xc"> </kbd> <input type="range" min="0" step="1" class="svelte-pp38xc"/> <span class="notches svelte-pp38xc" aria-hidden="true"></span></label></section> <label class="pause svelte-pp38xc"><input type="checkbox"/> Pause <kbd class="svelte-pp38xc">0</kbd></label></div>');
  function fb(n, e) {
    kt(e, true);
    const t = oe(() => Pi(V.speedId)), r = oe(() => Zn.indexOf(a(t))), i = (L) => {
      const x = Zn[L];
      x && x.id !== V.speedId && Ut.dispatch(`sim.speed.${x.id}`, {
        source: "panel"
      });
    }, o = () => void Ut.dispatch("sim.toggle-pause", {
      source: "panel"
    });
    var c = db(), d = I(c), h = R(I(d), 2), f = I(h), b = I(f, true);
    P(f);
    var y = R(f, 2), g = I(y);
    P(y);
    var k = R(y, 2), _ = I(k, true);
    P(k);
    var v = R(k, 2);
    jt(v);
    var T = R(v, 2);
    ht(T, 23, () => Zn, (L) => L.id, (L, x, C) => {
      var D = ub();
      let G;
      var $ = I(D, true);
      P(D), ce(() => {
        pe(D, "title", a(x).label), G = mt(D, 1, "svelte-pp38xc", null, G, {
          on: a(C) === a(r)
        }), ae($, a(x).key);
      }), z(L, D);
    }), P(T), P(h), P(d);
    var M = R(d, 2), E = I(M);
    jt(E), Cn(2), P(M), P(c), ce((L) => {
      ae(b, a(t).label), ae(g, `${L ?? ""} steps/s`), ae(_, a(t).key), pe(v, "max", Zn.length - 1), Or(v, a(r)), pe(v, "aria-valuetext", a(t).label), Nn(E, V.simPaused);
    }, [
      () => Math.round(_u(a(t)))
    ]), ie("input", v, (L) => i(Number(L.currentTarget.value))), ie("change", E, o), z(n, c), xt();
  }
  Jt([
    "input",
    "change"
  ]);
  const hb = [
    "Crime",
    "Pollution",
    "Housing costs",
    "Taxes",
    "Traffic",
    "Unemployment",
    "Fires"
  ], pb = [
    "Village",
    "Town",
    "City",
    "Capital",
    "Metropolis",
    "Megalopolis"
  ], mb = [
    "Easy",
    "Medium",
    "Hard"
  ], ou = (n) => (n == null ? void 0 : n.value) ?? Number(n);
  function gb() {
    var _a2;
    V.evaluationRevision, V.cityPop, V.cityScore;
    const n = ((_a2 = V.attachedSimulator) == null ? void 0 : _a2.micropolis) ?? null;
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
        name: hb[o] ?? `Problem ${o}`,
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
      cityClass: pb[ou(n.cityClass)] ?? "",
      gameLevel: mb[ou(n.gameLevel)] ?? "",
      score: n.cityScore,
      scoreChange: n.cityScoreDelta
    };
  }
  var vb = ne("<dt> </dt> <dd> </dd>", 1), yb = ne('<dl class="rows"></dl>'), wb = ne('<p class="none">No complaints yet.</p>'), bb = ne('<div data-panel-body="evaluation"><section class="group"><h3 class="group-title">Public opinion</h3> <p class="question indent">Is the mayor doing a good job?</p> <dl class="rows"><dt>Yes</dt> <dd> </dd> <dt>No</dt> <dd> </dd></dl></section> <section class="group"><h3 class="group-title">Worst problems</h3> <!></section> <section class="group"><h3 class="group-title">Statistics</h3> <dl class="rows"><dt>Population</dt> <dd> </dd> <dt>Net migration</dt> <dd> </dd> <dt>Assessed value</dt> <dd> </dd> <dt>Category</dt> <dd> </dd> <dt>Game level</dt> <dd> </dd></dl></section> <section class="group"><h3 class="group-title">Score</h3> <dl class="rows"><dt>Overall</dt> <dd> </dd> <dt>Annual change</dt> <dd> </dd></dl></section></div>');
  function _b(n, e) {
    kt(e, true);
    const t = oe(gb);
    var r = bb(), i = I(r), o = R(I(i), 4), c = R(I(o), 2), d = I(c);
    P(c);
    var h = R(c, 4), f = I(h);
    P(h), P(o), P(i);
    var b = R(i, 2), y = R(I(b), 2);
    {
      var g = (Me) => {
        var Ee = yb();
        ht(Ee, 21, () => a(t).problems, (ve) => ve.name, (ve, le) => {
          var W = vb(), re = ft(W), _e = I(re, true);
          P(re);
          var xe = R(re, 2), K = I(xe);
          P(xe), ce(() => {
            ae(_e, a(le).name), ae(K, `${a(le).percent ?? ""}%`);
          }), z(ve, W);
        }), P(Ee), z(Me, Ee);
      }, k = (Me) => {
        var Ee = wb();
        z(Me, Ee);
      };
      Ce(y, (Me) => {
        a(t).problems.length ? Me(g) : Me(k, -1);
      });
    }
    P(b);
    var _ = R(b, 2), v = R(I(_), 2), T = R(I(v), 2), M = I(T, true);
    P(T);
    var E = R(T, 4);
    let L;
    var x = I(E, true);
    P(E);
    var C = R(E, 4), D = I(C, true);
    P(C);
    var G = R(C, 4), $ = I(G, true);
    P(G);
    var Z = R(G, 4), fe = I(Z, true);
    P(Z), P(v), P(_);
    var ke = R(_, 2), H = R(I(ke), 2), Q = R(I(H), 2), se = I(Q, true);
    P(Q);
    var ge = R(Q, 4);
    let Te;
    var Se = I(ge, true);
    P(ge), P(H), P(ke), P(r), ce((Me, Ee, ve, le, W) => {
      ae(d, `${a(t).yes ?? ""}%`), ae(f, `${a(t).no ?? ""}%`), ae(M, Me), L = mt(E, 1, "", null, L, {
        positive: a(t).migration > 0,
        negative: a(t).migration < 0
      }), ae(x, Ee), ae(D, ve), ae($, a(t).cityClass), ae(fe, a(t).gameLevel), ae(se, le), Te = mt(ge, 1, "", null, Te, {
        positive: a(t).scoreChange > 0,
        negative: a(t).scoreChange < 0
      }), ae(Se, W);
    }, [
      () => Qi(a(t).population),
      () => qc(a(t).migration),
      () => Ar(a(t).assessedValue),
      () => Qi(a(t).score),
      () => qc(a(t).scoreChange)
    ]), z(n, r), xt();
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
  ], Sb = {
    ten: "10 years",
    "hundred-twenty": "120 years"
  }, kb = {
    ten: 0,
    "hundred-twenty": 1
  }, au = [
    "res",
    "com",
    "ind"
  ];
  function xb(n) {
    var _a2;
    V.historyRevision, V.cityTime;
    const e = ((_a2 = V.attachedSimulator) == null ? void 0 : _a2.micropolis) ?? null;
    if (!e) return [];
    const t = /* @__PURE__ */ new Map();
    for (const o of ol) {
      const c = e.getHistorySeries(o.type, kb[n]);
      t.set(o.id, c.slice().reverse());
    }
    const r = Math.max(...au.flatMap((o) => t.get(o))), i = r > 128 ? 128 / r : 1;
    return ol.map((o) => {
      const c = au.includes(o.id) ? i : 1;
      return {
        info: o,
        values: t.get(o.id).map((d) => Math.max(0, Math.min(255, d * c)) / 256)
      };
    });
  }
  var Tb = ne('<label class="svelte-13wj123"><input type="radio" name="graph-scale"/> </label>'), Eb = er('<line x1="0" stroke="#a0a0a0" stroke-width="0.5" vector-effect="non-scaling-stroke"></line>'), Ab = er('<polyline fill="none" stroke-width="2" vector-effect="non-scaling-stroke"></polyline>'), Pb = ne('<label class="key svelte-13wj123"><input type="checkbox"/> <span class="swatch svelte-13wj123"></span> </label>'), Mb = ne('<div class="graph svelte-13wj123" data-panel-body="graph"><div class="scales svelte-13wj123" role="radiogroup" aria-label="Time span"></div> <svg preserveAspectRatio="none" role="img" aria-label="City history graph" class="svelte-13wj123"><rect fill="#bfbfbf"></rect><!><!></svg> <div role="separator" aria-orientation="horizontal" aria-label="Make the graph taller or shorter" title="Drag to make the graph taller or shorter; double-click for its own height"></div> <div class="legend svelte-13wj123"></div></div>');
  function Cb(n, e) {
    kt(e, true);
    let t = q(false);
    function r(L) {
      if (L.button !== 0) return;
      const x = L.currentTarget, C = x.closest(".body");
      if (!C) return;
      L.preventDefault(), x.setPointerCapture(L.pointerId), O(t, true);
      const D = L.clientY, G = C.getBoundingClientRect().height, $ = (fe) => Ki("graph", G + (fe.clientY - D)), Z = () => {
        O(t, false), x.removeEventListener("pointermove", $), x.removeEventListener("pointerup", Z), x.removeEventListener("pointercancel", Z);
      };
      x.addEventListener("pointermove", $), x.addEventListener("pointerup", Z), x.addEventListener("pointercancel", Z);
    }
    let i = q("ten"), o = Rt({
      res: true,
      com: true,
      ind: true,
      money: true,
      crime: true,
      pollution: true
    });
    const c = oe(() => xb(a(i))), d = 240, h = 128;
    function f(L) {
      const x = L.length > 1 ? d / (L.length - 1) : d;
      return L.map((C, D) => `${(D * x).toFixed(1)},${(h - C * h).toFixed(1)}`).join(" ");
    }
    var b = Mb(), y = I(b);
    ht(y, 21, () => Object.entries(Sb), ([L, x]) => L, (L, x) => {
      var C = oe(() => Kh(a(x), 2));
      let D = () => a(C)[0], G = () => a(C)[1];
      var $ = Tb(), Z = I($);
      jt(Z);
      var fe = R(Z);
      P($), ce(() => {
        Or(Z, D()), Nn(Z, a(i) === D()), ae(fe, ` ${G() ?? ""}`);
      }), ie("change", Z, () => O(i, D(), true)), z(L, $);
    }), P(y);
    var g = R(y, 2);
    pe(g, "viewBox", "0 0 240 128");
    var k = I(g);
    pe(k, "width", d), pe(k, "height", h);
    var _ = R(k);
    ht(_, 16, () => [
      0.25,
      0.5,
      0.75
    ], (L) => L, (L, x) => {
      var C = Eb();
      pe(C, "x2", d), ce(() => {
        pe(C, "y1", h * x), pe(C, "y2", h * x);
      }), z(L, C);
    });
    var v = R(_);
    ht(v, 17, () => a(c), (L) => L.info.id, (L, x) => {
      var C = Rn(), D = ft(C);
      {
        var G = ($) => {
          var Z = Ab();
          ce((fe) => {
            pe(Z, "points", fe), pe(Z, "stroke", a(x).info.colour);
          }, [
            () => f(a(x).values)
          ]), z($, Z);
        };
        Ce(D, ($) => {
          o[a(x).info.id] && $(G);
        });
      }
      z(L, C);
    }), P(g);
    var T = R(g, 2);
    let M;
    var E = R(T, 2);
    ht(E, 21, () => ol, (L) => L.id, (L, x) => {
      var C = Pb(), D = I(C);
      jt(D);
      var G = R(D, 2);
      let $;
      var Z = R(G);
      P(C), ce(() => {
        Nn(D, o[a(x).id]), $ = At(G, "", $, {
          background: a(x).colour
        }), ae(Z, ` ${a(x).label ?? ""}`);
      }), ie("change", D, (fe) => o[a(x).id] = fe.currentTarget.checked), z(L, C);
    }), P(E), P(b), ce(() => M = mt(T, 1, "split svelte-13wj123", null, M, {
      active: a(t)
    })), ie("pointerdown", T, r), ie("dblclick", T, () => Ki("graph", null)), z(n, b), xt();
  }
  Jt([
    "change",
    "pointerdown",
    "dblclick"
  ]);
  var Ib = ne('<button type="button" class="text place svelte-61lacj" title="Go there"> </button>'), Rb = ne('<span class="text svelte-61lacj"> </span>'), Lb = ne('<li><span class="when svelte-61lacj"> </span> <!></li>'), Ob = ne('<ol class="svelte-61lacj"></ol>'), Fb = ne('<p class="none svelte-61lacj">No messages yet.</p>'), Nb = ne('<div class="messages svelte-61lacj" data-panel-body="messages"><!></div>');
  function Db(n, e) {
    kt(e, true);
    const t = oe(() => [
      ...V.messageLog
    ].reverse());
    var r = Nb(), i = I(r);
    {
      var o = (d) => {
        var h = Ob();
        ht(h, 23, () => a(t), (f, b) => a(t).length - b, (f, b) => {
          var y = Lb();
          let g;
          var k = I(y), _ = I(k, true);
          P(k);
          var v = R(k, 2);
          {
            var T = (E) => {
              var L = Ib(), x = I(L, true);
              P(L), ce((C) => ae(x, C), [
                () => rs(a(b).index)
              ]), ie("click", L, () => V.panMapTo(a(b).x, a(b).y, true)), z(E, L);
            }, M = (E) => {
              var L = Rb(), x = I(L, true);
              P(L), ce((C) => ae(x, C), [
                () => rs(a(b).index)
              ]), z(E, L);
            };
            Ce(v, (E) => {
              a(b).x >= 0 && a(b).y >= 0 ? E(T) : E(M, -1);
            });
          }
          P(y), ce((E) => {
            g = mt(y, 1, "svelte-61lacj", null, g, {
              important: a(b).important
            }), ae(_, E);
          }, [
            () => Pl(a(b).month, a(b).year)
          ]), z(f, y);
        }), P(h), z(d, h);
      }, c = (d) => {
        var h = Fb();
        z(d, h);
      };
      Ce(i, (d) => {
        a(t).length ? d(o) : d(c, -1);
      });
    }
    P(r), z(n, r), xt();
  }
  Jt([
    "click"
  ]);
  const Ub = "" + new URL("../assets/tilessm.CqZprp4v.png", import.meta.url).href;
  var Bb = ne("<option> </option>"), $b = ne('<span class="swatch svelte-6tafd5" title="Falling"></span>'), Wb = ne('<span class="swatch svelte-6tafd5" title="More of it, more of these pixels"></span> <!>', 1), zb = ne('<div data-panel-body="map" class="map-panel svelte-6tafd5"><label class="choose svelte-6tafd5"><span>Overlay:</span> <button type="button" class="pie-button svelte-6tafd5" title="Choose an overlay from a pie menu" aria-label="Choose an overlay from a pie menu">\u{1F967}</button> <select class="svelte-6tafd5"><option>None</option><!></select> <!></label> <div class="map svelte-6tafd5" role="img" aria-label="The whole city; press or drag to move the map there"><canvas></canvas> <canvas class="over svelte-6tafd5"></canvas></div></div> <!>', 1);
  function Hb(n, e) {
    kt(e, true);
    const t = Ji({
      count: 10,
      first: 0,
      clockwise: true,
      label: "Overlay"
    }, [
      ...Zs.slice(0, 5).map((Y) => ({
        label: Y.label,
        action: `overlay:${Y.id}`
      })),
      {
        label: "None",
        action: "overlay:"
      },
      ...Zs.slice(5).map((Y) => ({
        label: Y.label,
        action: `overlay:${Y.id}`
      }))
    ]);
    let r = q(null);
    yt(() => {
      if (a(r)) return El();
    });
    let i = q(true), o = "";
    function c(Y) {
      vl(Y), ji(typeof (Y == null ? void 0 : Y.action) == "string" ? Y.action.replace(/^overlay:/, "") : o);
    }
    function d(Y) {
      o = Kn.id, Y.preventDefault(), Y.currentTarget.setPointerCapture(Y.pointerId), O(i, true), O(r, {
        x: Y.clientX,
        y: Y.clientY
      }, true);
    }
    function h(Y) {
      if (Y.key !== "Enter" && Y.key !== " ") return;
      Y.preventDefault();
      const be = Y.currentTarget.getBoundingClientRect();
      o = Kn.id, O(i, false), O(r, {
        x: be.left + be.width / 2,
        y: be.top + be.height / 2
      }, true);
    }
    function f(Y, be) {
      O(r, null), yl(), typeof (be == null ? void 0 : be.action) == "string" && ji(be.action.replace(/^overlay:/, ""));
    }
    function b() {
      O(r, null), ji(o), wl();
    }
    const y = 3, g = 1023, k = 250, _ = 100;
    let v = q(null), T = q(null), M = q(null), E = q(120), L = q(100), x = q(Rt({
      left: 0,
      top: 0,
      width: 0,
      height: 0
    }));
    const C = oe(() => Io(Kn.id));
    let D = null, G = 0, $ = null;
    async function Z() {
      const Y = new Image();
      Y.src = Ub, await Y.decode();
      const be = document.createElement("canvas");
      be.width = Y.width, be.height = Y.height;
      const De = be.getContext("2d");
      De.drawImage(Y, 0, 0);
      const Ve = new Uint32Array(De.getImageData(0, 0, Y.width, Y.height).data.buffer);
      G = Math.floor(Y.height / y), D = new Uint32Array(G * y * y);
      for (let Qe = 0; Qe < G; Qe++) for (let ut = 0; ut < y; ut++) for (let dt = 0; dt < y; dt++) D[Qe * 9 + ut * y + dt] = Ve[(Qe * y + ut) * Y.width + dt];
    }
    function fe() {
      const Y = V.memory.mapU16, be = V.memory.bounds();
      if (!Y || !be || !D || !a(T)) return;
      (be.w !== a(E) || be.h !== a(L)) && (O(E, be.w, true), O(L, be.h, true));
      const De = a(E) * y, Ve = a(L) * y;
      (!$ || $.width !== De || $.height !== Ve) && ($ = new ImageData(De, Ve));
      const Qe = new Uint32Array($.data.buffer);
      for (let ut = 0; ut < a(E); ut++) for (let dt = 0; dt < a(L); dt++) {
        let Pt = Y[ut * a(L) + dt] & g;
        Pt >= G && (Pt = 0);
        const Vt = Pt * 9, Je = dt * y * De + ut * y;
        for (let st = 0; st < y; st++) for (let sn = 0; sn < y; sn++) Qe[Je + st * De + sn] = D[Vt + st * y + sn];
      }
      (a(T).width !== De || a(T).height !== Ve) && (a(T).width = De, a(T).height = Ve, ke()), a(T).getContext("2d").putImageData($, 0, 0);
    }
    function ke() {
      if (!a(v) || !a(T) || !a(M) || !a(T).width) return;
      const Y = a(v).getBoundingClientRect(), be = Math.min(Y.width / a(T).width, Y.height / a(T).height), De = a(T).width * be, Ve = a(T).height * be;
      O(x, {
        left: (Y.width - De) / 2,
        top: (Y.height - Ve) / 2,
        width: De,
        height: Ve
      }, true), O(Ee, be < 1);
      const Qe = window.devicePixelRatio || 1, ut = Math.max(1, Math.round(De * Qe)), dt = Math.max(1, Math.round(Ve * Qe));
      (a(M).width !== ut || a(M).height !== dt) && (a(M).width = ut, a(M).height = dt), Me();
    }
    let H = null, Q = null, se = null, ge = 2654435769;
    function Te() {
      return ge ^= ge << 13, ge ^= ge >>> 17, ge ^= ge << 5, (ge >>> 0) / 4294967296;
    }
    function Se() {
      var _a2;
      const Y = (_a2 = V.simulator) == null ? void 0 : _a2.micropolis;
      if (!a(C) || !(Y == null ? void 0 : Y.getDataMap)) {
        H = null;
        return;
      }
      const be = Y.getDataMap(a(C).which);
      (be == null ? void 0 : be.data) && (Q = {
        data: [],
        blockSize: be.blockSize,
        width: be.width,
        height: be.height
      }, H = Iw(a(C), be));
    }
    function Me() {
      if (!a(M) || !a(M).width) return;
      const Y = a(M).getContext("2d"), be = a(M).width, De = a(M).height;
      if (Y.clearRect(0, 0, be, De), a(C) && H && Q) {
        (!se || se.width !== be || se.height !== De) && (se = new ImageData(be, De));
        const Je = new Uint32Array(se.data.buffer);
        Je.fill(0);
        const st = iu(a(C).color), sn = iu(a(C).negative ?? a(C).color), un = Q.blockSize, vn = Q.height, et = a(E) / be, dn = a(L) / De;
        for (let tn = 0; tn < De; tn++) {
          const fn = Math.floor((tn + 0.5) * dn / un), _n = tn * be;
          for (let hn = 0; hn < be; hn++) {
            const Ln = Math.floor((hn + 0.5) * et / un), On = H[Ln * vn + fn];
            On !== 0 && Te() < Math.abs(On) * Rw && (Je[_n + hn] = On > 0 ? st : sn);
          }
        }
        Y.putImageData(se, 0, 0);
      }
      const Ve = V.mapView;
      if (Ve.w <= 0) return;
      const Qe = be / a(E), ut = De / a(L), dt = window.devicePixelRatio || 1, Pt = (Ve.x - Ve.w / 2) * Qe, Vt = (Ve.y - Ve.h / 2) * ut;
      Y.lineWidth = 2 * dt, Y.strokeStyle = "rgba(0, 0, 0, 0.7)", Y.strokeRect(Pt + dt, Vt + dt, Ve.w * Qe, Ve.h * ut), Y.lineWidth = 1.5 * dt, Y.strokeStyle = "#ffffff", Y.strokeRect(Pt, Vt, Ve.w * Qe, Ve.h * ut);
    }
    yt(() => {
      V.mapView, Me();
    }), yt(() => {
      V.mapRevision, fe(), Se();
    }), yt(() => {
      Kn.id, Se(), Me();
    });
    let Ee = q(false);
    yt(() => {
      const Y = V.quake;
      if (!(!Y.strength || !a(v))) return _l(a(v), Y.strength, Y.at);
    }), Fr(() => {
      const Y = new ResizeObserver(ke);
      a(v) && Y.observe(a(v));
      let be = 0, De = 0;
      return Z().then(() => {
        fe(), Se(), ke(), be = window.setInterval(() => {
          fe(), Se();
        }, k), De = window.setInterval(() => {
          a(C) && Me();
        }, _);
      }), () => {
        clearInterval(be), clearInterval(De), Y.disconnect();
      };
    });
    function ve(Y) {
      if (!a(v) || a(x).width <= 0) return null;
      const be = a(v).getBoundingClientRect(), De = (Y.clientX - be.left - a(x).left) / a(x).width * a(E), Ve = (Y.clientY - be.top - a(x).top) / a(x).height * a(L);
      return [
        Math.max(0, Math.min(a(E), De)),
        Math.max(0, Math.min(a(L), Ve))
      ];
    }
    function le(Y) {
      Y.preventDefault();
      const be = Math.exp(-Y.deltaY * (Y.deltaMode === 1 ? 0.05 : 15e-4)), De = Math.max(0.8, Math.min(1.25, be));
      Ut.dispatch(De > 1 ? "view.zoom-in" : "view.zoom-out", {
        source: "panel",
        args: {
          factor: De
        }
      });
    }
    let W = false;
    function re(Y) {
      const be = ve(Y);
      be && V.panMapTo(be[0], be[1]);
    }
    function _e(Y) {
      var _a2;
      Y.button === 0 && (W = true, (_a2 = a(v)) == null ? void 0 : _a2.setPointerCapture(Y.pointerId), re(Y));
    }
    function xe(Y) {
      W && re(Y);
    }
    function K(Y) {
      var _a2;
      W = false, (_a2 = a(v)) == null ? void 0 : _a2.releasePointerCapture(Y.pointerId);
    }
    var Le = zb(), ue = ft(Le), He = I(ue), te = R(I(He), 2), de = R(te, 2), Oe = I(de);
    Oe.value = Oe.__value = "";
    var Be = R(Oe);
    ht(Be, 17, () => Zs, (Y) => Y.id, (Y, be) => {
      var De = Bb(), Ve = I(De, true);
      P(De);
      var Qe = {};
      ce(() => {
        ae(Ve, a(be).label), Qe !== (Qe = a(be).id) && (De.value = (De.__value = a(be).id) ?? "");
      }), z(Y, De);
    }), P(de);
    var rt;
    vo(de);
    var je = R(de, 2);
    {
      var Nt = (Y) => {
        var be = Wb(), De = ft(be);
        let Ve;
        var Qe = R(De, 2);
        {
          var ut = (dt) => {
            var Pt = $b();
            let Vt;
            ce(() => Vt = At(Pt, "", Vt, {
              background: a(C).negative
            })), z(dt, Pt);
          };
          Ce(Qe, (dt) => {
            a(C).negative && dt(ut);
          });
        }
        ce(() => Ve = At(De, "", Ve, {
          background: a(C).color
        })), z(Y, be);
      };
      Ce(je, (Y) => {
        a(C) && Y(Nt);
      });
    }
    P(He);
    var j = R(He, 2);
    let ye;
    var X = I(j);
    let We;
    rn(X, (Y) => O(T, Y), () => a(T));
    var Ke = R(X, 2);
    let ct;
    rn(Ke, (Y) => O(M, Y), () => a(M)), P(j), rn(j, (Y) => O(v, Y), () => a(v)), P(ue);
    var it = R(ue, 2);
    {
      var wt = (Y) => {
        {
          let be = oe(() => Al && a(i));
          Tl(Y, {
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
            onhighlight: (De, Ve) => c(Ve)
          });
        }
      };
      Ce(it, (Y) => {
        a(r) && Y(wt);
      });
    }
    ce(() => {
      rt !== (rt = Kn.id) && (de.value = (de.__value = Kn.id) ?? "", cs(de, Kn.id)), ye = At(j, "", ye, {
        "aspect-ratio": `${a(E) ?? ""} / ${a(L) ?? ""}`
      }), We = mt(X, 1, "city svelte-6tafd5", null, We, {
        shrunk: a(Ee)
      }), ct = At(Ke, "", ct, {
        left: `${a(x).left ?? ""}px`,
        top: `${a(x).top ?? ""}px`,
        width: `${a(x).width ?? ""}px`,
        height: `${a(x).height ?? ""}px`
      });
    }), ie("pointerdown", te, d), ie("contextmenu", te, (Y) => Y.preventDefault()), ie("keydown", te, h), ie("change", de, (Y) => ji(Y.currentTarget.value)), ie("pointerdown", j, _e), ie("pointermove", j, xe), ie("pointerup", j, K), bn("pointercancel", j, K), bn("wheel", j, le), z(n, Le), xt();
  }
  Jt([
    "pointerdown",
    "contextmenu",
    "keydown",
    "change",
    "pointermove",
    "pointerup"
  ]);
  var Vb = ne('<div class="sprite-smoke svelte-1mg280h"></div>'), Yb = ne('<div class="sprite-sheet svelte-1mg280h"></div>');
  function lf(n, e) {
    kt(e, true);
    const t = oe(() => uv(e.viewport, e.instance)), r = oe(() => bo(e.instance.packId, e.instance.manifestId)), i = oe(() => {
      var _a2, _b2;
      return ((_a2 = a(r)) == null ? void 0 : _a2.frames.find((f) => f.index === e.instance.frame)) ?? ((_b2 = a(r)) == null ? void 0 : _b2.frames[0]);
    }), o = oe(() => e.instance.manifestId === bl);
    var c = Rn(), d = ft(c);
    {
      var h = (f) => {
        var b = Rn(), y = ft(b);
        {
          var g = (_) => {
            var v = Vb();
            let T;
            ce(() => T = At(v, "", T, {
              left: `${a(t).bounds.x + a(t).bounds.w * 0.25}px`,
              top: `${a(t).bounds.y + a(t).bounds.h * 0.25}px`,
              width: `${a(t).bounds.w * 0.5}px`,
              height: `${a(t).bounds.h * 0.5}px`,
              "background-color": e.instance.tint ?? "#ffffff",
              opacity: e.instance.opacity ?? 0.7,
              "z-index": e.instance.zIndex ?? 50
            })), z(_, v);
          }, k = (_) => {
            var v = Yb();
            let T;
            ce(() => {
              var _a2, _b2;
              return T = At(v, "", T, {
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
            }), z(_, v);
          };
          Ce(y, (_) => {
            a(o) ? _(g) : _(k, -1);
          });
        }
        z(f, b);
      };
      Ce(d, (f) => {
        a(t) && a(r) && f(h);
      });
    }
    z(n, c), xt();
  }
  var qb = ne('<div class="head svelte-1qhr7s7"><button type="button" class="step svelte-1qhr7s7" title="Earlier notice">\u2039</button> <span class="count svelte-1qhr7s7"> </span> <button type="button" class="step svelte-1qhr7s7" title="Later notice">\u203A</button> <span class="when svelte-1qhr7s7"> </span></div> <p class="text svelte-1qhr7s7"> </p>', 1), jb = ne('<p class="none">No notices yet. Disasters and other news show here, with a view of the place.</p>'), Xb = ne('<div class="sprites svelte-1qhr7s7" aria-hidden="true"></div>'), Gb = ne('<span class="follow svelte-1qhr7s7"> </span>'), Kb = ne('<div data-panel-body="notice" class="notice svelte-1qhr7s7"><!> <div><canvas aria-label="A live view of the place; press to take the map there" class="svelte-1qhr7s7"></canvas> <!> <!></div></div>');
  function Jb(n, e) {
    kt(e, true);
    const t = 16, r = 0, i = {
      23: r,
      42: 9,
      20: 18,
      21: 30,
      22: 30,
      41: 30
    }, o = 24, c = oe(() => Wn.current), d = oe(() => Wn.list.length), h = oe(() => Wn.index), f = oe(() => a(c) !== null && a(c).x >= 0 && a(c).y >= 0), b = oe(() => a(c) ? eb(a(c)) : null), y = oe(() => a(b) === Si.monster ? "the monster" : a(b) === Si.tornado ? "the tornado" : a(b) === Si.helicopter ? "the helicopter" : null);
    let g = q(null), k = q(null), _ = null, v = o, T = q(false);
    yt(() => {
      const W = a(c) ? i[a(c).index] ?? o : o;
      O(T, W === r), a(T) || (v = W), D(), G();
    });
    let M = {
      x: 0,
      y: 0
    }, E = q(false), L = q(null);
    const x = oe(() => a(L) ? is() : []);
    function C() {
      if (a(b) === null) return null;
      const W = is().find((K) => K.id.startsWith(`engine-${a(b)}-`));
      if (!W) return null;
      const re = bo(W.packId, W.manifestId), _e = (re == null ? void 0 : re.frameWidth) ?? 0, xe = (re == null ? void 0 : re.frameHeight) ?? 0;
      return [
        (W.worldX - (W.xHot ?? 0) + _e / 2) / t,
        (W.worldY - (W.yHot ?? 0) + xe / 2) / t
      ];
    }
    function D() {
      var _a2;
      if (!_ || !a(k)) return;
      const W = a(k).getBoundingClientRect();
      if (W.width <= 0 || W.height <= 0) return;
      const re = window.devicePixelRatio || 1;
      if (a(T)) {
        const K = (_a2 = V.simulator) == null ? void 0 : _a2.micropolisengine, Le = (K == null ? void 0 : K.WORLD_W) ?? 120, ue = (K == null ? void 0 : K.WORLD_H) ?? 100;
        v = Math.min(W.width / Le, W.height / ue);
      }
      const _e = Math.round(W.width * re), xe = Math.round(W.height * re);
      (a(k).width !== _e || a(k).height !== xe) && (a(k).width = _e, a(k).height = xe), _.setScreenSize(W.width, W.height, re, false), _.zoomTo(v * re / (_.atlasTileWidth * 4)), Tr(_, false);
    }
    function G() {
      const W = V.simulator;
      if (!_ || !W || !a(f) || !a(c) || !W.syncMapViews()) return;
      _.mapData = W.mapData, _.mopData = W.mopData;
      const re = C();
      O(E, re !== null);
      const _e = W.micropolisengine;
      M = re ? {
        x: re[0],
        y: re[1]
      } : a(T) && _e ? {
        x: _e.WORLD_W / 2,
        y: _e.WORLD_H / 2
      } : {
        x: a(c).x + 0.5,
        y: a(c).y + 0.5
      }, _.panTo(M.x, M.y), _.render();
      const xe = a(k).getBoundingClientRect(), K = v / t, Le = M.x * t, ue = M.y * t;
      O(L, {
        zoom: K,
        tileWidth: 1,
        tileHeight: 1,
        worldPixelToScreen: ([He, te]) => [
          (He - Le) * K + xe.width / 2,
          (te - ue) * K + xe.height / 2
        ]
      }, true);
    }
    let $ = Wn.list.length;
    yt(() => {
      const W = Wn.list;
      W.length > $ && W.slice($).some(tb) ? Wn.newest() : W.length > $ && Wn.following && Wn.hold($ - 1), $ = W.length;
    }), yt(() => {
      const W = V.quake;
      if (!(!W.strength || !a(g))) return _l(a(g), W.strength, W.at);
    }), Fr(() => {
      let W = 0, re = 0, _e = false;
      const xe = new ResizeObserver(() => {
        D(), G();
      });
      a(g) && xe.observe(a(g));
      let K = false;
      async function Le() {
        const He = V.simulator, te = He == null ? void 0 : He.micropolisengine;
        if (!a(k) || !He || !te || !He.syncMapViews()) return;
        K = true;
        const de = Ru(a(k), {
          prefer: [
            "canvas"
          ]
        });
        de && (await de.renderer.initialize(a(k), de.context, He.mapData, He.mopData, te.WORLD_W, te.WORLD_H, t, t, [
          Ku
        ]), !_e && (_ = de.renderer, D()));
      }
      const ue = (He) => {
        !_ && !K && Le(), _ && He - re > 50 && (re = He, G()), W = requestAnimationFrame(ue);
      };
      return W = requestAnimationFrame(ue), () => {
        _e = true, cancelAnimationFrame(W), xe.disconnect();
      };
    });
    function Z() {
      V.panMapTo(M.x, M.y, true);
    }
    function fe(W) {
      W.preventDefault(), O(T, false), v = Math.max(2, Math.min(64, v * (W.deltaY > 0 ? 0.9 : 1.1))), D(), G();
    }
    var ke = Kb(), H = I(ke);
    {
      var Q = (W) => {
        var re = qb(), _e = ft(re), xe = I(_e), K = R(xe, 2), Le = I(K);
        P(K);
        var ue = R(K, 2), He = R(ue, 2), te = I(He, true);
        P(He), P(_e);
        var de = R(_e, 2), Oe = I(de, true);
        P(de), ce((Be, rt) => {
          xe.disabled = a(h) <= 0, ae(Le, `${a(h) + 1} of ${a(d) ?? ""}`), ue.disabled = a(h) >= a(d) - 1, ae(te, Be), ae(Oe, rt);
        }, [
          () => Pl(a(c).month, a(c).year),
          () => rs(a(c).index)
        ]), ie("click", xe, () => Wn.previous()), ie("click", ue, () => Wn.next()), z(W, re);
      }, se = (W) => {
        var re = jb();
        z(W, re);
      };
      Ce(H, (W) => {
        a(c) ? W(Q) : W(se, -1);
      });
    }
    var ge = R(H, 2);
    let Te;
    var Se = I(ge);
    rn(Se, (W) => O(k, W), () => a(k));
    var Me = R(Se, 2);
    {
      var Ee = (W) => {
        var re = Xb();
        ht(re, 21, () => a(x), (_e) => _e.id, (_e, xe) => {
          lf(_e, {
            get instance() {
              return a(xe);
            },
            get viewport() {
              return a(L);
            }
          });
        }), P(re), z(W, re);
      };
      Ce(Me, (W) => {
        a(L) && W(Ee);
      });
    }
    var ve = R(Me, 2);
    {
      var le = (W) => {
        var re = Gb(), _e = I(re, true);
        P(re), ce((xe) => ae(_e, xe), [
          () => a(E) ? `Following ${a(y)}` : `${a(y)[0].toUpperCase()}${a(y).slice(1)} is gone`
        ]), z(W, re);
      };
      Ce(ve, (W) => {
        a(y) && W(le);
      });
    }
    P(ge), rn(ge, (W) => O(g, W), () => a(g)), P(ke), ce(() => Te = mt(ge, 1, "view svelte-1qhr7s7", null, Te, {
      hidden: !a(f)
    })), ie("pointerdown", Se, Z), bn("wheel", Se, fe), z(n, ke), xt();
  }
  Jt([
    "click",
    "pointerdown"
  ]);
  var Zb = ne("<option> </option>"), Qb = ne('<select class="voice svelte-gb7ov"><option> </option><!></select>');
  function e1(n, e) {
    kt(e, true);
    let t = Et(e, "sample", 3, ""), r = Et(e, "yours", 3, false);
    Fr(Nr);
    function i(h) {
      r() ? mm(h) : fm(h), speechSynthesis.cancel();
      const f = t() || (r() ? "This is how you will sound." : "This is how the Machine Room will sound.");
      speechSynthesis.speak(r() ? vm(f) : ss(f));
    }
    var o = Rn(), c = ft(o);
    {
      var d = (h) => {
        var f = Qb(), b = I(f), y = I(b);
        P(b), b.value = b.__value = "";
        var g = R(b);
        ht(g, 17, () => St.voices, (_) => _.voiceURI, (_, v) => {
          var T = Zb(), M = I(T);
          P(T);
          var E = {};
          ce(() => {
            ae(M, `${a(v).name ?? ""}${a(v).localService ? "" : " (online)"}`), E !== (E = a(v).name) && (T.value = (T.__value = a(v).name) ?? "");
          }), z(_, T);
        }), P(f);
        var k;
        vo(f), ce((_) => {
          pe(f, "aria-label", r() ? "Your voice" : "Voice"), pe(f, "title", r() ? "The voice that says what you type, when the machine reads aloud" : "The voice the Machine Room speaks with, on every page"), ae(y, `Default (${_ ?? ""})`), k !== (k = r() ? St.you : St.name) && (f.value = (f.__value = r() ? St.you : St.name) ?? "", cs(f, r() ? St.you : St.name));
        }, [
          () => r() ? pm() : hm()
        ]), ie("change", f, (_) => i(_.currentTarget.value)), z(h, f);
      };
      Ce(c, (h) => {
        St.voices.length && h(d);
      });
    }
    z(n, o), xt();
  }
  Jt([
    "change"
  ]);
  var t1 = ne('<label class="svelte-1vahjyp"> <input type="range" class="svelte-1vahjyp"/> <output class="svelte-1vahjyp"> </output></label>'), n1 = ne('<span class="tone svelte-1vahjyp" role="group" aria-label="Volume, speed and pitch"></span>');
  function r1(n, e) {
    kt(e, false), Fr(Nr);
    const t = Object.keys(Gr);
    function r() {
      const o = speechSynthesis.speaking || speechSynthesis.pending;
      o && speechSynthesis.cancel();
      const c = () => speechSynthesis.speak(ss("This is how the Machine Room will sound."));
      o ? setTimeout(c, 30) : c();
    }
    bu();
    var i = n1();
    ht(i, 5, () => t, (o) => o, (o, c) => {
      const d = Jh(() => Gr[a(c)]);
      var h = t1(), f = I(h), b = R(f);
      jt(b);
      var y = R(b, 2), g = I(y, true);
      P(y), P(h), ce((k) => {
        pe(h, "title", `${a(d).label ?? ""} of every voice, ${a(d).min ?? ""} to ${a(d).max ?? ""}; ${a(d).normal ?? ""} is normal. Double-click to set it back.`), ae(f, `${a(d).label ?? ""} `), pe(b, "min", a(d).min), pe(b, "max", a(d).max), pe(b, "step", a(d).step), Or(b, St[a(c)]), ae(g, k);
      }, [
        () => St[a(c)].toFixed(2)
      ]), ie("input", b, (k) => kc(a(c), Number(k.currentTarget.value))), ie("change", b, r), ie("dblclick", b, () => {
        kc(a(c), a(d).normal), r();
      }), z(o, h);
    }), P(i), z(n, i), xt();
  }
  Jt([
    "input",
    "change",
    "dblclick"
  ]);
  var i1 = ne('<span class="status svelte-2nsgm5"> </span>'), s1 = ne(`<div class="sound-settings" data-part="sound-settings" data-panel-body="sound" role="group" aria-label="Sound and speech"><section class="group"><h3 class="group-title">Effects</h3> <div class="indent stack svelte-2nsgm5"><label class="check svelte-2nsgm5"><input type="checkbox"/> Play sound effects</label> <label title="Polite Canadian sorrow: off, a refusal is a quiet boop instead"><input type="checkbox"/> Say "Sorry" when a tool can't</label> <label><span>Volume:</span> <input type="range" min="0" max="1" step="0.05" class="svelte-2nsgm5"/></label></div></section> <section class="group"><h3 class="group-title">Speech</h3> <div class="indent stack svelte-2nsgm5"><label class="check svelte-2nsgm5"><input type="checkbox"/> Speak names of tools and pie items</label> <label><span>Disabled items:</span> <input type="range" min="0" max="1" step="0.05" title="How loud the names of items you cannot choose are" class="svelte-2nsgm5"/></label> <fieldset class="source svelte-2nsgm5"><legend class="svelte-2nsgm5">Spoken with:</legend> <label class="check indent svelte-2nsgm5"><input type="radio" name="speech-source" value="custom"/> Recordings, else the synthesizer</label> <label class="check indent svelte-2nsgm5"><input type="radio" name="speech-source" value="synth"/> The synthesizer only</label></fieldset> <div class="try indent svelte-2nsgm5"><button type="button">Try it</button> <!></div></div></section> <section class="group"><h3 class="group-title">Voice</h3> <div class="indent stack voice svelte-2nsgm5"><!> <!></div></section></div>`);
  function o1(n, e) {
    kt(e, false), bu();
    var t = s1(), r = I(t), i = R(I(r), 2), o = I(i), c = I(o);
    jt(c), Cn(), P(o);
    var d = R(o, 2);
    let h;
    var f = I(d);
    jt(f), Cn(), P(d);
    var b = R(d, 2);
    let y;
    var g = R(I(b), 2);
    jt(g), P(b), P(i), P(r);
    var k = R(r, 2), _ = R(I(k), 2), v = I(_), T = I(v);
    jt(T), Cn(), P(v);
    var M = R(v, 2);
    let E;
    var L = R(I(M), 2);
    jt(L), P(M);
    var x = R(M, 2), C = R(I(x), 2), D = I(C);
    jt(D), Cn(), P(C);
    var G = R(C, 2), $ = I(G);
    jt($), Cn(), P(G), P(x);
    var Z = R(x, 2), fe = I(Z), ke = R(fe, 2);
    {
      var H = (Se) => {
        var Me = i1(), Ee = I(Me, true);
        P(Me), ce(() => ae(Ee, ir.last)), z(Se, Me);
      };
      Ce(ke, (Se) => {
        ir.last && Se(H);
      });
    }
    P(Z), P(_), P(k);
    var Q = R(k, 2), se = R(I(Q), 2), ge = I(se);
    e1(ge, {
      sample: "Residential"
    });
    var Te = R(ge, 2);
    r1(Te, {}), P(se), P(Q), P(t), ce(() => {
      Nn(c, Ot.effects), h = mt(d, 1, "check svelte-2nsgm5", null, h, {
        off: !Ot.effects
      }), Nn(f, Ot.sorry), f.disabled = !Ot.effects, y = mt(b, 1, "slider svelte-2nsgm5", null, y, {
        off: !Ot.effects
      }), Or(g, Ot.volume), g.disabled = !Ot.effects, Nn(T, Ot.speech), E = mt(M, 1, "slider svelte-2nsgm5", null, E, {
        off: !Ot.speech
      }), Or(L, Ot.disabledVolume), L.disabled = !Ot.speech, x.disabled = !Ot.speech, Nn(D, Ot.speechSource === "custom"), Nn($, Ot.speechSource === "synth"), fe.disabled = !Ot.speech;
    }), ie("change", c, (Se) => Wr({
      effects: Se.currentTarget.checked
    })), ie("change", f, (Se) => Wr({
      sorry: Se.currentTarget.checked
    })), ie("input", g, (Se) => Wr({
      volume: Number(Se.currentTarget.value)
    })), ie("change", T, (Se) => Wr({
      speech: Se.currentTarget.checked
    })), ie("input", L, (Se) => Wr({
      disabledVolume: Number(Se.currentTarget.value)
    })), ie("change", D, () => Wr({
      speechSource: "custom"
    })), ie("change", $, () => Wr({
      speechSource: "synth"
    })), ie("click", fe, function(...Se) {
      Cm == null ? void 0 : Cm.apply(this, Se);
    }), z(n, t), xt();
  }
  Jt([
    "change",
    "input",
    "click"
  ]);
  const ka = {
    map: {
      id: "map",
      title: "Map",
      body: Hb
    },
    city: {
      id: "city",
      title: "City",
      body: Zw
    },
    speed: {
      id: "speed",
      title: "Speed",
      body: fb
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
      body: _b
    },
    graph: {
      id: "graph",
      title: "Graphs",
      body: Cb
    },
    notice: {
      id: "notice",
      title: "Notice",
      body: Jb
    },
    messages: {
      id: "messages",
      title: "Messages",
      body: Db
    },
    options: {
      id: "options",
      title: "Options",
      body: cb
    },
    disasters: {
      id: "disasters",
      title: "Disasters",
      body: ib
    },
    sound: {
      id: "sound",
      title: "Sound",
      body: o1
    }
  };
  var a1 = ne('<div class="release svelte-f6d2vr" role="status">Release<br/>to<br/> </div>'), l1 = ne('<button type="button" class="chip svelte-f6d2vr"> </button>'), c1 = ne(`<section data-shake=""><header role="button" tabindex="0" aria-haspopup="menu" title="Press for the panel's pie: up, down, top, bottom, fit, close" class="svelte-f6d2vr"><h2 class="svelte-f6d2vr"> </h2> <button type="button" class="close svelte-f6d2vr" title="Close">\xD7</button></header> <div><!></div> <div class="edge svelte-f6d2vr" role="separator" aria-orientation="horizontal" title="Drag to resize; double-click for its own height"></div></section>`), u1 = ne('<aside><!> <div role="separator" aria-orientation="vertical" aria-label="Resize panels"></div> <nav class="strip svelte-f6d2vr" aria-label="Panels" data-shake=""></nav> <div class="panels svelte-f6d2vr"></div></aside>'), d1 = ne('<div role="separator" aria-orientation="vertical" aria-label="Pull out the panels" title="Pull out the panels"></div> <!> <button type="button" class="toggle svelte-f6d2vr" data-shake=""> </button> <!>', 1);
  function f1(n, e) {
    kt(e, true);
    let t = q(null);
    yt(() => {
      py() && sr(() => xi("budget"));
    });
    let r = q(null);
    yt(() => {
      const H = ho.panel;
      ho.at, H && wu().then(() => {
        var _a2;
        const Q = (_a2 = a(t)) == null ? void 0 : _a2.querySelector(`[data-stack-panel="${H}"]`);
        Q == null ? void 0 : Q.scrollIntoView({
          block: "nearest",
          behavior: "smooth"
        }), Q == null ? void 0 : Q.animate([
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
        }), O(r, H, true), setTimeout(() => O(r, null), 1200);
      });
    });
    let i = q(null);
    yt(() => (Bc({
      get: () => {
        var _a2;
        return ((_a2 = a(i)) == null ? void 0 : _a2.scrollTop) ?? 0;
      },
      set: (H) => {
        var _a2;
        return (_a2 = a(i)) == null ? void 0 : _a2.scrollTo({
          top: H,
          behavior: "smooth"
        });
      }
    }), () => Bc(null)));
    let o = q(null);
    function c(H) {
      var _a2;
      const Q = ja(H, -1) < 0, se = ja(H, 1) < 0, ge = lt.entries.findIndex((Se) => Se.panel === H), Te = (Se, Me, Ee = false, ve) => ({
        label: Se,
        action: Me,
        ...ve ? {
          about: ve
        } : {},
        ...Ee ? {
          disabled: true
        } : {}
      });
      return Ji({
        count: 6,
        first: 0,
        clockwise: true,
        label: ka[H].title
      }, [
        Te("Up", "up", Q, "Up past the panel above"),
        Te("Close", "close", false, "Close this panel"),
        Te("Fit", "fit", ((_a2 = lt.entries[ge]) == null ? void 0 : _a2.height) === void 0, "Back to its own height"),
        Te("Down", "down", se, "Down past the panel below"),
        Te("Bottom", "bottom", se, "To the bottom of the stack"),
        Te("Top", "top", Q, "To the top of the stack")
      ]);
    }
    yt(() => {
      if (a(o)) return El();
    });
    function d(H, Q) {
      H.button !== 0 && H.button !== 2 || H.target.closest("button") || (H.preventDefault(), H.currentTarget.setPointerCapture(H.pointerId), O(o, {
        id: Q,
        pie: c(Q),
        at: {
          x: H.clientX,
          y: H.clientY
        },
        pressed: true
      }, true));
    }
    function h(H, Q) {
      if (H.key !== "Enter" && H.key !== " " || H.target !== H.currentTarget) return;
      H.preventDefault();
      const se = H.currentTarget.getBoundingClientRect();
      O(o, {
        id: Q,
        pie: c(Q),
        at: {
          x: se.left + se.width / 2,
          y: se.top + se.height / 2
        },
        pressed: false
      }, true);
    }
    function f(H, Q) {
      var _a2;
      const se = (_a2 = a(o)) == null ? void 0 : _a2.id;
      if (O(o, null), !(!se || typeof (Q == null ? void 0 : Q.action) != "string")) switch (yl(), Q.action) {
        case "up":
          Dc(se, -1);
          break;
        case "down":
          Dc(se, 1);
          break;
        case "top":
          Uc(se, "top");
          break;
        case "bottom":
          Uc(se, "bottom");
          break;
        case "fit":
          Ki(se, null);
          break;
        case "close":
          os(se, false);
          break;
      }
    }
    function b() {
      O(o, null), wl();
    }
    function y(H, Q) {
      var _a2;
      const se = H.currentTarget, ge = (_a2 = se.parentElement) == null ? void 0 : _a2.querySelector(".body");
      if (!ge) return;
      H.preventDefault(), se.setPointerCapture(H.pointerId);
      const Te = H.clientY, Se = ge.getBoundingClientRect().height, Me = (ve) => Ki(Q, Se + (ve.clientY - Te)), Ee = () => {
        se.removeEventListener("pointermove", Me), se.removeEventListener("pointerup", Ee);
      };
      se.addEventListener("pointermove", Me), se.addEventListener("pointerup", Ee);
    }
    const g = 60, k = 6;
    let _ = q(null), v = q(false);
    function T(H) {
      O(v, true);
      const Q = H.currentTarget;
      Q.setPointerCapture(H.pointerId);
      const se = H.clientX, ge = lt.width, Te = ge <= di;
      O(_, Te ? "close" : null, true);
      const Se = (Ee) => {
        const ve = ge + (se - Ee.clientX);
        O(_, Te ? ve > di + k ? null : "close" : ve < di - g ? "close" : null, true), Fs(ve);
      }, Me = () => {
        Q.removeEventListener("pointermove", Se), Q.removeEventListener("pointerup", Me), Q.removeEventListener("pointercancel", Me), a(_) === "close" && (Fs(ge), js(false)), O(_, null), O(v, false);
      };
      Q.addEventListener("pointermove", Se), Q.addEventListener("pointerup", Me), Q.addEventListener("pointercancel", Me);
    }
    function M(H) {
      const Q = H.target;
      H.button !== 0 || Q !== H.currentTarget && !Q.classList.contains("panels") || (H.preventDefault(), T(H));
    }
    function E(H) {
      if (lt.shown) return;
      O(v, true);
      const Q = H.currentTarget;
      Q.setPointerCapture(H.pointerId);
      const se = H.clientX;
      Fs(di), js(true), O(_, "open");
      const ge = (Se) => {
        Fs(Math.max(di, se - Se.clientX));
      }, Te = () => {
        Q.removeEventListener("pointermove", ge), Q.removeEventListener("pointerup", Te), Q.removeEventListener("pointercancel", Te), O(_, null), O(v, false);
      };
      Q.addEventListener("pointermove", ge), Q.addEventListener("pointerup", Te), Q.addEventListener("pointercancel", Te);
    }
    var L = d1(), x = ft(L);
    let C;
    var D = R(x, 2);
    {
      var G = (H) => {
        var Q = u1();
        let se, ge;
        var Te = I(Q);
        {
          var Se = (W) => {
            var re = a1(), _e = R(I(re), 4, true);
            P(re), ce(() => ae(_e, a(_) === "open" ? "Open" : "Close")), z(W, re);
          };
          Ce(Te, (W) => {
            a(_) && W(Se);
          });
        }
        var Me = R(Te, 2);
        let Ee;
        var ve = R(Me, 2);
        ht(ve, 21, () => lt.entries, (W) => W.panel, (W, re) => {
          var _e = l1(), xe = I(_e, true);
          P(_e), ce(() => {
            pe(_e, "aria-pressed", a(re).open), ae(xe, ka[a(re).panel].title);
          }), ie("click", _e, () => ty(a(re).panel)), z(W, _e);
        }), P(ve);
        var le = R(ve, 2);
        ht(le, 23, () => lt.entries, (W) => W.panel, (W, re) => {
          var _e = Rn(), xe = ft(_e);
          {
            var K = (Le) => {
              const ue = oe(() => ka[a(re).panel]);
              var He = c1();
              let te;
              var de = I(He), Oe = I(de), Be = I(Oe, true);
              P(Oe);
              var rt = R(Oe, 2);
              P(de);
              var je = R(de, 2);
              let Nt, j;
              var ye = I(je);
              Qh(ye, () => a(ue).body, (We, Ke) => {
                Ke(We, {});
              }), P(je);
              var X = R(je, 2);
              P(He), ce(() => {
                te = mt(He, 1, "panel svelte-f6d2vr", null, te, {
                  flash: a(r) === a(re).panel
                }), pe(He, "data-stack-panel", a(re).panel), pe(He, "aria-label", a(ue).title), pe(de, "aria-label", `${a(ue).title ?? ""}: panel menu`), ae(Be, a(ue).title), pe(rt, "aria-label", `Close ${a(ue).title ?? ""}`), Nt = mt(je, 1, "body svelte-f6d2vr", null, Nt, {
                  sized: a(re).height !== void 0
                }), j = At(je, "", j, {
                  height: a(re).height !== void 0 ? `${a(re).height}px` : null
                }), pe(X, "aria-label", `Resize ${a(ue).title ?? ""}`);
              }), ie("pointerdown", de, (We) => d(We, a(re).panel)), ie("keydown", de, (We) => h(We, a(re).panel)), ie("contextmenu", de, (We) => We.preventDefault()), ie("click", rt, () => os(a(re).panel, false)), ie("pointerdown", X, (We) => y(We, a(re).panel)), ie("dblclick", X, () => Ki(a(re).panel, null)), z(Le, He);
            };
            Ce(xe, (Le) => {
              a(re).open && Le(K);
            });
          }
          z(W, _e);
        }), P(le), rn(le, (W) => O(i, W), () => a(i)), P(Q), rn(Q, (W) => O(t, W), () => a(t)), ce(() => {
          se = mt(Q, 1, "stack svelte-f6d2vr", null, se, {
            closing: a(_) === "close",
            opening: a(_) === "open"
          }), pe(Q, "aria-label", `${lt.name ?? ""} panels`), ge = At(Q, "", ge, {
            width: `${lt.width ?? ""}px`
          }), Ee = mt(Me, 1, "resize svelte-f6d2vr", null, Ee, {
            active: a(v)
          });
        }), ie("pointerdown", Q, M), ie("pointerdown", Me, T), bn("wheel", le, function(...W) {
          ry == null ? void 0 : ry.apply(this, W);
        }), z(H, Q);
      };
      Ce(D, (H) => {
        lt.shown && H(G);
      });
    }
    var $ = R(D, 2), Z = I($, true);
    P($);
    var fe = R($, 2);
    {
      var ke = (H) => {
        {
          let Q = oe(() => Al && a(o).pressed);
          Tl(H, {
            get pie() {
              return a(o).pie;
            },
            get at() {
              return a(o).at;
            },
            get pressed() {
              return a(o).pressed;
            },
            get lock() {
              return a(Q);
            },
            onchoose: f,
            oncancel: b,
            onhighlight: (se, ge) => vl(ge)
          });
        }
      };
      Ce(fe, (H) => {
        a(o) && H(ke);
      });
    }
    ce(() => {
      C = mt(x, 1, "grip svelte-f6d2vr", null, C, {
        active: a(v),
        open: lt.shown
      }), pe($, "aria-expanded", lt.shown), pe($, "title", lt.shown ? "Hide the panels" : "Show the panels"), pe($, "aria-label", lt.shown ? "Hide the panels" : "Show the panels"), ae(Z, lt.shown ? "\xBB" : "\xAB");
    }), ie("pointerdown", x, E), ie("click", $, () => js(!lt.shown)), z(n, L), xt();
  }
  Jt([
    "pointerdown",
    "click",
    "keydown",
    "contextmenu",
    "dblclick"
  ]);
  var h1 = ne('<div class="release svelte-1dqac8y" role="status">Release<br/>to<br/> </div>'), p1 = ne('<div class="tool-group-label svelte-1dqac8y"> </div>'), m1 = ne('<button type="button"><span class="tool-key svelte-1dqac8y"> </span> <span class="tool-name svelte-1dqac8y"> </span> <span class="tool-price svelte-1dqac8y"> </span></button>'), g1 = ne("<!> <!>", 1), v1 = ne('<nav aria-label="City tools" data-shake=""><!> <div role="separator" aria-orientation="vertical" aria-label="Resize the tools" title="Drag to resize; double-click for its own width"></div> <h2 class="title svelte-1dqac8y"><button type="button" class="pie-button svelte-1dqac8y" aria-label="Open the tool pie">\u{1F967}</button> Tools</h2> <div class="tools svelte-1dqac8y"></div> <a class="support svelte-1dqac8y" href="https://www.patreon.com/DonHopkins" target="_blank" rel="noopener noreferrer" title="Don Hopkins on Patreon: Micropolis is free software"><span aria-hidden="true">\u{1F64F}</span> Please Support<br/>Free Software <span class="heart svelte-1dqac8y" aria-hidden="true">\u2665</span></a> <div class="info svelte-1dqac8y"><a href="/about.html" target="_blank" rel="noopener" class="svelte-1dqac8y">About</a> <a href="/license.html" target="_blank" rel="noopener" class="svelte-1dqac8y">License</a></div></nav>'), y1 = ne('<div role="separator" aria-orientation="vertical" aria-label="Pull out the tools" title="Pull out the tools"></div> <button type="button" class="toggle svelte-1dqac8y" data-shake=""> </button> <!>', 1);
  function w1(n, e) {
    kt(e, true);
    function t(E) {
      It.setActiveTool(E);
    }
    const r = 4, i = 6;
    let o = q(null), c = q(false), d = q(null);
    function h(E) {
      var _a2;
      O(c, true);
      const L = E.currentTarget;
      L.setPointerCapture(E.pointerId);
      const x = E.clientX, C = qt.width, D = ((_a2 = a(d)) == null ? void 0 : _a2.getBoundingClientRect().width) ?? Er, G = D <= Er + 1;
      O(o, G ? "close" : null, true);
      const $ = (fe) => {
        const ke = D + (fe.clientX - x);
        O(o, G ? ke > Er + i ? null : "close" : ke < Er - r ? "close" : null, true), ui(ke);
      }, Z = () => {
        L.removeEventListener("pointermove", $), L.removeEventListener("pointerup", Z), L.removeEventListener("pointercancel", Z), a(o) === "close" && (ui(C), qs()), O(o, null), O(c, false);
      };
      L.addEventListener("pointermove", $), L.addEventListener("pointerup", Z), L.addEventListener("pointercancel", Z);
    }
    function f(E) {
      const L = E.target;
      E.button !== 0 || L !== E.currentTarget && !L.classList.contains("tools") || (E.preventDefault(), h(E));
    }
    function b(E) {
      if (qt.shown) return;
      O(c, true);
      const L = E.currentTarget;
      L.setPointerCapture(E.pointerId);
      const x = E.clientX;
      ui(Er), qs(), O(o, "open");
      const C = (G) => {
        ui(Math.max(Er, G.clientX - x));
      }, D = () => {
        L.removeEventListener("pointermove", C), L.removeEventListener("pointerup", D), L.removeEventListener("pointercancel", D), O(o, null), O(c, false);
      };
      L.addEventListener("pointermove", C), L.addEventListener("pointerup", D), L.addEventListener("pointercancel", D);
    }
    var y = y1(), g = ft(y);
    let k;
    var _ = R(g, 2), v = I(_, true);
    P(_);
    var T = R(_, 2);
    {
      var M = (E) => {
        var L = v1();
        let x, C;
        var D = I(L);
        {
          var G = (se) => {
            var ge = h1(), Te = R(I(ge), 4, true);
            P(ge), ce(() => ae(Te, a(o) === "open" ? "Open" : "Close")), z(se, ge);
          };
          Ce(D, (se) => {
            a(o) && se(G);
          });
        }
        var $ = R(D, 2);
        let Z;
        var fe = R($, 2), ke = I(fe);
        Sr(ke, (se, ge) => xr == null ? void 0 : xr(se, ge), () => `The tool pie: every tool around the pointer. Press the right button anywhere on the map, flick toward a tool, let go.
\u2022 Shift-drag (or middle-drag) moves the map.
\u2022 Hold Ctrl to draw straight.
\u2022 Wheel zooms.
\u2022 Space pauses, 1 to 9 set the speed.
\u2022 - and = change the tile set.
\u2022 Know the pie? Drag this palette's edge closed for more map. Press ? for every key.`), Cn(), P(fe);
        var H = R(fe, 2);
        ht(H, 21, () => fl, (se) => se.id, (se, ge) => {
          var Te = g1(), Se = ft(Te);
          {
            var Me = (ve) => {
              var le = p1(), W = I(le, true);
              P(le), ce(() => ae(W, a(ge).label)), z(ve, le);
            };
            Ce(Se, (ve) => {
              a(ge).label && ve(Me);
            });
          }
          var Ee = R(Se, 2);
          ht(Ee, 17, () => a(ge).tools, (ve) => ve.id, (ve, le) => {
            var W = m1();
            let re;
            var _e = I(W), xe = I(_e, true);
            P(_e);
            var K = R(_e, 2), Le = I(K, true);
            P(K);
            var ue = R(K, 2), He = I(ue, true);
            P(ue), P(W), ce((te, de) => {
              re = mt(W, 1, "tool-item svelte-1dqac8y", null, re, {
                active: It.activeToolId === a(le).id
              }), W.disabled = a(le).disabled, pe(W, "title", te), ae(xe, a(le).shortcut ? `${a(le).shortcut}:` : ""), ae(Le, a(le).label), ae(He, de);
            }, [
              () => a(le).disabled ? `${a(le).label}: not yet` : `${a(le).shortcut}: ${Du(a(le))}`,
              () => pl(a(le))
            ]), ie("click", W, () => t(a(le).id)), z(ve, W);
          }), z(se, Te);
        }), P(H);
        var Q = R(H, 2);
        Cn(2), P(L), rn(L, (se) => O(d, se), () => a(d)), ce(() => {
          x = mt(L, 1, "toolbar svelte-1dqac8y", null, x, {
            closing: a(o) === "close",
            opening: a(o) === "open",
            sized: qt.width !== null
          }), C = At(L, "", C, {
            width: qt.width !== null ? `${qt.width}px` : null
          }), Z = mt($, 1, "resize svelte-1dqac8y", null, Z, {
            active: a(c)
          });
        }), ie("pointerdown", L, f), ie("pointerdown", $, h), ie("dblclick", $, () => ui(null)), ie("pointerdown", ke, (se) => {
          se.preventDefault(), se.currentTarget.setPointerCapture(se.pointerId), Nc(se.clientX, se.clientY);
        }), ie("contextmenu", ke, (se) => se.preventDefault()), ie("keydown", ke, (se) => {
          if (se.key !== "Enter" && se.key !== " ") return;
          se.preventDefault();
          const ge = se.currentTarget.getBoundingClientRect();
          Nc(ge.left + ge.width / 2, ge.top + ge.height / 2);
        }), ie("click", Q, function(...se) {
          Nm == null ? void 0 : Nm.apply(this, se);
        }), z(E, L);
      };
      Ce(T, (E) => {
        qt.shown && E(M);
      });
    }
    ce(() => {
      k = mt(g, 1, "grip svelte-1dqac8y", null, k, {
        active: a(c),
        open: qt.shown
      }), pe(_, "aria-expanded", qt.shown), pe(_, "title", qt.shown ? "Hide the tools (the tool pie has them all)" : "Show the tools"), pe(_, "aria-label", qt.shown ? "Hide the tools" : "Show the tools"), ae(v, qt.shown ? "\xAB" : "\xBB");
    }), ie("pointerdown", g, b), ie("click", _, function(...E) {
      qs == null ? void 0 : qs.apply(this, E);
    }), z(n, y), xt();
  }
  Jt([
    "pointerdown",
    "click",
    "dblclick",
    "contextmenu",
    "keydown"
  ]);
  var b1 = ne('<span class="coords svelte-zc36ri"> </span>'), _1 = ne('<div data-shake="" aria-live="polite" role="status"><button type="button" class="open svelte-zc36ri" title="Show in the side panel"><span class="message-text svelte-zc36ri"> </span> <!></button></div>');
  function S1(n, e) {
    kt(e, true);
    function t() {
      const k = V.messageIndex;
      k < 0 || (af({
        index: k,
        important: V.messageImportant
      }) && Wn.show(k) ? xi("notice") : xi("messages"));
    }
    const r = "Welcome to Micropolis.", i = oe(() => V.messageIndex >= 0 ? rs(V.messageIndex) : r), o = oe(() => V.messageIndex >= 0 && V.messageX >= 0);
    var c = _1();
    let d;
    var h = I(c), f = I(h), b = I(f, true);
    P(f);
    var y = R(f, 2);
    {
      var g = (k) => {
        var _ = b1(), v = I(_);
        P(_), ce(() => ae(v, `(${V.messageX ?? ""}, ${V.messageY ?? ""})`)), z(k, _);
      };
      Ce(y, (k) => {
        a(o) && k(g);
      });
    }
    P(h), P(c), ce(() => {
      d = mt(c, 1, "message-bar svelte-zc36ri", null, d, {
        important: V.messageImportant
      }), h.disabled = V.messageIndex < 0, ae(b, a(i));
    }), ie("click", h, t), z(n, c), xt();
  }
  Jt([
    "click"
  ]);
  const lu = [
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
  ], k1 = [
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
  ], cu = (n) => lu[n - 1] ?? lu[0], Hi = (n) => k1[n - 1] ?? String(n);
  var x1 = ne('<div class="zone-panel svelte-149p5rt" data-shake="" role="dialog"><div class="zone-header svelte-149p5rt"><span class="zone-title svelte-149p5rt"> </span> <span class="zone-tile svelte-149p5rt"> </span> <button type="button" class="zone-close svelte-149p5rt">Close</button></div> <dl class="zone-stats svelte-149p5rt"><div class="stat svelte-149p5rt"><dt class="svelte-149p5rt">Density</dt> <dd class="svelte-149p5rt"> </dd></div> <div class="stat svelte-149p5rt"><dt class="svelte-149p5rt">Land value</dt> <dd class="svelte-149p5rt"> </dd></div> <div class="stat svelte-149p5rt"><dt class="svelte-149p5rt">Crime</dt> <dd class="svelte-149p5rt"> </dd></div> <div class="stat svelte-149p5rt"><dt class="svelte-149p5rt">Pollution</dt> <dd class="svelte-149p5rt"> </dd></div> <div class="stat svelte-149p5rt"><dt class="svelte-149p5rt">Growth</dt> <dd class="svelte-149p5rt"> </dd></div></dl></div>');
  function T1(n, e) {
    kt(e, true);
    const t = oe(() => V.zoneStatus);
    function r() {
      V.clearZoneStatus();
    }
    var i = Rn(), o = ft(i);
    {
      var c = (d) => {
        var h = x1(), f = I(h), b = I(f), y = I(b, true);
        P(b);
        var g = R(b, 2), k = I(g);
        P(g);
        var _ = R(g, 2);
        P(f);
        var v = R(f, 2), T = I(v), M = R(I(T), 2), E = I(M, true);
        P(M), P(T);
        var L = R(T, 2), x = R(I(L), 2), C = I(x, true);
        P(x), P(L);
        var D = R(L, 2), G = R(I(D), 2), $ = I(G, true);
        P(G), P(D);
        var Z = R(D, 2), fe = R(I(Z), 2), ke = I(fe, true);
        P(fe), P(Z);
        var H = R(Z, 2), Q = R(I(H), 2), se = I(Q, true);
        P(Q), P(H), P(v), P(h), ce((ge, Te, Se, Me, Ee, ve, le) => {
          pe(h, "aria-label", `Zone query: ${ge ?? ""}`), ae(y, Te), ae(k, `Tile ${a(t).x ?? ""}, ${a(t).y ?? ""}`), ae(E, Se), ae(C, Me), ae($, Ee), ae(ke, ve), ae(se, le);
        }, [
          () => cu(a(t).tileCategory),
          () => cu(a(t).tileCategory),
          () => Hi(a(t).populationDensity),
          () => Hi(a(t).landValue),
          () => Hi(a(t).crimeRate),
          () => Hi(a(t).pollution),
          () => Hi(a(t).growthRate)
        ]), ie("click", _, r), z(d, h);
      };
      Ce(o, (d) => {
        a(t).visible && It.activeToolId === "query" && d(c);
      });
    }
    z(n, i), xt();
  }
  Jt([
    "click"
  ]);
  class E1 {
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
      const [h, f] = this.worldToLayer(e, t), b = Math.max(1, d / this.scale), y = b * b, g = Math.max(0, Math.floor(h - b)), k = Math.min(this.width - 1, Math.ceil(h + b)), _ = Math.max(0, Math.floor(f - b)), v = Math.min(this.height - 1, Math.ceil(f + b));
      for (let T = _; T <= v; T++) for (let M = g; M <= k; M++) {
        const E = M - h, L = T - f;
        if (E * E + L * L > y) continue;
        const x = 1 - Math.sqrt(E * E + L * L) / b, C = (T * this.width + M) * 4, D = c * x;
        this.data[C] = Math.min(255, this.data[C] + r * D), this.data[C + 1] = Math.min(255, this.data[C + 1] + i * D), this.data[C + 2] = Math.min(255, this.data[C + 2] + o * D), this.data[C + 3] = Math.min(255, this.data[C + 3] + D * 255);
      }
    }
    depositHex(e, t, r, i, o) {
      const c = A1(r);
      this.deposit(e, t, c[0], c[1], c[2], i, o);
    }
    fillFromTileGrid(e, t, r, i, o = 16, c = 16) {
      const d = P1(e, t * r);
      for (let h = 0; h < this.height; h++) for (let f = 0; f < this.width; f++) {
        const b = (f + 0.5) * this.scale / o, y = (h + 0.5) * this.scale / c, g = Math.min(t - 1, Math.max(0, Math.floor(b))), k = Math.min(r - 1, Math.max(0, Math.floor(y))), _ = e[k * t + g] ?? 0, v = d > 0 ? _ / d : 0, [T, M, E, L] = i(v), x = (h * this.width + f) * 4;
        this.data[x] = T, this.data[x + 1] = M, this.data[x + 2] = E, this.data[x + 3] = L;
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
          const y = f + b, g = (t[y - 4] + t[y + 4] + t[y - i * 4] + t[y + i * 4] + t[y]) / 5;
          r[y] = Math.min(255, g * c + t[y] * (1 - c) * e);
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
  function A1(n) {
    const e = n.replace("#", ""), t = parseInt(e.length === 3 ? e.split("").map((r) => r + r).join("") : e, 16);
    return [
      t >> 16 & 255,
      t >> 8 & 255,
      t & 255
    ];
  }
  function P1(n, e) {
    let t = 0;
    for (let r = 0; r < e; r++) {
      const i = n[r] ?? 0;
      i > t && (t = i);
    }
    return t;
  }
  const Ai = /* @__PURE__ */ new Map();
  function M1(n, e, t, r) {
    let i = Ai.get(n);
    return i || (i = {
      layer: new E1(n, {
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
  function C1(n) {
    var _a2;
    return (_a2 = Ai.get(n)) == null ? void 0 : _a2.layer;
  }
  function I1(n, e, t, r = "source-over") {
    const i = e.getCanvas(), o = t.screenToWorldPixel([
      0,
      0
    ]), c = t.screenToWorldPixel([
      t.screenWidth,
      t.screenHeight
    ]), d = Math.max(0, Math.min(o[0], c[0])), h = Math.max(0, Math.min(o[1], c[1])), f = Math.min(e.worldWidth, Math.max(o[0], c[0])), b = Math.min(e.worldHeight, Math.max(o[1], c[1])), y = Math.floor(d / e.scale), g = Math.floor(h / e.scale), k = Math.max(1, Math.ceil((f - d) / e.scale)), _ = Math.max(1, Math.ceil((b - h) / e.scale)), [v, T] = t.worldPixelToScreen([
      d,
      h
    ]), [M, E] = t.worldPixelToScreen([
      f,
      b
    ]), L = M - v, x = E - T;
    n.save(), n.globalCompositeOperation = r, n.drawImage(i, y, g, k, _, v, T, L, x), n.restore();
  }
  function R1() {
    for (const n of Ai.values()) n.animate && n.layer.step();
  }
  function L1() {
    return [
      ...Ai.keys()
    ];
  }
  function O1(n) {
    var _a2;
    return ((_a2 = Ai.get(n)) == null ? void 0 : _a2.blend) ?? "source-over";
  }
  var F1 = ne('<canvas class="atmospheric-layer-canvas svelte-kh3ffg" aria-hidden="true"></canvas>');
  function N1(n, e) {
    kt(e, true);
    let t = q(null);
    function r() {
      if (!a(t)) return;
      const c = a(t).getContext("2d");
      if (c) {
        c.clearRect(0, 0, a(t).width, a(t).height);
        for (const d of L1()) {
          const h = C1(d);
          h && I1(c, h, e.viewport, O1(d));
        }
      }
    }
    yt(() => {
      e.viewport.panX, e.viewport.panY, e.viewport.zoom, e.viewport.screenWidth, e.viewport.screenHeight, r();
    }), yt(() => {
      a(t) && (a(t).width = e.viewport.screenWidth, a(t).height = e.viewport.screenHeight, r());
    });
    var i = {
      refresh: r
    }, o = F1();
    return rn(o, (c) => O(t, c), () => a(t)), z(n, o), xt(i);
  }
  function D1(n, e) {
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
  const uu = {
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
  }, U1 = 6, B1 = 2;
  function cf(n, e, t, r) {
    const i = [];
    let o = e;
    const c = n.toUpperCase();
    for (const d of c) {
      const h = uu[d] ?? uu[" "];
      for (const f of h) {
        for (const [b, y] of f) i.push({
          x: o + b * r,
          y: t + y * r
        });
        if (i.length > 0) {
          const b = i[i.length - 1];
          i.push({
            x: b.x,
            y: b.y
          });
        }
      }
      o += (U1 + B1) * r;
    }
    return i;
  }
  function uf(n, e) {
    const t = [];
    for (let r = 0; r < n.length - 1; r++) {
      const i = n[r], o = n[r + 1], c = o.x - i.x, d = o.y - i.y, h = Math.hypot(c, d);
      if (h < 0.5) continue;
      const f = Math.atan2(d, c), b = Math.max(1, Math.ceil(h / e));
      for (let y = 0; y < b; y++) {
        const g = y / b;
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
  const $1 = [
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
  ], W1 = "skywriting-smoke", zs = 14, z1 = 0.55, H1 = 8, V1 = 2;
  let fr = q(false), hr = q(960), pr = q(320), mi = q(0), Vl = q("#ff6688"), Cr = q(false), Mn = q(null);
  const du = /* @__PURE__ */ new Set();
  function df() {
    const n = V.wasmModule, e = 16;
    return {
      w: ((n == null ? void 0 : n.WORLD_W) ?? 120) * e,
      h: ((n == null ? void 0 : n.WORLD_H) ?? 100) * e
    };
  }
  function Y1() {
    const { w: n, h: e } = df();
    return M1(W1, n, e, {
      animate: true
    });
  }
  function fu(n, e, t) {
    Y1().depositHex(n, e, t, z1, H1);
  }
  function ff() {
    return O(fr, !a(fr)), a(fr) && O(Mn, null), a(fr);
  }
  function hu() {
    return a(fr);
  }
  function q1(n) {
    if (!a(fr) || n.target instanceof HTMLInputElement || n.target instanceof HTMLTextAreaElement) return false;
    const e = n.key;
    return e === "ArrowLeft" ? (O(hr, a(hr) - zs), O(mi, Math.PI, true), O(Cr, true), n.preventDefault(), true) : e === "ArrowRight" ? (O(hr, a(hr) + zs), O(mi, 0), O(Cr, true), n.preventDefault(), true) : e === "ArrowUp" ? (O(pr, a(pr) - zs), O(mi, -Math.PI / 2), O(Cr, true), n.preventDefault(), true) : e === "ArrowDown" ? (O(pr, a(pr) + zs), O(mi, Math.PI / 2), O(Cr, true), n.preventDefault(), true) : e === " " ? (O(Cr, true), n.preventDefault(), true) : e.length === 1 && /[a-zA-Z0-9!?.\- ]/.test(e) ? (X1(e), n.preventDefault(), true) : false;
  }
  function j1(n) {
    return a(fr) ? n.key === " " ? (O(Cr, false), true) : [
      "ArrowLeft",
      "ArrowRight",
      "ArrowUp",
      "ArrowDown"
    ].includes(n.key) ? (O(Cr, false), true) : false : false;
  }
  function X1(n) {
    const t = cf(n, a(hr), a(pr), 12), r = uf(t, 4);
    r.length !== 0 && O(Mn, {
      text: n,
      color: a(Vl),
      path: r,
      index: 0
    }, true);
  }
  function hf(n, e = {}) {
    const { w: t, h: r } = df(), i = e.pixelScale ?? 12, o = cf(n, e.centerWorldX ?? t * 0.15, e.centerWorldY ?? r * 0.2, i), c = uf(o, 4);
    c.length !== 0 && (O(hr, c[0].x, true), O(pr, c[0].y, true), O(Mn, {
      text: n,
      color: e.color ?? a(Vl),
      path: c,
      index: 0
    }, true), pf());
  }
  function G1() {
    if (R1(), a(fr) && a(Cr) && fu(a(hr), a(pr), a(Vl)), a(Mn)) {
      for (let n = 0; n < V1 && a(Mn).index < a(Mn).path.length; n++) {
        const e = a(Mn).path[a(Mn).index];
        a(Mn).index += 1, O(hr, e.x, true), O(pr, e.y, true), O(mi, e.heading, true), fu(e.x, e.y, a(Mn).color);
      }
      a(Mn).index >= a(Mn).path.length && O(Mn, null);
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
  function K1() {
    const n = V.cityPop;
    for (const e of $1) n >= e.pop && !du.has(e.pop) && (du.add(e.pop), hf(e.message, {
      color: e.color
    }));
  }
  var J1 = ne("<!> <!>", 1), Z1 = ne('<div class="software-sprite-layer svelte-ulsoaj" aria-hidden="true"><!></div>');
  function Q1(n, e) {
    kt(e, true);
    let t = Et(e, "simulator", 3, null), r = Et(e, "draw", 3, true), i = q(null);
    const o = oe(is), c = oe(() => e.getViewport() ?? null);
    function d() {
      var _a2, _b2;
      const k = ((_a2 = t()) == null ? void 0 : _a2.micropolis) ?? null;
      k && Zp(D1(k, "classic")), K1(), G1(), (_b2 = a(i)) == null ? void 0 : _b2.refresh();
    }
    function h(k) {
      if (k.key === "`" || k.key === "F9") {
        const _ = ff();
        console.info(`Skywriting pilot: ${_ ? "ON" : "OFF"} (arrows + space = smoke, type letters to paint)`), k.preventDefault();
        return;
      }
      hu() && q1(k);
    }
    function f(k) {
      hu() && j1(k);
    }
    yt(() => {
      V.cityPop, V.mapRevision, d();
    }), yt(() => {
      if (typeof requestAnimationFrame > "u") return;
      let k = 0;
      const _ = () => {
        d(), k = requestAnimationFrame(_);
      };
      return k = requestAnimationFrame(_), () => cancelAnimationFrame(k);
    });
    var b = Z1();
    bn("keydown", Lr, h), bn("keyup", Lr, f);
    var y = I(b);
    {
      var g = (k) => {
        var _ = J1(), v = ft(_);
        rn(N1(v, {
          get viewport() {
            return a(c);
          }
        }), (E) => O(i, E, true), () => a(i));
        var T = R(v, 2);
        {
          var M = (E) => {
            var L = Rn(), x = ft(L);
            ht(x, 17, () => a(o), (C) => C.id, (C, D) => {
              lf(C, {
                get instance() {
                  return a(D);
                },
                get viewport() {
                  return a(c);
                }
              });
            }), z(E, L);
          };
          Ce(T, (E) => {
            r() && E(M);
          });
        }
        z(k, _);
      };
      Ce(y, (k) => {
        a(c) && k(g);
      });
    }
    P(b), z(n, b), xt();
  }
  var e_ = ne("<div></div>"), t_ = ne('<div class="cursor-label svelte-fhhs4o"> </div>'), n_ = ne('<div class="cursor-avatar svelte-fhhs4o" aria-hidden="true"></div>'), r_ = ne("<!> <!> <!>", 1), i_ = ne('<div class="cursor-layer-root" aria-hidden="true"></div>'), s_ = ne('<div class="cursor-layer-dev svelte-fhhs4o" aria-hidden="true"></div>'), o_ = ne("<!> <!>", 1);
  function a_(n, e) {
    kt(e, true);
    let t = Et(e, "backend", 3, "dom"), r = Et(e, "presences", 19, () => []), i = Et(e, "dev", 3, false), o = Et(e, "domFrameRects", 19, () => ({}));
    const c = oe(() => t() === "webgpu" || t() === "both"), d = oe(() => t() === "dom" || t() === "svg" || t() === "both");
    yt(() => {
      a(c) && e.sink && e.sink.setPresences(r());
    });
    const h = Rt(Rp()), f = oe(() => r().filter((C) => {
      var _a2;
      return C.visible ? (((_a2 = C.representations.dom) == null ? void 0 : _a2.length) ?? 0) > 0 ? true : a(d) && C.anchorSpace === "world-tile" : false;
    }));
    function b(C) {
      var _a2;
      const D = C.playerId, G = [];
      return C.anchorSpace === "world-tile" && G.push(`editing-tool-cursor/${D}/inner/bounds`, `editing-tool-cursor/${D}/outer/bounds`), (C.anchorSpace === "screen" || ((_a2 = C.avatar) == null ? void 0 : _a2.attachTo) === "pointer") && G.push(`pointer-cursors/${D}/hotspot/point`), C.avatar && G.push(`player-avatars/${D}/icon/bounds`), G;
    }
    function y() {
      return [
        ...new Set(r().flatMap((C) => b(C)))
      ];
    }
    function g(C) {
      return C.representations.dom ?? [];
    }
    function k() {
      const C = {};
      for (const D of r()) D.visible && (D.anchorSpace === "world-tile" && D.tile && (C[`editing-tool-cursor/${D.playerId}`] = {
        toolId: D.toolId,
        tileX: D.tile.x,
        tileY: D.tile.y,
        tw: D.tile.w ?? 1,
        th: D.tile.h ?? 1,
        styleId: D.styleId,
        rimPolicy: D.rimPolicy ?? (D.local ? "fat" : "thin")
      }), D.anchorSpace === "world-pixel" && D.worldPx && (C[`world-strokes/${D.playerId}`] = {
        toolId: D.toolId,
        x: D.worldPx.x,
        y: D.worldPx.y,
        stroke: D.stroke
      }), D.screen && (C[`pointer-cursors/${D.playerId}`] = {
        x: D.screen.x,
        y: D.screen.y,
        visible: D.visible
      }), D.avatar && (C[`player-avatars/${D.playerId}`] = {
        spriteId: D.avatar.spriteId,
        attachTo: D.avatar.attachTo
      }));
      return C;
    }
    function _() {
      if (!a(c) || !e.stage) return;
      const C = k();
      Object.keys(C).length > 0 && e.stage.measureWrite({
        op: "write",
        schema_version: 1,
        patches: C
      }), e.stage.render();
      const D = y();
      if (D.length > 0) {
        const G = e.stage.measurePatch(D, h.frame);
        Ip(h, G);
      }
    }
    function v(C) {
      return h.values[C];
    }
    yt(() => {
      r(), e.localPointer, _();
    });
    var T = o_(), M = ft(T);
    {
      var E = (C) => {
        var D = i_();
        ht(D, 21, () => a(f), (G) => G.playerId, (G, $) => {
          var Z = r_(), fe = ft(Z);
          {
            var ke = (Ee) => {
              const ve = oe(() => o()[a($).playerId]), le = oe(() => v(`editing-tool-cursor/${a($).playerId}/outer/bounds`));
              var W = Rn(), re = ft(W);
              {
                var _e = (xe) => {
                  const K = oe(() => a(ve) ?? a(le).bounds);
                  var Le = e_();
                  let ue;
                  ce(() => {
                    ue = mt(Le, 1, "cursor-tool-frame svelte-fhhs4o", null, ue, {
                      local: a($).local
                    }), At(Le, `left:${a(K).x ?? ""}px; top:${a(K).y ?? ""}px; width:${a(K).w ?? ""}px; height:${a(K).h ?? ""}px;`);
                  }), z(xe, Le);
                };
                Ce(re, (xe) => {
                  var _a2;
                  (a(ve) || ((_a2 = a(le)) == null ? void 0 : _a2.bounds)) && xe(_e);
                });
              }
              z(Ee, W);
            }, H = oe(() => g(a($)).includes("label") || g(a($)).length === 0 && a($).anchorSpace === "world-tile");
            Ce(fe, (Ee) => {
              a(H) && Ee(ke);
            });
          }
          var Q = R(fe, 2);
          {
            var se = (Ee) => {
              const ve = oe(() => v(`editing-tool-cursor/${a($).playerId}/outer/bounds`));
              var le = Rn(), W = ft(le);
              {
                var re = (_e) => {
                  var xe = t_(), K = I(xe, true);
                  P(xe), ce(() => {
                    At(xe, `left:${a(ve).bounds.x ?? ""}px; top:${a(ve).bounds.y + a(ve).bounds.h}px;`), ae(K, a($).toolId);
                  }), z(_e, xe);
                };
                Ce(W, (_e) => {
                  var _a2;
                  ((_a2 = a(ve)) == null ? void 0 : _a2.bounds) && _e(re);
                });
              }
              z(Ee, le);
            }, ge = oe(() => g(a($)).includes("label"));
            Ce(Q, (Ee) => {
              a(ge) && Ee(se);
            });
          }
          var Te = R(Q, 2);
          {
            var Se = (Ee) => {
              const ve = oe(() => v(`player-avatars/${a($).playerId}/icon/bounds`));
              var le = Rn(), W = ft(le);
              {
                var re = (_e) => {
                  var xe = n_();
                  ce(() => At(xe, `left:${a(ve).bounds.x ?? ""}px; top:${a(ve).bounds.y ?? ""}px; width:${a(ve).bounds.w ?? ""}px; height:${a(ve).bounds.h ?? ""}px;`)), z(_e, xe);
                };
                Ce(W, (_e) => {
                  var _a2;
                  ((_a2 = a(ve)) == null ? void 0 : _a2.bounds) && _e(re);
                });
              }
              z(Ee, le);
            }, Me = oe(() => g(a($)).includes("avatar") && a($).avatar);
            Ce(Te, (Ee) => {
              a(Me) && Ee(Se);
            });
          }
          z(G, Z);
        }), P(D), z(C, D);
      };
      Ce(M, (C) => {
        a(d) && C(E);
      });
    }
    var L = R(M, 2);
    {
      var x = (C) => {
        var D = s_();
        ce(() => At(D, `left:${e.localPointer.x ?? ""}px; top:${e.localPointer.y ?? ""}px;`)), z(C, D);
      };
      Ce(L, (C) => {
        i() && e.localPointer && !e.stage && C(x);
      });
    }
    z(n, T), xt();
  }
  const al = "SNAPSHOT.yml", ll = "programs/micropolis/city.mop", mf = "programs/micropolis/city.yml", pu = new TextEncoder(), mu = new TextDecoder();
  function l_(n, e, t, r = {}, i = "micropolis") {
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
          pu.encode(il(o))
        ],
        [
          ll,
          Xs(n, e)
        ],
        [
          mf,
          pu.encode(il(c))
        ]
      ]
    };
  }
  function c_(n, e, t) {
    var _a2;
    const r = (f) => {
      var _a3;
      return (_a3 = t.find(([b]) => b === f)) == null ? void 0 : _a3[1];
    }, i = r(al);
    if (!i) throw new Error(`a snapshot has ${al}`);
    const o = _i(mu.decode(i));
    if ((o == null ? void 0 : o.format) !== "snapshot" || o.version !== 1 || ((_a2 = o.requires) == null ? void 0 : _a2.program) !== "micropolis") throw new Error("not a Micropolis snapshot");
    const c = r(ll);
    if (!c) throw new Error(`the snapshot has no ${ll}`);
    if (!Ja(n, e, c)) throw new Error("the engine could not load the snapshot's city");
    const d = r(mf), h = d ? _i(mu.decode(d)) : {};
    return h.name && e.setCityName(h.name), {
      header: o,
      sidecar: h
    };
  }
  function u_(n, e, t, r) {
    const i = {
      take() {
        const o = r.get();
        return l_(n.micropolisengine, n.micropolis, n.ticks, {
          ...o ? {
            view: o
          } : {},
          tool: r.tool(),
          speed: n.speed.id,
          paused: n.paused
        });
      },
      put(o) {
        const { header: c, sidecar: d } = c_(n.micropolisengine, n.micropolis, o);
        return n.ticks = c.cycles, d.view && r.set(d.view), d.speed && n.setSpeed(Pi(d.speed)), n.syncMapViews(), n.render(), d;
      },
      commands: e,
      log: t,
      ticks: () => n.ticks
    };
    return globalThis.micropolisPort = i, i;
  }
  var d_ = ne('<div class="view-container svelte-1cyu9st" role="application" aria-label="Micropolis"><!> <div class="play-main svelte-1cyu9st"><div class="map-stack svelte-1cyu9st"><!> <!> <!> <!> <!> <!> <!></div> <!></div> <!> <!> <!></div>');
  E_ = function(n, e) {
    kt(e, true);
    let t = null, r = q(null), i = null, o = q(false);
    const c = Jy();
    let d = q(null), h = q(false);
    yt(() => {
      const K = () => O(h, !!document.pointerLockElement);
      return document.addEventListener("pointerlockchange", K), () => document.removeEventListener("pointerlockchange", K);
    });
    const f = oe(() => {
      var _a2;
      return Ir.open > 0 && (((_a2 = a(r)) == null ? void 0 : _a2.drawsPointer()) ?? false);
    });
    yt(() => {
      if (a(d)) return El();
    }), yt(() => {
      var _a2;
      (_a2 = a(r)) == null ? void 0 : _a2.liftPointer(a(f)), document.body.classList.toggle("pointer-lifted", a(f));
    });
    function b(K, Le) {
      O(d, {
        x: K,
        y: Le
      }, true);
    }
    Fc(b);
    function y(K, Le) {
      yl(), typeof (Le == null ? void 0 : Le.action) == "string" && It.setActiveTool(Le.action), O(d, null);
    }
    function g() {
      wl(), O(d, null);
    }
    function k(K) {
      const Le = K.target;
      if (!Le || Le.tagName === "CANVAS" || Le.isContentEditable || Le.tagName === "TEXTAREA" || Le.tagName === "SELECT") return true;
      if (Le.tagName === "INPUT") {
        const ue = Le.type;
        if (![
          "range",
          "checkbox",
          "radio",
          "button",
          "submit",
          "reset"
        ].includes(ue) || ue === "range" && /^(Arrow|Page|Home|End)/.test(K.key)) return true;
      }
      return !!((K.key === " " || K.key === "Enter") && Le.closest('input, button, [role="button"], a'));
    }
    function _(K) {
      var _a2;
      K.defaultPrevented || k(K) || ((_a2 = a(r)) == null ? void 0 : _a2.onkeydown(K));
    }
    function v(K) {
      var _a2, _b2;
      ((_a2 = K.target) == null ? void 0 : _a2.tagName) !== "CANVAS" && ((_b2 = a(r)) == null ? void 0 : _b2.onkeyup(K));
    }
    let T = q(null);
    yt(() => {
      const K = V.quake;
      if (!(!K.strength || !a(T))) return Bv(a(T), K.strength, K.at);
    });
    function M(K) {
      var _a2;
      ((_a2 = K.target) == null ? void 0 : _a2.closest('input:not([type=range]):not([type=checkbox]):not([type=radio]), textarea, [contenteditable="true"]')) || K.preventDefault();
    }
    function E() {
      var _a2;
      return ((_a2 = a(r)) == null ? void 0 : _a2.getMapViewport()) ?? null;
    }
    const L = "local", x = oe(() => {
      It.toolRevision, It.hoverRevision;
      const K = It.hoverTile, Le = It.activeToolId;
      if (!K) return [];
      const ue = ao(K[0], K[1], Le);
      return [
        {
          playerId: L,
          local: true,
          toolId: Le,
          anchorSpace: "world-tile",
          visible: true,
          tile: ue,
          rimPolicy: "fat",
          representations: {
            dom: []
          }
        }
      ];
    }), C = oe(() => {
      var _a2, _b2;
      V.mapCameraRevision, It.toolRevision, It.hoverRevision;
      const K = It.hoverTile, Le = It.activeToolId, ue = (_b2 = (_a2 = a(r)) == null ? void 0 : _a2.getMapViewport) == null ? void 0 : _b2.call(_a2);
      if (!K || !ue || ue.screenWidth <= 0 || ue.screenHeight <= 0) return {};
      const He = ao(K[0], K[1], Le), te = am(ue, He.x, He.y, He.w, He.h);
      return te.w <= 0 || te.h <= 0 ? {} : {
        [L]: te
      };
    });
    let D = null, G = null;
    Fr(async () => {
      var _a2;
      if (console.log("MicropolisView: onMount: initializing micropolisengine..."), D = Rm(), G = hy(), i = () => {
        var _a3, _b2;
        (_b2 = (_a3 = a(r)) == null ? void 0 : _a3.render) == null ? void 0 : _b2.call(_a3);
      }, t = await gp(V.engineCallback, i), V.attach(t), t.setPaused(true), t.syncMapViews(), await a(r).initialize(t), O(o, ((_a2 = a(r)) == null ? void 0 : _a2.drawsOverlays()) ?? false, true), u_(t, Ut, Tv, {
        get: () => {
          var _a3;
          return ((_a3 = a(r)) == null ? void 0 : _a3.getView()) ?? null;
        },
        set: (K) => {
          var _a3;
          return (_a3 = a(r)) == null ? void 0 : _a3.setView(K);
        },
        tool: () => It.activeToolId
      }), t.setPaused(false), console.log("MicropolisView: onMount:", "micropolisSimulator:", t), typeof window < "u") {
        const K = window;
        K.micropolisSkywrite = hf, K.micropolisSkyPilot = ff;
      }
    }), cl(() => {
      console.log("MicropolisView: onDestroy"), D == null ? void 0 : D(), G == null ? void 0 : G(), V.registerMapPan(null), V.registerMapCamera(null), Fc(null), V.registerEarthquake(null), V.detach(), vp(i || void 0);
    });
    var $ = d_();
    bn("keydown", Lr, _), bn("keyup", Lr, v);
    var Z = I($);
    w1(Z, {});
    var fe = R(Z, 2), ke = I(fe), H = I(ke);
    rn(Wv(H, {
      onpie: b
    }), (K) => O(r, K, true), () => a(r));
    var Q = R(H, 2);
    {
      let K = oe(() => !a(o));
      Q1(Q, {
        getViewport: E,
        get simulator() {
          return t;
        },
        get draw() {
          return a(K);
        }
      });
    }
    var se = R(Q, 2);
    {
      var ge = (K) => {
        a_(K, {
          backend: "dom",
          get presences() {
            return a(x);
          },
          get domFrameRects() {
            return a(C);
          }
        });
      };
      Ce(se, (K) => {
        a(o) || K(ge);
      });
    }
    var Te = R(se, 2);
    yy(Te, {});
    var Se = R(Te, 2);
    T1(Se, {});
    var Me = R(Se, 2);
    ky(Me, {});
    var Ee = R(Me, 2);
    {
      var ve = (K) => {
        Tl(K, {
          get pie() {
            return c;
          },
          get at() {
            return a(d);
          },
          pressed: true,
          get lock() {
            return Al;
          },
          onchoose: y,
          oncancel: g,
          onhighlight: (Le, ue) => vl(ue)
        });
      };
      Ce(Ee, (K) => {
        a(d) && K(ve);
      });
    }
    P(ke);
    var le = R(ke, 2);
    S1(le, {}), P(fe);
    var W = R(fe, 2);
    f1(W, {});
    var re = R(W, 2);
    Qy(re, {});
    var _e = R(re, 2);
    {
      var xe = (K) => {
        {
          let Le = oe(() => ({
            x: Ir.x,
            y: Ir.y
          }));
          Ky(K, {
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
              return a(Le);
            }
          });
        }
      };
      Ce(_e, (K) => {
        a(f) && !a(h) && K(xe);
      });
    }
    P($), rn($, (K) => O(T, K), () => a(T)), bn("dragstart", $, (K) => K.preventDefault()), ie("contextmenu", $, M), z(n, $), xt();
  };
  Jt([
    "contextmenu"
  ]);
})();
export {
  E_ as M,
  __tla
};
