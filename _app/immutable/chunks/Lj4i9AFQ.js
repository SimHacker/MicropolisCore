const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./CDYpnzuA.js","./CA9PJL_Y.js"])))=>i.map(i=>d[i]);
var __defProp = Object.defineProperty;
var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
var __publicField = (obj, key, value) => __defNormalProp(obj, typeof key !== "symbol" ? key + "" : key, value);
import { d as kp, a as V, f as re, c as zn, e as cr } from "./BAyo8LJ7.js";
import { o as qr, a as $l } from "./Dc8Kb7To.js";
import { q as Xu, v as vr, u as Ku, G as _p, aX as Sp, h as vs, aP as xp, aY as Tp, aZ as Ep, a_ as Ap, a$ as Ju, Q as Br, Y as Bc, b0 as Pp, r as _, b as Mp, m as Cp, aw as Va, a8 as X, ae as Ot, w as o, a9 as R, b1 as Nt, p as _t, B as ft, t as de, a as St, c as P, s as A, x as ue, aL as nn, b2 as Hr, f as bt, b3 as ua, y as Rp, ak as Ip } from "./CA9PJL_Y.js";
import { d as rn, a as Q, e as Pn, s as ne } from "./D2oPMndJ.js";
import { i as Re } from "./CXdrlzJn.js";
import { b as ln } from "./Tlk7i9BK.js";
import { _ as Lp, p as It, c as Op } from "./BjLvNcFg.js";
import { t as Fp, s as tt, c as mr } from "./DxIA99IJ.js";
import { d as Np, r as Dp, c as Up, C as $c, a as Bp, t as Hs, p as $p, D as Wp, b as zp, P as da } from "./Dammb97A.js";
import { s as ce, r as $t, a as qn, b as $n } from "./C7jpQuc8.js";
import { e as lt, i as ro } from "./CDYpnzuA.js";
import { i as Wl } from "./BSApA5TW.js";
let Q_;
let __tla = (async () => {
  function Jn(t, e, n) {
    Xu(() => {
      var r = vr(() => e(t, n == null ? void 0 : n()) || {});
      if (n && (r == null ? void 0 : r.update)) {
        var i = false, a = {};
        Ku(() => {
          var c = n();
          _p(c), i && Sp(a, c) && (a = c, r.update(c));
        }), i = true;
      }
      if (r == null ? void 0 : r.destroy) return () => r.destroy();
    });
  }
  function fa(t, e = {}, n, r) {
    for (var i in n) {
      var a = n[i];
      e[i] !== a && (n[i] == null ? t.style.removeProperty(i) : t.style.setProperty(i, a, r));
    }
  }
  function At(t, e, n, r) {
    var i = t.__style;
    if (vs || i !== e) {
      var a = Fp(e, r);
      (!vs || a !== t.getAttribute("style")) && (a == null ? t.removeAttribute("style") : t.style.cssText = a), t.__style = e;
    } else r && (Array.isArray(r) ? (fa(t, n == null ? void 0 : n[0], r[0]), fa(t, n == null ? void 0 : n[1], r[1], "important")) : fa(t, n, r));
    return r;
  }
  function xs(t, e, n = false) {
    if (t.multiple) {
      if (e == null) return;
      if (!Tp(e)) return Ep();
      for (var r of t.options) r.selected = e.includes(as(r));
      return;
    }
    for (r of t.options) {
      var i = as(r);
      if (Ap(i, e)) {
        r.selected = true;
        return;
      }
    }
    (!n || e !== void 0) && (t.selectedIndex = -1);
  }
  function No(t) {
    var e = new MutationObserver(() => {
      xs(t, t.__value);
    });
    e.observe(t, {
      childList: true,
      subtree: true,
      attributes: true,
      attributeFilter: [
        "value"
      ]
    }), xp(() => {
      e.disconnect();
    });
  }
  function Hp(t, e, n = e) {
    var r = /* @__PURE__ */ new WeakSet(), i = true;
    Ju(t, "change", (a) => {
      var c = a ? "[selected]" : ":checked", u;
      if (t.multiple) u = [].map.call(t.querySelectorAll(c), as);
      else {
        var f = t.querySelector(c) ?? t.querySelector("option:not([disabled])");
        u = f && as(f);
      }
      n(u), t.__value = u, Br !== null && r.add(Br);
    }), Xu(() => {
      var a = e();
      if (t === document.activeElement) {
        var c = Br;
        if (r.has(c)) return;
      }
      if (xs(t, a, i), i && a === void 0) {
        var u = t.querySelector(":checked");
        u !== null && (a = as(u), n(a));
      }
      t.__value = a, i = false;
    }), No(t);
  }
  function as(t) {
    return "__value" in t ? t.__value : t.value;
  }
  let ha = null;
  function qp() {
    var _a2, _b2;
    if (ha === null) {
      var t = Cp("select");
      t.innerHTML = kp("<option><span>t</span></option>"), ha = ((_b2 = (_a2 = t.firstChild) == null ? void 0 : _a2.firstChild) == null ? void 0 : _b2.nodeType) === 1;
    }
    return ha;
  }
  function Vp(t, e) {
    var n = vs;
    qp() || (Bc(false), t.textContent = "", t.append(Pp("")));
    try {
      e();
    } finally {
      n && (vs ? _(t) : (Bc(true), Mp(t)));
    }
  }
  function Yp(t, e, n = e) {
    var r = /* @__PURE__ */ new WeakSet();
    Ju(t, "input", async (i) => {
      var a = i ? t.defaultValue : t.value;
      if (a = pa(t) ? ma(a) : a, n(a), Br !== null && r.add(Br), await Va(), a !== (a = e())) {
        var c = t.selectionStart, u = t.selectionEnd, f = t.value.length;
        if (t.value = a ?? "", u !== null) {
          var h = t.value.length;
          c === u && u === f && h > f ? (t.selectionStart = h, t.selectionEnd = h) : (t.selectionStart = c, t.selectionEnd = Math.min(u, h));
        }
      }
    }), (vs && t.defaultValue !== t.value || vr(e) == null && t.value) && (n(pa(t) ? ma(t.value) : t.value), Br !== null && r.add(Br)), Ku(() => {
      var i = e();
      if (t === document.activeElement) {
        var a = Br;
        if (r.has(a)) return;
      }
      pa(t) && i === ma(t.value) || t.type === "date" && !i && !t.value || i !== t.value && (t.value = i ?? "");
    });
  }
  function pa(t) {
    var e = t.type;
    return e === "number" || e === "range";
  }
  function ma(t) {
    return t === "" ? null : +t;
  }
  const lr = [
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
  ], Do = "normal";
  function Wi(t) {
    return lr.find((e) => e.id === t) ?? lr.find((e) => e.id === Do);
  }
  function Zu(t) {
    const e = t.engineSpeed === 3 ? 1 : t.engineSpeed === 2 ? 0.3333333333333333 : 0.2;
    return t.ticksPerSecond * t.passes * e / (t.every ?? 1);
  }
  async function jp(t = {}) {
    var _a2, _b2, _c2, _d2, _e2, _f2;
    var e;
    (function() {
      var _a3;
      function s(B) {
        B = B.split("-")[0];
        for (var le = B.split(".").slice(0, 3); le.length < 3; ) le.push("00");
        return le = le.map((Te, Be, Ue) => Te.padStart(2, "0")), le.join("");
      }
      var l = (B) => [
        B / 1e4 | 0,
        (B / 100 | 0) % 100,
        B % 100
      ].join("."), d = 2147483647, p = typeof process < "u" && ((_a3 = process.versions) == null ? void 0 : _a3.node) ? s(process.versions.node) : d;
      if (p < 180300) throw new Error(`This emscripten-generated code requires node v${l(180300)} (detected v${l(p)})`);
      var w = typeof navigator < "u" && navigator.userAgent;
      if (w) {
        var x = w.includes("Safari/") && !w.includes("Chrome/") && w.match(/Version\/(\d+\.?\d*\.?\d*)/) ? s(w.match(/Version\/(\d+\.?\d*\.?\d*)/)[1]) : d;
        if (x < 15e4) throw new Error(`This emscripten-generated code requires Safari v${l(15e4)} (detected v${x})`);
        var C = w.match(/Firefox\/(\d+(?:\.\d+)?)/) ? parseFloat(w.match(/Firefox\/(\d+(?:\.\d+)?)/)[1]) : d;
        if (C < 79) throw new Error(`This emscripten-generated code requires Firefox v79 (detected v${C})`);
        var N = w.match(/Chrome\/(\d+(?:\.\d+)?)/) ? parseFloat(w.match(/Chrome\/(\d+(?:\.\d+)?)/)[1]) : d;
        if (N < 85) throw new Error(`This emscripten-generated code requires Chrome v85 (detected v${N})`);
      }
    })();
    var n = t, r = !!globalThis.window, i = !!globalThis.WorkerGlobalScope, a = ((_b2 = (_a2 = globalThis.process) == null ? void 0 : _a2.versions) == null ? void 0 : _b2.node) && ((_c2 = globalThis.process) == null ? void 0 : _c2.type) != "renderer", c = !r && !a && !i;
    if (a) {
      const { createRequire: s } = await Lp(async () => {
        const { createRequire: l } = await import("./CDYpnzuA.js").then((d) => d._);
        return {
          createRequire: l
        };
      }, __vite__mapDeps([0,1]), import.meta.url);
      var u = s(import.meta.url);
    }
    n.expectedDataFileDownloads || (n.expectedDataFileDownloads = 0), n.expectedDataFileDownloads++, (() => {
      var s = typeof ENVIRONMENT_IS_PTHREAD < "u" && ENVIRONMENT_IS_PTHREAD, l = typeof ENVIRONMENT_IS_WASM_WORKER < "u" && ENVIRONMENT_IS_WASM_WORKER;
      if (s || l) return;
      var d = globalThis.process && globalThis.process.versions && globalThis.process.versions.node && globalThis.process.type != "renderer";
      async function p(w) {
        typeof window == "object" ? window.encodeURIComponent(window.location.pathname.substring(0, window.location.pathname.lastIndexOf("/")) + "/") : typeof process > "u" && typeof location < "u" && encodeURIComponent(location.pathname.substring(0, location.pathname.lastIndexOf("/")) + "/");
        var x = "build/micropolisengine.data", C = "micropolisengine.data", N = n.locateFile ? n.locateFile(C, "") : C, B = w.remote_package_size;
        async function le(Ee, Xe) {
          if (d) {
            var pt = u("fs").readFileSync(Ee);
            return new Uint8Array(pt).buffer;
          }
          n.dataFileDownloads || (n.dataFileDownloads = {});
          try {
            var Rt = await fetch(Ee);
          } catch (ir) {
            throw new Error(`Network Error: ${Ee}`, {
              e: ir
            });
          }
          if (!Rt.ok) throw new Error(`${Rt.status}: ${Rt.url}`);
          const xt = [], Ft = Rt.headers, Yt = Number(Ft.get("Content-Length") || Xe);
          let vn = 0;
          n.setStatus && n.setStatus("Downloading data...");
          const Nn = Rt.body.getReader();
          for (; ; ) {
            var { done: Kt, value: vi } = await Nn.read();
            if (Kt) break;
            xt.push(vi), vn += vi.length, n.dataFileDownloads[Ee] = {
              loaded: vn,
              total: Yt
            };
            let ir = 0, zs = 0;
            for (const Uc of Object.values(n.dataFileDownloads)) ir += Uc.loaded, zs += Uc.total;
            n.setStatus && n.setStatus(`Downloading data... (${ir}/${zs})`);
          }
          const Xi = new Uint8Array(xt.map((ir) => ir.length).reduce((ir, zs) => ir + zs, 0));
          let Dc = 0;
          for (const ir of xt) Xi.set(ir, Dc), Dc += ir.length;
          return Xi.buffer;
        }
        var Te, Be = n.getPreloadedPackage && n.getPreloadedPackage(N, B);
        Be || (Te = le(N, B));
        async function Ue(Ee) {
          function Xe(Ft, Yt) {
            if (!Ft) throw new Error(Yt);
          }
          Ee.FS_createPath("/", "cities", true, true);
          for (var pt of w.files) {
            var Rt = pt.filename;
            Ee.addRunDependency(`fp ${Rt}`);
          }
          async function xt(Ft) {
            Xe(Ft, "Loading data file failed."), Xe(Ft.constructor.name === ArrayBuffer.name, "bad input to processPackageData " + Ft.constructor.name);
            var Yt = new Uint8Array(Ft);
            for (var vn of w.files) {
              var Nn = vn.filename, Kt = Yt.subarray(vn.start, vn.end);
              Ee.FS_createDataFile(Nn, null, Kt, true, true, true), Ee.removeRunDependency(`fp ${Nn}`);
            }
            Ee.removeRunDependency("datafile_build/micropolisengine.data");
          }
          Ee.addRunDependency("datafile_build/micropolisengine.data"), Ee.preloadResults || (Ee.preloadResults = {}), Ee.preloadResults[x] = {
            fromCache: false
          }, Be || (Be = await Te), xt(Be);
        }
        n.calledRun ? Ue(n) : (n.preRun || (n.preRun = []), n.preRun.push(Ue));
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
    })(), (typeof ENVIRONMENT_IS_WASM_WORKER < "u" && ENVIRONMENT_IS_WASM_WORKER || typeof ENVIRONMENT_IS_PTHREAD < "u" && ENVIRONMENT_IS_PTHREAD || typeof ENVIRONMENT_IS_AUDIO_WORKLET < "u" && ENVIRONMENT_IS_AUDIO_WORKLET) && (n.preRun = []);
    var f = n.preRun.slice();
    if (!n.preRun) throw "Module.preRun should exist because file support used it; did a pre-js delete it?";
    f.forEach((s) => {
      if (n.preRun.indexOf(s) < 0) throw "All preRun tasks that exist before user pre-js code should remain after; did you replace Module or modify Module.preRun?";
    });
    var h = (s, l) => {
      throw l;
    }, v = import.meta.url, y = "";
    function m(s) {
      return n.locateFile ? n.locateFile(s, y) : y + s;
    }
    var k, E;
    if (a) {
      if (!(((_e2 = (_d2 = globalThis.process) == null ? void 0 : _d2.versions) == null ? void 0 : _e2.node) && ((_f2 = globalThis.process) == null ? void 0 : _f2.type) != "renderer")) throw new Error("not compiled for this environment (did you build to HTML and try to run it not on the web, or set ENVIRONMENT to something - like node - and run it someplace else - like on the web?)");
      var b = u("node:fs");
      v.startsWith("file:") && (y = u("node:path").dirname(u("node:url").fileURLToPath(v)) + "/"), E = (l) => {
        l = I(l) ? new URL(l) : l;
        var d = b.readFileSync(l);
        return S(Buffer.isBuffer(d)), d;
      }, k = async (l, d = true) => {
        l = I(l) ? new URL(l) : l;
        var p = b.readFileSync(l, d ? void 0 : "utf8");
        return S(d ? Buffer.isBuffer(p) : typeof p == "string"), p;
      }, process.argv.length > 1 && process.argv[1].replace(/\\/g, "/"), process.argv.slice(2), h = (l, d) => {
        throw process.exitCode = l, d;
      };
    } else if (!c) if (r || i) {
      try {
        y = new URL(".", v).href;
      } catch {
      }
      if (!(globalThis.window || globalThis.WorkerGlobalScope)) throw new Error("not compiled for this environment (did you build to HTML and try to run it not on the web, or set ENVIRONMENT to something - like node - and run it someplace else - like on the web?)");
      i && (E = (s) => {
        var l = new XMLHttpRequest();
        return l.open("GET", s, false), l.responseType = "arraybuffer", l.send(null), new Uint8Array(l.response);
      }), k = async (s) => {
        S(!I(s), "readAsync does not work with file:// URLs");
        var l = await fetch(s, {
          credentials: "same-origin"
        });
        if (l.ok) return l.arrayBuffer();
        throw new Error(l.status + " : " + l.url);
      };
    } else throw new Error("environment detection error");
    var M = console.log.bind(console), L = console.error.bind(console);
    S(!c, "shell environment detected but not enabled at build time.  Add `shell` to `-sENVIRONMENT` to enable.");
    var T;
    globalThis.WebAssembly || L("no native wasm support detected");
    var U = false;
    function S(s, l) {
      s || pe("Assertion failed" + (l ? ": " + l : ""));
    }
    var I = (s) => s.startsWith("file://");
    function O() {
      var s = aa();
      S((s & 3) == 0), s == 0 && (s += 4), Y[s >> 2] = 34821223, Y[s + 4 >> 2] = 2310721022, Y[0] = 1668509029;
    }
    function H() {
      if (!U) {
        var s = aa();
        s == 0 && (s += 4);
        var l = Y[s >> 2], d = Y[s + 4 >> 2];
        (l != 34821223 || d != 2310721022) && pe(`Stack overflow! Stack cookie has been overwritten at ${Ve(s)}, expected hex dwords 0x89BACDFE and 0x2135467, but received ${Ve(d)} ${Ve(l)}`), Y[0] != 1668509029 && pe("Runtime error: The application has corrupted its heap memory area (address zero)!");
      }
    }
    (() => {
      var s = new Int16Array(1), l = new Int8Array(s.buffer);
      s[0] = 25459, (l[0] !== 115 || l[1] !== 99) && pe("Runtime error: expected the system to be little-endian! (Run with -sSUPPORT_BIG_ENDIAN to bypass)");
    })();
    function W(s) {
      Object.getOwnPropertyDescriptor(n, s) || Object.defineProperty(n, s, {
        configurable: true,
        set() {
          pe(`Attempt to set \`Module.${s}\` after it has already been processed.  This can happen, for example, when code is injected via '--post-js' rather than '--pre-js'`);
        }
      });
    }
    function me(s) {
      return () => S(false, `call to '${s}' via reference taken before Wasm module initialization`);
    }
    function ve(s) {
      Object.getOwnPropertyDescriptor(n, s) && pe(`\`Module.${s}\` was supplied but \`${s}\` not included in INCOMING_MODULE_JS_API`);
    }
    function Se(s) {
      return s === "FS_createPath" || s === "FS_createDataFile" || s === "FS_createPreloadedFile" || s === "FS_preloadFile" || s === "FS_unlink" || s === "addRunDependency" || s === "FS_createLazyFile" || s === "FS_createDevice" || s === "removeRunDependency";
    }
    function ee(s) {
      fe(s);
    }
    function fe(s) {
      Object.getOwnPropertyDescriptor(n, s) || Object.defineProperty(n, s, {
        configurable: true,
        get() {
          var l = `'${s}' was not exported. add it to EXPORTED_RUNTIME_METHODS (see the Emscripten FAQ)`;
          Se(s) && (l += ". Alternatively, forcing filesystem support (-sFORCE_FILESYSTEM) can export this for you"), pe(l);
        }
      });
    }
    var Ae, he, Le = false;
    function oe() {
      var s = Ws.buffer;
      Ce = new Int8Array(s), te = new Int16Array(s), De = new Uint8Array(s), n.HEAPU16 = ae = new Uint16Array(s), ie = new Int32Array(s), Y = new Uint32Array(s), st = new Float32Array(s), G = new Float64Array(s), Ie = new BigInt64Array(s), qe = new BigUint64Array(s);
    }
    S(globalThis.Int32Array && globalThis.Float64Array && Int32Array.prototype.subarray && Int32Array.prototype.set, "JS engine does not provide full typed array support");
    function ge() {
      if (n.preRun) for (typeof n.preRun == "function" && (n.preRun = [
        n.preRun
      ]); n.preRun.length; ) xe(n.preRun.shift());
      W("preRun"), $e(j);
    }
    function we() {
      S(!Le), Le = true, H(), !n.noFSInit && !g.initialized && g.init(), gi.__wasm_call_ctors(), g.ignorePermissions = false;
    }
    function Pe() {
      if (H(), n.postRun) for (typeof n.postRun == "function" && (n.postRun = [
        n.postRun
      ]); n.postRun.length; ) Ze(n.postRun.shift());
      W("postRun"), $e(ot);
    }
    function pe(s) {
      var _a3;
      (_a3 = n.onAbort) == null ? void 0 : _a3.call(n, s), s = `Aborted(${s})`, L(s), U = true;
      var l = new WebAssembly.RuntimeError(s);
      throw he == null ? void 0 : he(l), l;
    }
    function z(s, l) {
      return (...d) => {
        S(Le, `native function \`${s}\` called before runtime initialization`);
        var p = gi[s];
        return S(p, `exported native function \`${s}\` not found`), S(d.length <= l, `native function \`${s}\` called with ${d.length} args but expects ${l}`), p(...d);
      };
    }
    var Z;
    function ye() {
      return n.locateFile ? m("micropolisengine.wasm") : new URL("" + new URL("../assets/micropolisengine.B441rtZA.wasm", import.meta.url).href, import.meta.url).href;
    }
    function ke(s) {
      if (s == Z && T) return new Uint8Array(T);
      if (E) return E(s);
      throw "both async and sync fetching of the wasm failed";
    }
    async function q(s) {
      if (!T) try {
        var l = await k(s);
        return new Uint8Array(l);
      } catch {
      }
      return ke(s);
    }
    async function Oe(s, l) {
      try {
        var d = await q(s), p = await WebAssembly.instantiate(d, l);
        return p;
      } catch (w) {
        L(`failed to asynchronously prepare wasm: ${w}`), I(s) && L(`warning: Loading from a file URI (${s}) is not supported in most browsers. See https://emscripten.org/docs/getting_started/FAQ.html#how-do-i-run-a-local-webserver-for-testing-why-does-my-program-stall-in-downloading-or-preparing`), pe(w);
      }
    }
    async function He(s, l, d) {
      if (!s && !a) try {
        var p = fetch(l, {
          credentials: "same-origin"
        }), w = await WebAssembly.instantiateStreaming(p, d);
        return w;
      } catch (x) {
        L(`wasm streaming compile failed: ${x}`), L("falling back to ArrayBuffer instantiation");
      }
      return Oe(l, d);
    }
    function je() {
      var s = {
        env: Fc,
        wasi_snapshot_preview1: Fc
      };
      return s;
    }
    async function K() {
      function s(C, N) {
        return gi = C.exports, yp(gi), oe(), gi;
      }
      var l = n;
      function d(C) {
        return S(n === l, "the Module object should not be replaced during async compilation - perhaps the order of HTML elements is wrong?"), l = null, s(C.instance);
      }
      var p = je();
      if (n.instantiateWasm) return new Promise((C, N) => {
        try {
          n.instantiateWasm(p, (B, le) => {
            C(s(B, le));
          });
        } catch (B) {
          L(`Module.instantiateWasm callback failed with error: ${B}`), N(B);
        }
      });
      Z ?? (Z = ye());
      var w = await He(T, Z, p), x = d(w);
      return x;
    }
    class D {
      constructor(l) {
        __publicField(this, "name", "ExitStatus");
        this.message = `Program terminated with exit(${l})`, this.status = l;
      }
    }
    var te, ie, Ie, Ce, st, G, ae, Y, qe, De, $e = (s) => {
      for (; s.length > 0; ) s.shift()(n);
    }, ot = [], Ze = (s) => ot.push(s), j = [], xe = (s) => j.push(s), We = true;
    function Ve(s) {
      return S(typeof s == "number", `ptrToString expects a number, got ${typeof s}`), s >>>= 0, "0x" + s.toString(16).padStart(8, "0");
    }
    var ct = (s) => {
      ct.shown || (ct.shown = {}), ct.shown[s] || (ct.shown[s] = 1, a && (s = "warning: " + s), L(s));
    }, gt = globalThis.TextDecoder && new TextDecoder(), Me = (s, l, d, p) => {
      var w = l + d;
      if (p) return w;
      for (; s[l] && !(l >= w); ) ++l;
      return l;
    }, _e = (s, l = 0, d, p) => {
      var w = Me(s, l, d, p);
      if (w - l > 16 && s.buffer && gt) return gt.decode(s.subarray(l, w));
      for (var x = ""; l < w; ) {
        var C = s[l++];
        if (!(C & 128)) {
          x += String.fromCharCode(C);
          continue;
        }
        var N = s[l++] & 63;
        if ((C & 224) == 192) {
          x += String.fromCharCode((C & 31) << 6 | N);
          continue;
        }
        var B = s[l++] & 63;
        if ((C & 240) == 224 ? C = (C & 15) << 12 | N << 6 | B : ((C & 248) != 240 && ct(`Invalid UTF-8 leading byte ${Ve(C)} encountered when deserializing a UTF-8 string in wasm memory to a JS string!`), C = (C & 7) << 18 | N << 12 | B << 6 | s[l++] & 63), C < 65536) x += String.fromCharCode(C);
        else {
          var le = C - 65536;
          x += String.fromCharCode(55296 | le >> 10, 56320 | le & 1023);
        }
      }
      return x;
    }, rt = (s, l, d) => (S(typeof s == "number", `UTF8ToString expects a number (got ${typeof s})`), s ? _e(De, s, l, d) : ""), jt = (s, l, d, p) => pe(`Assertion failed: ${rt(s)}, at: ` + [
      l ? rt(l) : "unknown filename",
      d,
      p ? rt(p) : "unknown function"
    ]);
    class yt {
      constructor(l) {
        this.excPtr = l, this.ptr = l - 24;
      }
      set_type(l) {
        Y[this.ptr + 4 >> 2] = l;
      }
      get_type() {
        return Y[this.ptr + 4 >> 2];
      }
      set_destructor(l) {
        Y[this.ptr + 8 >> 2] = l;
      }
      get_destructor() {
        return Y[this.ptr + 8 >> 2];
      }
      set_caught(l) {
        l = l ? 1 : 0, Ce[this.ptr + 12] = l;
      }
      get_caught() {
        return Ce[this.ptr + 12] != 0;
      }
      set_rethrown(l) {
        l = l ? 1 : 0, Ce[this.ptr + 13] = l;
      }
      get_rethrown() {
        return Ce[this.ptr + 13] != 0;
      }
      init(l, d) {
        this.set_adjusted_ptr(0), this.set_type(l), this.set_destructor(d);
      }
      set_adjusted_ptr(l) {
        Y[this.ptr + 16 >> 2] = l;
      }
      get_adjusted_ptr() {
        return Y[this.ptr + 16 >> 2];
      }
    }
    var Gt = (s, l, d) => {
      var p = new yt(s);
      p.init(l, d), S(false, "Exception thrown, but exception catching is not enabled. Compile with -sNO_DISABLE_EXCEPTION_CATCHING or -sEXCEPTION_CATCHING_ALLOWED=[..] to catch.");
    }, Wt = () => {
      S(kt.varargs != null);
      var s = ie[+kt.varargs >> 2];
      return kt.varargs += 4, s;
    }, qt = Wt, Qe = {
      isAbs: (s) => s.charAt(0) === "/",
      splitPath: (s) => {
        var l = /^(\/?|)([\s\S]*?)((?:\.{1,2}|[^\/]+?|)(\.[^.\/]*|))(?:[\/]*)$/;
        return l.exec(s).slice(1);
      },
      normalizeArray: (s, l) => {
        for (var d = 0, p = s.length - 1; p >= 0; p--) {
          var w = s[p];
          w === "." ? s.splice(p, 1) : w === ".." ? (s.splice(p, 1), d++) : d && (s.splice(p, 1), d--);
        }
        if (l) for (; d; d--) s.unshift("..");
        return s;
      },
      normalize: (s) => {
        var l = Qe.isAbs(s), d = s.slice(-1) === "/";
        return s = Qe.normalizeArray(s.split("/").filter((p) => !!p), !l).join("/"), !s && !l && (s = "."), s && d && (s += "/"), (l ? "/" : "") + s;
      },
      dirname: (s) => {
        var l = Qe.splitPath(s), d = l[0], p = l[1];
        return !d && !p ? "." : (p && (p = p.slice(0, -1)), d + p);
      },
      basename: (s) => s && s.match(/([^\/]+|\/)\/*$/)[1],
      join: (...s) => Qe.normalize(s.join("/")),
      join2: (s, l) => Qe.normalize(s + "/" + l)
    }, sn = () => {
      if (a) {
        var s = u("node:crypto");
        return (l) => s.randomFillSync(l);
      }
      return (l) => (crypto.getRandomValues(l), 0);
    }, yn = (s) => (yn = sn())(s), Qt = {
      resolve: (...s) => {
        for (var l = "", d = false, p = s.length - 1; p >= -1 && !d; p--) {
          var w = p >= 0 ? s[p] : g.cwd();
          if (typeof w != "string") throw new TypeError("Arguments to path.resolve must be strings");
          if (!w) return "";
          l = w + "/" + l, d = Qe.isAbs(w);
        }
        return l = Qe.normalizeArray(l.split("/").filter((x) => !!x), !d).join("/"), (d ? "/" : "") + l || ".";
      },
      relative: (s, l) => {
        s = Qt.resolve(s).slice(1), l = Qt.resolve(l).slice(1);
        function d(le) {
          for (var Te = 0; Te < le.length && le[Te] === ""; Te++) ;
          for (var Be = le.length - 1; Be >= 0 && le[Be] === ""; Be--) ;
          return Te > Be ? [] : le.slice(Te, Be - Te + 1);
        }
        for (var p = d(s.split("/")), w = d(l.split("/")), x = Math.min(p.length, w.length), C = x, N = 0; N < x; N++) if (p[N] !== w[N]) {
          C = N;
          break;
        }
        for (var B = [], N = C; N < p.length; N++) B.push("..");
        return B = B.concat(w.slice(C)), B.join("/");
      }
    }, bn = [], Xt = (s) => {
      for (var l = 0, d = 0; d < s.length; ++d) {
        var p = s.charCodeAt(d);
        p <= 127 ? l++ : p <= 2047 ? l += 2 : p >= 55296 && p <= 57343 ? (l += 4, ++d) : l += 3;
      }
      return l;
    }, wn = (s, l, d, p) => {
      if (S(typeof s == "string", `stringToUTF8Array expects a string (got ${typeof s})`), !(p > 0)) return 0;
      for (var w = d, x = d + p - 1, C = 0; C < s.length; ++C) {
        var N = s.codePointAt(C);
        if (N <= 127) {
          if (d >= x) break;
          l[d++] = N;
        } else if (N <= 2047) {
          if (d + 1 >= x) break;
          l[d++] = 192 | N >> 6, l[d++] = 128 | N & 63;
        } else if (N <= 65535) {
          if (d + 2 >= x) break;
          l[d++] = 224 | N >> 12, l[d++] = 128 | N >> 6 & 63, l[d++] = 128 | N & 63;
        } else {
          if (d + 3 >= x) break;
          N > 1114111 && ct(`Invalid Unicode code point ${Ve(N)} encountered when serializing a JS string to a UTF-8 string in wasm memory! (Valid unicode code points should be in range 0-0x10FFFF).`), l[d++] = 240 | N >> 18, l[d++] = 128 | N >> 12 & 63, l[d++] = 128 | N >> 6 & 63, l[d++] = 128 | N & 63, C++;
        }
      }
      return l[d] = 0, d - w;
    }, kn = (s, l, d) => {
      var p = Xt(s) + 1, w = new Array(p), x = wn(s, w, 0, w.length);
      return w.length = x, w;
    }, dr = () => {
      var _a3;
      if (!bn.length) {
        var s = null;
        if (a) {
          var l = 256, d = Buffer.alloc(l), p = 0, w = process.stdin.fd;
          try {
            p = b.readSync(w, d, 0, l);
          } catch (x) {
            if (x.toString().includes("EOF")) p = 0;
            else throw x;
          }
          p > 0 && (s = d.slice(0, p).toString("utf-8"));
        } else ((_a3 = globalThis.window) == null ? void 0 : _a3.prompt) && (s = window.prompt("Input: "), s !== null && (s += `
`));
        if (!s) return null;
        bn = kn(s);
      }
      return bn.shift();
    }, mn = {
      ttys: [],
      init() {
      },
      shutdown() {
      },
      register(s, l) {
        mn.ttys[s] = {
          input: [],
          output: [],
          ops: l
        }, g.registerDevice(s, mn.stream_ops);
      },
      stream_ops: {
        open(s) {
          var l = mn.ttys[s.node.rdev];
          if (!l) throw new g.ErrnoError(43);
          s.tty = l, s.seekable = false;
        },
        close(s) {
          s.tty.ops.fsync(s.tty);
        },
        fsync(s) {
          s.tty.ops.fsync(s.tty);
        },
        read(s, l, d, p, w) {
          if (!s.tty || !s.tty.ops.get_char) throw new g.ErrnoError(60);
          for (var x = 0, C = 0; C < p; C++) {
            var N;
            try {
              N = s.tty.ops.get_char(s.tty);
            } catch {
              throw new g.ErrnoError(29);
            }
            if (N === void 0 && x === 0) throw new g.ErrnoError(6);
            if (N == null) break;
            x++, l[d + C] = N;
          }
          return x && (s.node.atime = Date.now()), x;
        },
        write(s, l, d, p, w) {
          if (!s.tty || !s.tty.ops.put_char) throw new g.ErrnoError(60);
          try {
            for (var x = 0; x < p; x++) s.tty.ops.put_char(s.tty, l[d + x]);
          } catch {
            throw new g.ErrnoError(29);
          }
          return p && (s.node.mtime = s.node.ctime = Date.now()), x;
        }
      },
      default_tty_ops: {
        get_char(s) {
          return dr();
        },
        put_char(s, l) {
          l === null || l === 10 ? (M(_e(s.output)), s.output = []) : l != 0 && s.output.push(l);
        },
        fsync(s) {
          var _a3;
          ((_a3 = s.output) == null ? void 0 : _a3.length) > 0 && (M(_e(s.output)), s.output = []);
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
        ioctl_tcsets(s, l, d) {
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
          l === null || l === 10 ? (L(_e(s.output)), s.output = []) : l != 0 && s.output.push(l);
        },
        fsync(s) {
          var _a3;
          ((_a3 = s.output) == null ? void 0 : _a3.length) > 0 && (L(_e(s.output)), s.output = []);
        }
      }
    }, at = (s) => {
      pe("internal error: mmapAlloc called but `emscripten_builtin_memalign` native symbol not exported");
    }, Ne = {
      ops_table: null,
      mount(s) {
        return Ne.createNode(null, "/", 16895, 0);
      },
      createNode(s, l, d, p) {
        if (g.isBlkdev(d) || g.isFIFO(d)) throw new g.ErrnoError(63);
        Ne.ops_table || (Ne.ops_table = {
          dir: {
            node: {
              getattr: Ne.node_ops.getattr,
              setattr: Ne.node_ops.setattr,
              lookup: Ne.node_ops.lookup,
              mknod: Ne.node_ops.mknod,
              rename: Ne.node_ops.rename,
              unlink: Ne.node_ops.unlink,
              rmdir: Ne.node_ops.rmdir,
              readdir: Ne.node_ops.readdir,
              symlink: Ne.node_ops.symlink
            },
            stream: {
              llseek: Ne.stream_ops.llseek
            }
          },
          file: {
            node: {
              getattr: Ne.node_ops.getattr,
              setattr: Ne.node_ops.setattr
            },
            stream: {
              llseek: Ne.stream_ops.llseek,
              read: Ne.stream_ops.read,
              write: Ne.stream_ops.write,
              mmap: Ne.stream_ops.mmap,
              msync: Ne.stream_ops.msync
            }
          },
          link: {
            node: {
              getattr: Ne.node_ops.getattr,
              setattr: Ne.node_ops.setattr,
              readlink: Ne.node_ops.readlink
            },
            stream: {}
          },
          chrdev: {
            node: {
              getattr: Ne.node_ops.getattr,
              setattr: Ne.node_ops.setattr
            },
            stream: g.chrdev_stream_ops
          }
        });
        var w = g.createNode(s, l, d, p);
        return g.isDir(w.mode) ? (w.node_ops = Ne.ops_table.dir.node, w.stream_ops = Ne.ops_table.dir.stream, w.contents = {}) : g.isFile(w.mode) ? (w.node_ops = Ne.ops_table.file.node, w.stream_ops = Ne.ops_table.file.stream, w.usedBytes = 0, w.contents = Ne.emptyFileContents ?? (Ne.emptyFileContents = new Uint8Array(0))) : g.isLink(w.mode) ? (w.node_ops = Ne.ops_table.link.node, w.stream_ops = Ne.ops_table.link.stream) : g.isChrdev(w.mode) && (w.node_ops = Ne.ops_table.chrdev.node, w.stream_ops = Ne.ops_table.chrdev.stream), w.atime = w.mtime = w.ctime = Date.now(), s && (s.contents[l] = w, s.atime = s.mtime = s.ctime = w.atime), w;
      },
      getFileDataAsTypedArray(s) {
        return S(g.isFile(s.mode), "getFileDataAsTypedArray called on non-file"), s.contents.subarray(0, s.usedBytes);
      },
      expandFileStorage(s, l) {
        var d = s.contents.length;
        if (!(d >= l)) {
          var p = 1024 * 1024;
          l = Math.max(l, d * (d < p ? 2 : 1.125) >>> 0), d && (l = Math.max(l, 256));
          var w = Ne.getFileDataAsTypedArray(s);
          s.contents = new Uint8Array(l), s.contents.set(w);
        }
      },
      resizeFileStorage(s, l) {
        if (s.usedBytes != l) {
          var d = s.contents;
          s.contents = new Uint8Array(l), s.contents.set(d.subarray(0, Math.min(l, s.usedBytes))), s.usedBytes = l;
        }
      },
      node_ops: {
        getattr(s) {
          var l = {};
          return l.dev = g.isChrdev(s.mode) ? s.id : 1, l.ino = s.id, l.mode = s.mode, l.nlink = 1, l.uid = 0, l.gid = 0, l.rdev = s.rdev, g.isDir(s.mode) ? l.size = 4096 : g.isFile(s.mode) ? l.size = s.usedBytes : g.isLink(s.mode) ? l.size = s.link.length : l.size = 0, l.atime = new Date(s.atime), l.mtime = new Date(s.mtime), l.ctime = new Date(s.ctime), l.blksize = 4096, l.blocks = Math.ceil(l.size / l.blksize), l;
        },
        setattr(s, l) {
          for (const d of [
            "mode",
            "atime",
            "mtime",
            "ctime"
          ]) l[d] != null && (s[d] = l[d]);
          l.size !== void 0 && Ne.resizeFileStorage(s, l.size);
        },
        lookup(s, l) {
          throw new g.ErrnoError(44);
        },
        mknod(s, l, d, p) {
          return Ne.createNode(s, l, d, p);
        },
        rename(s, l, d) {
          var p;
          try {
            p = g.lookupNode(l, d);
          } catch {
          }
          if (p) {
            if (g.isDir(s.mode)) for (var w in p.contents) throw new g.ErrnoError(55);
            g.hashRemoveNode(p);
          }
          delete s.parent.contents[s.name], l.contents[d] = s, s.name = d, l.ctime = l.mtime = s.parent.ctime = s.parent.mtime = Date.now();
        },
        unlink(s, l) {
          delete s.contents[l], s.ctime = s.mtime = Date.now();
        },
        rmdir(s, l) {
          var d = g.lookupNode(s, l);
          for (var p in d.contents) throw new g.ErrnoError(55);
          delete s.contents[l], s.ctime = s.mtime = Date.now();
        },
        readdir(s) {
          return [
            ".",
            "..",
            ...Object.keys(s.contents)
          ];
        },
        symlink(s, l, d) {
          var p = Ne.createNode(s, l, 41471, 0);
          return p.link = d, p;
        },
        readlink(s) {
          if (!g.isLink(s.mode)) throw new g.ErrnoError(28);
          return s.link;
        }
      },
      stream_ops: {
        read(s, l, d, p, w) {
          var x = s.node.contents;
          if (w >= s.node.usedBytes) return 0;
          var C = Math.min(s.node.usedBytes - w, p);
          return S(C >= 0), l.set(x.subarray(w, w + C), d), C;
        },
        write(s, l, d, p, w, x) {
          if (S(l.subarray, "FS.write expects a TypedArray"), l.buffer === Ce.buffer && (x = false), !p) return 0;
          var C = s.node;
          return C.mtime = C.ctime = Date.now(), x ? (S(w === 0, "canOwn must imply no weird position inside the file"), C.contents = l.subarray(d, d + p), C.usedBytes = p) : C.usedBytes === 0 && w === 0 ? (C.contents = l.slice(d, d + p), C.usedBytes = p) : (Ne.expandFileStorage(C, w + p), C.contents.set(l.subarray(d, d + p), w), C.usedBytes = Math.max(C.usedBytes, w + p)), p;
        },
        llseek(s, l, d) {
          var p = l;
          if (d === 1 ? p += s.position : d === 2 && g.isFile(s.node.mode) && (p += s.node.usedBytes), p < 0) throw new g.ErrnoError(28);
          return p;
        },
        mmap(s, l, d, p, w) {
          if (!g.isFile(s.node.mode)) throw new g.ErrnoError(43);
          var x, C, N = s.node.contents;
          if (!(w & 2) && N.buffer === Ce.buffer) C = false, x = N.byteOffset;
          else {
            if (C = true, x = at(), !x) throw new g.ErrnoError(48);
            N && ((d > 0 || d + l < N.length) && (N.subarray ? N = N.subarray(d, d + l) : N = Array.prototype.slice.call(N, d, d + l)), Ce.set(N, x));
          }
          return {
            ptr: x,
            allocated: C
          };
        },
        msync(s, l, d, p, w) {
          return Ne.stream_ops.write(s, l, 0, p, d, false), 0;
        }
      }
    }, Vt = (s) => {
      if (typeof s != "string") return s;
      var l = {
        r: 0,
        "r+": 2,
        w: 577,
        "w+": 578,
        a: 1089,
        "a+": 1090
      }, d = l[s];
      if (typeof d > "u") throw new Error(`Unknown file open mode: ${s}`);
      return d;
    }, dn = (s) => (typeof s == "string" && (s = kn(s)), s.subarray || (s = new Uint8Array(s)), s), on = (s, l) => {
      var d = 0;
      return s && (d |= 365), l && (d |= 146), d;
    }, fi = (s) => rt(Lc(s)), Yn = {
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
    }, Yr = async (s) => {
      var l = await k(s);
      return S(l, `Loading data file "${s}" failed (no arrayBuffer).`), new Uint8Array(l);
    }, br = (...s) => g.createDataFile(...s), $ = (s) => {
      for (var l = s; ; ) {
        if (!et[s]) return s;
        s = l + Math.random();
      }
    }, se = 0, Fe = null, et = {}, it = null, Ke = (s) => {
      var _a3;
      if (se--, (_a3 = n.monitorRunDependencies) == null ? void 0 : _a3.call(n, se), S(s, "removeRunDependency requires an ID"), S(et[s]), delete et[s], se == 0 && (it !== null && (clearInterval(it), it = null), Fe)) {
        var l = Fe;
        Fe = null, l();
      }
    }, vt = (s) => {
      var _a3, _b3;
      se++, (_a3 = n.monitorRunDependencies) == null ? void 0 : _a3.call(n, se), S(s, "addRunDependency requires an ID"), S(!et[s]), et[s] = 1, it === null && globalThis.setInterval && (it = setInterval(() => {
        if (U) {
          clearInterval(it), it = null;
          return;
        }
        var l = false;
        for (var d in et) l || (l = true, L("still waiting on run dependencies:")), L(`dependency: ${d}`);
        l && L("(end of list)");
      }, 1e4), (_b3 = it.unref) == null ? void 0 : _b3.call(it));
    }, wt = [], Jt = async (s, l) => {
      typeof Browser < "u" && Browser.init();
      for (var d of wt) if (d.canHandle(l)) return S(d.handle.constructor.name === "AsyncFunction", "Filesystem plugin handlers must be async functions (See #24914)"), d.handle(s, l);
      return s;
    }, Mt = async (s, l, d, p, w, x, C, N) => {
      var B = l ? Qt.resolve(Qe.join2(s, l)) : s, le = $(`cp ${B}`);
      vt(le);
      try {
        var Te = d;
        typeof d == "string" && (Te = await Yr(d)), Te = await Jt(Te, B), N == null ? void 0 : N(), x || br(s, l, Te, p, w, C);
      } finally {
        Ke(le);
      }
    }, Cn = (s, l, d, p, w, x, C, N, B, le) => {
      Mt(s, l, d, p, w, N, B, le).then(x).catch(C);
    }, g = {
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
          super(Le ? fi(s) : "");
          __publicField(this, "name", "ErrnoError");
          this.errno = s;
          for (var l in Yn) if (Yn[l] === s) {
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
        constructor(s, l, d, p) {
          __publicField(this, "node_ops", {});
          __publicField(this, "stream_ops", {});
          __publicField(this, "readMode", 365);
          __publicField(this, "writeMode", 146);
          __publicField(this, "mounted", null);
          s || (s = this), this.parent = s, this.mount = s.mount, this.id = g.nextInode++, this.name = l, this.mode = d, this.rdev = p, this.atime = this.mtime = this.ctime = Date.now();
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
          return g.isDir(this.mode);
        }
        get isDevice() {
          return g.isChrdev(this.mode);
        }
      },
      lookupPath(s, l = {}) {
        if (!s) throw new g.ErrnoError(44);
        l.follow_mount ?? (l.follow_mount = true), Qe.isAbs(s) || (s = g.cwd() + "/" + s);
        e: for (var d = 0; d < 40; d++) {
          for (var p = s.split("/").filter((le) => !!le), w = g.root, x = "/", C = 0; C < p.length; C++) {
            var N = C === p.length - 1;
            if (N && l.parent) break;
            if (p[C] !== ".") {
              if (p[C] === "..") {
                if (x = Qe.dirname(x), g.isRoot(w)) {
                  s = x + "/" + p.slice(C + 1).join("/"), d--;
                  continue e;
                } else w = w.parent;
                continue;
              }
              x = Qe.join2(x, p[C]);
              try {
                w = g.lookupNode(w, p[C]);
              } catch (le) {
                if ((le == null ? void 0 : le.errno) === 44 && N && l.noent_okay) return {
                  path: x
                };
                throw le;
              }
              if (g.isMountpoint(w) && (!N || l.follow_mount) && (w = w.mounted.root), g.isLink(w.mode) && (!N || l.follow)) {
                if (!w.node_ops.readlink) throw new g.ErrnoError(52);
                var B = w.node_ops.readlink(w);
                Qe.isAbs(B) || (B = Qe.dirname(x) + "/" + B), s = B + "/" + p.slice(C + 1).join("/");
                continue e;
              }
            }
          }
          return {
            path: x,
            node: w
          };
        }
        throw new g.ErrnoError(32);
      },
      getPath(s) {
        for (var l; ; ) {
          if (g.isRoot(s)) {
            var d = s.mount.mountpoint;
            return l ? d[d.length - 1] !== "/" ? `${d}/${l}` : d + l : d;
          }
          l = l ? `${s.name}/${l}` : s.name, s = s.parent;
        }
      },
      hashName(s, l) {
        for (var d = 0, p = 0; p < l.length; p++) d = (d << 5) - d + l.charCodeAt(p) | 0;
        return (s + d >>> 0) % g.nameTable.length;
      },
      hashAddNode(s) {
        var l = g.hashName(s.parent.id, s.name);
        s.name_next = g.nameTable[l], g.nameTable[l] = s;
      },
      hashRemoveNode(s) {
        var l = g.hashName(s.parent.id, s.name);
        if (g.nameTable[l] === s) g.nameTable[l] = s.name_next;
        else for (var d = g.nameTable[l]; d; ) {
          if (d.name_next === s) {
            d.name_next = s.name_next;
            break;
          }
          d = d.name_next;
        }
      },
      lookupNode(s, l) {
        var d = g.mayLookup(s);
        if (d) throw new g.ErrnoError(d);
        for (var p = g.hashName(s.id, l), w = g.nameTable[p]; w; w = w.name_next) {
          var x = w.name;
          if (w.parent.id === s.id && x === l) return w;
        }
        return g.lookup(s, l);
      },
      createNode(s, l, d, p) {
        S(typeof s == "object");
        var w = new g.FSNode(s, l, d, p);
        return g.hashAddNode(w), w;
      },
      destroyNode(s) {
        g.hashRemoveNode(s);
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
        return g.ignorePermissions ? 0 : l.includes("r") && !(s.mode & 292) || l.includes("w") && !(s.mode & 146) || l.includes("x") && !(s.mode & 73) ? 2 : 0;
      },
      mayLookup(s) {
        if (!g.isDir(s.mode)) return 54;
        var l = g.nodePermissions(s, "x");
        return l || (s.node_ops.lookup ? 0 : 2);
      },
      mayCreate(s, l) {
        if (!g.isDir(s.mode)) return 54;
        try {
          var d = g.lookupNode(s, l);
          return 20;
        } catch {
        }
        return g.nodePermissions(s, "wx");
      },
      mayDelete(s, l, d) {
        var p;
        try {
          p = g.lookupNode(s, l);
        } catch (x) {
          return x.errno;
        }
        var w = g.nodePermissions(s, "wx");
        if (w) return w;
        if (d) {
          if (!g.isDir(p.mode)) return 54;
          if (g.isRoot(p) || g.getPath(p) === g.cwd()) return 10;
        } else if (g.isDir(p.mode)) return 31;
        return 0;
      },
      mayOpen(s, l) {
        if (!s) return 44;
        if (g.isLink(s.mode)) return 32;
        var d = g.flagsToPermissionString(l);
        return g.isDir(s.mode) && (d !== "r" || l & 576) ? 31 : g.nodePermissions(s, d);
      },
      checkOpExists(s, l) {
        if (!s) throw new g.ErrnoError(l);
        return s;
      },
      MAX_OPEN_FDS: 4096,
      nextfd() {
        for (var s = 0; s <= g.MAX_OPEN_FDS; s++) if (!g.streams[s]) return s;
        throw new g.ErrnoError(33);
      },
      getStreamChecked(s) {
        var l = g.getStream(s);
        if (!l) throw new g.ErrnoError(8);
        return l;
      },
      getStream: (s) => g.streams[s],
      createStream(s, l = -1) {
        return S(l >= -1), s = Object.assign(new g.FSStream(), s), l == -1 && (l = g.nextfd()), s.fd = l, g.streams[l] = s, s;
      },
      closeStream(s) {
        g.streams[s] = null;
      },
      dupStream(s, l = -1) {
        var _a3, _b3;
        var d = g.createStream(s, l);
        return (_b3 = (_a3 = d.stream_ops) == null ? void 0 : _a3.dup) == null ? void 0 : _b3.call(_a3, d), d;
      },
      doSetAttr(s, l, d) {
        var p = s == null ? void 0 : s.stream_ops.setattr, w = p ? s : l;
        p ?? (p = l.node_ops.setattr), g.checkOpExists(p, 63), p(w, d);
      },
      chrdev_stream_ops: {
        open(s) {
          var _a3, _b3;
          var l = g.getDevice(s.node.rdev);
          s.stream_ops = l.stream_ops, (_b3 = (_a3 = s.stream_ops).open) == null ? void 0 : _b3.call(_a3, s);
        },
        llseek() {
          throw new g.ErrnoError(70);
        }
      },
      major: (s) => s >> 8,
      minor: (s) => s & 255,
      makedev: (s, l) => s << 8 | l,
      registerDevice(s, l) {
        g.devices[s] = {
          stream_ops: l
        };
      },
      getDevice: (s) => g.devices[s],
      getMounts(s) {
        for (var l = [], d = [
          s
        ]; d.length; ) {
          var p = d.pop();
          l.push(p), d.push(...p.mounts);
        }
        return l;
      },
      syncfs(s, l) {
        typeof s == "function" && (l = s, s = false), g.syncFSRequests++, g.syncFSRequests > 1 && L(`warning: ${g.syncFSRequests} FS.syncfs operations in flight at once, probably just doing extra work`);
        var d = g.getMounts(g.root.mount), p = 0;
        function w(N) {
          return S(g.syncFSRequests > 0), g.syncFSRequests--, l(N);
        }
        function x(N) {
          if (N) return x.errored ? void 0 : (x.errored = true, w(N));
          ++p >= d.length && w(null);
        }
        for (var C of d) C.type.syncfs ? C.type.syncfs(C, s, x) : x(null);
      },
      mount(s, l, d) {
        if (typeof s == "string") throw s;
        var p = d === "/", w = !d, x;
        if (p && g.root) throw new g.ErrnoError(10);
        if (!p && !w) {
          var C = g.lookupPath(d, {
            follow_mount: false
          });
          if (d = C.path, x = C.node, g.isMountpoint(x)) throw new g.ErrnoError(10);
          if (!g.isDir(x.mode)) throw new g.ErrnoError(54);
        }
        var N = {
          type: s,
          opts: l,
          mountpoint: d,
          mounts: []
        }, B = s.mount(N);
        return B.mount = N, N.root = B, p ? g.root = B : x && (x.mounted = N, x.mount && x.mount.mounts.push(N)), B;
      },
      unmount(s) {
        var l = g.lookupPath(s, {
          follow_mount: false
        });
        if (!g.isMountpoint(l.node)) throw new g.ErrnoError(28);
        var d = l.node, p = d.mounted, w = g.getMounts(p);
        for (var [x, C] of Object.entries(g.nameTable)) for (; C; ) {
          var N = C.name_next;
          w.includes(C.mount) && g.destroyNode(C), C = N;
        }
        d.mounted = null;
        var B = d.mount.mounts.indexOf(p);
        S(B !== -1), d.mount.mounts.splice(B, 1);
      },
      lookup(s, l) {
        return s.node_ops.lookup(s, l);
      },
      mknod(s, l, d) {
        var p = g.lookupPath(s, {
          parent: true
        }), w = p.node, x = Qe.basename(s);
        if (!x) throw new g.ErrnoError(28);
        if (x === "." || x === "..") throw new g.ErrnoError(20);
        var C = g.mayCreate(w, x);
        if (C) throw new g.ErrnoError(C);
        if (!w.node_ops.mknod) throw new g.ErrnoError(63);
        return w.node_ops.mknod(w, x, l, d);
      },
      statfs(s) {
        return g.statfsNode(g.lookupPath(s, {
          follow: true
        }).node);
      },
      statfsStream(s) {
        return g.statfsNode(s.node);
      },
      statfsNode(s) {
        var l = {
          bsize: 4096,
          frsize: 4096,
          blocks: 1e6,
          bfree: 5e5,
          bavail: 5e5,
          files: g.nextInode,
          ffree: g.nextInode - 1,
          fsid: 42,
          flags: 2,
          namelen: 255
        };
        return s.node_ops.statfs && Object.assign(l, s.node_ops.statfs(s.mount.opts.root)), l;
      },
      create(s, l = 438) {
        return l &= 4095, l |= 32768, g.mknod(s, l, 0);
      },
      mkdir(s, l = 511) {
        return l &= 1023, l |= 16384, g.mknod(s, l, 0);
      },
      mkdirTree(s, l) {
        var d = s.split("/"), p = "";
        for (var w of d) if (w) {
          (p || Qe.isAbs(s)) && (p += "/"), p += w;
          try {
            g.mkdir(p, l);
          } catch (x) {
            if (x.errno != 20) throw x;
          }
        }
      },
      mkdev(s, l, d) {
        return typeof d > "u" && (d = l, l = 438), l |= 8192, g.mknod(s, l, d);
      },
      symlink(s, l) {
        if (!Qt.resolve(s)) throw new g.ErrnoError(44);
        var d = g.lookupPath(l, {
          parent: true
        }), p = d.node;
        if (!p) throw new g.ErrnoError(44);
        var w = Qe.basename(l), x = g.mayCreate(p, w);
        if (x) throw new g.ErrnoError(x);
        if (!p.node_ops.symlink) throw new g.ErrnoError(63);
        return p.node_ops.symlink(p, w, s);
      },
      rename(s, l) {
        var d = Qe.dirname(s), p = Qe.dirname(l), w = Qe.basename(s), x = Qe.basename(l), C, N, B;
        if (C = g.lookupPath(s, {
          parent: true
        }), N = C.node, C = g.lookupPath(l, {
          parent: true
        }), B = C.node, !N || !B) throw new g.ErrnoError(44);
        if (N.mount !== B.mount) throw new g.ErrnoError(75);
        var le = g.lookupNode(N, w), Te = Qt.relative(s, p);
        if (Te.charAt(0) !== ".") throw new g.ErrnoError(28);
        if (Te = Qt.relative(l, d), Te.charAt(0) !== ".") throw new g.ErrnoError(55);
        var Be;
        try {
          Be = g.lookupNode(B, x);
        } catch {
        }
        if (le !== Be) {
          var Ue = g.isDir(le.mode), Ee = g.mayDelete(N, w, Ue);
          if (Ee) throw new g.ErrnoError(Ee);
          if (Ee = Be ? g.mayDelete(B, x, Ue) : g.mayCreate(B, x), Ee) throw new g.ErrnoError(Ee);
          if (!N.node_ops.rename) throw new g.ErrnoError(63);
          if (g.isMountpoint(le) || Be && g.isMountpoint(Be)) throw new g.ErrnoError(10);
          if (B !== N && (Ee = g.nodePermissions(N, "w"), Ee)) throw new g.ErrnoError(Ee);
          g.hashRemoveNode(le);
          try {
            N.node_ops.rename(le, B, x), le.parent = B;
          } catch (Xe) {
            throw Xe;
          } finally {
            g.hashAddNode(le);
          }
        }
      },
      rmdir(s) {
        var l = g.lookupPath(s, {
          parent: true
        }), d = l.node, p = Qe.basename(s), w = g.lookupNode(d, p), x = g.mayDelete(d, p, true);
        if (x) throw new g.ErrnoError(x);
        if (!d.node_ops.rmdir) throw new g.ErrnoError(63);
        if (g.isMountpoint(w)) throw new g.ErrnoError(10);
        d.node_ops.rmdir(d, p), g.destroyNode(w);
      },
      readdir(s) {
        var l = g.lookupPath(s, {
          follow: true
        }), d = l.node, p = g.checkOpExists(d.node_ops.readdir, 54);
        return p(d);
      },
      unlink(s) {
        var l = g.lookupPath(s, {
          parent: true
        }), d = l.node;
        if (!d) throw new g.ErrnoError(44);
        var p = Qe.basename(s), w = g.lookupNode(d, p), x = g.mayDelete(d, p, false);
        if (x) throw new g.ErrnoError(x);
        if (!d.node_ops.unlink) throw new g.ErrnoError(63);
        if (g.isMountpoint(w)) throw new g.ErrnoError(10);
        d.node_ops.unlink(d, p), g.destroyNode(w);
      },
      readlink(s) {
        var l = g.lookupPath(s), d = l.node;
        if (!d) throw new g.ErrnoError(44);
        if (!d.node_ops.readlink) throw new g.ErrnoError(28);
        return d.node_ops.readlink(d);
      },
      stat(s, l) {
        var d = g.lookupPath(s, {
          follow: !l
        }), p = d.node, w = g.checkOpExists(p.node_ops.getattr, 63);
        return w(p);
      },
      fstat(s) {
        var l = g.getStreamChecked(s), d = l.node, p = l.stream_ops.getattr, w = p ? l : d;
        return p ?? (p = d.node_ops.getattr), g.checkOpExists(p, 63), p(w);
      },
      lstat(s) {
        return g.stat(s, true);
      },
      doChmod(s, l, d, p) {
        g.doSetAttr(s, l, {
          mode: d & 4095 | l.mode & -4096,
          ctime: Date.now(),
          dontFollow: p
        });
      },
      chmod(s, l, d) {
        var p;
        if (typeof s == "string") {
          var w = g.lookupPath(s, {
            follow: !d
          });
          p = w.node;
        } else p = s;
        g.doChmod(null, p, l, d);
      },
      lchmod(s, l) {
        g.chmod(s, l, true);
      },
      fchmod(s, l) {
        var d = g.getStreamChecked(s);
        g.doChmod(d, d.node, l, false);
      },
      doChown(s, l, d) {
        g.doSetAttr(s, l, {
          timestamp: Date.now(),
          dontFollow: d
        });
      },
      chown(s, l, d, p) {
        var w;
        if (typeof s == "string") {
          var x = g.lookupPath(s, {
            follow: !p
          });
          w = x.node;
        } else w = s;
        g.doChown(null, w, p);
      },
      lchown(s, l, d) {
        g.chown(s, l, d, true);
      },
      fchown(s, l, d) {
        var p = g.getStreamChecked(s);
        g.doChown(p, p.node, false);
      },
      doTruncate(s, l, d) {
        if (g.isDir(l.mode)) throw new g.ErrnoError(31);
        if (!g.isFile(l.mode)) throw new g.ErrnoError(28);
        var p = g.nodePermissions(l, "w");
        if (p) throw new g.ErrnoError(p);
        g.doSetAttr(s, l, {
          size: d,
          timestamp: Date.now()
        });
      },
      truncate(s, l) {
        if (l < 0) throw new g.ErrnoError(28);
        var d;
        if (typeof s == "string") {
          var p = g.lookupPath(s, {
            follow: true
          });
          d = p.node;
        } else d = s;
        g.doTruncate(null, d, l);
      },
      ftruncate(s, l) {
        var d = g.getStreamChecked(s);
        if (l < 0 || !(d.flags & 2097155)) throw new g.ErrnoError(28);
        g.doTruncate(d, d.node, l);
      },
      utime(s, l, d) {
        var p = g.lookupPath(s, {
          follow: true
        }), w = p.node, x = g.checkOpExists(w.node_ops.setattr, 63);
        x(w, {
          atime: l,
          mtime: d
        });
      },
      open(s, l, d = 438) {
        if (s === "") throw new g.ErrnoError(44);
        l = Vt(l), l & 64 ? d = d & 4095 | 32768 : d = 0;
        var p, w;
        if (typeof s == "object") p = s;
        else {
          w = s.endsWith("/");
          var x = g.lookupPath(s, {
            follow: !(l & 131072),
            noent_okay: true
          });
          p = x.node, s = x.path;
        }
        var C = false;
        if (l & 64) if (p) {
          if (l & 128) throw new g.ErrnoError(20);
        } else {
          if (w) throw new g.ErrnoError(31);
          p = g.mknod(s, d | 511, 0), C = true;
        }
        if (!p) throw new g.ErrnoError(44);
        if (g.isChrdev(p.mode) && (l &= -513), l & 65536 && !g.isDir(p.mode)) throw new g.ErrnoError(54);
        if (!C) {
          var N = g.mayOpen(p, l);
          if (N) throw new g.ErrnoError(N);
        }
        l & 512 && !C && g.truncate(p, 0), l &= -131713;
        var B = g.createStream({
          node: p,
          path: g.getPath(p),
          flags: l,
          seekable: true,
          position: 0,
          stream_ops: p.stream_ops,
          ungotten: [],
          error: false
        });
        return B.stream_ops.open && B.stream_ops.open(B), C && g.chmod(p, d & 511), B;
      },
      close(s) {
        if (g.isClosed(s)) throw new g.ErrnoError(8);
        s.getdents && (s.getdents = null);
        try {
          s.stream_ops.close && s.stream_ops.close(s);
        } catch (l) {
          throw l;
        } finally {
          g.closeStream(s.fd);
        }
        s.fd = null;
      },
      isClosed(s) {
        return s.fd === null;
      },
      llseek(s, l, d) {
        if (g.isClosed(s)) throw new g.ErrnoError(8);
        if (!s.seekable || !s.stream_ops.llseek) throw new g.ErrnoError(70);
        if (d != 0 && d != 1 && d != 2) throw new g.ErrnoError(28);
        return s.position = s.stream_ops.llseek(s, l, d), s.ungotten = [], s.position;
      },
      read(s, l, d, p, w) {
        if (S(d >= 0), p < 0 || w < 0) throw new g.ErrnoError(28);
        if (g.isClosed(s)) throw new g.ErrnoError(8);
        if ((s.flags & 2097155) === 1) throw new g.ErrnoError(8);
        if (g.isDir(s.node.mode)) throw new g.ErrnoError(31);
        if (!s.stream_ops.read) throw new g.ErrnoError(28);
        var x = typeof w < "u";
        if (!x) w = s.position;
        else if (!s.seekable) throw new g.ErrnoError(70);
        var C = s.stream_ops.read(s, l, d, p, w);
        return x || (s.position += C), C;
      },
      write(s, l, d, p, w, x) {
        if (S(d >= 0), S(l.subarray, "FS.write expects a TypedArray"), p < 0 || w < 0) throw new g.ErrnoError(28);
        if (g.isClosed(s)) throw new g.ErrnoError(8);
        if (!(s.flags & 2097155)) throw new g.ErrnoError(8);
        if (g.isDir(s.node.mode)) throw new g.ErrnoError(31);
        if (!s.stream_ops.write) throw new g.ErrnoError(28);
        s.seekable && s.flags & 1024 && g.llseek(s, 0, 2);
        var C = typeof w < "u";
        if (!C) w = s.position;
        else if (!s.seekable) throw new g.ErrnoError(70);
        var N = s.stream_ops.write(s, l, d, p, w, x);
        return C || (s.position += N), N;
      },
      mmap(s, l, d, p, w) {
        if (p & 2 && !(w & 2) && (s.flags & 2097155) !== 2) throw new g.ErrnoError(2);
        if ((s.flags & 2097155) === 1) throw new g.ErrnoError(2);
        if (!s.stream_ops.mmap) throw new g.ErrnoError(43);
        if (!l) throw new g.ErrnoError(28);
        return s.stream_ops.mmap(s, l, d, p, w);
      },
      msync(s, l, d, p, w) {
        return S(d >= 0), s.stream_ops.msync ? s.stream_ops.msync(s, l, d, p, w) : 0;
      },
      ioctl(s, l, d) {
        if (!s.stream_ops.ioctl) throw new g.ErrnoError(59);
        return s.stream_ops.ioctl(s, l, d);
      },
      readFile(s, l = {}) {
        l.flags = l.flags || 0, l.encoding = l.encoding || "binary", l.encoding !== "utf8" && l.encoding !== "binary" && pe(`Invalid encoding type "${l.encoding}"`);
        var d = g.open(s, l.flags), p = g.stat(s), w = p.size, x = new Uint8Array(w);
        return g.read(d, x, 0, w, 0), l.encoding === "utf8" && (x = _e(x)), g.close(d), x;
      },
      writeFile(s, l, d = {}) {
        d.flags = d.flags || 577;
        var p = g.open(s, d.flags, d.mode);
        l = dn(l), g.write(p, l, 0, l.byteLength, void 0, d.canOwn), g.close(p);
      },
      cwd: () => g.currentPath,
      chdir(s) {
        var l = g.lookupPath(s, {
          follow: true
        });
        if (l.node === null) throw new g.ErrnoError(44);
        if (!g.isDir(l.node.mode)) throw new g.ErrnoError(54);
        var d = g.nodePermissions(l.node, "x");
        if (d) throw new g.ErrnoError(d);
        g.currentPath = l.path;
      },
      createDefaultDirectories() {
        g.mkdir("/tmp"), g.mkdir("/home"), g.mkdir("/home/web_user");
      },
      createDefaultDevices() {
        g.mkdir("/dev"), g.registerDevice(g.makedev(1, 3), {
          read: () => 0,
          write: (p, w, x, C, N) => C,
          llseek: () => 0
        }), g.mkdev("/dev/null", g.makedev(1, 3)), mn.register(g.makedev(5, 0), mn.default_tty_ops), mn.register(g.makedev(6, 0), mn.default_tty1_ops), g.mkdev("/dev/tty", g.makedev(5, 0)), g.mkdev("/dev/tty1", g.makedev(6, 0));
        var s = new Uint8Array(1024), l = 0, d = () => (l === 0 && (yn(s), l = s.byteLength), s[--l]);
        g.createDevice("/dev", "random", d), g.createDevice("/dev", "urandom", d), g.mkdir("/dev/shm"), g.mkdir("/dev/shm/tmp");
      },
      createSpecialDirectories() {
        g.mkdir("/proc");
        var s = g.mkdir("/proc/self");
        g.mkdir("/proc/self/fd"), g.mount({
          mount() {
            var l = g.createNode(s, "fd", 16895, 73);
            return l.stream_ops = {
              llseek: Ne.stream_ops.llseek
            }, l.node_ops = {
              lookup(d, p) {
                var w = +p, x = g.getStreamChecked(w), C = {
                  parent: null,
                  mount: {
                    mountpoint: "fake"
                  },
                  node_ops: {
                    readlink: () => x.path
                  },
                  id: w + 1
                };
                return C.parent = C, C;
              },
              readdir() {
                return Array.from(g.streams.entries()).filter(([d, p]) => p).map(([d, p]) => d.toString());
              }
            }, l;
          }
        }, {}, "/proc/self/fd");
      },
      createStandardStreams(s, l, d) {
        s ? g.createDevice("/dev", "stdin", s) : g.symlink("/dev/tty", "/dev/stdin"), l ? g.createDevice("/dev", "stdout", null, l) : g.symlink("/dev/tty", "/dev/stdout"), d ? g.createDevice("/dev", "stderr", null, d) : g.symlink("/dev/tty1", "/dev/stderr");
        var p = g.open("/dev/stdin", 0), w = g.open("/dev/stdout", 1), x = g.open("/dev/stderr", 1);
        S(p.fd === 0, `invalid handle for stdin (${p.fd})`), S(w.fd === 1, `invalid handle for stdout (${w.fd})`), S(x.fd === 2, `invalid handle for stderr (${x.fd})`);
      },
      staticInit() {
        g.nameTable = new Array(4096), g.mount(Ne, {}, "/"), g.createDefaultDirectories(), g.createDefaultDevices(), g.createSpecialDirectories(), g.filesystems = {
          MEMFS: Ne
        };
      },
      init(s, l, d) {
        S(!g.initialized, "FS.init was previously called. If you want to initialize later with custom parameters, remove any earlier calls (note that one is automatically added to the generated code)"), g.initialized = true, s ?? (s = n.stdin), l ?? (l = n.stdout), d ?? (d = n.stderr), g.createStandardStreams(s, l, d);
      },
      quit() {
        g.initialized = false, oa(0);
        for (var s of g.streams) s && g.close(s);
      },
      findObject(s, l) {
        var d = g.analyzePath(s, l);
        return d.exists ? d.object : null;
      },
      analyzePath(s, l) {
        try {
          var d = g.lookupPath(s, {
            follow: !l
          });
          s = d.path;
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
          var d = g.lookupPath(s, {
            parent: true
          });
          p.parentExists = true, p.parentPath = d.path, p.parentObject = d.node, p.name = Qe.basename(s), d = g.lookupPath(s, {
            follow: !l
          }), p.exists = true, p.path = d.path, p.object = d.node, p.name = d.node.name, p.isRoot = d.path === "/";
        } catch (w) {
          p.error = w.errno;
        }
        return p;
      },
      createPath(s, l, d, p) {
        s = typeof s == "string" ? s : g.getPath(s);
        for (var w = l.split("/").reverse(); w.length; ) {
          var x = w.pop();
          if (x) {
            var C = Qe.join2(s, x);
            try {
              g.mkdir(C);
            } catch (N) {
              if (N.errno != 20) throw N;
            }
            s = C;
          }
        }
        return C;
      },
      createFile(s, l, d, p, w) {
        var x = Qe.join2(typeof s == "string" ? s : g.getPath(s), l), C = on(p, w);
        return g.create(x, C);
      },
      createDataFile(s, l, d, p, w, x) {
        var C = l;
        s && (s = typeof s == "string" ? s : g.getPath(s), C = l ? Qe.join2(s, l) : s);
        var N = on(p, w), B = g.create(C, N);
        if (d) {
          d = dn(d), g.chmod(B, N | 146);
          var le = g.open(B, 577);
          g.write(le, d, 0, d.length, 0, x), g.close(le), g.chmod(B, N);
        }
      },
      createDevice(s, l, d, p) {
        var _a3;
        var w = Qe.join2(typeof s == "string" ? s : g.getPath(s), l), x = on(!!d, !!p);
        (_a3 = g.createDevice).major ?? (_a3.major = 64);
        var C = g.makedev(g.createDevice.major++, 0);
        return g.registerDevice(C, {
          open(N) {
            N.seekable = false;
          },
          close(N) {
            var _a4;
            ((_a4 = p == null ? void 0 : p.buffer) == null ? void 0 : _a4.length) && p(10);
          },
          read(N, B, le, Te, Be) {
            for (var Ue = 0, Ee = 0; Ee < Te; Ee++) {
              var Xe;
              try {
                Xe = d();
              } catch {
                throw new g.ErrnoError(29);
              }
              if (Xe === void 0 && Ue === 0) throw new g.ErrnoError(6);
              if (Xe == null) break;
              Ue++, B[le + Ee] = Xe;
            }
            return Ue && (N.node.atime = Date.now()), Ue;
          },
          write(N, B, le, Te, Be) {
            for (var Ue = 0; Ue < Te; Ue++) try {
              p(B[le + Ue]);
            } catch {
              throw new g.ErrnoError(29);
            }
            return Te && (N.node.mtime = N.node.ctime = Date.now()), Ue;
          }
        }), g.mkdev(w, x, C);
      },
      forceLoadFile(s) {
        if (s.isDevice || s.isFolder || s.link || s.contents) return true;
        if (globalThis.XMLHttpRequest) pe("Lazy loading should have been performed (contents set) in createLazyFile, but it was not. Lazy loading only works in web workers. Use --embed-file or --preload-file in emcc on the main thread.");
        else try {
          s.contents = E(s.url);
        } catch {
          throw new g.ErrnoError(29);
        }
      },
      createLazyFile(s, l, d, p, w) {
        class x {
          constructor() {
            __publicField(this, "lengthKnown", false);
            __publicField(this, "chunks", []);
          }
          get(Ue) {
            if (!(Ue > this.length - 1 || Ue < 0)) {
              var Ee = Ue % this.chunkSize, Xe = Ue / this.chunkSize | 0;
              return this.getter(Xe)[Ee];
            }
          }
          setDataGetter(Ue) {
            this.getter = Ue;
          }
          cacheLength() {
            var Ue = new XMLHttpRequest();
            Ue.open("HEAD", d, false), Ue.send(null), Ue.status >= 200 && Ue.status < 300 || Ue.status === 304 || pe("Couldn't load " + d + ". Status: " + Ue.status);
            var Ee = Number(Ue.getResponseHeader("Content-length")), Xe, pt = (Xe = Ue.getResponseHeader("Accept-Ranges")) && Xe === "bytes", Rt = (Xe = Ue.getResponseHeader("Content-Encoding")) && Xe === "gzip", xt = 1024 * 1024;
            pt || (xt = Ee);
            var Ft = (vn, Nn) => {
              vn > Nn && pe("invalid range (" + vn + ", " + Nn + ") or no bytes requested!"), Nn > Ee - 1 && pe("only " + Ee + " bytes available! programmer error!");
              var Kt = new XMLHttpRequest();
              return Kt.open("GET", d, false), Ee !== xt && Kt.setRequestHeader("Range", "bytes=" + vn + "-" + Nn), Kt.responseType = "arraybuffer", Kt.overrideMimeType && Kt.overrideMimeType("text/plain; charset=x-user-defined"), Kt.send(null), Kt.status >= 200 && Kt.status < 300 || Kt.status === 304 || pe("Couldn't load " + d + ". Status: " + Kt.status), Kt.response !== void 0 ? new Uint8Array(Kt.response || []) : kn(Kt.responseText || "");
            }, Yt = this;
            Yt.setDataGetter((vn) => {
              var Nn = vn * xt, Kt = (vn + 1) * xt - 1;
              return Kt = Math.min(Kt, Ee - 1), typeof Yt.chunks[vn] > "u" && (Yt.chunks[vn] = Ft(Nn, Kt)), typeof Yt.chunks[vn] > "u" && pe("doXHR failed!"), Yt.chunks[vn];
            }), (Rt || !Ee) && (xt = Ee = 1, Ee = this.getter(0).length, xt = Ee, M("LazyFiles on gzip forces download of the whole file when length is accessed")), this._length = Ee, this._chunkSize = xt, this.lengthKnown = true;
          }
          get length() {
            return this.lengthKnown || this.cacheLength(), this._length;
          }
          get chunkSize() {
            return this.lengthKnown || this.cacheLength(), this._chunkSize;
          }
        }
        if (globalThis.XMLHttpRequest) {
          i || pe("Cannot do synchronous binary XHRs outside webworkers in modern browsers. Use --embed-file or --preload-file in emcc");
          var C = new x(), N = {
            isDevice: false,
            contents: C
          };
        } else var N = {
          isDevice: false,
          url: d
        };
        var B = g.createFile(s, l, N, p, w);
        N.contents ? B.contents = N.contents : N.url && (B.contents = null, B.url = N.url), Object.defineProperties(B, {
          usedBytes: {
            get: function() {
              return this.contents.length;
            }
          }
        });
        var le = {};
        for (const [Be, Ue] of Object.entries(B.stream_ops)) le[Be] = (...Ee) => (g.forceLoadFile(B), Ue(...Ee));
        function Te(Be, Ue, Ee, Xe, pt) {
          var Rt = Be.node.contents;
          if (pt >= Rt.length) return 0;
          var xt = Math.min(Rt.length - pt, Xe);
          if (S(xt >= 0), Rt.slice) for (var Ft = 0; Ft < xt; Ft++) Ue[Ee + Ft] = Rt[pt + Ft];
          else for (var Ft = 0; Ft < xt; Ft++) Ue[Ee + Ft] = Rt.get(pt + Ft);
          return xt;
        }
        return le.read = (Be, Ue, Ee, Xe, pt) => (g.forceLoadFile(B), Te(Be, Ue, Ee, Xe, pt)), le.mmap = (Be, Ue, Ee, Xe, pt) => {
          g.forceLoadFile(B);
          var Rt = at();
          if (!Rt) throw new g.ErrnoError(48);
          return Te(Be, Ce, Rt, Ue, Ee), {
            ptr: Rt,
            allocated: true
          };
        }, B.stream_ops = le, B;
      }
    }, kt = {
      calculateAt(s, l, d) {
        if (Qe.isAbs(l)) return l;
        var p;
        if (s === -100) p = g.cwd();
        else {
          var w = kt.getStreamFromFD(s);
          p = w.path;
        }
        if (l.length == 0) {
          if (!d) throw new g.ErrnoError(44);
          return p;
        }
        return p + "/" + l;
      },
      writeStat(s, l) {
        Y[s >> 2] = l.dev, Y[s + 4 >> 2] = l.mode, Y[s + 8 >> 2] = l.nlink, Y[s + 12 >> 2] = l.uid, Y[s + 16 >> 2] = l.gid, Y[s + 20 >> 2] = l.rdev, Ie[s + 24 >> 3] = BigInt(l.size), ie[s + 32 >> 2] = 4096, ie[s + 36 >> 2] = l.blocks;
        var d = l.atime.getTime(), p = l.mtime.getTime(), w = l.ctime.getTime();
        return Ie[s + 40 >> 3] = BigInt(Math.floor(d / 1e3)), Y[s + 48 >> 2] = d % 1e3 * 1e3 * 1e3, Ie[s + 56 >> 3] = BigInt(Math.floor(p / 1e3)), Y[s + 64 >> 2] = p % 1e3 * 1e3 * 1e3, Ie[s + 72 >> 3] = BigInt(Math.floor(w / 1e3)), Y[s + 80 >> 2] = w % 1e3 * 1e3 * 1e3, Ie[s + 88 >> 3] = BigInt(l.ino), 0;
      },
      writeStatFs(s, l) {
        Y[s + 4 >> 2] = l.bsize, Y[s + 60 >> 2] = l.bsize, Ie[s + 8 >> 3] = BigInt(l.blocks), Ie[s + 16 >> 3] = BigInt(l.bfree), Ie[s + 24 >> 3] = BigInt(l.bavail), Ie[s + 32 >> 3] = BigInt(l.files), Ie[s + 40 >> 3] = BigInt(l.ffree), Y[s + 48 >> 2] = l.fsid, Y[s + 64 >> 2] = l.flags, Y[s + 56 >> 2] = l.namelen;
      },
      doMsync(s, l, d, p, w) {
        if (!g.isFile(l.node.mode)) throw new g.ErrnoError(43);
        if (p & 2) return 0;
        var x = De.slice(s, s + d);
        g.msync(l, x, w, d, p);
      },
      getStreamFromFD(s) {
        var l = g.getStreamChecked(s);
        return l;
      },
      varargs: void 0,
      getStr(s) {
        var l = rt(s);
        return l;
      }
    };
    function fn(s, l, d) {
      kt.varargs = d;
      try {
        var p = kt.getStreamFromFD(s);
        switch (l) {
          case 0: {
            var w = Wt();
            if (w < 0) return -28;
            for (; g.streams[w]; ) w++;
            var x;
            return x = g.dupStream(p, w), x.fd;
          }
          case 1:
          case 2:
            return 0;
          case 3:
            return p.flags;
          case 4: {
            var w = Wt();
            return p.flags |= w, 0;
          }
          case 12: {
            var w = qt(), C = 0;
            return te[w + C >> 1] = 2, 0;
          }
          case 13:
          case 14:
            return 0;
        }
        return -28;
      } catch (N) {
        if (typeof g > "u" || N.name !== "ErrnoError") throw N;
        return -N.errno;
      }
    }
    function jn(s, l, d) {
      kt.varargs = d;
      try {
        var p = kt.getStreamFromFD(s);
        switch (l) {
          case 21509:
            return p.tty ? 0 : -59;
          case 21505: {
            if (!p.tty) return -59;
            if (p.tty.ops.ioctl_tcgets) {
              var w = p.tty.ops.ioctl_tcgets(p), x = qt();
              ie[x >> 2] = w.c_iflag || 0, ie[x + 4 >> 2] = w.c_oflag || 0, ie[x + 8 >> 2] = w.c_cflag || 0, ie[x + 12 >> 2] = w.c_lflag || 0;
              for (var C = 0; C < 32; C++) Ce[x + C + 17] = w.c_cc[C] || 0;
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
              for (var x = qt(), N = ie[x >> 2], B = ie[x + 4 >> 2], le = ie[x + 8 >> 2], Te = ie[x + 12 >> 2], Be = [], C = 0; C < 32; C++) Be.push(Ce[x + C + 17]);
              return p.tty.ops.ioctl_tcsets(p.tty, l, {
                c_iflag: N,
                c_oflag: B,
                c_cflag: le,
                c_lflag: Te,
                c_cc: Be
              });
            }
            return 0;
          }
          case 21519: {
            if (!p.tty) return -59;
            var x = qt();
            return ie[x >> 2] = 0, 0;
          }
          case 21520:
            return p.tty ? -28 : -59;
          case 21537:
          case 21531: {
            var x = qt();
            return g.ioctl(p, l, x);
          }
          case 21523: {
            if (!p.tty) return -59;
            if (p.tty.ops.ioctl_tiocgwinsz) {
              var Ue = p.tty.ops.ioctl_tiocgwinsz(p.tty), x = qt();
              te[x >> 1] = Ue[0], te[x + 2 >> 1] = Ue[1];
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
      } catch (Ee) {
        if (typeof g > "u" || Ee.name !== "ErrnoError") throw Ee;
        return -Ee.errno;
      }
    }
    function hn(s, l, d, p) {
      kt.varargs = p;
      try {
        l = kt.getStr(l), l = kt.calculateAt(s, l);
        var w = p ? Wt() : 0;
        return g.open(l, d, w).fd;
      } catch (x) {
        if (typeof g > "u" || x.name !== "ErrnoError") throw x;
        return -x.errno;
      }
    }
    var gn = () => pe("native code called abort()"), F = (s) => {
      for (var l = ""; ; ) {
        var d = De[s++];
        if (!d) return l;
        l += String.fromCharCode(d);
      }
    }, be = {}, Ye = {}, ut = {}, Tt = class extends Error {
      constructor(l) {
        super(l), this.name = "BindingError";
      }
    }, ze = (s) => {
      throw new Tt(s);
    };
    function Tn(s, l, d = {}) {
      var p = l.name;
      if (s || ze(`type "${p}" must have a positive integer typeid pointer`), Ye.hasOwnProperty(s)) {
        if (d.ignoreDuplicateRegistrations) return;
        ze(`Cannot register type '${p}' twice`);
      }
      if (Ye[s] = l, delete ut[s], be.hasOwnProperty(s)) {
        var w = be[s];
        delete be[s], w.forEach((x) => x());
      }
    }
    function ht(s, l, d = {}) {
      return Tn(s, l, d);
    }
    var Zt = (s, l, d) => {
      switch (l) {
        case 1:
          return d ? (p) => Ce[p] : (p) => De[p];
        case 2:
          return d ? (p) => te[p >> 1] : (p) => ae[p >> 1];
        case 4:
          return d ? (p) => ie[p >> 2] : (p) => Y[p >> 2];
        case 8:
          return d ? (p) => Ie[p >> 3] : (p) => qe[p >> 3];
        default:
          throw new TypeError(`invalid integer width (${l}): ${s}`);
      }
    }, Et = (s) => {
      if (s === null) return "null";
      var l = typeof s;
      return l === "object" || l === "array" || l === "function" ? s.toString() : "" + s;
    }, en = (s, l, d, p) => {
      if (l < d || l > p) throw new TypeError(`Passing a number "${Et(l)}" from JS side to C/C++ side to an argument of type "${s}", which is outside the valid range [${d}, ${p}]!`);
    }, fr = (s, l, d, p, w) => {
      l = F(l);
      const x = p === 0n;
      let C = (N) => N;
      if (x) {
        const N = d * 8;
        C = (B) => BigInt.asUintN(N, B), w = C(w);
      }
      ht(s, {
        name: l,
        fromWireType: C,
        toWireType: (N, B) => {
          if (typeof B == "number") B = BigInt(B);
          else if (typeof B != "bigint") throw new TypeError(`Cannot convert "${Et(B)}" to ${l}`);
          return en(l, B, p, w), B;
        },
        readValueFromPointer: Zt(l, d, !x),
        destructorFunction: null
      });
    }, _n = (s, l, d, p) => {
      l = F(l), ht(s, {
        name: l,
        fromWireType: function(w) {
          return !!w;
        },
        toWireType: function(w, x) {
          return x ? d : p;
        },
        readValueFromPointer: function(w) {
          return this.fromWireType(De[w]);
        },
        destructorFunction: null
      });
    }, Rn = (s) => ({
      count: s.count,
      deleteScheduled: s.deleteScheduled,
      preservePointerOnDelete: s.preservePointerOnDelete,
      ptr: s.ptr,
      ptrType: s.ptrType,
      smartPtr: s.smartPtr,
      smartPtrType: s.smartPtrType
    }), Je = (s) => {
      function l(d) {
        return d.$$.ptrType.registeredClass.name;
      }
      ze(l(s) + " instance already deleted");
    }, Ge = false, Ct = (s) => {
    }, In = (s) => {
      s.smartPtr ? s.smartPtrType.rawDestructor(s.smartPtr) : s.ptrType.registeredClass.rawDestructor(s.ptr);
    }, Sn = (s) => {
      s.count.value -= 1;
      var l = s.count.value === 0;
      l && In(s);
    }, jr = (s, l, d) => {
      if (l === d) return s;
      if (d.baseClass === void 0) return null;
      var p = jr(s, l, d.baseClass);
      return p === null ? null : d.downcast(p);
    }, Gn = {}, hr = {}, ji = (s, l) => {
      for (l === void 0 && ze("ptr should not be undefined"); s.baseClass; ) l = s.upcast(l), s = s.baseClass;
      return l;
    }, Cr = (s, l) => (l = ji(s, l), hr[l]), Fs = class extends Error {
      constructor(l) {
        super(l), this.name = "InternalError";
      }
    }, Gr = (s) => {
      throw new Fs(s);
    }, hi = (s, l) => {
      (!l.ptrType || !l.ptr) && Gr("makeClassHandle requires ptr and ptrType");
      var d = !!l.smartPtrType, p = !!l.smartPtr;
      return d !== p && Gr("Both smartPtrType and smartPtr must be specified"), l.count = {
        value: 1
      }, nr(Object.create(s, {
        $$: {
          value: l,
          writable: true
        }
      }));
    };
    function Ns(s) {
      var l = this.getPointee(s);
      if (!l) return this.destructor(s), null;
      var d = Cr(this.registeredClass, l);
      if (d !== void 0) {
        if (d.$$.count.value === 0) return d.$$.ptr = l, d.$$.smartPtr = s, d.clone();
        var p = d.clone();
        return this.destructor(s), p;
      }
      function w() {
        return this.isSmartPointer ? hi(this.registeredClass.instancePrototype, {
          ptrType: this.pointeeType,
          ptr: l,
          smartPtrType: this,
          smartPtr: s
        }) : hi(this.registeredClass.instancePrototype, {
          ptrType: this,
          ptr: s
        });
      }
      var x = this.registeredClass.getActualType(l), C = Gn[x];
      if (!C) return w.call(this);
      var N;
      this.isConst ? N = C.constPointerType : N = C.pointerType;
      var B = jr(l, this.registeredClass, N.registeredClass);
      return B === null ? w.call(this) : this.isSmartPointer ? hi(N.registeredClass.instancePrototype, {
        ptrType: N,
        ptr: B,
        smartPtrType: this,
        smartPtr: s
      }) : hi(N.registeredClass.instancePrototype, {
        ptrType: N,
        ptr: B
      });
    }
    var nr = (s) => globalThis.FinalizationRegistry ? (Ge = new FinalizationRegistry((l) => {
      console.warn(l.leakWarning), Sn(l.$$);
    }), nr = (l) => {
      var d = l.$$, p = !!d.smartPtr;
      if (p) {
        var w = {
          $$: d
        }, x = d.ptrType.registeredClass, C = new Error(`Embind found a leaked C++ instance ${x.name} <${Ve(d.ptr)}>.
We'll free it automatically in this case, but this functionality is not reliable across various environments.
Make sure to invoke .delete() manually once you're done with the instance instead.
Originally allocated`);
        "captureStackTrace" in Error && Error.captureStackTrace(C, Ns), w.leakWarning = C.stack.replace(/^Error: /, ""), Ge.register(l, w, l);
      }
      return l;
    }, Ct = (l) => Ge.unregister(l), nr(s)) : (nr = (l) => l, s), Zo = () => {
      let s = pi.prototype;
      Object.assign(s, {
        isAliasOf(d) {
          if (!(this instanceof pi) || !(d instanceof pi)) return false;
          var p = this.$$.ptrType.registeredClass, w = this.$$.ptr;
          d.$$ = d.$$;
          for (var x = d.$$.ptrType.registeredClass, C = d.$$.ptr; p.baseClass; ) w = p.upcast(w), p = p.baseClass;
          for (; x.baseClass; ) C = x.upcast(C), x = x.baseClass;
          return p === x && w === C;
        },
        clone() {
          if (this.$$.ptr || Je(this), this.$$.preservePointerOnDelete) return this.$$.count.value += 1, this;
          var d = nr(Object.create(Object.getPrototypeOf(this), {
            $$: {
              value: Rn(this.$$)
            }
          }));
          return d.$$.count.value += 1, d.$$.deleteScheduled = false, d;
        },
        delete() {
          this.$$.ptr || Je(this), this.$$.deleteScheduled && !this.$$.preservePointerOnDelete && ze("Object already scheduled for deletion"), Ct(this), Sn(this.$$), this.$$.preservePointerOnDelete || (this.$$.smartPtr = void 0, this.$$.ptr = void 0);
        },
        isDeleted() {
          return !this.$$.ptr;
        },
        deleteLater() {
          return this.$$.ptr || Je(this), this.$$.deleteScheduled && !this.$$.preservePointerOnDelete && ze("Object already scheduled for deletion"), this.$$.deleteScheduled = true, this;
        }
      });
      const l = Symbol.dispose;
      l && (s[l] = s.delete);
    };
    function pi() {
    }
    var Ds = (s, l) => Object.defineProperty(l, "name", {
      value: s
    }), bc = (s, l, d) => {
      if (s[l].overloadTable === void 0) {
        var p = s[l];
        s[l] = function(...w) {
          return s[l].overloadTable.hasOwnProperty(w.length) || ze(`Function '${d}' called with an invalid number of arguments (${w.length}) - expects one of (${s[l].overloadTable})!`), s[l].overloadTable[w.length].apply(this, w);
        }, s[l].overloadTable = [], s[l].overloadTable[p.argCount] = p;
      }
    }, Gi = (s, l, d) => {
      n.hasOwnProperty(s) ? ((d === void 0 || n[s].overloadTable !== void 0 && n[s].overloadTable[d] !== void 0) && ze(`Cannot register public name '${s}' twice`), bc(n, s, s), n[s].overloadTable.hasOwnProperty(d) && ze(`Cannot register multiple overloads of a function with the same number of arguments (${d})!`), n[s].overloadTable[d] = l) : (n[s] = l, n[s].argCount = d);
    }, Zf = 48, Qf = 57, eh = (s) => {
      S(typeof s == "string"), s = s.replace(/[^a-zA-Z0-9_]/g, "$");
      var l = s.charCodeAt(0);
      return l >= Zf && l <= Qf ? `_${s}` : s;
    };
    function th(s, l, d, p, w, x, C, N) {
      this.name = s, this.constructor = l, this.instancePrototype = d, this.rawDestructor = p, this.baseClass = w, this.getActualType = x, this.upcast = C, this.downcast = N, this.pureVirtualFunctions = [];
    }
    var Us = (s, l, d) => {
      for (; l !== d; ) l.upcast || ze(`Expected null or instance of ${d.name}, got an instance of ${l.name}`), s = l.upcast(s), l = l.baseClass;
      return s;
    };
    function nh(s, l) {
      if (l === null) return this.isReference && ze(`null is not a valid ${this.name}`), 0;
      l.$$ || ze(`Cannot pass "${Et(l)}" as a ${this.name}`), l.$$.ptr || ze(`Cannot pass deleted object as a pointer of type ${this.name}`);
      var d = l.$$.ptrType.registeredClass, p = Us(l.$$.ptr, d, this.registeredClass);
      return p;
    }
    function rh(s, l) {
      var d;
      if (l === null) return this.isReference && ze(`null is not a valid ${this.name}`), this.isSmartPointer ? (d = this.rawConstructor(), s !== null && s.push(this.rawDestructor, d), d) : 0;
      (!l || !l.$$) && ze(`Cannot pass "${Et(l)}" as a ${this.name}`), l.$$.ptr || ze(`Cannot pass deleted object as a pointer of type ${this.name}`), !this.isConst && l.$$.ptrType.isConst && ze(`Cannot convert argument of type ${l.$$.smartPtrType ? l.$$.smartPtrType.name : l.$$.ptrType.name} to parameter type ${this.name}`);
      var p = l.$$.ptrType.registeredClass;
      if (d = Us(l.$$.ptr, p, this.registeredClass), this.isSmartPointer) switch (l.$$.smartPtr === void 0 && ze("Passing raw pointer to smart pointer is illegal"), this.sharingPolicy) {
        case 0:
          l.$$.smartPtrType === this ? d = l.$$.smartPtr : ze(`Cannot convert argument of type ${l.$$.smartPtrType ? l.$$.smartPtrType.name : l.$$.ptrType.name} to parameter type ${this.name}`);
          break;
        case 1:
          d = l.$$.smartPtr;
          break;
        case 2:
          if (l.$$.smartPtrType === this) d = l.$$.smartPtr;
          else {
            var w = l.clone();
            d = this.rawShare(d, Xn.toHandle(() => w.delete())), s !== null && s.push(this.rawDestructor, d);
          }
          break;
        default:
          ze("Unsupported sharing policy");
      }
      return d;
    }
    function ih(s, l) {
      if (l === null) return this.isReference && ze(`null is not a valid ${this.name}`), 0;
      l.$$ || ze(`Cannot pass "${Et(l)}" as a ${this.name}`), l.$$.ptr || ze(`Cannot pass deleted object as a pointer of type ${this.name}`), l.$$.ptrType.isConst && ze(`Cannot convert argument of type ${l.$$.ptrType.name} to parameter type ${this.name}`);
      var d = l.$$.ptrType.registeredClass, p = Us(l.$$.ptr, d, this.registeredClass);
      return p;
    }
    function Bs(s) {
      return this.fromWireType(Y[s >> 2]);
    }
    var sh = () => {
      Object.assign($s.prototype, {
        getPointee(s) {
          return this.rawGetPointee && (s = this.rawGetPointee(s)), s;
        },
        destructor(s) {
          var _a3;
          (_a3 = this.rawDestructor) == null ? void 0 : _a3.call(this, s);
        },
        readValueFromPointer: Bs,
        fromWireType: Ns
      });
    };
    function $s(s, l, d, p, w, x, C, N, B, le, Te) {
      this.name = s, this.registeredClass = l, this.isReference = d, this.isConst = p, this.isSmartPointer = w, this.pointeeType = x, this.sharingPolicy = C, this.rawGetPointee = N, this.rawConstructor = B, this.rawShare = le, this.rawDestructor = Te, !w && l.baseClass === void 0 ? p ? (this.toWireType = nh, this.destructorFunction = null) : (this.toWireType = ih, this.destructorFunction = null) : this.toWireType = rh;
    }
    var wc = (s, l, d) => {
      n.hasOwnProperty(s) || Gr("Replacing nonexistent public symbol"), n[s].overloadTable !== void 0 && d !== void 0 ? n[s].overloadTable[d] = l : (n[s] = l, n[s].argCount = d);
    }, kc = [], oh = (s) => {
      var l = kc[s];
      return l || (kc[s] = l = la.get(s)), S(la.get(s) == l, "JavaScript-side Wasm function table mirror is out of date!"), l;
    }, wr = (s, l, d = false) => {
      S(!d, "Async bindings are only supported with JSPI."), s = F(s);
      function p() {
        var x = oh(l);
        return x;
      }
      var w = p();
      return typeof w != "function" && ze(`unknown function pointer with signature ${s}: ${l}`), w;
    };
    class ah extends Error {
    }
    var _c = (s) => {
      var l = Ic(s), d = F(l);
      return Rr(l), d;
    }, mi = (s, l) => {
      var d = [], p = {};
      function w(x) {
        if (!p[x] && !Ye[x]) {
          if (ut[x]) {
            ut[x].forEach(w);
            return;
          }
          d.push(x), p[x] = true;
        }
      }
      throw l.forEach(w), new ah(`${s}: ` + d.map(_c).join([
        ", "
      ]));
    }, kr = (s, l, d) => {
      s.forEach((N) => ut[N] = l);
      function p(N) {
        var B = d(N);
        B.length !== s.length && Gr("Mismatched type converter count");
        for (var le = 0; le < s.length; ++le) ht(s[le], B[le]);
      }
      var w = new Array(l.length), x = [], C = 0;
      for (let [N, B] of l.entries()) Ye.hasOwnProperty(B) ? w[N] = Ye[B] : (x.push(B), be.hasOwnProperty(B) || (be[B] = []), be[B].push(() => {
        w[N] = Ye[B], ++C, C === x.length && p(w);
      }));
      x.length === 0 && p(w);
    }, lh = (s, l, d, p, w, x, C, N, B, le, Te, Be, Ue) => {
      Te = F(Te), x = wr(w, x), N && (N = wr(C, N)), le && (le = wr(B, le)), Ue = wr(Be, Ue);
      var Ee = eh(Te);
      Gi(Ee, function() {
        mi(`Cannot construct ${Te} due to unbound types`, [
          p
        ]);
      }), kr([
        s,
        l,
        d
      ], p ? [
        p
      ] : [], (Xe) => {
        var _a3;
        Xe = Xe[0];
        var pt, Rt;
        p ? (pt = Xe.registeredClass, Rt = pt.instancePrototype) : Rt = pi.prototype;
        var xt = Ds(Te, function(...vi) {
          if (Object.getPrototypeOf(this) !== Ft) throw new Tt(`Use 'new' to construct ${Te}`);
          if (Yt.constructor_body === void 0) throw new Tt(`${Te} has no accessible constructor`);
          var Xi = Yt.constructor_body[vi.length];
          if (Xi === void 0) throw new Tt(`Tried to invoke ctor of ${Te} with invalid number of parameters (${vi.length}) - expected (${Object.keys(Yt.constructor_body).toString()}) parameters instead!`);
          return Xi.apply(this, vi);
        }), Ft = Object.create(Rt, {
          constructor: {
            value: xt
          }
        });
        xt.prototype = Ft;
        var Yt = new th(Te, xt, Ft, Ue, pt, x, N, le);
        Yt.baseClass && ((_a3 = Yt.baseClass).__derivedClasses ?? (_a3.__derivedClasses = []), Yt.baseClass.__derivedClasses.push(Yt));
        var vn = new $s(Te, Yt, true, false, false), Nn = new $s(Te + "*", Yt, false, false, false), Kt = new $s(Te + " const*", Yt, false, true, false);
        return Gn[s] = {
          pointerType: Nn,
          constPointerType: Kt
        }, wc(Ee, xt), [
          vn,
          Nn,
          Kt
        ];
      });
    }, Qo = (s, l) => {
      for (var d = [], p = 0; p < s; p++) d.push(Y[l + p * 4 >> 2]);
      return d;
    }, ea = (s) => {
      for (; s.length; ) {
        var l = s.pop(), d = s.pop();
        d(l);
      }
    };
    function Sc(s) {
      for (var l = 1; l < s.length; ++l) if (s[l] !== null && s[l].destructorFunction === void 0) return true;
      return false;
    }
    function ch(s, l, d, p, w) {
      if (s < l || s > d) {
        var x = l == d ? l : `${l} to ${d}`;
        w(`function ${p} called with ${s} arguments, expected ${x}`);
      }
    }
    function uh(s, l, d, p) {
      var w = Sc(s), x = s.length - 2, C = [], N = [
        "fn"
      ];
      l && N.push("thisWired");
      for (var B = 0; B < x; ++B) C.push(`arg${B}`), N.push(`arg${B}Wired`);
      C = C.join(","), N = N.join(",");
      var le = `return function (${C}) {
`;
      le += `checkArgCount(arguments.length, minArgs, maxArgs, humanName, throwBindingError);
`, w && (le += `var destructors = [];
`);
      var Te = w ? "destructors" : "null", Be = [
        "humanName",
        "throwBindingError",
        "invoker",
        "fn",
        "runDestructors",
        "fromRetWire",
        "toClassParamWire"
      ];
      l && (le += `var thisWired = toClassParamWire(${Te}, this);
`);
      for (var B = 0; B < x; ++B) {
        var Ue = `toArg${B}Wire`;
        le += `var arg${B}Wired = ${Ue}(${Te}, arg${B});
`, Be.push(Ue);
      }
      if (le += (d || p ? "var rv = " : "") + `invoker(${N});
`, w) le += `runDestructors(destructors);
`;
      else for (var B = l ? 1 : 2; B < s.length; ++B) {
        var Ee = B === 1 ? "thisWired" : "arg" + (B - 2) + "Wired";
        s[B].destructorFunction !== null && (le += `${Ee}_dtor(${Ee});
`, Be.push(`${Ee}_dtor`));
      }
      return d && (le += `var ret = fromRetWire(rv);
return ret;
`), le += `}
`, Be.push("checkArgCount", "minArgs", "maxArgs"), le = `if (arguments.length !== ${Be.length}){ throw new Error(humanName + "Expected ${Be.length} closure arguments " + arguments.length + " given."); }
${le}`, new Function(Be, le);
    }
    function dh(s) {
      for (var l = s.length - 2, d = s.length - 1; d >= 2 && s[d].optional; --d) l--;
      return l;
    }
    function ta(s, l, d, p, w, x) {
      var C = l.length;
      C < 2 && ze("argTypes array size mismatch! Must at least get return value and 'this' types!"), S(!x, "Async bindings are only supported with JSPI.");
      for (var N = l[1] !== null && d !== null, B = Sc(l), le = !l[0].isVoid, Te = C - 2, Be = dh(l), Ue = l[0], Ee = l[1], Xe = [
        s,
        ze,
        p,
        w,
        ea,
        Ue.fromWireType.bind(Ue),
        Ee == null ? void 0 : Ee.toWireType.bind(Ee)
      ], pt = 2; pt < C; ++pt) {
        var Rt = l[pt];
        Xe.push(Rt.toWireType.bind(Rt));
      }
      if (!B) for (var pt = N ? 1 : 2; pt < l.length; ++pt) l[pt].destructorFunction !== null && Xe.push(l[pt].destructorFunction);
      Xe.push(ch, Be, Te);
      var Ft = uh(l, N, le, x)(...Xe);
      return Ds(s, Ft);
    }
    var fh = (s, l, d, p, w, x) => {
      S(l > 0);
      var C = Qo(l, d);
      w = wr(p, w), kr([], [
        s
      ], (N) => {
        N = N[0];
        var B = `constructor ${N.name}`;
        if (N.registeredClass.constructor_body === void 0 && (N.registeredClass.constructor_body = []), N.registeredClass.constructor_body[l - 1] !== void 0) throw new Tt(`Cannot register multiple constructors with identical number of parameters (${l - 1}) for class '${N.name}'! Overload resolution is currently only performed using the parameter count, not actual type info!`);
        return N.registeredClass.constructor_body[l - 1] = () => {
          mi(`Cannot construct ${N.name} due to unbound types`, C);
        }, kr([], C, (le) => (le.splice(1, 0, null), N.registeredClass.constructor_body[l - 1] = ta(B, le, null, w, x), [])), [];
      });
    }, xc = (s) => {
      s = s.trim();
      const l = s.indexOf("(");
      return l === -1 ? s : (S(s.endsWith(")"), "Parentheses for argument names should match."), s.slice(0, l));
    }, hh = (s, l, d, p, w, x, C, N, B, le) => {
      var Te = Qo(d, p);
      l = F(l), l = xc(l), x = wr(w, x, B), kr([], [
        s
      ], (Be) => {
        Be = Be[0];
        var Ue = `${Be.name}.${l}`;
        l.startsWith("@@") && (l = Symbol[l.substring(2)]), N && Be.registeredClass.pureVirtualFunctions.push(l);
        function Ee() {
          mi(`Cannot call ${Ue} due to unbound types`, Te);
        }
        var Xe = Be.registeredClass.instancePrototype, pt = Xe[l];
        return pt === void 0 || pt.overloadTable === void 0 && pt.className !== Be.name && pt.argCount === d - 2 ? (Ee.argCount = d - 2, Ee.className = Be.name, Xe[l] = Ee) : (bc(Xe, l, Ue), Xe[l].overloadTable[d - 2] = Ee), kr([], Te, (Rt) => {
          var xt = ta(Ue, Rt, Be, x, C, B);
          return Xe[l].overloadTable === void 0 ? (xt.argCount = d - 2, Xe[l] = xt) : Xe[l].overloadTable[d - 2] = xt, [];
        }), [];
      });
    }, Tc = (s, l, d) => (s instanceof Object || ze(`${d} with invalid "this": ${s}`), s instanceof l.registeredClass.constructor || ze(`${d} incompatible with "this" of type ${s.constructor.name}`), s.$$.ptr || ze(`cannot call emscripten binding method ${d} on deleted object`), Us(s.$$.ptr, s.$$.ptrType.registeredClass, l.registeredClass)), ph = (s, l, d, p, w, x, C, N, B, le) => {
      l = F(l), w = wr(p, w), kr([], [
        s
      ], (Te) => {
        Te = Te[0];
        var Be = `${Te.name}.${l}`, Ue = {
          get() {
            mi(`Cannot access ${Be} due to unbound types`, [
              d,
              C
            ]);
          },
          enumerable: true,
          configurable: true
        };
        return B ? Ue.set = () => mi(`Cannot access ${Be} due to unbound types`, [
          d,
          C
        ]) : Ue.set = (Ee) => ze(Be + " is a read-only property"), Object.defineProperty(Te.registeredClass.instancePrototype, l, Ue), kr([], B ? [
          d,
          C
        ] : [
          d
        ], (Ee) => {
          var Xe = Ee[0], pt = {
            get() {
              var xt = Tc(this, Te, Be + " getter");
              return Xe.fromWireType(w(x, xt));
            },
            enumerable: true
          };
          if (B) {
            B = wr(N, B);
            var Rt = Ee[1];
            pt.set = function(xt) {
              var Ft = Tc(this, Te, Be + " setter"), Yt = [];
              B(le, Ft, Rt.toWireType(Yt, xt)), ea(Yt);
            };
          }
          return Object.defineProperty(Te.registeredClass.instancePrototype, l, pt), [];
        }), [];
      });
    }, mh = (s, l, d) => {
      s = F(s), kr([], [
        l
      ], (p) => (p = p[0], n[s] = p.fromWireType(d), []));
    }, Ec = [], rr = [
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
    ], na = (s) => {
      s > 9 && --rr[s + 1] === 0 && (S(rr[s] !== void 0, "Decref for unallocated handle."), rr[s], rr[s] = void 0, Ec.push(s));
    }, Xn = {
      toValue: (s) => (s || ze(`Cannot use deleted val. handle = ${s}`), S(s === 2 || rr[s] !== void 0 && s % 2 === 0, `invalid handle: ${s}`), rr[s]),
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
            const l = Ec.pop() || rr.length;
            return rr[l] = s, rr[l + 1] = 1, l;
          }
        }
      }
    }, gh = {
      name: "emscripten::val",
      fromWireType: (s) => {
        var l = Xn.toValue(s);
        return na(s), l;
      },
      toWireType: (s, l) => Xn.toHandle(l),
      readValueFromPointer: Bs,
      destructorFunction: null
    }, vh = (s) => ht(s, gh), ra = (s, l, d) => {
      switch (l) {
        case 1:
          return d ? function(p) {
            return this.fromWireType(Ce[p]);
          } : function(p) {
            return this.fromWireType(De[p]);
          };
        case 2:
          return d ? function(p) {
            return this.fromWireType(te[p >> 1]);
          } : function(p) {
            return this.fromWireType(ae[p >> 1]);
          };
        case 4:
          return d ? function(p) {
            return this.fromWireType(ie[p >> 2]);
          } : function(p) {
            return this.fromWireType(Y[p >> 2]);
          };
        default:
          throw new TypeError(`invalid integer width (${l}): ${s}`);
      }
    };
    function yh(s) {
      return s === 0 ? "object" : s === 1 ? "number" : "string";
    }
    var bh = (s, l, d, p, w) => {
      l = F(l);
      const x = yh(w);
      switch (x) {
        case "object": {
          let le = function() {
          };
          le.values = {}, ht(s, {
            name: l,
            constructor: le,
            valueType: x,
            fromWireType: function(Te) {
              return this.constructor.values[Te];
            },
            toWireType: (Te, Be) => Be.value,
            readValueFromPointer: ra(l, d, p),
            destructorFunction: null
          }), Gi(l, le);
          break;
        }
        case "number": {
          var C = {};
          ht(s, {
            name: l,
            keysMap: C,
            valueType: x,
            fromWireType: (le) => le,
            toWireType: (le, Te) => Te,
            readValueFromPointer: ra(l, d, p),
            destructorFunction: null
          }), Gi(l, C), delete n[l].argCount;
          break;
        }
        case "string": {
          var N = {}, B = {}, C = {};
          ht(s, {
            name: l,
            valuesMap: N,
            reverseMap: B,
            keysMap: C,
            valueType: x,
            fromWireType: function(Te) {
              return this.reverseMap[Te];
            },
            toWireType: function(Te, Be) {
              return this.valuesMap[Be];
            },
            readValueFromPointer: ra(l, d, p),
            destructorFunction: null
          }), Gi(l, C), delete n[l].argCount;
          break;
        }
      }
    }, Ac = (s, l) => {
      var d = Ye[s];
      return d === void 0 && ze(`${l} has unknown type ${_c(s)}`), d;
    }, wh = (s, l, d) => {
      var p = Ac(s, "enum");
      switch (l = F(l), p.valueType) {
        case "object": {
          var w = p.constructor, x = Object.create(p.constructor.prototype, {
            value: {
              value: d
            },
            constructor: {
              value: Ds(`${p.name}_${l}`, function() {
              })
            }
          });
          w.values[d] = x, w[l] = x;
          break;
        }
        case "number": {
          p.keysMap[l] = d;
          break;
        }
        case "string": {
          p.valuesMap[l] = d, p.reverseMap[d] = l, p.keysMap[l] = l;
          break;
        }
      }
    }, kh = (s, l) => {
      switch (l) {
        case 4:
          return function(d) {
            return this.fromWireType(st[d >> 2]);
          };
        case 8:
          return function(d) {
            return this.fromWireType(G[d >> 3]);
          };
        default:
          throw new TypeError(`invalid float width (${l}): ${s}`);
      }
    }, _h = (s, l, d) => {
      l = F(l), ht(s, {
        name: l,
        fromWireType: (p) => p,
        toWireType: (p, w) => {
          if (typeof w != "number" && typeof w != "boolean") throw new TypeError(`Cannot convert ${Et(w)} to ${l}`);
          return w;
        },
        readValueFromPointer: kh(l, d),
        destructorFunction: null
      });
    }, Sh = (s, l, d, p, w, x, C, N) => {
      var B = Qo(l, d);
      s = F(s), s = xc(s), w = wr(p, w, C), Gi(s, function() {
        mi(`Cannot call ${s} due to unbound types`, B);
      }, l - 1), kr([], B, (le) => {
        var Te = [
          le[0],
          null
        ].concat(le.slice(1));
        return wc(s, ta(s, Te, null, w, x, C), l - 1), [];
      });
    }, xh = (s, l, d, p, w) => {
      l = F(l);
      const x = p === 0;
      let C = (B) => B;
      if (x) {
        var N = 32 - 8 * d;
        C = (B) => B << N >>> N, w = C(w);
      }
      ht(s, {
        name: l,
        fromWireType: C,
        toWireType: (B, le) => {
          if (typeof le != "number" && typeof le != "boolean") throw new TypeError(`Cannot convert "${Et(le)}" to ${l}`);
          return en(l, le, p, w), le;
        },
        readValueFromPointer: Zt(l, d, p !== 0),
        destructorFunction: null
      });
    }, Th = (s, l, d) => {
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
      function x(C) {
        var N = Y[C >> 2], B = Y[C + 4 >> 2];
        return new w(Ce.buffer, B, N);
      }
      d = F(d), ht(s, {
        name: d,
        fromWireType: x,
        readValueFromPointer: x
      }, {
        ignoreDuplicateRegistrations: true
      });
    }, Eh = (s, l, d) => (S(typeof d == "number", "stringToUTF8(str, outPtr, maxBytesToWrite) is missing the third parameter that specifies the length of the output buffer!"), wn(s, De, l, d)), Ah = (s, l) => {
      l = F(l), ht(s, {
        name: l,
        fromWireType(d) {
          var p = Y[d >> 2], w = d + 4, x;
          return x = rt(w, p, true), Rr(d), x;
        },
        toWireType(d, p) {
          p instanceof ArrayBuffer && (p = new Uint8Array(p));
          var w, x = typeof p == "string";
          x || ArrayBuffer.isView(p) && p.BYTES_PER_ELEMENT == 1 || ze("Cannot pass non-string to std::string"), x ? w = Xt(p) : w = p.length;
          var C = sa(4 + w + 1), N = C + 4;
          return Y[C >> 2] = w, x ? Eh(p, N, w + 1) : De.set(p, N), d !== null && d.push(Rr, C), C;
        },
        readValueFromPointer: Bs,
        destructorFunction(d) {
          Rr(d);
        }
      });
    }, Pc = globalThis.TextDecoder ? new TextDecoder("utf-16le") : void 0, Ph = (s, l, d) => {
      S(s % 2 == 0, "Pointer passed to UTF16ToString must be aligned to two bytes!");
      var p = s >> 1, w = Me(ae, p, l / 2, d);
      if (w - p > 16 && Pc) return Pc.decode(ae.subarray(p, w));
      for (var x = "", C = p; C < w; ++C) {
        var N = ae[C];
        x += String.fromCharCode(N);
      }
      return x;
    }, Mh = (s, l, d) => {
      if (S(l % 2 == 0, "Pointer passed to stringToUTF16 must be aligned to two bytes!"), S(typeof d == "number", "stringToUTF16(str, outPtr, maxBytesToWrite) is missing the third parameter that specifies the length of the output buffer!"), d ?? (d = 2147483647), d < 2) return 0;
      d -= 2;
      for (var p = l, w = d < s.length * 2 ? d / 2 : s.length, x = 0; x < w; ++x) {
        var C = s.charCodeAt(x);
        te[l >> 1] = C, l += 2;
      }
      return te[l >> 1] = 0, l - p;
    }, Ch = (s) => s.length * 2, Rh = (s, l, d) => {
      S(s % 4 == 0, "Pointer passed to UTF32ToString must be aligned to four bytes!");
      for (var p = "", w = s >> 2, x = 0; !(x >= l / 4); x++) {
        var C = Y[w + x];
        if (!C && !d) break;
        p += String.fromCodePoint(C);
      }
      return p;
    }, Ih = (s, l, d) => {
      if (S(l % 4 == 0, "Pointer passed to stringToUTF32 must be aligned to four bytes!"), S(typeof d == "number", "stringToUTF32(str, outPtr, maxBytesToWrite) is missing the third parameter that specifies the length of the output buffer!"), d ?? (d = 2147483647), d < 4) return 0;
      for (var p = l, w = p + d - 4, x = 0; x < s.length; ++x) {
        var C = s.codePointAt(x);
        if (C > 65535 && x++, ie[l >> 2] = C, l += 4, l + 4 > w) break;
      }
      return ie[l >> 2] = 0, l - p;
    }, Lh = (s) => {
      for (var l = 0, d = 0; d < s.length; ++d) {
        var p = s.codePointAt(d);
        p > 65535 && d++, l += 4;
      }
      return l;
    }, Oh = (s, l, d) => {
      d = F(d);
      var p, w, x;
      l === 2 ? (p = Ph, w = Mh, x = Ch) : (S(l === 4, "only 2-byte and 4-byte strings are currently supported"), p = Rh, w = Ih, x = Lh), ht(s, {
        name: d,
        fromWireType: (C) => {
          var N = Y[C >> 2], B = p(C + 4, N * l, true);
          return Rr(C), B;
        },
        toWireType: (C, N) => {
          typeof N != "string" && ze(`Cannot pass non-string to C++ string type ${d}`);
          var B = x(N), le = sa(4 + B + l);
          return Y[le >> 2] = B / l, w(N, le + 4, B + l), C !== null && C.push(Rr, le), le;
        },
        readValueFromPointer: Bs,
        destructorFunction(C) {
          Rr(C);
        }
      });
    }, Fh = (s, l) => {
      l = F(l), ht(s, {
        isVoid: true,
        name: l,
        fromWireType: () => {
        },
        toWireType: (d, p) => {
        }
      });
    }, ia = [], Nh = (s) => {
      var l = ia.length;
      return ia.push(s), l;
    }, Dh = (s, l) => {
      for (var d = new Array(s), p = 0; p < s; ++p) d[p] = Ac(Y[l + p * 4 >> 2], `parameter ${p}`);
      return d;
    }, Uh = (s, l, d) => {
      var p = [], w = s(p, d);
      return p.length && (Y[l >> 2] = Xn.toHandle(p)), w;
    }, Bh = {}, Mc = (s) => {
      var l = Bh[s];
      return l === void 0 ? F(s) : l;
    }, $h = (s, l, d) => {
      var p = 8, [w, ...x] = Dh(s, l), C = w.toWireType.bind(w), N = x.map((Ee) => Ee.readValueFromPointer.bind(Ee));
      s--;
      var B = {
        toValue: Xn.toValue
      }, le = N.map((Ee, Xe) => {
        var pt = `argFromPtr${Xe}`;
        return B[pt] = Ee, `${pt}(args${Xe ? "+" + Xe * p : ""})`;
      }), Te;
      switch (d) {
        case 0:
          Te = "toValue(handle)";
          break;
        case 2:
          Te = "new (toValue(handle))";
          break;
        case 3:
          Te = "";
          break;
        case 1:
          B.getStringOrSymbol = Mc, Te = "toValue(handle)[getStringOrSymbol(methodName)]";
          break;
      }
      Te += `(${le})`, w.isVoid || (B.toReturnWire = C, B.emval_returnValue = Uh, Te = `return emval_returnValue(toReturnWire, destructorsRef, ${Te})`), Te = `return function (handle, methodName, destructorsRef, args) {
${Te}
}`;
      var Be = new Function(Object.keys(B), Te)(...Object.values(B)), Ue = `methodCaller<(${x.map((Ee) => Ee.name)}) => ${w.name}>`;
      return Nh(Ds(Ue, Be));
    }, Wh = (s) => {
      s > 9 && (rr[s + 1] += 1);
    }, zh = (s, l, d, p, w) => ia[s](l, d, p, w), Hh = () => Xn.toHandle([]), qh = (s) => Xn.toHandle(Mc(s)), Vh = () => Xn.toHandle({}), Yh = (s) => {
      var l = Xn.toValue(s);
      ea(l), na(s);
    }, jh = (s, l, d) => {
      s = Xn.toValue(s), l = Xn.toValue(l), d = Xn.toValue(d), s[l] = d;
    }, Gh = () => Date.now(), Xh = () => 2147483648, Kh = (s, l) => (S(l, "alignment argument is required"), Math.ceil(s / l) * l), Jh = (s) => {
      var l = Ws.buffer.byteLength, d = (s - l + 65535) / 65536 | 0;
      try {
        return Ws.grow(d), oe(), 1;
      } catch (p) {
        L(`growMemory: Attempted to grow heap from ${l} bytes to ${s} bytes, but got error: ${p}`);
      }
    }, Zh = (s) => {
      var l = De.length;
      s >>>= 0, S(s > l);
      var d = Xh();
      if (s > d) return L(`Cannot enlarge memory, requested ${s} bytes, but the limit is ${d} bytes!`), false;
      for (var p = 1; p <= 4; p *= 2) {
        var w = l * (1 + 0.2 / p);
        w = Math.min(w, s + 100663296);
        var x = Math.min(d, Kh(Math.max(s, w), 65536)), C = Jh(x);
        if (C) return true;
      }
      return L(`Failed to grow the heap from ${l} bytes to ${x} bytes, not enough memory!`), false;
    }, Cc = 0, Rc = () => We || Cc > 0, Qh = (s) => {
      var _a3;
      Rc() || ((_a3 = n.onExit) == null ? void 0 : _a3.call(n, s), U = true), h(s, new D(s));
    }, ep = (s, l) => {
      if (wp(), Rc() && !l) {
        var d = `program exited (with status: ${s}), but keepRuntimeAlive() is set (counter=${Cc}) due to an async operation, so halting execution but not exiting the runtime or preventing further async execution (you can use emscripten_force_exit, if you want to force a true shutdown)`;
        he == null ? void 0 : he(d), L(d);
      }
      Qh(s);
    }, tp = ep;
    function np(s) {
      try {
        var l = kt.getStreamFromFD(s);
        return g.close(l), 0;
      } catch (d) {
        if (typeof g > "u" || d.name !== "ErrnoError") throw d;
        return d.errno;
      }
    }
    var rp = (s, l, d, p) => {
      for (var w = 0, x = 0; x < d; x++) {
        var C = Y[l >> 2], N = Y[l + 4 >> 2];
        l += 8;
        var B = g.read(s, Ce, C, N, p);
        if (B < 0) return -1;
        if (w += B, B < N) break;
      }
      return w;
    };
    function ip(s, l, d, p) {
      try {
        var w = kt.getStreamFromFD(s), x = rp(w, l, d);
        return Y[p >> 2] = x, 0;
      } catch (C) {
        if (typeof g > "u" || C.name !== "ErrnoError") throw C;
        return C.errno;
      }
    }
    var sp = 9007199254740992, op = -9007199254740992, ap = (s) => s < op || s > sp ? NaN : Number(s);
    function lp(s, l, d, p) {
      l = ap(l);
      try {
        if (isNaN(l)) return 61;
        var w = kt.getStreamFromFD(s);
        return g.llseek(w, l, d), Ie[p >> 3] = BigInt(w.position), w.getdents && l === 0 && d === 0 && (w.getdents = null), 0;
      } catch (x) {
        if (typeof g > "u" || x.name !== "ErrnoError") throw x;
        return x.errno;
      }
    }
    var cp = (s, l, d, p) => {
      for (var w = 0, x = 0; x < d; x++) {
        var C = Y[l >> 2], N = Y[l + 4 >> 2];
        l += 8;
        var B = g.write(s, Ce, C, N, p);
        if (B < 0) return -1;
        if (w += B, B < N) break;
      }
      return w;
    };
    function up(s, l, d, p) {
      try {
        var w = kt.getStreamFromFD(s), x = cp(w, l, d);
        return Y[p >> 2] = x, 0;
      } catch (C) {
        if (typeof g > "u" || C.name !== "ErrnoError") throw C;
        return C.errno;
      }
    }
    var dp = (...s) => g.createPath(...s), fp = (...s) => g.unlink(...s), hp = (...s) => g.createLazyFile(...s), pp = (...s) => g.createDevice(...s);
    g.createPreloadedFile = Cn, g.preloadFile = Mt, g.staticInit(), Zo(), sh(), S(rr.length === 5 * 2);
    {
      if (n.noExitRuntime && (We = n.noExitRuntime), n.preloadPlugins && (wt = n.preloadPlugins), n.print && (M = n.print), n.printErr && (L = n.printErr), n.wasmBinary && (T = n.wasmBinary), vp(), n.arguments && n.arguments, n.thisProgram && n.thisProgram, S(typeof n.memoryInitializerPrefixURL > "u", "Module.memoryInitializerPrefixURL option was removed, use Module.locateFile instead"), S(typeof n.pthreadMainPrefixURL > "u", "Module.pthreadMainPrefixURL option was removed, use Module.locateFile instead"), S(typeof n.cdInitializerPrefixURL > "u", "Module.cdInitializerPrefixURL option was removed, use Module.locateFile instead"), S(typeof n.filePackagePrefixURL > "u", "Module.filePackagePrefixURL option was removed, use Module.locateFile instead"), S(typeof n.read > "u", "Module.read option was removed"), S(typeof n.readAsync > "u", "Module.readAsync option was removed (modify readAsync in JS)"), S(typeof n.readBinary > "u", "Module.readBinary option was removed (modify readBinary in JS)"), S(typeof n.setWindowTitle > "u", "Module.setWindowTitle option was removed (modify emscripten_set_window_title in JS)"), S(typeof n.TOTAL_MEMORY > "u", "Module.TOTAL_MEMORY has been renamed Module.INITIAL_MEMORY"), S(typeof n.ENVIRONMENT > "u", "Module.ENVIRONMENT has been deprecated. To force the environment, use the ENVIRONMENT compile-time option (for example, -sENVIRONMENT=web or -sENVIRONMENT=node)"), S(typeof n.STACK_SIZE > "u", "STACK_SIZE can no longer be set at runtime.  Use -sSTACK_SIZE at link time"), S(typeof n.wasmMemory > "u", "Use of `wasmMemory` detected.  Use -sIMPORTED_MEMORY to define wasmMemory externally"), S(typeof n.INITIAL_MEMORY > "u", "Detected runtime INITIAL_MEMORY setting.  Use -sIMPORTED_MEMORY to define wasmMemory dynamically"), n.preInit) for (typeof n.preInit == "function" && (n.preInit = [
        n.preInit
      ]); n.preInit.length > 0; ) n.preInit.shift()();
      W("preInit");
    }
    n.addRunDependency = vt, n.removeRunDependency = Ke, n.FS_preloadFile = Mt, n.FS_unlink = fp, n.FS_createPath = dp, n.FS_createDevice = pp, n.FS = g, n.FS_createDataFile = br, n.FS_createLazyFile = hp;
    var mp = [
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
    mp.forEach(ee);
    var gp = [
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
    gp.forEach(fe);
    function vp() {
      ve("fetchSettings"), ve("logReadFiles"), ve("loadSplitModule"), ve("onMalloc"), ve("onRealloc"), ve("onFree"), ve("onSbrkGrow");
    }
    var Ic = me("___getTypeName"), sa = me("_malloc"), Rr = me("_free"), oa = me("_fflush"), aa = me("_emscripten_stack_get_end"), Lc = me("_strerror"), Oc = me("_emscripten_stack_init"), Ws = me("wasmMemory"), la = me("wasmTable");
    function yp(s) {
      S(typeof s.__getTypeName < "u", "missing Wasm export: __getTypeName"), S(typeof s.malloc < "u", "missing Wasm export: malloc"), S(typeof s.free < "u", "missing Wasm export: free"), S(typeof s.fflush < "u", "missing Wasm export: fflush"), S(typeof s.emscripten_stack_get_end < "u", "missing Wasm export: emscripten_stack_get_end"), S(typeof s.emscripten_stack_get_base < "u", "missing Wasm export: emscripten_stack_get_base"), S(typeof s.strerror < "u", "missing Wasm export: strerror"), S(typeof s.emscripten_stack_init < "u", "missing Wasm export: emscripten_stack_init"), S(typeof s.emscripten_stack_get_free < "u", "missing Wasm export: emscripten_stack_get_free"), S(typeof s._emscripten_stack_restore < "u", "missing Wasm export: _emscripten_stack_restore"), S(typeof s._emscripten_stack_alloc < "u", "missing Wasm export: _emscripten_stack_alloc"), S(typeof s.emscripten_stack_get_current < "u", "missing Wasm export: emscripten_stack_get_current"), S(typeof s.memory < "u", "missing Wasm export: memory"), S(typeof s.__indirect_function_table < "u", "missing Wasm export: __indirect_function_table"), Ic = z("__getTypeName", 1), sa = z("malloc", 1), Rr = z("free", 1), oa = z("fflush", 1), aa = s.emscripten_stack_get_end, s.emscripten_stack_get_base, Lc = z("strerror", 1), Oc = s.emscripten_stack_init, s.emscripten_stack_get_free, s._emscripten_stack_restore, s._emscripten_stack_alloc, s.emscripten_stack_get_current, Ws = n.wasmMemory = s.memory, la = s.__indirect_function_table;
    }
    var Fc = {
      __assert_fail: jt,
      __cxa_throw: Gt,
      __syscall_fcntl64: fn,
      __syscall_ioctl: jn,
      __syscall_openat: hn,
      _abort_js: gn,
      _embind_register_bigint: fr,
      _embind_register_bool: _n,
      _embind_register_class: lh,
      _embind_register_class_constructor: fh,
      _embind_register_class_function: hh,
      _embind_register_class_property: ph,
      _embind_register_constant: mh,
      _embind_register_emval: vh,
      _embind_register_enum: bh,
      _embind_register_enum_value: wh,
      _embind_register_float: _h,
      _embind_register_function: Sh,
      _embind_register_integer: xh,
      _embind_register_memory_view: Th,
      _embind_register_std_string: Ah,
      _embind_register_std_wstring: Oh,
      _embind_register_void: Fh,
      _emval_create_invoker: $h,
      _emval_decref: na,
      _emval_incref: Wh,
      _emval_invoke: zh,
      _emval_new_array: Hh,
      _emval_new_cstring: qh,
      _emval_new_object: Vh,
      _emval_run_destructors: Yh,
      _emval_set_property: jh,
      emscripten_date_now: Gh,
      emscripten_resize_heap: Zh,
      exit: tp,
      fd_close: np,
      fd_read: ip,
      fd_seek: lp,
      fd_write: up
    }, Nc;
    function bp() {
      Oc(), O();
    }
    function ca() {
      if (se > 0) {
        Fe = ca;
        return;
      }
      if (bp(), ge(), se > 0) {
        Fe = ca;
        return;
      }
      function s() {
        var _a3;
        S(!Nc), Nc = true, n.calledRun = true, !U && (we(), Ae == null ? void 0 : Ae(n), (_a3 = n.onRuntimeInitialized) == null ? void 0 : _a3.call(n), W("onRuntimeInitialized"), S(!n._main, 'compiled without a main, but one is present. if you added it from JS, use Module["onRuntimeInitialized"]'), Pe());
      }
      n.setStatus ? (n.setStatus("Running..."), setTimeout(() => {
        setTimeout(() => n.setStatus(""), 1), s();
      }, 1)) : s(), H();
    }
    function wp() {
      var _a3;
      var s = M, l = L, d = false;
      M = L = (B) => {
        d = true;
      };
      try {
        oa(0);
        for (var p of [
          "stdout",
          "stderr"
        ]) {
          var w = g.analyzePath("/dev/" + p);
          if (!w) return;
          var x = w.object, C = x.rdev, N = mn.ttys[C];
          ((_a3 = N == null ? void 0 : N.output) == null ? void 0 : _a3.length) && (d = true);
        }
      } catch {
      }
      M = s, L = l, d && ct("stdio streams had content in them that was not flushed. you should set EXIT_RUNTIME to 1 (see the Emscripten FAQ), or make sure to emit a newline when you printf etc.");
    }
    var gi;
    gi = await K(), ca(), Le ? e = n : e = new Promise((s, l) => {
      Ae = s, he = l;
    });
    for (const s of Object.keys(n)) s in t || Object.defineProperty(t, s, {
      configurable: true,
      get() {
        pe(`Access to module property ('${s}') is no longer possible via the module constructor argument; Instead, use the result of the module constructor.`);
      }
    });
    return e;
  }
  const Hn = (t) => t;
  function Ya(t) {
    return true;
  }
  let qs = null;
  function Gp() {
    return qs || (qs = jp({
      print: (t) => console.log("micropolisengine:", t),
      printErr: (t) => console.error("micropolisengine: ERROR:", t),
      setStatus: (t) => console.log("micropolisengine: status:", t),
      locateFile: (t) => Hn(t.startsWith("/") ? t : `/${t}`),
      onRuntimeInitialized: () => console.log("micropolisengine: runtime initialized")
    }), qs);
  }
  function Qu(t) {
    if (!t) return null;
    try {
      const e = t.wasmMemory;
      if (e == null ? void 0 : e.buffer) return new Uint16Array(e.buffer);
    } catch {
    }
    try {
      const e = t.HEAPU16;
      if (e == null ? void 0 : e.buffer) return e;
    } catch {
    }
    return null;
  }
  function Wc(t, e) {
    const n = Qu(t);
    if (!n) return null;
    const r = e.getMapAddress() / 2, i = r + e.getMapSize() / 2, a = n.subarray(r, i), c = e.getMopAddress() / 2, u = c + e.getMopSize() / 2, f = n.subarray(c, u);
    return {
      mapData: a,
      mopData: f
    };
  }
  let _r = null, Dn = null;
  const ga = "__MICROPOLIS_SINGLETON__";
  function zl() {
    const t = globalThis;
    return t[ga] || (t[ga] = {
      simulator: null,
      engine: null,
      viewCount: 0
    }), t[ga];
  }
  async function Xp() {
    const t = zl();
    return t.engine ? (_r = t.engine, _r) : _r ? (t.engine = _r, _r) : (_r = await Gp(), t.engine = _r, _r);
  }
  class Kp {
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
      __publicField(this, "speed", Wi(Do));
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
    async initialize(e = null, n) {
      if (this.micropolis || this.callback || this.tickIntervalId) try {
        this.dispose();
      } catch {
      }
      if (this.disposed = false, this.micropolisengine = await Xp(), this.micropolisengine === null) {
        console.warn("MicropolisSimulator: error loading engine module.");
        return;
      }
      if (this.micropolis = new _r.Micropolis(), this.micropolis === null) {
        console.warn("MicropolisSimulator: error creating Micropolis instance.");
        return;
      }
      e ? (this.callback = new this.micropolisengine.JSCallback(e), this.micropolis.setCallback(this.callback, this)) : this.callback = null, this.render = n || (() => {
      });
      const r = Wc(this.micropolisengine, this.micropolis);
      r ? (this.mapData = r.mapData, this.mopData = r.mopData) : console.warn("MicropolisSimulator: HEAPU16 view unavailable; mapData/mopData left null"), this.micropolis.init(), this.isInitialized = true;
    }
    syncMapViews() {
      if (!this.micropolisengine || !this.micropolis) return false;
      const e = Wc(this.micropolisengine, this.micropolis);
      return e ? (this.mapData = e.mapData, this.mopData = e.mopData, true) : false;
    }
    fillMopTiles(e) {
      if (this.mopData) for (let n = 0; n < this.mopData.length; n++) this.mopData[n] = e;
    }
    rotateMapTiles(e) {
      if (!this.mapData || !this.micropolisengine) return;
      const n = 1023, r = this.micropolisengine.WORLD_W * this.micropolisengine.WORLD_H;
      for (let i = 0; i < this.mapData.length; i++) {
        let a = this.mapData[i], c = a & n;
        c += e + 10 * r, c %= r, a = a & ~n | c & n, this.mapData[i] = a;
      }
    }
    tick() {
      var _a2, _b2, _c;
      this.disposed || (this.ticks % (((_a2 = this.speed) == null ? void 0 : _a2.every) ?? 1) === 0 && ((_b2 = this.micropolis) == null ? void 0 : _b2.simTick()), this.ticks += 1, (_c = this.micropolis) == null ? void 0 : _c.animateTiles(), this.drawViews());
    }
    drawViews() {
      if (this.renderCallbacks.size > 0) for (const e of this.renderCallbacks) try {
        e();
      } catch (n) {
        console.warn("MicropolisSimulator: view render failed:", n);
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
      const n = this.micropolis;
      if (n) {
        const r = n.simPaused;
        n.simPaused = false, n.setSpeed(e.engineSpeed), n.simPaused = r, n.setPasses(e.passes);
      }
      this.paused ? this.pausedFramesPerSecond = e.ticksPerSecond : this.setFramesPerSecond(e.ticksPerSecond), (_a2 = this.onSpeedChange) == null ? void 0 : _a2.call(this, e);
    }
    resetFramesPerSecond() {
      const e = this.framesPerSecond;
      this.setFramesPerSecond(0), this.setFramesPerSecond(e);
    }
    setFramesPerSecond(e) {
      if (this.disposed || (this.framesPerSecond = e, this.tickIntervalId !== null && clearInterval(this.tickIntervalId), e <= 0)) return;
      const n = 1e3 / e;
      this.tickIntervalId = setInterval(() => this.tick(), n);
    }
    setPaused(e) {
      var _a2;
      const n = this.paused;
      this.paused = e, this.micropolis.simPaused = e, (_a2 = this.onPausedChange) == null ? void 0 : _a2.call(this, e), !n && e ? (this.framesPerSecond !== 0 && (this.pausedFramesPerSecond = this.framesPerSecond), this.setFramesPerSecond(0)) : n && !e ? (this.framesPerSecond = this.pausedFramesPerSecond, this.setFramesPerSecond(this.framesPerSecond)) : this.resetFramesPerSecond(), this.tick();
    }
    dispose() {
      var _a2, _b2, _c, _d2;
      this.tickIntervalId !== null && (clearInterval(this.tickIntervalId), this.tickIntervalId = null), this.disposed = true, this.render = () => {
      };
      try {
        (_b2 = (_a2 = this.callback) == null ? void 0 : _a2.delete) == null ? void 0 : _b2.call(_a2);
      } catch {
      }
      try {
        (_d2 = (_c = this.micropolis) == null ? void 0 : _c.delete) == null ? void 0 : _d2.call(_c);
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
  async function Jp(t, e) {
    const n = zl();
    if (n.simulator && (Dn = n.simulator), Dn ? Dn.registerRenderCallback(e || (() => {
    })) : (Dn = new Kp(), await Dn.initialize(t, e), Dn.registerRenderCallback(e || (() => {
    })), Dn.loadDefaultCityOnce(), Dn.micropolis.enableDisasters = true, Dn.setSpeed(Dn.speed), Dn.setPaused(false), n.simulator = Dn), n.viewCount = (n.viewCount || 0) + 1, n.viewCount === 1) try {
      Dn.setPaused(false);
    } catch {
    }
    return Dn;
  }
  function Zp(t) {
    const e = zl();
    if (e.simulator && (t && e.simulator.unregisterRenderCallback(t), e.viewCount = Math.max(0, (e.viewCount || 0) - 1), e.viewCount, e.viewCount === 0)) try {
      e.simulator.setPaused(true);
    } catch {
    }
  }
  const Qp = {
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
  function Fi(t) {
    return t < 0 ? "" : Qp[t] ?? `City message #${t}`;
  }
  const ed = /* @__PURE__ */ new Set([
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
  ]), em = /* @__PURE__ */ new Set([
    20,
    23,
    41,
    42
  ]), ar = [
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
  ], td = "micropolis-tile-set";
  function tm() {
    var _a2;
    try {
      const t = Number((_a2 = globalThis.localStorage) == null ? void 0 : _a2.getItem(td));
      return Number.isInteger(t) && t >= 0 && t < ar.length ? t : 0;
    } catch {
      return 0;
    }
  }
  function Hl(t) {
    var _a2;
    try {
      (_a2 = globalThis.localStorage) == null ? void 0 : _a2.setItem(td, String(t));
    } catch {
    }
  }
  let zt = X(null);
  function xn() {
    var _a2;
    const t = (_a2 = o(zt)) == null ? void 0 : _a2.micropolis;
    if (!t) throw new Error("micropolisReactive: attach MicropolisSimulator before engine access");
    return t;
  }
  let po = X(0), ni = X(0), ri = X(0), mo = X(""), ja = X(""), Ga = X(0), Xa = X(0), Ka = X(0), go = X(0), vo = X(0), yo = X(1), ls = X(false), va = X(Ot(Do)), Ja = X(0), ya = X(0), bo = X(0), En = X(0), zc = X(0), Hc = X(Ot({
    x: 0,
    y: 0,
    w: 0,
    h: 0
  })), wo = X(0), io = X(0), Za = X(0), Qa = X(-1), el = X(0), tl = X(0), nl = X(false), rl = X(false), ns = X(false), so = X(Ot({
    visible: false
  })), il = X(0), sl = X(0), ol = X(0);
  function Dt() {
    var _a2, _b2;
    const t = (_a2 = o(zt)) == null ? void 0 : _a2.micropolis;
    t && (R(po, t.totalFunds, true), R(ni, t.cityYear, true), R(ri, t.cityMonth, true), R(mo, t.cityName, true), R(ja, t.cityFileName, true), R(go, ((_b2 = t.gameLevel) == null ? void 0 : _b2.value) ?? Number(t.gameLevel), true), R(vo, t.simSpeed, true), R(yo, t.simPasses, true), R(ls, t.simPaused, true), R(bo, t.cityTax, true), R(il, t.cityPop, true), R(sl, t.cityScore, true), R(ol, t.cityTime, true));
  }
  let ba = null, ko = X(null), nd = null, rd = null, al = null;
  const ll = /* @__PURE__ */ new Set();
  function wa() {
    for (const t of ll) try {
      t();
    } catch (e) {
      console.warn("a city-replaced listener failed:", e);
    }
  }
  const cl = /* @__PURE__ */ new Set();
  let ul = X(Ot({
    strength: 0,
    at: 0
  }));
  const qc = 2e3;
  let Jr = Ot([]);
  class nm {
    autoGoto(e, n, r, i, a) {
      var _a2;
      (_a2 = o(ko)) == null ? void 0 : _a2(r, i, true);
    }
    didGenerateMap(e, n, r) {
      Dt(), Nt(En), wa();
    }
    didLoadCity(e, n, r) {
      Dt(), Nt(En), wa();
    }
    didLoadScenario(e, n, r, i) {
      Dt(), wa();
    }
    didLoseGame(e, n) {
      Dt();
    }
    didSaveCity(e, n, r) {
      Dt();
    }
    didTool(e, n, r, i, a) {
      Nt(En);
    }
    didWinGame(e, n) {
      Dt();
    }
    didntLoadCity(e, n, r) {
    }
    didntSaveCity(e, n, r) {
    }
    makeSound(e, n, r, i, a, c) {
      nd == null ? void 0 : nd(r, i, a, c);
    }
    newGame(e, n) {
      Dt(), Nt(En);
    }
    saveCityAs(e, n, r) {
      Dt();
    }
    sendMessage(e, n, r, i, a, c, u) {
      var _a2, _b2, _c;
      R(Qa, r, true), R(el, i, true), R(tl, a, true), R(nl, c, true), R(rl, u, true);
      const f = Jr[Jr.length - 1];
      if (r > 0 && !(f && f.index === r && f.year === o(ni) && f.month === o(ri))) {
        Jr.push({
          index: r,
          x: i,
          y: a,
          picture: c,
          important: u,
          year: o(ni),
          month: o(ri)
        });
        for (const h of cl) try {
          h({
            index: r,
            x: i,
            y: a,
            important: u,
            year: o(ni),
            month: o(ri)
          });
        } catch (v) {
          console.warn("a city message listener failed:", v);
        }
        i >= 0 && a >= 0 && ed.has(r) && ((_b2 = (_a2 = o(zt)) == null ? void 0 : _a2.micropolis) == null ? void 0 : _b2.autoGoto) && ((_c = o(ko)) == null ? void 0 : _c(i, a, true)), Jr.length > qc && Jr.splice(0, Jr.length - qc);
      }
    }
    showBudgetAndWait(e, n) {
      R(ns, true), Nt(wo), rd == null ? void 0 : rd();
    }
    showZoneStatus(e, n, r, i, a, c, u, f, h, v) {
      R(so, {
        visible: true,
        tileCategory: r,
        populationDensity: i,
        landValue: a,
        crimeRate: c,
        pollution: u,
        growthRate: f,
        x: h,
        y: v
      }, true);
    }
    simulateRobots(e, n) {
    }
    simulateChurch(e, n, r, i, a) {
    }
    startEarthquake(e, n, r) {
      Nt(En), R(ul, {
        strength: r,
        at: performance.now()
      }, true), al == null ? void 0 : al(r);
    }
    startGame(e, n) {
      Dt();
    }
    startScenario(e, n, r) {
      Dt();
    }
    updateBudget(e, n) {
      Nt(wo);
    }
    updateCityName(e, n, r) {
      R(mo, r, true);
    }
    updateDate(e, n, r, i) {
      R(ni, r, true), R(ri, i, true);
    }
    updateDemand(e, n, r, i, a) {
      R(Ga, r, true), R(Xa, i, true), R(Ka, a, true);
    }
    updateEvaluation(e, n) {
      Nt(io);
    }
    updateFunds(e, n, r) {
      R(po, r, true);
    }
    updateGameLevel(e, n, r) {
      R(go, r, true);
    }
    updateHistory(e, n) {
      Nt(Za);
    }
    updateMap(e, n) {
      Nt(En);
    }
    updateOptions(e, n) {
      Nt(Ja), Dt();
    }
    updatePasses(e, n, r) {
      R(yo, r, true);
    }
    updatePaused(e, n, r) {
      R(ls, r, true);
    }
    updateSpeed(e, n, r) {
      R(vo, r, true);
    }
    updateTaxRate(e, n, r) {
      R(bo, r, true);
    }
    delete() {
    }
  }
  const rm = new nm();
  function im() {
    var _a2, _b2, _c;
    const t = (_a2 = o(zt)) == null ? void 0 : _a2.micropolis;
    return t ? {
      totalFunds: t.totalFunds,
      cityYear: t.cityYear,
      cityMonth: t.cityMonth,
      cityTime: t.cityTime,
      cityPop: t.cityPop,
      cityScore: t.cityScore,
      cityYes: t.cityYes,
      cityClass: ((_b2 = t.cityClass) == null ? void 0 : _b2.value) ?? Number(t.cityClass),
      gameLevel: ((_c = t.gameLevel) == null ? void 0 : _c.value) ?? Number(t.gameLevel),
      simSpeed: t.simSpeed,
      simPasses: t.simPasses,
      simPaused: t.simPaused,
      cityTax: t.cityTax,
      mapSerial: t.mapSerial,
      trafficAverage: t.trafficAverage,
      pollutionAverage: t.pollutionAverage,
      crimeAverage: t.crimeAverage,
      landValueAverage: t.landValueAverage,
      generatedCitySeed: t.generatedCitySeed,
      resPop: t.resPop,
      comPop: t.comPop,
      indPop: t.indPop,
      cashFlow: t.cashFlow,
      poweredZoneCount: t.poweredZoneCount,
      unpoweredZoneCount: t.unpoweredZoneCount
    } : null;
  }
  function id() {
    var _a2;
    const t = (_a2 = o(zt)) == null ? void 0 : _a2.micropolisengine;
    return t ? {
      w: t.WORLD_W,
      h: t.WORLD_H
    } : null;
  }
  function ka(t, e) {
    const n = id();
    return !n || t < 0 || e < 0 || t >= n.w || e >= n.h ? null : e * n.w + t;
  }
  const J = {
    get engineCallback() {
      return rm;
    },
    attach(t) {
      var _a2;
      R(zt, t, true), t.onPausedChange = (e) => {
        R(ls, e, true);
      }, t.onSpeedChange = (e) => {
        R(va, e.id, true);
      }, t.onTileSetChange = (e) => {
        R(ya, e, true), Hl(e);
      }, R(ya, t.tileSet ?? 0, true), R(va, ((_a2 = t.speed) == null ? void 0 : _a2.id) ?? Do, true), Dt();
    },
    detach() {
      o(zt) && (o(zt).onPausedChange = null, o(zt).onSpeedChange = null, o(zt).onTileSetChange = null), R(zt, null);
    },
    syncFromEngine: Dt,
    get quake() {
      return o(ul);
    },
    get simulator() {
      return o(zt);
    },
    get wasmModule() {
      var _a2;
      return ((_a2 = o(zt)) == null ? void 0 : _a2.micropolisengine) ?? null;
    },
    memory: {
      get mapU16() {
        var _a2;
        return ((_a2 = o(zt)) == null ? void 0 : _a2.mapData) ?? null;
      },
      get mopU16() {
        var _a2;
        return ((_a2 = o(zt)) == null ? void 0 : _a2.mopData) ?? null;
      },
      get heapU16() {
        var _a2;
        const t = (_a2 = o(zt)) == null ? void 0 : _a2.micropolisengine;
        return t ? Qu(t) : null;
      },
      get mapWordLength() {
        var _a2;
        const t = (_a2 = o(zt)) == null ? void 0 : _a2.micropolis;
        return t ? t.getMapSize() / 2 : 0;
      },
      get mopWordLength() {
        var _a2;
        const t = (_a2 = o(zt)) == null ? void 0 : _a2.micropolis;
        return t ? t.getMopSize() / 2 : 0;
      },
      bounds: id,
      tileLinearIndex: ka,
      mapByteAddress() {
        var _a2, _b2;
        return ((_b2 = (_a2 = o(zt)) == null ? void 0 : _a2.micropolis) == null ? void 0 : _b2.getMapAddress()) ?? 0;
      },
      mopByteAddress() {
        var _a2, _b2;
        return ((_b2 = (_a2 = o(zt)) == null ? void 0 : _a2.micropolis) == null ? void 0 : _b2.getMopAddress()) ?? 0;
      }
    },
    peek: {
      scalars: im,
      tile(t, e) {
        var _a2;
        const n = (_a2 = o(zt)) == null ? void 0 : _a2.micropolis;
        return !n || ka(t, e) === null ? null : n.getTile(t, e);
      }
    },
    poke: {
      setTile(t, e, n) {
        const r = xn();
        ka(t, e) !== null && (r.setTile(t, e, n), Nt(En));
      },
      setFunds(t) {
        xn().setFunds(t), Dt();
      },
      setCityTax(t) {
        xn().setCityTax(t), Dt();
      },
      setPasses(t) {
        xn().setPasses(t), Dt();
      },
      setSpeed(t) {
        xn().setSpeed(t), Dt();
      },
      setGameLevel(t) {
        xn().setGameLevel(t), Dt();
      },
      pause() {
        xn().pause(), Dt();
      },
      resume() {
        xn().resume(), Dt();
      },
      doTool(t, e, n) {
        const r = xn().doTool(t, e, n);
        return Nt(En), r;
      },
      loadCity(t) {
        const e = xn().loadCity(t);
        return Dt(), Nt(En), e;
      },
      generateSomeRandomCity() {
        xn().generateSomeRandomCity(), Dt(), Nt(En);
      },
      clearMap() {
        xn().clearMap(), Dt(), Nt(En);
      },
      generateMap(t) {
        xn().generateMap(t), Dt(), Nt(En);
      },
      updateMaps() {
        xn().updateMaps(), Nt(En);
      },
      updateEvaluation() {
        xn().updateEvaluation(), Nt(io);
      },
      updateFundsFromEngine() {
        xn().updateFunds(), Dt();
      },
      doBudget() {
        xn().doBudget(), Dt(), R(ns, false);
      },
      setAutoBudget(t) {
        xn().setAutoBudget(t), Dt();
      },
      bumpMap() {
        Nt(En);
      }
    },
    registerMapPan(t) {
      R(ko, t, true);
    },
    registerEarthquake(t) {
      al = t;
    },
    onCityReplaced(t) {
      return ll.add(t), () => void ll.delete(t);
    },
    onCityMessage(t) {
      return cl.add(t), () => void cl.delete(t);
    },
    shakeFor(t) {
      Nt(En), R(ul, {
        strength: t,
        at: performance.now()
      }, true), al == null ? void 0 : al(t);
    },
    registerBudgetWait(t) {
      rd = t;
    },
    get messageLog() {
      return Jr;
    },
    registerMapCamera(t) {
      ba = t;
    },
    get mapCamera() {
      return (ba == null ? void 0 : ba.get()) ?? null;
    },
    setMapCamera(t) {
      ba == null ? void 0 : ba.set(t);
    },
    panMapTo(t, e, n = false) {
      var _a2;
      (_a2 = o(ko)) == null ? void 0 : _a2(t, e, n);
    },
    registerSound(t) {
      nd = t;
    },
    clearBudgetModalRequest() {
      R(ns, false);
    },
    clearZoneStatus() {
      R(so, {
        visible: false
      }, true);
    },
    get attachedSimulator() {
      return o(zt);
    },
    get totalFunds() {
      return o(po);
    },
    get cityYear() {
      return o(ni);
    },
    get cityMonth() {
      return o(ri);
    },
    get cityName() {
      return o(mo);
    },
    get cityFileName() {
      return o(ja);
    },
    get demandR() {
      return o(Ga);
    },
    get demandC() {
      return o(Xa);
    },
    get demandI() {
      return o(Ka);
    },
    get gameLevel() {
      return o(go);
    },
    get simSpeed() {
      return o(vo);
    },
    get simPasses() {
      return o(yo);
    },
    get simPaused() {
      return o(ls);
    },
    get speedId() {
      return o(va);
    },
    get tileSet() {
      return o(ya);
    },
    get optionsRevision() {
      return o(Ja);
    },
    bumpOptions() {
      Nt(Ja);
    },
    get cityTax() {
      return o(bo);
    },
    get mapRevision() {
      return o(En);
    },
    get mapCameraRevision() {
      return o(zc);
    },
    bumpMapCameraRevision() {
      Nt(zc);
    },
    get mapView() {
      return o(Hc);
    },
    setMapView(t, e, n, r) {
      R(Hc, {
        x: t,
        y: e,
        w: n,
        h: r
      }, true);
    },
    get budgetRevision() {
      return o(wo);
    },
    get evaluationRevision() {
      return o(io);
    },
    get historyRevision() {
      return o(Za);
    },
    get messageIndex() {
      return o(Qa);
    },
    get messageX() {
      return o(el);
    },
    get messageY() {
      return o(tl);
    },
    get messagePicture() {
      return o(nl);
    },
    get messageImportant() {
      return o(rl);
    },
    get budgetModalRequested() {
      return o(ns);
    },
    get zoneStatus() {
      return o(so);
    },
    get cityPop() {
      return o(il);
    },
    get cityScore() {
      return o(sl);
    },
    get cityTime() {
      return o(ol);
    },
    get worldWidth() {
      var _a2, _b2;
      return ((_b2 = (_a2 = o(zt)) == null ? void 0 : _a2.micropolisengine) == null ? void 0 : _b2.WORLD_W) ?? 0;
    },
    get worldHeight() {
      var _a2, _b2;
      return ((_b2 = (_a2 = o(zt)) == null ? void 0 : _a2.micropolisengine) == null ? void 0 : _b2.WORLD_H) ?? 0;
    },
    getSnapshot() {
      var _a2, _b2, _c, _d2;
      return {
        totalFunds: o(po),
        cityYear: o(ni),
        cityMonth: o(ri),
        cityName: o(mo),
        cityFileName: o(ja),
        demandR: o(Ga),
        demandC: o(Xa),
        demandI: o(Ka),
        gameLevel: o(go),
        simSpeed: o(vo),
        simPasses: o(yo),
        simPaused: o(ls),
        cityTax: o(bo),
        mapRevision: o(En),
        budgetRevision: o(wo),
        evaluationRevision: o(io),
        historyRevision: o(Za),
        messageIndex: o(Qa),
        messageX: o(el),
        messageY: o(tl),
        messagePicture: o(nl),
        messageImportant: o(rl),
        budgetModalRequested: o(ns),
        zoneStatus: o(so),
        cityPop: o(il),
        cityScore: o(sl),
        cityTime: o(ol),
        worldWidth: ((_b2 = (_a2 = o(zt)) == null ? void 0 : _a2.micropolisengine) == null ? void 0 : _b2.WORLD_W) ?? 0,
        worldHeight: ((_d2 = (_c = o(zt)) == null ? void 0 : _c.micropolisengine) == null ? void 0 : _d2.WORLD_H) ?? 0
      };
    }
  }, yi = 1e-6;
  function _a(t, e, n) {
    return Math.max(e, Math.min(n, t));
  }
  class sm {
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
    setScreenSize(e, n) {
      this.screenWidth = e, this.screenHeight = n;
    }
    panTo(e, n) {
      this.panX = _a(e, this.panXMin, this.panXMax), this.panY = _a(n, this.panYMin, this.panYMax);
    }
    panBy(e, n) {
      this.panTo(this.panX + e, this.panY + n);
    }
    panToKeepWorldAtScreen(e, n) {
      const r = this.effectiveZoom();
      if (Math.abs(r) < yi || Math.abs(this.tileWidth) < yi || Math.abs(this.tileHeight) < yi) return;
      const [i, a] = e, [c, u] = n, f = i - (c - this.screenWidth * this.screenAnchorX) / (r * this.tileWidth), h = a - (u - this.screenHeight * this.screenAnchorY) / (r * this.tileHeight);
      this.panTo(f, h);
    }
    zoomTo(e) {
      this.zoom = _a(e, this.zoomMin, this.zoomMax);
    }
    zoomBy(e) {
      this.zoomTo(this.zoom * e);
    }
    screenToWorldTile(e) {
      const [n, r] = e, i = n - this.screenWidth * this.screenAnchorX, a = r - this.screenHeight * this.screenAnchorY, c = i / this.effectiveZoom(), u = a / this.effectiveZoom(), f = c / this.tileWidth + this.panX, h = u / this.tileHeight + this.panY;
      return [
        f,
        h
      ];
    }
    screenToWorldTileDelta(e) {
      const [n, r] = e;
      return [
        n / this.effectiveZoom() / this.tileWidth,
        r / this.effectiveZoom() / this.tileHeight
      ];
    }
    worldTileToScreen(e) {
      const [n, r] = e, i = n - this.panX, a = r - this.panY, c = this.effectiveZoom(), u = i * c * this.tileWidth + this.screenWidth * this.screenAnchorX, f = a * c * this.tileHeight + this.screenHeight * this.screenAnchorY;
      return [
        u,
        f
      ];
    }
    worldTileToScreenDelta(e) {
      const [n, r] = e;
      return [
        n * this.effectiveZoom() * this.tileWidth,
        r * this.effectiveZoom() * this.tileHeight
      ];
    }
    worldTileToWorldPixel(e) {
      const [n, r] = e;
      return [
        n * this.tileWidth,
        r * this.tileHeight
      ];
    }
    worldPixelToWorldTile(e) {
      const [n, r] = e;
      return [
        n / this.tileWidth,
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
      const n = e ?? new Float32Array(9), r = this.effectiveZoom(), i = this.tileWidth, a = this.tileHeight;
      return n[0] = r * i, n[1] = 0, n[2] = 0, n[3] = 0, n[4] = r * a, n[5] = 0, n[6] = this.screenWidth * this.screenAnchorX - this.panX * r * i, n[7] = this.screenHeight * this.screenAnchorY - this.panY * r * a, n[8] = 1, n;
    }
    screenToWorldTileMatrix(e) {
      const n = e ?? new Float32Array(9), r = this.effectiveZoom(), i = this.tileWidth, a = this.tileHeight;
      if (Math.abs(r) < yi || Math.abs(i) < yi || Math.abs(a) < yi) return n.fill(0), n[8] = 1, n;
      const c = 1 / (r * i), u = 1 / (r * a);
      return n[0] = c, n[1] = 0, n[2] = 0, n[3] = 0, n[4] = u, n[5] = 0, n[6] = this.panX - this.screenWidth * this.screenAnchorX * c, n[7] = this.panY - this.screenHeight * this.screenAnchorY * u, n[8] = 1, n;
    }
    transformWorldTileToScreen(e, n) {
      const [r, i] = e, a = this.worldTileToScreenMatrix(), c = n ?? [
        0,
        0
      ];
      return c[0] = a[0] * r + a[3] * i + a[6], c[1] = a[1] * r + a[4] * i + a[7], c;
    }
    worldTileToScreenRect(e, n, r, i) {
      const [a, c] = this.worldTileToScreen([
        e,
        n
      ]), [u, f] = this.worldTileToScreen([
        e + r,
        n + i
      ]), h = Math.min(a, u), v = Math.min(c, f);
      return {
        x: h,
        y: v,
        w: Math.abs(u - a),
        h: Math.abs(f - c)
      };
    }
    containsWorldTile(e) {
      const [n, r] = e;
      return n >= 0 && n < this.mapWidth && r >= 0 && r < this.mapHeight;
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
      let n = 1 / 0, r = 1 / 0, i = -1 / 0, a = -1 / 0;
      for (const c of e) {
        const [u, f] = this.screenToWorldTile(c);
        n = Math.min(n, u), r = Math.min(r, f), i = Math.max(i, u), a = Math.max(a, f);
      }
      return {
        minX: n,
        minY: r,
        maxX: i,
        maxY: a
      };
    }
  }
  const om = [
    "ok",
    "space",
    "bounds",
    "points",
    "_constraints",
    "_meta"
  ];
  function am(t) {
    return om.includes(t);
  }
  function lm(t) {
    return t ? Object.keys(t).filter((e) => !am(e)) : [];
  }
  function cm(t) {
    const e = {
      ...t
    };
    return e.bounds ? ("left" in e || (e.left = e.bounds.x), "top" in e || (e.top = e.bounds.y), "width" in e || (e.width = e.bounds.w), "height" in e || (e.height = e.bounds.h)) : typeof e.left == "number" && typeof e.top == "number" && typeof e.width == "number" && typeof e.height == "number" && (e.bounds = {
      x: e.left,
      y: e.top,
      w: e.width,
      h: e.height
    }), typeof e.lineWidth == "number" && !("strokeWidth" in e) && (e.strokeWidth = e.lineWidth), e;
  }
  function um(t, e) {
    return cm({
      ok: (t == null ? void 0 : t.ok) ?? true,
      space: (t == null ? void 0 : t.space) ?? "screen",
      bounds: t == null ? void 0 : t.bounds,
      points: t == null ? void 0 : t.points,
      _constraints: t == null ? void 0 : t._constraints,
      _meta: t == null ? void 0 : t._meta,
      ...dm(t),
      ...e
    });
  }
  function dm(t) {
    if (!t) return {};
    const e = {};
    for (const n of lm(t)) e[n] = t[n];
    return e;
  }
  function fm(t, e) {
    let n = false;
    e.frame > t.frame && (t.frame = e.frame);
    for (const r of e.removed ?? []) r in t.values && (delete t.values[r], n = true);
    for (const [r, i] of Object.entries(e.updates ?? {})) {
      const a = t.values[r];
      (!a || JSON.stringify(a) !== JSON.stringify(i)) && (t.values[r] = i, n = true);
    }
    for (const [r, i] of Object.entries(e.propUpdates ?? {})) {
      const a = um(t.values[r], i), c = t.values[r];
      (!c || JSON.stringify(c) !== JSON.stringify(a)) && (t.values[r] = a, n = true);
    }
    for (const [r, i] of Object.entries(e.propRemoved ?? {})) {
      const a = t.values[r];
      if (!a) continue;
      let c = false;
      for (const u of i) u in a && (delete a[u], c = true);
      c && (n = true);
    }
    return n;
  }
  function hm(t) {
    return {
      frame: 0,
      values: {}
    };
  }
  function pm(t, e, n) {
    if (typeof t == "string" || t === null) return {
      url: t,
      atlasX: 0,
      atlasY: 0,
      tileWidth: e,
      tileHeight: n,
      strideX: e,
      strideY: n,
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
    const r = t.tileWidth ?? e, i = t.tileHeight ?? n;
    return {
      id: t.id,
      url: t.url,
      atlasX: t.atlasX ?? 0,
      atlasY: t.atlasY ?? 0,
      atlasWidth: t.atlasWidth,
      atlasHeight: t.atlasHeight,
      tileWidth: r,
      tileHeight: i,
      strideX: t.strideX ?? r,
      strideY: t.strideY ?? i,
      tileCount: t.tileCount,
      tilesPerSet: t.tilesPerSet,
      rowsPerSet: t.rowsPerSet,
      pixelAspectX: t.pixelAspectX ?? 1,
      pixelAspectY: t.pixelAspectY ?? 1,
      wrap: t.wrap ?? "repeat",
      sampling: t.sampling ?? (t.pixelArt === false ? "linear" : "pixel"),
      mipmaps: t.mipmaps ?? false,
      gutterX: t.gutterX ?? 0,
      gutterY: t.gutterY ?? 0,
      pixelArt: t.pixelArt ?? ![
        "linear",
        "mipmap"
      ].includes(String(t.sampling)),
      blend: t.blend ?? "replace",
      opacity: t.opacity ?? 1,
      colorSpace: t.colorSpace ?? "srgb",
      premultipliedAlpha: t.premultipliedAlpha ?? false,
      tint: t.tint
    };
  }
  class ql {
    constructor() {
      __publicField(this, "canvas");
      __publicField(this, "context");
      __publicField(this, "mapData", new Uint16Array(1));
      __publicField(this, "mopData", new Uint16Array(1));
      __publicField(this, "mapWidth", 120);
      __publicField(this, "mapHeight", 100);
      __publicField(this, "viewport", new sm());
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
    async initialize(e, n, r, i, a, c, u, f, h) {
      this.canvas = e, this.context = n, this.mapData = r, this.mopData = i, this.mapWidth = a, this.mapHeight = c, this.atlasTileWidth = u, this.atlasTileHeight = f, this.tileLayers = h.map((v) => pm(v, u, f)), this.tileTextureURLs = this.tileLayers.map((v) => v.url), this.panXMax = this.mapWidth, this.panYMax = this.mapHeight, this.syncViewportMapSize();
    }
    cssLayoutSize() {
      if (!this.canvas) return {
        width: 0,
        height: 0,
        backingStoreScale: 1
      };
      const e = this.canvas.getBoundingClientRect(), n = e.width > 0 ? e.width : this.canvas.clientWidth, r = e.height > 0 ? e.height : this.canvas.clientHeight;
      return n <= 0 || r <= 0 ? {
        width: 0,
        height: 0,
        backingStoreScale: 1
      } : {
        width: n,
        height: r,
        backingStoreScale: this.canvas.width / n
      };
    }
    backingStoreScale() {
      return this.cssLayoutSize().backingStoreScale;
    }
    cssPixelsPerTile() {
      return this.atlasTileWidth * 4 * this.zoom / this.backingStoreScale();
    }
    setScreenSize(e, n, r, i = false) {
      this.viewport.setScreenSize(e, n), this.applyViewportScreenScale(r, i);
    }
    syncViewportScreenScale(e = false) {
      const { width: n, height: r, backingStoreScale: i } = this.cssLayoutSize();
      n <= 0 || r <= 0 || this.setScreenSize(n, r, i, e);
    }
    applyViewportScreenScale(e, n = false) {
      const r = e && e > 0 ? e : this.backingStoreScale(), i = this.viewport.zoom;
      if (i <= 0 || r <= 0) return;
      const a = this.atlasTileWidth * 4 * this.zoom / r;
      this.viewport.configure({
        tileWidth: 1,
        tileHeight: 1,
        screenZoomFactor: a / i
      }), n && this.updatePanBounds();
    }
    devicePixelsPerTile() {
      return this.atlasTileWidth * 4 * this.zoom;
    }
    worldTileToDevice(e, n) {
      var _a2, _b2;
      const r = ((_a2 = this.canvas) == null ? void 0 : _a2.width) ?? 0, i = ((_b2 = this.canvas) == null ? void 0 : _b2.height) ?? 0, a = this.atlasTileWidth * 4 * this.zoom, c = this.atlasTileHeight * 4 * this.zoom;
      return [
        r / 2 + (e - this.panX) * a,
        i / 2 + (n - this.panY) * c
      ];
    }
    worldPixelToDevice(e, n) {
      return this.worldTileToDevice(e / this.atlasTileWidth, n / this.atlasTileHeight);
    }
    updatePanBounds() {
      if (this.cssPixelsPerTile() <= 0 || this.viewport.screenWidth <= 0 || this.viewport.screenHeight <= 0) return;
      const n = 0, r = this.mapWidth, i = 0, a = this.mapHeight;
      this.viewport.configure({
        panXMin: n,
        panXMax: r,
        panYMin: i,
        panYMax: a
      }), (this.viewport.panX < n || this.viewport.panX > r || this.viewport.panY < i || this.viewport.panY > a) && this.viewport.panTo(this.viewport.panX, this.viewport.panY);
    }
    panTo(e, n) {
      this.viewport.panTo(e, n);
    }
    panBy(e, n) {
      this.viewport.panBy(e, n);
    }
    panToKeepWorldAtScreen(e, n) {
      this.viewport.panToKeepWorldAtScreen(e, n);
    }
    zoomTo(e) {
      this.viewport.zoomTo(e), this.updatePanBounds();
    }
    zoomBy(e) {
      this.zoomTo(this.zoom * e);
    }
  }
  class mm extends ql {
    constructor() {
      super(...arguments);
      __publicField(this, "atlases", []);
    }
    async initialize(e, n, r, i, a, c, u, f, h) {
      await super.initialize(e, n, r, i, a, c, u, f, h), this.context = n, this.zoom = 1, this.atlases = await Promise.all(this.tileLayers.map((v) => v.url ? gm(v) : null));
    }
    render() {
      var _a2;
      if (!this.canvas || !this.context) throw new Error("CanvasTileRenderer requires an initialized canvas and 2D context.");
      const e = this.atlases[this.tileLayer] ?? this.atlases.find((a) => a !== null);
      if (!e) return;
      this.syncViewportScreenScale(false);
      const n = Np({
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
      const r = Dp(n, this.mapData, e, this.mopData), i = new Uint8ClampedArray(r.data);
      this.context.putImageData(new ImageData(i, r.width, r.height), 0, 0);
    }
  }
  async function gm(t) {
    const e = await vm(t.url), n = document.createElement("canvas");
    n.width = e.width, n.height = e.height;
    const r = n.getContext("2d");
    if (!r) throw new Error("Could not create temporary 2D context for tile atlas.");
    r.drawImage(e, 0, 0);
    const i = r.getImageData(0, 0, e.width, e.height);
    return {
      width: e.width,
      height: e.height,
      atlasX: t.atlasX,
      atlasY: t.atlasY,
      atlasWidth: t.atlasWidth,
      atlasHeight: t.atlasHeight,
      tileWidth: t.tileWidth,
      tileHeight: t.tileHeight,
      strideX: t.strideX,
      strideY: t.strideY,
      tileCount: t.tileCount,
      tilesPerSet: t.tilesPerSet,
      rowsPerSet: t.rowsPerSet,
      pixelAspectX: t.pixelAspectX,
      pixelAspectY: t.pixelAspectY,
      sampling: t.sampling,
      mipmaps: t.mipmaps,
      gutterX: t.gutterX,
      gutterY: t.gutterY,
      wrap: t.wrap,
      blend: t.blend,
      opacity: t.opacity,
      tint: t.tint,
      data: i.data
    };
  }
  function vm(t) {
    return new Promise((e, n) => {
      const r = new Image();
      r.crossOrigin = "anonymous", r.onload = () => e(r), r.onerror = () => n(new Error(`Failed to load tile atlas: ${t}`)), r.src = t;
    });
  }
  function ym(t, e, n) {
    const r = (t == null ? void 0 : t.strideX) ?? (t == null ? void 0 : t.tileWidth) ?? 16, i = (t == null ? void 0 : t.strideY) ?? (t == null ? void 0 : t.tileHeight) ?? 16, a = (t == null ? void 0 : t.atlasWidth) ?? e - ((t == null ? void 0 : t.atlasX) ?? 0), c = (t == null ? void 0 : t.atlasHeight) ?? n - ((t == null ? void 0 : t.atlasY) ?? 0), u = Math.max(1, Math.floor(a / r)), f = Math.max(1, Math.floor(c / i)), h = u * f, v = (t == null ? void 0 : t.tileCount) ?? h, y = (t == null ? void 0 : t.tilesPerSet) ?? v, m = (t == null ? void 0 : t.rowsPerSet) ?? Math.max(1, Math.ceil(y / u)), k = Math.max(1, Math.floor(c / (m * i)));
    return {
      tilesPerRow: u,
      tilesPerSet: y,
      rowsPerSet: m,
      setsPerTexture: k,
      tileCount: v
    };
  }
  function bm(t) {
    return t.sampling === "pixel" || t.sampling === "nearest" ? 0 : 1;
  }
  class wm extends ql {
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
    async initialize(e, n, r, i, a, c, u, f, h) {
      await super.initialize(e, n, r, i, a, c, u, f, h), this.context = n, this.zoom = 1, this.tileProgramInfo = this.createShaderProgram(), this.tileBufferInfo = this.createBuffers(), this.mapTexture = this.createMapTexture(r, a, c), this.mopTexture = this.createMapTexture(i, a, c), await this.loadTextures(h);
    }
    createMapTexture(e, n, r) {
      if (!this.context) return console.error("GL context is not initialized."), null;
      const i = this.context.createTexture();
      return this.context.bindTexture(this.context.TEXTURE_2D, i), this.context.texImage2D(this.context.TEXTURE_2D, 0, this.context.R16UI, this.mapHeight, this.mapWidth, 0, this.context.RED_INTEGER, this.context.UNSIGNED_SHORT, e), this.context.texParameteri(this.context.TEXTURE_2D, this.context.TEXTURE_WRAP_S, this.context.CLAMP_TO_EDGE), this.context.texParameteri(this.context.TEXTURE_2D, this.context.TEXTURE_WRAP_T, this.context.CLAMP_TO_EDGE), this.context.texParameteri(this.context.TEXTURE_2D, this.context.TEXTURE_MIN_FILTER, this.context.NEAREST), this.context.texParameteri(this.context.TEXTURE_2D, this.context.TEXTURE_MAG_FILTER, this.context.NEAREST), i;
    }
    updateMapData(e, n) {
      if (!this.context || !this.mapTexture) throw new Error("The WebGL context or map texture is not initialized.");
      this.context.bindTexture(this.context.TEXTURE_2D, this.mapTexture), this.context.texImage2D(this.context.TEXTURE_2D, 0, this.context.R16UI, this.mapHeight, this.mapWidth, 0, this.context.RED_INTEGER, this.context.UNSIGNED_SHORT, e), this.context.bindTexture(this.context.TEXTURE_2D, this.mopTexture), this.context.texImage2D(this.context.TEXTURE_2D, 0, this.context.R16UI, this.mapHeight, this.mapWidth, 0, this.context.RED_INTEGER, this.context.UNSIGNED_SHORT, n);
    }
    async loadTextures(e) {
      var _a2;
      if (!this.context) throw new Error("GL context or tileTextureURLs are not initialized.");
      const n = [];
      this.tilesTextures = [];
      for (let r = 0; r < this.tileLayerCount; r++) {
        const i = this.tilesTextures[r] = this.context.createTexture(), a = ((_a2 = this.tileLayers[r]) == null ? void 0 : _a2.url) || null;
        if (a) {
          const c = new Promise((u, f) => {
            if (!this.context) {
              f(new Error("GL context is not initialized."));
              return;
            }
            this.context.bindTexture(this.context.TEXTURE_2D, i), this.context.texImage2D(this.context.TEXTURE_2D, 0, this.context.RGBA, 1, 1, 0, this.context.RGBA, this.context.UNSIGNED_BYTE, new Uint8Array([
              0,
              0,
              0,
              255
            ]));
            const h = new Image();
            h.crossOrigin = "anonymous", h.onload = () => {
              var _a3;
              if (!this.context) {
                f(new Error("GL context is not initialized."));
                return;
              }
              this.tilesWidth = h.width, this.tilesHeight = h.height, this.tileSetInfos[r] = ym(this.tileLayers[r], h.width, h.height), this.context.bindTexture(this.context.TEXTURE_2D, i), this.context.texImage2D(this.context.TEXTURE_2D, 0, this.context.RGBA, this.context.RGBA, this.context.UNSIGNED_BYTE, h), this.context.texParameteri(this.context.TEXTURE_2D, this.context.TEXTURE_WRAP_S, this.context.CLAMP_TO_EDGE), this.context.texParameteri(this.context.TEXTURE_2D, this.context.TEXTURE_WRAP_T, this.context.CLAMP_TO_EDGE), this.context.texParameteri(this.context.TEXTURE_2D, this.context.TEXTURE_MIN_FILTER, this.textureMinFilter(this.tileLayers[r])), this.context.texParameteri(this.context.TEXTURE_2D, this.context.TEXTURE_MAG_FILTER, this.textureMagFilter(this.tileLayers[r])), ((_a3 = this.tileLayers[r]) == null ? void 0 : _a3.mipmaps) === "gpu" && this.context.generateMipmap(this.context.TEXTURE_2D), u();
            }, h.onerror = () => {
              f(new Error(`Failed to load texture ${r} at ${a}`));
            }, h.src = a;
          });
          n.push(c);
        }
      }
      await Promise.all(n);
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
      }, a = {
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
      for (let c = 0; c < this.tileLayerCount; c++) a.tiles[c] = this.context.getUniformLocation(r, `u_tiles[${c}]`);
      for (const [c, u] of Object.entries(i)) if (u === -1) throw new Error(`Shader attribute location not found: ${c}`);
      for (const [c, u] of Object.entries(a)) {
        if (u === null) throw new Error(`Shader uniform location not found: ${c}`);
        if (c == "tiles") {
          if (u.length != this.tileLayerCount) throw new Error(`Shader uniform location not found: ${c}`);
          for (const [f, h] of Object.entries(u)) if (u === null) throw new Error(`Shader uniform location not found: ${c} ${f}`);
        }
      }
      return {
        program: r,
        attributeLocations: i,
        uniformLocations: a
      };
    }
    compileShaders(e, n) {
      if (!this.context) throw new Error("The WebGL context is not initialized.");
      const r = this.loadShader(this.context.VERTEX_SHADER, e), i = this.loadShader(this.context.FRAGMENT_SHADER, n), a = this.context.createProgram();
      if (!a) throw new Error("Unable to create shader program");
      if (this.context.attachShader(a, r), this.context.attachShader(a, i), this.context.linkProgram(a), !this.context.getProgramParameter(a, this.context.LINK_STATUS)) {
        const c = this.context.getProgramInfoLog(a);
        throw this.context.deleteProgram(a), new Error("Failed to link shader program: " + c);
      }
      return a;
    }
    loadShader(e, n) {
      if (!this.context) throw new Error("The WebGL context is not initialized.");
      const r = this.context.createShader(e);
      if (!r) throw new Error("Unable to create shader.");
      if (this.context.shaderSource(r, n), this.context.compileShader(r), !this.context.getShaderParameter(r, this.context.COMPILE_STATUS)) {
        const i = this.context.getShaderInfoLog(r);
        throw this.context.deleteShader(r), new Error("An error occurred compiling the shaders: " + i);
      }
      return r;
    }
    createBuffers() {
      if (!this.context) throw new Error("The WebGL context is not initialized.");
      const e = this.context.createBuffer();
      this.context.bindBuffer(this.context.ARRAY_BUFFER, e);
      const n = [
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
      this.context.bufferData(this.context.ARRAY_BUFFER, new Float32Array(n), this.context.STATIC_DRAW);
      const r = this.context.createBuffer();
      this.context.bindBuffer(this.context.ARRAY_BUFFER, r), this.context.bufferData(this.context.ARRAY_BUFFER, this.screenTileArray, this.context.DYNAMIC_DRAW);
      const i = this.context.createBuffer();
      this.context.bindBuffer(this.context.ELEMENT_ARRAY_BUFFER, i);
      const a = [
        0,
        1,
        2,
        3,
        4,
        5
      ];
      return this.context.bufferData(this.context.ELEMENT_ARRAY_BUFFER, new Uint16Array(a), this.context.STATIC_DRAW), {
        position: e,
        screenTile: r,
        indices: i
      };
    }
    updateScreenTileArray() {
      if (!this.context || !this.tileBufferInfo) throw new Error("The WebGL context is not initialized.");
      var e = this.panX * this.tileWidth, n = this.panY * this.tileHeight, r = 4 * this.zoom, i = (e - this.screenWidth / r) / this.tileWidth, a = (e + this.screenWidth / r) / this.tileWidth, c = (n - this.screenHeight / r) / this.tileHeight, u = (n + this.screenHeight / r) / this.tileHeight;
      this.screenTileArray.set([
        i,
        c,
        a,
        c,
        i,
        u,
        a,
        c,
        i,
        u,
        a,
        u
      ]), this.context.bindBuffer(this.context.ARRAY_BUFFER, this.tileBufferInfo.screenTile), this.context.bufferSubData(this.context.ARRAY_BUFFER, 0, this.screenTileArray);
    }
    render() {
      if (!this.canvas || !this.context || !this.tileProgramInfo || !this.tileBufferInfo || !this.tilesTextures || !this.mapTexture || !this.mopTexture) throw new Error("The canvas, WebGL context, shaders, or textures are not properly initialized.");
      this.syncViewportScreenScale(false), this.context.viewport(0, 0, this.context.drawingBufferWidth, this.context.drawingBufferHeight), this.context.useProgram(this.tileProgramInfo.program);
      const e = this.tileLayers[this.tileLayer] ?? this.tileLayers.find((r) => r.url), n = this.tileSetInfos[this.tileLayer] ?? this.tileSetInfos.find(Boolean);
      if (!e || !n) throw new Error("The selected tile layer is not loaded.");
      this.context.uniform4f(this.tileProgramInfo.uniformLocations.tileSourceStride, e.tileWidth, e.tileHeight, e.strideX, e.strideY), this.context.uniform4f(this.tileProgramInfo.uniformLocations.tileSetInfo, n.tilesPerRow, n.tilesPerSet, n.rowsPerSet, n.setsPerTexture), this.context.uniform4f(this.tileProgramInfo.uniformLocations.tileAtlasRect, e.atlasX, e.atlasY, e.atlasWidth ?? this.tilesWidth - e.atlasX, e.atlasHeight ?? this.tilesHeight - e.atlasY), this.context.uniform4f(this.tileProgramInfo.uniformLocations.tilePolicy, n.tileCount, e.wrap === "repeat" ? 1 : 0, bm(e), 0), this.context.uniform2f(this.tileProgramInfo.uniformLocations.tileRotateLayer, this.tileRotate, this.tileLayer), this.context.activeTexture(this.context.TEXTURE0), this.context.bindTexture(this.context.TEXTURE_2D, this.mapTexture), this.context.texSubImage2D(this.context.TEXTURE_2D, 0, 0, 0, this.mapHeight, this.mapWidth, this.context.RED_INTEGER, this.context.UNSIGNED_SHORT, this.mapData), this.context.uniform1i(this.tileProgramInfo.uniformLocations.map, 0), this.context.activeTexture(this.context.TEXTURE1), this.context.bindTexture(this.context.TEXTURE_2D, this.mopTexture), this.context.texSubImage2D(this.context.TEXTURE_2D, 0, 0, 0, this.mapHeight, this.mapWidth, this.context.RED_INTEGER, this.context.UNSIGNED_SHORT, this.mopData), this.context.uniform1i(this.tileProgramInfo.uniformLocations.mop, 1);
      for (let r = 0; r < this.tileLayerCount; r++) {
        const i = this.tilesTextures[r], a = this.tileProgramInfo.uniformLocations.tiles[r], c = this.context.TEXTURE2 + r;
        this.context.activeTexture(c), this.context.bindTexture(this.context.TEXTURE_2D, i), this.context.uniform1i(a, 2 + r);
      }
      this.context.uniform2f(this.tileProgramInfo.uniformLocations.mapSize, this.mapHeight, this.mapWidth), this.context.bindBuffer(this.context.ARRAY_BUFFER, this.tileBufferInfo.position), this.context.vertexAttribPointer(this.tileProgramInfo.attributeLocations.position, 3, this.context.FLOAT, false, 0, 0), this.context.enableVertexAttribArray(this.tileProgramInfo.attributeLocations.position), this.updateScreenTileArray(), this.context.bindBuffer(this.context.ARRAY_BUFFER, this.tileBufferInfo.screenTile), this.context.vertexAttribPointer(this.tileProgramInfo.attributeLocations.screenTile, 2, this.context.FLOAT, false, 0, 0), this.context.enableVertexAttribArray(this.tileProgramInfo.attributeLocations.screenTile), this.context.bindBuffer(this.context.ELEMENT_ARRAY_BUFFER, this.tileBufferInfo.indices), this.context.drawElements(this.context.TRIANGLES, 6, this.context.UNSIGNED_SHORT, 0);
    }
  }
  const Ki = 24, km = [
    1,
    1,
    1,
    1
  ], Sa = "", _m = `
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
  class Sm {
    constructor(e, n) {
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
        code: _m
      }), i = GPUShaderStage.VERTEX | GPUShaderStage.FRAGMENT, a = e.createBindGroupLayout({
        entries: [
          {
            binding: 0,
            visibility: i,
            buffer: {
              type: "uniform"
            }
          },
          {
            binding: 1,
            visibility: i,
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
            a
          ]
        }),
        vertex: {
          module: r,
          entryPoint: "vs",
          buffers: [
            {
              arrayStride: Ki * 4,
              stepMode: "instance",
              attributes: [
                0,
                1,
                2,
                3,
                4,
                5
              ].map((c) => ({
                shaderLocation: c,
                offset: c * 16,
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
              format: n,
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
      }), this.upload(Sa, 1, 1, new Uint8Array([
        255,
        255,
        255,
        255
      ]));
    }
    encode(e, n, r, i, a = 0) {
      const c = i.flatMap((m) => m.quads);
      if (!c.length) return;
      this.device.queue.writeBuffer(this.screenBuffer, 0, new Float32Array([
        n,
        r,
        0,
        0
      ]));
      const u = new Float32Array(c.length * Ki), f = [];
      let h = 0;
      for (const m of c) {
        const k = m.sheetUrl ?? Sa, E = this.sheet(k);
        if (typeof E == "string") continue;
        const b = k !== Sa;
        let M = b ? m.srcX ?? 0 : 0, L = b ? m.srcY ?? 0 : 0, T = b ? m.srcW ?? E.width : 1, U = b ? m.srcH ?? E.height : 1;
        m.flipX && ([M, T] = [
          M + T,
          -T
        ]), m.flipY && ([L, U] = [
          L + U,
          -U
        ]);
        const S = m.color ?? km, I = h * Ki;
        u.set([
          m.x,
          m.y,
          m.w,
          m.h,
          M,
          L,
          T,
          U
        ], I), u.set(S, I + 8), u.set(m.color2 ?? S, I + 12), u.set([
          m.dash ?? 0,
          m.axis === "y" ? 1 : 0,
          m.origin ?? 0,
          m.offset ?? 0
        ], I + 16), u.set([
          m.opacity ?? 1,
          m.rotation ?? 0,
          m.pivotX ?? m.x + m.w / 2,
          m.pivotY ?? m.y + m.h / 2
        ], I + 20);
        const O = f[f.length - 1];
        O && O.bindGroup === E.bindGroup ? O.count++ : f.push({
          bindGroup: E.bindGroup,
          first: h,
          count: 1
        }), h++;
      }
      if (!h) return;
      const v = h * Ki * 4;
      let y = this.buffers[a] ?? null;
      (!y || y.size < v) && (y == null ? void 0 : y.destroy(), y = this.buffers[a] = this.device.createBuffer({
        size: Math.max(1024, 2 ** Math.ceil(Math.log2(v))),
        usage: GPUBufferUsage.VERTEX | GPUBufferUsage.COPY_DST
      })), this.device.queue.writeBuffer(y, 0, u, 0, h * Ki), e.setPipeline(this.pipeline), e.setVertexBuffer(0, y);
      for (const m of f) e.setBindGroup(0, m.bindGroup), e.draw(6, m.count, 0, m.first);
    }
    upload(e, n, r, i) {
      const a = this.device.createTexture({
        size: [
          n,
          r,
          1
        ],
        format: "rgba8unorm",
        usage: GPUTextureUsage.TEXTURE_BINDING | GPUTextureUsage.COPY_DST
      });
      this.device.queue.writeTexture({
        texture: a
      }, i, {
        bytesPerRow: n * 4,
        rowsPerImage: r
      }, [
        n,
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
            resource: a.createView()
          },
          {
            binding: 2,
            resource: this.sampler
          }
        ]
      });
      this.sheets.set(e, {
        bindGroup: c,
        width: n,
        height: r
      });
    }
    sheet(e) {
      const n = this.sheets.get(e);
      return n || (this.sheets.set(e, "loading"), xm(e).then(({ width: r, height: i, data: a }) => {
        var _a2;
        this.upload(e, r, i, a), (_a2 = this.onSheetLoaded) == null ? void 0 : _a2.call(this);
      }).catch(() => this.sheets.set(e, "failed")), "loading");
    }
  }
  async function xm(t) {
    const e = await fetch(t);
    if (!e.ok) throw new Error(`sprite sheet ${t}: ${e.status}`);
    const n = await createImageBitmap(await e.blob(), {
      premultiplyAlpha: "none",
      colorSpaceConversion: "none"
    }), i = new OffscreenCanvas(n.width, n.height).getContext("2d");
    i.drawImage(n, 0, 0);
    const a = i.getImageData(0, 0, n.width, n.height);
    return Tm(a.data), {
      width: a.width,
      height: a.height,
      data: a.data
    };
  }
  function Tm(t) {
    for (let i = 3; i < t.length; i += 4) if (t[i] < 255) return;
    const [e, n, r] = [
      t[0],
      t[1],
      t[2]
    ];
    for (let i = 0; i < t.length; i += 4) t[i] === e && t[i + 1] === n && t[i + 2] === r && (t[i + 3] = 0);
  }
  const sd = 9, xa = sd * 4, Em = `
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
  class Am {
    constructor(e, n) {
      __publicField(this, "frameBuffer");
      __publicField(this, "pipeline");
      __publicField(this, "bindGroup");
      __publicField(this, "buffer", null);
      this.device = e, this.frameBuffer = e.createBuffer({
        size: 16,
        usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST
      });
      const r = e.createShaderModule({
        code: Em
      });
      this.pipeline = e.createRenderPipeline({
        layout: "auto",
        vertex: {
          module: r,
          entryPoint: "vs",
          buffers: [
            {
              arrayStride: xa * 4,
              stepMode: "instance",
              attributes: Array.from({
                length: sd
              }, (i, a) => ({
                shaderLocation: a,
                offset: a * 16,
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
              format: n,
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
    encode(e, n, r, i, a) {
      var _a2;
      if (!a.length) return;
      this.device.queue.writeBuffer(this.frameBuffer, 0, new Float32Array([
        n,
        r,
        i,
        0
      ]));
      const c = new Float32Array(a.length * xa);
      a.forEach((f, h) => {
        const v = h * xa;
        c.set([
          f.l,
          f.t,
          f.r,
          f.b,
          f.inner,
          f.code,
          f.outer,
          f.dash
        ], v), c.set(f.innerTL, v + 8), c.set(f.innerBR, v + 12), c.set(f.code1, v + 16), c.set(f.code2, v + 20), c.set(f.outerTL, v + 24), c.set(f.outerBR, v + 28), c.set([
          f.march ?? 0,
          0,
          0,
          0
        ], v + 32);
      });
      const u = c.byteLength;
      (!this.buffer || this.buffer.size < u) && ((_a2 = this.buffer) == null ? void 0 : _a2.destroy(), this.buffer = this.device.createBuffer({
        size: Math.max(1024, 2 ** Math.ceil(Math.log2(u))),
        usage: GPUBufferUsage.VERTEX | GPUBufferUsage.COPY_DST
      })), this.device.queue.writeBuffer(this.buffer, 0, c), e.setPipeline(this.pipeline), e.setBindGroup(0, this.bindGroup), e.setVertexBuffer(0, this.buffer), e.draw(6, a.length);
    }
  }
  function Pm() {
    return {
      sprites: [],
      extra: [],
      tileCursors: [],
      pointers: [],
      cursorScale: "auto",
      cursorSteps: Wp,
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
  function Mm(t, e, n) {
    const r = t.atlasWidth ?? e - t.atlasX, i = t.atlasHeight ?? n - t.atlasY, a = Math.max(1, Math.floor(r / t.strideX)), c = Math.max(1, Math.floor(i / t.strideY)), u = a * c, f = t.tileCount ?? u, h = t.tilesPerSet ?? f, v = t.rowsPerSet ?? Math.max(1, Math.ceil(h / a)), y = Math.max(1, Math.floor(i / (v * t.strideY)));
    return {
      tilesPerRow: a,
      tilesPerSet: h,
      rowsPerSet: v,
      setsPerTexture: y,
      tileCount: f
    };
  }
  class Or extends ql {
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
      __publicField(this, "overlays", Pm());
      __publicField(this, "onNeedsRender", null);
      __publicField(this, "failure", null);
      __publicField(this, "onFailure", null);
      __publicField(this, "throbPeriod", 0.6);
    }
    async initialize(e, n, r, i, a, c, u, f, h) {
      await super.initialize(e, n, r, i, a, c, u, f, h), this.zoom = 1;
      const v = navigator.gpu;
      if (!v) throw new Error("WebGPU is not available in this browser.");
      const y = await v.requestAdapter();
      if (!y) throw new Error("WebGPU adapter unavailable.");
      this.device = await y.requestDevice(), this.device.addEventListener("uncapturederror", (m) => {
        var _a2;
        this.failure === null && (this.failure = m.error.message || "WebGPU error", (_a2 = this.onFailure) == null ? void 0 : _a2.call(this, this.failure));
      }), this.presentationFormat = v.getPreferredCanvasFormat(), this.context = n, this.context.configure({
        device: this.device,
        format: this.presentationFormat,
        alphaMode: "opaque"
      }), this.uniformBuffer = this.device.createBuffer({
        size: 7 * 16,
        usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST
      }), this.mapTexture = this.createUint16Texture(this.mapHeight, this.mapWidth), this.mopTexture = this.createUint16Texture(this.mapHeight, this.mapWidth), this.pipeline = this.createPipeline(), this.overlayGpu = new Sm(this.device, this.presentationFormat), this.frameGpu = new Am(this.device, this.presentationFormat), this.overlayGpu.onSheetLoaded = () => {
        var _a2;
        return (_a2 = this.onNeedsRender) == null ? void 0 : _a2.call(this);
      }, this.tileLayersGpu = await Promise.all(this.tileLayers.map((m) => m.url ? this.loadTileLayer(m) : null));
    }
    render() {
      var _a2, _b2, _c;
      if (!this.canvas || !this.context || !this.device || !this.pipeline || !this.uniformBuffer || !this.mapTexture || !this.mopTexture) throw new Error("WebGPUTileRenderer is not initialized.");
      const e = this.tileLayersGpu[this.tileLayer] ?? this.tileLayersGpu.find((v) => v !== null);
      if (!e) throw new Error("WebGPUTileRenderer requires at least one tile texture.");
      const n = this.device.createSampler({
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
            resource: n
          },
          {
            binding: 4,
            resource: {
              buffer: this.uniformBuffer
            }
          }
        ]
      }), i = this.device.createCommandEncoder(), a = i.beginRenderPass({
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
      a.setPipeline(this.pipeline), a.setBindGroup(0, r), a.draw(6);
      const c = this.overlays, u = this.canvas.width, f = this.canvas.height;
      (_a2 = this.overlayGpu) == null ? void 0 : _a2.encode(a, u, f, [
        {
          name: "sprites",
          quads: c.show.sprites ? c.sprites : []
        },
        ...c.extra
      ], 0);
      const h = performance.now() / 1e3;
      c.show.tileCursors && ((_b2 = this.frameGpu) == null ? void 0 : _b2.encode(a, u, f, h, this.tileCursorLayer(h))), (_c = this.overlayGpu) == null ? void 0 : _c.encode(a, u, f, [
        {
          name: "pointers",
          quads: c.show.pointers ? this.pointerLayer() : []
        }
      ], 1), a.end(), this.device.queue.submit([
        i.finish()
      ]);
    }
    cursorUnit() {
      const e = this.overlays;
      return e.cursorScale !== "auto" ? Math.max(1, Math.round(e.cursorScale)) : Up(this.devicePixelsPerTile(), e.cursorSteps);
    }
    animating() {
      return this.overlays.show.tileCursors && this.overlays.tileCursors.some((e) => !!e.march || !!e.throb);
    }
    tileCursorLayer(e) {
      const n = this.overlays, r = $c[n.palette] ?? $c.x11, i = this.cursorUnit(), a = n.cursorStyle, c = 0.5 - 0.5 * Math.cos(2 * Math.PI * e / this.throbPeriod);
      return n.tileCursors.map((u) => {
        const [f, h] = this.worldTileToDevice(u.tileX, u.tileY), [v, y] = this.worldTileToDevice(u.tileX + u.tilesW, u.tileY + u.tilesH), m = i + Math.round((u.throb ?? 0) * i * c), k = Bp(u, r, a.look ?? "bevel");
        return {
          l: Hs(f),
          t: Hs(h),
          r: Hs(v),
          b: Hs(y),
          inner: (a.inner ?? 1) * m,
          code: (a.color ?? 1) * m,
          outer: (a.outer ?? 1) * m,
          dash: k.dashed ? (a.dash ?? 4) * i : 0,
          march: (u.march ?? 0) * i,
          ...k
        };
      });
    }
    pointerLayer() {
      const e = this.overlays, n = e.pointerScale === "auto" ? Math.max(1, Math.round(this.backingStoreScale())) : e.pointerScale;
      return e.pointers.flatMap((r) => $p(r, n));
    }
    createUint16Texture(e, n) {
      return this.device.createTexture({
        size: [
          e,
          n,
          1
        ],
        format: "r16uint",
        usage: GPUTextureUsage.TEXTURE_BINDING | GPUTextureUsage.COPY_DST
      });
    }
    uploadUint16Texture(e, n, r, i) {
      const a = Cm(r * 2, 256), c = new Uint8Array(a * i), u = new Uint8Array(n.buffer, n.byteOffset, n.byteLength);
      for (let f = 0; f < i; f += 1) c.set(u.subarray(f * r * 2, (f + 1) * r * 2), f * a);
      this.device.queue.writeTexture({
        texture: e
      }, c, {
        bytesPerRow: a,
        rowsPerImage: i
      }, [
        r,
        i,
        1
      ]);
    }
    async loadTileLayer(e) {
      const n = await Rm(e.url), r = this.device.createTexture({
        size: [
          n.width,
          n.height,
          1
        ],
        format: "rgba8unorm",
        usage: GPUTextureUsage.TEXTURE_BINDING | GPUTextureUsage.COPY_DST | GPUTextureUsage.RENDER_ATTACHMENT
      });
      return this.device.queue.copyExternalImageToTexture({
        source: n
      }, {
        texture: r
      }, [
        n.width,
        n.height,
        1
      ]), {
        layer: e,
        texture: r,
        view: r.createView(),
        width: n.width,
        height: n.height,
        info: Mm(e, n.width, n.height)
      };
    }
    writeUniforms(e) {
      const n = new Float32Array([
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
      this.device.queue.writeBuffer(this.uniformBuffer, 0, n);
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
  function Cm(t, e) {
    return Math.ceil(t / e) * e;
  }
  async function Rm(t) {
    const e = await new Promise((n, r) => {
      const i = new Image();
      i.crossOrigin = "anonymous", i.onload = () => n(i), i.onerror = () => r(new Error(`Failed to load tile texture: ${t}`)), i.src = t;
    });
    return createImageBitmap(e);
  }
  const Im = [
    "webgpu",
    "canvas"
  ];
  function od(t, e = {}) {
    const n = e.prefer ?? Im;
    for (const r of n) {
      if (r === "webgpu" && typeof navigator < "u" && navigator.gpu) {
        const i = t.getContext("webgpu");
        if (i) return {
          backend: "webgpu",
          renderer: new Or(),
          context: i,
          webglContext: null
        };
      }
      if (r === "webgl") {
        const i = t.getContext("webgl2");
        if (i) return {
          backend: "webgl",
          renderer: new wm(),
          context: i,
          webglContext: i
        };
      }
      if (r === "canvas") {
        const i = t.getContext("2d");
        if (i) return {
          backend: "canvas",
          renderer: new mm(),
          context: i,
          webglContext: null
        };
      }
    }
    return null;
  }
  let ad = X(Ot([])), ld = X(Ot([]));
  function Lm(t) {
    R(ld, t, true);
  }
  function Om(t) {
    R(ad, t, true);
  }
  function ys() {
    return [
      ...o(ld),
      ...o(ad)
    ].sort((t, e) => (t.zIndex ?? 0) - (e.zIndex ?? 0));
  }
  const Fm = [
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
  function Nm(t, e) {
    let n = e.year - t.year;
    n < 0 && (n = 1), n > 9 && (n = 9);
    let r = e.month - t.month + 12 * n;
    r > 11 && (r = 11), (r === 1 || r < 0) && (r = 0);
    const i = [];
    for (let c = 0, u = t.month; c < r; c++, u = (u + 1) % 12) i.push(u);
    const a = [];
    if (r && e.year !== t.year) for (let c = Math.max(t.year, e.year - 10); c < e.year; c++) a.push(c);
    return {
      months: i,
      years: a
    };
  }
  const Uo = {
    fullSpeedScreenPxPerSec: 2400,
    rampMs: 2e3,
    minFactor: 0.15,
    curve: "smoothstep"
  };
  function Dm(t, e) {
    const n = Math.max(0, Math.min(1, t));
    switch (e) {
      case "linear":
        return n;
      case "ease-in-quad":
        return n * n;
      case "ease-in-cubic":
        return n * n * n;
      case "smoothstep":
        return n * n * (3 - 2 * n);
    }
  }
  function Um(t, e = Uo) {
    if (e.rampMs <= 0) return 1;
    const n = Dm(t / e.rampMs, e.curve);
    return e.minFactor + (1 - e.minFactor) * n;
  }
  const Bm = {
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
  function $m(t, e, n, r = Uo) {
    const i = Um(e, r), a = r.fullSpeedScreenPxPerSec * i, [c, u] = Bm[t];
    return {
      screenDx: c * a * n,
      screenDy: u * a * n
    };
  }
  function Wm(t, e, n = Uo) {
    let r = 0, i = 0;
    for (const a of Object.keys(t)) {
      const c = t[a];
      if (c == null) continue;
      const u = $m(a, c, e, n);
      r += u.screenDx, i += u.screenDy;
    }
    return {
      screenDx: r,
      screenDy: i
    };
  }
  function zm(t, e, n, r = 1, i = 1) {
    const a = t.worldTileToScreenRect(e, n, r, i);
    return {
      x: a.x,
      y: a.y,
      w: a.w,
      h: a.h
    };
  }
  const Hm = {
    edgePx: 64,
    maxVelocityPxPerSec: 1200,
    ramp: (t) => t * t
  };
  function Vs(t, e) {
    return t >= e.edgePx ? 0 : e.ramp(Math.min(1, Math.max(0, (e.edgePx - t) / e.edgePx)));
  }
  function qm(t, e, n, r, i = Hm) {
    const a = (Vs(n - t, i) - Vs(t, i)) * i.maxVelocityPxPerSec, c = (Vs(r - e, i) - Vs(e, i)) * i.maxVelocityPxPerSec;
    return {
      vx: a,
      vy: c
    };
  }
  class cd {
    constructor(e) {
      this.urlOf = e, this.context = null, this.buffers = /* @__PURE__ */ new Map(), this.volume = 1, this.enabled = true, this.cutSource = null, this.cutAsked = 0, this.sounding = /* @__PURE__ */ new Set(), this.hushes = 0;
    }
    unlock() {
      typeof AudioContext > "u" || (this.context ?? (this.context = new AudioContext()), this.context.state === "suspended" && this.context.resume());
    }
    buffer(e) {
      let n = this.buffers.get(e);
      if (!n) {
        const r = this.context;
        n = fetch(this.urlOf(e)).then((i) => i.ok ? i.arrayBuffer() : Promise.reject(new Error(String(i.status)))).then((i) => r.decodeAudioData(i)).catch(() => null), this.buffers.set(e, n);
      }
      return n;
    }
    play(e, n = {}) {
      if (!this.enabled || !this.context || this.context.state !== "running") return Promise.resolve(false);
      const r = this.context, i = n.cut ? ++this.cutAsked : 0, a = this.hushes;
      return n.cut && this.stopCut(), this.buffer(e).then((c) => {
        if (!c || n.cut && i !== this.cutAsked || a !== this.hushes) return false;
        const u = r.createBufferSource();
        u.buffer = c, u.playbackRate.value = n.speed ?? 1;
        const f = r.createGain();
        return f.gain.value = Math.max(0, Math.min(1, (n.volume ?? 1) * this.volume)), u.connect(f).connect(r.destination), u.start(), this.sounding.add(u), u.onended = () => this.sounding.delete(u), n.cut && (this.cutSource = u), true;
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
  const dl = "cabinet-voice", Vc = [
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
  ], Yc = [
    ...Vc.map((t) => new RegExp(`^${t} \\((Premium|Enhanced)\\)`)),
    ...[
      "Ava",
      "Aria",
      "Jenny",
      "Emma",
      "Sonia",
      "Libby"
    ].map((t) => new RegExp(`^Microsoft ${t} Online \\(Natural\\)`)),
    /^Google US English$/,
    /^Google UK English Female$/,
    ...Vc.map((t) => new RegExp(`^${t}\\b`)),
    /^Microsoft (Zira|Hazel|Susan)\b/
  ], Vm = /^(Albert|Bad News|Bahh|Bells|Boing|Bubbles|Cellos|Deranged|Good News|Hysterical|Jester|Junior|Organ|Pipe Organ|Superstar|Trinoids|Whisper|Wobble|Zarvox|Ralph|Fred|Grandma|Grandpa|Eddy|Flo|Reed|Rocko|Sandy|Shelley)\b/, jc = (t) => {
    const e = Yc.findIndex((r) => r.test(t.name)), n = e < 0 ? Yc.length + (Vm.test(t.name) ? 1 : 0) : e;
    return (t.localService === false ? 1e3 : 0) + n;
  }, Gc = [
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
    ].map((t) => new RegExp(`^${t} \\((Premium|Enhanced)\\)`)),
    ...[
      "Andrew",
      "Guy",
      "Brian",
      "Ryan",
      "Christopher",
      "Eric"
    ].map((t) => new RegExp(`^Microsoft ${t} Online \\(Natural\\)`)),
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
    ].map((t) => new RegExp(`^${t}\\b`)),
    /^Microsoft (David|Mark|George)\b/
  ], fl = "cabinet-voice-you", ai = {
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
  }, Pt = Ot({
    name: "",
    you: "",
    voices: [],
    volume: ai.volume.normal,
    rate: ai.rate.normal,
    pitch: ai.pitch.normal
  });
  let Xc = false;
  function Kc() {
    var _a2;
    const t = ((_a2 = globalThis.speechSynthesis) == null ? void 0 : _a2.getVoices()) ?? [];
    Pt.voices = t.filter((e) => /^en\b/i.test(e.lang)).sort((e, n) => jc(e) - jc(n) || e.name.localeCompare(n.name));
  }
  function Vr() {
    if (!(Xc || typeof window > "u" || !globalThis.speechSynthesis)) {
      Xc = true, Pt.name = localStorage.getItem(dl) ?? "", Pt.you = localStorage.getItem(fl) ?? "";
      for (const [t, e] of Object.entries(ai)) {
        const n = Number(localStorage.getItem(e.key) ?? NaN);
        Pt[t] = Number.isFinite(n) ? Math.min(e.max, Math.max(e.min, n)) : e.normal;
      }
      Kc(), speechSynthesis.addEventListener("voiceschanged", Kc);
    }
  }
  function Jc(t, e) {
    const n = ai[t];
    Pt[t] = Math.min(n.max, Math.max(n.min, e)), Pt[t] === n.normal ? localStorage.removeItem(n.key) : localStorage.setItem(n.key, String(Pt[t]));
  }
  function Ym() {
    return Vr(), {
      volume: Pt.volume,
      rate: Pt.rate,
      pitch: Pt.pitch
    };
  }
  function jm(t) {
    Pt.name = t, t ? localStorage.setItem(dl, t) : localStorage.removeItem(dl);
  }
  function hl() {
    return Vr(), Pt.voices.find((t) => t.name === Pt.name) ?? Pt.voices[0] ?? null;
  }
  function Zc() {
    return Vr(), Pt.voices.find((t) => t.localService !== false) ?? null;
  }
  const Gm = () => {
    var _a2;
    return ((_a2 = Pt.voices[0]) == null ? void 0 : _a2.name) ?? "";
  }, Xm = () => {
    var _a2;
    return ((_a2 = ud()) == null ? void 0 : _a2.name) ?? "";
  };
  function Km(t) {
    Pt.you = t, t ? localStorage.setItem(fl, t) : localStorage.removeItem(fl);
  }
  function ud() {
    var _a2;
    Vr();
    const t = (_a2 = hl()) == null ? void 0 : _a2.name, e = Pt.voices.filter((r) => r.name !== t), n = (r) => {
      const i = Gc.findIndex((a) => a.test(r.name));
      return i < 0 ? Gc.length : i;
    };
    return [
      ...e
    ].sort((r, i) => n(r) - n(i))[0] ?? hl();
  }
  function Jm() {
    return Vr(), Pt.voices.find((t) => t.name === Pt.you) ?? ud();
  }
  function bs(t, e = hl()) {
    const n = new SpeechSynthesisUtterance(t);
    return e && (n.voice = e, n.lang = e.lang), Object.assign(n, Ym()), n;
  }
  const Zm = (t) => bs(t, Jm()), Vl = [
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
  ], Yl = Vl.flatMap((t) => t.tools), Ts = Object.fromEntries(Yl.map((t) => [
    t.id,
    t
  ])), Qm = Object.fromEntries(Yl.filter((t) => t.shortcut && !t.disabled).map((t) => [
    t.shortcut.toLowerCase(),
    t.id
  ]));
  function jl(t) {
    return "$" + t.cost.toLocaleString("en-US");
  }
  function dd(t) {
    return `${t.label} ${jl(t)}`;
  }
  function eg(t, e) {
    const n = t.EditingTool;
    switch (e) {
      case "query":
        return n.TOOL_QUERY;
      case "bulldoze":
        return n.TOOL_BULLDOZER;
      case "wire":
        return n.TOOL_WIRE;
      case "road":
        return n.TOOL_ROAD;
      case "rail":
        return n.TOOL_RAILROAD;
      case "park":
        return n.TOOL_PARK;
      case "res":
        return n.TOOL_RESIDENTIAL;
      case "com":
        return n.TOOL_COMMERCIAL;
      case "ind":
        return n.TOOL_INDUSTRIAL;
      case "police":
        return n.TOOL_POLICESTATION;
      case "fire":
        return n.TOOL_FIRESTATION;
      case "seaport":
        return n.TOOL_SEAPORT;
      case "coal":
        return n.TOOL_COALPOWER;
      case "stadium":
        return n.TOOL_STADIUM;
      case "nuclear":
        return n.TOOL_NUCLEARPOWER;
      case "airport":
        return n.TOOL_AIRPORT;
      default:
        return n.TOOL_ROAD;
    }
  }
  const fd = {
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
  }, tg = {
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
  function ng(t, e, n, r) {
    const i = tg[t];
    if (!i) return false;
    const a = _o(e, n, t);
    for (let c = a.y; c < a.y + a.h; c++) for (let u = a.x; u < a.x + a.w; u++) {
      const f = r(u, c);
      if (f !== null && f >= i[0] && f <= i[1]) return true;
    }
    return false;
  }
  const rg = (t) => fd[t] ?? 1;
  function _o(t, e, n) {
    const r = fd[n];
    return r <= 1 ? {
      x: t,
      y: e,
      w: 1,
      h: 1
    } : {
      x: t - 1,
      y: e - 1,
      w: r,
      h: r
    };
  }
  function ig(t, e, n = false) {
    if (e) return "grabbing";
    if (n) return "grab";
    switch (t) {
      case "query":
        return "crosshair";
      case "bulldoze":
        return "cell";
      default:
        return "default";
    }
  }
  function sg(t, e, n, r, i = false) {
    const a = typeof e == "number" ? e : e.value, c = t.ToolResult;
    if (i && a !== c.TOOLRESULT_NO_MONEY.value) return null;
    if (a === c.TOOLRESULT_NO_MONEY.value) return "Not enough money";
    if (a === c.TOOLRESULT_NEED_BULLDOZE.value) return "Bulldoze first";
    if (a !== c.TOOLRESULT_FAILED.value || n === "query") return null;
    if (n === "bulldoze") {
      const u = t.Tiles;
      return r === void 0 || r === u.DIRT.value ? null : r >= u.WATER_LOW.value && r <= u.WATER_HIGH.value ? "Can't bulldoze water" : null;
    }
    return "Can't build here";
  }
  const hd = "micropolis-sound";
  function og() {
    var _a2;
    const t = {
      effects: true,
      volume: 0.7,
      speech: true,
      speechSource: "custom",
      disabledVolume: 0.3,
      sorry: true
    };
    try {
      const e = JSON.parse(((_a2 = globalThis.localStorage) == null ? void 0 : _a2.getItem(hd)) ?? "{}");
      return typeof e.speakPies == "boolean" && e.speech === void 0 && (e.speech = e.speakPies), delete e.speakPies, {
        ...t,
        ...e
      };
    } catch {
      return t;
    }
  }
  const Ut = Ot(og()), Vn = new cd((t) => Hn(`/sounds/${t}.mp3`)), Ni = new cd((t) => Hn(`/sounds/${t}.mp3`)), ag = {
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
  }, lg = {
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
  function cg(t) {
    return lg[t] ?? null;
  }
  const Gl = (t) => `tools.${t}.label`;
  function ug(t) {
    return typeof t.action == "string" && t.action in Ts ? Gl(t.action) : t.submenu && t.label ? `pies.${t.label.toLowerCase()}.label` : null;
  }
  const gr = Ot({
    last: ""
  });
  function dg() {
    if (!Ut.speech) {
      gr.last = "Speech is off";
      return;
    }
    if (Ut.speechSource === "synth" && !globalThis.speechSynthesis) {
      gr.last = "This browser has no speech synthesizer";
      return;
    }
    gr.last = "Trying\u2026", Ar = {
      token: "",
      at: 0,
      heard: false
    }, Xl(Gl("road"), "Road"), setTimeout(() => {
      gr.last === "Trying\u2026" && (gr.last = "Nothing started in two seconds: the synthesizer may be stuck. Reloading the page usually frees it.");
    }, 2e3);
  }
  let Ar = {
    token: "",
    at: 0,
    heard: false
  };
  const fg = 2e3;
  function Xl(t, e, n = 1) {
    if (!Ut.speech || !e) return;
    Ni.stopCut();
    const r = {
      token: t ?? e,
      at: performance.now(),
      heard: false
    };
    Ar = r;
    const i = Ut.speechSource === "custom" && t ? cg(t) : null;
    if (!i) return pl(e, n, r);
    pd(), Ni.play(i, {
      cut: true,
      volume: Pt.volume * n
    }).then((a) => {
      Ar === r && (a ? (r.heard = true, gr.last = `Recording said "${e}"`) : pl(e, n, r));
    });
  }
  function pd() {
    const t = globalThis.speechSynthesis;
    return !t || !(t.speaking || t.pending) ? false : (t.cancel(), true);
  }
  function pl(t, e, n) {
    const r = globalThis.speechSynthesis;
    if (!r) return;
    const i = (a = false) => {
      if (Ar !== n) return;
      const c = a ? bs(t, Zc() ?? void 0) : bs(t);
      c.onend = () => {
      }, c.volume *= e, c.onstart = () => {
        n.heard = true, gr.last = `Synthesizer said "${t}"${c.voice ? ` (${c.voice.name})` : ""}`;
      }, c.onerror = (u) => {
        u.error !== "interrupted" && u.error !== "canceled" && (gr.last = `Synthesizer could not say "${t}": ${u.error}`);
      }, r.paused && r.resume(), r.speak(c), !a && c.voice && c.voice.localService === false && Zc() && setTimeout(() => {
        Ar !== n || n.heard || (r.cancel(), setTimeout(() => i(true), 30));
      }, 1e3);
    };
    pd() ? setTimeout(() => i(), 30) : i();
  }
  function md() {
    var _a2;
    Vn.enabled = Ut.effects, Vn.volume = Ut.volume, Ni.enabled = Ut.speech;
    try {
      (_a2 = globalThis.localStorage) == null ? void 0 : _a2.setItem(hd, JSON.stringify(Ut));
    } catch {
    }
  }
  function Xr(t) {
    var _a2;
    Object.assign(Ut, t), md(), (t.speech === false || t.speechSource) && ((_a2 = globalThis.speechSynthesis) == null ? void 0 : _a2.cancel(), Ni.stopCut());
  }
  function hg() {
    md(), Vr();
    const t = () => {
      Vn.unlock(), Ni.unlock();
    };
    return addEventListener("pointerdown", t, {
      capture: true
    }), addEventListener("keydown", t, {
      capture: true
    }), J.registerSound((e, n) => {
      Vn.play(n.replace("-", ""));
    }), () => {
      removeEventListener("pointerdown", t, {
        capture: true
      }), removeEventListener("keydown", t, {
        capture: true
      }), J.registerSound(null);
    };
  }
  function pg(t) {
    const e = ag[t];
    e && Vn.play(e[0], {
      speed: e[1] / 100
    });
  }
  function mg(t) {
    var _a2;
    const e = Gl(t);
    Ar.token === e && Ar.heard && performance.now() - Ar.at < fg || Xl(e, ((_a2 = Ts[t]) == null ? void 0 : _a2.label) ?? t);
  }
  const Qc = 0.6, gg = 1.8;
  function gd() {
    if (!Ut.sorry) {
      Vn.play("bop", {
        volume: 0.5,
        speed: 0.6
      });
      return;
    }
    const t = Qc * (gg / Qc) ** Math.random();
    Vn.play("Sorry", {
      speed: t
    });
  }
  function So(t) {
    if (!t) return;
    if (!Ut.speech) {
      Vn.play("woosh", {
        volume: 0.4
      });
      return;
    }
    const e = t.label ?? "";
    Xl(ug(t), t.submenu && e ? `${e}?` : e, t.disabled ? Ut.disabledVolume : 1);
  }
  function vg() {
    const t = {
      token: "thanks",
      at: performance.now(),
      heard: false
    };
    Ar = t, Ni.stopCut(), pl("Thank you!", 1, t);
  }
  function yg() {
    Vn.play("bop", {
      volume: 0.8,
      speed: 0.7
    });
  }
  function xo() {
    Vn.play("bop", {
      volume: 0.6
    });
  }
  function To() {
    Vn.play("oop", {
      volume: 0.8
    });
  }
  function bg(t) {
    t <= 0.02 || Vn.play("ExplosionLow", {
      volume: Math.min(1, t),
      speed: 0.55 + 0.25 * t
    });
  }
  function wg() {
    Vn.stopAll();
  }
  function kg(t, e, n = 1) {
    const [r, i] = t, [a, c] = e, u = a - r, f = c - i;
    if (u === 0 && f === 0) return [];
    const h = [];
    if (n <= 1) {
      let y = r, m = i;
      const k = Math.sign(u), E = Math.sign(f), b = Math.abs(u), M = Math.abs(f);
      let L = 0, T = 0;
      for (; L < b || T < M; ) T >= M || L < b && (L + 0.5) / b < (T + 0.5) / M ? (y += k, L++) : (m += E, T++), h.push([
        y,
        m
      ]);
      return h;
    }
    const v = Math.ceil(Math.max(Math.abs(u), Math.abs(f)) / n);
    for (let y = 1; y <= v; y++) {
      const m = y / v, k = [
        Math.round(r + u * m),
        Math.round(i + f * m)
      ], E = h[h.length - 1];
      (!E || E[0] !== k[0] || E[1] !== k[1]) && h.push(k);
    }
    return h;
  }
  const Kl = "smoke-puff", _g = 1, Sg = "airplane", xg = 3, Tg = "x11-sprite-plane.png", Eg = 48, Ag = 48, Pg = {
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
  }, Mg = [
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
  ], Cg = {
    schema_version: _g,
    id: Sg,
    engineType: xg,
    sheet: Tg,
    frameWidth: Eg,
    frameHeight: Ag,
    defaultMeasurements: Pg,
    frames: Mg
  }, Rg = 1, Ig = "helicopter", Lg = 2, Og = "x11-sprite-chopper.png", Fg = 32, Ng = 32, Dg = {
    hotspot: {
      kind: "attachment",
      x: 40,
      y: -8
    }
  }, Ug = [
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
  ], Bg = {
    schema_version: Rg,
    id: Ig,
    engineType: Lg,
    sheet: Og,
    frameWidth: Fg,
    frameHeight: Ng,
    defaultMeasurements: Dg,
    frames: Ug
  }, $g = 1, Wg = "train", zg = 1, Hg = "x11-sprite-train.png", qg = 32, Vg = 32, Yg = {
    hotspot: {
      kind: "attachment",
      x: 40,
      y: -8
    }
  }, jg = [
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
  ], Gg = {
    schema_version: $g,
    id: Wg,
    engineType: zg,
    sheet: Hg,
    frameWidth: qg,
    frameHeight: Vg,
    defaultMeasurements: Yg,
    frames: jg
  }, Xg = 1, Kg = "ship", Jg = 4, Zg = "x11-sprite-ship.png", Qg = 48, ev = 48, tv = {
    hotspot: {
      kind: "attachment",
      x: 48,
      y: 0
    }
  }, nv = [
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
  ], rv = {
    schema_version: Xg,
    id: Kg,
    engineType: Jg,
    sheet: Zg,
    frameWidth: Qg,
    frameHeight: ev,
    defaultMeasurements: tv,
    frames: nv
  }, iv = 1, sv = "monster", ov = 5, av = "x11-sprite-monster.png", lv = 48, cv = 48, uv = {
    hotspot: {
      kind: "attachment",
      x: 40,
      y: 16
    }
  }, dv = [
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
  ], fv = {
    schema_version: iv,
    id: sv,
    engineType: ov,
    sheet: av,
    frameWidth: lv,
    frameHeight: cv,
    defaultMeasurements: uv,
    frames: dv
  }, hv = 1, pv = "tornado", mv = 6, gv = "x11-sprite-tornado.png", vv = 48, yv = 48, bv = {
    hotspot: {
      kind: "attachment",
      x: 40,
      y: 36
    }
  }, wv = [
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
  ], kv = {
    schema_version: hv,
    id: pv,
    engineType: mv,
    sheet: gv,
    frameWidth: vv,
    frameHeight: yv,
    defaultMeasurements: bv,
    frames: wv
  }, _v = 1, Sv = "explosion", xv = 7, Tv = "x11-sprite-explode.png", Ev = 48, Av = 48, Pv = {
    hotspot: {
      kind: "attachment",
      x: 40,
      y: 16
    }
  }, Mv = [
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
  ], Cv = {
    schema_version: _v,
    id: Sv,
    engineType: xv,
    sheet: Tv,
    frameWidth: Ev,
    frameHeight: Av,
    defaultMeasurements: Pv,
    frames: Mv
  }, Rv = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAhAAAAAwCAYAAABAM0OWAAAOXElEQVR42u1d7XXjKhAd3tkmsg2kDEtlpAGnDKQynAZchlAZbiApg/cjHi3GfAgJoUGee05Odp3EBsTM3LnAAMBgMBgMBoORCMFDwGDkwzAMuus6aJpmek0pBUqN0DSnp9e7roO2bdkOGQwGw8TpdNI8CoxXgvZASqmHYXh6fRgGthEGg1El/tuaPDCJYLwSlFLO103lgXH8xAm/eDQYjBWZGGdY7FBiONoccSkNtgIxDEPVtsF2Hbd3rbU+nU5aSsljxWCkOtBXD5xSygdHwgTCP1eOGJBchKF24nD0Z5aLQGittZFHMYlgMFIczD1Y6mEYXtJ4pJST80BHwgTC7WiPHIyQMKACcTRixHM6njwwiWAwFmYor0ggTPKAZIqdh588HJlAYD+P1D97iYZJhNsHoO0ziWAwEh3M+fz9kgTCRR5eVYV5dfIAAHA+fx+yj0wi5pMIe6yO6gseOgmgD9OfA/RlK2x2CuPr6+9LOoyu6wDg3278rutAKQV93/NZfwDQGrTvpMKRHKmLNB5pGcOGUgq0pulo9VNsK4O+74VSCq7X94fTOV3XQS4SQSnAoe9DQ68dU38084fiBOJ8/qbv6Cf724Y8oOMoSR4oZwG/Wap+cDRKqUMXUjoqkW7bVthBEUDTPLZtmPhDkCtEIt7eLtC2bTYSYSoaEyvX+0c5+6gyhTbl7A+rJqxAPE7uyf7WSeku8tC2Lby9XYorD1SzgNPppE1VprQj3ws1EOkcc86c/5RIhB3E9ggKfd8LKeUqJQL3UQ3DoH19qD1gk48XrJqUAfU9EDoAbO9cJ2jvecC+79VnVw0CCuTBN9ZHlPT1r/lqKaU290BIKQ+1nupa36e2J4JS5c+7T5i9JwKPfvuqmFLbV+Fr41Hmdy1trn3cscgM6U2UZuCPEQmfM3SRB7gHDkpGTM2p2DURco4XBcOx9kA8zKc9A1jOsTE3CPqIxN7kkGKbkFT6SEQKaaC2Cdk8fXcEAmHHiBo2Ch9i7Gs5hZFioDaZoKY8UMwC7LaYioNZrU9Kqa26GasNnooDshWIvTPxNW0w3wPH2rQJF5HYmzCZ7aASbENKRCyxoXyXiq/ttZ7QoajyzCX2VY99DQpEKonwGTkV5YFqFhCqvmiSCBzbpe19eo4ElgpcCsQujtDyhUuCjusZ+dQ5ChU3fctmVHxRSIlI8UUl7HQtgdhzOXdNn+z+GAUSmfSwAhGf+D5joKg81JoFuArtpBIAqmuvVBSItZkrEpCaJN2QTVNqo0+JmIOt7HBpwA0lY3vM/bVF3Hx32uzRj7lEqMZll+oJhM/JziEPVJSHWD9qUoFSlAifs6UUICgtYaTOCV9Qo7z5FR3uVnaQU2FZokRsMY9s37bGjqnsPcE+remPa0mudFBO6Yfd5hpUkyfjNe/BSD3VQDVr2VJ5yO2QfBknxWdgr1GnOMlQxkNlPlHbA7FkrFzkgfImrZAdr7WxnOvLVpXaWSRiq0CcgyBSOykSIEX/Nv7e/50yj0rHs1QCUXLc/+QkDk3TAH59fv4AwG36+b0io1ZKwTiOJAsH9X0vmqZ5Omdtn3MH+K3zIKWEpmlAKaXX9AmrVeIEWFNYyXdGHJ/LOI6kxhzH9j6OU/vv4619dTSklN7z8JQqXX59/YXLZf84a46tayxD42wX/rKeEbkExtXPUP/X2NpaezLbdL2+A8Dj+Nq+Z4eia3oYhn/tbVtQw+BsR2yMS9ul+XlN0zh9q7r3zRecXW1GXwozl1m7rlsV88w23PsA5jOZ016llPbZ65r2/cllsMagTo7z42NwDjxlItG2rTCLtbjIw/X6PpGHXI6oRMDIQXa2IG0AoLu+h0brWSQiVExnKyertdZIdOzPM0mQ/frPz2eQ+Pj+3vyZEELknte2A2ma5sm5esmDENBJSbI8u+2HctpYaN6tsXv8rtQF2raHYRjA5X+2HG878BgBF9YGXHOeQcLepvWBd5zGDhOU3M8wJU4u7Qu2Hcc2JPwtTaqGYdBLxvvPmgFxEQfEbwW+W9DIqRKJtm0Fyj4h5WGLzN7HlHOQEqoqRN/3AqTUnScLM0lEzAFsmeW4GLwvG8fXbQXCtpdQNp/b0YUyRHveucjD9foOTQNkyYNPfZg7P4Zh0Jhhm76gRFvnKBHbZuvjkxL4e7/JvurZ0sD2O6Yn6LrnMS6phLRtC6fTaRWJwOfRNM2kVqMKYRI8+/+u111/syYeJBOIueuePgXC838NAFkyrS0Chk95ML9vmdmbbD8kIc6RESmqEEgi+r4HKaW+Xj+dJCIWVE2WvjV842y/7itl7fr7LWR21/iESIRNnE3y8PZ2ASHKEIfT6aSXBs3QHLg7Yq8PUx5p2EVc1841nz/0KREQWNJbn7j8C7aWX9sriZsC79Lga5J1s4z++/sVvr7+TraJ1y6cz9/T6ymv+X7ncnmD0+k0EcA1CgQ+i3EcRdM0WkoJSimQUj7MR58yju1A0uAgGNsuYaRumAopELHP2JtI+O62cJGHHJliQD4UPgcX2lATM/pUKTGHnJhCJKQEJ4mIBZRN1SwhHurLh4KwTaRdeyBmy+wZTWEcR6GUimbpPvJQQnVA4uBa0tkDWmttElMzO1dqXPx45syfmBqXl0A0ziW49/frNI/NgLsmsPrew/xuBjycuxlIifjt60X/Bt4L+vv7b1wAX//n62/3RPhmJMQ3uN1O8PFh/+zxd5S6TX3ItQfiHh8fSIAZJ1wbJo0Yln3eRN9QA+glF3OYnTQlmBSHLWa0rwR5QAfqIg+m011q2FqD7jr5JB8mj9mGQPmsFJG4b+x7yMJiROK+PLNp21KJ9OfnD1wubw/Z/9xnugWRNi81c81hx02pIAstWeDOdhyncRyBwkGP0HgtmW9IkkLzwNj34LSBvu+F1lrnmiOuJau2bQXu/VlDiubYbizor+mTY1/UtDE0pOiGNmqX8oNmsjhnLPB3TeVly7bGFQjLgNOk21v097zvqXXW7CsWFIQQIqQ8zMkcli4N+OTDHDIpFTlxmRIhdWxn+lzVJZ8Q8TspU5byUk9hbK3AuezNRR5wya7UfodxHIVNIpCExTLWOVnt3O92xn27dQ+b8SzCujrbdz0fHHOfDaCCqAF07kTLDLh2thtZQo2qWyVPkYSWNM12+trkShi3Dsg5xsxu767L1XohwKoDkVoyutQZc1eVPV+dh63OObvOYGPdhvP5W5/P3xoAnv699vuc38Hz7mabSqpBc8/I71VjIXbxkV0HwlWYZq9z5ZEiUdoY/+KwL+qa82XO09AX9mvOl92mHHMu5EdcS5Nzik3lmMe+mglzS8TXcGPo2udUW1Xlrf1KfAlj4fG1z88f+Pi4PWSHexxfmyNH+45qutZ9tzhC6JMPzZ8vYZ85pcTS2QOOM2YRPz+f8PFx8y5nlFi+iDlg16kkIQTo+/FUcwkD/79HhmAuY/iUB3PJrvSzX9OvOftkfIrKnFMYZrBesmwZ8h+h95NS6pgNrPGXJmlY+qxNm3X59BrmUMwvl1Yf1rZ5b7+4uBNA/DKtNRUmc1e6i5WRfbgyOVA5Dd9rTqZWE/OPVeujVOnUViRcCsTe7cU2hpQH+5puyqWr59pmrB+YYYdU0LWVKNcorqGqrRSqglK7CyNXjKipD3Ypa6gRpuRGmUC4yEOqMedYeoldZGNLiKHPqF1GDJXiDkm5FLNhLOm+11JFyjibxNkmDzU5UN89GDmJ0Jr3WmOTUsrJ/lOeTanbUUO2W2scq+1iqurJAwUFYo7BeMlDwuVYuS5yymngsQttKBtBjPzElAiK/aFyF0aMPPiUB8q3WZZSCLfKaJe0x/ZbthIXyka37n9tNwGn+qPa2lw1gdhLgXAZjG00pnxrG1lqW6ldJV2rjJh6pXoNSgRFArFEeahNxdr6Ns7FBMLiEEuDublkYauXoWe4NXmi5gtzJaI19WOy78Q6P6xARCayy7gMmRmy7qre8eHVdhvnHOWhViUCM3sqBGKt8lCTLB0ipHu2a4t5in4s9PxK2L5P/ayZQFSfzbMCsdyofI4Pg2lOo8p5pCqHg6ola0wJWLiHAJ8bdSWCkgIRUh7MIJRy5JoyifDZP4W5sYWPMFWXvdbuXfOm9jjGBKKwYdjZobn7fG8nYi5bbGFUFCZaTeuQc3bM26QhpHZRCxRUFIiQ8hDKaOeQCcrLGUfa0JcawPGZl7T7oxEICoryaxGI3/qR2qVA7PUQkETEjkoe0YlQNuS5xCFV8aIU3CgoEDHlYY79zCES1G2htuOoeey+rM+15xpHRMZiBcImEPvufoaXyURqWofMmSFSVCL2ViBSlYejkNPQHHsVArGH4khlHxijHP7b6o3x9jUKEAIElUupSsGqhkiyEpkQQuB9J+KOpdXq7ndnwPX6/lD/vus62JNE+K7zLkEect9t0bYtPiYxGRbRufVKsKtb7lV9UJjY4SJExoEIxF6O04f7PeoPRnbkpYxaIO5+J8d79X0v3t4u0LYtGRKxB5H2lEbPeiV3LUHCnlsULqfbOnGornQxg+EgEEWqn6UiVvWxdvA6JJ09EXvsgVi75+GIiJWnPoICcfS9XYwXUyButw+SHR7HURw5C3m4TOhF1WVUIjAj2zP7vFzein6e2Ufse07loUaIJ3X9WGjbVtR4WRWDEWTFFDZQhtrHT+n4SoRxZLd4MS37s7dWAVBdA4CpsNArKw8MBmNzcr6N48Tsx876mCUzSpMIzMZRnSm1Rox2YKogW342kiO8dhgAXlp5YDAYlakOrkIz9nlszv4ZpYHFkUofbyu532avPjIYDEZ28uC6rOoVijkxGBzUGQzG0ZFtE6WvzsLRj00xGCHgkgUfrWMwGEfDn1xvhOuu9q53pUZoGvX0+sNpAQbjBUgEg8FgMBgMBoPBYLw0/gcTjWyen08+0AAAAABJRU5ErkJggg==", Iv = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAQAAAAAgCAYAAAD9qabkAAAHjklEQVR42u1d7XXzKgwWPVkiXcb2GO8C6RiYMZIF7hg4y6Rj6P5IlCgEgzBg0zack1O3tUGgr0cSJgoWNARA398VgIJ3+7MNEVCptwz8TuYCIH1y7nm339u01m++/7C2kyq/xLvze6TP5BqlNxJ5t7/ojCU6WH2wms/+dSSC2D7t1lrUWiP9/Ak0/wYUnqsfvH2U8Pwha1RSCYke+oTGpc8aRoAveinjoxSonwSpjTFqHHWzhqo1/ubIfkznUmT/I0f5tdYYE9JSSrjUGNUyAlwQ+KK7DMgRFmOMatmrDsOg+r5vHqVM0/SSn4it6xr8bVb2JQ/drCoCAEo81dahRGkkssYz5LlC6zvnndb0UETnWsYqZb4UnlCoElvPNfnbrOzHHrgtIHZddzcCt+viE9lacbcyZK7QcuWSKvlahiAXYtfM/fA8hdTzt5LzWkP2P1LgBi0iwb7z+T8AuIiEYQkcKV1JyA0H1sqJ8DWcpgmstff6ujQPwuPBmt4JAbAfhqqJ19zcT9/3MAyD0loH9ym0lPNaS/Z3KZ1M0/T0e9f9g/P5HLxnDe8zDIO60vNAIefzWdUQwlKMCPU1DINyDam1FvthgJxYsAT9XIioP86DuXu2in+n23peNykZ1QJ/c5tPzl0eVIEdWmvsug6pWWuRx1hd12EsXi0Jf2gsRHwKR2IhyRIksnVshwBorUVE3AyixuLsliA1yaakjxb4K33elXOeg1uS29ilEnazOAgAMI4jPIcEZ9X3/SqJIK01TtMEpBBXJHIBgM9VEUho0Ql6lkIfFuA+Z6WUcukwxkRDgqXeKfbcOI5gjCk2pvQZ37x5qJrrkamKMNdia14X9TzknfQhJAeitYghAPK45HXJ60usUCkE4NKBiDQ+AlyKIgDJve5YsYRoSt/uPXfPdmuHwwUlxqgmApIgk9Jr7s73cLjck30+emLJw9I8roV8Hgjgcvf+HIVn66BE8a67vp5DAFqQ2gbApcE1RAwaifpGhPviudcSmrkBcg1SbJ/EUnhK684NgWT9ayjj4XC508GNUc64KeEfd0Bzyh/qMybvvo/r9EobgdhzZASIlq7rxHro9p0cAnRdhwT9XbgLlUtOBG84DRye8U0pPjjqhUUKFADd+4BPoccPhwsej/sXCOxAwyR4npqMpbnS9TRNMI4jGmNUqfEkUHS/PwLAdfzjsYfTqX6CjMsBrUPpDUm3MfjvXjkjRfv+/oLT6VPFkBIleXP576OF66FUDlQK46lDsrBECP0MDZrK+ND97vjuwhhjVCgrOte3r4TZDwNM1opoJiMwjiMMw+DGaC/xYmxN5v5/OFxwvz8+Md+97vs+GJ9K+CHdDcqV0M1NpPYZ+z/FuqG5f319e5XR17fvb8/Kf+WhtfaJv6FGcsf75rmEmFLGSvHXqgaizyDExnD7/kixPNSpj8kPz2mqvolHMNOdNDdGWutFJRHezzAMivrg1y00Em4f4+majGDNxKcPZpJg1niPwVqLxhjFDY7PEMQ8ce1GoYh77dK7pNF+hpAB5HoSaztotM3BxeNx7xX8aZrgfD5HYU/IutLizSk7/Z088NzzD/rmvX8u/OXQv+97cEMiX6WgJPwPJcFC/8sJA0j4aa25R3ZDgZwwiCHZOw9preeaD3UgwIsjkhjG2BoRfUoppbVGmj/Rd70+ini6W8qkr69vOB6vg35/f8Ejjl4GJXNiIanySwQsxQNzhrqwlMeMJVGRE2ah61GoHNd1XVUDTeVg3/g1y8G+3A7RQGOXyIHQOs+FemR8JEYWEZDelBxHAwAa6XrpCUpcDqZpQu4QaE2kebDF2UiqBNTIhPqedSsPa5TAErKyIg+YQoe0IsNLQVCoFJoyNmWiqcX4sbQk5yuB8bZkXKk81OJx7rNuKdTdpBfrc5cDRUpkkaXjIyLy+PxmB5PgXg0kwiApOl4JS20ECnkAbvmvFn/9zVDrt08AuIAxn0+b0ZZ4/piM8+Sdj8fSZFupEDiEBE6nT0VVGNKXe9Iwh55QTX4OAZR+k8ln0WpY1NpzSe1T+GYmOHsgggigBPqYq7/TnoS6COAxv5Sk45K9AFvLTJbc3pBAEVrm3vbiSln6jTDajJM7iZ98nkDq24MEx3N3QkpCAM/r4Cg9w2Dp2L75SRxDzphbO4xc2ecbx3Id6Yui13oNlASIE7z1QQ1bGJKtvFPoHuLHc0x+eTIAISFbUxlLzXlLfpWQfb5dmCP3jyXE8PeuJ2tB8m56quenOjYvvUiPYXKPcypF1xbnCdQ6VzFn3Ne8xid03T8AAHjN06SP3+Kc18h5SWhLORSUaEG8liN5xSY7N8XheS3P71qrLZBIDWv8m9AHzz2UgOIteOSWjgRLkXtJ2FZMX30QvVTMz8cIGYAt2xbHk2+RB5EagVrnQm6V+/mNx88XPbPR9dS1lLRF5d8SifwV9NGSR27hWPDSektt8VZgvqOpZmtpD34oPltzLOmRW3RfLn2t7AeJzbnkUWRb8bd2o6Pms7/D8f09cG2jj1Zq27W/k+H9fZR5bfdegp/dWkQftTzxb/TIDcjP8oTC+6ug3+jjraA/u/0P+rggDXgUNLkAAAAASUVORK5CYII=", Lv = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAKAAAAAgCAYAAACVf3P1AAACr0lEQVR42u1bUXKEIAxNOnsv4GTRkwEnoz8bG6nbKqgLbN5Mp2tbnUieL3nBAigUCoVCoXgDsOZk732Sx8451CVV3ALvfUopJQBIAJCMMctnXR3FLeRjAubIlVGheIVH6YkhBCajKOgIkNJwD1v+s5ZbDY7XOVfdYjWdFP4yxgyrgHmb0fr9ycok4255jb9q1G+apqHbDGstWGvBGLNSeWsttEZCjhfwt+gRUbMkfNReYGQSokhm4tbi+Z1J2EI5Xsgn4usFX0q+PxP7S/UlWlDCFfk2ckNEY5oQeaNbybnSBJTiiFqFEMBaC0QE1loIIWze6zuVsHfyVZsQY8yVJmRzxFODow25MSZ57xMRLfeaN/rvMiav4uBYiWj5PGwJvqoMczKXJxgrxUWcfyQhMUacpglYZVgBt1TnznL8n/JJFY8x4rAEvJp88zyf01g/z1+52YMkZPJxCX5XT/gX+TgmbhlaJ1+zCggAP+Q7ETHG0vOaUMKRlK8bF4yIi/LwXK7kGCvLeIwRpRG5Wwn3Kh/H2oufaHYO6L0H5xwQ0SrhkmBHjrmfrHHs8zwjAKTcFV/tjvcqn4ixG2DpguSLnZeA0oXna18x2jmrNBFRyokuS/RZa7FH+eTveiNfcQmW5DhbAZ1zKBPGSZbJ/i+2rb8/sy+a5xll8l/2hPXbdpvbayMoX7UC3DAHbB5754RQ9kLA5hy0tzlfty64B+xxx1vlc0/Z5W1Aub49u917XDDix5JQki/GCIhY7bx5Fppfq6c53yUElE/188XHZ9H4zBehpRKGEFYvMcQYiwbg+TrLfd1RyFftglfkg9XuxUf+c5J0x7Vkyftoec2RDEcxAXlBeMditXX2oQRkY5KrY80IRhJwRKeLNU/7qxEFKBR3uWAln0KhUCgUCoVCoTiCb0mdhBMUJkvTAAAAAElFTkSuQmCC", Ov = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAYAAAAAwCAYAAAAYeq1+AAANKElEQVR42u1d25Xbug6FvPKbAq4bSAPzL00Bp4BpYBpIAbIKSAPTQAo4Bcj6nwbSgG8BKQDnw6YMQSBFUnx5TKzlNY7lyHxsABsgSAFUqVKlSpUqVapUqVKlSpUqVapUqVKlyrPKBesY1PGrsl/w9qpSpRo+q++UYjyrEa9jsdP4f/bv+Nm/P6sTcOh3CMNRpUqVSn7t5BC7823bzv+g759h4tu2xc/+HT77d7ADwbHZNvq671T29Tjt3duXlGNRCcdO8kv1v7ixjOYA8NbZX90P+Hn+A+r9E0QBs+G/9TeA8imj/+jKuKf91PGlGIe9vzG3F9evvU48Jgng/fb5rUfFqdTuMH0xO4J84/Ut1o0pavYbwtJBc2xUtEP7+vP8Z2ffufKZlPGC5UcHodqXop+7fwOV4nN5GT6QqcgXm6NHjVKldlPy5d8vZQsUHm4YuJlKft90uhwlAlDsX0r5fI000ColMzN+Fe1Qx0c/i9eWZ00NlRe9mPC/TwdqOibNfErX/PSLZT/mz+TUcHpdjuIAGmIAqfEjjBgfGzCLCULK8iTGP01T4hC9dEMRMgceq6/+qZBmI/K114EQ6ZhUqY+SMedq0MONs6T7FBdLJ6BLc16ipYyCOwBkwKadfexU0BoU4zjiOI5Gzx+e/dsY/EdIBYVaD4jVV7/7YlByk2oeTamPkG3N5SS22ha3XSZb8Ld7g3EcYRxHtMd4ONJ3yGsIHiWkVe28t7fvewQAOJ/P8Ld703p5xQAwGcBTsOPgSskXSquUrY+W81UKMdnSiTjtQhYFcAL8t3uD8/kMyo4om+I3P359+FaQEShEAUxs6PqXGv+u625/3+D7+ffif70MHzQtkIHN6RaXUi0yWf3OIoX28/wHpmlClk3xvXdWkYjBLAQbgcYxuj62bYvTNK0WtvWL2jnmRxqrFBHjWm46j8oW0HFTxl/ZDwCA0+kEAIDDMDR2RI/rsu69sY3hU0DNPUWi/d7r62tTrhLr26WM/+l0UhNGnEA3OwFq/DGpAyjVUIrtQKlKhhrPK05y9tFNqSj+27adMaLXgbLxDnddRgBYkRxGdjLotI7UlIF7igeAa85fMv4rfqB1AsGdVNiJ8FOA4tkcMiew+kLXdaAU5GXN7gqNdNwZQ0BjYzT+VEFSKUNohVfVPgobbkpejk70fY8SydE7gSom+6GIMWX+1E6ez2e+eNw46pb1d6JFAH3fwzAM0LatpwKkZj7awZtL+qZpAuwBmuHuBNTkqcnkq/5u7D+X0mf53dW+CV1oXAZW/BifhP9hGAokBjIGaF56ywmkdQCp05n+7UQ4ioOiw4ayMcrmhMGKPE6HsBMigpzmt1bvpf+bTuxyg2wiFv3jxp9GB1fjf/Fsj9OYbC3KbVyX1griCx9Tg/EHfdsfqzae6QXmNk4G/CNc89ELZqrmhq9vvDitaYRo83JdLqw++Nk8nU43AA0KGYRpmiScL/Qj3J4R2b41YSbkfnMTAxqGYWEg07I673THPJDKM9N+hWH+Vh4bpRBShYsKKOq9GvOt6xkjssVO2Q3jb8mG8q8FbOFfYHclslfkY071lkcCzPg7pLX2zZdUNUPxQvVStd90ves6eH19tbCRLu2+f5djg2OEpn6ordlvq/XtDRABaBdLxYnhXi4dk3OvBOj7fj7Mbsv4r5k/7Dy/536WDD1UjufNFWCmaZrfn7tp5Zh012lEdlvoQ0hYlvkyfMC/8L9FOZwuWthmQzFTAW740eHfnrXljWyo8Ue25KWMP2f+6GwrnEjY/GrbFtWiNM0mKAfL8W57XZErqmtt2xId8Nmpu8i3GyOBrutmjDfDfdz7vrcoEfXLLEStAtKlT1SnZMYZisWFYxfUM9szf5/fX7N+aaFUhd+qDRTYCjy0rVvXKbMDWFd63EozY2AGKU54OwAATjBwJpSZNZtzzxL+KU7CMrtoOrKKeqlDo07ab7HSLQqR1ol4O6iD5VhX65Gm6yb8E0fXhBhn20hAs0YQFC/fchjaK6iGyCzOK9RECigODBr+UuavwLVk/j798KvI6fteHE8a3pqu6xbplfH/1f0AuJ9rhKFSF7R4XAGet0kxIWU0EQBOfY/5KmiOzvNLjSTrT+YFf3nRlxIG7nyFCpXVXO6Fheuhijy6om3mxl+6Hl+W43yLBGYnoNrIsa8pHsCQDjdJCoiyO8aAEoW89safpnwocLquE5m/bPyTtNeYcuAMf+u6TiRFtH++gVl4SEzTVWqc27adjSb2iwF2WNROLybDwhl12nTo5qLp3EYaKVoYf4ecuF4HTYcquo61+nzrehqnq8c+tTM0HaRLXxF7uhsnh9Adk7yyZGTW+dxQSuuvPKZqHxpymnP+sRXYrAht284vPu6666a9GjpnEEps86LUIPGFPMhSTWOeY4obbmhkw5PyoT+Lti+ID2fL0gKlGfthyI0t1hR2OeE0jbl0PU0EsMq/Z6gOgtD5R7cqoO0qiGx1vZmqfcxtslkDCCVSDpSH32Q9IGgljkuFhMZpF4Ejmyq4wvYBIF/wlbDvz/yd52EzBZQS/0pi7nHIVx2UYSOYUA1RQriOapBtqn220z5Bjc9KIf52b1K52m5R5aUbi8COc2Y/FlJeVEpV5V8Y3i4DLRP/8nEcnPjwBV/K/OOkPPVkTLcIfDqdAh+zLuN/m/CE0YMt7EtOgJS25rChcgiMQslW3/d4q6qZ/4LTKYLxZBzHuX2k5Gtud9u2i8/VC9NtSkLTi47nnvcOr6hpONT8LscR9su5kMvk0qfi0LLdy/LCPO2lbaLjKenDNvbD9gMtsJgY+4HmR3+PLezT+VBz1Pc9ro+SzhlPahrPJ86+rjWqUswDSEEvGX/aB0yvuFjAKxrwTRii484VgRouN0zFI0Jb+Dc7gHRtpU7JxtjYG//0jiDmS9/fODpvg31u/Mn3nOWwD0j6QWA7fhfX7DbFKImWx0W1+4+uuvtV+8Ro44WXezWZrH4TJk1hf9yETYUEXxhmrDYhidiugpNy1aHTFy5t1TlKXc7fLuUZR3ebzNjXp7l8+rZtN12qg6jt8q3MO+wDvX4QTEael1jmkn/g//D9/HvlBOyrfWIYGf1uw+YGyJSv1IZTUgRqUKVdk1ROp5Ng4FKdcirjX9oHQBx7Ikd1vTc9znzL+NtjP/743jF5gcfFvt0eEpvqIJvTWS3HNXwIs38nZNwKjlt4u1pYpTtrpRxMk7zSJGUlS6rTFd3uv1UhoZPbuS5NuvOB9Ph32wkfV8ZxRF31jHu1Tyln8Jf/cKAQtpRjnxt/tXdimibrsdiZAtILPzxK6oQdOwzPiqZpWlUWqEhAMxEaBYgNumPg5zWYPjs2JfbJtlaaMtrlPB6zRDEU/9v7AGKvIc33R55GUONmx/y3TphMbYR10XLJj0W9WC8oc+xzgsOZ/6/uh3Nq8RBLiTmL9t94kQ5U38+/V+22r3WOm1LYf49jIY/sc1fUrbwoNWTsNNFEhuCCtviX9SCJ08XP/n2V7lTHmdvl/I/ZNzvajVueR0CGTAOZnMA0TbvSPgEcgJ9cz6SBRUool9Ct5oYQzDLnf2zSgVtSPpdFuJIYkb2i+uRFlwtjx2zrGcrQ0ocIJZ6XeUMhX/Nyz/lfEoxnDOJ08ajcK0NXTJFAZgfgPkCMAWXKF0IzTdPKCdB/bzP/nApgCr23WPUj5EplXJkiAd2iWKhzi1zbzJm++YFIUedltZtcl+5cM/9HxM+x2aczKfrqnqLiTkAisMvdytb3DYy2YM9E5QMWZTLQjfXTtuR6+HUVadekbhezUhaXhbGQ+M/9TOy2bVF3ro7aUauODNfj/ythb6sv5fdVtzgMHgU1wbf0+ylAzInI8eDz6hRi94srwTiOWuP/q/uR7Hm1tF3KKbljPyz7Nx2nTI/5iHy8wxfBYok659+mJqMCZEoBhWLzlZHnBjd3AtLBeXJ4HK+t9AHguvYkfHg6WoyJxvg/C75z9zNlRmH9Gwf3G9jL9/Nv7asM8Sl9zL0I9lgPQQ83R+u+87woNWg8Rxrq+Fz7tuafT95nOibV+LvM2SXi7vJQ5dd2D6jnnxziA/yrGbxctc4556Dcsdc5Ac1xwvgIfQrF/nUPVpGNf8rnEXwFJ1FqeambBC8DDZ9DjMWqSmXS1eDbj9H1r+QEXJ4oFRb/Fy3rtik9Di3cEeqZf8XZM0b0UfYB4Abgb59nrcvWPaUn/2RVRXQPmy9IDw0DuJaGckeQqm24jjxmYxwf+7K+vQwfi8VeuJ2rUzYZerbo4pL01F1LIHovUiCAvBDmtwiWMy9ZF3wfTTSlck3aJqzxn3ABmHIxgfFXqQLwzZ1tuTmXl+EDwVsRqeEN+cxg13tV4/9oktvQIQO5qRQz7jDk8X5VHoNkHuJ1ZoE7/spoeKsxr5LOAakUVK70T5VHkTx26aA34D75KF4ieSniMX0BnVmVKk5+gJ55lfv8qypVCjOe1bhWeQrJ8PjHKlWqVKlSpUoVjfwHayNAk4W2lYEAAAAASUVORK5CYII=", Fv = "" + new URL("../assets/x11-sprite-monster.CQ0rjkuc.png", import.meta.url).href, Nv = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAJAAAAAwCAYAAAD+WvNWAAAE20lEQVR42u1c7ZKrIAwNTt9LeDL1ydQn4/4xTjY3+NEaSHbLTGcr1e054eQDpAJ827dpt77v8zAMeRiGvHVl7Me/+JKuxfNbtHme7353pnwOOP24RtP273x2di49puN4F9+LGzulFKQTY4wwjiP0fZ9jjBBjzOM47p+v6xo2Q+a+73/0UxHhMen/0bb/81gr8MkAEAjfHTPyQBwoIo4LsW/9QUtA+L3DMORlWbhNRUHEGGGaph/n0GvWdQ10HD6xfSh57bIsME3T/vkwDDnGCMuyQIxxHxwEhX0AAEgUz6ef4/GZwTQi0TiOovE3g8MwDLAsC6zrCn3f/zcQxOgAAHyAdntKgrsbdej19HvGcQR0XG7zcRz3MaHnvSvajwREjylgBIpCQkFQYdGIRY+PxIOD9rSA0JjU+PSYi17iciZ6DSfA6Ij4ERPFjFyobT8UDtyNpl0hvENKKSBwFAASWJZlFxIVCBobX1IaRKCcpIZ45nn+LxJw3Gh0jvmKaDaDn/Z9knolwXDHpoJHQUl25320H3HfrYPCUfri3suB88h0pV2IRI+nMOTEIww1PMd0lHKPvPwp/LQepSkUswOPPKX3d6L/Ozw6SfkkUoQrnlBSOY8667rCNE37e8n478wEztJwSilIKZdHHu69JVFJTvX0jAzTF7UHFQ+3+VHUKYmHjEFAwWCB/VENhJGHe4DkhVIdwQfrJLyrzWBoHUELYCyWpRRAa42zwp/UbaqpuFTPHY3HEX4+DmwG+vksrLSGgCGUguTGx4E5CPEShqwppNIMR5osUFGd1UIFLirrQBQzFQsvpGndWgP72UW5VCfxviOwFyJRFfGU1oKucrHAA/GmlC5j18TdPRGhjmogPiU21MKdVWorPLCsuCMeTdzhU08orZuUZgSGItBtLi1SmHXM4UkiV0KoVHi2FpBXHhYwv7RJ8vUIjEhIZPubLYjoKgeh0MVBMcFDwivYvG0Ke6ewJjcDSySCpShknYMFvF3NAcIIhOsOfPUTGm77uDtZELD/SbyPCSilFPjWCX6/hd+ZtzYQpa0sZ8sUrSKoBbxqWyeuTjFrr07/Nuyt8Xa1PYOT7PvedDqQagqK3VIN1wJv15JsjLF4Y9V6XWEB99WFUE28oSbBs/029O6w1TUhi7hb4u1aejElZEU8vw23Nt5qAiqtT1hv3nDXxqsqIFpMH214slZEe8PdEm+zCFTIyeY92gvukohcFdFSkcc3OwlL7GZqCY+4b2D2UQMhoZIns7BqTjyecEuY6funxVNFQJifjzZ5W0wFXnFTzDXwvloS9DQb84ab71XXSrWvlgStbSr7ALvZwl8bq7qAeF4WPDd4EIx17K3s3Gwl+uli7ou9Ddauhld4bEfYrS18XsCqNg5VaiC6pcCL9/LfXVnG3xJrp+0VdBeip20bnvGznaDZpYCk2YDH2ZYn/C3wdjVIeRSPNDBeNtLXxKsiIJqP6eNdvDXEbp0D2rsF3k7bC7w26RcmViNQ6Rcx2jMwtVlYSimwp4q6TF/eZo8t8KqmMDJzcScebxzmecbHL1d9iohqET1Nk9vCmXFwlXJrYlZdSHzyR/wtBoSuBXngQZ8dtKWzrPW4vSoC+rb24gfy1H13KcxzI14M2l6sVb+5H4Avhy+Hv+0FXx6n7R/TxFVLNfJEQgAAAABJRU5ErkJggg==", Dv = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAASAAAAAwCAYAAACxIqevAAAIBklEQVR42u1dWXbsKgzEd33Zx10GyTKyj7c/7kfifhhrBAnobukcn87goexGRUkInFJYWFhYWFhYWFhYWJiJlZRKSanEkwgLexKHFe+bUzm3+vfAPw9//dn+LLUjmn2Ye8NGGubx1df+Sk7lPPY8d/v76DVQx8w/56wxeD43y2uUlMox0ednPKOwlY5dUimlv9ccPV7TO156/VRtgl6zJoBLj8uEOL2K4oIv0dfT4P/OH1MUTo+SsTpf2BuSUC/xeJBPt7MLyaIlsBGiofBo9tHi5/4GkZ8H+fTgDwtDcwmi3qzY9o4m+IUkVPIvcTaKCFVahvg59SJx/IcyrBQRid8wiT1LfYV6evG8ySgJzVI9avwCEjr3o8jHijyp43ucGToGusa5X0tWns/f0tr7DAJ6M8IiHbjYhyweSojdJ+8VMtROZ600RsKxnZRSENGbhGJonqHsM9xLqjhEBZVC39/OivWmCgjls0vopMUfNqORTUzc1oli6TXPHEnbSFaQTzd+IBSzUG7aY0fwW4Zp4fRhtwY5m+TE+Z1TIZQqJyR03np/aOvFL8lPtaNZZvgzvPV0Mhr8EgLBckKP+y2pnEnq7/xRtKOF2/lPhGA2pOBJQK1SuVXLFpkjtQ5M1c7cHBdzsqIb5SE3IX5pY4bw30aWCl+xiw2H7xIacfkgMHR9R8d/NpaWOATmiNOGqvM9LMFwQ0TGqobB8Ex0nZqESl/tTPszVNSoLU1owyfu3rT1R+RzSfrRLquk9Cj+MEuFk2W9/40EZuaFIBIqBDml/z/b43vCk9GGitW3oESa4BqZ27mM7oEtQBSGWL25HFUie5Gy2ZqMsPzBDhW3ovAKIRcoBFt5bxwRPX5u8yAJDuUsGhVGFD2KU/sMrPBjUz56jC1cNCbLFcSwFRlx5PNMRIQpHOoep4+QIUnjG0kieSTvBkTN8r5gYJ7dlBCXmOOF4afajYWNVl6Lw6vy5OEV1JAwlbDN/CMBibSJTY6IZmLnlBCoioQVxFzuaTSHJcmhYfVAZJFiwkeu2NCQycO0BN5LkJb4tSHYSrXifm1WIeS9wrHbyBBDQFxINjUHlK6kghbtlXs4Rqo9QcJ6tNFxlcyaMI4kuQTnmTQq6Ny/ViJQoppSKuf/6s/e0bOVs9bb+3iavM+uOSGUSPKdVERqaeH8Ku75SsJiqv7H8juT1jFRf2dJtxphu5C143fUzt/qIo8CEN4k/M8dgj0hAXHhI7sBimJ1zgpqrC3mS16IqCmyTlBrcg8WyWCwhsrgfi7kIMQPqQdONZ2bNf5ZhhZZeuDXJGh3HBXrJqHiN5zNKoKC/50Lf6XFjEvwG4QZVslZiii0+FtVo/0/2F6T30JyI/gt8mGuCmiVYnBRc3mN8rn0KlzolZERs4zX2HgT/e2ZaxOqaSxP1XufKCEl//COUlkRhj0ZAVGJ2ZFtShI6X5PkoMzVhpNONUHUwutStSNdXsRL1VELx0uGysmixJJKN4mmOQvLafFr7bB0atEFjzkLeku+lOMrHSfu4/j5+fxUPcTjd0H03+Nd1c8ngwW4p8sOn81new+Di7pDjnEuhA7hh87fLjSPfXf1c7HCD91Djb9uv6dz/v3679A6NXVMfQ/g8/nFxy0w77UIPYd/qaLgRmG2UUBM4eFtS8xIkrMaassDWCVKfR/Zr6qby/tAy6pqVAwafjmrUO7c0tfraEMnMARLa3J3Zuf3wC8NvXZLQEsxk0PYE+aHUQR0wZIAAsowCVEVvqMNFzs3hl+LAyxUnISfIqfv/EF+948h+5TcVlH0yHN5YvUjorz3nDCyijvLcz4ezoydi8VHzAeDCMgVN5B4pvBrek2uhKCnV8aKEVlsBR89kswJkxCHp+NHjdFOpKko5JuFDXQ8hgRb5YPNx+J6dE3PKjmXFL8k3OTISRUiMktc3Gajj6otRiV5Lba/mrRiaQ+kd4OmZ1Bx/oovGs3rYAuMZfjeoHyQVz5Fi1+lgpT3JVFAOzjxqhKPFcrpz7sSEDaK0pKSVo6b48RGd+rRttz0Lp/N/5U90HGkw2o074b/83c7KkLJd/IEz5V+RqBuRJTgZ+NWxY0UA0Lzx3qfP7Qved40fzoQ10ZC7UgbUubXAN5hNrF0EmkbdpFLlU6siIaeqQh/ZvAn2eTWXgXErfQoydFA+7UTXaFjdkv6osWYQTavn6eCnBZyTIiAsIYyS+5TKzGy+DO91rMFAY3mMTTXl76kcFenluIPe5GkmKR+iiIbbkH2GQoIWrcZ3AfBT63DTFVMQ2s5e6kAyXeibYce+Gf6RhDTiygfqiGPvo7Zew4Y9yYMboIlN19MSkCjyq13lULJcSteMb0qjxT2RgQkfqle8ZldfXkVT9G/Dueh/hSz3C+jggPv0moX9Jc6OYSfIyYP/N3fWxBRmAUxaF8ouEL9iELP1B/CWKmHZ8QfqYywtyE7LnwZ6Y3FdUIOC9tLr00t1TGCf0V9UiiisCAggjyoXNFuzjeCfwfy8bY/4XZhXnL8LPY8P61kOrTEhGUIwBUaShQbRRwa/D3LaayaxhFzysKGYnSvBmShgERvXbVWcAmvMWrDL2iW+yj+Wepn5G0dEboFkbwkfpXjepYRpOb980n2eh/p8L12lcWwsLBO9TJKPtjL+zzxX4bUhTkZbOi+HV5f0aFo8Ie6CQuVJiAIa8eoc0AQaVgrq1mOPYM0gpjCwhY61G4OuDshxChYWJiheSwCHxYWFhbmYP8A30eM9u9EhssAAAAASUVORK5CYII=", Uv = {
    "x11-sprite-plane.png": Rv,
    "x11-sprite-chopper.png": Iv,
    "x11-sprite-train.png": Lv,
    "x11-sprite-ship.png": Ov,
    "x11-sprite-monster.png": Fv,
    "x11-sprite-tornado.png": Nv,
    "x11-sprite-explode.png": Dv
  }, vd = [
    Cg,
    Bg,
    Gg,
    rv,
    fv,
    kv,
    Cv
  ];
  function Bv(t) {
    const e = t.sheet ? Uv[t.sheet] ?? t.sheet : "";
    return {
      ...t,
      sheetUrl: e
    };
  }
  const $v = vd.map(Bv), Wv = Object.fromEntries(vd.filter((t) => t.engineType != null).map((t) => [
    t.engineType,
    t.id
  ]));
  function yd(t, e) {
    return t !== "classic" ? null : $v.find((n) => n.id === e) ?? null;
  }
  function zv(t, e) {
    const n = Wv[e];
    return n ? yd(t, n) : null;
  }
  function Hv() {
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
  function qv(t) {
    return t.zoom * t.tileWidth;
  }
  function Vv(t) {
    return t.zoom * t.tileHeight;
  }
  function Yv(t, e) {
    return t.frames.find((n) => n.index === e) ?? t.frames[0];
  }
  function Ta(t, e) {
    const n = Yv(t, e);
    return {
      ...t.defaultMeasurements,
      ...n == null ? void 0 : n.measurements
    };
  }
  function Bo(t, e) {
    return e === Kl ? Hv() : yd(t, e);
  }
  function jv(t, e) {
    var _a2, _b2;
    const n = Bo(e.packId, e.manifestId);
    if (!n) return null;
    const r = qv(t), i = Vv(t), a = e.xHot ?? ((_a2 = Ta(n, e.frame).hotspot) == null ? void 0 : _a2.x) ?? 0, c = e.yHot ?? ((_b2 = Ta(n, e.frame).hotspot) == null ? void 0 : _b2.y) ?? 0, u = e.scale ?? 1, f = n.frameWidth * r * u, h = n.frameHeight * i * u, [v, y] = t.worldPixelToScreen([
      e.worldX,
      e.worldY
    ]), m = {
      x: v - a * r * u,
      y: y - c * i * u,
      w: f,
      h
    }, k = Ta(n, e.frame), E = Object.entries(k).map(([b, M]) => ({
      id: b,
      x: m.x + M.x * r * u,
      y: m.y + M.y * i * u
    }));
    return {
      bounds: m,
      attachments: E
    };
  }
  function Gv(t, e) {
    const n = /^#([0-9a-f]{6})$/i.exec(t ?? "#ffffff"), r = n ? parseInt(n[1], 16) : 16777215;
    return [
      (r >> 16 & 255) / 255,
      (r >> 8 & 255) / 255,
      (r & 255) / 255,
      e
    ];
  }
  function Xv(t, e) {
    var _a2, _b2;
    const n = e.devicePixelsPerTile() / e.tileWidth, r = [];
    for (const i of t) {
      const a = Bo(i.packId, i.manifestId);
      if (!a) continue;
      const c = a.frames.find((L) => L.index === i.frame) ?? a.frames[0], u = {
        ...a.defaultMeasurements,
        ...c == null ? void 0 : c.measurements
      }, f = i.xHot ?? ((_a2 = u.hotspot) == null ? void 0 : _a2.x) ?? 0, h = i.yHot ?? ((_b2 = u.hotspot) == null ? void 0 : _b2.y) ?? 0, v = n * (i.scale ?? 1), [y, m] = e.worldPixelToDevice(i.worldX, i.worldY), k = y - f * v, E = m - h * v, b = a.frameWidth * v, M = a.frameHeight * v;
      if (i.manifestId === Kl) {
        r.push({
          x: Math.round(k + b / 4),
          y: Math.round(E + M / 4),
          w: Math.round(b / 2),
          h: Math.round(M / 2),
          color: Gv(i.tint, i.opacity ?? 0.7)
        });
        continue;
      }
      !a.sheetUrl || !c || r.push({
        sheetUrl: a.sheetUrl,
        x: Math.round(k),
        y: Math.round(E),
        w: Math.round(b),
        h: Math.round(M),
        srcX: c.atlas.x,
        srcY: c.atlas.y,
        srcW: a.frameWidth,
        srcH: a.frameHeight,
        opacity: i.opacity,
        rotation: i.heading
      });
    }
    return r;
  }
  const Kv = (t) => t.flag === true || t.type === "boolean";
  function Jv(t, e = []) {
    const n = (r) => {
      const i = r.oneOf ? r.oneOf.join("|") : r.name.toUpperCase(), a = Kv(r) ? r.type === "boolean" ? `--${r.name}` : `--${r.name} ${i}` : i;
      return r.optional ? `[${a}]` : a;
    };
    return [
      t,
      ...e.map(n)
    ].join(" ");
  }
  function Zv(t) {
    const e = t.startsWith("$") ? /^\$[0-9a-f]+$/i.test(t) ? parseInt(t.slice(1), 16) : NaN : t.trim() === "" ? NaN : Number(t);
    if (!Number.isFinite(e)) throw new Error(`${t} is not a number`);
    return e;
  }
  function Qv(t, e, n = {}) {
    const r = {};
    for (const i of Object.keys(n)) if (!e.some((a) => a.name === i)) throw new Error(`${t} has no ${i}`);
    for (const i of e) {
      const a = n[i.name];
      if (a == null) {
        if (!i.optional) throw new Error(`${i.name} is missing: ${Jv(t, e)}`);
        continue;
      }
      if (i.type === "boolean") {
        if (typeof a != "boolean") throw new Error(`${i.name} is true or false`);
        r[i.name] = a;
      } else if (i.type === "number" || i.type === "integer") {
        const c = typeof a == "number" ? a : Zv(String(a));
        if (i.type === "integer" && !Number.isInteger(c)) throw new Error(`${i.name} is a whole number`);
        r[i.name] = c;
      } else r[i.name] = String(a);
      if (i.oneOf && !i.oneOf.includes(String(a))) throw new Error(`${i.name} is one of ${i.oneOf.join(", ")}`);
    }
    return r;
  }
  function Ea(t, e) {
    return `commands.${t}.${e}`;
  }
  class ey {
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
      const n = ty(e);
      this.commands.set(e.id, n), this.registerShortcuts(n);
      for (const r of e.aliases ?? []) this.aliases.set(r, e.id);
      return () => this.unregister(e.id);
    }
    registerAll(e) {
      const n = e.map((r) => this.register(r));
      return () => {
        for (let r = n.length - 1; r >= 0; r -= 1) n[r]();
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
      const n = [
        ...this.commands.values()
      ];
      return e ? n.filter((r) => this.isEnabled(r.id, e)) : n;
    }
    isEnabled(e, n = {}) {
      e = this.resolve(e), n = {
        ...this.defaults,
        ...n
      };
      const r = this.commands.get(e);
      return r ? r.enabled === void 0 ? true : typeof r.enabled == "boolean" ? r.enabled : r.enabled({
        ...n,
        commandId: e
      }) : false;
    }
    async preview(e, n = {}) {
      e = this.resolve(e), n = {
        ...this.defaults,
        ...n
      };
      const r = this.commands.get(e);
      if (!(!(r == null ? void 0 : r.preview) || !this.isEnabled(e, n))) return r.preview({
        ...n,
        commandId: e
      });
    }
    async dispatch(e, n = {}) {
      var _a2;
      e = this.resolve(e), n = {
        ...this.defaults,
        ...n
      };
      const r = this.commands.get(e);
      if (!r) return {
        handled: false,
        message: `Unknown command: ${e}`
      };
      let i = n.args;
      if (r.args) try {
        i = Qv(e, r.args, n.args ?? {});
      } catch (v) {
        return {
          handled: false,
          message: v.message
        };
      }
      const a = {
        ...n,
        ...i ? {
          args: i
        } : {},
        commandId: e,
        now: n.now ?? Date.now()
      };
      if (!this.isEnabled(e, a)) return {
        handled: false,
        message: `Command disabled: ${e}`
      };
      if (n.source === "llm" && this.requiresApproval(r, a)) {
        const v = await this.propose(e, a);
        return {
          handled: true,
          message: `Command proposal queued for approval: ${v.id}`,
          data: v
        };
      }
      const c = await r.run(a), u = this.normalizeResult(c), f = u.undo ?? ((_a2 = r.undo) == null ? void 0 : _a2.call(r, a));
      f && this.undoStack.push(f);
      const h = {
        command: r,
        context: a,
        result: u
      };
      return this.emit(h), u;
    }
    async dispatchShortcut(e, n = {}) {
      const r = this.shortcuts.get(ml(e));
      return r ? this.dispatch(r, {
        ...n,
        source: n.source ?? "keyboard"
      }) : {
        handled: false,
        message: `No command bound to shortcut: ${e}`
      };
    }
    async undo(e = {}) {
      const n = this.undoStack.pop();
      return n ? (await n.run({
        ...e,
        source: e.source ?? "system"
      }), {
        handled: true,
        message: n.label ? `Undid ${n.label}` : "Undo complete"
      }) : {
        handled: false,
        message: "Nothing to undo"
      };
    }
    async propose(e, n = {}) {
      var _a2;
      e = this.resolve(e), n = {
        ...this.defaults,
        ...n
      };
      const r = this.commands.get(e);
      if (!r) throw new Error(`Unknown command: ${e}`);
      const i = {
        ...n,
        commandId: e,
        source: n.source ?? "llm",
        now: n.now ?? Date.now()
      };
      if (i.source === "llm" && ((_a2 = r.policy) == null ? void 0 : _a2.allowLLM) === false) throw new Error(`Command does not allow LLM proposals: ${e}`);
      const a = await this.preview(e, i), c = {
        id: ny(e),
        commandId: e,
        label: r.label,
        labelKey: r.labelKey,
        icon: r.icon,
        actor: i.actor,
        reason: i.reason,
        context: i,
        preview: a,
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
      for (const n of e) this.restoreProposal(n);
    }
    listProposals(e) {
      const n = [
        ...this.proposals.values()
      ];
      return e ? n.filter((r) => r.status === e) : n;
    }
    rejectProposal(e, n) {
      const r = this.proposals.get(e);
      return !r || r.status !== "pending" || (r.status = "rejected", r.decidedAt = Date.now(), r.result = {
        handled: true,
        message: n ?? "Proposal rejected"
      }), r;
    }
    async approveProposal(e, n = {}) {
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
        ...n,
        source: n.source ?? "button",
        approvedProposalId: r.id
      });
      return r.status = i.handled === false ? "approved" : "executed", r.result = i, i;
    }
    subscribe(e) {
      return this.listeners.add(e), () => this.listeners.delete(e);
    }
    registerShortcuts(e) {
      const n = Array.isArray(e.shortcut) ? e.shortcut : e.shortcut ? [
        e.shortcut
      ] : [];
      for (const r of n) this.shortcuts.set(ml(r), e.id);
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
      for (const n of this.listeners) n(e);
    }
    requiresApproval(e, n) {
      var _a2, _b2;
      if (n.approvedProposalId) return false;
      const r = (_a2 = e.policy) == null ? void 0 : _a2.requiresApproval;
      return typeof r == "boolean" ? r : typeof r == "function" ? r(n) : ((_b2 = e.policy) == null ? void 0 : _b2.risk) !== "safe";
    }
  }
  function ml(t) {
    return t === " " ? "space" : t === "+" ? "plus" : t.split("+").map((e) => e.trim()).filter(Boolean).map((e) => {
      const n = e.toLowerCase();
      return n === "cmd" || n === "command" ? "meta" : n === "ctrl" ? "control" : n === "esc" ? "escape" : n === "space" ? "space" : n === "plus" ? "plus" : e.length === 1 ? e : n;
    }).sort((e, n) => tu(e) - tu(n) || e.localeCompare(n)).join("+");
  }
  function ty(t) {
    return {
      ...t,
      labelKey: t.labelKey ?? Ea(t.id, "label"),
      descriptionKey: t.descriptionKey ?? (t.description ? Ea(t.id, "description") : void 0),
      groupKey: t.groupKey ?? (t.group ? Ea(t.id, "group") : void 0)
    };
  }
  function eu(t) {
    const e = [];
    return t.altKey && e.push("alt"), t.ctrlKey && e.push("control"), t.metaKey && e.push("meta"), t.shiftKey && e.push("shift"), t.key === " " ? e.push("space") : t.key === "+" ? e.push("plus") : e.push(t.key.length === 1 ? t.key : t.key.toLowerCase()), ml(e.join("+"));
  }
  function tu(t) {
    switch (t) {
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
  function ny(t) {
    const e = Math.random().toString(36).slice(2, 8);
    return `${t}:${Date.now().toString(36)}:${e}`;
  }
  function ry(t, e, n = {}) {
    return {
      stream: t,
      timebase: e,
      devices: n,
      events: []
    };
  }
  const iy = /* @__PURE__ */ new Map();
  function $o(t) {
    return iy.set(t.name, t), t;
  }
  $o({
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
  $o({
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
  $o({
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
  const bd = "command";
  $o({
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
  function sy(t, e) {
    return t.subscribe(({ command: n, context: r, result: i }) => {
      r.source === "replay" || (i == null ? void 0 : i.handled) === false || e(bd, "do", n.id, JSON.stringify(r.args ?? {}), String(r.source ?? ""), String(r.actor ?? ""));
    });
  }
  class oy {
    constructor(e = () => 0, n = 1, r = 1e4) {
      __publicField(this, "now");
      __publicField(this, "timebase");
      __publicField(this, "limit");
      __publicField(this, "events", []);
      __publicField(this, "stop", null);
      this.now = e, this.timebase = n, this.limit = r;
    }
    attach(e) {
      var _a2;
      return (_a2 = this.stop) == null ? void 0 : _a2.call(this), this.stop = sy(e, (n, r, ...i) => {
        this.events.push([
          this.now(),
          n,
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
      const n = ry(e, this.timebase, {
        [bd]: {
          dialect: "command"
        }
      });
      return n.events = [
        ...this.events
      ], n;
    }
  }
  const Bt = new ey();
  let wd = () => 0;
  function ay(t) {
    wd = t;
  }
  const ly = new oy(() => wd(), 1).attach(Bt), ws = [
    {
      id: "auto-budget",
      normal: true,
      label: "Auto Budget",
      about: "The city sets its own funding each year",
      get: (t) => t.autoBudget,
      set: (t, e) => t.setAutoBudget(e)
    },
    {
      id: "auto-bulldoze",
      normal: true,
      label: "Auto Bulldoze",
      about: "Building clears trees and rubble in the way",
      get: (t) => t.autoBulldoze,
      set: (t, e) => t.setAutoBulldoze(e)
    },
    {
      id: "auto-goto",
      normal: false,
      label: "Auto Goto",
      about: "The map slides to where something happens",
      get: (t) => t.autoGoto,
      set: (t, e) => t.setAutoGoto(e)
    },
    {
      id: "disasters",
      normal: true,
      label: "Disasters",
      about: "Disasters happen on their own",
      get: (t) => t.enableDisasters,
      set: (t, e) => t.setEnableDisasters(e)
    },
    {
      id: "sound",
      normal: false,
      label: "City Sounds",
      about: "The city makes its own sounds: sirens, horns, explosions",
      get: (t) => t.enableSound,
      set: (t, e) => t.setEnableSound(e)
    },
    {
      id: "animation",
      normal: true,
      label: "Animation",
      about: "Tiles animate: traffic, smoke, water",
      get: (t) => t.doAnimation,
      set: (t, e) => t.setDoAnimation(e)
    },
    {
      id: "messages",
      normal: true,
      label: "Messages",
      about: "The city tells you what it needs",
      get: (t) => t.doMessages,
      set: (t, e) => t.setDoMessages(e)
    },
    {
      id: "notices",
      normal: true,
      label: "Notices",
      about: "Important events are announced",
      get: (t) => t.doNotices,
      set: (t, e) => t.setDoNotices(e)
    }
  ], kd = Object.fromEntries(ws.map((t) => [
    t.id,
    t
  ])), _d = 1023, cy = 816, uy = 0, dy = 2, fy = 20, hy = 48, nu = 4096, ru = 8192, py = 42;
  function my(t, e, n) {
    const r = Math.floor(e.length / n), i = (y) => y === uy || (y & (nu | ru)) === (nu | ru), a = (y, m) => {
      if (y < 0 || m < 0 || y >= r || m >= n) return false;
      const k = e[y * n + m] & _d;
      return k >= dy && k <= fy;
    }, c = [], u = [];
    for (let y = 0; y < r; y++) for (let m = 0; m < n; m++) i(e[y * n + m]) && (u.push([
      y,
      m
    ]), (a(y - 1, m) || a(y + 1, m) || a(y, m - 1) || a(y, m + 1)) && c.push([
      y,
      m
    ]));
    const f = c.length ? c : u;
    if (!f.length) return {
      ok: false,
      why: "There is nowhere here that can flood"
    };
    const [h, v] = f[Math.floor(Math.random() * f.length)];
    return t.setTile(h, v, hy), t.floodCount = 30, t.sendMessage(py, h, v, true, true), {
      ok: true
    };
  }
  const gy = 5, vy = 6, iu = (t, e) => {
    try {
      return (t.getActiveSprites() ?? []).some((n) => n.type === e && n.frame !== 0);
    } catch {
      return false;
    }
  }, su = (t) => {
    if (!t) return 0;
    let e = 0;
    for (let n = 0; n < t.length; n++) e = e * 31 + t[n] | 0;
    return e;
  };
  function ou(t, e, n, r) {
    if (!t) return n(), {
      ok: true
    };
    const i = su(t);
    for (let a = 0; a < e; a++) if (n(), su(t) !== i) return {
      ok: true
    };
    return {
      ok: false,
      why: r
    };
  }
  const Ys = {
    ok: true
  }, gl = [
    {
      id: "monster",
      label: "Monster",
      make: (t) => iu(t, gy) ? {
        ok: false,
        busy: true,
        why: "The monster is still about"
      } : (t.makeMonster(), Ys)
    },
    {
      id: "fire",
      label: "Fire",
      make: (t, e) => ou(e, 40, () => t.makeFire(), "Nothing here will burn")
    },
    {
      id: "flood",
      label: "Flood",
      make: (t, e, n) => {
        const r = ou(e, 20, () => t.makeFlood(), "");
        return r.ok || !e ? r : my(t, e, n);
      }
    },
    {
      id: "meltdown",
      label: "Meltdown",
      make: (t, e) => e && !e.some((n) => (n & _d) === cy) ? {
        ok: false,
        why: "There is no nuclear power plant to melt down"
      } : (t.makeMeltdown(), Ys)
    },
    {
      id: "tornado",
      label: "Tornado",
      make: (t) => iu(t, vy) ? {
        ok: false,
        busy: true,
        why: "The tornado is still about"
      } : (t.makeTornado(), Ys)
    },
    {
      id: "earthquake",
      label: "Earthquake",
      make: (t) => (t.makeEarthquake(), Ys)
    }
  ], Eo = [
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
  function Fr(t, e = false) {
    if (typeof t.syncViewportScreenScale == "function") {
      t.syncViewportScreenScale(e);
      return;
    }
    const n = t.canvas;
    if (!n) return;
    const r = n.getBoundingClientRect(), i = r.width > 0 ? r.width : n.clientWidth, a = r.height > 0 ? r.height : n.clientHeight;
    if (i <= 0 || a <= 0) return;
    const c = n.width / i;
    if (typeof t.setScreenSize == "function" && t.setScreenSize.length >= 3) {
      t.setScreenSize(i, a, c, e);
      return;
    }
    const u = t.viewport.zoom;
    if (u <= 0 || c <= 0) return;
    const f = t.atlasTileWidth * 4 * t.zoom / c;
    t.viewport.setScreenSize(i, a), t.viewport.configure({
      tileWidth: 1,
      tileHeight: 1,
      screenZoomFactor: f / u
    });
  }
  function _i(t) {
    if (typeof t.cssPixelsPerTile == "function") return t.cssPixelsPerTile();
    const e = t.canvas;
    if (!e) return 0;
    const n = e.getBoundingClientRect(), r = n.width > 0 ? n.width : e.clientWidth;
    return r <= 0 ? 0 : t.atlasTileWidth * 4 * t.zoom / (e.width / r);
  }
  function yy(t, e, n) {
    if (typeof t.panToKeepWorldAtScreen == "function") {
      t.panToKeepWorldAtScreen(e, n);
      return;
    }
    t.viewport.panToKeepWorldAtScreen(e, n);
  }
  const Ao = 3, by = 9, Sd = 2e3, xd = (t) => t >= Sd ? Math.min(10, t / 600) : Math.max(0.4, Math.min(1.5, t / 600)), Td = 10, wy = 4, ky = 2;
  let Ed = Td;
  function _y(t) {
    Ed = Math.max(3, Math.min(30, t));
  }
  const Ad = (t) => t >= Sd ? Ed : Ao, au = (t) => {
    const e = Math.max(0, Math.min(1, t));
    return e * e * e * (e * (e * 6 - 15) + 10);
  };
  function rs(t, e = Ao) {
    if (t < 0 || t >= e) return 0;
    if (e <= Ao) return Math.sin(Math.PI * t / e);
    const n = Math.min(wy, e * 0.4), r = Math.min(ky, e * 0.25);
    return Math.min(au(t / n) ** 2, au((e - t) / r));
  }
  function Pd(t, e, n = 0, r = Ao) {
    if (t < 0 || t >= r) return null;
    const i = by * e * rs(t, r), a = 1 + 0.25 * Math.sin(n * 2.399), c = n * 1.618, u = 0.6 * Math.sin(2 * Math.PI * 13 * a * t + c) + 0.4 * Math.sin(2 * Math.PI * 21 * t + 1.3 + 2 * c), f = 0.6 * Math.sin(2 * Math.PI * 11 * a * t + 0.7 + 3 * c) + 0.4 * Math.sin(2 * Math.PI * 17 * t + 2.1 + c);
    return [
      i * u,
      i * f
    ];
  }
  function Jl(t, e, n = performance.now(), r = 0) {
    const i = xd(e), a = Ad(e);
    let c = 0;
    const u = () => {
      const f = Pd((performance.now() - n) / 1e3, i, r, a);
      if (!f) {
        t.style.transform = "", c = 0;
        return;
      }
      t.style.transform = `translate(${f[0].toFixed(2)}px, ${f[1].toFixed(2)}px)`, c = requestAnimationFrame(u);
    };
    return c = requestAnimationFrame(u), () => {
      cancelAnimationFrame(c), t.style.transform = "";
    };
  }
  function Sy(t, e, n) {
    const r = [
      ...t.querySelectorAll("[data-shake]")
    ].map((i, a) => Jl(i, e, n, a + 1));
    return () => r.forEach((i) => i());
  }
  const Md = [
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
  ], Es = [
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
  ], Ti = 128, cs = 960, Cd = 10, mt = {
    melting: false,
    rule: "melt",
    flow: -7,
    edges: "wrap",
    steps: 1,
    offset: 0,
    quakeEnergy: 10,
    quakeSeconds: Td,
    quaking: false
  }, vl = /* @__PURE__ */ new Set();
  function xy(t) {
    return vl.add(t), t({
      ...mt
    }), () => void vl.delete(t);
  }
  const On = () => vl.forEach((t) => t({
    ...mt
  }));
  function Ty(t, e) {
    var _a2;
    const n = t == null ? void 0 : t.micropolis;
    n && (mt.melting = n.heatSteps > 0, mt.rule = n.heatRule === 1 ? "eco" : "melt", mt.flow = n.heatFlow, mt.edges = ((_a2 = Es.find((r) => r.wrap === n.heatWrap)) == null ? void 0 : _a2.id) ?? "wrap", n.heatSteps > 0 && (mt.steps = n.heatSteps), On());
  }
  const Wo = (t, e, n) => Math.max(e, Math.min(n, Math.round(t)));
  function Ey(t, e) {
    mt.flow = Wo(e, -Ti, Ti), t.micropolis.heatFlow = mt.flow, On();
  }
  function Ay(t, e) {
    mt.edges = e, t.micropolis.heatWrap = Es.find((n) => n.id === e).wrap, On();
  }
  function Py(t, e) {
    mt.steps = Wo(e, 1, Cd), mt.melting && (t.micropolis.heatSteps = mt.steps), On();
  }
  function My(t, e, n) {
    mt.offset = (Math.round(n) % cs + cs) % cs, mt.melting && e && Rd(t, e, mt.offset), On();
  }
  function Rd(t, e, n) {
    e.tileRotate && t.rotateMapTiles(e.tileRotate), e.tileRotate = n, us = n ? e : null, n && t.rotateMapTiles(-n), t.render();
  }
  let us = null;
  function Cy(t) {
    us && (us.tileRotate = 0), us = null;
    const e = t == null ? void 0 : t.micropolis;
    e && (e.heatSteps = 0), mt.melting && (mt.melting = false, On());
  }
  function Ry(t, e, n) {
    const r = t.micropolis;
    mt.rule = e, !mt.melting && n && Rd(t, n, mt.offset), r.heatRule = e === "eco" ? 1 : 0, r.heatFlow = mt.flow, r.heatWrap = Es.find((i) => i.id === mt.edges).wrap, r.heatSteps = mt.steps, mt.melting = true, t.render(), On();
  }
  function Iy(t, e) {
    const n = t.micropolis;
    (e == null ? void 0 : e.tileRotate) && (t.rotateMapTiles(e.tileRotate), e.tileRotate = 0), us = null, n.heatSteps = 0, mt.melting = false, t.render(), On();
  }
  const Ly = [
    1e4,
    1e5,
    1e6
  ], Oy = 2e9;
  function Id(t, e) {
    const n = t.micropolis, r = Math.max(0, Math.min(Oy, Number(n.totalFunds) + Math.round(e)));
    return n.setFunds(r), t.render(), r;
  }
  const Fy = 1e4;
  function Ny(t, e = Math.random) {
    const n = Id(t, Fy), r = e() < 0.25;
    return r && t.micropolis.makeEarthquake(), {
      funds: n,
      quake: r
    };
  }
  const ds = /* @__PURE__ */ new Set(), yl = /* @__PURE__ */ new Set();
  function Dy(t) {
    return yl.add(t), () => void yl.delete(t);
  }
  function Uy(t) {
    return ds.add(t), () => void ds.delete(t);
  }
  function By(t) {
    mt.quakeEnergy = Wo(t, 1, 10), On();
  }
  function $y(t) {
    mt.quakeSeconds = Wo(t, 3, 30), On();
  }
  let Zr = null;
  function Wy() {
    Zr == null ? void 0 : Zr();
  }
  const zy = (t) => 2e3 + 400 * t, lu = 1023, cu = 20, Hy = 44, qy = 56, Vy = 2048, Yy = 4096;
  function jy(t, e = Math.random, n = setInterval, r = clearInterval, i = () => Date.now()) {
    const a = t.micropolis, c = t.mapData, u = mt.quakeSeconds, f = 0.3 + 0.7 * (mt.quakeEnergy - 1) / 9;
    if (_y(u), mt.quaking = true, On(), a.makeEarthquake(), ds.forEach((T) => T(zy(mt.quakeEnergy))), !c) {
      const T = setTimeout(() => {
        Zr = null, mt.quaking = false, On();
      }, u * 1e3);
      return Zr = () => {
        clearTimeout(T), Zr = null, mt.quaking = false, ds.forEach((U) => U(0)), On();
      }, 0;
    }
    const h = [];
    for (let T = 0; T < c.length; T++) (c[T] & lu) > cu && h.push(T);
    for (let T = h.length - 1; T > 0; T--) {
      const U = Math.floor(e() * (T + 1));
      [h[T], h[U]] = [
        h[U],
        h[T]
      ];
    }
    const v = 0.05, y = Array.from({
      length: Math.ceil(u / v)
    }, (T, U) => rs(U * v, u)).reduce((T, U) => T + U, 0), m = (T) => {
      let U = 0;
      for (let S = 0; S * v < Math.min(T, u); S++) U += rs(S * v, u);
      return f * (T >= u ? 1 : U / y);
    }, k = i();
    let E = 0, b = -1, M;
    return Zr = () => {
      r(M), Zr = null, mt.quaking = false, ds.forEach((T) => T(0)), On();
    }, M = n(() => {
      const T = (i() - k) / 1e3;
      if (T - b >= 0.8 && T < u) {
        b = T;
        const S = rs(T, u);
        yl.forEach((I) => I(S));
      }
      const U = Math.floor(h.length * m(T));
      for (; E < U; E++) {
        const S = h[E];
        if ((c[S] & lu) <= cu) continue;
        const I = e() < 0.15 + 0.3 * rs(T, u);
        c[S] = I ? qy + Math.floor(e() * 8) | Vy : Hy + Math.floor(e() * 4) | Yy;
      }
      t.syncMapViews(), t.render(), T >= u && (r(M), Zr = null, mt.quaking = false, On());
    }, 100), Math.floor(h.length * f);
  }
  let Aa = false;
  function Gy() {
    if (!Aa) {
      if (Bt.get("sim.toggle-pause")) {
        Aa = true;
        return;
      }
      Bt.registerAll(Xy()), Aa = true;
    }
  }
  function Xy() {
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
            oneOf: Yl.filter((t) => !t.disabled).map((t) => t.id)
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
        enabled: pn,
        run: (t) => {
          const e = t.simulator.micropolis, n = t.simulator.micropolisengine, r = t.args, i = e.getTile(r.x, r.y) & 1023, a = n.WORLD_W, c = n.WORLD_H, u = ng(r.tool, r.x, r.y, (y, m) => y < 0 || m < 0 || y >= a || m >= c ? null : e.getTile(y, m) & 1023), f = e.doTool(eg(n, r.tool), r.x, r.y);
          t.simulator.render();
          const h = sg(n, f, r.tool, i, u);
          return {
            handled: f.value === n.ToolResult.TOOLRESULT_OK.value,
            ...h ? {
              message: h
            } : {},
            data: {
              result: f.value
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
        enabled: Pa,
        preview: ({ simulator: t }) => ({
          label: (t == null ? void 0 : t.paused) ? "Resume simulation" : "Pause simulation"
        }),
        run: ({ simulator: t }) => {
          t && t.setPaused(!t.paused);
        }
      },
      ...lr.map((t) => ({
        id: `sim.speed.${t.id}`,
        label: t.label,
        description: `Run the city at ${t.label}: about ${Math.round(Zu(t))} steps a second`,
        group: "Speed",
        icon: "speed",
        context: [
          "simulator",
          "keyboard",
          "pie-menu",
          "chat",
          "llm"
        ],
        shortcut: t.key,
        policy: {
          risk: "safe",
          allowLLM: true
        },
        enabled: Pa,
        run: ({ simulator: e }) => {
          e && (e.setSpeed(t), e.setPaused(false));
        }
      })),
      ...gl.map((t) => ({
        id: `disaster.${t.id}`,
        label: t.label,
        description: `Make a ${t.label.toLowerCase()} happen now`,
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
        enabled: pn,
        run: ({ simulator: e }) => {
          var _a2;
          if (!(e == null ? void 0 : e.micropolis)) return;
          e.syncMapViews();
          const n = t.make(e.micropolis, e.mapData, ((_a2 = e.micropolisengine) == null ? void 0 : _a2.WORLD_H) ?? 100);
          return n.ok ? {
            handled: true
          } : {
            handled: false,
            message: n.why,
            data: {
              busy: !!n.busy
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
            oneOf: ws.map((t) => t.id)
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
        enabled: pn,
        run: (t) => {
          var _a2;
          const e = (_a2 = t.simulator) == null ? void 0 : _a2.micropolis, n = t.args, r = kd[n.option];
          if (!e || !r) return {
            handled: false,
            message: `No option ${n.option}`
          };
          r.set(e, n.on);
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
            oneOf: Eo.map((t) => t.label.toLowerCase())
          }
        ],
        policy: {
          risk: "reversible",
          allowLLM: true
        },
        enabled: pn,
        run: (t) => {
          var _a2;
          const e = (_a2 = t.simulator) == null ? void 0 : _a2.micropolis, n = t.args, r = Eo.find((i) => i.label.toLowerCase() === n.level);
          if (!e || !r) return {
            handled: false,
            message: `No level ${n.level}`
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
        enabled: pn,
        preview: () => ({
          label: "Generate a new random terrain and city",
          message: "This changes the current city. Wire through undo/checkpoints before exposing broadly."
        }),
        run: ({ simulator: t }) => {
          (t == null ? void 0 : t.micropolis) && (t.micropolis.generateSomeRandomCity(), t.render());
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
        enabled: pr,
        run: ({ simulator: t }) => {
          t && t.setTileSet((t.tileSet + 1) % ar.length);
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
        enabled: pr,
        run: ({ simulator: t }) => {
          t && t.setTileSet((t.tileSet + ar.length - 1) % ar.length);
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
            oneOf: ar.map((t) => t.id)
          }
        ],
        policy: {
          risk: "safe",
          allowLLM: true
        },
        enabled: Pa,
        run: (t) => {
          const e = ar.findIndex((n) => n.id === t.args.set);
          if (!t.simulator || e < 0) return {
            handled: false,
            message: "No such tile set"
          };
          t.simulator.setTileSet(e);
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
        enabled: pr,
        run: ({ simulator: t, tileRenderer: e, tileLayersLength: n }) => {
          !t || !e || !n || (e.tileLayer = (e.tileLayer + 1) % n, t.render());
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
        enabled: pr,
        run: ({ simulator: t, tileRenderer: e, tileLayersLength: n }) => {
          !t || !e || !n || (e.tileLayer = (e.tileLayer + n - 1) % n, t.render());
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
            oneOf: Md.map((t) => t.id)
          }
        ],
        policy: {
          risk: "destructive",
          allowLLM: true,
          requiresApproval: true
        },
        enabled: pn,
        run: (t) => Ry(t.simulator, t.args.rule, t.tileRenderer)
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
        enabled: pn,
        run: (t) => Iy(t.simulator, t.tileRenderer)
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
        enabled: pn,
        run: (t) => My(t.simulator, t.tileRenderer, t.args.offset)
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
        enabled: pn,
        run: (t) => ({
          handled: true,
          message: `Funds: $${Id(t.simulator, t.args.amount).toLocaleString()}`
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
        enabled: pn,
        run: (t) => {
          const e = Ny(t.simulator);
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
        enabled: pn,
        run: ({ simulator: t }) => {
          var _a2;
          const e = t.micropolis, n = ((_a2 = t.micropolisengine) == null ? void 0 : _a2.WORLD_H) ?? 100, r = gl.map((i) => [
            i.label,
            i.make(e, t.mapData, n)
          ]).filter(([, i]) => !i.ok).map(([i, a]) => `${i}: ${a.why || "not now"}`);
          return t.render(), {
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
        enabled: pn,
        run: (t) => ({
          handled: true,
          message: `${jy(t.simulator).toLocaleString()} tiles going`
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
        enabled: pn,
        run: () => (Wy(), {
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
        enabled: pn,
        run: (t) => By(t.args.energy)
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
        enabled: pn,
        run: (t) => $y(t.args.seconds)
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
        enabled: pn,
        run: (t) => Ey(t.simulator, t.args.flow)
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
            oneOf: Es.map((t) => t.id)
          }
        ],
        policy: {
          risk: "reversible",
          allowLLM: true
        },
        enabled: pn,
        run: (t) => Ay(t.simulator, t.args.edges)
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
        enabled: pn,
        run: (t) => Py(t.simulator, t.args.steps)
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
        enabled: pr,
        run: (t) => js(t, -1, 0)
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
        enabled: pr,
        run: (t) => js(t, 1, 0)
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
        enabled: pr,
        run: (t) => js(t, 0, -1)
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
        enabled: pr,
        run: (t) => js(t, 0, 1)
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
        enabled: pr,
        run: (t) => du(t, uu(t, 1.025))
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
        enabled: pr,
        run: (t) => du(t, uu(t, 0.975))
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
        enabled: pn,
        run: ({ simulator: t }) => {
          const e = t == null ? void 0 : t.micropolis;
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
        enabled: pn,
        run: ({ simulator: t }) => {
          const e = t == null ? void 0 : t.micropolis;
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
        preview: ({ args: t }) => ({
          label: "Record a diagnostic marker",
          message: typeof (t == null ? void 0 : t.message) == "string" ? t.message : void 0
        }),
        run: ({ args: t }) => ({
          handled: true,
          message: typeof (t == null ? void 0 : t.message) == "string" ? t.message : "Recorded diagnostic marker",
          data: t
        })
      }
    ];
  }
  function Pa(t) {
    return !!t.simulator;
  }
  function pn(t) {
    var _a2;
    return !!((_a2 = t.simulator) == null ? void 0 : _a2.micropolis);
  }
  function pr(t) {
    return !!t.simulator && !!t.tileRenderer;
  }
  function js(t, e, n) {
    var _a2;
    const { simulator: r, tileRenderer: i } = t;
    if (!r || !i) return;
    Fr(i, false);
    const a = _i(i);
    if (a <= 0) return;
    const c = 48 * Number(((_a2 = t.args) == null ? void 0 : _a2.scale) ?? 1);
    i.panBy(e * c / a, n * c / a), r.render();
  }
  function uu(t, e) {
    var _a2;
    const n = Number((_a2 = t.args) == null ? void 0 : _a2.factor);
    return Number.isFinite(n) && n > 0.5 && n < 2 ? n : e;
  }
  function du(t, e) {
    const { simulator: n, tileRenderer: r } = t;
    !n || !r || (r.zoomBy(e), n.render());
  }
  let Gs = X("road"), bi = X(null), Ma = X(null), Ca = X(0), Ji = X(0);
  const Lt = {
    get activeToolId() {
      return o(Gs);
    },
    get toolRevision() {
      return o(Ca);
    },
    setActiveTool(t) {
      var _a2;
      ((_a2 = Ts[t]) == null ? void 0 : _a2.disabled) || o(Gs) !== t && (o(Gs) === "query" && J.clearZoneStatus(), R(Gs, t, true), R(Ma, null), R(Ca, o(Ca) + 1), mg(t));
    },
    get hoverTile() {
      return o(bi);
    },
    get hoverRevision() {
      return o(Ji);
    },
    setHoverTile(t) {
      var _a2, _b2;
      if (t === null) {
        o(bi) !== null && (R(bi, null), R(Ji, o(Ji) + 1));
        return;
      }
      const e = Math.floor(t[0]), n = Math.floor(t[1]);
      ((_a2 = o(bi)) == null ? void 0 : _a2[0]) === e && ((_b2 = o(bi)) == null ? void 0 : _b2[1]) === n || (R(bi, [
        e,
        n
      ], true), R(Ji, o(Ji) + 1));
    },
    get lastToolFeedback() {
      return o(Ma);
    },
    setLastToolFeedback(t) {
      R(Ma, t, true);
    }
  }, Ld = "" + new URL("../assets/all.BfktESpU.png", import.meta.url).href;
  var Ky = re('<canvas class="tileview-canvas svelte-1ogsnyu" tabindex="0"></canvas>');
  function Jy(t, e) {
    _t(e, true);
    const n = {
      ...Uo
    }, r = [
      {
        url: Ld,
        tileCount: 960,
        tilesPerSet: 960,
        rowsPerSet: 32
      }
    ], i = 16, a = 16;
    let c = null, u = null, f = null, h = null, v = false, y = false, m = X(false), k = X(null), E = null, b = false, M = false, L = X(false), T = true, U = 0, S = null, I = false, O = null;
    function H(F, be) {
      if (!I || !O) return [
        F,
        be
      ];
      const Ye = F - O[0], ut = be - O[1];
      return Math.abs(Ye) >= Math.abs(ut) ? [
        F,
        O[1]
      ] : [
        O[0],
        be
      ];
    }
    function W(F) {
      if (!I || !ee) return F;
      const be = F[0] - ee[0], Ye = F[1] - ee[1];
      return Math.abs(be) >= Math.abs(Ye) ? [
        F[0],
        ee[1]
      ] : [
        ee[0],
        F[1]
      ];
    }
    let me = X(false), ve = [
      0,
      0
    ], Se = [
      0,
      0
    ], ee = [
      0,
      0
    ], fe = false, Ae = false, he = false, Le = false, oe = false, ge = false, we = 0.05, Pe = null, pe = 1e3 / 60, z = [], Z = null, ye = 0;
    const ke = {};
    let q = null, Oe = null, He = "";
    function je(F) {
      if (!c) return [
        0,
        0
      ];
      const be = c.getBoundingClientRect();
      return [
        F.clientX - be.left,
        F.clientY - be.top
      ];
    }
    function K(F) {
      !h || !o(m) || !E || (Fr(h, false), ve = je(F), I = F.ctrlKey, F.shiftKey !== o(me) && R(me, F.shiftKey, true), yy(h, E, W(ve)), gt(), _e(), Ie());
    }
    let D = 0, te = 0;
    function ie() {
      if (!c) return {
        vx: 0,
        vy: 0
      };
      const F = c.getBoundingClientRect();
      return qm(ve[0], ve[1], F.width, F.height);
    }
    function Ie() {
      if (D || !(b || o(m)) || !h) return;
      const F = ie();
      !F.vx && !F.vy || (te = performance.now(), D = requestAnimationFrame(Ce));
    }
    function Ce(F) {
      if (D = 0, !(b || o(m)) || !h) return;
      const be = ie();
      if (I && o(m) && ee && (Math.abs(ve[0] - ee[0]) >= Math.abs(ve[1] - ee[1]) ? be.vy = 0 : be.vx = 0), !be.vx && !be.vy) return;
      const Ye = Math.min(0.05, Math.max(0, (F - te) / 1e3));
      te = F, Fr(h, false);
      const ut = _i(h);
      if (ut > 0) {
        const Tt = o(m) ? -1 : 1;
        h.panBy(Tt * be.vx * Ye / ut, Tt * be.vy * Ye / ut), o(m) ? E = h.viewport.screenToWorldTile(ve) : (Se = Qt(), Lt.setHoverTile(Se), br(Se[0], Se[1])), gt(), _e();
      }
      D = requestAnimationFrame(Ce);
    }
    function st(F) {
      o(m) && (F && o(k) !== null && F.button !== o(k) || (R(m, false), R(k, null), E = null, window.removeEventListener("mousemove", K), window.removeEventListener("mouseup", st), _e()));
    }
    function G() {
      window.addEventListener("mousemove", K), window.addEventListener("mouseup", st);
    }
    function ae() {
      return {
        source: "keyboard",
        simulator: q,
        tileRenderer: h,
        tileLayersLength: r.length,
        args: {}
      };
    }
    function Y() {
      return fe || Ae || he || Le;
    }
    function qe(F) {
      const be = {};
      return fe && ke.left != null && (be.left = F - ke.left), Ae && ke.right != null && (be.right = F - ke.right), he && ke.up != null && (be.up = F - ke.up), Le && ke.down != null && (be.down = F - ke.down), be;
    }
    function De(F, be = performance.now()) {
      if (!h || !q || F <= 0) return false;
      const Ye = qe(be);
      if (Object.keys(Ye).length === 0) return false;
      Fr(h, false);
      const ut = _i(h);
      if (ut <= 0) return false;
      const { screenDx: Tt, screenDy: ze } = Wm(Ye, F, n);
      return Tt === 0 && ze === 0 ? false : (h.panBy(Tt / ut, ze / ut), gt(), _e(), true);
    }
    function $e(F) {
      if (!Y() || !h || !q) {
        Z = null, ye = 0;
        return;
      }
      Z = requestAnimationFrame($e);
      const be = ye;
      ye = F, !(be <= 0) && De(Math.min((F - be) / 1e3, 0.05), F);
    }
    function ot() {
      typeof window > "u" || Z === null && (ye = 0, Z = requestAnimationFrame($e));
    }
    function Ze() {
      Z !== null && typeof window < "u" && (cancelAnimationFrame(Z), Z = null), ye = 0;
    }
    function j(F) {
      sn();
      const be = performance.now();
      ke[F] = be, De(1 / 60, be), ot();
    }
    function xe(F) {
      delete ke[F], Y() || Ze();
    }
    function We(F) {
      z.indexOf(F) < 0 && z.push(F), Pe === null && (Pe = setInterval(ct, pe));
    }
    function Ve(F) {
      F === null ? z = [] : z.indexOf(F) >= 0 && z.splice(z.indexOf(F), 1), z.length === 0 && Pe !== null && (clearInterval(Pe), Pe = null);
    }
    function ct() {
      if (!h || !q) return;
      const F = ae();
      oe && Bt.dispatch("view.zoom-in", F), ge && Bt.dispatch("view.zoom-out", F);
    }
    function gt() {
      const F = h == null ? void 0 : h.viewport;
      if (!F) return;
      const be = `${F.panX},${F.panY},${F.zoom},${F.screenWidth},${F.screenHeight},${F.screenZoomFactor}`;
      if (be === He) return;
      He = be;
      const Ye = h ? _i(h) : 0;
      Ye > 0 && J.setMapView(F.panX, F.panY, F.screenWidth / Ye, F.screenHeight / Ye), J.bumpMapCameraRevision();
    }
    Gy(), ft(() => {
      J.mapRevision, y && h && _e();
    });
    async function Me(F) {
      console.log("TileView.svelte: initialize:", "micropolisSimulator:", F), q = F;
      const be = F;
      if (ay(() => be.ticks), !q || !c) return;
      if (v && h) {
        console.log("TileView.svelte: initialize skipped (already initialized)"), Yn();
        return;
      }
      if (c == null) {
        console.log("TileView.svelte: initialize: canvasGL is null!");
        return;
      }
      const Ye = new URLSearchParams(location.search).get("renderer"), ut = Ye ? [
        Ye,
        "canvas"
      ] : [
        "webgpu",
        "canvas"
      ], Tt = new URLSearchParams(location.search), ze = (_n, Rn) => {
        if (!Tt.has(_n)) return Rn;
        const Je = Tt.get(_n);
        return Je !== "0" && Je !== "off" && Je !== "false";
      }, Tn = ze("pointer", true), ht = ze("ghost", false);
      T = ze("ants", true);
      const Zt = od(c, {
        prefer: ut
      });
      if (Zt == null) {
        console.log("TileView.svelte: initialize: no supported renderer backend!");
        return;
      }
      f = Zt.backend, u = Zt.webglContext, console.log(`TileView.svelte: using ${f} tile renderer`);
      const Et = q.micropolisengine;
      if (!Et) return;
      const en = Zt.renderer;
      if (await en.initialize(c, Zt.context, q.mapData, q.mopData, Et.WORLD_W, Et.WORLD_H, i, a, r), h = en, en.zoomMin = 1 / 64, R(L, Tn && en instanceof Or, true), Bt.setDefaultContext({
        simulator: q,
        tileRenderer: en
      }), en instanceof Or) {
        en.onNeedsRender = () => _e();
        const _n = (Rn) => {
          console.warn(`TileView.svelte: WebGPU failed, showing the system pointer: ${Rn}`), R(L, false), _e();
        };
        if (en.onFailure = _n, en.failure !== null && _n(en.failure), ht) {
          const Rn = Math.floor(Et.WORLD_W / 2), Je = Math.floor(Et.WORLD_H / 2);
          Xt = [
            {
              tileX: Rn + 3,
              tileY: Je - 1,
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
      }
      if (y = true, h.panTo(Et.WORLD_W * 0.5, Et.WORLD_H * 0.5), h.zoomTo(1), h.tileLayer = 0, q.setTileSet(tm()), J.registerEarthquake((_n) => Wt(_n)), J.registerMapCamera({
        get: dn,
        set: on
      }), J.registerMapPan((_n, Rn, Je) => {
        Je ? yn(_n, Rn) : (sn(), h == null ? void 0 : h.panTo(_n, Rn), _e());
      }), typeof window < "u" && c.addEventListener("wheel", Jt, {
        passive: false
      }), v = true, Yn(), g(), typeof document < "u") {
        const _n = () => {
          const Rn = document.hidden;
          q && q.setPaused(Rn), Rn || requestAnimationFrame(() => {
            Yn(), _e();
          });
        };
        document.addEventListener("visibilitychange", _n);
      }
      const fr = c == null ? void 0 : c.parentElement;
      fr && typeof ResizeObserver < "u" ? (Oe = new ResizeObserver((_n) => {
        requestAnimationFrame(Yn);
      }), Oe.observe(fr), console.log("TileView.svelte: ResizeObserver attached to parent."), requestAnimationFrame(Yn)) : (console.warn("TileView.svelte: ResizeObserver not supported or parentElement not found. Falling back to window resize."), typeof window < "u" && window.addEventListener("resize", fn), requestAnimationFrame(Yn));
    }
    function _e() {
      if (!(!y || !h || !q) && q.syncMapViews()) {
        h.mapData = q.mapData, h.mopData = q.mopData, h instanceof Or && Vt(h);
        try {
          const F = bn();
          F && (h.panX += F[0], h.panY += F[1]), h.render(), F && (h.panX -= F[0], h.panY -= F[1]), gt(), h instanceof Or && h.animating() && !U && (U = requestAnimationFrame(() => {
            U = 0, _e();
          }));
        } catch (F) {
          console.warn("TileView.svelte: render failed:", F);
        }
      }
    }
    let rt = 0, jt = 0, yt = 0, Gt = 0;
    function Wt(F = 600) {
      if (F <= 0) {
        rt = 0;
        return;
      }
      rt = performance.now(), jt = xd(F), yt = Ad(F), Gt || (Gt = requestAnimationFrame(qt));
    }
    function qt() {
      Gt = 0, h && Lt.hoverTile !== null && !o(m) && (Se = Qt(), Lt.setHoverTile(Se), b && br(Se[0], Se[1])), _e(), performance.now() - rt < yt * 1e3 && (Gt = requestAnimationFrame(qt));
    }
    let Qe = 0;
    function sn() {
      Qe && cancelAnimationFrame(Qe), Qe = 0;
    }
    function yn(F, be) {
      if (!h) return;
      sn();
      const Ye = h.panX, ut = h.panY, Tt = _i(h) || 1, ze = Math.hypot(F - Ye, be - ut) * Tt / Math.max(1, Math.min(h.viewport.screenWidth, h.viewport.screenHeight)), Tn = Math.max(350, Math.min(1400, 350 + 450 * Math.sqrt(ze))), ht = performance.now(), Zt = () => {
        if (!h) return;
        const Et = Math.min(1, (performance.now() - ht) / Tn), en = Et < 0.5 ? 4 * Et * Et * Et : 1 - (-2 * Et + 2) ** 3 / 2;
        h.panTo(Ye + (F - Ye) * en, ut + (be - ut) * en), _e(), Qe = Et < 1 ? requestAnimationFrame(Zt) : 0;
      };
      Qe = requestAnimationFrame(Zt);
    }
    function Qt() {
      const F = h.viewport.screenToWorldTile(ve), be = bn();
      return be ? [
        F[0] + be[0],
        F[1] + be[1]
      ] : F;
    }
    function bn() {
      if (!rt || !h) return null;
      const F = (performance.now() - rt) / 1e3;
      if (F >= yt) return rt = 0, null;
      const be = _i(h), Ye = Pd(F, jt, 0, yt);
      return be <= 0 || !Ye ? null : [
        Ye[0] / be,
        Ye[1] / be
      ];
    }
    let Xt = [], wn = [];
    function kn(F, be = []) {
      Xt = F, wn = be, _e();
    }
    function dr() {
      return o(L);
    }
    let mn = false;
    function at(F) {
      mn = F, _e();
    }
    function Ne() {
      return h instanceof Or;
    }
    function Vt(F) {
      var _a2;
      const be = F.overlays;
      be.sprites = Xv(ys(), {
        worldPixelToDevice: (ht, Zt) => F.worldPixelToDevice(ht, Zt),
        devicePixelsPerTile: () => F.devicePixelsPerTile(),
        tileWidth: i
      });
      const Ye = Xt.map((ht) => ({
        march: 8,
        ...ht
      })), ut = Lt.hoverTile, Tt = Lt.activeToolId;
      if (ut && !o(m) && !o(me)) {
        const ht = _o(ut[0], ut[1], Tt), Et = (((_a2 = Ts[Tt]) == null ? void 0 : _a2.cost) ?? 0) > J.totalFunds ? zp : {};
        be.tileCursors = [
          ...Ye,
          {
            tileX: ht.x,
            tileY: ht.y,
            tilesW: ht.w,
            tilesH: ht.h,
            tool: Tt,
            pressed: M,
            ...M ? {
              throb: 1
            } : {},
            ...T ? {
              march: 8
            } : {},
            ...Et
          }
        ];
      } else be.tileCursors = Ye;
      const ze = F.backingStoreScale(), Tn = wn.map((ht) => ({
        ...ht,
        x: ht.x * ze,
        y: ht.y * ze
      }));
      be.pointers = o(L) && ut && !mn ? [
        ...Tn,
        {
          x: ve[0] * ze,
          y: ve[1] * ze,
          shape: o(m) ? "hand" : o(me) ? "open-hand" : "arrow"
        }
      ] : Tn;
    }
    ft(() => {
      ys(), vr(() => {
        h instanceof Or && _e();
      });
    });
    function dn() {
      return h ? {
        panX: h.panX,
        panY: h.panY,
        zoom: h.zoom
      } : null;
    }
    function on(F) {
      h && (h.zoomTo(F.zoom), h.panTo(F.panX, F.panY), _e());
    }
    function fi() {
      return h && Fr(h, false), (h == null ? void 0 : h.viewport) ?? null;
    }
    function Yn() {
      if (!c || !h) return;
      const F = c.getBoundingClientRect(), be = F.width, Ye = F.height, ut = window.devicePixelRatio || 1, Tt = Math.round(be * ut), ze = Math.round(Ye * ut);
      if (c.width !== Tt || c.height !== ze || Tt < 100 || ze < 100) {
        const Tn = Math.max(Tt, 100), ht = Math.max(ze, 100);
        if (c.width = Tn, c.height = ht, console.log(`TileView.svelte: Resized canvas drawing buffer to ${c.width}x${c.height}`), u && u.viewport(0, 0, c.width, c.height), f === "canvas") {
          const Et = c.getContext("2d");
          Et && (h.context = Et);
        }
        const Zt = be > 0 ? c.width / be : ut;
        h.setScreenSize(be, Ye, Zt, true), _e();
      } else {
        const Tn = be > 0 ? c.width / be : ut;
        h.setScreenSize(be, Ye, Tn, true), _e();
      }
    }
    function Yr(F) {
      ve = je(F), I = F.ctrlKey, F.shiftKey !== o(me) && R(me, F.shiftKey, true), h != null && (Fr(h, false), Se = Qt(), Lt.setHoverTile(Se));
    }
    function br(F, be) {
      if (!(q == null ? void 0 : q.micropolis)) return;
      S || (O = [
        Math.floor(F),
        Math.floor(be)
      ]);
      const [Ye, ut] = H(Math.floor(F), Math.floor(be));
      if ((S == null ? void 0 : S[0]) === Ye && S[1] === ut) return;
      const Tt = Lt.activeToolId, ze = S ? kg(S, [
        Ye,
        ut
      ], rg(Tt)) : [
        [
          Ye,
          ut
        ]
      ];
      if (S = [
        Ye,
        ut
      ], !ze.length) return;
      const Tn = q;
      (async () => {
        let ht = false, Zt = null;
        for (const [Et, en] of ze) {
          const fr = await Bt.dispatch("tool.apply", {
            source: "pointer",
            simulator: Tn,
            tileRenderer: h,
            args: {
              tool: Tt,
              x: Et,
              y: en
            }
          });
          fr.message ? Zt = fr.message : fr.handled !== false && (ht = true);
        }
        Lt.setLastToolFeedback(ht ? null : Zt), ht ? pg(Tt) : Zt && gd(), J.poke.bumpMap();
      })();
    }
    function $(F) {
      return F === 1 || F === 2 && !e.onpie;
    }
    function se(F) {
      return o(me) || $(F.button) || F.button === 0 && F.shiftKey;
    }
    function Fe(F) {
      if (h) {
        if (sn(), Yr(F), F.button === 2 && e.onpie && !F.shiftKey) {
          F.preventDefault(), e.onpie(F.clientX, F.clientY);
          return;
        }
        if (se(F)) {
          F.preventDefault(), Fr(h, false), R(m, true), R(k, F.button, true), ee = ve, h.panX, h.panY, E = h.viewport.screenToWorldTile(ve), G();
          return;
        }
        F.button === 0 && (S = null, b = true, M = true, br(Se[0], Se[1]), _e());
      }
    }
    function et(F) {
      h && (Yr(F), !o(m) && (b && F.buttons & 1 && (br(Se[0], Se[1]), Ie()), h instanceof Or && _e()));
    }
    function it(F) {
      o(m) && st(F), F.button === 0 && (b = false, M = false, S = null, _e());
    }
    function Ke(F) {
      if (!q || !q.micropolis || !h || !q) return;
      const be = F.key;
      if (be === "Shift" && (R(me, true), _e()), be === "Control" && (I = true), be.length === 1 && !F.ctrlKey && !F.metaKey && !F.altKey) {
        const Ye = Qm[be.toLowerCase()];
        if (Ye) {
          Lt.setActiveTool(Ye);
          return;
        }
      }
      switch (be) {
        case " ":
          F.preventDefault(), Bt.dispatchShortcut(eu(F), vt(F));
          break;
        case "ArrowLeft":
          fe || (fe = true, j("left"));
          break;
        case "ArrowRight":
          Ae || (Ae = true, j("right"));
          break;
        case "ArrowUp":
          he || (he = true, j("up"));
          break;
        case "ArrowDown":
          Le || (Le = true, j("down"));
          break;
        case ",":
          oe || (oe = true, Bt.dispatch("view.zoom-in", ae()), We(be));
          break;
        case ".":
          ge || (ge = true, Bt.dispatch("view.zoom-out", ae()), We(be));
          break;
        case "+":
          F.preventDefault(), Bt.dispatch("tile-layer.next", vt(F));
          break;
        case "_":
          F.preventDefault(), Bt.dispatch("tile-layer.previous", vt(F));
          break;
        default:
          Bt.dispatchShortcut(eu(F), vt(F));
          break;
      }
    }
    function vt(F, be = {}) {
      return {
        source: "keyboard",
        event: F,
        target: F.target,
        simulator: q,
        tileRenderer: h,
        tileLayersLength: r.length,
        args: be
      };
    }
    function wt(F) {
      const be = F.key;
      switch (be === "Shift" && (R(me, false), _e()), be === "Control" && (I = false), be) {
        case "ArrowLeft":
          fe = false, xe("left");
          break;
        case "ArrowRight":
          Ae = false, xe("right");
          break;
        case "ArrowDown":
          Le = false, xe("down");
          break;
        case "ArrowUp":
          he = false, xe("up");
          break;
        case ",":
          oe = false, Ve(be);
          break;
        case ".":
          ge = false, Ve(be);
          break;
      }
    }
    function Jt(F) {
      if (!h || !q) return;
      F.preventDefault(), F.stopPropagation();
      const Ye = 1 + (F.deltaY > 0 ? -we : we);
      h.zoomBy(Ye), q.render();
    }
    function Mt(F) {
      q && q.setTileSet(F);
    }
    function Cn(F) {
      !h || !q || (h.tileLayer = F, q.render());
    }
    function g() {
      c && document.activeElement !== c && c.focus();
    }
    function kt(F) {
      if (F.rotationRate) {
        const { alpha: be, beta: Ye, gamma: ut } = F.rotationRate;
        console.log(`TileView: handleDeviceMotion: event: ${F} alpha: ${be} beta: ${Ye} gamma: ${ut}`);
      }
    }
    qr(() => {
      if (console.log("TileView.svelte: onMount"), typeof window < "u" && (window.addEventListener("devicemotion", kt, false), c)) {
        const F = c;
        F.addEventListener("mouseenter", () => {
          F.focus();
        });
      }
    }), $l(() => {
      if (console.log("TileView.svelte: onDestroy"), Ve(null), Ze(), typeof window < "u") {
        if (window.removeEventListener("mousemove", K), window.removeEventListener("mouseup", st), window.removeEventListener("devicemotion", kt), c) {
          const F = c;
          F.removeEventListener("wheel", Jt), F.removeEventListener("mouseenter", () => {
            F.focus();
          });
        }
        window.removeEventListener("resize", fn);
      }
      v = false, y = false, h = null, Oe && (Oe.disconnect(), console.log("TileView.svelte: ResizeObserver disconnected."));
    });
    function fn() {
      requestAnimationFrame(Yn);
    }
    var jn = {
      initialize: Me,
      render: _e,
      shake: Wt,
      setRemoteCursors: kn,
      drawsPointer: dr,
      liftPointer: at,
      drawsOverlays: Ne,
      getView: dn,
      setView: on,
      getMapViewport: fi,
      trackMouse: Yr,
      onmousedown: Fe,
      onmousemove: et,
      onmouseup: it,
      onkeydown: Ke,
      onkeyup: wt,
      onwheel: Jt,
      setTileSet: Mt,
      setTileLayer: Cn,
      refocusCanvas: g
    }, hn = Ky();
    let gn;
    return ln(hn, (F) => c = F, () => c), de((F) => gn = At(hn, "", gn, F), [
      () => ({
        cursor: o(L) ? "none" : ig(Lt.activeToolId, o(m), o(me))
      })
    ]), Q("mousedown", hn, Fe), Q("mousemove", hn, et), Q("mouseup", hn, it), Q("keydown", hn, Ke), Q("keyup", hn, wt), Pn("mouseleave", hn, () => {
      o(m) || (b = false, M = false, S = null, Lt.setHoverTile(null), _e());
    }), Q("contextmenu", hn, (F) => F.preventDefault()), V(t, hn), St(jn);
  }
  rn([
    "mousedown",
    "mousemove",
    "mouseup",
    "keydown",
    "keyup",
    "contextmenu"
  ]);
  const bl = "micropolis-tools-shown", wl = "micropolis-tools-width", Nr = 110, Od = 360;
  function Zy() {
    var _a2;
    try {
      return ((_a2 = globalThis.localStorage) == null ? void 0 : _a2.getItem(bl)) !== "0";
    } catch {
      return true;
    }
  }
  function Qy() {
    var _a2;
    try {
      const t = Number((_a2 = globalThis.localStorage) == null ? void 0 : _a2.getItem(wl));
      return Number.isFinite(t) && t > 0 ? Math.max(Nr, Math.min(Od, t)) : null;
    } catch {
      return null;
    }
  }
  const tn = Ot({
    shown: Zy(),
    width: Qy()
  });
  function Si(t) {
    tn.width = t === null ? null : Math.round(Math.max(Nr, Math.min(Od, t)));
    try {
      tn.width === null ? localStorage.removeItem(wl) : localStorage.setItem(wl, String(tn.width));
    } catch {
    }
  }
  function oo() {
    tn.shown = !tn.shown;
    try {
      tn.shown ? localStorage.removeItem(bl) : localStorage.setItem(bl, "0");
    } catch {
    }
  }
  let Fd = null;
  function fu(t) {
    Fd = t;
  }
  function hu(t, e) {
    Fd == null ? void 0 : Fd(t, e);
  }
  var eb = re('<span class="ghost svelte-1r4g0cb" aria-hidden="true"> </span>'), tb = re('<span class="afterimage svelte-1r4g0cb" data-part="afterimage"><!> <span class="now svelte-1r4g0cb"> </span></span>');
  function kl(t, e) {
    _t(e, true);
    let n = It(e, "ghosts", 19, () => []), r = It(e, "linger", 3, 240), i = X(Ot([])), a = X(0), c = null, u = 0;
    ft(() => {
      const k = e.value, E = n();
      if (c !== null && c !== k) {
        const b = performance.now(), M = [
          c,
          ...E
        ].filter((T) => T !== k), L = vr(() => o(i).filter((T) => b - T.at < r()));
        R(i, [
          ...L,
          ...M.map((T) => ({
            text: T,
            at: b,
            id: u++
          }))
        ], true);
      }
      c = k;
    }), ft(() => {
      if (!o(i).length) return;
      let k = requestAnimationFrame(function E(b) {
        R(a, b, true), o(i).some((M) => b - M.at < r()) ? k = requestAnimationFrame(E) : R(i, [], true);
      });
      return () => cancelAnimationFrame(k);
    });
    const f = (k) => Math.max(0, 1 - (o(a) - k.at) / r());
    var h = tb(), v = P(h);
    lt(v, 17, () => o(i), (k) => k.id, (k, E) => {
      var b = eb();
      let M;
      var L = P(b, true);
      _(b), de((T) => {
        M = At(b, "", M, T), ne(L, o(E).text);
      }, [
        () => ({
          "--fade": f(o(E))
        })
      ]), V(k, b);
    });
    var y = A(v, 2), m = P(y, true);
    _(y), _(h), de(() => ne(m, e.value)), V(t, h), St();
  }
  var nb = re('<span class="date svelte-12d2vi7" data-part="date"><!> <!></span>');
  function rb(t, e) {
    _t(e, true);
    let n = It(e, "monthNames", 3, Fm), r = It(e, "linger", 3, 240), i = null;
    const a = ue(() => {
      const v = {
        month: e.month,
        year: e.year
      }, y = i ? Nm(i, v) : {
        months: [],
        years: []
      };
      return i = v, y;
    }), c = (v) => n()[(v % 12 + 12) % 12] ?? "";
    var u = nb(), f = P(u);
    {
      let v = ue(() => c(e.month)), y = ue(() => o(a).months.map(c));
      kl(f, {
        get value() {
          return o(v);
        },
        get ghosts() {
          return o(y);
        },
        get linger() {
          return r();
        }
      });
    }
    var h = A(f, 2);
    {
      let v = ue(() => String(e.year)), y = ue(() => o(a).years.map(String));
      kl(h, {
        get value() {
          return o(v);
        },
        get ghosts() {
          return o(y);
        },
        get linger() {
          return r();
        }
      });
    }
    _(u), V(t, u), St();
  }
  var ib = re('<div class="gauge svelte-14mg002" role="meter"><div class="track svelte-14mg002"><div class="bar svelte-14mg002"></div> <div class="zero svelte-14mg002"></div></div> <span class="key svelte-14mg002"> </span></div>'), sb = re('<div data-panel-body="demand"></div>');
  function Nd(t, e) {
    _t(e, true);
    let n = It(e, "compact", 3, false);
    const r = ue(() => {
      var _a2, _b2;
      J.demandR, J.demandC, J.demandI, J.cityTime;
      const u = ((_b2 = (_a2 = J.attachedSimulator) == null ? void 0 : _a2.micropolis) == null ? void 0 : _b2.getDemands()) ?? {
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
    var i = sb();
    let a;
    lt(i, 21, () => o(r), (c) => c.key, (c, u) => {
      var f = ib();
      ce(f, "aria-valuemin", -100), ce(f, "aria-valuemax", 100);
      var h = P(f), v = P(h);
      let y;
      nn(2), _(h);
      var m = A(h, 2), k = P(m, true);
      _(m), _(f), de((E, b) => {
        ce(f, "aria-label", `${o(u).name ?? ""} demand`), ce(f, "aria-valuenow", E), y = At(v, "", y, b), ne(k, o(u).key);
      }, [
        () => Math.round(o(u).value * 100),
        () => ({
          background: o(u).colour,
          height: `${Math.abs(o(u).value) * 50}%`,
          bottom: o(u).value >= 0 ? "50%" : `${50 - Math.abs(o(u).value) * 50}%`
        })
      ]), V(c, f);
    }), _(i), de(() => a = tt(i, 1, "demand svelte-14mg002", null, a, {
      compact: n()
    })), V(t, i), St();
  }
  const Po = Ot({
    open: false
  });
  function Dd() {
    Po.open = !Po.open;
  }
  const Mn = Ot({
    text: "",
    x: 0,
    y: 0,
    below: 0
  });
  function Zi() {
    Mn.text = "";
  }
  function Zn(t, e) {
    let n = e;
    const r = () => {
      const i = t.getBoundingClientRect();
      Mn.text = n, Mn.x = i.left + i.width / 2, Mn.y = i.bottom + 6, Mn.below = i.top;
    };
    return t.addEventListener("pointerenter", r), t.addEventListener("pointerleave", Zi), t.addEventListener("pointerdown", Zi), {
      update(i) {
        n = i, Mn.text && r();
      },
      destroy() {
        t.removeEventListener("pointerenter", r), t.removeEventListener("pointerleave", Zi), t.removeEventListener("pointerdown", Zi), Zi();
      }
    };
  }
  const _l = [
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
    "egg",
    "about"
  ], ob = (t) => typeof t == "string" && _l.includes(t), Ud = "micropolis-stack", xi = 220, ab = 640;
  function Sl() {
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
  function Bd(t) {
    const e = Sl();
    if (!t || typeof t != "object") return e;
    const n = t;
    if (n.format !== "micropolis-stack") return e;
    const r = /* @__PURE__ */ new Set(), i = [];
    for (const a of Array.isArray(n.entries) ? n.entries : []) {
      if (!a || !ob(a.panel) || r.has(a.panel)) continue;
      r.add(a.panel);
      const c = typeof a.height == "number" ? Hd(a.height) : void 0;
      i.push(c === void 0 ? {
        panel: a.panel,
        open: !!a.open
      } : {
        panel: a.panel,
        open: !!a.open,
        height: c
      });
    }
    return _l.forEach((a, c) => {
      if (r.has(a)) return;
      const u = _l.slice(0, c).reverse().find((h) => r.has(h)), f = u ? i.findIndex((h) => h.panel === u) + 1 : i.length;
      i.splice(f, 0, {
        panel: a,
        open: false
      }), r.add(a);
    }), {
      ...e,
      name: typeof n.name == "string" ? n.name : e.name,
      shown: typeof n.shown == "boolean" ? n.shown : e.shown,
      width: typeof n.width == "number" ? $d(n.width) : e.width,
      entries: i
    };
  }
  const $d = (t) => Math.round(Math.max(xi, Math.min(ab, t))), Wd = 40, zd = 2e3, Hd = (t) => Math.round(Math.max(Wd, Math.min(zd, t)));
  function lb() {
    var _a2;
    try {
      const t = (_a2 = globalThis.localStorage) == null ? void 0 : _a2.getItem(Ud);
      return t ? Bd(JSON.parse(t)) : Sl();
    } catch {
      return Sl();
    }
  }
  const dt = Ot(lb()), Mo = Ot({
    panel: null,
    at: 0
  });
  function di() {
    var _a2;
    try {
      (_a2 = globalThis.localStorage) == null ? void 0 : _a2.setItem(Ud, JSON.stringify(dt));
    } catch {
    }
  }
  function Zl(t) {
    return dt.entries.find((e) => e.panel === t);
  }
  function ks(t, e) {
    const n = Zl(t);
    n && (n.open = e, di());
  }
  function Ra(t) {
    const e = Zl(t);
    e && ks(t, !e.open);
  }
  function xl(t, e) {
    const n = dt.entries.findIndex((r) => r.panel === t);
    if (n < 0) return -1;
    for (let r = n + e; r >= 0 && r < dt.entries.length; r += e) if (dt.entries[r].open) return r;
    return -1;
  }
  function pu(t, e) {
    const n = dt.entries.findIndex((a) => a.panel === t), r = xl(t, e);
    if (n < 0 || r < 0) return;
    const [i] = dt.entries.splice(n, 1);
    dt.entries.splice(r, 0, i), di();
  }
  function ti(t, e) {
    const n = Zl(t);
    n && (e === null ? delete n.height : n.height = Hd(e), di());
  }
  function mu(t, e) {
    const n = dt.entries.findIndex((i) => i.panel === t);
    if (n < 0) return;
    const [r] = dt.entries.splice(n, 1);
    e === "top" ? dt.entries.unshift(r) : dt.entries.push(r), di();
  }
  function ao(t) {
    dt.shown = t, di();
  }
  function Xs(t) {
    dt.width = $d(t), di();
  }
  function Di(t) {
    dt.shown = true, ks(t, true), Mo.panel = t, Mo.at = Date.now();
  }
  let Tl = null;
  function gu(t) {
    Tl = t;
  }
  let Qr = null;
  const vu = () => JSON.stringify({
    shown: dt.shown,
    entries: dt.entries
  });
  function cb(t, e) {
    if (Qr && Qr.key === t && Qr.after === vu()) {
      const a = Qr;
      if (Qr = null, !a.shown) ao(false);
      else if (a.opened.length) for (const c of a.opened) ks(c, false);
      else Tl == null ? void 0 : Tl.set(a.scroll);
      return;
    }
    const n = dt.shown, r = (Tl == null ? void 0 : Tl.get()) ?? 0, i = e.filter((a) => {
      var _a2;
      return !((_a2 = dt.entries.find((c) => c.panel === a)) == null ? void 0 : _a2.open);
    });
    for (const a of e) Di(a);
    Qr = {
      key: t,
      shown: n,
      opened: i,
      scroll: r,
      after: vu()
    };
  }
  function ub() {
    Qr = null;
  }
  const db = () => JSON.stringify(dt, null, 2);
  function fb(t) {
    const e = Bd(JSON.parse(t));
    Object.assign(dt, e), di();
  }
  const qd = [
    "road",
    "police",
    "fire"
  ], hb = {
    road: 0,
    police: 1,
    fire: 2
  }, pb = {
    road: "Transportation",
    police: "Police",
    fire: "Fire"
  };
  let li = null, Pr = X(false), As = X(0);
  function Ps() {
    var _a2;
    return ((_a2 = J.attachedSimulator) == null ? void 0 : _a2.micropolis) ?? null;
  }
  function mb() {
    J.budgetRevision, J.totalFunds, J.cityTax;
    const t = Ps(), e = (f) => {
      if (!t) return {
        percent: 1,
        requested: 0,
        granted: 0
      };
      const h = t[`${f}Percent`], v = Number(t[`${f}Fund`]);
      return {
        percent: h,
        requested: v,
        granted: Math.floor(v * h)
      };
    }, n = e("road"), r = e("police"), i = e("fire"), a = t ? Number(t.taxFund) : 0, c = t ? Number(t.totalFunds) : 0, u = a - n.granted - r.granted - i.granted;
    return {
      tax: (t == null ? void 0 : t.cityTax) ?? 0,
      road: n,
      police: r,
      fire: i,
      collected: a,
      cashFlow: u,
      previous: c - (o(Pr) ? u : 0),
      current: c,
      auto: (t == null ? void 0 : t.autoBudget) ?? true,
      waiting: o(Pr)
    };
  }
  function Ql(t) {
    Ps() && (J.poke.setCityTax(Math.max(0, Math.min(20, Math.round(t)))), Nt(As));
  }
  function Vd(t, e) {
    const n = Ps();
    n && (n.setFundingPercent(hb[t], Math.max(0, Math.min(1, e))), Nt(As));
  }
  function gb(t) {
    Ps() && (J.poke.setAutoBudget(t), Nt(As));
  }
  function vb() {
    const t = J.attachedSimulator;
    t && li && !li.wasPaused && t.setPaused(false), J.syncFromEngine();
  }
  function Yd() {
    o(Pr) && (R(Pr, false), J.clearBudgetModalRequest(), vb(), li = null, Nt(As));
  }
  function yb() {
    if (!(!o(Pr) || !li)) {
      Ql(li.tax);
      for (const t of qd) Vd(t, li.percents[t]);
      Yd();
    }
  }
  function bb() {
    const t = Ps(), e = J.attachedSimulator;
    !t || !e || (o(Pr) || (li = {
      tax: t.cityTax,
      percents: {
        road: t.roadPercent,
        police: t.policePercent,
        fire: t.firePercent
      },
      wasPaused: e.paused
    }), R(Pr, true), queueMicrotask(() => {
      o(Pr) && (e.setPaused(true), J.syncFromEngine());
    }), Nt(As));
  }
  function wb() {
    return J.registerBudgetWait(bb), () => J.registerBudgetWait(null);
  }
  function kb() {
    return o(Pr);
  }
  var _b = re('<div class="scrub svelte-15fxgtu" role="group"><div class="scrub-head svelte-15fxgtu"><span> </span><span class="scrub-value svelte-15fxgtu"> </span></div> <input type="range" step="1" class="svelte-15fxgtu"/> <div class="scrub-ends svelte-15fxgtu"><span> </span><span> </span></div></div>'), Sb = re('<div class="hud-feedback svelte-15fxgtu"> </div>'), xb = re('<div data-shake="" aria-live="polite"><div class="hud-row hud-row-primary svelte-15fxgtu"><button type="button" class="hot hud-funds svelte-15fxgtu"><!></button> <span class="hud-date svelte-15fxgtu"><button type="button" class="hot svelte-15fxgtu"><!></button> \xB7 <button type="button" class="hot svelte-15fxgtu"> </button></span></div> <div class="hud-row hud-meta svelte-15fxgtu"><button type="button" class="hot hud-rci svelte-15fxgtu"><!></button> <button type="button" class="hot hud-tax svelte-15fxgtu"> </button> <button type="button"> </button> <button type="button" class="hot hud-help svelte-15fxgtu" aria-label="Keys and help">?</button></div> <!> <!></div>');
  function Tb(t, e) {
    _t(e, true);
    const n = ue(() => J.totalFunds), r = ue(() => `${J.cityMonth}/${J.cityYear} \xB7 ${J.cityName || "Micropolis"}`), i = ue(() => J.simPaused ? "Paused" : Wi(J.speedId).label), a = ue(() => `Tax: ${J.cityTax}%`);
    let c = X(null), u = X(null), f = X(false);
    const h = (K, D) => {
      const te = D == null ? void 0 : D.getBoundingClientRect();
      return !!te && K.clientX >= te.left && K.clientX <= te.right && K.clientY >= te.top && K.clientY <= te.bottom;
    };
    ft(() => {
      const K = (D) => {
        R(f, h(D, o(c)) || o(m) !== null, true);
      };
      return addEventListener("pointermove", K, {
        passive: true
      }), () => removeEventListener("pointermove", K);
    });
    const v = (...K) => cb(`hud-${K.join("+")}`, K), y = 240;
    let m = X(null);
    const k = (K) => K === "tax" ? {
      min: 0,
      max: 20
    } : {
      min: 0,
      max: lr.length - 1
    }, E = (K) => K === "tax" ? J.cityTax : Math.max(0, lr.findIndex((D) => D.id === J.speedId));
    function b(K, D) {
      if (K === "tax") D !== J.cityTax && Ql(D);
      else {
        const te = lr[D];
        te && te.id !== J.speedId && Bt.dispatch(`sim.speed.${te.id}`, {
          source: "panel"
        });
      }
    }
    const M = ue(() => o(m) ? E(o(m).kind) : 0), L = ue(() => {
      var _a2;
      return o(m) ? o(m).kind === "tax" ? `${o(M)}%` : ((_a2 = lr[o(M)]) == null ? void 0 : _a2.label) ?? "" : "";
    });
    function T(K, D) {
      if (K.button !== 0) return;
      K.preventDefault();
      const te = K.currentTarget;
      te.setPointerCapture(K.pointerId);
      const { min: ie, max: Ie } = k(D), Ce = E(D), st = te.getBoundingClientRect(), G = Math.max(4, Math.min(innerWidth - y - 4, K.clientX - (Ce - ie) / (Ie - ie) * y));
      R(m, {
        kind: D,
        left: G,
        top: st.bottom + 6,
        startX: K.clientX,
        start: Ce,
        dragging: true,
        moved: false
      }, true);
    }
    function U(K) {
      var _a2;
      if (!((_a2 = o(m)) == null ? void 0 : _a2.dragging)) return;
      const { min: D, max: te } = k(o(m).kind);
      Math.abs(K.clientX - o(m).startX) > 3 && (o(m).moved = true);
      const ie = Math.max(D, Math.min(te, Math.round(o(m).start + (K.clientX - o(m).startX) / y * (te - D))));
      b(o(m).kind, ie);
    }
    function S() {
      if (!o(m)) return;
      const { kind: K, moved: D } = o(m);
      R(m, null), D || v(K === "tax" ? "budget" : "speed");
    }
    function I(K) {
      var _a2;
      !o(m) || o(m).dragging || ((_a2 = K.target) == null ? void 0 : _a2.closest(".scrub, .hud-tax, .hud-speed")) || R(m, null);
    }
    function O(K) {
      if (!o(m)) return;
      if (K.key === "Escape") {
        R(m, null);
        return;
      }
      const D = K.key === "ArrowRight" || K.key === "ArrowUp" ? 1 : K.key === "ArrowLeft" || K.key === "ArrowDown" ? -1 : 0;
      if (!D) return;
      K.preventDefault(), K.stopPropagation();
      const { min: te, max: ie } = k(o(m).kind);
      b(o(m).kind, Math.max(te, Math.min(ie, E(o(m).kind) + D)));
    }
    var H = xb();
    Pn("pointerdown", Hr, I), Pn("keydown", Hr, O, true);
    let W;
    var me = P(H), ve = P(me), Se = P(ve);
    {
      let K = ue(() => `$${o(n).toLocaleString()}`);
      kl(Se, {
        get value() {
          return o(K);
        }
      });
    }
    _(ve), Jn(ve, (K, D) => Zn == null ? void 0 : Zn(K, D), () => "Money: click to see the Budget; click again to put it away");
    var ee = A(ve, 2), fe = P(ee), Ae = P(fe);
    rb(Ae, {
      get month() {
        return J.cityMonth;
      },
      get year() {
        return J.cityYear;
      }
    }), _(fe), Jn(fe, (K, D) => Zn == null ? void 0 : Zn(K, D), () => "The date: click to see the Graphs; click again to put them away");
    var he = A(fe, 2), Le = P(he, true);
    _(he), Jn(he, (K, D) => Zn == null ? void 0 : Zn(K, D), () => "The city: click to see how it is doing, its Evaluation; click again to put it away"), _(ee), _(me);
    var oe = A(me, 2), ge = P(oe), we = P(ge);
    Nd(we, {
      compact: true
    }), _(ge), Jn(ge, (K, D) => Zn == null ? void 0 : Zn(K, D), () => "Demand for residential, commercial and industrial zones: click to see the Demand panel");
    var Pe = A(ge, 2), pe = P(Pe, true);
    _(Pe), Jn(Pe, (K, D) => Zn == null ? void 0 : Zn(K, D), () => "Tax: press and drag right for higher, left for lower. Click to see the Budget; click again to put it away");
    var z = A(Pe, 2);
    let Z;
    var ye = P(z, true);
    _(z), Jn(z, (K, D) => Zn == null ? void 0 : Zn(K, D), () => "Speed: press and drag right for faster, left for slower. Click to see the Speed panel; click again to put it away");
    var ke = A(z, 2);
    ln(ke, (K) => R(u, K), () => o(u)), Jn(ke, (K, D) => Zn == null ? void 0 : Zn(K, D), () => "Keys and help (or press ?)"), _(oe);
    var q = A(oe, 2);
    {
      var Oe = (K) => {
        const D = ue(() => k(o(m).kind));
        var te = _b();
        let ie;
        var Ie = P(te), Ce = P(Ie), st = P(Ce, true);
        _(Ce);
        var G = A(Ce), ae = P(G, true);
        _(G), _(Ie);
        var Y = A(Ie, 2);
        $t(Y);
        var qe = A(Y, 2), De = P(qe), $e = P(De, true);
        _(De);
        var ot = A(De), Ze = P(ot, true);
        _(ot), _(qe), _(te), de(() => {
          ce(te, "aria-label", o(m).kind === "tax" ? "Tax rate" : "Speed"), ie = At(te, "", ie, {
            left: `${o(m).left ?? ""}px`,
            top: `${o(m).top ?? ""}px`,
            width: "240px"
          }), ne(st, o(m).kind === "tax" ? "Tax" : "Speed"), ne(ae, o(L)), ce(Y, "min", o(D).min), ce(Y, "max", o(D).max), qn(Y, o(M)), ce(Y, "aria-label", o(m).kind === "tax" ? "Tax rate" : "Speed"), ne($e, o(m).kind === "tax" ? "lower" : "slower"), ne(Ze, o(m).kind === "tax" ? "higher" : "faster");
        }), Q("input", Y, (j) => o(m) && b(o(m).kind, Number(j.currentTarget.value))), V(K, te);
      };
      Re(q, (K) => {
        o(m) && K(Oe);
      });
    }
    var He = A(q, 2);
    {
      var je = (K) => {
        var D = Sb(), te = P(D, true);
        _(D), de(() => ne(te, Lt.lastToolFeedback)), V(K, D);
      };
      Re(He, (K) => {
        Lt.lastToolFeedback && K(je);
      });
    }
    _(H), ln(H, (K) => R(c, K), () => o(c)), de(() => {
      W = tt(H, 1, "game-hud svelte-15fxgtu", null, W, {
        "beside-toggle": !tn.shown,
        "see-through": o(f)
      }), ce(ee, "title", o(r)), ne(Le, J.cityName || "Micropolis"), ne(pe, o(a)), Z = tt(z, 1, "hot hud-speed svelte-15fxgtu", null, Z, {
        paused: J.simPaused
      }), ne(ye, o(i));
    }), Q("click", ve, () => v("budget")), Q("click", fe, () => v("graph")), Q("click", he, () => v("evaluation")), Q("click", ge, () => v("demand")), Q("pointerdown", Pe, (K) => T(K, "tax")), Q("pointermove", Pe, U), Q("pointerup", Pe, S), Pn("pointercancel", Pe, S), Q("pointerdown", z, (K) => T(K, "speed")), Q("pointermove", z, U), Q("pointerup", z, S), Pn("pointercancel", z, S), Q("click", ke, function(...K) {
      Dd == null ? void 0 : Dd.apply(this, K);
    }), V(t, H), St();
  }
  rn([
    "click",
    "pointerdown",
    "pointermove",
    "pointerup",
    "input"
  ]);
  const Eb = [
    {
      title: "Tools",
      rows: Vl.flatMap((t) => t.tools.filter((e) => e.shortcut).map((e) => ({
        keys: e.shortcut,
        action: dd(e)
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
  var Ab = re('<div class="help-row svelte-11f9ikf"><dt class="svelte-11f9ikf"><kbd class="svelte-11f9ikf"> </kbd></dt> <dd class="svelte-11f9ikf"> </dd></div>'), Pb = re('<section class="help-section svelte-11f9ikf"><h3 class="svelte-11f9ikf"> </h3> <dl class="help-list svelte-11f9ikf"></dl></section>'), Mb = re('<div class="help-backdrop svelte-11f9ikf" role="presentation"></div> <div class="help-modal svelte-11f9ikf" role="dialog" aria-labelledby="help-title" aria-modal="true"><header class="help-header svelte-11f9ikf"><h2 id="help-title" class="svelte-11f9ikf">Keyboard shortcuts</h2> <button type="button" class="help-close svelte-11f9ikf" aria-label="Close help">\xD7</button></header> <div class="help-body svelte-11f9ikf"></div> <section class="help-section help-more svelte-11f9ikf"><h3 class="svelte-11f9ikf">Read more</h3> <ul class="svelte-11f9ikf"><li><a target="_blank" rel="noopener" class="svelte-11f9ikf">Playing Micropolis</a>: this screen, its panels and keys</li> <li><a target="_blank" rel="noopener" class="svelte-11f9ikf">Tutorial</a>: build a city step by step</li> <li><a target="_blank" rel="noopener" class="svelte-11f9ikf">Reference</a>: every tool, window and menu</li> <li><a target="_blank" rel="noopener" class="svelte-11f9ikf">Inside the simulator</a>: how the city works</li> <li><a target="_blank" rel="noopener" class="svelte-11f9ikf">The whole manual</a></li> <li><a target="_blank" rel="noopener" class="svelte-11f9ikf">About Micropolis</a></li></ul></section> <p class="help-footer svelte-11f9ikf">Micropolis in WebAssembly \u2014 classic SimCity lineage, ported by Don Hopkins. <a href="https://github.com/SimHacker/MicropolisCore" target="_blank" rel="noopener noreferrer" class="svelte-11f9ikf">GitHub</a></p></div>', 1);
  function Cb(t, e) {
    _t(e, true);
    const n = ue(() => Po.open);
    function r() {
      Po.open = false;
    }
    const i = Dd;
    function a(h) {
      return h.key === "?" || h.key === "/" && h.shiftKey;
    }
    qr(() => {
      const h = (v) => {
        if (!(!o(n) && !Ya())) {
          if (a(v)) {
            v.preventDefault(), v.stopImmediatePropagation(), i();
            return;
          }
          if (o(n)) {
            if (v.key === "Escape") {
              v.preventDefault(), v.stopImmediatePropagation(), r();
              return;
            }
            v.stopImmediatePropagation();
          }
        }
      };
      return window.addEventListener("keydown", h, true), () => window.removeEventListener("keydown", h, true);
    });
    var c = zn(), u = bt(c);
    {
      var f = (h) => {
        var v = Mb(), y = bt(v), m = A(y, 2), k = P(m), E = A(P(k), 2);
        _(k);
        var b = A(k, 2);
        lt(b, 21, () => Eb, (Ae) => Ae.title, (Ae, he) => {
          var Le = Pb(), oe = P(Le), ge = P(oe, true);
          _(oe);
          var we = A(oe, 2);
          lt(we, 21, () => o(he).rows, (Pe) => Pe.keys + Pe.action, (Pe, pe) => {
            var z = Ab(), Z = P(z), ye = P(Z), ke = P(ye, true);
            _(ye), _(Z);
            var q = A(Z, 2), Oe = P(q, true);
            _(q), _(z), de(() => {
              ne(ke, o(pe).keys), ne(Oe, o(pe).action);
            }), V(Pe, z);
          }), _(we), _(Le), de(() => ne(ge, o(he).title)), V(Ae, Le);
        }), _(b);
        var M = A(b, 2), L = A(P(M), 2), T = P(L), U = P(T);
        nn(), _(T);
        var S = A(T, 2), I = P(S);
        nn(), _(S);
        var O = A(S, 2), H = P(O);
        nn(), _(O);
        var W = A(O, 2), me = P(W);
        nn(), _(W);
        var ve = A(W, 2), Se = P(ve);
        _(ve);
        var ee = A(ve, 2), fe = P(ee);
        _(ee), _(L), _(M), nn(2), _(m), de((Ae, he, Le, oe, ge, we) => {
          ce(U, "href", Ae), ce(I, "href", he), ce(H, "href", Le), ce(me, "href", oe), ce(Se, "href", ge), ce(fe, "href", we);
        }, [
          () => Hn("/guide.html"),
          () => Hn("/manual/tutorial.html"),
          () => Hn("/manual/reference.html"),
          () => Hn("/manual/inside.html"),
          () => Hn("/manual/index.html"),
          () => Hn("/about.html")
        ]), Q("click", y, r), Q("click", E, r), V(h, v);
      };
      Re(u, (h) => {
        o(n) && h(f);
      });
    }
    V(t, c), St();
  }
  rn([
    "click"
  ]);
  const An = "center", Wn = (t) => (t % 360 + 360) % 360, ec = (t, e) => Wn(Math.atan2(t, -e) * 180 / Math.PI), tc = (t) => {
    const e = t * Math.PI / 180;
    return {
      x: Math.sin(e),
      y: -Math.cos(e)
    };
  }, ii = (t, e) => {
    const n = Math.abs(Wn(t) - Wn(e));
    return n > 180 ? 360 - n : n;
  }, El = 1e-9, jd = (t, e) => t.subtend >= 360 || ii(e, t.direction) <= t.subtend / 2 + El, Gd = (t, e) => e.inner ?? t.center.radius, Rb = (t, e, n) => n >= Gd(t, e) && (e.outer == null || n < e.outer);
  function Ib(t, e, n) {
    const r = Math.hypot(e, n);
    if (r < t.center.radius) return t.center.target ? An : null;
    const i = ec(e, n);
    let a = null;
    for (const c of t.slices) c.enabled === false || !Rb(t, c, r) || !jd(c, i) || (!a || ii(i, c.direction) < ii(i, a.direction) - El || Math.abs(ii(i, c.direction) - ii(i, a.direction)) <= El && (c.ring ?? 0) < (a.ring ?? 0)) && (a = c);
    return (a == null ? void 0 : a.id) ?? null;
  }
  function yu(t, e, n) {
    for (let r = t.length - 1; r >= 0; r--) {
      const i = t[r];
      if (e >= i.x && e < i.x + i.w && n >= i.y && n < i.y + i.h) return i.id;
    }
    return null;
  }
  function Al(t, e, n) {
    const r = t.slices.filter((c) => c.enabled !== false);
    if (!r.length) return null;
    const i = Math.min(...r.map((c) => c.ring ?? 0));
    let a = null;
    for (const c of r) (c.ring ?? 0) !== i || !jd(c, e) || (!a || ii(e, c.direction) < ii(e, a.direction)) && (a = c);
    return (a == null ? void 0 : a.id) ?? null;
  }
  function bu(t, e, n) {
    const r = Gd(t, e), i = e.outer ?? n, a = (y) => +y.toFixed(3);
    if (e.subtend >= 360) {
      const y = (m) => `M ${a(m)} 0 A ${a(m)} ${a(m)} 0 1 1 ${a(-m)} 0 A ${a(m)} ${a(m)} 0 1 1 ${a(m)} 0 Z`;
      return r > 0 ? `${y(i)} ${y(r)}` : y(i);
    }
    const c = e.direction - e.subtend / 2, u = e.direction + e.subtend / 2, f = (y, m) => {
      const k = tc(y);
      return `${a(k.x * m)} ${a(k.y * m)}`;
    }, h = e.subtend > 180 ? 1 : 0, v = r > 0 ? `L ${f(u, r)} A ${a(r)} ${a(r)} 0 ${h} 0 ${f(c, r)}` : "L 0 0";
    return `M ${f(c, i)} A ${a(i)} ${a(i)} 0 ${h} 1 ${f(u, i)} ${v} Z`;
  }
  function Xd(t) {
    const { count: e, first: n = 0, clockwise: r = true, gap: i = 0, inner: a, outer: c, ring: u } = t;
    if (!(e >= 1)) return [];
    const f = 360 / e, h = t.prefix ?? (u ? `r${u}s` : "s");
    return Array.from({
      length: e
    }, (v, y) => {
      var _a2;
      const m = {
        id: ((_a2 = t.ids) == null ? void 0 : _a2[y]) ?? `${h}${y}`,
        direction: Wn(n + (r ? 1 : -1) * y * f),
        subtend: Math.max(0, f - i)
      };
      return a !== void 0 && (m.inner = a), c !== void 0 && (m.outer = c), u !== void 0 && (m.ring = u), m;
    });
  }
  function Lb(t, e = {}) {
    const n = [
      ...t
    ].map((a) => ({
      ...a,
      direction: Wn(a.direction)
    })).sort((a, c) => a.direction - c.direction), r = n.length, i = e.gap ?? 0;
    return n.map((a, c) => {
      const u = n[(c + r - 1) % r].direction, f = n[(c + 1) % r].direction, h = r === 1 ? 180 : Wn(a.direction - u) / 2, v = r === 1 ? 180 : Wn(f - a.direction) / 2, y = {
        id: a.id,
        direction: Wn(a.direction + (v - h) / 2),
        subtend: Math.max(0, h + v - i)
      };
      return e.inner !== void 0 && (y.inner = e.inner), e.outer !== void 0 && (y.outer = e.outer), e.ring !== void 0 && (y.ring = e.ring), y;
    });
  }
  const Ia = 10;
  function Ob(t, e, n = false, r = {}) {
    const i = Wn(t), a = tc(i), c = i <= Ia || i >= 360 - Ia, u = Math.abs(i - 180) <= Ia;
    if (n) {
      const E = i < 180;
      return {
        x: a.x * e,
        y: a.y * e,
        anchor: E ? "start" : "end",
        baseline: "middle",
        rotate: E ? i - 90 : i + 90,
        justify: "first",
        flow: "down"
      };
    }
    const f = {
      x: a.x * e,
      y: a.y * e,
      rotate: 0
    };
    if (c) return {
      ...f,
      anchor: "middle",
      baseline: "auto",
      justify: "bottom",
      flow: "up"
    };
    if (u) return {
      ...f,
      anchor: "middle",
      baseline: "hanging",
      justify: "top",
      flow: "down"
    };
    const h = i < 180, v = Math.abs(i - 90) <= 22.5 || Math.abs(i - 270) <= 22.5, y = i < 90 || i > 270, m = r.justify === "away" ? v ? "middle" : y ? "bottom" : "top" : "first", k = r.flow === "away" ? h ? "right" : "left" : m === "bottom" ? "up" : "down";
    return {
      ...f,
      anchor: h ? "start" : "end",
      baseline: "middle",
      justify: m,
      flow: k
    };
  }
  function Fb(t, e, n = {}) {
    if (!t.length) return Xd({
      ...n,
      count: e.length,
      ids: e
    });
    const r = [
      ...t
    ].map((E) => ({
      ...E,
      direction: Wn(E.direction)
    })).sort((E, b) => E.direction - b.direction), i = r.map((E, b) => {
      const M = r[(b + 1) % r.length], L = r.length === 1 ? 360 : Wn(M.direction - E.direction) || 360;
      return {
        from: E.direction,
        size: L,
        count: 0,
        share: 0
      };
    }), a = i.reduce((E, b) => E + b.size, 0);
    for (const E of i) E.share = e.length * E.size / a, E.count = Math.floor(E.share);
    let c = e.length - i.reduce((E, b) => E + b.count, 0);
    for (const E of [
      ...i
    ].sort((b, M) => M.share - M.count - (b.share - b.count))) {
      if (c-- <= 0) break;
      E.count++;
    }
    const u = r.map((E) => ({
      ...E,
      pinned: true
    }));
    let f = 0;
    for (const E of i) for (let b = 1; b <= E.count; b++) u.push({
      id: e[f++],
      direction: Wn(E.from + E.size * b / (E.count + 1)),
      pinned: false
    });
    u.sort((E, b) => E.direction - b.direction);
    const h = u.length;
    if (h === 1) return Lb(u, n);
    const v = (E) => Wn(u[(E + 1) % h].direction - u[E].direction) || 360, y = u.map((E, b) => v(b) / 2), m = u.map((E, b) => v((b + h - 1) % h) / 2);
    u.forEach((E, b) => {
      if (!E.pinned) return;
      const M = Math.min(m[b], y[b]);
      m[b] = y[b] = M, y[(b + h - 1) % h] = v((b + h - 1) % h) - M, m[(b + 1) % h] = v(b) - M;
    });
    const k = n.gap ?? 0;
    return u.map((E, b) => {
      const M = E.direction - m[b], L = E.direction + y[b], T = {
        id: E.id,
        direction: Wn((M + L) / 2),
        subtend: Math.max(0, L - M - k)
      };
      return n.inner !== void 0 && (T.inner = n.inner), n.outer !== void 0 && (T.outer = n.outer), n.ring !== void 0 && (T.ring = n.ring), T;
    });
  }
  function Nb(t, e, n, r = {}) {
    const i = r.gap ?? 4, a = r.step ?? 2, c = r.max ?? n + 240, u = (f) => {
      const h = t.map((v) => {
        const y = f - e;
        return {
          left: v.left + v.dx * y,
          right: v.right + v.dx * y,
          top: v.top + v.dy * y,
          bottom: v.bottom + v.dy * y
        };
      });
      for (let v = 0; v < h.length; v++) for (let y = v + 1; y < h.length; y++) {
        const m = h[v], k = h[y];
        if (m.left < k.right + i && k.left < m.right + i && m.top < k.bottom + i && k.top < m.bottom + i) return true;
      }
      return false;
    };
    for (let f = n; f < c; f += a) if (!u(f)) return f;
    return c;
  }
  const Db = 12;
  function ci(t, e = []) {
    const n = t.count ?? e.length, r = t.evenify === false ? 0 : t.evenify === "always" ? 1 / 0 : t.evenify === true || t.evenify === void 0 ? Db : t.evenify, i = n % 2 === 1 && n + 1 <= r ? n + 1 : n, a = Xd({
      ...t,
      count: i
    }), c = {};
    return a.forEach((u, f) => {
      const h = e[f];
      h && (c[u.id] = h);
    }), {
      kind: "pie",
      label: t.label,
      shape: {
        center: t.center ?? {
          radius: 12
        },
        slices: a
      },
      items: c,
      labels: t.labels ?? {
        radius: 60
      },
      ...t.note ? {
        note: t.note
      } : {}
    };
  }
  const wu = (t) => !!t && t.kind !== "linear";
  function Un(t, e) {
    var _a2;
    const n = e.lastIndexOf(".");
    if (n < 0 || t.items[e]) return t.items[e];
    const r = t.items[e.slice(0, n)], i = Number(e.slice(n + 1));
    return Number.isInteger(i) ? (_a2 = r == null ? void 0 : r.list) == null ? void 0 : _a2[i] : void 0;
  }
  Object.fromEntries(Array.from({
    length: 12
  }, (t, e) => [
    String(e === 0 ? 12 : e),
    e * 30
  ]));
  const fs = "back";
  function Ub(t, e, n = "Back") {
    if (t.keepShape) return t;
    const r = t.shape.slices.map((u) => t.items[u.id]).filter((u) => !!u), i = r.map((u, f) => `i${f}`), a = Fb([
      {
        id: fs,
        direction: e + 180
      }
    ], i), c = {
      [fs]: {
        label: n,
        action: fs
      }
    };
    return r.forEach((u, f) => c[i[f]] = u), {
      ...t,
      shape: {
        ...t.shape,
        slices: a
      },
      items: c
    };
  }
  const ku = {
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
  function _u(t) {
    return t ? Object.keys(ku).filter((e) => t[e]).map((e) => `${ku[e]}:${t[e]}`).join(";") : "";
  }
  const Bb = {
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
  class $b {
    constructor(e, n = {}) {
      this.pie = e, this.phase = "closed", this.current = null, this.targets = [], this.x = 0, this.y = 0, this.movedAt = 0, this.furthest = 0, this.sx = 0, this.sy = 0, this.visible = false, this.restX = 0, this.restY = 0, this.nudged = 0, this.policy = {
        ...Bb,
        ...n
      };
    }
    get open() {
      return this.phase !== "closed";
    }
    get pulled() {
      var _a2, _b2;
      const e = this.current;
      if (e === null || e === An) return 0;
      const n = (_a2 = Un(this.pie, e)) == null ? void 0 : _a2.pull;
      if (!n) return 1;
      const i = (((_b2 = this.pie.shape.slices.find((v) => v.id === e.split(".")[0])) == null ? void 0 : _b2.direction) ?? 0) * Math.PI / 180, a = (v, y) => v * Math.sin(i) - y * Math.cos(i), c = n.most ?? 1 / 0, [u, f] = [
        this.pullFrom(e),
        this.pie.shape.center.radius
      ], h = this.visible && Math.hypot(this.x, this.y) >= f ? a(this.x, this.y) - u : 0;
      return n.smooth ? Math.min(c, Math.max(0, 1 + h / (h > 0 ? n.step : Math.max(1, u - f)) + this.nudged / 10)) : Math.min(c, Math.max(1, 1 + Math.max(0, Math.floor(h / n.step)) + this.nudged));
    }
    pullFrom(e) {
      var _a2, _b2;
      const r = (((_a2 = this.pie.shape.slices.find((a) => a.id === e.split(".")[0])) == null ? void 0 : _a2.direction) ?? 0) * Math.PI / 180, i = this.targets.find((a) => a.id === e);
      return i ? Math.max(...[
        i.x,
        i.x + i.w
      ].flatMap((a) => [
        i.y,
        i.y + i.h
      ].map((c) => a * Math.sin(r) - c * Math.cos(r)))) : (((_b2 = this.pie.labels) == null ? void 0 : _b2.radius) ?? 60) + 40;
    }
    nudge(e) {
      const n = this.pulled;
      this.nudged += e, this.pulled === n && (this.nudged -= e);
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
    pointer(e, n, r) {
      this.motion(e - this.x, n - this.y, r);
    }
    motion(e, n, r) {
      if (this.phase === "closed") return;
      this.x += e, this.y += n, Math.hypot(this.x - this.restX, this.y - this.restY) > this.policy.stillRadius && (this.movedAt = r, this.restX = this.x, this.restY = this.y), this.clock(r), this.furthest = Math.max(this.furthest, Math.hypot(this.x, this.y));
      const i = this.policy.smoothing;
      this.sx = this.sx * i + e * (1 - i), this.sy = this.sy * i + n * (1 - i);
      const a = this.current;
      this.current = this.pick(), this.current !== a && (this.nudged = 0);
    }
    aim(e, n) {
      if (this.phase === "closed") return;
      const r = this.current;
      this.current = Al(this.pie.shape, e) ?? this.current, this.current !== r && (this.nudged = 0), this.visible = true, this.clock(n);
    }
    choices() {
      var _a2, _b2;
      const e = this.pie.shape.center.target ? [
        An
      ] : [];
      for (const n of this.pie.shape.slices) {
        const r = this.pie.items[n.id];
        n.enabled === false || !r || ((r.label || !((_a2 = r.list) == null ? void 0 : _a2.length)) && e.push(n.id), (_b2 = r.list) == null ? void 0 : _b2.forEach((i, a) => e.push(`${n.id}.${a}`)));
      }
      return e.filter((n) => this.choosable(n));
    }
    step(e, n) {
      if (this.phase === "closed") return;
      const r = this.choices();
      if (!r.length) return;
      const i = this.current === null ? -1 : r.indexOf(this.current);
      this.current = r[(i + e + r.length) % r.length] ?? this.current, this.nudged = 0, this.visible = true, this.clock(n);
    }
    choose(e) {
      if (this.phase === "closed") return null;
      this.clock(e);
      const n = this.current;
      return this.readable(n) ? this.stayToRead(n) : (this.close(), this.choosable(n) ? {
        chosen: n
      } : {
        cancelled: true
      });
    }
    tick(e) {
      this.clock(e);
    }
    pick() {
      if (this.pie.linear) return yu(this.targets, this.x, this.y);
      const e = this.pie.shape, n = () => Math.hypot(this.sx, this.sy) >= this.policy.minMotion ? Al(e, ec(this.sx, this.sy)) : this.current;
      switch (this.policy.selectBy) {
        case "direction":
          return n();
        case "both":
          return Math.hypot(this.x, this.y) < e.center.radius ? n() : this.byAngle();
        default:
          return this.byAngle();
      }
    }
    byAngle() {
      return yu(this.targets, this.x, this.y) ?? Ib(this.pie.shape, this.x, this.y);
    }
    choosable(e) {
      if (e === null) return false;
      if (e === An) return !!this.pie.shape.center.target;
      const n = Un(this.pie, e);
      return n && n.list && !n.label ? false : n ? !n.disabled && (!(n.readout || n.info) || !!n.submenu) : this.policy.chooseEmpty;
    }
    release(e) {
      if (this.clock(e), this.phase === "closed") return null;
      if (this.phase === "pressed" && this.furthest <= this.policy.clickRadius && (this.current !== An || !this.policy.clickChoosesCenter) && this.policy.stayOpenOnClick) return this.phase = "clicked", this.visible = true, null;
      const r = this.current;
      return this.readable(r) ? this.stayToRead(r) : (this.close(), this.choosable(r) ? {
        chosen: r
      } : {
        cancelled: true
      });
    }
    readable(e) {
      if (e === null || e === An) return false;
      const n = Un(this.pie, e);
      return !!n && !n.disabled && !!(n.info || n.readout) && !n.submenu;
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
  var Wb = re('<span class="state svelte-aa7qmt" aria-hidden="true"> </span>'), zb = re('<span class="mark svelte-aa7qmt" aria-hidden="true"> </span>'), Hb = re('<span tabindex="-1"><!> <!></span>'), qb = cr('<circle class="shadow svelte-aa7qmt"></circle>'), Vb = cr("<path></path>"), Yb = cr('<path class="lit svelte-aa7qmt"></path>'), jb = cr('<line class="edge svelte-aa7qmt"></line>'), Gb = cr("<line></line>"), Xb = cr('<line class="notch passed svelte-aa7qmt"></line>'), Kb = re("<div><!> <!></div>"), Jb = re('<span class="title svelte-aa7qmt"> </span>'), Zb = re("<span> </span>"), Qb = re('<div role="menu"><svg width="2" height="2" viewBox="-1 -1 2 2" overflow="visible" aria-hidden="true" class="svelte-aa7qmt"><defs><radialGradient gradientUnits="userSpaceOnUse" cx="0" cy="0"><stop offset="0"></stop><stop></stop><stop></stop><stop offset="1" stop-opacity="0"></stop></radialGradient></defs><!><!><!><!><!><!><circle></circle></svg> <!> <!> <!> <span class="spoken svelte-aa7qmt" aria-live="assertive"> </span> <span class="spoken svelte-aa7qmt" aria-live="polite"> </span></div>'), ew = cr('<svg class="virtual-pointer svelte-aa7qmt" width="13" height="20" viewBox="0 0 13 20" aria-hidden="true"><path d="M1 1 L1 16 L5 12 L8 19 L10 18 L7 11 L12 11 Z" fill="#000" stroke="#fff" stroke-width="1.2" stroke-linejoin="round"></path></svg>'), tw = re("<!>  <!>", 1);
  function Co(t, e) {
    _t(e, true);
    const n = ($, se = ua, Fe = ua, et = ua) => {
      const it = ue(() => se().radio ? "menuitemradio" : se().checked !== void 0 ? "menuitemcheckbox" : "menuitem");
      var Ke = Hb(), vt = P(Ke);
      {
        var wt = (kt) => {
          var fn = Wb(), jn = P(fn, true);
          _(fn), de(() => ne(jn, se().radio ? se().checked ? "\u25C9" : "\u25CB" : se().checked ? "\u2611" : "\u2610")), V(kt, fn);
        };
        Re(vt, (kt) => {
          o(it) !== "menuitem" && kt(wt);
        });
      }
      var Jt = A(vt, 1, true), Mt = A(Jt);
      {
        var Cn = (kt) => {
          var fn = zb(), jn = P(fn, true);
          _(fn), de((hn) => ne(jn, hn), [
            () => M(se())
          ]), V(kt, fn);
        }, g = ue(() => M(se()));
        Re(Mt, (kt) => {
          o(g) && kt(Cn);
        });
      }
      _(Ke), de((kt, fn) => {
        tt(Ke, 1, mr([
          "label",
          {
            entry: et(),
            current: o(I) === Fe(),
            off: se().disabled,
            readout: se().readout,
            info: se().info || se().readout,
            wrap: se().wrap
          }
        ]), "svelte-aa7qmt"), ce(Ke, "role", o(it)), ce(Ke, "aria-checked", o(it) === "menuitem" ? void 0 : !!se().checked), At(Ke, kt), ce(Ke, "aria-disabled", se().disabled || void 0), ce(Ke, "aria-haspopup", se().submenu ? "menu" : void 0), ce(Ke, "aria-roledescription", se().info || se().readout ? "information" : void 0), ce(Ke, "title", se().about), ce(Ke, "data-target", Fe()), ne(Jt, fn);
      }, [
        () => _u(se().colors),
        () => sn(se(), Fe())
      ]), Q("click", Ke, () => dr(Fe())), V($, Ke);
    }, r = {
      pie: "\u{1F967}",
      menu: "\u2630",
      command: ""
    };
    let i = It(e, "pressed", 3, true), a = It(e, "pinned", 3, false), c = It(e, "policy", 19, () => ({})), u = It(e, "shadow", 19, () => ({})), f = It(e, "lock", 3, false), h = It(e, "backSlice", 3, false), v = It(e, "title", 3, true), y = It(e, "describe", 3, true), m = It(e, "edgeSlide", 3, false), k = It(e, "marks", 3, r), E = It(e, "layout", 19, () => ({})), b = null;
    const M = ($) => {
      if (!k()) return "";
      const se = {
        ...r,
        ...k()
      };
      return $.submenu ? wu($.submenu) ? se.pie : se.menu : $.info || $.readout || $.disabled ? "" : se.command;
    };
    let L = X(Ot([]));
    const T = ue(() => o(L).length ? o(L)[o(L).length - 1].pie : e.pie), U = ue(() => o(L).length ? o(L)[o(L).length - 1].at : e.at);
    let S = {
      x: 0,
      y: 0
    }, I = X(null), O = X(false), H = X(0), W = X(0), me = 0, ve = X(void 0), Se = X(null);
    const ee = ue(() => {
      var _a2;
      return ((_a2 = o(T).labels) == null ? void 0 : _a2.radius) ?? 60;
    }), fe = ue(() => o(Se) && o(Se).pie === o(T) ? o(Se).radius : o(ee)), Ae = ue(() => e.radius ?? o(fe) + 44), he = ue(() => o(T).shape.center.radius), Le = ue(() => e.edge ?? o(he) + Math.max(12, (o(fe) - o(he)) * 0.55)), oe = ue(() => u().radius ?? o(fe) + 64), ge = ue(() => o(oe) + 96), we = ue(() => u().opacity ?? 0.72), Pe = ue(() => o(we) * 0.55), pe = ue(() => o(T).linear ? 4 : 10), z = ue(() => !!o(T).linear), Z = 96;
    let ye = X(Ot({
      top: -(o(fe) + 24),
      bottom: o(fe) + 24
    }));
    const ke = ($, se) => {
      const Fe = $ * Math.PI / 180;
      return {
        x: +(Math.sin(Fe) * se).toFixed(3),
        y: +(-Math.cos(Fe) * se).toFixed(3)
      };
    }, q = ue(() => o(T).shape.slices.length < 2 ? [] : o(T).shape.slices.map(($) => $.direction - $.subtend / 2)), Oe = ue(() => o(I) && o(I) !== An ? o(T).shape.slices.find(($) => ($.id === o(I) || o(I).startsWith(`${$.id}.`)) && !!o(T).items[$.id]) : void 0), He = `pie-shadow-${Math.random().toString(36).slice(2, 9)}`, je = {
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
    let K = null;
    function D($, se) {
      K && K.item !== $ && te(), !(!($ == null ? void 0 : $.preview) || $.disabled || (K == null ? void 0 : K.n) === se) && (K = {
        item: $,
        n: se
      }, $.preview(se));
    }
    function te() {
      var _a2, _b2;
      const $ = K;
      K = null, (_b2 = $ == null ? void 0 : (_a2 = $.item).preview) == null ? void 0 : _b2.call(_a2, null);
    }
    function ie() {
      var _a2;
      if (b) {
        if (R(H, b.pulled, true), b.open) {
          const $ = b.current && b.current !== An ? Un(o(T), b.current) : void 0;
          ($ == null ? void 0 : $.pull) && R(W, b.pullFrom(b.current), true), D($, o(H));
        }
        b.current !== o(I) && (R(I, b.current, true), (_a2 = e.onhighlight) == null ? void 0 : _a2.call(e, o(I), o(I) ? Un(o(T), o(I)) : void 0)), R(O, a() || b.visible, true);
      }
    }
    function Ie($, se = false) {
      var _a2, _b2;
      if (ie(), !!$) {
        if ("read" in $) {
          dn($.read);
          return;
        }
        if ("cancelled" in $ && !se && o(L).length && ($ = {
          chosen: fs
        }), "chosen" in $) {
          const Fe = $.chosen, et = Fe === An ? void 0 : Un(o(T), Fe);
          if ((et == null ? void 0 : et.preview) && ((K == null ? void 0 : K.item) !== et && D(et, 1), K = null), Fe === fs && o(L).length) {
            R(L, o(L).slice(0, -1).map((it, Ke, vt) => Ke === vt.length - 1 ? {
              ...it,
              at: {
                ...S
              }
            } : it), true), o(L).length || R(Ce, {
              ...S
            }, true), Gt(false);
            return;
          }
          if (et && wu(et.submenu)) {
            const it = o(T).shape.slices.find((Ke) => Ke.id === Fe.split(".")[0]);
            R(L, [
              ...o(L),
              {
                pie: h() ? Ub(et.submenu, (it == null ? void 0 : it.direction) ?? 0) : et.submenu,
                at: {
                  ...S
                }
              }
            ], true), Gt(false);
            return;
          }
          Wt(), R(L, [], true), Ze(), (_a2 = e.onchoose) == null ? void 0 : _a2.call(e, Fe, et);
          return;
        }
        Wt(), R(L, [], true), Ze(), (_b2 = e.oncancel) == null ? void 0 : _b2.call(e);
      }
    }
    let Ce = X(null);
    const st = ue(() => o(Ce) ?? e.at);
    let G = X(Ot({
      x: 0,
      y: 0
    }));
    const ae = ue(() => {
      const $ = (o(L).length ? o(U) : o(st)) ?? e.at;
      return $ ? {
        x: $.x + o(G).x,
        y: $.y + o(G).y
      } : null;
    });
    let Y = X(null), qe = false, De = false;
    const $e = () => typeof document < "u" && !!document.pointerLockElement;
    function ot() {
      var _a2, _b2;
      if ($e() || typeof document > "u") return;
      const $ = document.documentElement;
      try {
        const se = (_a2 = $.requestPointerLock) == null ? void 0 : _a2.call($);
        De = true, (_b2 = se == null ? void 0 : se.catch) == null ? void 0 : _b2.call(se, () => De = false);
      } catch {
        De = false;
      }
    }
    function Ze() {
      De && (De = false, typeof document < "u" && document.pointerLockElement === document.documentElement && document.exitPointerLock());
    }
    function j() {
      const $ = o(ae);
      b && $ && $e() && R(Y, {
        x: $.x + b.x,
        y: $.y + b.y
      }, true);
    }
    ft(() => (o(ae), vr(j), document.addEventListener("pointerlockchange", j), () => document.removeEventListener("pointerlockchange", j)));
    function xe($) {
      S = {
        x: $.clientX,
        y: $.clientY
      };
      const se = o(ae);
      if ($.clientX, $.clientY, !b || !se) return;
      const Fe = !!document.pointerLockElement;
      Fe ? b.motion($.movementX, $.movementY, $.timeStamp) : b.pointer($.clientX - se.x, $.clientY - se.y, $.timeStamp), R(Y, Fe ? {
        x: se.x + b.x,
        y: se.y + b.y
      } : null, true), ie();
    }
    function We($) {
      !b || a() || ($.preventDefault(), $.stopPropagation());
    }
    function Ve() {
      const $ = (et) => {
        et.preventDefault(), et.stopPropagation(), se();
      }, se = () => {
        window.removeEventListener("click", $, true), clearTimeout(Fe);
      };
      window.addEventListener("click", $, true);
      const Fe = setTimeout(se, 400);
    }
    function ct($) {
      !b || a() || ($.preventDefault(), $.stopPropagation(), b.press($.timeStamp), ie());
    }
    function gt($) {
      !b || a() || ($.preventDefault(), $.stopPropagation(), qe = false, $e() || R(Y, null), Ie(b.release($.timeStamp)), b || Ve());
    }
    const Me = /* @__PURE__ */ new Set(), _e = {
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
    function rt($) {
      Me.delete($.key);
    }
    function jt($) {
      var _a2, _b2;
      if (!b) return;
      if ($.key === "Escape") {
        $.preventDefault(), Ie(b.cancel(), true);
        return;
      }
      if (_e[$.key] && o(z)) {
        $.preventDefault(), $.stopPropagation(), b.step($.key === "ArrowDown" || $.key === "ArrowRight" ? 1 : -1, $.timeStamp), ie();
        return;
      }
      if (_e[$.key]) {
        $.preventDefault(), $.stopPropagation(), Me.add($.key);
        let et = 0, it = 0;
        for (const Ke of Me) et += _e[Ke][0], it += _e[Ke][1];
        (et || it) && b.aim(ec(et, it), $.timeStamp), ie();
        return;
      }
      if ($.key === "Tab") {
        $.preventDefault(), $.stopPropagation(), b.step($.shiftKey ? -1 : 1, $.timeStamp), ie();
        return;
      }
      if ($.key === "Enter" || $.key === " ") {
        $.preventDefault(), $.stopPropagation(), Ie(b.choose($.timeStamp), true);
        return;
      }
      if (($.key === "+" || $.key === "=" || $.key === "-") && o(I) && ((_a2 = Un(o(T), o(I))) == null ? void 0 : _a2.pull)) {
        $.preventDefault(), $.stopPropagation(), b.nudge($.key === "-" ? -1 : 1), ie();
        return;
      }
      const se = je[$.code];
      if (se === void 0) return;
      $.preventDefault();
      const Fe = se === "center" ? o(T).shape.center.target ? An : null : Al(o(T).shape, se);
      Fe && (Fe === An || o(T).items[Fe] && !((_b2 = o(T).items[Fe]) == null ? void 0 : _b2.disabled)) && Ie({
        chosen: Fe
      });
    }
    function yt() {
      b && (b.tick(performance.now()), ie(), o(O) || (me = requestAnimationFrame(yt)));
    }
    function Gt($ = i()) {
      if (Wt(), !e.at) return;
      R(G, {
        x: 0,
        y: 0
      }, true), R(Y, null), o(L).length || o(Ce) ? {
        ...S
      } : {
        ...e.at
      }, b = new $b(o(T), c());
      const se = performance.now();
      qe = $ && !a(), qe && !o(L).length && !o(Ce) && ({
        ...e.at
      }, f() && ot()), $ && !a() ? b.press(se) : b.openClicked(se), ie(), j(), window.addEventListener("pointermove", xe, true), window.addEventListener("pointerdown", ct, true), window.addEventListener("pointerup", gt, true), window.addEventListener("keydown", jt, true), window.addEventListener("keyup", rt, true);
      for (const Fe of [
        "mousedown",
        "mouseup",
        "click",
        "auxclick",
        "contextmenu"
      ]) window.addEventListener(Fe, We, true);
      o(O) || (me = requestAnimationFrame(yt));
    }
    function Wt() {
      if (te(), b = null, R(I, null), R(H, 0), R(O, false), !(typeof window > "u")) {
        cancelAnimationFrame(me), window.removeEventListener("pointermove", xe, true), window.removeEventListener("pointerdown", ct, true), window.removeEventListener("pointerup", gt, true), window.removeEventListener("keydown", jt, true), window.removeEventListener("keyup", rt, true);
        for (const $ of [
          "mousedown",
          "mouseup",
          "click",
          "auxclick",
          "contextmenu"
        ]) window.removeEventListener($, We, true);
        Me.clear();
      }
    }
    ft(() => (e.at, e.pie, a(), vr(() => {
      R(L, [], true), R(Ce, null), Gt();
    }), () => vr(Wt))), $l(() => {
      Wt(), Ze();
    }), ft(() => {
      if (!o(O) || !o(ve) || !e.at) return;
      const $ = o(ve), se = o(ae) ?? e.at, Fe = o(fe), et = requestAnimationFrame(() => {
        var _a2, _b2;
        if (!b) return;
        const it = (_a2 = o(T).labels) == null ? void 0 : _a2.fit;
        if (it && !o(z)) {
          const vt = [
            ...$.querySelectorAll(".group[data-dir]")
          ].map((Mt) => {
            const Cn = Mt.getBoundingClientRect(), g = tc(Number(Mt.dataset.dir));
            return {
              left: Cn.left - se.x,
              right: Cn.right - se.x,
              top: Cn.top - se.y,
              bottom: Cn.bottom - se.y,
              dx: g.x,
              dy: g.y
            };
          }), wt = typeof it == "object" ? it : {}, Jt = Nb(vt, Fe, o(ee), wt);
          if (Jt !== Fe) {
            R(Se, {
              pie: o(T),
              radius: Jt
            });
            return;
          }
        }
        const Ke = [
          ...$.querySelectorAll(".group")
        ].map((vt) => vt.getBoundingClientRect());
        if (Ke.length) {
          const vt = o(z) ? -1 / 0 : o(Le), wt = Math.round(Math.min(-vt, ...Ke.map((Mt) => Mt.top - se.y))), Jt = Math.round(Math.max(vt, ...Ke.map((Mt) => Mt.bottom - se.y)));
          (wt !== o(ye).top || Jt !== o(ye).bottom) && R(ye, {
            top: wt,
            bottom: Jt
          }, true);
        }
        if (Ke.length && !o(G).x && !o(G).y && !qt && typeof innerWidth == "number") {
          const wt = (_b2 = $.querySelector(".title")) == null ? void 0 : _b2.getBoundingClientRect(), Mt = y() && (!!o(T).note || Object.values(o(T).items).some((gn) => gn == null ? void 0 : gn.about)) ? [
            ...Ke,
            {
              left: se.x,
              right: se.x,
              top: se.y + o(ye).bottom + o(pe),
              bottom: se.y + o(ye).bottom + o(pe) + Z
            }
          ] : [
            ...Ke
          ];
          wt && Mt.push({
            left: se.x - wt.width / 2,
            right: se.x + wt.width / 2,
            top: se.y + o(ye).top - o(pe) - wt.height,
            bottom: se.y + o(ye).top - o(pe)
          });
          const Cn = Math.min(...Mt.map((gn) => gn.left)), g = Math.max(...Mt.map((gn) => gn.right)), kt = Math.min(...Mt.map((gn) => gn.top)), fn = Math.max(...Mt.map((gn) => gn.bottom)), jn = Cn < 4 ? 4 - Cn : g > innerWidth - 4 ? innerWidth - 4 - g : 0, hn = kt < 4 ? 4 - kt : fn > innerHeight - 4 ? innerHeight - 4 - fn : 0;
          if (jn || hn) {
            const gn = {
              x: Math.round(jn),
              y: Math.round(hn)
            };
            m() ? Qe(gn) : R(G, gn, true);
            return;
          }
        }
        b.targets = [
          ...$.querySelectorAll("[data-target]")
        ].map((vt) => {
          const wt = vt.getBoundingClientRect();
          return {
            id: vt.dataset.target ?? "",
            x: wt.left - se.x,
            y: wt.top - se.y,
            w: wt.width,
            h: wt.height
          };
        });
      });
      return () => cancelAnimationFrame(et);
    });
    let qt = false;
    function Qe($) {
      qt = true;
      const se = performance.now(), Fe = 180, et = (it) => {
        const Ke = Math.min(1, (it - se) / Fe), vt = 1 - (1 - Ke) ** 3;
        R(G, {
          x: Math.round($.x * vt),
          y: Math.round($.y * vt)
        }, true);
        const wt = o(ae);
        b && wt && $e() && R(Y, {
          x: wt.x + b.x,
          y: wt.y + b.y
        }, true), Ke < 1 && b ? requestAnimationFrame(et) : qt = false;
      };
      requestAnimationFrame(et);
    }
    const sn = ($, se) => {
      var _a2;
      return ((_a2 = $ == null ? void 0 : $.pull) == null ? void 0 : _a2.text) && o(I) === se && o(H) ? $.pull.text(o(H)) : $ == null ? void 0 : $.label;
    }, yn = ue(() => {
      const $ = o(I) && o(I) !== An ? Un(o(T), o(I)) : void 0, se = ($ == null ? void 0 : $.pull) && o(T).shape.slices.find((it) => {
        var _a2;
        return it.id === ((_a2 = o(I)) == null ? void 0 : _a2.split(".")[0]);
      });
      if (!($ == null ? void 0 : $.pull) || !se) return [];
      const { step: Fe, most: et = 1 / 0 } = $.pull;
      return Array.from({
        length: Math.max(0, Math.min(et, Math.floor(o(H)) + Math.ceil(120 / Fe), 400) - 1)
      }, (it, Ke) => {
        const vt = ke(se.direction, o(W) + (Ke + 1) * Fe), [wt, Jt] = [
          ke(se.direction + 90, 1).x,
          ke(se.direction + 90, 1).y
        ], Mt = (Ke + 2) % 10 && Fe < 10 ? 4 : 9;
        return {
          x1: vt.x - wt * Mt,
          y1: vt.y - Jt * Mt,
          x2: vt.x + wt * Mt,
          y2: vt.y + Jt * Mt,
          passed: Ke + 2 <= o(H)
        };
      });
    }), Qt = ue(() => {
      var _a2;
      const $ = o(I) && o(I) !== An ? Un(o(T), o(I)) : void 0, se = ((_a2 = $ == null ? void 0 : $.pull) == null ? void 0 : _a2.smooth) && o(T).shape.slices.find((Fe) => {
        var _a3;
        return Fe.id === ((_a3 = o(I)) == null ? void 0 : _a3.split(".")[0]);
      });
      return !($ == null ? void 0 : $.pull) || !se ? null : {
        a: ke(se.direction, o(he)),
        b: ke(se.direction, o(H) <= 1 ? o(he) + (o(W) - o(he)) * o(H) : o(W) + (o(H) - 1) * $.pull.step)
      };
    });
    let bn = X(null), Xt = X(0);
    ft(() => {
      o(kn), o(ae), o(G);
      const $ = o(bn);
      if (!$ || typeof innerWidth != "number") return;
      const se = requestAnimationFrame(() => {
        const Fe = $.getBoundingClientRect(), et = 4, it = Fe.left - o(Xt), Ke = Fe.right - o(Xt);
        R(Xt, it < et ? et - it : Ke > innerWidth - et ? innerWidth - et - Ke : 0, true);
      });
      return () => cancelAnimationFrame(se);
    });
    const wn = ue(() => {
      var _a2;
      return o(I) && o(I) !== An ? ((_a2 = Un(o(T), o(I))) == null ? void 0 : _a2.about) ?? "" : "";
    }), kn = ue(() => o(wn) || (o(I) ? "" : o(T).note ?? ""));
    function dr($) {
      var _a2;
      const se = Un(o(T), $);
      !a() || !se || se.disabled || ((se.info || se.readout) && !se.submenu ? dn($) : (_a2 = e.onchoose) == null ? void 0 : _a2.call(e, $, se));
    }
    function mn($) {
      const se = {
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
      }[$.anchor], Fe = {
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
      }[$.justify], it = $.flow === "up" || $.flow === "down" ? {
        start: "flex-start",
        middle: "center",
        end: "flex-end"
      }[$.anchor] : {
        first: "flex-start",
        top: "flex-start",
        middle: "center",
        bottom: "flex-end"
      }[$.justify];
      return {
        translate: `${se[0]} ${Fe[0]}`,
        origin: `${se[1]} ${Fe[1]}`,
        align: it
      };
    }
    const at = ($) => ($ ?? "").replace(/\s*\n\s*/g, " "), Ne = ($) => $ ? $.submenu ? ", submenu" : $.info || $.readout ? ", information" : $.disabled ? ", unavailable" : $.radio || $.checked !== void 0 ? $.checked ? ", checked" : ", not checked" : "" : "";
    let Vt = X("");
    function dn($) {
      var _a2;
      const se = Un(o(T), $), Fe = [
        at(se == null ? void 0 : se.label),
        se == null ? void 0 : se.about
      ].filter(Boolean).join(". ");
      R(Vt, o(Vt) === Fe ? `${Fe} ` : Fe, true), (_a2 = e.onread) == null ? void 0 : _a2.call(e, $, se);
    }
    var on = tw(), fi = bt(on);
    {
      var Yn = ($) => {
        const se = ue(() => o(ae) ?? e.at);
        var Fe = Qb();
        let et;
        var it = P(Fe), Ke = P(it), vt = P(Ke), wt = P(vt);
        At(wt, "", {}, {
          "stop-color": "var(--pie-shadow)"
        });
        var Jt = A(wt);
        At(Jt, "", {}, {
          "stop-color": "var(--pie-shadow)"
        });
        var Mt = A(Jt);
        At(Mt, "", {}, {
          "stop-color": "var(--pie-shadow)"
        });
        var Cn = A(Mt);
        At(Cn, "", {}, {
          "stop-color": "var(--pie-shadow)"
        }), _(vt), _(Ke);
        var g = A(Ke);
        {
          var kt = (Je) => {
            var Ge = qb();
            de(() => {
              ce(Ge, "r", o(ge)), ce(Ge, "fill", `url(#${He})`);
            }), V(Je, Ge);
          };
          Re(g, (Je) => {
            o(z) || Je(kt);
          });
        }
        var fn = A(g);
        {
          var jn = (Je) => {
            var Ge = zn(), Ct = bt(Ge);
            lt(Ct, 17, () => o(T).shape.slices, (In) => In.id, (In, Sn) => {
              const jr = ue(() => o(T).items[o(Sn).id]);
              var Gn = Vb();
              de((hr) => {
                var _a2;
                ce(Gn, "d", hr), ce(Gn, "data-slot", o(Sn).id), tt(Gn, 0, mr([
                  "hit",
                  {
                    off: !o(jr) || o(Sn).enabled === false || ((_a2 = o(jr)) == null ? void 0 : _a2.disabled)
                  }
                ]), "svelte-aa7qmt");
              }, [
                () => bu(o(T).shape, o(Sn), o(Ae))
              ]), Q("click", Gn, () => dr(o(Sn).id)), V(In, Gn);
            }), V(Je, Ge);
          };
          Re(fn, (Je) => {
            a() && !o(z) && Je(jn);
          });
        }
        var hn = A(fn);
        {
          var gn = (Je) => {
            var Ge = Yb();
            de((Ct) => ce(Ge, "d", Ct), [
              () => bu(o(T).shape, o(Oe), o(Le))
            ]), V(Je, Ge);
          };
          Re(hn, (Je) => {
            o(Oe) && !o(z) && Je(gn);
          });
        }
        var F = A(hn);
        lt(F, 17, () => o(z) ? [] : o(q), ro, (Je, Ge) => {
          const Ct = ue(() => ke(o(Ge), o(he))), In = ue(() => ke(o(Ge), o(Le)));
          var Sn = jb();
          de(() => {
            ce(Sn, "x1", o(Ct).x), ce(Sn, "y1", o(Ct).y), ce(Sn, "x2", o(In).x), ce(Sn, "y2", o(In).y);
          }), V(Je, Sn);
        });
        var be = A(F);
        lt(be, 17, () => o(yn), ro, (Je, Ge) => {
          var Ct = Gb();
          de(() => {
            ce(Ct, "x1", o(Ge).x1), ce(Ct, "y1", o(Ge).y1), ce(Ct, "x2", o(Ge).x2), ce(Ct, "y2", o(Ge).y2), tt(Ct, 0, mr([
              "notch",
              {
                passed: o(Ge).passed
              }
            ]), "svelte-aa7qmt");
          }), V(Je, Ct);
        });
        var Ye = A(be);
        {
          var ut = (Je) => {
            var Ge = Xb();
            de(() => {
              ce(Ge, "x1", o(Qt).a.x), ce(Ge, "y1", o(Qt).a.y), ce(Ge, "x2", o(Qt).b.x), ce(Ge, "y2", o(Qt).b.y);
            }), V(Je, Ge);
          };
          Re(Ye, (Je) => {
            o(Qt) && Je(ut);
          });
        }
        var Tt = A(Ye);
        _(it);
        var ze = A(it, 2);
        lt(ze, 17, () => o(T).shape.slices, (Je) => Je.id, (Je, Ge) => {
          const Ct = ue(() => o(T).items[o(Ge).id]);
          var In = zn(), Sn = bt(In);
          {
            var jr = (Gn) => {
              const hr = ue(() => {
                var _a2;
                return Ob(o(Ge).direction, o(fe), (_a2 = o(T).labels) == null ? void 0 : _a2.rotate, {
                  ...E(),
                  ...o(T).labels,
                  ...o(Ct).layout
                });
              }), ji = ue(() => mn(o(hr)));
              var Cr = Kb();
              let Fs;
              var Gr = P(Cr);
              {
                var hi = (nr) => {
                  n(nr, () => o(Ct), () => o(Ge).id, () => false);
                };
                Re(Gr, (nr) => {
                  o(Ct).label && nr(hi);
                });
              }
              var Ns = A(Gr, 2);
              lt(Ns, 17, () => o(Ct).list ?? [], ro, (nr, Zo, pi) => {
                n(nr, () => o(Zo), () => `${o(Ge).id}.${pi}`, () => true);
              }), _(Cr), de(() => {
                tt(Cr, 1, mr([
                  "group",
                  `flow-${o(hr).flow}`
                ]), "svelte-aa7qmt"), ce(Cr, "data-dir", o(Ge).direction), Fs = At(Cr, "", Fs, {
                  left: `${o(hr).x ?? ""}px`,
                  top: `${o(hr).y ?? ""}px`,
                  translate: o(ji).translate,
                  "transform-origin": o(ji).origin,
                  "align-items": o(z) ? "stretch" : o(ji).align,
                  transform: o(hr).rotate ? `rotate(${o(hr).rotate}deg)` : void 0
                });
              }), V(Gn, Cr);
            };
            Re(Sn, (Gn) => {
              var _a2;
              o(Ct) && (o(Ct).label || ((_a2 = o(Ct).list) == null ? void 0 : _a2.length)) && Gn(jr);
            });
          }
          V(Je, In);
        });
        var Tn = A(ze, 2);
        {
          var ht = (Je) => {
            var Ge = Jb();
            let Ct;
            var In = P(Ge, true);
            _(Ge), de(() => {
              Ct = At(Ge, "", Ct, {
                "--t": `${o(ye).top - o(pe)}px`
              }), ne(In, o(T).label);
            }), V(Je, Ge);
          };
          Re(Tn, (Je) => {
            v() && o(T).label && Je(ht);
          });
        }
        var Zt = A(Tn, 2);
        {
          var Et = (Je) => {
            var Ge = Zb();
            let Ct;
            var In = P(Ge, true);
            _(Ge), ln(Ge, (Sn) => R(bn, Sn), () => o(bn)), de(() => {
              tt(Ge, 1, mr([
                "about",
                {
                  note: !o(wn)
                }
              ]), "svelte-aa7qmt"), Ct = At(Ge, "", Ct, {
                "--d": `${o(ye).bottom + o(pe)}px`,
                "--dw": "416px",
                "--dh": "96px",
                "--ds": `${o(Xt) ?? ""}px`
              }), ne(In, o(kn));
            }), V(Je, Ge);
          };
          Re(Zt, (Je) => {
            y() && o(kn) && Je(Et);
          });
        }
        var en = A(Zt, 2), fr = P(en, true);
        _(en);
        var _n = A(en, 2), Rn = P(_n, true);
        _(_n), _(Fe), ln(Fe, (Je) => R(ve, Je), () => o(ve)), de((Je, Ge) => {
          tt(Fe, 1, mr([
            "pie",
            {
              pinned: a(),
              linear: o(z)
            }
          ]), "svelte-aa7qmt"), et = At(Fe, Je, et, {
            left: `${o(se).x ?? ""}px`,
            top: `${o(se).y ?? ""}px`
          }), ce(Fe, "aria-label", o(T).label ?? "Pie menu"), ce(vt, "id", He), ce(vt, "r", o(ge)), ce(wt, "stop-opacity", o(Pe)), ce(Jt, "offset", 0.55 * o(fe) / o(ge)), ce(Jt, "stop-opacity", o(Pe)), ce(Mt, "offset", o(oe) / o(ge)), ce(Mt, "stop-opacity", o(we)), ce(Tt, "r", o(z) ? 0 : o(he)), tt(Tt, 0, mr([
            "center",
            {
              current: o(I) === An,
              target: o(T).shape.center.target
            }
          ]), "svelte-aa7qmt"), ne(fr, Ge), ne(Rn, o(Vt));
        }, [
          () => _u({
            ...e.colors,
            ...o(T).colors
          }),
          () => o(I) === An ? "Centre" : o(I) ? `${at(sn(Un(o(T), o(I)), o(I)))}${Ne(Un(o(T), o(I)))}${o(wn) ? `. ${o(wn)}` : ""}` : ""
        ]), V($, Fe);
      };
      Re(fi, ($) => {
        e.at && o(O) && $(Yn);
      });
    }
    var Yr = A(fi, 2);
    {
      var br = ($) => {
        var se = ew();
        let Fe;
        de(() => Fe = At(se, "", Fe, {
          left: `${o(Y).x ?? ""}px`,
          top: `${o(Y).y ?? ""}px`
        })), V($, se);
      };
      Re(Yr, ($) => {
        o(Y) && $(br);
      });
    }
    V(t, on), St();
  }
  rn([
    "click"
  ]);
  var nw = cr('<rect height="1"></rect>'), rw = cr('<svg class="svg-pointer svelte-psqoir" data-part="pointer" aria-hidden="true" shape-rendering="crispEdges"></svg>');
  function iw(t, e) {
    _t(e, true);
    let n = It(e, "hotX", 3, 0), r = It(e, "hotY", 3, 0), i = It(e, "at", 19, () => ({
      x: 0,
      y: 0
    })), a = It(e, "scale", 3, 1), c = It(e, "dark", 3, "#000"), u = It(e, "light", 3, "#fff"), f = X(Ot(i().x)), h = X(Ot(i().y));
    const v = ue(() => {
      const b = [];
      return e.rows.forEach((M, L) => {
        let T = 0;
        for (; T < M.length; ) {
          const U = M[T];
          if (U !== "X" && U !== ".") {
            T++;
            continue;
          }
          let S = T;
          for (; S < M.length && M[S] === U; ) S++;
          b.push({
            x: T,
            y: L,
            w: S - T,
            dark: U === "X"
          }), T = S;
        }
      }), b;
    }), y = ue(() => Math.max(...e.rows.map((b) => b.length)));
    function m(b) {
      R(f, b.clientX, true), R(h, b.clientY, true);
    }
    var k = rw();
    Pn("pointermove", Hr, m), Pn("pointerdown", Hr, m);
    let E;
    lt(k, 21, () => o(v), ro, (b, M) => {
      var L = nw();
      de(() => {
        ce(L, "x", o(M).x), ce(L, "y", o(M).y), ce(L, "width", o(M).w), ce(L, "fill", o(M).dark ? c() : u());
      }), V(b, L);
    }), _(k), de(() => {
      ce(k, "width", o(y) * a()), ce(k, "height", e.rows.length * a()), ce(k, "viewBox", `0 0 ${o(y) ?? ""} ${e.rows.length ?? ""}`), E = At(k, "", E, {
        left: `${o(f) - n() * a()}px`,
        top: `${o(h) - r() * a()}px`
      });
    }), V(t, k), St();
  }
  const Su = {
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
  function Ir(t) {
    const e = Ts[t];
    return {
      label: e.label,
      about: e.disabled ? [
        `${e.label}: not ready yet`,
        Su[t]
      ].filter(Boolean).join(`
`) : [
        `${e.label}, ${jl(e)}`,
        Su[t]
      ].filter(Boolean).join(`
`),
      action: t,
      ...e.disabled ? {
        disabled: true
      } : {}
    };
  }
  const La = (t) => ((90 - t) % 360 + 360) % 360;
  function sw() {
    const t = ci({
      count: 6,
      first: La(270),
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
    ].map(Ir)), e = ci({
      count: 6,
      first: La(270),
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
    ].map(Ir));
    return ci({
      count: 8,
      first: La(0),
      clockwise: false,
      label: "Tools",
      note: `Every tool, around the pointer:
point at one and let go,
or flick without looking`
    }, [
      Ir("road"),
      Ir("bulldoze"),
      {
        label: "Zone",
        about: "Zones, police, fire, query",
        submenu: t
      },
      Ir("wire"),
      Ir("rail"),
      Ir("chalk"),
      {
        label: "Build",
        about: "Power, ports, stadium, park",
        submenu: e
      },
      Ir("eraser")
    ]);
  }
  var ow = re('<div class="instant-tip svelte-g597px" role="tooltip"> </div>');
  function aw(t, e) {
    _t(e, true);
    let n = X(null), r = X(0), i = X(0);
    ft(() => {
      if (Mn.text, Mn.x, Mn.y, !o(n) || !Mn.text) return;
      const f = o(n).getBoundingClientRect();
      R(r, Math.max(6, Math.min(innerWidth - f.width - 6, Mn.x - f.width / 2)), true), R(i, Mn.y + f.height > innerHeight - 6 ? Math.max(6, Mn.below - f.height - 6) : Mn.y, true);
    });
    var a = zn(), c = bt(a);
    {
      var u = (f) => {
        var h = ow();
        let v;
        var y = P(h, true);
        _(h), ln(h, (m) => R(n, m), () => o(n)), de(() => {
          v = At(h, "", v, {
            left: `${o(r) ?? ""}px`,
            top: `${o(i) ?? ""}px`
          }), ne(y, Mn.text);
        }), V(f, h);
      };
      Re(c, (f) => {
        Mn.text && f(u);
      });
    }
    V(t, a), St();
  }
  const Wr = Ot({
    open: 0,
    x: 0,
    y: 0
  });
  if (typeof window < "u") {
    const t = (e) => {
      Wr.x = e.clientX, Wr.y = e.clientY;
    };
    addEventListener("pointermove", t, {
      capture: true,
      passive: true
    }), addEventListener("pointerdown", t, {
      capture: true,
      passive: true
    });
  }
  function Ro() {
    return vr(() => Wr.open++), () => {
      vr(() => Wr.open = Math.max(0, Wr.open - 1));
    };
  }
  const Io = typeof location > "u" ? false : new URLSearchParams(location.search).get("lock") === "1", lw = new Intl.NumberFormat("en-US", {
    maximumFractionDigits: 0
  }), Kd = new Intl.NumberFormat("en-US", {
    maximumFractionDigits: 0
  }), Dr = (t) => (t < 0 ? "-$" : "$") + lw.format(Math.abs(t)), hs = (t) => Kd.format(t), xu = (t) => (t > 0 ? "+" : "") + Kd.format(t), cw = [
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
  ], nc = (t, e) => `${cw[t] ?? ""} ${e}`;
  var uw = re('<p class="waiting svelte-16u5g1o" role="status">The year is waiting for its budget.</p>'), dw = re('<div class="service indent svelte-16u5g1o"><label class="slider svelte-16u5g1o"><span class="name svelte-16u5g1o"> </span> <input type="range" min="0" max="100" step="1" class="svelte-16u5g1o"/> <span class="num svelte-16u5g1o"> </span></label> <div class="detail svelte-16u5g1o"> </div></div>'), fw = re('<button type="button" class="svelte-16u5g1o">Cancel</button>'), hw = re('<div data-panel-body="budget"><!> <section class="group"><h3 class="group-title">Taxes</h3> <label class="slider indent svelte-16u5g1o"><span class="name svelte-16u5g1o">Tax rate:</span> <input type="range" min="0" max="20" step="1" class="svelte-16u5g1o"/> <span class="num svelte-16u5g1o"> </span></label></section> <section class="group"><h3 class="group-title">Funding</h3> <!></section> <section class="group"><h3 class="group-title">This year</h3> <dl class="rows"><dt>Taxes collected</dt> <dd> </dd> <dt>Cash flow</dt> <dd> </dd> <dt>Previous funds</dt> <dd> </dd> <dt>Current funds</dt> <dd> </dd></dl></section> <div class="controls svelte-16u5g1o"><label class="check svelte-16u5g1o"><input type="checkbox"/> Auto-budget</label> <label class="check svelte-16u5g1o"><input type="checkbox"/> Pause</label></div> <div class="actions svelte-16u5g1o"><!> <button type="button" class="continue svelte-16u5g1o"> </button></div></div>');
  function pw(t, e) {
    _t(e, true);
    const n = ue(mb), r = ue(() => J.simPaused), i = () => void Bt.dispatch("sim.toggle-pause", {
      source: "panel"
    });
    function a() {
      o(n).waiting && Yd(), J.simPaused && i();
    }
    var c = hw(), u = P(c);
    {
      var f = (pe) => {
        var z = uw();
        V(pe, z);
      };
      Re(u, (pe) => {
        o(n).waiting && pe(f);
      });
    }
    var h = A(u, 2), v = A(P(h), 2), y = A(P(v), 2);
    $t(y);
    var m = A(y, 2), k = P(m);
    _(m), _(v), _(h);
    var E = A(h, 2), b = A(P(E), 2);
    lt(b, 16, () => qd, (pe) => pe, (pe, z) => {
      const Z = ue(() => o(n)[z]);
      var ye = dw(), ke = P(ye), q = P(ke), Oe = P(q);
      _(q);
      var He = A(q, 2);
      $t(He);
      var je = A(He, 2), K = P(je);
      _(je), _(ke);
      var D = A(ke, 2), te = P(D);
      _(D), _(ye), de((ie, Ie, Ce, st) => {
        ne(Oe, `${pb[z] ?? ""}:`), qn(He, ie), ne(K, `${Ie ?? ""}%`), ne(te, `${Ce ?? ""} of ${st ?? ""} requested`);
      }, [
        () => Math.round(o(Z).percent * 100),
        () => Math.round(o(Z).percent * 100),
        () => Dr(o(Z).granted),
        () => Dr(o(Z).requested)
      ]), Q("input", He, (ie) => Vd(z, Number(ie.currentTarget.value) / 100)), V(pe, ye);
    }), _(E);
    var M = A(E, 2), L = A(P(M), 2), T = A(P(L), 2), U = P(T, true);
    _(T);
    var S = A(T, 4);
    let I;
    var O = P(S, true);
    _(S);
    var H = A(S, 4), W = P(H, true);
    _(H);
    var me = A(H, 4), ve = P(me, true);
    _(me), _(L), _(M);
    var Se = A(M, 2), ee = P(Se), fe = P(ee);
    $t(fe), nn(), _(ee);
    var Ae = A(ee, 2), he = P(Ae);
    $t(he), nn(), _(Ae), _(Se);
    var Le = A(Se, 2), oe = P(Le);
    {
      var ge = (pe) => {
        var z = fw();
        Q("click", z, function(...Z) {
          yb == null ? void 0 : yb.apply(this, Z);
        }), V(pe, z);
      };
      Re(oe, (pe) => {
        o(n).waiting && pe(ge);
      });
    }
    var we = A(oe, 2), Pe = P(we, true);
    _(we), _(Le), _(c), de((pe, z, Z, ye) => {
      qn(y, o(n).tax), ne(k, `${o(n).tax ?? ""}%`), ne(U, pe), I = tt(S, 1, "", null, I, {
        negative: o(n).cashFlow < 0,
        positive: o(n).cashFlow > 0
      }), ne(O, z), ne(W, Z), ne(ve, ye), $n(fe, o(n).auto), $n(he, o(r)), we.disabled = !o(r) && !o(n).waiting, ne(Pe, o(n).waiting ? "Accept and continue" : "Continue");
    }, [
      () => Dr(o(n).collected),
      () => Dr(o(n).cashFlow),
      () => Dr(o(n).previous),
      () => Dr(o(n).current)
    ]), Q("input", y, (pe) => Ql(Number(pe.currentTarget.value))), Q("change", fe, (pe) => gb(pe.currentTarget.checked)), Q("change", he, i), Q("click", we, a), V(t, c), St();
  }
  rn([
    "input",
    "change",
    "click"
  ]);
  const Ci = "/tmp/micropolis-scratch.cty";
  function Jd(t) {
    const e = t.FS;
    if (!e) throw new Error("the engine was built without its file system exported (makefile EXPORTED_RUNTIME_METHODS)");
    try {
      e.mkdir("/tmp");
    } catch {
    }
    return e;
  }
  function lo(t, e) {
    const n = Jd(t);
    if (!e.saveFile(Ci)) throw new Error("the engine could not save the city");
    const r = n.readFile(Ci).slice();
    return n.unlink(Ci), r;
  }
  function Pl(t, e, n) {
    const r = Jd(t);
    r.writeFile(Ci, n);
    const i = e.loadCity(Ci);
    return r.unlink(Ci), i;
  }
  const mw = "micropolis", Lo = "cities";
  function gw() {
    return new Promise((t, e) => {
      const n = indexedDB.open(mw, 1);
      n.onupgradeneeded = () => {
        n.result.objectStoreNames.contains(Lo) || n.result.createObjectStore(Lo, {
          keyPath: "id"
        });
      }, n.onsuccess = () => t(n.result), n.onerror = () => e(n.error);
    });
  }
  async function zo(t, e) {
    const n = await gw();
    try {
      return await new Promise((r, i) => {
        const a = e(n.transaction(Lo, t).objectStore(Lo));
        a.onsuccess = () => r(a.result), a.onerror = () => i(a.error);
      });
    } finally {
      n.close();
    }
  }
  async function vw() {
    return (await zo("readonly", (e) => e.getAll())).map(({ bytes: e, game: n, ...r }) => r).sort((e, n) => n.savedAt - e.savedAt);
  }
  async function yw(t) {
    const e = {
      ...t,
      id: t.id ?? crypto.randomUUID(),
      savedAt: Date.now()
    };
    await zo("readwrite", (a) => a.put(e));
    const { bytes: n, game: r, ...i } = e;
    return i;
  }
  async function Oa(t) {
    return zo("readonly", (e) => e.get(t));
  }
  async function bw(t) {
    await zo("readwrite", (e) => e.delete(t));
  }
  function Ks(t, e) {
    const n = URL.createObjectURL(new Blob([
      t
    ], {
      type: "application/octet-stream"
    })), r = document.createElement("a");
    r.href = n, r.download = e, r.click(), setTimeout(() => URL.revokeObjectURL(n), 1e3);
  }
  const ww = (t) => `${t.trim().replace(/[^A-Za-z0-9]+/g, "-").replace(/^-|-$/g, "") || "city"}.cty`, rc = Symbol.for("yaml.alias"), Ml = Symbol.for("yaml.document"), zr = Symbol.for("yaml.map"), Zd = Symbol.for("yaml.pair"), yr = Symbol.for("yaml.scalar"), zi = Symbol.for("yaml.seq"), tr = Symbol.for("yaml.node.type"), Hi = (t) => !!t && typeof t == "object" && t[tr] === rc, Ms = (t) => !!t && typeof t == "object" && t[tr] === Ml, Cs = (t) => !!t && typeof t == "object" && t[tr] === zr, un = (t) => !!t && typeof t == "object" && t[tr] === Zd, Ht = (t) => !!t && typeof t == "object" && t[tr] === yr, Rs = (t) => !!t && typeof t == "object" && t[tr] === zi;
  function an(t) {
    if (t && typeof t == "object") switch (t[tr]) {
      case zr:
      case zi:
        return true;
    }
    return false;
  }
  function cn(t) {
    if (t && typeof t == "object") switch (t[tr]) {
      case rc:
      case zr:
      case yr:
      case zi:
        return true;
    }
    return false;
  }
  const Qd = (t) => (Ht(t) || an(t)) && !!t.anchor, ei = Symbol("break visit"), kw = Symbol("skip children"), ps = Symbol("remove node");
  function qi(t, e) {
    const n = _w(e);
    Ms(t) ? Ei(null, t.contents, n, Object.freeze([
      t
    ])) === ps && (t.contents = null) : Ei(null, t, n, Object.freeze([]));
  }
  qi.BREAK = ei;
  qi.SKIP = kw;
  qi.REMOVE = ps;
  function Ei(t, e, n, r) {
    const i = Sw(t, e, n, r);
    if (cn(i) || un(i)) return xw(t, r, i), Ei(t, i, n, r);
    if (typeof i != "symbol") {
      if (an(e)) {
        r = Object.freeze(r.concat(e));
        for (let a = 0; a < e.items.length; ++a) {
          const c = Ei(a, e.items[a], n, r);
          if (typeof c == "number") a = c - 1;
          else {
            if (c === ei) return ei;
            c === ps && (e.items.splice(a, 1), a -= 1);
          }
        }
      } else if (un(e)) {
        r = Object.freeze(r.concat(e));
        const a = Ei("key", e.key, n, r);
        if (a === ei) return ei;
        a === ps && (e.key = null);
        const c = Ei("value", e.value, n, r);
        if (c === ei) return ei;
        c === ps && (e.value = null);
      }
    }
    return i;
  }
  function _w(t) {
    return typeof t == "object" && (t.Collection || t.Node || t.Value) ? Object.assign({
      Alias: t.Node,
      Map: t.Node,
      Scalar: t.Node,
      Seq: t.Node
    }, t.Value && {
      Map: t.Value,
      Scalar: t.Value,
      Seq: t.Value
    }, t.Collection && {
      Map: t.Collection,
      Seq: t.Collection
    }, t) : t;
  }
  function Sw(t, e, n, r) {
    var _a2, _b2, _c, _d2, _e;
    if (typeof n == "function") return n(t, e, r);
    if (Cs(e)) return (_a2 = n.Map) == null ? void 0 : _a2.call(n, t, e, r);
    if (Rs(e)) return (_b2 = n.Seq) == null ? void 0 : _b2.call(n, t, e, r);
    if (un(e)) return (_c = n.Pair) == null ? void 0 : _c.call(n, t, e, r);
    if (Ht(e)) return (_d2 = n.Scalar) == null ? void 0 : _d2.call(n, t, e, r);
    if (Hi(e)) return (_e = n.Alias) == null ? void 0 : _e.call(n, t, e, r);
  }
  function xw(t, e, n) {
    const r = e[e.length - 1];
    if (an(r)) r.items[t] = n;
    else if (un(r)) t === "key" ? r.key = n : r.value = n;
    else if (Ms(r)) r.contents = n;
    else {
      const i = Hi(r) ? "alias" : "scalar";
      throw new Error(`Cannot replace node with ${i} parent`);
    }
  }
  const Tw = {
    "!": "%21",
    ",": "%2C",
    "[": "%5B",
    "]": "%5D",
    "{": "%7B",
    "}": "%7D"
  }, Ew = (t) => t.replace(/[!,[\]{}]/g, (e) => Tw[e]);
  class Ln {
    constructor(e, n) {
      this.docStart = null, this.docEnd = false, this.yaml = Object.assign({}, Ln.defaultYaml, e), this.tags = Object.assign({}, Ln.defaultTags, n);
    }
    clone() {
      const e = new Ln(this.yaml, this.tags);
      return e.docStart = this.docStart, e;
    }
    atDocument() {
      const e = new Ln(this.yaml, this.tags);
      switch (this.yaml.version) {
        case "1.1":
          this.atNextDocument = true;
          break;
        case "1.2":
          this.atNextDocument = false, this.yaml = {
            explicit: Ln.defaultYaml.explicit,
            version: "1.2"
          }, this.tags = Object.assign({}, Ln.defaultTags);
          break;
      }
      return e;
    }
    add(e, n) {
      this.atNextDocument && (this.yaml = {
        explicit: Ln.defaultYaml.explicit,
        version: "1.1"
      }, this.tags = Object.assign({}, Ln.defaultTags), this.atNextDocument = false);
      const r = e.trim().split(/[ \t]+/), i = r.shift();
      switch (i) {
        case "%TAG": {
          if (r.length !== 2 && (n(0, "%TAG directive should contain exactly two parts"), r.length < 2)) return false;
          const [a, c] = r;
          return this.tags[a] = c, true;
        }
        case "%YAML": {
          if (this.yaml.explicit = true, r.length !== 1) return n(0, "%YAML directive should contain exactly one part"), false;
          const [a] = r;
          if (a === "1.1" || a === "1.2") return this.yaml.version = a, true;
          {
            const c = /^\d+\.\d+$/.test(a);
            return n(6, `Unsupported YAML version ${a}`, c), false;
          }
        }
        default:
          return n(0, `Unknown directive ${i}`, true), false;
      }
    }
    tagName(e, n) {
      if (e === "!") return "!";
      if (e[0] !== "!") return n(`Not a valid tag: ${e}`), null;
      if (e[1] === "<") {
        const c = e.slice(2, -1);
        return c === "!" || c === "!!" ? (n(`Verbatim tags aren't resolved, so ${e} is invalid.`), null) : (e[e.length - 1] !== ">" && n("Verbatim tags must end with a >"), c);
      }
      const [, r, i] = e.match(/^(.*!)([^!]*)$/s);
      i || n(`The ${e} tag has no suffix`);
      const a = this.tags[r];
      if (a) try {
        return a + decodeURIComponent(i);
      } catch (c) {
        return n(String(c)), null;
      }
      return r === "!" ? e : (n(`Could not resolve tag: ${e}`), null);
    }
    tagString(e) {
      for (const [n, r] of Object.entries(this.tags)) if (e.startsWith(r)) return n + Ew(e.substring(r.length));
      return e[0] === "!" ? e : `!<${e}>`;
    }
    toString(e) {
      const n = this.yaml.explicit ? [
        `%YAML ${this.yaml.version || "1.2"}`
      ] : [], r = Object.entries(this.tags);
      let i;
      if (e && r.length > 0 && cn(e.contents)) {
        const a = {};
        qi(e.contents, (c, u) => {
          cn(u) && u.tag && (a[u.tag] = true);
        }), i = Object.keys(a);
      } else i = [];
      for (const [a, c] of r) a === "!!" && c === "tag:yaml.org,2002:" || (!e || i.some((u) => u.startsWith(c))) && n.push(`%TAG ${a} ${c}`);
      return n.join(`
`);
    }
  }
  Ln.defaultYaml = {
    explicit: false,
    version: "1.2"
  };
  Ln.defaultTags = {
    "!!": "tag:yaml.org,2002:"
  };
  function ef(t) {
    if (/[\x00-\x19\s,[\]{}]/.test(t)) {
      const n = `Anchor must not contain whitespace or control characters: ${JSON.stringify(t)}`;
      throw new Error(n);
    }
    return true;
  }
  function tf(t) {
    const e = /* @__PURE__ */ new Set();
    return qi(t, {
      Value(n, r) {
        r.anchor && e.add(r.anchor);
      }
    }), e;
  }
  function nf(t, e) {
    for (let n = 1; ; ++n) {
      const r = `${t}${n}`;
      if (!e.has(r)) return r;
    }
  }
  function Aw(t, e) {
    const n = [], r = /* @__PURE__ */ new Map();
    let i = null;
    return {
      onAnchor: (a) => {
        n.push(a), i ?? (i = tf(t));
        const c = nf(e, i);
        return i.add(c), c;
      },
      setAnchors: () => {
        for (const a of n) {
          const c = r.get(a);
          if (typeof c == "object" && c.anchor && (Ht(c.node) || an(c.node))) c.node.anchor = c.anchor;
          else {
            const u = new Error("Failed to resolve repeated object (this should not happen)");
            throw u.source = a, u;
          }
        }
      },
      sourceObjects: r
    };
  }
  function Ai(t, e, n, r) {
    if (r && typeof r == "object") if (Array.isArray(r)) for (let i = 0, a = r.length; i < a; ++i) {
      const c = r[i], u = Ai(t, r, String(i), c);
      u === void 0 ? delete r[i] : u !== c && (r[i] = u);
    }
    else if (r instanceof Map) for (const i of Array.from(r.keys())) {
      const a = r.get(i), c = Ai(t, r, i, a);
      c === void 0 ? r.delete(i) : c !== a && r.set(i, c);
    }
    else if (r instanceof Set) for (const i of Array.from(r)) {
      const a = Ai(t, r, i, i);
      a === void 0 ? r.delete(i) : a !== i && (r.delete(i), r.add(a));
    }
    else for (const [i, a] of Object.entries(r)) {
      const c = Ai(t, r, i, a);
      c === void 0 ? delete r[i] : c !== a && (r[i] = c);
    }
    return t.call(e, n, r);
  }
  function er(t, e, n) {
    if (Array.isArray(t)) return t.map((r, i) => er(r, String(i), n));
    if (t && typeof t.toJSON == "function") {
      if (!n || !Qd(t)) return t.toJSON(e, n);
      const r = {
        aliasCount: 0,
        count: 1,
        res: void 0
      };
      n.anchors.set(t, r), n.onCreate = (a) => {
        r.res = a, delete n.onCreate;
      };
      const i = t.toJSON(e, n);
      return n.onCreate && n.onCreate(i), i;
    }
    return typeof t == "bigint" && !(n == null ? void 0 : n.keep) ? Number(t) : t;
  }
  class ic {
    constructor(e) {
      Object.defineProperty(this, tr, {
        value: e
      });
    }
    clone() {
      const e = Object.create(Object.getPrototypeOf(this), Object.getOwnPropertyDescriptors(this));
      return this.range && (e.range = this.range.slice()), e;
    }
    toJS(e, { mapAsMap: n, maxAliasCount: r, onAnchor: i, reviver: a } = {}) {
      if (!Ms(e)) throw new TypeError("A document argument is required");
      const c = {
        anchors: /* @__PURE__ */ new Map(),
        doc: e,
        keep: true,
        mapAsMap: n === true,
        mapKeyWarned: false,
        maxAliasCount: typeof r == "number" ? r : 100
      }, u = er(this, "", c);
      if (typeof i == "function") for (const { count: f, res: h } of c.anchors.values()) i(h, f);
      return typeof a == "function" ? Ai(a, {
        "": u
      }, "", u) : u;
    }
  }
  class sc extends ic {
    constructor(e) {
      super(rc), this.source = e, Object.defineProperty(this, "tag", {
        set() {
          throw new Error("Alias nodes cannot have tags");
        }
      });
    }
    resolve(e, n) {
      if ((n == null ? void 0 : n.maxAliasCount) === 0) throw new ReferenceError("Alias resolution is disabled");
      let r;
      (n == null ? void 0 : n.aliasResolveCache) ? r = n.aliasResolveCache : (r = [], qi(e, {
        Node: (a, c) => {
          (Hi(c) || Qd(c)) && r.push(c);
        }
      }), n && (n.aliasResolveCache = r));
      let i;
      for (const a of r) {
        if (a === this) break;
        a.anchor === this.source && (i = a);
      }
      return i;
    }
    toJSON(e, n) {
      if (!n) return {
        source: this.source
      };
      const { anchors: r, doc: i, maxAliasCount: a } = n, c = this.resolve(i, n);
      if (!c) {
        const f = `Unresolved alias (the anchor must be set before the alias): ${this.source}`;
        throw new ReferenceError(f);
      }
      let u = r.get(c);
      if (u || (er(c, null, n), u = r.get(c)), (u == null ? void 0 : u.res) === void 0) {
        const f = "This should not happen: Alias anchor was not resolved?";
        throw new ReferenceError(f);
      }
      if (a >= 0 && (u.count += 1, u.aliasCount === 0 && (u.aliasCount = co(i, c, r)), u.count * u.aliasCount > a)) {
        const f = "Excessive alias count indicates a resource exhaustion attack";
        throw new ReferenceError(f);
      }
      return u.res;
    }
    toString(e, n, r) {
      const i = `*${this.source}`;
      if (e) {
        if (ef(this.source), e.options.verifyAliasOrder && !e.anchors.has(this.source)) {
          const a = `Unresolved alias (the anchor must be set before the alias): ${this.source}`;
          throw new Error(a);
        }
        if (e.implicitKey) return `${i} `;
      }
      return i;
    }
  }
  function co(t, e, n) {
    if (Hi(e)) {
      const r = e.resolve(t), i = n && r && n.get(r);
      return i ? i.count * i.aliasCount : 0;
    } else if (an(e)) {
      let r = 0;
      for (const i of e.items) {
        const a = co(t, i, n);
        a > r && (r = a);
      }
      return r;
    } else if (un(e)) {
      const r = co(t, e.key, n), i = co(t, e.value, n);
      return Math.max(r, i);
    }
    return 1;
  }
  const rf = (t) => !t || typeof t != "function" && typeof t != "object";
  class nt extends ic {
    constructor(e) {
      super(yr), this.value = e;
    }
    toJSON(e, n) {
      return (n == null ? void 0 : n.keep) ? this.value : er(this.value, e, n);
    }
    toString() {
      return String(this.value);
    }
  }
  nt.BLOCK_FOLDED = "BLOCK_FOLDED";
  nt.BLOCK_LITERAL = "BLOCK_LITERAL";
  nt.PLAIN = "PLAIN";
  nt.QUOTE_DOUBLE = "QUOTE_DOUBLE";
  nt.QUOTE_SINGLE = "QUOTE_SINGLE";
  const Pw = "tag:yaml.org,2002:";
  function Mw(t, e, n) {
    if (e) {
      const r = n.filter((a) => a.tag === e), i = r.find((a) => !a.format) ?? r[0];
      if (!i) throw new Error(`Tag ${e} not found`);
      return i;
    }
    return n.find((r) => {
      var _a2;
      return ((_a2 = r.identify) == null ? void 0 : _a2.call(r, t)) && !r.format;
    });
  }
  function _s(t, e, n) {
    var _a2, _b2, _c;
    if (Ms(t) && (t = t.contents), cn(t)) return t;
    if (un(t)) {
      const y = (_b2 = (_a2 = n.schema[zr]).createNode) == null ? void 0 : _b2.call(_a2, n.schema, null, n);
      return y.items.push(t), y;
    }
    (t instanceof String || t instanceof Number || t instanceof Boolean || typeof BigInt < "u" && t instanceof BigInt) && (t = t.valueOf());
    const { aliasDuplicateObjects: r, onAnchor: i, onTagObj: a, schema: c, sourceObjects: u } = n;
    let f;
    if (r && t && typeof t == "object") {
      if (f = u.get(t), f) return f.anchor ?? (f.anchor = i(t)), new sc(f.anchor);
      f = {
        anchor: null,
        node: null
      }, u.set(t, f);
    }
    (e == null ? void 0 : e.startsWith("!!")) && (e = Pw + e.slice(2));
    let h = Mw(t, e, c.tags);
    if (!h) {
      if (t && typeof t.toJSON == "function" && (t = t.toJSON()), !t || typeof t != "object") {
        const y = new nt(t);
        return f && (f.node = y), y;
      }
      h = t instanceof Map ? c[zr] : Symbol.iterator in Object(t) ? c[zi] : c[zr];
    }
    a && (a(h), delete n.onTagObj);
    const v = (h == null ? void 0 : h.createNode) ? h.createNode(n.schema, t, n) : typeof ((_c = h == null ? void 0 : h.nodeClass) == null ? void 0 : _c.from) == "function" ? h.nodeClass.from(n.schema, t, n) : new nt(t);
    return e ? v.tag = e : h.default || (v.tag = h.tag), f && (f.node = v), v;
  }
  function Oo(t, e, n) {
    let r = n;
    for (let i = e.length - 1; i >= 0; --i) {
      const a = e[i];
      if (typeof a == "number" && Number.isInteger(a) && a >= 0) {
        const c = [];
        c[a] = r, r = c;
      } else r = /* @__PURE__ */ new Map([
        [
          a,
          r
        ]
      ]);
    }
    return _s(r, void 0, {
      aliasDuplicateObjects: false,
      keepUndefined: false,
      onAnchor: () => {
        throw new Error("This should not happen, please report a bug.");
      },
      schema: t,
      sourceObjects: /* @__PURE__ */ new Map()
    });
  }
  const is = (t) => t == null || typeof t == "object" && !!t[Symbol.iterator]().next().done;
  class sf extends ic {
    constructor(e, n) {
      super(e), Object.defineProperty(this, "schema", {
        value: n,
        configurable: true,
        enumerable: false,
        writable: true
      });
    }
    clone(e) {
      const n = Object.create(Object.getPrototypeOf(this), Object.getOwnPropertyDescriptors(this));
      return e && (n.schema = e), n.items = n.items.map((r) => cn(r) || un(r) ? r.clone(e) : r), this.range && (n.range = this.range.slice()), n;
    }
    addIn(e, n) {
      if (is(e)) this.add(n);
      else {
        const [r, ...i] = e, a = this.get(r, true);
        if (an(a)) a.addIn(i, n);
        else if (a === void 0 && this.schema) this.set(r, Oo(this.schema, i, n));
        else throw new Error(`Expected YAML collection at ${r}. Remaining path: ${i}`);
      }
    }
    deleteIn(e) {
      const [n, ...r] = e;
      if (r.length === 0) return this.delete(n);
      const i = this.get(n, true);
      if (an(i)) return i.deleteIn(r);
      throw new Error(`Expected YAML collection at ${n}. Remaining path: ${r}`);
    }
    getIn(e, n) {
      const [r, ...i] = e, a = this.get(r, true);
      return i.length === 0 ? !n && Ht(a) ? a.value : a : an(a) ? a.getIn(i, n) : void 0;
    }
    hasAllNullValues(e) {
      return this.items.every((n) => {
        if (!un(n)) return false;
        const r = n.value;
        return r == null || e && Ht(r) && r.value == null && !r.commentBefore && !r.comment && !r.tag;
      });
    }
    hasIn(e) {
      const [n, ...r] = e;
      if (r.length === 0) return this.has(n);
      const i = this.get(n, true);
      return an(i) ? i.hasIn(r) : false;
    }
    setIn(e, n) {
      const [r, ...i] = e;
      if (i.length === 0) this.set(r, n);
      else {
        const a = this.get(r, true);
        if (an(a)) a.setIn(i, n);
        else if (a === void 0 && this.schema) this.set(r, Oo(this.schema, i, n));
        else throw new Error(`Expected YAML collection at ${r}. Remaining path: ${i}`);
      }
    }
  }
  const Cw = (t) => t.replace(/^(?!$)(?: $)?/gm, "#");
  function Sr(t, e) {
    return /^\n+$/.test(t) ? t.substring(1) : e ? t.replace(/^(?! *$)/gm, e) : t;
  }
  const si = (t, e, n) => t.endsWith(`
`) ? Sr(n, e) : n.includes(`
`) ? `
` + Sr(n, e) : (t.endsWith(" ") ? "" : " ") + n, of = "flow", Cl = "block", uo = "quoted";
  function Ho(t, e, n = "flow", { indentAtStart: r, lineWidth: i = 80, minContentWidth: a = 20, onFold: c, onOverflow: u } = {}) {
    if (!i || i < 0) return t;
    i < a && (a = 0);
    const f = Math.max(1 + a, 1 + i - e.length);
    if (t.length <= f) return t;
    const h = [], v = {};
    let y = i - e.length;
    typeof r == "number" && (r > i - Math.max(2, a) ? h.push(0) : y = i - r);
    let m, k, E = false, b = -1, M = -1, L = -1;
    n === Cl && (b = Tu(t, b, e.length), b !== -1 && (y = b + f));
    for (let U; U = t[b += 1]; ) {
      if (n === uo && U === "\\") {
        switch (M = b, t[b + 1]) {
          case "x":
            b += 3;
            break;
          case "u":
            b += 5;
            break;
          case "U":
            b += 9;
            break;
          default:
            b += 1;
        }
        L = b;
      }
      if (U === `
`) n === Cl && (b = Tu(t, b, e.length)), y = b + e.length + f, m = void 0;
      else {
        if (U === " " && k && k !== " " && k !== `
` && k !== "	") {
          const S = t[b + 1];
          S && S !== " " && S !== `
` && S !== "	" && (m = b);
        }
        if (b >= y) if (m) h.push(m), y = m + f, m = void 0;
        else if (n === uo) {
          for (; k === " " || k === "	"; ) k = U, U = t[b += 1], E = true;
          const S = b > L + 1 ? b - 2 : M - 1;
          if (v[S]) return t;
          h.push(S), v[S] = true, y = S + f, m = void 0;
        } else E = true;
      }
      k = U;
    }
    if (E && u && u(), h.length === 0) return t;
    c && c();
    let T = t.slice(0, h[0]);
    for (let U = 0; U < h.length; ++U) {
      const S = h[U], I = h[U + 1] || t.length;
      S === 0 ? T = `
${e}${t.slice(0, I)}` : (n === uo && v[S] && (T += `${t[S]}\\`), T += `
${e}${t.slice(S + 1, I)}`);
    }
    return T;
  }
  function Tu(t, e, n) {
    let r = e, i = e + 1, a = t[i];
    for (; a === " " || a === "	"; ) if (e < i + n) a = t[++e];
    else {
      do
        a = t[++e];
      while (a && a !== `
`);
      r = e, i = e + 1, a = t[i];
    }
    return r;
  }
  const qo = (t, e) => ({
    indentAtStart: e ? t.indent.length : t.indentAtStart,
    lineWidth: t.options.lineWidth,
    minContentWidth: t.options.minContentWidth
  }), Vo = (t) => /^(%|---|\.\.\.)/m.test(t);
  function Rw(t, e, n) {
    if (!e || e < 0) return false;
    const r = e - n, i = t.length;
    if (i <= r) return false;
    for (let a = 0, c = 0; a < i; ++a) if (t[a] === `
`) {
      if (a - c > r) return true;
      if (c = a + 1, i - c <= r) return false;
    }
    return true;
  }
  function ms(t, e) {
    const n = JSON.stringify(t);
    if (e.options.doubleQuotedAsJSON) return n;
    const { implicitKey: r } = e, i = e.options.doubleQuotedMinMultiLineLength, a = e.indent || (Vo(t) ? "  " : "");
    let c = "", u = 0;
    for (let f = 0, h = n[f]; h; h = n[++f]) if (h === " " && n[f + 1] === "\\" && n[f + 2] === "n" && (c += n.slice(u, f) + "\\ ", f += 1, u = f, h = "\\"), h === "\\") switch (n[f + 1]) {
      case "u":
        {
          c += n.slice(u, f);
          const v = n.substr(f + 2, 4);
          switch (v) {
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
              v.substr(0, 2) === "00" ? c += "\\x" + v.substr(2) : c += n.substr(f, 6);
          }
          f += 5, u = f + 1;
        }
        break;
      case "n":
        if (r || n[f + 2] === '"' || n.length < i) f += 1;
        else {
          for (c += n.slice(u, f) + `

`; n[f + 2] === "\\" && n[f + 3] === "n" && n[f + 4] !== '"'; ) c += `
`, f += 2;
          c += a, n[f + 2] === " " && (c += "\\"), f += 1, u = f + 1;
        }
        break;
      default:
        f += 1;
    }
    return c = u ? c + n.slice(u) : n, r ? c : Ho(c, a, uo, qo(e, false));
  }
  function Rl(t, e) {
    if (e.options.singleQuote === false || e.implicitKey && t.includes(`
`) || /[ \t]\n|\n[ \t]/.test(t)) return ms(t, e);
    const n = e.indent || (Vo(t) ? "  " : ""), r = "'" + t.replace(/'/g, "''").replace(/\n+/g, `$&
${n}`) + "'";
    return e.implicitKey ? r : Ho(r, n, of, qo(e, false));
  }
  function Pi(t, e) {
    const { singleQuote: n } = e.options;
    let r;
    if (n === false) r = ms;
    else {
      const i = t.includes('"'), a = t.includes("'");
      i && !a ? r = Rl : a && !i ? r = ms : r = n ? Rl : ms;
    }
    return r(t, e);
  }
  let Il;
  try {
    Il = new RegExp(`(^|(?<!
))
+(?!
|$)`, "g");
  } catch {
    Il = /\n+(?!\n|$)/g;
  }
  function fo({ comment: t, type: e, value: n }, r, i, a) {
    const { blockQuote: c, commentString: u, lineWidth: f } = r.options;
    if (!c || /\n[\t ]+$/.test(n)) return Pi(n, r);
    const h = r.indent || (r.forceBlockIndent || Vo(n) ? "  " : ""), v = c === "literal" ? true : c === "folded" || e === nt.BLOCK_FOLDED ? false : e === nt.BLOCK_LITERAL ? true : !Rw(n, f, h.length);
    if (!n) return v ? `|
` : `>
`;
    let y, m;
    for (m = n.length; m > 0; --m) {
      const I = n[m - 1];
      if (I !== `
` && I !== "	" && I !== " ") break;
    }
    let k = n.substring(m);
    const E = k.indexOf(`
`);
    E === -1 ? y = "-" : n === k || E !== k.length - 1 ? (y = "+", a && a()) : y = "", k && (n = n.slice(0, -k.length), k[k.length - 1] === `
` && (k = k.slice(0, -1)), k = k.replace(Il, `$&${h}`));
    let b = false, M, L = -1;
    for (M = 0; M < n.length; ++M) {
      const I = n[M];
      if (I === " ") b = true;
      else if (I === `
`) L = M;
      else break;
    }
    let T = n.substring(0, L < M ? L + 1 : M);
    T && (n = n.substring(T.length), T = T.replace(/\n+/g, `$&${h}`));
    let S = (b ? h ? "2" : "1" : "") + y;
    if (t && (S += " " + u(t.replace(/ ?[\r\n]+/g, " ")), i && i()), !v) {
      const I = n.replace(/\n+/g, `
$&`).replace(/(?:^|\n)([\t ].*)(?:([\n\t ]*)\n(?![\n\t ]))?/g, "$1$2").replace(/\n+/g, `$&${h}`);
      let O = false;
      const H = qo(r, true);
      c !== "folded" && e !== nt.BLOCK_FOLDED && (H.onOverflow = () => {
        O = true;
      });
      const W = Ho(`${T}${I}${k}`, h, Cl, H);
      if (!O) return `>${S}
${h}${W}`;
    }
    return n = n.replace(/\n+/g, `$&${h}`), `|${S}
${h}${T}${n}${k}`;
  }
  function Iw(t, e, n, r) {
    const { type: i, value: a } = t, { actualString: c, implicitKey: u, indent: f, indentStep: h, inFlow: v } = e;
    if (u && a.includes(`
`) || v && /[[\]{},]/.test(a)) return Pi(a, e);
    if (/^[\n\t ,[\]{}#&*!|>'"%@`]|^[?-]$|^[?-][ \t]|[\n:][ \t]|[ \t]\n|[\n\t ]#|[\n\t :]$/.test(a)) return u || v || !a.includes(`
`) ? Pi(a, e) : fo(t, e, n, r);
    if (!u && !v && i !== nt.PLAIN && a.includes(`
`)) return fo(t, e, n, r);
    if (Vo(a)) {
      if (f === "") return e.forceBlockIndent = true, fo(t, e, n, r);
      if (u && f === h) return Pi(a, e);
    }
    const y = a.replace(/\n+/g, `$&
${f}`);
    if (c) {
      const m = (b) => {
        var _a2;
        return b.default && b.tag !== "tag:yaml.org,2002:str" && ((_a2 = b.test) == null ? void 0 : _a2.test(y));
      }, { compat: k, tags: E } = e.doc.schema;
      if (E.some(m) || (k == null ? void 0 : k.some(m))) return Pi(a, e);
    }
    return u ? y : Ho(y, f, of, qo(e, false));
  }
  function oc(t, e, n, r) {
    const { implicitKey: i, inFlow: a } = e, c = typeof t.value == "string" ? t : Object.assign({}, t, {
      value: String(t.value)
    });
    let { type: u } = t;
    u !== nt.QUOTE_DOUBLE && /[\x00-\x08\x0b-\x1f\x7f-\x9f\u{D800}-\u{DFFF}]/u.test(c.value) && (u = nt.QUOTE_DOUBLE);
    const f = (v) => {
      switch (v) {
        case nt.BLOCK_FOLDED:
        case nt.BLOCK_LITERAL:
          return i || a ? Pi(c.value, e) : fo(c, e, n, r);
        case nt.QUOTE_DOUBLE:
          return ms(c.value, e);
        case nt.QUOTE_SINGLE:
          return Rl(c.value, e);
        case nt.PLAIN:
          return Iw(c, e, n, r);
        default:
          return null;
      }
    };
    let h = f(u);
    if (h === null) {
      const { defaultKeyType: v, defaultStringType: y } = e.options, m = i && v || y;
      if (h = f(m), h === null) throw new Error(`Unsupported default string type ${m}`);
    }
    return h;
  }
  function af(t, e) {
    const n = Object.assign({
      blockQuote: true,
      commentString: Cw,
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
    }, t.schema.toStringOptions, e);
    let r;
    switch (n.collectionStyle) {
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
      doc: t,
      flowCollectionPadding: n.flowCollectionPadding ? " " : "",
      indent: "",
      indentStep: typeof n.indent == "number" ? " ".repeat(n.indent) : "  ",
      inFlow: r,
      options: n
    };
  }
  function Lw(t, e) {
    var _a2;
    if (e.tag) {
      const i = t.filter((a) => a.tag === e.tag);
      if (i.length > 0) return i.find((a) => a.format === e.format) ?? i[0];
    }
    let n, r;
    if (Ht(e)) {
      r = e.value;
      let i = t.filter((a) => {
        var _a3;
        return (_a3 = a.identify) == null ? void 0 : _a3.call(a, r);
      });
      if (i.length > 1) {
        const a = i.filter((c) => c.test);
        a.length > 0 && (i = a);
      }
      n = i.find((a) => a.format === e.format) ?? i.find((a) => !a.format);
    } else r = e, n = t.find((i) => i.nodeClass && r instanceof i.nodeClass);
    if (!n) {
      const i = ((_a2 = r == null ? void 0 : r.constructor) == null ? void 0 : _a2.name) ?? (r === null ? "null" : typeof r);
      throw new Error(`Tag not resolved for ${i} value`);
    }
    return n;
  }
  function Ow(t, e, { anchors: n, doc: r }) {
    if (!r.directives) return "";
    const i = [], a = (Ht(t) || an(t)) && t.anchor;
    a && ef(a) && (n.add(a), i.push(`&${a}`));
    const c = t.tag ?? (e.default ? null : e.tag);
    return c && i.push(r.directives.tagString(c)), i.join(" ");
  }
  function Ui(t, e, n, r) {
    var _a2;
    if (un(t)) return t.toString(e, n, r);
    if (Hi(t)) {
      if (e.doc.directives) return t.toString(e);
      if ((_a2 = e.resolvedAliases) == null ? void 0 : _a2.has(t)) throw new TypeError("Cannot stringify circular structure without alias nodes");
      e.resolvedAliases ? e.resolvedAliases.add(t) : e.resolvedAliases = /* @__PURE__ */ new Set([
        t
      ]), t = t.resolve(e.doc);
    }
    let i;
    const a = cn(t) ? t : e.doc.createNode(t, {
      onTagObj: (f) => i = f
    });
    i ?? (i = Lw(e.doc.schema.tags, a));
    const c = Ow(a, i, e);
    c.length > 0 && (e.indentAtStart = (e.indentAtStart ?? 0) + c.length + 1);
    const u = typeof i.stringify == "function" ? i.stringify(a, e, n, r) : Ht(a) ? oc(a, e, n, r) : a.toString(e, n, r);
    return c ? Ht(a) || u[0] === "{" || u[0] === "[" ? `${c} ${u}` : `${c}
${e.indent}${u}` : u;
  }
  function Fw({ key: t, value: e }, n, r, i) {
    const { allNullValues: a, doc: c, indent: u, indentStep: f, options: { commentString: h, indentSeq: v, simpleKeys: y } } = n;
    let m = cn(t) && t.comment || null;
    if (y) {
      if (m) throw new Error("With simple keys, key nodes cannot have comments");
      if (an(t) || !cn(t) && typeof t == "object") {
        const H = "With simple keys, collection cannot be used as a key value";
        throw new Error(H);
      }
    }
    let k = !y && (!t || m && e == null && !n.inFlow || an(t) || (Ht(t) ? t.type === nt.BLOCK_FOLDED || t.type === nt.BLOCK_LITERAL : typeof t == "object"));
    n = Object.assign({}, n, {
      allNullValues: false,
      implicitKey: !k && (y || !a),
      indent: u + f
    });
    let E = false, b = false, M = Ui(t, n, () => E = true, () => b = true);
    if (!k && !n.inFlow && M.length > 1024) {
      if (y) throw new Error("With simple keys, single line scalar must not span more than 1024 characters");
      k = true;
    }
    if (n.inFlow) {
      if (a || e == null) return E && r && r(), M === "" ? "?" : k ? `? ${M}` : M;
    } else if (a && !y || e == null && k) return M = `? ${M}`, m && !E ? M += si(M, n.indent, h(m)) : b && i && i(), M;
    E && (m = null), k ? (m && (M += si(M, n.indent, h(m))), M = `? ${M}
${u}:`) : (M = `${M}:`, m && (M += si(M, n.indent, h(m))));
    let L, T, U;
    cn(e) ? (L = !!e.spaceBefore, T = e.commentBefore, U = e.comment) : (L = false, T = null, U = null, e && typeof e == "object" && (e = c.createNode(e))), n.implicitKey = false, !k && !m && Ht(e) && (n.indentAtStart = M.length + 1), b = false, !v && f.length >= 2 && !n.inFlow && !k && Rs(e) && !e.flow && !e.tag && !e.anchor && (n.indent = n.indent.substring(2));
    let S = false;
    const I = Ui(e, n, () => S = true, () => b = true);
    let O = " ";
    if (m || L || T) {
      if (O = L ? `
` : "", T) {
        const H = h(T);
        O += `
${Sr(H, n.indent)}`;
      }
      I === "" && !n.inFlow ? O === `
` && U && (O = `

`) : O += `
${n.indent}`;
    } else if (!k && an(e)) {
      const H = I[0], W = I.indexOf(`
`), me = W !== -1, ve = n.inFlow ?? e.flow ?? e.items.length === 0;
      if (me || !ve) {
        let Se = false;
        if (me && (H === "&" || H === "!")) {
          let ee = I.indexOf(" ");
          H === "&" && ee !== -1 && ee < W && I[ee + 1] === "!" && (ee = I.indexOf(" ", ee + 1)), (ee === -1 || W < ee) && (Se = true);
        }
        Se || (O = `
${n.indent}`);
      }
    } else (I === "" || I[0] === `
`) && (O = "");
    return M += O + I, n.inFlow ? S && r && r() : U && !S ? M += si(M, n.indent, h(U)) : b && i && i(), M;
  }
  function lf(t, e) {
    (t === "debug" || t === "warn") && console.warn(e);
  }
  const Js = "<<", Mr = {
    identify: (t) => t === Js || typeof t == "symbol" && t.description === Js,
    default: "key",
    tag: "tag:yaml.org,2002:merge",
    test: /^<<$/,
    resolve: () => Object.assign(new nt(Symbol(Js)), {
      addToJSMap: cf
    }),
    stringify: () => Js
  }, Nw = (t, e) => (Mr.identify(e) || Ht(e) && (!e.type || e.type === nt.PLAIN) && Mr.identify(e.value)) && (t == null ? void 0 : t.doc.schema.tags.some((n) => n.tag === Mr.tag && n.default));
  function cf(t, e, n) {
    const r = uf(t, n);
    if (Rs(r)) for (const i of r.items) Fa(t, e, i);
    else if (Array.isArray(r)) for (const i of r) Fa(t, e, i);
    else Fa(t, e, r);
  }
  function Fa(t, e, n) {
    const r = uf(t, n);
    if (!Cs(r)) throw new Error("Merge sources must be maps or map aliases");
    const i = r.toJSON(null, t, Map);
    for (const [a, c] of i) e instanceof Map ? e.has(a) || e.set(a, c) : e instanceof Set ? e.add(a) : Object.prototype.hasOwnProperty.call(e, a) || Object.defineProperty(e, a, {
      value: c,
      writable: true,
      enumerable: true,
      configurable: true
    });
    return e;
  }
  function uf(t, e) {
    return t && Hi(e) ? e.resolve(t.doc, t) : e;
  }
  function df(t, e, { key: n, value: r }) {
    if (cn(n) && n.addToJSMap) n.addToJSMap(t, e, r);
    else if (Nw(t, n)) cf(t, e, r);
    else {
      const i = er(n, "", t);
      if (e instanceof Map) e.set(i, er(r, i, t));
      else if (e instanceof Set) e.add(i);
      else {
        const a = Dw(n, i, t), c = er(r, a, t);
        a in e ? Object.defineProperty(e, a, {
          value: c,
          writable: true,
          enumerable: true,
          configurable: true
        }) : e[a] = c;
      }
    }
    return e;
  }
  function Dw(t, e, n) {
    if (e === null) return "";
    if (typeof e != "object") return String(e);
    if (cn(t) && (n == null ? void 0 : n.doc)) {
      const r = af(n.doc, {});
      r.anchors = /* @__PURE__ */ new Set();
      for (const a of n.anchors.keys()) r.anchors.add(a.anchor);
      r.inFlow = true, r.inStringifyKey = true;
      const i = t.toString(r);
      if (!n.mapKeyWarned) {
        let a = JSON.stringify(i);
        a.length > 40 && (a = a.substring(0, 36) + '..."'), lf(n.doc.options.logLevel, `Keys with collection values will be stringified due to JS Object restrictions: ${a}. Set mapAsMap: true to use object keys.`), n.mapKeyWarned = true;
      }
      return i;
    }
    return JSON.stringify(e);
  }
  function ac(t, e, n) {
    const r = _s(t, void 0, n), i = _s(e, void 0, n);
    return new Fn(r, i);
  }
  class Fn {
    constructor(e, n = null) {
      Object.defineProperty(this, tr, {
        value: Zd
      }), this.key = e, this.value = n;
    }
    clone(e) {
      let { key: n, value: r } = this;
      return cn(n) && (n = n.clone(e)), cn(r) && (r = r.clone(e)), new Fn(n, r);
    }
    toJSON(e, n) {
      const r = (n == null ? void 0 : n.mapAsMap) ? /* @__PURE__ */ new Map() : {};
      return df(n, r, this);
    }
    toString(e, n, r) {
      return (e == null ? void 0 : e.doc) ? Fw(this, e, n, r) : JSON.stringify(this);
    }
  }
  function ff(t, e, n) {
    return (e.inFlow ?? t.flow ? Bw : Uw)(t, e, n);
  }
  function Uw({ comment: t, items: e }, n, { blockItemPrefix: r, flowChars: i, itemIndent: a, onChompKeep: c, onComment: u }) {
    const { indent: f, options: { commentString: h } } = n, v = Object.assign({}, n, {
      indent: a,
      type: null
    });
    let y = false;
    const m = [];
    for (let E = 0; E < e.length; ++E) {
      const b = e[E];
      let M = null;
      if (cn(b)) !y && b.spaceBefore && m.push(""), Fo(n, m, b.commentBefore, y), b.comment && (M = b.comment);
      else if (un(b)) {
        const T = cn(b.key) ? b.key : null;
        T && (!y && T.spaceBefore && m.push(""), Fo(n, m, T.commentBefore, y));
      }
      y = false;
      let L = Ui(b, v, () => M = null, () => y = true);
      M && (L += si(L, a, h(M))), y && M && (y = false), m.push(r + L);
    }
    let k;
    if (m.length === 0) k = i.start + i.end;
    else {
      k = m[0];
      for (let E = 1; E < m.length; ++E) {
        const b = m[E];
        k += b ? `
${f}${b}` : `
`;
      }
    }
    return t ? (k += `
` + Sr(h(t), f), u && u()) : y && c && c(), k;
  }
  function Bw({ items: t }, e, { flowChars: n, itemIndent: r }) {
    const { indent: i, indentStep: a, flowCollectionPadding: c, options: { commentString: u } } = e;
    r += a;
    const f = Object.assign({}, e, {
      indent: r,
      inFlow: true,
      type: null
    });
    let h = false, v = 0;
    const y = [];
    for (let E = 0; E < t.length; ++E) {
      const b = t[E];
      let M = null;
      if (cn(b)) b.spaceBefore && y.push(""), Fo(e, y, b.commentBefore, false), b.comment && (M = b.comment);
      else if (un(b)) {
        const T = cn(b.key) ? b.key : null;
        T && (T.spaceBefore && y.push(""), Fo(e, y, T.commentBefore, false), T.comment && (h = true));
        const U = cn(b.value) ? b.value : null;
        U ? (U.comment && (M = U.comment), U.commentBefore && (h = true)) : b.value == null && (T == null ? void 0 : T.comment) && (M = T.comment);
      }
      M && (h = true);
      let L = Ui(b, f, () => M = null);
      h || (h = y.length > v || L.includes(`
`)), E < t.length - 1 ? L += "," : e.options.trailingComma && (e.options.lineWidth > 0 && (h || (h = y.reduce((T, U) => T + U.length + 2, 2) + (L.length + 2) > e.options.lineWidth)), h && (L += ",")), M && (L += si(L, r, u(M))), y.push(L), v = y.length;
    }
    const { start: m, end: k } = n;
    if (y.length === 0) return m + k;
    if (!h) {
      const E = y.reduce((b, M) => b + M.length + 2, 2);
      h = e.options.lineWidth > 0 && E > e.options.lineWidth;
    }
    if (h) {
      let E = m;
      for (const b of y) E += b ? `
${a}${i}${b}` : `
`;
      return `${E}
${i}${k}`;
    } else return `${m}${c}${y.join(" ")}${c}${k}`;
  }
  function Fo({ indent: t, options: { commentString: e } }, n, r, i) {
    if (r && i && (r = r.replace(/^\n+/, "")), r) {
      const a = Sr(e(r), t);
      n.push(a.trimStart());
    }
  }
  function oi(t, e) {
    const n = Ht(e) ? e.value : e;
    for (const r of t) if (un(r) && (r.key === e || r.key === n || Ht(r.key) && r.key.value === n)) return r;
  }
  class Qn extends sf {
    static get tagName() {
      return "tag:yaml.org,2002:map";
    }
    constructor(e) {
      super(zr, e), this.items = [];
    }
    static from(e, n, r) {
      const { keepUndefined: i, replacer: a } = r, c = new this(e), u = (f, h) => {
        if (typeof a == "function") h = a.call(n, f, h);
        else if (Array.isArray(a) && !a.includes(f)) return;
        (h !== void 0 || i) && c.items.push(ac(f, h, r));
      };
      if (n instanceof Map) for (const [f, h] of n) u(f, h);
      else if (n && typeof n == "object") for (const f of Object.keys(n)) u(f, n[f]);
      return typeof e.sortMapEntries == "function" && c.items.sort(e.sortMapEntries), c;
    }
    add(e, n) {
      var _a2;
      let r;
      un(e) ? r = e : !e || typeof e != "object" || !("key" in e) ? r = new Fn(e, e == null ? void 0 : e.value) : r = new Fn(e.key, e.value);
      const i = oi(this.items, r.key), a = (_a2 = this.schema) == null ? void 0 : _a2.sortMapEntries;
      if (i) {
        if (!n) throw new Error(`Key ${r.key} already set`);
        Ht(i.value) && rf(r.value) ? i.value.value = r.value : i.value = r.value;
      } else if (a) {
        const c = this.items.findIndex((u) => a(r, u) < 0);
        c === -1 ? this.items.push(r) : this.items.splice(c, 0, r);
      } else this.items.push(r);
    }
    delete(e) {
      const n = oi(this.items, e);
      return n ? this.items.splice(this.items.indexOf(n), 1).length > 0 : false;
    }
    get(e, n) {
      var _a2;
      const i = (_a2 = oi(this.items, e)) == null ? void 0 : _a2.value;
      return (!n && Ht(i) ? i.value : i) ?? void 0;
    }
    has(e) {
      return !!oi(this.items, e);
    }
    set(e, n) {
      this.add(new Fn(e, n), true);
    }
    toJSON(e, n, r) {
      const i = r ? new r() : (n == null ? void 0 : n.mapAsMap) ? /* @__PURE__ */ new Map() : {};
      (n == null ? void 0 : n.onCreate) && n.onCreate(i);
      for (const a of this.items) df(n, i, a);
      return i;
    }
    toString(e, n, r) {
      if (!e) return JSON.stringify(this);
      for (const i of this.items) if (!un(i)) throw new Error(`Map items must all be pairs; found ${JSON.stringify(i)} instead`);
      return !e.allNullValues && this.hasAllNullValues(false) && (e = Object.assign({}, e, {
        allNullValues: true
      })), ff(this, e, {
        blockItemPrefix: "",
        flowChars: {
          start: "{",
          end: "}"
        },
        itemIndent: e.indent || "",
        onChompKeep: r,
        onComment: n
      });
    }
  }
  const Vi = {
    collection: "map",
    default: true,
    nodeClass: Qn,
    tag: "tag:yaml.org,2002:map",
    resolve(t, e) {
      return Cs(t) || e("Expected a mapping for this tag"), t;
    },
    createNode: (t, e, n) => Qn.from(t, e, n)
  };
  class ui extends sf {
    static get tagName() {
      return "tag:yaml.org,2002:seq";
    }
    constructor(e) {
      super(zi, e), this.items = [];
    }
    add(e) {
      this.items.push(e);
    }
    delete(e) {
      const n = Zs(e);
      return typeof n != "number" ? false : this.items.splice(n, 1).length > 0;
    }
    get(e, n) {
      const r = Zs(e);
      if (typeof r != "number") return;
      const i = this.items[r];
      return !n && Ht(i) ? i.value : i;
    }
    has(e) {
      const n = Zs(e);
      return typeof n == "number" && n < this.items.length;
    }
    set(e, n) {
      const r = Zs(e);
      if (typeof r != "number") throw new Error(`Expected a valid index, not ${e}.`);
      const i = this.items[r];
      Ht(i) && rf(n) ? i.value = n : this.items[r] = n;
    }
    toJSON(e, n) {
      const r = [];
      (n == null ? void 0 : n.onCreate) && n.onCreate(r);
      let i = 0;
      for (const a of this.items) r.push(er(a, String(i++), n));
      return r;
    }
    toString(e, n, r) {
      return e ? ff(this, e, {
        blockItemPrefix: "- ",
        flowChars: {
          start: "[",
          end: "]"
        },
        itemIndent: (e.indent || "") + "  ",
        onChompKeep: r,
        onComment: n
      }) : JSON.stringify(this);
    }
    static from(e, n, r) {
      const { replacer: i } = r, a = new this(e);
      if (n && Symbol.iterator in Object(n)) {
        let c = 0;
        for (let u of n) {
          if (typeof i == "function") {
            const f = n instanceof Set ? u : String(c++);
            u = i.call(n, f, u);
          }
          a.items.push(_s(u, void 0, r));
        }
      }
      return a;
    }
  }
  function Zs(t) {
    let e = Ht(t) ? t.value : t;
    return e && typeof e == "string" && (e = Number(e)), typeof e == "number" && Number.isInteger(e) && e >= 0 ? e : null;
  }
  const Yi = {
    collection: "seq",
    default: true,
    nodeClass: ui,
    tag: "tag:yaml.org,2002:seq",
    resolve(t, e) {
      return Rs(t) || e("Expected a sequence for this tag"), t;
    },
    createNode: (t, e, n) => ui.from(t, e, n)
  }, Yo = {
    identify: (t) => typeof t == "string",
    default: true,
    tag: "tag:yaml.org,2002:str",
    resolve: (t) => t,
    stringify(t, e, n, r) {
      return e = Object.assign({
        actualString: true
      }, e), oc(t, e, n, r);
    }
  }, jo = {
    identify: (t) => t == null,
    createNode: () => new nt(null),
    default: true,
    tag: "tag:yaml.org,2002:null",
    test: /^(?:~|[Nn]ull|NULL)?$/,
    resolve: () => new nt(null),
    stringify: ({ source: t }, e) => typeof t == "string" && jo.test.test(t) ? t : e.options.nullStr
  }, lc = {
    identify: (t) => typeof t == "boolean",
    default: true,
    tag: "tag:yaml.org,2002:bool",
    test: /^(?:[Tt]rue|TRUE|[Ff]alse|FALSE)$/,
    resolve: (t) => new nt(t[0] === "t" || t[0] === "T"),
    stringify({ source: t, value: e }, n) {
      if (t && lc.test.test(t)) {
        const r = t[0] === "t" || t[0] === "T";
        if (e === r) return t;
      }
      return e ? n.options.trueStr : n.options.falseStr;
    }
  };
  function ur({ format: t, minFractionDigits: e, tag: n, value: r }) {
    if (typeof r == "bigint") return String(r);
    const i = typeof r == "number" ? r : Number(r);
    if (!isFinite(i)) return isNaN(i) ? ".nan" : i < 0 ? "-.inf" : ".inf";
    let a = Object.is(r, -0) ? "-0" : JSON.stringify(r);
    if (!t && e && (!n || n === "tag:yaml.org,2002:float") && /^-?\d/.test(a) && !a.includes("e")) {
      let c = a.indexOf(".");
      c < 0 && (c = a.length, a += ".");
      let u = e - (a.length - c - 1);
      for (; u-- > 0; ) a += "0";
    }
    return a;
  }
  const hf = {
    identify: (t) => typeof t == "number",
    default: true,
    tag: "tag:yaml.org,2002:float",
    test: /^(?:[-+]?\.(?:inf|Inf|INF)|\.nan|\.NaN|\.NAN)$/,
    resolve: (t) => t.slice(-3).toLowerCase() === "nan" ? NaN : t[0] === "-" ? Number.NEGATIVE_INFINITY : Number.POSITIVE_INFINITY,
    stringify: ur
  }, pf = {
    identify: (t) => typeof t == "number",
    default: true,
    tag: "tag:yaml.org,2002:float",
    format: "EXP",
    test: /^[-+]?(?:\.[0-9]+|[0-9]+(?:\.[0-9]*)?)[eE][-+]?[0-9]+$/,
    resolve: (t) => parseFloat(t),
    stringify(t) {
      const e = Number(t.value);
      return isFinite(e) ? e.toExponential() : ur(t);
    }
  }, mf = {
    identify: (t) => typeof t == "number",
    default: true,
    tag: "tag:yaml.org,2002:float",
    test: /^[-+]?(?:\.[0-9]+|[0-9]+\.[0-9]*)$/,
    resolve(t) {
      const e = new nt(parseFloat(t)), n = t.indexOf(".");
      return n !== -1 && t[t.length - 1] === "0" && (e.minFractionDigits = t.length - n - 1), e;
    },
    stringify: ur
  }, Go = (t) => typeof t == "bigint" || Number.isInteger(t), cc = (t, e, n, { intAsBigInt: r }) => r ? BigInt(t) : parseInt(t.substring(e), n);
  function gf(t, e, n) {
    const { value: r } = t;
    return Go(r) && r >= 0 ? n + r.toString(e) : ur(t);
  }
  const vf = {
    identify: (t) => Go(t) && t >= 0,
    default: true,
    tag: "tag:yaml.org,2002:int",
    format: "OCT",
    test: /^0o[0-7]+$/,
    resolve: (t, e, n) => cc(t, 2, 8, n),
    stringify: (t) => gf(t, 8, "0o")
  }, yf = {
    identify: Go,
    default: true,
    tag: "tag:yaml.org,2002:int",
    test: /^[-+]?[0-9]+$/,
    resolve: (t, e, n) => cc(t, 0, 10, n),
    stringify: ur
  }, bf = {
    identify: (t) => Go(t) && t >= 0,
    default: true,
    tag: "tag:yaml.org,2002:int",
    format: "HEX",
    test: /^0x[0-9a-fA-F]+$/,
    resolve: (t, e, n) => cc(t, 2, 16, n),
    stringify: (t) => gf(t, 16, "0x")
  }, $w = [
    Vi,
    Yi,
    Yo,
    jo,
    lc,
    vf,
    yf,
    bf,
    hf,
    pf,
    mf
  ];
  function Eu(t) {
    return typeof t == "bigint" || Number.isInteger(t);
  }
  const Qs = ({ value: t }) => JSON.stringify(t), Ww = [
    {
      identify: (t) => typeof t == "string",
      default: true,
      tag: "tag:yaml.org,2002:str",
      resolve: (t) => t,
      stringify: Qs
    },
    {
      identify: (t) => t == null,
      createNode: () => new nt(null),
      default: true,
      tag: "tag:yaml.org,2002:null",
      test: /^null$/,
      resolve: () => null,
      stringify: Qs
    },
    {
      identify: (t) => typeof t == "boolean",
      default: true,
      tag: "tag:yaml.org,2002:bool",
      test: /^true$|^false$/,
      resolve: (t) => t === "true",
      stringify: Qs
    },
    {
      identify: Eu,
      default: true,
      tag: "tag:yaml.org,2002:int",
      test: /^-?(?:0|[1-9][0-9]*)$/,
      resolve: (t, e, { intAsBigInt: n }) => n ? BigInt(t) : parseInt(t, 10),
      stringify: ({ value: t }) => Eu(t) ? t.toString() : JSON.stringify(t)
    },
    {
      identify: (t) => typeof t == "number",
      default: true,
      tag: "tag:yaml.org,2002:float",
      test: /^-?(?:0|[1-9][0-9]*)(?:\.[0-9]*)?(?:[eE][-+]?[0-9]+)?$/,
      resolve: (t) => parseFloat(t),
      stringify: Qs
    }
  ], zw = {
    default: true,
    tag: "",
    test: /^/,
    resolve(t, e) {
      return e(`Unresolved plain scalar ${JSON.stringify(t)}`), t;
    }
  }, Hw = [
    Vi,
    Yi
  ].concat(Ww, zw), uc = {
    identify: (t) => t instanceof Uint8Array,
    default: false,
    tag: "tag:yaml.org,2002:binary",
    resolve(t, e) {
      if (typeof atob == "function") {
        const n = atob(t.replace(/[\n\r]/g, "")), r = new Uint8Array(n.length);
        for (let i = 0; i < n.length; ++i) r[i] = n.charCodeAt(i);
        return r;
      } else return e("This environment does not support reading binary tags; either Buffer or atob is required"), t;
    },
    stringify({ comment: t, type: e, value: n }, r, i, a) {
      if (!n) return "";
      const c = n;
      let u;
      if (typeof btoa == "function") {
        let f = "";
        for (let h = 0; h < c.length; ++h) f += String.fromCharCode(c[h]);
        u = btoa(f);
      } else throw new Error("This environment does not support writing binary tags; either Buffer or btoa is required");
      if (e ?? (e = nt.BLOCK_LITERAL), e !== nt.QUOTE_DOUBLE) {
        const f = Math.max(r.options.lineWidth - r.indent.length, r.options.minContentWidth), h = Math.ceil(u.length / f), v = new Array(h);
        for (let y = 0, m = 0; y < h; ++y, m += f) v[y] = u.substr(m, f);
        u = v.join(e === nt.BLOCK_LITERAL ? `
` : " ");
      }
      return oc({
        comment: t,
        type: e,
        value: u
      }, r, i, a);
    }
  };
  function wf(t, e) {
    if (Rs(t)) for (let n = 0; n < t.items.length; ++n) {
      let r = t.items[n];
      if (!un(r)) {
        if (Cs(r)) {
          r.items.length > 1 && e("Each pair must have its own sequence indicator");
          const i = r.items[0] || new Fn(new nt(null));
          if (r.commentBefore && (i.key.commentBefore = i.key.commentBefore ? `${r.commentBefore}
${i.key.commentBefore}` : r.commentBefore), r.comment) {
            const a = i.value ?? i.key;
            a.comment = a.comment ? `${r.comment}
${a.comment}` : r.comment;
          }
          r = i;
        }
        t.items[n] = un(r) ? r : new Fn(r);
      }
    }
    else e("Expected a sequence for this tag");
    return t;
  }
  function kf(t, e, n) {
    const { replacer: r } = n, i = new ui(t);
    i.tag = "tag:yaml.org,2002:pairs";
    let a = 0;
    if (e && Symbol.iterator in Object(e)) for (let c of e) {
      typeof r == "function" && (c = r.call(e, String(a++), c));
      let u, f;
      if (Array.isArray(c)) if (c.length === 2) u = c[0], f = c[1];
      else throw new TypeError(`Expected [key, value] tuple: ${c}`);
      else if (c && c instanceof Object) {
        const h = Object.keys(c);
        if (h.length === 1) u = h[0], f = c[u];
        else throw new TypeError(`Expected tuple with one key, not ${h.length} keys`);
      } else u = c;
      i.items.push(ac(u, f, n));
    }
    return i;
  }
  const dc = {
    collection: "seq",
    default: false,
    tag: "tag:yaml.org,2002:pairs",
    resolve: wf,
    createNode: kf
  };
  class Ri extends ui {
    constructor() {
      super(), this.add = Qn.prototype.add.bind(this), this.delete = Qn.prototype.delete.bind(this), this.get = Qn.prototype.get.bind(this), this.has = Qn.prototype.has.bind(this), this.set = Qn.prototype.set.bind(this), this.tag = Ri.tag;
    }
    toJSON(e, n) {
      if (!n) return super.toJSON(e);
      const r = /* @__PURE__ */ new Map();
      (n == null ? void 0 : n.onCreate) && n.onCreate(r);
      for (const i of this.items) {
        let a, c;
        if (un(i) ? (a = er(i.key, "", n), c = er(i.value, a, n)) : a = er(i, "", n), r.has(a)) throw new Error("Ordered maps must not include duplicate keys");
        r.set(a, c);
      }
      return r;
    }
    static from(e, n, r) {
      const i = kf(e, n, r), a = new this();
      return a.items = i.items, a;
    }
  }
  Ri.tag = "tag:yaml.org,2002:omap";
  const fc = {
    collection: "seq",
    identify: (t) => t instanceof Map,
    nodeClass: Ri,
    default: false,
    tag: "tag:yaml.org,2002:omap",
    resolve(t, e) {
      const n = wf(t, e), r = [];
      for (const { key: i } of n.items) Ht(i) && (r.includes(i.value) ? e(`Ordered maps must not include duplicate keys: ${i.value}`) : r.push(i.value));
      return Object.assign(new Ri(), n);
    },
    createNode: (t, e, n) => Ri.from(t, e, n)
  };
  function _f({ value: t, source: e }, n) {
    return e && (t ? Sf : xf).test.test(e) ? e : t ? n.options.trueStr : n.options.falseStr;
  }
  const Sf = {
    identify: (t) => t === true,
    default: true,
    tag: "tag:yaml.org,2002:bool",
    test: /^(?:Y|y|[Yy]es|YES|[Tt]rue|TRUE|[Oo]n|ON)$/,
    resolve: () => new nt(true),
    stringify: _f
  }, xf = {
    identify: (t) => t === false,
    default: true,
    tag: "tag:yaml.org,2002:bool",
    test: /^(?:N|n|[Nn]o|NO|[Ff]alse|FALSE|[Oo]ff|OFF)$/,
    resolve: () => new nt(false),
    stringify: _f
  }, qw = {
    identify: (t) => typeof t == "number",
    default: true,
    tag: "tag:yaml.org,2002:float",
    test: /^(?:[-+]?\.(?:inf|Inf|INF)|\.nan|\.NaN|\.NAN)$/,
    resolve: (t) => t.slice(-3).toLowerCase() === "nan" ? NaN : t[0] === "-" ? Number.NEGATIVE_INFINITY : Number.POSITIVE_INFINITY,
    stringify: ur
  }, Vw = {
    identify: (t) => typeof t == "number",
    default: true,
    tag: "tag:yaml.org,2002:float",
    format: "EXP",
    test: /^[-+]?(?:[0-9][0-9_]*)?(?:\.[0-9_]*)?[eE][-+]?[0-9]+$/,
    resolve: (t) => parseFloat(t.replace(/_/g, "")),
    stringify(t) {
      const e = Number(t.value);
      return isFinite(e) ? e.toExponential() : ur(t);
    }
  }, Yw = {
    identify: (t) => typeof t == "number",
    default: true,
    tag: "tag:yaml.org,2002:float",
    test: /^[-+]?(?:[0-9][0-9_]*)?\.[0-9_]*$/,
    resolve(t) {
      const e = new nt(parseFloat(t.replace(/_/g, ""))), n = t.indexOf(".");
      if (n !== -1) {
        const r = t.substring(n + 1).replace(/_/g, "");
        r[r.length - 1] === "0" && (e.minFractionDigits = r.length);
      }
      return e;
    },
    stringify: ur
  }, Is = (t) => typeof t == "bigint" || Number.isInteger(t);
  function Xo(t, e, n, { intAsBigInt: r }) {
    const i = t[0];
    if ((i === "-" || i === "+") && (e += 1), t = t.substring(e).replace(/_/g, ""), r) {
      switch (n) {
        case 2:
          t = `0b${t}`;
          break;
        case 8:
          t = `0o${t}`;
          break;
        case 16:
          t = `0x${t}`;
          break;
      }
      const c = BigInt(t);
      return i === "-" ? BigInt(-1) * c : c;
    }
    const a = parseInt(t, n);
    return i === "-" ? -1 * a : a;
  }
  function hc(t, e, n) {
    const { value: r } = t;
    if (Is(r)) {
      const i = r.toString(e);
      return r < 0 ? "-" + n + i.substr(1) : n + i;
    }
    return ur(t);
  }
  const jw = {
    identify: Is,
    default: true,
    tag: "tag:yaml.org,2002:int",
    format: "BIN",
    test: /^[-+]?0b[0-1_]+$/,
    resolve: (t, e, n) => Xo(t, 2, 2, n),
    stringify: (t) => hc(t, 2, "0b")
  }, Gw = {
    identify: Is,
    default: true,
    tag: "tag:yaml.org,2002:int",
    format: "OCT",
    test: /^[-+]?0[0-7_]+$/,
    resolve: (t, e, n) => Xo(t, 1, 8, n),
    stringify: (t) => hc(t, 8, "0")
  }, Xw = {
    identify: Is,
    default: true,
    tag: "tag:yaml.org,2002:int",
    test: /^[-+]?[0-9][0-9_]*$/,
    resolve: (t, e, n) => Xo(t, 0, 10, n),
    stringify: ur
  }, Kw = {
    identify: Is,
    default: true,
    tag: "tag:yaml.org,2002:int",
    format: "HEX",
    test: /^[-+]?0x[0-9a-fA-F_]+$/,
    resolve: (t, e, n) => Xo(t, 2, 16, n),
    stringify: (t) => hc(t, 16, "0x")
  };
  class Ii extends Qn {
    constructor(e) {
      super(e), this.tag = Ii.tag;
    }
    add(e) {
      let n;
      un(e) ? n = e : e && typeof e == "object" && "key" in e && "value" in e && e.value === null ? n = new Fn(e.key, null) : n = new Fn(e, null), oi(this.items, n.key) || this.items.push(n);
    }
    get(e, n) {
      const r = oi(this.items, e);
      return !n && un(r) ? Ht(r.key) ? r.key.value : r.key : r;
    }
    set(e, n) {
      if (typeof n != "boolean") throw new Error(`Expected boolean value for set(key, value) in a YAML set, not ${typeof n}`);
      const r = oi(this.items, e);
      r && !n ? this.items.splice(this.items.indexOf(r), 1) : !r && n && this.items.push(new Fn(e));
    }
    toJSON(e, n) {
      return super.toJSON(e, n, Set);
    }
    toString(e, n, r) {
      if (!e) return JSON.stringify(this);
      if (this.hasAllNullValues(true)) return super.toString(Object.assign({}, e, {
        allNullValues: true
      }), n, r);
      throw new Error("Set items must all have null values");
    }
    static from(e, n, r) {
      const { replacer: i } = r, a = new this(e);
      if (n && Symbol.iterator in Object(n)) for (let c of n) typeof i == "function" && (c = i.call(n, c, c)), a.items.push(ac(c, null, r));
      return a;
    }
  }
  Ii.tag = "tag:yaml.org,2002:set";
  const pc = {
    collection: "map",
    identify: (t) => t instanceof Set,
    nodeClass: Ii,
    default: false,
    tag: "tag:yaml.org,2002:set",
    createNode: (t, e, n) => Ii.from(t, e, n),
    resolve(t, e) {
      if (Cs(t)) {
        if (t.hasAllNullValues(true)) return Object.assign(new Ii(), t);
        e("Set items must all have null values");
      } else e("Expected a mapping for this tag");
      return t;
    }
  };
  function mc(t, e) {
    const n = t[0], r = n === "-" || n === "+" ? t.substring(1) : t, i = (c) => e ? BigInt(c) : Number(c), a = r.replace(/_/g, "").split(":").reduce((c, u) => c * i(60) + i(u), i(0));
    return n === "-" ? i(-1) * a : a;
  }
  function Tf(t) {
    let { value: e } = t, n = (c) => c;
    if (typeof e == "bigint") n = (c) => BigInt(c);
    else if (isNaN(e) || !isFinite(e)) return ur(t);
    let r = "";
    e < 0 && (r = "-", e *= n(-1));
    const i = n(60), a = [
      e % i
    ];
    return e < 60 ? a.unshift(0) : (e = (e - a[0]) / i, a.unshift(e % i), e >= 60 && (e = (e - a[0]) / i, a.unshift(e))), r + a.map((c) => String(c).padStart(2, "0")).join(":").replace(/000000\d*$/, "");
  }
  const Ef = {
    identify: (t) => typeof t == "bigint" || Number.isInteger(t),
    default: true,
    tag: "tag:yaml.org,2002:int",
    format: "TIME",
    test: /^[-+]?[0-9][0-9_]*(?::[0-5]?[0-9])+$/,
    resolve: (t, e, { intAsBigInt: n }) => mc(t, n),
    stringify: Tf
  }, Af = {
    identify: (t) => typeof t == "number",
    default: true,
    tag: "tag:yaml.org,2002:float",
    format: "TIME",
    test: /^[-+]?[0-9][0-9_]*(?::[0-5]?[0-9])+\.[0-9_]*$/,
    resolve: (t) => mc(t, false),
    stringify: Tf
  }, Ko = {
    identify: (t) => t instanceof Date,
    default: true,
    tag: "tag:yaml.org,2002:timestamp",
    test: RegExp("^([0-9]{4})-([0-9]{1,2})-([0-9]{1,2})(?:(?:t|T|[ \\t]+)([0-9]{1,2}):([0-9]{1,2}):([0-9]{1,2}(\\.[0-9]+)?)(?:[ \\t]*(Z|[-+][012]?[0-9](?::[0-9]{2})?))?)?$"),
    resolve(t) {
      const e = t.match(Ko.test);
      if (!e) throw new Error("!!timestamp expects a date, starting with yyyy-mm-dd");
      const [, n, r, i, a, c, u] = e.map(Number), f = e[7] ? Number((e[7] + "00").substr(1, 3)) : 0;
      let h = Date.UTC(n, r - 1, i, a || 0, c || 0, u || 0, f);
      const v = e[8];
      if (v && v !== "Z") {
        let y = mc(v, false);
        Math.abs(y) < 30 && (y *= 60), h -= 6e4 * y;
      }
      return new Date(h);
    },
    stringify: ({ value: t }) => (t == null ? void 0 : t.toISOString().replace(/(T00:00:00)?\.000Z$/, "")) ?? ""
  }, Au = [
    Vi,
    Yi,
    Yo,
    jo,
    Sf,
    xf,
    jw,
    Gw,
    Xw,
    Kw,
    qw,
    Vw,
    Yw,
    uc,
    Mr,
    fc,
    dc,
    pc,
    Ef,
    Af,
    Ko
  ], Pu = /* @__PURE__ */ new Map([
    [
      "core",
      $w
    ],
    [
      "failsafe",
      [
        Vi,
        Yi,
        Yo
      ]
    ],
    [
      "json",
      Hw
    ],
    [
      "yaml11",
      Au
    ],
    [
      "yaml-1.1",
      Au
    ]
  ]), Mu = {
    binary: uc,
    bool: lc,
    float: mf,
    floatExp: pf,
    floatNaN: hf,
    floatTime: Af,
    int: yf,
    intHex: bf,
    intOct: vf,
    intTime: Ef,
    map: Vi,
    merge: Mr,
    null: jo,
    omap: fc,
    pairs: dc,
    seq: Yi,
    set: pc,
    timestamp: Ko
  }, Jw = {
    "tag:yaml.org,2002:binary": uc,
    "tag:yaml.org,2002:merge": Mr,
    "tag:yaml.org,2002:omap": fc,
    "tag:yaml.org,2002:pairs": dc,
    "tag:yaml.org,2002:set": pc,
    "tag:yaml.org,2002:timestamp": Ko
  };
  function Na(t, e, n) {
    const r = Pu.get(e);
    if (r && !t) return n && !r.includes(Mr) ? r.concat(Mr) : r.slice();
    let i = r;
    if (!i) if (Array.isArray(t)) i = [];
    else {
      const a = Array.from(Pu.keys()).filter((c) => c !== "yaml11").map((c) => JSON.stringify(c)).join(", ");
      throw new Error(`Unknown schema "${e}"; use one of ${a} or define customTags array`);
    }
    if (Array.isArray(t)) for (const a of t) i = i.concat(a);
    else typeof t == "function" && (i = t(i.slice()));
    return n && (i = i.concat(Mr)), i.reduce((a, c) => {
      const u = typeof c == "string" ? Mu[c] : c;
      if (!u) {
        const f = JSON.stringify(c), h = Object.keys(Mu).map((v) => JSON.stringify(v)).join(", ");
        throw new Error(`Unknown custom tag ${f}; use one of ${h}`);
      }
      return a.includes(u) || a.push(u), a;
    }, []);
  }
  const Zw = (t, e) => t.key < e.key ? -1 : t.key > e.key ? 1 : 0;
  class gc {
    constructor({ compat: e, customTags: n, merge: r, resolveKnownTags: i, schema: a, sortMapEntries: c, toStringDefaults: u }) {
      this.compat = Array.isArray(e) ? Na(e, "compat") : e ? Na(null, e) : null, this.name = typeof a == "string" && a || "core", this.knownTags = i ? Jw : {}, this.tags = Na(n, this.name, r), this.toStringOptions = u ?? null, Object.defineProperty(this, zr, {
        value: Vi
      }), Object.defineProperty(this, yr, {
        value: Yo
      }), Object.defineProperty(this, zi, {
        value: Yi
      }), this.sortMapEntries = typeof c == "function" ? c : c === true ? Zw : null;
    }
    clone() {
      const e = Object.create(gc.prototype, Object.getOwnPropertyDescriptors(this));
      return e.tags = this.tags.slice(), e;
    }
  }
  function Qw(t, e) {
    var _a2;
    const n = [];
    let r = e.directives === true;
    if (e.directives !== false && t.directives) {
      const f = t.directives.toString(t);
      f ? (n.push(f), r = true) : t.directives.docStart && (r = true);
    }
    r && n.push("---");
    const i = af(t, e), { commentString: a } = i.options;
    if (t.commentBefore) {
      n.length !== 1 && n.unshift("");
      const f = a(t.commentBefore);
      n.unshift(Sr(f, ""));
    }
    let c = false, u = null;
    if (t.contents) {
      if (cn(t.contents)) {
        if (t.contents.spaceBefore && r && n.push(""), t.contents.commentBefore) {
          const v = a(t.contents.commentBefore);
          n.push(Sr(v, ""));
        }
        i.forceBlockIndent = !!t.comment, u = t.contents.comment;
      }
      const f = u ? void 0 : () => c = true;
      let h = Ui(t.contents, i, () => u = null, f);
      u && (h += si(h, "", a(u))), (h[0] === "|" || h[0] === ">") && n[n.length - 1] === "---" ? n[n.length - 1] = `--- ${h}` : n.push(h);
    } else n.push(Ui(t.contents, i));
    if ((_a2 = t.directives) == null ? void 0 : _a2.docEnd) if (t.comment) {
      const f = a(t.comment);
      f.includes(`
`) ? (n.push("..."), n.push(Sr(f, ""))) : n.push(`... ${f}`);
    } else n.push("...");
    else {
      let f = t.comment;
      f && c && (f = f.replace(/^\n+/, "")), f && ((!c || u) && n[n.length - 1] !== "" && n.push(""), n.push(Sr(a(f), "")));
    }
    return n.join(`
`) + `
`;
  }
  class Ls {
    constructor(e, n, r) {
      this.commentBefore = null, this.comment = null, this.errors = [], this.warnings = [], Object.defineProperty(this, tr, {
        value: Ml
      });
      let i = null;
      typeof n == "function" || Array.isArray(n) ? i = n : r === void 0 && n && (r = n, n = void 0);
      const a = Object.assign({
        intAsBigInt: false,
        keepSourceTokens: false,
        logLevel: "warn",
        prettyErrors: true,
        strict: true,
        stringKeys: false,
        uniqueKeys: true,
        version: "1.2"
      }, r);
      this.options = a;
      let { version: c } = a;
      (r == null ? void 0 : r._directives) ? (this.directives = r._directives.atDocument(), this.directives.yaml.explicit && (c = this.directives.yaml.version)) : this.directives = new Ln({
        version: c
      }), this.setSchema(c, r), this.contents = e === void 0 ? null : this.createNode(e, i, r);
    }
    clone() {
      const e = Object.create(Ls.prototype, {
        [tr]: {
          value: Ml
        }
      });
      return e.commentBefore = this.commentBefore, e.comment = this.comment, e.errors = this.errors.slice(), e.warnings = this.warnings.slice(), e.options = Object.assign({}, this.options), this.directives && (e.directives = this.directives.clone()), e.schema = this.schema.clone(), e.contents = cn(this.contents) ? this.contents.clone(e.schema) : this.contents, this.range && (e.range = this.range.slice()), e;
    }
    add(e) {
      wi(this.contents) && this.contents.add(e);
    }
    addIn(e, n) {
      wi(this.contents) && this.contents.addIn(e, n);
    }
    createAlias(e, n) {
      if (!e.anchor) {
        const r = tf(this);
        e.anchor = !n || r.has(n) ? nf(n || "a", r) : n;
      }
      return new sc(e.anchor);
    }
    createNode(e, n, r) {
      let i;
      if (typeof n == "function") e = n.call({
        "": e
      }, "", e), i = n;
      else if (Array.isArray(n)) {
        const M = (T) => typeof T == "number" || T instanceof String || T instanceof Number, L = n.filter(M).map(String);
        L.length > 0 && (n = n.concat(L)), i = n;
      } else r === void 0 && n && (r = n, n = void 0);
      const { aliasDuplicateObjects: a, anchorPrefix: c, flow: u, keepUndefined: f, onTagObj: h, tag: v } = r ?? {}, { onAnchor: y, setAnchors: m, sourceObjects: k } = Aw(this, c || "a"), E = {
        aliasDuplicateObjects: a ?? true,
        keepUndefined: f ?? false,
        onAnchor: y,
        onTagObj: h,
        replacer: i,
        schema: this.schema,
        sourceObjects: k
      }, b = _s(e, v, E);
      return u && an(b) && (b.flow = true), m(), b;
    }
    createPair(e, n, r = {}) {
      const i = this.createNode(e, null, r), a = this.createNode(n, null, r);
      return new Fn(i, a);
    }
    delete(e) {
      return wi(this.contents) ? this.contents.delete(e) : false;
    }
    deleteIn(e) {
      return is(e) ? this.contents == null ? false : (this.contents = null, true) : wi(this.contents) ? this.contents.deleteIn(e) : false;
    }
    get(e, n) {
      return an(this.contents) ? this.contents.get(e, n) : void 0;
    }
    getIn(e, n) {
      return is(e) ? !n && Ht(this.contents) ? this.contents.value : this.contents : an(this.contents) ? this.contents.getIn(e, n) : void 0;
    }
    has(e) {
      return an(this.contents) ? this.contents.has(e) : false;
    }
    hasIn(e) {
      return is(e) ? this.contents !== void 0 : an(this.contents) ? this.contents.hasIn(e) : false;
    }
    set(e, n) {
      this.contents == null ? this.contents = Oo(this.schema, [
        e
      ], n) : wi(this.contents) && this.contents.set(e, n);
    }
    setIn(e, n) {
      is(e) ? this.contents = n : this.contents == null ? this.contents = Oo(this.schema, Array.from(e), n) : wi(this.contents) && this.contents.setIn(e, n);
    }
    setSchema(e, n = {}) {
      typeof e == "number" && (e = String(e));
      let r;
      switch (e) {
        case "1.1":
          this.directives ? this.directives.yaml.version = "1.1" : this.directives = new Ln({
            version: "1.1"
          }), r = {
            resolveKnownTags: false,
            schema: "yaml-1.1"
          };
          break;
        case "1.2":
        case "next":
          this.directives ? this.directives.yaml.version = e : this.directives = new Ln({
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
      if (n.schema instanceof Object) this.schema = n.schema;
      else if (r) this.schema = new gc(Object.assign(r, n));
      else throw new Error("With a null YAML version, the { schema: Schema } option is required");
    }
    toJS({ json: e, jsonArg: n, mapAsMap: r, maxAliasCount: i, onAnchor: a, reviver: c } = {}) {
      const u = {
        anchors: /* @__PURE__ */ new Map(),
        doc: this,
        keep: !e,
        mapAsMap: r === true,
        mapKeyWarned: false,
        maxAliasCount: typeof i == "number" ? i : 100
      }, f = er(this.contents, n ?? "", u);
      if (typeof a == "function") for (const { count: h, res: v } of u.anchors.values()) a(v, h);
      return typeof c == "function" ? Ai(c, {
        "": f
      }, "", f) : f;
    }
    toJSON(e, n) {
      return this.toJS({
        json: true,
        jsonArg: e,
        mapAsMap: false,
        onAnchor: n
      });
    }
    toString(e = {}) {
      if (this.errors.length > 0) throw new Error("Document with errors cannot be stringified");
      if ("indent" in e && (!Number.isInteger(e.indent) || Number(e.indent) <= 0)) {
        const n = JSON.stringify(e.indent);
        throw new Error(`"indent" option must be a positive integer, not ${n}`);
      }
      return Qw(this, e);
    }
  }
  function wi(t) {
    if (an(t)) return true;
    throw new Error("Expected a YAML collection as document contents");
  }
  class Pf extends Error {
    constructor(e, n, r, i) {
      super(), this.name = e, this.code = r, this.message = i, this.pos = n;
    }
  }
  class ss extends Pf {
    constructor(e, n, r) {
      super("YAMLParseError", e, n, r);
    }
  }
  class e0 extends Pf {
    constructor(e, n, r) {
      super("YAMLWarning", e, n, r);
    }
  }
  const Cu = (t, e) => (n) => {
    if (n.pos[0] === -1) return;
    n.linePos = n.pos.map((u) => e.linePos(u));
    const { line: r, col: i } = n.linePos[0];
    n.message += ` at line ${r}, column ${i}`;
    let a = i - 1, c = t.substring(e.lineStarts[r - 1], e.lineStarts[r]).replace(/[\n\r]+$/, "");
    if (a >= 60 && c.length > 80) {
      const u = Math.min(a - 39, c.length - 79);
      c = "\u2026" + c.substring(u), a -= u - 1;
    }
    if (c.length > 80 && (c = c.substring(0, 79) + "\u2026"), r > 1 && /^ *$/.test(c.substring(0, a))) {
      let u = t.substring(e.lineStarts[r - 2], e.lineStarts[r - 1]);
      u.length > 80 && (u = u.substring(0, 79) + `\u2026
`), c = u + c;
    }
    if (/[^ ]/.test(c)) {
      let u = 1;
      const f = n.linePos[1];
      (f == null ? void 0 : f.line) === r && f.col > i && (u = Math.max(1, Math.min(f.col - i, 80 - a)));
      const h = " ".repeat(a) + "^".repeat(u);
      n.message += `:

${c}
${h}
`;
    }
  };
  function Bi(t, { flow: e, indicator: n, next: r, offset: i, onError: a, parentIndent: c, startOnNewline: u }) {
    let f = false, h = u, v = u, y = "", m = "", k = false, E = false, b = null, M = null, L = null, T = null, U = null, S = null, I = null;
    for (const W of t) switch (E && (W.type !== "space" && W.type !== "newline" && W.type !== "comma" && a(W.offset, "MISSING_CHAR", "Tags and anchors must be separated from the next token by white space"), E = false), b && (h && W.type !== "comment" && W.type !== "newline" && a(b, "TAB_AS_INDENT", "Tabs are not allowed as indentation"), b = null), W.type) {
      case "space":
        !e && (n !== "doc-start" || (r == null ? void 0 : r.type) !== "flow-collection") && W.source.includes("	") && (b = W), v = true;
        break;
      case "comment": {
        v || a(W, "MISSING_CHAR", "Comments must be separated from other tokens by white space characters");
        const me = W.source.substring(1) || " ";
        y ? y += m + me : y = me, m = "", h = false;
        break;
      }
      case "newline":
        h ? y ? y += W.source : (!S || n !== "seq-item-ind") && (f = true) : m += W.source, h = true, k = true, (M || L) && (T = W), v = true;
        break;
      case "anchor":
        M && a(W, "MULTIPLE_ANCHORS", "A node can have at most one anchor"), W.source.endsWith(":") && a(W.offset + W.source.length - 1, "BAD_ALIAS", "Anchor ending in : is ambiguous", true), M = W, I ?? (I = W.offset), h = false, v = false, E = true;
        break;
      case "tag": {
        L && a(W, "MULTIPLE_TAGS", "A node can have at most one tag"), L = W, I ?? (I = W.offset), h = false, v = false, E = true;
        break;
      }
      case n:
        (M || L) && a(W, "BAD_PROP_ORDER", `Anchors and tags must be after the ${W.source} indicator`), S && a(W, "UNEXPECTED_TOKEN", `Unexpected ${W.source} in ${e ?? "collection"}`), S = W, h = n === "seq-item-ind" || n === "explicit-key-ind", v = false;
        break;
      case "comma":
        if (e) {
          U && a(W, "UNEXPECTED_TOKEN", `Unexpected , in ${e}`), U = W, h = false, v = false;
          break;
        }
      default:
        a(W, "UNEXPECTED_TOKEN", `Unexpected ${W.type} token`), h = false, v = false;
    }
    const O = t[t.length - 1], H = O ? O.offset + O.source.length : i;
    return E && r && r.type !== "space" && r.type !== "newline" && r.type !== "comma" && (r.type !== "scalar" || r.source !== "") && a(r.offset, "MISSING_CHAR", "Tags and anchors must be separated from the next token by white space"), b && (h && b.indent <= c || (r == null ? void 0 : r.type) === "block-map" || (r == null ? void 0 : r.type) === "block-seq") && a(b, "TAB_AS_INDENT", "Tabs are not allowed as indentation"), {
      comma: U,
      found: S,
      spaceBefore: f,
      comment: y,
      hasNewline: k,
      anchor: M,
      tag: L,
      newlineAfterProp: T,
      end: H,
      start: I ?? H
    };
  }
  function Ss(t) {
    if (!t) return null;
    switch (t.type) {
      case "alias":
      case "scalar":
      case "double-quoted-scalar":
      case "single-quoted-scalar":
        if (t.source.includes(`
`)) return true;
        if (t.end) {
          for (const e of t.end) if (e.type === "newline") return true;
        }
        return false;
      case "flow-collection":
        for (const e of t.items) {
          for (const n of e.start) if (n.type === "newline") return true;
          if (e.sep) {
            for (const n of e.sep) if (n.type === "newline") return true;
          }
          if (Ss(e.key) || Ss(e.value)) return true;
        }
        return false;
      default:
        return true;
    }
  }
  function Ll(t, e, n) {
    if ((e == null ? void 0 : e.type) === "flow-collection") {
      const r = e.end[0];
      r.indent === t && (r.source === "]" || r.source === "}") && Ss(e) && n(r, "BAD_INDENT", "Flow end indicator should be more indented than parent", true);
    }
  }
  function Mf(t, e, n) {
    const { uniqueKeys: r } = t.options;
    if (r === false) return false;
    const i = typeof r == "function" ? r : (a, c) => a === c || Ht(a) && Ht(c) && a.value === c.value;
    return e.some((a) => i(a.key, n));
  }
  const Ru = "All mapping items must start at the same column";
  function t0({ composeNode: t, composeEmptyNode: e }, n, r, i, a) {
    var _a2;
    const c = (a == null ? void 0 : a.nodeClass) ?? Qn, u = new c(n.schema);
    n.atRoot && (n.atRoot = false);
    let f = r.offset, h = null;
    for (const v of r.items) {
      const { start: y, key: m, sep: k, value: E } = v, b = Bi(y, {
        indicator: "explicit-key-ind",
        next: m ?? (k == null ? void 0 : k[0]),
        offset: f,
        onError: i,
        parentIndent: r.indent,
        startOnNewline: true
      }), M = !b.found;
      if (M) {
        if (m && (m.type === "block-seq" ? i(f, "BLOCK_AS_IMPLICIT_KEY", "A block sequence may not be used as an implicit map key") : "indent" in m && m.indent !== r.indent && i(f, "BAD_INDENT", Ru)), !b.anchor && !b.tag && !k) {
          h = b.end, b.comment && (u.comment ? u.comment += `
` + b.comment : u.comment = b.comment);
          continue;
        }
        (b.newlineAfterProp || Ss(m)) && i(m ?? y[y.length - 1], "MULTILINE_IMPLICIT_KEY", "Implicit keys need to be on a single line");
      } else ((_a2 = b.found) == null ? void 0 : _a2.indent) !== r.indent && i(f, "BAD_INDENT", Ru);
      n.atKey = true;
      const L = b.end, T = m ? t(n, m, b, i) : e(n, L, y, null, b, i);
      n.schema.compat && Ll(r.indent, m, i), n.atKey = false, Mf(n, u.items, T) && i(L, "DUPLICATE_KEY", "Map keys must be unique");
      const U = Bi(k ?? [], {
        indicator: "map-value-ind",
        next: E,
        offset: T.range[2],
        onError: i,
        parentIndent: r.indent,
        startOnNewline: !m || m.type === "block-scalar"
      });
      if (f = U.end, U.found) {
        M && ((E == null ? void 0 : E.type) === "block-map" && !U.hasNewline && i(f, "BLOCK_AS_IMPLICIT_KEY", "Nested mappings are not allowed in compact mappings"), n.options.strict && b.start < U.found.offset - 1024 && i(T.range, "KEY_OVER_1024_CHARS", "The : indicator must be at most 1024 chars after the start of an implicit block mapping key"));
        const S = E ? t(n, E, U, i) : e(n, f, k, null, U, i);
        n.schema.compat && Ll(r.indent, E, i), f = S.range[2];
        const I = new Fn(T, S);
        n.options.keepSourceTokens && (I.srcToken = v), u.items.push(I);
      } else {
        M && i(T.range, "MISSING_CHAR", "Implicit map keys need to be followed by map values"), U.comment && (T.comment ? T.comment += `
` + U.comment : T.comment = U.comment);
        const S = new Fn(T);
        n.options.keepSourceTokens && (S.srcToken = v), u.items.push(S);
      }
    }
    return h && h < f && i(h, "IMPOSSIBLE", "Map comment with trailing content"), u.range = [
      r.offset,
      f,
      h ?? f
    ], u;
  }
  function n0({ composeNode: t, composeEmptyNode: e }, n, r, i, a) {
    const c = (a == null ? void 0 : a.nodeClass) ?? ui, u = new c(n.schema);
    n.atRoot && (n.atRoot = false), n.atKey && (n.atKey = false);
    let f = r.offset, h = null;
    for (const { start: v, value: y } of r.items) {
      const m = Bi(v, {
        indicator: "seq-item-ind",
        next: y,
        offset: f,
        onError: i,
        parentIndent: r.indent,
        startOnNewline: true
      });
      if (!m.found) if (m.anchor || m.tag || y) (y == null ? void 0 : y.type) === "block-seq" ? i(m.end, "BAD_INDENT", "All sequence items must start at the same column") : i(f, "MISSING_CHAR", "Sequence item without - indicator");
      else {
        h = m.end, m.comment && (u.comment = m.comment);
        continue;
      }
      const k = y ? t(n, y, m, i) : e(n, m.end, v, null, m, i);
      n.schema.compat && Ll(r.indent, y, i), f = k.range[2], u.items.push(k);
    }
    return u.range = [
      r.offset,
      f,
      h ?? f
    ], u;
  }
  function Os(t, e, n, r) {
    let i = "";
    if (t) {
      let a = false, c = "";
      for (const u of t) {
        const { source: f, type: h } = u;
        switch (h) {
          case "space":
            a = true;
            break;
          case "comment": {
            n && !a && r(u, "MISSING_CHAR", "Comments must be separated from other tokens by white space characters");
            const v = f.substring(1) || " ";
            i ? i += c + v : i = v, c = "";
            break;
          }
          case "newline":
            i && (c += f), a = true;
            break;
          default:
            r(u, "UNEXPECTED_TOKEN", `Unexpected ${h} at node end`);
        }
        e += f.length;
      }
    }
    return {
      comment: i,
      offset: e
    };
  }
  const Da = "Block collections are not allowed within flow collections", Ua = (t) => t && (t.type === "block-map" || t.type === "block-seq");
  function r0({ composeNode: t, composeEmptyNode: e }, n, r, i, a) {
    var _a2;
    const c = r.start.source === "{", u = c ? "flow map" : "flow sequence", f = (a == null ? void 0 : a.nodeClass) ?? (c ? Qn : ui), h = new f(n.schema);
    h.flow = true;
    const v = n.atRoot;
    v && (n.atRoot = false), n.atKey && (n.atKey = false);
    let y = r.offset + r.start.source.length;
    for (let M = 0; M < r.items.length; ++M) {
      const L = r.items[M], { start: T, key: U, sep: S, value: I } = L, O = Bi(T, {
        flow: u,
        indicator: "explicit-key-ind",
        next: U ?? (S == null ? void 0 : S[0]),
        offset: y,
        onError: i,
        parentIndent: r.indent,
        startOnNewline: false
      });
      if (!O.found) {
        if (!O.anchor && !O.tag && !S && !I) {
          M === 0 && O.comma ? i(O.comma, "UNEXPECTED_TOKEN", `Unexpected , in ${u}`) : M < r.items.length - 1 && i(O.start, "UNEXPECTED_TOKEN", `Unexpected empty item in ${u}`), O.comment && (h.comment ? h.comment += `
` + O.comment : h.comment = O.comment), y = O.end;
          continue;
        }
        !c && n.options.strict && Ss(U) && i(U, "MULTILINE_IMPLICIT_KEY", "Implicit keys of flow sequence pairs need to be on a single line");
      }
      if (M === 0) O.comma && i(O.comma, "UNEXPECTED_TOKEN", `Unexpected , in ${u}`);
      else if (O.comma || i(O.start, "MISSING_CHAR", `Missing , between ${u} items`), O.comment) {
        let H = "";
        e: for (const W of T) switch (W.type) {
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
          let W = h.items[h.items.length - 1];
          un(W) && (W = W.value ?? W.key), W.comment ? W.comment += `
` + H : W.comment = H, O.comment = O.comment.substring(H.length + 1);
        }
      }
      if (!c && !S && !O.found) {
        const H = I ? t(n, I, O, i) : e(n, O.end, S, null, O, i);
        h.items.push(H), y = H.range[2], Ua(I) && i(H.range, "BLOCK_IN_FLOW", Da);
      } else {
        n.atKey = true;
        const H = O.end, W = U ? t(n, U, O, i) : e(n, H, T, null, O, i);
        Ua(U) && i(W.range, "BLOCK_IN_FLOW", Da), n.atKey = false;
        const me = Bi(S ?? [], {
          flow: u,
          indicator: "map-value-ind",
          next: I,
          offset: W.range[2],
          onError: i,
          parentIndent: r.indent,
          startOnNewline: false
        });
        if (me.found) {
          if (!c && !O.found && n.options.strict) {
            if (S) for (const ee of S) {
              if (ee === me.found) break;
              if (ee.type === "newline") {
                i(ee, "MULTILINE_IMPLICIT_KEY", "Implicit keys of flow sequence pairs need to be on a single line");
                break;
              }
            }
            O.start < me.found.offset - 1024 && i(me.found, "KEY_OVER_1024_CHARS", "The : indicator must be at most 1024 chars after the start of an implicit flow sequence key");
          }
        } else I && ("source" in I && ((_a2 = I.source) == null ? void 0 : _a2[0]) === ":" ? i(I, "MISSING_CHAR", `Missing space after : in ${u}`) : i(me.start, "MISSING_CHAR", `Missing , or : between ${u} items`));
        const ve = I ? t(n, I, me, i) : me.found ? e(n, me.end, S, null, me, i) : null;
        ve ? Ua(I) && i(ve.range, "BLOCK_IN_FLOW", Da) : me.comment && (W.comment ? W.comment += `
` + me.comment : W.comment = me.comment);
        const Se = new Fn(W, ve);
        if (n.options.keepSourceTokens && (Se.srcToken = L), c) {
          const ee = h;
          Mf(n, ee.items, W) && i(H, "DUPLICATE_KEY", "Map keys must be unique"), ee.items.push(Se);
        } else {
          const ee = new Qn(n.schema);
          ee.flow = true, ee.items.push(Se);
          const fe = (ve ?? W).range;
          ee.range = [
            W.range[0],
            fe[1],
            fe[2]
          ], h.items.push(ee);
        }
        y = ve ? ve.range[2] : me.end;
      }
    }
    const m = c ? "}" : "]", [k, ...E] = r.end;
    let b = y;
    if ((k == null ? void 0 : k.source) === m) b = k.offset + k.source.length;
    else {
      const M = u[0].toUpperCase() + u.substring(1), L = v ? `${M} must end with a ${m}` : `${M} in block collection must be sufficiently indented and end with a ${m}`;
      i(y, v ? "MISSING_CHAR" : "BAD_INDENT", L), k && k.source.length !== 1 && E.unshift(k);
    }
    if (E.length > 0) {
      const M = Os(E, b, n.options.strict, i);
      M.comment && (h.comment ? h.comment += `
` + M.comment : h.comment = M.comment), h.range = [
        r.offset,
        b,
        M.offset
      ];
    } else h.range = [
      r.offset,
      b,
      b
    ];
    return h;
  }
  function Ba(t, e, n, r, i, a) {
    const c = n.type === "block-map" ? t0(t, e, n, r, a) : n.type === "block-seq" ? n0(t, e, n, r, a) : r0(t, e, n, r, a), u = c.constructor;
    return i === "!" || i === u.tagName ? (c.tag = u.tagName, c) : (i && (c.tag = i), c);
  }
  function i0(t, e, n, r, i) {
    var _a2;
    const a = r.tag, c = a ? e.directives.tagName(a.source, (m) => i(a, "TAG_RESOLVE_FAILED", m)) : null;
    if (n.type === "block-seq") {
      const { anchor: m, newlineAfterProp: k } = r, E = m && a ? m.offset > a.offset ? m : a : m ?? a;
      E && (!k || k.offset < E.offset) && i(E, "MISSING_CHAR", "Missing newline after block sequence props");
    }
    const u = n.type === "block-map" ? "map" : n.type === "block-seq" ? "seq" : n.start.source === "{" ? "map" : "seq";
    if (!a || !c || c === "!" || c === Qn.tagName && u === "map" || c === ui.tagName && u === "seq") return Ba(t, e, n, i, c);
    let f = e.schema.tags.find((m) => m.tag === c && m.collection === u);
    if (!f) {
      const m = e.schema.knownTags[c];
      if ((m == null ? void 0 : m.collection) === u) e.schema.tags.push(Object.assign({}, m, {
        default: false
      })), f = m;
      else return m ? i(a, "BAD_COLLECTION_TYPE", `${m.tag} used for ${u} collection, but expects ${m.collection ?? "scalar"}`, true) : i(a, "TAG_RESOLVE_FAILED", `Unresolved tag: ${c}`, true), Ba(t, e, n, i, c);
    }
    const h = Ba(t, e, n, i, c, f), v = ((_a2 = f.resolve) == null ? void 0 : _a2.call(f, h, (m) => i(a, "TAG_RESOLVE_FAILED", m), e.options)) ?? h, y = cn(v) ? v : new nt(v);
    return y.range = h.range, y.tag = c, (f == null ? void 0 : f.format) && (y.format = f.format), y;
  }
  function s0(t, e, n) {
    const r = e.offset, i = o0(e, t.options.strict, n);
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
    const a = i.mode === ">" ? nt.BLOCK_FOLDED : nt.BLOCK_LITERAL, c = e.source ? a0(e.source) : [];
    let u = c.length;
    for (let b = c.length - 1; b >= 0; --b) {
      const M = c[b][1];
      if (M === "" || M === "\r") u = b;
      else break;
    }
    if (u === 0) {
      const b = i.chomp === "+" && c.length > 0 ? `
`.repeat(Math.max(1, c.length - 1)) : "";
      let M = r + i.length;
      return e.source && (M += e.source.length), {
        value: b,
        type: a,
        comment: i.comment,
        range: [
          r,
          M,
          M
        ]
      };
    }
    let f = e.indent + i.indent, h = e.offset + i.length, v = 0;
    for (let b = 0; b < u; ++b) {
      const [M, L] = c[b];
      if (L === "" || L === "\r") i.indent === 0 && M.length > f && (f = M.length);
      else {
        M.length < f && n(h + M.length, "MISSING_CHAR", "Block scalars with more-indented leading empty lines must use an explicit indentation indicator"), i.indent === 0 && (f = M.length), v = b, f === 0 && !t.atRoot && n(h, "BAD_INDENT", "Block scalar values in collections must be indented");
        break;
      }
      h += M.length + L.length + 1;
    }
    for (let b = c.length - 1; b >= u; --b) c[b][0].length > f && (u = b + 1);
    let y = "", m = "", k = false;
    for (let b = 0; b < v; ++b) y += c[b][0].slice(f) + `
`;
    for (let b = v; b < u; ++b) {
      let [M, L] = c[b];
      h += M.length + L.length + 1;
      const T = L[L.length - 1] === "\r";
      if (T && (L = L.slice(0, -1)), L && M.length < f) {
        const S = `Block scalar lines must not be less indented than their ${i.indent ? "explicit indentation indicator" : "first line"}`;
        n(h - L.length - (T ? 2 : 1), "BAD_INDENT", S), M = "";
      }
      a === nt.BLOCK_LITERAL ? (y += m + M.slice(f) + L, m = `
`) : M.length > f || L[0] === "	" ? (m === " " ? m = `
` : !k && m === `
` && (m = `

`), y += m + M.slice(f) + L, m = `
`, k = true) : L === "" ? m === `
` ? y += `
` : m = `
` : (y += m + L, m = " ", k = false);
    }
    switch (i.chomp) {
      case "-":
        break;
      case "+":
        for (let b = u; b < c.length; ++b) y += `
` + c[b][0].slice(f);
        y[y.length - 1] !== `
` && (y += `
`);
        break;
      default:
        y += `
`;
    }
    const E = r + i.length + e.source.length;
    return {
      value: y,
      type: a,
      comment: i.comment,
      range: [
        r,
        E,
        E
      ]
    };
  }
  function o0({ offset: t, props: e }, n, r) {
    if (e[0].type !== "block-scalar-header") return r(e[0], "IMPOSSIBLE", "Block scalar header not found"), null;
    const { source: i } = e[0], a = i[0];
    let c = 0, u = "", f = -1;
    for (let m = 1; m < i.length; ++m) {
      const k = i[m];
      if (!u && (k === "-" || k === "+")) u = k;
      else {
        const E = Number(k);
        !c && E ? c = E : f === -1 && (f = t + m);
      }
    }
    f !== -1 && r(f, "UNEXPECTED_TOKEN", `Block scalar header includes extra characters: ${i}`);
    let h = false, v = "", y = i.length;
    for (let m = 1; m < e.length; ++m) {
      const k = e[m];
      switch (k.type) {
        case "space":
          h = true;
        case "newline":
          y += k.source.length;
          break;
        case "comment":
          n && !h && r(k, "MISSING_CHAR", "Comments must be separated from other tokens by white space characters"), y += k.source.length, v = k.source.substring(1);
          break;
        case "error":
          r(k, "UNEXPECTED_TOKEN", k.message), y += k.source.length;
          break;
        default: {
          const E = `Unexpected token in block scalar header: ${k.type}`;
          r(k, "UNEXPECTED_TOKEN", E);
          const b = k.source;
          b && typeof b == "string" && (y += b.length);
        }
      }
    }
    return {
      mode: a,
      indent: c,
      chomp: u,
      comment: v,
      length: y
    };
  }
  function a0(t) {
    const e = t.split(/\n( *)/), n = e[0], r = n.match(/^( *)/), a = [
      (r == null ? void 0 : r[1]) ? [
        r[1],
        n.slice(r[1].length)
      ] : [
        "",
        n
      ]
    ];
    for (let c = 1; c < e.length; c += 2) a.push([
      e[c],
      e[c + 1]
    ]);
    return a;
  }
  function l0(t, e, n) {
    const { offset: r, type: i, source: a, end: c } = t;
    let u, f;
    const h = (m, k, E) => n(r + m, k, E);
    switch (i) {
      case "scalar":
        u = nt.PLAIN, f = c0(a, h);
        break;
      case "single-quoted-scalar":
        u = nt.QUOTE_SINGLE, f = u0(a, h);
        break;
      case "double-quoted-scalar":
        u = nt.QUOTE_DOUBLE, f = d0(a, h);
        break;
      default:
        return n(t, "UNEXPECTED_TOKEN", `Expected a flow scalar value, but found: ${i}`), {
          value: "",
          type: null,
          comment: "",
          range: [
            r,
            r + a.length,
            r + a.length
          ]
        };
    }
    const v = r + a.length, y = Os(c, v, e, n);
    return {
      value: f,
      type: u,
      comment: y.comment,
      range: [
        r,
        v,
        y.offset
      ]
    };
  }
  function c0(t, e) {
    let n = "";
    switch (t[0]) {
      case "	":
        n = "a tab character";
        break;
      case ",":
        n = "flow indicator character ,";
        break;
      case "%":
        n = "directive indicator character %";
        break;
      case "|":
      case ">": {
        n = `block scalar indicator ${t[0]}`;
        break;
      }
      case "@":
      case "`": {
        n = `reserved character ${t[0]}`;
        break;
      }
    }
    return n && e(0, "BAD_SCALAR_START", `Plain value cannot start with ${n}`), Cf(t);
  }
  function u0(t, e) {
    return (t[t.length - 1] !== "'" || t.length === 1) && e(t.length, "MISSING_CHAR", "Missing closing 'quote"), Cf(t.slice(1, -1)).replace(/''/g, "'");
  }
  function Cf(t) {
    let e, n;
    try {
      e = new RegExp(`(.*?)(?<![ 	])[ 	]*\r?
`, "sy"), n = new RegExp(`[ 	]*(.*?)(?:(?<![ 	])[ 	]*)?\r?
`, "sy");
    } catch {
      e = /(.*?)[ \t]*\r?\n/sy, n = /[ \t]*(.*?)[ \t]*\r?\n/sy;
    }
    let r = e.exec(t);
    if (!r) return t;
    let i = r[1], a = " ", c = e.lastIndex;
    for (n.lastIndex = c; r = n.exec(t); ) r[1] === "" ? a === `
` ? i += a : a = `
` : (i += a + r[1], a = " "), c = n.lastIndex;
    const u = /[ \t]*(.*)/sy;
    return u.lastIndex = c, r = u.exec(t), i + a + ((r == null ? void 0 : r[1]) ?? "");
  }
  function d0(t, e) {
    let n = "";
    for (let r = 1; r < t.length - 1; ++r) {
      const i = t[r];
      if (!(i === "\r" && t[r + 1] === `
`)) if (i === `
`) {
        const { fold: a, offset: c } = f0(t, r);
        n += a, r = c;
      } else if (i === "\\") {
        let a = t[++r];
        const c = h0[a];
        if (c) n += c;
        else if (a === `
`) for (a = t[r + 1]; a === " " || a === "	"; ) a = t[++r + 1];
        else if (a === "\r" && t[r + 1] === `
`) for (a = t[++r + 1]; a === " " || a === "	"; ) a = t[++r + 1];
        else if (a === "x" || a === "u" || a === "U") {
          const u = a === "x" ? 2 : a === "u" ? 4 : 8;
          n += p0(t, r + 1, u, e), r += u;
        } else {
          const u = t.substr(r - 1, 2);
          e(r - 1, "BAD_DQ_ESCAPE", `Invalid escape sequence ${u}`), n += u;
        }
      } else if (i === " " || i === "	") {
        const a = r;
        let c = t[r + 1];
        for (; c === " " || c === "	"; ) c = t[++r + 1];
        c !== `
` && !(c === "\r" && t[r + 2] === `
`) && (n += r > a ? t.slice(a, r + 1) : i);
      } else n += i;
    }
    return (t[t.length - 1] !== '"' || t.length === 1) && e(t.length, "MISSING_CHAR", 'Missing closing "quote'), n;
  }
  function f0(t, e) {
    let n = "", r = t[e + 1];
    for (; (r === " " || r === "	" || r === `
` || r === "\r") && !(r === "\r" && t[e + 2] !== `
`); ) r === `
` && (n += `
`), e += 1, r = t[e + 1];
    return n || (n = " "), {
      fold: n,
      offset: e
    };
  }
  const h0 = {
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
  function p0(t, e, n, r) {
    const i = t.substr(e, n), c = i.length === n && /^[0-9a-fA-F]+$/.test(i) ? parseInt(i, 16) : NaN;
    try {
      return String.fromCodePoint(c);
    } catch {
      const u = t.substr(e - 2, n + 2);
      return r(e - 2, "BAD_DQ_ESCAPE", `Invalid escape sequence ${u}`), u;
    }
  }
  function Rf(t, e, n, r) {
    const { value: i, type: a, comment: c, range: u } = e.type === "block-scalar" ? s0(t, e, r) : l0(e, t.options.strict, r), f = n ? t.directives.tagName(n.source, (y) => r(n, "TAG_RESOLVE_FAILED", y)) : null;
    let h;
    t.options.stringKeys && t.atKey ? h = t.schema[yr] : f ? h = m0(t.schema, i, f, n, r) : e.type === "scalar" ? h = g0(t, i, e, r) : h = t.schema[yr];
    let v;
    try {
      const y = h.resolve(i, (m) => r(n ?? e, "TAG_RESOLVE_FAILED", m), t.options);
      v = Ht(y) ? y : new nt(y);
    } catch (y) {
      const m = y instanceof Error ? y.message : String(y);
      r(n ?? e, "TAG_RESOLVE_FAILED", m), v = new nt(i);
    }
    return v.range = u, v.source = i, a && (v.type = a), f && (v.tag = f), h.format && (v.format = h.format), c && (v.comment = c), v;
  }
  function m0(t, e, n, r, i) {
    var _a2;
    if (n === "!") return t[yr];
    const a = [];
    for (const u of t.tags) if (!u.collection && u.tag === n) if (u.default && u.test) a.push(u);
    else return u;
    for (const u of a) if ((_a2 = u.test) == null ? void 0 : _a2.test(e)) return u;
    const c = t.knownTags[n];
    return c && !c.collection ? (t.tags.push(Object.assign({}, c, {
      default: false,
      test: void 0
    })), c) : (i(r, "TAG_RESOLVE_FAILED", `Unresolved tag: ${n}`, n !== "tag:yaml.org,2002:str"), t[yr]);
  }
  function g0({ atKey: t, directives: e, schema: n }, r, i, a) {
    const c = n.tags.find((u) => {
      var _a2;
      return (u.default === true || t && u.default === "key") && ((_a2 = u.test) == null ? void 0 : _a2.test(r));
    }) || n[yr];
    if (n.compat) {
      const u = n.compat.find((f) => {
        var _a2;
        return f.default && ((_a2 = f.test) == null ? void 0 : _a2.test(r));
      }) ?? n[yr];
      if (c.tag !== u.tag) {
        const f = e.tagString(c.tag), h = e.tagString(u.tag), v = `Value may be parsed as either ${f} or ${h}`;
        a(i, "TAG_RESOLVE_FAILED", v, true);
      }
    }
    return c;
  }
  function v0(t, e, n) {
    if (e) {
      n ?? (n = e.length);
      for (let r = n - 1; r >= 0; --r) {
        let i = e[r];
        switch (i.type) {
          case "space":
          case "comment":
          case "newline":
            t -= i.source.length;
            continue;
        }
        for (i = e[++r]; (i == null ? void 0 : i.type) === "space"; ) t += i.source.length, i = e[++r];
        break;
      }
    }
    return t;
  }
  const y0 = {
    composeNode: If,
    composeEmptyNode: vc
  };
  function If(t, e, n, r) {
    const i = t.atKey, { spaceBefore: a, comment: c, anchor: u, tag: f } = n;
    let h, v = true;
    switch (e.type) {
      case "alias":
        h = b0(t, e, r), (u || f) && r(e, "ALIAS_PROPS", "An alias node must not specify any properties");
        break;
      case "scalar":
      case "single-quoted-scalar":
      case "double-quoted-scalar":
      case "block-scalar":
        h = Rf(t, e, f, r), u && (h.anchor = u.source.substring(1));
        break;
      case "block-map":
      case "block-seq":
      case "flow-collection":
        try {
          h = i0(y0, t, e, n, r), u && (h.anchor = u.source.substring(1));
        } catch (y) {
          const m = y instanceof Error ? y.message : String(y);
          r(e, "RESOURCE_EXHAUSTION", m);
        }
        break;
      default: {
        const y = e.type === "error" ? e.message : `Unsupported token (type: ${e.type})`;
        r(e, "UNEXPECTED_TOKEN", y), v = false;
      }
    }
    return h ?? (h = vc(t, e.offset, void 0, null, n, r)), u && h.anchor === "" && r(u, "BAD_ALIAS", "Anchor cannot be an empty string"), i && t.options.stringKeys && (!Ht(h) || typeof h.value != "string" || h.tag && h.tag !== "tag:yaml.org,2002:str") && r(f ?? e, "NON_STRING_KEY", "With stringKeys, all keys must be strings"), a && (h.spaceBefore = true), c && (e.type === "scalar" && e.source === "" ? h.comment = c : h.commentBefore = c), t.options.keepSourceTokens && v && (h.srcToken = e), h;
  }
  function vc(t, e, n, r, { spaceBefore: i, comment: a, anchor: c, tag: u, end: f }, h) {
    const v = {
      type: "scalar",
      offset: v0(e, n, r),
      indent: -1,
      source: ""
    }, y = Rf(t, v, u, h);
    return c && (y.anchor = c.source.substring(1), y.anchor === "" && h(c, "BAD_ALIAS", "Anchor cannot be an empty string")), i && (y.spaceBefore = true), a && (y.comment = a, y.range[2] = f), y;
  }
  function b0({ options: t }, { offset: e, source: n, end: r }, i) {
    const a = new sc(n.substring(1));
    a.source === "" && i(e, "BAD_ALIAS", "Alias cannot be an empty string"), a.source.endsWith(":") && i(e + n.length - 1, "BAD_ALIAS", "Alias ending in : is ambiguous", true);
    const c = e + n.length, u = Os(r, c, t.strict, i);
    return a.range = [
      e,
      c,
      u.offset
    ], u.comment && (a.comment = u.comment), a;
  }
  function w0(t, e, { offset: n, start: r, value: i, end: a }, c) {
    const u = Object.assign({
      _directives: e
    }, t), f = new Ls(void 0, u), h = {
      atKey: false,
      atRoot: true,
      directives: f.directives,
      options: f.options,
      schema: f.schema
    }, v = Bi(r, {
      indicator: "doc-start",
      next: i ?? (a == null ? void 0 : a[0]),
      offset: n,
      onError: c,
      parentIndent: 0,
      startOnNewline: true
    });
    v.found && (f.directives.docStart = true, i && (i.type === "block-map" || i.type === "block-seq") && !v.hasNewline && c(v.end, "MISSING_CHAR", "Block collection cannot start on same line with directives-end marker")), f.contents = i ? If(h, i, v, c) : vc(h, v.end, r, null, v, c);
    const y = f.contents.range[2], m = Os(a, y, false, c);
    return m.comment && (f.comment = m.comment), f.range = [
      n,
      y,
      m.offset
    ], f;
  }
  function Qi(t) {
    if (typeof t == "number") return [
      t,
      t + 1
    ];
    if (Array.isArray(t)) return t.length === 2 ? t : [
      t[0],
      t[1]
    ];
    const { offset: e, source: n } = t;
    return [
      e,
      e + (typeof n == "string" ? n.length : 1)
    ];
  }
  function Iu(t) {
    var _a2;
    let e = "", n = false, r = false;
    for (let i = 0; i < t.length; ++i) {
      const a = t[i];
      switch (a[0]) {
        case "#":
          e += (e === "" ? "" : r ? `

` : `
`) + (a.substring(1) || " "), n = true, r = false;
          break;
        case "%":
          ((_a2 = t[i + 1]) == null ? void 0 : _a2[0]) !== "#" && (i += 1), n = false;
          break;
        default:
          n || (r = true), n = false;
      }
    }
    return {
      comment: e,
      afterEmptyLine: r
    };
  }
  class k0 {
    constructor(e = {}) {
      this.doc = null, this.atDirectives = false, this.prelude = [], this.errors = [], this.warnings = [], this.onError = (n, r, i, a) => {
        const c = Qi(n);
        a ? this.warnings.push(new e0(c, r, i)) : this.errors.push(new ss(c, r, i));
      }, this.directives = new Ln({
        version: e.version || "1.2"
      }), this.options = e;
    }
    decorate(e, n) {
      const { comment: r, afterEmptyLine: i } = Iu(this.prelude);
      if (r) {
        const a = e.contents;
        if (n) e.comment = e.comment ? `${e.comment}
${r}` : r;
        else if (i || e.directives.docStart || !a) e.commentBefore = r;
        else if (an(a) && !a.flow && a.items.length > 0) {
          let c = a.items[0];
          un(c) && (c = c.key);
          const u = c.commentBefore;
          c.commentBefore = u ? `${r}
${u}` : r;
        } else {
          const c = a.commentBefore;
          a.commentBefore = c ? `${r}
${c}` : r;
        }
      }
      n ? (Array.prototype.push.apply(e.errors, this.errors), Array.prototype.push.apply(e.warnings, this.warnings)) : (e.errors = this.errors, e.warnings = this.warnings), this.prelude = [], this.errors = [], this.warnings = [];
    }
    streamInfo() {
      return {
        comment: Iu(this.prelude).comment,
        directives: this.directives,
        errors: this.errors,
        warnings: this.warnings
      };
    }
    *compose(e, n = false, r = -1) {
      for (const i of e) yield* this.next(i);
      yield* this.end(n, r);
    }
    *next(e) {
      switch (e.type) {
        case "directive":
          this.directives.add(e.source, (n, r, i) => {
            const a = Qi(e);
            a[0] += n, this.onError(a, "BAD_DIRECTIVE", r, i);
          }), this.prelude.push(e.source), this.atDirectives = true;
          break;
        case "document": {
          const n = w0(this.options, this.directives, e, this.onError);
          this.atDirectives && !n.directives.docStart && this.onError(e, "MISSING_CHAR", "Missing directives-end/doc-start indicator line"), this.decorate(n, false), this.doc && (yield this.doc), this.doc = n, this.atDirectives = false;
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
          const n = e.source ? `${e.message}: ${JSON.stringify(e.source)}` : e.message, r = new ss(Qi(e), "UNEXPECTED_TOKEN", n);
          this.atDirectives || !this.doc ? this.errors.push(r) : this.doc.errors.push(r);
          break;
        }
        case "doc-end": {
          if (!this.doc) {
            const r = "Unexpected doc-end without preceding document";
            this.errors.push(new ss(Qi(e), "UNEXPECTED_TOKEN", r));
            break;
          }
          this.doc.directives.docEnd = true;
          const n = Os(e.end, e.offset + e.source.length, this.doc.options.strict, this.onError);
          if (this.decorate(this.doc, true), n.comment) {
            const r = this.doc.comment;
            this.doc.comment = r ? `${r}
${n.comment}` : n.comment;
          }
          this.doc.range[2] = n.offset;
          break;
        }
        default:
          this.errors.push(new ss(Qi(e), "UNEXPECTED_TOKEN", `Unsupported token ${e.type}`));
      }
    }
    *end(e = false, n = -1) {
      if (this.doc) this.decorate(this.doc, true), yield this.doc, this.doc = null;
      else if (e) {
        const r = Object.assign({
          _directives: this.directives
        }, this.options), i = new Ls(void 0, r);
        this.atDirectives && this.onError(n, "MISSING_CHAR", "Missing directives-end indicator line"), i.range = [
          0,
          n,
          n
        ], this.decorate(i, false), yield i;
      }
    }
  }
  const Lf = "\uFEFF", Of = "", Ff = "", Ol = "";
  function _0(t) {
    switch (t) {
      case Lf:
        return "byte-order-mark";
      case Of:
        return "doc-mode";
      case Ff:
        return "flow-error-end";
      case Ol:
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
    switch (t[0]) {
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
  function sr(t) {
    switch (t) {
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
  const Lu = new Set("0123456789ABCDEFabcdef"), S0 = new Set("0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz-#;/?:@&=+$_.!~*'()"), eo = new Set(",[]{}"), x0 = new Set(` ,[]{}
\r	`), $a = (t) => !t || x0.has(t);
  class T0 {
    constructor() {
      this.atEnd = false, this.blockScalarIndent = -1, this.blockScalarKeep = false, this.buffer = "", this.flowKey = false, this.flowLevel = 0, this.indentNext = 0, this.indentValue = 0, this.lineEndPos = null, this.next = null, this.pos = 0;
    }
    *lex(e, n = false) {
      if (e) {
        if (typeof e != "string") throw TypeError("source is not a string");
        this.buffer = this.buffer ? this.buffer + e : e, this.lineEndPos = null;
      }
      this.atEnd = !n;
      let r = this.next ?? "stream";
      for (; r && (n || this.hasChars(1)); ) r = yield* this.parseNext(r);
    }
    atLineEnd() {
      let e = this.pos, n = this.buffer[e];
      for (; n === " " || n === "	"; ) n = this.buffer[++e];
      return !n || n === "#" || n === `
` ? true : n === "\r" ? this.buffer[e + 1] === `
` : false;
    }
    charAt(e) {
      return this.buffer[this.pos + e];
    }
    continueScalar(e) {
      let n = this.buffer[e];
      if (this.indentNext > 0) {
        let r = 0;
        for (; n === " "; ) n = this.buffer[++r + e];
        if (n === "\r") {
          const i = this.buffer[r + e + 1];
          if (i === `
` || !i && !this.atEnd) return e + r + 1;
        }
        return n === `
` || r >= this.indentNext || !n && !this.atEnd ? e + r : -1;
      }
      if (n === "-" || n === ".") {
        const r = this.buffer.substr(e, 3);
        if ((r === "---" || r === "...") && sr(this.buffer[e + 3])) return -1;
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
      if (e[0] === Lf && (yield* this.pushCount(1), e = e.substring(1)), e[0] === "%") {
        let n = e.length, r = e.indexOf("#");
        for (; r !== -1; ) {
          const a = e[r - 1];
          if (a === " " || a === "	") {
            n = r - 1;
            break;
          } else r = e.indexOf("#", r + 1);
        }
        for (; ; ) {
          const a = e[n - 1];
          if (a === " " || a === "	") n -= 1;
          else break;
        }
        const i = (yield* this.pushCount(n)) + (yield* this.pushSpaces(true));
        return yield* this.pushCount(e.length - i), this.pushNewline(), "stream";
      }
      if (this.atLineEnd()) {
        const n = yield* this.pushSpaces(true);
        return yield* this.pushCount(e.length - n), yield* this.pushNewline(), "stream";
      }
      return yield Of, yield* this.parseLineStart();
    }
    *parseLineStart() {
      const e = this.charAt(0);
      if (!e && !this.atEnd) return this.setNext("line-start");
      if (e === "-" || e === ".") {
        if (!this.atEnd && !this.hasChars(4)) return this.setNext("line-start");
        const n = this.peek(3);
        if ((n === "---" || n === "...") && sr(this.charAt(3))) return yield* this.pushCount(3), this.indentValue = 0, this.indentNext = 0, n === "---" ? "doc" : "stream";
      }
      return this.indentValue = yield* this.pushSpaces(false), this.indentNext > this.indentValue && !sr(this.charAt(1)) && (this.indentNext = this.indentValue), yield* this.parseBlockStart();
    }
    *parseBlockStart() {
      const [e, n] = this.peek(2);
      if (!n && !this.atEnd) return this.setNext("block-start");
      if ((e === "-" || e === "?" || e === ":") && sr(n)) {
        const r = (yield* this.pushCount(1)) + (yield* this.pushSpaces(true));
        return this.indentNext = this.indentValue + 1, this.indentValue += r, yield* this.parseBlockStart();
      }
      return "doc";
    }
    *parseDocument() {
      yield* this.pushSpaces(true);
      const e = this.getLine();
      if (e === null) return this.setNext("doc");
      let n = yield* this.pushIndicators();
      switch (e[n]) {
        case "#":
          yield* this.pushCount(e.length - n);
        case void 0:
          return yield* this.pushNewline(), yield* this.parseLineStart();
        case "{":
        case "[":
          return yield* this.pushCount(1), this.flowKey = false, this.flowLevel = 1, "flow";
        case "}":
        case "]":
          return yield* this.pushCount(1), "doc";
        case "*":
          return yield* this.pushUntil($a), "doc";
        case '"':
        case "'":
          return yield* this.parseQuotedScalar();
        case "|":
        case ">":
          return n += yield* this.parseBlockScalarHeader(), n += yield* this.pushSpaces(true), yield* this.pushCount(e.length - n), yield* this.pushNewline(), yield* this.parseBlockScalar();
        default:
          return yield* this.parsePlainScalar();
      }
    }
    *parseFlowCollection() {
      let e, n, r = -1;
      do
        e = yield* this.pushNewline(), e > 0 ? (n = yield* this.pushSpaces(false), this.indentValue = r = n) : n = 0, n += yield* this.pushSpaces(true);
      while (e + n > 0);
      const i = this.getLine();
      if (i === null) return this.setNext("flow");
      if ((r !== -1 && r < this.indentNext && i[0] !== "#" || r === 0 && (i.startsWith("---") || i.startsWith("...")) && sr(i[3])) && !(r === this.indentNext - 1 && this.flowLevel === 1 && (i[0] === "]" || i[0] === "}"))) return this.flowLevel = 0, yield Ff, yield* this.parseLineStart();
      let a = 0;
      for (; i[a] === ","; ) a += yield* this.pushCount(1), a += yield* this.pushSpaces(true), this.flowKey = false;
      switch (a += yield* this.pushIndicators(), i[a]) {
        case void 0:
          return "flow";
        case "#":
          return yield* this.pushCount(i.length - a), "flow";
        case "{":
        case "[":
          return yield* this.pushCount(1), this.flowKey = false, this.flowLevel += 1, "flow";
        case "}":
        case "]":
          return yield* this.pushCount(1), this.flowKey = true, this.flowLevel -= 1, this.flowLevel ? "flow" : "doc";
        case "*":
          return yield* this.pushUntil($a), "flow";
        case '"':
        case "'":
          return this.flowKey = true, yield* this.parseQuotedScalar();
        case ":": {
          const c = this.charAt(1);
          if (this.flowKey || sr(c) || c === ",") return this.flowKey = false, yield* this.pushCount(1), yield* this.pushSpaces(true), "flow";
        }
        default:
          return this.flowKey = false, yield* this.parsePlainScalar();
      }
    }
    *parseQuotedScalar() {
      const e = this.charAt(0);
      let n = this.buffer.indexOf(e, this.pos + 1);
      if (e === "'") for (; n !== -1 && this.buffer[n + 1] === "'"; ) n = this.buffer.indexOf("'", n + 2);
      else for (; n !== -1; ) {
        let a = 0;
        for (; this.buffer[n - 1 - a] === "\\"; ) a += 1;
        if (a % 2 === 0) break;
        n = this.buffer.indexOf('"', n + 1);
      }
      const r = this.buffer.substring(0, n);
      let i = r.indexOf(`
`, this.pos);
      if (i !== -1) {
        for (; i !== -1; ) {
          const a = this.continueScalar(i + 1);
          if (a === -1) break;
          i = r.indexOf(`
`, a);
        }
        i !== -1 && (n = i - (r[i - 1] === "\r" ? 2 : 1));
      }
      if (n === -1) {
        if (!this.atEnd) return this.setNext("quoted-scalar");
        n = this.buffer.length;
      }
      return yield* this.pushToIndex(n + 1, false), this.flowLevel ? "flow" : "doc";
    }
    *parseBlockScalarHeader() {
      this.blockScalarIndent = -1, this.blockScalarKeep = false;
      let e = this.pos;
      for (; ; ) {
        const n = this.buffer[++e];
        if (n === "+") this.blockScalarKeep = true;
        else if (n > "0" && n <= "9") this.blockScalarIndent = Number(n) - 1;
        else if (n !== "-") break;
      }
      return yield* this.pushUntil((n) => sr(n) || n === "#");
    }
    *parseBlockScalar() {
      let e = this.pos - 1, n = 0, r;
      e: for (let a = this.pos; r = this.buffer[a]; ++a) switch (r) {
        case " ":
          n += 1;
          break;
        case `
`:
          e = a, n = 0;
          break;
        case "\r": {
          const c = this.buffer[a + 1];
          if (!c && !this.atEnd) return this.setNext("block-scalar");
          if (c === `
`) break;
        }
        default:
          break e;
      }
      if (!r && !this.atEnd) return this.setNext("block-scalar");
      if (n >= this.indentNext) {
        this.blockScalarIndent === -1 ? this.indentNext = n : this.indentNext = this.blockScalarIndent + (this.indentNext === 0 ? 1 : this.indentNext);
        do {
          const a = this.continueScalar(e + 1);
          if (a === -1) break;
          e = this.buffer.indexOf(`
`, a);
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
        let a = e - 1, c = this.buffer[a];
        c === "\r" && (c = this.buffer[--a]);
        const u = a;
        for (; c === " "; ) c = this.buffer[--a];
        if (c === `
` && a >= this.pos && a + 1 + n > u) e = a;
        else break;
      } while (true);
      return yield Ol, yield* this.pushToIndex(e + 1, true), yield* this.parseLineStart();
    }
    *parsePlainScalar() {
      const e = this.flowLevel > 0;
      let n = this.pos - 1, r = this.pos - 1, i;
      for (; i = this.buffer[++r]; ) if (i === ":") {
        const a = this.buffer[r + 1];
        if (sr(a) || e && eo.has(a)) break;
        n = r;
      } else if (sr(i)) {
        let a = this.buffer[r + 1];
        if (i === "\r" && (a === `
` ? (r += 1, i = `
`, a = this.buffer[r + 1]) : n = r), a === "#" || e && eo.has(a)) break;
        if (i === `
`) {
          const c = this.continueScalar(r + 1);
          if (c === -1) break;
          r = Math.max(r, c - 2);
        }
      } else {
        if (e && eo.has(i)) break;
        n = r;
      }
      return !i && !this.atEnd ? this.setNext("plain-scalar") : (yield Ol, yield* this.pushToIndex(n + 1, true), e ? "flow" : "doc");
    }
    *pushCount(e) {
      return e > 0 ? (yield this.buffer.substr(this.pos, e), this.pos += e, e) : 0;
    }
    *pushToIndex(e, n) {
      const r = this.buffer.slice(this.pos, e);
      return r ? (yield r, this.pos += r.length, r.length) : (n && (yield ""), 0);
    }
    *pushIndicators() {
      switch (this.charAt(0)) {
        case "!":
          return (yield* this.pushTag()) + (yield* this.pushSpaces(true)) + (yield* this.pushIndicators());
        case "&":
          return (yield* this.pushUntil($a)) + (yield* this.pushSpaces(true)) + (yield* this.pushIndicators());
        case "-":
        case "?":
        case ":": {
          const e = this.flowLevel > 0, n = this.charAt(1);
          if (sr(n) || e && eo.has(n)) return e ? this.flowKey && (this.flowKey = false) : this.indentNext = this.indentValue + 1, (yield* this.pushCount(1)) + (yield* this.pushSpaces(true)) + (yield* this.pushIndicators());
        }
      }
      return 0;
    }
    *pushTag() {
      if (this.charAt(1) === "<") {
        let e = this.pos + 2, n = this.buffer[e];
        for (; !sr(n) && n !== ">"; ) n = this.buffer[++e];
        return yield* this.pushToIndex(n === ">" ? e + 1 : e, false);
      } else {
        let e = this.pos + 1, n = this.buffer[e];
        for (; n; ) if (S0.has(n)) n = this.buffer[++e];
        else if (n === "%" && Lu.has(this.buffer[e + 1]) && Lu.has(this.buffer[e + 2])) n = this.buffer[e += 3];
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
      let n = this.pos - 1, r;
      do
        r = this.buffer[++n];
      while (r === " " || e && r === "	");
      const i = n - this.pos;
      return i > 0 && (yield this.buffer.substr(this.pos, i), this.pos = n), i;
    }
    *pushUntil(e) {
      let n = this.pos, r = this.buffer[n];
      for (; !e(r); ) r = this.buffer[++n];
      return yield* this.pushToIndex(n, false);
    }
  }
  class E0 {
    constructor() {
      this.lineStarts = [], this.addNewLine = (e) => this.lineStarts.push(e), this.linePos = (e) => {
        let n = 0, r = this.lineStarts.length;
        for (; n < r; ) {
          const a = n + r >> 1;
          this.lineStarts[a] < e ? n = a + 1 : r = a;
        }
        if (this.lineStarts[n] === e) return {
          line: n + 1,
          col: 1
        };
        if (n === 0) return {
          line: 0,
          col: e
        };
        const i = this.lineStarts[n - 1];
        return {
          line: n,
          col: e - i + 1
        };
      };
    }
  }
  function Ur(t, e) {
    for (let n = 0; n < t.length; ++n) if (t[n].type === e) return true;
    return false;
  }
  function Ou(t) {
    for (let e = 0; e < t.length; ++e) switch (t[e].type) {
      case "space":
      case "comment":
      case "newline":
        break;
      default:
        return e;
    }
    return -1;
  }
  function Nf(t) {
    switch (t == null ? void 0 : t.type) {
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
  function to(t) {
    switch (t.type) {
      case "document":
        return t.start;
      case "block-map": {
        const e = t.items[t.items.length - 1];
        return e.sep ?? e.start;
      }
      case "block-seq":
        return t.items[t.items.length - 1].start;
      default:
        return [];
    }
  }
  function ki(t) {
    var _a2;
    if (t.length === 0) return [];
    let e = t.length;
    e: for (; --e >= 0; ) switch (t[e].type) {
      case "doc-start":
      case "explicit-key-ind":
      case "map-value-ind":
      case "seq-item-ind":
      case "newline":
        break e;
    }
    for (; ((_a2 = t[++e]) == null ? void 0 : _a2.type) === "space"; ) ;
    return t.splice(e, t.length);
  }
  function Fu(t) {
    if (t.start.type === "flow-seq-start") for (const e of t.items) e.sep && !e.value && !Ur(e.start, "explicit-key-ind") && !Ur(e.sep, "map-value-ind") && (e.key && (e.value = e.key), delete e.key, Nf(e.value) ? e.value.end ? Array.prototype.push.apply(e.value.end, e.sep) : e.value.end = e.sep : Array.prototype.push.apply(e.start, e.sep), delete e.sep);
  }
  class A0 {
    constructor(e) {
      this.atNewLine = true, this.atScalar = false, this.indent = 0, this.offset = 0, this.onKeyLine = false, this.stack = [], this.source = "", this.type = "", this.lexer = new T0(), this.onNewLine = e;
    }
    *parse(e, n = false) {
      this.onNewLine && this.offset === 0 && this.onNewLine(0);
      for (const r of this.lexer.lex(e, n)) yield* this.next(r);
      n || (yield* this.end());
    }
    *next(e) {
      if (this.source = e, this.atScalar) {
        this.atScalar = false, yield* this.step(), this.offset += e.length;
        return;
      }
      const n = _0(e);
      if (n) if (n === "scalar") this.atNewLine = false, this.atScalar = true, this.type = "scalar";
      else {
        switch (this.type = n, yield* this.step(), n) {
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
      const n = e ?? this.stack.pop();
      if (!n) yield {
        type: "error",
        offset: this.offset,
        source: "",
        message: "Tried to pop an empty stack"
      };
      else if (this.stack.length === 0) yield n;
      else {
        const r = this.peek(1);
        switch (n.type === "block-scalar" ? n.indent = "indent" in r ? r.indent : 0 : n.type === "flow-collection" && r.type === "document" && (n.indent = 0), n.type === "flow-collection" && Fu(n), r.type) {
          case "document":
            r.value = n;
            break;
          case "block-scalar":
            r.props.push(n);
            break;
          case "block-map": {
            const i = r.items[r.items.length - 1];
            if (i.value) {
              r.items.push({
                start: [],
                key: n,
                sep: []
              }), this.onKeyLine = true;
              return;
            } else if (i.sep) i.value = n;
            else {
              Object.assign(i, {
                key: n,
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
              value: n
            }) : i.value = n;
            break;
          }
          case "flow-collection": {
            const i = r.items[r.items.length - 1];
            !i || i.value ? r.items.push({
              start: [],
              key: n,
              sep: []
            }) : i.sep ? i.value = n : Object.assign(i, {
              key: n,
              sep: []
            });
            return;
          }
          default:
            yield* this.pop(), yield* this.pop(n);
        }
        if ((r.type === "document" || r.type === "block-map" || r.type === "block-seq") && (n.type === "block-map" || n.type === "block-seq")) {
          const i = n.items[n.items.length - 1];
          i && !i.sep && !i.value && i.start.length > 0 && Ou(i.start) === -1 && (n.indent === 0 || i.start.every((a) => a.type !== "comment" || a.indent < n.indent)) && (r.type === "document" ? r.end = i.start : r.items.push({
            start: i.start
          }), n.items.splice(-1, 1));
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
          Ou(e.start) !== -1 ? (yield* this.pop(), yield* this.step()) : e.start.push(this.sourceToken);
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
      const n = this.startBlockValue(e);
      n ? this.stack.push(n) : yield {
        type: "error",
        offset: this.offset,
        message: `Unexpected ${this.type} token in YAML document`,
        source: this.source
      };
    }
    *scalar(e) {
      if (this.type === "map-value-ind") {
        const n = to(this.peek(2)), r = ki(n);
        let i;
        e.end ? (i = e.end, i.push(this.sourceToken), delete e.end) : i = [
          this.sourceToken
        ];
        const a = {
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
        this.onKeyLine = true, this.stack[this.stack.length - 1] = a;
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
            let n = this.source.indexOf(`
`) + 1;
            for (; n !== 0; ) this.onNewLine(this.offset + n), n = this.source.indexOf(`
`, n) + 1;
          }
          yield* this.pop();
          break;
        default:
          yield* this.pop(), yield* this.step();
      }
    }
    *blockMap(e) {
      var _a2, _b2, _c;
      const n = e.items[e.items.length - 1];
      switch (this.type) {
        case "newline":
          if (this.onKeyLine = false, n.value) {
            const r = "end" in n.value ? n.value.end : void 0;
            ((_a2 = Array.isArray(r) ? r[r.length - 1] : void 0) == null ? void 0 : _a2.type) === "comment" ? r == null ? void 0 : r.push(this.sourceToken) : e.items.push({
              start: [
                this.sourceToken
              ]
            });
          } else n.sep ? n.sep.push(this.sourceToken) : n.start.push(this.sourceToken);
          return;
        case "space":
        case "comment":
          if (n.value) e.items.push({
            start: [
              this.sourceToken
            ]
          });
          else if (n.sep) n.sep.push(this.sourceToken);
          else {
            if (this.atIndentedComment(n.start, e.indent)) {
              const i = (_c = (_b2 = e.items[e.items.length - 2]) == null ? void 0 : _b2.value) == null ? void 0 : _c.end;
              if (Array.isArray(i)) {
                Array.prototype.push.apply(i, n.start), i.push(this.sourceToken), e.items.pop();
                return;
              }
            }
            n.start.push(this.sourceToken);
          }
          return;
      }
      if (this.indent >= e.indent) {
        const r = !this.onKeyLine && this.indent === e.indent, i = r && (n.sep || n.explicitKey) && this.type !== "seq-item-ind";
        let a = [];
        if (i && n.sep && !n.value) {
          const c = [];
          for (let u = 0; u < n.sep.length; ++u) {
            const f = n.sep[u];
            switch (f.type) {
              case "newline":
                c.push(u);
                break;
              case "space":
                break;
              case "comment":
                f.indent > e.indent && (c.length = 0);
                break;
              default:
                c.length = 0;
            }
          }
          c.length >= 2 && (a = n.sep.splice(c[1]));
        }
        switch (this.type) {
          case "anchor":
          case "tag":
            i || n.value ? (a.push(this.sourceToken), e.items.push({
              start: a
            }), this.onKeyLine = true) : n.sep ? n.sep.push(this.sourceToken) : n.start.push(this.sourceToken);
            return;
          case "explicit-key-ind":
            !n.sep && !n.explicitKey ? (n.start.push(this.sourceToken), n.explicitKey = true) : i || n.value ? (a.push(this.sourceToken), e.items.push({
              start: a,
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
            if (n.explicitKey) if (n.sep) if (n.value) e.items.push({
              start: [],
              key: null,
              sep: [
                this.sourceToken
              ]
            });
            else if (Ur(n.sep, "map-value-ind")) this.stack.push({
              type: "block-map",
              offset: this.offset,
              indent: this.indent,
              items: [
                {
                  start: a,
                  key: null,
                  sep: [
                    this.sourceToken
                  ]
                }
              ]
            });
            else if (Nf(n.key) && !Ur(n.sep, "newline")) {
              const c = ki(n.start), u = n.key, f = n.sep;
              f.push(this.sourceToken), delete n.key, delete n.sep, this.stack.push({
                type: "block-map",
                offset: this.offset,
                indent: this.indent,
                items: [
                  {
                    start: c,
                    key: u,
                    sep: f
                  }
                ]
              });
            } else a.length > 0 ? n.sep = n.sep.concat(a, this.sourceToken) : n.sep.push(this.sourceToken);
            else if (Ur(n.start, "newline")) Object.assign(n, {
              key: null,
              sep: [
                this.sourceToken
              ]
            });
            else {
              const c = ki(n.start);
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
            else n.sep ? n.value || i ? e.items.push({
              start: a,
              key: null,
              sep: [
                this.sourceToken
              ]
            }) : Ur(n.sep, "map-value-ind") ? this.stack.push({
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
            }) : n.sep.push(this.sourceToken) : Object.assign(n, {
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
            i || n.value ? (e.items.push({
              start: a,
              key: c,
              sep: []
            }), this.onKeyLine = true) : n.sep ? this.stack.push(c) : (Object.assign(n, {
              key: c,
              sep: []
            }), this.onKeyLine = true);
            return;
          }
          default: {
            const c = this.startBlockValue(e);
            if (c) {
              if (c.type === "block-seq") {
                if (!n.explicitKey && n.sep && !Ur(n.sep, "newline")) {
                  yield* this.pop({
                    type: "error",
                    offset: this.offset,
                    message: "Unexpected block-seq-ind on same line with key",
                    source: this.source
                  });
                  return;
                }
              } else r && e.items.push({
                start: a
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
      var _a2, _b2, _c;
      const n = e.items[e.items.length - 1];
      switch (this.type) {
        case "newline":
          if (n.value) {
            const r = "end" in n.value ? n.value.end : void 0;
            ((_a2 = Array.isArray(r) ? r[r.length - 1] : void 0) == null ? void 0 : _a2.type) === "comment" ? r == null ? void 0 : r.push(this.sourceToken) : e.items.push({
              start: [
                this.sourceToken
              ]
            });
          } else n.start.push(this.sourceToken);
          return;
        case "space":
        case "comment":
          if (n.value) e.items.push({
            start: [
              this.sourceToken
            ]
          });
          else {
            if (this.atIndentedComment(n.start, e.indent)) {
              const i = (_c = (_b2 = e.items[e.items.length - 2]) == null ? void 0 : _b2.value) == null ? void 0 : _c.end;
              if (Array.isArray(i)) {
                Array.prototype.push.apply(i, n.start), i.push(this.sourceToken), e.items.pop();
                return;
              }
            }
            n.start.push(this.sourceToken);
          }
          return;
        case "anchor":
        case "tag":
          if (n.value || this.indent <= e.indent) break;
          n.start.push(this.sourceToken);
          return;
        case "seq-item-ind":
          if (this.indent !== e.indent) break;
          n.value || Ur(n.start, "seq-item-ind") ? e.items.push({
            start: [
              this.sourceToken
            ]
          }) : n.start.push(this.sourceToken);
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
      const n = e.items[e.items.length - 1];
      if (this.type === "flow-error-end") {
        let r;
        do
          yield* this.pop(), r = this.peek(1);
        while ((r == null ? void 0 : r.type) === "flow-collection");
      } else if (e.end.length === 0) {
        switch (this.type) {
          case "comma":
          case "explicit-key-ind":
            !n || n.sep ? e.items.push({
              start: [
                this.sourceToken
              ]
            }) : n.start.push(this.sourceToken);
            return;
          case "map-value-ind":
            !n || n.value ? e.items.push({
              start: [],
              key: null,
              sep: [
                this.sourceToken
              ]
            }) : n.sep ? n.sep.push(this.sourceToken) : Object.assign(n, {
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
            !n || n.value ? e.items.push({
              start: [
                this.sourceToken
              ]
            }) : n.sep ? n.sep.push(this.sourceToken) : n.start.push(this.sourceToken);
            return;
          case "alias":
          case "scalar":
          case "single-quoted-scalar":
          case "double-quoted-scalar": {
            const i = this.flowScalar(this.type);
            !n || n.value ? e.items.push({
              start: [],
              key: i,
              sep: []
            }) : n.sep ? this.stack.push(i) : Object.assign(n, {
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
          const i = to(r), a = ki(i);
          Fu(e);
          const c = e.end.splice(1, e.end.length);
          c.push(this.sourceToken);
          const u = {
            type: "block-map",
            offset: e.offset,
            indent: e.indent,
            items: [
              {
                start: a,
                key: e,
                sep: c
              }
            ]
          };
          this.onKeyLine = true, this.stack[this.stack.length - 1] = u;
        } else yield* this.lineEnd(e);
      }
    }
    flowScalar(e) {
      if (this.onNewLine) {
        let n = this.source.indexOf(`
`) + 1;
        for (; n !== 0; ) this.onNewLine(this.offset + n), n = this.source.indexOf(`
`, n) + 1;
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
          const n = to(e), r = ki(n);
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
          const n = to(e), r = ki(n);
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
    atIndentedComment(e, n) {
      return this.type !== "comment" || this.indent <= n ? false : e.every((r) => r.type === "newline" || r.type === "space");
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
  function P0(t) {
    const e = t.prettyErrors !== false;
    return {
      lineCounter: t.lineCounter || e && new E0() || null,
      prettyErrors: e
    };
  }
  function M0(t, e = {}) {
    const { lineCounter: n, prettyErrors: r } = P0(e), i = new A0(n == null ? void 0 : n.addNewLine), a = new k0(e);
    let c = null;
    for (const u of a.compose(i.parse(t), true, t.length)) if (!c) c = u;
    else if (c.options.logLevel !== "silent") {
      c.errors.push(new ss(u.range.slice(0, 2), "MULTIPLE_DOCS", "Source contains multiple documents; please use YAML.parseAllDocuments()"));
      break;
    }
    return r && n && (c.errors.forEach(Cu(t, n)), c.warnings.forEach(Cu(t, n))), c;
  }
  function Li(t, e, n) {
    let r;
    const i = M0(t, n);
    if (!i) return null;
    if (i.warnings.forEach((a) => lf(i.options.logLevel, a)), i.errors.length > 0) {
      if (i.options.logLevel !== "silent") throw i.errors[0];
      i.errors = [];
    }
    return i.toJS(Object.assign({
      reviver: r
    }, n));
  }
  function Fl(t, e, n) {
    let r = null;
    if (typeof e == "function" || Array.isArray(e) ? r = e : n === void 0 && e && (n = e), typeof n == "string" && (n = n.length), typeof n == "number") {
      const i = Math.round(n);
      n = i < 1 ? void 0 : i > 8 ? {
        indent: 8
      } : {
        indent: i
      };
    }
    if (t === void 0) {
      const { keepUndefined: i } = n ?? e ?? {};
      if (!i) return;
    }
    return Ms(t) && !r ? t.toString(n) : new Ls(t, r, n).toString(n);
  }
  const C0 = (() => {
    const t = new Uint32Array(256);
    for (let e = 0; e < 256; e++) {
      let n = e;
      for (let r = 0; r < 8; r++) n = n & 1 ? 3988292384 ^ n >>> 1 : n >>> 1;
      t[e] = n >>> 0;
    }
    return t;
  })();
  function R0(t) {
    let e = 4294967295;
    for (let n = 0; n < t.length; n++) e = C0[(e ^ t[n]) & 255] ^ e >>> 8;
    return (e ^ 4294967295) >>> 0;
  }
  function I0(t) {
    const e = t.getHours() << 11 | t.getMinutes() << 5 | Math.floor(t.getSeconds() / 2), n = Math.max(1980, t.getFullYear()) - 1980 << 9 | t.getMonth() + 1 << 5 | t.getDate();
    return [
      e,
      n
    ];
  }
  function L0(t, e = /* @__PURE__ */ new Date()) {
    const n = new TextEncoder(), [r, i] = I0(e), a = [], c = [];
    let u = 0;
    for (const [k, E] of t) {
      const b = n.encode(k), M = R0(E), L = new Uint8Array(30 + b.length), T = new DataView(L.buffer);
      T.setUint32(0, 67324752, true), T.setUint16(4, 20, true), T.setUint16(6, 2048, true), T.setUint16(8, 0, true), T.setUint16(10, r, true), T.setUint16(12, i, true), T.setUint32(14, M, true), T.setUint32(18, E.length, true), T.setUint32(22, E.length, true), T.setUint16(26, b.length, true), L.set(b, 30);
      const U = new Uint8Array(46 + b.length), S = new DataView(U.buffer);
      S.setUint32(0, 33639248, true), S.setUint16(4, 20, true), S.setUint16(6, 20, true), S.setUint16(8, 2048, true), S.setUint16(10, 0, true), S.setUint16(12, r, true), S.setUint16(14, i, true), S.setUint32(16, M, true), S.setUint32(20, E.length, true), S.setUint32(24, E.length, true), S.setUint16(28, b.length, true), S.setUint32(42, u, true), U.set(b, 46), a.push(L, E), c.push(U), u += L.length + E.length;
    }
    const f = c.reduce((k, E) => k + E.length, 0), h = new Uint8Array(22), v = new DataView(h.buffer);
    v.setUint32(0, 101010256, true), v.setUint16(8, t.length, true), v.setUint16(10, t.length, true), v.setUint32(12, f, true), v.setUint32(16, u, true);
    const y = new Uint8Array(u + f + h.length);
    let m = 0;
    for (const k of [
      ...a,
      ...c,
      h
    ]) y.set(k, m), m += k.length;
    return y;
  }
  const Df = (t) => t.length > 4 && t[0] === 80 && t[1] === 75 && t[2] === 3 && t[3] === 4;
  async function O0(t) {
    const e = new Blob([
      t
    ]).stream().pipeThrough(new DecompressionStream("deflate-raw"));
    return new Uint8Array(await new Response(e).arrayBuffer());
  }
  async function F0(t) {
    const e = new DataView(t.buffer, t.byteOffset, t.byteLength);
    let n = -1;
    for (let u = t.length - 22; u >= Math.max(0, t.length - 22 - 65535); u--) if (e.getUint32(u, true) === 101010256) {
      n = u;
      break;
    }
    if (n < 0) throw new Error("not a zip file");
    const r = e.getUint16(n + 10, true);
    let i = e.getUint32(n + 16, true);
    const a = new TextDecoder(), c = /* @__PURE__ */ new Map();
    for (let u = 0; u < r && e.getUint32(i, true) === 33639248; u++) {
      const f = e.getUint16(i + 10, true), h = e.getUint32(i + 20, true), v = e.getUint16(i + 28, true), y = e.getUint16(i + 30, true), m = e.getUint16(i + 32, true), k = e.getUint32(i + 42, true), E = a.decode(t.subarray(i + 46, i + 46 + v)), b = k + 30 + e.getUint16(k + 26, true) + e.getUint16(k + 28, true), M = t.subarray(b, b + h);
      E.endsWith("/") || (f === 0 ? c.set(E, M.slice()) : f === 8 && c.set(E, await O0(M))), i += 46 + v + y + m;
    }
    return c;
  }
  const Uf = "MICROPOLIS-GAME.yml", Bf = "city.cty", $f = "city.mop", Wf = 27120, N0 = `# MICROPOLIS-GAME.yml: a Micropolis game, saved with everything about how it was being played.
# It is an instance of the micropolis-game skill (skills/micropolis-game in MicropolisCore): the
# city is city.cty, the standard SimCity file any SimCity plays; city.mop adds each tile's tile
# set. Recorded play, snapshots and the journal go in the folders this file names.
`, D0 = (t) => N0 + Fl(t, {
    lineWidth: 100
  });
  function U0(t, e, n = []) {
    const r = new TextEncoder();
    return [
      [
        Uf,
        r.encode(D0(t))
      ],
      [
        Bf,
        e.slice(0, Wf)
      ],
      [
        $f,
        e
      ],
      ...n
    ];
  }
  const Wa = (t, e, n = []) => L0(U0(t, e, n));
  async function za(t) {
    var _a2, _b2;
    if (!Df(t)) return {
      game: null,
      city: t,
      files: /* @__PURE__ */ new Map()
    };
    const e = await F0(t), n = e.get(Uf), r = n ? Li(new TextDecoder().decode(n)) : null, i = e.get(((_a2 = r == null ? void 0 : r.city) == null ? void 0 : _a2.tiles) ?? $f) ?? e.get(((_b2 = r == null ? void 0 : r.city) == null ? void 0 : _b2.file) ?? Bf) ?? null;
    return {
      game: r,
      city: i,
      files: e
    };
  }
  const Ha = (t) => `${t.trim().replace(/[^A-Za-z0-9]+/g, "-").replace(/^-|-$/g, "") || "city"}.micropolis.zip`, ho = [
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
  ], Jo = (t) => ho.find((e) => e.id === t) ?? null;
  function B0(t, e) {
    const n = e.width * e.height, r = new Float32Array(n);
    let i = typeof t.range == "number" ? t.range : 0;
    if (t.range === "max") {
      for (let a = 0; a < n; a++) i = Math.max(i, Math.abs(e.data[a]));
      i = Math.max(i, t.floor ?? 1);
    }
    for (let a = 0; a < n; a++) {
      const c = e.data[a] / i;
      r[a] = t.signed ? Math.max(-1, Math.min(1, c)) : Math.max(0, Math.min(1, c));
    }
    return r;
  }
  const $0 = 0.5;
  function Nu(t) {
    const e = parseInt(t.slice(1), 16), n = e >> 16 & 255, r = e >> 8 & 255, i = e & 255;
    return (255 << 24 | i << 16 | r << 8 | n) >>> 0;
  }
  const Nl = "micropolis-map-overlay";
  function W0() {
    var _a2, _b2;
    try {
      return ((_b2 = Jo((_a2 = globalThis.localStorage) == null ? void 0 : _a2.getItem(Nl))) == null ? void 0 : _b2.id) ?? "";
    } catch {
      return "";
    }
  }
  const or = Ot({
    id: W0()
  });
  function os(t) {
    var _a2;
    or.id = ((_a2 = Jo(t)) == null ? void 0 : _a2.id) ?? "";
    try {
      or.id ? localStorage.setItem(Nl, or.id) : localStorage.removeItem(Nl);
    } catch {
    }
  }
  const z0 = "Micropolis City - Don Hopkins' Web Edition";
  function Dl(t, e = crypto.randomUUID(), n) {
    var _a2;
    const r = J, i = (_a2 = r.simulator) == null ? void 0 : _a2.micropolis, a = r.mapCamera, c = {
      ...a ? {
        view: {
          panX: qa(a.panX),
          panY: qa(a.panY),
          zoom: qa(a.zoom, 4)
        }
      } : {},
      tool: Lt.activeToolId,
      speed: r.speedId,
      paused: r.simPaused,
      tile_set: r.tileSet,
      overlay: or.id || void 0,
      panels: JSON.parse(db()),
      tool_palette: {
        shown: tn.shown,
        width: tn.width
      }
    }, u = r.messageLog.slice(-500).map((f) => ({
      year: f.year,
      month: f.month,
      index: f.index,
      text: Fi(f.index),
      ...f.x >= 0 && f.y >= 0 ? {
        x: f.x,
        y: f.y
      } : {},
      ...f.important ? {
        important: true
      } : {}
    }));
    return {
      ...n ?? {},
      inherits: [
        "skills/micropolis-game"
      ],
      type: "micropolis-game",
      version: 1,
      id: e,
      name: t,
      saved: (/* @__PURE__ */ new Date()).toISOString(),
      saved_by: z0,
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
      music: (n == null ? void 0 : n.music) ?? null,
      ui: c,
      messages: u,
      recordings: (n == null ? void 0 : n.recordings) ?? [],
      snapshots: (n == null ? void 0 : n.snapshots) ?? [],
      journal: (n == null ? void 0 : n.journal) ?? []
    };
  }
  const qa = (t, e = 2) => Math.round(t * 10 ** e) / 10 ** e;
  function zf(t) {
    const e = t.ui ?? {}, n = J.simulator;
    if (e.panels) try {
      fb(JSON.stringify(e.panels));
    } catch {
    }
    e.tool_palette && (e.tool_palette.shown !== tn.shown && oo(), Si(e.tool_palette.width ?? null)), typeof e.tile_set == "number" && n && (n.setTileSet(e.tile_set), Hl(e.tile_set)), e.overlay !== void 0 && os(e.overlay ?? ""), e.tool && Lt.setActiveTool(e.tool), e.speed && Wi(e.speed).id === e.speed && Bt.dispatch(`sim.speed.${e.speed}`, {
      source: "panel"
    }), typeof e.paused == "boolean" && n && n.setPaused(e.paused), e.view && J.setMapCamera(e.view);
  }
  var H0 = re('<li class="svelte-1m9rd6u"><button type="button" role="option" title="Click to see it; double-click to load it"><span class="city-name svelte-1m9rd6u"> </span> <span class="facts svelte-1m9rd6u"> </span></button></li>'), q0 = re("<dt>Score</dt><dd> </dd>", 1), V0 = re("<dt>Level</dt><dd> </dd>", 1), Y0 = re("<dt>Speed</dt><dd> </dd>", 1), j0 = re("<dt>Tile set</dt><dd> </dd>", 1), G0 = re("<dt>Overlay</dt><dd> </dd>", 1), X0 = re("<dt>Messages</dt><dd> </dd>", 1), K0 = re("<!> <!> <!> <!> <!> <!>", 1), J0 = re('<div class="detail svelte-1m9rd6u"><dl class="rows"><dt>Saved</dt> <dd> </dd> <!></dl> <div class="buttons svelte-1m9rd6u"><button type="button" class="primary svelte-1m9rd6u">Load</button> <button type="button" class="svelte-1m9rd6u">Overwrite</button> <button type="button" class="svelte-1m9rd6u">Download</button> <button type="button" class="danger svelte-1m9rd6u">Delete</button></div></div>'), Z0 = re('<ul class="saved svelte-1m9rd6u" role="listbox" aria-label="Saved games"></ul> <!>', 1), Q0 = re('<p class="none">No games saved yet.</p>'), e1 = re("<option> </option>"), t1 = re("<option> </option>"), n1 = re('<option>Load scenario or city\u2026</option><optgroup label="Scenarios"></optgroup><hr/><optgroup label="Cities"></optgroup>', 1), r1 = re('<p class="note svelte-1m9rd6u" role="status"> </p>'), i1 = re('<div data-panel-body="city"><section class="group"><h3 class="group-title">This city</h3> <div class="indent stack svelte-1m9rd6u"><label class="name-row svelte-1m9rd6u"><span>Name:</span> <input type="text" class="svelte-1m9rd6u"/></label> <div class="buttons svelte-1m9rd6u"><button type="button" class="primary svelte-1m9rd6u" title="Save the game in this browser, as a new saved game">Save in browser</button> <button type="button" title="The city as a standard .cty file, which any SimCity plays" class="svelte-1m9rd6u">Download City</button> <button type="button" title="The whole game as a zip: the city, the panels, the view and the rest, as you have it now" class="svelte-1m9rd6u">Download Game</button> <button type="button" class="svelte-1m9rd6u">Open file\u2026</button></div> <input type="file" accept=".cty,.mop,.zip,application/zip,application/octet-stream" hidden=""/></div></section> <section class="group"><h3 class="group-title">Saved in this browser</h3> <!></section> <section class="group"><h3 class="group-title">Start over</h3> <div class="indent stack svelte-1m9rd6u"><select aria-label="Load scenario or city" class="svelte-1m9rd6u"><!></select> <button type="button" class="svelte-1m9rd6u">New random city</button></div></section> <!></div>');
  function s1(t, e) {
    _t(e, true);
    let n = X(Ot([])), r = X(""), i = X(null), a = X(null), c = X("");
    const u = () => J.attachedSimulator, f = ue(() => {
      var _a2;
      return (((_a2 = u()) == null ? void 0 : _a2.cityFileNames) ?? []).map((G) => {
        const ae = G.split("/").pop().replace(/\.cty$/, ""), Y = ae.startsWith("scenario_"), qe = ae.replace(/^scenario_/, "").replace(/_/g, " ").replace(/\b\w/g, (De) => De.toUpperCase());
        return {
          path: G,
          name: qe,
          scenario: Y
        };
      }).sort((G, ae) => Number(ae.scenario) - Number(G.scenario) || G.name.localeCompare(ae.name));
    }), h = ue(() => o(f).filter((G) => G.scenario)), v = ue(() => o(f).filter((G) => !G.scenario));
    async function y() {
      try {
        R(n, await vw(), true);
      } catch {
        R(i, "This browser will not keep cities.");
      }
    }
    qr(() => {
      y(), R(r, J.cityName || "", true);
    });
    function m(G, ae) {
      const Y = u();
      Y && (ae && Y.micropolis && Y.micropolis.setCityName(ae), Y.syncMapViews(), Y.render(), J.syncFromEngine(), J.poke.bumpMap(), R(r, J.cityName || o(r), true), R(i, `Loaded ${G}.`));
    }
    let k = null;
    const E = () => o(r).trim() || J.cityName || "My City";
    function b() {
      const G = E(), ae = Dl(G, k == null ? void 0 : k.id, k);
      return k = ae, ae;
    }
    function M(G, ae) {
      const Y = new Set(o(n).filter(($e) => $e.id !== ae).map(($e) => $e.name.toLowerCase()));
      if (!Y.has(G.toLowerCase())) return G;
      const qe = G.replace(/\s+\d+$/, "");
      let De = 2;
      for (; Y.has(`${qe} ${De}`.toLowerCase()); ) De++;
      return `${qe} ${De}`;
    }
    async function L(G) {
      const ae = u();
      if (!(ae == null ? void 0 : ae.micropolis) || !ae.micropolisengine) return;
      const Y = ae.micropolis, qe = G ? G.name : M(E()), De = {
        ...b(),
        name: qe
      }, $e = await yw({
        ...G ? {
          id: G.id
        } : {},
        name: qe,
        year: J.cityYear,
        month: J.cityMonth,
        population: Number(Y.cityPop),
        funds: Number(Y.totalFunds),
        bytes: Wa(De, lo(ae.micropolisengine, Y))
      });
      R(i, G ? `Saved over ${qe}.` : `Saved ${qe} in this browser.`, true), await y(), await O($e.id);
    }
    const T = () => L();
    let U = X(null), S = X(null);
    const I = ue(() => o(n).find((G) => G.id === o(U)) ?? null);
    async function O(G) {
      R(U, G, true), R(S, null);
      const ae = await Oa(G);
      !ae || o(U) !== G || R(S, ae.game ? Li(ae.game) : (await za(ae.bytes)).game, true);
    }
    async function H() {
      var _a2;
      if (!o(U)) return;
      const G = (_a2 = o(I)) == null ? void 0 : _a2.name;
      await bw(o(U)), R(U, null), R(S, null), await y(), R(i, `Deleted ${G}.`);
    }
    async function W(G) {
      const ae = u(), Y = await Oa(G);
      if (!(ae == null ? void 0 : ae.micropolis) || !ae.micropolisengine || !Y) return;
      const qe = await za(Y.bytes), De = qe.game ?? (Y.game ? Li(Y.game) : null);
      if (!qe.city || !Pl(ae.micropolisengine, ae.micropolis, qe.city)) {
        R(i, `Could not load ${Y.name}.`);
        return;
      }
      m(Y.name, Y.name), me(De);
    }
    function me(G) {
      k = G, G && zf(G);
    }
    async function ve(G) {
      const ae = await Oa(G);
      ae && (Df(ae.bytes) ? Ks(ae.bytes, Ha(ae.name)) : Ks(Wa(ae.game ? Li(ae.game) : Dl(ae.name), ae.bytes), Ha(ae.name)));
    }
    function Se() {
      const G = u();
      !(G == null ? void 0 : G.micropolis) || !G.micropolisengine || Ks(lo(G.micropolisengine, G.micropolis).slice(0, Wf), ww(E()));
    }
    function ee() {
      const G = u();
      !(G == null ? void 0 : G.micropolis) || !G.micropolisengine || Ks(Wa(b(), lo(G.micropolisengine, G.micropolis)), Ha(E()));
    }
    async function fe(G) {
      var _a2;
      const ae = u();
      if (!G || !(ae == null ? void 0 : ae.micropolis) || !ae.micropolisengine) return;
      let Y;
      try {
        Y = await za(new Uint8Array(await G.arrayBuffer()));
      } catch {
        R(i, `${G.name} is not a city or a game.`);
        return;
      }
      const qe = ((_a2 = Y.game) == null ? void 0 : _a2.name) ?? G.name.replace(/(\.micropolis)?\.(zip|cty|mop)$/i, "").replace(/[_-]+/g, " ");
      if (!Y.city || !Pl(ae.micropolisengine, ae.micropolis, Y.city)) {
        R(i, `${G.name} is not a city or a game.`);
        return;
      }
      m(G.name, qe), me(Y.game);
    }
    function Ae(G) {
      const ae = u();
      if (!(ae == null ? void 0 : ae.micropolis) || !G) return;
      const Y = o(f).find((De) => De.path === G), qe = Y ? Y.scenario ? `the ${Y.name} scenario` : Y.name : G;
      k = null, ae.micropolis.loadCity(G) ? m(qe, Y == null ? void 0 : Y.name) : R(i, `Could not load ${G}.`), R(c, "");
    }
    async function he() {
      k = null, await Bt.dispatch("city.generate-random", {
        source: "panel"
      }), m("a new random city");
    }
    var Le = i1(), oe = P(Le), ge = A(P(oe), 2), we = P(ge), Pe = A(P(we), 2);
    $t(Pe), _(we);
    var pe = A(we, 2), z = P(pe), Z = A(z, 2), ye = A(Z, 2), ke = A(ye, 2);
    _(pe);
    var q = A(pe, 2);
    ln(q, (G) => R(a, G), () => o(a)), _(ge), _(oe);
    var Oe = A(oe, 2), He = A(P(Oe), 2);
    {
      var je = (G) => {
        var ae = Z0(), Y = bt(ae);
        lt(Y, 21, () => o(n), ($e) => $e.id, ($e, ot) => {
          var Ze = H0(), j = P(Ze);
          let xe;
          var We = P(j), Ve = P(We, true);
          _(We);
          var ct = A(We, 2), gt = P(ct);
          _(ct), _(j), _(Ze), de((Me, _e, rt) => {
            xe = tt(j, 1, "open svelte-1m9rd6u", null, xe, {
              selected: o(U) === o(ot).id
            }), ce(j, "aria-selected", o(U) === o(ot).id), ne(Ve, o(ot).name), ne(gt, `${Me ?? ""} \xB7 pop. ${_e ?? ""} \xB7 ${rt ?? ""}`);
          }, [
            () => nc(o(ot).month, o(ot).year),
            () => hs(o(ot).population),
            () => Dr(o(ot).funds)
          ]), Q("click", j, () => O(o(ot).id)), Q("dblclick", j, () => W(o(ot).id)), V($e, Ze);
        }), _(Y);
        var qe = A(Y, 2);
        {
          var De = ($e) => {
            var ot = J0(), Ze = P(ot), j = A(P(Ze), 2), xe = P(j, true);
            _(j);
            var We = A(j, 2);
            {
              var Ve = (jt) => {
                const yt = ue(() => o(S));
                var Gt = K0(), Wt = bt(Gt);
                {
                  var qt = (at) => {
                    var Ne = q0(), Vt = A(bt(Ne)), dn = P(Vt, true);
                    _(Vt), de((on) => ne(dn, on), [
                      () => hs(o(yt).city.score)
                    ]), V(at, Ne);
                  };
                  Re(Wt, (at) => {
                    o(yt).city.score !== void 0 && at(qt);
                  });
                }
                var Qe = A(Wt, 2);
                {
                  var sn = (at) => {
                    var Ne = V0(), Vt = A(bt(Ne)), dn = P(Vt, true);
                    _(Vt), de((on) => ne(dn, on), [
                      () => {
                        var _a2;
                        return ((_a2 = Eo.find((on) => on.value === o(yt).city.level)) == null ? void 0 : _a2.label) ?? o(yt).city.level;
                      }
                    ]), V(at, Ne);
                  };
                  Re(Qe, (at) => {
                    o(yt).city.level !== void 0 && at(sn);
                  });
                }
                var yn = A(Qe, 2);
                {
                  var Qt = (at) => {
                    var Ne = Y0(), Vt = A(bt(Ne)), dn = P(Vt);
                    _(Vt), de((on) => ne(dn, `${on ?? ""}${o(yt).ui.paused ? ", paused" : ""}`), [
                      () => Wi(o(yt).ui.speed).label
                    ]), V(at, Ne);
                  };
                  Re(yn, (at) => {
                    var _a2;
                    ((_a2 = o(yt).ui) == null ? void 0 : _a2.speed) && at(Qt);
                  });
                }
                var bn = A(yn, 2);
                {
                  var Xt = (at) => {
                    var Ne = j0(), Vt = A(bt(Ne)), dn = P(Vt, true);
                    _(Vt), de(() => {
                      var _a2;
                      return ne(dn, ((_a2 = ar[o(yt).ui.tile_set]) == null ? void 0 : _a2.label) ?? o(yt).ui.tile_set);
                    }), V(at, Ne);
                  };
                  Re(bn, (at) => {
                    var _a2;
                    ((_a2 = o(yt).ui) == null ? void 0 : _a2.tile_set) !== void 0 && at(Xt);
                  });
                }
                var wn = A(bn, 2);
                {
                  var kn = (at) => {
                    var Ne = G0(), Vt = A(bt(Ne)), dn = P(Vt, true);
                    _(Vt), de((on) => ne(dn, on), [
                      () => {
                        var _a2;
                        return ((_a2 = Jo(o(yt).ui.overlay)) == null ? void 0 : _a2.label) ?? o(yt).ui.overlay;
                      }
                    ]), V(at, Ne);
                  };
                  Re(wn, (at) => {
                    var _a2;
                    ((_a2 = o(yt).ui) == null ? void 0 : _a2.overlay) && at(kn);
                  });
                }
                var dr = A(wn, 2);
                {
                  var mn = (at) => {
                    var Ne = X0(), Vt = A(bt(Ne)), dn = P(Vt, true);
                    _(Vt), de((on) => ne(dn, on), [
                      () => hs(o(yt).messages.length)
                    ]), V(at, Ne);
                  };
                  Re(dr, (at) => {
                    var _a2;
                    ((_a2 = o(yt).messages) == null ? void 0 : _a2.length) && at(mn);
                  });
                }
                V(jt, Gt);
              };
              Re(We, (jt) => {
                o(S) && jt(Ve);
              });
            }
            _(Ze);
            var ct = A(Ze, 2), gt = P(ct), Me = A(gt, 2), _e = A(Me, 2), rt = A(_e, 2);
            _(ct), _(ot), de((jt) => {
              ne(xe, jt), ce(Me, "title", `Save the game as it is now over ${o(I).name ?? ""}`);
            }, [
              () => new Date(o(I).savedAt).toLocaleString()
            ]), Q("click", gt, () => W(o(I).id)), Q("click", Me, () => L(o(I))), Q("click", _e, () => ve(o(I).id)), Q("click", rt, H), V($e, ot);
          };
          Re(qe, ($e) => {
            o(I) && $e(De);
          });
        }
        V(G, ae);
      }, K = (G) => {
        var ae = Q0();
        V(G, ae);
      };
      Re(He, (G) => {
        o(n).length ? G(je) : G(K, -1);
      });
    }
    _(Oe);
    var D = A(Oe, 2), te = A(P(D), 2), ie = P(te);
    Vp(ie, () => {
      var G = P(ie), ae = n1(), Y = bt(ae);
      Y.value = Y.__value = "";
      var qe = A(Y);
      lt(qe, 21, () => o(h), ($e) => $e.path, ($e, ot) => {
        var Ze = e1(), j = P(Ze, true);
        _(Ze);
        var xe = {};
        de(() => {
          ne(j, o(ot).name), xe !== (xe = o(ot).path) && (Ze.value = (Ze.__value = o(ot).path) ?? "");
        }), V($e, Ze);
      }), _(qe);
      var De = A(qe, 2);
      lt(De, 21, () => o(v), ($e) => $e.path, ($e, ot) => {
        var Ze = t1(), j = P(Ze, true);
        _(Ze);
        var xe = {};
        de(() => {
          ne(j, o(ot).name), xe !== (xe = o(ot).path) && (Ze.value = (Ze.__value = o(ot).path) ?? "");
        }), V($e, Ze);
      }), _(De), V(G, ae);
    });
    var Ie = A(ie, 2);
    _(te), _(D);
    var Ce = A(D, 2);
    {
      var st = (G) => {
        var ae = r1(), Y = P(ae, true);
        _(ae), de(() => ne(Y, o(i))), V(G, ae);
      };
      Re(Ce, (G) => {
        o(i) && G(st);
      });
    }
    _(Le), de(() => ce(Pe, "placeholder", J.cityName || "My City")), Yp(Pe, () => o(r), (G) => R(r, G)), Q("click", z, T), Q("click", Z, Se), Q("click", ye, ee), Q("click", ke, () => {
      var _a2;
      return (_a2 = o(a)) == null ? void 0 : _a2.click();
    }), Q("change", q, (G) => {
      var _a2;
      return fe((_a2 = G.currentTarget.files) == null ? void 0 : _a2[0]);
    }), Q("change", ie, () => Ae(o(c))), Hp(ie, () => o(c), (G) => R(c, G)), Q("click", Ie, he), V(t, Le), St();
  }
  rn([
    "click",
    "change",
    "dblclick"
  ]);
  const Oi = {
    helicopter: 2,
    monster: 5,
    tornado: 6
  }, o1 = {
    21: Oi.monster,
    22: Oi.tornado,
    41: Oi.helicopter
  }, a1 = (t) => o1[t.index] ?? null, Hf = (t) => t.important || em.has(t.index), l1 = (t) => ed.has(t.index), es = () => J.messageLog.filter(Hf), Lr = Ot({
    at: null
  }), Kn = {
    get list() {
      return es();
    },
    get index() {
      const t = es().length;
      return Lr.at === null ? t - 1 : Math.min(Lr.at, t - 1);
    },
    get current() {
      return es()[this.index] ?? null;
    },
    get following() {
      return Lr.at === null;
    },
    previous() {
      const t = this.index;
      t > 0 && (Lr.at = t - 1);
    },
    next() {
      const t = this.index, e = es().length;
      Lr.at = t + 1 >= e - 1 ? null : t + 1;
    },
    newest() {
      Lr.at = null;
    },
    hold(t) {
      t >= 0 && (Lr.at = t);
    },
    show(t) {
      const e = es();
      for (let n = e.length - 1; n >= 0; n--) if (e[n].index === t) return Lr.at = n === e.length - 1 ? null : n, true;
      return false;
    }
  };
  var c1 = re('<button type="button" class="svelte-1dqtq2z"> </button>'), u1 = re('<div data-panel-body="disasters"><section class="group"><h3 class="group-title">Do not click!</h3> <div class="indent buttons svelte-1dqtq2z"></div></section> <label class="check svelte-1dqtq2z"><input type="checkbox"/> Disasters also happen on their own</label></div>');
  function d1(t, e) {
    _t(e, true);
    const n = ue(() => {
      var _a2;
      J.optionsRevision;
      const y = (_a2 = J.attachedSimulator) == null ? void 0 : _a2.micropolis;
      return y ? kd.disasters.get(y) : false;
    }), r = {
      monster: 21,
      tornado: 22
    };
    async function i(y) {
      var _a2;
      const m = await Bt.dispatch(`disaster.${y}`, {
        source: "panel"
      });
      if (m.handled !== false) {
        const k = J.messageX, E = J.messageY;
        k >= 0 && E >= 0 && J.panMapTo(k, E, true), Di("notice");
        return;
      }
      if ((_a2 = m.data) == null ? void 0 : _a2.busy) {
        yg(), r[y] !== void 0 && Kn.show(r[y]) && Di("notice"), Lt.setLastToolFeedback(m.message ?? null);
        return;
      }
      m.message && (gd(), Lt.setLastToolFeedback(m.message));
    }
    async function a(y) {
      await Bt.dispatch("options.set", {
        source: "panel",
        args: {
          option: "disasters",
          on: y
        }
      }), J.bumpOptions();
    }
    var c = u1(), u = P(c), f = A(P(u), 2);
    lt(f, 21, () => gl, (y) => y.id, (y, m) => {
      var k = c1(), E = P(k, true);
      _(k), de(() => ne(E, o(m).label)), Q("click", k, () => i(o(m).id)), V(y, k);
    }), _(f), _(u);
    var h = A(u, 2), v = P(h);
    $t(v), nn(), _(h), _(c), de(() => $n(v, o(n))), Q("change", v, (y) => a(y.currentTarget.checked)), V(t, c), St();
  }
  rn([
    "click",
    "change"
  ]);
  const f1 = [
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
  function h1() {
    try {
      for (const t of f1) localStorage.removeItem(t);
    } catch {
    }
    location.reload();
  }
  function p1(t) {
    for (const e of ws) e.set(t, e.normal);
  }
  var m1 = re('<label class="check svelte-1kbrrw1"><input type="checkbox"/> <span> </span></label>'), g1 = re("<option> </option>"), v1 = re('<label class="check svelte-1kbrrw1"><input type="radio" name="game-level"/> </label>'), y1 = re('<div data-panel-body="options"><section class="group"><h3 class="group-title">Options</h3> <div class="indent list svelte-1kbrrw1"></div></section> <section class="group"><h3 class="group-title">Tile set</h3> <div class="indent"><select aria-label="Tile set" class="svelte-1kbrrw1"></select></div></section> <section class="group"><h3 class="group-title">Game level</h3> <div class="indent levels svelte-1kbrrw1" role="radiogroup" aria-label="Game level"></div></section> <section class="group"><h3 class="group-title">Start fresh</h3> <div class="indent resets svelte-1kbrrw1"><button type="button" title="The options above to their starting values, and the tile set to Classic; the level stays">Reset Options</button> <button type="button" title="Panels, tool palette, overlay, sound and voice as a new player finds them; saved games are kept. Adding ?reset to the address does the same.">Reset Interface</button></div></section></div>');
  function b1(t, e) {
    _t(e, true);
    function n() {
      const S = J.attachedSimulator;
      (S == null ? void 0 : S.micropolis) && (p1(S.micropolis), S.setTileSet(0), Hl(0), J.bumpOptions());
    }
    function r() {
      confirm("Reset the interface? The panels, the tool palette, the overlay, sound and the voice go back to how a new player finds them. Your saved games are kept.") && h1();
    }
    const i = ue(() => {
      var _a2;
      J.optionsRevision, J.gameLevel;
      const S = (_a2 = J.attachedSimulator) == null ? void 0 : _a2.micropolis;
      return {
        on: Object.fromEntries(ws.map((I) => [
          I.id,
          S ? I.get(S) : false
        ])),
        level: J.gameLevel
      };
    });
    async function a(S, I) {
      await Bt.dispatch("options.set", {
        source: "panel",
        args: {
          option: S,
          on: I
        }
      }), J.bumpOptions();
    }
    async function c(S) {
      await Bt.dispatch("options.level", {
        source: "panel",
        args: {
          level: S.toLowerCase()
        }
      }), J.syncFromEngine();
    }
    var u = y1(), f = P(u), h = A(P(f), 2);
    lt(h, 21, () => ws, (S) => S.id, (S, I) => {
      var O = m1(), H = P(O);
      $t(H);
      var W = A(H, 2), me = P(W, true);
      _(W), _(O), de(() => {
        ce(O, "title", o(I).about), $n(H, o(i).on[o(I).id]), ne(me, o(I).label);
      }), Q("change", H, (ve) => a(o(I).id, ve.currentTarget.checked)), V(S, O);
    }), _(h), _(f);
    var v = A(f, 2), y = A(P(v), 2), m = P(y);
    lt(m, 21, () => ar, (S) => S.id, (S, I) => {
      var O = g1(), H = P(O, true);
      _(O);
      var W = {};
      de(() => {
        ne(H, o(I).label), W !== (W = o(I).id) && (O.value = (O.__value = o(I).id) ?? "");
      }), V(S, O);
    }), _(m);
    var k;
    No(m), _(y), _(v);
    var E = A(v, 2), b = A(P(E), 2);
    lt(b, 21, () => Eo, (S) => S.value, (S, I) => {
      var O = v1(), H = P(O);
      $t(H);
      var W = A(H);
      _(O), de(() => {
        $n(H, o(i).level === o(I).value), ne(W, ` ${o(I).label ?? ""}`);
      }), Q("change", H, () => c(o(I).label)), V(S, O);
    }), _(b), _(E);
    var M = A(E, 2), L = A(P(M), 2), T = P(L), U = A(T, 2);
    _(L), _(M), _(u), de(() => {
      var _a2, _b2, _c;
      k !== (k = (_a2 = ar[J.tileSet]) == null ? void 0 : _a2.id) && (m.value = (m.__value = (_b2 = ar[J.tileSet]) == null ? void 0 : _b2.id) ?? "", xs(m, (_c = ar[J.tileSet]) == null ? void 0 : _c.id));
    }), Q("change", m, (S) => void Bt.dispatch("tile-set.set", {
      source: "panel",
      args: {
        set: S.currentTarget.value
      }
    })), Q("click", T, n), Q("click", U, r), V(t, u), St();
  }
  rn([
    "change",
    "click"
  ]);
  var w1 = re("<span> </span>"), k1 = re('<div data-panel-body="speed"><section class="group"><h3 class="group-title">Speed</h3> <label class="indent speed svelte-pp38xc"><span class="name"> </span> <span class="rate svelte-pp38xc" title="Simulation steps a second"> </span> <kbd title="Its key" class="svelte-pp38xc"> </kbd> <input type="range" min="0" step="1" class="svelte-pp38xc"/> <span class="notches svelte-pp38xc" aria-hidden="true"></span></label></section> <label class="pause svelte-pp38xc"><input type="checkbox"/> Pause <kbd class="svelte-pp38xc">0</kbd></label></div>');
  function _1(t, e) {
    _t(e, true);
    const n = ue(() => Wi(J.speedId)), r = ue(() => lr.indexOf(o(n))), i = (U) => {
      const S = lr[U];
      S && S.id !== J.speedId && Bt.dispatch(`sim.speed.${S.id}`, {
        source: "panel"
      });
    }, a = () => void Bt.dispatch("sim.toggle-pause", {
      source: "panel"
    });
    var c = k1(), u = P(c), f = A(P(u), 2), h = P(f), v = P(h, true);
    _(h);
    var y = A(h, 2), m = P(y);
    _(y);
    var k = A(y, 2), E = P(k, true);
    _(k);
    var b = A(k, 2);
    $t(b);
    var M = A(b, 2);
    lt(M, 23, () => lr, (U) => U.id, (U, S, I) => {
      var O = w1();
      let H;
      var W = P(O, true);
      _(O), de(() => {
        ce(O, "title", o(S).label), H = tt(O, 1, "svelte-pp38xc", null, H, {
          on: o(I) === o(r)
        }), ne(W, o(S).key);
      }), V(U, O);
    }), _(M), _(f), _(u);
    var L = A(u, 2), T = P(L);
    $t(T), nn(2), _(L), _(c), de((U) => {
      ne(v, o(n).label), ne(m, `${U ?? ""} steps/s`), ne(E, o(n).key), ce(b, "max", lr.length - 1), qn(b, o(r)), ce(b, "aria-valuetext", o(n).label), $n(T, J.simPaused);
    }, [
      () => Math.round(Zu(o(n)))
    ]), Q("input", b, (U) => i(Number(U.currentTarget.value))), Q("change", T, a), V(t, c), St();
  }
  rn([
    "input",
    "change"
  ]);
  const S1 = [
    "Crime",
    "Pollution",
    "Housing costs",
    "Taxes",
    "Traffic",
    "Unemployment",
    "Fires"
  ], x1 = [
    "Village",
    "Town",
    "City",
    "Capital",
    "Metropolis",
    "Megalopolis"
  ], T1 = [
    "Easy",
    "Medium",
    "Hard"
  ], Du = (t) => (t == null ? void 0 : t.value) ?? Number(t);
  function E1() {
    var _a2;
    J.evaluationRevision, J.cityPop, J.cityScore;
    const t = ((_a2 = J.attachedSimulator) == null ? void 0 : _a2.micropolis) ?? null;
    if (!t) return {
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
    const e = [], n = t.countProblems();
    for (let i = 0; i < n; i++) {
      const a = t.getProblemNumber(i);
      if (a < 0) break;
      e.push({
        name: S1[a] ?? `Problem ${a}`,
        percent: t.getProblemVotes(i)
      });
    }
    const r = t.cityYes;
    return {
      yes: r,
      no: 100 - r,
      problems: e,
      population: Number(t.cityPop),
      migration: Number(t.cityPopDelta),
      assessedValue: Number(t.cityAssessedValue),
      cityClass: x1[Du(t.cityClass)] ?? "",
      gameLevel: T1[Du(t.gameLevel)] ?? "",
      score: t.cityScore,
      scoreChange: t.cityScoreDelta
    };
  }
  var A1 = re("<dt> </dt> <dd> </dd>", 1), P1 = re('<dl class="rows"></dl>'), M1 = re('<p class="none">No complaints yet.</p>'), C1 = re('<div data-panel-body="evaluation"><section class="group"><h3 class="group-title">Public opinion</h3> <p class="question indent">Is the mayor doing a good job?</p> <dl class="rows"><dt>Yes</dt> <dd> </dd> <dt>No</dt> <dd> </dd></dl></section> <section class="group"><h3 class="group-title">Worst problems</h3> <!></section> <section class="group"><h3 class="group-title">Statistics</h3> <dl class="rows"><dt>Population</dt> <dd> </dd> <dt>Net migration</dt> <dd> </dd> <dt>Assessed value</dt> <dd> </dd> <dt>Category</dt> <dd> </dd> <dt>Game level</dt> <dd> </dd></dl></section> <section class="group"><h3 class="group-title">Score</h3> <dl class="rows"><dt>Overall</dt> <dd> </dd> <dt>Annual change</dt> <dd> </dd></dl></section></div>');
  function R1(t, e) {
    _t(e, true);
    const n = ue(E1);
    var r = C1(), i = P(r), a = A(P(i), 4), c = A(P(a), 2), u = P(c);
    _(c);
    var f = A(c, 4), h = P(f);
    _(f), _(a), _(i);
    var v = A(i, 2), y = A(P(v), 2);
    {
      var m = (ge) => {
        var we = P1();
        lt(we, 21, () => o(n).problems, (Pe) => Pe.name, (Pe, pe) => {
          var z = A1(), Z = bt(z), ye = P(Z, true);
          _(Z);
          var ke = A(Z, 2), q = P(ke);
          _(ke), de(() => {
            ne(ye, o(pe).name), ne(q, `${o(pe).percent ?? ""}%`);
          }), V(Pe, z);
        }), _(we), V(ge, we);
      }, k = (ge) => {
        var we = M1();
        V(ge, we);
      };
      Re(y, (ge) => {
        o(n).problems.length ? ge(m) : ge(k, -1);
      });
    }
    _(v);
    var E = A(v, 2), b = A(P(E), 2), M = A(P(b), 2), L = P(M, true);
    _(M);
    var T = A(M, 4);
    let U;
    var S = P(T, true);
    _(T);
    var I = A(T, 4), O = P(I, true);
    _(I);
    var H = A(I, 4), W = P(H, true);
    _(H);
    var me = A(H, 4), ve = P(me, true);
    _(me), _(b), _(E);
    var Se = A(E, 2), ee = A(P(Se), 2), fe = A(P(ee), 2), Ae = P(fe, true);
    _(fe);
    var he = A(fe, 4);
    let Le;
    var oe = P(he, true);
    _(he), _(ee), _(Se), _(r), de((ge, we, Pe, pe, z) => {
      ne(u, `${o(n).yes ?? ""}%`), ne(h, `${o(n).no ?? ""}%`), ne(L, ge), U = tt(T, 1, "", null, U, {
        positive: o(n).migration > 0,
        negative: o(n).migration < 0
      }), ne(S, we), ne(O, Pe), ne(W, o(n).cityClass), ne(ve, o(n).gameLevel), ne(Ae, pe), Le = tt(he, 1, "", null, Le, {
        positive: o(n).scoreChange > 0,
        negative: o(n).scoreChange < 0
      }), ne(oe, z);
    }, [
      () => hs(o(n).population),
      () => xu(o(n).migration),
      () => Dr(o(n).assessedValue),
      () => hs(o(n).score),
      () => xu(o(n).scoreChange)
    ]), V(t, r), St();
  }
  const gs = [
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
  ], I1 = {
    ten: "10 years",
    "hundred-twenty": "120 years"
  }, L1 = {
    ten: 0,
    "hundred-twenty": 1
  }, Uu = [
    "res",
    "com",
    "ind"
  ];
  function O1(t) {
    var _a2;
    J.historyRevision, J.cityTime;
    const e = ((_a2 = J.attachedSimulator) == null ? void 0 : _a2.micropolis) ?? null;
    if (!e) return [];
    const n = /* @__PURE__ */ new Map();
    for (const a of gs) {
      const c = e.getHistorySeries(a.type, L1[t]);
      n.set(a.id, c.slice().reverse());
    }
    const r = Math.max(...Uu.flatMap((a) => n.get(a))), i = r > 128 ? 128 / r : 1;
    return gs.map((a) => {
      const c = Uu.includes(a.id) ? i : 1;
      return {
        info: a,
        values: n.get(a.id).map((u) => Math.max(0, Math.min(255, u * c)) / 256)
      };
    });
  }
  var F1 = cr('<line x1="0" stroke="#a0a0a0" stroke-width="0.5" vector-effect="non-scaling-stroke"></line>'), N1 = cr('<polyline fill="none" stroke-width="2" vector-effect="non-scaling-stroke"></polyline>'), D1 = re('<label class="svelte-13wj123"><input type="radio" name="graph-scale"/> </label>'), U1 = re('<span class="shown-count svelte-13wj123"> </span>'), B1 = re('<label class="key svelte-13wj123"><input type="checkbox"/> <span class="swatch svelte-13wj123"></span> </label>'), $1 = re('<div class="legend svelte-13wj123"></div>'), W1 = re('<div class="graph svelte-13wj123" data-panel-body="graph"><svg preserveAspectRatio="none" role="img" aria-label="City history graph" class="svelte-13wj123"><rect fill="#bfbfbf"></rect><!><!></svg> <div role="separator" aria-orientation="horizontal" aria-label="Make the graph taller or shorter" title="Drag to make the graph taller or shorter; double-click for its own height"></div> <div class="scales svelte-13wj123" role="radiogroup" aria-label="Time span"></div> <button type="button" class="fold svelte-13wj123"><span aria-hidden="true">\u25B8</span> Histories <!></button> <!></div>');
  function z1(t, e) {
    var _a2;
    _t(e, true);
    let n = X(false);
    const r = "micropolis-graph-histories-folded";
    let i = X(((_a2 = globalThis.localStorage) == null ? void 0 : _a2.getItem(r)) === "1");
    function a() {
      R(i, !o(i));
      try {
        o(i) ? localStorage.setItem(r, "1") : localStorage.removeItem(r);
      } catch {
      }
    }
    function c(ee) {
      if (ee.button !== 0) return;
      const fe = ee.currentTarget, Ae = fe.closest(".body");
      if (!Ae) return;
      ee.preventDefault(), fe.setPointerCapture(ee.pointerId), R(n, true);
      const he = ee.clientY, Le = Ae.getBoundingClientRect().height, oe = (we) => ti("graph", Le + (we.clientY - he)), ge = () => {
        R(n, false), fe.removeEventListener("pointermove", oe), fe.removeEventListener("pointerup", ge), fe.removeEventListener("pointercancel", ge);
      };
      fe.addEventListener("pointermove", oe), fe.addEventListener("pointerup", ge), fe.addEventListener("pointercancel", ge);
    }
    let u = X("ten"), f = Ot({
      res: true,
      com: true,
      ind: true,
      money: true,
      crime: true,
      pollution: true
    });
    const h = ue(() => O1(o(u))), v = 240, y = 128;
    function m(ee) {
      const fe = ee.length > 1 ? v / (ee.length - 1) : v;
      return ee.map((Ae, he) => `${(he * fe).toFixed(1)},${(y - Ae * y).toFixed(1)}`).join(" ");
    }
    var k = W1(), E = P(k);
    ce(E, "viewBox", "0 0 240 128");
    var b = P(E);
    ce(b, "width", v), ce(b, "height", y);
    var M = A(b);
    lt(M, 16, () => [
      0.25,
      0.5,
      0.75
    ], (ee) => ee, (ee, fe) => {
      var Ae = F1();
      ce(Ae, "x2", v), de(() => {
        ce(Ae, "y1", y * fe), ce(Ae, "y2", y * fe);
      }), V(ee, Ae);
    });
    var L = A(M);
    lt(L, 17, () => o(h), (ee) => ee.info.id, (ee, fe) => {
      var Ae = zn(), he = bt(Ae);
      {
        var Le = (oe) => {
          var ge = N1();
          de((we) => {
            ce(ge, "points", we), ce(ge, "stroke", o(fe).info.colour);
          }, [
            () => m(o(fe).values)
          ]), V(oe, ge);
        };
        Re(he, (oe) => {
          f[o(fe).info.id] && oe(Le);
        });
      }
      V(ee, Ae);
    }), _(E);
    var T = A(E, 2);
    let U;
    var S = A(T, 2);
    lt(S, 21, () => Object.entries(I1), ([ee, fe]) => ee, (ee, fe) => {
      var Ae = ue(() => Rp(o(fe), 2));
      let he = () => o(Ae)[0], Le = () => o(Ae)[1];
      var oe = D1(), ge = P(oe);
      $t(ge);
      var we = A(ge);
      _(oe), de(() => {
        qn(ge, he()), $n(ge, o(u) === he()), ne(we, ` ${Le() ?? ""}`);
      }), Q("change", ge, () => R(u, he(), true)), V(ee, oe);
    }), _(S);
    var I = A(S, 2), O = P(I);
    let H;
    var W = A(O, 2);
    {
      var me = (ee) => {
        var fe = U1(), Ae = P(fe);
        _(fe), de((he) => ne(Ae, `${he ?? ""} of ${gs.length ?? ""} shown`), [
          () => gs.filter((he) => f[he.id]).length
        ]), V(ee, fe);
      };
      Re(W, (ee) => {
        o(i) && ee(me);
      });
    }
    _(I);
    var ve = A(I, 2);
    {
      var Se = (ee) => {
        var fe = $1();
        lt(fe, 21, () => gs, (Ae) => Ae.id, (Ae, he) => {
          var Le = B1(), oe = P(Le);
          $t(oe);
          var ge = A(oe, 2);
          let we;
          var Pe = A(ge);
          _(Le), de(() => {
            $n(oe, f[o(he).id]), we = At(ge, "", we, {
              background: o(he).colour
            }), ne(Pe, ` ${o(he).label ?? ""}`);
          }), Q("change", oe, (pe) => f[o(he).id] = pe.currentTarget.checked), V(Ae, Le);
        }), _(fe), V(ee, fe);
      };
      Re(ve, (ee) => {
        o(i) || ee(Se);
      });
    }
    _(k), de(() => {
      U = tt(T, 1, "split svelte-13wj123", null, U, {
        active: o(n)
      }), ce(I, "aria-expanded", !o(i)), ce(I, "title", o(i) ? "Show the histories to choose from" : "Fold the histories away"), H = tt(O, 1, "chevron svelte-13wj123", null, H, {
        open: !o(i)
      });
    }), Q("pointerdown", T, c), Q("dblclick", T, () => ti("graph", null)), Q("click", I, a), V(t, k), St();
  }
  rn([
    "pointerdown",
    "dblclick",
    "change",
    "click"
  ]);
  var H1 = re('<button type="button" class="text place svelte-61lacj" title="Go there"> </button>'), q1 = re('<span class="text svelte-61lacj"> </span>'), V1 = re('<li><span class="when svelte-61lacj"> </span> <!></li>'), Y1 = re('<ol class="svelte-61lacj"></ol>'), j1 = re('<p class="none svelte-61lacj">No messages yet.</p>'), G1 = re('<div class="messages svelte-61lacj" data-panel-body="messages"><!></div>');
  function X1(t, e) {
    _t(e, true);
    const n = ue(() => [
      ...J.messageLog
    ].reverse());
    var r = G1(), i = P(r);
    {
      var a = (u) => {
        var f = Y1();
        lt(f, 23, () => o(n), (h, v) => o(n).length - v, (h, v) => {
          var y = V1();
          let m;
          var k = P(y), E = P(k, true);
          _(k);
          var b = A(k, 2);
          {
            var M = (T) => {
              var U = H1(), S = P(U, true);
              _(U), de((I) => ne(S, I), [
                () => Fi(o(v).index)
              ]), Q("click", U, () => J.panMapTo(o(v).x, o(v).y, true)), V(T, U);
            }, L = (T) => {
              var U = q1(), S = P(U, true);
              _(U), de((I) => ne(S, I), [
                () => Fi(o(v).index)
              ]), V(T, U);
            };
            Re(b, (T) => {
              o(v).x >= 0 && o(v).y >= 0 ? T(M) : T(L, -1);
            });
          }
          _(y), de((T) => {
            m = tt(y, 1, "svelte-61lacj", null, m, {
              important: o(v).important
            }), ne(E, T);
          }, [
            () => nc(o(v).month, o(v).year)
          ]), V(h, y);
        }), _(f), V(u, f);
      }, c = (u) => {
        var f = j1();
        V(u, f);
      };
      Re(i, (u) => {
        o(n).length ? u(a) : u(c, -1);
      });
    }
    _(r), V(t, r), St();
  }
  rn([
    "click"
  ]);
  const K1 = "" + new URL("../assets/tilessm.CqZprp4v.png", import.meta.url).href;
  var J1 = re("<option> </option>"), Z1 = re('<span class="swatch svelte-6tafd5" title="Falling"></span>'), Q1 = re('<span class="swatch svelte-6tafd5" title="More of it, more of these pixels"></span> <!>', 1), ek = re('<div data-panel-body="map" class="map-panel svelte-6tafd5"><label class="choose svelte-6tafd5"><span>Overlay:</span> <button type="button" class="pie-button svelte-6tafd5" title="Choose an overlay from a pie menu" aria-label="Choose an overlay from a pie menu">\u{1F967}</button> <select class="svelte-6tafd5"><option>None</option><!></select> <!></label> <div class="map svelte-6tafd5" role="img" aria-label="The whole city; press or drag to move the map there"><canvas></canvas> <canvas class="over svelte-6tafd5"></canvas></div></div> <!>', 1);
  function tk(t, e) {
    _t(e, true);
    const n = ci({
      count: 10,
      first: 0,
      clockwise: true,
      label: "Overlay",
      note: `Point to see one on the map,
let go to keep it`
    }, [
      ...ho.slice(0, 5).map((j) => ({
        label: j.label,
        about: j.about,
        action: `overlay:${j.id}`
      })),
      {
        label: "None",
        about: "Just the city",
        action: "overlay:"
      },
      ...ho.slice(5).map((j) => ({
        label: j.label,
        about: j.about,
        action: `overlay:${j.id}`
      }))
    ]);
    let r = X(null);
    ft(() => {
      if (o(r)) return Ro();
    });
    let i = X(true), a = "";
    function c(j) {
      So(j), os(typeof (j == null ? void 0 : j.action) == "string" ? j.action.replace(/^overlay:/, "") : a);
    }
    function u(j) {
      a = or.id, j.preventDefault(), j.currentTarget.setPointerCapture(j.pointerId), R(i, true), R(r, {
        x: j.clientX,
        y: j.clientY
      }, true);
    }
    function f(j) {
      if (j.key !== "Enter" && j.key !== " ") return;
      j.preventDefault();
      const xe = j.currentTarget.getBoundingClientRect();
      a = or.id, R(i, false), R(r, {
        x: xe.left + xe.width / 2,
        y: xe.top + xe.height / 2
      }, true);
    }
    function h(j, xe) {
      R(r, null), xo(), typeof (xe == null ? void 0 : xe.action) == "string" && os(xe.action.replace(/^overlay:/, ""));
    }
    function v() {
      R(r, null), os(a), To();
    }
    const y = 3, m = 1023, k = 250, E = 100;
    let b = X(null), M = X(null), L = X(null), T = X(120), U = X(100), S = X(Ot({
      left: 0,
      top: 0,
      width: 0,
      height: 0
    }));
    const I = ue(() => Jo(or.id));
    let O = null, H = 0, W = null;
    async function me() {
      const j = new Image();
      j.crossOrigin = "anonymous", j.src = K1, await j.decode();
      const xe = document.createElement("canvas");
      xe.width = j.width, xe.height = j.height;
      const We = xe.getContext("2d");
      We.drawImage(j, 0, 0);
      const Ve = new Uint32Array(We.getImageData(0, 0, j.width, j.height).data.buffer);
      H = Math.floor(j.height / y), O = new Uint32Array(H * y * y);
      for (let ct = 0; ct < H; ct++) for (let gt = 0; gt < y; gt++) for (let Me = 0; Me < y; Me++) O[ct * 9 + gt * y + Me] = Ve[(ct * y + gt) * j.width + Me];
    }
    function ve() {
      const j = J.memory.mapU16, xe = J.memory.bounds();
      if (!j || !xe || !O || !o(M)) return;
      (xe.w !== o(T) || xe.h !== o(U)) && (R(T, xe.w, true), R(U, xe.h, true));
      const We = o(T) * y, Ve = o(U) * y;
      (!W || W.width !== We || W.height !== Ve) && (W = new ImageData(We, Ve));
      const ct = new Uint32Array(W.data.buffer);
      for (let gt = 0; gt < o(T); gt++) for (let Me = 0; Me < o(U); Me++) {
        let _e = j[gt * o(U) + Me] & m;
        _e >= H && (_e = 0);
        const rt = _e * 9, jt = Me * y * We + gt * y;
        for (let yt = 0; yt < y; yt++) for (let Gt = 0; Gt < y; Gt++) ct[jt + yt * We + Gt] = O[rt + yt * y + Gt];
      }
      (o(M).width !== We || o(M).height !== Ve) && (o(M).width = We, o(M).height = Ve, Se()), o(M).getContext("2d").putImageData(W, 0, 0);
    }
    function Se() {
      if (!o(b) || !o(M) || !o(L) || !o(M).width) return;
      const j = o(b).getBoundingClientRect(), xe = Math.min(j.width / o(M).width, j.height / o(M).height), We = o(M).width * xe, Ve = o(M).height * xe;
      R(S, {
        left: (j.width - We) / 2,
        top: (j.height - Ve) / 2,
        width: We,
        height: Ve
      }, true), R(we, xe < 1);
      const ct = window.devicePixelRatio || 1, gt = Math.max(1, Math.round(We * ct)), Me = Math.max(1, Math.round(Ve * ct));
      (o(L).width !== gt || o(L).height !== Me) && (o(L).width = gt, o(L).height = Me), ge();
    }
    let ee = null, fe = null, Ae = null, he = 2654435769;
    function Le() {
      return he ^= he << 13, he ^= he >>> 17, he ^= he << 5, (he >>> 0) / 4294967296;
    }
    function oe() {
      var _a2;
      const j = (_a2 = J.simulator) == null ? void 0 : _a2.micropolis;
      if (!o(I) || !(j == null ? void 0 : j.getDataMap)) {
        ee = null;
        return;
      }
      const xe = j.getDataMap(o(I).which);
      (xe == null ? void 0 : xe.data) && (fe = {
        data: [],
        blockSize: xe.blockSize,
        width: xe.width,
        height: xe.height
      }, ee = B0(o(I), xe));
    }
    function ge() {
      if (!o(L) || !o(L).width) return;
      const j = o(L).getContext("2d"), xe = o(L).width, We = o(L).height;
      if (j.clearRect(0, 0, xe, We), o(I) && ee && fe) {
        (!Ae || Ae.width !== xe || Ae.height !== We) && (Ae = new ImageData(xe, We));
        const jt = new Uint32Array(Ae.data.buffer);
        jt.fill(0);
        const yt = Nu(o(I).color), Gt = Nu(o(I).negative ?? o(I).color), Wt = fe.blockSize, qt = fe.height, Qe = o(T) / xe, sn = o(U) / We;
        for (let yn = 0; yn < We; yn++) {
          const Qt = Math.floor((yn + 0.5) * sn / Wt), bn = yn * xe;
          for (let Xt = 0; Xt < xe; Xt++) {
            const wn = Math.floor((Xt + 0.5) * Qe / Wt), kn = ee[wn * qt + Qt];
            kn !== 0 && Le() < Math.abs(kn) * $0 && (jt[bn + Xt] = kn > 0 ? yt : Gt);
          }
        }
        j.putImageData(Ae, 0, 0);
      }
      const Ve = J.mapView;
      if (Ve.w <= 0) return;
      const ct = xe / o(T), gt = We / o(U), Me = window.devicePixelRatio || 1, _e = (Ve.x - Ve.w / 2) * ct, rt = (Ve.y - Ve.h / 2) * gt;
      j.lineWidth = 2 * Me, j.strokeStyle = "rgba(0, 0, 0, 0.7)", j.strokeRect(_e + Me, rt + Me, Ve.w * ct, Ve.h * gt), j.lineWidth = 1.5 * Me, j.strokeStyle = "#ffffff", j.strokeRect(_e, rt, Ve.w * ct, Ve.h * gt);
    }
    ft(() => {
      J.mapView, ge();
    }), ft(() => {
      J.mapRevision, ve(), oe();
    }), ft(() => {
      or.id, oe(), ge();
    });
    let we = X(false);
    ft(() => {
      const j = J.quake;
      if (!(!j.strength || !o(b))) return Jl(o(b), j.strength, j.at);
    }), qr(() => {
      const j = new ResizeObserver(Se);
      o(b) && j.observe(o(b));
      let xe = 0, We = 0;
      return me().then(() => {
        ve(), oe(), Se(), xe = window.setInterval(() => {
          ve(), oe();
        }, k), We = window.setInterval(() => {
          o(I) && ge();
        }, E);
      }), () => {
        clearInterval(xe), clearInterval(We), j.disconnect();
      };
    });
    function Pe(j) {
      if (!o(b) || o(S).width <= 0) return null;
      const xe = o(b).getBoundingClientRect(), We = (j.clientX - xe.left - o(S).left) / o(S).width * o(T), Ve = (j.clientY - xe.top - o(S).top) / o(S).height * o(U);
      return [
        Math.max(0, Math.min(o(T), We)),
        Math.max(0, Math.min(o(U), Ve))
      ];
    }
    function pe(j) {
      j.preventDefault();
      const xe = Math.exp(-j.deltaY * (j.deltaMode === 1 ? 0.05 : 15e-4)), We = Math.max(0.8, Math.min(1.25, xe));
      Bt.dispatch(We > 1 ? "view.zoom-in" : "view.zoom-out", {
        source: "panel",
        args: {
          factor: We
        }
      });
    }
    let z = false;
    function Z(j) {
      const xe = Pe(j);
      xe && J.panMapTo(xe[0], xe[1]);
    }
    function ye(j) {
      var _a2;
      j.button === 0 && (z = true, (_a2 = o(b)) == null ? void 0 : _a2.setPointerCapture(j.pointerId), Z(j));
    }
    function ke(j) {
      z && Z(j);
    }
    function q(j) {
      var _a2;
      z = false, (_a2 = o(b)) == null ? void 0 : _a2.releasePointerCapture(j.pointerId);
    }
    var Oe = ek(), He = bt(Oe), je = P(He), K = A(P(je), 2), D = A(K, 2), te = P(D);
    te.value = te.__value = "";
    var ie = A(te);
    lt(ie, 17, () => ho, (j) => j.id, (j, xe) => {
      var We = J1(), Ve = P(We, true);
      _(We);
      var ct = {};
      de(() => {
        ne(Ve, o(xe).label), ct !== (ct = o(xe).id) && (We.value = (We.__value = o(xe).id) ?? "");
      }), V(j, We);
    }), _(D);
    var Ie;
    No(D);
    var Ce = A(D, 2);
    {
      var st = (j) => {
        var xe = Q1(), We = bt(xe);
        let Ve;
        var ct = A(We, 2);
        {
          var gt = (Me) => {
            var _e = Z1();
            let rt;
            de(() => rt = At(_e, "", rt, {
              background: o(I).negative
            })), V(Me, _e);
          };
          Re(ct, (Me) => {
            o(I).negative && Me(gt);
          });
        }
        de(() => Ve = At(We, "", Ve, {
          background: o(I).color
        })), V(j, xe);
      };
      Re(Ce, (j) => {
        o(I) && j(st);
      });
    }
    _(je);
    var G = A(je, 2);
    let ae;
    var Y = P(G);
    let qe;
    ln(Y, (j) => R(M, j), () => o(M));
    var De = A(Y, 2);
    let $e;
    ln(De, (j) => R(L, j), () => o(L)), _(G), ln(G, (j) => R(b, j), () => o(b)), _(He);
    var ot = A(He, 2);
    {
      var Ze = (j) => {
        {
          let xe = ue(() => Io && o(i));
          Co(j, {
            get pie() {
              return n;
            },
            get at() {
              return o(r);
            },
            get pressed() {
              return o(i);
            },
            get lock() {
              return o(xe);
            },
            onchoose: h,
            oncancel: v,
            onhighlight: (We, Ve) => c(Ve)
          });
        }
      };
      Re(ot, (j) => {
        o(r) && j(Ze);
      });
    }
    de(() => {
      Ie !== (Ie = or.id) && (D.value = (D.__value = or.id) ?? "", xs(D, or.id)), ae = At(G, "", ae, {
        "aspect-ratio": `${o(T) ?? ""} / ${o(U) ?? ""}`
      }), qe = tt(Y, 1, "city svelte-6tafd5", null, qe, {
        shrunk: o(we)
      }), $e = At(De, "", $e, {
        left: `${o(S).left ?? ""}px`,
        top: `${o(S).top ?? ""}px`,
        width: `${o(S).width ?? ""}px`,
        height: `${o(S).height ?? ""}px`
      });
    }), Q("pointerdown", K, u), Q("contextmenu", K, (j) => j.preventDefault()), Q("keydown", K, f), Q("change", D, (j) => os(j.currentTarget.value)), Q("pointerdown", G, ye), Q("pointermove", G, ke), Q("pointerup", G, q), Pn("pointercancel", G, q), Pn("wheel", G, pe), V(t, Oe), St();
  }
  rn([
    "pointerdown",
    "contextmenu",
    "keydown",
    "change",
    "pointermove",
    "pointerup"
  ]);
  var nk = re('<div class="sprite-smoke svelte-1mg280h"></div>'), rk = re('<div class="sprite-sheet svelte-1mg280h"></div>');
  function qf(t, e) {
    _t(e, true);
    const n = ue(() => jv(e.viewport, e.instance)), r = ue(() => Bo(e.instance.packId, e.instance.manifestId)), i = ue(() => {
      var _a2, _b2;
      return ((_a2 = o(r)) == null ? void 0 : _a2.frames.find((h) => h.index === e.instance.frame)) ?? ((_b2 = o(r)) == null ? void 0 : _b2.frames[0]);
    }), a = ue(() => e.instance.manifestId === Kl);
    var c = zn(), u = bt(c);
    {
      var f = (h) => {
        var v = zn(), y = bt(v);
        {
          var m = (E) => {
            var b = nk();
            let M;
            de(() => M = At(b, "", M, {
              left: `${o(n).bounds.x + o(n).bounds.w * 0.25}px`,
              top: `${o(n).bounds.y + o(n).bounds.h * 0.25}px`,
              width: `${o(n).bounds.w * 0.5}px`,
              height: `${o(n).bounds.h * 0.5}px`,
              "background-color": e.instance.tint ?? "#ffffff",
              opacity: e.instance.opacity ?? 0.7,
              "z-index": e.instance.zIndex ?? 50
            })), V(E, b);
          }, k = (E) => {
            var b = rk();
            let M;
            de(() => {
              var _a2, _b2;
              return M = At(b, "", M, {
                left: `${o(n).bounds.x ?? ""}px`,
                top: `${o(n).bounds.y ?? ""}px`,
                width: `${o(n).bounds.w ?? ""}px`,
                height: `${o(n).bounds.h ?? ""}px`,
                "background-image": `url(${o(r).sheetUrl ?? ""})`,
                "background-position": `-${(((_a2 = o(i)) == null ? void 0 : _a2.atlas.x) ?? 0) * (o(n).bounds.w / o(r).frameWidth)}px -${(((_b2 = o(i)) == null ? void 0 : _b2.atlas.y) ?? 0) * (o(n).bounds.h / o(r).frameHeight)}px`,
                "background-size": `${(o(r).frames.length > 0 ? (o(r).frames[o(r).frames.length - 1].atlas.x + o(r).frameWidth) * (o(n).bounds.w / o(r).frameWidth) : o(n).bounds.w) ?? ""}px ${o(n).bounds.h ?? ""}px`,
                opacity: e.instance.opacity ?? 1,
                "z-index": e.instance.zIndex ?? 10,
                transform: e.instance.heading != null ? `rotate(${e.instance.heading}rad)` : void 0,
                "transform-origin": "center center"
              });
            }), V(E, b);
          };
          Re(y, (E) => {
            o(a) ? E(m) : E(k, -1);
          });
        }
        V(h, v);
      };
      Re(u, (h) => {
        o(n) && o(r) && h(f);
      });
    }
    V(t, c), St();
  }
  var ik = re('<div class="head svelte-1qhr7s7"><button type="button" class="step svelte-1qhr7s7" title="Earlier notice">\u2039</button> <span class="count svelte-1qhr7s7"> </span> <button type="button" class="step svelte-1qhr7s7" title="Later notice">\u203A</button> <span class="when svelte-1qhr7s7"> </span></div> <p class="text svelte-1qhr7s7"> </p>', 1), sk = re('<p class="none">No notices yet. Disasters and other news show here, with a view of the place.</p>'), ok = re('<div class="sprites svelte-1qhr7s7" aria-hidden="true"></div>'), ak = re('<span class="follow svelte-1qhr7s7"> </span>'), lk = re('<div data-panel-body="notice" class="notice svelte-1qhr7s7"><!> <div><canvas aria-label="A live view of the place; press to take the map there" class="svelte-1qhr7s7"></canvas> <!> <!></div></div>');
  function ck(t, e) {
    _t(e, true);
    const n = 16, r = 0, i = {
      23: r,
      42: 9,
      20: 18,
      21: 30,
      22: 30,
      41: 30
    }, a = 24, c = ue(() => Kn.current), u = ue(() => Kn.list.length), f = ue(() => Kn.index), h = ue(() => o(c) !== null && o(c).x >= 0 && o(c).y >= 0), v = ue(() => o(c) ? a1(o(c)) : null), y = ue(() => o(v) === Oi.monster ? "the monster" : o(v) === Oi.tornado ? "the tornado" : o(v) === Oi.helicopter ? "the helicopter" : null);
    let m = X(null), k = X(null), E = null, b = a, M = X(false);
    ft(() => {
      const z = o(c) ? i[o(c).index] ?? a : a;
      R(M, z === r), o(M) || (b = z), O(), H();
    });
    let L = {
      x: 0,
      y: 0
    }, T = X(false), U = X(null);
    const S = ue(() => o(U) ? ys() : []);
    function I() {
      if (o(v) === null) return null;
      const z = ys().find((q) => q.id.startsWith(`engine-${o(v)}-`));
      if (!z) return null;
      const Z = Bo(z.packId, z.manifestId), ye = (Z == null ? void 0 : Z.frameWidth) ?? 0, ke = (Z == null ? void 0 : Z.frameHeight) ?? 0;
      return [
        (z.worldX - (z.xHot ?? 0) + ye / 2) / n,
        (z.worldY - (z.yHot ?? 0) + ke / 2) / n
      ];
    }
    function O() {
      var _a2;
      if (!E || !o(k)) return;
      const z = o(k).getBoundingClientRect();
      if (z.width <= 0 || z.height <= 0) return;
      const Z = window.devicePixelRatio || 1;
      if (o(M)) {
        const q = (_a2 = J.simulator) == null ? void 0 : _a2.micropolisengine, Oe = (q == null ? void 0 : q.WORLD_W) ?? 120, He = (q == null ? void 0 : q.WORLD_H) ?? 100;
        b = Math.min(z.width / Oe, z.height / He);
      }
      const ye = Math.round(z.width * Z), ke = Math.round(z.height * Z);
      (o(k).width !== ye || o(k).height !== ke) && (o(k).width = ye, o(k).height = ke), E.setScreenSize(z.width, z.height, Z, false), E.zoomTo(b * Z / (E.atlasTileWidth * 4)), Fr(E, false);
    }
    function H() {
      const z = J.simulator;
      if (!E || !z || !o(h) || !o(c) || !z.syncMapViews()) return;
      E.mapData = z.mapData, E.mopData = z.mopData;
      const Z = I();
      R(T, Z !== null);
      const ye = z.micropolisengine;
      L = Z ? {
        x: Z[0],
        y: Z[1]
      } : o(M) && ye ? {
        x: ye.WORLD_W / 2,
        y: ye.WORLD_H / 2
      } : {
        x: o(c).x + 0.5,
        y: o(c).y + 0.5
      }, E.panTo(L.x, L.y), E.render();
      const ke = o(k).getBoundingClientRect(), q = b / n, Oe = L.x * n, He = L.y * n;
      R(U, {
        zoom: q,
        tileWidth: 1,
        tileHeight: 1,
        worldPixelToScreen: ([je, K]) => [
          (je - Oe) * q + ke.width / 2,
          (K - He) * q + ke.height / 2
        ]
      }, true);
    }
    let W = Kn.list.length;
    ft(() => {
      const z = Kn.list;
      z.length > W && z.slice(W).some(l1) ? Kn.newest() : z.length > W && Kn.following && Kn.hold(W - 1), W = z.length;
    }), ft(() => {
      const z = J.quake;
      if (!(!z.strength || !o(m))) return Jl(o(m), z.strength, z.at);
    }), qr(() => {
      let z = 0, Z = 0, ye = false;
      const ke = new ResizeObserver(() => {
        O(), H();
      });
      o(m) && ke.observe(o(m));
      let q = false;
      async function Oe() {
        const je = J.simulator, K = je == null ? void 0 : je.micropolisengine;
        if (!o(k) || !je || !K || !je.syncMapViews()) return;
        q = true;
        const D = od(o(k), {
          prefer: [
            "canvas"
          ]
        });
        D && (await D.renderer.initialize(o(k), D.context, je.mapData, je.mopData, K.WORLD_W, K.WORLD_H, n, n, [
          {
            url: Ld,
            tileCount: 960,
            tilesPerSet: 960,
            rowsPerSet: 32
          }
        ]), !ye && (E = D.renderer, O()));
      }
      const He = (je) => {
        !E && !q && Oe(), E && je - Z > 50 && (Z = je, H()), z = requestAnimationFrame(He);
      };
      return z = requestAnimationFrame(He), () => {
        ye = true, cancelAnimationFrame(z), ke.disconnect();
      };
    });
    function me() {
      J.panMapTo(L.x, L.y, true);
    }
    function ve(z) {
      z.preventDefault(), R(M, false), b = Math.max(2, Math.min(64, b * (z.deltaY > 0 ? 0.9 : 1.1))), O(), H();
    }
    var Se = lk(), ee = P(Se);
    {
      var fe = (z) => {
        var Z = ik(), ye = bt(Z), ke = P(ye), q = A(ke, 2), Oe = P(q);
        _(q);
        var He = A(q, 2), je = A(He, 2), K = P(je, true);
        _(je), _(ye);
        var D = A(ye, 2), te = P(D, true);
        _(D), de((ie, Ie) => {
          ke.disabled = o(f) <= 0, ne(Oe, `${o(f) + 1} of ${o(u) ?? ""}`), He.disabled = o(f) >= o(u) - 1, ne(K, ie), ne(te, Ie);
        }, [
          () => nc(o(c).month, o(c).year),
          () => Fi(o(c).index)
        ]), Q("click", ke, () => Kn.previous()), Q("click", He, () => Kn.next()), V(z, Z);
      }, Ae = (z) => {
        var Z = sk();
        V(z, Z);
      };
      Re(ee, (z) => {
        o(c) ? z(fe) : z(Ae, -1);
      });
    }
    var he = A(ee, 2);
    let Le;
    var oe = P(he);
    ln(oe, (z) => R(k, z), () => o(k));
    var ge = A(oe, 2);
    {
      var we = (z) => {
        var Z = ok();
        lt(Z, 21, () => o(S), (ye) => ye.id, (ye, ke) => {
          qf(ye, {
            get instance() {
              return o(ke);
            },
            get viewport() {
              return o(U);
            }
          });
        }), _(Z), V(z, Z);
      };
      Re(ge, (z) => {
        o(U) && z(we);
      });
    }
    var Pe = A(ge, 2);
    {
      var pe = (z) => {
        var Z = ak(), ye = P(Z, true);
        _(Z), de((ke) => ne(ye, ke), [
          () => o(T) ? `Following ${o(y)}` : `${o(y)[0].toUpperCase()}${o(y).slice(1)} is gone`
        ]), V(z, Z);
      };
      Re(Pe, (z) => {
        o(y) && z(pe);
      });
    }
    _(he), ln(he, (z) => R(m, z), () => o(m)), _(Se), de(() => Le = tt(he, 1, "view svelte-1qhr7s7", null, Le, {
      hidden: !o(h)
    })), Q("pointerdown", oe, me), Pn("wheel", oe, ve), V(t, Se), St();
  }
  rn([
    "click",
    "pointerdown"
  ]);
  var uk = re("<option> </option>"), dk = re('<select class="voice svelte-gb7ov"><option> </option><!></select>');
  function fk(t, e) {
    _t(e, true);
    let n = It(e, "sample", 3, ""), r = It(e, "yours", 3, false);
    qr(Vr);
    function i(f) {
      r() ? Km(f) : jm(f), speechSynthesis.cancel();
      const h = n() || (r() ? "This is how you will sound." : "This is how the Machine Room will sound.");
      speechSynthesis.speak(r() ? Zm(h) : bs(h));
    }
    var a = zn(), c = bt(a);
    {
      var u = (f) => {
        var h = dk(), v = P(h), y = P(v);
        _(v), v.value = v.__value = "";
        var m = A(v);
        lt(m, 17, () => Pt.voices, (E) => E.voiceURI, (E, b) => {
          var M = uk(), L = P(M);
          _(M);
          var T = {};
          de(() => {
            ne(L, `${o(b).name ?? ""}${o(b).localService ? "" : " (online)"}`), T !== (T = o(b).name) && (M.value = (M.__value = o(b).name) ?? "");
          }), V(E, M);
        }), _(h);
        var k;
        No(h), de((E) => {
          ce(h, "aria-label", r() ? "Your voice" : "Voice"), ce(h, "title", r() ? "The voice that says what you type, when the machine reads aloud" : "The voice the Machine Room speaks with, on every page"), ne(y, `Default (${E ?? ""})`), k !== (k = r() ? Pt.you : Pt.name) && (h.value = (h.__value = r() ? Pt.you : Pt.name) ?? "", xs(h, r() ? Pt.you : Pt.name));
        }, [
          () => r() ? Xm() : Gm()
        ]), Q("change", h, (E) => i(E.currentTarget.value)), V(f, h);
      };
      Re(c, (f) => {
        Pt.voices.length && f(u);
      });
    }
    V(t, a), St();
  }
  rn([
    "change"
  ]);
  var hk = re('<label class="svelte-1vahjyp"> <input type="range" class="svelte-1vahjyp"/> <output class="svelte-1vahjyp"> </output></label>'), pk = re('<span class="tone svelte-1vahjyp" role="group" aria-label="Volume, speed and pitch"></span>');
  function mk(t, e) {
    _t(e, false), qr(Vr);
    const n = Object.keys(ai);
    function r() {
      const a = speechSynthesis.speaking || speechSynthesis.pending;
      a && speechSynthesis.cancel();
      const c = () => speechSynthesis.speak(bs("This is how the Machine Room will sound."));
      a ? setTimeout(c, 30) : c();
    }
    Wl();
    var i = pk();
    lt(i, 5, () => n, (a) => a, (a, c) => {
      const u = Ip(() => ai[o(c)]);
      var f = hk(), h = P(f), v = A(h);
      $t(v);
      var y = A(v, 2), m = P(y, true);
      _(y), _(f), de((k) => {
        ce(f, "title", `${o(u).label ?? ""} of every voice, ${o(u).min ?? ""} to ${o(u).max ?? ""}; ${o(u).normal ?? ""} is normal. Double-click to set it back.`), ne(h, `${o(u).label ?? ""} `), ce(v, "min", o(u).min), ce(v, "max", o(u).max), ce(v, "step", o(u).step), qn(v, Pt[o(c)]), ne(m, k);
      }, [
        () => Pt[o(c)].toFixed(2)
      ]), Q("input", v, (k) => Jc(o(c), Number(k.currentTarget.value))), Q("change", v, r), Q("dblclick", v, () => {
        Jc(o(c), o(u).normal), r();
      }), V(a, f);
    }), _(i), V(t, i), St();
  }
  rn([
    "input",
    "change",
    "dblclick"
  ]);
  var gk = re('<span class="status svelte-2nsgm5"> </span>'), vk = re(`<div class="sound-settings" data-part="sound-settings" data-panel-body="sound" role="group" aria-label="Sound and speech"><section class="group"><h3 class="group-title">Effects</h3> <div class="indent stack svelte-2nsgm5"><label class="check svelte-2nsgm5"><input type="checkbox"/> Play sound effects</label> <label title="Polite Canadian sorrow: off, a refusal is a quiet boop instead"><input type="checkbox"/> Say "Sorry" when a tool can't</label> <label><span>Volume:</span> <input type="range" min="0" max="1" step="0.05" class="svelte-2nsgm5"/></label></div></section> <section class="group"><h3 class="group-title">Speech</h3> <div class="indent stack svelte-2nsgm5"><label class="check svelte-2nsgm5"><input type="checkbox"/> Speak names of tools and pie items</label> <label><span>Disabled items:</span> <input type="range" min="0" max="1" step="0.05" title="How loud the names of items you cannot choose are" class="svelte-2nsgm5"/></label> <fieldset class="source svelte-2nsgm5"><legend class="svelte-2nsgm5">Spoken with:</legend> <label class="check indent svelte-2nsgm5"><input type="radio" name="speech-source" value="custom"/> Recordings, else the synthesizer</label> <label class="check indent svelte-2nsgm5"><input type="radio" name="speech-source" value="synth"/> The synthesizer only</label></fieldset> <div class="try indent svelte-2nsgm5"><button type="button">Try it</button> <!></div></div></section> <section class="group"><h3 class="group-title">Voice</h3> <div class="indent stack voice svelte-2nsgm5"><!> <!></div></section></div>`);
  function yk(t, e) {
    _t(e, false), Wl();
    var n = vk(), r = P(n), i = A(P(r), 2), a = P(i), c = P(a);
    $t(c), nn(), _(a);
    var u = A(a, 2);
    let f;
    var h = P(u);
    $t(h), nn(), _(u);
    var v = A(u, 2);
    let y;
    var m = A(P(v), 2);
    $t(m), _(v), _(i), _(r);
    var k = A(r, 2), E = A(P(k), 2), b = P(E), M = P(b);
    $t(M), nn(), _(b);
    var L = A(b, 2);
    let T;
    var U = A(P(L), 2);
    $t(U), _(L);
    var S = A(L, 2), I = A(P(S), 2), O = P(I);
    $t(O), nn(), _(I);
    var H = A(I, 2), W = P(H);
    $t(W), nn(), _(H), _(S);
    var me = A(S, 2), ve = P(me), Se = A(ve, 2);
    {
      var ee = (oe) => {
        var ge = gk(), we = P(ge, true);
        _(ge), de(() => ne(we, gr.last)), V(oe, ge);
      };
      Re(Se, (oe) => {
        gr.last && oe(ee);
      });
    }
    _(me), _(E), _(k);
    var fe = A(k, 2), Ae = A(P(fe), 2), he = P(Ae);
    fk(he, {
      sample: "Residential"
    });
    var Le = A(he, 2);
    mk(Le, {}), _(Ae), _(fe), _(n), de(() => {
      $n(c, Ut.effects), f = tt(u, 1, "check svelte-2nsgm5", null, f, {
        off: !Ut.effects
      }), $n(h, Ut.sorry), h.disabled = !Ut.effects, y = tt(v, 1, "slider svelte-2nsgm5", null, y, {
        off: !Ut.effects
      }), qn(m, Ut.volume), m.disabled = !Ut.effects, $n(M, Ut.speech), T = tt(L, 1, "slider svelte-2nsgm5", null, T, {
        off: !Ut.speech
      }), qn(U, Ut.disabledVolume), U.disabled = !Ut.speech, S.disabled = !Ut.speech, $n(O, Ut.speechSource === "custom"), $n(W, Ut.speechSource === "synth"), ve.disabled = !Ut.speech;
    }), Q("change", c, (oe) => Xr({
      effects: oe.currentTarget.checked
    })), Q("change", h, (oe) => Xr({
      sorry: oe.currentTarget.checked
    })), Q("input", m, (oe) => Xr({
      volume: Number(oe.currentTarget.value)
    })), Q("change", M, (oe) => Xr({
      speech: oe.currentTarget.checked
    })), Q("input", U, (oe) => Xr({
      disabledVolume: Number(oe.currentTarget.value)
    })), Q("change", O, () => Xr({
      speechSource: "custom"
    })), Q("change", W, () => Xr({
      speechSource: "synth"
    })), Q("click", ve, function(...oe) {
      dg == null ? void 0 : dg.apply(this, oe);
    }), V(t, n), St();
  }
  rn([
    "change",
    "input",
    "click"
  ]);
  var bk = re('<li class="svelte-3b2j92"><a target="_blank" rel="noopener" class="svelte-3b2j92"> </a> <span class="svelte-3b2j92"> </span></li>'), wk = re('<section class="svelte-3b2j92"><h3 class="svelte-3b2j92"> </h3> <p class="for svelte-3b2j92"> </p> <ul class="svelte-3b2j92"></ul></section>'), kk = re(`<div class="about svelte-3b2j92"><p class="lead svelte-3b2j92">Micropolis is SimCity's own simulator. Will Wright designed SimCity at Maxis in 1989; Electronic Arts released its code under the GPL in 2008,
		as Micropolis, for the One Laptop per Child project. Don Hopkins made this web edition: the engine compiled to WebAssembly, with pie menus,
		panels and speech.</p> <p class="credits svelte-3b2j92"><b>Simulation:</b> Will Wright. <b>Unix version, interface, multi-player:</b> Don Hopkins. <b>Code cleanup and documentation:</b> Albert Hofkamp. <b>Graphic and multi-player game design:</b> Tom Tjon a Loi. <b>Motherboard tiles:</b> Corey Jackson. <a target="_blank" rel="noopener" class="svelte-3b2j92">Everyone else</a>.</p> <!> <p class="support svelte-3b2j92">Micropolis is free software. <a href="https://www.patreon.com/DonHopkins" target="_blank" rel="noopener noreferrer" class="svelte-3b2j92">Support its work on Patreon</a>.</p></div>`);
  function _k(t, e) {
    _t(e, false);
    const n = "https://github.com/SimHacker/MicropolisCore", r = [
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
            href: `${n}/blob/main/skills/pie-menu-design/PRINCIPLES.md`,
            label: "Why pie menus work",
            about: "Fitts' law, direct manipulation, an interface to agency"
          },
          {
            href: `${n}/blob/main/skills/pie-menu-design/EXAMPLES.md`,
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
            href: n,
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
    Wl();
    var i = kk(), a = A(P(i), 2), c = A(P(a), 10);
    nn(), _(a);
    var u = A(a, 2);
    lt(u, 1, () => r, (f) => f.title, (f, h) => {
      var v = wk(), y = P(v), m = P(y, true);
      _(y);
      var k = A(y, 2), E = P(k, true);
      _(k);
      var b = A(k, 2);
      lt(b, 5, () => o(h).links, (M) => M.href, (M, L) => {
        var T = bk(), U = P(T), S = P(U, true);
        _(U);
        var I = A(U, 2), O = P(I, true);
        _(I), _(T), de((H) => {
          ce(U, "href", H), ne(S, o(L).label), ne(O, o(L).about);
        }, [
          () => o(L).href.startsWith("/") ? Hn(o(L).href) : o(L).href
        ]), V(M, T);
      }), _(b), _(v), de(() => {
        ne(m, o(h).title), ne(E, o(h).for);
      }), V(f, v);
    }), nn(2), _(i), de((f) => ce(c, "href", f), [
      () => Hn("/manual/credits.html")
    ]), V(t, i), St();
  }
  var Sk = re('<label class="svelte-176qx86"><input type="radio" name="zap-edges"/> <span> <small class="svelte-176qx86"> </small></span></label>'), xk = re('<div class="controls svelte-176qx86"><label class="slider svelte-176qx86"><span class="name">Flow: added at every tile, every step</span> <output class="svelte-176qx86"> </output> <button type="button" class="dice svelte-176qx86" aria-label="A random flow">\u{1F3B2}</button> <input type="range" step="1" class="svelte-176qx86"/> <span class="ends svelte-176qx86" aria-hidden="true"><span> </span><button type="button" class="svelte-176qx86">0</button><span> </span></span></label> <label class="slider svelte-176qx86"><span class="name">Tile map offset: shifts every tile number</span> <output class="svelte-176qx86"> </output> <button type="button" class="dice svelte-176qx86" aria-label="A random offset">\u{1F3B2}</button> <input type="range" min="0" step="1" class="svelte-176qx86"/></label> <label class="slider svelte-176qx86"><span class="name">Speed: steps each tick</span> <output class="svelte-176qx86"> </output> <span></span> <input type="range" min="1" step="1" class="svelte-176qx86"/></label> <fieldset class="edges svelte-176qx86"><legend>Edges</legend> <!></fieldset></div>'), Tk = re('<div><div class="head svelte-176qx86"><button type="button"> </button> <span class="about svelte-176qx86"> </span></div> <!></div>'), Ek = re('<button type="button" class="svelte-176qx86"> </button>'), Ak = re('<p class="said svelte-176qx86" role="status"> </p>'), Pk = re(`<div data-panel-body="egg"><p class="warn svelte-176qx86">Most of these change the city for good. Save it first in the City panel if you want it back.</p> <section class="group"><h3 class="group-title">Zap</h3> <!></section> <section class="group"><h3 class="group-title">Money</h3> <div class="row svelte-176qx86"><button type="button" class="fund svelte-176qx86">FUND</button> <span class="about svelte-176qx86">SimCity's own cheat, typed on its map: $10,000, and one time in four an earthquake to pay for it</span></div> <div class="gifts svelte-176qx86"></div></section> <section class="group"><h3 class="group-title">Mayhem</h3> <div class="row svelte-176qx86"><button type="button" class="svelte-176qx86">All Disasters</button> <span class="about svelte-176qx86">The monster, fire, flood, meltdown, tornado and earthquake, at once</span></div> <div class="row svelte-176qx86"><button type="button">Mega Earthquake</button> <span class="about svelte-176qx86">Rises, pounds and falls, scattering fires as it shakes; at full energy nothing solid is left. Press it again to stop it at once</span></div> <div class="quake svelte-176qx86"><label class="slider svelte-176qx86"><span class="name">Energy: how hard it shakes, and how much falls</span> <output class="svelte-176qx86"> </output> <span></span> <input type="range" min="1" max="10" step="1" class="svelte-176qx86"/></label> <label class="slider svelte-176qx86"><span class="name">Duration</span> <output class="svelte-176qx86"> </output> <span></span> <input type="range" min="3" max="30" step="1" class="svelte-176qx86"/></label></div></section> <!></div>`);
  function Mk(t, e) {
    _t(e, true);
    const n = (oe) => {
      var ge = xk(), we = P(ge), Pe = A(P(we), 2), pe = P(Pe);
      _(Pe);
      var z = A(Pe, 2);
      Jn(z, (De, $e) => Zn == null ? void 0 : Zn(De, $e), () => "A random flow");
      var Z = A(z, 2);
      $t(Z);
      var ye = A(Z, 2), ke = P(ye), q = P(ke);
      _(ke);
      var Oe = A(ke), He = A(Oe), je = P(He);
      _(He), _(ye), _(we);
      var K = A(we, 2), D = A(P(K), 2), te = P(D, true);
      _(D);
      var ie = A(D, 2);
      Jn(ie, (De, $e) => Zn == null ? void 0 : Zn(De, $e), () => "A random offset");
      var Ie = A(ie, 2);
      $t(Ie), _(K);
      var Ce = A(K, 2), st = A(P(Ce), 2), G = P(st, true);
      _(st);
      var ae = A(st, 4);
      $t(ae), _(Ce);
      var Y = A(Ce, 2), qe = A(P(Y), 2);
      lt(qe, 17, () => Es, (De) => De.id, (De, $e) => {
        var ot = Sk(), Ze = P(ot);
        $t(Ze);
        var j = A(Ze, 2), xe = P(j, true), We = A(xe), Ve = P(We, true);
        _(We), _(j), _(ot), de(() => {
          $n(Ze, o(r).edges === o($e).id), ne(xe, o($e).label), ne(Ve, o($e).about);
        }), Q("change", Ze, () => c("egg.edges", {
          edges: o($e).id
        })), V(De, ot);
      }), _(Y), _(ge), de(() => {
        ne(pe, `${o(r).flow > 0 ? "+" : ""}${o(r).flow ?? ""}`), ce(Z, "min", -Ti), ce(Z, "max", Ti), qn(Z, o(r).flow), ne(q, `\u2212${Ti}`), ne(je, `+${Ti}`), ne(te, o(r).offset), ce(Ie, "max", cs - 1), qn(Ie, o(r).offset), ne(G, o(r).steps), ce(ae, "max", Cd), qn(ae, o(r).steps);
      }), Q("click", z, f), Q("input", Z, (De) => c("egg.flow", {
        flow: Number(De.currentTarget.value)
      })), Q("click", Oe, () => c("egg.flow", {
        flow: 0
      })), Q("click", ie, h), Q("input", Ie, (De) => c("egg.offset", {
        offset: Number(De.currentTarget.value)
      })), Q("input", ae, (De) => c("egg.steps", {
        steps: Number(De.currentTarget.value)
      })), V(oe, ge);
    };
    let r = X(Ot({
      ...mt
    }));
    ft(() => xy((oe) => R(r, oe, true))), ft(() => Ty(J.simulator));
    let i = X("");
    const a = [
      "An apology.",
      "Nothing in physics can stop an earthquake halfway, and we regret any impression to the contrary. Press this button again while it shakes and the earthquake stops at once, as if nothing had happened, except for everything it broke and set on fire.",
      'We make this concession to reality for the sake of usability and accessibility. As Will Wright said of SimCity, "I just kind of optimized for game play."',
      "Any suggestion that a ruler who promises total annihilation, starts it, calls it off halfway and declares a great victory has anything to do with President Trump's war in Iran is fake news. Totally false. Very unfair. Many people are saying so. Nobody has ever stopped an earthquake better."
    ].join(`

`), c = async (oe, ge = {}) => {
      const we = await Bt.dispatch(oe, {
        source: "panel",
        args: ge
      });
      R(i, we.message ?? "", true);
    }, u = (oe) => c("egg.zap", {
      rule: oe
    }), f = () => c("egg.flow", {
      flow: Math.round((Math.random() * 2 - 1) * (Math.random() < 0.75 ? 4 : 100))
    }), h = () => c("egg.offset", {
      offset: Math.floor(Math.random() * cs)
    });
    var v = Pk(), y = A(P(v), 2), m = A(P(y), 2);
    lt(m, 17, () => Md, (oe) => oe.id, (oe, ge) => {
      const we = ue(() => o(r).melting && o(r).rule === o(ge).id);
      var Pe = Tk(), pe = P(Pe), z = P(pe), Z = P(z, true);
      _(z);
      var ye = A(z, 2), ke = P(ye, true);
      _(ye), _(pe);
      var q = A(pe, 2);
      {
        var Oe = (He) => {
          n(He);
        };
        Re(q, (He) => {
          o(we) && He(Oe);
        });
      }
      _(Pe), de(() => {
        tt(Pe, 1, mr([
          "rule",
          {
            on: o(we)
          }
        ]), "svelte-176qx86"), tt(z, 1, mr([
          "go",
          {
            stop: o(we)
          }
        ]), "svelte-176qx86"), ce(z, "aria-label", o(we) ? "Stop the zap and go back to simulating the city" : o(ge).label), ne(Z, o(we) ? "Stop" : o(ge).label), ne(ke, o(ge).about);
      }), Q("click", z, () => o(we) ? c("egg.stop") : u(o(ge).id)), V(oe, Pe);
    }), _(y);
    var k = A(y, 2), E = A(P(k), 2), b = P(E);
    nn(2), _(E);
    var M = A(E, 2);
    lt(M, 20, () => Ly, (oe) => oe, (oe, ge) => {
      var we = Ek(), Pe = P(we);
      _(we), Jn(we, (pe, z) => Zn == null ? void 0 : Zn(pe, z), () => "No strings attached"), de((pe) => ne(Pe, `+$${pe ?? ""}`), [
        () => ge.toLocaleString()
      ]), Q("click", we, () => c("egg.money", {
        amount: ge
      })), V(oe, we);
    }), _(M), _(k);
    var L = A(k, 2), T = A(P(L), 2), U = P(T);
    nn(2), _(T);
    var S = A(T, 2), I = P(S);
    nn(2), _(S);
    var O = A(S, 2), H = P(O), W = A(P(H), 2), me = P(W, true);
    _(W);
    var ve = A(W, 4);
    $t(ve), _(H);
    var Se = A(H, 2), ee = A(P(Se), 2), fe = P(ee);
    _(ee);
    var Ae = A(ee, 4);
    $t(Ae), _(Se), _(O), _(L);
    var he = A(L, 2);
    {
      var Le = (oe) => {
        var ge = Ak(), we = P(ge, true);
        _(ge), de(() => ne(we, o(i))), V(oe, ge);
      };
      Re(he, (oe) => {
        o(i) && oe(Le);
      });
    }
    _(v), de(() => {
      tt(I, 1, mr([
        "mega",
        {
          quaking: o(r).quaking
        }
      ]), "svelte-176qx86"), ce(I, "title", a), ne(me, o(r).quakeEnergy), qn(ve, o(r).quakeEnergy), ne(fe, `${o(r).quakeSeconds ?? ""} s`), qn(Ae, o(r).quakeSeconds);
    }), Q("click", b, () => c("egg.fund")), Q("click", U, () => c("egg.all-disasters")), Q("click", I, () => c(o(r).quaking ? "egg.stop-quake" : "egg.mega-quake")), Q("input", ve, (oe) => c("egg.quake-energy", {
      energy: Number(oe.currentTarget.value)
    })), Q("input", Ae, (oe) => c("egg.quake-duration", {
      seconds: Number(oe.currentTarget.value)
    })), V(t, v), St();
  }
  rn([
    "click",
    "input",
    "change"
  ]);
  const Kr = {
    map: {
      id: "map",
      title: "Map",
      about: "The whole city small, with overlays",
      body: tk
    },
    city: {
      id: "city",
      title: "City",
      about: "Save, load, download and start cities",
      body: s1
    },
    speed: {
      id: "speed",
      title: "Speed",
      about: "How fast time goes, and pause",
      body: _1
    },
    demand: {
      id: "demand",
      title: "Demand",
      about: "What the city wants built next",
      body: Nd
    },
    budget: {
      id: "budget",
      title: "Budget",
      about: "Taxes and what the city spends",
      body: pw
    },
    evaluation: {
      id: "evaluation",
      title: "Evaluation",
      about: `How the city is doing,
and what people think`,
      body: R1
    },
    graph: {
      id: "graph",
      title: "Graphs",
      about: "The city over ten or 120 years",
      body: z1
    },
    notice: {
      id: "notice",
      title: "Notice",
      about: "The latest news, with a live view of it",
      body: ck
    },
    messages: {
      id: "messages",
      title: "Messages",
      about: "Everything the city has said",
      body: X1
    },
    options: {
      id: "options",
      title: "Options",
      about: "The city options, tile set and level",
      body: b1
    },
    disasters: {
      id: "disasters",
      title: "Disasters",
      about: "Make one happen, if you dare",
      body: d1
    },
    sound: {
      id: "sound",
      title: "Sound",
      about: "Sounds, speech and the voice",
      body: yk
    },
    egg: {
      id: "egg",
      title: "Eggs",
      about: "Hidden things: zaps, money cheats, mayhem",
      body: Mk
    },
    about: {
      id: "about",
      title: "About",
      about: "Who made Micropolis, and where to read more",
      body: _k
    }
  };
  var Ck = re('<div class="release svelte-f6d2vr" role="status">Release<br/>to<br/> </div>'), Rk = re('<button type="button" class="chip svelte-f6d2vr"> </button>'), Ik = re('<div role="status"> </div>'), Lk = re(`<section><header role="button" tabindex="0" aria-haspopup="menu" title="Press for the panel's pie: up, down, top, bottom, fit, close" class="svelte-f6d2vr"><h2 class="svelte-f6d2vr"> </h2> <button type="button" class="close svelte-f6d2vr" title="Close">\xD7</button></header> <div><!></div> <div class="edge svelte-f6d2vr" role="separator" aria-orientation="horizontal" title="Drag to resize; double-click for its own height"></div></section>`), Ok = re('<aside><!> <div role="separator" aria-orientation="vertical" aria-label="Resize panels"></div> <nav aria-label="Panels" data-shake=""><span class="corner svelte-f6d2vr" aria-hidden="true"></span> <button type="button" class="pie-button svelte-f6d2vr" aria-label="Open the panel pie">\u{1F967}</button> <!></nav> <!> <div role="separator" aria-orientation="horizontal" aria-label="Make the panel buttons shorter or taller" title="Click to hide the panel buttons or bring them back; drag to make them shorter or taller"></div> <div><!> <div class="panels-space svelte-f6d2vr" aria-hidden="true">Click here for the menu of panels</div></div></aside>'), Fk = re('<div role="separator" aria-orientation="vertical" aria-label="Pull out the panels" title="Pull out the panels"></div> <!> <button type="button" class="toggle svelte-f6d2vr" data-shake=""> </button> <!> <!>', 1);
  function Nk(t, e) {
    _t(e, true);
    let n = X(null);
    ft(() => {
      kb() && vr(() => Di("budget"));
    });
    let r = X(null);
    ft(() => {
      const D = Mo.panel;
      Mo.at, D && Va().then(() => {
        var _a2;
        const te = (_a2 = o(n)) == null ? void 0 : _a2.querySelector(`[data-stack-panel="${D}"]`);
        te == null ? void 0 : te.scrollIntoView({
          block: "nearest",
          behavior: "smooth"
        }), te == null ? void 0 : te.animate([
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
        }), R(r, D, true), setTimeout(() => R(r, null), 1200);
      });
    });
    const i = "micropolis-strip-height";
    function a() {
      try {
        const D = Number(localStorage.getItem(i));
        return localStorage.getItem(i) !== null && Number.isFinite(D) && D >= 0 ? D : null;
      } catch {
        return null;
      }
    }
    let c = X(Ot(a())), u = X(null), f = X(false);
    function h(D) {
      R(c, D === null ? null : Math.max(0, Math.round(D)), true);
      try {
        o(c) === null ? localStorage.removeItem(i) : localStorage.setItem(i, String(o(c)));
      } catch {
      }
    }
    let v = X(null);
    function y(D) {
      if (D.button !== 0 || !o(u)) return;
      D.preventDefault();
      const te = D.currentTarget;
      te.setPointerCapture(D.pointerId), R(f, true);
      const ie = D.clientY, Ie = o(u).getBoundingClientRect().height, Ce = o(u).scrollHeight;
      R(v, o(c) === 0 ? "open" : "close", true);
      let st = false;
      const G = (Y) => {
        if (!st && Math.abs(Y.clientY - ie) < 4) return;
        st = true, R(v, null);
        const qe = Ie + (Y.clientY - ie);
        h(qe >= Ce ? null : qe);
      }, ae = () => {
        o(v) === "close" ? h(0) : o(v) === "open" && h(null), R(v, null), R(f, false), te.removeEventListener("pointermove", G), te.removeEventListener("pointerup", ae), te.removeEventListener("pointercancel", ae);
      };
      te.addEventListener("pointermove", G), te.addEventListener("pointerup", ae), te.addEventListener("pointercancel", ae);
    }
    const m = ue(() => o(c) !== null && o(c) < 30);
    let k = X(null);
    ft(() => (gu({
      get: () => {
        var _a2;
        return ((_a2 = o(k)) == null ? void 0 : _a2.scrollTop) ?? 0;
      },
      set: (D) => {
        var _a2;
        return (_a2 = o(k)) == null ? void 0 : _a2.scrollTo({
          top: D,
          behavior: "smooth"
        });
      }
    }), () => gu(null)));
    let E = X(null);
    function b(D) {
      var _a2;
      const te = xl(D, -1) < 0, ie = xl(D, 1) < 0, Ie = dt.entries.findIndex(($e) => $e.panel === D), Ce = ($e, ot, Ze, j) => ({
        label: $e,
        action: ot,
        about: Ze ? `${j}
${Ze}` : j,
        ...Ze ? {
          disabled: true
        } : {}
      }), st = te && `Already at the top;
move a panel above it first`, G = ie && `Already at the bottom;
move a panel below it first`, ae = T(D), Y = (_a2 = dt.entries[Ie]) == null ? void 0 : _a2.height, qe = ($e) => Y !== void 0 && Math.abs(Y - $e) <= 2, De = ci({
        count: 4,
        first: 0,
        clockwise: true,
        label: "Size",
        note: "Make this panel bigger or smaller"
      }, [
        Ce("Big", "big", qe(ae.big) && `Already big;
Small or Own size makes it shorter`, "Taller, to see more of it"),
        Ce("Own size", "fit", Y === void 0 && `Already its own height;
Big or Small changes it`, "Back to its own height"),
        Ce("Small", "small", qe(ae.small) && `Already small;
Big or Own size makes it taller`, "Shorter, to make room for others"),
        void 0
      ]);
      return ci({
        count: 8,
        first: 0,
        clockwise: true,
        label: Kr[D].title,
        note: `${Kr[D].about}
Move it, size it, or close it`
      }, [
        Ce("Up", "up", st, "Up past the panel above"),
        Ce("Close", "close", false, "Close this panel"),
        {
          label: "Size",
          about: "Big, small, or its own size",
          submenu: De
        },
        void 0,
        Ce("Down", "down", G, "Down past the panel below"),
        Ce("Bottom", "bottom", G, "To the bottom of the stack"),
        {
          label: "Panels",
          about: "Open or close any panel",
          submenu: o(Le)
        },
        Ce("Top", "top", st, "To the top of the stack")
      ]);
    }
    const M = {};
    function L(D) {
      var _a2;
      return ((_a2 = o(n)) == null ? void 0 : _a2.querySelector(`[data-stack-panel="${D}"] .body`)) ?? null;
    }
    function T(D) {
      const te = L(D), ie = dt.entries.find((Ce) => Ce.panel === D);
      te && (ie == null ? void 0 : ie.height) === void 0 && (M[D] = te.getBoundingClientRect().height);
      const Ie = M[D] ?? (ie == null ? void 0 : ie.height) ?? 200;
      return {
        own: Ie,
        big: Math.round(Math.min(zd, Ie * 1.75)),
        small: Math.round(Math.max(Wd + 20, Ie * 0.5))
      };
    }
    function U(D) {
      Va().then(() => {
        var _a2, _b2;
        return (_b2 = (_a2 = o(n)) == null ? void 0 : _a2.querySelector(`[data-stack-panel="${D}"]`)) == null ? void 0 : _b2.scrollIntoView({
          block: "nearest",
          behavior: "smooth"
        });
      });
    }
    ft(() => {
      if (o(E)) return Ro();
    });
    function S(D, te) {
      D.button !== 0 && D.button !== 2 || D.target.closest("button") || (D.preventDefault(), D.currentTarget.setPointerCapture(D.pointerId), R(E, {
        id: te,
        pie: b(te),
        at: {
          x: D.clientX,
          y: D.clientY
        },
        pressed: true
      }, true));
    }
    function I(D, te) {
      if (D.key !== "Enter" && D.key !== " " || D.target !== D.currentTarget) return;
      D.preventDefault();
      const ie = D.currentTarget.getBoundingClientRect();
      R(E, {
        id: te,
        pie: b(te),
        at: {
          x: ie.left + ie.width / 2,
          y: ie.top + ie.height / 2
        },
        pressed: false
      }, true);
    }
    function O(D, te) {
      var _a2;
      const ie = (_a2 = o(E)) == null ? void 0 : _a2.id;
      if (R(E, null), !(!ie || typeof (te == null ? void 0 : te.action) != "string")) switch (xo(), te.action) {
        case "up":
          pu(ie, -1);
          break;
        case "down":
          pu(ie, 1);
          break;
        case "top":
          mu(ie, "top");
          break;
        case "bottom":
          mu(ie, "bottom");
          break;
        case "fit":
          ti(ie, null), U(ie);
          break;
        case "big":
          ti(ie, T(ie).big), U(ie);
          break;
        case "small":
          ti(ie, T(ie).small), U(ie);
          break;
        default:
          te.action.startsWith("toggle:") && Ra(te.action.slice(7));
        case "close":
          ks(ie, false);
          break;
      }
    }
    function H() {
      R(E, null), To();
    }
    function W(D, te) {
      var _a2;
      const ie = D.currentTarget, Ie = (_a2 = ie.parentElement) == null ? void 0 : _a2.querySelector(".body");
      if (!Ie) return;
      D.preventDefault(), ie.setPointerCapture(D.pointerId);
      const Ce = D.clientY, st = Ie.getBoundingClientRect().height, G = (Y) => ti(te, st + (Y.clientY - Ce)), ae = () => {
        ie.removeEventListener("pointermove", G), ie.removeEventListener("pointerup", ae);
      };
      ie.addEventListener("pointermove", G), ie.addEventListener("pointerup", ae);
    }
    const me = 60, ve = 6;
    let Se = X(null), ee = X(false);
    function fe(D, te = false) {
      R(ee, true);
      const ie = D.currentTarget;
      ie.setPointerCapture(D.pointerId);
      const Ie = D.clientX, Ce = D.clientY, st = dt.width, G = st <= xi && !te;
      R(Se, G ? "close" : null, true);
      let ae = false;
      const Y = (De) => {
        if (!ae && Math.abs(De.clientX - Ie) < 4) return;
        ae = true;
        const $e = st + (Ie - De.clientX);
        R(Se, G ? $e > xi + ve ? null : "close" : $e < xi - me ? "close" : null, true), Xs($e);
      }, qe = () => {
        ie.removeEventListener("pointermove", Y), ie.removeEventListener("pointerup", qe), ie.removeEventListener("pointercancel", qe), o(Se) === "close" && (Xs(st), ao(false)), R(Se, null), R(ee, false), te && !ae && R(he, {
          at: {
            x: Ie,
            y: Ce
          },
          pressed: false
        }, true);
      };
      ie.addEventListener("pointermove", Y), ie.addEventListener("pointerup", qe), ie.addEventListener("pointercancel", qe);
    }
    function Ae(D) {
      const te = D.target;
      if (!(te !== D.currentTarget && !te.classList.contains("panels") && !te.closest(".panels-space"))) {
        if (D.preventDefault(), D.button === 2) {
          D.currentTarget.setPointerCapture(D.pointerId), R(he, {
            at: {
              x: D.clientX,
              y: D.clientY
            },
            pressed: true
          }, true);
          return;
        }
        D.button === 0 && fe(D, true);
      }
    }
    let he = X(null);
    const Le = ue(() => ci({
      count: dt.entries.length,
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
    }, dt.entries.map((D) => ({
      label: Kr[D.panel].title,
      action: `toggle:${D.panel}`,
      checked: D.open,
      about: `${D.open ? "Close" : "Open"} ${Kr[D.panel].title}
${Kr[D.panel].about}`
    }))));
    function oe(D, te) {
      R(he, null), xo();
      const ie = typeof (te == null ? void 0 : te.action) == "string" ? te.action.replace(/^toggle:/, "") : "";
      ie && Ra(ie);
    }
    function ge() {
      R(he, null), To();
    }
    ft(() => {
      if (o(he)) return Ro();
    });
    function we(D) {
      if (dt.shown) return;
      R(ee, true);
      const te = D.currentTarget;
      te.setPointerCapture(D.pointerId);
      const ie = D.clientX;
      Xs(xi), ao(true), R(Se, "open");
      const Ie = (st) => {
        Xs(Math.max(xi, ie - st.clientX));
      }, Ce = () => {
        te.removeEventListener("pointermove", Ie), te.removeEventListener("pointerup", Ce), te.removeEventListener("pointercancel", Ce), R(Se, null), R(ee, false);
      };
      te.addEventListener("pointermove", Ie), te.addEventListener("pointerup", Ce), te.addEventListener("pointercancel", Ce);
    }
    var Pe = Fk(), pe = bt(Pe);
    let z;
    var Z = A(pe, 2);
    {
      var ye = (D) => {
        var te = Ok();
        let ie, Ie;
        var Ce = P(te);
        {
          var st = (Me) => {
            var _e = Ck(), rt = A(P(_e), 4, true);
            _(_e), de(() => ne(rt, o(Se) === "open" ? "Open" : "Close")), V(Me, _e);
          };
          Re(Ce, (Me) => {
            o(Se) && Me(st);
          });
        }
        var G = A(Ce, 2);
        let ae;
        var Y = A(G, 2);
        let qe, De;
        var $e = A(P(Y), 2);
        Jn($e, (Me, _e) => Zn == null ? void 0 : Zn(Me, _e), () => `The panel pie: every panel around the pointer, checked when open. Flick toward one to open or close it.
\u2022 Click a panel's name here to open or close it.
\u2022 Press a panel's title bar for its own pie: move it, size it, close it.
\u2022 Drag this column's edge or empty background to make it wider; drag or click it closed for more map.
\u2022 Click the city's name, money, date or bars at the top to peek at a panel; click again to put it away.
\u2022 Right-click empty space here for this pie anywhere.`);
        var ot = A($e, 2);
        lt(ot, 17, () => dt.entries, (Me) => Me.panel, (Me, _e) => {
          var rt = Rk(), jt = P(rt, true);
          _(rt), de(() => {
            ce(rt, "aria-pressed", o(_e).open), ne(jt, Kr[o(_e).panel].title);
          }), Q("click", rt, () => Ra(o(_e).panel)), V(Me, rt);
        }), _(Y), ln(Y, (Me) => R(u, Me), () => o(u));
        var Ze = A(Y, 2);
        {
          var j = (Me) => {
            var _e = Ik();
            let rt;
            var jt = P(_e);
            _(_e), de(() => {
              rt = tt(_e, 1, "strip-release svelte-f6d2vr", null, rt, {
                opening: o(v) === "open"
              }), ne(jt, `Release to ${o(v) === "open" ? "Open" : "Close"}`);
            }), V(Me, _e);
          };
          Re(Ze, (Me) => {
            o(v) && Me(j);
          });
        }
        var xe = A(Ze, 2);
        let We;
        var Ve = A(xe, 2);
        let ct;
        var gt = P(Ve);
        lt(gt, 19, () => dt.entries, (Me) => Me.panel, (Me, _e) => {
          var rt = zn(), jt = bt(rt);
          {
            var yt = (Gt) => {
              const Wt = ue(() => Kr[o(_e).panel]);
              var qt = Lk();
              let Qe;
              var sn = P(qt), yn = P(sn), Qt = P(yn, true);
              _(yn);
              var bn = A(yn, 2);
              _(sn);
              var Xt = A(sn, 2);
              let wn, kn;
              var dr = P(Xt);
              Op(dr, () => o(Wt).body, (at, Ne) => {
                Ne(at, {});
              }), _(Xt);
              var mn = A(Xt, 2);
              _(qt), de(() => {
                Qe = tt(qt, 1, "panel svelte-f6d2vr", null, Qe, {
                  flash: o(r) === o(_e).panel
                }), ce(qt, "data-shake", o(_e).panel !== "egg" || void 0), ce(qt, "data-stack-panel", o(_e).panel), ce(qt, "aria-label", o(Wt).title), ce(sn, "aria-label", `${o(Wt).title ?? ""}: panel menu`), ne(Qt, o(Wt).title), ce(bn, "aria-label", `Close ${o(Wt).title ?? ""}`), wn = tt(Xt, 1, "body svelte-f6d2vr", null, wn, {
                  sized: o(_e).height !== void 0
                }), kn = At(Xt, "", kn, {
                  height: o(_e).height !== void 0 ? `${o(_e).height}px` : null
                }), ce(mn, "aria-label", `Resize ${o(Wt).title ?? ""}`);
              }), Q("pointerdown", sn, (at) => S(at, o(_e).panel)), Q("keydown", sn, (at) => I(at, o(_e).panel)), Q("contextmenu", sn, (at) => at.preventDefault()), Q("click", bn, () => ks(o(_e).panel, false)), Q("pointerdown", mn, (at) => W(at, o(_e).panel)), Q("dblclick", mn, () => ti(o(_e).panel, null)), V(Gt, qt);
            };
            Re(jt, (Gt) => {
              o(_e).open && Gt(yt);
            });
          }
          V(Me, rt);
        }), nn(2), _(Ve), ln(Ve, (Me) => R(k, Me), () => o(k)), _(te), ln(te, (Me) => R(n, Me), () => o(n)), de(() => {
          ie = tt(te, 1, "stack svelte-f6d2vr", null, ie, {
            closing: o(Se) === "close",
            opening: o(Se) === "open"
          }), ce(te, "aria-label", `${dt.name ?? ""} panels`), Ie = At(te, "", Ie, {
            width: `${dt.width ?? ""}px`
          }), ae = tt(G, 1, "resize svelte-f6d2vr", null, ae, {
            active: o(ee)
          }), qe = tt(Y, 1, "strip svelte-f6d2vr", null, qe, {
            hidden: o(c) === 0,
            releasing: o(v) === "close"
          }), De = At(Y, "", De, {
            height: o(c) !== null ? `${o(c)}px` : null
          }), We = tt(xe, 1, "strip-edge svelte-f6d2vr", null, We, {
            active: o(f)
          }), ct = tt(Ve, 1, "panels svelte-f6d2vr", null, ct, {
            "strip-low": o(m)
          });
        }), Q("pointerdown", te, Ae), Q("pointerdown", G, fe), Q("pointerdown", $e, (Me) => {
          Me.preventDefault(), Me.currentTarget.setPointerCapture(Me.pointerId), R(he, {
            at: {
              x: Me.clientX,
              y: Me.clientY
            },
            pressed: true
          }, true);
        }), Q("contextmenu", $e, (Me) => Me.preventDefault()), Q("keydown", $e, (Me) => {
          if (Me.key !== "Enter" && Me.key !== " ") return;
          Me.preventDefault();
          const _e = Me.currentTarget.getBoundingClientRect();
          R(he, {
            at: {
              x: _e.left + _e.width / 2,
              y: _e.top + _e.height / 2
            },
            pressed: false
          }, true);
        }), Q("pointerdown", xe, y), Pn("wheel", Ve, function(...Me) {
          ub == null ? void 0 : ub.apply(this, Me);
        }), V(D, te);
      };
      Re(Z, (D) => {
        dt.shown && D(ye);
      });
    }
    var ke = A(Z, 2), q = P(ke, true);
    _(ke);
    var Oe = A(ke, 2);
    {
      var He = (D) => {
        {
          let te = ue(() => Io && o(he).pressed);
          Co(D, {
            get pie() {
              return o(Le);
            },
            get at() {
              return o(he).at;
            },
            get pressed() {
              return o(he).pressed;
            },
            get lock() {
              return o(te);
            },
            onchoose: oe,
            oncancel: ge,
            onhighlight: (ie, Ie) => So(Ie)
          });
        }
      };
      Re(Oe, (D) => {
        o(he) && D(He);
      });
    }
    var je = A(Oe, 2);
    {
      var K = (D) => {
        {
          let te = ue(() => Io && o(E).pressed);
          Co(D, {
            get pie() {
              return o(E).pie;
            },
            get at() {
              return o(E).at;
            },
            get pressed() {
              return o(E).pressed;
            },
            get lock() {
              return o(te);
            },
            onchoose: O,
            oncancel: H,
            onhighlight: (ie, Ie) => So(Ie)
          });
        }
      };
      Re(je, (D) => {
        o(E) && D(K);
      });
    }
    de(() => {
      z = tt(pe, 1, "grip svelte-f6d2vr", null, z, {
        active: o(ee),
        open: dt.shown
      }), ce(ke, "aria-expanded", dt.shown), ce(ke, "title", dt.shown ? "Hide the panels" : "Show the panels"), ce(ke, "aria-label", dt.shown ? "Hide the panels" : "Show the panels"), ne(q, dt.shown ? "\xBB" : "\xAB");
    }), Q("pointerdown", pe, we), Q("click", ke, () => ao(!dt.shown)), V(t, Pe), St();
  }
  rn([
    "pointerdown",
    "contextmenu",
    "keydown",
    "click",
    "dblclick"
  ]);
  var Dk = re('<div class="release svelte-1dqac8y" role="status">Release<br/>to<br/> </div>'), Uk = re('<div class="tool-group-label svelte-1dqac8y"> </div>'), Bk = re('<button type="button"><span class="tool-key svelte-1dqac8y"> </span> <span class="tool-name svelte-1dqac8y"> </span> <span class="tool-price svelte-1dqac8y"> </span></button>'), $k = re("<!> <!>", 1), Wk = re('<nav aria-label="City tools" data-shake=""><!> <div role="separator" aria-orientation="vertical" aria-label="Resize the tools" title="Drag to resize; double-click for its own width"></div> <h2><button type="button" class="pie-button svelte-1dqac8y" aria-label="Open the tool pie">\u{1F967}</button> Tools</h2> <div></div> <a class="support svelte-1dqac8y" href="https://www.patreon.com/DonHopkins" target="_blank" rel="noopener noreferrer" title="Don Hopkins on Patreon: Micropolis is free software"><span aria-hidden="true">\u{1F64F}</span> Please Support<br/>Free Software <span class="heart svelte-1dqac8y" aria-hidden="true">\u2665</span></a> <div class="info svelte-1dqac8y"><a target="_blank" rel="noopener" class="svelte-1dqac8y">About</a> <a target="_blank" rel="noopener" class="svelte-1dqac8y">License</a></div></nav>'), zk = re('<div role="separator" aria-orientation="vertical" aria-label="Pull out the tools" title="Pull out the tools"></div> <button type="button" class="toggle svelte-1dqac8y" data-shake=""> </button> <!>', 1);
  function Hk(t, e) {
    _t(e, true);
    function n(O) {
      Lt.setActiveTool(O);
    }
    const r = 4, i = 6;
    let a = X(null), c = X(false), u = X(null), f = X(null), h = X(null), v = X(false), y = X(false);
    ft(() => {
      const O = o(f);
      if (!O) return;
      const H = () => {
        const me = O.offsetWidth - O.clientWidth;
        if (R(v, me <= 0 && O.scrollHeight > O.clientHeight, true), me <= 0) {
          R(h, null);
          return;
        }
        const ve = O.style.width;
        O.style.width = "max-content";
        const Se = O.getBoundingClientRect().width;
        O.style.width = ve, R(h, Math.ceil(Se + me), true);
      }, W = new ResizeObserver(H);
      return W.observe(O), H(), () => W.disconnect();
    });
    function m(O) {
      var _a2;
      R(c, true);
      const H = O.currentTarget;
      H.setPointerCapture(O.pointerId);
      const W = O.clientX, me = tn.width, ve = ((_a2 = o(u)) == null ? void 0 : _a2.getBoundingClientRect().width) ?? Nr, Se = ve <= Nr + 1;
      R(a, Se ? "close" : null, true);
      const ee = (Ae) => {
        const he = ve + (Ae.clientX - W);
        R(a, Se ? he > Nr + i ? null : "close" : he < Nr - r ? "close" : null, true), Si(he);
      }, fe = () => {
        H.removeEventListener("pointermove", ee), H.removeEventListener("pointerup", fe), H.removeEventListener("pointercancel", fe), o(a) === "close" && (Si(me), oo()), R(a, null), R(c, false);
      };
      H.addEventListener("pointermove", ee), H.addEventListener("pointerup", fe), H.addEventListener("pointercancel", fe);
    }
    function k(O) {
      const H = O.target;
      O.button !== 0 || H !== O.currentTarget && !H.classList.contains("tools") || (O.preventDefault(), m(O));
    }
    function E(O) {
      if (tn.shown) return;
      R(c, true);
      const H = O.currentTarget;
      H.setPointerCapture(O.pointerId);
      const W = O.clientX;
      Si(Nr), oo(), R(a, "open");
      const me = (Se) => {
        Si(Math.max(Nr, Se.clientX - W));
      }, ve = () => {
        H.removeEventListener("pointermove", me), H.removeEventListener("pointerup", ve), H.removeEventListener("pointercancel", ve), R(a, null), R(c, false);
      };
      H.addEventListener("pointermove", me), H.addEventListener("pointerup", ve), H.addEventListener("pointercancel", ve);
    }
    var b = zk(), M = bt(b);
    let L;
    var T = A(M, 2), U = P(T, true);
    _(T);
    var S = A(T, 2);
    {
      var I = (O) => {
        var H = Wk();
        let W, me;
        var ve = P(H);
        {
          var Se = (Z) => {
            var ye = Dk(), ke = A(P(ye), 4, true);
            _(ye), de(() => ne(ke, o(a) === "open" ? "Open" : "Close")), V(Z, ye);
          };
          Re(ve, (Z) => {
            o(a) && Z(Se);
          });
        }
        var ee = A(ve, 2);
        let fe;
        var Ae = A(ee, 2);
        let he;
        var Le = P(Ae);
        Jn(Le, (Z, ye) => Zn == null ? void 0 : Zn(Z, ye), () => `The tool pie: every tool around the pointer. Press the right button anywhere on the map, flick toward a tool, let go.
\u2022 Shift-drag (or middle-drag) moves the map.
\u2022 Hold Ctrl to draw straight.
\u2022 Wheel zooms.
\u2022 Space pauses, 1 to 9 set the speed.
\u2022 Know the pie? Drag this palette's edge closed for more map. Press ? for every key.`), nn(), _(Ae);
        var oe = A(Ae, 2);
        let ge;
        lt(oe, 21, () => Vl, (Z) => Z.id, (Z, ye) => {
          var ke = $k(), q = bt(ke);
          {
            var Oe = (je) => {
              var K = Uk(), D = P(K, true);
              _(K), de(() => ne(D, o(ye).label)), V(je, K);
            };
            Re(q, (je) => {
              o(ye).label && je(Oe);
            });
          }
          var He = A(q, 2);
          lt(He, 17, () => o(ye).tools, (je) => je.id, (je, K) => {
            var D = Bk();
            let te;
            var ie = P(D), Ie = P(ie, true);
            _(ie);
            var Ce = A(ie, 2), st = P(Ce, true);
            _(Ce);
            var G = A(Ce, 2), ae = P(G, true);
            _(G), _(D), de((Y, qe) => {
              te = tt(D, 1, "tool-item svelte-1dqac8y", null, te, {
                active: Lt.activeToolId === o(K).id
              }), D.disabled = o(K).disabled, ce(D, "title", Y), ne(Ie, o(K).shortcut ? `${o(K).shortcut}:` : ""), ne(st, o(K).label), ne(ae, qe);
            }, [
              () => o(K).disabled ? `${o(K).label}: not yet` : `${o(K).shortcut}: ${dd(o(K))}`,
              () => jl(o(K))
            ]), Q("click", D, () => n(o(K).id)), V(je, D);
          }), V(Z, ke);
        }), _(oe), ln(oe, (Z) => R(f, Z), () => o(f));
        var we = A(oe, 2), Pe = A(we, 2), pe = P(Pe), z = A(pe, 2);
        _(Pe), _(H), ln(H, (Z) => R(u, Z), () => o(u)), de((Z, ye) => {
          W = tt(H, 1, "toolbar svelte-1dqac8y", null, W, {
            closing: o(a) === "close",
            opening: o(a) === "open",
            sized: tn.width !== null
          }), me = At(H, "", me, {
            width: tn.width !== null ? `${tn.width}px` : null,
            "min-width": tn.width === null && o(h) ? `${o(h)}px` : null
          }), fe = tt(ee, 1, "resize svelte-1dqac8y", null, fe, {
            active: o(c)
          }), he = tt(Ae, 1, "title svelte-1dqac8y", null, he, {
            under: o(y)
          }), ge = tt(oe, 1, "tools svelte-1dqac8y", null, ge, {
            "overlay-bar": o(v)
          }), ce(pe, "href", Z), ce(z, "href", ye);
        }, [
          () => Hn("/about.html"),
          () => Hn("/license.html")
        ]), Q("pointerdown", H, k), Q("pointerdown", ee, m), Q("dblclick", ee, () => Si(null)), Q("pointerdown", Le, (Z) => {
          Z.preventDefault(), Z.currentTarget.setPointerCapture(Z.pointerId), hu(Z.clientX, Z.clientY);
        }), Q("contextmenu", Le, (Z) => Z.preventDefault()), Q("keydown", Le, (Z) => {
          if (Z.key !== "Enter" && Z.key !== " ") return;
          Z.preventDefault();
          const ye = Z.currentTarget.getBoundingClientRect();
          hu(ye.left + ye.width / 2, ye.top + ye.height / 2);
        }), Pn("scroll", oe, (Z) => R(y, Z.currentTarget.scrollTop > 0)), Q("click", we, function(...Z) {
          vg == null ? void 0 : vg.apply(this, Z);
        }), V(O, H);
      };
      Re(S, (O) => {
        tn.shown && O(I);
      });
    }
    de(() => {
      L = tt(M, 1, "grip svelte-1dqac8y", null, L, {
        active: o(c),
        open: tn.shown
      }), ce(T, "aria-expanded", tn.shown), ce(T, "title", tn.shown ? "Hide the tools (the tool pie has them all)" : "Show the tools"), ce(T, "aria-label", tn.shown ? "Hide the tools" : "Show the tools"), ne(U, tn.shown ? "\xAB" : "\xBB");
    }), Q("pointerdown", M, E), Q("click", T, function(...O) {
      oo == null ? void 0 : oo.apply(this, O);
    }), V(t, b), St();
  }
  rn([
    "pointerdown",
    "click",
    "dblclick",
    "contextmenu",
    "keydown"
  ]);
  var qk = re('<span class="coords svelte-zc36ri"> </span>'), Vk = re('<div data-shake="" aria-live="polite" role="status"><button type="button" class="open svelte-zc36ri" title="Show in the side panel"><span class="message-text svelte-zc36ri"> </span> <!></button></div>');
  function Yk(t, e) {
    _t(e, true);
    function n() {
      const k = J.messageIndex;
      k < 0 || (Hf({
        index: k,
        important: J.messageImportant
      }) && Kn.show(k) ? Di("notice") : Di("messages"));
    }
    const r = "Welcome to Micropolis.", i = ue(() => J.messageIndex >= 0 ? Fi(J.messageIndex) : r), a = ue(() => J.messageIndex >= 0 && J.messageX >= 0);
    var c = Vk();
    let u;
    var f = P(c), h = P(f), v = P(h, true);
    _(h);
    var y = A(h, 2);
    {
      var m = (k) => {
        var E = qk(), b = P(E);
        _(E), de(() => ne(b, `(${J.messageX ?? ""}, ${J.messageY ?? ""})`)), V(k, E);
      };
      Re(y, (k) => {
        o(a) && k(m);
      });
    }
    _(f), _(c), de(() => {
      u = tt(c, 1, "message-bar svelte-zc36ri", null, u, {
        important: J.messageImportant
      }), f.disabled = J.messageIndex < 0, ne(v, o(i));
    }), Q("click", f, n), V(t, c), St();
  }
  rn([
    "click"
  ]);
  const Bu = [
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
  ], jk = [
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
  ], $u = (t) => Bu[t - 1] ?? Bu[0], ts = (t) => jk[t - 1] ?? String(t);
  var Gk = re('<div class="zone-panel svelte-149p5rt" data-shake="" role="dialog"><div class="zone-header svelte-149p5rt"><span class="zone-title svelte-149p5rt"> </span> <span class="zone-tile svelte-149p5rt"> </span> <button type="button" class="zone-close svelte-149p5rt">Close</button></div> <dl class="zone-stats svelte-149p5rt"><div class="stat svelte-149p5rt"><dt class="svelte-149p5rt">Density</dt> <dd class="svelte-149p5rt"> </dd></div> <div class="stat svelte-149p5rt"><dt class="svelte-149p5rt">Land value</dt> <dd class="svelte-149p5rt"> </dd></div> <div class="stat svelte-149p5rt"><dt class="svelte-149p5rt">Crime</dt> <dd class="svelte-149p5rt"> </dd></div> <div class="stat svelte-149p5rt"><dt class="svelte-149p5rt">Pollution</dt> <dd class="svelte-149p5rt"> </dd></div> <div class="stat svelte-149p5rt"><dt class="svelte-149p5rt">Growth</dt> <dd class="svelte-149p5rt"> </dd></div></dl></div>');
  function Xk(t, e) {
    _t(e, true);
    const n = ue(() => J.zoneStatus);
    function r() {
      J.clearZoneStatus();
    }
    var i = zn(), a = bt(i);
    {
      var c = (u) => {
        var f = Gk(), h = P(f), v = P(h), y = P(v, true);
        _(v);
        var m = A(v, 2), k = P(m);
        _(m);
        var E = A(m, 2);
        _(h);
        var b = A(h, 2), M = P(b), L = A(P(M), 2), T = P(L, true);
        _(L), _(M);
        var U = A(M, 2), S = A(P(U), 2), I = P(S, true);
        _(S), _(U);
        var O = A(U, 2), H = A(P(O), 2), W = P(H, true);
        _(H), _(O);
        var me = A(O, 2), ve = A(P(me), 2), Se = P(ve, true);
        _(ve), _(me);
        var ee = A(me, 2), fe = A(P(ee), 2), Ae = P(fe, true);
        _(fe), _(ee), _(b), _(f), de((he, Le, oe, ge, we, Pe, pe) => {
          ce(f, "aria-label", `Zone query: ${he ?? ""}`), ne(y, Le), ne(k, `Tile ${o(n).x ?? ""}, ${o(n).y ?? ""}`), ne(T, oe), ne(I, ge), ne(W, we), ne(Se, Pe), ne(Ae, pe);
        }, [
          () => $u(o(n).tileCategory),
          () => $u(o(n).tileCategory),
          () => ts(o(n).populationDensity),
          () => ts(o(n).landValue),
          () => ts(o(n).crimeRate),
          () => ts(o(n).pollution),
          () => ts(o(n).growthRate)
        ]), Q("click", E, r), V(u, f);
      };
      Re(a, (u) => {
        o(n).visible && Lt.activeToolId === "query" && u(c);
      });
    }
    V(t, i), St();
  }
  rn([
    "click"
  ]);
  class Kk {
    constructor(e, n) {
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
      this.id = e, this.worldWidth = n.worldWidth, this.worldHeight = n.worldHeight, this.scale = n.scale ?? 2, this.width = Math.ceil(this.worldWidth / this.scale), this.height = Math.ceil(this.worldHeight / this.scale), this.flow = n.flow ?? 0.35, this.fade = n.fade ?? 0.992, this.data = new Uint8ClampedArray(this.width * this.height * 4), this.scratch = new Uint8ClampedArray(this.data.length);
    }
    worldToLayer(e, n) {
      return [
        e / this.scale,
        n / this.scale
      ];
    }
    deposit(e, n, r, i, a, c, u = 6) {
      const [f, h] = this.worldToLayer(e, n), v = Math.max(1, u / this.scale), y = v * v, m = Math.max(0, Math.floor(f - v)), k = Math.min(this.width - 1, Math.ceil(f + v)), E = Math.max(0, Math.floor(h - v)), b = Math.min(this.height - 1, Math.ceil(h + v));
      for (let M = E; M <= b; M++) for (let L = m; L <= k; L++) {
        const T = L - f, U = M - h;
        if (T * T + U * U > y) continue;
        const S = 1 - Math.sqrt(T * T + U * U) / v, I = (M * this.width + L) * 4, O = c * S;
        this.data[I] = Math.min(255, this.data[I] + r * O), this.data[I + 1] = Math.min(255, this.data[I + 1] + i * O), this.data[I + 2] = Math.min(255, this.data[I + 2] + a * O), this.data[I + 3] = Math.min(255, this.data[I + 3] + O * 255);
      }
    }
    depositHex(e, n, r, i, a) {
      const c = Jk(r);
      this.deposit(e, n, c[0], c[1], c[2], i, a);
    }
    fillFromTileGrid(e, n, r, i, a = 16, c = 16) {
      const u = Zk(e, n * r);
      for (let f = 0; f < this.height; f++) for (let h = 0; h < this.width; h++) {
        const v = (h + 0.5) * this.scale / a, y = (f + 0.5) * this.scale / c, m = Math.min(n - 1, Math.max(0, Math.floor(v))), k = Math.min(r - 1, Math.max(0, Math.floor(y))), E = e[k * n + m] ?? 0, b = u > 0 ? E / u : 0, [M, L, T, U] = i(b), S = (f * this.width + h) * 4;
        this.data[S] = M, this.data[S + 1] = L, this.data[S + 2] = T, this.data[S + 3] = U;
      }
    }
    smooth(e = 1) {
      for (let n = 0; n < e; n++) this.diffuse(1);
    }
    step() {
      this.diffuse(this.fade);
    }
    diffuse(e) {
      const { data: n, scratch: r, width: i, height: a, flow: c } = this;
      for (let u = 1; u < a - 1; u++) for (let f = 1; f < i - 1; f++) {
        const h = (u * i + f) * 4;
        for (let v = 0; v < 4; v++) {
          const y = h + v, m = (n[y - 4] + n[y + 4] + n[y - i * 4] + n[y + i * 4] + n[y]) / 5;
          r[y] = Math.min(255, m * c + n[y] * (1 - c) * e);
        }
      }
      n.set(r);
    }
    getCanvas() {
      return this.canvas || (this.canvas = document.createElement("canvas"), this.canvas.width = this.width, this.canvas.height = this.height, this.ctx = this.canvas.getContext("2d")), this.ctx && this.ctx.putImageData(this.createImageData(), 0, 0), this.canvas;
    }
    getPixelAlpha(e, n) {
      const r = Math.floor(e), i = Math.floor(n);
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
  function Jk(t) {
    const e = t.replace("#", ""), n = parseInt(e.length === 3 ? e.split("").map((r) => r + r).join("") : e, 16);
    return [
      n >> 16 & 255,
      n >> 8 & 255,
      n & 255
    ];
  }
  function Zk(t, e) {
    let n = 0;
    for (let r = 0; r < e; r++) {
      const i = t[r] ?? 0;
      i > n && (n = i);
    }
    return n;
  }
  const $i = /* @__PURE__ */ new Map();
  function Qk(t, e, n, r) {
    let i = $i.get(t);
    return i || (i = {
      layer: new Kk(t, {
        worldWidth: e,
        worldHeight: n,
        scale: 2,
        flow: (r == null ? void 0 : r.flow) ?? 0.4,
        fade: (r == null ? void 0 : r.fade) ?? 0.988
      }),
      blend: (r == null ? void 0 : r.blend) ?? "source-over",
      animate: r == null ? void 0 : r.animate
    }, $i.set(t, i)), i.layer;
  }
  function e_(t) {
    var _a2;
    return (_a2 = $i.get(t)) == null ? void 0 : _a2.layer;
  }
  function t_(t, e, n, r = "source-over") {
    const i = e.getCanvas(), a = n.screenToWorldPixel([
      0,
      0
    ]), c = n.screenToWorldPixel([
      n.screenWidth,
      n.screenHeight
    ]), u = Math.max(0, Math.min(a[0], c[0])), f = Math.max(0, Math.min(a[1], c[1])), h = Math.min(e.worldWidth, Math.max(a[0], c[0])), v = Math.min(e.worldHeight, Math.max(a[1], c[1])), y = Math.floor(u / e.scale), m = Math.floor(f / e.scale), k = Math.max(1, Math.ceil((h - u) / e.scale)), E = Math.max(1, Math.ceil((v - f) / e.scale)), [b, M] = n.worldPixelToScreen([
      u,
      f
    ]), [L, T] = n.worldPixelToScreen([
      h,
      v
    ]), U = L - b, S = T - M;
    t.save(), t.globalCompositeOperation = r, t.drawImage(i, y, m, k, E, b, M, U, S), t.restore();
  }
  function n_() {
    for (const t of $i.values()) t.animate && t.layer.step();
  }
  function r_() {
    return [
      ...$i.keys()
    ];
  }
  function i_(t) {
    var _a2;
    return ((_a2 = $i.get(t)) == null ? void 0 : _a2.blend) ?? "source-over";
  }
  var s_ = re('<canvas class="atmospheric-layer-canvas svelte-kh3ffg" aria-hidden="true"></canvas>');
  function o_(t, e) {
    _t(e, true);
    let n = X(null);
    function r() {
      if (!o(n)) return;
      const c = o(n).getContext("2d");
      if (c) {
        c.clearRect(0, 0, o(n).width, o(n).height);
        for (const u of r_()) {
          const f = e_(u);
          f && t_(c, f, e.viewport, i_(u));
        }
      }
    }
    ft(() => {
      e.viewport.panX, e.viewport.panY, e.viewport.zoom, e.viewport.screenWidth, e.viewport.screenHeight, r();
    }), ft(() => {
      o(n) && (o(n).width = e.viewport.screenWidth, o(n).height = e.viewport.screenHeight, r());
    });
    var i = {
      refresh: r
    }, a = s_();
    return ln(a, (c) => R(n, c), () => o(n)), V(t, a), St(i);
  }
  function a_(t, e) {
    if (!t) return [];
    const n = t.getActiveSprites;
    if (typeof n != "function") return [];
    let r;
    try {
      r = n.call(t);
    } catch {
      return [];
    }
    if (!(r == null ? void 0 : r.length)) return [];
    const i = [];
    for (let a = 0; a < r.length; a++) {
      const c = r[a];
      if (!c || c.frame === 0) continue;
      const u = zv(e, c.type);
      u && i.push({
        id: `engine-${c.type}-${a}`,
        source: "engine",
        manifestId: u.id,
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
  const Wu = {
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
  }, l_ = 6, c_ = 2;
  function Vf(t, e, n, r) {
    const i = [];
    let a = e;
    const c = t.toUpperCase();
    for (const u of c) {
      const f = Wu[u] ?? Wu[" "];
      for (const h of f) {
        for (const [v, y] of h) i.push({
          x: a + v * r,
          y: n + y * r
        });
        if (i.length > 0) {
          const v = i[i.length - 1];
          i.push({
            x: v.x,
            y: v.y
          });
        }
      }
      a += (l_ + c_) * r;
    }
    return i;
  }
  function Yf(t, e) {
    const n = [];
    for (let r = 0; r < t.length - 1; r++) {
      const i = t[r], a = t[r + 1], c = a.x - i.x, u = a.y - i.y, f = Math.hypot(c, u);
      if (f < 0.5) continue;
      const h = Math.atan2(u, c), v = Math.max(1, Math.ceil(f / e));
      for (let y = 0; y < v; y++) {
        const m = y / v;
        n.push({
          x: i.x + c * m,
          y: i.y + u * m,
          heading: h
        });
      }
    }
    if (t.length > 0) {
      const r = t[t.length - 1], i = n[n.length - 1];
      n.push({
        x: r.x,
        y: r.y,
        heading: (i == null ? void 0 : i.heading) ?? 0
      });
    }
    return n;
  }
  const u_ = [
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
  ], d_ = "skywriting-smoke", no = 14, f_ = 0.55, h_ = 8, p_ = 2;
  let xr = X(false), Tr = X(960), Er = X(320), Mi = X(0), yc = X("#ff6688"), $r = X(false), Bn = X(null);
  const zu = /* @__PURE__ */ new Set();
  function jf() {
    const t = J.wasmModule, e = 16;
    return {
      w: ((t == null ? void 0 : t.WORLD_W) ?? 120) * e,
      h: ((t == null ? void 0 : t.WORLD_H) ?? 100) * e
    };
  }
  function m_() {
    const { w: t, h: e } = jf();
    return Qk(d_, t, e, {
      animate: true
    });
  }
  function Hu(t, e, n) {
    m_().depositHex(t, e, n, f_, h_);
  }
  function Gf() {
    return R(xr, !o(xr)), o(xr) && R(Bn, null), o(xr);
  }
  function qu() {
    return o(xr);
  }
  function g_(t) {
    if (!o(xr) || t.target instanceof HTMLInputElement || t.target instanceof HTMLTextAreaElement) return false;
    const e = t.key;
    return e === "ArrowLeft" ? (R(Tr, o(Tr) - no), R(Mi, Math.PI, true), R($r, true), t.preventDefault(), true) : e === "ArrowRight" ? (R(Tr, o(Tr) + no), R(Mi, 0), R($r, true), t.preventDefault(), true) : e === "ArrowUp" ? (R(Er, o(Er) - no), R(Mi, -Math.PI / 2), R($r, true), t.preventDefault(), true) : e === "ArrowDown" ? (R(Er, o(Er) + no), R(Mi, Math.PI / 2), R($r, true), t.preventDefault(), true) : e === " " ? (R($r, true), t.preventDefault(), true) : e.length === 1 && /[a-zA-Z0-9!?.\- ]/.test(e) ? (y_(e), t.preventDefault(), true) : false;
  }
  function v_(t) {
    return o(xr) ? t.key === " " ? (R($r, false), true) : [
      "ArrowLeft",
      "ArrowRight",
      "ArrowUp",
      "ArrowDown"
    ].includes(t.key) ? (R($r, false), true) : false : false;
  }
  function y_(t) {
    const n = Vf(t, o(Tr), o(Er), 12), r = Yf(n, 4);
    r.length !== 0 && R(Bn, {
      text: t,
      color: o(yc),
      path: r,
      index: 0
    }, true);
  }
  function Xf(t, e = {}) {
    const { w: n, h: r } = jf(), i = e.pixelScale ?? 12, a = Vf(t, e.centerWorldX ?? n * 0.15, e.centerWorldY ?? r * 0.2, i), c = Yf(a, 4);
    c.length !== 0 && (R(Tr, c[0].x, true), R(Er, c[0].y, true), R(Bn, {
      text: t,
      color: e.color ?? o(yc),
      path: c,
      index: 0
    }, true), Kf());
  }
  function b_() {
    if (n_(), o(xr) && o($r) && Hu(o(Tr), o(Er), o(yc)), o(Bn)) {
      for (let t = 0; t < p_ && o(Bn).index < o(Bn).path.length; t++) {
        const e = o(Bn).path[o(Bn).index];
        o(Bn).index += 1, R(Tr, e.x, true), R(Er, e.y, true), R(Mi, e.heading, true), Hu(e.x, e.y, o(Bn).color);
      }
      o(Bn).index >= o(Bn).path.length && R(Bn, null);
    }
    Kf();
  }
  function Kf() {
    const t = [];
    (o(xr) || o(Bn)) && t.push({
      id: "skywriting-airplane",
      source: "plugin",
      manifestId: "airplane",
      packId: "classic",
      frame: 2,
      worldX: o(Tr),
      worldY: o(Er),
      heading: o(Mi),
      zIndex: 100
    }), Om(t);
  }
  function w_() {
    const t = J.cityPop;
    for (const e of u_) t >= e.pop && !zu.has(e.pop) && (zu.add(e.pop), Xf(e.message, {
      color: e.color
    }));
  }
  var k_ = re("<!> <!>", 1), __ = re('<div class="software-sprite-layer svelte-ulsoaj" aria-hidden="true"><!></div>');
  function S_(t, e) {
    _t(e, true);
    let n = It(e, "simulator", 3, null), r = It(e, "draw", 3, true), i = X(null);
    const a = ue(ys), c = ue(() => e.getViewport() ?? null);
    function u() {
      var _a2, _b2;
      const k = ((_a2 = n()) == null ? void 0 : _a2.micropolis) ?? null;
      k && Lm(a_(k, "classic")), w_(), b_(), (_b2 = o(i)) == null ? void 0 : _b2.refresh();
    }
    function f(k) {
      if (k.key === "`" || k.key === "F9") {
        const E = Gf();
        console.info(`Skywriting pilot: ${E ? "ON" : "OFF"} (arrows + space = smoke, type letters to paint)`), k.preventDefault();
        return;
      }
      qu() && g_(k);
    }
    function h(k) {
      qu() && v_(k);
    }
    ft(() => {
      J.cityPop, J.mapRevision, u();
    }), ft(() => {
      if (typeof requestAnimationFrame > "u") return;
      let k = 0;
      const E = () => {
        u(), k = requestAnimationFrame(E);
      };
      return k = requestAnimationFrame(E), () => cancelAnimationFrame(k);
    });
    var v = __();
    Pn("keydown", Hr, f), Pn("keyup", Hr, h);
    var y = P(v);
    {
      var m = (k) => {
        var E = k_(), b = bt(E);
        ln(o_(b, {
          get viewport() {
            return o(c);
          }
        }), (T) => R(i, T, true), () => o(i));
        var M = A(b, 2);
        {
          var L = (T) => {
            var U = zn(), S = bt(U);
            lt(S, 17, () => o(a), (I) => I.id, (I, O) => {
              qf(I, {
                get instance() {
                  return o(O);
                },
                get viewport() {
                  return o(c);
                }
              });
            }), V(T, U);
          };
          Re(M, (T) => {
            r() && T(L);
          });
        }
        V(k, E);
      };
      Re(y, (k) => {
        o(c) && k(m);
      });
    }
    _(v), V(t, v), St();
  }
  var x_ = re("<div></div>"), T_ = re('<div class="cursor-label svelte-fhhs4o"> </div>'), E_ = re('<div class="cursor-avatar svelte-fhhs4o" aria-hidden="true"></div>'), A_ = re("<!> <!> <!>", 1), P_ = re('<div class="cursor-layer-root" aria-hidden="true"></div>'), M_ = re('<div class="cursor-layer-dev svelte-fhhs4o" aria-hidden="true"></div>'), C_ = re("<!> <!>", 1);
  function R_(t, e) {
    _t(e, true);
    let n = It(e, "backend", 3, "dom"), r = It(e, "presences", 19, () => []), i = It(e, "dev", 3, false), a = It(e, "domFrameRects", 19, () => ({}));
    const c = ue(() => n() === "webgpu" || n() === "both"), u = ue(() => n() === "dom" || n() === "svg" || n() === "both");
    ft(() => {
      o(c) && e.sink && e.sink.setPresences(r());
    });
    const f = Ot(hm()), h = ue(() => r().filter((I) => {
      var _a2;
      return I.visible ? (((_a2 = I.representations.dom) == null ? void 0 : _a2.length) ?? 0) > 0 ? true : o(u) && I.anchorSpace === "world-tile" : false;
    }));
    function v(I) {
      var _a2;
      const O = I.playerId, H = [];
      return I.anchorSpace === "world-tile" && H.push(`editing-tool-cursor/${O}/inner/bounds`, `editing-tool-cursor/${O}/outer/bounds`), (I.anchorSpace === "screen" || ((_a2 = I.avatar) == null ? void 0 : _a2.attachTo) === "pointer") && H.push(`pointer-cursors/${O}/hotspot/point`), I.avatar && H.push(`player-avatars/${O}/icon/bounds`), H;
    }
    function y() {
      return [
        ...new Set(r().flatMap((I) => v(I)))
      ];
    }
    function m(I) {
      return I.representations.dom ?? [];
    }
    function k() {
      const I = {};
      for (const O of r()) O.visible && (O.anchorSpace === "world-tile" && O.tile && (I[`editing-tool-cursor/${O.playerId}`] = {
        toolId: O.toolId,
        tileX: O.tile.x,
        tileY: O.tile.y,
        tw: O.tile.w ?? 1,
        th: O.tile.h ?? 1,
        styleId: O.styleId,
        rimPolicy: O.rimPolicy ?? (O.local ? "fat" : "thin")
      }), O.anchorSpace === "world-pixel" && O.worldPx && (I[`world-strokes/${O.playerId}`] = {
        toolId: O.toolId,
        x: O.worldPx.x,
        y: O.worldPx.y,
        stroke: O.stroke
      }), O.screen && (I[`pointer-cursors/${O.playerId}`] = {
        x: O.screen.x,
        y: O.screen.y,
        visible: O.visible
      }), O.avatar && (I[`player-avatars/${O.playerId}`] = {
        spriteId: O.avatar.spriteId,
        attachTo: O.avatar.attachTo
      }));
      return I;
    }
    function E() {
      if (!o(c) || !e.stage) return;
      const I = k();
      Object.keys(I).length > 0 && e.stage.measureWrite({
        op: "write",
        schema_version: 1,
        patches: I
      }), e.stage.render();
      const O = y();
      if (O.length > 0) {
        const H = e.stage.measurePatch(O, f.frame);
        fm(f, H);
      }
    }
    function b(I) {
      return f.values[I];
    }
    ft(() => {
      r(), e.localPointer, E();
    });
    var M = C_(), L = bt(M);
    {
      var T = (I) => {
        var O = P_();
        lt(O, 21, () => o(h), (H) => H.playerId, (H, W) => {
          var me = A_(), ve = bt(me);
          {
            var Se = (we) => {
              const Pe = ue(() => a()[o(W).playerId]), pe = ue(() => b(`editing-tool-cursor/${o(W).playerId}/outer/bounds`));
              var z = zn(), Z = bt(z);
              {
                var ye = (ke) => {
                  const q = ue(() => o(Pe) ?? o(pe).bounds);
                  var Oe = x_();
                  let He;
                  de(() => {
                    He = tt(Oe, 1, "cursor-tool-frame svelte-fhhs4o", null, He, {
                      local: o(W).local
                    }), At(Oe, `left:${o(q).x ?? ""}px; top:${o(q).y ?? ""}px; width:${o(q).w ?? ""}px; height:${o(q).h ?? ""}px;`);
                  }), V(ke, Oe);
                };
                Re(Z, (ke) => {
                  var _a2;
                  (o(Pe) || ((_a2 = o(pe)) == null ? void 0 : _a2.bounds)) && ke(ye);
                });
              }
              V(we, z);
            }, ee = ue(() => m(o(W)).includes("label") || m(o(W)).length === 0 && o(W).anchorSpace === "world-tile");
            Re(ve, (we) => {
              o(ee) && we(Se);
            });
          }
          var fe = A(ve, 2);
          {
            var Ae = (we) => {
              const Pe = ue(() => b(`editing-tool-cursor/${o(W).playerId}/outer/bounds`));
              var pe = zn(), z = bt(pe);
              {
                var Z = (ye) => {
                  var ke = T_(), q = P(ke, true);
                  _(ke), de(() => {
                    At(ke, `left:${o(Pe).bounds.x ?? ""}px; top:${o(Pe).bounds.y + o(Pe).bounds.h}px;`), ne(q, o(W).toolId);
                  }), V(ye, ke);
                };
                Re(z, (ye) => {
                  var _a2;
                  ((_a2 = o(Pe)) == null ? void 0 : _a2.bounds) && ye(Z);
                });
              }
              V(we, pe);
            }, he = ue(() => m(o(W)).includes("label"));
            Re(fe, (we) => {
              o(he) && we(Ae);
            });
          }
          var Le = A(fe, 2);
          {
            var oe = (we) => {
              const Pe = ue(() => b(`player-avatars/${o(W).playerId}/icon/bounds`));
              var pe = zn(), z = bt(pe);
              {
                var Z = (ye) => {
                  var ke = E_();
                  de(() => At(ke, `left:${o(Pe).bounds.x ?? ""}px; top:${o(Pe).bounds.y ?? ""}px; width:${o(Pe).bounds.w ?? ""}px; height:${o(Pe).bounds.h ?? ""}px;`)), V(ye, ke);
                };
                Re(z, (ye) => {
                  var _a2;
                  ((_a2 = o(Pe)) == null ? void 0 : _a2.bounds) && ye(Z);
                });
              }
              V(we, pe);
            }, ge = ue(() => m(o(W)).includes("avatar") && o(W).avatar);
            Re(Le, (we) => {
              o(ge) && we(oe);
            });
          }
          V(H, me);
        }), _(O), V(I, O);
      };
      Re(L, (I) => {
        o(u) && I(T);
      });
    }
    var U = A(L, 2);
    {
      var S = (I) => {
        var O = M_();
        de(() => At(O, `left:${e.localPointer.x ?? ""}px; top:${e.localPointer.y ?? ""}px;`)), V(I, O);
      };
      Re(U, (I) => {
        i() && e.localPointer && !e.stage && I(S);
      });
    }
    V(t, M), St();
  }
  const Ul = "SNAPSHOT.yml", Bl = "programs/micropolis/city.mop", Jf = "programs/micropolis/city.yml", Vu = new TextEncoder(), Yu = new TextDecoder();
  function I_(t, e, n, r = {}, i = "micropolis") {
    const a = {
      format: "snapshot",
      version: 1,
      id: i,
      requires: {
        program: "micropolis"
      },
      cycles: n
    }, c = {
      name: e.cityName,
      ...r
    };
    return {
      cycles: n,
      files: [
        [
          Ul,
          Vu.encode(Fl(a))
        ],
        [
          Bl,
          lo(t, e)
        ],
        [
          Jf,
          Vu.encode(Fl(c))
        ]
      ]
    };
  }
  function L_(t, e, n) {
    var _a2;
    const r = (h) => {
      var _a3;
      return (_a3 = n.find(([v]) => v === h)) == null ? void 0 : _a3[1];
    }, i = r(Ul);
    if (!i) throw new Error(`a snapshot has ${Ul}`);
    const a = Li(Yu.decode(i));
    if ((a == null ? void 0 : a.format) !== "snapshot" || a.version !== 1 || ((_a2 = a.requires) == null ? void 0 : _a2.program) !== "micropolis") throw new Error("not a Micropolis snapshot");
    const c = r(Bl);
    if (!c) throw new Error(`the snapshot has no ${Bl}`);
    if (!Pl(t, e, c)) throw new Error("the engine could not load the snapshot's city");
    const u = r(Jf), f = u ? Li(Yu.decode(u)) : {};
    return f.name && e.setCityName(f.name), {
      header: a,
      sidecar: f
    };
  }
  function O_(t, e, n, r) {
    const i = {
      take() {
        const a = r.get();
        return I_(t.micropolisengine, t.micropolis, t.ticks, {
          ...a ? {
            view: a
          } : {},
          tool: r.tool(),
          speed: t.speed.id,
          paused: t.paused,
          ...F_()
        });
      },
      put(a) {
        const c = a instanceof Map ? [
          ...a
        ] : a, { header: u, sidecar: f } = L_(t.micropolisengine, t.micropolis, c);
        return t.ticks = u.cycles, f.view && r.set(f.view), f.speed && t.setSpeed(Wi(f.speed)), f.ui && zf({
          ui: f.ui
        }), t.syncMapViews(), t.render(), f;
      },
      commands: e,
      log: n,
      ticks: () => t.ticks,
      onMessage(a) {
        return J.onCityMessage((c) => a({
          ...c,
          month: c.month + 1,
          text: Fi(c.index)
        }));
      },
      stats() {
        const a = t.micropolis;
        return {
          name: String(a.cityName),
          ticks: t.ticks,
          year: Number(a.cityYear),
          month: Number(a.cityMonth) + 1,
          funds: Number(a.totalFunds),
          population: Number(a.cityPop),
          score: Number(a.cityScore),
          tax: Number(a.cityTax),
          paused: t.paused
        };
      },
      restart(a) {
        t.setPaused(true);
        const c = t.micropolis;
        c.seedRandom(a), c.loadCity(t.cityFileName), c.seedRandom(a), c.speedCycle = 0, c.simLoops = 0, t.ticks = 0, t.syncMapViews(), t.drawViews();
      },
      step(a) {
        var _a2;
        const c = t.micropolis, u = c.simPaused;
        c.simPaused = false, c.setSpeed(t.speed.engineSpeed), c.setPasses(t.speed.passes);
        for (let f = 0; f < a; f++) t.ticks % (((_a2 = t.speed) == null ? void 0 : _a2.every) ?? 1) === 0 && c.simTick(), t.ticks += 1, c.animateTiles();
        c.simPaused = u, t.syncMapViews(), t.drawViews();
      }
    };
    return globalThis.micropolisPort = i, D_(i), i;
  }
  function F_() {
    const { ui: t, messages: e } = Dl("", "snapshot");
    return {
      ui: t,
      messages: e
    };
  }
  function N_(t) {
    try {
      const { hostname: e, protocol: n } = new URL(t);
      return e === "localhost" || e === "127.0.0.1" ? true : n === "https:" && (e === "hyperties.org" || e.endsWith(".hyperties.org"));
    } catch {
      return false;
    }
  }
  let ju = false, Gu = false;
  function D_(t) {
    typeof window > "u" || ju || (ju = true, window.addEventListener("message", async (e) => {
      const n = e.data;
      if (!n || n.micropolis !== "call" || !N_(e.origin) || !e.source) return;
      const r = (i) => e.source.postMessage({
        micropolis: "reply",
        id: n.id,
        ...i
      }, e.origin);
      !Gu && e.source === window.parent && (Gu = true, t.onMessage((i) => window.parent.postMessage({
        micropolis: "event",
        kind: "message",
        message: i
      }, e.origin)));
      try {
        const i = Array.isArray(n.args) ? n.args : [];
        let a;
        if (n.method === "take") a = t.take();
        else if (n.method === "put") a = t.put(i[0]);
        else if (n.method === "ticks") a = t.ticks();
        else if (n.method === "stats") a = t.stats();
        else if (n.method === "restart") a = t.restart(Number(i[0] ?? 1));
        else if (n.method === "step") a = t.step(Number(i[0] ?? 1));
        else if (n.method === "dispatch") a = await t.commands.dispatch(String(i[0]), {
          source: "panel",
          ...i[1] ?? {}
        });
        else throw new Error(`no such call: ${n.method}`);
        r({
          ok: true,
          result: structuredClone(a)
        });
      } catch (i) {
        r({
          ok: false,
          error: i instanceof Error ? i.message : String(i)
        });
      }
    }), window.parent !== window && window.parent.postMessage({
      micropolis: "ready"
    }, "*"));
  }
  var U_ = re('<div class="view-container svelte-1cyu9st" role="application" aria-label="Micropolis"><!> <div class="play-main svelte-1cyu9st"><div class="map-stack svelte-1cyu9st"><!> <!> <!> <!> <!> <!> <!></div> <!></div> <!> <!> <!></div>');
  Q_ = function(t, e) {
    _t(e, true);
    let n = null, r = X(null), i = null, a = X(false);
    const c = sw();
    let u = X(null), f = X(false);
    ft(() => {
      const q = () => R(f, !!document.pointerLockElement);
      return document.addEventListener("pointerlockchange", q), () => document.removeEventListener("pointerlockchange", q);
    });
    const h = ue(() => {
      var _a2;
      return Wr.open > 0 && (((_a2 = o(r)) == null ? void 0 : _a2.drawsPointer()) ?? false);
    });
    ft(() => {
      if (o(u)) return Ro();
    }), ft(() => {
      var _a2;
      (_a2 = o(r)) == null ? void 0 : _a2.liftPointer(o(h)), document.body.classList.toggle("pointer-lifted", o(h));
    });
    function v(q, Oe) {
      R(u, {
        x: q,
        y: Oe
      }, true);
    }
    fu(v);
    function y(q, Oe) {
      xo(), typeof (Oe == null ? void 0 : Oe.action) == "string" && Lt.setActiveTool(Oe.action), R(u, null);
    }
    function m() {
      To(), R(u, null);
    }
    function k(q) {
      const Oe = q.target;
      if (!Oe || Oe.tagName === "CANVAS" || Oe.isContentEditable || Oe.tagName === "TEXTAREA" || Oe.tagName === "SELECT") return true;
      if (Oe.tagName === "INPUT") {
        const He = Oe.type;
        if (![
          "range",
          "checkbox",
          "radio",
          "button",
          "submit",
          "reset"
        ].includes(He) || He === "range" && /^(Arrow|Page|Home|End)/.test(q.key)) return true;
      }
      return !!((q.key === " " || q.key === "Enter") && Oe.closest('input, button, [role="button"], a'));
    }
    function E(q) {
      var _a2;
      q.defaultPrevented || k(q) || !Ya() || ((_a2 = o(r)) == null ? void 0 : _a2.onkeydown(q));
    }
    function b(q) {
      var _a2, _b2;
      ((_a2 = q.target) == null ? void 0 : _a2.tagName) === "CANVAS" || !Ya() || ((_b2 = o(r)) == null ? void 0 : _b2.onkeyup(q));
    }
    ft(() => Uy((q) => {
      J.shakeFor(q), q <= 0 && wg();
    })), ft(() => Dy(bg)), ft(() => J.onCityReplaced(() => Cy(J.simulator)));
    let M = X(null);
    ft(() => {
      const q = J.quake;
      if (!(!q.strength || !o(M))) return Sy(o(M), q.strength, q.at);
    });
    function L(q) {
      var _a2;
      ((_a2 = q.target) == null ? void 0 : _a2.closest('input:not([type=range]):not([type=checkbox]):not([type=radio]), textarea, [contenteditable="true"]')) || q.preventDefault();
    }
    function T() {
      var _a2;
      return ((_a2 = o(r)) == null ? void 0 : _a2.getMapViewport()) ?? null;
    }
    const U = "local", S = ue(() => {
      Lt.toolRevision, Lt.hoverRevision;
      const q = Lt.hoverTile, Oe = Lt.activeToolId;
      if (!q) return [];
      const He = _o(q[0], q[1], Oe);
      return [
        {
          playerId: U,
          local: true,
          toolId: Oe,
          anchorSpace: "world-tile",
          visible: true,
          tile: He,
          rimPolicy: "fat",
          representations: {
            dom: []
          }
        }
      ];
    }), I = ue(() => {
      var _a2, _b2;
      J.mapCameraRevision, Lt.toolRevision, Lt.hoverRevision;
      const q = Lt.hoverTile, Oe = Lt.activeToolId, He = (_b2 = (_a2 = o(r)) == null ? void 0 : _a2.getMapViewport) == null ? void 0 : _b2.call(_a2);
      if (!q || !He || He.screenWidth <= 0 || He.screenHeight <= 0) return {};
      const je = _o(q[0], q[1], Oe), K = zm(He, je.x, je.y, je.w, je.h);
      return K.w <= 0 || K.h <= 0 ? {} : {
        [U]: K
      };
    });
    let O = null, H = null;
    qr(async () => {
      var _a2;
      if (console.log("MicropolisView: onMount: initializing micropolisengine..."), O = hg(), H = wb(), i = () => {
        var _a3, _b2;
        (_b2 = (_a3 = o(r)) == null ? void 0 : _a3.render) == null ? void 0 : _b2.call(_a3);
      }, n = await Jp(J.engineCallback, i), J.attach(n), n.setPaused(true), n.syncMapViews(), await o(r).initialize(n), R(a, ((_a2 = o(r)) == null ? void 0 : _a2.drawsOverlays()) ?? false, true), O_(n, Bt, ly, {
        get: () => {
          var _a3;
          return ((_a3 = o(r)) == null ? void 0 : _a3.getView()) ?? null;
        },
        set: (q) => {
          var _a3;
          return (_a3 = o(r)) == null ? void 0 : _a3.setView(q);
        },
        tool: () => Lt.activeToolId
      }), n.setPaused(false), console.log("MicropolisView: onMount:", "micropolisSimulator:", n), typeof window < "u") {
        const q = window;
        q.micropolisSkywrite = Xf, q.micropolisSkyPilot = Gf;
      }
    }), $l(() => {
      console.log("MicropolisView: onDestroy"), O == null ? void 0 : O(), H == null ? void 0 : H(), J.registerMapPan(null), J.registerMapCamera(null), fu(null), J.registerEarthquake(null), J.detach(), Zp(i || void 0);
    });
    var W = U_();
    Pn("keydown", Hr, E), Pn("keyup", Hr, b);
    var me = P(W);
    Hk(me, {});
    var ve = A(me, 2), Se = P(ve), ee = P(Se);
    ln(Jy(ee, {
      onpie: v
    }), (q) => R(r, q, true), () => o(r));
    var fe = A(ee, 2);
    {
      let q = ue(() => !o(a));
      S_(fe, {
        getViewport: T,
        get simulator() {
          return n;
        },
        get draw() {
          return o(q);
        }
      });
    }
    var Ae = A(fe, 2);
    {
      var he = (q) => {
        R_(q, {
          backend: "dom",
          get presences() {
            return o(S);
          },
          get domFrameRects() {
            return o(I);
          }
        });
      };
      Re(Ae, (q) => {
        o(a) || q(he);
      });
    }
    var Le = A(Ae, 2);
    Tb(Le, {});
    var oe = A(Le, 2);
    Xk(oe, {});
    var ge = A(oe, 2);
    Cb(ge, {});
    var we = A(ge, 2);
    {
      var Pe = (q) => {
        Co(q, {
          get pie() {
            return c;
          },
          get at() {
            return o(u);
          },
          pressed: true,
          get lock() {
            return Io;
          },
          onchoose: y,
          oncancel: m,
          onhighlight: (Oe, He) => So(He)
        });
      };
      Re(we, (q) => {
        o(u) && q(Pe);
      });
    }
    _(Se);
    var pe = A(Se, 2);
    Yk(pe, {}), _(ve);
    var z = A(ve, 2);
    Nk(z, {});
    var Z = A(z, 2);
    aw(Z, {});
    var ye = A(Z, 2);
    {
      var ke = (q) => {
        {
          let Oe = ue(() => ({
            x: Wr.x,
            y: Wr.y
          }));
          iw(q, {
            get rows() {
              return da.rows;
            },
            get hotX() {
              return da.hotX;
            },
            get hotY() {
              return da.hotY;
            },
            get at() {
              return o(Oe);
            }
          });
        }
      };
      Re(ye, (q) => {
        o(h) && !o(f) && q(ke);
      });
    }
    _(W), ln(W, (q) => R(M, q), () => o(M)), Pn("dragstart", W, (q) => q.preventDefault()), Q("contextmenu", W, L), V(t, W), St();
  };
  rn([
    "contextmenu"
  ]);
})();
export {
  Q_ as M,
  __tla
};
