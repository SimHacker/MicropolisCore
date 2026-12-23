const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./BumLQSMV.js","./DC-H19Yu.js"])))=>i.map(i=>d[i]);
var __defProp = Object.defineProperty;
var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
var __publicField = (obj, key, value) => __defNormalProp(obj, typeof key !== "symbol" ? key + "" : key, value);
import { d as Mh, a as z, f as ne, c as On, e as Jn } from "./Mz4NNCXj.js";
import { o as Mr, a as nl } from "./Bp6k5A-L.js";
import { h as Ji, aP as Ch, aX as Ih, aY as Rh, aZ as Lh, a_ as au, Q as Sr, q as Oh, Y as sc, a$ as Fh, r as P, b as Nh, m as Dh, aw as lu, v as cr, u as Uh, a8 as K, ae as Ft, w as a, a9 as O, b0 as Ot, p as Tt, B as xt, t as ae, a as Et, c as I, s as L, x as se, aL as Cn, b1 as Ar, f as dt, b2 as Do, y as Bh, ak as $h } from "./DC-H19Yu.js";
import { d as Qt, a as re, e as Sn, s as oe } from "./CPdq5NI2.js";
import { i as Ce } from "./BZk5UivL.js";
import { b as pn } from "./C7QEeumo.js";
import { _ as Wh, p as St, c as zh } from "./DNw7_Vgv.js";
import { t as Hh, s as ht, c as Lr } from "./Bxg2B3Os.js";
import { d as Vh, r as Yh, c as qh, C as oc, a as jh, t as bs, p as Xh, D as Gh, b as Kh, P as Uo } from "./DwoEiqi5.js";
import { s as he, r as Gt, a as Pr, b as Ln } from "./DhGVzK4Z.js";
import { e as ct, i as Os } from "./BumLQSMV.js";
import { i as cu } from "./DLTWUJI6.js";
let d_;
let __tla = (async () => {
  function Bo(n, e = {}, t, r) {
    for (var i in t) {
      var o = t[i];
      e[i] !== o && (t[i] == null ? n.style.removeProperty(i) : n.style.setProperty(i, o, r));
    }
  }
  function Ct(n, e, t, r) {
    var i = n.__style;
    if (Ji || i !== e) {
      var o = Hh(e, r);
      (!Ji || o !== n.getAttribute("style")) && (o == null ? n.removeAttribute("style") : n.style.cssText = o), n.__style = e;
    } else r && (Array.isArray(r) ? (Bo(n, t == null ? void 0 : t[0], r[0]), Bo(n, t == null ? void 0 : t[1], r[1], "important")) : Bo(n, t, r));
    return r;
  }
  function ns(n, e, t = false) {
    if (n.multiple) {
      if (e == null) return;
      if (!Ih(e)) return Rh();
      for (var r of n.options) r.selected = e.includes(Hi(r));
      return;
    }
    for (r of n.options) {
      var i = Hi(r);
      if (Lh(i, e)) {
        r.selected = true;
        return;
      }
    }
    (!t || e !== void 0) && (n.selectedIndex = -1);
  }
  function ao(n) {
    var e = new MutationObserver(() => {
      ns(n, n.__value);
    });
    e.observe(n, {
      childList: true,
      subtree: true,
      attributes: true,
      attributeFilter: [
        "value"
      ]
    }), Ch(() => {
      e.disconnect();
    });
  }
  function Jh(n, e, t = e) {
    var r = /* @__PURE__ */ new WeakSet(), i = true;
    au(n, "change", (o) => {
      var c = o ? "[selected]" : ":checked", d;
      if (n.multiple) d = [].map.call(n.querySelectorAll(c), Hi);
      else {
        var h = n.querySelector(c) ?? n.querySelector("option:not([disabled])");
        d = h && Hi(h);
      }
      t(d), n.__value = d, Sr !== null && r.add(Sr);
    }), Oh(() => {
      var o = e();
      if (n === document.activeElement) {
        var c = Sr;
        if (r.has(c)) return;
      }
      if (ns(n, o, i), i && o === void 0) {
        var d = n.querySelector(":checked");
        d !== null && (o = Hi(d), t(o));
      }
      n.__value = o, i = false;
    }), ao(n);
  }
  function Hi(n) {
    return "__value" in n ? n.__value : n.value;
  }
  let $o = null;
  function Zh() {
    var _a2, _b2;
    if ($o === null) {
      var n = Dh("select");
      n.innerHTML = Mh("<option><span>t</span></option>"), $o = ((_b2 = (_a2 = n.firstChild) == null ? void 0 : _a2.firstChild) == null ? void 0 : _b2.nodeType) === 1;
    }
    return $o;
  }
  function Qh(n, e) {
    var t = Ji;
    Zh() || (sc(false), n.textContent = "", n.append(Fh("")));
    try {
      e();
    } finally {
      t && (Ji ? P(n) : (sc(true), Nh(n)));
    }
  }
  function ep(n, e, t = e) {
    var r = /* @__PURE__ */ new WeakSet();
    au(n, "input", async (i) => {
      var o = i ? n.defaultValue : n.value;
      if (o = Wo(n) ? zo(o) : o, t(o), Sr !== null && r.add(Sr), await lu(), o !== (o = e())) {
        var c = n.selectionStart, d = n.selectionEnd, h = n.value.length;
        if (n.value = o ?? "", d !== null) {
          var f = n.value.length;
          c === d && d === h && f > h ? (n.selectionStart = f, n.selectionEnd = f) : (n.selectionStart = c, n.selectionEnd = Math.min(d, f));
        }
      }
    }), (Ji && n.defaultValue !== n.value || cr(e) == null && n.value) && (t(Wo(n) ? zo(n.value) : n.value), Sr !== null && r.add(Sr)), Uh(() => {
      var i = e();
      if (n === document.activeElement) {
        var o = Sr;
        if (r.has(o)) return;
      }
      Wo(n) && i === zo(n.value) || n.type === "date" && !i && !n.value || i !== n.value && (n.value = i ?? "");
    });
  }
  function Wo(n) {
    var e = n.type;
    return e === "number" || e === "range";
  }
  function zo(n) {
    return n === "" ? null : +n;
  }
  const Gn = [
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
  ], lo = "normal";
  function ki(n) {
    return Gn.find((e) => e.id === n) ?? Gn.find((e) => e.id === lo);
  }
  function uu(n) {
    const e = n.engineSpeed === 3 ? 1 : n.engineSpeed === 2 ? 0.3333333333333333 : 0.2;
    return n.ticksPerSecond * n.passes * e / (n.every ?? 1);
  }
  async function tp(n = {}) {
    var _a2, _b2, _c2, _d2, _e2, _f2;
    var e;
    (function() {
      var _a3;
      function s(B) {
        B = B.split("-")[0];
        for (var ee = B.split(".").slice(0, 3); ee.length < 3; ) ee.push("00");
        return ee = ee.map((me, Me, Ee) => me.padStart(2, "0")), ee.join("");
      }
      var l = (B) => [
        B / 1e4 | 0,
        (B / 100 | 0) % 100,
        B % 100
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
      const { createRequire: s } = await Wh(async () => {
        const { createRequire: l } = await import("./BumLQSMV.js").then((u) => u._);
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
        var k = "build/micropolisengine.data", A = "micropolisengine.data", N = t.locateFile ? t.locateFile(A, "") : A, B = y.remote_package_size;
        async function ee(ve, He) {
          if (u) {
            var it = d("fs").readFileSync(ve);
            return new Uint8Array(it).buffer;
          }
          t.dataFileDownloads || (t.dataFileDownloads = {});
          try {
            var _t = await fetch(ve);
          } catch (Vn) {
            throw new Error(`Network Error: ${ve}`, {
              e: Vn
            });
          }
          if (!_t.ok) throw new Error(`${_t.status}: ${_t.url}`);
          const pt = [], Pt = _t.headers, Wt = Number(Pt.get("Content-Length") || He);
          let on = 0;
          t.setStatus && t.setStatus("Downloading data...");
          const En = _t.body.getReader();
          for (; ; ) {
            var { done: Vt, value: Qr } = await En.read();
            if (Vt) break;
            pt.push(Qr), on += Qr.length, t.dataFileDownloads[ve] = {
              loaded: on,
              total: Wt
            };
            let Vn = 0, ws = 0;
            for (const ic of Object.values(t.dataFileDownloads)) Vn += ic.loaded, ws += ic.total;
            t.setStatus && t.setStatus(`Downloading data... (${Vn}/${ws})`);
          }
          const Li = new Uint8Array(pt.map((Vn) => Vn.length).reduce((Vn, ws) => Vn + ws, 0));
          let rc = 0;
          for (const Vn of pt) Li.set(Vn, rc), rc += Vn.length;
          return Li.buffer;
        }
        var me, Me = t.getPreloadedPackage && t.getPreloadedPackage(N, B);
        Me || (me = ee(N, B));
        async function Ee(ve) {
          function He(Pt, Wt) {
            if (!Pt) throw new Error(Wt);
          }
          ve.FS_createPath("/", "cities", true, true);
          for (var it of y.files) {
            var _t = it.filename;
            ve.addRunDependency(`fp ${_t}`);
          }
          async function pt(Pt) {
            He(Pt, "Loading data file failed."), He(Pt.constructor.name === ArrayBuffer.name, "bad input to processPackageData " + Pt.constructor.name);
            var Wt = new Uint8Array(Pt);
            for (var on of y.files) {
              var En = on.filename, Vt = Wt.subarray(on.start, on.end);
              ve.FS_createDataFile(En, null, Vt, true, true, true), ve.removeRunDependency(`fp ${En}`);
            }
            ve.removeRunDependency("datafile_build/micropolisengine.data");
          }
          ve.addRunDependency("datafile_build/micropolisengine.data"), ve.preloadResults || (ve.preloadResults = {}), ve.preloadResults[k] = {
            fromCache: false
          }, Me || (Me = await me), pt(Me);
        }
        t.calledRun ? Ee(t) : (t.preRun || (t.preRun = []), t.preRun.push(Ee));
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
    }, b = import.meta.url, w = "";
    function g(s) {
      return t.locateFile ? t.locateFile(s, w) : w + s;
    }
    var _, S;
    if (o) {
      if (!(((_e2 = (_d2 = globalThis.process) == null ? void 0 : _d2.versions) == null ? void 0 : _e2.node) && ((_f2 = globalThis.process) == null ? void 0 : _f2.type) != "renderer")) throw new Error("not compiled for this environment (did you build to HTML and try to run it not on the web, or set ENVIRONMENT to something - like node - and run it someplace else - like on the web?)");
      var v = d("node:fs");
      b.startsWith("file:") && (w = d("node:path").dirname(d("node:url").fileURLToPath(b)) + "/"), S = (l) => {
        l = C(l) ? new URL(l) : l;
        var u = v.readFileSync(l);
        return x(Buffer.isBuffer(u)), u;
      }, _ = async (l, u = true) => {
        l = C(l) ? new URL(l) : l;
        var p = v.readFileSync(l, u ? void 0 : "utf8");
        return x(u ? Buffer.isBuffer(p) : typeof p == "string"), p;
      }, process.argv.length > 1 && process.argv[1].replace(/\\/g, "/"), process.argv.slice(2), f = (l, u) => {
        throw process.exitCode = l, u;
      };
    } else if (!c) if (r || i) {
      try {
        w = new URL(".", b).href;
      } catch {
      }
      if (!(globalThis.window || globalThis.WorkerGlobalScope)) throw new Error("not compiled for this environment (did you build to HTML and try to run it not on the web, or set ENVIRONMENT to something - like node - and run it someplace else - like on the web?)");
      i && (S = (s) => {
        var l = new XMLHttpRequest();
        return l.open("GET", s, false), l.responseType = "arraybuffer", l.send(null), new Uint8Array(l.response);
      }), _ = async (s) => {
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
    var R = false;
    function x(s, l) {
      s || Z("Assertion failed" + (l ? ": " + l : ""));
    }
    var C = (s) => s.startsWith("file://");
    function D() {
      var s = Oo();
      x((s & 3) == 0), s == 0 && (s += 4), q[s >> 2] = 34821223, q[s + 4 >> 2] = 2310721022, q[0] = 1668509029;
    }
    function j() {
      if (!R) {
        var s = Oo();
        s == 0 && (s += 4);
        var l = q[s >> 2], u = q[s + 4 >> 2];
        (l != 34821223 || u != 2310721022) && Z(`Stack overflow! Stack cookie has been overwritten at ${ze(s)}, expected hex dwords 0x89BACDFE and 0x2135467, but received ${ze(u)} ${ze(l)}`), q[0] != 1668509029 && Z("Runtime error: The application has corrupted its heap memory area (address zero)!");
      }
    }
    (() => {
      var s = new Int16Array(1), l = new Int8Array(s.buffer);
      s[0] = 25459, (l[0] !== 115 || l[1] !== 99) && Z("Runtime error: expected the system to be little-endian! (Run with -sSUPPORT_BIG_ENDIAN to bypass)");
    })();
    function W(s) {
      Object.getOwnPropertyDescriptor(t, s) || Object.defineProperty(t, s, {
        configurable: true,
        set() {
          Z(`Attempt to set \`Module.${s}\` after it has already been processed.  This can happen, for example, when code is injected via '--post-js' rather than '--pre-js'`);
        }
      });
    }
    function te(s) {
      return () => x(false, `call to '${s}' via reference taken before Wasm module initialization`);
    }
    function ue(s) {
      Object.getOwnPropertyDescriptor(t, s) && Z(`\`Module.${s}\` was supplied but \`${s}\` not included in INCOMING_MODULE_JS_API`);
    }
    function X(s) {
      return s === "FS_createPath" || s === "FS_createDataFile" || s === "FS_createPreloadedFile" || s === "FS_preloadFile" || s === "FS_unlink" || s === "addRunDependency" || s === "FS_createLazyFile" || s === "FS_createDevice" || s === "removeRunDependency";
    }
    function G(s) {
      le(s);
    }
    function le(s) {
      Object.getOwnPropertyDescriptor(t, s) || Object.defineProperty(t, s, {
        configurable: true,
        get() {
          var l = `'${s}' was not exported. add it to EXPORTED_RUNTIME_METHODS (see the Emscripten FAQ)`;
          X(s) && (l += ". Alternatively, forcing filesystem support (-sFORCE_FILESYSTEM) can export this for you"), Z(l);
        }
      });
    }
    var pe, ge, Re = false;
    function _e() {
      var s = ys.buffer;
      je = new Int8Array(s), Fe = new Int16Array(s), Ze = new Uint8Array(s), t.HEAPU16 = fe = new Uint16Array(s), $e = new Int32Array(s), q = new Uint32Array(s), It = new Float32Array(s), J = new Float64Array(s), Ve = new BigInt64Array(s), et = new BigUint64Array(s);
    }
    x(globalThis.Int32Array && globalThis.Float64Array && Int32Array.prototype.subarray && Int32Array.prototype.set, "JS engine does not provide full typed array support");
    function Pe() {
      if (t.preRun) for (typeof t.preRun == "function" && (t.preRun = [
        t.preRun
      ]); t.preRun.length; ) be(t.preRun.shift());
      W("preRun"), st(Y);
    }
    function Se() {
      x(!Re), Re = true, j(), !t.noFSInit && !m.initialized && m.init(), Zr.__wasm_call_ctors(), m.ignorePermissions = false;
    }
    function Ie() {
      if (j(), t.postRun) for (typeof t.postRun == "function" && (t.postRun = [
        t.postRun
      ]); t.postRun.length; ) gt(t.postRun.shift());
      W("postRun"), st(ot);
    }
    function Z(s) {
      var _a3;
      (_a3 = t.onAbort) == null ? void 0 : _a3.call(t, s), s = `Aborted(${s})`, M(s), R = true;
      var l = new WebAssembly.RuntimeError(s);
      throw ge == null ? void 0 : ge(l), l;
    }
    function $(s, l) {
      return (...u) => {
        x(Re, `native function \`${s}\` called before runtime initialization`);
        var p = Zr[s];
        return x(p, `exported native function \`${s}\` not found`), x(u.length <= l, `native function \`${s}\` called with ${u.length} args but expects ${l}`), p(...u);
      };
    }
    var de;
    function xe() {
      return t.locateFile ? g("micropolisengine.wasm") : new URL("" + new URL("../assets/micropolisengine.B441rtZA.wasm", import.meta.url).href, import.meta.url).href;
    }
    function V(s) {
      if (s == de && E) return new Uint8Array(E);
      if (S) return S(s);
      throw "both async and sync fetching of the wasm failed";
    }
    async function we(s) {
      if (!E) try {
        var l = await _(s);
        return new Uint8Array(l);
      } catch {
      }
      return V(s);
    }
    async function Oe(s, l) {
      try {
        var u = await we(s), p = await WebAssembly.instantiate(u, l);
        return p;
      } catch (y) {
        M(`failed to asynchronously prepare wasm: ${y}`), C(s) && M(`warning: Loading from a file URI (${s}) is not supported in most browsers. See https://emscripten.org/docs/getting_started/FAQ.html#how-do-i-run-a-local-webserver-for-testing-why-does-my-program-stall-in-downloading-or-preparing`), Z(y);
      }
    }
    async function ye(s, l, u) {
      if (!s && !o) try {
        var p = fetch(l, {
          credentials: "same-origin"
        }), y = await WebAssembly.instantiateStreaming(p, u);
        return y;
      } catch (k) {
        M(`wasm streaming compile failed: ${k}`), M("falling back to ArrayBuffer instantiation");
      }
      return Oe(l, u);
    }
    function qe() {
      var s = {
        env: tc,
        wasi_snapshot_preview1: tc
      };
      return s;
    }
    async function ie() {
      function s(A, N) {
        return Zr = A.exports, Eh(Zr), _e(), Zr;
      }
      var l = t;
      function u(A) {
        return x(t === l, "the Module object should not be replaced during async compilation - perhaps the order of HTML elements is wrong?"), l = null, s(A.instance);
      }
      var p = qe();
      if (t.instantiateWasm) return new Promise((A, N) => {
        try {
          t.instantiateWasm(p, (B, ee) => {
            A(s(B, ee));
          });
        } catch (B) {
          M(`Module.instantiateWasm callback failed with error: ${B}`), N(B);
        }
      });
      de ?? (de = xe());
      var y = await ye(E, de, p), k = u(y);
      return k;
    }
    class ke {
      constructor(l) {
        __publicField(this, "name", "ExitStatus");
        this.message = `Program terminated with exit(${l})`, this.status = l;
      }
    }
    var Fe, $e, Ve, je, It, J, fe, q, et, Ze, st = (s) => {
      for (; s.length > 0; ) s.shift()(t);
    }, ot = [], gt = (s) => ot.push(s), Y = [], be = (s) => Y.push(s), De = true;
    function ze(s) {
      return x(typeof s == "number", `ptrToString expects a number, got ${typeof s}`), s >>>= 0, "0x" + s.toString(16).padStart(8, "0");
    }
    var tt = (s) => {
      tt.shown || (tt.shown = {}), tt.shown[s] || (tt.shown[s] = 1, o && (s = "warning: " + s), M(s));
    }, ft = globalThis.TextDecoder && new TextDecoder(), at = (s, l, u, p) => {
      var y = l + u;
      if (p) return y;
      for (; s[l] && !(l >= y); ) ++l;
      return l;
    }, At = (s, l = 0, u, p) => {
      var y = at(s, l, u, p);
      if (y - l > 16 && s.buffer && ft) return ft.decode(s.subarray(l, y));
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
        var B = s[l++] & 63;
        if ((A & 240) == 224 ? A = (A & 15) << 12 | N << 6 | B : ((A & 248) != 240 && tt(`Invalid UTF-8 leading byte ${ze(A)} encountered when deserializing a UTF-8 string in wasm memory to a JS string!`), A = (A & 7) << 18 | N << 12 | B << 6 | s[l++] & 63), A < 65536) k += String.fromCharCode(A);
        else {
          var ee = A - 65536;
          k += String.fromCharCode(55296 | ee >> 10, 56320 | ee & 1023);
        }
      }
      return k;
    }, zt = (s, l, u) => (x(typeof s == "number", `UTF8ToString expects a number (got ${typeof s})`), s ? At(Ze, s, l, u) : ""), Qe = (s, l, u, p) => Z(`Assertion failed: ${zt(s)}, at: ` + [
      l ? zt(l) : "unknown filename",
      u,
      p ? zt(p) : "unknown function"
    ]);
    class lt {
      constructor(l) {
        this.excPtr = l, this.ptr = l - 24;
      }
      set_type(l) {
        q[this.ptr + 4 >> 2] = l;
      }
      get_type() {
        return q[this.ptr + 4 >> 2];
      }
      set_destructor(l) {
        q[this.ptr + 8 >> 2] = l;
      }
      get_destructor() {
        return q[this.ptr + 8 >> 2];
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
        q[this.ptr + 16 >> 2] = l;
      }
      get_adjusted_ptr() {
        return q[this.ptr + 16 >> 2];
      }
    }
    var mn = (s, l, u) => {
      var p = new lt(s);
      p.init(l, u), x(false, "Exception thrown, but exception catching is not enabled. Compile with -sNO_DISABLE_EXCEPTION_CATCHING or -sEXCEPTION_CATCHING_ALLOWED=[..] to catch.");
    }, an = () => {
      x(qt.varargs != null);
      var s = $e[+qt.varargs >> 2];
      return qt.varargs += 4, s;
    }, yn = an, Ge = {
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
        var l = Ge.isAbs(s), u = s.slice(-1) === "/";
        return s = Ge.normalizeArray(s.split("/").filter((p) => !!p), !l).join("/"), !s && !l && (s = "."), s && u && (s += "/"), (l ? "/" : "") + s;
      },
      dirname: (s) => {
        var l = Ge.splitPath(s), u = l[0], p = l[1];
        return !u && !p ? "." : (p && (p = p.slice(0, -1)), u + p);
      },
      basename: (s) => s && s.match(/([^\/]+|\/)\/*$/)[1],
      join: (...s) => Ge.normalize(s.join("/")),
      join2: (s, l) => Ge.normalize(s + "/" + l)
    }, wn = () => {
      if (o) {
        var s = d("node:crypto");
        return (l) => s.randomFillSync(l);
      }
      return (l) => (crypto.getRandomValues(l), 0);
    }, en = (s) => (en = wn())(s), dn = {
      resolve: (...s) => {
        for (var l = "", u = false, p = s.length - 1; p >= -1 && !u; p--) {
          var y = p >= 0 ? s[p] : m.cwd();
          if (typeof y != "string") throw new TypeError("Arguments to path.resolve must be strings");
          if (!y) return "";
          l = y + "/" + l, u = Ge.isAbs(y);
        }
        return l = Ge.normalizeArray(l.split("/").filter((k) => !!k), !u).join("/"), (u ? "/" : "") + l || ".";
      },
      relative: (s, l) => {
        s = dn.resolve(s).slice(1), l = dn.resolve(l).slice(1);
        function u(ee) {
          for (var me = 0; me < ee.length && ee[me] === ""; me++) ;
          for (var Me = ee.length - 1; Me >= 0 && ee[Me] === ""; Me--) ;
          return me > Me ? [] : ee.slice(me, Me - me + 1);
        }
        for (var p = u(s.split("/")), y = u(l.split("/")), k = Math.min(p.length, y.length), A = k, N = 0; N < k; N++) if (p[N] !== y[N]) {
          A = N;
          break;
        }
        for (var B = [], N = A; N < p.length; N++) B.push("..");
        return B = B.concat(y.slice(A)), B.join("/");
      }
    }, xn = [], gn = (s) => {
      for (var l = 0, u = 0; u < s.length; ++u) {
        var p = s.charCodeAt(u);
        p <= 127 ? l++ : p <= 2047 ? l += 2 : p >= 55296 && p <= 57343 ? (l += 4, ++u) : l += 3;
      }
      return l;
    }, Fn = (s, l, u, p) => {
      if (x(typeof s == "string", `stringToUTF8Array expects a string (got ${typeof s})`), !(p > 0)) return 0;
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
          N > 1114111 && tt(`Invalid Unicode code point ${ze(N)} encountered when serializing a JS string to a UTF-8 string in wasm memory! (Valid unicode code points should be in range 0-0x10FFFF).`), l[u++] = 240 | N >> 18, l[u++] = 128 | N >> 12 & 63, l[u++] = 128 | N >> 6 & 63, l[u++] = 128 | N & 63, A++;
        }
      }
      return l[u] = 0, u - y;
    }, Tn = (s, l, u) => {
      var p = gn(s) + 1, y = new Array(p), k = Fn(s, y, 0, y.length);
      return y.length = k, y;
    }, Cr = () => {
      var _a3;
      if (!xn.length) {
        var s = null;
        if (o) {
          var l = 256, u = Buffer.alloc(l), p = 0, y = process.stdin.fd;
          try {
            p = v.readSync(y, u, 0, l);
          } catch (k) {
            if (k.toString().includes("EOF")) p = 0;
            else throw k;
          }
          p > 0 && (s = u.slice(0, p).toString("utf-8"));
        } else ((_a3 = globalThis.window) == null ? void 0 : _a3.prompt) && (s = window.prompt("Input: "), s !== null && (s += `
`));
        if (!s) return null;
        xn = Tn(s);
      }
      return xn.shift();
    }, fn = {
      ttys: [],
      init() {
      },
      shutdown() {
      },
      register(s, l) {
        fn.ttys[s] = {
          input: [],
          output: [],
          ops: l
        }, m.registerDevice(s, fn.stream_ops);
      },
      stream_ops: {
        open(s) {
          var l = fn.ttys[s.node.rdev];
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
          return Cr();
        },
        put_char(s, l) {
          l === null || l === 10 ? (T(At(s.output)), s.output = []) : l != 0 && s.output.push(l);
        },
        fsync(s) {
          var _a3;
          ((_a3 = s.output) == null ? void 0 : _a3.length) > 0 && (T(At(s.output)), s.output = []);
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
          l === null || l === 10 ? (M(At(s.output)), s.output = []) : l != 0 && s.output.push(l);
        },
        fsync(s) {
          var _a3;
          ((_a3 = s.output) == null ? void 0 : _a3.length) > 0 && (M(At(s.output)), s.output = []);
        }
      }
    }, vt = (s) => {
      Z("internal error: mmapAlloc called but `emscripten_builtin_memalign` native symbol not exported");
    }, Te = {
      ops_table: null,
      mount(s) {
        return Te.createNode(null, "/", 16895, 0);
      },
      createNode(s, l, u, p) {
        if (m.isBlkdev(u) || m.isFIFO(u)) throw new m.ErrnoError(63);
        Te.ops_table || (Te.ops_table = {
          dir: {
            node: {
              getattr: Te.node_ops.getattr,
              setattr: Te.node_ops.setattr,
              lookup: Te.node_ops.lookup,
              mknod: Te.node_ops.mknod,
              rename: Te.node_ops.rename,
              unlink: Te.node_ops.unlink,
              rmdir: Te.node_ops.rmdir,
              readdir: Te.node_ops.readdir,
              symlink: Te.node_ops.symlink
            },
            stream: {
              llseek: Te.stream_ops.llseek
            }
          },
          file: {
            node: {
              getattr: Te.node_ops.getattr,
              setattr: Te.node_ops.setattr
            },
            stream: {
              llseek: Te.stream_ops.llseek,
              read: Te.stream_ops.read,
              write: Te.stream_ops.write,
              mmap: Te.stream_ops.mmap,
              msync: Te.stream_ops.msync
            }
          },
          link: {
            node: {
              getattr: Te.node_ops.getattr,
              setattr: Te.node_ops.setattr,
              readlink: Te.node_ops.readlink
            },
            stream: {}
          },
          chrdev: {
            node: {
              getattr: Te.node_ops.getattr,
              setattr: Te.node_ops.setattr
            },
            stream: m.chrdev_stream_ops
          }
        });
        var y = m.createNode(s, l, u, p);
        return m.isDir(y.mode) ? (y.node_ops = Te.ops_table.dir.node, y.stream_ops = Te.ops_table.dir.stream, y.contents = {}) : m.isFile(y.mode) ? (y.node_ops = Te.ops_table.file.node, y.stream_ops = Te.ops_table.file.stream, y.usedBytes = 0, y.contents = Te.emptyFileContents ?? (Te.emptyFileContents = new Uint8Array(0))) : m.isLink(y.mode) ? (y.node_ops = Te.ops_table.link.node, y.stream_ops = Te.ops_table.link.stream) : m.isChrdev(y.mode) && (y.node_ops = Te.ops_table.chrdev.node, y.stream_ops = Te.ops_table.chrdev.stream), y.atime = y.mtime = y.ctime = Date.now(), s && (s.contents[l] = y, s.atime = s.mtime = s.ctime = y.atime), y;
      },
      getFileDataAsTypedArray(s) {
        return x(m.isFile(s.mode), "getFileDataAsTypedArray called on non-file"), s.contents.subarray(0, s.usedBytes);
      },
      expandFileStorage(s, l) {
        var u = s.contents.length;
        if (!(u >= l)) {
          var p = 1024 * 1024;
          l = Math.max(l, u * (u < p ? 2 : 1.125) >>> 0), u && (l = Math.max(l, 256));
          var y = Te.getFileDataAsTypedArray(s);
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
          l.size !== void 0 && Te.resizeFileStorage(s, l.size);
        },
        lookup(s, l) {
          throw new m.ErrnoError(44);
        },
        mknod(s, l, u, p) {
          return Te.createNode(s, l, u, p);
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
          var p = Te.createNode(s, l, 41471, 0);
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
          return x(A >= 0), l.set(k.subarray(y, y + A), u), A;
        },
        write(s, l, u, p, y, k) {
          if (x(l.subarray, "FS.write expects a TypedArray"), l.buffer === je.buffer && (k = false), !p) return 0;
          var A = s.node;
          return A.mtime = A.ctime = Date.now(), k ? (x(y === 0, "canOwn must imply no weird position inside the file"), A.contents = l.subarray(u, u + p), A.usedBytes = p) : A.usedBytes === 0 && y === 0 ? (A.contents = l.slice(u, u + p), A.usedBytes = p) : (Te.expandFileStorage(A, y + p), A.contents.set(l.subarray(u, u + p), y), A.usedBytes = Math.max(A.usedBytes, y + p)), p;
        },
        llseek(s, l, u) {
          var p = l;
          if (u === 1 ? p += s.position : u === 2 && m.isFile(s.node.mode) && (p += s.node.usedBytes), p < 0) throw new m.ErrnoError(28);
          return p;
        },
        mmap(s, l, u, p, y) {
          if (!m.isFile(s.node.mode)) throw new m.ErrnoError(43);
          var k, A, N = s.node.contents;
          if (!(y & 2) && N.buffer === je.buffer) A = false, k = N.byteOffset;
          else {
            if (A = true, k = vt(), !k) throw new m.ErrnoError(48);
            N && ((u > 0 || u + l < N.length) && (N.subarray ? N = N.subarray(u, u + l) : N = Array.prototype.slice.call(N, u, u + l)), je.set(N, k));
          }
          return {
            ptr: k,
            allocated: A
          };
        },
        msync(s, l, u, p, y) {
          return Te.stream_ops.write(s, l, 0, p, u, false), 0;
        }
      }
    }, Ht = (s) => {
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
    }, nn = (s) => (typeof s == "string" && (s = Tn(s)), s.subarray || (s = new Uint8Array(s)), s), tn = (s, l) => {
      var u = 0;
      return s && (u |= 365), l && (u |= 146), u;
    }, Mi = (s) => zt(Ql(s)), U = {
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
    }, Q = async (s) => {
      var l = await _(s);
      return x(l, `Loading data file "${s}" failed (no arrayBuffer).`), new Uint8Array(l);
    }, Ae = (...s) => m.createDataFile(...s), Ke = (s) => {
      for (var l = s; ; ) {
        if (!yt[s]) return s;
        s = l + Math.random();
      }
    }, Ye = 0, Ne = null, yt = {}, ut = null, rn = (s) => {
      var _a3;
      if (Ye--, (_a3 = t.monitorRunDependencies) == null ? void 0 : _a3.call(t, Ye), x(s, "removeRunDependency requires an ID"), x(yt[s]), delete yt[s], Ye == 0 && (ut !== null && (clearInterval(ut), ut = null), Ne)) {
        var l = Ne;
        Ne = null, l();
      }
    }, sn = (s) => {
      var _a3, _b3;
      Ye++, (_a3 = t.monitorRunDependencies) == null ? void 0 : _a3.call(t, Ye), x(s, "addRunDependency requires an ID"), x(!yt[s]), yt[s] = 1, ut === null && globalThis.setInterval && (ut = setInterval(() => {
        if (R) {
          clearInterval(ut), ut = null;
          return;
        }
        var l = false;
        for (var u in yt) l || (l = true, M("still waiting on run dependencies:")), M(`dependency: ${u}`);
        l && M("(end of list)");
      }, 1e4), (_b3 = ut.unref) == null ? void 0 : _b3.call(ut));
    }, Rn = [], Nn = async (s, l) => {
      typeof Browser < "u" && Browser.init();
      for (var u of Rn) if (u.canHandle(l)) return x(u.handle.constructor.name === "AsyncFunction", "Filesystem plugin handlers must be async functions (See #24914)"), u.handle(s, l);
      return s;
    }, jt = async (s, l, u, p, y, k, A, N) => {
      var B = l ? dn.resolve(Ge.join2(s, l)) : s, ee = Ke(`cp ${B}`);
      sn(ee);
      try {
        var me = u;
        typeof u == "string" && (me = await Q(u)), me = await Nn(me, B), N == null ? void 0 : N(), k || Ae(s, l, me, p, y, A);
      } finally {
        rn(ee);
      }
    }, ln = (s, l, u, p, y, k, A, N, B, ee) => {
      jt(s, l, u, p, y, N, B, ee).then(k).catch(A);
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
          super(Re ? Mi(s) : "");
          __publicField(this, "name", "ErrnoError");
          this.errno = s;
          for (var l in U) if (U[l] === s) {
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
        l.follow_mount ?? (l.follow_mount = true), Ge.isAbs(s) || (s = m.cwd() + "/" + s);
        e: for (var u = 0; u < 40; u++) {
          for (var p = s.split("/").filter((ee) => !!ee), y = m.root, k = "/", A = 0; A < p.length; A++) {
            var N = A === p.length - 1;
            if (N && l.parent) break;
            if (p[A] !== ".") {
              if (p[A] === "..") {
                if (k = Ge.dirname(k), m.isRoot(y)) {
                  s = k + "/" + p.slice(A + 1).join("/"), u--;
                  continue e;
                } else y = y.parent;
                continue;
              }
              k = Ge.join2(k, p[A]);
              try {
                y = m.lookupNode(y, p[A]);
              } catch (ee) {
                if ((ee == null ? void 0 : ee.errno) === 44 && N && l.noent_okay) return {
                  path: k
                };
                throw ee;
              }
              if (m.isMountpoint(y) && (!N || l.follow_mount) && (y = y.mounted.root), m.isLink(y.mode) && (!N || l.follow)) {
                if (!y.node_ops.readlink) throw new m.ErrnoError(52);
                var B = y.node_ops.readlink(y);
                Ge.isAbs(B) || (B = Ge.dirname(k) + "/" + B), s = B + "/" + p.slice(A + 1).join("/");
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
        x(typeof s == "object");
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
        typeof s == "function" && (l = s, s = false), m.syncFSRequests++, m.syncFSRequests > 1 && M(`warning: ${m.syncFSRequests} FS.syncfs operations in flight at once, probably just doing extra work`);
        var u = m.getMounts(m.root.mount), p = 0;
        function y(N) {
          return x(m.syncFSRequests > 0), m.syncFSRequests--, l(N);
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
        }, B = s.mount(N);
        return B.mount = N, N.root = B, p ? m.root = B : k && (k.mounted = N, k.mount && k.mount.mounts.push(N)), B;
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
        var B = u.mount.mounts.indexOf(p);
        x(B !== -1), u.mount.mounts.splice(B, 1);
      },
      lookup(s, l) {
        return s.node_ops.lookup(s, l);
      },
      mknod(s, l, u) {
        var p = m.lookupPath(s, {
          parent: true
        }), y = p.node, k = Ge.basename(s);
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
          (p || Ge.isAbs(s)) && (p += "/"), p += y;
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
        if (!dn.resolve(s)) throw new m.ErrnoError(44);
        var u = m.lookupPath(l, {
          parent: true
        }), p = u.node;
        if (!p) throw new m.ErrnoError(44);
        var y = Ge.basename(l), k = m.mayCreate(p, y);
        if (k) throw new m.ErrnoError(k);
        if (!p.node_ops.symlink) throw new m.ErrnoError(63);
        return p.node_ops.symlink(p, y, s);
      },
      rename(s, l) {
        var u = Ge.dirname(s), p = Ge.dirname(l), y = Ge.basename(s), k = Ge.basename(l), A, N, B;
        if (A = m.lookupPath(s, {
          parent: true
        }), N = A.node, A = m.lookupPath(l, {
          parent: true
        }), B = A.node, !N || !B) throw new m.ErrnoError(44);
        if (N.mount !== B.mount) throw new m.ErrnoError(75);
        var ee = m.lookupNode(N, y), me = dn.relative(s, p);
        if (me.charAt(0) !== ".") throw new m.ErrnoError(28);
        if (me = dn.relative(l, u), me.charAt(0) !== ".") throw new m.ErrnoError(55);
        var Me;
        try {
          Me = m.lookupNode(B, k);
        } catch {
        }
        if (ee !== Me) {
          var Ee = m.isDir(ee.mode), ve = m.mayDelete(N, y, Ee);
          if (ve) throw new m.ErrnoError(ve);
          if (ve = Me ? m.mayDelete(B, k, Ee) : m.mayCreate(B, k), ve) throw new m.ErrnoError(ve);
          if (!N.node_ops.rename) throw new m.ErrnoError(63);
          if (m.isMountpoint(ee) || Me && m.isMountpoint(Me)) throw new m.ErrnoError(10);
          if (B !== N && (ve = m.nodePermissions(N, "w"), ve)) throw new m.ErrnoError(ve);
          m.hashRemoveNode(ee);
          try {
            N.node_ops.rename(ee, B, k), ee.parent = B;
          } catch (He) {
            throw He;
          } finally {
            m.hashAddNode(ee);
          }
        }
      },
      rmdir(s) {
        var l = m.lookupPath(s, {
          parent: true
        }), u = l.node, p = Ge.basename(s), y = m.lookupNode(u, p), k = m.mayDelete(u, p, true);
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
        var p = Ge.basename(s), y = m.lookupNode(u, p), k = m.mayDelete(u, p, false);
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
        l = Ht(l), l & 64 ? u = u & 4095 | 32768 : u = 0;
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
        var B = m.createStream({
          node: p,
          path: m.getPath(p),
          flags: l,
          seekable: true,
          position: 0,
          stream_ops: p.stream_ops,
          ungotten: [],
          error: false
        });
        return B.stream_ops.open && B.stream_ops.open(B), A && m.chmod(p, u & 511), B;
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
        if (x(u >= 0), p < 0 || y < 0) throw new m.ErrnoError(28);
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
        if (x(u >= 0), x(l.subarray, "FS.write expects a TypedArray"), p < 0 || y < 0) throw new m.ErrnoError(28);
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
        return x(u >= 0), s.stream_ops.msync ? s.stream_ops.msync(s, l, u, p, y) : 0;
      },
      ioctl(s, l, u) {
        if (!s.stream_ops.ioctl) throw new m.ErrnoError(59);
        return s.stream_ops.ioctl(s, l, u);
      },
      readFile(s, l = {}) {
        l.flags = l.flags || 0, l.encoding = l.encoding || "binary", l.encoding !== "utf8" && l.encoding !== "binary" && Z(`Invalid encoding type "${l.encoding}"`);
        var u = m.open(s, l.flags), p = m.stat(s), y = p.size, k = new Uint8Array(y);
        return m.read(u, k, 0, y, 0), l.encoding === "utf8" && (k = At(k)), m.close(u), k;
      },
      writeFile(s, l, u = {}) {
        u.flags = u.flags || 577;
        var p = m.open(s, u.flags, u.mode);
        l = nn(l), m.write(p, l, 0, l.byteLength, void 0, u.canOwn), m.close(p);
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
        }), m.mkdev("/dev/null", m.makedev(1, 3)), fn.register(m.makedev(5, 0), fn.default_tty_ops), fn.register(m.makedev(6, 0), fn.default_tty1_ops), m.mkdev("/dev/tty", m.makedev(5, 0)), m.mkdev("/dev/tty1", m.makedev(6, 0));
        var s = new Uint8Array(1024), l = 0, u = () => (l === 0 && (en(s), l = s.byteLength), s[--l]);
        m.createDevice("/dev", "random", u), m.createDevice("/dev", "urandom", u), m.mkdir("/dev/shm"), m.mkdir("/dev/shm/tmp");
      },
      createSpecialDirectories() {
        m.mkdir("/proc");
        var s = m.mkdir("/proc/self");
        m.mkdir("/proc/self/fd"), m.mount({
          mount() {
            var l = m.createNode(s, "fd", 16895, 73);
            return l.stream_ops = {
              llseek: Te.stream_ops.llseek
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
        x(p.fd === 0, `invalid handle for stdin (${p.fd})`), x(y.fd === 1, `invalid handle for stdout (${y.fd})`), x(k.fd === 2, `invalid handle for stderr (${k.fd})`);
      },
      staticInit() {
        m.nameTable = new Array(4096), m.mount(Te, {}, "/"), m.createDefaultDirectories(), m.createDefaultDevices(), m.createSpecialDirectories(), m.filesystems = {
          MEMFS: Te
        };
      },
      init(s, l, u) {
        x(!m.initialized, "FS.init was previously called. If you want to initialize later with custom parameters, remove any earlier calls (note that one is automatically added to the generated code)"), m.initialized = true, s ?? (s = t.stdin), l ?? (l = t.stdout), u ?? (u = t.stderr), m.createStandardStreams(s, l, u);
      },
      quit() {
        m.initialized = false, Lo(0);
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
          p.parentExists = true, p.parentPath = u.path, p.parentObject = u.node, p.name = Ge.basename(s), u = m.lookupPath(s, {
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
            var A = Ge.join2(s, k);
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
        var k = Ge.join2(typeof s == "string" ? s : m.getPath(s), l), A = tn(p, y);
        return m.create(k, A);
      },
      createDataFile(s, l, u, p, y, k) {
        var A = l;
        s && (s = typeof s == "string" ? s : m.getPath(s), A = l ? Ge.join2(s, l) : s);
        var N = tn(p, y), B = m.create(A, N);
        if (u) {
          u = nn(u), m.chmod(B, N | 146);
          var ee = m.open(B, 577);
          m.write(ee, u, 0, u.length, 0, k), m.close(ee), m.chmod(B, N);
        }
      },
      createDevice(s, l, u, p) {
        var _a3;
        var y = Ge.join2(typeof s == "string" ? s : m.getPath(s), l), k = tn(!!u, !!p);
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
          read(N, B, ee, me, Me) {
            for (var Ee = 0, ve = 0; ve < me; ve++) {
              var He;
              try {
                He = u();
              } catch {
                throw new m.ErrnoError(29);
              }
              if (He === void 0 && Ee === 0) throw new m.ErrnoError(6);
              if (He == null) break;
              Ee++, B[ee + ve] = He;
            }
            return Ee && (N.node.atime = Date.now()), Ee;
          },
          write(N, B, ee, me, Me) {
            for (var Ee = 0; Ee < me; Ee++) try {
              p(B[ee + Ee]);
            } catch {
              throw new m.ErrnoError(29);
            }
            return me && (N.node.mtime = N.node.ctime = Date.now()), Ee;
          }
        }), m.mkdev(y, k, A);
      },
      forceLoadFile(s) {
        if (s.isDevice || s.isFolder || s.link || s.contents) return true;
        if (globalThis.XMLHttpRequest) Z("Lazy loading should have been performed (contents set) in createLazyFile, but it was not. Lazy loading only works in web workers. Use --embed-file or --preload-file in emcc on the main thread.");
        else try {
          s.contents = S(s.url);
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
          get(Ee) {
            if (!(Ee > this.length - 1 || Ee < 0)) {
              var ve = Ee % this.chunkSize, He = Ee / this.chunkSize | 0;
              return this.getter(He)[ve];
            }
          }
          setDataGetter(Ee) {
            this.getter = Ee;
          }
          cacheLength() {
            var Ee = new XMLHttpRequest();
            Ee.open("HEAD", u, false), Ee.send(null), Ee.status >= 200 && Ee.status < 300 || Ee.status === 304 || Z("Couldn't load " + u + ". Status: " + Ee.status);
            var ve = Number(Ee.getResponseHeader("Content-length")), He, it = (He = Ee.getResponseHeader("Accept-Ranges")) && He === "bytes", _t = (He = Ee.getResponseHeader("Content-Encoding")) && He === "gzip", pt = 1024 * 1024;
            it || (pt = ve);
            var Pt = (on, En) => {
              on > En && Z("invalid range (" + on + ", " + En + ") or no bytes requested!"), En > ve - 1 && Z("only " + ve + " bytes available! programmer error!");
              var Vt = new XMLHttpRequest();
              return Vt.open("GET", u, false), ve !== pt && Vt.setRequestHeader("Range", "bytes=" + on + "-" + En), Vt.responseType = "arraybuffer", Vt.overrideMimeType && Vt.overrideMimeType("text/plain; charset=x-user-defined"), Vt.send(null), Vt.status >= 200 && Vt.status < 300 || Vt.status === 304 || Z("Couldn't load " + u + ". Status: " + Vt.status), Vt.response !== void 0 ? new Uint8Array(Vt.response || []) : Tn(Vt.responseText || "");
            }, Wt = this;
            Wt.setDataGetter((on) => {
              var En = on * pt, Vt = (on + 1) * pt - 1;
              return Vt = Math.min(Vt, ve - 1), typeof Wt.chunks[on] > "u" && (Wt.chunks[on] = Pt(En, Vt)), typeof Wt.chunks[on] > "u" && Z("doXHR failed!"), Wt.chunks[on];
            }), (_t || !ve) && (pt = ve = 1, ve = this.getter(0).length, pt = ve, T("LazyFiles on gzip forces download of the whole file when length is accessed")), this._length = ve, this._chunkSize = pt, this.lengthKnown = true;
          }
          get length() {
            return this.lengthKnown || this.cacheLength(), this._length;
          }
          get chunkSize() {
            return this.lengthKnown || this.cacheLength(), this._chunkSize;
          }
        }
        if (globalThis.XMLHttpRequest) {
          i || Z("Cannot do synchronous binary XHRs outside webworkers in modern browsers. Use --embed-file or --preload-file in emcc");
          var A = new k(), N = {
            isDevice: false,
            contents: A
          };
        } else var N = {
          isDevice: false,
          url: u
        };
        var B = m.createFile(s, l, N, p, y);
        N.contents ? B.contents = N.contents : N.url && (B.contents = null, B.url = N.url), Object.defineProperties(B, {
          usedBytes: {
            get: function() {
              return this.contents.length;
            }
          }
        });
        var ee = {};
        for (const [Me, Ee] of Object.entries(B.stream_ops)) ee[Me] = (...ve) => (m.forceLoadFile(B), Ee(...ve));
        function me(Me, Ee, ve, He, it) {
          var _t = Me.node.contents;
          if (it >= _t.length) return 0;
          var pt = Math.min(_t.length - it, He);
          if (x(pt >= 0), _t.slice) for (var Pt = 0; Pt < pt; Pt++) Ee[ve + Pt] = _t[it + Pt];
          else for (var Pt = 0; Pt < pt; Pt++) Ee[ve + Pt] = _t.get(it + Pt);
          return pt;
        }
        return ee.read = (Me, Ee, ve, He, it) => (m.forceLoadFile(B), me(Me, Ee, ve, He, it)), ee.mmap = (Me, Ee, ve, He, it) => {
          m.forceLoadFile(B);
          var _t = vt();
          if (!_t) throw new m.ErrnoError(48);
          return me(Me, je, _t, Ee, ve), {
            ptr: _t,
            allocated: true
          };
        }, B.stream_ops = ee, B;
      }
    }, qt = {
      calculateAt(s, l, u) {
        if (Ge.isAbs(l)) return l;
        var p;
        if (s === -100) p = m.cwd();
        else {
          var y = qt.getStreamFromFD(s);
          p = y.path;
        }
        if (l.length == 0) {
          if (!u) throw new m.ErrnoError(44);
          return p;
        }
        return p + "/" + l;
      },
      writeStat(s, l) {
        q[s >> 2] = l.dev, q[s + 4 >> 2] = l.mode, q[s + 8 >> 2] = l.nlink, q[s + 12 >> 2] = l.uid, q[s + 16 >> 2] = l.gid, q[s + 20 >> 2] = l.rdev, Ve[s + 24 >> 3] = BigInt(l.size), $e[s + 32 >> 2] = 4096, $e[s + 36 >> 2] = l.blocks;
        var u = l.atime.getTime(), p = l.mtime.getTime(), y = l.ctime.getTime();
        return Ve[s + 40 >> 3] = BigInt(Math.floor(u / 1e3)), q[s + 48 >> 2] = u % 1e3 * 1e3 * 1e3, Ve[s + 56 >> 3] = BigInt(Math.floor(p / 1e3)), q[s + 64 >> 2] = p % 1e3 * 1e3 * 1e3, Ve[s + 72 >> 3] = BigInt(Math.floor(y / 1e3)), q[s + 80 >> 2] = y % 1e3 * 1e3 * 1e3, Ve[s + 88 >> 3] = BigInt(l.ino), 0;
      },
      writeStatFs(s, l) {
        q[s + 4 >> 2] = l.bsize, q[s + 60 >> 2] = l.bsize, Ve[s + 8 >> 3] = BigInt(l.blocks), Ve[s + 16 >> 3] = BigInt(l.bfree), Ve[s + 24 >> 3] = BigInt(l.bavail), Ve[s + 32 >> 3] = BigInt(l.files), Ve[s + 40 >> 3] = BigInt(l.ffree), q[s + 48 >> 2] = l.fsid, q[s + 64 >> 2] = l.flags, q[s + 56 >> 2] = l.namelen;
      },
      doMsync(s, l, u, p, y) {
        if (!m.isFile(l.node.mode)) throw new m.ErrnoError(43);
        if (p & 2) return 0;
        var k = Ze.slice(s, s + u);
        m.msync(l, k, y, u, p);
      },
      getStreamFromFD(s) {
        var l = m.getStreamChecked(s);
        return l;
      },
      varargs: void 0,
      getStr(s) {
        var l = zt(s);
        return l;
      }
    };
    function Ir(s, l, u) {
      qt.varargs = u;
      try {
        var p = qt.getStreamFromFD(s);
        switch (l) {
          case 0: {
            var y = an();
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
            var y = an();
            return p.flags |= y, 0;
          }
          case 12: {
            var y = yn(), A = 0;
            return Fe[y + A >> 1] = 2, 0;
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
    function qr(s, l, u) {
      qt.varargs = u;
      try {
        var p = qt.getStreamFromFD(s);
        switch (l) {
          case 21509:
            return p.tty ? 0 : -59;
          case 21505: {
            if (!p.tty) return -59;
            if (p.tty.ops.ioctl_tcgets) {
              var y = p.tty.ops.ioctl_tcgets(p), k = yn();
              $e[k >> 2] = y.c_iflag || 0, $e[k + 4 >> 2] = y.c_oflag || 0, $e[k + 8 >> 2] = y.c_cflag || 0, $e[k + 12 >> 2] = y.c_lflag || 0;
              for (var A = 0; A < 32; A++) je[k + A + 17] = y.c_cc[A] || 0;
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
              for (var k = yn(), N = $e[k >> 2], B = $e[k + 4 >> 2], ee = $e[k + 8 >> 2], me = $e[k + 12 >> 2], Me = [], A = 0; A < 32; A++) Me.push(je[k + A + 17]);
              return p.tty.ops.ioctl_tcsets(p.tty, l, {
                c_iflag: N,
                c_oflag: B,
                c_cflag: ee,
                c_lflag: me,
                c_cc: Me
              });
            }
            return 0;
          }
          case 21519: {
            if (!p.tty) return -59;
            var k = yn();
            return $e[k >> 2] = 0, 0;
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
              var Ee = p.tty.ops.ioctl_tiocgwinsz(p.tty), k = yn();
              Fe[k >> 1] = Ee[0], Fe[k + 2 >> 1] = Ee[1];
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
      } catch (ve) {
        if (typeof m > "u" || ve.name !== "ErrnoError") throw ve;
        return -ve.errno;
      }
    }
    function bn(s, l, u, p) {
      qt.varargs = p;
      try {
        l = qt.getStr(l), l = qt.calculateAt(s, l);
        var y = p ? an() : 0;
        return m.open(l, u, y).fd;
      } catch (k) {
        if (typeof m > "u" || k.name !== "ErrnoError") throw k;
        return -k.errno;
      }
    }
    var jr = () => Z("native code called abort()"), F = (s) => {
      for (var l = ""; ; ) {
        var u = Ze[s++];
        if (!u) return l;
        l += String.fromCharCode(u);
      }
    }, ce = {}, Ue = {}, nt = {}, wt = class extends Error {
      constructor(l) {
        super(l), this.name = "BindingError";
      }
    }, Le = (s) => {
      throw new wt(s);
    };
    function cn(s, l, u = {}) {
      var p = l.name;
      if (s || Le(`type "${p}" must have a positive integer typeid pointer`), Ue.hasOwnProperty(s)) {
        if (u.ignoreDuplicateRegistrations) return;
        Le(`Cannot register type '${p}' twice`);
      }
      if (Ue[s] = l, delete nt[s], ce.hasOwnProperty(s)) {
        var y = ce[s];
        delete ce[s], y.forEach((k) => k());
      }
    }
    function rt(s, l, u = {}) {
      return cn(s, l, u);
    }
    var Yt = (s, l, u) => {
      switch (l) {
        case 1:
          return u ? (p) => je[p] : (p) => Ze[p];
        case 2:
          return u ? (p) => Fe[p >> 1] : (p) => fe[p >> 1];
        case 4:
          return u ? (p) => $e[p >> 2] : (p) => q[p >> 2];
        case 8:
          return u ? (p) => Ve[p >> 3] : (p) => et[p >> 3];
        default:
          throw new TypeError(`invalid integer width (${l}): ${s}`);
      }
    }, bt = (s) => {
      if (s === null) return "null";
      var l = typeof s;
      return l === "object" || l === "array" || l === "function" ? s.toString() : "" + s;
    }, We = (s, l, u, p) => {
      if (l < u || l > p) throw new TypeError(`Passing a number "${bt(l)}" from JS side to C/C++ side to an argument of type "${s}", which is outside the valid range [${u}, ${p}]!`);
    }, Be = (s, l, u, p, y) => {
      l = F(l);
      const k = p === 0n;
      let A = (N) => N;
      if (k) {
        const N = u * 8;
        A = (B) => BigInt.asUintN(N, B), y = A(y);
      }
      rt(s, {
        name: l,
        fromWireType: A,
        toWireType: (N, B) => {
          if (typeof B == "number") B = BigInt(B);
          else if (typeof B != "bigint") throw new TypeError(`Cannot convert "${bt(B)}" to ${l}`);
          return We(l, B, p, y), B;
        },
        readValueFromPointer: Yt(l, u, !k),
        destructorFunction: null
      });
    }, Je = (s, l, u, p) => {
      l = F(l), rt(s, {
        name: l,
        fromWireType: function(y) {
          return !!y;
        },
        toWireType: function(y, k) {
          return k ? u : p;
        },
        readValueFromPointer: function(y) {
          return this.fromWireType(Ze[y]);
        },
        destructorFunction: null
      });
    }, Bt = (s) => ({
      count: s.count,
      deleteScheduled: s.deleteScheduled,
      preservePointerOnDelete: s.preservePointerOnDelete,
      ptr: s.ptr,
      ptrType: s.ptrType,
      smartPtr: s.smartPtr,
      smartPtrType: s.smartPtrType
    }), $t = (s) => {
      function l(u) {
        return u.$$.ptrType.registeredClass.name;
      }
      Le(l(s) + " instance already deleted");
    }, fr = false, Dn = (s) => {
    }, Qn = (s) => {
      s.smartPtr ? s.smartPtrType.rawDestructor(s.smartPtr) : s.ptrType.registeredClass.rawDestructor(s.ptr);
    }, Xr = (s) => {
      s.count.value -= 1;
      var l = s.count.value === 0;
      l && Qn(s);
    }, hr = (s, l, u) => {
      if (l === u) return s;
      if (u.baseClass === void 0) return null;
      var p = hr(s, l, u.baseClass);
      return p === null ? null : u.downcast(p);
    }, Ci = {}, fs = {}, xo = (s, l) => {
      for (l === void 0 && Le("ptr should not be undefined"); s.baseClass; ) l = s.upcast(l), s = s.baseClass;
      return l;
    }, To = (s, l) => (l = xo(s, l), fs[l]), Rr = class extends Error {
      constructor(l) {
        super(l), this.name = "InternalError";
      }
    }, Gr = (s) => {
      throw new Rr(s);
    }, Kr = (s, l) => {
      (!l.ptrType || !l.ptr) && Gr("makeClassHandle requires ptr and ptrType");
      var u = !!l.smartPtrType, p = !!l.smartPtr;
      return u !== p && Gr("Both smartPtrType and smartPtr must be specified"), l.count = {
        value: 1
      }, Ii(Object.create(s, {
        $$: {
          value: l,
          writable: true
        }
      }));
    };
    function Ul(s) {
      var l = this.getPointee(s);
      if (!l) return this.destructor(s), null;
      var u = To(this.registeredClass, l);
      if (u !== void 0) {
        if (u.$$.count.value === 0) return u.$$.ptr = l, u.$$.smartPtr = s, u.clone();
        var p = u.clone();
        return this.destructor(s), p;
      }
      function y() {
        return this.isSmartPointer ? Kr(this.registeredClass.instancePrototype, {
          ptrType: this.pointeeType,
          ptr: l,
          smartPtrType: this,
          smartPtr: s
        }) : Kr(this.registeredClass.instancePrototype, {
          ptrType: this,
          ptr: s
        });
      }
      var k = this.registeredClass.getActualType(l), A = Ci[k];
      if (!A) return y.call(this);
      var N;
      this.isConst ? N = A.constPointerType : N = A.pointerType;
      var B = hr(l, this.registeredClass, N.registeredClass);
      return B === null ? y.call(this) : this.isSmartPointer ? Kr(N.registeredClass.instancePrototype, {
        ptrType: N,
        ptr: B,
        smartPtrType: this,
        smartPtr: s
      }) : Kr(N.registeredClass.instancePrototype, {
        ptrType: N,
        ptr: B
      });
    }
    var Ii = (s) => globalThis.FinalizationRegistry ? (fr = new FinalizationRegistry((l) => {
      console.warn(l.leakWarning), Xr(l.$$);
    }), Ii = (l) => {
      var u = l.$$, p = !!u.smartPtr;
      if (p) {
        var y = {
          $$: u
        }, k = u.ptrType.registeredClass, A = new Error(`Embind found a leaked C++ instance ${k.name} <${ze(u.ptr)}>.
We'll free it automatically in this case, but this functionality is not reliable across various environments.
Make sure to invoke .delete() manually once you're done with the instance instead.
Originally allocated`);
        "captureStackTrace" in Error && Error.captureStackTrace(A, Ul), y.leakWarning = A.stack.replace(/^Error: /, ""), fr.register(l, y, l);
      }
      return l;
    }, Dn = (l) => fr.unregister(l), Ii(s)) : (Ii = (l) => l, s), sf = () => {
      let s = hs.prototype;
      Object.assign(s, {
        isAliasOf(u) {
          if (!(this instanceof hs) || !(u instanceof hs)) return false;
          var p = this.$$.ptrType.registeredClass, y = this.$$.ptr;
          u.$$ = u.$$;
          for (var k = u.$$.ptrType.registeredClass, A = u.$$.ptr; p.baseClass; ) y = p.upcast(y), p = p.baseClass;
          for (; k.baseClass; ) A = k.upcast(A), k = k.baseClass;
          return p === k && y === A;
        },
        clone() {
          if (this.$$.ptr || $t(this), this.$$.preservePointerOnDelete) return this.$$.count.value += 1, this;
          var u = Ii(Object.create(Object.getPrototypeOf(this), {
            $$: {
              value: Bt(this.$$)
            }
          }));
          return u.$$.count.value += 1, u.$$.deleteScheduled = false, u;
        },
        delete() {
          this.$$.ptr || $t(this), this.$$.deleteScheduled && !this.$$.preservePointerOnDelete && Le("Object already scheduled for deletion"), Dn(this), Xr(this.$$), this.$$.preservePointerOnDelete || (this.$$.smartPtr = void 0, this.$$.ptr = void 0);
        },
        isDeleted() {
          return !this.$$.ptr;
        },
        deleteLater() {
          return this.$$.ptr || $t(this), this.$$.deleteScheduled && !this.$$.preservePointerOnDelete && Le("Object already scheduled for deletion"), this.$$.deleteScheduled = true, this;
        }
      });
      const l = Symbol.dispose;
      l && (s[l] = s.delete);
    };
    function hs() {
    }
    var ps = (s, l) => Object.defineProperty(l, "name", {
      value: s
    }), Bl = (s, l, u) => {
      if (s[l].overloadTable === void 0) {
        var p = s[l];
        s[l] = function(...y) {
          return s[l].overloadTable.hasOwnProperty(y.length) || Le(`Function '${u}' called with an invalid number of arguments (${y.length}) - expects one of (${s[l].overloadTable})!`), s[l].overloadTable[y.length].apply(this, y);
        }, s[l].overloadTable = [], s[l].overloadTable[p.argCount] = p;
      }
    }, Ri = (s, l, u) => {
      t.hasOwnProperty(s) ? ((u === void 0 || t[s].overloadTable !== void 0 && t[s].overloadTable[u] !== void 0) && Le(`Cannot register public name '${s}' twice`), Bl(t, s, s), t[s].overloadTable.hasOwnProperty(u) && Le(`Cannot register multiple overloads of a function with the same number of arguments (${u})!`), t[s].overloadTable[u] = l) : (t[s] = l, t[s].argCount = u);
    }, of = 48, af = 57, lf = (s) => {
      x(typeof s == "string"), s = s.replace(/[^a-zA-Z0-9_]/g, "$");
      var l = s.charCodeAt(0);
      return l >= of && l <= af ? `_${s}` : s;
    };
    function cf(s, l, u, p, y, k, A, N) {
      this.name = s, this.constructor = l, this.instancePrototype = u, this.rawDestructor = p, this.baseClass = y, this.getActualType = k, this.upcast = A, this.downcast = N, this.pureVirtualFunctions = [];
    }
    var ms = (s, l, u) => {
      for (; l !== u; ) l.upcast || Le(`Expected null or instance of ${u.name}, got an instance of ${l.name}`), s = l.upcast(s), l = l.baseClass;
      return s;
    };
    function uf(s, l) {
      if (l === null) return this.isReference && Le(`null is not a valid ${this.name}`), 0;
      l.$$ || Le(`Cannot pass "${bt(l)}" as a ${this.name}`), l.$$.ptr || Le(`Cannot pass deleted object as a pointer of type ${this.name}`);
      var u = l.$$.ptrType.registeredClass, p = ms(l.$$.ptr, u, this.registeredClass);
      return p;
    }
    function df(s, l) {
      var u;
      if (l === null) return this.isReference && Le(`null is not a valid ${this.name}`), this.isSmartPointer ? (u = this.rawConstructor(), s !== null && s.push(this.rawDestructor, u), u) : 0;
      (!l || !l.$$) && Le(`Cannot pass "${bt(l)}" as a ${this.name}`), l.$$.ptr || Le(`Cannot pass deleted object as a pointer of type ${this.name}`), !this.isConst && l.$$.ptrType.isConst && Le(`Cannot convert argument of type ${l.$$.smartPtrType ? l.$$.smartPtrType.name : l.$$.ptrType.name} to parameter type ${this.name}`);
      var p = l.$$.ptrType.registeredClass;
      if (u = ms(l.$$.ptr, p, this.registeredClass), this.isSmartPointer) switch (l.$$.smartPtr === void 0 && Le("Passing raw pointer to smart pointer is illegal"), this.sharingPolicy) {
        case 0:
          l.$$.smartPtrType === this ? u = l.$$.smartPtr : Le(`Cannot convert argument of type ${l.$$.smartPtrType ? l.$$.smartPtrType.name : l.$$.ptrType.name} to parameter type ${this.name}`);
          break;
        case 1:
          u = l.$$.smartPtr;
          break;
        case 2:
          if (l.$$.smartPtrType === this) u = l.$$.smartPtr;
          else {
            var y = l.clone();
            u = this.rawShare(u, Un.toHandle(() => y.delete())), s !== null && s.push(this.rawDestructor, u);
          }
          break;
        default:
          Le("Unsupported sharing policy");
      }
      return u;
    }
    function ff(s, l) {
      if (l === null) return this.isReference && Le(`null is not a valid ${this.name}`), 0;
      l.$$ || Le(`Cannot pass "${bt(l)}" as a ${this.name}`), l.$$.ptr || Le(`Cannot pass deleted object as a pointer of type ${this.name}`), l.$$.ptrType.isConst && Le(`Cannot convert argument of type ${l.$$.ptrType.name} to parameter type ${this.name}`);
      var u = l.$$.ptrType.registeredClass, p = ms(l.$$.ptr, u, this.registeredClass);
      return p;
    }
    function gs(s) {
      return this.fromWireType(q[s >> 2]);
    }
    var hf = () => {
      Object.assign(vs.prototype, {
        getPointee(s) {
          return this.rawGetPointee && (s = this.rawGetPointee(s)), s;
        },
        destructor(s) {
          var _a3;
          (_a3 = this.rawDestructor) == null ? void 0 : _a3.call(this, s);
        },
        readValueFromPointer: gs,
        fromWireType: Ul
      });
    };
    function vs(s, l, u, p, y, k, A, N, B, ee, me) {
      this.name = s, this.registeredClass = l, this.isReference = u, this.isConst = p, this.isSmartPointer = y, this.pointeeType = k, this.sharingPolicy = A, this.rawGetPointee = N, this.rawConstructor = B, this.rawShare = ee, this.rawDestructor = me, !y && l.baseClass === void 0 ? p ? (this.toWireType = uf, this.destructorFunction = null) : (this.toWireType = ff, this.destructorFunction = null) : this.toWireType = df;
    }
    var $l = (s, l, u) => {
      t.hasOwnProperty(s) || Gr("Replacing nonexistent public symbol"), t[s].overloadTable !== void 0 && u !== void 0 ? t[s].overloadTable[u] = l : (t[s] = l, t[s].argCount = u);
    }, Wl = [], pf = (s) => {
      var l = Wl[s];
      return l || (Wl[s] = l = Fo.get(s)), x(Fo.get(s) == l, "JavaScript-side Wasm function table mirror is out of date!"), l;
    }, nr = (s, l, u = false) => {
      x(!u, "Async bindings are only supported with JSPI."), s = F(s);
      function p() {
        var k = pf(l);
        return k;
      }
      var y = p();
      return typeof y != "function" && Le(`unknown function pointer with signature ${s}: ${l}`), y;
    };
    class mf extends Error {
    }
    var zl = (s) => {
      var l = Zl(s), u = F(l);
      return pr(l), u;
    }, Jr = (s, l) => {
      var u = [], p = {};
      function y(k) {
        if (!p[k] && !Ue[k]) {
          if (nt[k]) {
            nt[k].forEach(y);
            return;
          }
          u.push(k), p[k] = true;
        }
      }
      throw l.forEach(y), new mf(`${s}: ` + u.map(zl).join([
        ", "
      ]));
    }, rr = (s, l, u) => {
      s.forEach((N) => nt[N] = l);
      function p(N) {
        var B = u(N);
        B.length !== s.length && Gr("Mismatched type converter count");
        for (var ee = 0; ee < s.length; ++ee) rt(s[ee], B[ee]);
      }
      var y = new Array(l.length), k = [], A = 0;
      for (let [N, B] of l.entries()) Ue.hasOwnProperty(B) ? y[N] = Ue[B] : (k.push(B), ce.hasOwnProperty(B) || (ce[B] = []), ce[B].push(() => {
        y[N] = Ue[B], ++A, A === k.length && p(y);
      }));
      k.length === 0 && p(y);
    }, gf = (s, l, u, p, y, k, A, N, B, ee, me, Me, Ee) => {
      me = F(me), k = nr(y, k), N && (N = nr(A, N)), ee && (ee = nr(B, ee)), Ee = nr(Me, Ee);
      var ve = lf(me);
      Ri(ve, function() {
        Jr(`Cannot construct ${me} due to unbound types`, [
          p
        ]);
      }), rr([
        s,
        l,
        u
      ], p ? [
        p
      ] : [], (He) => {
        var _a3;
        He = He[0];
        var it, _t;
        p ? (it = He.registeredClass, _t = it.instancePrototype) : _t = hs.prototype;
        var pt = ps(me, function(...Qr) {
          if (Object.getPrototypeOf(this) !== Pt) throw new wt(`Use 'new' to construct ${me}`);
          if (Wt.constructor_body === void 0) throw new wt(`${me} has no accessible constructor`);
          var Li = Wt.constructor_body[Qr.length];
          if (Li === void 0) throw new wt(`Tried to invoke ctor of ${me} with invalid number of parameters (${Qr.length}) - expected (${Object.keys(Wt.constructor_body).toString()}) parameters instead!`);
          return Li.apply(this, Qr);
        }), Pt = Object.create(_t, {
          constructor: {
            value: pt
          }
        });
        pt.prototype = Pt;
        var Wt = new cf(me, pt, Pt, Ee, it, k, N, ee);
        Wt.baseClass && ((_a3 = Wt.baseClass).__derivedClasses ?? (_a3.__derivedClasses = []), Wt.baseClass.__derivedClasses.push(Wt));
        var on = new vs(me, Wt, true, false, false), En = new vs(me + "*", Wt, false, false, false), Vt = new vs(me + " const*", Wt, false, true, false);
        return Ci[s] = {
          pointerType: En,
          constPointerType: Vt
        }, $l(ve, pt), [
          on,
          En,
          Vt
        ];
      });
    }, Eo = (s, l) => {
      for (var u = [], p = 0; p < s; p++) u.push(q[l + p * 4 >> 2]);
      return u;
    }, Ao = (s) => {
      for (; s.length; ) {
        var l = s.pop(), u = s.pop();
        u(l);
      }
    };
    function Hl(s) {
      for (var l = 1; l < s.length; ++l) if (s[l] !== null && s[l].destructorFunction === void 0) return true;
      return false;
    }
    function vf(s, l, u, p, y) {
      if (s < l || s > u) {
        var k = l == u ? l : `${l} to ${u}`;
        y(`function ${p} called with ${s} arguments, expected ${k}`);
      }
    }
    function yf(s, l, u, p) {
      var y = Hl(s), k = s.length - 2, A = [], N = [
        "fn"
      ];
      l && N.push("thisWired");
      for (var B = 0; B < k; ++B) A.push(`arg${B}`), N.push(`arg${B}Wired`);
      A = A.join(","), N = N.join(",");
      var ee = `return function (${A}) {
`;
      ee += `checkArgCount(arguments.length, minArgs, maxArgs, humanName, throwBindingError);
`, y && (ee += `var destructors = [];
`);
      var me = y ? "destructors" : "null", Me = [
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
      for (var B = 0; B < k; ++B) {
        var Ee = `toArg${B}Wire`;
        ee += `var arg${B}Wired = ${Ee}(${me}, arg${B});
`, Me.push(Ee);
      }
      if (ee += (u || p ? "var rv = " : "") + `invoker(${N});
`, y) ee += `runDestructors(destructors);
`;
      else for (var B = l ? 1 : 2; B < s.length; ++B) {
        var ve = B === 1 ? "thisWired" : "arg" + (B - 2) + "Wired";
        s[B].destructorFunction !== null && (ee += `${ve}_dtor(${ve});
`, Me.push(`${ve}_dtor`));
      }
      return u && (ee += `var ret = fromRetWire(rv);
return ret;
`), ee += `}
`, Me.push("checkArgCount", "minArgs", "maxArgs"), ee = `if (arguments.length !== ${Me.length}){ throw new Error(humanName + "Expected ${Me.length} closure arguments " + arguments.length + " given."); }
${ee}`, new Function(Me, ee);
    }
    function wf(s) {
      for (var l = s.length - 2, u = s.length - 1; u >= 2 && s[u].optional; --u) l--;
      return l;
    }
    function Po(s, l, u, p, y, k) {
      var A = l.length;
      A < 2 && Le("argTypes array size mismatch! Must at least get return value and 'this' types!"), x(!k, "Async bindings are only supported with JSPI.");
      for (var N = l[1] !== null && u !== null, B = Hl(l), ee = !l[0].isVoid, me = A - 2, Me = wf(l), Ee = l[0], ve = l[1], He = [
        s,
        Le,
        p,
        y,
        Ao,
        Ee.fromWireType.bind(Ee),
        ve == null ? void 0 : ve.toWireType.bind(ve)
      ], it = 2; it < A; ++it) {
        var _t = l[it];
        He.push(_t.toWireType.bind(_t));
      }
      if (!B) for (var it = N ? 1 : 2; it < l.length; ++it) l[it].destructorFunction !== null && He.push(l[it].destructorFunction);
      He.push(vf, Me, me);
      var Pt = yf(l, N, ee, k)(...He);
      return ps(s, Pt);
    }
    var bf = (s, l, u, p, y, k) => {
      x(l > 0);
      var A = Eo(l, u);
      y = nr(p, y), rr([], [
        s
      ], (N) => {
        N = N[0];
        var B = `constructor ${N.name}`;
        if (N.registeredClass.constructor_body === void 0 && (N.registeredClass.constructor_body = []), N.registeredClass.constructor_body[l - 1] !== void 0) throw new wt(`Cannot register multiple constructors with identical number of parameters (${l - 1}) for class '${N.name}'! Overload resolution is currently only performed using the parameter count, not actual type info!`);
        return N.registeredClass.constructor_body[l - 1] = () => {
          Jr(`Cannot construct ${N.name} due to unbound types`, A);
        }, rr([], A, (ee) => (ee.splice(1, 0, null), N.registeredClass.constructor_body[l - 1] = Po(B, ee, null, y, k), [])), [];
      });
    }, Vl = (s) => {
      s = s.trim();
      const l = s.indexOf("(");
      return l === -1 ? s : (x(s.endsWith(")"), "Parentheses for argument names should match."), s.slice(0, l));
    }, _f = (s, l, u, p, y, k, A, N, B, ee) => {
      var me = Eo(u, p);
      l = F(l), l = Vl(l), k = nr(y, k, B), rr([], [
        s
      ], (Me) => {
        Me = Me[0];
        var Ee = `${Me.name}.${l}`;
        l.startsWith("@@") && (l = Symbol[l.substring(2)]), N && Me.registeredClass.pureVirtualFunctions.push(l);
        function ve() {
          Jr(`Cannot call ${Ee} due to unbound types`, me);
        }
        var He = Me.registeredClass.instancePrototype, it = He[l];
        return it === void 0 || it.overloadTable === void 0 && it.className !== Me.name && it.argCount === u - 2 ? (ve.argCount = u - 2, ve.className = Me.name, He[l] = ve) : (Bl(He, l, Ee), He[l].overloadTable[u - 2] = ve), rr([], me, (_t) => {
          var pt = Po(Ee, _t, Me, k, A, B);
          return He[l].overloadTable === void 0 ? (pt.argCount = u - 2, He[l] = pt) : He[l].overloadTable[u - 2] = pt, [];
        }), [];
      });
    }, Yl = (s, l, u) => (s instanceof Object || Le(`${u} with invalid "this": ${s}`), s instanceof l.registeredClass.constructor || Le(`${u} incompatible with "this" of type ${s.constructor.name}`), s.$$.ptr || Le(`cannot call emscripten binding method ${u} on deleted object`), ms(s.$$.ptr, s.$$.ptrType.registeredClass, l.registeredClass)), Sf = (s, l, u, p, y, k, A, N, B, ee) => {
      l = F(l), y = nr(p, y), rr([], [
        s
      ], (me) => {
        me = me[0];
        var Me = `${me.name}.${l}`, Ee = {
          get() {
            Jr(`Cannot access ${Me} due to unbound types`, [
              u,
              A
            ]);
          },
          enumerable: true,
          configurable: true
        };
        return B ? Ee.set = () => Jr(`Cannot access ${Me} due to unbound types`, [
          u,
          A
        ]) : Ee.set = (ve) => Le(Me + " is a read-only property"), Object.defineProperty(me.registeredClass.instancePrototype, l, Ee), rr([], B ? [
          u,
          A
        ] : [
          u
        ], (ve) => {
          var He = ve[0], it = {
            get() {
              var pt = Yl(this, me, Me + " getter");
              return He.fromWireType(y(k, pt));
            },
            enumerable: true
          };
          if (B) {
            B = nr(N, B);
            var _t = ve[1];
            it.set = function(pt) {
              var Pt = Yl(this, me, Me + " setter"), Wt = [];
              B(ee, Pt, _t.toWireType(Wt, pt)), Ao(Wt);
            };
          }
          return Object.defineProperty(me.registeredClass.instancePrototype, l, it), [];
        }), [];
      });
    }, kf = (s, l, u) => {
      s = F(s), rr([], [
        l
      ], (p) => (p = p[0], t[s] = p.fromWireType(u), []));
    }, ql = [], Hn = [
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
    ], Mo = (s) => {
      s > 9 && --Hn[s + 1] === 0 && (x(Hn[s] !== void 0, "Decref for unallocated handle."), Hn[s], Hn[s] = void 0, ql.push(s));
    }, Un = {
      toValue: (s) => (s || Le(`Cannot use deleted val. handle = ${s}`), x(s === 2 || Hn[s] !== void 0 && s % 2 === 0, `invalid handle: ${s}`), Hn[s]),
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
            const l = ql.pop() || Hn.length;
            return Hn[l] = s, Hn[l + 1] = 1, l;
          }
        }
      }
    }, xf = {
      name: "emscripten::val",
      fromWireType: (s) => {
        var l = Un.toValue(s);
        return Mo(s), l;
      },
      toWireType: (s, l) => Un.toHandle(l),
      readValueFromPointer: gs,
      destructorFunction: null
    }, Tf = (s) => rt(s, xf), Co = (s, l, u) => {
      switch (l) {
        case 1:
          return u ? function(p) {
            return this.fromWireType(je[p]);
          } : function(p) {
            return this.fromWireType(Ze[p]);
          };
        case 2:
          return u ? function(p) {
            return this.fromWireType(Fe[p >> 1]);
          } : function(p) {
            return this.fromWireType(fe[p >> 1]);
          };
        case 4:
          return u ? function(p) {
            return this.fromWireType($e[p >> 2]);
          } : function(p) {
            return this.fromWireType(q[p >> 2]);
          };
        default:
          throw new TypeError(`invalid integer width (${l}): ${s}`);
      }
    };
    function Ef(s) {
      return s === 0 ? "object" : s === 1 ? "number" : "string";
    }
    var Af = (s, l, u, p, y) => {
      l = F(l);
      const k = Ef(y);
      switch (k) {
        case "object": {
          let ee = function() {
          };
          ee.values = {}, rt(s, {
            name: l,
            constructor: ee,
            valueType: k,
            fromWireType: function(me) {
              return this.constructor.values[me];
            },
            toWireType: (me, Me) => Me.value,
            readValueFromPointer: Co(l, u, p),
            destructorFunction: null
          }), Ri(l, ee);
          break;
        }
        case "number": {
          var A = {};
          rt(s, {
            name: l,
            keysMap: A,
            valueType: k,
            fromWireType: (ee) => ee,
            toWireType: (ee, me) => me,
            readValueFromPointer: Co(l, u, p),
            destructorFunction: null
          }), Ri(l, A), delete t[l].argCount;
          break;
        }
        case "string": {
          var N = {}, B = {}, A = {};
          rt(s, {
            name: l,
            valuesMap: N,
            reverseMap: B,
            keysMap: A,
            valueType: k,
            fromWireType: function(me) {
              return this.reverseMap[me];
            },
            toWireType: function(me, Me) {
              return this.valuesMap[Me];
            },
            readValueFromPointer: Co(l, u, p),
            destructorFunction: null
          }), Ri(l, A), delete t[l].argCount;
          break;
        }
      }
    }, jl = (s, l) => {
      var u = Ue[s];
      return u === void 0 && Le(`${l} has unknown type ${zl(s)}`), u;
    }, Pf = (s, l, u) => {
      var p = jl(s, "enum");
      switch (l = F(l), p.valueType) {
        case "object": {
          var y = p.constructor, k = Object.create(p.constructor.prototype, {
            value: {
              value: u
            },
            constructor: {
              value: ps(`${p.name}_${l}`, function() {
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
    }, Mf = (s, l) => {
      switch (l) {
        case 4:
          return function(u) {
            return this.fromWireType(It[u >> 2]);
          };
        case 8:
          return function(u) {
            return this.fromWireType(J[u >> 3]);
          };
        default:
          throw new TypeError(`invalid float width (${l}): ${s}`);
      }
    }, Cf = (s, l, u) => {
      l = F(l), rt(s, {
        name: l,
        fromWireType: (p) => p,
        toWireType: (p, y) => {
          if (typeof y != "number" && typeof y != "boolean") throw new TypeError(`Cannot convert ${bt(y)} to ${l}`);
          return y;
        },
        readValueFromPointer: Mf(l, u),
        destructorFunction: null
      });
    }, If = (s, l, u, p, y, k, A, N) => {
      var B = Eo(l, u);
      s = F(s), s = Vl(s), y = nr(p, y, A), Ri(s, function() {
        Jr(`Cannot call ${s} due to unbound types`, B);
      }, l - 1), rr([], B, (ee) => {
        var me = [
          ee[0],
          null
        ].concat(ee.slice(1));
        return $l(s, Po(s, me, null, y, k, A), l - 1), [];
      });
    }, Rf = (s, l, u, p, y) => {
      l = F(l);
      const k = p === 0;
      let A = (B) => B;
      if (k) {
        var N = 32 - 8 * u;
        A = (B) => B << N >>> N, y = A(y);
      }
      rt(s, {
        name: l,
        fromWireType: A,
        toWireType: (B, ee) => {
          if (typeof ee != "number" && typeof ee != "boolean") throw new TypeError(`Cannot convert "${bt(ee)}" to ${l}`);
          return We(l, ee, p, y), ee;
        },
        readValueFromPointer: Yt(l, u, p !== 0),
        destructorFunction: null
      });
    }, Lf = (s, l, u) => {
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
        var N = q[A >> 2], B = q[A + 4 >> 2];
        return new y(je.buffer, B, N);
      }
      u = F(u), rt(s, {
        name: u,
        fromWireType: k,
        readValueFromPointer: k
      }, {
        ignoreDuplicateRegistrations: true
      });
    }, Of = (s, l, u) => (x(typeof u == "number", "stringToUTF8(str, outPtr, maxBytesToWrite) is missing the third parameter that specifies the length of the output buffer!"), Fn(s, Ze, l, u)), Ff = (s, l) => {
      l = F(l), rt(s, {
        name: l,
        fromWireType(u) {
          var p = q[u >> 2], y = u + 4, k;
          return k = zt(y, p, true), pr(u), k;
        },
        toWireType(u, p) {
          p instanceof ArrayBuffer && (p = new Uint8Array(p));
          var y, k = typeof p == "string";
          k || ArrayBuffer.isView(p) && p.BYTES_PER_ELEMENT == 1 || Le("Cannot pass non-string to std::string"), k ? y = gn(p) : y = p.length;
          var A = Ro(4 + y + 1), N = A + 4;
          return q[A >> 2] = y, k ? Of(p, N, y + 1) : Ze.set(p, N), u !== null && u.push(pr, A), A;
        },
        readValueFromPointer: gs,
        destructorFunction(u) {
          pr(u);
        }
      });
    }, Xl = globalThis.TextDecoder ? new TextDecoder("utf-16le") : void 0, Nf = (s, l, u) => {
      x(s % 2 == 0, "Pointer passed to UTF16ToString must be aligned to two bytes!");
      var p = s >> 1, y = at(fe, p, l / 2, u);
      if (y - p > 16 && Xl) return Xl.decode(fe.subarray(p, y));
      for (var k = "", A = p; A < y; ++A) {
        var N = fe[A];
        k += String.fromCharCode(N);
      }
      return k;
    }, Df = (s, l, u) => {
      if (x(l % 2 == 0, "Pointer passed to stringToUTF16 must be aligned to two bytes!"), x(typeof u == "number", "stringToUTF16(str, outPtr, maxBytesToWrite) is missing the third parameter that specifies the length of the output buffer!"), u ?? (u = 2147483647), u < 2) return 0;
      u -= 2;
      for (var p = l, y = u < s.length * 2 ? u / 2 : s.length, k = 0; k < y; ++k) {
        var A = s.charCodeAt(k);
        Fe[l >> 1] = A, l += 2;
      }
      return Fe[l >> 1] = 0, l - p;
    }, Uf = (s) => s.length * 2, Bf = (s, l, u) => {
      x(s % 4 == 0, "Pointer passed to UTF32ToString must be aligned to four bytes!");
      for (var p = "", y = s >> 2, k = 0; !(k >= l / 4); k++) {
        var A = q[y + k];
        if (!A && !u) break;
        p += String.fromCodePoint(A);
      }
      return p;
    }, $f = (s, l, u) => {
      if (x(l % 4 == 0, "Pointer passed to stringToUTF32 must be aligned to four bytes!"), x(typeof u == "number", "stringToUTF32(str, outPtr, maxBytesToWrite) is missing the third parameter that specifies the length of the output buffer!"), u ?? (u = 2147483647), u < 4) return 0;
      for (var p = l, y = p + u - 4, k = 0; k < s.length; ++k) {
        var A = s.codePointAt(k);
        if (A > 65535 && k++, $e[l >> 2] = A, l += 4, l + 4 > y) break;
      }
      return $e[l >> 2] = 0, l - p;
    }, Wf = (s) => {
      for (var l = 0, u = 0; u < s.length; ++u) {
        var p = s.codePointAt(u);
        p > 65535 && u++, l += 4;
      }
      return l;
    }, zf = (s, l, u) => {
      u = F(u);
      var p, y, k;
      l === 2 ? (p = Nf, y = Df, k = Uf) : (x(l === 4, "only 2-byte and 4-byte strings are currently supported"), p = Bf, y = $f, k = Wf), rt(s, {
        name: u,
        fromWireType: (A) => {
          var N = q[A >> 2], B = p(A + 4, N * l, true);
          return pr(A), B;
        },
        toWireType: (A, N) => {
          typeof N != "string" && Le(`Cannot pass non-string to C++ string type ${u}`);
          var B = k(N), ee = Ro(4 + B + l);
          return q[ee >> 2] = B / l, y(N, ee + 4, B + l), A !== null && A.push(pr, ee), ee;
        },
        readValueFromPointer: gs,
        destructorFunction(A) {
          pr(A);
        }
      });
    }, Hf = (s, l) => {
      l = F(l), rt(s, {
        isVoid: true,
        name: l,
        fromWireType: () => {
        },
        toWireType: (u, p) => {
        }
      });
    }, Io = [], Vf = (s) => {
      var l = Io.length;
      return Io.push(s), l;
    }, Yf = (s, l) => {
      for (var u = new Array(s), p = 0; p < s; ++p) u[p] = jl(q[l + p * 4 >> 2], `parameter ${p}`);
      return u;
    }, qf = (s, l, u) => {
      var p = [], y = s(p, u);
      return p.length && (q[l >> 2] = Un.toHandle(p)), y;
    }, jf = {}, Gl = (s) => {
      var l = jf[s];
      return l === void 0 ? F(s) : l;
    }, Xf = (s, l, u) => {
      var p = 8, [y, ...k] = Yf(s, l), A = y.toWireType.bind(y), N = k.map((ve) => ve.readValueFromPointer.bind(ve));
      s--;
      var B = {
        toValue: Un.toValue
      }, ee = N.map((ve, He) => {
        var it = `argFromPtr${He}`;
        return B[it] = ve, `${it}(args${He ? "+" + He * p : ""})`;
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
          B.getStringOrSymbol = Gl, me = "toValue(handle)[getStringOrSymbol(methodName)]";
          break;
      }
      me += `(${ee})`, y.isVoid || (B.toReturnWire = A, B.emval_returnValue = qf, me = `return emval_returnValue(toReturnWire, destructorsRef, ${me})`), me = `return function (handle, methodName, destructorsRef, args) {
${me}
}`;
      var Me = new Function(Object.keys(B), me)(...Object.values(B)), Ee = `methodCaller<(${k.map((ve) => ve.name)}) => ${y.name}>`;
      return Vf(ps(Ee, Me));
    }, Gf = (s) => {
      s > 9 && (Hn[s + 1] += 1);
    }, Kf = (s, l, u, p, y) => Io[s](l, u, p, y), Jf = () => Un.toHandle([]), Zf = (s) => Un.toHandle(Gl(s)), Qf = () => Un.toHandle({}), eh = (s) => {
      var l = Un.toValue(s);
      Ao(l), Mo(s);
    }, th = (s, l, u) => {
      s = Un.toValue(s), l = Un.toValue(l), u = Un.toValue(u), s[l] = u;
    }, nh = () => Date.now(), rh = () => 2147483648, ih = (s, l) => (x(l, "alignment argument is required"), Math.ceil(s / l) * l), sh = (s) => {
      var l = ys.buffer.byteLength, u = (s - l + 65535) / 65536 | 0;
      try {
        return ys.grow(u), _e(), 1;
      } catch (p) {
        M(`growMemory: Attempted to grow heap from ${l} bytes to ${s} bytes, but got error: ${p}`);
      }
    }, oh = (s) => {
      var l = Ze.length;
      s >>>= 0, x(s > l);
      var u = rh();
      if (s > u) return M(`Cannot enlarge memory, requested ${s} bytes, but the limit is ${u} bytes!`), false;
      for (var p = 1; p <= 4; p *= 2) {
        var y = l * (1 + 0.2 / p);
        y = Math.min(y, s + 100663296);
        var k = Math.min(u, ih(Math.max(s, y), 65536)), A = sh(k);
        if (A) return true;
      }
      return M(`Failed to grow the heap from ${l} bytes to ${k} bytes, not enough memory!`), false;
    }, Kl = 0, Jl = () => De || Kl > 0, ah = (s) => {
      var _a3;
      Jl() || ((_a3 = t.onExit) == null ? void 0 : _a3.call(t, s), R = true), f(s, new ke(s));
    }, lh = (s, l) => {
      if (Ph(), Jl() && !l) {
        var u = `program exited (with status: ${s}), but keepRuntimeAlive() is set (counter=${Kl}) due to an async operation, so halting execution but not exiting the runtime or preventing further async execution (you can use emscripten_force_exit, if you want to force a true shutdown)`;
        ge == null ? void 0 : ge(u), M(u);
      }
      ah(s);
    }, ch = lh;
    function uh(s) {
      try {
        var l = qt.getStreamFromFD(s);
        return m.close(l), 0;
      } catch (u) {
        if (typeof m > "u" || u.name !== "ErrnoError") throw u;
        return u.errno;
      }
    }
    var dh = (s, l, u, p) => {
      for (var y = 0, k = 0; k < u; k++) {
        var A = q[l >> 2], N = q[l + 4 >> 2];
        l += 8;
        var B = m.read(s, je, A, N, p);
        if (B < 0) return -1;
        if (y += B, B < N) break;
      }
      return y;
    };
    function fh(s, l, u, p) {
      try {
        var y = qt.getStreamFromFD(s), k = dh(y, l, u);
        return q[p >> 2] = k, 0;
      } catch (A) {
        if (typeof m > "u" || A.name !== "ErrnoError") throw A;
        return A.errno;
      }
    }
    var hh = 9007199254740992, ph = -9007199254740992, mh = (s) => s < ph || s > hh ? NaN : Number(s);
    function gh(s, l, u, p) {
      l = mh(l);
      try {
        if (isNaN(l)) return 61;
        var y = qt.getStreamFromFD(s);
        return m.llseek(y, l, u), Ve[p >> 3] = BigInt(y.position), y.getdents && l === 0 && u === 0 && (y.getdents = null), 0;
      } catch (k) {
        if (typeof m > "u" || k.name !== "ErrnoError") throw k;
        return k.errno;
      }
    }
    var vh = (s, l, u, p) => {
      for (var y = 0, k = 0; k < u; k++) {
        var A = q[l >> 2], N = q[l + 4 >> 2];
        l += 8;
        var B = m.write(s, je, A, N, p);
        if (B < 0) return -1;
        if (y += B, B < N) break;
      }
      return y;
    };
    function yh(s, l, u, p) {
      try {
        var y = qt.getStreamFromFD(s), k = vh(y, l, u);
        return q[p >> 2] = k, 0;
      } catch (A) {
        if (typeof m > "u" || A.name !== "ErrnoError") throw A;
        return A.errno;
      }
    }
    var wh = (...s) => m.createPath(...s), bh = (...s) => m.unlink(...s), _h = (...s) => m.createLazyFile(...s), Sh = (...s) => m.createDevice(...s);
    m.createPreloadedFile = ln, m.preloadFile = jt, m.staticInit(), sf(), hf(), x(Hn.length === 5 * 2);
    {
      if (t.noExitRuntime && (De = t.noExitRuntime), t.preloadPlugins && (Rn = t.preloadPlugins), t.print && (T = t.print), t.printErr && (M = t.printErr), t.wasmBinary && (E = t.wasmBinary), Th(), t.arguments && t.arguments, t.thisProgram && t.thisProgram, x(typeof t.memoryInitializerPrefixURL > "u", "Module.memoryInitializerPrefixURL option was removed, use Module.locateFile instead"), x(typeof t.pthreadMainPrefixURL > "u", "Module.pthreadMainPrefixURL option was removed, use Module.locateFile instead"), x(typeof t.cdInitializerPrefixURL > "u", "Module.cdInitializerPrefixURL option was removed, use Module.locateFile instead"), x(typeof t.filePackagePrefixURL > "u", "Module.filePackagePrefixURL option was removed, use Module.locateFile instead"), x(typeof t.read > "u", "Module.read option was removed"), x(typeof t.readAsync > "u", "Module.readAsync option was removed (modify readAsync in JS)"), x(typeof t.readBinary > "u", "Module.readBinary option was removed (modify readBinary in JS)"), x(typeof t.setWindowTitle > "u", "Module.setWindowTitle option was removed (modify emscripten_set_window_title in JS)"), x(typeof t.TOTAL_MEMORY > "u", "Module.TOTAL_MEMORY has been renamed Module.INITIAL_MEMORY"), x(typeof t.ENVIRONMENT > "u", "Module.ENVIRONMENT has been deprecated. To force the environment, use the ENVIRONMENT compile-time option (for example, -sENVIRONMENT=web or -sENVIRONMENT=node)"), x(typeof t.STACK_SIZE > "u", "STACK_SIZE can no longer be set at runtime.  Use -sSTACK_SIZE at link time"), x(typeof t.wasmMemory > "u", "Use of `wasmMemory` detected.  Use -sIMPORTED_MEMORY to define wasmMemory externally"), x(typeof t.INITIAL_MEMORY > "u", "Detected runtime INITIAL_MEMORY setting.  Use -sIMPORTED_MEMORY to define wasmMemory dynamically"), t.preInit) for (typeof t.preInit == "function" && (t.preInit = [
        t.preInit
      ]); t.preInit.length > 0; ) t.preInit.shift()();
      W("preInit");
    }
    t.addRunDependency = sn, t.removeRunDependency = rn, t.FS_preloadFile = jt, t.FS_unlink = bh, t.FS_createPath = wh, t.FS_createDevice = Sh, t.FS = m, t.FS_createDataFile = Ae, t.FS_createLazyFile = _h;
    var kh = [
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
    kh.forEach(G);
    var xh = [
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
    xh.forEach(le);
    function Th() {
      ue("fetchSettings"), ue("logReadFiles"), ue("loadSplitModule"), ue("onMalloc"), ue("onRealloc"), ue("onFree"), ue("onSbrkGrow");
    }
    var Zl = te("___getTypeName"), Ro = te("_malloc"), pr = te("_free"), Lo = te("_fflush"), Oo = te("_emscripten_stack_get_end"), Ql = te("_strerror"), ec = te("_emscripten_stack_init"), ys = te("wasmMemory"), Fo = te("wasmTable");
    function Eh(s) {
      x(typeof s.__getTypeName < "u", "missing Wasm export: __getTypeName"), x(typeof s.malloc < "u", "missing Wasm export: malloc"), x(typeof s.free < "u", "missing Wasm export: free"), x(typeof s.fflush < "u", "missing Wasm export: fflush"), x(typeof s.emscripten_stack_get_end < "u", "missing Wasm export: emscripten_stack_get_end"), x(typeof s.emscripten_stack_get_base < "u", "missing Wasm export: emscripten_stack_get_base"), x(typeof s.strerror < "u", "missing Wasm export: strerror"), x(typeof s.emscripten_stack_init < "u", "missing Wasm export: emscripten_stack_init"), x(typeof s.emscripten_stack_get_free < "u", "missing Wasm export: emscripten_stack_get_free"), x(typeof s._emscripten_stack_restore < "u", "missing Wasm export: _emscripten_stack_restore"), x(typeof s._emscripten_stack_alloc < "u", "missing Wasm export: _emscripten_stack_alloc"), x(typeof s.emscripten_stack_get_current < "u", "missing Wasm export: emscripten_stack_get_current"), x(typeof s.memory < "u", "missing Wasm export: memory"), x(typeof s.__indirect_function_table < "u", "missing Wasm export: __indirect_function_table"), Zl = $("__getTypeName", 1), Ro = $("malloc", 1), pr = $("free", 1), Lo = $("fflush", 1), Oo = s.emscripten_stack_get_end, s.emscripten_stack_get_base, Ql = $("strerror", 1), ec = s.emscripten_stack_init, s.emscripten_stack_get_free, s._emscripten_stack_restore, s._emscripten_stack_alloc, s.emscripten_stack_get_current, ys = t.wasmMemory = s.memory, Fo = s.__indirect_function_table;
    }
    var tc = {
      __assert_fail: Qe,
      __cxa_throw: mn,
      __syscall_fcntl64: Ir,
      __syscall_ioctl: qr,
      __syscall_openat: bn,
      _abort_js: jr,
      _embind_register_bigint: Be,
      _embind_register_bool: Je,
      _embind_register_class: gf,
      _embind_register_class_constructor: bf,
      _embind_register_class_function: _f,
      _embind_register_class_property: Sf,
      _embind_register_constant: kf,
      _embind_register_emval: Tf,
      _embind_register_enum: Af,
      _embind_register_enum_value: Pf,
      _embind_register_float: Cf,
      _embind_register_function: If,
      _embind_register_integer: Rf,
      _embind_register_memory_view: Lf,
      _embind_register_std_string: Ff,
      _embind_register_std_wstring: zf,
      _embind_register_void: Hf,
      _emval_create_invoker: Xf,
      _emval_decref: Mo,
      _emval_incref: Gf,
      _emval_invoke: Kf,
      _emval_new_array: Jf,
      _emval_new_cstring: Zf,
      _emval_new_object: Qf,
      _emval_run_destructors: eh,
      _emval_set_property: th,
      emscripten_date_now: nh,
      emscripten_resize_heap: oh,
      exit: ch,
      fd_close: uh,
      fd_read: fh,
      fd_seek: gh,
      fd_write: yh
    }, nc;
    function Ah() {
      ec(), D();
    }
    function No() {
      if (Ye > 0) {
        Ne = No;
        return;
      }
      if (Ah(), Pe(), Ye > 0) {
        Ne = No;
        return;
      }
      function s() {
        var _a3;
        x(!nc), nc = true, t.calledRun = true, !R && (Se(), pe == null ? void 0 : pe(t), (_a3 = t.onRuntimeInitialized) == null ? void 0 : _a3.call(t), W("onRuntimeInitialized"), x(!t._main, 'compiled without a main, but one is present. if you added it from JS, use Module["onRuntimeInitialized"]'), Ie());
      }
      t.setStatus ? (t.setStatus("Running..."), setTimeout(() => {
        setTimeout(() => t.setStatus(""), 1), s();
      }, 1)) : s(), j();
    }
    function Ph() {
      var _a3;
      var s = T, l = M, u = false;
      T = M = (B) => {
        u = true;
      };
      try {
        Lo(0);
        for (var p of [
          "stdout",
          "stderr"
        ]) {
          var y = m.analyzePath("/dev/" + p);
          if (!y) return;
          var k = y.object, A = k.rdev, N = fn.ttys[A];
          ((_a3 = N == null ? void 0 : N.output) == null ? void 0 : _a3.length) && (u = true);
        }
      } catch {
      }
      T = s, M = l, u && tt("stdio streams had content in them that was not flushed. you should set EXIT_RUNTIME to 1 (see the Emscripten FAQ), or make sure to emit a newline when you printf etc.");
    }
    var Zr;
    Zr = await ie(), No(), Re ? e = t : e = new Promise((s, l) => {
      pe = s, ge = l;
    });
    for (const s of Object.keys(t)) s in n || Object.defineProperty(n, s, {
      configurable: true,
      get() {
        Z(`Access to module property ('${s}') is no longer possible via the module constructor argument; Instead, use the result of the module constructor.`);
      }
    });
    return e;
  }
  let _s = null;
  function np() {
    return _s || (_s = tp({
      print: (n) => console.log("micropolisengine:", n),
      printErr: (n) => console.error("micropolisengine: ERROR:", n),
      setStatus: (n) => console.log("micropolisengine: status:", n),
      locateFile: (n) => n.startsWith("/") ? n : `/${n}`,
      onRuntimeInitialized: () => console.log("micropolisengine: runtime initialized")
    }), _s);
  }
  function du(n) {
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
  function ac(n, e) {
    const t = du(n);
    if (!t) return null;
    const r = e.getMapAddress() / 2, i = r + e.getMapSize() / 2, o = t.subarray(r, i), c = e.getMopAddress() / 2, d = c + e.getMopSize() / 2, h = t.subarray(c, d);
    return {
      mapData: o,
      mopData: h
    };
  }
  let ir = null, An = null;
  const Ho = "__MICROPOLIS_SINGLETON__";
  function rl() {
    const n = globalThis;
    return n[Ho] || (n[Ho] = {
      simulator: null,
      engine: null,
      viewCount: 0
    }), n[Ho];
  }
  async function rp() {
    const n = rl();
    return n.engine ? (ir = n.engine, ir) : ir ? (n.engine = ir, ir) : (ir = await np(), n.engine = ir, ir);
  }
  class ip {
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
      __publicField(this, "speed", ki(lo));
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
      if (this.disposed = false, this.micropolisengine = await rp(), this.micropolisengine === null) {
        console.warn("MicropolisSimulator: error loading engine module.");
        return;
      }
      if (this.micropolis = new ir.Micropolis(), this.micropolis === null) {
        console.warn("MicropolisSimulator: error creating Micropolis instance.");
        return;
      }
      e ? (this.callback = new this.micropolisengine.JSCallback(e), this.micropolis.setCallback(this.callback, this)) : this.callback = null, this.render = t || (() => {
      });
      const r = ac(this.micropolisengine, this.micropolis);
      r ? (this.mapData = r.mapData, this.mopData = r.mopData) : console.warn("MicropolisSimulator: HEAPU16 view unavailable; mapData/mopData left null"), this.micropolis.init(), this.isInitialized = true;
    }
    syncMapViews() {
      if (!this.micropolisengine || !this.micropolis) return false;
      const e = ac(this.micropolisengine, this.micropolis);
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
  async function sp(n, e) {
    const t = rl();
    if (t.simulator && (An = t.simulator), An ? An.registerRenderCallback(e || (() => {
    })) : (An = new ip(), await An.initialize(n, e), An.registerRenderCallback(e || (() => {
    })), An.loadDefaultCityOnce(), An.micropolis.enableDisasters = true, An.setSpeed(An.speed), An.setPaused(false), t.simulator = An), t.viewCount = (t.viewCount || 0) + 1, t.viewCount === 1) try {
      An.setPaused(false);
    } catch {
    }
    return An;
  }
  function op(n) {
    const e = rl();
    if (e.simulator && (n && e.simulator.unregisterRenderCallback(n), e.viewCount = Math.max(0, (e.viewCount || 0) - 1), e.viewCount, e.viewCount === 0)) try {
      e.simulator.setPaused(true);
    } catch {
    }
  }
  const ap = {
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
  function Zi(n) {
    return n < 0 ? "" : ap[n] ?? `City message #${n}`;
  }
  const fu = /* @__PURE__ */ new Set([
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
  ]), lp = /* @__PURE__ */ new Set([
    20,
    23,
    41,
    42
  ]), Xn = [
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
  ], hu = "micropolis-tile-set";
  function cp() {
    var _a2;
    try {
      const n = Number((_a2 = globalThis.localStorage) == null ? void 0 : _a2.getItem(hu));
      return Number.isInteger(n) && n >= 0 && n < Xn.length ? n : 0;
    } catch {
      return 0;
    }
  }
  function pu(n) {
    var _a2;
    try {
      (_a2 = globalThis.localStorage) == null ? void 0 : _a2.setItem(hu, String(n));
    } catch {
    }
  }
  let Nt = K(null);
  function un() {
    var _a2;
    const n = (_a2 = a(Nt)) == null ? void 0 : _a2.micropolis;
    if (!n) throw new Error("micropolisReactive: attach MicropolisSimulator before engine access");
    return n;
  }
  let Hs = K(0), di = K(0), fi = K(0), Vs = K(""), ya = K(""), wa = K(0), ba = K(0), _a = K(0), Ys = K(0), qs = K(0), js = K(1), Vi = K(false), Vo = K(Ft(lo)), Sa = K(0), Yo = K(0), Xs = K(0), vn = K(0), lc = K(0), cc = K(Ft({
    x: 0,
    y: 0,
    w: 0,
    h: 0
  })), Gs = K(0), Fs = K(0), ka = K(0), xa = K(-1), Ta = K(0), Ea = K(0), Aa = K(false), Pa = K(false), Bi = K(false), Ns = K(Ft({
    visible: false
  })), Ma = K(0), Ca = K(0), Ia = K(0);
  function Rt() {
    var _a2, _b2;
    const n = (_a2 = a(Nt)) == null ? void 0 : _a2.micropolis;
    n && (O(Hs, n.totalFunds, true), O(di, n.cityYear, true), O(fi, n.cityMonth, true), O(Vs, n.cityName, true), O(ya, n.cityFileName, true), O(Ys, ((_b2 = n.gameLevel) == null ? void 0 : _b2.value) ?? Number(n.gameLevel), true), O(qs, n.simSpeed, true), O(js, n.simPasses, true), O(Vi, n.simPaused, true), O(Xs, n.cityTax, true), O(Ma, n.cityPop, true), O(Ca, n.cityScore, true), O(Ia, n.cityTime, true));
  }
  let qo = null, Ks = K(null), mu = null, gu = null, vu = null, yu = K(Ft({
    strength: 0,
    at: 0
  }));
  const uc = 2e3;
  let Nr = Ft([]);
  class up {
    autoGoto(e, t, r, i, o) {
      var _a2;
      (_a2 = a(Ks)) == null ? void 0 : _a2(r, i, true);
    }
    didGenerateMap(e, t, r) {
      Rt(), Ot(vn);
    }
    didLoadCity(e, t, r) {
      Rt(), Ot(vn);
    }
    didLoadScenario(e, t, r, i) {
      Rt();
    }
    didLoseGame(e, t) {
      Rt();
    }
    didSaveCity(e, t, r) {
      Rt();
    }
    didTool(e, t, r, i, o) {
      Ot(vn);
    }
    didWinGame(e, t) {
      Rt();
    }
    didntLoadCity(e, t, r) {
    }
    didntSaveCity(e, t, r) {
    }
    makeSound(e, t, r, i, o, c) {
      mu == null ? void 0 : mu(r, i, o, c);
    }
    newGame(e, t) {
      Rt(), Ot(vn);
    }
    saveCityAs(e, t, r) {
      Rt();
    }
    sendMessage(e, t, r, i, o, c, d) {
      var _a2, _b2, _c2;
      O(xa, r, true), O(Ta, i, true), O(Ea, o, true), O(Aa, c, true), O(Pa, d, true);
      const h = Nr[Nr.length - 1];
      r > 0 && !(h && h.index === r && h.year === a(di) && h.month === a(fi)) && (Nr.push({
        index: r,
        x: i,
        y: o,
        picture: c,
        important: d,
        year: a(di),
        month: a(fi)
      }), i >= 0 && o >= 0 && fu.has(r) && ((_b2 = (_a2 = a(Nt)) == null ? void 0 : _a2.micropolis) == null ? void 0 : _b2.autoGoto) && ((_c2 = a(Ks)) == null ? void 0 : _c2(i, o, true)), Nr.length > uc && Nr.splice(0, Nr.length - uc));
    }
    showBudgetAndWait(e, t) {
      O(Bi, true), Ot(Gs), gu == null ? void 0 : gu();
    }
    showZoneStatus(e, t, r, i, o, c, d, h, f, b) {
      O(Ns, {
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
      Ot(vn), O(yu, {
        strength: r,
        at: performance.now()
      }, true), vu == null ? void 0 : vu(r);
    }
    startGame(e, t) {
      Rt();
    }
    startScenario(e, t, r) {
      Rt();
    }
    updateBudget(e, t) {
      Ot(Gs);
    }
    updateCityName(e, t, r) {
      O(Vs, r, true);
    }
    updateDate(e, t, r, i) {
      O(di, r, true), O(fi, i, true);
    }
    updateDemand(e, t, r, i, o) {
      O(wa, r, true), O(ba, i, true), O(_a, o, true);
    }
    updateEvaluation(e, t) {
      Ot(Fs);
    }
    updateFunds(e, t, r) {
      O(Hs, r, true);
    }
    updateGameLevel(e, t, r) {
      O(Ys, r, true);
    }
    updateHistory(e, t) {
      Ot(ka);
    }
    updateMap(e, t) {
      Ot(vn);
    }
    updateOptions(e, t) {
      Ot(Sa), Rt();
    }
    updatePasses(e, t, r) {
      O(js, r, true);
    }
    updatePaused(e, t, r) {
      O(Vi, r, true);
    }
    updateSpeed(e, t, r) {
      O(qs, r, true);
    }
    updateTaxRate(e, t, r) {
      O(Xs, r, true);
    }
    delete() {
    }
  }
  const dp = new up();
  function fp() {
    var _a2, _b2, _c2;
    const n = (_a2 = a(Nt)) == null ? void 0 : _a2.micropolis;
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
  function wu() {
    var _a2;
    const n = (_a2 = a(Nt)) == null ? void 0 : _a2.micropolisengine;
    return n ? {
      w: n.WORLD_W,
      h: n.WORLD_H
    } : null;
  }
  function jo(n, e) {
    const t = wu();
    return !t || n < 0 || e < 0 || n >= t.w || e >= t.h ? null : e * t.w + n;
  }
  const H = {
    get engineCallback() {
      return dp;
    },
    attach(n) {
      var _a2;
      O(Nt, n, true), n.onPausedChange = (e) => {
        O(Vi, e, true);
      }, n.onSpeedChange = (e) => {
        O(Vo, e.id, true);
      }, n.onTileSetChange = (e) => {
        O(Yo, e, true), pu(e);
      }, O(Yo, n.tileSet ?? 0, true), O(Vo, ((_a2 = n.speed) == null ? void 0 : _a2.id) ?? lo, true), Rt();
    },
    detach() {
      a(Nt) && (a(Nt).onPausedChange = null, a(Nt).onSpeedChange = null, a(Nt).onTileSetChange = null), O(Nt, null);
    },
    syncFromEngine: Rt,
    get quake() {
      return a(yu);
    },
    get simulator() {
      return a(Nt);
    },
    get wasmModule() {
      var _a2;
      return ((_a2 = a(Nt)) == null ? void 0 : _a2.micropolisengine) ?? null;
    },
    memory: {
      get mapU16() {
        var _a2;
        return ((_a2 = a(Nt)) == null ? void 0 : _a2.mapData) ?? null;
      },
      get mopU16() {
        var _a2;
        return ((_a2 = a(Nt)) == null ? void 0 : _a2.mopData) ?? null;
      },
      get heapU16() {
        var _a2;
        const n = (_a2 = a(Nt)) == null ? void 0 : _a2.micropolisengine;
        return n ? du(n) : null;
      },
      get mapWordLength() {
        var _a2;
        const n = (_a2 = a(Nt)) == null ? void 0 : _a2.micropolis;
        return n ? n.getMapSize() / 2 : 0;
      },
      get mopWordLength() {
        var _a2;
        const n = (_a2 = a(Nt)) == null ? void 0 : _a2.micropolis;
        return n ? n.getMopSize() / 2 : 0;
      },
      bounds: wu,
      tileLinearIndex: jo,
      mapByteAddress() {
        var _a2, _b2;
        return ((_b2 = (_a2 = a(Nt)) == null ? void 0 : _a2.micropolis) == null ? void 0 : _b2.getMapAddress()) ?? 0;
      },
      mopByteAddress() {
        var _a2, _b2;
        return ((_b2 = (_a2 = a(Nt)) == null ? void 0 : _a2.micropolis) == null ? void 0 : _b2.getMopAddress()) ?? 0;
      }
    },
    peek: {
      scalars: fp,
      tile(n, e) {
        var _a2;
        const t = (_a2 = a(Nt)) == null ? void 0 : _a2.micropolis;
        return !t || jo(n, e) === null ? null : t.getTile(n, e);
      }
    },
    poke: {
      setTile(n, e, t) {
        const r = un();
        jo(n, e) !== null && (r.setTile(n, e, t), Ot(vn));
      },
      setFunds(n) {
        un().setFunds(n), Rt();
      },
      setCityTax(n) {
        un().setCityTax(n), Rt();
      },
      setPasses(n) {
        un().setPasses(n), Rt();
      },
      setSpeed(n) {
        un().setSpeed(n), Rt();
      },
      setGameLevel(n) {
        un().setGameLevel(n), Rt();
      },
      pause() {
        un().pause(), Rt();
      },
      resume() {
        un().resume(), Rt();
      },
      doTool(n, e, t) {
        const r = un().doTool(n, e, t);
        return Ot(vn), r;
      },
      loadCity(n) {
        const e = un().loadCity(n);
        return Rt(), Ot(vn), e;
      },
      generateSomeRandomCity() {
        un().generateSomeRandomCity(), Rt(), Ot(vn);
      },
      clearMap() {
        un().clearMap(), Rt(), Ot(vn);
      },
      generateMap(n) {
        un().generateMap(n), Rt(), Ot(vn);
      },
      updateMaps() {
        un().updateMaps(), Ot(vn);
      },
      updateEvaluation() {
        un().updateEvaluation(), Ot(Fs);
      },
      updateFundsFromEngine() {
        un().updateFunds(), Rt();
      },
      doBudget() {
        un().doBudget(), Rt(), O(Bi, false);
      },
      setAutoBudget(n) {
        un().setAutoBudget(n), Rt();
      },
      bumpMap() {
        Ot(vn);
      }
    },
    registerMapPan(n) {
      O(Ks, n, true);
    },
    registerEarthquake(n) {
      vu = n;
    },
    registerBudgetWait(n) {
      gu = n;
    },
    get messageLog() {
      return Nr;
    },
    registerMapCamera(n) {
      qo = n;
    },
    get mapCamera() {
      return (qo == null ? void 0 : qo.get()) ?? null;
    },
    setMapCamera(n) {
      qo == null ? void 0 : qo.set(n);
    },
    panMapTo(n, e, t = false) {
      var _a2;
      (_a2 = a(Ks)) == null ? void 0 : _a2(n, e, t);
    },
    registerSound(n) {
      mu = n;
    },
    clearBudgetModalRequest() {
      O(Bi, false);
    },
    clearZoneStatus() {
      O(Ns, {
        visible: false
      }, true);
    },
    get attachedSimulator() {
      return a(Nt);
    },
    get totalFunds() {
      return a(Hs);
    },
    get cityYear() {
      return a(di);
    },
    get cityMonth() {
      return a(fi);
    },
    get cityName() {
      return a(Vs);
    },
    get cityFileName() {
      return a(ya);
    },
    get demandR() {
      return a(wa);
    },
    get demandC() {
      return a(ba);
    },
    get demandI() {
      return a(_a);
    },
    get gameLevel() {
      return a(Ys);
    },
    get simSpeed() {
      return a(qs);
    },
    get simPasses() {
      return a(js);
    },
    get simPaused() {
      return a(Vi);
    },
    get speedId() {
      return a(Vo);
    },
    get tileSet() {
      return a(Yo);
    },
    get optionsRevision() {
      return a(Sa);
    },
    bumpOptions() {
      Ot(Sa);
    },
    get cityTax() {
      return a(Xs);
    },
    get mapRevision() {
      return a(vn);
    },
    get mapCameraRevision() {
      return a(lc);
    },
    bumpMapCameraRevision() {
      Ot(lc);
    },
    get mapView() {
      return a(cc);
    },
    setMapView(n, e, t, r) {
      O(cc, {
        x: n,
        y: e,
        w: t,
        h: r
      }, true);
    },
    get budgetRevision() {
      return a(Gs);
    },
    get evaluationRevision() {
      return a(Fs);
    },
    get historyRevision() {
      return a(ka);
    },
    get messageIndex() {
      return a(xa);
    },
    get messageX() {
      return a(Ta);
    },
    get messageY() {
      return a(Ea);
    },
    get messagePicture() {
      return a(Aa);
    },
    get messageImportant() {
      return a(Pa);
    },
    get budgetModalRequested() {
      return a(Bi);
    },
    get zoneStatus() {
      return a(Ns);
    },
    get cityPop() {
      return a(Ma);
    },
    get cityScore() {
      return a(Ca);
    },
    get cityTime() {
      return a(Ia);
    },
    get worldWidth() {
      var _a2, _b2;
      return ((_b2 = (_a2 = a(Nt)) == null ? void 0 : _a2.micropolisengine) == null ? void 0 : _b2.WORLD_W) ?? 0;
    },
    get worldHeight() {
      var _a2, _b2;
      return ((_b2 = (_a2 = a(Nt)) == null ? void 0 : _a2.micropolisengine) == null ? void 0 : _b2.WORLD_H) ?? 0;
    },
    getSnapshot() {
      var _a2, _b2, _c2, _d2;
      return {
        totalFunds: a(Hs),
        cityYear: a(di),
        cityMonth: a(fi),
        cityName: a(Vs),
        cityFileName: a(ya),
        demandR: a(wa),
        demandC: a(ba),
        demandI: a(_a),
        gameLevel: a(Ys),
        simSpeed: a(qs),
        simPasses: a(js),
        simPaused: a(Vi),
        cityTax: a(Xs),
        mapRevision: a(vn),
        budgetRevision: a(Gs),
        evaluationRevision: a(Fs),
        historyRevision: a(ka),
        messageIndex: a(xa),
        messageX: a(Ta),
        messageY: a(Ea),
        messagePicture: a(Aa),
        messageImportant: a(Pa),
        budgetModalRequested: a(Bi),
        zoneStatus: a(Ns),
        cityPop: a(Ma),
        cityScore: a(Ca),
        cityTime: a(Ia),
        worldWidth: ((_b2 = (_a2 = a(Nt)) == null ? void 0 : _a2.micropolisengine) == null ? void 0 : _b2.WORLD_W) ?? 0,
        worldHeight: ((_d2 = (_c2 = a(Nt)) == null ? void 0 : _c2.micropolisengine) == null ? void 0 : _d2.WORLD_H) ?? 0
      };
    }
  }, ei = 1e-6;
  function Xo(n, e, t) {
    return Math.max(e, Math.min(t, n));
  }
  class hp {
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
      this.panX = Xo(e, this.panXMin, this.panXMax), this.panY = Xo(t, this.panYMin, this.panYMax);
    }
    panBy(e, t) {
      this.panTo(this.panX + e, this.panY + t);
    }
    panToKeepWorldAtScreen(e, t) {
      const r = this.effectiveZoom();
      if (Math.abs(r) < ei || Math.abs(this.tileWidth) < ei || Math.abs(this.tileHeight) < ei) return;
      const [i, o] = e, [c, d] = t, h = i - (c - this.screenWidth * this.screenAnchorX) / (r * this.tileWidth), f = o - (d - this.screenHeight * this.screenAnchorY) / (r * this.tileHeight);
      this.panTo(h, f);
    }
    zoomTo(e) {
      this.zoom = Xo(e, this.zoomMin, this.zoomMax);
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
      if (Math.abs(r) < ei || Math.abs(i) < ei || Math.abs(o) < ei) return t.fill(0), t[8] = 1, t;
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
  const pp = [
    "ok",
    "space",
    "bounds",
    "points",
    "_constraints",
    "_meta"
  ];
  function mp(n) {
    return pp.includes(n);
  }
  function gp(n) {
    return n ? Object.keys(n).filter((e) => !mp(e)) : [];
  }
  function vp(n) {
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
  function yp(n, e) {
    return vp({
      ok: (n == null ? void 0 : n.ok) ?? true,
      space: (n == null ? void 0 : n.space) ?? "screen",
      bounds: n == null ? void 0 : n.bounds,
      points: n == null ? void 0 : n.points,
      _constraints: n == null ? void 0 : n._constraints,
      _meta: n == null ? void 0 : n._meta,
      ...wp(n),
      ...e
    });
  }
  function wp(n) {
    if (!n) return {};
    const e = {};
    for (const t of gp(n)) e[t] = n[t];
    return e;
  }
  function bp(n, e) {
    let t = false;
    e.frame > n.frame && (n.frame = e.frame);
    for (const r of e.removed ?? []) r in n.values && (delete n.values[r], t = true);
    for (const [r, i] of Object.entries(e.updates ?? {})) {
      const o = n.values[r];
      (!o || JSON.stringify(o) !== JSON.stringify(i)) && (n.values[r] = i, t = true);
    }
    for (const [r, i] of Object.entries(e.propUpdates ?? {})) {
      const o = yp(n.values[r], i), c = n.values[r];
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
  function _p(n) {
    return {
      frame: 0,
      values: {}
    };
  }
  function Sp(n, e, t) {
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
  class il {
    constructor() {
      __publicField(this, "canvas");
      __publicField(this, "context");
      __publicField(this, "mapData", new Uint16Array(1));
      __publicField(this, "mopData", new Uint16Array(1));
      __publicField(this, "mapWidth", 120);
      __publicField(this, "mapHeight", 100);
      __publicField(this, "viewport", new hp());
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
      this.canvas = e, this.context = t, this.mapData = r, this.mopData = i, this.mapWidth = o, this.mapHeight = c, this.atlasTileWidth = d, this.atlasTileHeight = h, this.tileLayers = f.map((b) => Sp(b, d, h)), this.tileTextureURLs = this.tileLayers.map((b) => b.url), this.panXMax = this.mapWidth, this.panYMax = this.mapHeight, this.syncViewportMapSize();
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
  class kp extends il {
    constructor() {
      super(...arguments);
      __publicField(this, "atlases", []);
    }
    async initialize(e, t, r, i, o, c, d, h, f) {
      await super.initialize(e, t, r, i, o, c, d, h, f), this.context = t, this.zoom = 1, this.atlases = await Promise.all(this.tileLayers.map((b) => b.url ? xp(b) : null));
    }
    render() {
      var _a2;
      if (!this.canvas || !this.context) throw new Error("CanvasTileRenderer requires an initialized canvas and 2D context.");
      const e = this.atlases[this.tileLayer] ?? this.atlases.find((o) => o !== null);
      if (!e) return;
      this.syncViewportScreenScale(false);
      const t = Vh({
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
      const r = Yh(t, this.mapData, e, this.mopData), i = new Uint8ClampedArray(r.data);
      this.context.putImageData(new ImageData(i, r.width, r.height), 0, 0);
    }
  }
  async function xp(n) {
    const e = await Tp(n.url), t = document.createElement("canvas");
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
  function Tp(n) {
    return new Promise((e, t) => {
      const r = new Image();
      r.onload = () => e(r), r.onerror = () => t(new Error(`Failed to load tile atlas: ${n}`)), r.src = n;
    });
  }
  function Ep(n, e, t) {
    const r = (n == null ? void 0 : n.strideX) ?? (n == null ? void 0 : n.tileWidth) ?? 16, i = (n == null ? void 0 : n.strideY) ?? (n == null ? void 0 : n.tileHeight) ?? 16, o = (n == null ? void 0 : n.atlasWidth) ?? e - ((n == null ? void 0 : n.atlasX) ?? 0), c = (n == null ? void 0 : n.atlasHeight) ?? t - ((n == null ? void 0 : n.atlasY) ?? 0), d = Math.max(1, Math.floor(o / r)), h = Math.max(1, Math.floor(c / i)), f = d * h, b = (n == null ? void 0 : n.tileCount) ?? f, w = (n == null ? void 0 : n.tilesPerSet) ?? b, g = Math.max(1, Math.ceil(w / d)), _ = Math.max(1, Math.floor(c / (g * i)));
    return {
      tilesPerRow: d,
      tilesPerSet: w,
      rowsPerSet: g,
      setsPerTexture: _,
      tileCount: b
    };
  }
  function Ap(n) {
    return n.sampling === "pixel" || n.sampling === "nearest" ? 0 : 1;
  }
  class Pp extends il {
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
              this.tilesWidth = f.width, this.tilesHeight = f.height, this.tileSetInfos[r] = Ep(this.tileLayers[r], f.width, f.height), this.context.bindTexture(this.context.TEXTURE_2D, i), this.context.texImage2D(this.context.TEXTURE_2D, 0, this.context.RGBA, this.context.RGBA, this.context.UNSIGNED_BYTE, f), this.context.texParameteri(this.context.TEXTURE_2D, this.context.TEXTURE_WRAP_S, this.context.CLAMP_TO_EDGE), this.context.texParameteri(this.context.TEXTURE_2D, this.context.TEXTURE_WRAP_T, this.context.CLAMP_TO_EDGE), this.context.texParameteri(this.context.TEXTURE_2D, this.context.TEXTURE_MIN_FILTER, this.textureMinFilter(this.tileLayers[r])), this.context.texParameteri(this.context.TEXTURE_2D, this.context.TEXTURE_MAG_FILTER, this.textureMagFilter(this.tileLayers[r])), ((_a3 = this.tileLayers[r]) == null ? void 0 : _a3.mipmaps) === "gpu" && this.context.generateMipmap(this.context.TEXTURE_2D), d();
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
      this.context.uniform4f(this.tileProgramInfo.uniformLocations.tileSourceStride, e.tileWidth, e.tileHeight, e.strideX, e.strideY), this.context.uniform4f(this.tileProgramInfo.uniformLocations.tileSetInfo, t.tilesPerRow, t.tilesPerSet, t.rowsPerSet, t.setsPerTexture), this.context.uniform4f(this.tileProgramInfo.uniformLocations.tileAtlasRect, e.atlasX, e.atlasY, e.atlasWidth ?? this.tilesWidth - e.atlasX, e.atlasHeight ?? this.tilesHeight - e.atlasY), this.context.uniform4f(this.tileProgramInfo.uniformLocations.tilePolicy, t.tileCount, e.wrap === "repeat" ? 1 : 0, Ap(e), 0), this.context.uniform2f(this.tileProgramInfo.uniformLocations.tileRotateLayer, this.tileRotate, this.tileLayer), this.context.activeTexture(this.context.TEXTURE0), this.context.bindTexture(this.context.TEXTURE_2D, this.mapTexture), this.context.texSubImage2D(this.context.TEXTURE_2D, 0, 0, 0, this.mapHeight, this.mapWidth, this.context.RED_INTEGER, this.context.UNSIGNED_SHORT, this.mapData), this.context.uniform1i(this.tileProgramInfo.uniformLocations.map, 0), this.context.activeTexture(this.context.TEXTURE1), this.context.bindTexture(this.context.TEXTURE_2D, this.mopTexture), this.context.texSubImage2D(this.context.TEXTURE_2D, 0, 0, 0, this.mapHeight, this.mapWidth, this.context.RED_INTEGER, this.context.UNSIGNED_SHORT, this.mopData), this.context.uniform1i(this.tileProgramInfo.uniformLocations.mop, 1);
      for (let r = 0; r < this.tileLayerCount; r++) {
        const i = this.tilesTextures[r], o = this.tileProgramInfo.uniformLocations.tiles[r], c = this.context.TEXTURE2 + r;
        this.context.activeTexture(c), this.context.bindTexture(this.context.TEXTURE_2D, i), this.context.uniform1i(o, 2 + r);
      }
      this.context.uniform2f(this.tileProgramInfo.uniformLocations.mapSize, this.mapHeight, this.mapWidth), this.context.bindBuffer(this.context.ARRAY_BUFFER, this.tileBufferInfo.position), this.context.vertexAttribPointer(this.tileProgramInfo.attributeLocations.position, 3, this.context.FLOAT, false, 0, 0), this.context.enableVertexAttribArray(this.tileProgramInfo.attributeLocations.position), this.updateScreenTileArray(), this.context.bindBuffer(this.context.ARRAY_BUFFER, this.tileBufferInfo.screenTile), this.context.vertexAttribPointer(this.tileProgramInfo.attributeLocations.screenTile, 2, this.context.FLOAT, false, 0, 0), this.context.enableVertexAttribArray(this.tileProgramInfo.attributeLocations.screenTile), this.context.bindBuffer(this.context.ELEMENT_ARRAY_BUFFER, this.tileBufferInfo.indices), this.context.drawElements(this.context.TRIANGLES, 6, this.context.UNSIGNED_SHORT, 0);
    }
  }
  const Oi = 24, Mp = [
    1,
    1,
    1,
    1
  ], Go = "", Cp = `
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
  class Ip {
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
        code: Cp
      });
      this.pipeline = e.createRenderPipeline({
        layout: "auto",
        vertex: {
          module: r,
          entryPoint: "vs",
          buffers: [
            {
              arrayStride: Oi * 4,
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
      }), this.upload(Go, 1, 1, new Uint8Array([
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
      const d = new Float32Array(c.length * Oi), h = [];
      let f = 0;
      for (const g of c) {
        const _ = g.sheetUrl ?? Go, S = this.sheet(_);
        if (typeof S == "string") continue;
        const v = _ !== Go;
        let T = v ? g.srcX ?? 0 : 0, M = v ? g.srcY ?? 0 : 0, E = v ? g.srcW ?? S.width : 1, R = v ? g.srcH ?? S.height : 1;
        g.flipX && ([T, E] = [
          T + E,
          -E
        ]), g.flipY && ([M, R] = [
          M + R,
          -R
        ]);
        const x = g.color ?? Mp, C = f * Oi;
        d.set([
          g.x,
          g.y,
          g.w,
          g.h,
          T,
          M,
          E,
          R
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
        D && D.bindGroup === S.bindGroup ? D.count++ : h.push({
          bindGroup: S.bindGroup,
          first: f,
          count: 1
        }), f++;
      }
      if (!f) return;
      const b = f * Oi * 4;
      let w = this.buffers[o] ?? null;
      (!w || w.size < b) && (w == null ? void 0 : w.destroy(), w = this.buffers[o] = this.device.createBuffer({
        size: Math.max(1024, 2 ** Math.ceil(Math.log2(b))),
        usage: GPUBufferUsage.VERTEX | GPUBufferUsage.COPY_DST
      })), this.device.queue.writeBuffer(w, 0, d, 0, f * Oi), e.setPipeline(this.pipeline), e.setVertexBuffer(0, w);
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
      return t || (this.sheets.set(e, "loading"), Rp(e).then(({ width: r, height: i, data: o }) => {
        var _a2;
        this.upload(e, r, i, o), (_a2 = this.onSheetLoaded) == null ? void 0 : _a2.call(this);
      }).catch(() => this.sheets.set(e, "failed")), "loading");
    }
  }
  async function Rp(n) {
    const e = await fetch(n);
    if (!e.ok) throw new Error(`sprite sheet ${n}: ${e.status}`);
    const t = await createImageBitmap(await e.blob(), {
      premultiplyAlpha: "none",
      colorSpaceConversion: "none"
    }), i = new OffscreenCanvas(t.width, t.height).getContext("2d");
    i.drawImage(t, 0, 0);
    const o = i.getImageData(0, 0, t.width, t.height);
    return Lp(o.data), {
      width: o.width,
      height: o.height,
      data: o.data
    };
  }
  function Lp(n) {
    for (let i = 3; i < n.length; i += 4) if (n[i] < 255) return;
    const [e, t, r] = [
      n[0],
      n[1],
      n[2]
    ];
    for (let i = 0; i < n.length; i += 4) n[i] === e && n[i + 1] === t && n[i + 2] === r && (n[i + 3] = 0);
  }
  const bu = 9, Ko = bu * 4, Op = `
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
  class Fp {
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
        code: Op
      });
      this.pipeline = e.createRenderPipeline({
        layout: "auto",
        vertex: {
          module: r,
          entryPoint: "vs",
          buffers: [
            {
              arrayStride: Ko * 4,
              stepMode: "instance",
              attributes: Array.from({
                length: bu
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
      const c = new Float32Array(o.length * Ko);
      o.forEach((h, f) => {
        const b = f * Ko;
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
  function Np() {
    return {
      sprites: [],
      extra: [],
      tileCursors: [],
      pointers: [],
      cursorScale: "auto",
      cursorSteps: Gh,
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
  function Dp(n, e, t) {
    const r = n.atlasWidth ?? e - n.atlasX, i = n.atlasHeight ?? t - n.atlasY, o = Math.max(1, Math.floor(r / n.strideX)), c = Math.max(1, Math.floor(i / n.strideY)), d = o * c, h = n.tileCount ?? d, f = n.tilesPerSet ?? h, b = Math.max(1, Math.ceil(f / o)), w = Math.max(1, Math.floor(i / (b * n.strideY)));
    return {
      tilesPerRow: o,
      tilesPerSet: f,
      rowsPerSet: b,
      setsPerTexture: w,
      tileCount: h
    };
  }
  class vr extends il {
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
      __publicField(this, "overlays", Np());
      __publicField(this, "onNeedsRender", null);
      __publicField(this, "throbPeriod", 0.6);
    }
    async initialize(e, t, r, i, o, c, d, h, f) {
      await super.initialize(e, t, r, i, o, c, d, h, f), this.zoom = 1;
      const b = navigator.gpu;
      if (!b) throw new Error("WebGPU is not available in this browser.");
      const w = await b.requestAdapter();
      if (!w) throw new Error("WebGPU adapter unavailable.");
      this.device = await w.requestDevice(), this.presentationFormat = b.getPreferredCanvasFormat(), this.context = t, this.context.configure({
        device: this.device,
        format: this.presentationFormat,
        alphaMode: "opaque"
      }), this.uniformBuffer = this.device.createBuffer({
        size: 7 * 16,
        usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST
      }), this.mapTexture = this.createUint16Texture(this.mapHeight, this.mapWidth), this.mopTexture = this.createUint16Texture(this.mapHeight, this.mapWidth), this.pipeline = this.createPipeline(), this.overlayGpu = new Ip(this.device, this.presentationFormat), this.frameGpu = new Fp(this.device, this.presentationFormat), this.overlayGpu.onSheetLoaded = () => {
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
      return e.cursorScale !== "auto" ? Math.max(1, Math.round(e.cursorScale)) : qh(this.devicePixelsPerTile(), e.cursorSteps);
    }
    animating() {
      return this.overlays.show.tileCursors && this.overlays.tileCursors.some((e) => !!e.march || !!e.throb);
    }
    tileCursorLayer(e) {
      const t = this.overlays, r = oc[t.palette] ?? oc.x11, i = this.cursorUnit(), o = t.cursorStyle, c = 0.5 - 0.5 * Math.cos(2 * Math.PI * e / this.throbPeriod);
      return t.tileCursors.map((d) => {
        const [h, f] = this.worldTileToDevice(d.tileX, d.tileY), [b, w] = this.worldTileToDevice(d.tileX + d.tilesW, d.tileY + d.tilesH), g = i + Math.round((d.throb ?? 0) * i * c), _ = jh(d, r, o.look ?? "bevel");
        return {
          l: bs(h),
          t: bs(f),
          r: bs(b),
          b: bs(w),
          inner: (o.inner ?? 1) * g,
          code: (o.color ?? 1) * g,
          outer: (o.outer ?? 1) * g,
          dash: _.dashed ? (o.dash ?? 4) * i : 0,
          march: (d.march ?? 0) * i,
          ..._
        };
      });
    }
    pointerLayer() {
      const e = this.overlays, t = e.pointerScale === "auto" ? Math.max(1, Math.round(this.backingStoreScale())) : e.pointerScale;
      return e.pointers.flatMap((r) => Xh(r, t));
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
      const o = Up(r * 2, 256), c = new Uint8Array(o * i), d = new Uint8Array(t.buffer, t.byteOffset, t.byteLength);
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
      const t = await Bp(e.url), r = this.device.createTexture({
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
        info: Dp(e, t.width, t.height)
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
  function Up(n, e) {
    return Math.ceil(n / e) * e;
  }
  async function Bp(n) {
    const e = await new Promise((t, r) => {
      const i = new Image();
      i.onload = () => t(i), i.onerror = () => r(new Error(`Failed to load tile texture: ${n}`)), i.src = n;
    });
    return createImageBitmap(e);
  }
  const $p = [
    "webgpu",
    "canvas"
  ];
  function _u(n, e = {}) {
    const t = e.prefer ?? $p;
    for (const r of t) {
      if (r === "webgpu" && typeof navigator < "u" && navigator.gpu) {
        const i = n.getContext("webgpu");
        if (i) return {
          backend: "webgpu",
          renderer: new vr(),
          context: i,
          webglContext: null
        };
      }
      if (r === "webgl") {
        const i = n.getContext("webgl2");
        if (i) return {
          backend: "webgl",
          renderer: new Pp(),
          context: i,
          webglContext: i
        };
      }
      if (r === "canvas") {
        const i = n.getContext("2d");
        if (i) return {
          backend: "canvas",
          renderer: new kp(),
          context: i,
          webglContext: null
        };
      }
    }
    return null;
  }
  let Su = K(Ft([])), ku = K(Ft([]));
  function Wp(n) {
    O(ku, n, true);
  }
  function zp(n) {
    O(Su, n, true);
  }
  function Qi() {
    return [
      ...a(ku),
      ...a(Su)
    ].sort((n, e) => (n.zIndex ?? 0) - (e.zIndex ?? 0));
  }
  const Hp = [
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
  function Vp(n, e) {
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
  const co = {
    fullSpeedScreenPxPerSec: 2400,
    rampMs: 2e3,
    minFactor: 0.15,
    curve: "smoothstep"
  };
  function Yp(n, e) {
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
  function qp(n, e = co) {
    if (e.rampMs <= 0) return 1;
    const t = Yp(n / e.rampMs, e.curve);
    return e.minFactor + (1 - e.minFactor) * t;
  }
  const jp = {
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
  function Xp(n, e, t, r = co) {
    const i = qp(e, r), o = r.fullSpeedScreenPxPerSec * i, [c, d] = jp[n];
    return {
      screenDx: c * o * t,
      screenDy: d * o * t
    };
  }
  function Gp(n, e, t = co) {
    let r = 0, i = 0;
    for (const o of Object.keys(n)) {
      const c = n[o];
      if (c == null) continue;
      const d = Xp(o, c, e, t);
      r += d.screenDx, i += d.screenDy;
    }
    return {
      screenDx: r,
      screenDy: i
    };
  }
  function Kp(n, e, t, r = 1, i = 1) {
    const o = n.worldTileToScreenRect(e, t, r, i);
    return {
      x: o.x,
      y: o.y,
      w: o.w,
      h: o.h
    };
  }
  const Jp = {
    edgePx: 64,
    maxVelocityPxPerSec: 1200,
    ramp: (n) => n * n
  };
  function Ss(n, e) {
    return n >= e.edgePx ? 0 : e.ramp(Math.min(1, Math.max(0, (e.edgePx - n) / e.edgePx)));
  }
  function Zp(n, e, t, r, i = Jp) {
    const o = (Ss(t - n, i) - Ss(n, i)) * i.maxVelocityPxPerSec, c = (Ss(r - e, i) - Ss(e, i)) * i.maxVelocityPxPerSec;
    return {
      vx: o,
      vy: c
    };
  }
  class xu {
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
  const Ra = "cabinet-voice", dc = [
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
  ], fc = [
    ...dc.map((n) => new RegExp(`^${n} \\((Premium|Enhanced)\\)`)),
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
    ...dc.map((n) => new RegExp(`^${n}\\b`)),
    /^Microsoft (Zira|Hazel|Susan)\b/
  ], Qp = /^(Albert|Bad News|Bahh|Bells|Boing|Bubbles|Cellos|Deranged|Good News|Hysterical|Jester|Junior|Organ|Pipe Organ|Superstar|Trinoids|Whisper|Wobble|Zarvox|Ralph|Fred|Grandma|Grandpa|Eddy|Flo|Reed|Rocko|Sandy|Shelley)\b/, hc = (n) => {
    const e = fc.findIndex((t) => t.test(n.name));
    return e < 0 ? fc.length + (Qp.test(n.name) ? 1 : 0) : e;
  }, pc = [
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
  ], La = "cabinet-voice-you", Wr = {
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
  }, kt = Ft({
    name: "",
    you: "",
    voices: [],
    volume: Wr.volume.normal,
    rate: Wr.rate.normal,
    pitch: Wr.pitch.normal
  });
  let mc = false;
  function gc() {
    var _a2;
    const n = ((_a2 = globalThis.speechSynthesis) == null ? void 0 : _a2.getVoices()) ?? [];
    kt.voices = n.filter((e) => /^en\b/i.test(e.lang)).sort((e, t) => hc(e) - hc(t) || e.name.localeCompare(t.name));
  }
  function Vr() {
    if (!(mc || typeof window > "u" || !globalThis.speechSynthesis)) {
      mc = true, kt.name = localStorage.getItem(Ra) ?? "", kt.you = localStorage.getItem(La) ?? "";
      for (const [n, e] of Object.entries(Wr)) {
        const t = Number(localStorage.getItem(e.key) ?? NaN);
        kt[n] = Number.isFinite(t) ? Math.min(e.max, Math.max(e.min, t)) : e.normal;
      }
      gc(), speechSynthesis.addEventListener("voiceschanged", gc);
    }
  }
  function vc(n, e) {
    const t = Wr[n];
    kt[n] = Math.min(t.max, Math.max(t.min, e)), kt[n] === t.normal ? localStorage.removeItem(t.key) : localStorage.setItem(t.key, String(kt[n]));
  }
  function em() {
    return Vr(), {
      volume: kt.volume,
      rate: kt.rate,
      pitch: kt.pitch
    };
  }
  function tm(n) {
    kt.name = n, n ? localStorage.setItem(Ra, n) : localStorage.removeItem(Ra);
  }
  function Oa() {
    return Vr(), kt.voices.find((n) => n.name === kt.name) ?? kt.voices[0] ?? null;
  }
  const nm = () => {
    var _a2;
    return ((_a2 = kt.voices[0]) == null ? void 0 : _a2.name) ?? "";
  }, rm = () => {
    var _a2;
    return ((_a2 = Tu()) == null ? void 0 : _a2.name) ?? "";
  };
  function im(n) {
    kt.you = n, n ? localStorage.setItem(La, n) : localStorage.removeItem(La);
  }
  function Tu() {
    var _a2;
    Vr();
    const n = (_a2 = Oa()) == null ? void 0 : _a2.name, e = kt.voices.filter((r) => r.name !== n), t = (r) => {
      const i = pc.findIndex((o) => o.test(r.name));
      return i < 0 ? pc.length : i;
    };
    return [
      ...e
    ].sort((r, i) => t(r) - t(i))[0] ?? Oa();
  }
  function sm() {
    return Vr(), kt.voices.find((n) => n.name === kt.you) ?? Tu();
  }
  function uo(n, e = Oa()) {
    const t = new SpeechSynthesisUtterance(n);
    return e && (t.voice = e, t.lang = e.lang), Object.assign(t, em()), t;
  }
  const om = (n) => uo(n, sm()), sl = [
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
  ], ol = sl.flatMap((n) => n.tools), rs = Object.fromEntries(ol.map((n) => [
    n.id,
    n
  ])), am = Object.fromEntries(ol.filter((n) => n.shortcut && !n.disabled).map((n) => [
    n.shortcut.toLowerCase(),
    n.id
  ]));
  function al(n) {
    return "$" + n.cost.toLocaleString("en-US");
  }
  function Eu(n) {
    return `${n.label} ${al(n)}`;
  }
  function lm(n, e) {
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
  const Au = {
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
  }, cm = {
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
  function um(n, e, t, r) {
    const i = cm[n];
    if (!i) return false;
    const o = Js(e, t, n);
    for (let c = o.y; c < o.y + o.h; c++) for (let d = o.x; d < o.x + o.w; d++) {
      const h = r(d, c);
      if (h !== null && h >= i[0] && h <= i[1]) return true;
    }
    return false;
  }
  const dm = (n) => Au[n] ?? 1;
  function Js(n, e, t) {
    const r = Au[t];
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
  function fm(n, e, t = false) {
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
  function hm(n, e, t, r, i = false) {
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
  const Pu = "micropolis-sound";
  function pm() {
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
      const e = JSON.parse(((_a2 = globalThis.localStorage) == null ? void 0 : _a2.getItem(Pu)) ?? "{}");
      return typeof e.speakPies == "boolean" && e.speech === void 0 && (e.speech = e.speakPies), delete e.speakPies, {
        ...n,
        ...e
      };
    } catch {
      return n;
    }
  }
  const Lt = Ft(pm()), Kn = new xu((n) => `/sounds/${n}.mp3`), yi = new xu((n) => `/sounds/${n}.mp3`), mm = {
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
  }, gm = {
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
  function vm(n) {
    return gm[n] ?? null;
  }
  const ll = (n) => `tools.${n}.label`;
  function ym(n) {
    return typeof n.action == "string" && n.action in rs ? ll(n.action) : n.submenu && n.label ? `pies.${n.label.toLowerCase()}.label` : null;
  }
  const er = Ft({
    last: ""
  });
  function wm() {
    if (!Lt.speech) {
      er.last = "Speech is off";
      return;
    }
    if (Lt.speechSource === "synth" && !globalThis.speechSynthesis) {
      er.last = "This browser has no speech synthesizer";
      return;
    }
    er.last = "Trying\u2026", xr = {
      token: "",
      at: 0,
      heard: false
    }, cl(ll("road"), "Road"), setTimeout(() => {
      er.last === "Trying\u2026" && (er.last = "Nothing started in two seconds: the synthesizer may be stuck. Reloading the page usually frees it.");
    }, 2e3);
  }
  let xr = {
    token: "",
    at: 0,
    heard: false
  };
  const bm = 2e3;
  function cl(n, e, t = 1) {
    if (!Lt.speech || !e) return;
    yi.stopCut();
    const r = {
      token: n ?? e,
      at: performance.now(),
      heard: false
    };
    xr = r;
    const i = Lt.speechSource === "custom" && n ? vm(n) : null;
    if (!i) return Fa(e, t, r);
    Mu(), yi.play(i, {
      cut: true,
      volume: kt.volume * t
    }).then((o) => {
      xr === r && (o ? (r.heard = true, er.last = `Recording said "${e}"`) : Fa(e, t, r));
    });
  }
  function Mu() {
    const n = globalThis.speechSynthesis;
    return !n || !(n.speaking || n.pending) ? false : (n.cancel(), true);
  }
  function Fa(n, e, t) {
    const r = globalThis.speechSynthesis;
    if (!r) return;
    const i = () => {
      if (xr !== t) return;
      const o = uo(n);
      o.onend = () => {
      }, o.volume *= e, o.onstart = () => {
        t.heard = true, er.last = `Synthesizer said "${n}"${o.voice ? ` (${o.voice.name})` : ""}`;
      }, o.onerror = (c) => {
        c.error !== "interrupted" && c.error !== "canceled" && (er.last = `Synthesizer could not say "${n}": ${c.error}`);
      }, r.paused && r.resume(), r.speak(o);
    };
    Mu() ? setTimeout(() => i(), 30) : i();
  }
  function Cu() {
    var _a2;
    Kn.enabled = Lt.effects, Kn.volume = Lt.volume, yi.enabled = Lt.speech;
    try {
      (_a2 = globalThis.localStorage) == null ? void 0 : _a2.setItem(Pu, JSON.stringify(Lt));
    } catch {
    }
  }
  function Or(n) {
    var _a2;
    Object.assign(Lt, n), Cu(), (n.speech === false || n.speechSource) && ((_a2 = globalThis.speechSynthesis) == null ? void 0 : _a2.cancel(), yi.stopCut());
  }
  function _m() {
    Cu(), Vr();
    const n = () => {
      Kn.unlock(), yi.unlock();
    };
    return addEventListener("pointerdown", n, {
      capture: true
    }), addEventListener("keydown", n, {
      capture: true
    }), H.registerSound((e, t) => {
      Kn.play(t.replace("-", ""));
    }), () => {
      removeEventListener("pointerdown", n, {
        capture: true
      }), removeEventListener("keydown", n, {
        capture: true
      }), H.registerSound(null);
    };
  }
  function Sm(n) {
    const e = mm[n];
    e && Kn.play(e[0], {
      speed: e[1] / 100
    });
  }
  function km(n) {
    var _a2;
    const e = ll(n);
    xr.token === e && xr.heard && performance.now() - xr.at < bm || cl(e, ((_a2 = rs[n]) == null ? void 0 : _a2.label) ?? n);
  }
  const yc = 0.6, xm = 1.8;
  function Iu() {
    if (!Lt.sorry) {
      Kn.play("bop", {
        volume: 0.5,
        speed: 0.6
      });
      return;
    }
    const n = yc * (xm / yc) ** Math.random();
    Kn.play("Sorry", {
      speed: n
    });
  }
  function ul(n) {
    if (!n) return;
    if (!Lt.speech) {
      Kn.play("woosh", {
        volume: 0.4
      });
      return;
    }
    const e = n.label ?? "";
    cl(ym(n), n.submenu && e ? `${e}?` : e, n.disabled ? Lt.disabledVolume : 1);
  }
  function Tm() {
    const n = {
      token: "thanks",
      at: performance.now(),
      heard: false
    };
    xr = n, yi.stopCut(), Fa("Thank you!", 1, n);
  }
  function Em() {
    Kn.play("bop", {
      volume: 0.8,
      speed: 0.7
    });
  }
  function dl() {
    Kn.play("bop", {
      volume: 0.6
    });
  }
  function fl() {
    Kn.play("oop", {
      volume: 0.8
    });
  }
  function Am(n, e, t = 1) {
    const [r, i] = n, [o, c] = e, d = o - r, h = c - i;
    if (d === 0 && h === 0) return [];
    const f = [];
    if (t <= 1) {
      let w = r, g = i;
      const _ = Math.sign(d), S = Math.sign(h), v = Math.abs(d), T = Math.abs(h);
      let M = 0, E = 0;
      for (; M < v || E < T; ) E >= T || M < v && (M + 0.5) / v < (E + 0.5) / T ? (w += _, M++) : (g += S, E++), f.push([
        w,
        g
      ]);
      return f;
    }
    const b = Math.ceil(Math.max(Math.abs(d), Math.abs(h)) / t);
    for (let w = 1; w <= b; w++) {
      const g = w / b, _ = [
        Math.round(r + d * g),
        Math.round(i + h * g)
      ], S = f[f.length - 1];
      (!S || S[0] !== _[0] || S[1] !== _[1]) && f.push(_);
    }
    return f;
  }
  const hl = "smoke-puff", Pm = 1, Mm = "airplane", Cm = 3, Im = "x11-sprite-plane.png", Rm = 48, Lm = 48, Om = {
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
  }, Fm = [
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
  ], Nm = {
    schema_version: Pm,
    id: Mm,
    engineType: Cm,
    sheet: Im,
    frameWidth: Rm,
    frameHeight: Lm,
    defaultMeasurements: Om,
    frames: Fm
  }, Dm = 1, Um = "helicopter", Bm = 2, $m = "x11-sprite-chopper.png", Wm = 32, zm = 32, Hm = {
    hotspot: {
      kind: "attachment",
      x: 40,
      y: -8
    }
  }, Vm = [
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
  ], Ym = {
    schema_version: Dm,
    id: Um,
    engineType: Bm,
    sheet: $m,
    frameWidth: Wm,
    frameHeight: zm,
    defaultMeasurements: Hm,
    frames: Vm
  }, qm = 1, jm = "train", Xm = 1, Gm = "x11-sprite-train.png", Km = 32, Jm = 32, Zm = {
    hotspot: {
      kind: "attachment",
      x: 40,
      y: -8
    }
  }, Qm = [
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
  ], eg = {
    schema_version: qm,
    id: jm,
    engineType: Xm,
    sheet: Gm,
    frameWidth: Km,
    frameHeight: Jm,
    defaultMeasurements: Zm,
    frames: Qm
  }, tg = 1, ng = "ship", rg = 4, ig = "x11-sprite-ship.png", sg = 48, og = 48, ag = {
    hotspot: {
      kind: "attachment",
      x: 48,
      y: 0
    }
  }, lg = [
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
  ], cg = {
    schema_version: tg,
    id: ng,
    engineType: rg,
    sheet: ig,
    frameWidth: sg,
    frameHeight: og,
    defaultMeasurements: ag,
    frames: lg
  }, ug = 1, dg = "monster", fg = 5, hg = "x11-sprite-monster.png", pg = 48, mg = 48, gg = {
    hotspot: {
      kind: "attachment",
      x: 40,
      y: 16
    }
  }, vg = [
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
  ], yg = {
    schema_version: ug,
    id: dg,
    engineType: fg,
    sheet: hg,
    frameWidth: pg,
    frameHeight: mg,
    defaultMeasurements: gg,
    frames: vg
  }, wg = 1, bg = "tornado", _g = 6, Sg = "x11-sprite-tornado.png", kg = 48, xg = 48, Tg = {
    hotspot: {
      kind: "attachment",
      x: 40,
      y: 36
    }
  }, Eg = [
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
  ], Ag = {
    schema_version: wg,
    id: bg,
    engineType: _g,
    sheet: Sg,
    frameWidth: kg,
    frameHeight: xg,
    defaultMeasurements: Tg,
    frames: Eg
  }, Pg = 1, Mg = "explosion", Cg = 7, Ig = "x11-sprite-explode.png", Rg = 48, Lg = 48, Og = {
    hotspot: {
      kind: "attachment",
      x: 40,
      y: 16
    }
  }, Fg = [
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
  ], Ng = {
    schema_version: Pg,
    id: Mg,
    engineType: Cg,
    sheet: Ig,
    frameWidth: Rg,
    frameHeight: Lg,
    defaultMeasurements: Og,
    frames: Fg
  }, Dg = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAhAAAAAwCAYAAABAM0OWAAAOXElEQVR42u1d7XXjKhAd3tkmsg2kDEtlpAGnDKQynAZchlAZbiApg/cjHi3GfAgJoUGee05Odp3EBsTM3LnAAMBgMBgMBoORCMFDwGDkwzAMuus6aJpmek0pBUqN0DSnp9e7roO2bdkOGQwGw8TpdNI8CoxXgvZASqmHYXh6fRgGthEGg1El/tuaPDCJYLwSlFLO103lgXH8xAm/eDQYjBWZGGdY7FBiONoccSkNtgIxDEPVtsF2Hbd3rbU+nU5aSsljxWCkOtBXD5xSygdHwgTCP1eOGJBchKF24nD0Z5aLQGittZFHMYlgMFIczD1Y6mEYXtJ4pJST80BHwgTC7WiPHIyQMKACcTRixHM6njwwiWAwFmYor0ggTPKAZIqdh588HJlAYD+P1D97iYZJhNsHoO0ziWAwEh3M+fz9kgTCRR5eVYV5dfIAAHA+fx+yj0wi5pMIe6yO6gseOgmgD9OfA/RlK2x2CuPr6+9LOoyu6wDg3278rutAKQV93/NZfwDQGrTvpMKRHKmLNB5pGcOGUgq0pulo9VNsK4O+74VSCq7X94fTOV3XQS4SQSnAoe9DQ68dU38084fiBOJ8/qbv6Cf724Y8oOMoSR4oZwG/Wap+cDRKqUMXUjoqkW7bVthBEUDTPLZtmPhDkCtEIt7eLtC2bTYSYSoaEyvX+0c5+6gyhTbl7A+rJqxAPE7uyf7WSeku8tC2Lby9XYorD1SzgNPppE1VprQj3ws1EOkcc86c/5RIhB3E9ggKfd8LKeUqJQL3UQ3DoH19qD1gk48XrJqUAfU9EDoAbO9cJ2jvecC+79VnVw0CCuTBN9ZHlPT1r/lqKaU290BIKQ+1nupa36e2J4JS5c+7T5i9JwKPfvuqmFLbV+Fr41Hmdy1trn3cscgM6U2UZuCPEQmfM3SRB7gHDkpGTM2p2DURco4XBcOx9kA8zKc9A1jOsTE3CPqIxN7kkGKbkFT6SEQKaaC2Cdk8fXcEAmHHiBo2Ch9i7Gs5hZFioDaZoKY8UMwC7LaYioNZrU9Kqa26GasNnooDshWIvTPxNW0w3wPH2rQJF5HYmzCZ7aASbENKRCyxoXyXiq/ttZ7QoajyzCX2VY99DQpEKonwGTkV5YFqFhCqvmiSCBzbpe19eo4ElgpcCsQujtDyhUuCjusZ+dQ5ChU3fctmVHxRSIlI8UUl7HQtgdhzOXdNn+z+GAUSmfSwAhGf+D5joKg81JoFuArtpBIAqmuvVBSItZkrEpCaJN2QTVNqo0+JmIOt7HBpwA0lY3vM/bVF3Hx32uzRj7lEqMZll+oJhM/JziEPVJSHWD9qUoFSlAifs6UUICgtYaTOCV9Qo7z5FR3uVnaQU2FZokRsMY9s37bGjqnsPcE+remPa0mudFBO6Yfd5hpUkyfjNe/BSD3VQDVr2VJ5yO2QfBknxWdgr1GnOMlQxkNlPlHbA7FkrFzkgfImrZAdr7WxnOvLVpXaWSRiq0CcgyBSOykSIEX/Nv7e/50yj0rHs1QCUXLc/+QkDk3TAH59fv4AwG36+b0io1ZKwTiOJAsH9X0vmqZ5Omdtn3MH+K3zIKWEpmlAKaXX9AmrVeIEWFNYyXdGHJ/LOI6kxhzH9j6OU/vv4619dTSklN7z8JQqXX59/YXLZf84a46tayxD42wX/rKeEbkExtXPUP/X2NpaezLbdL2+A8Dj+Nq+Z4eia3oYhn/tbVtQw+BsR2yMS9ul+XlN0zh9q7r3zRecXW1GXwozl1m7rlsV88w23PsA5jOZ016llPbZ65r2/cllsMagTo7z42NwDjxlItG2rTCLtbjIw/X6PpGHXI6oRMDIQXa2IG0AoLu+h0brWSQiVExnKyertdZIdOzPM0mQ/frPz2eQ+Pj+3vyZEELknte2A2ma5sm5esmDENBJSbI8u+2HctpYaN6tsXv8rtQF2raHYRjA5X+2HG878BgBF9YGXHOeQcLepvWBd5zGDhOU3M8wJU4u7Qu2Hcc2JPwtTaqGYdBLxvvPmgFxEQfEbwW+W9DIqRKJtm0Fyj4h5WGLzN7HlHOQEqoqRN/3AqTUnScLM0lEzAFsmeW4GLwvG8fXbQXCtpdQNp/b0YUyRHveucjD9foOTQNkyYNPfZg7P4Zh0Jhhm76gRFvnKBHbZuvjkxL4e7/JvurZ0sD2O6Yn6LrnMS6phLRtC6fTaRWJwOfRNM2kVqMKYRI8+/+u111/syYeJBOIueuePgXC838NAFkyrS0Chk95ML9vmdmbbD8kIc6RESmqEEgi+r4HKaW+Xj+dJCIWVE2WvjV842y/7itl7fr7LWR21/iESIRNnE3y8PZ2ASHKEIfT6aSXBs3QHLg7Yq8PUx5p2EVc1841nz/0KREQWNJbn7j8C7aWX9sriZsC79Lga5J1s4z++/sVvr7+TraJ1y6cz9/T6ymv+X7ncnmD0+k0EcA1CgQ+i3EcRdM0WkoJSimQUj7MR58yju1A0uAgGNsuYaRumAopELHP2JtI+O62cJGHHJliQD4UPgcX2lATM/pUKTGHnJhCJKQEJ4mIBZRN1SwhHurLh4KwTaRdeyBmy+wZTWEcR6GUimbpPvJQQnVA4uBa0tkDWmttElMzO1dqXPx45syfmBqXl0A0ziW49/frNI/NgLsmsPrew/xuBjycuxlIifjt60X/Bt4L+vv7b1wAX//n62/3RPhmJMQ3uN1O8PFh/+zxd5S6TX3ItQfiHh8fSIAZJ1wbJo0Yln3eRN9QA+glF3OYnTQlmBSHLWa0rwR5QAfqIg+m011q2FqD7jr5JB8mj9mGQPmsFJG4b+x7yMJiROK+PLNp21KJ9OfnD1wubw/Z/9xnugWRNi81c81hx02pIAstWeDOdhyncRyBwkGP0HgtmW9IkkLzwNj34LSBvu+F1lrnmiOuJau2bQXu/VlDiubYbizor+mTY1/UtDE0pOiGNmqX8oNmsjhnLPB3TeVly7bGFQjLgNOk21v097zvqXXW7CsWFIQQIqQ8zMkcli4N+OTDHDIpFTlxmRIhdWxn+lzVJZ8Q8TspU5byUk9hbK3AuezNRR5wya7UfodxHIVNIpCExTLWOVnt3O92xn27dQ+b8SzCujrbdz0fHHOfDaCCqAF07kTLDLh2thtZQo2qWyVPkYSWNM12+trkShi3Dsg5xsxu767L1XohwKoDkVoyutQZc1eVPV+dh63OObvOYGPdhvP5W5/P3xoAnv699vuc38Hz7mabSqpBc8/I71VjIXbxkV0HwlWYZq9z5ZEiUdoY/+KwL+qa82XO09AX9mvOl92mHHMu5EdcS5Nzik3lmMe+mglzS8TXcGPo2udUW1Xlrf1KfAlj4fG1z88f+Pi4PWSHexxfmyNH+45qutZ9tzhC6JMPzZ8vYZ85pcTS2QOOM2YRPz+f8PFx8y5nlFi+iDlg16kkIQTo+/FUcwkD/79HhmAuY/iUB3PJrvSzX9OvOftkfIrKnFMYZrBesmwZ8h+h95NS6pgNrPGXJmlY+qxNm3X59BrmUMwvl1Yf1rZ5b7+4uBNA/DKtNRUmc1e6i5WRfbgyOVA5Dd9rTqZWE/OPVeujVOnUViRcCsTe7cU2hpQH+5puyqWr59pmrB+YYYdU0LWVKNcorqGqrRSqglK7CyNXjKipD3Ypa6gRpuRGmUC4yEOqMedYeoldZGNLiKHPqF1GDJXiDkm5FLNhLOm+11JFyjibxNkmDzU5UN89GDmJ0Jr3WmOTUsrJ/lOeTanbUUO2W2scq+1iqurJAwUFYo7BeMlDwuVYuS5yymngsQttKBtBjPzElAiK/aFyF0aMPPiUB8q3WZZSCLfKaJe0x/ZbthIXyka37n9tNwGn+qPa2lw1gdhLgXAZjG00pnxrG1lqW6ldJV2rjJh6pXoNSgRFArFEeahNxdr6Ns7FBMLiEEuDublkYauXoWe4NXmi5gtzJaI19WOy78Q6P6xARCayy7gMmRmy7qre8eHVdhvnHOWhViUCM3sqBGKt8lCTLB0ipHu2a4t5in4s9PxK2L5P/ayZQFSfzbMCsdyofI4Pg2lOo8p5pCqHg6ola0wJWLiHAJ8bdSWCkgIRUh7MIJRy5JoyifDZP4W5sYWPMFWXvdbuXfOm9jjGBKKwYdjZobn7fG8nYi5bbGFUFCZaTeuQc3bM26QhpHZRCxRUFIiQ8hDKaOeQCcrLGUfa0JcawPGZl7T7oxEICoryaxGI3/qR2qVA7PUQkETEjkoe0YlQNuS5xCFV8aIU3CgoEDHlYY79zCES1G2htuOoeey+rM+15xpHRMZiBcImEPvufoaXyURqWofMmSFSVCL2ViBSlYejkNPQHHsVArGH4khlHxijHP7b6o3x9jUKEAIElUupSsGqhkiyEpkQQuB9J+KOpdXq7ndnwPX6/lD/vus62JNE+K7zLkEect9t0bYtPiYxGRbRufVKsKtb7lV9UJjY4SJExoEIxF6O04f7PeoPRnbkpYxaIO5+J8d79X0v3t4u0LYtGRKxB5H2lEbPeiV3LUHCnlsULqfbOnGornQxg+EgEEWqn6UiVvWxdvA6JJ09EXvsgVi75+GIiJWnPoICcfS9XYwXUyButw+SHR7HURw5C3m4TOhF1WVUIjAj2zP7vFzein6e2Ufse07loUaIJ3X9WGjbVtR4WRWDEWTFFDZQhtrHT+n4SoRxZLd4MS37s7dWAVBdA4CpsNArKw8MBmNzcr6N48Tsx876mCUzSpMIzMZRnSm1Rox2YKogW342kiO8dhgAXlp5YDAYlakOrkIz9nlszv4ZpYHFkUofbyu532avPjIYDEZ28uC6rOoVijkxGBzUGQzG0ZFtE6WvzsLRj00xGCHgkgUfrWMwGEfDn1xvhOuu9q53pUZoGvX0+sNpAQbjBUgEg8FgMBgMBoPBYLw0/gcTjWyen08+0AAAAABJRU5ErkJggg==", Ug = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAQAAAAAgCAYAAAD9qabkAAAHjklEQVR42u1d7XXzKgwWPVkiXcb2GO8C6RiYMZIF7hg4y6Rj6P5IlCgEgzBg0zack1O3tUGgr0cSJgoWNARA398VgIJ3+7MNEVCptwz8TuYCIH1y7nm339u01m++/7C2kyq/xLvze6TP5BqlNxJ5t7/ojCU6WH2wms/+dSSC2D7t1lrUWiP9/Ak0/wYUnqsfvH2U8Pwha1RSCYke+oTGpc8aRoAveinjoxSonwSpjTFqHHWzhqo1/ubIfkznUmT/I0f5tdYYE9JSSrjUGNUyAlwQ+KK7DMgRFmOMatmrDsOg+r5vHqVM0/SSn4it6xr8bVb2JQ/drCoCAEo81dahRGkkssYz5LlC6zvnndb0UETnWsYqZb4UnlCoElvPNfnbrOzHHrgtIHZddzcCt+viE9lacbcyZK7QcuWSKvlahiAXYtfM/fA8hdTzt5LzWkP2P1LgBi0iwb7z+T8AuIiEYQkcKV1JyA0H1sqJ8DWcpgmstff6ujQPwuPBmt4JAbAfhqqJ19zcT9/3MAyD0loH9ym0lPNaS/Z3KZ1M0/T0e9f9g/P5HLxnDe8zDIO60vNAIefzWdUQwlKMCPU1DINyDam1FvthgJxYsAT9XIioP86DuXu2in+n23peNykZ1QJ/c5tPzl0eVIEdWmvsug6pWWuRx1hd12EsXi0Jf2gsRHwKR2IhyRIksnVshwBorUVE3AyixuLsliA1yaakjxb4K33elXOeg1uS29ilEnazOAgAMI4jPIcEZ9X3/SqJIK01TtMEpBBXJHIBgM9VEUho0Ql6lkIfFuA+Z6WUcukwxkRDgqXeKfbcOI5gjCk2pvQZ37x5qJrrkamKMNdia14X9TzknfQhJAeitYghAPK45HXJ60usUCkE4NKBiDQ+AlyKIgDJve5YsYRoSt/uPXfPdmuHwwUlxqgmApIgk9Jr7s73cLjck30+emLJw9I8roV8Hgjgcvf+HIVn66BE8a67vp5DAFqQ2gbApcE1RAwaifpGhPviudcSmrkBcg1SbJ/EUnhK684NgWT9ayjj4XC508GNUc64KeEfd0Bzyh/qMybvvo/r9EobgdhzZASIlq7rxHro9p0cAnRdhwT9XbgLlUtOBG84DRye8U0pPjjqhUUKFADd+4BPoccPhwsej/sXCOxAwyR4npqMpbnS9TRNMI4jGmNUqfEkUHS/PwLAdfzjsYfTqX6CjMsBrUPpDUm3MfjvXjkjRfv+/oLT6VPFkBIleXP576OF66FUDlQK46lDsrBECP0MDZrK+ND97vjuwhhjVCgrOte3r4TZDwNM1opoJiMwjiMMw+DGaC/xYmxN5v5/OFxwvz8+Md+97vs+GJ9K+CHdDcqV0M1NpPYZ+z/FuqG5f319e5XR17fvb8/Kf+WhtfaJv6FGcsf75rmEmFLGSvHXqgaizyDExnD7/kixPNSpj8kPz2mqvolHMNOdNDdGWutFJRHezzAMivrg1y00Em4f4+majGDNxKcPZpJg1niPwVqLxhjFDY7PEMQ8ce1GoYh77dK7pNF+hpAB5HoSaztotM3BxeNx7xX8aZrgfD5HYU/IutLizSk7/Z088NzzD/rmvX8u/OXQv+97cEMiX6WgJPwPJcFC/8sJA0j4aa25R3ZDgZwwiCHZOw9preeaD3UgwIsjkhjG2BoRfUoppbVGmj/Rd70+ini6W8qkr69vOB6vg35/f8Ejjl4GJXNiIanySwQsxQNzhrqwlMeMJVGRE2ah61GoHNd1XVUDTeVg3/g1y8G+3A7RQGOXyIHQOs+FemR8JEYWEZDelBxHAwAa6XrpCUpcDqZpQu4QaE2kebDF2UiqBNTIhPqedSsPa5TAErKyIg+YQoe0IsNLQVCoFJoyNmWiqcX4sbQk5yuB8bZkXKk81OJx7rNuKdTdpBfrc5cDRUpkkaXjIyLy+PxmB5PgXg0kwiApOl4JS20ECnkAbvmvFn/9zVDrt08AuIAxn0+b0ZZ4/piM8+Sdj8fSZFupEDiEBE6nT0VVGNKXe9Iwh55QTX4OAZR+k8ln0WpY1NpzSe1T+GYmOHsgggigBPqYq7/TnoS6COAxv5Sk45K9AFvLTJbc3pBAEVrm3vbiSln6jTDajJM7iZ98nkDq24MEx3N3QkpCAM/r4Cg9w2Dp2L75SRxDzphbO4xc2ecbx3Id6Yui13oNlASIE7z1QQ1bGJKtvFPoHuLHc0x+eTIAISFbUxlLzXlLfpWQfb5dmCP3jyXE8PeuJ2tB8m56quenOjYvvUiPYXKPcypF1xbnCdQ6VzFn3Ne8xid03T8AAHjN06SP3+Kc18h5SWhLORSUaEG8liN5xSY7N8XheS3P71qrLZBIDWv8m9AHzz2UgOIteOSWjgRLkXtJ2FZMX30QvVTMz8cIGYAt2xbHk2+RB5EagVrnQm6V+/mNx88XPbPR9dS1lLRF5d8SifwV9NGSR27hWPDSektt8VZgvqOpZmtpD34oPltzLOmRW3RfLn2t7AeJzbnkUWRb8bd2o6Pms7/D8f09cG2jj1Zq27W/k+H9fZR5bfdegp/dWkQftTzxb/TIDcjP8oTC+6ug3+jjraA/u/0P+rggDXgUNLkAAAAASUVORK5CYII=", Bg = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAKAAAAAgCAYAAACVf3P1AAACr0lEQVR42u1bUXKEIAxNOnsv4GTRkwEnoz8bG6nbKqgLbN5Mp2tbnUieL3nBAigUCoVCoXgDsOZk732Sx8451CVV3ALvfUopJQBIAJCMMctnXR3FLeRjAubIlVGheIVH6YkhBCajKOgIkNJwD1v+s5ZbDY7XOVfdYjWdFP4yxgyrgHmb0fr9ycok4255jb9q1G+apqHbDGstWGvBGLNSeWsttEZCjhfwt+gRUbMkfNReYGQSokhm4tbi+Z1J2EI5Xsgn4usFX0q+PxP7S/UlWlDCFfk2ckNEY5oQeaNbybnSBJTiiFqFEMBaC0QE1loIIWze6zuVsHfyVZsQY8yVJmRzxFODow25MSZ57xMRLfeaN/rvMiav4uBYiWj5PGwJvqoMczKXJxgrxUWcfyQhMUacpglYZVgBt1TnznL8n/JJFY8x4rAEvJp88zyf01g/z1+52YMkZPJxCX5XT/gX+TgmbhlaJ1+zCggAP+Q7ETHG0vOaUMKRlK8bF4yIi/LwXK7kGCvLeIwRpRG5Wwn3Kh/H2oufaHYO6L0H5xwQ0SrhkmBHjrmfrHHs8zwjAKTcFV/tjvcqn4ixG2DpguSLnZeA0oXna18x2jmrNBFRyokuS/RZa7FH+eTveiNfcQmW5DhbAZ1zKBPGSZbJ/i+2rb8/sy+a5xll8l/2hPXbdpvbayMoX7UC3DAHbB5754RQ9kLA5hy0tzlfty64B+xxx1vlc0/Z5W1Aub49u917XDDix5JQki/GCIhY7bx5Fppfq6c53yUElE/188XHZ9H4zBehpRKGEFYvMcQYiwbg+TrLfd1RyFftglfkg9XuxUf+c5J0x7Vkyftoec2RDEcxAXlBeMditXX2oQRkY5KrY80IRhJwRKeLNU/7qxEFKBR3uWAln0KhUCgUCoVCoTiCb0mdhBMUJkvTAAAAAElFTkSuQmCC", $g = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAYAAAAAwCAYAAAAYeq1+AAANKElEQVR42u1d25Xbug6FvPKbAq4bSAPzL00Bp4BpYBpIAbIKSAPTQAo4Bcj6nwbSgG8BKQDnw6YMQSBFUnx5TKzlNY7lyHxsABsgSAFUqVKlSpUqVapUqVKlSpUqVapUqVKlyrPKBesY1PGrsl/w9qpSpRo+q++UYjyrEa9jsdP4f/bv+Nm/P6sTcOh3CMNRpUqVSn7t5BC7823bzv+g759h4tu2xc/+HT77d7ADwbHZNvq671T29Tjt3duXlGNRCcdO8kv1v7ixjOYA8NbZX90P+Hn+A+r9E0QBs+G/9TeA8imj/+jKuKf91PGlGIe9vzG3F9evvU48Jgng/fb5rUfFqdTuMH0xO4J84/Ut1o0pavYbwtJBc2xUtEP7+vP8Z2ffufKZlPGC5UcHodqXop+7fwOV4nN5GT6QqcgXm6NHjVKldlPy5d8vZQsUHm4YuJlKft90uhwlAlDsX0r5fI000ColMzN+Fe1Qx0c/i9eWZ00NlRe9mPC/TwdqOibNfErX/PSLZT/mz+TUcHpdjuIAGmIAqfEjjBgfGzCLCULK8iTGP01T4hC9dEMRMgceq6/+qZBmI/K114EQ6ZhUqY+SMedq0MONs6T7FBdLJ6BLc16ipYyCOwBkwKadfexU0BoU4zjiOI5Gzx+e/dsY/EdIBYVaD4jVV7/7YlByk2oeTamPkG3N5SS22ha3XSZb8Ld7g3EcYRxHtMd4ONJ3yGsIHiWkVe28t7fvewQAOJ/P8Ld703p5xQAwGcBTsOPgSskXSquUrY+W81UKMdnSiTjtQhYFcAL8t3uD8/kMyo4om+I3P359+FaQEShEAUxs6PqXGv+u625/3+D7+ffif70MHzQtkIHN6RaXUi0yWf3OIoX28/wHpmlClk3xvXdWkYjBLAQbgcYxuj62bYvTNK0WtvWL2jnmRxqrFBHjWm46j8oW0HFTxl/ZDwCA0+kEAIDDMDR2RI/rsu69sY3hU0DNPUWi/d7r62tTrhLr26WM/+l0UhNGnEA3OwFq/DGpAyjVUIrtQKlKhhrPK05y9tFNqSj+27adMaLXgbLxDnddRgBYkRxGdjLotI7UlIF7igeAa85fMv4rfqB1AsGdVNiJ8FOA4tkcMiew+kLXdaAU5GXN7gqNdNwZQ0BjYzT+VEFSKUNohVfVPgobbkpejk70fY8SydE7gSom+6GIMWX+1E6ez2e+eNw46pb1d6JFAH3fwzAM0LatpwKkZj7awZtL+qZpAuwBmuHuBNTkqcnkq/5u7D+X0mf53dW+CV1oXAZW/BifhP9hGAokBjIGaF56ywmkdQCp05n+7UQ4ioOiw4ayMcrmhMGKPE6HsBMigpzmt1bvpf+bTuxyg2wiFv3jxp9GB1fjf/Fsj9OYbC3KbVyX1griCx9Tg/EHfdsfqzae6QXmNk4G/CNc89ELZqrmhq9vvDitaYRo83JdLqw++Nk8nU43AA0KGYRpmiScL/Qj3J4R2b41YSbkfnMTAxqGYWEg07I673THPJDKM9N+hWH+Vh4bpRBShYsKKOq9GvOt6xkjssVO2Q3jb8mG8q8FbOFfYHclslfkY071lkcCzPg7pLX2zZdUNUPxQvVStd90ves6eH19tbCRLu2+f5djg2OEpn6ordlvq/XtDRABaBdLxYnhXi4dk3OvBOj7fj7Mbsv4r5k/7Dy/536WDD1UjufNFWCmaZrfn7tp5Zh012lEdlvoQ0hYlvkyfMC/8L9FOZwuWthmQzFTAW740eHfnrXljWyo8Ue25KWMP2f+6GwrnEjY/GrbFtWiNM0mKAfL8W57XZErqmtt2xId8Nmpu8i3GyOBrutmjDfDfdz7vrcoEfXLLEStAtKlT1SnZMYZisWFYxfUM9szf5/fX7N+aaFUhd+qDRTYCjy0rVvXKbMDWFd63EozY2AGKU54OwAATjBwJpSZNZtzzxL+KU7CMrtoOrKKeqlDo07ab7HSLQqR1ol4O6iD5VhX65Gm6yb8E0fXhBhn20hAs0YQFC/fchjaK6iGyCzOK9RECigODBr+UuavwLVk/j798KvI6fteHE8a3pqu6xbplfH/1f0AuJ9rhKFSF7R4XAGet0kxIWU0EQBOfY/5KmiOzvNLjSTrT+YFf3nRlxIG7nyFCpXVXO6Fheuhijy6om3mxl+6Hl+W43yLBGYnoNrIsa8pHsCQDjdJCoiyO8aAEoW89safpnwocLquE5m/bPyTtNeYcuAMf+u6TiRFtH++gVl4SEzTVWqc27adjSb2iwF2WNROLybDwhl12nTo5qLp3EYaKVoYf4ecuF4HTYcquo61+nzrehqnq8c+tTM0HaRLXxF7uhsnh9Adk7yyZGTW+dxQSuuvPKZqHxpymnP+sRXYrAht284vPu6666a9GjpnEEps86LUIPGFPMhSTWOeY4obbmhkw5PyoT+Lti+ID2fL0gKlGfthyI0t1hR2OeE0jbl0PU0EsMq/Z6gOgtD5R7cqoO0qiGx1vZmqfcxtslkDCCVSDpSH32Q9IGgljkuFhMZpF4Ejmyq4wvYBIF/wlbDvz/yd52EzBZQS/0pi7nHIVx2UYSOYUA1RQriOapBtqn220z5Bjc9KIf52b1K52m5R5aUbi8COc2Y/FlJeVEpV5V8Y3i4DLRP/8nEcnPjwBV/K/OOkPPVkTLcIfDqdAh+zLuN/m/CE0YMt7EtOgJS25rChcgiMQslW3/d4q6qZ/4LTKYLxZBzHuX2k5Gtud9u2i8/VC9NtSkLTi47nnvcOr6hpONT8LscR9su5kMvk0qfi0LLdy/LCPO2lbaLjKenDNvbD9gMtsJgY+4HmR3+PLezT+VBz1Pc9ro+SzhlPahrPJ86+rjWqUswDSEEvGX/aB0yvuFjAKxrwTRii484VgRouN0zFI0Jb+Dc7gHRtpU7JxtjYG//0jiDmS9/fODpvg31u/Mn3nOWwD0j6QWA7fhfX7DbFKImWx0W1+4+uuvtV+8Ro44WXezWZrH4TJk1hf9yETYUEXxhmrDYhidiugpNy1aHTFy5t1TlKXc7fLuUZR3ebzNjXp7l8+rZtN12qg6jt8q3MO+wDvX4QTEael1jmkn/g//D9/HvlBOyrfWIYGf1uw+YGyJSv1IZTUgRqUKVdk1ROp5Ng4FKdcirjX9oHQBx7Ikd1vTc9znzL+NtjP/743jF5gcfFvt0eEpvqIJvTWS3HNXwIs38nZNwKjlt4u1pYpTtrpRxMk7zSJGUlS6rTFd3uv1UhoZPbuS5NuvOB9Ph32wkfV8ZxRF31jHu1Tyln8Jf/cKAQtpRjnxt/tXdimibrsdiZAtILPzxK6oQdOwzPiqZpWlUWqEhAMxEaBYgNumPg5zWYPjs2JfbJtlaaMtrlPB6zRDEU/9v7AGKvIc33R55GUONmx/y3TphMbYR10XLJj0W9WC8oc+xzgsOZ/6/uh3Nq8RBLiTmL9t94kQ5U38+/V+22r3WOm1LYf49jIY/sc1fUrbwoNWTsNNFEhuCCtviX9SCJ08XP/n2V7lTHmdvl/I/ZNzvajVueR0CGTAOZnMA0TbvSPgEcgJ9cz6SBRUool9Ct5oYQzDLnf2zSgVtSPpdFuJIYkb2i+uRFlwtjx2zrGcrQ0ocIJZ6XeUMhX/Nyz/lfEoxnDOJ08ajcK0NXTJFAZgfgPkCMAWXKF0IzTdPKCdB/bzP/nApgCr23WPUj5EplXJkiAd2iWKhzi1zbzJm++YFIUedltZtcl+5cM/9HxM+x2aczKfrqnqLiTkAisMvdytb3DYy2YM9E5QMWZTLQjfXTtuR6+HUVadekbhezUhaXhbGQ+M/9TOy2bVF3ro7aUauODNfj/ythb6sv5fdVtzgMHgU1wbf0+ylAzInI8eDz6hRi94srwTiOWuP/q/uR7Hm1tF3KKbljPyz7Nx2nTI/5iHy8wxfBYok659+mJqMCZEoBhWLzlZHnBjd3AtLBeXJ4HK+t9AHguvYkfHg6WoyJxvg/C75z9zNlRmH9Gwf3G9jL9/Nv7asM8Sl9zL0I9lgPQQ83R+u+87woNWg8Rxrq+Fz7tuafT95nOibV+LvM2SXi7vJQ5dd2D6jnnxziA/yrGbxctc4556Dcsdc5Ac1xwvgIfQrF/nUPVpGNf8rnEXwFJ1FqeambBC8DDZ9DjMWqSmXS1eDbj9H1r+QEXJ4oFRb/Fy3rtik9Di3cEeqZf8XZM0b0UfYB4Abgb59nrcvWPaUn/2RVRXQPmy9IDw0DuJaGckeQqm24jjxmYxwf+7K+vQwfi8VeuJ2rUzYZerbo4pL01F1LIHovUiCAvBDmtwiWMy9ZF3wfTTSlck3aJqzxn3ABmHIxgfFXqQLwzZ1tuTmXl+EDwVsRqeEN+cxg13tV4/9oktvQIQO5qRQz7jDk8X5VHoNkHuJ1ZoE7/spoeKsxr5LOAakUVK70T5VHkTx26aA34D75KF4ieSniMX0BnVmVKk5+gJ55lfv8qypVCjOe1bhWeQrJ8PjHKlWqVKlSpUoVjfwHayNAk4W2lYEAAAAASUVORK5CYII=", Wg = "" + new URL("../assets/x11-sprite-monster.CQ0rjkuc.png", import.meta.url).href, zg = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAJAAAAAwCAYAAAD+WvNWAAAE20lEQVR42u1c7ZKrIAwNTt9LeDL1ydQn4/4xTjY3+NEaSHbLTGcr1e054eQDpAJ827dpt77v8zAMeRiGvHVl7Me/+JKuxfNbtHme7353pnwOOP24RtP273x2di49puN4F9+LGzulFKQTY4wwjiP0fZ9jjBBjzOM47p+v6xo2Q+a+73/0UxHhMen/0bb/81gr8MkAEAjfHTPyQBwoIo4LsW/9QUtA+L3DMORlWbhNRUHEGGGaph/n0GvWdQ10HD6xfSh57bIsME3T/vkwDDnGCMuyQIxxHxwEhX0AAEgUz6ef4/GZwTQi0TiOovE3g8MwDLAsC6zrCn3f/zcQxOgAAHyAdntKgrsbdej19HvGcQR0XG7zcRz3MaHnvSvajwREjylgBIpCQkFQYdGIRY+PxIOD9rSA0JjU+PSYi17iciZ6DSfA6Ij4ERPFjFyobT8UDtyNpl0hvENKKSBwFAASWJZlFxIVCBobX1IaRKCcpIZ45nn+LxJw3Gh0jvmKaDaDn/Z9knolwXDHpoJHQUl25320H3HfrYPCUfri3suB88h0pV2IRI+nMOTEIww1PMd0lHKPvPwp/LQepSkUswOPPKX3d6L/Ozw6SfkkUoQrnlBSOY8667rCNE37e8n478wEztJwSilIKZdHHu69JVFJTvX0jAzTF7UHFQ+3+VHUKYmHjEFAwWCB/VENhJGHe4DkhVIdwQfrJLyrzWBoHUELYCyWpRRAa42zwp/UbaqpuFTPHY3HEX4+DmwG+vksrLSGgCGUguTGx4E5CPEShqwppNIMR5osUFGd1UIFLirrQBQzFQsvpGndWgP72UW5VCfxviOwFyJRFfGU1oKucrHAA/GmlC5j18TdPRGhjmogPiU21MKdVWorPLCsuCMeTdzhU08orZuUZgSGItBtLi1SmHXM4UkiV0KoVHi2FpBXHhYwv7RJ8vUIjEhIZPubLYjoKgeh0MVBMcFDwivYvG0Ke6ewJjcDSySCpShknYMFvF3NAcIIhOsOfPUTGm77uDtZELD/SbyPCSilFPjWCX6/hd+ZtzYQpa0sZ8sUrSKoBbxqWyeuTjFrr07/Nuyt8Xa1PYOT7PvedDqQagqK3VIN1wJv15JsjLF4Y9V6XWEB99WFUE28oSbBs/029O6w1TUhi7hb4u1aejElZEU8vw23Nt5qAiqtT1hv3nDXxqsqIFpMH214slZEe8PdEm+zCFTIyeY92gvukohcFdFSkcc3OwlL7GZqCY+4b2D2UQMhoZIns7BqTjyecEuY6funxVNFQJifjzZ5W0wFXnFTzDXwvloS9DQb84ab71XXSrWvlgStbSr7ALvZwl8bq7qAeF4WPDd4EIx17K3s3Gwl+uli7ou9Ddauhld4bEfYrS18XsCqNg5VaiC6pcCL9/LfXVnG3xJrp+0VdBeip20bnvGznaDZpYCk2YDH2ZYn/C3wdjVIeRSPNDBeNtLXxKsiIJqP6eNdvDXEbp0D2rsF3k7bC7w26RcmViNQ6Rcx2jMwtVlYSimwp4q6TF/eZo8t8KqmMDJzcScebxzmecbHL1d9iohqET1Nk9vCmXFwlXJrYlZdSHzyR/wtBoSuBXngQZ8dtKWzrPW4vSoC+rb24gfy1H13KcxzI14M2l6sVb+5H4Avhy+Hv+0FXx6n7R/TxFVLNfJEQgAAAABJRU5ErkJggg==", Hg = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAASAAAAAwCAYAAACxIqevAAAIBklEQVR42u1dWXbsKgzEd33Zx10GyTKyj7c/7kfifhhrBAnobukcn87goexGRUkInFJYWFhYWFhYWFhYWJiJlZRKSanEkwgLexKHFe+bUzm3+vfAPw9//dn+LLUjmn2Ye8NGGubx1df+Sk7lPPY8d/v76DVQx8w/56wxeD43y2uUlMox0ednPKOwlY5dUimlv9ccPV7TO156/VRtgl6zJoBLj8uEOL2K4oIv0dfT4P/OH1MUTo+SsTpf2BuSUC/xeJBPt7MLyaIlsBGiofBo9tHi5/4GkZ8H+fTgDwtDcwmi3qzY9o4m+IUkVPIvcTaKCFVahvg59SJx/IcyrBQRid8wiT1LfYV6evG8ySgJzVI9avwCEjr3o8jHijyp43ucGToGusa5X0tWns/f0tr7DAJ6M8IiHbjYhyweSojdJ+8VMtROZ600RsKxnZRSENGbhGJonqHsM9xLqjhEBZVC39/OivWmCgjls0vopMUfNqORTUzc1oli6TXPHEnbSFaQTzd+IBSzUG7aY0fwW4Zp4fRhtwY5m+TE+Z1TIZQqJyR03np/aOvFL8lPtaNZZvgzvPV0Mhr8EgLBckKP+y2pnEnq7/xRtKOF2/lPhGA2pOBJQK1SuVXLFpkjtQ5M1c7cHBdzsqIb5SE3IX5pY4bw30aWCl+xiw2H7xIacfkgMHR9R8d/NpaWOATmiNOGqvM9LMFwQ0TGqobB8Ex0nZqESl/tTPszVNSoLU1owyfu3rT1R+RzSfrRLquk9Cj+MEuFk2W9/40EZuaFIBIqBDml/z/b43vCk9GGitW3oESa4BqZ27mM7oEtQBSGWL25HFUie5Gy2ZqMsPzBDhW3ovAKIRcoBFt5bxwRPX5u8yAJDuUsGhVGFD2KU/sMrPBjUz56jC1cNCbLFcSwFRlx5PNMRIQpHOoep4+QIUnjG0kieSTvBkTN8r5gYJ7dlBCXmOOF4afajYWNVl6Lw6vy5OEV1JAwlbDN/CMBibSJTY6IZmLnlBCoioQVxFzuaTSHJcmhYfVAZJFiwkeu2NCQycO0BN5LkJb4tSHYSrXifm1WIeS9wrHbyBBDQFxINjUHlK6kghbtlXs4Rqo9QcJ6tNFxlcyaMI4kuQTnmTQq6Ny/ViJQoppSKuf/6s/e0bOVs9bb+3iavM+uOSGUSPKdVERqaeH8Ku75SsJiqv7H8juT1jFRf2dJtxphu5C143fUzt/qIo8CEN4k/M8dgj0hAXHhI7sBimJ1zgpqrC3mS16IqCmyTlBrcg8WyWCwhsrgfi7kIMQPqQdONZ2bNf5ZhhZZeuDXJGh3HBXrJqHiN5zNKoKC/50Lf6XFjEvwG4QZVslZiii0+FtVo/0/2F6T30JyI/gt8mGuCmiVYnBRc3mN8rn0KlzolZERs4zX2HgT/e2ZaxOqaSxP1XufKCEl//COUlkRhj0ZAVGJ2ZFtShI6X5PkoMzVhpNONUHUwutStSNdXsRL1VELx0uGysmixJJKN4mmOQvLafFr7bB0atEFjzkLeku+lOMrHSfu4/j5+fxUPcTjd0H03+Nd1c8ngwW4p8sOn81new+Di7pDjnEuhA7hh87fLjSPfXf1c7HCD91Djb9uv6dz/v3679A6NXVMfQ/g8/nFxy0w77UIPYd/qaLgRmG2UUBM4eFtS8xIkrMaassDWCVKfR/Zr6qby/tAy6pqVAwafjmrUO7c0tfraEMnMARLa3J3Zuf3wC8NvXZLQEsxk0PYE+aHUQR0wZIAAsowCVEVvqMNFzs3hl+LAyxUnISfIqfv/EF+948h+5TcVlH0yHN5YvUjorz3nDCyijvLcz4ezoydi8VHzAeDCMgVN5B4pvBrek2uhKCnV8aKEVlsBR89kswJkxCHp+NHjdFOpKko5JuFDXQ8hgRb5YPNx+J6dE3PKjmXFL8k3OTISRUiMktc3Gajj6otRiV5Lba/mrRiaQ+kd4OmZ1Bx/oovGs3rYAuMZfjeoHyQVz5Fi1+lgpT3JVFAOzjxqhKPFcrpz7sSEDaK0pKSVo6b48RGd+rRttz0Lp/N/5U90HGkw2o074b/83c7KkLJd/IEz5V+RqBuRJTgZ+NWxY0UA0Lzx3qfP7Qved40fzoQ10ZC7UgbUubXAN5hNrF0EmkbdpFLlU6siIaeqQh/ZvAn2eTWXgXErfQoydFA+7UTXaFjdkv6osWYQTavn6eCnBZyTIiAsIYyS+5TKzGy+DO91rMFAY3mMTTXl76kcFenluIPe5GkmKR+iiIbbkH2GQoIWrcZ3AfBT63DTFVMQ2s5e6kAyXeibYce+Gf6RhDTiygfqiGPvo7Zew4Y9yYMboIlN19MSkCjyq13lULJcSteMb0qjxT2RgQkfqle8ZldfXkVT9G/Dueh/hSz3C+jggPv0moX9Jc6OYSfIyYP/N3fWxBRmAUxaF8ouEL9iELP1B/CWKmHZ8QfqYywtyE7LnwZ6Y3FdUIOC9tLr00t1TGCf0V9UiiisCAggjyoXNFuzjeCfwfy8bY/4XZhXnL8LPY8P61kOrTEhGUIwBUaShQbRRwa/D3LaayaxhFzysKGYnSvBmShgERvXbVWcAmvMWrDL2iW+yj+Wepn5G0dEboFkbwkfpXjepYRpOb980n2eh/p8L12lcWwsLBO9TJKPtjL+zzxX4bUhTkZbOi+HV5f0aFo8Ie6CQuVJiAIa8eoc0AQaVgrq1mOPYM0gpjCwhY61G4OuDshxChYWJiheSwCHxYWFhbmYP8A30eM9u9EhssAAAAASUVORK5CYII=", Vg = {
    "x11-sprite-plane.png": Dg,
    "x11-sprite-chopper.png": Ug,
    "x11-sprite-train.png": Bg,
    "x11-sprite-ship.png": $g,
    "x11-sprite-monster.png": Wg,
    "x11-sprite-tornado.png": zg,
    "x11-sprite-explode.png": Hg
  }, Ru = [
    Nm,
    Ym,
    eg,
    cg,
    yg,
    Ag,
    Ng
  ];
  function Yg(n) {
    const e = n.sheet ? Vg[n.sheet] ?? n.sheet : "";
    return {
      ...n,
      sheetUrl: e
    };
  }
  const qg = Ru.map(Yg), jg = Object.fromEntries(Ru.filter((n) => n.engineType != null).map((n) => [
    n.engineType,
    n.id
  ]));
  function Lu(n, e) {
    return n !== "classic" ? null : qg.find((t) => t.id === e) ?? null;
  }
  function Xg(n, e) {
    const t = jg[e];
    return t ? Lu(n, t) : null;
  }
  function Gg() {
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
  function Kg(n) {
    return n.zoom * n.tileWidth;
  }
  function Jg(n) {
    return n.zoom * n.tileHeight;
  }
  function Zg(n, e) {
    return n.frames.find((t) => t.index === e) ?? n.frames[0];
  }
  function Jo(n, e) {
    const t = Zg(n, e);
    return {
      ...n.defaultMeasurements,
      ...t == null ? void 0 : t.measurements
    };
  }
  function fo(n, e) {
    return e === hl ? Gg() : Lu(n, e);
  }
  function Qg(n, e) {
    var _a2, _b2;
    const t = fo(e.packId, e.manifestId);
    if (!t) return null;
    const r = Kg(n), i = Jg(n), o = e.xHot ?? ((_a2 = Jo(t, e.frame).hotspot) == null ? void 0 : _a2.x) ?? 0, c = e.yHot ?? ((_b2 = Jo(t, e.frame).hotspot) == null ? void 0 : _b2.y) ?? 0, d = e.scale ?? 1, h = t.frameWidth * r * d, f = t.frameHeight * i * d, [b, w] = n.worldPixelToScreen([
      e.worldX,
      e.worldY
    ]), g = {
      x: b - o * r * d,
      y: w - c * i * d,
      w: h,
      h: f
    }, _ = Jo(t, e.frame), S = Object.entries(_).map(([v, T]) => ({
      id: v,
      x: g.x + T.x * r * d,
      y: g.y + T.y * i * d
    }));
    return {
      bounds: g,
      attachments: S
    };
  }
  function ev(n, e) {
    const t = /^#([0-9a-f]{6})$/i.exec(n ?? "#ffffff"), r = t ? parseInt(t[1], 16) : 16777215;
    return [
      (r >> 16 & 255) / 255,
      (r >> 8 & 255) / 255,
      (r & 255) / 255,
      e
    ];
  }
  function tv(n, e) {
    var _a2, _b2;
    const t = e.devicePixelsPerTile() / e.tileWidth, r = [];
    for (const i of n) {
      const o = fo(i.packId, i.manifestId);
      if (!o) continue;
      const c = o.frames.find((M) => M.index === i.frame) ?? o.frames[0], d = {
        ...o.defaultMeasurements,
        ...c == null ? void 0 : c.measurements
      }, h = i.xHot ?? ((_a2 = d.hotspot) == null ? void 0 : _a2.x) ?? 0, f = i.yHot ?? ((_b2 = d.hotspot) == null ? void 0 : _b2.y) ?? 0, b = t * (i.scale ?? 1), [w, g] = e.worldPixelToDevice(i.worldX, i.worldY), _ = w - h * b, S = g - f * b, v = o.frameWidth * b, T = o.frameHeight * b;
      if (i.manifestId === hl) {
        r.push({
          x: Math.round(_ + v / 4),
          y: Math.round(S + T / 4),
          w: Math.round(v / 2),
          h: Math.round(T / 2),
          color: ev(i.tint, i.opacity ?? 0.7)
        });
        continue;
      }
      !o.sheetUrl || !c || r.push({
        sheetUrl: o.sheetUrl,
        x: Math.round(_),
        y: Math.round(S),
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
  const nv = (n) => n.flag === true || n.type === "boolean";
  function rv(n, e = []) {
    const t = (r) => {
      const i = r.oneOf ? r.oneOf.join("|") : r.name.toUpperCase(), o = nv(r) ? r.type === "boolean" ? `--${r.name}` : `--${r.name} ${i}` : i;
      return r.optional ? `[${o}]` : o;
    };
    return [
      n,
      ...e.map(t)
    ].join(" ");
  }
  function iv(n) {
    const e = n.startsWith("$") ? /^\$[0-9a-f]+$/i.test(n) ? parseInt(n.slice(1), 16) : NaN : n.trim() === "" ? NaN : Number(n);
    if (!Number.isFinite(e)) throw new Error(`${n} is not a number`);
    return e;
  }
  function sv(n, e, t = {}) {
    const r = {};
    for (const i of Object.keys(t)) if (!e.some((o) => o.name === i)) throw new Error(`${n} has no ${i}`);
    for (const i of e) {
      const o = t[i.name];
      if (o == null) {
        if (!i.optional) throw new Error(`${i.name} is missing: ${rv(n, e)}`);
        continue;
      }
      if (i.type === "boolean") {
        if (typeof o != "boolean") throw new Error(`${i.name} is true or false`);
        r[i.name] = o;
      } else if (i.type === "number" || i.type === "integer") {
        const c = typeof o == "number" ? o : iv(String(o));
        if (i.type === "integer" && !Number.isInteger(c)) throw new Error(`${i.name} is a whole number`);
        r[i.name] = c;
      } else r[i.name] = String(o);
      if (i.oneOf && !i.oneOf.includes(String(o))) throw new Error(`${i.name} is one of ${i.oneOf.join(", ")}`);
    }
    return r;
  }
  function Zo(n, e) {
    return `commands.${n}.${e}`;
  }
  class ov {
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
      const t = av(e);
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
        i = sv(e, r.args, t.args ?? {});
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
      const r = this.shortcuts.get(Na(e));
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
        id: lv(e),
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
      for (const r of t) this.shortcuts.set(Na(r), e.id);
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
  function Na(n) {
    return n === " " ? "space" : n === "+" ? "plus" : n.split("+").map((e) => e.trim()).filter(Boolean).map((e) => {
      const t = e.toLowerCase();
      return t === "cmd" || t === "command" ? "meta" : t === "ctrl" ? "control" : t === "esc" ? "escape" : t === "space" ? "space" : t === "plus" ? "plus" : e.length === 1 ? e : t;
    }).sort((e, t) => bc(e) - bc(t) || e.localeCompare(t)).join("+");
  }
  function av(n) {
    return {
      ...n,
      labelKey: n.labelKey ?? Zo(n.id, "label"),
      descriptionKey: n.descriptionKey ?? (n.description ? Zo(n.id, "description") : void 0),
      groupKey: n.groupKey ?? (n.group ? Zo(n.id, "group") : void 0)
    };
  }
  function wc(n) {
    const e = [];
    return n.altKey && e.push("alt"), n.ctrlKey && e.push("control"), n.metaKey && e.push("meta"), n.shiftKey && e.push("shift"), n.key === " " ? e.push("space") : n.key === "+" ? e.push("plus") : e.push(n.key.length === 1 ? n.key : n.key.toLowerCase()), Na(e.join("+"));
  }
  function bc(n) {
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
  function lv(n) {
    const e = Math.random().toString(36).slice(2, 8);
    return `${n}:${Date.now().toString(36)}:${e}`;
  }
  function cv(n, e, t = {}) {
    return {
      stream: n,
      timebase: e,
      devices: t,
      events: []
    };
  }
  const uv = /* @__PURE__ */ new Map();
  function ho(n) {
    return uv.set(n.name, n), n;
  }
  ho({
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
  ho({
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
  ho({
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
  const Ou = "command";
  ho({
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
  function dv(n, e) {
    return n.subscribe(({ command: t, context: r, result: i }) => {
      r.source === "replay" || (i == null ? void 0 : i.handled) === false || e(Ou, "do", t.id, JSON.stringify(r.args ?? {}), String(r.source ?? ""), String(r.actor ?? ""));
    });
  }
  class fv {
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
      return (_a2 = this.stop) == null ? void 0 : _a2.call(this), this.stop = dv(e, (t, r, ...i) => {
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
      const t = cv(e, this.timebase, {
        [Ou]: {
          dialect: "command"
        }
      });
      return t.events = [
        ...this.events
      ], t;
    }
  }
  const Dt = new ov();
  let Fu = () => 0;
  function hv(n) {
    Fu = n;
  }
  const pv = new fv(() => Fu(), 1).attach(Dt), Zs = [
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
  ], Nu = Object.fromEntries(Zs.map((n) => [
    n.id,
    n
  ])), Du = 1023, mv = 816, gv = 0, vv = 2, yv = 20, wv = 48, _c = 4096, Sc = 8192, bv = 42;
  function _v(n, e, t) {
    const r = Math.floor(e.length / t), i = (w) => w === gv || (w & (_c | Sc)) === (_c | Sc), o = (w, g) => {
      if (w < 0 || g < 0 || w >= r || g >= t) return false;
      const _ = e[w * t + g] & Du;
      return _ >= vv && _ <= yv;
    }, c = [], d = [];
    for (let w = 0; w < r; w++) for (let g = 0; g < t; g++) i(e[w * t + g]) && (d.push([
      w,
      g
    ]), (o(w - 1, g) || o(w + 1, g) || o(w, g - 1) || o(w, g + 1)) && c.push([
      w,
      g
    ]));
    const h = c.length ? c : d;
    if (!h.length) return {
      ok: false,
      why: "There is nowhere here that can flood"
    };
    const [f, b] = h[Math.floor(Math.random() * h.length)];
    return n.setTile(f, b, wv), n.floodCount = 30, n.sendMessage(bv, f, b, true, true), {
      ok: true
    };
  }
  const Sv = 5, kv = 6, kc = (n, e) => {
    try {
      return (n.getActiveSprites() ?? []).some((t) => t.type === e && t.frame !== 0);
    } catch {
      return false;
    }
  }, xc = (n) => {
    if (!n) return 0;
    let e = 0;
    for (let t = 0; t < n.length; t++) e = e * 31 + n[t] | 0;
    return e;
  };
  function Tc(n, e, t, r) {
    if (!n) return t(), {
      ok: true
    };
    const i = xc(n);
    for (let o = 0; o < e; o++) if (t(), xc(n) !== i) return {
      ok: true
    };
    return {
      ok: false,
      why: r
    };
  }
  const ks = {
    ok: true
  }, Uu = [
    {
      id: "monster",
      label: "Monster",
      make: (n) => kc(n, Sv) ? {
        ok: false,
        busy: true,
        why: "The monster is still about"
      } : (n.makeMonster(), ks)
    },
    {
      id: "fire",
      label: "Fire",
      make: (n, e) => Tc(e, 40, () => n.makeFire(), "Nothing here will burn")
    },
    {
      id: "flood",
      label: "Flood",
      make: (n, e, t) => {
        const r = Tc(e, 20, () => n.makeFlood(), "");
        return r.ok || !e ? r : _v(n, e, t);
      }
    },
    {
      id: "meltdown",
      label: "Meltdown",
      make: (n, e) => e && !e.some((t) => (t & Du) === mv) ? {
        ok: false,
        why: "There is no nuclear power plant to melt down"
      } : (n.makeMeltdown(), ks)
    },
    {
      id: "tornado",
      label: "Tornado",
      make: (n) => kc(n, kv) ? {
        ok: false,
        busy: true,
        why: "The tornado is still about"
      } : (n.makeTornado(), ks)
    },
    {
      id: "earthquake",
      label: "Earthquake",
      make: (n) => (n.makeEarthquake(), ks)
    }
  ], Qs = [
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
  function yr(n, e = false) {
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
  function ii(n) {
    if (typeof n.cssPixelsPerTile == "function") return n.cssPixelsPerTile();
    const e = n.canvas;
    if (!e) return 0;
    const t = e.getBoundingClientRect(), r = t.width > 0 ? t.width : e.clientWidth;
    return r <= 0 ? 0 : n.atlasTileWidth * 4 * n.zoom / (e.width / r);
  }
  function xv(n, e, t) {
    if (typeof n.panToKeepWorldAtScreen == "function") {
      n.panToKeepWorldAtScreen(e, t);
      return;
    }
    n.viewport.panToKeepWorldAtScreen(e, t);
  }
  let Qo = false;
  function Tv() {
    if (!Qo) {
      if (Dt.get("sim.toggle-pause")) {
        Qo = true;
        return;
      }
      Dt.registerAll(Ev()), Qo = true;
    }
  }
  function Ev() {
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
            oneOf: ol.filter((n) => !n.disabled).map((n) => n.id)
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
        enabled: Fr,
        run: (n) => {
          const e = n.simulator.micropolis, t = n.simulator.micropolisengine, r = n.args, i = e.getTile(r.x, r.y) & 1023, o = t.WORLD_W, c = t.WORLD_H, d = um(r.tool, r.x, r.y, (w, g) => w < 0 || g < 0 || w >= o || g >= c ? null : e.getTile(w, g) & 1023), h = e.doTool(lm(t, r.tool), r.x, r.y);
          n.simulator.render();
          const f = hm(t, h, r.tool, i, d);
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
        enabled: ea,
        preview: ({ simulator: n }) => ({
          label: (n == null ? void 0 : n.paused) ? "Resume simulation" : "Pause simulation"
        }),
        run: ({ simulator: n }) => {
          n && n.setPaused(!n.paused);
        }
      },
      ...Gn.map((n) => ({
        id: `sim.speed.${n.id}`,
        label: n.label,
        description: `Run the city at ${n.label}: about ${Math.round(uu(n))} steps a second`,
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
        enabled: ea,
        run: ({ simulator: e }) => {
          e && (e.setSpeed(n), e.setPaused(false));
        }
      })),
      ...Uu.map((n) => ({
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
        enabled: Fr,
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
            oneOf: Zs.map((n) => n.id)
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
        enabled: Fr,
        run: (n) => {
          var _a2;
          const e = (_a2 = n.simulator) == null ? void 0 : _a2.micropolis, t = n.args, r = Nu[t.option];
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
            oneOf: Qs.map((n) => n.label.toLowerCase())
          }
        ],
        policy: {
          risk: "reversible",
          allowLLM: true
        },
        enabled: Fr,
        run: (n) => {
          var _a2;
          const e = (_a2 = n.simulator) == null ? void 0 : _a2.micropolis, t = n.args, r = Qs.find((i) => i.label.toLowerCase() === t.level);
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
        enabled: Fr,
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
        enabled: Yn,
        run: ({ simulator: n }) => {
          n && n.setTileSet((n.tileSet + 1) % Xn.length);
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
        enabled: Yn,
        run: ({ simulator: n }) => {
          n && n.setTileSet((n.tileSet + Xn.length - 1) % Xn.length);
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
            oneOf: Xn.map((n) => n.id)
          }
        ],
        policy: {
          risk: "safe",
          allowLLM: true
        },
        enabled: ea,
        run: (n) => {
          const e = Xn.findIndex((t) => t.id === n.args.set);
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
        enabled: Yn,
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
        enabled: Yn,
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
        enabled: Yn,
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
        enabled: Yn,
        run: (n) => xs(n, -1, 0)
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
        enabled: Yn,
        run: (n) => xs(n, 1, 0)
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
        enabled: Yn,
        run: (n) => xs(n, 0, -1)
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
        enabled: Yn,
        run: (n) => xs(n, 0, 1)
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
        enabled: Yn,
        run: (n) => Ac(n, Ec(n, 1.025))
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
        enabled: Yn,
        run: (n) => Ac(n, Ec(n, 0.975))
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
        enabled: Fr,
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
        enabled: Fr,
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
  function ea(n) {
    return !!n.simulator;
  }
  function Fr(n) {
    var _a2;
    return !!((_a2 = n.simulator) == null ? void 0 : _a2.micropolis);
  }
  function Yn(n) {
    return !!n.simulator && !!n.tileRenderer;
  }
  function xs(n, e, t) {
    var _a2;
    const { simulator: r, tileRenderer: i } = n;
    if (!r || !i) return;
    yr(i, false);
    const o = ii(i);
    if (o <= 0) return;
    const c = 48 * Number(((_a2 = n.args) == null ? void 0 : _a2.scale) ?? 1);
    i.panBy(e * c / o, t * c / o), r.render();
  }
  function Ec(n, e) {
    var _a2;
    const t = Number((_a2 = n.args) == null ? void 0 : _a2.factor);
    return Number.isFinite(t) && t > 0.5 && t < 2 ? t : e;
  }
  function Ac(n, e) {
    const { simulator: t, tileRenderer: r } = n;
    !t || !r || (r.zoomBy(e), t.render());
  }
  let Ts = K("road"), ti = K(null), ta = K(null), na = K(0), Fi = K(0);
  const Mt = {
    get activeToolId() {
      return a(Ts);
    },
    get toolRevision() {
      return a(na);
    },
    setActiveTool(n) {
      var _a2;
      ((_a2 = rs[n]) == null ? void 0 : _a2.disabled) || a(Ts) !== n && (a(Ts) === "query" && H.clearZoneStatus(), O(Ts, n, true), O(ta, null), O(na, a(na) + 1), km(n));
    },
    get hoverTile() {
      return a(ti);
    },
    get hoverRevision() {
      return a(Fi);
    },
    setHoverTile(n) {
      var _a2, _b2;
      if (n === null) {
        a(ti) !== null && (O(ti, null), O(Fi, a(Fi) + 1));
        return;
      }
      const e = Math.floor(n[0]), t = Math.floor(n[1]);
      ((_a2 = a(ti)) == null ? void 0 : _a2[0]) === e && ((_b2 = a(ti)) == null ? void 0 : _b2[1]) === t || (O(ti, [
        e,
        t
      ], true), O(Fi, a(Fi) + 1));
    },
    get lastToolFeedback() {
      return a(ta);
    },
    setLastToolFeedback(n) {
      O(ta, n, true);
    }
  }, Bu = "" + new URL("../assets/all.BfktESpU.png", import.meta.url).href, eo = 3, Av = 9, $u = (n) => Math.max(0.4, Math.min(1.5, n / 600));
  function Wu(n, e, t = 0) {
    if (n < 0 || n >= eo) return null;
    const r = Av * e * Math.sin(Math.PI * n / eo), i = 1 + 0.25 * Math.sin(t * 2.399), o = t * 1.618, c = 0.6 * Math.sin(2 * Math.PI * 13 * i * n + o) + 0.4 * Math.sin(2 * Math.PI * 21 * n + 1.3 + 2 * o), d = 0.6 * Math.sin(2 * Math.PI * 11 * i * n + 0.7 + 3 * o) + 0.4 * Math.sin(2 * Math.PI * 17 * n + 2.1 + o);
    return [
      r * c,
      r * d
    ];
  }
  function pl(n, e, t = performance.now(), r = 0) {
    const i = $u(e);
    let o = 0;
    const c = () => {
      const d = Wu((performance.now() - t) / 1e3, i, r);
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
  function Pv(n, e, t) {
    const r = [
      ...n.querySelectorAll("[data-shake]")
    ].map((i, o) => pl(i, e, t, o + 1));
    return () => r.forEach((i) => i());
  }
  var Mv = ne('<canvas class="tileview-canvas svelte-1ogsnyu" tabindex="0"></canvas>');
  function Cv(n, e) {
    Tt(e, true);
    const t = {
      ...co
    }, r = [
      Bu
    ], i = 16, o = 16;
    let c = null, d = null, h = null, f = null, b = false, w = false, g = K(false), _ = K(null), S = null, v = false, T = false, M = K(false), E = true, R = 0, x = null, C = false, D = null;
    function j(F, ce) {
      if (!C || !D) return [
        F,
        ce
      ];
      const Ue = F - D[0], nt = ce - D[1];
      return Math.abs(Ue) >= Math.abs(nt) ? [
        F,
        D[1]
      ] : [
        D[0],
        ce
      ];
    }
    function W(F) {
      if (!C || !G) return F;
      const ce = F[0] - G[0], Ue = F[1] - G[1];
      return Math.abs(ce) >= Math.abs(Ue) ? [
        F[0],
        G[1]
      ] : [
        G[0],
        F[1]
      ];
    }
    let te = K(false), ue = [
      0,
      0
    ], X = [
      0,
      0
    ], G = [
      0,
      0
    ], le = false, pe = false, ge = false, Re = false, _e = false, Pe = false, Se = 0.05, Ie = null, Z = 1e3 / 60, $ = [], de = null, xe = 0;
    const V = {};
    let we = 4, Oe = 100, ye = null, qe = null, ie = "";
    function ke(F) {
      if (!c) return [
        0,
        0
      ];
      const ce = c.getBoundingClientRect();
      return [
        F.clientX - ce.left,
        F.clientY - ce.top
      ];
    }
    function Fe(F) {
      !f || !a(g) || !S || (yr(f, false), ue = ke(F), C = F.ctrlKey, F.shiftKey !== a(te) && O(te, F.shiftKey, true), xv(f, S, W(ue)), At(), Qe(), It());
    }
    let $e = 0, Ve = 0;
    function je() {
      if (!c) return {
        vx: 0,
        vy: 0
      };
      const F = c.getBoundingClientRect();
      return Zp(ue[0], ue[1], F.width, F.height);
    }
    function It() {
      if ($e || !(v || a(g)) || !f) return;
      const F = je();
      !F.vx && !F.vy || (Ve = performance.now(), $e = requestAnimationFrame(J));
    }
    function J(F) {
      if ($e = 0, !(v || a(g)) || !f) return;
      const ce = je();
      if (C && a(g) && G && (Math.abs(ue[0] - G[0]) >= Math.abs(ue[1] - G[1]) ? ce.vy = 0 : ce.vx = 0), !ce.vx && !ce.vy) return;
      const Ue = Math.min(0.05, Math.max(0, (F - Ve) / 1e3));
      Ve = F, yr(f, false);
      const nt = ii(f);
      if (nt > 0) {
        const wt = a(g) ? -1 : 1;
        f.panBy(wt * ce.vx * Ue / nt, wt * ce.vy * Ue / nt), a(g) ? S = f.viewport.screenToWorldTile(ue) : (X = f.viewport.screenToWorldTile(ue), Mt.setHoverTile(X), Ae(X[0], X[1])), At(), Qe();
      }
      $e = requestAnimationFrame(J);
    }
    function fe(F) {
      a(g) && (F && a(_) !== null && F.button !== a(_) || (O(g, false), O(_, null), S = null, window.removeEventListener("mousemove", Fe), window.removeEventListener("mouseup", fe), Qe()));
    }
    function q() {
      window.addEventListener("mousemove", Fe), window.addEventListener("mouseup", fe);
    }
    function et() {
      return {
        source: "keyboard",
        simulator: ye,
        tileRenderer: f,
        tileLayersLength: r.length,
        heatFlowRangeLow: we,
        heatFlowRangeHigh: Oe,
        args: {}
      };
    }
    function Ze() {
      return le || pe || ge || Re;
    }
    function st(F) {
      const ce = {};
      return le && V.left != null && (ce.left = F - V.left), pe && V.right != null && (ce.right = F - V.right), ge && V.up != null && (ce.up = F - V.up), Re && V.down != null && (ce.down = F - V.down), ce;
    }
    function ot(F, ce = performance.now()) {
      if (!f || !ye || F <= 0) return false;
      const Ue = st(ce);
      if (Object.keys(Ue).length === 0) return false;
      yr(f, false);
      const nt = ii(f);
      if (nt <= 0) return false;
      const { screenDx: wt, screenDy: Le } = Gp(Ue, F, t);
      return wt === 0 && Le === 0 ? false : (f.panBy(wt / nt, Le / nt), At(), Qe(), true);
    }
    function gt(F) {
      if (!Ze() || !f || !ye) {
        de = null, xe = 0;
        return;
      }
      de = requestAnimationFrame(gt);
      const ce = xe;
      xe = F, !(ce <= 0) && ot(Math.min((F - ce) / 1e3, 0.05), F);
    }
    function Y() {
      typeof window > "u" || de === null && (xe = 0, de = requestAnimationFrame(gt));
    }
    function be() {
      de !== null && typeof window < "u" && (cancelAnimationFrame(de), de = null), xe = 0;
    }
    function De(F) {
      en();
      const ce = performance.now();
      V[F] = ce, ot(1 / 60, ce), Y();
    }
    function ze(F) {
      delete V[F], Ze() || be();
    }
    function tt(F) {
      $.indexOf(F) < 0 && $.push(F), Ie === null && (Ie = setInterval(at, Z));
    }
    function ft(F) {
      F === null ? $ = [] : $.indexOf(F) >= 0 && $.splice($.indexOf(F), 1), $.length === 0 && Ie !== null && (clearInterval(Ie), Ie = null);
    }
    function at() {
      if (!f || !ye) return;
      const F = et();
      _e && Dt.dispatch("view.zoom-in", F), Pe && Dt.dispatch("view.zoom-out", F);
    }
    function At() {
      const F = f == null ? void 0 : f.viewport;
      if (!F) return;
      const ce = `${F.panX},${F.panY},${F.zoom},${F.screenWidth},${F.screenHeight},${F.screenZoomFactor}`;
      if (ce === ie) return;
      ie = ce;
      const Ue = f ? ii(f) : 0;
      Ue > 0 && H.setMapView(F.panX, F.panY, F.screenWidth / Ue, F.screenHeight / Ue), H.bumpMapCameraRevision();
    }
    Tv(), xt(() => {
      H.mapRevision, w && f && Qe();
    });
    async function zt(F) {
      console.log("TileView.svelte: initialize:", "micropolisSimulator:", F), ye = F;
      const ce = F;
      if (hv(() => ce.ticks), !ye || !c) return;
      if (b && f) {
        console.log("TileView.svelte: initialize skipped (already initialized)"), U();
        return;
      }
      if (c == null) {
        console.log("TileView.svelte: initialize: canvasGL is null!");
        return;
      }
      const Ue = new URLSearchParams(location.search).get("renderer"), nt = Ue ? [
        Ue,
        "canvas"
      ] : [
        "webgpu",
        "canvas"
      ], wt = new URLSearchParams(location.search), Le = (Je, Bt) => {
        if (!wt.has(Je)) return Bt;
        const $t = wt.get(Je);
        return $t !== "0" && $t !== "off" && $t !== "false";
      }, cn = Le("pointer", true), rt = Le("ghost", false);
      E = Le("ants", true);
      const Yt = _u(c, {
        prefer: nt
      });
      if (Yt == null) {
        console.log("TileView.svelte: initialize: no supported renderer backend!");
        return;
      }
      h = Yt.backend, d = Yt.webglContext, console.log(`TileView.svelte: using ${h} tile renderer`);
      const bt = ye.micropolisengine;
      if (!bt) return;
      const We = Yt.renderer;
      if (await We.initialize(c, Yt.context, ye.mapData, ye.mopData, bt.WORLD_W, bt.WORLD_H, i, o, r), f = We, We.zoomMin = 1 / 64, O(M, cn && We instanceof vr, true), Dt.setDefaultContext({
        simulator: ye,
        tileRenderer: We
      }), We instanceof vr && (We.onNeedsRender = () => Qe(), rt)) {
        const Je = Math.floor(bt.WORLD_W / 2), Bt = Math.floor(bt.WORLD_H / 2);
        gn = [
          {
            tileX: Je + 3,
            tileY: Bt - 1,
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
      if (w = true, f.panTo(bt.WORLD_W * 0.5, bt.WORLD_H * 0.5), f.zoomTo(1), f.tileLayer = 0, ye.setTileSet(cp()), H.registerEarthquake((Je) => yn(Je)), H.registerMapCamera({
        get: nn,
        set: tn
      }), H.registerMapPan((Je, Bt, $t) => {
        $t ? dn(Je, Bt) : (en(), f == null ? void 0 : f.panTo(Je, Bt), Qe());
      }), typeof window < "u" && c.addEventListener("wheel", Nn, {
        passive: false
      }), b = true, U(), m(), typeof document < "u") {
        const Je = () => {
          const Bt = document.hidden;
          ye && ye.setPaused(Bt), Bt || requestAnimationFrame(() => {
            U(), Qe();
          });
        };
        document.addEventListener("visibilitychange", Je);
      }
      const Be = c == null ? void 0 : c.parentElement;
      Be && typeof ResizeObserver < "u" ? (qe = new ResizeObserver((Je) => {
        requestAnimationFrame(U);
      }), qe.observe(Be), console.log("TileView.svelte: ResizeObserver attached to parent."), requestAnimationFrame(U)) : (console.warn("TileView.svelte: ResizeObserver not supported or parentElement not found. Falling back to window resize."), typeof window < "u" && window.addEventListener("resize", Ir), requestAnimationFrame(U));
    }
    function Qe() {
      if (!(!w || !f || !ye) && ye.syncMapViews()) {
        f.mapData = ye.mapData, f.mopData = ye.mopData, f instanceof vr && Ht(f);
        try {
          const F = xn();
          F && (f.panX += F[0], f.panY += F[1]), f.render(), F && (f.panX -= F[0], f.panY -= F[1]), At(), f instanceof vr && f.animating() && !R && (R = requestAnimationFrame(() => {
            R = 0, Qe();
          }));
        } catch (F) {
          console.warn("TileView.svelte: render failed:", F);
        }
      }
    }
    let lt = 0, mn = 0, an = 0;
    function yn(F = 600) {
      lt = performance.now(), mn = $u(F), an || (an = requestAnimationFrame(Ge));
    }
    function Ge() {
      an = 0, Qe(), performance.now() - lt < eo * 1e3 && (an = requestAnimationFrame(Ge));
    }
    let wn = 0;
    function en() {
      wn && cancelAnimationFrame(wn), wn = 0;
    }
    function dn(F, ce) {
      if (!f) return;
      en();
      const Ue = f.panX, nt = f.panY, wt = ii(f) || 1, Le = Math.hypot(F - Ue, ce - nt) * wt / Math.max(1, Math.min(f.viewport.screenWidth, f.viewport.screenHeight)), cn = Math.max(350, Math.min(1400, 350 + 450 * Math.sqrt(Le))), rt = performance.now(), Yt = () => {
        if (!f) return;
        const bt = Math.min(1, (performance.now() - rt) / cn), We = bt < 0.5 ? 4 * bt * bt * bt : 1 - (-2 * bt + 2) ** 3 / 2;
        f.panTo(Ue + (F - Ue) * We, nt + (ce - nt) * We), Qe(), wn = bt < 1 ? requestAnimationFrame(Yt) : 0;
      };
      wn = requestAnimationFrame(Yt);
    }
    function xn() {
      if (!lt || !f) return null;
      const F = (performance.now() - lt) / 1e3;
      if (F >= eo) return lt = 0, null;
      const ce = ii(f), Ue = Wu(F, mn);
      return ce <= 0 || !Ue ? null : [
        Ue[0] / ce,
        Ue[1] / ce
      ];
    }
    let gn = [], Fn = [];
    function Tn(F, ce = []) {
      gn = F, Fn = ce, Qe();
    }
    function Cr() {
      return a(M);
    }
    let fn = false;
    function vt(F) {
      fn = F, Qe();
    }
    function Te() {
      return f instanceof vr;
    }
    function Ht(F) {
      var _a2;
      const ce = F.overlays;
      ce.sprites = tv(Qi(), {
        worldPixelToDevice: (rt, Yt) => F.worldPixelToDevice(rt, Yt),
        devicePixelsPerTile: () => F.devicePixelsPerTile(),
        tileWidth: i
      });
      const Ue = gn.map((rt) => ({
        march: 8,
        ...rt
      })), nt = Mt.hoverTile, wt = Mt.activeToolId;
      if (nt && !a(g)) {
        const rt = Js(nt[0], nt[1], wt), bt = (((_a2 = rs[wt]) == null ? void 0 : _a2.cost) ?? 0) > H.totalFunds ? Kh : {};
        ce.tileCursors = [
          ...Ue,
          {
            tileX: rt.x,
            tileY: rt.y,
            tilesW: rt.w,
            tilesH: rt.h,
            tool: wt,
            pressed: T,
            ...T ? {
              throb: 1
            } : {},
            ...E ? {
              march: 8
            } : {},
            ...bt
          }
        ];
      } else ce.tileCursors = Ue;
      const Le = F.backingStoreScale(), cn = Fn.map((rt) => ({
        ...rt,
        x: rt.x * Le,
        y: rt.y * Le
      }));
      ce.pointers = a(M) && nt && !fn ? [
        ...cn,
        {
          x: ue[0] * Le,
          y: ue[1] * Le,
          shape: a(g) ? "hand" : "arrow"
        }
      ] : cn;
    }
    xt(() => {
      Qi(), cr(() => {
        f instanceof vr && Qe();
      });
    });
    function nn() {
      return f ? {
        panX: f.panX,
        panY: f.panY,
        zoom: f.zoom
      } : null;
    }
    function tn(F) {
      f && (f.zoomTo(F.zoom), f.panTo(F.panX, F.panY), Qe());
    }
    function Mi() {
      return f && yr(f, false), (f == null ? void 0 : f.viewport) ?? null;
    }
    function U() {
      if (!c || !f) return;
      const F = c.getBoundingClientRect(), ce = F.width, Ue = F.height, nt = window.devicePixelRatio || 1, wt = Math.round(ce * nt), Le = Math.round(Ue * nt);
      if (c.width !== wt || c.height !== Le || wt < 100 || Le < 100) {
        const cn = Math.max(wt, 100), rt = Math.max(Le, 100);
        if (c.width = cn, c.height = rt, console.log(`TileView.svelte: Resized canvas drawing buffer to ${c.width}x${c.height}`), d && d.viewport(0, 0, c.width, c.height), h === "canvas") {
          const bt = c.getContext("2d");
          bt && (f.context = bt);
        }
        const Yt = ce > 0 ? c.width / ce : nt;
        f.setScreenSize(ce, Ue, Yt, true), Qe();
      } else {
        const cn = ce > 0 ? c.width / ce : nt;
        f.setScreenSize(ce, Ue, cn, true), Qe();
      }
    }
    function Q(F) {
      ue = ke(F), C = F.ctrlKey, F.shiftKey !== a(te) && O(te, F.shiftKey, true), f != null && (yr(f, false), X = f.viewport.screenToWorldTile(ue), Mt.setHoverTile(X));
    }
    function Ae(F, ce) {
      if (!(ye == null ? void 0 : ye.micropolis)) return;
      x || (D = [
        Math.floor(F),
        Math.floor(ce)
      ]);
      const [Ue, nt] = j(Math.floor(F), Math.floor(ce));
      if ((x == null ? void 0 : x[0]) === Ue && x[1] === nt) return;
      const wt = Mt.activeToolId, Le = x ? Am(x, [
        Ue,
        nt
      ], dm(wt)) : [
        [
          Ue,
          nt
        ]
      ];
      if (x = [
        Ue,
        nt
      ], !Le.length) return;
      const cn = ye;
      (async () => {
        let rt = false, Yt = null;
        for (const [bt, We] of Le) {
          const Be = await Dt.dispatch("tool.apply", {
            source: "pointer",
            simulator: cn,
            tileRenderer: f,
            args: {
              tool: wt,
              x: bt,
              y: We
            }
          });
          Be.message ? Yt = Be.message : Be.handled !== false && (rt = true);
        }
        Mt.setLastToolFeedback(rt ? null : Yt), rt ? Sm(wt) : Yt && Iu(), H.poke.bumpMap();
      })();
    }
    function Ke(F) {
      return F === 1 || F === 2 && !e.onpie;
    }
    function Ye(F) {
      return a(te) || Ke(F.button) || F.button === 0 && F.shiftKey;
    }
    function Ne(F) {
      if (f) {
        if (en(), Q(F), F.button === 2 && e.onpie && !F.shiftKey) {
          F.preventDefault(), e.onpie(F.clientX, F.clientY);
          return;
        }
        if (Ye(F)) {
          F.preventDefault(), yr(f, false), O(g, true), O(_, F.button, true), G = ue, f.panX, f.panY, S = f.viewport.screenToWorldTile(ue), q();
          return;
        }
        F.button === 0 && (x = null, v = true, T = true, Ae(X[0], X[1]), Qe());
      }
    }
    function yt(F) {
      f && (Q(F), !a(g) && (v && F.buttons & 1 && (Ae(X[0], X[1]), It()), f instanceof vr && Qe()));
    }
    function ut(F) {
      a(g) && fe(F), F.button === 0 && (v = false, T = false, x = null, Qe());
    }
    function rn(F) {
      if (!ye || !ye.micropolis || !f || !ye) return;
      const ce = F.key;
      if (ce === "Shift" && O(te, true), ce === "Control" && (C = true), ce.length === 1 && !F.ctrlKey && !F.metaKey && !F.altKey) {
        const Ue = am[ce.toLowerCase()];
        if (Ue) {
          Mt.setActiveTool(Ue);
          return;
        }
      }
      switch (ce) {
        case " ":
          F.preventDefault(), Dt.dispatchShortcut(wc(F), sn(F));
          break;
        case "ArrowLeft":
          le || (le = true, De("left"));
          break;
        case "ArrowRight":
          pe || (pe = true, De("right"));
          break;
        case "ArrowUp":
          ge || (ge = true, De("up"));
          break;
        case "ArrowDown":
          Re || (Re = true, De("down"));
          break;
        case ",":
          _e || (_e = true, Dt.dispatch("view.zoom-in", et()), tt(ce));
          break;
        case ".":
          Pe || (Pe = true, Dt.dispatch("view.zoom-out", et()), tt(ce));
          break;
        case "+":
          F.preventDefault(), Dt.dispatch("tile-layer.next", sn(F));
          break;
        case "_":
          F.preventDefault(), Dt.dispatch("tile-layer.previous", sn(F));
          break;
        default:
          Dt.dispatchShortcut(wc(F), sn(F));
          break;
      }
    }
    function sn(F, ce = {}) {
      return {
        source: "keyboard",
        event: F,
        target: F.target,
        simulator: ye,
        tileRenderer: f,
        tileLayersLength: r.length,
        heatFlowRangeLow: we,
        heatFlowRangeHigh: Oe,
        args: ce
      };
    }
    function Rn(F) {
      const ce = F.key;
      switch (ce === "Shift" && O(te, false), ce === "Control" && (C = false), ce) {
        case "ArrowLeft":
          le = false, ze("left");
          break;
        case "ArrowRight":
          pe = false, ze("right");
          break;
        case "ArrowDown":
          Re = false, ze("down");
          break;
        case "ArrowUp":
          ge = false, ze("up");
          break;
        case ",":
          _e = false, ft(ce);
          break;
        case ".":
          Pe = false, ft(ce);
          break;
      }
    }
    function Nn(F) {
      if (!f || !ye) return;
      F.preventDefault(), F.stopPropagation();
      const Ue = 1 + (F.deltaY > 0 ? -Se : Se);
      f.zoomBy(Ue), ye.render();
    }
    function jt(F) {
      ye && ye.setTileSet(F);
    }
    function ln(F) {
      !f || !ye || (f.tileLayer = F, ye.render());
    }
    function m() {
      c && document.activeElement !== c && c.focus();
    }
    function qt(F) {
      if (F.rotationRate) {
        const { alpha: ce, beta: Ue, gamma: nt } = F.rotationRate;
        console.log(`TileView: handleDeviceMotion: event: ${F} alpha: ${ce} beta: ${Ue} gamma: ${nt}`);
      }
    }
    Mr(() => {
      if (console.log("TileView.svelte: onMount"), typeof window < "u" && (window.addEventListener("devicemotion", qt, false), c)) {
        const F = c;
        F.addEventListener("mouseenter", () => {
          F.focus();
        });
      }
    }), nl(() => {
      if (console.log("TileView.svelte: onDestroy"), ft(null), be(), typeof window < "u") {
        if (window.removeEventListener("mousemove", Fe), window.removeEventListener("mouseup", fe), window.removeEventListener("devicemotion", qt), c) {
          const F = c;
          F.removeEventListener("wheel", Nn), F.removeEventListener("mouseenter", () => {
            F.focus();
          });
        }
        window.removeEventListener("resize", Ir);
      }
      b = false, w = false, f = null, qe && (qe.disconnect(), console.log("TileView.svelte: ResizeObserver disconnected."));
    });
    function Ir() {
      requestAnimationFrame(U);
    }
    var qr = {
      initialize: zt,
      render: Qe,
      shake: yn,
      setRemoteCursors: Tn,
      drawsPointer: Cr,
      liftPointer: vt,
      drawsOverlays: Te,
      getView: nn,
      setView: tn,
      getMapViewport: Mi,
      trackMouse: Q,
      onmousedown: Ne,
      onmousemove: yt,
      onmouseup: ut,
      onkeydown: rn,
      onkeyup: Rn,
      onwheel: Nn,
      setTileSet: jt,
      setTileLayer: ln,
      refocusCanvas: m
    }, bn = Mv();
    let jr;
    return pn(bn, (F) => c = F, () => c), ae((F) => jr = Ct(bn, "", jr, F), [
      () => ({
        cursor: a(M) ? "none" : fm(Mt.activeToolId, a(g), a(te))
      })
    ]), re("mousedown", bn, Ne), re("mousemove", bn, yt), re("mouseup", bn, ut), re("keydown", bn, rn), re("keyup", bn, Rn), Sn("mouseleave", bn, () => {
      a(g) || (v = false, T = false, x = null, Mt.setHoverTile(null), Qe());
    }), re("contextmenu", bn, (F) => F.preventDefault()), z(n, bn), Et(qr);
  }
  Qt([
    "mousedown",
    "mousemove",
    "mouseup",
    "keydown",
    "keyup",
    "contextmenu"
  ]);
  const Da = "micropolis-tools-shown", Ua = "micropolis-tools-width", wr = 96, zu = 360;
  function Iv() {
    var _a2;
    try {
      return ((_a2 = globalThis.localStorage) == null ? void 0 : _a2.getItem(Da)) !== "0";
    } catch {
      return true;
    }
  }
  function Rv() {
    var _a2;
    try {
      const n = Number((_a2 = globalThis.localStorage) == null ? void 0 : _a2.getItem(Ua));
      return Number.isFinite(n) && n > 0 ? Math.max(wr, Math.min(zu, n)) : null;
    } catch {
      return null;
    }
  }
  const Xt = Ft({
    shown: Iv(),
    width: Rv()
  });
  function si(n) {
    Xt.width = n === null ? null : Math.round(Math.max(wr, Math.min(zu, n)));
    try {
      Xt.width === null ? localStorage.removeItem(Ua) : localStorage.setItem(Ua, String(Xt.width));
    } catch {
    }
  }
  function Ds() {
    Xt.shown = !Xt.shown;
    try {
      Xt.shown ? localStorage.removeItem(Da) : localStorage.setItem(Da, "0");
    } catch {
    }
  }
  let Hu = null;
  function Pc(n) {
    Hu = n;
  }
  function Mc(n, e) {
    Hu == null ? void 0 : Hu(n, e);
  }
  var Lv = ne('<span class="ghost svelte-1r4g0cb" aria-hidden="true"> </span>'), Ov = ne('<span class="afterimage svelte-1r4g0cb" data-part="afterimage"><!> <span class="now svelte-1r4g0cb"> </span></span>');
  function Ba(n, e) {
    Tt(e, true);
    let t = St(e, "ghosts", 19, () => []), r = St(e, "linger", 3, 240), i = K(Ft([])), o = K(0), c = null, d = 0;
    xt(() => {
      const _ = e.value, S = t();
      if (c !== null && c !== _) {
        const v = performance.now(), T = [
          c,
          ...S
        ].filter((E) => E !== _), M = cr(() => a(i).filter((E) => v - E.at < r()));
        O(i, [
          ...M,
          ...T.map((E) => ({
            text: E,
            at: v,
            id: d++
          }))
        ], true);
      }
      c = _;
    }), xt(() => {
      if (!a(i).length) return;
      let _ = requestAnimationFrame(function S(v) {
        O(o, v, true), a(i).some((T) => v - T.at < r()) ? _ = requestAnimationFrame(S) : O(i, [], true);
      });
      return () => cancelAnimationFrame(_);
    });
    const h = (_) => Math.max(0, 1 - (a(o) - _.at) / r());
    var f = Ov(), b = I(f);
    ct(b, 17, () => a(i), (_) => _.id, (_, S) => {
      var v = Lv();
      let T;
      var M = I(v, true);
      P(v), ae((E) => {
        T = Ct(v, "", T, E), oe(M, a(S).text);
      }, [
        () => ({
          "--fade": h(a(S))
        })
      ]), z(_, v);
    });
    var w = L(b, 2), g = I(w, true);
    P(w), P(f), ae(() => oe(g, e.value)), z(n, f), Et();
  }
  var Fv = ne('<span class="date svelte-12d2vi7" data-part="date"><!> <!></span>');
  function Nv(n, e) {
    Tt(e, true);
    let t = St(e, "monthNames", 3, Hp), r = St(e, "linger", 3, 240), i = null;
    const o = se(() => {
      const b = {
        month: e.month,
        year: e.year
      }, w = i ? Vp(i, b) : {
        months: [],
        years: []
      };
      return i = b, w;
    }), c = (b) => t()[(b % 12 + 12) % 12] ?? "";
    var d = Fv(), h = I(d);
    {
      let b = se(() => c(e.month)), w = se(() => a(o).months.map(c));
      Ba(h, {
        get value() {
          return a(b);
        },
        get ghosts() {
          return a(w);
        },
        get linger() {
          return r();
        }
      });
    }
    var f = L(h, 2);
    {
      let b = se(() => String(e.year)), w = se(() => a(o).years.map(String));
      Ba(f, {
        get value() {
          return a(b);
        },
        get ghosts() {
          return a(w);
        },
        get linger() {
          return r();
        }
      });
    }
    P(d), z(n, d), Et();
  }
  var Dv = ne('<div class="gauge svelte-14mg002" role="meter"><div class="track svelte-14mg002"><div class="bar svelte-14mg002"></div> <div class="zero svelte-14mg002"></div></div> <span class="key svelte-14mg002"> </span></div>'), Uv = ne('<div data-panel-body="demand"></div>');
  function Vu(n, e) {
    Tt(e, true);
    let t = St(e, "compact", 3, false);
    const r = se(() => {
      var _a2, _b2;
      H.demandR, H.demandC, H.demandI, H.cityTime;
      const d = ((_b2 = (_a2 = H.attachedSimulator) == null ? void 0 : _a2.micropolis) == null ? void 0 : _b2.getDemands()) ?? {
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
    var i = Uv();
    let o;
    ct(i, 21, () => a(r), (c) => c.key, (c, d) => {
      var h = Dv();
      he(h, "aria-valuemin", -100), he(h, "aria-valuemax", 100);
      var f = I(h), b = I(f);
      let w;
      Cn(2), P(f);
      var g = L(f, 2), _ = I(g, true);
      P(g), P(h), ae((S, v) => {
        he(h, "aria-label", `${a(d).name ?? ""} demand`), he(h, "aria-valuenow", S), w = Ct(b, "", w, v), oe(_, a(d).key);
      }, [
        () => Math.round(a(d).value * 100),
        () => ({
          background: a(d).colour,
          height: `${Math.abs(a(d).value) * 50}%`,
          bottom: a(d).value >= 0 ? "50%" : `${50 - Math.abs(a(d).value) * 50}%`
        })
      ]), z(c, h);
    }), P(i), ae(() => o = ht(i, 1, "demand svelte-14mg002", null, o, {
      compact: t()
    })), z(n, i), Et();
  }
  const to = Ft({
    open: false
  });
  function Yu() {
    to.open = !to.open;
  }
  const qu = [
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
  ], Bv = (n) => typeof n == "string" && qu.includes(n), ju = "micropolis-stack", oi = 220, $v = 640;
  function $a() {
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
  function Xu(n) {
    const e = $a();
    if (!n || typeof n != "object") return e;
    const t = n;
    if (t.format !== "micropolis-stack") return e;
    const r = /* @__PURE__ */ new Set(), i = [];
    for (const o of Array.isArray(t.entries) ? t.entries : []) {
      if (!o || !Bv(o.panel) || r.has(o.panel)) continue;
      r.add(o.panel);
      const c = typeof o.height == "number" ? Ku(o.height) : void 0;
      i.push(c === void 0 ? {
        panel: o.panel,
        open: !!o.open
      } : {
        panel: o.panel,
        open: !!o.open,
        height: c
      });
    }
    for (const o of qu) r.has(o) || i.push({
      panel: o,
      open: false
    });
    return {
      ...e,
      name: typeof t.name == "string" ? t.name : e.name,
      shown: typeof t.shown == "boolean" ? t.shown : e.shown,
      width: typeof t.width == "number" ? Gu(t.width) : e.width,
      entries: i
    };
  }
  const Gu = (n) => Math.round(Math.max(oi, Math.min($v, n))), Wv = 40, zv = 2e3, Ku = (n) => Math.round(Math.max(Wv, Math.min(zv, n)));
  function Hv() {
    var _a2;
    try {
      const n = (_a2 = globalThis.localStorage) == null ? void 0 : _a2.getItem(ju);
      return n ? Xu(JSON.parse(n)) : $a();
    } catch {
      return $a();
    }
  }
  const mt = Ft(Hv()), no = Ft({
    panel: null,
    at: 0
  });
  function Yr() {
    var _a2;
    try {
      (_a2 = globalThis.localStorage) == null ? void 0 : _a2.setItem(ju, JSON.stringify(mt));
    } catch {
    }
  }
  function ml(n) {
    return mt.entries.find((e) => e.panel === n);
  }
  function ro(n, e) {
    const t = ml(n);
    t && (t.open = e, Yr());
  }
  function Vv(n) {
    const e = ml(n);
    e && ro(n, !e.open);
  }
  function Wa(n, e) {
    const t = mt.entries.findIndex((r) => r.panel === n);
    if (t < 0) return -1;
    for (let r = t + e; r >= 0 && r < mt.entries.length; r += e) if (mt.entries[r].open) return r;
    return -1;
  }
  function Cc(n, e) {
    const t = mt.entries.findIndex((o) => o.panel === n), r = Wa(n, e);
    if (t < 0 || r < 0) return;
    const [i] = mt.entries.splice(t, 1);
    mt.entries.splice(r, 0, i), Yr();
  }
  function Yi(n, e) {
    const t = ml(n);
    t && (e === null ? delete t.height : t.height = Ku(e), Yr());
  }
  function Ic(n, e) {
    const t = mt.entries.findIndex((i) => i.panel === n);
    if (t < 0) return;
    const [r] = mt.entries.splice(t, 1);
    e === "top" ? mt.entries.unshift(r) : mt.entries.push(r), Yr();
  }
  function ra(n) {
    mt.shown = n, Yr();
  }
  function Es(n) {
    mt.width = Gu(n), Yr();
  }
  function wi(n) {
    mt.shown = true, ro(n, true), no.panel = n, no.at = Date.now();
  }
  const Yv = () => JSON.stringify(mt, null, 2);
  function qv(n) {
    const e = Xu(JSON.parse(n));
    Object.assign(mt, e), Yr();
  }
  const Ju = [
    "road",
    "police",
    "fire"
  ], jv = {
    road: 0,
    police: 1,
    fire: 2
  }, Xv = {
    road: "Transportation",
    police: "Police",
    fire: "Fire"
  };
  let zr = null, ur = K(false), is = K(0);
  function ss() {
    var _a2;
    return ((_a2 = H.attachedSimulator) == null ? void 0 : _a2.micropolis) ?? null;
  }
  function Gv() {
    H.budgetRevision, H.totalFunds, H.cityTax;
    const n = ss(), e = (h) => {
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
      previous: c - (a(ur) ? d : 0),
      current: c,
      auto: (n == null ? void 0 : n.autoBudget) ?? true,
      waiting: a(ur)
    };
  }
  function gl(n) {
    ss() && (H.poke.setCityTax(Math.max(0, Math.min(20, Math.round(n)))), Ot(is));
  }
  function Zu(n, e) {
    const t = ss();
    t && (t.setFundingPercent(jv[n], Math.max(0, Math.min(1, e))), Ot(is));
  }
  function Kv(n) {
    ss() && (H.poke.setAutoBudget(n), Ot(is));
  }
  function Jv() {
    const n = H.attachedSimulator;
    n && zr && !zr.wasPaused && n.setPaused(false), H.syncFromEngine();
  }
  function Qu() {
    a(ur) && (O(ur, false), H.clearBudgetModalRequest(), Jv(), zr = null, Ot(is));
  }
  function Zv() {
    if (!(!a(ur) || !zr)) {
      gl(zr.tax);
      for (const n of Ju) Zu(n, zr.percents[n]);
      Qu();
    }
  }
  function Qv() {
    const n = ss(), e = H.attachedSimulator;
    !n || !e || (a(ur) || (zr = {
      tax: n.cityTax,
      percents: {
        road: n.roadPercent,
        police: n.policePercent,
        fire: n.firePercent
      },
      wasPaused: e.paused
    }), O(ur, true), queueMicrotask(() => {
      a(ur) && (e.setPaused(true), H.syncFromEngine());
    }), Ot(is));
  }
  function ey() {
    return H.registerBudgetWait(Qv), () => H.registerBudgetWait(null);
  }
  function ty() {
    return a(ur);
  }
  var ny = ne('<div class="scrub svelte-15fxgtu" role="group"><div class="scrub-head svelte-15fxgtu"><span> </span><span class="scrub-value svelte-15fxgtu"> </span></div> <input type="range" step="1" class="svelte-15fxgtu"/> <div class="scrub-ends svelte-15fxgtu"><span> </span><span> </span></div></div>'), ry = ne('<div class="hud-feedback svelte-15fxgtu"> </div>'), iy = ne('<div data-shake="" aria-live="polite"><div class="hud-row hud-row-primary svelte-15fxgtu"><button type="button" class="hot hud-funds svelte-15fxgtu" title="Money: open the budget"><!></button> <span class="hud-date svelte-15fxgtu"><button type="button" class="hot svelte-15fxgtu" title="The date: open the graphs"><!></button> \xB7 <button type="button" class="hot svelte-15fxgtu" title="The city: open the City panel and its evaluation"> </button></span></div> <div class="hud-row hud-meta svelte-15fxgtu"><button type="button" class="hot hud-rci svelte-15fxgtu" title="Demand: open the Demand panel"><!></button> <button type="button" class="hot hud-tax svelte-15fxgtu" title="Tax: press and drag left or right"> </button> <button type="button" title="Speed: press and drag left or right"> </button> <button type="button" class="hot hud-help svelte-15fxgtu" title="Keys and help (?)" aria-label="Keys and help">?</button></div> <!> <!></div>');
  function sy(n, e) {
    Tt(e, true);
    const t = se(() => H.totalFunds), r = se(() => `${H.cityMonth}/${H.cityYear} \xB7 ${H.cityName || "Micropolis"}`), i = se(() => H.simPaused ? "Paused" : ki(H.speedId).label), o = se(() => `Tax: ${H.cityTax}%`);
    let c = K(null), d = K(null), h = K(false);
    const f = (ie, ke) => {
      const Fe = ke == null ? void 0 : ke.getBoundingClientRect();
      return !!Fe && ie.clientX >= Fe.left && ie.clientX <= Fe.right && ie.clientY >= Fe.top && ie.clientY <= Fe.bottom;
    };
    xt(() => {
      const ie = (ke) => {
        O(h, f(ke, a(c)) || a(g) !== null, true);
      };
      return addEventListener("pointermove", ie, {
        passive: true
      }), () => removeEventListener("pointermove", ie);
    });
    const b = (...ie) => ie.forEach((ke) => wi(ke)), w = 240;
    let g = K(null);
    const _ = (ie) => ie === "tax" ? {
      min: 0,
      max: 20
    } : {
      min: 0,
      max: Gn.length - 1
    }, S = (ie) => ie === "tax" ? H.cityTax : Math.max(0, Gn.findIndex((ke) => ke.id === H.speedId));
    function v(ie, ke) {
      if (ie === "tax") ke !== H.cityTax && gl(ke);
      else {
        const Fe = Gn[ke];
        Fe && Fe.id !== H.speedId && Dt.dispatch(`sim.speed.${Fe.id}`, {
          source: "panel"
        });
      }
    }
    const T = se(() => a(g) ? S(a(g).kind) : 0), M = se(() => {
      var _a2;
      return a(g) ? a(g).kind === "tax" ? `${a(T)}%` : ((_a2 = Gn[a(T)]) == null ? void 0 : _a2.label) ?? "" : "";
    });
    function E(ie, ke) {
      if (ie.button !== 0) return;
      ie.preventDefault();
      const Fe = ie.currentTarget;
      Fe.setPointerCapture(ie.pointerId);
      const { min: $e, max: Ve } = _(ke), je = S(ke), It = Fe.getBoundingClientRect(), J = Math.max(4, Math.min(innerWidth - w - 4, ie.clientX - (je - $e) / (Ve - $e) * w));
      O(g, {
        kind: ke,
        left: J,
        top: It.bottom + 6,
        startX: ie.clientX,
        start: je,
        dragging: true,
        moved: false
      }, true);
    }
    function R(ie) {
      var _a2;
      if (!((_a2 = a(g)) == null ? void 0 : _a2.dragging)) return;
      const { min: ke, max: Fe } = _(a(g).kind);
      Math.abs(ie.clientX - a(g).startX) > 3 && (a(g).moved = true);
      const $e = Math.max(ke, Math.min(Fe, Math.round(a(g).start + (ie.clientX - a(g).startX) / w * (Fe - ke))));
      v(a(g).kind, $e);
    }
    function x() {
      a(g) && (a(g).moved ? O(g, null) : a(g).dragging = false);
    }
    function C(ie) {
      var _a2;
      !a(g) || a(g).dragging || ((_a2 = ie.target) == null ? void 0 : _a2.closest(".scrub, .hud-tax, .hud-speed")) || O(g, null);
    }
    function D(ie) {
      if (!a(g)) return;
      if (ie.key === "Escape") {
        O(g, null);
        return;
      }
      const ke = ie.key === "ArrowRight" || ie.key === "ArrowUp" ? 1 : ie.key === "ArrowLeft" || ie.key === "ArrowDown" ? -1 : 0;
      if (!ke) return;
      ie.preventDefault(), ie.stopPropagation();
      const { min: Fe, max: $e } = _(a(g).kind);
      v(a(g).kind, Math.max(Fe, Math.min($e, S(a(g).kind) + ke)));
    }
    var j = iy();
    Sn("pointerdown", Ar, C), Sn("keydown", Ar, D, true);
    let W;
    var te = I(j), ue = I(te), X = I(ue);
    {
      let ie = se(() => `$${a(t).toLocaleString()}`);
      Ba(X, {
        get value() {
          return a(ie);
        }
      });
    }
    P(ue);
    var G = L(ue, 2), le = I(G), pe = I(le);
    Nv(pe, {
      get month() {
        return H.cityMonth;
      },
      get year() {
        return H.cityYear;
      }
    }), P(le);
    var ge = L(le, 2), Re = I(ge, true);
    P(ge), P(G), P(te);
    var _e = L(te, 2), Pe = I(_e), Se = I(Pe);
    Vu(Se, {
      compact: true
    }), P(Pe);
    var Ie = L(Pe, 2), Z = I(Ie, true);
    P(Ie);
    var $ = L(Ie, 2);
    let de;
    var xe = I($, true);
    P($);
    var V = L($, 2);
    pn(V, (ie) => O(d, ie), () => a(d)), P(_e);
    var we = L(_e, 2);
    {
      var Oe = (ie) => {
        const ke = se(() => _(a(g).kind));
        var Fe = ny();
        let $e;
        var Ve = I(Fe), je = I(Ve), It = I(je, true);
        P(je);
        var J = L(je), fe = I(J, true);
        P(J), P(Ve);
        var q = L(Ve, 2);
        Gt(q);
        var et = L(q, 2), Ze = I(et), st = I(Ze, true);
        P(Ze);
        var ot = L(Ze), gt = I(ot, true);
        P(ot), P(et), P(Fe), ae(() => {
          he(Fe, "aria-label", a(g).kind === "tax" ? "Tax rate" : "Speed"), $e = Ct(Fe, "", $e, {
            left: `${a(g).left ?? ""}px`,
            top: `${a(g).top ?? ""}px`,
            width: "240px"
          }), oe(It, a(g).kind === "tax" ? "Tax" : "Speed"), oe(fe, a(M)), he(q, "min", a(ke).min), he(q, "max", a(ke).max), Pr(q, a(T)), he(q, "aria-label", a(g).kind === "tax" ? "Tax rate" : "Speed"), oe(st, a(g).kind === "tax" ? "lower" : "slower"), oe(gt, a(g).kind === "tax" ? "higher" : "faster");
        }), re("input", q, (Y) => a(g) && v(a(g).kind, Number(Y.currentTarget.value))), z(ie, Fe);
      };
      Ce(we, (ie) => {
        a(g) && ie(Oe);
      });
    }
    var ye = L(we, 2);
    {
      var qe = (ie) => {
        var ke = ry(), Fe = I(ke, true);
        P(ke), ae(() => oe(Fe, Mt.lastToolFeedback)), z(ie, ke);
      };
      Ce(ye, (ie) => {
        Mt.lastToolFeedback && ie(qe);
      });
    }
    P(j), pn(j, (ie) => O(c, ie), () => a(c)), ae(() => {
      W = ht(j, 1, "game-hud svelte-15fxgtu", null, W, {
        "beside-toggle": !Xt.shown,
        "see-through": a(h)
      }), he(G, "title", a(r)), oe(Re, H.cityName || "Micropolis"), oe(Z, a(o)), de = ht($, 1, "hot hud-speed svelte-15fxgtu", null, de, {
        paused: H.simPaused
      }), oe(xe, a(i));
    }), re("click", ue, () => b("budget")), re("click", le, () => b("graph")), re("click", ge, () => b("city", "evaluation")), re("click", Pe, () => b("demand")), re("pointerdown", Ie, (ie) => E(ie, "tax")), re("pointermove", Ie, R), re("pointerup", Ie, x), Sn("pointercancel", Ie, x), re("pointerdown", $, (ie) => E(ie, "speed")), re("pointermove", $, R), re("pointerup", $, x), Sn("pointercancel", $, x), re("click", V, function(...ie) {
      Yu == null ? void 0 : Yu.apply(this, ie);
    }), z(n, j), Et();
  }
  Qt([
    "click",
    "pointerdown",
    "pointermove",
    "pointerup",
    "input"
  ]);
  const oy = [
    {
      title: "Tools",
      rows: sl.flatMap((n) => n.tools.filter((e) => e.shortcut).map((e) => ({
        keys: e.shortcut,
        action: Eu(e)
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
  var ay = ne('<div class="help-row svelte-11f9ikf"><dt class="svelte-11f9ikf"><kbd class="svelte-11f9ikf"> </kbd></dt> <dd class="svelte-11f9ikf"> </dd></div>'), ly = ne('<section class="help-section svelte-11f9ikf"><h3 class="svelte-11f9ikf"> </h3> <dl class="help-list svelte-11f9ikf"></dl></section>'), cy = ne('<div class="help-backdrop svelte-11f9ikf" role="presentation"></div> <div class="help-modal svelte-11f9ikf" role="dialog" aria-labelledby="help-title" aria-modal="true"><header class="help-header svelte-11f9ikf"><h2 id="help-title" class="svelte-11f9ikf">Keyboard shortcuts</h2> <button type="button" class="help-close svelte-11f9ikf" aria-label="Close help">\xD7</button></header> <div class="help-body svelte-11f9ikf"></div> <section class="help-section help-more svelte-11f9ikf"><h3 class="svelte-11f9ikf">Read more</h3> <ul class="svelte-11f9ikf"><li><a href="/guide.html" target="_blank" rel="noopener" class="svelte-11f9ikf">Playing Micropolis</a>: this screen, its panels and keys</li> <li><a href="/manual/tutorial.html" target="_blank" rel="noopener" class="svelte-11f9ikf">Tutorial</a>: build a city step by step</li> <li><a href="/manual/reference.html" target="_blank" rel="noopener" class="svelte-11f9ikf">Reference</a>: every tool, window and menu</li> <li><a href="/manual/inside.html" target="_blank" rel="noopener" class="svelte-11f9ikf">Inside the simulator</a>: how the city works</li> <li><a href="/manual/index.html" target="_blank" rel="noopener" class="svelte-11f9ikf">The whole manual</a></li> <li><a href="/about.html" target="_blank" rel="noopener" class="svelte-11f9ikf">About Micropolis</a></li></ul></section> <p class="help-footer svelte-11f9ikf">Micropolis in WebAssembly \u2014 classic SimCity lineage, ported by Don Hopkins. <a href="https://github.com/SimHacker/MicropolisCore" target="_blank" rel="noopener noreferrer" class="svelte-11f9ikf">GitHub</a></p></div>', 1);
  function uy(n, e) {
    Tt(e, true);
    const t = se(() => to.open);
    function r() {
      to.open = false;
    }
    const i = Yu;
    function o(f) {
      return f.key === "?" || f.key === "/" && f.shiftKey;
    }
    Mr(() => {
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
    var c = On(), d = dt(c);
    {
      var h = (f) => {
        var b = cy(), w = dt(b), g = L(w, 2), _ = I(g), S = L(I(_), 2);
        P(_);
        var v = L(_, 2);
        ct(v, 21, () => oy, (T) => T.title, (T, M) => {
          var E = ly(), R = I(E), x = I(R, true);
          P(R);
          var C = L(R, 2);
          ct(C, 21, () => a(M).rows, (D) => D.keys + D.action, (D, j) => {
            var W = ay(), te = I(W), ue = I(te), X = I(ue, true);
            P(ue), P(te);
            var G = L(te, 2), le = I(G, true);
            P(G), P(W), ae(() => {
              oe(X, a(j).keys), oe(le, a(j).action);
            }), z(D, W);
          }), P(C), P(E), ae(() => oe(x, a(M).title)), z(T, E);
        }), P(v), Cn(4), P(g), re("click", w, r), re("click", S, r), z(f, b);
      };
      Ce(d, (f) => {
        a(t) && f(h);
      });
    }
    z(n, c), Et();
  }
  Qt([
    "click"
  ]);
  const hn = "center", In = (n) => (n % 360 + 360) % 360, vl = (n, e) => In(Math.atan2(n, -e) * 180 / Math.PI), ed = (n) => {
    const e = n * Math.PI / 180;
    return {
      x: Math.sin(e),
      y: -Math.cos(e)
    };
  }, Ur = (n, e) => {
    const t = Math.abs(In(n) - In(e));
    return t > 180 ? 360 - t : t;
  }, za = 1e-9, td = (n, e) => n.subtend >= 360 || Ur(e, n.direction) <= n.subtend / 2 + za, nd = (n, e) => e.inner ?? n.center.radius, dy = (n, e, t) => t >= nd(n, e) && (e.outer == null || t < e.outer);
  function fy(n, e, t) {
    const r = Math.hypot(e, t);
    if (r < n.center.radius) return n.center.target ? hn : null;
    const i = vl(e, t);
    let o = null;
    for (const c of n.slices) c.enabled === false || !dy(n, c, r) || !td(c, i) || (!o || Ur(i, c.direction) < Ur(i, o.direction) - za || Math.abs(Ur(i, c.direction) - Ur(i, o.direction)) <= za && (c.ring ?? 0) < (o.ring ?? 0)) && (o = c);
    return (o == null ? void 0 : o.id) ?? null;
  }
  function Rc(n, e, t) {
    for (let r = n.length - 1; r >= 0; r--) {
      const i = n[r];
      if (e >= i.x && e < i.x + i.w && t >= i.y && t < i.y + i.h) return i.id;
    }
    return null;
  }
  function Ha(n, e, t) {
    const r = n.slices.filter((c) => c.enabled !== false);
    if (!r.length) return null;
    const i = Math.min(...r.map((c) => c.ring ?? 0));
    let o = null;
    for (const c of r) (c.ring ?? 0) !== i || !td(c, e) || (!o || Ur(e, c.direction) < Ur(e, o.direction)) && (o = c);
    return (o == null ? void 0 : o.id) ?? null;
  }
  function Lc(n, e, t) {
    const r = nd(n, e), i = e.outer ?? t, o = (w) => +w.toFixed(3);
    if (e.subtend >= 360) {
      const w = (g) => `M ${o(g)} 0 A ${o(g)} ${o(g)} 0 1 1 ${o(-g)} 0 A ${o(g)} ${o(g)} 0 1 1 ${o(g)} 0 Z`;
      return r > 0 ? `${w(i)} ${w(r)}` : w(i);
    }
    const c = e.direction - e.subtend / 2, d = e.direction + e.subtend / 2, h = (w, g) => {
      const _ = ed(w);
      return `${o(_.x * g)} ${o(_.y * g)}`;
    }, f = e.subtend > 180 ? 1 : 0, b = r > 0 ? `L ${h(d, r)} A ${o(r)} ${o(r)} 0 ${f} 0 ${h(c, r)}` : "L 0 0";
    return `M ${h(c, i)} A ${o(i)} ${o(i)} 0 ${f} 1 ${h(d, i)} ${b} Z`;
  }
  function rd(n) {
    const { count: e, first: t = 0, clockwise: r = true, gap: i = 0, inner: o, outer: c, ring: d } = n;
    if (!(e >= 1)) return [];
    const h = 360 / e, f = n.prefix ?? (d ? `r${d}s` : "s");
    return Array.from({
      length: e
    }, (b, w) => {
      var _a2;
      const g = {
        id: ((_a2 = n.ids) == null ? void 0 : _a2[w]) ?? `${f}${w}`,
        direction: In(t + (r ? 1 : -1) * w * h),
        subtend: Math.max(0, h - i)
      };
      return o !== void 0 && (g.inner = o), c !== void 0 && (g.outer = c), d !== void 0 && (g.ring = d), g;
    });
  }
  function hy(n, e = {}) {
    const t = [
      ...n
    ].map((o) => ({
      ...o,
      direction: In(o.direction)
    })).sort((o, c) => o.direction - c.direction), r = t.length, i = e.gap ?? 0;
    return t.map((o, c) => {
      const d = t[(c + r - 1) % r].direction, h = t[(c + 1) % r].direction, f = r === 1 ? 180 : In(o.direction - d) / 2, b = r === 1 ? 180 : In(h - o.direction) / 2, w = {
        id: o.id,
        direction: In(o.direction + (b - f) / 2),
        subtend: Math.max(0, f + b - i)
      };
      return e.inner !== void 0 && (w.inner = e.inner), e.outer !== void 0 && (w.outer = e.outer), e.ring !== void 0 && (w.ring = e.ring), w;
    });
  }
  const ia = 10;
  function py(n, e, t = false, r = {}) {
    const i = In(n), o = ed(i), c = i <= ia || i >= 360 - ia, d = Math.abs(i - 180) <= ia;
    if (t) {
      const S = i < 180;
      return {
        x: o.x * e,
        y: o.y * e,
        anchor: S ? "start" : "end",
        baseline: "middle",
        rotate: S ? i - 90 : i + 90,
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
    const f = i < 180, b = Math.abs(i - 90) <= 22.5 || Math.abs(i - 270) <= 22.5, w = i < 90 || i > 270, g = r.justify === "away" ? b ? "middle" : w ? "bottom" : "top" : "first", _ = r.flow === "away" ? f ? "right" : "left" : g === "bottom" ? "up" : "down";
    return {
      ...h,
      anchor: f ? "start" : "end",
      baseline: "middle",
      justify: g,
      flow: _
    };
  }
  function my(n, e, t = {}) {
    if (!n.length) return rd({
      ...t,
      count: e.length,
      ids: e
    });
    const r = [
      ...n
    ].map((S) => ({
      ...S,
      direction: In(S.direction)
    })).sort((S, v) => S.direction - v.direction), i = r.map((S, v) => {
      const T = r[(v + 1) % r.length], M = r.length === 1 ? 360 : In(T.direction - S.direction) || 360;
      return {
        from: S.direction,
        size: M,
        count: 0,
        share: 0
      };
    }), o = i.reduce((S, v) => S + v.size, 0);
    for (const S of i) S.share = e.length * S.size / o, S.count = Math.floor(S.share);
    let c = e.length - i.reduce((S, v) => S + v.count, 0);
    for (const S of [
      ...i
    ].sort((v, T) => T.share - T.count - (v.share - v.count))) {
      if (c-- <= 0) break;
      S.count++;
    }
    const d = r.map((S) => ({
      ...S,
      pinned: true
    }));
    let h = 0;
    for (const S of i) for (let v = 1; v <= S.count; v++) d.push({
      id: e[h++],
      direction: In(S.from + S.size * v / (S.count + 1)),
      pinned: false
    });
    d.sort((S, v) => S.direction - v.direction);
    const f = d.length;
    if (f === 1) return hy(d, t);
    const b = (S) => In(d[(S + 1) % f].direction - d[S].direction) || 360, w = d.map((S, v) => b(v) / 2), g = d.map((S, v) => b((v + f - 1) % f) / 2);
    d.forEach((S, v) => {
      if (!S.pinned) return;
      const T = Math.min(g[v], w[v]);
      g[v] = w[v] = T, w[(v + f - 1) % f] = b((v + f - 1) % f) - T, g[(v + 1) % f] = b(v) - T;
    });
    const _ = t.gap ?? 0;
    return d.map((S, v) => {
      const T = S.direction - g[v], M = S.direction + w[v], E = {
        id: S.id,
        direction: In((T + M) / 2),
        subtend: Math.max(0, M - T - _)
      };
      return t.inner !== void 0 && (E.inner = t.inner), t.outer !== void 0 && (E.outer = t.outer), t.ring !== void 0 && (E.ring = t.ring), E;
    });
  }
  const gy = 12;
  function qi(n, e = []) {
    const t = n.count ?? e.length, r = n.evenify === false ? 0 : n.evenify === true || n.evenify === void 0 ? gy : n.evenify, i = t % 2 === 1 && t + 1 <= r ? t + 1 : t, o = rd({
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
  const Oc = (n) => !!n && n.kind !== "linear";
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
  const ji = "back";
  function vy(n, e, t = "Back") {
    if (n.keepShape) return n;
    const r = n.shape.slices.map((d) => n.items[d.id]).filter((d) => !!d), i = r.map((d, h) => `i${h}`), o = my([
      {
        id: ji,
        direction: e + 180
      }
    ], i), c = {
      [ji]: {
        label: t,
        action: ji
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
  const Fc = {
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
  function Nc(n) {
    return n ? Object.keys(Fc).filter((e) => n[e]).map((e) => `${Fc[e]}:${n[e]}`).join(";") : "";
  }
  const yy = {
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
  class wy {
    constructor(e, t = {}) {
      this.pie = e, this.phase = "closed", this.current = null, this.targets = [], this.x = 0, this.y = 0, this.movedAt = 0, this.furthest = 0, this.sx = 0, this.sy = 0, this.visible = false, this.restX = 0, this.restY = 0, this.nudged = 0, this.policy = {
        ...yy,
        ...t
      };
    }
    get open() {
      return this.phase !== "closed";
    }
    get pulled() {
      var _a2, _b2;
      const e = this.current;
      if (e === null || e === hn) return 0;
      const t = (_a2 = Pn(this.pie, e)) == null ? void 0 : _a2.pull;
      if (!t) return 1;
      const i = (((_b2 = this.pie.shape.slices.find((b) => b.id === e.split(".")[0])) == null ? void 0 : _b2.direction) ?? 0) * Math.PI / 180, o = (b, w) => b * Math.sin(i) - w * Math.cos(i), c = t.most ?? 1 / 0, [d, h] = [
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
      this.phase = "pressed", this.movedAt = e, this.visible = false, this.nudged = 0, this.x = this.y = this.sx = this.sy = this.furthest = this.restX = this.restY = 0, this.current = this.pie.shape.center.target && !this.pie.linear ? hn : null, this.pie.linear && (this.visible = true), this.clock(e);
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
      this.current = Ha(this.pie.shape, e) ?? this.current, this.current !== r && (this.nudged = 0), this.visible = true, this.clock(t);
    }
    choices() {
      var _a2, _b2;
      const e = this.pie.shape.center.target ? [
        hn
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
      if (this.pie.linear) return Rc(this.targets, this.x, this.y);
      const e = this.pie.shape, t = () => Math.hypot(this.sx, this.sy) >= this.policy.minMotion ? Ha(e, vl(this.sx, this.sy)) : this.current;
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
      return Rc(this.targets, this.x, this.y) ?? fy(this.pie.shape, this.x, this.y);
    }
    choosable(e) {
      if (e === null) return false;
      if (e === hn) return !!this.pie.shape.center.target;
      const t = Pn(this.pie, e);
      return t && t.list && !t.label ? false : t ? !t.disabled && (!(t.readout || t.info) || !!t.submenu) : this.policy.chooseEmpty;
    }
    release(e) {
      if (this.clock(e), this.phase === "closed") return null;
      if (this.phase === "pressed" && this.furthest <= this.policy.clickRadius && (this.current !== hn || !this.policy.clickChoosesCenter) && this.policy.stayOpenOnClick) return this.phase = "clicked", this.visible = true, null;
      const r = this.current;
      return this.readable(r) ? this.stayToRead(r) : (this.close(), this.choosable(r) ? {
        chosen: r
      } : {
        cancelled: true
      });
    }
    readable(e) {
      if (e === null || e === hn) return false;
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
  var by = ne('<span class="state svelte-aa7qmt" aria-hidden="true"> </span>'), _y = ne('<span class="mark svelte-aa7qmt" aria-hidden="true"> </span>'), Sy = ne('<span tabindex="-1"><!> <!></span>'), ky = Jn('<circle class="shadow svelte-aa7qmt"></circle>'), xy = Jn("<path></path>"), Ty = Jn('<path class="lit svelte-aa7qmt"></path>'), Ey = Jn('<line class="edge svelte-aa7qmt"></line>'), Ay = Jn("<line></line>"), Py = Jn('<line class="notch passed svelte-aa7qmt"></line>'), My = ne("<div><!> <!></div>"), Cy = ne('<span class="title svelte-aa7qmt"> </span>'), Iy = ne("<span> </span>"), Ry = ne('<div role="menu"><svg width="2" height="2" viewBox="-1 -1 2 2" overflow="visible" aria-hidden="true" class="svelte-aa7qmt"><defs><radialGradient gradientUnits="userSpaceOnUse" cx="0" cy="0"><stop offset="0"></stop><stop></stop><stop offset="1" stop-opacity="0"></stop></radialGradient></defs><!><!><!><!><!><!><circle></circle></svg> <!> <!> <!> <span class="spoken svelte-aa7qmt" aria-live="assertive"> </span> <span class="spoken svelte-aa7qmt" aria-live="polite"> </span></div>'), Ly = Jn('<svg class="virtual-pointer svelte-aa7qmt" width="13" height="20" viewBox="0 0 13 20" aria-hidden="true"><path d="M1 1 L1 16 L5 12 L8 19 L10 18 L7 11 L12 11 Z" fill="#000" stroke="#fff" stroke-width="1.2" stroke-linejoin="round"></path></svg>'), Oy = ne("<!>  <!>", 1);
  function yl(n, e) {
    Tt(e, true);
    const t = (U, Q = Do, Ae = Do, Ke = Do) => {
      const Ye = se(() => Q().radio ? "menuitemradio" : Q().checked !== void 0 ? "menuitemcheckbox" : "menuitem");
      var Ne = Sy(), yt = I(Ne);
      {
        var ut = (jt) => {
          var ln = by(), m = I(ln, true);
          P(ln), ae(() => oe(m, Q().radio ? Q().checked ? "\u25C9" : "\u25CB" : Q().checked ? "\u2611" : "\u2610")), z(jt, ln);
        };
        Ce(yt, (jt) => {
          a(Ye) !== "menuitem" && jt(ut);
        });
      }
      var rn = L(yt, 1, true), sn = L(rn);
      {
        var Rn = (jt) => {
          var ln = _y(), m = I(ln, true);
          P(ln), ae((qt) => oe(m, qt), [
            () => T(Q())
          ]), z(jt, ln);
        }, Nn = se(() => T(Q()));
        Ce(sn, (jt) => {
          a(Nn) && jt(Rn);
        });
      }
      P(Ne), ae((jt, ln) => {
        ht(Ne, 1, Lr([
          "label",
          {
            entry: Ke(),
            current: a(C) === Ae(),
            off: Q().disabled,
            readout: Q().readout,
            info: Q().info || Q().readout,
            wrap: Q().wrap
          }
        ]), "svelte-aa7qmt"), he(Ne, "role", a(Ye)), he(Ne, "aria-checked", a(Ye) === "menuitem" ? void 0 : !!Q().checked), Ct(Ne, jt), he(Ne, "aria-disabled", Q().disabled || void 0), he(Ne, "aria-haspopup", Q().submenu ? "menu" : void 0), he(Ne, "aria-roledescription", Q().info || Q().readout ? "information" : void 0), he(Ne, "title", Q().about), he(Ne, "data-target", Ae()), oe(rn, ln);
      }, [
        () => Nc(Q().colors),
        () => an(Q(), Ae())
      ]), re("click", Ne, () => gn(Ae())), z(U, Ne);
    }, r = {
      pie: "\u{1F967}",
      menu: "\u2630",
      command: ""
    };
    let i = St(e, "pressed", 3, true), o = St(e, "pinned", 3, false), c = St(e, "policy", 19, () => ({})), d = St(e, "shadow", 19, () => ({})), h = St(e, "lock", 3, false), f = St(e, "backSlice", 3, false), b = St(e, "title", 3, true), w = St(e, "describe", 3, true), g = St(e, "edgeSlide", 3, false), _ = St(e, "marks", 3, r), S = St(e, "layout", 19, () => ({})), v = null;
    const T = (U) => {
      if (!_()) return "";
      const Q = {
        ...r,
        ..._()
      };
      return U.submenu ? Oc(U.submenu) ? Q.pie : Q.menu : U.info || U.readout || U.disabled ? "" : Q.command;
    };
    let M = K(Ft([]));
    const E = se(() => a(M).length ? a(M)[a(M).length - 1].pie : e.pie), R = se(() => a(M).length ? a(M)[a(M).length - 1].at : e.at);
    let x = {
      x: 0,
      y: 0
    }, C = K(null), D = K(false), j = K(0), W = K(0), te = 0, ue = K(void 0);
    const X = se(() => {
      var _a2;
      return ((_a2 = a(E).labels) == null ? void 0 : _a2.radius) ?? 60;
    }), G = se(() => e.radius ?? a(X) + 44), le = se(() => a(E).shape.center.radius), pe = se(() => e.edge ?? a(le) + Math.max(12, (a(X) - a(le)) * 0.55)), ge = se(() => d().radius ?? a(X) + 64), Re = se(() => a(ge) + 96), _e = se(() => d().opacity ?? 0.78), Pe = se(() => a(E).linear ? 4 : 10), Se = se(() => !!a(E).linear), Ie = 96;
    let Z = K(Ft({
      top: -(a(X) + 24),
      bottom: a(X) + 24
    }));
    const $ = (U, Q) => {
      const Ae = U * Math.PI / 180;
      return {
        x: +(Math.sin(Ae) * Q).toFixed(3),
        y: +(-Math.cos(Ae) * Q).toFixed(3)
      };
    }, de = se(() => a(E).shape.slices.length < 2 ? [] : a(E).shape.slices.map((U) => U.direction - U.subtend / 2)), xe = se(() => a(C) && a(C) !== hn ? a(E).shape.slices.find((U) => (U.id === a(C) || a(C).startsWith(`${U.id}.`)) && !!a(E).items[U.id]) : void 0), V = `pie-shadow-${Math.random().toString(36).slice(2, 9)}`, we = {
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
    let Oe = null;
    function ye(U, Q) {
      Oe && Oe.item !== U && qe(), !(!(U == null ? void 0 : U.preview) || U.disabled || (Oe == null ? void 0 : Oe.n) === Q) && (Oe = {
        item: U,
        n: Q
      }, U.preview(Q));
    }
    function qe() {
      var _a2, _b2;
      const U = Oe;
      Oe = null, (_b2 = U == null ? void 0 : (_a2 = U.item).preview) == null ? void 0 : _b2.call(_a2, null);
    }
    function ie() {
      var _a2;
      if (v) {
        if (O(j, v.pulled, true), v.open) {
          const U = v.current && v.current !== hn ? Pn(a(E), v.current) : void 0;
          (U == null ? void 0 : U.pull) && O(W, v.pullFrom(v.current), true), ye(U, a(j));
        }
        v.current !== a(C) && (O(C, v.current, true), (_a2 = e.onhighlight) == null ? void 0 : _a2.call(e, a(C), a(C) ? Pn(a(E), a(C)) : void 0)), O(D, o() || v.visible, true);
      }
    }
    function ke(U, Q = false) {
      var _a2, _b2;
      if (ie(), !!U) {
        if ("read" in U) {
          vt(U.read);
          return;
        }
        if ("cancelled" in U && !Q && a(M).length && (U = {
          chosen: ji
        }), "chosen" in U) {
          const Ae = U.chosen, Ke = Ae === hn ? void 0 : Pn(a(E), Ae);
          if ((Ke == null ? void 0 : Ke.preview) && ((Oe == null ? void 0 : Oe.item) !== Ke && ye(Ke, 1), Oe = null), Ae === ji && a(M).length) {
            O(M, a(M).slice(0, -1).map((Ye, Ne, yt) => Ne === yt.length - 1 ? {
              ...Ye,
              at: {
                ...x
              }
            } : Ye), true), a(M).length || O(Fe, {
              ...x
            }, true), zt(false);
            return;
          }
          if (Ke && Oc(Ke.submenu)) {
            const Ye = a(E).shape.slices.find((Ne) => Ne.id === Ae.split(".")[0]);
            O(M, [
              ...a(M),
              {
                pie: f() ? vy(Ke.submenu, (Ye == null ? void 0 : Ye.direction) ?? 0) : Ke.submenu,
                at: {
                  ...x
                }
              }
            ], true), zt(false);
            return;
          }
          Qe(), O(M, [], true), Ze(), (_a2 = e.onchoose) == null ? void 0 : _a2.call(e, Ae, Ke);
          return;
        }
        Qe(), O(M, [], true), Ze(), (_b2 = e.oncancel) == null ? void 0 : _b2.call(e);
      }
    }
    let Fe = K(null);
    const $e = se(() => a(Fe) ?? e.at);
    let Ve = K(Ft({
      x: 0,
      y: 0
    }));
    const je = se(() => {
      const U = (a(M).length ? a(R) : a($e)) ?? e.at;
      return U ? {
        x: U.x + a(Ve).x,
        y: U.y + a(Ve).y
      } : null;
    });
    let It = K(null), J = false, fe = false;
    const q = () => typeof document < "u" && !!document.pointerLockElement;
    function et() {
      var _a2, _b2;
      if (q() || typeof document > "u") return;
      const U = document.documentElement;
      try {
        const Q = (_a2 = U.requestPointerLock) == null ? void 0 : _a2.call(U);
        fe = true, (_b2 = Q == null ? void 0 : Q.catch) == null ? void 0 : _b2.call(Q, () => fe = false);
      } catch {
        fe = false;
      }
    }
    function Ze() {
      fe && (fe = false, typeof document < "u" && document.pointerLockElement === document.documentElement && document.exitPointerLock());
    }
    function st() {
      const U = a(je);
      v && U && q() && O(It, {
        x: U.x + v.x,
        y: U.y + v.y
      }, true);
    }
    xt(() => (a(je), cr(st), document.addEventListener("pointerlockchange", st), () => document.removeEventListener("pointerlockchange", st)));
    function ot(U) {
      x = {
        x: U.clientX,
        y: U.clientY
      };
      const Q = a(je);
      if (U.clientX, U.clientY, !v || !Q) return;
      const Ae = !!document.pointerLockElement;
      Ae ? v.motion(U.movementX, U.movementY, U.timeStamp) : v.pointer(U.clientX - Q.x, U.clientY - Q.y, U.timeStamp), O(It, Ae ? {
        x: Q.x + v.x,
        y: Q.y + v.y
      } : null, true), ie();
    }
    function gt(U) {
      !v || o() || (U.preventDefault(), U.stopPropagation());
    }
    function Y() {
      const U = (Ke) => {
        Ke.preventDefault(), Ke.stopPropagation(), Q();
      }, Q = () => {
        window.removeEventListener("click", U, true), clearTimeout(Ae);
      };
      window.addEventListener("click", U, true);
      const Ae = setTimeout(Q, 400);
    }
    function be(U) {
      !v || o() || (U.preventDefault(), U.stopPropagation(), v.press(U.timeStamp), ie());
    }
    function De(U) {
      !v || o() || (U.preventDefault(), U.stopPropagation(), J = false, q() || O(It, null), ke(v.release(U.timeStamp)), v || Y());
    }
    const ze = /* @__PURE__ */ new Set(), tt = {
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
    function ft(U) {
      ze.delete(U.key);
    }
    function at(U) {
      var _a2, _b2;
      if (!v) return;
      if (U.key === "Escape") {
        U.preventDefault(), ke(v.cancel(), true);
        return;
      }
      if (tt[U.key] && a(Se)) {
        U.preventDefault(), U.stopPropagation(), v.step(U.key === "ArrowDown" || U.key === "ArrowRight" ? 1 : -1, U.timeStamp), ie();
        return;
      }
      if (tt[U.key]) {
        U.preventDefault(), U.stopPropagation(), ze.add(U.key);
        let Ke = 0, Ye = 0;
        for (const Ne of ze) Ke += tt[Ne][0], Ye += tt[Ne][1];
        (Ke || Ye) && v.aim(vl(Ke, Ye), U.timeStamp), ie();
        return;
      }
      if (U.key === "Tab") {
        U.preventDefault(), U.stopPropagation(), v.step(U.shiftKey ? -1 : 1, U.timeStamp), ie();
        return;
      }
      if (U.key === "Enter" || U.key === " ") {
        U.preventDefault(), U.stopPropagation(), ke(v.choose(U.timeStamp), true);
        return;
      }
      if ((U.key === "+" || U.key === "=" || U.key === "-") && a(C) && ((_a2 = Pn(a(E), a(C))) == null ? void 0 : _a2.pull)) {
        U.preventDefault(), U.stopPropagation(), v.nudge(U.key === "-" ? -1 : 1), ie();
        return;
      }
      const Q = we[U.code];
      if (Q === void 0) return;
      U.preventDefault();
      const Ae = Q === "center" ? a(E).shape.center.target ? hn : null : Ha(a(E).shape, Q);
      Ae && (Ae === hn || a(E).items[Ae] && !((_b2 = a(E).items[Ae]) == null ? void 0 : _b2.disabled)) && ke({
        chosen: Ae
      });
    }
    function At() {
      v && (v.tick(performance.now()), ie(), a(D) || (te = requestAnimationFrame(At)));
    }
    function zt(U = i()) {
      if (Qe(), !e.at) return;
      O(Ve, {
        x: 0,
        y: 0
      }, true), O(It, null), a(M).length || a(Fe) ? {
        ...x
      } : {
        ...e.at
      }, v = new wy(a(E), c());
      const Q = performance.now();
      J = U && !o(), J && !a(M).length && !a(Fe) && ({
        ...e.at
      }, h() && et()), U && !o() ? v.press(Q) : v.openClicked(Q), ie(), st(), window.addEventListener("pointermove", ot, true), window.addEventListener("pointerdown", be, true), window.addEventListener("pointerup", De, true), window.addEventListener("keydown", at, true), window.addEventListener("keyup", ft, true);
      for (const Ae of [
        "mousedown",
        "mouseup",
        "click",
        "auxclick",
        "contextmenu"
      ]) window.addEventListener(Ae, gt, true);
      a(D) || (te = requestAnimationFrame(At));
    }
    function Qe() {
      if (qe(), v = null, O(C, null), O(j, 0), O(D, false), !(typeof window > "u")) {
        cancelAnimationFrame(te), window.removeEventListener("pointermove", ot, true), window.removeEventListener("pointerdown", be, true), window.removeEventListener("pointerup", De, true), window.removeEventListener("keydown", at, true), window.removeEventListener("keyup", ft, true);
        for (const U of [
          "mousedown",
          "mouseup",
          "click",
          "auxclick",
          "contextmenu"
        ]) window.removeEventListener(U, gt, true);
        ze.clear();
      }
    }
    xt(() => (e.at, e.pie, o(), cr(() => {
      O(M, [], true), O(Fe, null), zt();
    }), () => cr(Qe))), nl(() => {
      Qe(), Ze();
    }), xt(() => {
      if (!a(D) || !a(ue) || !e.at) return;
      const U = a(ue), Q = a(je) ?? e.at, Ae = requestAnimationFrame(() => {
        var _a2;
        if (!v) return;
        const Ke = [
          ...U.querySelectorAll(".group")
        ].map((Ye) => Ye.getBoundingClientRect());
        if (Ke.length) {
          const Ye = a(Se) ? -1 / 0 : a(pe), Ne = Math.round(Math.min(-Ye, ...Ke.map((ut) => ut.top - Q.y))), yt = Math.round(Math.max(Ye, ...Ke.map((ut) => ut.bottom - Q.y)));
          (Ne !== a(Z).top || yt !== a(Z).bottom) && O(Z, {
            top: Ne,
            bottom: yt
          }, true);
        }
        if (Ke.length && !a(Ve).x && !a(Ve).y && !lt && typeof innerWidth == "number") {
          const Ne = (_a2 = U.querySelector(".title")) == null ? void 0 : _a2.getBoundingClientRect(), ut = w() && (!!a(E).note || Object.values(a(E).items).some((m) => m == null ? void 0 : m.about)) ? [
            ...Ke,
            {
              left: Q.x,
              right: Q.x,
              top: Q.y + a(Z).bottom + a(Pe),
              bottom: Q.y + a(Z).bottom + a(Pe) + Ie
            }
          ] : [
            ...Ke
          ];
          Ne && ut.push({
            left: Q.x - Ne.width / 2,
            right: Q.x + Ne.width / 2,
            top: Q.y + a(Z).top - a(Pe) - Ne.height,
            bottom: Q.y + a(Z).top - a(Pe)
          });
          const rn = Math.min(...ut.map((m) => m.left)), sn = Math.max(...ut.map((m) => m.right)), Rn = Math.min(...ut.map((m) => m.top)), Nn = Math.max(...ut.map((m) => m.bottom)), jt = rn < 4 ? 4 - rn : sn > innerWidth - 4 ? innerWidth - 4 - sn : 0, ln = Rn < 4 ? 4 - Rn : Nn > innerHeight - 4 ? innerHeight - 4 - Nn : 0;
          if (jt || ln) {
            const m = {
              x: Math.round(jt),
              y: Math.round(ln)
            };
            g() ? mn(m) : O(Ve, m, true);
            return;
          }
        }
        v.targets = [
          ...U.querySelectorAll("[data-target]")
        ].map((Ye) => {
          const Ne = Ye.getBoundingClientRect();
          return {
            id: Ye.dataset.target ?? "",
            x: Ne.left - Q.x,
            y: Ne.top - Q.y,
            w: Ne.width,
            h: Ne.height
          };
        });
      });
      return () => cancelAnimationFrame(Ae);
    });
    let lt = false;
    function mn(U) {
      lt = true;
      const Q = performance.now(), Ae = 180, Ke = (Ye) => {
        const Ne = Math.min(1, (Ye - Q) / Ae), yt = 1 - (1 - Ne) ** 3;
        O(Ve, {
          x: Math.round(U.x * yt),
          y: Math.round(U.y * yt)
        }, true);
        const ut = a(je);
        v && ut && q() && O(It, {
          x: ut.x + v.x,
          y: ut.y + v.y
        }, true), Ne < 1 && v ? requestAnimationFrame(Ke) : lt = false;
      };
      requestAnimationFrame(Ke);
    }
    const an = (U, Q) => {
      var _a2;
      return ((_a2 = U == null ? void 0 : U.pull) == null ? void 0 : _a2.text) && a(C) === Q && a(j) ? U.pull.text(a(j)) : U == null ? void 0 : U.label;
    }, yn = se(() => {
      const U = a(C) && a(C) !== hn ? Pn(a(E), a(C)) : void 0, Q = (U == null ? void 0 : U.pull) && a(E).shape.slices.find((Ye) => {
        var _a2;
        return Ye.id === ((_a2 = a(C)) == null ? void 0 : _a2.split(".")[0]);
      });
      if (!(U == null ? void 0 : U.pull) || !Q) return [];
      const { step: Ae, most: Ke = 1 / 0 } = U.pull;
      return Array.from({
        length: Math.max(0, Math.min(Ke, Math.floor(a(j)) + Math.ceil(120 / Ae), 400) - 1)
      }, (Ye, Ne) => {
        const yt = $(Q.direction, a(W) + (Ne + 1) * Ae), [ut, rn] = [
          $(Q.direction + 90, 1).x,
          $(Q.direction + 90, 1).y
        ], sn = (Ne + 2) % 10 && Ae < 10 ? 4 : 9;
        return {
          x1: yt.x - ut * sn,
          y1: yt.y - rn * sn,
          x2: yt.x + ut * sn,
          y2: yt.y + rn * sn,
          passed: Ne + 2 <= a(j)
        };
      });
    }), Ge = se(() => {
      var _a2;
      const U = a(C) && a(C) !== hn ? Pn(a(E), a(C)) : void 0, Q = ((_a2 = U == null ? void 0 : U.pull) == null ? void 0 : _a2.smooth) && a(E).shape.slices.find((Ae) => {
        var _a3;
        return Ae.id === ((_a3 = a(C)) == null ? void 0 : _a3.split(".")[0]);
      });
      return !(U == null ? void 0 : U.pull) || !Q ? null : {
        a: $(Q.direction, a(le)),
        b: $(Q.direction, a(j) <= 1 ? a(le) + (a(W) - a(le)) * a(j) : a(W) + (a(j) - 1) * U.pull.step)
      };
    });
    let wn = K(null), en = K(0);
    xt(() => {
      a(xn), a(je), a(Ve);
      const U = a(wn);
      if (!U || typeof innerWidth != "number") return;
      const Q = requestAnimationFrame(() => {
        const Ae = U.getBoundingClientRect(), Ke = 4, Ye = Ae.left - a(en), Ne = Ae.right - a(en);
        O(en, Ye < Ke ? Ke - Ye : Ne > innerWidth - Ke ? innerWidth - Ke - Ne : 0, true);
      });
      return () => cancelAnimationFrame(Q);
    });
    const dn = se(() => {
      var _a2;
      return a(C) && a(C) !== hn ? ((_a2 = Pn(a(E), a(C))) == null ? void 0 : _a2.about) ?? "" : "";
    }), xn = se(() => a(dn) || (a(C) ? "" : a(E).note ?? ""));
    function gn(U) {
      var _a2;
      const Q = Pn(a(E), U);
      !o() || !Q || Q.disabled || ((Q.info || Q.readout) && !Q.submenu ? vt(U) : (_a2 = e.onchoose) == null ? void 0 : _a2.call(e, U, Q));
    }
    function Fn(U) {
      const Q = {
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
      }[U.anchor], Ae = {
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
      }[U.justify], Ye = U.flow === "up" || U.flow === "down" ? {
        start: "flex-start",
        middle: "center",
        end: "flex-end"
      }[U.anchor] : {
        first: "flex-start",
        top: "flex-start",
        middle: "center",
        bottom: "flex-end"
      }[U.justify];
      return {
        translate: `${Q[0]} ${Ae[0]}`,
        origin: `${Q[1]} ${Ae[1]}`,
        align: Ye
      };
    }
    const Tn = (U) => (U ?? "").replace(/\s*\n\s*/g, " "), Cr = (U) => U ? U.submenu ? ", submenu" : U.info || U.readout ? ", information" : U.disabled ? ", unavailable" : U.radio || U.checked !== void 0 ? U.checked ? ", checked" : ", not checked" : "" : "";
    let fn = K("");
    function vt(U) {
      var _a2;
      const Q = Pn(a(E), U), Ae = [
        Tn(Q == null ? void 0 : Q.label),
        Q == null ? void 0 : Q.about
      ].filter(Boolean).join(". ");
      O(fn, a(fn) === Ae ? `${Ae} ` : Ae, true), (_a2 = e.onread) == null ? void 0 : _a2.call(e, U, Q);
    }
    var Te = Oy(), Ht = dt(Te);
    {
      var nn = (U) => {
        const Q = se(() => a(je) ?? e.at);
        var Ae = Ry();
        let Ke;
        var Ye = I(Ae), Ne = I(Ye), yt = I(Ne), ut = I(yt);
        Ct(ut, "", {}, {
          "stop-color": "var(--pie-shadow)"
        });
        var rn = L(ut);
        Ct(rn, "", {}, {
          "stop-color": "var(--pie-shadow)"
        });
        var sn = L(rn);
        Ct(sn, "", {}, {
          "stop-color": "var(--pie-shadow)"
        }), P(yt), P(Ne);
        var Rn = L(Ne);
        {
          var Nn = (We) => {
            var Be = ky();
            ae(() => {
              he(Be, "r", a(Re)), he(Be, "fill", `url(#${V})`);
            }), z(We, Be);
          };
          Ce(Rn, (We) => {
            a(Se) || We(Nn);
          });
        }
        var jt = L(Rn);
        {
          var ln = (We) => {
            var Be = On(), Je = dt(Be);
            ct(Je, 17, () => a(E).shape.slices, (Bt) => Bt.id, (Bt, $t) => {
              const fr = se(() => a(E).items[a($t).id]);
              var Dn = xy();
              ae((Qn) => {
                var _a2;
                he(Dn, "d", Qn), he(Dn, "data-slot", a($t).id), ht(Dn, 0, Lr([
                  "hit",
                  {
                    off: !a(fr) || a($t).enabled === false || ((_a2 = a(fr)) == null ? void 0 : _a2.disabled)
                  }
                ]), "svelte-aa7qmt");
              }, [
                () => Lc(a(E).shape, a($t), a(G))
              ]), re("click", Dn, () => gn(a($t).id)), z(Bt, Dn);
            }), z(We, Be);
          };
          Ce(jt, (We) => {
            o() && !a(Se) && We(ln);
          });
        }
        var m = L(jt);
        {
          var qt = (We) => {
            var Be = Ty();
            ae((Je) => he(Be, "d", Je), [
              () => Lc(a(E).shape, a(xe), a(pe))
            ]), z(We, Be);
          };
          Ce(m, (We) => {
            a(xe) && !a(Se) && We(qt);
          });
        }
        var Ir = L(m);
        ct(Ir, 17, () => a(Se) ? [] : a(de), Os, (We, Be) => {
          const Je = se(() => $(a(Be), a(le))), Bt = se(() => $(a(Be), a(pe)));
          var $t = Ey();
          ae(() => {
            he($t, "x1", a(Je).x), he($t, "y1", a(Je).y), he($t, "x2", a(Bt).x), he($t, "y2", a(Bt).y);
          }), z(We, $t);
        });
        var qr = L(Ir);
        ct(qr, 17, () => a(yn), Os, (We, Be) => {
          var Je = Ay();
          ae(() => {
            he(Je, "x1", a(Be).x1), he(Je, "y1", a(Be).y1), he(Je, "x2", a(Be).x2), he(Je, "y2", a(Be).y2), ht(Je, 0, Lr([
              "notch",
              {
                passed: a(Be).passed
              }
            ]), "svelte-aa7qmt");
          }), z(We, Je);
        });
        var bn = L(qr);
        {
          var jr = (We) => {
            var Be = Py();
            ae(() => {
              he(Be, "x1", a(Ge).a.x), he(Be, "y1", a(Ge).a.y), he(Be, "x2", a(Ge).b.x), he(Be, "y2", a(Ge).b.y);
            }), z(We, Be);
          };
          Ce(bn, (We) => {
            a(Ge) && We(jr);
          });
        }
        var F = L(bn);
        P(Ye);
        var ce = L(Ye, 2);
        ct(ce, 17, () => a(E).shape.slices, (We) => We.id, (We, Be) => {
          const Je = se(() => a(E).items[a(Be).id]);
          var Bt = On(), $t = dt(Bt);
          {
            var fr = (Dn) => {
              const Qn = se(() => {
                var _a2;
                return py(a(Be).direction, a(X), (_a2 = a(E).labels) == null ? void 0 : _a2.rotate, {
                  ...S(),
                  ...a(E).labels,
                  ...a(Je).layout
                });
              }), Xr = se(() => Fn(a(Qn)));
              var hr = My();
              let Ci;
              var fs = I(hr);
              {
                var xo = (Rr) => {
                  t(Rr, () => a(Je), () => a(Be).id, () => false);
                };
                Ce(fs, (Rr) => {
                  a(Je).label && Rr(xo);
                });
              }
              var To = L(fs, 2);
              ct(To, 17, () => a(Je).list ?? [], Os, (Rr, Gr, Kr) => {
                t(Rr, () => a(Gr), () => `${a(Be).id}.${Kr}`, () => true);
              }), P(hr), ae(() => {
                ht(hr, 1, Lr([
                  "group",
                  `flow-${a(Qn).flow}`
                ]), "svelte-aa7qmt"), Ci = Ct(hr, "", Ci, {
                  left: `${a(Qn).x ?? ""}px`,
                  top: `${a(Qn).y ?? ""}px`,
                  translate: a(Xr).translate,
                  "transform-origin": a(Xr).origin,
                  "align-items": a(Se) ? "stretch" : a(Xr).align,
                  transform: a(Qn).rotate ? `rotate(${a(Qn).rotate}deg)` : void 0
                });
              }), z(Dn, hr);
            };
            Ce($t, (Dn) => {
              var _a2;
              a(Je) && (a(Je).label || ((_a2 = a(Je).list) == null ? void 0 : _a2.length)) && Dn(fr);
            });
          }
          z(We, Bt);
        });
        var Ue = L(ce, 2);
        {
          var nt = (We) => {
            var Be = Cy();
            let Je;
            var Bt = I(Be, true);
            P(Be), ae(() => {
              Je = Ct(Be, "", Je, {
                "--t": `${a(Z).top - a(Pe)}px`
              }), oe(Bt, a(E).label);
            }), z(We, Be);
          };
          Ce(Ue, (We) => {
            b() && a(E).label && We(nt);
          });
        }
        var wt = L(Ue, 2);
        {
          var Le = (We) => {
            var Be = Iy();
            let Je;
            var Bt = I(Be, true);
            P(Be), pn(Be, ($t) => O(wn, $t), () => a(wn)), ae(() => {
              ht(Be, 1, Lr([
                "about",
                {
                  note: !a(dn)
                }
              ]), "svelte-aa7qmt"), Je = Ct(Be, "", Je, {
                "--d": `${a(Z).bottom + a(Pe)}px`,
                "--dw": "416px",
                "--dh": "96px",
                "--ds": `${a(en) ?? ""}px`
              }), oe(Bt, a(xn));
            }), z(We, Be);
          };
          Ce(wt, (We) => {
            w() && a(xn) && We(Le);
          });
        }
        var cn = L(wt, 2), rt = I(cn, true);
        P(cn);
        var Yt = L(cn, 2), bt = I(Yt, true);
        P(Yt), P(Ae), pn(Ae, (We) => O(ue, We), () => a(ue)), ae((We, Be) => {
          ht(Ae, 1, Lr([
            "pie",
            {
              pinned: o(),
              linear: a(Se)
            }
          ]), "svelte-aa7qmt"), Ke = Ct(Ae, We, Ke, {
            left: `${a(Q).x ?? ""}px`,
            top: `${a(Q).y ?? ""}px`
          }), he(Ae, "aria-label", a(E).label ?? "Pie menu"), he(yt, "id", V), he(yt, "r", a(Re)), he(ut, "stop-opacity", a(_e)), he(rn, "offset", a(ge) / a(Re)), he(rn, "stop-opacity", a(_e)), he(F, "r", a(Se) ? 0 : a(le)), ht(F, 0, Lr([
            "center",
            {
              current: a(C) === hn,
              target: a(E).shape.center.target
            }
          ]), "svelte-aa7qmt"), oe(rt, Be), oe(bt, a(fn));
        }, [
          () => Nc({
            ...e.colors,
            ...a(E).colors
          }),
          () => a(C) === hn ? "Centre" : a(C) ? `${Tn(an(Pn(a(E), a(C)), a(C)))}${Cr(Pn(a(E), a(C)))}${a(dn) ? `. ${a(dn)}` : ""}` : ""
        ]), z(U, Ae);
      };
      Ce(Ht, (U) => {
        e.at && a(D) && U(nn);
      });
    }
    var tn = L(Ht, 2);
    {
      var Mi = (U) => {
        var Q = Ly();
        let Ae;
        ae(() => Ae = Ct(Q, "", Ae, {
          left: `${a(It).x ?? ""}px`,
          top: `${a(It).y ?? ""}px`
        })), z(U, Q);
      };
      Ce(tn, (U) => {
        a(It) && U(Mi);
      });
    }
    z(n, Te), Et();
  }
  Qt([
    "click"
  ]);
  var Fy = Jn('<rect height="1"></rect>'), Ny = Jn('<svg class="svg-pointer svelte-psqoir" data-part="pointer" aria-hidden="true" shape-rendering="crispEdges"></svg>');
  function Dy(n, e) {
    Tt(e, true);
    let t = St(e, "hotX", 3, 0), r = St(e, "hotY", 3, 0), i = St(e, "at", 19, () => ({
      x: 0,
      y: 0
    })), o = St(e, "scale", 3, 1), c = St(e, "dark", 3, "#000"), d = St(e, "light", 3, "#fff"), h = K(Ft(i().x)), f = K(Ft(i().y));
    const b = se(() => {
      const v = [];
      return e.rows.forEach((T, M) => {
        let E = 0;
        for (; E < T.length; ) {
          const R = T[E];
          if (R !== "X" && R !== ".") {
            E++;
            continue;
          }
          let x = E;
          for (; x < T.length && T[x] === R; ) x++;
          v.push({
            x: E,
            y: M,
            w: x - E,
            dark: R === "X"
          }), E = x;
        }
      }), v;
    }), w = se(() => Math.max(...e.rows.map((v) => v.length)));
    function g(v) {
      O(h, v.clientX, true), O(f, v.clientY, true);
    }
    var _ = Ny();
    Sn("pointermove", Ar, g), Sn("pointerdown", Ar, g);
    let S;
    ct(_, 21, () => a(b), Os, (v, T) => {
      var M = Fy();
      ae(() => {
        he(M, "x", a(T).x), he(M, "y", a(T).y), he(M, "width", a(T).w), he(M, "fill", a(T).dark ? c() : d());
      }), z(v, M);
    }), P(_), ae(() => {
      he(_, "width", a(w) * o()), he(_, "height", e.rows.length * o()), he(_, "viewBox", `0 0 ${a(w) ?? ""} ${e.rows.length ?? ""}`), S = Ct(_, "", S, {
        left: `${a(h) - t() * o()}px`,
        top: `${a(f) - r() * o()}px`
      });
    }), z(n, _), Et();
  }
  function mr(n) {
    const e = rs[n];
    return {
      label: e.label,
      about: e.disabled ? `${e.label}: not yet` : `${e.label}, ${al(e)}`,
      action: n,
      ...e.disabled ? {
        disabled: true
      } : {}
    };
  }
  const sa = (n) => ((90 - n) % 360 + 360) % 360;
  function Uy() {
    const n = qi({
      count: 6,
      first: sa(270),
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
    ].map(mr)), e = qi({
      count: 6,
      first: sa(270),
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
    ].map(mr));
    return qi({
      count: 8,
      first: sa(0),
      clockwise: false,
      label: "Tools",
      note: "Point at a tool, let go"
    }, [
      mr("road"),
      mr("bulldoze"),
      {
        label: "Zone",
        about: "Zones, police, fire, query",
        submenu: n
      },
      mr("wire"),
      mr("rail"),
      mr("chalk"),
      {
        label: "Build",
        about: "Power, ports, stadium, park",
        submenu: e
      },
      mr("eraser")
    ]);
  }
  const Tr = Ft({
    open: 0,
    x: 0,
    y: 0
  });
  if (typeof window < "u") {
    const n = (e) => {
      Tr.x = e.clientX, Tr.y = e.clientY;
    };
    addEventListener("pointermove", n, {
      capture: true,
      passive: true
    }), addEventListener("pointerdown", n, {
      capture: true,
      passive: true
    });
  }
  function wl() {
    return cr(() => Tr.open++), () => {
      cr(() => Tr.open = Math.max(0, Tr.open - 1));
    };
  }
  const bl = typeof location > "u" ? false : new URLSearchParams(location.search).get("lock") !== "0", By = new Intl.NumberFormat("en-US", {
    maximumFractionDigits: 0
  }), id = new Intl.NumberFormat("en-US", {
    maximumFractionDigits: 0
  }), br = (n) => (n < 0 ? "-$" : "$") + By.format(Math.abs(n)), Xi = (n) => id.format(n), Dc = (n) => (n > 0 ? "+" : "") + id.format(n), $y = [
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
  ], _l = (n, e) => `${$y[n] ?? ""} ${e}`;
  var Wy = ne('<p class="waiting svelte-16u5g1o" role="status">The year is waiting for its budget.</p>'), zy = ne('<div class="service indent svelte-16u5g1o"><label class="slider svelte-16u5g1o"><span class="name svelte-16u5g1o"> </span> <input type="range" min="0" max="100" step="1" class="svelte-16u5g1o"/> <span class="num svelte-16u5g1o"> </span></label> <div class="detail svelte-16u5g1o"> </div></div>'), Hy = ne('<button type="button" class="svelte-16u5g1o">Cancel</button>'), Vy = ne('<div data-panel-body="budget"><!> <section class="group"><h3 class="group-title">Taxes</h3> <label class="slider indent svelte-16u5g1o"><span class="name svelte-16u5g1o">Tax rate:</span> <input type="range" min="0" max="20" step="1" class="svelte-16u5g1o"/> <span class="num svelte-16u5g1o"> </span></label></section> <section class="group"><h3 class="group-title">Funding</h3> <!></section> <section class="group"><h3 class="group-title">This year</h3> <dl class="rows"><dt>Taxes collected</dt> <dd> </dd> <dt>Cash flow</dt> <dd> </dd> <dt>Previous funds</dt> <dd> </dd> <dt>Current funds</dt> <dd> </dd></dl></section> <div class="controls svelte-16u5g1o"><label class="check svelte-16u5g1o"><input type="checkbox"/> Auto-budget</label> <label class="check svelte-16u5g1o"><input type="checkbox"/> Pause</label></div> <div class="actions svelte-16u5g1o"><!> <button type="button" class="continue svelte-16u5g1o"> </button></div></div>');
  function Yy(n, e) {
    Tt(e, true);
    const t = se(Gv), r = se(() => H.simPaused), i = () => void Dt.dispatch("sim.toggle-pause", {
      source: "panel"
    });
    function o() {
      a(t).waiting && Qu(), H.simPaused && i();
    }
    var c = Vy(), d = I(c);
    {
      var h = (Z) => {
        var $ = Wy();
        z(Z, $);
      };
      Ce(d, (Z) => {
        a(t).waiting && Z(h);
      });
    }
    var f = L(d, 2), b = L(I(f), 2), w = L(I(b), 2);
    Gt(w);
    var g = L(w, 2), _ = I(g);
    P(g), P(b), P(f);
    var S = L(f, 2), v = L(I(S), 2);
    ct(v, 16, () => Ju, (Z) => Z, (Z, $) => {
      const de = se(() => a(t)[$]);
      var xe = zy(), V = I(xe), we = I(V), Oe = I(we);
      P(we);
      var ye = L(we, 2);
      Gt(ye);
      var qe = L(ye, 2), ie = I(qe);
      P(qe), P(V);
      var ke = L(V, 2), Fe = I(ke);
      P(ke), P(xe), ae(($e, Ve, je, It) => {
        oe(Oe, `${Xv[$] ?? ""}:`), Pr(ye, $e), oe(ie, `${Ve ?? ""}%`), oe(Fe, `${je ?? ""} of ${It ?? ""} requested`);
      }, [
        () => Math.round(a(de).percent * 100),
        () => Math.round(a(de).percent * 100),
        () => br(a(de).granted),
        () => br(a(de).requested)
      ]), re("input", ye, ($e) => Zu($, Number($e.currentTarget.value) / 100)), z(Z, xe);
    }), P(S);
    var T = L(S, 2), M = L(I(T), 2), E = L(I(M), 2), R = I(E, true);
    P(E);
    var x = L(E, 4);
    let C;
    var D = I(x, true);
    P(x);
    var j = L(x, 4), W = I(j, true);
    P(j);
    var te = L(j, 4), ue = I(te, true);
    P(te), P(M), P(T);
    var X = L(T, 2), G = I(X), le = I(G);
    Gt(le), Cn(), P(G);
    var pe = L(G, 2), ge = I(pe);
    Gt(ge), Cn(), P(pe), P(X);
    var Re = L(X, 2), _e = I(Re);
    {
      var Pe = (Z) => {
        var $ = Hy();
        re("click", $, function(...de) {
          Zv == null ? void 0 : Zv.apply(this, de);
        }), z(Z, $);
      };
      Ce(_e, (Z) => {
        a(t).waiting && Z(Pe);
      });
    }
    var Se = L(_e, 2), Ie = I(Se, true);
    P(Se), P(Re), P(c), ae((Z, $, de, xe) => {
      Pr(w, a(t).tax), oe(_, `${a(t).tax ?? ""}%`), oe(R, Z), C = ht(x, 1, "", null, C, {
        negative: a(t).cashFlow < 0,
        positive: a(t).cashFlow > 0
      }), oe(D, $), oe(W, de), oe(ue, xe), Ln(le, a(t).auto), Ln(ge, a(r)), Se.disabled = !a(r) && !a(t).waiting, oe(Ie, a(t).waiting ? "Accept and continue" : "Continue");
    }, [
      () => br(a(t).collected),
      () => br(a(t).cashFlow),
      () => br(a(t).previous),
      () => br(a(t).current)
    ]), re("input", w, (Z) => gl(Number(Z.currentTarget.value))), re("change", le, (Z) => Kv(Z.currentTarget.checked)), re("change", ge, i), re("click", Se, o), z(n, c), Et();
  }
  Qt([
    "input",
    "change",
    "click"
  ]);
  const hi = "/tmp/micropolis-scratch.cty";
  function sd(n) {
    const e = n.FS;
    if (!e) throw new Error("the engine was built without its file system exported (makefile EXPORTED_RUNTIME_METHODS)");
    try {
      e.mkdir("/tmp");
    } catch {
    }
    return e;
  }
  function Us(n, e) {
    const t = sd(n);
    if (!e.saveFile(hi)) throw new Error("the engine could not save the city");
    const r = t.readFile(hi).slice();
    return t.unlink(hi), r;
  }
  function Va(n, e, t) {
    const r = sd(n);
    r.writeFile(hi, t);
    const i = e.loadCity(hi);
    return r.unlink(hi), i;
  }
  const qy = "micropolis", io = "cities";
  function jy() {
    return new Promise((n, e) => {
      const t = indexedDB.open(qy, 1);
      t.onupgradeneeded = () => {
        t.result.objectStoreNames.contains(io) || t.result.createObjectStore(io, {
          keyPath: "id"
        });
      }, t.onsuccess = () => n(t.result), t.onerror = () => e(t.error);
    });
  }
  async function po(n, e) {
    const t = await jy();
    try {
      return await new Promise((r, i) => {
        const o = e(t.transaction(io, n).objectStore(io));
        o.onsuccess = () => r(o.result), o.onerror = () => i(o.error);
      });
    } finally {
      t.close();
    }
  }
  async function Xy() {
    return (await po("readonly", (e) => e.getAll())).map(({ bytes: e, game: t, ...r }) => r).sort((e, t) => t.savedAt - e.savedAt);
  }
  async function Gy(n) {
    const e = {
      ...n,
      id: n.id ?? crypto.randomUUID(),
      savedAt: Date.now()
    };
    await po("readwrite", (o) => o.put(e));
    const { bytes: t, game: r, ...i } = e;
    return i;
  }
  async function oa(n) {
    return po("readonly", (e) => e.get(n));
  }
  async function Ky(n) {
    await po("readwrite", (e) => e.delete(n));
  }
  function As(n, e) {
    const t = URL.createObjectURL(new Blob([
      n
    ], {
      type: "application/octet-stream"
    })), r = document.createElement("a");
    r.href = t, r.download = e, r.click(), setTimeout(() => URL.revokeObjectURL(t), 1e3);
  }
  const Jy = (n) => `${n.trim().replace(/[^A-Za-z0-9]+/g, "-").replace(/^-|-$/g, "") || "city"}.cty`, Sl = Symbol.for("yaml.alias"), Ya = Symbol.for("yaml.document"), Er = Symbol.for("yaml.map"), od = Symbol.for("yaml.pair"), tr = Symbol.for("yaml.scalar"), xi = Symbol.for("yaml.seq"), zn = Symbol.for("yaml.node.type"), Ti = (n) => !!n && typeof n == "object" && n[zn] === Sl, os = (n) => !!n && typeof n == "object" && n[zn] === Ya, as = (n) => !!n && typeof n == "object" && n[zn] === Er, Zt = (n) => !!n && typeof n == "object" && n[zn] === od, Ut = (n) => !!n && typeof n == "object" && n[zn] === tr, ls = (n) => !!n && typeof n == "object" && n[zn] === xi;
  function Kt(n) {
    if (n && typeof n == "object") switch (n[zn]) {
      case Er:
      case xi:
        return true;
    }
    return false;
  }
  function Jt(n) {
    if (n && typeof n == "object") switch (n[zn]) {
      case Sl:
      case Er:
      case tr:
      case xi:
        return true;
    }
    return false;
  }
  const ad = (n) => (Ut(n) || Kt(n)) && !!n.anchor, Dr = Symbol("break visit"), Zy = Symbol("skip children"), Gi = Symbol("remove node");
  function Ei(n, e) {
    const t = Qy(e);
    os(n) ? ai(null, n.contents, t, Object.freeze([
      n
    ])) === Gi && (n.contents = null) : ai(null, n, t, Object.freeze([]));
  }
  Ei.BREAK = Dr;
  Ei.SKIP = Zy;
  Ei.REMOVE = Gi;
  function ai(n, e, t, r) {
    const i = e0(n, e, t, r);
    if (Jt(i) || Zt(i)) return t0(n, r, i), ai(n, i, t, r);
    if (typeof i != "symbol") {
      if (Kt(e)) {
        r = Object.freeze(r.concat(e));
        for (let o = 0; o < e.items.length; ++o) {
          const c = ai(o, e.items[o], t, r);
          if (typeof c == "number") o = c - 1;
          else {
            if (c === Dr) return Dr;
            c === Gi && (e.items.splice(o, 1), o -= 1);
          }
        }
      } else if (Zt(e)) {
        r = Object.freeze(r.concat(e));
        const o = ai("key", e.key, t, r);
        if (o === Dr) return Dr;
        o === Gi && (e.key = null);
        const c = ai("value", e.value, t, r);
        if (c === Dr) return Dr;
        c === Gi && (e.value = null);
      }
    }
    return i;
  }
  function Qy(n) {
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
  function e0(n, e, t, r) {
    var _a2, _b2, _c2, _d2, _e;
    if (typeof t == "function") return t(n, e, r);
    if (as(e)) return (_a2 = t.Map) == null ? void 0 : _a2.call(t, n, e, r);
    if (ls(e)) return (_b2 = t.Seq) == null ? void 0 : _b2.call(t, n, e, r);
    if (Zt(e)) return (_c2 = t.Pair) == null ? void 0 : _c2.call(t, n, e, r);
    if (Ut(e)) return (_d2 = t.Scalar) == null ? void 0 : _d2.call(t, n, e, r);
    if (Ti(e)) return (_e = t.Alias) == null ? void 0 : _e.call(t, n, e, r);
  }
  function t0(n, e, t) {
    const r = e[e.length - 1];
    if (Kt(r)) r.items[n] = t;
    else if (Zt(r)) n === "key" ? r.key = t : r.value = t;
    else if (os(r)) r.contents = t;
    else {
      const i = Ti(r) ? "alias" : "scalar";
      throw new Error(`Cannot replace node with ${i} parent`);
    }
  }
  const n0 = {
    "!": "%21",
    ",": "%2C",
    "[": "%5B",
    "]": "%5D",
    "{": "%7B",
    "}": "%7D"
  }, r0 = (n) => n.replace(/[!,[\]{}]/g, (e) => n0[e]);
  class _n {
    constructor(e, t) {
      this.docStart = null, this.docEnd = false, this.yaml = Object.assign({}, _n.defaultYaml, e), this.tags = Object.assign({}, _n.defaultTags, t);
    }
    clone() {
      const e = new _n(this.yaml, this.tags);
      return e.docStart = this.docStart, e;
    }
    atDocument() {
      const e = new _n(this.yaml, this.tags);
      switch (this.yaml.version) {
        case "1.1":
          this.atNextDocument = true;
          break;
        case "1.2":
          this.atNextDocument = false, this.yaml = {
            explicit: _n.defaultYaml.explicit,
            version: "1.2"
          }, this.tags = Object.assign({}, _n.defaultTags);
          break;
      }
      return e;
    }
    add(e, t) {
      this.atNextDocument && (this.yaml = {
        explicit: _n.defaultYaml.explicit,
        version: "1.1"
      }, this.tags = Object.assign({}, _n.defaultTags), this.atNextDocument = false);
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
      for (const [t, r] of Object.entries(this.tags)) if (e.startsWith(r)) return t + r0(e.substring(r.length));
      return e[0] === "!" ? e : `!<${e}>`;
    }
    toString(e) {
      const t = this.yaml.explicit ? [
        `%YAML ${this.yaml.version || "1.2"}`
      ] : [], r = Object.entries(this.tags);
      let i;
      if (e && r.length > 0 && Jt(e.contents)) {
        const o = {};
        Ei(e.contents, (c, d) => {
          Jt(d) && d.tag && (o[d.tag] = true);
        }), i = Object.keys(o);
      } else i = [];
      for (const [o, c] of r) o === "!!" && c === "tag:yaml.org,2002:" || (!e || i.some((d) => d.startsWith(c))) && t.push(`%TAG ${o} ${c}`);
      return t.join(`
`);
    }
  }
  _n.defaultYaml = {
    explicit: false,
    version: "1.2"
  };
  _n.defaultTags = {
    "!!": "tag:yaml.org,2002:"
  };
  function ld(n) {
    if (/[\x00-\x19\s,[\]{}]/.test(n)) {
      const t = `Anchor must not contain whitespace or control characters: ${JSON.stringify(n)}`;
      throw new Error(t);
    }
    return true;
  }
  function cd(n) {
    const e = /* @__PURE__ */ new Set();
    return Ei(n, {
      Value(t, r) {
        r.anchor && e.add(r.anchor);
      }
    }), e;
  }
  function ud(n, e) {
    for (let t = 1; ; ++t) {
      const r = `${n}${t}`;
      if (!e.has(r)) return r;
    }
  }
  function i0(n, e) {
    const t = [], r = /* @__PURE__ */ new Map();
    let i = null;
    return {
      onAnchor: (o) => {
        t.push(o), i ?? (i = cd(n));
        const c = ud(e, i);
        return i.add(c), c;
      },
      setAnchors: () => {
        for (const o of t) {
          const c = r.get(o);
          if (typeof c == "object" && c.anchor && (Ut(c.node) || Kt(c.node))) c.node.anchor = c.anchor;
          else {
            const d = new Error("Failed to resolve repeated object (this should not happen)");
            throw d.source = o, d;
          }
        }
      },
      sourceObjects: r
    };
  }
  function li(n, e, t, r) {
    if (r && typeof r == "object") if (Array.isArray(r)) for (let i = 0, o = r.length; i < o; ++i) {
      const c = r[i], d = li(n, r, String(i), c);
      d === void 0 ? delete r[i] : d !== c && (r[i] = d);
    }
    else if (r instanceof Map) for (const i of Array.from(r.keys())) {
      const o = r.get(i), c = li(n, r, i, o);
      c === void 0 ? r.delete(i) : c !== o && r.set(i, c);
    }
    else if (r instanceof Set) for (const i of Array.from(r)) {
      const o = li(n, r, i, i);
      o === void 0 ? r.delete(i) : o !== i && (r.delete(i), r.add(o));
    }
    else for (const [i, o] of Object.entries(r)) {
      const c = li(n, r, i, o);
      c === void 0 ? delete r[i] : c !== o && (r[i] = c);
    }
    return n.call(e, t, r);
  }
  function Wn(n, e, t) {
    if (Array.isArray(n)) return n.map((r, i) => Wn(r, String(i), t));
    if (n && typeof n.toJSON == "function") {
      if (!t || !ad(n)) return n.toJSON(e, t);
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
  class kl {
    constructor(e) {
      Object.defineProperty(this, zn, {
        value: e
      });
    }
    clone() {
      const e = Object.create(Object.getPrototypeOf(this), Object.getOwnPropertyDescriptors(this));
      return this.range && (e.range = this.range.slice()), e;
    }
    toJS(e, { mapAsMap: t, maxAliasCount: r, onAnchor: i, reviver: o } = {}) {
      if (!os(e)) throw new TypeError("A document argument is required");
      const c = {
        anchors: /* @__PURE__ */ new Map(),
        doc: e,
        keep: true,
        mapAsMap: t === true,
        mapKeyWarned: false,
        maxAliasCount: typeof r == "number" ? r : 100
      }, d = Wn(this, "", c);
      if (typeof i == "function") for (const { count: h, res: f } of c.anchors.values()) i(f, h);
      return typeof o == "function" ? li(o, {
        "": d
      }, "", d) : d;
    }
  }
  class xl extends kl {
    constructor(e) {
      super(Sl), this.source = e, Object.defineProperty(this, "tag", {
        set() {
          throw new Error("Alias nodes cannot have tags");
        }
      });
    }
    resolve(e, t) {
      if ((t == null ? void 0 : t.maxAliasCount) === 0) throw new ReferenceError("Alias resolution is disabled");
      let r;
      (t == null ? void 0 : t.aliasResolveCache) ? r = t.aliasResolveCache : (r = [], Ei(e, {
        Node: (o, c) => {
          (Ti(c) || ad(c)) && r.push(c);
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
      if (d || (Wn(c, null, t), d = r.get(c)), (d == null ? void 0 : d.res) === void 0) {
        const h = "This should not happen: Alias anchor was not resolved?";
        throw new ReferenceError(h);
      }
      if (o >= 0 && (d.count += 1, d.aliasCount === 0 && (d.aliasCount = Bs(i, c, r)), d.count * d.aliasCount > o)) {
        const h = "Excessive alias count indicates a resource exhaustion attack";
        throw new ReferenceError(h);
      }
      return d.res;
    }
    toString(e, t, r) {
      const i = `*${this.source}`;
      if (e) {
        if (ld(this.source), e.options.verifyAliasOrder && !e.anchors.has(this.source)) {
          const o = `Unresolved alias (the anchor must be set before the alias): ${this.source}`;
          throw new Error(o);
        }
        if (e.implicitKey) return `${i} `;
      }
      return i;
    }
  }
  function Bs(n, e, t) {
    if (Ti(e)) {
      const r = e.resolve(n), i = t && r && t.get(r);
      return i ? i.count * i.aliasCount : 0;
    } else if (Kt(e)) {
      let r = 0;
      for (const i of e.items) {
        const o = Bs(n, i, t);
        o > r && (r = o);
      }
      return r;
    } else if (Zt(e)) {
      const r = Bs(n, e.key, t), i = Bs(n, e.value, t);
      return Math.max(r, i);
    }
    return 1;
  }
  const dd = (n) => !n || typeof n != "function" && typeof n != "object";
  class Xe extends kl {
    constructor(e) {
      super(tr), this.value = e;
    }
    toJSON(e, t) {
      return (t == null ? void 0 : t.keep) ? this.value : Wn(this.value, e, t);
    }
    toString() {
      return String(this.value);
    }
  }
  Xe.BLOCK_FOLDED = "BLOCK_FOLDED";
  Xe.BLOCK_LITERAL = "BLOCK_LITERAL";
  Xe.PLAIN = "PLAIN";
  Xe.QUOTE_DOUBLE = "QUOTE_DOUBLE";
  Xe.QUOTE_SINGLE = "QUOTE_SINGLE";
  const s0 = "tag:yaml.org,2002:";
  function o0(n, e, t) {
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
  function es(n, e, t) {
    var _a2, _b2, _c2;
    if (os(n) && (n = n.contents), Jt(n)) return n;
    if (Zt(n)) {
      const w = (_b2 = (_a2 = t.schema[Er]).createNode) == null ? void 0 : _b2.call(_a2, t.schema, null, t);
      return w.items.push(n), w;
    }
    (n instanceof String || n instanceof Number || n instanceof Boolean || typeof BigInt < "u" && n instanceof BigInt) && (n = n.valueOf());
    const { aliasDuplicateObjects: r, onAnchor: i, onTagObj: o, schema: c, sourceObjects: d } = t;
    let h;
    if (r && n && typeof n == "object") {
      if (h = d.get(n), h) return h.anchor ?? (h.anchor = i(n)), new xl(h.anchor);
      h = {
        anchor: null,
        node: null
      }, d.set(n, h);
    }
    (e == null ? void 0 : e.startsWith("!!")) && (e = s0 + e.slice(2));
    let f = o0(n, e, c.tags);
    if (!f) {
      if (n && typeof n.toJSON == "function" && (n = n.toJSON()), !n || typeof n != "object") {
        const w = new Xe(n);
        return h && (h.node = w), w;
      }
      f = n instanceof Map ? c[Er] : Symbol.iterator in Object(n) ? c[xi] : c[Er];
    }
    o && (o(f), delete t.onTagObj);
    const b = (f == null ? void 0 : f.createNode) ? f.createNode(t.schema, n, t) : typeof ((_c2 = f == null ? void 0 : f.nodeClass) == null ? void 0 : _c2.from) == "function" ? f.nodeClass.from(t.schema, n, t) : new Xe(n);
    return e ? b.tag = e : f.default || (b.tag = f.tag), h && (h.node = b), b;
  }
  function so(n, e, t) {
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
    return es(r, void 0, {
      aliasDuplicateObjects: false,
      keepUndefined: false,
      onAnchor: () => {
        throw new Error("This should not happen, please report a bug.");
      },
      schema: n,
      sourceObjects: /* @__PURE__ */ new Map()
    });
  }
  const $i = (n) => n == null || typeof n == "object" && !!n[Symbol.iterator]().next().done;
  class fd extends kl {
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
      return e && (t.schema = e), t.items = t.items.map((r) => Jt(r) || Zt(r) ? r.clone(e) : r), this.range && (t.range = this.range.slice()), t;
    }
    addIn(e, t) {
      if ($i(e)) this.add(t);
      else {
        const [r, ...i] = e, o = this.get(r, true);
        if (Kt(o)) o.addIn(i, t);
        else if (o === void 0 && this.schema) this.set(r, so(this.schema, i, t));
        else throw new Error(`Expected YAML collection at ${r}. Remaining path: ${i}`);
      }
    }
    deleteIn(e) {
      const [t, ...r] = e;
      if (r.length === 0) return this.delete(t);
      const i = this.get(t, true);
      if (Kt(i)) return i.deleteIn(r);
      throw new Error(`Expected YAML collection at ${t}. Remaining path: ${r}`);
    }
    getIn(e, t) {
      const [r, ...i] = e, o = this.get(r, true);
      return i.length === 0 ? !t && Ut(o) ? o.value : o : Kt(o) ? o.getIn(i, t) : void 0;
    }
    hasAllNullValues(e) {
      return this.items.every((t) => {
        if (!Zt(t)) return false;
        const r = t.value;
        return r == null || e && Ut(r) && r.value == null && !r.commentBefore && !r.comment && !r.tag;
      });
    }
    hasIn(e) {
      const [t, ...r] = e;
      if (r.length === 0) return this.has(t);
      const i = this.get(t, true);
      return Kt(i) ? i.hasIn(r) : false;
    }
    setIn(e, t) {
      const [r, ...i] = e;
      if (i.length === 0) this.set(r, t);
      else {
        const o = this.get(r, true);
        if (Kt(o)) o.setIn(i, t);
        else if (o === void 0 && this.schema) this.set(r, so(this.schema, i, t));
        else throw new Error(`Expected YAML collection at ${r}. Remaining path: ${i}`);
      }
    }
  }
  const a0 = (n) => n.replace(/^(?!$)(?: $)?/gm, "#");
  function sr(n, e) {
    return /^\n+$/.test(n) ? n.substring(1) : e ? n.replace(/^(?! *$)/gm, e) : n;
  }
  const Br = (n, e, t) => n.endsWith(`
`) ? sr(t, e) : t.includes(`
`) ? `
` + sr(t, e) : (n.endsWith(" ") ? "" : " ") + t, hd = "flow", qa = "block", $s = "quoted";
  function mo(n, e, t = "flow", { indentAtStart: r, lineWidth: i = 80, minContentWidth: o = 20, onFold: c, onOverflow: d } = {}) {
    if (!i || i < 0) return n;
    i < o && (o = 0);
    const h = Math.max(1 + o, 1 + i - e.length);
    if (n.length <= h) return n;
    const f = [], b = {};
    let w = i - e.length;
    typeof r == "number" && (r > i - Math.max(2, o) ? f.push(0) : w = i - r);
    let g, _, S = false, v = -1, T = -1, M = -1;
    t === qa && (v = Uc(n, v, e.length), v !== -1 && (w = v + h));
    for (let R; R = n[v += 1]; ) {
      if (t === $s && R === "\\") {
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
      if (R === `
`) t === qa && (v = Uc(n, v, e.length)), w = v + e.length + h, g = void 0;
      else {
        if (R === " " && _ && _ !== " " && _ !== `
` && _ !== "	") {
          const x = n[v + 1];
          x && x !== " " && x !== `
` && x !== "	" && (g = v);
        }
        if (v >= w) if (g) f.push(g), w = g + h, g = void 0;
        else if (t === $s) {
          for (; _ === " " || _ === "	"; ) _ = R, R = n[v += 1], S = true;
          const x = v > M + 1 ? v - 2 : T - 1;
          if (b[x]) return n;
          f.push(x), b[x] = true, w = x + h, g = void 0;
        } else S = true;
      }
      _ = R;
    }
    if (S && d && d(), f.length === 0) return n;
    c && c();
    let E = n.slice(0, f[0]);
    for (let R = 0; R < f.length; ++R) {
      const x = f[R], C = f[R + 1] || n.length;
      x === 0 ? E = `
${e}${n.slice(0, C)}` : (t === $s && b[x] && (E += `${n[x]}\\`), E += `
${e}${n.slice(x + 1, C)}`);
    }
    return E;
  }
  function Uc(n, e, t) {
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
  const go = (n, e) => ({
    indentAtStart: e ? n.indent.length : n.indentAtStart,
    lineWidth: n.options.lineWidth,
    minContentWidth: n.options.minContentWidth
  }), vo = (n) => /^(%|---|\.\.\.)/m.test(n);
  function l0(n, e, t) {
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
  function Ki(n, e) {
    const t = JSON.stringify(n);
    if (e.options.doubleQuotedAsJSON) return t;
    const { implicitKey: r } = e, i = e.options.doubleQuotedMinMultiLineLength, o = e.indent || (vo(n) ? "  " : "");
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
    return c = d ? c + t.slice(d) : t, r ? c : mo(c, o, $s, go(e, false));
  }
  function ja(n, e) {
    if (e.options.singleQuote === false || e.implicitKey && n.includes(`
`) || /[ \t]\n|\n[ \t]/.test(n)) return Ki(n, e);
    const t = e.indent || (vo(n) ? "  " : ""), r = "'" + n.replace(/'/g, "''").replace(/\n+/g, `$&
${t}`) + "'";
    return e.implicitKey ? r : mo(r, t, hd, go(e, false));
  }
  function ci(n, e) {
    const { singleQuote: t } = e.options;
    let r;
    if (t === false) r = Ki;
    else {
      const i = n.includes('"'), o = n.includes("'");
      i && !o ? r = ja : o && !i ? r = Ki : r = t ? ja : Ki;
    }
    return r(n, e);
  }
  let Xa;
  try {
    Xa = new RegExp(`(^|(?<!
))
+(?!
|$)`, "g");
  } catch {
    Xa = /\n+(?!\n|$)/g;
  }
  function Ws({ comment: n, type: e, value: t }, r, i, o) {
    const { blockQuote: c, commentString: d, lineWidth: h } = r.options;
    if (!c || /\n[\t ]+$/.test(t)) return ci(t, r);
    const f = r.indent || (r.forceBlockIndent || vo(t) ? "  " : ""), b = c === "literal" ? true : c === "folded" || e === Xe.BLOCK_FOLDED ? false : e === Xe.BLOCK_LITERAL ? true : !l0(t, h, f.length);
    if (!t) return b ? `|
` : `>
`;
    let w, g;
    for (g = t.length; g > 0; --g) {
      const C = t[g - 1];
      if (C !== `
` && C !== "	" && C !== " ") break;
    }
    let _ = t.substring(g);
    const S = _.indexOf(`
`);
    S === -1 ? w = "-" : t === _ || S !== _.length - 1 ? (w = "+", o && o()) : w = "", _ && (t = t.slice(0, -_.length), _[_.length - 1] === `
` && (_ = _.slice(0, -1)), _ = _.replace(Xa, `$&${f}`));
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
    let x = (v ? f ? "2" : "1" : "") + w;
    if (n && (x += " " + d(n.replace(/ ?[\r\n]+/g, " ")), i && i()), !b) {
      const C = t.replace(/\n+/g, `
$&`).replace(/(?:^|\n)([\t ].*)(?:([\n\t ]*)\n(?![\n\t ]))?/g, "$1$2").replace(/\n+/g, `$&${f}`);
      let D = false;
      const j = go(r, true);
      c !== "folded" && e !== Xe.BLOCK_FOLDED && (j.onOverflow = () => {
        D = true;
      });
      const W = mo(`${E}${C}${_}`, f, qa, j);
      if (!D) return `>${x}
${f}${W}`;
    }
    return t = t.replace(/\n+/g, `$&${f}`), `|${x}
${f}${E}${t}${_}`;
  }
  function c0(n, e, t, r) {
    const { type: i, value: o } = n, { actualString: c, implicitKey: d, indent: h, indentStep: f, inFlow: b } = e;
    if (d && o.includes(`
`) || b && /[[\]{},]/.test(o)) return ci(o, e);
    if (/^[\n\t ,[\]{}#&*!|>'"%@`]|^[?-]$|^[?-][ \t]|[\n:][ \t]|[ \t]\n|[\n\t ]#|[\n\t :]$/.test(o)) return d || b || !o.includes(`
`) ? ci(o, e) : Ws(n, e, t, r);
    if (!d && !b && i !== Xe.PLAIN && o.includes(`
`)) return Ws(n, e, t, r);
    if (vo(o)) {
      if (h === "") return e.forceBlockIndent = true, Ws(n, e, t, r);
      if (d && h === f) return ci(o, e);
    }
    const w = o.replace(/\n+/g, `$&
${h}`);
    if (c) {
      const g = (v) => {
        var _a2;
        return v.default && v.tag !== "tag:yaml.org,2002:str" && ((_a2 = v.test) == null ? void 0 : _a2.test(w));
      }, { compat: _, tags: S } = e.doc.schema;
      if (S.some(g) || (_ == null ? void 0 : _.some(g))) return ci(o, e);
    }
    return d ? w : mo(w, h, hd, go(e, false));
  }
  function Tl(n, e, t, r) {
    const { implicitKey: i, inFlow: o } = e, c = typeof n.value == "string" ? n : Object.assign({}, n, {
      value: String(n.value)
    });
    let { type: d } = n;
    d !== Xe.QUOTE_DOUBLE && /[\x00-\x08\x0b-\x1f\x7f-\x9f\u{D800}-\u{DFFF}]/u.test(c.value) && (d = Xe.QUOTE_DOUBLE);
    const h = (b) => {
      switch (b) {
        case Xe.BLOCK_FOLDED:
        case Xe.BLOCK_LITERAL:
          return i || o ? ci(c.value, e) : Ws(c, e, t, r);
        case Xe.QUOTE_DOUBLE:
          return Ki(c.value, e);
        case Xe.QUOTE_SINGLE:
          return ja(c.value, e);
        case Xe.PLAIN:
          return c0(c, e, t, r);
        default:
          return null;
      }
    };
    let f = h(d);
    if (f === null) {
      const { defaultKeyType: b, defaultStringType: w } = e.options, g = i && b || w;
      if (f = h(g), f === null) throw new Error(`Unsupported default string type ${g}`);
    }
    return f;
  }
  function pd(n, e) {
    const t = Object.assign({
      blockQuote: true,
      commentString: a0,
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
  function u0(n, e) {
    var _a2;
    if (e.tag) {
      const i = n.filter((o) => o.tag === e.tag);
      if (i.length > 0) return i.find((o) => o.format === e.format) ?? i[0];
    }
    let t, r;
    if (Ut(e)) {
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
  function d0(n, e, { anchors: t, doc: r }) {
    if (!r.directives) return "";
    const i = [], o = (Ut(n) || Kt(n)) && n.anchor;
    o && ld(o) && (t.add(o), i.push(`&${o}`));
    const c = n.tag ?? (e.default ? null : e.tag);
    return c && i.push(r.directives.tagString(c)), i.join(" ");
  }
  function bi(n, e, t, r) {
    var _a2;
    if (Zt(n)) return n.toString(e, t, r);
    if (Ti(n)) {
      if (e.doc.directives) return n.toString(e);
      if ((_a2 = e.resolvedAliases) == null ? void 0 : _a2.has(n)) throw new TypeError("Cannot stringify circular structure without alias nodes");
      e.resolvedAliases ? e.resolvedAliases.add(n) : e.resolvedAliases = /* @__PURE__ */ new Set([
        n
      ]), n = n.resolve(e.doc);
    }
    let i;
    const o = Jt(n) ? n : e.doc.createNode(n, {
      onTagObj: (h) => i = h
    });
    i ?? (i = u0(e.doc.schema.tags, o));
    const c = d0(o, i, e);
    c.length > 0 && (e.indentAtStart = (e.indentAtStart ?? 0) + c.length + 1);
    const d = typeof i.stringify == "function" ? i.stringify(o, e, t, r) : Ut(o) ? Tl(o, e, t, r) : o.toString(e, t, r);
    return c ? Ut(o) || d[0] === "{" || d[0] === "[" ? `${c} ${d}` : `${c}
${e.indent}${d}` : d;
  }
  function f0({ key: n, value: e }, t, r, i) {
    const { allNullValues: o, doc: c, indent: d, indentStep: h, options: { commentString: f, indentSeq: b, simpleKeys: w } } = t;
    let g = Jt(n) && n.comment || null;
    if (w) {
      if (g) throw new Error("With simple keys, key nodes cannot have comments");
      if (Kt(n) || !Jt(n) && typeof n == "object") {
        const j = "With simple keys, collection cannot be used as a key value";
        throw new Error(j);
      }
    }
    let _ = !w && (!n || g && e == null && !t.inFlow || Kt(n) || (Ut(n) ? n.type === Xe.BLOCK_FOLDED || n.type === Xe.BLOCK_LITERAL : typeof n == "object"));
    t = Object.assign({}, t, {
      allNullValues: false,
      implicitKey: !_ && (w || !o),
      indent: d + h
    });
    let S = false, v = false, T = bi(n, t, () => S = true, () => v = true);
    if (!_ && !t.inFlow && T.length > 1024) {
      if (w) throw new Error("With simple keys, single line scalar must not span more than 1024 characters");
      _ = true;
    }
    if (t.inFlow) {
      if (o || e == null) return S && r && r(), T === "" ? "?" : _ ? `? ${T}` : T;
    } else if (o && !w || e == null && _) return T = `? ${T}`, g && !S ? T += Br(T, t.indent, f(g)) : v && i && i(), T;
    S && (g = null), _ ? (g && (T += Br(T, t.indent, f(g))), T = `? ${T}
${d}:`) : (T = `${T}:`, g && (T += Br(T, t.indent, f(g))));
    let M, E, R;
    Jt(e) ? (M = !!e.spaceBefore, E = e.commentBefore, R = e.comment) : (M = false, E = null, R = null, e && typeof e == "object" && (e = c.createNode(e))), t.implicitKey = false, !_ && !g && Ut(e) && (t.indentAtStart = T.length + 1), v = false, !b && h.length >= 2 && !t.inFlow && !_ && ls(e) && !e.flow && !e.tag && !e.anchor && (t.indent = t.indent.substring(2));
    let x = false;
    const C = bi(e, t, () => x = true, () => v = true);
    let D = " ";
    if (g || M || E) {
      if (D = M ? `
` : "", E) {
        const j = f(E);
        D += `
${sr(j, t.indent)}`;
      }
      C === "" && !t.inFlow ? D === `
` && R && (D = `

`) : D += `
${t.indent}`;
    } else if (!_ && Kt(e)) {
      const j = C[0], W = C.indexOf(`
`), te = W !== -1, ue = t.inFlow ?? e.flow ?? e.items.length === 0;
      if (te || !ue) {
        let X = false;
        if (te && (j === "&" || j === "!")) {
          let G = C.indexOf(" ");
          j === "&" && G !== -1 && G < W && C[G + 1] === "!" && (G = C.indexOf(" ", G + 1)), (G === -1 || W < G) && (X = true);
        }
        X || (D = `
${t.indent}`);
      }
    } else (C === "" || C[0] === `
`) && (D = "");
    return T += D + C, t.inFlow ? x && r && r() : R && !x ? T += Br(T, t.indent, f(R)) : v && i && i(), T;
  }
  function md(n, e) {
    (n === "debug" || n === "warn") && console.warn(e);
  }
  const Ps = "<<", dr = {
    identify: (n) => n === Ps || typeof n == "symbol" && n.description === Ps,
    default: "key",
    tag: "tag:yaml.org,2002:merge",
    test: /^<<$/,
    resolve: () => Object.assign(new Xe(Symbol(Ps)), {
      addToJSMap: gd
    }),
    stringify: () => Ps
  }, h0 = (n, e) => (dr.identify(e) || Ut(e) && (!e.type || e.type === Xe.PLAIN) && dr.identify(e.value)) && (n == null ? void 0 : n.doc.schema.tags.some((t) => t.tag === dr.tag && t.default));
  function gd(n, e, t) {
    const r = vd(n, t);
    if (ls(r)) for (const i of r.items) aa(n, e, i);
    else if (Array.isArray(r)) for (const i of r) aa(n, e, i);
    else aa(n, e, r);
  }
  function aa(n, e, t) {
    const r = vd(n, t);
    if (!as(r)) throw new Error("Merge sources must be maps or map aliases");
    const i = r.toJSON(null, n, Map);
    for (const [o, c] of i) e instanceof Map ? e.has(o) || e.set(o, c) : e instanceof Set ? e.add(o) : Object.prototype.hasOwnProperty.call(e, o) || Object.defineProperty(e, o, {
      value: c,
      writable: true,
      enumerable: true,
      configurable: true
    });
    return e;
  }
  function vd(n, e) {
    return n && Ti(e) ? e.resolve(n.doc, n) : e;
  }
  function yd(n, e, { key: t, value: r }) {
    if (Jt(t) && t.addToJSMap) t.addToJSMap(n, e, r);
    else if (h0(n, t)) gd(n, e, r);
    else {
      const i = Wn(t, "", n);
      if (e instanceof Map) e.set(i, Wn(r, i, n));
      else if (e instanceof Set) e.add(i);
      else {
        const o = p0(t, i, n), c = Wn(r, o, n);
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
  function p0(n, e, t) {
    if (e === null) return "";
    if (typeof e != "object") return String(e);
    if (Jt(n) && (t == null ? void 0 : t.doc)) {
      const r = pd(t.doc, {});
      r.anchors = /* @__PURE__ */ new Set();
      for (const o of t.anchors.keys()) r.anchors.add(o.anchor);
      r.inFlow = true, r.inStringifyKey = true;
      const i = n.toString(r);
      if (!t.mapKeyWarned) {
        let o = JSON.stringify(i);
        o.length > 40 && (o = o.substring(0, 36) + '..."'), md(t.doc.options.logLevel, `Keys with collection values will be stringified due to JS Object restrictions: ${o}. Set mapAsMap: true to use object keys.`), t.mapKeyWarned = true;
      }
      return i;
    }
    return JSON.stringify(e);
  }
  function El(n, e, t) {
    const r = es(n, void 0, t), i = es(e, void 0, t);
    return new kn(r, i);
  }
  class kn {
    constructor(e, t = null) {
      Object.defineProperty(this, zn, {
        value: od
      }), this.key = e, this.value = t;
    }
    clone(e) {
      let { key: t, value: r } = this;
      return Jt(t) && (t = t.clone(e)), Jt(r) && (r = r.clone(e)), new kn(t, r);
    }
    toJSON(e, t) {
      const r = (t == null ? void 0 : t.mapAsMap) ? /* @__PURE__ */ new Map() : {};
      return yd(t, r, this);
    }
    toString(e, t, r) {
      return (e == null ? void 0 : e.doc) ? f0(this, e, t, r) : JSON.stringify(this);
    }
  }
  function wd(n, e, t) {
    return (e.inFlow ?? n.flow ? g0 : m0)(n, e, t);
  }
  function m0({ comment: n, items: e }, t, { blockItemPrefix: r, flowChars: i, itemIndent: o, onChompKeep: c, onComment: d }) {
    const { indent: h, options: { commentString: f } } = t, b = Object.assign({}, t, {
      indent: o,
      type: null
    });
    let w = false;
    const g = [];
    for (let S = 0; S < e.length; ++S) {
      const v = e[S];
      let T = null;
      if (Jt(v)) !w && v.spaceBefore && g.push(""), oo(t, g, v.commentBefore, w), v.comment && (T = v.comment);
      else if (Zt(v)) {
        const E = Jt(v.key) ? v.key : null;
        E && (!w && E.spaceBefore && g.push(""), oo(t, g, E.commentBefore, w));
      }
      w = false;
      let M = bi(v, b, () => T = null, () => w = true);
      T && (M += Br(M, o, f(T))), w && T && (w = false), g.push(r + M);
    }
    let _;
    if (g.length === 0) _ = i.start + i.end;
    else {
      _ = g[0];
      for (let S = 1; S < g.length; ++S) {
        const v = g[S];
        _ += v ? `
${h}${v}` : `
`;
      }
    }
    return n ? (_ += `
` + sr(f(n), h), d && d()) : w && c && c(), _;
  }
  function g0({ items: n }, e, { flowChars: t, itemIndent: r }) {
    const { indent: i, indentStep: o, flowCollectionPadding: c, options: { commentString: d } } = e;
    r += o;
    const h = Object.assign({}, e, {
      indent: r,
      inFlow: true,
      type: null
    });
    let f = false, b = 0;
    const w = [];
    for (let S = 0; S < n.length; ++S) {
      const v = n[S];
      let T = null;
      if (Jt(v)) v.spaceBefore && w.push(""), oo(e, w, v.commentBefore, false), v.comment && (T = v.comment);
      else if (Zt(v)) {
        const E = Jt(v.key) ? v.key : null;
        E && (E.spaceBefore && w.push(""), oo(e, w, E.commentBefore, false), E.comment && (f = true));
        const R = Jt(v.value) ? v.value : null;
        R ? (R.comment && (T = R.comment), R.commentBefore && (f = true)) : v.value == null && (E == null ? void 0 : E.comment) && (T = E.comment);
      }
      T && (f = true);
      let M = bi(v, h, () => T = null);
      f || (f = w.length > b || M.includes(`
`)), S < n.length - 1 ? M += "," : e.options.trailingComma && (e.options.lineWidth > 0 && (f || (f = w.reduce((E, R) => E + R.length + 2, 2) + (M.length + 2) > e.options.lineWidth)), f && (M += ",")), T && (M += Br(M, r, d(T))), w.push(M), b = w.length;
    }
    const { start: g, end: _ } = t;
    if (w.length === 0) return g + _;
    if (!f) {
      const S = w.reduce((v, T) => v + T.length + 2, 2);
      f = e.options.lineWidth > 0 && S > e.options.lineWidth;
    }
    if (f) {
      let S = g;
      for (const v of w) S += v ? `
${o}${i}${v}` : `
`;
      return `${S}
${i}${_}`;
    } else return `${g}${c}${w.join(" ")}${c}${_}`;
  }
  function oo({ indent: n, options: { commentString: e } }, t, r, i) {
    if (r && i && (r = r.replace(/^\n+/, "")), r) {
      const o = sr(e(r), n);
      t.push(o.trimStart());
    }
  }
  function $r(n, e) {
    const t = Ut(e) ? e.value : e;
    for (const r of n) if (Zt(r) && (r.key === e || r.key === t || Ut(r.key) && r.key.value === t)) return r;
  }
  class $n extends fd {
    static get tagName() {
      return "tag:yaml.org,2002:map";
    }
    constructor(e) {
      super(Er, e), this.items = [];
    }
    static from(e, t, r) {
      const { keepUndefined: i, replacer: o } = r, c = new this(e), d = (h, f) => {
        if (typeof o == "function") f = o.call(t, h, f);
        else if (Array.isArray(o) && !o.includes(h)) return;
        (f !== void 0 || i) && c.items.push(El(h, f, r));
      };
      if (t instanceof Map) for (const [h, f] of t) d(h, f);
      else if (t && typeof t == "object") for (const h of Object.keys(t)) d(h, t[h]);
      return typeof e.sortMapEntries == "function" && c.items.sort(e.sortMapEntries), c;
    }
    add(e, t) {
      var _a2;
      let r;
      Zt(e) ? r = e : !e || typeof e != "object" || !("key" in e) ? r = new kn(e, e == null ? void 0 : e.value) : r = new kn(e.key, e.value);
      const i = $r(this.items, r.key), o = (_a2 = this.schema) == null ? void 0 : _a2.sortMapEntries;
      if (i) {
        if (!t) throw new Error(`Key ${r.key} already set`);
        Ut(i.value) && dd(r.value) ? i.value.value = r.value : i.value = r.value;
      } else if (o) {
        const c = this.items.findIndex((d) => o(r, d) < 0);
        c === -1 ? this.items.push(r) : this.items.splice(c, 0, r);
      } else this.items.push(r);
    }
    delete(e) {
      const t = $r(this.items, e);
      return t ? this.items.splice(this.items.indexOf(t), 1).length > 0 : false;
    }
    get(e, t) {
      var _a2;
      const i = (_a2 = $r(this.items, e)) == null ? void 0 : _a2.value;
      return (!t && Ut(i) ? i.value : i) ?? void 0;
    }
    has(e) {
      return !!$r(this.items, e);
    }
    set(e, t) {
      this.add(new kn(e, t), true);
    }
    toJSON(e, t, r) {
      const i = r ? new r() : (t == null ? void 0 : t.mapAsMap) ? /* @__PURE__ */ new Map() : {};
      (t == null ? void 0 : t.onCreate) && t.onCreate(i);
      for (const o of this.items) yd(t, i, o);
      return i;
    }
    toString(e, t, r) {
      if (!e) return JSON.stringify(this);
      for (const i of this.items) if (!Zt(i)) throw new Error(`Map items must all be pairs; found ${JSON.stringify(i)} instead`);
      return !e.allNullValues && this.hasAllNullValues(false) && (e = Object.assign({}, e, {
        allNullValues: true
      })), wd(this, e, {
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
  const Ai = {
    collection: "map",
    default: true,
    nodeClass: $n,
    tag: "tag:yaml.org,2002:map",
    resolve(n, e) {
      return as(n) || e("Expected a mapping for this tag"), n;
    },
    createNode: (n, e, t) => $n.from(n, e, t)
  };
  class Hr extends fd {
    static get tagName() {
      return "tag:yaml.org,2002:seq";
    }
    constructor(e) {
      super(xi, e), this.items = [];
    }
    add(e) {
      this.items.push(e);
    }
    delete(e) {
      const t = Ms(e);
      return typeof t != "number" ? false : this.items.splice(t, 1).length > 0;
    }
    get(e, t) {
      const r = Ms(e);
      if (typeof r != "number") return;
      const i = this.items[r];
      return !t && Ut(i) ? i.value : i;
    }
    has(e) {
      const t = Ms(e);
      return typeof t == "number" && t < this.items.length;
    }
    set(e, t) {
      const r = Ms(e);
      if (typeof r != "number") throw new Error(`Expected a valid index, not ${e}.`);
      const i = this.items[r];
      Ut(i) && dd(t) ? i.value = t : this.items[r] = t;
    }
    toJSON(e, t) {
      const r = [];
      (t == null ? void 0 : t.onCreate) && t.onCreate(r);
      let i = 0;
      for (const o of this.items) r.push(Wn(o, String(i++), t));
      return r;
    }
    toString(e, t, r) {
      return e ? wd(this, e, {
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
          o.items.push(es(d, void 0, r));
        }
      }
      return o;
    }
  }
  function Ms(n) {
    let e = Ut(n) ? n.value : n;
    return e && typeof e == "string" && (e = Number(e)), typeof e == "number" && Number.isInteger(e) && e >= 0 ? e : null;
  }
  const Pi = {
    collection: "seq",
    default: true,
    nodeClass: Hr,
    tag: "tag:yaml.org,2002:seq",
    resolve(n, e) {
      return ls(n) || e("Expected a sequence for this tag"), n;
    },
    createNode: (n, e, t) => Hr.from(n, e, t)
  }, yo = {
    identify: (n) => typeof n == "string",
    default: true,
    tag: "tag:yaml.org,2002:str",
    resolve: (n) => n,
    stringify(n, e, t, r) {
      return e = Object.assign({
        actualString: true
      }, e), Tl(n, e, t, r);
    }
  }, wo = {
    identify: (n) => n == null,
    createNode: () => new Xe(null),
    default: true,
    tag: "tag:yaml.org,2002:null",
    test: /^(?:~|[Nn]ull|NULL)?$/,
    resolve: () => new Xe(null),
    stringify: ({ source: n }, e) => typeof n == "string" && wo.test.test(n) ? n : e.options.nullStr
  }, Al = {
    identify: (n) => typeof n == "boolean",
    default: true,
    tag: "tag:yaml.org,2002:bool",
    test: /^(?:[Tt]rue|TRUE|[Ff]alse|FALSE)$/,
    resolve: (n) => new Xe(n[0] === "t" || n[0] === "T"),
    stringify({ source: n, value: e }, t) {
      if (n && Al.test.test(n)) {
        const r = n[0] === "t" || n[0] === "T";
        if (e === r) return n;
      }
      return e ? t.options.trueStr : t.options.falseStr;
    }
  };
  function Zn({ format: n, minFractionDigits: e, tag: t, value: r }) {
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
  const bd = {
    identify: (n) => typeof n == "number",
    default: true,
    tag: "tag:yaml.org,2002:float",
    test: /^(?:[-+]?\.(?:inf|Inf|INF)|\.nan|\.NaN|\.NAN)$/,
    resolve: (n) => n.slice(-3).toLowerCase() === "nan" ? NaN : n[0] === "-" ? Number.NEGATIVE_INFINITY : Number.POSITIVE_INFINITY,
    stringify: Zn
  }, _d = {
    identify: (n) => typeof n == "number",
    default: true,
    tag: "tag:yaml.org,2002:float",
    format: "EXP",
    test: /^[-+]?(?:\.[0-9]+|[0-9]+(?:\.[0-9]*)?)[eE][-+]?[0-9]+$/,
    resolve: (n) => parseFloat(n),
    stringify(n) {
      const e = Number(n.value);
      return isFinite(e) ? e.toExponential() : Zn(n);
    }
  }, Sd = {
    identify: (n) => typeof n == "number",
    default: true,
    tag: "tag:yaml.org,2002:float",
    test: /^[-+]?(?:\.[0-9]+|[0-9]+\.[0-9]*)$/,
    resolve(n) {
      const e = new Xe(parseFloat(n)), t = n.indexOf(".");
      return t !== -1 && n[n.length - 1] === "0" && (e.minFractionDigits = n.length - t - 1), e;
    },
    stringify: Zn
  }, bo = (n) => typeof n == "bigint" || Number.isInteger(n), Pl = (n, e, t, { intAsBigInt: r }) => r ? BigInt(n) : parseInt(n.substring(e), t);
  function kd(n, e, t) {
    const { value: r } = n;
    return bo(r) && r >= 0 ? t + r.toString(e) : Zn(n);
  }
  const xd = {
    identify: (n) => bo(n) && n >= 0,
    default: true,
    tag: "tag:yaml.org,2002:int",
    format: "OCT",
    test: /^0o[0-7]+$/,
    resolve: (n, e, t) => Pl(n, 2, 8, t),
    stringify: (n) => kd(n, 8, "0o")
  }, Td = {
    identify: bo,
    default: true,
    tag: "tag:yaml.org,2002:int",
    test: /^[-+]?[0-9]+$/,
    resolve: (n, e, t) => Pl(n, 0, 10, t),
    stringify: Zn
  }, Ed = {
    identify: (n) => bo(n) && n >= 0,
    default: true,
    tag: "tag:yaml.org,2002:int",
    format: "HEX",
    test: /^0x[0-9a-fA-F]+$/,
    resolve: (n, e, t) => Pl(n, 2, 16, t),
    stringify: (n) => kd(n, 16, "0x")
  }, v0 = [
    Ai,
    Pi,
    yo,
    wo,
    Al,
    xd,
    Td,
    Ed,
    bd,
    _d,
    Sd
  ];
  function Bc(n) {
    return typeof n == "bigint" || Number.isInteger(n);
  }
  const Cs = ({ value: n }) => JSON.stringify(n), y0 = [
    {
      identify: (n) => typeof n == "string",
      default: true,
      tag: "tag:yaml.org,2002:str",
      resolve: (n) => n,
      stringify: Cs
    },
    {
      identify: (n) => n == null,
      createNode: () => new Xe(null),
      default: true,
      tag: "tag:yaml.org,2002:null",
      test: /^null$/,
      resolve: () => null,
      stringify: Cs
    },
    {
      identify: (n) => typeof n == "boolean",
      default: true,
      tag: "tag:yaml.org,2002:bool",
      test: /^true$|^false$/,
      resolve: (n) => n === "true",
      stringify: Cs
    },
    {
      identify: Bc,
      default: true,
      tag: "tag:yaml.org,2002:int",
      test: /^-?(?:0|[1-9][0-9]*)$/,
      resolve: (n, e, { intAsBigInt: t }) => t ? BigInt(n) : parseInt(n, 10),
      stringify: ({ value: n }) => Bc(n) ? n.toString() : JSON.stringify(n)
    },
    {
      identify: (n) => typeof n == "number",
      default: true,
      tag: "tag:yaml.org,2002:float",
      test: /^-?(?:0|[1-9][0-9]*)(?:\.[0-9]*)?(?:[eE][-+]?[0-9]+)?$/,
      resolve: (n) => parseFloat(n),
      stringify: Cs
    }
  ], w0 = {
    default: true,
    tag: "",
    test: /^/,
    resolve(n, e) {
      return e(`Unresolved plain scalar ${JSON.stringify(n)}`), n;
    }
  }, b0 = [
    Ai,
    Pi
  ].concat(y0, w0), Ml = {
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
      if (e ?? (e = Xe.BLOCK_LITERAL), e !== Xe.QUOTE_DOUBLE) {
        const h = Math.max(r.options.lineWidth - r.indent.length, r.options.minContentWidth), f = Math.ceil(d.length / h), b = new Array(f);
        for (let w = 0, g = 0; w < f; ++w, g += h) b[w] = d.substr(g, h);
        d = b.join(e === Xe.BLOCK_LITERAL ? `
` : " ");
      }
      return Tl({
        comment: n,
        type: e,
        value: d
      }, r, i, o);
    }
  };
  function Ad(n, e) {
    if (ls(n)) for (let t = 0; t < n.items.length; ++t) {
      let r = n.items[t];
      if (!Zt(r)) {
        if (as(r)) {
          r.items.length > 1 && e("Each pair must have its own sequence indicator");
          const i = r.items[0] || new kn(new Xe(null));
          if (r.commentBefore && (i.key.commentBefore = i.key.commentBefore ? `${r.commentBefore}
${i.key.commentBefore}` : r.commentBefore), r.comment) {
            const o = i.value ?? i.key;
            o.comment = o.comment ? `${r.comment}
${o.comment}` : r.comment;
          }
          r = i;
        }
        n.items[t] = Zt(r) ? r : new kn(r);
      }
    }
    else e("Expected a sequence for this tag");
    return n;
  }
  function Pd(n, e, t) {
    const { replacer: r } = t, i = new Hr(n);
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
      i.items.push(El(d, h, t));
    }
    return i;
  }
  const Cl = {
    collection: "seq",
    default: false,
    tag: "tag:yaml.org,2002:pairs",
    resolve: Ad,
    createNode: Pd
  };
  class pi extends Hr {
    constructor() {
      super(), this.add = $n.prototype.add.bind(this), this.delete = $n.prototype.delete.bind(this), this.get = $n.prototype.get.bind(this), this.has = $n.prototype.has.bind(this), this.set = $n.prototype.set.bind(this), this.tag = pi.tag;
    }
    toJSON(e, t) {
      if (!t) return super.toJSON(e);
      const r = /* @__PURE__ */ new Map();
      (t == null ? void 0 : t.onCreate) && t.onCreate(r);
      for (const i of this.items) {
        let o, c;
        if (Zt(i) ? (o = Wn(i.key, "", t), c = Wn(i.value, o, t)) : o = Wn(i, "", t), r.has(o)) throw new Error("Ordered maps must not include duplicate keys");
        r.set(o, c);
      }
      return r;
    }
    static from(e, t, r) {
      const i = Pd(e, t, r), o = new this();
      return o.items = i.items, o;
    }
  }
  pi.tag = "tag:yaml.org,2002:omap";
  const Il = {
    collection: "seq",
    identify: (n) => n instanceof Map,
    nodeClass: pi,
    default: false,
    tag: "tag:yaml.org,2002:omap",
    resolve(n, e) {
      const t = Ad(n, e), r = [];
      for (const { key: i } of t.items) Ut(i) && (r.includes(i.value) ? e(`Ordered maps must not include duplicate keys: ${i.value}`) : r.push(i.value));
      return Object.assign(new pi(), t);
    },
    createNode: (n, e, t) => pi.from(n, e, t)
  };
  function Md({ value: n, source: e }, t) {
    return e && (n ? Cd : Id).test.test(e) ? e : n ? t.options.trueStr : t.options.falseStr;
  }
  const Cd = {
    identify: (n) => n === true,
    default: true,
    tag: "tag:yaml.org,2002:bool",
    test: /^(?:Y|y|[Yy]es|YES|[Tt]rue|TRUE|[Oo]n|ON)$/,
    resolve: () => new Xe(true),
    stringify: Md
  }, Id = {
    identify: (n) => n === false,
    default: true,
    tag: "tag:yaml.org,2002:bool",
    test: /^(?:N|n|[Nn]o|NO|[Ff]alse|FALSE|[Oo]ff|OFF)$/,
    resolve: () => new Xe(false),
    stringify: Md
  }, _0 = {
    identify: (n) => typeof n == "number",
    default: true,
    tag: "tag:yaml.org,2002:float",
    test: /^(?:[-+]?\.(?:inf|Inf|INF)|\.nan|\.NaN|\.NAN)$/,
    resolve: (n) => n.slice(-3).toLowerCase() === "nan" ? NaN : n[0] === "-" ? Number.NEGATIVE_INFINITY : Number.POSITIVE_INFINITY,
    stringify: Zn
  }, S0 = {
    identify: (n) => typeof n == "number",
    default: true,
    tag: "tag:yaml.org,2002:float",
    format: "EXP",
    test: /^[-+]?(?:[0-9][0-9_]*)?(?:\.[0-9_]*)?[eE][-+]?[0-9]+$/,
    resolve: (n) => parseFloat(n.replace(/_/g, "")),
    stringify(n) {
      const e = Number(n.value);
      return isFinite(e) ? e.toExponential() : Zn(n);
    }
  }, k0 = {
    identify: (n) => typeof n == "number",
    default: true,
    tag: "tag:yaml.org,2002:float",
    test: /^[-+]?(?:[0-9][0-9_]*)?\.[0-9_]*$/,
    resolve(n) {
      const e = new Xe(parseFloat(n.replace(/_/g, ""))), t = n.indexOf(".");
      if (t !== -1) {
        const r = n.substring(t + 1).replace(/_/g, "");
        r[r.length - 1] === "0" && (e.minFractionDigits = r.length);
      }
      return e;
    },
    stringify: Zn
  }, cs = (n) => typeof n == "bigint" || Number.isInteger(n);
  function _o(n, e, t, { intAsBigInt: r }) {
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
  function Rl(n, e, t) {
    const { value: r } = n;
    if (cs(r)) {
      const i = r.toString(e);
      return r < 0 ? "-" + t + i.substr(1) : t + i;
    }
    return Zn(n);
  }
  const x0 = {
    identify: cs,
    default: true,
    tag: "tag:yaml.org,2002:int",
    format: "BIN",
    test: /^[-+]?0b[0-1_]+$/,
    resolve: (n, e, t) => _o(n, 2, 2, t),
    stringify: (n) => Rl(n, 2, "0b")
  }, T0 = {
    identify: cs,
    default: true,
    tag: "tag:yaml.org,2002:int",
    format: "OCT",
    test: /^[-+]?0[0-7_]+$/,
    resolve: (n, e, t) => _o(n, 1, 8, t),
    stringify: (n) => Rl(n, 8, "0")
  }, E0 = {
    identify: cs,
    default: true,
    tag: "tag:yaml.org,2002:int",
    test: /^[-+]?[0-9][0-9_]*$/,
    resolve: (n, e, t) => _o(n, 0, 10, t),
    stringify: Zn
  }, A0 = {
    identify: cs,
    default: true,
    tag: "tag:yaml.org,2002:int",
    format: "HEX",
    test: /^[-+]?0x[0-9a-fA-F_]+$/,
    resolve: (n, e, t) => _o(n, 2, 16, t),
    stringify: (n) => Rl(n, 16, "0x")
  };
  class mi extends $n {
    constructor(e) {
      super(e), this.tag = mi.tag;
    }
    add(e) {
      let t;
      Zt(e) ? t = e : e && typeof e == "object" && "key" in e && "value" in e && e.value === null ? t = new kn(e.key, null) : t = new kn(e, null), $r(this.items, t.key) || this.items.push(t);
    }
    get(e, t) {
      const r = $r(this.items, e);
      return !t && Zt(r) ? Ut(r.key) ? r.key.value : r.key : r;
    }
    set(e, t) {
      if (typeof t != "boolean") throw new Error(`Expected boolean value for set(key, value) in a YAML set, not ${typeof t}`);
      const r = $r(this.items, e);
      r && !t ? this.items.splice(this.items.indexOf(r), 1) : !r && t && this.items.push(new kn(e));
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
      if (t && Symbol.iterator in Object(t)) for (let c of t) typeof i == "function" && (c = i.call(t, c, c)), o.items.push(El(c, null, r));
      return o;
    }
  }
  mi.tag = "tag:yaml.org,2002:set";
  const Ll = {
    collection: "map",
    identify: (n) => n instanceof Set,
    nodeClass: mi,
    default: false,
    tag: "tag:yaml.org,2002:set",
    createNode: (n, e, t) => mi.from(n, e, t),
    resolve(n, e) {
      if (as(n)) {
        if (n.hasAllNullValues(true)) return Object.assign(new mi(), n);
        e("Set items must all have null values");
      } else e("Expected a mapping for this tag");
      return n;
    }
  };
  function Ol(n, e) {
    const t = n[0], r = t === "-" || t === "+" ? n.substring(1) : n, i = (c) => e ? BigInt(c) : Number(c), o = r.replace(/_/g, "").split(":").reduce((c, d) => c * i(60) + i(d), i(0));
    return t === "-" ? i(-1) * o : o;
  }
  function Rd(n) {
    let { value: e } = n, t = (c) => c;
    if (typeof e == "bigint") t = (c) => BigInt(c);
    else if (isNaN(e) || !isFinite(e)) return Zn(n);
    let r = "";
    e < 0 && (r = "-", e *= t(-1));
    const i = t(60), o = [
      e % i
    ];
    return e < 60 ? o.unshift(0) : (e = (e - o[0]) / i, o.unshift(e % i), e >= 60 && (e = (e - o[0]) / i, o.unshift(e))), r + o.map((c) => String(c).padStart(2, "0")).join(":").replace(/000000\d*$/, "");
  }
  const Ld = {
    identify: (n) => typeof n == "bigint" || Number.isInteger(n),
    default: true,
    tag: "tag:yaml.org,2002:int",
    format: "TIME",
    test: /^[-+]?[0-9][0-9_]*(?::[0-5]?[0-9])+$/,
    resolve: (n, e, { intAsBigInt: t }) => Ol(n, t),
    stringify: Rd
  }, Od = {
    identify: (n) => typeof n == "number",
    default: true,
    tag: "tag:yaml.org,2002:float",
    format: "TIME",
    test: /^[-+]?[0-9][0-9_]*(?::[0-5]?[0-9])+\.[0-9_]*$/,
    resolve: (n) => Ol(n, false),
    stringify: Rd
  }, So = {
    identify: (n) => n instanceof Date,
    default: true,
    tag: "tag:yaml.org,2002:timestamp",
    test: RegExp("^([0-9]{4})-([0-9]{1,2})-([0-9]{1,2})(?:(?:t|T|[ \\t]+)([0-9]{1,2}):([0-9]{1,2}):([0-9]{1,2}(\\.[0-9]+)?)(?:[ \\t]*(Z|[-+][012]?[0-9](?::[0-9]{2})?))?)?$"),
    resolve(n) {
      const e = n.match(So.test);
      if (!e) throw new Error("!!timestamp expects a date, starting with yyyy-mm-dd");
      const [, t, r, i, o, c, d] = e.map(Number), h = e[7] ? Number((e[7] + "00").substr(1, 3)) : 0;
      let f = Date.UTC(t, r - 1, i, o || 0, c || 0, d || 0, h);
      const b = e[8];
      if (b && b !== "Z") {
        let w = Ol(b, false);
        Math.abs(w) < 30 && (w *= 60), f -= 6e4 * w;
      }
      return new Date(f);
    },
    stringify: ({ value: n }) => (n == null ? void 0 : n.toISOString().replace(/(T00:00:00)?\.000Z$/, "")) ?? ""
  }, $c = [
    Ai,
    Pi,
    yo,
    wo,
    Cd,
    Id,
    x0,
    T0,
    E0,
    A0,
    _0,
    S0,
    k0,
    Ml,
    dr,
    Il,
    Cl,
    Ll,
    Ld,
    Od,
    So
  ], Wc = /* @__PURE__ */ new Map([
    [
      "core",
      v0
    ],
    [
      "failsafe",
      [
        Ai,
        Pi,
        yo
      ]
    ],
    [
      "json",
      b0
    ],
    [
      "yaml11",
      $c
    ],
    [
      "yaml-1.1",
      $c
    ]
  ]), zc = {
    binary: Ml,
    bool: Al,
    float: Sd,
    floatExp: _d,
    floatNaN: bd,
    floatTime: Od,
    int: Td,
    intHex: Ed,
    intOct: xd,
    intTime: Ld,
    map: Ai,
    merge: dr,
    null: wo,
    omap: Il,
    pairs: Cl,
    seq: Pi,
    set: Ll,
    timestamp: So
  }, P0 = {
    "tag:yaml.org,2002:binary": Ml,
    "tag:yaml.org,2002:merge": dr,
    "tag:yaml.org,2002:omap": Il,
    "tag:yaml.org,2002:pairs": Cl,
    "tag:yaml.org,2002:set": Ll,
    "tag:yaml.org,2002:timestamp": So
  };
  function la(n, e, t) {
    const r = Wc.get(e);
    if (r && !n) return t && !r.includes(dr) ? r.concat(dr) : r.slice();
    let i = r;
    if (!i) if (Array.isArray(n)) i = [];
    else {
      const o = Array.from(Wc.keys()).filter((c) => c !== "yaml11").map((c) => JSON.stringify(c)).join(", ");
      throw new Error(`Unknown schema "${e}"; use one of ${o} or define customTags array`);
    }
    if (Array.isArray(n)) for (const o of n) i = i.concat(o);
    else typeof n == "function" && (i = n(i.slice()));
    return t && (i = i.concat(dr)), i.reduce((o, c) => {
      const d = typeof c == "string" ? zc[c] : c;
      if (!d) {
        const h = JSON.stringify(c), f = Object.keys(zc).map((b) => JSON.stringify(b)).join(", ");
        throw new Error(`Unknown custom tag ${h}; use one of ${f}`);
      }
      return o.includes(d) || o.push(d), o;
    }, []);
  }
  const M0 = (n, e) => n.key < e.key ? -1 : n.key > e.key ? 1 : 0;
  class Fl {
    constructor({ compat: e, customTags: t, merge: r, resolveKnownTags: i, schema: o, sortMapEntries: c, toStringDefaults: d }) {
      this.compat = Array.isArray(e) ? la(e, "compat") : e ? la(null, e) : null, this.name = typeof o == "string" && o || "core", this.knownTags = i ? P0 : {}, this.tags = la(t, this.name, r), this.toStringOptions = d ?? null, Object.defineProperty(this, Er, {
        value: Ai
      }), Object.defineProperty(this, tr, {
        value: yo
      }), Object.defineProperty(this, xi, {
        value: Pi
      }), this.sortMapEntries = typeof c == "function" ? c : c === true ? M0 : null;
    }
    clone() {
      const e = Object.create(Fl.prototype, Object.getOwnPropertyDescriptors(this));
      return e.tags = this.tags.slice(), e;
    }
  }
  function C0(n, e) {
    var _a2;
    const t = [];
    let r = e.directives === true;
    if (e.directives !== false && n.directives) {
      const h = n.directives.toString(n);
      h ? (t.push(h), r = true) : n.directives.docStart && (r = true);
    }
    r && t.push("---");
    const i = pd(n, e), { commentString: o } = i.options;
    if (n.commentBefore) {
      t.length !== 1 && t.unshift("");
      const h = o(n.commentBefore);
      t.unshift(sr(h, ""));
    }
    let c = false, d = null;
    if (n.contents) {
      if (Jt(n.contents)) {
        if (n.contents.spaceBefore && r && t.push(""), n.contents.commentBefore) {
          const b = o(n.contents.commentBefore);
          t.push(sr(b, ""));
        }
        i.forceBlockIndent = !!n.comment, d = n.contents.comment;
      }
      const h = d ? void 0 : () => c = true;
      let f = bi(n.contents, i, () => d = null, h);
      d && (f += Br(f, "", o(d))), (f[0] === "|" || f[0] === ">") && t[t.length - 1] === "---" ? t[t.length - 1] = `--- ${f}` : t.push(f);
    } else t.push(bi(n.contents, i));
    if ((_a2 = n.directives) == null ? void 0 : _a2.docEnd) if (n.comment) {
      const h = o(n.comment);
      h.includes(`
`) ? (t.push("..."), t.push(sr(h, ""))) : t.push(`... ${h}`);
    } else t.push("...");
    else {
      let h = n.comment;
      h && c && (h = h.replace(/^\n+/, "")), h && ((!c || d) && t[t.length - 1] !== "" && t.push(""), t.push(sr(o(h), "")));
    }
    return t.join(`
`) + `
`;
  }
  class us {
    constructor(e, t, r) {
      this.commentBefore = null, this.comment = null, this.errors = [], this.warnings = [], Object.defineProperty(this, zn, {
        value: Ya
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
      (r == null ? void 0 : r._directives) ? (this.directives = r._directives.atDocument(), this.directives.yaml.explicit && (c = this.directives.yaml.version)) : this.directives = new _n({
        version: c
      }), this.setSchema(c, r), this.contents = e === void 0 ? null : this.createNode(e, i, r);
    }
    clone() {
      const e = Object.create(us.prototype, {
        [zn]: {
          value: Ya
        }
      });
      return e.commentBefore = this.commentBefore, e.comment = this.comment, e.errors = this.errors.slice(), e.warnings = this.warnings.slice(), e.options = Object.assign({}, this.options), this.directives && (e.directives = this.directives.clone()), e.schema = this.schema.clone(), e.contents = Jt(this.contents) ? this.contents.clone(e.schema) : this.contents, this.range && (e.range = this.range.slice()), e;
    }
    add(e) {
      ni(this.contents) && this.contents.add(e);
    }
    addIn(e, t) {
      ni(this.contents) && this.contents.addIn(e, t);
    }
    createAlias(e, t) {
      if (!e.anchor) {
        const r = cd(this);
        e.anchor = !t || r.has(t) ? ud(t || "a", r) : t;
      }
      return new xl(e.anchor);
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
      const { aliasDuplicateObjects: o, anchorPrefix: c, flow: d, keepUndefined: h, onTagObj: f, tag: b } = r ?? {}, { onAnchor: w, setAnchors: g, sourceObjects: _ } = i0(this, c || "a"), S = {
        aliasDuplicateObjects: o ?? true,
        keepUndefined: h ?? false,
        onAnchor: w,
        onTagObj: f,
        replacer: i,
        schema: this.schema,
        sourceObjects: _
      }, v = es(e, b, S);
      return d && Kt(v) && (v.flow = true), g(), v;
    }
    createPair(e, t, r = {}) {
      const i = this.createNode(e, null, r), o = this.createNode(t, null, r);
      return new kn(i, o);
    }
    delete(e) {
      return ni(this.contents) ? this.contents.delete(e) : false;
    }
    deleteIn(e) {
      return $i(e) ? this.contents == null ? false : (this.contents = null, true) : ni(this.contents) ? this.contents.deleteIn(e) : false;
    }
    get(e, t) {
      return Kt(this.contents) ? this.contents.get(e, t) : void 0;
    }
    getIn(e, t) {
      return $i(e) ? !t && Ut(this.contents) ? this.contents.value : this.contents : Kt(this.contents) ? this.contents.getIn(e, t) : void 0;
    }
    has(e) {
      return Kt(this.contents) ? this.contents.has(e) : false;
    }
    hasIn(e) {
      return $i(e) ? this.contents !== void 0 : Kt(this.contents) ? this.contents.hasIn(e) : false;
    }
    set(e, t) {
      this.contents == null ? this.contents = so(this.schema, [
        e
      ], t) : ni(this.contents) && this.contents.set(e, t);
    }
    setIn(e, t) {
      $i(e) ? this.contents = t : this.contents == null ? this.contents = so(this.schema, Array.from(e), t) : ni(this.contents) && this.contents.setIn(e, t);
    }
    setSchema(e, t = {}) {
      typeof e == "number" && (e = String(e));
      let r;
      switch (e) {
        case "1.1":
          this.directives ? this.directives.yaml.version = "1.1" : this.directives = new _n({
            version: "1.1"
          }), r = {
            resolveKnownTags: false,
            schema: "yaml-1.1"
          };
          break;
        case "1.2":
        case "next":
          this.directives ? this.directives.yaml.version = e : this.directives = new _n({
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
      else if (r) this.schema = new Fl(Object.assign(r, t));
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
      }, h = Wn(this.contents, t ?? "", d);
      if (typeof o == "function") for (const { count: f, res: b } of d.anchors.values()) o(b, f);
      return typeof c == "function" ? li(c, {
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
      return C0(this, e);
    }
  }
  function ni(n) {
    if (Kt(n)) return true;
    throw new Error("Expected a YAML collection as document contents");
  }
  class Fd extends Error {
    constructor(e, t, r, i) {
      super(), this.name = e, this.code = r, this.message = i, this.pos = t;
    }
  }
  class Wi extends Fd {
    constructor(e, t, r) {
      super("YAMLParseError", e, t, r);
    }
  }
  class I0 extends Fd {
    constructor(e, t, r) {
      super("YAMLWarning", e, t, r);
    }
  }
  const Hc = (n, e) => (t) => {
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
  function _i(n, { flow: e, indicator: t, next: r, offset: i, onError: o, parentIndent: c, startOnNewline: d }) {
    let h = false, f = d, b = d, w = "", g = "", _ = false, S = false, v = null, T = null, M = null, E = null, R = null, x = null, C = null;
    for (const W of n) switch (S && (W.type !== "space" && W.type !== "newline" && W.type !== "comma" && o(W.offset, "MISSING_CHAR", "Tags and anchors must be separated from the next token by white space"), S = false), v && (f && W.type !== "comment" && W.type !== "newline" && o(v, "TAB_AS_INDENT", "Tabs are not allowed as indentation"), v = null), W.type) {
      case "space":
        !e && (t !== "doc-start" || (r == null ? void 0 : r.type) !== "flow-collection") && W.source.includes("	") && (v = W), b = true;
        break;
      case "comment": {
        b || o(W, "MISSING_CHAR", "Comments must be separated from other tokens by white space characters");
        const te = W.source.substring(1) || " ";
        w ? w += g + te : w = te, g = "", f = false;
        break;
      }
      case "newline":
        f ? w ? w += W.source : (!x || t !== "seq-item-ind") && (h = true) : g += W.source, f = true, _ = true, (T || M) && (E = W), b = true;
        break;
      case "anchor":
        T && o(W, "MULTIPLE_ANCHORS", "A node can have at most one anchor"), W.source.endsWith(":") && o(W.offset + W.source.length - 1, "BAD_ALIAS", "Anchor ending in : is ambiguous", true), T = W, C ?? (C = W.offset), f = false, b = false, S = true;
        break;
      case "tag": {
        M && o(W, "MULTIPLE_TAGS", "A node can have at most one tag"), M = W, C ?? (C = W.offset), f = false, b = false, S = true;
        break;
      }
      case t:
        (T || M) && o(W, "BAD_PROP_ORDER", `Anchors and tags must be after the ${W.source} indicator`), x && o(W, "UNEXPECTED_TOKEN", `Unexpected ${W.source} in ${e ?? "collection"}`), x = W, f = t === "seq-item-ind" || t === "explicit-key-ind", b = false;
        break;
      case "comma":
        if (e) {
          R && o(W, "UNEXPECTED_TOKEN", `Unexpected , in ${e}`), R = W, f = false, b = false;
          break;
        }
      default:
        o(W, "UNEXPECTED_TOKEN", `Unexpected ${W.type} token`), f = false, b = false;
    }
    const D = n[n.length - 1], j = D ? D.offset + D.source.length : i;
    return S && r && r.type !== "space" && r.type !== "newline" && r.type !== "comma" && (r.type !== "scalar" || r.source !== "") && o(r.offset, "MISSING_CHAR", "Tags and anchors must be separated from the next token by white space"), v && (f && v.indent <= c || (r == null ? void 0 : r.type) === "block-map" || (r == null ? void 0 : r.type) === "block-seq") && o(v, "TAB_AS_INDENT", "Tabs are not allowed as indentation"), {
      comma: R,
      found: x,
      spaceBefore: h,
      comment: w,
      hasNewline: _,
      anchor: T,
      tag: M,
      newlineAfterProp: E,
      end: j,
      start: C ?? j
    };
  }
  function ts(n) {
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
          if (ts(e.key) || ts(e.value)) return true;
        }
        return false;
      default:
        return true;
    }
  }
  function Ga(n, e, t) {
    if ((e == null ? void 0 : e.type) === "flow-collection") {
      const r = e.end[0];
      r.indent === n && (r.source === "]" || r.source === "}") && ts(e) && t(r, "BAD_INDENT", "Flow end indicator should be more indented than parent", true);
    }
  }
  function Nd(n, e, t) {
    const { uniqueKeys: r } = n.options;
    if (r === false) return false;
    const i = typeof r == "function" ? r : (o, c) => o === c || Ut(o) && Ut(c) && o.value === c.value;
    return e.some((o) => i(o.key, t));
  }
  const Vc = "All mapping items must start at the same column";
  function R0({ composeNode: n, composeEmptyNode: e }, t, r, i, o) {
    var _a2;
    const c = (o == null ? void 0 : o.nodeClass) ?? $n, d = new c(t.schema);
    t.atRoot && (t.atRoot = false);
    let h = r.offset, f = null;
    for (const b of r.items) {
      const { start: w, key: g, sep: _, value: S } = b, v = _i(w, {
        indicator: "explicit-key-ind",
        next: g ?? (_ == null ? void 0 : _[0]),
        offset: h,
        onError: i,
        parentIndent: r.indent,
        startOnNewline: true
      }), T = !v.found;
      if (T) {
        if (g && (g.type === "block-seq" ? i(h, "BLOCK_AS_IMPLICIT_KEY", "A block sequence may not be used as an implicit map key") : "indent" in g && g.indent !== r.indent && i(h, "BAD_INDENT", Vc)), !v.anchor && !v.tag && !_) {
          f = v.end, v.comment && (d.comment ? d.comment += `
` + v.comment : d.comment = v.comment);
          continue;
        }
        (v.newlineAfterProp || ts(g)) && i(g ?? w[w.length - 1], "MULTILINE_IMPLICIT_KEY", "Implicit keys need to be on a single line");
      } else ((_a2 = v.found) == null ? void 0 : _a2.indent) !== r.indent && i(h, "BAD_INDENT", Vc);
      t.atKey = true;
      const M = v.end, E = g ? n(t, g, v, i) : e(t, M, w, null, v, i);
      t.schema.compat && Ga(r.indent, g, i), t.atKey = false, Nd(t, d.items, E) && i(M, "DUPLICATE_KEY", "Map keys must be unique");
      const R = _i(_ ?? [], {
        indicator: "map-value-ind",
        next: S,
        offset: E.range[2],
        onError: i,
        parentIndent: r.indent,
        startOnNewline: !g || g.type === "block-scalar"
      });
      if (h = R.end, R.found) {
        T && ((S == null ? void 0 : S.type) === "block-map" && !R.hasNewline && i(h, "BLOCK_AS_IMPLICIT_KEY", "Nested mappings are not allowed in compact mappings"), t.options.strict && v.start < R.found.offset - 1024 && i(E.range, "KEY_OVER_1024_CHARS", "The : indicator must be at most 1024 chars after the start of an implicit block mapping key"));
        const x = S ? n(t, S, R, i) : e(t, h, _, null, R, i);
        t.schema.compat && Ga(r.indent, S, i), h = x.range[2];
        const C = new kn(E, x);
        t.options.keepSourceTokens && (C.srcToken = b), d.items.push(C);
      } else {
        T && i(E.range, "MISSING_CHAR", "Implicit map keys need to be followed by map values"), R.comment && (E.comment ? E.comment += `
` + R.comment : E.comment = R.comment);
        const x = new kn(E);
        t.options.keepSourceTokens && (x.srcToken = b), d.items.push(x);
      }
    }
    return f && f < h && i(f, "IMPOSSIBLE", "Map comment with trailing content"), d.range = [
      r.offset,
      h,
      f ?? h
    ], d;
  }
  function L0({ composeNode: n, composeEmptyNode: e }, t, r, i, o) {
    const c = (o == null ? void 0 : o.nodeClass) ?? Hr, d = new c(t.schema);
    t.atRoot && (t.atRoot = false), t.atKey && (t.atKey = false);
    let h = r.offset, f = null;
    for (const { start: b, value: w } of r.items) {
      const g = _i(b, {
        indicator: "seq-item-ind",
        next: w,
        offset: h,
        onError: i,
        parentIndent: r.indent,
        startOnNewline: true
      });
      if (!g.found) if (g.anchor || g.tag || w) (w == null ? void 0 : w.type) === "block-seq" ? i(g.end, "BAD_INDENT", "All sequence items must start at the same column") : i(h, "MISSING_CHAR", "Sequence item without - indicator");
      else {
        f = g.end, g.comment && (d.comment = g.comment);
        continue;
      }
      const _ = w ? n(t, w, g, i) : e(t, g.end, b, null, g, i);
      t.schema.compat && Ga(r.indent, w, i), h = _.range[2], d.items.push(_);
    }
    return d.range = [
      r.offset,
      h,
      f ?? h
    ], d;
  }
  function ds(n, e, t, r) {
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
  const ca = "Block collections are not allowed within flow collections", ua = (n) => n && (n.type === "block-map" || n.type === "block-seq");
  function O0({ composeNode: n, composeEmptyNode: e }, t, r, i, o) {
    var _a2;
    const c = r.start.source === "{", d = c ? "flow map" : "flow sequence", h = (o == null ? void 0 : o.nodeClass) ?? (c ? $n : Hr), f = new h(t.schema);
    f.flow = true;
    const b = t.atRoot;
    b && (t.atRoot = false), t.atKey && (t.atKey = false);
    let w = r.offset + r.start.source.length;
    for (let T = 0; T < r.items.length; ++T) {
      const M = r.items[T], { start: E, key: R, sep: x, value: C } = M, D = _i(E, {
        flow: d,
        indicator: "explicit-key-ind",
        next: R ?? (x == null ? void 0 : x[0]),
        offset: w,
        onError: i,
        parentIndent: r.indent,
        startOnNewline: false
      });
      if (!D.found) {
        if (!D.anchor && !D.tag && !x && !C) {
          T === 0 && D.comma ? i(D.comma, "UNEXPECTED_TOKEN", `Unexpected , in ${d}`) : T < r.items.length - 1 && i(D.start, "UNEXPECTED_TOKEN", `Unexpected empty item in ${d}`), D.comment && (f.comment ? f.comment += `
` + D.comment : f.comment = D.comment), w = D.end;
          continue;
        }
        !c && t.options.strict && ts(R) && i(R, "MULTILINE_IMPLICIT_KEY", "Implicit keys of flow sequence pairs need to be on a single line");
      }
      if (T === 0) D.comma && i(D.comma, "UNEXPECTED_TOKEN", `Unexpected , in ${d}`);
      else if (D.comma || i(D.start, "MISSING_CHAR", `Missing , between ${d} items`), D.comment) {
        let j = "";
        e: for (const W of E) switch (W.type) {
          case "comma":
          case "space":
            break;
          case "comment":
            j = W.source.substring(1);
            break e;
          default:
            break e;
        }
        if (j) {
          let W = f.items[f.items.length - 1];
          Zt(W) && (W = W.value ?? W.key), W.comment ? W.comment += `
` + j : W.comment = j, D.comment = D.comment.substring(j.length + 1);
        }
      }
      if (!c && !x && !D.found) {
        const j = C ? n(t, C, D, i) : e(t, D.end, x, null, D, i);
        f.items.push(j), w = j.range[2], ua(C) && i(j.range, "BLOCK_IN_FLOW", ca);
      } else {
        t.atKey = true;
        const j = D.end, W = R ? n(t, R, D, i) : e(t, j, E, null, D, i);
        ua(R) && i(W.range, "BLOCK_IN_FLOW", ca), t.atKey = false;
        const te = _i(x ?? [], {
          flow: d,
          indicator: "map-value-ind",
          next: C,
          offset: W.range[2],
          onError: i,
          parentIndent: r.indent,
          startOnNewline: false
        });
        if (te.found) {
          if (!c && !D.found && t.options.strict) {
            if (x) for (const G of x) {
              if (G === te.found) break;
              if (G.type === "newline") {
                i(G, "MULTILINE_IMPLICIT_KEY", "Implicit keys of flow sequence pairs need to be on a single line");
                break;
              }
            }
            D.start < te.found.offset - 1024 && i(te.found, "KEY_OVER_1024_CHARS", "The : indicator must be at most 1024 chars after the start of an implicit flow sequence key");
          }
        } else C && ("source" in C && ((_a2 = C.source) == null ? void 0 : _a2[0]) === ":" ? i(C, "MISSING_CHAR", `Missing space after : in ${d}`) : i(te.start, "MISSING_CHAR", `Missing , or : between ${d} items`));
        const ue = C ? n(t, C, te, i) : te.found ? e(t, te.end, x, null, te, i) : null;
        ue ? ua(C) && i(ue.range, "BLOCK_IN_FLOW", ca) : te.comment && (W.comment ? W.comment += `
` + te.comment : W.comment = te.comment);
        const X = new kn(W, ue);
        if (t.options.keepSourceTokens && (X.srcToken = M), c) {
          const G = f;
          Nd(t, G.items, W) && i(j, "DUPLICATE_KEY", "Map keys must be unique"), G.items.push(X);
        } else {
          const G = new $n(t.schema);
          G.flow = true, G.items.push(X);
          const le = (ue ?? W).range;
          G.range = [
            W.range[0],
            le[1],
            le[2]
          ], f.items.push(G);
        }
        w = ue ? ue.range[2] : te.end;
      }
    }
    const g = c ? "}" : "]", [_, ...S] = r.end;
    let v = w;
    if ((_ == null ? void 0 : _.source) === g) v = _.offset + _.source.length;
    else {
      const T = d[0].toUpperCase() + d.substring(1), M = b ? `${T} must end with a ${g}` : `${T} in block collection must be sufficiently indented and end with a ${g}`;
      i(w, b ? "MISSING_CHAR" : "BAD_INDENT", M), _ && _.source.length !== 1 && S.unshift(_);
    }
    if (S.length > 0) {
      const T = ds(S, v, t.options.strict, i);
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
  function da(n, e, t, r, i, o) {
    const c = t.type === "block-map" ? R0(n, e, t, r, o) : t.type === "block-seq" ? L0(n, e, t, r, o) : O0(n, e, t, r, o), d = c.constructor;
    return i === "!" || i === d.tagName ? (c.tag = d.tagName, c) : (i && (c.tag = i), c);
  }
  function F0(n, e, t, r, i) {
    var _a2;
    const o = r.tag, c = o ? e.directives.tagName(o.source, (g) => i(o, "TAG_RESOLVE_FAILED", g)) : null;
    if (t.type === "block-seq") {
      const { anchor: g, newlineAfterProp: _ } = r, S = g && o ? g.offset > o.offset ? g : o : g ?? o;
      S && (!_ || _.offset < S.offset) && i(S, "MISSING_CHAR", "Missing newline after block sequence props");
    }
    const d = t.type === "block-map" ? "map" : t.type === "block-seq" ? "seq" : t.start.source === "{" ? "map" : "seq";
    if (!o || !c || c === "!" || c === $n.tagName && d === "map" || c === Hr.tagName && d === "seq") return da(n, e, t, i, c);
    let h = e.schema.tags.find((g) => g.tag === c && g.collection === d);
    if (!h) {
      const g = e.schema.knownTags[c];
      if ((g == null ? void 0 : g.collection) === d) e.schema.tags.push(Object.assign({}, g, {
        default: false
      })), h = g;
      else return g ? i(o, "BAD_COLLECTION_TYPE", `${g.tag} used for ${d} collection, but expects ${g.collection ?? "scalar"}`, true) : i(o, "TAG_RESOLVE_FAILED", `Unresolved tag: ${c}`, true), da(n, e, t, i, c);
    }
    const f = da(n, e, t, i, c, h), b = ((_a2 = h.resolve) == null ? void 0 : _a2.call(h, f, (g) => i(o, "TAG_RESOLVE_FAILED", g), e.options)) ?? f, w = Jt(b) ? b : new Xe(b);
    return w.range = f.range, w.tag = c, (h == null ? void 0 : h.format) && (w.format = h.format), w;
  }
  function N0(n, e, t) {
    const r = e.offset, i = D0(e, n.options.strict, t);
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
    const o = i.mode === ">" ? Xe.BLOCK_FOLDED : Xe.BLOCK_LITERAL, c = e.source ? U0(e.source) : [];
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
    let w = "", g = "", _ = false;
    for (let v = 0; v < b; ++v) w += c[v][0].slice(h) + `
`;
    for (let v = b; v < d; ++v) {
      let [T, M] = c[v];
      f += T.length + M.length + 1;
      const E = M[M.length - 1] === "\r";
      if (E && (M = M.slice(0, -1)), M && T.length < h) {
        const x = `Block scalar lines must not be less indented than their ${i.indent ? "explicit indentation indicator" : "first line"}`;
        t(f - M.length - (E ? 2 : 1), "BAD_INDENT", x), T = "";
      }
      o === Xe.BLOCK_LITERAL ? (w += g + T.slice(h) + M, g = `
`) : T.length > h || M[0] === "	" ? (g === " " ? g = `
` : !_ && g === `
` && (g = `

`), w += g + T.slice(h) + M, g = `
`, _ = true) : M === "" ? g === `
` ? w += `
` : g = `
` : (w += g + M, g = " ", _ = false);
    }
    switch (i.chomp) {
      case "-":
        break;
      case "+":
        for (let v = d; v < c.length; ++v) w += `
` + c[v][0].slice(h);
        w[w.length - 1] !== `
` && (w += `
`);
        break;
      default:
        w += `
`;
    }
    const S = r + i.length + e.source.length;
    return {
      value: w,
      type: o,
      comment: i.comment,
      range: [
        r,
        S,
        S
      ]
    };
  }
  function D0({ offset: n, props: e }, t, r) {
    if (e[0].type !== "block-scalar-header") return r(e[0], "IMPOSSIBLE", "Block scalar header not found"), null;
    const { source: i } = e[0], o = i[0];
    let c = 0, d = "", h = -1;
    for (let g = 1; g < i.length; ++g) {
      const _ = i[g];
      if (!d && (_ === "-" || _ === "+")) d = _;
      else {
        const S = Number(_);
        !c && S ? c = S : h === -1 && (h = n + g);
      }
    }
    h !== -1 && r(h, "UNEXPECTED_TOKEN", `Block scalar header includes extra characters: ${i}`);
    let f = false, b = "", w = i.length;
    for (let g = 1; g < e.length; ++g) {
      const _ = e[g];
      switch (_.type) {
        case "space":
          f = true;
        case "newline":
          w += _.source.length;
          break;
        case "comment":
          t && !f && r(_, "MISSING_CHAR", "Comments must be separated from other tokens by white space characters"), w += _.source.length, b = _.source.substring(1);
          break;
        case "error":
          r(_, "UNEXPECTED_TOKEN", _.message), w += _.source.length;
          break;
        default: {
          const S = `Unexpected token in block scalar header: ${_.type}`;
          r(_, "UNEXPECTED_TOKEN", S);
          const v = _.source;
          v && typeof v == "string" && (w += v.length);
        }
      }
    }
    return {
      mode: o,
      indent: c,
      chomp: d,
      comment: b,
      length: w
    };
  }
  function U0(n) {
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
  function B0(n, e, t) {
    const { offset: r, type: i, source: o, end: c } = n;
    let d, h;
    const f = (g, _, S) => t(r + g, _, S);
    switch (i) {
      case "scalar":
        d = Xe.PLAIN, h = $0(o, f);
        break;
      case "single-quoted-scalar":
        d = Xe.QUOTE_SINGLE, h = W0(o, f);
        break;
      case "double-quoted-scalar":
        d = Xe.QUOTE_DOUBLE, h = z0(o, f);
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
    const b = r + o.length, w = ds(c, b, e, t);
    return {
      value: h,
      type: d,
      comment: w.comment,
      range: [
        r,
        b,
        w.offset
      ]
    };
  }
  function $0(n, e) {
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
    return t && e(0, "BAD_SCALAR_START", `Plain value cannot start with ${t}`), Dd(n);
  }
  function W0(n, e) {
    return (n[n.length - 1] !== "'" || n.length === 1) && e(n.length, "MISSING_CHAR", "Missing closing 'quote"), Dd(n.slice(1, -1)).replace(/''/g, "'");
  }
  function Dd(n) {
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
  function z0(n, e) {
    let t = "";
    for (let r = 1; r < n.length - 1; ++r) {
      const i = n[r];
      if (!(i === "\r" && n[r + 1] === `
`)) if (i === `
`) {
        const { fold: o, offset: c } = H0(n, r);
        t += o, r = c;
      } else if (i === "\\") {
        let o = n[++r];
        const c = V0[o];
        if (c) t += c;
        else if (o === `
`) for (o = n[r + 1]; o === " " || o === "	"; ) o = n[++r + 1];
        else if (o === "\r" && n[r + 1] === `
`) for (o = n[++r + 1]; o === " " || o === "	"; ) o = n[++r + 1];
        else if (o === "x" || o === "u" || o === "U") {
          const d = o === "x" ? 2 : o === "u" ? 4 : 8;
          t += Y0(n, r + 1, d, e), r += d;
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
  function H0(n, e) {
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
  const V0 = {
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
  function Y0(n, e, t, r) {
    const i = n.substr(e, t), c = i.length === t && /^[0-9a-fA-F]+$/.test(i) ? parseInt(i, 16) : NaN;
    try {
      return String.fromCodePoint(c);
    } catch {
      const d = n.substr(e - 2, t + 2);
      return r(e - 2, "BAD_DQ_ESCAPE", `Invalid escape sequence ${d}`), d;
    }
  }
  function Ud(n, e, t, r) {
    const { value: i, type: o, comment: c, range: d } = e.type === "block-scalar" ? N0(n, e, r) : B0(e, n.options.strict, r), h = t ? n.directives.tagName(t.source, (w) => r(t, "TAG_RESOLVE_FAILED", w)) : null;
    let f;
    n.options.stringKeys && n.atKey ? f = n.schema[tr] : h ? f = q0(n.schema, i, h, t, r) : e.type === "scalar" ? f = j0(n, i, e, r) : f = n.schema[tr];
    let b;
    try {
      const w = f.resolve(i, (g) => r(t ?? e, "TAG_RESOLVE_FAILED", g), n.options);
      b = Ut(w) ? w : new Xe(w);
    } catch (w) {
      const g = w instanceof Error ? w.message : String(w);
      r(t ?? e, "TAG_RESOLVE_FAILED", g), b = new Xe(i);
    }
    return b.range = d, b.source = i, o && (b.type = o), h && (b.tag = h), f.format && (b.format = f.format), c && (b.comment = c), b;
  }
  function q0(n, e, t, r, i) {
    var _a2;
    if (t === "!") return n[tr];
    const o = [];
    for (const d of n.tags) if (!d.collection && d.tag === t) if (d.default && d.test) o.push(d);
    else return d;
    for (const d of o) if ((_a2 = d.test) == null ? void 0 : _a2.test(e)) return d;
    const c = n.knownTags[t];
    return c && !c.collection ? (n.tags.push(Object.assign({}, c, {
      default: false,
      test: void 0
    })), c) : (i(r, "TAG_RESOLVE_FAILED", `Unresolved tag: ${t}`, t !== "tag:yaml.org,2002:str"), n[tr]);
  }
  function j0({ atKey: n, directives: e, schema: t }, r, i, o) {
    const c = t.tags.find((d) => {
      var _a2;
      return (d.default === true || n && d.default === "key") && ((_a2 = d.test) == null ? void 0 : _a2.test(r));
    }) || t[tr];
    if (t.compat) {
      const d = t.compat.find((h) => {
        var _a2;
        return h.default && ((_a2 = h.test) == null ? void 0 : _a2.test(r));
      }) ?? t[tr];
      if (c.tag !== d.tag) {
        const h = e.tagString(c.tag), f = e.tagString(d.tag), b = `Value may be parsed as either ${h} or ${f}`;
        o(i, "TAG_RESOLVE_FAILED", b, true);
      }
    }
    return c;
  }
  function X0(n, e, t) {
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
  const G0 = {
    composeNode: Bd,
    composeEmptyNode: Nl
  };
  function Bd(n, e, t, r) {
    const i = n.atKey, { spaceBefore: o, comment: c, anchor: d, tag: h } = t;
    let f, b = true;
    switch (e.type) {
      case "alias":
        f = K0(n, e, r), (d || h) && r(e, "ALIAS_PROPS", "An alias node must not specify any properties");
        break;
      case "scalar":
      case "single-quoted-scalar":
      case "double-quoted-scalar":
      case "block-scalar":
        f = Ud(n, e, h, r), d && (f.anchor = d.source.substring(1));
        break;
      case "block-map":
      case "block-seq":
      case "flow-collection":
        try {
          f = F0(G0, n, e, t, r), d && (f.anchor = d.source.substring(1));
        } catch (w) {
          const g = w instanceof Error ? w.message : String(w);
          r(e, "RESOURCE_EXHAUSTION", g);
        }
        break;
      default: {
        const w = e.type === "error" ? e.message : `Unsupported token (type: ${e.type})`;
        r(e, "UNEXPECTED_TOKEN", w), b = false;
      }
    }
    return f ?? (f = Nl(n, e.offset, void 0, null, t, r)), d && f.anchor === "" && r(d, "BAD_ALIAS", "Anchor cannot be an empty string"), i && n.options.stringKeys && (!Ut(f) || typeof f.value != "string" || f.tag && f.tag !== "tag:yaml.org,2002:str") && r(h ?? e, "NON_STRING_KEY", "With stringKeys, all keys must be strings"), o && (f.spaceBefore = true), c && (e.type === "scalar" && e.source === "" ? f.comment = c : f.commentBefore = c), n.options.keepSourceTokens && b && (f.srcToken = e), f;
  }
  function Nl(n, e, t, r, { spaceBefore: i, comment: o, anchor: c, tag: d, end: h }, f) {
    const b = {
      type: "scalar",
      offset: X0(e, t, r),
      indent: -1,
      source: ""
    }, w = Ud(n, b, d, f);
    return c && (w.anchor = c.source.substring(1), w.anchor === "" && f(c, "BAD_ALIAS", "Anchor cannot be an empty string")), i && (w.spaceBefore = true), o && (w.comment = o, w.range[2] = h), w;
  }
  function K0({ options: n }, { offset: e, source: t, end: r }, i) {
    const o = new xl(t.substring(1));
    o.source === "" && i(e, "BAD_ALIAS", "Alias cannot be an empty string"), o.source.endsWith(":") && i(e + t.length - 1, "BAD_ALIAS", "Alias ending in : is ambiguous", true);
    const c = e + t.length, d = ds(r, c, n.strict, i);
    return o.range = [
      e,
      c,
      d.offset
    ], d.comment && (o.comment = d.comment), o;
  }
  function J0(n, e, { offset: t, start: r, value: i, end: o }, c) {
    const d = Object.assign({
      _directives: e
    }, n), h = new us(void 0, d), f = {
      atKey: false,
      atRoot: true,
      directives: h.directives,
      options: h.options,
      schema: h.schema
    }, b = _i(r, {
      indicator: "doc-start",
      next: i ?? (o == null ? void 0 : o[0]),
      offset: t,
      onError: c,
      parentIndent: 0,
      startOnNewline: true
    });
    b.found && (h.directives.docStart = true, i && (i.type === "block-map" || i.type === "block-seq") && !b.hasNewline && c(b.end, "MISSING_CHAR", "Block collection cannot start on same line with directives-end marker")), h.contents = i ? Bd(f, i, b, c) : Nl(f, b.end, r, null, b, c);
    const w = h.contents.range[2], g = ds(o, w, false, c);
    return g.comment && (h.comment = g.comment), h.range = [
      t,
      w,
      g.offset
    ], h;
  }
  function Ni(n) {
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
  function Yc(n) {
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
  class Z0 {
    constructor(e = {}) {
      this.doc = null, this.atDirectives = false, this.prelude = [], this.errors = [], this.warnings = [], this.onError = (t, r, i, o) => {
        const c = Ni(t);
        o ? this.warnings.push(new I0(c, r, i)) : this.errors.push(new Wi(c, r, i));
      }, this.directives = new _n({
        version: e.version || "1.2"
      }), this.options = e;
    }
    decorate(e, t) {
      const { comment: r, afterEmptyLine: i } = Yc(this.prelude);
      if (r) {
        const o = e.contents;
        if (t) e.comment = e.comment ? `${e.comment}
${r}` : r;
        else if (i || e.directives.docStart || !o) e.commentBefore = r;
        else if (Kt(o) && !o.flow && o.items.length > 0) {
          let c = o.items[0];
          Zt(c) && (c = c.key);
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
        comment: Yc(this.prelude).comment,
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
            const o = Ni(e);
            o[0] += t, this.onError(o, "BAD_DIRECTIVE", r, i);
          }), this.prelude.push(e.source), this.atDirectives = true;
          break;
        case "document": {
          const t = J0(this.options, this.directives, e, this.onError);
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
          const t = e.source ? `${e.message}: ${JSON.stringify(e.source)}` : e.message, r = new Wi(Ni(e), "UNEXPECTED_TOKEN", t);
          this.atDirectives || !this.doc ? this.errors.push(r) : this.doc.errors.push(r);
          break;
        }
        case "doc-end": {
          if (!this.doc) {
            const r = "Unexpected doc-end without preceding document";
            this.errors.push(new Wi(Ni(e), "UNEXPECTED_TOKEN", r));
            break;
          }
          this.doc.directives.docEnd = true;
          const t = ds(e.end, e.offset + e.source.length, this.doc.options.strict, this.onError);
          if (this.decorate(this.doc, true), t.comment) {
            const r = this.doc.comment;
            this.doc.comment = r ? `${r}
${t.comment}` : t.comment;
          }
          this.doc.range[2] = t.offset;
          break;
        }
        default:
          this.errors.push(new Wi(Ni(e), "UNEXPECTED_TOKEN", `Unsupported token ${e.type}`));
      }
    }
    *end(e = false, t = -1) {
      if (this.doc) this.decorate(this.doc, true), yield this.doc, this.doc = null;
      else if (e) {
        const r = Object.assign({
          _directives: this.directives
        }, this.options), i = new us(void 0, r);
        this.atDirectives && this.onError(t, "MISSING_CHAR", "Missing directives-end indicator line"), i.range = [
          0,
          t,
          t
        ], this.decorate(i, false), yield i;
      }
    }
  }
  const $d = "\uFEFF", Wd = "", zd = "", Ka = "";
  function Q0(n) {
    switch (n) {
      case $d:
        return "byte-order-mark";
      case Wd:
        return "doc-mode";
      case zd:
        return "flow-error-end";
      case Ka:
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
  function qn(n) {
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
  const qc = new Set("0123456789ABCDEFabcdef"), ew = new Set("0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz-#;/?:@&=+$_.!~*'()"), Is = new Set(",[]{}"), tw = new Set(` ,[]{}
\r	`), fa = (n) => !n || tw.has(n);
  class nw {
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
        if ((r === "---" || r === "...") && qn(this.buffer[e + 3])) return -1;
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
      if (e[0] === $d && (yield* this.pushCount(1), e = e.substring(1)), e[0] === "%") {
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
      return yield Wd, yield* this.parseLineStart();
    }
    *parseLineStart() {
      const e = this.charAt(0);
      if (!e && !this.atEnd) return this.setNext("line-start");
      if (e === "-" || e === ".") {
        if (!this.atEnd && !this.hasChars(4)) return this.setNext("line-start");
        const t = this.peek(3);
        if ((t === "---" || t === "...") && qn(this.charAt(3))) return yield* this.pushCount(3), this.indentValue = 0, this.indentNext = 0, t === "---" ? "doc" : "stream";
      }
      return this.indentValue = yield* this.pushSpaces(false), this.indentNext > this.indentValue && !qn(this.charAt(1)) && (this.indentNext = this.indentValue), yield* this.parseBlockStart();
    }
    *parseBlockStart() {
      const [e, t] = this.peek(2);
      if (!t && !this.atEnd) return this.setNext("block-start");
      if ((e === "-" || e === "?" || e === ":") && qn(t)) {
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
          return yield* this.pushUntil(fa), "doc";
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
      if ((r !== -1 && r < this.indentNext && i[0] !== "#" || r === 0 && (i.startsWith("---") || i.startsWith("...")) && qn(i[3])) && !(r === this.indentNext - 1 && this.flowLevel === 1 && (i[0] === "]" || i[0] === "}"))) return this.flowLevel = 0, yield zd, yield* this.parseLineStart();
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
          return yield* this.pushUntil(fa), "flow";
        case '"':
        case "'":
          return this.flowKey = true, yield* this.parseQuotedScalar();
        case ":": {
          const c = this.charAt(1);
          if (this.flowKey || qn(c) || c === ",") return this.flowKey = false, yield* this.pushCount(1), yield* this.pushSpaces(true), "flow";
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
      return yield* this.pushUntil((t) => qn(t) || t === "#");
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
      return yield Ka, yield* this.pushToIndex(e + 1, true), yield* this.parseLineStart();
    }
    *parsePlainScalar() {
      const e = this.flowLevel > 0;
      let t = this.pos - 1, r = this.pos - 1, i;
      for (; i = this.buffer[++r]; ) if (i === ":") {
        const o = this.buffer[r + 1];
        if (qn(o) || e && Is.has(o)) break;
        t = r;
      } else if (qn(i)) {
        let o = this.buffer[r + 1];
        if (i === "\r" && (o === `
` ? (r += 1, i = `
`, o = this.buffer[r + 1]) : t = r), o === "#" || e && Is.has(o)) break;
        if (i === `
`) {
          const c = this.continueScalar(r + 1);
          if (c === -1) break;
          r = Math.max(r, c - 2);
        }
      } else {
        if (e && Is.has(i)) break;
        t = r;
      }
      return !i && !this.atEnd ? this.setNext("plain-scalar") : (yield Ka, yield* this.pushToIndex(t + 1, true), e ? "flow" : "doc");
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
          return (yield* this.pushUntil(fa)) + (yield* this.pushSpaces(true)) + (yield* this.pushIndicators());
        case "-":
        case "?":
        case ":": {
          const e = this.flowLevel > 0, t = this.charAt(1);
          if (qn(t) || e && Is.has(t)) return e ? this.flowKey && (this.flowKey = false) : this.indentNext = this.indentValue + 1, (yield* this.pushCount(1)) + (yield* this.pushSpaces(true)) + (yield* this.pushIndicators());
        }
      }
      return 0;
    }
    *pushTag() {
      if (this.charAt(1) === "<") {
        let e = this.pos + 2, t = this.buffer[e];
        for (; !qn(t) && t !== ">"; ) t = this.buffer[++e];
        return yield* this.pushToIndex(t === ">" ? e + 1 : e, false);
      } else {
        let e = this.pos + 1, t = this.buffer[e];
        for (; t; ) if (ew.has(t)) t = this.buffer[++e];
        else if (t === "%" && qc.has(this.buffer[e + 1]) && qc.has(this.buffer[e + 2])) t = this.buffer[e += 3];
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
  class rw {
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
  function _r(n, e) {
    for (let t = 0; t < n.length; ++t) if (n[t].type === e) return true;
    return false;
  }
  function jc(n) {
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
  function Hd(n) {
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
  function Rs(n) {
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
  function ri(n) {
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
  function Xc(n) {
    if (n.start.type === "flow-seq-start") for (const e of n.items) e.sep && !e.value && !_r(e.start, "explicit-key-ind") && !_r(e.sep, "map-value-ind") && (e.key && (e.value = e.key), delete e.key, Hd(e.value) ? e.value.end ? Array.prototype.push.apply(e.value.end, e.sep) : e.value.end = e.sep : Array.prototype.push.apply(e.start, e.sep), delete e.sep);
  }
  class iw {
    constructor(e) {
      this.atNewLine = true, this.atScalar = false, this.indent = 0, this.offset = 0, this.onKeyLine = false, this.stack = [], this.source = "", this.type = "", this.lexer = new nw(), this.onNewLine = e;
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
      const t = Q0(e);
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
        switch (t.type === "block-scalar" ? t.indent = "indent" in r ? r.indent : 0 : t.type === "flow-collection" && r.type === "document" && (t.indent = 0), t.type === "flow-collection" && Xc(t), r.type) {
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
          i && !i.sep && !i.value && i.start.length > 0 && jc(i.start) === -1 && (t.indent === 0 || i.start.every((o) => o.type !== "comment" || o.indent < t.indent)) && (r.type === "document" ? r.end = i.start : r.items.push({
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
          jc(e.start) !== -1 ? (yield* this.pop(), yield* this.step()) : e.start.push(this.sourceToken);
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
        const t = Rs(this.peek(2)), r = ri(t);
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
            else if (_r(t.sep, "map-value-ind")) this.stack.push({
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
            else if (Hd(t.key) && !_r(t.sep, "newline")) {
              const c = ri(t.start), d = t.key, h = t.sep;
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
            else if (_r(t.start, "newline")) Object.assign(t, {
              key: null,
              sep: [
                this.sourceToken
              ]
            });
            else {
              const c = ri(t.start);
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
            }) : _r(t.sep, "map-value-ind") ? this.stack.push({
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
                if (!t.explicitKey && t.sep && !_r(t.sep, "newline")) {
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
          t.value || _r(t.start, "seq-item-ind") ? e.items.push({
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
          const i = Rs(r), o = ri(i);
          Xc(e);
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
          const t = Rs(e), r = ri(t);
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
          const t = Rs(e), r = ri(t);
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
  function sw(n) {
    const e = n.prettyErrors !== false;
    return {
      lineCounter: n.lineCounter || e && new rw() || null,
      prettyErrors: e
    };
  }
  function ow(n, e = {}) {
    const { lineCounter: t, prettyErrors: r } = sw(e), i = new iw(t == null ? void 0 : t.addNewLine), o = new Z0(e);
    let c = null;
    for (const d of o.compose(i.parse(n), true, n.length)) if (!c) c = d;
    else if (c.options.logLevel !== "silent") {
      c.errors.push(new Wi(d.range.slice(0, 2), "MULTIPLE_DOCS", "Source contains multiple documents; please use YAML.parseAllDocuments()"));
      break;
    }
    return r && t && (c.errors.forEach(Hc(n, t)), c.warnings.forEach(Hc(n, t))), c;
  }
  function gi(n, e, t) {
    let r;
    const i = ow(n, t);
    if (!i) return null;
    if (i.warnings.forEach((o) => md(i.options.logLevel, o)), i.errors.length > 0) {
      if (i.options.logLevel !== "silent") throw i.errors[0];
      i.errors = [];
    }
    return i.toJS(Object.assign({
      reviver: r
    }, t));
  }
  function Ja(n, e, t) {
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
    return os(n) && !r ? n.toString(t) : new us(n, r, t).toString(t);
  }
  const aw = (() => {
    const n = new Uint32Array(256);
    for (let e = 0; e < 256; e++) {
      let t = e;
      for (let r = 0; r < 8; r++) t = t & 1 ? 3988292384 ^ t >>> 1 : t >>> 1;
      n[e] = t >>> 0;
    }
    return n;
  })();
  function lw(n) {
    let e = 4294967295;
    for (let t = 0; t < n.length; t++) e = aw[(e ^ n[t]) & 255] ^ e >>> 8;
    return (e ^ 4294967295) >>> 0;
  }
  function cw(n) {
    const e = n.getHours() << 11 | n.getMinutes() << 5 | Math.floor(n.getSeconds() / 2), t = Math.max(1980, n.getFullYear()) - 1980 << 9 | n.getMonth() + 1 << 5 | n.getDate();
    return [
      e,
      t
    ];
  }
  function uw(n, e = /* @__PURE__ */ new Date()) {
    const t = new TextEncoder(), [r, i] = cw(e), o = [], c = [];
    let d = 0;
    for (const [_, S] of n) {
      const v = t.encode(_), T = lw(S), M = new Uint8Array(30 + v.length), E = new DataView(M.buffer);
      E.setUint32(0, 67324752, true), E.setUint16(4, 20, true), E.setUint16(6, 2048, true), E.setUint16(8, 0, true), E.setUint16(10, r, true), E.setUint16(12, i, true), E.setUint32(14, T, true), E.setUint32(18, S.length, true), E.setUint32(22, S.length, true), E.setUint16(26, v.length, true), M.set(v, 30);
      const R = new Uint8Array(46 + v.length), x = new DataView(R.buffer);
      x.setUint32(0, 33639248, true), x.setUint16(4, 20, true), x.setUint16(6, 20, true), x.setUint16(8, 2048, true), x.setUint16(10, 0, true), x.setUint16(12, r, true), x.setUint16(14, i, true), x.setUint32(16, T, true), x.setUint32(20, S.length, true), x.setUint32(24, S.length, true), x.setUint16(28, v.length, true), x.setUint32(42, d, true), R.set(v, 46), o.push(M, S), c.push(R), d += M.length + S.length;
    }
    const h = c.reduce((_, S) => _ + S.length, 0), f = new Uint8Array(22), b = new DataView(f.buffer);
    b.setUint32(0, 101010256, true), b.setUint16(8, n.length, true), b.setUint16(10, n.length, true), b.setUint32(12, h, true), b.setUint32(16, d, true);
    const w = new Uint8Array(d + h + f.length);
    let g = 0;
    for (const _ of [
      ...o,
      ...c,
      f
    ]) w.set(_, g), g += _.length;
    return w;
  }
  const Vd = (n) => n.length > 4 && n[0] === 80 && n[1] === 75 && n[2] === 3 && n[3] === 4;
  async function dw(n) {
    const e = new Blob([
      n
    ]).stream().pipeThrough(new DecompressionStream("deflate-raw"));
    return new Uint8Array(await new Response(e).arrayBuffer());
  }
  async function fw(n) {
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
      const h = e.getUint16(i + 10, true), f = e.getUint32(i + 20, true), b = e.getUint16(i + 28, true), w = e.getUint16(i + 30, true), g = e.getUint16(i + 32, true), _ = e.getUint32(i + 42, true), S = o.decode(n.subarray(i + 46, i + 46 + b)), v = _ + 30 + e.getUint16(_ + 26, true) + e.getUint16(_ + 28, true), T = n.subarray(v, v + f);
      S.endsWith("/") || (h === 0 ? c.set(S, T.slice()) : h === 8 && c.set(S, await dw(T))), i += 46 + b + w + g;
    }
    return c;
  }
  const Yd = "MICROPOLIS-GAME.yml", qd = "city.cty", jd = "city.mop", Xd = 27120, hw = `# MICROPOLIS-GAME.yml: a Micropolis game, saved with everything about how it was being played.
# It is an instance of the micropolis-game skill (skills/micropolis-game in MicropolisCore): the
# city is city.cty, the standard SimCity file any SimCity plays; city.mop adds each tile's tile
# set. Recorded play, snapshots and the journal go in the folders this file names.
`, pw = (n) => hw + Ja(n, {
    lineWidth: 100
  });
  function mw(n, e, t = []) {
    const r = new TextEncoder();
    return [
      [
        Yd,
        r.encode(pw(n))
      ],
      [
        qd,
        e.slice(0, Xd)
      ],
      [
        jd,
        e
      ],
      ...t
    ];
  }
  const ha = (n, e, t = []) => uw(mw(n, e, t));
  async function pa(n) {
    var _a2, _b2;
    if (!Vd(n)) return {
      game: null,
      city: n,
      files: /* @__PURE__ */ new Map()
    };
    const e = await fw(n), t = e.get(Yd), r = t ? gi(new TextDecoder().decode(t)) : null, i = e.get(((_a2 = r == null ? void 0 : r.city) == null ? void 0 : _a2.tiles) ?? jd) ?? e.get(((_b2 = r == null ? void 0 : r.city) == null ? void 0 : _b2.file) ?? qd) ?? null;
    return {
      game: r,
      city: i,
      files: e
    };
  }
  const ma = (n) => `${n.trim().replace(/[^A-Za-z0-9]+/g, "-").replace(/^-|-$/g, "") || "city"}.micropolis.zip`, zs = [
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
  ], ko = (n) => zs.find((e) => e.id === n) ?? null;
  function gw(n, e) {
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
  const vw = 0.5;
  function Gc(n) {
    const e = parseInt(n.slice(1), 16), t = e >> 16 & 255, r = e >> 8 & 255, i = e & 255;
    return (255 << 24 | i << 16 | r << 8 | t) >>> 0;
  }
  const Za = "micropolis-map-overlay";
  function yw() {
    var _a2, _b2;
    try {
      return ((_b2 = ko((_a2 = globalThis.localStorage) == null ? void 0 : _a2.getItem(Za))) == null ? void 0 : _b2.id) ?? "";
    } catch {
      return "";
    }
  }
  const jn = Ft({
    id: yw()
  });
  function zi(n) {
    var _a2;
    jn.id = ((_a2 = ko(n)) == null ? void 0 : _a2.id) ?? "";
    try {
      jn.id ? localStorage.setItem(Za, jn.id) : localStorage.removeItem(Za);
    } catch {
    }
  }
  const ww = "Micropolis City - Don Hopkins' Web Edition";
  function Kc(n, e = crypto.randomUUID(), t) {
    var _a2;
    const r = H, i = (_a2 = r.simulator) == null ? void 0 : _a2.micropolis, o = r.mapCamera, c = {
      ...o ? {
        view: {
          panX: ga(o.panX),
          panY: ga(o.panY),
          zoom: ga(o.zoom, 4)
        }
      } : {},
      tool: Mt.activeToolId,
      speed: r.speedId,
      paused: r.simPaused,
      tile_set: r.tileSet,
      overlay: jn.id || void 0,
      panels: JSON.parse(Yv()),
      tool_palette: {
        shown: Xt.shown,
        width: Xt.width
      }
    }, d = r.messageLog.slice(-500).map((h) => ({
      year: h.year,
      month: h.month,
      index: h.index,
      text: Zi(h.index),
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
      saved_by: ww,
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
  const ga = (n, e = 2) => Math.round(n * 10 ** e) / 10 ** e;
  function bw(n) {
    const e = n.ui ?? {}, t = H.simulator;
    if (e.panels) try {
      qv(JSON.stringify(e.panels));
    } catch {
    }
    e.tool_palette && (e.tool_palette.shown !== Xt.shown && Ds(), si(e.tool_palette.width ?? null)), typeof e.tile_set == "number" && t && (t.setTileSet(e.tile_set), pu(e.tile_set)), e.overlay !== void 0 && zi(e.overlay ?? ""), e.tool && Mt.setActiveTool(e.tool), e.speed && ki(e.speed).id === e.speed && Dt.dispatch(`sim.speed.${e.speed}`, {
      source: "panel"
    }), typeof e.paused == "boolean" && t && t.setPaused(e.paused), e.view && H.setMapCamera(e.view);
  }
  var _w = ne('<li class="svelte-1m9rd6u"><button type="button" role="option" title="Click to see it; double-click to load it"><span class="city-name svelte-1m9rd6u"> </span> <span class="facts svelte-1m9rd6u"> </span></button></li>'), Sw = ne("<dt>Score</dt><dd> </dd>", 1), kw = ne("<dt>Level</dt><dd> </dd>", 1), xw = ne("<dt>Speed</dt><dd> </dd>", 1), Tw = ne("<dt>Tile set</dt><dd> </dd>", 1), Ew = ne("<dt>Overlay</dt><dd> </dd>", 1), Aw = ne("<dt>Messages</dt><dd> </dd>", 1), Pw = ne("<!> <!> <!> <!> <!> <!>", 1), Mw = ne('<div class="detail svelte-1m9rd6u"><dl class="rows"><dt>Saved</dt> <dd> </dd> <!></dl> <div class="buttons svelte-1m9rd6u"><button type="button" class="primary svelte-1m9rd6u">Load</button> <button type="button" class="svelte-1m9rd6u">Overwrite</button> <button type="button" class="svelte-1m9rd6u">Download</button> <button type="button" class="danger svelte-1m9rd6u">Delete</button></div></div>'), Cw = ne('<ul class="saved svelte-1m9rd6u" role="listbox" aria-label="Saved games"></ul> <!>', 1), Iw = ne('<p class="none">No games saved yet.</p>'), Rw = ne("<option> </option>"), Lw = ne("<option> </option>"), Ow = ne('<option>Load scenario or city\u2026</option><optgroup label="Scenarios"></optgroup><hr/><optgroup label="Cities"></optgroup>', 1), Fw = ne('<p class="note svelte-1m9rd6u" role="status"> </p>'), Nw = ne('<div data-panel-body="city"><section class="group"><h3 class="group-title">This city</h3> <div class="indent stack svelte-1m9rd6u"><label class="name-row svelte-1m9rd6u"><span>Name:</span> <input type="text" class="svelte-1m9rd6u"/></label> <div class="buttons svelte-1m9rd6u"><button type="button" class="primary svelte-1m9rd6u" title="Save the game in this browser, as a new saved game">Save in browser</button> <button type="button" title="The city as a standard .cty file, which any SimCity plays" class="svelte-1m9rd6u">Download City</button> <button type="button" title="The whole game as a zip: the city, the panels, the view and the rest, as you have it now" class="svelte-1m9rd6u">Download Game</button> <button type="button" class="svelte-1m9rd6u">Open file\u2026</button></div> <input type="file" accept=".cty,.mop,.zip,application/zip,application/octet-stream" hidden=""/></div></section> <section class="group"><h3 class="group-title">Saved in this browser</h3> <!></section> <section class="group"><h3 class="group-title">Start over</h3> <div class="indent stack svelte-1m9rd6u"><select aria-label="Load scenario or city" class="svelte-1m9rd6u"><!></select> <button type="button" class="svelte-1m9rd6u">New random city</button></div></section> <!></div>');
  function Dw(n, e) {
    Tt(e, true);
    let t = K(Ft([])), r = K(""), i = K(null), o = K(null), c = K("");
    const d = () => H.attachedSimulator, h = se(() => {
      var _a2;
      return (((_a2 = d()) == null ? void 0 : _a2.cityFileNames) ?? []).map((J) => {
        const fe = J.split("/").pop().replace(/\.cty$/, ""), q = fe.startsWith("scenario_"), et = fe.replace(/^scenario_/, "").replace(/_/g, " ").replace(/\b\w/g, (Ze) => Ze.toUpperCase());
        return {
          path: J,
          name: et,
          scenario: q
        };
      }).sort((J, fe) => Number(fe.scenario) - Number(J.scenario) || J.name.localeCompare(fe.name));
    }), f = se(() => a(h).filter((J) => J.scenario)), b = se(() => a(h).filter((J) => !J.scenario));
    async function w() {
      try {
        O(t, await Xy(), true);
      } catch {
        O(i, "This browser will not keep cities.");
      }
    }
    Mr(() => {
      w(), O(r, H.cityName || "", true);
    });
    function g(J, fe) {
      const q = d();
      q && (fe && q.micropolis && q.micropolis.setCityName(fe), q.syncMapViews(), q.render(), H.syncFromEngine(), H.poke.bumpMap(), O(r, H.cityName || a(r), true), O(i, `Loaded ${J}.`));
    }
    let _ = null;
    const S = () => a(r).trim() || H.cityName || "My City";
    function v() {
      const J = S(), fe = Kc(J, _ == null ? void 0 : _.id, _);
      return _ = fe, fe;
    }
    function T(J, fe) {
      const q = new Set(a(t).filter((st) => st.id !== fe).map((st) => st.name.toLowerCase()));
      if (!q.has(J.toLowerCase())) return J;
      const et = J.replace(/\s+\d+$/, "");
      let Ze = 2;
      for (; q.has(`${et} ${Ze}`.toLowerCase()); ) Ze++;
      return `${et} ${Ze}`;
    }
    async function M(J) {
      const fe = d();
      if (!(fe == null ? void 0 : fe.micropolis) || !fe.micropolisengine) return;
      const q = fe.micropolis, et = J ? J.name : T(S()), Ze = {
        ...v(),
        name: et
      }, st = await Gy({
        ...J ? {
          id: J.id
        } : {},
        name: et,
        year: H.cityYear,
        month: H.cityMonth,
        population: Number(q.cityPop),
        funds: Number(q.totalFunds),
        bytes: ha(Ze, Us(fe.micropolisengine, q))
      });
      O(i, J ? `Saved over ${et}.` : `Saved ${et} in this browser.`, true), await w(), await D(st.id);
    }
    const E = () => M();
    let R = K(null), x = K(null);
    const C = se(() => a(t).find((J) => J.id === a(R)) ?? null);
    async function D(J) {
      O(R, J, true), O(x, null);
      const fe = await oa(J);
      !fe || a(R) !== J || O(x, fe.game ? gi(fe.game) : (await pa(fe.bytes)).game, true);
    }
    async function j() {
      var _a2;
      if (!a(R)) return;
      const J = (_a2 = a(C)) == null ? void 0 : _a2.name;
      await Ky(a(R)), O(R, null), O(x, null), await w(), O(i, `Deleted ${J}.`);
    }
    async function W(J) {
      const fe = d(), q = await oa(J);
      if (!(fe == null ? void 0 : fe.micropolis) || !fe.micropolisengine || !q) return;
      const et = await pa(q.bytes), Ze = et.game ?? (q.game ? gi(q.game) : null);
      if (!et.city || !Va(fe.micropolisengine, fe.micropolis, et.city)) {
        O(i, `Could not load ${q.name}.`);
        return;
      }
      g(q.name, q.name), te(Ze);
    }
    function te(J) {
      _ = J, J && bw(J);
    }
    async function ue(J) {
      const fe = await oa(J);
      fe && (Vd(fe.bytes) ? As(fe.bytes, ma(fe.name)) : As(ha(fe.game ? gi(fe.game) : Kc(fe.name), fe.bytes), ma(fe.name)));
    }
    function X() {
      const J = d();
      !(J == null ? void 0 : J.micropolis) || !J.micropolisengine || As(Us(J.micropolisengine, J.micropolis).slice(0, Xd), Jy(S()));
    }
    function G() {
      const J = d();
      !(J == null ? void 0 : J.micropolis) || !J.micropolisengine || As(ha(v(), Us(J.micropolisengine, J.micropolis)), ma(S()));
    }
    async function le(J) {
      var _a2;
      const fe = d();
      if (!J || !(fe == null ? void 0 : fe.micropolis) || !fe.micropolisengine) return;
      let q;
      try {
        q = await pa(new Uint8Array(await J.arrayBuffer()));
      } catch {
        O(i, `${J.name} is not a city or a game.`);
        return;
      }
      const et = ((_a2 = q.game) == null ? void 0 : _a2.name) ?? J.name.replace(/(\.micropolis)?\.(zip|cty|mop)$/i, "").replace(/[_-]+/g, " ");
      if (!q.city || !Va(fe.micropolisengine, fe.micropolis, q.city)) {
        O(i, `${J.name} is not a city or a game.`);
        return;
      }
      g(J.name, et), te(q.game);
    }
    function pe(J) {
      const fe = d();
      if (!(fe == null ? void 0 : fe.micropolis) || !J) return;
      const q = a(h).find((Ze) => Ze.path === J), et = q ? q.scenario ? `the ${q.name} scenario` : q.name : J;
      _ = null, fe.micropolis.loadCity(J) ? g(et, q == null ? void 0 : q.name) : O(i, `Could not load ${J}.`), O(c, "");
    }
    async function ge() {
      _ = null, await Dt.dispatch("city.generate-random", {
        source: "panel"
      }), g("a new random city");
    }
    var Re = Nw(), _e = I(Re), Pe = L(I(_e), 2), Se = I(Pe), Ie = L(I(Se), 2);
    Gt(Ie), P(Se);
    var Z = L(Se, 2), $ = I(Z), de = L($, 2), xe = L(de, 2), V = L(xe, 2);
    P(Z);
    var we = L(Z, 2);
    pn(we, (J) => O(o, J), () => a(o)), P(Pe), P(_e);
    var Oe = L(_e, 2), ye = L(I(Oe), 2);
    {
      var qe = (J) => {
        var fe = Cw(), q = dt(fe);
        ct(q, 21, () => a(t), (st) => st.id, (st, ot) => {
          var gt = _w(), Y = I(gt);
          let be;
          var De = I(Y), ze = I(De, true);
          P(De);
          var tt = L(De, 2), ft = I(tt);
          P(tt), P(Y), P(gt), ae((at, At, zt) => {
            be = ht(Y, 1, "open svelte-1m9rd6u", null, be, {
              selected: a(R) === a(ot).id
            }), he(Y, "aria-selected", a(R) === a(ot).id), oe(ze, a(ot).name), oe(ft, `${at ?? ""} \xB7 pop. ${At ?? ""} \xB7 ${zt ?? ""}`);
          }, [
            () => _l(a(ot).month, a(ot).year),
            () => Xi(a(ot).population),
            () => br(a(ot).funds)
          ]), re("click", Y, () => D(a(ot).id)), re("dblclick", Y, () => W(a(ot).id)), z(st, gt);
        }), P(q);
        var et = L(q, 2);
        {
          var Ze = (st) => {
            var ot = Mw(), gt = I(ot), Y = L(I(gt), 2), be = I(Y, true);
            P(Y);
            var De = L(Y, 2);
            {
              var ze = (Qe) => {
                const lt = se(() => a(x));
                var mn = Pw(), an = dt(mn);
                {
                  var yn = (vt) => {
                    var Te = Sw(), Ht = L(dt(Te)), nn = I(Ht, true);
                    P(Ht), ae((tn) => oe(nn, tn), [
                      () => Xi(a(lt).city.score)
                    ]), z(vt, Te);
                  };
                  Ce(an, (vt) => {
                    a(lt).city.score !== void 0 && vt(yn);
                  });
                }
                var Ge = L(an, 2);
                {
                  var wn = (vt) => {
                    var Te = kw(), Ht = L(dt(Te)), nn = I(Ht, true);
                    P(Ht), ae((tn) => oe(nn, tn), [
                      () => {
                        var _a2;
                        return ((_a2 = Qs.find((tn) => tn.value === a(lt).city.level)) == null ? void 0 : _a2.label) ?? a(lt).city.level;
                      }
                    ]), z(vt, Te);
                  };
                  Ce(Ge, (vt) => {
                    a(lt).city.level !== void 0 && vt(wn);
                  });
                }
                var en = L(Ge, 2);
                {
                  var dn = (vt) => {
                    var Te = xw(), Ht = L(dt(Te)), nn = I(Ht);
                    P(Ht), ae((tn) => oe(nn, `${tn ?? ""}${a(lt).ui.paused ? ", paused" : ""}`), [
                      () => ki(a(lt).ui.speed).label
                    ]), z(vt, Te);
                  };
                  Ce(en, (vt) => {
                    var _a2;
                    ((_a2 = a(lt).ui) == null ? void 0 : _a2.speed) && vt(dn);
                  });
                }
                var xn = L(en, 2);
                {
                  var gn = (vt) => {
                    var Te = Tw(), Ht = L(dt(Te)), nn = I(Ht, true);
                    P(Ht), ae(() => {
                      var _a2;
                      return oe(nn, ((_a2 = Xn[a(lt).ui.tile_set]) == null ? void 0 : _a2.label) ?? a(lt).ui.tile_set);
                    }), z(vt, Te);
                  };
                  Ce(xn, (vt) => {
                    var _a2;
                    ((_a2 = a(lt).ui) == null ? void 0 : _a2.tile_set) !== void 0 && vt(gn);
                  });
                }
                var Fn = L(xn, 2);
                {
                  var Tn = (vt) => {
                    var Te = Ew(), Ht = L(dt(Te)), nn = I(Ht, true);
                    P(Ht), ae((tn) => oe(nn, tn), [
                      () => {
                        var _a2;
                        return ((_a2 = ko(a(lt).ui.overlay)) == null ? void 0 : _a2.label) ?? a(lt).ui.overlay;
                      }
                    ]), z(vt, Te);
                  };
                  Ce(Fn, (vt) => {
                    var _a2;
                    ((_a2 = a(lt).ui) == null ? void 0 : _a2.overlay) && vt(Tn);
                  });
                }
                var Cr = L(Fn, 2);
                {
                  var fn = (vt) => {
                    var Te = Aw(), Ht = L(dt(Te)), nn = I(Ht, true);
                    P(Ht), ae((tn) => oe(nn, tn), [
                      () => Xi(a(lt).messages.length)
                    ]), z(vt, Te);
                  };
                  Ce(Cr, (vt) => {
                    var _a2;
                    ((_a2 = a(lt).messages) == null ? void 0 : _a2.length) && vt(fn);
                  });
                }
                z(Qe, mn);
              };
              Ce(De, (Qe) => {
                a(x) && Qe(ze);
              });
            }
            P(gt);
            var tt = L(gt, 2), ft = I(tt), at = L(ft, 2), At = L(at, 2), zt = L(At, 2);
            P(tt), P(ot), ae((Qe) => {
              oe(be, Qe), he(at, "title", `Save the game as it is now over ${a(C).name ?? ""}`);
            }, [
              () => new Date(a(C).savedAt).toLocaleString()
            ]), re("click", ft, () => W(a(C).id)), re("click", at, () => M(a(C))), re("click", At, () => ue(a(C).id)), re("click", zt, j), z(st, ot);
          };
          Ce(et, (st) => {
            a(C) && st(Ze);
          });
        }
        z(J, fe);
      }, ie = (J) => {
        var fe = Iw();
        z(J, fe);
      };
      Ce(ye, (J) => {
        a(t).length ? J(qe) : J(ie, -1);
      });
    }
    P(Oe);
    var ke = L(Oe, 2), Fe = L(I(ke), 2), $e = I(Fe);
    Qh($e, () => {
      var J = I($e), fe = Ow(), q = dt(fe);
      q.value = q.__value = "";
      var et = L(q);
      ct(et, 21, () => a(f), (st) => st.path, (st, ot) => {
        var gt = Rw(), Y = I(gt, true);
        P(gt);
        var be = {};
        ae(() => {
          oe(Y, a(ot).name), be !== (be = a(ot).path) && (gt.value = (gt.__value = a(ot).path) ?? "");
        }), z(st, gt);
      }), P(et);
      var Ze = L(et, 2);
      ct(Ze, 21, () => a(b), (st) => st.path, (st, ot) => {
        var gt = Lw(), Y = I(gt, true);
        P(gt);
        var be = {};
        ae(() => {
          oe(Y, a(ot).name), be !== (be = a(ot).path) && (gt.value = (gt.__value = a(ot).path) ?? "");
        }), z(st, gt);
      }), P(Ze), z(J, fe);
    });
    var Ve = L($e, 2);
    P(Fe), P(ke);
    var je = L(ke, 2);
    {
      var It = (J) => {
        var fe = Fw(), q = I(fe, true);
        P(fe), ae(() => oe(q, a(i))), z(J, fe);
      };
      Ce(je, (J) => {
        a(i) && J(It);
      });
    }
    P(Re), ae(() => he(Ie, "placeholder", H.cityName || "My City")), ep(Ie, () => a(r), (J) => O(r, J)), re("click", $, E), re("click", de, X), re("click", xe, G), re("click", V, () => {
      var _a2;
      return (_a2 = a(o)) == null ? void 0 : _a2.click();
    }), re("change", we, (J) => {
      var _a2;
      return le((_a2 = J.currentTarget.files) == null ? void 0 : _a2[0]);
    }), re("change", $e, () => pe(a(c))), Jh($e, () => a(c), (J) => O(c, J)), re("click", Ve, ge), z(n, Re), Et();
  }
  Qt([
    "click",
    "change",
    "dblclick"
  ]);
  const vi = {
    helicopter: 2,
    monster: 5,
    tornado: 6
  }, Uw = {
    21: vi.monster,
    22: vi.tornado,
    41: vi.helicopter
  }, Bw = (n) => Uw[n.index] ?? null, Gd = (n) => n.important || lp.has(n.index), $w = (n) => fu.has(n.index), Di = () => H.messageLog.filter(Gd), gr = Ft({
    at: null
  }), Bn = {
    get list() {
      return Di();
    },
    get index() {
      const n = Di().length;
      return gr.at === null ? n - 1 : Math.min(gr.at, n - 1);
    },
    get current() {
      return Di()[this.index] ?? null;
    },
    get following() {
      return gr.at === null;
    },
    previous() {
      const n = this.index;
      n > 0 && (gr.at = n - 1);
    },
    next() {
      const n = this.index, e = Di().length;
      gr.at = n + 1 >= e - 1 ? null : n + 1;
    },
    newest() {
      gr.at = null;
    },
    hold(n) {
      n >= 0 && (gr.at = n);
    },
    show(n) {
      const e = Di();
      for (let t = e.length - 1; t >= 0; t--) if (e[t].index === n) return gr.at = t === e.length - 1 ? null : t, true;
      return false;
    }
  };
  var Ww = ne('<button type="button" class="svelte-1dqtq2z"> </button>'), zw = ne('<div data-panel-body="disasters"><section class="group"><h3 class="group-title">Do not click!</h3> <div class="indent buttons svelte-1dqtq2z"></div></section> <label class="check svelte-1dqtq2z"><input type="checkbox"/> Disasters also happen on their own</label></div>');
  function Hw(n, e) {
    Tt(e, true);
    const t = se(() => {
      var _a2;
      H.optionsRevision;
      const w = (_a2 = H.attachedSimulator) == null ? void 0 : _a2.micropolis;
      return w ? Nu.disasters.get(w) : false;
    }), r = {
      monster: 21,
      tornado: 22
    };
    async function i(w) {
      var _a2;
      const g = await Dt.dispatch(`disaster.${w}`, {
        source: "panel"
      });
      if (g.handled !== false) {
        const _ = H.messageX, S = H.messageY;
        _ >= 0 && S >= 0 && H.panMapTo(_, S, true), wi("notice");
        return;
      }
      if ((_a2 = g.data) == null ? void 0 : _a2.busy) {
        Em(), r[w] !== void 0 && Bn.show(r[w]) && wi("notice"), Mt.setLastToolFeedback(g.message ?? null);
        return;
      }
      g.message && (Iu(), Mt.setLastToolFeedback(g.message));
    }
    async function o(w) {
      await Dt.dispatch("options.set", {
        source: "panel",
        args: {
          option: "disasters",
          on: w
        }
      }), H.bumpOptions();
    }
    var c = zw(), d = I(c), h = L(I(d), 2);
    ct(h, 21, () => Uu, (w) => w.id, (w, g) => {
      var _ = Ww(), S = I(_, true);
      P(_), ae(() => oe(S, a(g).label)), re("click", _, () => i(a(g).id)), z(w, _);
    }), P(h), P(d);
    var f = L(d, 2), b = I(f);
    Gt(b), Cn(), P(f), P(c), ae(() => Ln(b, a(t))), re("change", b, (w) => o(w.currentTarget.checked)), z(n, c), Et();
  }
  Qt([
    "click",
    "change"
  ]);
  var Vw = ne('<label class="check svelte-1kbrrw1"><input type="checkbox"/> <span> </span></label>'), Yw = ne("<option> </option>"), qw = ne('<label class="check svelte-1kbrrw1"><input type="radio" name="game-level"/> </label>'), jw = ne('<div data-panel-body="options"><section class="group"><h3 class="group-title">Options</h3> <div class="indent list svelte-1kbrrw1"></div></section> <section class="group"><h3 class="group-title">Tile set</h3> <div class="indent"><select aria-label="Tile set" class="svelte-1kbrrw1"></select> <span class="keys svelte-1kbrrw1"><kbd class="svelte-1kbrrw1">-</kbd> <kbd class="svelte-1kbrrw1">=</kbd></span></div></section> <section class="group"><h3 class="group-title">Game level</h3> <div class="indent levels svelte-1kbrrw1" role="radiogroup" aria-label="Game level"></div></section></div>');
  function Xw(n, e) {
    Tt(e, true);
    const t = se(() => {
      var _a2;
      H.optionsRevision, H.gameLevel;
      const S = (_a2 = H.attachedSimulator) == null ? void 0 : _a2.micropolis;
      return {
        on: Object.fromEntries(Zs.map((v) => [
          v.id,
          S ? v.get(S) : false
        ])),
        level: H.gameLevel
      };
    });
    async function r(S, v) {
      await Dt.dispatch("options.set", {
        source: "panel",
        args: {
          option: S,
          on: v
        }
      }), H.bumpOptions();
    }
    async function i(S) {
      await Dt.dispatch("options.level", {
        source: "panel",
        args: {
          level: S.toLowerCase()
        }
      }), H.syncFromEngine();
    }
    var o = jw(), c = I(o), d = L(I(c), 2);
    ct(d, 21, () => Zs, (S) => S.id, (S, v) => {
      var T = Vw(), M = I(T);
      Gt(M);
      var E = L(M, 2), R = I(E, true);
      P(E), P(T), ae(() => {
        he(T, "title", a(v).about), Ln(M, a(t).on[a(v).id]), oe(R, a(v).label);
      }), re("change", M, (x) => r(a(v).id, x.currentTarget.checked)), z(S, T);
    }), P(d), P(c);
    var h = L(c, 2), f = L(I(h), 2), b = I(f);
    ct(b, 21, () => Xn, (S) => S.id, (S, v) => {
      var T = Yw(), M = I(T, true);
      P(T);
      var E = {};
      ae(() => {
        oe(M, a(v).label), E !== (E = a(v).id) && (T.value = (T.__value = a(v).id) ?? "");
      }), z(S, T);
    }), P(b);
    var w;
    ao(b), Cn(2), P(f), P(h);
    var g = L(h, 2), _ = L(I(g), 2);
    ct(_, 21, () => Qs, (S) => S.value, (S, v) => {
      var T = qw(), M = I(T);
      Gt(M);
      var E = L(M);
      P(T), ae(() => {
        Ln(M, a(t).level === a(v).value), oe(E, ` ${a(v).label ?? ""}`);
      }), re("change", M, () => i(a(v).label)), z(S, T);
    }), P(_), P(g), P(o), ae(() => {
      var _a2, _b2, _c2;
      w !== (w = (_a2 = Xn[H.tileSet]) == null ? void 0 : _a2.id) && (b.value = (b.__value = (_b2 = Xn[H.tileSet]) == null ? void 0 : _b2.id) ?? "", ns(b, (_c2 = Xn[H.tileSet]) == null ? void 0 : _c2.id));
    }), re("change", b, (S) => void Dt.dispatch("tile-set.set", {
      source: "panel",
      args: {
        set: S.currentTarget.value
      }
    })), z(n, o), Et();
  }
  Qt([
    "change"
  ]);
  var Gw = ne("<span> </span>"), Kw = ne('<div data-panel-body="speed"><section class="group"><h3 class="group-title">Speed</h3> <label class="indent speed svelte-pp38xc"><span class="name"> </span> <span class="rate svelte-pp38xc" title="Simulation steps a second"> </span> <kbd title="Its key" class="svelte-pp38xc"> </kbd> <input type="range" min="0" step="1" class="svelte-pp38xc"/> <span class="notches svelte-pp38xc" aria-hidden="true"></span></label></section> <label class="pause svelte-pp38xc"><input type="checkbox"/> Pause <kbd class="svelte-pp38xc">0</kbd></label></div>');
  function Jw(n, e) {
    Tt(e, true);
    const t = se(() => ki(H.speedId)), r = se(() => Gn.indexOf(a(t))), i = (R) => {
      const x = Gn[R];
      x && x.id !== H.speedId && Dt.dispatch(`sim.speed.${x.id}`, {
        source: "panel"
      });
    }, o = () => void Dt.dispatch("sim.toggle-pause", {
      source: "panel"
    });
    var c = Kw(), d = I(c), h = L(I(d), 2), f = I(h), b = I(f, true);
    P(f);
    var w = L(f, 2), g = I(w);
    P(w);
    var _ = L(w, 2), S = I(_, true);
    P(_);
    var v = L(_, 2);
    Gt(v);
    var T = L(v, 2);
    ct(T, 23, () => Gn, (R) => R.id, (R, x, C) => {
      var D = Gw();
      let j;
      var W = I(D, true);
      P(D), ae(() => {
        he(D, "title", a(x).label), j = ht(D, 1, "svelte-pp38xc", null, j, {
          on: a(C) === a(r)
        }), oe(W, a(x).key);
      }), z(R, D);
    }), P(T), P(h), P(d);
    var M = L(d, 2), E = I(M);
    Gt(E), Cn(2), P(M), P(c), ae((R) => {
      oe(b, a(t).label), oe(g, `${R ?? ""} steps/s`), oe(S, a(t).key), he(v, "max", Gn.length - 1), Pr(v, a(r)), he(v, "aria-valuetext", a(t).label), Ln(E, H.simPaused);
    }, [
      () => Math.round(uu(a(t)))
    ]), re("input", v, (R) => i(Number(R.currentTarget.value))), re("change", E, o), z(n, c), Et();
  }
  Qt([
    "input",
    "change"
  ]);
  const Zw = [
    "Crime",
    "Pollution",
    "Housing costs",
    "Taxes",
    "Traffic",
    "Unemployment",
    "Fires"
  ], Qw = [
    "Village",
    "Town",
    "City",
    "Capital",
    "Metropolis",
    "Megalopolis"
  ], eb = [
    "Easy",
    "Medium",
    "Hard"
  ], Jc = (n) => (n == null ? void 0 : n.value) ?? Number(n);
  function tb() {
    var _a2;
    H.evaluationRevision, H.cityPop, H.cityScore;
    const n = ((_a2 = H.attachedSimulator) == null ? void 0 : _a2.micropolis) ?? null;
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
        name: Zw[o] ?? `Problem ${o}`,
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
      cityClass: Qw[Jc(n.cityClass)] ?? "",
      gameLevel: eb[Jc(n.gameLevel)] ?? "",
      score: n.cityScore,
      scoreChange: n.cityScoreDelta
    };
  }
  var nb = ne("<dt> </dt> <dd> </dd>", 1), rb = ne('<dl class="rows"></dl>'), ib = ne('<p class="none">No complaints yet.</p>'), sb = ne('<div data-panel-body="evaluation"><section class="group"><h3 class="group-title">Public opinion</h3> <p class="question indent">Is the mayor doing a good job?</p> <dl class="rows"><dt>Yes</dt> <dd> </dd> <dt>No</dt> <dd> </dd></dl></section> <section class="group"><h3 class="group-title">Worst problems</h3> <!></section> <section class="group"><h3 class="group-title">Statistics</h3> <dl class="rows"><dt>Population</dt> <dd> </dd> <dt>Net migration</dt> <dd> </dd> <dt>Assessed value</dt> <dd> </dd> <dt>Category</dt> <dd> </dd> <dt>Game level</dt> <dd> </dd></dl></section> <section class="group"><h3 class="group-title">Score</h3> <dl class="rows"><dt>Overall</dt> <dd> </dd> <dt>Annual change</dt> <dd> </dd></dl></section></div>');
  function ob(n, e) {
    Tt(e, true);
    const t = se(tb);
    var r = sb(), i = I(r), o = L(I(i), 4), c = L(I(o), 2), d = I(c);
    P(c);
    var h = L(c, 4), f = I(h);
    P(h), P(o), P(i);
    var b = L(i, 2), w = L(I(b), 2);
    {
      var g = (Pe) => {
        var Se = rb();
        ct(Se, 21, () => a(t).problems, (Ie) => Ie.name, (Ie, Z) => {
          var $ = nb(), de = dt($), xe = I(de, true);
          P(de);
          var V = L(de, 2), we = I(V);
          P(V), ae(() => {
            oe(xe, a(Z).name), oe(we, `${a(Z).percent ?? ""}%`);
          }), z(Ie, $);
        }), P(Se), z(Pe, Se);
      }, _ = (Pe) => {
        var Se = ib();
        z(Pe, Se);
      };
      Ce(w, (Pe) => {
        a(t).problems.length ? Pe(g) : Pe(_, -1);
      });
    }
    P(b);
    var S = L(b, 2), v = L(I(S), 2), T = L(I(v), 2), M = I(T, true);
    P(T);
    var E = L(T, 4);
    let R;
    var x = I(E, true);
    P(E);
    var C = L(E, 4), D = I(C, true);
    P(C);
    var j = L(C, 4), W = I(j, true);
    P(j);
    var te = L(j, 4), ue = I(te, true);
    P(te), P(v), P(S);
    var X = L(S, 2), G = L(I(X), 2), le = L(I(G), 2), pe = I(le, true);
    P(le);
    var ge = L(le, 4);
    let Re;
    var _e = I(ge, true);
    P(ge), P(G), P(X), P(r), ae((Pe, Se, Ie, Z, $) => {
      oe(d, `${a(t).yes ?? ""}%`), oe(f, `${a(t).no ?? ""}%`), oe(M, Pe), R = ht(E, 1, "", null, R, {
        positive: a(t).migration > 0,
        negative: a(t).migration < 0
      }), oe(x, Se), oe(D, Ie), oe(W, a(t).cityClass), oe(ue, a(t).gameLevel), oe(pe, Z), Re = ht(ge, 1, "", null, Re, {
        positive: a(t).scoreChange > 0,
        negative: a(t).scoreChange < 0
      }), oe(_e, $);
    }, [
      () => Xi(a(t).population),
      () => Dc(a(t).migration),
      () => br(a(t).assessedValue),
      () => Xi(a(t).score),
      () => Dc(a(t).scoreChange)
    ]), z(n, r), Et();
  }
  const Qa = [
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
  ], ab = {
    ten: "10 years",
    "hundred-twenty": "120 years"
  }, lb = {
    ten: 0,
    "hundred-twenty": 1
  }, Zc = [
    "res",
    "com",
    "ind"
  ];
  function cb(n) {
    var _a2;
    H.historyRevision, H.cityTime;
    const e = ((_a2 = H.attachedSimulator) == null ? void 0 : _a2.micropolis) ?? null;
    if (!e) return [];
    const t = /* @__PURE__ */ new Map();
    for (const o of Qa) {
      const c = e.getHistorySeries(o.type, lb[n]);
      t.set(o.id, c.slice().reverse());
    }
    const r = Math.max(...Zc.flatMap((o) => t.get(o))), i = r > 128 ? 128 / r : 1;
    return Qa.map((o) => {
      const c = Zc.includes(o.id) ? i : 1;
      return {
        info: o,
        values: t.get(o.id).map((d) => Math.max(0, Math.min(255, d * c)) / 256)
      };
    });
  }
  var ub = ne('<label class="svelte-13wj123"><input type="radio" name="graph-scale"/> </label>'), db = Jn('<line x1="0" stroke="#a0a0a0" stroke-width="0.5" vector-effect="non-scaling-stroke"></line>'), fb = Jn('<polyline fill="none" stroke-width="2" vector-effect="non-scaling-stroke"></polyline>'), hb = ne('<label class="key svelte-13wj123"><input type="checkbox"/> <span class="swatch svelte-13wj123"></span> </label>'), pb = ne('<div class="graph svelte-13wj123" data-panel-body="graph"><div class="scales svelte-13wj123" role="radiogroup" aria-label="Time span"></div> <svg preserveAspectRatio="none" role="img" aria-label="City history graph" class="svelte-13wj123"><rect fill="#bfbfbf"></rect><!><!></svg> <div role="separator" aria-orientation="horizontal" aria-label="Make the graph taller or shorter" title="Drag to make the graph taller or shorter; double-click for its own height"></div> <div class="legend svelte-13wj123"></div></div>');
  function mb(n, e) {
    Tt(e, true);
    let t = K(false);
    function r(R) {
      if (R.button !== 0) return;
      const x = R.currentTarget, C = x.closest(".body");
      if (!C) return;
      R.preventDefault(), x.setPointerCapture(R.pointerId), O(t, true);
      const D = R.clientY, j = C.getBoundingClientRect().height, W = (ue) => Yi("graph", j + (ue.clientY - D)), te = () => {
        O(t, false), x.removeEventListener("pointermove", W), x.removeEventListener("pointerup", te), x.removeEventListener("pointercancel", te);
      };
      x.addEventListener("pointermove", W), x.addEventListener("pointerup", te), x.addEventListener("pointercancel", te);
    }
    let i = K("ten"), o = Ft({
      res: true,
      com: true,
      ind: true,
      money: true,
      crime: true,
      pollution: true
    });
    const c = se(() => cb(a(i))), d = 240, h = 128;
    function f(R) {
      const x = R.length > 1 ? d / (R.length - 1) : d;
      return R.map((C, D) => `${(D * x).toFixed(1)},${(h - C * h).toFixed(1)}`).join(" ");
    }
    var b = pb(), w = I(b);
    ct(w, 21, () => Object.entries(ab), ([R, x]) => R, (R, x) => {
      var C = se(() => Bh(a(x), 2));
      let D = () => a(C)[0], j = () => a(C)[1];
      var W = ub(), te = I(W);
      Gt(te);
      var ue = L(te);
      P(W), ae(() => {
        Pr(te, D()), Ln(te, a(i) === D()), oe(ue, ` ${j() ?? ""}`);
      }), re("change", te, () => O(i, D(), true)), z(R, W);
    }), P(w);
    var g = L(w, 2);
    he(g, "viewBox", "0 0 240 128");
    var _ = I(g);
    he(_, "width", d), he(_, "height", h);
    var S = L(_);
    ct(S, 16, () => [
      0.25,
      0.5,
      0.75
    ], (R) => R, (R, x) => {
      var C = db();
      he(C, "x2", d), ae(() => {
        he(C, "y1", h * x), he(C, "y2", h * x);
      }), z(R, C);
    });
    var v = L(S);
    ct(v, 17, () => a(c), (R) => R.info.id, (R, x) => {
      var C = On(), D = dt(C);
      {
        var j = (W) => {
          var te = fb();
          ae((ue) => {
            he(te, "points", ue), he(te, "stroke", a(x).info.colour);
          }, [
            () => f(a(x).values)
          ]), z(W, te);
        };
        Ce(D, (W) => {
          o[a(x).info.id] && W(j);
        });
      }
      z(R, C);
    }), P(g);
    var T = L(g, 2);
    let M;
    var E = L(T, 2);
    ct(E, 21, () => Qa, (R) => R.id, (R, x) => {
      var C = hb(), D = I(C);
      Gt(D);
      var j = L(D, 2);
      let W;
      var te = L(j);
      P(C), ae(() => {
        Ln(D, o[a(x).id]), W = Ct(j, "", W, {
          background: a(x).colour
        }), oe(te, ` ${a(x).label ?? ""}`);
      }), re("change", D, (ue) => o[a(x).id] = ue.currentTarget.checked), z(R, C);
    }), P(E), P(b), ae(() => M = ht(T, 1, "split svelte-13wj123", null, M, {
      active: a(t)
    })), re("pointerdown", T, r), re("dblclick", T, () => Yi("graph", null)), z(n, b), Et();
  }
  Qt([
    "change",
    "pointerdown",
    "dblclick"
  ]);
  var gb = ne('<button type="button" class="text place svelte-61lacj" title="Go there"> </button>'), vb = ne('<span class="text svelte-61lacj"> </span>'), yb = ne('<li><span class="when svelte-61lacj"> </span> <!></li>'), wb = ne('<ol class="svelte-61lacj"></ol>'), bb = ne('<p class="none svelte-61lacj">No messages yet.</p>'), _b = ne('<div class="messages svelte-61lacj" data-panel-body="messages"><!></div>');
  function Sb(n, e) {
    Tt(e, true);
    const t = se(() => [
      ...H.messageLog
    ].reverse());
    var r = _b(), i = I(r);
    {
      var o = (d) => {
        var h = wb();
        ct(h, 23, () => a(t), (f, b) => a(t).length - b, (f, b) => {
          var w = yb();
          let g;
          var _ = I(w), S = I(_, true);
          P(_);
          var v = L(_, 2);
          {
            var T = (E) => {
              var R = gb(), x = I(R, true);
              P(R), ae((C) => oe(x, C), [
                () => Zi(a(b).index)
              ]), re("click", R, () => H.panMapTo(a(b).x, a(b).y, true)), z(E, R);
            }, M = (E) => {
              var R = vb(), x = I(R, true);
              P(R), ae((C) => oe(x, C), [
                () => Zi(a(b).index)
              ]), z(E, R);
            };
            Ce(v, (E) => {
              a(b).x >= 0 && a(b).y >= 0 ? E(T) : E(M, -1);
            });
          }
          P(w), ae((E) => {
            g = ht(w, 1, "svelte-61lacj", null, g, {
              important: a(b).important
            }), oe(S, E);
          }, [
            () => _l(a(b).month, a(b).year)
          ]), z(f, w);
        }), P(h), z(d, h);
      }, c = (d) => {
        var h = bb();
        z(d, h);
      };
      Ce(i, (d) => {
        a(t).length ? d(o) : d(c, -1);
      });
    }
    P(r), z(n, r), Et();
  }
  Qt([
    "click"
  ]);
  const kb = "" + new URL("../assets/tilessm.CqZprp4v.png", import.meta.url).href;
  var xb = ne("<option> </option>"), Tb = ne('<span class="swatch svelte-6tafd5" title="Falling"></span>'), Eb = ne('<span class="swatch svelte-6tafd5" title="More of it, more of these pixels"></span> <!>', 1), Ab = ne('<div data-panel-body="map" class="map-panel svelte-6tafd5"><label class="choose svelte-6tafd5"><span>Overlay:</span> <button type="button" class="pie-button svelte-6tafd5" title="Choose an overlay from a pie menu" aria-label="Choose an overlay from a pie menu">\u{1F967}</button> <select class="svelte-6tafd5"><option>None</option><!></select> <!></label> <div class="map svelte-6tafd5" role="img" aria-label="The whole city; press or drag to move the map there"><canvas></canvas> <canvas class="over svelte-6tafd5"></canvas></div></div> <!>', 1);
  function Pb(n, e) {
    Tt(e, true);
    const t = qi({
      count: 10,
      first: 0,
      clockwise: true,
      label: "Overlay"
    }, [
      ...zs.slice(0, 5).map((Y) => ({
        label: Y.label,
        action: Y.id
      })),
      {
        label: "None",
        action: ""
      },
      ...zs.slice(5).map((Y) => ({
        label: Y.label,
        action: Y.id
      }))
    ]);
    let r = K(null);
    xt(() => {
      if (a(r)) return wl();
    });
    let i = K(true), o = "";
    function c(Y) {
      ul(Y), zi(typeof (Y == null ? void 0 : Y.action) == "string" ? Y.action : o);
    }
    function d(Y) {
      o = jn.id, Y.preventDefault(), Y.currentTarget.setPointerCapture(Y.pointerId), O(i, true), O(r, {
        x: Y.clientX,
        y: Y.clientY
      }, true);
    }
    function h(Y) {
      if (Y.key !== "Enter" && Y.key !== " ") return;
      Y.preventDefault();
      const be = Y.currentTarget.getBoundingClientRect();
      o = jn.id, O(i, false), O(r, {
        x: be.left + be.width / 2,
        y: be.top + be.height / 2
      }, true);
    }
    function f(Y, be) {
      O(r, null), dl(), typeof (be == null ? void 0 : be.action) == "string" && zi(be.action);
    }
    function b() {
      O(r, null), zi(o), fl();
    }
    const w = 3, g = 1023, _ = 250, S = 100;
    let v = K(null), T = K(null), M = K(null), E = K(120), R = K(100), x = K(Ft({
      left: 0,
      top: 0,
      width: 0,
      height: 0
    }));
    const C = se(() => ko(jn.id));
    let D = null, j = 0, W = null;
    async function te() {
      const Y = new Image();
      Y.src = kb, await Y.decode();
      const be = document.createElement("canvas");
      be.width = Y.width, be.height = Y.height;
      const De = be.getContext("2d");
      De.drawImage(Y, 0, 0);
      const ze = new Uint32Array(De.getImageData(0, 0, Y.width, Y.height).data.buffer);
      j = Math.floor(Y.height / w), D = new Uint32Array(j * w * w);
      for (let tt = 0; tt < j; tt++) for (let ft = 0; ft < w; ft++) for (let at = 0; at < w; at++) D[tt * 9 + ft * w + at] = ze[(tt * w + ft) * Y.width + at];
    }
    function ue() {
      const Y = H.memory.mapU16, be = H.memory.bounds();
      if (!Y || !be || !D || !a(T)) return;
      (be.w !== a(E) || be.h !== a(R)) && (O(E, be.w, true), O(R, be.h, true));
      const De = a(E) * w, ze = a(R) * w;
      (!W || W.width !== De || W.height !== ze) && (W = new ImageData(De, ze));
      const tt = new Uint32Array(W.data.buffer);
      for (let ft = 0; ft < a(E); ft++) for (let at = 0; at < a(R); at++) {
        let At = Y[ft * a(R) + at] & g;
        At >= j && (At = 0);
        const zt = At * 9, Qe = at * w * De + ft * w;
        for (let lt = 0; lt < w; lt++) for (let mn = 0; mn < w; mn++) tt[Qe + lt * De + mn] = D[zt + lt * w + mn];
      }
      (a(T).width !== De || a(T).height !== ze) && (a(T).width = De, a(T).height = ze, X()), a(T).getContext("2d").putImageData(W, 0, 0);
    }
    function X() {
      if (!a(v) || !a(T) || !a(M) || !a(T).width) return;
      const Y = a(v).getBoundingClientRect(), be = Math.min(Y.width / a(T).width, Y.height / a(T).height), De = a(T).width * be, ze = a(T).height * be;
      O(x, {
        left: (Y.width - De) / 2,
        top: (Y.height - ze) / 2,
        width: De,
        height: ze
      }, true), O(Se, be < 1);
      const tt = window.devicePixelRatio || 1, ft = Math.max(1, Math.round(De * tt)), at = Math.max(1, Math.round(ze * tt));
      (a(M).width !== ft || a(M).height !== at) && (a(M).width = ft, a(M).height = at), Pe();
    }
    let G = null, le = null, pe = null, ge = 2654435769;
    function Re() {
      return ge ^= ge << 13, ge ^= ge >>> 17, ge ^= ge << 5, (ge >>> 0) / 4294967296;
    }
    function _e() {
      var _a2;
      const Y = (_a2 = H.simulator) == null ? void 0 : _a2.micropolis;
      if (!a(C) || !(Y == null ? void 0 : Y.getDataMap)) {
        G = null;
        return;
      }
      const be = Y.getDataMap(a(C).which);
      (be == null ? void 0 : be.data) && (le = {
        data: [],
        blockSize: be.blockSize,
        width: be.width,
        height: be.height
      }, G = gw(a(C), be));
    }
    function Pe() {
      if (!a(M) || !a(M).width) return;
      const Y = a(M).getContext("2d"), be = a(M).width, De = a(M).height;
      if (Y.clearRect(0, 0, be, De), a(C) && G && le) {
        (!pe || pe.width !== be || pe.height !== De) && (pe = new ImageData(be, De));
        const Qe = new Uint32Array(pe.data.buffer);
        Qe.fill(0);
        const lt = Gc(a(C).color), mn = Gc(a(C).negative ?? a(C).color), an = le.blockSize, yn = le.height, Ge = a(E) / be, wn = a(R) / De;
        for (let en = 0; en < De; en++) {
          const dn = Math.floor((en + 0.5) * wn / an), xn = en * be;
          for (let gn = 0; gn < be; gn++) {
            const Fn = Math.floor((gn + 0.5) * Ge / an), Tn = G[Fn * yn + dn];
            Tn !== 0 && Re() < Math.abs(Tn) * vw && (Qe[xn + gn] = Tn > 0 ? lt : mn);
          }
        }
        Y.putImageData(pe, 0, 0);
      }
      const ze = H.mapView;
      if (ze.w <= 0) return;
      const tt = be / a(E), ft = De / a(R), at = window.devicePixelRatio || 1, At = (ze.x - ze.w / 2) * tt, zt = (ze.y - ze.h / 2) * ft;
      Y.lineWidth = 2 * at, Y.strokeStyle = "rgba(0, 0, 0, 0.7)", Y.strokeRect(At + at, zt + at, ze.w * tt, ze.h * ft), Y.lineWidth = 1.5 * at, Y.strokeStyle = "#ffffff", Y.strokeRect(At, zt, ze.w * tt, ze.h * ft);
    }
    xt(() => {
      H.mapView, Pe();
    }), xt(() => {
      H.mapRevision, ue(), _e();
    }), xt(() => {
      jn.id, _e(), Pe();
    });
    let Se = K(false);
    xt(() => {
      const Y = H.quake;
      if (!(!Y.strength || !a(v))) return pl(a(v), Y.strength, Y.at);
    }), Mr(() => {
      const Y = new ResizeObserver(X);
      a(v) && Y.observe(a(v));
      let be = 0, De = 0;
      return te().then(() => {
        ue(), _e(), X(), be = window.setInterval(() => {
          ue(), _e();
        }, _), De = window.setInterval(() => {
          a(C) && Pe();
        }, S);
      }), () => {
        clearInterval(be), clearInterval(De), Y.disconnect();
      };
    });
    function Ie(Y) {
      if (!a(v) || a(x).width <= 0) return null;
      const be = a(v).getBoundingClientRect(), De = (Y.clientX - be.left - a(x).left) / a(x).width * a(E), ze = (Y.clientY - be.top - a(x).top) / a(x).height * a(R);
      return [
        Math.max(0, Math.min(a(E), De)),
        Math.max(0, Math.min(a(R), ze))
      ];
    }
    function Z(Y) {
      Y.preventDefault();
      const be = Math.exp(-Y.deltaY * (Y.deltaMode === 1 ? 0.05 : 15e-4)), De = Math.max(0.8, Math.min(1.25, be));
      Dt.dispatch(De > 1 ? "view.zoom-in" : "view.zoom-out", {
        source: "panel",
        args: {
          factor: De
        }
      });
    }
    let $ = false;
    function de(Y) {
      const be = Ie(Y);
      be && H.panMapTo(be[0], be[1]);
    }
    function xe(Y) {
      var _a2;
      Y.button === 0 && ($ = true, (_a2 = a(v)) == null ? void 0 : _a2.setPointerCapture(Y.pointerId), de(Y));
    }
    function V(Y) {
      $ && de(Y);
    }
    function we(Y) {
      var _a2;
      $ = false, (_a2 = a(v)) == null ? void 0 : _a2.releasePointerCapture(Y.pointerId);
    }
    var Oe = Ab(), ye = dt(Oe), qe = I(ye), ie = L(I(qe), 2), ke = L(ie, 2), Fe = I(ke);
    Fe.value = Fe.__value = "";
    var $e = L(Fe);
    ct($e, 17, () => zs, (Y) => Y.id, (Y, be) => {
      var De = xb(), ze = I(De, true);
      P(De);
      var tt = {};
      ae(() => {
        oe(ze, a(be).label), tt !== (tt = a(be).id) && (De.value = (De.__value = a(be).id) ?? "");
      }), z(Y, De);
    }), P(ke);
    var Ve;
    ao(ke);
    var je = L(ke, 2);
    {
      var It = (Y) => {
        var be = Eb(), De = dt(be);
        let ze;
        var tt = L(De, 2);
        {
          var ft = (at) => {
            var At = Tb();
            let zt;
            ae(() => zt = Ct(At, "", zt, {
              background: a(C).negative
            })), z(at, At);
          };
          Ce(tt, (at) => {
            a(C).negative && at(ft);
          });
        }
        ae(() => ze = Ct(De, "", ze, {
          background: a(C).color
        })), z(Y, be);
      };
      Ce(je, (Y) => {
        a(C) && Y(It);
      });
    }
    P(qe);
    var J = L(qe, 2);
    let fe;
    var q = I(J);
    let et;
    pn(q, (Y) => O(T, Y), () => a(T));
    var Ze = L(q, 2);
    let st;
    pn(Ze, (Y) => O(M, Y), () => a(M)), P(J), pn(J, (Y) => O(v, Y), () => a(v)), P(ye);
    var ot = L(ye, 2);
    {
      var gt = (Y) => {
        {
          let be = se(() => bl && a(i));
          yl(Y, {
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
            onhighlight: (De, ze) => c(ze)
          });
        }
      };
      Ce(ot, (Y) => {
        a(r) && Y(gt);
      });
    }
    ae(() => {
      Ve !== (Ve = jn.id) && (ke.value = (ke.__value = jn.id) ?? "", ns(ke, jn.id)), fe = Ct(J, "", fe, {
        "aspect-ratio": `${a(E) ?? ""} / ${a(R) ?? ""}`
      }), et = ht(q, 1, "city svelte-6tafd5", null, et, {
        shrunk: a(Se)
      }), st = Ct(Ze, "", st, {
        left: `${a(x).left ?? ""}px`,
        top: `${a(x).top ?? ""}px`,
        width: `${a(x).width ?? ""}px`,
        height: `${a(x).height ?? ""}px`
      });
    }), re("pointerdown", ie, d), re("contextmenu", ie, (Y) => Y.preventDefault()), re("keydown", ie, h), re("change", ke, (Y) => zi(Y.currentTarget.value)), re("pointerdown", J, xe), re("pointermove", J, V), re("pointerup", J, we), Sn("pointercancel", J, we), Sn("wheel", J, Z), z(n, Oe), Et();
  }
  Qt([
    "pointerdown",
    "contextmenu",
    "keydown",
    "change",
    "pointermove",
    "pointerup"
  ]);
  var Mb = ne('<div class="sprite-smoke svelte-1mg280h"></div>'), Cb = ne('<div class="sprite-sheet svelte-1mg280h"></div>');
  function Kd(n, e) {
    Tt(e, true);
    const t = se(() => Qg(e.viewport, e.instance)), r = se(() => fo(e.instance.packId, e.instance.manifestId)), i = se(() => {
      var _a2, _b2;
      return ((_a2 = a(r)) == null ? void 0 : _a2.frames.find((f) => f.index === e.instance.frame)) ?? ((_b2 = a(r)) == null ? void 0 : _b2.frames[0]);
    }), o = se(() => e.instance.manifestId === hl);
    var c = On(), d = dt(c);
    {
      var h = (f) => {
        var b = On(), w = dt(b);
        {
          var g = (S) => {
            var v = Mb();
            let T;
            ae(() => T = Ct(v, "", T, {
              left: `${a(t).bounds.x + a(t).bounds.w * 0.25}px`,
              top: `${a(t).bounds.y + a(t).bounds.h * 0.25}px`,
              width: `${a(t).bounds.w * 0.5}px`,
              height: `${a(t).bounds.h * 0.5}px`,
              "background-color": e.instance.tint ?? "#ffffff",
              opacity: e.instance.opacity ?? 0.7,
              "z-index": e.instance.zIndex ?? 50
            })), z(S, v);
          }, _ = (S) => {
            var v = Cb();
            let T;
            ae(() => {
              var _a2, _b2;
              return T = Ct(v, "", T, {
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
            }), z(S, v);
          };
          Ce(w, (S) => {
            a(o) ? S(g) : S(_, -1);
          });
        }
        z(f, b);
      };
      Ce(d, (f) => {
        a(t) && a(r) && f(h);
      });
    }
    z(n, c), Et();
  }
  var Ib = ne('<div class="head svelte-1qhr7s7"><button type="button" class="step svelte-1qhr7s7" title="Earlier notice">\u2039</button> <span class="count svelte-1qhr7s7"> </span> <button type="button" class="step svelte-1qhr7s7" title="Later notice">\u203A</button> <span class="when svelte-1qhr7s7"> </span></div> <p class="text svelte-1qhr7s7"> </p>', 1), Rb = ne('<p class="none">No notices yet. Disasters and other news show here, with a view of the place.</p>'), Lb = ne('<div class="sprites svelte-1qhr7s7" aria-hidden="true"></div>'), Ob = ne('<span class="follow svelte-1qhr7s7"> </span>'), Fb = ne('<div data-panel-body="notice" class="notice svelte-1qhr7s7"><!> <div><canvas aria-label="A live view of the place; press to take the map there" class="svelte-1qhr7s7"></canvas> <!> <!></div></div>');
  function Nb(n, e) {
    Tt(e, true);
    const t = 16, r = 0, i = {
      23: r,
      42: 9,
      20: 18,
      21: 30,
      22: 30,
      41: 30
    }, o = 24, c = se(() => Bn.current), d = se(() => Bn.list.length), h = se(() => Bn.index), f = se(() => a(c) !== null && a(c).x >= 0 && a(c).y >= 0), b = se(() => a(c) ? Bw(a(c)) : null), w = se(() => a(b) === vi.monster ? "the monster" : a(b) === vi.tornado ? "the tornado" : a(b) === vi.helicopter ? "the helicopter" : null);
    let g = K(null), _ = K(null), S = null, v = o, T = K(false);
    xt(() => {
      const $ = a(c) ? i[a(c).index] ?? o : o;
      O(T, $ === r), a(T) || (v = $), D(), j();
    });
    let M = {
      x: 0,
      y: 0
    }, E = K(false), R = K(null);
    const x = se(() => a(R) ? Qi() : []);
    function C() {
      if (a(b) === null) return null;
      const $ = Qi().find((we) => we.id.startsWith(`engine-${a(b)}-`));
      if (!$) return null;
      const de = fo($.packId, $.manifestId), xe = (de == null ? void 0 : de.frameWidth) ?? 0, V = (de == null ? void 0 : de.frameHeight) ?? 0;
      return [
        ($.worldX - ($.xHot ?? 0) + xe / 2) / t,
        ($.worldY - ($.yHot ?? 0) + V / 2) / t
      ];
    }
    function D() {
      var _a2;
      if (!S || !a(_)) return;
      const $ = a(_).getBoundingClientRect();
      if ($.width <= 0 || $.height <= 0) return;
      const de = window.devicePixelRatio || 1;
      if (a(T)) {
        const we = (_a2 = H.simulator) == null ? void 0 : _a2.micropolisengine, Oe = (we == null ? void 0 : we.WORLD_W) ?? 120, ye = (we == null ? void 0 : we.WORLD_H) ?? 100;
        v = Math.min($.width / Oe, $.height / ye);
      }
      const xe = Math.round($.width * de), V = Math.round($.height * de);
      (a(_).width !== xe || a(_).height !== V) && (a(_).width = xe, a(_).height = V), S.setScreenSize($.width, $.height, de, false), S.zoomTo(v * de / (S.atlasTileWidth * 4)), yr(S, false);
    }
    function j() {
      const $ = H.simulator;
      if (!S || !$ || !a(f) || !a(c) || !$.syncMapViews()) return;
      S.mapData = $.mapData, S.mopData = $.mopData;
      const de = C();
      O(E, de !== null);
      const xe = $.micropolisengine;
      M = de ? {
        x: de[0],
        y: de[1]
      } : a(T) && xe ? {
        x: xe.WORLD_W / 2,
        y: xe.WORLD_H / 2
      } : {
        x: a(c).x + 0.5,
        y: a(c).y + 0.5
      }, S.panTo(M.x, M.y), S.render();
      const V = a(_).getBoundingClientRect(), we = v / t, Oe = M.x * t, ye = M.y * t;
      O(R, {
        zoom: we,
        tileWidth: 1,
        tileHeight: 1,
        worldPixelToScreen: ([qe, ie]) => [
          (qe - Oe) * we + V.width / 2,
          (ie - ye) * we + V.height / 2
        ]
      }, true);
    }
    let W = Bn.list.length;
    xt(() => {
      const $ = Bn.list;
      $.length > W && $.slice(W).some($w) ? Bn.newest() : $.length > W && Bn.following && Bn.hold(W - 1), W = $.length;
    }), xt(() => {
      const $ = H.quake;
      if (!(!$.strength || !a(g))) return pl(a(g), $.strength, $.at);
    }), Mr(() => {
      let $ = 0, de = 0, xe = false;
      const V = new ResizeObserver(() => {
        D(), j();
      });
      a(g) && V.observe(a(g));
      let we = false;
      async function Oe() {
        const qe = H.simulator, ie = qe == null ? void 0 : qe.micropolisengine;
        if (!a(_) || !qe || !ie || !qe.syncMapViews()) return;
        we = true;
        const ke = _u(a(_), {
          prefer: [
            "canvas"
          ]
        });
        ke && (await ke.renderer.initialize(a(_), ke.context, qe.mapData, qe.mopData, ie.WORLD_W, ie.WORLD_H, t, t, [
          Bu
        ]), !xe && (S = ke.renderer, D()));
      }
      const ye = (qe) => {
        !S && !we && Oe(), S && qe - de > 50 && (de = qe, j()), $ = requestAnimationFrame(ye);
      };
      return $ = requestAnimationFrame(ye), () => {
        xe = true, cancelAnimationFrame($), V.disconnect();
      };
    });
    function te() {
      H.panMapTo(M.x, M.y, true);
    }
    function ue($) {
      $.preventDefault(), O(T, false), v = Math.max(2, Math.min(64, v * ($.deltaY > 0 ? 0.9 : 1.1))), D(), j();
    }
    var X = Fb(), G = I(X);
    {
      var le = ($) => {
        var de = Ib(), xe = dt(de), V = I(xe), we = L(V, 2), Oe = I(we);
        P(we);
        var ye = L(we, 2), qe = L(ye, 2), ie = I(qe, true);
        P(qe), P(xe);
        var ke = L(xe, 2), Fe = I(ke, true);
        P(ke), ae(($e, Ve) => {
          V.disabled = a(h) <= 0, oe(Oe, `${a(h) + 1} of ${a(d) ?? ""}`), ye.disabled = a(h) >= a(d) - 1, oe(ie, $e), oe(Fe, Ve);
        }, [
          () => _l(a(c).month, a(c).year),
          () => Zi(a(c).index)
        ]), re("click", V, () => Bn.previous()), re("click", ye, () => Bn.next()), z($, de);
      }, pe = ($) => {
        var de = Rb();
        z($, de);
      };
      Ce(G, ($) => {
        a(c) ? $(le) : $(pe, -1);
      });
    }
    var ge = L(G, 2);
    let Re;
    var _e = I(ge);
    pn(_e, ($) => O(_, $), () => a(_));
    var Pe = L(_e, 2);
    {
      var Se = ($) => {
        var de = Lb();
        ct(de, 21, () => a(x), (xe) => xe.id, (xe, V) => {
          Kd(xe, {
            get instance() {
              return a(V);
            },
            get viewport() {
              return a(R);
            }
          });
        }), P(de), z($, de);
      };
      Ce(Pe, ($) => {
        a(R) && $(Se);
      });
    }
    var Ie = L(Pe, 2);
    {
      var Z = ($) => {
        var de = Ob(), xe = I(de, true);
        P(de), ae((V) => oe(xe, V), [
          () => a(E) ? `Following ${a(w)}` : `${a(w)[0].toUpperCase()}${a(w).slice(1)} is gone`
        ]), z($, de);
      };
      Ce(Ie, ($) => {
        a(w) && $(Z);
      });
    }
    P(ge), pn(ge, ($) => O(g, $), () => a(g)), P(X), ae(() => Re = ht(ge, 1, "view svelte-1qhr7s7", null, Re, {
      hidden: !a(f)
    })), re("pointerdown", _e, te), Sn("wheel", _e, ue), z(n, X), Et();
  }
  Qt([
    "click",
    "pointerdown"
  ]);
  var Db = ne("<option> </option>"), Ub = ne('<select class="voice svelte-gb7ov"><option> </option><!></select>');
  function Bb(n, e) {
    Tt(e, true);
    let t = St(e, "sample", 3, ""), r = St(e, "yours", 3, false);
    Mr(Vr);
    function i(h) {
      r() ? im(h) : tm(h), speechSynthesis.cancel();
      const f = t() || (r() ? "This is how you will sound." : "This is how the Machine Room will sound.");
      speechSynthesis.speak(r() ? om(f) : uo(f));
    }
    var o = On(), c = dt(o);
    {
      var d = (h) => {
        var f = Ub(), b = I(f), w = I(b);
        P(b), b.value = b.__value = "";
        var g = L(b);
        ct(g, 17, () => kt.voices, (S) => S.voiceURI, (S, v) => {
          var T = Db(), M = I(T);
          P(T);
          var E = {};
          ae(() => {
            oe(M, `${a(v).name ?? ""}${a(v).localService ? "" : " (online)"}`), E !== (E = a(v).name) && (T.value = (T.__value = a(v).name) ?? "");
          }), z(S, T);
        }), P(f);
        var _;
        ao(f), ae((S) => {
          he(f, "aria-label", r() ? "Your voice" : "Voice"), he(f, "title", r() ? "The voice that says what you type, when the machine reads aloud" : "The voice the Machine Room speaks with, on every page"), oe(w, `Default (${S ?? ""})`), _ !== (_ = r() ? kt.you : kt.name) && (f.value = (f.__value = r() ? kt.you : kt.name) ?? "", ns(f, r() ? kt.you : kt.name));
        }, [
          () => r() ? rm() : nm()
        ]), re("change", f, (S) => i(S.currentTarget.value)), z(h, f);
      };
      Ce(c, (h) => {
        kt.voices.length && h(d);
      });
    }
    z(n, o), Et();
  }
  Qt([
    "change"
  ]);
  var $b = ne('<label class="svelte-1vahjyp"> <input type="range" class="svelte-1vahjyp"/> <output class="svelte-1vahjyp"> </output></label>'), Wb = ne('<span class="tone svelte-1vahjyp" role="group" aria-label="Volume, speed and pitch"></span>');
  function zb(n, e) {
    Tt(e, false), Mr(Vr);
    const t = Object.keys(Wr);
    function r() {
      const o = speechSynthesis.speaking || speechSynthesis.pending;
      o && speechSynthesis.cancel();
      const c = () => speechSynthesis.speak(uo("This is how the Machine Room will sound."));
      o ? setTimeout(c, 30) : c();
    }
    cu();
    var i = Wb();
    ct(i, 5, () => t, (o) => o, (o, c) => {
      const d = $h(() => Wr[a(c)]);
      var h = $b(), f = I(h), b = L(f);
      Gt(b);
      var w = L(b, 2), g = I(w, true);
      P(w), P(h), ae((_) => {
        he(h, "title", `${a(d).label ?? ""} of every voice, ${a(d).min ?? ""} to ${a(d).max ?? ""}; ${a(d).normal ?? ""} is normal. Double-click to set it back.`), oe(f, `${a(d).label ?? ""} `), he(b, "min", a(d).min), he(b, "max", a(d).max), he(b, "step", a(d).step), Pr(b, kt[a(c)]), oe(g, _);
      }, [
        () => kt[a(c)].toFixed(2)
      ]), re("input", b, (_) => vc(a(c), Number(_.currentTarget.value))), re("change", b, r), re("dblclick", b, () => {
        vc(a(c), a(d).normal), r();
      }), z(o, h);
    }), P(i), z(n, i), Et();
  }
  Qt([
    "input",
    "change",
    "dblclick"
  ]);
  var Hb = ne('<span class="status svelte-2nsgm5"> </span>'), Vb = ne(`<div class="sound-settings" data-part="sound-settings" data-panel-body="sound" role="group" aria-label="Sound and speech"><section class="group"><h3 class="group-title">Effects</h3> <div class="indent stack svelte-2nsgm5"><label class="check svelte-2nsgm5"><input type="checkbox"/> Play sound effects</label> <label title="Polite Canadian sorrow: off, a refusal is a quiet boop instead"><input type="checkbox"/> Say "Sorry" when a tool can't</label> <label><span>Volume:</span> <input type="range" min="0" max="1" step="0.05" class="svelte-2nsgm5"/></label></div></section> <section class="group"><h3 class="group-title">Speech</h3> <div class="indent stack svelte-2nsgm5"><label class="check svelte-2nsgm5"><input type="checkbox"/> Speak names of tools and pie items</label> <label><span>Disabled items:</span> <input type="range" min="0" max="1" step="0.05" title="How loud the names of items you cannot choose are" class="svelte-2nsgm5"/></label> <fieldset class="source svelte-2nsgm5"><legend class="svelte-2nsgm5">Spoken with:</legend> <label class="check indent svelte-2nsgm5"><input type="radio" name="speech-source" value="custom"/> Recordings, else the synthesizer</label> <label class="check indent svelte-2nsgm5"><input type="radio" name="speech-source" value="synth"/> The synthesizer only</label></fieldset> <div class="try indent svelte-2nsgm5"><button type="button">Try it</button> <!></div></div></section> <section class="group"><h3 class="group-title">Voice</h3> <div class="indent stack voice svelte-2nsgm5"><!> <!></div></section></div>`);
  function Yb(n, e) {
    Tt(e, false), cu();
    var t = Vb(), r = I(t), i = L(I(r), 2), o = I(i), c = I(o);
    Gt(c), Cn(), P(o);
    var d = L(o, 2);
    let h;
    var f = I(d);
    Gt(f), Cn(), P(d);
    var b = L(d, 2);
    let w;
    var g = L(I(b), 2);
    Gt(g), P(b), P(i), P(r);
    var _ = L(r, 2), S = L(I(_), 2), v = I(S), T = I(v);
    Gt(T), Cn(), P(v);
    var M = L(v, 2);
    let E;
    var R = L(I(M), 2);
    Gt(R), P(M);
    var x = L(M, 2), C = L(I(x), 2), D = I(C);
    Gt(D), Cn(), P(C);
    var j = L(C, 2), W = I(j);
    Gt(W), Cn(), P(j), P(x);
    var te = L(x, 2), ue = I(te), X = L(ue, 2);
    {
      var G = (_e) => {
        var Pe = Hb(), Se = I(Pe, true);
        P(Pe), ae(() => oe(Se, er.last)), z(_e, Pe);
      };
      Ce(X, (_e) => {
        er.last && _e(G);
      });
    }
    P(te), P(S), P(_);
    var le = L(_, 2), pe = L(I(le), 2), ge = I(pe);
    Bb(ge, {
      sample: "Residential"
    });
    var Re = L(ge, 2);
    zb(Re, {}), P(pe), P(le), P(t), ae(() => {
      Ln(c, Lt.effects), h = ht(d, 1, "check svelte-2nsgm5", null, h, {
        off: !Lt.effects
      }), Ln(f, Lt.sorry), f.disabled = !Lt.effects, w = ht(b, 1, "slider svelte-2nsgm5", null, w, {
        off: !Lt.effects
      }), Pr(g, Lt.volume), g.disabled = !Lt.effects, Ln(T, Lt.speech), E = ht(M, 1, "slider svelte-2nsgm5", null, E, {
        off: !Lt.speech
      }), Pr(R, Lt.disabledVolume), R.disabled = !Lt.speech, x.disabled = !Lt.speech, Ln(D, Lt.speechSource === "custom"), Ln(W, Lt.speechSource === "synth"), ue.disabled = !Lt.speech;
    }), re("change", c, (_e) => Or({
      effects: _e.currentTarget.checked
    })), re("change", f, (_e) => Or({
      sorry: _e.currentTarget.checked
    })), re("input", g, (_e) => Or({
      volume: Number(_e.currentTarget.value)
    })), re("change", T, (_e) => Or({
      speech: _e.currentTarget.checked
    })), re("input", R, (_e) => Or({
      disabledVolume: Number(_e.currentTarget.value)
    })), re("change", D, () => Or({
      speechSource: "custom"
    })), re("change", W, () => Or({
      speechSource: "synth"
    })), re("click", ue, function(..._e) {
      wm == null ? void 0 : wm.apply(this, _e);
    }), z(n, t), Et();
  }
  Qt([
    "change",
    "input",
    "click"
  ]);
  const va = {
    map: {
      id: "map",
      title: "Map",
      body: Pb
    },
    city: {
      id: "city",
      title: "City",
      body: Dw
    },
    speed: {
      id: "speed",
      title: "Speed",
      body: Jw
    },
    demand: {
      id: "demand",
      title: "Demand",
      body: Vu
    },
    budget: {
      id: "budget",
      title: "Budget",
      body: Yy
    },
    evaluation: {
      id: "evaluation",
      title: "Evaluation",
      body: ob
    },
    graph: {
      id: "graph",
      title: "Graphs",
      body: mb
    },
    notice: {
      id: "notice",
      title: "Notice",
      body: Nb
    },
    messages: {
      id: "messages",
      title: "Messages",
      body: Sb
    },
    options: {
      id: "options",
      title: "Options",
      body: Xw
    },
    disasters: {
      id: "disasters",
      title: "Disasters",
      body: Hw
    },
    sound: {
      id: "sound",
      title: "Sound",
      body: Yb
    }
  };
  var qb = ne('<div class="release svelte-f6d2vr" role="status">Release<br/>to<br/> </div>'), jb = ne('<button type="button" class="chip svelte-f6d2vr"> </button>'), Xb = ne(`<section data-shake=""><header role="button" tabindex="0" aria-haspopup="menu" title="Press for the panel's pie: up, down, top, bottom, fit, close" class="svelte-f6d2vr"><h2 class="svelte-f6d2vr"> </h2> <button type="button" class="close svelte-f6d2vr" title="Close">\xD7</button></header> <div><!></div> <div class="edge svelte-f6d2vr" role="separator" aria-orientation="horizontal" title="Drag to resize; double-click for its own height"></div></section>`), Gb = ne('<aside><!> <div role="separator" aria-orientation="vertical" aria-label="Resize panels"></div> <nav class="strip svelte-f6d2vr" aria-label="Panels" data-shake=""></nav> <div class="panels svelte-f6d2vr"></div></aside>'), Kb = ne('<div role="separator" aria-orientation="vertical" aria-label="Pull out the panels" title="Pull out the panels"></div> <!> <button type="button" class="toggle svelte-f6d2vr" data-shake=""> </button> <!>', 1);
  function Jb(n, e) {
    Tt(e, true);
    let t = K(null);
    xt(() => {
      ty() && cr(() => wi("budget"));
    });
    let r = K(null);
    xt(() => {
      const X = no.panel;
      no.at, X && lu().then(() => {
        var _a2, _b2;
        (_b2 = (_a2 = a(t)) == null ? void 0 : _a2.querySelector(`[data-stack-panel="${X}"]`)) == null ? void 0 : _b2.scrollIntoView({
          block: "nearest",
          behavior: "smooth"
        }), O(r, X, true), setTimeout(() => O(r, null), 1200);
      });
    });
    let i = K(null);
    function o(X) {
      var _a2;
      const G = Wa(X, -1) < 0, le = Wa(X, 1) < 0, pe = mt.entries.findIndex((Re) => Re.panel === X), ge = (Re, _e, Pe = false, Se) => ({
        label: Re,
        action: _e,
        ...Se ? {
          about: Se
        } : {},
        ...Pe ? {
          disabled: true
        } : {}
      });
      return qi({
        count: 6,
        first: 0,
        clockwise: true,
        label: va[X].title
      }, [
        ge("Up", "up", G, "Up past the panel above"),
        ge("Close", "close", false, "Close this panel"),
        ge("Fit", "fit", ((_a2 = mt.entries[pe]) == null ? void 0 : _a2.height) === void 0, "Back to its own height"),
        ge("Down", "down", le, "Down past the panel below"),
        ge("Bottom", "bottom", le, "To the bottom of the stack"),
        ge("Top", "top", G, "To the top of the stack")
      ]);
    }
    xt(() => {
      if (a(i)) return wl();
    });
    function c(X, G) {
      X.button !== 0 && X.button !== 2 || X.target.closest("button") || (X.preventDefault(), X.currentTarget.setPointerCapture(X.pointerId), O(i, {
        id: G,
        pie: o(G),
        at: {
          x: X.clientX,
          y: X.clientY
        },
        pressed: true
      }, true));
    }
    function d(X, G) {
      if (X.key !== "Enter" && X.key !== " " || X.target !== X.currentTarget) return;
      X.preventDefault();
      const le = X.currentTarget.getBoundingClientRect();
      O(i, {
        id: G,
        pie: o(G),
        at: {
          x: le.left + le.width / 2,
          y: le.top + le.height / 2
        },
        pressed: false
      }, true);
    }
    function h(X, G) {
      var _a2;
      const le = (_a2 = a(i)) == null ? void 0 : _a2.id;
      if (O(i, null), !(!le || typeof (G == null ? void 0 : G.action) != "string")) switch (dl(), G.action) {
        case "up":
          Cc(le, -1);
          break;
        case "down":
          Cc(le, 1);
          break;
        case "top":
          Ic(le, "top");
          break;
        case "bottom":
          Ic(le, "bottom");
          break;
        case "fit":
          Yi(le, null);
          break;
        case "close":
          ro(le, false);
          break;
      }
    }
    function f() {
      O(i, null), fl();
    }
    function b(X, G) {
      var _a2;
      const le = X.currentTarget, pe = (_a2 = le.parentElement) == null ? void 0 : _a2.querySelector(".body");
      if (!pe) return;
      X.preventDefault(), le.setPointerCapture(X.pointerId);
      const ge = X.clientY, Re = pe.getBoundingClientRect().height, _e = (Se) => Yi(G, Re + (Se.clientY - ge)), Pe = () => {
        le.removeEventListener("pointermove", _e), le.removeEventListener("pointerup", Pe);
      };
      le.addEventListener("pointermove", _e), le.addEventListener("pointerup", Pe);
    }
    const w = 60, g = 6;
    let _ = K(null), S = K(false);
    function v(X) {
      O(S, true);
      const G = X.currentTarget;
      G.setPointerCapture(X.pointerId);
      const le = X.clientX, pe = mt.width, ge = pe <= oi;
      O(_, ge ? "close" : null, true);
      const Re = (Pe) => {
        const Se = pe + (le - Pe.clientX);
        O(_, ge ? Se > oi + g ? null : "close" : Se < oi - w ? "close" : null, true), Es(Se);
      }, _e = () => {
        G.removeEventListener("pointermove", Re), G.removeEventListener("pointerup", _e), G.removeEventListener("pointercancel", _e), a(_) === "close" && (Es(pe), ra(false)), O(_, null), O(S, false);
      };
      G.addEventListener("pointermove", Re), G.addEventListener("pointerup", _e), G.addEventListener("pointercancel", _e);
    }
    function T(X) {
      const G = X.target;
      X.button !== 0 || G !== X.currentTarget && !G.classList.contains("panels") || (X.preventDefault(), v(X));
    }
    function M(X) {
      if (mt.shown) return;
      O(S, true);
      const G = X.currentTarget;
      G.setPointerCapture(X.pointerId);
      const le = X.clientX;
      Es(oi), ra(true), O(_, "open");
      const pe = (Re) => {
        Es(Math.max(oi, le - Re.clientX));
      }, ge = () => {
        G.removeEventListener("pointermove", pe), G.removeEventListener("pointerup", ge), G.removeEventListener("pointercancel", ge), O(_, null), O(S, false);
      };
      G.addEventListener("pointermove", pe), G.addEventListener("pointerup", ge), G.addEventListener("pointercancel", ge);
    }
    var E = Kb(), R = dt(E);
    let x;
    var C = L(R, 2);
    {
      var D = (X) => {
        var G = Gb();
        let le, pe;
        var ge = I(G);
        {
          var Re = (Z) => {
            var $ = qb(), de = L(I($), 4, true);
            P($), ae(() => oe(de, a(_) === "open" ? "Open" : "Close")), z(Z, $);
          };
          Ce(ge, (Z) => {
            a(_) && Z(Re);
          });
        }
        var _e = L(ge, 2);
        let Pe;
        var Se = L(_e, 2);
        ct(Se, 21, () => mt.entries, (Z) => Z.panel, (Z, $) => {
          var de = jb(), xe = I(de, true);
          P(de), ae(() => {
            he(de, "aria-pressed", a($).open), oe(xe, va[a($).panel].title);
          }), re("click", de, () => Vv(a($).panel)), z(Z, de);
        }), P(Se);
        var Ie = L(Se, 2);
        ct(Ie, 23, () => mt.entries, (Z) => Z.panel, (Z, $) => {
          var de = On(), xe = dt(de);
          {
            var V = (we) => {
              const Oe = se(() => va[a($).panel]);
              var ye = Xb();
              let qe;
              var ie = I(ye), ke = I(ie), Fe = I(ke, true);
              P(ke);
              var $e = L(ke, 2);
              P(ie);
              var Ve = L(ie, 2);
              let je, It;
              var J = I(Ve);
              zh(J, () => a(Oe).body, (q, et) => {
                et(q, {});
              }), P(Ve);
              var fe = L(Ve, 2);
              P(ye), ae(() => {
                qe = ht(ye, 1, "panel svelte-f6d2vr", null, qe, {
                  flash: a(r) === a($).panel
                }), he(ye, "data-stack-panel", a($).panel), he(ye, "aria-label", a(Oe).title), he(ie, "aria-label", `${a(Oe).title ?? ""}: panel menu`), oe(Fe, a(Oe).title), he($e, "aria-label", `Close ${a(Oe).title ?? ""}`), je = ht(Ve, 1, "body svelte-f6d2vr", null, je, {
                  sized: a($).height !== void 0
                }), It = Ct(Ve, "", It, {
                  height: a($).height !== void 0 ? `${a($).height}px` : null
                }), he(fe, "aria-label", `Resize ${a(Oe).title ?? ""}`);
              }), re("pointerdown", ie, (q) => c(q, a($).panel)), re("keydown", ie, (q) => d(q, a($).panel)), re("contextmenu", ie, (q) => q.preventDefault()), re("click", $e, () => ro(a($).panel, false)), re("pointerdown", fe, (q) => b(q, a($).panel)), re("dblclick", fe, () => Yi(a($).panel, null)), z(we, ye);
            };
            Ce(xe, (we) => {
              a($).open && we(V);
            });
          }
          z(Z, de);
        }), P(Ie), P(G), pn(G, (Z) => O(t, Z), () => a(t)), ae(() => {
          le = ht(G, 1, "stack svelte-f6d2vr", null, le, {
            closing: a(_) === "close",
            opening: a(_) === "open"
          }), he(G, "aria-label", `${mt.name ?? ""} panels`), pe = Ct(G, "", pe, {
            width: `${mt.width ?? ""}px`
          }), Pe = ht(_e, 1, "resize svelte-f6d2vr", null, Pe, {
            active: a(S)
          });
        }), re("pointerdown", G, T), re("pointerdown", _e, v), z(X, G);
      };
      Ce(C, (X) => {
        mt.shown && X(D);
      });
    }
    var j = L(C, 2), W = I(j, true);
    P(j);
    var te = L(j, 2);
    {
      var ue = (X) => {
        {
          let G = se(() => bl && a(i).pressed);
          yl(X, {
            get pie() {
              return a(i).pie;
            },
            get at() {
              return a(i).at;
            },
            get pressed() {
              return a(i).pressed;
            },
            get lock() {
              return a(G);
            },
            onchoose: h,
            oncancel: f,
            onhighlight: (le, pe) => ul(pe)
          });
        }
      };
      Ce(te, (X) => {
        a(i) && X(ue);
      });
    }
    ae(() => {
      x = ht(R, 1, "grip svelte-f6d2vr", null, x, {
        active: a(S),
        open: mt.shown
      }), he(j, "aria-expanded", mt.shown), he(j, "title", mt.shown ? "Hide the panels" : "Show the panels"), he(j, "aria-label", mt.shown ? "Hide the panels" : "Show the panels"), oe(W, mt.shown ? "\xBB" : "\xAB");
    }), re("pointerdown", R, M), re("click", j, () => ra(!mt.shown)), z(n, E), Et();
  }
  Qt([
    "pointerdown",
    "click",
    "keydown",
    "contextmenu",
    "dblclick"
  ]);
  var Zb = ne('<div class="release svelte-1dqac8y" role="status">Release<br/>to<br/> </div>'), Qb = ne('<div class="tool-group-label svelte-1dqac8y"> </div>'), e1 = ne('<button type="button"><span class="tool-key svelte-1dqac8y"> </span> <span class="tool-name svelte-1dqac8y"> </span> <span class="tool-price svelte-1dqac8y"> </span></button>'), t1 = ne("<!> <!>", 1), n1 = ne('<nav aria-label="City tools" data-shake=""><!> <div role="separator" aria-orientation="vertical" aria-label="Resize the tools" title="Drag to resize; double-click for its own width"></div> <h2 class="title svelte-1dqac8y"><button type="button" class="pie-button svelte-1dqac8y" title="The tool pie: every tool, round the pointer. Hold the right button anywhere on the map to pop it up there." aria-label="Open the tool pie">\u{1F967}</button> Tools</h2> <div class="tools svelte-1dqac8y"></div> <a class="support svelte-1dqac8y" href="https://www.patreon.com/DonHopkins" target="_blank" rel="noopener noreferrer" title="Don Hopkins on Patreon: Micropolis is free software"><span aria-hidden="true">\u{1F64F}</span> Please Support<br/>Free Software <span class="heart svelte-1dqac8y" aria-hidden="true">\u2665</span></a> <div class="info svelte-1dqac8y"><a href="/about.html" target="_blank" rel="noopener" class="svelte-1dqac8y">About</a> <a href="/license.html" target="_blank" rel="noopener" class="svelte-1dqac8y">License</a></div></nav>'), r1 = ne('<div role="separator" aria-orientation="vertical" aria-label="Pull out the tools" title="Pull out the tools"></div> <button type="button" class="toggle svelte-1dqac8y" data-shake=""> </button> <!>', 1);
  function i1(n, e) {
    Tt(e, true);
    function t(E) {
      Mt.setActiveTool(E);
    }
    const r = 4, i = 6;
    let o = K(null), c = K(false), d = K(null);
    function h(E) {
      var _a2;
      O(c, true);
      const R = E.currentTarget;
      R.setPointerCapture(E.pointerId);
      const x = E.clientX, C = Xt.width, D = ((_a2 = a(d)) == null ? void 0 : _a2.getBoundingClientRect().width) ?? wr, j = D <= wr + 1;
      O(o, j ? "close" : null, true);
      const W = (ue) => {
        const X = D + (ue.clientX - x);
        O(o, j ? X > wr + i ? null : "close" : X < wr - r ? "close" : null, true), si(X);
      }, te = () => {
        R.removeEventListener("pointermove", W), R.removeEventListener("pointerup", te), R.removeEventListener("pointercancel", te), a(o) === "close" && (si(C), Ds()), O(o, null), O(c, false);
      };
      R.addEventListener("pointermove", W), R.addEventListener("pointerup", te), R.addEventListener("pointercancel", te);
    }
    function f(E) {
      const R = E.target;
      E.button !== 0 || R !== E.currentTarget && !R.classList.contains("tools") || (E.preventDefault(), h(E));
    }
    function b(E) {
      if (Xt.shown) return;
      O(c, true);
      const R = E.currentTarget;
      R.setPointerCapture(E.pointerId);
      const x = E.clientX;
      si(wr), Ds(), O(o, "open");
      const C = (j) => {
        si(Math.max(wr, j.clientX - x));
      }, D = () => {
        R.removeEventListener("pointermove", C), R.removeEventListener("pointerup", D), R.removeEventListener("pointercancel", D), O(o, null), O(c, false);
      };
      R.addEventListener("pointermove", C), R.addEventListener("pointerup", D), R.addEventListener("pointercancel", D);
    }
    var w = r1(), g = dt(w);
    let _;
    var S = L(g, 2), v = I(S, true);
    P(S);
    var T = L(S, 2);
    {
      var M = (E) => {
        var R = n1();
        let x, C;
        var D = I(R);
        {
          var j = (pe) => {
            var ge = Zb(), Re = L(I(ge), 4, true);
            P(ge), ae(() => oe(Re, a(o) === "open" ? "Open" : "Close")), z(pe, ge);
          };
          Ce(D, (pe) => {
            a(o) && pe(j);
          });
        }
        var W = L(D, 2);
        let te;
        var ue = L(W, 2), X = I(ue);
        Cn(), P(ue);
        var G = L(ue, 2);
        ct(G, 21, () => sl, (pe) => pe.id, (pe, ge) => {
          var Re = t1(), _e = dt(Re);
          {
            var Pe = (Ie) => {
              var Z = Qb(), $ = I(Z, true);
              P(Z), ae(() => oe($, a(ge).label)), z(Ie, Z);
            };
            Ce(_e, (Ie) => {
              a(ge).label && Ie(Pe);
            });
          }
          var Se = L(_e, 2);
          ct(Se, 17, () => a(ge).tools, (Ie) => Ie.id, (Ie, Z) => {
            var $ = e1();
            let de;
            var xe = I($), V = I(xe, true);
            P(xe);
            var we = L(xe, 2), Oe = I(we, true);
            P(we);
            var ye = L(we, 2), qe = I(ye, true);
            P(ye), P($), ae((ie, ke) => {
              de = ht($, 1, "tool-item svelte-1dqac8y", null, de, {
                active: Mt.activeToolId === a(Z).id
              }), $.disabled = a(Z).disabled, he($, "title", ie), oe(V, a(Z).shortcut ? `${a(Z).shortcut}:` : ""), oe(Oe, a(Z).label), oe(qe, ke);
            }, [
              () => a(Z).disabled ? `${a(Z).label}: not yet` : `${a(Z).shortcut}: ${Eu(a(Z))}`,
              () => al(a(Z))
            ]), re("click", $, () => t(a(Z).id)), z(Ie, $);
          }), z(pe, Re);
        }), P(G);
        var le = L(G, 2);
        Cn(2), P(R), pn(R, (pe) => O(d, pe), () => a(d)), ae(() => {
          x = ht(R, 1, "toolbar svelte-1dqac8y", null, x, {
            closing: a(o) === "close",
            opening: a(o) === "open",
            sized: Xt.width !== null
          }), C = Ct(R, "", C, {
            width: Xt.width !== null ? `${Xt.width}px` : null
          }), te = ht(W, 1, "resize svelte-1dqac8y", null, te, {
            active: a(c)
          });
        }), re("pointerdown", R, f), re("pointerdown", W, h), re("dblclick", W, () => si(null)), re("pointerdown", X, (pe) => {
          pe.preventDefault(), pe.currentTarget.setPointerCapture(pe.pointerId), Mc(pe.clientX, pe.clientY);
        }), re("contextmenu", X, (pe) => pe.preventDefault()), re("keydown", X, (pe) => {
          if (pe.key !== "Enter" && pe.key !== " ") return;
          pe.preventDefault();
          const ge = pe.currentTarget.getBoundingClientRect();
          Mc(ge.left + ge.width / 2, ge.top + ge.height / 2);
        }), re("click", le, function(...pe) {
          Tm == null ? void 0 : Tm.apply(this, pe);
        }), z(E, R);
      };
      Ce(T, (E) => {
        Xt.shown && E(M);
      });
    }
    ae(() => {
      _ = ht(g, 1, "grip svelte-1dqac8y", null, _, {
        active: a(c),
        open: Xt.shown
      }), he(S, "aria-expanded", Xt.shown), he(S, "title", Xt.shown ? "Hide the tools (the tool pie has them all)" : "Show the tools"), he(S, "aria-label", Xt.shown ? "Hide the tools" : "Show the tools"), oe(v, Xt.shown ? "\xAB" : "\xBB");
    }), re("pointerdown", g, b), re("click", S, function(...E) {
      Ds == null ? void 0 : Ds.apply(this, E);
    }), z(n, w), Et();
  }
  Qt([
    "pointerdown",
    "click",
    "dblclick",
    "contextmenu",
    "keydown"
  ]);
  var s1 = ne('<span class="coords svelte-zc36ri"> </span>'), o1 = ne('<div data-shake="" aria-live="polite" role="status"><button type="button" class="open svelte-zc36ri" title="Show in the side panel"><span class="message-text svelte-zc36ri"> </span> <!></button></div>');
  function a1(n, e) {
    Tt(e, true);
    function t() {
      const _ = H.messageIndex;
      _ < 0 || (Gd({
        index: _,
        important: H.messageImportant
      }) && Bn.show(_) ? wi("notice") : wi("messages"));
    }
    const r = "Welcome to Micropolis.", i = se(() => H.messageIndex >= 0 ? Zi(H.messageIndex) : r), o = se(() => H.messageIndex >= 0 && H.messageX >= 0);
    var c = o1();
    let d;
    var h = I(c), f = I(h), b = I(f, true);
    P(f);
    var w = L(f, 2);
    {
      var g = (_) => {
        var S = s1(), v = I(S);
        P(S), ae(() => oe(v, `(${H.messageX ?? ""}, ${H.messageY ?? ""})`)), z(_, S);
      };
      Ce(w, (_) => {
        a(o) && _(g);
      });
    }
    P(h), P(c), ae(() => {
      d = ht(c, 1, "message-bar svelte-zc36ri", null, d, {
        important: H.messageImportant
      }), h.disabled = H.messageIndex < 0, oe(b, a(i));
    }), re("click", h, t), z(n, c), Et();
  }
  Qt([
    "click"
  ]);
  const Qc = [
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
  ], l1 = [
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
  ], eu = (n) => Qc[n - 1] ?? Qc[0], Ui = (n) => l1[n - 1] ?? String(n);
  var c1 = ne('<div class="zone-panel svelte-149p5rt" data-shake="" role="dialog"><div class="zone-header svelte-149p5rt"><span class="zone-title svelte-149p5rt"> </span> <span class="zone-tile svelte-149p5rt"> </span> <button type="button" class="zone-close svelte-149p5rt">Close</button></div> <dl class="zone-stats svelte-149p5rt"><div class="stat svelte-149p5rt"><dt class="svelte-149p5rt">Density</dt> <dd class="svelte-149p5rt"> </dd></div> <div class="stat svelte-149p5rt"><dt class="svelte-149p5rt">Land value</dt> <dd class="svelte-149p5rt"> </dd></div> <div class="stat svelte-149p5rt"><dt class="svelte-149p5rt">Crime</dt> <dd class="svelte-149p5rt"> </dd></div> <div class="stat svelte-149p5rt"><dt class="svelte-149p5rt">Pollution</dt> <dd class="svelte-149p5rt"> </dd></div> <div class="stat svelte-149p5rt"><dt class="svelte-149p5rt">Growth</dt> <dd class="svelte-149p5rt"> </dd></div></dl></div>');
  function u1(n, e) {
    Tt(e, true);
    const t = se(() => H.zoneStatus);
    function r() {
      H.clearZoneStatus();
    }
    var i = On(), o = dt(i);
    {
      var c = (d) => {
        var h = c1(), f = I(h), b = I(f), w = I(b, true);
        P(b);
        var g = L(b, 2), _ = I(g);
        P(g);
        var S = L(g, 2);
        P(f);
        var v = L(f, 2), T = I(v), M = L(I(T), 2), E = I(M, true);
        P(M), P(T);
        var R = L(T, 2), x = L(I(R), 2), C = I(x, true);
        P(x), P(R);
        var D = L(R, 2), j = L(I(D), 2), W = I(j, true);
        P(j), P(D);
        var te = L(D, 2), ue = L(I(te), 2), X = I(ue, true);
        P(ue), P(te);
        var G = L(te, 2), le = L(I(G), 2), pe = I(le, true);
        P(le), P(G), P(v), P(h), ae((ge, Re, _e, Pe, Se, Ie, Z) => {
          he(h, "aria-label", `Zone query: ${ge ?? ""}`), oe(w, Re), oe(_, `Tile ${a(t).x ?? ""}, ${a(t).y ?? ""}`), oe(E, _e), oe(C, Pe), oe(W, Se), oe(X, Ie), oe(pe, Z);
        }, [
          () => eu(a(t).tileCategory),
          () => eu(a(t).tileCategory),
          () => Ui(a(t).populationDensity),
          () => Ui(a(t).landValue),
          () => Ui(a(t).crimeRate),
          () => Ui(a(t).pollution),
          () => Ui(a(t).growthRate)
        ]), re("click", S, r), z(d, h);
      };
      Ce(o, (d) => {
        a(t).visible && Mt.activeToolId === "query" && d(c);
      });
    }
    z(n, i), Et();
  }
  Qt([
    "click"
  ]);
  class d1 {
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
      const [h, f] = this.worldToLayer(e, t), b = Math.max(1, d / this.scale), w = b * b, g = Math.max(0, Math.floor(h - b)), _ = Math.min(this.width - 1, Math.ceil(h + b)), S = Math.max(0, Math.floor(f - b)), v = Math.min(this.height - 1, Math.ceil(f + b));
      for (let T = S; T <= v; T++) for (let M = g; M <= _; M++) {
        const E = M - h, R = T - f;
        if (E * E + R * R > w) continue;
        const x = 1 - Math.sqrt(E * E + R * R) / b, C = (T * this.width + M) * 4, D = c * x;
        this.data[C] = Math.min(255, this.data[C] + r * D), this.data[C + 1] = Math.min(255, this.data[C + 1] + i * D), this.data[C + 2] = Math.min(255, this.data[C + 2] + o * D), this.data[C + 3] = Math.min(255, this.data[C + 3] + D * 255);
      }
    }
    depositHex(e, t, r, i, o) {
      const c = f1(r);
      this.deposit(e, t, c[0], c[1], c[2], i, o);
    }
    fillFromTileGrid(e, t, r, i, o = 16, c = 16) {
      const d = h1(e, t * r);
      for (let h = 0; h < this.height; h++) for (let f = 0; f < this.width; f++) {
        const b = (f + 0.5) * this.scale / o, w = (h + 0.5) * this.scale / c, g = Math.min(t - 1, Math.max(0, Math.floor(b))), _ = Math.min(r - 1, Math.max(0, Math.floor(w))), S = e[_ * t + g] ?? 0, v = d > 0 ? S / d : 0, [T, M, E, R] = i(v), x = (h * this.width + f) * 4;
        this.data[x] = T, this.data[x + 1] = M, this.data[x + 2] = E, this.data[x + 3] = R;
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
          const w = f + b, g = (t[w - 4] + t[w + 4] + t[w - i * 4] + t[w + i * 4] + t[w]) / 5;
          r[w] = Math.min(255, g * c + t[w] * (1 - c) * e);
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
  function f1(n) {
    const e = n.replace("#", ""), t = parseInt(e.length === 3 ? e.split("").map((r) => r + r).join("") : e, 16);
    return [
      t >> 16 & 255,
      t >> 8 & 255,
      t & 255
    ];
  }
  function h1(n, e) {
    let t = 0;
    for (let r = 0; r < e; r++) {
      const i = n[r] ?? 0;
      i > t && (t = i);
    }
    return t;
  }
  const Si = /* @__PURE__ */ new Map();
  function p1(n, e, t, r) {
    let i = Si.get(n);
    return i || (i = {
      layer: new d1(n, {
        worldWidth: e,
        worldHeight: t,
        scale: 2,
        flow: (r == null ? void 0 : r.flow) ?? 0.4,
        fade: (r == null ? void 0 : r.fade) ?? 0.988
      }),
      blend: (r == null ? void 0 : r.blend) ?? "source-over",
      animate: r == null ? void 0 : r.animate
    }, Si.set(n, i)), i.layer;
  }
  function m1(n) {
    var _a2;
    return (_a2 = Si.get(n)) == null ? void 0 : _a2.layer;
  }
  function g1(n, e, t, r = "source-over") {
    const i = e.getCanvas(), o = t.screenToWorldPixel([
      0,
      0
    ]), c = t.screenToWorldPixel([
      t.screenWidth,
      t.screenHeight
    ]), d = Math.max(0, Math.min(o[0], c[0])), h = Math.max(0, Math.min(o[1], c[1])), f = Math.min(e.worldWidth, Math.max(o[0], c[0])), b = Math.min(e.worldHeight, Math.max(o[1], c[1])), w = Math.floor(d / e.scale), g = Math.floor(h / e.scale), _ = Math.max(1, Math.ceil((f - d) / e.scale)), S = Math.max(1, Math.ceil((b - h) / e.scale)), [v, T] = t.worldPixelToScreen([
      d,
      h
    ]), [M, E] = t.worldPixelToScreen([
      f,
      b
    ]), R = M - v, x = E - T;
    n.save(), n.globalCompositeOperation = r, n.drawImage(i, w, g, _, S, v, T, R, x), n.restore();
  }
  function v1() {
    for (const n of Si.values()) n.animate && n.layer.step();
  }
  function y1() {
    return [
      ...Si.keys()
    ];
  }
  function w1(n) {
    var _a2;
    return ((_a2 = Si.get(n)) == null ? void 0 : _a2.blend) ?? "source-over";
  }
  var b1 = ne('<canvas class="atmospheric-layer-canvas svelte-kh3ffg" aria-hidden="true"></canvas>');
  function _1(n, e) {
    Tt(e, true);
    let t = K(null);
    function r() {
      if (!a(t)) return;
      const c = a(t).getContext("2d");
      if (c) {
        c.clearRect(0, 0, a(t).width, a(t).height);
        for (const d of y1()) {
          const h = m1(d);
          h && g1(c, h, e.viewport, w1(d));
        }
      }
    }
    xt(() => {
      e.viewport.panX, e.viewport.panY, e.viewport.zoom, e.viewport.screenWidth, e.viewport.screenHeight, r();
    }), xt(() => {
      a(t) && (a(t).width = e.viewport.screenWidth, a(t).height = e.viewport.screenHeight, r());
    });
    var i = {
      refresh: r
    }, o = b1();
    return pn(o, (c) => O(t, c), () => a(t)), z(n, o), Et(i);
  }
  function S1(n, e) {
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
      const d = Xg(e, c.type);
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
  const tu = {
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
  }, k1 = 6, x1 = 2;
  function Jd(n, e, t, r) {
    const i = [];
    let o = e;
    const c = n.toUpperCase();
    for (const d of c) {
      const h = tu[d] ?? tu[" "];
      for (const f of h) {
        for (const [b, w] of f) i.push({
          x: o + b * r,
          y: t + w * r
        });
        if (i.length > 0) {
          const b = i[i.length - 1];
          i.push({
            x: b.x,
            y: b.y
          });
        }
      }
      o += (k1 + x1) * r;
    }
    return i;
  }
  function Zd(n, e) {
    const t = [];
    for (let r = 0; r < n.length - 1; r++) {
      const i = n[r], o = n[r + 1], c = o.x - i.x, d = o.y - i.y, h = Math.hypot(c, d);
      if (h < 0.5) continue;
      const f = Math.atan2(d, c), b = Math.max(1, Math.ceil(h / e));
      for (let w = 0; w < b; w++) {
        const g = w / b;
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
  const T1 = [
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
  ], E1 = "skywriting-smoke", Ls = 14, A1 = 0.55, P1 = 8, M1 = 2;
  let or = K(false), ar = K(960), lr = K(320), ui = K(0), Dl = K("#ff6688"), kr = K(false), Mn = K(null);
  const nu = /* @__PURE__ */ new Set();
  function Qd() {
    const n = H.wasmModule, e = 16;
    return {
      w: ((n == null ? void 0 : n.WORLD_W) ?? 120) * e,
      h: ((n == null ? void 0 : n.WORLD_H) ?? 100) * e
    };
  }
  function C1() {
    const { w: n, h: e } = Qd();
    return p1(E1, n, e, {
      animate: true
    });
  }
  function ru(n, e, t) {
    C1().depositHex(n, e, t, A1, P1);
  }
  function ef() {
    return O(or, !a(or)), a(or) && O(Mn, null), a(or);
  }
  function iu() {
    return a(or);
  }
  function I1(n) {
    if (!a(or) || n.target instanceof HTMLInputElement || n.target instanceof HTMLTextAreaElement) return false;
    const e = n.key;
    return e === "ArrowLeft" ? (O(ar, a(ar) - Ls), O(ui, Math.PI, true), O(kr, true), n.preventDefault(), true) : e === "ArrowRight" ? (O(ar, a(ar) + Ls), O(ui, 0), O(kr, true), n.preventDefault(), true) : e === "ArrowUp" ? (O(lr, a(lr) - Ls), O(ui, -Math.PI / 2), O(kr, true), n.preventDefault(), true) : e === "ArrowDown" ? (O(lr, a(lr) + Ls), O(ui, Math.PI / 2), O(kr, true), n.preventDefault(), true) : e === " " ? (O(kr, true), n.preventDefault(), true) : e.length === 1 && /[a-zA-Z0-9!?.\- ]/.test(e) ? (L1(e), n.preventDefault(), true) : false;
  }
  function R1(n) {
    return a(or) ? n.key === " " ? (O(kr, false), true) : [
      "ArrowLeft",
      "ArrowRight",
      "ArrowUp",
      "ArrowDown"
    ].includes(n.key) ? (O(kr, false), true) : false : false;
  }
  function L1(n) {
    const t = Jd(n, a(ar), a(lr), 12), r = Zd(t, 4);
    r.length !== 0 && O(Mn, {
      text: n,
      color: a(Dl),
      path: r,
      index: 0
    }, true);
  }
  function tf(n, e = {}) {
    const { w: t, h: r } = Qd(), i = e.pixelScale ?? 12, o = Jd(n, e.centerWorldX ?? t * 0.15, e.centerWorldY ?? r * 0.2, i), c = Zd(o, 4);
    c.length !== 0 && (O(ar, c[0].x, true), O(lr, c[0].y, true), O(Mn, {
      text: n,
      color: e.color ?? a(Dl),
      path: c,
      index: 0
    }, true), nf());
  }
  function O1() {
    if (v1(), a(or) && a(kr) && ru(a(ar), a(lr), a(Dl)), a(Mn)) {
      for (let n = 0; n < M1 && a(Mn).index < a(Mn).path.length; n++) {
        const e = a(Mn).path[a(Mn).index];
        a(Mn).index += 1, O(ar, e.x, true), O(lr, e.y, true), O(ui, e.heading, true), ru(e.x, e.y, a(Mn).color);
      }
      a(Mn).index >= a(Mn).path.length && O(Mn, null);
    }
    nf();
  }
  function nf() {
    const n = [];
    (a(or) || a(Mn)) && n.push({
      id: "skywriting-airplane",
      source: "plugin",
      manifestId: "airplane",
      packId: "classic",
      frame: 2,
      worldX: a(ar),
      worldY: a(lr),
      heading: a(ui),
      zIndex: 100
    }), zp(n);
  }
  function F1() {
    const n = H.cityPop;
    for (const e of T1) n >= e.pop && !nu.has(e.pop) && (nu.add(e.pop), tf(e.message, {
      color: e.color
    }));
  }
  var N1 = ne("<!> <!>", 1), D1 = ne('<div class="software-sprite-layer svelte-ulsoaj" aria-hidden="true"><!></div>');
  function U1(n, e) {
    Tt(e, true);
    let t = St(e, "simulator", 3, null), r = St(e, "draw", 3, true), i = K(null);
    const o = se(Qi), c = se(() => e.getViewport() ?? null);
    function d() {
      var _a2, _b2;
      const _ = ((_a2 = t()) == null ? void 0 : _a2.micropolis) ?? null;
      _ && Wp(S1(_, "classic")), F1(), O1(), (_b2 = a(i)) == null ? void 0 : _b2.refresh();
    }
    function h(_) {
      if (_.key === "`" || _.key === "F9") {
        const S = ef();
        console.info(`Skywriting pilot: ${S ? "ON" : "OFF"} (arrows + space = smoke, type letters to paint)`), _.preventDefault();
        return;
      }
      iu() && I1(_);
    }
    function f(_) {
      iu() && R1(_);
    }
    xt(() => {
      H.cityPop, H.mapRevision, d();
    }), xt(() => {
      if (typeof requestAnimationFrame > "u") return;
      let _ = 0;
      const S = () => {
        d(), _ = requestAnimationFrame(S);
      };
      return _ = requestAnimationFrame(S), () => cancelAnimationFrame(_);
    });
    var b = D1();
    Sn("keydown", Ar, h), Sn("keyup", Ar, f);
    var w = I(b);
    {
      var g = (_) => {
        var S = N1(), v = dt(S);
        pn(_1(v, {
          get viewport() {
            return a(c);
          }
        }), (E) => O(i, E, true), () => a(i));
        var T = L(v, 2);
        {
          var M = (E) => {
            var R = On(), x = dt(R);
            ct(x, 17, () => a(o), (C) => C.id, (C, D) => {
              Kd(C, {
                get instance() {
                  return a(D);
                },
                get viewport() {
                  return a(c);
                }
              });
            }), z(E, R);
          };
          Ce(T, (E) => {
            r() && E(M);
          });
        }
        z(_, S);
      };
      Ce(w, (_) => {
        a(c) && _(g);
      });
    }
    P(b), z(n, b), Et();
  }
  var B1 = ne("<div></div>"), $1 = ne('<div class="cursor-label svelte-fhhs4o"> </div>'), W1 = ne('<div class="cursor-avatar svelte-fhhs4o" aria-hidden="true"></div>'), z1 = ne("<!> <!> <!>", 1), H1 = ne('<div class="cursor-layer-root" aria-hidden="true"></div>'), V1 = ne('<div class="cursor-layer-dev svelte-fhhs4o" aria-hidden="true"></div>'), Y1 = ne("<!> <!>", 1);
  function q1(n, e) {
    Tt(e, true);
    let t = St(e, "backend", 3, "dom"), r = St(e, "presences", 19, () => []), i = St(e, "dev", 3, false), o = St(e, "domFrameRects", 19, () => ({}));
    const c = se(() => t() === "webgpu" || t() === "both"), d = se(() => t() === "dom" || t() === "svg" || t() === "both");
    xt(() => {
      a(c) && e.sink && e.sink.setPresences(r());
    });
    const h = Ft(_p()), f = se(() => r().filter((C) => {
      var _a2;
      return C.visible ? (((_a2 = C.representations.dom) == null ? void 0 : _a2.length) ?? 0) > 0 ? true : a(d) && C.anchorSpace === "world-tile" : false;
    }));
    function b(C) {
      var _a2;
      const D = C.playerId, j = [];
      return C.anchorSpace === "world-tile" && j.push(`editing-tool-cursor/${D}/inner/bounds`, `editing-tool-cursor/${D}/outer/bounds`), (C.anchorSpace === "screen" || ((_a2 = C.avatar) == null ? void 0 : _a2.attachTo) === "pointer") && j.push(`pointer-cursors/${D}/hotspot/point`), C.avatar && j.push(`player-avatars/${D}/icon/bounds`), j;
    }
    function w() {
      return [
        ...new Set(r().flatMap((C) => b(C)))
      ];
    }
    function g(C) {
      return C.representations.dom ?? [];
    }
    function _() {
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
    function S() {
      if (!a(c) || !e.stage) return;
      const C = _();
      Object.keys(C).length > 0 && e.stage.measureWrite({
        op: "write",
        schema_version: 1,
        patches: C
      }), e.stage.render();
      const D = w();
      if (D.length > 0) {
        const j = e.stage.measurePatch(D, h.frame);
        bp(h, j);
      }
    }
    function v(C) {
      return h.values[C];
    }
    xt(() => {
      r(), e.localPointer, S();
    });
    var T = Y1(), M = dt(T);
    {
      var E = (C) => {
        var D = H1();
        ct(D, 21, () => a(f), (j) => j.playerId, (j, W) => {
          var te = z1(), ue = dt(te);
          {
            var X = (Se) => {
              const Ie = se(() => o()[a(W).playerId]), Z = se(() => v(`editing-tool-cursor/${a(W).playerId}/outer/bounds`));
              var $ = On(), de = dt($);
              {
                var xe = (V) => {
                  const we = se(() => a(Ie) ?? a(Z).bounds);
                  var Oe = B1();
                  let ye;
                  ae(() => {
                    ye = ht(Oe, 1, "cursor-tool-frame svelte-fhhs4o", null, ye, {
                      local: a(W).local
                    }), Ct(Oe, `left:${a(we).x ?? ""}px; top:${a(we).y ?? ""}px; width:${a(we).w ?? ""}px; height:${a(we).h ?? ""}px;`);
                  }), z(V, Oe);
                };
                Ce(de, (V) => {
                  var _a2;
                  (a(Ie) || ((_a2 = a(Z)) == null ? void 0 : _a2.bounds)) && V(xe);
                });
              }
              z(Se, $);
            }, G = se(() => g(a(W)).includes("label") || g(a(W)).length === 0 && a(W).anchorSpace === "world-tile");
            Ce(ue, (Se) => {
              a(G) && Se(X);
            });
          }
          var le = L(ue, 2);
          {
            var pe = (Se) => {
              const Ie = se(() => v(`editing-tool-cursor/${a(W).playerId}/outer/bounds`));
              var Z = On(), $ = dt(Z);
              {
                var de = (xe) => {
                  var V = $1(), we = I(V, true);
                  P(V), ae(() => {
                    Ct(V, `left:${a(Ie).bounds.x ?? ""}px; top:${a(Ie).bounds.y + a(Ie).bounds.h}px;`), oe(we, a(W).toolId);
                  }), z(xe, V);
                };
                Ce($, (xe) => {
                  var _a2;
                  ((_a2 = a(Ie)) == null ? void 0 : _a2.bounds) && xe(de);
                });
              }
              z(Se, Z);
            }, ge = se(() => g(a(W)).includes("label"));
            Ce(le, (Se) => {
              a(ge) && Se(pe);
            });
          }
          var Re = L(le, 2);
          {
            var _e = (Se) => {
              const Ie = se(() => v(`player-avatars/${a(W).playerId}/icon/bounds`));
              var Z = On(), $ = dt(Z);
              {
                var de = (xe) => {
                  var V = W1();
                  ae(() => Ct(V, `left:${a(Ie).bounds.x ?? ""}px; top:${a(Ie).bounds.y ?? ""}px; width:${a(Ie).bounds.w ?? ""}px; height:${a(Ie).bounds.h ?? ""}px;`)), z(xe, V);
                };
                Ce($, (xe) => {
                  var _a2;
                  ((_a2 = a(Ie)) == null ? void 0 : _a2.bounds) && xe(de);
                });
              }
              z(Se, Z);
            }, Pe = se(() => g(a(W)).includes("avatar") && a(W).avatar);
            Ce(Re, (Se) => {
              a(Pe) && Se(_e);
            });
          }
          z(j, te);
        }), P(D), z(C, D);
      };
      Ce(M, (C) => {
        a(d) && C(E);
      });
    }
    var R = L(M, 2);
    {
      var x = (C) => {
        var D = V1();
        ae(() => Ct(D, `left:${e.localPointer.x ?? ""}px; top:${e.localPointer.y ?? ""}px;`)), z(C, D);
      };
      Ce(R, (C) => {
        i() && e.localPointer && !e.stage && C(x);
      });
    }
    z(n, T), Et();
  }
  const el = "SNAPSHOT.yml", tl = "programs/micropolis/city.mop", rf = "programs/micropolis/city.yml", su = new TextEncoder(), ou = new TextDecoder();
  function j1(n, e, t, r = {}, i = "micropolis") {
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
          el,
          su.encode(Ja(o))
        ],
        [
          tl,
          Us(n, e)
        ],
        [
          rf,
          su.encode(Ja(c))
        ]
      ]
    };
  }
  function X1(n, e, t) {
    var _a2;
    const r = (f) => {
      var _a3;
      return (_a3 = t.find(([b]) => b === f)) == null ? void 0 : _a3[1];
    }, i = r(el);
    if (!i) throw new Error(`a snapshot has ${el}`);
    const o = gi(ou.decode(i));
    if ((o == null ? void 0 : o.format) !== "snapshot" || o.version !== 1 || ((_a2 = o.requires) == null ? void 0 : _a2.program) !== "micropolis") throw new Error("not a Micropolis snapshot");
    const c = r(tl);
    if (!c) throw new Error(`the snapshot has no ${tl}`);
    if (!Va(n, e, c)) throw new Error("the engine could not load the snapshot's city");
    const d = r(rf), h = d ? gi(ou.decode(d)) : {};
    return h.name && e.setCityName(h.name), {
      header: o,
      sidecar: h
    };
  }
  function G1(n, e, t, r) {
    const i = {
      take() {
        const o = r.get();
        return j1(n.micropolisengine, n.micropolis, n.ticks, {
          ...o ? {
            view: o
          } : {},
          tool: r.tool(),
          speed: n.speed.id,
          paused: n.paused
        });
      },
      put(o) {
        const { header: c, sidecar: d } = X1(n.micropolisengine, n.micropolis, o);
        return n.ticks = c.cycles, d.view && r.set(d.view), d.speed && n.setSpeed(ki(d.speed)), n.syncMapViews(), n.render(), d;
      },
      commands: e,
      log: t,
      ticks: () => n.ticks
    };
    return globalThis.micropolisPort = i, i;
  }
  var K1 = ne('<div class="view-container svelte-1cyu9st" role="application" aria-label="Micropolis"><!> <div class="play-main svelte-1cyu9st"><div class="map-stack svelte-1cyu9st"><!> <!> <!> <!> <!> <!> <!></div> <!></div> <!> <!></div>');
  d_ = function(n, e) {
    Tt(e, true);
    let t = null, r = K(null), i = null, o = K(false);
    const c = Uy();
    let d = K(null), h = K(false);
    xt(() => {
      const V = () => O(h, !!document.pointerLockElement);
      return document.addEventListener("pointerlockchange", V), () => document.removeEventListener("pointerlockchange", V);
    });
    const f = se(() => {
      var _a2;
      return Tr.open > 0 && (((_a2 = a(r)) == null ? void 0 : _a2.drawsPointer()) ?? false);
    });
    xt(() => {
      if (a(d)) return wl();
    }), xt(() => {
      var _a2;
      (_a2 = a(r)) == null ? void 0 : _a2.liftPointer(a(f)), document.body.classList.toggle("pointer-lifted", a(f));
    });
    function b(V, we) {
      O(d, {
        x: V,
        y: we
      }, true);
    }
    Pc(b);
    function w(V, we) {
      dl(), typeof (we == null ? void 0 : we.action) == "string" && Mt.setActiveTool(we.action), O(d, null);
    }
    function g() {
      fl(), O(d, null);
    }
    function _(V) {
      const we = V.target;
      if (!we || we.tagName === "CANVAS" || we.isContentEditable || we.tagName === "TEXTAREA" || we.tagName === "SELECT") return true;
      if (we.tagName === "INPUT") {
        const Oe = we.type;
        if (![
          "range",
          "checkbox",
          "radio",
          "button",
          "submit",
          "reset"
        ].includes(Oe) || Oe === "range" && /^(Arrow|Page|Home|End)/.test(V.key)) return true;
      }
      return !!((V.key === " " || V.key === "Enter") && we.closest('input, button, [role="button"], a'));
    }
    function S(V) {
      var _a2;
      V.defaultPrevented || _(V) || ((_a2 = a(r)) == null ? void 0 : _a2.onkeydown(V));
    }
    function v(V) {
      var _a2, _b2;
      ((_a2 = V.target) == null ? void 0 : _a2.tagName) !== "CANVAS" && ((_b2 = a(r)) == null ? void 0 : _b2.onkeyup(V));
    }
    let T = K(null);
    xt(() => {
      const V = H.quake;
      if (!(!V.strength || !a(T))) return Pv(a(T), V.strength, V.at);
    });
    function M(V) {
      var _a2;
      ((_a2 = V.target) == null ? void 0 : _a2.closest('input:not([type=range]):not([type=checkbox]):not([type=radio]), textarea, [contenteditable="true"]')) || V.preventDefault();
    }
    function E() {
      var _a2;
      return ((_a2 = a(r)) == null ? void 0 : _a2.getMapViewport()) ?? null;
    }
    const R = "local", x = se(() => {
      Mt.toolRevision, Mt.hoverRevision;
      const V = Mt.hoverTile, we = Mt.activeToolId;
      if (!V) return [];
      const Oe = Js(V[0], V[1], we);
      return [
        {
          playerId: R,
          local: true,
          toolId: we,
          anchorSpace: "world-tile",
          visible: true,
          tile: Oe,
          rimPolicy: "fat",
          representations: {
            dom: []
          }
        }
      ];
    }), C = se(() => {
      var _a2, _b2;
      H.mapCameraRevision, Mt.toolRevision, Mt.hoverRevision;
      const V = Mt.hoverTile, we = Mt.activeToolId, Oe = (_b2 = (_a2 = a(r)) == null ? void 0 : _a2.getMapViewport) == null ? void 0 : _b2.call(_a2);
      if (!V || !Oe || Oe.screenWidth <= 0 || Oe.screenHeight <= 0) return {};
      const ye = Js(V[0], V[1], we), qe = Kp(Oe, ye.x, ye.y, ye.w, ye.h);
      return qe.w <= 0 || qe.h <= 0 ? {} : {
        [R]: qe
      };
    });
    let D = null, j = null;
    Mr(async () => {
      var _a2;
      if (console.log("MicropolisView: onMount: initializing micropolisengine..."), D = _m(), j = ey(), i = () => {
        var _a3, _b2;
        (_b2 = (_a3 = a(r)) == null ? void 0 : _a3.render) == null ? void 0 : _b2.call(_a3);
      }, t = await sp(H.engineCallback, i), H.attach(t), t.setPaused(true), t.syncMapViews(), await a(r).initialize(t), O(o, ((_a2 = a(r)) == null ? void 0 : _a2.drawsOverlays()) ?? false, true), G1(t, Dt, pv, {
        get: () => {
          var _a3;
          return ((_a3 = a(r)) == null ? void 0 : _a3.getView()) ?? null;
        },
        set: (V) => {
          var _a3;
          return (_a3 = a(r)) == null ? void 0 : _a3.setView(V);
        },
        tool: () => Mt.activeToolId
      }), t.setPaused(false), console.log("MicropolisView: onMount:", "micropolisSimulator:", t), typeof window < "u") {
        const V = window;
        V.micropolisSkywrite = tf, V.micropolisSkyPilot = ef;
      }
    }), nl(() => {
      console.log("MicropolisView: onDestroy"), D == null ? void 0 : D(), j == null ? void 0 : j(), H.registerMapPan(null), H.registerMapCamera(null), Pc(null), H.registerEarthquake(null), H.detach(), op(i || void 0);
    });
    var W = K1();
    Sn("keydown", Ar, S), Sn("keyup", Ar, v);
    var te = I(W);
    i1(te, {});
    var ue = L(te, 2), X = I(ue), G = I(X);
    pn(Cv(G, {
      onpie: b
    }), (V) => O(r, V, true), () => a(r));
    var le = L(G, 2);
    {
      let V = se(() => !a(o));
      U1(le, {
        getViewport: E,
        get simulator() {
          return t;
        },
        get draw() {
          return a(V);
        }
      });
    }
    var pe = L(le, 2);
    {
      var ge = (V) => {
        q1(V, {
          backend: "dom",
          get presences() {
            return a(x);
          },
          get domFrameRects() {
            return a(C);
          }
        });
      };
      Ce(pe, (V) => {
        a(o) || V(ge);
      });
    }
    var Re = L(pe, 2);
    sy(Re, {});
    var _e = L(Re, 2);
    u1(_e, {});
    var Pe = L(_e, 2);
    uy(Pe, {});
    var Se = L(Pe, 2);
    {
      var Ie = (V) => {
        yl(V, {
          get pie() {
            return c;
          },
          get at() {
            return a(d);
          },
          pressed: true,
          get lock() {
            return bl;
          },
          onchoose: w,
          oncancel: g,
          onhighlight: (we, Oe) => ul(Oe)
        });
      };
      Ce(Se, (V) => {
        a(d) && V(Ie);
      });
    }
    P(X);
    var Z = L(X, 2);
    a1(Z, {}), P(ue);
    var $ = L(ue, 2);
    Jb($, {});
    var de = L($, 2);
    {
      var xe = (V) => {
        {
          let we = se(() => ({
            x: Tr.x,
            y: Tr.y
          }));
          Dy(V, {
            get rows() {
              return Uo.rows;
            },
            get hotX() {
              return Uo.hotX;
            },
            get hotY() {
              return Uo.hotY;
            },
            get at() {
              return a(we);
            }
          });
        }
      };
      Ce(de, (V) => {
        a(f) && !a(h) && V(xe);
      });
    }
    P(W), pn(W, (V) => O(T, V), () => a(T)), Sn("dragstart", W, (V) => V.preventDefault()), re("contextmenu", W, M), z(n, W), Et();
  };
  Qt([
    "contextmenu"
  ]);
})();
export {
  d_ as M,
  __tla
};
