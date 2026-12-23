const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./CDYpnzuA.js","./CA9PJL_Y.js"])))=>i.map(i=>d[i]);
var __defProp = Object.defineProperty;
var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
var __publicField = (obj, key, value) => __defNormalProp(obj, typeof key !== "symbol" ? key + "" : key, value);
import { d as pp, a as V, f as ne, c as Wn, e as lr } from "./BAyo8LJ7.js";
import { o as Hr, a as Ol } from "./Dc8Kb7To.js";
import { q as Wu, v as gr, u as zu, G as mp, aX as gp, h as ps, aP as vp, aY as yp, aZ as bp, a_ as wp, a$ as Hu, Q as Ur, Y as Ic, b0 as kp, r as S, b as _p, m as Sp, aw as za, a8 as X, ae as Ot, w as o, a9 as R, b1 as Dt, p as St, B as pt, t as de, a as xt, c as M, s as P, x as ce, aL as vn, b2 as zr, f as yt, b3 as la, y as xp, ak as Tp } from "./CA9PJL_Y.js";
import { d as tn, a as J, e as Pn, s as te } from "./D2oPMndJ.js";
import { i as Re } from "./CXdrlzJn.js";
import { b as on } from "./Tlk7i9BK.js";
import { _ as Ep, p as It, c as Ap } from "./BjLvNcFg.js";
import { t as Pp, s as tt, c as pr } from "./DxIA99IJ.js";
import { d as Mp, r as Cp, c as Rp, C as Lc, a as Ip, t as Ws, p as Lp, D as Op, b as Fp, P as ca } from "./D2cnA4pD.js";
import { s as pe, r as $t, a as Hn, b as Un } from "./C7jpQuc8.js";
import { e as lt, i as to } from "./CDYpnzuA.js";
import { i as qu } from "./BSApA5TW.js";
let V_;
let __tla = (async () => {
  function Kn(t, e, n) {
    Wu(() => {
      var r = gr(() => e(t, n == null ? void 0 : n()) || {});
      if (n && (r == null ? void 0 : r.update)) {
        var i = false, a = {};
        zu(() => {
          var c = n();
          mp(c), i && gp(a, c) && (a = c, r.update(c));
        }), i = true;
      }
      if (r == null ? void 0 : r.destroy) return () => r.destroy();
    });
  }
  function ua(t, e = {}, n, r) {
    for (var i in n) {
      var a = n[i];
      e[i] !== a && (n[i] == null ? t.style.removeProperty(i) : t.style.setProperty(i, a, r));
    }
  }
  function At(t, e, n, r) {
    var i = t.__style;
    if (ps || i !== e) {
      var a = Pp(e, r);
      (!ps || a !== t.getAttribute("style")) && (a == null ? t.removeAttribute("style") : t.style.cssText = a), t.__style = e;
    } else r && (Array.isArray(r) ? (ua(t, n == null ? void 0 : n[0], r[0]), ua(t, n == null ? void 0 : n[1], r[1], "important")) : ua(t, n, r));
    return r;
  }
  function _s(t, e, n = false) {
    if (t.multiple) {
      if (e == null) return;
      if (!yp(e)) return bp();
      for (var r of t.options) r.selected = e.includes(ss(r));
      return;
    }
    for (r of t.options) {
      var i = ss(r);
      if (wp(i, e)) {
        r.selected = true;
        return;
      }
    }
    (!n || e !== void 0) && (t.selectedIndex = -1);
  }
  function Oo(t) {
    var e = new MutationObserver(() => {
      _s(t, t.__value);
    });
    e.observe(t, {
      childList: true,
      subtree: true,
      attributes: true,
      attributeFilter: [
        "value"
      ]
    }), vp(() => {
      e.disconnect();
    });
  }
  function Dp(t, e, n = e) {
    var r = /* @__PURE__ */ new WeakSet(), i = true;
    Hu(t, "change", (a) => {
      var c = a ? "[selected]" : ":checked", u;
      if (t.multiple) u = [].map.call(t.querySelectorAll(c), ss);
      else {
        var h = t.querySelector(c) ?? t.querySelector("option:not([disabled])");
        u = h && ss(h);
      }
      n(u), t.__value = u, Ur !== null && r.add(Ur);
    }), Wu(() => {
      var a = e();
      if (t === document.activeElement) {
        var c = Ur;
        if (r.has(c)) return;
      }
      if (_s(t, a, i), i && a === void 0) {
        var u = t.querySelector(":checked");
        u !== null && (a = ss(u), n(a));
      }
      t.__value = a, i = false;
    }), Oo(t);
  }
  function ss(t) {
    return "__value" in t ? t.__value : t.value;
  }
  let da = null;
  function Np() {
    var _a2, _b2;
    if (da === null) {
      var t = Sp("select");
      t.innerHTML = pp("<option><span>t</span></option>"), da = ((_b2 = (_a2 = t.firstChild) == null ? void 0 : _a2.firstChild) == null ? void 0 : _b2.nodeType) === 1;
    }
    return da;
  }
  function Up(t, e) {
    var n = ps;
    Np() || (Ic(false), t.textContent = "", t.append(kp("")));
    try {
      e();
    } finally {
      n && (ps ? S(t) : (Ic(true), _p(t)));
    }
  }
  function Bp(t, e, n = e) {
    var r = /* @__PURE__ */ new WeakSet();
    Hu(t, "input", async (i) => {
      var a = i ? t.defaultValue : t.value;
      if (a = fa(t) ? ha(a) : a, n(a), Ur !== null && r.add(Ur), await za(), a !== (a = e())) {
        var c = t.selectionStart, u = t.selectionEnd, h = t.value.length;
        if (t.value = a ?? "", u !== null) {
          var f = t.value.length;
          c === u && u === h && f > h ? (t.selectionStart = f, t.selectionEnd = f) : (t.selectionStart = c, t.selectionEnd = Math.min(u, f));
        }
      }
    }), (ps && t.defaultValue !== t.value || gr(e) == null && t.value) && (n(fa(t) ? ha(t.value) : t.value), Ur !== null && r.add(Ur)), zu(() => {
      var i = e();
      if (t === document.activeElement) {
        var a = Ur;
        if (r.has(a)) return;
      }
      fa(t) && i === ha(t.value) || t.type === "date" && !i && !t.value || i !== t.value && (t.value = i ?? "");
    });
  }
  function fa(t) {
    var e = t.type;
    return e === "number" || e === "range";
  }
  function ha(t) {
    return t === "" ? null : +t;
  }
  const ar = [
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
  ], Fo = "normal";
  function Bi(t) {
    return ar.find((e) => e.id === t) ?? ar.find((e) => e.id === Fo);
  }
  function Vu(t) {
    const e = t.engineSpeed === 3 ? 1 : t.engineSpeed === 2 ? 0.3333333333333333 : 0.2;
    return t.ticksPerSecond * t.passes * e / (t.every ?? 1);
  }
  async function $p(t = {}) {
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
        var _ = w.includes("Safari/") && !w.includes("Chrome/") && w.match(/Version\/(\d+\.?\d*\.?\d*)/) ? s(w.match(/Version\/(\d+\.?\d*\.?\d*)/)[1]) : d;
        if (_ < 15e4) throw new Error(`This emscripten-generated code requires Safari v${l(15e4)} (detected v${_})`);
        var C = w.match(/Firefox\/(\d+(?:\.\d+)?)/) ? parseFloat(w.match(/Firefox\/(\d+(?:\.\d+)?)/)[1]) : d;
        if (C < 79) throw new Error(`This emscripten-generated code requires Firefox v79 (detected v${C})`);
        var D = w.match(/Chrome\/(\d+(?:\.\d+)?)/) ? parseFloat(w.match(/Chrome\/(\d+(?:\.\d+)?)/)[1]) : d;
        if (D < 85) throw new Error(`This emscripten-generated code requires Chrome v85 (detected v${D})`);
      }
    })();
    var n = t, r = !!globalThis.window, i = !!globalThis.WorkerGlobalScope, a = ((_b2 = (_a2 = globalThis.process) == null ? void 0 : _a2.versions) == null ? void 0 : _b2.node) && ((_c2 = globalThis.process) == null ? void 0 : _c2.type) != "renderer", c = !r && !a && !i;
    if (a) {
      const { createRequire: s } = await Ep(async () => {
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
        var _ = "build/micropolisengine.data", C = "micropolisengine.data", D = n.locateFile ? n.locateFile(C, "") : C, B = w.remote_package_size;
        async function le(Ee, Ge) {
          if (d) {
            var ht = u("fs").readFileSync(Ee);
            return new Uint8Array(ht).buffer;
          }
          n.dataFileDownloads || (n.dataFileDownloads = {});
          try {
            var Rt = await fetch(Ee);
          } catch (rr) {
            throw new Error(`Network Error: ${Ee}`, {
              e: rr
            });
          }
          if (!Rt.ok) throw new Error(`${Rt.status}: ${Rt.url}`);
          const _t = [], Ft = Rt.headers, Yt = Number(Ft.get("Content-Length") || Ge);
          let gn = 0;
          n.setStatus && n.setStatus("Downloading data...");
          const On = Rt.body.getReader();
          for (; ; ) {
            var { done: Kt, value: pi } = await On.read();
            if (Kt) break;
            _t.push(pi), gn += pi.length, n.dataFileDownloads[Ee] = {
              loaded: gn,
              total: Yt
            };
            let rr = 0, $s = 0;
            for (const Rc of Object.values(n.dataFileDownloads)) rr += Rc.loaded, $s += Rc.total;
            n.setStatus && n.setStatus(`Downloading data... (${rr}/${$s})`);
          }
          const ji = new Uint8Array(_t.map((rr) => rr.length).reduce((rr, $s) => rr + $s, 0));
          let Cc = 0;
          for (const rr of _t) ji.set(rr, Cc), Cc += rr.length;
          return ji.buffer;
        }
        var Te, Be = n.getPreloadedPackage && n.getPreloadedPackage(D, B);
        Be || (Te = le(D, B));
        async function Ue(Ee) {
          function Ge(Ft, Yt) {
            if (!Ft) throw new Error(Yt);
          }
          Ee.FS_createPath("/", "cities", true, true);
          for (var ht of w.files) {
            var Rt = ht.filename;
            Ee.addRunDependency(`fp ${Rt}`);
          }
          async function _t(Ft) {
            Ge(Ft, "Loading data file failed."), Ge(Ft.constructor.name === ArrayBuffer.name, "bad input to processPackageData " + Ft.constructor.name);
            var Yt = new Uint8Array(Ft);
            for (var gn of w.files) {
              var On = gn.filename, Kt = Yt.subarray(gn.start, gn.end);
              Ee.FS_createDataFile(On, null, Kt, true, true, true), Ee.removeRunDependency(`fp ${On}`);
            }
            Ee.removeRunDependency("datafile_build/micropolisengine.data");
          }
          Ee.addRunDependency("datafile_build/micropolisengine.data"), Ee.preloadResults || (Ee.preloadResults = {}), Ee.preloadResults[_] = {
            fromCache: false
          }, Be || (Be = await Te), _t(Be);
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
    var h = n.preRun.slice();
    if (!n.preRun) throw "Module.preRun should exist because file support used it; did a pre-js delete it?";
    h.forEach((s) => {
      if (n.preRun.indexOf(s) < 0) throw "All preRun tasks that exist before user pre-js code should remain after; did you replace Module or modify Module.preRun?";
    });
    var f = (s, l) => {
      throw l;
    }, v = import.meta.url, y = "";
    function m(s) {
      return n.locateFile ? n.locateFile(s, y) : y + s;
    }
    var k, x;
    if (a) {
      if (!(((_e2 = (_d2 = globalThis.process) == null ? void 0 : _d2.versions) == null ? void 0 : _e2.node) && ((_f2 = globalThis.process) == null ? void 0 : _f2.type) != "renderer")) throw new Error("not compiled for this environment (did you build to HTML and try to run it not on the web, or set ENVIRONMENT to something - like node - and run it someplace else - like on the web?)");
      var b = u("node:fs");
      v.startsWith("file:") && (y = u("node:path").dirname(u("node:url").fileURLToPath(v)) + "/"), x = (l) => {
        l = I(l) ? new URL(l) : l;
        var d = b.readFileSync(l);
        return T(Buffer.isBuffer(d)), d;
      }, k = async (l, d = true) => {
        l = I(l) ? new URL(l) : l;
        var p = b.readFileSync(l, d ? void 0 : "utf8");
        return T(d ? Buffer.isBuffer(p) : typeof p == "string"), p;
      }, process.argv.length > 1 && process.argv[1].replace(/\\/g, "/"), process.argv.slice(2), f = (l, d) => {
        throw process.exitCode = l, d;
      };
    } else if (!c) if (r || i) {
      try {
        y = new URL(".", v).href;
      } catch {
      }
      if (!(globalThis.window || globalThis.WorkerGlobalScope)) throw new Error("not compiled for this environment (did you build to HTML and try to run it not on the web, or set ENVIRONMENT to something - like node - and run it someplace else - like on the web?)");
      i && (x = (s) => {
        var l = new XMLHttpRequest();
        return l.open("GET", s, false), l.responseType = "arraybuffer", l.send(null), new Uint8Array(l.response);
      }), k = async (s) => {
        T(!I(s), "readAsync does not work with file:// URLs");
        var l = await fetch(s, {
          credentials: "same-origin"
        });
        if (l.ok) return l.arrayBuffer();
        throw new Error(l.status + " : " + l.url);
      };
    } else throw new Error("environment detection error");
    var A = console.log.bind(console), L = console.error.bind(console);
    T(!c, "shell environment detected but not enabled at build time.  Add `shell` to `-sENVIRONMENT` to enable.");
    var E;
    globalThis.WebAssembly || L("no native wasm support detected");
    var N = false;
    function T(s, l) {
      s || se("Assertion failed" + (l ? ": " + l : ""));
    }
    var I = (s) => s.startsWith("file://");
    function O() {
      var s = sa();
      T((s & 3) == 0), s == 0 && (s += 4), Y[s >> 2] = 34821223, Y[s + 4 >> 2] = 2310721022, Y[0] = 1668509029;
    }
    function H() {
      if (!N) {
        var s = sa();
        s == 0 && (s += 4);
        var l = Y[s >> 2], d = Y[s + 4 >> 2];
        (l != 34821223 || d != 2310721022) && se(`Stack overflow! Stack cookie has been overwritten at ${Ve(s)}, expected hex dwords 0x89BACDFE and 0x2135467, but received ${Ve(d)} ${Ve(l)}`), Y[0] != 1668509029 && se("Runtime error: The application has corrupted its heap memory area (address zero)!");
      }
    }
    (() => {
      var s = new Int16Array(1), l = new Int8Array(s.buffer);
      s[0] = 25459, (l[0] !== 115 || l[1] !== 99) && se("Runtime error: expected the system to be little-endian! (Run with -sSUPPORT_BIG_ENDIAN to bypass)");
    })();
    function W(s) {
      Object.getOwnPropertyDescriptor(n, s) || Object.defineProperty(n, s, {
        configurable: true,
        set() {
          se(`Attempt to set \`Module.${s}\` after it has already been processed.  This can happen, for example, when code is injected via '--post-js' rather than '--pre-js'`);
        }
      });
    }
    function he(s) {
      return () => T(false, `call to '${s}' via reference taken before Wasm module initialization`);
    }
    function ge(s) {
      Object.getOwnPropertyDescriptor(n, s) && se(`\`Module.${s}\` was supplied but \`${s}\` not included in INCOMING_MODULE_JS_API`);
    }
    function ke(s) {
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
          ke(s) && (l += ". Alternatively, forcing filesystem support (-sFORCE_FILESYSTEM) can export this for you"), se(l);
        }
      });
    }
    var Ce, me, We = false;
    function oe() {
      var s = Bs.buffer;
      Le = new Int8Array(s), Q = new Int16Array(s), Ne = new Uint8Array(s), n.HEAPU16 = ae = new Uint16Array(s), re = new Int32Array(s), Y = new Uint32Array(s), st = new Float32Array(s), G = new Float64Array(s), Ie = new BigInt64Array(s), qe = new BigUint64Array(s);
    }
    T(globalThis.Int32Array && globalThis.Float64Array && Int32Array.prototype.subarray && Int32Array.prototype.set, "JS engine does not provide full typed array support");
    function ve() {
      if (n.preRun) for (typeof n.preRun == "function" && (n.preRun = [
        n.preRun
      ]); n.preRun.length; ) Se(n.preRun.shift());
      W("preRun"), $e(j);
    }
    function xe() {
      T(!We), We = true, H(), !n.noFSInit && !g.initialized && g.init(), hi.__wasm_call_ctors(), g.ignorePermissions = false;
    }
    function ue() {
      if (H(), n.postRun) for (typeof n.postRun == "function" && (n.postRun = [
        n.postRun
      ]); n.postRun.length; ) Je(n.postRun.shift());
      W("postRun"), $e(ot);
    }
    function se(s) {
      var _a3;
      (_a3 = n.onAbort) == null ? void 0 : _a3.call(n, s), s = `Aborted(${s})`, L(s), N = true;
      var l = new WebAssembly.RuntimeError(s);
      throw me == null ? void 0 : me(l), l;
    }
    function z(s, l) {
      return (...d) => {
        T(We, `native function \`${s}\` called before runtime initialization`);
        var p = hi[s];
        return T(p, `exported native function \`${s}\` not found`), T(d.length <= l, `native function \`${s}\` called with ${d.length} args but expects ${l}`), p(...d);
      };
    }
    var be;
    function Pe() {
      return n.locateFile ? m("micropolisengine.wasm") : new URL("" + new URL("../assets/micropolisengine.B441rtZA.wasm", import.meta.url).href, import.meta.url).href;
    }
    function _e(s) {
      if (s == be && E) return new Uint8Array(E);
      if (x) return x(s);
      throw "both async and sync fetching of the wasm failed";
    }
    async function q(s) {
      if (!E) try {
        var l = await k(s);
        return new Uint8Array(l);
      } catch {
      }
      return _e(s);
    }
    async function Ae(s, l) {
      try {
        var d = await q(s), p = await WebAssembly.instantiate(d, l);
        return p;
      } catch (w) {
        L(`failed to asynchronously prepare wasm: ${w}`), I(s) && L(`warning: Loading from a file URI (${s}) is not supported in most browsers. See https://emscripten.org/docs/getting_started/FAQ.html#how-do-i-run-a-local-webserver-for-testing-why-does-my-program-stall-in-downloading-or-preparing`), se(w);
      }
    }
    async function De(s, l, d) {
      if (!s && !a) try {
        var p = fetch(l, {
          credentials: "same-origin"
        }), w = await WebAssembly.instantiateStreaming(p, d);
        return w;
      } catch (_) {
        L(`wasm streaming compile failed: ${_}`), L("falling back to ArrayBuffer instantiation");
      }
      return Ae(l, d);
    }
    function Qe() {
      var s = {
        env: Pc,
        wasi_snapshot_preview1: Pc
      };
      return s;
    }
    async function Z() {
      function s(C, D) {
        return hi = C.exports, dp(hi), oe(), hi;
      }
      var l = n;
      function d(C) {
        return T(n === l, "the Module object should not be replaced during async compilation - perhaps the order of HTML elements is wrong?"), l = null, s(C.instance);
      }
      var p = Qe();
      if (n.instantiateWasm) return new Promise((C, D) => {
        try {
          n.instantiateWasm(p, (B, le) => {
            C(s(B, le));
          });
        } catch (B) {
          L(`Module.instantiateWasm callback failed with error: ${B}`), D(B);
        }
      });
      be ?? (be = Pe());
      var w = await De(E, be, p), _ = d(w);
      return _;
    }
    class U {
      constructor(l) {
        __publicField(this, "name", "ExitStatus");
        this.message = `Program terminated with exit(${l})`, this.status = l;
      }
    }
    var Q, re, Ie, Le, st, G, ae, Y, qe, Ne, $e = (s) => {
      for (; s.length > 0; ) s.shift()(n);
    }, ot = [], Je = (s) => ot.push(s), j = [], Se = (s) => j.push(s), ze = true;
    function Ve(s) {
      return T(typeof s == "number", `ptrToString expects a number, got ${typeof s}`), s >>>= 0, "0x" + s.toString(16).padStart(8, "0");
    }
    var ct = (s) => {
      ct.shown || (ct.shown = {}), ct.shown[s] || (ct.shown[s] = 1, a && (s = "warning: " + s), L(s));
    }, mt = globalThis.TextDecoder && new TextDecoder(), Me = (s, l, d, p) => {
      var w = l + d;
      if (p) return w;
      for (; s[l] && !(l >= w); ) ++l;
      return l;
    }, we = (s, l = 0, d, p) => {
      var w = Me(s, l, d, p);
      if (w - l > 16 && s.buffer && mt) return mt.decode(s.subarray(l, w));
      for (var _ = ""; l < w; ) {
        var C = s[l++];
        if (!(C & 128)) {
          _ += String.fromCharCode(C);
          continue;
        }
        var D = s[l++] & 63;
        if ((C & 224) == 192) {
          _ += String.fromCharCode((C & 31) << 6 | D);
          continue;
        }
        var B = s[l++] & 63;
        if ((C & 240) == 224 ? C = (C & 15) << 12 | D << 6 | B : ((C & 248) != 240 && ct(`Invalid UTF-8 leading byte ${Ve(C)} encountered when deserializing a UTF-8 string in wasm memory to a JS string!`), C = (C & 7) << 18 | D << 12 | B << 6 | s[l++] & 63), C < 65536) _ += String.fromCharCode(C);
        else {
          var le = C - 65536;
          _ += String.fromCharCode(55296 | le >> 10, 56320 | le & 1023);
        }
      }
      return _;
    }, rt = (s, l, d) => (T(typeof s == "number", `UTF8ToString expects a number (got ${typeof s})`), s ? we(Ne, s, l, d) : ""), jt = (s, l, d, p) => se(`Assertion failed: ${rt(s)}, at: ` + [
      l ? rt(l) : "unknown filename",
      d,
      p ? rt(p) : "unknown function"
    ]);
    class vt {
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
        l = l ? 1 : 0, Le[this.ptr + 12] = l;
      }
      get_caught() {
        return Le[this.ptr + 12] != 0;
      }
      set_rethrown(l) {
        l = l ? 1 : 0, Le[this.ptr + 13] = l;
      }
      get_rethrown() {
        return Le[this.ptr + 13] != 0;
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
      var p = new vt(s);
      p.init(l, d), T(false, "Exception thrown, but exception catching is not enabled. Compile with -sNO_DISABLE_EXCEPTION_CATCHING or -sEXCEPTION_CATCHING_ALLOWED=[..] to catch.");
    }, Wt = () => {
      T(kt.varargs != null);
      var s = re[+kt.varargs >> 2];
      return kt.varargs += 4, s;
    }, qt = Wt, Ze = {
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
        var l = Ze.isAbs(s), d = s.slice(-1) === "/";
        return s = Ze.normalizeArray(s.split("/").filter((p) => !!p), !l).join("/"), !s && !l && (s = "."), s && d && (s += "/"), (l ? "/" : "") + s;
      },
      dirname: (s) => {
        var l = Ze.splitPath(s), d = l[0], p = l[1];
        return !d && !p ? "." : (p && (p = p.slice(0, -1)), d + p);
      },
      basename: (s) => s && s.match(/([^\/]+|\/)\/*$/)[1],
      join: (...s) => Ze.normalize(s.join("/")),
      join2: (s, l) => Ze.normalize(s + "/" + l)
    }, nn = () => {
      if (a) {
        var s = u("node:crypto");
        return (l) => s.randomFillSync(l);
      }
      return (l) => (crypto.getRandomValues(l), 0);
    }, yn = (s) => (yn = nn())(s), Qt = {
      resolve: (...s) => {
        for (var l = "", d = false, p = s.length - 1; p >= -1 && !d; p--) {
          var w = p >= 0 ? s[p] : g.cwd();
          if (typeof w != "string") throw new TypeError("Arguments to path.resolve must be strings");
          if (!w) return "";
          l = w + "/" + l, d = Ze.isAbs(w);
        }
        return l = Ze.normalizeArray(l.split("/").filter((_) => !!_), !d).join("/"), (d ? "/" : "") + l || ".";
      },
      relative: (s, l) => {
        s = Qt.resolve(s).slice(1), l = Qt.resolve(l).slice(1);
        function d(le) {
          for (var Te = 0; Te < le.length && le[Te] === ""; Te++) ;
          for (var Be = le.length - 1; Be >= 0 && le[Be] === ""; Be--) ;
          return Te > Be ? [] : le.slice(Te, Be - Te + 1);
        }
        for (var p = d(s.split("/")), w = d(l.split("/")), _ = Math.min(p.length, w.length), C = _, D = 0; D < _; D++) if (p[D] !== w[D]) {
          C = D;
          break;
        }
        for (var B = [], D = C; D < p.length; D++) B.push("..");
        return B = B.concat(w.slice(C)), B.join("/");
      }
    }, bn = [], Xt = (s) => {
      for (var l = 0, d = 0; d < s.length; ++d) {
        var p = s.charCodeAt(d);
        p <= 127 ? l++ : p <= 2047 ? l += 2 : p >= 55296 && p <= 57343 ? (l += 4, ++d) : l += 3;
      }
      return l;
    }, wn = (s, l, d, p) => {
      if (T(typeof s == "string", `stringToUTF8Array expects a string (got ${typeof s})`), !(p > 0)) return 0;
      for (var w = d, _ = d + p - 1, C = 0; C < s.length; ++C) {
        var D = s.codePointAt(C);
        if (D <= 127) {
          if (d >= _) break;
          l[d++] = D;
        } else if (D <= 2047) {
          if (d + 1 >= _) break;
          l[d++] = 192 | D >> 6, l[d++] = 128 | D & 63;
        } else if (D <= 65535) {
          if (d + 2 >= _) break;
          l[d++] = 224 | D >> 12, l[d++] = 128 | D >> 6 & 63, l[d++] = 128 | D & 63;
        } else {
          if (d + 3 >= _) break;
          D > 1114111 && ct(`Invalid Unicode code point ${Ve(D)} encountered when serializing a JS string to a UTF-8 string in wasm memory! (Valid unicode code points should be in range 0-0x10FFFF).`), l[d++] = 240 | D >> 18, l[d++] = 128 | D >> 12 & 63, l[d++] = 128 | D >> 6 & 63, l[d++] = 128 | D & 63, C++;
        }
      }
      return l[d] = 0, d - w;
    }, kn = (s, l, d) => {
      var p = Xt(s) + 1, w = new Array(p), _ = wn(s, w, 0, w.length);
      return w.length = _, w;
    }, ur = () => {
      var _a3;
      if (!bn.length) {
        var s = null;
        if (a) {
          var l = 256, d = Buffer.alloc(l), p = 0, w = process.stdin.fd;
          try {
            p = b.readSync(w, d, 0, l);
          } catch (_) {
            if (_.toString().includes("EOF")) p = 0;
            else throw _;
          }
          p > 0 && (s = d.slice(0, p).toString("utf-8"));
        } else ((_a3 = globalThis.window) == null ? void 0 : _a3.prompt) && (s = window.prompt("Input: "), s !== null && (s += `
`));
        if (!s) return null;
        bn = kn(s);
      }
      return bn.shift();
    }, hn = {
      ttys: [],
      init() {
      },
      shutdown() {
      },
      register(s, l) {
        hn.ttys[s] = {
          input: [],
          output: [],
          ops: l
        }, g.registerDevice(s, hn.stream_ops);
      },
      stream_ops: {
        open(s) {
          var l = hn.ttys[s.node.rdev];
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
          for (var _ = 0, C = 0; C < p; C++) {
            var D;
            try {
              D = s.tty.ops.get_char(s.tty);
            } catch {
              throw new g.ErrnoError(29);
            }
            if (D === void 0 && _ === 0) throw new g.ErrnoError(6);
            if (D == null) break;
            _++, l[d + C] = D;
          }
          return _ && (s.node.atime = Date.now()), _;
        },
        write(s, l, d, p, w) {
          if (!s.tty || !s.tty.ops.put_char) throw new g.ErrnoError(60);
          try {
            for (var _ = 0; _ < p; _++) s.tty.ops.put_char(s.tty, l[d + _]);
          } catch {
            throw new g.ErrnoError(29);
          }
          return p && (s.node.mtime = s.node.ctime = Date.now()), _;
        }
      },
      default_tty_ops: {
        get_char(s) {
          return ur();
        },
        put_char(s, l) {
          l === null || l === 10 ? (A(we(s.output)), s.output = []) : l != 0 && s.output.push(l);
        },
        fsync(s) {
          var _a3;
          ((_a3 = s.output) == null ? void 0 : _a3.length) > 0 && (A(we(s.output)), s.output = []);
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
          l === null || l === 10 ? (L(we(s.output)), s.output = []) : l != 0 && s.output.push(l);
        },
        fsync(s) {
          var _a3;
          ((_a3 = s.output) == null ? void 0 : _a3.length) > 0 && (L(we(s.output)), s.output = []);
        }
      }
    }, at = (s) => {
      se("internal error: mmapAlloc called but `emscripten_builtin_memalign` native symbol not exported");
    }, Fe = {
      ops_table: null,
      mount(s) {
        return Fe.createNode(null, "/", 16895, 0);
      },
      createNode(s, l, d, p) {
        if (g.isBlkdev(d) || g.isFIFO(d)) throw new g.ErrnoError(63);
        Fe.ops_table || (Fe.ops_table = {
          dir: {
            node: {
              getattr: Fe.node_ops.getattr,
              setattr: Fe.node_ops.setattr,
              lookup: Fe.node_ops.lookup,
              mknod: Fe.node_ops.mknod,
              rename: Fe.node_ops.rename,
              unlink: Fe.node_ops.unlink,
              rmdir: Fe.node_ops.rmdir,
              readdir: Fe.node_ops.readdir,
              symlink: Fe.node_ops.symlink
            },
            stream: {
              llseek: Fe.stream_ops.llseek
            }
          },
          file: {
            node: {
              getattr: Fe.node_ops.getattr,
              setattr: Fe.node_ops.setattr
            },
            stream: {
              llseek: Fe.stream_ops.llseek,
              read: Fe.stream_ops.read,
              write: Fe.stream_ops.write,
              mmap: Fe.stream_ops.mmap,
              msync: Fe.stream_ops.msync
            }
          },
          link: {
            node: {
              getattr: Fe.node_ops.getattr,
              setattr: Fe.node_ops.setattr,
              readlink: Fe.node_ops.readlink
            },
            stream: {}
          },
          chrdev: {
            node: {
              getattr: Fe.node_ops.getattr,
              setattr: Fe.node_ops.setattr
            },
            stream: g.chrdev_stream_ops
          }
        });
        var w = g.createNode(s, l, d, p);
        return g.isDir(w.mode) ? (w.node_ops = Fe.ops_table.dir.node, w.stream_ops = Fe.ops_table.dir.stream, w.contents = {}) : g.isFile(w.mode) ? (w.node_ops = Fe.ops_table.file.node, w.stream_ops = Fe.ops_table.file.stream, w.usedBytes = 0, w.contents = Fe.emptyFileContents ?? (Fe.emptyFileContents = new Uint8Array(0))) : g.isLink(w.mode) ? (w.node_ops = Fe.ops_table.link.node, w.stream_ops = Fe.ops_table.link.stream) : g.isChrdev(w.mode) && (w.node_ops = Fe.ops_table.chrdev.node, w.stream_ops = Fe.ops_table.chrdev.stream), w.atime = w.mtime = w.ctime = Date.now(), s && (s.contents[l] = w, s.atime = s.mtime = s.ctime = w.atime), w;
      },
      getFileDataAsTypedArray(s) {
        return T(g.isFile(s.mode), "getFileDataAsTypedArray called on non-file"), s.contents.subarray(0, s.usedBytes);
      },
      expandFileStorage(s, l) {
        var d = s.contents.length;
        if (!(d >= l)) {
          var p = 1024 * 1024;
          l = Math.max(l, d * (d < p ? 2 : 1.125) >>> 0), d && (l = Math.max(l, 256));
          var w = Fe.getFileDataAsTypedArray(s);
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
          l.size !== void 0 && Fe.resizeFileStorage(s, l.size);
        },
        lookup(s, l) {
          throw new g.ErrnoError(44);
        },
        mknod(s, l, d, p) {
          return Fe.createNode(s, l, d, p);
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
          var p = Fe.createNode(s, l, 41471, 0);
          return p.link = d, p;
        },
        readlink(s) {
          if (!g.isLink(s.mode)) throw new g.ErrnoError(28);
          return s.link;
        }
      },
      stream_ops: {
        read(s, l, d, p, w) {
          var _ = s.node.contents;
          if (w >= s.node.usedBytes) return 0;
          var C = Math.min(s.node.usedBytes - w, p);
          return T(C >= 0), l.set(_.subarray(w, w + C), d), C;
        },
        write(s, l, d, p, w, _) {
          if (T(l.subarray, "FS.write expects a TypedArray"), l.buffer === Le.buffer && (_ = false), !p) return 0;
          var C = s.node;
          return C.mtime = C.ctime = Date.now(), _ ? (T(w === 0, "canOwn must imply no weird position inside the file"), C.contents = l.subarray(d, d + p), C.usedBytes = p) : C.usedBytes === 0 && w === 0 ? (C.contents = l.slice(d, d + p), C.usedBytes = p) : (Fe.expandFileStorage(C, w + p), C.contents.set(l.subarray(d, d + p), w), C.usedBytes = Math.max(C.usedBytes, w + p)), p;
        },
        llseek(s, l, d) {
          var p = l;
          if (d === 1 ? p += s.position : d === 2 && g.isFile(s.node.mode) && (p += s.node.usedBytes), p < 0) throw new g.ErrnoError(28);
          return p;
        },
        mmap(s, l, d, p, w) {
          if (!g.isFile(s.node.mode)) throw new g.ErrnoError(43);
          var _, C, D = s.node.contents;
          if (!(w & 2) && D.buffer === Le.buffer) C = false, _ = D.byteOffset;
          else {
            if (C = true, _ = at(), !_) throw new g.ErrnoError(48);
            D && ((d > 0 || d + l < D.length) && (D.subarray ? D = D.subarray(d, d + l) : D = Array.prototype.slice.call(D, d, d + l)), Le.set(D, _));
          }
          return {
            ptr: _,
            allocated: C
          };
        },
        msync(s, l, d, p, w) {
          return Fe.stream_ops.write(s, l, 0, p, d, false), 0;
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
    }, cn = (s) => (typeof s == "string" && (s = kn(s)), s.subarray || (s = new Uint8Array(s)), s), rn = (s, l) => {
      var d = 0;
      return s && (d |= 365), l && (d |= 146), d;
    }, ci = (s) => rt(Ec(s)), Vn = {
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
    }, Vr = async (s) => {
      var l = await k(s);
      return T(l, `Loading data file "${s}" failed (no arrayBuffer).`), new Uint8Array(l);
    }, yr = (...s) => g.createDataFile(...s), $ = (s) => {
      for (var l = s; ; ) {
        if (!et[s]) return s;
        s = l + Math.random();
      }
    }, ie = 0, Oe = null, et = {}, it = null, Xe = (s) => {
      var _a3;
      if (ie--, (_a3 = n.monitorRunDependencies) == null ? void 0 : _a3.call(n, ie), T(s, "removeRunDependency requires an ID"), T(et[s]), delete et[s], ie == 0 && (it !== null && (clearInterval(it), it = null), Oe)) {
        var l = Oe;
        Oe = null, l();
      }
    }, gt = (s) => {
      var _a3, _b3;
      ie++, (_a3 = n.monitorRunDependencies) == null ? void 0 : _a3.call(n, ie), T(s, "addRunDependency requires an ID"), T(!et[s]), et[s] = 1, it === null && globalThis.setInterval && (it = setInterval(() => {
        if (N) {
          clearInterval(it), it = null;
          return;
        }
        var l = false;
        for (var d in et) l || (l = true, L("still waiting on run dependencies:")), L(`dependency: ${d}`);
        l && L("(end of list)");
      }, 1e4), (_b3 = it.unref) == null ? void 0 : _b3.call(it));
    }, wt = [], Jt = async (s, l) => {
      typeof Browser < "u" && Browser.init();
      for (var d of wt) if (d.canHandle(l)) return T(d.handle.constructor.name === "AsyncFunction", "Filesystem plugin handlers must be async functions (See #24914)"), d.handle(s, l);
      return s;
    }, Mt = async (s, l, d, p, w, _, C, D) => {
      var B = l ? Qt.resolve(Ze.join2(s, l)) : s, le = $(`cp ${B}`);
      gt(le);
      try {
        var Te = d;
        typeof d == "string" && (Te = await Vr(d)), Te = await Jt(Te, B), D == null ? void 0 : D(), _ || yr(s, l, Te, p, w, C);
      } finally {
        Xe(le);
      }
    }, Cn = (s, l, d, p, w, _, C, D, B, le) => {
      Mt(s, l, d, p, w, D, B, le).then(_).catch(C);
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
          super(We ? ci(s) : "");
          __publicField(this, "name", "ErrnoError");
          this.errno = s;
          for (var l in Vn) if (Vn[l] === s) {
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
        l.follow_mount ?? (l.follow_mount = true), Ze.isAbs(s) || (s = g.cwd() + "/" + s);
        e: for (var d = 0; d < 40; d++) {
          for (var p = s.split("/").filter((le) => !!le), w = g.root, _ = "/", C = 0; C < p.length; C++) {
            var D = C === p.length - 1;
            if (D && l.parent) break;
            if (p[C] !== ".") {
              if (p[C] === "..") {
                if (_ = Ze.dirname(_), g.isRoot(w)) {
                  s = _ + "/" + p.slice(C + 1).join("/"), d--;
                  continue e;
                } else w = w.parent;
                continue;
              }
              _ = Ze.join2(_, p[C]);
              try {
                w = g.lookupNode(w, p[C]);
              } catch (le) {
                if ((le == null ? void 0 : le.errno) === 44 && D && l.noent_okay) return {
                  path: _
                };
                throw le;
              }
              if (g.isMountpoint(w) && (!D || l.follow_mount) && (w = w.mounted.root), g.isLink(w.mode) && (!D || l.follow)) {
                if (!w.node_ops.readlink) throw new g.ErrnoError(52);
                var B = w.node_ops.readlink(w);
                Ze.isAbs(B) || (B = Ze.dirname(_) + "/" + B), s = B + "/" + p.slice(C + 1).join("/");
                continue e;
              }
            }
          }
          return {
            path: _,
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
          var _ = w.name;
          if (w.parent.id === s.id && _ === l) return w;
        }
        return g.lookup(s, l);
      },
      createNode(s, l, d, p) {
        T(typeof s == "object");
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
        } catch (_) {
          return _.errno;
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
        return T(l >= -1), s = Object.assign(new g.FSStream(), s), l == -1 && (l = g.nextfd()), s.fd = l, g.streams[l] = s, s;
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
        function w(D) {
          return T(g.syncFSRequests > 0), g.syncFSRequests--, l(D);
        }
        function _(D) {
          if (D) return _.errored ? void 0 : (_.errored = true, w(D));
          ++p >= d.length && w(null);
        }
        for (var C of d) C.type.syncfs ? C.type.syncfs(C, s, _) : _(null);
      },
      mount(s, l, d) {
        if (typeof s == "string") throw s;
        var p = d === "/", w = !d, _;
        if (p && g.root) throw new g.ErrnoError(10);
        if (!p && !w) {
          var C = g.lookupPath(d, {
            follow_mount: false
          });
          if (d = C.path, _ = C.node, g.isMountpoint(_)) throw new g.ErrnoError(10);
          if (!g.isDir(_.mode)) throw new g.ErrnoError(54);
        }
        var D = {
          type: s,
          opts: l,
          mountpoint: d,
          mounts: []
        }, B = s.mount(D);
        return B.mount = D, D.root = B, p ? g.root = B : _ && (_.mounted = D, _.mount && _.mount.mounts.push(D)), B;
      },
      unmount(s) {
        var l = g.lookupPath(s, {
          follow_mount: false
        });
        if (!g.isMountpoint(l.node)) throw new g.ErrnoError(28);
        var d = l.node, p = d.mounted, w = g.getMounts(p);
        for (var [_, C] of Object.entries(g.nameTable)) for (; C; ) {
          var D = C.name_next;
          w.includes(C.mount) && g.destroyNode(C), C = D;
        }
        d.mounted = null;
        var B = d.mount.mounts.indexOf(p);
        T(B !== -1), d.mount.mounts.splice(B, 1);
      },
      lookup(s, l) {
        return s.node_ops.lookup(s, l);
      },
      mknod(s, l, d) {
        var p = g.lookupPath(s, {
          parent: true
        }), w = p.node, _ = Ze.basename(s);
        if (!_) throw new g.ErrnoError(28);
        if (_ === "." || _ === "..") throw new g.ErrnoError(20);
        var C = g.mayCreate(w, _);
        if (C) throw new g.ErrnoError(C);
        if (!w.node_ops.mknod) throw new g.ErrnoError(63);
        return w.node_ops.mknod(w, _, l, d);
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
          (p || Ze.isAbs(s)) && (p += "/"), p += w;
          try {
            g.mkdir(p, l);
          } catch (_) {
            if (_.errno != 20) throw _;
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
        var w = Ze.basename(l), _ = g.mayCreate(p, w);
        if (_) throw new g.ErrnoError(_);
        if (!p.node_ops.symlink) throw new g.ErrnoError(63);
        return p.node_ops.symlink(p, w, s);
      },
      rename(s, l) {
        var d = Ze.dirname(s), p = Ze.dirname(l), w = Ze.basename(s), _ = Ze.basename(l), C, D, B;
        if (C = g.lookupPath(s, {
          parent: true
        }), D = C.node, C = g.lookupPath(l, {
          parent: true
        }), B = C.node, !D || !B) throw new g.ErrnoError(44);
        if (D.mount !== B.mount) throw new g.ErrnoError(75);
        var le = g.lookupNode(D, w), Te = Qt.relative(s, p);
        if (Te.charAt(0) !== ".") throw new g.ErrnoError(28);
        if (Te = Qt.relative(l, d), Te.charAt(0) !== ".") throw new g.ErrnoError(55);
        var Be;
        try {
          Be = g.lookupNode(B, _);
        } catch {
        }
        if (le !== Be) {
          var Ue = g.isDir(le.mode), Ee = g.mayDelete(D, w, Ue);
          if (Ee) throw new g.ErrnoError(Ee);
          if (Ee = Be ? g.mayDelete(B, _, Ue) : g.mayCreate(B, _), Ee) throw new g.ErrnoError(Ee);
          if (!D.node_ops.rename) throw new g.ErrnoError(63);
          if (g.isMountpoint(le) || Be && g.isMountpoint(Be)) throw new g.ErrnoError(10);
          if (B !== D && (Ee = g.nodePermissions(D, "w"), Ee)) throw new g.ErrnoError(Ee);
          g.hashRemoveNode(le);
          try {
            D.node_ops.rename(le, B, _), le.parent = B;
          } catch (Ge) {
            throw Ge;
          } finally {
            g.hashAddNode(le);
          }
        }
      },
      rmdir(s) {
        var l = g.lookupPath(s, {
          parent: true
        }), d = l.node, p = Ze.basename(s), w = g.lookupNode(d, p), _ = g.mayDelete(d, p, true);
        if (_) throw new g.ErrnoError(_);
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
        var p = Ze.basename(s), w = g.lookupNode(d, p), _ = g.mayDelete(d, p, false);
        if (_) throw new g.ErrnoError(_);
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
          var _ = g.lookupPath(s, {
            follow: !p
          });
          w = _.node;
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
        }), w = p.node, _ = g.checkOpExists(w.node_ops.setattr, 63);
        _(w, {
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
          var _ = g.lookupPath(s, {
            follow: !(l & 131072),
            noent_okay: true
          });
          p = _.node, s = _.path;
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
          var D = g.mayOpen(p, l);
          if (D) throw new g.ErrnoError(D);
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
        if (T(d >= 0), p < 0 || w < 0) throw new g.ErrnoError(28);
        if (g.isClosed(s)) throw new g.ErrnoError(8);
        if ((s.flags & 2097155) === 1) throw new g.ErrnoError(8);
        if (g.isDir(s.node.mode)) throw new g.ErrnoError(31);
        if (!s.stream_ops.read) throw new g.ErrnoError(28);
        var _ = typeof w < "u";
        if (!_) w = s.position;
        else if (!s.seekable) throw new g.ErrnoError(70);
        var C = s.stream_ops.read(s, l, d, p, w);
        return _ || (s.position += C), C;
      },
      write(s, l, d, p, w, _) {
        if (T(d >= 0), T(l.subarray, "FS.write expects a TypedArray"), p < 0 || w < 0) throw new g.ErrnoError(28);
        if (g.isClosed(s)) throw new g.ErrnoError(8);
        if (!(s.flags & 2097155)) throw new g.ErrnoError(8);
        if (g.isDir(s.node.mode)) throw new g.ErrnoError(31);
        if (!s.stream_ops.write) throw new g.ErrnoError(28);
        s.seekable && s.flags & 1024 && g.llseek(s, 0, 2);
        var C = typeof w < "u";
        if (!C) w = s.position;
        else if (!s.seekable) throw new g.ErrnoError(70);
        var D = s.stream_ops.write(s, l, d, p, w, _);
        return C || (s.position += D), D;
      },
      mmap(s, l, d, p, w) {
        if (p & 2 && !(w & 2) && (s.flags & 2097155) !== 2) throw new g.ErrnoError(2);
        if ((s.flags & 2097155) === 1) throw new g.ErrnoError(2);
        if (!s.stream_ops.mmap) throw new g.ErrnoError(43);
        if (!l) throw new g.ErrnoError(28);
        return s.stream_ops.mmap(s, l, d, p, w);
      },
      msync(s, l, d, p, w) {
        return T(d >= 0), s.stream_ops.msync ? s.stream_ops.msync(s, l, d, p, w) : 0;
      },
      ioctl(s, l, d) {
        if (!s.stream_ops.ioctl) throw new g.ErrnoError(59);
        return s.stream_ops.ioctl(s, l, d);
      },
      readFile(s, l = {}) {
        l.flags = l.flags || 0, l.encoding = l.encoding || "binary", l.encoding !== "utf8" && l.encoding !== "binary" && se(`Invalid encoding type "${l.encoding}"`);
        var d = g.open(s, l.flags), p = g.stat(s), w = p.size, _ = new Uint8Array(w);
        return g.read(d, _, 0, w, 0), l.encoding === "utf8" && (_ = we(_)), g.close(d), _;
      },
      writeFile(s, l, d = {}) {
        d.flags = d.flags || 577;
        var p = g.open(s, d.flags, d.mode);
        l = cn(l), g.write(p, l, 0, l.byteLength, void 0, d.canOwn), g.close(p);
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
          write: (p, w, _, C, D) => C,
          llseek: () => 0
        }), g.mkdev("/dev/null", g.makedev(1, 3)), hn.register(g.makedev(5, 0), hn.default_tty_ops), hn.register(g.makedev(6, 0), hn.default_tty1_ops), g.mkdev("/dev/tty", g.makedev(5, 0)), g.mkdev("/dev/tty1", g.makedev(6, 0));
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
              llseek: Fe.stream_ops.llseek
            }, l.node_ops = {
              lookup(d, p) {
                var w = +p, _ = g.getStreamChecked(w), C = {
                  parent: null,
                  mount: {
                    mountpoint: "fake"
                  },
                  node_ops: {
                    readlink: () => _.path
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
        var p = g.open("/dev/stdin", 0), w = g.open("/dev/stdout", 1), _ = g.open("/dev/stderr", 1);
        T(p.fd === 0, `invalid handle for stdin (${p.fd})`), T(w.fd === 1, `invalid handle for stdout (${w.fd})`), T(_.fd === 2, `invalid handle for stderr (${_.fd})`);
      },
      staticInit() {
        g.nameTable = new Array(4096), g.mount(Fe, {}, "/"), g.createDefaultDirectories(), g.createDefaultDevices(), g.createSpecialDirectories(), g.filesystems = {
          MEMFS: Fe
        };
      },
      init(s, l, d) {
        T(!g.initialized, "FS.init was previously called. If you want to initialize later with custom parameters, remove any earlier calls (note that one is automatically added to the generated code)"), g.initialized = true, s ?? (s = n.stdin), l ?? (l = n.stdout), d ?? (d = n.stderr), g.createStandardStreams(s, l, d);
      },
      quit() {
        g.initialized = false, ia(0);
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
          p.parentExists = true, p.parentPath = d.path, p.parentObject = d.node, p.name = Ze.basename(s), d = g.lookupPath(s, {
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
          var _ = w.pop();
          if (_) {
            var C = Ze.join2(s, _);
            try {
              g.mkdir(C);
            } catch (D) {
              if (D.errno != 20) throw D;
            }
            s = C;
          }
        }
        return C;
      },
      createFile(s, l, d, p, w) {
        var _ = Ze.join2(typeof s == "string" ? s : g.getPath(s), l), C = rn(p, w);
        return g.create(_, C);
      },
      createDataFile(s, l, d, p, w, _) {
        var C = l;
        s && (s = typeof s == "string" ? s : g.getPath(s), C = l ? Ze.join2(s, l) : s);
        var D = rn(p, w), B = g.create(C, D);
        if (d) {
          d = cn(d), g.chmod(B, D | 146);
          var le = g.open(B, 577);
          g.write(le, d, 0, d.length, 0, _), g.close(le), g.chmod(B, D);
        }
      },
      createDevice(s, l, d, p) {
        var _a3;
        var w = Ze.join2(typeof s == "string" ? s : g.getPath(s), l), _ = rn(!!d, !!p);
        (_a3 = g.createDevice).major ?? (_a3.major = 64);
        var C = g.makedev(g.createDevice.major++, 0);
        return g.registerDevice(C, {
          open(D) {
            D.seekable = false;
          },
          close(D) {
            var _a4;
            ((_a4 = p == null ? void 0 : p.buffer) == null ? void 0 : _a4.length) && p(10);
          },
          read(D, B, le, Te, Be) {
            for (var Ue = 0, Ee = 0; Ee < Te; Ee++) {
              var Ge;
              try {
                Ge = d();
              } catch {
                throw new g.ErrnoError(29);
              }
              if (Ge === void 0 && Ue === 0) throw new g.ErrnoError(6);
              if (Ge == null) break;
              Ue++, B[le + Ee] = Ge;
            }
            return Ue && (D.node.atime = Date.now()), Ue;
          },
          write(D, B, le, Te, Be) {
            for (var Ue = 0; Ue < Te; Ue++) try {
              p(B[le + Ue]);
            } catch {
              throw new g.ErrnoError(29);
            }
            return Te && (D.node.mtime = D.node.ctime = Date.now()), Ue;
          }
        }), g.mkdev(w, _, C);
      },
      forceLoadFile(s) {
        if (s.isDevice || s.isFolder || s.link || s.contents) return true;
        if (globalThis.XMLHttpRequest) se("Lazy loading should have been performed (contents set) in createLazyFile, but it was not. Lazy loading only works in web workers. Use --embed-file or --preload-file in emcc on the main thread.");
        else try {
          s.contents = x(s.url);
        } catch {
          throw new g.ErrnoError(29);
        }
      },
      createLazyFile(s, l, d, p, w) {
        class _ {
          constructor() {
            __publicField(this, "lengthKnown", false);
            __publicField(this, "chunks", []);
          }
          get(Ue) {
            if (!(Ue > this.length - 1 || Ue < 0)) {
              var Ee = Ue % this.chunkSize, Ge = Ue / this.chunkSize | 0;
              return this.getter(Ge)[Ee];
            }
          }
          setDataGetter(Ue) {
            this.getter = Ue;
          }
          cacheLength() {
            var Ue = new XMLHttpRequest();
            Ue.open("HEAD", d, false), Ue.send(null), Ue.status >= 200 && Ue.status < 300 || Ue.status === 304 || se("Couldn't load " + d + ". Status: " + Ue.status);
            var Ee = Number(Ue.getResponseHeader("Content-length")), Ge, ht = (Ge = Ue.getResponseHeader("Accept-Ranges")) && Ge === "bytes", Rt = (Ge = Ue.getResponseHeader("Content-Encoding")) && Ge === "gzip", _t = 1024 * 1024;
            ht || (_t = Ee);
            var Ft = (gn, On) => {
              gn > On && se("invalid range (" + gn + ", " + On + ") or no bytes requested!"), On > Ee - 1 && se("only " + Ee + " bytes available! programmer error!");
              var Kt = new XMLHttpRequest();
              return Kt.open("GET", d, false), Ee !== _t && Kt.setRequestHeader("Range", "bytes=" + gn + "-" + On), Kt.responseType = "arraybuffer", Kt.overrideMimeType && Kt.overrideMimeType("text/plain; charset=x-user-defined"), Kt.send(null), Kt.status >= 200 && Kt.status < 300 || Kt.status === 304 || se("Couldn't load " + d + ". Status: " + Kt.status), Kt.response !== void 0 ? new Uint8Array(Kt.response || []) : kn(Kt.responseText || "");
            }, Yt = this;
            Yt.setDataGetter((gn) => {
              var On = gn * _t, Kt = (gn + 1) * _t - 1;
              return Kt = Math.min(Kt, Ee - 1), typeof Yt.chunks[gn] > "u" && (Yt.chunks[gn] = Ft(On, Kt)), typeof Yt.chunks[gn] > "u" && se("doXHR failed!"), Yt.chunks[gn];
            }), (Rt || !Ee) && (_t = Ee = 1, Ee = this.getter(0).length, _t = Ee, A("LazyFiles on gzip forces download of the whole file when length is accessed")), this._length = Ee, this._chunkSize = _t, this.lengthKnown = true;
          }
          get length() {
            return this.lengthKnown || this.cacheLength(), this._length;
          }
          get chunkSize() {
            return this.lengthKnown || this.cacheLength(), this._chunkSize;
          }
        }
        if (globalThis.XMLHttpRequest) {
          i || se("Cannot do synchronous binary XHRs outside webworkers in modern browsers. Use --embed-file or --preload-file in emcc");
          var C = new _(), D = {
            isDevice: false,
            contents: C
          };
        } else var D = {
          isDevice: false,
          url: d
        };
        var B = g.createFile(s, l, D, p, w);
        D.contents ? B.contents = D.contents : D.url && (B.contents = null, B.url = D.url), Object.defineProperties(B, {
          usedBytes: {
            get: function() {
              return this.contents.length;
            }
          }
        });
        var le = {};
        for (const [Be, Ue] of Object.entries(B.stream_ops)) le[Be] = (...Ee) => (g.forceLoadFile(B), Ue(...Ee));
        function Te(Be, Ue, Ee, Ge, ht) {
          var Rt = Be.node.contents;
          if (ht >= Rt.length) return 0;
          var _t = Math.min(Rt.length - ht, Ge);
          if (T(_t >= 0), Rt.slice) for (var Ft = 0; Ft < _t; Ft++) Ue[Ee + Ft] = Rt[ht + Ft];
          else for (var Ft = 0; Ft < _t; Ft++) Ue[Ee + Ft] = Rt.get(ht + Ft);
          return _t;
        }
        return le.read = (Be, Ue, Ee, Ge, ht) => (g.forceLoadFile(B), Te(Be, Ue, Ee, Ge, ht)), le.mmap = (Be, Ue, Ee, Ge, ht) => {
          g.forceLoadFile(B);
          var Rt = at();
          if (!Rt) throw new g.ErrnoError(48);
          return Te(Be, Le, Rt, Ue, Ee), {
            ptr: Rt,
            allocated: true
          };
        }, B.stream_ops = le, B;
      }
    }, kt = {
      calculateAt(s, l, d) {
        if (Ze.isAbs(l)) return l;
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
        Y[s >> 2] = l.dev, Y[s + 4 >> 2] = l.mode, Y[s + 8 >> 2] = l.nlink, Y[s + 12 >> 2] = l.uid, Y[s + 16 >> 2] = l.gid, Y[s + 20 >> 2] = l.rdev, Ie[s + 24 >> 3] = BigInt(l.size), re[s + 32 >> 2] = 4096, re[s + 36 >> 2] = l.blocks;
        var d = l.atime.getTime(), p = l.mtime.getTime(), w = l.ctime.getTime();
        return Ie[s + 40 >> 3] = BigInt(Math.floor(d / 1e3)), Y[s + 48 >> 2] = d % 1e3 * 1e3 * 1e3, Ie[s + 56 >> 3] = BigInt(Math.floor(p / 1e3)), Y[s + 64 >> 2] = p % 1e3 * 1e3 * 1e3, Ie[s + 72 >> 3] = BigInt(Math.floor(w / 1e3)), Y[s + 80 >> 2] = w % 1e3 * 1e3 * 1e3, Ie[s + 88 >> 3] = BigInt(l.ino), 0;
      },
      writeStatFs(s, l) {
        Y[s + 4 >> 2] = l.bsize, Y[s + 60 >> 2] = l.bsize, Ie[s + 8 >> 3] = BigInt(l.blocks), Ie[s + 16 >> 3] = BigInt(l.bfree), Ie[s + 24 >> 3] = BigInt(l.bavail), Ie[s + 32 >> 3] = BigInt(l.files), Ie[s + 40 >> 3] = BigInt(l.ffree), Y[s + 48 >> 2] = l.fsid, Y[s + 64 >> 2] = l.flags, Y[s + 56 >> 2] = l.namelen;
      },
      doMsync(s, l, d, p, w) {
        if (!g.isFile(l.node.mode)) throw new g.ErrnoError(43);
        if (p & 2) return 0;
        var _ = Ne.slice(s, s + d);
        g.msync(l, _, w, d, p);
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
    function un(s, l, d) {
      kt.varargs = d;
      try {
        var p = kt.getStreamFromFD(s);
        switch (l) {
          case 0: {
            var w = Wt();
            if (w < 0) return -28;
            for (; g.streams[w]; ) w++;
            var _;
            return _ = g.dupStream(p, w), _.fd;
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
            return Q[w + C >> 1] = 2, 0;
          }
          case 13:
          case 14:
            return 0;
        }
        return -28;
      } catch (D) {
        if (typeof g > "u" || D.name !== "ErrnoError") throw D;
        return -D.errno;
      }
    }
    function Yn(s, l, d) {
      kt.varargs = d;
      try {
        var p = kt.getStreamFromFD(s);
        switch (l) {
          case 21509:
            return p.tty ? 0 : -59;
          case 21505: {
            if (!p.tty) return -59;
            if (p.tty.ops.ioctl_tcgets) {
              var w = p.tty.ops.ioctl_tcgets(p), _ = qt();
              re[_ >> 2] = w.c_iflag || 0, re[_ + 4 >> 2] = w.c_oflag || 0, re[_ + 8 >> 2] = w.c_cflag || 0, re[_ + 12 >> 2] = w.c_lflag || 0;
              for (var C = 0; C < 32; C++) Le[_ + C + 17] = w.c_cc[C] || 0;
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
              for (var _ = qt(), D = re[_ >> 2], B = re[_ + 4 >> 2], le = re[_ + 8 >> 2], Te = re[_ + 12 >> 2], Be = [], C = 0; C < 32; C++) Be.push(Le[_ + C + 17]);
              return p.tty.ops.ioctl_tcsets(p.tty, l, {
                c_iflag: D,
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
            var _ = qt();
            return re[_ >> 2] = 0, 0;
          }
          case 21520:
            return p.tty ? -28 : -59;
          case 21537:
          case 21531: {
            var _ = qt();
            return g.ioctl(p, l, _);
          }
          case 21523: {
            if (!p.tty) return -59;
            if (p.tty.ops.ioctl_tiocgwinsz) {
              var Ue = p.tty.ops.ioctl_tiocgwinsz(p.tty), _ = qt();
              Q[_ >> 1] = Ue[0], Q[_ + 2 >> 1] = Ue[1];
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
    function dn(s, l, d, p) {
      kt.varargs = p;
      try {
        l = kt.getStr(l), l = kt.calculateAt(s, l);
        var w = p ? Wt() : 0;
        return g.open(l, d, w).fd;
      } catch (_) {
        if (typeof g > "u" || _.name !== "ErrnoError") throw _;
        return -_.errno;
      }
    }
    var pn = () => se("native code called abort()"), F = (s) => {
      for (var l = ""; ; ) {
        var d = Ne[s++];
        if (!d) return l;
        l += String.fromCharCode(d);
      }
    }, ye = {}, Ye = {}, ut = {}, Tt = class extends Error {
      constructor(l) {
        super(l), this.name = "BindingError";
      }
    }, He = (s) => {
      throw new Tt(s);
    };
    function xn(s, l, d = {}) {
      var p = l.name;
      if (s || He(`type "${p}" must have a positive integer typeid pointer`), Ye.hasOwnProperty(s)) {
        if (d.ignoreDuplicateRegistrations) return;
        He(`Cannot register type '${p}' twice`);
      }
      if (Ye[s] = l, delete ut[s], ye.hasOwnProperty(s)) {
        var w = ye[s];
        delete ye[s], w.forEach((_) => _());
      }
    }
    function ft(s, l, d = {}) {
      return xn(s, l, d);
    }
    var Zt = (s, l, d) => {
      switch (l) {
        case 1:
          return d ? (p) => Le[p] : (p) => Ne[p];
        case 2:
          return d ? (p) => Q[p >> 1] : (p) => ae[p >> 1];
        case 4:
          return d ? (p) => re[p >> 2] : (p) => Y[p >> 2];
        case 8:
          return d ? (p) => Ie[p >> 3] : (p) => qe[p >> 3];
        default:
          throw new TypeError(`invalid integer width (${l}): ${s}`);
      }
    }, Et = (s) => {
      if (s === null) return "null";
      var l = typeof s;
      return l === "object" || l === "array" || l === "function" ? s.toString() : "" + s;
    }, mn = (s, l, d, p) => {
      if (l < d || l > p) throw new TypeError(`Passing a number "${Et(l)}" from JS side to C/C++ side to an argument of type "${s}", which is outside the valid range [${d}, ${p}]!`);
    }, dr = (s, l, d, p, w) => {
      l = F(l);
      const _ = p === 0n;
      let C = (D) => D;
      if (_) {
        const D = d * 8;
        C = (B) => BigInt.asUintN(D, B), w = C(w);
      }
      ft(s, {
        name: l,
        fromWireType: C,
        toWireType: (D, B) => {
          if (typeof B == "number") B = BigInt(B);
          else if (typeof B != "bigint") throw new TypeError(`Cannot convert "${Et(B)}" to ${l}`);
          return mn(l, B, p, w), B;
        },
        readValueFromPointer: Zt(l, d, !_),
        destructorFunction: null
      });
    }, Tn = (s, l, d, p) => {
      l = F(l), ft(s, {
        name: l,
        fromWireType: function(w) {
          return !!w;
        },
        toWireType: function(w, _) {
          return _ ? d : p;
        },
        readValueFromPointer: function(w) {
          return this.fromWireType(Ne[w]);
        },
        destructorFunction: null
      });
    }, zn = (s) => ({
      count: s.count,
      deleteScheduled: s.deleteScheduled,
      preservePointerOnDelete: s.preservePointerOnDelete,
      ptr: s.ptr,
      ptrType: s.ptrType,
      smartPtr: s.smartPtr,
      smartPtrType: s.smartPtrType
    }), Ke = (s) => {
      function l(d) {
        return d.$$.ptrType.registeredClass.name;
      }
      He(l(s) + " instance already deleted");
    }, je = false, Ct = (s) => {
    }, Rn = (s) => {
      s.smartPtr ? s.smartPtrType.rawDestructor(s.smartPtr) : s.ptrType.registeredClass.rawDestructor(s.ptr);
    }, _n = (s) => {
      s.count.value -= 1;
      var l = s.count.value === 0;
      l && Rn(s);
    }, Yr = (s, l, d) => {
      if (l === d) return s;
      if (d.baseClass === void 0) return null;
      var p = Yr(s, l, d.baseClass);
      return p === null ? null : d.downcast(p);
    }, jn = {}, fr = {}, Vi = (s, l) => {
      for (l === void 0 && He("ptr should not be undefined"); s.baseClass; ) l = s.upcast(l), s = s.baseClass;
      return l;
    }, Mr = (s, l) => (l = Vi(s, l), fr[l]), Ls = class extends Error {
      constructor(l) {
        super(l), this.name = "InternalError";
      }
    }, jr = (s) => {
      throw new Ls(s);
    }, ui = (s, l) => {
      (!l.ptrType || !l.ptr) && jr("makeClassHandle requires ptr and ptrType");
      var d = !!l.smartPtrType, p = !!l.smartPtr;
      return d !== p && jr("Both smartPtrType and smartPtr must be specified"), l.count = {
        value: 1
      }, tr(Object.create(s, {
        $$: {
          value: l,
          writable: true
        }
      }));
    };
    function Os(s) {
      var l = this.getPointee(s);
      if (!l) return this.destructor(s), null;
      var d = Mr(this.registeredClass, l);
      if (d !== void 0) {
        if (d.$$.count.value === 0) return d.$$.ptr = l, d.$$.smartPtr = s, d.clone();
        var p = d.clone();
        return this.destructor(s), p;
      }
      function w() {
        return this.isSmartPointer ? ui(this.registeredClass.instancePrototype, {
          ptrType: this.pointeeType,
          ptr: l,
          smartPtrType: this,
          smartPtr: s
        }) : ui(this.registeredClass.instancePrototype, {
          ptrType: this,
          ptr: s
        });
      }
      var _ = this.registeredClass.getActualType(l), C = jn[_];
      if (!C) return w.call(this);
      var D;
      this.isConst ? D = C.constPointerType : D = C.pointerType;
      var B = Yr(l, this.registeredClass, D.registeredClass);
      return B === null ? w.call(this) : this.isSmartPointer ? ui(D.registeredClass.instancePrototype, {
        ptrType: D,
        ptr: B,
        smartPtrType: this,
        smartPtr: s
      }) : ui(D.registeredClass.instancePrototype, {
        ptrType: D,
        ptr: B
      });
    }
    var tr = (s) => globalThis.FinalizationRegistry ? (je = new FinalizationRegistry((l) => {
      console.warn(l.leakWarning), _n(l.$$);
    }), tr = (l) => {
      var d = l.$$, p = !!d.smartPtr;
      if (p) {
        var w = {
          $$: d
        }, _ = d.ptrType.registeredClass, C = new Error(`Embind found a leaked C++ instance ${_.name} <${Ve(d.ptr)}>.
We'll free it automatically in this case, but this functionality is not reliable across various environments.
Make sure to invoke .delete() manually once you're done with the instance instead.
Originally allocated`);
        "captureStackTrace" in Error && Error.captureStackTrace(C, Os), w.leakWarning = C.stack.replace(/^Error: /, ""), je.register(l, w, l);
      }
      return l;
    }, Ct = (l) => je.unregister(l), tr(s)) : (tr = (l) => l, s), Ko = () => {
      let s = di.prototype;
      Object.assign(s, {
        isAliasOf(d) {
          if (!(this instanceof di) || !(d instanceof di)) return false;
          var p = this.$$.ptrType.registeredClass, w = this.$$.ptr;
          d.$$ = d.$$;
          for (var _ = d.$$.ptrType.registeredClass, C = d.$$.ptr; p.baseClass; ) w = p.upcast(w), p = p.baseClass;
          for (; _.baseClass; ) C = _.upcast(C), _ = _.baseClass;
          return p === _ && w === C;
        },
        clone() {
          if (this.$$.ptr || Ke(this), this.$$.preservePointerOnDelete) return this.$$.count.value += 1, this;
          var d = tr(Object.create(Object.getPrototypeOf(this), {
            $$: {
              value: zn(this.$$)
            }
          }));
          return d.$$.count.value += 1, d.$$.deleteScheduled = false, d;
        },
        delete() {
          this.$$.ptr || Ke(this), this.$$.deleteScheduled && !this.$$.preservePointerOnDelete && He("Object already scheduled for deletion"), Ct(this), _n(this.$$), this.$$.preservePointerOnDelete || (this.$$.smartPtr = void 0, this.$$.ptr = void 0);
        },
        isDeleted() {
          return !this.$$.ptr;
        },
        deleteLater() {
          return this.$$.ptr || Ke(this), this.$$.deleteScheduled && !this.$$.preservePointerOnDelete && He("Object already scheduled for deletion"), this.$$.deleteScheduled = true, this;
        }
      });
      const l = Symbol.dispose;
      l && (s[l] = s.delete);
    };
    function di() {
    }
    var Fs = (s, l) => Object.defineProperty(l, "name", {
      value: s
    }), fc = (s, l, d) => {
      if (s[l].overloadTable === void 0) {
        var p = s[l];
        s[l] = function(...w) {
          return s[l].overloadTable.hasOwnProperty(w.length) || He(`Function '${d}' called with an invalid number of arguments (${w.length}) - expects one of (${s[l].overloadTable})!`), s[l].overloadTable[w.length].apply(this, w);
        }, s[l].overloadTable = [], s[l].overloadTable[p.argCount] = p;
      }
    }, Yi = (s, l, d) => {
      n.hasOwnProperty(s) ? ((d === void 0 || n[s].overloadTable !== void 0 && n[s].overloadTable[d] !== void 0) && He(`Cannot register public name '${s}' twice`), fc(n, s, s), n[s].overloadTable.hasOwnProperty(d) && He(`Cannot register multiple overloads of a function with the same number of arguments (${d})!`), n[s].overloadTable[d] = l) : (n[s] = l, n[s].argCount = d);
    }, Vf = 48, Yf = 57, jf = (s) => {
      T(typeof s == "string"), s = s.replace(/[^a-zA-Z0-9_]/g, "$");
      var l = s.charCodeAt(0);
      return l >= Vf && l <= Yf ? `_${s}` : s;
    };
    function Gf(s, l, d, p, w, _, C, D) {
      this.name = s, this.constructor = l, this.instancePrototype = d, this.rawDestructor = p, this.baseClass = w, this.getActualType = _, this.upcast = C, this.downcast = D, this.pureVirtualFunctions = [];
    }
    var Ds = (s, l, d) => {
      for (; l !== d; ) l.upcast || He(`Expected null or instance of ${d.name}, got an instance of ${l.name}`), s = l.upcast(s), l = l.baseClass;
      return s;
    };
    function Xf(s, l) {
      if (l === null) return this.isReference && He(`null is not a valid ${this.name}`), 0;
      l.$$ || He(`Cannot pass "${Et(l)}" as a ${this.name}`), l.$$.ptr || He(`Cannot pass deleted object as a pointer of type ${this.name}`);
      var d = l.$$.ptrType.registeredClass, p = Ds(l.$$.ptr, d, this.registeredClass);
      return p;
    }
    function Kf(s, l) {
      var d;
      if (l === null) return this.isReference && He(`null is not a valid ${this.name}`), this.isSmartPointer ? (d = this.rawConstructor(), s !== null && s.push(this.rawDestructor, d), d) : 0;
      (!l || !l.$$) && He(`Cannot pass "${Et(l)}" as a ${this.name}`), l.$$.ptr || He(`Cannot pass deleted object as a pointer of type ${this.name}`), !this.isConst && l.$$.ptrType.isConst && He(`Cannot convert argument of type ${l.$$.smartPtrType ? l.$$.smartPtrType.name : l.$$.ptrType.name} to parameter type ${this.name}`);
      var p = l.$$.ptrType.registeredClass;
      if (d = Ds(l.$$.ptr, p, this.registeredClass), this.isSmartPointer) switch (l.$$.smartPtr === void 0 && He("Passing raw pointer to smart pointer is illegal"), this.sharingPolicy) {
        case 0:
          l.$$.smartPtrType === this ? d = l.$$.smartPtr : He(`Cannot convert argument of type ${l.$$.smartPtrType ? l.$$.smartPtrType.name : l.$$.ptrType.name} to parameter type ${this.name}`);
          break;
        case 1:
          d = l.$$.smartPtr;
          break;
        case 2:
          if (l.$$.smartPtrType === this) d = l.$$.smartPtr;
          else {
            var w = l.clone();
            d = this.rawShare(d, Gn.toHandle(() => w.delete())), s !== null && s.push(this.rawDestructor, d);
          }
          break;
        default:
          He("Unsupported sharing policy");
      }
      return d;
    }
    function Jf(s, l) {
      if (l === null) return this.isReference && He(`null is not a valid ${this.name}`), 0;
      l.$$ || He(`Cannot pass "${Et(l)}" as a ${this.name}`), l.$$.ptr || He(`Cannot pass deleted object as a pointer of type ${this.name}`), l.$$.ptrType.isConst && He(`Cannot convert argument of type ${l.$$.ptrType.name} to parameter type ${this.name}`);
      var d = l.$$.ptrType.registeredClass, p = Ds(l.$$.ptr, d, this.registeredClass);
      return p;
    }
    function Ns(s) {
      return this.fromWireType(Y[s >> 2]);
    }
    var Zf = () => {
      Object.assign(Us.prototype, {
        getPointee(s) {
          return this.rawGetPointee && (s = this.rawGetPointee(s)), s;
        },
        destructor(s) {
          var _a3;
          (_a3 = this.rawDestructor) == null ? void 0 : _a3.call(this, s);
        },
        readValueFromPointer: Ns,
        fromWireType: Os
      });
    };
    function Us(s, l, d, p, w, _, C, D, B, le, Te) {
      this.name = s, this.registeredClass = l, this.isReference = d, this.isConst = p, this.isSmartPointer = w, this.pointeeType = _, this.sharingPolicy = C, this.rawGetPointee = D, this.rawConstructor = B, this.rawShare = le, this.rawDestructor = Te, !w && l.baseClass === void 0 ? p ? (this.toWireType = Xf, this.destructorFunction = null) : (this.toWireType = Jf, this.destructorFunction = null) : this.toWireType = Kf;
    }
    var hc = (s, l, d) => {
      n.hasOwnProperty(s) || jr("Replacing nonexistent public symbol"), n[s].overloadTable !== void 0 && d !== void 0 ? n[s].overloadTable[d] = l : (n[s] = l, n[s].argCount = d);
    }, pc = [], Qf = (s) => {
      var l = pc[s];
      return l || (pc[s] = l = oa.get(s)), T(oa.get(s) == l, "JavaScript-side Wasm function table mirror is out of date!"), l;
    }, br = (s, l, d = false) => {
      T(!d, "Async bindings are only supported with JSPI."), s = F(s);
      function p() {
        var _ = Qf(l);
        return _;
      }
      var w = p();
      return typeof w != "function" && He(`unknown function pointer with signature ${s}: ${l}`), w;
    };
    class eh extends Error {
    }
    var mc = (s) => {
      var l = Tc(s), d = F(l);
      return Cr(l), d;
    }, fi = (s, l) => {
      var d = [], p = {};
      function w(_) {
        if (!p[_] && !Ye[_]) {
          if (ut[_]) {
            ut[_].forEach(w);
            return;
          }
          d.push(_), p[_] = true;
        }
      }
      throw l.forEach(w), new eh(`${s}: ` + d.map(mc).join([
        ", "
      ]));
    }, wr = (s, l, d) => {
      s.forEach((D) => ut[D] = l);
      function p(D) {
        var B = d(D);
        B.length !== s.length && jr("Mismatched type converter count");
        for (var le = 0; le < s.length; ++le) ft(s[le], B[le]);
      }
      var w = new Array(l.length), _ = [], C = 0;
      for (let [D, B] of l.entries()) Ye.hasOwnProperty(B) ? w[D] = Ye[B] : (_.push(B), ye.hasOwnProperty(B) || (ye[B] = []), ye[B].push(() => {
        w[D] = Ye[B], ++C, C === _.length && p(w);
      }));
      _.length === 0 && p(w);
    }, th = (s, l, d, p, w, _, C, D, B, le, Te, Be, Ue) => {
      Te = F(Te), _ = br(w, _), D && (D = br(C, D)), le && (le = br(B, le)), Ue = br(Be, Ue);
      var Ee = jf(Te);
      Yi(Ee, function() {
        fi(`Cannot construct ${Te} due to unbound types`, [
          p
        ]);
      }), wr([
        s,
        l,
        d
      ], p ? [
        p
      ] : [], (Ge) => {
        var _a3;
        Ge = Ge[0];
        var ht, Rt;
        p ? (ht = Ge.registeredClass, Rt = ht.instancePrototype) : Rt = di.prototype;
        var _t = Fs(Te, function(...pi) {
          if (Object.getPrototypeOf(this) !== Ft) throw new Tt(`Use 'new' to construct ${Te}`);
          if (Yt.constructor_body === void 0) throw new Tt(`${Te} has no accessible constructor`);
          var ji = Yt.constructor_body[pi.length];
          if (ji === void 0) throw new Tt(`Tried to invoke ctor of ${Te} with invalid number of parameters (${pi.length}) - expected (${Object.keys(Yt.constructor_body).toString()}) parameters instead!`);
          return ji.apply(this, pi);
        }), Ft = Object.create(Rt, {
          constructor: {
            value: _t
          }
        });
        _t.prototype = Ft;
        var Yt = new Gf(Te, _t, Ft, Ue, ht, _, D, le);
        Yt.baseClass && ((_a3 = Yt.baseClass).__derivedClasses ?? (_a3.__derivedClasses = []), Yt.baseClass.__derivedClasses.push(Yt));
        var gn = new Us(Te, Yt, true, false, false), On = new Us(Te + "*", Yt, false, false, false), Kt = new Us(Te + " const*", Yt, false, true, false);
        return jn[s] = {
          pointerType: On,
          constPointerType: Kt
        }, hc(Ee, _t), [
          gn,
          On,
          Kt
        ];
      });
    }, Jo = (s, l) => {
      for (var d = [], p = 0; p < s; p++) d.push(Y[l + p * 4 >> 2]);
      return d;
    }, Zo = (s) => {
      for (; s.length; ) {
        var l = s.pop(), d = s.pop();
        d(l);
      }
    };
    function gc(s) {
      for (var l = 1; l < s.length; ++l) if (s[l] !== null && s[l].destructorFunction === void 0) return true;
      return false;
    }
    function nh(s, l, d, p, w) {
      if (s < l || s > d) {
        var _ = l == d ? l : `${l} to ${d}`;
        w(`function ${p} called with ${s} arguments, expected ${_}`);
      }
    }
    function rh(s, l, d, p) {
      var w = gc(s), _ = s.length - 2, C = [], D = [
        "fn"
      ];
      l && D.push("thisWired");
      for (var B = 0; B < _; ++B) C.push(`arg${B}`), D.push(`arg${B}Wired`);
      C = C.join(","), D = D.join(",");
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
      for (var B = 0; B < _; ++B) {
        var Ue = `toArg${B}Wire`;
        le += `var arg${B}Wired = ${Ue}(${Te}, arg${B});
`, Be.push(Ue);
      }
      if (le += (d || p ? "var rv = " : "") + `invoker(${D});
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
    function ih(s) {
      for (var l = s.length - 2, d = s.length - 1; d >= 2 && s[d].optional; --d) l--;
      return l;
    }
    function Qo(s, l, d, p, w, _) {
      var C = l.length;
      C < 2 && He("argTypes array size mismatch! Must at least get return value and 'this' types!"), T(!_, "Async bindings are only supported with JSPI.");
      for (var D = l[1] !== null && d !== null, B = gc(l), le = !l[0].isVoid, Te = C - 2, Be = ih(l), Ue = l[0], Ee = l[1], Ge = [
        s,
        He,
        p,
        w,
        Zo,
        Ue.fromWireType.bind(Ue),
        Ee == null ? void 0 : Ee.toWireType.bind(Ee)
      ], ht = 2; ht < C; ++ht) {
        var Rt = l[ht];
        Ge.push(Rt.toWireType.bind(Rt));
      }
      if (!B) for (var ht = D ? 1 : 2; ht < l.length; ++ht) l[ht].destructorFunction !== null && Ge.push(l[ht].destructorFunction);
      Ge.push(nh, Be, Te);
      var Ft = rh(l, D, le, _)(...Ge);
      return Fs(s, Ft);
    }
    var sh = (s, l, d, p, w, _) => {
      T(l > 0);
      var C = Jo(l, d);
      w = br(p, w), wr([], [
        s
      ], (D) => {
        D = D[0];
        var B = `constructor ${D.name}`;
        if (D.registeredClass.constructor_body === void 0 && (D.registeredClass.constructor_body = []), D.registeredClass.constructor_body[l - 1] !== void 0) throw new Tt(`Cannot register multiple constructors with identical number of parameters (${l - 1}) for class '${D.name}'! Overload resolution is currently only performed using the parameter count, not actual type info!`);
        return D.registeredClass.constructor_body[l - 1] = () => {
          fi(`Cannot construct ${D.name} due to unbound types`, C);
        }, wr([], C, (le) => (le.splice(1, 0, null), D.registeredClass.constructor_body[l - 1] = Qo(B, le, null, w, _), [])), [];
      });
    }, vc = (s) => {
      s = s.trim();
      const l = s.indexOf("(");
      return l === -1 ? s : (T(s.endsWith(")"), "Parentheses for argument names should match."), s.slice(0, l));
    }, oh = (s, l, d, p, w, _, C, D, B, le) => {
      var Te = Jo(d, p);
      l = F(l), l = vc(l), _ = br(w, _, B), wr([], [
        s
      ], (Be) => {
        Be = Be[0];
        var Ue = `${Be.name}.${l}`;
        l.startsWith("@@") && (l = Symbol[l.substring(2)]), D && Be.registeredClass.pureVirtualFunctions.push(l);
        function Ee() {
          fi(`Cannot call ${Ue} due to unbound types`, Te);
        }
        var Ge = Be.registeredClass.instancePrototype, ht = Ge[l];
        return ht === void 0 || ht.overloadTable === void 0 && ht.className !== Be.name && ht.argCount === d - 2 ? (Ee.argCount = d - 2, Ee.className = Be.name, Ge[l] = Ee) : (fc(Ge, l, Ue), Ge[l].overloadTable[d - 2] = Ee), wr([], Te, (Rt) => {
          var _t = Qo(Ue, Rt, Be, _, C, B);
          return Ge[l].overloadTable === void 0 ? (_t.argCount = d - 2, Ge[l] = _t) : Ge[l].overloadTable[d - 2] = _t, [];
        }), [];
      });
    }, yc = (s, l, d) => (s instanceof Object || He(`${d} with invalid "this": ${s}`), s instanceof l.registeredClass.constructor || He(`${d} incompatible with "this" of type ${s.constructor.name}`), s.$$.ptr || He(`cannot call emscripten binding method ${d} on deleted object`), Ds(s.$$.ptr, s.$$.ptrType.registeredClass, l.registeredClass)), ah = (s, l, d, p, w, _, C, D, B, le) => {
      l = F(l), w = br(p, w), wr([], [
        s
      ], (Te) => {
        Te = Te[0];
        var Be = `${Te.name}.${l}`, Ue = {
          get() {
            fi(`Cannot access ${Be} due to unbound types`, [
              d,
              C
            ]);
          },
          enumerable: true,
          configurable: true
        };
        return B ? Ue.set = () => fi(`Cannot access ${Be} due to unbound types`, [
          d,
          C
        ]) : Ue.set = (Ee) => He(Be + " is a read-only property"), Object.defineProperty(Te.registeredClass.instancePrototype, l, Ue), wr([], B ? [
          d,
          C
        ] : [
          d
        ], (Ee) => {
          var Ge = Ee[0], ht = {
            get() {
              var _t = yc(this, Te, Be + " getter");
              return Ge.fromWireType(w(_, _t));
            },
            enumerable: true
          };
          if (B) {
            B = br(D, B);
            var Rt = Ee[1];
            ht.set = function(_t) {
              var Ft = yc(this, Te, Be + " setter"), Yt = [];
              B(le, Ft, Rt.toWireType(Yt, _t)), Zo(Yt);
            };
          }
          return Object.defineProperty(Te.registeredClass.instancePrototype, l, ht), [];
        }), [];
      });
    }, lh = (s, l, d) => {
      s = F(s), wr([], [
        l
      ], (p) => (p = p[0], n[s] = p.fromWireType(d), []));
    }, bc = [], nr = [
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
    ], ea = (s) => {
      s > 9 && --nr[s + 1] === 0 && (T(nr[s] !== void 0, "Decref for unallocated handle."), nr[s], nr[s] = void 0, bc.push(s));
    }, Gn = {
      toValue: (s) => (s || He(`Cannot use deleted val. handle = ${s}`), T(s === 2 || nr[s] !== void 0 && s % 2 === 0, `invalid handle: ${s}`), nr[s]),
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
            const l = bc.pop() || nr.length;
            return nr[l] = s, nr[l + 1] = 1, l;
          }
        }
      }
    }, ch = {
      name: "emscripten::val",
      fromWireType: (s) => {
        var l = Gn.toValue(s);
        return ea(s), l;
      },
      toWireType: (s, l) => Gn.toHandle(l),
      readValueFromPointer: Ns,
      destructorFunction: null
    }, uh = (s) => ft(s, ch), ta = (s, l, d) => {
      switch (l) {
        case 1:
          return d ? function(p) {
            return this.fromWireType(Le[p]);
          } : function(p) {
            return this.fromWireType(Ne[p]);
          };
        case 2:
          return d ? function(p) {
            return this.fromWireType(Q[p >> 1]);
          } : function(p) {
            return this.fromWireType(ae[p >> 1]);
          };
        case 4:
          return d ? function(p) {
            return this.fromWireType(re[p >> 2]);
          } : function(p) {
            return this.fromWireType(Y[p >> 2]);
          };
        default:
          throw new TypeError(`invalid integer width (${l}): ${s}`);
      }
    };
    function dh(s) {
      return s === 0 ? "object" : s === 1 ? "number" : "string";
    }
    var fh = (s, l, d, p, w) => {
      l = F(l);
      const _ = dh(w);
      switch (_) {
        case "object": {
          let le = function() {
          };
          le.values = {}, ft(s, {
            name: l,
            constructor: le,
            valueType: _,
            fromWireType: function(Te) {
              return this.constructor.values[Te];
            },
            toWireType: (Te, Be) => Be.value,
            readValueFromPointer: ta(l, d, p),
            destructorFunction: null
          }), Yi(l, le);
          break;
        }
        case "number": {
          var C = {};
          ft(s, {
            name: l,
            keysMap: C,
            valueType: _,
            fromWireType: (le) => le,
            toWireType: (le, Te) => Te,
            readValueFromPointer: ta(l, d, p),
            destructorFunction: null
          }), Yi(l, C), delete n[l].argCount;
          break;
        }
        case "string": {
          var D = {}, B = {}, C = {};
          ft(s, {
            name: l,
            valuesMap: D,
            reverseMap: B,
            keysMap: C,
            valueType: _,
            fromWireType: function(Te) {
              return this.reverseMap[Te];
            },
            toWireType: function(Te, Be) {
              return this.valuesMap[Be];
            },
            readValueFromPointer: ta(l, d, p),
            destructorFunction: null
          }), Yi(l, C), delete n[l].argCount;
          break;
        }
      }
    }, wc = (s, l) => {
      var d = Ye[s];
      return d === void 0 && He(`${l} has unknown type ${mc(s)}`), d;
    }, hh = (s, l, d) => {
      var p = wc(s, "enum");
      switch (l = F(l), p.valueType) {
        case "object": {
          var w = p.constructor, _ = Object.create(p.constructor.prototype, {
            value: {
              value: d
            },
            constructor: {
              value: Fs(`${p.name}_${l}`, function() {
              })
            }
          });
          w.values[d] = _, w[l] = _;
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
    }, ph = (s, l) => {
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
    }, mh = (s, l, d) => {
      l = F(l), ft(s, {
        name: l,
        fromWireType: (p) => p,
        toWireType: (p, w) => {
          if (typeof w != "number" && typeof w != "boolean") throw new TypeError(`Cannot convert ${Et(w)} to ${l}`);
          return w;
        },
        readValueFromPointer: ph(l, d),
        destructorFunction: null
      });
    }, gh = (s, l, d, p, w, _, C, D) => {
      var B = Jo(l, d);
      s = F(s), s = vc(s), w = br(p, w, C), Yi(s, function() {
        fi(`Cannot call ${s} due to unbound types`, B);
      }, l - 1), wr([], B, (le) => {
        var Te = [
          le[0],
          null
        ].concat(le.slice(1));
        return hc(s, Qo(s, Te, null, w, _, C), l - 1), [];
      });
    }, vh = (s, l, d, p, w) => {
      l = F(l);
      const _ = p === 0;
      let C = (B) => B;
      if (_) {
        var D = 32 - 8 * d;
        C = (B) => B << D >>> D, w = C(w);
      }
      ft(s, {
        name: l,
        fromWireType: C,
        toWireType: (B, le) => {
          if (typeof le != "number" && typeof le != "boolean") throw new TypeError(`Cannot convert "${Et(le)}" to ${l}`);
          return mn(l, le, p, w), le;
        },
        readValueFromPointer: Zt(l, d, p !== 0),
        destructorFunction: null
      });
    }, yh = (s, l, d) => {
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
      function _(C) {
        var D = Y[C >> 2], B = Y[C + 4 >> 2];
        return new w(Le.buffer, B, D);
      }
      d = F(d), ft(s, {
        name: d,
        fromWireType: _,
        readValueFromPointer: _
      }, {
        ignoreDuplicateRegistrations: true
      });
    }, bh = (s, l, d) => (T(typeof d == "number", "stringToUTF8(str, outPtr, maxBytesToWrite) is missing the third parameter that specifies the length of the output buffer!"), wn(s, Ne, l, d)), wh = (s, l) => {
      l = F(l), ft(s, {
        name: l,
        fromWireType(d) {
          var p = Y[d >> 2], w = d + 4, _;
          return _ = rt(w, p, true), Cr(d), _;
        },
        toWireType(d, p) {
          p instanceof ArrayBuffer && (p = new Uint8Array(p));
          var w, _ = typeof p == "string";
          _ || ArrayBuffer.isView(p) && p.BYTES_PER_ELEMENT == 1 || He("Cannot pass non-string to std::string"), _ ? w = Xt(p) : w = p.length;
          var C = ra(4 + w + 1), D = C + 4;
          return Y[C >> 2] = w, _ ? bh(p, D, w + 1) : Ne.set(p, D), d !== null && d.push(Cr, C), C;
        },
        readValueFromPointer: Ns,
        destructorFunction(d) {
          Cr(d);
        }
      });
    }, kc = globalThis.TextDecoder ? new TextDecoder("utf-16le") : void 0, kh = (s, l, d) => {
      T(s % 2 == 0, "Pointer passed to UTF16ToString must be aligned to two bytes!");
      var p = s >> 1, w = Me(ae, p, l / 2, d);
      if (w - p > 16 && kc) return kc.decode(ae.subarray(p, w));
      for (var _ = "", C = p; C < w; ++C) {
        var D = ae[C];
        _ += String.fromCharCode(D);
      }
      return _;
    }, _h = (s, l, d) => {
      if (T(l % 2 == 0, "Pointer passed to stringToUTF16 must be aligned to two bytes!"), T(typeof d == "number", "stringToUTF16(str, outPtr, maxBytesToWrite) is missing the third parameter that specifies the length of the output buffer!"), d ?? (d = 2147483647), d < 2) return 0;
      d -= 2;
      for (var p = l, w = d < s.length * 2 ? d / 2 : s.length, _ = 0; _ < w; ++_) {
        var C = s.charCodeAt(_);
        Q[l >> 1] = C, l += 2;
      }
      return Q[l >> 1] = 0, l - p;
    }, Sh = (s) => s.length * 2, xh = (s, l, d) => {
      T(s % 4 == 0, "Pointer passed to UTF32ToString must be aligned to four bytes!");
      for (var p = "", w = s >> 2, _ = 0; !(_ >= l / 4); _++) {
        var C = Y[w + _];
        if (!C && !d) break;
        p += String.fromCodePoint(C);
      }
      return p;
    }, Th = (s, l, d) => {
      if (T(l % 4 == 0, "Pointer passed to stringToUTF32 must be aligned to four bytes!"), T(typeof d == "number", "stringToUTF32(str, outPtr, maxBytesToWrite) is missing the third parameter that specifies the length of the output buffer!"), d ?? (d = 2147483647), d < 4) return 0;
      for (var p = l, w = p + d - 4, _ = 0; _ < s.length; ++_) {
        var C = s.codePointAt(_);
        if (C > 65535 && _++, re[l >> 2] = C, l += 4, l + 4 > w) break;
      }
      return re[l >> 2] = 0, l - p;
    }, Eh = (s) => {
      for (var l = 0, d = 0; d < s.length; ++d) {
        var p = s.codePointAt(d);
        p > 65535 && d++, l += 4;
      }
      return l;
    }, Ah = (s, l, d) => {
      d = F(d);
      var p, w, _;
      l === 2 ? (p = kh, w = _h, _ = Sh) : (T(l === 4, "only 2-byte and 4-byte strings are currently supported"), p = xh, w = Th, _ = Eh), ft(s, {
        name: d,
        fromWireType: (C) => {
          var D = Y[C >> 2], B = p(C + 4, D * l, true);
          return Cr(C), B;
        },
        toWireType: (C, D) => {
          typeof D != "string" && He(`Cannot pass non-string to C++ string type ${d}`);
          var B = _(D), le = ra(4 + B + l);
          return Y[le >> 2] = B / l, w(D, le + 4, B + l), C !== null && C.push(Cr, le), le;
        },
        readValueFromPointer: Ns,
        destructorFunction(C) {
          Cr(C);
        }
      });
    }, Ph = (s, l) => {
      l = F(l), ft(s, {
        isVoid: true,
        name: l,
        fromWireType: () => {
        },
        toWireType: (d, p) => {
        }
      });
    }, na = [], Mh = (s) => {
      var l = na.length;
      return na.push(s), l;
    }, Ch = (s, l) => {
      for (var d = new Array(s), p = 0; p < s; ++p) d[p] = wc(Y[l + p * 4 >> 2], `parameter ${p}`);
      return d;
    }, Rh = (s, l, d) => {
      var p = [], w = s(p, d);
      return p.length && (Y[l >> 2] = Gn.toHandle(p)), w;
    }, Ih = {}, _c = (s) => {
      var l = Ih[s];
      return l === void 0 ? F(s) : l;
    }, Lh = (s, l, d) => {
      var p = 8, [w, ..._] = Ch(s, l), C = w.toWireType.bind(w), D = _.map((Ee) => Ee.readValueFromPointer.bind(Ee));
      s--;
      var B = {
        toValue: Gn.toValue
      }, le = D.map((Ee, Ge) => {
        var ht = `argFromPtr${Ge}`;
        return B[ht] = Ee, `${ht}(args${Ge ? "+" + Ge * p : ""})`;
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
          B.getStringOrSymbol = _c, Te = "toValue(handle)[getStringOrSymbol(methodName)]";
          break;
      }
      Te += `(${le})`, w.isVoid || (B.toReturnWire = C, B.emval_returnValue = Rh, Te = `return emval_returnValue(toReturnWire, destructorsRef, ${Te})`), Te = `return function (handle, methodName, destructorsRef, args) {
${Te}
}`;
      var Be = new Function(Object.keys(B), Te)(...Object.values(B)), Ue = `methodCaller<(${_.map((Ee) => Ee.name)}) => ${w.name}>`;
      return Mh(Fs(Ue, Be));
    }, Oh = (s) => {
      s > 9 && (nr[s + 1] += 1);
    }, Fh = (s, l, d, p, w) => na[s](l, d, p, w), Dh = () => Gn.toHandle([]), Nh = (s) => Gn.toHandle(_c(s)), Uh = () => Gn.toHandle({}), Bh = (s) => {
      var l = Gn.toValue(s);
      Zo(l), ea(s);
    }, $h = (s, l, d) => {
      s = Gn.toValue(s), l = Gn.toValue(l), d = Gn.toValue(d), s[l] = d;
    }, Wh = () => Date.now(), zh = () => 2147483648, Hh = (s, l) => (T(l, "alignment argument is required"), Math.ceil(s / l) * l), qh = (s) => {
      var l = Bs.buffer.byteLength, d = (s - l + 65535) / 65536 | 0;
      try {
        return Bs.grow(d), oe(), 1;
      } catch (p) {
        L(`growMemory: Attempted to grow heap from ${l} bytes to ${s} bytes, but got error: ${p}`);
      }
    }, Vh = (s) => {
      var l = Ne.length;
      s >>>= 0, T(s > l);
      var d = zh();
      if (s > d) return L(`Cannot enlarge memory, requested ${s} bytes, but the limit is ${d} bytes!`), false;
      for (var p = 1; p <= 4; p *= 2) {
        var w = l * (1 + 0.2 / p);
        w = Math.min(w, s + 100663296);
        var _ = Math.min(d, Hh(Math.max(s, w), 65536)), C = qh(_);
        if (C) return true;
      }
      return L(`Failed to grow the heap from ${l} bytes to ${_} bytes, not enough memory!`), false;
    }, Sc = 0, xc = () => ze || Sc > 0, Yh = (s) => {
      var _a3;
      xc() || ((_a3 = n.onExit) == null ? void 0 : _a3.call(n, s), N = true), f(s, new U(s));
    }, jh = (s, l) => {
      if (hp(), xc() && !l) {
        var d = `program exited (with status: ${s}), but keepRuntimeAlive() is set (counter=${Sc}) due to an async operation, so halting execution but not exiting the runtime or preventing further async execution (you can use emscripten_force_exit, if you want to force a true shutdown)`;
        me == null ? void 0 : me(d), L(d);
      }
      Yh(s);
    }, Gh = jh;
    function Xh(s) {
      try {
        var l = kt.getStreamFromFD(s);
        return g.close(l), 0;
      } catch (d) {
        if (typeof g > "u" || d.name !== "ErrnoError") throw d;
        return d.errno;
      }
    }
    var Kh = (s, l, d, p) => {
      for (var w = 0, _ = 0; _ < d; _++) {
        var C = Y[l >> 2], D = Y[l + 4 >> 2];
        l += 8;
        var B = g.read(s, Le, C, D, p);
        if (B < 0) return -1;
        if (w += B, B < D) break;
      }
      return w;
    };
    function Jh(s, l, d, p) {
      try {
        var w = kt.getStreamFromFD(s), _ = Kh(w, l, d);
        return Y[p >> 2] = _, 0;
      } catch (C) {
        if (typeof g > "u" || C.name !== "ErrnoError") throw C;
        return C.errno;
      }
    }
    var Zh = 9007199254740992, Qh = -9007199254740992, ep = (s) => s < Qh || s > Zh ? NaN : Number(s);
    function tp(s, l, d, p) {
      l = ep(l);
      try {
        if (isNaN(l)) return 61;
        var w = kt.getStreamFromFD(s);
        return g.llseek(w, l, d), Ie[p >> 3] = BigInt(w.position), w.getdents && l === 0 && d === 0 && (w.getdents = null), 0;
      } catch (_) {
        if (typeof g > "u" || _.name !== "ErrnoError") throw _;
        return _.errno;
      }
    }
    var np = (s, l, d, p) => {
      for (var w = 0, _ = 0; _ < d; _++) {
        var C = Y[l >> 2], D = Y[l + 4 >> 2];
        l += 8;
        var B = g.write(s, Le, C, D, p);
        if (B < 0) return -1;
        if (w += B, B < D) break;
      }
      return w;
    };
    function rp(s, l, d, p) {
      try {
        var w = kt.getStreamFromFD(s), _ = np(w, l, d);
        return Y[p >> 2] = _, 0;
      } catch (C) {
        if (typeof g > "u" || C.name !== "ErrnoError") throw C;
        return C.errno;
      }
    }
    var ip = (...s) => g.createPath(...s), sp = (...s) => g.unlink(...s), op = (...s) => g.createLazyFile(...s), ap = (...s) => g.createDevice(...s);
    g.createPreloadedFile = Cn, g.preloadFile = Mt, g.staticInit(), Ko(), Zf(), T(nr.length === 5 * 2);
    {
      if (n.noExitRuntime && (ze = n.noExitRuntime), n.preloadPlugins && (wt = n.preloadPlugins), n.print && (A = n.print), n.printErr && (L = n.printErr), n.wasmBinary && (E = n.wasmBinary), up(), n.arguments && n.arguments, n.thisProgram && n.thisProgram, T(typeof n.memoryInitializerPrefixURL > "u", "Module.memoryInitializerPrefixURL option was removed, use Module.locateFile instead"), T(typeof n.pthreadMainPrefixURL > "u", "Module.pthreadMainPrefixURL option was removed, use Module.locateFile instead"), T(typeof n.cdInitializerPrefixURL > "u", "Module.cdInitializerPrefixURL option was removed, use Module.locateFile instead"), T(typeof n.filePackagePrefixURL > "u", "Module.filePackagePrefixURL option was removed, use Module.locateFile instead"), T(typeof n.read > "u", "Module.read option was removed"), T(typeof n.readAsync > "u", "Module.readAsync option was removed (modify readAsync in JS)"), T(typeof n.readBinary > "u", "Module.readBinary option was removed (modify readBinary in JS)"), T(typeof n.setWindowTitle > "u", "Module.setWindowTitle option was removed (modify emscripten_set_window_title in JS)"), T(typeof n.TOTAL_MEMORY > "u", "Module.TOTAL_MEMORY has been renamed Module.INITIAL_MEMORY"), T(typeof n.ENVIRONMENT > "u", "Module.ENVIRONMENT has been deprecated. To force the environment, use the ENVIRONMENT compile-time option (for example, -sENVIRONMENT=web or -sENVIRONMENT=node)"), T(typeof n.STACK_SIZE > "u", "STACK_SIZE can no longer be set at runtime.  Use -sSTACK_SIZE at link time"), T(typeof n.wasmMemory > "u", "Use of `wasmMemory` detected.  Use -sIMPORTED_MEMORY to define wasmMemory externally"), T(typeof n.INITIAL_MEMORY > "u", "Detected runtime INITIAL_MEMORY setting.  Use -sIMPORTED_MEMORY to define wasmMemory dynamically"), n.preInit) for (typeof n.preInit == "function" && (n.preInit = [
        n.preInit
      ]); n.preInit.length > 0; ) n.preInit.shift()();
      W("preInit");
    }
    n.addRunDependency = gt, n.removeRunDependency = Xe, n.FS_preloadFile = Mt, n.FS_unlink = sp, n.FS_createPath = ip, n.FS_createDevice = ap, n.FS = g, n.FS_createDataFile = yr, n.FS_createLazyFile = op;
    var lp = [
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
    lp.forEach(ee);
    var cp = [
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
    cp.forEach(fe);
    function up() {
      ge("fetchSettings"), ge("logReadFiles"), ge("loadSplitModule"), ge("onMalloc"), ge("onRealloc"), ge("onFree"), ge("onSbrkGrow");
    }
    var Tc = he("___getTypeName"), ra = he("_malloc"), Cr = he("_free"), ia = he("_fflush"), sa = he("_emscripten_stack_get_end"), Ec = he("_strerror"), Ac = he("_emscripten_stack_init"), Bs = he("wasmMemory"), oa = he("wasmTable");
    function dp(s) {
      T(typeof s.__getTypeName < "u", "missing Wasm export: __getTypeName"), T(typeof s.malloc < "u", "missing Wasm export: malloc"), T(typeof s.free < "u", "missing Wasm export: free"), T(typeof s.fflush < "u", "missing Wasm export: fflush"), T(typeof s.emscripten_stack_get_end < "u", "missing Wasm export: emscripten_stack_get_end"), T(typeof s.emscripten_stack_get_base < "u", "missing Wasm export: emscripten_stack_get_base"), T(typeof s.strerror < "u", "missing Wasm export: strerror"), T(typeof s.emscripten_stack_init < "u", "missing Wasm export: emscripten_stack_init"), T(typeof s.emscripten_stack_get_free < "u", "missing Wasm export: emscripten_stack_get_free"), T(typeof s._emscripten_stack_restore < "u", "missing Wasm export: _emscripten_stack_restore"), T(typeof s._emscripten_stack_alloc < "u", "missing Wasm export: _emscripten_stack_alloc"), T(typeof s.emscripten_stack_get_current < "u", "missing Wasm export: emscripten_stack_get_current"), T(typeof s.memory < "u", "missing Wasm export: memory"), T(typeof s.__indirect_function_table < "u", "missing Wasm export: __indirect_function_table"), Tc = z("__getTypeName", 1), ra = z("malloc", 1), Cr = z("free", 1), ia = z("fflush", 1), sa = s.emscripten_stack_get_end, s.emscripten_stack_get_base, Ec = z("strerror", 1), Ac = s.emscripten_stack_init, s.emscripten_stack_get_free, s._emscripten_stack_restore, s._emscripten_stack_alloc, s.emscripten_stack_get_current, Bs = n.wasmMemory = s.memory, oa = s.__indirect_function_table;
    }
    var Pc = {
      __assert_fail: jt,
      __cxa_throw: Gt,
      __syscall_fcntl64: un,
      __syscall_ioctl: Yn,
      __syscall_openat: dn,
      _abort_js: pn,
      _embind_register_bigint: dr,
      _embind_register_bool: Tn,
      _embind_register_class: th,
      _embind_register_class_constructor: sh,
      _embind_register_class_function: oh,
      _embind_register_class_property: ah,
      _embind_register_constant: lh,
      _embind_register_emval: uh,
      _embind_register_enum: fh,
      _embind_register_enum_value: hh,
      _embind_register_float: mh,
      _embind_register_function: gh,
      _embind_register_integer: vh,
      _embind_register_memory_view: yh,
      _embind_register_std_string: wh,
      _embind_register_std_wstring: Ah,
      _embind_register_void: Ph,
      _emval_create_invoker: Lh,
      _emval_decref: ea,
      _emval_incref: Oh,
      _emval_invoke: Fh,
      _emval_new_array: Dh,
      _emval_new_cstring: Nh,
      _emval_new_object: Uh,
      _emval_run_destructors: Bh,
      _emval_set_property: $h,
      emscripten_date_now: Wh,
      emscripten_resize_heap: Vh,
      exit: Gh,
      fd_close: Xh,
      fd_read: Jh,
      fd_seek: tp,
      fd_write: rp
    }, Mc;
    function fp() {
      Ac(), O();
    }
    function aa() {
      if (ie > 0) {
        Oe = aa;
        return;
      }
      if (fp(), ve(), ie > 0) {
        Oe = aa;
        return;
      }
      function s() {
        var _a3;
        T(!Mc), Mc = true, n.calledRun = true, !N && (xe(), Ce == null ? void 0 : Ce(n), (_a3 = n.onRuntimeInitialized) == null ? void 0 : _a3.call(n), W("onRuntimeInitialized"), T(!n._main, 'compiled without a main, but one is present. if you added it from JS, use Module["onRuntimeInitialized"]'), ue());
      }
      n.setStatus ? (n.setStatus("Running..."), setTimeout(() => {
        setTimeout(() => n.setStatus(""), 1), s();
      }, 1)) : s(), H();
    }
    function hp() {
      var _a3;
      var s = A, l = L, d = false;
      A = L = (B) => {
        d = true;
      };
      try {
        ia(0);
        for (var p of [
          "stdout",
          "stderr"
        ]) {
          var w = g.analyzePath("/dev/" + p);
          if (!w) return;
          var _ = w.object, C = _.rdev, D = hn.ttys[C];
          ((_a3 = D == null ? void 0 : D.output) == null ? void 0 : _a3.length) && (d = true);
        }
      } catch {
      }
      A = s, L = l, d && ct("stdio streams had content in them that was not flushed. you should set EXIT_RUNTIME to 1 (see the Emscripten FAQ), or make sure to emit a newline when you printf etc.");
    }
    var hi;
    hi = await Z(), aa(), We ? e = n : e = new Promise((s, l) => {
      Ce = s, me = l;
    });
    for (const s of Object.keys(n)) s in t || Object.defineProperty(t, s, {
      configurable: true,
      get() {
        se(`Access to module property ('${s}') is no longer possible via the module constructor argument; Instead, use the result of the module constructor.`);
      }
    });
    return e;
  }
  let zs = null;
  function Wp() {
    return zs || (zs = $p({
      print: (t) => console.log("micropolisengine:", t),
      printErr: (t) => console.error("micropolisengine: ERROR:", t),
      setStatus: (t) => console.log("micropolisengine: status:", t),
      locateFile: (t) => t.startsWith("/") ? t : `/${t}`,
      onRuntimeInitialized: () => console.log("micropolisengine: runtime initialized")
    }), zs);
  }
  function Yu(t) {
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
  function Oc(t, e) {
    const n = Yu(t);
    if (!n) return null;
    const r = e.getMapAddress() / 2, i = r + e.getMapSize() / 2, a = n.subarray(r, i), c = e.getMopAddress() / 2, u = c + e.getMopSize() / 2, h = n.subarray(c, u);
    return {
      mapData: a,
      mopData: h
    };
  }
  let kr = null, Fn = null;
  const pa = "__MICROPOLIS_SINGLETON__";
  function Fl() {
    const t = globalThis;
    return t[pa] || (t[pa] = {
      simulator: null,
      engine: null,
      viewCount: 0
    }), t[pa];
  }
  async function zp() {
    const t = Fl();
    return t.engine ? (kr = t.engine, kr) : kr ? (t.engine = kr, kr) : (kr = await Wp(), t.engine = kr, kr);
  }
  class Hp {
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
      __publicField(this, "speed", Bi(Fo));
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
      if (this.disposed = false, this.micropolisengine = await zp(), this.micropolisengine === null) {
        console.warn("MicropolisSimulator: error loading engine module.");
        return;
      }
      if (this.micropolis = new kr.Micropolis(), this.micropolis === null) {
        console.warn("MicropolisSimulator: error creating Micropolis instance.");
        return;
      }
      e ? (this.callback = new this.micropolisengine.JSCallback(e), this.micropolis.setCallback(this.callback, this)) : this.callback = null, this.render = n || (() => {
      });
      const r = Oc(this.micropolisengine, this.micropolis);
      r ? (this.mapData = r.mapData, this.mopData = r.mopData) : console.warn("MicropolisSimulator: HEAPU16 view unavailable; mapData/mopData left null"), this.micropolis.init(), this.isInitialized = true;
    }
    syncMapViews() {
      if (!this.micropolisengine || !this.micropolis) return false;
      const e = Oc(this.micropolisengine, this.micropolis);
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
  async function qp(t, e) {
    const n = Fl();
    if (n.simulator && (Fn = n.simulator), Fn ? Fn.registerRenderCallback(e || (() => {
    })) : (Fn = new Hp(), await Fn.initialize(t, e), Fn.registerRenderCallback(e || (() => {
    })), Fn.loadDefaultCityOnce(), Fn.micropolis.enableDisasters = true, Fn.setSpeed(Fn.speed), Fn.setPaused(false), n.simulator = Fn), n.viewCount = (n.viewCount || 0) + 1, n.viewCount === 1) try {
      Fn.setPaused(false);
    } catch {
    }
    return Fn;
  }
  function Vp(t) {
    const e = Fl();
    if (e.simulator && (t && e.simulator.unregisterRenderCallback(t), e.viewCount = Math.max(0, (e.viewCount || 0) - 1), e.viewCount, e.viewCount === 0)) try {
      e.simulator.setPaused(true);
    } catch {
    }
  }
  const Yp = {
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
  function ms(t) {
    return t < 0 ? "" : Yp[t] ?? `City message #${t}`;
  }
  const ju = /* @__PURE__ */ new Set([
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
  ]), jp = /* @__PURE__ */ new Set([
    20,
    23,
    41,
    42
  ]), or = [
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
  ], Gu = "micropolis-tile-set";
  function Gp() {
    var _a2;
    try {
      const t = Number((_a2 = globalThis.localStorage) == null ? void 0 : _a2.getItem(Gu));
      return Number.isInteger(t) && t >= 0 && t < or.length ? t : 0;
    } catch {
      return 0;
    }
  }
  function Dl(t) {
    var _a2;
    try {
      (_a2 = globalThis.localStorage) == null ? void 0 : _a2.setItem(Gu, String(t));
    } catch {
    }
  }
  let zt = X(null);
  function Sn() {
    var _a2;
    const t = (_a2 = o(zt)) == null ? void 0 : _a2.micropolis;
    if (!t) throw new Error("micropolisReactive: attach MicropolisSimulator before engine access");
    return t;
  }
  let fo = X(0), Ai = X(0), Pi = X(0), ho = X(""), Ha = X(""), qa = X(0), Va = X(0), Ya = X(0), po = X(0), mo = X(0), go = X(1), os = X(false), ma = X(Ot(Fo)), ja = X(0), ga = X(0), vo = X(0), En = X(0), Fc = X(0), Dc = X(Ot({
    x: 0,
    y: 0,
    w: 0,
    h: 0
  })), yo = X(0), no = X(0), Ga = X(0), Xa = X(-1), Ka = X(0), Ja = X(0), Za = X(false), Qa = X(false), es = X(false), ro = X(Ot({
    visible: false
  })), el = X(0), tl = X(0), nl = X(0);
  function Nt() {
    var _a2, _b2;
    const t = (_a2 = o(zt)) == null ? void 0 : _a2.micropolis;
    t && (R(fo, t.totalFunds, true), R(Ai, t.cityYear, true), R(Pi, t.cityMonth, true), R(ho, t.cityName, true), R(Ha, t.cityFileName, true), R(po, ((_b2 = t.gameLevel) == null ? void 0 : _b2.value) ?? Number(t.gameLevel), true), R(mo, t.simSpeed, true), R(go, t.simPasses, true), R(os, t.simPaused, true), R(vo, t.cityTax, true), R(el, t.cityPop, true), R(tl, t.cityScore, true), R(nl, t.cityTime, true));
  }
  let va = null, bo = X(null), Xu = null, Ku = null, rl = null, il = X(Ot({
    strength: 0,
    at: 0
  }));
  const Nc = 2e3;
  let Kr = Ot([]);
  class Xp {
    autoGoto(e, n, r, i, a) {
      var _a2;
      (_a2 = o(bo)) == null ? void 0 : _a2(r, i, true);
    }
    didGenerateMap(e, n, r) {
      Nt(), Dt(En);
    }
    didLoadCity(e, n, r) {
      Nt(), Dt(En);
    }
    didLoadScenario(e, n, r, i) {
      Nt();
    }
    didLoseGame(e, n) {
      Nt();
    }
    didSaveCity(e, n, r) {
      Nt();
    }
    didTool(e, n, r, i, a) {
      Dt(En);
    }
    didWinGame(e, n) {
      Nt();
    }
    didntLoadCity(e, n, r) {
    }
    didntSaveCity(e, n, r) {
    }
    makeSound(e, n, r, i, a, c) {
      Xu == null ? void 0 : Xu(r, i, a, c);
    }
    newGame(e, n) {
      Nt(), Dt(En);
    }
    saveCityAs(e, n, r) {
      Nt();
    }
    sendMessage(e, n, r, i, a, c, u) {
      var _a2, _b2, _c;
      R(Xa, r, true), R(Ka, i, true), R(Ja, a, true), R(Za, c, true), R(Qa, u, true);
      const h = Kr[Kr.length - 1];
      r > 0 && !(h && h.index === r && h.year === o(Ai) && h.month === o(Pi)) && (Kr.push({
        index: r,
        x: i,
        y: a,
        picture: c,
        important: u,
        year: o(Ai),
        month: o(Pi)
      }), i >= 0 && a >= 0 && ju.has(r) && ((_b2 = (_a2 = o(zt)) == null ? void 0 : _a2.micropolis) == null ? void 0 : _b2.autoGoto) && ((_c = o(bo)) == null ? void 0 : _c(i, a, true)), Kr.length > Nc && Kr.splice(0, Kr.length - Nc));
    }
    showBudgetAndWait(e, n) {
      R(es, true), Dt(yo), Ku == null ? void 0 : Ku();
    }
    showZoneStatus(e, n, r, i, a, c, u, h, f, v) {
      R(ro, {
        visible: true,
        tileCategory: r,
        populationDensity: i,
        landValue: a,
        crimeRate: c,
        pollution: u,
        growthRate: h,
        x: f,
        y: v
      }, true);
    }
    simulateRobots(e, n) {
    }
    simulateChurch(e, n, r, i, a) {
    }
    startEarthquake(e, n, r) {
      Dt(En), R(il, {
        strength: r,
        at: performance.now()
      }, true), rl == null ? void 0 : rl(r);
    }
    startGame(e, n) {
      Nt();
    }
    startScenario(e, n, r) {
      Nt();
    }
    updateBudget(e, n) {
      Dt(yo);
    }
    updateCityName(e, n, r) {
      R(ho, r, true);
    }
    updateDate(e, n, r, i) {
      R(Ai, r, true), R(Pi, i, true);
    }
    updateDemand(e, n, r, i, a) {
      R(qa, r, true), R(Va, i, true), R(Ya, a, true);
    }
    updateEvaluation(e, n) {
      Dt(no);
    }
    updateFunds(e, n, r) {
      R(fo, r, true);
    }
    updateGameLevel(e, n, r) {
      R(po, r, true);
    }
    updateHistory(e, n) {
      Dt(Ga);
    }
    updateMap(e, n) {
      Dt(En);
    }
    updateOptions(e, n) {
      Dt(ja), Nt();
    }
    updatePasses(e, n, r) {
      R(go, r, true);
    }
    updatePaused(e, n, r) {
      R(os, r, true);
    }
    updateSpeed(e, n, r) {
      R(mo, r, true);
    }
    updateTaxRate(e, n, r) {
      R(vo, r, true);
    }
    delete() {
    }
  }
  const Kp = new Xp();
  function Jp() {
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
  function Ju() {
    var _a2;
    const t = (_a2 = o(zt)) == null ? void 0 : _a2.micropolisengine;
    return t ? {
      w: t.WORLD_W,
      h: t.WORLD_H
    } : null;
  }
  function ya(t, e) {
    const n = Ju();
    return !n || t < 0 || e < 0 || t >= n.w || e >= n.h ? null : e * n.w + t;
  }
  const K = {
    get engineCallback() {
      return Kp;
    },
    attach(t) {
      var _a2;
      R(zt, t, true), t.onPausedChange = (e) => {
        R(os, e, true);
      }, t.onSpeedChange = (e) => {
        R(ma, e.id, true);
      }, t.onTileSetChange = (e) => {
        R(ga, e, true), Dl(e);
      }, R(ga, t.tileSet ?? 0, true), R(ma, ((_a2 = t.speed) == null ? void 0 : _a2.id) ?? Fo, true), Nt();
    },
    detach() {
      o(zt) && (o(zt).onPausedChange = null, o(zt).onSpeedChange = null, o(zt).onTileSetChange = null), R(zt, null);
    },
    syncFromEngine: Nt,
    get quake() {
      return o(il);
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
        return t ? Yu(t) : null;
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
      bounds: Ju,
      tileLinearIndex: ya,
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
      scalars: Jp,
      tile(t, e) {
        var _a2;
        const n = (_a2 = o(zt)) == null ? void 0 : _a2.micropolis;
        return !n || ya(t, e) === null ? null : n.getTile(t, e);
      }
    },
    poke: {
      setTile(t, e, n) {
        const r = Sn();
        ya(t, e) !== null && (r.setTile(t, e, n), Dt(En));
      },
      setFunds(t) {
        Sn().setFunds(t), Nt();
      },
      setCityTax(t) {
        Sn().setCityTax(t), Nt();
      },
      setPasses(t) {
        Sn().setPasses(t), Nt();
      },
      setSpeed(t) {
        Sn().setSpeed(t), Nt();
      },
      setGameLevel(t) {
        Sn().setGameLevel(t), Nt();
      },
      pause() {
        Sn().pause(), Nt();
      },
      resume() {
        Sn().resume(), Nt();
      },
      doTool(t, e, n) {
        const r = Sn().doTool(t, e, n);
        return Dt(En), r;
      },
      loadCity(t) {
        const e = Sn().loadCity(t);
        return Nt(), Dt(En), e;
      },
      generateSomeRandomCity() {
        Sn().generateSomeRandomCity(), Nt(), Dt(En);
      },
      clearMap() {
        Sn().clearMap(), Nt(), Dt(En);
      },
      generateMap(t) {
        Sn().generateMap(t), Nt(), Dt(En);
      },
      updateMaps() {
        Sn().updateMaps(), Dt(En);
      },
      updateEvaluation() {
        Sn().updateEvaluation(), Dt(no);
      },
      updateFundsFromEngine() {
        Sn().updateFunds(), Nt();
      },
      doBudget() {
        Sn().doBudget(), Nt(), R(es, false);
      },
      setAutoBudget(t) {
        Sn().setAutoBudget(t), Nt();
      },
      bumpMap() {
        Dt(En);
      }
    },
    registerMapPan(t) {
      R(bo, t, true);
    },
    registerEarthquake(t) {
      rl = t;
    },
    shakeFor(t) {
      Dt(En), R(il, {
        strength: t,
        at: performance.now()
      }, true), rl == null ? void 0 : rl(t);
    },
    registerBudgetWait(t) {
      Ku = t;
    },
    get messageLog() {
      return Kr;
    },
    registerMapCamera(t) {
      va = t;
    },
    get mapCamera() {
      return (va == null ? void 0 : va.get()) ?? null;
    },
    setMapCamera(t) {
      va == null ? void 0 : va.set(t);
    },
    panMapTo(t, e, n = false) {
      var _a2;
      (_a2 = o(bo)) == null ? void 0 : _a2(t, e, n);
    },
    registerSound(t) {
      Xu = t;
    },
    clearBudgetModalRequest() {
      R(es, false);
    },
    clearZoneStatus() {
      R(ro, {
        visible: false
      }, true);
    },
    get attachedSimulator() {
      return o(zt);
    },
    get totalFunds() {
      return o(fo);
    },
    get cityYear() {
      return o(Ai);
    },
    get cityMonth() {
      return o(Pi);
    },
    get cityName() {
      return o(ho);
    },
    get cityFileName() {
      return o(Ha);
    },
    get demandR() {
      return o(qa);
    },
    get demandC() {
      return o(Va);
    },
    get demandI() {
      return o(Ya);
    },
    get gameLevel() {
      return o(po);
    },
    get simSpeed() {
      return o(mo);
    },
    get simPasses() {
      return o(go);
    },
    get simPaused() {
      return o(os);
    },
    get speedId() {
      return o(ma);
    },
    get tileSet() {
      return o(ga);
    },
    get optionsRevision() {
      return o(ja);
    },
    bumpOptions() {
      Dt(ja);
    },
    get cityTax() {
      return o(vo);
    },
    get mapRevision() {
      return o(En);
    },
    get mapCameraRevision() {
      return o(Fc);
    },
    bumpMapCameraRevision() {
      Dt(Fc);
    },
    get mapView() {
      return o(Dc);
    },
    setMapView(t, e, n, r) {
      R(Dc, {
        x: t,
        y: e,
        w: n,
        h: r
      }, true);
    },
    get budgetRevision() {
      return o(yo);
    },
    get evaluationRevision() {
      return o(no);
    },
    get historyRevision() {
      return o(Ga);
    },
    get messageIndex() {
      return o(Xa);
    },
    get messageX() {
      return o(Ka);
    },
    get messageY() {
      return o(Ja);
    },
    get messagePicture() {
      return o(Za);
    },
    get messageImportant() {
      return o(Qa);
    },
    get budgetModalRequested() {
      return o(es);
    },
    get zoneStatus() {
      return o(ro);
    },
    get cityPop() {
      return o(el);
    },
    get cityScore() {
      return o(tl);
    },
    get cityTime() {
      return o(nl);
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
        totalFunds: o(fo),
        cityYear: o(Ai),
        cityMonth: o(Pi),
        cityName: o(ho),
        cityFileName: o(Ha),
        demandR: o(qa),
        demandC: o(Va),
        demandI: o(Ya),
        gameLevel: o(po),
        simSpeed: o(mo),
        simPasses: o(go),
        simPaused: o(os),
        cityTax: o(vo),
        mapRevision: o(En),
        budgetRevision: o(yo),
        evaluationRevision: o(no),
        historyRevision: o(Ga),
        messageIndex: o(Xa),
        messageX: o(Ka),
        messageY: o(Ja),
        messagePicture: o(Za),
        messageImportant: o(Qa),
        budgetModalRequested: o(es),
        zoneStatus: o(ro),
        cityPop: o(el),
        cityScore: o(tl),
        cityTime: o(nl),
        worldWidth: ((_b2 = (_a2 = o(zt)) == null ? void 0 : _a2.micropolisengine) == null ? void 0 : _b2.WORLD_W) ?? 0,
        worldHeight: ((_d2 = (_c = o(zt)) == null ? void 0 : _c.micropolisengine) == null ? void 0 : _d2.WORLD_H) ?? 0
      };
    }
  }, mi = 1e-6;
  function ba(t, e, n) {
    return Math.max(e, Math.min(n, t));
  }
  class Zp {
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
      this.panX = ba(e, this.panXMin, this.panXMax), this.panY = ba(n, this.panYMin, this.panYMax);
    }
    panBy(e, n) {
      this.panTo(this.panX + e, this.panY + n);
    }
    panToKeepWorldAtScreen(e, n) {
      const r = this.effectiveZoom();
      if (Math.abs(r) < mi || Math.abs(this.tileWidth) < mi || Math.abs(this.tileHeight) < mi) return;
      const [i, a] = e, [c, u] = n, h = i - (c - this.screenWidth * this.screenAnchorX) / (r * this.tileWidth), f = a - (u - this.screenHeight * this.screenAnchorY) / (r * this.tileHeight);
      this.panTo(h, f);
    }
    zoomTo(e) {
      this.zoom = ba(e, this.zoomMin, this.zoomMax);
    }
    zoomBy(e) {
      this.zoomTo(this.zoom * e);
    }
    screenToWorldTile(e) {
      const [n, r] = e, i = n - this.screenWidth * this.screenAnchorX, a = r - this.screenHeight * this.screenAnchorY, c = i / this.effectiveZoom(), u = a / this.effectiveZoom(), h = c / this.tileWidth + this.panX, f = u / this.tileHeight + this.panY;
      return [
        h,
        f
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
      const [n, r] = e, i = n - this.panX, a = r - this.panY, c = this.effectiveZoom(), u = i * c * this.tileWidth + this.screenWidth * this.screenAnchorX, h = a * c * this.tileHeight + this.screenHeight * this.screenAnchorY;
      return [
        u,
        h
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
      if (Math.abs(r) < mi || Math.abs(i) < mi || Math.abs(a) < mi) return n.fill(0), n[8] = 1, n;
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
      ]), [u, h] = this.worldTileToScreen([
        e + r,
        n + i
      ]), f = Math.min(a, u), v = Math.min(c, h);
      return {
        x: f,
        y: v,
        w: Math.abs(u - a),
        h: Math.abs(h - c)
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
        const [u, h] = this.screenToWorldTile(c);
        n = Math.min(n, u), r = Math.min(r, h), i = Math.max(i, u), a = Math.max(a, h);
      }
      return {
        minX: n,
        minY: r,
        maxX: i,
        maxY: a
      };
    }
  }
  const Qp = [
    "ok",
    "space",
    "bounds",
    "points",
    "_constraints",
    "_meta"
  ];
  function em(t) {
    return Qp.includes(t);
  }
  function tm(t) {
    return t ? Object.keys(t).filter((e) => !em(e)) : [];
  }
  function nm(t) {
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
  function rm(t, e) {
    return nm({
      ok: (t == null ? void 0 : t.ok) ?? true,
      space: (t == null ? void 0 : t.space) ?? "screen",
      bounds: t == null ? void 0 : t.bounds,
      points: t == null ? void 0 : t.points,
      _constraints: t == null ? void 0 : t._constraints,
      _meta: t == null ? void 0 : t._meta,
      ...im(t),
      ...e
    });
  }
  function im(t) {
    if (!t) return {};
    const e = {};
    for (const n of tm(t)) e[n] = t[n];
    return e;
  }
  function sm(t, e) {
    let n = false;
    e.frame > t.frame && (t.frame = e.frame);
    for (const r of e.removed ?? []) r in t.values && (delete t.values[r], n = true);
    for (const [r, i] of Object.entries(e.updates ?? {})) {
      const a = t.values[r];
      (!a || JSON.stringify(a) !== JSON.stringify(i)) && (t.values[r] = i, n = true);
    }
    for (const [r, i] of Object.entries(e.propUpdates ?? {})) {
      const a = rm(t.values[r], i), c = t.values[r];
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
  function om(t) {
    return {
      frame: 0,
      values: {}
    };
  }
  function am(t, e, n) {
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
  class Nl {
    constructor() {
      __publicField(this, "canvas");
      __publicField(this, "context");
      __publicField(this, "mapData", new Uint16Array(1));
      __publicField(this, "mopData", new Uint16Array(1));
      __publicField(this, "mapWidth", 120);
      __publicField(this, "mapHeight", 100);
      __publicField(this, "viewport", new Zp());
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
    async initialize(e, n, r, i, a, c, u, h, f) {
      this.canvas = e, this.context = n, this.mapData = r, this.mopData = i, this.mapWidth = a, this.mapHeight = c, this.atlasTileWidth = u, this.atlasTileHeight = h, this.tileLayers = f.map((v) => am(v, u, h)), this.tileTextureURLs = this.tileLayers.map((v) => v.url), this.panXMax = this.mapWidth, this.panYMax = this.mapHeight, this.syncViewportMapSize();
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
  class lm extends Nl {
    constructor() {
      super(...arguments);
      __publicField(this, "atlases", []);
    }
    async initialize(e, n, r, i, a, c, u, h, f) {
      await super.initialize(e, n, r, i, a, c, u, h, f), this.context = n, this.zoom = 1, this.atlases = await Promise.all(this.tileLayers.map((v) => v.url ? cm(v) : null));
    }
    render() {
      var _a2;
      if (!this.canvas || !this.context) throw new Error("CanvasTileRenderer requires an initialized canvas and 2D context.");
      const e = this.atlases[this.tileLayer] ?? this.atlases.find((a) => a !== null);
      if (!e) return;
      this.syncViewportScreenScale(false);
      const n = Mp({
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
      const r = Cp(n, this.mapData, e, this.mopData), i = new Uint8ClampedArray(r.data);
      this.context.putImageData(new ImageData(i, r.width, r.height), 0, 0);
    }
  }
  async function cm(t) {
    const e = await um(t.url), n = document.createElement("canvas");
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
  function um(t) {
    return new Promise((e, n) => {
      const r = new Image();
      r.onload = () => e(r), r.onerror = () => n(new Error(`Failed to load tile atlas: ${t}`)), r.src = t;
    });
  }
  function dm(t, e, n) {
    const r = (t == null ? void 0 : t.strideX) ?? (t == null ? void 0 : t.tileWidth) ?? 16, i = (t == null ? void 0 : t.strideY) ?? (t == null ? void 0 : t.tileHeight) ?? 16, a = (t == null ? void 0 : t.atlasWidth) ?? e - ((t == null ? void 0 : t.atlasX) ?? 0), c = (t == null ? void 0 : t.atlasHeight) ?? n - ((t == null ? void 0 : t.atlasY) ?? 0), u = Math.max(1, Math.floor(a / r)), h = Math.max(1, Math.floor(c / i)), f = u * h, v = (t == null ? void 0 : t.tileCount) ?? f, y = (t == null ? void 0 : t.tilesPerSet) ?? v, m = Math.max(1, Math.ceil(y / u)), k = Math.max(1, Math.floor(c / (m * i)));
    return {
      tilesPerRow: u,
      tilesPerSet: y,
      rowsPerSet: m,
      setsPerTexture: k,
      tileCount: v
    };
  }
  function fm(t) {
    return t.sampling === "pixel" || t.sampling === "nearest" ? 0 : 1;
  }
  class hm extends Nl {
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
    async initialize(e, n, r, i, a, c, u, h, f) {
      await super.initialize(e, n, r, i, a, c, u, h, f), this.context = n, this.zoom = 1, this.tileProgramInfo = this.createShaderProgram(), this.tileBufferInfo = this.createBuffers(), this.mapTexture = this.createMapTexture(r, a, c), this.mopTexture = this.createMapTexture(i, a, c), await this.loadTextures(f);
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
          const c = new Promise((u, h) => {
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
              this.tilesWidth = f.width, this.tilesHeight = f.height, this.tileSetInfos[r] = dm(this.tileLayers[r], f.width, f.height), this.context.bindTexture(this.context.TEXTURE_2D, i), this.context.texImage2D(this.context.TEXTURE_2D, 0, this.context.RGBA, this.context.RGBA, this.context.UNSIGNED_BYTE, f), this.context.texParameteri(this.context.TEXTURE_2D, this.context.TEXTURE_WRAP_S, this.context.CLAMP_TO_EDGE), this.context.texParameteri(this.context.TEXTURE_2D, this.context.TEXTURE_WRAP_T, this.context.CLAMP_TO_EDGE), this.context.texParameteri(this.context.TEXTURE_2D, this.context.TEXTURE_MIN_FILTER, this.textureMinFilter(this.tileLayers[r])), this.context.texParameteri(this.context.TEXTURE_2D, this.context.TEXTURE_MAG_FILTER, this.textureMagFilter(this.tileLayers[r])), ((_a3 = this.tileLayers[r]) == null ? void 0 : _a3.mipmaps) === "gpu" && this.context.generateMipmap(this.context.TEXTURE_2D), u();
            }, f.onerror = () => {
              h(new Error(`Failed to load texture ${r} at ${a}`));
            }, f.src = a;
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
          for (const [h, f] of Object.entries(u)) if (u === null) throw new Error(`Shader uniform location not found: ${c} ${h}`);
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
      this.context.uniform4f(this.tileProgramInfo.uniformLocations.tileSourceStride, e.tileWidth, e.tileHeight, e.strideX, e.strideY), this.context.uniform4f(this.tileProgramInfo.uniformLocations.tileSetInfo, n.tilesPerRow, n.tilesPerSet, n.rowsPerSet, n.setsPerTexture), this.context.uniform4f(this.tileProgramInfo.uniformLocations.tileAtlasRect, e.atlasX, e.atlasY, e.atlasWidth ?? this.tilesWidth - e.atlasX, e.atlasHeight ?? this.tilesHeight - e.atlasY), this.context.uniform4f(this.tileProgramInfo.uniformLocations.tilePolicy, n.tileCount, e.wrap === "repeat" ? 1 : 0, fm(e), 0), this.context.uniform2f(this.tileProgramInfo.uniformLocations.tileRotateLayer, this.tileRotate, this.tileLayer), this.context.activeTexture(this.context.TEXTURE0), this.context.bindTexture(this.context.TEXTURE_2D, this.mapTexture), this.context.texSubImage2D(this.context.TEXTURE_2D, 0, 0, 0, this.mapHeight, this.mapWidth, this.context.RED_INTEGER, this.context.UNSIGNED_SHORT, this.mapData), this.context.uniform1i(this.tileProgramInfo.uniformLocations.map, 0), this.context.activeTexture(this.context.TEXTURE1), this.context.bindTexture(this.context.TEXTURE_2D, this.mopTexture), this.context.texSubImage2D(this.context.TEXTURE_2D, 0, 0, 0, this.mapHeight, this.mapWidth, this.context.RED_INTEGER, this.context.UNSIGNED_SHORT, this.mopData), this.context.uniform1i(this.tileProgramInfo.uniformLocations.mop, 1);
      for (let r = 0; r < this.tileLayerCount; r++) {
        const i = this.tilesTextures[r], a = this.tileProgramInfo.uniformLocations.tiles[r], c = this.context.TEXTURE2 + r;
        this.context.activeTexture(c), this.context.bindTexture(this.context.TEXTURE_2D, i), this.context.uniform1i(a, 2 + r);
      }
      this.context.uniform2f(this.tileProgramInfo.uniformLocations.mapSize, this.mapHeight, this.mapWidth), this.context.bindBuffer(this.context.ARRAY_BUFFER, this.tileBufferInfo.position), this.context.vertexAttribPointer(this.tileProgramInfo.attributeLocations.position, 3, this.context.FLOAT, false, 0, 0), this.context.enableVertexAttribArray(this.tileProgramInfo.attributeLocations.position), this.updateScreenTileArray(), this.context.bindBuffer(this.context.ARRAY_BUFFER, this.tileBufferInfo.screenTile), this.context.vertexAttribPointer(this.tileProgramInfo.attributeLocations.screenTile, 2, this.context.FLOAT, false, 0, 0), this.context.enableVertexAttribArray(this.tileProgramInfo.attributeLocations.screenTile), this.context.bindBuffer(this.context.ELEMENT_ARRAY_BUFFER, this.tileBufferInfo.indices), this.context.drawElements(this.context.TRIANGLES, 6, this.context.UNSIGNED_SHORT, 0);
    }
  }
  const Gi = 24, pm = [
    1,
    1,
    1,
    1
  ], wa = "", mm = `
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
  class gm {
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
        code: mm
      });
      this.pipeline = e.createRenderPipeline({
        layout: "auto",
        vertex: {
          module: r,
          entryPoint: "vs",
          buffers: [
            {
              arrayStride: Gi * 4,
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
      }), this.upload(wa, 1, 1, new Uint8Array([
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
      const u = new Float32Array(c.length * Gi), h = [];
      let f = 0;
      for (const m of c) {
        const k = m.sheetUrl ?? wa, x = this.sheet(k);
        if (typeof x == "string") continue;
        const b = k !== wa;
        let A = b ? m.srcX ?? 0 : 0, L = b ? m.srcY ?? 0 : 0, E = b ? m.srcW ?? x.width : 1, N = b ? m.srcH ?? x.height : 1;
        m.flipX && ([A, E] = [
          A + E,
          -E
        ]), m.flipY && ([L, N] = [
          L + N,
          -N
        ]);
        const T = m.color ?? pm, I = f * Gi;
        u.set([
          m.x,
          m.y,
          m.w,
          m.h,
          A,
          L,
          E,
          N
        ], I), u.set(T, I + 8), u.set(m.color2 ?? T, I + 12), u.set([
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
        const O = h[h.length - 1];
        O && O.bindGroup === x.bindGroup ? O.count++ : h.push({
          bindGroup: x.bindGroup,
          first: f,
          count: 1
        }), f++;
      }
      if (!f) return;
      const v = f * Gi * 4;
      let y = this.buffers[a] ?? null;
      (!y || y.size < v) && (y == null ? void 0 : y.destroy(), y = this.buffers[a] = this.device.createBuffer({
        size: Math.max(1024, 2 ** Math.ceil(Math.log2(v))),
        usage: GPUBufferUsage.VERTEX | GPUBufferUsage.COPY_DST
      })), this.device.queue.writeBuffer(y, 0, u, 0, f * Gi), e.setPipeline(this.pipeline), e.setVertexBuffer(0, y);
      for (const m of h) e.setBindGroup(0, m.bindGroup), e.draw(6, m.count, 0, m.first);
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
      return n || (this.sheets.set(e, "loading"), vm(e).then(({ width: r, height: i, data: a }) => {
        var _a2;
        this.upload(e, r, i, a), (_a2 = this.onSheetLoaded) == null ? void 0 : _a2.call(this);
      }).catch(() => this.sheets.set(e, "failed")), "loading");
    }
  }
  async function vm(t) {
    const e = await fetch(t);
    if (!e.ok) throw new Error(`sprite sheet ${t}: ${e.status}`);
    const n = await createImageBitmap(await e.blob(), {
      premultiplyAlpha: "none",
      colorSpaceConversion: "none"
    }), i = new OffscreenCanvas(n.width, n.height).getContext("2d");
    i.drawImage(n, 0, 0);
    const a = i.getImageData(0, 0, n.width, n.height);
    return ym(a.data), {
      width: a.width,
      height: a.height,
      data: a.data
    };
  }
  function ym(t) {
    for (let i = 3; i < t.length; i += 4) if (t[i] < 255) return;
    const [e, n, r] = [
      t[0],
      t[1],
      t[2]
    ];
    for (let i = 0; i < t.length; i += 4) t[i] === e && t[i + 1] === n && t[i + 2] === r && (t[i + 3] = 0);
  }
  const Zu = 9, ka = Zu * 4, bm = `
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
  class wm {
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
        code: bm
      });
      this.pipeline = e.createRenderPipeline({
        layout: "auto",
        vertex: {
          module: r,
          entryPoint: "vs",
          buffers: [
            {
              arrayStride: ka * 4,
              stepMode: "instance",
              attributes: Array.from({
                length: Zu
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
      const c = new Float32Array(a.length * ka);
      a.forEach((h, f) => {
        const v = f * ka;
        c.set([
          h.l,
          h.t,
          h.r,
          h.b,
          h.inner,
          h.code,
          h.outer,
          h.dash
        ], v), c.set(h.innerTL, v + 8), c.set(h.innerBR, v + 12), c.set(h.code1, v + 16), c.set(h.code2, v + 20), c.set(h.outerTL, v + 24), c.set(h.outerBR, v + 28), c.set([
          h.march ?? 0,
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
  function km() {
    return {
      sprites: [],
      extra: [],
      tileCursors: [],
      pointers: [],
      cursorScale: "auto",
      cursorSteps: Op,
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
  function _m(t, e, n) {
    const r = t.atlasWidth ?? e - t.atlasX, i = t.atlasHeight ?? n - t.atlasY, a = Math.max(1, Math.floor(r / t.strideX)), c = Math.max(1, Math.floor(i / t.strideY)), u = a * c, h = t.tileCount ?? u, f = t.tilesPerSet ?? h, v = Math.max(1, Math.ceil(f / a)), y = Math.max(1, Math.floor(i / (v * t.strideY)));
    return {
      tilesPerRow: a,
      tilesPerSet: f,
      rowsPerSet: v,
      setsPerTexture: y,
      tileCount: h
    };
  }
  class Lr extends Nl {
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
      __publicField(this, "overlays", km());
      __publicField(this, "onNeedsRender", null);
      __publicField(this, "throbPeriod", 0.6);
    }
    async initialize(e, n, r, i, a, c, u, h, f) {
      await super.initialize(e, n, r, i, a, c, u, h, f), this.zoom = 1;
      const v = navigator.gpu;
      if (!v) throw new Error("WebGPU is not available in this browser.");
      const y = await v.requestAdapter();
      if (!y) throw new Error("WebGPU adapter unavailable.");
      this.device = await y.requestDevice(), this.presentationFormat = v.getPreferredCanvasFormat(), this.context = n, this.context.configure({
        device: this.device,
        format: this.presentationFormat,
        alphaMode: "opaque"
      }), this.uniformBuffer = this.device.createBuffer({
        size: 7 * 16,
        usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST
      }), this.mapTexture = this.createUint16Texture(this.mapHeight, this.mapWidth), this.mopTexture = this.createUint16Texture(this.mapHeight, this.mapWidth), this.pipeline = this.createPipeline(), this.overlayGpu = new gm(this.device, this.presentationFormat), this.frameGpu = new wm(this.device, this.presentationFormat), this.overlayGpu.onSheetLoaded = () => {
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
      const c = this.overlays, u = this.canvas.width, h = this.canvas.height;
      (_a2 = this.overlayGpu) == null ? void 0 : _a2.encode(a, u, h, [
        {
          name: "sprites",
          quads: c.show.sprites ? c.sprites : []
        },
        ...c.extra
      ], 0);
      const f = performance.now() / 1e3;
      c.show.tileCursors && ((_b2 = this.frameGpu) == null ? void 0 : _b2.encode(a, u, h, f, this.tileCursorLayer(f))), (_c = this.overlayGpu) == null ? void 0 : _c.encode(a, u, h, [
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
      return e.cursorScale !== "auto" ? Math.max(1, Math.round(e.cursorScale)) : Rp(this.devicePixelsPerTile(), e.cursorSteps);
    }
    animating() {
      return this.overlays.show.tileCursors && this.overlays.tileCursors.some((e) => !!e.march || !!e.throb);
    }
    tileCursorLayer(e) {
      const n = this.overlays, r = Lc[n.palette] ?? Lc.x11, i = this.cursorUnit(), a = n.cursorStyle, c = 0.5 - 0.5 * Math.cos(2 * Math.PI * e / this.throbPeriod);
      return n.tileCursors.map((u) => {
        const [h, f] = this.worldTileToDevice(u.tileX, u.tileY), [v, y] = this.worldTileToDevice(u.tileX + u.tilesW, u.tileY + u.tilesH), m = i + Math.round((u.throb ?? 0) * i * c), k = Ip(u, r, a.look ?? "bevel");
        return {
          l: Ws(h),
          t: Ws(f),
          r: Ws(v),
          b: Ws(y),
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
      return e.pointers.flatMap((r) => Lp(r, n));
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
      const a = Sm(r * 2, 256), c = new Uint8Array(a * i), u = new Uint8Array(n.buffer, n.byteOffset, n.byteLength);
      for (let h = 0; h < i; h += 1) c.set(u.subarray(h * r * 2, (h + 1) * r * 2), h * a);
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
      const n = await xm(e.url), r = this.device.createTexture({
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
        info: _m(e, n.width, n.height)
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
  function Sm(t, e) {
    return Math.ceil(t / e) * e;
  }
  async function xm(t) {
    const e = await new Promise((n, r) => {
      const i = new Image();
      i.onload = () => n(i), i.onerror = () => r(new Error(`Failed to load tile texture: ${t}`)), i.src = t;
    });
    return createImageBitmap(e);
  }
  const Tm = [
    "webgpu",
    "canvas"
  ];
  function Qu(t, e = {}) {
    const n = e.prefer ?? Tm;
    for (const r of n) {
      if (r === "webgpu" && typeof navigator < "u" && navigator.gpu) {
        const i = t.getContext("webgpu");
        if (i) return {
          backend: "webgpu",
          renderer: new Lr(),
          context: i,
          webglContext: null
        };
      }
      if (r === "webgl") {
        const i = t.getContext("webgl2");
        if (i) return {
          backend: "webgl",
          renderer: new hm(),
          context: i,
          webglContext: i
        };
      }
      if (r === "canvas") {
        const i = t.getContext("2d");
        if (i) return {
          backend: "canvas",
          renderer: new lm(),
          context: i,
          webglContext: null
        };
      }
    }
    return null;
  }
  let ed = X(Ot([])), td = X(Ot([]));
  function Em(t) {
    R(td, t, true);
  }
  function Am(t) {
    R(ed, t, true);
  }
  function gs() {
    return [
      ...o(td),
      ...o(ed)
    ].sort((t, e) => (t.zIndex ?? 0) - (e.zIndex ?? 0));
  }
  const Pm = [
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
  function Mm(t, e) {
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
  const Do = {
    fullSpeedScreenPxPerSec: 2400,
    rampMs: 2e3,
    minFactor: 0.15,
    curve: "smoothstep"
  };
  function Cm(t, e) {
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
  function Rm(t, e = Do) {
    if (e.rampMs <= 0) return 1;
    const n = Cm(t / e.rampMs, e.curve);
    return e.minFactor + (1 - e.minFactor) * n;
  }
  const Im = {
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
  function Lm(t, e, n, r = Do) {
    const i = Rm(e, r), a = r.fullSpeedScreenPxPerSec * i, [c, u] = Im[t];
    return {
      screenDx: c * a * n,
      screenDy: u * a * n
    };
  }
  function Om(t, e, n = Do) {
    let r = 0, i = 0;
    for (const a of Object.keys(t)) {
      const c = t[a];
      if (c == null) continue;
      const u = Lm(a, c, e, n);
      r += u.screenDx, i += u.screenDy;
    }
    return {
      screenDx: r,
      screenDy: i
    };
  }
  function Fm(t, e, n, r = 1, i = 1) {
    const a = t.worldTileToScreenRect(e, n, r, i);
    return {
      x: a.x,
      y: a.y,
      w: a.w,
      h: a.h
    };
  }
  const Dm = {
    edgePx: 64,
    maxVelocityPxPerSec: 1200,
    ramp: (t) => t * t
  };
  function Hs(t, e) {
    return t >= e.edgePx ? 0 : e.ramp(Math.min(1, Math.max(0, (e.edgePx - t) / e.edgePx)));
  }
  function Nm(t, e, n, r, i = Dm) {
    const a = (Hs(n - t, i) - Hs(t, i)) * i.maxVelocityPxPerSec, c = (Hs(r - e, i) - Hs(e, i)) * i.maxVelocityPxPerSec;
    return {
      vx: a,
      vy: c
    };
  }
  class nd {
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
        const h = r.createGain();
        return h.gain.value = Math.max(0, Math.min(1, (n.volume ?? 1) * this.volume)), u.connect(h).connect(r.destination), u.start(), this.sounding.add(u), u.onended = () => this.sounding.delete(u), n.cut && (this.cutSource = u), true;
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
  const sl = "cabinet-voice", Uc = [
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
  ], Bc = [
    ...Uc.map((t) => new RegExp(`^${t} \\((Premium|Enhanced)\\)`)),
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
    ...Uc.map((t) => new RegExp(`^${t}\\b`)),
    /^Microsoft (Zira|Hazel|Susan)\b/
  ], Um = /^(Albert|Bad News|Bahh|Bells|Boing|Bubbles|Cellos|Deranged|Good News|Hysterical|Jester|Junior|Organ|Pipe Organ|Superstar|Trinoids|Whisper|Wobble|Zarvox|Ralph|Fred|Grandma|Grandpa|Eddy|Flo|Reed|Rocko|Sandy|Shelley)\b/, $c = (t) => {
    const e = Bc.findIndex((r) => r.test(t.name)), n = e < 0 ? Bc.length + (Um.test(t.name) ? 1 : 0) : e;
    return (t.localService === false ? 1e3 : 0) + n;
  }, Wc = [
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
  ], ol = "cabinet-voice-you", ii = {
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
    volume: ii.volume.normal,
    rate: ii.rate.normal,
    pitch: ii.pitch.normal
  });
  let zc = false;
  function Hc() {
    var _a2;
    const t = ((_a2 = globalThis.speechSynthesis) == null ? void 0 : _a2.getVoices()) ?? [];
    Pt.voices = t.filter((e) => /^en\b/i.test(e.lang)).sort((e, n) => $c(e) - $c(n) || e.name.localeCompare(n.name));
  }
  function qr() {
    if (!(zc || typeof window > "u" || !globalThis.speechSynthesis)) {
      zc = true, Pt.name = localStorage.getItem(sl) ?? "", Pt.you = localStorage.getItem(ol) ?? "";
      for (const [t, e] of Object.entries(ii)) {
        const n = Number(localStorage.getItem(e.key) ?? NaN);
        Pt[t] = Number.isFinite(n) ? Math.min(e.max, Math.max(e.min, n)) : e.normal;
      }
      Hc(), speechSynthesis.addEventListener("voiceschanged", Hc);
    }
  }
  function qc(t, e) {
    const n = ii[t];
    Pt[t] = Math.min(n.max, Math.max(n.min, e)), Pt[t] === n.normal ? localStorage.removeItem(n.key) : localStorage.setItem(n.key, String(Pt[t]));
  }
  function Bm() {
    return qr(), {
      volume: Pt.volume,
      rate: Pt.rate,
      pitch: Pt.pitch
    };
  }
  function $m(t) {
    Pt.name = t, t ? localStorage.setItem(sl, t) : localStorage.removeItem(sl);
  }
  function al() {
    return qr(), Pt.voices.find((t) => t.name === Pt.name) ?? Pt.voices[0] ?? null;
  }
  function Vc() {
    return qr(), Pt.voices.find((t) => t.localService !== false) ?? null;
  }
  const Wm = () => {
    var _a2;
    return ((_a2 = Pt.voices[0]) == null ? void 0 : _a2.name) ?? "";
  }, zm = () => {
    var _a2;
    return ((_a2 = rd()) == null ? void 0 : _a2.name) ?? "";
  };
  function Hm(t) {
    Pt.you = t, t ? localStorage.setItem(ol, t) : localStorage.removeItem(ol);
  }
  function rd() {
    var _a2;
    qr();
    const t = (_a2 = al()) == null ? void 0 : _a2.name, e = Pt.voices.filter((r) => r.name !== t), n = (r) => {
      const i = Wc.findIndex((a) => a.test(r.name));
      return i < 0 ? Wc.length : i;
    };
    return [
      ...e
    ].sort((r, i) => n(r) - n(i))[0] ?? al();
  }
  function qm() {
    return qr(), Pt.voices.find((t) => t.name === Pt.you) ?? rd();
  }
  function vs(t, e = al()) {
    const n = new SpeechSynthesisUtterance(t);
    return e && (n.voice = e, n.lang = e.lang), Object.assign(n, Bm()), n;
  }
  const Vm = (t) => vs(t, qm()), Ul = [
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
  ], Bl = Ul.flatMap((t) => t.tools), Ss = Object.fromEntries(Bl.map((t) => [
    t.id,
    t
  ])), Ym = Object.fromEntries(Bl.filter((t) => t.shortcut && !t.disabled).map((t) => [
    t.shortcut.toLowerCase(),
    t.id
  ]));
  function $l(t) {
    return "$" + t.cost.toLocaleString("en-US");
  }
  function id(t) {
    return `${t.label} ${$l(t)}`;
  }
  function jm(t, e) {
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
  const sd = {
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
  }, Gm = {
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
  function Xm(t, e, n, r) {
    const i = Gm[t];
    if (!i) return false;
    const a = wo(e, n, t);
    for (let c = a.y; c < a.y + a.h; c++) for (let u = a.x; u < a.x + a.w; u++) {
      const h = r(u, c);
      if (h !== null && h >= i[0] && h <= i[1]) return true;
    }
    return false;
  }
  const Km = (t) => sd[t] ?? 1;
  function wo(t, e, n) {
    const r = sd[n];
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
  function Jm(t, e, n = false) {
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
  function Zm(t, e, n, r, i = false) {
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
  const od = "micropolis-sound";
  function Qm() {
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
      const e = JSON.parse(((_a2 = globalThis.localStorage) == null ? void 0 : _a2.getItem(od)) ?? "{}");
      return typeof e.speakPies == "boolean" && e.speech === void 0 && (e.speech = e.speakPies), delete e.speakPies, {
        ...t,
        ...e
      };
    } catch {
      return t;
    }
  }
  const Ut = Ot(Qm()), qn = new nd((t) => `/sounds/${t}.mp3`), Oi = new nd((t) => `/sounds/${t}.mp3`), eg = {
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
  }, tg = {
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
  function ng(t) {
    return tg[t] ?? null;
  }
  const Wl = (t) => `tools.${t}.label`;
  function rg(t) {
    return typeof t.action == "string" && t.action in Ss ? Wl(t.action) : t.submenu && t.label ? `pies.${t.label.toLowerCase()}.label` : null;
  }
  const mr = Ot({
    last: ""
  });
  function ig() {
    if (!Ut.speech) {
      mr.last = "Speech is off";
      return;
    }
    if (Ut.speechSource === "synth" && !globalThis.speechSynthesis) {
      mr.last = "This browser has no speech synthesizer";
      return;
    }
    mr.last = "Trying\u2026", Er = {
      token: "",
      at: 0,
      heard: false
    }, zl(Wl("road"), "Road"), setTimeout(() => {
      mr.last === "Trying\u2026" && (mr.last = "Nothing started in two seconds: the synthesizer may be stuck. Reloading the page usually frees it.");
    }, 2e3);
  }
  let Er = {
    token: "",
    at: 0,
    heard: false
  };
  const sg = 2e3;
  function zl(t, e, n = 1) {
    if (!Ut.speech || !e) return;
    Oi.stopCut();
    const r = {
      token: t ?? e,
      at: performance.now(),
      heard: false
    };
    Er = r;
    const i = Ut.speechSource === "custom" && t ? ng(t) : null;
    if (!i) return ll(e, n, r);
    ad(), Oi.play(i, {
      cut: true,
      volume: Pt.volume * n
    }).then((a) => {
      Er === r && (a ? (r.heard = true, mr.last = `Recording said "${e}"`) : ll(e, n, r));
    });
  }
  function ad() {
    const t = globalThis.speechSynthesis;
    return !t || !(t.speaking || t.pending) ? false : (t.cancel(), true);
  }
  function ll(t, e, n) {
    const r = globalThis.speechSynthesis;
    if (!r) return;
    const i = (a = false) => {
      if (Er !== n) return;
      const c = a ? vs(t, Vc() ?? void 0) : vs(t);
      c.onend = () => {
      }, c.volume *= e, c.onstart = () => {
        n.heard = true, mr.last = `Synthesizer said "${t}"${c.voice ? ` (${c.voice.name})` : ""}`;
      }, c.onerror = (u) => {
        u.error !== "interrupted" && u.error !== "canceled" && (mr.last = `Synthesizer could not say "${t}": ${u.error}`);
      }, r.paused && r.resume(), r.speak(c), !a && c.voice && c.voice.localService === false && Vc() && setTimeout(() => {
        Er !== n || n.heard || (r.cancel(), setTimeout(() => i(true), 30));
      }, 1e3);
    };
    ad() ? setTimeout(() => i(), 30) : i();
  }
  function ld() {
    var _a2;
    qn.enabled = Ut.effects, qn.volume = Ut.volume, Oi.enabled = Ut.speech;
    try {
      (_a2 = globalThis.localStorage) == null ? void 0 : _a2.setItem(od, JSON.stringify(Ut));
    } catch {
    }
  }
  function Gr(t) {
    var _a2;
    Object.assign(Ut, t), ld(), (t.speech === false || t.speechSource) && ((_a2 = globalThis.speechSynthesis) == null ? void 0 : _a2.cancel(), Oi.stopCut());
  }
  function og() {
    ld(), qr();
    const t = () => {
      qn.unlock(), Oi.unlock();
    };
    return addEventListener("pointerdown", t, {
      capture: true
    }), addEventListener("keydown", t, {
      capture: true
    }), K.registerSound((e, n) => {
      qn.play(n.replace("-", ""));
    }), () => {
      removeEventListener("pointerdown", t, {
        capture: true
      }), removeEventListener("keydown", t, {
        capture: true
      }), K.registerSound(null);
    };
  }
  function ag(t) {
    const e = eg[t];
    e && qn.play(e[0], {
      speed: e[1] / 100
    });
  }
  function lg(t) {
    var _a2;
    const e = Wl(t);
    Er.token === e && Er.heard && performance.now() - Er.at < sg || zl(e, ((_a2 = Ss[t]) == null ? void 0 : _a2.label) ?? t);
  }
  const Yc = 0.6, cg = 1.8;
  function cd() {
    if (!Ut.sorry) {
      qn.play("bop", {
        volume: 0.5,
        speed: 0.6
      });
      return;
    }
    const t = Yc * (cg / Yc) ** Math.random();
    qn.play("Sorry", {
      speed: t
    });
  }
  function ko(t) {
    if (!t) return;
    if (!Ut.speech) {
      qn.play("woosh", {
        volume: 0.4
      });
      return;
    }
    const e = t.label ?? "";
    zl(rg(t), t.submenu && e ? `${e}?` : e, t.disabled ? Ut.disabledVolume : 1);
  }
  function ug() {
    const t = {
      token: "thanks",
      at: performance.now(),
      heard: false
    };
    Er = t, Oi.stopCut(), ll("Thank you!", 1, t);
  }
  function dg() {
    qn.play("bop", {
      volume: 0.8,
      speed: 0.7
    });
  }
  function _o() {
    qn.play("bop", {
      volume: 0.6
    });
  }
  function So() {
    qn.play("oop", {
      volume: 0.8
    });
  }
  function fg(t) {
    t <= 0.02 || qn.play("ExplosionLow", {
      volume: Math.min(1, t),
      speed: 0.55 + 0.25 * t
    });
  }
  function hg() {
    qn.stopAll();
  }
  function pg(t, e, n = 1) {
    const [r, i] = t, [a, c] = e, u = a - r, h = c - i;
    if (u === 0 && h === 0) return [];
    const f = [];
    if (n <= 1) {
      let y = r, m = i;
      const k = Math.sign(u), x = Math.sign(h), b = Math.abs(u), A = Math.abs(h);
      let L = 0, E = 0;
      for (; L < b || E < A; ) E >= A || L < b && (L + 0.5) / b < (E + 0.5) / A ? (y += k, L++) : (m += x, E++), f.push([
        y,
        m
      ]);
      return f;
    }
    const v = Math.ceil(Math.max(Math.abs(u), Math.abs(h)) / n);
    for (let y = 1; y <= v; y++) {
      const m = y / v, k = [
        Math.round(r + u * m),
        Math.round(i + h * m)
      ], x = f[f.length - 1];
      (!x || x[0] !== k[0] || x[1] !== k[1]) && f.push(k);
    }
    return f;
  }
  const Hl = "smoke-puff", mg = 1, gg = "airplane", vg = 3, yg = "x11-sprite-plane.png", bg = 48, wg = 48, kg = {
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
  }, _g = [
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
  ], Sg = {
    schema_version: mg,
    id: gg,
    engineType: vg,
    sheet: yg,
    frameWidth: bg,
    frameHeight: wg,
    defaultMeasurements: kg,
    frames: _g
  }, xg = 1, Tg = "helicopter", Eg = 2, Ag = "x11-sprite-chopper.png", Pg = 32, Mg = 32, Cg = {
    hotspot: {
      kind: "attachment",
      x: 40,
      y: -8
    }
  }, Rg = [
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
  ], Ig = {
    schema_version: xg,
    id: Tg,
    engineType: Eg,
    sheet: Ag,
    frameWidth: Pg,
    frameHeight: Mg,
    defaultMeasurements: Cg,
    frames: Rg
  }, Lg = 1, Og = "train", Fg = 1, Dg = "x11-sprite-train.png", Ng = 32, Ug = 32, Bg = {
    hotspot: {
      kind: "attachment",
      x: 40,
      y: -8
    }
  }, $g = [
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
  ], Wg = {
    schema_version: Lg,
    id: Og,
    engineType: Fg,
    sheet: Dg,
    frameWidth: Ng,
    frameHeight: Ug,
    defaultMeasurements: Bg,
    frames: $g
  }, zg = 1, Hg = "ship", qg = 4, Vg = "x11-sprite-ship.png", Yg = 48, jg = 48, Gg = {
    hotspot: {
      kind: "attachment",
      x: 48,
      y: 0
    }
  }, Xg = [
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
  ], Kg = {
    schema_version: zg,
    id: Hg,
    engineType: qg,
    sheet: Vg,
    frameWidth: Yg,
    frameHeight: jg,
    defaultMeasurements: Gg,
    frames: Xg
  }, Jg = 1, Zg = "monster", Qg = 5, ev = "x11-sprite-monster.png", tv = 48, nv = 48, rv = {
    hotspot: {
      kind: "attachment",
      x: 40,
      y: 16
    }
  }, iv = [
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
  ], sv = {
    schema_version: Jg,
    id: Zg,
    engineType: Qg,
    sheet: ev,
    frameWidth: tv,
    frameHeight: nv,
    defaultMeasurements: rv,
    frames: iv
  }, ov = 1, av = "tornado", lv = 6, cv = "x11-sprite-tornado.png", uv = 48, dv = 48, fv = {
    hotspot: {
      kind: "attachment",
      x: 40,
      y: 36
    }
  }, hv = [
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
  ], pv = {
    schema_version: ov,
    id: av,
    engineType: lv,
    sheet: cv,
    frameWidth: uv,
    frameHeight: dv,
    defaultMeasurements: fv,
    frames: hv
  }, mv = 1, gv = "explosion", vv = 7, yv = "x11-sprite-explode.png", bv = 48, wv = 48, kv = {
    hotspot: {
      kind: "attachment",
      x: 40,
      y: 16
    }
  }, _v = [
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
  ], Sv = {
    schema_version: mv,
    id: gv,
    engineType: vv,
    sheet: yv,
    frameWidth: bv,
    frameHeight: wv,
    defaultMeasurements: kv,
    frames: _v
  }, xv = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAhAAAAAwCAYAAABAM0OWAAAOXElEQVR42u1d7XXjKhAd3tkmsg2kDEtlpAGnDKQynAZchlAZbiApg/cjHi3GfAgJoUGee05Odp3EBsTM3LnAAMBgMBgMBoORCMFDwGDkwzAMuus6aJpmek0pBUqN0DSnp9e7roO2bdkOGQwGw8TpdNI8CoxXgvZASqmHYXh6fRgGthEGg1El/tuaPDCJYLwSlFLO103lgXH8xAm/eDQYjBWZGGdY7FBiONoccSkNtgIxDEPVtsF2Hbd3rbU+nU5aSsljxWCkOtBXD5xSygdHwgTCP1eOGJBchKF24nD0Z5aLQGittZFHMYlgMFIczD1Y6mEYXtJ4pJST80BHwgTC7WiPHIyQMKACcTRixHM6njwwiWAwFmYor0ggTPKAZIqdh588HJlAYD+P1D97iYZJhNsHoO0ziWAwEh3M+fz9kgTCRR5eVYV5dfIAAHA+fx+yj0wi5pMIe6yO6gseOgmgD9OfA/RlK2x2CuPr6+9LOoyu6wDg3278rutAKQV93/NZfwDQGrTvpMKRHKmLNB5pGcOGUgq0pulo9VNsK4O+74VSCq7X94fTOV3XQS4SQSnAoe9DQ68dU38084fiBOJ8/qbv6Cf724Y8oOMoSR4oZwG/Wap+cDRKqUMXUjoqkW7bVthBEUDTPLZtmPhDkCtEIt7eLtC2bTYSYSoaEyvX+0c5+6gyhTbl7A+rJqxAPE7uyf7WSeku8tC2Lby9XYorD1SzgNPppE1VprQj3ws1EOkcc86c/5RIhB3E9ggKfd8LKeUqJQL3UQ3DoH19qD1gk48XrJqUAfU9EDoAbO9cJ2jvecC+79VnVw0CCuTBN9ZHlPT1r/lqKaU290BIKQ+1nupa36e2J4JS5c+7T5i9JwKPfvuqmFLbV+Fr41Hmdy1trn3cscgM6U2UZuCPEQmfM3SRB7gHDkpGTM2p2DURco4XBcOx9kA8zKc9A1jOsTE3CPqIxN7kkGKbkFT6SEQKaaC2Cdk8fXcEAmHHiBo2Ch9i7Gs5hZFioDaZoKY8UMwC7LaYioNZrU9Kqa26GasNnooDshWIvTPxNW0w3wPH2rQJF5HYmzCZ7aASbENKRCyxoXyXiq/ttZ7QoajyzCX2VY99DQpEKonwGTkV5YFqFhCqvmiSCBzbpe19eo4ElgpcCsQujtDyhUuCjusZ+dQ5ChU3fctmVHxRSIlI8UUl7HQtgdhzOXdNn+z+GAUSmfSwAhGf+D5joKg81JoFuArtpBIAqmuvVBSItZkrEpCaJN2QTVNqo0+JmIOt7HBpwA0lY3vM/bVF3Hx32uzRj7lEqMZll+oJhM/JziEPVJSHWD9qUoFSlAifs6UUICgtYaTOCV9Qo7z5FR3uVnaQU2FZokRsMY9s37bGjqnsPcE+remPa0mudFBO6Yfd5hpUkyfjNe/BSD3VQDVr2VJ5yO2QfBknxWdgr1GnOMlQxkNlPlHbA7FkrFzkgfImrZAdr7WxnOvLVpXaWSRiq0CcgyBSOykSIEX/Nv7e/50yj0rHs1QCUXLc/+QkDk3TAH59fv4AwG36+b0io1ZKwTiOJAsH9X0vmqZ5Omdtn3MH+K3zIKWEpmlAKaXX9AmrVeIEWFNYyXdGHJ/LOI6kxhzH9j6OU/vv4619dTSklN7z8JQqXX59/YXLZf84a46tayxD42wX/rKeEbkExtXPUP/X2NpaezLbdL2+A8Dj+Nq+Z4eia3oYhn/tbVtQw+BsR2yMS9ul+XlN0zh9q7r3zRecXW1GXwozl1m7rlsV88w23PsA5jOZ016llPbZ65r2/cllsMagTo7z42NwDjxlItG2rTCLtbjIw/X6PpGHXI6oRMDIQXa2IG0AoLu+h0brWSQiVExnKyertdZIdOzPM0mQ/frPz2eQ+Pj+3vyZEELknte2A2ma5sm5esmDENBJSbI8u+2HctpYaN6tsXv8rtQF2raHYRjA5X+2HG878BgBF9YGXHOeQcLepvWBd5zGDhOU3M8wJU4u7Qu2Hcc2JPwtTaqGYdBLxvvPmgFxEQfEbwW+W9DIqRKJtm0Fyj4h5WGLzN7HlHOQEqoqRN/3AqTUnScLM0lEzAFsmeW4GLwvG8fXbQXCtpdQNp/b0YUyRHveucjD9foOTQNkyYNPfZg7P4Zh0Jhhm76gRFvnKBHbZuvjkxL4e7/JvurZ0sD2O6Yn6LrnMS6phLRtC6fTaRWJwOfRNM2kVqMKYRI8+/+u111/syYeJBOIueuePgXC838NAFkyrS0Chk95ML9vmdmbbD8kIc6RESmqEEgi+r4HKaW+Xj+dJCIWVE2WvjV842y/7itl7fr7LWR21/iESIRNnE3y8PZ2ASHKEIfT6aSXBs3QHLg7Yq8PUx5p2EVc1841nz/0KREQWNJbn7j8C7aWX9sriZsC79Lga5J1s4z++/sVvr7+TraJ1y6cz9/T6ymv+X7ncnmD0+k0EcA1CgQ+i3EcRdM0WkoJSimQUj7MR58yju1A0uAgGNsuYaRumAopELHP2JtI+O62cJGHHJliQD4UPgcX2lATM/pUKTGHnJhCJKQEJ4mIBZRN1SwhHurLh4KwTaRdeyBmy+wZTWEcR6GUimbpPvJQQnVA4uBa0tkDWmttElMzO1dqXPx45syfmBqXl0A0ziW49/frNI/NgLsmsPrew/xuBjycuxlIifjt60X/Bt4L+vv7b1wAX//n62/3RPhmJMQ3uN1O8PFh/+zxd5S6TX3ItQfiHh8fSIAZJ1wbJo0Yln3eRN9QA+glF3OYnTQlmBSHLWa0rwR5QAfqIg+m011q2FqD7jr5JB8mj9mGQPmsFJG4b+x7yMJiROK+PLNp21KJ9OfnD1wubw/Z/9xnugWRNi81c81hx02pIAstWeDOdhyncRyBwkGP0HgtmW9IkkLzwNj34LSBvu+F1lrnmiOuJau2bQXu/VlDiubYbizor+mTY1/UtDE0pOiGNmqX8oNmsjhnLPB3TeVly7bGFQjLgNOk21v097zvqXXW7CsWFIQQIqQ8zMkcli4N+OTDHDIpFTlxmRIhdWxn+lzVJZ8Q8TspU5byUk9hbK3AuezNRR5wya7UfodxHIVNIpCExTLWOVnt3O92xn27dQ+b8SzCujrbdz0fHHOfDaCCqAF07kTLDLh2thtZQo2qWyVPkYSWNM12+trkShi3Dsg5xsxu767L1XohwKoDkVoyutQZc1eVPV+dh63OObvOYGPdhvP5W5/P3xoAnv699vuc38Hz7mabSqpBc8/I71VjIXbxkV0HwlWYZq9z5ZEiUdoY/+KwL+qa82XO09AX9mvOl92mHHMu5EdcS5Nzik3lmMe+mglzS8TXcGPo2udUW1Xlrf1KfAlj4fG1z88f+Pi4PWSHexxfmyNH+45qutZ9tzhC6JMPzZ8vYZ85pcTS2QOOM2YRPz+f8PFx8y5nlFi+iDlg16kkIQTo+/FUcwkD/79HhmAuY/iUB3PJrvSzX9OvOftkfIrKnFMYZrBesmwZ8h+h95NS6pgNrPGXJmlY+qxNm3X59BrmUMwvl1Yf1rZ5b7+4uBNA/DKtNRUmc1e6i5WRfbgyOVA5Dd9rTqZWE/OPVeujVOnUViRcCsTe7cU2hpQH+5puyqWr59pmrB+YYYdU0LWVKNcorqGqrRSqglK7CyNXjKipD3Ypa6gRpuRGmUC4yEOqMedYeoldZGNLiKHPqF1GDJXiDkm5FLNhLOm+11JFyjibxNkmDzU5UN89GDmJ0Jr3WmOTUsrJ/lOeTanbUUO2W2scq+1iqurJAwUFYo7BeMlDwuVYuS5yymngsQttKBtBjPzElAiK/aFyF0aMPPiUB8q3WZZSCLfKaJe0x/ZbthIXyka37n9tNwGn+qPa2lw1gdhLgXAZjG00pnxrG1lqW6ldJV2rjJh6pXoNSgRFArFEeahNxdr6Ns7FBMLiEEuDublkYauXoWe4NXmi5gtzJaI19WOy78Q6P6xARCayy7gMmRmy7qre8eHVdhvnHOWhViUCM3sqBGKt8lCTLB0ipHu2a4t5in4s9PxK2L5P/ayZQFSfzbMCsdyofI4Pg2lOo8p5pCqHg6ola0wJWLiHAJ8bdSWCkgIRUh7MIJRy5JoyifDZP4W5sYWPMFWXvdbuXfOm9jjGBKKwYdjZobn7fG8nYi5bbGFUFCZaTeuQc3bM26QhpHZRCxRUFIiQ8hDKaOeQCcrLGUfa0JcawPGZl7T7oxEICoryaxGI3/qR2qVA7PUQkETEjkoe0YlQNuS5xCFV8aIU3CgoEDHlYY79zCES1G2htuOoeey+rM+15xpHRMZiBcImEPvufoaXyURqWofMmSFSVCL2ViBSlYejkNPQHHsVArGH4khlHxijHP7b6o3x9jUKEAIElUupSsGqhkiyEpkQQuB9J+KOpdXq7ndnwPX6/lD/vus62JNE+K7zLkEect9t0bYtPiYxGRbRufVKsKtb7lV9UJjY4SJExoEIxF6O04f7PeoPRnbkpYxaIO5+J8d79X0v3t4u0LYtGRKxB5H2lEbPeiV3LUHCnlsULqfbOnGornQxg+EgEEWqn6UiVvWxdvA6JJ09EXvsgVi75+GIiJWnPoICcfS9XYwXUyButw+SHR7HURw5C3m4TOhF1WVUIjAj2zP7vFzein6e2Ufse07loUaIJ3X9WGjbVtR4WRWDEWTFFDZQhtrHT+n4SoRxZLd4MS37s7dWAVBdA4CpsNArKw8MBmNzcr6N48Tsx876mCUzSpMIzMZRnSm1Rox2YKogW342kiO8dhgAXlp5YDAYlakOrkIz9nlszv4ZpYHFkUofbyu532avPjIYDEZ28uC6rOoVijkxGBzUGQzG0ZFtE6WvzsLRj00xGCHgkgUfrWMwGEfDn1xvhOuu9q53pUZoGvX0+sNpAQbjBUgEg8FgMBgMBoPBYLw0/gcTjWyen08+0AAAAABJRU5ErkJggg==", Tv = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAQAAAAAgCAYAAAD9qabkAAAHjklEQVR42u1d7XXzKgwWPVkiXcb2GO8C6RiYMZIF7hg4y6Rj6P5IlCgEgzBg0zack1O3tUGgr0cSJgoWNARA398VgIJ3+7MNEVCptwz8TuYCIH1y7nm339u01m++/7C2kyq/xLvze6TP5BqlNxJ5t7/ojCU6WH2wms/+dSSC2D7t1lrUWiP9/Ak0/wYUnqsfvH2U8Pwha1RSCYke+oTGpc8aRoAveinjoxSonwSpjTFqHHWzhqo1/ubIfkznUmT/I0f5tdYYE9JSSrjUGNUyAlwQ+KK7DMgRFmOMatmrDsOg+r5vHqVM0/SSn4it6xr8bVb2JQ/drCoCAEo81dahRGkkssYz5LlC6zvnndb0UETnWsYqZb4UnlCoElvPNfnbrOzHHrgtIHZddzcCt+viE9lacbcyZK7QcuWSKvlahiAXYtfM/fA8hdTzt5LzWkP2P1LgBi0iwb7z+T8AuIiEYQkcKV1JyA0H1sqJ8DWcpgmstff6ujQPwuPBmt4JAbAfhqqJ19zcT9/3MAyD0loH9ym0lPNaS/Z3KZ1M0/T0e9f9g/P5HLxnDe8zDIO60vNAIefzWdUQwlKMCPU1DINyDam1FvthgJxYsAT9XIioP86DuXu2in+n23peNykZ1QJ/c5tPzl0eVIEdWmvsug6pWWuRx1hd12EsXi0Jf2gsRHwKR2IhyRIksnVshwBorUVE3AyixuLsliA1yaakjxb4K33elXOeg1uS29ilEnazOAgAMI4jPIcEZ9X3/SqJIK01TtMEpBBXJHIBgM9VEUho0Ql6lkIfFuA+Z6WUcukwxkRDgqXeKfbcOI5gjCk2pvQZ37x5qJrrkamKMNdia14X9TzknfQhJAeitYghAPK45HXJ60usUCkE4NKBiDQ+AlyKIgDJve5YsYRoSt/uPXfPdmuHwwUlxqgmApIgk9Jr7s73cLjck30+emLJw9I8roV8Hgjgcvf+HIVn66BE8a67vp5DAFqQ2gbApcE1RAwaifpGhPviudcSmrkBcg1SbJ/EUnhK684NgWT9ayjj4XC508GNUc64KeEfd0Bzyh/qMybvvo/r9EobgdhzZASIlq7rxHro9p0cAnRdhwT9XbgLlUtOBG84DRye8U0pPjjqhUUKFADd+4BPoccPhwsej/sXCOxAwyR4npqMpbnS9TRNMI4jGmNUqfEkUHS/PwLAdfzjsYfTqX6CjMsBrUPpDUm3MfjvXjkjRfv+/oLT6VPFkBIleXP576OF66FUDlQK46lDsrBECP0MDZrK+ND97vjuwhhjVCgrOte3r4TZDwNM1opoJiMwjiMMw+DGaC/xYmxN5v5/OFxwvz8+Md+97vs+GJ9K+CHdDcqV0M1NpPYZ+z/FuqG5f319e5XR17fvb8/Kf+WhtfaJv6FGcsf75rmEmFLGSvHXqgaizyDExnD7/kixPNSpj8kPz2mqvolHMNOdNDdGWutFJRHezzAMivrg1y00Em4f4+majGDNxKcPZpJg1niPwVqLxhjFDY7PEMQ8ce1GoYh77dK7pNF+hpAB5HoSaztotM3BxeNx7xX8aZrgfD5HYU/IutLizSk7/Z088NzzD/rmvX8u/OXQv+97cEMiX6WgJPwPJcFC/8sJA0j4aa25R3ZDgZwwiCHZOw9preeaD3UgwIsjkhjG2BoRfUoppbVGmj/Rd70+ini6W8qkr69vOB6vg35/f8Ejjl4GJXNiIanySwQsxQNzhrqwlMeMJVGRE2ah61GoHNd1XVUDTeVg3/g1y8G+3A7RQGOXyIHQOs+FemR8JEYWEZDelBxHAwAa6XrpCUpcDqZpQu4QaE2kebDF2UiqBNTIhPqedSsPa5TAErKyIg+YQoe0IsNLQVCoFJoyNmWiqcX4sbQk5yuB8bZkXKk81OJx7rNuKdTdpBfrc5cDRUpkkaXjIyLy+PxmB5PgXg0kwiApOl4JS20ECnkAbvmvFn/9zVDrt08AuIAxn0+b0ZZ4/piM8+Sdj8fSZFupEDiEBE6nT0VVGNKXe9Iwh55QTX4OAZR+k8ln0WpY1NpzSe1T+GYmOHsgggigBPqYq7/TnoS6COAxv5Sk45K9AFvLTJbc3pBAEVrm3vbiSln6jTDajJM7iZ98nkDq24MEx3N3QkpCAM/r4Cg9w2Dp2L75SRxDzphbO4xc2ecbx3Id6Yui13oNlASIE7z1QQ1bGJKtvFPoHuLHc0x+eTIAISFbUxlLzXlLfpWQfb5dmCP3jyXE8PeuJ2tB8m56quenOjYvvUiPYXKPcypF1xbnCdQ6VzFn3Ne8xid03T8AAHjN06SP3+Kc18h5SWhLORSUaEG8liN5xSY7N8XheS3P71qrLZBIDWv8m9AHzz2UgOIteOSWjgRLkXtJ2FZMX30QvVTMz8cIGYAt2xbHk2+RB5EagVrnQm6V+/mNx88XPbPR9dS1lLRF5d8SifwV9NGSR27hWPDSektt8VZgvqOpZmtpD34oPltzLOmRW3RfLn2t7AeJzbnkUWRb8bd2o6Pms7/D8f09cG2jj1Zq27W/k+H9fZR5bfdegp/dWkQftTzxb/TIDcjP8oTC+6ug3+jjraA/u/0P+rggDXgUNLkAAAAASUVORK5CYII=", Ev = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAKAAAAAgCAYAAACVf3P1AAACr0lEQVR42u1bUXKEIAxNOnsv4GTRkwEnoz8bG6nbKqgLbN5Mp2tbnUieL3nBAigUCoVCoXgDsOZk732Sx8451CVV3ALvfUopJQBIAJCMMctnXR3FLeRjAubIlVGheIVH6YkhBCajKOgIkNJwD1v+s5ZbDY7XOVfdYjWdFP4yxgyrgHmb0fr9ycok4255jb9q1G+apqHbDGstWGvBGLNSeWsttEZCjhfwt+gRUbMkfNReYGQSokhm4tbi+Z1J2EI5Xsgn4usFX0q+PxP7S/UlWlDCFfk2ckNEY5oQeaNbybnSBJTiiFqFEMBaC0QE1loIIWze6zuVsHfyVZsQY8yVJmRzxFODow25MSZ57xMRLfeaN/rvMiav4uBYiWj5PGwJvqoMczKXJxgrxUWcfyQhMUacpglYZVgBt1TnznL8n/JJFY8x4rAEvJp88zyf01g/z1+52YMkZPJxCX5XT/gX+TgmbhlaJ1+zCggAP+Q7ETHG0vOaUMKRlK8bF4yIi/LwXK7kGCvLeIwRpRG5Wwn3Kh/H2oufaHYO6L0H5xwQ0SrhkmBHjrmfrHHs8zwjAKTcFV/tjvcqn4ixG2DpguSLnZeA0oXna18x2jmrNBFRyokuS/RZa7FH+eTveiNfcQmW5DhbAZ1zKBPGSZbJ/i+2rb8/sy+a5xll8l/2hPXbdpvbayMoX7UC3DAHbB5754RQ9kLA5hy0tzlfty64B+xxx1vlc0/Z5W1Aub49u917XDDix5JQki/GCIhY7bx5Fppfq6c53yUElE/188XHZ9H4zBehpRKGEFYvMcQYiwbg+TrLfd1RyFftglfkg9XuxUf+c5J0x7Vkyftoec2RDEcxAXlBeMditXX2oQRkY5KrY80IRhJwRKeLNU/7qxEFKBR3uWAln0KhUCgUCoVCoTiCb0mdhBMUJkvTAAAAAElFTkSuQmCC", Av = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAYAAAAAwCAYAAAAYeq1+AAANKElEQVR42u1d25Xbug6FvPKbAq4bSAPzL00Bp4BpYBpIAbIKSAPTQAo4Bcj6nwbSgG8BKQDnw6YMQSBFUnx5TKzlNY7lyHxsABsgSAFUqVKlSpUqVapUqVKlSpUqVapUqVKlyrPKBesY1PGrsl/w9qpSpRo+q++UYjyrEa9jsdP4f/bv+Nm/P6sTcOh3CMNRpUqVSn7t5BC7823bzv+g759h4tu2xc/+HT77d7ADwbHZNvq671T29Tjt3duXlGNRCcdO8kv1v7ixjOYA8NbZX90P+Hn+A+r9E0QBs+G/9TeA8imj/+jKuKf91PGlGIe9vzG3F9evvU48Jgng/fb5rUfFqdTuMH0xO4J84/Ut1o0pavYbwtJBc2xUtEP7+vP8Z2ffufKZlPGC5UcHodqXop+7fwOV4nN5GT6QqcgXm6NHjVKldlPy5d8vZQsUHm4YuJlKft90uhwlAlDsX0r5fI000ColMzN+Fe1Qx0c/i9eWZ00NlRe9mPC/TwdqOibNfErX/PSLZT/mz+TUcHpdjuIAGmIAqfEjjBgfGzCLCULK8iTGP01T4hC9dEMRMgceq6/+qZBmI/K114EQ6ZhUqY+SMedq0MONs6T7FBdLJ6BLc16ipYyCOwBkwKadfexU0BoU4zjiOI5Gzx+e/dsY/EdIBYVaD4jVV7/7YlByk2oeTamPkG3N5SS22ha3XSZb8Ld7g3EcYRxHtMd4ONJ3yGsIHiWkVe28t7fvewQAOJ/P8Ld703p5xQAwGcBTsOPgSskXSquUrY+W81UKMdnSiTjtQhYFcAL8t3uD8/kMyo4om+I3P359+FaQEShEAUxs6PqXGv+u625/3+D7+ffif70MHzQtkIHN6RaXUi0yWf3OIoX28/wHpmlClk3xvXdWkYjBLAQbgcYxuj62bYvTNK0WtvWL2jnmRxqrFBHjWm46j8oW0HFTxl/ZDwCA0+kEAIDDMDR2RI/rsu69sY3hU0DNPUWi/d7r62tTrhLr26WM/+l0UhNGnEA3OwFq/DGpAyjVUIrtQKlKhhrPK05y9tFNqSj+27adMaLXgbLxDnddRgBYkRxGdjLotI7UlIF7igeAa85fMv4rfqB1AsGdVNiJ8FOA4tkcMiew+kLXdaAU5GXN7gqNdNwZQ0BjYzT+VEFSKUNohVfVPgobbkpejk70fY8SydE7gSom+6GIMWX+1E6ez2e+eNw46pb1d6JFAH3fwzAM0LatpwKkZj7awZtL+qZpAuwBmuHuBNTkqcnkq/5u7D+X0mf53dW+CV1oXAZW/BifhP9hGAokBjIGaF56ywmkdQCp05n+7UQ4ioOiw4ayMcrmhMGKPE6HsBMigpzmt1bvpf+bTuxyg2wiFv3jxp9GB1fjf/Fsj9OYbC3KbVyX1griCx9Tg/EHfdsfqzae6QXmNk4G/CNc89ELZqrmhq9vvDitaYRo83JdLqw++Nk8nU43AA0KGYRpmiScL/Qj3J4R2b41YSbkfnMTAxqGYWEg07I673THPJDKM9N+hWH+Vh4bpRBShYsKKOq9GvOt6xkjssVO2Q3jb8mG8q8FbOFfYHclslfkY071lkcCzPg7pLX2zZdUNUPxQvVStd90ves6eH19tbCRLu2+f5djg2OEpn6ordlvq/XtDRABaBdLxYnhXi4dk3OvBOj7fj7Mbsv4r5k/7Dy/536WDD1UjufNFWCmaZrfn7tp5Zh012lEdlvoQ0hYlvkyfMC/8L9FOZwuWthmQzFTAW740eHfnrXljWyo8Ue25KWMP2f+6GwrnEjY/GrbFtWiNM0mKAfL8W57XZErqmtt2xId8Nmpu8i3GyOBrutmjDfDfdz7vrcoEfXLLEStAtKlT1SnZMYZisWFYxfUM9szf5/fX7N+aaFUhd+qDRTYCjy0rVvXKbMDWFd63EozY2AGKU54OwAATjBwJpSZNZtzzxL+KU7CMrtoOrKKeqlDo07ab7HSLQqR1ol4O6iD5VhX65Gm6yb8E0fXhBhn20hAs0YQFC/fchjaK6iGyCzOK9RECigODBr+UuavwLVk/j798KvI6fteHE8a3pqu6xbplfH/1f0AuJ9rhKFSF7R4XAGet0kxIWU0EQBOfY/5KmiOzvNLjSTrT+YFf3nRlxIG7nyFCpXVXO6Fheuhijy6om3mxl+6Hl+W43yLBGYnoNrIsa8pHsCQDjdJCoiyO8aAEoW89safpnwocLquE5m/bPyTtNeYcuAMf+u6TiRFtH++gVl4SEzTVWqc27adjSb2iwF2WNROLybDwhl12nTo5qLp3EYaKVoYf4ecuF4HTYcquo61+nzrehqnq8c+tTM0HaRLXxF7uhsnh9Adk7yyZGTW+dxQSuuvPKZqHxpymnP+sRXYrAht284vPu6666a9GjpnEEps86LUIPGFPMhSTWOeY4obbmhkw5PyoT+Lti+ID2fL0gKlGfthyI0t1hR2OeE0jbl0PU0EsMq/Z6gOgtD5R7cqoO0qiGx1vZmqfcxtslkDCCVSDpSH32Q9IGgljkuFhMZpF4Ejmyq4wvYBIF/wlbDvz/yd52EzBZQS/0pi7nHIVx2UYSOYUA1RQriOapBtqn220z5Bjc9KIf52b1K52m5R5aUbi8COc2Y/FlJeVEpV5V8Y3i4DLRP/8nEcnPjwBV/K/OOkPPVkTLcIfDqdAh+zLuN/m/CE0YMt7EtOgJS25rChcgiMQslW3/d4q6qZ/4LTKYLxZBzHuX2k5Gtud9u2i8/VC9NtSkLTi47nnvcOr6hpONT8LscR9su5kMvk0qfi0LLdy/LCPO2lbaLjKenDNvbD9gMtsJgY+4HmR3+PLezT+VBz1Pc9ro+SzhlPahrPJ86+rjWqUswDSEEvGX/aB0yvuFjAKxrwTRii484VgRouN0zFI0Jb+Dc7gHRtpU7JxtjYG//0jiDmS9/fODpvg31u/Mn3nOWwD0j6QWA7fhfX7DbFKImWx0W1+4+uuvtV+8Ro44WXezWZrH4TJk1hf9yETYUEXxhmrDYhidiugpNy1aHTFy5t1TlKXc7fLuUZR3ebzNjXp7l8+rZtN12qg6jt8q3MO+wDvX4QTEael1jmkn/g//D9/HvlBOyrfWIYGf1uw+YGyJSv1IZTUgRqUKVdk1ROp5Ng4FKdcirjX9oHQBx7Ikd1vTc9znzL+NtjP/743jF5gcfFvt0eEpvqIJvTWS3HNXwIs38nZNwKjlt4u1pYpTtrpRxMk7zSJGUlS6rTFd3uv1UhoZPbuS5NuvOB9Ph32wkfV8ZxRF31jHu1Tyln8Jf/cKAQtpRjnxt/tXdimibrsdiZAtILPzxK6oQdOwzPiqZpWlUWqEhAMxEaBYgNumPg5zWYPjs2JfbJtlaaMtrlPB6zRDEU/9v7AGKvIc33R55GUONmx/y3TphMbYR10XLJj0W9WC8oc+xzgsOZ/6/uh3Nq8RBLiTmL9t94kQ5U38+/V+22r3WOm1LYf49jIY/sc1fUrbwoNWTsNNFEhuCCtviX9SCJ08XP/n2V7lTHmdvl/I/ZNzvajVueR0CGTAOZnMA0TbvSPgEcgJ9cz6SBRUool9Ct5oYQzDLnf2zSgVtSPpdFuJIYkb2i+uRFlwtjx2zrGcrQ0ocIJZ6XeUMhX/Nyz/lfEoxnDOJ08ajcK0NXTJFAZgfgPkCMAWXKF0IzTdPKCdB/bzP/nApgCr23WPUj5EplXJkiAd2iWKhzi1zbzJm++YFIUedltZtcl+5cM/9HxM+x2aczKfrqnqLiTkAisMvdytb3DYy2YM9E5QMWZTLQjfXTtuR6+HUVadekbhezUhaXhbGQ+M/9TOy2bVF3ro7aUauODNfj/ythb6sv5fdVtzgMHgU1wbf0+ylAzInI8eDz6hRi94srwTiOWuP/q/uR7Hm1tF3KKbljPyz7Nx2nTI/5iHy8wxfBYok659+mJqMCZEoBhWLzlZHnBjd3AtLBeXJ4HK+t9AHguvYkfHg6WoyJxvg/C75z9zNlRmH9Gwf3G9jL9/Nv7asM8Sl9zL0I9lgPQQ83R+u+87woNWg8Rxrq+Fz7tuafT95nOibV+LvM2SXi7vJQ5dd2D6jnnxziA/yrGbxctc4556Dcsdc5Ac1xwvgIfQrF/nUPVpGNf8rnEXwFJ1FqeambBC8DDZ9DjMWqSmXS1eDbj9H1r+QEXJ4oFRb/Fy3rtik9Di3cEeqZf8XZM0b0UfYB4Abgb59nrcvWPaUn/2RVRXQPmy9IDw0DuJaGckeQqm24jjxmYxwf+7K+vQwfi8VeuJ2rUzYZerbo4pL01F1LIHovUiCAvBDmtwiWMy9ZF3wfTTSlck3aJqzxn3ABmHIxgfFXqQLwzZ1tuTmXl+EDwVsRqeEN+cxg13tV4/9oktvQIQO5qRQz7jDk8X5VHoNkHuJ1ZoE7/spoeKsxr5LOAakUVK70T5VHkTx26aA34D75KF4ieSniMX0BnVmVKk5+gJ55lfv8qypVCjOe1bhWeQrJ8PjHKlWqVKlSpUoVjfwHayNAk4W2lYEAAAAASUVORK5CYII=", Pv = "" + new URL("../assets/x11-sprite-monster.CQ0rjkuc.png", import.meta.url).href, Mv = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAJAAAAAwCAYAAAD+WvNWAAAE20lEQVR42u1c7ZKrIAwNTt9LeDL1ydQn4/4xTjY3+NEaSHbLTGcr1e054eQDpAJ827dpt77v8zAMeRiGvHVl7Me/+JKuxfNbtHme7353pnwOOP24RtP273x2di49puN4F9+LGzulFKQTY4wwjiP0fZ9jjBBjzOM47p+v6xo2Q+a+73/0UxHhMen/0bb/81gr8MkAEAjfHTPyQBwoIo4LsW/9QUtA+L3DMORlWbhNRUHEGGGaph/n0GvWdQ10HD6xfSh57bIsME3T/vkwDDnGCMuyQIxxHxwEhX0AAEgUz6ef4/GZwTQi0TiOovE3g8MwDLAsC6zrCn3f/zcQxOgAAHyAdntKgrsbdej19HvGcQR0XG7zcRz3MaHnvSvajwREjylgBIpCQkFQYdGIRY+PxIOD9rSA0JjU+PSYi17iciZ6DSfA6Ij4ERPFjFyobT8UDtyNpl0hvENKKSBwFAASWJZlFxIVCBobX1IaRKCcpIZ45nn+LxJw3Gh0jvmKaDaDn/Z9knolwXDHpoJHQUl25320H3HfrYPCUfri3suB88h0pV2IRI+nMOTEIww1PMd0lHKPvPwp/LQepSkUswOPPKX3d6L/Ozw6SfkkUoQrnlBSOY8667rCNE37e8n478wEztJwSilIKZdHHu69JVFJTvX0jAzTF7UHFQ+3+VHUKYmHjEFAwWCB/VENhJGHe4DkhVIdwQfrJLyrzWBoHUELYCyWpRRAa42zwp/UbaqpuFTPHY3HEX4+DmwG+vksrLSGgCGUguTGx4E5CPEShqwppNIMR5osUFGd1UIFLirrQBQzFQsvpGndWgP72UW5VCfxviOwFyJRFfGU1oKucrHAA/GmlC5j18TdPRGhjmogPiU21MKdVWorPLCsuCMeTdzhU08orZuUZgSGItBtLi1SmHXM4UkiV0KoVHi2FpBXHhYwv7RJ8vUIjEhIZPubLYjoKgeh0MVBMcFDwivYvG0Ke6ewJjcDSySCpShknYMFvF3NAcIIhOsOfPUTGm77uDtZELD/SbyPCSilFPjWCX6/hd+ZtzYQpa0sZ8sUrSKoBbxqWyeuTjFrr07/Nuyt8Xa1PYOT7PvedDqQagqK3VIN1wJv15JsjLF4Y9V6XWEB99WFUE28oSbBs/029O6w1TUhi7hb4u1aejElZEU8vw23Nt5qAiqtT1hv3nDXxqsqIFpMH214slZEe8PdEm+zCFTIyeY92gvukohcFdFSkcc3OwlL7GZqCY+4b2D2UQMhoZIns7BqTjyecEuY6funxVNFQJifjzZ5W0wFXnFTzDXwvloS9DQb84ab71XXSrWvlgStbSr7ALvZwl8bq7qAeF4WPDd4EIx17K3s3Gwl+uli7ou9Ddauhld4bEfYrS18XsCqNg5VaiC6pcCL9/LfXVnG3xJrp+0VdBeip20bnvGznaDZpYCk2YDH2ZYn/C3wdjVIeRSPNDBeNtLXxKsiIJqP6eNdvDXEbp0D2rsF3k7bC7w26RcmViNQ6Rcx2jMwtVlYSimwp4q6TF/eZo8t8KqmMDJzcScebxzmecbHL1d9iohqET1Nk9vCmXFwlXJrYlZdSHzyR/wtBoSuBXngQZ8dtKWzrPW4vSoC+rb24gfy1H13KcxzI14M2l6sVb+5H4Avhy+Hv+0FXx6n7R/TxFVLNfJEQgAAAABJRU5ErkJggg==", Cv = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAASAAAAAwCAYAAACxIqevAAAIBklEQVR42u1dWXbsKgzEd33Zx10GyTKyj7c/7kfifhhrBAnobukcn87goexGRUkInFJYWFhYWFhYWFhYWJiJlZRKSanEkwgLexKHFe+bUzm3+vfAPw9//dn+LLUjmn2Ye8NGGubx1df+Sk7lPPY8d/v76DVQx8w/56wxeD43y2uUlMox0ednPKOwlY5dUimlv9ccPV7TO156/VRtgl6zJoBLj8uEOL2K4oIv0dfT4P/OH1MUTo+SsTpf2BuSUC/xeJBPt7MLyaIlsBGiofBo9tHi5/4GkZ8H+fTgDwtDcwmi3qzY9o4m+IUkVPIvcTaKCFVahvg59SJx/IcyrBQRid8wiT1LfYV6evG8ySgJzVI9avwCEjr3o8jHijyp43ucGToGusa5X0tWns/f0tr7DAJ6M8IiHbjYhyweSojdJ+8VMtROZ600RsKxnZRSENGbhGJonqHsM9xLqjhEBZVC39/OivWmCgjls0vopMUfNqORTUzc1oli6TXPHEnbSFaQTzd+IBSzUG7aY0fwW4Zp4fRhtwY5m+TE+Z1TIZQqJyR03np/aOvFL8lPtaNZZvgzvPV0Mhr8EgLBckKP+y2pnEnq7/xRtKOF2/lPhGA2pOBJQK1SuVXLFpkjtQ5M1c7cHBdzsqIb5SE3IX5pY4bw30aWCl+xiw2H7xIacfkgMHR9R8d/NpaWOATmiNOGqvM9LMFwQ0TGqobB8Ex0nZqESl/tTPszVNSoLU1owyfu3rT1R+RzSfrRLquk9Cj+MEuFk2W9/40EZuaFIBIqBDml/z/b43vCk9GGitW3oESa4BqZ27mM7oEtQBSGWL25HFUie5Gy2ZqMsPzBDhW3ovAKIRcoBFt5bxwRPX5u8yAJDuUsGhVGFD2KU/sMrPBjUz56jC1cNCbLFcSwFRlx5PNMRIQpHOoep4+QIUnjG0kieSTvBkTN8r5gYJ7dlBCXmOOF4afajYWNVl6Lw6vy5OEV1JAwlbDN/CMBibSJTY6IZmLnlBCoioQVxFzuaTSHJcmhYfVAZJFiwkeu2NCQycO0BN5LkJb4tSHYSrXifm1WIeS9wrHbyBBDQFxINjUHlK6kghbtlXs4Rqo9QcJ6tNFxlcyaMI4kuQTnmTQq6Ny/ViJQoppSKuf/6s/e0bOVs9bb+3iavM+uOSGUSPKdVERqaeH8Ku75SsJiqv7H8juT1jFRf2dJtxphu5C143fUzt/qIo8CEN4k/M8dgj0hAXHhI7sBimJ1zgpqrC3mS16IqCmyTlBrcg8WyWCwhsrgfi7kIMQPqQdONZ2bNf5ZhhZZeuDXJGh3HBXrJqHiN5zNKoKC/50Lf6XFjEvwG4QZVslZiii0+FtVo/0/2F6T30JyI/gt8mGuCmiVYnBRc3mN8rn0KlzolZERs4zX2HgT/e2ZaxOqaSxP1XufKCEl//COUlkRhj0ZAVGJ2ZFtShI6X5PkoMzVhpNONUHUwutStSNdXsRL1VELx0uGysmixJJKN4mmOQvLafFr7bB0atEFjzkLeku+lOMrHSfu4/j5+fxUPcTjd0H03+Nd1c8ngwW4p8sOn81new+Di7pDjnEuhA7hh87fLjSPfXf1c7HCD91Djb9uv6dz/v3679A6NXVMfQ/g8/nFxy0w77UIPYd/qaLgRmG2UUBM4eFtS8xIkrMaassDWCVKfR/Zr6qby/tAy6pqVAwafjmrUO7c0tfraEMnMARLa3J3Zuf3wC8NvXZLQEsxk0PYE+aHUQR0wZIAAsowCVEVvqMNFzs3hl+LAyxUnISfIqfv/EF+948h+5TcVlH0yHN5YvUjorz3nDCyijvLcz4ezoydi8VHzAeDCMgVN5B4pvBrek2uhKCnV8aKEVlsBR89kswJkxCHp+NHjdFOpKko5JuFDXQ8hgRb5YPNx+J6dE3PKjmXFL8k3OTISRUiMktc3Gajj6otRiV5Lba/mrRiaQ+kd4OmZ1Bx/oovGs3rYAuMZfjeoHyQVz5Fi1+lgpT3JVFAOzjxqhKPFcrpz7sSEDaK0pKSVo6b48RGd+rRttz0Lp/N/5U90HGkw2o074b/83c7KkLJd/IEz5V+RqBuRJTgZ+NWxY0UA0Lzx3qfP7Qved40fzoQ10ZC7UgbUubXAN5hNrF0EmkbdpFLlU6siIaeqQh/ZvAn2eTWXgXErfQoydFA+7UTXaFjdkv6osWYQTavn6eCnBZyTIiAsIYyS+5TKzGy+DO91rMFAY3mMTTXl76kcFenluIPe5GkmKR+iiIbbkH2GQoIWrcZ3AfBT63DTFVMQ2s5e6kAyXeibYce+Gf6RhDTiygfqiGPvo7Zew4Y9yYMboIlN19MSkCjyq13lULJcSteMb0qjxT2RgQkfqle8ZldfXkVT9G/Dueh/hSz3C+jggPv0moX9Jc6OYSfIyYP/N3fWxBRmAUxaF8ouEL9iELP1B/CWKmHZ8QfqYywtyE7LnwZ6Y3FdUIOC9tLr00t1TGCf0V9UiiisCAggjyoXNFuzjeCfwfy8bY/4XZhXnL8LPY8P61kOrTEhGUIwBUaShQbRRwa/D3LaayaxhFzysKGYnSvBmShgERvXbVWcAmvMWrDL2iW+yj+Wepn5G0dEboFkbwkfpXjepYRpOb980n2eh/p8L12lcWwsLBO9TJKPtjL+zzxX4bUhTkZbOi+HV5f0aFo8Ie6CQuVJiAIa8eoc0AQaVgrq1mOPYM0gpjCwhY61G4OuDshxChYWJiheSwCHxYWFhbmYP8A30eM9u9EhssAAAAASUVORK5CYII=", Rv = {
    "x11-sprite-plane.png": xv,
    "x11-sprite-chopper.png": Tv,
    "x11-sprite-train.png": Ev,
    "x11-sprite-ship.png": Av,
    "x11-sprite-monster.png": Pv,
    "x11-sprite-tornado.png": Mv,
    "x11-sprite-explode.png": Cv
  }, ud = [
    Sg,
    Ig,
    Wg,
    Kg,
    sv,
    pv,
    Sv
  ];
  function Iv(t) {
    const e = t.sheet ? Rv[t.sheet] ?? t.sheet : "";
    return {
      ...t,
      sheetUrl: e
    };
  }
  const Lv = ud.map(Iv), Ov = Object.fromEntries(ud.filter((t) => t.engineType != null).map((t) => [
    t.engineType,
    t.id
  ]));
  function dd(t, e) {
    return t !== "classic" ? null : Lv.find((n) => n.id === e) ?? null;
  }
  function Fv(t, e) {
    const n = Ov[e];
    return n ? dd(t, n) : null;
  }
  function Dv() {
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
  function Nv(t) {
    return t.zoom * t.tileWidth;
  }
  function Uv(t) {
    return t.zoom * t.tileHeight;
  }
  function Bv(t, e) {
    return t.frames.find((n) => n.index === e) ?? t.frames[0];
  }
  function _a(t, e) {
    const n = Bv(t, e);
    return {
      ...t.defaultMeasurements,
      ...n == null ? void 0 : n.measurements
    };
  }
  function No(t, e) {
    return e === Hl ? Dv() : dd(t, e);
  }
  function $v(t, e) {
    var _a2, _b2;
    const n = No(e.packId, e.manifestId);
    if (!n) return null;
    const r = Nv(t), i = Uv(t), a = e.xHot ?? ((_a2 = _a(n, e.frame).hotspot) == null ? void 0 : _a2.x) ?? 0, c = e.yHot ?? ((_b2 = _a(n, e.frame).hotspot) == null ? void 0 : _b2.y) ?? 0, u = e.scale ?? 1, h = n.frameWidth * r * u, f = n.frameHeight * i * u, [v, y] = t.worldPixelToScreen([
      e.worldX,
      e.worldY
    ]), m = {
      x: v - a * r * u,
      y: y - c * i * u,
      w: h,
      h: f
    }, k = _a(n, e.frame), x = Object.entries(k).map(([b, A]) => ({
      id: b,
      x: m.x + A.x * r * u,
      y: m.y + A.y * i * u
    }));
    return {
      bounds: m,
      attachments: x
    };
  }
  function Wv(t, e) {
    const n = /^#([0-9a-f]{6})$/i.exec(t ?? "#ffffff"), r = n ? parseInt(n[1], 16) : 16777215;
    return [
      (r >> 16 & 255) / 255,
      (r >> 8 & 255) / 255,
      (r & 255) / 255,
      e
    ];
  }
  function zv(t, e) {
    var _a2, _b2;
    const n = e.devicePixelsPerTile() / e.tileWidth, r = [];
    for (const i of t) {
      const a = No(i.packId, i.manifestId);
      if (!a) continue;
      const c = a.frames.find((L) => L.index === i.frame) ?? a.frames[0], u = {
        ...a.defaultMeasurements,
        ...c == null ? void 0 : c.measurements
      }, h = i.xHot ?? ((_a2 = u.hotspot) == null ? void 0 : _a2.x) ?? 0, f = i.yHot ?? ((_b2 = u.hotspot) == null ? void 0 : _b2.y) ?? 0, v = n * (i.scale ?? 1), [y, m] = e.worldPixelToDevice(i.worldX, i.worldY), k = y - h * v, x = m - f * v, b = a.frameWidth * v, A = a.frameHeight * v;
      if (i.manifestId === Hl) {
        r.push({
          x: Math.round(k + b / 4),
          y: Math.round(x + A / 4),
          w: Math.round(b / 2),
          h: Math.round(A / 2),
          color: Wv(i.tint, i.opacity ?? 0.7)
        });
        continue;
      }
      !a.sheetUrl || !c || r.push({
        sheetUrl: a.sheetUrl,
        x: Math.round(k),
        y: Math.round(x),
        w: Math.round(b),
        h: Math.round(A),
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
  const Hv = (t) => t.flag === true || t.type === "boolean";
  function qv(t, e = []) {
    const n = (r) => {
      const i = r.oneOf ? r.oneOf.join("|") : r.name.toUpperCase(), a = Hv(r) ? r.type === "boolean" ? `--${r.name}` : `--${r.name} ${i}` : i;
      return r.optional ? `[${a}]` : a;
    };
    return [
      t,
      ...e.map(n)
    ].join(" ");
  }
  function Vv(t) {
    const e = t.startsWith("$") ? /^\$[0-9a-f]+$/i.test(t) ? parseInt(t.slice(1), 16) : NaN : t.trim() === "" ? NaN : Number(t);
    if (!Number.isFinite(e)) throw new Error(`${t} is not a number`);
    return e;
  }
  function Yv(t, e, n = {}) {
    const r = {};
    for (const i of Object.keys(n)) if (!e.some((a) => a.name === i)) throw new Error(`${t} has no ${i}`);
    for (const i of e) {
      const a = n[i.name];
      if (a == null) {
        if (!i.optional) throw new Error(`${i.name} is missing: ${qv(t, e)}`);
        continue;
      }
      if (i.type === "boolean") {
        if (typeof a != "boolean") throw new Error(`${i.name} is true or false`);
        r[i.name] = a;
      } else if (i.type === "number" || i.type === "integer") {
        const c = typeof a == "number" ? a : Vv(String(a));
        if (i.type === "integer" && !Number.isInteger(c)) throw new Error(`${i.name} is a whole number`);
        r[i.name] = c;
      } else r[i.name] = String(a);
      if (i.oneOf && !i.oneOf.includes(String(a))) throw new Error(`${i.name} is one of ${i.oneOf.join(", ")}`);
    }
    return r;
  }
  function Sa(t, e) {
    return `commands.${t}.${e}`;
  }
  class jv {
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
      const n = Gv(e);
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
        i = Yv(e, r.args, n.args ?? {});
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
      const c = await r.run(a), u = this.normalizeResult(c), h = u.undo ?? ((_a2 = r.undo) == null ? void 0 : _a2.call(r, a));
      h && this.undoStack.push(h);
      const f = {
        command: r,
        context: a,
        result: u
      };
      return this.emit(f), u;
    }
    async dispatchShortcut(e, n = {}) {
      const r = this.shortcuts.get(cl(e));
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
        id: Xv(e),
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
      for (const r of n) this.shortcuts.set(cl(r), e.id);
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
  function cl(t) {
    return t === " " ? "space" : t === "+" ? "plus" : t.split("+").map((e) => e.trim()).filter(Boolean).map((e) => {
      const n = e.toLowerCase();
      return n === "cmd" || n === "command" ? "meta" : n === "ctrl" ? "control" : n === "esc" ? "escape" : n === "space" ? "space" : n === "plus" ? "plus" : e.length === 1 ? e : n;
    }).sort((e, n) => Gc(e) - Gc(n) || e.localeCompare(n)).join("+");
  }
  function Gv(t) {
    return {
      ...t,
      labelKey: t.labelKey ?? Sa(t.id, "label"),
      descriptionKey: t.descriptionKey ?? (t.description ? Sa(t.id, "description") : void 0),
      groupKey: t.groupKey ?? (t.group ? Sa(t.id, "group") : void 0)
    };
  }
  function jc(t) {
    const e = [];
    return t.altKey && e.push("alt"), t.ctrlKey && e.push("control"), t.metaKey && e.push("meta"), t.shiftKey && e.push("shift"), t.key === " " ? e.push("space") : t.key === "+" ? e.push("plus") : e.push(t.key.length === 1 ? t.key : t.key.toLowerCase()), cl(e.join("+"));
  }
  function Gc(t) {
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
  function Xv(t) {
    const e = Math.random().toString(36).slice(2, 8);
    return `${t}:${Date.now().toString(36)}:${e}`;
  }
  function Kv(t, e, n = {}) {
    return {
      stream: t,
      timebase: e,
      devices: n,
      events: []
    };
  }
  const Jv = /* @__PURE__ */ new Map();
  function Uo(t) {
    return Jv.set(t.name, t), t;
  }
  Uo({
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
  Uo({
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
  Uo({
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
  const fd = "command";
  Uo({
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
  function Zv(t, e) {
    return t.subscribe(({ command: n, context: r, result: i }) => {
      r.source === "replay" || (i == null ? void 0 : i.handled) === false || e(fd, "do", n.id, JSON.stringify(r.args ?? {}), String(r.source ?? ""), String(r.actor ?? ""));
    });
  }
  class Qv {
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
      return (_a2 = this.stop) == null ? void 0 : _a2.call(this), this.stop = Zv(e, (n, r, ...i) => {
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
      const n = Kv(e, this.timebase, {
        [fd]: {
          dialect: "command"
        }
      });
      return n.events = [
        ...this.events
      ], n;
    }
  }
  const Bt = new jv();
  let hd = () => 0;
  function ey(t) {
    hd = t;
  }
  const ty = new Qv(() => hd(), 1).attach(Bt), ys = [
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
  ], pd = Object.fromEntries(ys.map((t) => [
    t.id,
    t
  ])), md = 1023, ny = 816, ry = 0, iy = 2, sy = 20, oy = 48, Xc = 4096, Kc = 8192, ay = 42;
  function ly(t, e, n) {
    const r = Math.floor(e.length / n), i = (y) => y === ry || (y & (Xc | Kc)) === (Xc | Kc), a = (y, m) => {
      if (y < 0 || m < 0 || y >= r || m >= n) return false;
      const k = e[y * n + m] & md;
      return k >= iy && k <= sy;
    }, c = [], u = [];
    for (let y = 0; y < r; y++) for (let m = 0; m < n; m++) i(e[y * n + m]) && (u.push([
      y,
      m
    ]), (a(y - 1, m) || a(y + 1, m) || a(y, m - 1) || a(y, m + 1)) && c.push([
      y,
      m
    ]));
    const h = c.length ? c : u;
    if (!h.length) return {
      ok: false,
      why: "There is nowhere here that can flood"
    };
    const [f, v] = h[Math.floor(Math.random() * h.length)];
    return t.setTile(f, v, oy), t.floodCount = 30, t.sendMessage(ay, f, v, true, true), {
      ok: true
    };
  }
  const cy = 5, uy = 6, Jc = (t, e) => {
    try {
      return (t.getActiveSprites() ?? []).some((n) => n.type === e && n.frame !== 0);
    } catch {
      return false;
    }
  }, Zc = (t) => {
    if (!t) return 0;
    let e = 0;
    for (let n = 0; n < t.length; n++) e = e * 31 + t[n] | 0;
    return e;
  };
  function Qc(t, e, n, r) {
    if (!t) return n(), {
      ok: true
    };
    const i = Zc(t);
    for (let a = 0; a < e; a++) if (n(), Zc(t) !== i) return {
      ok: true
    };
    return {
      ok: false,
      why: r
    };
  }
  const qs = {
    ok: true
  }, ul = [
    {
      id: "monster",
      label: "Monster",
      make: (t) => Jc(t, cy) ? {
        ok: false,
        busy: true,
        why: "The monster is still about"
      } : (t.makeMonster(), qs)
    },
    {
      id: "fire",
      label: "Fire",
      make: (t, e) => Qc(e, 40, () => t.makeFire(), "Nothing here will burn")
    },
    {
      id: "flood",
      label: "Flood",
      make: (t, e, n) => {
        const r = Qc(e, 20, () => t.makeFlood(), "");
        return r.ok || !e ? r : ly(t, e, n);
      }
    },
    {
      id: "meltdown",
      label: "Meltdown",
      make: (t, e) => e && !e.some((n) => (n & md) === ny) ? {
        ok: false,
        why: "There is no nuclear power plant to melt down"
      } : (t.makeMeltdown(), qs)
    },
    {
      id: "tornado",
      label: "Tornado",
      make: (t) => Jc(t, uy) ? {
        ok: false,
        busy: true,
        why: "The tornado is still about"
      } : (t.makeTornado(), qs)
    },
    {
      id: "earthquake",
      label: "Earthquake",
      make: (t) => (t.makeEarthquake(), qs)
    }
  ], xo = [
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
  function Or(t, e = false) {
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
    const h = t.atlasTileWidth * 4 * t.zoom / c;
    t.viewport.setScreenSize(i, a), t.viewport.configure({
      tileWidth: 1,
      tileHeight: 1,
      screenZoomFactor: h / u
    });
  }
  function bi(t) {
    if (typeof t.cssPixelsPerTile == "function") return t.cssPixelsPerTile();
    const e = t.canvas;
    if (!e) return 0;
    const n = e.getBoundingClientRect(), r = n.width > 0 ? n.width : e.clientWidth;
    return r <= 0 ? 0 : t.atlasTileWidth * 4 * t.zoom / (e.width / r);
  }
  function dy(t, e, n) {
    if (typeof t.panToKeepWorldAtScreen == "function") {
      t.panToKeepWorldAtScreen(e, n);
      return;
    }
    t.viewport.panToKeepWorldAtScreen(e, n);
  }
  const To = 3, fy = 9, gd = 2e3, vd = (t) => t >= gd ? Math.min(10, t / 600) : Math.max(0.4, Math.min(1.5, t / 600)), yd = 10, hy = 4, py = 2;
  let bd = yd;
  function my(t) {
    bd = Math.max(3, Math.min(30, t));
  }
  const wd = (t) => t >= gd ? bd : To, eu = (t) => {
    const e = Math.max(0, Math.min(1, t));
    return e * e * e * (e * (e * 6 - 15) + 10);
  };
  function ts(t, e = To) {
    if (t < 0 || t >= e) return 0;
    if (e <= To) return Math.sin(Math.PI * t / e);
    const n = Math.min(hy, e * 0.4), r = Math.min(py, e * 0.25);
    return Math.min(eu(t / n) ** 2, eu((e - t) / r));
  }
  function kd(t, e, n = 0, r = To) {
    if (t < 0 || t >= r) return null;
    const i = fy * e * ts(t, r), a = 1 + 0.25 * Math.sin(n * 2.399), c = n * 1.618, u = 0.6 * Math.sin(2 * Math.PI * 13 * a * t + c) + 0.4 * Math.sin(2 * Math.PI * 21 * t + 1.3 + 2 * c), h = 0.6 * Math.sin(2 * Math.PI * 11 * a * t + 0.7 + 3 * c) + 0.4 * Math.sin(2 * Math.PI * 17 * t + 2.1 + c);
    return [
      i * u,
      i * h
    ];
  }
  function ql(t, e, n = performance.now(), r = 0) {
    const i = vd(e), a = wd(e);
    let c = 0;
    const u = () => {
      const h = kd((performance.now() - n) / 1e3, i, r, a);
      if (!h) {
        t.style.transform = "", c = 0;
        return;
      }
      t.style.transform = `translate(${h[0].toFixed(2)}px, ${h[1].toFixed(2)}px)`, c = requestAnimationFrame(u);
    };
    return c = requestAnimationFrame(u), () => {
      cancelAnimationFrame(c), t.style.transform = "";
    };
  }
  function gy(t, e, n) {
    const r = [
      ...t.querySelectorAll("[data-shake]")
    ].map((i, a) => ql(i, e, n, a + 1));
    return () => r.forEach((i) => i());
  }
  const _d = [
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
  ], xs = [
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
  ], _i = 128, as = 960, Sd = 10, bt = {
    melting: false,
    rule: "melt",
    flow: -7,
    edges: "wrap",
    steps: 1,
    offset: 0,
    quakeEnergy: 10,
    quakeSeconds: yd,
    quaking: false
  }, dl = /* @__PURE__ */ new Set();
  function vy(t) {
    return dl.add(t), t({
      ...bt
    }), () => void dl.delete(t);
  }
  const Bn = () => dl.forEach((t) => t({
    ...bt
  }));
  function yy(t, e) {
    var _a2;
    const n = t == null ? void 0 : t.micropolis;
    n && (bt.melting = n.heatSteps > 0, bt.rule = n.heatRule === 1 ? "eco" : "melt", bt.flow = n.heatFlow, bt.edges = ((_a2 = xs.find((r) => r.wrap === n.heatWrap)) == null ? void 0 : _a2.id) ?? "wrap", n.heatSteps > 0 && (bt.steps = n.heatSteps), Bn());
  }
  const Bo = (t, e, n) => Math.max(e, Math.min(n, Math.round(t)));
  function by(t, e) {
    bt.flow = Bo(e, -_i, _i), t.micropolis.heatFlow = bt.flow, Bn();
  }
  function wy(t, e) {
    bt.edges = e, t.micropolis.heatWrap = xs.find((n) => n.id === e).wrap, Bn();
  }
  function ky(t, e) {
    bt.steps = Bo(e, 1, Sd), bt.melting && (t.micropolis.heatSteps = bt.steps), Bn();
  }
  function _y(t, e, n) {
    bt.offset = (Math.round(n) % as + as) % as, bt.melting && e && xd(t, e, bt.offset), Bn();
  }
  function xd(t, e, n) {
    e.tileRotate && t.rotateMapTiles(e.tileRotate), e.tileRotate = n, n && t.rotateMapTiles(-n), t.render();
  }
  function Sy(t, e, n) {
    const r = t.micropolis;
    bt.rule = e, !bt.melting && n && xd(t, n, bt.offset), r.heatRule = e === "eco" ? 1 : 0, r.heatFlow = bt.flow, r.heatWrap = xs.find((i) => i.id === bt.edges).wrap, r.heatSteps = bt.steps, bt.melting = true, t.render(), Bn();
  }
  function xy(t, e) {
    const n = t.micropolis;
    (e == null ? void 0 : e.tileRotate) && (t.rotateMapTiles(e.tileRotate), e.tileRotate = 0), n.heatSteps = 0, bt.melting = false, t.render(), Bn();
  }
  const Ty = [
    1e4,
    1e5,
    1e6
  ], Ey = 2e9;
  function Td(t, e) {
    const n = t.micropolis, r = Math.max(0, Math.min(Ey, Number(n.totalFunds) + Math.round(e)));
    return n.setFunds(r), t.render(), r;
  }
  const Ay = 1e4;
  function Py(t, e = Math.random) {
    const n = Td(t, Ay), r = e() < 0.25;
    return r && t.micropolis.makeEarthquake(), {
      funds: n,
      quake: r
    };
  }
  const ls = /* @__PURE__ */ new Set(), fl = /* @__PURE__ */ new Set();
  function My(t) {
    return fl.add(t), () => void fl.delete(t);
  }
  function Cy(t) {
    return ls.add(t), () => void ls.delete(t);
  }
  function Ry(t) {
    bt.quakeEnergy = Bo(t, 1, 10), Bn();
  }
  function Iy(t) {
    bt.quakeSeconds = Bo(t, 3, 30), Bn();
  }
  let Jr = null;
  function Ly() {
    Jr == null ? void 0 : Jr();
  }
  const Oy = (t) => 2e3 + 400 * t, tu = 1023, nu = 20, Fy = 44, Dy = 56, Ny = 2048, Uy = 4096;
  function By(t, e = Math.random, n = setInterval, r = clearInterval, i = () => Date.now()) {
    const a = t.micropolis, c = t.mapData, u = bt.quakeSeconds, h = 0.3 + 0.7 * (bt.quakeEnergy - 1) / 9;
    if (my(u), bt.quaking = true, Bn(), a.makeEarthquake(), ls.forEach((E) => E(Oy(bt.quakeEnergy))), !c) {
      const E = setTimeout(() => {
        Jr = null, bt.quaking = false, Bn();
      }, u * 1e3);
      return Jr = () => {
        clearTimeout(E), Jr = null, bt.quaking = false, ls.forEach((N) => N(0)), Bn();
      }, 0;
    }
    const f = [];
    for (let E = 0; E < c.length; E++) (c[E] & tu) > nu && f.push(E);
    for (let E = f.length - 1; E > 0; E--) {
      const N = Math.floor(e() * (E + 1));
      [f[E], f[N]] = [
        f[N],
        f[E]
      ];
    }
    const v = 0.05, y = Array.from({
      length: Math.ceil(u / v)
    }, (E, N) => ts(N * v, u)).reduce((E, N) => E + N, 0), m = (E) => {
      let N = 0;
      for (let T = 0; T * v < Math.min(E, u); T++) N += ts(T * v, u);
      return h * (E >= u ? 1 : N / y);
    }, k = i();
    let x = 0, b = -1, A;
    return Jr = () => {
      r(A), Jr = null, bt.quaking = false, ls.forEach((E) => E(0)), Bn();
    }, A = n(() => {
      const E = (i() - k) / 1e3;
      if (E - b >= 0.8 && E < u) {
        b = E;
        const T = ts(E, u);
        fl.forEach((I) => I(T));
      }
      const N = Math.floor(f.length * m(E));
      for (; x < N; x++) {
        const T = f[x];
        if ((c[T] & tu) <= nu) continue;
        const I = e() < 0.15 + 0.3 * ts(E, u);
        c[T] = I ? Dy + Math.floor(e() * 8) | Ny : Fy + Math.floor(e() * 4) | Uy;
      }
      t.syncMapViews(), t.render(), E >= u && (r(A), Jr = null, bt.quaking = false, Bn());
    }, 100), Math.floor(f.length * h);
  }
  let xa = false;
  function $y() {
    if (!xa) {
      if (Bt.get("sim.toggle-pause")) {
        xa = true;
        return;
      }
      Bt.registerAll(Wy()), xa = true;
    }
  }
  function Wy() {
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
            oneOf: Bl.filter((t) => !t.disabled).map((t) => t.id)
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
        enabled: fn,
        run: (t) => {
          const e = t.simulator.micropolis, n = t.simulator.micropolisengine, r = t.args, i = e.getTile(r.x, r.y) & 1023, a = n.WORLD_W, c = n.WORLD_H, u = Xm(r.tool, r.x, r.y, (y, m) => y < 0 || m < 0 || y >= a || m >= c ? null : e.getTile(y, m) & 1023), h = e.doTool(jm(n, r.tool), r.x, r.y);
          t.simulator.render();
          const f = Zm(n, h, r.tool, i, u);
          return {
            handled: h.value === n.ToolResult.TOOLRESULT_OK.value,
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
        enabled: Ta,
        preview: ({ simulator: t }) => ({
          label: (t == null ? void 0 : t.paused) ? "Resume simulation" : "Pause simulation"
        }),
        run: ({ simulator: t }) => {
          t && t.setPaused(!t.paused);
        }
      },
      ...ar.map((t) => ({
        id: `sim.speed.${t.id}`,
        label: t.label,
        description: `Run the city at ${t.label}: about ${Math.round(Vu(t))} steps a second`,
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
        enabled: Ta,
        run: ({ simulator: e }) => {
          e && (e.setSpeed(t), e.setPaused(false));
        }
      })),
      ...ul.map((t) => ({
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
        enabled: fn,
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
            oneOf: ys.map((t) => t.id)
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
        enabled: fn,
        run: (t) => {
          var _a2;
          const e = (_a2 = t.simulator) == null ? void 0 : _a2.micropolis, n = t.args, r = pd[n.option];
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
            oneOf: xo.map((t) => t.label.toLowerCase())
          }
        ],
        policy: {
          risk: "reversible",
          allowLLM: true
        },
        enabled: fn,
        run: (t) => {
          var _a2;
          const e = (_a2 = t.simulator) == null ? void 0 : _a2.micropolis, n = t.args, r = xo.find((i) => i.label.toLowerCase() === n.level);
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
        enabled: fn,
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
          "keyboard",
          "pie-menu"
        ],
        shortcut: "=",
        policy: {
          risk: "safe",
          allowLLM: true
        },
        enabled: hr,
        run: ({ simulator: t }) => {
          t && t.setTileSet((t.tileSet + 1) % or.length);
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
        enabled: hr,
        run: ({ simulator: t }) => {
          t && t.setTileSet((t.tileSet + or.length - 1) % or.length);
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
            oneOf: or.map((t) => t.id)
          }
        ],
        policy: {
          risk: "safe",
          allowLLM: true
        },
        enabled: Ta,
        run: (t) => {
          const e = or.findIndex((n) => n.id === t.args.set);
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
          "keyboard",
          "pie-menu"
        ],
        shortcut: "plus",
        policy: {
          risk: "safe",
          allowLLM: true
        },
        enabled: hr,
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
          "keyboard",
          "pie-menu"
        ],
        shortcut: "_",
        policy: {
          risk: "safe",
          allowLLM: true
        },
        enabled: hr,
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
            oneOf: _d.map((t) => t.id)
          }
        ],
        policy: {
          risk: "destructive",
          allowLLM: true,
          requiresApproval: true
        },
        enabled: fn,
        run: (t) => Sy(t.simulator, t.args.rule, t.tileRenderer)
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
        enabled: fn,
        run: (t) => xy(t.simulator, t.tileRenderer)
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
        enabled: fn,
        run: (t) => _y(t.simulator, t.tileRenderer, t.args.offset)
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
        enabled: fn,
        run: (t) => ({
          handled: true,
          message: `Funds: $${Td(t.simulator, t.args.amount).toLocaleString()}`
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
        enabled: fn,
        run: (t) => {
          const e = Py(t.simulator);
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
        enabled: fn,
        run: ({ simulator: t }) => {
          var _a2;
          const e = t.micropolis, n = ((_a2 = t.micropolisengine) == null ? void 0 : _a2.WORLD_H) ?? 100, r = ul.map((i) => [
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
        enabled: fn,
        run: (t) => ({
          handled: true,
          message: `${By(t.simulator).toLocaleString()} tiles going`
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
        enabled: fn,
        run: () => (Ly(), {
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
        enabled: fn,
        run: (t) => Ry(t.args.energy)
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
        enabled: fn,
        run: (t) => Iy(t.args.seconds)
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
        enabled: fn,
        run: (t) => by(t.simulator, t.args.flow)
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
            oneOf: xs.map((t) => t.id)
          }
        ],
        policy: {
          risk: "reversible",
          allowLLM: true
        },
        enabled: fn,
        run: (t) => wy(t.simulator, t.args.edges)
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
        enabled: fn,
        run: (t) => ky(t.simulator, t.args.steps)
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
        enabled: hr,
        run: (t) => Vs(t, -1, 0)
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
        enabled: hr,
        run: (t) => Vs(t, 1, 0)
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
        enabled: hr,
        run: (t) => Vs(t, 0, -1)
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
        enabled: hr,
        run: (t) => Vs(t, 0, 1)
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
        enabled: hr,
        run: (t) => iu(t, ru(t, 1.025))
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
        enabled: hr,
        run: (t) => iu(t, ru(t, 0.975))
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
        enabled: fn,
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
        enabled: fn,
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
  function Ta(t) {
    return !!t.simulator;
  }
  function fn(t) {
    var _a2;
    return !!((_a2 = t.simulator) == null ? void 0 : _a2.micropolis);
  }
  function hr(t) {
    return !!t.simulator && !!t.tileRenderer;
  }
  function Vs(t, e, n) {
    var _a2;
    const { simulator: r, tileRenderer: i } = t;
    if (!r || !i) return;
    Or(i, false);
    const a = bi(i);
    if (a <= 0) return;
    const c = 48 * Number(((_a2 = t.args) == null ? void 0 : _a2.scale) ?? 1);
    i.panBy(e * c / a, n * c / a), r.render();
  }
  function ru(t, e) {
    var _a2;
    const n = Number((_a2 = t.args) == null ? void 0 : _a2.factor);
    return Number.isFinite(n) && n > 0.5 && n < 2 ? n : e;
  }
  function iu(t, e) {
    const { simulator: n, tileRenderer: r } = t;
    !n || !r || (r.zoomBy(e), n.render());
  }
  let Ys = X("road"), gi = X(null), Ea = X(null), Aa = X(0), Xi = X(0);
  const Lt = {
    get activeToolId() {
      return o(Ys);
    },
    get toolRevision() {
      return o(Aa);
    },
    setActiveTool(t) {
      var _a2;
      ((_a2 = Ss[t]) == null ? void 0 : _a2.disabled) || o(Ys) !== t && (o(Ys) === "query" && K.clearZoneStatus(), R(Ys, t, true), R(Ea, null), R(Aa, o(Aa) + 1), lg(t));
    },
    get hoverTile() {
      return o(gi);
    },
    get hoverRevision() {
      return o(Xi);
    },
    setHoverTile(t) {
      var _a2, _b2;
      if (t === null) {
        o(gi) !== null && (R(gi, null), R(Xi, o(Xi) + 1));
        return;
      }
      const e = Math.floor(t[0]), n = Math.floor(t[1]);
      ((_a2 = o(gi)) == null ? void 0 : _a2[0]) === e && ((_b2 = o(gi)) == null ? void 0 : _b2[1]) === n || (R(gi, [
        e,
        n
      ], true), R(Xi, o(Xi) + 1));
    },
    get lastToolFeedback() {
      return o(Ea);
    },
    setLastToolFeedback(t) {
      R(Ea, t, true);
    }
  }, Ed = "" + new URL("../assets/all.BfktESpU.png", import.meta.url).href;
  var zy = ne('<canvas class="tileview-canvas svelte-1ogsnyu" tabindex="0"></canvas>');
  function Hy(t, e) {
    St(e, true);
    const n = {
      ...Do
    }, r = [
      Ed
    ], i = 16, a = 16;
    let c = null, u = null, h = null, f = null, v = false, y = false, m = X(false), k = X(null), x = null, b = false, A = false, L = X(false), E = true, N = 0, T = null, I = false, O = null;
    function H(F, ye) {
      if (!I || !O) return [
        F,
        ye
      ];
      const Ye = F - O[0], ut = ye - O[1];
      return Math.abs(Ye) >= Math.abs(ut) ? [
        F,
        O[1]
      ] : [
        O[0],
        ye
      ];
    }
    function W(F) {
      if (!I || !ee) return F;
      const ye = F[0] - ee[0], Ye = F[1] - ee[1];
      return Math.abs(ye) >= Math.abs(Ye) ? [
        F[0],
        ee[1]
      ] : [
        ee[0],
        F[1]
      ];
    }
    let he = X(false), ge = [
      0,
      0
    ], ke = [
      0,
      0
    ], ee = [
      0,
      0
    ], fe = false, Ce = false, me = false, We = false, oe = false, ve = false, xe = 0.05, ue = null, se = 1e3 / 60, z = [], be = null, Pe = 0;
    const _e = {};
    let q = null, Ae = null, De = "";
    function Qe(F) {
      if (!c) return [
        0,
        0
      ];
      const ye = c.getBoundingClientRect();
      return [
        F.clientX - ye.left,
        F.clientY - ye.top
      ];
    }
    function Z(F) {
      !f || !o(m) || !x || (Or(f, false), ge = Qe(F), I = F.ctrlKey, F.shiftKey !== o(he) && R(he, F.shiftKey, true), dy(f, x, W(ge)), mt(), we(), Ie());
    }
    let U = 0, Q = 0;
    function re() {
      if (!c) return {
        vx: 0,
        vy: 0
      };
      const F = c.getBoundingClientRect();
      return Nm(ge[0], ge[1], F.width, F.height);
    }
    function Ie() {
      if (U || !(b || o(m)) || !f) return;
      const F = re();
      !F.vx && !F.vy || (Q = performance.now(), U = requestAnimationFrame(Le));
    }
    function Le(F) {
      if (U = 0, !(b || o(m)) || !f) return;
      const ye = re();
      if (I && o(m) && ee && (Math.abs(ge[0] - ee[0]) >= Math.abs(ge[1] - ee[1]) ? ye.vy = 0 : ye.vx = 0), !ye.vx && !ye.vy) return;
      const Ye = Math.min(0.05, Math.max(0, (F - Q) / 1e3));
      Q = F, Or(f, false);
      const ut = bi(f);
      if (ut > 0) {
        const Tt = o(m) ? -1 : 1;
        f.panBy(Tt * ye.vx * Ye / ut, Tt * ye.vy * Ye / ut), o(m) ? x = f.viewport.screenToWorldTile(ge) : (ke = Qt(), Lt.setHoverTile(ke), yr(ke[0], ke[1])), mt(), we();
      }
      U = requestAnimationFrame(Le);
    }
    function st(F) {
      o(m) && (F && o(k) !== null && F.button !== o(k) || (R(m, false), R(k, null), x = null, window.removeEventListener("mousemove", Z), window.removeEventListener("mouseup", st), we()));
    }
    function G() {
      window.addEventListener("mousemove", Z), window.addEventListener("mouseup", st);
    }
    function ae() {
      return {
        source: "keyboard",
        simulator: q,
        tileRenderer: f,
        tileLayersLength: r.length,
        args: {}
      };
    }
    function Y() {
      return fe || Ce || me || We;
    }
    function qe(F) {
      const ye = {};
      return fe && _e.left != null && (ye.left = F - _e.left), Ce && _e.right != null && (ye.right = F - _e.right), me && _e.up != null && (ye.up = F - _e.up), We && _e.down != null && (ye.down = F - _e.down), ye;
    }
    function Ne(F, ye = performance.now()) {
      if (!f || !q || F <= 0) return false;
      const Ye = qe(ye);
      if (Object.keys(Ye).length === 0) return false;
      Or(f, false);
      const ut = bi(f);
      if (ut <= 0) return false;
      const { screenDx: Tt, screenDy: He } = Om(Ye, F, n);
      return Tt === 0 && He === 0 ? false : (f.panBy(Tt / ut, He / ut), mt(), we(), true);
    }
    function $e(F) {
      if (!Y() || !f || !q) {
        be = null, Pe = 0;
        return;
      }
      be = requestAnimationFrame($e);
      const ye = Pe;
      Pe = F, !(ye <= 0) && Ne(Math.min((F - ye) / 1e3, 0.05), F);
    }
    function ot() {
      typeof window > "u" || be === null && (Pe = 0, be = requestAnimationFrame($e));
    }
    function Je() {
      be !== null && typeof window < "u" && (cancelAnimationFrame(be), be = null), Pe = 0;
    }
    function j(F) {
      nn();
      const ye = performance.now();
      _e[F] = ye, Ne(1 / 60, ye), ot();
    }
    function Se(F) {
      delete _e[F], Y() || Je();
    }
    function ze(F) {
      z.indexOf(F) < 0 && z.push(F), ue === null && (ue = setInterval(ct, se));
    }
    function Ve(F) {
      F === null ? z = [] : z.indexOf(F) >= 0 && z.splice(z.indexOf(F), 1), z.length === 0 && ue !== null && (clearInterval(ue), ue = null);
    }
    function ct() {
      if (!f || !q) return;
      const F = ae();
      oe && Bt.dispatch("view.zoom-in", F), ve && Bt.dispatch("view.zoom-out", F);
    }
    function mt() {
      const F = f == null ? void 0 : f.viewport;
      if (!F) return;
      const ye = `${F.panX},${F.panY},${F.zoom},${F.screenWidth},${F.screenHeight},${F.screenZoomFactor}`;
      if (ye === De) return;
      De = ye;
      const Ye = f ? bi(f) : 0;
      Ye > 0 && K.setMapView(F.panX, F.panY, F.screenWidth / Ye, F.screenHeight / Ye), K.bumpMapCameraRevision();
    }
    $y(), pt(() => {
      K.mapRevision, y && f && we();
    });
    async function Me(F) {
      console.log("TileView.svelte: initialize:", "micropolisSimulator:", F), q = F;
      const ye = F;
      if (ey(() => ye.ticks), !q || !c) return;
      if (v && f) {
        console.log("TileView.svelte: initialize skipped (already initialized)"), Vn();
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
      ], Tt = new URLSearchParams(location.search), He = (Tn, zn) => {
        if (!Tt.has(Tn)) return zn;
        const Ke = Tt.get(Tn);
        return Ke !== "0" && Ke !== "off" && Ke !== "false";
      }, xn = He("pointer", true), ft = He("ghost", false);
      E = He("ants", true);
      const Zt = Qu(c, {
        prefer: ut
      });
      if (Zt == null) {
        console.log("TileView.svelte: initialize: no supported renderer backend!");
        return;
      }
      h = Zt.backend, u = Zt.webglContext, console.log(`TileView.svelte: using ${h} tile renderer`);
      const Et = q.micropolisengine;
      if (!Et) return;
      const mn = Zt.renderer;
      if (await mn.initialize(c, Zt.context, q.mapData, q.mopData, Et.WORLD_W, Et.WORLD_H, i, a, r), f = mn, mn.zoomMin = 1 / 64, R(L, xn && mn instanceof Lr, true), Bt.setDefaultContext({
        simulator: q,
        tileRenderer: mn
      }), mn instanceof Lr && (mn.onNeedsRender = () => we(), ft)) {
        const Tn = Math.floor(Et.WORLD_W / 2), zn = Math.floor(Et.WORLD_H / 2);
        Xt = [
          {
            tileX: Tn + 3,
            tileY: zn - 1,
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
      if (y = true, f.panTo(Et.WORLD_W * 0.5, Et.WORLD_H * 0.5), f.zoomTo(1), f.tileLayer = 0, q.setTileSet(Gp()), K.registerEarthquake((Tn) => Wt(Tn)), K.registerMapCamera({
        get: cn,
        set: rn
      }), K.registerMapPan((Tn, zn, Ke) => {
        Ke ? yn(Tn, zn) : (nn(), f == null ? void 0 : f.panTo(Tn, zn), we());
      }), typeof window < "u" && c.addEventListener("wheel", Jt, {
        passive: false
      }), v = true, Vn(), g(), typeof document < "u") {
        const Tn = () => {
          const zn = document.hidden;
          q && q.setPaused(zn), zn || requestAnimationFrame(() => {
            Vn(), we();
          });
        };
        document.addEventListener("visibilitychange", Tn);
      }
      const dr = c == null ? void 0 : c.parentElement;
      dr && typeof ResizeObserver < "u" ? (Ae = new ResizeObserver((Tn) => {
        requestAnimationFrame(Vn);
      }), Ae.observe(dr), console.log("TileView.svelte: ResizeObserver attached to parent."), requestAnimationFrame(Vn)) : (console.warn("TileView.svelte: ResizeObserver not supported or parentElement not found. Falling back to window resize."), typeof window < "u" && window.addEventListener("resize", un), requestAnimationFrame(Vn));
    }
    function we() {
      if (!(!y || !f || !q) && q.syncMapViews()) {
        f.mapData = q.mapData, f.mopData = q.mopData, f instanceof Lr && Vt(f);
        try {
          const F = bn();
          F && (f.panX += F[0], f.panY += F[1]), f.render(), F && (f.panX -= F[0], f.panY -= F[1]), mt(), f instanceof Lr && f.animating() && !N && (N = requestAnimationFrame(() => {
            N = 0, we();
          }));
        } catch (F) {
          console.warn("TileView.svelte: render failed:", F);
        }
      }
    }
    let rt = 0, jt = 0, vt = 0, Gt = 0;
    function Wt(F = 600) {
      if (F <= 0) {
        rt = 0;
        return;
      }
      rt = performance.now(), jt = vd(F), vt = wd(F), Gt || (Gt = requestAnimationFrame(qt));
    }
    function qt() {
      Gt = 0, f && Lt.hoverTile !== null && !o(m) && (ke = Qt(), Lt.setHoverTile(ke), b && yr(ke[0], ke[1])), we(), performance.now() - rt < vt * 1e3 && (Gt = requestAnimationFrame(qt));
    }
    let Ze = 0;
    function nn() {
      Ze && cancelAnimationFrame(Ze), Ze = 0;
    }
    function yn(F, ye) {
      if (!f) return;
      nn();
      const Ye = f.panX, ut = f.panY, Tt = bi(f) || 1, He = Math.hypot(F - Ye, ye - ut) * Tt / Math.max(1, Math.min(f.viewport.screenWidth, f.viewport.screenHeight)), xn = Math.max(350, Math.min(1400, 350 + 450 * Math.sqrt(He))), ft = performance.now(), Zt = () => {
        if (!f) return;
        const Et = Math.min(1, (performance.now() - ft) / xn), mn = Et < 0.5 ? 4 * Et * Et * Et : 1 - (-2 * Et + 2) ** 3 / 2;
        f.panTo(Ye + (F - Ye) * mn, ut + (ye - ut) * mn), we(), Ze = Et < 1 ? requestAnimationFrame(Zt) : 0;
      };
      Ze = requestAnimationFrame(Zt);
    }
    function Qt() {
      const F = f.viewport.screenToWorldTile(ge), ye = bn();
      return ye ? [
        F[0] + ye[0],
        F[1] + ye[1]
      ] : F;
    }
    function bn() {
      if (!rt || !f) return null;
      const F = (performance.now() - rt) / 1e3;
      if (F >= vt) return rt = 0, null;
      const ye = bi(f), Ye = kd(F, jt, 0, vt);
      return ye <= 0 || !Ye ? null : [
        Ye[0] / ye,
        Ye[1] / ye
      ];
    }
    let Xt = [], wn = [];
    function kn(F, ye = []) {
      Xt = F, wn = ye, we();
    }
    function ur() {
      return o(L);
    }
    let hn = false;
    function at(F) {
      hn = F, we();
    }
    function Fe() {
      return f instanceof Lr;
    }
    function Vt(F) {
      var _a2;
      const ye = F.overlays;
      ye.sprites = zv(gs(), {
        worldPixelToDevice: (ft, Zt) => F.worldPixelToDevice(ft, Zt),
        devicePixelsPerTile: () => F.devicePixelsPerTile(),
        tileWidth: i
      });
      const Ye = Xt.map((ft) => ({
        march: 8,
        ...ft
      })), ut = Lt.hoverTile, Tt = Lt.activeToolId;
      if (ut && !o(m) && !o(he)) {
        const ft = wo(ut[0], ut[1], Tt), Et = (((_a2 = Ss[Tt]) == null ? void 0 : _a2.cost) ?? 0) > K.totalFunds ? Fp : {};
        ye.tileCursors = [
          ...Ye,
          {
            tileX: ft.x,
            tileY: ft.y,
            tilesW: ft.w,
            tilesH: ft.h,
            tool: Tt,
            pressed: A,
            ...A ? {
              throb: 1
            } : {},
            ...E ? {
              march: 8
            } : {},
            ...Et
          }
        ];
      } else ye.tileCursors = Ye;
      const He = F.backingStoreScale(), xn = wn.map((ft) => ({
        ...ft,
        x: ft.x * He,
        y: ft.y * He
      }));
      ye.pointers = o(L) && ut && !hn ? [
        ...xn,
        {
          x: ge[0] * He,
          y: ge[1] * He,
          shape: o(m) ? "hand" : o(he) ? "open-hand" : "arrow"
        }
      ] : xn;
    }
    pt(() => {
      gs(), gr(() => {
        f instanceof Lr && we();
      });
    });
    function cn() {
      return f ? {
        panX: f.panX,
        panY: f.panY,
        zoom: f.zoom
      } : null;
    }
    function rn(F) {
      f && (f.zoomTo(F.zoom), f.panTo(F.panX, F.panY), we());
    }
    function ci() {
      return f && Or(f, false), (f == null ? void 0 : f.viewport) ?? null;
    }
    function Vn() {
      if (!c || !f) return;
      const F = c.getBoundingClientRect(), ye = F.width, Ye = F.height, ut = window.devicePixelRatio || 1, Tt = Math.round(ye * ut), He = Math.round(Ye * ut);
      if (c.width !== Tt || c.height !== He || Tt < 100 || He < 100) {
        const xn = Math.max(Tt, 100), ft = Math.max(He, 100);
        if (c.width = xn, c.height = ft, console.log(`TileView.svelte: Resized canvas drawing buffer to ${c.width}x${c.height}`), u && u.viewport(0, 0, c.width, c.height), h === "canvas") {
          const Et = c.getContext("2d");
          Et && (f.context = Et);
        }
        const Zt = ye > 0 ? c.width / ye : ut;
        f.setScreenSize(ye, Ye, Zt, true), we();
      } else {
        const xn = ye > 0 ? c.width / ye : ut;
        f.setScreenSize(ye, Ye, xn, true), we();
      }
    }
    function Vr(F) {
      ge = Qe(F), I = F.ctrlKey, F.shiftKey !== o(he) && R(he, F.shiftKey, true), f != null && (Or(f, false), ke = Qt(), Lt.setHoverTile(ke));
    }
    function yr(F, ye) {
      if (!(q == null ? void 0 : q.micropolis)) return;
      T || (O = [
        Math.floor(F),
        Math.floor(ye)
      ]);
      const [Ye, ut] = H(Math.floor(F), Math.floor(ye));
      if ((T == null ? void 0 : T[0]) === Ye && T[1] === ut) return;
      const Tt = Lt.activeToolId, He = T ? pg(T, [
        Ye,
        ut
      ], Km(Tt)) : [
        [
          Ye,
          ut
        ]
      ];
      if (T = [
        Ye,
        ut
      ], !He.length) return;
      const xn = q;
      (async () => {
        let ft = false, Zt = null;
        for (const [Et, mn] of He) {
          const dr = await Bt.dispatch("tool.apply", {
            source: "pointer",
            simulator: xn,
            tileRenderer: f,
            args: {
              tool: Tt,
              x: Et,
              y: mn
            }
          });
          dr.message ? Zt = dr.message : dr.handled !== false && (ft = true);
        }
        Lt.setLastToolFeedback(ft ? null : Zt), ft ? ag(Tt) : Zt && cd(), K.poke.bumpMap();
      })();
    }
    function $(F) {
      return F === 1 || F === 2 && !e.onpie;
    }
    function ie(F) {
      return o(he) || $(F.button) || F.button === 0 && F.shiftKey;
    }
    function Oe(F) {
      if (f) {
        if (nn(), Vr(F), F.button === 2 && e.onpie && !F.shiftKey) {
          F.preventDefault(), e.onpie(F.clientX, F.clientY);
          return;
        }
        if (ie(F)) {
          F.preventDefault(), Or(f, false), R(m, true), R(k, F.button, true), ee = ge, f.panX, f.panY, x = f.viewport.screenToWorldTile(ge), G();
          return;
        }
        F.button === 0 && (T = null, b = true, A = true, yr(ke[0], ke[1]), we());
      }
    }
    function et(F) {
      f && (Vr(F), !o(m) && (b && F.buttons & 1 && (yr(ke[0], ke[1]), Ie()), f instanceof Lr && we()));
    }
    function it(F) {
      o(m) && st(F), F.button === 0 && (b = false, A = false, T = null, we());
    }
    function Xe(F) {
      if (!q || !q.micropolis || !f || !q) return;
      const ye = F.key;
      if (ye === "Shift" && (R(he, true), we()), ye === "Control" && (I = true), ye.length === 1 && !F.ctrlKey && !F.metaKey && !F.altKey) {
        const Ye = Ym[ye.toLowerCase()];
        if (Ye) {
          Lt.setActiveTool(Ye);
          return;
        }
      }
      switch (ye) {
        case " ":
          F.preventDefault(), Bt.dispatchShortcut(jc(F), gt(F));
          break;
        case "ArrowLeft":
          fe || (fe = true, j("left"));
          break;
        case "ArrowRight":
          Ce || (Ce = true, j("right"));
          break;
        case "ArrowUp":
          me || (me = true, j("up"));
          break;
        case "ArrowDown":
          We || (We = true, j("down"));
          break;
        case ",":
          oe || (oe = true, Bt.dispatch("view.zoom-in", ae()), ze(ye));
          break;
        case ".":
          ve || (ve = true, Bt.dispatch("view.zoom-out", ae()), ze(ye));
          break;
        case "+":
          F.preventDefault(), Bt.dispatch("tile-layer.next", gt(F));
          break;
        case "_":
          F.preventDefault(), Bt.dispatch("tile-layer.previous", gt(F));
          break;
        default:
          Bt.dispatchShortcut(jc(F), gt(F));
          break;
      }
    }
    function gt(F, ye = {}) {
      return {
        source: "keyboard",
        event: F,
        target: F.target,
        simulator: q,
        tileRenderer: f,
        tileLayersLength: r.length,
        args: ye
      };
    }
    function wt(F) {
      const ye = F.key;
      switch (ye === "Shift" && (R(he, false), we()), ye === "Control" && (I = false), ye) {
        case "ArrowLeft":
          fe = false, Se("left");
          break;
        case "ArrowRight":
          Ce = false, Se("right");
          break;
        case "ArrowDown":
          We = false, Se("down");
          break;
        case "ArrowUp":
          me = false, Se("up");
          break;
        case ",":
          oe = false, Ve(ye);
          break;
        case ".":
          ve = false, Ve(ye);
          break;
      }
    }
    function Jt(F) {
      if (!f || !q) return;
      F.preventDefault(), F.stopPropagation();
      const Ye = 1 + (F.deltaY > 0 ? -xe : xe);
      f.zoomBy(Ye), q.render();
    }
    function Mt(F) {
      q && q.setTileSet(F);
    }
    function Cn(F) {
      !f || !q || (f.tileLayer = F, q.render());
    }
    function g() {
      c && document.activeElement !== c && c.focus();
    }
    function kt(F) {
      if (F.rotationRate) {
        const { alpha: ye, beta: Ye, gamma: ut } = F.rotationRate;
        console.log(`TileView: handleDeviceMotion: event: ${F} alpha: ${ye} beta: ${Ye} gamma: ${ut}`);
      }
    }
    Hr(() => {
      if (console.log("TileView.svelte: onMount"), typeof window < "u" && (window.addEventListener("devicemotion", kt, false), c)) {
        const F = c;
        F.addEventListener("mouseenter", () => {
          F.focus();
        });
      }
    }), Ol(() => {
      if (console.log("TileView.svelte: onDestroy"), Ve(null), Je(), typeof window < "u") {
        if (window.removeEventListener("mousemove", Z), window.removeEventListener("mouseup", st), window.removeEventListener("devicemotion", kt), c) {
          const F = c;
          F.removeEventListener("wheel", Jt), F.removeEventListener("mouseenter", () => {
            F.focus();
          });
        }
        window.removeEventListener("resize", un);
      }
      v = false, y = false, f = null, Ae && (Ae.disconnect(), console.log("TileView.svelte: ResizeObserver disconnected."));
    });
    function un() {
      requestAnimationFrame(Vn);
    }
    var Yn = {
      initialize: Me,
      render: we,
      shake: Wt,
      setRemoteCursors: kn,
      drawsPointer: ur,
      liftPointer: at,
      drawsOverlays: Fe,
      getView: cn,
      setView: rn,
      getMapViewport: ci,
      trackMouse: Vr,
      onmousedown: Oe,
      onmousemove: et,
      onmouseup: it,
      onkeydown: Xe,
      onkeyup: wt,
      onwheel: Jt,
      setTileSet: Mt,
      setTileLayer: Cn,
      refocusCanvas: g
    }, dn = zy();
    let pn;
    return on(dn, (F) => c = F, () => c), de((F) => pn = At(dn, "", pn, F), [
      () => ({
        cursor: o(L) ? "none" : Jm(Lt.activeToolId, o(m), o(he))
      })
    ]), J("mousedown", dn, Oe), J("mousemove", dn, et), J("mouseup", dn, it), J("keydown", dn, Xe), J("keyup", dn, wt), Pn("mouseleave", dn, () => {
      o(m) || (b = false, A = false, T = null, Lt.setHoverTile(null), we());
    }), J("contextmenu", dn, (F) => F.preventDefault()), V(t, dn), xt(Yn);
  }
  tn([
    "mousedown",
    "mousemove",
    "mouseup",
    "keydown",
    "keyup",
    "contextmenu"
  ]);
  const hl = "micropolis-tools-shown", pl = "micropolis-tools-width", Fr = 110, Ad = 360;
  function qy() {
    var _a2;
    try {
      return ((_a2 = globalThis.localStorage) == null ? void 0 : _a2.getItem(hl)) !== "0";
    } catch {
      return true;
    }
  }
  function Vy() {
    var _a2;
    try {
      const t = Number((_a2 = globalThis.localStorage) == null ? void 0 : _a2.getItem(pl));
      return Number.isFinite(t) && t > 0 ? Math.max(Fr, Math.min(Ad, t)) : null;
    } catch {
      return null;
    }
  }
  const en = Ot({
    shown: qy(),
    width: Vy()
  });
  function wi(t) {
    en.width = t === null ? null : Math.round(Math.max(Fr, Math.min(Ad, t)));
    try {
      en.width === null ? localStorage.removeItem(pl) : localStorage.setItem(pl, String(en.width));
    } catch {
    }
  }
  function io() {
    en.shown = !en.shown;
    try {
      en.shown ? localStorage.removeItem(hl) : localStorage.setItem(hl, "0");
    } catch {
    }
  }
  let Pd = null;
  function su(t) {
    Pd = t;
  }
  function ou(t, e) {
    Pd == null ? void 0 : Pd(t, e);
  }
  var Yy = ne('<span class="ghost svelte-1r4g0cb" aria-hidden="true"> </span>'), jy = ne('<span class="afterimage svelte-1r4g0cb" data-part="afterimage"><!> <span class="now svelte-1r4g0cb"> </span></span>');
  function ml(t, e) {
    St(e, true);
    let n = It(e, "ghosts", 19, () => []), r = It(e, "linger", 3, 240), i = X(Ot([])), a = X(0), c = null, u = 0;
    pt(() => {
      const k = e.value, x = n();
      if (c !== null && c !== k) {
        const b = performance.now(), A = [
          c,
          ...x
        ].filter((E) => E !== k), L = gr(() => o(i).filter((E) => b - E.at < r()));
        R(i, [
          ...L,
          ...A.map((E) => ({
            text: E,
            at: b,
            id: u++
          }))
        ], true);
      }
      c = k;
    }), pt(() => {
      if (!o(i).length) return;
      let k = requestAnimationFrame(function x(b) {
        R(a, b, true), o(i).some((A) => b - A.at < r()) ? k = requestAnimationFrame(x) : R(i, [], true);
      });
      return () => cancelAnimationFrame(k);
    });
    const h = (k) => Math.max(0, 1 - (o(a) - k.at) / r());
    var f = jy(), v = M(f);
    lt(v, 17, () => o(i), (k) => k.id, (k, x) => {
      var b = Yy();
      let A;
      var L = M(b, true);
      S(b), de((E) => {
        A = At(b, "", A, E), te(L, o(x).text);
      }, [
        () => ({
          "--fade": h(o(x))
        })
      ]), V(k, b);
    });
    var y = P(v, 2), m = M(y, true);
    S(y), S(f), de(() => te(m, e.value)), V(t, f), xt();
  }
  var Gy = ne('<span class="date svelte-12d2vi7" data-part="date"><!> <!></span>');
  function Xy(t, e) {
    St(e, true);
    let n = It(e, "monthNames", 3, Pm), r = It(e, "linger", 3, 240), i = null;
    const a = ce(() => {
      const v = {
        month: e.month,
        year: e.year
      }, y = i ? Mm(i, v) : {
        months: [],
        years: []
      };
      return i = v, y;
    }), c = (v) => n()[(v % 12 + 12) % 12] ?? "";
    var u = Gy(), h = M(u);
    {
      let v = ce(() => c(e.month)), y = ce(() => o(a).months.map(c));
      ml(h, {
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
    var f = P(h, 2);
    {
      let v = ce(() => String(e.year)), y = ce(() => o(a).years.map(String));
      ml(f, {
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
    S(u), V(t, u), xt();
  }
  var Ky = ne('<div class="gauge svelte-14mg002" role="meter"><div class="track svelte-14mg002"><div class="bar svelte-14mg002"></div> <div class="zero svelte-14mg002"></div></div> <span class="key svelte-14mg002"> </span></div>'), Jy = ne('<div data-panel-body="demand"></div>');
  function Md(t, e) {
    St(e, true);
    let n = It(e, "compact", 3, false);
    const r = ce(() => {
      var _a2, _b2;
      K.demandR, K.demandC, K.demandI, K.cityTime;
      const u = ((_b2 = (_a2 = K.attachedSimulator) == null ? void 0 : _a2.micropolis) == null ? void 0 : _b2.getDemands()) ?? {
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
    var i = Jy();
    let a;
    lt(i, 21, () => o(r), (c) => c.key, (c, u) => {
      var h = Ky();
      pe(h, "aria-valuemin", -100), pe(h, "aria-valuemax", 100);
      var f = M(h), v = M(f);
      let y;
      vn(2), S(f);
      var m = P(f, 2), k = M(m, true);
      S(m), S(h), de((x, b) => {
        pe(h, "aria-label", `${o(u).name ?? ""} demand`), pe(h, "aria-valuenow", x), y = At(v, "", y, b), te(k, o(u).key);
      }, [
        () => Math.round(o(u).value * 100),
        () => ({
          background: o(u).colour,
          height: `${Math.abs(o(u).value) * 50}%`,
          bottom: o(u).value >= 0 ? "50%" : `${50 - Math.abs(o(u).value) * 50}%`
        })
      ]), V(c, h);
    }), S(i), de(() => a = tt(i, 1, "demand svelte-14mg002", null, a, {
      compact: n()
    })), V(t, i), xt();
  }
  const Eo = Ot({
    open: false
  });
  function Cd() {
    Eo.open = !Eo.open;
  }
  const Mn = Ot({
    text: "",
    x: 0,
    y: 0,
    below: 0
  });
  function Ki() {
    Mn.text = "";
  }
  function Jn(t, e) {
    let n = e;
    const r = () => {
      const i = t.getBoundingClientRect();
      Mn.text = n, Mn.x = i.left + i.width / 2, Mn.y = i.bottom + 6, Mn.below = i.top;
    };
    return t.addEventListener("pointerenter", r), t.addEventListener("pointerleave", Ki), t.addEventListener("pointerdown", Ki), {
      update(i) {
        n = i, Mn.text && r();
      },
      destroy() {
        t.removeEventListener("pointerenter", r), t.removeEventListener("pointerleave", Ki), t.removeEventListener("pointerdown", Ki), Ki();
      }
    };
  }
  const gl = [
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
  ], Zy = (t) => typeof t == "string" && gl.includes(t), Rd = "micropolis-stack", ki = 220, Qy = 640;
  function vl() {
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
  function Id(t) {
    const e = vl();
    if (!t || typeof t != "object") return e;
    const n = t;
    if (n.format !== "micropolis-stack") return e;
    const r = /* @__PURE__ */ new Set(), i = [];
    for (const a of Array.isArray(n.entries) ? n.entries : []) {
      if (!a || !Zy(a.panel) || r.has(a.panel)) continue;
      r.add(a.panel);
      const c = typeof a.height == "number" ? Dd(a.height) : void 0;
      i.push(c === void 0 ? {
        panel: a.panel,
        open: !!a.open
      } : {
        panel: a.panel,
        open: !!a.open,
        height: c
      });
    }
    return gl.forEach((a, c) => {
      if (r.has(a)) return;
      const u = gl.slice(0, c).reverse().find((f) => r.has(f)), h = u ? i.findIndex((f) => f.panel === u) + 1 : i.length;
      i.splice(h, 0, {
        panel: a,
        open: false
      }), r.add(a);
    }), {
      ...e,
      name: typeof n.name == "string" ? n.name : e.name,
      shown: typeof n.shown == "boolean" ? n.shown : e.shown,
      width: typeof n.width == "number" ? Ld(n.width) : e.width,
      entries: i
    };
  }
  const Ld = (t) => Math.round(Math.max(ki, Math.min(Qy, t))), Od = 40, Fd = 2e3, Dd = (t) => Math.round(Math.max(Od, Math.min(Fd, t)));
  function eb() {
    var _a2;
    try {
      const t = (_a2 = globalThis.localStorage) == null ? void 0 : _a2.getItem(Rd);
      return t ? Id(JSON.parse(t)) : vl();
    } catch {
      return vl();
    }
  }
  const dt = Ot(eb()), Ao = Ot({
    panel: null,
    at: 0
  });
  function li() {
    var _a2;
    try {
      (_a2 = globalThis.localStorage) == null ? void 0 : _a2.setItem(Rd, JSON.stringify(dt));
    } catch {
    }
  }
  function Vl(t) {
    return dt.entries.find((e) => e.panel === t);
  }
  function bs(t, e) {
    const n = Vl(t);
    n && (n.open = e, li());
  }
  function Pa(t) {
    const e = Vl(t);
    e && bs(t, !e.open);
  }
  function yl(t, e) {
    const n = dt.entries.findIndex((r) => r.panel === t);
    if (n < 0) return -1;
    for (let r = n + e; r >= 0 && r < dt.entries.length; r += e) if (dt.entries[r].open) return r;
    return -1;
  }
  function au(t, e) {
    const n = dt.entries.findIndex((a) => a.panel === t), r = yl(t, e);
    if (n < 0 || r < 0) return;
    const [i] = dt.entries.splice(n, 1);
    dt.entries.splice(r, 0, i), li();
  }
  function ei(t, e) {
    const n = Vl(t);
    n && (e === null ? delete n.height : n.height = Dd(e), li());
  }
  function lu(t, e) {
    const n = dt.entries.findIndex((i) => i.panel === t);
    if (n < 0) return;
    const [r] = dt.entries.splice(n, 1);
    e === "top" ? dt.entries.unshift(r) : dt.entries.push(r), li();
  }
  function so(t) {
    dt.shown = t, li();
  }
  function js(t) {
    dt.width = Ld(t), li();
  }
  function Fi(t) {
    dt.shown = true, bs(t, true), Ao.panel = t, Ao.at = Date.now();
  }
  let bl = null;
  function cu(t) {
    bl = t;
  }
  let Zr = null;
  const uu = () => JSON.stringify({
    shown: dt.shown,
    entries: dt.entries
  });
  function tb(t, e) {
    if (Zr && Zr.key === t && Zr.after === uu()) {
      const a = Zr;
      if (Zr = null, !a.shown) so(false);
      else if (a.opened.length) for (const c of a.opened) bs(c, false);
      else bl == null ? void 0 : bl.set(a.scroll);
      return;
    }
    const n = dt.shown, r = (bl == null ? void 0 : bl.get()) ?? 0, i = e.filter((a) => {
      var _a2;
      return !((_a2 = dt.entries.find((c) => c.panel === a)) == null ? void 0 : _a2.open);
    });
    for (const a of e) Fi(a);
    Zr = {
      key: t,
      shown: n,
      opened: i,
      scroll: r,
      after: uu()
    };
  }
  function nb() {
    Zr = null;
  }
  const rb = () => JSON.stringify(dt, null, 2);
  function ib(t) {
    const e = Id(JSON.parse(t));
    Object.assign(dt, e), li();
  }
  const Nd = [
    "road",
    "police",
    "fire"
  ], sb = {
    road: 0,
    police: 1,
    fire: 2
  }, ob = {
    road: "Transportation",
    police: "Police",
    fire: "Fire"
  };
  let si = null, Ar = X(false), Ts = X(0);
  function Es() {
    var _a2;
    return ((_a2 = K.attachedSimulator) == null ? void 0 : _a2.micropolis) ?? null;
  }
  function ab() {
    K.budgetRevision, K.totalFunds, K.cityTax;
    const t = Es(), e = (h) => {
      if (!t) return {
        percent: 1,
        requested: 0,
        granted: 0
      };
      const f = t[`${h}Percent`], v = Number(t[`${h}Fund`]);
      return {
        percent: f,
        requested: v,
        granted: Math.floor(v * f)
      };
    }, n = e("road"), r = e("police"), i = e("fire"), a = t ? Number(t.taxFund) : 0, c = t ? Number(t.totalFunds) : 0, u = a - n.granted - r.granted - i.granted;
    return {
      tax: (t == null ? void 0 : t.cityTax) ?? 0,
      road: n,
      police: r,
      fire: i,
      collected: a,
      cashFlow: u,
      previous: c - (o(Ar) ? u : 0),
      current: c,
      auto: (t == null ? void 0 : t.autoBudget) ?? true,
      waiting: o(Ar)
    };
  }
  function Yl(t) {
    Es() && (K.poke.setCityTax(Math.max(0, Math.min(20, Math.round(t)))), Dt(Ts));
  }
  function Ud(t, e) {
    const n = Es();
    n && (n.setFundingPercent(sb[t], Math.max(0, Math.min(1, e))), Dt(Ts));
  }
  function lb(t) {
    Es() && (K.poke.setAutoBudget(t), Dt(Ts));
  }
  function cb() {
    const t = K.attachedSimulator;
    t && si && !si.wasPaused && t.setPaused(false), K.syncFromEngine();
  }
  function Bd() {
    o(Ar) && (R(Ar, false), K.clearBudgetModalRequest(), cb(), si = null, Dt(Ts));
  }
  function ub() {
    if (!(!o(Ar) || !si)) {
      Yl(si.tax);
      for (const t of Nd) Ud(t, si.percents[t]);
      Bd();
    }
  }
  function db() {
    const t = Es(), e = K.attachedSimulator;
    !t || !e || (o(Ar) || (si = {
      tax: t.cityTax,
      percents: {
        road: t.roadPercent,
        police: t.policePercent,
        fire: t.firePercent
      },
      wasPaused: e.paused
    }), R(Ar, true), queueMicrotask(() => {
      o(Ar) && (e.setPaused(true), K.syncFromEngine());
    }), Dt(Ts));
  }
  function fb() {
    return K.registerBudgetWait(db), () => K.registerBudgetWait(null);
  }
  function hb() {
    return o(Ar);
  }
  var pb = ne('<div class="scrub svelte-15fxgtu" role="group"><div class="scrub-head svelte-15fxgtu"><span> </span><span class="scrub-value svelte-15fxgtu"> </span></div> <input type="range" step="1" class="svelte-15fxgtu"/> <div class="scrub-ends svelte-15fxgtu"><span> </span><span> </span></div></div>'), mb = ne('<div class="hud-feedback svelte-15fxgtu"> </div>'), gb = ne('<div data-shake="" aria-live="polite"><div class="hud-row hud-row-primary svelte-15fxgtu"><button type="button" class="hot hud-funds svelte-15fxgtu"><!></button> <span class="hud-date svelte-15fxgtu"><button type="button" class="hot svelte-15fxgtu"><!></button> \xB7 <button type="button" class="hot svelte-15fxgtu"> </button></span></div> <div class="hud-row hud-meta svelte-15fxgtu"><button type="button" class="hot hud-rci svelte-15fxgtu"><!></button> <button type="button" class="hot hud-tax svelte-15fxgtu"> </button> <button type="button"> </button> <button type="button" class="hot hud-help svelte-15fxgtu" aria-label="Keys and help">?</button></div> <!> <!></div>');
  function vb(t, e) {
    St(e, true);
    const n = ce(() => K.totalFunds), r = ce(() => `${K.cityMonth}/${K.cityYear} \xB7 ${K.cityName || "Micropolis"}`), i = ce(() => K.simPaused ? "Paused" : Bi(K.speedId).label), a = ce(() => `Tax: ${K.cityTax}%`);
    let c = X(null), u = X(null), h = X(false);
    const f = (Z, U) => {
      const Q = U == null ? void 0 : U.getBoundingClientRect();
      return !!Q && Z.clientX >= Q.left && Z.clientX <= Q.right && Z.clientY >= Q.top && Z.clientY <= Q.bottom;
    };
    pt(() => {
      const Z = (U) => {
        R(h, f(U, o(c)) || o(m) !== null, true);
      };
      return addEventListener("pointermove", Z, {
        passive: true
      }), () => removeEventListener("pointermove", Z);
    });
    const v = (...Z) => tb(`hud-${Z.join("+")}`, Z), y = 240;
    let m = X(null);
    const k = (Z) => Z === "tax" ? {
      min: 0,
      max: 20
    } : {
      min: 0,
      max: ar.length - 1
    }, x = (Z) => Z === "tax" ? K.cityTax : Math.max(0, ar.findIndex((U) => U.id === K.speedId));
    function b(Z, U) {
      if (Z === "tax") U !== K.cityTax && Yl(U);
      else {
        const Q = ar[U];
        Q && Q.id !== K.speedId && Bt.dispatch(`sim.speed.${Q.id}`, {
          source: "panel"
        });
      }
    }
    const A = ce(() => o(m) ? x(o(m).kind) : 0), L = ce(() => {
      var _a2;
      return o(m) ? o(m).kind === "tax" ? `${o(A)}%` : ((_a2 = ar[o(A)]) == null ? void 0 : _a2.label) ?? "" : "";
    });
    function E(Z, U) {
      if (Z.button !== 0) return;
      Z.preventDefault();
      const Q = Z.currentTarget;
      Q.setPointerCapture(Z.pointerId);
      const { min: re, max: Ie } = k(U), Le = x(U), st = Q.getBoundingClientRect(), G = Math.max(4, Math.min(innerWidth - y - 4, Z.clientX - (Le - re) / (Ie - re) * y));
      R(m, {
        kind: U,
        left: G,
        top: st.bottom + 6,
        startX: Z.clientX,
        start: Le,
        dragging: true,
        moved: false
      }, true);
    }
    function N(Z) {
      var _a2;
      if (!((_a2 = o(m)) == null ? void 0 : _a2.dragging)) return;
      const { min: U, max: Q } = k(o(m).kind);
      Math.abs(Z.clientX - o(m).startX) > 3 && (o(m).moved = true);
      const re = Math.max(U, Math.min(Q, Math.round(o(m).start + (Z.clientX - o(m).startX) / y * (Q - U))));
      b(o(m).kind, re);
    }
    function T() {
      if (!o(m)) return;
      const { kind: Z, moved: U } = o(m);
      R(m, null), U || v(Z === "tax" ? "budget" : "speed");
    }
    function I(Z) {
      var _a2;
      !o(m) || o(m).dragging || ((_a2 = Z.target) == null ? void 0 : _a2.closest(".scrub, .hud-tax, .hud-speed")) || R(m, null);
    }
    function O(Z) {
      if (!o(m)) return;
      if (Z.key === "Escape") {
        R(m, null);
        return;
      }
      const U = Z.key === "ArrowRight" || Z.key === "ArrowUp" ? 1 : Z.key === "ArrowLeft" || Z.key === "ArrowDown" ? -1 : 0;
      if (!U) return;
      Z.preventDefault(), Z.stopPropagation();
      const { min: Q, max: re } = k(o(m).kind);
      b(o(m).kind, Math.max(Q, Math.min(re, x(o(m).kind) + U)));
    }
    var H = gb();
    Pn("pointerdown", zr, I), Pn("keydown", zr, O, true);
    let W;
    var he = M(H), ge = M(he), ke = M(ge);
    {
      let Z = ce(() => `$${o(n).toLocaleString()}`);
      ml(ke, {
        get value() {
          return o(Z);
        }
      });
    }
    S(ge), Kn(ge, (Z, U) => Jn == null ? void 0 : Jn(Z, U), () => "Money: click to see the Budget; click again to put it away");
    var ee = P(ge, 2), fe = M(ee), Ce = M(fe);
    Xy(Ce, {
      get month() {
        return K.cityMonth;
      },
      get year() {
        return K.cityYear;
      }
    }), S(fe), Kn(fe, (Z, U) => Jn == null ? void 0 : Jn(Z, U), () => "The date: click to see the Graphs; click again to put them away");
    var me = P(fe, 2), We = M(me, true);
    S(me), Kn(me, (Z, U) => Jn == null ? void 0 : Jn(Z, U), () => "The city: click to see how it is doing, its Evaluation; click again to put it away"), S(ee), S(he);
    var oe = P(he, 2), ve = M(oe), xe = M(ve);
    Md(xe, {
      compact: true
    }), S(ve), Kn(ve, (Z, U) => Jn == null ? void 0 : Jn(Z, U), () => "Demand for residential, commercial and industrial zones: click to see the Demand panel");
    var ue = P(ve, 2), se = M(ue, true);
    S(ue), Kn(ue, (Z, U) => Jn == null ? void 0 : Jn(Z, U), () => "Tax: press and drag right for higher, left for lower. Click to see the Budget; click again to put it away");
    var z = P(ue, 2);
    let be;
    var Pe = M(z, true);
    S(z), Kn(z, (Z, U) => Jn == null ? void 0 : Jn(Z, U), () => "Speed: press and drag right for faster, left for slower. Click to see the Speed panel; click again to put it away");
    var _e = P(z, 2);
    on(_e, (Z) => R(u, Z), () => o(u)), Kn(_e, (Z, U) => Jn == null ? void 0 : Jn(Z, U), () => "Keys and help (or press ?)"), S(oe);
    var q = P(oe, 2);
    {
      var Ae = (Z) => {
        const U = ce(() => k(o(m).kind));
        var Q = pb();
        let re;
        var Ie = M(Q), Le = M(Ie), st = M(Le, true);
        S(Le);
        var G = P(Le), ae = M(G, true);
        S(G), S(Ie);
        var Y = P(Ie, 2);
        $t(Y);
        var qe = P(Y, 2), Ne = M(qe), $e = M(Ne, true);
        S(Ne);
        var ot = P(Ne), Je = M(ot, true);
        S(ot), S(qe), S(Q), de(() => {
          pe(Q, "aria-label", o(m).kind === "tax" ? "Tax rate" : "Speed"), re = At(Q, "", re, {
            left: `${o(m).left ?? ""}px`,
            top: `${o(m).top ?? ""}px`,
            width: "240px"
          }), te(st, o(m).kind === "tax" ? "Tax" : "Speed"), te(ae, o(L)), pe(Y, "min", o(U).min), pe(Y, "max", o(U).max), Hn(Y, o(A)), pe(Y, "aria-label", o(m).kind === "tax" ? "Tax rate" : "Speed"), te($e, o(m).kind === "tax" ? "lower" : "slower"), te(Je, o(m).kind === "tax" ? "higher" : "faster");
        }), J("input", Y, (j) => o(m) && b(o(m).kind, Number(j.currentTarget.value))), V(Z, Q);
      };
      Re(q, (Z) => {
        o(m) && Z(Ae);
      });
    }
    var De = P(q, 2);
    {
      var Qe = (Z) => {
        var U = mb(), Q = M(U, true);
        S(U), de(() => te(Q, Lt.lastToolFeedback)), V(Z, U);
      };
      Re(De, (Z) => {
        Lt.lastToolFeedback && Z(Qe);
      });
    }
    S(H), on(H, (Z) => R(c, Z), () => o(c)), de(() => {
      W = tt(H, 1, "game-hud svelte-15fxgtu", null, W, {
        "beside-toggle": !en.shown,
        "see-through": o(h)
      }), pe(ee, "title", o(r)), te(We, K.cityName || "Micropolis"), te(se, o(a)), be = tt(z, 1, "hot hud-speed svelte-15fxgtu", null, be, {
        paused: K.simPaused
      }), te(Pe, o(i));
    }), J("click", ge, () => v("budget")), J("click", fe, () => v("graph")), J("click", me, () => v("evaluation")), J("click", ve, () => v("demand")), J("pointerdown", ue, (Z) => E(Z, "tax")), J("pointermove", ue, N), J("pointerup", ue, T), Pn("pointercancel", ue, T), J("pointerdown", z, (Z) => E(Z, "speed")), J("pointermove", z, N), J("pointerup", z, T), Pn("pointercancel", z, T), J("click", _e, function(...Z) {
      Cd == null ? void 0 : Cd.apply(this, Z);
    }), V(t, H), xt();
  }
  tn([
    "click",
    "pointerdown",
    "pointermove",
    "pointerup",
    "input"
  ]);
  const yb = [
    {
      title: "Tools",
      rows: Ul.flatMap((t) => t.tools.filter((e) => e.shortcut).map((e) => ({
        keys: e.shortcut,
        action: id(e)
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
  var bb = ne('<div class="help-row svelte-11f9ikf"><dt class="svelte-11f9ikf"><kbd class="svelte-11f9ikf"> </kbd></dt> <dd class="svelte-11f9ikf"> </dd></div>'), wb = ne('<section class="help-section svelte-11f9ikf"><h3 class="svelte-11f9ikf"> </h3> <dl class="help-list svelte-11f9ikf"></dl></section>'), kb = ne('<div class="help-backdrop svelte-11f9ikf" role="presentation"></div> <div class="help-modal svelte-11f9ikf" role="dialog" aria-labelledby="help-title" aria-modal="true"><header class="help-header svelte-11f9ikf"><h2 id="help-title" class="svelte-11f9ikf">Keyboard shortcuts</h2> <button type="button" class="help-close svelte-11f9ikf" aria-label="Close help">\xD7</button></header> <div class="help-body svelte-11f9ikf"></div> <section class="help-section help-more svelte-11f9ikf"><h3 class="svelte-11f9ikf">Read more</h3> <ul class="svelte-11f9ikf"><li><a href="/guide.html" target="_blank" rel="noopener" class="svelte-11f9ikf">Playing Micropolis</a>: this screen, its panels and keys</li> <li><a href="/manual/tutorial.html" target="_blank" rel="noopener" class="svelte-11f9ikf">Tutorial</a>: build a city step by step</li> <li><a href="/manual/reference.html" target="_blank" rel="noopener" class="svelte-11f9ikf">Reference</a>: every tool, window and menu</li> <li><a href="/manual/inside.html" target="_blank" rel="noopener" class="svelte-11f9ikf">Inside the simulator</a>: how the city works</li> <li><a href="/manual/index.html" target="_blank" rel="noopener" class="svelte-11f9ikf">The whole manual</a></li> <li><a href="/about.html" target="_blank" rel="noopener" class="svelte-11f9ikf">About Micropolis</a></li></ul></section> <p class="help-footer svelte-11f9ikf">Micropolis in WebAssembly \u2014 classic SimCity lineage, ported by Don Hopkins. <a href="https://github.com/SimHacker/MicropolisCore" target="_blank" rel="noopener noreferrer" class="svelte-11f9ikf">GitHub</a></p></div>', 1);
  function _b(t, e) {
    St(e, true);
    const n = ce(() => Eo.open);
    function r() {
      Eo.open = false;
    }
    const i = Cd;
    function a(f) {
      return f.key === "?" || f.key === "/" && f.shiftKey;
    }
    Hr(() => {
      const f = (v) => {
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
      };
      return window.addEventListener("keydown", f, true), () => window.removeEventListener("keydown", f, true);
    });
    var c = Wn(), u = yt(c);
    {
      var h = (f) => {
        var v = kb(), y = yt(v), m = P(y, 2), k = M(m), x = P(M(k), 2);
        S(k);
        var b = P(k, 2);
        lt(b, 21, () => yb, (A) => A.title, (A, L) => {
          var E = wb(), N = M(E), T = M(N, true);
          S(N);
          var I = P(N, 2);
          lt(I, 21, () => o(L).rows, (O) => O.keys + O.action, (O, H) => {
            var W = bb(), he = M(W), ge = M(he), ke = M(ge, true);
            S(ge), S(he);
            var ee = P(he, 2), fe = M(ee, true);
            S(ee), S(W), de(() => {
              te(ke, o(H).keys), te(fe, o(H).action);
            }), V(O, W);
          }), S(I), S(E), de(() => te(T, o(L).title)), V(A, E);
        }), S(b), vn(4), S(m), J("click", y, r), J("click", x, r), V(f, v);
      };
      Re(u, (f) => {
        o(n) && f(h);
      });
    }
    V(t, c), xt();
  }
  tn([
    "click"
  ]);
  const An = "center", $n = (t) => (t % 360 + 360) % 360, jl = (t, e) => $n(Math.atan2(t, -e) * 180 / Math.PI), Gl = (t) => {
    const e = t * Math.PI / 180;
    return {
      x: Math.sin(e),
      y: -Math.cos(e)
    };
  }, ti = (t, e) => {
    const n = Math.abs($n(t) - $n(e));
    return n > 180 ? 360 - n : n;
  }, wl = 1e-9, $d = (t, e) => t.subtend >= 360 || ti(e, t.direction) <= t.subtend / 2 + wl, Wd = (t, e) => e.inner ?? t.center.radius, Sb = (t, e, n) => n >= Wd(t, e) && (e.outer == null || n < e.outer);
  function xb(t, e, n) {
    const r = Math.hypot(e, n);
    if (r < t.center.radius) return t.center.target ? An : null;
    const i = jl(e, n);
    let a = null;
    for (const c of t.slices) c.enabled === false || !Sb(t, c, r) || !$d(c, i) || (!a || ti(i, c.direction) < ti(i, a.direction) - wl || Math.abs(ti(i, c.direction) - ti(i, a.direction)) <= wl && (c.ring ?? 0) < (a.ring ?? 0)) && (a = c);
    return (a == null ? void 0 : a.id) ?? null;
  }
  function du(t, e, n) {
    for (let r = t.length - 1; r >= 0; r--) {
      const i = t[r];
      if (e >= i.x && e < i.x + i.w && n >= i.y && n < i.y + i.h) return i.id;
    }
    return null;
  }
  function kl(t, e, n) {
    const r = t.slices.filter((c) => c.enabled !== false);
    if (!r.length) return null;
    const i = Math.min(...r.map((c) => c.ring ?? 0));
    let a = null;
    for (const c of r) (c.ring ?? 0) !== i || !$d(c, e) || (!a || ti(e, c.direction) < ti(e, a.direction)) && (a = c);
    return (a == null ? void 0 : a.id) ?? null;
  }
  function fu(t, e, n) {
    const r = Wd(t, e), i = e.outer ?? n, a = (y) => +y.toFixed(3);
    if (e.subtend >= 360) {
      const y = (m) => `M ${a(m)} 0 A ${a(m)} ${a(m)} 0 1 1 ${a(-m)} 0 A ${a(m)} ${a(m)} 0 1 1 ${a(m)} 0 Z`;
      return r > 0 ? `${y(i)} ${y(r)}` : y(i);
    }
    const c = e.direction - e.subtend / 2, u = e.direction + e.subtend / 2, h = (y, m) => {
      const k = Gl(y);
      return `${a(k.x * m)} ${a(k.y * m)}`;
    }, f = e.subtend > 180 ? 1 : 0, v = r > 0 ? `L ${h(u, r)} A ${a(r)} ${a(r)} 0 ${f} 0 ${h(c, r)}` : "L 0 0";
    return `M ${h(c, i)} A ${a(i)} ${a(i)} 0 ${f} 1 ${h(u, i)} ${v} Z`;
  }
  function zd(t) {
    const { count: e, first: n = 0, clockwise: r = true, gap: i = 0, inner: a, outer: c, ring: u } = t;
    if (!(e >= 1)) return [];
    const h = 360 / e, f = t.prefix ?? (u ? `r${u}s` : "s");
    return Array.from({
      length: e
    }, (v, y) => {
      var _a2;
      const m = {
        id: ((_a2 = t.ids) == null ? void 0 : _a2[y]) ?? `${f}${y}`,
        direction: $n(n + (r ? 1 : -1) * y * h),
        subtend: Math.max(0, h - i)
      };
      return a !== void 0 && (m.inner = a), c !== void 0 && (m.outer = c), u !== void 0 && (m.ring = u), m;
    });
  }
  function Tb(t, e = {}) {
    const n = [
      ...t
    ].map((a) => ({
      ...a,
      direction: $n(a.direction)
    })).sort((a, c) => a.direction - c.direction), r = n.length, i = e.gap ?? 0;
    return n.map((a, c) => {
      const u = n[(c + r - 1) % r].direction, h = n[(c + 1) % r].direction, f = r === 1 ? 180 : $n(a.direction - u) / 2, v = r === 1 ? 180 : $n(h - a.direction) / 2, y = {
        id: a.id,
        direction: $n(a.direction + (v - f) / 2),
        subtend: Math.max(0, f + v - i)
      };
      return e.inner !== void 0 && (y.inner = e.inner), e.outer !== void 0 && (y.outer = e.outer), e.ring !== void 0 && (y.ring = e.ring), y;
    });
  }
  const Ma = 10;
  function Eb(t, e, n = false, r = {}) {
    const i = $n(t), a = Gl(i), c = i <= Ma || i >= 360 - Ma, u = Math.abs(i - 180) <= Ma;
    if (n) {
      const x = i < 180;
      return {
        x: a.x * e,
        y: a.y * e,
        anchor: x ? "start" : "end",
        baseline: "middle",
        rotate: x ? i - 90 : i + 90,
        justify: "first",
        flow: "down"
      };
    }
    const h = {
      x: a.x * e,
      y: a.y * e,
      rotate: 0
    };
    if (c) return {
      ...h,
      anchor: "middle",
      baseline: "auto",
      justify: "bottom",
      flow: "up"
    };
    if (u) return {
      ...h,
      anchor: "middle",
      baseline: "hanging",
      justify: "top",
      flow: "down"
    };
    const f = i < 180, v = Math.abs(i - 90) <= 22.5 || Math.abs(i - 270) <= 22.5, y = i < 90 || i > 270, m = r.justify === "away" ? v ? "middle" : y ? "bottom" : "top" : "first", k = r.flow === "away" ? f ? "right" : "left" : m === "bottom" ? "up" : "down";
    return {
      ...h,
      anchor: f ? "start" : "end",
      baseline: "middle",
      justify: m,
      flow: k
    };
  }
  function Ab(t, e, n = {}) {
    if (!t.length) return zd({
      ...n,
      count: e.length,
      ids: e
    });
    const r = [
      ...t
    ].map((x) => ({
      ...x,
      direction: $n(x.direction)
    })).sort((x, b) => x.direction - b.direction), i = r.map((x, b) => {
      const A = r[(b + 1) % r.length], L = r.length === 1 ? 360 : $n(A.direction - x.direction) || 360;
      return {
        from: x.direction,
        size: L,
        count: 0,
        share: 0
      };
    }), a = i.reduce((x, b) => x + b.size, 0);
    for (const x of i) x.share = e.length * x.size / a, x.count = Math.floor(x.share);
    let c = e.length - i.reduce((x, b) => x + b.count, 0);
    for (const x of [
      ...i
    ].sort((b, A) => A.share - A.count - (b.share - b.count))) {
      if (c-- <= 0) break;
      x.count++;
    }
    const u = r.map((x) => ({
      ...x,
      pinned: true
    }));
    let h = 0;
    for (const x of i) for (let b = 1; b <= x.count; b++) u.push({
      id: e[h++],
      direction: $n(x.from + x.size * b / (x.count + 1)),
      pinned: false
    });
    u.sort((x, b) => x.direction - b.direction);
    const f = u.length;
    if (f === 1) return Tb(u, n);
    const v = (x) => $n(u[(x + 1) % f].direction - u[x].direction) || 360, y = u.map((x, b) => v(b) / 2), m = u.map((x, b) => v((b + f - 1) % f) / 2);
    u.forEach((x, b) => {
      if (!x.pinned) return;
      const A = Math.min(m[b], y[b]);
      m[b] = y[b] = A, y[(b + f - 1) % f] = v((b + f - 1) % f) - A, m[(b + 1) % f] = v(b) - A;
    });
    const k = n.gap ?? 0;
    return u.map((x, b) => {
      const A = x.direction - m[b], L = x.direction + y[b], E = {
        id: x.id,
        direction: $n((A + L) / 2),
        subtend: Math.max(0, L - A - k)
      };
      return n.inner !== void 0 && (E.inner = n.inner), n.outer !== void 0 && (E.outer = n.outer), n.ring !== void 0 && (E.ring = n.ring), E;
    });
  }
  function Pb(t, e, n, r = {}) {
    const i = r.gap ?? 4, a = r.step ?? 2, c = r.max ?? n + 240, u = (h) => {
      const f = t.map((v) => {
        const y = h - e;
        return {
          left: v.left + v.dx * y,
          right: v.right + v.dx * y,
          top: v.top + v.dy * y,
          bottom: v.bottom + v.dy * y
        };
      });
      for (let v = 0; v < f.length; v++) for (let y = v + 1; y < f.length; y++) {
        const m = f[v], k = f[y];
        if (m.left < k.right + i && k.left < m.right + i && m.top < k.bottom + i && k.top < m.bottom + i) return true;
      }
      return false;
    };
    for (let h = n; h < c; h += a) if (!u(h)) return h;
    return c;
  }
  const Mb = 12;
  function oi(t, e = []) {
    const n = t.count ?? e.length, r = t.evenify === false ? 0 : t.evenify === "always" ? 1 / 0 : t.evenify === true || t.evenify === void 0 ? Mb : t.evenify, i = n % 2 === 1 && n + 1 <= r ? n + 1 : n, a = zd({
      ...t,
      count: i
    }), c = {};
    return a.forEach((u, h) => {
      const f = e[h];
      f && (c[u.id] = f);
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
  const hu = (t) => !!t && t.kind !== "linear";
  function Dn(t, e) {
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
  const cs = "back";
  function Cb(t, e, n = "Back") {
    if (t.keepShape) return t;
    const r = t.shape.slices.map((u) => t.items[u.id]).filter((u) => !!u), i = r.map((u, h) => `i${h}`), a = Ab([
      {
        id: cs,
        direction: e + 180
      }
    ], i), c = {
      [cs]: {
        label: n,
        action: cs
      }
    };
    return r.forEach((u, h) => c[i[h]] = u), {
      ...t,
      shape: {
        ...t.shape,
        slices: a
      },
      items: c
    };
  }
  const pu = {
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
  function mu(t) {
    return t ? Object.keys(pu).filter((e) => t[e]).map((e) => `${pu[e]}:${t[e]}`).join(";") : "";
  }
  const Rb = {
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
  class Ib {
    constructor(e, n = {}) {
      this.pie = e, this.phase = "closed", this.current = null, this.targets = [], this.x = 0, this.y = 0, this.movedAt = 0, this.furthest = 0, this.sx = 0, this.sy = 0, this.visible = false, this.restX = 0, this.restY = 0, this.nudged = 0, this.policy = {
        ...Rb,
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
      const n = (_a2 = Dn(this.pie, e)) == null ? void 0 : _a2.pull;
      if (!n) return 1;
      const i = (((_b2 = this.pie.shape.slices.find((v) => v.id === e.split(".")[0])) == null ? void 0 : _b2.direction) ?? 0) * Math.PI / 180, a = (v, y) => v * Math.sin(i) - y * Math.cos(i), c = n.most ?? 1 / 0, [u, h] = [
        this.pullFrom(e),
        this.pie.shape.center.radius
      ], f = this.visible && Math.hypot(this.x, this.y) >= h ? a(this.x, this.y) - u : 0;
      return n.smooth ? Math.min(c, Math.max(0, 1 + f / (f > 0 ? n.step : Math.max(1, u - h)) + this.nudged / 10)) : Math.min(c, Math.max(1, 1 + Math.max(0, Math.floor(f / n.step)) + this.nudged));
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
      this.current = kl(this.pie.shape, e) ?? this.current, this.current !== r && (this.nudged = 0), this.visible = true, this.clock(n);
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
      if (this.pie.linear) return du(this.targets, this.x, this.y);
      const e = this.pie.shape, n = () => Math.hypot(this.sx, this.sy) >= this.policy.minMotion ? kl(e, jl(this.sx, this.sy)) : this.current;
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
      return du(this.targets, this.x, this.y) ?? xb(this.pie.shape, this.x, this.y);
    }
    choosable(e) {
      if (e === null) return false;
      if (e === An) return !!this.pie.shape.center.target;
      const n = Dn(this.pie, e);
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
      const n = Dn(this.pie, e);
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
  var Lb = ne('<span class="state svelte-aa7qmt" aria-hidden="true"> </span>'), Ob = ne('<span class="mark svelte-aa7qmt" aria-hidden="true"> </span>'), Fb = ne('<span tabindex="-1"><!> <!></span>'), Db = lr('<circle class="shadow svelte-aa7qmt"></circle>'), Nb = lr("<path></path>"), Ub = lr('<path class="lit svelte-aa7qmt"></path>'), Bb = lr('<line class="edge svelte-aa7qmt"></line>'), $b = lr("<line></line>"), Wb = lr('<line class="notch passed svelte-aa7qmt"></line>'), zb = ne("<div><!> <!></div>"), Hb = ne('<span class="title svelte-aa7qmt"> </span>'), qb = ne("<span> </span>"), Vb = ne('<div role="menu"><svg width="2" height="2" viewBox="-1 -1 2 2" overflow="visible" aria-hidden="true" class="svelte-aa7qmt"><defs><radialGradient gradientUnits="userSpaceOnUse" cx="0" cy="0"><stop offset="0"></stop><stop></stop><stop></stop><stop offset="1" stop-opacity="0"></stop></radialGradient></defs><!><!><!><!><!><!><circle></circle></svg> <!> <!> <!> <span class="spoken svelte-aa7qmt" aria-live="assertive"> </span> <span class="spoken svelte-aa7qmt" aria-live="polite"> </span></div>'), Yb = lr('<svg class="virtual-pointer svelte-aa7qmt" width="13" height="20" viewBox="0 0 13 20" aria-hidden="true"><path d="M1 1 L1 16 L5 12 L8 19 L10 18 L7 11 L12 11 Z" fill="#000" stroke="#fff" stroke-width="1.2" stroke-linejoin="round"></path></svg>'), jb = ne("<!>  <!>", 1);
  function Po(t, e) {
    St(e, true);
    const n = ($, ie = la, Oe = la, et = la) => {
      const it = ce(() => ie().radio ? "menuitemradio" : ie().checked !== void 0 ? "menuitemcheckbox" : "menuitem");
      var Xe = Fb(), gt = M(Xe);
      {
        var wt = (kt) => {
          var un = Lb(), Yn = M(un, true);
          S(un), de(() => te(Yn, ie().radio ? ie().checked ? "\u25C9" : "\u25CB" : ie().checked ? "\u2611" : "\u2610")), V(kt, un);
        };
        Re(gt, (kt) => {
          o(it) !== "menuitem" && kt(wt);
        });
      }
      var Jt = P(gt, 1, true), Mt = P(Jt);
      {
        var Cn = (kt) => {
          var un = Ob(), Yn = M(un, true);
          S(un), de((dn) => te(Yn, dn), [
            () => A(ie())
          ]), V(kt, un);
        }, g = ce(() => A(ie()));
        Re(Mt, (kt) => {
          o(g) && kt(Cn);
        });
      }
      S(Xe), de((kt, un) => {
        tt(Xe, 1, pr([
          "label",
          {
            entry: et(),
            current: o(I) === Oe(),
            off: ie().disabled,
            readout: ie().readout,
            info: ie().info || ie().readout,
            wrap: ie().wrap
          }
        ]), "svelte-aa7qmt"), pe(Xe, "role", o(it)), pe(Xe, "aria-checked", o(it) === "menuitem" ? void 0 : !!ie().checked), At(Xe, kt), pe(Xe, "aria-disabled", ie().disabled || void 0), pe(Xe, "aria-haspopup", ie().submenu ? "menu" : void 0), pe(Xe, "aria-roledescription", ie().info || ie().readout ? "information" : void 0), pe(Xe, "title", ie().about), pe(Xe, "data-target", Oe()), te(Jt, un);
      }, [
        () => mu(ie().colors),
        () => nn(ie(), Oe())
      ]), J("click", Xe, () => ur(Oe())), V($, Xe);
    }, r = {
      pie: "\u{1F967}",
      menu: "\u2630",
      command: ""
    };
    let i = It(e, "pressed", 3, true), a = It(e, "pinned", 3, false), c = It(e, "policy", 19, () => ({})), u = It(e, "shadow", 19, () => ({})), h = It(e, "lock", 3, false), f = It(e, "backSlice", 3, false), v = It(e, "title", 3, true), y = It(e, "describe", 3, true), m = It(e, "edgeSlide", 3, false), k = It(e, "marks", 3, r), x = It(e, "layout", 19, () => ({})), b = null;
    const A = ($) => {
      if (!k()) return "";
      const ie = {
        ...r,
        ...k()
      };
      return $.submenu ? hu($.submenu) ? ie.pie : ie.menu : $.info || $.readout || $.disabled ? "" : ie.command;
    };
    let L = X(Ot([]));
    const E = ce(() => o(L).length ? o(L)[o(L).length - 1].pie : e.pie), N = ce(() => o(L).length ? o(L)[o(L).length - 1].at : e.at);
    let T = {
      x: 0,
      y: 0
    }, I = X(null), O = X(false), H = X(0), W = X(0), he = 0, ge = X(void 0), ke = X(null);
    const ee = ce(() => {
      var _a2;
      return ((_a2 = o(E).labels) == null ? void 0 : _a2.radius) ?? 60;
    }), fe = ce(() => o(ke) && o(ke).pie === o(E) ? o(ke).radius : o(ee)), Ce = ce(() => e.radius ?? o(fe) + 44), me = ce(() => o(E).shape.center.radius), We = ce(() => e.edge ?? o(me) + Math.max(12, (o(fe) - o(me)) * 0.55)), oe = ce(() => u().radius ?? o(fe) + 64), ve = ce(() => o(oe) + 96), xe = ce(() => u().opacity ?? 0.72), ue = ce(() => o(xe) * 0.55), se = ce(() => o(E).linear ? 4 : 10), z = ce(() => !!o(E).linear), be = 96;
    let Pe = X(Ot({
      top: -(o(fe) + 24),
      bottom: o(fe) + 24
    }));
    const _e = ($, ie) => {
      const Oe = $ * Math.PI / 180;
      return {
        x: +(Math.sin(Oe) * ie).toFixed(3),
        y: +(-Math.cos(Oe) * ie).toFixed(3)
      };
    }, q = ce(() => o(E).shape.slices.length < 2 ? [] : o(E).shape.slices.map(($) => $.direction - $.subtend / 2)), Ae = ce(() => o(I) && o(I) !== An ? o(E).shape.slices.find(($) => ($.id === o(I) || o(I).startsWith(`${$.id}.`)) && !!o(E).items[$.id]) : void 0), De = `pie-shadow-${Math.random().toString(36).slice(2, 9)}`, Qe = {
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
    let Z = null;
    function U($, ie) {
      Z && Z.item !== $ && Q(), !(!($ == null ? void 0 : $.preview) || $.disabled || (Z == null ? void 0 : Z.n) === ie) && (Z = {
        item: $,
        n: ie
      }, $.preview(ie));
    }
    function Q() {
      var _a2, _b2;
      const $ = Z;
      Z = null, (_b2 = $ == null ? void 0 : (_a2 = $.item).preview) == null ? void 0 : _b2.call(_a2, null);
    }
    function re() {
      var _a2;
      if (b) {
        if (R(H, b.pulled, true), b.open) {
          const $ = b.current && b.current !== An ? Dn(o(E), b.current) : void 0;
          ($ == null ? void 0 : $.pull) && R(W, b.pullFrom(b.current), true), U($, o(H));
        }
        b.current !== o(I) && (R(I, b.current, true), (_a2 = e.onhighlight) == null ? void 0 : _a2.call(e, o(I), o(I) ? Dn(o(E), o(I)) : void 0)), R(O, a() || b.visible, true);
      }
    }
    function Ie($, ie = false) {
      var _a2, _b2;
      if (re(), !!$) {
        if ("read" in $) {
          cn($.read);
          return;
        }
        if ("cancelled" in $ && !ie && o(L).length && ($ = {
          chosen: cs
        }), "chosen" in $) {
          const Oe = $.chosen, et = Oe === An ? void 0 : Dn(o(E), Oe);
          if ((et == null ? void 0 : et.preview) && ((Z == null ? void 0 : Z.item) !== et && U(et, 1), Z = null), Oe === cs && o(L).length) {
            R(L, o(L).slice(0, -1).map((it, Xe, gt) => Xe === gt.length - 1 ? {
              ...it,
              at: {
                ...T
              }
            } : it), true), o(L).length || R(Le, {
              ...T
            }, true), Gt(false);
            return;
          }
          if (et && hu(et.submenu)) {
            const it = o(E).shape.slices.find((Xe) => Xe.id === Oe.split(".")[0]);
            R(L, [
              ...o(L),
              {
                pie: f() ? Cb(et.submenu, (it == null ? void 0 : it.direction) ?? 0) : et.submenu,
                at: {
                  ...T
                }
              }
            ], true), Gt(false);
            return;
          }
          Wt(), R(L, [], true), Je(), (_a2 = e.onchoose) == null ? void 0 : _a2.call(e, Oe, et);
          return;
        }
        Wt(), R(L, [], true), Je(), (_b2 = e.oncancel) == null ? void 0 : _b2.call(e);
      }
    }
    let Le = X(null);
    const st = ce(() => o(Le) ?? e.at);
    let G = X(Ot({
      x: 0,
      y: 0
    }));
    const ae = ce(() => {
      const $ = (o(L).length ? o(N) : o(st)) ?? e.at;
      return $ ? {
        x: $.x + o(G).x,
        y: $.y + o(G).y
      } : null;
    });
    let Y = X(null), qe = false, Ne = false;
    const $e = () => typeof document < "u" && !!document.pointerLockElement;
    function ot() {
      var _a2, _b2;
      if ($e() || typeof document > "u") return;
      const $ = document.documentElement;
      try {
        const ie = (_a2 = $.requestPointerLock) == null ? void 0 : _a2.call($);
        Ne = true, (_b2 = ie == null ? void 0 : ie.catch) == null ? void 0 : _b2.call(ie, () => Ne = false);
      } catch {
        Ne = false;
      }
    }
    function Je() {
      Ne && (Ne = false, typeof document < "u" && document.pointerLockElement === document.documentElement && document.exitPointerLock());
    }
    function j() {
      const $ = o(ae);
      b && $ && $e() && R(Y, {
        x: $.x + b.x,
        y: $.y + b.y
      }, true);
    }
    pt(() => (o(ae), gr(j), document.addEventListener("pointerlockchange", j), () => document.removeEventListener("pointerlockchange", j)));
    function Se($) {
      T = {
        x: $.clientX,
        y: $.clientY
      };
      const ie = o(ae);
      if ($.clientX, $.clientY, !b || !ie) return;
      const Oe = !!document.pointerLockElement;
      Oe ? b.motion($.movementX, $.movementY, $.timeStamp) : b.pointer($.clientX - ie.x, $.clientY - ie.y, $.timeStamp), R(Y, Oe ? {
        x: ie.x + b.x,
        y: ie.y + b.y
      } : null, true), re();
    }
    function ze($) {
      !b || a() || ($.preventDefault(), $.stopPropagation());
    }
    function Ve() {
      const $ = (et) => {
        et.preventDefault(), et.stopPropagation(), ie();
      }, ie = () => {
        window.removeEventListener("click", $, true), clearTimeout(Oe);
      };
      window.addEventListener("click", $, true);
      const Oe = setTimeout(ie, 400);
    }
    function ct($) {
      !b || a() || ($.preventDefault(), $.stopPropagation(), b.press($.timeStamp), re());
    }
    function mt($) {
      !b || a() || ($.preventDefault(), $.stopPropagation(), qe = false, $e() || R(Y, null), Ie(b.release($.timeStamp)), b || Ve());
    }
    const Me = /* @__PURE__ */ new Set(), we = {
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
      if (we[$.key] && o(z)) {
        $.preventDefault(), $.stopPropagation(), b.step($.key === "ArrowDown" || $.key === "ArrowRight" ? 1 : -1, $.timeStamp), re();
        return;
      }
      if (we[$.key]) {
        $.preventDefault(), $.stopPropagation(), Me.add($.key);
        let et = 0, it = 0;
        for (const Xe of Me) et += we[Xe][0], it += we[Xe][1];
        (et || it) && b.aim(jl(et, it), $.timeStamp), re();
        return;
      }
      if ($.key === "Tab") {
        $.preventDefault(), $.stopPropagation(), b.step($.shiftKey ? -1 : 1, $.timeStamp), re();
        return;
      }
      if ($.key === "Enter" || $.key === " ") {
        $.preventDefault(), $.stopPropagation(), Ie(b.choose($.timeStamp), true);
        return;
      }
      if (($.key === "+" || $.key === "=" || $.key === "-") && o(I) && ((_a2 = Dn(o(E), o(I))) == null ? void 0 : _a2.pull)) {
        $.preventDefault(), $.stopPropagation(), b.nudge($.key === "-" ? -1 : 1), re();
        return;
      }
      const ie = Qe[$.code];
      if (ie === void 0) return;
      $.preventDefault();
      const Oe = ie === "center" ? o(E).shape.center.target ? An : null : kl(o(E).shape, ie);
      Oe && (Oe === An || o(E).items[Oe] && !((_b2 = o(E).items[Oe]) == null ? void 0 : _b2.disabled)) && Ie({
        chosen: Oe
      });
    }
    function vt() {
      b && (b.tick(performance.now()), re(), o(O) || (he = requestAnimationFrame(vt)));
    }
    function Gt($ = i()) {
      if (Wt(), !e.at) return;
      R(G, {
        x: 0,
        y: 0
      }, true), R(Y, null), o(L).length || o(Le) ? {
        ...T
      } : {
        ...e.at
      }, b = new Ib(o(E), c());
      const ie = performance.now();
      qe = $ && !a(), qe && !o(L).length && !o(Le) && ({
        ...e.at
      }, h() && ot()), $ && !a() ? b.press(ie) : b.openClicked(ie), re(), j(), window.addEventListener("pointermove", Se, true), window.addEventListener("pointerdown", ct, true), window.addEventListener("pointerup", mt, true), window.addEventListener("keydown", jt, true), window.addEventListener("keyup", rt, true);
      for (const Oe of [
        "mousedown",
        "mouseup",
        "click",
        "auxclick",
        "contextmenu"
      ]) window.addEventListener(Oe, ze, true);
      o(O) || (he = requestAnimationFrame(vt));
    }
    function Wt() {
      if (Q(), b = null, R(I, null), R(H, 0), R(O, false), !(typeof window > "u")) {
        cancelAnimationFrame(he), window.removeEventListener("pointermove", Se, true), window.removeEventListener("pointerdown", ct, true), window.removeEventListener("pointerup", mt, true), window.removeEventListener("keydown", jt, true), window.removeEventListener("keyup", rt, true);
        for (const $ of [
          "mousedown",
          "mouseup",
          "click",
          "auxclick",
          "contextmenu"
        ]) window.removeEventListener($, ze, true);
        Me.clear();
      }
    }
    pt(() => (e.at, e.pie, a(), gr(() => {
      R(L, [], true), R(Le, null), Gt();
    }), () => gr(Wt))), Ol(() => {
      Wt(), Je();
    }), pt(() => {
      if (!o(O) || !o(ge) || !e.at) return;
      const $ = o(ge), ie = o(ae) ?? e.at, Oe = o(fe), et = requestAnimationFrame(() => {
        var _a2, _b2;
        if (!b) return;
        const it = (_a2 = o(E).labels) == null ? void 0 : _a2.fit;
        if (it && !o(z)) {
          const gt = [
            ...$.querySelectorAll(".group[data-dir]")
          ].map((Mt) => {
            const Cn = Mt.getBoundingClientRect(), g = Gl(Number(Mt.dataset.dir));
            return {
              left: Cn.left - ie.x,
              right: Cn.right - ie.x,
              top: Cn.top - ie.y,
              bottom: Cn.bottom - ie.y,
              dx: g.x,
              dy: g.y
            };
          }), wt = typeof it == "object" ? it : {}, Jt = Pb(gt, Oe, o(ee), wt);
          if (Jt !== Oe) {
            R(ke, {
              pie: o(E),
              radius: Jt
            });
            return;
          }
        }
        const Xe = [
          ...$.querySelectorAll(".group")
        ].map((gt) => gt.getBoundingClientRect());
        if (Xe.length) {
          const gt = o(z) ? -1 / 0 : o(We), wt = Math.round(Math.min(-gt, ...Xe.map((Mt) => Mt.top - ie.y))), Jt = Math.round(Math.max(gt, ...Xe.map((Mt) => Mt.bottom - ie.y)));
          (wt !== o(Pe).top || Jt !== o(Pe).bottom) && R(Pe, {
            top: wt,
            bottom: Jt
          }, true);
        }
        if (Xe.length && !o(G).x && !o(G).y && !qt && typeof innerWidth == "number") {
          const wt = (_b2 = $.querySelector(".title")) == null ? void 0 : _b2.getBoundingClientRect(), Mt = y() && (!!o(E).note || Object.values(o(E).items).some((pn) => pn == null ? void 0 : pn.about)) ? [
            ...Xe,
            {
              left: ie.x,
              right: ie.x,
              top: ie.y + o(Pe).bottom + o(se),
              bottom: ie.y + o(Pe).bottom + o(se) + be
            }
          ] : [
            ...Xe
          ];
          wt && Mt.push({
            left: ie.x - wt.width / 2,
            right: ie.x + wt.width / 2,
            top: ie.y + o(Pe).top - o(se) - wt.height,
            bottom: ie.y + o(Pe).top - o(se)
          });
          const Cn = Math.min(...Mt.map((pn) => pn.left)), g = Math.max(...Mt.map((pn) => pn.right)), kt = Math.min(...Mt.map((pn) => pn.top)), un = Math.max(...Mt.map((pn) => pn.bottom)), Yn = Cn < 4 ? 4 - Cn : g > innerWidth - 4 ? innerWidth - 4 - g : 0, dn = kt < 4 ? 4 - kt : un > innerHeight - 4 ? innerHeight - 4 - un : 0;
          if (Yn || dn) {
            const pn = {
              x: Math.round(Yn),
              y: Math.round(dn)
            };
            m() ? Ze(pn) : R(G, pn, true);
            return;
          }
        }
        b.targets = [
          ...$.querySelectorAll("[data-target]")
        ].map((gt) => {
          const wt = gt.getBoundingClientRect();
          return {
            id: gt.dataset.target ?? "",
            x: wt.left - ie.x,
            y: wt.top - ie.y,
            w: wt.width,
            h: wt.height
          };
        });
      });
      return () => cancelAnimationFrame(et);
    });
    let qt = false;
    function Ze($) {
      qt = true;
      const ie = performance.now(), Oe = 180, et = (it) => {
        const Xe = Math.min(1, (it - ie) / Oe), gt = 1 - (1 - Xe) ** 3;
        R(G, {
          x: Math.round($.x * gt),
          y: Math.round($.y * gt)
        }, true);
        const wt = o(ae);
        b && wt && $e() && R(Y, {
          x: wt.x + b.x,
          y: wt.y + b.y
        }, true), Xe < 1 && b ? requestAnimationFrame(et) : qt = false;
      };
      requestAnimationFrame(et);
    }
    const nn = ($, ie) => {
      var _a2;
      return ((_a2 = $ == null ? void 0 : $.pull) == null ? void 0 : _a2.text) && o(I) === ie && o(H) ? $.pull.text(o(H)) : $ == null ? void 0 : $.label;
    }, yn = ce(() => {
      const $ = o(I) && o(I) !== An ? Dn(o(E), o(I)) : void 0, ie = ($ == null ? void 0 : $.pull) && o(E).shape.slices.find((it) => {
        var _a2;
        return it.id === ((_a2 = o(I)) == null ? void 0 : _a2.split(".")[0]);
      });
      if (!($ == null ? void 0 : $.pull) || !ie) return [];
      const { step: Oe, most: et = 1 / 0 } = $.pull;
      return Array.from({
        length: Math.max(0, Math.min(et, Math.floor(o(H)) + Math.ceil(120 / Oe), 400) - 1)
      }, (it, Xe) => {
        const gt = _e(ie.direction, o(W) + (Xe + 1) * Oe), [wt, Jt] = [
          _e(ie.direction + 90, 1).x,
          _e(ie.direction + 90, 1).y
        ], Mt = (Xe + 2) % 10 && Oe < 10 ? 4 : 9;
        return {
          x1: gt.x - wt * Mt,
          y1: gt.y - Jt * Mt,
          x2: gt.x + wt * Mt,
          y2: gt.y + Jt * Mt,
          passed: Xe + 2 <= o(H)
        };
      });
    }), Qt = ce(() => {
      var _a2;
      const $ = o(I) && o(I) !== An ? Dn(o(E), o(I)) : void 0, ie = ((_a2 = $ == null ? void 0 : $.pull) == null ? void 0 : _a2.smooth) && o(E).shape.slices.find((Oe) => {
        var _a3;
        return Oe.id === ((_a3 = o(I)) == null ? void 0 : _a3.split(".")[0]);
      });
      return !($ == null ? void 0 : $.pull) || !ie ? null : {
        a: _e(ie.direction, o(me)),
        b: _e(ie.direction, o(H) <= 1 ? o(me) + (o(W) - o(me)) * o(H) : o(W) + (o(H) - 1) * $.pull.step)
      };
    });
    let bn = X(null), Xt = X(0);
    pt(() => {
      o(kn), o(ae), o(G);
      const $ = o(bn);
      if (!$ || typeof innerWidth != "number") return;
      const ie = requestAnimationFrame(() => {
        const Oe = $.getBoundingClientRect(), et = 4, it = Oe.left - o(Xt), Xe = Oe.right - o(Xt);
        R(Xt, it < et ? et - it : Xe > innerWidth - et ? innerWidth - et - Xe : 0, true);
      });
      return () => cancelAnimationFrame(ie);
    });
    const wn = ce(() => {
      var _a2;
      return o(I) && o(I) !== An ? ((_a2 = Dn(o(E), o(I))) == null ? void 0 : _a2.about) ?? "" : "";
    }), kn = ce(() => o(wn) || (o(I) ? "" : o(E).note ?? ""));
    function ur($) {
      var _a2;
      const ie = Dn(o(E), $);
      !a() || !ie || ie.disabled || ((ie.info || ie.readout) && !ie.submenu ? cn($) : (_a2 = e.onchoose) == null ? void 0 : _a2.call(e, $, ie));
    }
    function hn($) {
      const ie = {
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
      }[$.anchor], Oe = {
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
        translate: `${ie[0]} ${Oe[0]}`,
        origin: `${ie[1]} ${Oe[1]}`,
        align: it
      };
    }
    const at = ($) => ($ ?? "").replace(/\s*\n\s*/g, " "), Fe = ($) => $ ? $.submenu ? ", submenu" : $.info || $.readout ? ", information" : $.disabled ? ", unavailable" : $.radio || $.checked !== void 0 ? $.checked ? ", checked" : ", not checked" : "" : "";
    let Vt = X("");
    function cn($) {
      var _a2;
      const ie = Dn(o(E), $), Oe = [
        at(ie == null ? void 0 : ie.label),
        ie == null ? void 0 : ie.about
      ].filter(Boolean).join(". ");
      R(Vt, o(Vt) === Oe ? `${Oe} ` : Oe, true), (_a2 = e.onread) == null ? void 0 : _a2.call(e, $, ie);
    }
    var rn = jb(), ci = yt(rn);
    {
      var Vn = ($) => {
        const ie = ce(() => o(ae) ?? e.at);
        var Oe = Vb();
        let et;
        var it = M(Oe), Xe = M(it), gt = M(Xe), wt = M(gt);
        At(wt, "", {}, {
          "stop-color": "var(--pie-shadow)"
        });
        var Jt = P(wt);
        At(Jt, "", {}, {
          "stop-color": "var(--pie-shadow)"
        });
        var Mt = P(Jt);
        At(Mt, "", {}, {
          "stop-color": "var(--pie-shadow)"
        });
        var Cn = P(Mt);
        At(Cn, "", {}, {
          "stop-color": "var(--pie-shadow)"
        }), S(gt), S(Xe);
        var g = P(Xe);
        {
          var kt = (Ke) => {
            var je = Db();
            de(() => {
              pe(je, "r", o(ve)), pe(je, "fill", `url(#${De})`);
            }), V(Ke, je);
          };
          Re(g, (Ke) => {
            o(z) || Ke(kt);
          });
        }
        var un = P(g);
        {
          var Yn = (Ke) => {
            var je = Wn(), Ct = yt(je);
            lt(Ct, 17, () => o(E).shape.slices, (Rn) => Rn.id, (Rn, _n) => {
              const Yr = ce(() => o(E).items[o(_n).id]);
              var jn = Nb();
              de((fr) => {
                var _a2;
                pe(jn, "d", fr), pe(jn, "data-slot", o(_n).id), tt(jn, 0, pr([
                  "hit",
                  {
                    off: !o(Yr) || o(_n).enabled === false || ((_a2 = o(Yr)) == null ? void 0 : _a2.disabled)
                  }
                ]), "svelte-aa7qmt");
              }, [
                () => fu(o(E).shape, o(_n), o(Ce))
              ]), J("click", jn, () => ur(o(_n).id)), V(Rn, jn);
            }), V(Ke, je);
          };
          Re(un, (Ke) => {
            a() && !o(z) && Ke(Yn);
          });
        }
        var dn = P(un);
        {
          var pn = (Ke) => {
            var je = Ub();
            de((Ct) => pe(je, "d", Ct), [
              () => fu(o(E).shape, o(Ae), o(We))
            ]), V(Ke, je);
          };
          Re(dn, (Ke) => {
            o(Ae) && !o(z) && Ke(pn);
          });
        }
        var F = P(dn);
        lt(F, 17, () => o(z) ? [] : o(q), to, (Ke, je) => {
          const Ct = ce(() => _e(o(je), o(me))), Rn = ce(() => _e(o(je), o(We)));
          var _n = Bb();
          de(() => {
            pe(_n, "x1", o(Ct).x), pe(_n, "y1", o(Ct).y), pe(_n, "x2", o(Rn).x), pe(_n, "y2", o(Rn).y);
          }), V(Ke, _n);
        });
        var ye = P(F);
        lt(ye, 17, () => o(yn), to, (Ke, je) => {
          var Ct = $b();
          de(() => {
            pe(Ct, "x1", o(je).x1), pe(Ct, "y1", o(je).y1), pe(Ct, "x2", o(je).x2), pe(Ct, "y2", o(je).y2), tt(Ct, 0, pr([
              "notch",
              {
                passed: o(je).passed
              }
            ]), "svelte-aa7qmt");
          }), V(Ke, Ct);
        });
        var Ye = P(ye);
        {
          var ut = (Ke) => {
            var je = Wb();
            de(() => {
              pe(je, "x1", o(Qt).a.x), pe(je, "y1", o(Qt).a.y), pe(je, "x2", o(Qt).b.x), pe(je, "y2", o(Qt).b.y);
            }), V(Ke, je);
          };
          Re(Ye, (Ke) => {
            o(Qt) && Ke(ut);
          });
        }
        var Tt = P(Ye);
        S(it);
        var He = P(it, 2);
        lt(He, 17, () => o(E).shape.slices, (Ke) => Ke.id, (Ke, je) => {
          const Ct = ce(() => o(E).items[o(je).id]);
          var Rn = Wn(), _n = yt(Rn);
          {
            var Yr = (jn) => {
              const fr = ce(() => {
                var _a2;
                return Eb(o(je).direction, o(fe), (_a2 = o(E).labels) == null ? void 0 : _a2.rotate, {
                  ...x(),
                  ...o(E).labels,
                  ...o(Ct).layout
                });
              }), Vi = ce(() => hn(o(fr)));
              var Mr = zb();
              let Ls;
              var jr = M(Mr);
              {
                var ui = (tr) => {
                  n(tr, () => o(Ct), () => o(je).id, () => false);
                };
                Re(jr, (tr) => {
                  o(Ct).label && tr(ui);
                });
              }
              var Os = P(jr, 2);
              lt(Os, 17, () => o(Ct).list ?? [], to, (tr, Ko, di) => {
                n(tr, () => o(Ko), () => `${o(je).id}.${di}`, () => true);
              }), S(Mr), de(() => {
                tt(Mr, 1, pr([
                  "group",
                  `flow-${o(fr).flow}`
                ]), "svelte-aa7qmt"), pe(Mr, "data-dir", o(je).direction), Ls = At(Mr, "", Ls, {
                  left: `${o(fr).x ?? ""}px`,
                  top: `${o(fr).y ?? ""}px`,
                  translate: o(Vi).translate,
                  "transform-origin": o(Vi).origin,
                  "align-items": o(z) ? "stretch" : o(Vi).align,
                  transform: o(fr).rotate ? `rotate(${o(fr).rotate}deg)` : void 0
                });
              }), V(jn, Mr);
            };
            Re(_n, (jn) => {
              var _a2;
              o(Ct) && (o(Ct).label || ((_a2 = o(Ct).list) == null ? void 0 : _a2.length)) && jn(Yr);
            });
          }
          V(Ke, Rn);
        });
        var xn = P(He, 2);
        {
          var ft = (Ke) => {
            var je = Hb();
            let Ct;
            var Rn = M(je, true);
            S(je), de(() => {
              Ct = At(je, "", Ct, {
                "--t": `${o(Pe).top - o(se)}px`
              }), te(Rn, o(E).label);
            }), V(Ke, je);
          };
          Re(xn, (Ke) => {
            v() && o(E).label && Ke(ft);
          });
        }
        var Zt = P(xn, 2);
        {
          var Et = (Ke) => {
            var je = qb();
            let Ct;
            var Rn = M(je, true);
            S(je), on(je, (_n) => R(bn, _n), () => o(bn)), de(() => {
              tt(je, 1, pr([
                "about",
                {
                  note: !o(wn)
                }
              ]), "svelte-aa7qmt"), Ct = At(je, "", Ct, {
                "--d": `${o(Pe).bottom + o(se)}px`,
                "--dw": "416px",
                "--dh": "96px",
                "--ds": `${o(Xt) ?? ""}px`
              }), te(Rn, o(kn));
            }), V(Ke, je);
          };
          Re(Zt, (Ke) => {
            y() && o(kn) && Ke(Et);
          });
        }
        var mn = P(Zt, 2), dr = M(mn, true);
        S(mn);
        var Tn = P(mn, 2), zn = M(Tn, true);
        S(Tn), S(Oe), on(Oe, (Ke) => R(ge, Ke), () => o(ge)), de((Ke, je) => {
          tt(Oe, 1, pr([
            "pie",
            {
              pinned: a(),
              linear: o(z)
            }
          ]), "svelte-aa7qmt"), et = At(Oe, Ke, et, {
            left: `${o(ie).x ?? ""}px`,
            top: `${o(ie).y ?? ""}px`
          }), pe(Oe, "aria-label", o(E).label ?? "Pie menu"), pe(gt, "id", De), pe(gt, "r", o(ve)), pe(wt, "stop-opacity", o(ue)), pe(Jt, "offset", 0.55 * o(fe) / o(ve)), pe(Jt, "stop-opacity", o(ue)), pe(Mt, "offset", o(oe) / o(ve)), pe(Mt, "stop-opacity", o(xe)), pe(Tt, "r", o(z) ? 0 : o(me)), tt(Tt, 0, pr([
            "center",
            {
              current: o(I) === An,
              target: o(E).shape.center.target
            }
          ]), "svelte-aa7qmt"), te(dr, je), te(zn, o(Vt));
        }, [
          () => mu({
            ...e.colors,
            ...o(E).colors
          }),
          () => o(I) === An ? "Centre" : o(I) ? `${at(nn(Dn(o(E), o(I)), o(I)))}${Fe(Dn(o(E), o(I)))}${o(wn) ? `. ${o(wn)}` : ""}` : ""
        ]), V($, Oe);
      };
      Re(ci, ($) => {
        e.at && o(O) && $(Vn);
      });
    }
    var Vr = P(ci, 2);
    {
      var yr = ($) => {
        var ie = Yb();
        let Oe;
        de(() => Oe = At(ie, "", Oe, {
          left: `${o(Y).x ?? ""}px`,
          top: `${o(Y).y ?? ""}px`
        })), V($, ie);
      };
      Re(Vr, ($) => {
        o(Y) && $(yr);
      });
    }
    V(t, rn), xt();
  }
  tn([
    "click"
  ]);
  var Gb = lr('<rect height="1"></rect>'), Xb = lr('<svg class="svg-pointer svelte-psqoir" data-part="pointer" aria-hidden="true" shape-rendering="crispEdges"></svg>');
  function Kb(t, e) {
    St(e, true);
    let n = It(e, "hotX", 3, 0), r = It(e, "hotY", 3, 0), i = It(e, "at", 19, () => ({
      x: 0,
      y: 0
    })), a = It(e, "scale", 3, 1), c = It(e, "dark", 3, "#000"), u = It(e, "light", 3, "#fff"), h = X(Ot(i().x)), f = X(Ot(i().y));
    const v = ce(() => {
      const b = [];
      return e.rows.forEach((A, L) => {
        let E = 0;
        for (; E < A.length; ) {
          const N = A[E];
          if (N !== "X" && N !== ".") {
            E++;
            continue;
          }
          let T = E;
          for (; T < A.length && A[T] === N; ) T++;
          b.push({
            x: E,
            y: L,
            w: T - E,
            dark: N === "X"
          }), E = T;
        }
      }), b;
    }), y = ce(() => Math.max(...e.rows.map((b) => b.length)));
    function m(b) {
      R(h, b.clientX, true), R(f, b.clientY, true);
    }
    var k = Xb();
    Pn("pointermove", zr, m), Pn("pointerdown", zr, m);
    let x;
    lt(k, 21, () => o(v), to, (b, A) => {
      var L = Gb();
      de(() => {
        pe(L, "x", o(A).x), pe(L, "y", o(A).y), pe(L, "width", o(A).w), pe(L, "fill", o(A).dark ? c() : u());
      }), V(b, L);
    }), S(k), de(() => {
      pe(k, "width", o(y) * a()), pe(k, "height", e.rows.length * a()), pe(k, "viewBox", `0 0 ${o(y) ?? ""} ${e.rows.length ?? ""}`), x = At(k, "", x, {
        left: `${o(h) - n() * a()}px`,
        top: `${o(f) - r() * a()}px`
      });
    }), V(t, k), xt();
  }
  const gu = {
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
  function Rr(t) {
    const e = Ss[t];
    return {
      label: e.label,
      about: e.disabled ? [
        `${e.label}: not ready yet`,
        gu[t]
      ].filter(Boolean).join(`
`) : [
        `${e.label}, ${$l(e)}`,
        gu[t]
      ].filter(Boolean).join(`
`),
      action: t,
      ...e.disabled ? {
        disabled: true
      } : {}
    };
  }
  const Ca = (t) => ((90 - t) % 360 + 360) % 360;
  function Jb() {
    const t = oi({
      count: 6,
      first: Ca(270),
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
    ].map(Rr)), e = oi({
      count: 6,
      first: Ca(270),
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
    ].map(Rr));
    return oi({
      count: 8,
      first: Ca(0),
      clockwise: false,
      label: "Tools",
      note: `Every tool, around the pointer:
point at one and let go,
or flick without looking`
    }, [
      Rr("road"),
      Rr("bulldoze"),
      {
        label: "Zone",
        about: "Zones, police, fire, query",
        submenu: t
      },
      Rr("wire"),
      Rr("rail"),
      Rr("chalk"),
      {
        label: "Build",
        about: "Power, ports, stadium, park",
        submenu: e
      },
      Rr("eraser")
    ]);
  }
  var Zb = ne('<div class="instant-tip svelte-g597px" role="tooltip"> </div>');
  function Qb(t, e) {
    St(e, true);
    let n = X(null), r = X(0), i = X(0);
    pt(() => {
      if (Mn.text, Mn.x, Mn.y, !o(n) || !Mn.text) return;
      const h = o(n).getBoundingClientRect();
      R(r, Math.max(6, Math.min(innerWidth - h.width - 6, Mn.x - h.width / 2)), true), R(i, Mn.y + h.height > innerHeight - 6 ? Math.max(6, Mn.below - h.height - 6) : Mn.y, true);
    });
    var a = Wn(), c = yt(a);
    {
      var u = (h) => {
        var f = Zb();
        let v;
        var y = M(f, true);
        S(f), on(f, (m) => R(n, m), () => o(n)), de(() => {
          v = At(f, "", v, {
            left: `${o(r) ?? ""}px`,
            top: `${o(i) ?? ""}px`
          }), te(y, Mn.text);
        }), V(h, f);
      };
      Re(c, (h) => {
        Mn.text && h(u);
      });
    }
    V(t, a), xt();
  }
  const $r = Ot({
    open: 0,
    x: 0,
    y: 0
  });
  if (typeof window < "u") {
    const t = (e) => {
      $r.x = e.clientX, $r.y = e.clientY;
    };
    addEventListener("pointermove", t, {
      capture: true,
      passive: true
    }), addEventListener("pointerdown", t, {
      capture: true,
      passive: true
    });
  }
  function Mo() {
    return gr(() => $r.open++), () => {
      gr(() => $r.open = Math.max(0, $r.open - 1));
    };
  }
  const Co = typeof location > "u" ? false : new URLSearchParams(location.search).get("lock") === "1", ew = new Intl.NumberFormat("en-US", {
    maximumFractionDigits: 0
  }), Hd = new Intl.NumberFormat("en-US", {
    maximumFractionDigits: 0
  }), Dr = (t) => (t < 0 ? "-$" : "$") + ew.format(Math.abs(t)), us = (t) => Hd.format(t), vu = (t) => (t > 0 ? "+" : "") + Hd.format(t), tw = [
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
  ], Xl = (t, e) => `${tw[t] ?? ""} ${e}`;
  var nw = ne('<p class="waiting svelte-16u5g1o" role="status">The year is waiting for its budget.</p>'), rw = ne('<div class="service indent svelte-16u5g1o"><label class="slider svelte-16u5g1o"><span class="name svelte-16u5g1o"> </span> <input type="range" min="0" max="100" step="1" class="svelte-16u5g1o"/> <span class="num svelte-16u5g1o"> </span></label> <div class="detail svelte-16u5g1o"> </div></div>'), iw = ne('<button type="button" class="svelte-16u5g1o">Cancel</button>'), sw = ne('<div data-panel-body="budget"><!> <section class="group"><h3 class="group-title">Taxes</h3> <label class="slider indent svelte-16u5g1o"><span class="name svelte-16u5g1o">Tax rate:</span> <input type="range" min="0" max="20" step="1" class="svelte-16u5g1o"/> <span class="num svelte-16u5g1o"> </span></label></section> <section class="group"><h3 class="group-title">Funding</h3> <!></section> <section class="group"><h3 class="group-title">This year</h3> <dl class="rows"><dt>Taxes collected</dt> <dd> </dd> <dt>Cash flow</dt> <dd> </dd> <dt>Previous funds</dt> <dd> </dd> <dt>Current funds</dt> <dd> </dd></dl></section> <div class="controls svelte-16u5g1o"><label class="check svelte-16u5g1o"><input type="checkbox"/> Auto-budget</label> <label class="check svelte-16u5g1o"><input type="checkbox"/> Pause</label></div> <div class="actions svelte-16u5g1o"><!> <button type="button" class="continue svelte-16u5g1o"> </button></div></div>');
  function ow(t, e) {
    St(e, true);
    const n = ce(ab), r = ce(() => K.simPaused), i = () => void Bt.dispatch("sim.toggle-pause", {
      source: "panel"
    });
    function a() {
      o(n).waiting && Bd(), K.simPaused && i();
    }
    var c = sw(), u = M(c);
    {
      var h = (se) => {
        var z = nw();
        V(se, z);
      };
      Re(u, (se) => {
        o(n).waiting && se(h);
      });
    }
    var f = P(u, 2), v = P(M(f), 2), y = P(M(v), 2);
    $t(y);
    var m = P(y, 2), k = M(m);
    S(m), S(v), S(f);
    var x = P(f, 2), b = P(M(x), 2);
    lt(b, 16, () => Nd, (se) => se, (se, z) => {
      const be = ce(() => o(n)[z]);
      var Pe = rw(), _e = M(Pe), q = M(_e), Ae = M(q);
      S(q);
      var De = P(q, 2);
      $t(De);
      var Qe = P(De, 2), Z = M(Qe);
      S(Qe), S(_e);
      var U = P(_e, 2), Q = M(U);
      S(U), S(Pe), de((re, Ie, Le, st) => {
        te(Ae, `${ob[z] ?? ""}:`), Hn(De, re), te(Z, `${Ie ?? ""}%`), te(Q, `${Le ?? ""} of ${st ?? ""} requested`);
      }, [
        () => Math.round(o(be).percent * 100),
        () => Math.round(o(be).percent * 100),
        () => Dr(o(be).granted),
        () => Dr(o(be).requested)
      ]), J("input", De, (re) => Ud(z, Number(re.currentTarget.value) / 100)), V(se, Pe);
    }), S(x);
    var A = P(x, 2), L = P(M(A), 2), E = P(M(L), 2), N = M(E, true);
    S(E);
    var T = P(E, 4);
    let I;
    var O = M(T, true);
    S(T);
    var H = P(T, 4), W = M(H, true);
    S(H);
    var he = P(H, 4), ge = M(he, true);
    S(he), S(L), S(A);
    var ke = P(A, 2), ee = M(ke), fe = M(ee);
    $t(fe), vn(), S(ee);
    var Ce = P(ee, 2), me = M(Ce);
    $t(me), vn(), S(Ce), S(ke);
    var We = P(ke, 2), oe = M(We);
    {
      var ve = (se) => {
        var z = iw();
        J("click", z, function(...be) {
          ub == null ? void 0 : ub.apply(this, be);
        }), V(se, z);
      };
      Re(oe, (se) => {
        o(n).waiting && se(ve);
      });
    }
    var xe = P(oe, 2), ue = M(xe, true);
    S(xe), S(We), S(c), de((se, z, be, Pe) => {
      Hn(y, o(n).tax), te(k, `${o(n).tax ?? ""}%`), te(N, se), I = tt(T, 1, "", null, I, {
        negative: o(n).cashFlow < 0,
        positive: o(n).cashFlow > 0
      }), te(O, z), te(W, be), te(ge, Pe), Un(fe, o(n).auto), Un(me, o(r)), xe.disabled = !o(r) && !o(n).waiting, te(ue, o(n).waiting ? "Accept and continue" : "Continue");
    }, [
      () => Dr(o(n).collected),
      () => Dr(o(n).cashFlow),
      () => Dr(o(n).previous),
      () => Dr(o(n).current)
    ]), J("input", y, (se) => Yl(Number(se.currentTarget.value))), J("change", fe, (se) => lb(se.currentTarget.checked)), J("change", me, i), J("click", xe, a), V(t, c), xt();
  }
  tn([
    "input",
    "change",
    "click"
  ]);
  const Mi = "/tmp/micropolis-scratch.cty";
  function qd(t) {
    const e = t.FS;
    if (!e) throw new Error("the engine was built without its file system exported (makefile EXPORTED_RUNTIME_METHODS)");
    try {
      e.mkdir("/tmp");
    } catch {
    }
    return e;
  }
  function oo(t, e) {
    const n = qd(t);
    if (!e.saveFile(Mi)) throw new Error("the engine could not save the city");
    const r = n.readFile(Mi).slice();
    return n.unlink(Mi), r;
  }
  function _l(t, e, n) {
    const r = qd(t);
    r.writeFile(Mi, n);
    const i = e.loadCity(Mi);
    return r.unlink(Mi), i;
  }
  const aw = "micropolis", Ro = "cities";
  function lw() {
    return new Promise((t, e) => {
      const n = indexedDB.open(aw, 1);
      n.onupgradeneeded = () => {
        n.result.objectStoreNames.contains(Ro) || n.result.createObjectStore(Ro, {
          keyPath: "id"
        });
      }, n.onsuccess = () => t(n.result), n.onerror = () => e(n.error);
    });
  }
  async function $o(t, e) {
    const n = await lw();
    try {
      return await new Promise((r, i) => {
        const a = e(n.transaction(Ro, t).objectStore(Ro));
        a.onsuccess = () => r(a.result), a.onerror = () => i(a.error);
      });
    } finally {
      n.close();
    }
  }
  async function cw() {
    return (await $o("readonly", (e) => e.getAll())).map(({ bytes: e, game: n, ...r }) => r).sort((e, n) => n.savedAt - e.savedAt);
  }
  async function uw(t) {
    const e = {
      ...t,
      id: t.id ?? crypto.randomUUID(),
      savedAt: Date.now()
    };
    await $o("readwrite", (a) => a.put(e));
    const { bytes: n, game: r, ...i } = e;
    return i;
  }
  async function Ra(t) {
    return $o("readonly", (e) => e.get(t));
  }
  async function dw(t) {
    await $o("readwrite", (e) => e.delete(t));
  }
  function Gs(t, e) {
    const n = URL.createObjectURL(new Blob([
      t
    ], {
      type: "application/octet-stream"
    })), r = document.createElement("a");
    r.href = n, r.download = e, r.click(), setTimeout(() => URL.revokeObjectURL(n), 1e3);
  }
  const fw = (t) => `${t.trim().replace(/[^A-Za-z0-9]+/g, "-").replace(/^-|-$/g, "") || "city"}.cty`, Kl = Symbol.for("yaml.alias"), Sl = Symbol.for("yaml.document"), Wr = Symbol.for("yaml.map"), Vd = Symbol.for("yaml.pair"), vr = Symbol.for("yaml.scalar"), $i = Symbol.for("yaml.seq"), er = Symbol.for("yaml.node.type"), Wi = (t) => !!t && typeof t == "object" && t[er] === Kl, As = (t) => !!t && typeof t == "object" && t[er] === Sl, Ps = (t) => !!t && typeof t == "object" && t[er] === Wr, ln = (t) => !!t && typeof t == "object" && t[er] === Vd, Ht = (t) => !!t && typeof t == "object" && t[er] === vr, Ms = (t) => !!t && typeof t == "object" && t[er] === $i;
  function sn(t) {
    if (t && typeof t == "object") switch (t[er]) {
      case Wr:
      case $i:
        return true;
    }
    return false;
  }
  function an(t) {
    if (t && typeof t == "object") switch (t[er]) {
      case Kl:
      case Wr:
      case vr:
      case $i:
        return true;
    }
    return false;
  }
  const Yd = (t) => (Ht(t) || sn(t)) && !!t.anchor, Qr = Symbol("break visit"), hw = Symbol("skip children"), ds = Symbol("remove node");
  function zi(t, e) {
    const n = pw(e);
    As(t) ? Si(null, t.contents, n, Object.freeze([
      t
    ])) === ds && (t.contents = null) : Si(null, t, n, Object.freeze([]));
  }
  zi.BREAK = Qr;
  zi.SKIP = hw;
  zi.REMOVE = ds;
  function Si(t, e, n, r) {
    const i = mw(t, e, n, r);
    if (an(i) || ln(i)) return gw(t, r, i), Si(t, i, n, r);
    if (typeof i != "symbol") {
      if (sn(e)) {
        r = Object.freeze(r.concat(e));
        for (let a = 0; a < e.items.length; ++a) {
          const c = Si(a, e.items[a], n, r);
          if (typeof c == "number") a = c - 1;
          else {
            if (c === Qr) return Qr;
            c === ds && (e.items.splice(a, 1), a -= 1);
          }
        }
      } else if (ln(e)) {
        r = Object.freeze(r.concat(e));
        const a = Si("key", e.key, n, r);
        if (a === Qr) return Qr;
        a === ds && (e.key = null);
        const c = Si("value", e.value, n, r);
        if (c === Qr) return Qr;
        c === ds && (e.value = null);
      }
    }
    return i;
  }
  function pw(t) {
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
  function mw(t, e, n, r) {
    var _a2, _b2, _c, _d2, _e;
    if (typeof n == "function") return n(t, e, r);
    if (Ps(e)) return (_a2 = n.Map) == null ? void 0 : _a2.call(n, t, e, r);
    if (Ms(e)) return (_b2 = n.Seq) == null ? void 0 : _b2.call(n, t, e, r);
    if (ln(e)) return (_c = n.Pair) == null ? void 0 : _c.call(n, t, e, r);
    if (Ht(e)) return (_d2 = n.Scalar) == null ? void 0 : _d2.call(n, t, e, r);
    if (Wi(e)) return (_e = n.Alias) == null ? void 0 : _e.call(n, t, e, r);
  }
  function gw(t, e, n) {
    const r = e[e.length - 1];
    if (sn(r)) r.items[t] = n;
    else if (ln(r)) t === "key" ? r.key = n : r.value = n;
    else if (As(r)) r.contents = n;
    else {
      const i = Wi(r) ? "alias" : "scalar";
      throw new Error(`Cannot replace node with ${i} parent`);
    }
  }
  const vw = {
    "!": "%21",
    ",": "%2C",
    "[": "%5B",
    "]": "%5D",
    "{": "%7B",
    "}": "%7D"
  }, yw = (t) => t.replace(/[!,[\]{}]/g, (e) => vw[e]);
  class In {
    constructor(e, n) {
      this.docStart = null, this.docEnd = false, this.yaml = Object.assign({}, In.defaultYaml, e), this.tags = Object.assign({}, In.defaultTags, n);
    }
    clone() {
      const e = new In(this.yaml, this.tags);
      return e.docStart = this.docStart, e;
    }
    atDocument() {
      const e = new In(this.yaml, this.tags);
      switch (this.yaml.version) {
        case "1.1":
          this.atNextDocument = true;
          break;
        case "1.2":
          this.atNextDocument = false, this.yaml = {
            explicit: In.defaultYaml.explicit,
            version: "1.2"
          }, this.tags = Object.assign({}, In.defaultTags);
          break;
      }
      return e;
    }
    add(e, n) {
      this.atNextDocument && (this.yaml = {
        explicit: In.defaultYaml.explicit,
        version: "1.1"
      }, this.tags = Object.assign({}, In.defaultTags), this.atNextDocument = false);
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
      for (const [n, r] of Object.entries(this.tags)) if (e.startsWith(r)) return n + yw(e.substring(r.length));
      return e[0] === "!" ? e : `!<${e}>`;
    }
    toString(e) {
      const n = this.yaml.explicit ? [
        `%YAML ${this.yaml.version || "1.2"}`
      ] : [], r = Object.entries(this.tags);
      let i;
      if (e && r.length > 0 && an(e.contents)) {
        const a = {};
        zi(e.contents, (c, u) => {
          an(u) && u.tag && (a[u.tag] = true);
        }), i = Object.keys(a);
      } else i = [];
      for (const [a, c] of r) a === "!!" && c === "tag:yaml.org,2002:" || (!e || i.some((u) => u.startsWith(c))) && n.push(`%TAG ${a} ${c}`);
      return n.join(`
`);
    }
  }
  In.defaultYaml = {
    explicit: false,
    version: "1.2"
  };
  In.defaultTags = {
    "!!": "tag:yaml.org,2002:"
  };
  function jd(t) {
    if (/[\x00-\x19\s,[\]{}]/.test(t)) {
      const n = `Anchor must not contain whitespace or control characters: ${JSON.stringify(t)}`;
      throw new Error(n);
    }
    return true;
  }
  function Gd(t) {
    const e = /* @__PURE__ */ new Set();
    return zi(t, {
      Value(n, r) {
        r.anchor && e.add(r.anchor);
      }
    }), e;
  }
  function Xd(t, e) {
    for (let n = 1; ; ++n) {
      const r = `${t}${n}`;
      if (!e.has(r)) return r;
    }
  }
  function bw(t, e) {
    const n = [], r = /* @__PURE__ */ new Map();
    let i = null;
    return {
      onAnchor: (a) => {
        n.push(a), i ?? (i = Gd(t));
        const c = Xd(e, i);
        return i.add(c), c;
      },
      setAnchors: () => {
        for (const a of n) {
          const c = r.get(a);
          if (typeof c == "object" && c.anchor && (Ht(c.node) || sn(c.node))) c.node.anchor = c.anchor;
          else {
            const u = new Error("Failed to resolve repeated object (this should not happen)");
            throw u.source = a, u;
          }
        }
      },
      sourceObjects: r
    };
  }
  function xi(t, e, n, r) {
    if (r && typeof r == "object") if (Array.isArray(r)) for (let i = 0, a = r.length; i < a; ++i) {
      const c = r[i], u = xi(t, r, String(i), c);
      u === void 0 ? delete r[i] : u !== c && (r[i] = u);
    }
    else if (r instanceof Map) for (const i of Array.from(r.keys())) {
      const a = r.get(i), c = xi(t, r, i, a);
      c === void 0 ? r.delete(i) : c !== a && r.set(i, c);
    }
    else if (r instanceof Set) for (const i of Array.from(r)) {
      const a = xi(t, r, i, i);
      a === void 0 ? r.delete(i) : a !== i && (r.delete(i), r.add(a));
    }
    else for (const [i, a] of Object.entries(r)) {
      const c = xi(t, r, i, a);
      c === void 0 ? delete r[i] : c !== a && (r[i] = c);
    }
    return t.call(e, n, r);
  }
  function Qn(t, e, n) {
    if (Array.isArray(t)) return t.map((r, i) => Qn(r, String(i), n));
    if (t && typeof t.toJSON == "function") {
      if (!n || !Yd(t)) return t.toJSON(e, n);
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
  class Jl {
    constructor(e) {
      Object.defineProperty(this, er, {
        value: e
      });
    }
    clone() {
      const e = Object.create(Object.getPrototypeOf(this), Object.getOwnPropertyDescriptors(this));
      return this.range && (e.range = this.range.slice()), e;
    }
    toJS(e, { mapAsMap: n, maxAliasCount: r, onAnchor: i, reviver: a } = {}) {
      if (!As(e)) throw new TypeError("A document argument is required");
      const c = {
        anchors: /* @__PURE__ */ new Map(),
        doc: e,
        keep: true,
        mapAsMap: n === true,
        mapKeyWarned: false,
        maxAliasCount: typeof r == "number" ? r : 100
      }, u = Qn(this, "", c);
      if (typeof i == "function") for (const { count: h, res: f } of c.anchors.values()) i(f, h);
      return typeof a == "function" ? xi(a, {
        "": u
      }, "", u) : u;
    }
  }
  class Zl extends Jl {
    constructor(e) {
      super(Kl), this.source = e, Object.defineProperty(this, "tag", {
        set() {
          throw new Error("Alias nodes cannot have tags");
        }
      });
    }
    resolve(e, n) {
      if ((n == null ? void 0 : n.maxAliasCount) === 0) throw new ReferenceError("Alias resolution is disabled");
      let r;
      (n == null ? void 0 : n.aliasResolveCache) ? r = n.aliasResolveCache : (r = [], zi(e, {
        Node: (a, c) => {
          (Wi(c) || Yd(c)) && r.push(c);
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
        const h = `Unresolved alias (the anchor must be set before the alias): ${this.source}`;
        throw new ReferenceError(h);
      }
      let u = r.get(c);
      if (u || (Qn(c, null, n), u = r.get(c)), (u == null ? void 0 : u.res) === void 0) {
        const h = "This should not happen: Alias anchor was not resolved?";
        throw new ReferenceError(h);
      }
      if (a >= 0 && (u.count += 1, u.aliasCount === 0 && (u.aliasCount = ao(i, c, r)), u.count * u.aliasCount > a)) {
        const h = "Excessive alias count indicates a resource exhaustion attack";
        throw new ReferenceError(h);
      }
      return u.res;
    }
    toString(e, n, r) {
      const i = `*${this.source}`;
      if (e) {
        if (jd(this.source), e.options.verifyAliasOrder && !e.anchors.has(this.source)) {
          const a = `Unresolved alias (the anchor must be set before the alias): ${this.source}`;
          throw new Error(a);
        }
        if (e.implicitKey) return `${i} `;
      }
      return i;
    }
  }
  function ao(t, e, n) {
    if (Wi(e)) {
      const r = e.resolve(t), i = n && r && n.get(r);
      return i ? i.count * i.aliasCount : 0;
    } else if (sn(e)) {
      let r = 0;
      for (const i of e.items) {
        const a = ao(t, i, n);
        a > r && (r = a);
      }
      return r;
    } else if (ln(e)) {
      const r = ao(t, e.key, n), i = ao(t, e.value, n);
      return Math.max(r, i);
    }
    return 1;
  }
  const Kd = (t) => !t || typeof t != "function" && typeof t != "object";
  class nt extends Jl {
    constructor(e) {
      super(vr), this.value = e;
    }
    toJSON(e, n) {
      return (n == null ? void 0 : n.keep) ? this.value : Qn(this.value, e, n);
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
  const ww = "tag:yaml.org,2002:";
  function kw(t, e, n) {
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
  function ws(t, e, n) {
    var _a2, _b2, _c;
    if (As(t) && (t = t.contents), an(t)) return t;
    if (ln(t)) {
      const y = (_b2 = (_a2 = n.schema[Wr]).createNode) == null ? void 0 : _b2.call(_a2, n.schema, null, n);
      return y.items.push(t), y;
    }
    (t instanceof String || t instanceof Number || t instanceof Boolean || typeof BigInt < "u" && t instanceof BigInt) && (t = t.valueOf());
    const { aliasDuplicateObjects: r, onAnchor: i, onTagObj: a, schema: c, sourceObjects: u } = n;
    let h;
    if (r && t && typeof t == "object") {
      if (h = u.get(t), h) return h.anchor ?? (h.anchor = i(t)), new Zl(h.anchor);
      h = {
        anchor: null,
        node: null
      }, u.set(t, h);
    }
    (e == null ? void 0 : e.startsWith("!!")) && (e = ww + e.slice(2));
    let f = kw(t, e, c.tags);
    if (!f) {
      if (t && typeof t.toJSON == "function" && (t = t.toJSON()), !t || typeof t != "object") {
        const y = new nt(t);
        return h && (h.node = y), y;
      }
      f = t instanceof Map ? c[Wr] : Symbol.iterator in Object(t) ? c[$i] : c[Wr];
    }
    a && (a(f), delete n.onTagObj);
    const v = (f == null ? void 0 : f.createNode) ? f.createNode(n.schema, t, n) : typeof ((_c = f == null ? void 0 : f.nodeClass) == null ? void 0 : _c.from) == "function" ? f.nodeClass.from(n.schema, t, n) : new nt(t);
    return e ? v.tag = e : f.default || (v.tag = f.tag), h && (h.node = v), v;
  }
  function Io(t, e, n) {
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
    return ws(r, void 0, {
      aliasDuplicateObjects: false,
      keepUndefined: false,
      onAnchor: () => {
        throw new Error("This should not happen, please report a bug.");
      },
      schema: t,
      sourceObjects: /* @__PURE__ */ new Map()
    });
  }
  const ns = (t) => t == null || typeof t == "object" && !!t[Symbol.iterator]().next().done;
  class Jd extends Jl {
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
      return e && (n.schema = e), n.items = n.items.map((r) => an(r) || ln(r) ? r.clone(e) : r), this.range && (n.range = this.range.slice()), n;
    }
    addIn(e, n) {
      if (ns(e)) this.add(n);
      else {
        const [r, ...i] = e, a = this.get(r, true);
        if (sn(a)) a.addIn(i, n);
        else if (a === void 0 && this.schema) this.set(r, Io(this.schema, i, n));
        else throw new Error(`Expected YAML collection at ${r}. Remaining path: ${i}`);
      }
    }
    deleteIn(e) {
      const [n, ...r] = e;
      if (r.length === 0) return this.delete(n);
      const i = this.get(n, true);
      if (sn(i)) return i.deleteIn(r);
      throw new Error(`Expected YAML collection at ${n}. Remaining path: ${r}`);
    }
    getIn(e, n) {
      const [r, ...i] = e, a = this.get(r, true);
      return i.length === 0 ? !n && Ht(a) ? a.value : a : sn(a) ? a.getIn(i, n) : void 0;
    }
    hasAllNullValues(e) {
      return this.items.every((n) => {
        if (!ln(n)) return false;
        const r = n.value;
        return r == null || e && Ht(r) && r.value == null && !r.commentBefore && !r.comment && !r.tag;
      });
    }
    hasIn(e) {
      const [n, ...r] = e;
      if (r.length === 0) return this.has(n);
      const i = this.get(n, true);
      return sn(i) ? i.hasIn(r) : false;
    }
    setIn(e, n) {
      const [r, ...i] = e;
      if (i.length === 0) this.set(r, n);
      else {
        const a = this.get(r, true);
        if (sn(a)) a.setIn(i, n);
        else if (a === void 0 && this.schema) this.set(r, Io(this.schema, i, n));
        else throw new Error(`Expected YAML collection at ${r}. Remaining path: ${i}`);
      }
    }
  }
  const _w = (t) => t.replace(/^(?!$)(?: $)?/gm, "#");
  function _r(t, e) {
    return /^\n+$/.test(t) ? t.substring(1) : e ? t.replace(/^(?! *$)/gm, e) : t;
  }
  const ni = (t, e, n) => t.endsWith(`
`) ? _r(n, e) : n.includes(`
`) ? `
` + _r(n, e) : (t.endsWith(" ") ? "" : " ") + n, Zd = "flow", xl = "block", lo = "quoted";
  function Wo(t, e, n = "flow", { indentAtStart: r, lineWidth: i = 80, minContentWidth: a = 20, onFold: c, onOverflow: u } = {}) {
    if (!i || i < 0) return t;
    i < a && (a = 0);
    const h = Math.max(1 + a, 1 + i - e.length);
    if (t.length <= h) return t;
    const f = [], v = {};
    let y = i - e.length;
    typeof r == "number" && (r > i - Math.max(2, a) ? f.push(0) : y = i - r);
    let m, k, x = false, b = -1, A = -1, L = -1;
    n === xl && (b = yu(t, b, e.length), b !== -1 && (y = b + h));
    for (let N; N = t[b += 1]; ) {
      if (n === lo && N === "\\") {
        switch (A = b, t[b + 1]) {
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
      if (N === `
`) n === xl && (b = yu(t, b, e.length)), y = b + e.length + h, m = void 0;
      else {
        if (N === " " && k && k !== " " && k !== `
` && k !== "	") {
          const T = t[b + 1];
          T && T !== " " && T !== `
` && T !== "	" && (m = b);
        }
        if (b >= y) if (m) f.push(m), y = m + h, m = void 0;
        else if (n === lo) {
          for (; k === " " || k === "	"; ) k = N, N = t[b += 1], x = true;
          const T = b > L + 1 ? b - 2 : A - 1;
          if (v[T]) return t;
          f.push(T), v[T] = true, y = T + h, m = void 0;
        } else x = true;
      }
      k = N;
    }
    if (x && u && u(), f.length === 0) return t;
    c && c();
    let E = t.slice(0, f[0]);
    for (let N = 0; N < f.length; ++N) {
      const T = f[N], I = f[N + 1] || t.length;
      T === 0 ? E = `
${e}${t.slice(0, I)}` : (n === lo && v[T] && (E += `${t[T]}\\`), E += `
${e}${t.slice(T + 1, I)}`);
    }
    return E;
  }
  function yu(t, e, n) {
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
  const zo = (t, e) => ({
    indentAtStart: e ? t.indent.length : t.indentAtStart,
    lineWidth: t.options.lineWidth,
    minContentWidth: t.options.minContentWidth
  }), Ho = (t) => /^(%|---|\.\.\.)/m.test(t);
  function Sw(t, e, n) {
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
  function fs(t, e) {
    const n = JSON.stringify(t);
    if (e.options.doubleQuotedAsJSON) return n;
    const { implicitKey: r } = e, i = e.options.doubleQuotedMinMultiLineLength, a = e.indent || (Ho(t) ? "  " : "");
    let c = "", u = 0;
    for (let h = 0, f = n[h]; f; f = n[++h]) if (f === " " && n[h + 1] === "\\" && n[h + 2] === "n" && (c += n.slice(u, h) + "\\ ", h += 1, u = h, f = "\\"), f === "\\") switch (n[h + 1]) {
      case "u":
        {
          c += n.slice(u, h);
          const v = n.substr(h + 2, 4);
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
              v.substr(0, 2) === "00" ? c += "\\x" + v.substr(2) : c += n.substr(h, 6);
          }
          h += 5, u = h + 1;
        }
        break;
      case "n":
        if (r || n[h + 2] === '"' || n.length < i) h += 1;
        else {
          for (c += n.slice(u, h) + `

`; n[h + 2] === "\\" && n[h + 3] === "n" && n[h + 4] !== '"'; ) c += `
`, h += 2;
          c += a, n[h + 2] === " " && (c += "\\"), h += 1, u = h + 1;
        }
        break;
      default:
        h += 1;
    }
    return c = u ? c + n.slice(u) : n, r ? c : Wo(c, a, lo, zo(e, false));
  }
  function Tl(t, e) {
    if (e.options.singleQuote === false || e.implicitKey && t.includes(`
`) || /[ \t]\n|\n[ \t]/.test(t)) return fs(t, e);
    const n = e.indent || (Ho(t) ? "  " : ""), r = "'" + t.replace(/'/g, "''").replace(/\n+/g, `$&
${n}`) + "'";
    return e.implicitKey ? r : Wo(r, n, Zd, zo(e, false));
  }
  function Ti(t, e) {
    const { singleQuote: n } = e.options;
    let r;
    if (n === false) r = fs;
    else {
      const i = t.includes('"'), a = t.includes("'");
      i && !a ? r = Tl : a && !i ? r = fs : r = n ? Tl : fs;
    }
    return r(t, e);
  }
  let El;
  try {
    El = new RegExp(`(^|(?<!
))
+(?!
|$)`, "g");
  } catch {
    El = /\n+(?!\n|$)/g;
  }
  function co({ comment: t, type: e, value: n }, r, i, a) {
    const { blockQuote: c, commentString: u, lineWidth: h } = r.options;
    if (!c || /\n[\t ]+$/.test(n)) return Ti(n, r);
    const f = r.indent || (r.forceBlockIndent || Ho(n) ? "  " : ""), v = c === "literal" ? true : c === "folded" || e === nt.BLOCK_FOLDED ? false : e === nt.BLOCK_LITERAL ? true : !Sw(n, h, f.length);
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
    const x = k.indexOf(`
`);
    x === -1 ? y = "-" : n === k || x !== k.length - 1 ? (y = "+", a && a()) : y = "", k && (n = n.slice(0, -k.length), k[k.length - 1] === `
` && (k = k.slice(0, -1)), k = k.replace(El, `$&${f}`));
    let b = false, A, L = -1;
    for (A = 0; A < n.length; ++A) {
      const I = n[A];
      if (I === " ") b = true;
      else if (I === `
`) L = A;
      else break;
    }
    let E = n.substring(0, L < A ? L + 1 : A);
    E && (n = n.substring(E.length), E = E.replace(/\n+/g, `$&${f}`));
    let T = (b ? f ? "2" : "1" : "") + y;
    if (t && (T += " " + u(t.replace(/ ?[\r\n]+/g, " ")), i && i()), !v) {
      const I = n.replace(/\n+/g, `
$&`).replace(/(?:^|\n)([\t ].*)(?:([\n\t ]*)\n(?![\n\t ]))?/g, "$1$2").replace(/\n+/g, `$&${f}`);
      let O = false;
      const H = zo(r, true);
      c !== "folded" && e !== nt.BLOCK_FOLDED && (H.onOverflow = () => {
        O = true;
      });
      const W = Wo(`${E}${I}${k}`, f, xl, H);
      if (!O) return `>${T}
${f}${W}`;
    }
    return n = n.replace(/\n+/g, `$&${f}`), `|${T}
${f}${E}${n}${k}`;
  }
  function xw(t, e, n, r) {
    const { type: i, value: a } = t, { actualString: c, implicitKey: u, indent: h, indentStep: f, inFlow: v } = e;
    if (u && a.includes(`
`) || v && /[[\]{},]/.test(a)) return Ti(a, e);
    if (/^[\n\t ,[\]{}#&*!|>'"%@`]|^[?-]$|^[?-][ \t]|[\n:][ \t]|[ \t]\n|[\n\t ]#|[\n\t :]$/.test(a)) return u || v || !a.includes(`
`) ? Ti(a, e) : co(t, e, n, r);
    if (!u && !v && i !== nt.PLAIN && a.includes(`
`)) return co(t, e, n, r);
    if (Ho(a)) {
      if (h === "") return e.forceBlockIndent = true, co(t, e, n, r);
      if (u && h === f) return Ti(a, e);
    }
    const y = a.replace(/\n+/g, `$&
${h}`);
    if (c) {
      const m = (b) => {
        var _a2;
        return b.default && b.tag !== "tag:yaml.org,2002:str" && ((_a2 = b.test) == null ? void 0 : _a2.test(y));
      }, { compat: k, tags: x } = e.doc.schema;
      if (x.some(m) || (k == null ? void 0 : k.some(m))) return Ti(a, e);
    }
    return u ? y : Wo(y, h, Zd, zo(e, false));
  }
  function Ql(t, e, n, r) {
    const { implicitKey: i, inFlow: a } = e, c = typeof t.value == "string" ? t : Object.assign({}, t, {
      value: String(t.value)
    });
    let { type: u } = t;
    u !== nt.QUOTE_DOUBLE && /[\x00-\x08\x0b-\x1f\x7f-\x9f\u{D800}-\u{DFFF}]/u.test(c.value) && (u = nt.QUOTE_DOUBLE);
    const h = (v) => {
      switch (v) {
        case nt.BLOCK_FOLDED:
        case nt.BLOCK_LITERAL:
          return i || a ? Ti(c.value, e) : co(c, e, n, r);
        case nt.QUOTE_DOUBLE:
          return fs(c.value, e);
        case nt.QUOTE_SINGLE:
          return Tl(c.value, e);
        case nt.PLAIN:
          return xw(c, e, n, r);
        default:
          return null;
      }
    };
    let f = h(u);
    if (f === null) {
      const { defaultKeyType: v, defaultStringType: y } = e.options, m = i && v || y;
      if (f = h(m), f === null) throw new Error(`Unsupported default string type ${m}`);
    }
    return f;
  }
  function Qd(t, e) {
    const n = Object.assign({
      blockQuote: true,
      commentString: _w,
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
  function Tw(t, e) {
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
  function Ew(t, e, { anchors: n, doc: r }) {
    if (!r.directives) return "";
    const i = [], a = (Ht(t) || sn(t)) && t.anchor;
    a && jd(a) && (n.add(a), i.push(`&${a}`));
    const c = t.tag ?? (e.default ? null : e.tag);
    return c && i.push(r.directives.tagString(c)), i.join(" ");
  }
  function Di(t, e, n, r) {
    var _a2;
    if (ln(t)) return t.toString(e, n, r);
    if (Wi(t)) {
      if (e.doc.directives) return t.toString(e);
      if ((_a2 = e.resolvedAliases) == null ? void 0 : _a2.has(t)) throw new TypeError("Cannot stringify circular structure without alias nodes");
      e.resolvedAliases ? e.resolvedAliases.add(t) : e.resolvedAliases = /* @__PURE__ */ new Set([
        t
      ]), t = t.resolve(e.doc);
    }
    let i;
    const a = an(t) ? t : e.doc.createNode(t, {
      onTagObj: (h) => i = h
    });
    i ?? (i = Tw(e.doc.schema.tags, a));
    const c = Ew(a, i, e);
    c.length > 0 && (e.indentAtStart = (e.indentAtStart ?? 0) + c.length + 1);
    const u = typeof i.stringify == "function" ? i.stringify(a, e, n, r) : Ht(a) ? Ql(a, e, n, r) : a.toString(e, n, r);
    return c ? Ht(a) || u[0] === "{" || u[0] === "[" ? `${c} ${u}` : `${c}
${e.indent}${u}` : u;
  }
  function Aw({ key: t, value: e }, n, r, i) {
    const { allNullValues: a, doc: c, indent: u, indentStep: h, options: { commentString: f, indentSeq: v, simpleKeys: y } } = n;
    let m = an(t) && t.comment || null;
    if (y) {
      if (m) throw new Error("With simple keys, key nodes cannot have comments");
      if (sn(t) || !an(t) && typeof t == "object") {
        const H = "With simple keys, collection cannot be used as a key value";
        throw new Error(H);
      }
    }
    let k = !y && (!t || m && e == null && !n.inFlow || sn(t) || (Ht(t) ? t.type === nt.BLOCK_FOLDED || t.type === nt.BLOCK_LITERAL : typeof t == "object"));
    n = Object.assign({}, n, {
      allNullValues: false,
      implicitKey: !k && (y || !a),
      indent: u + h
    });
    let x = false, b = false, A = Di(t, n, () => x = true, () => b = true);
    if (!k && !n.inFlow && A.length > 1024) {
      if (y) throw new Error("With simple keys, single line scalar must not span more than 1024 characters");
      k = true;
    }
    if (n.inFlow) {
      if (a || e == null) return x && r && r(), A === "" ? "?" : k ? `? ${A}` : A;
    } else if (a && !y || e == null && k) return A = `? ${A}`, m && !x ? A += ni(A, n.indent, f(m)) : b && i && i(), A;
    x && (m = null), k ? (m && (A += ni(A, n.indent, f(m))), A = `? ${A}
${u}:`) : (A = `${A}:`, m && (A += ni(A, n.indent, f(m))));
    let L, E, N;
    an(e) ? (L = !!e.spaceBefore, E = e.commentBefore, N = e.comment) : (L = false, E = null, N = null, e && typeof e == "object" && (e = c.createNode(e))), n.implicitKey = false, !k && !m && Ht(e) && (n.indentAtStart = A.length + 1), b = false, !v && h.length >= 2 && !n.inFlow && !k && Ms(e) && !e.flow && !e.tag && !e.anchor && (n.indent = n.indent.substring(2));
    let T = false;
    const I = Di(e, n, () => T = true, () => b = true);
    let O = " ";
    if (m || L || E) {
      if (O = L ? `
` : "", E) {
        const H = f(E);
        O += `
${_r(H, n.indent)}`;
      }
      I === "" && !n.inFlow ? O === `
` && N && (O = `

`) : O += `
${n.indent}`;
    } else if (!k && sn(e)) {
      const H = I[0], W = I.indexOf(`
`), he = W !== -1, ge = n.inFlow ?? e.flow ?? e.items.length === 0;
      if (he || !ge) {
        let ke = false;
        if (he && (H === "&" || H === "!")) {
          let ee = I.indexOf(" ");
          H === "&" && ee !== -1 && ee < W && I[ee + 1] === "!" && (ee = I.indexOf(" ", ee + 1)), (ee === -1 || W < ee) && (ke = true);
        }
        ke || (O = `
${n.indent}`);
      }
    } else (I === "" || I[0] === `
`) && (O = "");
    return A += O + I, n.inFlow ? T && r && r() : N && !T ? A += ni(A, n.indent, f(N)) : b && i && i(), A;
  }
  function ef(t, e) {
    (t === "debug" || t === "warn") && console.warn(e);
  }
  const Xs = "<<", Pr = {
    identify: (t) => t === Xs || typeof t == "symbol" && t.description === Xs,
    default: "key",
    tag: "tag:yaml.org,2002:merge",
    test: /^<<$/,
    resolve: () => Object.assign(new nt(Symbol(Xs)), {
      addToJSMap: tf
    }),
    stringify: () => Xs
  }, Pw = (t, e) => (Pr.identify(e) || Ht(e) && (!e.type || e.type === nt.PLAIN) && Pr.identify(e.value)) && (t == null ? void 0 : t.doc.schema.tags.some((n) => n.tag === Pr.tag && n.default));
  function tf(t, e, n) {
    const r = nf(t, n);
    if (Ms(r)) for (const i of r.items) Ia(t, e, i);
    else if (Array.isArray(r)) for (const i of r) Ia(t, e, i);
    else Ia(t, e, r);
  }
  function Ia(t, e, n) {
    const r = nf(t, n);
    if (!Ps(r)) throw new Error("Merge sources must be maps or map aliases");
    const i = r.toJSON(null, t, Map);
    for (const [a, c] of i) e instanceof Map ? e.has(a) || e.set(a, c) : e instanceof Set ? e.add(a) : Object.prototype.hasOwnProperty.call(e, a) || Object.defineProperty(e, a, {
      value: c,
      writable: true,
      enumerable: true,
      configurable: true
    });
    return e;
  }
  function nf(t, e) {
    return t && Wi(e) ? e.resolve(t.doc, t) : e;
  }
  function rf(t, e, { key: n, value: r }) {
    if (an(n) && n.addToJSMap) n.addToJSMap(t, e, r);
    else if (Pw(t, n)) tf(t, e, r);
    else {
      const i = Qn(n, "", t);
      if (e instanceof Map) e.set(i, Qn(r, i, t));
      else if (e instanceof Set) e.add(i);
      else {
        const a = Mw(n, i, t), c = Qn(r, a, t);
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
  function Mw(t, e, n) {
    if (e === null) return "";
    if (typeof e != "object") return String(e);
    if (an(t) && (n == null ? void 0 : n.doc)) {
      const r = Qd(n.doc, {});
      r.anchors = /* @__PURE__ */ new Set();
      for (const a of n.anchors.keys()) r.anchors.add(a.anchor);
      r.inFlow = true, r.inStringifyKey = true;
      const i = t.toString(r);
      if (!n.mapKeyWarned) {
        let a = JSON.stringify(i);
        a.length > 40 && (a = a.substring(0, 36) + '..."'), ef(n.doc.options.logLevel, `Keys with collection values will be stringified due to JS Object restrictions: ${a}. Set mapAsMap: true to use object keys.`), n.mapKeyWarned = true;
      }
      return i;
    }
    return JSON.stringify(e);
  }
  function ec(t, e, n) {
    const r = ws(t, void 0, n), i = ws(e, void 0, n);
    return new Ln(r, i);
  }
  class Ln {
    constructor(e, n = null) {
      Object.defineProperty(this, er, {
        value: Vd
      }), this.key = e, this.value = n;
    }
    clone(e) {
      let { key: n, value: r } = this;
      return an(n) && (n = n.clone(e)), an(r) && (r = r.clone(e)), new Ln(n, r);
    }
    toJSON(e, n) {
      const r = (n == null ? void 0 : n.mapAsMap) ? /* @__PURE__ */ new Map() : {};
      return rf(n, r, this);
    }
    toString(e, n, r) {
      return (e == null ? void 0 : e.doc) ? Aw(this, e, n, r) : JSON.stringify(this);
    }
  }
  function sf(t, e, n) {
    return (e.inFlow ?? t.flow ? Rw : Cw)(t, e, n);
  }
  function Cw({ comment: t, items: e }, n, { blockItemPrefix: r, flowChars: i, itemIndent: a, onChompKeep: c, onComment: u }) {
    const { indent: h, options: { commentString: f } } = n, v = Object.assign({}, n, {
      indent: a,
      type: null
    });
    let y = false;
    const m = [];
    for (let x = 0; x < e.length; ++x) {
      const b = e[x];
      let A = null;
      if (an(b)) !y && b.spaceBefore && m.push(""), Lo(n, m, b.commentBefore, y), b.comment && (A = b.comment);
      else if (ln(b)) {
        const E = an(b.key) ? b.key : null;
        E && (!y && E.spaceBefore && m.push(""), Lo(n, m, E.commentBefore, y));
      }
      y = false;
      let L = Di(b, v, () => A = null, () => y = true);
      A && (L += ni(L, a, f(A))), y && A && (y = false), m.push(r + L);
    }
    let k;
    if (m.length === 0) k = i.start + i.end;
    else {
      k = m[0];
      for (let x = 1; x < m.length; ++x) {
        const b = m[x];
        k += b ? `
${h}${b}` : `
`;
      }
    }
    return t ? (k += `
` + _r(f(t), h), u && u()) : y && c && c(), k;
  }
  function Rw({ items: t }, e, { flowChars: n, itemIndent: r }) {
    const { indent: i, indentStep: a, flowCollectionPadding: c, options: { commentString: u } } = e;
    r += a;
    const h = Object.assign({}, e, {
      indent: r,
      inFlow: true,
      type: null
    });
    let f = false, v = 0;
    const y = [];
    for (let x = 0; x < t.length; ++x) {
      const b = t[x];
      let A = null;
      if (an(b)) b.spaceBefore && y.push(""), Lo(e, y, b.commentBefore, false), b.comment && (A = b.comment);
      else if (ln(b)) {
        const E = an(b.key) ? b.key : null;
        E && (E.spaceBefore && y.push(""), Lo(e, y, E.commentBefore, false), E.comment && (f = true));
        const N = an(b.value) ? b.value : null;
        N ? (N.comment && (A = N.comment), N.commentBefore && (f = true)) : b.value == null && (E == null ? void 0 : E.comment) && (A = E.comment);
      }
      A && (f = true);
      let L = Di(b, h, () => A = null);
      f || (f = y.length > v || L.includes(`
`)), x < t.length - 1 ? L += "," : e.options.trailingComma && (e.options.lineWidth > 0 && (f || (f = y.reduce((E, N) => E + N.length + 2, 2) + (L.length + 2) > e.options.lineWidth)), f && (L += ",")), A && (L += ni(L, r, u(A))), y.push(L), v = y.length;
    }
    const { start: m, end: k } = n;
    if (y.length === 0) return m + k;
    if (!f) {
      const x = y.reduce((b, A) => b + A.length + 2, 2);
      f = e.options.lineWidth > 0 && x > e.options.lineWidth;
    }
    if (f) {
      let x = m;
      for (const b of y) x += b ? `
${a}${i}${b}` : `
`;
      return `${x}
${i}${k}`;
    } else return `${m}${c}${y.join(" ")}${c}${k}`;
  }
  function Lo({ indent: t, options: { commentString: e } }, n, r, i) {
    if (r && i && (r = r.replace(/^\n+/, "")), r) {
      const a = _r(e(r), t);
      n.push(a.trimStart());
    }
  }
  function ri(t, e) {
    const n = Ht(e) ? e.value : e;
    for (const r of t) if (ln(r) && (r.key === e || r.key === n || Ht(r.key) && r.key.value === n)) return r;
  }
  class Zn extends Jd {
    static get tagName() {
      return "tag:yaml.org,2002:map";
    }
    constructor(e) {
      super(Wr, e), this.items = [];
    }
    static from(e, n, r) {
      const { keepUndefined: i, replacer: a } = r, c = new this(e), u = (h, f) => {
        if (typeof a == "function") f = a.call(n, h, f);
        else if (Array.isArray(a) && !a.includes(h)) return;
        (f !== void 0 || i) && c.items.push(ec(h, f, r));
      };
      if (n instanceof Map) for (const [h, f] of n) u(h, f);
      else if (n && typeof n == "object") for (const h of Object.keys(n)) u(h, n[h]);
      return typeof e.sortMapEntries == "function" && c.items.sort(e.sortMapEntries), c;
    }
    add(e, n) {
      var _a2;
      let r;
      ln(e) ? r = e : !e || typeof e != "object" || !("key" in e) ? r = new Ln(e, e == null ? void 0 : e.value) : r = new Ln(e.key, e.value);
      const i = ri(this.items, r.key), a = (_a2 = this.schema) == null ? void 0 : _a2.sortMapEntries;
      if (i) {
        if (!n) throw new Error(`Key ${r.key} already set`);
        Ht(i.value) && Kd(r.value) ? i.value.value = r.value : i.value = r.value;
      } else if (a) {
        const c = this.items.findIndex((u) => a(r, u) < 0);
        c === -1 ? this.items.push(r) : this.items.splice(c, 0, r);
      } else this.items.push(r);
    }
    delete(e) {
      const n = ri(this.items, e);
      return n ? this.items.splice(this.items.indexOf(n), 1).length > 0 : false;
    }
    get(e, n) {
      var _a2;
      const i = (_a2 = ri(this.items, e)) == null ? void 0 : _a2.value;
      return (!n && Ht(i) ? i.value : i) ?? void 0;
    }
    has(e) {
      return !!ri(this.items, e);
    }
    set(e, n) {
      this.add(new Ln(e, n), true);
    }
    toJSON(e, n, r) {
      const i = r ? new r() : (n == null ? void 0 : n.mapAsMap) ? /* @__PURE__ */ new Map() : {};
      (n == null ? void 0 : n.onCreate) && n.onCreate(i);
      for (const a of this.items) rf(n, i, a);
      return i;
    }
    toString(e, n, r) {
      if (!e) return JSON.stringify(this);
      for (const i of this.items) if (!ln(i)) throw new Error(`Map items must all be pairs; found ${JSON.stringify(i)} instead`);
      return !e.allNullValues && this.hasAllNullValues(false) && (e = Object.assign({}, e, {
        allNullValues: true
      })), sf(this, e, {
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
  const Hi = {
    collection: "map",
    default: true,
    nodeClass: Zn,
    tag: "tag:yaml.org,2002:map",
    resolve(t, e) {
      return Ps(t) || e("Expected a mapping for this tag"), t;
    },
    createNode: (t, e, n) => Zn.from(t, e, n)
  };
  class ai extends Jd {
    static get tagName() {
      return "tag:yaml.org,2002:seq";
    }
    constructor(e) {
      super($i, e), this.items = [];
    }
    add(e) {
      this.items.push(e);
    }
    delete(e) {
      const n = Ks(e);
      return typeof n != "number" ? false : this.items.splice(n, 1).length > 0;
    }
    get(e, n) {
      const r = Ks(e);
      if (typeof r != "number") return;
      const i = this.items[r];
      return !n && Ht(i) ? i.value : i;
    }
    has(e) {
      const n = Ks(e);
      return typeof n == "number" && n < this.items.length;
    }
    set(e, n) {
      const r = Ks(e);
      if (typeof r != "number") throw new Error(`Expected a valid index, not ${e}.`);
      const i = this.items[r];
      Ht(i) && Kd(n) ? i.value = n : this.items[r] = n;
    }
    toJSON(e, n) {
      const r = [];
      (n == null ? void 0 : n.onCreate) && n.onCreate(r);
      let i = 0;
      for (const a of this.items) r.push(Qn(a, String(i++), n));
      return r;
    }
    toString(e, n, r) {
      return e ? sf(this, e, {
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
            const h = n instanceof Set ? u : String(c++);
            u = i.call(n, h, u);
          }
          a.items.push(ws(u, void 0, r));
        }
      }
      return a;
    }
  }
  function Ks(t) {
    let e = Ht(t) ? t.value : t;
    return e && typeof e == "string" && (e = Number(e)), typeof e == "number" && Number.isInteger(e) && e >= 0 ? e : null;
  }
  const qi = {
    collection: "seq",
    default: true,
    nodeClass: ai,
    tag: "tag:yaml.org,2002:seq",
    resolve(t, e) {
      return Ms(t) || e("Expected a sequence for this tag"), t;
    },
    createNode: (t, e, n) => ai.from(t, e, n)
  }, qo = {
    identify: (t) => typeof t == "string",
    default: true,
    tag: "tag:yaml.org,2002:str",
    resolve: (t) => t,
    stringify(t, e, n, r) {
      return e = Object.assign({
        actualString: true
      }, e), Ql(t, e, n, r);
    }
  }, Vo = {
    identify: (t) => t == null,
    createNode: () => new nt(null),
    default: true,
    tag: "tag:yaml.org,2002:null",
    test: /^(?:~|[Nn]ull|NULL)?$/,
    resolve: () => new nt(null),
    stringify: ({ source: t }, e) => typeof t == "string" && Vo.test.test(t) ? t : e.options.nullStr
  }, tc = {
    identify: (t) => typeof t == "boolean",
    default: true,
    tag: "tag:yaml.org,2002:bool",
    test: /^(?:[Tt]rue|TRUE|[Ff]alse|FALSE)$/,
    resolve: (t) => new nt(t[0] === "t" || t[0] === "T"),
    stringify({ source: t, value: e }, n) {
      if (t && tc.test.test(t)) {
        const r = t[0] === "t" || t[0] === "T";
        if (e === r) return t;
      }
      return e ? n.options.trueStr : n.options.falseStr;
    }
  };
  function cr({ format: t, minFractionDigits: e, tag: n, value: r }) {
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
  const of = {
    identify: (t) => typeof t == "number",
    default: true,
    tag: "tag:yaml.org,2002:float",
    test: /^(?:[-+]?\.(?:inf|Inf|INF)|\.nan|\.NaN|\.NAN)$/,
    resolve: (t) => t.slice(-3).toLowerCase() === "nan" ? NaN : t[0] === "-" ? Number.NEGATIVE_INFINITY : Number.POSITIVE_INFINITY,
    stringify: cr
  }, af = {
    identify: (t) => typeof t == "number",
    default: true,
    tag: "tag:yaml.org,2002:float",
    format: "EXP",
    test: /^[-+]?(?:\.[0-9]+|[0-9]+(?:\.[0-9]*)?)[eE][-+]?[0-9]+$/,
    resolve: (t) => parseFloat(t),
    stringify(t) {
      const e = Number(t.value);
      return isFinite(e) ? e.toExponential() : cr(t);
    }
  }, lf = {
    identify: (t) => typeof t == "number",
    default: true,
    tag: "tag:yaml.org,2002:float",
    test: /^[-+]?(?:\.[0-9]+|[0-9]+\.[0-9]*)$/,
    resolve(t) {
      const e = new nt(parseFloat(t)), n = t.indexOf(".");
      return n !== -1 && t[t.length - 1] === "0" && (e.minFractionDigits = t.length - n - 1), e;
    },
    stringify: cr
  }, Yo = (t) => typeof t == "bigint" || Number.isInteger(t), nc = (t, e, n, { intAsBigInt: r }) => r ? BigInt(t) : parseInt(t.substring(e), n);
  function cf(t, e, n) {
    const { value: r } = t;
    return Yo(r) && r >= 0 ? n + r.toString(e) : cr(t);
  }
  const uf = {
    identify: (t) => Yo(t) && t >= 0,
    default: true,
    tag: "tag:yaml.org,2002:int",
    format: "OCT",
    test: /^0o[0-7]+$/,
    resolve: (t, e, n) => nc(t, 2, 8, n),
    stringify: (t) => cf(t, 8, "0o")
  }, df = {
    identify: Yo,
    default: true,
    tag: "tag:yaml.org,2002:int",
    test: /^[-+]?[0-9]+$/,
    resolve: (t, e, n) => nc(t, 0, 10, n),
    stringify: cr
  }, ff = {
    identify: (t) => Yo(t) && t >= 0,
    default: true,
    tag: "tag:yaml.org,2002:int",
    format: "HEX",
    test: /^0x[0-9a-fA-F]+$/,
    resolve: (t, e, n) => nc(t, 2, 16, n),
    stringify: (t) => cf(t, 16, "0x")
  }, Iw = [
    Hi,
    qi,
    qo,
    Vo,
    tc,
    uf,
    df,
    ff,
    of,
    af,
    lf
  ];
  function bu(t) {
    return typeof t == "bigint" || Number.isInteger(t);
  }
  const Js = ({ value: t }) => JSON.stringify(t), Lw = [
    {
      identify: (t) => typeof t == "string",
      default: true,
      tag: "tag:yaml.org,2002:str",
      resolve: (t) => t,
      stringify: Js
    },
    {
      identify: (t) => t == null,
      createNode: () => new nt(null),
      default: true,
      tag: "tag:yaml.org,2002:null",
      test: /^null$/,
      resolve: () => null,
      stringify: Js
    },
    {
      identify: (t) => typeof t == "boolean",
      default: true,
      tag: "tag:yaml.org,2002:bool",
      test: /^true$|^false$/,
      resolve: (t) => t === "true",
      stringify: Js
    },
    {
      identify: bu,
      default: true,
      tag: "tag:yaml.org,2002:int",
      test: /^-?(?:0|[1-9][0-9]*)$/,
      resolve: (t, e, { intAsBigInt: n }) => n ? BigInt(t) : parseInt(t, 10),
      stringify: ({ value: t }) => bu(t) ? t.toString() : JSON.stringify(t)
    },
    {
      identify: (t) => typeof t == "number",
      default: true,
      tag: "tag:yaml.org,2002:float",
      test: /^-?(?:0|[1-9][0-9]*)(?:\.[0-9]*)?(?:[eE][-+]?[0-9]+)?$/,
      resolve: (t) => parseFloat(t),
      stringify: Js
    }
  ], Ow = {
    default: true,
    tag: "",
    test: /^/,
    resolve(t, e) {
      return e(`Unresolved plain scalar ${JSON.stringify(t)}`), t;
    }
  }, Fw = [
    Hi,
    qi
  ].concat(Lw, Ow), rc = {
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
        let h = "";
        for (let f = 0; f < c.length; ++f) h += String.fromCharCode(c[f]);
        u = btoa(h);
      } else throw new Error("This environment does not support writing binary tags; either Buffer or btoa is required");
      if (e ?? (e = nt.BLOCK_LITERAL), e !== nt.QUOTE_DOUBLE) {
        const h = Math.max(r.options.lineWidth - r.indent.length, r.options.minContentWidth), f = Math.ceil(u.length / h), v = new Array(f);
        for (let y = 0, m = 0; y < f; ++y, m += h) v[y] = u.substr(m, h);
        u = v.join(e === nt.BLOCK_LITERAL ? `
` : " ");
      }
      return Ql({
        comment: t,
        type: e,
        value: u
      }, r, i, a);
    }
  };
  function hf(t, e) {
    if (Ms(t)) for (let n = 0; n < t.items.length; ++n) {
      let r = t.items[n];
      if (!ln(r)) {
        if (Ps(r)) {
          r.items.length > 1 && e("Each pair must have its own sequence indicator");
          const i = r.items[0] || new Ln(new nt(null));
          if (r.commentBefore && (i.key.commentBefore = i.key.commentBefore ? `${r.commentBefore}
${i.key.commentBefore}` : r.commentBefore), r.comment) {
            const a = i.value ?? i.key;
            a.comment = a.comment ? `${r.comment}
${a.comment}` : r.comment;
          }
          r = i;
        }
        t.items[n] = ln(r) ? r : new Ln(r);
      }
    }
    else e("Expected a sequence for this tag");
    return t;
  }
  function pf(t, e, n) {
    const { replacer: r } = n, i = new ai(t);
    i.tag = "tag:yaml.org,2002:pairs";
    let a = 0;
    if (e && Symbol.iterator in Object(e)) for (let c of e) {
      typeof r == "function" && (c = r.call(e, String(a++), c));
      let u, h;
      if (Array.isArray(c)) if (c.length === 2) u = c[0], h = c[1];
      else throw new TypeError(`Expected [key, value] tuple: ${c}`);
      else if (c && c instanceof Object) {
        const f = Object.keys(c);
        if (f.length === 1) u = f[0], h = c[u];
        else throw new TypeError(`Expected tuple with one key, not ${f.length} keys`);
      } else u = c;
      i.items.push(ec(u, h, n));
    }
    return i;
  }
  const ic = {
    collection: "seq",
    default: false,
    tag: "tag:yaml.org,2002:pairs",
    resolve: hf,
    createNode: pf
  };
  class Ci extends ai {
    constructor() {
      super(), this.add = Zn.prototype.add.bind(this), this.delete = Zn.prototype.delete.bind(this), this.get = Zn.prototype.get.bind(this), this.has = Zn.prototype.has.bind(this), this.set = Zn.prototype.set.bind(this), this.tag = Ci.tag;
    }
    toJSON(e, n) {
      if (!n) return super.toJSON(e);
      const r = /* @__PURE__ */ new Map();
      (n == null ? void 0 : n.onCreate) && n.onCreate(r);
      for (const i of this.items) {
        let a, c;
        if (ln(i) ? (a = Qn(i.key, "", n), c = Qn(i.value, a, n)) : a = Qn(i, "", n), r.has(a)) throw new Error("Ordered maps must not include duplicate keys");
        r.set(a, c);
      }
      return r;
    }
    static from(e, n, r) {
      const i = pf(e, n, r), a = new this();
      return a.items = i.items, a;
    }
  }
  Ci.tag = "tag:yaml.org,2002:omap";
  const sc = {
    collection: "seq",
    identify: (t) => t instanceof Map,
    nodeClass: Ci,
    default: false,
    tag: "tag:yaml.org,2002:omap",
    resolve(t, e) {
      const n = hf(t, e), r = [];
      for (const { key: i } of n.items) Ht(i) && (r.includes(i.value) ? e(`Ordered maps must not include duplicate keys: ${i.value}`) : r.push(i.value));
      return Object.assign(new Ci(), n);
    },
    createNode: (t, e, n) => Ci.from(t, e, n)
  };
  function mf({ value: t, source: e }, n) {
    return e && (t ? gf : vf).test.test(e) ? e : t ? n.options.trueStr : n.options.falseStr;
  }
  const gf = {
    identify: (t) => t === true,
    default: true,
    tag: "tag:yaml.org,2002:bool",
    test: /^(?:Y|y|[Yy]es|YES|[Tt]rue|TRUE|[Oo]n|ON)$/,
    resolve: () => new nt(true),
    stringify: mf
  }, vf = {
    identify: (t) => t === false,
    default: true,
    tag: "tag:yaml.org,2002:bool",
    test: /^(?:N|n|[Nn]o|NO|[Ff]alse|FALSE|[Oo]ff|OFF)$/,
    resolve: () => new nt(false),
    stringify: mf
  }, Dw = {
    identify: (t) => typeof t == "number",
    default: true,
    tag: "tag:yaml.org,2002:float",
    test: /^(?:[-+]?\.(?:inf|Inf|INF)|\.nan|\.NaN|\.NAN)$/,
    resolve: (t) => t.slice(-3).toLowerCase() === "nan" ? NaN : t[0] === "-" ? Number.NEGATIVE_INFINITY : Number.POSITIVE_INFINITY,
    stringify: cr
  }, Nw = {
    identify: (t) => typeof t == "number",
    default: true,
    tag: "tag:yaml.org,2002:float",
    format: "EXP",
    test: /^[-+]?(?:[0-9][0-9_]*)?(?:\.[0-9_]*)?[eE][-+]?[0-9]+$/,
    resolve: (t) => parseFloat(t.replace(/_/g, "")),
    stringify(t) {
      const e = Number(t.value);
      return isFinite(e) ? e.toExponential() : cr(t);
    }
  }, Uw = {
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
    stringify: cr
  }, Cs = (t) => typeof t == "bigint" || Number.isInteger(t);
  function jo(t, e, n, { intAsBigInt: r }) {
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
  function oc(t, e, n) {
    const { value: r } = t;
    if (Cs(r)) {
      const i = r.toString(e);
      return r < 0 ? "-" + n + i.substr(1) : n + i;
    }
    return cr(t);
  }
  const Bw = {
    identify: Cs,
    default: true,
    tag: "tag:yaml.org,2002:int",
    format: "BIN",
    test: /^[-+]?0b[0-1_]+$/,
    resolve: (t, e, n) => jo(t, 2, 2, n),
    stringify: (t) => oc(t, 2, "0b")
  }, $w = {
    identify: Cs,
    default: true,
    tag: "tag:yaml.org,2002:int",
    format: "OCT",
    test: /^[-+]?0[0-7_]+$/,
    resolve: (t, e, n) => jo(t, 1, 8, n),
    stringify: (t) => oc(t, 8, "0")
  }, Ww = {
    identify: Cs,
    default: true,
    tag: "tag:yaml.org,2002:int",
    test: /^[-+]?[0-9][0-9_]*$/,
    resolve: (t, e, n) => jo(t, 0, 10, n),
    stringify: cr
  }, zw = {
    identify: Cs,
    default: true,
    tag: "tag:yaml.org,2002:int",
    format: "HEX",
    test: /^[-+]?0x[0-9a-fA-F_]+$/,
    resolve: (t, e, n) => jo(t, 2, 16, n),
    stringify: (t) => oc(t, 16, "0x")
  };
  class Ri extends Zn {
    constructor(e) {
      super(e), this.tag = Ri.tag;
    }
    add(e) {
      let n;
      ln(e) ? n = e : e && typeof e == "object" && "key" in e && "value" in e && e.value === null ? n = new Ln(e.key, null) : n = new Ln(e, null), ri(this.items, n.key) || this.items.push(n);
    }
    get(e, n) {
      const r = ri(this.items, e);
      return !n && ln(r) ? Ht(r.key) ? r.key.value : r.key : r;
    }
    set(e, n) {
      if (typeof n != "boolean") throw new Error(`Expected boolean value for set(key, value) in a YAML set, not ${typeof n}`);
      const r = ri(this.items, e);
      r && !n ? this.items.splice(this.items.indexOf(r), 1) : !r && n && this.items.push(new Ln(e));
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
      if (n && Symbol.iterator in Object(n)) for (let c of n) typeof i == "function" && (c = i.call(n, c, c)), a.items.push(ec(c, null, r));
      return a;
    }
  }
  Ri.tag = "tag:yaml.org,2002:set";
  const ac = {
    collection: "map",
    identify: (t) => t instanceof Set,
    nodeClass: Ri,
    default: false,
    tag: "tag:yaml.org,2002:set",
    createNode: (t, e, n) => Ri.from(t, e, n),
    resolve(t, e) {
      if (Ps(t)) {
        if (t.hasAllNullValues(true)) return Object.assign(new Ri(), t);
        e("Set items must all have null values");
      } else e("Expected a mapping for this tag");
      return t;
    }
  };
  function lc(t, e) {
    const n = t[0], r = n === "-" || n === "+" ? t.substring(1) : t, i = (c) => e ? BigInt(c) : Number(c), a = r.replace(/_/g, "").split(":").reduce((c, u) => c * i(60) + i(u), i(0));
    return n === "-" ? i(-1) * a : a;
  }
  function yf(t) {
    let { value: e } = t, n = (c) => c;
    if (typeof e == "bigint") n = (c) => BigInt(c);
    else if (isNaN(e) || !isFinite(e)) return cr(t);
    let r = "";
    e < 0 && (r = "-", e *= n(-1));
    const i = n(60), a = [
      e % i
    ];
    return e < 60 ? a.unshift(0) : (e = (e - a[0]) / i, a.unshift(e % i), e >= 60 && (e = (e - a[0]) / i, a.unshift(e))), r + a.map((c) => String(c).padStart(2, "0")).join(":").replace(/000000\d*$/, "");
  }
  const bf = {
    identify: (t) => typeof t == "bigint" || Number.isInteger(t),
    default: true,
    tag: "tag:yaml.org,2002:int",
    format: "TIME",
    test: /^[-+]?[0-9][0-9_]*(?::[0-5]?[0-9])+$/,
    resolve: (t, e, { intAsBigInt: n }) => lc(t, n),
    stringify: yf
  }, wf = {
    identify: (t) => typeof t == "number",
    default: true,
    tag: "tag:yaml.org,2002:float",
    format: "TIME",
    test: /^[-+]?[0-9][0-9_]*(?::[0-5]?[0-9])+\.[0-9_]*$/,
    resolve: (t) => lc(t, false),
    stringify: yf
  }, Go = {
    identify: (t) => t instanceof Date,
    default: true,
    tag: "tag:yaml.org,2002:timestamp",
    test: RegExp("^([0-9]{4})-([0-9]{1,2})-([0-9]{1,2})(?:(?:t|T|[ \\t]+)([0-9]{1,2}):([0-9]{1,2}):([0-9]{1,2}(\\.[0-9]+)?)(?:[ \\t]*(Z|[-+][012]?[0-9](?::[0-9]{2})?))?)?$"),
    resolve(t) {
      const e = t.match(Go.test);
      if (!e) throw new Error("!!timestamp expects a date, starting with yyyy-mm-dd");
      const [, n, r, i, a, c, u] = e.map(Number), h = e[7] ? Number((e[7] + "00").substr(1, 3)) : 0;
      let f = Date.UTC(n, r - 1, i, a || 0, c || 0, u || 0, h);
      const v = e[8];
      if (v && v !== "Z") {
        let y = lc(v, false);
        Math.abs(y) < 30 && (y *= 60), f -= 6e4 * y;
      }
      return new Date(f);
    },
    stringify: ({ value: t }) => (t == null ? void 0 : t.toISOString().replace(/(T00:00:00)?\.000Z$/, "")) ?? ""
  }, wu = [
    Hi,
    qi,
    qo,
    Vo,
    gf,
    vf,
    Bw,
    $w,
    Ww,
    zw,
    Dw,
    Nw,
    Uw,
    rc,
    Pr,
    sc,
    ic,
    ac,
    bf,
    wf,
    Go
  ], ku = /* @__PURE__ */ new Map([
    [
      "core",
      Iw
    ],
    [
      "failsafe",
      [
        Hi,
        qi,
        qo
      ]
    ],
    [
      "json",
      Fw
    ],
    [
      "yaml11",
      wu
    ],
    [
      "yaml-1.1",
      wu
    ]
  ]), _u = {
    binary: rc,
    bool: tc,
    float: lf,
    floatExp: af,
    floatNaN: of,
    floatTime: wf,
    int: df,
    intHex: ff,
    intOct: uf,
    intTime: bf,
    map: Hi,
    merge: Pr,
    null: Vo,
    omap: sc,
    pairs: ic,
    seq: qi,
    set: ac,
    timestamp: Go
  }, Hw = {
    "tag:yaml.org,2002:binary": rc,
    "tag:yaml.org,2002:merge": Pr,
    "tag:yaml.org,2002:omap": sc,
    "tag:yaml.org,2002:pairs": ic,
    "tag:yaml.org,2002:set": ac,
    "tag:yaml.org,2002:timestamp": Go
  };
  function La(t, e, n) {
    const r = ku.get(e);
    if (r && !t) return n && !r.includes(Pr) ? r.concat(Pr) : r.slice();
    let i = r;
    if (!i) if (Array.isArray(t)) i = [];
    else {
      const a = Array.from(ku.keys()).filter((c) => c !== "yaml11").map((c) => JSON.stringify(c)).join(", ");
      throw new Error(`Unknown schema "${e}"; use one of ${a} or define customTags array`);
    }
    if (Array.isArray(t)) for (const a of t) i = i.concat(a);
    else typeof t == "function" && (i = t(i.slice()));
    return n && (i = i.concat(Pr)), i.reduce((a, c) => {
      const u = typeof c == "string" ? _u[c] : c;
      if (!u) {
        const h = JSON.stringify(c), f = Object.keys(_u).map((v) => JSON.stringify(v)).join(", ");
        throw new Error(`Unknown custom tag ${h}; use one of ${f}`);
      }
      return a.includes(u) || a.push(u), a;
    }, []);
  }
  const qw = (t, e) => t.key < e.key ? -1 : t.key > e.key ? 1 : 0;
  class cc {
    constructor({ compat: e, customTags: n, merge: r, resolveKnownTags: i, schema: a, sortMapEntries: c, toStringDefaults: u }) {
      this.compat = Array.isArray(e) ? La(e, "compat") : e ? La(null, e) : null, this.name = typeof a == "string" && a || "core", this.knownTags = i ? Hw : {}, this.tags = La(n, this.name, r), this.toStringOptions = u ?? null, Object.defineProperty(this, Wr, {
        value: Hi
      }), Object.defineProperty(this, vr, {
        value: qo
      }), Object.defineProperty(this, $i, {
        value: qi
      }), this.sortMapEntries = typeof c == "function" ? c : c === true ? qw : null;
    }
    clone() {
      const e = Object.create(cc.prototype, Object.getOwnPropertyDescriptors(this));
      return e.tags = this.tags.slice(), e;
    }
  }
  function Vw(t, e) {
    var _a2;
    const n = [];
    let r = e.directives === true;
    if (e.directives !== false && t.directives) {
      const h = t.directives.toString(t);
      h ? (n.push(h), r = true) : t.directives.docStart && (r = true);
    }
    r && n.push("---");
    const i = Qd(t, e), { commentString: a } = i.options;
    if (t.commentBefore) {
      n.length !== 1 && n.unshift("");
      const h = a(t.commentBefore);
      n.unshift(_r(h, ""));
    }
    let c = false, u = null;
    if (t.contents) {
      if (an(t.contents)) {
        if (t.contents.spaceBefore && r && n.push(""), t.contents.commentBefore) {
          const v = a(t.contents.commentBefore);
          n.push(_r(v, ""));
        }
        i.forceBlockIndent = !!t.comment, u = t.contents.comment;
      }
      const h = u ? void 0 : () => c = true;
      let f = Di(t.contents, i, () => u = null, h);
      u && (f += ni(f, "", a(u))), (f[0] === "|" || f[0] === ">") && n[n.length - 1] === "---" ? n[n.length - 1] = `--- ${f}` : n.push(f);
    } else n.push(Di(t.contents, i));
    if ((_a2 = t.directives) == null ? void 0 : _a2.docEnd) if (t.comment) {
      const h = a(t.comment);
      h.includes(`
`) ? (n.push("..."), n.push(_r(h, ""))) : n.push(`... ${h}`);
    } else n.push("...");
    else {
      let h = t.comment;
      h && c && (h = h.replace(/^\n+/, "")), h && ((!c || u) && n[n.length - 1] !== "" && n.push(""), n.push(_r(a(h), "")));
    }
    return n.join(`
`) + `
`;
  }
  class Rs {
    constructor(e, n, r) {
      this.commentBefore = null, this.comment = null, this.errors = [], this.warnings = [], Object.defineProperty(this, er, {
        value: Sl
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
      (r == null ? void 0 : r._directives) ? (this.directives = r._directives.atDocument(), this.directives.yaml.explicit && (c = this.directives.yaml.version)) : this.directives = new In({
        version: c
      }), this.setSchema(c, r), this.contents = e === void 0 ? null : this.createNode(e, i, r);
    }
    clone() {
      const e = Object.create(Rs.prototype, {
        [er]: {
          value: Sl
        }
      });
      return e.commentBefore = this.commentBefore, e.comment = this.comment, e.errors = this.errors.slice(), e.warnings = this.warnings.slice(), e.options = Object.assign({}, this.options), this.directives && (e.directives = this.directives.clone()), e.schema = this.schema.clone(), e.contents = an(this.contents) ? this.contents.clone(e.schema) : this.contents, this.range && (e.range = this.range.slice()), e;
    }
    add(e) {
      vi(this.contents) && this.contents.add(e);
    }
    addIn(e, n) {
      vi(this.contents) && this.contents.addIn(e, n);
    }
    createAlias(e, n) {
      if (!e.anchor) {
        const r = Gd(this);
        e.anchor = !n || r.has(n) ? Xd(n || "a", r) : n;
      }
      return new Zl(e.anchor);
    }
    createNode(e, n, r) {
      let i;
      if (typeof n == "function") e = n.call({
        "": e
      }, "", e), i = n;
      else if (Array.isArray(n)) {
        const A = (E) => typeof E == "number" || E instanceof String || E instanceof Number, L = n.filter(A).map(String);
        L.length > 0 && (n = n.concat(L)), i = n;
      } else r === void 0 && n && (r = n, n = void 0);
      const { aliasDuplicateObjects: a, anchorPrefix: c, flow: u, keepUndefined: h, onTagObj: f, tag: v } = r ?? {}, { onAnchor: y, setAnchors: m, sourceObjects: k } = bw(this, c || "a"), x = {
        aliasDuplicateObjects: a ?? true,
        keepUndefined: h ?? false,
        onAnchor: y,
        onTagObj: f,
        replacer: i,
        schema: this.schema,
        sourceObjects: k
      }, b = ws(e, v, x);
      return u && sn(b) && (b.flow = true), m(), b;
    }
    createPair(e, n, r = {}) {
      const i = this.createNode(e, null, r), a = this.createNode(n, null, r);
      return new Ln(i, a);
    }
    delete(e) {
      return vi(this.contents) ? this.contents.delete(e) : false;
    }
    deleteIn(e) {
      return ns(e) ? this.contents == null ? false : (this.contents = null, true) : vi(this.contents) ? this.contents.deleteIn(e) : false;
    }
    get(e, n) {
      return sn(this.contents) ? this.contents.get(e, n) : void 0;
    }
    getIn(e, n) {
      return ns(e) ? !n && Ht(this.contents) ? this.contents.value : this.contents : sn(this.contents) ? this.contents.getIn(e, n) : void 0;
    }
    has(e) {
      return sn(this.contents) ? this.contents.has(e) : false;
    }
    hasIn(e) {
      return ns(e) ? this.contents !== void 0 : sn(this.contents) ? this.contents.hasIn(e) : false;
    }
    set(e, n) {
      this.contents == null ? this.contents = Io(this.schema, [
        e
      ], n) : vi(this.contents) && this.contents.set(e, n);
    }
    setIn(e, n) {
      ns(e) ? this.contents = n : this.contents == null ? this.contents = Io(this.schema, Array.from(e), n) : vi(this.contents) && this.contents.setIn(e, n);
    }
    setSchema(e, n = {}) {
      typeof e == "number" && (e = String(e));
      let r;
      switch (e) {
        case "1.1":
          this.directives ? this.directives.yaml.version = "1.1" : this.directives = new In({
            version: "1.1"
          }), r = {
            resolveKnownTags: false,
            schema: "yaml-1.1"
          };
          break;
        case "1.2":
        case "next":
          this.directives ? this.directives.yaml.version = e : this.directives = new In({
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
      else if (r) this.schema = new cc(Object.assign(r, n));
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
      }, h = Qn(this.contents, n ?? "", u);
      if (typeof a == "function") for (const { count: f, res: v } of u.anchors.values()) a(v, f);
      return typeof c == "function" ? xi(c, {
        "": h
      }, "", h) : h;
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
      return Vw(this, e);
    }
  }
  function vi(t) {
    if (sn(t)) return true;
    throw new Error("Expected a YAML collection as document contents");
  }
  class kf extends Error {
    constructor(e, n, r, i) {
      super(), this.name = e, this.code = r, this.message = i, this.pos = n;
    }
  }
  class rs extends kf {
    constructor(e, n, r) {
      super("YAMLParseError", e, n, r);
    }
  }
  class Yw extends kf {
    constructor(e, n, r) {
      super("YAMLWarning", e, n, r);
    }
  }
  const Su = (t, e) => (n) => {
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
      const h = n.linePos[1];
      (h == null ? void 0 : h.line) === r && h.col > i && (u = Math.max(1, Math.min(h.col - i, 80 - a)));
      const f = " ".repeat(a) + "^".repeat(u);
      n.message += `:

${c}
${f}
`;
    }
  };
  function Ni(t, { flow: e, indicator: n, next: r, offset: i, onError: a, parentIndent: c, startOnNewline: u }) {
    let h = false, f = u, v = u, y = "", m = "", k = false, x = false, b = null, A = null, L = null, E = null, N = null, T = null, I = null;
    for (const W of t) switch (x && (W.type !== "space" && W.type !== "newline" && W.type !== "comma" && a(W.offset, "MISSING_CHAR", "Tags and anchors must be separated from the next token by white space"), x = false), b && (f && W.type !== "comment" && W.type !== "newline" && a(b, "TAB_AS_INDENT", "Tabs are not allowed as indentation"), b = null), W.type) {
      case "space":
        !e && (n !== "doc-start" || (r == null ? void 0 : r.type) !== "flow-collection") && W.source.includes("	") && (b = W), v = true;
        break;
      case "comment": {
        v || a(W, "MISSING_CHAR", "Comments must be separated from other tokens by white space characters");
        const he = W.source.substring(1) || " ";
        y ? y += m + he : y = he, m = "", f = false;
        break;
      }
      case "newline":
        f ? y ? y += W.source : (!T || n !== "seq-item-ind") && (h = true) : m += W.source, f = true, k = true, (A || L) && (E = W), v = true;
        break;
      case "anchor":
        A && a(W, "MULTIPLE_ANCHORS", "A node can have at most one anchor"), W.source.endsWith(":") && a(W.offset + W.source.length - 1, "BAD_ALIAS", "Anchor ending in : is ambiguous", true), A = W, I ?? (I = W.offset), f = false, v = false, x = true;
        break;
      case "tag": {
        L && a(W, "MULTIPLE_TAGS", "A node can have at most one tag"), L = W, I ?? (I = W.offset), f = false, v = false, x = true;
        break;
      }
      case n:
        (A || L) && a(W, "BAD_PROP_ORDER", `Anchors and tags must be after the ${W.source} indicator`), T && a(W, "UNEXPECTED_TOKEN", `Unexpected ${W.source} in ${e ?? "collection"}`), T = W, f = n === "seq-item-ind" || n === "explicit-key-ind", v = false;
        break;
      case "comma":
        if (e) {
          N && a(W, "UNEXPECTED_TOKEN", `Unexpected , in ${e}`), N = W, f = false, v = false;
          break;
        }
      default:
        a(W, "UNEXPECTED_TOKEN", `Unexpected ${W.type} token`), f = false, v = false;
    }
    const O = t[t.length - 1], H = O ? O.offset + O.source.length : i;
    return x && r && r.type !== "space" && r.type !== "newline" && r.type !== "comma" && (r.type !== "scalar" || r.source !== "") && a(r.offset, "MISSING_CHAR", "Tags and anchors must be separated from the next token by white space"), b && (f && b.indent <= c || (r == null ? void 0 : r.type) === "block-map" || (r == null ? void 0 : r.type) === "block-seq") && a(b, "TAB_AS_INDENT", "Tabs are not allowed as indentation"), {
      comma: N,
      found: T,
      spaceBefore: h,
      comment: y,
      hasNewline: k,
      anchor: A,
      tag: L,
      newlineAfterProp: E,
      end: H,
      start: I ?? H
    };
  }
  function ks(t) {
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
          if (ks(e.key) || ks(e.value)) return true;
        }
        return false;
      default:
        return true;
    }
  }
  function Al(t, e, n) {
    if ((e == null ? void 0 : e.type) === "flow-collection") {
      const r = e.end[0];
      r.indent === t && (r.source === "]" || r.source === "}") && ks(e) && n(r, "BAD_INDENT", "Flow end indicator should be more indented than parent", true);
    }
  }
  function _f(t, e, n) {
    const { uniqueKeys: r } = t.options;
    if (r === false) return false;
    const i = typeof r == "function" ? r : (a, c) => a === c || Ht(a) && Ht(c) && a.value === c.value;
    return e.some((a) => i(a.key, n));
  }
  const xu = "All mapping items must start at the same column";
  function jw({ composeNode: t, composeEmptyNode: e }, n, r, i, a) {
    var _a2;
    const c = (a == null ? void 0 : a.nodeClass) ?? Zn, u = new c(n.schema);
    n.atRoot && (n.atRoot = false);
    let h = r.offset, f = null;
    for (const v of r.items) {
      const { start: y, key: m, sep: k, value: x } = v, b = Ni(y, {
        indicator: "explicit-key-ind",
        next: m ?? (k == null ? void 0 : k[0]),
        offset: h,
        onError: i,
        parentIndent: r.indent,
        startOnNewline: true
      }), A = !b.found;
      if (A) {
        if (m && (m.type === "block-seq" ? i(h, "BLOCK_AS_IMPLICIT_KEY", "A block sequence may not be used as an implicit map key") : "indent" in m && m.indent !== r.indent && i(h, "BAD_INDENT", xu)), !b.anchor && !b.tag && !k) {
          f = b.end, b.comment && (u.comment ? u.comment += `
` + b.comment : u.comment = b.comment);
          continue;
        }
        (b.newlineAfterProp || ks(m)) && i(m ?? y[y.length - 1], "MULTILINE_IMPLICIT_KEY", "Implicit keys need to be on a single line");
      } else ((_a2 = b.found) == null ? void 0 : _a2.indent) !== r.indent && i(h, "BAD_INDENT", xu);
      n.atKey = true;
      const L = b.end, E = m ? t(n, m, b, i) : e(n, L, y, null, b, i);
      n.schema.compat && Al(r.indent, m, i), n.atKey = false, _f(n, u.items, E) && i(L, "DUPLICATE_KEY", "Map keys must be unique");
      const N = Ni(k ?? [], {
        indicator: "map-value-ind",
        next: x,
        offset: E.range[2],
        onError: i,
        parentIndent: r.indent,
        startOnNewline: !m || m.type === "block-scalar"
      });
      if (h = N.end, N.found) {
        A && ((x == null ? void 0 : x.type) === "block-map" && !N.hasNewline && i(h, "BLOCK_AS_IMPLICIT_KEY", "Nested mappings are not allowed in compact mappings"), n.options.strict && b.start < N.found.offset - 1024 && i(E.range, "KEY_OVER_1024_CHARS", "The : indicator must be at most 1024 chars after the start of an implicit block mapping key"));
        const T = x ? t(n, x, N, i) : e(n, h, k, null, N, i);
        n.schema.compat && Al(r.indent, x, i), h = T.range[2];
        const I = new Ln(E, T);
        n.options.keepSourceTokens && (I.srcToken = v), u.items.push(I);
      } else {
        A && i(E.range, "MISSING_CHAR", "Implicit map keys need to be followed by map values"), N.comment && (E.comment ? E.comment += `
` + N.comment : E.comment = N.comment);
        const T = new Ln(E);
        n.options.keepSourceTokens && (T.srcToken = v), u.items.push(T);
      }
    }
    return f && f < h && i(f, "IMPOSSIBLE", "Map comment with trailing content"), u.range = [
      r.offset,
      h,
      f ?? h
    ], u;
  }
  function Gw({ composeNode: t, composeEmptyNode: e }, n, r, i, a) {
    const c = (a == null ? void 0 : a.nodeClass) ?? ai, u = new c(n.schema);
    n.atRoot && (n.atRoot = false), n.atKey && (n.atKey = false);
    let h = r.offset, f = null;
    for (const { start: v, value: y } of r.items) {
      const m = Ni(v, {
        indicator: "seq-item-ind",
        next: y,
        offset: h,
        onError: i,
        parentIndent: r.indent,
        startOnNewline: true
      });
      if (!m.found) if (m.anchor || m.tag || y) (y == null ? void 0 : y.type) === "block-seq" ? i(m.end, "BAD_INDENT", "All sequence items must start at the same column") : i(h, "MISSING_CHAR", "Sequence item without - indicator");
      else {
        f = m.end, m.comment && (u.comment = m.comment);
        continue;
      }
      const k = y ? t(n, y, m, i) : e(n, m.end, v, null, m, i);
      n.schema.compat && Al(r.indent, y, i), h = k.range[2], u.items.push(k);
    }
    return u.range = [
      r.offset,
      h,
      f ?? h
    ], u;
  }
  function Is(t, e, n, r) {
    let i = "";
    if (t) {
      let a = false, c = "";
      for (const u of t) {
        const { source: h, type: f } = u;
        switch (f) {
          case "space":
            a = true;
            break;
          case "comment": {
            n && !a && r(u, "MISSING_CHAR", "Comments must be separated from other tokens by white space characters");
            const v = h.substring(1) || " ";
            i ? i += c + v : i = v, c = "";
            break;
          }
          case "newline":
            i && (c += h), a = true;
            break;
          default:
            r(u, "UNEXPECTED_TOKEN", `Unexpected ${f} at node end`);
        }
        e += h.length;
      }
    }
    return {
      comment: i,
      offset: e
    };
  }
  const Oa = "Block collections are not allowed within flow collections", Fa = (t) => t && (t.type === "block-map" || t.type === "block-seq");
  function Xw({ composeNode: t, composeEmptyNode: e }, n, r, i, a) {
    var _a2;
    const c = r.start.source === "{", u = c ? "flow map" : "flow sequence", h = (a == null ? void 0 : a.nodeClass) ?? (c ? Zn : ai), f = new h(n.schema);
    f.flow = true;
    const v = n.atRoot;
    v && (n.atRoot = false), n.atKey && (n.atKey = false);
    let y = r.offset + r.start.source.length;
    for (let A = 0; A < r.items.length; ++A) {
      const L = r.items[A], { start: E, key: N, sep: T, value: I } = L, O = Ni(E, {
        flow: u,
        indicator: "explicit-key-ind",
        next: N ?? (T == null ? void 0 : T[0]),
        offset: y,
        onError: i,
        parentIndent: r.indent,
        startOnNewline: false
      });
      if (!O.found) {
        if (!O.anchor && !O.tag && !T && !I) {
          A === 0 && O.comma ? i(O.comma, "UNEXPECTED_TOKEN", `Unexpected , in ${u}`) : A < r.items.length - 1 && i(O.start, "UNEXPECTED_TOKEN", `Unexpected empty item in ${u}`), O.comment && (f.comment ? f.comment += `
` + O.comment : f.comment = O.comment), y = O.end;
          continue;
        }
        !c && n.options.strict && ks(N) && i(N, "MULTILINE_IMPLICIT_KEY", "Implicit keys of flow sequence pairs need to be on a single line");
      }
      if (A === 0) O.comma && i(O.comma, "UNEXPECTED_TOKEN", `Unexpected , in ${u}`);
      else if (O.comma || i(O.start, "MISSING_CHAR", `Missing , between ${u} items`), O.comment) {
        let H = "";
        e: for (const W of E) switch (W.type) {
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
          ln(W) && (W = W.value ?? W.key), W.comment ? W.comment += `
` + H : W.comment = H, O.comment = O.comment.substring(H.length + 1);
        }
      }
      if (!c && !T && !O.found) {
        const H = I ? t(n, I, O, i) : e(n, O.end, T, null, O, i);
        f.items.push(H), y = H.range[2], Fa(I) && i(H.range, "BLOCK_IN_FLOW", Oa);
      } else {
        n.atKey = true;
        const H = O.end, W = N ? t(n, N, O, i) : e(n, H, E, null, O, i);
        Fa(N) && i(W.range, "BLOCK_IN_FLOW", Oa), n.atKey = false;
        const he = Ni(T ?? [], {
          flow: u,
          indicator: "map-value-ind",
          next: I,
          offset: W.range[2],
          onError: i,
          parentIndent: r.indent,
          startOnNewline: false
        });
        if (he.found) {
          if (!c && !O.found && n.options.strict) {
            if (T) for (const ee of T) {
              if (ee === he.found) break;
              if (ee.type === "newline") {
                i(ee, "MULTILINE_IMPLICIT_KEY", "Implicit keys of flow sequence pairs need to be on a single line");
                break;
              }
            }
            O.start < he.found.offset - 1024 && i(he.found, "KEY_OVER_1024_CHARS", "The : indicator must be at most 1024 chars after the start of an implicit flow sequence key");
          }
        } else I && ("source" in I && ((_a2 = I.source) == null ? void 0 : _a2[0]) === ":" ? i(I, "MISSING_CHAR", `Missing space after : in ${u}`) : i(he.start, "MISSING_CHAR", `Missing , or : between ${u} items`));
        const ge = I ? t(n, I, he, i) : he.found ? e(n, he.end, T, null, he, i) : null;
        ge ? Fa(I) && i(ge.range, "BLOCK_IN_FLOW", Oa) : he.comment && (W.comment ? W.comment += `
` + he.comment : W.comment = he.comment);
        const ke = new Ln(W, ge);
        if (n.options.keepSourceTokens && (ke.srcToken = L), c) {
          const ee = f;
          _f(n, ee.items, W) && i(H, "DUPLICATE_KEY", "Map keys must be unique"), ee.items.push(ke);
        } else {
          const ee = new Zn(n.schema);
          ee.flow = true, ee.items.push(ke);
          const fe = (ge ?? W).range;
          ee.range = [
            W.range[0],
            fe[1],
            fe[2]
          ], f.items.push(ee);
        }
        y = ge ? ge.range[2] : he.end;
      }
    }
    const m = c ? "}" : "]", [k, ...x] = r.end;
    let b = y;
    if ((k == null ? void 0 : k.source) === m) b = k.offset + k.source.length;
    else {
      const A = u[0].toUpperCase() + u.substring(1), L = v ? `${A} must end with a ${m}` : `${A} in block collection must be sufficiently indented and end with a ${m}`;
      i(y, v ? "MISSING_CHAR" : "BAD_INDENT", L), k && k.source.length !== 1 && x.unshift(k);
    }
    if (x.length > 0) {
      const A = Is(x, b, n.options.strict, i);
      A.comment && (f.comment ? f.comment += `
` + A.comment : f.comment = A.comment), f.range = [
        r.offset,
        b,
        A.offset
      ];
    } else f.range = [
      r.offset,
      b,
      b
    ];
    return f;
  }
  function Da(t, e, n, r, i, a) {
    const c = n.type === "block-map" ? jw(t, e, n, r, a) : n.type === "block-seq" ? Gw(t, e, n, r, a) : Xw(t, e, n, r, a), u = c.constructor;
    return i === "!" || i === u.tagName ? (c.tag = u.tagName, c) : (i && (c.tag = i), c);
  }
  function Kw(t, e, n, r, i) {
    var _a2;
    const a = r.tag, c = a ? e.directives.tagName(a.source, (m) => i(a, "TAG_RESOLVE_FAILED", m)) : null;
    if (n.type === "block-seq") {
      const { anchor: m, newlineAfterProp: k } = r, x = m && a ? m.offset > a.offset ? m : a : m ?? a;
      x && (!k || k.offset < x.offset) && i(x, "MISSING_CHAR", "Missing newline after block sequence props");
    }
    const u = n.type === "block-map" ? "map" : n.type === "block-seq" ? "seq" : n.start.source === "{" ? "map" : "seq";
    if (!a || !c || c === "!" || c === Zn.tagName && u === "map" || c === ai.tagName && u === "seq") return Da(t, e, n, i, c);
    let h = e.schema.tags.find((m) => m.tag === c && m.collection === u);
    if (!h) {
      const m = e.schema.knownTags[c];
      if ((m == null ? void 0 : m.collection) === u) e.schema.tags.push(Object.assign({}, m, {
        default: false
      })), h = m;
      else return m ? i(a, "BAD_COLLECTION_TYPE", `${m.tag} used for ${u} collection, but expects ${m.collection ?? "scalar"}`, true) : i(a, "TAG_RESOLVE_FAILED", `Unresolved tag: ${c}`, true), Da(t, e, n, i, c);
    }
    const f = Da(t, e, n, i, c, h), v = ((_a2 = h.resolve) == null ? void 0 : _a2.call(h, f, (m) => i(a, "TAG_RESOLVE_FAILED", m), e.options)) ?? f, y = an(v) ? v : new nt(v);
    return y.range = f.range, y.tag = c, (h == null ? void 0 : h.format) && (y.format = h.format), y;
  }
  function Jw(t, e, n) {
    const r = e.offset, i = Zw(e, t.options.strict, n);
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
    const a = i.mode === ">" ? nt.BLOCK_FOLDED : nt.BLOCK_LITERAL, c = e.source ? Qw(e.source) : [];
    let u = c.length;
    for (let b = c.length - 1; b >= 0; --b) {
      const A = c[b][1];
      if (A === "" || A === "\r") u = b;
      else break;
    }
    if (u === 0) {
      const b = i.chomp === "+" && c.length > 0 ? `
`.repeat(Math.max(1, c.length - 1)) : "";
      let A = r + i.length;
      return e.source && (A += e.source.length), {
        value: b,
        type: a,
        comment: i.comment,
        range: [
          r,
          A,
          A
        ]
      };
    }
    let h = e.indent + i.indent, f = e.offset + i.length, v = 0;
    for (let b = 0; b < u; ++b) {
      const [A, L] = c[b];
      if (L === "" || L === "\r") i.indent === 0 && A.length > h && (h = A.length);
      else {
        A.length < h && n(f + A.length, "MISSING_CHAR", "Block scalars with more-indented leading empty lines must use an explicit indentation indicator"), i.indent === 0 && (h = A.length), v = b, h === 0 && !t.atRoot && n(f, "BAD_INDENT", "Block scalar values in collections must be indented");
        break;
      }
      f += A.length + L.length + 1;
    }
    for (let b = c.length - 1; b >= u; --b) c[b][0].length > h && (u = b + 1);
    let y = "", m = "", k = false;
    for (let b = 0; b < v; ++b) y += c[b][0].slice(h) + `
`;
    for (let b = v; b < u; ++b) {
      let [A, L] = c[b];
      f += A.length + L.length + 1;
      const E = L[L.length - 1] === "\r";
      if (E && (L = L.slice(0, -1)), L && A.length < h) {
        const T = `Block scalar lines must not be less indented than their ${i.indent ? "explicit indentation indicator" : "first line"}`;
        n(f - L.length - (E ? 2 : 1), "BAD_INDENT", T), A = "";
      }
      a === nt.BLOCK_LITERAL ? (y += m + A.slice(h) + L, m = `
`) : A.length > h || L[0] === "	" ? (m === " " ? m = `
` : !k && m === `
` && (m = `

`), y += m + A.slice(h) + L, m = `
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
` + c[b][0].slice(h);
        y[y.length - 1] !== `
` && (y += `
`);
        break;
      default:
        y += `
`;
    }
    const x = r + i.length + e.source.length;
    return {
      value: y,
      type: a,
      comment: i.comment,
      range: [
        r,
        x,
        x
      ]
    };
  }
  function Zw({ offset: t, props: e }, n, r) {
    if (e[0].type !== "block-scalar-header") return r(e[0], "IMPOSSIBLE", "Block scalar header not found"), null;
    const { source: i } = e[0], a = i[0];
    let c = 0, u = "", h = -1;
    for (let m = 1; m < i.length; ++m) {
      const k = i[m];
      if (!u && (k === "-" || k === "+")) u = k;
      else {
        const x = Number(k);
        !c && x ? c = x : h === -1 && (h = t + m);
      }
    }
    h !== -1 && r(h, "UNEXPECTED_TOKEN", `Block scalar header includes extra characters: ${i}`);
    let f = false, v = "", y = i.length;
    for (let m = 1; m < e.length; ++m) {
      const k = e[m];
      switch (k.type) {
        case "space":
          f = true;
        case "newline":
          y += k.source.length;
          break;
        case "comment":
          n && !f && r(k, "MISSING_CHAR", "Comments must be separated from other tokens by white space characters"), y += k.source.length, v = k.source.substring(1);
          break;
        case "error":
          r(k, "UNEXPECTED_TOKEN", k.message), y += k.source.length;
          break;
        default: {
          const x = `Unexpected token in block scalar header: ${k.type}`;
          r(k, "UNEXPECTED_TOKEN", x);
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
  function Qw(t) {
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
  function e0(t, e, n) {
    const { offset: r, type: i, source: a, end: c } = t;
    let u, h;
    const f = (m, k, x) => n(r + m, k, x);
    switch (i) {
      case "scalar":
        u = nt.PLAIN, h = t0(a, f);
        break;
      case "single-quoted-scalar":
        u = nt.QUOTE_SINGLE, h = n0(a, f);
        break;
      case "double-quoted-scalar":
        u = nt.QUOTE_DOUBLE, h = r0(a, f);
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
    const v = r + a.length, y = Is(c, v, e, n);
    return {
      value: h,
      type: u,
      comment: y.comment,
      range: [
        r,
        v,
        y.offset
      ]
    };
  }
  function t0(t, e) {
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
    return n && e(0, "BAD_SCALAR_START", `Plain value cannot start with ${n}`), Sf(t);
  }
  function n0(t, e) {
    return (t[t.length - 1] !== "'" || t.length === 1) && e(t.length, "MISSING_CHAR", "Missing closing 'quote"), Sf(t.slice(1, -1)).replace(/''/g, "'");
  }
  function Sf(t) {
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
  function r0(t, e) {
    let n = "";
    for (let r = 1; r < t.length - 1; ++r) {
      const i = t[r];
      if (!(i === "\r" && t[r + 1] === `
`)) if (i === `
`) {
        const { fold: a, offset: c } = i0(t, r);
        n += a, r = c;
      } else if (i === "\\") {
        let a = t[++r];
        const c = s0[a];
        if (c) n += c;
        else if (a === `
`) for (a = t[r + 1]; a === " " || a === "	"; ) a = t[++r + 1];
        else if (a === "\r" && t[r + 1] === `
`) for (a = t[++r + 1]; a === " " || a === "	"; ) a = t[++r + 1];
        else if (a === "x" || a === "u" || a === "U") {
          const u = a === "x" ? 2 : a === "u" ? 4 : 8;
          n += o0(t, r + 1, u, e), r += u;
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
  function i0(t, e) {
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
  const s0 = {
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
  function o0(t, e, n, r) {
    const i = t.substr(e, n), c = i.length === n && /^[0-9a-fA-F]+$/.test(i) ? parseInt(i, 16) : NaN;
    try {
      return String.fromCodePoint(c);
    } catch {
      const u = t.substr(e - 2, n + 2);
      return r(e - 2, "BAD_DQ_ESCAPE", `Invalid escape sequence ${u}`), u;
    }
  }
  function xf(t, e, n, r) {
    const { value: i, type: a, comment: c, range: u } = e.type === "block-scalar" ? Jw(t, e, r) : e0(e, t.options.strict, r), h = n ? t.directives.tagName(n.source, (y) => r(n, "TAG_RESOLVE_FAILED", y)) : null;
    let f;
    t.options.stringKeys && t.atKey ? f = t.schema[vr] : h ? f = a0(t.schema, i, h, n, r) : e.type === "scalar" ? f = l0(t, i, e, r) : f = t.schema[vr];
    let v;
    try {
      const y = f.resolve(i, (m) => r(n ?? e, "TAG_RESOLVE_FAILED", m), t.options);
      v = Ht(y) ? y : new nt(y);
    } catch (y) {
      const m = y instanceof Error ? y.message : String(y);
      r(n ?? e, "TAG_RESOLVE_FAILED", m), v = new nt(i);
    }
    return v.range = u, v.source = i, a && (v.type = a), h && (v.tag = h), f.format && (v.format = f.format), c && (v.comment = c), v;
  }
  function a0(t, e, n, r, i) {
    var _a2;
    if (n === "!") return t[vr];
    const a = [];
    for (const u of t.tags) if (!u.collection && u.tag === n) if (u.default && u.test) a.push(u);
    else return u;
    for (const u of a) if ((_a2 = u.test) == null ? void 0 : _a2.test(e)) return u;
    const c = t.knownTags[n];
    return c && !c.collection ? (t.tags.push(Object.assign({}, c, {
      default: false,
      test: void 0
    })), c) : (i(r, "TAG_RESOLVE_FAILED", `Unresolved tag: ${n}`, n !== "tag:yaml.org,2002:str"), t[vr]);
  }
  function l0({ atKey: t, directives: e, schema: n }, r, i, a) {
    const c = n.tags.find((u) => {
      var _a2;
      return (u.default === true || t && u.default === "key") && ((_a2 = u.test) == null ? void 0 : _a2.test(r));
    }) || n[vr];
    if (n.compat) {
      const u = n.compat.find((h) => {
        var _a2;
        return h.default && ((_a2 = h.test) == null ? void 0 : _a2.test(r));
      }) ?? n[vr];
      if (c.tag !== u.tag) {
        const h = e.tagString(c.tag), f = e.tagString(u.tag), v = `Value may be parsed as either ${h} or ${f}`;
        a(i, "TAG_RESOLVE_FAILED", v, true);
      }
    }
    return c;
  }
  function c0(t, e, n) {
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
  const u0 = {
    composeNode: Tf,
    composeEmptyNode: uc
  };
  function Tf(t, e, n, r) {
    const i = t.atKey, { spaceBefore: a, comment: c, anchor: u, tag: h } = n;
    let f, v = true;
    switch (e.type) {
      case "alias":
        f = d0(t, e, r), (u || h) && r(e, "ALIAS_PROPS", "An alias node must not specify any properties");
        break;
      case "scalar":
      case "single-quoted-scalar":
      case "double-quoted-scalar":
      case "block-scalar":
        f = xf(t, e, h, r), u && (f.anchor = u.source.substring(1));
        break;
      case "block-map":
      case "block-seq":
      case "flow-collection":
        try {
          f = Kw(u0, t, e, n, r), u && (f.anchor = u.source.substring(1));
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
    return f ?? (f = uc(t, e.offset, void 0, null, n, r)), u && f.anchor === "" && r(u, "BAD_ALIAS", "Anchor cannot be an empty string"), i && t.options.stringKeys && (!Ht(f) || typeof f.value != "string" || f.tag && f.tag !== "tag:yaml.org,2002:str") && r(h ?? e, "NON_STRING_KEY", "With stringKeys, all keys must be strings"), a && (f.spaceBefore = true), c && (e.type === "scalar" && e.source === "" ? f.comment = c : f.commentBefore = c), t.options.keepSourceTokens && v && (f.srcToken = e), f;
  }
  function uc(t, e, n, r, { spaceBefore: i, comment: a, anchor: c, tag: u, end: h }, f) {
    const v = {
      type: "scalar",
      offset: c0(e, n, r),
      indent: -1,
      source: ""
    }, y = xf(t, v, u, f);
    return c && (y.anchor = c.source.substring(1), y.anchor === "" && f(c, "BAD_ALIAS", "Anchor cannot be an empty string")), i && (y.spaceBefore = true), a && (y.comment = a, y.range[2] = h), y;
  }
  function d0({ options: t }, { offset: e, source: n, end: r }, i) {
    const a = new Zl(n.substring(1));
    a.source === "" && i(e, "BAD_ALIAS", "Alias cannot be an empty string"), a.source.endsWith(":") && i(e + n.length - 1, "BAD_ALIAS", "Alias ending in : is ambiguous", true);
    const c = e + n.length, u = Is(r, c, t.strict, i);
    return a.range = [
      e,
      c,
      u.offset
    ], u.comment && (a.comment = u.comment), a;
  }
  function f0(t, e, { offset: n, start: r, value: i, end: a }, c) {
    const u = Object.assign({
      _directives: e
    }, t), h = new Rs(void 0, u), f = {
      atKey: false,
      atRoot: true,
      directives: h.directives,
      options: h.options,
      schema: h.schema
    }, v = Ni(r, {
      indicator: "doc-start",
      next: i ?? (a == null ? void 0 : a[0]),
      offset: n,
      onError: c,
      parentIndent: 0,
      startOnNewline: true
    });
    v.found && (h.directives.docStart = true, i && (i.type === "block-map" || i.type === "block-seq") && !v.hasNewline && c(v.end, "MISSING_CHAR", "Block collection cannot start on same line with directives-end marker")), h.contents = i ? Tf(f, i, v, c) : uc(f, v.end, r, null, v, c);
    const y = h.contents.range[2], m = Is(a, y, false, c);
    return m.comment && (h.comment = m.comment), h.range = [
      n,
      y,
      m.offset
    ], h;
  }
  function Ji(t) {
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
  function Tu(t) {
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
  class h0 {
    constructor(e = {}) {
      this.doc = null, this.atDirectives = false, this.prelude = [], this.errors = [], this.warnings = [], this.onError = (n, r, i, a) => {
        const c = Ji(n);
        a ? this.warnings.push(new Yw(c, r, i)) : this.errors.push(new rs(c, r, i));
      }, this.directives = new In({
        version: e.version || "1.2"
      }), this.options = e;
    }
    decorate(e, n) {
      const { comment: r, afterEmptyLine: i } = Tu(this.prelude);
      if (r) {
        const a = e.contents;
        if (n) e.comment = e.comment ? `${e.comment}
${r}` : r;
        else if (i || e.directives.docStart || !a) e.commentBefore = r;
        else if (sn(a) && !a.flow && a.items.length > 0) {
          let c = a.items[0];
          ln(c) && (c = c.key);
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
        comment: Tu(this.prelude).comment,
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
            const a = Ji(e);
            a[0] += n, this.onError(a, "BAD_DIRECTIVE", r, i);
          }), this.prelude.push(e.source), this.atDirectives = true;
          break;
        case "document": {
          const n = f0(this.options, this.directives, e, this.onError);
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
          const n = e.source ? `${e.message}: ${JSON.stringify(e.source)}` : e.message, r = new rs(Ji(e), "UNEXPECTED_TOKEN", n);
          this.atDirectives || !this.doc ? this.errors.push(r) : this.doc.errors.push(r);
          break;
        }
        case "doc-end": {
          if (!this.doc) {
            const r = "Unexpected doc-end without preceding document";
            this.errors.push(new rs(Ji(e), "UNEXPECTED_TOKEN", r));
            break;
          }
          this.doc.directives.docEnd = true;
          const n = Is(e.end, e.offset + e.source.length, this.doc.options.strict, this.onError);
          if (this.decorate(this.doc, true), n.comment) {
            const r = this.doc.comment;
            this.doc.comment = r ? `${r}
${n.comment}` : n.comment;
          }
          this.doc.range[2] = n.offset;
          break;
        }
        default:
          this.errors.push(new rs(Ji(e), "UNEXPECTED_TOKEN", `Unsupported token ${e.type}`));
      }
    }
    *end(e = false, n = -1) {
      if (this.doc) this.decorate(this.doc, true), yield this.doc, this.doc = null;
      else if (e) {
        const r = Object.assign({
          _directives: this.directives
        }, this.options), i = new Rs(void 0, r);
        this.atDirectives && this.onError(n, "MISSING_CHAR", "Missing directives-end indicator line"), i.range = [
          0,
          n,
          n
        ], this.decorate(i, false), yield i;
      }
    }
  }
  const Ef = "\uFEFF", Af = "", Pf = "", Pl = "";
  function p0(t) {
    switch (t) {
      case Ef:
        return "byte-order-mark";
      case Af:
        return "doc-mode";
      case Pf:
        return "flow-error-end";
      case Pl:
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
  function ir(t) {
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
  const Eu = new Set("0123456789ABCDEFabcdef"), m0 = new Set("0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz-#;/?:@&=+$_.!~*'()"), Zs = new Set(",[]{}"), g0 = new Set(` ,[]{}
\r	`), Na = (t) => !t || g0.has(t);
  class v0 {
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
        if ((r === "---" || r === "...") && ir(this.buffer[e + 3])) return -1;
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
      if (e[0] === Ef && (yield* this.pushCount(1), e = e.substring(1)), e[0] === "%") {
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
      return yield Af, yield* this.parseLineStart();
    }
    *parseLineStart() {
      const e = this.charAt(0);
      if (!e && !this.atEnd) return this.setNext("line-start");
      if (e === "-" || e === ".") {
        if (!this.atEnd && !this.hasChars(4)) return this.setNext("line-start");
        const n = this.peek(3);
        if ((n === "---" || n === "...") && ir(this.charAt(3))) return yield* this.pushCount(3), this.indentValue = 0, this.indentNext = 0, n === "---" ? "doc" : "stream";
      }
      return this.indentValue = yield* this.pushSpaces(false), this.indentNext > this.indentValue && !ir(this.charAt(1)) && (this.indentNext = this.indentValue), yield* this.parseBlockStart();
    }
    *parseBlockStart() {
      const [e, n] = this.peek(2);
      if (!n && !this.atEnd) return this.setNext("block-start");
      if ((e === "-" || e === "?" || e === ":") && ir(n)) {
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
          return yield* this.pushUntil(Na), "doc";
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
      if ((r !== -1 && r < this.indentNext && i[0] !== "#" || r === 0 && (i.startsWith("---") || i.startsWith("...")) && ir(i[3])) && !(r === this.indentNext - 1 && this.flowLevel === 1 && (i[0] === "]" || i[0] === "}"))) return this.flowLevel = 0, yield Pf, yield* this.parseLineStart();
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
          return yield* this.pushUntil(Na), "flow";
        case '"':
        case "'":
          return this.flowKey = true, yield* this.parseQuotedScalar();
        case ":": {
          const c = this.charAt(1);
          if (this.flowKey || ir(c) || c === ",") return this.flowKey = false, yield* this.pushCount(1), yield* this.pushSpaces(true), "flow";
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
      return yield* this.pushUntil((n) => ir(n) || n === "#");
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
      return yield Pl, yield* this.pushToIndex(e + 1, true), yield* this.parseLineStart();
    }
    *parsePlainScalar() {
      const e = this.flowLevel > 0;
      let n = this.pos - 1, r = this.pos - 1, i;
      for (; i = this.buffer[++r]; ) if (i === ":") {
        const a = this.buffer[r + 1];
        if (ir(a) || e && Zs.has(a)) break;
        n = r;
      } else if (ir(i)) {
        let a = this.buffer[r + 1];
        if (i === "\r" && (a === `
` ? (r += 1, i = `
`, a = this.buffer[r + 1]) : n = r), a === "#" || e && Zs.has(a)) break;
        if (i === `
`) {
          const c = this.continueScalar(r + 1);
          if (c === -1) break;
          r = Math.max(r, c - 2);
        }
      } else {
        if (e && Zs.has(i)) break;
        n = r;
      }
      return !i && !this.atEnd ? this.setNext("plain-scalar") : (yield Pl, yield* this.pushToIndex(n + 1, true), e ? "flow" : "doc");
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
          return (yield* this.pushUntil(Na)) + (yield* this.pushSpaces(true)) + (yield* this.pushIndicators());
        case "-":
        case "?":
        case ":": {
          const e = this.flowLevel > 0, n = this.charAt(1);
          if (ir(n) || e && Zs.has(n)) return e ? this.flowKey && (this.flowKey = false) : this.indentNext = this.indentValue + 1, (yield* this.pushCount(1)) + (yield* this.pushSpaces(true)) + (yield* this.pushIndicators());
        }
      }
      return 0;
    }
    *pushTag() {
      if (this.charAt(1) === "<") {
        let e = this.pos + 2, n = this.buffer[e];
        for (; !ir(n) && n !== ">"; ) n = this.buffer[++e];
        return yield* this.pushToIndex(n === ">" ? e + 1 : e, false);
      } else {
        let e = this.pos + 1, n = this.buffer[e];
        for (; n; ) if (m0.has(n)) n = this.buffer[++e];
        else if (n === "%" && Eu.has(this.buffer[e + 1]) && Eu.has(this.buffer[e + 2])) n = this.buffer[e += 3];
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
  class y0 {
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
  function Nr(t, e) {
    for (let n = 0; n < t.length; ++n) if (t[n].type === e) return true;
    return false;
  }
  function Au(t) {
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
  function Mf(t) {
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
  function Qs(t) {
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
  function yi(t) {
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
  function Pu(t) {
    if (t.start.type === "flow-seq-start") for (const e of t.items) e.sep && !e.value && !Nr(e.start, "explicit-key-ind") && !Nr(e.sep, "map-value-ind") && (e.key && (e.value = e.key), delete e.key, Mf(e.value) ? e.value.end ? Array.prototype.push.apply(e.value.end, e.sep) : e.value.end = e.sep : Array.prototype.push.apply(e.start, e.sep), delete e.sep);
  }
  class b0 {
    constructor(e) {
      this.atNewLine = true, this.atScalar = false, this.indent = 0, this.offset = 0, this.onKeyLine = false, this.stack = [], this.source = "", this.type = "", this.lexer = new v0(), this.onNewLine = e;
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
      const n = p0(e);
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
        switch (n.type === "block-scalar" ? n.indent = "indent" in r ? r.indent : 0 : n.type === "flow-collection" && r.type === "document" && (n.indent = 0), n.type === "flow-collection" && Pu(n), r.type) {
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
          i && !i.sep && !i.value && i.start.length > 0 && Au(i.start) === -1 && (n.indent === 0 || i.start.every((a) => a.type !== "comment" || a.indent < n.indent)) && (r.type === "document" ? r.end = i.start : r.items.push({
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
          Au(e.start) !== -1 ? (yield* this.pop(), yield* this.step()) : e.start.push(this.sourceToken);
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
        const n = Qs(this.peek(2)), r = yi(n);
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
            const h = n.sep[u];
            switch (h.type) {
              case "newline":
                c.push(u);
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
            else if (Nr(n.sep, "map-value-ind")) this.stack.push({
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
            else if (Mf(n.key) && !Nr(n.sep, "newline")) {
              const c = yi(n.start), u = n.key, h = n.sep;
              h.push(this.sourceToken), delete n.key, delete n.sep, this.stack.push({
                type: "block-map",
                offset: this.offset,
                indent: this.indent,
                items: [
                  {
                    start: c,
                    key: u,
                    sep: h
                  }
                ]
              });
            } else a.length > 0 ? n.sep = n.sep.concat(a, this.sourceToken) : n.sep.push(this.sourceToken);
            else if (Nr(n.start, "newline")) Object.assign(n, {
              key: null,
              sep: [
                this.sourceToken
              ]
            });
            else {
              const c = yi(n.start);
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
            }) : Nr(n.sep, "map-value-ind") ? this.stack.push({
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
                if (!n.explicitKey && n.sep && !Nr(n.sep, "newline")) {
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
          n.value || Nr(n.start, "seq-item-ind") ? e.items.push({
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
          const i = Qs(r), a = yi(i);
          Pu(e);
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
          const n = Qs(e), r = yi(n);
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
          const n = Qs(e), r = yi(n);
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
  function w0(t) {
    const e = t.prettyErrors !== false;
    return {
      lineCounter: t.lineCounter || e && new y0() || null,
      prettyErrors: e
    };
  }
  function k0(t, e = {}) {
    const { lineCounter: n, prettyErrors: r } = w0(e), i = new b0(n == null ? void 0 : n.addNewLine), a = new h0(e);
    let c = null;
    for (const u of a.compose(i.parse(t), true, t.length)) if (!c) c = u;
    else if (c.options.logLevel !== "silent") {
      c.errors.push(new rs(u.range.slice(0, 2), "MULTIPLE_DOCS", "Source contains multiple documents; please use YAML.parseAllDocuments()"));
      break;
    }
    return r && n && (c.errors.forEach(Su(t, n)), c.warnings.forEach(Su(t, n))), c;
  }
  function Ii(t, e, n) {
    let r;
    const i = k0(t, n);
    if (!i) return null;
    if (i.warnings.forEach((a) => ef(i.options.logLevel, a)), i.errors.length > 0) {
      if (i.options.logLevel !== "silent") throw i.errors[0];
      i.errors = [];
    }
    return i.toJS(Object.assign({
      reviver: r
    }, n));
  }
  function Ml(t, e, n) {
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
    return As(t) && !r ? t.toString(n) : new Rs(t, r, n).toString(n);
  }
  const _0 = (() => {
    const t = new Uint32Array(256);
    for (let e = 0; e < 256; e++) {
      let n = e;
      for (let r = 0; r < 8; r++) n = n & 1 ? 3988292384 ^ n >>> 1 : n >>> 1;
      t[e] = n >>> 0;
    }
    return t;
  })();
  function S0(t) {
    let e = 4294967295;
    for (let n = 0; n < t.length; n++) e = _0[(e ^ t[n]) & 255] ^ e >>> 8;
    return (e ^ 4294967295) >>> 0;
  }
  function x0(t) {
    const e = t.getHours() << 11 | t.getMinutes() << 5 | Math.floor(t.getSeconds() / 2), n = Math.max(1980, t.getFullYear()) - 1980 << 9 | t.getMonth() + 1 << 5 | t.getDate();
    return [
      e,
      n
    ];
  }
  function T0(t, e = /* @__PURE__ */ new Date()) {
    const n = new TextEncoder(), [r, i] = x0(e), a = [], c = [];
    let u = 0;
    for (const [k, x] of t) {
      const b = n.encode(k), A = S0(x), L = new Uint8Array(30 + b.length), E = new DataView(L.buffer);
      E.setUint32(0, 67324752, true), E.setUint16(4, 20, true), E.setUint16(6, 2048, true), E.setUint16(8, 0, true), E.setUint16(10, r, true), E.setUint16(12, i, true), E.setUint32(14, A, true), E.setUint32(18, x.length, true), E.setUint32(22, x.length, true), E.setUint16(26, b.length, true), L.set(b, 30);
      const N = new Uint8Array(46 + b.length), T = new DataView(N.buffer);
      T.setUint32(0, 33639248, true), T.setUint16(4, 20, true), T.setUint16(6, 20, true), T.setUint16(8, 2048, true), T.setUint16(10, 0, true), T.setUint16(12, r, true), T.setUint16(14, i, true), T.setUint32(16, A, true), T.setUint32(20, x.length, true), T.setUint32(24, x.length, true), T.setUint16(28, b.length, true), T.setUint32(42, u, true), N.set(b, 46), a.push(L, x), c.push(N), u += L.length + x.length;
    }
    const h = c.reduce((k, x) => k + x.length, 0), f = new Uint8Array(22), v = new DataView(f.buffer);
    v.setUint32(0, 101010256, true), v.setUint16(8, t.length, true), v.setUint16(10, t.length, true), v.setUint32(12, h, true), v.setUint32(16, u, true);
    const y = new Uint8Array(u + h + f.length);
    let m = 0;
    for (const k of [
      ...a,
      ...c,
      f
    ]) y.set(k, m), m += k.length;
    return y;
  }
  const Cf = (t) => t.length > 4 && t[0] === 80 && t[1] === 75 && t[2] === 3 && t[3] === 4;
  async function E0(t) {
    const e = new Blob([
      t
    ]).stream().pipeThrough(new DecompressionStream("deflate-raw"));
    return new Uint8Array(await new Response(e).arrayBuffer());
  }
  async function A0(t) {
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
      const h = e.getUint16(i + 10, true), f = e.getUint32(i + 20, true), v = e.getUint16(i + 28, true), y = e.getUint16(i + 30, true), m = e.getUint16(i + 32, true), k = e.getUint32(i + 42, true), x = a.decode(t.subarray(i + 46, i + 46 + v)), b = k + 30 + e.getUint16(k + 26, true) + e.getUint16(k + 28, true), A = t.subarray(b, b + f);
      x.endsWith("/") || (h === 0 ? c.set(x, A.slice()) : h === 8 && c.set(x, await E0(A))), i += 46 + v + y + m;
    }
    return c;
  }
  const Rf = "MICROPOLIS-GAME.yml", If = "city.cty", Lf = "city.mop", Of = 27120, P0 = `# MICROPOLIS-GAME.yml: a Micropolis game, saved with everything about how it was being played.
# It is an instance of the micropolis-game skill (skills/micropolis-game in MicropolisCore): the
# city is city.cty, the standard SimCity file any SimCity plays; city.mop adds each tile's tile
# set. Recorded play, snapshots and the journal go in the folders this file names.
`, M0 = (t) => P0 + Ml(t, {
    lineWidth: 100
  });
  function C0(t, e, n = []) {
    const r = new TextEncoder();
    return [
      [
        Rf,
        r.encode(M0(t))
      ],
      [
        If,
        e.slice(0, Of)
      ],
      [
        Lf,
        e
      ],
      ...n
    ];
  }
  const Ua = (t, e, n = []) => T0(C0(t, e, n));
  async function Ba(t) {
    var _a2, _b2;
    if (!Cf(t)) return {
      game: null,
      city: t,
      files: /* @__PURE__ */ new Map()
    };
    const e = await A0(t), n = e.get(Rf), r = n ? Ii(new TextDecoder().decode(n)) : null, i = e.get(((_a2 = r == null ? void 0 : r.city) == null ? void 0 : _a2.tiles) ?? Lf) ?? e.get(((_b2 = r == null ? void 0 : r.city) == null ? void 0 : _b2.file) ?? If) ?? null;
    return {
      game: r,
      city: i,
      files: e
    };
  }
  const $a = (t) => `${t.trim().replace(/[^A-Za-z0-9]+/g, "-").replace(/^-|-$/g, "") || "city"}.micropolis.zip`, uo = [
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
  ], Xo = (t) => uo.find((e) => e.id === t) ?? null;
  function R0(t, e) {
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
  const I0 = 0.5;
  function Mu(t) {
    const e = parseInt(t.slice(1), 16), n = e >> 16 & 255, r = e >> 8 & 255, i = e & 255;
    return (255 << 24 | i << 16 | r << 8 | n) >>> 0;
  }
  const Cl = "micropolis-map-overlay";
  function L0() {
    var _a2, _b2;
    try {
      return ((_b2 = Xo((_a2 = globalThis.localStorage) == null ? void 0 : _a2.getItem(Cl))) == null ? void 0 : _b2.id) ?? "";
    } catch {
      return "";
    }
  }
  const sr = Ot({
    id: L0()
  });
  function is(t) {
    var _a2;
    sr.id = ((_a2 = Xo(t)) == null ? void 0 : _a2.id) ?? "";
    try {
      sr.id ? localStorage.setItem(Cl, sr.id) : localStorage.removeItem(Cl);
    } catch {
    }
  }
  const O0 = "Micropolis City - Don Hopkins' Web Edition";
  function Rl(t, e = crypto.randomUUID(), n) {
    var _a2;
    const r = K, i = (_a2 = r.simulator) == null ? void 0 : _a2.micropolis, a = r.mapCamera, c = {
      ...a ? {
        view: {
          panX: Wa(a.panX),
          panY: Wa(a.panY),
          zoom: Wa(a.zoom, 4)
        }
      } : {},
      tool: Lt.activeToolId,
      speed: r.speedId,
      paused: r.simPaused,
      tile_set: r.tileSet,
      overlay: sr.id || void 0,
      panels: JSON.parse(rb()),
      tool_palette: {
        shown: en.shown,
        width: en.width
      }
    }, u = r.messageLog.slice(-500).map((h) => ({
      year: h.year,
      month: h.month,
      index: h.index,
      text: ms(h.index),
      ...h.x >= 0 && h.y >= 0 ? {
        x: h.x,
        y: h.y
      } : {},
      ...h.important ? {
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
      saved_by: O0,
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
  const Wa = (t, e = 2) => Math.round(t * 10 ** e) / 10 ** e;
  function Ff(t) {
    const e = t.ui ?? {}, n = K.simulator;
    if (e.panels) try {
      ib(JSON.stringify(e.panels));
    } catch {
    }
    e.tool_palette && (e.tool_palette.shown !== en.shown && io(), wi(e.tool_palette.width ?? null)), typeof e.tile_set == "number" && n && (n.setTileSet(e.tile_set), Dl(e.tile_set)), e.overlay !== void 0 && is(e.overlay ?? ""), e.tool && Lt.setActiveTool(e.tool), e.speed && Bi(e.speed).id === e.speed && Bt.dispatch(`sim.speed.${e.speed}`, {
      source: "panel"
    }), typeof e.paused == "boolean" && n && n.setPaused(e.paused), e.view && K.setMapCamera(e.view);
  }
  var F0 = ne('<li class="svelte-1m9rd6u"><button type="button" role="option" title="Click to see it; double-click to load it"><span class="city-name svelte-1m9rd6u"> </span> <span class="facts svelte-1m9rd6u"> </span></button></li>'), D0 = ne("<dt>Score</dt><dd> </dd>", 1), N0 = ne("<dt>Level</dt><dd> </dd>", 1), U0 = ne("<dt>Speed</dt><dd> </dd>", 1), B0 = ne("<dt>Tile set</dt><dd> </dd>", 1), $0 = ne("<dt>Overlay</dt><dd> </dd>", 1), W0 = ne("<dt>Messages</dt><dd> </dd>", 1), z0 = ne("<!> <!> <!> <!> <!> <!>", 1), H0 = ne('<div class="detail svelte-1m9rd6u"><dl class="rows"><dt>Saved</dt> <dd> </dd> <!></dl> <div class="buttons svelte-1m9rd6u"><button type="button" class="primary svelte-1m9rd6u">Load</button> <button type="button" class="svelte-1m9rd6u">Overwrite</button> <button type="button" class="svelte-1m9rd6u">Download</button> <button type="button" class="danger svelte-1m9rd6u">Delete</button></div></div>'), q0 = ne('<ul class="saved svelte-1m9rd6u" role="listbox" aria-label="Saved games"></ul> <!>', 1), V0 = ne('<p class="none">No games saved yet.</p>'), Y0 = ne("<option> </option>"), j0 = ne("<option> </option>"), G0 = ne('<option>Load scenario or city\u2026</option><optgroup label="Scenarios"></optgroup><hr/><optgroup label="Cities"></optgroup>', 1), X0 = ne('<p class="note svelte-1m9rd6u" role="status"> </p>'), K0 = ne('<div data-panel-body="city"><section class="group"><h3 class="group-title">This city</h3> <div class="indent stack svelte-1m9rd6u"><label class="name-row svelte-1m9rd6u"><span>Name:</span> <input type="text" class="svelte-1m9rd6u"/></label> <div class="buttons svelte-1m9rd6u"><button type="button" class="primary svelte-1m9rd6u" title="Save the game in this browser, as a new saved game">Save in browser</button> <button type="button" title="The city as a standard .cty file, which any SimCity plays" class="svelte-1m9rd6u">Download City</button> <button type="button" title="The whole game as a zip: the city, the panels, the view and the rest, as you have it now" class="svelte-1m9rd6u">Download Game</button> <button type="button" class="svelte-1m9rd6u">Open file\u2026</button></div> <input type="file" accept=".cty,.mop,.zip,application/zip,application/octet-stream" hidden=""/></div></section> <section class="group"><h3 class="group-title">Saved in this browser</h3> <!></section> <section class="group"><h3 class="group-title">Start over</h3> <div class="indent stack svelte-1m9rd6u"><select aria-label="Load scenario or city" class="svelte-1m9rd6u"><!></select> <button type="button" class="svelte-1m9rd6u">New random city</button></div></section> <!></div>');
  function J0(t, e) {
    St(e, true);
    let n = X(Ot([])), r = X(""), i = X(null), a = X(null), c = X("");
    const u = () => K.attachedSimulator, h = ce(() => {
      var _a2;
      return (((_a2 = u()) == null ? void 0 : _a2.cityFileNames) ?? []).map((G) => {
        const ae = G.split("/").pop().replace(/\.cty$/, ""), Y = ae.startsWith("scenario_"), qe = ae.replace(/^scenario_/, "").replace(/_/g, " ").replace(/\b\w/g, (Ne) => Ne.toUpperCase());
        return {
          path: G,
          name: qe,
          scenario: Y
        };
      }).sort((G, ae) => Number(ae.scenario) - Number(G.scenario) || G.name.localeCompare(ae.name));
    }), f = ce(() => o(h).filter((G) => G.scenario)), v = ce(() => o(h).filter((G) => !G.scenario));
    async function y() {
      try {
        R(n, await cw(), true);
      } catch {
        R(i, "This browser will not keep cities.");
      }
    }
    Hr(() => {
      y(), R(r, K.cityName || "", true);
    });
    function m(G, ae) {
      const Y = u();
      Y && (ae && Y.micropolis && Y.micropolis.setCityName(ae), Y.syncMapViews(), Y.render(), K.syncFromEngine(), K.poke.bumpMap(), R(r, K.cityName || o(r), true), R(i, `Loaded ${G}.`));
    }
    let k = null;
    const x = () => o(r).trim() || K.cityName || "My City";
    function b() {
      const G = x(), ae = Rl(G, k == null ? void 0 : k.id, k);
      return k = ae, ae;
    }
    function A(G, ae) {
      const Y = new Set(o(n).filter(($e) => $e.id !== ae).map(($e) => $e.name.toLowerCase()));
      if (!Y.has(G.toLowerCase())) return G;
      const qe = G.replace(/\s+\d+$/, "");
      let Ne = 2;
      for (; Y.has(`${qe} ${Ne}`.toLowerCase()); ) Ne++;
      return `${qe} ${Ne}`;
    }
    async function L(G) {
      const ae = u();
      if (!(ae == null ? void 0 : ae.micropolis) || !ae.micropolisengine) return;
      const Y = ae.micropolis, qe = G ? G.name : A(x()), Ne = {
        ...b(),
        name: qe
      }, $e = await uw({
        ...G ? {
          id: G.id
        } : {},
        name: qe,
        year: K.cityYear,
        month: K.cityMonth,
        population: Number(Y.cityPop),
        funds: Number(Y.totalFunds),
        bytes: Ua(Ne, oo(ae.micropolisengine, Y))
      });
      R(i, G ? `Saved over ${qe}.` : `Saved ${qe} in this browser.`, true), await y(), await O($e.id);
    }
    const E = () => L();
    let N = X(null), T = X(null);
    const I = ce(() => o(n).find((G) => G.id === o(N)) ?? null);
    async function O(G) {
      R(N, G, true), R(T, null);
      const ae = await Ra(G);
      !ae || o(N) !== G || R(T, ae.game ? Ii(ae.game) : (await Ba(ae.bytes)).game, true);
    }
    async function H() {
      var _a2;
      if (!o(N)) return;
      const G = (_a2 = o(I)) == null ? void 0 : _a2.name;
      await dw(o(N)), R(N, null), R(T, null), await y(), R(i, `Deleted ${G}.`);
    }
    async function W(G) {
      const ae = u(), Y = await Ra(G);
      if (!(ae == null ? void 0 : ae.micropolis) || !ae.micropolisengine || !Y) return;
      const qe = await Ba(Y.bytes), Ne = qe.game ?? (Y.game ? Ii(Y.game) : null);
      if (!qe.city || !_l(ae.micropolisengine, ae.micropolis, qe.city)) {
        R(i, `Could not load ${Y.name}.`);
        return;
      }
      m(Y.name, Y.name), he(Ne);
    }
    function he(G) {
      k = G, G && Ff(G);
    }
    async function ge(G) {
      const ae = await Ra(G);
      ae && (Cf(ae.bytes) ? Gs(ae.bytes, $a(ae.name)) : Gs(Ua(ae.game ? Ii(ae.game) : Rl(ae.name), ae.bytes), $a(ae.name)));
    }
    function ke() {
      const G = u();
      !(G == null ? void 0 : G.micropolis) || !G.micropolisengine || Gs(oo(G.micropolisengine, G.micropolis).slice(0, Of), fw(x()));
    }
    function ee() {
      const G = u();
      !(G == null ? void 0 : G.micropolis) || !G.micropolisengine || Gs(Ua(b(), oo(G.micropolisengine, G.micropolis)), $a(x()));
    }
    async function fe(G) {
      var _a2;
      const ae = u();
      if (!G || !(ae == null ? void 0 : ae.micropolis) || !ae.micropolisengine) return;
      let Y;
      try {
        Y = await Ba(new Uint8Array(await G.arrayBuffer()));
      } catch {
        R(i, `${G.name} is not a city or a game.`);
        return;
      }
      const qe = ((_a2 = Y.game) == null ? void 0 : _a2.name) ?? G.name.replace(/(\.micropolis)?\.(zip|cty|mop)$/i, "").replace(/[_-]+/g, " ");
      if (!Y.city || !_l(ae.micropolisengine, ae.micropolis, Y.city)) {
        R(i, `${G.name} is not a city or a game.`);
        return;
      }
      m(G.name, qe), he(Y.game);
    }
    function Ce(G) {
      const ae = u();
      if (!(ae == null ? void 0 : ae.micropolis) || !G) return;
      const Y = o(h).find((Ne) => Ne.path === G), qe = Y ? Y.scenario ? `the ${Y.name} scenario` : Y.name : G;
      k = null, ae.micropolis.loadCity(G) ? m(qe, Y == null ? void 0 : Y.name) : R(i, `Could not load ${G}.`), R(c, "");
    }
    async function me() {
      k = null, await Bt.dispatch("city.generate-random", {
        source: "panel"
      }), m("a new random city");
    }
    var We = K0(), oe = M(We), ve = P(M(oe), 2), xe = M(ve), ue = P(M(xe), 2);
    $t(ue), S(xe);
    var se = P(xe, 2), z = M(se), be = P(z, 2), Pe = P(be, 2), _e = P(Pe, 2);
    S(se);
    var q = P(se, 2);
    on(q, (G) => R(a, G), () => o(a)), S(ve), S(oe);
    var Ae = P(oe, 2), De = P(M(Ae), 2);
    {
      var Qe = (G) => {
        var ae = q0(), Y = yt(ae);
        lt(Y, 21, () => o(n), ($e) => $e.id, ($e, ot) => {
          var Je = F0(), j = M(Je);
          let Se;
          var ze = M(j), Ve = M(ze, true);
          S(ze);
          var ct = P(ze, 2), mt = M(ct);
          S(ct), S(j), S(Je), de((Me, we, rt) => {
            Se = tt(j, 1, "open svelte-1m9rd6u", null, Se, {
              selected: o(N) === o(ot).id
            }), pe(j, "aria-selected", o(N) === o(ot).id), te(Ve, o(ot).name), te(mt, `${Me ?? ""} \xB7 pop. ${we ?? ""} \xB7 ${rt ?? ""}`);
          }, [
            () => Xl(o(ot).month, o(ot).year),
            () => us(o(ot).population),
            () => Dr(o(ot).funds)
          ]), J("click", j, () => O(o(ot).id)), J("dblclick", j, () => W(o(ot).id)), V($e, Je);
        }), S(Y);
        var qe = P(Y, 2);
        {
          var Ne = ($e) => {
            var ot = H0(), Je = M(ot), j = P(M(Je), 2), Se = M(j, true);
            S(j);
            var ze = P(j, 2);
            {
              var Ve = (jt) => {
                const vt = ce(() => o(T));
                var Gt = z0(), Wt = yt(Gt);
                {
                  var qt = (at) => {
                    var Fe = D0(), Vt = P(yt(Fe)), cn = M(Vt, true);
                    S(Vt), de((rn) => te(cn, rn), [
                      () => us(o(vt).city.score)
                    ]), V(at, Fe);
                  };
                  Re(Wt, (at) => {
                    o(vt).city.score !== void 0 && at(qt);
                  });
                }
                var Ze = P(Wt, 2);
                {
                  var nn = (at) => {
                    var Fe = N0(), Vt = P(yt(Fe)), cn = M(Vt, true);
                    S(Vt), de((rn) => te(cn, rn), [
                      () => {
                        var _a2;
                        return ((_a2 = xo.find((rn) => rn.value === o(vt).city.level)) == null ? void 0 : _a2.label) ?? o(vt).city.level;
                      }
                    ]), V(at, Fe);
                  };
                  Re(Ze, (at) => {
                    o(vt).city.level !== void 0 && at(nn);
                  });
                }
                var yn = P(Ze, 2);
                {
                  var Qt = (at) => {
                    var Fe = U0(), Vt = P(yt(Fe)), cn = M(Vt);
                    S(Vt), de((rn) => te(cn, `${rn ?? ""}${o(vt).ui.paused ? ", paused" : ""}`), [
                      () => Bi(o(vt).ui.speed).label
                    ]), V(at, Fe);
                  };
                  Re(yn, (at) => {
                    var _a2;
                    ((_a2 = o(vt).ui) == null ? void 0 : _a2.speed) && at(Qt);
                  });
                }
                var bn = P(yn, 2);
                {
                  var Xt = (at) => {
                    var Fe = B0(), Vt = P(yt(Fe)), cn = M(Vt, true);
                    S(Vt), de(() => {
                      var _a2;
                      return te(cn, ((_a2 = or[o(vt).ui.tile_set]) == null ? void 0 : _a2.label) ?? o(vt).ui.tile_set);
                    }), V(at, Fe);
                  };
                  Re(bn, (at) => {
                    var _a2;
                    ((_a2 = o(vt).ui) == null ? void 0 : _a2.tile_set) !== void 0 && at(Xt);
                  });
                }
                var wn = P(bn, 2);
                {
                  var kn = (at) => {
                    var Fe = $0(), Vt = P(yt(Fe)), cn = M(Vt, true);
                    S(Vt), de((rn) => te(cn, rn), [
                      () => {
                        var _a2;
                        return ((_a2 = Xo(o(vt).ui.overlay)) == null ? void 0 : _a2.label) ?? o(vt).ui.overlay;
                      }
                    ]), V(at, Fe);
                  };
                  Re(wn, (at) => {
                    var _a2;
                    ((_a2 = o(vt).ui) == null ? void 0 : _a2.overlay) && at(kn);
                  });
                }
                var ur = P(wn, 2);
                {
                  var hn = (at) => {
                    var Fe = W0(), Vt = P(yt(Fe)), cn = M(Vt, true);
                    S(Vt), de((rn) => te(cn, rn), [
                      () => us(o(vt).messages.length)
                    ]), V(at, Fe);
                  };
                  Re(ur, (at) => {
                    var _a2;
                    ((_a2 = o(vt).messages) == null ? void 0 : _a2.length) && at(hn);
                  });
                }
                V(jt, Gt);
              };
              Re(ze, (jt) => {
                o(T) && jt(Ve);
              });
            }
            S(Je);
            var ct = P(Je, 2), mt = M(ct), Me = P(mt, 2), we = P(Me, 2), rt = P(we, 2);
            S(ct), S(ot), de((jt) => {
              te(Se, jt), pe(Me, "title", `Save the game as it is now over ${o(I).name ?? ""}`);
            }, [
              () => new Date(o(I).savedAt).toLocaleString()
            ]), J("click", mt, () => W(o(I).id)), J("click", Me, () => L(o(I))), J("click", we, () => ge(o(I).id)), J("click", rt, H), V($e, ot);
          };
          Re(qe, ($e) => {
            o(I) && $e(Ne);
          });
        }
        V(G, ae);
      }, Z = (G) => {
        var ae = V0();
        V(G, ae);
      };
      Re(De, (G) => {
        o(n).length ? G(Qe) : G(Z, -1);
      });
    }
    S(Ae);
    var U = P(Ae, 2), Q = P(M(U), 2), re = M(Q);
    Up(re, () => {
      var G = M(re), ae = G0(), Y = yt(ae);
      Y.value = Y.__value = "";
      var qe = P(Y);
      lt(qe, 21, () => o(f), ($e) => $e.path, ($e, ot) => {
        var Je = Y0(), j = M(Je, true);
        S(Je);
        var Se = {};
        de(() => {
          te(j, o(ot).name), Se !== (Se = o(ot).path) && (Je.value = (Je.__value = o(ot).path) ?? "");
        }), V($e, Je);
      }), S(qe);
      var Ne = P(qe, 2);
      lt(Ne, 21, () => o(v), ($e) => $e.path, ($e, ot) => {
        var Je = j0(), j = M(Je, true);
        S(Je);
        var Se = {};
        de(() => {
          te(j, o(ot).name), Se !== (Se = o(ot).path) && (Je.value = (Je.__value = o(ot).path) ?? "");
        }), V($e, Je);
      }), S(Ne), V(G, ae);
    });
    var Ie = P(re, 2);
    S(Q), S(U);
    var Le = P(U, 2);
    {
      var st = (G) => {
        var ae = X0(), Y = M(ae, true);
        S(ae), de(() => te(Y, o(i))), V(G, ae);
      };
      Re(Le, (G) => {
        o(i) && G(st);
      });
    }
    S(We), de(() => pe(ue, "placeholder", K.cityName || "My City")), Bp(ue, () => o(r), (G) => R(r, G)), J("click", z, E), J("click", be, ke), J("click", Pe, ee), J("click", _e, () => {
      var _a2;
      return (_a2 = o(a)) == null ? void 0 : _a2.click();
    }), J("change", q, (G) => {
      var _a2;
      return fe((_a2 = G.currentTarget.files) == null ? void 0 : _a2[0]);
    }), J("change", re, () => Ce(o(c))), Dp(re, () => o(c), (G) => R(c, G)), J("click", Ie, me), V(t, We), xt();
  }
  tn([
    "click",
    "change",
    "dblclick"
  ]);
  const Li = {
    helicopter: 2,
    monster: 5,
    tornado: 6
  }, Z0 = {
    21: Li.monster,
    22: Li.tornado,
    41: Li.helicopter
  }, Q0 = (t) => Z0[t.index] ?? null, Df = (t) => t.important || jp.has(t.index), e1 = (t) => ju.has(t.index), Zi = () => K.messageLog.filter(Df), Ir = Ot({
    at: null
  }), Xn = {
    get list() {
      return Zi();
    },
    get index() {
      const t = Zi().length;
      return Ir.at === null ? t - 1 : Math.min(Ir.at, t - 1);
    },
    get current() {
      return Zi()[this.index] ?? null;
    },
    get following() {
      return Ir.at === null;
    },
    previous() {
      const t = this.index;
      t > 0 && (Ir.at = t - 1);
    },
    next() {
      const t = this.index, e = Zi().length;
      Ir.at = t + 1 >= e - 1 ? null : t + 1;
    },
    newest() {
      Ir.at = null;
    },
    hold(t) {
      t >= 0 && (Ir.at = t);
    },
    show(t) {
      const e = Zi();
      for (let n = e.length - 1; n >= 0; n--) if (e[n].index === t) return Ir.at = n === e.length - 1 ? null : n, true;
      return false;
    }
  };
  var t1 = ne('<button type="button" class="svelte-1dqtq2z"> </button>'), n1 = ne('<div data-panel-body="disasters"><section class="group"><h3 class="group-title">Do not click!</h3> <div class="indent buttons svelte-1dqtq2z"></div></section> <label class="check svelte-1dqtq2z"><input type="checkbox"/> Disasters also happen on their own</label></div>');
  function r1(t, e) {
    St(e, true);
    const n = ce(() => {
      var _a2;
      K.optionsRevision;
      const y = (_a2 = K.attachedSimulator) == null ? void 0 : _a2.micropolis;
      return y ? pd.disasters.get(y) : false;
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
        const k = K.messageX, x = K.messageY;
        k >= 0 && x >= 0 && K.panMapTo(k, x, true), Fi("notice");
        return;
      }
      if ((_a2 = m.data) == null ? void 0 : _a2.busy) {
        dg(), r[y] !== void 0 && Xn.show(r[y]) && Fi("notice"), Lt.setLastToolFeedback(m.message ?? null);
        return;
      }
      m.message && (cd(), Lt.setLastToolFeedback(m.message));
    }
    async function a(y) {
      await Bt.dispatch("options.set", {
        source: "panel",
        args: {
          option: "disasters",
          on: y
        }
      }), K.bumpOptions();
    }
    var c = n1(), u = M(c), h = P(M(u), 2);
    lt(h, 21, () => ul, (y) => y.id, (y, m) => {
      var k = t1(), x = M(k, true);
      S(k), de(() => te(x, o(m).label)), J("click", k, () => i(o(m).id)), V(y, k);
    }), S(h), S(u);
    var f = P(u, 2), v = M(f);
    $t(v), vn(), S(f), S(c), de(() => Un(v, o(n))), J("change", v, (y) => a(y.currentTarget.checked)), V(t, c), xt();
  }
  tn([
    "click",
    "change"
  ]);
  const i1 = [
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
  function s1() {
    try {
      for (const t of i1) localStorage.removeItem(t);
    } catch {
    }
    location.reload();
  }
  function o1(t) {
    for (const e of ys) e.set(t, e.normal);
  }
  var a1 = ne('<label class="check svelte-1kbrrw1"><input type="checkbox"/> <span> </span></label>'), l1 = ne("<option> </option>"), c1 = ne('<label class="check svelte-1kbrrw1"><input type="radio" name="game-level"/> </label>'), u1 = ne('<div data-panel-body="options"><section class="group"><h3 class="group-title">Options</h3> <div class="indent list svelte-1kbrrw1"></div></section> <section class="group"><h3 class="group-title">Tile set</h3> <div class="indent"><select aria-label="Tile set" class="svelte-1kbrrw1"></select> <span class="keys svelte-1kbrrw1"><kbd class="svelte-1kbrrw1">-</kbd> <kbd class="svelte-1kbrrw1">=</kbd></span></div></section> <section class="group"><h3 class="group-title">Game level</h3> <div class="indent levels svelte-1kbrrw1" role="radiogroup" aria-label="Game level"></div></section> <section class="group"><h3 class="group-title">Start fresh</h3> <div class="indent resets svelte-1kbrrw1"><button type="button" title="The options above to their starting values, and the tile set to Classic; the level stays">Reset Options</button> <button type="button" title="Panels, tool palette, overlay, sound and voice as a new player finds them; saved games are kept. Adding ?reset to the address does the same.">Reset Interface</button></div></section></div>');
  function d1(t, e) {
    St(e, true);
    function n() {
      const T = K.attachedSimulator;
      (T == null ? void 0 : T.micropolis) && (o1(T.micropolis), T.setTileSet(0), Dl(0), K.bumpOptions());
    }
    function r() {
      confirm("Reset the interface? The panels, the tool palette, the overlay, sound and the voice go back to how a new player finds them. Your saved games are kept.") && s1();
    }
    const i = ce(() => {
      var _a2;
      K.optionsRevision, K.gameLevel;
      const T = (_a2 = K.attachedSimulator) == null ? void 0 : _a2.micropolis;
      return {
        on: Object.fromEntries(ys.map((I) => [
          I.id,
          T ? I.get(T) : false
        ])),
        level: K.gameLevel
      };
    });
    async function a(T, I) {
      await Bt.dispatch("options.set", {
        source: "panel",
        args: {
          option: T,
          on: I
        }
      }), K.bumpOptions();
    }
    async function c(T) {
      await Bt.dispatch("options.level", {
        source: "panel",
        args: {
          level: T.toLowerCase()
        }
      }), K.syncFromEngine();
    }
    var u = u1(), h = M(u), f = P(M(h), 2);
    lt(f, 21, () => ys, (T) => T.id, (T, I) => {
      var O = a1(), H = M(O);
      $t(H);
      var W = P(H, 2), he = M(W, true);
      S(W), S(O), de(() => {
        pe(O, "title", o(I).about), Un(H, o(i).on[o(I).id]), te(he, o(I).label);
      }), J("change", H, (ge) => a(o(I).id, ge.currentTarget.checked)), V(T, O);
    }), S(f), S(h);
    var v = P(h, 2), y = P(M(v), 2), m = M(y);
    lt(m, 21, () => or, (T) => T.id, (T, I) => {
      var O = l1(), H = M(O, true);
      S(O);
      var W = {};
      de(() => {
        te(H, o(I).label), W !== (W = o(I).id) && (O.value = (O.__value = o(I).id) ?? "");
      }), V(T, O);
    }), S(m);
    var k;
    Oo(m), vn(2), S(y), S(v);
    var x = P(v, 2), b = P(M(x), 2);
    lt(b, 21, () => xo, (T) => T.value, (T, I) => {
      var O = c1(), H = M(O);
      $t(H);
      var W = P(H);
      S(O), de(() => {
        Un(H, o(i).level === o(I).value), te(W, ` ${o(I).label ?? ""}`);
      }), J("change", H, () => c(o(I).label)), V(T, O);
    }), S(b), S(x);
    var A = P(x, 2), L = P(M(A), 2), E = M(L), N = P(E, 2);
    S(L), S(A), S(u), de(() => {
      var _a2, _b2, _c;
      k !== (k = (_a2 = or[K.tileSet]) == null ? void 0 : _a2.id) && (m.value = (m.__value = (_b2 = or[K.tileSet]) == null ? void 0 : _b2.id) ?? "", _s(m, (_c = or[K.tileSet]) == null ? void 0 : _c.id));
    }), J("change", m, (T) => void Bt.dispatch("tile-set.set", {
      source: "panel",
      args: {
        set: T.currentTarget.value
      }
    })), J("click", E, n), J("click", N, r), V(t, u), xt();
  }
  tn([
    "change",
    "click"
  ]);
  var f1 = ne("<span> </span>"), h1 = ne('<div data-panel-body="speed"><section class="group"><h3 class="group-title">Speed</h3> <label class="indent speed svelte-pp38xc"><span class="name"> </span> <span class="rate svelte-pp38xc" title="Simulation steps a second"> </span> <kbd title="Its key" class="svelte-pp38xc"> </kbd> <input type="range" min="0" step="1" class="svelte-pp38xc"/> <span class="notches svelte-pp38xc" aria-hidden="true"></span></label></section> <label class="pause svelte-pp38xc"><input type="checkbox"/> Pause <kbd class="svelte-pp38xc">0</kbd></label></div>');
  function p1(t, e) {
    St(e, true);
    const n = ce(() => Bi(K.speedId)), r = ce(() => ar.indexOf(o(n))), i = (N) => {
      const T = ar[N];
      T && T.id !== K.speedId && Bt.dispatch(`sim.speed.${T.id}`, {
        source: "panel"
      });
    }, a = () => void Bt.dispatch("sim.toggle-pause", {
      source: "panel"
    });
    var c = h1(), u = M(c), h = P(M(u), 2), f = M(h), v = M(f, true);
    S(f);
    var y = P(f, 2), m = M(y);
    S(y);
    var k = P(y, 2), x = M(k, true);
    S(k);
    var b = P(k, 2);
    $t(b);
    var A = P(b, 2);
    lt(A, 23, () => ar, (N) => N.id, (N, T, I) => {
      var O = f1();
      let H;
      var W = M(O, true);
      S(O), de(() => {
        pe(O, "title", o(T).label), H = tt(O, 1, "svelte-pp38xc", null, H, {
          on: o(I) === o(r)
        }), te(W, o(T).key);
      }), V(N, O);
    }), S(A), S(h), S(u);
    var L = P(u, 2), E = M(L);
    $t(E), vn(2), S(L), S(c), de((N) => {
      te(v, o(n).label), te(m, `${N ?? ""} steps/s`), te(x, o(n).key), pe(b, "max", ar.length - 1), Hn(b, o(r)), pe(b, "aria-valuetext", o(n).label), Un(E, K.simPaused);
    }, [
      () => Math.round(Vu(o(n)))
    ]), J("input", b, (N) => i(Number(N.currentTarget.value))), J("change", E, a), V(t, c), xt();
  }
  tn([
    "input",
    "change"
  ]);
  const m1 = [
    "Crime",
    "Pollution",
    "Housing costs",
    "Taxes",
    "Traffic",
    "Unemployment",
    "Fires"
  ], g1 = [
    "Village",
    "Town",
    "City",
    "Capital",
    "Metropolis",
    "Megalopolis"
  ], v1 = [
    "Easy",
    "Medium",
    "Hard"
  ], Cu = (t) => (t == null ? void 0 : t.value) ?? Number(t);
  function y1() {
    var _a2;
    K.evaluationRevision, K.cityPop, K.cityScore;
    const t = ((_a2 = K.attachedSimulator) == null ? void 0 : _a2.micropolis) ?? null;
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
        name: m1[a] ?? `Problem ${a}`,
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
      cityClass: g1[Cu(t.cityClass)] ?? "",
      gameLevel: v1[Cu(t.gameLevel)] ?? "",
      score: t.cityScore,
      scoreChange: t.cityScoreDelta
    };
  }
  var b1 = ne("<dt> </dt> <dd> </dd>", 1), w1 = ne('<dl class="rows"></dl>'), k1 = ne('<p class="none">No complaints yet.</p>'), _1 = ne('<div data-panel-body="evaluation"><section class="group"><h3 class="group-title">Public opinion</h3> <p class="question indent">Is the mayor doing a good job?</p> <dl class="rows"><dt>Yes</dt> <dd> </dd> <dt>No</dt> <dd> </dd></dl></section> <section class="group"><h3 class="group-title">Worst problems</h3> <!></section> <section class="group"><h3 class="group-title">Statistics</h3> <dl class="rows"><dt>Population</dt> <dd> </dd> <dt>Net migration</dt> <dd> </dd> <dt>Assessed value</dt> <dd> </dd> <dt>Category</dt> <dd> </dd> <dt>Game level</dt> <dd> </dd></dl></section> <section class="group"><h3 class="group-title">Score</h3> <dl class="rows"><dt>Overall</dt> <dd> </dd> <dt>Annual change</dt> <dd> </dd></dl></section></div>');
  function S1(t, e) {
    St(e, true);
    const n = ce(y1);
    var r = _1(), i = M(r), a = P(M(i), 4), c = P(M(a), 2), u = M(c);
    S(c);
    var h = P(c, 4), f = M(h);
    S(h), S(a), S(i);
    var v = P(i, 2), y = P(M(v), 2);
    {
      var m = (ve) => {
        var xe = w1();
        lt(xe, 21, () => o(n).problems, (ue) => ue.name, (ue, se) => {
          var z = b1(), be = yt(z), Pe = M(be, true);
          S(be);
          var _e = P(be, 2), q = M(_e);
          S(_e), de(() => {
            te(Pe, o(se).name), te(q, `${o(se).percent ?? ""}%`);
          }), V(ue, z);
        }), S(xe), V(ve, xe);
      }, k = (ve) => {
        var xe = k1();
        V(ve, xe);
      };
      Re(y, (ve) => {
        o(n).problems.length ? ve(m) : ve(k, -1);
      });
    }
    S(v);
    var x = P(v, 2), b = P(M(x), 2), A = P(M(b), 2), L = M(A, true);
    S(A);
    var E = P(A, 4);
    let N;
    var T = M(E, true);
    S(E);
    var I = P(E, 4), O = M(I, true);
    S(I);
    var H = P(I, 4), W = M(H, true);
    S(H);
    var he = P(H, 4), ge = M(he, true);
    S(he), S(b), S(x);
    var ke = P(x, 2), ee = P(M(ke), 2), fe = P(M(ee), 2), Ce = M(fe, true);
    S(fe);
    var me = P(fe, 4);
    let We;
    var oe = M(me, true);
    S(me), S(ee), S(ke), S(r), de((ve, xe, ue, se, z) => {
      te(u, `${o(n).yes ?? ""}%`), te(f, `${o(n).no ?? ""}%`), te(L, ve), N = tt(E, 1, "", null, N, {
        positive: o(n).migration > 0,
        negative: o(n).migration < 0
      }), te(T, xe), te(O, ue), te(W, o(n).cityClass), te(ge, o(n).gameLevel), te(Ce, se), We = tt(me, 1, "", null, We, {
        positive: o(n).scoreChange > 0,
        negative: o(n).scoreChange < 0
      }), te(oe, z);
    }, [
      () => us(o(n).population),
      () => vu(o(n).migration),
      () => Dr(o(n).assessedValue),
      () => us(o(n).score),
      () => vu(o(n).scoreChange)
    ]), V(t, r), xt();
  }
  const hs = [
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
  ], x1 = {
    ten: "10 years",
    "hundred-twenty": "120 years"
  }, T1 = {
    ten: 0,
    "hundred-twenty": 1
  }, Ru = [
    "res",
    "com",
    "ind"
  ];
  function E1(t) {
    var _a2;
    K.historyRevision, K.cityTime;
    const e = ((_a2 = K.attachedSimulator) == null ? void 0 : _a2.micropolis) ?? null;
    if (!e) return [];
    const n = /* @__PURE__ */ new Map();
    for (const a of hs) {
      const c = e.getHistorySeries(a.type, T1[t]);
      n.set(a.id, c.slice().reverse());
    }
    const r = Math.max(...Ru.flatMap((a) => n.get(a))), i = r > 128 ? 128 / r : 1;
    return hs.map((a) => {
      const c = Ru.includes(a.id) ? i : 1;
      return {
        info: a,
        values: n.get(a.id).map((u) => Math.max(0, Math.min(255, u * c)) / 256)
      };
    });
  }
  var A1 = lr('<line x1="0" stroke="#a0a0a0" stroke-width="0.5" vector-effect="non-scaling-stroke"></line>'), P1 = lr('<polyline fill="none" stroke-width="2" vector-effect="non-scaling-stroke"></polyline>'), M1 = ne('<label class="svelte-13wj123"><input type="radio" name="graph-scale"/> </label>'), C1 = ne('<span class="shown-count svelte-13wj123"> </span>'), R1 = ne('<label class="key svelte-13wj123"><input type="checkbox"/> <span class="swatch svelte-13wj123"></span> </label>'), I1 = ne('<div class="legend svelte-13wj123"></div>'), L1 = ne('<div class="graph svelte-13wj123" data-panel-body="graph"><svg preserveAspectRatio="none" role="img" aria-label="City history graph" class="svelte-13wj123"><rect fill="#bfbfbf"></rect><!><!></svg> <div role="separator" aria-orientation="horizontal" aria-label="Make the graph taller or shorter" title="Drag to make the graph taller or shorter; double-click for its own height"></div> <div class="scales svelte-13wj123" role="radiogroup" aria-label="Time span"></div> <button type="button" class="fold svelte-13wj123"><span aria-hidden="true">\u25B8</span> Histories <!></button> <!></div>');
  function O1(t, e) {
    var _a2;
    St(e, true);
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
      const fe = ee.currentTarget, Ce = fe.closest(".body");
      if (!Ce) return;
      ee.preventDefault(), fe.setPointerCapture(ee.pointerId), R(n, true);
      const me = ee.clientY, We = Ce.getBoundingClientRect().height, oe = (xe) => ei("graph", We + (xe.clientY - me)), ve = () => {
        R(n, false), fe.removeEventListener("pointermove", oe), fe.removeEventListener("pointerup", ve), fe.removeEventListener("pointercancel", ve);
      };
      fe.addEventListener("pointermove", oe), fe.addEventListener("pointerup", ve), fe.addEventListener("pointercancel", ve);
    }
    let u = X("ten"), h = Ot({
      res: true,
      com: true,
      ind: true,
      money: true,
      crime: true,
      pollution: true
    });
    const f = ce(() => E1(o(u))), v = 240, y = 128;
    function m(ee) {
      const fe = ee.length > 1 ? v / (ee.length - 1) : v;
      return ee.map((Ce, me) => `${(me * fe).toFixed(1)},${(y - Ce * y).toFixed(1)}`).join(" ");
    }
    var k = L1(), x = M(k);
    pe(x, "viewBox", "0 0 240 128");
    var b = M(x);
    pe(b, "width", v), pe(b, "height", y);
    var A = P(b);
    lt(A, 16, () => [
      0.25,
      0.5,
      0.75
    ], (ee) => ee, (ee, fe) => {
      var Ce = A1();
      pe(Ce, "x2", v), de(() => {
        pe(Ce, "y1", y * fe), pe(Ce, "y2", y * fe);
      }), V(ee, Ce);
    });
    var L = P(A);
    lt(L, 17, () => o(f), (ee) => ee.info.id, (ee, fe) => {
      var Ce = Wn(), me = yt(Ce);
      {
        var We = (oe) => {
          var ve = P1();
          de((xe) => {
            pe(ve, "points", xe), pe(ve, "stroke", o(fe).info.colour);
          }, [
            () => m(o(fe).values)
          ]), V(oe, ve);
        };
        Re(me, (oe) => {
          h[o(fe).info.id] && oe(We);
        });
      }
      V(ee, Ce);
    }), S(x);
    var E = P(x, 2);
    let N;
    var T = P(E, 2);
    lt(T, 21, () => Object.entries(x1), ([ee, fe]) => ee, (ee, fe) => {
      var Ce = ce(() => xp(o(fe), 2));
      let me = () => o(Ce)[0], We = () => o(Ce)[1];
      var oe = M1(), ve = M(oe);
      $t(ve);
      var xe = P(ve);
      S(oe), de(() => {
        Hn(ve, me()), Un(ve, o(u) === me()), te(xe, ` ${We() ?? ""}`);
      }), J("change", ve, () => R(u, me(), true)), V(ee, oe);
    }), S(T);
    var I = P(T, 2), O = M(I);
    let H;
    var W = P(O, 2);
    {
      var he = (ee) => {
        var fe = C1(), Ce = M(fe);
        S(fe), de((me) => te(Ce, `${me ?? ""} of ${hs.length ?? ""} shown`), [
          () => hs.filter((me) => h[me.id]).length
        ]), V(ee, fe);
      };
      Re(W, (ee) => {
        o(i) && ee(he);
      });
    }
    S(I);
    var ge = P(I, 2);
    {
      var ke = (ee) => {
        var fe = I1();
        lt(fe, 21, () => hs, (Ce) => Ce.id, (Ce, me) => {
          var We = R1(), oe = M(We);
          $t(oe);
          var ve = P(oe, 2);
          let xe;
          var ue = P(ve);
          S(We), de(() => {
            Un(oe, h[o(me).id]), xe = At(ve, "", xe, {
              background: o(me).colour
            }), te(ue, ` ${o(me).label ?? ""}`);
          }), J("change", oe, (se) => h[o(me).id] = se.currentTarget.checked), V(Ce, We);
        }), S(fe), V(ee, fe);
      };
      Re(ge, (ee) => {
        o(i) || ee(ke);
      });
    }
    S(k), de(() => {
      N = tt(E, 1, "split svelte-13wj123", null, N, {
        active: o(n)
      }), pe(I, "aria-expanded", !o(i)), pe(I, "title", o(i) ? "Show the histories to choose from" : "Fold the histories away"), H = tt(O, 1, "chevron svelte-13wj123", null, H, {
        open: !o(i)
      });
    }), J("pointerdown", E, c), J("dblclick", E, () => ei("graph", null)), J("click", I, a), V(t, k), xt();
  }
  tn([
    "pointerdown",
    "dblclick",
    "change",
    "click"
  ]);
  var F1 = ne('<button type="button" class="text place svelte-61lacj" title="Go there"> </button>'), D1 = ne('<span class="text svelte-61lacj"> </span>'), N1 = ne('<li><span class="when svelte-61lacj"> </span> <!></li>'), U1 = ne('<ol class="svelte-61lacj"></ol>'), B1 = ne('<p class="none svelte-61lacj">No messages yet.</p>'), $1 = ne('<div class="messages svelte-61lacj" data-panel-body="messages"><!></div>');
  function W1(t, e) {
    St(e, true);
    const n = ce(() => [
      ...K.messageLog
    ].reverse());
    var r = $1(), i = M(r);
    {
      var a = (u) => {
        var h = U1();
        lt(h, 23, () => o(n), (f, v) => o(n).length - v, (f, v) => {
          var y = N1();
          let m;
          var k = M(y), x = M(k, true);
          S(k);
          var b = P(k, 2);
          {
            var A = (E) => {
              var N = F1(), T = M(N, true);
              S(N), de((I) => te(T, I), [
                () => ms(o(v).index)
              ]), J("click", N, () => K.panMapTo(o(v).x, o(v).y, true)), V(E, N);
            }, L = (E) => {
              var N = D1(), T = M(N, true);
              S(N), de((I) => te(T, I), [
                () => ms(o(v).index)
              ]), V(E, N);
            };
            Re(b, (E) => {
              o(v).x >= 0 && o(v).y >= 0 ? E(A) : E(L, -1);
            });
          }
          S(y), de((E) => {
            m = tt(y, 1, "svelte-61lacj", null, m, {
              important: o(v).important
            }), te(x, E);
          }, [
            () => Xl(o(v).month, o(v).year)
          ]), V(f, y);
        }), S(h), V(u, h);
      }, c = (u) => {
        var h = B1();
        V(u, h);
      };
      Re(i, (u) => {
        o(n).length ? u(a) : u(c, -1);
      });
    }
    S(r), V(t, r), xt();
  }
  tn([
    "click"
  ]);
  const z1 = "" + new URL("../assets/tilessm.CqZprp4v.png", import.meta.url).href;
  var H1 = ne("<option> </option>"), q1 = ne('<span class="swatch svelte-6tafd5" title="Falling"></span>'), V1 = ne('<span class="swatch svelte-6tafd5" title="More of it, more of these pixels"></span> <!>', 1), Y1 = ne('<div data-panel-body="map" class="map-panel svelte-6tafd5"><label class="choose svelte-6tafd5"><span>Overlay:</span> <button type="button" class="pie-button svelte-6tafd5" title="Choose an overlay from a pie menu" aria-label="Choose an overlay from a pie menu">\u{1F967}</button> <select class="svelte-6tafd5"><option>None</option><!></select> <!></label> <div class="map svelte-6tafd5" role="img" aria-label="The whole city; press or drag to move the map there"><canvas></canvas> <canvas class="over svelte-6tafd5"></canvas></div></div> <!>', 1);
  function j1(t, e) {
    St(e, true);
    const n = oi({
      count: 10,
      first: 0,
      clockwise: true,
      label: "Overlay",
      note: `Point to see one on the map,
let go to keep it`
    }, [
      ...uo.slice(0, 5).map((j) => ({
        label: j.label,
        about: j.about,
        action: `overlay:${j.id}`
      })),
      {
        label: "None",
        about: "Just the city",
        action: "overlay:"
      },
      ...uo.slice(5).map((j) => ({
        label: j.label,
        about: j.about,
        action: `overlay:${j.id}`
      }))
    ]);
    let r = X(null);
    pt(() => {
      if (o(r)) return Mo();
    });
    let i = X(true), a = "";
    function c(j) {
      ko(j), is(typeof (j == null ? void 0 : j.action) == "string" ? j.action.replace(/^overlay:/, "") : a);
    }
    function u(j) {
      a = sr.id, j.preventDefault(), j.currentTarget.setPointerCapture(j.pointerId), R(i, true), R(r, {
        x: j.clientX,
        y: j.clientY
      }, true);
    }
    function h(j) {
      if (j.key !== "Enter" && j.key !== " ") return;
      j.preventDefault();
      const Se = j.currentTarget.getBoundingClientRect();
      a = sr.id, R(i, false), R(r, {
        x: Se.left + Se.width / 2,
        y: Se.top + Se.height / 2
      }, true);
    }
    function f(j, Se) {
      R(r, null), _o(), typeof (Se == null ? void 0 : Se.action) == "string" && is(Se.action.replace(/^overlay:/, ""));
    }
    function v() {
      R(r, null), is(a), So();
    }
    const y = 3, m = 1023, k = 250, x = 100;
    let b = X(null), A = X(null), L = X(null), E = X(120), N = X(100), T = X(Ot({
      left: 0,
      top: 0,
      width: 0,
      height: 0
    }));
    const I = ce(() => Xo(sr.id));
    let O = null, H = 0, W = null;
    async function he() {
      const j = new Image();
      j.src = z1, await j.decode();
      const Se = document.createElement("canvas");
      Se.width = j.width, Se.height = j.height;
      const ze = Se.getContext("2d");
      ze.drawImage(j, 0, 0);
      const Ve = new Uint32Array(ze.getImageData(0, 0, j.width, j.height).data.buffer);
      H = Math.floor(j.height / y), O = new Uint32Array(H * y * y);
      for (let ct = 0; ct < H; ct++) for (let mt = 0; mt < y; mt++) for (let Me = 0; Me < y; Me++) O[ct * 9 + mt * y + Me] = Ve[(ct * y + mt) * j.width + Me];
    }
    function ge() {
      const j = K.memory.mapU16, Se = K.memory.bounds();
      if (!j || !Se || !O || !o(A)) return;
      (Se.w !== o(E) || Se.h !== o(N)) && (R(E, Se.w, true), R(N, Se.h, true));
      const ze = o(E) * y, Ve = o(N) * y;
      (!W || W.width !== ze || W.height !== Ve) && (W = new ImageData(ze, Ve));
      const ct = new Uint32Array(W.data.buffer);
      for (let mt = 0; mt < o(E); mt++) for (let Me = 0; Me < o(N); Me++) {
        let we = j[mt * o(N) + Me] & m;
        we >= H && (we = 0);
        const rt = we * 9, jt = Me * y * ze + mt * y;
        for (let vt = 0; vt < y; vt++) for (let Gt = 0; Gt < y; Gt++) ct[jt + vt * ze + Gt] = O[rt + vt * y + Gt];
      }
      (o(A).width !== ze || o(A).height !== Ve) && (o(A).width = ze, o(A).height = Ve, ke()), o(A).getContext("2d").putImageData(W, 0, 0);
    }
    function ke() {
      if (!o(b) || !o(A) || !o(L) || !o(A).width) return;
      const j = o(b).getBoundingClientRect(), Se = Math.min(j.width / o(A).width, j.height / o(A).height), ze = o(A).width * Se, Ve = o(A).height * Se;
      R(T, {
        left: (j.width - ze) / 2,
        top: (j.height - Ve) / 2,
        width: ze,
        height: Ve
      }, true), R(xe, Se < 1);
      const ct = window.devicePixelRatio || 1, mt = Math.max(1, Math.round(ze * ct)), Me = Math.max(1, Math.round(Ve * ct));
      (o(L).width !== mt || o(L).height !== Me) && (o(L).width = mt, o(L).height = Me), ve();
    }
    let ee = null, fe = null, Ce = null, me = 2654435769;
    function We() {
      return me ^= me << 13, me ^= me >>> 17, me ^= me << 5, (me >>> 0) / 4294967296;
    }
    function oe() {
      var _a2;
      const j = (_a2 = K.simulator) == null ? void 0 : _a2.micropolis;
      if (!o(I) || !(j == null ? void 0 : j.getDataMap)) {
        ee = null;
        return;
      }
      const Se = j.getDataMap(o(I).which);
      (Se == null ? void 0 : Se.data) && (fe = {
        data: [],
        blockSize: Se.blockSize,
        width: Se.width,
        height: Se.height
      }, ee = R0(o(I), Se));
    }
    function ve() {
      if (!o(L) || !o(L).width) return;
      const j = o(L).getContext("2d"), Se = o(L).width, ze = o(L).height;
      if (j.clearRect(0, 0, Se, ze), o(I) && ee && fe) {
        (!Ce || Ce.width !== Se || Ce.height !== ze) && (Ce = new ImageData(Se, ze));
        const jt = new Uint32Array(Ce.data.buffer);
        jt.fill(0);
        const vt = Mu(o(I).color), Gt = Mu(o(I).negative ?? o(I).color), Wt = fe.blockSize, qt = fe.height, Ze = o(E) / Se, nn = o(N) / ze;
        for (let yn = 0; yn < ze; yn++) {
          const Qt = Math.floor((yn + 0.5) * nn / Wt), bn = yn * Se;
          for (let Xt = 0; Xt < Se; Xt++) {
            const wn = Math.floor((Xt + 0.5) * Ze / Wt), kn = ee[wn * qt + Qt];
            kn !== 0 && We() < Math.abs(kn) * I0 && (jt[bn + Xt] = kn > 0 ? vt : Gt);
          }
        }
        j.putImageData(Ce, 0, 0);
      }
      const Ve = K.mapView;
      if (Ve.w <= 0) return;
      const ct = Se / o(E), mt = ze / o(N), Me = window.devicePixelRatio || 1, we = (Ve.x - Ve.w / 2) * ct, rt = (Ve.y - Ve.h / 2) * mt;
      j.lineWidth = 2 * Me, j.strokeStyle = "rgba(0, 0, 0, 0.7)", j.strokeRect(we + Me, rt + Me, Ve.w * ct, Ve.h * mt), j.lineWidth = 1.5 * Me, j.strokeStyle = "#ffffff", j.strokeRect(we, rt, Ve.w * ct, Ve.h * mt);
    }
    pt(() => {
      K.mapView, ve();
    }), pt(() => {
      K.mapRevision, ge(), oe();
    }), pt(() => {
      sr.id, oe(), ve();
    });
    let xe = X(false);
    pt(() => {
      const j = K.quake;
      if (!(!j.strength || !o(b))) return ql(o(b), j.strength, j.at);
    }), Hr(() => {
      const j = new ResizeObserver(ke);
      o(b) && j.observe(o(b));
      let Se = 0, ze = 0;
      return he().then(() => {
        ge(), oe(), ke(), Se = window.setInterval(() => {
          ge(), oe();
        }, k), ze = window.setInterval(() => {
          o(I) && ve();
        }, x);
      }), () => {
        clearInterval(Se), clearInterval(ze), j.disconnect();
      };
    });
    function ue(j) {
      if (!o(b) || o(T).width <= 0) return null;
      const Se = o(b).getBoundingClientRect(), ze = (j.clientX - Se.left - o(T).left) / o(T).width * o(E), Ve = (j.clientY - Se.top - o(T).top) / o(T).height * o(N);
      return [
        Math.max(0, Math.min(o(E), ze)),
        Math.max(0, Math.min(o(N), Ve))
      ];
    }
    function se(j) {
      j.preventDefault();
      const Se = Math.exp(-j.deltaY * (j.deltaMode === 1 ? 0.05 : 15e-4)), ze = Math.max(0.8, Math.min(1.25, Se));
      Bt.dispatch(ze > 1 ? "view.zoom-in" : "view.zoom-out", {
        source: "panel",
        args: {
          factor: ze
        }
      });
    }
    let z = false;
    function be(j) {
      const Se = ue(j);
      Se && K.panMapTo(Se[0], Se[1]);
    }
    function Pe(j) {
      var _a2;
      j.button === 0 && (z = true, (_a2 = o(b)) == null ? void 0 : _a2.setPointerCapture(j.pointerId), be(j));
    }
    function _e(j) {
      z && be(j);
    }
    function q(j) {
      var _a2;
      z = false, (_a2 = o(b)) == null ? void 0 : _a2.releasePointerCapture(j.pointerId);
    }
    var Ae = Y1(), De = yt(Ae), Qe = M(De), Z = P(M(Qe), 2), U = P(Z, 2), Q = M(U);
    Q.value = Q.__value = "";
    var re = P(Q);
    lt(re, 17, () => uo, (j) => j.id, (j, Se) => {
      var ze = H1(), Ve = M(ze, true);
      S(ze);
      var ct = {};
      de(() => {
        te(Ve, o(Se).label), ct !== (ct = o(Se).id) && (ze.value = (ze.__value = o(Se).id) ?? "");
      }), V(j, ze);
    }), S(U);
    var Ie;
    Oo(U);
    var Le = P(U, 2);
    {
      var st = (j) => {
        var Se = V1(), ze = yt(Se);
        let Ve;
        var ct = P(ze, 2);
        {
          var mt = (Me) => {
            var we = q1();
            let rt;
            de(() => rt = At(we, "", rt, {
              background: o(I).negative
            })), V(Me, we);
          };
          Re(ct, (Me) => {
            o(I).negative && Me(mt);
          });
        }
        de(() => Ve = At(ze, "", Ve, {
          background: o(I).color
        })), V(j, Se);
      };
      Re(Le, (j) => {
        o(I) && j(st);
      });
    }
    S(Qe);
    var G = P(Qe, 2);
    let ae;
    var Y = M(G);
    let qe;
    on(Y, (j) => R(A, j), () => o(A));
    var Ne = P(Y, 2);
    let $e;
    on(Ne, (j) => R(L, j), () => o(L)), S(G), on(G, (j) => R(b, j), () => o(b)), S(De);
    var ot = P(De, 2);
    {
      var Je = (j) => {
        {
          let Se = ce(() => Co && o(i));
          Po(j, {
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
              return o(Se);
            },
            onchoose: f,
            oncancel: v,
            onhighlight: (ze, Ve) => c(Ve)
          });
        }
      };
      Re(ot, (j) => {
        o(r) && j(Je);
      });
    }
    de(() => {
      Ie !== (Ie = sr.id) && (U.value = (U.__value = sr.id) ?? "", _s(U, sr.id)), ae = At(G, "", ae, {
        "aspect-ratio": `${o(E) ?? ""} / ${o(N) ?? ""}`
      }), qe = tt(Y, 1, "city svelte-6tafd5", null, qe, {
        shrunk: o(xe)
      }), $e = At(Ne, "", $e, {
        left: `${o(T).left ?? ""}px`,
        top: `${o(T).top ?? ""}px`,
        width: `${o(T).width ?? ""}px`,
        height: `${o(T).height ?? ""}px`
      });
    }), J("pointerdown", Z, u), J("contextmenu", Z, (j) => j.preventDefault()), J("keydown", Z, h), J("change", U, (j) => is(j.currentTarget.value)), J("pointerdown", G, Pe), J("pointermove", G, _e), J("pointerup", G, q), Pn("pointercancel", G, q), Pn("wheel", G, se), V(t, Ae), xt();
  }
  tn([
    "pointerdown",
    "contextmenu",
    "keydown",
    "change",
    "pointermove",
    "pointerup"
  ]);
  var G1 = ne('<div class="sprite-smoke svelte-1mg280h"></div>'), X1 = ne('<div class="sprite-sheet svelte-1mg280h"></div>');
  function Nf(t, e) {
    St(e, true);
    const n = ce(() => $v(e.viewport, e.instance)), r = ce(() => No(e.instance.packId, e.instance.manifestId)), i = ce(() => {
      var _a2, _b2;
      return ((_a2 = o(r)) == null ? void 0 : _a2.frames.find((f) => f.index === e.instance.frame)) ?? ((_b2 = o(r)) == null ? void 0 : _b2.frames[0]);
    }), a = ce(() => e.instance.manifestId === Hl);
    var c = Wn(), u = yt(c);
    {
      var h = (f) => {
        var v = Wn(), y = yt(v);
        {
          var m = (x) => {
            var b = G1();
            let A;
            de(() => A = At(b, "", A, {
              left: `${o(n).bounds.x + o(n).bounds.w * 0.25}px`,
              top: `${o(n).bounds.y + o(n).bounds.h * 0.25}px`,
              width: `${o(n).bounds.w * 0.5}px`,
              height: `${o(n).bounds.h * 0.5}px`,
              "background-color": e.instance.tint ?? "#ffffff",
              opacity: e.instance.opacity ?? 0.7,
              "z-index": e.instance.zIndex ?? 50
            })), V(x, b);
          }, k = (x) => {
            var b = X1();
            let A;
            de(() => {
              var _a2, _b2;
              return A = At(b, "", A, {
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
            }), V(x, b);
          };
          Re(y, (x) => {
            o(a) ? x(m) : x(k, -1);
          });
        }
        V(f, v);
      };
      Re(u, (f) => {
        o(n) && o(r) && f(h);
      });
    }
    V(t, c), xt();
  }
  var K1 = ne('<div class="head svelte-1qhr7s7"><button type="button" class="step svelte-1qhr7s7" title="Earlier notice">\u2039</button> <span class="count svelte-1qhr7s7"> </span> <button type="button" class="step svelte-1qhr7s7" title="Later notice">\u203A</button> <span class="when svelte-1qhr7s7"> </span></div> <p class="text svelte-1qhr7s7"> </p>', 1), J1 = ne('<p class="none">No notices yet. Disasters and other news show here, with a view of the place.</p>'), Z1 = ne('<div class="sprites svelte-1qhr7s7" aria-hidden="true"></div>'), Q1 = ne('<span class="follow svelte-1qhr7s7"> </span>'), ek = ne('<div data-panel-body="notice" class="notice svelte-1qhr7s7"><!> <div><canvas aria-label="A live view of the place; press to take the map there" class="svelte-1qhr7s7"></canvas> <!> <!></div></div>');
  function tk(t, e) {
    St(e, true);
    const n = 16, r = 0, i = {
      23: r,
      42: 9,
      20: 18,
      21: 30,
      22: 30,
      41: 30
    }, a = 24, c = ce(() => Xn.current), u = ce(() => Xn.list.length), h = ce(() => Xn.index), f = ce(() => o(c) !== null && o(c).x >= 0 && o(c).y >= 0), v = ce(() => o(c) ? Q0(o(c)) : null), y = ce(() => o(v) === Li.monster ? "the monster" : o(v) === Li.tornado ? "the tornado" : o(v) === Li.helicopter ? "the helicopter" : null);
    let m = X(null), k = X(null), x = null, b = a, A = X(false);
    pt(() => {
      const z = o(c) ? i[o(c).index] ?? a : a;
      R(A, z === r), o(A) || (b = z), O(), H();
    });
    let L = {
      x: 0,
      y: 0
    }, E = X(false), N = X(null);
    const T = ce(() => o(N) ? gs() : []);
    function I() {
      if (o(v) === null) return null;
      const z = gs().find((q) => q.id.startsWith(`engine-${o(v)}-`));
      if (!z) return null;
      const be = No(z.packId, z.manifestId), Pe = (be == null ? void 0 : be.frameWidth) ?? 0, _e = (be == null ? void 0 : be.frameHeight) ?? 0;
      return [
        (z.worldX - (z.xHot ?? 0) + Pe / 2) / n,
        (z.worldY - (z.yHot ?? 0) + _e / 2) / n
      ];
    }
    function O() {
      var _a2;
      if (!x || !o(k)) return;
      const z = o(k).getBoundingClientRect();
      if (z.width <= 0 || z.height <= 0) return;
      const be = window.devicePixelRatio || 1;
      if (o(A)) {
        const q = (_a2 = K.simulator) == null ? void 0 : _a2.micropolisengine, Ae = (q == null ? void 0 : q.WORLD_W) ?? 120, De = (q == null ? void 0 : q.WORLD_H) ?? 100;
        b = Math.min(z.width / Ae, z.height / De);
      }
      const Pe = Math.round(z.width * be), _e = Math.round(z.height * be);
      (o(k).width !== Pe || o(k).height !== _e) && (o(k).width = Pe, o(k).height = _e), x.setScreenSize(z.width, z.height, be, false), x.zoomTo(b * be / (x.atlasTileWidth * 4)), Or(x, false);
    }
    function H() {
      const z = K.simulator;
      if (!x || !z || !o(f) || !o(c) || !z.syncMapViews()) return;
      x.mapData = z.mapData, x.mopData = z.mopData;
      const be = I();
      R(E, be !== null);
      const Pe = z.micropolisengine;
      L = be ? {
        x: be[0],
        y: be[1]
      } : o(A) && Pe ? {
        x: Pe.WORLD_W / 2,
        y: Pe.WORLD_H / 2
      } : {
        x: o(c).x + 0.5,
        y: o(c).y + 0.5
      }, x.panTo(L.x, L.y), x.render();
      const _e = o(k).getBoundingClientRect(), q = b / n, Ae = L.x * n, De = L.y * n;
      R(N, {
        zoom: q,
        tileWidth: 1,
        tileHeight: 1,
        worldPixelToScreen: ([Qe, Z]) => [
          (Qe - Ae) * q + _e.width / 2,
          (Z - De) * q + _e.height / 2
        ]
      }, true);
    }
    let W = Xn.list.length;
    pt(() => {
      const z = Xn.list;
      z.length > W && z.slice(W).some(e1) ? Xn.newest() : z.length > W && Xn.following && Xn.hold(W - 1), W = z.length;
    }), pt(() => {
      const z = K.quake;
      if (!(!z.strength || !o(m))) return ql(o(m), z.strength, z.at);
    }), Hr(() => {
      let z = 0, be = 0, Pe = false;
      const _e = new ResizeObserver(() => {
        O(), H();
      });
      o(m) && _e.observe(o(m));
      let q = false;
      async function Ae() {
        const Qe = K.simulator, Z = Qe == null ? void 0 : Qe.micropolisengine;
        if (!o(k) || !Qe || !Z || !Qe.syncMapViews()) return;
        q = true;
        const U = Qu(o(k), {
          prefer: [
            "canvas"
          ]
        });
        U && (await U.renderer.initialize(o(k), U.context, Qe.mapData, Qe.mopData, Z.WORLD_W, Z.WORLD_H, n, n, [
          Ed
        ]), !Pe && (x = U.renderer, O()));
      }
      const De = (Qe) => {
        !x && !q && Ae(), x && Qe - be > 50 && (be = Qe, H()), z = requestAnimationFrame(De);
      };
      return z = requestAnimationFrame(De), () => {
        Pe = true, cancelAnimationFrame(z), _e.disconnect();
      };
    });
    function he() {
      K.panMapTo(L.x, L.y, true);
    }
    function ge(z) {
      z.preventDefault(), R(A, false), b = Math.max(2, Math.min(64, b * (z.deltaY > 0 ? 0.9 : 1.1))), O(), H();
    }
    var ke = ek(), ee = M(ke);
    {
      var fe = (z) => {
        var be = K1(), Pe = yt(be), _e = M(Pe), q = P(_e, 2), Ae = M(q);
        S(q);
        var De = P(q, 2), Qe = P(De, 2), Z = M(Qe, true);
        S(Qe), S(Pe);
        var U = P(Pe, 2), Q = M(U, true);
        S(U), de((re, Ie) => {
          _e.disabled = o(h) <= 0, te(Ae, `${o(h) + 1} of ${o(u) ?? ""}`), De.disabled = o(h) >= o(u) - 1, te(Z, re), te(Q, Ie);
        }, [
          () => Xl(o(c).month, o(c).year),
          () => ms(o(c).index)
        ]), J("click", _e, () => Xn.previous()), J("click", De, () => Xn.next()), V(z, be);
      }, Ce = (z) => {
        var be = J1();
        V(z, be);
      };
      Re(ee, (z) => {
        o(c) ? z(fe) : z(Ce, -1);
      });
    }
    var me = P(ee, 2);
    let We;
    var oe = M(me);
    on(oe, (z) => R(k, z), () => o(k));
    var ve = P(oe, 2);
    {
      var xe = (z) => {
        var be = Z1();
        lt(be, 21, () => o(T), (Pe) => Pe.id, (Pe, _e) => {
          Nf(Pe, {
            get instance() {
              return o(_e);
            },
            get viewport() {
              return o(N);
            }
          });
        }), S(be), V(z, be);
      };
      Re(ve, (z) => {
        o(N) && z(xe);
      });
    }
    var ue = P(ve, 2);
    {
      var se = (z) => {
        var be = Q1(), Pe = M(be, true);
        S(be), de((_e) => te(Pe, _e), [
          () => o(E) ? `Following ${o(y)}` : `${o(y)[0].toUpperCase()}${o(y).slice(1)} is gone`
        ]), V(z, be);
      };
      Re(ue, (z) => {
        o(y) && z(se);
      });
    }
    S(me), on(me, (z) => R(m, z), () => o(m)), S(ke), de(() => We = tt(me, 1, "view svelte-1qhr7s7", null, We, {
      hidden: !o(f)
    })), J("pointerdown", oe, he), Pn("wheel", oe, ge), V(t, ke), xt();
  }
  tn([
    "click",
    "pointerdown"
  ]);
  var nk = ne("<option> </option>"), rk = ne('<select class="voice svelte-gb7ov"><option> </option><!></select>');
  function ik(t, e) {
    St(e, true);
    let n = It(e, "sample", 3, ""), r = It(e, "yours", 3, false);
    Hr(qr);
    function i(h) {
      r() ? Hm(h) : $m(h), speechSynthesis.cancel();
      const f = n() || (r() ? "This is how you will sound." : "This is how the Machine Room will sound.");
      speechSynthesis.speak(r() ? Vm(f) : vs(f));
    }
    var a = Wn(), c = yt(a);
    {
      var u = (h) => {
        var f = rk(), v = M(f), y = M(v);
        S(v), v.value = v.__value = "";
        var m = P(v);
        lt(m, 17, () => Pt.voices, (x) => x.voiceURI, (x, b) => {
          var A = nk(), L = M(A);
          S(A);
          var E = {};
          de(() => {
            te(L, `${o(b).name ?? ""}${o(b).localService ? "" : " (online)"}`), E !== (E = o(b).name) && (A.value = (A.__value = o(b).name) ?? "");
          }), V(x, A);
        }), S(f);
        var k;
        Oo(f), de((x) => {
          pe(f, "aria-label", r() ? "Your voice" : "Voice"), pe(f, "title", r() ? "The voice that says what you type, when the machine reads aloud" : "The voice the Machine Room speaks with, on every page"), te(y, `Default (${x ?? ""})`), k !== (k = r() ? Pt.you : Pt.name) && (f.value = (f.__value = r() ? Pt.you : Pt.name) ?? "", _s(f, r() ? Pt.you : Pt.name));
        }, [
          () => r() ? zm() : Wm()
        ]), J("change", f, (x) => i(x.currentTarget.value)), V(h, f);
      };
      Re(c, (h) => {
        Pt.voices.length && h(u);
      });
    }
    V(t, a), xt();
  }
  tn([
    "change"
  ]);
  var sk = ne('<label class="svelte-1vahjyp"> <input type="range" class="svelte-1vahjyp"/> <output class="svelte-1vahjyp"> </output></label>'), ok = ne('<span class="tone svelte-1vahjyp" role="group" aria-label="Volume, speed and pitch"></span>');
  function ak(t, e) {
    St(e, false), Hr(qr);
    const n = Object.keys(ii);
    function r() {
      const a = speechSynthesis.speaking || speechSynthesis.pending;
      a && speechSynthesis.cancel();
      const c = () => speechSynthesis.speak(vs("This is how the Machine Room will sound."));
      a ? setTimeout(c, 30) : c();
    }
    qu();
    var i = ok();
    lt(i, 5, () => n, (a) => a, (a, c) => {
      const u = Tp(() => ii[o(c)]);
      var h = sk(), f = M(h), v = P(f);
      $t(v);
      var y = P(v, 2), m = M(y, true);
      S(y), S(h), de((k) => {
        pe(h, "title", `${o(u).label ?? ""} of every voice, ${o(u).min ?? ""} to ${o(u).max ?? ""}; ${o(u).normal ?? ""} is normal. Double-click to set it back.`), te(f, `${o(u).label ?? ""} `), pe(v, "min", o(u).min), pe(v, "max", o(u).max), pe(v, "step", o(u).step), Hn(v, Pt[o(c)]), te(m, k);
      }, [
        () => Pt[o(c)].toFixed(2)
      ]), J("input", v, (k) => qc(o(c), Number(k.currentTarget.value))), J("change", v, r), J("dblclick", v, () => {
        qc(o(c), o(u).normal), r();
      }), V(a, h);
    }), S(i), V(t, i), xt();
  }
  tn([
    "input",
    "change",
    "dblclick"
  ]);
  var lk = ne('<span class="status svelte-2nsgm5"> </span>'), ck = ne(`<div class="sound-settings" data-part="sound-settings" data-panel-body="sound" role="group" aria-label="Sound and speech"><section class="group"><h3 class="group-title">Effects</h3> <div class="indent stack svelte-2nsgm5"><label class="check svelte-2nsgm5"><input type="checkbox"/> Play sound effects</label> <label title="Polite Canadian sorrow: off, a refusal is a quiet boop instead"><input type="checkbox"/> Say "Sorry" when a tool can't</label> <label><span>Volume:</span> <input type="range" min="0" max="1" step="0.05" class="svelte-2nsgm5"/></label></div></section> <section class="group"><h3 class="group-title">Speech</h3> <div class="indent stack svelte-2nsgm5"><label class="check svelte-2nsgm5"><input type="checkbox"/> Speak names of tools and pie items</label> <label><span>Disabled items:</span> <input type="range" min="0" max="1" step="0.05" title="How loud the names of items you cannot choose are" class="svelte-2nsgm5"/></label> <fieldset class="source svelte-2nsgm5"><legend class="svelte-2nsgm5">Spoken with:</legend> <label class="check indent svelte-2nsgm5"><input type="radio" name="speech-source" value="custom"/> Recordings, else the synthesizer</label> <label class="check indent svelte-2nsgm5"><input type="radio" name="speech-source" value="synth"/> The synthesizer only</label></fieldset> <div class="try indent svelte-2nsgm5"><button type="button">Try it</button> <!></div></div></section> <section class="group"><h3 class="group-title">Voice</h3> <div class="indent stack voice svelte-2nsgm5"><!> <!></div></section></div>`);
  function uk(t, e) {
    St(e, false), qu();
    var n = ck(), r = M(n), i = P(M(r), 2), a = M(i), c = M(a);
    $t(c), vn(), S(a);
    var u = P(a, 2);
    let h;
    var f = M(u);
    $t(f), vn(), S(u);
    var v = P(u, 2);
    let y;
    var m = P(M(v), 2);
    $t(m), S(v), S(i), S(r);
    var k = P(r, 2), x = P(M(k), 2), b = M(x), A = M(b);
    $t(A), vn(), S(b);
    var L = P(b, 2);
    let E;
    var N = P(M(L), 2);
    $t(N), S(L);
    var T = P(L, 2), I = P(M(T), 2), O = M(I);
    $t(O), vn(), S(I);
    var H = P(I, 2), W = M(H);
    $t(W), vn(), S(H), S(T);
    var he = P(T, 2), ge = M(he), ke = P(ge, 2);
    {
      var ee = (oe) => {
        var ve = lk(), xe = M(ve, true);
        S(ve), de(() => te(xe, mr.last)), V(oe, ve);
      };
      Re(ke, (oe) => {
        mr.last && oe(ee);
      });
    }
    S(he), S(x), S(k);
    var fe = P(k, 2), Ce = P(M(fe), 2), me = M(Ce);
    ik(me, {
      sample: "Residential"
    });
    var We = P(me, 2);
    ak(We, {}), S(Ce), S(fe), S(n), de(() => {
      Un(c, Ut.effects), h = tt(u, 1, "check svelte-2nsgm5", null, h, {
        off: !Ut.effects
      }), Un(f, Ut.sorry), f.disabled = !Ut.effects, y = tt(v, 1, "slider svelte-2nsgm5", null, y, {
        off: !Ut.effects
      }), Hn(m, Ut.volume), m.disabled = !Ut.effects, Un(A, Ut.speech), E = tt(L, 1, "slider svelte-2nsgm5", null, E, {
        off: !Ut.speech
      }), Hn(N, Ut.disabledVolume), N.disabled = !Ut.speech, T.disabled = !Ut.speech, Un(O, Ut.speechSource === "custom"), Un(W, Ut.speechSource === "synth"), ge.disabled = !Ut.speech;
    }), J("change", c, (oe) => Gr({
      effects: oe.currentTarget.checked
    })), J("change", f, (oe) => Gr({
      sorry: oe.currentTarget.checked
    })), J("input", m, (oe) => Gr({
      volume: Number(oe.currentTarget.value)
    })), J("change", A, (oe) => Gr({
      speech: oe.currentTarget.checked
    })), J("input", N, (oe) => Gr({
      disabledVolume: Number(oe.currentTarget.value)
    })), J("change", O, () => Gr({
      speechSource: "custom"
    })), J("change", W, () => Gr({
      speechSource: "synth"
    })), J("click", ge, function(...oe) {
      ig == null ? void 0 : ig.apply(this, oe);
    }), V(t, n), xt();
  }
  tn([
    "change",
    "input",
    "click"
  ]);
  var dk = ne('<li class="svelte-3b2j92"><a target="_blank" rel="noopener" class="svelte-3b2j92"> </a> <span class="svelte-3b2j92"> </span></li>'), fk = ne('<section class="svelte-3b2j92"><h3 class="svelte-3b2j92"> </h3> <p class="for svelte-3b2j92"> </p> <ul class="svelte-3b2j92"></ul></section>'), hk = ne(`<div class="about svelte-3b2j92"><p class="lead svelte-3b2j92">Micropolis is SimCity's own simulator. Will Wright designed SimCity at Maxis in 1989; Electronic Arts released its code under the GPL in 2008,
		as Micropolis, for the One Laptop per Child project. Don Hopkins made this web edition: the engine compiled to WebAssembly, with pie menus,
		panels and speech.</p> <p class="credits svelte-3b2j92"><b>Simulation:</b> Will Wright. <b>Unix version, interface, multi-player:</b> Don Hopkins. <b>Code cleanup and documentation:</b> Albert Hofkamp. <b>Graphic and multi-player game design:</b> Tom Tjon a Loi. <b>Motherboard tiles:</b> Corey Jackson. <a href="/manual/credits.html" target="_blank" rel="noopener" class="svelte-3b2j92">Everyone else</a>.</p> <!> <p class="support svelte-3b2j92">Micropolis is free software. <a href="https://www.patreon.com/DonHopkins" target="_blank" rel="noopener noreferrer" class="svelte-3b2j92">Support its work on Patreon</a>.</p></div>`);
  function pk(t) {
    const e = "https://github.com/SimHacker/MicropolisCore", n = [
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
            href: `${e}/blob/main/skills/pie-menu-design/PRINCIPLES.md`,
            label: "Why pie menus work",
            about: "Fitts' law, direct manipulation, an interface to agency"
          },
          {
            href: `${e}/blob/main/skills/pie-menu-design/EXAMPLES.md`,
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
            href: e,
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
    var r = hk(), i = P(M(r), 4);
    lt(i, 1, () => n, (a) => a.title, (a, c) => {
      var u = fk(), h = M(u), f = M(h, true);
      S(h);
      var v = P(h, 2), y = M(v, true);
      S(v);
      var m = P(v, 2);
      lt(m, 5, () => o(c).links, (k) => k.href, (k, x) => {
        var b = dk(), A = M(b), L = M(A, true);
        S(A);
        var E = P(A, 2), N = M(E, true);
        S(E), S(b), de(() => {
          pe(A, "href", o(x).href), te(L, o(x).label), te(N, o(x).about);
        }), V(k, b);
      }), S(m), S(u), de(() => {
        te(f, o(c).title), te(y, o(c).for);
      }), V(a, u);
    }), vn(2), S(r), V(t, r);
  }
  var mk = ne('<label class="svelte-176qx86"><input type="radio" name="zap-edges"/> <span> <small class="svelte-176qx86"> </small></span></label>'), gk = ne('<div class="controls svelte-176qx86"><label class="slider svelte-176qx86"><span class="name">Flow: added at every tile, every step</span> <output class="svelte-176qx86"> </output> <button type="button" class="dice svelte-176qx86" aria-label="A random flow">\u{1F3B2}</button> <input type="range" step="1" class="svelte-176qx86"/> <span class="ends svelte-176qx86" aria-hidden="true"><span> </span><button type="button" class="svelte-176qx86">0</button><span> </span></span></label> <label class="slider svelte-176qx86"><span class="name">Tile map offset: shifts every tile number</span> <output class="svelte-176qx86"> </output> <button type="button" class="dice svelte-176qx86" aria-label="A random offset">\u{1F3B2}</button> <input type="range" min="0" step="1" class="svelte-176qx86"/></label> <label class="slider svelte-176qx86"><span class="name">Speed: steps each tick</span> <output class="svelte-176qx86"> </output> <span></span> <input type="range" min="1" step="1" class="svelte-176qx86"/></label> <fieldset class="edges svelte-176qx86"><legend>Edges</legend> <!></fieldset></div>'), vk = ne('<div><div class="head svelte-176qx86"><button type="button"> </button> <span class="about svelte-176qx86"> </span></div> <!></div>'), yk = ne('<button type="button" class="svelte-176qx86"> </button>'), bk = ne('<p class="said svelte-176qx86" role="status"> </p>'), wk = ne(`<div data-panel-body="egg"><p class="warn svelte-176qx86">Most of these change the city for good. Save it first in the City panel if you want it back.</p> <section class="group"><h3 class="group-title">Zap</h3> <!></section> <section class="group"><h3 class="group-title">Money</h3> <div class="row svelte-176qx86"><button type="button" class="fund svelte-176qx86">FUND</button> <span class="about svelte-176qx86">SimCity's own cheat, typed on its map: $10,000, and one time in four an earthquake to pay for it</span></div> <div class="gifts svelte-176qx86"></div></section> <section class="group"><h3 class="group-title">Mayhem</h3> <div class="row svelte-176qx86"><button type="button" class="svelte-176qx86">All Disasters</button> <span class="about svelte-176qx86">The monster, fire, flood, meltdown, tornado and earthquake, at once</span></div> <div class="row svelte-176qx86"><button type="button">Mega Earthquake</button> <span class="about svelte-176qx86">Rises, pounds and falls, scattering fires as it shakes; at full energy nothing solid is left. Press it again to stop it at once</span></div> <div class="quake svelte-176qx86"><label class="slider svelte-176qx86"><span class="name">Energy: how hard it shakes, and how much falls</span> <output class="svelte-176qx86"> </output> <span></span> <input type="range" min="1" max="10" step="1" class="svelte-176qx86"/></label> <label class="slider svelte-176qx86"><span class="name">Duration</span> <output class="svelte-176qx86"> </output> <span></span> <input type="range" min="3" max="30" step="1" class="svelte-176qx86"/></label></div></section> <!></div>`);
  function kk(t, e) {
    St(e, true);
    const n = (oe) => {
      var ve = gk(), xe = M(ve), ue = P(M(xe), 2), se = M(ue);
      S(ue);
      var z = P(ue, 2);
      Kn(z, (Ne, $e) => Jn == null ? void 0 : Jn(Ne, $e), () => "A random flow");
      var be = P(z, 2);
      $t(be);
      var Pe = P(be, 2), _e = M(Pe), q = M(_e);
      S(_e);
      var Ae = P(_e), De = P(Ae), Qe = M(De);
      S(De), S(Pe), S(xe);
      var Z = P(xe, 2), U = P(M(Z), 2), Q = M(U, true);
      S(U);
      var re = P(U, 2);
      Kn(re, (Ne, $e) => Jn == null ? void 0 : Jn(Ne, $e), () => "A random offset");
      var Ie = P(re, 2);
      $t(Ie), S(Z);
      var Le = P(Z, 2), st = P(M(Le), 2), G = M(st, true);
      S(st);
      var ae = P(st, 4);
      $t(ae), S(Le);
      var Y = P(Le, 2), qe = P(M(Y), 2);
      lt(qe, 17, () => xs, (Ne) => Ne.id, (Ne, $e) => {
        var ot = mk(), Je = M(ot);
        $t(Je);
        var j = P(Je, 2), Se = M(j, true), ze = P(Se), Ve = M(ze, true);
        S(ze), S(j), S(ot), de(() => {
          Un(Je, o(r).edges === o($e).id), te(Se, o($e).label), te(Ve, o($e).about);
        }), J("change", Je, () => c("egg.edges", {
          edges: o($e).id
        })), V(Ne, ot);
      }), S(Y), S(ve), de(() => {
        te(se, `${o(r).flow > 0 ? "+" : ""}${o(r).flow ?? ""}`), pe(be, "min", -_i), pe(be, "max", _i), Hn(be, o(r).flow), te(q, `\u2212${_i}`), te(Qe, `+${_i}`), te(Q, o(r).offset), pe(Ie, "max", as - 1), Hn(Ie, o(r).offset), te(G, o(r).steps), pe(ae, "max", Sd), Hn(ae, o(r).steps);
      }), J("click", z, h), J("input", be, (Ne) => c("egg.flow", {
        flow: Number(Ne.currentTarget.value)
      })), J("click", Ae, () => c("egg.flow", {
        flow: 0
      })), J("click", re, f), J("input", Ie, (Ne) => c("egg.offset", {
        offset: Number(Ne.currentTarget.value)
      })), J("input", ae, (Ne) => c("egg.steps", {
        steps: Number(Ne.currentTarget.value)
      })), V(oe, ve);
    };
    let r = X(Ot({
      ...bt
    }));
    pt(() => vy((oe) => R(r, oe, true))), pt(() => yy(K.simulator));
    let i = X("");
    const a = [
      "An apology.",
      "Nothing in physics can stop an earthquake halfway, and we regret any impression to the contrary. Press this button again while it shakes and the earthquake stops at once, as if nothing had happened, except for everything it broke and set on fire.",
      'We make this concession to reality for the sake of usability and accessibility. As Will Wright said of SimCity, "I just kind of optimized for game play."',
      "Any suggestion that a ruler who promises total annihilation, starts it, calls it off halfway and declares a great victory has anything to do with President Trump's war in Iran is fake news. Totally false. Very unfair. Many people are saying so. Nobody has ever stopped an earthquake better."
    ].join(`

`), c = async (oe, ve = {}) => {
      const xe = await Bt.dispatch(oe, {
        source: "panel",
        args: ve
      });
      R(i, xe.message ?? "", true);
    }, u = (oe) => c("egg.zap", {
      rule: oe
    }), h = () => c("egg.flow", {
      flow: Math.round((Math.random() * 2 - 1) * (Math.random() < 0.75 ? 4 : 100))
    }), f = () => c("egg.offset", {
      offset: Math.floor(Math.random() * as)
    });
    var v = wk(), y = P(M(v), 2), m = P(M(y), 2);
    lt(m, 17, () => _d, (oe) => oe.id, (oe, ve) => {
      const xe = ce(() => o(r).melting && o(r).rule === o(ve).id);
      var ue = vk(), se = M(ue), z = M(se), be = M(z, true);
      S(z);
      var Pe = P(z, 2), _e = M(Pe, true);
      S(Pe), S(se);
      var q = P(se, 2);
      {
        var Ae = (De) => {
          n(De);
        };
        Re(q, (De) => {
          o(xe) && De(Ae);
        });
      }
      S(ue), de(() => {
        tt(ue, 1, pr([
          "rule",
          {
            on: o(xe)
          }
        ]), "svelte-176qx86"), tt(z, 1, pr([
          "go",
          {
            stop: o(xe)
          }
        ]), "svelte-176qx86"), pe(z, "aria-label", o(xe) ? "Stop the zap and go back to simulating the city" : o(ve).label), te(be, o(xe) ? "Stop" : o(ve).label), te(_e, o(ve).about);
      }), J("click", z, () => o(xe) ? c("egg.stop") : u(o(ve).id)), V(oe, ue);
    }), S(y);
    var k = P(y, 2), x = P(M(k), 2), b = M(x);
    vn(2), S(x);
    var A = P(x, 2);
    lt(A, 20, () => Ty, (oe) => oe, (oe, ve) => {
      var xe = yk(), ue = M(xe);
      S(xe), Kn(xe, (se, z) => Jn == null ? void 0 : Jn(se, z), () => "No strings attached"), de((se) => te(ue, `+$${se ?? ""}`), [
        () => ve.toLocaleString()
      ]), J("click", xe, () => c("egg.money", {
        amount: ve
      })), V(oe, xe);
    }), S(A), S(k);
    var L = P(k, 2), E = P(M(L), 2), N = M(E);
    vn(2), S(E);
    var T = P(E, 2), I = M(T);
    vn(2), S(T);
    var O = P(T, 2), H = M(O), W = P(M(H), 2), he = M(W, true);
    S(W);
    var ge = P(W, 4);
    $t(ge), S(H);
    var ke = P(H, 2), ee = P(M(ke), 2), fe = M(ee);
    S(ee);
    var Ce = P(ee, 4);
    $t(Ce), S(ke), S(O), S(L);
    var me = P(L, 2);
    {
      var We = (oe) => {
        var ve = bk(), xe = M(ve, true);
        S(ve), de(() => te(xe, o(i))), V(oe, ve);
      };
      Re(me, (oe) => {
        o(i) && oe(We);
      });
    }
    S(v), de(() => {
      tt(I, 1, pr([
        "mega",
        {
          quaking: o(r).quaking
        }
      ]), "svelte-176qx86"), pe(I, "title", a), te(he, o(r).quakeEnergy), Hn(ge, o(r).quakeEnergy), te(fe, `${o(r).quakeSeconds ?? ""} s`), Hn(Ce, o(r).quakeSeconds);
    }), J("click", b, () => c("egg.fund")), J("click", N, () => c("egg.all-disasters")), J("click", I, () => c(o(r).quaking ? "egg.stop-quake" : "egg.mega-quake")), J("input", ge, (oe) => c("egg.quake-energy", {
      energy: Number(oe.currentTarget.value)
    })), J("input", Ce, (oe) => c("egg.quake-duration", {
      seconds: Number(oe.currentTarget.value)
    })), V(t, v), xt();
  }
  tn([
    "click",
    "input",
    "change"
  ]);
  const Xr = {
    map: {
      id: "map",
      title: "Map",
      about: "The whole city small, with overlays",
      body: j1
    },
    city: {
      id: "city",
      title: "City",
      about: "Save, load, download and start cities",
      body: J0
    },
    speed: {
      id: "speed",
      title: "Speed",
      about: "How fast time goes, and pause",
      body: p1
    },
    demand: {
      id: "demand",
      title: "Demand",
      about: "What the city wants built next",
      body: Md
    },
    budget: {
      id: "budget",
      title: "Budget",
      about: "Taxes and what the city spends",
      body: ow
    },
    evaluation: {
      id: "evaluation",
      title: "Evaluation",
      about: `How the city is doing,
and what people think`,
      body: S1
    },
    graph: {
      id: "graph",
      title: "Graphs",
      about: "The city over ten or 120 years",
      body: O1
    },
    notice: {
      id: "notice",
      title: "Notice",
      about: "The latest news, with a live view of it",
      body: tk
    },
    messages: {
      id: "messages",
      title: "Messages",
      about: "Everything the city has said",
      body: W1
    },
    options: {
      id: "options",
      title: "Options",
      about: "The city options, tile set and level",
      body: d1
    },
    disasters: {
      id: "disasters",
      title: "Disasters",
      about: "Make one happen, if you dare",
      body: r1
    },
    sound: {
      id: "sound",
      title: "Sound",
      about: "Sounds, speech and the voice",
      body: uk
    },
    egg: {
      id: "egg",
      title: "Eggs",
      about: "Hidden things: zaps, money cheats, mayhem",
      body: kk
    },
    about: {
      id: "about",
      title: "About",
      about: "Who made Micropolis, and where to read more",
      body: pk
    }
  };
  var _k = ne('<div class="release svelte-f6d2vr" role="status">Release<br/>to<br/> </div>'), Sk = ne('<button type="button" class="chip svelte-f6d2vr"> </button>'), xk = ne('<div role="status"> </div>'), Tk = ne(`<section><header role="button" tabindex="0" aria-haspopup="menu" title="Press for the panel's pie: up, down, top, bottom, fit, close" class="svelte-f6d2vr"><h2 class="svelte-f6d2vr"> </h2> <button type="button" class="close svelte-f6d2vr" title="Close">\xD7</button></header> <div><!></div> <div class="edge svelte-f6d2vr" role="separator" aria-orientation="horizontal" title="Drag to resize; double-click for its own height"></div></section>`), Ek = ne('<aside><!> <div role="separator" aria-orientation="vertical" aria-label="Resize panels"></div> <nav aria-label="Panels" data-shake=""><span class="corner svelte-f6d2vr" aria-hidden="true"></span> <button type="button" class="pie-button svelte-f6d2vr" aria-label="Open the panel pie">\u{1F967}</button> <!></nav> <!> <div role="separator" aria-orientation="horizontal" aria-label="Make the panel buttons shorter or taller" title="Click to hide the panel buttons or bring them back; drag to make them shorter or taller"></div> <div><!> <div class="panels-space svelte-f6d2vr" aria-hidden="true">Click here for the menu of panels</div></div></aside>'), Ak = ne('<div role="separator" aria-orientation="vertical" aria-label="Pull out the panels" title="Pull out the panels"></div> <!> <button type="button" class="toggle svelte-f6d2vr" data-shake=""> </button> <!> <!>', 1);
  function Pk(t, e) {
    St(e, true);
    let n = X(null);
    pt(() => {
      hb() && gr(() => Fi("budget"));
    });
    let r = X(null);
    pt(() => {
      const U = Ao.panel;
      Ao.at, U && za().then(() => {
        var _a2;
        const Q = (_a2 = o(n)) == null ? void 0 : _a2.querySelector(`[data-stack-panel="${U}"]`);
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
        }), R(r, U, true), setTimeout(() => R(r, null), 1200);
      });
    });
    const i = "micropolis-strip-height";
    function a() {
      try {
        const U = Number(localStorage.getItem(i));
        return localStorage.getItem(i) !== null && Number.isFinite(U) && U >= 0 ? U : null;
      } catch {
        return null;
      }
    }
    let c = X(Ot(a())), u = X(null), h = X(false);
    function f(U) {
      R(c, U === null ? null : Math.max(0, Math.round(U)), true);
      try {
        o(c) === null ? localStorage.removeItem(i) : localStorage.setItem(i, String(o(c)));
      } catch {
      }
    }
    let v = X(null);
    function y(U) {
      if (U.button !== 0 || !o(u)) return;
      U.preventDefault();
      const Q = U.currentTarget;
      Q.setPointerCapture(U.pointerId), R(h, true);
      const re = U.clientY, Ie = o(u).getBoundingClientRect().height, Le = o(u).scrollHeight;
      R(v, o(c) === 0 ? "open" : "close", true);
      let st = false;
      const G = (Y) => {
        if (!st && Math.abs(Y.clientY - re) < 4) return;
        st = true, R(v, null);
        const qe = Ie + (Y.clientY - re);
        f(qe >= Le ? null : qe);
      }, ae = () => {
        o(v) === "close" ? f(0) : o(v) === "open" && f(null), R(v, null), R(h, false), Q.removeEventListener("pointermove", G), Q.removeEventListener("pointerup", ae), Q.removeEventListener("pointercancel", ae);
      };
      Q.addEventListener("pointermove", G), Q.addEventListener("pointerup", ae), Q.addEventListener("pointercancel", ae);
    }
    const m = ce(() => o(c) !== null && o(c) < 30);
    let k = X(null);
    pt(() => (cu({
      get: () => {
        var _a2;
        return ((_a2 = o(k)) == null ? void 0 : _a2.scrollTop) ?? 0;
      },
      set: (U) => {
        var _a2;
        return (_a2 = o(k)) == null ? void 0 : _a2.scrollTo({
          top: U,
          behavior: "smooth"
        });
      }
    }), () => cu(null)));
    let x = X(null);
    function b(U) {
      var _a2;
      const Q = yl(U, -1) < 0, re = yl(U, 1) < 0, Ie = dt.entries.findIndex(($e) => $e.panel === U), Le = ($e, ot, Je, j) => ({
        label: $e,
        action: ot,
        about: Je ? `${j}
${Je}` : j,
        ...Je ? {
          disabled: true
        } : {}
      }), st = Q && `Already at the top;
move a panel above it first`, G = re && `Already at the bottom;
move a panel below it first`, ae = E(U), Y = (_a2 = dt.entries[Ie]) == null ? void 0 : _a2.height, qe = ($e) => Y !== void 0 && Math.abs(Y - $e) <= 2, Ne = oi({
        count: 4,
        first: 0,
        clockwise: true,
        label: "Size",
        note: "Make this panel bigger or smaller"
      }, [
        Le("Big", "big", qe(ae.big) && `Already big;
Small or Own size makes it shorter`, "Taller, to see more of it"),
        Le("Own size", "fit", Y === void 0 && `Already its own height;
Big or Small changes it`, "Back to its own height"),
        Le("Small", "small", qe(ae.small) && `Already small;
Big or Own size makes it taller`, "Shorter, to make room for others"),
        void 0
      ]);
      return oi({
        count: 8,
        first: 0,
        clockwise: true,
        label: Xr[U].title,
        note: `${Xr[U].about}
Move it, size it, or close it`
      }, [
        Le("Up", "up", st, "Up past the panel above"),
        Le("Close", "close", false, "Close this panel"),
        {
          label: "Size",
          about: "Big, small, or its own size",
          submenu: Ne
        },
        void 0,
        Le("Down", "down", G, "Down past the panel below"),
        Le("Bottom", "bottom", G, "To the bottom of the stack"),
        {
          label: "Panels",
          about: "Open or close any panel",
          submenu: o(We)
        },
        Le("Top", "top", st, "To the top of the stack")
      ]);
    }
    const A = {};
    function L(U) {
      var _a2;
      return ((_a2 = o(n)) == null ? void 0 : _a2.querySelector(`[data-stack-panel="${U}"] .body`)) ?? null;
    }
    function E(U) {
      const Q = L(U), re = dt.entries.find((Le) => Le.panel === U);
      Q && (re == null ? void 0 : re.height) === void 0 && (A[U] = Q.getBoundingClientRect().height);
      const Ie = A[U] ?? (re == null ? void 0 : re.height) ?? 200;
      return {
        own: Ie,
        big: Math.round(Math.min(Fd, Ie * 1.75)),
        small: Math.round(Math.max(Od + 20, Ie * 0.5))
      };
    }
    function N(U) {
      za().then(() => {
        var _a2, _b2;
        return (_b2 = (_a2 = o(n)) == null ? void 0 : _a2.querySelector(`[data-stack-panel="${U}"]`)) == null ? void 0 : _b2.scrollIntoView({
          block: "nearest",
          behavior: "smooth"
        });
      });
    }
    pt(() => {
      if (o(x)) return Mo();
    });
    function T(U, Q) {
      U.button !== 0 && U.button !== 2 || U.target.closest("button") || (U.preventDefault(), U.currentTarget.setPointerCapture(U.pointerId), R(x, {
        id: Q,
        pie: b(Q),
        at: {
          x: U.clientX,
          y: U.clientY
        },
        pressed: true
      }, true));
    }
    function I(U, Q) {
      if (U.key !== "Enter" && U.key !== " " || U.target !== U.currentTarget) return;
      U.preventDefault();
      const re = U.currentTarget.getBoundingClientRect();
      R(x, {
        id: Q,
        pie: b(Q),
        at: {
          x: re.left + re.width / 2,
          y: re.top + re.height / 2
        },
        pressed: false
      }, true);
    }
    function O(U, Q) {
      var _a2;
      const re = (_a2 = o(x)) == null ? void 0 : _a2.id;
      if (R(x, null), !(!re || typeof (Q == null ? void 0 : Q.action) != "string")) switch (_o(), Q.action) {
        case "up":
          au(re, -1);
          break;
        case "down":
          au(re, 1);
          break;
        case "top":
          lu(re, "top");
          break;
        case "bottom":
          lu(re, "bottom");
          break;
        case "fit":
          ei(re, null), N(re);
          break;
        case "big":
          ei(re, E(re).big), N(re);
          break;
        case "small":
          ei(re, E(re).small), N(re);
          break;
        default:
          Q.action.startsWith("toggle:") && Pa(Q.action.slice(7));
        case "close":
          bs(re, false);
          break;
      }
    }
    function H() {
      R(x, null), So();
    }
    function W(U, Q) {
      var _a2;
      const re = U.currentTarget, Ie = (_a2 = re.parentElement) == null ? void 0 : _a2.querySelector(".body");
      if (!Ie) return;
      U.preventDefault(), re.setPointerCapture(U.pointerId);
      const Le = U.clientY, st = Ie.getBoundingClientRect().height, G = (Y) => ei(Q, st + (Y.clientY - Le)), ae = () => {
        re.removeEventListener("pointermove", G), re.removeEventListener("pointerup", ae);
      };
      re.addEventListener("pointermove", G), re.addEventListener("pointerup", ae);
    }
    const he = 60, ge = 6;
    let ke = X(null), ee = X(false);
    function fe(U, Q = false) {
      R(ee, true);
      const re = U.currentTarget;
      re.setPointerCapture(U.pointerId);
      const Ie = U.clientX, Le = U.clientY, st = dt.width, G = st <= ki && !Q;
      R(ke, G ? "close" : null, true);
      let ae = false;
      const Y = (Ne) => {
        if (!ae && Math.abs(Ne.clientX - Ie) < 4) return;
        ae = true;
        const $e = st + (Ie - Ne.clientX);
        R(ke, G ? $e > ki + ge ? null : "close" : $e < ki - he ? "close" : null, true), js($e);
      }, qe = () => {
        re.removeEventListener("pointermove", Y), re.removeEventListener("pointerup", qe), re.removeEventListener("pointercancel", qe), o(ke) === "close" && (js(st), so(false)), R(ke, null), R(ee, false), Q && !ae && R(me, {
          at: {
            x: Ie,
            y: Le
          },
          pressed: false
        }, true);
      };
      re.addEventListener("pointermove", Y), re.addEventListener("pointerup", qe), re.addEventListener("pointercancel", qe);
    }
    function Ce(U) {
      const Q = U.target;
      if (!(Q !== U.currentTarget && !Q.classList.contains("panels") && !Q.closest(".panels-space"))) {
        if (U.preventDefault(), U.button === 2) {
          U.currentTarget.setPointerCapture(U.pointerId), R(me, {
            at: {
              x: U.clientX,
              y: U.clientY
            },
            pressed: true
          }, true);
          return;
        }
        U.button === 0 && fe(U, true);
      }
    }
    let me = X(null);
    const We = ce(() => oi({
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
    }, dt.entries.map((U) => ({
      label: Xr[U.panel].title,
      action: `toggle:${U.panel}`,
      checked: U.open,
      about: `${U.open ? "Close" : "Open"} ${Xr[U.panel].title}
${Xr[U.panel].about}`
    }))));
    function oe(U, Q) {
      R(me, null), _o();
      const re = typeof (Q == null ? void 0 : Q.action) == "string" ? Q.action.replace(/^toggle:/, "") : "";
      re && Pa(re);
    }
    function ve() {
      R(me, null), So();
    }
    pt(() => {
      if (o(me)) return Mo();
    });
    function xe(U) {
      if (dt.shown) return;
      R(ee, true);
      const Q = U.currentTarget;
      Q.setPointerCapture(U.pointerId);
      const re = U.clientX;
      js(ki), so(true), R(ke, "open");
      const Ie = (st) => {
        js(Math.max(ki, re - st.clientX));
      }, Le = () => {
        Q.removeEventListener("pointermove", Ie), Q.removeEventListener("pointerup", Le), Q.removeEventListener("pointercancel", Le), R(ke, null), R(ee, false);
      };
      Q.addEventListener("pointermove", Ie), Q.addEventListener("pointerup", Le), Q.addEventListener("pointercancel", Le);
    }
    var ue = Ak(), se = yt(ue);
    let z;
    var be = P(se, 2);
    {
      var Pe = (U) => {
        var Q = Ek();
        let re, Ie;
        var Le = M(Q);
        {
          var st = (Me) => {
            var we = _k(), rt = P(M(we), 4, true);
            S(we), de(() => te(rt, o(ke) === "open" ? "Open" : "Close")), V(Me, we);
          };
          Re(Le, (Me) => {
            o(ke) && Me(st);
          });
        }
        var G = P(Le, 2);
        let ae;
        var Y = P(G, 2);
        let qe, Ne;
        var $e = P(M(Y), 2);
        Kn($e, (Me, we) => Jn == null ? void 0 : Jn(Me, we), () => `The panel pie: every panel around the pointer, checked when open. Flick toward one to open or close it.
\u2022 Click a panel's name here to open or close it.
\u2022 Press a panel's title bar for its own pie: move it, size it, close it.
\u2022 Drag this column's edge or empty background to make it wider; drag or click it closed for more map.
\u2022 Click the city's name, money, date or bars at the top to peek at a panel; click again to put it away.
\u2022 Right-click empty space here for this pie anywhere.`);
        var ot = P($e, 2);
        lt(ot, 17, () => dt.entries, (Me) => Me.panel, (Me, we) => {
          var rt = Sk(), jt = M(rt, true);
          S(rt), de(() => {
            pe(rt, "aria-pressed", o(we).open), te(jt, Xr[o(we).panel].title);
          }), J("click", rt, () => Pa(o(we).panel)), V(Me, rt);
        }), S(Y), on(Y, (Me) => R(u, Me), () => o(u));
        var Je = P(Y, 2);
        {
          var j = (Me) => {
            var we = xk();
            let rt;
            var jt = M(we);
            S(we), de(() => {
              rt = tt(we, 1, "strip-release svelte-f6d2vr", null, rt, {
                opening: o(v) === "open"
              }), te(jt, `Release to ${o(v) === "open" ? "Open" : "Close"}`);
            }), V(Me, we);
          };
          Re(Je, (Me) => {
            o(v) && Me(j);
          });
        }
        var Se = P(Je, 2);
        let ze;
        var Ve = P(Se, 2);
        let ct;
        var mt = M(Ve);
        lt(mt, 19, () => dt.entries, (Me) => Me.panel, (Me, we) => {
          var rt = Wn(), jt = yt(rt);
          {
            var vt = (Gt) => {
              const Wt = ce(() => Xr[o(we).panel]);
              var qt = Tk();
              let Ze;
              var nn = M(qt), yn = M(nn), Qt = M(yn, true);
              S(yn);
              var bn = P(yn, 2);
              S(nn);
              var Xt = P(nn, 2);
              let wn, kn;
              var ur = M(Xt);
              Ap(ur, () => o(Wt).body, (at, Fe) => {
                Fe(at, {});
              }), S(Xt);
              var hn = P(Xt, 2);
              S(qt), de(() => {
                Ze = tt(qt, 1, "panel svelte-f6d2vr", null, Ze, {
                  flash: o(r) === o(we).panel
                }), pe(qt, "data-shake", o(we).panel !== "egg" || void 0), pe(qt, "data-stack-panel", o(we).panel), pe(qt, "aria-label", o(Wt).title), pe(nn, "aria-label", `${o(Wt).title ?? ""}: panel menu`), te(Qt, o(Wt).title), pe(bn, "aria-label", `Close ${o(Wt).title ?? ""}`), wn = tt(Xt, 1, "body svelte-f6d2vr", null, wn, {
                  sized: o(we).height !== void 0
                }), kn = At(Xt, "", kn, {
                  height: o(we).height !== void 0 ? `${o(we).height}px` : null
                }), pe(hn, "aria-label", `Resize ${o(Wt).title ?? ""}`);
              }), J("pointerdown", nn, (at) => T(at, o(we).panel)), J("keydown", nn, (at) => I(at, o(we).panel)), J("contextmenu", nn, (at) => at.preventDefault()), J("click", bn, () => bs(o(we).panel, false)), J("pointerdown", hn, (at) => W(at, o(we).panel)), J("dblclick", hn, () => ei(o(we).panel, null)), V(Gt, qt);
            };
            Re(jt, (Gt) => {
              o(we).open && Gt(vt);
            });
          }
          V(Me, rt);
        }), vn(2), S(Ve), on(Ve, (Me) => R(k, Me), () => o(k)), S(Q), on(Q, (Me) => R(n, Me), () => o(n)), de(() => {
          re = tt(Q, 1, "stack svelte-f6d2vr", null, re, {
            closing: o(ke) === "close",
            opening: o(ke) === "open"
          }), pe(Q, "aria-label", `${dt.name ?? ""} panels`), Ie = At(Q, "", Ie, {
            width: `${dt.width ?? ""}px`
          }), ae = tt(G, 1, "resize svelte-f6d2vr", null, ae, {
            active: o(ee)
          }), qe = tt(Y, 1, "strip svelte-f6d2vr", null, qe, {
            hidden: o(c) === 0,
            releasing: o(v) === "close"
          }), Ne = At(Y, "", Ne, {
            height: o(c) !== null ? `${o(c)}px` : null
          }), ze = tt(Se, 1, "strip-edge svelte-f6d2vr", null, ze, {
            active: o(h)
          }), ct = tt(Ve, 1, "panels svelte-f6d2vr", null, ct, {
            "strip-low": o(m)
          });
        }), J("pointerdown", Q, Ce), J("pointerdown", G, fe), J("pointerdown", $e, (Me) => {
          Me.preventDefault(), Me.currentTarget.setPointerCapture(Me.pointerId), R(me, {
            at: {
              x: Me.clientX,
              y: Me.clientY
            },
            pressed: true
          }, true);
        }), J("contextmenu", $e, (Me) => Me.preventDefault()), J("keydown", $e, (Me) => {
          if (Me.key !== "Enter" && Me.key !== " ") return;
          Me.preventDefault();
          const we = Me.currentTarget.getBoundingClientRect();
          R(me, {
            at: {
              x: we.left + we.width / 2,
              y: we.top + we.height / 2
            },
            pressed: false
          }, true);
        }), J("pointerdown", Se, y), Pn("wheel", Ve, function(...Me) {
          nb == null ? void 0 : nb.apply(this, Me);
        }), V(U, Q);
      };
      Re(be, (U) => {
        dt.shown && U(Pe);
      });
    }
    var _e = P(be, 2), q = M(_e, true);
    S(_e);
    var Ae = P(_e, 2);
    {
      var De = (U) => {
        {
          let Q = ce(() => Co && o(me).pressed);
          Po(U, {
            get pie() {
              return o(We);
            },
            get at() {
              return o(me).at;
            },
            get pressed() {
              return o(me).pressed;
            },
            get lock() {
              return o(Q);
            },
            onchoose: oe,
            oncancel: ve,
            onhighlight: (re, Ie) => ko(Ie)
          });
        }
      };
      Re(Ae, (U) => {
        o(me) && U(De);
      });
    }
    var Qe = P(Ae, 2);
    {
      var Z = (U) => {
        {
          let Q = ce(() => Co && o(x).pressed);
          Po(U, {
            get pie() {
              return o(x).pie;
            },
            get at() {
              return o(x).at;
            },
            get pressed() {
              return o(x).pressed;
            },
            get lock() {
              return o(Q);
            },
            onchoose: O,
            oncancel: H,
            onhighlight: (re, Ie) => ko(Ie)
          });
        }
      };
      Re(Qe, (U) => {
        o(x) && U(Z);
      });
    }
    de(() => {
      z = tt(se, 1, "grip svelte-f6d2vr", null, z, {
        active: o(ee),
        open: dt.shown
      }), pe(_e, "aria-expanded", dt.shown), pe(_e, "title", dt.shown ? "Hide the panels" : "Show the panels"), pe(_e, "aria-label", dt.shown ? "Hide the panels" : "Show the panels"), te(q, dt.shown ? "\xBB" : "\xAB");
    }), J("pointerdown", se, xe), J("click", _e, () => so(!dt.shown)), V(t, ue), xt();
  }
  tn([
    "pointerdown",
    "contextmenu",
    "keydown",
    "click",
    "dblclick"
  ]);
  var Mk = ne('<div class="release svelte-1dqac8y" role="status">Release<br/>to<br/> </div>'), Ck = ne('<div class="tool-group-label svelte-1dqac8y"> </div>'), Rk = ne('<button type="button"><span class="tool-key svelte-1dqac8y"> </span> <span class="tool-name svelte-1dqac8y"> </span> <span class="tool-price svelte-1dqac8y"> </span></button>'), Ik = ne("<!> <!>", 1), Lk = ne('<nav aria-label="City tools" data-shake=""><!> <div role="separator" aria-orientation="vertical" aria-label="Resize the tools" title="Drag to resize; double-click for its own width"></div> <h2><button type="button" class="pie-button svelte-1dqac8y" aria-label="Open the tool pie">\u{1F967}</button> Tools</h2> <div></div> <a class="support svelte-1dqac8y" href="https://www.patreon.com/DonHopkins" target="_blank" rel="noopener noreferrer" title="Don Hopkins on Patreon: Micropolis is free software"><span aria-hidden="true">\u{1F64F}</span> Please Support<br/>Free Software <span class="heart svelte-1dqac8y" aria-hidden="true">\u2665</span></a> <div class="info svelte-1dqac8y"><a href="/about.html" target="_blank" rel="noopener" class="svelte-1dqac8y">About</a> <a href="/license.html" target="_blank" rel="noopener" class="svelte-1dqac8y">License</a></div></nav>'), Ok = ne('<div role="separator" aria-orientation="vertical" aria-label="Pull out the tools" title="Pull out the tools"></div> <button type="button" class="toggle svelte-1dqac8y" data-shake=""> </button> <!>', 1);
  function Fk(t, e) {
    St(e, true);
    function n(O) {
      Lt.setActiveTool(O);
    }
    const r = 4, i = 6;
    let a = X(null), c = X(false), u = X(null), h = X(null), f = X(null), v = X(false), y = X(false);
    pt(() => {
      const O = o(h);
      if (!O) return;
      const H = () => {
        const he = O.offsetWidth - O.clientWidth;
        if (R(v, he <= 0 && O.scrollHeight > O.clientHeight, true), he <= 0) {
          R(f, null);
          return;
        }
        const ge = O.style.width;
        O.style.width = "max-content";
        const ke = O.getBoundingClientRect().width;
        O.style.width = ge, R(f, Math.ceil(ke + he), true);
      }, W = new ResizeObserver(H);
      return W.observe(O), H(), () => W.disconnect();
    });
    function m(O) {
      var _a2;
      R(c, true);
      const H = O.currentTarget;
      H.setPointerCapture(O.pointerId);
      const W = O.clientX, he = en.width, ge = ((_a2 = o(u)) == null ? void 0 : _a2.getBoundingClientRect().width) ?? Fr, ke = ge <= Fr + 1;
      R(a, ke ? "close" : null, true);
      const ee = (Ce) => {
        const me = ge + (Ce.clientX - W);
        R(a, ke ? me > Fr + i ? null : "close" : me < Fr - r ? "close" : null, true), wi(me);
      }, fe = () => {
        H.removeEventListener("pointermove", ee), H.removeEventListener("pointerup", fe), H.removeEventListener("pointercancel", fe), o(a) === "close" && (wi(he), io()), R(a, null), R(c, false);
      };
      H.addEventListener("pointermove", ee), H.addEventListener("pointerup", fe), H.addEventListener("pointercancel", fe);
    }
    function k(O) {
      const H = O.target;
      O.button !== 0 || H !== O.currentTarget && !H.classList.contains("tools") || (O.preventDefault(), m(O));
    }
    function x(O) {
      if (en.shown) return;
      R(c, true);
      const H = O.currentTarget;
      H.setPointerCapture(O.pointerId);
      const W = O.clientX;
      wi(Fr), io(), R(a, "open");
      const he = (ke) => {
        wi(Math.max(Fr, ke.clientX - W));
      }, ge = () => {
        H.removeEventListener("pointermove", he), H.removeEventListener("pointerup", ge), H.removeEventListener("pointercancel", ge), R(a, null), R(c, false);
      };
      H.addEventListener("pointermove", he), H.addEventListener("pointerup", ge), H.addEventListener("pointercancel", ge);
    }
    var b = Ok(), A = yt(b);
    let L;
    var E = P(A, 2), N = M(E, true);
    S(E);
    var T = P(E, 2);
    {
      var I = (O) => {
        var H = Lk();
        let W, he;
        var ge = M(H);
        {
          var ke = (ue) => {
            var se = Mk(), z = P(M(se), 4, true);
            S(se), de(() => te(z, o(a) === "open" ? "Open" : "Close")), V(ue, se);
          };
          Re(ge, (ue) => {
            o(a) && ue(ke);
          });
        }
        var ee = P(ge, 2);
        let fe;
        var Ce = P(ee, 2);
        let me;
        var We = M(Ce);
        Kn(We, (ue, se) => Jn == null ? void 0 : Jn(ue, se), () => `The tool pie: every tool around the pointer. Press the right button anywhere on the map, flick toward a tool, let go.
\u2022 Shift-drag (or middle-drag) moves the map.
\u2022 Hold Ctrl to draw straight.
\u2022 Wheel zooms.
\u2022 Space pauses, 1 to 9 set the speed.
\u2022 - and = change the tile set.
\u2022 Know the pie? Drag this palette's edge closed for more map. Press ? for every key.`), vn(), S(Ce);
        var oe = P(Ce, 2);
        let ve;
        lt(oe, 21, () => Ul, (ue) => ue.id, (ue, se) => {
          var z = Ik(), be = yt(z);
          {
            var Pe = (q) => {
              var Ae = Ck(), De = M(Ae, true);
              S(Ae), de(() => te(De, o(se).label)), V(q, Ae);
            };
            Re(be, (q) => {
              o(se).label && q(Pe);
            });
          }
          var _e = P(be, 2);
          lt(_e, 17, () => o(se).tools, (q) => q.id, (q, Ae) => {
            var De = Rk();
            let Qe;
            var Z = M(De), U = M(Z, true);
            S(Z);
            var Q = P(Z, 2), re = M(Q, true);
            S(Q);
            var Ie = P(Q, 2), Le = M(Ie, true);
            S(Ie), S(De), de((st, G) => {
              Qe = tt(De, 1, "tool-item svelte-1dqac8y", null, Qe, {
                active: Lt.activeToolId === o(Ae).id
              }), De.disabled = o(Ae).disabled, pe(De, "title", st), te(U, o(Ae).shortcut ? `${o(Ae).shortcut}:` : ""), te(re, o(Ae).label), te(Le, G);
            }, [
              () => o(Ae).disabled ? `${o(Ae).label}: not yet` : `${o(Ae).shortcut}: ${id(o(Ae))}`,
              () => $l(o(Ae))
            ]), J("click", De, () => n(o(Ae).id)), V(q, De);
          }), V(ue, z);
        }), S(oe), on(oe, (ue) => R(h, ue), () => o(h));
        var xe = P(oe, 2);
        vn(2), S(H), on(H, (ue) => R(u, ue), () => o(u)), de(() => {
          W = tt(H, 1, "toolbar svelte-1dqac8y", null, W, {
            closing: o(a) === "close",
            opening: o(a) === "open",
            sized: en.width !== null
          }), he = At(H, "", he, {
            width: en.width !== null ? `${en.width}px` : null,
            "min-width": en.width === null && o(f) ? `${o(f)}px` : null
          }), fe = tt(ee, 1, "resize svelte-1dqac8y", null, fe, {
            active: o(c)
          }), me = tt(Ce, 1, "title svelte-1dqac8y", null, me, {
            under: o(y)
          }), ve = tt(oe, 1, "tools svelte-1dqac8y", null, ve, {
            "overlay-bar": o(v)
          });
        }), J("pointerdown", H, k), J("pointerdown", ee, m), J("dblclick", ee, () => wi(null)), J("pointerdown", We, (ue) => {
          ue.preventDefault(), ue.currentTarget.setPointerCapture(ue.pointerId), ou(ue.clientX, ue.clientY);
        }), J("contextmenu", We, (ue) => ue.preventDefault()), J("keydown", We, (ue) => {
          if (ue.key !== "Enter" && ue.key !== " ") return;
          ue.preventDefault();
          const se = ue.currentTarget.getBoundingClientRect();
          ou(se.left + se.width / 2, se.top + se.height / 2);
        }), Pn("scroll", oe, (ue) => R(y, ue.currentTarget.scrollTop > 0)), J("click", xe, function(...ue) {
          ug == null ? void 0 : ug.apply(this, ue);
        }), V(O, H);
      };
      Re(T, (O) => {
        en.shown && O(I);
      });
    }
    de(() => {
      L = tt(A, 1, "grip svelte-1dqac8y", null, L, {
        active: o(c),
        open: en.shown
      }), pe(E, "aria-expanded", en.shown), pe(E, "title", en.shown ? "Hide the tools (the tool pie has them all)" : "Show the tools"), pe(E, "aria-label", en.shown ? "Hide the tools" : "Show the tools"), te(N, en.shown ? "\xAB" : "\xBB");
    }), J("pointerdown", A, x), J("click", E, function(...O) {
      io == null ? void 0 : io.apply(this, O);
    }), V(t, b), xt();
  }
  tn([
    "pointerdown",
    "click",
    "dblclick",
    "contextmenu",
    "keydown"
  ]);
  var Dk = ne('<span class="coords svelte-zc36ri"> </span>'), Nk = ne('<div data-shake="" aria-live="polite" role="status"><button type="button" class="open svelte-zc36ri" title="Show in the side panel"><span class="message-text svelte-zc36ri"> </span> <!></button></div>');
  function Uk(t, e) {
    St(e, true);
    function n() {
      const k = K.messageIndex;
      k < 0 || (Df({
        index: k,
        important: K.messageImportant
      }) && Xn.show(k) ? Fi("notice") : Fi("messages"));
    }
    const r = "Welcome to Micropolis.", i = ce(() => K.messageIndex >= 0 ? ms(K.messageIndex) : r), a = ce(() => K.messageIndex >= 0 && K.messageX >= 0);
    var c = Nk();
    let u;
    var h = M(c), f = M(h), v = M(f, true);
    S(f);
    var y = P(f, 2);
    {
      var m = (k) => {
        var x = Dk(), b = M(x);
        S(x), de(() => te(b, `(${K.messageX ?? ""}, ${K.messageY ?? ""})`)), V(k, x);
      };
      Re(y, (k) => {
        o(a) && k(m);
      });
    }
    S(h), S(c), de(() => {
      u = tt(c, 1, "message-bar svelte-zc36ri", null, u, {
        important: K.messageImportant
      }), h.disabled = K.messageIndex < 0, te(v, o(i));
    }), J("click", h, n), V(t, c), xt();
  }
  tn([
    "click"
  ]);
  const Iu = [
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
  ], Bk = [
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
  ], Lu = (t) => Iu[t - 1] ?? Iu[0], Qi = (t) => Bk[t - 1] ?? String(t);
  var $k = ne('<div class="zone-panel svelte-149p5rt" data-shake="" role="dialog"><div class="zone-header svelte-149p5rt"><span class="zone-title svelte-149p5rt"> </span> <span class="zone-tile svelte-149p5rt"> </span> <button type="button" class="zone-close svelte-149p5rt">Close</button></div> <dl class="zone-stats svelte-149p5rt"><div class="stat svelte-149p5rt"><dt class="svelte-149p5rt">Density</dt> <dd class="svelte-149p5rt"> </dd></div> <div class="stat svelte-149p5rt"><dt class="svelte-149p5rt">Land value</dt> <dd class="svelte-149p5rt"> </dd></div> <div class="stat svelte-149p5rt"><dt class="svelte-149p5rt">Crime</dt> <dd class="svelte-149p5rt"> </dd></div> <div class="stat svelte-149p5rt"><dt class="svelte-149p5rt">Pollution</dt> <dd class="svelte-149p5rt"> </dd></div> <div class="stat svelte-149p5rt"><dt class="svelte-149p5rt">Growth</dt> <dd class="svelte-149p5rt"> </dd></div></dl></div>');
  function Wk(t, e) {
    St(e, true);
    const n = ce(() => K.zoneStatus);
    function r() {
      K.clearZoneStatus();
    }
    var i = Wn(), a = yt(i);
    {
      var c = (u) => {
        var h = $k(), f = M(h), v = M(f), y = M(v, true);
        S(v);
        var m = P(v, 2), k = M(m);
        S(m);
        var x = P(m, 2);
        S(f);
        var b = P(f, 2), A = M(b), L = P(M(A), 2), E = M(L, true);
        S(L), S(A);
        var N = P(A, 2), T = P(M(N), 2), I = M(T, true);
        S(T), S(N);
        var O = P(N, 2), H = P(M(O), 2), W = M(H, true);
        S(H), S(O);
        var he = P(O, 2), ge = P(M(he), 2), ke = M(ge, true);
        S(ge), S(he);
        var ee = P(he, 2), fe = P(M(ee), 2), Ce = M(fe, true);
        S(fe), S(ee), S(b), S(h), de((me, We, oe, ve, xe, ue, se) => {
          pe(h, "aria-label", `Zone query: ${me ?? ""}`), te(y, We), te(k, `Tile ${o(n).x ?? ""}, ${o(n).y ?? ""}`), te(E, oe), te(I, ve), te(W, xe), te(ke, ue), te(Ce, se);
        }, [
          () => Lu(o(n).tileCategory),
          () => Lu(o(n).tileCategory),
          () => Qi(o(n).populationDensity),
          () => Qi(o(n).landValue),
          () => Qi(o(n).crimeRate),
          () => Qi(o(n).pollution),
          () => Qi(o(n).growthRate)
        ]), J("click", x, r), V(u, h);
      };
      Re(a, (u) => {
        o(n).visible && Lt.activeToolId === "query" && u(c);
      });
    }
    V(t, i), xt();
  }
  tn([
    "click"
  ]);
  class zk {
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
      const [h, f] = this.worldToLayer(e, n), v = Math.max(1, u / this.scale), y = v * v, m = Math.max(0, Math.floor(h - v)), k = Math.min(this.width - 1, Math.ceil(h + v)), x = Math.max(0, Math.floor(f - v)), b = Math.min(this.height - 1, Math.ceil(f + v));
      for (let A = x; A <= b; A++) for (let L = m; L <= k; L++) {
        const E = L - h, N = A - f;
        if (E * E + N * N > y) continue;
        const T = 1 - Math.sqrt(E * E + N * N) / v, I = (A * this.width + L) * 4, O = c * T;
        this.data[I] = Math.min(255, this.data[I] + r * O), this.data[I + 1] = Math.min(255, this.data[I + 1] + i * O), this.data[I + 2] = Math.min(255, this.data[I + 2] + a * O), this.data[I + 3] = Math.min(255, this.data[I + 3] + O * 255);
      }
    }
    depositHex(e, n, r, i, a) {
      const c = Hk(r);
      this.deposit(e, n, c[0], c[1], c[2], i, a);
    }
    fillFromTileGrid(e, n, r, i, a = 16, c = 16) {
      const u = qk(e, n * r);
      for (let h = 0; h < this.height; h++) for (let f = 0; f < this.width; f++) {
        const v = (f + 0.5) * this.scale / a, y = (h + 0.5) * this.scale / c, m = Math.min(n - 1, Math.max(0, Math.floor(v))), k = Math.min(r - 1, Math.max(0, Math.floor(y))), x = e[k * n + m] ?? 0, b = u > 0 ? x / u : 0, [A, L, E, N] = i(b), T = (h * this.width + f) * 4;
        this.data[T] = A, this.data[T + 1] = L, this.data[T + 2] = E, this.data[T + 3] = N;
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
      for (let u = 1; u < a - 1; u++) for (let h = 1; h < i - 1; h++) {
        const f = (u * i + h) * 4;
        for (let v = 0; v < 4; v++) {
          const y = f + v, m = (n[y - 4] + n[y + 4] + n[y - i * 4] + n[y + i * 4] + n[y]) / 5;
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
  function Hk(t) {
    const e = t.replace("#", ""), n = parseInt(e.length === 3 ? e.split("").map((r) => r + r).join("") : e, 16);
    return [
      n >> 16 & 255,
      n >> 8 & 255,
      n & 255
    ];
  }
  function qk(t, e) {
    let n = 0;
    for (let r = 0; r < e; r++) {
      const i = t[r] ?? 0;
      i > n && (n = i);
    }
    return n;
  }
  const Ui = /* @__PURE__ */ new Map();
  function Vk(t, e, n, r) {
    let i = Ui.get(t);
    return i || (i = {
      layer: new zk(t, {
        worldWidth: e,
        worldHeight: n,
        scale: 2,
        flow: (r == null ? void 0 : r.flow) ?? 0.4,
        fade: (r == null ? void 0 : r.fade) ?? 0.988
      }),
      blend: (r == null ? void 0 : r.blend) ?? "source-over",
      animate: r == null ? void 0 : r.animate
    }, Ui.set(t, i)), i.layer;
  }
  function Yk(t) {
    var _a2;
    return (_a2 = Ui.get(t)) == null ? void 0 : _a2.layer;
  }
  function jk(t, e, n, r = "source-over") {
    const i = e.getCanvas(), a = n.screenToWorldPixel([
      0,
      0
    ]), c = n.screenToWorldPixel([
      n.screenWidth,
      n.screenHeight
    ]), u = Math.max(0, Math.min(a[0], c[0])), h = Math.max(0, Math.min(a[1], c[1])), f = Math.min(e.worldWidth, Math.max(a[0], c[0])), v = Math.min(e.worldHeight, Math.max(a[1], c[1])), y = Math.floor(u / e.scale), m = Math.floor(h / e.scale), k = Math.max(1, Math.ceil((f - u) / e.scale)), x = Math.max(1, Math.ceil((v - h) / e.scale)), [b, A] = n.worldPixelToScreen([
      u,
      h
    ]), [L, E] = n.worldPixelToScreen([
      f,
      v
    ]), N = L - b, T = E - A;
    t.save(), t.globalCompositeOperation = r, t.drawImage(i, y, m, k, x, b, A, N, T), t.restore();
  }
  function Gk() {
    for (const t of Ui.values()) t.animate && t.layer.step();
  }
  function Xk() {
    return [
      ...Ui.keys()
    ];
  }
  function Kk(t) {
    var _a2;
    return ((_a2 = Ui.get(t)) == null ? void 0 : _a2.blend) ?? "source-over";
  }
  var Jk = ne('<canvas class="atmospheric-layer-canvas svelte-kh3ffg" aria-hidden="true"></canvas>');
  function Zk(t, e) {
    St(e, true);
    let n = X(null);
    function r() {
      if (!o(n)) return;
      const c = o(n).getContext("2d");
      if (c) {
        c.clearRect(0, 0, o(n).width, o(n).height);
        for (const u of Xk()) {
          const h = Yk(u);
          h && jk(c, h, e.viewport, Kk(u));
        }
      }
    }
    pt(() => {
      e.viewport.panX, e.viewport.panY, e.viewport.zoom, e.viewport.screenWidth, e.viewport.screenHeight, r();
    }), pt(() => {
      o(n) && (o(n).width = e.viewport.screenWidth, o(n).height = e.viewport.screenHeight, r());
    });
    var i = {
      refresh: r
    }, a = Jk();
    return on(a, (c) => R(n, c), () => o(n)), V(t, a), xt(i);
  }
  function Qk(t, e) {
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
      const u = Fv(e, c.type);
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
  const Ou = {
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
  }, e_ = 6, t_ = 2;
  function Uf(t, e, n, r) {
    const i = [];
    let a = e;
    const c = t.toUpperCase();
    for (const u of c) {
      const h = Ou[u] ?? Ou[" "];
      for (const f of h) {
        for (const [v, y] of f) i.push({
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
      a += (e_ + t_) * r;
    }
    return i;
  }
  function Bf(t, e) {
    const n = [];
    for (let r = 0; r < t.length - 1; r++) {
      const i = t[r], a = t[r + 1], c = a.x - i.x, u = a.y - i.y, h = Math.hypot(c, u);
      if (h < 0.5) continue;
      const f = Math.atan2(u, c), v = Math.max(1, Math.ceil(h / e));
      for (let y = 0; y < v; y++) {
        const m = y / v;
        n.push({
          x: i.x + c * m,
          y: i.y + u * m,
          heading: f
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
  const n_ = [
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
  ], r_ = "skywriting-smoke", eo = 14, i_ = 0.55, s_ = 8, o_ = 2;
  let Sr = X(false), xr = X(960), Tr = X(320), Ei = X(0), dc = X("#ff6688"), Br = X(false), Nn = X(null);
  const Fu = /* @__PURE__ */ new Set();
  function $f() {
    const t = K.wasmModule, e = 16;
    return {
      w: ((t == null ? void 0 : t.WORLD_W) ?? 120) * e,
      h: ((t == null ? void 0 : t.WORLD_H) ?? 100) * e
    };
  }
  function a_() {
    const { w: t, h: e } = $f();
    return Vk(r_, t, e, {
      animate: true
    });
  }
  function Du(t, e, n) {
    a_().depositHex(t, e, n, i_, s_);
  }
  function Wf() {
    return R(Sr, !o(Sr)), o(Sr) && R(Nn, null), o(Sr);
  }
  function Nu() {
    return o(Sr);
  }
  function l_(t) {
    if (!o(Sr) || t.target instanceof HTMLInputElement || t.target instanceof HTMLTextAreaElement) return false;
    const e = t.key;
    return e === "ArrowLeft" ? (R(xr, o(xr) - eo), R(Ei, Math.PI, true), R(Br, true), t.preventDefault(), true) : e === "ArrowRight" ? (R(xr, o(xr) + eo), R(Ei, 0), R(Br, true), t.preventDefault(), true) : e === "ArrowUp" ? (R(Tr, o(Tr) - eo), R(Ei, -Math.PI / 2), R(Br, true), t.preventDefault(), true) : e === "ArrowDown" ? (R(Tr, o(Tr) + eo), R(Ei, Math.PI / 2), R(Br, true), t.preventDefault(), true) : e === " " ? (R(Br, true), t.preventDefault(), true) : e.length === 1 && /[a-zA-Z0-9!?.\- ]/.test(e) ? (u_(e), t.preventDefault(), true) : false;
  }
  function c_(t) {
    return o(Sr) ? t.key === " " ? (R(Br, false), true) : [
      "ArrowLeft",
      "ArrowRight",
      "ArrowUp",
      "ArrowDown"
    ].includes(t.key) ? (R(Br, false), true) : false : false;
  }
  function u_(t) {
    const n = Uf(t, o(xr), o(Tr), 12), r = Bf(n, 4);
    r.length !== 0 && R(Nn, {
      text: t,
      color: o(dc),
      path: r,
      index: 0
    }, true);
  }
  function zf(t, e = {}) {
    const { w: n, h: r } = $f(), i = e.pixelScale ?? 12, a = Uf(t, e.centerWorldX ?? n * 0.15, e.centerWorldY ?? r * 0.2, i), c = Bf(a, 4);
    c.length !== 0 && (R(xr, c[0].x, true), R(Tr, c[0].y, true), R(Nn, {
      text: t,
      color: e.color ?? o(dc),
      path: c,
      index: 0
    }, true), Hf());
  }
  function d_() {
    if (Gk(), o(Sr) && o(Br) && Du(o(xr), o(Tr), o(dc)), o(Nn)) {
      for (let t = 0; t < o_ && o(Nn).index < o(Nn).path.length; t++) {
        const e = o(Nn).path[o(Nn).index];
        o(Nn).index += 1, R(xr, e.x, true), R(Tr, e.y, true), R(Ei, e.heading, true), Du(e.x, e.y, o(Nn).color);
      }
      o(Nn).index >= o(Nn).path.length && R(Nn, null);
    }
    Hf();
  }
  function Hf() {
    const t = [];
    (o(Sr) || o(Nn)) && t.push({
      id: "skywriting-airplane",
      source: "plugin",
      manifestId: "airplane",
      packId: "classic",
      frame: 2,
      worldX: o(xr),
      worldY: o(Tr),
      heading: o(Ei),
      zIndex: 100
    }), Am(t);
  }
  function f_() {
    const t = K.cityPop;
    for (const e of n_) t >= e.pop && !Fu.has(e.pop) && (Fu.add(e.pop), zf(e.message, {
      color: e.color
    }));
  }
  var h_ = ne("<!> <!>", 1), p_ = ne('<div class="software-sprite-layer svelte-ulsoaj" aria-hidden="true"><!></div>');
  function m_(t, e) {
    St(e, true);
    let n = It(e, "simulator", 3, null), r = It(e, "draw", 3, true), i = X(null);
    const a = ce(gs), c = ce(() => e.getViewport() ?? null);
    function u() {
      var _a2, _b2;
      const k = ((_a2 = n()) == null ? void 0 : _a2.micropolis) ?? null;
      k && Em(Qk(k, "classic")), f_(), d_(), (_b2 = o(i)) == null ? void 0 : _b2.refresh();
    }
    function h(k) {
      if (k.key === "`" || k.key === "F9") {
        const x = Wf();
        console.info(`Skywriting pilot: ${x ? "ON" : "OFF"} (arrows + space = smoke, type letters to paint)`), k.preventDefault();
        return;
      }
      Nu() && l_(k);
    }
    function f(k) {
      Nu() && c_(k);
    }
    pt(() => {
      K.cityPop, K.mapRevision, u();
    }), pt(() => {
      if (typeof requestAnimationFrame > "u") return;
      let k = 0;
      const x = () => {
        u(), k = requestAnimationFrame(x);
      };
      return k = requestAnimationFrame(x), () => cancelAnimationFrame(k);
    });
    var v = p_();
    Pn("keydown", zr, h), Pn("keyup", zr, f);
    var y = M(v);
    {
      var m = (k) => {
        var x = h_(), b = yt(x);
        on(Zk(b, {
          get viewport() {
            return o(c);
          }
        }), (E) => R(i, E, true), () => o(i));
        var A = P(b, 2);
        {
          var L = (E) => {
            var N = Wn(), T = yt(N);
            lt(T, 17, () => o(a), (I) => I.id, (I, O) => {
              Nf(I, {
                get instance() {
                  return o(O);
                },
                get viewport() {
                  return o(c);
                }
              });
            }), V(E, N);
          };
          Re(A, (E) => {
            r() && E(L);
          });
        }
        V(k, x);
      };
      Re(y, (k) => {
        o(c) && k(m);
      });
    }
    S(v), V(t, v), xt();
  }
  var g_ = ne("<div></div>"), v_ = ne('<div class="cursor-label svelte-fhhs4o"> </div>'), y_ = ne('<div class="cursor-avatar svelte-fhhs4o" aria-hidden="true"></div>'), b_ = ne("<!> <!> <!>", 1), w_ = ne('<div class="cursor-layer-root" aria-hidden="true"></div>'), k_ = ne('<div class="cursor-layer-dev svelte-fhhs4o" aria-hidden="true"></div>'), __ = ne("<!> <!>", 1);
  function S_(t, e) {
    St(e, true);
    let n = It(e, "backend", 3, "dom"), r = It(e, "presences", 19, () => []), i = It(e, "dev", 3, false), a = It(e, "domFrameRects", 19, () => ({}));
    const c = ce(() => n() === "webgpu" || n() === "both"), u = ce(() => n() === "dom" || n() === "svg" || n() === "both");
    pt(() => {
      o(c) && e.sink && e.sink.setPresences(r());
    });
    const h = Ot(om()), f = ce(() => r().filter((I) => {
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
    function x() {
      if (!o(c) || !e.stage) return;
      const I = k();
      Object.keys(I).length > 0 && e.stage.measureWrite({
        op: "write",
        schema_version: 1,
        patches: I
      }), e.stage.render();
      const O = y();
      if (O.length > 0) {
        const H = e.stage.measurePatch(O, h.frame);
        sm(h, H);
      }
    }
    function b(I) {
      return h.values[I];
    }
    pt(() => {
      r(), e.localPointer, x();
    });
    var A = __(), L = yt(A);
    {
      var E = (I) => {
        var O = w_();
        lt(O, 21, () => o(f), (H) => H.playerId, (H, W) => {
          var he = b_(), ge = yt(he);
          {
            var ke = (xe) => {
              const ue = ce(() => a()[o(W).playerId]), se = ce(() => b(`editing-tool-cursor/${o(W).playerId}/outer/bounds`));
              var z = Wn(), be = yt(z);
              {
                var Pe = (_e) => {
                  const q = ce(() => o(ue) ?? o(se).bounds);
                  var Ae = g_();
                  let De;
                  de(() => {
                    De = tt(Ae, 1, "cursor-tool-frame svelte-fhhs4o", null, De, {
                      local: o(W).local
                    }), At(Ae, `left:${o(q).x ?? ""}px; top:${o(q).y ?? ""}px; width:${o(q).w ?? ""}px; height:${o(q).h ?? ""}px;`);
                  }), V(_e, Ae);
                };
                Re(be, (_e) => {
                  var _a2;
                  (o(ue) || ((_a2 = o(se)) == null ? void 0 : _a2.bounds)) && _e(Pe);
                });
              }
              V(xe, z);
            }, ee = ce(() => m(o(W)).includes("label") || m(o(W)).length === 0 && o(W).anchorSpace === "world-tile");
            Re(ge, (xe) => {
              o(ee) && xe(ke);
            });
          }
          var fe = P(ge, 2);
          {
            var Ce = (xe) => {
              const ue = ce(() => b(`editing-tool-cursor/${o(W).playerId}/outer/bounds`));
              var se = Wn(), z = yt(se);
              {
                var be = (Pe) => {
                  var _e = v_(), q = M(_e, true);
                  S(_e), de(() => {
                    At(_e, `left:${o(ue).bounds.x ?? ""}px; top:${o(ue).bounds.y + o(ue).bounds.h}px;`), te(q, o(W).toolId);
                  }), V(Pe, _e);
                };
                Re(z, (Pe) => {
                  var _a2;
                  ((_a2 = o(ue)) == null ? void 0 : _a2.bounds) && Pe(be);
                });
              }
              V(xe, se);
            }, me = ce(() => m(o(W)).includes("label"));
            Re(fe, (xe) => {
              o(me) && xe(Ce);
            });
          }
          var We = P(fe, 2);
          {
            var oe = (xe) => {
              const ue = ce(() => b(`player-avatars/${o(W).playerId}/icon/bounds`));
              var se = Wn(), z = yt(se);
              {
                var be = (Pe) => {
                  var _e = y_();
                  de(() => At(_e, `left:${o(ue).bounds.x ?? ""}px; top:${o(ue).bounds.y ?? ""}px; width:${o(ue).bounds.w ?? ""}px; height:${o(ue).bounds.h ?? ""}px;`)), V(Pe, _e);
                };
                Re(z, (Pe) => {
                  var _a2;
                  ((_a2 = o(ue)) == null ? void 0 : _a2.bounds) && Pe(be);
                });
              }
              V(xe, se);
            }, ve = ce(() => m(o(W)).includes("avatar") && o(W).avatar);
            Re(We, (xe) => {
              o(ve) && xe(oe);
            });
          }
          V(H, he);
        }), S(O), V(I, O);
      };
      Re(L, (I) => {
        o(u) && I(E);
      });
    }
    var N = P(L, 2);
    {
      var T = (I) => {
        var O = k_();
        de(() => At(O, `left:${e.localPointer.x ?? ""}px; top:${e.localPointer.y ?? ""}px;`)), V(I, O);
      };
      Re(N, (I) => {
        i() && e.localPointer && !e.stage && I(T);
      });
    }
    V(t, A), xt();
  }
  const Il = "SNAPSHOT.yml", Ll = "programs/micropolis/city.mop", qf = "programs/micropolis/city.yml", Uu = new TextEncoder(), Bu = new TextDecoder();
  function x_(t, e, n, r = {}, i = "micropolis") {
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
          Il,
          Uu.encode(Ml(a))
        ],
        [
          Ll,
          oo(t, e)
        ],
        [
          qf,
          Uu.encode(Ml(c))
        ]
      ]
    };
  }
  function T_(t, e, n) {
    var _a2;
    const r = (f) => {
      var _a3;
      return (_a3 = n.find(([v]) => v === f)) == null ? void 0 : _a3[1];
    }, i = r(Il);
    if (!i) throw new Error(`a snapshot has ${Il}`);
    const a = Ii(Bu.decode(i));
    if ((a == null ? void 0 : a.format) !== "snapshot" || a.version !== 1 || ((_a2 = a.requires) == null ? void 0 : _a2.program) !== "micropolis") throw new Error("not a Micropolis snapshot");
    const c = r(Ll);
    if (!c) throw new Error(`the snapshot has no ${Ll}`);
    if (!_l(t, e, c)) throw new Error("the engine could not load the snapshot's city");
    const u = r(qf), h = u ? Ii(Bu.decode(u)) : {};
    return h.name && e.setCityName(h.name), {
      header: a,
      sidecar: h
    };
  }
  function E_(t, e, n, r) {
    const i = {
      take() {
        const a = r.get();
        return x_(t.micropolisengine, t.micropolis, t.ticks, {
          ...a ? {
            view: a
          } : {},
          tool: r.tool(),
          speed: t.speed.id,
          paused: t.paused,
          ...A_()
        });
      },
      put(a) {
        const { header: c, sidecar: u } = T_(t.micropolisengine, t.micropolis, a);
        return t.ticks = c.cycles, u.view && r.set(u.view), u.speed && t.setSpeed(Bi(u.speed)), u.ui && Ff({
          ui: u.ui
        }), t.syncMapViews(), t.render(), u;
      },
      commands: e,
      log: n,
      ticks: () => t.ticks,
      restart(a) {
        t.setPaused(true);
        const c = t.micropolis;
        c.seedRandom(a), c.loadCity(t.cityFileName), c.seedRandom(a), c.speedCycle = 0, c.simLoops = 0, t.ticks = 0, t.syncMapViews(), t.drawViews();
      },
      step(a) {
        var _a2;
        const c = t.micropolis, u = c.simPaused;
        c.simPaused = false, c.setSpeed(t.speed.engineSpeed), c.setPasses(t.speed.passes);
        for (let h = 0; h < a; h++) t.ticks % (((_a2 = t.speed) == null ? void 0 : _a2.every) ?? 1) === 0 && c.simTick(), t.ticks += 1, c.animateTiles();
        c.simPaused = u, t.syncMapViews(), t.drawViews();
      }
    };
    return globalThis.micropolisPort = i, M_(i), i;
  }
  function A_() {
    const { ui: t, messages: e } = Rl("", "snapshot");
    return {
      ui: t,
      messages: e
    };
  }
  function P_(t) {
    try {
      const { hostname: e, protocol: n } = new URL(t);
      return e === "localhost" || e === "127.0.0.1" ? true : n === "https:" && (e === "hyperties.org" || e.endsWith(".hyperties.org"));
    } catch {
      return false;
    }
  }
  let $u = false;
  function M_(t) {
    typeof window > "u" || $u || ($u = true, window.addEventListener("message", async (e) => {
      const n = e.data;
      if (!n || n.micropolis !== "call" || !P_(e.origin) || !e.source) return;
      const r = (i) => e.source.postMessage({
        micropolis: "reply",
        id: n.id,
        ...i
      }, e.origin);
      try {
        const i = Array.isArray(n.args) ? n.args : [];
        let a;
        if (n.method === "take") a = t.take();
        else if (n.method === "put") a = t.put(i[0]);
        else if (n.method === "ticks") a = t.ticks();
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
  var C_ = ne('<div class="view-container svelte-1cyu9st" role="application" aria-label="Micropolis"><!> <div class="play-main svelte-1cyu9st"><div class="map-stack svelte-1cyu9st"><!> <!> <!> <!> <!> <!> <!></div> <!></div> <!> <!> <!></div>');
  V_ = function(t, e) {
    St(e, true);
    let n = null, r = X(null), i = null, a = X(false);
    const c = Jb();
    let u = X(null), h = X(false);
    pt(() => {
      const q = () => R(h, !!document.pointerLockElement);
      return document.addEventListener("pointerlockchange", q), () => document.removeEventListener("pointerlockchange", q);
    });
    const f = ce(() => {
      var _a2;
      return $r.open > 0 && (((_a2 = o(r)) == null ? void 0 : _a2.drawsPointer()) ?? false);
    });
    pt(() => {
      if (o(u)) return Mo();
    }), pt(() => {
      var _a2;
      (_a2 = o(r)) == null ? void 0 : _a2.liftPointer(o(f)), document.body.classList.toggle("pointer-lifted", o(f));
    });
    function v(q, Ae) {
      R(u, {
        x: q,
        y: Ae
      }, true);
    }
    su(v);
    function y(q, Ae) {
      _o(), typeof (Ae == null ? void 0 : Ae.action) == "string" && Lt.setActiveTool(Ae.action), R(u, null);
    }
    function m() {
      So(), R(u, null);
    }
    function k(q) {
      const Ae = q.target;
      if (!Ae || Ae.tagName === "CANVAS" || Ae.isContentEditable || Ae.tagName === "TEXTAREA" || Ae.tagName === "SELECT") return true;
      if (Ae.tagName === "INPUT") {
        const De = Ae.type;
        if (![
          "range",
          "checkbox",
          "radio",
          "button",
          "submit",
          "reset"
        ].includes(De) || De === "range" && /^(Arrow|Page|Home|End)/.test(q.key)) return true;
      }
      return !!((q.key === " " || q.key === "Enter") && Ae.closest('input, button, [role="button"], a'));
    }
    function x(q) {
      var _a2;
      q.defaultPrevented || k(q) || ((_a2 = o(r)) == null ? void 0 : _a2.onkeydown(q));
    }
    function b(q) {
      var _a2, _b2;
      ((_a2 = q.target) == null ? void 0 : _a2.tagName) !== "CANVAS" && ((_b2 = o(r)) == null ? void 0 : _b2.onkeyup(q));
    }
    pt(() => Cy((q) => {
      K.shakeFor(q), q <= 0 && hg();
    })), pt(() => My(fg));
    let A = X(null);
    pt(() => {
      const q = K.quake;
      if (!(!q.strength || !o(A))) return gy(o(A), q.strength, q.at);
    });
    function L(q) {
      var _a2;
      ((_a2 = q.target) == null ? void 0 : _a2.closest('input:not([type=range]):not([type=checkbox]):not([type=radio]), textarea, [contenteditable="true"]')) || q.preventDefault();
    }
    function E() {
      var _a2;
      return ((_a2 = o(r)) == null ? void 0 : _a2.getMapViewport()) ?? null;
    }
    const N = "local", T = ce(() => {
      Lt.toolRevision, Lt.hoverRevision;
      const q = Lt.hoverTile, Ae = Lt.activeToolId;
      if (!q) return [];
      const De = wo(q[0], q[1], Ae);
      return [
        {
          playerId: N,
          local: true,
          toolId: Ae,
          anchorSpace: "world-tile",
          visible: true,
          tile: De,
          rimPolicy: "fat",
          representations: {
            dom: []
          }
        }
      ];
    }), I = ce(() => {
      var _a2, _b2;
      K.mapCameraRevision, Lt.toolRevision, Lt.hoverRevision;
      const q = Lt.hoverTile, Ae = Lt.activeToolId, De = (_b2 = (_a2 = o(r)) == null ? void 0 : _a2.getMapViewport) == null ? void 0 : _b2.call(_a2);
      if (!q || !De || De.screenWidth <= 0 || De.screenHeight <= 0) return {};
      const Qe = wo(q[0], q[1], Ae), Z = Fm(De, Qe.x, Qe.y, Qe.w, Qe.h);
      return Z.w <= 0 || Z.h <= 0 ? {} : {
        [N]: Z
      };
    });
    let O = null, H = null;
    Hr(async () => {
      var _a2;
      if (console.log("MicropolisView: onMount: initializing micropolisengine..."), O = og(), H = fb(), i = () => {
        var _a3, _b2;
        (_b2 = (_a3 = o(r)) == null ? void 0 : _a3.render) == null ? void 0 : _b2.call(_a3);
      }, n = await qp(K.engineCallback, i), K.attach(n), n.setPaused(true), n.syncMapViews(), await o(r).initialize(n), R(a, ((_a2 = o(r)) == null ? void 0 : _a2.drawsOverlays()) ?? false, true), E_(n, Bt, ty, {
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
        q.micropolisSkywrite = zf, q.micropolisSkyPilot = Wf;
      }
    }), Ol(() => {
      console.log("MicropolisView: onDestroy"), O == null ? void 0 : O(), H == null ? void 0 : H(), K.registerMapPan(null), K.registerMapCamera(null), su(null), K.registerEarthquake(null), K.detach(), Vp(i || void 0);
    });
    var W = C_();
    Pn("keydown", zr, x), Pn("keyup", zr, b);
    var he = M(W);
    Fk(he, {});
    var ge = P(he, 2), ke = M(ge), ee = M(ke);
    on(Hy(ee, {
      onpie: v
    }), (q) => R(r, q, true), () => o(r));
    var fe = P(ee, 2);
    {
      let q = ce(() => !o(a));
      m_(fe, {
        getViewport: E,
        get simulator() {
          return n;
        },
        get draw() {
          return o(q);
        }
      });
    }
    var Ce = P(fe, 2);
    {
      var me = (q) => {
        S_(q, {
          backend: "dom",
          get presences() {
            return o(T);
          },
          get domFrameRects() {
            return o(I);
          }
        });
      };
      Re(Ce, (q) => {
        o(a) || q(me);
      });
    }
    var We = P(Ce, 2);
    vb(We, {});
    var oe = P(We, 2);
    Wk(oe, {});
    var ve = P(oe, 2);
    _b(ve, {});
    var xe = P(ve, 2);
    {
      var ue = (q) => {
        Po(q, {
          get pie() {
            return c;
          },
          get at() {
            return o(u);
          },
          pressed: true,
          get lock() {
            return Co;
          },
          onchoose: y,
          oncancel: m,
          onhighlight: (Ae, De) => ko(De)
        });
      };
      Re(xe, (q) => {
        o(u) && q(ue);
      });
    }
    S(ke);
    var se = P(ke, 2);
    Uk(se, {}), S(ge);
    var z = P(ge, 2);
    Pk(z, {});
    var be = P(z, 2);
    Qb(be, {});
    var Pe = P(be, 2);
    {
      var _e = (q) => {
        {
          let Ae = ce(() => ({
            x: $r.x,
            y: $r.y
          }));
          Kb(q, {
            get rows() {
              return ca.rows;
            },
            get hotX() {
              return ca.hotX;
            },
            get hotY() {
              return ca.hotY;
            },
            get at() {
              return o(Ae);
            }
          });
        }
      };
      Re(Pe, (q) => {
        o(f) && !o(h) && q(_e);
      });
    }
    S(W), on(W, (q) => R(A, q), () => o(A)), Pn("dragstart", W, (q) => q.preventDefault()), J("contextmenu", W, L), V(t, W), xt();
  };
  tn([
    "contextmenu"
  ]);
})();
export {
  V_ as M,
  __tla
};
