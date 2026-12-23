const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./BYXhIgl4.js","./ClJyjbNC.js"])))=>i.map(i=>d[i]);
var __defProp = Object.defineProperty;
var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
var __publicField = (obj, key, value) => __defNormalProp(obj, typeof key !== "symbol" ? key + "" : key, value);
import { d as Mh, a as z, f as ne, c as Ln, e as Kn } from "./BVDB9cu2.js";
import { o as Er, a as nl } from "./atb9ixuJ.js";
import { h as Ki, aP as Ch, aX as Rh, aY as Ih, aZ as Lh, a_ as ou, Q as _r, q as Oh, Y as ic, a$ as Fh, r as P, b as Nh, m as Dh, aw as au, v as lr, u as Uh, a8 as X, ae as Ot, w as l, a9 as O, b0 as It, p as xt, B as kt, t as le, a as Tt, c as L, s as I, x as ie, aL as Mn, f as ct, b1 as Do, b2 as vi, y as Bh, ak as $h } from "./ClJyjbNC.js";
import { d as Zt, a as ce, e as Gn, s as se } from "./CteQ_cDG.js";
import { i as Ae } from "./BW9A9M9w.js";
import { b as pn } from "./xghlidKw.js";
import { _ as Wh, p as _t, c as zh } from "./Bxr59ScA.js";
import { t as Hh, s as dt, c as Cr } from "./DbZXpVoD.js";
import { d as Vh, r as Yh, c as qh, C as sc, a as jh, t as bs, p as Gh, D as Xh, b as Kh, P as Uo } from "./DwoEiqi5.js";
import { s as ge, r as tn, a as Wr, b as In } from "./C3ibL9Ej.js";
import { e as ot, i as Os } from "./BYXhIgl4.js";
import { i as lu } from "./DFYZYsRE.js";
let u_;
let __tla = (async () => {
  function Bo(n, e = {}, t, r) {
    for (var i in t) {
      var o = t[i];
      e[i] !== o && (t[i] == null ? n.style.removeProperty(i) : n.style.setProperty(i, o, r));
    }
  }
  function Lt(n, e, t, r) {
    var i = n.__style;
    if (Ki || i !== e) {
      var o = Hh(e, r);
      (!Ki || o !== n.getAttribute("style")) && (o == null ? n.removeAttribute("style") : n.style.cssText = o), n.__style = e;
    } else r && (Array.isArray(r) ? (Bo(n, t == null ? void 0 : t[0], r[0]), Bo(n, t == null ? void 0 : t[1], r[1], "important")) : Bo(n, t, r));
    return r;
  }
  function ns(n, e, t = false) {
    if (n.multiple) {
      if (e == null) return;
      if (!Rh(e)) return Ih();
      for (var r of n.options) r.selected = e.includes(zi(r));
      return;
    }
    for (r of n.options) {
      var i = zi(r);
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
    ou(n, "change", (o) => {
      var c = o ? "[selected]" : ":checked", d;
      if (n.multiple) d = [].map.call(n.querySelectorAll(c), zi);
      else {
        var h = n.querySelector(c) ?? n.querySelector("option:not([disabled])");
        d = h && zi(h);
      }
      t(d), n.__value = d, _r !== null && r.add(_r);
    }), Oh(() => {
      var o = e();
      if (n === document.activeElement) {
        var c = _r;
        if (r.has(c)) return;
      }
      if (ns(n, o, i), i && o === void 0) {
        var d = n.querySelector(":checked");
        d !== null && (o = zi(d), t(o));
      }
      n.__value = o, i = false;
    }), ao(n);
  }
  function zi(n) {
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
    var t = Ki;
    Zh() || (ic(false), n.textContent = "", n.append(Fh("")));
    try {
      e();
    } finally {
      t && (Ki ? P(n) : (ic(true), Nh(n)));
    }
  }
  function ep(n, e, t = e) {
    var r = /* @__PURE__ */ new WeakSet();
    ou(n, "input", async (i) => {
      var o = i ? n.defaultValue : n.value;
      if (o = Wo(n) ? zo(o) : o, t(o), _r !== null && r.add(_r), await au(), o !== (o = e())) {
        var c = n.selectionStart, d = n.selectionEnd, h = n.value.length;
        if (n.value = o ?? "", d !== null) {
          var f = n.value.length;
          c === d && d === h && f > h ? (n.selectionStart = f, n.selectionEnd = f) : (n.selectionStart = c, n.selectionEnd = Math.min(d, f));
        }
      }
    }), (Ki && n.defaultValue !== n.value || lr(e) == null && n.value) && (t(Wo(n) ? zo(n.value) : n.value), _r !== null && r.add(_r)), Uh(() => {
      var i = e();
      if (n === document.activeElement) {
        var o = _r;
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
  const Fr = [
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
  function Si(n) {
    return Fr.find((e) => e.id === n) ?? Fr.find((e) => e.id === lo);
  }
  function cu(n) {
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
        return ee = ee.map((pe, Ee, xe) => pe.padStart(2, "0")), ee.join("");
      }
      var a = (B) => [
        B / 1e4 | 0,
        (B / 100 | 0) % 100,
        B % 100
      ].join("."), u = 2147483647, p = typeof process < "u" && ((_a3 = process.versions) == null ? void 0 : _a3.node) ? s(process.versions.node) : u;
      if (p < 180300) throw new Error(`This emscripten-generated code requires node v${a(180300)} (detected v${a(p)})`);
      var v = typeof navigator < "u" && navigator.userAgent;
      if (v) {
        var k = v.includes("Safari/") && !v.includes("Chrome/") && v.match(/Version\/(\d+\.?\d*\.?\d*)/) ? s(v.match(/Version\/(\d+\.?\d*\.?\d*)/)[1]) : u;
        if (k < 15e4) throw new Error(`This emscripten-generated code requires Safari v${a(15e4)} (detected v${k})`);
        var A = v.match(/Firefox\/(\d+(?:\.\d+)?)/) ? parseFloat(v.match(/Firefox\/(\d+(?:\.\d+)?)/)[1]) : u;
        if (A < 79) throw new Error(`This emscripten-generated code requires Firefox v79 (detected v${A})`);
        var N = v.match(/Chrome\/(\d+(?:\.\d+)?)/) ? parseFloat(v.match(/Chrome\/(\d+(?:\.\d+)?)/)[1]) : u;
        if (N < 85) throw new Error(`This emscripten-generated code requires Chrome v85 (detected v${N})`);
      }
    })();
    var t = n, r = !!globalThis.window, i = !!globalThis.WorkerGlobalScope, o = ((_b2 = (_a2 = globalThis.process) == null ? void 0 : _a2.versions) == null ? void 0 : _b2.node) && ((_c2 = globalThis.process) == null ? void 0 : _c2.type) != "renderer", c = !r && !o && !i;
    if (o) {
      const { createRequire: s } = await Wh(async () => {
        const { createRequire: a } = await import("./BYXhIgl4.js").then((u) => u._);
        return {
          createRequire: a
        };
      }, __vite__mapDeps([0,1]), import.meta.url);
      var d = s(import.meta.url);
    }
    t.expectedDataFileDownloads || (t.expectedDataFileDownloads = 0), t.expectedDataFileDownloads++, (() => {
      var s = typeof ENVIRONMENT_IS_PTHREAD < "u" && ENVIRONMENT_IS_PTHREAD, a = typeof ENVIRONMENT_IS_WASM_WORKER < "u" && ENVIRONMENT_IS_WASM_WORKER;
      if (s || a) return;
      var u = globalThis.process && globalThis.process.versions && globalThis.process.versions.node && globalThis.process.type != "renderer";
      async function p(v) {
        typeof window == "object" ? window.encodeURIComponent(window.location.pathname.substring(0, window.location.pathname.lastIndexOf("/")) + "/") : typeof process > "u" && typeof location < "u" && encodeURIComponent(location.pathname.substring(0, location.pathname.lastIndexOf("/")) + "/");
        var k = "build/micropolisengine.data", A = "micropolisengine.data", N = t.locateFile ? t.locateFile(A, "") : A, B = v.remote_package_size;
        async function ee(me, Be) {
          if (u) {
            var et = d("fs").readFileSync(me);
            return new Uint8Array(et).buffer;
          }
          t.dataFileDownloads || (t.dataFileDownloads = {});
          try {
            var bt = await fetch(me);
          } catch (Hn) {
            throw new Error(`Network Error: ${me}`, {
              e: Hn
            });
          }
          if (!bt.ok) throw new Error(`${bt.status}: ${bt.url}`);
          const ht = [], Pt = bt.headers, Bt = Number(Pt.get("Content-Length") || Be);
          let on = 0;
          t.setStatus && t.setStatus("Downloading data...");
          const Tn = bt.body.getReader();
          for (; ; ) {
            var { done: Ht, value: Zr } = await Tn.read();
            if (Ht) break;
            ht.push(Zr), on += Zr.length, t.dataFileDownloads[me] = {
              loaded: on,
              total: Bt
            };
            let Hn = 0, ws = 0;
            for (const rc of Object.values(t.dataFileDownloads)) Hn += rc.loaded, ws += rc.total;
            t.setStatus && t.setStatus(`Downloading data... (${Hn}/${ws})`);
          }
          const Ii = new Uint8Array(ht.map((Hn) => Hn.length).reduce((Hn, ws) => Hn + ws, 0));
          let nc = 0;
          for (const Hn of ht) Ii.set(Hn, nc), nc += Hn.length;
          return Ii.buffer;
        }
        var pe, Ee = t.getPreloadedPackage && t.getPreloadedPackage(N, B);
        Ee || (pe = ee(N, B));
        async function xe(me) {
          function Be(Pt, Bt) {
            if (!Pt) throw new Error(Bt);
          }
          me.FS_createPath("/", "cities", true, true);
          for (var et of v.files) {
            var bt = et.filename;
            me.addRunDependency(`fp ${bt}`);
          }
          async function ht(Pt) {
            Be(Pt, "Loading data file failed."), Be(Pt.constructor.name === ArrayBuffer.name, "bad input to processPackageData " + Pt.constructor.name);
            var Bt = new Uint8Array(Pt);
            for (var on of v.files) {
              var Tn = on.filename, Ht = Bt.subarray(on.start, on.end);
              me.FS_createDataFile(Tn, null, Ht, true, true, true), me.removeRunDependency(`fp ${Tn}`);
            }
            me.removeRunDependency("datafile_build/micropolisengine.data");
          }
          me.addRunDependency("datafile_build/micropolisengine.data"), me.preloadResults || (me.preloadResults = {}), me.preloadResults[k] = {
            fromCache: false
          }, Ee || (Ee = await pe), ht(Ee);
        }
        t.calledRun ? xe(t) : (t.preRun || (t.preRun = []), t.preRun.push(xe));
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
    var f = (s, a) => {
      throw a;
    }, b = import.meta.url, y = "";
    function w(s) {
      return t.locateFile ? t.locateFile(s, y) : y + s;
    }
    var _, S;
    if (o) {
      if (!(((_e2 = (_d2 = globalThis.process) == null ? void 0 : _d2.versions) == null ? void 0 : _e2.node) && ((_f2 = globalThis.process) == null ? void 0 : _f2.type) != "renderer")) throw new Error("not compiled for this environment (did you build to HTML and try to run it not on the web, or set ENVIRONMENT to something - like node - and run it someplace else - like on the web?)");
      var g = d("node:fs");
      b.startsWith("file:") && (y = d("node:path").dirname(d("node:url").fileURLToPath(b)) + "/"), S = (a) => {
        a = M(a) ? new URL(a) : a;
        var u = g.readFileSync(a);
        return x(Buffer.isBuffer(u)), u;
      }, _ = async (a, u = true) => {
        a = M(a) ? new URL(a) : a;
        var p = g.readFileSync(a, u ? void 0 : "utf8");
        return x(u ? Buffer.isBuffer(p) : typeof p == "string"), p;
      }, process.argv.length > 1 && process.argv[1].replace(/\\/g, "/"), process.argv.slice(2), f = (a, u) => {
        throw process.exitCode = a, u;
      };
    } else if (!c) if (r || i) {
      try {
        y = new URL(".", b).href;
      } catch {
      }
      if (!(globalThis.window || globalThis.WorkerGlobalScope)) throw new Error("not compiled for this environment (did you build to HTML and try to run it not on the web, or set ENVIRONMENT to something - like node - and run it someplace else - like on the web?)");
      i && (S = (s) => {
        var a = new XMLHttpRequest();
        return a.open("GET", s, false), a.responseType = "arraybuffer", a.send(null), new Uint8Array(a.response);
      }), _ = async (s) => {
        x(!M(s), "readAsync does not work with file:// URLs");
        var a = await fetch(s, {
          credentials: "same-origin"
        });
        if (a.ok) return a.arrayBuffer();
        throw new Error(a.status + " : " + a.url);
      };
    } else throw new Error("environment detection error");
    var T = console.log.bind(console), C = console.error.bind(console);
    x(!c, "shell environment detected but not enabled at build time.  Add `shell` to `-sENVIRONMENT` to enable.");
    var E;
    globalThis.WebAssembly || C("no native wasm support detected");
    var R = false;
    function x(s, a) {
      s || J("Assertion failed" + (a ? ": " + a : ""));
    }
    var M = (s) => s.startsWith("file://");
    function D() {
      var s = Oo();
      x((s & 3) == 0), s == 0 && (s += 4), K[s >> 2] = 34821223, K[s + 4 >> 2] = 2310721022, K[0] = 1668509029;
    }
    function q() {
      if (!R) {
        var s = Oo();
        s == 0 && (s += 4);
        var a = K[s >> 2], u = K[s + 4 >> 2];
        (a != 34821223 || u != 2310721022) && J(`Stack overflow! Stack cookie has been overwritten at ${Ue(s)}, expected hex dwords 0x89BACDFE and 0x2135467, but received ${Ue(u)} ${Ue(a)}`), K[0] != 1668509029 && J("Runtime error: The application has corrupted its heap memory area (address zero)!");
      }
    }
    (() => {
      var s = new Int16Array(1), a = new Int8Array(s.buffer);
      s[0] = 25459, (a[0] !== 115 || a[1] !== 99) && J("Runtime error: expected the system to be little-endian! (Run with -sSUPPORT_BIG_ENDIAN to bypass)");
    })();
    function $(s) {
      Object.getOwnPropertyDescriptor(t, s) || Object.defineProperty(t, s, {
        configurable: true,
        set() {
          J(`Attempt to set \`Module.${s}\` after it has already been processed.  This can happen, for example, when code is injected via '--post-js' rather than '--pre-js'`);
        }
      });
    }
    function re(s) {
      return () => x(false, `call to '${s}' via reference taken before Wasm module initialization`);
    }
    function de(s) {
      Object.getOwnPropertyDescriptor(t, s) && J(`\`Module.${s}\` was supplied but \`${s}\` not included in INCOMING_MODULE_JS_API`);
    }
    function j(s) {
      return s === "FS_createPath" || s === "FS_createDataFile" || s === "FS_createPreloadedFile" || s === "FS_preloadFile" || s === "FS_unlink" || s === "addRunDependency" || s === "FS_createLazyFile" || s === "FS_createDevice" || s === "removeRunDependency";
    }
    function G(s) {
      te(s);
    }
    function te(s) {
      Object.getOwnPropertyDescriptor(t, s) || Object.defineProperty(t, s, {
        configurable: true,
        get() {
          var a = `'${s}' was not exported. add it to EXPORTED_RUNTIME_METHODS (see the Emscripten FAQ)`;
          j(s) && (a += ". Alternatively, forcing filesystem support (-sFORCE_FILESYSTEM) can export this for you"), J(a);
        }
      });
    }
    var oe, ue, Ce = false;
    function be() {
      var s = ys.buffer;
      rt = new Int8Array(s), mt = new Int16Array(s), nt = new Uint8Array(s), t.HEAPU16 = he = new Uint16Array(s), je = new Int32Array(s), K = new Uint32Array(s), Vt = new Float32Array(s), Z = new Float64Array(s), Ge = new BigInt64Array(s), tt = new BigUint64Array(s);
    }
    x(globalThis.Int32Array && globalThis.Float64Array && Int32Array.prototype.subarray && Int32Array.prototype.set, "JS engine does not provide full typed array support");
    function Pe() {
      if (t.preRun) for (typeof t.preRun == "function" && (t.preRun = [
        t.preRun
      ]); t.preRun.length; ) ve(t.preRun.shift());
      $("preRun"), at(V);
    }
    function _e() {
      x(!Ce), Ce = true, q(), !t.noFSInit && !m.initialized && m.init(), Jr.__wasm_call_ctors(), m.ignorePermissions = false;
    }
    function Oe() {
      if (q(), t.postRun) for (typeof t.postRun == "function" && (t.postRun = [
        t.postRun
      ]); t.postRun.length; ) Et(t.postRun.shift());
      $("postRun"), at(ft);
    }
    function J(s) {
      var _a3;
      (_a3 = t.onAbort) == null ? void 0 : _a3.call(t, s), s = `Aborted(${s})`, C(s), R = true;
      var a = new WebAssembly.RuntimeError(s);
      throw ue == null ? void 0 : ue(a), a;
    }
    function W(s, a) {
      return (...u) => {
        x(Ce, `native function \`${s}\` called before runtime initialization`);
        var p = Jr[s];
        return x(p, `exported native function \`${s}\` not found`), x(u.length <= a, `native function \`${s}\` called with ${u.length} args but expects ${a}`), p(...u);
      };
    }
    var fe;
    function Se() {
      return t.locateFile ? w("micropolisengine.wasm") : new URL("" + new URL("../assets/micropolisengine.B441rtZA.wasm", import.meta.url).href, import.meta.url).href;
    }
    function H(s) {
      if (s == fe && E) return new Uint8Array(E);
      if (S) return S(s);
      throw "both async and sync fetching of the wasm failed";
    }
    async function we(s) {
      if (!E) try {
        var a = await _(s);
        return new Uint8Array(a);
      } catch {
      }
      return H(s);
    }
    async function Ie(s, a) {
      try {
        var u = await we(s), p = await WebAssembly.instantiate(u, a);
        return p;
      } catch (v) {
        C(`failed to asynchronously prepare wasm: ${v}`), M(s) && C(`warning: Loading from a file URI (${s}) is not supported in most browsers. See https://emscripten.org/docs/getting_started/FAQ.html#how-do-i-run-a-local-webserver-for-testing-why-does-my-program-stall-in-downloading-or-preparing`), J(v);
      }
    }
    async function ye(s, a, u) {
      if (!s && !o) try {
        var p = fetch(a, {
          credentials: "same-origin"
        }), v = await WebAssembly.instantiateStreaming(p, u);
        return v;
      } catch (k) {
        C(`wasm streaming compile failed: ${k}`), C("falling back to ArrayBuffer instantiation");
      }
      return Ie(a, u);
    }
    function Ye() {
      var s = {
        env: ec,
        wasi_snapshot_preview1: ec
      };
      return s;
    }
    async function qe() {
      function s(A, N) {
        return Jr = A.exports, Eh(Jr), be(), Jr;
      }
      var a = t;
      function u(A) {
        return x(t === a, "the Module object should not be replaced during async compilation - perhaps the order of HTML elements is wrong?"), a = null, s(A.instance);
      }
      var p = Ye();
      if (t.instantiateWasm) return new Promise((A, N) => {
        try {
          t.instantiateWasm(p, (B, ee) => {
            A(s(B, ee));
          });
        } catch (B) {
          C(`Module.instantiateWasm callback failed with error: ${B}`), N(B);
        }
      });
      fe ?? (fe = Se());
      var v = await ye(E, fe, p), k = u(v);
      return k;
    }
    class Ke {
      constructor(a) {
        __publicField(this, "name", "ExitStatus");
        this.message = `Program terminated with exit(${a})`, this.status = a;
      }
    }
    var mt, je, Ge, rt, Vt, Z, he, K, tt, nt, at = (s) => {
      for (; s.length > 0; ) s.shift()(t);
    }, ft = [], Et = (s) => ft.push(s), V = [], ve = (s) => V.push(s), Le = true;
    function Ue(s) {
      return x(typeof s == "number", `ptrToString expects a number, got ${typeof s}`), s >>>= 0, "0x" + s.toString(16).padStart(8, "0");
    }
    var Je = (s) => {
      Je.shown || (Je.shown = {}), Je.shown[s] || (Je.shown[s] = 1, o && (s = "warning: " + s), C(s));
    }, ut = globalThis.TextDecoder && new TextDecoder(), it = (s, a, u, p) => {
      var v = a + u;
      if (p) return v;
      for (; s[a] && !(a >= v); ) ++a;
      return a;
    }, At = (s, a = 0, u, p) => {
      var v = it(s, a, u, p);
      if (v - a > 16 && s.buffer && ut) return ut.decode(s.subarray(a, v));
      for (var k = ""; a < v; ) {
        var A = s[a++];
        if (!(A & 128)) {
          k += String.fromCharCode(A);
          continue;
        }
        var N = s[a++] & 63;
        if ((A & 224) == 192) {
          k += String.fromCharCode((A & 31) << 6 | N);
          continue;
        }
        var B = s[a++] & 63;
        if ((A & 240) == 224 ? A = (A & 15) << 12 | N << 6 | B : ((A & 248) != 240 && Je(`Invalid UTF-8 leading byte ${Ue(A)} encountered when deserializing a UTF-8 string in wasm memory to a JS string!`), A = (A & 7) << 18 | N << 12 | B << 6 | s[a++] & 63), A < 65536) k += String.fromCharCode(A);
        else {
          var ee = A - 65536;
          k += String.fromCharCode(55296 | ee >> 10, 56320 | ee & 1023);
        }
      }
      return k;
    }, Wt = (s, a, u) => (x(typeof s == "number", `UTF8ToString expects a number (got ${typeof s})`), s ? At(nt, s, a, u) : ""), Xe = (s, a, u, p) => J(`Assertion failed: ${Wt(s)}, at: ` + [
      a ? Wt(a) : "unknown filename",
      u,
      p ? Wt(p) : "unknown function"
    ]);
    class st {
      constructor(a) {
        this.excPtr = a, this.ptr = a - 24;
      }
      set_type(a) {
        K[this.ptr + 4 >> 2] = a;
      }
      get_type() {
        return K[this.ptr + 4 >> 2];
      }
      set_destructor(a) {
        K[this.ptr + 8 >> 2] = a;
      }
      get_destructor() {
        return K[this.ptr + 8 >> 2];
      }
      set_caught(a) {
        a = a ? 1 : 0, rt[this.ptr + 12] = a;
      }
      get_caught() {
        return rt[this.ptr + 12] != 0;
      }
      set_rethrown(a) {
        a = a ? 1 : 0, rt[this.ptr + 13] = a;
      }
      get_rethrown() {
        return rt[this.ptr + 13] != 0;
      }
      init(a, u) {
        this.set_adjusted_ptr(0), this.set_type(a), this.set_destructor(u);
      }
      set_adjusted_ptr(a) {
        K[this.ptr + 16 >> 2] = a;
      }
      get_adjusted_ptr() {
        return K[this.ptr + 16 >> 2];
      }
    }
    var mn = (s, a, u) => {
      var p = new st(s);
      p.init(a, u), x(false, "Exception thrown, but exception catching is not enabled. Compile with -sNO_DISABLE_EXCEPTION_CATCHING or -sEXCEPTION_CATCHING_ALLOWED=[..] to catch.");
    }, an = () => {
      x(qt.varargs != null);
      var s = je[+qt.varargs >> 2];
      return qt.varargs += 4, s;
    }, yn = an, ze = {
      isAbs: (s) => s.charAt(0) === "/",
      splitPath: (s) => {
        var a = /^(\/?|)([\s\S]*?)((?:\.{1,2}|[^\/]+?|)(\.[^.\/]*|))(?:[\/]*)$/;
        return a.exec(s).slice(1);
      },
      normalizeArray: (s, a) => {
        for (var u = 0, p = s.length - 1; p >= 0; p--) {
          var v = s[p];
          v === "." ? s.splice(p, 1) : v === ".." ? (s.splice(p, 1), u++) : u && (s.splice(p, 1), u--);
        }
        if (a) for (; u; u--) s.unshift("..");
        return s;
      },
      normalize: (s) => {
        var a = ze.isAbs(s), u = s.slice(-1) === "/";
        return s = ze.normalizeArray(s.split("/").filter((p) => !!p), !a).join("/"), !s && !a && (s = "."), s && u && (s += "/"), (a ? "/" : "") + s;
      },
      dirname: (s) => {
        var a = ze.splitPath(s), u = a[0], p = a[1];
        return !u && !p ? "." : (p && (p = p.slice(0, -1)), u + p);
      },
      basename: (s) => s && s.match(/([^\/]+|\/)\/*$/)[1],
      join: (...s) => ze.normalize(s.join("/")),
      join2: (s, a) => ze.normalize(s + "/" + a)
    }, wn = () => {
      if (o) {
        var s = d("node:crypto");
        return (a) => s.randomFillSync(a);
      }
      return (a) => (crypto.getRandomValues(a), 0);
    }, Qt = (s) => (Qt = wn())(s), dn = {
      resolve: (...s) => {
        for (var a = "", u = false, p = s.length - 1; p >= -1 && !u; p--) {
          var v = p >= 0 ? s[p] : m.cwd();
          if (typeof v != "string") throw new TypeError("Arguments to path.resolve must be strings");
          if (!v) return "";
          a = v + "/" + a, u = ze.isAbs(v);
        }
        return a = ze.normalizeArray(a.split("/").filter((k) => !!k), !u).join("/"), (u ? "/" : "") + a || ".";
      },
      relative: (s, a) => {
        s = dn.resolve(s).slice(1), a = dn.resolve(a).slice(1);
        function u(ee) {
          for (var pe = 0; pe < ee.length && ee[pe] === ""; pe++) ;
          for (var Ee = ee.length - 1; Ee >= 0 && ee[Ee] === ""; Ee--) ;
          return pe > Ee ? [] : ee.slice(pe, Ee - pe + 1);
        }
        for (var p = u(s.split("/")), v = u(a.split("/")), k = Math.min(p.length, v.length), A = k, N = 0; N < k; N++) if (p[N] !== v[N]) {
          A = N;
          break;
        }
        for (var B = [], N = A; N < p.length; N++) B.push("..");
        return B = B.concat(v.slice(A)), B.join("/");
      }
    }, kn = [], gn = (s) => {
      for (var a = 0, u = 0; u < s.length; ++u) {
        var p = s.charCodeAt(u);
        p <= 127 ? a++ : p <= 2047 ? a += 2 : p >= 55296 && p <= 57343 ? (a += 4, ++u) : a += 3;
      }
      return a;
    }, On = (s, a, u, p) => {
      if (x(typeof s == "string", `stringToUTF8Array expects a string (got ${typeof s})`), !(p > 0)) return 0;
      for (var v = u, k = u + p - 1, A = 0; A < s.length; ++A) {
        var N = s.codePointAt(A);
        if (N <= 127) {
          if (u >= k) break;
          a[u++] = N;
        } else if (N <= 2047) {
          if (u + 1 >= k) break;
          a[u++] = 192 | N >> 6, a[u++] = 128 | N & 63;
        } else if (N <= 65535) {
          if (u + 2 >= k) break;
          a[u++] = 224 | N >> 12, a[u++] = 128 | N >> 6 & 63, a[u++] = 128 | N & 63;
        } else {
          if (u + 3 >= k) break;
          N > 1114111 && Je(`Invalid Unicode code point ${Ue(N)} encountered when serializing a JS string to a UTF-8 string in wasm memory! (Valid unicode code points should be in range 0-0x10FFFF).`), a[u++] = 240 | N >> 18, a[u++] = 128 | N >> 12 & 63, a[u++] = 128 | N >> 6 & 63, a[u++] = 128 | N & 63, A++;
        }
      }
      return a[u] = 0, u - v;
    }, xn = (s, a, u) => {
      var p = gn(s) + 1, v = new Array(p), k = On(s, v, 0, v.length);
      return v.length = k, v;
    }, Ar = () => {
      var _a3;
      if (!kn.length) {
        var s = null;
        if (o) {
          var a = 256, u = Buffer.alloc(a), p = 0, v = process.stdin.fd;
          try {
            p = g.readSync(v, u, 0, a);
          } catch (k) {
            if (k.toString().includes("EOF")) p = 0;
            else throw k;
          }
          p > 0 && (s = u.slice(0, p).toString("utf-8"));
        } else ((_a3 = globalThis.window) == null ? void 0 : _a3.prompt) && (s = window.prompt("Input: "), s !== null && (s += `
`));
        if (!s) return null;
        kn = xn(s);
      }
      return kn.shift();
    }, fn = {
      ttys: [],
      init() {
      },
      shutdown() {
      },
      register(s, a) {
        fn.ttys[s] = {
          input: [],
          output: [],
          ops: a
        }, m.registerDevice(s, fn.stream_ops);
      },
      stream_ops: {
        open(s) {
          var a = fn.ttys[s.node.rdev];
          if (!a) throw new m.ErrnoError(43);
          s.tty = a, s.seekable = false;
        },
        close(s) {
          s.tty.ops.fsync(s.tty);
        },
        fsync(s) {
          s.tty.ops.fsync(s.tty);
        },
        read(s, a, u, p, v) {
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
            k++, a[u + A] = N;
          }
          return k && (s.node.atime = Date.now()), k;
        },
        write(s, a, u, p, v) {
          if (!s.tty || !s.tty.ops.put_char) throw new m.ErrnoError(60);
          try {
            for (var k = 0; k < p; k++) s.tty.ops.put_char(s.tty, a[u + k]);
          } catch {
            throw new m.ErrnoError(29);
          }
          return p && (s.node.mtime = s.node.ctime = Date.now()), k;
        }
      },
      default_tty_ops: {
        get_char(s) {
          return Ar();
        },
        put_char(s, a) {
          a === null || a === 10 ? (T(At(s.output)), s.output = []) : a != 0 && s.output.push(a);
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
        ioctl_tcsets(s, a, u) {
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
        put_char(s, a) {
          a === null || a === 10 ? (C(At(s.output)), s.output = []) : a != 0 && s.output.push(a);
        },
        fsync(s) {
          var _a3;
          ((_a3 = s.output) == null ? void 0 : _a3.length) > 0 && (C(At(s.output)), s.output = []);
        }
      }
    }, gt = (s) => {
      J("internal error: mmapAlloc called but `emscripten_builtin_memalign` native symbol not exported");
    }, ke = {
      ops_table: null,
      mount(s) {
        return ke.createNode(null, "/", 16895, 0);
      },
      createNode(s, a, u, p) {
        if (m.isBlkdev(u) || m.isFIFO(u)) throw new m.ErrnoError(63);
        ke.ops_table || (ke.ops_table = {
          dir: {
            node: {
              getattr: ke.node_ops.getattr,
              setattr: ke.node_ops.setattr,
              lookup: ke.node_ops.lookup,
              mknod: ke.node_ops.mknod,
              rename: ke.node_ops.rename,
              unlink: ke.node_ops.unlink,
              rmdir: ke.node_ops.rmdir,
              readdir: ke.node_ops.readdir,
              symlink: ke.node_ops.symlink
            },
            stream: {
              llseek: ke.stream_ops.llseek
            }
          },
          file: {
            node: {
              getattr: ke.node_ops.getattr,
              setattr: ke.node_ops.setattr
            },
            stream: {
              llseek: ke.stream_ops.llseek,
              read: ke.stream_ops.read,
              write: ke.stream_ops.write,
              mmap: ke.stream_ops.mmap,
              msync: ke.stream_ops.msync
            }
          },
          link: {
            node: {
              getattr: ke.node_ops.getattr,
              setattr: ke.node_ops.setattr,
              readlink: ke.node_ops.readlink
            },
            stream: {}
          },
          chrdev: {
            node: {
              getattr: ke.node_ops.getattr,
              setattr: ke.node_ops.setattr
            },
            stream: m.chrdev_stream_ops
          }
        });
        var v = m.createNode(s, a, u, p);
        return m.isDir(v.mode) ? (v.node_ops = ke.ops_table.dir.node, v.stream_ops = ke.ops_table.dir.stream, v.contents = {}) : m.isFile(v.mode) ? (v.node_ops = ke.ops_table.file.node, v.stream_ops = ke.ops_table.file.stream, v.usedBytes = 0, v.contents = ke.emptyFileContents ?? (ke.emptyFileContents = new Uint8Array(0))) : m.isLink(v.mode) ? (v.node_ops = ke.ops_table.link.node, v.stream_ops = ke.ops_table.link.stream) : m.isChrdev(v.mode) && (v.node_ops = ke.ops_table.chrdev.node, v.stream_ops = ke.ops_table.chrdev.stream), v.atime = v.mtime = v.ctime = Date.now(), s && (s.contents[a] = v, s.atime = s.mtime = s.ctime = v.atime), v;
      },
      getFileDataAsTypedArray(s) {
        return x(m.isFile(s.mode), "getFileDataAsTypedArray called on non-file"), s.contents.subarray(0, s.usedBytes);
      },
      expandFileStorage(s, a) {
        var u = s.contents.length;
        if (!(u >= a)) {
          var p = 1024 * 1024;
          a = Math.max(a, u * (u < p ? 2 : 1.125) >>> 0), u && (a = Math.max(a, 256));
          var v = ke.getFileDataAsTypedArray(s);
          s.contents = new Uint8Array(a), s.contents.set(v);
        }
      },
      resizeFileStorage(s, a) {
        if (s.usedBytes != a) {
          var u = s.contents;
          s.contents = new Uint8Array(a), s.contents.set(u.subarray(0, Math.min(a, s.usedBytes))), s.usedBytes = a;
        }
      },
      node_ops: {
        getattr(s) {
          var a = {};
          return a.dev = m.isChrdev(s.mode) ? s.id : 1, a.ino = s.id, a.mode = s.mode, a.nlink = 1, a.uid = 0, a.gid = 0, a.rdev = s.rdev, m.isDir(s.mode) ? a.size = 4096 : m.isFile(s.mode) ? a.size = s.usedBytes : m.isLink(s.mode) ? a.size = s.link.length : a.size = 0, a.atime = new Date(s.atime), a.mtime = new Date(s.mtime), a.ctime = new Date(s.ctime), a.blksize = 4096, a.blocks = Math.ceil(a.size / a.blksize), a;
        },
        setattr(s, a) {
          for (const u of [
            "mode",
            "atime",
            "mtime",
            "ctime"
          ]) a[u] != null && (s[u] = a[u]);
          a.size !== void 0 && ke.resizeFileStorage(s, a.size);
        },
        lookup(s, a) {
          throw new m.ErrnoError(44);
        },
        mknod(s, a, u, p) {
          return ke.createNode(s, a, u, p);
        },
        rename(s, a, u) {
          var p;
          try {
            p = m.lookupNode(a, u);
          } catch {
          }
          if (p) {
            if (m.isDir(s.mode)) for (var v in p.contents) throw new m.ErrnoError(55);
            m.hashRemoveNode(p);
          }
          delete s.parent.contents[s.name], a.contents[u] = s, s.name = u, a.ctime = a.mtime = s.parent.ctime = s.parent.mtime = Date.now();
        },
        unlink(s, a) {
          delete s.contents[a], s.ctime = s.mtime = Date.now();
        },
        rmdir(s, a) {
          var u = m.lookupNode(s, a);
          for (var p in u.contents) throw new m.ErrnoError(55);
          delete s.contents[a], s.ctime = s.mtime = Date.now();
        },
        readdir(s) {
          return [
            ".",
            "..",
            ...Object.keys(s.contents)
          ];
        },
        symlink(s, a, u) {
          var p = ke.createNode(s, a, 41471, 0);
          return p.link = u, p;
        },
        readlink(s) {
          if (!m.isLink(s.mode)) throw new m.ErrnoError(28);
          return s.link;
        }
      },
      stream_ops: {
        read(s, a, u, p, v) {
          var k = s.node.contents;
          if (v >= s.node.usedBytes) return 0;
          var A = Math.min(s.node.usedBytes - v, p);
          return x(A >= 0), a.set(k.subarray(v, v + A), u), A;
        },
        write(s, a, u, p, v, k) {
          if (x(a.subarray, "FS.write expects a TypedArray"), a.buffer === rt.buffer && (k = false), !p) return 0;
          var A = s.node;
          return A.mtime = A.ctime = Date.now(), k ? (x(v === 0, "canOwn must imply no weird position inside the file"), A.contents = a.subarray(u, u + p), A.usedBytes = p) : A.usedBytes === 0 && v === 0 ? (A.contents = a.slice(u, u + p), A.usedBytes = p) : (ke.expandFileStorage(A, v + p), A.contents.set(a.subarray(u, u + p), v), A.usedBytes = Math.max(A.usedBytes, v + p)), p;
        },
        llseek(s, a, u) {
          var p = a;
          if (u === 1 ? p += s.position : u === 2 && m.isFile(s.node.mode) && (p += s.node.usedBytes), p < 0) throw new m.ErrnoError(28);
          return p;
        },
        mmap(s, a, u, p, v) {
          if (!m.isFile(s.node.mode)) throw new m.ErrnoError(43);
          var k, A, N = s.node.contents;
          if (!(v & 2) && N.buffer === rt.buffer) A = false, k = N.byteOffset;
          else {
            if (A = true, k = gt(), !k) throw new m.ErrnoError(48);
            N && ((u > 0 || u + a < N.length) && (N.subarray ? N = N.subarray(u, u + a) : N = Array.prototype.slice.call(N, u, u + a)), rt.set(N, k));
          }
          return {
            ptr: k,
            allocated: A
          };
        },
        msync(s, a, u, p, v) {
          return ke.stream_ops.write(s, a, 0, p, u, false), 0;
        }
      }
    }, zt = (s) => {
      if (typeof s != "string") return s;
      var a = {
        r: 0,
        "r+": 2,
        w: 577,
        "w+": 578,
        a: 1089,
        "a+": 1090
      }, u = a[s];
      if (typeof u > "u") throw new Error(`Unknown file open mode: ${s}`);
      return u;
    }, nn = (s) => (typeof s == "string" && (s = xn(s)), s.subarray || (s = new Uint8Array(s)), s), en = (s, a) => {
      var u = 0;
      return s && (u |= 365), a && (u |= 146), u;
    }, Pi = (s) => Wt(Zl(s)), U = {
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
      var a = await _(s);
      return x(a, `Loading data file "${s}" failed (no arrayBuffer).`), new Uint8Array(a);
    }, Te = (...s) => m.createDataFile(...s), He = (s) => {
      for (var a = s; ; ) {
        if (!vt[s]) return s;
        s = a + Math.random();
      }
    }, $e = 0, Re = null, vt = {}, lt = null, rn = (s) => {
      var _a3;
      if ($e--, (_a3 = t.monitorRunDependencies) == null ? void 0 : _a3.call(t, $e), x(s, "removeRunDependency requires an ID"), x(vt[s]), delete vt[s], $e == 0 && (lt !== null && (clearInterval(lt), lt = null), Re)) {
        var a = Re;
        Re = null, a();
      }
    }, sn = (s) => {
      var _a3, _b3;
      $e++, (_a3 = t.monitorRunDependencies) == null ? void 0 : _a3.call(t, $e), x(s, "addRunDependency requires an ID"), x(!vt[s]), vt[s] = 1, lt === null && globalThis.setInterval && (lt = setInterval(() => {
        if (R) {
          clearInterval(lt), lt = null;
          return;
        }
        var a = false;
        for (var u in vt) a || (a = true, C("still waiting on run dependencies:")), C(`dependency: ${u}`);
        a && C("(end of list)");
      }, 1e4), (_b3 = lt.unref) == null ? void 0 : _b3.call(lt));
    }, Rn = [], Fn = async (s, a) => {
      typeof Browser < "u" && Browser.init();
      for (var u of Rn) if (u.canHandle(a)) return x(u.handle.constructor.name === "AsyncFunction", "Filesystem plugin handlers must be async functions (See #24914)"), u.handle(s, a);
      return s;
    }, jt = async (s, a, u, p, v, k, A, N) => {
      var B = a ? dn.resolve(ze.join2(s, a)) : s, ee = He(`cp ${B}`);
      sn(ee);
      try {
        var pe = u;
        typeof u == "string" && (pe = await Q(u)), pe = await Fn(pe, B), N == null ? void 0 : N(), k || Te(s, a, pe, p, v, A);
      } finally {
        rn(ee);
      }
    }, ln = (s, a, u, p, v, k, A, N, B, ee) => {
      jt(s, a, u, p, v, N, B, ee).then(k).catch(A);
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
          super(Ce ? Pi(s) : "");
          __publicField(this, "name", "ErrnoError");
          this.errno = s;
          for (var a in U) if (U[a] === s) {
            this.code = a;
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
        constructor(s, a, u, p) {
          __publicField(this, "node_ops", {});
          __publicField(this, "stream_ops", {});
          __publicField(this, "readMode", 365);
          __publicField(this, "writeMode", 146);
          __publicField(this, "mounted", null);
          s || (s = this), this.parent = s, this.mount = s.mount, this.id = m.nextInode++, this.name = a, this.mode = u, this.rdev = p, this.atime = this.mtime = this.ctime = Date.now();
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
      lookupPath(s, a = {}) {
        if (!s) throw new m.ErrnoError(44);
        a.follow_mount ?? (a.follow_mount = true), ze.isAbs(s) || (s = m.cwd() + "/" + s);
        e: for (var u = 0; u < 40; u++) {
          for (var p = s.split("/").filter((ee) => !!ee), v = m.root, k = "/", A = 0; A < p.length; A++) {
            var N = A === p.length - 1;
            if (N && a.parent) break;
            if (p[A] !== ".") {
              if (p[A] === "..") {
                if (k = ze.dirname(k), m.isRoot(v)) {
                  s = k + "/" + p.slice(A + 1).join("/"), u--;
                  continue e;
                } else v = v.parent;
                continue;
              }
              k = ze.join2(k, p[A]);
              try {
                v = m.lookupNode(v, p[A]);
              } catch (ee) {
                if ((ee == null ? void 0 : ee.errno) === 44 && N && a.noent_okay) return {
                  path: k
                };
                throw ee;
              }
              if (m.isMountpoint(v) && (!N || a.follow_mount) && (v = v.mounted.root), m.isLink(v.mode) && (!N || a.follow)) {
                if (!v.node_ops.readlink) throw new m.ErrnoError(52);
                var B = v.node_ops.readlink(v);
                ze.isAbs(B) || (B = ze.dirname(k) + "/" + B), s = B + "/" + p.slice(A + 1).join("/");
                continue e;
              }
            }
          }
          return {
            path: k,
            node: v
          };
        }
        throw new m.ErrnoError(32);
      },
      getPath(s) {
        for (var a; ; ) {
          if (m.isRoot(s)) {
            var u = s.mount.mountpoint;
            return a ? u[u.length - 1] !== "/" ? `${u}/${a}` : u + a : u;
          }
          a = a ? `${s.name}/${a}` : s.name, s = s.parent;
        }
      },
      hashName(s, a) {
        for (var u = 0, p = 0; p < a.length; p++) u = (u << 5) - u + a.charCodeAt(p) | 0;
        return (s + u >>> 0) % m.nameTable.length;
      },
      hashAddNode(s) {
        var a = m.hashName(s.parent.id, s.name);
        s.name_next = m.nameTable[a], m.nameTable[a] = s;
      },
      hashRemoveNode(s) {
        var a = m.hashName(s.parent.id, s.name);
        if (m.nameTable[a] === s) m.nameTable[a] = s.name_next;
        else for (var u = m.nameTable[a]; u; ) {
          if (u.name_next === s) {
            u.name_next = s.name_next;
            break;
          }
          u = u.name_next;
        }
      },
      lookupNode(s, a) {
        var u = m.mayLookup(s);
        if (u) throw new m.ErrnoError(u);
        for (var p = m.hashName(s.id, a), v = m.nameTable[p]; v; v = v.name_next) {
          var k = v.name;
          if (v.parent.id === s.id && k === a) return v;
        }
        return m.lookup(s, a);
      },
      createNode(s, a, u, p) {
        x(typeof s == "object");
        var v = new m.FSNode(s, a, u, p);
        return m.hashAddNode(v), v;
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
        var a = [
          "r",
          "w",
          "rw"
        ][s & 3];
        return s & 512 && (a += "w"), a;
      },
      nodePermissions(s, a) {
        return m.ignorePermissions ? 0 : a.includes("r") && !(s.mode & 292) || a.includes("w") && !(s.mode & 146) || a.includes("x") && !(s.mode & 73) ? 2 : 0;
      },
      mayLookup(s) {
        if (!m.isDir(s.mode)) return 54;
        var a = m.nodePermissions(s, "x");
        return a || (s.node_ops.lookup ? 0 : 2);
      },
      mayCreate(s, a) {
        if (!m.isDir(s.mode)) return 54;
        try {
          var u = m.lookupNode(s, a);
          return 20;
        } catch {
        }
        return m.nodePermissions(s, "wx");
      },
      mayDelete(s, a, u) {
        var p;
        try {
          p = m.lookupNode(s, a);
        } catch (k) {
          return k.errno;
        }
        var v = m.nodePermissions(s, "wx");
        if (v) return v;
        if (u) {
          if (!m.isDir(p.mode)) return 54;
          if (m.isRoot(p) || m.getPath(p) === m.cwd()) return 10;
        } else if (m.isDir(p.mode)) return 31;
        return 0;
      },
      mayOpen(s, a) {
        if (!s) return 44;
        if (m.isLink(s.mode)) return 32;
        var u = m.flagsToPermissionString(a);
        return m.isDir(s.mode) && (u !== "r" || a & 576) ? 31 : m.nodePermissions(s, u);
      },
      checkOpExists(s, a) {
        if (!s) throw new m.ErrnoError(a);
        return s;
      },
      MAX_OPEN_FDS: 4096,
      nextfd() {
        for (var s = 0; s <= m.MAX_OPEN_FDS; s++) if (!m.streams[s]) return s;
        throw new m.ErrnoError(33);
      },
      getStreamChecked(s) {
        var a = m.getStream(s);
        if (!a) throw new m.ErrnoError(8);
        return a;
      },
      getStream: (s) => m.streams[s],
      createStream(s, a = -1) {
        return x(a >= -1), s = Object.assign(new m.FSStream(), s), a == -1 && (a = m.nextfd()), s.fd = a, m.streams[a] = s, s;
      },
      closeStream(s) {
        m.streams[s] = null;
      },
      dupStream(s, a = -1) {
        var _a3, _b3;
        var u = m.createStream(s, a);
        return (_b3 = (_a3 = u.stream_ops) == null ? void 0 : _a3.dup) == null ? void 0 : _b3.call(_a3, u), u;
      },
      doSetAttr(s, a, u) {
        var p = s == null ? void 0 : s.stream_ops.setattr, v = p ? s : a;
        p ?? (p = a.node_ops.setattr), m.checkOpExists(p, 63), p(v, u);
      },
      chrdev_stream_ops: {
        open(s) {
          var _a3, _b3;
          var a = m.getDevice(s.node.rdev);
          s.stream_ops = a.stream_ops, (_b3 = (_a3 = s.stream_ops).open) == null ? void 0 : _b3.call(_a3, s);
        },
        llseek() {
          throw new m.ErrnoError(70);
        }
      },
      major: (s) => s >> 8,
      minor: (s) => s & 255,
      makedev: (s, a) => s << 8 | a,
      registerDevice(s, a) {
        m.devices[s] = {
          stream_ops: a
        };
      },
      getDevice: (s) => m.devices[s],
      getMounts(s) {
        for (var a = [], u = [
          s
        ]; u.length; ) {
          var p = u.pop();
          a.push(p), u.push(...p.mounts);
        }
        return a;
      },
      syncfs(s, a) {
        typeof s == "function" && (a = s, s = false), m.syncFSRequests++, m.syncFSRequests > 1 && C(`warning: ${m.syncFSRequests} FS.syncfs operations in flight at once, probably just doing extra work`);
        var u = m.getMounts(m.root.mount), p = 0;
        function v(N) {
          return x(m.syncFSRequests > 0), m.syncFSRequests--, a(N);
        }
        function k(N) {
          if (N) return k.errored ? void 0 : (k.errored = true, v(N));
          ++p >= u.length && v(null);
        }
        for (var A of u) A.type.syncfs ? A.type.syncfs(A, s, k) : k(null);
      },
      mount(s, a, u) {
        if (typeof s == "string") throw s;
        var p = u === "/", v = !u, k;
        if (p && m.root) throw new m.ErrnoError(10);
        if (!p && !v) {
          var A = m.lookupPath(u, {
            follow_mount: false
          });
          if (u = A.path, k = A.node, m.isMountpoint(k)) throw new m.ErrnoError(10);
          if (!m.isDir(k.mode)) throw new m.ErrnoError(54);
        }
        var N = {
          type: s,
          opts: a,
          mountpoint: u,
          mounts: []
        }, B = s.mount(N);
        return B.mount = N, N.root = B, p ? m.root = B : k && (k.mounted = N, k.mount && k.mount.mounts.push(N)), B;
      },
      unmount(s) {
        var a = m.lookupPath(s, {
          follow_mount: false
        });
        if (!m.isMountpoint(a.node)) throw new m.ErrnoError(28);
        var u = a.node, p = u.mounted, v = m.getMounts(p);
        for (var [k, A] of Object.entries(m.nameTable)) for (; A; ) {
          var N = A.name_next;
          v.includes(A.mount) && m.destroyNode(A), A = N;
        }
        u.mounted = null;
        var B = u.mount.mounts.indexOf(p);
        x(B !== -1), u.mount.mounts.splice(B, 1);
      },
      lookup(s, a) {
        return s.node_ops.lookup(s, a);
      },
      mknod(s, a, u) {
        var p = m.lookupPath(s, {
          parent: true
        }), v = p.node, k = ze.basename(s);
        if (!k) throw new m.ErrnoError(28);
        if (k === "." || k === "..") throw new m.ErrnoError(20);
        var A = m.mayCreate(v, k);
        if (A) throw new m.ErrnoError(A);
        if (!v.node_ops.mknod) throw new m.ErrnoError(63);
        return v.node_ops.mknod(v, k, a, u);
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
        var a = {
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
        return s.node_ops.statfs && Object.assign(a, s.node_ops.statfs(s.mount.opts.root)), a;
      },
      create(s, a = 438) {
        return a &= 4095, a |= 32768, m.mknod(s, a, 0);
      },
      mkdir(s, a = 511) {
        return a &= 1023, a |= 16384, m.mknod(s, a, 0);
      },
      mkdirTree(s, a) {
        var u = s.split("/"), p = "";
        for (var v of u) if (v) {
          (p || ze.isAbs(s)) && (p += "/"), p += v;
          try {
            m.mkdir(p, a);
          } catch (k) {
            if (k.errno != 20) throw k;
          }
        }
      },
      mkdev(s, a, u) {
        return typeof u > "u" && (u = a, a = 438), a |= 8192, m.mknod(s, a, u);
      },
      symlink(s, a) {
        if (!dn.resolve(s)) throw new m.ErrnoError(44);
        var u = m.lookupPath(a, {
          parent: true
        }), p = u.node;
        if (!p) throw new m.ErrnoError(44);
        var v = ze.basename(a), k = m.mayCreate(p, v);
        if (k) throw new m.ErrnoError(k);
        if (!p.node_ops.symlink) throw new m.ErrnoError(63);
        return p.node_ops.symlink(p, v, s);
      },
      rename(s, a) {
        var u = ze.dirname(s), p = ze.dirname(a), v = ze.basename(s), k = ze.basename(a), A, N, B;
        if (A = m.lookupPath(s, {
          parent: true
        }), N = A.node, A = m.lookupPath(a, {
          parent: true
        }), B = A.node, !N || !B) throw new m.ErrnoError(44);
        if (N.mount !== B.mount) throw new m.ErrnoError(75);
        var ee = m.lookupNode(N, v), pe = dn.relative(s, p);
        if (pe.charAt(0) !== ".") throw new m.ErrnoError(28);
        if (pe = dn.relative(a, u), pe.charAt(0) !== ".") throw new m.ErrnoError(55);
        var Ee;
        try {
          Ee = m.lookupNode(B, k);
        } catch {
        }
        if (ee !== Ee) {
          var xe = m.isDir(ee.mode), me = m.mayDelete(N, v, xe);
          if (me) throw new m.ErrnoError(me);
          if (me = Ee ? m.mayDelete(B, k, xe) : m.mayCreate(B, k), me) throw new m.ErrnoError(me);
          if (!N.node_ops.rename) throw new m.ErrnoError(63);
          if (m.isMountpoint(ee) || Ee && m.isMountpoint(Ee)) throw new m.ErrnoError(10);
          if (B !== N && (me = m.nodePermissions(N, "w"), me)) throw new m.ErrnoError(me);
          m.hashRemoveNode(ee);
          try {
            N.node_ops.rename(ee, B, k), ee.parent = B;
          } catch (Be) {
            throw Be;
          } finally {
            m.hashAddNode(ee);
          }
        }
      },
      rmdir(s) {
        var a = m.lookupPath(s, {
          parent: true
        }), u = a.node, p = ze.basename(s), v = m.lookupNode(u, p), k = m.mayDelete(u, p, true);
        if (k) throw new m.ErrnoError(k);
        if (!u.node_ops.rmdir) throw new m.ErrnoError(63);
        if (m.isMountpoint(v)) throw new m.ErrnoError(10);
        u.node_ops.rmdir(u, p), m.destroyNode(v);
      },
      readdir(s) {
        var a = m.lookupPath(s, {
          follow: true
        }), u = a.node, p = m.checkOpExists(u.node_ops.readdir, 54);
        return p(u);
      },
      unlink(s) {
        var a = m.lookupPath(s, {
          parent: true
        }), u = a.node;
        if (!u) throw new m.ErrnoError(44);
        var p = ze.basename(s), v = m.lookupNode(u, p), k = m.mayDelete(u, p, false);
        if (k) throw new m.ErrnoError(k);
        if (!u.node_ops.unlink) throw new m.ErrnoError(63);
        if (m.isMountpoint(v)) throw new m.ErrnoError(10);
        u.node_ops.unlink(u, p), m.destroyNode(v);
      },
      readlink(s) {
        var a = m.lookupPath(s), u = a.node;
        if (!u) throw new m.ErrnoError(44);
        if (!u.node_ops.readlink) throw new m.ErrnoError(28);
        return u.node_ops.readlink(u);
      },
      stat(s, a) {
        var u = m.lookupPath(s, {
          follow: !a
        }), p = u.node, v = m.checkOpExists(p.node_ops.getattr, 63);
        return v(p);
      },
      fstat(s) {
        var a = m.getStreamChecked(s), u = a.node, p = a.stream_ops.getattr, v = p ? a : u;
        return p ?? (p = u.node_ops.getattr), m.checkOpExists(p, 63), p(v);
      },
      lstat(s) {
        return m.stat(s, true);
      },
      doChmod(s, a, u, p) {
        m.doSetAttr(s, a, {
          mode: u & 4095 | a.mode & -4096,
          ctime: Date.now(),
          dontFollow: p
        });
      },
      chmod(s, a, u) {
        var p;
        if (typeof s == "string") {
          var v = m.lookupPath(s, {
            follow: !u
          });
          p = v.node;
        } else p = s;
        m.doChmod(null, p, a, u);
      },
      lchmod(s, a) {
        m.chmod(s, a, true);
      },
      fchmod(s, a) {
        var u = m.getStreamChecked(s);
        m.doChmod(u, u.node, a, false);
      },
      doChown(s, a, u) {
        m.doSetAttr(s, a, {
          timestamp: Date.now(),
          dontFollow: u
        });
      },
      chown(s, a, u, p) {
        var v;
        if (typeof s == "string") {
          var k = m.lookupPath(s, {
            follow: !p
          });
          v = k.node;
        } else v = s;
        m.doChown(null, v, p);
      },
      lchown(s, a, u) {
        m.chown(s, a, u, true);
      },
      fchown(s, a, u) {
        var p = m.getStreamChecked(s);
        m.doChown(p, p.node, false);
      },
      doTruncate(s, a, u) {
        if (m.isDir(a.mode)) throw new m.ErrnoError(31);
        if (!m.isFile(a.mode)) throw new m.ErrnoError(28);
        var p = m.nodePermissions(a, "w");
        if (p) throw new m.ErrnoError(p);
        m.doSetAttr(s, a, {
          size: u,
          timestamp: Date.now()
        });
      },
      truncate(s, a) {
        if (a < 0) throw new m.ErrnoError(28);
        var u;
        if (typeof s == "string") {
          var p = m.lookupPath(s, {
            follow: true
          });
          u = p.node;
        } else u = s;
        m.doTruncate(null, u, a);
      },
      ftruncate(s, a) {
        var u = m.getStreamChecked(s);
        if (a < 0 || !(u.flags & 2097155)) throw new m.ErrnoError(28);
        m.doTruncate(u, u.node, a);
      },
      utime(s, a, u) {
        var p = m.lookupPath(s, {
          follow: true
        }), v = p.node, k = m.checkOpExists(v.node_ops.setattr, 63);
        k(v, {
          atime: a,
          mtime: u
        });
      },
      open(s, a, u = 438) {
        if (s === "") throw new m.ErrnoError(44);
        a = zt(a), a & 64 ? u = u & 4095 | 32768 : u = 0;
        var p, v;
        if (typeof s == "object") p = s;
        else {
          v = s.endsWith("/");
          var k = m.lookupPath(s, {
            follow: !(a & 131072),
            noent_okay: true
          });
          p = k.node, s = k.path;
        }
        var A = false;
        if (a & 64) if (p) {
          if (a & 128) throw new m.ErrnoError(20);
        } else {
          if (v) throw new m.ErrnoError(31);
          p = m.mknod(s, u | 511, 0), A = true;
        }
        if (!p) throw new m.ErrnoError(44);
        if (m.isChrdev(p.mode) && (a &= -513), a & 65536 && !m.isDir(p.mode)) throw new m.ErrnoError(54);
        if (!A) {
          var N = m.mayOpen(p, a);
          if (N) throw new m.ErrnoError(N);
        }
        a & 512 && !A && m.truncate(p, 0), a &= -131713;
        var B = m.createStream({
          node: p,
          path: m.getPath(p),
          flags: a,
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
        } catch (a) {
          throw a;
        } finally {
          m.closeStream(s.fd);
        }
        s.fd = null;
      },
      isClosed(s) {
        return s.fd === null;
      },
      llseek(s, a, u) {
        if (m.isClosed(s)) throw new m.ErrnoError(8);
        if (!s.seekable || !s.stream_ops.llseek) throw new m.ErrnoError(70);
        if (u != 0 && u != 1 && u != 2) throw new m.ErrnoError(28);
        return s.position = s.stream_ops.llseek(s, a, u), s.ungotten = [], s.position;
      },
      read(s, a, u, p, v) {
        if (x(u >= 0), p < 0 || v < 0) throw new m.ErrnoError(28);
        if (m.isClosed(s)) throw new m.ErrnoError(8);
        if ((s.flags & 2097155) === 1) throw new m.ErrnoError(8);
        if (m.isDir(s.node.mode)) throw new m.ErrnoError(31);
        if (!s.stream_ops.read) throw new m.ErrnoError(28);
        var k = typeof v < "u";
        if (!k) v = s.position;
        else if (!s.seekable) throw new m.ErrnoError(70);
        var A = s.stream_ops.read(s, a, u, p, v);
        return k || (s.position += A), A;
      },
      write(s, a, u, p, v, k) {
        if (x(u >= 0), x(a.subarray, "FS.write expects a TypedArray"), p < 0 || v < 0) throw new m.ErrnoError(28);
        if (m.isClosed(s)) throw new m.ErrnoError(8);
        if (!(s.flags & 2097155)) throw new m.ErrnoError(8);
        if (m.isDir(s.node.mode)) throw new m.ErrnoError(31);
        if (!s.stream_ops.write) throw new m.ErrnoError(28);
        s.seekable && s.flags & 1024 && m.llseek(s, 0, 2);
        var A = typeof v < "u";
        if (!A) v = s.position;
        else if (!s.seekable) throw new m.ErrnoError(70);
        var N = s.stream_ops.write(s, a, u, p, v, k);
        return A || (s.position += N), N;
      },
      mmap(s, a, u, p, v) {
        if (p & 2 && !(v & 2) && (s.flags & 2097155) !== 2) throw new m.ErrnoError(2);
        if ((s.flags & 2097155) === 1) throw new m.ErrnoError(2);
        if (!s.stream_ops.mmap) throw new m.ErrnoError(43);
        if (!a) throw new m.ErrnoError(28);
        return s.stream_ops.mmap(s, a, u, p, v);
      },
      msync(s, a, u, p, v) {
        return x(u >= 0), s.stream_ops.msync ? s.stream_ops.msync(s, a, u, p, v) : 0;
      },
      ioctl(s, a, u) {
        if (!s.stream_ops.ioctl) throw new m.ErrnoError(59);
        return s.stream_ops.ioctl(s, a, u);
      },
      readFile(s, a = {}) {
        a.flags = a.flags || 0, a.encoding = a.encoding || "binary", a.encoding !== "utf8" && a.encoding !== "binary" && J(`Invalid encoding type "${a.encoding}"`);
        var u = m.open(s, a.flags), p = m.stat(s), v = p.size, k = new Uint8Array(v);
        return m.read(u, k, 0, v, 0), a.encoding === "utf8" && (k = At(k)), m.close(u), k;
      },
      writeFile(s, a, u = {}) {
        u.flags = u.flags || 577;
        var p = m.open(s, u.flags, u.mode);
        a = nn(a), m.write(p, a, 0, a.byteLength, void 0, u.canOwn), m.close(p);
      },
      cwd: () => m.currentPath,
      chdir(s) {
        var a = m.lookupPath(s, {
          follow: true
        });
        if (a.node === null) throw new m.ErrnoError(44);
        if (!m.isDir(a.node.mode)) throw new m.ErrnoError(54);
        var u = m.nodePermissions(a.node, "x");
        if (u) throw new m.ErrnoError(u);
        m.currentPath = a.path;
      },
      createDefaultDirectories() {
        m.mkdir("/tmp"), m.mkdir("/home"), m.mkdir("/home/web_user");
      },
      createDefaultDevices() {
        m.mkdir("/dev"), m.registerDevice(m.makedev(1, 3), {
          read: () => 0,
          write: (p, v, k, A, N) => A,
          llseek: () => 0
        }), m.mkdev("/dev/null", m.makedev(1, 3)), fn.register(m.makedev(5, 0), fn.default_tty_ops), fn.register(m.makedev(6, 0), fn.default_tty1_ops), m.mkdev("/dev/tty", m.makedev(5, 0)), m.mkdev("/dev/tty1", m.makedev(6, 0));
        var s = new Uint8Array(1024), a = 0, u = () => (a === 0 && (Qt(s), a = s.byteLength), s[--a]);
        m.createDevice("/dev", "random", u), m.createDevice("/dev", "urandom", u), m.mkdir("/dev/shm"), m.mkdir("/dev/shm/tmp");
      },
      createSpecialDirectories() {
        m.mkdir("/proc");
        var s = m.mkdir("/proc/self");
        m.mkdir("/proc/self/fd"), m.mount({
          mount() {
            var a = m.createNode(s, "fd", 16895, 73);
            return a.stream_ops = {
              llseek: ke.stream_ops.llseek
            }, a.node_ops = {
              lookup(u, p) {
                var v = +p, k = m.getStreamChecked(v), A = {
                  parent: null,
                  mount: {
                    mountpoint: "fake"
                  },
                  node_ops: {
                    readlink: () => k.path
                  },
                  id: v + 1
                };
                return A.parent = A, A;
              },
              readdir() {
                return Array.from(m.streams.entries()).filter(([u, p]) => p).map(([u, p]) => u.toString());
              }
            }, a;
          }
        }, {}, "/proc/self/fd");
      },
      createStandardStreams(s, a, u) {
        s ? m.createDevice("/dev", "stdin", s) : m.symlink("/dev/tty", "/dev/stdin"), a ? m.createDevice("/dev", "stdout", null, a) : m.symlink("/dev/tty", "/dev/stdout"), u ? m.createDevice("/dev", "stderr", null, u) : m.symlink("/dev/tty1", "/dev/stderr");
        var p = m.open("/dev/stdin", 0), v = m.open("/dev/stdout", 1), k = m.open("/dev/stderr", 1);
        x(p.fd === 0, `invalid handle for stdin (${p.fd})`), x(v.fd === 1, `invalid handle for stdout (${v.fd})`), x(k.fd === 2, `invalid handle for stderr (${k.fd})`);
      },
      staticInit() {
        m.nameTable = new Array(4096), m.mount(ke, {}, "/"), m.createDefaultDirectories(), m.createDefaultDevices(), m.createSpecialDirectories(), m.filesystems = {
          MEMFS: ke
        };
      },
      init(s, a, u) {
        x(!m.initialized, "FS.init was previously called. If you want to initialize later with custom parameters, remove any earlier calls (note that one is automatically added to the generated code)"), m.initialized = true, s ?? (s = t.stdin), a ?? (a = t.stdout), u ?? (u = t.stderr), m.createStandardStreams(s, a, u);
      },
      quit() {
        m.initialized = false, Lo(0);
        for (var s of m.streams) s && m.close(s);
      },
      findObject(s, a) {
        var u = m.analyzePath(s, a);
        return u.exists ? u.object : null;
      },
      analyzePath(s, a) {
        try {
          var u = m.lookupPath(s, {
            follow: !a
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
          p.parentExists = true, p.parentPath = u.path, p.parentObject = u.node, p.name = ze.basename(s), u = m.lookupPath(s, {
            follow: !a
          }), p.exists = true, p.path = u.path, p.object = u.node, p.name = u.node.name, p.isRoot = u.path === "/";
        } catch (v) {
          p.error = v.errno;
        }
        return p;
      },
      createPath(s, a, u, p) {
        s = typeof s == "string" ? s : m.getPath(s);
        for (var v = a.split("/").reverse(); v.length; ) {
          var k = v.pop();
          if (k) {
            var A = ze.join2(s, k);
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
      createFile(s, a, u, p, v) {
        var k = ze.join2(typeof s == "string" ? s : m.getPath(s), a), A = en(p, v);
        return m.create(k, A);
      },
      createDataFile(s, a, u, p, v, k) {
        var A = a;
        s && (s = typeof s == "string" ? s : m.getPath(s), A = a ? ze.join2(s, a) : s);
        var N = en(p, v), B = m.create(A, N);
        if (u) {
          u = nn(u), m.chmod(B, N | 146);
          var ee = m.open(B, 577);
          m.write(ee, u, 0, u.length, 0, k), m.close(ee), m.chmod(B, N);
        }
      },
      createDevice(s, a, u, p) {
        var _a3;
        var v = ze.join2(typeof s == "string" ? s : m.getPath(s), a), k = en(!!u, !!p);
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
          read(N, B, ee, pe, Ee) {
            for (var xe = 0, me = 0; me < pe; me++) {
              var Be;
              try {
                Be = u();
              } catch {
                throw new m.ErrnoError(29);
              }
              if (Be === void 0 && xe === 0) throw new m.ErrnoError(6);
              if (Be == null) break;
              xe++, B[ee + me] = Be;
            }
            return xe && (N.node.atime = Date.now()), xe;
          },
          write(N, B, ee, pe, Ee) {
            for (var xe = 0; xe < pe; xe++) try {
              p(B[ee + xe]);
            } catch {
              throw new m.ErrnoError(29);
            }
            return pe && (N.node.mtime = N.node.ctime = Date.now()), xe;
          }
        }), m.mkdev(v, k, A);
      },
      forceLoadFile(s) {
        if (s.isDevice || s.isFolder || s.link || s.contents) return true;
        if (globalThis.XMLHttpRequest) J("Lazy loading should have been performed (contents set) in createLazyFile, but it was not. Lazy loading only works in web workers. Use --embed-file or --preload-file in emcc on the main thread.");
        else try {
          s.contents = S(s.url);
        } catch {
          throw new m.ErrnoError(29);
        }
      },
      createLazyFile(s, a, u, p, v) {
        class k {
          constructor() {
            __publicField(this, "lengthKnown", false);
            __publicField(this, "chunks", []);
          }
          get(xe) {
            if (!(xe > this.length - 1 || xe < 0)) {
              var me = xe % this.chunkSize, Be = xe / this.chunkSize | 0;
              return this.getter(Be)[me];
            }
          }
          setDataGetter(xe) {
            this.getter = xe;
          }
          cacheLength() {
            var xe = new XMLHttpRequest();
            xe.open("HEAD", u, false), xe.send(null), xe.status >= 200 && xe.status < 300 || xe.status === 304 || J("Couldn't load " + u + ". Status: " + xe.status);
            var me = Number(xe.getResponseHeader("Content-length")), Be, et = (Be = xe.getResponseHeader("Accept-Ranges")) && Be === "bytes", bt = (Be = xe.getResponseHeader("Content-Encoding")) && Be === "gzip", ht = 1024 * 1024;
            et || (ht = me);
            var Pt = (on, Tn) => {
              on > Tn && J("invalid range (" + on + ", " + Tn + ") or no bytes requested!"), Tn > me - 1 && J("only " + me + " bytes available! programmer error!");
              var Ht = new XMLHttpRequest();
              return Ht.open("GET", u, false), me !== ht && Ht.setRequestHeader("Range", "bytes=" + on + "-" + Tn), Ht.responseType = "arraybuffer", Ht.overrideMimeType && Ht.overrideMimeType("text/plain; charset=x-user-defined"), Ht.send(null), Ht.status >= 200 && Ht.status < 300 || Ht.status === 304 || J("Couldn't load " + u + ". Status: " + Ht.status), Ht.response !== void 0 ? new Uint8Array(Ht.response || []) : xn(Ht.responseText || "");
            }, Bt = this;
            Bt.setDataGetter((on) => {
              var Tn = on * ht, Ht = (on + 1) * ht - 1;
              return Ht = Math.min(Ht, me - 1), typeof Bt.chunks[on] > "u" && (Bt.chunks[on] = Pt(Tn, Ht)), typeof Bt.chunks[on] > "u" && J("doXHR failed!"), Bt.chunks[on];
            }), (bt || !me) && (ht = me = 1, me = this.getter(0).length, ht = me, T("LazyFiles on gzip forces download of the whole file when length is accessed")), this._length = me, this._chunkSize = ht, this.lengthKnown = true;
          }
          get length() {
            return this.lengthKnown || this.cacheLength(), this._length;
          }
          get chunkSize() {
            return this.lengthKnown || this.cacheLength(), this._chunkSize;
          }
        }
        if (globalThis.XMLHttpRequest) {
          i || J("Cannot do synchronous binary XHRs outside webworkers in modern browsers. Use --embed-file or --preload-file in emcc");
          var A = new k(), N = {
            isDevice: false,
            contents: A
          };
        } else var N = {
          isDevice: false,
          url: u
        };
        var B = m.createFile(s, a, N, p, v);
        N.contents ? B.contents = N.contents : N.url && (B.contents = null, B.url = N.url), Object.defineProperties(B, {
          usedBytes: {
            get: function() {
              return this.contents.length;
            }
          }
        });
        var ee = {};
        for (const [Ee, xe] of Object.entries(B.stream_ops)) ee[Ee] = (...me) => (m.forceLoadFile(B), xe(...me));
        function pe(Ee, xe, me, Be, et) {
          var bt = Ee.node.contents;
          if (et >= bt.length) return 0;
          var ht = Math.min(bt.length - et, Be);
          if (x(ht >= 0), bt.slice) for (var Pt = 0; Pt < ht; Pt++) xe[me + Pt] = bt[et + Pt];
          else for (var Pt = 0; Pt < ht; Pt++) xe[me + Pt] = bt.get(et + Pt);
          return ht;
        }
        return ee.read = (Ee, xe, me, Be, et) => (m.forceLoadFile(B), pe(Ee, xe, me, Be, et)), ee.mmap = (Ee, xe, me, Be, et) => {
          m.forceLoadFile(B);
          var bt = gt();
          if (!bt) throw new m.ErrnoError(48);
          return pe(Ee, rt, bt, xe, me), {
            ptr: bt,
            allocated: true
          };
        }, B.stream_ops = ee, B;
      }
    }, qt = {
      calculateAt(s, a, u) {
        if (ze.isAbs(a)) return a;
        var p;
        if (s === -100) p = m.cwd();
        else {
          var v = qt.getStreamFromFD(s);
          p = v.path;
        }
        if (a.length == 0) {
          if (!u) throw new m.ErrnoError(44);
          return p;
        }
        return p + "/" + a;
      },
      writeStat(s, a) {
        K[s >> 2] = a.dev, K[s + 4 >> 2] = a.mode, K[s + 8 >> 2] = a.nlink, K[s + 12 >> 2] = a.uid, K[s + 16 >> 2] = a.gid, K[s + 20 >> 2] = a.rdev, Ge[s + 24 >> 3] = BigInt(a.size), je[s + 32 >> 2] = 4096, je[s + 36 >> 2] = a.blocks;
        var u = a.atime.getTime(), p = a.mtime.getTime(), v = a.ctime.getTime();
        return Ge[s + 40 >> 3] = BigInt(Math.floor(u / 1e3)), K[s + 48 >> 2] = u % 1e3 * 1e3 * 1e3, Ge[s + 56 >> 3] = BigInt(Math.floor(p / 1e3)), K[s + 64 >> 2] = p % 1e3 * 1e3 * 1e3, Ge[s + 72 >> 3] = BigInt(Math.floor(v / 1e3)), K[s + 80 >> 2] = v % 1e3 * 1e3 * 1e3, Ge[s + 88 >> 3] = BigInt(a.ino), 0;
      },
      writeStatFs(s, a) {
        K[s + 4 >> 2] = a.bsize, K[s + 60 >> 2] = a.bsize, Ge[s + 8 >> 3] = BigInt(a.blocks), Ge[s + 16 >> 3] = BigInt(a.bfree), Ge[s + 24 >> 3] = BigInt(a.bavail), Ge[s + 32 >> 3] = BigInt(a.files), Ge[s + 40 >> 3] = BigInt(a.ffree), K[s + 48 >> 2] = a.fsid, K[s + 64 >> 2] = a.flags, K[s + 56 >> 2] = a.namelen;
      },
      doMsync(s, a, u, p, v) {
        if (!m.isFile(a.node.mode)) throw new m.ErrnoError(43);
        if (p & 2) return 0;
        var k = nt.slice(s, s + u);
        m.msync(a, k, v, u, p);
      },
      getStreamFromFD(s) {
        var a = m.getStreamChecked(s);
        return a;
      },
      varargs: void 0,
      getStr(s) {
        var a = Wt(s);
        return a;
      }
    };
    function Pr(s, a, u) {
      qt.varargs = u;
      try {
        var p = qt.getStreamFromFD(s);
        switch (a) {
          case 0: {
            var v = an();
            if (v < 0) return -28;
            for (; m.streams[v]; ) v++;
            var k;
            return k = m.dupStream(p, v), k.fd;
          }
          case 1:
          case 2:
            return 0;
          case 3:
            return p.flags;
          case 4: {
            var v = an();
            return p.flags |= v, 0;
          }
          case 12: {
            var v = yn(), A = 0;
            return mt[v + A >> 1] = 2, 0;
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
    function Yr(s, a, u) {
      qt.varargs = u;
      try {
        var p = qt.getStreamFromFD(s);
        switch (a) {
          case 21509:
            return p.tty ? 0 : -59;
          case 21505: {
            if (!p.tty) return -59;
            if (p.tty.ops.ioctl_tcgets) {
              var v = p.tty.ops.ioctl_tcgets(p), k = yn();
              je[k >> 2] = v.c_iflag || 0, je[k + 4 >> 2] = v.c_oflag || 0, je[k + 8 >> 2] = v.c_cflag || 0, je[k + 12 >> 2] = v.c_lflag || 0;
              for (var A = 0; A < 32; A++) rt[k + A + 17] = v.c_cc[A] || 0;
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
              for (var k = yn(), N = je[k >> 2], B = je[k + 4 >> 2], ee = je[k + 8 >> 2], pe = je[k + 12 >> 2], Ee = [], A = 0; A < 32; A++) Ee.push(rt[k + A + 17]);
              return p.tty.ops.ioctl_tcsets(p.tty, a, {
                c_iflag: N,
                c_oflag: B,
                c_cflag: ee,
                c_lflag: pe,
                c_cc: Ee
              });
            }
            return 0;
          }
          case 21519: {
            if (!p.tty) return -59;
            var k = yn();
            return je[k >> 2] = 0, 0;
          }
          case 21520:
            return p.tty ? -28 : -59;
          case 21537:
          case 21531: {
            var k = yn();
            return m.ioctl(p, a, k);
          }
          case 21523: {
            if (!p.tty) return -59;
            if (p.tty.ops.ioctl_tiocgwinsz) {
              var xe = p.tty.ops.ioctl_tiocgwinsz(p.tty), k = yn();
              mt[k >> 1] = xe[0], mt[k + 2 >> 1] = xe[1];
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
      } catch (me) {
        if (typeof m > "u" || me.name !== "ErrnoError") throw me;
        return -me.errno;
      }
    }
    function bn(s, a, u, p) {
      qt.varargs = p;
      try {
        a = qt.getStr(a), a = qt.calculateAt(s, a);
        var v = p ? an() : 0;
        return m.open(a, u, v).fd;
      } catch (k) {
        if (typeof m > "u" || k.name !== "ErrnoError") throw k;
        return -k.errno;
      }
    }
    var qr = () => J("native code called abort()"), F = (s) => {
      for (var a = ""; ; ) {
        var u = nt[s++];
        if (!u) return a;
        a += String.fromCharCode(u);
      }
    }, ae = {}, Fe = {}, Ze = {}, yt = class extends Error {
      constructor(a) {
        super(a), this.name = "BindingError";
      }
    }, Me = (s) => {
      throw new yt(s);
    };
    function cn(s, a, u = {}) {
      var p = a.name;
      if (s || Me(`type "${p}" must have a positive integer typeid pointer`), Fe.hasOwnProperty(s)) {
        if (u.ignoreDuplicateRegistrations) return;
        Me(`Cannot register type '${p}' twice`);
      }
      if (Fe[s] = a, delete Ze[s], ae.hasOwnProperty(s)) {
        var v = ae[s];
        delete ae[s], v.forEach((k) => k());
      }
    }
    function Qe(s, a, u = {}) {
      return cn(s, a, u);
    }
    var Yt = (s, a, u) => {
      switch (a) {
        case 1:
          return u ? (p) => rt[p] : (p) => nt[p];
        case 2:
          return u ? (p) => mt[p >> 1] : (p) => he[p >> 1];
        case 4:
          return u ? (p) => je[p >> 2] : (p) => K[p >> 2];
        case 8:
          return u ? (p) => Ge[p >> 3] : (p) => tt[p >> 3];
        default:
          throw new TypeError(`invalid integer width (${a}): ${s}`);
      }
    }, wt = (s) => {
      if (s === null) return "null";
      var a = typeof s;
      return a === "object" || a === "array" || a === "function" ? s.toString() : "" + s;
    }, De = (s, a, u, p) => {
      if (a < u || a > p) throw new TypeError(`Passing a number "${wt(a)}" from JS side to C/C++ side to an argument of type "${s}", which is outside the valid range [${u}, ${p}]!`);
    }, Ne = (s, a, u, p, v) => {
      a = F(a);
      const k = p === 0n;
      let A = (N) => N;
      if (k) {
        const N = u * 8;
        A = (B) => BigInt.asUintN(N, B), v = A(v);
      }
      Qe(s, {
        name: a,
        fromWireType: A,
        toWireType: (N, B) => {
          if (typeof B == "number") B = BigInt(B);
          else if (typeof B != "bigint") throw new TypeError(`Cannot convert "${wt(B)}" to ${a}`);
          return De(a, B, p, v), B;
        },
        readValueFromPointer: Yt(a, u, !k),
        destructorFunction: null
      });
    }, Ve = (s, a, u, p) => {
      a = F(a), Qe(s, {
        name: a,
        fromWireType: function(v) {
          return !!v;
        },
        toWireType: function(v, k) {
          return k ? u : p;
        },
        readValueFromPointer: function(v) {
          return this.fromWireType(nt[v]);
        },
        destructorFunction: null
      });
    }, Dt = (s) => ({
      count: s.count,
      deleteScheduled: s.deleteScheduled,
      preservePointerOnDelete: s.preservePointerOnDelete,
      ptr: s.ptr,
      ptrType: s.ptrType,
      smartPtr: s.smartPtr,
      smartPtrType: s.smartPtrType
    }), Ut = (s) => {
      function a(u) {
        return u.$$.ptrType.registeredClass.name;
      }
      Me(a(s) + " instance already deleted");
    }, dr = false, Nn = (s) => {
    }, Zn = (s) => {
      s.smartPtr ? s.smartPtrType.rawDestructor(s.smartPtr) : s.ptrType.registeredClass.rawDestructor(s.ptr);
    }, jr = (s) => {
      s.count.value -= 1;
      var a = s.count.value === 0;
      a && Zn(s);
    }, fr = (s, a, u) => {
      if (a === u) return s;
      if (u.baseClass === void 0) return null;
      var p = fr(s, a, u.baseClass);
      return p === null ? null : u.downcast(p);
    }, Mi = {}, fs = {}, xo = (s, a) => {
      for (a === void 0 && Me("ptr should not be undefined"); s.baseClass; ) a = s.upcast(a), s = s.baseClass;
      return a;
    }, To = (s, a) => (a = xo(s, a), fs[a]), Mr = class extends Error {
      constructor(a) {
        super(a), this.name = "InternalError";
      }
    }, Gr = (s) => {
      throw new Mr(s);
    }, Xr = (s, a) => {
      (!a.ptrType || !a.ptr) && Gr("makeClassHandle requires ptr and ptrType");
      var u = !!a.smartPtrType, p = !!a.smartPtr;
      return u !== p && Gr("Both smartPtrType and smartPtr must be specified"), a.count = {
        value: 1
      }, Ci(Object.create(s, {
        $$: {
          value: a,
          writable: true
        }
      }));
    };
    function Dl(s) {
      var a = this.getPointee(s);
      if (!a) return this.destructor(s), null;
      var u = To(this.registeredClass, a);
      if (u !== void 0) {
        if (u.$$.count.value === 0) return u.$$.ptr = a, u.$$.smartPtr = s, u.clone();
        var p = u.clone();
        return this.destructor(s), p;
      }
      function v() {
        return this.isSmartPointer ? Xr(this.registeredClass.instancePrototype, {
          ptrType: this.pointeeType,
          ptr: a,
          smartPtrType: this,
          smartPtr: s
        }) : Xr(this.registeredClass.instancePrototype, {
          ptrType: this,
          ptr: s
        });
      }
      var k = this.registeredClass.getActualType(a), A = Mi[k];
      if (!A) return v.call(this);
      var N;
      this.isConst ? N = A.constPointerType : N = A.pointerType;
      var B = fr(a, this.registeredClass, N.registeredClass);
      return B === null ? v.call(this) : this.isSmartPointer ? Xr(N.registeredClass.instancePrototype, {
        ptrType: N,
        ptr: B,
        smartPtrType: this,
        smartPtr: s
      }) : Xr(N.registeredClass.instancePrototype, {
        ptrType: N,
        ptr: B
      });
    }
    var Ci = (s) => globalThis.FinalizationRegistry ? (dr = new FinalizationRegistry((a) => {
      console.warn(a.leakWarning), jr(a.$$);
    }), Ci = (a) => {
      var u = a.$$, p = !!u.smartPtr;
      if (p) {
        var v = {
          $$: u
        }, k = u.ptrType.registeredClass, A = new Error(`Embind found a leaked C++ instance ${k.name} <${Ue(u.ptr)}>.
We'll free it automatically in this case, but this functionality is not reliable across various environments.
Make sure to invoke .delete() manually once you're done with the instance instead.
Originally allocated`);
        "captureStackTrace" in Error && Error.captureStackTrace(A, Dl), v.leakWarning = A.stack.replace(/^Error: /, ""), dr.register(a, v, a);
      }
      return a;
    }, Nn = (a) => dr.unregister(a), Ci(s)) : (Ci = (a) => a, s), sf = () => {
      let s = hs.prototype;
      Object.assign(s, {
        isAliasOf(u) {
          if (!(this instanceof hs) || !(u instanceof hs)) return false;
          var p = this.$$.ptrType.registeredClass, v = this.$$.ptr;
          u.$$ = u.$$;
          for (var k = u.$$.ptrType.registeredClass, A = u.$$.ptr; p.baseClass; ) v = p.upcast(v), p = p.baseClass;
          for (; k.baseClass; ) A = k.upcast(A), k = k.baseClass;
          return p === k && v === A;
        },
        clone() {
          if (this.$$.ptr || Ut(this), this.$$.preservePointerOnDelete) return this.$$.count.value += 1, this;
          var u = Ci(Object.create(Object.getPrototypeOf(this), {
            $$: {
              value: Dt(this.$$)
            }
          }));
          return u.$$.count.value += 1, u.$$.deleteScheduled = false, u;
        },
        delete() {
          this.$$.ptr || Ut(this), this.$$.deleteScheduled && !this.$$.preservePointerOnDelete && Me("Object already scheduled for deletion"), Nn(this), jr(this.$$), this.$$.preservePointerOnDelete || (this.$$.smartPtr = void 0, this.$$.ptr = void 0);
        },
        isDeleted() {
          return !this.$$.ptr;
        },
        deleteLater() {
          return this.$$.ptr || Ut(this), this.$$.deleteScheduled && !this.$$.preservePointerOnDelete && Me("Object already scheduled for deletion"), this.$$.deleteScheduled = true, this;
        }
      });
      const a = Symbol.dispose;
      a && (s[a] = s.delete);
    };
    function hs() {
    }
    var ps = (s, a) => Object.defineProperty(a, "name", {
      value: s
    }), Ul = (s, a, u) => {
      if (s[a].overloadTable === void 0) {
        var p = s[a];
        s[a] = function(...v) {
          return s[a].overloadTable.hasOwnProperty(v.length) || Me(`Function '${u}' called with an invalid number of arguments (${v.length}) - expects one of (${s[a].overloadTable})!`), s[a].overloadTable[v.length].apply(this, v);
        }, s[a].overloadTable = [], s[a].overloadTable[p.argCount] = p;
      }
    }, Ri = (s, a, u) => {
      t.hasOwnProperty(s) ? ((u === void 0 || t[s].overloadTable !== void 0 && t[s].overloadTable[u] !== void 0) && Me(`Cannot register public name '${s}' twice`), Ul(t, s, s), t[s].overloadTable.hasOwnProperty(u) && Me(`Cannot register multiple overloads of a function with the same number of arguments (${u})!`), t[s].overloadTable[u] = a) : (t[s] = a, t[s].argCount = u);
    }, of = 48, af = 57, lf = (s) => {
      x(typeof s == "string"), s = s.replace(/[^a-zA-Z0-9_]/g, "$");
      var a = s.charCodeAt(0);
      return a >= of && a <= af ? `_${s}` : s;
    };
    function cf(s, a, u, p, v, k, A, N) {
      this.name = s, this.constructor = a, this.instancePrototype = u, this.rawDestructor = p, this.baseClass = v, this.getActualType = k, this.upcast = A, this.downcast = N, this.pureVirtualFunctions = [];
    }
    var ms = (s, a, u) => {
      for (; a !== u; ) a.upcast || Me(`Expected null or instance of ${u.name}, got an instance of ${a.name}`), s = a.upcast(s), a = a.baseClass;
      return s;
    };
    function uf(s, a) {
      if (a === null) return this.isReference && Me(`null is not a valid ${this.name}`), 0;
      a.$$ || Me(`Cannot pass "${wt(a)}" as a ${this.name}`), a.$$.ptr || Me(`Cannot pass deleted object as a pointer of type ${this.name}`);
      var u = a.$$.ptrType.registeredClass, p = ms(a.$$.ptr, u, this.registeredClass);
      return p;
    }
    function df(s, a) {
      var u;
      if (a === null) return this.isReference && Me(`null is not a valid ${this.name}`), this.isSmartPointer ? (u = this.rawConstructor(), s !== null && s.push(this.rawDestructor, u), u) : 0;
      (!a || !a.$$) && Me(`Cannot pass "${wt(a)}" as a ${this.name}`), a.$$.ptr || Me(`Cannot pass deleted object as a pointer of type ${this.name}`), !this.isConst && a.$$.ptrType.isConst && Me(`Cannot convert argument of type ${a.$$.smartPtrType ? a.$$.smartPtrType.name : a.$$.ptrType.name} to parameter type ${this.name}`);
      var p = a.$$.ptrType.registeredClass;
      if (u = ms(a.$$.ptr, p, this.registeredClass), this.isSmartPointer) switch (a.$$.smartPtr === void 0 && Me("Passing raw pointer to smart pointer is illegal"), this.sharingPolicy) {
        case 0:
          a.$$.smartPtrType === this ? u = a.$$.smartPtr : Me(`Cannot convert argument of type ${a.$$.smartPtrType ? a.$$.smartPtrType.name : a.$$.ptrType.name} to parameter type ${this.name}`);
          break;
        case 1:
          u = a.$$.smartPtr;
          break;
        case 2:
          if (a.$$.smartPtrType === this) u = a.$$.smartPtr;
          else {
            var v = a.clone();
            u = this.rawShare(u, Dn.toHandle(() => v.delete())), s !== null && s.push(this.rawDestructor, u);
          }
          break;
        default:
          Me("Unsupported sharing policy");
      }
      return u;
    }
    function ff(s, a) {
      if (a === null) return this.isReference && Me(`null is not a valid ${this.name}`), 0;
      a.$$ || Me(`Cannot pass "${wt(a)}" as a ${this.name}`), a.$$.ptr || Me(`Cannot pass deleted object as a pointer of type ${this.name}`), a.$$.ptrType.isConst && Me(`Cannot convert argument of type ${a.$$.ptrType.name} to parameter type ${this.name}`);
      var u = a.$$.ptrType.registeredClass, p = ms(a.$$.ptr, u, this.registeredClass);
      return p;
    }
    function gs(s) {
      return this.fromWireType(K[s >> 2]);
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
        fromWireType: Dl
      });
    };
    function vs(s, a, u, p, v, k, A, N, B, ee, pe) {
      this.name = s, this.registeredClass = a, this.isReference = u, this.isConst = p, this.isSmartPointer = v, this.pointeeType = k, this.sharingPolicy = A, this.rawGetPointee = N, this.rawConstructor = B, this.rawShare = ee, this.rawDestructor = pe, !v && a.baseClass === void 0 ? p ? (this.toWireType = uf, this.destructorFunction = null) : (this.toWireType = ff, this.destructorFunction = null) : this.toWireType = df;
    }
    var Bl = (s, a, u) => {
      t.hasOwnProperty(s) || Gr("Replacing nonexistent public symbol"), t[s].overloadTable !== void 0 && u !== void 0 ? t[s].overloadTable[u] = a : (t[s] = a, t[s].argCount = u);
    }, $l = [], pf = (s) => {
      var a = $l[s];
      return a || ($l[s] = a = Fo.get(s)), x(Fo.get(s) == a, "JavaScript-side Wasm function table mirror is out of date!"), a;
    }, tr = (s, a, u = false) => {
      x(!u, "Async bindings are only supported with JSPI."), s = F(s);
      function p() {
        var k = pf(a);
        return k;
      }
      var v = p();
      return typeof v != "function" && Me(`unknown function pointer with signature ${s}: ${a}`), v;
    };
    class mf extends Error {
    }
    var Wl = (s) => {
      var a = Jl(s), u = F(a);
      return hr(a), u;
    }, Kr = (s, a) => {
      var u = [], p = {};
      function v(k) {
        if (!p[k] && !Fe[k]) {
          if (Ze[k]) {
            Ze[k].forEach(v);
            return;
          }
          u.push(k), p[k] = true;
        }
      }
      throw a.forEach(v), new mf(`${s}: ` + u.map(Wl).join([
        ", "
      ]));
    }, nr = (s, a, u) => {
      s.forEach((N) => Ze[N] = a);
      function p(N) {
        var B = u(N);
        B.length !== s.length && Gr("Mismatched type converter count");
        for (var ee = 0; ee < s.length; ++ee) Qe(s[ee], B[ee]);
      }
      var v = new Array(a.length), k = [], A = 0;
      for (let [N, B] of a.entries()) Fe.hasOwnProperty(B) ? v[N] = Fe[B] : (k.push(B), ae.hasOwnProperty(B) || (ae[B] = []), ae[B].push(() => {
        v[N] = Fe[B], ++A, A === k.length && p(v);
      }));
      k.length === 0 && p(v);
    }, gf = (s, a, u, p, v, k, A, N, B, ee, pe, Ee, xe) => {
      pe = F(pe), k = tr(v, k), N && (N = tr(A, N)), ee && (ee = tr(B, ee)), xe = tr(Ee, xe);
      var me = lf(pe);
      Ri(me, function() {
        Kr(`Cannot construct ${pe} due to unbound types`, [
          p
        ]);
      }), nr([
        s,
        a,
        u
      ], p ? [
        p
      ] : [], (Be) => {
        var _a3;
        Be = Be[0];
        var et, bt;
        p ? (et = Be.registeredClass, bt = et.instancePrototype) : bt = hs.prototype;
        var ht = ps(pe, function(...Zr) {
          if (Object.getPrototypeOf(this) !== Pt) throw new yt(`Use 'new' to construct ${pe}`);
          if (Bt.constructor_body === void 0) throw new yt(`${pe} has no accessible constructor`);
          var Ii = Bt.constructor_body[Zr.length];
          if (Ii === void 0) throw new yt(`Tried to invoke ctor of ${pe} with invalid number of parameters (${Zr.length}) - expected (${Object.keys(Bt.constructor_body).toString()}) parameters instead!`);
          return Ii.apply(this, Zr);
        }), Pt = Object.create(bt, {
          constructor: {
            value: ht
          }
        });
        ht.prototype = Pt;
        var Bt = new cf(pe, ht, Pt, xe, et, k, N, ee);
        Bt.baseClass && ((_a3 = Bt.baseClass).__derivedClasses ?? (_a3.__derivedClasses = []), Bt.baseClass.__derivedClasses.push(Bt));
        var on = new vs(pe, Bt, true, false, false), Tn = new vs(pe + "*", Bt, false, false, false), Ht = new vs(pe + " const*", Bt, false, true, false);
        return Mi[s] = {
          pointerType: Tn,
          constPointerType: Ht
        }, Bl(me, ht), [
          on,
          Tn,
          Ht
        ];
      });
    }, Eo = (s, a) => {
      for (var u = [], p = 0; p < s; p++) u.push(K[a + p * 4 >> 2]);
      return u;
    }, Ao = (s) => {
      for (; s.length; ) {
        var a = s.pop(), u = s.pop();
        u(a);
      }
    };
    function zl(s) {
      for (var a = 1; a < s.length; ++a) if (s[a] !== null && s[a].destructorFunction === void 0) return true;
      return false;
    }
    function vf(s, a, u, p, v) {
      if (s < a || s > u) {
        var k = a == u ? a : `${a} to ${u}`;
        v(`function ${p} called with ${s} arguments, expected ${k}`);
      }
    }
    function yf(s, a, u, p) {
      var v = zl(s), k = s.length - 2, A = [], N = [
        "fn"
      ];
      a && N.push("thisWired");
      for (var B = 0; B < k; ++B) A.push(`arg${B}`), N.push(`arg${B}Wired`);
      A = A.join(","), N = N.join(",");
      var ee = `return function (${A}) {
`;
      ee += `checkArgCount(arguments.length, minArgs, maxArgs, humanName, throwBindingError);
`, v && (ee += `var destructors = [];
`);
      var pe = v ? "destructors" : "null", Ee = [
        "humanName",
        "throwBindingError",
        "invoker",
        "fn",
        "runDestructors",
        "fromRetWire",
        "toClassParamWire"
      ];
      a && (ee += `var thisWired = toClassParamWire(${pe}, this);
`);
      for (var B = 0; B < k; ++B) {
        var xe = `toArg${B}Wire`;
        ee += `var arg${B}Wired = ${xe}(${pe}, arg${B});
`, Ee.push(xe);
      }
      if (ee += (u || p ? "var rv = " : "") + `invoker(${N});
`, v) ee += `runDestructors(destructors);
`;
      else for (var B = a ? 1 : 2; B < s.length; ++B) {
        var me = B === 1 ? "thisWired" : "arg" + (B - 2) + "Wired";
        s[B].destructorFunction !== null && (ee += `${me}_dtor(${me});
`, Ee.push(`${me}_dtor`));
      }
      return u && (ee += `var ret = fromRetWire(rv);
return ret;
`), ee += `}
`, Ee.push("checkArgCount", "minArgs", "maxArgs"), ee = `if (arguments.length !== ${Ee.length}){ throw new Error(humanName + "Expected ${Ee.length} closure arguments " + arguments.length + " given."); }
${ee}`, new Function(Ee, ee);
    }
    function wf(s) {
      for (var a = s.length - 2, u = s.length - 1; u >= 2 && s[u].optional; --u) a--;
      return a;
    }
    function Po(s, a, u, p, v, k) {
      var A = a.length;
      A < 2 && Me("argTypes array size mismatch! Must at least get return value and 'this' types!"), x(!k, "Async bindings are only supported with JSPI.");
      for (var N = a[1] !== null && u !== null, B = zl(a), ee = !a[0].isVoid, pe = A - 2, Ee = wf(a), xe = a[0], me = a[1], Be = [
        s,
        Me,
        p,
        v,
        Ao,
        xe.fromWireType.bind(xe),
        me == null ? void 0 : me.toWireType.bind(me)
      ], et = 2; et < A; ++et) {
        var bt = a[et];
        Be.push(bt.toWireType.bind(bt));
      }
      if (!B) for (var et = N ? 1 : 2; et < a.length; ++et) a[et].destructorFunction !== null && Be.push(a[et].destructorFunction);
      Be.push(vf, Ee, pe);
      var Pt = yf(a, N, ee, k)(...Be);
      return ps(s, Pt);
    }
    var bf = (s, a, u, p, v, k) => {
      x(a > 0);
      var A = Eo(a, u);
      v = tr(p, v), nr([], [
        s
      ], (N) => {
        N = N[0];
        var B = `constructor ${N.name}`;
        if (N.registeredClass.constructor_body === void 0 && (N.registeredClass.constructor_body = []), N.registeredClass.constructor_body[a - 1] !== void 0) throw new yt(`Cannot register multiple constructors with identical number of parameters (${a - 1}) for class '${N.name}'! Overload resolution is currently only performed using the parameter count, not actual type info!`);
        return N.registeredClass.constructor_body[a - 1] = () => {
          Kr(`Cannot construct ${N.name} due to unbound types`, A);
        }, nr([], A, (ee) => (ee.splice(1, 0, null), N.registeredClass.constructor_body[a - 1] = Po(B, ee, null, v, k), [])), [];
      });
    }, Hl = (s) => {
      s = s.trim();
      const a = s.indexOf("(");
      return a === -1 ? s : (x(s.endsWith(")"), "Parentheses for argument names should match."), s.slice(0, a));
    }, _f = (s, a, u, p, v, k, A, N, B, ee) => {
      var pe = Eo(u, p);
      a = F(a), a = Hl(a), k = tr(v, k, B), nr([], [
        s
      ], (Ee) => {
        Ee = Ee[0];
        var xe = `${Ee.name}.${a}`;
        a.startsWith("@@") && (a = Symbol[a.substring(2)]), N && Ee.registeredClass.pureVirtualFunctions.push(a);
        function me() {
          Kr(`Cannot call ${xe} due to unbound types`, pe);
        }
        var Be = Ee.registeredClass.instancePrototype, et = Be[a];
        return et === void 0 || et.overloadTable === void 0 && et.className !== Ee.name && et.argCount === u - 2 ? (me.argCount = u - 2, me.className = Ee.name, Be[a] = me) : (Ul(Be, a, xe), Be[a].overloadTable[u - 2] = me), nr([], pe, (bt) => {
          var ht = Po(xe, bt, Ee, k, A, B);
          return Be[a].overloadTable === void 0 ? (ht.argCount = u - 2, Be[a] = ht) : Be[a].overloadTable[u - 2] = ht, [];
        }), [];
      });
    }, Vl = (s, a, u) => (s instanceof Object || Me(`${u} with invalid "this": ${s}`), s instanceof a.registeredClass.constructor || Me(`${u} incompatible with "this" of type ${s.constructor.name}`), s.$$.ptr || Me(`cannot call emscripten binding method ${u} on deleted object`), ms(s.$$.ptr, s.$$.ptrType.registeredClass, a.registeredClass)), Sf = (s, a, u, p, v, k, A, N, B, ee) => {
      a = F(a), v = tr(p, v), nr([], [
        s
      ], (pe) => {
        pe = pe[0];
        var Ee = `${pe.name}.${a}`, xe = {
          get() {
            Kr(`Cannot access ${Ee} due to unbound types`, [
              u,
              A
            ]);
          },
          enumerable: true,
          configurable: true
        };
        return B ? xe.set = () => Kr(`Cannot access ${Ee} due to unbound types`, [
          u,
          A
        ]) : xe.set = (me) => Me(Ee + " is a read-only property"), Object.defineProperty(pe.registeredClass.instancePrototype, a, xe), nr([], B ? [
          u,
          A
        ] : [
          u
        ], (me) => {
          var Be = me[0], et = {
            get() {
              var ht = Vl(this, pe, Ee + " getter");
              return Be.fromWireType(v(k, ht));
            },
            enumerable: true
          };
          if (B) {
            B = tr(N, B);
            var bt = me[1];
            et.set = function(ht) {
              var Pt = Vl(this, pe, Ee + " setter"), Bt = [];
              B(ee, Pt, bt.toWireType(Bt, ht)), Ao(Bt);
            };
          }
          return Object.defineProperty(pe.registeredClass.instancePrototype, a, et), [];
        }), [];
      });
    }, kf = (s, a, u) => {
      s = F(s), nr([], [
        a
      ], (p) => (p = p[0], t[s] = p.fromWireType(u), []));
    }, Yl = [], zn = [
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
      s > 9 && --zn[s + 1] === 0 && (x(zn[s] !== void 0, "Decref for unallocated handle."), zn[s], zn[s] = void 0, Yl.push(s));
    }, Dn = {
      toValue: (s) => (s || Me(`Cannot use deleted val. handle = ${s}`), x(s === 2 || zn[s] !== void 0 && s % 2 === 0, `invalid handle: ${s}`), zn[s]),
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
            const a = Yl.pop() || zn.length;
            return zn[a] = s, zn[a + 1] = 1, a;
          }
        }
      }
    }, xf = {
      name: "emscripten::val",
      fromWireType: (s) => {
        var a = Dn.toValue(s);
        return Mo(s), a;
      },
      toWireType: (s, a) => Dn.toHandle(a),
      readValueFromPointer: gs,
      destructorFunction: null
    }, Tf = (s) => Qe(s, xf), Co = (s, a, u) => {
      switch (a) {
        case 1:
          return u ? function(p) {
            return this.fromWireType(rt[p]);
          } : function(p) {
            return this.fromWireType(nt[p]);
          };
        case 2:
          return u ? function(p) {
            return this.fromWireType(mt[p >> 1]);
          } : function(p) {
            return this.fromWireType(he[p >> 1]);
          };
        case 4:
          return u ? function(p) {
            return this.fromWireType(je[p >> 2]);
          } : function(p) {
            return this.fromWireType(K[p >> 2]);
          };
        default:
          throw new TypeError(`invalid integer width (${a}): ${s}`);
      }
    };
    function Ef(s) {
      return s === 0 ? "object" : s === 1 ? "number" : "string";
    }
    var Af = (s, a, u, p, v) => {
      a = F(a);
      const k = Ef(v);
      switch (k) {
        case "object": {
          let ee = function() {
          };
          ee.values = {}, Qe(s, {
            name: a,
            constructor: ee,
            valueType: k,
            fromWireType: function(pe) {
              return this.constructor.values[pe];
            },
            toWireType: (pe, Ee) => Ee.value,
            readValueFromPointer: Co(a, u, p),
            destructorFunction: null
          }), Ri(a, ee);
          break;
        }
        case "number": {
          var A = {};
          Qe(s, {
            name: a,
            keysMap: A,
            valueType: k,
            fromWireType: (ee) => ee,
            toWireType: (ee, pe) => pe,
            readValueFromPointer: Co(a, u, p),
            destructorFunction: null
          }), Ri(a, A), delete t[a].argCount;
          break;
        }
        case "string": {
          var N = {}, B = {}, A = {};
          Qe(s, {
            name: a,
            valuesMap: N,
            reverseMap: B,
            keysMap: A,
            valueType: k,
            fromWireType: function(pe) {
              return this.reverseMap[pe];
            },
            toWireType: function(pe, Ee) {
              return this.valuesMap[Ee];
            },
            readValueFromPointer: Co(a, u, p),
            destructorFunction: null
          }), Ri(a, A), delete t[a].argCount;
          break;
        }
      }
    }, ql = (s, a) => {
      var u = Fe[s];
      return u === void 0 && Me(`${a} has unknown type ${Wl(s)}`), u;
    }, Pf = (s, a, u) => {
      var p = ql(s, "enum");
      switch (a = F(a), p.valueType) {
        case "object": {
          var v = p.constructor, k = Object.create(p.constructor.prototype, {
            value: {
              value: u
            },
            constructor: {
              value: ps(`${p.name}_${a}`, function() {
              })
            }
          });
          v.values[u] = k, v[a] = k;
          break;
        }
        case "number": {
          p.keysMap[a] = u;
          break;
        }
        case "string": {
          p.valuesMap[a] = u, p.reverseMap[u] = a, p.keysMap[a] = a;
          break;
        }
      }
    }, Mf = (s, a) => {
      switch (a) {
        case 4:
          return function(u) {
            return this.fromWireType(Vt[u >> 2]);
          };
        case 8:
          return function(u) {
            return this.fromWireType(Z[u >> 3]);
          };
        default:
          throw new TypeError(`invalid float width (${a}): ${s}`);
      }
    }, Cf = (s, a, u) => {
      a = F(a), Qe(s, {
        name: a,
        fromWireType: (p) => p,
        toWireType: (p, v) => {
          if (typeof v != "number" && typeof v != "boolean") throw new TypeError(`Cannot convert ${wt(v)} to ${a}`);
          return v;
        },
        readValueFromPointer: Mf(a, u),
        destructorFunction: null
      });
    }, Rf = (s, a, u, p, v, k, A, N) => {
      var B = Eo(a, u);
      s = F(s), s = Hl(s), v = tr(p, v, A), Ri(s, function() {
        Kr(`Cannot call ${s} due to unbound types`, B);
      }, a - 1), nr([], B, (ee) => {
        var pe = [
          ee[0],
          null
        ].concat(ee.slice(1));
        return Bl(s, Po(s, pe, null, v, k, A), a - 1), [];
      });
    }, If = (s, a, u, p, v) => {
      a = F(a);
      const k = p === 0;
      let A = (B) => B;
      if (k) {
        var N = 32 - 8 * u;
        A = (B) => B << N >>> N, v = A(v);
      }
      Qe(s, {
        name: a,
        fromWireType: A,
        toWireType: (B, ee) => {
          if (typeof ee != "number" && typeof ee != "boolean") throw new TypeError(`Cannot convert "${wt(ee)}" to ${a}`);
          return De(a, ee, p, v), ee;
        },
        readValueFromPointer: Yt(a, u, p !== 0),
        destructorFunction: null
      });
    }, Lf = (s, a, u) => {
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
      ], v = p[a];
      function k(A) {
        var N = K[A >> 2], B = K[A + 4 >> 2];
        return new v(rt.buffer, B, N);
      }
      u = F(u), Qe(s, {
        name: u,
        fromWireType: k,
        readValueFromPointer: k
      }, {
        ignoreDuplicateRegistrations: true
      });
    }, Of = (s, a, u) => (x(typeof u == "number", "stringToUTF8(str, outPtr, maxBytesToWrite) is missing the third parameter that specifies the length of the output buffer!"), On(s, nt, a, u)), Ff = (s, a) => {
      a = F(a), Qe(s, {
        name: a,
        fromWireType(u) {
          var p = K[u >> 2], v = u + 4, k;
          return k = Wt(v, p, true), hr(u), k;
        },
        toWireType(u, p) {
          p instanceof ArrayBuffer && (p = new Uint8Array(p));
          var v, k = typeof p == "string";
          k || ArrayBuffer.isView(p) && p.BYTES_PER_ELEMENT == 1 || Me("Cannot pass non-string to std::string"), k ? v = gn(p) : v = p.length;
          var A = Io(4 + v + 1), N = A + 4;
          return K[A >> 2] = v, k ? Of(p, N, v + 1) : nt.set(p, N), u !== null && u.push(hr, A), A;
        },
        readValueFromPointer: gs,
        destructorFunction(u) {
          hr(u);
        }
      });
    }, jl = globalThis.TextDecoder ? new TextDecoder("utf-16le") : void 0, Nf = (s, a, u) => {
      x(s % 2 == 0, "Pointer passed to UTF16ToString must be aligned to two bytes!");
      var p = s >> 1, v = it(he, p, a / 2, u);
      if (v - p > 16 && jl) return jl.decode(he.subarray(p, v));
      for (var k = "", A = p; A < v; ++A) {
        var N = he[A];
        k += String.fromCharCode(N);
      }
      return k;
    }, Df = (s, a, u) => {
      if (x(a % 2 == 0, "Pointer passed to stringToUTF16 must be aligned to two bytes!"), x(typeof u == "number", "stringToUTF16(str, outPtr, maxBytesToWrite) is missing the third parameter that specifies the length of the output buffer!"), u ?? (u = 2147483647), u < 2) return 0;
      u -= 2;
      for (var p = a, v = u < s.length * 2 ? u / 2 : s.length, k = 0; k < v; ++k) {
        var A = s.charCodeAt(k);
        mt[a >> 1] = A, a += 2;
      }
      return mt[a >> 1] = 0, a - p;
    }, Uf = (s) => s.length * 2, Bf = (s, a, u) => {
      x(s % 4 == 0, "Pointer passed to UTF32ToString must be aligned to four bytes!");
      for (var p = "", v = s >> 2, k = 0; !(k >= a / 4); k++) {
        var A = K[v + k];
        if (!A && !u) break;
        p += String.fromCodePoint(A);
      }
      return p;
    }, $f = (s, a, u) => {
      if (x(a % 4 == 0, "Pointer passed to stringToUTF32 must be aligned to four bytes!"), x(typeof u == "number", "stringToUTF32(str, outPtr, maxBytesToWrite) is missing the third parameter that specifies the length of the output buffer!"), u ?? (u = 2147483647), u < 4) return 0;
      for (var p = a, v = p + u - 4, k = 0; k < s.length; ++k) {
        var A = s.codePointAt(k);
        if (A > 65535 && k++, je[a >> 2] = A, a += 4, a + 4 > v) break;
      }
      return je[a >> 2] = 0, a - p;
    }, Wf = (s) => {
      for (var a = 0, u = 0; u < s.length; ++u) {
        var p = s.codePointAt(u);
        p > 65535 && u++, a += 4;
      }
      return a;
    }, zf = (s, a, u) => {
      u = F(u);
      var p, v, k;
      a === 2 ? (p = Nf, v = Df, k = Uf) : (x(a === 4, "only 2-byte and 4-byte strings are currently supported"), p = Bf, v = $f, k = Wf), Qe(s, {
        name: u,
        fromWireType: (A) => {
          var N = K[A >> 2], B = p(A + 4, N * a, true);
          return hr(A), B;
        },
        toWireType: (A, N) => {
          typeof N != "string" && Me(`Cannot pass non-string to C++ string type ${u}`);
          var B = k(N), ee = Io(4 + B + a);
          return K[ee >> 2] = B / a, v(N, ee + 4, B + a), A !== null && A.push(hr, ee), ee;
        },
        readValueFromPointer: gs,
        destructorFunction(A) {
          hr(A);
        }
      });
    }, Hf = (s, a) => {
      a = F(a), Qe(s, {
        isVoid: true,
        name: a,
        fromWireType: () => {
        },
        toWireType: (u, p) => {
        }
      });
    }, Ro = [], Vf = (s) => {
      var a = Ro.length;
      return Ro.push(s), a;
    }, Yf = (s, a) => {
      for (var u = new Array(s), p = 0; p < s; ++p) u[p] = ql(K[a + p * 4 >> 2], `parameter ${p}`);
      return u;
    }, qf = (s, a, u) => {
      var p = [], v = s(p, u);
      return p.length && (K[a >> 2] = Dn.toHandle(p)), v;
    }, jf = {}, Gl = (s) => {
      var a = jf[s];
      return a === void 0 ? F(s) : a;
    }, Gf = (s, a, u) => {
      var p = 8, [v, ...k] = Yf(s, a), A = v.toWireType.bind(v), N = k.map((me) => me.readValueFromPointer.bind(me));
      s--;
      var B = {
        toValue: Dn.toValue
      }, ee = N.map((me, Be) => {
        var et = `argFromPtr${Be}`;
        return B[et] = me, `${et}(args${Be ? "+" + Be * p : ""})`;
      }), pe;
      switch (u) {
        case 0:
          pe = "toValue(handle)";
          break;
        case 2:
          pe = "new (toValue(handle))";
          break;
        case 3:
          pe = "";
          break;
        case 1:
          B.getStringOrSymbol = Gl, pe = "toValue(handle)[getStringOrSymbol(methodName)]";
          break;
      }
      pe += `(${ee})`, v.isVoid || (B.toReturnWire = A, B.emval_returnValue = qf, pe = `return emval_returnValue(toReturnWire, destructorsRef, ${pe})`), pe = `return function (handle, methodName, destructorsRef, args) {
${pe}
}`;
      var Ee = new Function(Object.keys(B), pe)(...Object.values(B)), xe = `methodCaller<(${k.map((me) => me.name)}) => ${v.name}>`;
      return Vf(ps(xe, Ee));
    }, Xf = (s) => {
      s > 9 && (zn[s + 1] += 1);
    }, Kf = (s, a, u, p, v) => Ro[s](a, u, p, v), Jf = () => Dn.toHandle([]), Zf = (s) => Dn.toHandle(Gl(s)), Qf = () => Dn.toHandle({}), eh = (s) => {
      var a = Dn.toValue(s);
      Ao(a), Mo(s);
    }, th = (s, a, u) => {
      s = Dn.toValue(s), a = Dn.toValue(a), u = Dn.toValue(u), s[a] = u;
    }, nh = () => Date.now(), rh = () => 2147483648, ih = (s, a) => (x(a, "alignment argument is required"), Math.ceil(s / a) * a), sh = (s) => {
      var a = ys.buffer.byteLength, u = (s - a + 65535) / 65536 | 0;
      try {
        return ys.grow(u), be(), 1;
      } catch (p) {
        C(`growMemory: Attempted to grow heap from ${a} bytes to ${s} bytes, but got error: ${p}`);
      }
    }, oh = (s) => {
      var a = nt.length;
      s >>>= 0, x(s > a);
      var u = rh();
      if (s > u) return C(`Cannot enlarge memory, requested ${s} bytes, but the limit is ${u} bytes!`), false;
      for (var p = 1; p <= 4; p *= 2) {
        var v = a * (1 + 0.2 / p);
        v = Math.min(v, s + 100663296);
        var k = Math.min(u, ih(Math.max(s, v), 65536)), A = sh(k);
        if (A) return true;
      }
      return C(`Failed to grow the heap from ${a} bytes to ${k} bytes, not enough memory!`), false;
    }, Xl = 0, Kl = () => Le || Xl > 0, ah = (s) => {
      var _a3;
      Kl() || ((_a3 = t.onExit) == null ? void 0 : _a3.call(t, s), R = true), f(s, new Ke(s));
    }, lh = (s, a) => {
      if (Ph(), Kl() && !a) {
        var u = `program exited (with status: ${s}), but keepRuntimeAlive() is set (counter=${Xl}) due to an async operation, so halting execution but not exiting the runtime or preventing further async execution (you can use emscripten_force_exit, if you want to force a true shutdown)`;
        ue == null ? void 0 : ue(u), C(u);
      }
      ah(s);
    }, ch = lh;
    function uh(s) {
      try {
        var a = qt.getStreamFromFD(s);
        return m.close(a), 0;
      } catch (u) {
        if (typeof m > "u" || u.name !== "ErrnoError") throw u;
        return u.errno;
      }
    }
    var dh = (s, a, u, p) => {
      for (var v = 0, k = 0; k < u; k++) {
        var A = K[a >> 2], N = K[a + 4 >> 2];
        a += 8;
        var B = m.read(s, rt, A, N, p);
        if (B < 0) return -1;
        if (v += B, B < N) break;
      }
      return v;
    };
    function fh(s, a, u, p) {
      try {
        var v = qt.getStreamFromFD(s), k = dh(v, a, u);
        return K[p >> 2] = k, 0;
      } catch (A) {
        if (typeof m > "u" || A.name !== "ErrnoError") throw A;
        return A.errno;
      }
    }
    var hh = 9007199254740992, ph = -9007199254740992, mh = (s) => s < ph || s > hh ? NaN : Number(s);
    function gh(s, a, u, p) {
      a = mh(a);
      try {
        if (isNaN(a)) return 61;
        var v = qt.getStreamFromFD(s);
        return m.llseek(v, a, u), Ge[p >> 3] = BigInt(v.position), v.getdents && a === 0 && u === 0 && (v.getdents = null), 0;
      } catch (k) {
        if (typeof m > "u" || k.name !== "ErrnoError") throw k;
        return k.errno;
      }
    }
    var vh = (s, a, u, p) => {
      for (var v = 0, k = 0; k < u; k++) {
        var A = K[a >> 2], N = K[a + 4 >> 2];
        a += 8;
        var B = m.write(s, rt, A, N, p);
        if (B < 0) return -1;
        if (v += B, B < N) break;
      }
      return v;
    };
    function yh(s, a, u, p) {
      try {
        var v = qt.getStreamFromFD(s), k = vh(v, a, u);
        return K[p >> 2] = k, 0;
      } catch (A) {
        if (typeof m > "u" || A.name !== "ErrnoError") throw A;
        return A.errno;
      }
    }
    var wh = (...s) => m.createPath(...s), bh = (...s) => m.unlink(...s), _h = (...s) => m.createLazyFile(...s), Sh = (...s) => m.createDevice(...s);
    m.createPreloadedFile = ln, m.preloadFile = jt, m.staticInit(), sf(), hf(), x(zn.length === 5 * 2);
    {
      if (t.noExitRuntime && (Le = t.noExitRuntime), t.preloadPlugins && (Rn = t.preloadPlugins), t.print && (T = t.print), t.printErr && (C = t.printErr), t.wasmBinary && (E = t.wasmBinary), Th(), t.arguments && t.arguments, t.thisProgram && t.thisProgram, x(typeof t.memoryInitializerPrefixURL > "u", "Module.memoryInitializerPrefixURL option was removed, use Module.locateFile instead"), x(typeof t.pthreadMainPrefixURL > "u", "Module.pthreadMainPrefixURL option was removed, use Module.locateFile instead"), x(typeof t.cdInitializerPrefixURL > "u", "Module.cdInitializerPrefixURL option was removed, use Module.locateFile instead"), x(typeof t.filePackagePrefixURL > "u", "Module.filePackagePrefixURL option was removed, use Module.locateFile instead"), x(typeof t.read > "u", "Module.read option was removed"), x(typeof t.readAsync > "u", "Module.readAsync option was removed (modify readAsync in JS)"), x(typeof t.readBinary > "u", "Module.readBinary option was removed (modify readBinary in JS)"), x(typeof t.setWindowTitle > "u", "Module.setWindowTitle option was removed (modify emscripten_set_window_title in JS)"), x(typeof t.TOTAL_MEMORY > "u", "Module.TOTAL_MEMORY has been renamed Module.INITIAL_MEMORY"), x(typeof t.ENVIRONMENT > "u", "Module.ENVIRONMENT has been deprecated. To force the environment, use the ENVIRONMENT compile-time option (for example, -sENVIRONMENT=web or -sENVIRONMENT=node)"), x(typeof t.STACK_SIZE > "u", "STACK_SIZE can no longer be set at runtime.  Use -sSTACK_SIZE at link time"), x(typeof t.wasmMemory > "u", "Use of `wasmMemory` detected.  Use -sIMPORTED_MEMORY to define wasmMemory externally"), x(typeof t.INITIAL_MEMORY > "u", "Detected runtime INITIAL_MEMORY setting.  Use -sIMPORTED_MEMORY to define wasmMemory dynamically"), t.preInit) for (typeof t.preInit == "function" && (t.preInit = [
        t.preInit
      ]); t.preInit.length > 0; ) t.preInit.shift()();
      $("preInit");
    }
    t.addRunDependency = sn, t.removeRunDependency = rn, t.FS_preloadFile = jt, t.FS_unlink = bh, t.FS_createPath = wh, t.FS_createDevice = Sh, t.FS = m, t.FS_createDataFile = Te, t.FS_createLazyFile = _h;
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
    xh.forEach(te);
    function Th() {
      de("fetchSettings"), de("logReadFiles"), de("loadSplitModule"), de("onMalloc"), de("onRealloc"), de("onFree"), de("onSbrkGrow");
    }
    var Jl = re("___getTypeName"), Io = re("_malloc"), hr = re("_free"), Lo = re("_fflush"), Oo = re("_emscripten_stack_get_end"), Zl = re("_strerror"), Ql = re("_emscripten_stack_init"), ys = re("wasmMemory"), Fo = re("wasmTable");
    function Eh(s) {
      x(typeof s.__getTypeName < "u", "missing Wasm export: __getTypeName"), x(typeof s.malloc < "u", "missing Wasm export: malloc"), x(typeof s.free < "u", "missing Wasm export: free"), x(typeof s.fflush < "u", "missing Wasm export: fflush"), x(typeof s.emscripten_stack_get_end < "u", "missing Wasm export: emscripten_stack_get_end"), x(typeof s.emscripten_stack_get_base < "u", "missing Wasm export: emscripten_stack_get_base"), x(typeof s.strerror < "u", "missing Wasm export: strerror"), x(typeof s.emscripten_stack_init < "u", "missing Wasm export: emscripten_stack_init"), x(typeof s.emscripten_stack_get_free < "u", "missing Wasm export: emscripten_stack_get_free"), x(typeof s._emscripten_stack_restore < "u", "missing Wasm export: _emscripten_stack_restore"), x(typeof s._emscripten_stack_alloc < "u", "missing Wasm export: _emscripten_stack_alloc"), x(typeof s.emscripten_stack_get_current < "u", "missing Wasm export: emscripten_stack_get_current"), x(typeof s.memory < "u", "missing Wasm export: memory"), x(typeof s.__indirect_function_table < "u", "missing Wasm export: __indirect_function_table"), Jl = W("__getTypeName", 1), Io = W("malloc", 1), hr = W("free", 1), Lo = W("fflush", 1), Oo = s.emscripten_stack_get_end, s.emscripten_stack_get_base, Zl = W("strerror", 1), Ql = s.emscripten_stack_init, s.emscripten_stack_get_free, s._emscripten_stack_restore, s._emscripten_stack_alloc, s.emscripten_stack_get_current, ys = t.wasmMemory = s.memory, Fo = s.__indirect_function_table;
    }
    var ec = {
      __assert_fail: Xe,
      __cxa_throw: mn,
      __syscall_fcntl64: Pr,
      __syscall_ioctl: Yr,
      __syscall_openat: bn,
      _abort_js: qr,
      _embind_register_bigint: Ne,
      _embind_register_bool: Ve,
      _embind_register_class: gf,
      _embind_register_class_constructor: bf,
      _embind_register_class_function: _f,
      _embind_register_class_property: Sf,
      _embind_register_constant: kf,
      _embind_register_emval: Tf,
      _embind_register_enum: Af,
      _embind_register_enum_value: Pf,
      _embind_register_float: Cf,
      _embind_register_function: Rf,
      _embind_register_integer: If,
      _embind_register_memory_view: Lf,
      _embind_register_std_string: Ff,
      _embind_register_std_wstring: zf,
      _embind_register_void: Hf,
      _emval_create_invoker: Gf,
      _emval_decref: Mo,
      _emval_incref: Xf,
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
    }, tc;
    function Ah() {
      Ql(), D();
    }
    function No() {
      if ($e > 0) {
        Re = No;
        return;
      }
      if (Ah(), Pe(), $e > 0) {
        Re = No;
        return;
      }
      function s() {
        var _a3;
        x(!tc), tc = true, t.calledRun = true, !R && (_e(), oe == null ? void 0 : oe(t), (_a3 = t.onRuntimeInitialized) == null ? void 0 : _a3.call(t), $("onRuntimeInitialized"), x(!t._main, 'compiled without a main, but one is present. if you added it from JS, use Module["onRuntimeInitialized"]'), Oe());
      }
      t.setStatus ? (t.setStatus("Running..."), setTimeout(() => {
        setTimeout(() => t.setStatus(""), 1), s();
      }, 1)) : s(), q();
    }
    function Ph() {
      var _a3;
      var s = T, a = C, u = false;
      T = C = (B) => {
        u = true;
      };
      try {
        Lo(0);
        for (var p of [
          "stdout",
          "stderr"
        ]) {
          var v = m.analyzePath("/dev/" + p);
          if (!v) return;
          var k = v.object, A = k.rdev, N = fn.ttys[A];
          ((_a3 = N == null ? void 0 : N.output) == null ? void 0 : _a3.length) && (u = true);
        }
      } catch {
      }
      T = s, C = a, u && Je("stdio streams had content in them that was not flushed. you should set EXIT_RUNTIME to 1 (see the Emscripten FAQ), or make sure to emit a newline when you printf etc.");
    }
    var Jr;
    Jr = await qe(), No(), Ce ? e = t : e = new Promise((s, a) => {
      oe = s, ue = a;
    });
    for (const s of Object.keys(t)) s in n || Object.defineProperty(n, s, {
      configurable: true,
      get() {
        J(`Access to module property ('${s}') is no longer possible via the module constructor argument; Instead, use the result of the module constructor.`);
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
  function uu(n) {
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
  function oc(n, e) {
    const t = uu(n);
    if (!t) return null;
    const r = e.getMapAddress() / 2, i = r + e.getMapSize() / 2, o = t.subarray(r, i), c = e.getMopAddress() / 2, d = c + e.getMopSize() / 2, h = t.subarray(c, d);
    return {
      mapData: o,
      mopData: h
    };
  }
  let rr = null, En = null;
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
    return n.engine ? (rr = n.engine, rr) : rr ? (n.engine = rr, rr) : (rr = await np(), n.engine = rr, rr);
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
      __publicField(this, "speed", Si(lo));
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
      if (this.micropolis = new rr.Micropolis(), this.micropolis === null) {
        console.warn("MicropolisSimulator: error creating Micropolis instance.");
        return;
      }
      e ? (this.callback = new this.micropolisengine.JSCallback(e), this.micropolis.setCallback(this.callback, this)) : this.callback = null, this.render = t || (() => {
      });
      const r = oc(this.micropolisengine, this.micropolis);
      r ? (this.mapData = r.mapData, this.mopData = r.mopData) : console.warn("MicropolisSimulator: HEAPU16 view unavailable; mapData/mopData left null"), this.micropolis.init(), this.isInitialized = true;
    }
    syncMapViews() {
      if (!this.micropolisengine || !this.micropolis) return false;
      const e = oc(this.micropolisengine, this.micropolis);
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
    if (t.simulator && (En = t.simulator), En ? En.registerRenderCallback(e || (() => {
    })) : (En = new ip(), await En.initialize(n, e), En.registerRenderCallback(e || (() => {
    })), En.loadDefaultCityOnce(), En.micropolis.enableDisasters = true, En.setSpeed(En.speed), En.setPaused(false), t.simulator = En), t.viewCount = (t.viewCount || 0) + 1, t.viewCount === 1) try {
      En.setPaused(false);
    } catch {
    }
    return En;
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
  function Ji(n) {
    return n < 0 ? "" : ap[n] ?? `City message #${n}`;
  }
  const du = /* @__PURE__ */ new Set([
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
  ]), jn = [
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
  ], fu = "micropolis-tile-set";
  function cp() {
    var _a2;
    try {
      const n = Number((_a2 = globalThis.localStorage) == null ? void 0 : _a2.getItem(fu));
      return Number.isInteger(n) && n >= 0 && n < jn.length ? n : 0;
    } catch {
      return 0;
    }
  }
  function hu(n) {
    var _a2;
    try {
      (_a2 = globalThis.localStorage) == null ? void 0 : _a2.setItem(fu, String(n));
    } catch {
    }
  }
  let Ft = X(null);
  function un() {
    var _a2;
    const n = (_a2 = l(Ft)) == null ? void 0 : _a2.micropolis;
    if (!n) throw new Error("micropolisReactive: attach MicropolisSimulator before engine access");
    return n;
  }
  let Hs = X(0), ui = X(0), di = X(0), Vs = X(""), ya = X(""), wa = X(0), ba = X(0), _a = X(0), Ys = X(0), qs = X(0), js = X(1), Hi = X(false), Vo = X(Ot(lo)), Sa = X(0), Yo = X(0), Gs = X(0), vn = X(0), ac = X(0), lc = X(Ot({
    x: 0,
    y: 0,
    w: 0,
    h: 0
  })), Xs = X(0), Fs = X(0), ka = X(0), xa = X(-1), Ta = X(0), Ea = X(0), Aa = X(false), Pa = X(false), Ui = X(false), Ns = X(Ot({
    visible: false
  })), Ma = X(0), Ca = X(0), Ra = X(0);
  function Ct() {
    var _a2, _b2;
    const n = (_a2 = l(Ft)) == null ? void 0 : _a2.micropolis;
    n && (O(Hs, n.totalFunds, true), O(ui, n.cityYear, true), O(di, n.cityMonth, true), O(Vs, n.cityName, true), O(ya, n.cityFileName, true), O(Ys, ((_b2 = n.gameLevel) == null ? void 0 : _b2.value) ?? Number(n.gameLevel), true), O(qs, n.simSpeed, true), O(js, n.simPasses, true), O(Hi, n.simPaused, true), O(Gs, n.cityTax, true), O(Ma, n.cityPop, true), O(Ca, n.cityScore, true), O(Ra, n.cityTime, true));
  }
  let qo = null, Ks = X(null), pu = null, mu = null, gu = null, vu = X(Ot({
    strength: 0,
    at: 0
  }));
  const cc = 2e3;
  let Lr = Ot([]);
  class up {
    autoGoto(e, t, r, i, o) {
      var _a2;
      (_a2 = l(Ks)) == null ? void 0 : _a2(r, i, true);
    }
    didGenerateMap(e, t, r) {
      Ct(), It(vn);
    }
    didLoadCity(e, t, r) {
      Ct(), It(vn);
    }
    didLoadScenario(e, t, r, i) {
      Ct();
    }
    didLoseGame(e, t) {
      Ct();
    }
    didSaveCity(e, t, r) {
      Ct();
    }
    didTool(e, t, r, i, o) {
      It(vn);
    }
    didWinGame(e, t) {
      Ct();
    }
    didntLoadCity(e, t, r) {
    }
    didntSaveCity(e, t, r) {
    }
    makeSound(e, t, r, i, o, c) {
      pu == null ? void 0 : pu(r, i, o, c);
    }
    newGame(e, t) {
      Ct(), It(vn);
    }
    saveCityAs(e, t, r) {
      Ct();
    }
    sendMessage(e, t, r, i, o, c, d) {
      var _a2, _b2, _c2;
      O(xa, r, true), O(Ta, i, true), O(Ea, o, true), O(Aa, c, true), O(Pa, d, true);
      const h = Lr[Lr.length - 1];
      r > 0 && !(h && h.index === r && h.year === l(ui) && h.month === l(di)) && (Lr.push({
        index: r,
        x: i,
        y: o,
        picture: c,
        important: d,
        year: l(ui),
        month: l(di)
      }), i >= 0 && o >= 0 && du.has(r) && ((_b2 = (_a2 = l(Ft)) == null ? void 0 : _a2.micropolis) == null ? void 0 : _b2.autoGoto) && ((_c2 = l(Ks)) == null ? void 0 : _c2(i, o, true)), Lr.length > cc && Lr.splice(0, Lr.length - cc));
    }
    showBudgetAndWait(e, t) {
      O(Ui, true), It(Xs), mu == null ? void 0 : mu();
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
      It(vn), O(vu, {
        strength: r,
        at: performance.now()
      }, true), gu == null ? void 0 : gu(r);
    }
    startGame(e, t) {
      Ct();
    }
    startScenario(e, t, r) {
      Ct();
    }
    updateBudget(e, t) {
      It(Xs);
    }
    updateCityName(e, t, r) {
      O(Vs, r, true);
    }
    updateDate(e, t, r, i) {
      O(ui, r, true), O(di, i, true);
    }
    updateDemand(e, t, r, i, o) {
      O(wa, r, true), O(ba, i, true), O(_a, o, true);
    }
    updateEvaluation(e, t) {
      It(Fs);
    }
    updateFunds(e, t, r) {
      O(Hs, r, true);
    }
    updateGameLevel(e, t, r) {
      O(Ys, r, true);
    }
    updateHistory(e, t) {
      It(ka);
    }
    updateMap(e, t) {
      It(vn);
    }
    updateOptions(e, t) {
      It(Sa), Ct();
    }
    updatePasses(e, t, r) {
      O(js, r, true);
    }
    updatePaused(e, t, r) {
      O(Hi, r, true);
    }
    updateSpeed(e, t, r) {
      O(qs, r, true);
    }
    updateTaxRate(e, t, r) {
      O(Gs, r, true);
    }
    delete() {
    }
  }
  const dp = new up();
  function fp() {
    var _a2, _b2, _c2;
    const n = (_a2 = l(Ft)) == null ? void 0 : _a2.micropolis;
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
  function yu() {
    var _a2;
    const n = (_a2 = l(Ft)) == null ? void 0 : _a2.micropolisengine;
    return n ? {
      w: n.WORLD_W,
      h: n.WORLD_H
    } : null;
  }
  function jo(n, e) {
    const t = yu();
    return !t || n < 0 || e < 0 || n >= t.w || e >= t.h ? null : e * t.w + n;
  }
  const Y = {
    get engineCallback() {
      return dp;
    },
    attach(n) {
      var _a2;
      O(Ft, n, true), n.onPausedChange = (e) => {
        O(Hi, e, true);
      }, n.onSpeedChange = (e) => {
        O(Vo, e.id, true);
      }, n.onTileSetChange = (e) => {
        O(Yo, e, true), hu(e);
      }, O(Yo, n.tileSet ?? 0, true), O(Vo, ((_a2 = n.speed) == null ? void 0 : _a2.id) ?? lo, true), Ct();
    },
    detach() {
      l(Ft) && (l(Ft).onPausedChange = null, l(Ft).onSpeedChange = null, l(Ft).onTileSetChange = null), O(Ft, null);
    },
    syncFromEngine: Ct,
    get quake() {
      return l(vu);
    },
    get simulator() {
      return l(Ft);
    },
    get wasmModule() {
      var _a2;
      return ((_a2 = l(Ft)) == null ? void 0 : _a2.micropolisengine) ?? null;
    },
    memory: {
      get mapU16() {
        var _a2;
        return ((_a2 = l(Ft)) == null ? void 0 : _a2.mapData) ?? null;
      },
      get mopU16() {
        var _a2;
        return ((_a2 = l(Ft)) == null ? void 0 : _a2.mopData) ?? null;
      },
      get heapU16() {
        var _a2;
        const n = (_a2 = l(Ft)) == null ? void 0 : _a2.micropolisengine;
        return n ? uu(n) : null;
      },
      get mapWordLength() {
        var _a2;
        const n = (_a2 = l(Ft)) == null ? void 0 : _a2.micropolis;
        return n ? n.getMapSize() / 2 : 0;
      },
      get mopWordLength() {
        var _a2;
        const n = (_a2 = l(Ft)) == null ? void 0 : _a2.micropolis;
        return n ? n.getMopSize() / 2 : 0;
      },
      bounds: yu,
      tileLinearIndex: jo,
      mapByteAddress() {
        var _a2, _b2;
        return ((_b2 = (_a2 = l(Ft)) == null ? void 0 : _a2.micropolis) == null ? void 0 : _b2.getMapAddress()) ?? 0;
      },
      mopByteAddress() {
        var _a2, _b2;
        return ((_b2 = (_a2 = l(Ft)) == null ? void 0 : _a2.micropolis) == null ? void 0 : _b2.getMopAddress()) ?? 0;
      }
    },
    peek: {
      scalars: fp,
      tile(n, e) {
        var _a2;
        const t = (_a2 = l(Ft)) == null ? void 0 : _a2.micropolis;
        return !t || jo(n, e) === null ? null : t.getTile(n, e);
      }
    },
    poke: {
      setTile(n, e, t) {
        const r = un();
        jo(n, e) !== null && (r.setTile(n, e, t), It(vn));
      },
      setFunds(n) {
        un().setFunds(n), Ct();
      },
      setCityTax(n) {
        un().setCityTax(n), Ct();
      },
      setPasses(n) {
        un().setPasses(n), Ct();
      },
      setSpeed(n) {
        un().setSpeed(n), Ct();
      },
      setGameLevel(n) {
        un().setGameLevel(n), Ct();
      },
      pause() {
        un().pause(), Ct();
      },
      resume() {
        un().resume(), Ct();
      },
      doTool(n, e, t) {
        const r = un().doTool(n, e, t);
        return It(vn), r;
      },
      loadCity(n) {
        const e = un().loadCity(n);
        return Ct(), It(vn), e;
      },
      generateSomeRandomCity() {
        un().generateSomeRandomCity(), Ct(), It(vn);
      },
      clearMap() {
        un().clearMap(), Ct(), It(vn);
      },
      generateMap(n) {
        un().generateMap(n), Ct(), It(vn);
      },
      updateMaps() {
        un().updateMaps(), It(vn);
      },
      updateEvaluation() {
        un().updateEvaluation(), It(Fs);
      },
      updateFundsFromEngine() {
        un().updateFunds(), Ct();
      },
      doBudget() {
        un().doBudget(), Ct(), O(Ui, false);
      },
      setAutoBudget(n) {
        un().setAutoBudget(n), Ct();
      },
      bumpMap() {
        It(vn);
      }
    },
    registerMapPan(n) {
      O(Ks, n, true);
    },
    registerEarthquake(n) {
      gu = n;
    },
    registerBudgetWait(n) {
      mu = n;
    },
    get messageLog() {
      return Lr;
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
      (_a2 = l(Ks)) == null ? void 0 : _a2(n, e, t);
    },
    registerSound(n) {
      pu = n;
    },
    clearBudgetModalRequest() {
      O(Ui, false);
    },
    clearZoneStatus() {
      O(Ns, {
        visible: false
      }, true);
    },
    get attachedSimulator() {
      return l(Ft);
    },
    get totalFunds() {
      return l(Hs);
    },
    get cityYear() {
      return l(ui);
    },
    get cityMonth() {
      return l(di);
    },
    get cityName() {
      return l(Vs);
    },
    get cityFileName() {
      return l(ya);
    },
    get demandR() {
      return l(wa);
    },
    get demandC() {
      return l(ba);
    },
    get demandI() {
      return l(_a);
    },
    get gameLevel() {
      return l(Ys);
    },
    get simSpeed() {
      return l(qs);
    },
    get simPasses() {
      return l(js);
    },
    get simPaused() {
      return l(Hi);
    },
    get speedId() {
      return l(Vo);
    },
    get tileSet() {
      return l(Yo);
    },
    get optionsRevision() {
      return l(Sa);
    },
    bumpOptions() {
      It(Sa);
    },
    get cityTax() {
      return l(Gs);
    },
    get mapRevision() {
      return l(vn);
    },
    get mapCameraRevision() {
      return l(ac);
    },
    bumpMapCameraRevision() {
      It(ac);
    },
    get mapView() {
      return l(lc);
    },
    setMapView(n, e, t, r) {
      O(lc, {
        x: n,
        y: e,
        w: t,
        h: r
      }, true);
    },
    get budgetRevision() {
      return l(Xs);
    },
    get evaluationRevision() {
      return l(Fs);
    },
    get historyRevision() {
      return l(ka);
    },
    get messageIndex() {
      return l(xa);
    },
    get messageX() {
      return l(Ta);
    },
    get messageY() {
      return l(Ea);
    },
    get messagePicture() {
      return l(Aa);
    },
    get messageImportant() {
      return l(Pa);
    },
    get budgetModalRequested() {
      return l(Ui);
    },
    get zoneStatus() {
      return l(Ns);
    },
    get cityPop() {
      return l(Ma);
    },
    get cityScore() {
      return l(Ca);
    },
    get cityTime() {
      return l(Ra);
    },
    get worldWidth() {
      var _a2, _b2;
      return ((_b2 = (_a2 = l(Ft)) == null ? void 0 : _a2.micropolisengine) == null ? void 0 : _b2.WORLD_W) ?? 0;
    },
    get worldHeight() {
      var _a2, _b2;
      return ((_b2 = (_a2 = l(Ft)) == null ? void 0 : _a2.micropolisengine) == null ? void 0 : _b2.WORLD_H) ?? 0;
    },
    getSnapshot() {
      var _a2, _b2, _c2, _d2;
      return {
        totalFunds: l(Hs),
        cityYear: l(ui),
        cityMonth: l(di),
        cityName: l(Vs),
        cityFileName: l(ya),
        demandR: l(wa),
        demandC: l(ba),
        demandI: l(_a),
        gameLevel: l(Ys),
        simSpeed: l(qs),
        simPasses: l(js),
        simPaused: l(Hi),
        cityTax: l(Gs),
        mapRevision: l(vn),
        budgetRevision: l(Xs),
        evaluationRevision: l(Fs),
        historyRevision: l(ka),
        messageIndex: l(xa),
        messageX: l(Ta),
        messageY: l(Ea),
        messagePicture: l(Aa),
        messageImportant: l(Pa),
        budgetModalRequested: l(Ui),
        zoneStatus: l(Ns),
        cityPop: l(Ma),
        cityScore: l(Ca),
        cityTime: l(Ra),
        worldWidth: ((_b2 = (_a2 = l(Ft)) == null ? void 0 : _a2.micropolisengine) == null ? void 0 : _b2.WORLD_W) ?? 0,
        worldHeight: ((_d2 = (_c2 = l(Ft)) == null ? void 0 : _c2.micropolisengine) == null ? void 0 : _d2.WORLD_H) ?? 0
      };
    }
  }, Qr = 1e-6;
  function Go(n, e, t) {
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
      this.panX = Go(e, this.panXMin, this.panXMax), this.panY = Go(t, this.panYMin, this.panYMax);
    }
    panBy(e, t) {
      this.panTo(this.panX + e, this.panY + t);
    }
    panToKeepWorldAtScreen(e, t) {
      const r = this.effectiveZoom();
      if (Math.abs(r) < Qr || Math.abs(this.tileWidth) < Qr || Math.abs(this.tileHeight) < Qr) return;
      const [i, o] = e, [c, d] = t, h = i - (c - this.screenWidth * this.screenAnchorX) / (r * this.tileWidth), f = o - (d - this.screenHeight * this.screenAnchorY) / (r * this.tileHeight);
      this.panTo(h, f);
    }
    zoomTo(e) {
      this.zoom = Go(e, this.zoomMin, this.zoomMax);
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
      if (Math.abs(r) < Qr || Math.abs(i) < Qr || Math.abs(o) < Qr) return t.fill(0), t[8] = 1, t;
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
    const r = (n == null ? void 0 : n.strideX) ?? (n == null ? void 0 : n.tileWidth) ?? 16, i = (n == null ? void 0 : n.strideY) ?? (n == null ? void 0 : n.tileHeight) ?? 16, o = (n == null ? void 0 : n.atlasWidth) ?? e - ((n == null ? void 0 : n.atlasX) ?? 0), c = (n == null ? void 0 : n.atlasHeight) ?? t - ((n == null ? void 0 : n.atlasY) ?? 0), d = Math.max(1, Math.floor(o / r)), h = Math.max(1, Math.floor(c / i)), f = d * h, b = (n == null ? void 0 : n.tileCount) ?? f, y = (n == null ? void 0 : n.tilesPerSet) ?? b, w = Math.max(1, Math.ceil(y / d)), _ = Math.max(1, Math.floor(c / (w * i)));
    return {
      tilesPerRow: d,
      tilesPerSet: y,
      rowsPerSet: w,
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
  const Li = 24, Mp = [
    1,
    1,
    1,
    1
  ], Xo = "", Cp = `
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
  class Rp {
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
              arrayStride: Li * 4,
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
      }), this.upload(Xo, 1, 1, new Uint8Array([
        255,
        255,
        255,
        255
      ]));
    }
    encode(e, t, r, i, o = 0) {
      const c = i.flatMap((w) => w.quads);
      if (!c.length) return;
      this.device.queue.writeBuffer(this.screenBuffer, 0, new Float32Array([
        t,
        r,
        0,
        0
      ]));
      const d = new Float32Array(c.length * Li), h = [];
      let f = 0;
      for (const w of c) {
        const _ = w.sheetUrl ?? Xo, S = this.sheet(_);
        if (typeof S == "string") continue;
        const g = _ !== Xo;
        let T = g ? w.srcX ?? 0 : 0, C = g ? w.srcY ?? 0 : 0, E = g ? w.srcW ?? S.width : 1, R = g ? w.srcH ?? S.height : 1;
        w.flipX && ([T, E] = [
          T + E,
          -E
        ]), w.flipY && ([C, R] = [
          C + R,
          -R
        ]);
        const x = w.color ?? Mp, M = f * Li;
        d.set([
          w.x,
          w.y,
          w.w,
          w.h,
          T,
          C,
          E,
          R
        ], M), d.set(x, M + 8), d.set(w.color2 ?? x, M + 12), d.set([
          w.dash ?? 0,
          w.axis === "y" ? 1 : 0,
          w.origin ?? 0,
          w.offset ?? 0
        ], M + 16), d.set([
          w.opacity ?? 1,
          w.rotation ?? 0,
          w.pivotX ?? w.x + w.w / 2,
          w.pivotY ?? w.y + w.h / 2
        ], M + 20);
        const D = h[h.length - 1];
        D && D.bindGroup === S.bindGroup ? D.count++ : h.push({
          bindGroup: S.bindGroup,
          first: f,
          count: 1
        }), f++;
      }
      if (!f) return;
      const b = f * Li * 4;
      let y = this.buffers[o] ?? null;
      (!y || y.size < b) && (y == null ? void 0 : y.destroy(), y = this.buffers[o] = this.device.createBuffer({
        size: Math.max(1024, 2 ** Math.ceil(Math.log2(b))),
        usage: GPUBufferUsage.VERTEX | GPUBufferUsage.COPY_DST
      })), this.device.queue.writeBuffer(y, 0, d, 0, f * Li), e.setPipeline(this.pipeline), e.setVertexBuffer(0, y);
      for (const w of h) e.setBindGroup(0, w.bindGroup), e.draw(6, w.count, 0, w.first);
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
      return t || (this.sheets.set(e, "loading"), Ip(e).then(({ width: r, height: i, data: o }) => {
        var _a2;
        this.upload(e, r, i, o), (_a2 = this.onSheetLoaded) == null ? void 0 : _a2.call(this);
      }).catch(() => this.sheets.set(e, "failed")), "loading");
    }
  }
  async function Ip(n) {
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
  const wu = 9, Ko = wu * 4, Op = `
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
                length: wu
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
      cursorSteps: Xh,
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
    const r = n.atlasWidth ?? e - n.atlasX, i = n.atlasHeight ?? t - n.atlasY, o = Math.max(1, Math.floor(r / n.strideX)), c = Math.max(1, Math.floor(i / n.strideY)), d = o * c, h = n.tileCount ?? d, f = n.tilesPerSet ?? h, b = Math.max(1, Math.ceil(f / o)), y = Math.max(1, Math.floor(i / (b * n.strideY)));
    return {
      tilesPerRow: o,
      tilesPerSet: f,
      rowsPerSet: b,
      setsPerTexture: y,
      tileCount: h
    };
  }
  class gr extends il {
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
      const y = await b.requestAdapter();
      if (!y) throw new Error("WebGPU adapter unavailable.");
      this.device = await y.requestDevice(), this.presentationFormat = b.getPreferredCanvasFormat(), this.context = t, this.context.configure({
        device: this.device,
        format: this.presentationFormat,
        alphaMode: "opaque"
      }), this.uniformBuffer = this.device.createBuffer({
        size: 7 * 16,
        usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST
      }), this.mapTexture = this.createUint16Texture(this.mapHeight, this.mapWidth), this.mopTexture = this.createUint16Texture(this.mapHeight, this.mapWidth), this.pipeline = this.createPipeline(), this.overlayGpu = new Rp(this.device, this.presentationFormat), this.frameGpu = new Fp(this.device, this.presentationFormat), this.overlayGpu.onSheetLoaded = () => {
        var _a2;
        return (_a2 = this.onNeedsRender) == null ? void 0 : _a2.call(this);
      }, this.tileLayersGpu = await Promise.all(this.tileLayers.map((w) => w.url ? this.loadTileLayer(w) : null));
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
      const t = this.overlays, r = sc[t.palette] ?? sc.x11, i = this.cursorUnit(), o = t.cursorStyle, c = 0.5 - 0.5 * Math.cos(2 * Math.PI * e / this.throbPeriod);
      return t.tileCursors.map((d) => {
        const [h, f] = this.worldTileToDevice(d.tileX, d.tileY), [b, y] = this.worldTileToDevice(d.tileX + d.tilesW, d.tileY + d.tilesH), w = i + Math.round((d.throb ?? 0) * i * c), _ = jh(d, r, o.look ?? "bevel");
        return {
          l: bs(h),
          t: bs(f),
          r: bs(b),
          b: bs(y),
          inner: (o.inner ?? 1) * w,
          code: (o.color ?? 1) * w,
          outer: (o.outer ?? 1) * w,
          dash: _.dashed ? (o.dash ?? 4) * i : 0,
          march: (d.march ?? 0) * i,
          ..._
        };
      });
    }
    pointerLayer() {
      const e = this.overlays, t = e.pointerScale === "auto" ? Math.max(1, Math.round(this.backingStoreScale())) : e.pointerScale;
      return e.pointers.flatMap((r) => Gh(r, t));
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
  function bu(n, e = {}) {
    const t = e.prefer ?? $p;
    for (const r of t) {
      if (r === "webgpu" && typeof navigator < "u" && navigator.gpu) {
        const i = n.getContext("webgpu");
        if (i) return {
          backend: "webgpu",
          renderer: new gr(),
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
  let _u = X(Ot([])), Su = X(Ot([]));
  function Wp(n) {
    O(Su, n, true);
  }
  function zp(n) {
    O(_u, n, true);
  }
  function Zi() {
    return [
      ...l(Su),
      ...l(_u)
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
  function Gp(n, e, t, r = co) {
    const i = qp(e, r), o = r.fullSpeedScreenPxPerSec * i, [c, d] = jp[n];
    return {
      screenDx: c * o * t,
      screenDy: d * o * t
    };
  }
  function Xp(n, e, t = co) {
    let r = 0, i = 0;
    for (const o of Object.keys(n)) {
      const c = n[o];
      if (c == null) continue;
      const d = Gp(o, c, e, t);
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
  class ku {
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
  const Ia = "cabinet-voice", uc = [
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
  ], dc = [
    ...uc.map((n) => new RegExp(`^${n} \\((Premium|Enhanced)\\)`)),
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
    ...uc.map((n) => new RegExp(`^${n}\\b`)),
    /^Microsoft (Zira|Hazel|Susan)\b/
  ], Qp = /^(Albert|Bad News|Bahh|Bells|Boing|Bubbles|Cellos|Deranged|Good News|Hysterical|Jester|Junior|Organ|Pipe Organ|Superstar|Trinoids|Whisper|Wobble|Zarvox|Ralph|Fred|Grandma|Grandpa|Eddy|Flo|Reed|Rocko|Sandy|Shelley)\b/, fc = (n) => {
    const e = dc.findIndex((t) => t.test(n.name));
    return e < 0 ? dc.length + (Qp.test(n.name) ? 1 : 0) : e;
  }, hc = [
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
  ], La = "cabinet-voice-you", Br = {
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
  }, St = Ot({
    name: "",
    you: "",
    voices: [],
    volume: Br.volume.normal,
    rate: Br.rate.normal,
    pitch: Br.pitch.normal
  });
  let pc = false;
  function mc() {
    var _a2;
    const n = ((_a2 = globalThis.speechSynthesis) == null ? void 0 : _a2.getVoices()) ?? [];
    St.voices = n.filter((e) => /^en\b/i.test(e.lang)).sort((e, t) => fc(e) - fc(t) || e.name.localeCompare(t.name));
  }
  function Hr() {
    if (!(pc || typeof window > "u" || !globalThis.speechSynthesis)) {
      pc = true, St.name = localStorage.getItem(Ia) ?? "", St.you = localStorage.getItem(La) ?? "";
      for (const [n, e] of Object.entries(Br)) {
        const t = Number(localStorage.getItem(e.key) ?? NaN);
        St[n] = Number.isFinite(t) ? Math.min(e.max, Math.max(e.min, t)) : e.normal;
      }
      mc(), speechSynthesis.addEventListener("voiceschanged", mc);
    }
  }
  function gc(n, e) {
    const t = Br[n];
    St[n] = Math.min(t.max, Math.max(t.min, e)), St[n] === t.normal ? localStorage.removeItem(t.key) : localStorage.setItem(t.key, String(St[n]));
  }
  function em() {
    return Hr(), {
      volume: St.volume,
      rate: St.rate,
      pitch: St.pitch
    };
  }
  function tm(n) {
    St.name = n, n ? localStorage.setItem(Ia, n) : localStorage.removeItem(Ia);
  }
  function Oa() {
    return Hr(), St.voices.find((n) => n.name === St.name) ?? St.voices[0] ?? null;
  }
  const nm = () => {
    var _a2;
    return ((_a2 = St.voices[0]) == null ? void 0 : _a2.name) ?? "";
  }, rm = () => {
    var _a2;
    return ((_a2 = xu()) == null ? void 0 : _a2.name) ?? "";
  };
  function im(n) {
    St.you = n, n ? localStorage.setItem(La, n) : localStorage.removeItem(La);
  }
  function xu() {
    var _a2;
    Hr();
    const n = (_a2 = Oa()) == null ? void 0 : _a2.name, e = St.voices.filter((r) => r.name !== n), t = (r) => {
      const i = hc.findIndex((o) => o.test(r.name));
      return i < 0 ? hc.length : i;
    };
    return [
      ...e
    ].sort((r, i) => t(r) - t(i))[0] ?? Oa();
  }
  function sm() {
    return Hr(), St.voices.find((n) => n.name === St.you) ?? xu();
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
  function Tu(n) {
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
  const Eu = {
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
  const dm = (n) => Eu[n] ?? 1;
  function Js(n, e, t) {
    const r = Eu[t];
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
  const Au = "micropolis-sound";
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
      const e = JSON.parse(((_a2 = globalThis.localStorage) == null ? void 0 : _a2.getItem(Au)) ?? "{}");
      return typeof e.speakPies == "boolean" && e.speech === void 0 && (e.speech = e.speakPies), delete e.speakPies, {
        ...n,
        ...e
      };
    } catch {
      return n;
    }
  }
  const Rt = Ot(pm()), Xn = new ku((n) => `/sounds/${n}.mp3`), yi = new ku((n) => `/sounds/${n}.mp3`), mm = {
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
  const Qn = Ot({
    last: ""
  });
  function wm() {
    if (!Rt.speech) {
      Qn.last = "Speech is off";
      return;
    }
    if (Rt.speechSource === "synth" && !globalThis.speechSynthesis) {
      Qn.last = "This browser has no speech synthesizer";
      return;
    }
    Qn.last = "Trying\u2026", kr = {
      token: "",
      at: 0,
      heard: false
    }, cl(ll("road"), "Road"), setTimeout(() => {
      Qn.last === "Trying\u2026" && (Qn.last = "Nothing started in two seconds: the synthesizer may be stuck. Reloading the page usually frees it.");
    }, 2e3);
  }
  let kr = {
    token: "",
    at: 0,
    heard: false
  };
  const bm = 2e3;
  function cl(n, e, t = 1) {
    if (!Rt.speech || !e) return;
    yi.stopCut();
    const r = {
      token: n ?? e,
      at: performance.now(),
      heard: false
    };
    kr = r;
    const i = Rt.speechSource === "custom" && n ? vm(n) : null;
    if (!i) return Fa(e, t, r);
    Pu(), yi.play(i, {
      cut: true,
      volume: St.volume * t
    }).then((o) => {
      kr === r && (o ? (r.heard = true, Qn.last = `Recording said "${e}"`) : Fa(e, t, r));
    });
  }
  function Pu() {
    const n = globalThis.speechSynthesis;
    return !n || !(n.speaking || n.pending) ? false : (n.cancel(), true);
  }
  function Fa(n, e, t) {
    const r = globalThis.speechSynthesis;
    if (!r) return;
    const i = () => {
      if (kr !== t) return;
      const o = uo(n);
      o.onend = () => {
      }, o.volume *= e, o.onstart = () => {
        t.heard = true, Qn.last = `Synthesizer said "${n}"${o.voice ? ` (${o.voice.name})` : ""}`;
      }, o.onerror = (c) => {
        c.error !== "interrupted" && c.error !== "canceled" && (Qn.last = `Synthesizer could not say "${n}": ${c.error}`);
      }, r.paused && r.resume(), r.speak(o);
    };
    Pu() ? setTimeout(() => i(), 30) : i();
  }
  function Mu() {
    var _a2;
    Xn.enabled = Rt.effects, Xn.volume = Rt.volume, yi.enabled = Rt.speech;
    try {
      (_a2 = globalThis.localStorage) == null ? void 0 : _a2.setItem(Au, JSON.stringify(Rt));
    } catch {
    }
  }
  function Rr(n) {
    var _a2;
    Object.assign(Rt, n), Mu(), (n.speech === false || n.speechSource) && ((_a2 = globalThis.speechSynthesis) == null ? void 0 : _a2.cancel(), yi.stopCut());
  }
  function _m() {
    Mu(), Hr();
    const n = () => {
      Xn.unlock(), yi.unlock();
    };
    return addEventListener("pointerdown", n, {
      capture: true
    }), addEventListener("keydown", n, {
      capture: true
    }), Y.registerSound((e, t) => {
      Xn.play(t.replace("-", ""));
    }), () => {
      removeEventListener("pointerdown", n, {
        capture: true
      }), removeEventListener("keydown", n, {
        capture: true
      }), Y.registerSound(null);
    };
  }
  function Sm(n) {
    const e = mm[n];
    e && Xn.play(e[0], {
      speed: e[1] / 100
    });
  }
  function km(n) {
    var _a2;
    const e = ll(n);
    kr.token === e && kr.heard && performance.now() - kr.at < bm || cl(e, ((_a2 = rs[n]) == null ? void 0 : _a2.label) ?? n);
  }
  const vc = 0.6, xm = 1.8;
  function Cu() {
    if (!Rt.sorry) {
      Xn.play("bop", {
        volume: 0.5,
        speed: 0.6
      });
      return;
    }
    const n = vc * (xm / vc) ** Math.random();
    Xn.play("Sorry", {
      speed: n
    });
  }
  function ul(n) {
    if (!n) return;
    if (!Rt.speech) {
      Xn.play("woosh", {
        volume: 0.4
      });
      return;
    }
    const e = n.label ?? "";
    cl(ym(n), n.submenu && e ? `${e}?` : e, n.disabled ? Rt.disabledVolume : 1);
  }
  function Tm() {
    const n = {
      token: "thanks",
      at: performance.now(),
      heard: false
    };
    kr = n, yi.stopCut(), Fa("Thank you!", 1, n);
  }
  function Em() {
    Xn.play("bop", {
      volume: 0.8,
      speed: 0.7
    });
  }
  function dl() {
    Xn.play("bop", {
      volume: 0.6
    });
  }
  function fl() {
    Xn.play("oop", {
      volume: 0.8
    });
  }
  function Am(n, e, t = 1) {
    const [r, i] = n, [o, c] = e, d = o - r, h = c - i;
    if (d === 0 && h === 0) return [];
    const f = [];
    if (t <= 1) {
      let y = r, w = i;
      const _ = Math.sign(d), S = Math.sign(h), g = Math.abs(d), T = Math.abs(h);
      let C = 0, E = 0;
      for (; C < g || E < T; ) E >= T || C < g && (C + 0.5) / g < (E + 0.5) / T ? (y += _, C++) : (w += S, E++), f.push([
        y,
        w
      ]);
      return f;
    }
    const b = Math.ceil(Math.max(Math.abs(d), Math.abs(h)) / t);
    for (let y = 1; y <= b; y++) {
      const w = y / b, _ = [
        Math.round(r + d * w),
        Math.round(i + h * w)
      ], S = f[f.length - 1];
      (!S || S[0] !== _[0] || S[1] !== _[1]) && f.push(_);
    }
    return f;
  }
  const hl = "smoke-puff", Pm = 1, Mm = "airplane", Cm = 3, Rm = "x11-sprite-plane.png", Im = 48, Lm = 48, Om = {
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
    sheet: Rm,
    frameWidth: Im,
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
  }, qm = 1, jm = "train", Gm = 1, Xm = "x11-sprite-train.png", Km = 32, Jm = 32, Zm = {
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
    engineType: Gm,
    sheet: Xm,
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
  }, Pg = 1, Mg = "explosion", Cg = 7, Rg = "x11-sprite-explode.png", Ig = 48, Lg = 48, Og = {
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
    sheet: Rg,
    frameWidth: Ig,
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
  function Iu(n, e) {
    return n !== "classic" ? null : qg.find((t) => t.id === e) ?? null;
  }
  function Gg(n, e) {
    const t = jg[e];
    return t ? Iu(n, t) : null;
  }
  function Xg() {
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
    return e === hl ? Xg() : Iu(n, e);
  }
  function Qg(n, e) {
    var _a2, _b2;
    const t = fo(e.packId, e.manifestId);
    if (!t) return null;
    const r = Kg(n), i = Jg(n), o = e.xHot ?? ((_a2 = Jo(t, e.frame).hotspot) == null ? void 0 : _a2.x) ?? 0, c = e.yHot ?? ((_b2 = Jo(t, e.frame).hotspot) == null ? void 0 : _b2.y) ?? 0, d = e.scale ?? 1, h = t.frameWidth * r * d, f = t.frameHeight * i * d, [b, y] = n.worldPixelToScreen([
      e.worldX,
      e.worldY
    ]), w = {
      x: b - o * r * d,
      y: y - c * i * d,
      w: h,
      h: f
    }, _ = Jo(t, e.frame), S = Object.entries(_).map(([g, T]) => ({
      id: g,
      x: w.x + T.x * r * d,
      y: w.y + T.y * i * d
    }));
    return {
      bounds: w,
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
      const c = o.frames.find((C) => C.index === i.frame) ?? o.frames[0], d = {
        ...o.defaultMeasurements,
        ...c == null ? void 0 : c.measurements
      }, h = i.xHot ?? ((_a2 = d.hotspot) == null ? void 0 : _a2.x) ?? 0, f = i.yHot ?? ((_b2 = d.hotspot) == null ? void 0 : _b2.y) ?? 0, b = t * (i.scale ?? 1), [y, w] = e.worldPixelToDevice(i.worldX, i.worldY), _ = y - h * b, S = w - f * b, g = o.frameWidth * b, T = o.frameHeight * b;
      if (i.manifestId === hl) {
        r.push({
          x: Math.round(_ + g / 4),
          y: Math.round(S + T / 4),
          w: Math.round(g / 2),
          h: Math.round(T / 2),
          color: ev(i.tint, i.opacity ?? 0.7)
        });
        continue;
      }
      !o.sheetUrl || !c || r.push({
        sheetUrl: o.sheetUrl,
        x: Math.round(_),
        y: Math.round(S),
        w: Math.round(g),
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
    }).sort((e, t) => wc(e) - wc(t) || e.localeCompare(t)).join("+");
  }
  function av(n) {
    return {
      ...n,
      labelKey: n.labelKey ?? Zo(n.id, "label"),
      descriptionKey: n.descriptionKey ?? (n.description ? Zo(n.id, "description") : void 0),
      groupKey: n.groupKey ?? (n.group ? Zo(n.id, "group") : void 0)
    };
  }
  function yc(n) {
    const e = [];
    return n.altKey && e.push("alt"), n.ctrlKey && e.push("control"), n.metaKey && e.push("meta"), n.shiftKey && e.push("shift"), n.key === " " ? e.push("space") : n.key === "+" ? e.push("plus") : e.push(n.key.length === 1 ? n.key : n.key.toLowerCase()), Na(e.join("+"));
  }
  function wc(n) {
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
  const Lu = "command";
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
      r.source === "replay" || (i == null ? void 0 : i.handled) === false || e(Lu, "do", t.id, JSON.stringify(r.args ?? {}), String(r.source ?? ""), String(r.actor ?? ""));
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
        [Lu]: {
          dialect: "command"
        }
      });
      return t.events = [
        ...this.events
      ], t;
    }
  }
  const $t = new ov();
  let Ou = () => 0;
  function hv(n) {
    Ou = n;
  }
  const pv = new fv(() => Ou(), 1).attach($t), Zs = [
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
  ], Fu = Object.fromEntries(Zs.map((n) => [
    n.id,
    n
  ])), Nu = 1023, mv = 816, gv = 0, vv = 2, yv = 20, wv = 48, bc = 4096, _c = 8192, bv = 42;
  function _v(n, e, t) {
    const r = Math.floor(e.length / t), i = (y) => y === gv || (y & (bc | _c)) === (bc | _c), o = (y, w) => {
      if (y < 0 || w < 0 || y >= r || w >= t) return false;
      const _ = e[y * t + w] & Nu;
      return _ >= vv && _ <= yv;
    }, c = [], d = [];
    for (let y = 0; y < r; y++) for (let w = 0; w < t; w++) i(e[y * t + w]) && (d.push([
      y,
      w
    ]), (o(y - 1, w) || o(y + 1, w) || o(y, w - 1) || o(y, w + 1)) && c.push([
      y,
      w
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
  const Sv = 5, kv = 6, Sc = (n, e) => {
    try {
      return (n.getActiveSprites() ?? []).some((t) => t.type === e && t.frame !== 0);
    } catch {
      return false;
    }
  }, kc = (n) => {
    if (!n) return 0;
    let e = 0;
    for (let t = 0; t < n.length; t++) e = e * 31 + n[t] | 0;
    return e;
  };
  function xc(n, e, t, r) {
    if (!n) return t(), {
      ok: true
    };
    const i = kc(n);
    for (let o = 0; o < e; o++) if (t(), kc(n) !== i) return {
      ok: true
    };
    return {
      ok: false,
      why: r
    };
  }
  const ks = {
    ok: true
  }, Du = [
    {
      id: "monster",
      label: "Monster",
      make: (n) => Sc(n, Sv) ? {
        ok: false,
        busy: true,
        why: "The monster is still about"
      } : (n.makeMonster(), ks)
    },
    {
      id: "fire",
      label: "Fire",
      make: (n, e) => xc(e, 40, () => n.makeFire(), "Nothing here will burn")
    },
    {
      id: "flood",
      label: "Flood",
      make: (n, e, t) => {
        const r = xc(e, 20, () => n.makeFlood(), "");
        return r.ok || !e ? r : _v(n, e, t);
      }
    },
    {
      id: "meltdown",
      label: "Meltdown",
      make: (n, e) => e && !e.some((t) => (t & Nu) === mv) ? {
        ok: false,
        why: "There is no nuclear power plant to melt down"
      } : (n.makeMeltdown(), ks)
    },
    {
      id: "tornado",
      label: "Tornado",
      make: (n) => Sc(n, kv) ? {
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
  function vr(n, e = false) {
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
  function ri(n) {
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
      if ($t.get("sim.toggle-pause")) {
        Qo = true;
        return;
      }
      $t.registerAll(Ev()), Qo = true;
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
        enabled: Ir,
        run: (n) => {
          const e = n.simulator.micropolis, t = n.simulator.micropolisengine, r = n.args, i = e.getTile(r.x, r.y) & 1023, o = t.WORLD_W, c = t.WORLD_H, d = um(r.tool, r.x, r.y, (y, w) => y < 0 || w < 0 || y >= o || w >= c ? null : e.getTile(y, w) & 1023), h = e.doTool(lm(t, r.tool), r.x, r.y);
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
      ...Fr.map((n) => ({
        id: `sim.speed.${n.id}`,
        label: n.label,
        description: `Run the city at ${n.label}: about ${Math.round(cu(n))} steps a second`,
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
      ...Du.map((n) => ({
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
        enabled: Ir,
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
        enabled: Ir,
        run: (n) => {
          var _a2;
          const e = (_a2 = n.simulator) == null ? void 0 : _a2.micropolis, t = n.args, r = Fu[t.option];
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
        enabled: Ir,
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
        enabled: Ir,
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
        enabled: Vn,
        run: ({ simulator: n }) => {
          n && n.setTileSet((n.tileSet + 1) % jn.length);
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
        enabled: Vn,
        run: ({ simulator: n }) => {
          n && n.setTileSet((n.tileSet + jn.length - 1) % jn.length);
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
            oneOf: jn.map((n) => n.id)
          }
        ],
        policy: {
          risk: "safe",
          allowLLM: true
        },
        enabled: ea,
        run: (n) => {
          const e = jn.findIndex((t) => t.id === n.args.set);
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
        enabled: Vn,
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
        enabled: Vn,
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
        enabled: Vn,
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
        enabled: Vn,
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
        enabled: Vn,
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
        enabled: Vn,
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
        enabled: Vn,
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
        enabled: Vn,
        run: (n) => Ec(n, Tc(n, 1.025))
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
        enabled: Vn,
        run: (n) => Ec(n, Tc(n, 0.975))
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
        enabled: Ir,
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
        enabled: Ir,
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
  function Ir(n) {
    var _a2;
    return !!((_a2 = n.simulator) == null ? void 0 : _a2.micropolis);
  }
  function Vn(n) {
    return !!n.simulator && !!n.tileRenderer;
  }
  function xs(n, e, t) {
    var _a2;
    const { simulator: r, tileRenderer: i } = n;
    if (!r || !i) return;
    vr(i, false);
    const o = ri(i);
    if (o <= 0) return;
    const c = 48 * Number(((_a2 = n.args) == null ? void 0 : _a2.scale) ?? 1);
    i.panBy(e * c / o, t * c / o), r.render();
  }
  function Tc(n, e) {
    var _a2;
    const t = Number((_a2 = n.args) == null ? void 0 : _a2.factor);
    return Number.isFinite(t) && t > 0.5 && t < 2 ? t : e;
  }
  function Ec(n, e) {
    const { simulator: t, tileRenderer: r } = n;
    !t || !r || (r.zoomBy(e), t.render());
  }
  let Ts = X("road"), ei = X(null), ta = X(null), na = X(0), Oi = X(0);
  const Mt = {
    get activeToolId() {
      return l(Ts);
    },
    get toolRevision() {
      return l(na);
    },
    setActiveTool(n) {
      var _a2;
      ((_a2 = rs[n]) == null ? void 0 : _a2.disabled) || l(Ts) !== n && (l(Ts) === "query" && Y.clearZoneStatus(), O(Ts, n, true), O(ta, null), O(na, l(na) + 1), km(n));
    },
    get hoverTile() {
      return l(ei);
    },
    get hoverRevision() {
      return l(Oi);
    },
    setHoverTile(n) {
      var _a2, _b2;
      if (n === null) {
        l(ei) !== null && (O(ei, null), O(Oi, l(Oi) + 1));
        return;
      }
      const e = Math.floor(n[0]), t = Math.floor(n[1]);
      ((_a2 = l(ei)) == null ? void 0 : _a2[0]) === e && ((_b2 = l(ei)) == null ? void 0 : _b2[1]) === t || (O(ei, [
        e,
        t
      ], true), O(Oi, l(Oi) + 1));
    },
    get lastToolFeedback() {
      return l(ta);
    },
    setLastToolFeedback(n) {
      O(ta, n, true);
    }
  }, Uu = "" + new URL("../assets/all.BfktESpU.png", import.meta.url).href, eo = 3, Av = 9, Bu = (n) => Math.max(0.4, Math.min(1.5, n / 600));
  function $u(n, e, t = 0) {
    if (n < 0 || n >= eo) return null;
    const r = Av * e * Math.sin(Math.PI * n / eo), i = 1 + 0.25 * Math.sin(t * 2.399), o = t * 1.618, c = 0.6 * Math.sin(2 * Math.PI * 13 * i * n + o) + 0.4 * Math.sin(2 * Math.PI * 21 * n + 1.3 + 2 * o), d = 0.6 * Math.sin(2 * Math.PI * 11 * i * n + 0.7 + 3 * o) + 0.4 * Math.sin(2 * Math.PI * 17 * n + 2.1 + o);
    return [
      r * c,
      r * d
    ];
  }
  function pl(n, e, t = performance.now(), r = 0) {
    const i = Bu(e);
    let o = 0;
    const c = () => {
      const d = $u((performance.now() - t) / 1e3, i, r);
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
    xt(e, true);
    const t = {
      ...co
    }, r = [
      Uu
    ], i = 16, o = 16;
    let c = null, d = null, h = null, f = null, b = false, y = false, w = X(false), _ = X(null), S = null, g = false, T = false, C = X(false), E = true, R = 0, x = null, M = false, D = null;
    function q(F, ae) {
      if (!M || !D) return [
        F,
        ae
      ];
      const Fe = F - D[0], Ze = ae - D[1];
      return Math.abs(Fe) >= Math.abs(Ze) ? [
        F,
        D[1]
      ] : [
        D[0],
        ae
      ];
    }
    function $(F) {
      if (!M || !G) return F;
      const ae = F[0] - G[0], Fe = F[1] - G[1];
      return Math.abs(ae) >= Math.abs(Fe) ? [
        F[0],
        G[1]
      ] : [
        G[0],
        F[1]
      ];
    }
    let re = X(false), de = [
      0,
      0
    ], j = [
      0,
      0
    ], G = [
      0,
      0
    ], te = false, oe = false, ue = false, Ce = false, be = false, Pe = false, _e = 0.05, Oe = null, J = 1e3 / 60, W = [], fe = null, Se = 0;
    const H = {};
    let we = 4, Ie = 100, ye = null, Ye = null, qe = "";
    function Ke(F) {
      if (!c) return [
        0,
        0
      ];
      const ae = c.getBoundingClientRect();
      return [
        F.clientX - ae.left,
        F.clientY - ae.top
      ];
    }
    function mt(F) {
      !f || !l(w) || !S || (vr(f, false), de = Ke(F), M = F.ctrlKey, F.shiftKey !== l(re) && O(re, F.shiftKey, true), xv(f, S, $(de)), At(), Xe(), Vt());
    }
    let je = 0, Ge = 0;
    function rt() {
      if (!c) return {
        vx: 0,
        vy: 0
      };
      const F = c.getBoundingClientRect();
      return Zp(de[0], de[1], F.width, F.height);
    }
    function Vt() {
      if (je || !(g || l(w)) || !f) return;
      const F = rt();
      !F.vx && !F.vy || (Ge = performance.now(), je = requestAnimationFrame(Z));
    }
    function Z(F) {
      if (je = 0, !(g || l(w)) || !f) return;
      const ae = rt();
      if (M && l(w) && G && (Math.abs(de[0] - G[0]) >= Math.abs(de[1] - G[1]) ? ae.vy = 0 : ae.vx = 0), !ae.vx && !ae.vy) return;
      const Fe = Math.min(0.05, Math.max(0, (F - Ge) / 1e3));
      Ge = F, vr(f, false);
      const Ze = ri(f);
      if (Ze > 0) {
        const yt = l(w) ? -1 : 1;
        f.panBy(yt * ae.vx * Fe / Ze, yt * ae.vy * Fe / Ze), l(w) ? S = f.viewport.screenToWorldTile(de) : (j = f.viewport.screenToWorldTile(de), Mt.setHoverTile(j), Te(j[0], j[1])), At(), Xe();
      }
      je = requestAnimationFrame(Z);
    }
    function he(F) {
      l(w) && (F && l(_) !== null && F.button !== l(_) || (O(w, false), O(_, null), S = null, window.removeEventListener("mousemove", mt), window.removeEventListener("mouseup", he), Xe()));
    }
    function K() {
      window.addEventListener("mousemove", mt), window.addEventListener("mouseup", he);
    }
    function tt() {
      return {
        source: "keyboard",
        simulator: ye,
        tileRenderer: f,
        tileLayersLength: r.length,
        heatFlowRangeLow: we,
        heatFlowRangeHigh: Ie,
        args: {}
      };
    }
    function nt() {
      return te || oe || ue || Ce;
    }
    function at(F) {
      const ae = {};
      return te && H.left != null && (ae.left = F - H.left), oe && H.right != null && (ae.right = F - H.right), ue && H.up != null && (ae.up = F - H.up), Ce && H.down != null && (ae.down = F - H.down), ae;
    }
    function ft(F, ae = performance.now()) {
      if (!f || !ye || F <= 0) return false;
      const Fe = at(ae);
      if (Object.keys(Fe).length === 0) return false;
      vr(f, false);
      const Ze = ri(f);
      if (Ze <= 0) return false;
      const { screenDx: yt, screenDy: Me } = Xp(Fe, F, t);
      return yt === 0 && Me === 0 ? false : (f.panBy(yt / Ze, Me / Ze), At(), Xe(), true);
    }
    function Et(F) {
      if (!nt() || !f || !ye) {
        fe = null, Se = 0;
        return;
      }
      fe = requestAnimationFrame(Et);
      const ae = Se;
      Se = F, !(ae <= 0) && ft(Math.min((F - ae) / 1e3, 0.05), F);
    }
    function V() {
      typeof window > "u" || fe === null && (Se = 0, fe = requestAnimationFrame(Et));
    }
    function ve() {
      fe !== null && typeof window < "u" && (cancelAnimationFrame(fe), fe = null), Se = 0;
    }
    function Le(F) {
      Qt();
      const ae = performance.now();
      H[F] = ae, ft(1 / 60, ae), V();
    }
    function Ue(F) {
      delete H[F], nt() || ve();
    }
    function Je(F) {
      W.indexOf(F) < 0 && W.push(F), Oe === null && (Oe = setInterval(it, J));
    }
    function ut(F) {
      F === null ? W = [] : W.indexOf(F) >= 0 && W.splice(W.indexOf(F), 1), W.length === 0 && Oe !== null && (clearInterval(Oe), Oe = null);
    }
    function it() {
      if (!f || !ye) return;
      const F = tt();
      be && $t.dispatch("view.zoom-in", F), Pe && $t.dispatch("view.zoom-out", F);
    }
    function At() {
      const F = f == null ? void 0 : f.viewport;
      if (!F) return;
      const ae = `${F.panX},${F.panY},${F.zoom},${F.screenWidth},${F.screenHeight},${F.screenZoomFactor}`;
      if (ae === qe) return;
      qe = ae;
      const Fe = f ? ri(f) : 0;
      Fe > 0 && Y.setMapView(F.panX, F.panY, F.screenWidth / Fe, F.screenHeight / Fe), Y.bumpMapCameraRevision();
    }
    Tv(), kt(() => {
      Y.mapRevision, y && f && Xe();
    });
    async function Wt(F) {
      console.log("TileView.svelte: initialize:", "micropolisSimulator:", F), ye = F;
      const ae = F;
      if (hv(() => ae.ticks), !ye || !c) return;
      if (b && f) {
        console.log("TileView.svelte: initialize skipped (already initialized)"), U();
        return;
      }
      if (c == null) {
        console.log("TileView.svelte: initialize: canvasGL is null!");
        return;
      }
      const Fe = new URLSearchParams(location.search).get("renderer"), Ze = Fe ? [
        Fe,
        "canvas"
      ] : [
        "webgpu",
        "canvas"
      ], yt = new URLSearchParams(location.search), Me = (Ve, Dt) => {
        if (!yt.has(Ve)) return Dt;
        const Ut = yt.get(Ve);
        return Ut !== "0" && Ut !== "off" && Ut !== "false";
      }, cn = Me("pointer", true), Qe = Me("ghost", false);
      E = Me("ants", true);
      const Yt = bu(c, {
        prefer: Ze
      });
      if (Yt == null) {
        console.log("TileView.svelte: initialize: no supported renderer backend!");
        return;
      }
      h = Yt.backend, d = Yt.webglContext, console.log(`TileView.svelte: using ${h} tile renderer`);
      const wt = ye.micropolisengine;
      if (!wt) return;
      const De = Yt.renderer;
      if (await De.initialize(c, Yt.context, ye.mapData, ye.mopData, wt.WORLD_W, wt.WORLD_H, i, o, r), f = De, De.zoomMin = 1 / 64, O(C, cn && De instanceof gr, true), $t.setDefaultContext({
        simulator: ye,
        tileRenderer: De
      }), De instanceof gr && (De.onNeedsRender = () => Xe(), Qe)) {
        const Ve = Math.floor(wt.WORLD_W / 2), Dt = Math.floor(wt.WORLD_H / 2);
        gn = [
          {
            tileX: Ve + 3,
            tileY: Dt - 1,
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
      if (y = true, f.panTo(wt.WORLD_W * 0.5, wt.WORLD_H * 0.5), f.zoomTo(1), f.tileLayer = 0, ye.setTileSet(cp()), Y.registerEarthquake((Ve) => yn(Ve)), Y.registerMapCamera({
        get: nn,
        set: en
      }), Y.registerMapPan((Ve, Dt, Ut) => {
        Ut ? dn(Ve, Dt) : (Qt(), f == null ? void 0 : f.panTo(Ve, Dt), Xe());
      }), typeof window < "u" && c.addEventListener("wheel", Fn, {
        passive: false
      }), b = true, U(), m(), typeof document < "u") {
        const Ve = () => {
          const Dt = document.hidden;
          ye && ye.setPaused(Dt), Dt || requestAnimationFrame(() => {
            U(), Xe();
          });
        };
        document.addEventListener("visibilitychange", Ve);
      }
      const Ne = c == null ? void 0 : c.parentElement;
      Ne && typeof ResizeObserver < "u" ? (Ye = new ResizeObserver((Ve) => {
        requestAnimationFrame(U);
      }), Ye.observe(Ne), console.log("TileView.svelte: ResizeObserver attached to parent."), requestAnimationFrame(U)) : (console.warn("TileView.svelte: ResizeObserver not supported or parentElement not found. Falling back to window resize."), typeof window < "u" && window.addEventListener("resize", Pr), requestAnimationFrame(U));
    }
    function Xe() {
      if (!(!y || !f || !ye) && ye.syncMapViews()) {
        f.mapData = ye.mapData, f.mopData = ye.mopData, f instanceof gr && zt(f);
        try {
          const F = kn();
          F && (f.panX += F[0], f.panY += F[1]), f.render(), F && (f.panX -= F[0], f.panY -= F[1]), At(), f instanceof gr && f.animating() && !R && (R = requestAnimationFrame(() => {
            R = 0, Xe();
          }));
        } catch (F) {
          console.warn("TileView.svelte: render failed:", F);
        }
      }
    }
    let st = 0, mn = 0, an = 0;
    function yn(F = 600) {
      st = performance.now(), mn = Bu(F), an || (an = requestAnimationFrame(ze));
    }
    function ze() {
      an = 0, Xe(), performance.now() - st < eo * 1e3 && (an = requestAnimationFrame(ze));
    }
    let wn = 0;
    function Qt() {
      wn && cancelAnimationFrame(wn), wn = 0;
    }
    function dn(F, ae) {
      if (!f) return;
      Qt();
      const Fe = f.panX, Ze = f.panY, yt = ri(f) || 1, Me = Math.hypot(F - Fe, ae - Ze) * yt / Math.max(1, Math.min(f.viewport.screenWidth, f.viewport.screenHeight)), cn = Math.max(350, Math.min(1400, 350 + 450 * Math.sqrt(Me))), Qe = performance.now(), Yt = () => {
        if (!f) return;
        const wt = Math.min(1, (performance.now() - Qe) / cn), De = wt < 0.5 ? 4 * wt * wt * wt : 1 - (-2 * wt + 2) ** 3 / 2;
        f.panTo(Fe + (F - Fe) * De, Ze + (ae - Ze) * De), Xe(), wn = wt < 1 ? requestAnimationFrame(Yt) : 0;
      };
      wn = requestAnimationFrame(Yt);
    }
    function kn() {
      if (!st || !f) return null;
      const F = (performance.now() - st) / 1e3;
      if (F >= eo) return st = 0, null;
      const ae = ri(f), Fe = $u(F, mn);
      return ae <= 0 || !Fe ? null : [
        Fe[0] / ae,
        Fe[1] / ae
      ];
    }
    let gn = [], On = [];
    function xn(F, ae = []) {
      gn = F, On = ae, Xe();
    }
    function Ar() {
      return l(C);
    }
    let fn = false;
    function gt(F) {
      fn = F, Xe();
    }
    function ke() {
      return f instanceof gr;
    }
    function zt(F) {
      var _a2;
      const ae = F.overlays;
      ae.sprites = tv(Zi(), {
        worldPixelToDevice: (Qe, Yt) => F.worldPixelToDevice(Qe, Yt),
        devicePixelsPerTile: () => F.devicePixelsPerTile(),
        tileWidth: i
      });
      const Fe = gn.map((Qe) => ({
        march: 8,
        ...Qe
      })), Ze = Mt.hoverTile, yt = Mt.activeToolId;
      if (Ze && !l(w)) {
        const Qe = Js(Ze[0], Ze[1], yt), wt = (((_a2 = rs[yt]) == null ? void 0 : _a2.cost) ?? 0) > Y.totalFunds ? Kh : {};
        ae.tileCursors = [
          ...Fe,
          {
            tileX: Qe.x,
            tileY: Qe.y,
            tilesW: Qe.w,
            tilesH: Qe.h,
            tool: yt,
            pressed: T,
            ...T ? {
              throb: 1
            } : {},
            ...E ? {
              march: 8
            } : {},
            ...wt
          }
        ];
      } else ae.tileCursors = Fe;
      const Me = F.backingStoreScale(), cn = On.map((Qe) => ({
        ...Qe,
        x: Qe.x * Me,
        y: Qe.y * Me
      }));
      ae.pointers = l(C) && Ze && !fn ? [
        ...cn,
        {
          x: de[0] * Me,
          y: de[1] * Me,
          shape: l(w) ? "hand" : "arrow"
        }
      ] : cn;
    }
    kt(() => {
      Zi(), lr(() => {
        f instanceof gr && Xe();
      });
    });
    function nn() {
      return f ? {
        panX: f.panX,
        panY: f.panY,
        zoom: f.zoom
      } : null;
    }
    function en(F) {
      f && (f.zoomTo(F.zoom), f.panTo(F.panX, F.panY), Xe());
    }
    function Pi() {
      return f && vr(f, false), (f == null ? void 0 : f.viewport) ?? null;
    }
    function U() {
      if (!c || !f) return;
      const F = c.getBoundingClientRect(), ae = F.width, Fe = F.height, Ze = window.devicePixelRatio || 1, yt = Math.round(ae * Ze), Me = Math.round(Fe * Ze);
      if (c.width !== yt || c.height !== Me || yt < 100 || Me < 100) {
        const cn = Math.max(yt, 100), Qe = Math.max(Me, 100);
        if (c.width = cn, c.height = Qe, console.log(`TileView.svelte: Resized canvas drawing buffer to ${c.width}x${c.height}`), d && d.viewport(0, 0, c.width, c.height), h === "canvas") {
          const wt = c.getContext("2d");
          wt && (f.context = wt);
        }
        const Yt = ae > 0 ? c.width / ae : Ze;
        f.setScreenSize(ae, Fe, Yt, true), Xe();
      } else {
        const cn = ae > 0 ? c.width / ae : Ze;
        f.setScreenSize(ae, Fe, cn, true), Xe();
      }
    }
    function Q(F) {
      de = Ke(F), M = F.ctrlKey, F.shiftKey !== l(re) && O(re, F.shiftKey, true), f != null && (vr(f, false), j = f.viewport.screenToWorldTile(de), Mt.setHoverTile(j));
    }
    function Te(F, ae) {
      if (!(ye == null ? void 0 : ye.micropolis)) return;
      x || (D = [
        Math.floor(F),
        Math.floor(ae)
      ]);
      const [Fe, Ze] = q(Math.floor(F), Math.floor(ae));
      if ((x == null ? void 0 : x[0]) === Fe && x[1] === Ze) return;
      const yt = Mt.activeToolId, Me = x ? Am(x, [
        Fe,
        Ze
      ], dm(yt)) : [
        [
          Fe,
          Ze
        ]
      ];
      if (x = [
        Fe,
        Ze
      ], !Me.length) return;
      const cn = ye;
      (async () => {
        let Qe = false, Yt = null;
        for (const [wt, De] of Me) {
          const Ne = await $t.dispatch("tool.apply", {
            source: "pointer",
            simulator: cn,
            tileRenderer: f,
            args: {
              tool: yt,
              x: wt,
              y: De
            }
          });
          Ne.message ? Yt = Ne.message : Ne.handled !== false && (Qe = true);
        }
        Mt.setLastToolFeedback(Qe ? null : Yt), Qe ? Sm(yt) : Yt && Cu(), Y.poke.bumpMap();
      })();
    }
    function He(F) {
      return F === 1 || F === 2 && !e.onpie;
    }
    function $e(F) {
      return l(re) || He(F.button) || F.button === 0 && F.shiftKey;
    }
    function Re(F) {
      if (f) {
        if (Qt(), Q(F), F.button === 2 && e.onpie && !F.shiftKey) {
          F.preventDefault(), e.onpie(F.clientX, F.clientY);
          return;
        }
        if ($e(F)) {
          F.preventDefault(), vr(f, false), O(w, true), O(_, F.button, true), G = de, f.panX, f.panY, S = f.viewport.screenToWorldTile(de), K();
          return;
        }
        F.button === 0 && (x = null, g = true, T = true, Te(j[0], j[1]), Xe());
      }
    }
    function vt(F) {
      f && (Q(F), !l(w) && (g && F.buttons & 1 && (Te(j[0], j[1]), Vt()), f instanceof gr && Xe()));
    }
    function lt(F) {
      l(w) && he(F), F.button === 0 && (g = false, T = false, x = null, Xe());
    }
    function rn(F) {
      if (!ye || !ye.micropolis || !f || !ye) return;
      const ae = F.key;
      if (ae === "Shift" && O(re, true), ae === "Control" && (M = true), ae.length === 1 && !F.ctrlKey && !F.metaKey && !F.altKey) {
        const Fe = am[ae.toLowerCase()];
        if (Fe) {
          Mt.setActiveTool(Fe);
          return;
        }
      }
      switch (ae) {
        case " ":
          F.preventDefault(), $t.dispatchShortcut(yc(F), sn(F));
          break;
        case "ArrowLeft":
          te || (te = true, Le("left"));
          break;
        case "ArrowRight":
          oe || (oe = true, Le("right"));
          break;
        case "ArrowUp":
          ue || (ue = true, Le("up"));
          break;
        case "ArrowDown":
          Ce || (Ce = true, Le("down"));
          break;
        case ",":
          be || (be = true, $t.dispatch("view.zoom-in", tt()), Je(ae));
          break;
        case ".":
          Pe || (Pe = true, $t.dispatch("view.zoom-out", tt()), Je(ae));
          break;
        case "+":
          F.preventDefault(), $t.dispatch("tile-layer.next", sn(F));
          break;
        case "_":
          F.preventDefault(), $t.dispatch("tile-layer.previous", sn(F));
          break;
        default:
          $t.dispatchShortcut(yc(F), sn(F));
          break;
      }
    }
    function sn(F, ae = {}) {
      return {
        source: "keyboard",
        event: F,
        target: F.target,
        simulator: ye,
        tileRenderer: f,
        tileLayersLength: r.length,
        heatFlowRangeLow: we,
        heatFlowRangeHigh: Ie,
        args: ae
      };
    }
    function Rn(F) {
      const ae = F.key;
      switch (ae === "Shift" && O(re, false), ae === "Control" && (M = false), ae) {
        case "ArrowLeft":
          te = false, Ue("left");
          break;
        case "ArrowRight":
          oe = false, Ue("right");
          break;
        case "ArrowDown":
          Ce = false, Ue("down");
          break;
        case "ArrowUp":
          ue = false, Ue("up");
          break;
        case ",":
          be = false, ut(ae);
          break;
        case ".":
          Pe = false, ut(ae);
          break;
      }
    }
    function Fn(F) {
      if (!f || !ye) return;
      F.preventDefault(), F.stopPropagation();
      const Fe = 1 + (F.deltaY > 0 ? -_e : _e);
      f.zoomBy(Fe), ye.render();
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
        const { alpha: ae, beta: Fe, gamma: Ze } = F.rotationRate;
        console.log(`TileView: handleDeviceMotion: event: ${F} alpha: ${ae} beta: ${Fe} gamma: ${Ze}`);
      }
    }
    Er(() => {
      if (console.log("TileView.svelte: onMount"), typeof window < "u" && (window.addEventListener("devicemotion", qt, false), c)) {
        const F = c;
        F.addEventListener("mouseenter", () => {
          F.focus();
        });
      }
    }), nl(() => {
      if (console.log("TileView.svelte: onDestroy"), ut(null), ve(), typeof window < "u") {
        if (window.removeEventListener("mousemove", mt), window.removeEventListener("mouseup", he), window.removeEventListener("devicemotion", qt), c) {
          const F = c;
          F.removeEventListener("wheel", Fn), F.removeEventListener("mouseenter", () => {
            F.focus();
          });
        }
        window.removeEventListener("resize", Pr);
      }
      b = false, y = false, f = null, Ye && (Ye.disconnect(), console.log("TileView.svelte: ResizeObserver disconnected."));
    });
    function Pr() {
      requestAnimationFrame(U);
    }
    var Yr = {
      initialize: Wt,
      render: Xe,
      shake: yn,
      setRemoteCursors: xn,
      drawsPointer: Ar,
      liftPointer: gt,
      drawsOverlays: ke,
      getView: nn,
      setView: en,
      getMapViewport: Pi,
      trackMouse: Q,
      onmousedown: Re,
      onmousemove: vt,
      onmouseup: lt,
      onkeydown: rn,
      onkeyup: Rn,
      onwheel: Fn,
      setTileSet: jt,
      setTileLayer: ln,
      refocusCanvas: m
    }, bn = Mv();
    let qr;
    return pn(bn, (F) => c = F, () => c), le((F) => qr = Lt(bn, "", qr, F), [
      () => ({
        cursor: l(C) ? "none" : fm(Mt.activeToolId, l(w), l(re))
      })
    ]), ce("mousedown", bn, Re), ce("mousemove", bn, vt), ce("mouseup", bn, lt), ce("keydown", bn, rn), ce("keyup", bn, Rn), Gn("mouseleave", bn, () => {
      l(w) || (g = false, T = false, x = null, Mt.setHoverTile(null), Xe());
    }), ce("contextmenu", bn, (F) => F.preventDefault()), z(n, bn), Tt(Yr);
  }
  Zt([
    "mousedown",
    "mousemove",
    "mouseup",
    "keydown",
    "keyup",
    "contextmenu"
  ]);
  const Da = "micropolis-tools-shown", Ua = "micropolis-tools-width", yr = 96, Wu = 360;
  function Rv() {
    var _a2;
    try {
      return ((_a2 = globalThis.localStorage) == null ? void 0 : _a2.getItem(Da)) !== "0";
    } catch {
      return true;
    }
  }
  function Iv() {
    var _a2;
    try {
      const n = Number((_a2 = globalThis.localStorage) == null ? void 0 : _a2.getItem(Ua));
      return Number.isFinite(n) && n > 0 ? Math.max(yr, Math.min(Wu, n)) : null;
    } catch {
      return null;
    }
  }
  const Gt = Ot({
    shown: Rv(),
    width: Iv()
  });
  function ii(n) {
    Gt.width = n === null ? null : Math.round(Math.max(yr, Math.min(Wu, n)));
    try {
      Gt.width === null ? localStorage.removeItem(Ua) : localStorage.setItem(Ua, String(Gt.width));
    } catch {
    }
  }
  function Ds() {
    Gt.shown = !Gt.shown;
    try {
      Gt.shown ? localStorage.removeItem(Da) : localStorage.setItem(Da, "0");
    } catch {
    }
  }
  let zu = null;
  function Ac(n) {
    zu = n;
  }
  function Pc(n, e) {
    zu == null ? void 0 : zu(n, e);
  }
  var Lv = ne('<span class="ghost svelte-1r4g0cb" aria-hidden="true"> </span>'), Ov = ne('<span class="afterimage svelte-1r4g0cb" data-part="afterimage"><!> <span class="now svelte-1r4g0cb"> </span></span>');
  function Ba(n, e) {
    xt(e, true);
    let t = _t(e, "ghosts", 19, () => []), r = _t(e, "linger", 3, 240), i = X(Ot([])), o = X(0), c = null, d = 0;
    kt(() => {
      const _ = e.value, S = t();
      if (c !== null && c !== _) {
        const g = performance.now(), T = [
          c,
          ...S
        ].filter((E) => E !== _), C = lr(() => l(i).filter((E) => g - E.at < r()));
        O(i, [
          ...C,
          ...T.map((E) => ({
            text: E,
            at: g,
            id: d++
          }))
        ], true);
      }
      c = _;
    }), kt(() => {
      if (!l(i).length) return;
      let _ = requestAnimationFrame(function S(g) {
        O(o, g, true), l(i).some((T) => g - T.at < r()) ? _ = requestAnimationFrame(S) : O(i, [], true);
      });
      return () => cancelAnimationFrame(_);
    });
    const h = (_) => Math.max(0, 1 - (l(o) - _.at) / r());
    var f = Ov(), b = L(f);
    ot(b, 17, () => l(i), (_) => _.id, (_, S) => {
      var g = Lv();
      let T;
      var C = L(g, true);
      P(g), le((E) => {
        T = Lt(g, "", T, E), se(C, l(S).text);
      }, [
        () => ({
          "--fade": h(l(S))
        })
      ]), z(_, g);
    });
    var y = I(b, 2), w = L(y, true);
    P(y), P(f), le(() => se(w, e.value)), z(n, f), Tt();
  }
  var Fv = ne('<span class="date svelte-12d2vi7" data-part="date"><!> <!></span>');
  function Nv(n, e) {
    xt(e, true);
    let t = _t(e, "monthNames", 3, Hp), r = _t(e, "linger", 3, 240), i = null;
    const o = ie(() => {
      const b = {
        month: e.month,
        year: e.year
      }, y = i ? Vp(i, b) : {
        months: [],
        years: []
      };
      return i = b, y;
    }), c = (b) => t()[(b % 12 + 12) % 12] ?? "";
    var d = Fv(), h = L(d);
    {
      let b = ie(() => c(e.month)), y = ie(() => l(o).months.map(c));
      Ba(h, {
        get value() {
          return l(b);
        },
        get ghosts() {
          return l(y);
        },
        get linger() {
          return r();
        }
      });
    }
    var f = I(h, 2);
    {
      let b = ie(() => String(e.year)), y = ie(() => l(o).years.map(String));
      Ba(f, {
        get value() {
          return l(b);
        },
        get ghosts() {
          return l(y);
        },
        get linger() {
          return r();
        }
      });
    }
    P(d), z(n, d), Tt();
  }
  var Dv = ne('<div class="gauge svelte-14mg002" role="meter"><div class="track svelte-14mg002"><div class="bar svelte-14mg002"></div> <div class="zero svelte-14mg002"></div></div> <span class="key svelte-14mg002"> </span></div>'), Uv = ne('<div data-panel-body="demand"></div>');
  function Hu(n, e) {
    xt(e, true);
    let t = _t(e, "compact", 3, false);
    const r = ie(() => {
      var _a2, _b2;
      Y.demandR, Y.demandC, Y.demandI, Y.cityTime;
      const d = ((_b2 = (_a2 = Y.attachedSimulator) == null ? void 0 : _a2.micropolis) == null ? void 0 : _b2.getDemands()) ?? {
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
    ot(i, 21, () => l(r), (c) => c.key, (c, d) => {
      var h = Dv();
      ge(h, "aria-valuemin", -100), ge(h, "aria-valuemax", 100);
      var f = L(h), b = L(f);
      let y;
      Mn(2), P(f);
      var w = I(f, 2), _ = L(w, true);
      P(w), P(h), le((S, g) => {
        ge(h, "aria-label", `${l(d).name ?? ""} demand`), ge(h, "aria-valuenow", S), y = Lt(b, "", y, g), se(_, l(d).key);
      }, [
        () => Math.round(l(d).value * 100),
        () => ({
          background: l(d).colour,
          height: `${Math.abs(l(d).value) * 50}%`,
          bottom: l(d).value >= 0 ? "50%" : `${50 - Math.abs(l(d).value) * 50}%`
        })
      ]), z(c, h);
    }), P(i), le(() => o = dt(i, 1, "demand svelte-14mg002", null, o, {
      compact: t()
    })), z(n, i), Tt();
  }
  const to = Ot({
    open: false
  });
  function Vu() {
    to.open = !to.open;
  }
  var Bv = ne('<div class="hud-feedback svelte-15fxgtu"> </div>'), $v = ne('<div data-shake="" aria-live="polite"><div class="hud-row hud-row-primary svelte-15fxgtu"><span class="hud-funds svelte-15fxgtu"><!></span> <span class="hud-date svelte-15fxgtu"><!> </span></div> <div class="hud-row hud-meta svelte-15fxgtu"><span class="hud-rci svelte-15fxgtu"><!></span> <span class="hud-tax svelte-15fxgtu"> </span> <span> </span> <button type="button" class="hud-help svelte-15fxgtu" title="Keys and help (?)" aria-label="Keys and help">?</button></div> <!></div>');
  function Wv(n, e) {
    xt(e, true);
    const t = ie(() => Y.totalFunds), r = ie(() => `${Y.cityMonth}/${Y.cityYear} \xB7 ${Y.cityName || "Micropolis"}`), i = ie(() => Y.simPaused ? "Paused" : Si(Y.speedId).label), o = ie(() => `Tax ${Y.cityTax}%`);
    let c = X(null), d = X(null), h = X(false);
    const f = (te, oe) => {
      const ue = oe == null ? void 0 : oe.getBoundingClientRect();
      return !!ue && te.clientX >= ue.left && te.clientX <= ue.right && te.clientY >= ue.top && te.clientY <= ue.bottom;
    };
    kt(() => {
      const te = (oe) => {
        O(h, f(oe, l(c)) && !f(oe, l(d)), true);
      };
      return addEventListener("pointermove", te, {
        passive: true
      }), () => removeEventListener("pointermove", te);
    });
    var b = $v();
    let y;
    var w = L(b), _ = L(w), S = L(_);
    {
      let te = ie(() => `$${l(t).toLocaleString()}`);
      Ba(S, {
        get value() {
          return l(te);
        }
      });
    }
    P(_);
    var g = I(_, 2), T = L(g);
    Nv(T, {
      get month() {
        return Y.cityMonth;
      },
      get year() {
        return Y.cityYear;
      }
    });
    var C = I(T);
    P(g), P(w);
    var E = I(w, 2), R = L(E), x = L(R);
    Hu(x, {
      compact: true
    }), P(R);
    var M = I(R, 2), D = L(M, true);
    P(M);
    var q = I(M, 2);
    let $;
    var re = L(q, true);
    P(q);
    var de = I(q, 2);
    pn(de, (te) => O(d, te), () => l(d)), P(E);
    var j = I(E, 2);
    {
      var G = (te) => {
        var oe = Bv(), ue = L(oe, true);
        P(oe), le(() => se(ue, Mt.lastToolFeedback)), z(te, oe);
      };
      Ae(j, (te) => {
        Mt.lastToolFeedback && te(G);
      });
    }
    P(b), pn(b, (te) => O(c, te), () => l(c)), le(() => {
      y = dt(b, 1, "game-hud svelte-15fxgtu", null, y, {
        "beside-toggle": !Gt.shown,
        "see-through": l(h)
      }), ge(g, "title", l(r)), se(C, ` \xB7 ${(Y.cityName || "Micropolis") ?? ""}`), se(D, l(o)), $ = dt(q, 1, "hud-speed svelte-15fxgtu", null, $, {
        paused: Y.simPaused
      }), se(re, l(i));
    }), ce("click", de, function(...te) {
      Vu == null ? void 0 : Vu.apply(this, te);
    }), z(n, b), Tt();
  }
  Zt([
    "click"
  ]);
  const zv = [
    {
      title: "Tools",
      rows: sl.flatMap((n) => n.tools.filter((e) => e.shortcut).map((e) => ({
        keys: e.shortcut,
        action: Tu(e)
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
  var Hv = ne('<div class="help-row svelte-11f9ikf"><dt class="svelte-11f9ikf"><kbd class="svelte-11f9ikf"> </kbd></dt> <dd class="svelte-11f9ikf"> </dd></div>'), Vv = ne('<section class="help-section svelte-11f9ikf"><h3 class="svelte-11f9ikf"> </h3> <dl class="help-list svelte-11f9ikf"></dl></section>'), Yv = ne('<div class="help-backdrop svelte-11f9ikf" role="presentation"></div> <div class="help-modal svelte-11f9ikf" role="dialog" aria-labelledby="help-title" aria-modal="true"><header class="help-header svelte-11f9ikf"><h2 id="help-title" class="svelte-11f9ikf">Keyboard shortcuts</h2> <button type="button" class="help-close svelte-11f9ikf" aria-label="Close help">\xD7</button></header> <div class="help-body svelte-11f9ikf"></div> <section class="help-section help-more svelte-11f9ikf"><h3 class="svelte-11f9ikf">Read more</h3> <ul class="svelte-11f9ikf"><li><a href="/guide.html" target="_blank" rel="noopener" class="svelte-11f9ikf">Playing Micropolis</a>: this screen, its panels and keys</li> <li><a href="/manual/tutorial.html" target="_blank" rel="noopener" class="svelte-11f9ikf">Tutorial</a>: build a city step by step</li> <li><a href="/manual/reference.html" target="_blank" rel="noopener" class="svelte-11f9ikf">Reference</a>: every tool, window and menu</li> <li><a href="/manual/inside.html" target="_blank" rel="noopener" class="svelte-11f9ikf">Inside the simulator</a>: how the city works</li> <li><a href="/manual/index.html" target="_blank" rel="noopener" class="svelte-11f9ikf">The whole manual</a></li> <li><a href="/about.html" target="_blank" rel="noopener" class="svelte-11f9ikf">About Micropolis</a></li></ul></section> <p class="help-footer svelte-11f9ikf">Micropolis in WebAssembly \u2014 classic SimCity lineage, ported by Don Hopkins. <a href="https://github.com/SimHacker/MicropolisCore" target="_blank" rel="noopener noreferrer" class="svelte-11f9ikf">GitHub</a></p></div>', 1);
  function qv(n, e) {
    xt(e, true);
    const t = ie(() => to.open);
    function r() {
      to.open = false;
    }
    const i = Vu;
    function o(f) {
      return f.key === "?" || f.key === "/" && f.shiftKey;
    }
    Er(() => {
      const f = (b) => {
        if (o(b)) {
          b.preventDefault(), b.stopImmediatePropagation(), i();
          return;
        }
        if (l(t)) {
          if (b.key === "Escape") {
            b.preventDefault(), b.stopImmediatePropagation(), r();
            return;
          }
          b.stopImmediatePropagation();
        }
      };
      return window.addEventListener("keydown", f, true), () => window.removeEventListener("keydown", f, true);
    });
    var c = Ln(), d = ct(c);
    {
      var h = (f) => {
        var b = Yv(), y = ct(b), w = I(y, 2), _ = L(w), S = I(L(_), 2);
        P(_);
        var g = I(_, 2);
        ot(g, 21, () => zv, (T) => T.title, (T, C) => {
          var E = Vv(), R = L(E), x = L(R, true);
          P(R);
          var M = I(R, 2);
          ot(M, 21, () => l(C).rows, (D) => D.keys + D.action, (D, q) => {
            var $ = Hv(), re = L($), de = L(re), j = L(de, true);
            P(de), P(re);
            var G = I(re, 2), te = L(G, true);
            P(G), P($), le(() => {
              se(j, l(q).keys), se(te, l(q).action);
            }), z(D, $);
          }), P(M), P(E), le(() => se(x, l(C).title)), z(T, E);
        }), P(g), Mn(4), P(w), ce("click", y, r), ce("click", S, r), z(f, b);
      };
      Ae(d, (f) => {
        l(t) && f(h);
      });
    }
    z(n, c), Tt();
  }
  Zt([
    "click"
  ]);
  const hn = "center", Cn = (n) => (n % 360 + 360) % 360, ml = (n, e) => Cn(Math.atan2(n, -e) * 180 / Math.PI), Yu = (n) => {
    const e = n * Math.PI / 180;
    return {
      x: Math.sin(e),
      y: -Math.cos(e)
    };
  }, Nr = (n, e) => {
    const t = Math.abs(Cn(n) - Cn(e));
    return t > 180 ? 360 - t : t;
  }, $a = 1e-9, qu = (n, e) => n.subtend >= 360 || Nr(e, n.direction) <= n.subtend / 2 + $a, ju = (n, e) => e.inner ?? n.center.radius, jv = (n, e, t) => t >= ju(n, e) && (e.outer == null || t < e.outer);
  function Gv(n, e, t) {
    const r = Math.hypot(e, t);
    if (r < n.center.radius) return n.center.target ? hn : null;
    const i = ml(e, t);
    let o = null;
    for (const c of n.slices) c.enabled === false || !jv(n, c, r) || !qu(c, i) || (!o || Nr(i, c.direction) < Nr(i, o.direction) - $a || Math.abs(Nr(i, c.direction) - Nr(i, o.direction)) <= $a && (c.ring ?? 0) < (o.ring ?? 0)) && (o = c);
    return (o == null ? void 0 : o.id) ?? null;
  }
  function Mc(n, e, t) {
    for (let r = n.length - 1; r >= 0; r--) {
      const i = n[r];
      if (e >= i.x && e < i.x + i.w && t >= i.y && t < i.y + i.h) return i.id;
    }
    return null;
  }
  function Wa(n, e, t) {
    const r = n.slices.filter((c) => c.enabled !== false);
    if (!r.length) return null;
    const i = Math.min(...r.map((c) => c.ring ?? 0));
    let o = null;
    for (const c of r) (c.ring ?? 0) !== i || !qu(c, e) || (!o || Nr(e, c.direction) < Nr(e, o.direction)) && (o = c);
    return (o == null ? void 0 : o.id) ?? null;
  }
  function Cc(n, e, t) {
    const r = ju(n, e), i = e.outer ?? t, o = (y) => +y.toFixed(3);
    if (e.subtend >= 360) {
      const y = (w) => `M ${o(w)} 0 A ${o(w)} ${o(w)} 0 1 1 ${o(-w)} 0 A ${o(w)} ${o(w)} 0 1 1 ${o(w)} 0 Z`;
      return r > 0 ? `${y(i)} ${y(r)}` : y(i);
    }
    const c = e.direction - e.subtend / 2, d = e.direction + e.subtend / 2, h = (y, w) => {
      const _ = Yu(y);
      return `${o(_.x * w)} ${o(_.y * w)}`;
    }, f = e.subtend > 180 ? 1 : 0, b = r > 0 ? `L ${h(d, r)} A ${o(r)} ${o(r)} 0 ${f} 0 ${h(c, r)}` : "L 0 0";
    return `M ${h(c, i)} A ${o(i)} ${o(i)} 0 ${f} 1 ${h(d, i)} ${b} Z`;
  }
  function Gu(n) {
    const { count: e, first: t = 0, clockwise: r = true, gap: i = 0, inner: o, outer: c, ring: d } = n;
    if (!(e >= 1)) return [];
    const h = 360 / e, f = n.prefix ?? (d ? `r${d}s` : "s");
    return Array.from({
      length: e
    }, (b, y) => {
      var _a2;
      const w = {
        id: ((_a2 = n.ids) == null ? void 0 : _a2[y]) ?? `${f}${y}`,
        direction: Cn(t + (r ? 1 : -1) * y * h),
        subtend: Math.max(0, h - i)
      };
      return o !== void 0 && (w.inner = o), c !== void 0 && (w.outer = c), d !== void 0 && (w.ring = d), w;
    });
  }
  function Xv(n, e = {}) {
    const t = [
      ...n
    ].map((o) => ({
      ...o,
      direction: Cn(o.direction)
    })).sort((o, c) => o.direction - c.direction), r = t.length, i = e.gap ?? 0;
    return t.map((o, c) => {
      const d = t[(c + r - 1) % r].direction, h = t[(c + 1) % r].direction, f = r === 1 ? 180 : Cn(o.direction - d) / 2, b = r === 1 ? 180 : Cn(h - o.direction) / 2, y = {
        id: o.id,
        direction: Cn(o.direction + (b - f) / 2),
        subtend: Math.max(0, f + b - i)
      };
      return e.inner !== void 0 && (y.inner = e.inner), e.outer !== void 0 && (y.outer = e.outer), e.ring !== void 0 && (y.ring = e.ring), y;
    });
  }
  const ra = 10;
  function Kv(n, e, t = false, r = {}) {
    const i = Cn(n), o = Yu(i), c = i <= ra || i >= 360 - ra, d = Math.abs(i - 180) <= ra;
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
    const f = i < 180, b = Math.abs(i - 90) <= 22.5 || Math.abs(i - 270) <= 22.5, y = i < 90 || i > 270, w = r.justify === "away" ? b ? "middle" : y ? "bottom" : "top" : "first", _ = r.flow === "away" ? f ? "right" : "left" : w === "bottom" ? "up" : "down";
    return {
      ...h,
      anchor: f ? "start" : "end",
      baseline: "middle",
      justify: w,
      flow: _
    };
  }
  function Jv(n, e, t = {}) {
    if (!n.length) return Gu({
      ...t,
      count: e.length,
      ids: e
    });
    const r = [
      ...n
    ].map((S) => ({
      ...S,
      direction: Cn(S.direction)
    })).sort((S, g) => S.direction - g.direction), i = r.map((S, g) => {
      const T = r[(g + 1) % r.length], C = r.length === 1 ? 360 : Cn(T.direction - S.direction) || 360;
      return {
        from: S.direction,
        size: C,
        count: 0,
        share: 0
      };
    }), o = i.reduce((S, g) => S + g.size, 0);
    for (const S of i) S.share = e.length * S.size / o, S.count = Math.floor(S.share);
    let c = e.length - i.reduce((S, g) => S + g.count, 0);
    for (const S of [
      ...i
    ].sort((g, T) => T.share - T.count - (g.share - g.count))) {
      if (c-- <= 0) break;
      S.count++;
    }
    const d = r.map((S) => ({
      ...S,
      pinned: true
    }));
    let h = 0;
    for (const S of i) for (let g = 1; g <= S.count; g++) d.push({
      id: e[h++],
      direction: Cn(S.from + S.size * g / (S.count + 1)),
      pinned: false
    });
    d.sort((S, g) => S.direction - g.direction);
    const f = d.length;
    if (f === 1) return Xv(d, t);
    const b = (S) => Cn(d[(S + 1) % f].direction - d[S].direction) || 360, y = d.map((S, g) => b(g) / 2), w = d.map((S, g) => b((g + f - 1) % f) / 2);
    d.forEach((S, g) => {
      if (!S.pinned) return;
      const T = Math.min(w[g], y[g]);
      w[g] = y[g] = T, y[(g + f - 1) % f] = b((g + f - 1) % f) - T, w[(g + 1) % f] = b(g) - T;
    });
    const _ = t.gap ?? 0;
    return d.map((S, g) => {
      const T = S.direction - w[g], C = S.direction + y[g], E = {
        id: S.id,
        direction: Cn((T + C) / 2),
        subtend: Math.max(0, C - T - _)
      };
      return t.inner !== void 0 && (E.inner = t.inner), t.outer !== void 0 && (E.outer = t.outer), t.ring !== void 0 && (E.ring = t.ring), E;
    });
  }
  const Zv = 12;
  function Vi(n, e = []) {
    const t = n.count ?? e.length, r = n.evenify === false ? 0 : n.evenify === true || n.evenify === void 0 ? Zv : n.evenify, i = t % 2 === 1 && t + 1 <= r ? t + 1 : t, o = Gu({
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
  const Rc = (n) => !!n && n.kind !== "linear";
  function An(n, e) {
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
  const Yi = "back";
  function Qv(n, e, t = "Back") {
    if (n.keepShape) return n;
    const r = n.shape.slices.map((d) => n.items[d.id]).filter((d) => !!d), i = r.map((d, h) => `i${h}`), o = Jv([
      {
        id: Yi,
        direction: e + 180
      }
    ], i), c = {
      [Yi]: {
        label: t,
        action: Yi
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
  const Ic = {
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
  function Lc(n) {
    return n ? Object.keys(Ic).filter((e) => n[e]).map((e) => `${Ic[e]}:${n[e]}`).join(";") : "";
  }
  const ey = {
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
  class ty {
    constructor(e, t = {}) {
      this.pie = e, this.phase = "closed", this.current = null, this.targets = [], this.x = 0, this.y = 0, this.movedAt = 0, this.furthest = 0, this.sx = 0, this.sy = 0, this.visible = false, this.restX = 0, this.restY = 0, this.nudged = 0, this.policy = {
        ...ey,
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
      const t = (_a2 = An(this.pie, e)) == null ? void 0 : _a2.pull;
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
      this.current = Wa(this.pie.shape, e) ?? this.current, this.current !== r && (this.nudged = 0), this.visible = true, this.clock(t);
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
      if (this.pie.linear) return Mc(this.targets, this.x, this.y);
      const e = this.pie.shape, t = () => Math.hypot(this.sx, this.sy) >= this.policy.minMotion ? Wa(e, ml(this.sx, this.sy)) : this.current;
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
      return Mc(this.targets, this.x, this.y) ?? Gv(this.pie.shape, this.x, this.y);
    }
    choosable(e) {
      if (e === null) return false;
      if (e === hn) return !!this.pie.shape.center.target;
      const t = An(this.pie, e);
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
      const t = An(this.pie, e);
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
  var ny = ne('<span class="state svelte-aa7qmt" aria-hidden="true"> </span>'), ry = ne('<span class="mark svelte-aa7qmt" aria-hidden="true"> </span>'), iy = ne('<span tabindex="-1"><!> <!></span>'), sy = Kn('<circle class="shadow svelte-aa7qmt"></circle>'), oy = Kn("<path></path>"), ay = Kn('<path class="lit svelte-aa7qmt"></path>'), ly = Kn('<line class="edge svelte-aa7qmt"></line>'), cy = Kn("<line></line>"), uy = Kn('<line class="notch passed svelte-aa7qmt"></line>'), dy = ne("<div><!> <!></div>"), fy = ne('<span class="title svelte-aa7qmt"> </span>'), hy = ne("<span> </span>"), py = ne('<div role="menu"><svg width="2" height="2" viewBox="-1 -1 2 2" overflow="visible" aria-hidden="true" class="svelte-aa7qmt"><defs><radialGradient gradientUnits="userSpaceOnUse" cx="0" cy="0"><stop offset="0"></stop><stop></stop><stop offset="1" stop-opacity="0"></stop></radialGradient></defs><!><!><!><!><!><!><circle></circle></svg> <!> <!> <!> <span class="spoken svelte-aa7qmt" aria-live="assertive"> </span> <span class="spoken svelte-aa7qmt" aria-live="polite"> </span></div>'), my = Kn('<svg class="virtual-pointer svelte-aa7qmt" width="13" height="20" viewBox="0 0 13 20" aria-hidden="true"><path d="M1 1 L1 16 L5 12 L8 19 L10 18 L7 11 L12 11 Z" fill="#000" stroke="#fff" stroke-width="1.2" stroke-linejoin="round"></path></svg>'), gy = ne("<!>  <!>", 1);
  function gl(n, e) {
    xt(e, true);
    const t = (U, Q = Do, Te = Do, He = Do) => {
      const $e = ie(() => Q().radio ? "menuitemradio" : Q().checked !== void 0 ? "menuitemcheckbox" : "menuitem");
      var Re = iy(), vt = L(Re);
      {
        var lt = (jt) => {
          var ln = ny(), m = L(ln, true);
          P(ln), le(() => se(m, Q().radio ? Q().checked ? "\u25C9" : "\u25CB" : Q().checked ? "\u2611" : "\u2610")), z(jt, ln);
        };
        Ae(vt, (jt) => {
          l($e) !== "menuitem" && jt(lt);
        });
      }
      var rn = I(vt, 1, true), sn = I(rn);
      {
        var Rn = (jt) => {
          var ln = ry(), m = L(ln, true);
          P(ln), le((qt) => se(m, qt), [
            () => T(Q())
          ]), z(jt, ln);
        }, Fn = ie(() => T(Q()));
        Ae(sn, (jt) => {
          l(Fn) && jt(Rn);
        });
      }
      P(Re), le((jt, ln) => {
        dt(Re, 1, Cr([
          "label",
          {
            entry: He(),
            current: l(M) === Te(),
            off: Q().disabled,
            readout: Q().readout,
            info: Q().info || Q().readout,
            wrap: Q().wrap
          }
        ]), "svelte-aa7qmt"), ge(Re, "role", l($e)), ge(Re, "aria-checked", l($e) === "menuitem" ? void 0 : !!Q().checked), Lt(Re, jt), ge(Re, "aria-disabled", Q().disabled || void 0), ge(Re, "aria-haspopup", Q().submenu ? "menu" : void 0), ge(Re, "aria-roledescription", Q().info || Q().readout ? "information" : void 0), ge(Re, "title", Q().about), ge(Re, "data-target", Te()), se(rn, ln);
      }, [
        () => Lc(Q().colors),
        () => an(Q(), Te())
      ]), ce("click", Re, () => gn(Te())), z(U, Re);
    }, r = {
      pie: "\u{1F967}",
      menu: "\u2630",
      command: ""
    };
    let i = _t(e, "pressed", 3, true), o = _t(e, "pinned", 3, false), c = _t(e, "policy", 19, () => ({})), d = _t(e, "shadow", 19, () => ({})), h = _t(e, "lock", 3, false), f = _t(e, "backSlice", 3, false), b = _t(e, "title", 3, true), y = _t(e, "describe", 3, true), w = _t(e, "edgeSlide", 3, false), _ = _t(e, "marks", 3, r), S = _t(e, "layout", 19, () => ({})), g = null;
    const T = (U) => {
      if (!_()) return "";
      const Q = {
        ...r,
        ..._()
      };
      return U.submenu ? Rc(U.submenu) ? Q.pie : Q.menu : U.info || U.readout || U.disabled ? "" : Q.command;
    };
    let C = X(Ot([]));
    const E = ie(() => l(C).length ? l(C)[l(C).length - 1].pie : e.pie), R = ie(() => l(C).length ? l(C)[l(C).length - 1].at : e.at);
    let x = {
      x: 0,
      y: 0
    }, M = X(null), D = X(false), q = X(0), $ = X(0), re = 0, de = X(void 0);
    const j = ie(() => {
      var _a2;
      return ((_a2 = l(E).labels) == null ? void 0 : _a2.radius) ?? 60;
    }), G = ie(() => e.radius ?? l(j) + 44), te = ie(() => l(E).shape.center.radius), oe = ie(() => e.edge ?? l(te) + Math.max(12, (l(j) - l(te)) * 0.55)), ue = ie(() => d().radius ?? l(j) + 64), Ce = ie(() => l(ue) + 96), be = ie(() => d().opacity ?? 0.78), Pe = ie(() => l(E).linear ? 4 : 10), _e = ie(() => !!l(E).linear), Oe = 96;
    let J = X(Ot({
      top: -(l(j) + 24),
      bottom: l(j) + 24
    }));
    const W = (U, Q) => {
      const Te = U * Math.PI / 180;
      return {
        x: +(Math.sin(Te) * Q).toFixed(3),
        y: +(-Math.cos(Te) * Q).toFixed(3)
      };
    }, fe = ie(() => l(E).shape.slices.length < 2 ? [] : l(E).shape.slices.map((U) => U.direction - U.subtend / 2)), Se = ie(() => l(M) && l(M) !== hn ? l(E).shape.slices.find((U) => (U.id === l(M) || l(M).startsWith(`${U.id}.`)) && !!l(E).items[U.id]) : void 0), H = `pie-shadow-${Math.random().toString(36).slice(2, 9)}`, we = {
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
    let Ie = null;
    function ye(U, Q) {
      Ie && Ie.item !== U && Ye(), !(!(U == null ? void 0 : U.preview) || U.disabled || (Ie == null ? void 0 : Ie.n) === Q) && (Ie = {
        item: U,
        n: Q
      }, U.preview(Q));
    }
    function Ye() {
      var _a2, _b2;
      const U = Ie;
      Ie = null, (_b2 = U == null ? void 0 : (_a2 = U.item).preview) == null ? void 0 : _b2.call(_a2, null);
    }
    function qe() {
      var _a2;
      if (g) {
        if (O(q, g.pulled, true), g.open) {
          const U = g.current && g.current !== hn ? An(l(E), g.current) : void 0;
          (U == null ? void 0 : U.pull) && O($, g.pullFrom(g.current), true), ye(U, l(q));
        }
        g.current !== l(M) && (O(M, g.current, true), (_a2 = e.onhighlight) == null ? void 0 : _a2.call(e, l(M), l(M) ? An(l(E), l(M)) : void 0)), O(D, o() || g.visible, true);
      }
    }
    function Ke(U, Q = false) {
      var _a2, _b2;
      if (qe(), !!U) {
        if ("read" in U) {
          gt(U.read);
          return;
        }
        if ("cancelled" in U && !Q && l(C).length && (U = {
          chosen: Yi
        }), "chosen" in U) {
          const Te = U.chosen, He = Te === hn ? void 0 : An(l(E), Te);
          if ((He == null ? void 0 : He.preview) && ((Ie == null ? void 0 : Ie.item) !== He && ye(He, 1), Ie = null), Te === Yi && l(C).length) {
            O(C, l(C).slice(0, -1).map(($e, Re, vt) => Re === vt.length - 1 ? {
              ...$e,
              at: {
                ...x
              }
            } : $e), true), l(C).length || O(mt, {
              ...x
            }, true), Wt(false);
            return;
          }
          if (He && Rc(He.submenu)) {
            const $e = l(E).shape.slices.find((Re) => Re.id === Te.split(".")[0]);
            O(C, [
              ...l(C),
              {
                pie: f() ? Qv(He.submenu, ($e == null ? void 0 : $e.direction) ?? 0) : He.submenu,
                at: {
                  ...x
                }
              }
            ], true), Wt(false);
            return;
          }
          Xe(), O(C, [], true), nt(), (_a2 = e.onchoose) == null ? void 0 : _a2.call(e, Te, He);
          return;
        }
        Xe(), O(C, [], true), nt(), (_b2 = e.oncancel) == null ? void 0 : _b2.call(e);
      }
    }
    let mt = X(null);
    const je = ie(() => l(mt) ?? e.at);
    let Ge = X(Ot({
      x: 0,
      y: 0
    }));
    const rt = ie(() => {
      const U = (l(C).length ? l(R) : l(je)) ?? e.at;
      return U ? {
        x: U.x + l(Ge).x,
        y: U.y + l(Ge).y
      } : null;
    });
    let Vt = X(null), Z = false, he = false;
    const K = () => typeof document < "u" && !!document.pointerLockElement;
    function tt() {
      var _a2, _b2;
      if (K() || typeof document > "u") return;
      const U = document.documentElement;
      try {
        const Q = (_a2 = U.requestPointerLock) == null ? void 0 : _a2.call(U);
        he = true, (_b2 = Q == null ? void 0 : Q.catch) == null ? void 0 : _b2.call(Q, () => he = false);
      } catch {
        he = false;
      }
    }
    function nt() {
      he && (he = false, typeof document < "u" && document.pointerLockElement === document.documentElement && document.exitPointerLock());
    }
    function at() {
      const U = l(rt);
      g && U && K() && O(Vt, {
        x: U.x + g.x,
        y: U.y + g.y
      }, true);
    }
    kt(() => (l(rt), lr(at), document.addEventListener("pointerlockchange", at), () => document.removeEventListener("pointerlockchange", at)));
    function ft(U) {
      x = {
        x: U.clientX,
        y: U.clientY
      };
      const Q = l(rt);
      if (U.clientX, U.clientY, !g || !Q) return;
      const Te = !!document.pointerLockElement;
      Te ? g.motion(U.movementX, U.movementY, U.timeStamp) : g.pointer(U.clientX - Q.x, U.clientY - Q.y, U.timeStamp), O(Vt, Te ? {
        x: Q.x + g.x,
        y: Q.y + g.y
      } : null, true), qe();
    }
    function Et(U) {
      !g || o() || (U.preventDefault(), U.stopPropagation());
    }
    function V() {
      const U = (He) => {
        He.preventDefault(), He.stopPropagation(), Q();
      }, Q = () => {
        window.removeEventListener("click", U, true), clearTimeout(Te);
      };
      window.addEventListener("click", U, true);
      const Te = setTimeout(Q, 400);
    }
    function ve(U) {
      !g || o() || (U.preventDefault(), U.stopPropagation(), g.press(U.timeStamp), qe());
    }
    function Le(U) {
      !g || o() || (U.preventDefault(), U.stopPropagation(), Z = false, K() || O(Vt, null), Ke(g.release(U.timeStamp)), g || V());
    }
    const Ue = /* @__PURE__ */ new Set(), Je = {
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
    function ut(U) {
      Ue.delete(U.key);
    }
    function it(U) {
      var _a2, _b2;
      if (!g) return;
      if (U.key === "Escape") {
        U.preventDefault(), Ke(g.cancel(), true);
        return;
      }
      if (Je[U.key] && l(_e)) {
        U.preventDefault(), U.stopPropagation(), g.step(U.key === "ArrowDown" || U.key === "ArrowRight" ? 1 : -1, U.timeStamp), qe();
        return;
      }
      if (Je[U.key]) {
        U.preventDefault(), U.stopPropagation(), Ue.add(U.key);
        let He = 0, $e = 0;
        for (const Re of Ue) He += Je[Re][0], $e += Je[Re][1];
        (He || $e) && g.aim(ml(He, $e), U.timeStamp), qe();
        return;
      }
      if (U.key === "Tab") {
        U.preventDefault(), U.stopPropagation(), g.step(U.shiftKey ? -1 : 1, U.timeStamp), qe();
        return;
      }
      if (U.key === "Enter" || U.key === " ") {
        U.preventDefault(), U.stopPropagation(), Ke(g.choose(U.timeStamp), true);
        return;
      }
      if ((U.key === "+" || U.key === "=" || U.key === "-") && l(M) && ((_a2 = An(l(E), l(M))) == null ? void 0 : _a2.pull)) {
        U.preventDefault(), U.stopPropagation(), g.nudge(U.key === "-" ? -1 : 1), qe();
        return;
      }
      const Q = we[U.code];
      if (Q === void 0) return;
      U.preventDefault();
      const Te = Q === "center" ? l(E).shape.center.target ? hn : null : Wa(l(E).shape, Q);
      Te && (Te === hn || l(E).items[Te] && !((_b2 = l(E).items[Te]) == null ? void 0 : _b2.disabled)) && Ke({
        chosen: Te
      });
    }
    function At() {
      g && (g.tick(performance.now()), qe(), l(D) || (re = requestAnimationFrame(At)));
    }
    function Wt(U = i()) {
      if (Xe(), !e.at) return;
      O(Ge, {
        x: 0,
        y: 0
      }, true), O(Vt, null), l(C).length || l(mt) ? {
        ...x
      } : {
        ...e.at
      }, g = new ty(l(E), c());
      const Q = performance.now();
      Z = U && !o(), Z && !l(C).length && !l(mt) && ({
        ...e.at
      }, h() && tt()), U && !o() ? g.press(Q) : g.openClicked(Q), qe(), at(), window.addEventListener("pointermove", ft, true), window.addEventListener("pointerdown", ve, true), window.addEventListener("pointerup", Le, true), window.addEventListener("keydown", it, true), window.addEventListener("keyup", ut, true);
      for (const Te of [
        "mousedown",
        "mouseup",
        "click",
        "auxclick",
        "contextmenu"
      ]) window.addEventListener(Te, Et, true);
      l(D) || (re = requestAnimationFrame(At));
    }
    function Xe() {
      if (Ye(), g = null, O(M, null), O(q, 0), O(D, false), !(typeof window > "u")) {
        cancelAnimationFrame(re), window.removeEventListener("pointermove", ft, true), window.removeEventListener("pointerdown", ve, true), window.removeEventListener("pointerup", Le, true), window.removeEventListener("keydown", it, true), window.removeEventListener("keyup", ut, true);
        for (const U of [
          "mousedown",
          "mouseup",
          "click",
          "auxclick",
          "contextmenu"
        ]) window.removeEventListener(U, Et, true);
        Ue.clear();
      }
    }
    kt(() => (e.at, e.pie, o(), lr(() => {
      O(C, [], true), O(mt, null), Wt();
    }), () => lr(Xe))), nl(() => {
      Xe(), nt();
    }), kt(() => {
      if (!l(D) || !l(de) || !e.at) return;
      const U = l(de), Q = l(rt) ?? e.at, Te = requestAnimationFrame(() => {
        var _a2;
        if (!g) return;
        const He = [
          ...U.querySelectorAll(".group")
        ].map(($e) => $e.getBoundingClientRect());
        if (He.length) {
          const $e = l(_e) ? -1 / 0 : l(oe), Re = Math.round(Math.min(-$e, ...He.map((lt) => lt.top - Q.y))), vt = Math.round(Math.max($e, ...He.map((lt) => lt.bottom - Q.y)));
          (Re !== l(J).top || vt !== l(J).bottom) && O(J, {
            top: Re,
            bottom: vt
          }, true);
        }
        if (He.length && !l(Ge).x && !l(Ge).y && !st && typeof innerWidth == "number") {
          const Re = (_a2 = U.querySelector(".title")) == null ? void 0 : _a2.getBoundingClientRect(), lt = y() && (!!l(E).note || Object.values(l(E).items).some((m) => m == null ? void 0 : m.about)) ? [
            ...He,
            {
              left: Q.x,
              right: Q.x,
              top: Q.y + l(J).bottom + l(Pe),
              bottom: Q.y + l(J).bottom + l(Pe) + Oe
            }
          ] : [
            ...He
          ];
          Re && lt.push({
            left: Q.x - Re.width / 2,
            right: Q.x + Re.width / 2,
            top: Q.y + l(J).top - l(Pe) - Re.height,
            bottom: Q.y + l(J).top - l(Pe)
          });
          const rn = Math.min(...lt.map((m) => m.left)), sn = Math.max(...lt.map((m) => m.right)), Rn = Math.min(...lt.map((m) => m.top)), Fn = Math.max(...lt.map((m) => m.bottom)), jt = rn < 4 ? 4 - rn : sn > innerWidth - 4 ? innerWidth - 4 - sn : 0, ln = Rn < 4 ? 4 - Rn : Fn > innerHeight - 4 ? innerHeight - 4 - Fn : 0;
          if (jt || ln) {
            const m = {
              x: Math.round(jt),
              y: Math.round(ln)
            };
            w() ? mn(m) : O(Ge, m, true);
            return;
          }
        }
        g.targets = [
          ...U.querySelectorAll("[data-target]")
        ].map(($e) => {
          const Re = $e.getBoundingClientRect();
          return {
            id: $e.dataset.target ?? "",
            x: Re.left - Q.x,
            y: Re.top - Q.y,
            w: Re.width,
            h: Re.height
          };
        });
      });
      return () => cancelAnimationFrame(Te);
    });
    let st = false;
    function mn(U) {
      st = true;
      const Q = performance.now(), Te = 180, He = ($e) => {
        const Re = Math.min(1, ($e - Q) / Te), vt = 1 - (1 - Re) ** 3;
        O(Ge, {
          x: Math.round(U.x * vt),
          y: Math.round(U.y * vt)
        }, true);
        const lt = l(rt);
        g && lt && K() && O(Vt, {
          x: lt.x + g.x,
          y: lt.y + g.y
        }, true), Re < 1 && g ? requestAnimationFrame(He) : st = false;
      };
      requestAnimationFrame(He);
    }
    const an = (U, Q) => {
      var _a2;
      return ((_a2 = U == null ? void 0 : U.pull) == null ? void 0 : _a2.text) && l(M) === Q && l(q) ? U.pull.text(l(q)) : U == null ? void 0 : U.label;
    }, yn = ie(() => {
      const U = l(M) && l(M) !== hn ? An(l(E), l(M)) : void 0, Q = (U == null ? void 0 : U.pull) && l(E).shape.slices.find(($e) => {
        var _a2;
        return $e.id === ((_a2 = l(M)) == null ? void 0 : _a2.split(".")[0]);
      });
      if (!(U == null ? void 0 : U.pull) || !Q) return [];
      const { step: Te, most: He = 1 / 0 } = U.pull;
      return Array.from({
        length: Math.max(0, Math.min(He, Math.floor(l(q)) + Math.ceil(120 / Te), 400) - 1)
      }, ($e, Re) => {
        const vt = W(Q.direction, l($) + (Re + 1) * Te), [lt, rn] = [
          W(Q.direction + 90, 1).x,
          W(Q.direction + 90, 1).y
        ], sn = (Re + 2) % 10 && Te < 10 ? 4 : 9;
        return {
          x1: vt.x - lt * sn,
          y1: vt.y - rn * sn,
          x2: vt.x + lt * sn,
          y2: vt.y + rn * sn,
          passed: Re + 2 <= l(q)
        };
      });
    }), ze = ie(() => {
      var _a2;
      const U = l(M) && l(M) !== hn ? An(l(E), l(M)) : void 0, Q = ((_a2 = U == null ? void 0 : U.pull) == null ? void 0 : _a2.smooth) && l(E).shape.slices.find((Te) => {
        var _a3;
        return Te.id === ((_a3 = l(M)) == null ? void 0 : _a3.split(".")[0]);
      });
      return !(U == null ? void 0 : U.pull) || !Q ? null : {
        a: W(Q.direction, l(te)),
        b: W(Q.direction, l(q) <= 1 ? l(te) + (l($) - l(te)) * l(q) : l($) + (l(q) - 1) * U.pull.step)
      };
    });
    let wn = X(null), Qt = X(0);
    kt(() => {
      l(kn), l(rt), l(Ge);
      const U = l(wn);
      if (!U || typeof innerWidth != "number") return;
      const Q = requestAnimationFrame(() => {
        const Te = U.getBoundingClientRect(), He = 4, $e = Te.left - l(Qt), Re = Te.right - l(Qt);
        O(Qt, $e < He ? He - $e : Re > innerWidth - He ? innerWidth - He - Re : 0, true);
      });
      return () => cancelAnimationFrame(Q);
    });
    const dn = ie(() => {
      var _a2;
      return l(M) && l(M) !== hn ? ((_a2 = An(l(E), l(M))) == null ? void 0 : _a2.about) ?? "" : "";
    }), kn = ie(() => l(dn) || (l(M) ? "" : l(E).note ?? ""));
    function gn(U) {
      var _a2;
      const Q = An(l(E), U);
      !o() || !Q || Q.disabled || ((Q.info || Q.readout) && !Q.submenu ? gt(U) : (_a2 = e.onchoose) == null ? void 0 : _a2.call(e, U, Q));
    }
    function On(U) {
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
      }[U.anchor], Te = {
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
      }[U.justify], $e = U.flow === "up" || U.flow === "down" ? {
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
        translate: `${Q[0]} ${Te[0]}`,
        origin: `${Q[1]} ${Te[1]}`,
        align: $e
      };
    }
    const xn = (U) => (U ?? "").replace(/\s*\n\s*/g, " "), Ar = (U) => U ? U.submenu ? ", submenu" : U.info || U.readout ? ", information" : U.disabled ? ", unavailable" : U.radio || U.checked !== void 0 ? U.checked ? ", checked" : ", not checked" : "" : "";
    let fn = X("");
    function gt(U) {
      var _a2;
      const Q = An(l(E), U), Te = [
        xn(Q == null ? void 0 : Q.label),
        Q == null ? void 0 : Q.about
      ].filter(Boolean).join(". ");
      O(fn, l(fn) === Te ? `${Te} ` : Te, true), (_a2 = e.onread) == null ? void 0 : _a2.call(e, U, Q);
    }
    var ke = gy(), zt = ct(ke);
    {
      var nn = (U) => {
        const Q = ie(() => l(rt) ?? e.at);
        var Te = py();
        let He;
        var $e = L(Te), Re = L($e), vt = L(Re), lt = L(vt);
        Lt(lt, "", {}, {
          "stop-color": "var(--pie-shadow)"
        });
        var rn = I(lt);
        Lt(rn, "", {}, {
          "stop-color": "var(--pie-shadow)"
        });
        var sn = I(rn);
        Lt(sn, "", {}, {
          "stop-color": "var(--pie-shadow)"
        }), P(vt), P(Re);
        var Rn = I(Re);
        {
          var Fn = (De) => {
            var Ne = sy();
            le(() => {
              ge(Ne, "r", l(Ce)), ge(Ne, "fill", `url(#${H})`);
            }), z(De, Ne);
          };
          Ae(Rn, (De) => {
            l(_e) || De(Fn);
          });
        }
        var jt = I(Rn);
        {
          var ln = (De) => {
            var Ne = Ln(), Ve = ct(Ne);
            ot(Ve, 17, () => l(E).shape.slices, (Dt) => Dt.id, (Dt, Ut) => {
              const dr = ie(() => l(E).items[l(Ut).id]);
              var Nn = oy();
              le((Zn) => {
                var _a2;
                ge(Nn, "d", Zn), ge(Nn, "data-slot", l(Ut).id), dt(Nn, 0, Cr([
                  "hit",
                  {
                    off: !l(dr) || l(Ut).enabled === false || ((_a2 = l(dr)) == null ? void 0 : _a2.disabled)
                  }
                ]), "svelte-aa7qmt");
              }, [
                () => Cc(l(E).shape, l(Ut), l(G))
              ]), ce("click", Nn, () => gn(l(Ut).id)), z(Dt, Nn);
            }), z(De, Ne);
          };
          Ae(jt, (De) => {
            o() && !l(_e) && De(ln);
          });
        }
        var m = I(jt);
        {
          var qt = (De) => {
            var Ne = ay();
            le((Ve) => ge(Ne, "d", Ve), [
              () => Cc(l(E).shape, l(Se), l(oe))
            ]), z(De, Ne);
          };
          Ae(m, (De) => {
            l(Se) && !l(_e) && De(qt);
          });
        }
        var Pr = I(m);
        ot(Pr, 17, () => l(_e) ? [] : l(fe), Os, (De, Ne) => {
          const Ve = ie(() => W(l(Ne), l(te))), Dt = ie(() => W(l(Ne), l(oe)));
          var Ut = ly();
          le(() => {
            ge(Ut, "x1", l(Ve).x), ge(Ut, "y1", l(Ve).y), ge(Ut, "x2", l(Dt).x), ge(Ut, "y2", l(Dt).y);
          }), z(De, Ut);
        });
        var Yr = I(Pr);
        ot(Yr, 17, () => l(yn), Os, (De, Ne) => {
          var Ve = cy();
          le(() => {
            ge(Ve, "x1", l(Ne).x1), ge(Ve, "y1", l(Ne).y1), ge(Ve, "x2", l(Ne).x2), ge(Ve, "y2", l(Ne).y2), dt(Ve, 0, Cr([
              "notch",
              {
                passed: l(Ne).passed
              }
            ]), "svelte-aa7qmt");
          }), z(De, Ve);
        });
        var bn = I(Yr);
        {
          var qr = (De) => {
            var Ne = uy();
            le(() => {
              ge(Ne, "x1", l(ze).a.x), ge(Ne, "y1", l(ze).a.y), ge(Ne, "x2", l(ze).b.x), ge(Ne, "y2", l(ze).b.y);
            }), z(De, Ne);
          };
          Ae(bn, (De) => {
            l(ze) && De(qr);
          });
        }
        var F = I(bn);
        P($e);
        var ae = I($e, 2);
        ot(ae, 17, () => l(E).shape.slices, (De) => De.id, (De, Ne) => {
          const Ve = ie(() => l(E).items[l(Ne).id]);
          var Dt = Ln(), Ut = ct(Dt);
          {
            var dr = (Nn) => {
              const Zn = ie(() => {
                var _a2;
                return Kv(l(Ne).direction, l(j), (_a2 = l(E).labels) == null ? void 0 : _a2.rotate, {
                  ...S(),
                  ...l(E).labels,
                  ...l(Ve).layout
                });
              }), jr = ie(() => On(l(Zn)));
              var fr = dy();
              let Mi;
              var fs = L(fr);
              {
                var xo = (Mr) => {
                  t(Mr, () => l(Ve), () => l(Ne).id, () => false);
                };
                Ae(fs, (Mr) => {
                  l(Ve).label && Mr(xo);
                });
              }
              var To = I(fs, 2);
              ot(To, 17, () => l(Ve).list ?? [], Os, (Mr, Gr, Xr) => {
                t(Mr, () => l(Gr), () => `${l(Ne).id}.${Xr}`, () => true);
              }), P(fr), le(() => {
                dt(fr, 1, Cr([
                  "group",
                  `flow-${l(Zn).flow}`
                ]), "svelte-aa7qmt"), Mi = Lt(fr, "", Mi, {
                  left: `${l(Zn).x ?? ""}px`,
                  top: `${l(Zn).y ?? ""}px`,
                  translate: l(jr).translate,
                  "transform-origin": l(jr).origin,
                  "align-items": l(_e) ? "stretch" : l(jr).align,
                  transform: l(Zn).rotate ? `rotate(${l(Zn).rotate}deg)` : void 0
                });
              }), z(Nn, fr);
            };
            Ae(Ut, (Nn) => {
              var _a2;
              l(Ve) && (l(Ve).label || ((_a2 = l(Ve).list) == null ? void 0 : _a2.length)) && Nn(dr);
            });
          }
          z(De, Dt);
        });
        var Fe = I(ae, 2);
        {
          var Ze = (De) => {
            var Ne = fy();
            let Ve;
            var Dt = L(Ne, true);
            P(Ne), le(() => {
              Ve = Lt(Ne, "", Ve, {
                "--t": `${l(J).top - l(Pe)}px`
              }), se(Dt, l(E).label);
            }), z(De, Ne);
          };
          Ae(Fe, (De) => {
            b() && l(E).label && De(Ze);
          });
        }
        var yt = I(Fe, 2);
        {
          var Me = (De) => {
            var Ne = hy();
            let Ve;
            var Dt = L(Ne, true);
            P(Ne), pn(Ne, (Ut) => O(wn, Ut), () => l(wn)), le(() => {
              dt(Ne, 1, Cr([
                "about",
                {
                  note: !l(dn)
                }
              ]), "svelte-aa7qmt"), Ve = Lt(Ne, "", Ve, {
                "--d": `${l(J).bottom + l(Pe)}px`,
                "--dw": "416px",
                "--dh": "96px",
                "--ds": `${l(Qt) ?? ""}px`
              }), se(Dt, l(kn));
            }), z(De, Ne);
          };
          Ae(yt, (De) => {
            y() && l(kn) && De(Me);
          });
        }
        var cn = I(yt, 2), Qe = L(cn, true);
        P(cn);
        var Yt = I(cn, 2), wt = L(Yt, true);
        P(Yt), P(Te), pn(Te, (De) => O(de, De), () => l(de)), le((De, Ne) => {
          dt(Te, 1, Cr([
            "pie",
            {
              pinned: o(),
              linear: l(_e)
            }
          ]), "svelte-aa7qmt"), He = Lt(Te, De, He, {
            left: `${l(Q).x ?? ""}px`,
            top: `${l(Q).y ?? ""}px`
          }), ge(Te, "aria-label", l(E).label ?? "Pie menu"), ge(vt, "id", H), ge(vt, "r", l(Ce)), ge(lt, "stop-opacity", l(be)), ge(rn, "offset", l(ue) / l(Ce)), ge(rn, "stop-opacity", l(be)), ge(F, "r", l(_e) ? 0 : l(te)), dt(F, 0, Cr([
            "center",
            {
              current: l(M) === hn,
              target: l(E).shape.center.target
            }
          ]), "svelte-aa7qmt"), se(Qe, Ne), se(wt, l(fn));
        }, [
          () => Lc({
            ...e.colors,
            ...l(E).colors
          }),
          () => l(M) === hn ? "Centre" : l(M) ? `${xn(an(An(l(E), l(M)), l(M)))}${Ar(An(l(E), l(M)))}${l(dn) ? `. ${l(dn)}` : ""}` : ""
        ]), z(U, Te);
      };
      Ae(zt, (U) => {
        e.at && l(D) && U(nn);
      });
    }
    var en = I(zt, 2);
    {
      var Pi = (U) => {
        var Q = my();
        let Te;
        le(() => Te = Lt(Q, "", Te, {
          left: `${l(Vt).x ?? ""}px`,
          top: `${l(Vt).y ?? ""}px`
        })), z(U, Q);
      };
      Ae(en, (U) => {
        l(Vt) && U(Pi);
      });
    }
    z(n, ke), Tt();
  }
  Zt([
    "click"
  ]);
  var vy = Kn('<rect height="1"></rect>'), yy = Kn('<svg class="svg-pointer svelte-psqoir" data-part="pointer" aria-hidden="true" shape-rendering="crispEdges"></svg>');
  function wy(n, e) {
    xt(e, true);
    let t = _t(e, "hotX", 3, 0), r = _t(e, "hotY", 3, 0), i = _t(e, "at", 19, () => ({
      x: 0,
      y: 0
    })), o = _t(e, "scale", 3, 1), c = _t(e, "dark", 3, "#000"), d = _t(e, "light", 3, "#fff"), h = X(Ot(i().x)), f = X(Ot(i().y));
    const b = ie(() => {
      const g = [];
      return e.rows.forEach((T, C) => {
        let E = 0;
        for (; E < T.length; ) {
          const R = T[E];
          if (R !== "X" && R !== ".") {
            E++;
            continue;
          }
          let x = E;
          for (; x < T.length && T[x] === R; ) x++;
          g.push({
            x: E,
            y: C,
            w: x - E,
            dark: R === "X"
          }), E = x;
        }
      }), g;
    }), y = ie(() => Math.max(...e.rows.map((g) => g.length)));
    function w(g) {
      O(h, g.clientX, true), O(f, g.clientY, true);
    }
    var _ = yy();
    Gn("pointermove", vi, w), Gn("pointerdown", vi, w);
    let S;
    ot(_, 21, () => l(b), Os, (g, T) => {
      var C = vy();
      le(() => {
        ge(C, "x", l(T).x), ge(C, "y", l(T).y), ge(C, "width", l(T).w), ge(C, "fill", l(T).dark ? c() : d());
      }), z(g, C);
    }), P(_), le(() => {
      ge(_, "width", l(y) * o()), ge(_, "height", e.rows.length * o()), ge(_, "viewBox", `0 0 ${l(y) ?? ""} ${e.rows.length ?? ""}`), S = Lt(_, "", S, {
        left: `${l(h) - t() * o()}px`,
        top: `${l(f) - r() * o()}px`
      });
    }), z(n, _), Tt();
  }
  function pr(n) {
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
  const ia = (n) => ((90 - n) % 360 + 360) % 360;
  function by() {
    const n = Vi({
      count: 6,
      first: ia(270),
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
    ].map(pr)), e = Vi({
      count: 6,
      first: ia(270),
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
    ].map(pr));
    return Vi({
      count: 8,
      first: ia(0),
      clockwise: false,
      label: "Tools",
      note: "Point at a tool, let go"
    }, [
      pr("road"),
      pr("bulldoze"),
      {
        label: "Zone",
        about: "Zones, police, fire, query",
        submenu: n
      },
      pr("wire"),
      pr("rail"),
      pr("chalk"),
      {
        label: "Build",
        about: "Power, ports, stadium, park",
        submenu: e
      },
      pr("eraser")
    ]);
  }
  const xr = Ot({
    open: 0,
    x: 0,
    y: 0
  });
  if (typeof window < "u") {
    const n = (e) => {
      xr.x = e.clientX, xr.y = e.clientY;
    };
    addEventListener("pointermove", n, {
      capture: true,
      passive: true
    }), addEventListener("pointerdown", n, {
      capture: true,
      passive: true
    });
  }
  function vl() {
    return lr(() => xr.open++), () => {
      lr(() => xr.open = Math.max(0, xr.open - 1));
    };
  }
  const yl = typeof location > "u" ? false : new URLSearchParams(location.search).get("lock") !== "0", Xu = [
    "road",
    "police",
    "fire"
  ], _y = {
    road: 0,
    police: 1,
    fire: 2
  }, Sy = {
    road: "Transportation",
    police: "Police",
    fire: "Fire"
  };
  let $r = null, cr = X(false), is = X(0);
  function ss() {
    var _a2;
    return ((_a2 = Y.attachedSimulator) == null ? void 0 : _a2.micropolis) ?? null;
  }
  function ky() {
    Y.budgetRevision, Y.totalFunds, Y.cityTax;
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
      previous: c - (l(cr) ? d : 0),
      current: c,
      auto: (n == null ? void 0 : n.autoBudget) ?? true,
      waiting: l(cr)
    };
  }
  function Ku(n) {
    ss() && (Y.poke.setCityTax(Math.max(0, Math.min(20, Math.round(n)))), It(is));
  }
  function Ju(n, e) {
    const t = ss();
    t && (t.setFundingPercent(_y[n], Math.max(0, Math.min(1, e))), It(is));
  }
  function xy(n) {
    ss() && (Y.poke.setAutoBudget(n), It(is));
  }
  function Ty() {
    const n = Y.attachedSimulator;
    n && $r && !$r.wasPaused && n.setPaused(false), Y.syncFromEngine();
  }
  function Zu() {
    l(cr) && (O(cr, false), Y.clearBudgetModalRequest(), Ty(), $r = null, It(is));
  }
  function Ey() {
    if (!(!l(cr) || !$r)) {
      Ku($r.tax);
      for (const n of Xu) Ju(n, $r.percents[n]);
      Zu();
    }
  }
  function Ay() {
    const n = ss(), e = Y.attachedSimulator;
    !n || !e || (l(cr) || ($r = {
      tax: n.cityTax,
      percents: {
        road: n.roadPercent,
        police: n.policePercent,
        fire: n.firePercent
      },
      wasPaused: e.paused
    }), O(cr, true), queueMicrotask(() => {
      l(cr) && (e.setPaused(true), Y.syncFromEngine());
    }), It(is));
  }
  function Py() {
    return Y.registerBudgetWait(Ay), () => Y.registerBudgetWait(null);
  }
  function My() {
    return l(cr);
  }
  const Cy = new Intl.NumberFormat("en-US", {
    maximumFractionDigits: 0
  }), Qu = new Intl.NumberFormat("en-US", {
    maximumFractionDigits: 0
  }), wr = (n) => (n < 0 ? "-$" : "$") + Cy.format(Math.abs(n)), qi = (n) => Qu.format(n), Oc = (n) => (n > 0 ? "+" : "") + Qu.format(n), Ry = [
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
  ], wl = (n, e) => `${Ry[n] ?? ""} ${e}`;
  var Iy = ne('<p class="waiting svelte-16u5g1o" role="status">The year is waiting for its budget.</p>'), Ly = ne('<div class="service indent svelte-16u5g1o"><label class="slider svelte-16u5g1o"><span class="name svelte-16u5g1o"> </span> <input type="range" min="0" max="100" step="1" class="svelte-16u5g1o"/> <span class="num svelte-16u5g1o"> </span></label> <div class="detail svelte-16u5g1o"> </div></div>'), Oy = ne('<button type="button" class="svelte-16u5g1o">Cancel</button>'), Fy = ne('<div data-panel-body="budget"><!> <section class="group"><h3 class="group-title">Taxes</h3> <label class="slider indent svelte-16u5g1o"><span class="name svelte-16u5g1o">Tax rate:</span> <input type="range" min="0" max="20" step="1" class="svelte-16u5g1o"/> <span class="num svelte-16u5g1o"> </span></label></section> <section class="group"><h3 class="group-title">Funding</h3> <!></section> <section class="group"><h3 class="group-title">This year</h3> <dl class="rows"><dt>Taxes collected</dt> <dd> </dd> <dt>Cash flow</dt> <dd> </dd> <dt>Previous funds</dt> <dd> </dd> <dt>Current funds</dt> <dd> </dd></dl></section> <div class="controls svelte-16u5g1o"><label class="check svelte-16u5g1o"><input type="checkbox"/> Auto-budget</label> <label class="check svelte-16u5g1o"><input type="checkbox"/> Pause</label></div> <div class="actions svelte-16u5g1o"><!> <button type="button" class="continue svelte-16u5g1o"> </button></div></div>');
  function Ny(n, e) {
    xt(e, true);
    const t = ie(ky), r = ie(() => Y.simPaused), i = () => void $t.dispatch("sim.toggle-pause", {
      source: "panel"
    });
    function o() {
      l(t).waiting && Zu(), Y.simPaused && i();
    }
    var c = Fy(), d = L(c);
    {
      var h = (J) => {
        var W = Iy();
        z(J, W);
      };
      Ae(d, (J) => {
        l(t).waiting && J(h);
      });
    }
    var f = I(d, 2), b = I(L(f), 2), y = I(L(b), 2);
    tn(y);
    var w = I(y, 2), _ = L(w);
    P(w), P(b), P(f);
    var S = I(f, 2), g = I(L(S), 2);
    ot(g, 16, () => Xu, (J) => J, (J, W) => {
      const fe = ie(() => l(t)[W]);
      var Se = Ly(), H = L(Se), we = L(H), Ie = L(we);
      P(we);
      var ye = I(we, 2);
      tn(ye);
      var Ye = I(ye, 2), qe = L(Ye);
      P(Ye), P(H);
      var Ke = I(H, 2), mt = L(Ke);
      P(Ke), P(Se), le((je, Ge, rt, Vt) => {
        se(Ie, `${Sy[W] ?? ""}:`), Wr(ye, je), se(qe, `${Ge ?? ""}%`), se(mt, `${rt ?? ""} of ${Vt ?? ""} requested`);
      }, [
        () => Math.round(l(fe).percent * 100),
        () => Math.round(l(fe).percent * 100),
        () => wr(l(fe).granted),
        () => wr(l(fe).requested)
      ]), ce("input", ye, (je) => Ju(W, Number(je.currentTarget.value) / 100)), z(J, Se);
    }), P(S);
    var T = I(S, 2), C = I(L(T), 2), E = I(L(C), 2), R = L(E, true);
    P(E);
    var x = I(E, 4);
    let M;
    var D = L(x, true);
    P(x);
    var q = I(x, 4), $ = L(q, true);
    P(q);
    var re = I(q, 4), de = L(re, true);
    P(re), P(C), P(T);
    var j = I(T, 2), G = L(j), te = L(G);
    tn(te), Mn(), P(G);
    var oe = I(G, 2), ue = L(oe);
    tn(ue), Mn(), P(oe), P(j);
    var Ce = I(j, 2), be = L(Ce);
    {
      var Pe = (J) => {
        var W = Oy();
        ce("click", W, function(...fe) {
          Ey == null ? void 0 : Ey.apply(this, fe);
        }), z(J, W);
      };
      Ae(be, (J) => {
        l(t).waiting && J(Pe);
      });
    }
    var _e = I(be, 2), Oe = L(_e, true);
    P(_e), P(Ce), P(c), le((J, W, fe, Se) => {
      Wr(y, l(t).tax), se(_, `${l(t).tax ?? ""}%`), se(R, J), M = dt(x, 1, "", null, M, {
        negative: l(t).cashFlow < 0,
        positive: l(t).cashFlow > 0
      }), se(D, W), se($, fe), se(de, Se), In(te, l(t).auto), In(ue, l(r)), _e.disabled = !l(r) && !l(t).waiting, se(Oe, l(t).waiting ? "Accept and continue" : "Continue");
    }, [
      () => wr(l(t).collected),
      () => wr(l(t).cashFlow),
      () => wr(l(t).previous),
      () => wr(l(t).current)
    ]), ce("input", y, (J) => Ku(Number(J.currentTarget.value))), ce("change", te, (J) => xy(J.currentTarget.checked)), ce("change", ue, i), ce("click", _e, o), z(n, c), Tt();
  }
  Zt([
    "input",
    "change",
    "click"
  ]);
  const fi = "/tmp/micropolis-scratch.cty";
  function ed(n) {
    const e = n.FS;
    if (!e) throw new Error("the engine was built without its file system exported (makefile EXPORTED_RUNTIME_METHODS)");
    try {
      e.mkdir("/tmp");
    } catch {
    }
    return e;
  }
  function Us(n, e) {
    const t = ed(n);
    if (!e.saveFile(fi)) throw new Error("the engine could not save the city");
    const r = t.readFile(fi).slice();
    return t.unlink(fi), r;
  }
  function za(n, e, t) {
    const r = ed(n);
    r.writeFile(fi, t);
    const i = e.loadCity(fi);
    return r.unlink(fi), i;
  }
  const Dy = "micropolis", no = "cities";
  function Uy() {
    return new Promise((n, e) => {
      const t = indexedDB.open(Dy, 1);
      t.onupgradeneeded = () => {
        t.result.objectStoreNames.contains(no) || t.result.createObjectStore(no, {
          keyPath: "id"
        });
      }, t.onsuccess = () => n(t.result), t.onerror = () => e(t.error);
    });
  }
  async function po(n, e) {
    const t = await Uy();
    try {
      return await new Promise((r, i) => {
        const o = e(t.transaction(no, n).objectStore(no));
        o.onsuccess = () => r(o.result), o.onerror = () => i(o.error);
      });
    } finally {
      t.close();
    }
  }
  async function By() {
    return (await po("readonly", (e) => e.getAll())).map(({ bytes: e, game: t, ...r }) => r).sort((e, t) => t.savedAt - e.savedAt);
  }
  async function $y(n) {
    const e = {
      ...n,
      id: n.id ?? crypto.randomUUID(),
      savedAt: Date.now()
    };
    await po("readwrite", (o) => o.put(e));
    const { bytes: t, game: r, ...i } = e;
    return i;
  }
  async function sa(n) {
    return po("readonly", (e) => e.get(n));
  }
  async function Wy(n) {
    await po("readwrite", (e) => e.delete(n));
  }
  function Es(n, e) {
    const t = URL.createObjectURL(new Blob([
      n
    ], {
      type: "application/octet-stream"
    })), r = document.createElement("a");
    r.href = t, r.download = e, r.click(), setTimeout(() => URL.revokeObjectURL(t), 1e3);
  }
  const zy = (n) => `${n.trim().replace(/[^A-Za-z0-9]+/g, "-").replace(/^-|-$/g, "") || "city"}.cty`, bl = Symbol.for("yaml.alias"), Ha = Symbol.for("yaml.document"), Tr = Symbol.for("yaml.map"), td = Symbol.for("yaml.pair"), er = Symbol.for("yaml.scalar"), ki = Symbol.for("yaml.seq"), Wn = Symbol.for("yaml.node.type"), xi = (n) => !!n && typeof n == "object" && n[Wn] === bl, os = (n) => !!n && typeof n == "object" && n[Wn] === Ha, as = (n) => !!n && typeof n == "object" && n[Wn] === Tr, Jt = (n) => !!n && typeof n == "object" && n[Wn] === td, Nt = (n) => !!n && typeof n == "object" && n[Wn] === er, ls = (n) => !!n && typeof n == "object" && n[Wn] === ki;
  function Xt(n) {
    if (n && typeof n == "object") switch (n[Wn]) {
      case Tr:
      case ki:
        return true;
    }
    return false;
  }
  function Kt(n) {
    if (n && typeof n == "object") switch (n[Wn]) {
      case bl:
      case Tr:
      case er:
      case ki:
        return true;
    }
    return false;
  }
  const nd = (n) => (Nt(n) || Xt(n)) && !!n.anchor, Or = Symbol("break visit"), Hy = Symbol("skip children"), ji = Symbol("remove node");
  function Ti(n, e) {
    const t = Vy(e);
    os(n) ? oi(null, n.contents, t, Object.freeze([
      n
    ])) === ji && (n.contents = null) : oi(null, n, t, Object.freeze([]));
  }
  Ti.BREAK = Or;
  Ti.SKIP = Hy;
  Ti.REMOVE = ji;
  function oi(n, e, t, r) {
    const i = Yy(n, e, t, r);
    if (Kt(i) || Jt(i)) return qy(n, r, i), oi(n, i, t, r);
    if (typeof i != "symbol") {
      if (Xt(e)) {
        r = Object.freeze(r.concat(e));
        for (let o = 0; o < e.items.length; ++o) {
          const c = oi(o, e.items[o], t, r);
          if (typeof c == "number") o = c - 1;
          else {
            if (c === Or) return Or;
            c === ji && (e.items.splice(o, 1), o -= 1);
          }
        }
      } else if (Jt(e)) {
        r = Object.freeze(r.concat(e));
        const o = oi("key", e.key, t, r);
        if (o === Or) return Or;
        o === ji && (e.key = null);
        const c = oi("value", e.value, t, r);
        if (c === Or) return Or;
        c === ji && (e.value = null);
      }
    }
    return i;
  }
  function Vy(n) {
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
  function Yy(n, e, t, r) {
    var _a2, _b2, _c2, _d2, _e;
    if (typeof t == "function") return t(n, e, r);
    if (as(e)) return (_a2 = t.Map) == null ? void 0 : _a2.call(t, n, e, r);
    if (ls(e)) return (_b2 = t.Seq) == null ? void 0 : _b2.call(t, n, e, r);
    if (Jt(e)) return (_c2 = t.Pair) == null ? void 0 : _c2.call(t, n, e, r);
    if (Nt(e)) return (_d2 = t.Scalar) == null ? void 0 : _d2.call(t, n, e, r);
    if (xi(e)) return (_e = t.Alias) == null ? void 0 : _e.call(t, n, e, r);
  }
  function qy(n, e, t) {
    const r = e[e.length - 1];
    if (Xt(r)) r.items[n] = t;
    else if (Jt(r)) n === "key" ? r.key = t : r.value = t;
    else if (os(r)) r.contents = t;
    else {
      const i = xi(r) ? "alias" : "scalar";
      throw new Error(`Cannot replace node with ${i} parent`);
    }
  }
  const jy = {
    "!": "%21",
    ",": "%2C",
    "[": "%5B",
    "]": "%5D",
    "{": "%7B",
    "}": "%7D"
  }, Gy = (n) => n.replace(/[!,[\]{}]/g, (e) => jy[e]);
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
      for (const [t, r] of Object.entries(this.tags)) if (e.startsWith(r)) return t + Gy(e.substring(r.length));
      return e[0] === "!" ? e : `!<${e}>`;
    }
    toString(e) {
      const t = this.yaml.explicit ? [
        `%YAML ${this.yaml.version || "1.2"}`
      ] : [], r = Object.entries(this.tags);
      let i;
      if (e && r.length > 0 && Kt(e.contents)) {
        const o = {};
        Ti(e.contents, (c, d) => {
          Kt(d) && d.tag && (o[d.tag] = true);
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
  function rd(n) {
    if (/[\x00-\x19\s,[\]{}]/.test(n)) {
      const t = `Anchor must not contain whitespace or control characters: ${JSON.stringify(n)}`;
      throw new Error(t);
    }
    return true;
  }
  function id(n) {
    const e = /* @__PURE__ */ new Set();
    return Ti(n, {
      Value(t, r) {
        r.anchor && e.add(r.anchor);
      }
    }), e;
  }
  function sd(n, e) {
    for (let t = 1; ; ++t) {
      const r = `${n}${t}`;
      if (!e.has(r)) return r;
    }
  }
  function Xy(n, e) {
    const t = [], r = /* @__PURE__ */ new Map();
    let i = null;
    return {
      onAnchor: (o) => {
        t.push(o), i ?? (i = id(n));
        const c = sd(e, i);
        return i.add(c), c;
      },
      setAnchors: () => {
        for (const o of t) {
          const c = r.get(o);
          if (typeof c == "object" && c.anchor && (Nt(c.node) || Xt(c.node))) c.node.anchor = c.anchor;
          else {
            const d = new Error("Failed to resolve repeated object (this should not happen)");
            throw d.source = o, d;
          }
        }
      },
      sourceObjects: r
    };
  }
  function ai(n, e, t, r) {
    if (r && typeof r == "object") if (Array.isArray(r)) for (let i = 0, o = r.length; i < o; ++i) {
      const c = r[i], d = ai(n, r, String(i), c);
      d === void 0 ? delete r[i] : d !== c && (r[i] = d);
    }
    else if (r instanceof Map) for (const i of Array.from(r.keys())) {
      const o = r.get(i), c = ai(n, r, i, o);
      c === void 0 ? r.delete(i) : c !== o && r.set(i, c);
    }
    else if (r instanceof Set) for (const i of Array.from(r)) {
      const o = ai(n, r, i, i);
      o === void 0 ? r.delete(i) : o !== i && (r.delete(i), r.add(o));
    }
    else for (const [i, o] of Object.entries(r)) {
      const c = ai(n, r, i, o);
      c === void 0 ? delete r[i] : c !== o && (r[i] = c);
    }
    return n.call(e, t, r);
  }
  function $n(n, e, t) {
    if (Array.isArray(n)) return n.map((r, i) => $n(r, String(i), t));
    if (n && typeof n.toJSON == "function") {
      if (!t || !nd(n)) return n.toJSON(e, t);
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
  class _l {
    constructor(e) {
      Object.defineProperty(this, Wn, {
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
      }, d = $n(this, "", c);
      if (typeof i == "function") for (const { count: h, res: f } of c.anchors.values()) i(f, h);
      return typeof o == "function" ? ai(o, {
        "": d
      }, "", d) : d;
    }
  }
  class Sl extends _l {
    constructor(e) {
      super(bl), this.source = e, Object.defineProperty(this, "tag", {
        set() {
          throw new Error("Alias nodes cannot have tags");
        }
      });
    }
    resolve(e, t) {
      if ((t == null ? void 0 : t.maxAliasCount) === 0) throw new ReferenceError("Alias resolution is disabled");
      let r;
      (t == null ? void 0 : t.aliasResolveCache) ? r = t.aliasResolveCache : (r = [], Ti(e, {
        Node: (o, c) => {
          (xi(c) || nd(c)) && r.push(c);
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
      if (d || ($n(c, null, t), d = r.get(c)), (d == null ? void 0 : d.res) === void 0) {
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
        if (rd(this.source), e.options.verifyAliasOrder && !e.anchors.has(this.source)) {
          const o = `Unresolved alias (the anchor must be set before the alias): ${this.source}`;
          throw new Error(o);
        }
        if (e.implicitKey) return `${i} `;
      }
      return i;
    }
  }
  function Bs(n, e, t) {
    if (xi(e)) {
      const r = e.resolve(n), i = t && r && t.get(r);
      return i ? i.count * i.aliasCount : 0;
    } else if (Xt(e)) {
      let r = 0;
      for (const i of e.items) {
        const o = Bs(n, i, t);
        o > r && (r = o);
      }
      return r;
    } else if (Jt(e)) {
      const r = Bs(n, e.key, t), i = Bs(n, e.value, t);
      return Math.max(r, i);
    }
    return 1;
  }
  const od = (n) => !n || typeof n != "function" && typeof n != "object";
  class We extends _l {
    constructor(e) {
      super(er), this.value = e;
    }
    toJSON(e, t) {
      return (t == null ? void 0 : t.keep) ? this.value : $n(this.value, e, t);
    }
    toString() {
      return String(this.value);
    }
  }
  We.BLOCK_FOLDED = "BLOCK_FOLDED";
  We.BLOCK_LITERAL = "BLOCK_LITERAL";
  We.PLAIN = "PLAIN";
  We.QUOTE_DOUBLE = "QUOTE_DOUBLE";
  We.QUOTE_SINGLE = "QUOTE_SINGLE";
  const Ky = "tag:yaml.org,2002:";
  function Jy(n, e, t) {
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
  function Qi(n, e, t) {
    var _a2, _b2, _c2;
    if (os(n) && (n = n.contents), Kt(n)) return n;
    if (Jt(n)) {
      const y = (_b2 = (_a2 = t.schema[Tr]).createNode) == null ? void 0 : _b2.call(_a2, t.schema, null, t);
      return y.items.push(n), y;
    }
    (n instanceof String || n instanceof Number || n instanceof Boolean || typeof BigInt < "u" && n instanceof BigInt) && (n = n.valueOf());
    const { aliasDuplicateObjects: r, onAnchor: i, onTagObj: o, schema: c, sourceObjects: d } = t;
    let h;
    if (r && n && typeof n == "object") {
      if (h = d.get(n), h) return h.anchor ?? (h.anchor = i(n)), new Sl(h.anchor);
      h = {
        anchor: null,
        node: null
      }, d.set(n, h);
    }
    (e == null ? void 0 : e.startsWith("!!")) && (e = Ky + e.slice(2));
    let f = Jy(n, e, c.tags);
    if (!f) {
      if (n && typeof n.toJSON == "function" && (n = n.toJSON()), !n || typeof n != "object") {
        const y = new We(n);
        return h && (h.node = y), y;
      }
      f = n instanceof Map ? c[Tr] : Symbol.iterator in Object(n) ? c[ki] : c[Tr];
    }
    o && (o(f), delete t.onTagObj);
    const b = (f == null ? void 0 : f.createNode) ? f.createNode(t.schema, n, t) : typeof ((_c2 = f == null ? void 0 : f.nodeClass) == null ? void 0 : _c2.from) == "function" ? f.nodeClass.from(t.schema, n, t) : new We(n);
    return e ? b.tag = e : f.default || (b.tag = f.tag), h && (h.node = b), b;
  }
  function ro(n, e, t) {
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
    return Qi(r, void 0, {
      aliasDuplicateObjects: false,
      keepUndefined: false,
      onAnchor: () => {
        throw new Error("This should not happen, please report a bug.");
      },
      schema: n,
      sourceObjects: /* @__PURE__ */ new Map()
    });
  }
  const Bi = (n) => n == null || typeof n == "object" && !!n[Symbol.iterator]().next().done;
  class ad extends _l {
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
      if (Bi(e)) this.add(t);
      else {
        const [r, ...i] = e, o = this.get(r, true);
        if (Xt(o)) o.addIn(i, t);
        else if (o === void 0 && this.schema) this.set(r, ro(this.schema, i, t));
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
      return i.length === 0 ? !t && Nt(o) ? o.value : o : Xt(o) ? o.getIn(i, t) : void 0;
    }
    hasAllNullValues(e) {
      return this.items.every((t) => {
        if (!Jt(t)) return false;
        const r = t.value;
        return r == null || e && Nt(r) && r.value == null && !r.commentBefore && !r.comment && !r.tag;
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
        else if (o === void 0 && this.schema) this.set(r, ro(this.schema, i, t));
        else throw new Error(`Expected YAML collection at ${r}. Remaining path: ${i}`);
      }
    }
  }
  const Zy = (n) => n.replace(/^(?!$)(?: $)?/gm, "#");
  function ir(n, e) {
    return /^\n+$/.test(n) ? n.substring(1) : e ? n.replace(/^(?! *$)/gm, e) : n;
  }
  const Dr = (n, e, t) => n.endsWith(`
`) ? ir(t, e) : t.includes(`
`) ? `
` + ir(t, e) : (n.endsWith(" ") ? "" : " ") + t, ld = "flow", Va = "block", $s = "quoted";
  function mo(n, e, t = "flow", { indentAtStart: r, lineWidth: i = 80, minContentWidth: o = 20, onFold: c, onOverflow: d } = {}) {
    if (!i || i < 0) return n;
    i < o && (o = 0);
    const h = Math.max(1 + o, 1 + i - e.length);
    if (n.length <= h) return n;
    const f = [], b = {};
    let y = i - e.length;
    typeof r == "number" && (r > i - Math.max(2, o) ? f.push(0) : y = i - r);
    let w, _, S = false, g = -1, T = -1, C = -1;
    t === Va && (g = Fc(n, g, e.length), g !== -1 && (y = g + h));
    for (let R; R = n[g += 1]; ) {
      if (t === $s && R === "\\") {
        switch (T = g, n[g + 1]) {
          case "x":
            g += 3;
            break;
          case "u":
            g += 5;
            break;
          case "U":
            g += 9;
            break;
          default:
            g += 1;
        }
        C = g;
      }
      if (R === `
`) t === Va && (g = Fc(n, g, e.length)), y = g + e.length + h, w = void 0;
      else {
        if (R === " " && _ && _ !== " " && _ !== `
` && _ !== "	") {
          const x = n[g + 1];
          x && x !== " " && x !== `
` && x !== "	" && (w = g);
        }
        if (g >= y) if (w) f.push(w), y = w + h, w = void 0;
        else if (t === $s) {
          for (; _ === " " || _ === "	"; ) _ = R, R = n[g += 1], S = true;
          const x = g > C + 1 ? g - 2 : T - 1;
          if (b[x]) return n;
          f.push(x), b[x] = true, y = x + h, w = void 0;
        } else S = true;
      }
      _ = R;
    }
    if (S && d && d(), f.length === 0) return n;
    c && c();
    let E = n.slice(0, f[0]);
    for (let R = 0; R < f.length; ++R) {
      const x = f[R], M = f[R + 1] || n.length;
      x === 0 ? E = `
${e}${n.slice(0, M)}` : (t === $s && b[x] && (E += `${n[x]}\\`), E += `
${e}${n.slice(x + 1, M)}`);
    }
    return E;
  }
  function Fc(n, e, t) {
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
  function Qy(n, e, t) {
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
  function Gi(n, e) {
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
  function Ya(n, e) {
    if (e.options.singleQuote === false || e.implicitKey && n.includes(`
`) || /[ \t]\n|\n[ \t]/.test(n)) return Gi(n, e);
    const t = e.indent || (vo(n) ? "  " : ""), r = "'" + n.replace(/'/g, "''").replace(/\n+/g, `$&
${t}`) + "'";
    return e.implicitKey ? r : mo(r, t, ld, go(e, false));
  }
  function li(n, e) {
    const { singleQuote: t } = e.options;
    let r;
    if (t === false) r = Gi;
    else {
      const i = n.includes('"'), o = n.includes("'");
      i && !o ? r = Ya : o && !i ? r = Gi : r = t ? Ya : Gi;
    }
    return r(n, e);
  }
  let qa;
  try {
    qa = new RegExp(`(^|(?<!
))
+(?!
|$)`, "g");
  } catch {
    qa = /\n+(?!\n|$)/g;
  }
  function Ws({ comment: n, type: e, value: t }, r, i, o) {
    const { blockQuote: c, commentString: d, lineWidth: h } = r.options;
    if (!c || /\n[\t ]+$/.test(t)) return li(t, r);
    const f = r.indent || (r.forceBlockIndent || vo(t) ? "  " : ""), b = c === "literal" ? true : c === "folded" || e === We.BLOCK_FOLDED ? false : e === We.BLOCK_LITERAL ? true : !Qy(t, h, f.length);
    if (!t) return b ? `|
` : `>
`;
    let y, w;
    for (w = t.length; w > 0; --w) {
      const M = t[w - 1];
      if (M !== `
` && M !== "	" && M !== " ") break;
    }
    let _ = t.substring(w);
    const S = _.indexOf(`
`);
    S === -1 ? y = "-" : t === _ || S !== _.length - 1 ? (y = "+", o && o()) : y = "", _ && (t = t.slice(0, -_.length), _[_.length - 1] === `
` && (_ = _.slice(0, -1)), _ = _.replace(qa, `$&${f}`));
    let g = false, T, C = -1;
    for (T = 0; T < t.length; ++T) {
      const M = t[T];
      if (M === " ") g = true;
      else if (M === `
`) C = T;
      else break;
    }
    let E = t.substring(0, C < T ? C + 1 : T);
    E && (t = t.substring(E.length), E = E.replace(/\n+/g, `$&${f}`));
    let x = (g ? f ? "2" : "1" : "") + y;
    if (n && (x += " " + d(n.replace(/ ?[\r\n]+/g, " ")), i && i()), !b) {
      const M = t.replace(/\n+/g, `
$&`).replace(/(?:^|\n)([\t ].*)(?:([\n\t ]*)\n(?![\n\t ]))?/g, "$1$2").replace(/\n+/g, `$&${f}`);
      let D = false;
      const q = go(r, true);
      c !== "folded" && e !== We.BLOCK_FOLDED && (q.onOverflow = () => {
        D = true;
      });
      const $ = mo(`${E}${M}${_}`, f, Va, q);
      if (!D) return `>${x}
${f}${$}`;
    }
    return t = t.replace(/\n+/g, `$&${f}`), `|${x}
${f}${E}${t}${_}`;
  }
  function e0(n, e, t, r) {
    const { type: i, value: o } = n, { actualString: c, implicitKey: d, indent: h, indentStep: f, inFlow: b } = e;
    if (d && o.includes(`
`) || b && /[[\]{},]/.test(o)) return li(o, e);
    if (/^[\n\t ,[\]{}#&*!|>'"%@`]|^[?-]$|^[?-][ \t]|[\n:][ \t]|[ \t]\n|[\n\t ]#|[\n\t :]$/.test(o)) return d || b || !o.includes(`
`) ? li(o, e) : Ws(n, e, t, r);
    if (!d && !b && i !== We.PLAIN && o.includes(`
`)) return Ws(n, e, t, r);
    if (vo(o)) {
      if (h === "") return e.forceBlockIndent = true, Ws(n, e, t, r);
      if (d && h === f) return li(o, e);
    }
    const y = o.replace(/\n+/g, `$&
${h}`);
    if (c) {
      const w = (g) => {
        var _a2;
        return g.default && g.tag !== "tag:yaml.org,2002:str" && ((_a2 = g.test) == null ? void 0 : _a2.test(y));
      }, { compat: _, tags: S } = e.doc.schema;
      if (S.some(w) || (_ == null ? void 0 : _.some(w))) return li(o, e);
    }
    return d ? y : mo(y, h, ld, go(e, false));
  }
  function kl(n, e, t, r) {
    const { implicitKey: i, inFlow: o } = e, c = typeof n.value == "string" ? n : Object.assign({}, n, {
      value: String(n.value)
    });
    let { type: d } = n;
    d !== We.QUOTE_DOUBLE && /[\x00-\x08\x0b-\x1f\x7f-\x9f\u{D800}-\u{DFFF}]/u.test(c.value) && (d = We.QUOTE_DOUBLE);
    const h = (b) => {
      switch (b) {
        case We.BLOCK_FOLDED:
        case We.BLOCK_LITERAL:
          return i || o ? li(c.value, e) : Ws(c, e, t, r);
        case We.QUOTE_DOUBLE:
          return Gi(c.value, e);
        case We.QUOTE_SINGLE:
          return Ya(c.value, e);
        case We.PLAIN:
          return e0(c, e, t, r);
        default:
          return null;
      }
    };
    let f = h(d);
    if (f === null) {
      const { defaultKeyType: b, defaultStringType: y } = e.options, w = i && b || y;
      if (f = h(w), f === null) throw new Error(`Unsupported default string type ${w}`);
    }
    return f;
  }
  function cd(n, e) {
    const t = Object.assign({
      blockQuote: true,
      commentString: Zy,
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
  function t0(n, e) {
    var _a2;
    if (e.tag) {
      const i = n.filter((o) => o.tag === e.tag);
      if (i.length > 0) return i.find((o) => o.format === e.format) ?? i[0];
    }
    let t, r;
    if (Nt(e)) {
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
  function n0(n, e, { anchors: t, doc: r }) {
    if (!r.directives) return "";
    const i = [], o = (Nt(n) || Xt(n)) && n.anchor;
    o && rd(o) && (t.add(o), i.push(`&${o}`));
    const c = n.tag ?? (e.default ? null : e.tag);
    return c && i.push(r.directives.tagString(c)), i.join(" ");
  }
  function wi(n, e, t, r) {
    var _a2;
    if (Jt(n)) return n.toString(e, t, r);
    if (xi(n)) {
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
    i ?? (i = t0(e.doc.schema.tags, o));
    const c = n0(o, i, e);
    c.length > 0 && (e.indentAtStart = (e.indentAtStart ?? 0) + c.length + 1);
    const d = typeof i.stringify == "function" ? i.stringify(o, e, t, r) : Nt(o) ? kl(o, e, t, r) : o.toString(e, t, r);
    return c ? Nt(o) || d[0] === "{" || d[0] === "[" ? `${c} ${d}` : `${c}
${e.indent}${d}` : d;
  }
  function r0({ key: n, value: e }, t, r, i) {
    const { allNullValues: o, doc: c, indent: d, indentStep: h, options: { commentString: f, indentSeq: b, simpleKeys: y } } = t;
    let w = Kt(n) && n.comment || null;
    if (y) {
      if (w) throw new Error("With simple keys, key nodes cannot have comments");
      if (Xt(n) || !Kt(n) && typeof n == "object") {
        const q = "With simple keys, collection cannot be used as a key value";
        throw new Error(q);
      }
    }
    let _ = !y && (!n || w && e == null && !t.inFlow || Xt(n) || (Nt(n) ? n.type === We.BLOCK_FOLDED || n.type === We.BLOCK_LITERAL : typeof n == "object"));
    t = Object.assign({}, t, {
      allNullValues: false,
      implicitKey: !_ && (y || !o),
      indent: d + h
    });
    let S = false, g = false, T = wi(n, t, () => S = true, () => g = true);
    if (!_ && !t.inFlow && T.length > 1024) {
      if (y) throw new Error("With simple keys, single line scalar must not span more than 1024 characters");
      _ = true;
    }
    if (t.inFlow) {
      if (o || e == null) return S && r && r(), T === "" ? "?" : _ ? `? ${T}` : T;
    } else if (o && !y || e == null && _) return T = `? ${T}`, w && !S ? T += Dr(T, t.indent, f(w)) : g && i && i(), T;
    S && (w = null), _ ? (w && (T += Dr(T, t.indent, f(w))), T = `? ${T}
${d}:`) : (T = `${T}:`, w && (T += Dr(T, t.indent, f(w))));
    let C, E, R;
    Kt(e) ? (C = !!e.spaceBefore, E = e.commentBefore, R = e.comment) : (C = false, E = null, R = null, e && typeof e == "object" && (e = c.createNode(e))), t.implicitKey = false, !_ && !w && Nt(e) && (t.indentAtStart = T.length + 1), g = false, !b && h.length >= 2 && !t.inFlow && !_ && ls(e) && !e.flow && !e.tag && !e.anchor && (t.indent = t.indent.substring(2));
    let x = false;
    const M = wi(e, t, () => x = true, () => g = true);
    let D = " ";
    if (w || C || E) {
      if (D = C ? `
` : "", E) {
        const q = f(E);
        D += `
${ir(q, t.indent)}`;
      }
      M === "" && !t.inFlow ? D === `
` && R && (D = `

`) : D += `
${t.indent}`;
    } else if (!_ && Xt(e)) {
      const q = M[0], $ = M.indexOf(`
`), re = $ !== -1, de = t.inFlow ?? e.flow ?? e.items.length === 0;
      if (re || !de) {
        let j = false;
        if (re && (q === "&" || q === "!")) {
          let G = M.indexOf(" ");
          q === "&" && G !== -1 && G < $ && M[G + 1] === "!" && (G = M.indexOf(" ", G + 1)), (G === -1 || $ < G) && (j = true);
        }
        j || (D = `
${t.indent}`);
      }
    } else (M === "" || M[0] === `
`) && (D = "");
    return T += D + M, t.inFlow ? x && r && r() : R && !x ? T += Dr(T, t.indent, f(R)) : g && i && i(), T;
  }
  function ud(n, e) {
    (n === "debug" || n === "warn") && console.warn(e);
  }
  const As = "<<", ur = {
    identify: (n) => n === As || typeof n == "symbol" && n.description === As,
    default: "key",
    tag: "tag:yaml.org,2002:merge",
    test: /^<<$/,
    resolve: () => Object.assign(new We(Symbol(As)), {
      addToJSMap: dd
    }),
    stringify: () => As
  }, i0 = (n, e) => (ur.identify(e) || Nt(e) && (!e.type || e.type === We.PLAIN) && ur.identify(e.value)) && (n == null ? void 0 : n.doc.schema.tags.some((t) => t.tag === ur.tag && t.default));
  function dd(n, e, t) {
    const r = fd(n, t);
    if (ls(r)) for (const i of r.items) oa(n, e, i);
    else if (Array.isArray(r)) for (const i of r) oa(n, e, i);
    else oa(n, e, r);
  }
  function oa(n, e, t) {
    const r = fd(n, t);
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
  function fd(n, e) {
    return n && xi(e) ? e.resolve(n.doc, n) : e;
  }
  function hd(n, e, { key: t, value: r }) {
    if (Kt(t) && t.addToJSMap) t.addToJSMap(n, e, r);
    else if (i0(n, t)) dd(n, e, r);
    else {
      const i = $n(t, "", n);
      if (e instanceof Map) e.set(i, $n(r, i, n));
      else if (e instanceof Set) e.add(i);
      else {
        const o = s0(t, i, n), c = $n(r, o, n);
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
  function s0(n, e, t) {
    if (e === null) return "";
    if (typeof e != "object") return String(e);
    if (Kt(n) && (t == null ? void 0 : t.doc)) {
      const r = cd(t.doc, {});
      r.anchors = /* @__PURE__ */ new Set();
      for (const o of t.anchors.keys()) r.anchors.add(o.anchor);
      r.inFlow = true, r.inStringifyKey = true;
      const i = n.toString(r);
      if (!t.mapKeyWarned) {
        let o = JSON.stringify(i);
        o.length > 40 && (o = o.substring(0, 36) + '..."'), ud(t.doc.options.logLevel, `Keys with collection values will be stringified due to JS Object restrictions: ${o}. Set mapAsMap: true to use object keys.`), t.mapKeyWarned = true;
      }
      return i;
    }
    return JSON.stringify(e);
  }
  function xl(n, e, t) {
    const r = Qi(n, void 0, t), i = Qi(e, void 0, t);
    return new Sn(r, i);
  }
  class Sn {
    constructor(e, t = null) {
      Object.defineProperty(this, Wn, {
        value: td
      }), this.key = e, this.value = t;
    }
    clone(e) {
      let { key: t, value: r } = this;
      return Kt(t) && (t = t.clone(e)), Kt(r) && (r = r.clone(e)), new Sn(t, r);
    }
    toJSON(e, t) {
      const r = (t == null ? void 0 : t.mapAsMap) ? /* @__PURE__ */ new Map() : {};
      return hd(t, r, this);
    }
    toString(e, t, r) {
      return (e == null ? void 0 : e.doc) ? r0(this, e, t, r) : JSON.stringify(this);
    }
  }
  function pd(n, e, t) {
    return (e.inFlow ?? n.flow ? a0 : o0)(n, e, t);
  }
  function o0({ comment: n, items: e }, t, { blockItemPrefix: r, flowChars: i, itemIndent: o, onChompKeep: c, onComment: d }) {
    const { indent: h, options: { commentString: f } } = t, b = Object.assign({}, t, {
      indent: o,
      type: null
    });
    let y = false;
    const w = [];
    for (let S = 0; S < e.length; ++S) {
      const g = e[S];
      let T = null;
      if (Kt(g)) !y && g.spaceBefore && w.push(""), io(t, w, g.commentBefore, y), g.comment && (T = g.comment);
      else if (Jt(g)) {
        const E = Kt(g.key) ? g.key : null;
        E && (!y && E.spaceBefore && w.push(""), io(t, w, E.commentBefore, y));
      }
      y = false;
      let C = wi(g, b, () => T = null, () => y = true);
      T && (C += Dr(C, o, f(T))), y && T && (y = false), w.push(r + C);
    }
    let _;
    if (w.length === 0) _ = i.start + i.end;
    else {
      _ = w[0];
      for (let S = 1; S < w.length; ++S) {
        const g = w[S];
        _ += g ? `
${h}${g}` : `
`;
      }
    }
    return n ? (_ += `
` + ir(f(n), h), d && d()) : y && c && c(), _;
  }
  function a0({ items: n }, e, { flowChars: t, itemIndent: r }) {
    const { indent: i, indentStep: o, flowCollectionPadding: c, options: { commentString: d } } = e;
    r += o;
    const h = Object.assign({}, e, {
      indent: r,
      inFlow: true,
      type: null
    });
    let f = false, b = 0;
    const y = [];
    for (let S = 0; S < n.length; ++S) {
      const g = n[S];
      let T = null;
      if (Kt(g)) g.spaceBefore && y.push(""), io(e, y, g.commentBefore, false), g.comment && (T = g.comment);
      else if (Jt(g)) {
        const E = Kt(g.key) ? g.key : null;
        E && (E.spaceBefore && y.push(""), io(e, y, E.commentBefore, false), E.comment && (f = true));
        const R = Kt(g.value) ? g.value : null;
        R ? (R.comment && (T = R.comment), R.commentBefore && (f = true)) : g.value == null && (E == null ? void 0 : E.comment) && (T = E.comment);
      }
      T && (f = true);
      let C = wi(g, h, () => T = null);
      f || (f = y.length > b || C.includes(`
`)), S < n.length - 1 ? C += "," : e.options.trailingComma && (e.options.lineWidth > 0 && (f || (f = y.reduce((E, R) => E + R.length + 2, 2) + (C.length + 2) > e.options.lineWidth)), f && (C += ",")), T && (C += Dr(C, r, d(T))), y.push(C), b = y.length;
    }
    const { start: w, end: _ } = t;
    if (y.length === 0) return w + _;
    if (!f) {
      const S = y.reduce((g, T) => g + T.length + 2, 2);
      f = e.options.lineWidth > 0 && S > e.options.lineWidth;
    }
    if (f) {
      let S = w;
      for (const g of y) S += g ? `
${o}${i}${g}` : `
`;
      return `${S}
${i}${_}`;
    } else return `${w}${c}${y.join(" ")}${c}${_}`;
  }
  function io({ indent: n, options: { commentString: e } }, t, r, i) {
    if (r && i && (r = r.replace(/^\n+/, "")), r) {
      const o = ir(e(r), n);
      t.push(o.trimStart());
    }
  }
  function Ur(n, e) {
    const t = Nt(e) ? e.value : e;
    for (const r of n) if (Jt(r) && (r.key === e || r.key === t || Nt(r.key) && r.key.value === t)) return r;
  }
  class Bn extends ad {
    static get tagName() {
      return "tag:yaml.org,2002:map";
    }
    constructor(e) {
      super(Tr, e), this.items = [];
    }
    static from(e, t, r) {
      const { keepUndefined: i, replacer: o } = r, c = new this(e), d = (h, f) => {
        if (typeof o == "function") f = o.call(t, h, f);
        else if (Array.isArray(o) && !o.includes(h)) return;
        (f !== void 0 || i) && c.items.push(xl(h, f, r));
      };
      if (t instanceof Map) for (const [h, f] of t) d(h, f);
      else if (t && typeof t == "object") for (const h of Object.keys(t)) d(h, t[h]);
      return typeof e.sortMapEntries == "function" && c.items.sort(e.sortMapEntries), c;
    }
    add(e, t) {
      var _a2;
      let r;
      Jt(e) ? r = e : !e || typeof e != "object" || !("key" in e) ? r = new Sn(e, e == null ? void 0 : e.value) : r = new Sn(e.key, e.value);
      const i = Ur(this.items, r.key), o = (_a2 = this.schema) == null ? void 0 : _a2.sortMapEntries;
      if (i) {
        if (!t) throw new Error(`Key ${r.key} already set`);
        Nt(i.value) && od(r.value) ? i.value.value = r.value : i.value = r.value;
      } else if (o) {
        const c = this.items.findIndex((d) => o(r, d) < 0);
        c === -1 ? this.items.push(r) : this.items.splice(c, 0, r);
      } else this.items.push(r);
    }
    delete(e) {
      const t = Ur(this.items, e);
      return t ? this.items.splice(this.items.indexOf(t), 1).length > 0 : false;
    }
    get(e, t) {
      var _a2;
      const i = (_a2 = Ur(this.items, e)) == null ? void 0 : _a2.value;
      return (!t && Nt(i) ? i.value : i) ?? void 0;
    }
    has(e) {
      return !!Ur(this.items, e);
    }
    set(e, t) {
      this.add(new Sn(e, t), true);
    }
    toJSON(e, t, r) {
      const i = r ? new r() : (t == null ? void 0 : t.mapAsMap) ? /* @__PURE__ */ new Map() : {};
      (t == null ? void 0 : t.onCreate) && t.onCreate(i);
      for (const o of this.items) hd(t, i, o);
      return i;
    }
    toString(e, t, r) {
      if (!e) return JSON.stringify(this);
      for (const i of this.items) if (!Jt(i)) throw new Error(`Map items must all be pairs; found ${JSON.stringify(i)} instead`);
      return !e.allNullValues && this.hasAllNullValues(false) && (e = Object.assign({}, e, {
        allNullValues: true
      })), pd(this, e, {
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
  const Ei = {
    collection: "map",
    default: true,
    nodeClass: Bn,
    tag: "tag:yaml.org,2002:map",
    resolve(n, e) {
      return as(n) || e("Expected a mapping for this tag"), n;
    },
    createNode: (n, e, t) => Bn.from(n, e, t)
  };
  class zr extends ad {
    static get tagName() {
      return "tag:yaml.org,2002:seq";
    }
    constructor(e) {
      super(ki, e), this.items = [];
    }
    add(e) {
      this.items.push(e);
    }
    delete(e) {
      const t = Ps(e);
      return typeof t != "number" ? false : this.items.splice(t, 1).length > 0;
    }
    get(e, t) {
      const r = Ps(e);
      if (typeof r != "number") return;
      const i = this.items[r];
      return !t && Nt(i) ? i.value : i;
    }
    has(e) {
      const t = Ps(e);
      return typeof t == "number" && t < this.items.length;
    }
    set(e, t) {
      const r = Ps(e);
      if (typeof r != "number") throw new Error(`Expected a valid index, not ${e}.`);
      const i = this.items[r];
      Nt(i) && od(t) ? i.value = t : this.items[r] = t;
    }
    toJSON(e, t) {
      const r = [];
      (t == null ? void 0 : t.onCreate) && t.onCreate(r);
      let i = 0;
      for (const o of this.items) r.push($n(o, String(i++), t));
      return r;
    }
    toString(e, t, r) {
      return e ? pd(this, e, {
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
          o.items.push(Qi(d, void 0, r));
        }
      }
      return o;
    }
  }
  function Ps(n) {
    let e = Nt(n) ? n.value : n;
    return e && typeof e == "string" && (e = Number(e)), typeof e == "number" && Number.isInteger(e) && e >= 0 ? e : null;
  }
  const Ai = {
    collection: "seq",
    default: true,
    nodeClass: zr,
    tag: "tag:yaml.org,2002:seq",
    resolve(n, e) {
      return ls(n) || e("Expected a sequence for this tag"), n;
    },
    createNode: (n, e, t) => zr.from(n, e, t)
  }, yo = {
    identify: (n) => typeof n == "string",
    default: true,
    tag: "tag:yaml.org,2002:str",
    resolve: (n) => n,
    stringify(n, e, t, r) {
      return e = Object.assign({
        actualString: true
      }, e), kl(n, e, t, r);
    }
  }, wo = {
    identify: (n) => n == null,
    createNode: () => new We(null),
    default: true,
    tag: "tag:yaml.org,2002:null",
    test: /^(?:~|[Nn]ull|NULL)?$/,
    resolve: () => new We(null),
    stringify: ({ source: n }, e) => typeof n == "string" && wo.test.test(n) ? n : e.options.nullStr
  }, Tl = {
    identify: (n) => typeof n == "boolean",
    default: true,
    tag: "tag:yaml.org,2002:bool",
    test: /^(?:[Tt]rue|TRUE|[Ff]alse|FALSE)$/,
    resolve: (n) => new We(n[0] === "t" || n[0] === "T"),
    stringify({ source: n, value: e }, t) {
      if (n && Tl.test.test(n)) {
        const r = n[0] === "t" || n[0] === "T";
        if (e === r) return n;
      }
      return e ? t.options.trueStr : t.options.falseStr;
    }
  };
  function Jn({ format: n, minFractionDigits: e, tag: t, value: r }) {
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
  const md = {
    identify: (n) => typeof n == "number",
    default: true,
    tag: "tag:yaml.org,2002:float",
    test: /^(?:[-+]?\.(?:inf|Inf|INF)|\.nan|\.NaN|\.NAN)$/,
    resolve: (n) => n.slice(-3).toLowerCase() === "nan" ? NaN : n[0] === "-" ? Number.NEGATIVE_INFINITY : Number.POSITIVE_INFINITY,
    stringify: Jn
  }, gd = {
    identify: (n) => typeof n == "number",
    default: true,
    tag: "tag:yaml.org,2002:float",
    format: "EXP",
    test: /^[-+]?(?:\.[0-9]+|[0-9]+(?:\.[0-9]*)?)[eE][-+]?[0-9]+$/,
    resolve: (n) => parseFloat(n),
    stringify(n) {
      const e = Number(n.value);
      return isFinite(e) ? e.toExponential() : Jn(n);
    }
  }, vd = {
    identify: (n) => typeof n == "number",
    default: true,
    tag: "tag:yaml.org,2002:float",
    test: /^[-+]?(?:\.[0-9]+|[0-9]+\.[0-9]*)$/,
    resolve(n) {
      const e = new We(parseFloat(n)), t = n.indexOf(".");
      return t !== -1 && n[n.length - 1] === "0" && (e.minFractionDigits = n.length - t - 1), e;
    },
    stringify: Jn
  }, bo = (n) => typeof n == "bigint" || Number.isInteger(n), El = (n, e, t, { intAsBigInt: r }) => r ? BigInt(n) : parseInt(n.substring(e), t);
  function yd(n, e, t) {
    const { value: r } = n;
    return bo(r) && r >= 0 ? t + r.toString(e) : Jn(n);
  }
  const wd = {
    identify: (n) => bo(n) && n >= 0,
    default: true,
    tag: "tag:yaml.org,2002:int",
    format: "OCT",
    test: /^0o[0-7]+$/,
    resolve: (n, e, t) => El(n, 2, 8, t),
    stringify: (n) => yd(n, 8, "0o")
  }, bd = {
    identify: bo,
    default: true,
    tag: "tag:yaml.org,2002:int",
    test: /^[-+]?[0-9]+$/,
    resolve: (n, e, t) => El(n, 0, 10, t),
    stringify: Jn
  }, _d = {
    identify: (n) => bo(n) && n >= 0,
    default: true,
    tag: "tag:yaml.org,2002:int",
    format: "HEX",
    test: /^0x[0-9a-fA-F]+$/,
    resolve: (n, e, t) => El(n, 2, 16, t),
    stringify: (n) => yd(n, 16, "0x")
  }, l0 = [
    Ei,
    Ai,
    yo,
    wo,
    Tl,
    wd,
    bd,
    _d,
    md,
    gd,
    vd
  ];
  function Nc(n) {
    return typeof n == "bigint" || Number.isInteger(n);
  }
  const Ms = ({ value: n }) => JSON.stringify(n), c0 = [
    {
      identify: (n) => typeof n == "string",
      default: true,
      tag: "tag:yaml.org,2002:str",
      resolve: (n) => n,
      stringify: Ms
    },
    {
      identify: (n) => n == null,
      createNode: () => new We(null),
      default: true,
      tag: "tag:yaml.org,2002:null",
      test: /^null$/,
      resolve: () => null,
      stringify: Ms
    },
    {
      identify: (n) => typeof n == "boolean",
      default: true,
      tag: "tag:yaml.org,2002:bool",
      test: /^true$|^false$/,
      resolve: (n) => n === "true",
      stringify: Ms
    },
    {
      identify: Nc,
      default: true,
      tag: "tag:yaml.org,2002:int",
      test: /^-?(?:0|[1-9][0-9]*)$/,
      resolve: (n, e, { intAsBigInt: t }) => t ? BigInt(n) : parseInt(n, 10),
      stringify: ({ value: n }) => Nc(n) ? n.toString() : JSON.stringify(n)
    },
    {
      identify: (n) => typeof n == "number",
      default: true,
      tag: "tag:yaml.org,2002:float",
      test: /^-?(?:0|[1-9][0-9]*)(?:\.[0-9]*)?(?:[eE][-+]?[0-9]+)?$/,
      resolve: (n) => parseFloat(n),
      stringify: Ms
    }
  ], u0 = {
    default: true,
    tag: "",
    test: /^/,
    resolve(n, e) {
      return e(`Unresolved plain scalar ${JSON.stringify(n)}`), n;
    }
  }, d0 = [
    Ei,
    Ai
  ].concat(c0, u0), Al = {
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
      if (e ?? (e = We.BLOCK_LITERAL), e !== We.QUOTE_DOUBLE) {
        const h = Math.max(r.options.lineWidth - r.indent.length, r.options.minContentWidth), f = Math.ceil(d.length / h), b = new Array(f);
        for (let y = 0, w = 0; y < f; ++y, w += h) b[y] = d.substr(w, h);
        d = b.join(e === We.BLOCK_LITERAL ? `
` : " ");
      }
      return kl({
        comment: n,
        type: e,
        value: d
      }, r, i, o);
    }
  };
  function Sd(n, e) {
    if (ls(n)) for (let t = 0; t < n.items.length; ++t) {
      let r = n.items[t];
      if (!Jt(r)) {
        if (as(r)) {
          r.items.length > 1 && e("Each pair must have its own sequence indicator");
          const i = r.items[0] || new Sn(new We(null));
          if (r.commentBefore && (i.key.commentBefore = i.key.commentBefore ? `${r.commentBefore}
${i.key.commentBefore}` : r.commentBefore), r.comment) {
            const o = i.value ?? i.key;
            o.comment = o.comment ? `${r.comment}
${o.comment}` : r.comment;
          }
          r = i;
        }
        n.items[t] = Jt(r) ? r : new Sn(r);
      }
    }
    else e("Expected a sequence for this tag");
    return n;
  }
  function kd(n, e, t) {
    const { replacer: r } = t, i = new zr(n);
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
      i.items.push(xl(d, h, t));
    }
    return i;
  }
  const Pl = {
    collection: "seq",
    default: false,
    tag: "tag:yaml.org,2002:pairs",
    resolve: Sd,
    createNode: kd
  };
  class hi extends zr {
    constructor() {
      super(), this.add = Bn.prototype.add.bind(this), this.delete = Bn.prototype.delete.bind(this), this.get = Bn.prototype.get.bind(this), this.has = Bn.prototype.has.bind(this), this.set = Bn.prototype.set.bind(this), this.tag = hi.tag;
    }
    toJSON(e, t) {
      if (!t) return super.toJSON(e);
      const r = /* @__PURE__ */ new Map();
      (t == null ? void 0 : t.onCreate) && t.onCreate(r);
      for (const i of this.items) {
        let o, c;
        if (Jt(i) ? (o = $n(i.key, "", t), c = $n(i.value, o, t)) : o = $n(i, "", t), r.has(o)) throw new Error("Ordered maps must not include duplicate keys");
        r.set(o, c);
      }
      return r;
    }
    static from(e, t, r) {
      const i = kd(e, t, r), o = new this();
      return o.items = i.items, o;
    }
  }
  hi.tag = "tag:yaml.org,2002:omap";
  const Ml = {
    collection: "seq",
    identify: (n) => n instanceof Map,
    nodeClass: hi,
    default: false,
    tag: "tag:yaml.org,2002:omap",
    resolve(n, e) {
      const t = Sd(n, e), r = [];
      for (const { key: i } of t.items) Nt(i) && (r.includes(i.value) ? e(`Ordered maps must not include duplicate keys: ${i.value}`) : r.push(i.value));
      return Object.assign(new hi(), t);
    },
    createNode: (n, e, t) => hi.from(n, e, t)
  };
  function xd({ value: n, source: e }, t) {
    return e && (n ? Td : Ed).test.test(e) ? e : n ? t.options.trueStr : t.options.falseStr;
  }
  const Td = {
    identify: (n) => n === true,
    default: true,
    tag: "tag:yaml.org,2002:bool",
    test: /^(?:Y|y|[Yy]es|YES|[Tt]rue|TRUE|[Oo]n|ON)$/,
    resolve: () => new We(true),
    stringify: xd
  }, Ed = {
    identify: (n) => n === false,
    default: true,
    tag: "tag:yaml.org,2002:bool",
    test: /^(?:N|n|[Nn]o|NO|[Ff]alse|FALSE|[Oo]ff|OFF)$/,
    resolve: () => new We(false),
    stringify: xd
  }, f0 = {
    identify: (n) => typeof n == "number",
    default: true,
    tag: "tag:yaml.org,2002:float",
    test: /^(?:[-+]?\.(?:inf|Inf|INF)|\.nan|\.NaN|\.NAN)$/,
    resolve: (n) => n.slice(-3).toLowerCase() === "nan" ? NaN : n[0] === "-" ? Number.NEGATIVE_INFINITY : Number.POSITIVE_INFINITY,
    stringify: Jn
  }, h0 = {
    identify: (n) => typeof n == "number",
    default: true,
    tag: "tag:yaml.org,2002:float",
    format: "EXP",
    test: /^[-+]?(?:[0-9][0-9_]*)?(?:\.[0-9_]*)?[eE][-+]?[0-9]+$/,
    resolve: (n) => parseFloat(n.replace(/_/g, "")),
    stringify(n) {
      const e = Number(n.value);
      return isFinite(e) ? e.toExponential() : Jn(n);
    }
  }, p0 = {
    identify: (n) => typeof n == "number",
    default: true,
    tag: "tag:yaml.org,2002:float",
    test: /^[-+]?(?:[0-9][0-9_]*)?\.[0-9_]*$/,
    resolve(n) {
      const e = new We(parseFloat(n.replace(/_/g, ""))), t = n.indexOf(".");
      if (t !== -1) {
        const r = n.substring(t + 1).replace(/_/g, "");
        r[r.length - 1] === "0" && (e.minFractionDigits = r.length);
      }
      return e;
    },
    stringify: Jn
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
  function Cl(n, e, t) {
    const { value: r } = n;
    if (cs(r)) {
      const i = r.toString(e);
      return r < 0 ? "-" + t + i.substr(1) : t + i;
    }
    return Jn(n);
  }
  const m0 = {
    identify: cs,
    default: true,
    tag: "tag:yaml.org,2002:int",
    format: "BIN",
    test: /^[-+]?0b[0-1_]+$/,
    resolve: (n, e, t) => _o(n, 2, 2, t),
    stringify: (n) => Cl(n, 2, "0b")
  }, g0 = {
    identify: cs,
    default: true,
    tag: "tag:yaml.org,2002:int",
    format: "OCT",
    test: /^[-+]?0[0-7_]+$/,
    resolve: (n, e, t) => _o(n, 1, 8, t),
    stringify: (n) => Cl(n, 8, "0")
  }, v0 = {
    identify: cs,
    default: true,
    tag: "tag:yaml.org,2002:int",
    test: /^[-+]?[0-9][0-9_]*$/,
    resolve: (n, e, t) => _o(n, 0, 10, t),
    stringify: Jn
  }, y0 = {
    identify: cs,
    default: true,
    tag: "tag:yaml.org,2002:int",
    format: "HEX",
    test: /^[-+]?0x[0-9a-fA-F_]+$/,
    resolve: (n, e, t) => _o(n, 2, 16, t),
    stringify: (n) => Cl(n, 16, "0x")
  };
  class pi extends Bn {
    constructor(e) {
      super(e), this.tag = pi.tag;
    }
    add(e) {
      let t;
      Jt(e) ? t = e : e && typeof e == "object" && "key" in e && "value" in e && e.value === null ? t = new Sn(e.key, null) : t = new Sn(e, null), Ur(this.items, t.key) || this.items.push(t);
    }
    get(e, t) {
      const r = Ur(this.items, e);
      return !t && Jt(r) ? Nt(r.key) ? r.key.value : r.key : r;
    }
    set(e, t) {
      if (typeof t != "boolean") throw new Error(`Expected boolean value for set(key, value) in a YAML set, not ${typeof t}`);
      const r = Ur(this.items, e);
      r && !t ? this.items.splice(this.items.indexOf(r), 1) : !r && t && this.items.push(new Sn(e));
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
      if (t && Symbol.iterator in Object(t)) for (let c of t) typeof i == "function" && (c = i.call(t, c, c)), o.items.push(xl(c, null, r));
      return o;
    }
  }
  pi.tag = "tag:yaml.org,2002:set";
  const Rl = {
    collection: "map",
    identify: (n) => n instanceof Set,
    nodeClass: pi,
    default: false,
    tag: "tag:yaml.org,2002:set",
    createNode: (n, e, t) => pi.from(n, e, t),
    resolve(n, e) {
      if (as(n)) {
        if (n.hasAllNullValues(true)) return Object.assign(new pi(), n);
        e("Set items must all have null values");
      } else e("Expected a mapping for this tag");
      return n;
    }
  };
  function Il(n, e) {
    const t = n[0], r = t === "-" || t === "+" ? n.substring(1) : n, i = (c) => e ? BigInt(c) : Number(c), o = r.replace(/_/g, "").split(":").reduce((c, d) => c * i(60) + i(d), i(0));
    return t === "-" ? i(-1) * o : o;
  }
  function Ad(n) {
    let { value: e } = n, t = (c) => c;
    if (typeof e == "bigint") t = (c) => BigInt(c);
    else if (isNaN(e) || !isFinite(e)) return Jn(n);
    let r = "";
    e < 0 && (r = "-", e *= t(-1));
    const i = t(60), o = [
      e % i
    ];
    return e < 60 ? o.unshift(0) : (e = (e - o[0]) / i, o.unshift(e % i), e >= 60 && (e = (e - o[0]) / i, o.unshift(e))), r + o.map((c) => String(c).padStart(2, "0")).join(":").replace(/000000\d*$/, "");
  }
  const Pd = {
    identify: (n) => typeof n == "bigint" || Number.isInteger(n),
    default: true,
    tag: "tag:yaml.org,2002:int",
    format: "TIME",
    test: /^[-+]?[0-9][0-9_]*(?::[0-5]?[0-9])+$/,
    resolve: (n, e, { intAsBigInt: t }) => Il(n, t),
    stringify: Ad
  }, Md = {
    identify: (n) => typeof n == "number",
    default: true,
    tag: "tag:yaml.org,2002:float",
    format: "TIME",
    test: /^[-+]?[0-9][0-9_]*(?::[0-5]?[0-9])+\.[0-9_]*$/,
    resolve: (n) => Il(n, false),
    stringify: Ad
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
        let y = Il(b, false);
        Math.abs(y) < 30 && (y *= 60), f -= 6e4 * y;
      }
      return new Date(f);
    },
    stringify: ({ value: n }) => (n == null ? void 0 : n.toISOString().replace(/(T00:00:00)?\.000Z$/, "")) ?? ""
  }, Dc = [
    Ei,
    Ai,
    yo,
    wo,
    Td,
    Ed,
    m0,
    g0,
    v0,
    y0,
    f0,
    h0,
    p0,
    Al,
    ur,
    Ml,
    Pl,
    Rl,
    Pd,
    Md,
    So
  ], Uc = /* @__PURE__ */ new Map([
    [
      "core",
      l0
    ],
    [
      "failsafe",
      [
        Ei,
        Ai,
        yo
      ]
    ],
    [
      "json",
      d0
    ],
    [
      "yaml11",
      Dc
    ],
    [
      "yaml-1.1",
      Dc
    ]
  ]), Bc = {
    binary: Al,
    bool: Tl,
    float: vd,
    floatExp: gd,
    floatNaN: md,
    floatTime: Md,
    int: bd,
    intHex: _d,
    intOct: wd,
    intTime: Pd,
    map: Ei,
    merge: ur,
    null: wo,
    omap: Ml,
    pairs: Pl,
    seq: Ai,
    set: Rl,
    timestamp: So
  }, w0 = {
    "tag:yaml.org,2002:binary": Al,
    "tag:yaml.org,2002:merge": ur,
    "tag:yaml.org,2002:omap": Ml,
    "tag:yaml.org,2002:pairs": Pl,
    "tag:yaml.org,2002:set": Rl,
    "tag:yaml.org,2002:timestamp": So
  };
  function aa(n, e, t) {
    const r = Uc.get(e);
    if (r && !n) return t && !r.includes(ur) ? r.concat(ur) : r.slice();
    let i = r;
    if (!i) if (Array.isArray(n)) i = [];
    else {
      const o = Array.from(Uc.keys()).filter((c) => c !== "yaml11").map((c) => JSON.stringify(c)).join(", ");
      throw new Error(`Unknown schema "${e}"; use one of ${o} or define customTags array`);
    }
    if (Array.isArray(n)) for (const o of n) i = i.concat(o);
    else typeof n == "function" && (i = n(i.slice()));
    return t && (i = i.concat(ur)), i.reduce((o, c) => {
      const d = typeof c == "string" ? Bc[c] : c;
      if (!d) {
        const h = JSON.stringify(c), f = Object.keys(Bc).map((b) => JSON.stringify(b)).join(", ");
        throw new Error(`Unknown custom tag ${h}; use one of ${f}`);
      }
      return o.includes(d) || o.push(d), o;
    }, []);
  }
  const b0 = (n, e) => n.key < e.key ? -1 : n.key > e.key ? 1 : 0;
  class Ll {
    constructor({ compat: e, customTags: t, merge: r, resolveKnownTags: i, schema: o, sortMapEntries: c, toStringDefaults: d }) {
      this.compat = Array.isArray(e) ? aa(e, "compat") : e ? aa(null, e) : null, this.name = typeof o == "string" && o || "core", this.knownTags = i ? w0 : {}, this.tags = aa(t, this.name, r), this.toStringOptions = d ?? null, Object.defineProperty(this, Tr, {
        value: Ei
      }), Object.defineProperty(this, er, {
        value: yo
      }), Object.defineProperty(this, ki, {
        value: Ai
      }), this.sortMapEntries = typeof c == "function" ? c : c === true ? b0 : null;
    }
    clone() {
      const e = Object.create(Ll.prototype, Object.getOwnPropertyDescriptors(this));
      return e.tags = this.tags.slice(), e;
    }
  }
  function _0(n, e) {
    var _a2;
    const t = [];
    let r = e.directives === true;
    if (e.directives !== false && n.directives) {
      const h = n.directives.toString(n);
      h ? (t.push(h), r = true) : n.directives.docStart && (r = true);
    }
    r && t.push("---");
    const i = cd(n, e), { commentString: o } = i.options;
    if (n.commentBefore) {
      t.length !== 1 && t.unshift("");
      const h = o(n.commentBefore);
      t.unshift(ir(h, ""));
    }
    let c = false, d = null;
    if (n.contents) {
      if (Kt(n.contents)) {
        if (n.contents.spaceBefore && r && t.push(""), n.contents.commentBefore) {
          const b = o(n.contents.commentBefore);
          t.push(ir(b, ""));
        }
        i.forceBlockIndent = !!n.comment, d = n.contents.comment;
      }
      const h = d ? void 0 : () => c = true;
      let f = wi(n.contents, i, () => d = null, h);
      d && (f += Dr(f, "", o(d))), (f[0] === "|" || f[0] === ">") && t[t.length - 1] === "---" ? t[t.length - 1] = `--- ${f}` : t.push(f);
    } else t.push(wi(n.contents, i));
    if ((_a2 = n.directives) == null ? void 0 : _a2.docEnd) if (n.comment) {
      const h = o(n.comment);
      h.includes(`
`) ? (t.push("..."), t.push(ir(h, ""))) : t.push(`... ${h}`);
    } else t.push("...");
    else {
      let h = n.comment;
      h && c && (h = h.replace(/^\n+/, "")), h && ((!c || d) && t[t.length - 1] !== "" && t.push(""), t.push(ir(o(h), "")));
    }
    return t.join(`
`) + `
`;
  }
  class us {
    constructor(e, t, r) {
      this.commentBefore = null, this.comment = null, this.errors = [], this.warnings = [], Object.defineProperty(this, Wn, {
        value: Ha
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
        [Wn]: {
          value: Ha
        }
      });
      return e.commentBefore = this.commentBefore, e.comment = this.comment, e.errors = this.errors.slice(), e.warnings = this.warnings.slice(), e.options = Object.assign({}, this.options), this.directives && (e.directives = this.directives.clone()), e.schema = this.schema.clone(), e.contents = Kt(this.contents) ? this.contents.clone(e.schema) : this.contents, this.range && (e.range = this.range.slice()), e;
    }
    add(e) {
      ti(this.contents) && this.contents.add(e);
    }
    addIn(e, t) {
      ti(this.contents) && this.contents.addIn(e, t);
    }
    createAlias(e, t) {
      if (!e.anchor) {
        const r = id(this);
        e.anchor = !t || r.has(t) ? sd(t || "a", r) : t;
      }
      return new Sl(e.anchor);
    }
    createNode(e, t, r) {
      let i;
      if (typeof t == "function") e = t.call({
        "": e
      }, "", e), i = t;
      else if (Array.isArray(t)) {
        const T = (E) => typeof E == "number" || E instanceof String || E instanceof Number, C = t.filter(T).map(String);
        C.length > 0 && (t = t.concat(C)), i = t;
      } else r === void 0 && t && (r = t, t = void 0);
      const { aliasDuplicateObjects: o, anchorPrefix: c, flow: d, keepUndefined: h, onTagObj: f, tag: b } = r ?? {}, { onAnchor: y, setAnchors: w, sourceObjects: _ } = Xy(this, c || "a"), S = {
        aliasDuplicateObjects: o ?? true,
        keepUndefined: h ?? false,
        onAnchor: y,
        onTagObj: f,
        replacer: i,
        schema: this.schema,
        sourceObjects: _
      }, g = Qi(e, b, S);
      return d && Xt(g) && (g.flow = true), w(), g;
    }
    createPair(e, t, r = {}) {
      const i = this.createNode(e, null, r), o = this.createNode(t, null, r);
      return new Sn(i, o);
    }
    delete(e) {
      return ti(this.contents) ? this.contents.delete(e) : false;
    }
    deleteIn(e) {
      return Bi(e) ? this.contents == null ? false : (this.contents = null, true) : ti(this.contents) ? this.contents.deleteIn(e) : false;
    }
    get(e, t) {
      return Xt(this.contents) ? this.contents.get(e, t) : void 0;
    }
    getIn(e, t) {
      return Bi(e) ? !t && Nt(this.contents) ? this.contents.value : this.contents : Xt(this.contents) ? this.contents.getIn(e, t) : void 0;
    }
    has(e) {
      return Xt(this.contents) ? this.contents.has(e) : false;
    }
    hasIn(e) {
      return Bi(e) ? this.contents !== void 0 : Xt(this.contents) ? this.contents.hasIn(e) : false;
    }
    set(e, t) {
      this.contents == null ? this.contents = ro(this.schema, [
        e
      ], t) : ti(this.contents) && this.contents.set(e, t);
    }
    setIn(e, t) {
      Bi(e) ? this.contents = t : this.contents == null ? this.contents = ro(this.schema, Array.from(e), t) : ti(this.contents) && this.contents.setIn(e, t);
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
      else if (r) this.schema = new Ll(Object.assign(r, t));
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
      }, h = $n(this.contents, t ?? "", d);
      if (typeof o == "function") for (const { count: f, res: b } of d.anchors.values()) o(b, f);
      return typeof c == "function" ? ai(c, {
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
      return _0(this, e);
    }
  }
  function ti(n) {
    if (Xt(n)) return true;
    throw new Error("Expected a YAML collection as document contents");
  }
  class Cd extends Error {
    constructor(e, t, r, i) {
      super(), this.name = e, this.code = r, this.message = i, this.pos = t;
    }
  }
  class $i extends Cd {
    constructor(e, t, r) {
      super("YAMLParseError", e, t, r);
    }
  }
  class S0 extends Cd {
    constructor(e, t, r) {
      super("YAMLWarning", e, t, r);
    }
  }
  const $c = (n, e) => (t) => {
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
  function bi(n, { flow: e, indicator: t, next: r, offset: i, onError: o, parentIndent: c, startOnNewline: d }) {
    let h = false, f = d, b = d, y = "", w = "", _ = false, S = false, g = null, T = null, C = null, E = null, R = null, x = null, M = null;
    for (const $ of n) switch (S && ($.type !== "space" && $.type !== "newline" && $.type !== "comma" && o($.offset, "MISSING_CHAR", "Tags and anchors must be separated from the next token by white space"), S = false), g && (f && $.type !== "comment" && $.type !== "newline" && o(g, "TAB_AS_INDENT", "Tabs are not allowed as indentation"), g = null), $.type) {
      case "space":
        !e && (t !== "doc-start" || (r == null ? void 0 : r.type) !== "flow-collection") && $.source.includes("	") && (g = $), b = true;
        break;
      case "comment": {
        b || o($, "MISSING_CHAR", "Comments must be separated from other tokens by white space characters");
        const re = $.source.substring(1) || " ";
        y ? y += w + re : y = re, w = "", f = false;
        break;
      }
      case "newline":
        f ? y ? y += $.source : (!x || t !== "seq-item-ind") && (h = true) : w += $.source, f = true, _ = true, (T || C) && (E = $), b = true;
        break;
      case "anchor":
        T && o($, "MULTIPLE_ANCHORS", "A node can have at most one anchor"), $.source.endsWith(":") && o($.offset + $.source.length - 1, "BAD_ALIAS", "Anchor ending in : is ambiguous", true), T = $, M ?? (M = $.offset), f = false, b = false, S = true;
        break;
      case "tag": {
        C && o($, "MULTIPLE_TAGS", "A node can have at most one tag"), C = $, M ?? (M = $.offset), f = false, b = false, S = true;
        break;
      }
      case t:
        (T || C) && o($, "BAD_PROP_ORDER", `Anchors and tags must be after the ${$.source} indicator`), x && o($, "UNEXPECTED_TOKEN", `Unexpected ${$.source} in ${e ?? "collection"}`), x = $, f = t === "seq-item-ind" || t === "explicit-key-ind", b = false;
        break;
      case "comma":
        if (e) {
          R && o($, "UNEXPECTED_TOKEN", `Unexpected , in ${e}`), R = $, f = false, b = false;
          break;
        }
      default:
        o($, "UNEXPECTED_TOKEN", `Unexpected ${$.type} token`), f = false, b = false;
    }
    const D = n[n.length - 1], q = D ? D.offset + D.source.length : i;
    return S && r && r.type !== "space" && r.type !== "newline" && r.type !== "comma" && (r.type !== "scalar" || r.source !== "") && o(r.offset, "MISSING_CHAR", "Tags and anchors must be separated from the next token by white space"), g && (f && g.indent <= c || (r == null ? void 0 : r.type) === "block-map" || (r == null ? void 0 : r.type) === "block-seq") && o(g, "TAB_AS_INDENT", "Tabs are not allowed as indentation"), {
      comma: R,
      found: x,
      spaceBefore: h,
      comment: y,
      hasNewline: _,
      anchor: T,
      tag: C,
      newlineAfterProp: E,
      end: q,
      start: M ?? q
    };
  }
  function es(n) {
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
          if (es(e.key) || es(e.value)) return true;
        }
        return false;
      default:
        return true;
    }
  }
  function ja(n, e, t) {
    if ((e == null ? void 0 : e.type) === "flow-collection") {
      const r = e.end[0];
      r.indent === n && (r.source === "]" || r.source === "}") && es(e) && t(r, "BAD_INDENT", "Flow end indicator should be more indented than parent", true);
    }
  }
  function Rd(n, e, t) {
    const { uniqueKeys: r } = n.options;
    if (r === false) return false;
    const i = typeof r == "function" ? r : (o, c) => o === c || Nt(o) && Nt(c) && o.value === c.value;
    return e.some((o) => i(o.key, t));
  }
  const Wc = "All mapping items must start at the same column";
  function k0({ composeNode: n, composeEmptyNode: e }, t, r, i, o) {
    var _a2;
    const c = (o == null ? void 0 : o.nodeClass) ?? Bn, d = new c(t.schema);
    t.atRoot && (t.atRoot = false);
    let h = r.offset, f = null;
    for (const b of r.items) {
      const { start: y, key: w, sep: _, value: S } = b, g = bi(y, {
        indicator: "explicit-key-ind",
        next: w ?? (_ == null ? void 0 : _[0]),
        offset: h,
        onError: i,
        parentIndent: r.indent,
        startOnNewline: true
      }), T = !g.found;
      if (T) {
        if (w && (w.type === "block-seq" ? i(h, "BLOCK_AS_IMPLICIT_KEY", "A block sequence may not be used as an implicit map key") : "indent" in w && w.indent !== r.indent && i(h, "BAD_INDENT", Wc)), !g.anchor && !g.tag && !_) {
          f = g.end, g.comment && (d.comment ? d.comment += `
` + g.comment : d.comment = g.comment);
          continue;
        }
        (g.newlineAfterProp || es(w)) && i(w ?? y[y.length - 1], "MULTILINE_IMPLICIT_KEY", "Implicit keys need to be on a single line");
      } else ((_a2 = g.found) == null ? void 0 : _a2.indent) !== r.indent && i(h, "BAD_INDENT", Wc);
      t.atKey = true;
      const C = g.end, E = w ? n(t, w, g, i) : e(t, C, y, null, g, i);
      t.schema.compat && ja(r.indent, w, i), t.atKey = false, Rd(t, d.items, E) && i(C, "DUPLICATE_KEY", "Map keys must be unique");
      const R = bi(_ ?? [], {
        indicator: "map-value-ind",
        next: S,
        offset: E.range[2],
        onError: i,
        parentIndent: r.indent,
        startOnNewline: !w || w.type === "block-scalar"
      });
      if (h = R.end, R.found) {
        T && ((S == null ? void 0 : S.type) === "block-map" && !R.hasNewline && i(h, "BLOCK_AS_IMPLICIT_KEY", "Nested mappings are not allowed in compact mappings"), t.options.strict && g.start < R.found.offset - 1024 && i(E.range, "KEY_OVER_1024_CHARS", "The : indicator must be at most 1024 chars after the start of an implicit block mapping key"));
        const x = S ? n(t, S, R, i) : e(t, h, _, null, R, i);
        t.schema.compat && ja(r.indent, S, i), h = x.range[2];
        const M = new Sn(E, x);
        t.options.keepSourceTokens && (M.srcToken = b), d.items.push(M);
      } else {
        T && i(E.range, "MISSING_CHAR", "Implicit map keys need to be followed by map values"), R.comment && (E.comment ? E.comment += `
` + R.comment : E.comment = R.comment);
        const x = new Sn(E);
        t.options.keepSourceTokens && (x.srcToken = b), d.items.push(x);
      }
    }
    return f && f < h && i(f, "IMPOSSIBLE", "Map comment with trailing content"), d.range = [
      r.offset,
      h,
      f ?? h
    ], d;
  }
  function x0({ composeNode: n, composeEmptyNode: e }, t, r, i, o) {
    const c = (o == null ? void 0 : o.nodeClass) ?? zr, d = new c(t.schema);
    t.atRoot && (t.atRoot = false), t.atKey && (t.atKey = false);
    let h = r.offset, f = null;
    for (const { start: b, value: y } of r.items) {
      const w = bi(b, {
        indicator: "seq-item-ind",
        next: y,
        offset: h,
        onError: i,
        parentIndent: r.indent,
        startOnNewline: true
      });
      if (!w.found) if (w.anchor || w.tag || y) (y == null ? void 0 : y.type) === "block-seq" ? i(w.end, "BAD_INDENT", "All sequence items must start at the same column") : i(h, "MISSING_CHAR", "Sequence item without - indicator");
      else {
        f = w.end, w.comment && (d.comment = w.comment);
        continue;
      }
      const _ = y ? n(t, y, w, i) : e(t, w.end, b, null, w, i);
      t.schema.compat && ja(r.indent, y, i), h = _.range[2], d.items.push(_);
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
  const la = "Block collections are not allowed within flow collections", ca = (n) => n && (n.type === "block-map" || n.type === "block-seq");
  function T0({ composeNode: n, composeEmptyNode: e }, t, r, i, o) {
    var _a2;
    const c = r.start.source === "{", d = c ? "flow map" : "flow sequence", h = (o == null ? void 0 : o.nodeClass) ?? (c ? Bn : zr), f = new h(t.schema);
    f.flow = true;
    const b = t.atRoot;
    b && (t.atRoot = false), t.atKey && (t.atKey = false);
    let y = r.offset + r.start.source.length;
    for (let T = 0; T < r.items.length; ++T) {
      const C = r.items[T], { start: E, key: R, sep: x, value: M } = C, D = bi(E, {
        flow: d,
        indicator: "explicit-key-ind",
        next: R ?? (x == null ? void 0 : x[0]),
        offset: y,
        onError: i,
        parentIndent: r.indent,
        startOnNewline: false
      });
      if (!D.found) {
        if (!D.anchor && !D.tag && !x && !M) {
          T === 0 && D.comma ? i(D.comma, "UNEXPECTED_TOKEN", `Unexpected , in ${d}`) : T < r.items.length - 1 && i(D.start, "UNEXPECTED_TOKEN", `Unexpected empty item in ${d}`), D.comment && (f.comment ? f.comment += `
` + D.comment : f.comment = D.comment), y = D.end;
          continue;
        }
        !c && t.options.strict && es(R) && i(R, "MULTILINE_IMPLICIT_KEY", "Implicit keys of flow sequence pairs need to be on a single line");
      }
      if (T === 0) D.comma && i(D.comma, "UNEXPECTED_TOKEN", `Unexpected , in ${d}`);
      else if (D.comma || i(D.start, "MISSING_CHAR", `Missing , between ${d} items`), D.comment) {
        let q = "";
        e: for (const $ of E) switch ($.type) {
          case "comma":
          case "space":
            break;
          case "comment":
            q = $.source.substring(1);
            break e;
          default:
            break e;
        }
        if (q) {
          let $ = f.items[f.items.length - 1];
          Jt($) && ($ = $.value ?? $.key), $.comment ? $.comment += `
` + q : $.comment = q, D.comment = D.comment.substring(q.length + 1);
        }
      }
      if (!c && !x && !D.found) {
        const q = M ? n(t, M, D, i) : e(t, D.end, x, null, D, i);
        f.items.push(q), y = q.range[2], ca(M) && i(q.range, "BLOCK_IN_FLOW", la);
      } else {
        t.atKey = true;
        const q = D.end, $ = R ? n(t, R, D, i) : e(t, q, E, null, D, i);
        ca(R) && i($.range, "BLOCK_IN_FLOW", la), t.atKey = false;
        const re = bi(x ?? [], {
          flow: d,
          indicator: "map-value-ind",
          next: M,
          offset: $.range[2],
          onError: i,
          parentIndent: r.indent,
          startOnNewline: false
        });
        if (re.found) {
          if (!c && !D.found && t.options.strict) {
            if (x) for (const G of x) {
              if (G === re.found) break;
              if (G.type === "newline") {
                i(G, "MULTILINE_IMPLICIT_KEY", "Implicit keys of flow sequence pairs need to be on a single line");
                break;
              }
            }
            D.start < re.found.offset - 1024 && i(re.found, "KEY_OVER_1024_CHARS", "The : indicator must be at most 1024 chars after the start of an implicit flow sequence key");
          }
        } else M && ("source" in M && ((_a2 = M.source) == null ? void 0 : _a2[0]) === ":" ? i(M, "MISSING_CHAR", `Missing space after : in ${d}`) : i(re.start, "MISSING_CHAR", `Missing , or : between ${d} items`));
        const de = M ? n(t, M, re, i) : re.found ? e(t, re.end, x, null, re, i) : null;
        de ? ca(M) && i(de.range, "BLOCK_IN_FLOW", la) : re.comment && ($.comment ? $.comment += `
` + re.comment : $.comment = re.comment);
        const j = new Sn($, de);
        if (t.options.keepSourceTokens && (j.srcToken = C), c) {
          const G = f;
          Rd(t, G.items, $) && i(q, "DUPLICATE_KEY", "Map keys must be unique"), G.items.push(j);
        } else {
          const G = new Bn(t.schema);
          G.flow = true, G.items.push(j);
          const te = (de ?? $).range;
          G.range = [
            $.range[0],
            te[1],
            te[2]
          ], f.items.push(G);
        }
        y = de ? de.range[2] : re.end;
      }
    }
    const w = c ? "}" : "]", [_, ...S] = r.end;
    let g = y;
    if ((_ == null ? void 0 : _.source) === w) g = _.offset + _.source.length;
    else {
      const T = d[0].toUpperCase() + d.substring(1), C = b ? `${T} must end with a ${w}` : `${T} in block collection must be sufficiently indented and end with a ${w}`;
      i(y, b ? "MISSING_CHAR" : "BAD_INDENT", C), _ && _.source.length !== 1 && S.unshift(_);
    }
    if (S.length > 0) {
      const T = ds(S, g, t.options.strict, i);
      T.comment && (f.comment ? f.comment += `
` + T.comment : f.comment = T.comment), f.range = [
        r.offset,
        g,
        T.offset
      ];
    } else f.range = [
      r.offset,
      g,
      g
    ];
    return f;
  }
  function ua(n, e, t, r, i, o) {
    const c = t.type === "block-map" ? k0(n, e, t, r, o) : t.type === "block-seq" ? x0(n, e, t, r, o) : T0(n, e, t, r, o), d = c.constructor;
    return i === "!" || i === d.tagName ? (c.tag = d.tagName, c) : (i && (c.tag = i), c);
  }
  function E0(n, e, t, r, i) {
    var _a2;
    const o = r.tag, c = o ? e.directives.tagName(o.source, (w) => i(o, "TAG_RESOLVE_FAILED", w)) : null;
    if (t.type === "block-seq") {
      const { anchor: w, newlineAfterProp: _ } = r, S = w && o ? w.offset > o.offset ? w : o : w ?? o;
      S && (!_ || _.offset < S.offset) && i(S, "MISSING_CHAR", "Missing newline after block sequence props");
    }
    const d = t.type === "block-map" ? "map" : t.type === "block-seq" ? "seq" : t.start.source === "{" ? "map" : "seq";
    if (!o || !c || c === "!" || c === Bn.tagName && d === "map" || c === zr.tagName && d === "seq") return ua(n, e, t, i, c);
    let h = e.schema.tags.find((w) => w.tag === c && w.collection === d);
    if (!h) {
      const w = e.schema.knownTags[c];
      if ((w == null ? void 0 : w.collection) === d) e.schema.tags.push(Object.assign({}, w, {
        default: false
      })), h = w;
      else return w ? i(o, "BAD_COLLECTION_TYPE", `${w.tag} used for ${d} collection, but expects ${w.collection ?? "scalar"}`, true) : i(o, "TAG_RESOLVE_FAILED", `Unresolved tag: ${c}`, true), ua(n, e, t, i, c);
    }
    const f = ua(n, e, t, i, c, h), b = ((_a2 = h.resolve) == null ? void 0 : _a2.call(h, f, (w) => i(o, "TAG_RESOLVE_FAILED", w), e.options)) ?? f, y = Kt(b) ? b : new We(b);
    return y.range = f.range, y.tag = c, (h == null ? void 0 : h.format) && (y.format = h.format), y;
  }
  function A0(n, e, t) {
    const r = e.offset, i = P0(e, n.options.strict, t);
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
    const o = i.mode === ">" ? We.BLOCK_FOLDED : We.BLOCK_LITERAL, c = e.source ? M0(e.source) : [];
    let d = c.length;
    for (let g = c.length - 1; g >= 0; --g) {
      const T = c[g][1];
      if (T === "" || T === "\r") d = g;
      else break;
    }
    if (d === 0) {
      const g = i.chomp === "+" && c.length > 0 ? `
`.repeat(Math.max(1, c.length - 1)) : "";
      let T = r + i.length;
      return e.source && (T += e.source.length), {
        value: g,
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
    for (let g = 0; g < d; ++g) {
      const [T, C] = c[g];
      if (C === "" || C === "\r") i.indent === 0 && T.length > h && (h = T.length);
      else {
        T.length < h && t(f + T.length, "MISSING_CHAR", "Block scalars with more-indented leading empty lines must use an explicit indentation indicator"), i.indent === 0 && (h = T.length), b = g, h === 0 && !n.atRoot && t(f, "BAD_INDENT", "Block scalar values in collections must be indented");
        break;
      }
      f += T.length + C.length + 1;
    }
    for (let g = c.length - 1; g >= d; --g) c[g][0].length > h && (d = g + 1);
    let y = "", w = "", _ = false;
    for (let g = 0; g < b; ++g) y += c[g][0].slice(h) + `
`;
    for (let g = b; g < d; ++g) {
      let [T, C] = c[g];
      f += T.length + C.length + 1;
      const E = C[C.length - 1] === "\r";
      if (E && (C = C.slice(0, -1)), C && T.length < h) {
        const x = `Block scalar lines must not be less indented than their ${i.indent ? "explicit indentation indicator" : "first line"}`;
        t(f - C.length - (E ? 2 : 1), "BAD_INDENT", x), T = "";
      }
      o === We.BLOCK_LITERAL ? (y += w + T.slice(h) + C, w = `
`) : T.length > h || C[0] === "	" ? (w === " " ? w = `
` : !_ && w === `
` && (w = `

`), y += w + T.slice(h) + C, w = `
`, _ = true) : C === "" ? w === `
` ? y += `
` : w = `
` : (y += w + C, w = " ", _ = false);
    }
    switch (i.chomp) {
      case "-":
        break;
      case "+":
        for (let g = d; g < c.length; ++g) y += `
` + c[g][0].slice(h);
        y[y.length - 1] !== `
` && (y += `
`);
        break;
      default:
        y += `
`;
    }
    const S = r + i.length + e.source.length;
    return {
      value: y,
      type: o,
      comment: i.comment,
      range: [
        r,
        S,
        S
      ]
    };
  }
  function P0({ offset: n, props: e }, t, r) {
    if (e[0].type !== "block-scalar-header") return r(e[0], "IMPOSSIBLE", "Block scalar header not found"), null;
    const { source: i } = e[0], o = i[0];
    let c = 0, d = "", h = -1;
    for (let w = 1; w < i.length; ++w) {
      const _ = i[w];
      if (!d && (_ === "-" || _ === "+")) d = _;
      else {
        const S = Number(_);
        !c && S ? c = S : h === -1 && (h = n + w);
      }
    }
    h !== -1 && r(h, "UNEXPECTED_TOKEN", `Block scalar header includes extra characters: ${i}`);
    let f = false, b = "", y = i.length;
    for (let w = 1; w < e.length; ++w) {
      const _ = e[w];
      switch (_.type) {
        case "space":
          f = true;
        case "newline":
          y += _.source.length;
          break;
        case "comment":
          t && !f && r(_, "MISSING_CHAR", "Comments must be separated from other tokens by white space characters"), y += _.source.length, b = _.source.substring(1);
          break;
        case "error":
          r(_, "UNEXPECTED_TOKEN", _.message), y += _.source.length;
          break;
        default: {
          const S = `Unexpected token in block scalar header: ${_.type}`;
          r(_, "UNEXPECTED_TOKEN", S);
          const g = _.source;
          g && typeof g == "string" && (y += g.length);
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
  function M0(n) {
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
  function C0(n, e, t) {
    const { offset: r, type: i, source: o, end: c } = n;
    let d, h;
    const f = (w, _, S) => t(r + w, _, S);
    switch (i) {
      case "scalar":
        d = We.PLAIN, h = R0(o, f);
        break;
      case "single-quoted-scalar":
        d = We.QUOTE_SINGLE, h = I0(o, f);
        break;
      case "double-quoted-scalar":
        d = We.QUOTE_DOUBLE, h = L0(o, f);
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
    const b = r + o.length, y = ds(c, b, e, t);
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
  function R0(n, e) {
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
    return t && e(0, "BAD_SCALAR_START", `Plain value cannot start with ${t}`), Id(n);
  }
  function I0(n, e) {
    return (n[n.length - 1] !== "'" || n.length === 1) && e(n.length, "MISSING_CHAR", "Missing closing 'quote"), Id(n.slice(1, -1)).replace(/''/g, "'");
  }
  function Id(n) {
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
  function L0(n, e) {
    let t = "";
    for (let r = 1; r < n.length - 1; ++r) {
      const i = n[r];
      if (!(i === "\r" && n[r + 1] === `
`)) if (i === `
`) {
        const { fold: o, offset: c } = O0(n, r);
        t += o, r = c;
      } else if (i === "\\") {
        let o = n[++r];
        const c = F0[o];
        if (c) t += c;
        else if (o === `
`) for (o = n[r + 1]; o === " " || o === "	"; ) o = n[++r + 1];
        else if (o === "\r" && n[r + 1] === `
`) for (o = n[++r + 1]; o === " " || o === "	"; ) o = n[++r + 1];
        else if (o === "x" || o === "u" || o === "U") {
          const d = o === "x" ? 2 : o === "u" ? 4 : 8;
          t += N0(n, r + 1, d, e), r += d;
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
  function O0(n, e) {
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
  const F0 = {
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
  function N0(n, e, t, r) {
    const i = n.substr(e, t), c = i.length === t && /^[0-9a-fA-F]+$/.test(i) ? parseInt(i, 16) : NaN;
    try {
      return String.fromCodePoint(c);
    } catch {
      const d = n.substr(e - 2, t + 2);
      return r(e - 2, "BAD_DQ_ESCAPE", `Invalid escape sequence ${d}`), d;
    }
  }
  function Ld(n, e, t, r) {
    const { value: i, type: o, comment: c, range: d } = e.type === "block-scalar" ? A0(n, e, r) : C0(e, n.options.strict, r), h = t ? n.directives.tagName(t.source, (y) => r(t, "TAG_RESOLVE_FAILED", y)) : null;
    let f;
    n.options.stringKeys && n.atKey ? f = n.schema[er] : h ? f = D0(n.schema, i, h, t, r) : e.type === "scalar" ? f = U0(n, i, e, r) : f = n.schema[er];
    let b;
    try {
      const y = f.resolve(i, (w) => r(t ?? e, "TAG_RESOLVE_FAILED", w), n.options);
      b = Nt(y) ? y : new We(y);
    } catch (y) {
      const w = y instanceof Error ? y.message : String(y);
      r(t ?? e, "TAG_RESOLVE_FAILED", w), b = new We(i);
    }
    return b.range = d, b.source = i, o && (b.type = o), h && (b.tag = h), f.format && (b.format = f.format), c && (b.comment = c), b;
  }
  function D0(n, e, t, r, i) {
    var _a2;
    if (t === "!") return n[er];
    const o = [];
    for (const d of n.tags) if (!d.collection && d.tag === t) if (d.default && d.test) o.push(d);
    else return d;
    for (const d of o) if ((_a2 = d.test) == null ? void 0 : _a2.test(e)) return d;
    const c = n.knownTags[t];
    return c && !c.collection ? (n.tags.push(Object.assign({}, c, {
      default: false,
      test: void 0
    })), c) : (i(r, "TAG_RESOLVE_FAILED", `Unresolved tag: ${t}`, t !== "tag:yaml.org,2002:str"), n[er]);
  }
  function U0({ atKey: n, directives: e, schema: t }, r, i, o) {
    const c = t.tags.find((d) => {
      var _a2;
      return (d.default === true || n && d.default === "key") && ((_a2 = d.test) == null ? void 0 : _a2.test(r));
    }) || t[er];
    if (t.compat) {
      const d = t.compat.find((h) => {
        var _a2;
        return h.default && ((_a2 = h.test) == null ? void 0 : _a2.test(r));
      }) ?? t[er];
      if (c.tag !== d.tag) {
        const h = e.tagString(c.tag), f = e.tagString(d.tag), b = `Value may be parsed as either ${h} or ${f}`;
        o(i, "TAG_RESOLVE_FAILED", b, true);
      }
    }
    return c;
  }
  function B0(n, e, t) {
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
  const $0 = {
    composeNode: Od,
    composeEmptyNode: Ol
  };
  function Od(n, e, t, r) {
    const i = n.atKey, { spaceBefore: o, comment: c, anchor: d, tag: h } = t;
    let f, b = true;
    switch (e.type) {
      case "alias":
        f = W0(n, e, r), (d || h) && r(e, "ALIAS_PROPS", "An alias node must not specify any properties");
        break;
      case "scalar":
      case "single-quoted-scalar":
      case "double-quoted-scalar":
      case "block-scalar":
        f = Ld(n, e, h, r), d && (f.anchor = d.source.substring(1));
        break;
      case "block-map":
      case "block-seq":
      case "flow-collection":
        try {
          f = E0($0, n, e, t, r), d && (f.anchor = d.source.substring(1));
        } catch (y) {
          const w = y instanceof Error ? y.message : String(y);
          r(e, "RESOURCE_EXHAUSTION", w);
        }
        break;
      default: {
        const y = e.type === "error" ? e.message : `Unsupported token (type: ${e.type})`;
        r(e, "UNEXPECTED_TOKEN", y), b = false;
      }
    }
    return f ?? (f = Ol(n, e.offset, void 0, null, t, r)), d && f.anchor === "" && r(d, "BAD_ALIAS", "Anchor cannot be an empty string"), i && n.options.stringKeys && (!Nt(f) || typeof f.value != "string" || f.tag && f.tag !== "tag:yaml.org,2002:str") && r(h ?? e, "NON_STRING_KEY", "With stringKeys, all keys must be strings"), o && (f.spaceBefore = true), c && (e.type === "scalar" && e.source === "" ? f.comment = c : f.commentBefore = c), n.options.keepSourceTokens && b && (f.srcToken = e), f;
  }
  function Ol(n, e, t, r, { spaceBefore: i, comment: o, anchor: c, tag: d, end: h }, f) {
    const b = {
      type: "scalar",
      offset: B0(e, t, r),
      indent: -1,
      source: ""
    }, y = Ld(n, b, d, f);
    return c && (y.anchor = c.source.substring(1), y.anchor === "" && f(c, "BAD_ALIAS", "Anchor cannot be an empty string")), i && (y.spaceBefore = true), o && (y.comment = o, y.range[2] = h), y;
  }
  function W0({ options: n }, { offset: e, source: t, end: r }, i) {
    const o = new Sl(t.substring(1));
    o.source === "" && i(e, "BAD_ALIAS", "Alias cannot be an empty string"), o.source.endsWith(":") && i(e + t.length - 1, "BAD_ALIAS", "Alias ending in : is ambiguous", true);
    const c = e + t.length, d = ds(r, c, n.strict, i);
    return o.range = [
      e,
      c,
      d.offset
    ], d.comment && (o.comment = d.comment), o;
  }
  function z0(n, e, { offset: t, start: r, value: i, end: o }, c) {
    const d = Object.assign({
      _directives: e
    }, n), h = new us(void 0, d), f = {
      atKey: false,
      atRoot: true,
      directives: h.directives,
      options: h.options,
      schema: h.schema
    }, b = bi(r, {
      indicator: "doc-start",
      next: i ?? (o == null ? void 0 : o[0]),
      offset: t,
      onError: c,
      parentIndent: 0,
      startOnNewline: true
    });
    b.found && (h.directives.docStart = true, i && (i.type === "block-map" || i.type === "block-seq") && !b.hasNewline && c(b.end, "MISSING_CHAR", "Block collection cannot start on same line with directives-end marker")), h.contents = i ? Od(f, i, b, c) : Ol(f, b.end, r, null, b, c);
    const y = h.contents.range[2], w = ds(o, y, false, c);
    return w.comment && (h.comment = w.comment), h.range = [
      t,
      y,
      w.offset
    ], h;
  }
  function Fi(n) {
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
  function zc(n) {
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
  class H0 {
    constructor(e = {}) {
      this.doc = null, this.atDirectives = false, this.prelude = [], this.errors = [], this.warnings = [], this.onError = (t, r, i, o) => {
        const c = Fi(t);
        o ? this.warnings.push(new S0(c, r, i)) : this.errors.push(new $i(c, r, i));
      }, this.directives = new _n({
        version: e.version || "1.2"
      }), this.options = e;
    }
    decorate(e, t) {
      const { comment: r, afterEmptyLine: i } = zc(this.prelude);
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
        comment: zc(this.prelude).comment,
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
            const o = Fi(e);
            o[0] += t, this.onError(o, "BAD_DIRECTIVE", r, i);
          }), this.prelude.push(e.source), this.atDirectives = true;
          break;
        case "document": {
          const t = z0(this.options, this.directives, e, this.onError);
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
          const t = e.source ? `${e.message}: ${JSON.stringify(e.source)}` : e.message, r = new $i(Fi(e), "UNEXPECTED_TOKEN", t);
          this.atDirectives || !this.doc ? this.errors.push(r) : this.doc.errors.push(r);
          break;
        }
        case "doc-end": {
          if (!this.doc) {
            const r = "Unexpected doc-end without preceding document";
            this.errors.push(new $i(Fi(e), "UNEXPECTED_TOKEN", r));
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
          this.errors.push(new $i(Fi(e), "UNEXPECTED_TOKEN", `Unsupported token ${e.type}`));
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
  const Fd = "\uFEFF", Nd = "", Dd = "", Ga = "";
  function V0(n) {
    switch (n) {
      case Fd:
        return "byte-order-mark";
      case Nd:
        return "doc-mode";
      case Dd:
        return "flow-error-end";
      case Ga:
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
  function Yn(n) {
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
  const Hc = new Set("0123456789ABCDEFabcdef"), Y0 = new Set("0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz-#;/?:@&=+$_.!~*'()"), Cs = new Set(",[]{}"), q0 = new Set(` ,[]{}
\r	`), da = (n) => !n || q0.has(n);
  class j0 {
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
        if ((r === "---" || r === "...") && Yn(this.buffer[e + 3])) return -1;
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
      if (e[0] === Fd && (yield* this.pushCount(1), e = e.substring(1)), e[0] === "%") {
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
      return yield Nd, yield* this.parseLineStart();
    }
    *parseLineStart() {
      const e = this.charAt(0);
      if (!e && !this.atEnd) return this.setNext("line-start");
      if (e === "-" || e === ".") {
        if (!this.atEnd && !this.hasChars(4)) return this.setNext("line-start");
        const t = this.peek(3);
        if ((t === "---" || t === "...") && Yn(this.charAt(3))) return yield* this.pushCount(3), this.indentValue = 0, this.indentNext = 0, t === "---" ? "doc" : "stream";
      }
      return this.indentValue = yield* this.pushSpaces(false), this.indentNext > this.indentValue && !Yn(this.charAt(1)) && (this.indentNext = this.indentValue), yield* this.parseBlockStart();
    }
    *parseBlockStart() {
      const [e, t] = this.peek(2);
      if (!t && !this.atEnd) return this.setNext("block-start");
      if ((e === "-" || e === "?" || e === ":") && Yn(t)) {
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
          return yield* this.pushUntil(da), "doc";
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
      if ((r !== -1 && r < this.indentNext && i[0] !== "#" || r === 0 && (i.startsWith("---") || i.startsWith("...")) && Yn(i[3])) && !(r === this.indentNext - 1 && this.flowLevel === 1 && (i[0] === "]" || i[0] === "}"))) return this.flowLevel = 0, yield Dd, yield* this.parseLineStart();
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
          return yield* this.pushUntil(da), "flow";
        case '"':
        case "'":
          return this.flowKey = true, yield* this.parseQuotedScalar();
        case ":": {
          const c = this.charAt(1);
          if (this.flowKey || Yn(c) || c === ",") return this.flowKey = false, yield* this.pushCount(1), yield* this.pushSpaces(true), "flow";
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
      return yield* this.pushUntil((t) => Yn(t) || t === "#");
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
      return yield Ga, yield* this.pushToIndex(e + 1, true), yield* this.parseLineStart();
    }
    *parsePlainScalar() {
      const e = this.flowLevel > 0;
      let t = this.pos - 1, r = this.pos - 1, i;
      for (; i = this.buffer[++r]; ) if (i === ":") {
        const o = this.buffer[r + 1];
        if (Yn(o) || e && Cs.has(o)) break;
        t = r;
      } else if (Yn(i)) {
        let o = this.buffer[r + 1];
        if (i === "\r" && (o === `
` ? (r += 1, i = `
`, o = this.buffer[r + 1]) : t = r), o === "#" || e && Cs.has(o)) break;
        if (i === `
`) {
          const c = this.continueScalar(r + 1);
          if (c === -1) break;
          r = Math.max(r, c - 2);
        }
      } else {
        if (e && Cs.has(i)) break;
        t = r;
      }
      return !i && !this.atEnd ? this.setNext("plain-scalar") : (yield Ga, yield* this.pushToIndex(t + 1, true), e ? "flow" : "doc");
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
          return (yield* this.pushUntil(da)) + (yield* this.pushSpaces(true)) + (yield* this.pushIndicators());
        case "-":
        case "?":
        case ":": {
          const e = this.flowLevel > 0, t = this.charAt(1);
          if (Yn(t) || e && Cs.has(t)) return e ? this.flowKey && (this.flowKey = false) : this.indentNext = this.indentValue + 1, (yield* this.pushCount(1)) + (yield* this.pushSpaces(true)) + (yield* this.pushIndicators());
        }
      }
      return 0;
    }
    *pushTag() {
      if (this.charAt(1) === "<") {
        let e = this.pos + 2, t = this.buffer[e];
        for (; !Yn(t) && t !== ">"; ) t = this.buffer[++e];
        return yield* this.pushToIndex(t === ">" ? e + 1 : e, false);
      } else {
        let e = this.pos + 1, t = this.buffer[e];
        for (; t; ) if (Y0.has(t)) t = this.buffer[++e];
        else if (t === "%" && Hc.has(this.buffer[e + 1]) && Hc.has(this.buffer[e + 2])) t = this.buffer[e += 3];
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
  class G0 {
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
  function br(n, e) {
    for (let t = 0; t < n.length; ++t) if (n[t].type === e) return true;
    return false;
  }
  function Vc(n) {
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
  function Ud(n) {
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
  function ni(n) {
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
  function Yc(n) {
    if (n.start.type === "flow-seq-start") for (const e of n.items) e.sep && !e.value && !br(e.start, "explicit-key-ind") && !br(e.sep, "map-value-ind") && (e.key && (e.value = e.key), delete e.key, Ud(e.value) ? e.value.end ? Array.prototype.push.apply(e.value.end, e.sep) : e.value.end = e.sep : Array.prototype.push.apply(e.start, e.sep), delete e.sep);
  }
  class X0 {
    constructor(e) {
      this.atNewLine = true, this.atScalar = false, this.indent = 0, this.offset = 0, this.onKeyLine = false, this.stack = [], this.source = "", this.type = "", this.lexer = new j0(), this.onNewLine = e;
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
      const t = V0(e);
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
        switch (t.type === "block-scalar" ? t.indent = "indent" in r ? r.indent : 0 : t.type === "flow-collection" && r.type === "document" && (t.indent = 0), t.type === "flow-collection" && Yc(t), r.type) {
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
          i && !i.sep && !i.value && i.start.length > 0 && Vc(i.start) === -1 && (t.indent === 0 || i.start.every((o) => o.type !== "comment" || o.indent < t.indent)) && (r.type === "document" ? r.end = i.start : r.items.push({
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
          Vc(e.start) !== -1 ? (yield* this.pop(), yield* this.step()) : e.start.push(this.sourceToken);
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
        const t = Rs(this.peek(2)), r = ni(t);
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
            else if (br(t.sep, "map-value-ind")) this.stack.push({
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
            else if (Ud(t.key) && !br(t.sep, "newline")) {
              const c = ni(t.start), d = t.key, h = t.sep;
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
            else if (br(t.start, "newline")) Object.assign(t, {
              key: null,
              sep: [
                this.sourceToken
              ]
            });
            else {
              const c = ni(t.start);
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
            }) : br(t.sep, "map-value-ind") ? this.stack.push({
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
                if (!t.explicitKey && t.sep && !br(t.sep, "newline")) {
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
          t.value || br(t.start, "seq-item-ind") ? e.items.push({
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
          const i = Rs(r), o = ni(i);
          Yc(e);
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
          const t = Rs(e), r = ni(t);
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
          const t = Rs(e), r = ni(t);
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
  function K0(n) {
    const e = n.prettyErrors !== false;
    return {
      lineCounter: n.lineCounter || e && new G0() || null,
      prettyErrors: e
    };
  }
  function J0(n, e = {}) {
    const { lineCounter: t, prettyErrors: r } = K0(e), i = new X0(t == null ? void 0 : t.addNewLine), o = new H0(e);
    let c = null;
    for (const d of o.compose(i.parse(n), true, n.length)) if (!c) c = d;
    else if (c.options.logLevel !== "silent") {
      c.errors.push(new $i(d.range.slice(0, 2), "MULTIPLE_DOCS", "Source contains multiple documents; please use YAML.parseAllDocuments()"));
      break;
    }
    return r && t && (c.errors.forEach($c(n, t)), c.warnings.forEach($c(n, t))), c;
  }
  function mi(n, e, t) {
    let r;
    const i = J0(n, t);
    if (!i) return null;
    if (i.warnings.forEach((o) => ud(i.options.logLevel, o)), i.errors.length > 0) {
      if (i.options.logLevel !== "silent") throw i.errors[0];
      i.errors = [];
    }
    return i.toJS(Object.assign({
      reviver: r
    }, t));
  }
  function Xa(n, e, t) {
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
  const Z0 = (() => {
    const n = new Uint32Array(256);
    for (let e = 0; e < 256; e++) {
      let t = e;
      for (let r = 0; r < 8; r++) t = t & 1 ? 3988292384 ^ t >>> 1 : t >>> 1;
      n[e] = t >>> 0;
    }
    return n;
  })();
  function Q0(n) {
    let e = 4294967295;
    for (let t = 0; t < n.length; t++) e = Z0[(e ^ n[t]) & 255] ^ e >>> 8;
    return (e ^ 4294967295) >>> 0;
  }
  function ew(n) {
    const e = n.getHours() << 11 | n.getMinutes() << 5 | Math.floor(n.getSeconds() / 2), t = Math.max(1980, n.getFullYear()) - 1980 << 9 | n.getMonth() + 1 << 5 | n.getDate();
    return [
      e,
      t
    ];
  }
  function tw(n, e = /* @__PURE__ */ new Date()) {
    const t = new TextEncoder(), [r, i] = ew(e), o = [], c = [];
    let d = 0;
    for (const [_, S] of n) {
      const g = t.encode(_), T = Q0(S), C = new Uint8Array(30 + g.length), E = new DataView(C.buffer);
      E.setUint32(0, 67324752, true), E.setUint16(4, 20, true), E.setUint16(6, 2048, true), E.setUint16(8, 0, true), E.setUint16(10, r, true), E.setUint16(12, i, true), E.setUint32(14, T, true), E.setUint32(18, S.length, true), E.setUint32(22, S.length, true), E.setUint16(26, g.length, true), C.set(g, 30);
      const R = new Uint8Array(46 + g.length), x = new DataView(R.buffer);
      x.setUint32(0, 33639248, true), x.setUint16(4, 20, true), x.setUint16(6, 20, true), x.setUint16(8, 2048, true), x.setUint16(10, 0, true), x.setUint16(12, r, true), x.setUint16(14, i, true), x.setUint32(16, T, true), x.setUint32(20, S.length, true), x.setUint32(24, S.length, true), x.setUint16(28, g.length, true), x.setUint32(42, d, true), R.set(g, 46), o.push(C, S), c.push(R), d += C.length + S.length;
    }
    const h = c.reduce((_, S) => _ + S.length, 0), f = new Uint8Array(22), b = new DataView(f.buffer);
    b.setUint32(0, 101010256, true), b.setUint16(8, n.length, true), b.setUint16(10, n.length, true), b.setUint32(12, h, true), b.setUint32(16, d, true);
    const y = new Uint8Array(d + h + f.length);
    let w = 0;
    for (const _ of [
      ...o,
      ...c,
      f
    ]) y.set(_, w), w += _.length;
    return y;
  }
  const Bd = (n) => n.length > 4 && n[0] === 80 && n[1] === 75 && n[2] === 3 && n[3] === 4;
  async function nw(n) {
    const e = new Blob([
      n
    ]).stream().pipeThrough(new DecompressionStream("deflate-raw"));
    return new Uint8Array(await new Response(e).arrayBuffer());
  }
  async function rw(n) {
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
      const h = e.getUint16(i + 10, true), f = e.getUint32(i + 20, true), b = e.getUint16(i + 28, true), y = e.getUint16(i + 30, true), w = e.getUint16(i + 32, true), _ = e.getUint32(i + 42, true), S = o.decode(n.subarray(i + 46, i + 46 + b)), g = _ + 30 + e.getUint16(_ + 26, true) + e.getUint16(_ + 28, true), T = n.subarray(g, g + f);
      S.endsWith("/") || (h === 0 ? c.set(S, T.slice()) : h === 8 && c.set(S, await nw(T))), i += 46 + b + y + w;
    }
    return c;
  }
  const $d = "MICROPOLIS-GAME.yml", Wd = "city.cty", zd = "city.mop", Hd = 27120, iw = `# MICROPOLIS-GAME.yml: a Micropolis game, saved with everything about how it was being played.
# It is an instance of the micropolis-game skill (skills/micropolis-game in MicropolisCore): the
# city is city.cty, the standard SimCity file any SimCity plays; city.mop adds each tile's tile
# set. Recorded play, snapshots and the journal go in the folders this file names.
`, sw = (n) => iw + Xa(n, {
    lineWidth: 100
  });
  function ow(n, e, t = []) {
    const r = new TextEncoder();
    return [
      [
        $d,
        r.encode(sw(n))
      ],
      [
        Wd,
        e.slice(0, Hd)
      ],
      [
        zd,
        e
      ],
      ...t
    ];
  }
  const fa = (n, e, t = []) => tw(ow(n, e, t));
  async function ha(n) {
    var _a2, _b2;
    if (!Bd(n)) return {
      game: null,
      city: n,
      files: /* @__PURE__ */ new Map()
    };
    const e = await rw(n), t = e.get($d), r = t ? mi(new TextDecoder().decode(t)) : null, i = e.get(((_a2 = r == null ? void 0 : r.city) == null ? void 0 : _a2.tiles) ?? zd) ?? e.get(((_b2 = r == null ? void 0 : r.city) == null ? void 0 : _b2.file) ?? Wd) ?? null;
    return {
      game: r,
      city: i,
      files: e
    };
  }
  const pa = (n) => `${n.trim().replace(/[^A-Za-z0-9]+/g, "-").replace(/^-|-$/g, "") || "city"}.micropolis.zip`, zs = [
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
  function aw(n, e) {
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
  const lw = 0.5;
  function qc(n) {
    const e = parseInt(n.slice(1), 16), t = e >> 16 & 255, r = e >> 8 & 255, i = e & 255;
    return (255 << 24 | i << 16 | r << 8 | t) >>> 0;
  }
  const Ka = "micropolis-map-overlay";
  function cw() {
    var _a2, _b2;
    try {
      return ((_b2 = ko((_a2 = globalThis.localStorage) == null ? void 0 : _a2.getItem(Ka))) == null ? void 0 : _b2.id) ?? "";
    } catch {
      return "";
    }
  }
  const qn = Ot({
    id: cw()
  });
  function Wi(n) {
    var _a2;
    qn.id = ((_a2 = ko(n)) == null ? void 0 : _a2.id) ?? "";
    try {
      qn.id ? localStorage.setItem(Ka, qn.id) : localStorage.removeItem(Ka);
    } catch {
    }
  }
  const Vd = [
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
  ], uw = (n) => typeof n == "string" && Vd.includes(n), Yd = "micropolis-stack", si = 220, dw = 640;
  function Ja() {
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
  function qd(n) {
    const e = Ja();
    if (!n || typeof n != "object") return e;
    const t = n;
    if (t.format !== "micropolis-stack") return e;
    const r = /* @__PURE__ */ new Set(), i = [];
    for (const o of Array.isArray(t.entries) ? t.entries : []) {
      if (!o || !uw(o.panel) || r.has(o.panel)) continue;
      r.add(o.panel);
      const c = typeof o.height == "number" ? Gd(o.height) : void 0;
      i.push(c === void 0 ? {
        panel: o.panel,
        open: !!o.open
      } : {
        panel: o.panel,
        open: !!o.open,
        height: c
      });
    }
    for (const o of Vd) r.has(o) || i.push({
      panel: o,
      open: false
    });
    return {
      ...e,
      name: typeof t.name == "string" ? t.name : e.name,
      shown: typeof t.shown == "boolean" ? t.shown : e.shown,
      width: typeof t.width == "number" ? jd(t.width) : e.width,
      entries: i
    };
  }
  const jd = (n) => Math.round(Math.max(si, Math.min(dw, n))), fw = 40, hw = 2e3, Gd = (n) => Math.round(Math.max(fw, Math.min(hw, n)));
  function pw() {
    var _a2;
    try {
      const n = (_a2 = globalThis.localStorage) == null ? void 0 : _a2.getItem(Yd);
      return n ? qd(JSON.parse(n)) : Ja();
    } catch {
      return Ja();
    }
  }
  const pt = Ot(pw()), so = Ot({
    panel: null,
    at: 0
  });
  function Vr() {
    var _a2;
    try {
      (_a2 = globalThis.localStorage) == null ? void 0 : _a2.setItem(Yd, JSON.stringify(pt));
    } catch {
    }
  }
  function Fl(n) {
    return pt.entries.find((e) => e.panel === n);
  }
  function oo(n, e) {
    const t = Fl(n);
    t && (t.open = e, Vr());
  }
  function mw(n) {
    const e = Fl(n);
    e && oo(n, !e.open);
  }
  function Za(n, e) {
    const t = pt.entries.findIndex((r) => r.panel === n);
    if (t < 0) return -1;
    for (let r = t + e; r >= 0 && r < pt.entries.length; r += e) if (pt.entries[r].open) return r;
    return -1;
  }
  function jc(n, e) {
    const t = pt.entries.findIndex((o) => o.panel === n), r = Za(n, e);
    if (t < 0 || r < 0) return;
    const [i] = pt.entries.splice(t, 1);
    pt.entries.splice(r, 0, i), Vr();
  }
  function Xi(n, e) {
    const t = Fl(n);
    t && (e === null ? delete t.height : t.height = Gd(e), Vr());
  }
  function Gc(n, e) {
    const t = pt.entries.findIndex((i) => i.panel === n);
    if (t < 0) return;
    const [r] = pt.entries.splice(t, 1);
    e === "top" ? pt.entries.unshift(r) : pt.entries.push(r), Vr();
  }
  function ma(n) {
    pt.shown = n, Vr();
  }
  function Is(n) {
    pt.width = jd(n), Vr();
  }
  function ts(n) {
    pt.shown = true, oo(n, true), so.panel = n, so.at = Date.now();
  }
  const gw = () => JSON.stringify(pt, null, 2);
  function vw(n) {
    const e = qd(JSON.parse(n));
    Object.assign(pt, e), Vr();
  }
  const yw = "Micropolis City - Don Hopkins' Web Edition";
  function Xc(n, e = crypto.randomUUID(), t) {
    var _a2;
    const r = Y, i = (_a2 = r.simulator) == null ? void 0 : _a2.micropolis, o = r.mapCamera, c = {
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
      overlay: qn.id || void 0,
      panels: JSON.parse(gw()),
      tool_palette: {
        shown: Gt.shown,
        width: Gt.width
      }
    }, d = r.messageLog.slice(-500).map((h) => ({
      year: h.year,
      month: h.month,
      index: h.index,
      text: Ji(h.index),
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
      saved_by: yw,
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
  function ww(n) {
    const e = n.ui ?? {}, t = Y.simulator;
    if (e.panels) try {
      vw(JSON.stringify(e.panels));
    } catch {
    }
    e.tool_palette && (e.tool_palette.shown !== Gt.shown && Ds(), ii(e.tool_palette.width ?? null)), typeof e.tile_set == "number" && t && (t.setTileSet(e.tile_set), hu(e.tile_set)), e.overlay !== void 0 && Wi(e.overlay ?? ""), e.tool && Mt.setActiveTool(e.tool), e.speed && Si(e.speed).id === e.speed && $t.dispatch(`sim.speed.${e.speed}`, {
      source: "panel"
    }), typeof e.paused == "boolean" && t && t.setPaused(e.paused), e.view && Y.setMapCamera(e.view);
  }
  var bw = ne('<li class="svelte-1m9rd6u"><button type="button" role="option" title="Click to see it; double-click to load it"><span class="city-name svelte-1m9rd6u"> </span> <span class="facts svelte-1m9rd6u"> </span></button></li>'), _w = ne("<dt>Score</dt><dd> </dd>", 1), Sw = ne("<dt>Level</dt><dd> </dd>", 1), kw = ne("<dt>Speed</dt><dd> </dd>", 1), xw = ne("<dt>Tile set</dt><dd> </dd>", 1), Tw = ne("<dt>Overlay</dt><dd> </dd>", 1), Ew = ne("<dt>Messages</dt><dd> </dd>", 1), Aw = ne("<!> <!> <!> <!> <!> <!>", 1), Pw = ne('<div class="detail svelte-1m9rd6u"><dl class="rows"><dt>Saved</dt> <dd> </dd> <!></dl> <div class="buttons svelte-1m9rd6u"><button type="button" class="primary svelte-1m9rd6u">Load</button> <button type="button" class="svelte-1m9rd6u">Overwrite</button> <button type="button" class="svelte-1m9rd6u">Download</button> <button type="button" class="danger svelte-1m9rd6u">Delete</button></div></div>'), Mw = ne('<ul class="saved svelte-1m9rd6u" role="listbox" aria-label="Saved games"></ul> <!>', 1), Cw = ne('<p class="none">No games saved yet.</p>'), Rw = ne("<option> </option>"), Iw = ne("<option> </option>"), Lw = ne('<option>Load scenario or city\u2026</option><optgroup label="Scenarios"></optgroup><hr/><optgroup label="Cities"></optgroup>', 1), Ow = ne('<p class="note svelte-1m9rd6u" role="status"> </p>'), Fw = ne('<div data-panel-body="city"><section class="group"><h3 class="group-title">This city</h3> <div class="indent stack svelte-1m9rd6u"><label class="name-row svelte-1m9rd6u"><span>Name:</span> <input type="text" class="svelte-1m9rd6u"/></label> <div class="buttons svelte-1m9rd6u"><button type="button" class="primary svelte-1m9rd6u" title="Save the game in this browser, as a new saved game">Save in browser</button> <button type="button" title="The city as a standard .cty file, which any SimCity plays" class="svelte-1m9rd6u">Download City</button> <button type="button" title="The whole game as a zip: the city, the panels, the view and the rest, as you have it now" class="svelte-1m9rd6u">Download Game</button> <button type="button" class="svelte-1m9rd6u">Open file\u2026</button></div> <input type="file" accept=".cty,.mop,.zip,application/zip,application/octet-stream" hidden=""/></div></section> <section class="group"><h3 class="group-title">Saved in this browser</h3> <!></section> <section class="group"><h3 class="group-title">Start over</h3> <div class="indent stack svelte-1m9rd6u"><select aria-label="Load scenario or city" class="svelte-1m9rd6u"><!></select> <button type="button" class="svelte-1m9rd6u">New random city</button></div></section> <!></div>');
  function Nw(n, e) {
    xt(e, true);
    let t = X(Ot([])), r = X(""), i = X(null), o = X(null), c = X("");
    const d = () => Y.attachedSimulator, h = ie(() => {
      var _a2;
      return (((_a2 = d()) == null ? void 0 : _a2.cityFileNames) ?? []).map((Z) => {
        const he = Z.split("/").pop().replace(/\.cty$/, ""), K = he.startsWith("scenario_"), tt = he.replace(/^scenario_/, "").replace(/_/g, " ").replace(/\b\w/g, (nt) => nt.toUpperCase());
        return {
          path: Z,
          name: tt,
          scenario: K
        };
      }).sort((Z, he) => Number(he.scenario) - Number(Z.scenario) || Z.name.localeCompare(he.name));
    }), f = ie(() => l(h).filter((Z) => Z.scenario)), b = ie(() => l(h).filter((Z) => !Z.scenario));
    async function y() {
      try {
        O(t, await By(), true);
      } catch {
        O(i, "This browser will not keep cities.");
      }
    }
    Er(() => {
      y(), O(r, Y.cityName || "", true);
    });
    function w(Z, he) {
      const K = d();
      K && (he && K.micropolis && K.micropolis.setCityName(he), K.syncMapViews(), K.render(), Y.syncFromEngine(), Y.poke.bumpMap(), O(r, Y.cityName || l(r), true), O(i, `Loaded ${Z}.`));
    }
    let _ = null;
    const S = () => l(r).trim() || Y.cityName || "My City";
    function g() {
      const Z = S(), he = Xc(Z, _ == null ? void 0 : _.id, _);
      return _ = he, he;
    }
    function T(Z, he) {
      const K = new Set(l(t).filter((at) => at.id !== he).map((at) => at.name.toLowerCase()));
      if (!K.has(Z.toLowerCase())) return Z;
      const tt = Z.replace(/\s+\d+$/, "");
      let nt = 2;
      for (; K.has(`${tt} ${nt}`.toLowerCase()); ) nt++;
      return `${tt} ${nt}`;
    }
    async function C(Z) {
      const he = d();
      if (!(he == null ? void 0 : he.micropolis) || !he.micropolisengine) return;
      const K = he.micropolis, tt = Z ? Z.name : T(S()), nt = {
        ...g(),
        name: tt
      }, at = await $y({
        ...Z ? {
          id: Z.id
        } : {},
        name: tt,
        year: Y.cityYear,
        month: Y.cityMonth,
        population: Number(K.cityPop),
        funds: Number(K.totalFunds),
        bytes: fa(nt, Us(he.micropolisengine, K))
      });
      O(i, Z ? `Saved over ${tt}.` : `Saved ${tt} in this browser.`, true), await y(), await D(at.id);
    }
    const E = () => C();
    let R = X(null), x = X(null);
    const M = ie(() => l(t).find((Z) => Z.id === l(R)) ?? null);
    async function D(Z) {
      O(R, Z, true), O(x, null);
      const he = await sa(Z);
      !he || l(R) !== Z || O(x, he.game ? mi(he.game) : (await ha(he.bytes)).game, true);
    }
    async function q() {
      var _a2;
      if (!l(R)) return;
      const Z = (_a2 = l(M)) == null ? void 0 : _a2.name;
      await Wy(l(R)), O(R, null), O(x, null), await y(), O(i, `Deleted ${Z}.`);
    }
    async function $(Z) {
      const he = d(), K = await sa(Z);
      if (!(he == null ? void 0 : he.micropolis) || !he.micropolisengine || !K) return;
      const tt = await ha(K.bytes), nt = tt.game ?? (K.game ? mi(K.game) : null);
      if (!tt.city || !za(he.micropolisengine, he.micropolis, tt.city)) {
        O(i, `Could not load ${K.name}.`);
        return;
      }
      w(K.name, K.name), re(nt);
    }
    function re(Z) {
      _ = Z, Z && ww(Z);
    }
    async function de(Z) {
      const he = await sa(Z);
      he && (Bd(he.bytes) ? Es(he.bytes, pa(he.name)) : Es(fa(he.game ? mi(he.game) : Xc(he.name), he.bytes), pa(he.name)));
    }
    function j() {
      const Z = d();
      !(Z == null ? void 0 : Z.micropolis) || !Z.micropolisengine || Es(Us(Z.micropolisengine, Z.micropolis).slice(0, Hd), zy(S()));
    }
    function G() {
      const Z = d();
      !(Z == null ? void 0 : Z.micropolis) || !Z.micropolisengine || Es(fa(g(), Us(Z.micropolisengine, Z.micropolis)), pa(S()));
    }
    async function te(Z) {
      var _a2;
      const he = d();
      if (!Z || !(he == null ? void 0 : he.micropolis) || !he.micropolisengine) return;
      let K;
      try {
        K = await ha(new Uint8Array(await Z.arrayBuffer()));
      } catch {
        O(i, `${Z.name} is not a city or a game.`);
        return;
      }
      const tt = ((_a2 = K.game) == null ? void 0 : _a2.name) ?? Z.name.replace(/(\.micropolis)?\.(zip|cty|mop)$/i, "").replace(/[_-]+/g, " ");
      if (!K.city || !za(he.micropolisengine, he.micropolis, K.city)) {
        O(i, `${Z.name} is not a city or a game.`);
        return;
      }
      w(Z.name, tt), re(K.game);
    }
    function oe(Z) {
      const he = d();
      if (!(he == null ? void 0 : he.micropolis) || !Z) return;
      const K = l(h).find((nt) => nt.path === Z), tt = K ? K.scenario ? `the ${K.name} scenario` : K.name : Z;
      _ = null, he.micropolis.loadCity(Z) ? w(tt, K == null ? void 0 : K.name) : O(i, `Could not load ${Z}.`), O(c, "");
    }
    async function ue() {
      _ = null, await $t.dispatch("city.generate-random", {
        source: "panel"
      }), w("a new random city");
    }
    var Ce = Fw(), be = L(Ce), Pe = I(L(be), 2), _e = L(Pe), Oe = I(L(_e), 2);
    tn(Oe), P(_e);
    var J = I(_e, 2), W = L(J), fe = I(W, 2), Se = I(fe, 2), H = I(Se, 2);
    P(J);
    var we = I(J, 2);
    pn(we, (Z) => O(o, Z), () => l(o)), P(Pe), P(be);
    var Ie = I(be, 2), ye = I(L(Ie), 2);
    {
      var Ye = (Z) => {
        var he = Mw(), K = ct(he);
        ot(K, 21, () => l(t), (at) => at.id, (at, ft) => {
          var Et = bw(), V = L(Et);
          let ve;
          var Le = L(V), Ue = L(Le, true);
          P(Le);
          var Je = I(Le, 2), ut = L(Je);
          P(Je), P(V), P(Et), le((it, At, Wt) => {
            ve = dt(V, 1, "open svelte-1m9rd6u", null, ve, {
              selected: l(R) === l(ft).id
            }), ge(V, "aria-selected", l(R) === l(ft).id), se(Ue, l(ft).name), se(ut, `${it ?? ""} \xB7 pop. ${At ?? ""} \xB7 ${Wt ?? ""}`);
          }, [
            () => wl(l(ft).month, l(ft).year),
            () => qi(l(ft).population),
            () => wr(l(ft).funds)
          ]), ce("click", V, () => D(l(ft).id)), ce("dblclick", V, () => $(l(ft).id)), z(at, Et);
        }), P(K);
        var tt = I(K, 2);
        {
          var nt = (at) => {
            var ft = Pw(), Et = L(ft), V = I(L(Et), 2), ve = L(V, true);
            P(V);
            var Le = I(V, 2);
            {
              var Ue = (Xe) => {
                const st = ie(() => l(x));
                var mn = Aw(), an = ct(mn);
                {
                  var yn = (gt) => {
                    var ke = _w(), zt = I(ct(ke)), nn = L(zt, true);
                    P(zt), le((en) => se(nn, en), [
                      () => qi(l(st).city.score)
                    ]), z(gt, ke);
                  };
                  Ae(an, (gt) => {
                    l(st).city.score !== void 0 && gt(yn);
                  });
                }
                var ze = I(an, 2);
                {
                  var wn = (gt) => {
                    var ke = Sw(), zt = I(ct(ke)), nn = L(zt, true);
                    P(zt), le((en) => se(nn, en), [
                      () => {
                        var _a2;
                        return ((_a2 = Qs.find((en) => en.value === l(st).city.level)) == null ? void 0 : _a2.label) ?? l(st).city.level;
                      }
                    ]), z(gt, ke);
                  };
                  Ae(ze, (gt) => {
                    l(st).city.level !== void 0 && gt(wn);
                  });
                }
                var Qt = I(ze, 2);
                {
                  var dn = (gt) => {
                    var ke = kw(), zt = I(ct(ke)), nn = L(zt);
                    P(zt), le((en) => se(nn, `${en ?? ""}${l(st).ui.paused ? ", paused" : ""}`), [
                      () => Si(l(st).ui.speed).label
                    ]), z(gt, ke);
                  };
                  Ae(Qt, (gt) => {
                    var _a2;
                    ((_a2 = l(st).ui) == null ? void 0 : _a2.speed) && gt(dn);
                  });
                }
                var kn = I(Qt, 2);
                {
                  var gn = (gt) => {
                    var ke = xw(), zt = I(ct(ke)), nn = L(zt, true);
                    P(zt), le(() => {
                      var _a2;
                      return se(nn, ((_a2 = jn[l(st).ui.tile_set]) == null ? void 0 : _a2.label) ?? l(st).ui.tile_set);
                    }), z(gt, ke);
                  };
                  Ae(kn, (gt) => {
                    var _a2;
                    ((_a2 = l(st).ui) == null ? void 0 : _a2.tile_set) !== void 0 && gt(gn);
                  });
                }
                var On = I(kn, 2);
                {
                  var xn = (gt) => {
                    var ke = Tw(), zt = I(ct(ke)), nn = L(zt, true);
                    P(zt), le((en) => se(nn, en), [
                      () => {
                        var _a2;
                        return ((_a2 = ko(l(st).ui.overlay)) == null ? void 0 : _a2.label) ?? l(st).ui.overlay;
                      }
                    ]), z(gt, ke);
                  };
                  Ae(On, (gt) => {
                    var _a2;
                    ((_a2 = l(st).ui) == null ? void 0 : _a2.overlay) && gt(xn);
                  });
                }
                var Ar = I(On, 2);
                {
                  var fn = (gt) => {
                    var ke = Ew(), zt = I(ct(ke)), nn = L(zt, true);
                    P(zt), le((en) => se(nn, en), [
                      () => qi(l(st).messages.length)
                    ]), z(gt, ke);
                  };
                  Ae(Ar, (gt) => {
                    var _a2;
                    ((_a2 = l(st).messages) == null ? void 0 : _a2.length) && gt(fn);
                  });
                }
                z(Xe, mn);
              };
              Ae(Le, (Xe) => {
                l(x) && Xe(Ue);
              });
            }
            P(Et);
            var Je = I(Et, 2), ut = L(Je), it = I(ut, 2), At = I(it, 2), Wt = I(At, 2);
            P(Je), P(ft), le((Xe) => {
              se(ve, Xe), ge(it, "title", `Save the game as it is now over ${l(M).name ?? ""}`);
            }, [
              () => new Date(l(M).savedAt).toLocaleString()
            ]), ce("click", ut, () => $(l(M).id)), ce("click", it, () => C(l(M))), ce("click", At, () => de(l(M).id)), ce("click", Wt, q), z(at, ft);
          };
          Ae(tt, (at) => {
            l(M) && at(nt);
          });
        }
        z(Z, he);
      }, qe = (Z) => {
        var he = Cw();
        z(Z, he);
      };
      Ae(ye, (Z) => {
        l(t).length ? Z(Ye) : Z(qe, -1);
      });
    }
    P(Ie);
    var Ke = I(Ie, 2), mt = I(L(Ke), 2), je = L(mt);
    Qh(je, () => {
      var Z = L(je), he = Lw(), K = ct(he);
      K.value = K.__value = "";
      var tt = I(K);
      ot(tt, 21, () => l(f), (at) => at.path, (at, ft) => {
        var Et = Rw(), V = L(Et, true);
        P(Et);
        var ve = {};
        le(() => {
          se(V, l(ft).name), ve !== (ve = l(ft).path) && (Et.value = (Et.__value = l(ft).path) ?? "");
        }), z(at, Et);
      }), P(tt);
      var nt = I(tt, 2);
      ot(nt, 21, () => l(b), (at) => at.path, (at, ft) => {
        var Et = Iw(), V = L(Et, true);
        P(Et);
        var ve = {};
        le(() => {
          se(V, l(ft).name), ve !== (ve = l(ft).path) && (Et.value = (Et.__value = l(ft).path) ?? "");
        }), z(at, Et);
      }), P(nt), z(Z, he);
    });
    var Ge = I(je, 2);
    P(mt), P(Ke);
    var rt = I(Ke, 2);
    {
      var Vt = (Z) => {
        var he = Ow(), K = L(he, true);
        P(he), le(() => se(K, l(i))), z(Z, he);
      };
      Ae(rt, (Z) => {
        l(i) && Z(Vt);
      });
    }
    P(Ce), le(() => ge(Oe, "placeholder", Y.cityName || "My City")), ep(Oe, () => l(r), (Z) => O(r, Z)), ce("click", W, E), ce("click", fe, j), ce("click", Se, G), ce("click", H, () => {
      var _a2;
      return (_a2 = l(o)) == null ? void 0 : _a2.click();
    }), ce("change", we, (Z) => {
      var _a2;
      return te((_a2 = Z.currentTarget.files) == null ? void 0 : _a2[0]);
    }), ce("change", je, () => oe(l(c))), Jh(je, () => l(c), (Z) => O(c, Z)), ce("click", Ge, ue), z(n, Ce), Tt();
  }
  Zt([
    "click",
    "change",
    "dblclick"
  ]);
  const gi = {
    helicopter: 2,
    monster: 5,
    tornado: 6
  }, Dw = {
    21: gi.monster,
    22: gi.tornado,
    41: gi.helicopter
  }, Uw = (n) => Dw[n.index] ?? null, Xd = (n) => n.important || lp.has(n.index), Bw = (n) => du.has(n.index), Ni = () => Y.messageLog.filter(Xd), mr = Ot({
    at: null
  }), Un = {
    get list() {
      return Ni();
    },
    get index() {
      const n = Ni().length;
      return mr.at === null ? n - 1 : Math.min(mr.at, n - 1);
    },
    get current() {
      return Ni()[this.index] ?? null;
    },
    get following() {
      return mr.at === null;
    },
    previous() {
      const n = this.index;
      n > 0 && (mr.at = n - 1);
    },
    next() {
      const n = this.index, e = Ni().length;
      mr.at = n + 1 >= e - 1 ? null : n + 1;
    },
    newest() {
      mr.at = null;
    },
    hold(n) {
      n >= 0 && (mr.at = n);
    },
    show(n) {
      const e = Ni();
      for (let t = e.length - 1; t >= 0; t--) if (e[t].index === n) return mr.at = t === e.length - 1 ? null : t, true;
      return false;
    }
  };
  var $w = ne('<button type="button" class="svelte-1dqtq2z"> </button>'), Ww = ne('<div data-panel-body="disasters"><section class="group"><h3 class="group-title">Do not click!</h3> <div class="indent buttons svelte-1dqtq2z"></div></section> <label class="check svelte-1dqtq2z"><input type="checkbox"/> Disasters also happen on their own</label></div>');
  function zw(n, e) {
    xt(e, true);
    const t = ie(() => {
      var _a2;
      Y.optionsRevision;
      const y = (_a2 = Y.attachedSimulator) == null ? void 0 : _a2.micropolis;
      return y ? Fu.disasters.get(y) : false;
    }), r = {
      monster: 21,
      tornado: 22
    };
    async function i(y) {
      var _a2;
      const w = await $t.dispatch(`disaster.${y}`, {
        source: "panel"
      });
      if (w.handled !== false) {
        const _ = Y.messageX, S = Y.messageY;
        _ >= 0 && S >= 0 && Y.panMapTo(_, S, true), ts("notice");
        return;
      }
      if ((_a2 = w.data) == null ? void 0 : _a2.busy) {
        Em(), r[y] !== void 0 && Un.show(r[y]) && ts("notice"), Mt.setLastToolFeedback(w.message ?? null);
        return;
      }
      w.message && (Cu(), Mt.setLastToolFeedback(w.message));
    }
    async function o(y) {
      await $t.dispatch("options.set", {
        source: "panel",
        args: {
          option: "disasters",
          on: y
        }
      }), Y.bumpOptions();
    }
    var c = Ww(), d = L(c), h = I(L(d), 2);
    ot(h, 21, () => Du, (y) => y.id, (y, w) => {
      var _ = $w(), S = L(_, true);
      P(_), le(() => se(S, l(w).label)), ce("click", _, () => i(l(w).id)), z(y, _);
    }), P(h), P(d);
    var f = I(d, 2), b = L(f);
    tn(b), Mn(), P(f), P(c), le(() => In(b, l(t))), ce("change", b, (y) => o(y.currentTarget.checked)), z(n, c), Tt();
  }
  Zt([
    "click",
    "change"
  ]);
  var Hw = ne('<label class="check svelte-1kbrrw1"><input type="checkbox"/> <span> </span></label>'), Vw = ne("<option> </option>"), Yw = ne('<label class="check svelte-1kbrrw1"><input type="radio" name="game-level"/> </label>'), qw = ne('<div data-panel-body="options"><section class="group"><h3 class="group-title">Options</h3> <div class="indent list svelte-1kbrrw1"></div></section> <section class="group"><h3 class="group-title">Tile set</h3> <div class="indent"><select aria-label="Tile set" class="svelte-1kbrrw1"></select> <span class="keys svelte-1kbrrw1"><kbd class="svelte-1kbrrw1">-</kbd> <kbd class="svelte-1kbrrw1">=</kbd></span></div></section> <section class="group"><h3 class="group-title">Game level</h3> <div class="indent levels svelte-1kbrrw1" role="radiogroup" aria-label="Game level"></div></section></div>');
  function jw(n, e) {
    xt(e, true);
    const t = ie(() => {
      var _a2;
      Y.optionsRevision, Y.gameLevel;
      const S = (_a2 = Y.attachedSimulator) == null ? void 0 : _a2.micropolis;
      return {
        on: Object.fromEntries(Zs.map((g) => [
          g.id,
          S ? g.get(S) : false
        ])),
        level: Y.gameLevel
      };
    });
    async function r(S, g) {
      await $t.dispatch("options.set", {
        source: "panel",
        args: {
          option: S,
          on: g
        }
      }), Y.bumpOptions();
    }
    async function i(S) {
      await $t.dispatch("options.level", {
        source: "panel",
        args: {
          level: S.toLowerCase()
        }
      }), Y.syncFromEngine();
    }
    var o = qw(), c = L(o), d = I(L(c), 2);
    ot(d, 21, () => Zs, (S) => S.id, (S, g) => {
      var T = Hw(), C = L(T);
      tn(C);
      var E = I(C, 2), R = L(E, true);
      P(E), P(T), le(() => {
        ge(T, "title", l(g).about), In(C, l(t).on[l(g).id]), se(R, l(g).label);
      }), ce("change", C, (x) => r(l(g).id, x.currentTarget.checked)), z(S, T);
    }), P(d), P(c);
    var h = I(c, 2), f = I(L(h), 2), b = L(f);
    ot(b, 21, () => jn, (S) => S.id, (S, g) => {
      var T = Vw(), C = L(T, true);
      P(T);
      var E = {};
      le(() => {
        se(C, l(g).label), E !== (E = l(g).id) && (T.value = (T.__value = l(g).id) ?? "");
      }), z(S, T);
    }), P(b);
    var y;
    ao(b), Mn(2), P(f), P(h);
    var w = I(h, 2), _ = I(L(w), 2);
    ot(_, 21, () => Qs, (S) => S.value, (S, g) => {
      var T = Yw(), C = L(T);
      tn(C);
      var E = I(C);
      P(T), le(() => {
        In(C, l(t).level === l(g).value), se(E, ` ${l(g).label ?? ""}`);
      }), ce("change", C, () => i(l(g).label)), z(S, T);
    }), P(_), P(w), P(o), le(() => {
      var _a2, _b2, _c2;
      y !== (y = (_a2 = jn[Y.tileSet]) == null ? void 0 : _a2.id) && (b.value = (b.__value = (_b2 = jn[Y.tileSet]) == null ? void 0 : _b2.id) ?? "", ns(b, (_c2 = jn[Y.tileSet]) == null ? void 0 : _c2.id));
    }), ce("change", b, (S) => void $t.dispatch("tile-set.set", {
      source: "panel",
      args: {
        set: S.currentTarget.value
      }
    })), z(n, o), Tt();
  }
  Zt([
    "change"
  ]);
  var Gw = ne("<span> </span>"), Xw = ne('<div data-panel-body="speed"><section class="group"><h3 class="group-title">Speed</h3> <label class="indent speed svelte-pp38xc"><span class="name"> </span> <span class="rate svelte-pp38xc" title="Simulation steps a second"> </span> <kbd title="Its key" class="svelte-pp38xc"> </kbd> <input type="range" min="0" step="1" class="svelte-pp38xc"/> <span class="notches svelte-pp38xc" aria-hidden="true"></span></label></section> <label class="pause svelte-pp38xc"><input type="checkbox"/> Pause <kbd class="svelte-pp38xc">0</kbd></label></div>');
  function Kw(n, e) {
    xt(e, true);
    const t = ie(() => Si(Y.speedId)), r = ie(() => Fr.indexOf(l(t))), i = (R) => {
      const x = Fr[R];
      x && x.id !== Y.speedId && $t.dispatch(`sim.speed.${x.id}`, {
        source: "panel"
      });
    }, o = () => void $t.dispatch("sim.toggle-pause", {
      source: "panel"
    });
    var c = Xw(), d = L(c), h = I(L(d), 2), f = L(h), b = L(f, true);
    P(f);
    var y = I(f, 2), w = L(y);
    P(y);
    var _ = I(y, 2), S = L(_, true);
    P(_);
    var g = I(_, 2);
    tn(g);
    var T = I(g, 2);
    ot(T, 23, () => Fr, (R) => R.id, (R, x, M) => {
      var D = Gw();
      let q;
      var $ = L(D, true);
      P(D), le(() => {
        ge(D, "title", l(x).label), q = dt(D, 1, "svelte-pp38xc", null, q, {
          on: l(M) === l(r)
        }), se($, l(x).key);
      }), z(R, D);
    }), P(T), P(h), P(d);
    var C = I(d, 2), E = L(C);
    tn(E), Mn(2), P(C), P(c), le((R) => {
      se(b, l(t).label), se(w, `${R ?? ""} steps/s`), se(S, l(t).key), ge(g, "max", Fr.length - 1), Wr(g, l(r)), ge(g, "aria-valuetext", l(t).label), In(E, Y.simPaused);
    }, [
      () => Math.round(cu(l(t)))
    ]), ce("input", g, (R) => i(Number(R.currentTarget.value))), ce("change", E, o), z(n, c), Tt();
  }
  Zt([
    "input",
    "change"
  ]);
  const Jw = [
    "Crime",
    "Pollution",
    "Housing costs",
    "Taxes",
    "Traffic",
    "Unemployment",
    "Fires"
  ], Zw = [
    "Village",
    "Town",
    "City",
    "Capital",
    "Metropolis",
    "Megalopolis"
  ], Qw = [
    "Easy",
    "Medium",
    "Hard"
  ], Kc = (n) => (n == null ? void 0 : n.value) ?? Number(n);
  function eb() {
    var _a2;
    Y.evaluationRevision, Y.cityPop, Y.cityScore;
    const n = ((_a2 = Y.attachedSimulator) == null ? void 0 : _a2.micropolis) ?? null;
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
        name: Jw[o] ?? `Problem ${o}`,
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
      cityClass: Zw[Kc(n.cityClass)] ?? "",
      gameLevel: Qw[Kc(n.gameLevel)] ?? "",
      score: n.cityScore,
      scoreChange: n.cityScoreDelta
    };
  }
  var tb = ne("<dt> </dt> <dd> </dd>", 1), nb = ne('<dl class="rows"></dl>'), rb = ne('<p class="none">No complaints yet.</p>'), ib = ne('<div data-panel-body="evaluation"><section class="group"><h3 class="group-title">Public opinion</h3> <p class="question indent">Is the mayor doing a good job?</p> <dl class="rows"><dt>Yes</dt> <dd> </dd> <dt>No</dt> <dd> </dd></dl></section> <section class="group"><h3 class="group-title">Worst problems</h3> <!></section> <section class="group"><h3 class="group-title">Statistics</h3> <dl class="rows"><dt>Population</dt> <dd> </dd> <dt>Net migration</dt> <dd> </dd> <dt>Assessed value</dt> <dd> </dd> <dt>Category</dt> <dd> </dd> <dt>Game level</dt> <dd> </dd></dl></section> <section class="group"><h3 class="group-title">Score</h3> <dl class="rows"><dt>Overall</dt> <dd> </dd> <dt>Annual change</dt> <dd> </dd></dl></section></div>');
  function sb(n, e) {
    xt(e, true);
    const t = ie(eb);
    var r = ib(), i = L(r), o = I(L(i), 4), c = I(L(o), 2), d = L(c);
    P(c);
    var h = I(c, 4), f = L(h);
    P(h), P(o), P(i);
    var b = I(i, 2), y = I(L(b), 2);
    {
      var w = (Pe) => {
        var _e = nb();
        ot(_e, 21, () => l(t).problems, (Oe) => Oe.name, (Oe, J) => {
          var W = tb(), fe = ct(W), Se = L(fe, true);
          P(fe);
          var H = I(fe, 2), we = L(H);
          P(H), le(() => {
            se(Se, l(J).name), se(we, `${l(J).percent ?? ""}%`);
          }), z(Oe, W);
        }), P(_e), z(Pe, _e);
      }, _ = (Pe) => {
        var _e = rb();
        z(Pe, _e);
      };
      Ae(y, (Pe) => {
        l(t).problems.length ? Pe(w) : Pe(_, -1);
      });
    }
    P(b);
    var S = I(b, 2), g = I(L(S), 2), T = I(L(g), 2), C = L(T, true);
    P(T);
    var E = I(T, 4);
    let R;
    var x = L(E, true);
    P(E);
    var M = I(E, 4), D = L(M, true);
    P(M);
    var q = I(M, 4), $ = L(q, true);
    P(q);
    var re = I(q, 4), de = L(re, true);
    P(re), P(g), P(S);
    var j = I(S, 2), G = I(L(j), 2), te = I(L(G), 2), oe = L(te, true);
    P(te);
    var ue = I(te, 4);
    let Ce;
    var be = L(ue, true);
    P(ue), P(G), P(j), P(r), le((Pe, _e, Oe, J, W) => {
      se(d, `${l(t).yes ?? ""}%`), se(f, `${l(t).no ?? ""}%`), se(C, Pe), R = dt(E, 1, "", null, R, {
        positive: l(t).migration > 0,
        negative: l(t).migration < 0
      }), se(x, _e), se(D, Oe), se($, l(t).cityClass), se(de, l(t).gameLevel), se(oe, J), Ce = dt(ue, 1, "", null, Ce, {
        positive: l(t).scoreChange > 0,
        negative: l(t).scoreChange < 0
      }), se(be, W);
    }, [
      () => qi(l(t).population),
      () => Oc(l(t).migration),
      () => wr(l(t).assessedValue),
      () => qi(l(t).score),
      () => Oc(l(t).scoreChange)
    ]), z(n, r), Tt();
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
  ], ob = {
    ten: "10 years",
    "hundred-twenty": "120 years"
  }, ab = {
    ten: 0,
    "hundred-twenty": 1
  }, Jc = [
    "res",
    "com",
    "ind"
  ];
  function lb(n) {
    var _a2;
    Y.historyRevision, Y.cityTime;
    const e = ((_a2 = Y.attachedSimulator) == null ? void 0 : _a2.micropolis) ?? null;
    if (!e) return [];
    const t = /* @__PURE__ */ new Map();
    for (const o of Qa) {
      const c = e.getHistorySeries(o.type, ab[n]);
      t.set(o.id, c.slice().reverse());
    }
    const r = Math.max(...Jc.flatMap((o) => t.get(o))), i = r > 128 ? 128 / r : 1;
    return Qa.map((o) => {
      const c = Jc.includes(o.id) ? i : 1;
      return {
        info: o,
        values: t.get(o.id).map((d) => Math.max(0, Math.min(255, d * c)) / 256)
      };
    });
  }
  var cb = ne('<label class="svelte-13wj123"><input type="radio" name="graph-scale"/> </label>'), ub = Kn('<line x1="0" stroke="#a0a0a0" stroke-width="0.5" vector-effect="non-scaling-stroke"></line>'), db = Kn('<polyline fill="none" stroke-width="2" vector-effect="non-scaling-stroke"></polyline>'), fb = ne('<label class="key svelte-13wj123"><input type="checkbox"/> <span class="swatch svelte-13wj123"></span> </label>'), hb = ne('<div class="graph svelte-13wj123" data-panel-body="graph"><div class="scales svelte-13wj123" role="radiogroup" aria-label="Time span"></div> <svg preserveAspectRatio="none" role="img" aria-label="City history graph" class="svelte-13wj123"><rect fill="#bfbfbf"></rect><!><!></svg> <div role="separator" aria-orientation="horizontal" aria-label="Make the graph taller or shorter" title="Drag to make the graph taller or shorter; double-click for its own height"></div> <div class="legend svelte-13wj123"></div></div>');
  function pb(n, e) {
    xt(e, true);
    let t = X(false);
    function r(R) {
      if (R.button !== 0) return;
      const x = R.currentTarget, M = x.closest(".body");
      if (!M) return;
      R.preventDefault(), x.setPointerCapture(R.pointerId), O(t, true);
      const D = R.clientY, q = M.getBoundingClientRect().height, $ = (de) => Xi("graph", q + (de.clientY - D)), re = () => {
        O(t, false), x.removeEventListener("pointermove", $), x.removeEventListener("pointerup", re), x.removeEventListener("pointercancel", re);
      };
      x.addEventListener("pointermove", $), x.addEventListener("pointerup", re), x.addEventListener("pointercancel", re);
    }
    let i = X("ten"), o = Ot({
      res: true,
      com: true,
      ind: true,
      money: true,
      crime: true,
      pollution: true
    });
    const c = ie(() => lb(l(i))), d = 240, h = 128;
    function f(R) {
      const x = R.length > 1 ? d / (R.length - 1) : d;
      return R.map((M, D) => `${(D * x).toFixed(1)},${(h - M * h).toFixed(1)}`).join(" ");
    }
    var b = hb(), y = L(b);
    ot(y, 21, () => Object.entries(ob), ([R, x]) => R, (R, x) => {
      var M = ie(() => Bh(l(x), 2));
      let D = () => l(M)[0], q = () => l(M)[1];
      var $ = cb(), re = L($);
      tn(re);
      var de = I(re);
      P($), le(() => {
        Wr(re, D()), In(re, l(i) === D()), se(de, ` ${q() ?? ""}`);
      }), ce("change", re, () => O(i, D(), true)), z(R, $);
    }), P(y);
    var w = I(y, 2);
    ge(w, "viewBox", "0 0 240 128");
    var _ = L(w);
    ge(_, "width", d), ge(_, "height", h);
    var S = I(_);
    ot(S, 16, () => [
      0.25,
      0.5,
      0.75
    ], (R) => R, (R, x) => {
      var M = ub();
      ge(M, "x2", d), le(() => {
        ge(M, "y1", h * x), ge(M, "y2", h * x);
      }), z(R, M);
    });
    var g = I(S);
    ot(g, 17, () => l(c), (R) => R.info.id, (R, x) => {
      var M = Ln(), D = ct(M);
      {
        var q = ($) => {
          var re = db();
          le((de) => {
            ge(re, "points", de), ge(re, "stroke", l(x).info.colour);
          }, [
            () => f(l(x).values)
          ]), z($, re);
        };
        Ae(D, ($) => {
          o[l(x).info.id] && $(q);
        });
      }
      z(R, M);
    }), P(w);
    var T = I(w, 2);
    let C;
    var E = I(T, 2);
    ot(E, 21, () => Qa, (R) => R.id, (R, x) => {
      var M = fb(), D = L(M);
      tn(D);
      var q = I(D, 2);
      let $;
      var re = I(q);
      P(M), le(() => {
        In(D, o[l(x).id]), $ = Lt(q, "", $, {
          background: l(x).colour
        }), se(re, ` ${l(x).label ?? ""}`);
      }), ce("change", D, (de) => o[l(x).id] = de.currentTarget.checked), z(R, M);
    }), P(E), P(b), le(() => C = dt(T, 1, "split svelte-13wj123", null, C, {
      active: l(t)
    })), ce("pointerdown", T, r), ce("dblclick", T, () => Xi("graph", null)), z(n, b), Tt();
  }
  Zt([
    "change",
    "pointerdown",
    "dblclick"
  ]);
  var mb = ne('<button type="button" class="text place svelte-61lacj" title="Go there"> </button>'), gb = ne('<span class="text svelte-61lacj"> </span>'), vb = ne('<li><span class="when svelte-61lacj"> </span> <!></li>'), yb = ne('<ol class="svelte-61lacj"></ol>'), wb = ne('<p class="none svelte-61lacj">No messages yet.</p>'), bb = ne('<div class="messages svelte-61lacj" data-panel-body="messages"><!></div>');
  function _b(n, e) {
    xt(e, true);
    const t = ie(() => [
      ...Y.messageLog
    ].reverse());
    var r = bb(), i = L(r);
    {
      var o = (d) => {
        var h = yb();
        ot(h, 23, () => l(t), (f, b) => l(t).length - b, (f, b) => {
          var y = vb();
          let w;
          var _ = L(y), S = L(_, true);
          P(_);
          var g = I(_, 2);
          {
            var T = (E) => {
              var R = mb(), x = L(R, true);
              P(R), le((M) => se(x, M), [
                () => Ji(l(b).index)
              ]), ce("click", R, () => Y.panMapTo(l(b).x, l(b).y, true)), z(E, R);
            }, C = (E) => {
              var R = gb(), x = L(R, true);
              P(R), le((M) => se(x, M), [
                () => Ji(l(b).index)
              ]), z(E, R);
            };
            Ae(g, (E) => {
              l(b).x >= 0 && l(b).y >= 0 ? E(T) : E(C, -1);
            });
          }
          P(y), le((E) => {
            w = dt(y, 1, "svelte-61lacj", null, w, {
              important: l(b).important
            }), se(S, E);
          }, [
            () => wl(l(b).month, l(b).year)
          ]), z(f, y);
        }), P(h), z(d, h);
      }, c = (d) => {
        var h = wb();
        z(d, h);
      };
      Ae(i, (d) => {
        l(t).length ? d(o) : d(c, -1);
      });
    }
    P(r), z(n, r), Tt();
  }
  Zt([
    "click"
  ]);
  const Sb = "" + new URL("../assets/tilessm.CqZprp4v.png", import.meta.url).href;
  var kb = ne("<option> </option>"), xb = ne('<span class="swatch svelte-6tafd5" title="Falling"></span>'), Tb = ne('<span class="swatch svelte-6tafd5" title="More of it, more of these pixels"></span> <!>', 1), Eb = ne('<div data-panel-body="map" class="map-panel svelte-6tafd5"><label class="choose svelte-6tafd5"><span>Overlay:</span> <button type="button" class="pie-button svelte-6tafd5" title="Choose an overlay from a pie menu" aria-label="Choose an overlay from a pie menu">\u{1F967}</button> <select class="svelte-6tafd5"><option>None</option><!></select> <!></label> <div class="map svelte-6tafd5" role="img" aria-label="The whole city; press or drag to move the map there"><canvas></canvas> <canvas class="over svelte-6tafd5"></canvas></div></div> <!>', 1);
  function Ab(n, e) {
    xt(e, true);
    const t = Vi({
      count: 10,
      first: 0,
      clockwise: true,
      label: "Overlay"
    }, [
      ...zs.slice(0, 5).map((V) => ({
        label: V.label,
        action: V.id
      })),
      {
        label: "None",
        action: ""
      },
      ...zs.slice(5).map((V) => ({
        label: V.label,
        action: V.id
      }))
    ]);
    let r = X(null);
    kt(() => {
      if (l(r)) return vl();
    });
    let i = X(true), o = "";
    function c(V) {
      ul(V), Wi(typeof (V == null ? void 0 : V.action) == "string" ? V.action : o);
    }
    function d(V) {
      o = qn.id, V.preventDefault(), V.currentTarget.setPointerCapture(V.pointerId), O(i, true), O(r, {
        x: V.clientX,
        y: V.clientY
      }, true);
    }
    function h(V) {
      if (V.key !== "Enter" && V.key !== " ") return;
      V.preventDefault();
      const ve = V.currentTarget.getBoundingClientRect();
      o = qn.id, O(i, false), O(r, {
        x: ve.left + ve.width / 2,
        y: ve.top + ve.height / 2
      }, true);
    }
    function f(V, ve) {
      O(r, null), dl(), typeof (ve == null ? void 0 : ve.action) == "string" && Wi(ve.action);
    }
    function b() {
      O(r, null), Wi(o), fl();
    }
    const y = 3, w = 1023, _ = 250, S = 100;
    let g = X(null), T = X(null), C = X(null), E = X(120), R = X(100), x = X(Ot({
      left: 0,
      top: 0,
      width: 0,
      height: 0
    }));
    const M = ie(() => ko(qn.id));
    let D = null, q = 0, $ = null;
    async function re() {
      const V = new Image();
      V.src = Sb, await V.decode();
      const ve = document.createElement("canvas");
      ve.width = V.width, ve.height = V.height;
      const Le = ve.getContext("2d");
      Le.drawImage(V, 0, 0);
      const Ue = new Uint32Array(Le.getImageData(0, 0, V.width, V.height).data.buffer);
      q = Math.floor(V.height / y), D = new Uint32Array(q * y * y);
      for (let Je = 0; Je < q; Je++) for (let ut = 0; ut < y; ut++) for (let it = 0; it < y; it++) D[Je * 9 + ut * y + it] = Ue[(Je * y + ut) * V.width + it];
    }
    function de() {
      const V = Y.memory.mapU16, ve = Y.memory.bounds();
      if (!V || !ve || !D || !l(T)) return;
      (ve.w !== l(E) || ve.h !== l(R)) && (O(E, ve.w, true), O(R, ve.h, true));
      const Le = l(E) * y, Ue = l(R) * y;
      (!$ || $.width !== Le || $.height !== Ue) && ($ = new ImageData(Le, Ue));
      const Je = new Uint32Array($.data.buffer);
      for (let ut = 0; ut < l(E); ut++) for (let it = 0; it < l(R); it++) {
        let At = V[ut * l(R) + it] & w;
        At >= q && (At = 0);
        const Wt = At * 9, Xe = it * y * Le + ut * y;
        for (let st = 0; st < y; st++) for (let mn = 0; mn < y; mn++) Je[Xe + st * Le + mn] = D[Wt + st * y + mn];
      }
      (l(T).width !== Le || l(T).height !== Ue) && (l(T).width = Le, l(T).height = Ue, j()), l(T).getContext("2d").putImageData($, 0, 0);
    }
    function j() {
      if (!l(g) || !l(T) || !l(C) || !l(T).width) return;
      const V = l(g).getBoundingClientRect(), ve = Math.min(V.width / l(T).width, V.height / l(T).height), Le = l(T).width * ve, Ue = l(T).height * ve;
      O(x, {
        left: (V.width - Le) / 2,
        top: (V.height - Ue) / 2,
        width: Le,
        height: Ue
      }, true), O(_e, ve < 1);
      const Je = window.devicePixelRatio || 1, ut = Math.max(1, Math.round(Le * Je)), it = Math.max(1, Math.round(Ue * Je));
      (l(C).width !== ut || l(C).height !== it) && (l(C).width = ut, l(C).height = it), Pe();
    }
    let G = null, te = null, oe = null, ue = 2654435769;
    function Ce() {
      return ue ^= ue << 13, ue ^= ue >>> 17, ue ^= ue << 5, (ue >>> 0) / 4294967296;
    }
    function be() {
      var _a2;
      const V = (_a2 = Y.simulator) == null ? void 0 : _a2.micropolis;
      if (!l(M) || !(V == null ? void 0 : V.getDataMap)) {
        G = null;
        return;
      }
      const ve = V.getDataMap(l(M).which);
      (ve == null ? void 0 : ve.data) && (te = {
        data: [],
        blockSize: ve.blockSize,
        width: ve.width,
        height: ve.height
      }, G = aw(l(M), ve));
    }
    function Pe() {
      if (!l(C) || !l(C).width) return;
      const V = l(C).getContext("2d"), ve = l(C).width, Le = l(C).height;
      if (V.clearRect(0, 0, ve, Le), l(M) && G && te) {
        (!oe || oe.width !== ve || oe.height !== Le) && (oe = new ImageData(ve, Le));
        const Xe = new Uint32Array(oe.data.buffer);
        Xe.fill(0);
        const st = qc(l(M).color), mn = qc(l(M).negative ?? l(M).color), an = te.blockSize, yn = te.height, ze = l(E) / ve, wn = l(R) / Le;
        for (let Qt = 0; Qt < Le; Qt++) {
          const dn = Math.floor((Qt + 0.5) * wn / an), kn = Qt * ve;
          for (let gn = 0; gn < ve; gn++) {
            const On = Math.floor((gn + 0.5) * ze / an), xn = G[On * yn + dn];
            xn !== 0 && Ce() < Math.abs(xn) * lw && (Xe[kn + gn] = xn > 0 ? st : mn);
          }
        }
        V.putImageData(oe, 0, 0);
      }
      const Ue = Y.mapView;
      if (Ue.w <= 0) return;
      const Je = ve / l(E), ut = Le / l(R), it = window.devicePixelRatio || 1, At = (Ue.x - Ue.w / 2) * Je, Wt = (Ue.y - Ue.h / 2) * ut;
      V.lineWidth = 2 * it, V.strokeStyle = "rgba(0, 0, 0, 0.7)", V.strokeRect(At + it, Wt + it, Ue.w * Je, Ue.h * ut), V.lineWidth = 1.5 * it, V.strokeStyle = "#ffffff", V.strokeRect(At, Wt, Ue.w * Je, Ue.h * ut);
    }
    kt(() => {
      Y.mapView, Pe();
    }), kt(() => {
      Y.mapRevision, de(), be();
    }), kt(() => {
      qn.id, be(), Pe();
    });
    let _e = X(false);
    kt(() => {
      const V = Y.quake;
      if (!(!V.strength || !l(g))) return pl(l(g), V.strength, V.at);
    }), Er(() => {
      const V = new ResizeObserver(j);
      l(g) && V.observe(l(g));
      let ve = 0, Le = 0;
      return re().then(() => {
        de(), be(), j(), ve = window.setInterval(() => {
          de(), be();
        }, _), Le = window.setInterval(() => {
          l(M) && Pe();
        }, S);
      }), () => {
        clearInterval(ve), clearInterval(Le), V.disconnect();
      };
    });
    function Oe(V) {
      if (!l(g) || l(x).width <= 0) return null;
      const ve = l(g).getBoundingClientRect(), Le = (V.clientX - ve.left - l(x).left) / l(x).width * l(E), Ue = (V.clientY - ve.top - l(x).top) / l(x).height * l(R);
      return [
        Math.max(0, Math.min(l(E), Le)),
        Math.max(0, Math.min(l(R), Ue))
      ];
    }
    function J(V) {
      V.preventDefault();
      const ve = Math.exp(-V.deltaY * (V.deltaMode === 1 ? 0.05 : 15e-4)), Le = Math.max(0.8, Math.min(1.25, ve));
      $t.dispatch(Le > 1 ? "view.zoom-in" : "view.zoom-out", {
        source: "panel",
        args: {
          factor: Le
        }
      });
    }
    let W = false;
    function fe(V) {
      const ve = Oe(V);
      ve && Y.panMapTo(ve[0], ve[1]);
    }
    function Se(V) {
      var _a2;
      V.button === 0 && (W = true, (_a2 = l(g)) == null ? void 0 : _a2.setPointerCapture(V.pointerId), fe(V));
    }
    function H(V) {
      W && fe(V);
    }
    function we(V) {
      var _a2;
      W = false, (_a2 = l(g)) == null ? void 0 : _a2.releasePointerCapture(V.pointerId);
    }
    var Ie = Eb(), ye = ct(Ie), Ye = L(ye), qe = I(L(Ye), 2), Ke = I(qe, 2), mt = L(Ke);
    mt.value = mt.__value = "";
    var je = I(mt);
    ot(je, 17, () => zs, (V) => V.id, (V, ve) => {
      var Le = kb(), Ue = L(Le, true);
      P(Le);
      var Je = {};
      le(() => {
        se(Ue, l(ve).label), Je !== (Je = l(ve).id) && (Le.value = (Le.__value = l(ve).id) ?? "");
      }), z(V, Le);
    }), P(Ke);
    var Ge;
    ao(Ke);
    var rt = I(Ke, 2);
    {
      var Vt = (V) => {
        var ve = Tb(), Le = ct(ve);
        let Ue;
        var Je = I(Le, 2);
        {
          var ut = (it) => {
            var At = xb();
            let Wt;
            le(() => Wt = Lt(At, "", Wt, {
              background: l(M).negative
            })), z(it, At);
          };
          Ae(Je, (it) => {
            l(M).negative && it(ut);
          });
        }
        le(() => Ue = Lt(Le, "", Ue, {
          background: l(M).color
        })), z(V, ve);
      };
      Ae(rt, (V) => {
        l(M) && V(Vt);
      });
    }
    P(Ye);
    var Z = I(Ye, 2);
    let he;
    var K = L(Z);
    let tt;
    pn(K, (V) => O(T, V), () => l(T));
    var nt = I(K, 2);
    let at;
    pn(nt, (V) => O(C, V), () => l(C)), P(Z), pn(Z, (V) => O(g, V), () => l(g)), P(ye);
    var ft = I(ye, 2);
    {
      var Et = (V) => {
        {
          let ve = ie(() => yl && l(i));
          gl(V, {
            get pie() {
              return t;
            },
            get at() {
              return l(r);
            },
            get pressed() {
              return l(i);
            },
            get lock() {
              return l(ve);
            },
            onchoose: f,
            oncancel: b,
            onhighlight: (Le, Ue) => c(Ue)
          });
        }
      };
      Ae(ft, (V) => {
        l(r) && V(Et);
      });
    }
    le(() => {
      Ge !== (Ge = qn.id) && (Ke.value = (Ke.__value = qn.id) ?? "", ns(Ke, qn.id)), he = Lt(Z, "", he, {
        "aspect-ratio": `${l(E) ?? ""} / ${l(R) ?? ""}`
      }), tt = dt(K, 1, "city svelte-6tafd5", null, tt, {
        shrunk: l(_e)
      }), at = Lt(nt, "", at, {
        left: `${l(x).left ?? ""}px`,
        top: `${l(x).top ?? ""}px`,
        width: `${l(x).width ?? ""}px`,
        height: `${l(x).height ?? ""}px`
      });
    }), ce("pointerdown", qe, d), ce("contextmenu", qe, (V) => V.preventDefault()), ce("keydown", qe, h), ce("change", Ke, (V) => Wi(V.currentTarget.value)), ce("pointerdown", Z, Se), ce("pointermove", Z, H), ce("pointerup", Z, we), Gn("pointercancel", Z, we), Gn("wheel", Z, J), z(n, Ie), Tt();
  }
  Zt([
    "pointerdown",
    "contextmenu",
    "keydown",
    "change",
    "pointermove",
    "pointerup"
  ]);
  var Pb = ne('<div class="sprite-smoke svelte-1mg280h"></div>'), Mb = ne('<div class="sprite-sheet svelte-1mg280h"></div>');
  function Kd(n, e) {
    xt(e, true);
    const t = ie(() => Qg(e.viewport, e.instance)), r = ie(() => fo(e.instance.packId, e.instance.manifestId)), i = ie(() => {
      var _a2, _b2;
      return ((_a2 = l(r)) == null ? void 0 : _a2.frames.find((f) => f.index === e.instance.frame)) ?? ((_b2 = l(r)) == null ? void 0 : _b2.frames[0]);
    }), o = ie(() => e.instance.manifestId === hl);
    var c = Ln(), d = ct(c);
    {
      var h = (f) => {
        var b = Ln(), y = ct(b);
        {
          var w = (S) => {
            var g = Pb();
            let T;
            le(() => T = Lt(g, "", T, {
              left: `${l(t).bounds.x + l(t).bounds.w * 0.25}px`,
              top: `${l(t).bounds.y + l(t).bounds.h * 0.25}px`,
              width: `${l(t).bounds.w * 0.5}px`,
              height: `${l(t).bounds.h * 0.5}px`,
              "background-color": e.instance.tint ?? "#ffffff",
              opacity: e.instance.opacity ?? 0.7,
              "z-index": e.instance.zIndex ?? 50
            })), z(S, g);
          }, _ = (S) => {
            var g = Mb();
            let T;
            le(() => {
              var _a2, _b2;
              return T = Lt(g, "", T, {
                left: `${l(t).bounds.x ?? ""}px`,
                top: `${l(t).bounds.y ?? ""}px`,
                width: `${l(t).bounds.w ?? ""}px`,
                height: `${l(t).bounds.h ?? ""}px`,
                "background-image": `url(${l(r).sheetUrl ?? ""})`,
                "background-position": `-${(((_a2 = l(i)) == null ? void 0 : _a2.atlas.x) ?? 0) * (l(t).bounds.w / l(r).frameWidth)}px -${(((_b2 = l(i)) == null ? void 0 : _b2.atlas.y) ?? 0) * (l(t).bounds.h / l(r).frameHeight)}px`,
                "background-size": `${(l(r).frames.length > 0 ? (l(r).frames[l(r).frames.length - 1].atlas.x + l(r).frameWidth) * (l(t).bounds.w / l(r).frameWidth) : l(t).bounds.w) ?? ""}px ${l(t).bounds.h ?? ""}px`,
                opacity: e.instance.opacity ?? 1,
                "z-index": e.instance.zIndex ?? 10,
                transform: e.instance.heading != null ? `rotate(${e.instance.heading}rad)` : void 0,
                "transform-origin": "center center"
              });
            }), z(S, g);
          };
          Ae(y, (S) => {
            l(o) ? S(w) : S(_, -1);
          });
        }
        z(f, b);
      };
      Ae(d, (f) => {
        l(t) && l(r) && f(h);
      });
    }
    z(n, c), Tt();
  }
  var Cb = ne('<div class="head svelte-1qhr7s7"><button type="button" class="step svelte-1qhr7s7" title="Earlier notice">\u2039</button> <span class="count svelte-1qhr7s7"> </span> <button type="button" class="step svelte-1qhr7s7" title="Later notice">\u203A</button> <span class="when svelte-1qhr7s7"> </span></div> <p class="text svelte-1qhr7s7"> </p>', 1), Rb = ne('<p class="none">No notices yet. Disasters and other news show here, with a view of the place.</p>'), Ib = ne('<div class="sprites svelte-1qhr7s7" aria-hidden="true"></div>'), Lb = ne('<span class="follow svelte-1qhr7s7"> </span>'), Ob = ne('<div data-panel-body="notice" class="notice svelte-1qhr7s7"><!> <div><canvas aria-label="A live view of the place; press to take the map there" class="svelte-1qhr7s7"></canvas> <!> <!></div></div>');
  function Fb(n, e) {
    xt(e, true);
    const t = 16, r = 0, i = {
      23: r,
      42: 9,
      20: 18,
      21: 30,
      22: 30,
      41: 30
    }, o = 24, c = ie(() => Un.current), d = ie(() => Un.list.length), h = ie(() => Un.index), f = ie(() => l(c) !== null && l(c).x >= 0 && l(c).y >= 0), b = ie(() => l(c) ? Uw(l(c)) : null), y = ie(() => l(b) === gi.monster ? "the monster" : l(b) === gi.tornado ? "the tornado" : l(b) === gi.helicopter ? "the helicopter" : null);
    let w = X(null), _ = X(null), S = null, g = o, T = X(false);
    kt(() => {
      const W = l(c) ? i[l(c).index] ?? o : o;
      O(T, W === r), l(T) || (g = W), D(), q();
    });
    let C = {
      x: 0,
      y: 0
    }, E = X(false), R = X(null);
    const x = ie(() => l(R) ? Zi() : []);
    function M() {
      if (l(b) === null) return null;
      const W = Zi().find((we) => we.id.startsWith(`engine-${l(b)}-`));
      if (!W) return null;
      const fe = fo(W.packId, W.manifestId), Se = (fe == null ? void 0 : fe.frameWidth) ?? 0, H = (fe == null ? void 0 : fe.frameHeight) ?? 0;
      return [
        (W.worldX - (W.xHot ?? 0) + Se / 2) / t,
        (W.worldY - (W.yHot ?? 0) + H / 2) / t
      ];
    }
    function D() {
      var _a2;
      if (!S || !l(_)) return;
      const W = l(_).getBoundingClientRect();
      if (W.width <= 0 || W.height <= 0) return;
      const fe = window.devicePixelRatio || 1;
      if (l(T)) {
        const we = (_a2 = Y.simulator) == null ? void 0 : _a2.micropolisengine, Ie = (we == null ? void 0 : we.WORLD_W) ?? 120, ye = (we == null ? void 0 : we.WORLD_H) ?? 100;
        g = Math.min(W.width / Ie, W.height / ye);
      }
      const Se = Math.round(W.width * fe), H = Math.round(W.height * fe);
      (l(_).width !== Se || l(_).height !== H) && (l(_).width = Se, l(_).height = H), S.setScreenSize(W.width, W.height, fe, false), S.zoomTo(g * fe / (S.atlasTileWidth * 4)), vr(S, false);
    }
    function q() {
      const W = Y.simulator;
      if (!S || !W || !l(f) || !l(c) || !W.syncMapViews()) return;
      S.mapData = W.mapData, S.mopData = W.mopData;
      const fe = M();
      O(E, fe !== null);
      const Se = W.micropolisengine;
      C = fe ? {
        x: fe[0],
        y: fe[1]
      } : l(T) && Se ? {
        x: Se.WORLD_W / 2,
        y: Se.WORLD_H / 2
      } : {
        x: l(c).x + 0.5,
        y: l(c).y + 0.5
      }, S.panTo(C.x, C.y), S.render();
      const H = l(_).getBoundingClientRect(), we = g / t, Ie = C.x * t, ye = C.y * t;
      O(R, {
        zoom: we,
        tileWidth: 1,
        tileHeight: 1,
        worldPixelToScreen: ([Ye, qe]) => [
          (Ye - Ie) * we + H.width / 2,
          (qe - ye) * we + H.height / 2
        ]
      }, true);
    }
    let $ = Un.list.length;
    kt(() => {
      const W = Un.list;
      W.length > $ && W.slice($).some(Bw) ? Un.newest() : W.length > $ && Un.following && Un.hold($ - 1), $ = W.length;
    }), kt(() => {
      const W = Y.quake;
      if (!(!W.strength || !l(w))) return pl(l(w), W.strength, W.at);
    }), Er(() => {
      let W = 0, fe = 0, Se = false;
      const H = new ResizeObserver(() => {
        D(), q();
      });
      l(w) && H.observe(l(w));
      let we = false;
      async function Ie() {
        const Ye = Y.simulator, qe = Ye == null ? void 0 : Ye.micropolisengine;
        if (!l(_) || !Ye || !qe || !Ye.syncMapViews()) return;
        we = true;
        const Ke = bu(l(_), {
          prefer: [
            "canvas"
          ]
        });
        Ke && (await Ke.renderer.initialize(l(_), Ke.context, Ye.mapData, Ye.mopData, qe.WORLD_W, qe.WORLD_H, t, t, [
          Uu
        ]), !Se && (S = Ke.renderer, D()));
      }
      const ye = (Ye) => {
        !S && !we && Ie(), S && Ye - fe > 50 && (fe = Ye, q()), W = requestAnimationFrame(ye);
      };
      return W = requestAnimationFrame(ye), () => {
        Se = true, cancelAnimationFrame(W), H.disconnect();
      };
    });
    function re() {
      Y.panMapTo(C.x, C.y, true);
    }
    function de(W) {
      W.preventDefault(), O(T, false), g = Math.max(2, Math.min(64, g * (W.deltaY > 0 ? 0.9 : 1.1))), D(), q();
    }
    var j = Ob(), G = L(j);
    {
      var te = (W) => {
        var fe = Cb(), Se = ct(fe), H = L(Se), we = I(H, 2), Ie = L(we);
        P(we);
        var ye = I(we, 2), Ye = I(ye, 2), qe = L(Ye, true);
        P(Ye), P(Se);
        var Ke = I(Se, 2), mt = L(Ke, true);
        P(Ke), le((je, Ge) => {
          H.disabled = l(h) <= 0, se(Ie, `${l(h) + 1} of ${l(d) ?? ""}`), ye.disabled = l(h) >= l(d) - 1, se(qe, je), se(mt, Ge);
        }, [
          () => wl(l(c).month, l(c).year),
          () => Ji(l(c).index)
        ]), ce("click", H, () => Un.previous()), ce("click", ye, () => Un.next()), z(W, fe);
      }, oe = (W) => {
        var fe = Rb();
        z(W, fe);
      };
      Ae(G, (W) => {
        l(c) ? W(te) : W(oe, -1);
      });
    }
    var ue = I(G, 2);
    let Ce;
    var be = L(ue);
    pn(be, (W) => O(_, W), () => l(_));
    var Pe = I(be, 2);
    {
      var _e = (W) => {
        var fe = Ib();
        ot(fe, 21, () => l(x), (Se) => Se.id, (Se, H) => {
          Kd(Se, {
            get instance() {
              return l(H);
            },
            get viewport() {
              return l(R);
            }
          });
        }), P(fe), z(W, fe);
      };
      Ae(Pe, (W) => {
        l(R) && W(_e);
      });
    }
    var Oe = I(Pe, 2);
    {
      var J = (W) => {
        var fe = Lb(), Se = L(fe, true);
        P(fe), le((H) => se(Se, H), [
          () => l(E) ? `Following ${l(y)}` : `${l(y)[0].toUpperCase()}${l(y).slice(1)} is gone`
        ]), z(W, fe);
      };
      Ae(Oe, (W) => {
        l(y) && W(J);
      });
    }
    P(ue), pn(ue, (W) => O(w, W), () => l(w)), P(j), le(() => Ce = dt(ue, 1, "view svelte-1qhr7s7", null, Ce, {
      hidden: !l(f)
    })), ce("pointerdown", be, re), Gn("wheel", be, de), z(n, j), Tt();
  }
  Zt([
    "click",
    "pointerdown"
  ]);
  var Nb = ne("<option> </option>"), Db = ne('<select class="voice svelte-gb7ov"><option> </option><!></select>');
  function Ub(n, e) {
    xt(e, true);
    let t = _t(e, "sample", 3, ""), r = _t(e, "yours", 3, false);
    Er(Hr);
    function i(h) {
      r() ? im(h) : tm(h), speechSynthesis.cancel();
      const f = t() || (r() ? "This is how you will sound." : "This is how the Machine Room will sound.");
      speechSynthesis.speak(r() ? om(f) : uo(f));
    }
    var o = Ln(), c = ct(o);
    {
      var d = (h) => {
        var f = Db(), b = L(f), y = L(b);
        P(b), b.value = b.__value = "";
        var w = I(b);
        ot(w, 17, () => St.voices, (S) => S.voiceURI, (S, g) => {
          var T = Nb(), C = L(T);
          P(T);
          var E = {};
          le(() => {
            se(C, `${l(g).name ?? ""}${l(g).localService ? "" : " (online)"}`), E !== (E = l(g).name) && (T.value = (T.__value = l(g).name) ?? "");
          }), z(S, T);
        }), P(f);
        var _;
        ao(f), le((S) => {
          ge(f, "aria-label", r() ? "Your voice" : "Voice"), ge(f, "title", r() ? "The voice that says what you type, when the machine reads aloud" : "The voice the Machine Room speaks with, on every page"), se(y, `Default (${S ?? ""})`), _ !== (_ = r() ? St.you : St.name) && (f.value = (f.__value = r() ? St.you : St.name) ?? "", ns(f, r() ? St.you : St.name));
        }, [
          () => r() ? rm() : nm()
        ]), ce("change", f, (S) => i(S.currentTarget.value)), z(h, f);
      };
      Ae(c, (h) => {
        St.voices.length && h(d);
      });
    }
    z(n, o), Tt();
  }
  Zt([
    "change"
  ]);
  var Bb = ne('<label class="svelte-1vahjyp"> <input type="range" class="svelte-1vahjyp"/> <output class="svelte-1vahjyp"> </output></label>'), $b = ne('<span class="tone svelte-1vahjyp" role="group" aria-label="Volume, speed and pitch"></span>');
  function Wb(n, e) {
    xt(e, false), Er(Hr);
    const t = Object.keys(Br);
    function r() {
      const o = speechSynthesis.speaking || speechSynthesis.pending;
      o && speechSynthesis.cancel();
      const c = () => speechSynthesis.speak(uo("This is how the Machine Room will sound."));
      o ? setTimeout(c, 30) : c();
    }
    lu();
    var i = $b();
    ot(i, 5, () => t, (o) => o, (o, c) => {
      const d = $h(() => Br[l(c)]);
      var h = Bb(), f = L(h), b = I(f);
      tn(b);
      var y = I(b, 2), w = L(y, true);
      P(y), P(h), le((_) => {
        ge(h, "title", `${l(d).label ?? ""} of every voice, ${l(d).min ?? ""} to ${l(d).max ?? ""}; ${l(d).normal ?? ""} is normal. Double-click to set it back.`), se(f, `${l(d).label ?? ""} `), ge(b, "min", l(d).min), ge(b, "max", l(d).max), ge(b, "step", l(d).step), Wr(b, St[l(c)]), se(w, _);
      }, [
        () => St[l(c)].toFixed(2)
      ]), ce("input", b, (_) => gc(l(c), Number(_.currentTarget.value))), ce("change", b, r), ce("dblclick", b, () => {
        gc(l(c), l(d).normal), r();
      }), z(o, h);
    }), P(i), z(n, i), Tt();
  }
  Zt([
    "input",
    "change",
    "dblclick"
  ]);
  var zb = ne('<span class="status svelte-2nsgm5"> </span>'), Hb = ne(`<div class="sound-settings" data-part="sound-settings" data-panel-body="sound" role="group" aria-label="Sound and speech"><section class="group"><h3 class="group-title">Effects</h3> <div class="indent stack svelte-2nsgm5"><label class="check svelte-2nsgm5"><input type="checkbox"/> Play sound effects</label> <label title="Polite Canadian sorrow: off, a refusal is a quiet boop instead"><input type="checkbox"/> Say "Sorry" when a tool can't</label> <label><span>Volume:</span> <input type="range" min="0" max="1" step="0.05" class="svelte-2nsgm5"/></label></div></section> <section class="group"><h3 class="group-title">Speech</h3> <div class="indent stack svelte-2nsgm5"><label class="check svelte-2nsgm5"><input type="checkbox"/> Speak names of tools and pie items</label> <label><span>Disabled items:</span> <input type="range" min="0" max="1" step="0.05" title="How loud the names of items you cannot choose are" class="svelte-2nsgm5"/></label> <fieldset class="source svelte-2nsgm5"><legend class="svelte-2nsgm5">Spoken with:</legend> <label class="check indent svelte-2nsgm5"><input type="radio" name="speech-source" value="custom"/> Recordings, else the synthesizer</label> <label class="check indent svelte-2nsgm5"><input type="radio" name="speech-source" value="synth"/> The synthesizer only</label></fieldset> <div class="try indent svelte-2nsgm5"><button type="button">Try it</button> <!></div></div></section> <section class="group"><h3 class="group-title">Voice</h3> <div class="indent stack voice svelte-2nsgm5"><!> <!></div></section></div>`);
  function Vb(n, e) {
    xt(e, false), lu();
    var t = Hb(), r = L(t), i = I(L(r), 2), o = L(i), c = L(o);
    tn(c), Mn(), P(o);
    var d = I(o, 2);
    let h;
    var f = L(d);
    tn(f), Mn(), P(d);
    var b = I(d, 2);
    let y;
    var w = I(L(b), 2);
    tn(w), P(b), P(i), P(r);
    var _ = I(r, 2), S = I(L(_), 2), g = L(S), T = L(g);
    tn(T), Mn(), P(g);
    var C = I(g, 2);
    let E;
    var R = I(L(C), 2);
    tn(R), P(C);
    var x = I(C, 2), M = I(L(x), 2), D = L(M);
    tn(D), Mn(), P(M);
    var q = I(M, 2), $ = L(q);
    tn($), Mn(), P(q), P(x);
    var re = I(x, 2), de = L(re), j = I(de, 2);
    {
      var G = (be) => {
        var Pe = zb(), _e = L(Pe, true);
        P(Pe), le(() => se(_e, Qn.last)), z(be, Pe);
      };
      Ae(j, (be) => {
        Qn.last && be(G);
      });
    }
    P(re), P(S), P(_);
    var te = I(_, 2), oe = I(L(te), 2), ue = L(oe);
    Ub(ue, {
      sample: "Residential"
    });
    var Ce = I(ue, 2);
    Wb(Ce, {}), P(oe), P(te), P(t), le(() => {
      In(c, Rt.effects), h = dt(d, 1, "check svelte-2nsgm5", null, h, {
        off: !Rt.effects
      }), In(f, Rt.sorry), f.disabled = !Rt.effects, y = dt(b, 1, "slider svelte-2nsgm5", null, y, {
        off: !Rt.effects
      }), Wr(w, Rt.volume), w.disabled = !Rt.effects, In(T, Rt.speech), E = dt(C, 1, "slider svelte-2nsgm5", null, E, {
        off: !Rt.speech
      }), Wr(R, Rt.disabledVolume), R.disabled = !Rt.speech, x.disabled = !Rt.speech, In(D, Rt.speechSource === "custom"), In($, Rt.speechSource === "synth"), de.disabled = !Rt.speech;
    }), ce("change", c, (be) => Rr({
      effects: be.currentTarget.checked
    })), ce("change", f, (be) => Rr({
      sorry: be.currentTarget.checked
    })), ce("input", w, (be) => Rr({
      volume: Number(be.currentTarget.value)
    })), ce("change", T, (be) => Rr({
      speech: be.currentTarget.checked
    })), ce("input", R, (be) => Rr({
      disabledVolume: Number(be.currentTarget.value)
    })), ce("change", D, () => Rr({
      speechSource: "custom"
    })), ce("change", $, () => Rr({
      speechSource: "synth"
    })), ce("click", de, function(...be) {
      wm == null ? void 0 : wm.apply(this, be);
    }), z(n, t), Tt();
  }
  Zt([
    "change",
    "input",
    "click"
  ]);
  const va = {
    map: {
      id: "map",
      title: "Map",
      body: Ab
    },
    city: {
      id: "city",
      title: "City",
      body: Nw
    },
    speed: {
      id: "speed",
      title: "Speed",
      body: Kw
    },
    demand: {
      id: "demand",
      title: "Demand",
      body: Hu
    },
    budget: {
      id: "budget",
      title: "Budget",
      body: Ny
    },
    evaluation: {
      id: "evaluation",
      title: "Evaluation",
      body: sb
    },
    graph: {
      id: "graph",
      title: "Graphs",
      body: pb
    },
    notice: {
      id: "notice",
      title: "Notice",
      body: Fb
    },
    messages: {
      id: "messages",
      title: "Messages",
      body: _b
    },
    options: {
      id: "options",
      title: "Options",
      body: jw
    },
    disasters: {
      id: "disasters",
      title: "Disasters",
      body: zw
    },
    sound: {
      id: "sound",
      title: "Sound",
      body: Vb
    }
  };
  var Yb = ne('<div class="release svelte-f6d2vr" role="status">Release<br/>to<br/> </div>'), qb = ne('<button type="button" class="chip svelte-f6d2vr"> </button>'), jb = ne(`<section data-shake=""><header role="button" tabindex="0" aria-haspopup="menu" title="Press for the panel's pie: up, down, top, bottom, fit, close" class="svelte-f6d2vr"><h2 class="svelte-f6d2vr"> </h2> <button type="button" class="close svelte-f6d2vr" title="Close">\xD7</button></header> <div><!></div> <div class="edge svelte-f6d2vr" role="separator" aria-orientation="horizontal" title="Drag to resize; double-click for its own height"></div></section>`), Gb = ne('<aside><!> <div role="separator" aria-orientation="vertical" aria-label="Resize panels"></div> <nav class="strip svelte-f6d2vr" aria-label="Panels" data-shake=""></nav> <div class="panels svelte-f6d2vr"></div></aside>'), Xb = ne('<div role="separator" aria-orientation="vertical" aria-label="Pull out the panels" title="Pull out the panels"></div> <!> <button type="button" class="toggle svelte-f6d2vr" data-shake=""> </button> <!>', 1);
  function Kb(n, e) {
    xt(e, true);
    let t = X(null);
    kt(() => {
      My() && lr(() => ts("budget"));
    });
    let r = X(null);
    kt(() => {
      const j = so.panel;
      so.at, j && au().then(() => {
        var _a2, _b2;
        (_b2 = (_a2 = l(t)) == null ? void 0 : _a2.querySelector(`[data-stack-panel="${j}"]`)) == null ? void 0 : _b2.scrollIntoView({
          block: "nearest",
          behavior: "smooth"
        }), O(r, j, true), setTimeout(() => O(r, null), 1200);
      });
    });
    let i = X(null);
    function o(j) {
      var _a2;
      const G = Za(j, -1) < 0, te = Za(j, 1) < 0, oe = pt.entries.findIndex((Ce) => Ce.panel === j), ue = (Ce, be, Pe = false, _e) => ({
        label: Ce,
        action: be,
        ..._e ? {
          about: _e
        } : {},
        ...Pe ? {
          disabled: true
        } : {}
      });
      return Vi({
        count: 6,
        first: 0,
        clockwise: true,
        label: va[j].title
      }, [
        ue("Up", "up", G, "Up past the panel above"),
        ue("Close", "close", false, "Close this panel"),
        ue("Fit", "fit", ((_a2 = pt.entries[oe]) == null ? void 0 : _a2.height) === void 0, "Back to its own height"),
        ue("Down", "down", te, "Down past the panel below"),
        ue("Bottom", "bottom", te, "To the bottom of the stack"),
        ue("Top", "top", G, "To the top of the stack")
      ]);
    }
    kt(() => {
      if (l(i)) return vl();
    });
    function c(j, G) {
      j.button !== 0 && j.button !== 2 || j.target.closest("button") || (j.preventDefault(), j.currentTarget.setPointerCapture(j.pointerId), O(i, {
        id: G,
        pie: o(G),
        at: {
          x: j.clientX,
          y: j.clientY
        },
        pressed: true
      }, true));
    }
    function d(j, G) {
      if (j.key !== "Enter" && j.key !== " " || j.target !== j.currentTarget) return;
      j.preventDefault();
      const te = j.currentTarget.getBoundingClientRect();
      O(i, {
        id: G,
        pie: o(G),
        at: {
          x: te.left + te.width / 2,
          y: te.top + te.height / 2
        },
        pressed: false
      }, true);
    }
    function h(j, G) {
      var _a2;
      const te = (_a2 = l(i)) == null ? void 0 : _a2.id;
      if (O(i, null), !(!te || typeof (G == null ? void 0 : G.action) != "string")) switch (dl(), G.action) {
        case "up":
          jc(te, -1);
          break;
        case "down":
          jc(te, 1);
          break;
        case "top":
          Gc(te, "top");
          break;
        case "bottom":
          Gc(te, "bottom");
          break;
        case "fit":
          Xi(te, null);
          break;
        case "close":
          oo(te, false);
          break;
      }
    }
    function f() {
      O(i, null), fl();
    }
    function b(j, G) {
      var _a2;
      const te = j.currentTarget, oe = (_a2 = te.parentElement) == null ? void 0 : _a2.querySelector(".body");
      if (!oe) return;
      j.preventDefault(), te.setPointerCapture(j.pointerId);
      const ue = j.clientY, Ce = oe.getBoundingClientRect().height, be = (_e) => Xi(G, Ce + (_e.clientY - ue)), Pe = () => {
        te.removeEventListener("pointermove", be), te.removeEventListener("pointerup", Pe);
      };
      te.addEventListener("pointermove", be), te.addEventListener("pointerup", Pe);
    }
    const y = 60, w = 6;
    let _ = X(null), S = X(false);
    function g(j) {
      O(S, true);
      const G = j.currentTarget;
      G.setPointerCapture(j.pointerId);
      const te = j.clientX, oe = pt.width, ue = oe <= si;
      O(_, ue ? "close" : null, true);
      const Ce = (Pe) => {
        const _e = oe + (te - Pe.clientX);
        O(_, ue ? _e > si + w ? null : "close" : _e < si - y ? "close" : null, true), Is(_e);
      }, be = () => {
        G.removeEventListener("pointermove", Ce), G.removeEventListener("pointerup", be), G.removeEventListener("pointercancel", be), l(_) === "close" && (Is(oe), ma(false)), O(_, null), O(S, false);
      };
      G.addEventListener("pointermove", Ce), G.addEventListener("pointerup", be), G.addEventListener("pointercancel", be);
    }
    function T(j) {
      const G = j.target;
      j.button !== 0 || G !== j.currentTarget && !G.classList.contains("panels") || (j.preventDefault(), g(j));
    }
    function C(j) {
      if (pt.shown) return;
      O(S, true);
      const G = j.currentTarget;
      G.setPointerCapture(j.pointerId);
      const te = j.clientX;
      Is(si), ma(true), O(_, "open");
      const oe = (Ce) => {
        Is(Math.max(si, te - Ce.clientX));
      }, ue = () => {
        G.removeEventListener("pointermove", oe), G.removeEventListener("pointerup", ue), G.removeEventListener("pointercancel", ue), O(_, null), O(S, false);
      };
      G.addEventListener("pointermove", oe), G.addEventListener("pointerup", ue), G.addEventListener("pointercancel", ue);
    }
    var E = Xb(), R = ct(E);
    let x;
    var M = I(R, 2);
    {
      var D = (j) => {
        var G = Gb();
        let te, oe;
        var ue = L(G);
        {
          var Ce = (J) => {
            var W = Yb(), fe = I(L(W), 4, true);
            P(W), le(() => se(fe, l(_) === "open" ? "Open" : "Close")), z(J, W);
          };
          Ae(ue, (J) => {
            l(_) && J(Ce);
          });
        }
        var be = I(ue, 2);
        let Pe;
        var _e = I(be, 2);
        ot(_e, 21, () => pt.entries, (J) => J.panel, (J, W) => {
          var fe = qb(), Se = L(fe, true);
          P(fe), le(() => {
            ge(fe, "aria-pressed", l(W).open), se(Se, va[l(W).panel].title);
          }), ce("click", fe, () => mw(l(W).panel)), z(J, fe);
        }), P(_e);
        var Oe = I(_e, 2);
        ot(Oe, 23, () => pt.entries, (J) => J.panel, (J, W) => {
          var fe = Ln(), Se = ct(fe);
          {
            var H = (we) => {
              const Ie = ie(() => va[l(W).panel]);
              var ye = jb();
              let Ye;
              var qe = L(ye), Ke = L(qe), mt = L(Ke, true);
              P(Ke);
              var je = I(Ke, 2);
              P(qe);
              var Ge = I(qe, 2);
              let rt, Vt;
              var Z = L(Ge);
              zh(Z, () => l(Ie).body, (K, tt) => {
                tt(K, {});
              }), P(Ge);
              var he = I(Ge, 2);
              P(ye), le(() => {
                Ye = dt(ye, 1, "panel svelte-f6d2vr", null, Ye, {
                  flash: l(r) === l(W).panel
                }), ge(ye, "data-stack-panel", l(W).panel), ge(ye, "aria-label", l(Ie).title), ge(qe, "aria-label", `${l(Ie).title ?? ""}: panel menu`), se(mt, l(Ie).title), ge(je, "aria-label", `Close ${l(Ie).title ?? ""}`), rt = dt(Ge, 1, "body svelte-f6d2vr", null, rt, {
                  sized: l(W).height !== void 0
                }), Vt = Lt(Ge, "", Vt, {
                  height: l(W).height !== void 0 ? `${l(W).height}px` : null
                }), ge(he, "aria-label", `Resize ${l(Ie).title ?? ""}`);
              }), ce("pointerdown", qe, (K) => c(K, l(W).panel)), ce("keydown", qe, (K) => d(K, l(W).panel)), ce("contextmenu", qe, (K) => K.preventDefault()), ce("click", je, () => oo(l(W).panel, false)), ce("pointerdown", he, (K) => b(K, l(W).panel)), ce("dblclick", he, () => Xi(l(W).panel, null)), z(we, ye);
            };
            Ae(Se, (we) => {
              l(W).open && we(H);
            });
          }
          z(J, fe);
        }), P(Oe), P(G), pn(G, (J) => O(t, J), () => l(t)), le(() => {
          te = dt(G, 1, "stack svelte-f6d2vr", null, te, {
            closing: l(_) === "close",
            opening: l(_) === "open"
          }), ge(G, "aria-label", `${pt.name ?? ""} panels`), oe = Lt(G, "", oe, {
            width: `${pt.width ?? ""}px`
          }), Pe = dt(be, 1, "resize svelte-f6d2vr", null, Pe, {
            active: l(S)
          });
        }), ce("pointerdown", G, T), ce("pointerdown", be, g), z(j, G);
      };
      Ae(M, (j) => {
        pt.shown && j(D);
      });
    }
    var q = I(M, 2), $ = L(q, true);
    P(q);
    var re = I(q, 2);
    {
      var de = (j) => {
        {
          let G = ie(() => yl && l(i).pressed);
          gl(j, {
            get pie() {
              return l(i).pie;
            },
            get at() {
              return l(i).at;
            },
            get pressed() {
              return l(i).pressed;
            },
            get lock() {
              return l(G);
            },
            onchoose: h,
            oncancel: f,
            onhighlight: (te, oe) => ul(oe)
          });
        }
      };
      Ae(re, (j) => {
        l(i) && j(de);
      });
    }
    le(() => {
      x = dt(R, 1, "grip svelte-f6d2vr", null, x, {
        active: l(S),
        open: pt.shown
      }), ge(q, "aria-expanded", pt.shown), ge(q, "title", pt.shown ? "Hide the panels" : "Show the panels"), ge(q, "aria-label", pt.shown ? "Hide the panels" : "Show the panels"), se($, pt.shown ? "\xBB" : "\xAB");
    }), ce("pointerdown", R, C), ce("click", q, () => ma(!pt.shown)), z(n, E), Tt();
  }
  Zt([
    "pointerdown",
    "click",
    "keydown",
    "contextmenu",
    "dblclick"
  ]);
  var Jb = ne('<div class="release svelte-1dqac8y" role="status">Release<br/>to<br/> </div>'), Zb = ne('<div class="tool-group-label svelte-1dqac8y"> </div>'), Qb = ne('<button type="button"><span class="tool-key svelte-1dqac8y"> </span> <span class="tool-name svelte-1dqac8y"> </span> <span class="tool-price svelte-1dqac8y"> </span></button>'), e1 = ne("<!> <!>", 1), t1 = ne('<nav aria-label="City tools" data-shake=""><!> <div role="separator" aria-orientation="vertical" aria-label="Resize the tools" title="Drag to resize; double-click for its own width"></div> <h2 class="title svelte-1dqac8y"><button type="button" class="pie-button svelte-1dqac8y" title="The tool pie: every tool, round the pointer. Hold the right button anywhere on the map to pop it up there." aria-label="Open the tool pie">\u{1F967}</button> Tools</h2> <div class="tools svelte-1dqac8y"></div> <a class="support svelte-1dqac8y" href="https://www.patreon.com/DonHopkins" target="_blank" rel="noopener noreferrer" title="Don Hopkins on Patreon: Micropolis is free software"><span aria-hidden="true">\u{1F64F}</span> Please Support<br/>Free Software <span class="heart svelte-1dqac8y" aria-hidden="true">\u2665</span></a> <div class="info svelte-1dqac8y"><a href="/about.html" target="_blank" rel="noopener" class="svelte-1dqac8y">About</a> <a href="/license.html" target="_blank" rel="noopener" class="svelte-1dqac8y">License</a></div></nav>'), n1 = ne('<div role="separator" aria-orientation="vertical" aria-label="Pull out the tools" title="Pull out the tools"></div> <button type="button" class="toggle svelte-1dqac8y" data-shake=""> </button> <!>', 1);
  function r1(n, e) {
    xt(e, true);
    function t(E) {
      Mt.setActiveTool(E);
    }
    const r = 4, i = 6;
    let o = X(null), c = X(false), d = X(null);
    function h(E) {
      var _a2;
      O(c, true);
      const R = E.currentTarget;
      R.setPointerCapture(E.pointerId);
      const x = E.clientX, M = Gt.width, D = ((_a2 = l(d)) == null ? void 0 : _a2.getBoundingClientRect().width) ?? yr, q = D <= yr + 1;
      O(o, q ? "close" : null, true);
      const $ = (de) => {
        const j = D + (de.clientX - x);
        O(o, q ? j > yr + i ? null : "close" : j < yr - r ? "close" : null, true), ii(j);
      }, re = () => {
        R.removeEventListener("pointermove", $), R.removeEventListener("pointerup", re), R.removeEventListener("pointercancel", re), l(o) === "close" && (ii(M), Ds()), O(o, null), O(c, false);
      };
      R.addEventListener("pointermove", $), R.addEventListener("pointerup", re), R.addEventListener("pointercancel", re);
    }
    function f(E) {
      const R = E.target;
      E.button !== 0 || R !== E.currentTarget && !R.classList.contains("tools") || (E.preventDefault(), h(E));
    }
    function b(E) {
      if (Gt.shown) return;
      O(c, true);
      const R = E.currentTarget;
      R.setPointerCapture(E.pointerId);
      const x = E.clientX;
      ii(yr), Ds(), O(o, "open");
      const M = (q) => {
        ii(Math.max(yr, q.clientX - x));
      }, D = () => {
        R.removeEventListener("pointermove", M), R.removeEventListener("pointerup", D), R.removeEventListener("pointercancel", D), O(o, null), O(c, false);
      };
      R.addEventListener("pointermove", M), R.addEventListener("pointerup", D), R.addEventListener("pointercancel", D);
    }
    var y = n1(), w = ct(y);
    let _;
    var S = I(w, 2), g = L(S, true);
    P(S);
    var T = I(S, 2);
    {
      var C = (E) => {
        var R = t1();
        let x, M;
        var D = L(R);
        {
          var q = (oe) => {
            var ue = Jb(), Ce = I(L(ue), 4, true);
            P(ue), le(() => se(Ce, l(o) === "open" ? "Open" : "Close")), z(oe, ue);
          };
          Ae(D, (oe) => {
            l(o) && oe(q);
          });
        }
        var $ = I(D, 2);
        let re;
        var de = I($, 2), j = L(de);
        Mn(), P(de);
        var G = I(de, 2);
        ot(G, 21, () => sl, (oe) => oe.id, (oe, ue) => {
          var Ce = e1(), be = ct(Ce);
          {
            var Pe = (Oe) => {
              var J = Zb(), W = L(J, true);
              P(J), le(() => se(W, l(ue).label)), z(Oe, J);
            };
            Ae(be, (Oe) => {
              l(ue).label && Oe(Pe);
            });
          }
          var _e = I(be, 2);
          ot(_e, 17, () => l(ue).tools, (Oe) => Oe.id, (Oe, J) => {
            var W = Qb();
            let fe;
            var Se = L(W), H = L(Se, true);
            P(Se);
            var we = I(Se, 2), Ie = L(we, true);
            P(we);
            var ye = I(we, 2), Ye = L(ye, true);
            P(ye), P(W), le((qe, Ke) => {
              fe = dt(W, 1, "tool-item svelte-1dqac8y", null, fe, {
                active: Mt.activeToolId === l(J).id
              }), W.disabled = l(J).disabled, ge(W, "title", qe), se(H, l(J).shortcut ? `${l(J).shortcut}:` : ""), se(Ie, l(J).label), se(Ye, Ke);
            }, [
              () => l(J).disabled ? `${l(J).label}: not yet` : `${l(J).shortcut}: ${Tu(l(J))}`,
              () => al(l(J))
            ]), ce("click", W, () => t(l(J).id)), z(Oe, W);
          }), z(oe, Ce);
        }), P(G);
        var te = I(G, 2);
        Mn(2), P(R), pn(R, (oe) => O(d, oe), () => l(d)), le(() => {
          x = dt(R, 1, "toolbar svelte-1dqac8y", null, x, {
            closing: l(o) === "close",
            opening: l(o) === "open",
            sized: Gt.width !== null
          }), M = Lt(R, "", M, {
            width: Gt.width !== null ? `${Gt.width}px` : null
          }), re = dt($, 1, "resize svelte-1dqac8y", null, re, {
            active: l(c)
          });
        }), ce("pointerdown", R, f), ce("pointerdown", $, h), ce("dblclick", $, () => ii(null)), ce("pointerdown", j, (oe) => {
          oe.preventDefault(), oe.currentTarget.setPointerCapture(oe.pointerId), Pc(oe.clientX, oe.clientY);
        }), ce("contextmenu", j, (oe) => oe.preventDefault()), ce("keydown", j, (oe) => {
          if (oe.key !== "Enter" && oe.key !== " ") return;
          oe.preventDefault();
          const ue = oe.currentTarget.getBoundingClientRect();
          Pc(ue.left + ue.width / 2, ue.top + ue.height / 2);
        }), ce("click", te, function(...oe) {
          Tm == null ? void 0 : Tm.apply(this, oe);
        }), z(E, R);
      };
      Ae(T, (E) => {
        Gt.shown && E(C);
      });
    }
    le(() => {
      _ = dt(w, 1, "grip svelte-1dqac8y", null, _, {
        active: l(c),
        open: Gt.shown
      }), ge(S, "aria-expanded", Gt.shown), ge(S, "title", Gt.shown ? "Hide the tools (the tool pie has them all)" : "Show the tools"), ge(S, "aria-label", Gt.shown ? "Hide the tools" : "Show the tools"), se(g, Gt.shown ? "\xAB" : "\xBB");
    }), ce("pointerdown", w, b), ce("click", S, function(...E) {
      Ds == null ? void 0 : Ds.apply(this, E);
    }), z(n, y), Tt();
  }
  Zt([
    "pointerdown",
    "click",
    "dblclick",
    "contextmenu",
    "keydown"
  ]);
  var i1 = ne('<span class="coords svelte-zc36ri"> </span>'), s1 = ne('<div data-shake="" aria-live="polite" role="status"><button type="button" class="open svelte-zc36ri" title="Show in the side panel"><span class="message-text svelte-zc36ri"> </span> <!></button></div>');
  function o1(n, e) {
    xt(e, true);
    function t() {
      const _ = Y.messageIndex;
      _ < 0 || (Xd({
        index: _,
        important: Y.messageImportant
      }) && Un.show(_) ? ts("notice") : ts("messages"));
    }
    const r = "Welcome to Micropolis.", i = ie(() => Y.messageIndex >= 0 ? Ji(Y.messageIndex) : r), o = ie(() => Y.messageIndex >= 0 && Y.messageX >= 0);
    var c = s1();
    let d;
    var h = L(c), f = L(h), b = L(f, true);
    P(f);
    var y = I(f, 2);
    {
      var w = (_) => {
        var S = i1(), g = L(S);
        P(S), le(() => se(g, `(${Y.messageX ?? ""}, ${Y.messageY ?? ""})`)), z(_, S);
      };
      Ae(y, (_) => {
        l(o) && _(w);
      });
    }
    P(h), P(c), le(() => {
      d = dt(c, 1, "message-bar svelte-zc36ri", null, d, {
        important: Y.messageImportant
      }), h.disabled = Y.messageIndex < 0, se(b, l(i));
    }), ce("click", h, t), z(n, c), Tt();
  }
  Zt([
    "click"
  ]);
  const Zc = [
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
  ], a1 = [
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
  ], Qc = (n) => Zc[n - 1] ?? Zc[0], Di = (n) => a1[n - 1] ?? String(n);
  var l1 = ne('<div class="zone-panel svelte-149p5rt" data-shake="" role="dialog"><div class="zone-header svelte-149p5rt"><span class="zone-title svelte-149p5rt"> </span> <span class="zone-tile svelte-149p5rt"> </span> <button type="button" class="zone-close svelte-149p5rt">Close</button></div> <dl class="zone-stats svelte-149p5rt"><div class="stat svelte-149p5rt"><dt class="svelte-149p5rt">Density</dt> <dd class="svelte-149p5rt"> </dd></div> <div class="stat svelte-149p5rt"><dt class="svelte-149p5rt">Land value</dt> <dd class="svelte-149p5rt"> </dd></div> <div class="stat svelte-149p5rt"><dt class="svelte-149p5rt">Crime</dt> <dd class="svelte-149p5rt"> </dd></div> <div class="stat svelte-149p5rt"><dt class="svelte-149p5rt">Pollution</dt> <dd class="svelte-149p5rt"> </dd></div> <div class="stat svelte-149p5rt"><dt class="svelte-149p5rt">Growth</dt> <dd class="svelte-149p5rt"> </dd></div></dl></div>');
  function c1(n, e) {
    xt(e, true);
    const t = ie(() => Y.zoneStatus);
    function r() {
      Y.clearZoneStatus();
    }
    var i = Ln(), o = ct(i);
    {
      var c = (d) => {
        var h = l1(), f = L(h), b = L(f), y = L(b, true);
        P(b);
        var w = I(b, 2), _ = L(w);
        P(w);
        var S = I(w, 2);
        P(f);
        var g = I(f, 2), T = L(g), C = I(L(T), 2), E = L(C, true);
        P(C), P(T);
        var R = I(T, 2), x = I(L(R), 2), M = L(x, true);
        P(x), P(R);
        var D = I(R, 2), q = I(L(D), 2), $ = L(q, true);
        P(q), P(D);
        var re = I(D, 2), de = I(L(re), 2), j = L(de, true);
        P(de), P(re);
        var G = I(re, 2), te = I(L(G), 2), oe = L(te, true);
        P(te), P(G), P(g), P(h), le((ue, Ce, be, Pe, _e, Oe, J) => {
          ge(h, "aria-label", `Zone query: ${ue ?? ""}`), se(y, Ce), se(_, `Tile ${l(t).x ?? ""}, ${l(t).y ?? ""}`), se(E, be), se(M, Pe), se($, _e), se(j, Oe), se(oe, J);
        }, [
          () => Qc(l(t).tileCategory),
          () => Qc(l(t).tileCategory),
          () => Di(l(t).populationDensity),
          () => Di(l(t).landValue),
          () => Di(l(t).crimeRate),
          () => Di(l(t).pollution),
          () => Di(l(t).growthRate)
        ]), ce("click", S, r), z(d, h);
      };
      Ae(o, (d) => {
        l(t).visible && Mt.activeToolId === "query" && d(c);
      });
    }
    z(n, i), Tt();
  }
  Zt([
    "click"
  ]);
  class u1 {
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
      const [h, f] = this.worldToLayer(e, t), b = Math.max(1, d / this.scale), y = b * b, w = Math.max(0, Math.floor(h - b)), _ = Math.min(this.width - 1, Math.ceil(h + b)), S = Math.max(0, Math.floor(f - b)), g = Math.min(this.height - 1, Math.ceil(f + b));
      for (let T = S; T <= g; T++) for (let C = w; C <= _; C++) {
        const E = C - h, R = T - f;
        if (E * E + R * R > y) continue;
        const x = 1 - Math.sqrt(E * E + R * R) / b, M = (T * this.width + C) * 4, D = c * x;
        this.data[M] = Math.min(255, this.data[M] + r * D), this.data[M + 1] = Math.min(255, this.data[M + 1] + i * D), this.data[M + 2] = Math.min(255, this.data[M + 2] + o * D), this.data[M + 3] = Math.min(255, this.data[M + 3] + D * 255);
      }
    }
    depositHex(e, t, r, i, o) {
      const c = d1(r);
      this.deposit(e, t, c[0], c[1], c[2], i, o);
    }
    fillFromTileGrid(e, t, r, i, o = 16, c = 16) {
      const d = f1(e, t * r);
      for (let h = 0; h < this.height; h++) for (let f = 0; f < this.width; f++) {
        const b = (f + 0.5) * this.scale / o, y = (h + 0.5) * this.scale / c, w = Math.min(t - 1, Math.max(0, Math.floor(b))), _ = Math.min(r - 1, Math.max(0, Math.floor(y))), S = e[_ * t + w] ?? 0, g = d > 0 ? S / d : 0, [T, C, E, R] = i(g), x = (h * this.width + f) * 4;
        this.data[x] = T, this.data[x + 1] = C, this.data[x + 2] = E, this.data[x + 3] = R;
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
          const y = f + b, w = (t[y - 4] + t[y + 4] + t[y - i * 4] + t[y + i * 4] + t[y]) / 5;
          r[y] = Math.min(255, w * c + t[y] * (1 - c) * e);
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
  function d1(n) {
    const e = n.replace("#", ""), t = parseInt(e.length === 3 ? e.split("").map((r) => r + r).join("") : e, 16);
    return [
      t >> 16 & 255,
      t >> 8 & 255,
      t & 255
    ];
  }
  function f1(n, e) {
    let t = 0;
    for (let r = 0; r < e; r++) {
      const i = n[r] ?? 0;
      i > t && (t = i);
    }
    return t;
  }
  const _i = /* @__PURE__ */ new Map();
  function h1(n, e, t, r) {
    let i = _i.get(n);
    return i || (i = {
      layer: new u1(n, {
        worldWidth: e,
        worldHeight: t,
        scale: 2,
        flow: (r == null ? void 0 : r.flow) ?? 0.4,
        fade: (r == null ? void 0 : r.fade) ?? 0.988
      }),
      blend: (r == null ? void 0 : r.blend) ?? "source-over",
      animate: r == null ? void 0 : r.animate
    }, _i.set(n, i)), i.layer;
  }
  function p1(n) {
    var _a2;
    return (_a2 = _i.get(n)) == null ? void 0 : _a2.layer;
  }
  function m1(n, e, t, r = "source-over") {
    const i = e.getCanvas(), o = t.screenToWorldPixel([
      0,
      0
    ]), c = t.screenToWorldPixel([
      t.screenWidth,
      t.screenHeight
    ]), d = Math.max(0, Math.min(o[0], c[0])), h = Math.max(0, Math.min(o[1], c[1])), f = Math.min(e.worldWidth, Math.max(o[0], c[0])), b = Math.min(e.worldHeight, Math.max(o[1], c[1])), y = Math.floor(d / e.scale), w = Math.floor(h / e.scale), _ = Math.max(1, Math.ceil((f - d) / e.scale)), S = Math.max(1, Math.ceil((b - h) / e.scale)), [g, T] = t.worldPixelToScreen([
      d,
      h
    ]), [C, E] = t.worldPixelToScreen([
      f,
      b
    ]), R = C - g, x = E - T;
    n.save(), n.globalCompositeOperation = r, n.drawImage(i, y, w, _, S, g, T, R, x), n.restore();
  }
  function g1() {
    for (const n of _i.values()) n.animate && n.layer.step();
  }
  function v1() {
    return [
      ..._i.keys()
    ];
  }
  function y1(n) {
    var _a2;
    return ((_a2 = _i.get(n)) == null ? void 0 : _a2.blend) ?? "source-over";
  }
  var w1 = ne('<canvas class="atmospheric-layer-canvas svelte-kh3ffg" aria-hidden="true"></canvas>');
  function b1(n, e) {
    xt(e, true);
    let t = X(null);
    function r() {
      if (!l(t)) return;
      const c = l(t).getContext("2d");
      if (c) {
        c.clearRect(0, 0, l(t).width, l(t).height);
        for (const d of v1()) {
          const h = p1(d);
          h && m1(c, h, e.viewport, y1(d));
        }
      }
    }
    kt(() => {
      e.viewport.panX, e.viewport.panY, e.viewport.zoom, e.viewport.screenWidth, e.viewport.screenHeight, r();
    }), kt(() => {
      l(t) && (l(t).width = e.viewport.screenWidth, l(t).height = e.viewport.screenHeight, r());
    });
    var i = {
      refresh: r
    }, o = w1();
    return pn(o, (c) => O(t, c), () => l(t)), z(n, o), Tt(i);
  }
  function _1(n, e) {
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
      const d = Gg(e, c.type);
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
  const eu = {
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
  }, S1 = 6, k1 = 2;
  function Jd(n, e, t, r) {
    const i = [];
    let o = e;
    const c = n.toUpperCase();
    for (const d of c) {
      const h = eu[d] ?? eu[" "];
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
      o += (S1 + k1) * r;
    }
    return i;
  }
  function Zd(n, e) {
    const t = [];
    for (let r = 0; r < n.length - 1; r++) {
      const i = n[r], o = n[r + 1], c = o.x - i.x, d = o.y - i.y, h = Math.hypot(c, d);
      if (h < 0.5) continue;
      const f = Math.atan2(d, c), b = Math.max(1, Math.ceil(h / e));
      for (let y = 0; y < b; y++) {
        const w = y / b;
        t.push({
          x: i.x + c * w,
          y: i.y + d * w,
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
  const x1 = [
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
  ], T1 = "skywriting-smoke", Ls = 14, E1 = 0.55, A1 = 8, P1 = 2;
  let sr = X(false), or = X(960), ar = X(320), ci = X(0), Nl = X("#ff6688"), Sr = X(false), Pn = X(null);
  const tu = /* @__PURE__ */ new Set();
  function Qd() {
    const n = Y.wasmModule, e = 16;
    return {
      w: ((n == null ? void 0 : n.WORLD_W) ?? 120) * e,
      h: ((n == null ? void 0 : n.WORLD_H) ?? 100) * e
    };
  }
  function M1() {
    const { w: n, h: e } = Qd();
    return h1(T1, n, e, {
      animate: true
    });
  }
  function nu(n, e, t) {
    M1().depositHex(n, e, t, E1, A1);
  }
  function ef() {
    return O(sr, !l(sr)), l(sr) && O(Pn, null), l(sr);
  }
  function ru() {
    return l(sr);
  }
  function C1(n) {
    if (!l(sr) || n.target instanceof HTMLInputElement || n.target instanceof HTMLTextAreaElement) return false;
    const e = n.key;
    return e === "ArrowLeft" ? (O(or, l(or) - Ls), O(ci, Math.PI, true), O(Sr, true), n.preventDefault(), true) : e === "ArrowRight" ? (O(or, l(or) + Ls), O(ci, 0), O(Sr, true), n.preventDefault(), true) : e === "ArrowUp" ? (O(ar, l(ar) - Ls), O(ci, -Math.PI / 2), O(Sr, true), n.preventDefault(), true) : e === "ArrowDown" ? (O(ar, l(ar) + Ls), O(ci, Math.PI / 2), O(Sr, true), n.preventDefault(), true) : e === " " ? (O(Sr, true), n.preventDefault(), true) : e.length === 1 && /[a-zA-Z0-9!?.\- ]/.test(e) ? (I1(e), n.preventDefault(), true) : false;
  }
  function R1(n) {
    return l(sr) ? n.key === " " ? (O(Sr, false), true) : [
      "ArrowLeft",
      "ArrowRight",
      "ArrowUp",
      "ArrowDown"
    ].includes(n.key) ? (O(Sr, false), true) : false : false;
  }
  function I1(n) {
    const t = Jd(n, l(or), l(ar), 12), r = Zd(t, 4);
    r.length !== 0 && O(Pn, {
      text: n,
      color: l(Nl),
      path: r,
      index: 0
    }, true);
  }
  function tf(n, e = {}) {
    const { w: t, h: r } = Qd(), i = e.pixelScale ?? 12, o = Jd(n, e.centerWorldX ?? t * 0.15, e.centerWorldY ?? r * 0.2, i), c = Zd(o, 4);
    c.length !== 0 && (O(or, c[0].x, true), O(ar, c[0].y, true), O(Pn, {
      text: n,
      color: e.color ?? l(Nl),
      path: c,
      index: 0
    }, true), nf());
  }
  function L1() {
    if (g1(), l(sr) && l(Sr) && nu(l(or), l(ar), l(Nl)), l(Pn)) {
      for (let n = 0; n < P1 && l(Pn).index < l(Pn).path.length; n++) {
        const e = l(Pn).path[l(Pn).index];
        l(Pn).index += 1, O(or, e.x, true), O(ar, e.y, true), O(ci, e.heading, true), nu(e.x, e.y, l(Pn).color);
      }
      l(Pn).index >= l(Pn).path.length && O(Pn, null);
    }
    nf();
  }
  function nf() {
    const n = [];
    (l(sr) || l(Pn)) && n.push({
      id: "skywriting-airplane",
      source: "plugin",
      manifestId: "airplane",
      packId: "classic",
      frame: 2,
      worldX: l(or),
      worldY: l(ar),
      heading: l(ci),
      zIndex: 100
    }), zp(n);
  }
  function O1() {
    const n = Y.cityPop;
    for (const e of x1) n >= e.pop && !tu.has(e.pop) && (tu.add(e.pop), tf(e.message, {
      color: e.color
    }));
  }
  var F1 = ne("<!> <!>", 1), N1 = ne('<div class="software-sprite-layer svelte-ulsoaj" aria-hidden="true"><!></div>');
  function D1(n, e) {
    xt(e, true);
    let t = _t(e, "simulator", 3, null), r = _t(e, "draw", 3, true), i = X(null);
    const o = ie(Zi), c = ie(() => e.getViewport() ?? null);
    function d() {
      var _a2, _b2;
      const _ = ((_a2 = t()) == null ? void 0 : _a2.micropolis) ?? null;
      _ && Wp(_1(_, "classic")), O1(), L1(), (_b2 = l(i)) == null ? void 0 : _b2.refresh();
    }
    function h(_) {
      if (_.key === "`" || _.key === "F9") {
        const S = ef();
        console.info(`Skywriting pilot: ${S ? "ON" : "OFF"} (arrows + space = smoke, type letters to paint)`), _.preventDefault();
        return;
      }
      ru() && C1(_);
    }
    function f(_) {
      ru() && R1(_);
    }
    kt(() => {
      Y.cityPop, Y.mapRevision, d();
    }), kt(() => {
      if (typeof requestAnimationFrame > "u") return;
      let _ = 0;
      const S = () => {
        d(), _ = requestAnimationFrame(S);
      };
      return _ = requestAnimationFrame(S), () => cancelAnimationFrame(_);
    });
    var b = N1();
    Gn("keydown", vi, h), Gn("keyup", vi, f);
    var y = L(b);
    {
      var w = (_) => {
        var S = F1(), g = ct(S);
        pn(b1(g, {
          get viewport() {
            return l(c);
          }
        }), (E) => O(i, E, true), () => l(i));
        var T = I(g, 2);
        {
          var C = (E) => {
            var R = Ln(), x = ct(R);
            ot(x, 17, () => l(o), (M) => M.id, (M, D) => {
              Kd(M, {
                get instance() {
                  return l(D);
                },
                get viewport() {
                  return l(c);
                }
              });
            }), z(E, R);
          };
          Ae(T, (E) => {
            r() && E(C);
          });
        }
        z(_, S);
      };
      Ae(y, (_) => {
        l(c) && _(w);
      });
    }
    P(b), z(n, b), Tt();
  }
  var U1 = ne("<div></div>"), B1 = ne('<div class="cursor-label svelte-fhhs4o"> </div>'), $1 = ne('<div class="cursor-avatar svelte-fhhs4o" aria-hidden="true"></div>'), W1 = ne("<!> <!> <!>", 1), z1 = ne('<div class="cursor-layer-root" aria-hidden="true"></div>'), H1 = ne('<div class="cursor-layer-dev svelte-fhhs4o" aria-hidden="true"></div>'), V1 = ne("<!> <!>", 1);
  function Y1(n, e) {
    xt(e, true);
    let t = _t(e, "backend", 3, "dom"), r = _t(e, "presences", 19, () => []), i = _t(e, "dev", 3, false), o = _t(e, "domFrameRects", 19, () => ({}));
    const c = ie(() => t() === "webgpu" || t() === "both"), d = ie(() => t() === "dom" || t() === "svg" || t() === "both");
    kt(() => {
      l(c) && e.sink && e.sink.setPresences(r());
    });
    const h = Ot(_p()), f = ie(() => r().filter((M) => {
      var _a2;
      return M.visible ? (((_a2 = M.representations.dom) == null ? void 0 : _a2.length) ?? 0) > 0 ? true : l(d) && M.anchorSpace === "world-tile" : false;
    }));
    function b(M) {
      var _a2;
      const D = M.playerId, q = [];
      return M.anchorSpace === "world-tile" && q.push(`editing-tool-cursor/${D}/inner/bounds`, `editing-tool-cursor/${D}/outer/bounds`), (M.anchorSpace === "screen" || ((_a2 = M.avatar) == null ? void 0 : _a2.attachTo) === "pointer") && q.push(`pointer-cursors/${D}/hotspot/point`), M.avatar && q.push(`player-avatars/${D}/icon/bounds`), q;
    }
    function y() {
      return [
        ...new Set(r().flatMap((M) => b(M)))
      ];
    }
    function w(M) {
      return M.representations.dom ?? [];
    }
    function _() {
      const M = {};
      for (const D of r()) D.visible && (D.anchorSpace === "world-tile" && D.tile && (M[`editing-tool-cursor/${D.playerId}`] = {
        toolId: D.toolId,
        tileX: D.tile.x,
        tileY: D.tile.y,
        tw: D.tile.w ?? 1,
        th: D.tile.h ?? 1,
        styleId: D.styleId,
        rimPolicy: D.rimPolicy ?? (D.local ? "fat" : "thin")
      }), D.anchorSpace === "world-pixel" && D.worldPx && (M[`world-strokes/${D.playerId}`] = {
        toolId: D.toolId,
        x: D.worldPx.x,
        y: D.worldPx.y,
        stroke: D.stroke
      }), D.screen && (M[`pointer-cursors/${D.playerId}`] = {
        x: D.screen.x,
        y: D.screen.y,
        visible: D.visible
      }), D.avatar && (M[`player-avatars/${D.playerId}`] = {
        spriteId: D.avatar.spriteId,
        attachTo: D.avatar.attachTo
      }));
      return M;
    }
    function S() {
      if (!l(c) || !e.stage) return;
      const M = _();
      Object.keys(M).length > 0 && e.stage.measureWrite({
        op: "write",
        schema_version: 1,
        patches: M
      }), e.stage.render();
      const D = y();
      if (D.length > 0) {
        const q = e.stage.measurePatch(D, h.frame);
        bp(h, q);
      }
    }
    function g(M) {
      return h.values[M];
    }
    kt(() => {
      r(), e.localPointer, S();
    });
    var T = V1(), C = ct(T);
    {
      var E = (M) => {
        var D = z1();
        ot(D, 21, () => l(f), (q) => q.playerId, (q, $) => {
          var re = W1(), de = ct(re);
          {
            var j = (_e) => {
              const Oe = ie(() => o()[l($).playerId]), J = ie(() => g(`editing-tool-cursor/${l($).playerId}/outer/bounds`));
              var W = Ln(), fe = ct(W);
              {
                var Se = (H) => {
                  const we = ie(() => l(Oe) ?? l(J).bounds);
                  var Ie = U1();
                  let ye;
                  le(() => {
                    ye = dt(Ie, 1, "cursor-tool-frame svelte-fhhs4o", null, ye, {
                      local: l($).local
                    }), Lt(Ie, `left:${l(we).x ?? ""}px; top:${l(we).y ?? ""}px; width:${l(we).w ?? ""}px; height:${l(we).h ?? ""}px;`);
                  }), z(H, Ie);
                };
                Ae(fe, (H) => {
                  var _a2;
                  (l(Oe) || ((_a2 = l(J)) == null ? void 0 : _a2.bounds)) && H(Se);
                });
              }
              z(_e, W);
            }, G = ie(() => w(l($)).includes("label") || w(l($)).length === 0 && l($).anchorSpace === "world-tile");
            Ae(de, (_e) => {
              l(G) && _e(j);
            });
          }
          var te = I(de, 2);
          {
            var oe = (_e) => {
              const Oe = ie(() => g(`editing-tool-cursor/${l($).playerId}/outer/bounds`));
              var J = Ln(), W = ct(J);
              {
                var fe = (Se) => {
                  var H = B1(), we = L(H, true);
                  P(H), le(() => {
                    Lt(H, `left:${l(Oe).bounds.x ?? ""}px; top:${l(Oe).bounds.y + l(Oe).bounds.h}px;`), se(we, l($).toolId);
                  }), z(Se, H);
                };
                Ae(W, (Se) => {
                  var _a2;
                  ((_a2 = l(Oe)) == null ? void 0 : _a2.bounds) && Se(fe);
                });
              }
              z(_e, J);
            }, ue = ie(() => w(l($)).includes("label"));
            Ae(te, (_e) => {
              l(ue) && _e(oe);
            });
          }
          var Ce = I(te, 2);
          {
            var be = (_e) => {
              const Oe = ie(() => g(`player-avatars/${l($).playerId}/icon/bounds`));
              var J = Ln(), W = ct(J);
              {
                var fe = (Se) => {
                  var H = $1();
                  le(() => Lt(H, `left:${l(Oe).bounds.x ?? ""}px; top:${l(Oe).bounds.y ?? ""}px; width:${l(Oe).bounds.w ?? ""}px; height:${l(Oe).bounds.h ?? ""}px;`)), z(Se, H);
                };
                Ae(W, (Se) => {
                  var _a2;
                  ((_a2 = l(Oe)) == null ? void 0 : _a2.bounds) && Se(fe);
                });
              }
              z(_e, J);
            }, Pe = ie(() => w(l($)).includes("avatar") && l($).avatar);
            Ae(Ce, (_e) => {
              l(Pe) && _e(be);
            });
          }
          z(q, re);
        }), P(D), z(M, D);
      };
      Ae(C, (M) => {
        l(d) && M(E);
      });
    }
    var R = I(C, 2);
    {
      var x = (M) => {
        var D = H1();
        le(() => Lt(D, `left:${e.localPointer.x ?? ""}px; top:${e.localPointer.y ?? ""}px;`)), z(M, D);
      };
      Ae(R, (M) => {
        i() && e.localPointer && !e.stage && M(x);
      });
    }
    z(n, T), Tt();
  }
  const el = "SNAPSHOT.yml", tl = "programs/micropolis/city.mop", rf = "programs/micropolis/city.yml", iu = new TextEncoder(), su = new TextDecoder();
  function q1(n, e, t, r = {}, i = "micropolis") {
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
          iu.encode(Xa(o))
        ],
        [
          tl,
          Us(n, e)
        ],
        [
          rf,
          iu.encode(Xa(c))
        ]
      ]
    };
  }
  function j1(n, e, t) {
    var _a2;
    const r = (f) => {
      var _a3;
      return (_a3 = t.find(([b]) => b === f)) == null ? void 0 : _a3[1];
    }, i = r(el);
    if (!i) throw new Error(`a snapshot has ${el}`);
    const o = mi(su.decode(i));
    if ((o == null ? void 0 : o.format) !== "snapshot" || o.version !== 1 || ((_a2 = o.requires) == null ? void 0 : _a2.program) !== "micropolis") throw new Error("not a Micropolis snapshot");
    const c = r(tl);
    if (!c) throw new Error(`the snapshot has no ${tl}`);
    if (!za(n, e, c)) throw new Error("the engine could not load the snapshot's city");
    const d = r(rf), h = d ? mi(su.decode(d)) : {};
    return h.name && e.setCityName(h.name), {
      header: o,
      sidecar: h
    };
  }
  function G1(n, e, t, r) {
    const i = {
      take() {
        const o = r.get();
        return q1(n.micropolisengine, n.micropolis, n.ticks, {
          ...o ? {
            view: o
          } : {},
          tool: r.tool(),
          speed: n.speed.id,
          paused: n.paused
        });
      },
      put(o) {
        const { header: c, sidecar: d } = j1(n.micropolisengine, n.micropolis, o);
        return n.ticks = c.cycles, d.view && r.set(d.view), d.speed && n.setSpeed(Si(d.speed)), n.syncMapViews(), n.render(), d;
      },
      commands: e,
      log: t,
      ticks: () => n.ticks
    };
    return globalThis.micropolisPort = i, i;
  }
  var X1 = ne('<div class="view-container svelte-1cyu9st" role="application" aria-label="Micropolis"><!> <div class="play-main svelte-1cyu9st"><div class="map-stack svelte-1cyu9st"><!> <!> <!> <!> <!> <!> <!></div> <!></div> <!> <!></div>');
  u_ = function(n, e) {
    xt(e, true);
    let t = null, r = X(null), i = null, o = X(false);
    const c = by();
    let d = X(null), h = X(false);
    kt(() => {
      const H = () => O(h, !!document.pointerLockElement);
      return document.addEventListener("pointerlockchange", H), () => document.removeEventListener("pointerlockchange", H);
    });
    const f = ie(() => {
      var _a2;
      return xr.open > 0 && (((_a2 = l(r)) == null ? void 0 : _a2.drawsPointer()) ?? false);
    });
    kt(() => {
      if (l(d)) return vl();
    }), kt(() => {
      var _a2;
      (_a2 = l(r)) == null ? void 0 : _a2.liftPointer(l(f)), document.body.classList.toggle("pointer-lifted", l(f));
    });
    function b(H, we) {
      O(d, {
        x: H,
        y: we
      }, true);
    }
    Ac(b);
    function y(H, we) {
      dl(), typeof (we == null ? void 0 : we.action) == "string" && Mt.setActiveTool(we.action), O(d, null);
    }
    function w() {
      fl(), O(d, null);
    }
    function _(H) {
      const we = H.target;
      if (!we || we.tagName === "CANVAS" || we.isContentEditable || we.tagName === "TEXTAREA" || we.tagName === "SELECT") return true;
      if (we.tagName === "INPUT") {
        const Ie = we.type;
        if (![
          "range",
          "checkbox",
          "radio",
          "button",
          "submit",
          "reset"
        ].includes(Ie) || Ie === "range" && /^(Arrow|Page|Home|End)/.test(H.key)) return true;
      }
      return !!((H.key === " " || H.key === "Enter") && we.closest('input, button, [role="button"], a'));
    }
    function S(H) {
      var _a2;
      H.defaultPrevented || _(H) || ((_a2 = l(r)) == null ? void 0 : _a2.onkeydown(H));
    }
    function g(H) {
      var _a2, _b2;
      ((_a2 = H.target) == null ? void 0 : _a2.tagName) !== "CANVAS" && ((_b2 = l(r)) == null ? void 0 : _b2.onkeyup(H));
    }
    let T = X(null);
    kt(() => {
      const H = Y.quake;
      if (!(!H.strength || !l(T))) return Pv(l(T), H.strength, H.at);
    });
    function C(H) {
      var _a2;
      ((_a2 = H.target) == null ? void 0 : _a2.closest('input:not([type=range]):not([type=checkbox]):not([type=radio]), textarea, [contenteditable="true"]')) || H.preventDefault();
    }
    function E() {
      var _a2;
      return ((_a2 = l(r)) == null ? void 0 : _a2.getMapViewport()) ?? null;
    }
    const R = "local", x = ie(() => {
      Mt.toolRevision, Mt.hoverRevision;
      const H = Mt.hoverTile, we = Mt.activeToolId;
      if (!H) return [];
      const Ie = Js(H[0], H[1], we);
      return [
        {
          playerId: R,
          local: true,
          toolId: we,
          anchorSpace: "world-tile",
          visible: true,
          tile: Ie,
          rimPolicy: "fat",
          representations: {
            dom: []
          }
        }
      ];
    }), M = ie(() => {
      var _a2, _b2;
      Y.mapCameraRevision, Mt.toolRevision, Mt.hoverRevision;
      const H = Mt.hoverTile, we = Mt.activeToolId, Ie = (_b2 = (_a2 = l(r)) == null ? void 0 : _a2.getMapViewport) == null ? void 0 : _b2.call(_a2);
      if (!H || !Ie || Ie.screenWidth <= 0 || Ie.screenHeight <= 0) return {};
      const ye = Js(H[0], H[1], we), Ye = Kp(Ie, ye.x, ye.y, ye.w, ye.h);
      return Ye.w <= 0 || Ye.h <= 0 ? {} : {
        [R]: Ye
      };
    });
    let D = null, q = null;
    Er(async () => {
      var _a2;
      if (console.log("MicropolisView: onMount: initializing micropolisengine..."), D = _m(), q = Py(), i = () => {
        var _a3, _b2;
        (_b2 = (_a3 = l(r)) == null ? void 0 : _a3.render) == null ? void 0 : _b2.call(_a3);
      }, t = await sp(Y.engineCallback, i), Y.attach(t), t.setPaused(true), t.syncMapViews(), await l(r).initialize(t), O(o, ((_a2 = l(r)) == null ? void 0 : _a2.drawsOverlays()) ?? false, true), G1(t, $t, pv, {
        get: () => {
          var _a3;
          return ((_a3 = l(r)) == null ? void 0 : _a3.getView()) ?? null;
        },
        set: (H) => {
          var _a3;
          return (_a3 = l(r)) == null ? void 0 : _a3.setView(H);
        },
        tool: () => Mt.activeToolId
      }), t.setPaused(false), console.log("MicropolisView: onMount:", "micropolisSimulator:", t), typeof window < "u") {
        const H = window;
        H.micropolisSkywrite = tf, H.micropolisSkyPilot = ef;
      }
    }), nl(() => {
      console.log("MicropolisView: onDestroy"), D == null ? void 0 : D(), q == null ? void 0 : q(), Y.registerMapPan(null), Y.registerMapCamera(null), Ac(null), Y.registerEarthquake(null), Y.detach(), op(i || void 0);
    });
    var $ = X1();
    Gn("keydown", vi, S), Gn("keyup", vi, g);
    var re = L($);
    r1(re, {});
    var de = I(re, 2), j = L(de), G = L(j);
    pn(Cv(G, {
      onpie: b
    }), (H) => O(r, H, true), () => l(r));
    var te = I(G, 2);
    {
      let H = ie(() => !l(o));
      D1(te, {
        getViewport: E,
        get simulator() {
          return t;
        },
        get draw() {
          return l(H);
        }
      });
    }
    var oe = I(te, 2);
    {
      var ue = (H) => {
        Y1(H, {
          backend: "dom",
          get presences() {
            return l(x);
          },
          get domFrameRects() {
            return l(M);
          }
        });
      };
      Ae(oe, (H) => {
        l(o) || H(ue);
      });
    }
    var Ce = I(oe, 2);
    Wv(Ce, {});
    var be = I(Ce, 2);
    c1(be, {});
    var Pe = I(be, 2);
    qv(Pe, {});
    var _e = I(Pe, 2);
    {
      var Oe = (H) => {
        gl(H, {
          get pie() {
            return c;
          },
          get at() {
            return l(d);
          },
          pressed: true,
          get lock() {
            return yl;
          },
          onchoose: y,
          oncancel: w,
          onhighlight: (we, Ie) => ul(Ie)
        });
      };
      Ae(_e, (H) => {
        l(d) && H(Oe);
      });
    }
    P(j);
    var J = I(j, 2);
    o1(J, {}), P(de);
    var W = I(de, 2);
    Kb(W, {});
    var fe = I(W, 2);
    {
      var Se = (H) => {
        {
          let we = ie(() => ({
            x: xr.x,
            y: xr.y
          }));
          wy(H, {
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
              return l(we);
            }
          });
        }
      };
      Ae(fe, (H) => {
        l(f) && !l(h) && H(Se);
      });
    }
    P($), pn($, (H) => O(T, H), () => l(T)), Gn("dragstart", $, (H) => H.preventDefault()), ce("contextmenu", $, C), z(n, $), Tt();
  };
  Zt([
    "contextmenu"
  ]);
})();
export {
  u_ as M,
  __tla
};
