const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./CDYpnzuA.js","./CA9PJL_Y.js"])))=>i.map(i=>d[i]);
var __defProp = Object.defineProperty;
var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
var __publicField = (obj, key, value) => __defNormalProp(obj, typeof key !== "symbol" ? key + "" : key, value);
import { d as $h, a as Y, f as ee, c as Rn, e as er } from "./BAyo8LJ7.js";
import { o as Fr, a as cl } from "./Dc8Kb7To.js";
import { q as vu, v as sr, u as yu, G as Wh, aX as zh, h as rs, aP as Hh, aY as Vh, aZ as Yh, a_ as jh, a$ as wu, Q as Mr, Y as fc, b0 as qh, r as E, b as Xh, m as Gh, aw as bu, a8 as X, ae as Ct, w as a, a9 as M, b1 as Dt, p as Et, B as vt, t as de, a as At, c as I, s as C, x as oe, aL as Cn, b2 as Lr, f as pt, b3 as Yo, y as Kh, ak as Jh } from "./CA9PJL_Y.js";
import { d as Qt, a as se, e as vn, s as ae } from "./D2oPMndJ.js";
import { i as Ae } from "./CXdrlzJn.js";
import { b as Kt } from "./Tlk7i9BK.js";
import { _ as Zh, p as Mt, c as Qh } from "./BjLvNcFg.js";
import { t as ep, s as it, c as $r } from "./DxIA99IJ.js";
import { d as tp, r as np, c as rp, C as hc, a as ip, t as Is, p as sp, D as op, b as ap, P as jo } from "./D2cnA4pD.js";
import { s as ge, r as Xt, a as Or, b as Nn } from "./C7jpQuc8.js";
import { e as mt, i as Ys } from "./CDYpnzuA.js";
import { i as _u } from "./BSApA5TW.js";
let R_;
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
  function xt(n, e, t, r) {
    var i = n.__style;
    if (rs || i !== e) {
      var o = ep(e, r);
      (!rs || o !== n.getAttribute("style")) && (o == null ? n.removeAttribute("style") : n.style.cssText = o), n.__style = e;
    } else r && (Array.isArray(r) ? (qo(n, t == null ? void 0 : t[0], r[0]), qo(n, t == null ? void 0 : t[1], r[1], "important")) : qo(n, t, r));
    return r;
  }
  function ds(n, e, t = false) {
    if (n.multiple) {
      if (e == null) return;
      if (!Vh(e)) return Yh();
      for (var r of n.options) r.selected = e.includes(Xi(r));
      return;
    }
    for (r of n.options) {
      var i = Xi(r);
      if (jh(i, e)) {
        r.selected = true;
        return;
      }
    }
    (!t || e !== void 0) && (n.selectedIndex = -1);
  }
  function yo(n) {
    var e = new MutationObserver(() => {
      ds(n, n.__value);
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
      if (ds(n, o, i), i && o === void 0) {
        var d = n.querySelector(":checked");
        d !== null && (o = Xi(d), t(o));
      }
      n.__value = o, i = false;
    }), yo(n);
  }
  function Xi(n) {
    return "__value" in n ? n.__value : n.value;
  }
  let Xo = null;
  function cp() {
    var _a2, _b2;
    if (Xo === null) {
      var n = Gh("select");
      n.innerHTML = $h("<option><span>t</span></option>"), Xo = ((_b2 = (_a2 = n.firstChild) == null ? void 0 : _a2.firstChild) == null ? void 0 : _b2.nodeType) === 1;
    }
    return Xo;
  }
  function up(n, e) {
    var t = rs;
    cp() || (fc(false), n.textContent = "", n.append(qh("")));
    try {
      e();
    } finally {
      t && (rs ? E(n) : (fc(true), Xh(n)));
    }
  }
  function dp(n, e, t = e) {
    var r = /* @__PURE__ */ new WeakSet();
    wu(n, "input", async (i) => {
      var o = i ? n.defaultValue : n.value;
      if (o = Go(n) ? Ko(o) : o, t(o), Mr !== null && r.add(Mr), await bu(), o !== (o = e())) {
        var c = n.selectionStart, d = n.selectionEnd, h = n.value.length;
        if (n.value = o ?? "", d !== null) {
          var f = n.value.length;
          c === d && d === h && f > h ? (n.selectionStart = f, n.selectionEnd = f) : (n.selectionStart = c, n.selectionEnd = Math.min(d, f));
        }
      }
    }), (rs && n.defaultValue !== n.value || sr(e) == null && n.value) && (t(Go(n) ? Ko(n.value) : n.value), Mr !== null && r.add(Mr)), yu(() => {
      var i = e();
      if (n === document.activeElement) {
        var o = Mr;
        if (r.has(o)) return;
      }
      Go(n) && i === Ko(n.value) || n.type === "date" && !i && !n.value || i !== n.value && (n.value = i ?? "");
    });
  }
  function Go(n) {
    var e = n.type;
    return e === "number" || e === "range";
  }
  function Ko(n) {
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
  ], wo = "normal";
  function Pi(n) {
    return Zn.find((e) => e.id === n) ?? Zn.find((e) => e.id === wo);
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
        return ne = ne.map((we, Re, Ce) => we.padStart(2, "0")), ne.join("");
      }
      var l = (U) => [
        U / 1e4 | 0,
        (U / 100 | 0) % 100,
        U % 100
      ].join("."), u = 2147483647, p = typeof process < "u" && ((_a3 = process.versions) == null ? void 0 : _a3.node) ? s(process.versions.node) : u;
      if (p < 180300) throw new Error(`This emscripten-generated code requires node v${l(180300)} (detected v${l(p)})`);
      var y = typeof navigator < "u" && navigator.userAgent;
      if (y) {
        var _ = y.includes("Safari/") && !y.includes("Chrome/") && y.match(/Version\/(\d+\.?\d*\.?\d*)/) ? s(y.match(/Version\/(\d+\.?\d*\.?\d*)/)[1]) : u;
        if (_ < 15e4) throw new Error(`This emscripten-generated code requires Safari v${l(15e4)} (detected v${_})`);
        var P = y.match(/Firefox\/(\d+(?:\.\d+)?)/) ? parseFloat(y.match(/Firefox\/(\d+(?:\.\d+)?)/)[1]) : u;
        if (P < 79) throw new Error(`This emscripten-generated code requires Firefox v79 (detected v${P})`);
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
        var _ = "build/micropolisengine.data", P = "micropolisengine.data", N = t.locateFile ? t.locateFile(P, "") : P, U = y.remote_package_size;
        async function ne(be, je) {
          if (u) {
            var ct = d("fs").readFileSync(be);
            return new Uint8Array(ct).buffer;
          }
          t.dataFileDownloads || (t.dataFileDownloads = {});
          try {
            var Pt = await fetch(be);
          } catch (qn) {
            throw new Error(`Network Error: ${be}`, {
              e: qn
            });
          }
          if (!Pt.ok) throw new Error(`${Pt.status}: ${Pt.url}`);
          const bt = [], Lt = Pt.headers, zt = Number(Lt.get("Content-Length") || je);
          let on = 0;
          t.setStatus && t.setStatus("Downloading data...");
          const En = Pt.body.getReader();
          for (; ; ) {
            var { done: Yt, value: ii } = await En.read();
            if (Yt) break;
            bt.push(ii), on += ii.length, t.dataFileDownloads[be] = {
              loaded: on,
              total: zt
            };
            let qn = 0, Cs = 0;
            for (const dc of Object.values(t.dataFileDownloads)) qn += dc.loaded, Cs += dc.total;
            t.setStatus && t.setStatus(`Downloading data... (${qn}/${Cs})`);
          }
          const Di = new Uint8Array(bt.map((qn) => qn.length).reduce((qn, Cs) => qn + Cs, 0));
          let uc = 0;
          for (const qn of bt) Di.set(qn, uc), uc += qn.length;
          return Di.buffer;
        }
        var we, Re = t.getPreloadedPackage && t.getPreloadedPackage(N, U);
        Re || (we = ne(N, U));
        async function Ce(be) {
          function je(Lt, zt) {
            if (!Lt) throw new Error(zt);
          }
          be.FS_createPath("/", "cities", true, true);
          for (var ct of y.files) {
            var Pt = ct.filename;
            be.addRunDependency(`fp ${Pt}`);
          }
          async function bt(Lt) {
            je(Lt, "Loading data file failed."), je(Lt.constructor.name === ArrayBuffer.name, "bad input to processPackageData " + Lt.constructor.name);
            var zt = new Uint8Array(Lt);
            for (var on of y.files) {
              var En = on.filename, Yt = zt.subarray(on.start, on.end);
              be.FS_createDataFile(En, null, Yt, true, true, true), be.removeRunDependency(`fp ${En}`);
            }
            be.removeRunDependency("datafile_build/micropolisengine.data");
          }
          be.addRunDependency("datafile_build/micropolisengine.data"), be.preloadResults || (be.preloadResults = {}), be.preloadResults[_] = {
            fromCache: false
          }, Re || (Re = await we), bt(Re);
        }
        t.calledRun ? Ce(t) : (t.preRun || (t.preRun = []), t.preRun.push(Ce));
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
    var S, k;
    if (o) {
      if (!(((_e2 = (_d2 = globalThis.process) == null ? void 0 : _d2.versions) == null ? void 0 : _e2.node) && ((_f2 = globalThis.process) == null ? void 0 : _f2.type) != "renderer")) throw new Error("not compiled for this environment (did you build to HTML and try to run it not on the web, or set ENVIRONMENT to something - like node - and run it someplace else - like on the web?)");
      var w = d("node:fs");
      b.startsWith("file:") && (v = d("node:path").dirname(d("node:url").fileURLToPath(b)) + "/"), k = (l) => {
        l = R(l) ? new URL(l) : l;
        var u = w.readFileSync(l);
        return x(Buffer.isBuffer(u)), u;
      }, S = async (l, u = true) => {
        l = R(l) ? new URL(l) : l;
        var p = w.readFileSync(l, u ? void 0 : "utf8");
        return x(u ? Buffer.isBuffer(p) : typeof p == "string"), p;
      }, process.argv.length > 1 && process.argv[1].replace(/\\/g, "/"), process.argv.slice(2), f = (l, u) => {
        throw process.exitCode = l, u;
      };
    } else if (!c) if (r || i) {
      try {
        v = new URL(".", b).href;
      } catch {
      }
      if (!(globalThis.window || globalThis.WorkerGlobalScope)) throw new Error("not compiled for this environment (did you build to HTML and try to run it not on the web, or set ENVIRONMENT to something - like node - and run it someplace else - like on the web?)");
      i && (k = (s) => {
        var l = new XMLHttpRequest();
        return l.open("GET", s, false), l.responseType = "arraybuffer", l.send(null), new Uint8Array(l.response);
      }), S = async (s) => {
        x(!R(s), "readAsync does not work with file:// URLs");
        var l = await fetch(s, {
          credentials: "same-origin"
        });
        if (l.ok) return l.arrayBuffer();
        throw new Error(l.status + " : " + l.url);
      };
    } else throw new Error("environment detection error");
    var T = console.log.bind(console), L = console.error.bind(console);
    x(!c, "shell environment detected but not enabled at build time.  Add `shell` to `-sENVIRONMENT` to enable.");
    var A;
    globalThis.WebAssembly || L("no native wasm support detected");
    var $ = false;
    function x(s, l) {
      s || W("Assertion failed" + (l ? ": " + l : ""));
    }
    var R = (s) => s.startsWith("file://");
    function O() {
      var s = zo();
      x((s & 3) == 0), s == 0 && (s += 4), V[s >> 2] = 34821223, V[s + 4 >> 2] = 2310721022, V[0] = 1668509029;
    }
    function H() {
      if (!$) {
        var s = zo();
        s == 0 && (s += 4);
        var l = V[s >> 2], u = V[s + 4 >> 2];
        (l != 34821223 || u != 2310721022) && W(`Stack overflow! Stack cookie has been overwritten at ${He(s)}, expected hex dwords 0x89BACDFE and 0x2135467, but received ${He(u)} ${He(l)}`), V[0] != 1668509029 && W("Runtime error: The application has corrupted its heap memory area (address zero)!");
      }
    }
    (() => {
      var s = new Int16Array(1), l = new Int8Array(s.buffer);
      s[0] = 25459, (l[0] !== 115 || l[1] !== 99) && W("Runtime error: expected the system to be little-endian! (Run with -sSUPPORT_BIG_ENDIAN to bypass)");
    })();
    function z(s) {
      Object.getOwnPropertyDescriptor(t, s) || Object.defineProperty(t, s, {
        configurable: true,
        set() {
          W(`Attempt to set \`Module.${s}\` after it has already been processed.  This can happen, for example, when code is injected via '--post-js' rather than '--pre-js'`);
        }
      });
    }
    function le(s) {
      return () => x(false, `call to '${s}' via reference taken before Wasm module initialization`);
    }
    function fe(s) {
      Object.getOwnPropertyDescriptor(t, s) && W(`\`Module.${s}\` was supplied but \`${s}\` not included in INCOMING_MODULE_JS_API`);
    }
    function Te(s) {
      return s === "FS_createPath" || s === "FS_createDataFile" || s === "FS_createPreloadedFile" || s === "FS_preloadFile" || s === "FS_unlink" || s === "addRunDependency" || s === "FS_createLazyFile" || s === "FS_createDevice" || s === "removeRunDependency";
    }
    function Q(s) {
      ce(s);
    }
    function ce(s) {
      Object.getOwnPropertyDescriptor(t, s) || Object.defineProperty(t, s, {
        configurable: true,
        get() {
          var l = `'${s}' was not exported. add it to EXPORTED_RUNTIME_METHODS (see the Emscripten FAQ)`;
          Te(s) && (l += ". Alternatively, forcing filesystem support (-sFORCE_FILESYSTEM) can export this for you"), W(l);
        }
      });
    }
    var xe, Se, Ne = false;
    function he() {
      var s = Ms.buffer;
      qe = new Int8Array(s), Oe = new Int16Array(s), Xe = new Uint8Array(s), t.HEAPU16 = ie = new Uint16Array(s), Be = new Int32Array(s), V = new Uint32Array(s), _t = new Float32Array(s), K = new Float64Array(s), Ze = new BigInt64Array(s), $e = new BigUint64Array(s);
    }
    x(globalThis.Int32Array && globalThis.Float64Array && Int32Array.prototype.subarray && Int32Array.prototype.set, "JS engine does not provide full typed array support");
    function Ee() {
      if (t.preRun) for (typeof t.preRun == "function" && (t.preRun = [
        t.preRun
      ]); t.preRun.length; ) ke(t.preRun.shift());
      z("preRun"), ut(j);
    }
    function Pe() {
      x(!Ne), Ne = true, H(), !t.noFSInit && !m.initialized && m.init(), ri.__wasm_call_ctors(), m.ignorePermissions = false;
    }
    function ue() {
      if (H(), t.postRun) for (typeof t.postRun == "function" && (t.postRun = [
        t.postRun
      ]); t.postRun.length; ) st(t.postRun.shift());
      z("postRun"), ut(Qe);
    }
    function W(s) {
      var _a3;
      (_a3 = t.onAbort) == null ? void 0 : _a3.call(t, s), s = `Aborted(${s})`, L(s), $ = true;
      var l = new WebAssembly.RuntimeError(s);
      throw Se == null ? void 0 : Se(l), l;
    }
    function D(s, l) {
      return (...u) => {
        x(Ne, `native function \`${s}\` called before runtime initialization`);
        var p = ri[s];
        return x(p, `exported native function \`${s}\` not found`), x(u.length <= l, `native function \`${s}\` called with ${u.length} args but expects ${l}`), p(...u);
      };
    }
    var J;
    function _e() {
      return t.locateFile ? g("micropolisengine.wasm") : new URL("" + new URL("../assets/micropolisengine.B441rtZA.wasm", import.meta.url).href, import.meta.url).href;
    }
    function pe(s) {
      if (s == J && A) return new Uint8Array(A);
      if (k) return k(s);
      throw "both async and sync fetching of the wasm failed";
    }
    async function q(s) {
      if (!A) try {
        var l = await S(s);
        return new Uint8Array(l);
      } catch {
      }
      return pe(s);
    }
    async function ye(s, l) {
      try {
        var u = await q(s), p = await WebAssembly.instantiate(u, l);
        return p;
      } catch (y) {
        L(`failed to asynchronously prepare wasm: ${y}`), R(s) && L(`warning: Loading from a file URI (${s}) is not supported in most browsers. See https://emscripten.org/docs/getting_started/FAQ.html#how-do-i-run-a-local-webserver-for-testing-why-does-my-program-stall-in-downloading-or-preparing`), W(y);
      }
    }
    async function re(s, l, u) {
      if (!s && !o) try {
        var p = fetch(l, {
          credentials: "same-origin"
        }), y = await WebAssembly.instantiateStreaming(p, u);
        return y;
      } catch (_) {
        L(`wasm streaming compile failed: ${_}`), L("falling back to ArrayBuffer instantiation");
      }
      return ye(l, u);
    }
    function Le() {
      var s = {
        env: lc,
        wasi_snapshot_preview1: lc
      };
      return s;
    }
    async function Z() {
      function s(P, N) {
        return ri = P.exports, Dh(ri), he(), ri;
      }
      var l = t;
      function u(P) {
        return x(t === l, "the Module object should not be replaced during async compilation - perhaps the order of HTML elements is wrong?"), l = null, s(P.instance);
      }
      var p = Le();
      if (t.instantiateWasm) return new Promise((P, N) => {
        try {
          t.instantiateWasm(p, (U, ne) => {
            P(s(U, ne));
          });
        } catch (U) {
          L(`Module.instantiateWasm callback failed with error: ${U}`), N(U);
        }
      });
      J ?? (J = _e());
      var y = await re(A, J, p), _ = u(y);
      return _;
    }
    class ve {
      constructor(l) {
        __publicField(this, "name", "ExitStatus");
        this.message = `Program terminated with exit(${l})`, this.status = l;
      }
    }
    var Oe, Be, Ze, qe, _t, K, ie, V, $e, Xe, ut = (s) => {
      for (; s.length > 0; ) s.shift()(t);
    }, Qe = [], st = (s) => Qe.push(s), j = [], ke = (s) => j.push(s), Ie = true;
    function He(s) {
      return x(typeof s == "number", `ptrToString expects a number, got ${typeof s}`), s >>>= 0, "0x" + s.toString(16).padStart(8, "0");
    }
    var et = (s) => {
      et.shown || (et.shown = {}), et.shown[s] || (et.shown[s] = 1, o && (s = "warning: " + s), L(s));
    }, ot = globalThis.TextDecoder && new TextDecoder(), tt = (s, l, u, p) => {
      var y = l + u;
      if (p) return y;
      for (; s[l] && !(l >= y); ) ++l;
      return l;
    }, yt = (s, l = 0, u, p) => {
      var y = tt(s, l, u, p);
      if (y - l > 16 && s.buffer && ot) return ot.decode(s.subarray(l, y));
      for (var _ = ""; l < y; ) {
        var P = s[l++];
        if (!(P & 128)) {
          _ += String.fromCharCode(P);
          continue;
        }
        var N = s[l++] & 63;
        if ((P & 224) == 192) {
          _ += String.fromCharCode((P & 31) << 6 | N);
          continue;
        }
        var U = s[l++] & 63;
        if ((P & 240) == 224 ? P = (P & 15) << 12 | N << 6 | U : ((P & 248) != 240 && et(`Invalid UTF-8 leading byte ${He(P)} encountered when deserializing a UTF-8 string in wasm memory to a JS string!`), P = (P & 7) << 18 | N << 12 | U << 6 | s[l++] & 63), P < 65536) _ += String.fromCharCode(P);
        else {
          var ne = P - 65536;
          _ += String.fromCharCode(55296 | ne >> 10, 56320 | ne & 1023);
        }
      }
      return _;
    }, Ut = (s, l, u) => (x(typeof s == "number", `UTF8ToString expects a number (got ${typeof s})`), s ? yt(Xe, s, l, u) : ""), Ke = (s, l, u, p) => W(`Assertion failed: ${Ut(s)}, at: ` + [
      l ? Ut(l) : "unknown filename",
      u,
      p ? Ut(p) : "unknown function"
    ]);
    class nt {
      constructor(l) {
        this.excPtr = l, this.ptr = l - 24;
      }
      set_type(l) {
        V[this.ptr + 4 >> 2] = l;
      }
      get_type() {
        return V[this.ptr + 4 >> 2];
      }
      set_destructor(l) {
        V[this.ptr + 8 >> 2] = l;
      }
      get_destructor() {
        return V[this.ptr + 8 >> 2];
      }
      set_caught(l) {
        l = l ? 1 : 0, qe[this.ptr + 12] = l;
      }
      get_caught() {
        return qe[this.ptr + 12] != 0;
      }
      set_rethrown(l) {
        l = l ? 1 : 0, qe[this.ptr + 13] = l;
      }
      get_rethrown() {
        return qe[this.ptr + 13] != 0;
      }
      init(l, u) {
        this.set_adjusted_ptr(0), this.set_type(l), this.set_destructor(u);
      }
      set_adjusted_ptr(l) {
        V[this.ptr + 16 >> 2] = l;
      }
      get_adjusted_ptr() {
        return V[this.ptr + 16 >> 2];
      }
    }
    var It = (s, l, u) => {
      var p = new nt(s);
      p.init(l, u), x(false, "Exception thrown, but exception catching is not enabled. Compile with -sNO_DISABLE_EXCEPTION_CATCHING or -sEXCEPTION_CATCHING_ALLOWED=[..] to catch.");
    }, rn = () => {
      x(dt.varargs != null);
      var s = Be[+dt.varargs >> 2];
      return dt.varargs += 4, s;
    }, yn = rn, at = {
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
        var l = at.isAbs(s), u = s.slice(-1) === "/";
        return s = at.normalizeArray(s.split("/").filter((p) => !!p), !l).join("/"), !s && !l && (s = "."), s && u && (s += "/"), (l ? "/" : "") + s;
      },
      dirname: (s) => {
        var l = at.splitPath(s), u = l[0], p = l[1];
        return !u && !p ? "." : (p && (p = p.slice(0, -1)), u + p);
      },
      basename: (s) => s && s.match(/([^\/]+|\/)\/*$/)[1],
      join: (...s) => at.normalize(s.join("/")),
      join2: (s, l) => at.normalize(s + "/" + l)
    }, dn = () => {
      if (o) {
        var s = d("node:crypto");
        return (l) => s.randomFillSync(l);
      }
      return (l) => (crypto.getRandomValues(l), 0);
    }, sn = (s) => (sn = dn())(s), fn = {
      resolve: (...s) => {
        for (var l = "", u = false, p = s.length - 1; p >= -1 && !u; p--) {
          var y = p >= 0 ? s[p] : m.cwd();
          if (typeof y != "string") throw new TypeError("Arguments to path.resolve must be strings");
          if (!y) return "";
          l = y + "/" + l, u = at.isAbs(y);
        }
        return l = at.normalizeArray(l.split("/").filter((_) => !!_), !u).join("/"), (u ? "/" : "") + l || ".";
      },
      relative: (s, l) => {
        s = fn.resolve(s).slice(1), l = fn.resolve(l).slice(1);
        function u(ne) {
          for (var we = 0; we < ne.length && ne[we] === ""; we++) ;
          for (var Re = ne.length - 1; Re >= 0 && ne[Re] === ""; Re--) ;
          return we > Re ? [] : ne.slice(we, Re - we + 1);
        }
        for (var p = u(s.split("/")), y = u(l.split("/")), _ = Math.min(p.length, y.length), P = _, N = 0; N < _; N++) if (p[N] !== y[N]) {
          P = N;
          break;
        }
        for (var U = [], N = P; N < p.length; N++) U.push("..");
        return U = U.concat(y.slice(P)), U.join("/");
      }
    }, _n = [], hn = (s) => {
      for (var l = 0, u = 0; u < s.length; ++u) {
        var p = s.charCodeAt(u);
        p <= 127 ? l++ : p <= 2047 ? l += 2 : p >= 55296 && p <= 57343 ? (l += 4, ++u) : l += 3;
      }
      return l;
    }, Ln = (s, l, u, p) => {
      if (x(typeof s == "string", `stringToUTF8Array expects a string (got ${typeof s})`), !(p > 0)) return 0;
      for (var y = u, _ = u + p - 1, P = 0; P < s.length; ++P) {
        var N = s.codePointAt(P);
        if (N <= 127) {
          if (u >= _) break;
          l[u++] = N;
        } else if (N <= 2047) {
          if (u + 1 >= _) break;
          l[u++] = 192 | N >> 6, l[u++] = 128 | N & 63;
        } else if (N <= 65535) {
          if (u + 2 >= _) break;
          l[u++] = 224 | N >> 12, l[u++] = 128 | N >> 6 & 63, l[u++] = 128 | N & 63;
        } else {
          if (u + 3 >= _) break;
          N > 1114111 && et(`Invalid Unicode code point ${He(N)} encountered when serializing a JS string to a UTF-8 string in wasm memory! (Valid unicode code points should be in range 0-0x10FFFF).`), l[u++] = 240 | N >> 18, l[u++] = 128 | N >> 12 & 63, l[u++] = 128 | N >> 6 & 63, l[u++] = 128 | N & 63, P++;
        }
      }
      return l[u] = 0, u - y;
    }, On = (s, l, u) => {
      var p = hn(s) + 1, y = new Array(p), _ = Ln(s, y, 0, y.length);
      return y.length = _, y;
    }, yr = () => {
      var _a3;
      if (!_n.length) {
        var s = null;
        if (o) {
          var l = 256, u = Buffer.alloc(l), p = 0, y = process.stdin.fd;
          try {
            p = w.readSync(y, u, 0, l);
          } catch (_) {
            if (_.toString().includes("EOF")) p = 0;
            else throw _;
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
          for (var _ = 0, P = 0; P < p; P++) {
            var N;
            try {
              N = s.tty.ops.get_char(s.tty);
            } catch {
              throw new m.ErrnoError(29);
            }
            if (N === void 0 && _ === 0) throw new m.ErrnoError(6);
            if (N == null) break;
            _++, l[u + P] = N;
          }
          return _ && (s.node.atime = Date.now()), _;
        },
        write(s, l, u, p, y) {
          if (!s.tty || !s.tty.ops.put_char) throw new m.ErrnoError(60);
          try {
            for (var _ = 0; _ < p; _++) s.tty.ops.put_char(s.tty, l[u + _]);
          } catch {
            throw new m.ErrnoError(29);
          }
          return p && (s.node.mtime = s.node.ctime = Date.now()), _;
        }
      },
      default_tty_ops: {
        get_char(s) {
          return yr();
        },
        put_char(s, l) {
          l === null || l === 10 ? (T(yt(s.output)), s.output = []) : l != 0 && s.output.push(l);
        },
        fsync(s) {
          var _a3;
          ((_a3 = s.output) == null ? void 0 : _a3.length) > 0 && (T(yt(s.output)), s.output = []);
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
          l === null || l === 10 ? (L(yt(s.output)), s.output = []) : l != 0 && s.output.push(l);
        },
        fsync(s) {
          var _a3;
          ((_a3 = s.output) == null ? void 0 : _a3.length) > 0 && (L(yt(s.output)), s.output = []);
        }
      }
    }, wt = (s) => {
      W("internal error: mmapAlloc called but `emscripten_builtin_memalign` native symbol not exported");
    }, Me = {
      ops_table: null,
      mount(s) {
        return Me.createNode(null, "/", 16895, 0);
      },
      createNode(s, l, u, p) {
        if (m.isBlkdev(u) || m.isFIFO(u)) throw new m.ErrnoError(63);
        Me.ops_table || (Me.ops_table = {
          dir: {
            node: {
              getattr: Me.node_ops.getattr,
              setattr: Me.node_ops.setattr,
              lookup: Me.node_ops.lookup,
              mknod: Me.node_ops.mknod,
              rename: Me.node_ops.rename,
              unlink: Me.node_ops.unlink,
              rmdir: Me.node_ops.rmdir,
              readdir: Me.node_ops.readdir,
              symlink: Me.node_ops.symlink
            },
            stream: {
              llseek: Me.stream_ops.llseek
            }
          },
          file: {
            node: {
              getattr: Me.node_ops.getattr,
              setattr: Me.node_ops.setattr
            },
            stream: {
              llseek: Me.stream_ops.llseek,
              read: Me.stream_ops.read,
              write: Me.stream_ops.write,
              mmap: Me.stream_ops.mmap,
              msync: Me.stream_ops.msync
            }
          },
          link: {
            node: {
              getattr: Me.node_ops.getattr,
              setattr: Me.node_ops.setattr,
              readlink: Me.node_ops.readlink
            },
            stream: {}
          },
          chrdev: {
            node: {
              getattr: Me.node_ops.getattr,
              setattr: Me.node_ops.setattr
            },
            stream: m.chrdev_stream_ops
          }
        });
        var y = m.createNode(s, l, u, p);
        return m.isDir(y.mode) ? (y.node_ops = Me.ops_table.dir.node, y.stream_ops = Me.ops_table.dir.stream, y.contents = {}) : m.isFile(y.mode) ? (y.node_ops = Me.ops_table.file.node, y.stream_ops = Me.ops_table.file.stream, y.usedBytes = 0, y.contents = Me.emptyFileContents ?? (Me.emptyFileContents = new Uint8Array(0))) : m.isLink(y.mode) ? (y.node_ops = Me.ops_table.link.node, y.stream_ops = Me.ops_table.link.stream) : m.isChrdev(y.mode) && (y.node_ops = Me.ops_table.chrdev.node, y.stream_ops = Me.ops_table.chrdev.stream), y.atime = y.mtime = y.ctime = Date.now(), s && (s.contents[l] = y, s.atime = s.mtime = s.ctime = y.atime), y;
      },
      getFileDataAsTypedArray(s) {
        return x(m.isFile(s.mode), "getFileDataAsTypedArray called on non-file"), s.contents.subarray(0, s.usedBytes);
      },
      expandFileStorage(s, l) {
        var u = s.contents.length;
        if (!(u >= l)) {
          var p = 1024 * 1024;
          l = Math.max(l, u * (u < p ? 2 : 1.125) >>> 0), u && (l = Math.max(l, 256));
          var y = Me.getFileDataAsTypedArray(s);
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
          l.size !== void 0 && Me.resizeFileStorage(s, l.size);
        },
        lookup(s, l) {
          throw new m.ErrnoError(44);
        },
        mknod(s, l, u, p) {
          return Me.createNode(s, l, u, p);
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
          var p = Me.createNode(s, l, 41471, 0);
          return p.link = u, p;
        },
        readlink(s) {
          if (!m.isLink(s.mode)) throw new m.ErrnoError(28);
          return s.link;
        }
      },
      stream_ops: {
        read(s, l, u, p, y) {
          var _ = s.node.contents;
          if (y >= s.node.usedBytes) return 0;
          var P = Math.min(s.node.usedBytes - y, p);
          return x(P >= 0), l.set(_.subarray(y, y + P), u), P;
        },
        write(s, l, u, p, y, _) {
          if (x(l.subarray, "FS.write expects a TypedArray"), l.buffer === qe.buffer && (_ = false), !p) return 0;
          var P = s.node;
          return P.mtime = P.ctime = Date.now(), _ ? (x(y === 0, "canOwn must imply no weird position inside the file"), P.contents = l.subarray(u, u + p), P.usedBytes = p) : P.usedBytes === 0 && y === 0 ? (P.contents = l.slice(u, u + p), P.usedBytes = p) : (Me.expandFileStorage(P, y + p), P.contents.set(l.subarray(u, u + p), y), P.usedBytes = Math.max(P.usedBytes, y + p)), p;
        },
        llseek(s, l, u) {
          var p = l;
          if (u === 1 ? p += s.position : u === 2 && m.isFile(s.node.mode) && (p += s.node.usedBytes), p < 0) throw new m.ErrnoError(28);
          return p;
        },
        mmap(s, l, u, p, y) {
          if (!m.isFile(s.node.mode)) throw new m.ErrnoError(43);
          var _, P, N = s.node.contents;
          if (!(y & 2) && N.buffer === qe.buffer) P = false, _ = N.byteOffset;
          else {
            if (P = true, _ = wt(), !_) throw new m.ErrnoError(48);
            N && ((u > 0 || u + l < N.length) && (N.subarray ? N = N.subarray(u, u + l) : N = Array.prototype.slice.call(N, u, u + l)), qe.set(N, _));
          }
          return {
            ptr: _,
            allocated: P
          };
        },
        msync(s, l, u, p, y) {
          return Me.stream_ops.write(s, l, 0, p, u, false), 0;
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
    }, en = (s) => (typeof s == "string" && (s = On(s)), s.subarray || (s = new Uint8Array(s)), s), tn = (s, l) => {
      var u = 0;
      return s && (u |= 365), l && (u |= 146), u;
    }, Oi = (s) => Ut(oc(s)), Dn = {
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
      return x(l, `Loading data file "${s}" failed (no arrayBuffer).`), new Uint8Array(l);
    }, te = (...s) => m.createDataFile(...s), Fe = (s) => {
      for (var l = s; ; ) {
        if (!Ue[s]) return s;
        s = l + Math.random();
      }
    }, Ye = 0, Ge = null, Ue = {}, gt = null, Rt = (s) => {
      var _a3;
      if (Ye--, (_a3 = t.monitorRunDependencies) == null ? void 0 : _a3.call(t, Ye), x(s, "removeRunDependency requires an ID"), x(Ue[s]), delete Ue[s], Ye == 0 && (gt !== null && (clearInterval(gt), gt = null), Ge)) {
        var l = Ge;
        Ge = null, l();
      }
    }, qt = (s) => {
      var _a3, _b3;
      Ye++, (_a3 = t.monitorRunDependencies) == null ? void 0 : _a3.call(t, Ye), x(s, "addRunDependency requires an ID"), x(!Ue[s]), Ue[s] = 1, gt === null && globalThis.setInterval && (gt = setInterval(() => {
        if ($) {
          clearInterval(gt), gt = null;
          return;
        }
        var l = false;
        for (var u in Ue) l || (l = true, L("still waiting on run dependencies:")), L(`dependency: ${u}`);
        l && L("(end of list)");
      }, 1e4), (_b3 = gt.unref) == null ? void 0 : _b3.call(gt));
    }, nn = [], Un = async (s, l) => {
      typeof Browser < "u" && Browser.init();
      for (var u of nn) if (u.canHandle(l)) return x(u.handle.constructor.name === "AsyncFunction", "Filesystem plugin handlers must be async functions (See #24914)"), u.handle(s, l);
      return s;
    }, Fn = async (s, l, u, p, y, _, P, N) => {
      var U = l ? fn.resolve(at.join2(s, l)) : s, ne = Fe(`cp ${U}`);
      qt(ne);
      try {
        var we = u;
        typeof u == "string" && (we = await B(u)), we = await Un(we, U), N == null ? void 0 : N(), _ || te(s, l, we, p, y, P);
      } finally {
        Rt(ne);
      }
    }, an = (s, l, u, p, y, _, P, N, U, ne) => {
      Fn(s, l, u, p, y, N, U, ne).then(_).catch(P);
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
          super(Ne ? Oi(s) : "");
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
        l.follow_mount ?? (l.follow_mount = true), at.isAbs(s) || (s = m.cwd() + "/" + s);
        e: for (var u = 0; u < 40; u++) {
          for (var p = s.split("/").filter((ne) => !!ne), y = m.root, _ = "/", P = 0; P < p.length; P++) {
            var N = P === p.length - 1;
            if (N && l.parent) break;
            if (p[P] !== ".") {
              if (p[P] === "..") {
                if (_ = at.dirname(_), m.isRoot(y)) {
                  s = _ + "/" + p.slice(P + 1).join("/"), u--;
                  continue e;
                } else y = y.parent;
                continue;
              }
              _ = at.join2(_, p[P]);
              try {
                y = m.lookupNode(y, p[P]);
              } catch (ne) {
                if ((ne == null ? void 0 : ne.errno) === 44 && N && l.noent_okay) return {
                  path: _
                };
                throw ne;
              }
              if (m.isMountpoint(y) && (!N || l.follow_mount) && (y = y.mounted.root), m.isLink(y.mode) && (!N || l.follow)) {
                if (!y.node_ops.readlink) throw new m.ErrnoError(52);
                var U = y.node_ops.readlink(y);
                at.isAbs(U) || (U = at.dirname(_) + "/" + U), s = U + "/" + p.slice(P + 1).join("/");
                continue e;
              }
            }
          }
          return {
            path: _,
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
          var _ = y.name;
          if (y.parent.id === s.id && _ === l) return y;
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
        } catch (_) {
          return _.errno;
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
        typeof s == "function" && (l = s, s = false), m.syncFSRequests++, m.syncFSRequests > 1 && L(`warning: ${m.syncFSRequests} FS.syncfs operations in flight at once, probably just doing extra work`);
        var u = m.getMounts(m.root.mount), p = 0;
        function y(N) {
          return x(m.syncFSRequests > 0), m.syncFSRequests--, l(N);
        }
        function _(N) {
          if (N) return _.errored ? void 0 : (_.errored = true, y(N));
          ++p >= u.length && y(null);
        }
        for (var P of u) P.type.syncfs ? P.type.syncfs(P, s, _) : _(null);
      },
      mount(s, l, u) {
        if (typeof s == "string") throw s;
        var p = u === "/", y = !u, _;
        if (p && m.root) throw new m.ErrnoError(10);
        if (!p && !y) {
          var P = m.lookupPath(u, {
            follow_mount: false
          });
          if (u = P.path, _ = P.node, m.isMountpoint(_)) throw new m.ErrnoError(10);
          if (!m.isDir(_.mode)) throw new m.ErrnoError(54);
        }
        var N = {
          type: s,
          opts: l,
          mountpoint: u,
          mounts: []
        }, U = s.mount(N);
        return U.mount = N, N.root = U, p ? m.root = U : _ && (_.mounted = N, _.mount && _.mount.mounts.push(N)), U;
      },
      unmount(s) {
        var l = m.lookupPath(s, {
          follow_mount: false
        });
        if (!m.isMountpoint(l.node)) throw new m.ErrnoError(28);
        var u = l.node, p = u.mounted, y = m.getMounts(p);
        for (var [_, P] of Object.entries(m.nameTable)) for (; P; ) {
          var N = P.name_next;
          y.includes(P.mount) && m.destroyNode(P), P = N;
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
        }), y = p.node, _ = at.basename(s);
        if (!_) throw new m.ErrnoError(28);
        if (_ === "." || _ === "..") throw new m.ErrnoError(20);
        var P = m.mayCreate(y, _);
        if (P) throw new m.ErrnoError(P);
        if (!y.node_ops.mknod) throw new m.ErrnoError(63);
        return y.node_ops.mknod(y, _, l, u);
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
          (p || at.isAbs(s)) && (p += "/"), p += y;
          try {
            m.mkdir(p, l);
          } catch (_) {
            if (_.errno != 20) throw _;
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
        var y = at.basename(l), _ = m.mayCreate(p, y);
        if (_) throw new m.ErrnoError(_);
        if (!p.node_ops.symlink) throw new m.ErrnoError(63);
        return p.node_ops.symlink(p, y, s);
      },
      rename(s, l) {
        var u = at.dirname(s), p = at.dirname(l), y = at.basename(s), _ = at.basename(l), P, N, U;
        if (P = m.lookupPath(s, {
          parent: true
        }), N = P.node, P = m.lookupPath(l, {
          parent: true
        }), U = P.node, !N || !U) throw new m.ErrnoError(44);
        if (N.mount !== U.mount) throw new m.ErrnoError(75);
        var ne = m.lookupNode(N, y), we = fn.relative(s, p);
        if (we.charAt(0) !== ".") throw new m.ErrnoError(28);
        if (we = fn.relative(l, u), we.charAt(0) !== ".") throw new m.ErrnoError(55);
        var Re;
        try {
          Re = m.lookupNode(U, _);
        } catch {
        }
        if (ne !== Re) {
          var Ce = m.isDir(ne.mode), be = m.mayDelete(N, y, Ce);
          if (be) throw new m.ErrnoError(be);
          if (be = Re ? m.mayDelete(U, _, Ce) : m.mayCreate(U, _), be) throw new m.ErrnoError(be);
          if (!N.node_ops.rename) throw new m.ErrnoError(63);
          if (m.isMountpoint(ne) || Re && m.isMountpoint(Re)) throw new m.ErrnoError(10);
          if (U !== N && (be = m.nodePermissions(N, "w"), be)) throw new m.ErrnoError(be);
          m.hashRemoveNode(ne);
          try {
            N.node_ops.rename(ne, U, _), ne.parent = U;
          } catch (je) {
            throw je;
          } finally {
            m.hashAddNode(ne);
          }
        }
      },
      rmdir(s) {
        var l = m.lookupPath(s, {
          parent: true
        }), u = l.node, p = at.basename(s), y = m.lookupNode(u, p), _ = m.mayDelete(u, p, true);
        if (_) throw new m.ErrnoError(_);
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
        var p = at.basename(s), y = m.lookupNode(u, p), _ = m.mayDelete(u, p, false);
        if (_) throw new m.ErrnoError(_);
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
          var _ = m.lookupPath(s, {
            follow: !p
          });
          y = _.node;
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
        }), y = p.node, _ = m.checkOpExists(y.node_ops.setattr, 63);
        _(y, {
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
          var _ = m.lookupPath(s, {
            follow: !(l & 131072),
            noent_okay: true
          });
          p = _.node, s = _.path;
        }
        var P = false;
        if (l & 64) if (p) {
          if (l & 128) throw new m.ErrnoError(20);
        } else {
          if (y) throw new m.ErrnoError(31);
          p = m.mknod(s, u | 511, 0), P = true;
        }
        if (!p) throw new m.ErrnoError(44);
        if (m.isChrdev(p.mode) && (l &= -513), l & 65536 && !m.isDir(p.mode)) throw new m.ErrnoError(54);
        if (!P) {
          var N = m.mayOpen(p, l);
          if (N) throw new m.ErrnoError(N);
        }
        l & 512 && !P && m.truncate(p, 0), l &= -131713;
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
        return U.stream_ops.open && U.stream_ops.open(U), P && m.chmod(p, u & 511), U;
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
        var _ = typeof y < "u";
        if (!_) y = s.position;
        else if (!s.seekable) throw new m.ErrnoError(70);
        var P = s.stream_ops.read(s, l, u, p, y);
        return _ || (s.position += P), P;
      },
      write(s, l, u, p, y, _) {
        if (x(u >= 0), x(l.subarray, "FS.write expects a TypedArray"), p < 0 || y < 0) throw new m.ErrnoError(28);
        if (m.isClosed(s)) throw new m.ErrnoError(8);
        if (!(s.flags & 2097155)) throw new m.ErrnoError(8);
        if (m.isDir(s.node.mode)) throw new m.ErrnoError(31);
        if (!s.stream_ops.write) throw new m.ErrnoError(28);
        s.seekable && s.flags & 1024 && m.llseek(s, 0, 2);
        var P = typeof y < "u";
        if (!P) y = s.position;
        else if (!s.seekable) throw new m.ErrnoError(70);
        var N = s.stream_ops.write(s, l, u, p, y, _);
        return P || (s.position += N), N;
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
        l.flags = l.flags || 0, l.encoding = l.encoding || "binary", l.encoding !== "utf8" && l.encoding !== "binary" && W(`Invalid encoding type "${l.encoding}"`);
        var u = m.open(s, l.flags), p = m.stat(s), y = p.size, _ = new Uint8Array(y);
        return m.read(u, _, 0, y, 0), l.encoding === "utf8" && (_ = yt(_)), m.close(u), _;
      },
      writeFile(s, l, u = {}) {
        u.flags = u.flags || 577;
        var p = m.open(s, u.flags, u.mode);
        l = en(l), m.write(p, l, 0, l.byteLength, void 0, u.canOwn), m.close(p);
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
          write: (p, y, _, P, N) => P,
          llseek: () => 0
        }), m.mkdev("/dev/null", m.makedev(1, 3)), Sn.register(m.makedev(5, 0), Sn.default_tty_ops), Sn.register(m.makedev(6, 0), Sn.default_tty1_ops), m.mkdev("/dev/tty", m.makedev(5, 0)), m.mkdev("/dev/tty1", m.makedev(6, 0));
        var s = new Uint8Array(1024), l = 0, u = () => (l === 0 && (sn(s), l = s.byteLength), s[--l]);
        m.createDevice("/dev", "random", u), m.createDevice("/dev", "urandom", u), m.mkdir("/dev/shm"), m.mkdir("/dev/shm/tmp");
      },
      createSpecialDirectories() {
        m.mkdir("/proc");
        var s = m.mkdir("/proc/self");
        m.mkdir("/proc/self/fd"), m.mount({
          mount() {
            var l = m.createNode(s, "fd", 16895, 73);
            return l.stream_ops = {
              llseek: Me.stream_ops.llseek
            }, l.node_ops = {
              lookup(u, p) {
                var y = +p, _ = m.getStreamChecked(y), P = {
                  parent: null,
                  mount: {
                    mountpoint: "fake"
                  },
                  node_ops: {
                    readlink: () => _.path
                  },
                  id: y + 1
                };
                return P.parent = P, P;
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
        var p = m.open("/dev/stdin", 0), y = m.open("/dev/stdout", 1), _ = m.open("/dev/stderr", 1);
        x(p.fd === 0, `invalid handle for stdin (${p.fd})`), x(y.fd === 1, `invalid handle for stdout (${y.fd})`), x(_.fd === 2, `invalid handle for stderr (${_.fd})`);
      },
      staticInit() {
        m.nameTable = new Array(4096), m.mount(Me, {}, "/"), m.createDefaultDirectories(), m.createDefaultDevices(), m.createSpecialDirectories(), m.filesystems = {
          MEMFS: Me
        };
      },
      init(s, l, u) {
        x(!m.initialized, "FS.init was previously called. If you want to initialize later with custom parameters, remove any earlier calls (note that one is automatically added to the generated code)"), m.initialized = true, s ?? (s = t.stdin), l ?? (l = t.stdout), u ?? (u = t.stderr), m.createStandardStreams(s, l, u);
      },
      quit() {
        m.initialized = false, Wo(0);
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
          p.parentExists = true, p.parentPath = u.path, p.parentObject = u.node, p.name = at.basename(s), u = m.lookupPath(s, {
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
          var _ = y.pop();
          if (_) {
            var P = at.join2(s, _);
            try {
              m.mkdir(P);
            } catch (N) {
              if (N.errno != 20) throw N;
            }
            s = P;
          }
        }
        return P;
      },
      createFile(s, l, u, p, y) {
        var _ = at.join2(typeof s == "string" ? s : m.getPath(s), l), P = tn(p, y);
        return m.create(_, P);
      },
      createDataFile(s, l, u, p, y, _) {
        var P = l;
        s && (s = typeof s == "string" ? s : m.getPath(s), P = l ? at.join2(s, l) : s);
        var N = tn(p, y), U = m.create(P, N);
        if (u) {
          u = en(u), m.chmod(U, N | 146);
          var ne = m.open(U, 577);
          m.write(ne, u, 0, u.length, 0, _), m.close(ne), m.chmod(U, N);
        }
      },
      createDevice(s, l, u, p) {
        var _a3;
        var y = at.join2(typeof s == "string" ? s : m.getPath(s), l), _ = tn(!!u, !!p);
        (_a3 = m.createDevice).major ?? (_a3.major = 64);
        var P = m.makedev(m.createDevice.major++, 0);
        return m.registerDevice(P, {
          open(N) {
            N.seekable = false;
          },
          close(N) {
            var _a4;
            ((_a4 = p == null ? void 0 : p.buffer) == null ? void 0 : _a4.length) && p(10);
          },
          read(N, U, ne, we, Re) {
            for (var Ce = 0, be = 0; be < we; be++) {
              var je;
              try {
                je = u();
              } catch {
                throw new m.ErrnoError(29);
              }
              if (je === void 0 && Ce === 0) throw new m.ErrnoError(6);
              if (je == null) break;
              Ce++, U[ne + be] = je;
            }
            return Ce && (N.node.atime = Date.now()), Ce;
          },
          write(N, U, ne, we, Re) {
            for (var Ce = 0; Ce < we; Ce++) try {
              p(U[ne + Ce]);
            } catch {
              throw new m.ErrnoError(29);
            }
            return we && (N.node.mtime = N.node.ctime = Date.now()), Ce;
          }
        }), m.mkdev(y, _, P);
      },
      forceLoadFile(s) {
        if (s.isDevice || s.isFolder || s.link || s.contents) return true;
        if (globalThis.XMLHttpRequest) W("Lazy loading should have been performed (contents set) in createLazyFile, but it was not. Lazy loading only works in web workers. Use --embed-file or --preload-file in emcc on the main thread.");
        else try {
          s.contents = k(s.url);
        } catch {
          throw new m.ErrnoError(29);
        }
      },
      createLazyFile(s, l, u, p, y) {
        class _ {
          constructor() {
            __publicField(this, "lengthKnown", false);
            __publicField(this, "chunks", []);
          }
          get(Ce) {
            if (!(Ce > this.length - 1 || Ce < 0)) {
              var be = Ce % this.chunkSize, je = Ce / this.chunkSize | 0;
              return this.getter(je)[be];
            }
          }
          setDataGetter(Ce) {
            this.getter = Ce;
          }
          cacheLength() {
            var Ce = new XMLHttpRequest();
            Ce.open("HEAD", u, false), Ce.send(null), Ce.status >= 200 && Ce.status < 300 || Ce.status === 304 || W("Couldn't load " + u + ". Status: " + Ce.status);
            var be = Number(Ce.getResponseHeader("Content-length")), je, ct = (je = Ce.getResponseHeader("Accept-Ranges")) && je === "bytes", Pt = (je = Ce.getResponseHeader("Content-Encoding")) && je === "gzip", bt = 1024 * 1024;
            ct || (bt = be);
            var Lt = (on, En) => {
              on > En && W("invalid range (" + on + ", " + En + ") or no bytes requested!"), En > be - 1 && W("only " + be + " bytes available! programmer error!");
              var Yt = new XMLHttpRequest();
              return Yt.open("GET", u, false), be !== bt && Yt.setRequestHeader("Range", "bytes=" + on + "-" + En), Yt.responseType = "arraybuffer", Yt.overrideMimeType && Yt.overrideMimeType("text/plain; charset=x-user-defined"), Yt.send(null), Yt.status >= 200 && Yt.status < 300 || Yt.status === 304 || W("Couldn't load " + u + ". Status: " + Yt.status), Yt.response !== void 0 ? new Uint8Array(Yt.response || []) : On(Yt.responseText || "");
            }, zt = this;
            zt.setDataGetter((on) => {
              var En = on * bt, Yt = (on + 1) * bt - 1;
              return Yt = Math.min(Yt, be - 1), typeof zt.chunks[on] > "u" && (zt.chunks[on] = Lt(En, Yt)), typeof zt.chunks[on] > "u" && W("doXHR failed!"), zt.chunks[on];
            }), (Pt || !be) && (bt = be = 1, be = this.getter(0).length, bt = be, T("LazyFiles on gzip forces download of the whole file when length is accessed")), this._length = be, this._chunkSize = bt, this.lengthKnown = true;
          }
          get length() {
            return this.lengthKnown || this.cacheLength(), this._length;
          }
          get chunkSize() {
            return this.lengthKnown || this.cacheLength(), this._chunkSize;
          }
        }
        if (globalThis.XMLHttpRequest) {
          i || W("Cannot do synchronous binary XHRs outside webworkers in modern browsers. Use --embed-file or --preload-file in emcc");
          var P = new _(), N = {
            isDevice: false,
            contents: P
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
        for (const [Re, Ce] of Object.entries(U.stream_ops)) ne[Re] = (...be) => (m.forceLoadFile(U), Ce(...be));
        function we(Re, Ce, be, je, ct) {
          var Pt = Re.node.contents;
          if (ct >= Pt.length) return 0;
          var bt = Math.min(Pt.length - ct, je);
          if (x(bt >= 0), Pt.slice) for (var Lt = 0; Lt < bt; Lt++) Ce[be + Lt] = Pt[ct + Lt];
          else for (var Lt = 0; Lt < bt; Lt++) Ce[be + Lt] = Pt.get(ct + Lt);
          return bt;
        }
        return ne.read = (Re, Ce, be, je, ct) => (m.forceLoadFile(U), we(Re, Ce, be, je, ct)), ne.mmap = (Re, Ce, be, je, ct) => {
          m.forceLoadFile(U);
          var Pt = wt();
          if (!Pt) throw new m.ErrnoError(48);
          return we(Re, qe, Pt, Ce, be), {
            ptr: Pt,
            allocated: true
          };
        }, U.stream_ops = ne, U;
      }
    }, dt = {
      calculateAt(s, l, u) {
        if (at.isAbs(l)) return l;
        var p;
        if (s === -100) p = m.cwd();
        else {
          var y = dt.getStreamFromFD(s);
          p = y.path;
        }
        if (l.length == 0) {
          if (!u) throw new m.ErrnoError(44);
          return p;
        }
        return p + "/" + l;
      },
      writeStat(s, l) {
        V[s >> 2] = l.dev, V[s + 4 >> 2] = l.mode, V[s + 8 >> 2] = l.nlink, V[s + 12 >> 2] = l.uid, V[s + 16 >> 2] = l.gid, V[s + 20 >> 2] = l.rdev, Ze[s + 24 >> 3] = BigInt(l.size), Be[s + 32 >> 2] = 4096, Be[s + 36 >> 2] = l.blocks;
        var u = l.atime.getTime(), p = l.mtime.getTime(), y = l.ctime.getTime();
        return Ze[s + 40 >> 3] = BigInt(Math.floor(u / 1e3)), V[s + 48 >> 2] = u % 1e3 * 1e3 * 1e3, Ze[s + 56 >> 3] = BigInt(Math.floor(p / 1e3)), V[s + 64 >> 2] = p % 1e3 * 1e3 * 1e3, Ze[s + 72 >> 3] = BigInt(Math.floor(y / 1e3)), V[s + 80 >> 2] = y % 1e3 * 1e3 * 1e3, Ze[s + 88 >> 3] = BigInt(l.ino), 0;
      },
      writeStatFs(s, l) {
        V[s + 4 >> 2] = l.bsize, V[s + 60 >> 2] = l.bsize, Ze[s + 8 >> 3] = BigInt(l.blocks), Ze[s + 16 >> 3] = BigInt(l.bfree), Ze[s + 24 >> 3] = BigInt(l.bavail), Ze[s + 32 >> 3] = BigInt(l.files), Ze[s + 40 >> 3] = BigInt(l.ffree), V[s + 48 >> 2] = l.fsid, V[s + 64 >> 2] = l.flags, V[s + 56 >> 2] = l.namelen;
      },
      doMsync(s, l, u, p, y) {
        if (!m.isFile(l.node.mode)) throw new m.ErrnoError(43);
        if (p & 2) return 0;
        var _ = Xe.slice(s, s + u);
        m.msync(l, _, y, u, p);
      },
      getStreamFromFD(s) {
        var l = m.getStreamChecked(s);
        return l;
      },
      varargs: void 0,
      getStr(s) {
        var l = Ut(s);
        return l;
      }
    };
    function ar(s, l, u) {
      dt.varargs = u;
      try {
        var p = dt.getStreamFromFD(s);
        switch (l) {
          case 0: {
            var y = rn();
            if (y < 0) return -28;
            for (; m.streams[y]; ) y++;
            var _;
            return _ = m.dupStream(p, y), _.fd;
          }
          case 1:
          case 2:
            return 0;
          case 3:
            return p.flags;
          case 4: {
            var y = rn();
            return p.flags |= y, 0;
          }
          case 12: {
            var y = yn(), P = 0;
            return Oe[y + P >> 1] = 2, 0;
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
      dt.varargs = u;
      try {
        var p = dt.getStreamFromFD(s);
        switch (l) {
          case 21509:
            return p.tty ? 0 : -59;
          case 21505: {
            if (!p.tty) return -59;
            if (p.tty.ops.ioctl_tcgets) {
              var y = p.tty.ops.ioctl_tcgets(p), _ = yn();
              Be[_ >> 2] = y.c_iflag || 0, Be[_ + 4 >> 2] = y.c_oflag || 0, Be[_ + 8 >> 2] = y.c_cflag || 0, Be[_ + 12 >> 2] = y.c_lflag || 0;
              for (var P = 0; P < 32; P++) qe[_ + P + 17] = y.c_cc[P] || 0;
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
              for (var _ = yn(), N = Be[_ >> 2], U = Be[_ + 4 >> 2], ne = Be[_ + 8 >> 2], we = Be[_ + 12 >> 2], Re = [], P = 0; P < 32; P++) Re.push(qe[_ + P + 17]);
              return p.tty.ops.ioctl_tcsets(p.tty, l, {
                c_iflag: N,
                c_oflag: U,
                c_cflag: ne,
                c_lflag: we,
                c_cc: Re
              });
            }
            return 0;
          }
          case 21519: {
            if (!p.tty) return -59;
            var _ = yn();
            return Be[_ >> 2] = 0, 0;
          }
          case 21520:
            return p.tty ? -28 : -59;
          case 21537:
          case 21531: {
            var _ = yn();
            return m.ioctl(p, l, _);
          }
          case 21523: {
            if (!p.tty) return -59;
            if (p.tty.ops.ioctl_tiocgwinsz) {
              var Ce = p.tty.ops.ioctl_tiocgwinsz(p.tty), _ = yn();
              Oe[_ >> 1] = Ce[0], Oe[_ + 2 >> 1] = Ce[1];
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
      } catch (be) {
        if (typeof m > "u" || be.name !== "ErrnoError") throw be;
        return -be.errno;
      }
    }
    function kn(s, l, u, p) {
      dt.varargs = p;
      try {
        l = dt.getStr(l), l = dt.calculateAt(s, l);
        var y = p ? rn() : 0;
        return m.open(l, u, y).fd;
      } catch (_) {
        if (typeof m > "u" || _.name !== "ErrnoError") throw _;
        return -_.errno;
      }
    }
    var Dr = () => W("native code called abort()"), F = (s) => {
      for (var l = ""; ; ) {
        var u = Xe[s++];
        if (!u) return l;
        l += String.fromCharCode(u);
      }
    }, me = {}, ze = {}, rt = {}, St = class extends Error {
      constructor(l) {
        super(l), this.name = "BindingError";
      }
    }, De = (s) => {
      throw new St(s);
    };
    function pn(s, l, u = {}) {
      var p = l.name;
      if (s || De(`type "${p}" must have a positive integer typeid pointer`), ze.hasOwnProperty(s)) {
        if (u.ignoreDuplicateRegistrations) return;
        De(`Cannot register type '${p}' twice`);
      }
      if (ze[s] = l, delete rt[s], me.hasOwnProperty(s)) {
        var y = me[s];
        delete me[s], y.forEach((_) => _());
      }
    }
    function lt(s, l, u = {}) {
      return pn(s, l, u);
    }
    var Vt = (s, l, u) => {
      switch (l) {
        case 1:
          return u ? (p) => qe[p] : (p) => Xe[p];
        case 2:
          return u ? (p) => Oe[p >> 1] : (p) => ie[p >> 1];
        case 4:
          return u ? (p) => Be[p >> 2] : (p) => V[p >> 2];
        case 8:
          return u ? (p) => Ze[p >> 3] : (p) => $e[p >> 3];
        default:
          throw new TypeError(`invalid integer width (${l}): ${s}`);
      }
    }, kt = (s) => {
      if (s === null) return "null";
      var l = typeof s;
      return l === "object" || l === "array" || l === "function" ? s.toString() : "" + s;
    }, ln = (s, l, u, p) => {
      if (l < u || l > p) throw new TypeError(`Passing a number "${kt(l)}" from JS side to C/C++ side to an argument of type "${s}", which is outside the valid range [${u}, ${p}]!`);
    }, nr = (s, l, u, p, y) => {
      l = F(l);
      const _ = p === 0n;
      let P = (N) => N;
      if (_) {
        const N = u * 8;
        P = (U) => BigInt.asUintN(N, U), y = P(y);
      }
      lt(s, {
        name: l,
        fromWireType: P,
        toWireType: (N, U) => {
          if (typeof U == "number") U = BigInt(U);
          else if (typeof U != "bigint") throw new TypeError(`Cannot convert "${kt(U)}" to ${l}`);
          return ln(l, U, p, y), U;
        },
        readValueFromPointer: Vt(l, u, !_),
        destructorFunction: null
      });
    }, Ve = (s, l, u, p) => {
      l = F(l), lt(s, {
        name: l,
        fromWireType: function(y) {
          return !!y;
        },
        toWireType: function(y, _) {
          return _ ? u : p;
        },
        readValueFromPointer: function(y) {
          return this.fromWireType(Xe[y]);
        },
        destructorFunction: null
      });
    }, We = (s) => ({
      count: s.count,
      deleteScheduled: s.deleteScheduled,
      preservePointerOnDelete: s.preservePointerOnDelete,
      ptr: s.ptr,
      ptrType: s.ptrType,
      smartPtr: s.smartPtr,
      smartPtrType: s.smartPtrType
    }), ft = (s) => {
      function l(u) {
        return u.$$.ptrType.registeredClass.name;
      }
      De(l(s) + " instance already deleted");
    }, mn = false, cn = (s) => {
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
    }, ei = {}, Ur = {}, _s = (s, l) => {
      for (l === void 0 && De("ptr should not be undefined"); s.baseClass; ) l = s.upcast(l), s = s.baseClass;
      return l;
    }, Ss = (s, l) => (l = _s(s, l), Ur[l]), Lo = class extends Error {
      constructor(l) {
        super(l), this.name = "InternalError";
      }
    }, ti = (s) => {
      throw new Lo(s);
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
    function ks(s) {
      var l = this.getPointee(s);
      if (!l) return this.destructor(s), null;
      var u = Ss(this.registeredClass, l);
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
      var _ = this.registeredClass.getActualType(l), P = ei[_];
      if (!P) return y.call(this);
      var N;
      this.isConst ? N = P.constPointerType : N = P.pointerType;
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
        }, _ = u.ptrType.registeredClass, P = new Error(`Embind found a leaked C++ instance ${_.name} <${He(u.ptr)}>.
We'll free it automatically in this case, but this functionality is not reliable across various environments.
Make sure to invoke .delete() manually once you're done with the instance instead.
Originally allocated`);
        "captureStackTrace" in Error && Error.captureStackTrace(P, ks), y.leakWarning = P.stack.replace(/^Error: /, ""), mn.register(l, y, l);
      }
      return l;
    }, cn = (l) => mn.unregister(l), Br(s)) : (Br = (l) => l, s), gf = () => {
      let s = xs.prototype;
      Object.assign(s, {
        isAliasOf(u) {
          if (!(this instanceof xs) || !(u instanceof xs)) return false;
          var p = this.$$.ptrType.registeredClass, y = this.$$.ptr;
          u.$$ = u.$$;
          for (var _ = u.$$.ptrType.registeredClass, P = u.$$.ptr; p.baseClass; ) y = p.upcast(y), p = p.baseClass;
          for (; _.baseClass; ) P = _.upcast(P), _ = _.baseClass;
          return p === _ && y === P;
        },
        clone() {
          if (this.$$.ptr || ft(this), this.$$.preservePointerOnDelete) return this.$$.count.value += 1, this;
          var u = Br(Object.create(Object.getPrototypeOf(this), {
            $$: {
              value: We(this.$$)
            }
          }));
          return u.$$.count.value += 1, u.$$.deleteScheduled = false, u;
        },
        delete() {
          this.$$.ptr || ft(this), this.$$.deleteScheduled && !this.$$.preservePointerOnDelete && De("Object already scheduled for deletion"), cn(this), Bn(this.$$), this.$$.preservePointerOnDelete || (this.$$.smartPtr = void 0, this.$$.ptr = void 0);
        },
        isDeleted() {
          return !this.$$.ptr;
        },
        deleteLater() {
          return this.$$.ptr || ft(this), this.$$.deleteScheduled && !this.$$.preservePointerOnDelete && De("Object already scheduled for deletion"), this.$$.deleteScheduled = true, this;
        }
      });
      const l = Symbol.dispose;
      l && (s[l] = s.delete);
    };
    function xs() {
    }
    var Ts = (s, l) => Object.defineProperty(l, "name", {
      value: s
    }), jl = (s, l, u) => {
      if (s[l].overloadTable === void 0) {
        var p = s[l];
        s[l] = function(...y) {
          return s[l].overloadTable.hasOwnProperty(y.length) || De(`Function '${u}' called with an invalid number of arguments (${y.length}) - expects one of (${s[l].overloadTable})!`), s[l].overloadTable[y.length].apply(this, y);
        }, s[l].overloadTable = [], s[l].overloadTable[p.argCount] = p;
      }
    }, Ni = (s, l, u) => {
      t.hasOwnProperty(s) ? ((u === void 0 || t[s].overloadTable !== void 0 && t[s].overloadTable[u] !== void 0) && De(`Cannot register public name '${s}' twice`), jl(t, s, s), t[s].overloadTable.hasOwnProperty(u) && De(`Cannot register multiple overloads of a function with the same number of arguments (${u})!`), t[s].overloadTable[u] = l) : (t[s] = l, t[s].argCount = u);
    }, vf = 48, yf = 57, wf = (s) => {
      x(typeof s == "string"), s = s.replace(/[^a-zA-Z0-9_]/g, "$");
      var l = s.charCodeAt(0);
      return l >= vf && l <= yf ? `_${s}` : s;
    };
    function bf(s, l, u, p, y, _, P, N) {
      this.name = s, this.constructor = l, this.instancePrototype = u, this.rawDestructor = p, this.baseClass = y, this.getActualType = _, this.upcast = P, this.downcast = N, this.pureVirtualFunctions = [];
    }
    var Es = (s, l, u) => {
      for (; l !== u; ) l.upcast || De(`Expected null or instance of ${u.name}, got an instance of ${l.name}`), s = l.upcast(s), l = l.baseClass;
      return s;
    };
    function _f(s, l) {
      if (l === null) return this.isReference && De(`null is not a valid ${this.name}`), 0;
      l.$$ || De(`Cannot pass "${kt(l)}" as a ${this.name}`), l.$$.ptr || De(`Cannot pass deleted object as a pointer of type ${this.name}`);
      var u = l.$$.ptrType.registeredClass, p = Es(l.$$.ptr, u, this.registeredClass);
      return p;
    }
    function Sf(s, l) {
      var u;
      if (l === null) return this.isReference && De(`null is not a valid ${this.name}`), this.isSmartPointer ? (u = this.rawConstructor(), s !== null && s.push(this.rawDestructor, u), u) : 0;
      (!l || !l.$$) && De(`Cannot pass "${kt(l)}" as a ${this.name}`), l.$$.ptr || De(`Cannot pass deleted object as a pointer of type ${this.name}`), !this.isConst && l.$$.ptrType.isConst && De(`Cannot convert argument of type ${l.$$.smartPtrType ? l.$$.smartPtrType.name : l.$$.ptrType.name} to parameter type ${this.name}`);
      var p = l.$$.ptrType.registeredClass;
      if (u = Es(l.$$.ptr, p, this.registeredClass), this.isSmartPointer) switch (l.$$.smartPtr === void 0 && De("Passing raw pointer to smart pointer is illegal"), this.sharingPolicy) {
        case 0:
          l.$$.smartPtrType === this ? u = l.$$.smartPtr : De(`Cannot convert argument of type ${l.$$.smartPtrType ? l.$$.smartPtrType.name : l.$$.ptrType.name} to parameter type ${this.name}`);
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
          De("Unsupported sharing policy");
      }
      return u;
    }
    function kf(s, l) {
      if (l === null) return this.isReference && De(`null is not a valid ${this.name}`), 0;
      l.$$ || De(`Cannot pass "${kt(l)}" as a ${this.name}`), l.$$.ptr || De(`Cannot pass deleted object as a pointer of type ${this.name}`), l.$$.ptrType.isConst && De(`Cannot convert argument of type ${l.$$.ptrType.name} to parameter type ${this.name}`);
      var u = l.$$.ptrType.registeredClass, p = Es(l.$$.ptr, u, this.registeredClass);
      return p;
    }
    function As(s) {
      return this.fromWireType(V[s >> 2]);
    }
    var xf = () => {
      Object.assign(Ps.prototype, {
        getPointee(s) {
          return this.rawGetPointee && (s = this.rawGetPointee(s)), s;
        },
        destructor(s) {
          var _a3;
          (_a3 = this.rawDestructor) == null ? void 0 : _a3.call(this, s);
        },
        readValueFromPointer: As,
        fromWireType: ks
      });
    };
    function Ps(s, l, u, p, y, _, P, N, U, ne, we) {
      this.name = s, this.registeredClass = l, this.isReference = u, this.isConst = p, this.isSmartPointer = y, this.pointeeType = _, this.sharingPolicy = P, this.rawGetPointee = N, this.rawConstructor = U, this.rawShare = ne, this.rawDestructor = we, !y && l.baseClass === void 0 ? p ? (this.toWireType = _f, this.destructorFunction = null) : (this.toWireType = kf, this.destructorFunction = null) : this.toWireType = Sf;
    }
    var ql = (s, l, u) => {
      t.hasOwnProperty(s) || ti("Replacing nonexistent public symbol"), t[s].overloadTable !== void 0 && u !== void 0 ? t[s].overloadTable[u] = l : (t[s] = l, t[s].argCount = u);
    }, Xl = [], Tf = (s) => {
      var l = Xl[s];
      return l || (Xl[s] = l = Ho.get(s)), x(Ho.get(s) == l, "JavaScript-side Wasm function table mirror is out of date!"), l;
    }, lr = (s, l, u = false) => {
      x(!u, "Async bindings are only supported with JSPI."), s = F(s);
      function p() {
        var _ = Tf(l);
        return _;
      }
      var y = p();
      return typeof y != "function" && De(`unknown function pointer with signature ${s}: ${l}`), y;
    };
    class Ef extends Error {
    }
    var Gl = (s) => {
      var l = sc(s), u = F(l);
      return wr(l), u;
    }, ni = (s, l) => {
      var u = [], p = {};
      function y(_) {
        if (!p[_] && !ze[_]) {
          if (rt[_]) {
            rt[_].forEach(y);
            return;
          }
          u.push(_), p[_] = true;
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
        for (var ne = 0; ne < s.length; ++ne) lt(s[ne], U[ne]);
      }
      var y = new Array(l.length), _ = [], P = 0;
      for (let [N, U] of l.entries()) ze.hasOwnProperty(U) ? y[N] = ze[U] : (_.push(U), me.hasOwnProperty(U) || (me[U] = []), me[U].push(() => {
        y[N] = ze[U], ++P, P === _.length && p(y);
      }));
      _.length === 0 && p(y);
    }, Af = (s, l, u, p, y, _, P, N, U, ne, we, Re, Ce) => {
      we = F(we), _ = lr(y, _), N && (N = lr(P, N)), ne && (ne = lr(U, ne)), Ce = lr(Re, Ce);
      var be = wf(we);
      Ni(be, function() {
        ni(`Cannot construct ${we} due to unbound types`, [
          p
        ]);
      }), cr([
        s,
        l,
        u
      ], p ? [
        p
      ] : [], (je) => {
        var _a3;
        je = je[0];
        var ct, Pt;
        p ? (ct = je.registeredClass, Pt = ct.instancePrototype) : Pt = xs.prototype;
        var bt = Ts(we, function(...ii) {
          if (Object.getPrototypeOf(this) !== Lt) throw new St(`Use 'new' to construct ${we}`);
          if (zt.constructor_body === void 0) throw new St(`${we} has no accessible constructor`);
          var Di = zt.constructor_body[ii.length];
          if (Di === void 0) throw new St(`Tried to invoke ctor of ${we} with invalid number of parameters (${ii.length}) - expected (${Object.keys(zt.constructor_body).toString()}) parameters instead!`);
          return Di.apply(this, ii);
        }), Lt = Object.create(Pt, {
          constructor: {
            value: bt
          }
        });
        bt.prototype = Lt;
        var zt = new bf(we, bt, Lt, Ce, ct, _, N, ne);
        zt.baseClass && ((_a3 = zt.baseClass).__derivedClasses ?? (_a3.__derivedClasses = []), zt.baseClass.__derivedClasses.push(zt));
        var on = new Ps(we, zt, true, false, false), En = new Ps(we + "*", zt, false, false, false), Yt = new Ps(we + " const*", zt, false, true, false);
        return ei[s] = {
          pointerType: En,
          constPointerType: Yt
        }, ql(be, bt), [
          on,
          En,
          Yt
        ];
      });
    }, Oo = (s, l) => {
      for (var u = [], p = 0; p < s; p++) u.push(V[l + p * 4 >> 2]);
      return u;
    }, Fo = (s) => {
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
        var _ = l == u ? l : `${l} to ${u}`;
        y(`function ${p} called with ${s} arguments, expected ${_}`);
      }
    }
    function Mf(s, l, u, p) {
      var y = Kl(s), _ = s.length - 2, P = [], N = [
        "fn"
      ];
      l && N.push("thisWired");
      for (var U = 0; U < _; ++U) P.push(`arg${U}`), N.push(`arg${U}Wired`);
      P = P.join(","), N = N.join(",");
      var ne = `return function (${P}) {
`;
      ne += `checkArgCount(arguments.length, minArgs, maxArgs, humanName, throwBindingError);
`, y && (ne += `var destructors = [];
`);
      var we = y ? "destructors" : "null", Re = [
        "humanName",
        "throwBindingError",
        "invoker",
        "fn",
        "runDestructors",
        "fromRetWire",
        "toClassParamWire"
      ];
      l && (ne += `var thisWired = toClassParamWire(${we}, this);
`);
      for (var U = 0; U < _; ++U) {
        var Ce = `toArg${U}Wire`;
        ne += `var arg${U}Wired = ${Ce}(${we}, arg${U});
`, Re.push(Ce);
      }
      if (ne += (u || p ? "var rv = " : "") + `invoker(${N});
`, y) ne += `runDestructors(destructors);
`;
      else for (var U = l ? 1 : 2; U < s.length; ++U) {
        var be = U === 1 ? "thisWired" : "arg" + (U - 2) + "Wired";
        s[U].destructorFunction !== null && (ne += `${be}_dtor(${be});
`, Re.push(`${be}_dtor`));
      }
      return u && (ne += `var ret = fromRetWire(rv);
return ret;
`), ne += `}
`, Re.push("checkArgCount", "minArgs", "maxArgs"), ne = `if (arguments.length !== ${Re.length}){ throw new Error(humanName + "Expected ${Re.length} closure arguments " + arguments.length + " given."); }
${ne}`, new Function(Re, ne);
    }
    function Cf(s) {
      for (var l = s.length - 2, u = s.length - 1; u >= 2 && s[u].optional; --u) l--;
      return l;
    }
    function No(s, l, u, p, y, _) {
      var P = l.length;
      P < 2 && De("argTypes array size mismatch! Must at least get return value and 'this' types!"), x(!_, "Async bindings are only supported with JSPI.");
      for (var N = l[1] !== null && u !== null, U = Kl(l), ne = !l[0].isVoid, we = P - 2, Re = Cf(l), Ce = l[0], be = l[1], je = [
        s,
        De,
        p,
        y,
        Fo,
        Ce.fromWireType.bind(Ce),
        be == null ? void 0 : be.toWireType.bind(be)
      ], ct = 2; ct < P; ++ct) {
        var Pt = l[ct];
        je.push(Pt.toWireType.bind(Pt));
      }
      if (!U) for (var ct = N ? 1 : 2; ct < l.length; ++ct) l[ct].destructorFunction !== null && je.push(l[ct].destructorFunction);
      je.push(Pf, Re, we);
      var Lt = Mf(l, N, ne, _)(...je);
      return Ts(s, Lt);
    }
    var If = (s, l, u, p, y, _) => {
      x(l > 0);
      var P = Oo(l, u);
      y = lr(p, y), cr([], [
        s
      ], (N) => {
        N = N[0];
        var U = `constructor ${N.name}`;
        if (N.registeredClass.constructor_body === void 0 && (N.registeredClass.constructor_body = []), N.registeredClass.constructor_body[l - 1] !== void 0) throw new St(`Cannot register multiple constructors with identical number of parameters (${l - 1}) for class '${N.name}'! Overload resolution is currently only performed using the parameter count, not actual type info!`);
        return N.registeredClass.constructor_body[l - 1] = () => {
          ni(`Cannot construct ${N.name} due to unbound types`, P);
        }, cr([], P, (ne) => (ne.splice(1, 0, null), N.registeredClass.constructor_body[l - 1] = No(U, ne, null, y, _), [])), [];
      });
    }, Jl = (s) => {
      s = s.trim();
      const l = s.indexOf("(");
      return l === -1 ? s : (x(s.endsWith(")"), "Parentheses for argument names should match."), s.slice(0, l));
    }, Rf = (s, l, u, p, y, _, P, N, U, ne) => {
      var we = Oo(u, p);
      l = F(l), l = Jl(l), _ = lr(y, _, U), cr([], [
        s
      ], (Re) => {
        Re = Re[0];
        var Ce = `${Re.name}.${l}`;
        l.startsWith("@@") && (l = Symbol[l.substring(2)]), N && Re.registeredClass.pureVirtualFunctions.push(l);
        function be() {
          ni(`Cannot call ${Ce} due to unbound types`, we);
        }
        var je = Re.registeredClass.instancePrototype, ct = je[l];
        return ct === void 0 || ct.overloadTable === void 0 && ct.className !== Re.name && ct.argCount === u - 2 ? (be.argCount = u - 2, be.className = Re.name, je[l] = be) : (jl(je, l, Ce), je[l].overloadTable[u - 2] = be), cr([], we, (Pt) => {
          var bt = No(Ce, Pt, Re, _, P, U);
          return je[l].overloadTable === void 0 ? (bt.argCount = u - 2, je[l] = bt) : je[l].overloadTable[u - 2] = bt, [];
        }), [];
      });
    }, Zl = (s, l, u) => (s instanceof Object || De(`${u} with invalid "this": ${s}`), s instanceof l.registeredClass.constructor || De(`${u} incompatible with "this" of type ${s.constructor.name}`), s.$$.ptr || De(`cannot call emscripten binding method ${u} on deleted object`), Es(s.$$.ptr, s.$$.ptrType.registeredClass, l.registeredClass)), Lf = (s, l, u, p, y, _, P, N, U, ne) => {
      l = F(l), y = lr(p, y), cr([], [
        s
      ], (we) => {
        we = we[0];
        var Re = `${we.name}.${l}`, Ce = {
          get() {
            ni(`Cannot access ${Re} due to unbound types`, [
              u,
              P
            ]);
          },
          enumerable: true,
          configurable: true
        };
        return U ? Ce.set = () => ni(`Cannot access ${Re} due to unbound types`, [
          u,
          P
        ]) : Ce.set = (be) => De(Re + " is a read-only property"), Object.defineProperty(we.registeredClass.instancePrototype, l, Ce), cr([], U ? [
          u,
          P
        ] : [
          u
        ], (be) => {
          var je = be[0], ct = {
            get() {
              var bt = Zl(this, we, Re + " getter");
              return je.fromWireType(y(_, bt));
            },
            enumerable: true
          };
          if (U) {
            U = lr(N, U);
            var Pt = be[1];
            ct.set = function(bt) {
              var Lt = Zl(this, we, Re + " setter"), zt = [];
              U(ne, Lt, Pt.toWireType(zt, bt)), Fo(zt);
            };
          }
          return Object.defineProperty(we.registeredClass.instancePrototype, l, ct), [];
        }), [];
      });
    }, Of = (s, l, u) => {
      s = F(s), cr([], [
        l
      ], (p) => (p = p[0], t[s] = p.fromWireType(u), []));
    }, Ql = [], jn = [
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
    ], Do = (s) => {
      s > 9 && --jn[s + 1] === 0 && (x(jn[s] !== void 0, "Decref for unallocated handle."), jn[s], jn[s] = void 0, Ql.push(s));
    }, $n = {
      toValue: (s) => (s || De(`Cannot use deleted val. handle = ${s}`), x(s === 2 || jn[s] !== void 0 && s % 2 === 0, `invalid handle: ${s}`), jn[s]),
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
            const l = Ql.pop() || jn.length;
            return jn[l] = s, jn[l + 1] = 1, l;
          }
        }
      }
    }, Ff = {
      name: "emscripten::val",
      fromWireType: (s) => {
        var l = $n.toValue(s);
        return Do(s), l;
      },
      toWireType: (s, l) => $n.toHandle(l),
      readValueFromPointer: As,
      destructorFunction: null
    }, Nf = (s) => lt(s, Ff), Uo = (s, l, u) => {
      switch (l) {
        case 1:
          return u ? function(p) {
            return this.fromWireType(qe[p]);
          } : function(p) {
            return this.fromWireType(Xe[p]);
          };
        case 2:
          return u ? function(p) {
            return this.fromWireType(Oe[p >> 1]);
          } : function(p) {
            return this.fromWireType(ie[p >> 1]);
          };
        case 4:
          return u ? function(p) {
            return this.fromWireType(Be[p >> 2]);
          } : function(p) {
            return this.fromWireType(V[p >> 2]);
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
      const _ = Df(y);
      switch (_) {
        case "object": {
          let ne = function() {
          };
          ne.values = {}, lt(s, {
            name: l,
            constructor: ne,
            valueType: _,
            fromWireType: function(we) {
              return this.constructor.values[we];
            },
            toWireType: (we, Re) => Re.value,
            readValueFromPointer: Uo(l, u, p),
            destructorFunction: null
          }), Ni(l, ne);
          break;
        }
        case "number": {
          var P = {};
          lt(s, {
            name: l,
            keysMap: P,
            valueType: _,
            fromWireType: (ne) => ne,
            toWireType: (ne, we) => we,
            readValueFromPointer: Uo(l, u, p),
            destructorFunction: null
          }), Ni(l, P), delete t[l].argCount;
          break;
        }
        case "string": {
          var N = {}, U = {}, P = {};
          lt(s, {
            name: l,
            valuesMap: N,
            reverseMap: U,
            keysMap: P,
            valueType: _,
            fromWireType: function(we) {
              return this.reverseMap[we];
            },
            toWireType: function(we, Re) {
              return this.valuesMap[Re];
            },
            readValueFromPointer: Uo(l, u, p),
            destructorFunction: null
          }), Ni(l, P), delete t[l].argCount;
          break;
        }
      }
    }, ec = (s, l) => {
      var u = ze[s];
      return u === void 0 && De(`${l} has unknown type ${Gl(s)}`), u;
    }, Bf = (s, l, u) => {
      var p = ec(s, "enum");
      switch (l = F(l), p.valueType) {
        case "object": {
          var y = p.constructor, _ = Object.create(p.constructor.prototype, {
            value: {
              value: u
            },
            constructor: {
              value: Ts(`${p.name}_${l}`, function() {
              })
            }
          });
          y.values[u] = _, y[l] = _;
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
            return this.fromWireType(_t[u >> 2]);
          };
        case 8:
          return function(u) {
            return this.fromWireType(K[u >> 3]);
          };
        default:
          throw new TypeError(`invalid float width (${l}): ${s}`);
      }
    }, Wf = (s, l, u) => {
      l = F(l), lt(s, {
        name: l,
        fromWireType: (p) => p,
        toWireType: (p, y) => {
          if (typeof y != "number" && typeof y != "boolean") throw new TypeError(`Cannot convert ${kt(y)} to ${l}`);
          return y;
        },
        readValueFromPointer: $f(l, u),
        destructorFunction: null
      });
    }, zf = (s, l, u, p, y, _, P, N) => {
      var U = Oo(l, u);
      s = F(s), s = Jl(s), y = lr(p, y, P), Ni(s, function() {
        ni(`Cannot call ${s} due to unbound types`, U);
      }, l - 1), cr([], U, (ne) => {
        var we = [
          ne[0],
          null
        ].concat(ne.slice(1));
        return ql(s, No(s, we, null, y, _, P), l - 1), [];
      });
    }, Hf = (s, l, u, p, y) => {
      l = F(l);
      const _ = p === 0;
      let P = (U) => U;
      if (_) {
        var N = 32 - 8 * u;
        P = (U) => U << N >>> N, y = P(y);
      }
      lt(s, {
        name: l,
        fromWireType: P,
        toWireType: (U, ne) => {
          if (typeof ne != "number" && typeof ne != "boolean") throw new TypeError(`Cannot convert "${kt(ne)}" to ${l}`);
          return ln(l, ne, p, y), ne;
        },
        readValueFromPointer: Vt(l, u, p !== 0),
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
      function _(P) {
        var N = V[P >> 2], U = V[P + 4 >> 2];
        return new y(qe.buffer, U, N);
      }
      u = F(u), lt(s, {
        name: u,
        fromWireType: _,
        readValueFromPointer: _
      }, {
        ignoreDuplicateRegistrations: true
      });
    }, Yf = (s, l, u) => (x(typeof u == "number", "stringToUTF8(str, outPtr, maxBytesToWrite) is missing the third parameter that specifies the length of the output buffer!"), Ln(s, Xe, l, u)), jf = (s, l) => {
      l = F(l), lt(s, {
        name: l,
        fromWireType(u) {
          var p = V[u >> 2], y = u + 4, _;
          return _ = Ut(y, p, true), wr(u), _;
        },
        toWireType(u, p) {
          p instanceof ArrayBuffer && (p = new Uint8Array(p));
          var y, _ = typeof p == "string";
          _ || ArrayBuffer.isView(p) && p.BYTES_PER_ELEMENT == 1 || De("Cannot pass non-string to std::string"), _ ? y = hn(p) : y = p.length;
          var P = $o(4 + y + 1), N = P + 4;
          return V[P >> 2] = y, _ ? Yf(p, N, y + 1) : Xe.set(p, N), u !== null && u.push(wr, P), P;
        },
        readValueFromPointer: As,
        destructorFunction(u) {
          wr(u);
        }
      });
    }, tc = globalThis.TextDecoder ? new TextDecoder("utf-16le") : void 0, qf = (s, l, u) => {
      x(s % 2 == 0, "Pointer passed to UTF16ToString must be aligned to two bytes!");
      var p = s >> 1, y = tt(ie, p, l / 2, u);
      if (y - p > 16 && tc) return tc.decode(ie.subarray(p, y));
      for (var _ = "", P = p; P < y; ++P) {
        var N = ie[P];
        _ += String.fromCharCode(N);
      }
      return _;
    }, Xf = (s, l, u) => {
      if (x(l % 2 == 0, "Pointer passed to stringToUTF16 must be aligned to two bytes!"), x(typeof u == "number", "stringToUTF16(str, outPtr, maxBytesToWrite) is missing the third parameter that specifies the length of the output buffer!"), u ?? (u = 2147483647), u < 2) return 0;
      u -= 2;
      for (var p = l, y = u < s.length * 2 ? u / 2 : s.length, _ = 0; _ < y; ++_) {
        var P = s.charCodeAt(_);
        Oe[l >> 1] = P, l += 2;
      }
      return Oe[l >> 1] = 0, l - p;
    }, Gf = (s) => s.length * 2, Kf = (s, l, u) => {
      x(s % 4 == 0, "Pointer passed to UTF32ToString must be aligned to four bytes!");
      for (var p = "", y = s >> 2, _ = 0; !(_ >= l / 4); _++) {
        var P = V[y + _];
        if (!P && !u) break;
        p += String.fromCodePoint(P);
      }
      return p;
    }, Jf = (s, l, u) => {
      if (x(l % 4 == 0, "Pointer passed to stringToUTF32 must be aligned to four bytes!"), x(typeof u == "number", "stringToUTF32(str, outPtr, maxBytesToWrite) is missing the third parameter that specifies the length of the output buffer!"), u ?? (u = 2147483647), u < 4) return 0;
      for (var p = l, y = p + u - 4, _ = 0; _ < s.length; ++_) {
        var P = s.codePointAt(_);
        if (P > 65535 && _++, Be[l >> 2] = P, l += 4, l + 4 > y) break;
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
      var p, y, _;
      l === 2 ? (p = qf, y = Xf, _ = Gf) : (x(l === 4, "only 2-byte and 4-byte strings are currently supported"), p = Kf, y = Jf, _ = Zf), lt(s, {
        name: u,
        fromWireType: (P) => {
          var N = V[P >> 2], U = p(P + 4, N * l, true);
          return wr(P), U;
        },
        toWireType: (P, N) => {
          typeof N != "string" && De(`Cannot pass non-string to C++ string type ${u}`);
          var U = _(N), ne = $o(4 + U + l);
          return V[ne >> 2] = U / l, y(N, ne + 4, U + l), P !== null && P.push(wr, ne), ne;
        },
        readValueFromPointer: As,
        destructorFunction(P) {
          wr(P);
        }
      });
    }, eh = (s, l) => {
      l = F(l), lt(s, {
        isVoid: true,
        name: l,
        fromWireType: () => {
        },
        toWireType: (u, p) => {
        }
      });
    }, Bo = [], th = (s) => {
      var l = Bo.length;
      return Bo.push(s), l;
    }, nh = (s, l) => {
      for (var u = new Array(s), p = 0; p < s; ++p) u[p] = ec(V[l + p * 4 >> 2], `parameter ${p}`);
      return u;
    }, rh = (s, l, u) => {
      var p = [], y = s(p, u);
      return p.length && (V[l >> 2] = $n.toHandle(p)), y;
    }, ih = {}, nc = (s) => {
      var l = ih[s];
      return l === void 0 ? F(s) : l;
    }, sh = (s, l, u) => {
      var p = 8, [y, ..._] = nh(s, l), P = y.toWireType.bind(y), N = _.map((be) => be.readValueFromPointer.bind(be));
      s--;
      var U = {
        toValue: $n.toValue
      }, ne = N.map((be, je) => {
        var ct = `argFromPtr${je}`;
        return U[ct] = be, `${ct}(args${je ? "+" + je * p : ""})`;
      }), we;
      switch (u) {
        case 0:
          we = "toValue(handle)";
          break;
        case 2:
          we = "new (toValue(handle))";
          break;
        case 3:
          we = "";
          break;
        case 1:
          U.getStringOrSymbol = nc, we = "toValue(handle)[getStringOrSymbol(methodName)]";
          break;
      }
      we += `(${ne})`, y.isVoid || (U.toReturnWire = P, U.emval_returnValue = rh, we = `return emval_returnValue(toReturnWire, destructorsRef, ${we})`), we = `return function (handle, methodName, destructorsRef, args) {
${we}
}`;
      var Re = new Function(Object.keys(U), we)(...Object.values(U)), Ce = `methodCaller<(${_.map((be) => be.name)}) => ${y.name}>`;
      return th(Ts(Ce, Re));
    }, oh = (s) => {
      s > 9 && (jn[s + 1] += 1);
    }, ah = (s, l, u, p, y) => Bo[s](l, u, p, y), lh = () => $n.toHandle([]), ch = (s) => $n.toHandle(nc(s)), uh = () => $n.toHandle({}), dh = (s) => {
      var l = $n.toValue(s);
      Fo(l), Do(s);
    }, fh = (s, l, u) => {
      s = $n.toValue(s), l = $n.toValue(l), u = $n.toValue(u), s[l] = u;
    }, hh = () => Date.now(), ph = () => 2147483648, mh = (s, l) => (x(l, "alignment argument is required"), Math.ceil(s / l) * l), gh = (s) => {
      var l = Ms.buffer.byteLength, u = (s - l + 65535) / 65536 | 0;
      try {
        return Ms.grow(u), he(), 1;
      } catch (p) {
        L(`growMemory: Attempted to grow heap from ${l} bytes to ${s} bytes, but got error: ${p}`);
      }
    }, vh = (s) => {
      var l = Xe.length;
      s >>>= 0, x(s > l);
      var u = ph();
      if (s > u) return L(`Cannot enlarge memory, requested ${s} bytes, but the limit is ${u} bytes!`), false;
      for (var p = 1; p <= 4; p *= 2) {
        var y = l * (1 + 0.2 / p);
        y = Math.min(y, s + 100663296);
        var _ = Math.min(u, mh(Math.max(s, y), 65536)), P = gh(_);
        if (P) return true;
      }
      return L(`Failed to grow the heap from ${l} bytes to ${_} bytes, not enough memory!`), false;
    }, rc = 0, ic = () => Ie || rc > 0, yh = (s) => {
      var _a3;
      ic() || ((_a3 = t.onExit) == null ? void 0 : _a3.call(t, s), $ = true), f(s, new ve(s));
    }, wh = (s, l) => {
      if (Bh(), ic() && !l) {
        var u = `program exited (with status: ${s}), but keepRuntimeAlive() is set (counter=${rc}) due to an async operation, so halting execution but not exiting the runtime or preventing further async execution (you can use emscripten_force_exit, if you want to force a true shutdown)`;
        Se == null ? void 0 : Se(u), L(u);
      }
      yh(s);
    }, bh = wh;
    function _h(s) {
      try {
        var l = dt.getStreamFromFD(s);
        return m.close(l), 0;
      } catch (u) {
        if (typeof m > "u" || u.name !== "ErrnoError") throw u;
        return u.errno;
      }
    }
    var Sh = (s, l, u, p) => {
      for (var y = 0, _ = 0; _ < u; _++) {
        var P = V[l >> 2], N = V[l + 4 >> 2];
        l += 8;
        var U = m.read(s, qe, P, N, p);
        if (U < 0) return -1;
        if (y += U, U < N) break;
      }
      return y;
    };
    function kh(s, l, u, p) {
      try {
        var y = dt.getStreamFromFD(s), _ = Sh(y, l, u);
        return V[p >> 2] = _, 0;
      } catch (P) {
        if (typeof m > "u" || P.name !== "ErrnoError") throw P;
        return P.errno;
      }
    }
    var xh = 9007199254740992, Th = -9007199254740992, Eh = (s) => s < Th || s > xh ? NaN : Number(s);
    function Ah(s, l, u, p) {
      l = Eh(l);
      try {
        if (isNaN(l)) return 61;
        var y = dt.getStreamFromFD(s);
        return m.llseek(y, l, u), Ze[p >> 3] = BigInt(y.position), y.getdents && l === 0 && u === 0 && (y.getdents = null), 0;
      } catch (_) {
        if (typeof m > "u" || _.name !== "ErrnoError") throw _;
        return _.errno;
      }
    }
    var Ph = (s, l, u, p) => {
      for (var y = 0, _ = 0; _ < u; _++) {
        var P = V[l >> 2], N = V[l + 4 >> 2];
        l += 8;
        var U = m.write(s, qe, P, N, p);
        if (U < 0) return -1;
        if (y += U, U < N) break;
      }
      return y;
    };
    function Mh(s, l, u, p) {
      try {
        var y = dt.getStreamFromFD(s), _ = Ph(y, l, u);
        return V[p >> 2] = _, 0;
      } catch (P) {
        if (typeof m > "u" || P.name !== "ErrnoError") throw P;
        return P.errno;
      }
    }
    var Ch = (...s) => m.createPath(...s), Ih = (...s) => m.unlink(...s), Rh = (...s) => m.createLazyFile(...s), Lh = (...s) => m.createDevice(...s);
    m.createPreloadedFile = an, m.preloadFile = Fn, m.staticInit(), gf(), xf(), x(jn.length === 5 * 2);
    {
      if (t.noExitRuntime && (Ie = t.noExitRuntime), t.preloadPlugins && (nn = t.preloadPlugins), t.print && (T = t.print), t.printErr && (L = t.printErr), t.wasmBinary && (A = t.wasmBinary), Nh(), t.arguments && t.arguments, t.thisProgram && t.thisProgram, x(typeof t.memoryInitializerPrefixURL > "u", "Module.memoryInitializerPrefixURL option was removed, use Module.locateFile instead"), x(typeof t.pthreadMainPrefixURL > "u", "Module.pthreadMainPrefixURL option was removed, use Module.locateFile instead"), x(typeof t.cdInitializerPrefixURL > "u", "Module.cdInitializerPrefixURL option was removed, use Module.locateFile instead"), x(typeof t.filePackagePrefixURL > "u", "Module.filePackagePrefixURL option was removed, use Module.locateFile instead"), x(typeof t.read > "u", "Module.read option was removed"), x(typeof t.readAsync > "u", "Module.readAsync option was removed (modify readAsync in JS)"), x(typeof t.readBinary > "u", "Module.readBinary option was removed (modify readBinary in JS)"), x(typeof t.setWindowTitle > "u", "Module.setWindowTitle option was removed (modify emscripten_set_window_title in JS)"), x(typeof t.TOTAL_MEMORY > "u", "Module.TOTAL_MEMORY has been renamed Module.INITIAL_MEMORY"), x(typeof t.ENVIRONMENT > "u", "Module.ENVIRONMENT has been deprecated. To force the environment, use the ENVIRONMENT compile-time option (for example, -sENVIRONMENT=web or -sENVIRONMENT=node)"), x(typeof t.STACK_SIZE > "u", "STACK_SIZE can no longer be set at runtime.  Use -sSTACK_SIZE at link time"), x(typeof t.wasmMemory > "u", "Use of `wasmMemory` detected.  Use -sIMPORTED_MEMORY to define wasmMemory externally"), x(typeof t.INITIAL_MEMORY > "u", "Detected runtime INITIAL_MEMORY setting.  Use -sIMPORTED_MEMORY to define wasmMemory dynamically"), t.preInit) for (typeof t.preInit == "function" && (t.preInit = [
        t.preInit
      ]); t.preInit.length > 0; ) t.preInit.shift()();
      z("preInit");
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
    Oh.forEach(Q);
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
    Fh.forEach(ce);
    function Nh() {
      fe("fetchSettings"), fe("logReadFiles"), fe("loadSplitModule"), fe("onMalloc"), fe("onRealloc"), fe("onFree"), fe("onSbrkGrow");
    }
    var sc = le("___getTypeName"), $o = le("_malloc"), wr = le("_free"), Wo = le("_fflush"), zo = le("_emscripten_stack_get_end"), oc = le("_strerror"), ac = le("_emscripten_stack_init"), Ms = le("wasmMemory"), Ho = le("wasmTable");
    function Dh(s) {
      x(typeof s.__getTypeName < "u", "missing Wasm export: __getTypeName"), x(typeof s.malloc < "u", "missing Wasm export: malloc"), x(typeof s.free < "u", "missing Wasm export: free"), x(typeof s.fflush < "u", "missing Wasm export: fflush"), x(typeof s.emscripten_stack_get_end < "u", "missing Wasm export: emscripten_stack_get_end"), x(typeof s.emscripten_stack_get_base < "u", "missing Wasm export: emscripten_stack_get_base"), x(typeof s.strerror < "u", "missing Wasm export: strerror"), x(typeof s.emscripten_stack_init < "u", "missing Wasm export: emscripten_stack_init"), x(typeof s.emscripten_stack_get_free < "u", "missing Wasm export: emscripten_stack_get_free"), x(typeof s._emscripten_stack_restore < "u", "missing Wasm export: _emscripten_stack_restore"), x(typeof s._emscripten_stack_alloc < "u", "missing Wasm export: _emscripten_stack_alloc"), x(typeof s.emscripten_stack_get_current < "u", "missing Wasm export: emscripten_stack_get_current"), x(typeof s.memory < "u", "missing Wasm export: memory"), x(typeof s.__indirect_function_table < "u", "missing Wasm export: __indirect_function_table"), sc = D("__getTypeName", 1), $o = D("malloc", 1), wr = D("free", 1), Wo = D("fflush", 1), zo = s.emscripten_stack_get_end, s.emscripten_stack_get_base, oc = D("strerror", 1), ac = s.emscripten_stack_init, s.emscripten_stack_get_free, s._emscripten_stack_restore, s._emscripten_stack_alloc, s.emscripten_stack_get_current, Ms = t.wasmMemory = s.memory, Ho = s.__indirect_function_table;
    }
    var lc = {
      __assert_fail: Ke,
      __cxa_throw: It,
      __syscall_fcntl64: ar,
      __syscall_ioctl: Fi,
      __syscall_openat: kn,
      _abort_js: Dr,
      _embind_register_bigint: nr,
      _embind_register_bool: Ve,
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
      _embind_register_std_string: jf,
      _embind_register_std_wstring: Qf,
      _embind_register_void: eh,
      _emval_create_invoker: sh,
      _emval_decref: Do,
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
      ac(), O();
    }
    function Vo() {
      if (Ye > 0) {
        Ge = Vo;
        return;
      }
      if (Uh(), Ee(), Ye > 0) {
        Ge = Vo;
        return;
      }
      function s() {
        var _a3;
        x(!cc), cc = true, t.calledRun = true, !$ && (Pe(), xe == null ? void 0 : xe(t), (_a3 = t.onRuntimeInitialized) == null ? void 0 : _a3.call(t), z("onRuntimeInitialized"), x(!t._main, 'compiled without a main, but one is present. if you added it from JS, use Module["onRuntimeInitialized"]'), ue());
      }
      t.setStatus ? (t.setStatus("Running..."), setTimeout(() => {
        setTimeout(() => t.setStatus(""), 1), s();
      }, 1)) : s(), H();
    }
    function Bh() {
      var _a3;
      var s = T, l = L, u = false;
      T = L = (U) => {
        u = true;
      };
      try {
        Wo(0);
        for (var p of [
          "stdout",
          "stderr"
        ]) {
          var y = m.analyzePath("/dev/" + p);
          if (!y) return;
          var _ = y.object, P = _.rdev, N = Sn.ttys[P];
          ((_a3 = N == null ? void 0 : N.output) == null ? void 0 : _a3.length) && (u = true);
        }
      } catch {
      }
      T = s, L = l, u && et("stdio streams had content in them that was not flushed. you should set EXIT_RUNTIME to 1 (see the Emscripten FAQ), or make sure to emit a newline when you printf etc.");
    }
    var ri;
    ri = await Z(), Vo(), Ne ? e = t : e = new Promise((s, l) => {
      xe = s, Se = l;
    });
    for (const s of Object.keys(t)) s in n || Object.defineProperty(n, s, {
      configurable: true,
      get() {
        W(`Access to module property ('${s}') is no longer possible via the module constructor argument; Instead, use the result of the module constructor.`);
      }
    });
    return e;
  }
  let Rs = null;
  function hp() {
    return Rs || (Rs = fp({
      print: (n) => console.log("micropolisengine:", n),
      printErr: (n) => console.error("micropolisengine: ERROR:", n),
      setStatus: (n) => console.log("micropolisengine: status:", n),
      locateFile: (n) => n.startsWith("/") ? n : `/${n}`,
      onRuntimeInitialized: () => console.log("micropolisengine: runtime initialized")
    }), Rs);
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
  const Jo = "__MICROPOLIS_SINGLETON__";
  function ul() {
    const n = globalThis;
    return n[Jo] || (n[Jo] = {
      simulator: null,
      engine: null,
      viewCount: 0
    }), n[Jo];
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
      __publicField(this, "speed", Pi(wo));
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
  function is(n) {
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
  let Bt = X(null);
  function un() {
    var _a2;
    const n = (_a2 = a(Bt)) == null ? void 0 : _a2.micropolis;
    if (!n) throw new Error("micropolisReactive: attach MicropolisSimulator before engine access");
    return n;
  }
  let to = X(0), gi = X(0), vi = X(0), no = X(""), Ta = X(""), Ea = X(0), Aa = X(0), Pa = X(0), ro = X(0), io = X(0), so = X(1), Gi = X(false), Zo = X(Ct(wo)), Ma = X(0), Qo = X(0), oo = X(0), wn = X(0), mc = X(0), gc = X(Ct({
    x: 0,
    y: 0,
    w: 0,
    h: 0
  })), ao = X(0), js = X(0), Ca = X(0), Ia = X(-1), Ra = X(0), La = X(0), Oa = X(false), Fa = X(false), Vi = X(false), qs = X(Ct({
    visible: false
  })), Na = X(0), Da = X(0), Ua = X(0);
  function Ft() {
    var _a2, _b2;
    const n = (_a2 = a(Bt)) == null ? void 0 : _a2.micropolis;
    n && (M(to, n.totalFunds, true), M(gi, n.cityYear, true), M(vi, n.cityMonth, true), M(no, n.cityName, true), M(Ta, n.cityFileName, true), M(ro, ((_b2 = n.gameLevel) == null ? void 0 : _b2.value) ?? Number(n.gameLevel), true), M(io, n.simSpeed, true), M(so, n.simPasses, true), M(Gi, n.simPaused, true), M(oo, n.cityTax, true), M(Na, n.cityPop, true), M(Da, n.cityScore, true), M(Ua, n.cityTime, true));
  }
  let ea = null, lo = X(null), Eu = null, Au = null, Pu = null, Mu = X(Ct({
    strength: 0,
    at: 0
  }));
  const vc = 2e3;
  let Hr = Ct([]);
  class _p {
    autoGoto(e, t, r, i, o) {
      var _a2;
      (_a2 = a(lo)) == null ? void 0 : _a2(r, i, true);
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
      M(Ia, r, true), M(Ra, i, true), M(La, o, true), M(Oa, c, true), M(Fa, d, true);
      const h = Hr[Hr.length - 1];
      r > 0 && !(h && h.index === r && h.year === a(gi) && h.month === a(vi)) && (Hr.push({
        index: r,
        x: i,
        y: o,
        picture: c,
        important: d,
        year: a(gi),
        month: a(vi)
      }), i >= 0 && o >= 0 && xu.has(r) && ((_b2 = (_a2 = a(Bt)) == null ? void 0 : _a2.micropolis) == null ? void 0 : _b2.autoGoto) && ((_c2 = a(lo)) == null ? void 0 : _c2(i, o, true)), Hr.length > vc && Hr.splice(0, Hr.length - vc));
    }
    showBudgetAndWait(e, t) {
      M(Vi, true), Dt(ao), Au == null ? void 0 : Au();
    }
    showZoneStatus(e, t, r, i, o, c, d, h, f, b) {
      M(qs, {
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
      Dt(wn), M(Mu, {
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
      Dt(ao);
    }
    updateCityName(e, t, r) {
      M(no, r, true);
    }
    updateDate(e, t, r, i) {
      M(gi, r, true), M(vi, i, true);
    }
    updateDemand(e, t, r, i, o) {
      M(Ea, r, true), M(Aa, i, true), M(Pa, o, true);
    }
    updateEvaluation(e, t) {
      Dt(js);
    }
    updateFunds(e, t, r) {
      M(to, r, true);
    }
    updateGameLevel(e, t, r) {
      M(ro, r, true);
    }
    updateHistory(e, t) {
      Dt(Ca);
    }
    updateMap(e, t) {
      Dt(wn);
    }
    updateOptions(e, t) {
      Dt(Ma), Ft();
    }
    updatePasses(e, t, r) {
      M(so, r, true);
    }
    updatePaused(e, t, r) {
      M(Gi, r, true);
    }
    updateSpeed(e, t, r) {
      M(io, r, true);
    }
    updateTaxRate(e, t, r) {
      M(oo, r, true);
    }
    delete() {
    }
  }
  const Sp = new _p();
  function kp() {
    var _a2, _b2, _c2;
    const n = (_a2 = a(Bt)) == null ? void 0 : _a2.micropolis;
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
    const n = (_a2 = a(Bt)) == null ? void 0 : _a2.micropolisengine;
    return n ? {
      w: n.WORLD_W,
      h: n.WORLD_H
    } : null;
  }
  function ta(n, e) {
    const t = Cu();
    return !t || n < 0 || e < 0 || n >= t.w || e >= t.h ? null : e * t.w + n;
  }
  const G = {
    get engineCallback() {
      return Sp;
    },
    attach(n) {
      var _a2;
      M(Bt, n, true), n.onPausedChange = (e) => {
        M(Gi, e, true);
      }, n.onSpeedChange = (e) => {
        M(Zo, e.id, true);
      }, n.onTileSetChange = (e) => {
        M(Qo, e, true), dl(e);
      }, M(Qo, n.tileSet ?? 0, true), M(Zo, ((_a2 = n.speed) == null ? void 0 : _a2.id) ?? wo, true), Ft();
    },
    detach() {
      a(Bt) && (a(Bt).onPausedChange = null, a(Bt).onSpeedChange = null, a(Bt).onTileSetChange = null), M(Bt, null);
    },
    syncFromEngine: Ft,
    get quake() {
      return a(Mu);
    },
    get simulator() {
      return a(Bt);
    },
    get wasmModule() {
      var _a2;
      return ((_a2 = a(Bt)) == null ? void 0 : _a2.micropolisengine) ?? null;
    },
    memory: {
      get mapU16() {
        var _a2;
        return ((_a2 = a(Bt)) == null ? void 0 : _a2.mapData) ?? null;
      },
      get mopU16() {
        var _a2;
        return ((_a2 = a(Bt)) == null ? void 0 : _a2.mopData) ?? null;
      },
      get heapU16() {
        var _a2;
        const n = (_a2 = a(Bt)) == null ? void 0 : _a2.micropolisengine;
        return n ? ku(n) : null;
      },
      get mapWordLength() {
        var _a2;
        const n = (_a2 = a(Bt)) == null ? void 0 : _a2.micropolis;
        return n ? n.getMapSize() / 2 : 0;
      },
      get mopWordLength() {
        var _a2;
        const n = (_a2 = a(Bt)) == null ? void 0 : _a2.micropolis;
        return n ? n.getMopSize() / 2 : 0;
      },
      bounds: Cu,
      tileLinearIndex: ta,
      mapByteAddress() {
        var _a2, _b2;
        return ((_b2 = (_a2 = a(Bt)) == null ? void 0 : _a2.micropolis) == null ? void 0 : _b2.getMapAddress()) ?? 0;
      },
      mopByteAddress() {
        var _a2, _b2;
        return ((_b2 = (_a2 = a(Bt)) == null ? void 0 : _a2.micropolis) == null ? void 0 : _b2.getMopAddress()) ?? 0;
      }
    },
    peek: {
      scalars: kp,
      tile(n, e) {
        var _a2;
        const t = (_a2 = a(Bt)) == null ? void 0 : _a2.micropolis;
        return !t || ta(n, e) === null ? null : t.getTile(n, e);
      }
    },
    poke: {
      setTile(n, e, t) {
        const r = un();
        ta(n, e) !== null && (r.setTile(n, e, t), Dt(wn));
      },
      setFunds(n) {
        un().setFunds(n), Ft();
      },
      setCityTax(n) {
        un().setCityTax(n), Ft();
      },
      setPasses(n) {
        un().setPasses(n), Ft();
      },
      setSpeed(n) {
        un().setSpeed(n), Ft();
      },
      setGameLevel(n) {
        un().setGameLevel(n), Ft();
      },
      pause() {
        un().pause(), Ft();
      },
      resume() {
        un().resume(), Ft();
      },
      doTool(n, e, t) {
        const r = un().doTool(n, e, t);
        return Dt(wn), r;
      },
      loadCity(n) {
        const e = un().loadCity(n);
        return Ft(), Dt(wn), e;
      },
      generateSomeRandomCity() {
        un().generateSomeRandomCity(), Ft(), Dt(wn);
      },
      clearMap() {
        un().clearMap(), Ft(), Dt(wn);
      },
      generateMap(n) {
        un().generateMap(n), Ft(), Dt(wn);
      },
      updateMaps() {
        un().updateMaps(), Dt(wn);
      },
      updateEvaluation() {
        un().updateEvaluation(), Dt(js);
      },
      updateFundsFromEngine() {
        un().updateFunds(), Ft();
      },
      doBudget() {
        un().doBudget(), Ft(), M(Vi, false);
      },
      setAutoBudget(n) {
        un().setAutoBudget(n), Ft();
      },
      bumpMap() {
        Dt(wn);
      }
    },
    registerMapPan(n) {
      M(lo, n, true);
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
      ea = n;
    },
    get mapCamera() {
      return (ea == null ? void 0 : ea.get()) ?? null;
    },
    setMapCamera(n) {
      ea == null ? void 0 : ea.set(n);
    },
    panMapTo(n, e, t = false) {
      var _a2;
      (_a2 = a(lo)) == null ? void 0 : _a2(n, e, t);
    },
    registerSound(n) {
      Eu = n;
    },
    clearBudgetModalRequest() {
      M(Vi, false);
    },
    clearZoneStatus() {
      M(qs, {
        visible: false
      }, true);
    },
    get attachedSimulator() {
      return a(Bt);
    },
    get totalFunds() {
      return a(to);
    },
    get cityYear() {
      return a(gi);
    },
    get cityMonth() {
      return a(vi);
    },
    get cityName() {
      return a(no);
    },
    get cityFileName() {
      return a(Ta);
    },
    get demandR() {
      return a(Ea);
    },
    get demandC() {
      return a(Aa);
    },
    get demandI() {
      return a(Pa);
    },
    get gameLevel() {
      return a(ro);
    },
    get simSpeed() {
      return a(io);
    },
    get simPasses() {
      return a(so);
    },
    get simPaused() {
      return a(Gi);
    },
    get speedId() {
      return a(Zo);
    },
    get tileSet() {
      return a(Qo);
    },
    get optionsRevision() {
      return a(Ma);
    },
    bumpOptions() {
      Dt(Ma);
    },
    get cityTax() {
      return a(oo);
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
      M(gc, {
        x: n,
        y: e,
        w: t,
        h: r
      }, true);
    },
    get budgetRevision() {
      return a(ao);
    },
    get evaluationRevision() {
      return a(js);
    },
    get historyRevision() {
      return a(Ca);
    },
    get messageIndex() {
      return a(Ia);
    },
    get messageX() {
      return a(Ra);
    },
    get messageY() {
      return a(La);
    },
    get messagePicture() {
      return a(Oa);
    },
    get messageImportant() {
      return a(Fa);
    },
    get budgetModalRequested() {
      return a(Vi);
    },
    get zoneStatus() {
      return a(qs);
    },
    get cityPop() {
      return a(Na);
    },
    get cityScore() {
      return a(Da);
    },
    get cityTime() {
      return a(Ua);
    },
    get worldWidth() {
      var _a2, _b2;
      return ((_b2 = (_a2 = a(Bt)) == null ? void 0 : _a2.micropolisengine) == null ? void 0 : _b2.WORLD_W) ?? 0;
    },
    get worldHeight() {
      var _a2, _b2;
      return ((_b2 = (_a2 = a(Bt)) == null ? void 0 : _a2.micropolisengine) == null ? void 0 : _b2.WORLD_H) ?? 0;
    },
    getSnapshot() {
      var _a2, _b2, _c2, _d2;
      return {
        totalFunds: a(to),
        cityYear: a(gi),
        cityMonth: a(vi),
        cityName: a(no),
        cityFileName: a(Ta),
        demandR: a(Ea),
        demandC: a(Aa),
        demandI: a(Pa),
        gameLevel: a(ro),
        simSpeed: a(io),
        simPasses: a(so),
        simPaused: a(Gi),
        cityTax: a(oo),
        mapRevision: a(wn),
        budgetRevision: a(ao),
        evaluationRevision: a(js),
        historyRevision: a(Ca),
        messageIndex: a(Ia),
        messageX: a(Ra),
        messageY: a(La),
        messagePicture: a(Oa),
        messageImportant: a(Fa),
        budgetModalRequested: a(Vi),
        zoneStatus: a(qs),
        cityPop: a(Na),
        cityScore: a(Da),
        cityTime: a(Ua),
        worldWidth: ((_b2 = (_a2 = a(Bt)) == null ? void 0 : _a2.micropolisengine) == null ? void 0 : _b2.WORLD_W) ?? 0,
        worldHeight: ((_d2 = (_c2 = a(Bt)) == null ? void 0 : _c2.micropolisengine) == null ? void 0 : _d2.WORLD_H) ?? 0
      };
    }
  }, si = 1e-6;
  function na(n, e, t) {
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
      this.panX = na(e, this.panXMin, this.panXMax), this.panY = na(t, this.panYMin, this.panYMax);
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
      this.zoom = na(e, this.zoomMin, this.zoomMax);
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
  ], ra = "", Wp = `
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
      }), this.upload(ra, 1, 1, new Uint8Array([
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
        const S = g.sheetUrl ?? ra, k = this.sheet(S);
        if (typeof k == "string") continue;
        const w = S !== ra;
        let T = w ? g.srcX ?? 0 : 0, L = w ? g.srcY ?? 0 : 0, A = w ? g.srcW ?? k.width : 1, $ = w ? g.srcH ?? k.height : 1;
        g.flipX && ([T, A] = [
          T + A,
          -A
        ]), g.flipY && ([L, $] = [
          L + $,
          -$
        ]);
        const x = g.color ?? $p, R = f * Ui;
        d.set([
          g.x,
          g.y,
          g.w,
          g.h,
          T,
          L,
          A,
          $
        ], R), d.set(x, R + 8), d.set(g.color2 ?? x, R + 12), d.set([
          g.dash ?? 0,
          g.axis === "y" ? 1 : 0,
          g.origin ?? 0,
          g.offset ?? 0
        ], R + 16), d.set([
          g.opacity ?? 1,
          g.rotation ?? 0,
          g.pivotX ?? g.x + g.w / 2,
          g.pivotY ?? g.y + g.h / 2
        ], R + 20);
        const O = h[h.length - 1];
        O && O.bindGroup === k.bindGroup ? O.count++ : h.push({
          bindGroup: k.bindGroup,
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
  const Iu = 9, ia = Iu * 4, Yp = `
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
  class jp {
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
              arrayStride: ia * 4,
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
      const c = new Float32Array(o.length * ia);
      o.forEach((h, f) => {
        const b = f * ia;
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
  function qp() {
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
      __publicField(this, "overlays", qp());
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
      }), this.mapTexture = this.createUint16Texture(this.mapHeight, this.mapWidth), this.mopTexture = this.createUint16Texture(this.mapHeight, this.mapWidth), this.pipeline = this.createPipeline(), this.overlayGpu = new zp(this.device, this.presentationFormat), this.frameGpu = new jp(this.device, this.presentationFormat), this.overlayGpu.onSheetLoaded = () => {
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
          l: Is(h),
          t: Is(f),
          r: Is(b),
          b: Is(v),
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
  let Lu = X(Ct([])), Ou = X(Ct([]));
  function Zp(n) {
    M(Ou, n, true);
  }
  function Qp(n) {
    M(Lu, n, true);
  }
  function ss() {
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
  const bo = {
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
  function rm(n, e = bo) {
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
  function sm(n, e, t, r = bo) {
    const i = rm(e, r), o = r.fullSpeedScreenPxPerSec * i, [c, d] = im[n];
    return {
      screenDx: c * o * t,
      screenDy: d * o * t
    };
  }
  function om(n, e, t = bo) {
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
  function Ls(n, e) {
    return n >= e.edgePx ? 0 : e.ramp(Math.min(1, Math.max(0, (e.edgePx - n) / e.edgePx)));
  }
  function cm(n, e, t, r, i = lm) {
    const o = (Ls(t - n, i) - Ls(n, i)) * i.maxVelocityPxPerSec, c = (Ls(r - e, i) - Ls(e, i)) * i.maxVelocityPxPerSec;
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
  const Ba = "cabinet-voice", yc = [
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
  ], $a = "cabinet-voice-you", Gr = {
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
  }, Tt = Ct({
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
    Tt.voices = n.filter((e) => /^en\b/i.test(e.lang)).sort((e, t) => bc(e) - bc(t) || e.name.localeCompare(t.name));
  }
  function Nr() {
    if (!(Sc || typeof window > "u" || !globalThis.speechSynthesis)) {
      Sc = true, Tt.name = localStorage.getItem(Ba) ?? "", Tt.you = localStorage.getItem($a) ?? "";
      for (const [n, e] of Object.entries(Gr)) {
        const t = Number(localStorage.getItem(e.key) ?? NaN);
        Tt[n] = Number.isFinite(t) ? Math.min(e.max, Math.max(e.min, t)) : e.normal;
      }
      kc(), speechSynthesis.addEventListener("voiceschanged", kc);
    }
  }
  function xc(n, e) {
    const t = Gr[n];
    Tt[n] = Math.min(t.max, Math.max(t.min, e)), Tt[n] === t.normal ? localStorage.removeItem(t.key) : localStorage.setItem(t.key, String(Tt[n]));
  }
  function dm() {
    return Nr(), {
      volume: Tt.volume,
      rate: Tt.rate,
      pitch: Tt.pitch
    };
  }
  function fm(n) {
    Tt.name = n, n ? localStorage.setItem(Ba, n) : localStorage.removeItem(Ba);
  }
  function Wa() {
    return Nr(), Tt.voices.find((n) => n.name === Tt.name) ?? Tt.voices[0] ?? null;
  }
  function Tc() {
    return Nr(), Tt.voices.find((n) => n.localService !== false) ?? null;
  }
  const hm = () => {
    var _a2;
    return ((_a2 = Tt.voices[0]) == null ? void 0 : _a2.name) ?? "";
  }, pm = () => {
    var _a2;
    return ((_a2 = Nu()) == null ? void 0 : _a2.name) ?? "";
  };
  function mm(n) {
    Tt.you = n, n ? localStorage.setItem($a, n) : localStorage.removeItem($a);
  }
  function Nu() {
    var _a2;
    Nr();
    const n = (_a2 = Wa()) == null ? void 0 : _a2.name, e = Tt.voices.filter((r) => r.name !== n), t = (r) => {
      const i = _c.findIndex((o) => o.test(r.name));
      return i < 0 ? _c.length : i;
    };
    return [
      ...e
    ].sort((r, i) => t(r) - t(i))[0] ?? Wa();
  }
  function gm() {
    return Nr(), Tt.voices.find((n) => n.name === Tt.you) ?? Nu();
  }
  function os(n, e = Wa()) {
    const t = new SpeechSynthesisUtterance(n);
    return e && (t.voice = e, t.lang = e.lang), Object.assign(t, dm()), t;
  }
  const vm = (n) => os(n, gm()), hl = [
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
  ], pl = hl.flatMap((n) => n.tools), fs = Object.fromEntries(pl.map((n) => [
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
    const o = co(e, t, n);
    for (let c = o.y; c < o.y + o.h; c++) for (let d = o.x; d < o.x + o.w; d++) {
      const h = r(d, c);
      if (h !== null && h >= i[0] && h <= i[1]) return true;
    }
    return false;
  }
  const Sm = (n) => Uu[n] ?? 1;
  function co(n, e, t) {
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
  const Nt = Ct(Tm()), Qn = new Fu((n) => `/sounds/${n}.mp3`), ki = new Fu((n) => `/sounds/${n}.mp3`), Em = {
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
    return typeof n.action == "string" && n.action in fs ? gl(n.action) : n.submenu && n.label ? `pies.${n.label.toLowerCase()}.label` : null;
  }
  const ir = Ct({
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
    if (!i) return za(e, t, r);
    $u(), ki.play(i, {
      cut: true,
      volume: Tt.volume * t
    }).then((o) => {
      mr === r && (o ? (r.heard = true, ir.last = `Recording said "${e}"`) : za(e, t, r));
    });
  }
  function $u() {
    const n = globalThis.speechSynthesis;
    return !n || !(n.speaking || n.pending) ? false : (n.cancel(), true);
  }
  function za(n, e, t) {
    const r = globalThis.speechSynthesis;
    if (!r) return;
    const i = (o = false) => {
      if (mr !== t) return;
      const c = o ? os(n, Tc() ?? void 0) : os(n);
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
    mr.token === e && mr.heard && performance.now() - mr.at < Im || vl(e, ((_a2 = fs[n]) == null ? void 0 : _a2.label) ?? n);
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
    mr = n, ki.stopCut(), za("Thank you!", 1, n);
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
      const S = Math.sign(d), k = Math.sign(h), w = Math.abs(d), T = Math.abs(h);
      let L = 0, A = 0;
      for (; L < w || A < T; ) A >= T || L < w && (L + 0.5) / w < (A + 0.5) / T ? (v += S, L++) : (g += k, A++), f.push([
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
      ], k = f[f.length - 1];
      (!k || k[0] !== S[0] || k[1] !== S[1]) && f.push(S);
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
  }, jm = [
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
  ], qm = {
    schema_version: Bm,
    id: $m,
    engineType: Wm,
    sheet: zm,
    frameWidth: Hm,
    frameHeight: Vm,
    defaultMeasurements: Ym,
    frames: jm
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
  ], qg = {
    schema_version: Bg,
    id: $g,
    engineType: Wg,
    sheet: zg,
    frameWidth: Hg,
    frameHeight: Vg,
    defaultMeasurements: Yg,
    frames: jg
  }, Xg = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAhAAAAAwCAYAAABAM0OWAAAOXElEQVR42u1d7XXjKhAd3tkmsg2kDEtlpAGnDKQynAZchlAZbiApg/cjHi3GfAgJoUGee05Odp3EBsTM3LnAAMBgMBgMBoORCMFDwGDkwzAMuus6aJpmek0pBUqN0DSnp9e7roO2bdkOGQwGw8TpdNI8CoxXgvZASqmHYXh6fRgGthEGg1El/tuaPDCJYLwSlFLO103lgXH8xAm/eDQYjBWZGGdY7FBiONoccSkNtgIxDEPVtsF2Hbd3rbU+nU5aSsljxWCkOtBXD5xSygdHwgTCP1eOGJBchKF24nD0Z5aLQGittZFHMYlgMFIczD1Y6mEYXtJ4pJST80BHwgTC7WiPHIyQMKACcTRixHM6njwwiWAwFmYor0ggTPKAZIqdh588HJlAYD+P1D97iYZJhNsHoO0ziWAwEh3M+fz9kgTCRR5eVYV5dfIAAHA+fx+yj0wi5pMIe6yO6gseOgmgD9OfA/RlK2x2CuPr6+9LOoyu6wDg3278rutAKQV93/NZfwDQGrTvpMKRHKmLNB5pGcOGUgq0pulo9VNsK4O+74VSCq7X94fTOV3XQS4SQSnAoe9DQ68dU38084fiBOJ8/qbv6Cf724Y8oOMoSR4oZwG/Wap+cDRKqUMXUjoqkW7bVthBEUDTPLZtmPhDkCtEIt7eLtC2bTYSYSoaEyvX+0c5+6gyhTbl7A+rJqxAPE7uyf7WSeku8tC2Lby9XYorD1SzgNPppE1VprQj3ws1EOkcc86c/5RIhB3E9ggKfd8LKeUqJQL3UQ3DoH19qD1gk48XrJqUAfU9EDoAbO9cJ2jvecC+79VnVw0CCuTBN9ZHlPT1r/lqKaU290BIKQ+1nupa36e2J4JS5c+7T5i9JwKPfvuqmFLbV+Fr41Hmdy1trn3cscgM6U2UZuCPEQmfM3SRB7gHDkpGTM2p2DURco4XBcOx9kA8zKc9A1jOsTE3CPqIxN7kkGKbkFT6SEQKaaC2Cdk8fXcEAmHHiBo2Ch9i7Gs5hZFioDaZoKY8UMwC7LaYioNZrU9Kqa26GasNnooDshWIvTPxNW0w3wPH2rQJF5HYmzCZ7aASbENKRCyxoXyXiq/ttZ7QoajyzCX2VY99DQpEKonwGTkV5YFqFhCqvmiSCBzbpe19eo4ElgpcCsQujtDyhUuCjusZ+dQ5ChU3fctmVHxRSIlI8UUl7HQtgdhzOXdNn+z+GAUSmfSwAhGf+D5joKg81JoFuArtpBIAqmuvVBSItZkrEpCaJN2QTVNqo0+JmIOt7HBpwA0lY3vM/bVF3Hx32uzRj7lEqMZll+oJhM/JziEPVJSHWD9qUoFSlAifs6UUICgtYaTOCV9Qo7z5FR3uVnaQU2FZokRsMY9s37bGjqnsPcE+remPa0mudFBO6Yfd5hpUkyfjNe/BSD3VQDVr2VJ5yO2QfBknxWdgr1GnOMlQxkNlPlHbA7FkrFzkgfImrZAdr7WxnOvLVpXaWSRiq0CcgyBSOykSIEX/Nv7e/50yj0rHs1QCUXLc/+QkDk3TAH59fv4AwG36+b0io1ZKwTiOJAsH9X0vmqZ5Omdtn3MH+K3zIKWEpmlAKaXX9AmrVeIEWFNYyXdGHJ/LOI6kxhzH9j6OU/vv4619dTSklN7z8JQqXX59/YXLZf84a46tayxD42wX/rKeEbkExtXPUP/X2NpaezLbdL2+A8Dj+Nq+Z4eia3oYhn/tbVtQw+BsR2yMS9ul+XlN0zh9q7r3zRecXW1GXwozl1m7rlsV88w23PsA5jOZ016llPbZ65r2/cllsMagTo7z42NwDjxlItG2rTCLtbjIw/X6PpGHXI6oRMDIQXa2IG0AoLu+h0brWSQiVExnKyertdZIdOzPM0mQ/frPz2eQ+Pj+3vyZEELknte2A2ma5sm5esmDENBJSbI8u+2HctpYaN6tsXv8rtQF2raHYRjA5X+2HG878BgBF9YGXHOeQcLepvWBd5zGDhOU3M8wJU4u7Qu2Hcc2JPwtTaqGYdBLxvvPmgFxEQfEbwW+W9DIqRKJtm0Fyj4h5WGLzN7HlHOQEqoqRN/3AqTUnScLM0lEzAFsmeW4GLwvG8fXbQXCtpdQNp/b0YUyRHveucjD9foOTQNkyYNPfZg7P4Zh0Jhhm76gRFvnKBHbZuvjkxL4e7/JvurZ0sD2O6Yn6LrnMS6phLRtC6fTaRWJwOfRNM2kVqMKYRI8+/+u111/syYeJBOIueuePgXC838NAFkyrS0Chk95ML9vmdmbbD8kIc6RESmqEEgi+r4HKaW+Xj+dJCIWVE2WvjV842y/7itl7fr7LWR21/iESIRNnE3y8PZ2ASHKEIfT6aSXBs3QHLg7Yq8PUx5p2EVc1841nz/0KREQWNJbn7j8C7aWX9sriZsC79Lga5J1s4z++/sVvr7+TraJ1y6cz9/T6ymv+X7ncnmD0+k0EcA1CgQ+i3EcRdM0WkoJSimQUj7MR58yju1A0uAgGNsuYaRumAopELHP2JtI+O62cJGHHJliQD4UPgcX2lATM/pUKTGHnJhCJKQEJ4mIBZRN1SwhHurLh4KwTaRdeyBmy+wZTWEcR6GUimbpPvJQQnVA4uBa0tkDWmttElMzO1dqXPx45syfmBqXl0A0ziW49/frNI/NgLsmsPrew/xuBjycuxlIifjt60X/Bt4L+vv7b1wAX//n62/3RPhmJMQ3uN1O8PFh/+zxd5S6TX3ItQfiHh8fSIAZJ1wbJo0Yln3eRN9QA+glF3OYnTQlmBSHLWa0rwR5QAfqIg+m011q2FqD7jr5JB8mj9mGQPmsFJG4b+x7yMJiROK+PLNp21KJ9OfnD1wubw/Z/9xnugWRNi81c81hx02pIAstWeDOdhyncRyBwkGP0HgtmW9IkkLzwNj34LSBvu+F1lrnmiOuJau2bQXu/VlDiubYbizor+mTY1/UtDE0pOiGNmqX8oNmsjhnLPB3TeVly7bGFQjLgNOk21v097zvqXXW7CsWFIQQIqQ8zMkcli4N+OTDHDIpFTlxmRIhdWxn+lzVJZ8Q8TspU5byUk9hbK3AuezNRR5wya7UfodxHIVNIpCExTLWOVnt3O92xn27dQ+b8SzCujrbdz0fHHOfDaCCqAF07kTLDLh2thtZQo2qWyVPkYSWNM12+trkShi3Dsg5xsxu767L1XohwKoDkVoyutQZc1eVPV+dh63OObvOYGPdhvP5W5/P3xoAnv699vuc38Hz7mabSqpBc8/I71VjIXbxkV0HwlWYZq9z5ZEiUdoY/+KwL+qa82XO09AX9mvOl92mHHMu5EdcS5Nzik3lmMe+mglzS8TXcGPo2udUW1Xlrf1KfAlj4fG1z88f+Pi4PWSHexxfmyNH+45qutZ9tzhC6JMPzZ8vYZ85pcTS2QOOM2YRPz+f8PFx8y5nlFi+iDlg16kkIQTo+/FUcwkD/79HhmAuY/iUB3PJrvSzX9OvOftkfIrKnFMYZrBesmwZ8h+h95NS6pgNrPGXJmlY+qxNm3X59BrmUMwvl1Yf1rZ5b7+4uBNA/DKtNRUmc1e6i5WRfbgyOVA5Dd9rTqZWE/OPVeujVOnUViRcCsTe7cU2hpQH+5puyqWr59pmrB+YYYdU0LWVKNcorqGqrRSqglK7CyNXjKipD3Ypa6gRpuRGmUC4yEOqMedYeoldZGNLiKHPqF1GDJXiDkm5FLNhLOm+11JFyjibxNkmDzU5UN89GDmJ0Jr3WmOTUsrJ/lOeTanbUUO2W2scq+1iqurJAwUFYo7BeMlDwuVYuS5yymngsQttKBtBjPzElAiK/aFyF0aMPPiUB8q3WZZSCLfKaJe0x/ZbthIXyka37n9tNwGn+qPa2lw1gdhLgXAZjG00pnxrG1lqW6ldJV2rjJh6pXoNSgRFArFEeahNxdr6Ns7FBMLiEEuDublkYauXoWe4NXmi5gtzJaI19WOy78Q6P6xARCayy7gMmRmy7qre8eHVdhvnHOWhViUCM3sqBGKt8lCTLB0ipHu2a4t5in4s9PxK2L5P/ayZQFSfzbMCsdyofI4Pg2lOo8p5pCqHg6ola0wJWLiHAJ8bdSWCkgIRUh7MIJRy5JoyifDZP4W5sYWPMFWXvdbuXfOm9jjGBKKwYdjZobn7fG8nYi5bbGFUFCZaTeuQc3bM26QhpHZRCxRUFIiQ8hDKaOeQCcrLGUfa0JcawPGZl7T7oxEICoryaxGI3/qR2qVA7PUQkETEjkoe0YlQNuS5xCFV8aIU3CgoEDHlYY79zCES1G2htuOoeey+rM+15xpHRMZiBcImEPvufoaXyURqWofMmSFSVCL2ViBSlYejkNPQHHsVArGH4khlHxijHP7b6o3x9jUKEAIElUupSsGqhkiyEpkQQuB9J+KOpdXq7ndnwPX6/lD/vus62JNE+K7zLkEect9t0bYtPiYxGRbRufVKsKtb7lV9UJjY4SJExoEIxF6O04f7PeoPRnbkpYxaIO5+J8d79X0v3t4u0LYtGRKxB5H2lEbPeiV3LUHCnlsULqfbOnGornQxg+EgEEWqn6UiVvWxdvA6JJ09EXvsgVi75+GIiJWnPoICcfS9XYwXUyButw+SHR7HURw5C3m4TOhF1WVUIjAj2zP7vFzein6e2Ufse07loUaIJ3X9WGjbVtR4WRWDEWTFFDZQhtrHT+n4SoRxZLd4MS37s7dWAVBdA4CpsNArKw8MBmNzcr6N48Tsx876mCUzSpMIzMZRnSm1Rox2YKogW342kiO8dhgAXlp5YDAYlakOrkIz9nlszv4ZpYHFkUofbyu532avPjIYDEZ28uC6rOoVijkxGBzUGQzG0ZFtE6WvzsLRj00xGCHgkgUfrWMwGEfDn1xvhOuu9q53pUZoGvX0+sNpAQbjBUgEg8FgMBgMBoPBYLw0/gcTjWyen08+0AAAAABJRU5ErkJggg==", Gg = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAQAAAAAgCAYAAAD9qabkAAAHjklEQVR42u1d7XXzKgwWPVkiXcb2GO8C6RiYMZIF7hg4y6Rj6P5IlCgEgzBg0zack1O3tUGgr0cSJgoWNARA398VgIJ3+7MNEVCptwz8TuYCIH1y7nm339u01m++/7C2kyq/xLvze6TP5BqlNxJ5t7/ojCU6WH2wms/+dSSC2D7t1lrUWiP9/Ak0/wYUnqsfvH2U8Pwha1RSCYke+oTGpc8aRoAveinjoxSonwSpjTFqHHWzhqo1/ubIfkznUmT/I0f5tdYYE9JSSrjUGNUyAlwQ+KK7DMgRFmOMatmrDsOg+r5vHqVM0/SSn4it6xr8bVb2JQ/drCoCAEo81dahRGkkssYz5LlC6zvnndb0UETnWsYqZb4UnlCoElvPNfnbrOzHHrgtIHZddzcCt+viE9lacbcyZK7QcuWSKvlahiAXYtfM/fA8hdTzt5LzWkP2P1LgBi0iwb7z+T8AuIiEYQkcKV1JyA0H1sqJ8DWcpgmstff6ujQPwuPBmt4JAbAfhqqJ19zcT9/3MAyD0loH9ym0lPNaS/Z3KZ1M0/T0e9f9g/P5HLxnDe8zDIO60vNAIefzWdUQwlKMCPU1DINyDam1FvthgJxYsAT9XIioP86DuXu2in+n23peNykZ1QJ/c5tPzl0eVIEdWmvsug6pWWuRx1hd12EsXi0Jf2gsRHwKR2IhyRIksnVshwBorUVE3AyixuLsliA1yaakjxb4K33elXOeg1uS29ilEnazOAgAMI4jPIcEZ9X3/SqJIK01TtMEpBBXJHIBgM9VEUho0Ql6lkIfFuA+Z6WUcukwxkRDgqXeKfbcOI5gjCk2pvQZ37x5qJrrkamKMNdia14X9TzknfQhJAeitYghAPK45HXJ60usUCkE4NKBiDQ+AlyKIgDJve5YsYRoSt/uPXfPdmuHwwUlxqgmApIgk9Jr7s73cLjck30+emLJw9I8roV8Hgjgcvf+HIVn66BE8a67vp5DAFqQ2gbApcE1RAwaifpGhPviudcSmrkBcg1SbJ/EUnhK684NgWT9ayjj4XC508GNUc64KeEfd0Bzyh/qMybvvo/r9EobgdhzZASIlq7rxHro9p0cAnRdhwT9XbgLlUtOBG84DRye8U0pPjjqhUUKFADd+4BPoccPhwsej/sXCOxAwyR4npqMpbnS9TRNMI4jGmNUqfEkUHS/PwLAdfzjsYfTqX6CjMsBrUPpDUm3MfjvXjkjRfv+/oLT6VPFkBIleXP576OF66FUDlQK46lDsrBECP0MDZrK+ND97vjuwhhjVCgrOte3r4TZDwNM1opoJiMwjiMMw+DGaC/xYmxN5v5/OFxwvz8+Md+97vs+GJ9K+CHdDcqV0M1NpPYZ+z/FuqG5f319e5XR17fvb8/Kf+WhtfaJv6FGcsf75rmEmFLGSvHXqgaizyDExnD7/kixPNSpj8kPz2mqvolHMNOdNDdGWutFJRHezzAMivrg1y00Em4f4+majGDNxKcPZpJg1niPwVqLxhjFDY7PEMQ8ce1GoYh77dK7pNF+hpAB5HoSaztotM3BxeNx7xX8aZrgfD5HYU/IutLizSk7/Z088NzzD/rmvX8u/OXQv+97cEMiX6WgJPwPJcFC/8sJA0j4aa25R3ZDgZwwiCHZOw9preeaD3UgwIsjkhjG2BoRfUoppbVGmj/Rd70+ini6W8qkr69vOB6vg35/f8Ejjl4GJXNiIanySwQsxQNzhrqwlMeMJVGRE2ah61GoHNd1XVUDTeVg3/g1y8G+3A7RQGOXyIHQOs+FemR8JEYWEZDelBxHAwAa6XrpCUpcDqZpQu4QaE2kebDF2UiqBNTIhPqedSsPa5TAErKyIg+YQoe0IsNLQVCoFJoyNmWiqcX4sbQk5yuB8bZkXKk81OJx7rNuKdTdpBfrc5cDRUpkkaXjIyLy+PxmB5PgXg0kwiApOl4JS20ECnkAbvmvFn/9zVDrt08AuIAxn0+b0ZZ4/piM8+Sdj8fSZFupEDiEBE6nT0VVGNKXe9Iwh55QTX4OAZR+k8ln0WpY1NpzSe1T+GYmOHsgggigBPqYq7/TnoS6COAxv5Sk45K9AFvLTJbc3pBAEVrm3vbiSln6jTDajJM7iZ98nkDq24MEx3N3QkpCAM/r4Cg9w2Dp2L75SRxDzphbO4xc2ecbx3Id6Yui13oNlASIE7z1QQ1bGJKtvFPoHuLHc0x+eTIAISFbUxlLzXlLfpWQfb5dmCP3jyXE8PeuJ2tB8m56quenOjYvvUiPYXKPcypF1xbnCdQ6VzFn3Ne8xid03T8AAHjN06SP3+Kc18h5SWhLORSUaEG8liN5xSY7N8XheS3P71qrLZBIDWv8m9AHzz2UgOIteOSWjgRLkXtJ2FZMX30QvVTMz8cIGYAt2xbHk2+RB5EagVrnQm6V+/mNx88XPbPR9dS1lLRF5d8SifwV9NGSR27hWPDSektt8VZgvqOpZmtpD34oPltzLOmRW3RfLn2t7AeJzbnkUWRb8bd2o6Pms7/D8f09cG2jj1Zq27W/k+H9fZR5bfdegp/dWkQftTzxb/TIDcjP8oTC+6ug3+jjraA/u/0P+rggDXgUNLkAAAAASUVORK5CYII=", Kg = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAKAAAAAgCAYAAACVf3P1AAACr0lEQVR42u1bUXKEIAxNOnsv4GTRkwEnoz8bG6nbKqgLbN5Mp2tbnUieL3nBAigUCoVCoXgDsOZk732Sx8451CVV3ALvfUopJQBIAJCMMctnXR3FLeRjAubIlVGheIVH6YkhBCajKOgIkNJwD1v+s5ZbDY7XOVfdYjWdFP4yxgyrgHmb0fr9ycok4255jb9q1G+apqHbDGstWGvBGLNSeWsttEZCjhfwt+gRUbMkfNReYGQSokhm4tbi+Z1J2EI5Xsgn4usFX0q+PxP7S/UlWlDCFfk2ckNEY5oQeaNbybnSBJTiiFqFEMBaC0QE1loIIWze6zuVsHfyVZsQY8yVJmRzxFODow25MSZ57xMRLfeaN/rvMiav4uBYiWj5PGwJvqoMczKXJxgrxUWcfyQhMUacpglYZVgBt1TnznL8n/JJFY8x4rAEvJp88zyf01g/z1+52YMkZPJxCX5XT/gX+TgmbhlaJ1+zCggAP+Q7ETHG0vOaUMKRlK8bF4yIi/LwXK7kGCvLeIwRpRG5Wwn3Kh/H2oufaHYO6L0H5xwQ0SrhkmBHjrmfrHHs8zwjAKTcFV/tjvcqn4ixG2DpguSLnZeA0oXna18x2jmrNBFRyokuS/RZa7FH+eTveiNfcQmW5DhbAZ1zKBPGSZbJ/i+2rb8/sy+a5xll8l/2hPXbdpvbayMoX7UC3DAHbB5754RQ9kLA5hy0tzlfty64B+xxx1vlc0/Z5W1Aub49u917XDDix5JQki/GCIhY7bx5Fppfq6c53yUElE/188XHZ9H4zBehpRKGEFYvMcQYiwbg+TrLfd1RyFftglfkg9XuxUf+c5J0x7Vkyftoec2RDEcxAXlBeMditXX2oQRkY5KrY80IRhJwRKeLNU/7qxEFKBR3uWAln0KhUCgUCoVCoTiCb0mdhBMUJkvTAAAAAElFTkSuQmCC", Jg = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAYAAAAAwCAYAAAAYeq1+AAANKElEQVR42u1d25Xbug6FvPKbAq4bSAPzL00Bp4BpYBpIAbIKSAPTQAo4Bcj6nwbSgG8BKQDnw6YMQSBFUnx5TKzlNY7lyHxsABsgSAFUqVKlSpUqVapUqVKlSpUqVapUqVKlyrPKBesY1PGrsl/w9qpSpRo+q++UYjyrEa9jsdP4f/bv+Nm/P6sTcOh3CMNRpUqVSn7t5BC7823bzv+g759h4tu2xc/+HT77d7ADwbHZNvq671T29Tjt3duXlGNRCcdO8kv1v7ixjOYA8NbZX90P+Hn+A+r9E0QBs+G/9TeA8imj/+jKuKf91PGlGIe9vzG3F9evvU48Jgng/fb5rUfFqdTuMH0xO4J84/Ut1o0pavYbwtJBc2xUtEP7+vP8Z2ffufKZlPGC5UcHodqXop+7fwOV4nN5GT6QqcgXm6NHjVKldlPy5d8vZQsUHm4YuJlKft90uhwlAlDsX0r5fI000ColMzN+Fe1Qx0c/i9eWZ00NlRe9mPC/TwdqOibNfErX/PSLZT/mz+TUcHpdjuIAGmIAqfEjjBgfGzCLCULK8iTGP01T4hC9dEMRMgceq6/+qZBmI/K114EQ6ZhUqY+SMedq0MONs6T7FBdLJ6BLc16ipYyCOwBkwKadfexU0BoU4zjiOI5Gzx+e/dsY/EdIBYVaD4jVV7/7YlByk2oeTamPkG3N5SS22ha3XSZb8Ld7g3EcYRxHtMd4ONJ3yGsIHiWkVe28t7fvewQAOJ/P8Ld703p5xQAwGcBTsOPgSskXSquUrY+W81UKMdnSiTjtQhYFcAL8t3uD8/kMyo4om+I3P359+FaQEShEAUxs6PqXGv+u625/3+D7+ffif70MHzQtkIHN6RaXUi0yWf3OIoX28/wHpmlClk3xvXdWkYjBLAQbgcYxuj62bYvTNK0WtvWL2jnmRxqrFBHjWm46j8oW0HFTxl/ZDwCA0+kEAIDDMDR2RI/rsu69sY3hU0DNPUWi/d7r62tTrhLr26WM/+l0UhNGnEA3OwFq/DGpAyjVUIrtQKlKhhrPK05y9tFNqSj+27adMaLXgbLxDnddRgBYkRxGdjLotI7UlIF7igeAa85fMv4rfqB1AsGdVNiJ8FOA4tkcMiew+kLXdaAU5GXN7gqNdNwZQ0BjYzT+VEFSKUNohVfVPgobbkpejk70fY8SydE7gSom+6GIMWX+1E6ez2e+eNw46pb1d6JFAH3fwzAM0LatpwKkZj7awZtL+qZpAuwBmuHuBNTkqcnkq/5u7D+X0mf53dW+CV1oXAZW/BifhP9hGAokBjIGaF56ywmkdQCp05n+7UQ4ioOiw4ayMcrmhMGKPE6HsBMigpzmt1bvpf+bTuxyg2wiFv3jxp9GB1fjf/Fsj9OYbC3KbVyX1griCx9Tg/EHfdsfqzae6QXmNk4G/CNc89ELZqrmhq9vvDitaYRo83JdLqw++Nk8nU43AA0KGYRpmiScL/Qj3J4R2b41YSbkfnMTAxqGYWEg07I673THPJDKM9N+hWH+Vh4bpRBShYsKKOq9GvOt6xkjssVO2Q3jb8mG8q8FbOFfYHclslfkY071lkcCzPg7pLX2zZdUNUPxQvVStd90ves6eH19tbCRLu2+f5djg2OEpn6ordlvq/XtDRABaBdLxYnhXi4dk3OvBOj7fj7Mbsv4r5k/7Dy/536WDD1UjufNFWCmaZrfn7tp5Zh012lEdlvoQ0hYlvkyfMC/8L9FOZwuWthmQzFTAW740eHfnrXljWyo8Ue25KWMP2f+6GwrnEjY/GrbFtWiNM0mKAfL8W57XZErqmtt2xId8Nmpu8i3GyOBrutmjDfDfdz7vrcoEfXLLEStAtKlT1SnZMYZisWFYxfUM9szf5/fX7N+aaFUhd+qDRTYCjy0rVvXKbMDWFd63EozY2AGKU54OwAATjBwJpSZNZtzzxL+KU7CMrtoOrKKeqlDo07ab7HSLQqR1ol4O6iD5VhX65Gm6yb8E0fXhBhn20hAs0YQFC/fchjaK6iGyCzOK9RECigODBr+UuavwLVk/j798KvI6fteHE8a3pqu6xbplfH/1f0AuJ9rhKFSF7R4XAGet0kxIWU0EQBOfY/5KmiOzvNLjSTrT+YFf3nRlxIG7nyFCpXVXO6Fheuhijy6om3mxl+6Hl+W43yLBGYnoNrIsa8pHsCQDjdJCoiyO8aAEoW89safpnwocLquE5m/bPyTtNeYcuAMf+u6TiRFtH++gVl4SEzTVWqc27adjSb2iwF2WNROLybDwhl12nTo5qLp3EYaKVoYf4ecuF4HTYcquo61+nzrehqnq8c+tTM0HaRLXxF7uhsnh9Adk7yyZGTW+dxQSuuvPKZqHxpymnP+sRXYrAht284vPu6666a9GjpnEEps86LUIPGFPMhSTWOeY4obbmhkw5PyoT+Lti+ID2fL0gKlGfthyI0t1hR2OeE0jbl0PU0EsMq/Z6gOgtD5R7cqoO0qiGx1vZmqfcxtslkDCCVSDpSH32Q9IGgljkuFhMZpF4Ejmyq4wvYBIF/wlbDvz/yd52EzBZQS/0pi7nHIVx2UYSOYUA1RQriOapBtqn220z5Bjc9KIf52b1K52m5R5aUbi8COc2Y/FlJeVEpV5V8Y3i4DLRP/8nEcnPjwBV/K/OOkPPVkTLcIfDqdAh+zLuN/m/CE0YMt7EtOgJS25rChcgiMQslW3/d4q6qZ/4LTKYLxZBzHuX2k5Gtud9u2i8/VC9NtSkLTi47nnvcOr6hpONT8LscR9su5kMvk0qfi0LLdy/LCPO2lbaLjKenDNvbD9gMtsJgY+4HmR3+PLezT+VBz1Pc9ro+SzhlPahrPJ86+rjWqUswDSEEvGX/aB0yvuFjAKxrwTRii484VgRouN0zFI0Jb+Dc7gHRtpU7JxtjYG//0jiDmS9/fODpvg31u/Mn3nOWwD0j6QWA7fhfX7DbFKImWx0W1+4+uuvtV+8Ro44WXezWZrH4TJk1hf9yETYUEXxhmrDYhidiugpNy1aHTFy5t1TlKXc7fLuUZR3ebzNjXp7l8+rZtN12qg6jt8q3MO+wDvX4QTEael1jmkn/g//D9/HvlBOyrfWIYGf1uw+YGyJSv1IZTUgRqUKVdk1ROp5Ng4FKdcirjX9oHQBx7Ikd1vTc9znzL+NtjP/743jF5gcfFvt0eEpvqIJvTWS3HNXwIs38nZNwKjlt4u1pYpTtrpRxMk7zSJGUlS6rTFd3uv1UhoZPbuS5NuvOB9Ph32wkfV8ZxRF31jHu1Tyln8Jf/cKAQtpRjnxt/tXdimibrsdiZAtILPzxK6oQdOwzPiqZpWlUWqEhAMxEaBYgNumPg5zWYPjs2JfbJtlaaMtrlPB6zRDEU/9v7AGKvIc33R55GUONmx/y3TphMbYR10XLJj0W9WC8oc+xzgsOZ/6/uh3Nq8RBLiTmL9t94kQ5U38+/V+22r3WOm1LYf49jIY/sc1fUrbwoNWTsNNFEhuCCtviX9SCJ08XP/n2V7lTHmdvl/I/ZNzvajVueR0CGTAOZnMA0TbvSPgEcgJ9cz6SBRUool9Ct5oYQzDLnf2zSgVtSPpdFuJIYkb2i+uRFlwtjx2zrGcrQ0ocIJZ6XeUMhX/Nyz/lfEoxnDOJ08ajcK0NXTJFAZgfgPkCMAWXKF0IzTdPKCdB/bzP/nApgCr23WPUj5EplXJkiAd2iWKhzi1zbzJm++YFIUedltZtcl+5cM/9HxM+x2aczKfrqnqLiTkAisMvdytb3DYy2YM9E5QMWZTLQjfXTtuR6+HUVadekbhezUhaXhbGQ+M/9TOy2bVF3ro7aUauODNfj/ythb6sv5fdVtzgMHgU1wbf0+ylAzInI8eDz6hRi94srwTiOWuP/q/uR7Hm1tF3KKbljPyz7Nx2nTI/5iHy8wxfBYok659+mJqMCZEoBhWLzlZHnBjd3AtLBeXJ4HK+t9AHguvYkfHg6WoyJxvg/C75z9zNlRmH9Gwf3G9jL9/Nv7asM8Sl9zL0I9lgPQQ83R+u+87woNWg8Rxrq+Fz7tuafT95nOibV+LvM2SXi7vJQ5dd2D6jnnxziA/yrGbxctc4556Dcsdc5Ac1xwvgIfQrF/nUPVpGNf8rnEXwFJ1FqeambBC8DDZ9DjMWqSmXS1eDbj9H1r+QEXJ4oFRb/Fy3rtik9Di3cEeqZf8XZM0b0UfYB4Abgb59nrcvWPaUn/2RVRXQPmy9IDw0DuJaGckeQqm24jjxmYxwf+7K+vQwfi8VeuJ2rUzYZerbo4pL01F1LIHovUiCAvBDmtwiWMy9ZF3wfTTSlck3aJqzxn3ABmHIxgfFXqQLwzZ1tuTmXl+EDwVsRqeEN+cxg13tV4/9oktvQIQO5qRQz7jDk8X5VHoNkHuJ1ZoE7/spoeKsxr5LOAakUVK70T5VHkTx26aA34D75KF4ieSniMX0BnVmVKk5+gJ55lfv8qypVCjOe1bhWeQrJ8PjHKlWqVKlSpUoVjfwHayNAk4W2lYEAAAAASUVORK5CYII=", Zg = "" + new URL("../assets/x11-sprite-monster.CQ0rjkuc.png", import.meta.url).href, Qg = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAJAAAAAwCAYAAAD+WvNWAAAE20lEQVR42u1c7ZKrIAwNTt9LeDL1ydQn4/4xTjY3+NEaSHbLTGcr1e054eQDpAJ827dpt77v8zAMeRiGvHVl7Me/+JKuxfNbtHme7353pnwOOP24RtP273x2di49puN4F9+LGzulFKQTY4wwjiP0fZ9jjBBjzOM47p+v6xo2Q+a+73/0UxHhMen/0bb/81gr8MkAEAjfHTPyQBwoIo4LsW/9QUtA+L3DMORlWbhNRUHEGGGaph/n0GvWdQ10HD6xfSh57bIsME3T/vkwDDnGCMuyQIxxHxwEhX0AAEgUz6ef4/GZwTQi0TiOovE3g8MwDLAsC6zrCn3f/zcQxOgAAHyAdntKgrsbdej19HvGcQR0XG7zcRz3MaHnvSvajwREjylgBIpCQkFQYdGIRY+PxIOD9rSA0JjU+PSYi17iciZ6DSfA6Ij4ERPFjFyobT8UDtyNpl0hvENKKSBwFAASWJZlFxIVCBobX1IaRKCcpIZ45nn+LxJw3Gh0jvmKaDaDn/Z9knolwXDHpoJHQUl25320H3HfrYPCUfri3suB88h0pV2IRI+nMOTEIww1PMd0lHKPvPwp/LQepSkUswOPPKX3d6L/Ozw6SfkkUoQrnlBSOY8667rCNE37e8n478wEztJwSilIKZdHHu69JVFJTvX0jAzTF7UHFQ+3+VHUKYmHjEFAwWCB/VENhJGHe4DkhVIdwQfrJLyrzWBoHUELYCyWpRRAa42zwp/UbaqpuFTPHY3HEX4+DmwG+vksrLSGgCGUguTGx4E5CPEShqwppNIMR5osUFGd1UIFLirrQBQzFQsvpGndWgP72UW5VCfxviOwFyJRFfGU1oKucrHAA/GmlC5j18TdPRGhjmogPiU21MKdVWorPLCsuCMeTdzhU08orZuUZgSGItBtLi1SmHXM4UkiV0KoVHi2FpBXHhYwv7RJ8vUIjEhIZPubLYjoKgeh0MVBMcFDwivYvG0Ke6ewJjcDSySCpShknYMFvF3NAcIIhOsOfPUTGm77uDtZELD/SbyPCSilFPjWCX6/hd+ZtzYQpa0sZ8sUrSKoBbxqWyeuTjFrr07/Nuyt8Xa1PYOT7PvedDqQagqK3VIN1wJv15JsjLF4Y9V6XWEB99WFUE28oSbBs/029O6w1TUhi7hb4u1aejElZEU8vw23Nt5qAiqtT1hv3nDXxqsqIFpMH214slZEe8PdEm+zCFTIyeY92gvukohcFdFSkcc3OwlL7GZqCY+4b2D2UQMhoZIns7BqTjyecEuY6funxVNFQJifjzZ5W0wFXnFTzDXwvloS9DQb84ab71XXSrWvlgStbSr7ALvZwl8bq7qAeF4WPDd4EIx17K3s3Gwl+uli7ou9Ddauhld4bEfYrS18XsCqNg5VaiC6pcCL9/LfXVnG3xJrp+0VdBeip20bnvGznaDZpYCk2YDH2ZYn/C3wdjVIeRSPNDBeNtLXxKsiIJqP6eNdvDXEbp0D2rsF3k7bC7w26RcmViNQ6Rcx2jMwtVlYSimwp4q6TF/eZo8t8KqmMDJzcScebxzmecbHL1d9iohqET1Nk9vCmXFwlXJrYlZdSHzyR/wtBoSuBXngQZ8dtKWzrPW4vSoC+rb24gfy1H13KcxzI14M2l6sVb+5H4Avhy+Hv+0FXx6n7R/TxFVLNfJEQgAAAABJRU5ErkJggg==", ev = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAASAAAAAwCAYAAACxIqevAAAIBklEQVR42u1dWXbsKgzEd33Zx10GyTKyj7c/7kfifhhrBAnobukcn87goexGRUkInFJYWFhYWFhYWFhYWJiJlZRKSanEkwgLexKHFe+bUzm3+vfAPw9//dn+LLUjmn2Ye8NGGubx1df+Sk7lPPY8d/v76DVQx8w/56wxeD43y2uUlMox0ednPKOwlY5dUimlv9ccPV7TO156/VRtgl6zJoBLj8uEOL2K4oIv0dfT4P/OH1MUTo+SsTpf2BuSUC/xeJBPt7MLyaIlsBGiofBo9tHi5/4GkZ8H+fTgDwtDcwmi3qzY9o4m+IUkVPIvcTaKCFVahvg59SJx/IcyrBQRid8wiT1LfYV6evG8ySgJzVI9avwCEjr3o8jHijyp43ucGToGusa5X0tWns/f0tr7DAJ6M8IiHbjYhyweSojdJ+8VMtROZ600RsKxnZRSENGbhGJonqHsM9xLqjhEBZVC39/OivWmCgjls0vopMUfNqORTUzc1oli6TXPHEnbSFaQTzd+IBSzUG7aY0fwW4Zp4fRhtwY5m+TE+Z1TIZQqJyR03np/aOvFL8lPtaNZZvgzvPV0Mhr8EgLBckKP+y2pnEnq7/xRtKOF2/lPhGA2pOBJQK1SuVXLFpkjtQ5M1c7cHBdzsqIb5SE3IX5pY4bw30aWCl+xiw2H7xIacfkgMHR9R8d/NpaWOATmiNOGqvM9LMFwQ0TGqobB8Ex0nZqESl/tTPszVNSoLU1owyfu3rT1R+RzSfrRLquk9Cj+MEuFk2W9/40EZuaFIBIqBDml/z/b43vCk9GGitW3oESa4BqZ27mM7oEtQBSGWL25HFUie5Gy2ZqMsPzBDhW3ovAKIRcoBFt5bxwRPX5u8yAJDuUsGhVGFD2KU/sMrPBjUz56jC1cNCbLFcSwFRlx5PNMRIQpHOoep4+QIUnjG0kieSTvBkTN8r5gYJ7dlBCXmOOF4afajYWNVl6Lw6vy5OEV1JAwlbDN/CMBibSJTY6IZmLnlBCoioQVxFzuaTSHJcmhYfVAZJFiwkeu2NCQycO0BN5LkJb4tSHYSrXifm1WIeS9wrHbyBBDQFxINjUHlK6kghbtlXs4Rqo9QcJ6tNFxlcyaMI4kuQTnmTQq6Ny/ViJQoppSKuf/6s/e0bOVs9bb+3iavM+uOSGUSPKdVERqaeH8Ku75SsJiqv7H8juT1jFRf2dJtxphu5C143fUzt/qIo8CEN4k/M8dgj0hAXHhI7sBimJ1zgpqrC3mS16IqCmyTlBrcg8WyWCwhsrgfi7kIMQPqQdONZ2bNf5ZhhZZeuDXJGh3HBXrJqHiN5zNKoKC/50Lf6XFjEvwG4QZVslZiii0+FtVo/0/2F6T30JyI/gt8mGuCmiVYnBRc3mN8rn0KlzolZERs4zX2HgT/e2ZaxOqaSxP1XufKCEl//COUlkRhj0ZAVGJ2ZFtShI6X5PkoMzVhpNONUHUwutStSNdXsRL1VELx0uGysmixJJKN4mmOQvLafFr7bB0atEFjzkLeku+lOMrHSfu4/j5+fxUPcTjd0H03+Nd1c8ngwW4p8sOn81new+Di7pDjnEuhA7hh87fLjSPfXf1c7HCD91Djb9uv6dz/v3679A6NXVMfQ/g8/nFxy0w77UIPYd/qaLgRmG2UUBM4eFtS8xIkrMaassDWCVKfR/Zr6qby/tAy6pqVAwafjmrUO7c0tfraEMnMARLa3J3Zuf3wC8NvXZLQEsxk0PYE+aHUQR0wZIAAsowCVEVvqMNFzs3hl+LAyxUnISfIqfv/EF+948h+5TcVlH0yHN5YvUjorz3nDCyijvLcz4ezoydi8VHzAeDCMgVN5B4pvBrek2uhKCnV8aKEVlsBR89kswJkxCHp+NHjdFOpKko5JuFDXQ8hgRb5YPNx+J6dE3PKjmXFL8k3OTISRUiMktc3Gajj6otRiV5Lba/mrRiaQ+kd4OmZ1Bx/oovGs3rYAuMZfjeoHyQVz5Fi1+lgpT3JVFAOzjxqhKPFcrpz7sSEDaK0pKSVo6b48RGd+rRttz0Lp/N/5U90HGkw2o074b/83c7KkLJd/IEz5V+RqBuRJTgZ+NWxY0UA0Lzx3qfP7Qved40fzoQ10ZC7UgbUubXAN5hNrF0EmkbdpFLlU6siIaeqQh/ZvAn2eTWXgXErfQoydFA+7UTXaFjdkv6osWYQTavn6eCnBZyTIiAsIYyS+5TKzGy+DO91rMFAY3mMTTXl76kcFenluIPe5GkmKR+iiIbbkH2GQoIWrcZ3AfBT63DTFVMQ2s5e6kAyXeibYce+Gf6RhDTiygfqiGPvo7Zew4Y9yYMboIlN19MSkCjyq13lULJcSteMb0qjxT2RgQkfqle8ZldfXkVT9G/Dueh/hSz3C+jggPv0moX9Jc6OYSfIyYP/N3fWxBRmAUxaF8ouEL9iELP1B/CWKmHZ8QfqYywtyE7LnwZ6Y3FdUIOC9tLr00t1TGCf0V9UiiisCAggjyoXNFuzjeCfwfy8bY/4XZhXnL8LPY8P61kOrTEhGUIwBUaShQbRRwa/D3LaayaxhFzysKGYnSvBmShgERvXbVWcAmvMWrDL2iW+yj+Wepn5G0dEboFkbwkfpXjepYRpOb980n2eh/p8L12lcWwsLBO9TJKPtjL+zzxX4bUhTkZbOi+HV5f0aFo8Ie6CQuVJiAIa8eoc0AQaVgrq1mOPYM0gpjCwhY61G4OuDshxChYWJiheSwCHxYWFhbmYP8A30eM9u9EhssAAAAASUVORK5CYII=", tv = {
    "x11-sprite-plane.png": Xg,
    "x11-sprite-chopper.png": Gg,
    "x11-sprite-train.png": Kg,
    "x11-sprite-ship.png": Jg,
    "x11-sprite-monster.png": Zg,
    "x11-sprite-tornado.png": Qg,
    "x11-sprite-explode.png": ev
  }, Hu = [
    qm,
    ng,
    dg,
    bg,
    Mg,
    Ug,
    qg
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
  function sa(n, e) {
    const t = cv(n, e);
    return {
      ...n.defaultMeasurements,
      ...t == null ? void 0 : t.measurements
    };
  }
  function _o(n, e) {
    return e === _l ? ov() : Vu(n, e);
  }
  function uv(n, e) {
    var _a2, _b2;
    const t = _o(e.packId, e.manifestId);
    if (!t) return null;
    const r = av(n), i = lv(n), o = e.xHot ?? ((_a2 = sa(t, e.frame).hotspot) == null ? void 0 : _a2.x) ?? 0, c = e.yHot ?? ((_b2 = sa(t, e.frame).hotspot) == null ? void 0 : _b2.y) ?? 0, d = e.scale ?? 1, h = t.frameWidth * r * d, f = t.frameHeight * i * d, [b, v] = n.worldPixelToScreen([
      e.worldX,
      e.worldY
    ]), g = {
      x: b - o * r * d,
      y: v - c * i * d,
      w: h,
      h: f
    }, S = sa(t, e.frame), k = Object.entries(S).map(([w, T]) => ({
      id: w,
      x: g.x + T.x * r * d,
      y: g.y + T.y * i * d
    }));
    return {
      bounds: g,
      attachments: k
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
      const o = _o(i.packId, i.manifestId);
      if (!o) continue;
      const c = o.frames.find((L) => L.index === i.frame) ?? o.frames[0], d = {
        ...o.defaultMeasurements,
        ...c == null ? void 0 : c.measurements
      }, h = i.xHot ?? ((_a2 = d.hotspot) == null ? void 0 : _a2.x) ?? 0, f = i.yHot ?? ((_b2 = d.hotspot) == null ? void 0 : _b2.y) ?? 0, b = t * (i.scale ?? 1), [v, g] = e.worldPixelToDevice(i.worldX, i.worldY), S = v - h * b, k = g - f * b, w = o.frameWidth * b, T = o.frameHeight * b;
      if (i.manifestId === _l) {
        r.push({
          x: Math.round(S + w / 4),
          y: Math.round(k + T / 4),
          w: Math.round(w / 2),
          h: Math.round(T / 2),
          color: dv(i.tint, i.opacity ?? 0.7)
        });
        continue;
      }
      !o.sheetUrl || !c || r.push({
        sheetUrl: o.sheetUrl,
        x: Math.round(S),
        y: Math.round(k),
        w: Math.round(w),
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
  function oa(n, e) {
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
      const r = this.shortcuts.get(Ha(e));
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
      for (const r of t) this.shortcuts.set(Ha(r), e.id);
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
  function Ha(n) {
    return n === " " ? "space" : n === "+" ? "plus" : n.split("+").map((e) => e.trim()).filter(Boolean).map((e) => {
      const t = e.toLowerCase();
      return t === "cmd" || t === "command" ? "meta" : t === "ctrl" ? "control" : t === "esc" ? "escape" : t === "space" ? "space" : t === "plus" ? "plus" : e.length === 1 ? e : t;
    }).sort((e, t) => Pc(e) - Pc(t) || e.localeCompare(t)).join("+");
  }
  function yv(n) {
    return {
      ...n,
      labelKey: n.labelKey ?? oa(n.id, "label"),
      descriptionKey: n.descriptionKey ?? (n.description ? oa(n.id, "description") : void 0),
      groupKey: n.groupKey ?? (n.group ? oa(n.id, "group") : void 0)
    };
  }
  function Ac(n) {
    const e = [];
    return n.altKey && e.push("alt"), n.ctrlKey && e.push("control"), n.metaKey && e.push("meta"), n.shiftKey && e.push("shift"), n.key === " " ? e.push("space") : n.key === "+" ? e.push("plus") : e.push(n.key.length === 1 ? n.key : n.key.toLowerCase()), Ha(e.join("+"));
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
  function So(n) {
    return _v.set(n.name, n), n;
  }
  So({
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
  So({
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
  So({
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
  So({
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
  const $t = new vv();
  let ju = () => 0;
  function xv(n) {
    ju = n;
  }
  const Tv = new kv(() => ju(), 1).attach($t), as = [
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
  ], qu = Object.fromEntries(as.map((n) => [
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
  const Os = {
    ok: true
  }, Gu = [
    {
      id: "monster",
      label: "Monster",
      make: (n) => Ic(n, Lv) ? {
        ok: false,
        busy: true,
        why: "The monster is still about"
      } : (n.makeMonster(), Os)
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
      } : (n.makeMeltdown(), Os)
    },
    {
      id: "tornado",
      label: "Tornado",
      make: (n) => Ic(n, Ov) ? {
        ok: false,
        busy: true,
        why: "The tornado is still about"
      } : (n.makeTornado(), Os)
    },
    {
      id: "earthquake",
      label: "Earthquake",
      make: (n) => (n.makeEarthquake(), Os)
    }
  ], uo = [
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
  let aa = false;
  function Nv() {
    if (!aa) {
      if ($t.get("sim.toggle-pause")) {
        aa = true;
        return;
      }
      $t.registerAll(Dv()), aa = true;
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
        enabled: la,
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
        enabled: la,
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
            oneOf: as.map((n) => n.id)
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
          const e = (_a2 = n.simulator) == null ? void 0 : _a2.micropolis, t = n.args, r = qu[t.option];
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
            oneOf: uo.map((n) => n.label.toLowerCase())
          }
        ],
        policy: {
          risk: "reversible",
          allowLLM: true
        },
        enabled: zr,
        run: (n) => {
          var _a2;
          const e = (_a2 = n.simulator) == null ? void 0 : _a2.micropolis, t = n.args, r = uo.find((i) => i.label.toLowerCase() === t.level);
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
        enabled: la,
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
        run: (n) => Fs(n, -1, 0)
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
        run: (n) => Fs(n, 1, 0)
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
        run: (n) => Fs(n, 0, -1)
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
        run: (n) => Fs(n, 0, 1)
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
  function la(n) {
    return !!n.simulator;
  }
  function zr(n) {
    var _a2;
    return !!((_a2 = n.simulator) == null ? void 0 : _a2.micropolis);
  }
  function Xn(n) {
    return !!n.simulator && !!n.tileRenderer;
  }
  function Fs(n, e, t) {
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
  let Ns = X("road"), oi = X(null), ca = X(null), ua = X(0), Bi = X(0);
  const Ot = {
    get activeToolId() {
      return a(Ns);
    },
    get toolRevision() {
      return a(ua);
    },
    setActiveTool(n) {
      var _a2;
      ((_a2 = fs[n]) == null ? void 0 : _a2.disabled) || a(Ns) !== n && (a(Ns) === "query" && G.clearZoneStatus(), M(Ns, n, true), M(ca, null), M(ua, a(ua) + 1), Om(n));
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
        a(oi) !== null && (M(oi, null), M(Bi, a(Bi) + 1));
        return;
      }
      const e = Math.floor(n[0]), t = Math.floor(n[1]);
      ((_a2 = a(oi)) == null ? void 0 : _a2[0]) === e && ((_b2 = a(oi)) == null ? void 0 : _b2[1]) === t || (M(oi, [
        e,
        t
      ], true), M(Bi, a(Bi) + 1));
    },
    get lastToolFeedback() {
      return a(ca);
    },
    setLastToolFeedback(n) {
      M(ca, n, true);
    }
  }, Ku = "" + new URL("../assets/all.BfktESpU.png", import.meta.url).href, fo = 3, Uv = 9, Ju = (n) => Math.max(0.4, Math.min(1.5, n / 600));
  function Zu(n, e, t = 0) {
    if (n < 0 || n >= fo) return null;
    const r = Uv * e * Math.sin(Math.PI * n / fo), i = 1 + 0.25 * Math.sin(t * 2.399), o = t * 1.618, c = 0.6 * Math.sin(2 * Math.PI * 13 * i * n + o) + 0.4 * Math.sin(2 * Math.PI * 21 * n + 1.3 + 2 * o), d = 0.6 * Math.sin(2 * Math.PI * 11 * i * n + 0.7 + 3 * o) + 0.4 * Math.sin(2 * Math.PI * 17 * n + 2.1 + o);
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
  var $v = ee('<canvas class="tileview-canvas svelte-1ogsnyu" tabindex="0"></canvas>');
  function Wv(n, e) {
    Et(e, true);
    const t = {
      ...bo
    }, r = [
      Ku
    ], i = 16, o = 16;
    let c = null, d = null, h = null, f = null, b = false, v = false, g = X(false), S = X(null), k = null, w = false, T = false, L = X(false), A = true, $ = 0, x = null, R = false, O = null;
    function H(F, me) {
      if (!R || !O) return [
        F,
        me
      ];
      const ze = F - O[0], rt = me - O[1];
      return Math.abs(ze) >= Math.abs(rt) ? [
        F,
        O[1]
      ] : [
        O[0],
        me
      ];
    }
    function z(F) {
      if (!R || !Q) return F;
      const me = F[0] - Q[0], ze = F[1] - Q[1];
      return Math.abs(me) >= Math.abs(ze) ? [
        F[0],
        Q[1]
      ] : [
        Q[0],
        F[1]
      ];
    }
    let le = X(false), fe = [
      0,
      0
    ], Te = [
      0,
      0
    ], Q = [
      0,
      0
    ], ce = false, xe = false, Se = false, Ne = false, he = false, Ee = false, Pe = 0.05, ue = null, W = 1e3 / 60, D = [], J = null, _e = 0;
    const pe = {};
    let q = 4, ye = 100, re = null, Le = null, Z = "";
    function ve(F) {
      if (!c) return [
        0,
        0
      ];
      const me = c.getBoundingClientRect();
      return [
        F.clientX - me.left,
        F.clientY - me.top
      ];
    }
    function Oe(F) {
      !f || !a(g) || !k || (Tr(f, false), fe = ve(F), R = F.ctrlKey, F.shiftKey !== a(le) && M(le, F.shiftKey, true), Fv(f, k, z(fe)), yt(), Ke(), _t());
    }
    let Be = 0, Ze = 0;
    function qe() {
      if (!c) return {
        vx: 0,
        vy: 0
      };
      const F = c.getBoundingClientRect();
      return cm(fe[0], fe[1], F.width, F.height);
    }
    function _t() {
      if (Be || !(w || a(g)) || !f) return;
      const F = qe();
      !F.vx && !F.vy || (Ze = performance.now(), Be = requestAnimationFrame(K));
    }
    function K(F) {
      if (Be = 0, !(w || a(g)) || !f) return;
      const me = qe();
      if (R && a(g) && Q && (Math.abs(fe[0] - Q[0]) >= Math.abs(fe[1] - Q[1]) ? me.vy = 0 : me.vx = 0), !me.vx && !me.vy) return;
      const ze = Math.min(0.05, Math.max(0, (F - Ze) / 1e3));
      Ze = F, Tr(f, false);
      const rt = ci(f);
      if (rt > 0) {
        const St = a(g) ? -1 : 1;
        f.panBy(St * me.vx * ze / rt, St * me.vy * ze / rt), a(g) ? k = f.viewport.screenToWorldTile(fe) : (Te = f.viewport.screenToWorldTile(fe), Ot.setHoverTile(Te), te(Te[0], Te[1])), yt(), Ke();
      }
      Be = requestAnimationFrame(K);
    }
    function ie(F) {
      a(g) && (F && a(S) !== null && F.button !== a(S) || (M(g, false), M(S, null), k = null, window.removeEventListener("mousemove", Oe), window.removeEventListener("mouseup", ie), Ke()));
    }
    function V() {
      window.addEventListener("mousemove", Oe), window.addEventListener("mouseup", ie);
    }
    function $e() {
      return {
        source: "keyboard",
        simulator: re,
        tileRenderer: f,
        tileLayersLength: r.length,
        heatFlowRangeLow: q,
        heatFlowRangeHigh: ye,
        args: {}
      };
    }
    function Xe() {
      return ce || xe || Se || Ne;
    }
    function ut(F) {
      const me = {};
      return ce && pe.left != null && (me.left = F - pe.left), xe && pe.right != null && (me.right = F - pe.right), Se && pe.up != null && (me.up = F - pe.up), Ne && pe.down != null && (me.down = F - pe.down), me;
    }
    function Qe(F, me = performance.now()) {
      if (!f || !re || F <= 0) return false;
      const ze = ut(me);
      if (Object.keys(ze).length === 0) return false;
      Tr(f, false);
      const rt = ci(f);
      if (rt <= 0) return false;
      const { screenDx: St, screenDy: De } = om(ze, F, t);
      return St === 0 && De === 0 ? false : (f.panBy(St / rt, De / rt), yt(), Ke(), true);
    }
    function st(F) {
      if (!Xe() || !f || !re) {
        J = null, _e = 0;
        return;
      }
      J = requestAnimationFrame(st);
      const me = _e;
      _e = F, !(me <= 0) && Qe(Math.min((F - me) / 1e3, 0.05), F);
    }
    function j() {
      typeof window > "u" || J === null && (_e = 0, J = requestAnimationFrame(st));
    }
    function ke() {
      J !== null && typeof window < "u" && (cancelAnimationFrame(J), J = null), _e = 0;
    }
    function Ie(F) {
      sn();
      const me = performance.now();
      pe[F] = me, Qe(1 / 60, me), j();
    }
    function He(F) {
      delete pe[F], Xe() || ke();
    }
    function et(F) {
      D.indexOf(F) < 0 && D.push(F), ue === null && (ue = setInterval(tt, W));
    }
    function ot(F) {
      F === null ? D = [] : D.indexOf(F) >= 0 && D.splice(D.indexOf(F), 1), D.length === 0 && ue !== null && (clearInterval(ue), ue = null);
    }
    function tt() {
      if (!f || !re) return;
      const F = $e();
      he && $t.dispatch("view.zoom-in", F), Ee && $t.dispatch("view.zoom-out", F);
    }
    function yt() {
      const F = f == null ? void 0 : f.viewport;
      if (!F) return;
      const me = `${F.panX},${F.panY},${F.zoom},${F.screenWidth},${F.screenHeight},${F.screenZoomFactor}`;
      if (me === Z) return;
      Z = me;
      const ze = f ? ci(f) : 0;
      ze > 0 && G.setMapView(F.panX, F.panY, F.screenWidth / ze, F.screenHeight / ze), G.bumpMapCameraRevision();
    }
    Nv(), vt(() => {
      G.mapRevision, v && f && Ke();
    });
    async function Ut(F) {
      console.log("TileView.svelte: initialize:", "micropolisSimulator:", F), re = F;
      const me = F;
      if (xv(() => me.ticks), !re || !c) return;
      if (b && f) {
        console.log("TileView.svelte: initialize skipped (already initialized)"), Dn();
        return;
      }
      if (c == null) {
        console.log("TileView.svelte: initialize: canvasGL is null!");
        return;
      }
      const ze = new URLSearchParams(location.search).get("renderer"), rt = ze ? [
        ze,
        "canvas"
      ] : [
        "webgpu",
        "canvas"
      ], St = new URLSearchParams(location.search), De = (Ve, We) => {
        if (!St.has(Ve)) return We;
        const ft = St.get(Ve);
        return ft !== "0" && ft !== "off" && ft !== "false";
      }, pn = De("pointer", true), lt = De("ghost", false);
      A = De("ants", true);
      const Vt = Ru(c, {
        prefer: rt
      });
      if (Vt == null) {
        console.log("TileView.svelte: initialize: no supported renderer backend!");
        return;
      }
      h = Vt.backend, d = Vt.webglContext, console.log(`TileView.svelte: using ${h} tile renderer`);
      const kt = re.micropolisengine;
      if (!kt) return;
      const ln = Vt.renderer;
      if (await ln.initialize(c, Vt.context, re.mapData, re.mopData, kt.WORLD_W, kt.WORLD_H, i, o, r), f = ln, ln.zoomMin = 1 / 64, M(L, pn && ln instanceof kr, true), $t.setDefaultContext({
        simulator: re,
        tileRenderer: ln
      }), ln instanceof kr && (ln.onNeedsRender = () => Ke(), lt)) {
        const Ve = Math.floor(kt.WORLD_W / 2), We = Math.floor(kt.WORLD_H / 2);
        hn = [
          {
            tileX: Ve + 3,
            tileY: We - 1,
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
      if (v = true, f.panTo(kt.WORLD_W * 0.5, kt.WORLD_H * 0.5), f.zoomTo(1), f.tileLayer = 0, re.setTileSet(bp()), G.registerEarthquake((Ve) => yn(Ve)), G.registerMapCamera({
        get: en,
        set: tn
      }), G.registerMapPan((Ve, We, ft) => {
        ft ? fn(Ve, We) : (sn(), f == null ? void 0 : f.panTo(Ve, We), Ke());
      }), typeof window < "u" && c.addEventListener("wheel", Un, {
        passive: false
      }), b = true, Dn(), m(), typeof document < "u") {
        const Ve = () => {
          const We = document.hidden;
          re && re.setPaused(We), We || requestAnimationFrame(() => {
            Dn(), Ke();
          });
        };
        document.addEventListener("visibilitychange", Ve);
      }
      const nr = c == null ? void 0 : c.parentElement;
      nr && typeof ResizeObserver < "u" ? (Le = new ResizeObserver((Ve) => {
        requestAnimationFrame(Dn);
      }), Le.observe(nr), console.log("TileView.svelte: ResizeObserver attached to parent."), requestAnimationFrame(Dn)) : (console.warn("TileView.svelte: ResizeObserver not supported or parentElement not found. Falling back to window resize."), typeof window < "u" && window.addEventListener("resize", ar), requestAnimationFrame(Dn));
    }
    function Ke() {
      if (!(!v || !f || !re) && re.syncMapViews()) {
        f.mapData = re.mapData, f.mopData = re.mopData, f instanceof kr && Ht(f);
        try {
          const F = _n();
          F && (f.panX += F[0], f.panY += F[1]), f.render(), F && (f.panX -= F[0], f.panY -= F[1]), yt(), f instanceof kr && f.animating() && !$ && ($ = requestAnimationFrame(() => {
            $ = 0, Ke();
          }));
        } catch (F) {
          console.warn("TileView.svelte: render failed:", F);
        }
      }
    }
    let nt = 0, It = 0, rn = 0;
    function yn(F = 600) {
      nt = performance.now(), It = Ju(F), rn || (rn = requestAnimationFrame(at));
    }
    function at() {
      rn = 0, Ke(), performance.now() - nt < fo * 1e3 && (rn = requestAnimationFrame(at));
    }
    let dn = 0;
    function sn() {
      dn && cancelAnimationFrame(dn), dn = 0;
    }
    function fn(F, me) {
      if (!f) return;
      sn();
      const ze = f.panX, rt = f.panY, St = ci(f) || 1, De = Math.hypot(F - ze, me - rt) * St / Math.max(1, Math.min(f.viewport.screenWidth, f.viewport.screenHeight)), pn = Math.max(350, Math.min(1400, 350 + 450 * Math.sqrt(De))), lt = performance.now(), Vt = () => {
        if (!f) return;
        const kt = Math.min(1, (performance.now() - lt) / pn), ln = kt < 0.5 ? 4 * kt * kt * kt : 1 - (-2 * kt + 2) ** 3 / 2;
        f.panTo(ze + (F - ze) * ln, rt + (me - rt) * ln), Ke(), dn = kt < 1 ? requestAnimationFrame(Vt) : 0;
      };
      dn = requestAnimationFrame(Vt);
    }
    function _n() {
      if (!nt || !f) return null;
      const F = (performance.now() - nt) / 1e3;
      if (F >= fo) return nt = 0, null;
      const me = ci(f), ze = Zu(F, It);
      return me <= 0 || !ze ? null : [
        ze[0] / me,
        ze[1] / me
      ];
    }
    let hn = [], Ln = [];
    function On(F, me = []) {
      hn = F, Ln = me, Ke();
    }
    function yr() {
      return a(L);
    }
    let Sn = false;
    function wt(F) {
      Sn = F, Ke();
    }
    function Me() {
      return f instanceof kr;
    }
    function Ht(F) {
      var _a2;
      const me = F.overlays;
      me.sprites = fv(ss(), {
        worldPixelToDevice: (lt, Vt) => F.worldPixelToDevice(lt, Vt),
        devicePixelsPerTile: () => F.devicePixelsPerTile(),
        tileWidth: i
      });
      const ze = hn.map((lt) => ({
        march: 8,
        ...lt
      })), rt = Ot.hoverTile, St = Ot.activeToolId;
      if (rt && !a(g) && !a(le)) {
        const lt = co(rt[0], rt[1], St), kt = (((_a2 = fs[St]) == null ? void 0 : _a2.cost) ?? 0) > G.totalFunds ? ap : {};
        me.tileCursors = [
          ...ze,
          {
            tileX: lt.x,
            tileY: lt.y,
            tilesW: lt.w,
            tilesH: lt.h,
            tool: St,
            pressed: T,
            ...T ? {
              throb: 1
            } : {},
            ...A ? {
              march: 8
            } : {},
            ...kt
          }
        ];
      } else me.tileCursors = ze;
      const De = F.backingStoreScale(), pn = Ln.map((lt) => ({
        ...lt,
        x: lt.x * De,
        y: lt.y * De
      }));
      me.pointers = a(L) && rt && !Sn ? [
        ...pn,
        {
          x: fe[0] * De,
          y: fe[1] * De,
          shape: a(g) ? "hand" : a(le) ? "open-hand" : "arrow"
        }
      ] : pn;
    }
    vt(() => {
      ss(), sr(() => {
        f instanceof kr && Ke();
      });
    });
    function en() {
      return f ? {
        panX: f.panX,
        panY: f.panY,
        zoom: f.zoom
      } : null;
    }
    function tn(F) {
      f && (f.zoomTo(F.zoom), f.panTo(F.panX, F.panY), Ke());
    }
    function Oi() {
      return f && Tr(f, false), (f == null ? void 0 : f.viewport) ?? null;
    }
    function Dn() {
      if (!c || !f) return;
      const F = c.getBoundingClientRect(), me = F.width, ze = F.height, rt = window.devicePixelRatio || 1, St = Math.round(me * rt), De = Math.round(ze * rt);
      if (c.width !== St || c.height !== De || St < 100 || De < 100) {
        const pn = Math.max(St, 100), lt = Math.max(De, 100);
        if (c.width = pn, c.height = lt, console.log(`TileView.svelte: Resized canvas drawing buffer to ${c.width}x${c.height}`), d && d.viewport(0, 0, c.width, c.height), h === "canvas") {
          const kt = c.getContext("2d");
          kt && (f.context = kt);
        }
        const Vt = me > 0 ? c.width / me : rt;
        f.setScreenSize(me, ze, Vt, true), Ke();
      } else {
        const pn = me > 0 ? c.width / me : rt;
        f.setScreenSize(me, ze, pn, true), Ke();
      }
    }
    function B(F) {
      fe = ve(F), R = F.ctrlKey, F.shiftKey !== a(le) && M(le, F.shiftKey, true), f != null && (Tr(f, false), Te = f.viewport.screenToWorldTile(fe), Ot.setHoverTile(Te));
    }
    function te(F, me) {
      if (!(re == null ? void 0 : re.micropolis)) return;
      x || (O = [
        Math.floor(F),
        Math.floor(me)
      ]);
      const [ze, rt] = H(Math.floor(F), Math.floor(me));
      if ((x == null ? void 0 : x[0]) === ze && x[1] === rt) return;
      const St = Ot.activeToolId, De = x ? Um(x, [
        ze,
        rt
      ], Sm(St)) : [
        [
          ze,
          rt
        ]
      ];
      if (x = [
        ze,
        rt
      ], !De.length) return;
      const pn = re;
      (async () => {
        let lt = false, Vt = null;
        for (const [kt, ln] of De) {
          const nr = await $t.dispatch("tool.apply", {
            source: "pointer",
            simulator: pn,
            tileRenderer: f,
            args: {
              tool: St,
              x: kt,
              y: ln
            }
          });
          nr.message ? Vt = nr.message : nr.handled !== false && (lt = true);
        }
        Ot.setLastToolFeedback(lt ? null : Vt), lt ? Lm(St) : Vt && zu(), G.poke.bumpMap();
      })();
    }
    function Fe(F) {
      return F === 1 || F === 2 && !e.onpie;
    }
    function Ye(F) {
      return a(le) || Fe(F.button) || F.button === 0 && F.shiftKey;
    }
    function Ge(F) {
      if (f) {
        if (sn(), B(F), F.button === 2 && e.onpie && !F.shiftKey) {
          F.preventDefault(), e.onpie(F.clientX, F.clientY);
          return;
        }
        if (Ye(F)) {
          F.preventDefault(), Tr(f, false), M(g, true), M(S, F.button, true), Q = fe, f.panX, f.panY, k = f.viewport.screenToWorldTile(fe), V();
          return;
        }
        F.button === 0 && (x = null, w = true, T = true, te(Te[0], Te[1]), Ke());
      }
    }
    function Ue(F) {
      f && (B(F), !a(g) && (w && F.buttons & 1 && (te(Te[0], Te[1]), _t()), f instanceof kr && Ke()));
    }
    function gt(F) {
      a(g) && ie(F), F.button === 0 && (w = false, T = false, x = null, Ke());
    }
    function Rt(F) {
      if (!re || !re.micropolis || !f || !re) return;
      const me = F.key;
      if (me === "Shift" && (M(le, true), Ke()), me === "Control" && (R = true), me.length === 1 && !F.ctrlKey && !F.metaKey && !F.altKey) {
        const ze = ym[me.toLowerCase()];
        if (ze) {
          Ot.setActiveTool(ze);
          return;
        }
      }
      switch (me) {
        case " ":
          F.preventDefault(), $t.dispatchShortcut(Ac(F), qt(F));
          break;
        case "ArrowLeft":
          ce || (ce = true, Ie("left"));
          break;
        case "ArrowRight":
          xe || (xe = true, Ie("right"));
          break;
        case "ArrowUp":
          Se || (Se = true, Ie("up"));
          break;
        case "ArrowDown":
          Ne || (Ne = true, Ie("down"));
          break;
        case ",":
          he || (he = true, $t.dispatch("view.zoom-in", $e()), et(me));
          break;
        case ".":
          Ee || (Ee = true, $t.dispatch("view.zoom-out", $e()), et(me));
          break;
        case "+":
          F.preventDefault(), $t.dispatch("tile-layer.next", qt(F));
          break;
        case "_":
          F.preventDefault(), $t.dispatch("tile-layer.previous", qt(F));
          break;
        default:
          $t.dispatchShortcut(Ac(F), qt(F));
          break;
      }
    }
    function qt(F, me = {}) {
      return {
        source: "keyboard",
        event: F,
        target: F.target,
        simulator: re,
        tileRenderer: f,
        tileLayersLength: r.length,
        heatFlowRangeLow: q,
        heatFlowRangeHigh: ye,
        args: me
      };
    }
    function nn(F) {
      const me = F.key;
      switch (me === "Shift" && (M(le, false), Ke()), me === "Control" && (R = false), me) {
        case "ArrowLeft":
          ce = false, He("left");
          break;
        case "ArrowRight":
          xe = false, He("right");
          break;
        case "ArrowDown":
          Ne = false, He("down");
          break;
        case "ArrowUp":
          Se = false, He("up");
          break;
        case ",":
          he = false, ot(me);
          break;
        case ".":
          Ee = false, ot(me);
          break;
      }
    }
    function Un(F) {
      if (!f || !re) return;
      F.preventDefault(), F.stopPropagation();
      const ze = 1 + (F.deltaY > 0 ? -Pe : Pe);
      f.zoomBy(ze), re.render();
    }
    function Fn(F) {
      re && re.setTileSet(F);
    }
    function an(F) {
      !f || !re || (f.tileLayer = F, re.render());
    }
    function m() {
      c && document.activeElement !== c && c.focus();
    }
    function dt(F) {
      if (F.rotationRate) {
        const { alpha: me, beta: ze, gamma: rt } = F.rotationRate;
        console.log(`TileView: handleDeviceMotion: event: ${F} alpha: ${me} beta: ${ze} gamma: ${rt}`);
      }
    }
    Fr(() => {
      if (console.log("TileView.svelte: onMount"), typeof window < "u" && (window.addEventListener("devicemotion", dt, false), c)) {
        const F = c;
        F.addEventListener("mouseenter", () => {
          F.focus();
        });
      }
    }), cl(() => {
      if (console.log("TileView.svelte: onDestroy"), ot(null), ke(), typeof window < "u") {
        if (window.removeEventListener("mousemove", Oe), window.removeEventListener("mouseup", ie), window.removeEventListener("devicemotion", dt), c) {
          const F = c;
          F.removeEventListener("wheel", Un), F.removeEventListener("mouseenter", () => {
            F.focus();
          });
        }
        window.removeEventListener("resize", ar);
      }
      b = false, v = false, f = null, Le && (Le.disconnect(), console.log("TileView.svelte: ResizeObserver disconnected."));
    });
    function ar() {
      requestAnimationFrame(Dn);
    }
    var Fi = {
      initialize: Ut,
      render: Ke,
      shake: yn,
      setRemoteCursors: On,
      drawsPointer: yr,
      liftPointer: wt,
      drawsOverlays: Me,
      getView: en,
      setView: tn,
      getMapViewport: Oi,
      trackMouse: B,
      onmousedown: Ge,
      onmousemove: Ue,
      onmouseup: gt,
      onkeydown: Rt,
      onkeyup: nn,
      onwheel: Un,
      setTileSet: Fn,
      setTileLayer: an,
      refocusCanvas: m
    }, kn = $v();
    let Dr;
    return Kt(kn, (F) => c = F, () => c), de((F) => Dr = xt(kn, "", Dr, F), [
      () => ({
        cursor: a(L) ? "none" : km(Ot.activeToolId, a(g), a(le))
      })
    ]), se("mousedown", kn, Ge), se("mousemove", kn, Ue), se("mouseup", kn, gt), se("keydown", kn, Rt), se("keyup", kn, nn), vn("mouseleave", kn, () => {
      a(g) || (w = false, T = false, x = null, Ot.setHoverTile(null), Ke());
    }), se("contextmenu", kn, (F) => F.preventDefault()), Y(n, kn), At(Fi);
  }
  Qt([
    "mousedown",
    "mousemove",
    "mouseup",
    "keydown",
    "keyup",
    "contextmenu"
  ]);
  const Va = "micropolis-tools-shown", Ya = "micropolis-tools-width", Er = 110, Qu = 360;
  function zv() {
    var _a2;
    try {
      return ((_a2 = globalThis.localStorage) == null ? void 0 : _a2.getItem(Va)) !== "0";
    } catch {
      return true;
    }
  }
  function Hv() {
    var _a2;
    try {
      const n = Number((_a2 = globalThis.localStorage) == null ? void 0 : _a2.getItem(Ya));
      return Number.isFinite(n) && n > 0 ? Math.max(Er, Math.min(Qu, n)) : null;
    } catch {
      return null;
    }
  }
  const jt = Ct({
    shown: zv(),
    width: Hv()
  });
  function ui(n) {
    jt.width = n === null ? null : Math.round(Math.max(Er, Math.min(Qu, n)));
    try {
      jt.width === null ? localStorage.removeItem(Ya) : localStorage.setItem(Ya, String(jt.width));
    } catch {
    }
  }
  function Xs() {
    jt.shown = !jt.shown;
    try {
      jt.shown ? localStorage.removeItem(Va) : localStorage.setItem(Va, "0");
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
  var Vv = ee('<span class="ghost svelte-1r4g0cb" aria-hidden="true"> </span>'), Yv = ee('<span class="afterimage svelte-1r4g0cb" data-part="afterimage"><!> <span class="now svelte-1r4g0cb"> </span></span>');
  function ja(n, e) {
    Et(e, true);
    let t = Mt(e, "ghosts", 19, () => []), r = Mt(e, "linger", 3, 240), i = X(Ct([])), o = X(0), c = null, d = 0;
    vt(() => {
      const S = e.value, k = t();
      if (c !== null && c !== S) {
        const w = performance.now(), T = [
          c,
          ...k
        ].filter((A) => A !== S), L = sr(() => a(i).filter((A) => w - A.at < r()));
        M(i, [
          ...L,
          ...T.map((A) => ({
            text: A,
            at: w,
            id: d++
          }))
        ], true);
      }
      c = S;
    }), vt(() => {
      if (!a(i).length) return;
      let S = requestAnimationFrame(function k(w) {
        M(o, w, true), a(i).some((T) => w - T.at < r()) ? S = requestAnimationFrame(k) : M(i, [], true);
      });
      return () => cancelAnimationFrame(S);
    });
    const h = (S) => Math.max(0, 1 - (a(o) - S.at) / r());
    var f = Yv(), b = I(f);
    mt(b, 17, () => a(i), (S) => S.id, (S, k) => {
      var w = Vv();
      let T;
      var L = I(w, true);
      E(w), de((A) => {
        T = xt(w, "", T, A), ae(L, a(k).text);
      }, [
        () => ({
          "--fade": h(a(k))
        })
      ]), Y(S, w);
    });
    var v = C(b, 2), g = I(v, true);
    E(v), E(f), de(() => ae(g, e.value)), Y(n, f), At();
  }
  var jv = ee('<span class="date svelte-12d2vi7" data-part="date"><!> <!></span>');
  function qv(n, e) {
    Et(e, true);
    let t = Mt(e, "monthNames", 3, em), r = Mt(e, "linger", 3, 240), i = null;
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
    var d = jv(), h = I(d);
    {
      let b = oe(() => c(e.month)), v = oe(() => a(o).months.map(c));
      ja(h, {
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
    var f = C(h, 2);
    {
      let b = oe(() => String(e.year)), v = oe(() => a(o).years.map(String));
      ja(f, {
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
    E(d), Y(n, d), At();
  }
  var Xv = ee('<div class="gauge svelte-14mg002" role="meter"><div class="track svelte-14mg002"><div class="bar svelte-14mg002"></div> <div class="zero svelte-14mg002"></div></div> <span class="key svelte-14mg002"> </span></div>'), Gv = ee('<div data-panel-body="demand"></div>');
  function td(n, e) {
    Et(e, true);
    let t = Mt(e, "compact", 3, false);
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
    mt(i, 21, () => a(r), (c) => c.key, (c, d) => {
      var h = Xv();
      ge(h, "aria-valuemin", -100), ge(h, "aria-valuemax", 100);
      var f = I(h), b = I(f);
      let v;
      Cn(2), E(f);
      var g = C(f, 2), S = I(g, true);
      E(g), E(h), de((k, w) => {
        ge(h, "aria-label", `${a(d).name ?? ""} demand`), ge(h, "aria-valuenow", k), v = xt(b, "", v, w), ae(S, a(d).key);
      }, [
        () => Math.round(a(d).value * 100),
        () => ({
          background: a(d).colour,
          height: `${Math.abs(a(d).value) * 50}%`,
          bottom: a(d).value >= 0 ? "50%" : `${50 - Math.abs(a(d).value) * 50}%`
        })
      ]), Y(c, h);
    }), E(i), de(() => o = it(i, 1, "demand svelte-14mg002", null, o, {
      compact: t()
    })), Y(n, i), At();
  }
  const ho = Ct({
    open: false
  });
  function nd() {
    ho.open = !ho.open;
  }
  const bn = Ct({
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
  const ht = Ct(ey()), po = Ct({
    panel: null,
    at: 0
  });
  function Zr() {
    var _a2;
    try {
      (_a2 = globalThis.localStorage) == null ? void 0 : _a2.setItem(id, JSON.stringify(ht));
    } catch {
    }
  }
  function kl(n) {
    return ht.entries.find((e) => e.panel === n);
  }
  function ls(n, e) {
    const t = kl(n);
    t && (t.open = e, Zr());
  }
  function ty(n) {
    const e = kl(n);
    e && ls(n, !e.open);
  }
  function Xa(n, e) {
    const t = ht.entries.findIndex((r) => r.panel === n);
    if (t < 0) return -1;
    for (let r = t + e; r >= 0 && r < ht.entries.length; r += e) if (ht.entries[r].open) return r;
    return -1;
  }
  function Uc(n, e) {
    const t = ht.entries.findIndex((o) => o.panel === n), r = Xa(n, e);
    if (t < 0 || r < 0) return;
    const [i] = ht.entries.splice(t, 1);
    ht.entries.splice(r, 0, i), Zr();
  }
  function Ki(n, e) {
    const t = kl(n);
    t && (e === null ? delete t.height : t.height = ad(e), Zr());
  }
  function Bc(n, e) {
    const t = ht.entries.findIndex((i) => i.panel === n);
    if (t < 0) return;
    const [r] = ht.entries.splice(t, 1);
    e === "top" ? ht.entries.unshift(r) : ht.entries.push(r), Zr();
  }
  function Gs(n) {
    ht.shown = n, Zr();
  }
  function Ds(n) {
    ht.width = od(n), Zr();
  }
  function xi(n) {
    ht.shown = true, ls(n, true), po.panel = n, po.at = Date.now();
  }
  let Ga = null;
  function $c(n) {
    Ga = n;
  }
  let Vr = null;
  const Wc = () => JSON.stringify({
    shown: ht.shown,
    entries: ht.entries
  });
  function ny(n, e) {
    if (Vr && Vr.key === n && Vr.after === Wc()) {
      const o = Vr;
      if (Vr = null, !o.shown) Gs(false);
      else if (o.opened.length) for (const c of o.opened) ls(c, false);
      else Ga == null ? void 0 : Ga.set(o.scroll);
      return;
    }
    const t = ht.shown, r = (Ga == null ? void 0 : Ga.get()) ?? 0, i = e.filter((o) => {
      var _a2;
      return !((_a2 = ht.entries.find((c) => c.panel === o)) == null ? void 0 : _a2.open);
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
  const iy = () => JSON.stringify(ht, null, 2);
  function sy(n) {
    const e = sd(JSON.parse(n));
    Object.assign(ht, e), Zr();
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
  let Kr = null, gr = X(false), hs = X(0);
  function ps() {
    var _a2;
    return ((_a2 = G.attachedSimulator) == null ? void 0 : _a2.micropolis) ?? null;
  }
  function ly() {
    G.budgetRevision, G.totalFunds, G.cityTax;
    const n = ps(), e = (h) => {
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
    ps() && (G.poke.setCityTax(Math.max(0, Math.min(20, Math.round(n)))), Dt(hs));
  }
  function cd(n, e) {
    const t = ps();
    t && (t.setFundingPercent(oy[n], Math.max(0, Math.min(1, e))), Dt(hs));
  }
  function cy(n) {
    ps() && (G.poke.setAutoBudget(n), Dt(hs));
  }
  function uy() {
    const n = G.attachedSimulator;
    n && Kr && !Kr.wasPaused && n.setPaused(false), G.syncFromEngine();
  }
  function ud() {
    a(gr) && (M(gr, false), G.clearBudgetModalRequest(), uy(), Kr = null, Dt(hs));
  }
  function dy() {
    if (!(!a(gr) || !Kr)) {
      xl(Kr.tax);
      for (const n of ld) cd(n, Kr.percents[n]);
      ud();
    }
  }
  function fy() {
    const n = ps(), e = G.attachedSimulator;
    !n || !e || (a(gr) || (Kr = {
      tax: n.cityTax,
      percents: {
        road: n.roadPercent,
        police: n.policePercent,
        fire: n.firePercent
      },
      wasPaused: e.paused
    }), M(gr, true), queueMicrotask(() => {
      a(gr) && (e.setPaused(true), G.syncFromEngine());
    }), Dt(hs));
  }
  function hy() {
    return G.registerBudgetWait(fy), () => G.registerBudgetWait(null);
  }
  function py() {
    return a(gr);
  }
  var my = ee('<div class="scrub svelte-15fxgtu" role="group"><div class="scrub-head svelte-15fxgtu"><span> </span><span class="scrub-value svelte-15fxgtu"> </span></div> <input type="range" step="1" class="svelte-15fxgtu"/> <div class="scrub-ends svelte-15fxgtu"><span> </span><span> </span></div></div>'), gy = ee('<div class="hud-feedback svelte-15fxgtu"> </div>'), vy = ee('<div data-shake="" aria-live="polite"><div class="hud-row hud-row-primary svelte-15fxgtu"><button type="button" class="hot hud-funds svelte-15fxgtu"><!></button> <span class="hud-date svelte-15fxgtu"><button type="button" class="hot svelte-15fxgtu"><!></button> \xB7 <button type="button" class="hot svelte-15fxgtu"> </button></span></div> <div class="hud-row hud-meta svelte-15fxgtu"><button type="button" class="hot hud-rci svelte-15fxgtu"><!></button> <button type="button" class="hot hud-tax svelte-15fxgtu"> </button> <button type="button"> </button> <button type="button" class="hot hud-help svelte-15fxgtu" aria-label="Keys and help">?</button></div> <!> <!></div>');
  function yy(n, e) {
    Et(e, true);
    const t = oe(() => G.totalFunds), r = oe(() => `${G.cityMonth}/${G.cityYear} \xB7 ${G.cityName || "Micropolis"}`), i = oe(() => G.simPaused ? "Paused" : Pi(G.speedId).label), o = oe(() => `Tax: ${G.cityTax}%`);
    let c = X(null), d = X(null), h = X(false);
    const f = (Z, ve) => {
      const Oe = ve == null ? void 0 : ve.getBoundingClientRect();
      return !!Oe && Z.clientX >= Oe.left && Z.clientX <= Oe.right && Z.clientY >= Oe.top && Z.clientY <= Oe.bottom;
    };
    vt(() => {
      const Z = (ve) => {
        M(h, f(ve, a(c)) || a(g) !== null, true);
      };
      return addEventListener("pointermove", Z, {
        passive: true
      }), () => removeEventListener("pointermove", Z);
    });
    const b = (...Z) => ny(`hud-${Z.join("+")}`, Z), v = 240;
    let g = X(null);
    const S = (Z) => Z === "tax" ? {
      min: 0,
      max: 20
    } : {
      min: 0,
      max: Zn.length - 1
    }, k = (Z) => Z === "tax" ? G.cityTax : Math.max(0, Zn.findIndex((ve) => ve.id === G.speedId));
    function w(Z, ve) {
      if (Z === "tax") ve !== G.cityTax && xl(ve);
      else {
        const Oe = Zn[ve];
        Oe && Oe.id !== G.speedId && $t.dispatch(`sim.speed.${Oe.id}`, {
          source: "panel"
        });
      }
    }
    const T = oe(() => a(g) ? k(a(g).kind) : 0), L = oe(() => {
      var _a2;
      return a(g) ? a(g).kind === "tax" ? `${a(T)}%` : ((_a2 = Zn[a(T)]) == null ? void 0 : _a2.label) ?? "" : "";
    });
    function A(Z, ve) {
      if (Z.button !== 0) return;
      Z.preventDefault();
      const Oe = Z.currentTarget;
      Oe.setPointerCapture(Z.pointerId);
      const { min: Be, max: Ze } = S(ve), qe = k(ve), _t = Oe.getBoundingClientRect(), K = Math.max(4, Math.min(innerWidth - v - 4, Z.clientX - (qe - Be) / (Ze - Be) * v));
      M(g, {
        kind: ve,
        left: K,
        top: _t.bottom + 6,
        startX: Z.clientX,
        start: qe,
        dragging: true,
        moved: false
      }, true);
    }
    function $(Z) {
      var _a2;
      if (!((_a2 = a(g)) == null ? void 0 : _a2.dragging)) return;
      const { min: ve, max: Oe } = S(a(g).kind);
      Math.abs(Z.clientX - a(g).startX) > 3 && (a(g).moved = true);
      const Be = Math.max(ve, Math.min(Oe, Math.round(a(g).start + (Z.clientX - a(g).startX) / v * (Oe - ve))));
      w(a(g).kind, Be);
    }
    function x() {
      if (!a(g)) return;
      const { kind: Z, moved: ve } = a(g);
      M(g, null), ve || b(Z === "tax" ? "budget" : "speed");
    }
    function R(Z) {
      var _a2;
      !a(g) || a(g).dragging || ((_a2 = Z.target) == null ? void 0 : _a2.closest(".scrub, .hud-tax, .hud-speed")) || M(g, null);
    }
    function O(Z) {
      if (!a(g)) return;
      if (Z.key === "Escape") {
        M(g, null);
        return;
      }
      const ve = Z.key === "ArrowRight" || Z.key === "ArrowUp" ? 1 : Z.key === "ArrowLeft" || Z.key === "ArrowDown" ? -1 : 0;
      if (!ve) return;
      Z.preventDefault(), Z.stopPropagation();
      const { min: Oe, max: Be } = S(a(g).kind);
      w(a(g).kind, Math.max(Oe, Math.min(Be, k(a(g).kind) + ve)));
    }
    var H = vy();
    vn("pointerdown", Lr, R), vn("keydown", Lr, O, true);
    let z;
    var le = I(H), fe = I(le), Te = I(fe);
    {
      let Z = oe(() => `$${a(t).toLocaleString()}`);
      ja(Te, {
        get value() {
          return a(Z);
        }
      });
    }
    E(fe), Sr(fe, (Z, ve) => xr == null ? void 0 : xr(Z, ve), () => "Money: click to see the Budget; click again to put it away");
    var Q = C(fe, 2), ce = I(Q), xe = I(ce);
    qv(xe, {
      get month() {
        return G.cityMonth;
      },
      get year() {
        return G.cityYear;
      }
    }), E(ce), Sr(ce, (Z, ve) => xr == null ? void 0 : xr(Z, ve), () => "The date: click to see the Graphs; click again to put them away");
    var Se = C(ce, 2), Ne = I(Se, true);
    E(Se), Sr(Se, (Z, ve) => xr == null ? void 0 : xr(Z, ve), () => "The city: click to see it and its Evaluation; click again to put them away"), E(Q), E(le);
    var he = C(le, 2), Ee = I(he), Pe = I(Ee);
    td(Pe, {
      compact: true
    }), E(Ee), Sr(Ee, (Z, ve) => xr == null ? void 0 : xr(Z, ve), () => "Demand for residential, commercial and industrial zones: click to see the Demand panel");
    var ue = C(Ee, 2), W = I(ue, true);
    E(ue), Sr(ue, (Z, ve) => xr == null ? void 0 : xr(Z, ve), () => "Tax: press and drag right for higher, left for lower. Click to see the Budget; click again to put it away");
    var D = C(ue, 2);
    let J;
    var _e = I(D, true);
    E(D), Sr(D, (Z, ve) => xr == null ? void 0 : xr(Z, ve), () => "Speed: press and drag right for faster, left for slower. Click to see the Speed panel; click again to put it away");
    var pe = C(D, 2);
    Kt(pe, (Z) => M(d, Z), () => a(d)), Sr(pe, (Z, ve) => xr == null ? void 0 : xr(Z, ve), () => "Keys and help (or press ?)"), E(he);
    var q = C(he, 2);
    {
      var ye = (Z) => {
        const ve = oe(() => S(a(g).kind));
        var Oe = my();
        let Be;
        var Ze = I(Oe), qe = I(Ze), _t = I(qe, true);
        E(qe);
        var K = C(qe), ie = I(K, true);
        E(K), E(Ze);
        var V = C(Ze, 2);
        Xt(V);
        var $e = C(V, 2), Xe = I($e), ut = I(Xe, true);
        E(Xe);
        var Qe = C(Xe), st = I(Qe, true);
        E(Qe), E($e), E(Oe), de(() => {
          ge(Oe, "aria-label", a(g).kind === "tax" ? "Tax rate" : "Speed"), Be = xt(Oe, "", Be, {
            left: `${a(g).left ?? ""}px`,
            top: `${a(g).top ?? ""}px`,
            width: "240px"
          }), ae(_t, a(g).kind === "tax" ? "Tax" : "Speed"), ae(ie, a(L)), ge(V, "min", a(ve).min), ge(V, "max", a(ve).max), Or(V, a(T)), ge(V, "aria-label", a(g).kind === "tax" ? "Tax rate" : "Speed"), ae(ut, a(g).kind === "tax" ? "lower" : "slower"), ae(st, a(g).kind === "tax" ? "higher" : "faster");
        }), se("input", V, (j) => a(g) && w(a(g).kind, Number(j.currentTarget.value))), Y(Z, Oe);
      };
      Ae(q, (Z) => {
        a(g) && Z(ye);
      });
    }
    var re = C(q, 2);
    {
      var Le = (Z) => {
        var ve = gy(), Oe = I(ve, true);
        E(ve), de(() => ae(Oe, Ot.lastToolFeedback)), Y(Z, ve);
      };
      Ae(re, (Z) => {
        Ot.lastToolFeedback && Z(Le);
      });
    }
    E(H), Kt(H, (Z) => M(c, Z), () => a(c)), de(() => {
      z = it(H, 1, "game-hud svelte-15fxgtu", null, z, {
        "beside-toggle": !jt.shown,
        "see-through": a(h)
      }), ge(Q, "title", a(r)), ae(Ne, G.cityName || "Micropolis"), ae(W, a(o)), J = it(D, 1, "hot hud-speed svelte-15fxgtu", null, J, {
        paused: G.simPaused
      }), ae(_e, a(i));
    }), se("click", fe, () => b("budget")), se("click", ce, () => b("graph")), se("click", Se, () => b("city", "evaluation")), se("click", Ee, () => b("demand")), se("pointerdown", ue, (Z) => A(Z, "tax")), se("pointermove", ue, $), se("pointerup", ue, x), vn("pointercancel", ue, x), se("pointerdown", D, (Z) => A(Z, "speed")), se("pointermove", D, $), se("pointerup", D, x), vn("pointercancel", D, x), se("click", pe, function(...Z) {
      nd == null ? void 0 : nd.apply(this, Z);
    }), Y(n, H), At();
  }
  Qt([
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
  var by = ee('<div class="help-row svelte-11f9ikf"><dt class="svelte-11f9ikf"><kbd class="svelte-11f9ikf"> </kbd></dt> <dd class="svelte-11f9ikf"> </dd></div>'), _y = ee('<section class="help-section svelte-11f9ikf"><h3 class="svelte-11f9ikf"> </h3> <dl class="help-list svelte-11f9ikf"></dl></section>'), Sy = ee('<div class="help-backdrop svelte-11f9ikf" role="presentation"></div> <div class="help-modal svelte-11f9ikf" role="dialog" aria-labelledby="help-title" aria-modal="true"><header class="help-header svelte-11f9ikf"><h2 id="help-title" class="svelte-11f9ikf">Keyboard shortcuts</h2> <button type="button" class="help-close svelte-11f9ikf" aria-label="Close help">\xD7</button></header> <div class="help-body svelte-11f9ikf"></div> <section class="help-section help-more svelte-11f9ikf"><h3 class="svelte-11f9ikf">Read more</h3> <ul class="svelte-11f9ikf"><li><a href="/guide.html" target="_blank" rel="noopener" class="svelte-11f9ikf">Playing Micropolis</a>: this screen, its panels and keys</li> <li><a href="/manual/tutorial.html" target="_blank" rel="noopener" class="svelte-11f9ikf">Tutorial</a>: build a city step by step</li> <li><a href="/manual/reference.html" target="_blank" rel="noopener" class="svelte-11f9ikf">Reference</a>: every tool, window and menu</li> <li><a href="/manual/inside.html" target="_blank" rel="noopener" class="svelte-11f9ikf">Inside the simulator</a>: how the city works</li> <li><a href="/manual/index.html" target="_blank" rel="noopener" class="svelte-11f9ikf">The whole manual</a></li> <li><a href="/about.html" target="_blank" rel="noopener" class="svelte-11f9ikf">About Micropolis</a></li></ul></section> <p class="help-footer svelte-11f9ikf">Micropolis in WebAssembly \u2014 classic SimCity lineage, ported by Don Hopkins. <a href="https://github.com/SimHacker/MicropolisCore" target="_blank" rel="noopener noreferrer" class="svelte-11f9ikf">GitHub</a></p></div>', 1);
  function ky(n, e) {
    Et(e, true);
    const t = oe(() => ho.open);
    function r() {
      ho.open = false;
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
    var c = Rn(), d = pt(c);
    {
      var h = (f) => {
        var b = Sy(), v = pt(b), g = C(v, 2), S = I(g), k = C(I(S), 2);
        E(S);
        var w = C(S, 2);
        mt(w, 21, () => wy, (T) => T.title, (T, L) => {
          var A = _y(), $ = I(A), x = I($, true);
          E($);
          var R = C($, 2);
          mt(R, 21, () => a(L).rows, (O) => O.keys + O.action, (O, H) => {
            var z = by(), le = I(z), fe = I(le), Te = I(fe, true);
            E(fe), E(le);
            var Q = C(le, 2), ce = I(Q, true);
            E(Q), E(z), de(() => {
              ae(Te, a(H).keys), ae(ce, a(H).action);
            }), Y(O, z);
          }), E(R), E(A), de(() => ae(x, a(L).title)), Y(T, A);
        }), E(w), Cn(4), E(g), se("click", v, r), se("click", k, r), Y(f, b);
      };
      Ae(d, (f) => {
        a(t) && f(h);
      });
    }
    Y(n, c), At();
  }
  Qt([
    "click"
  ]);
  const gn = "center", In = (n) => (n % 360 + 360) % 360, Tl = (n, e) => In(Math.atan2(n, -e) * 180 / Math.PI), dd = (n) => {
    const e = n * Math.PI / 180;
    return {
      x: Math.sin(e),
      y: -Math.cos(e)
    };
  }, jr = (n, e) => {
    const t = Math.abs(In(n) - In(e));
    return t > 180 ? 360 - t : t;
  }, Ka = 1e-9, fd = (n, e) => n.subtend >= 360 || jr(e, n.direction) <= n.subtend / 2 + Ka, hd = (n, e) => e.inner ?? n.center.radius, xy = (n, e, t) => t >= hd(n, e) && (e.outer == null || t < e.outer);
  function Ty(n, e, t) {
    const r = Math.hypot(e, t);
    if (r < n.center.radius) return n.center.target ? gn : null;
    const i = Tl(e, t);
    let o = null;
    for (const c of n.slices) c.enabled === false || !xy(n, c, r) || !fd(c, i) || (!o || jr(i, c.direction) < jr(i, o.direction) - Ka || Math.abs(jr(i, c.direction) - jr(i, o.direction)) <= Ka && (c.ring ?? 0) < (o.ring ?? 0)) && (o = c);
    return (o == null ? void 0 : o.id) ?? null;
  }
  function zc(n, e, t) {
    for (let r = n.length - 1; r >= 0; r--) {
      const i = n[r];
      if (e >= i.x && e < i.x + i.w && t >= i.y && t < i.y + i.h) return i.id;
    }
    return null;
  }
  function Ja(n, e, t) {
    const r = n.slices.filter((c) => c.enabled !== false);
    if (!r.length) return null;
    const i = Math.min(...r.map((c) => c.ring ?? 0));
    let o = null;
    for (const c of r) (c.ring ?? 0) !== i || !fd(c, e) || (!o || jr(e, c.direction) < jr(e, o.direction)) && (o = c);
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
  const da = 10;
  function Ay(n, e, t = false, r = {}) {
    const i = In(n), o = dd(i), c = i <= da || i >= 360 - da, d = Math.abs(i - 180) <= da;
    if (t) {
      const k = i < 180;
      return {
        x: o.x * e,
        y: o.y * e,
        anchor: k ? "start" : "end",
        baseline: "middle",
        rotate: k ? i - 90 : i + 90,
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
    ].map((k) => ({
      ...k,
      direction: In(k.direction)
    })).sort((k, w) => k.direction - w.direction), i = r.map((k, w) => {
      const T = r[(w + 1) % r.length], L = r.length === 1 ? 360 : In(T.direction - k.direction) || 360;
      return {
        from: k.direction,
        size: L,
        count: 0,
        share: 0
      };
    }), o = i.reduce((k, w) => k + w.size, 0);
    for (const k of i) k.share = e.length * k.size / o, k.count = Math.floor(k.share);
    let c = e.length - i.reduce((k, w) => k + w.count, 0);
    for (const k of [
      ...i
    ].sort((w, T) => T.share - T.count - (w.share - w.count))) {
      if (c-- <= 0) break;
      k.count++;
    }
    const d = r.map((k) => ({
      ...k,
      pinned: true
    }));
    let h = 0;
    for (const k of i) for (let w = 1; w <= k.count; w++) d.push({
      id: e[h++],
      direction: In(k.from + k.size * w / (k.count + 1)),
      pinned: false
    });
    d.sort((k, w) => k.direction - w.direction);
    const f = d.length;
    if (f === 1) return Ey(d, t);
    const b = (k) => In(d[(k + 1) % f].direction - d[k].direction) || 360, v = d.map((k, w) => b(w) / 2), g = d.map((k, w) => b((w + f - 1) % f) / 2);
    d.forEach((k, w) => {
      if (!k.pinned) return;
      const T = Math.min(g[w], v[w]);
      g[w] = v[w] = T, v[(w + f - 1) % f] = b((w + f - 1) % f) - T, g[(w + 1) % f] = b(w) - T;
    });
    const S = t.gap ?? 0;
    return d.map((k, w) => {
      const T = k.direction - g[w], L = k.direction + v[w], A = {
        id: k.id,
        direction: In((T + L) / 2),
        subtend: Math.max(0, L - T - S)
      };
      return t.inner !== void 0 && (A.inner = t.inner), t.outer !== void 0 && (A.outer = t.outer), t.ring !== void 0 && (A.ring = t.ring), A;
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
  function jc(n) {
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
      this.current = Ja(this.pie.shape, e) ?? this.current, this.current !== r && (this.nudged = 0), this.visible = true, this.clock(t);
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
      const e = this.pie.shape, t = () => Math.hypot(this.sx, this.sy) >= this.policy.minMotion ? Ja(e, Tl(this.sx, this.sy)) : this.current;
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
  var Ly = ee('<span class="state svelte-aa7qmt" aria-hidden="true"> </span>'), Oy = ee('<span class="mark svelte-aa7qmt" aria-hidden="true"> </span>'), Fy = ee('<span tabindex="-1"><!> <!></span>'), Ny = er('<circle class="shadow svelte-aa7qmt"></circle>'), Dy = er("<path></path>"), Uy = er('<path class="lit svelte-aa7qmt"></path>'), By = er('<line class="edge svelte-aa7qmt"></line>'), $y = er("<line></line>"), Wy = er('<line class="notch passed svelte-aa7qmt"></line>'), zy = ee("<div><!> <!></div>"), Hy = ee('<span class="title svelte-aa7qmt"> </span>'), Vy = ee("<span> </span>"), Yy = ee('<div role="menu"><svg width="2" height="2" viewBox="-1 -1 2 2" overflow="visible" aria-hidden="true" class="svelte-aa7qmt"><defs><radialGradient gradientUnits="userSpaceOnUse" cx="0" cy="0"><stop offset="0"></stop><stop></stop><stop></stop><stop offset="1" stop-opacity="0"></stop></radialGradient></defs><!><!><!><!><!><!><circle></circle></svg> <!> <!> <!> <span class="spoken svelte-aa7qmt" aria-live="assertive"> </span> <span class="spoken svelte-aa7qmt" aria-live="polite"> </span></div>'), jy = er('<svg class="virtual-pointer svelte-aa7qmt" width="13" height="20" viewBox="0 0 13 20" aria-hidden="true"><path d="M1 1 L1 16 L5 12 L8 19 L10 18 L7 11 L12 11 Z" fill="#000" stroke="#fff" stroke-width="1.2" stroke-linejoin="round"></path></svg>'), qy = ee("<!>  <!>", 1);
  function El(n, e) {
    Et(e, true);
    const t = (B, te = Yo, Fe = Yo, Ye = Yo) => {
      const Ge = oe(() => te().radio ? "menuitemradio" : te().checked !== void 0 ? "menuitemcheckbox" : "menuitem");
      var Ue = Fy(), gt = I(Ue);
      {
        var Rt = (an) => {
          var m = Ly(), dt = I(m, true);
          E(m), de(() => ae(dt, te().radio ? te().checked ? "\u25C9" : "\u25CB" : te().checked ? "\u2611" : "\u2610")), Y(an, m);
        };
        Ae(gt, (an) => {
          a(Ge) !== "menuitem" && an(Rt);
        });
      }
      var qt = C(gt, 1, true), nn = C(qt);
      {
        var Un = (an) => {
          var m = Oy(), dt = I(m, true);
          E(m), de((ar) => ae(dt, ar), [
            () => T(te())
          ]), Y(an, m);
        }, Fn = oe(() => T(te()));
        Ae(nn, (an) => {
          a(Fn) && an(Un);
        });
      }
      E(Ue), de((an, m) => {
        it(Ue, 1, $r([
          "label",
          {
            entry: Ye(),
            current: a(R) === Fe(),
            off: te().disabled,
            readout: te().readout,
            info: te().info || te().readout,
            wrap: te().wrap
          }
        ]), "svelte-aa7qmt"), ge(Ue, "role", a(Ge)), ge(Ue, "aria-checked", a(Ge) === "menuitem" ? void 0 : !!te().checked), xt(Ue, an), ge(Ue, "aria-disabled", te().disabled || void 0), ge(Ue, "aria-haspopup", te().submenu ? "menu" : void 0), ge(Ue, "aria-roledescription", te().info || te().readout ? "information" : void 0), ge(Ue, "title", te().about), ge(Ue, "data-target", Fe()), ae(qt, m);
      }, [
        () => jc(te().colors),
        () => yn(te(), Fe())
      ]), se("click", Ue, () => Ln(Fe())), Y(B, Ue);
    }, r = {
      pie: "\u{1F967}",
      menu: "\u2630",
      command: ""
    };
    let i = Mt(e, "pressed", 3, true), o = Mt(e, "pinned", 3, false), c = Mt(e, "policy", 19, () => ({})), d = Mt(e, "shadow", 19, () => ({})), h = Mt(e, "lock", 3, false), f = Mt(e, "backSlice", 3, false), b = Mt(e, "title", 3, true), v = Mt(e, "describe", 3, true), g = Mt(e, "edgeSlide", 3, false), S = Mt(e, "marks", 3, r), k = Mt(e, "layout", 19, () => ({})), w = null;
    const T = (B) => {
      if (!S()) return "";
      const te = {
        ...r,
        ...S()
      };
      return B.submenu ? Vc(B.submenu) ? te.pie : te.menu : B.info || B.readout || B.disabled ? "" : te.command;
    };
    let L = X(Ct([]));
    const A = oe(() => a(L).length ? a(L)[a(L).length - 1].pie : e.pie), $ = oe(() => a(L).length ? a(L)[a(L).length - 1].at : e.at);
    let x = {
      x: 0,
      y: 0
    }, R = X(null), O = X(false), H = X(0), z = X(0), le = 0, fe = X(void 0);
    const Te = oe(() => {
      var _a2;
      return ((_a2 = a(A).labels) == null ? void 0 : _a2.radius) ?? 60;
    }), Q = oe(() => e.radius ?? a(Te) + 44), ce = oe(() => a(A).shape.center.radius), xe = oe(() => e.edge ?? a(ce) + Math.max(12, (a(Te) - a(ce)) * 0.55)), Se = oe(() => d().radius ?? a(Te) + 64), Ne = oe(() => a(Se) + 96), he = oe(() => d().opacity ?? 0.72), Ee = oe(() => a(he) * 0.55), Pe = oe(() => a(A).linear ? 4 : 10), ue = oe(() => !!a(A).linear), W = 96;
    let D = X(Ct({
      top: -(a(Te) + 24),
      bottom: a(Te) + 24
    }));
    const J = (B, te) => {
      const Fe = B * Math.PI / 180;
      return {
        x: +(Math.sin(Fe) * te).toFixed(3),
        y: +(-Math.cos(Fe) * te).toFixed(3)
      };
    }, _e = oe(() => a(A).shape.slices.length < 2 ? [] : a(A).shape.slices.map((B) => B.direction - B.subtend / 2)), pe = oe(() => a(R) && a(R) !== gn ? a(A).shape.slices.find((B) => (B.id === a(R) || a(R).startsWith(`${B.id}.`)) && !!a(A).items[B.id]) : void 0), q = `pie-shadow-${Math.random().toString(36).slice(2, 9)}`, ye = {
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
    let re = null;
    function Le(B, te) {
      re && re.item !== B && Z(), !(!(B == null ? void 0 : B.preview) || B.disabled || (re == null ? void 0 : re.n) === te) && (re = {
        item: B,
        n: te
      }, B.preview(te));
    }
    function Z() {
      var _a2, _b2;
      const B = re;
      re = null, (_b2 = B == null ? void 0 : (_a2 = B.item).preview) == null ? void 0 : _b2.call(_a2, null);
    }
    function ve() {
      var _a2;
      if (w) {
        if (M(H, w.pulled, true), w.open) {
          const B = w.current && w.current !== gn ? Pn(a(A), w.current) : void 0;
          (B == null ? void 0 : B.pull) && M(z, w.pullFrom(w.current), true), Le(B, a(H));
        }
        w.current !== a(R) && (M(R, w.current, true), (_a2 = e.onhighlight) == null ? void 0 : _a2.call(e, a(R), a(R) ? Pn(a(A), a(R)) : void 0)), M(O, o() || w.visible, true);
      }
    }
    function Oe(B, te = false) {
      var _a2, _b2;
      if (ve(), !!B) {
        if ("read" in B) {
          Me(B.read);
          return;
        }
        if ("cancelled" in B && !te && a(L).length && (B = {
          chosen: Zi
        }), "chosen" in B) {
          const Fe = B.chosen, Ye = Fe === gn ? void 0 : Pn(a(A), Fe);
          if ((Ye == null ? void 0 : Ye.preview) && ((re == null ? void 0 : re.item) !== Ye && Le(Ye, 1), re = null), Fe === Zi && a(L).length) {
            M(L, a(L).slice(0, -1).map((Ge, Ue, gt) => Ue === gt.length - 1 ? {
              ...Ge,
              at: {
                ...x
              }
            } : Ge), true), a(L).length || M(Be, {
              ...x
            }, true), Ke(false);
            return;
          }
          if (Ye && Vc(Ye.submenu)) {
            const Ge = a(A).shape.slices.find((Ue) => Ue.id === Fe.split(".")[0]);
            M(L, [
              ...a(L),
              {
                pie: f() ? Cy(Ye.submenu, (Ge == null ? void 0 : Ge.direction) ?? 0) : Ye.submenu,
                at: {
                  ...x
                }
              }
            ], true), Ke(false);
            return;
          }
          nt(), M(L, [], true), ut(), (_a2 = e.onchoose) == null ? void 0 : _a2.call(e, Fe, Ye);
          return;
        }
        nt(), M(L, [], true), ut(), (_b2 = e.oncancel) == null ? void 0 : _b2.call(e);
      }
    }
    let Be = X(null);
    const Ze = oe(() => a(Be) ?? e.at);
    let qe = X(Ct({
      x: 0,
      y: 0
    }));
    const _t = oe(() => {
      const B = (a(L).length ? a($) : a(Ze)) ?? e.at;
      return B ? {
        x: B.x + a(qe).x,
        y: B.y + a(qe).y
      } : null;
    });
    let K = X(null), ie = false, V = false;
    const $e = () => typeof document < "u" && !!document.pointerLockElement;
    function Xe() {
      var _a2, _b2;
      if ($e() || typeof document > "u") return;
      const B = document.documentElement;
      try {
        const te = (_a2 = B.requestPointerLock) == null ? void 0 : _a2.call(B);
        V = true, (_b2 = te == null ? void 0 : te.catch) == null ? void 0 : _b2.call(te, () => V = false);
      } catch {
        V = false;
      }
    }
    function ut() {
      V && (V = false, typeof document < "u" && document.pointerLockElement === document.documentElement && document.exitPointerLock());
    }
    function Qe() {
      const B = a(_t);
      w && B && $e() && M(K, {
        x: B.x + w.x,
        y: B.y + w.y
      }, true);
    }
    vt(() => (a(_t), sr(Qe), document.addEventListener("pointerlockchange", Qe), () => document.removeEventListener("pointerlockchange", Qe)));
    function st(B) {
      x = {
        x: B.clientX,
        y: B.clientY
      };
      const te = a(_t);
      if (B.clientX, B.clientY, !w || !te) return;
      const Fe = !!document.pointerLockElement;
      Fe ? w.motion(B.movementX, B.movementY, B.timeStamp) : w.pointer(B.clientX - te.x, B.clientY - te.y, B.timeStamp), M(K, Fe ? {
        x: te.x + w.x,
        y: te.y + w.y
      } : null, true), ve();
    }
    function j(B) {
      !w || o() || (B.preventDefault(), B.stopPropagation());
    }
    function ke() {
      const B = (Ye) => {
        Ye.preventDefault(), Ye.stopPropagation(), te();
      }, te = () => {
        window.removeEventListener("click", B, true), clearTimeout(Fe);
      };
      window.addEventListener("click", B, true);
      const Fe = setTimeout(te, 400);
    }
    function Ie(B) {
      !w || o() || (B.preventDefault(), B.stopPropagation(), w.press(B.timeStamp), ve());
    }
    function He(B) {
      !w || o() || (B.preventDefault(), B.stopPropagation(), ie = false, $e() || M(K, null), Oe(w.release(B.timeStamp)), w || ke());
    }
    const et = /* @__PURE__ */ new Set(), ot = {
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
    function tt(B) {
      et.delete(B.key);
    }
    function yt(B) {
      var _a2, _b2;
      if (!w) return;
      if (B.key === "Escape") {
        B.preventDefault(), Oe(w.cancel(), true);
        return;
      }
      if (ot[B.key] && a(ue)) {
        B.preventDefault(), B.stopPropagation(), w.step(B.key === "ArrowDown" || B.key === "ArrowRight" ? 1 : -1, B.timeStamp), ve();
        return;
      }
      if (ot[B.key]) {
        B.preventDefault(), B.stopPropagation(), et.add(B.key);
        let Ye = 0, Ge = 0;
        for (const Ue of et) Ye += ot[Ue][0], Ge += ot[Ue][1];
        (Ye || Ge) && w.aim(Tl(Ye, Ge), B.timeStamp), ve();
        return;
      }
      if (B.key === "Tab") {
        B.preventDefault(), B.stopPropagation(), w.step(B.shiftKey ? -1 : 1, B.timeStamp), ve();
        return;
      }
      if (B.key === "Enter" || B.key === " ") {
        B.preventDefault(), B.stopPropagation(), Oe(w.choose(B.timeStamp), true);
        return;
      }
      if ((B.key === "+" || B.key === "=" || B.key === "-") && a(R) && ((_a2 = Pn(a(A), a(R))) == null ? void 0 : _a2.pull)) {
        B.preventDefault(), B.stopPropagation(), w.nudge(B.key === "-" ? -1 : 1), ve();
        return;
      }
      const te = ye[B.code];
      if (te === void 0) return;
      B.preventDefault();
      const Fe = te === "center" ? a(A).shape.center.target ? gn : null : Ja(a(A).shape, te);
      Fe && (Fe === gn || a(A).items[Fe] && !((_b2 = a(A).items[Fe]) == null ? void 0 : _b2.disabled)) && Oe({
        chosen: Fe
      });
    }
    function Ut() {
      w && (w.tick(performance.now()), ve(), a(O) || (le = requestAnimationFrame(Ut)));
    }
    function Ke(B = i()) {
      if (nt(), !e.at) return;
      M(qe, {
        x: 0,
        y: 0
      }, true), M(K, null), a(L).length || a(Be) ? {
        ...x
      } : {
        ...e.at
      }, w = new Ry(a(A), c());
      const te = performance.now();
      ie = B && !o(), ie && !a(L).length && !a(Be) && ({
        ...e.at
      }, h() && Xe()), B && !o() ? w.press(te) : w.openClicked(te), ve(), Qe(), window.addEventListener("pointermove", st, true), window.addEventListener("pointerdown", Ie, true), window.addEventListener("pointerup", He, true), window.addEventListener("keydown", yt, true), window.addEventListener("keyup", tt, true);
      for (const Fe of [
        "mousedown",
        "mouseup",
        "click",
        "auxclick",
        "contextmenu"
      ]) window.addEventListener(Fe, j, true);
      a(O) || (le = requestAnimationFrame(Ut));
    }
    function nt() {
      if (Z(), w = null, M(R, null), M(H, 0), M(O, false), !(typeof window > "u")) {
        cancelAnimationFrame(le), window.removeEventListener("pointermove", st, true), window.removeEventListener("pointerdown", Ie, true), window.removeEventListener("pointerup", He, true), window.removeEventListener("keydown", yt, true), window.removeEventListener("keyup", tt, true);
        for (const B of [
          "mousedown",
          "mouseup",
          "click",
          "auxclick",
          "contextmenu"
        ]) window.removeEventListener(B, j, true);
        et.clear();
      }
    }
    vt(() => (e.at, e.pie, o(), sr(() => {
      M(L, [], true), M(Be, null), Ke();
    }), () => sr(nt))), cl(() => {
      nt(), ut();
    }), vt(() => {
      if (!a(O) || !a(fe) || !e.at) return;
      const B = a(fe), te = a(_t) ?? e.at, Fe = requestAnimationFrame(() => {
        var _a2;
        if (!w) return;
        const Ye = [
          ...B.querySelectorAll(".group")
        ].map((Ge) => Ge.getBoundingClientRect());
        if (Ye.length) {
          const Ge = a(ue) ? -1 / 0 : a(xe), Ue = Math.round(Math.min(-Ge, ...Ye.map((Rt) => Rt.top - te.y))), gt = Math.round(Math.max(Ge, ...Ye.map((Rt) => Rt.bottom - te.y)));
          (Ue !== a(D).top || gt !== a(D).bottom) && M(D, {
            top: Ue,
            bottom: gt
          }, true);
        }
        if (Ye.length && !a(qe).x && !a(qe).y && !It && typeof innerWidth == "number") {
          const Ue = (_a2 = B.querySelector(".title")) == null ? void 0 : _a2.getBoundingClientRect(), Rt = v() && (!!a(A).note || Object.values(a(A).items).some((dt) => dt == null ? void 0 : dt.about)) ? [
            ...Ye,
            {
              left: te.x,
              right: te.x,
              top: te.y + a(D).bottom + a(Pe),
              bottom: te.y + a(D).bottom + a(Pe) + W
            }
          ] : [
            ...Ye
          ];
          Ue && Rt.push({
            left: te.x - Ue.width / 2,
            right: te.x + Ue.width / 2,
            top: te.y + a(D).top - a(Pe) - Ue.height,
            bottom: te.y + a(D).top - a(Pe)
          });
          const qt = Math.min(...Rt.map((dt) => dt.left)), nn = Math.max(...Rt.map((dt) => dt.right)), Un = Math.min(...Rt.map((dt) => dt.top)), Fn = Math.max(...Rt.map((dt) => dt.bottom)), an = qt < 4 ? 4 - qt : nn > innerWidth - 4 ? innerWidth - 4 - nn : 0, m = Un < 4 ? 4 - Un : Fn > innerHeight - 4 ? innerHeight - 4 - Fn : 0;
          if (an || m) {
            const dt = {
              x: Math.round(an),
              y: Math.round(m)
            };
            g() ? rn(dt) : M(qe, dt, true);
            return;
          }
        }
        w.targets = [
          ...B.querySelectorAll("[data-target]")
        ].map((Ge) => {
          const Ue = Ge.getBoundingClientRect();
          return {
            id: Ge.dataset.target ?? "",
            x: Ue.left - te.x,
            y: Ue.top - te.y,
            w: Ue.width,
            h: Ue.height
          };
        });
      });
      return () => cancelAnimationFrame(Fe);
    });
    let It = false;
    function rn(B) {
      It = true;
      const te = performance.now(), Fe = 180, Ye = (Ge) => {
        const Ue = Math.min(1, (Ge - te) / Fe), gt = 1 - (1 - Ue) ** 3;
        M(qe, {
          x: Math.round(B.x * gt),
          y: Math.round(B.y * gt)
        }, true);
        const Rt = a(_t);
        w && Rt && $e() && M(K, {
          x: Rt.x + w.x,
          y: Rt.y + w.y
        }, true), Ue < 1 && w ? requestAnimationFrame(Ye) : It = false;
      };
      requestAnimationFrame(Ye);
    }
    const yn = (B, te) => {
      var _a2;
      return ((_a2 = B == null ? void 0 : B.pull) == null ? void 0 : _a2.text) && a(R) === te && a(H) ? B.pull.text(a(H)) : B == null ? void 0 : B.label;
    }, at = oe(() => {
      const B = a(R) && a(R) !== gn ? Pn(a(A), a(R)) : void 0, te = (B == null ? void 0 : B.pull) && a(A).shape.slices.find((Ge) => {
        var _a2;
        return Ge.id === ((_a2 = a(R)) == null ? void 0 : _a2.split(".")[0]);
      });
      if (!(B == null ? void 0 : B.pull) || !te) return [];
      const { step: Fe, most: Ye = 1 / 0 } = B.pull;
      return Array.from({
        length: Math.max(0, Math.min(Ye, Math.floor(a(H)) + Math.ceil(120 / Fe), 400) - 1)
      }, (Ge, Ue) => {
        const gt = J(te.direction, a(z) + (Ue + 1) * Fe), [Rt, qt] = [
          J(te.direction + 90, 1).x,
          J(te.direction + 90, 1).y
        ], nn = (Ue + 2) % 10 && Fe < 10 ? 4 : 9;
        return {
          x1: gt.x - Rt * nn,
          y1: gt.y - qt * nn,
          x2: gt.x + Rt * nn,
          y2: gt.y + qt * nn,
          passed: Ue + 2 <= a(H)
        };
      });
    }), dn = oe(() => {
      var _a2;
      const B = a(R) && a(R) !== gn ? Pn(a(A), a(R)) : void 0, te = ((_a2 = B == null ? void 0 : B.pull) == null ? void 0 : _a2.smooth) && a(A).shape.slices.find((Fe) => {
        var _a3;
        return Fe.id === ((_a3 = a(R)) == null ? void 0 : _a3.split(".")[0]);
      });
      return !(B == null ? void 0 : B.pull) || !te ? null : {
        a: J(te.direction, a(ce)),
        b: J(te.direction, a(H) <= 1 ? a(ce) + (a(z) - a(ce)) * a(H) : a(z) + (a(H) - 1) * B.pull.step)
      };
    });
    let sn = X(null), fn = X(0);
    vt(() => {
      a(hn), a(_t), a(qe);
      const B = a(sn);
      if (!B || typeof innerWidth != "number") return;
      const te = requestAnimationFrame(() => {
        const Fe = B.getBoundingClientRect(), Ye = 4, Ge = Fe.left - a(fn), Ue = Fe.right - a(fn);
        M(fn, Ge < Ye ? Ye - Ge : Ue > innerWidth - Ye ? innerWidth - Ye - Ue : 0, true);
      });
      return () => cancelAnimationFrame(te);
    });
    const _n = oe(() => {
      var _a2;
      return a(R) && a(R) !== gn ? ((_a2 = Pn(a(A), a(R))) == null ? void 0 : _a2.about) ?? "" : "";
    }), hn = oe(() => a(_n) || (a(R) ? "" : a(A).note ?? ""));
    function Ln(B) {
      var _a2;
      const te = Pn(a(A), B);
      !o() || !te || te.disabled || ((te.info || te.readout) && !te.submenu ? Me(B) : (_a2 = e.onchoose) == null ? void 0 : _a2.call(e, B, te));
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
      }[B.anchor], Fe = {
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
      }[B.justify], Ge = B.flow === "up" || B.flow === "down" ? {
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
        translate: `${te[0]} ${Fe[0]}`,
        origin: `${te[1]} ${Fe[1]}`,
        align: Ge
      };
    }
    const yr = (B) => (B ?? "").replace(/\s*\n\s*/g, " "), Sn = (B) => B ? B.submenu ? ", submenu" : B.info || B.readout ? ", information" : B.disabled ? ", unavailable" : B.radio || B.checked !== void 0 ? B.checked ? ", checked" : ", not checked" : "" : "";
    let wt = X("");
    function Me(B) {
      var _a2;
      const te = Pn(a(A), B), Fe = [
        yr(te == null ? void 0 : te.label),
        te == null ? void 0 : te.about
      ].filter(Boolean).join(". ");
      M(wt, a(wt) === Fe ? `${Fe} ` : Fe, true), (_a2 = e.onread) == null ? void 0 : _a2.call(e, B, te);
    }
    var Ht = qy(), en = pt(Ht);
    {
      var tn = (B) => {
        const te = oe(() => a(_t) ?? e.at);
        var Fe = Yy();
        let Ye;
        var Ge = I(Fe), Ue = I(Ge), gt = I(Ue), Rt = I(gt);
        xt(Rt, "", {}, {
          "stop-color": "var(--pie-shadow)"
        });
        var qt = C(Rt);
        xt(qt, "", {}, {
          "stop-color": "var(--pie-shadow)"
        });
        var nn = C(qt);
        xt(nn, "", {}, {
          "stop-color": "var(--pie-shadow)"
        });
        var Un = C(nn);
        xt(Un, "", {}, {
          "stop-color": "var(--pie-shadow)"
        }), E(gt), E(Ue);
        var Fn = C(Ue);
        {
          var an = (Ve) => {
            var We = Ny();
            de(() => {
              ge(We, "r", a(Ne)), ge(We, "fill", `url(#${q})`);
            }), Y(Ve, We);
          };
          Ae(Fn, (Ve) => {
            a(ue) || Ve(an);
          });
        }
        var m = C(Fn);
        {
          var dt = (Ve) => {
            var We = Rn(), ft = pt(We);
            mt(ft, 17, () => a(A).shape.slices, (mn) => mn.id, (mn, cn) => {
              const Qr = oe(() => a(A).items[a(cn).id]);
              var Bn = Dy();
              de((Yn) => {
                var _a2;
                ge(Bn, "d", Yn), ge(Bn, "data-slot", a(cn).id), it(Bn, 0, $r([
                  "hit",
                  {
                    off: !a(Qr) || a(cn).enabled === false || ((_a2 = a(Qr)) == null ? void 0 : _a2.disabled)
                  }
                ]), "svelte-aa7qmt");
              }, [
                () => Hc(a(A).shape, a(cn), a(Q))
              ]), se("click", Bn, () => Ln(a(cn).id)), Y(mn, Bn);
            }), Y(Ve, We);
          };
          Ae(m, (Ve) => {
            o() && !a(ue) && Ve(dt);
          });
        }
        var ar = C(m);
        {
          var Fi = (Ve) => {
            var We = Uy();
            de((ft) => ge(We, "d", ft), [
              () => Hc(a(A).shape, a(pe), a(xe))
            ]), Y(Ve, We);
          };
          Ae(ar, (Ve) => {
            a(pe) && !a(ue) && Ve(Fi);
          });
        }
        var kn = C(ar);
        mt(kn, 17, () => a(ue) ? [] : a(_e), Ys, (Ve, We) => {
          const ft = oe(() => J(a(We), a(ce))), mn = oe(() => J(a(We), a(xe)));
          var cn = By();
          de(() => {
            ge(cn, "x1", a(ft).x), ge(cn, "y1", a(ft).y), ge(cn, "x2", a(mn).x), ge(cn, "y2", a(mn).y);
          }), Y(Ve, cn);
        });
        var Dr = C(kn);
        mt(Dr, 17, () => a(at), Ys, (Ve, We) => {
          var ft = $y();
          de(() => {
            ge(ft, "x1", a(We).x1), ge(ft, "y1", a(We).y1), ge(ft, "x2", a(We).x2), ge(ft, "y2", a(We).y2), it(ft, 0, $r([
              "notch",
              {
                passed: a(We).passed
              }
            ]), "svelte-aa7qmt");
          }), Y(Ve, ft);
        });
        var F = C(Dr);
        {
          var me = (Ve) => {
            var We = Wy();
            de(() => {
              ge(We, "x1", a(dn).a.x), ge(We, "y1", a(dn).a.y), ge(We, "x2", a(dn).b.x), ge(We, "y2", a(dn).b.y);
            }), Y(Ve, We);
          };
          Ae(F, (Ve) => {
            a(dn) && Ve(me);
          });
        }
        var ze = C(F);
        E(Ge);
        var rt = C(Ge, 2);
        mt(rt, 17, () => a(A).shape.slices, (Ve) => Ve.id, (Ve, We) => {
          const ft = oe(() => a(A).items[a(We).id]);
          var mn = Rn(), cn = pt(mn);
          {
            var Qr = (Bn) => {
              const Yn = oe(() => {
                var _a2;
                return Ay(a(We).direction, a(Te), (_a2 = a(A).labels) == null ? void 0 : _a2.rotate, {
                  ...k(),
                  ...a(A).labels,
                  ...a(ft).layout
                });
              }), ei = oe(() => On(a(Yn)));
              var Ur = zy();
              let _s;
              var Ss = I(Ur);
              {
                var Lo = (rr) => {
                  t(rr, () => a(ft), () => a(We).id, () => false);
                };
                Ae(Ss, (rr) => {
                  a(ft).label && rr(Lo);
                });
              }
              var ti = C(Ss, 2);
              mt(ti, 17, () => a(ft).list ?? [], Ys, (rr, ks, Br) => {
                t(rr, () => a(ks), () => `${a(We).id}.${Br}`, () => true);
              }), E(Ur), de(() => {
                it(Ur, 1, $r([
                  "group",
                  `flow-${a(Yn).flow}`
                ]), "svelte-aa7qmt"), _s = xt(Ur, "", _s, {
                  left: `${a(Yn).x ?? ""}px`,
                  top: `${a(Yn).y ?? ""}px`,
                  translate: a(ei).translate,
                  "transform-origin": a(ei).origin,
                  "align-items": a(ue) ? "stretch" : a(ei).align,
                  transform: a(Yn).rotate ? `rotate(${a(Yn).rotate}deg)` : void 0
                });
              }), Y(Bn, Ur);
            };
            Ae(cn, (Bn) => {
              var _a2;
              a(ft) && (a(ft).label || ((_a2 = a(ft).list) == null ? void 0 : _a2.length)) && Bn(Qr);
            });
          }
          Y(Ve, mn);
        });
        var St = C(rt, 2);
        {
          var De = (Ve) => {
            var We = Hy();
            let ft;
            var mn = I(We, true);
            E(We), de(() => {
              ft = xt(We, "", ft, {
                "--t": `${a(D).top - a(Pe)}px`
              }), ae(mn, a(A).label);
            }), Y(Ve, We);
          };
          Ae(St, (Ve) => {
            b() && a(A).label && Ve(De);
          });
        }
        var pn = C(St, 2);
        {
          var lt = (Ve) => {
            var We = Vy();
            let ft;
            var mn = I(We, true);
            E(We), Kt(We, (cn) => M(sn, cn), () => a(sn)), de(() => {
              it(We, 1, $r([
                "about",
                {
                  note: !a(_n)
                }
              ]), "svelte-aa7qmt"), ft = xt(We, "", ft, {
                "--d": `${a(D).bottom + a(Pe)}px`,
                "--dw": "416px",
                "--dh": "96px",
                "--ds": `${a(fn) ?? ""}px`
              }), ae(mn, a(hn));
            }), Y(Ve, We);
          };
          Ae(pn, (Ve) => {
            v() && a(hn) && Ve(lt);
          });
        }
        var Vt = C(pn, 2), kt = I(Vt, true);
        E(Vt);
        var ln = C(Vt, 2), nr = I(ln, true);
        E(ln), E(Fe), Kt(Fe, (Ve) => M(fe, Ve), () => a(fe)), de((Ve, We) => {
          it(Fe, 1, $r([
            "pie",
            {
              pinned: o(),
              linear: a(ue)
            }
          ]), "svelte-aa7qmt"), Ye = xt(Fe, Ve, Ye, {
            left: `${a(te).x ?? ""}px`,
            top: `${a(te).y ?? ""}px`
          }), ge(Fe, "aria-label", a(A).label ?? "Pie menu"), ge(gt, "id", q), ge(gt, "r", a(Ne)), ge(Rt, "stop-opacity", a(Ee)), ge(qt, "offset", 0.55 * a(Te) / a(Ne)), ge(qt, "stop-opacity", a(Ee)), ge(nn, "offset", a(Se) / a(Ne)), ge(nn, "stop-opacity", a(he)), ge(ze, "r", a(ue) ? 0 : a(ce)), it(ze, 0, $r([
            "center",
            {
              current: a(R) === gn,
              target: a(A).shape.center.target
            }
          ]), "svelte-aa7qmt"), ae(kt, We), ae(nr, a(wt));
        }, [
          () => jc({
            ...e.colors,
            ...a(A).colors
          }),
          () => a(R) === gn ? "Centre" : a(R) ? `${yr(yn(Pn(a(A), a(R)), a(R)))}${Sn(Pn(a(A), a(R)))}${a(_n) ? `. ${a(_n)}` : ""}` : ""
        ]), Y(B, Fe);
      };
      Ae(en, (B) => {
        e.at && a(O) && B(tn);
      });
    }
    var Oi = C(en, 2);
    {
      var Dn = (B) => {
        var te = jy();
        let Fe;
        de(() => Fe = xt(te, "", Fe, {
          left: `${a(K).x ?? ""}px`,
          top: `${a(K).y ?? ""}px`
        })), Y(B, te);
      };
      Ae(Oi, (B) => {
        a(K) && B(Dn);
      });
    }
    Y(n, Ht), At();
  }
  Qt([
    "click"
  ]);
  var Xy = er('<rect height="1"></rect>'), Gy = er('<svg class="svg-pointer svelte-psqoir" data-part="pointer" aria-hidden="true" shape-rendering="crispEdges"></svg>');
  function Ky(n, e) {
    Et(e, true);
    let t = Mt(e, "hotX", 3, 0), r = Mt(e, "hotY", 3, 0), i = Mt(e, "at", 19, () => ({
      x: 0,
      y: 0
    })), o = Mt(e, "scale", 3, 1), c = Mt(e, "dark", 3, "#000"), d = Mt(e, "light", 3, "#fff"), h = X(Ct(i().x)), f = X(Ct(i().y));
    const b = oe(() => {
      const w = [];
      return e.rows.forEach((T, L) => {
        let A = 0;
        for (; A < T.length; ) {
          const $ = T[A];
          if ($ !== "X" && $ !== ".") {
            A++;
            continue;
          }
          let x = A;
          for (; x < T.length && T[x] === $; ) x++;
          w.push({
            x: A,
            y: L,
            w: x - A,
            dark: $ === "X"
          }), A = x;
        }
      }), w;
    }), v = oe(() => Math.max(...e.rows.map((w) => w.length)));
    function g(w) {
      M(h, w.clientX, true), M(f, w.clientY, true);
    }
    var S = Gy();
    vn("pointermove", Lr, g), vn("pointerdown", Lr, g);
    let k;
    mt(S, 21, () => a(b), Ys, (w, T) => {
      var L = Xy();
      de(() => {
        ge(L, "x", a(T).x), ge(L, "y", a(T).y), ge(L, "width", a(T).w), ge(L, "fill", a(T).dark ? c() : d());
      }), Y(w, L);
    }), E(S), de(() => {
      ge(S, "width", a(v) * o()), ge(S, "height", e.rows.length * o()), ge(S, "viewBox", `0 0 ${a(v) ?? ""} ${e.rows.length ?? ""}`), k = xt(S, "", k, {
        left: `${a(h) - t() * o()}px`,
        top: `${a(f) - r() * o()}px`
      });
    }), Y(n, S), At();
  }
  function br(n) {
    const e = fs[n];
    return {
      label: e.label,
      about: e.disabled ? `${e.label}: not yet` : `${e.label}, ${ml(e)}`,
      action: n,
      ...e.disabled ? {
        disabled: true
      } : {}
    };
  }
  const fa = (n) => ((90 - n) % 360 + 360) % 360;
  function Jy() {
    const n = Ji({
      count: 6,
      first: fa(270),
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
      first: fa(270),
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
      first: fa(0),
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
  var Zy = ee('<div class="instant-tip svelte-g597px" role="tooltip"> </div>');
  function Qy(n, e) {
    Et(e, true);
    let t = X(null), r = X(0), i = X(0);
    vt(() => {
      if (bn.text, bn.x, bn.y, !a(t) || !bn.text) return;
      const h = a(t).getBoundingClientRect();
      M(r, Math.max(6, Math.min(innerWidth - h.width - 6, bn.x - h.width / 2)), true), M(i, bn.y + h.height > innerHeight - 6 ? Math.max(6, bn.below - h.height - 6) : bn.y, true);
    });
    var o = Rn(), c = pt(o);
    {
      var d = (h) => {
        var f = Zy();
        let b;
        var v = I(f, true);
        E(f), Kt(f, (g) => M(t, g), () => a(t)), de(() => {
          b = xt(f, "", b, {
            left: `${a(r) ?? ""}px`,
            top: `${a(i) ?? ""}px`
          }), ae(v, bn.text);
        }), Y(h, f);
      };
      Ae(c, (h) => {
        bn.text && h(d);
      });
    }
    Y(n, o), At();
  }
  const Ir = Ct({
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
  ], Ml = (n, e) => `${t0[n] ?? ""} ${e}`;
  var n0 = ee('<p class="waiting svelte-16u5g1o" role="status">The year is waiting for its budget.</p>'), r0 = ee('<div class="service indent svelte-16u5g1o"><label class="slider svelte-16u5g1o"><span class="name svelte-16u5g1o"> </span> <input type="range" min="0" max="100" step="1" class="svelte-16u5g1o"/> <span class="num svelte-16u5g1o"> </span></label> <div class="detail svelte-16u5g1o"> </div></div>'), i0 = ee('<button type="button" class="svelte-16u5g1o">Cancel</button>'), s0 = ee('<div data-panel-body="budget"><!> <section class="group"><h3 class="group-title">Taxes</h3> <label class="slider indent svelte-16u5g1o"><span class="name svelte-16u5g1o">Tax rate:</span> <input type="range" min="0" max="20" step="1" class="svelte-16u5g1o"/> <span class="num svelte-16u5g1o"> </span></label></section> <section class="group"><h3 class="group-title">Funding</h3> <!></section> <section class="group"><h3 class="group-title">This year</h3> <dl class="rows"><dt>Taxes collected</dt> <dd> </dd> <dt>Cash flow</dt> <dd> </dd> <dt>Previous funds</dt> <dd> </dd> <dt>Current funds</dt> <dd> </dd></dl></section> <div class="controls svelte-16u5g1o"><label class="check svelte-16u5g1o"><input type="checkbox"/> Auto-budget</label> <label class="check svelte-16u5g1o"><input type="checkbox"/> Pause</label></div> <div class="actions svelte-16u5g1o"><!> <button type="button" class="continue svelte-16u5g1o"> </button></div></div>');
  function o0(n, e) {
    Et(e, true);
    const t = oe(ly), r = oe(() => G.simPaused), i = () => void $t.dispatch("sim.toggle-pause", {
      source: "panel"
    });
    function o() {
      a(t).waiting && ud(), G.simPaused && i();
    }
    var c = s0(), d = I(c);
    {
      var h = (W) => {
        var D = n0();
        Y(W, D);
      };
      Ae(d, (W) => {
        a(t).waiting && W(h);
      });
    }
    var f = C(d, 2), b = C(I(f), 2), v = C(I(b), 2);
    Xt(v);
    var g = C(v, 2), S = I(g);
    E(g), E(b), E(f);
    var k = C(f, 2), w = C(I(k), 2);
    mt(w, 16, () => ld, (W) => W, (W, D) => {
      const J = oe(() => a(t)[D]);
      var _e = r0(), pe = I(_e), q = I(pe), ye = I(q);
      E(q);
      var re = C(q, 2);
      Xt(re);
      var Le = C(re, 2), Z = I(Le);
      E(Le), E(pe);
      var ve = C(pe, 2), Oe = I(ve);
      E(ve), E(_e), de((Be, Ze, qe, _t) => {
        ae(ye, `${ay[D] ?? ""}:`), Or(re, Be), ae(Z, `${Ze ?? ""}%`), ae(Oe, `${qe ?? ""} of ${_t ?? ""} requested`);
      }, [
        () => Math.round(a(J).percent * 100),
        () => Math.round(a(J).percent * 100),
        () => Ar(a(J).granted),
        () => Ar(a(J).requested)
      ]), se("input", re, (Be) => cd(D, Number(Be.currentTarget.value) / 100)), Y(W, _e);
    }), E(k);
    var T = C(k, 2), L = C(I(T), 2), A = C(I(L), 2), $ = I(A, true);
    E(A);
    var x = C(A, 4);
    let R;
    var O = I(x, true);
    E(x);
    var H = C(x, 4), z = I(H, true);
    E(H);
    var le = C(H, 4), fe = I(le, true);
    E(le), E(L), E(T);
    var Te = C(T, 2), Q = I(Te), ce = I(Q);
    Xt(ce), Cn(), E(Q);
    var xe = C(Q, 2), Se = I(xe);
    Xt(Se), Cn(), E(xe), E(Te);
    var Ne = C(Te, 2), he = I(Ne);
    {
      var Ee = (W) => {
        var D = i0();
        se("click", D, function(...J) {
          dy == null ? void 0 : dy.apply(this, J);
        }), Y(W, D);
      };
      Ae(he, (W) => {
        a(t).waiting && W(Ee);
      });
    }
    var Pe = C(he, 2), ue = I(Pe, true);
    E(Pe), E(Ne), E(c), de((W, D, J, _e) => {
      Or(v, a(t).tax), ae(S, `${a(t).tax ?? ""}%`), ae($, W), R = it(x, 1, "", null, R, {
        negative: a(t).cashFlow < 0,
        positive: a(t).cashFlow > 0
      }), ae(O, D), ae(z, J), ae(fe, _e), Nn(ce, a(t).auto), Nn(Se, a(r)), Pe.disabled = !a(r) && !a(t).waiting, ae(ue, a(t).waiting ? "Accept and continue" : "Continue");
    }, [
      () => Ar(a(t).collected),
      () => Ar(a(t).cashFlow),
      () => Ar(a(t).previous),
      () => Ar(a(t).current)
    ]), se("input", v, (W) => xl(Number(W.currentTarget.value))), se("change", ce, (W) => cy(W.currentTarget.checked)), se("change", Se, i), se("click", Pe, o), Y(n, c), At();
  }
  Qt([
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
  function Ks(n, e) {
    const t = gd(n);
    if (!e.saveFile(yi)) throw new Error("the engine could not save the city");
    const r = t.readFile(yi).slice();
    return t.unlink(yi), r;
  }
  function Za(n, e, t) {
    const r = gd(n);
    r.writeFile(yi, t);
    const i = e.loadCity(yi);
    return r.unlink(yi), i;
  }
  const a0 = "micropolis", mo = "cities";
  function l0() {
    return new Promise((n, e) => {
      const t = indexedDB.open(a0, 1);
      t.onupgradeneeded = () => {
        t.result.objectStoreNames.contains(mo) || t.result.createObjectStore(mo, {
          keyPath: "id"
        });
      }, t.onsuccess = () => n(t.result), t.onerror = () => e(t.error);
    });
  }
  async function ko(n, e) {
    const t = await l0();
    try {
      return await new Promise((r, i) => {
        const o = e(t.transaction(mo, n).objectStore(mo));
        o.onsuccess = () => r(o.result), o.onerror = () => i(o.error);
      });
    } finally {
      t.close();
    }
  }
  async function c0() {
    return (await ko("readonly", (e) => e.getAll())).map(({ bytes: e, game: t, ...r }) => r).sort((e, t) => t.savedAt - e.savedAt);
  }
  async function u0(n) {
    const e = {
      ...n,
      id: n.id ?? crypto.randomUUID(),
      savedAt: Date.now()
    };
    await ko("readwrite", (o) => o.put(e));
    const { bytes: t, game: r, ...i } = e;
    return i;
  }
  async function ha(n) {
    return ko("readonly", (e) => e.get(n));
  }
  async function d0(n) {
    await ko("readwrite", (e) => e.delete(n));
  }
  function Us(n, e) {
    const t = URL.createObjectURL(new Blob([
      n
    ], {
      type: "application/octet-stream"
    })), r = document.createElement("a");
    r.href = t, r.download = e, r.click(), setTimeout(() => URL.revokeObjectURL(t), 1e3);
  }
  const f0 = (n) => `${n.trim().replace(/[^A-Za-z0-9]+/g, "-").replace(/^-|-$/g, "") || "city"}.cty`, Cl = Symbol.for("yaml.alias"), Qa = Symbol.for("yaml.document"), Rr = Symbol.for("yaml.map"), vd = Symbol.for("yaml.pair"), or = Symbol.for("yaml.scalar"), Mi = Symbol.for("yaml.seq"), Vn = Symbol.for("yaml.node.type"), Ci = (n) => !!n && typeof n == "object" && n[Vn] === Cl, ms = (n) => !!n && typeof n == "object" && n[Vn] === Qa, gs = (n) => !!n && typeof n == "object" && n[Vn] === Rr, Zt = (n) => !!n && typeof n == "object" && n[Vn] === vd, Wt = (n) => !!n && typeof n == "object" && n[Vn] === or, vs = (n) => !!n && typeof n == "object" && n[Vn] === Mi;
  function Gt(n) {
    if (n && typeof n == "object") switch (n[Vn]) {
      case Rr:
      case Mi:
        return true;
    }
    return false;
  }
  function Jt(n) {
    if (n && typeof n == "object") switch (n[Vn]) {
      case Cl:
      case Rr:
      case or:
      case Mi:
        return true;
    }
    return false;
  }
  const yd = (n) => (Wt(n) || Gt(n)) && !!n.anchor, Yr = Symbol("break visit"), h0 = Symbol("skip children"), es = Symbol("remove node");
  function Ii(n, e) {
    const t = p0(e);
    ms(n) ? fi(null, n.contents, t, Object.freeze([
      n
    ])) === es && (n.contents = null) : fi(null, n, t, Object.freeze([]));
  }
  Ii.BREAK = Yr;
  Ii.SKIP = h0;
  Ii.REMOVE = es;
  function fi(n, e, t, r) {
    const i = m0(n, e, t, r);
    if (Jt(i) || Zt(i)) return g0(n, r, i), fi(n, i, t, r);
    if (typeof i != "symbol") {
      if (Gt(e)) {
        r = Object.freeze(r.concat(e));
        for (let o = 0; o < e.items.length; ++o) {
          const c = fi(o, e.items[o], t, r);
          if (typeof c == "number") o = c - 1;
          else {
            if (c === Yr) return Yr;
            c === es && (e.items.splice(o, 1), o -= 1);
          }
        }
      } else if (Zt(e)) {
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
    if (gs(e)) return (_a2 = t.Map) == null ? void 0 : _a2.call(t, n, e, r);
    if (vs(e)) return (_b2 = t.Seq) == null ? void 0 : _b2.call(t, n, e, r);
    if (Zt(e)) return (_c2 = t.Pair) == null ? void 0 : _c2.call(t, n, e, r);
    if (Wt(e)) return (_d2 = t.Scalar) == null ? void 0 : _d2.call(t, n, e, r);
    if (Ci(e)) return (_e = t.Alias) == null ? void 0 : _e.call(t, n, e, r);
  }
  function g0(n, e, t) {
    const r = e[e.length - 1];
    if (Gt(r)) r.items[n] = t;
    else if (Zt(r)) n === "key" ? r.key = t : r.value = t;
    else if (ms(r)) r.contents = t;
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
      if (e && r.length > 0 && Jt(e.contents)) {
        const o = {};
        Ii(e.contents, (c, d) => {
          Jt(d) && d.tag && (o[d.tag] = true);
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
          if (typeof c == "object" && c.anchor && (Wt(c.node) || Gt(c.node))) c.node.anchor = c.anchor;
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
      if (!ms(e)) throw new TypeError("A document argument is required");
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
      if (o >= 0 && (d.count += 1, d.aliasCount === 0 && (d.aliasCount = Js(i, c, r)), d.count * d.aliasCount > o)) {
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
  function Js(n, e, t) {
    if (Ci(e)) {
      const r = e.resolve(n), i = t && r && t.get(r);
      return i ? i.count * i.aliasCount : 0;
    } else if (Gt(e)) {
      let r = 0;
      for (const i of e.items) {
        const o = Js(n, i, t);
        o > r && (r = o);
      }
      return r;
    } else if (Zt(e)) {
      const r = Js(n, e.key, t), i = Js(n, e.value, t);
      return Math.max(r, i);
    }
    return 1;
  }
  const Sd = (n) => !n || typeof n != "function" && typeof n != "object";
  class Je extends Il {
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
  Je.BLOCK_FOLDED = "BLOCK_FOLDED";
  Je.BLOCK_LITERAL = "BLOCK_LITERAL";
  Je.PLAIN = "PLAIN";
  Je.QUOTE_DOUBLE = "QUOTE_DOUBLE";
  Je.QUOTE_SINGLE = "QUOTE_SINGLE";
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
  function cs(n, e, t) {
    var _a2, _b2, _c2;
    if (ms(n) && (n = n.contents), Jt(n)) return n;
    if (Zt(n)) {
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
        const v = new Je(n);
        return h && (h.node = v), v;
      }
      f = n instanceof Map ? c[Rr] : Symbol.iterator in Object(n) ? c[Mi] : c[Rr];
    }
    o && (o(f), delete t.onTagObj);
    const b = (f == null ? void 0 : f.createNode) ? f.createNode(t.schema, n, t) : typeof ((_c2 = f == null ? void 0 : f.nodeClass) == null ? void 0 : _c2.from) == "function" ? f.nodeClass.from(t.schema, n, t) : new Je(n);
    return e ? b.tag = e : f.default || (b.tag = f.tag), h && (h.node = b), b;
  }
  function go(n, e, t) {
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
    return cs(r, void 0, {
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
      return e && (t.schema = e), t.items = t.items.map((r) => Jt(r) || Zt(r) ? r.clone(e) : r), this.range && (t.range = this.range.slice()), t;
    }
    addIn(e, t) {
      if (Yi(e)) this.add(t);
      else {
        const [r, ...i] = e, o = this.get(r, true);
        if (Gt(o)) o.addIn(i, t);
        else if (o === void 0 && this.schema) this.set(r, go(this.schema, i, t));
        else throw new Error(`Expected YAML collection at ${r}. Remaining path: ${i}`);
      }
    }
    deleteIn(e) {
      const [t, ...r] = e;
      if (r.length === 0) return this.delete(t);
      const i = this.get(t, true);
      if (Gt(i)) return i.deleteIn(r);
      throw new Error(`Expected YAML collection at ${t}. Remaining path: ${r}`);
    }
    getIn(e, t) {
      const [r, ...i] = e, o = this.get(r, true);
      return i.length === 0 ? !t && Wt(o) ? o.value : o : Gt(o) ? o.getIn(i, t) : void 0;
    }
    hasAllNullValues(e) {
      return this.items.every((t) => {
        if (!Zt(t)) return false;
        const r = t.value;
        return r == null || e && Wt(r) && r.value == null && !r.commentBefore && !r.comment && !r.tag;
      });
    }
    hasIn(e) {
      const [t, ...r] = e;
      if (r.length === 0) return this.has(t);
      const i = this.get(t, true);
      return Gt(i) ? i.hasIn(r) : false;
    }
    setIn(e, t) {
      const [r, ...i] = e;
      if (i.length === 0) this.set(r, t);
      else {
        const o = this.get(r, true);
        if (Gt(o)) o.setIn(i, t);
        else if (o === void 0 && this.schema) this.set(r, go(this.schema, i, t));
        else throw new Error(`Expected YAML collection at ${r}. Remaining path: ${i}`);
      }
    }
  }
  const S0 = (n) => n.replace(/^(?!$)(?: $)?/gm, "#");
  function dr(n, e) {
    return /^\n+$/.test(n) ? n.substring(1) : e ? n.replace(/^(?! *$)/gm, e) : n;
  }
  const qr = (n, e, t) => n.endsWith(`
`) ? dr(t, e) : t.includes(`
`) ? `
` + dr(t, e) : (n.endsWith(" ") ? "" : " ") + t, xd = "flow", el = "block", Zs = "quoted";
  function xo(n, e, t = "flow", { indentAtStart: r, lineWidth: i = 80, minContentWidth: o = 20, onFold: c, onOverflow: d } = {}) {
    if (!i || i < 0) return n;
    i < o && (o = 0);
    const h = Math.max(1 + o, 1 + i - e.length);
    if (n.length <= h) return n;
    const f = [], b = {};
    let v = i - e.length;
    typeof r == "number" && (r > i - Math.max(2, o) ? f.push(0) : v = i - r);
    let g, S, k = false, w = -1, T = -1, L = -1;
    t === el && (w = Xc(n, w, e.length), w !== -1 && (v = w + h));
    for (let $; $ = n[w += 1]; ) {
      if (t === Zs && $ === "\\") {
        switch (T = w, n[w + 1]) {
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
        L = w;
      }
      if ($ === `
`) t === el && (w = Xc(n, w, e.length)), v = w + e.length + h, g = void 0;
      else {
        if ($ === " " && S && S !== " " && S !== `
` && S !== "	") {
          const x = n[w + 1];
          x && x !== " " && x !== `
` && x !== "	" && (g = w);
        }
        if (w >= v) if (g) f.push(g), v = g + h, g = void 0;
        else if (t === Zs) {
          for (; S === " " || S === "	"; ) S = $, $ = n[w += 1], k = true;
          const x = w > L + 1 ? w - 2 : T - 1;
          if (b[x]) return n;
          f.push(x), b[x] = true, v = x + h, g = void 0;
        } else k = true;
      }
      S = $;
    }
    if (k && d && d(), f.length === 0) return n;
    c && c();
    let A = n.slice(0, f[0]);
    for (let $ = 0; $ < f.length; ++$) {
      const x = f[$], R = f[$ + 1] || n.length;
      x === 0 ? A = `
${e}${n.slice(0, R)}` : (t === Zs && b[x] && (A += `${n[x]}\\`), A += `
${e}${n.slice(x + 1, R)}`);
    }
    return A;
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
  const To = (n, e) => ({
    indentAtStart: e ? n.indent.length : n.indentAtStart,
    lineWidth: n.options.lineWidth,
    minContentWidth: n.options.minContentWidth
  }), Eo = (n) => /^(%|---|\.\.\.)/m.test(n);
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
    const { implicitKey: r } = e, i = e.options.doubleQuotedMinMultiLineLength, o = e.indent || (Eo(n) ? "  " : "");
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
    return c = d ? c + t.slice(d) : t, r ? c : xo(c, o, Zs, To(e, false));
  }
  function tl(n, e) {
    if (e.options.singleQuote === false || e.implicitKey && n.includes(`
`) || /[ \t]\n|\n[ \t]/.test(n)) return ts(n, e);
    const t = e.indent || (Eo(n) ? "  " : ""), r = "'" + n.replace(/'/g, "''").replace(/\n+/g, `$&
${t}`) + "'";
    return e.implicitKey ? r : xo(r, t, xd, To(e, false));
  }
  function pi(n, e) {
    const { singleQuote: t } = e.options;
    let r;
    if (t === false) r = ts;
    else {
      const i = n.includes('"'), o = n.includes("'");
      i && !o ? r = tl : o && !i ? r = ts : r = t ? tl : ts;
    }
    return r(n, e);
  }
  let nl;
  try {
    nl = new RegExp(`(^|(?<!
))
+(?!
|$)`, "g");
  } catch {
    nl = /\n+(?!\n|$)/g;
  }
  function Qs({ comment: n, type: e, value: t }, r, i, o) {
    const { blockQuote: c, commentString: d, lineWidth: h } = r.options;
    if (!c || /\n[\t ]+$/.test(t)) return pi(t, r);
    const f = r.indent || (r.forceBlockIndent || Eo(t) ? "  " : ""), b = c === "literal" ? true : c === "folded" || e === Je.BLOCK_FOLDED ? false : e === Je.BLOCK_LITERAL ? true : !k0(t, h, f.length);
    if (!t) return b ? `|
` : `>
`;
    let v, g;
    for (g = t.length; g > 0; --g) {
      const R = t[g - 1];
      if (R !== `
` && R !== "	" && R !== " ") break;
    }
    let S = t.substring(g);
    const k = S.indexOf(`
`);
    k === -1 ? v = "-" : t === S || k !== S.length - 1 ? (v = "+", o && o()) : v = "", S && (t = t.slice(0, -S.length), S[S.length - 1] === `
` && (S = S.slice(0, -1)), S = S.replace(nl, `$&${f}`));
    let w = false, T, L = -1;
    for (T = 0; T < t.length; ++T) {
      const R = t[T];
      if (R === " ") w = true;
      else if (R === `
`) L = T;
      else break;
    }
    let A = t.substring(0, L < T ? L + 1 : T);
    A && (t = t.substring(A.length), A = A.replace(/\n+/g, `$&${f}`));
    let x = (w ? f ? "2" : "1" : "") + v;
    if (n && (x += " " + d(n.replace(/ ?[\r\n]+/g, " ")), i && i()), !b) {
      const R = t.replace(/\n+/g, `
$&`).replace(/(?:^|\n)([\t ].*)(?:([\n\t ]*)\n(?![\n\t ]))?/g, "$1$2").replace(/\n+/g, `$&${f}`);
      let O = false;
      const H = To(r, true);
      c !== "folded" && e !== Je.BLOCK_FOLDED && (H.onOverflow = () => {
        O = true;
      });
      const z = xo(`${A}${R}${S}`, f, el, H);
      if (!O) return `>${x}
${f}${z}`;
    }
    return t = t.replace(/\n+/g, `$&${f}`), `|${x}
${f}${A}${t}${S}`;
  }
  function x0(n, e, t, r) {
    const { type: i, value: o } = n, { actualString: c, implicitKey: d, indent: h, indentStep: f, inFlow: b } = e;
    if (d && o.includes(`
`) || b && /[[\]{},]/.test(o)) return pi(o, e);
    if (/^[\n\t ,[\]{}#&*!|>'"%@`]|^[?-]$|^[?-][ \t]|[\n:][ \t]|[ \t]\n|[\n\t ]#|[\n\t :]$/.test(o)) return d || b || !o.includes(`
`) ? pi(o, e) : Qs(n, e, t, r);
    if (!d && !b && i !== Je.PLAIN && o.includes(`
`)) return Qs(n, e, t, r);
    if (Eo(o)) {
      if (h === "") return e.forceBlockIndent = true, Qs(n, e, t, r);
      if (d && h === f) return pi(o, e);
    }
    const v = o.replace(/\n+/g, `$&
${h}`);
    if (c) {
      const g = (w) => {
        var _a2;
        return w.default && w.tag !== "tag:yaml.org,2002:str" && ((_a2 = w.test) == null ? void 0 : _a2.test(v));
      }, { compat: S, tags: k } = e.doc.schema;
      if (k.some(g) || (S == null ? void 0 : S.some(g))) return pi(o, e);
    }
    return d ? v : xo(v, h, xd, To(e, false));
  }
  function Ll(n, e, t, r) {
    const { implicitKey: i, inFlow: o } = e, c = typeof n.value == "string" ? n : Object.assign({}, n, {
      value: String(n.value)
    });
    let { type: d } = n;
    d !== Je.QUOTE_DOUBLE && /[\x00-\x08\x0b-\x1f\x7f-\x9f\u{D800}-\u{DFFF}]/u.test(c.value) && (d = Je.QUOTE_DOUBLE);
    const h = (b) => {
      switch (b) {
        case Je.BLOCK_FOLDED:
        case Je.BLOCK_LITERAL:
          return i || o ? pi(c.value, e) : Qs(c, e, t, r);
        case Je.QUOTE_DOUBLE:
          return ts(c.value, e);
        case Je.QUOTE_SINGLE:
          return tl(c.value, e);
        case Je.PLAIN:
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
    if (Wt(e)) {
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
    const i = [], o = (Wt(n) || Gt(n)) && n.anchor;
    o && wd(o) && (t.add(o), i.push(`&${o}`));
    const c = n.tag ?? (e.default ? null : e.tag);
    return c && i.push(r.directives.tagString(c)), i.join(" ");
  }
  function Ti(n, e, t, r) {
    var _a2;
    if (Zt(n)) return n.toString(e, t, r);
    if (Ci(n)) {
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
    i ?? (i = T0(e.doc.schema.tags, o));
    const c = E0(o, i, e);
    c.length > 0 && (e.indentAtStart = (e.indentAtStart ?? 0) + c.length + 1);
    const d = typeof i.stringify == "function" ? i.stringify(o, e, t, r) : Wt(o) ? Ll(o, e, t, r) : o.toString(e, t, r);
    return c ? Wt(o) || d[0] === "{" || d[0] === "[" ? `${c} ${d}` : `${c}
${e.indent}${d}` : d;
  }
  function A0({ key: n, value: e }, t, r, i) {
    const { allNullValues: o, doc: c, indent: d, indentStep: h, options: { commentString: f, indentSeq: b, simpleKeys: v } } = t;
    let g = Jt(n) && n.comment || null;
    if (v) {
      if (g) throw new Error("With simple keys, key nodes cannot have comments");
      if (Gt(n) || !Jt(n) && typeof n == "object") {
        const H = "With simple keys, collection cannot be used as a key value";
        throw new Error(H);
      }
    }
    let S = !v && (!n || g && e == null && !t.inFlow || Gt(n) || (Wt(n) ? n.type === Je.BLOCK_FOLDED || n.type === Je.BLOCK_LITERAL : typeof n == "object"));
    t = Object.assign({}, t, {
      allNullValues: false,
      implicitKey: !S && (v || !o),
      indent: d + h
    });
    let k = false, w = false, T = Ti(n, t, () => k = true, () => w = true);
    if (!S && !t.inFlow && T.length > 1024) {
      if (v) throw new Error("With simple keys, single line scalar must not span more than 1024 characters");
      S = true;
    }
    if (t.inFlow) {
      if (o || e == null) return k && r && r(), T === "" ? "?" : S ? `? ${T}` : T;
    } else if (o && !v || e == null && S) return T = `? ${T}`, g && !k ? T += qr(T, t.indent, f(g)) : w && i && i(), T;
    k && (g = null), S ? (g && (T += qr(T, t.indent, f(g))), T = `? ${T}
${d}:`) : (T = `${T}:`, g && (T += qr(T, t.indent, f(g))));
    let L, A, $;
    Jt(e) ? (L = !!e.spaceBefore, A = e.commentBefore, $ = e.comment) : (L = false, A = null, $ = null, e && typeof e == "object" && (e = c.createNode(e))), t.implicitKey = false, !S && !g && Wt(e) && (t.indentAtStart = T.length + 1), w = false, !b && h.length >= 2 && !t.inFlow && !S && vs(e) && !e.flow && !e.tag && !e.anchor && (t.indent = t.indent.substring(2));
    let x = false;
    const R = Ti(e, t, () => x = true, () => w = true);
    let O = " ";
    if (g || L || A) {
      if (O = L ? `
` : "", A) {
        const H = f(A);
        O += `
${dr(H, t.indent)}`;
      }
      R === "" && !t.inFlow ? O === `
` && $ && (O = `

`) : O += `
${t.indent}`;
    } else if (!S && Gt(e)) {
      const H = R[0], z = R.indexOf(`
`), le = z !== -1, fe = t.inFlow ?? e.flow ?? e.items.length === 0;
      if (le || !fe) {
        let Te = false;
        if (le && (H === "&" || H === "!")) {
          let Q = R.indexOf(" ");
          H === "&" && Q !== -1 && Q < z && R[Q + 1] === "!" && (Q = R.indexOf(" ", Q + 1)), (Q === -1 || z < Q) && (Te = true);
        }
        Te || (O = `
${t.indent}`);
      }
    } else (R === "" || R[0] === `
`) && (O = "");
    return T += O + R, t.inFlow ? x && r && r() : $ && !x ? T += qr(T, t.indent, f($)) : w && i && i(), T;
  }
  function Ed(n, e) {
    (n === "debug" || n === "warn") && console.warn(e);
  }
  const Bs = "<<", vr = {
    identify: (n) => n === Bs || typeof n == "symbol" && n.description === Bs,
    default: "key",
    tag: "tag:yaml.org,2002:merge",
    test: /^<<$/,
    resolve: () => Object.assign(new Je(Symbol(Bs)), {
      addToJSMap: Ad
    }),
    stringify: () => Bs
  }, P0 = (n, e) => (vr.identify(e) || Wt(e) && (!e.type || e.type === Je.PLAIN) && vr.identify(e.value)) && (n == null ? void 0 : n.doc.schema.tags.some((t) => t.tag === vr.tag && t.default));
  function Ad(n, e, t) {
    const r = Pd(n, t);
    if (vs(r)) for (const i of r.items) pa(n, e, i);
    else if (Array.isArray(r)) for (const i of r) pa(n, e, i);
    else pa(n, e, r);
  }
  function pa(n, e, t) {
    const r = Pd(n, t);
    if (!gs(r)) throw new Error("Merge sources must be maps or map aliases");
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
    if (Jt(t) && t.addToJSMap) t.addToJSMap(n, e, r);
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
    if (Jt(n) && (t == null ? void 0 : t.doc)) {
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
    const r = cs(n, void 0, t), i = cs(e, void 0, t);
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
      return Jt(t) && (t = t.clone(e)), Jt(r) && (r = r.clone(e)), new Tn(t, r);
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
    for (let k = 0; k < e.length; ++k) {
      const w = e[k];
      let T = null;
      if (Jt(w)) !v && w.spaceBefore && g.push(""), vo(t, g, w.commentBefore, v), w.comment && (T = w.comment);
      else if (Zt(w)) {
        const A = Jt(w.key) ? w.key : null;
        A && (!v && A.spaceBefore && g.push(""), vo(t, g, A.commentBefore, v));
      }
      v = false;
      let L = Ti(w, b, () => T = null, () => v = true);
      T && (L += qr(L, o, f(T))), v && T && (v = false), g.push(r + L);
    }
    let S;
    if (g.length === 0) S = i.start + i.end;
    else {
      S = g[0];
      for (let k = 1; k < g.length; ++k) {
        const w = g[k];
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
    for (let k = 0; k < n.length; ++k) {
      const w = n[k];
      let T = null;
      if (Jt(w)) w.spaceBefore && v.push(""), vo(e, v, w.commentBefore, false), w.comment && (T = w.comment);
      else if (Zt(w)) {
        const A = Jt(w.key) ? w.key : null;
        A && (A.spaceBefore && v.push(""), vo(e, v, A.commentBefore, false), A.comment && (f = true));
        const $ = Jt(w.value) ? w.value : null;
        $ ? ($.comment && (T = $.comment), $.commentBefore && (f = true)) : w.value == null && (A == null ? void 0 : A.comment) && (T = A.comment);
      }
      T && (f = true);
      let L = Ti(w, h, () => T = null);
      f || (f = v.length > b || L.includes(`
`)), k < n.length - 1 ? L += "," : e.options.trailingComma && (e.options.lineWidth > 0 && (f || (f = v.reduce((A, $) => A + $.length + 2, 2) + (L.length + 2) > e.options.lineWidth)), f && (L += ",")), T && (L += qr(L, r, d(T))), v.push(L), b = v.length;
    }
    const { start: g, end: S } = t;
    if (v.length === 0) return g + S;
    if (!f) {
      const k = v.reduce((w, T) => w + T.length + 2, 2);
      f = e.options.lineWidth > 0 && k > e.options.lineWidth;
    }
    if (f) {
      let k = g;
      for (const w of v) k += w ? `
${o}${i}${w}` : `
`;
      return `${k}
${i}${S}`;
    } else return `${g}${c}${v.join(" ")}${c}${S}`;
  }
  function vo({ indent: n, options: { commentString: e } }, t, r, i) {
    if (r && i && (r = r.replace(/^\n+/, "")), r) {
      const o = dr(e(r), n);
      t.push(o.trimStart());
    }
  }
  function Xr(n, e) {
    const t = Wt(e) ? e.value : e;
    for (const r of n) if (Zt(r) && (r.key === e || r.key === t || Wt(r.key) && r.key.value === t)) return r;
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
      Zt(e) ? r = e : !e || typeof e != "object" || !("key" in e) ? r = new Tn(e, e == null ? void 0 : e.value) : r = new Tn(e.key, e.value);
      const i = Xr(this.items, r.key), o = (_a2 = this.schema) == null ? void 0 : _a2.sortMapEntries;
      if (i) {
        if (!t) throw new Error(`Key ${r.key} already set`);
        Wt(i.value) && Sd(r.value) ? i.value.value = r.value : i.value = r.value;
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
      return (!t && Wt(i) ? i.value : i) ?? void 0;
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
      for (const i of this.items) if (!Zt(i)) throw new Error(`Map items must all be pairs; found ${JSON.stringify(i)} instead`);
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
      return gs(n) || e("Expected a mapping for this tag"), n;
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
      const t = $s(e);
      return typeof t != "number" ? false : this.items.splice(t, 1).length > 0;
    }
    get(e, t) {
      const r = $s(e);
      if (typeof r != "number") return;
      const i = this.items[r];
      return !t && Wt(i) ? i.value : i;
    }
    has(e) {
      const t = $s(e);
      return typeof t == "number" && t < this.items.length;
    }
    set(e, t) {
      const r = $s(e);
      if (typeof r != "number") throw new Error(`Expected a valid index, not ${e}.`);
      const i = this.items[r];
      Wt(i) && Sd(t) ? i.value = t : this.items[r] = t;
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
          o.items.push(cs(d, void 0, r));
        }
      }
      return o;
    }
  }
  function $s(n) {
    let e = Wt(n) ? n.value : n;
    return e && typeof e == "string" && (e = Number(e)), typeof e == "number" && Number.isInteger(e) && e >= 0 ? e : null;
  }
  const Li = {
    collection: "seq",
    default: true,
    nodeClass: Jr,
    tag: "tag:yaml.org,2002:seq",
    resolve(n, e) {
      return vs(n) || e("Expected a sequence for this tag"), n;
    },
    createNode: (n, e, t) => Jr.from(n, e, t)
  }, Ao = {
    identify: (n) => typeof n == "string",
    default: true,
    tag: "tag:yaml.org,2002:str",
    resolve: (n) => n,
    stringify(n, e, t, r) {
      return e = Object.assign({
        actualString: true
      }, e), Ll(n, e, t, r);
    }
  }, Po = {
    identify: (n) => n == null,
    createNode: () => new Je(null),
    default: true,
    tag: "tag:yaml.org,2002:null",
    test: /^(?:~|[Nn]ull|NULL)?$/,
    resolve: () => new Je(null),
    stringify: ({ source: n }, e) => typeof n == "string" && Po.test.test(n) ? n : e.options.nullStr
  }, Fl = {
    identify: (n) => typeof n == "boolean",
    default: true,
    tag: "tag:yaml.org,2002:bool",
    test: /^(?:[Tt]rue|TRUE|[Ff]alse|FALSE)$/,
    resolve: (n) => new Je(n[0] === "t" || n[0] === "T"),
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
      const e = new Je(parseFloat(n)), t = n.indexOf(".");
      return t !== -1 && n[n.length - 1] === "0" && (e.minFractionDigits = n.length - t - 1), e;
    },
    stringify: tr
  }, Mo = (n) => typeof n == "bigint" || Number.isInteger(n), Nl = (n, e, t, { intAsBigInt: r }) => r ? BigInt(n) : parseInt(n.substring(e), t);
  function Od(n, e, t) {
    const { value: r } = n;
    return Mo(r) && r >= 0 ? t + r.toString(e) : tr(n);
  }
  const Fd = {
    identify: (n) => Mo(n) && n >= 0,
    default: true,
    tag: "tag:yaml.org,2002:int",
    format: "OCT",
    test: /^0o[0-7]+$/,
    resolve: (n, e, t) => Nl(n, 2, 8, t),
    stringify: (n) => Od(n, 8, "0o")
  }, Nd = {
    identify: Mo,
    default: true,
    tag: "tag:yaml.org,2002:int",
    test: /^[-+]?[0-9]+$/,
    resolve: (n, e, t) => Nl(n, 0, 10, t),
    stringify: tr
  }, Dd = {
    identify: (n) => Mo(n) && n >= 0,
    default: true,
    tag: "tag:yaml.org,2002:int",
    format: "HEX",
    test: /^0x[0-9a-fA-F]+$/,
    resolve: (n, e, t) => Nl(n, 2, 16, t),
    stringify: (n) => Od(n, 16, "0x")
  }, R0 = [
    Ri,
    Li,
    Ao,
    Po,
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
  const Ws = ({ value: n }) => JSON.stringify(n), L0 = [
    {
      identify: (n) => typeof n == "string",
      default: true,
      tag: "tag:yaml.org,2002:str",
      resolve: (n) => n,
      stringify: Ws
    },
    {
      identify: (n) => n == null,
      createNode: () => new Je(null),
      default: true,
      tag: "tag:yaml.org,2002:null",
      test: /^null$/,
      resolve: () => null,
      stringify: Ws
    },
    {
      identify: (n) => typeof n == "boolean",
      default: true,
      tag: "tag:yaml.org,2002:bool",
      test: /^true$|^false$/,
      resolve: (n) => n === "true",
      stringify: Ws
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
      stringify: Ws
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
      if (e ?? (e = Je.BLOCK_LITERAL), e !== Je.QUOTE_DOUBLE) {
        const h = Math.max(r.options.lineWidth - r.indent.length, r.options.minContentWidth), f = Math.ceil(d.length / h), b = new Array(f);
        for (let v = 0, g = 0; v < f; ++v, g += h) b[v] = d.substr(g, h);
        d = b.join(e === Je.BLOCK_LITERAL ? `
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
    if (vs(n)) for (let t = 0; t < n.items.length; ++t) {
      let r = n.items[t];
      if (!Zt(r)) {
        if (gs(r)) {
          r.items.length > 1 && e("Each pair must have its own sequence indicator");
          const i = r.items[0] || new Tn(new Je(null));
          if (r.commentBefore && (i.key.commentBefore = i.key.commentBefore ? `${r.commentBefore}
${i.key.commentBefore}` : r.commentBefore), r.comment) {
            const o = i.value ?? i.key;
            o.comment = o.comment ? `${r.comment}
${o.comment}` : r.comment;
          }
          r = i;
        }
        n.items[t] = Zt(r) ? r : new Tn(r);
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
        if (Zt(i) ? (o = Hn(i.key, "", t), c = Hn(i.value, o, t)) : o = Hn(i, "", t), r.has(o)) throw new Error("Ordered maps must not include duplicate keys");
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
      for (const { key: i } of t.items) Wt(i) && (r.includes(i.value) ? e(`Ordered maps must not include duplicate keys: ${i.value}`) : r.push(i.value));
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
    resolve: () => new Je(true),
    stringify: $d
  }, zd = {
    identify: (n) => n === false,
    default: true,
    tag: "tag:yaml.org,2002:bool",
    test: /^(?:N|n|[Nn]o|NO|[Ff]alse|FALSE|[Oo]ff|OFF)$/,
    resolve: () => new Je(false),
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
      const e = new Je(parseFloat(n.replace(/_/g, ""))), t = n.indexOf(".");
      if (t !== -1) {
        const r = n.substring(t + 1).replace(/_/g, "");
        r[r.length - 1] === "0" && (e.minFractionDigits = r.length);
      }
      return e;
    },
    stringify: tr
  }, ys = (n) => typeof n == "bigint" || Number.isInteger(n);
  function Co(n, e, t, { intAsBigInt: r }) {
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
    if (ys(r)) {
      const i = r.toString(e);
      return r < 0 ? "-" + t + i.substr(1) : t + i;
    }
    return tr(n);
  }
  const B0 = {
    identify: ys,
    default: true,
    tag: "tag:yaml.org,2002:int",
    format: "BIN",
    test: /^[-+]?0b[0-1_]+$/,
    resolve: (n, e, t) => Co(n, 2, 2, t),
    stringify: (n) => $l(n, 2, "0b")
  }, $0 = {
    identify: ys,
    default: true,
    tag: "tag:yaml.org,2002:int",
    format: "OCT",
    test: /^[-+]?0[0-7_]+$/,
    resolve: (n, e, t) => Co(n, 1, 8, t),
    stringify: (n) => $l(n, 8, "0")
  }, W0 = {
    identify: ys,
    default: true,
    tag: "tag:yaml.org,2002:int",
    test: /^[-+]?[0-9][0-9_]*$/,
    resolve: (n, e, t) => Co(n, 0, 10, t),
    stringify: tr
  }, z0 = {
    identify: ys,
    default: true,
    tag: "tag:yaml.org,2002:int",
    format: "HEX",
    test: /^[-+]?0x[0-9a-fA-F_]+$/,
    resolve: (n, e, t) => Co(n, 2, 16, t),
    stringify: (n) => $l(n, 16, "0x")
  };
  class bi extends zn {
    constructor(e) {
      super(e), this.tag = bi.tag;
    }
    add(e) {
      let t;
      Zt(e) ? t = e : e && typeof e == "object" && "key" in e && "value" in e && e.value === null ? t = new Tn(e.key, null) : t = new Tn(e, null), Xr(this.items, t.key) || this.items.push(t);
    }
    get(e, t) {
      const r = Xr(this.items, e);
      return !t && Zt(r) ? Wt(r.key) ? r.key.value : r.key : r;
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
      if (gs(n)) {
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
  }, Io = {
    identify: (n) => n instanceof Date,
    default: true,
    tag: "tag:yaml.org,2002:timestamp",
    test: RegExp("^([0-9]{4})-([0-9]{1,2})-([0-9]{1,2})(?:(?:t|T|[ \\t]+)([0-9]{1,2}):([0-9]{1,2}):([0-9]{1,2}(\\.[0-9]+)?)(?:[ \\t]*(Z|[-+][012]?[0-9](?::[0-9]{2})?))?)?$"),
    resolve(n) {
      const e = n.match(Io.test);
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
    Ao,
    Po,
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
    Io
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
        Ao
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
    null: Po,
    omap: Bl,
    pairs: Ul,
    seq: Li,
    set: Wl,
    timestamp: Io
  }, H0 = {
    "tag:yaml.org,2002:binary": Dl,
    "tag:yaml.org,2002:merge": vr,
    "tag:yaml.org,2002:omap": Bl,
    "tag:yaml.org,2002:pairs": Ul,
    "tag:yaml.org,2002:set": Wl,
    "tag:yaml.org,2002:timestamp": Io
  };
  function ma(n, e, t) {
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
      this.compat = Array.isArray(e) ? ma(e, "compat") : e ? ma(null, e) : null, this.name = typeof o == "string" && o || "core", this.knownTags = i ? H0 : {}, this.tags = ma(t, this.name, r), this.toStringOptions = d ?? null, Object.defineProperty(this, Rr, {
        value: Ri
      }), Object.defineProperty(this, or, {
        value: Ao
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
      if (Jt(n.contents)) {
        if (n.contents.spaceBefore && r && t.push(""), n.contents.commentBefore) {
          const b = o(n.contents.commentBefore);
          t.push(dr(b, ""));
        }
        i.forceBlockIndent = !!n.comment, d = n.contents.comment;
      }
      const h = d ? void 0 : () => c = true;
      let f = Ti(n.contents, i, () => d = null, h);
      d && (f += qr(f, "", o(d))), (f[0] === "|" || f[0] === ">") && t[t.length - 1] === "---" ? t[t.length - 1] = `--- ${f}` : t.push(f);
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
  class ws {
    constructor(e, t, r) {
      this.commentBefore = null, this.comment = null, this.errors = [], this.warnings = [], Object.defineProperty(this, Vn, {
        value: Qa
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
      const e = Object.create(ws.prototype, {
        [Vn]: {
          value: Qa
        }
      });
      return e.commentBefore = this.commentBefore, e.comment = this.comment, e.errors = this.errors.slice(), e.warnings = this.warnings.slice(), e.options = Object.assign({}, this.options), this.directives && (e.directives = this.directives.clone()), e.schema = this.schema.clone(), e.contents = Jt(this.contents) ? this.contents.clone(e.schema) : this.contents, this.range && (e.range = this.range.slice()), e;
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
        const T = (A) => typeof A == "number" || A instanceof String || A instanceof Number, L = t.filter(T).map(String);
        L.length > 0 && (t = t.concat(L)), i = t;
      } else r === void 0 && t && (r = t, t = void 0);
      const { aliasDuplicateObjects: o, anchorPrefix: c, flow: d, keepUndefined: h, onTagObj: f, tag: b } = r ?? {}, { onAnchor: v, setAnchors: g, sourceObjects: S } = w0(this, c || "a"), k = {
        aliasDuplicateObjects: o ?? true,
        keepUndefined: h ?? false,
        onAnchor: v,
        onTagObj: f,
        replacer: i,
        schema: this.schema,
        sourceObjects: S
      }, w = cs(e, b, k);
      return d && Gt(w) && (w.flow = true), g(), w;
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
      return Gt(this.contents) ? this.contents.get(e, t) : void 0;
    }
    getIn(e, t) {
      return Yi(e) ? !t && Wt(this.contents) ? this.contents.value : this.contents : Gt(this.contents) ? this.contents.getIn(e, t) : void 0;
    }
    has(e) {
      return Gt(this.contents) ? this.contents.has(e) : false;
    }
    hasIn(e) {
      return Yi(e) ? this.contents !== void 0 : Gt(this.contents) ? this.contents.hasIn(e) : false;
    }
    set(e, t) {
      this.contents == null ? this.contents = go(this.schema, [
        e
      ], t) : ai(this.contents) && this.contents.set(e, t);
    }
    setIn(e, t) {
      Yi(e) ? this.contents = t : this.contents == null ? this.contents = go(this.schema, Array.from(e), t) : ai(this.contents) && this.contents.setIn(e, t);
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
    if (Gt(n)) return true;
    throw new Error("Expected a YAML collection as document contents");
  }
  class jd extends Error {
    constructor(e, t, r, i) {
      super(), this.name = e, this.code = r, this.message = i, this.pos = t;
    }
  }
  class ji extends jd {
    constructor(e, t, r) {
      super("YAMLParseError", e, t, r);
    }
  }
  class j0 extends jd {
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
    let h = false, f = d, b = d, v = "", g = "", S = false, k = false, w = null, T = null, L = null, A = null, $ = null, x = null, R = null;
    for (const z of n) switch (k && (z.type !== "space" && z.type !== "newline" && z.type !== "comma" && o(z.offset, "MISSING_CHAR", "Tags and anchors must be separated from the next token by white space"), k = false), w && (f && z.type !== "comment" && z.type !== "newline" && o(w, "TAB_AS_INDENT", "Tabs are not allowed as indentation"), w = null), z.type) {
      case "space":
        !e && (t !== "doc-start" || (r == null ? void 0 : r.type) !== "flow-collection") && z.source.includes("	") && (w = z), b = true;
        break;
      case "comment": {
        b || o(z, "MISSING_CHAR", "Comments must be separated from other tokens by white space characters");
        const le = z.source.substring(1) || " ";
        v ? v += g + le : v = le, g = "", f = false;
        break;
      }
      case "newline":
        f ? v ? v += z.source : (!x || t !== "seq-item-ind") && (h = true) : g += z.source, f = true, S = true, (T || L) && (A = z), b = true;
        break;
      case "anchor":
        T && o(z, "MULTIPLE_ANCHORS", "A node can have at most one anchor"), z.source.endsWith(":") && o(z.offset + z.source.length - 1, "BAD_ALIAS", "Anchor ending in : is ambiguous", true), T = z, R ?? (R = z.offset), f = false, b = false, k = true;
        break;
      case "tag": {
        L && o(z, "MULTIPLE_TAGS", "A node can have at most one tag"), L = z, R ?? (R = z.offset), f = false, b = false, k = true;
        break;
      }
      case t:
        (T || L) && o(z, "BAD_PROP_ORDER", `Anchors and tags must be after the ${z.source} indicator`), x && o(z, "UNEXPECTED_TOKEN", `Unexpected ${z.source} in ${e ?? "collection"}`), x = z, f = t === "seq-item-ind" || t === "explicit-key-ind", b = false;
        break;
      case "comma":
        if (e) {
          $ && o(z, "UNEXPECTED_TOKEN", `Unexpected , in ${e}`), $ = z, f = false, b = false;
          break;
        }
      default:
        o(z, "UNEXPECTED_TOKEN", `Unexpected ${z.type} token`), f = false, b = false;
    }
    const O = n[n.length - 1], H = O ? O.offset + O.source.length : i;
    return k && r && r.type !== "space" && r.type !== "newline" && r.type !== "comma" && (r.type !== "scalar" || r.source !== "") && o(r.offset, "MISSING_CHAR", "Tags and anchors must be separated from the next token by white space"), w && (f && w.indent <= c || (r == null ? void 0 : r.type) === "block-map" || (r == null ? void 0 : r.type) === "block-seq") && o(w, "TAB_AS_INDENT", "Tabs are not allowed as indentation"), {
      comma: $,
      found: x,
      spaceBefore: h,
      comment: v,
      hasNewline: S,
      anchor: T,
      tag: L,
      newlineAfterProp: A,
      end: H,
      start: R ?? H
    };
  }
  function us(n) {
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
          if (us(e.key) || us(e.value)) return true;
        }
        return false;
      default:
        return true;
    }
  }
  function rl(n, e, t) {
    if ((e == null ? void 0 : e.type) === "flow-collection") {
      const r = e.end[0];
      r.indent === n && (r.source === "]" || r.source === "}") && us(e) && t(r, "BAD_INDENT", "Flow end indicator should be more indented than parent", true);
    }
  }
  function qd(n, e, t) {
    const { uniqueKeys: r } = n.options;
    if (r === false) return false;
    const i = typeof r == "function" ? r : (o, c) => o === c || Wt(o) && Wt(c) && o.value === c.value;
    return e.some((o) => i(o.key, t));
  }
  const eu = "All mapping items must start at the same column";
  function q0({ composeNode: n, composeEmptyNode: e }, t, r, i, o) {
    var _a2;
    const c = (o == null ? void 0 : o.nodeClass) ?? zn, d = new c(t.schema);
    t.atRoot && (t.atRoot = false);
    let h = r.offset, f = null;
    for (const b of r.items) {
      const { start: v, key: g, sep: S, value: k } = b, w = Ei(v, {
        indicator: "explicit-key-ind",
        next: g ?? (S == null ? void 0 : S[0]),
        offset: h,
        onError: i,
        parentIndent: r.indent,
        startOnNewline: true
      }), T = !w.found;
      if (T) {
        if (g && (g.type === "block-seq" ? i(h, "BLOCK_AS_IMPLICIT_KEY", "A block sequence may not be used as an implicit map key") : "indent" in g && g.indent !== r.indent && i(h, "BAD_INDENT", eu)), !w.anchor && !w.tag && !S) {
          f = w.end, w.comment && (d.comment ? d.comment += `
` + w.comment : d.comment = w.comment);
          continue;
        }
        (w.newlineAfterProp || us(g)) && i(g ?? v[v.length - 1], "MULTILINE_IMPLICIT_KEY", "Implicit keys need to be on a single line");
      } else ((_a2 = w.found) == null ? void 0 : _a2.indent) !== r.indent && i(h, "BAD_INDENT", eu);
      t.atKey = true;
      const L = w.end, A = g ? n(t, g, w, i) : e(t, L, v, null, w, i);
      t.schema.compat && rl(r.indent, g, i), t.atKey = false, qd(t, d.items, A) && i(L, "DUPLICATE_KEY", "Map keys must be unique");
      const $ = Ei(S ?? [], {
        indicator: "map-value-ind",
        next: k,
        offset: A.range[2],
        onError: i,
        parentIndent: r.indent,
        startOnNewline: !g || g.type === "block-scalar"
      });
      if (h = $.end, $.found) {
        T && ((k == null ? void 0 : k.type) === "block-map" && !$.hasNewline && i(h, "BLOCK_AS_IMPLICIT_KEY", "Nested mappings are not allowed in compact mappings"), t.options.strict && w.start < $.found.offset - 1024 && i(A.range, "KEY_OVER_1024_CHARS", "The : indicator must be at most 1024 chars after the start of an implicit block mapping key"));
        const x = k ? n(t, k, $, i) : e(t, h, S, null, $, i);
        t.schema.compat && rl(r.indent, k, i), h = x.range[2];
        const R = new Tn(A, x);
        t.options.keepSourceTokens && (R.srcToken = b), d.items.push(R);
      } else {
        T && i(A.range, "MISSING_CHAR", "Implicit map keys need to be followed by map values"), $.comment && (A.comment ? A.comment += `
` + $.comment : A.comment = $.comment);
        const x = new Tn(A);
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
      t.schema.compat && rl(r.indent, v, i), h = S.range[2], d.items.push(S);
    }
    return d.range = [
      r.offset,
      h,
      f ?? h
    ], d;
  }
  function bs(n, e, t, r) {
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
  const ga = "Block collections are not allowed within flow collections", va = (n) => n && (n.type === "block-map" || n.type === "block-seq");
  function G0({ composeNode: n, composeEmptyNode: e }, t, r, i, o) {
    var _a2;
    const c = r.start.source === "{", d = c ? "flow map" : "flow sequence", h = (o == null ? void 0 : o.nodeClass) ?? (c ? zn : Jr), f = new h(t.schema);
    f.flow = true;
    const b = t.atRoot;
    b && (t.atRoot = false), t.atKey && (t.atKey = false);
    let v = r.offset + r.start.source.length;
    for (let T = 0; T < r.items.length; ++T) {
      const L = r.items[T], { start: A, key: $, sep: x, value: R } = L, O = Ei(A, {
        flow: d,
        indicator: "explicit-key-ind",
        next: $ ?? (x == null ? void 0 : x[0]),
        offset: v,
        onError: i,
        parentIndent: r.indent,
        startOnNewline: false
      });
      if (!O.found) {
        if (!O.anchor && !O.tag && !x && !R) {
          T === 0 && O.comma ? i(O.comma, "UNEXPECTED_TOKEN", `Unexpected , in ${d}`) : T < r.items.length - 1 && i(O.start, "UNEXPECTED_TOKEN", `Unexpected empty item in ${d}`), O.comment && (f.comment ? f.comment += `
` + O.comment : f.comment = O.comment), v = O.end;
          continue;
        }
        !c && t.options.strict && us($) && i($, "MULTILINE_IMPLICIT_KEY", "Implicit keys of flow sequence pairs need to be on a single line");
      }
      if (T === 0) O.comma && i(O.comma, "UNEXPECTED_TOKEN", `Unexpected , in ${d}`);
      else if (O.comma || i(O.start, "MISSING_CHAR", `Missing , between ${d} items`), O.comment) {
        let H = "";
        e: for (const z of A) switch (z.type) {
          case "comma":
          case "space":
            break;
          case "comment":
            H = z.source.substring(1);
            break e;
          default:
            break e;
        }
        if (H) {
          let z = f.items[f.items.length - 1];
          Zt(z) && (z = z.value ?? z.key), z.comment ? z.comment += `
` + H : z.comment = H, O.comment = O.comment.substring(H.length + 1);
        }
      }
      if (!c && !x && !O.found) {
        const H = R ? n(t, R, O, i) : e(t, O.end, x, null, O, i);
        f.items.push(H), v = H.range[2], va(R) && i(H.range, "BLOCK_IN_FLOW", ga);
      } else {
        t.atKey = true;
        const H = O.end, z = $ ? n(t, $, O, i) : e(t, H, A, null, O, i);
        va($) && i(z.range, "BLOCK_IN_FLOW", ga), t.atKey = false;
        const le = Ei(x ?? [], {
          flow: d,
          indicator: "map-value-ind",
          next: R,
          offset: z.range[2],
          onError: i,
          parentIndent: r.indent,
          startOnNewline: false
        });
        if (le.found) {
          if (!c && !O.found && t.options.strict) {
            if (x) for (const Q of x) {
              if (Q === le.found) break;
              if (Q.type === "newline") {
                i(Q, "MULTILINE_IMPLICIT_KEY", "Implicit keys of flow sequence pairs need to be on a single line");
                break;
              }
            }
            O.start < le.found.offset - 1024 && i(le.found, "KEY_OVER_1024_CHARS", "The : indicator must be at most 1024 chars after the start of an implicit flow sequence key");
          }
        } else R && ("source" in R && ((_a2 = R.source) == null ? void 0 : _a2[0]) === ":" ? i(R, "MISSING_CHAR", `Missing space after : in ${d}`) : i(le.start, "MISSING_CHAR", `Missing , or : between ${d} items`));
        const fe = R ? n(t, R, le, i) : le.found ? e(t, le.end, x, null, le, i) : null;
        fe ? va(R) && i(fe.range, "BLOCK_IN_FLOW", ga) : le.comment && (z.comment ? z.comment += `
` + le.comment : z.comment = le.comment);
        const Te = new Tn(z, fe);
        if (t.options.keepSourceTokens && (Te.srcToken = L), c) {
          const Q = f;
          qd(t, Q.items, z) && i(H, "DUPLICATE_KEY", "Map keys must be unique"), Q.items.push(Te);
        } else {
          const Q = new zn(t.schema);
          Q.flow = true, Q.items.push(Te);
          const ce = (fe ?? z).range;
          Q.range = [
            z.range[0],
            ce[1],
            ce[2]
          ], f.items.push(Q);
        }
        v = fe ? fe.range[2] : le.end;
      }
    }
    const g = c ? "}" : "]", [S, ...k] = r.end;
    let w = v;
    if ((S == null ? void 0 : S.source) === g) w = S.offset + S.source.length;
    else {
      const T = d[0].toUpperCase() + d.substring(1), L = b ? `${T} must end with a ${g}` : `${T} in block collection must be sufficiently indented and end with a ${g}`;
      i(v, b ? "MISSING_CHAR" : "BAD_INDENT", L), S && S.source.length !== 1 && k.unshift(S);
    }
    if (k.length > 0) {
      const T = bs(k, w, t.options.strict, i);
      T.comment && (f.comment ? f.comment += `
` + T.comment : f.comment = T.comment), f.range = [
        r.offset,
        w,
        T.offset
      ];
    } else f.range = [
      r.offset,
      w,
      w
    ];
    return f;
  }
  function ya(n, e, t, r, i, o) {
    const c = t.type === "block-map" ? q0(n, e, t, r, o) : t.type === "block-seq" ? X0(n, e, t, r, o) : G0(n, e, t, r, o), d = c.constructor;
    return i === "!" || i === d.tagName ? (c.tag = d.tagName, c) : (i && (c.tag = i), c);
  }
  function K0(n, e, t, r, i) {
    var _a2;
    const o = r.tag, c = o ? e.directives.tagName(o.source, (g) => i(o, "TAG_RESOLVE_FAILED", g)) : null;
    if (t.type === "block-seq") {
      const { anchor: g, newlineAfterProp: S } = r, k = g && o ? g.offset > o.offset ? g : o : g ?? o;
      k && (!S || S.offset < k.offset) && i(k, "MISSING_CHAR", "Missing newline after block sequence props");
    }
    const d = t.type === "block-map" ? "map" : t.type === "block-seq" ? "seq" : t.start.source === "{" ? "map" : "seq";
    if (!o || !c || c === "!" || c === zn.tagName && d === "map" || c === Jr.tagName && d === "seq") return ya(n, e, t, i, c);
    let h = e.schema.tags.find((g) => g.tag === c && g.collection === d);
    if (!h) {
      const g = e.schema.knownTags[c];
      if ((g == null ? void 0 : g.collection) === d) e.schema.tags.push(Object.assign({}, g, {
        default: false
      })), h = g;
      else return g ? i(o, "BAD_COLLECTION_TYPE", `${g.tag} used for ${d} collection, but expects ${g.collection ?? "scalar"}`, true) : i(o, "TAG_RESOLVE_FAILED", `Unresolved tag: ${c}`, true), ya(n, e, t, i, c);
    }
    const f = ya(n, e, t, i, c, h), b = ((_a2 = h.resolve) == null ? void 0 : _a2.call(h, f, (g) => i(o, "TAG_RESOLVE_FAILED", g), e.options)) ?? f, v = Jt(b) ? b : new Je(b);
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
    const o = i.mode === ">" ? Je.BLOCK_FOLDED : Je.BLOCK_LITERAL, c = e.source ? Q0(e.source) : [];
    let d = c.length;
    for (let w = c.length - 1; w >= 0; --w) {
      const T = c[w][1];
      if (T === "" || T === "\r") d = w;
      else break;
    }
    if (d === 0) {
      const w = i.chomp === "+" && c.length > 0 ? `
`.repeat(Math.max(1, c.length - 1)) : "";
      let T = r + i.length;
      return e.source && (T += e.source.length), {
        value: w,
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
    for (let w = 0; w < d; ++w) {
      const [T, L] = c[w];
      if (L === "" || L === "\r") i.indent === 0 && T.length > h && (h = T.length);
      else {
        T.length < h && t(f + T.length, "MISSING_CHAR", "Block scalars with more-indented leading empty lines must use an explicit indentation indicator"), i.indent === 0 && (h = T.length), b = w, h === 0 && !n.atRoot && t(f, "BAD_INDENT", "Block scalar values in collections must be indented");
        break;
      }
      f += T.length + L.length + 1;
    }
    for (let w = c.length - 1; w >= d; --w) c[w][0].length > h && (d = w + 1);
    let v = "", g = "", S = false;
    for (let w = 0; w < b; ++w) v += c[w][0].slice(h) + `
`;
    for (let w = b; w < d; ++w) {
      let [T, L] = c[w];
      f += T.length + L.length + 1;
      const A = L[L.length - 1] === "\r";
      if (A && (L = L.slice(0, -1)), L && T.length < h) {
        const x = `Block scalar lines must not be less indented than their ${i.indent ? "explicit indentation indicator" : "first line"}`;
        t(f - L.length - (A ? 2 : 1), "BAD_INDENT", x), T = "";
      }
      o === Je.BLOCK_LITERAL ? (v += g + T.slice(h) + L, g = `
`) : T.length > h || L[0] === "	" ? (g === " " ? g = `
` : !S && g === `
` && (g = `

`), v += g + T.slice(h) + L, g = `
`, S = true) : L === "" ? g === `
` ? v += `
` : g = `
` : (v += g + L, g = " ", S = false);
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
    const k = r + i.length + e.source.length;
    return {
      value: v,
      type: o,
      comment: i.comment,
      range: [
        r,
        k,
        k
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
        const k = Number(S);
        !c && k ? c = k : h === -1 && (h = n + g);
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
          const k = `Unexpected token in block scalar header: ${S.type}`;
          r(S, "UNEXPECTED_TOKEN", k);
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
    const f = (g, S, k) => t(r + g, S, k);
    switch (i) {
      case "scalar":
        d = Je.PLAIN, h = tw(o, f);
        break;
      case "single-quoted-scalar":
        d = Je.QUOTE_SINGLE, h = nw(o, f);
        break;
      case "double-quoted-scalar":
        d = Je.QUOTE_DOUBLE, h = rw(o, f);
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
    const b = r + o.length, v = bs(c, b, e, t);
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
      b = Wt(v) ? v : new Je(v);
    } catch (v) {
      const g = v instanceof Error ? v.message : String(v);
      r(t ?? e, "TAG_RESOLVE_FAILED", g), b = new Je(i);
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
    return f ?? (f = Vl(n, e.offset, void 0, null, t, r)), d && f.anchor === "" && r(d, "BAD_ALIAS", "Anchor cannot be an empty string"), i && n.options.stringKeys && (!Wt(f) || typeof f.value != "string" || f.tag && f.tag !== "tag:yaml.org,2002:str") && r(h ?? e, "NON_STRING_KEY", "With stringKeys, all keys must be strings"), o && (f.spaceBefore = true), c && (e.type === "scalar" && e.source === "" ? f.comment = c : f.commentBefore = c), n.options.keepSourceTokens && b && (f.srcToken = e), f;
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
    const c = e + t.length, d = bs(r, c, n.strict, i);
    return o.range = [
      e,
      c,
      d.offset
    ], d.comment && (o.comment = d.comment), o;
  }
  function fw(n, e, { offset: t, start: r, value: i, end: o }, c) {
    const d = Object.assign({
      _directives: e
    }, n), h = new ws(void 0, d), f = {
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
    const v = h.contents.range[2], g = bs(o, v, false, c);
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
        o ? this.warnings.push(new j0(c, r, i)) : this.errors.push(new ji(c, r, i));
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
        else if (Gt(o) && !o.flow && o.items.length > 0) {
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
          const t = e.source ? `${e.message}: ${JSON.stringify(e.source)}` : e.message, r = new ji(Wi(e), "UNEXPECTED_TOKEN", t);
          this.atDirectives || !this.doc ? this.errors.push(r) : this.doc.errors.push(r);
          break;
        }
        case "doc-end": {
          if (!this.doc) {
            const r = "Unexpected doc-end without preceding document";
            this.errors.push(new ji(Wi(e), "UNEXPECTED_TOKEN", r));
            break;
          }
          this.doc.directives.docEnd = true;
          const t = bs(e.end, e.offset + e.source.length, this.doc.options.strict, this.onError);
          if (this.decorate(this.doc, true), t.comment) {
            const r = this.doc.comment;
            this.doc.comment = r ? `${r}
${t.comment}` : t.comment;
          }
          this.doc.range[2] = t.offset;
          break;
        }
        default:
          this.errors.push(new ji(Wi(e), "UNEXPECTED_TOKEN", `Unsupported token ${e.type}`));
      }
    }
    *end(e = false, t = -1) {
      if (this.doc) this.decorate(this.doc, true), yield this.doc, this.doc = null;
      else if (e) {
        const r = Object.assign({
          _directives: this.directives
        }, this.options), i = new ws(void 0, r);
        this.atDirectives && this.onError(t, "MISSING_CHAR", "Missing directives-end indicator line"), i.range = [
          0,
          t,
          t
        ], this.decorate(i, false), yield i;
      }
    }
  }
  const Jd = "\uFEFF", Zd = "", Qd = "", il = "";
  function pw(n) {
    switch (n) {
      case Jd:
        return "byte-order-mark";
      case Zd:
        return "doc-mode";
      case Qd:
        return "flow-error-end";
      case il:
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
  const nu = new Set("0123456789ABCDEFabcdef"), mw = new Set("0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz-#;/?:@&=+$_.!~*'()"), zs = new Set(",[]{}"), gw = new Set(` ,[]{}
\r	`), wa = (n) => !n || gw.has(n);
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
          return yield* this.pushUntil(wa), "doc";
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
          return yield* this.pushUntil(wa), "flow";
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
      return yield il, yield* this.pushToIndex(e + 1, true), yield* this.parseLineStart();
    }
    *parsePlainScalar() {
      const e = this.flowLevel > 0;
      let t = this.pos - 1, r = this.pos - 1, i;
      for (; i = this.buffer[++r]; ) if (i === ":") {
        const o = this.buffer[r + 1];
        if (Gn(o) || e && zs.has(o)) break;
        t = r;
      } else if (Gn(i)) {
        let o = this.buffer[r + 1];
        if (i === "\r" && (o === `
` ? (r += 1, i = `
`, o = this.buffer[r + 1]) : t = r), o === "#" || e && zs.has(o)) break;
        if (i === `
`) {
          const c = this.continueScalar(r + 1);
          if (c === -1) break;
          r = Math.max(r, c - 2);
        }
      } else {
        if (e && zs.has(i)) break;
        t = r;
      }
      return !i && !this.atEnd ? this.setNext("plain-scalar") : (yield il, yield* this.pushToIndex(t + 1, true), e ? "flow" : "doc");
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
          return (yield* this.pushUntil(wa)) + (yield* this.pushSpaces(true)) + (yield* this.pushIndicators());
        case "-":
        case "?":
        case ":": {
          const e = this.flowLevel > 0, t = this.charAt(1);
          if (Gn(t) || e && zs.has(t)) return e ? this.flowKey && (this.flowKey = false) : this.indentNext = this.indentValue + 1, (yield* this.pushCount(1)) + (yield* this.pushSpaces(true)) + (yield* this.pushIndicators());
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
  function Hs(n) {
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
        const t = Hs(this.peek(2)), r = li(t);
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
          const i = Hs(r), o = li(i);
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
          const t = Hs(e), r = li(t);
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
          const t = Hs(e), r = li(t);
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
      c.errors.push(new ji(d.range.slice(0, 2), "MULTIPLE_DOCS", "Source contains multiple documents; please use YAML.parseAllDocuments()"));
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
  function sl(n, e, t) {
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
    return ms(n) && !r ? n.toString(t) : new ws(n, r, t).toString(t);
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
    for (const [S, k] of n) {
      const w = t.encode(S), T = kw(k), L = new Uint8Array(30 + w.length), A = new DataView(L.buffer);
      A.setUint32(0, 67324752, true), A.setUint16(4, 20, true), A.setUint16(6, 2048, true), A.setUint16(8, 0, true), A.setUint16(10, r, true), A.setUint16(12, i, true), A.setUint32(14, T, true), A.setUint32(18, k.length, true), A.setUint32(22, k.length, true), A.setUint16(26, w.length, true), L.set(w, 30);
      const $ = new Uint8Array(46 + w.length), x = new DataView($.buffer);
      x.setUint32(0, 33639248, true), x.setUint16(4, 20, true), x.setUint16(6, 20, true), x.setUint16(8, 2048, true), x.setUint16(10, 0, true), x.setUint16(12, r, true), x.setUint16(14, i, true), x.setUint32(16, T, true), x.setUint32(20, k.length, true), x.setUint32(24, k.length, true), x.setUint16(28, w.length, true), x.setUint32(42, d, true), $.set(w, 46), o.push(L, k), c.push($), d += L.length + k.length;
    }
    const h = c.reduce((S, k) => S + k.length, 0), f = new Uint8Array(22), b = new DataView(f.buffer);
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
      const h = e.getUint16(i + 10, true), f = e.getUint32(i + 20, true), b = e.getUint16(i + 28, true), v = e.getUint16(i + 30, true), g = e.getUint16(i + 32, true), S = e.getUint32(i + 42, true), k = o.decode(n.subarray(i + 46, i + 46 + b)), w = S + 30 + e.getUint16(S + 26, true) + e.getUint16(S + 28, true), T = n.subarray(w, w + f);
      k.endsWith("/") || (h === 0 ? c.set(k, T.slice()) : h === 8 && c.set(k, await Ew(T))), i += 46 + b + v + g;
    }
    return c;
  }
  const nf = "MICROPOLIS-GAME.yml", rf = "city.cty", sf = "city.mop", of = 27120, Pw = `# MICROPOLIS-GAME.yml: a Micropolis game, saved with everything about how it was being played.
# It is an instance of the micropolis-game skill (skills/micropolis-game in MicropolisCore): the
# city is city.cty, the standard SimCity file any SimCity plays; city.mop adds each tile's tile
# set. Recorded play, snapshots and the journal go in the folders this file names.
`, Mw = (n) => Pw + sl(n, {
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
  const ba = (n, e, t = []) => Tw(Cw(n, e, t));
  async function _a(n) {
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
  const Sa = (n) => `${n.trim().replace(/[^A-Za-z0-9]+/g, "-").replace(/^-|-$/g, "") || "city"}.micropolis.zip`, eo = [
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
  ], Ro = (n) => eo.find((e) => e.id === n) ?? null;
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
  const ol = "micropolis-map-overlay";
  function Lw() {
    var _a2, _b2;
    try {
      return ((_b2 = Ro((_a2 = globalThis.localStorage) == null ? void 0 : _a2.getItem(ol))) == null ? void 0 : _b2.id) ?? "";
    } catch {
      return "";
    }
  }
  const Kn = Ct({
    id: Lw()
  });
  function qi(n) {
    var _a2;
    Kn.id = ((_a2 = Ro(n)) == null ? void 0 : _a2.id) ?? "";
    try {
      Kn.id ? localStorage.setItem(ol, Kn.id) : localStorage.removeItem(ol);
    } catch {
    }
  }
  const Ow = "Micropolis City - Don Hopkins' Web Edition";
  function ou(n, e = crypto.randomUUID(), t) {
    var _a2;
    const r = G, i = (_a2 = r.simulator) == null ? void 0 : _a2.micropolis, o = r.mapCamera, c = {
      ...o ? {
        view: {
          panX: ka(o.panX),
          panY: ka(o.panY),
          zoom: ka(o.zoom, 4)
        }
      } : {},
      tool: Ot.activeToolId,
      speed: r.speedId,
      paused: r.simPaused,
      tile_set: r.tileSet,
      overlay: Kn.id || void 0,
      panels: JSON.parse(iy()),
      tool_palette: {
        shown: jt.shown,
        width: jt.width
      }
    }, d = r.messageLog.slice(-500).map((h) => ({
      year: h.year,
      month: h.month,
      index: h.index,
      text: is(h.index),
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
  const ka = (n, e = 2) => Math.round(n * 10 ** e) / 10 ** e;
  function Fw(n) {
    const e = n.ui ?? {}, t = G.simulator;
    if (e.panels) try {
      sy(JSON.stringify(e.panels));
    } catch {
    }
    e.tool_palette && (e.tool_palette.shown !== jt.shown && Xs(), ui(e.tool_palette.width ?? null)), typeof e.tile_set == "number" && t && (t.setTileSet(e.tile_set), dl(e.tile_set)), e.overlay !== void 0 && qi(e.overlay ?? ""), e.tool && Ot.setActiveTool(e.tool), e.speed && Pi(e.speed).id === e.speed && $t.dispatch(`sim.speed.${e.speed}`, {
      source: "panel"
    }), typeof e.paused == "boolean" && t && t.setPaused(e.paused), e.view && G.setMapCamera(e.view);
  }
  var Nw = ee('<li class="svelte-1m9rd6u"><button type="button" role="option" title="Click to see it; double-click to load it"><span class="city-name svelte-1m9rd6u"> </span> <span class="facts svelte-1m9rd6u"> </span></button></li>'), Dw = ee("<dt>Score</dt><dd> </dd>", 1), Uw = ee("<dt>Level</dt><dd> </dd>", 1), Bw = ee("<dt>Speed</dt><dd> </dd>", 1), $w = ee("<dt>Tile set</dt><dd> </dd>", 1), Ww = ee("<dt>Overlay</dt><dd> </dd>", 1), zw = ee("<dt>Messages</dt><dd> </dd>", 1), Hw = ee("<!> <!> <!> <!> <!> <!>", 1), Vw = ee('<div class="detail svelte-1m9rd6u"><dl class="rows"><dt>Saved</dt> <dd> </dd> <!></dl> <div class="buttons svelte-1m9rd6u"><button type="button" class="primary svelte-1m9rd6u">Load</button> <button type="button" class="svelte-1m9rd6u">Overwrite</button> <button type="button" class="svelte-1m9rd6u">Download</button> <button type="button" class="danger svelte-1m9rd6u">Delete</button></div></div>'), Yw = ee('<ul class="saved svelte-1m9rd6u" role="listbox" aria-label="Saved games"></ul> <!>', 1), jw = ee('<p class="none">No games saved yet.</p>'), qw = ee("<option> </option>"), Xw = ee("<option> </option>"), Gw = ee('<option>Load scenario or city\u2026</option><optgroup label="Scenarios"></optgroup><hr/><optgroup label="Cities"></optgroup>', 1), Kw = ee('<p class="note svelte-1m9rd6u" role="status"> </p>'), Jw = ee('<div data-panel-body="city"><section class="group"><h3 class="group-title">This city</h3> <div class="indent stack svelte-1m9rd6u"><label class="name-row svelte-1m9rd6u"><span>Name:</span> <input type="text" class="svelte-1m9rd6u"/></label> <div class="buttons svelte-1m9rd6u"><button type="button" class="primary svelte-1m9rd6u" title="Save the game in this browser, as a new saved game">Save in browser</button> <button type="button" title="The city as a standard .cty file, which any SimCity plays" class="svelte-1m9rd6u">Download City</button> <button type="button" title="The whole game as a zip: the city, the panels, the view and the rest, as you have it now" class="svelte-1m9rd6u">Download Game</button> <button type="button" class="svelte-1m9rd6u">Open file\u2026</button></div> <input type="file" accept=".cty,.mop,.zip,application/zip,application/octet-stream" hidden=""/></div></section> <section class="group"><h3 class="group-title">Saved in this browser</h3> <!></section> <section class="group"><h3 class="group-title">Start over</h3> <div class="indent stack svelte-1m9rd6u"><select aria-label="Load scenario or city" class="svelte-1m9rd6u"><!></select> <button type="button" class="svelte-1m9rd6u">New random city</button></div></section> <!></div>');
  function Zw(n, e) {
    Et(e, true);
    let t = X(Ct([])), r = X(""), i = X(null), o = X(null), c = X("");
    const d = () => G.attachedSimulator, h = oe(() => {
      var _a2;
      return (((_a2 = d()) == null ? void 0 : _a2.cityFileNames) ?? []).map((K) => {
        const ie = K.split("/").pop().replace(/\.cty$/, ""), V = ie.startsWith("scenario_"), $e = ie.replace(/^scenario_/, "").replace(/_/g, " ").replace(/\b\w/g, (Xe) => Xe.toUpperCase());
        return {
          path: K,
          name: $e,
          scenario: V
        };
      }).sort((K, ie) => Number(ie.scenario) - Number(K.scenario) || K.name.localeCompare(ie.name));
    }), f = oe(() => a(h).filter((K) => K.scenario)), b = oe(() => a(h).filter((K) => !K.scenario));
    async function v() {
      try {
        M(t, await c0(), true);
      } catch {
        M(i, "This browser will not keep cities.");
      }
    }
    Fr(() => {
      v(), M(r, G.cityName || "", true);
    });
    function g(K, ie) {
      const V = d();
      V && (ie && V.micropolis && V.micropolis.setCityName(ie), V.syncMapViews(), V.render(), G.syncFromEngine(), G.poke.bumpMap(), M(r, G.cityName || a(r), true), M(i, `Loaded ${K}.`));
    }
    let S = null;
    const k = () => a(r).trim() || G.cityName || "My City";
    function w() {
      const K = k(), ie = ou(K, S == null ? void 0 : S.id, S);
      return S = ie, ie;
    }
    function T(K, ie) {
      const V = new Set(a(t).filter((ut) => ut.id !== ie).map((ut) => ut.name.toLowerCase()));
      if (!V.has(K.toLowerCase())) return K;
      const $e = K.replace(/\s+\d+$/, "");
      let Xe = 2;
      for (; V.has(`${$e} ${Xe}`.toLowerCase()); ) Xe++;
      return `${$e} ${Xe}`;
    }
    async function L(K) {
      const ie = d();
      if (!(ie == null ? void 0 : ie.micropolis) || !ie.micropolisengine) return;
      const V = ie.micropolis, $e = K ? K.name : T(k()), Xe = {
        ...w(),
        name: $e
      }, ut = await u0({
        ...K ? {
          id: K.id
        } : {},
        name: $e,
        year: G.cityYear,
        month: G.cityMonth,
        population: Number(V.cityPop),
        funds: Number(V.totalFunds),
        bytes: ba(Xe, Ks(ie.micropolisengine, V))
      });
      M(i, K ? `Saved over ${$e}.` : `Saved ${$e} in this browser.`, true), await v(), await O(ut.id);
    }
    const A = () => L();
    let $ = X(null), x = X(null);
    const R = oe(() => a(t).find((K) => K.id === a($)) ?? null);
    async function O(K) {
      M($, K, true), M(x, null);
      const ie = await ha(K);
      !ie || a($) !== K || M(x, ie.game ? _i(ie.game) : (await _a(ie.bytes)).game, true);
    }
    async function H() {
      var _a2;
      if (!a($)) return;
      const K = (_a2 = a(R)) == null ? void 0 : _a2.name;
      await d0(a($)), M($, null), M(x, null), await v(), M(i, `Deleted ${K}.`);
    }
    async function z(K) {
      const ie = d(), V = await ha(K);
      if (!(ie == null ? void 0 : ie.micropolis) || !ie.micropolisengine || !V) return;
      const $e = await _a(V.bytes), Xe = $e.game ?? (V.game ? _i(V.game) : null);
      if (!$e.city || !Za(ie.micropolisengine, ie.micropolis, $e.city)) {
        M(i, `Could not load ${V.name}.`);
        return;
      }
      g(V.name, V.name), le(Xe);
    }
    function le(K) {
      S = K, K && Fw(K);
    }
    async function fe(K) {
      const ie = await ha(K);
      ie && (tf(ie.bytes) ? Us(ie.bytes, Sa(ie.name)) : Us(ba(ie.game ? _i(ie.game) : ou(ie.name), ie.bytes), Sa(ie.name)));
    }
    function Te() {
      const K = d();
      !(K == null ? void 0 : K.micropolis) || !K.micropolisengine || Us(Ks(K.micropolisengine, K.micropolis).slice(0, of), f0(k()));
    }
    function Q() {
      const K = d();
      !(K == null ? void 0 : K.micropolis) || !K.micropolisengine || Us(ba(w(), Ks(K.micropolisengine, K.micropolis)), Sa(k()));
    }
    async function ce(K) {
      var _a2;
      const ie = d();
      if (!K || !(ie == null ? void 0 : ie.micropolis) || !ie.micropolisengine) return;
      let V;
      try {
        V = await _a(new Uint8Array(await K.arrayBuffer()));
      } catch {
        M(i, `${K.name} is not a city or a game.`);
        return;
      }
      const $e = ((_a2 = V.game) == null ? void 0 : _a2.name) ?? K.name.replace(/(\.micropolis)?\.(zip|cty|mop)$/i, "").replace(/[_-]+/g, " ");
      if (!V.city || !Za(ie.micropolisengine, ie.micropolis, V.city)) {
        M(i, `${K.name} is not a city or a game.`);
        return;
      }
      g(K.name, $e), le(V.game);
    }
    function xe(K) {
      const ie = d();
      if (!(ie == null ? void 0 : ie.micropolis) || !K) return;
      const V = a(h).find((Xe) => Xe.path === K), $e = V ? V.scenario ? `the ${V.name} scenario` : V.name : K;
      S = null, ie.micropolis.loadCity(K) ? g($e, V == null ? void 0 : V.name) : M(i, `Could not load ${K}.`), M(c, "");
    }
    async function Se() {
      S = null, await $t.dispatch("city.generate-random", {
        source: "panel"
      }), g("a new random city");
    }
    var Ne = Jw(), he = I(Ne), Ee = C(I(he), 2), Pe = I(Ee), ue = C(I(Pe), 2);
    Xt(ue), E(Pe);
    var W = C(Pe, 2), D = I(W), J = C(D, 2), _e = C(J, 2), pe = C(_e, 2);
    E(W);
    var q = C(W, 2);
    Kt(q, (K) => M(o, K), () => a(o)), E(Ee), E(he);
    var ye = C(he, 2), re = C(I(ye), 2);
    {
      var Le = (K) => {
        var ie = Yw(), V = pt(ie);
        mt(V, 21, () => a(t), (ut) => ut.id, (ut, Qe) => {
          var st = Nw(), j = I(st);
          let ke;
          var Ie = I(j), He = I(Ie, true);
          E(Ie);
          var et = C(Ie, 2), ot = I(et);
          E(et), E(j), E(st), de((tt, yt, Ut) => {
            ke = it(j, 1, "open svelte-1m9rd6u", null, ke, {
              selected: a($) === a(Qe).id
            }), ge(j, "aria-selected", a($) === a(Qe).id), ae(He, a(Qe).name), ae(ot, `${tt ?? ""} \xB7 pop. ${yt ?? ""} \xB7 ${Ut ?? ""}`);
          }, [
            () => Ml(a(Qe).month, a(Qe).year),
            () => Qi(a(Qe).population),
            () => Ar(a(Qe).funds)
          ]), se("click", j, () => O(a(Qe).id)), se("dblclick", j, () => z(a(Qe).id)), Y(ut, st);
        }), E(V);
        var $e = C(V, 2);
        {
          var Xe = (ut) => {
            var Qe = Vw(), st = I(Qe), j = C(I(st), 2), ke = I(j, true);
            E(j);
            var Ie = C(j, 2);
            {
              var He = (Ke) => {
                const nt = oe(() => a(x));
                var It = Hw(), rn = pt(It);
                {
                  var yn = (wt) => {
                    var Me = Dw(), Ht = C(pt(Me)), en = I(Ht, true);
                    E(Ht), de((tn) => ae(en, tn), [
                      () => Qi(a(nt).city.score)
                    ]), Y(wt, Me);
                  };
                  Ae(rn, (wt) => {
                    a(nt).city.score !== void 0 && wt(yn);
                  });
                }
                var at = C(rn, 2);
                {
                  var dn = (wt) => {
                    var Me = Uw(), Ht = C(pt(Me)), en = I(Ht, true);
                    E(Ht), de((tn) => ae(en, tn), [
                      () => {
                        var _a2;
                        return ((_a2 = uo.find((tn) => tn.value === a(nt).city.level)) == null ? void 0 : _a2.label) ?? a(nt).city.level;
                      }
                    ]), Y(wt, Me);
                  };
                  Ae(at, (wt) => {
                    a(nt).city.level !== void 0 && wt(dn);
                  });
                }
                var sn = C(at, 2);
                {
                  var fn = (wt) => {
                    var Me = Bw(), Ht = C(pt(Me)), en = I(Ht);
                    E(Ht), de((tn) => ae(en, `${tn ?? ""}${a(nt).ui.paused ? ", paused" : ""}`), [
                      () => Pi(a(nt).ui.speed).label
                    ]), Y(wt, Me);
                  };
                  Ae(sn, (wt) => {
                    var _a2;
                    ((_a2 = a(nt).ui) == null ? void 0 : _a2.speed) && wt(fn);
                  });
                }
                var _n = C(sn, 2);
                {
                  var hn = (wt) => {
                    var Me = $w(), Ht = C(pt(Me)), en = I(Ht, true);
                    E(Ht), de(() => {
                      var _a2;
                      return ae(en, ((_a2 = Jn[a(nt).ui.tile_set]) == null ? void 0 : _a2.label) ?? a(nt).ui.tile_set);
                    }), Y(wt, Me);
                  };
                  Ae(_n, (wt) => {
                    var _a2;
                    ((_a2 = a(nt).ui) == null ? void 0 : _a2.tile_set) !== void 0 && wt(hn);
                  });
                }
                var Ln = C(_n, 2);
                {
                  var On = (wt) => {
                    var Me = Ww(), Ht = C(pt(Me)), en = I(Ht, true);
                    E(Ht), de((tn) => ae(en, tn), [
                      () => {
                        var _a2;
                        return ((_a2 = Ro(a(nt).ui.overlay)) == null ? void 0 : _a2.label) ?? a(nt).ui.overlay;
                      }
                    ]), Y(wt, Me);
                  };
                  Ae(Ln, (wt) => {
                    var _a2;
                    ((_a2 = a(nt).ui) == null ? void 0 : _a2.overlay) && wt(On);
                  });
                }
                var yr = C(Ln, 2);
                {
                  var Sn = (wt) => {
                    var Me = zw(), Ht = C(pt(Me)), en = I(Ht, true);
                    E(Ht), de((tn) => ae(en, tn), [
                      () => Qi(a(nt).messages.length)
                    ]), Y(wt, Me);
                  };
                  Ae(yr, (wt) => {
                    var _a2;
                    ((_a2 = a(nt).messages) == null ? void 0 : _a2.length) && wt(Sn);
                  });
                }
                Y(Ke, It);
              };
              Ae(Ie, (Ke) => {
                a(x) && Ke(He);
              });
            }
            E(st);
            var et = C(st, 2), ot = I(et), tt = C(ot, 2), yt = C(tt, 2), Ut = C(yt, 2);
            E(et), E(Qe), de((Ke) => {
              ae(ke, Ke), ge(tt, "title", `Save the game as it is now over ${a(R).name ?? ""}`);
            }, [
              () => new Date(a(R).savedAt).toLocaleString()
            ]), se("click", ot, () => z(a(R).id)), se("click", tt, () => L(a(R))), se("click", yt, () => fe(a(R).id)), se("click", Ut, H), Y(ut, Qe);
          };
          Ae($e, (ut) => {
            a(R) && ut(Xe);
          });
        }
        Y(K, ie);
      }, Z = (K) => {
        var ie = jw();
        Y(K, ie);
      };
      Ae(re, (K) => {
        a(t).length ? K(Le) : K(Z, -1);
      });
    }
    E(ye);
    var ve = C(ye, 2), Oe = C(I(ve), 2), Be = I(Oe);
    up(Be, () => {
      var K = I(Be), ie = Gw(), V = pt(ie);
      V.value = V.__value = "";
      var $e = C(V);
      mt($e, 21, () => a(f), (ut) => ut.path, (ut, Qe) => {
        var st = qw(), j = I(st, true);
        E(st);
        var ke = {};
        de(() => {
          ae(j, a(Qe).name), ke !== (ke = a(Qe).path) && (st.value = (st.__value = a(Qe).path) ?? "");
        }), Y(ut, st);
      }), E($e);
      var Xe = C($e, 2);
      mt(Xe, 21, () => a(b), (ut) => ut.path, (ut, Qe) => {
        var st = Xw(), j = I(st, true);
        E(st);
        var ke = {};
        de(() => {
          ae(j, a(Qe).name), ke !== (ke = a(Qe).path) && (st.value = (st.__value = a(Qe).path) ?? "");
        }), Y(ut, st);
      }), E(Xe), Y(K, ie);
    });
    var Ze = C(Be, 2);
    E(Oe), E(ve);
    var qe = C(ve, 2);
    {
      var _t = (K) => {
        var ie = Kw(), V = I(ie, true);
        E(ie), de(() => ae(V, a(i))), Y(K, ie);
      };
      Ae(qe, (K) => {
        a(i) && K(_t);
      });
    }
    E(Ne), de(() => ge(ue, "placeholder", G.cityName || "My City")), dp(ue, () => a(r), (K) => M(r, K)), se("click", D, A), se("click", J, Te), se("click", _e, Q), se("click", pe, () => {
      var _a2;
      return (_a2 = a(o)) == null ? void 0 : _a2.click();
    }), se("change", q, (K) => {
      var _a2;
      return ce((_a2 = K.currentTarget.files) == null ? void 0 : _a2[0]);
    }), se("change", Be, () => xe(a(c))), lp(Be, () => a(c), (K) => M(c, K)), se("click", Ze, Se), Y(n, Ne), At();
  }
  Qt([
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
  }, eb = (n) => Qw[n.index] ?? null, af = (n) => n.important || wp.has(n.index), tb = (n) => xu.has(n.index), zi = () => G.messageLog.filter(af), _r = Ct({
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
  var nb = ee('<button type="button" class="svelte-1dqtq2z"> </button>'), rb = ee('<div data-panel-body="disasters"><section class="group"><h3 class="group-title">Do not click!</h3> <div class="indent buttons svelte-1dqtq2z"></div></section> <label class="check svelte-1dqtq2z"><input type="checkbox"/> Disasters also happen on their own</label></div>');
  function ib(n, e) {
    Et(e, true);
    const t = oe(() => {
      var _a2;
      G.optionsRevision;
      const v = (_a2 = G.attachedSimulator) == null ? void 0 : _a2.micropolis;
      return v ? qu.disasters.get(v) : false;
    }), r = {
      monster: 21,
      tornado: 22
    };
    async function i(v) {
      var _a2;
      const g = await $t.dispatch(`disaster.${v}`, {
        source: "panel"
      });
      if (g.handled !== false) {
        const S = G.messageX, k = G.messageY;
        S >= 0 && k >= 0 && G.panMapTo(S, k, true), xi("notice");
        return;
      }
      if ((_a2 = g.data) == null ? void 0 : _a2.busy) {
        Dm(), r[v] !== void 0 && Wn.show(r[v]) && xi("notice"), Ot.setLastToolFeedback(g.message ?? null);
        return;
      }
      g.message && (zu(), Ot.setLastToolFeedback(g.message));
    }
    async function o(v) {
      await $t.dispatch("options.set", {
        source: "panel",
        args: {
          option: "disasters",
          on: v
        }
      }), G.bumpOptions();
    }
    var c = rb(), d = I(c), h = C(I(d), 2);
    mt(h, 21, () => Gu, (v) => v.id, (v, g) => {
      var S = nb(), k = I(S, true);
      E(S), de(() => ae(k, a(g).label)), se("click", S, () => i(a(g).id)), Y(v, S);
    }), E(h), E(d);
    var f = C(d, 2), b = I(f);
    Xt(b), Cn(), E(f), E(c), de(() => Nn(b, a(t))), se("change", b, (v) => o(v.currentTarget.checked)), Y(n, c), At();
  }
  Qt([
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
    "micropolis-graph-histories-folded",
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
    for (const e of as) e.set(n, e.normal);
  }
  var lb = ee('<label class="check svelte-1kbrrw1"><input type="checkbox"/> <span> </span></label>'), cb = ee("<option> </option>"), ub = ee('<label class="check svelte-1kbrrw1"><input type="radio" name="game-level"/> </label>'), db = ee('<div data-panel-body="options"><section class="group"><h3 class="group-title">Options</h3> <div class="indent list svelte-1kbrrw1"></div></section> <section class="group"><h3 class="group-title">Tile set</h3> <div class="indent"><select aria-label="Tile set" class="svelte-1kbrrw1"></select> <span class="keys svelte-1kbrrw1"><kbd class="svelte-1kbrrw1">-</kbd> <kbd class="svelte-1kbrrw1">=</kbd></span></div></section> <section class="group"><h3 class="group-title">Game level</h3> <div class="indent levels svelte-1kbrrw1" role="radiogroup" aria-label="Game level"></div></section> <section class="group"><h3 class="group-title">Start fresh</h3> <div class="indent resets svelte-1kbrrw1"><button type="button" title="The options above to their starting values, and the tile set to Classic; the level stays">Reset Options</button> <button type="button" title="Panels, tool palette, overlay, sound and voice as a new player finds them; saved games are kept. Adding ?reset to the address does the same.">Reset Interface</button></div></section></div>');
  function fb(n, e) {
    Et(e, true);
    function t() {
      const x = G.attachedSimulator;
      (x == null ? void 0 : x.micropolis) && (ab(x.micropolis), x.setTileSet(0), dl(0), G.bumpOptions());
    }
    function r() {
      confirm("Reset the interface? The panels, the tool palette, the overlay, sound and the voice go back to how a new player finds them. Your saved games are kept.") && ob();
    }
    const i = oe(() => {
      var _a2;
      G.optionsRevision, G.gameLevel;
      const x = (_a2 = G.attachedSimulator) == null ? void 0 : _a2.micropolis;
      return {
        on: Object.fromEntries(as.map((R) => [
          R.id,
          x ? R.get(x) : false
        ])),
        level: G.gameLevel
      };
    });
    async function o(x, R) {
      await $t.dispatch("options.set", {
        source: "panel",
        args: {
          option: x,
          on: R
        }
      }), G.bumpOptions();
    }
    async function c(x) {
      await $t.dispatch("options.level", {
        source: "panel",
        args: {
          level: x.toLowerCase()
        }
      }), G.syncFromEngine();
    }
    var d = db(), h = I(d), f = C(I(h), 2);
    mt(f, 21, () => as, (x) => x.id, (x, R) => {
      var O = lb(), H = I(O);
      Xt(H);
      var z = C(H, 2), le = I(z, true);
      E(z), E(O), de(() => {
        ge(O, "title", a(R).about), Nn(H, a(i).on[a(R).id]), ae(le, a(R).label);
      }), se("change", H, (fe) => o(a(R).id, fe.currentTarget.checked)), Y(x, O);
    }), E(f), E(h);
    var b = C(h, 2), v = C(I(b), 2), g = I(v);
    mt(g, 21, () => Jn, (x) => x.id, (x, R) => {
      var O = cb(), H = I(O, true);
      E(O);
      var z = {};
      de(() => {
        ae(H, a(R).label), z !== (z = a(R).id) && (O.value = (O.__value = a(R).id) ?? "");
      }), Y(x, O);
    }), E(g);
    var S;
    yo(g), Cn(2), E(v), E(b);
    var k = C(b, 2), w = C(I(k), 2);
    mt(w, 21, () => uo, (x) => x.value, (x, R) => {
      var O = ub(), H = I(O);
      Xt(H);
      var z = C(H);
      E(O), de(() => {
        Nn(H, a(i).level === a(R).value), ae(z, ` ${a(R).label ?? ""}`);
      }), se("change", H, () => c(a(R).label)), Y(x, O);
    }), E(w), E(k);
    var T = C(k, 2), L = C(I(T), 2), A = I(L), $ = C(A, 2);
    E(L), E(T), E(d), de(() => {
      var _a2, _b2, _c2;
      S !== (S = (_a2 = Jn[G.tileSet]) == null ? void 0 : _a2.id) && (g.value = (g.__value = (_b2 = Jn[G.tileSet]) == null ? void 0 : _b2.id) ?? "", ds(g, (_c2 = Jn[G.tileSet]) == null ? void 0 : _c2.id));
    }), se("change", g, (x) => void $t.dispatch("tile-set.set", {
      source: "panel",
      args: {
        set: x.currentTarget.value
      }
    })), se("click", A, t), se("click", $, r), Y(n, d), At();
  }
  Qt([
    "change",
    "click"
  ]);
  var hb = ee("<span> </span>"), pb = ee('<div data-panel-body="speed"><section class="group"><h3 class="group-title">Speed</h3> <label class="indent speed svelte-pp38xc"><span class="name"> </span> <span class="rate svelte-pp38xc" title="Simulation steps a second"> </span> <kbd title="Its key" class="svelte-pp38xc"> </kbd> <input type="range" min="0" step="1" class="svelte-pp38xc"/> <span class="notches svelte-pp38xc" aria-hidden="true"></span></label></section> <label class="pause svelte-pp38xc"><input type="checkbox"/> Pause <kbd class="svelte-pp38xc">0</kbd></label></div>');
  function mb(n, e) {
    Et(e, true);
    const t = oe(() => Pi(G.speedId)), r = oe(() => Zn.indexOf(a(t))), i = ($) => {
      const x = Zn[$];
      x && x.id !== G.speedId && $t.dispatch(`sim.speed.${x.id}`, {
        source: "panel"
      });
    }, o = () => void $t.dispatch("sim.toggle-pause", {
      source: "panel"
    });
    var c = pb(), d = I(c), h = C(I(d), 2), f = I(h), b = I(f, true);
    E(f);
    var v = C(f, 2), g = I(v);
    E(v);
    var S = C(v, 2), k = I(S, true);
    E(S);
    var w = C(S, 2);
    Xt(w);
    var T = C(w, 2);
    mt(T, 23, () => Zn, ($) => $.id, ($, x, R) => {
      var O = hb();
      let H;
      var z = I(O, true);
      E(O), de(() => {
        ge(O, "title", a(x).label), H = it(O, 1, "svelte-pp38xc", null, H, {
          on: a(R) === a(r)
        }), ae(z, a(x).key);
      }), Y($, O);
    }), E(T), E(h), E(d);
    var L = C(d, 2), A = I(L);
    Xt(A), Cn(2), E(L), E(c), de(($) => {
      ae(b, a(t).label), ae(g, `${$ ?? ""} steps/s`), ae(k, a(t).key), ge(w, "max", Zn.length - 1), Or(w, a(r)), ge(w, "aria-valuetext", a(t).label), Nn(A, G.simPaused);
    }, [
      () => Math.round(Su(a(t)))
    ]), se("input", w, ($) => i(Number($.currentTarget.value))), se("change", A, o), Y(n, c), At();
  }
  Qt([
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
  var bb = ee("<dt> </dt> <dd> </dd>", 1), _b = ee('<dl class="rows"></dl>'), Sb = ee('<p class="none">No complaints yet.</p>'), kb = ee('<div data-panel-body="evaluation"><section class="group"><h3 class="group-title">Public opinion</h3> <p class="question indent">Is the mayor doing a good job?</p> <dl class="rows"><dt>Yes</dt> <dd> </dd> <dt>No</dt> <dd> </dd></dl></section> <section class="group"><h3 class="group-title">Worst problems</h3> <!></section> <section class="group"><h3 class="group-title">Statistics</h3> <dl class="rows"><dt>Population</dt> <dd> </dd> <dt>Net migration</dt> <dd> </dd> <dt>Assessed value</dt> <dd> </dd> <dt>Category</dt> <dd> </dd> <dt>Game level</dt> <dd> </dd></dl></section> <section class="group"><h3 class="group-title">Score</h3> <dl class="rows"><dt>Overall</dt> <dd> </dd> <dt>Annual change</dt> <dd> </dd></dl></section></div>');
  function xb(n, e) {
    Et(e, true);
    const t = oe(wb);
    var r = kb(), i = I(r), o = C(I(i), 4), c = C(I(o), 2), d = I(c);
    E(c);
    var h = C(c, 4), f = I(h);
    E(h), E(o), E(i);
    var b = C(i, 2), v = C(I(b), 2);
    {
      var g = (Ee) => {
        var Pe = _b();
        mt(Pe, 21, () => a(t).problems, (ue) => ue.name, (ue, W) => {
          var D = bb(), J = pt(D), _e = I(J, true);
          E(J);
          var pe = C(J, 2), q = I(pe);
          E(pe), de(() => {
            ae(_e, a(W).name), ae(q, `${a(W).percent ?? ""}%`);
          }), Y(ue, D);
        }), E(Pe), Y(Ee, Pe);
      }, S = (Ee) => {
        var Pe = Sb();
        Y(Ee, Pe);
      };
      Ae(v, (Ee) => {
        a(t).problems.length ? Ee(g) : Ee(S, -1);
      });
    }
    E(b);
    var k = C(b, 2), w = C(I(k), 2), T = C(I(w), 2), L = I(T, true);
    E(T);
    var A = C(T, 4);
    let $;
    var x = I(A, true);
    E(A);
    var R = C(A, 4), O = I(R, true);
    E(R);
    var H = C(R, 4), z = I(H, true);
    E(H);
    var le = C(H, 4), fe = I(le, true);
    E(le), E(w), E(k);
    var Te = C(k, 2), Q = C(I(Te), 2), ce = C(I(Q), 2), xe = I(ce, true);
    E(ce);
    var Se = C(ce, 4);
    let Ne;
    var he = I(Se, true);
    E(Se), E(Q), E(Te), E(r), de((Ee, Pe, ue, W, D) => {
      ae(d, `${a(t).yes ?? ""}%`), ae(f, `${a(t).no ?? ""}%`), ae(L, Ee), $ = it(A, 1, "", null, $, {
        positive: a(t).migration > 0,
        negative: a(t).migration < 0
      }), ae(x, Pe), ae(O, ue), ae(z, a(t).cityClass), ae(fe, a(t).gameLevel), ae(xe, W), Ne = it(Se, 1, "", null, Ne, {
        positive: a(t).scoreChange > 0,
        negative: a(t).scoreChange < 0
      }), ae(he, D);
    }, [
      () => Qi(a(t).population),
      () => qc(a(t).migration),
      () => Ar(a(t).assessedValue),
      () => Qi(a(t).score),
      () => qc(a(t).scoreChange)
    ]), Y(n, r), At();
  }
  const ns = [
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
    for (const o of ns) {
      const c = e.getHistorySeries(o.type, Eb[n]);
      t.set(o.id, c.slice().reverse());
    }
    const r = Math.max(...lu.flatMap((o) => t.get(o))), i = r > 128 ? 128 / r : 1;
    return ns.map((o) => {
      const c = lu.includes(o.id) ? i : 1;
      return {
        info: o,
        values: t.get(o.id).map((d) => Math.max(0, Math.min(255, d * c)) / 256)
      };
    });
  }
  var Pb = er('<line x1="0" stroke="#a0a0a0" stroke-width="0.5" vector-effect="non-scaling-stroke"></line>'), Mb = er('<polyline fill="none" stroke-width="2" vector-effect="non-scaling-stroke"></polyline>'), Cb = ee('<label class="svelte-13wj123"><input type="radio" name="graph-scale"/> </label>'), Ib = ee('<span class="shown-count svelte-13wj123"> </span>'), Rb = ee('<label class="key svelte-13wj123"><input type="checkbox"/> <span class="swatch svelte-13wj123"></span> </label>'), Lb = ee('<div class="legend svelte-13wj123"></div>'), Ob = ee('<div class="graph svelte-13wj123" data-panel-body="graph"><svg preserveAspectRatio="none" role="img" aria-label="City history graph" class="svelte-13wj123"><rect fill="#bfbfbf"></rect><!><!></svg> <div role="separator" aria-orientation="horizontal" aria-label="Make the graph taller or shorter" title="Drag to make the graph taller or shorter; double-click for its own height"></div> <div class="scales svelte-13wj123" role="radiogroup" aria-label="Time span"></div> <button type="button" class="fold svelte-13wj123"><span aria-hidden="true">\u25B8</span> Histories <!></button> <!></div>');
  function Fb(n, e) {
    var _a2;
    Et(e, true);
    let t = X(false);
    const r = "micropolis-graph-histories-folded";
    let i = X(((_a2 = globalThis.localStorage) == null ? void 0 : _a2.getItem(r)) === "1");
    function o() {
      M(i, !a(i));
      try {
        a(i) ? localStorage.setItem(r, "1") : localStorage.removeItem(r);
      } catch {
      }
    }
    function c(Q) {
      if (Q.button !== 0) return;
      const ce = Q.currentTarget, xe = ce.closest(".body");
      if (!xe) return;
      Q.preventDefault(), ce.setPointerCapture(Q.pointerId), M(t, true);
      const Se = Q.clientY, Ne = xe.getBoundingClientRect().height, he = (Pe) => Ki("graph", Ne + (Pe.clientY - Se)), Ee = () => {
        M(t, false), ce.removeEventListener("pointermove", he), ce.removeEventListener("pointerup", Ee), ce.removeEventListener("pointercancel", Ee);
      };
      ce.addEventListener("pointermove", he), ce.addEventListener("pointerup", Ee), ce.addEventListener("pointercancel", Ee);
    }
    let d = X("ten"), h = Ct({
      res: true,
      com: true,
      ind: true,
      money: true,
      crime: true,
      pollution: true
    });
    const f = oe(() => Ab(a(d))), b = 240, v = 128;
    function g(Q) {
      const ce = Q.length > 1 ? b / (Q.length - 1) : b;
      return Q.map((xe, Se) => `${(Se * ce).toFixed(1)},${(v - xe * v).toFixed(1)}`).join(" ");
    }
    var S = Ob(), k = I(S);
    ge(k, "viewBox", "0 0 240 128");
    var w = I(k);
    ge(w, "width", b), ge(w, "height", v);
    var T = C(w);
    mt(T, 16, () => [
      0.25,
      0.5,
      0.75
    ], (Q) => Q, (Q, ce) => {
      var xe = Pb();
      ge(xe, "x2", b), de(() => {
        ge(xe, "y1", v * ce), ge(xe, "y2", v * ce);
      }), Y(Q, xe);
    });
    var L = C(T);
    mt(L, 17, () => a(f), (Q) => Q.info.id, (Q, ce) => {
      var xe = Rn(), Se = pt(xe);
      {
        var Ne = (he) => {
          var Ee = Mb();
          de((Pe) => {
            ge(Ee, "points", Pe), ge(Ee, "stroke", a(ce).info.colour);
          }, [
            () => g(a(ce).values)
          ]), Y(he, Ee);
        };
        Ae(Se, (he) => {
          h[a(ce).info.id] && he(Ne);
        });
      }
      Y(Q, xe);
    }), E(k);
    var A = C(k, 2);
    let $;
    var x = C(A, 2);
    mt(x, 21, () => Object.entries(Tb), ([Q, ce]) => Q, (Q, ce) => {
      var xe = oe(() => Kh(a(ce), 2));
      let Se = () => a(xe)[0], Ne = () => a(xe)[1];
      var he = Cb(), Ee = I(he);
      Xt(Ee);
      var Pe = C(Ee);
      E(he), de(() => {
        Or(Ee, Se()), Nn(Ee, a(d) === Se()), ae(Pe, ` ${Ne() ?? ""}`);
      }), se("change", Ee, () => M(d, Se(), true)), Y(Q, he);
    }), E(x);
    var R = C(x, 2), O = I(R);
    let H;
    var z = C(O, 2);
    {
      var le = (Q) => {
        var ce = Ib(), xe = I(ce);
        E(ce), de((Se) => ae(xe, `${Se ?? ""} of ${ns.length ?? ""} shown`), [
          () => ns.filter((Se) => h[Se.id]).length
        ]), Y(Q, ce);
      };
      Ae(z, (Q) => {
        a(i) && Q(le);
      });
    }
    E(R);
    var fe = C(R, 2);
    {
      var Te = (Q) => {
        var ce = Lb();
        mt(ce, 21, () => ns, (xe) => xe.id, (xe, Se) => {
          var Ne = Rb(), he = I(Ne);
          Xt(he);
          var Ee = C(he, 2);
          let Pe;
          var ue = C(Ee);
          E(Ne), de(() => {
            Nn(he, h[a(Se).id]), Pe = xt(Ee, "", Pe, {
              background: a(Se).colour
            }), ae(ue, ` ${a(Se).label ?? ""}`);
          }), se("change", he, (W) => h[a(Se).id] = W.currentTarget.checked), Y(xe, Ne);
        }), E(ce), Y(Q, ce);
      };
      Ae(fe, (Q) => {
        a(i) || Q(Te);
      });
    }
    E(S), de(() => {
      $ = it(A, 1, "split svelte-13wj123", null, $, {
        active: a(t)
      }), ge(R, "aria-expanded", !a(i)), ge(R, "title", a(i) ? "Show the histories to choose from" : "Fold the histories away"), H = it(O, 1, "chevron svelte-13wj123", null, H, {
        open: !a(i)
      });
    }), se("pointerdown", A, c), se("dblclick", A, () => Ki("graph", null)), se("click", R, o), Y(n, S), At();
  }
  Qt([
    "pointerdown",
    "dblclick",
    "change",
    "click"
  ]);
  var Nb = ee('<button type="button" class="text place svelte-61lacj" title="Go there"> </button>'), Db = ee('<span class="text svelte-61lacj"> </span>'), Ub = ee('<li><span class="when svelte-61lacj"> </span> <!></li>'), Bb = ee('<ol class="svelte-61lacj"></ol>'), $b = ee('<p class="none svelte-61lacj">No messages yet.</p>'), Wb = ee('<div class="messages svelte-61lacj" data-panel-body="messages"><!></div>');
  function zb(n, e) {
    Et(e, true);
    const t = oe(() => [
      ...G.messageLog
    ].reverse());
    var r = Wb(), i = I(r);
    {
      var o = (d) => {
        var h = Bb();
        mt(h, 23, () => a(t), (f, b) => a(t).length - b, (f, b) => {
          var v = Ub();
          let g;
          var S = I(v), k = I(S, true);
          E(S);
          var w = C(S, 2);
          {
            var T = (A) => {
              var $ = Nb(), x = I($, true);
              E($), de((R) => ae(x, R), [
                () => is(a(b).index)
              ]), se("click", $, () => G.panMapTo(a(b).x, a(b).y, true)), Y(A, $);
            }, L = (A) => {
              var $ = Db(), x = I($, true);
              E($), de((R) => ae(x, R), [
                () => is(a(b).index)
              ]), Y(A, $);
            };
            Ae(w, (A) => {
              a(b).x >= 0 && a(b).y >= 0 ? A(T) : A(L, -1);
            });
          }
          E(v), de((A) => {
            g = it(v, 1, "svelte-61lacj", null, g, {
              important: a(b).important
            }), ae(k, A);
          }, [
            () => Ml(a(b).month, a(b).year)
          ]), Y(f, v);
        }), E(h), Y(d, h);
      }, c = (d) => {
        var h = $b();
        Y(d, h);
      };
      Ae(i, (d) => {
        a(t).length ? d(o) : d(c, -1);
      });
    }
    E(r), Y(n, r), At();
  }
  Qt([
    "click"
  ]);
  const Hb = "" + new URL("../assets/tilessm.CqZprp4v.png", import.meta.url).href;
  var Vb = ee("<option> </option>"), Yb = ee('<span class="swatch svelte-6tafd5" title="Falling"></span>'), jb = ee('<span class="swatch svelte-6tafd5" title="More of it, more of these pixels"></span> <!>', 1), qb = ee('<div data-panel-body="map" class="map-panel svelte-6tafd5"><label class="choose svelte-6tafd5"><span>Overlay:</span> <button type="button" class="pie-button svelte-6tafd5" title="Choose an overlay from a pie menu" aria-label="Choose an overlay from a pie menu">\u{1F967}</button> <select class="svelte-6tafd5"><option>None</option><!></select> <!></label> <div class="map svelte-6tafd5" role="img" aria-label="The whole city; press or drag to move the map there"><canvas></canvas> <canvas class="over svelte-6tafd5"></canvas></div></div> <!>', 1);
  function Xb(n, e) {
    Et(e, true);
    const t = Ji({
      count: 10,
      first: 0,
      clockwise: true,
      label: "Overlay"
    }, [
      ...eo.slice(0, 5).map((j) => ({
        label: j.label,
        action: `overlay:${j.id}`
      })),
      {
        label: "None",
        action: "overlay:"
      },
      ...eo.slice(5).map((j) => ({
        label: j.label,
        action: `overlay:${j.id}`
      }))
    ]);
    let r = X(null);
    vt(() => {
      if (a(r)) return Al();
    });
    let i = X(true), o = "";
    function c(j) {
      yl(j), qi(typeof (j == null ? void 0 : j.action) == "string" ? j.action.replace(/^overlay:/, "") : o);
    }
    function d(j) {
      o = Kn.id, j.preventDefault(), j.currentTarget.setPointerCapture(j.pointerId), M(i, true), M(r, {
        x: j.clientX,
        y: j.clientY
      }, true);
    }
    function h(j) {
      if (j.key !== "Enter" && j.key !== " ") return;
      j.preventDefault();
      const ke = j.currentTarget.getBoundingClientRect();
      o = Kn.id, M(i, false), M(r, {
        x: ke.left + ke.width / 2,
        y: ke.top + ke.height / 2
      }, true);
    }
    function f(j, ke) {
      M(r, null), wl(), typeof (ke == null ? void 0 : ke.action) == "string" && qi(ke.action.replace(/^overlay:/, ""));
    }
    function b() {
      M(r, null), qi(o), bl();
    }
    const v = 3, g = 1023, S = 250, k = 100;
    let w = X(null), T = X(null), L = X(null), A = X(120), $ = X(100), x = X(Ct({
      left: 0,
      top: 0,
      width: 0,
      height: 0
    }));
    const R = oe(() => Ro(Kn.id));
    let O = null, H = 0, z = null;
    async function le() {
      const j = new Image();
      j.src = Hb, await j.decode();
      const ke = document.createElement("canvas");
      ke.width = j.width, ke.height = j.height;
      const Ie = ke.getContext("2d");
      Ie.drawImage(j, 0, 0);
      const He = new Uint32Array(Ie.getImageData(0, 0, j.width, j.height).data.buffer);
      H = Math.floor(j.height / v), O = new Uint32Array(H * v * v);
      for (let et = 0; et < H; et++) for (let ot = 0; ot < v; ot++) for (let tt = 0; tt < v; tt++) O[et * 9 + ot * v + tt] = He[(et * v + ot) * j.width + tt];
    }
    function fe() {
      const j = G.memory.mapU16, ke = G.memory.bounds();
      if (!j || !ke || !O || !a(T)) return;
      (ke.w !== a(A) || ke.h !== a($)) && (M(A, ke.w, true), M($, ke.h, true));
      const Ie = a(A) * v, He = a($) * v;
      (!z || z.width !== Ie || z.height !== He) && (z = new ImageData(Ie, He));
      const et = new Uint32Array(z.data.buffer);
      for (let ot = 0; ot < a(A); ot++) for (let tt = 0; tt < a($); tt++) {
        let yt = j[ot * a($) + tt] & g;
        yt >= H && (yt = 0);
        const Ut = yt * 9, Ke = tt * v * Ie + ot * v;
        for (let nt = 0; nt < v; nt++) for (let It = 0; It < v; It++) et[Ke + nt * Ie + It] = O[Ut + nt * v + It];
      }
      (a(T).width !== Ie || a(T).height !== He) && (a(T).width = Ie, a(T).height = He, Te()), a(T).getContext("2d").putImageData(z, 0, 0);
    }
    function Te() {
      if (!a(w) || !a(T) || !a(L) || !a(T).width) return;
      const j = a(w).getBoundingClientRect(), ke = Math.min(j.width / a(T).width, j.height / a(T).height), Ie = a(T).width * ke, He = a(T).height * ke;
      M(x, {
        left: (j.width - Ie) / 2,
        top: (j.height - He) / 2,
        width: Ie,
        height: He
      }, true), M(Pe, ke < 1);
      const et = window.devicePixelRatio || 1, ot = Math.max(1, Math.round(Ie * et)), tt = Math.max(1, Math.round(He * et));
      (a(L).width !== ot || a(L).height !== tt) && (a(L).width = ot, a(L).height = tt), Ee();
    }
    let Q = null, ce = null, xe = null, Se = 2654435769;
    function Ne() {
      return Se ^= Se << 13, Se ^= Se >>> 17, Se ^= Se << 5, (Se >>> 0) / 4294967296;
    }
    function he() {
      var _a2;
      const j = (_a2 = G.simulator) == null ? void 0 : _a2.micropolis;
      if (!a(R) || !(j == null ? void 0 : j.getDataMap)) {
        Q = null;
        return;
      }
      const ke = j.getDataMap(a(R).which);
      (ke == null ? void 0 : ke.data) && (ce = {
        data: [],
        blockSize: ke.blockSize,
        width: ke.width,
        height: ke.height
      }, Q = Iw(a(R), ke));
    }
    function Ee() {
      if (!a(L) || !a(L).width) return;
      const j = a(L).getContext("2d"), ke = a(L).width, Ie = a(L).height;
      if (j.clearRect(0, 0, ke, Ie), a(R) && Q && ce) {
        (!xe || xe.width !== ke || xe.height !== Ie) && (xe = new ImageData(ke, Ie));
        const Ke = new Uint32Array(xe.data.buffer);
        Ke.fill(0);
        const nt = su(a(R).color), It = su(a(R).negative ?? a(R).color), rn = ce.blockSize, yn = ce.height, at = a(A) / ke, dn = a($) / Ie;
        for (let sn = 0; sn < Ie; sn++) {
          const fn = Math.floor((sn + 0.5) * dn / rn), _n = sn * ke;
          for (let hn = 0; hn < ke; hn++) {
            const Ln = Math.floor((hn + 0.5) * at / rn), On = Q[Ln * yn + fn];
            On !== 0 && Ne() < Math.abs(On) * Rw && (Ke[_n + hn] = On > 0 ? nt : It);
          }
        }
        j.putImageData(xe, 0, 0);
      }
      const He = G.mapView;
      if (He.w <= 0) return;
      const et = ke / a(A), ot = Ie / a($), tt = window.devicePixelRatio || 1, yt = (He.x - He.w / 2) * et, Ut = (He.y - He.h / 2) * ot;
      j.lineWidth = 2 * tt, j.strokeStyle = "rgba(0, 0, 0, 0.7)", j.strokeRect(yt + tt, Ut + tt, He.w * et, He.h * ot), j.lineWidth = 1.5 * tt, j.strokeStyle = "#ffffff", j.strokeRect(yt, Ut, He.w * et, He.h * ot);
    }
    vt(() => {
      G.mapView, Ee();
    }), vt(() => {
      G.mapRevision, fe(), he();
    }), vt(() => {
      Kn.id, he(), Ee();
    });
    let Pe = X(false);
    vt(() => {
      const j = G.quake;
      if (!(!j.strength || !a(w))) return Sl(a(w), j.strength, j.at);
    }), Fr(() => {
      const j = new ResizeObserver(Te);
      a(w) && j.observe(a(w));
      let ke = 0, Ie = 0;
      return le().then(() => {
        fe(), he(), Te(), ke = window.setInterval(() => {
          fe(), he();
        }, S), Ie = window.setInterval(() => {
          a(R) && Ee();
        }, k);
      }), () => {
        clearInterval(ke), clearInterval(Ie), j.disconnect();
      };
    });
    function ue(j) {
      if (!a(w) || a(x).width <= 0) return null;
      const ke = a(w).getBoundingClientRect(), Ie = (j.clientX - ke.left - a(x).left) / a(x).width * a(A), He = (j.clientY - ke.top - a(x).top) / a(x).height * a($);
      return [
        Math.max(0, Math.min(a(A), Ie)),
        Math.max(0, Math.min(a($), He))
      ];
    }
    function W(j) {
      j.preventDefault();
      const ke = Math.exp(-j.deltaY * (j.deltaMode === 1 ? 0.05 : 15e-4)), Ie = Math.max(0.8, Math.min(1.25, ke));
      $t.dispatch(Ie > 1 ? "view.zoom-in" : "view.zoom-out", {
        source: "panel",
        args: {
          factor: Ie
        }
      });
    }
    let D = false;
    function J(j) {
      const ke = ue(j);
      ke && G.panMapTo(ke[0], ke[1]);
    }
    function _e(j) {
      var _a2;
      j.button === 0 && (D = true, (_a2 = a(w)) == null ? void 0 : _a2.setPointerCapture(j.pointerId), J(j));
    }
    function pe(j) {
      D && J(j);
    }
    function q(j) {
      var _a2;
      D = false, (_a2 = a(w)) == null ? void 0 : _a2.releasePointerCapture(j.pointerId);
    }
    var ye = qb(), re = pt(ye), Le = I(re), Z = C(I(Le), 2), ve = C(Z, 2), Oe = I(ve);
    Oe.value = Oe.__value = "";
    var Be = C(Oe);
    mt(Be, 17, () => eo, (j) => j.id, (j, ke) => {
      var Ie = Vb(), He = I(Ie, true);
      E(Ie);
      var et = {};
      de(() => {
        ae(He, a(ke).label), et !== (et = a(ke).id) && (Ie.value = (Ie.__value = a(ke).id) ?? "");
      }), Y(j, Ie);
    }), E(ve);
    var Ze;
    yo(ve);
    var qe = C(ve, 2);
    {
      var _t = (j) => {
        var ke = jb(), Ie = pt(ke);
        let He;
        var et = C(Ie, 2);
        {
          var ot = (tt) => {
            var yt = Yb();
            let Ut;
            de(() => Ut = xt(yt, "", Ut, {
              background: a(R).negative
            })), Y(tt, yt);
          };
          Ae(et, (tt) => {
            a(R).negative && tt(ot);
          });
        }
        de(() => He = xt(Ie, "", He, {
          background: a(R).color
        })), Y(j, ke);
      };
      Ae(qe, (j) => {
        a(R) && j(_t);
      });
    }
    E(Le);
    var K = C(Le, 2);
    let ie;
    var V = I(K);
    let $e;
    Kt(V, (j) => M(T, j), () => a(T));
    var Xe = C(V, 2);
    let ut;
    Kt(Xe, (j) => M(L, j), () => a(L)), E(K), Kt(K, (j) => M(w, j), () => a(w)), E(re);
    var Qe = C(re, 2);
    {
      var st = (j) => {
        {
          let ke = oe(() => Pl && a(i));
          El(j, {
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
              return a(ke);
            },
            onchoose: f,
            oncancel: b,
            onhighlight: (Ie, He) => c(He)
          });
        }
      };
      Ae(Qe, (j) => {
        a(r) && j(st);
      });
    }
    de(() => {
      Ze !== (Ze = Kn.id) && (ve.value = (ve.__value = Kn.id) ?? "", ds(ve, Kn.id)), ie = xt(K, "", ie, {
        "aspect-ratio": `${a(A) ?? ""} / ${a($) ?? ""}`
      }), $e = it(V, 1, "city svelte-6tafd5", null, $e, {
        shrunk: a(Pe)
      }), ut = xt(Xe, "", ut, {
        left: `${a(x).left ?? ""}px`,
        top: `${a(x).top ?? ""}px`,
        width: `${a(x).width ?? ""}px`,
        height: `${a(x).height ?? ""}px`
      });
    }), se("pointerdown", Z, d), se("contextmenu", Z, (j) => j.preventDefault()), se("keydown", Z, h), se("change", ve, (j) => qi(j.currentTarget.value)), se("pointerdown", K, _e), se("pointermove", K, pe), se("pointerup", K, q), vn("pointercancel", K, q), vn("wheel", K, W), Y(n, ye), At();
  }
  Qt([
    "pointerdown",
    "contextmenu",
    "keydown",
    "change",
    "pointermove",
    "pointerup"
  ]);
  var Gb = ee('<div class="sprite-smoke svelte-1mg280h"></div>'), Kb = ee('<div class="sprite-sheet svelte-1mg280h"></div>');
  function lf(n, e) {
    Et(e, true);
    const t = oe(() => uv(e.viewport, e.instance)), r = oe(() => _o(e.instance.packId, e.instance.manifestId)), i = oe(() => {
      var _a2, _b2;
      return ((_a2 = a(r)) == null ? void 0 : _a2.frames.find((f) => f.index === e.instance.frame)) ?? ((_b2 = a(r)) == null ? void 0 : _b2.frames[0]);
    }), o = oe(() => e.instance.manifestId === _l);
    var c = Rn(), d = pt(c);
    {
      var h = (f) => {
        var b = Rn(), v = pt(b);
        {
          var g = (k) => {
            var w = Gb();
            let T;
            de(() => T = xt(w, "", T, {
              left: `${a(t).bounds.x + a(t).bounds.w * 0.25}px`,
              top: `${a(t).bounds.y + a(t).bounds.h * 0.25}px`,
              width: `${a(t).bounds.w * 0.5}px`,
              height: `${a(t).bounds.h * 0.5}px`,
              "background-color": e.instance.tint ?? "#ffffff",
              opacity: e.instance.opacity ?? 0.7,
              "z-index": e.instance.zIndex ?? 50
            })), Y(k, w);
          }, S = (k) => {
            var w = Kb();
            let T;
            de(() => {
              var _a2, _b2;
              return T = xt(w, "", T, {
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
            }), Y(k, w);
          };
          Ae(v, (k) => {
            a(o) ? k(g) : k(S, -1);
          });
        }
        Y(f, b);
      };
      Ae(d, (f) => {
        a(t) && a(r) && f(h);
      });
    }
    Y(n, c), At();
  }
  var Jb = ee('<div class="head svelte-1qhr7s7"><button type="button" class="step svelte-1qhr7s7" title="Earlier notice">\u2039</button> <span class="count svelte-1qhr7s7"> </span> <button type="button" class="step svelte-1qhr7s7" title="Later notice">\u203A</button> <span class="when svelte-1qhr7s7"> </span></div> <p class="text svelte-1qhr7s7"> </p>', 1), Zb = ee('<p class="none">No notices yet. Disasters and other news show here, with a view of the place.</p>'), Qb = ee('<div class="sprites svelte-1qhr7s7" aria-hidden="true"></div>'), e1 = ee('<span class="follow svelte-1qhr7s7"> </span>'), t1 = ee('<div data-panel-body="notice" class="notice svelte-1qhr7s7"><!> <div><canvas aria-label="A live view of the place; press to take the map there" class="svelte-1qhr7s7"></canvas> <!> <!></div></div>');
  function n1(n, e) {
    Et(e, true);
    const t = 16, r = 0, i = {
      23: r,
      42: 9,
      20: 18,
      21: 30,
      22: 30,
      41: 30
    }, o = 24, c = oe(() => Wn.current), d = oe(() => Wn.list.length), h = oe(() => Wn.index), f = oe(() => a(c) !== null && a(c).x >= 0 && a(c).y >= 0), b = oe(() => a(c) ? eb(a(c)) : null), v = oe(() => a(b) === Si.monster ? "the monster" : a(b) === Si.tornado ? "the tornado" : a(b) === Si.helicopter ? "the helicopter" : null);
    let g = X(null), S = X(null), k = null, w = o, T = X(false);
    vt(() => {
      const D = a(c) ? i[a(c).index] ?? o : o;
      M(T, D === r), a(T) || (w = D), O(), H();
    });
    let L = {
      x: 0,
      y: 0
    }, A = X(false), $ = X(null);
    const x = oe(() => a($) ? ss() : []);
    function R() {
      if (a(b) === null) return null;
      const D = ss().find((q) => q.id.startsWith(`engine-${a(b)}-`));
      if (!D) return null;
      const J = _o(D.packId, D.manifestId), _e = (J == null ? void 0 : J.frameWidth) ?? 0, pe = (J == null ? void 0 : J.frameHeight) ?? 0;
      return [
        (D.worldX - (D.xHot ?? 0) + _e / 2) / t,
        (D.worldY - (D.yHot ?? 0) + pe / 2) / t
      ];
    }
    function O() {
      var _a2;
      if (!k || !a(S)) return;
      const D = a(S).getBoundingClientRect();
      if (D.width <= 0 || D.height <= 0) return;
      const J = window.devicePixelRatio || 1;
      if (a(T)) {
        const q = (_a2 = G.simulator) == null ? void 0 : _a2.micropolisengine, ye = (q == null ? void 0 : q.WORLD_W) ?? 120, re = (q == null ? void 0 : q.WORLD_H) ?? 100;
        w = Math.min(D.width / ye, D.height / re);
      }
      const _e = Math.round(D.width * J), pe = Math.round(D.height * J);
      (a(S).width !== _e || a(S).height !== pe) && (a(S).width = _e, a(S).height = pe), k.setScreenSize(D.width, D.height, J, false), k.zoomTo(w * J / (k.atlasTileWidth * 4)), Tr(k, false);
    }
    function H() {
      const D = G.simulator;
      if (!k || !D || !a(f) || !a(c) || !D.syncMapViews()) return;
      k.mapData = D.mapData, k.mopData = D.mopData;
      const J = R();
      M(A, J !== null);
      const _e = D.micropolisengine;
      L = J ? {
        x: J[0],
        y: J[1]
      } : a(T) && _e ? {
        x: _e.WORLD_W / 2,
        y: _e.WORLD_H / 2
      } : {
        x: a(c).x + 0.5,
        y: a(c).y + 0.5
      }, k.panTo(L.x, L.y), k.render();
      const pe = a(S).getBoundingClientRect(), q = w / t, ye = L.x * t, re = L.y * t;
      M($, {
        zoom: q,
        tileWidth: 1,
        tileHeight: 1,
        worldPixelToScreen: ([Le, Z]) => [
          (Le - ye) * q + pe.width / 2,
          (Z - re) * q + pe.height / 2
        ]
      }, true);
    }
    let z = Wn.list.length;
    vt(() => {
      const D = Wn.list;
      D.length > z && D.slice(z).some(tb) ? Wn.newest() : D.length > z && Wn.following && Wn.hold(z - 1), z = D.length;
    }), vt(() => {
      const D = G.quake;
      if (!(!D.strength || !a(g))) return Sl(a(g), D.strength, D.at);
    }), Fr(() => {
      let D = 0, J = 0, _e = false;
      const pe = new ResizeObserver(() => {
        O(), H();
      });
      a(g) && pe.observe(a(g));
      let q = false;
      async function ye() {
        const Le = G.simulator, Z = Le == null ? void 0 : Le.micropolisengine;
        if (!a(S) || !Le || !Z || !Le.syncMapViews()) return;
        q = true;
        const ve = Ru(a(S), {
          prefer: [
            "canvas"
          ]
        });
        ve && (await ve.renderer.initialize(a(S), ve.context, Le.mapData, Le.mopData, Z.WORLD_W, Z.WORLD_H, t, t, [
          Ku
        ]), !_e && (k = ve.renderer, O()));
      }
      const re = (Le) => {
        !k && !q && ye(), k && Le - J > 50 && (J = Le, H()), D = requestAnimationFrame(re);
      };
      return D = requestAnimationFrame(re), () => {
        _e = true, cancelAnimationFrame(D), pe.disconnect();
      };
    });
    function le() {
      G.panMapTo(L.x, L.y, true);
    }
    function fe(D) {
      D.preventDefault(), M(T, false), w = Math.max(2, Math.min(64, w * (D.deltaY > 0 ? 0.9 : 1.1))), O(), H();
    }
    var Te = t1(), Q = I(Te);
    {
      var ce = (D) => {
        var J = Jb(), _e = pt(J), pe = I(_e), q = C(pe, 2), ye = I(q);
        E(q);
        var re = C(q, 2), Le = C(re, 2), Z = I(Le, true);
        E(Le), E(_e);
        var ve = C(_e, 2), Oe = I(ve, true);
        E(ve), de((Be, Ze) => {
          pe.disabled = a(h) <= 0, ae(ye, `${a(h) + 1} of ${a(d) ?? ""}`), re.disabled = a(h) >= a(d) - 1, ae(Z, Be), ae(Oe, Ze);
        }, [
          () => Ml(a(c).month, a(c).year),
          () => is(a(c).index)
        ]), se("click", pe, () => Wn.previous()), se("click", re, () => Wn.next()), Y(D, J);
      }, xe = (D) => {
        var J = Zb();
        Y(D, J);
      };
      Ae(Q, (D) => {
        a(c) ? D(ce) : D(xe, -1);
      });
    }
    var Se = C(Q, 2);
    let Ne;
    var he = I(Se);
    Kt(he, (D) => M(S, D), () => a(S));
    var Ee = C(he, 2);
    {
      var Pe = (D) => {
        var J = Qb();
        mt(J, 21, () => a(x), (_e) => _e.id, (_e, pe) => {
          lf(_e, {
            get instance() {
              return a(pe);
            },
            get viewport() {
              return a($);
            }
          });
        }), E(J), Y(D, J);
      };
      Ae(Ee, (D) => {
        a($) && D(Pe);
      });
    }
    var ue = C(Ee, 2);
    {
      var W = (D) => {
        var J = e1(), _e = I(J, true);
        E(J), de((pe) => ae(_e, pe), [
          () => a(A) ? `Following ${a(v)}` : `${a(v)[0].toUpperCase()}${a(v).slice(1)} is gone`
        ]), Y(D, J);
      };
      Ae(ue, (D) => {
        a(v) && D(W);
      });
    }
    E(Se), Kt(Se, (D) => M(g, D), () => a(g)), E(Te), de(() => Ne = it(Se, 1, "view svelte-1qhr7s7", null, Ne, {
      hidden: !a(f)
    })), se("pointerdown", he, le), vn("wheel", he, fe), Y(n, Te), At();
  }
  Qt([
    "click",
    "pointerdown"
  ]);
  var r1 = ee("<option> </option>"), i1 = ee('<select class="voice svelte-gb7ov"><option> </option><!></select>');
  function s1(n, e) {
    Et(e, true);
    let t = Mt(e, "sample", 3, ""), r = Mt(e, "yours", 3, false);
    Fr(Nr);
    function i(h) {
      r() ? mm(h) : fm(h), speechSynthesis.cancel();
      const f = t() || (r() ? "This is how you will sound." : "This is how the Machine Room will sound.");
      speechSynthesis.speak(r() ? vm(f) : os(f));
    }
    var o = Rn(), c = pt(o);
    {
      var d = (h) => {
        var f = i1(), b = I(f), v = I(b);
        E(b), b.value = b.__value = "";
        var g = C(b);
        mt(g, 17, () => Tt.voices, (k) => k.voiceURI, (k, w) => {
          var T = r1(), L = I(T);
          E(T);
          var A = {};
          de(() => {
            ae(L, `${a(w).name ?? ""}${a(w).localService ? "" : " (online)"}`), A !== (A = a(w).name) && (T.value = (T.__value = a(w).name) ?? "");
          }), Y(k, T);
        }), E(f);
        var S;
        yo(f), de((k) => {
          ge(f, "aria-label", r() ? "Your voice" : "Voice"), ge(f, "title", r() ? "The voice that says what you type, when the machine reads aloud" : "The voice the Machine Room speaks with, on every page"), ae(v, `Default (${k ?? ""})`), S !== (S = r() ? Tt.you : Tt.name) && (f.value = (f.__value = r() ? Tt.you : Tt.name) ?? "", ds(f, r() ? Tt.you : Tt.name));
        }, [
          () => r() ? pm() : hm()
        ]), se("change", f, (k) => i(k.currentTarget.value)), Y(h, f);
      };
      Ae(c, (h) => {
        Tt.voices.length && h(d);
      });
    }
    Y(n, o), At();
  }
  Qt([
    "change"
  ]);
  var o1 = ee('<label class="svelte-1vahjyp"> <input type="range" class="svelte-1vahjyp"/> <output class="svelte-1vahjyp"> </output></label>'), a1 = ee('<span class="tone svelte-1vahjyp" role="group" aria-label="Volume, speed and pitch"></span>');
  function l1(n, e) {
    Et(e, false), Fr(Nr);
    const t = Object.keys(Gr);
    function r() {
      const o = speechSynthesis.speaking || speechSynthesis.pending;
      o && speechSynthesis.cancel();
      const c = () => speechSynthesis.speak(os("This is how the Machine Room will sound."));
      o ? setTimeout(c, 30) : c();
    }
    _u();
    var i = a1();
    mt(i, 5, () => t, (o) => o, (o, c) => {
      const d = Jh(() => Gr[a(c)]);
      var h = o1(), f = I(h), b = C(f);
      Xt(b);
      var v = C(b, 2), g = I(v, true);
      E(v), E(h), de((S) => {
        ge(h, "title", `${a(d).label ?? ""} of every voice, ${a(d).min ?? ""} to ${a(d).max ?? ""}; ${a(d).normal ?? ""} is normal. Double-click to set it back.`), ae(f, `${a(d).label ?? ""} `), ge(b, "min", a(d).min), ge(b, "max", a(d).max), ge(b, "step", a(d).step), Or(b, Tt[a(c)]), ae(g, S);
      }, [
        () => Tt[a(c)].toFixed(2)
      ]), se("input", b, (S) => xc(a(c), Number(S.currentTarget.value))), se("change", b, r), se("dblclick", b, () => {
        xc(a(c), a(d).normal), r();
      }), Y(o, h);
    }), E(i), Y(n, i), At();
  }
  Qt([
    "input",
    "change",
    "dblclick"
  ]);
  var c1 = ee('<span class="status svelte-2nsgm5"> </span>'), u1 = ee(`<div class="sound-settings" data-part="sound-settings" data-panel-body="sound" role="group" aria-label="Sound and speech"><section class="group"><h3 class="group-title">Effects</h3> <div class="indent stack svelte-2nsgm5"><label class="check svelte-2nsgm5"><input type="checkbox"/> Play sound effects</label> <label title="Polite Canadian sorrow: off, a refusal is a quiet boop instead"><input type="checkbox"/> Say "Sorry" when a tool can't</label> <label><span>Volume:</span> <input type="range" min="0" max="1" step="0.05" class="svelte-2nsgm5"/></label></div></section> <section class="group"><h3 class="group-title">Speech</h3> <div class="indent stack svelte-2nsgm5"><label class="check svelte-2nsgm5"><input type="checkbox"/> Speak names of tools and pie items</label> <label><span>Disabled items:</span> <input type="range" min="0" max="1" step="0.05" title="How loud the names of items you cannot choose are" class="svelte-2nsgm5"/></label> <fieldset class="source svelte-2nsgm5"><legend class="svelte-2nsgm5">Spoken with:</legend> <label class="check indent svelte-2nsgm5"><input type="radio" name="speech-source" value="custom"/> Recordings, else the synthesizer</label> <label class="check indent svelte-2nsgm5"><input type="radio" name="speech-source" value="synth"/> The synthesizer only</label></fieldset> <div class="try indent svelte-2nsgm5"><button type="button">Try it</button> <!></div></div></section> <section class="group"><h3 class="group-title">Voice</h3> <div class="indent stack voice svelte-2nsgm5"><!> <!></div></section></div>`);
  function d1(n, e) {
    Et(e, false), _u();
    var t = u1(), r = I(t), i = C(I(r), 2), o = I(i), c = I(o);
    Xt(c), Cn(), E(o);
    var d = C(o, 2);
    let h;
    var f = I(d);
    Xt(f), Cn(), E(d);
    var b = C(d, 2);
    let v;
    var g = C(I(b), 2);
    Xt(g), E(b), E(i), E(r);
    var S = C(r, 2), k = C(I(S), 2), w = I(k), T = I(w);
    Xt(T), Cn(), E(w);
    var L = C(w, 2);
    let A;
    var $ = C(I(L), 2);
    Xt($), E(L);
    var x = C(L, 2), R = C(I(x), 2), O = I(R);
    Xt(O), Cn(), E(R);
    var H = C(R, 2), z = I(H);
    Xt(z), Cn(), E(H), E(x);
    var le = C(x, 2), fe = I(le), Te = C(fe, 2);
    {
      var Q = (he) => {
        var Ee = c1(), Pe = I(Ee, true);
        E(Ee), de(() => ae(Pe, ir.last)), Y(he, Ee);
      };
      Ae(Te, (he) => {
        ir.last && he(Q);
      });
    }
    E(le), E(k), E(S);
    var ce = C(S, 2), xe = C(I(ce), 2), Se = I(xe);
    s1(Se, {
      sample: "Residential"
    });
    var Ne = C(Se, 2);
    l1(Ne, {}), E(xe), E(ce), E(t), de(() => {
      Nn(c, Nt.effects), h = it(d, 1, "check svelte-2nsgm5", null, h, {
        off: !Nt.effects
      }), Nn(f, Nt.sorry), f.disabled = !Nt.effects, v = it(b, 1, "slider svelte-2nsgm5", null, v, {
        off: !Nt.effects
      }), Or(g, Nt.volume), g.disabled = !Nt.effects, Nn(T, Nt.speech), A = it(L, 1, "slider svelte-2nsgm5", null, A, {
        off: !Nt.speech
      }), Or($, Nt.disabledVolume), $.disabled = !Nt.speech, x.disabled = !Nt.speech, Nn(O, Nt.speechSource === "custom"), Nn(z, Nt.speechSource === "synth"), fe.disabled = !Nt.speech;
    }), se("change", c, (he) => Wr({
      effects: he.currentTarget.checked
    })), se("change", f, (he) => Wr({
      sorry: he.currentTarget.checked
    })), se("input", g, (he) => Wr({
      volume: Number(he.currentTarget.value)
    })), se("change", T, (he) => Wr({
      speech: he.currentTarget.checked
    })), se("input", $, (he) => Wr({
      disabledVolume: Number(he.currentTarget.value)
    })), se("change", O, () => Wr({
      speechSource: "custom"
    })), se("change", z, () => Wr({
      speechSource: "synth"
    })), se("click", fe, function(...he) {
      Cm == null ? void 0 : Cm.apply(this, he);
    }), Y(n, t), At();
  }
  Qt([
    "change",
    "input",
    "click"
  ]);
  const xa = {
    map: {
      id: "map",
      title: "Map",
      body: Xb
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
      body: Fb
    },
    notice: {
      id: "notice",
      title: "Notice",
      body: n1
    },
    messages: {
      id: "messages",
      title: "Messages",
      body: zb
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
      body: d1
    }
  };
  var f1 = ee('<div class="release svelte-f6d2vr" role="status">Release<br/>to<br/> </div>'), h1 = ee('<button type="button" class="chip svelte-f6d2vr"> </button>'), p1 = ee('<div role="status"> </div>'), m1 = ee(`<section data-shake=""><header role="button" tabindex="0" aria-haspopup="menu" title="Press for the panel's pie: up, down, top, bottom, fit, close" class="svelte-f6d2vr"><h2 class="svelte-f6d2vr"> </h2> <button type="button" class="close svelte-f6d2vr" title="Close">\xD7</button></header> <div><!></div> <div class="edge svelte-f6d2vr" role="separator" aria-orientation="horizontal" title="Drag to resize; double-click for its own height"></div></section>`), g1 = ee('<aside><!> <div role="separator" aria-orientation="vertical" aria-label="Resize panels"></div> <nav aria-label="Panels" data-shake=""></nav> <!> <div role="separator" aria-orientation="horizontal" aria-label="Make the panel buttons shorter or taller" title="Click to hide the panel buttons or bring them back; drag to make them shorter or taller"></div> <div></div></aside>'), v1 = ee('<div role="separator" aria-orientation="vertical" aria-label="Pull out the panels" title="Pull out the panels"></div> <!> <button type="button" class="toggle svelte-f6d2vr" data-shake=""> </button> <!>', 1);
  function y1(n, e) {
    Et(e, true);
    let t = X(null);
    vt(() => {
      py() && sr(() => xi("budget"));
    });
    let r = X(null);
    vt(() => {
      const W = po.panel;
      po.at, W && bu().then(() => {
        var _a2;
        const D = (_a2 = a(t)) == null ? void 0 : _a2.querySelector(`[data-stack-panel="${W}"]`);
        D == null ? void 0 : D.scrollIntoView({
          block: "nearest",
          behavior: "smooth"
        }), D == null ? void 0 : D.animate([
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
        }), M(r, W, true), setTimeout(() => M(r, null), 1200);
      });
    });
    const i = "micropolis-strip-height";
    function o() {
      try {
        const W = Number(localStorage.getItem(i));
        return localStorage.getItem(i) !== null && Number.isFinite(W) && W >= 0 ? W : null;
      } catch {
        return null;
      }
    }
    let c = X(Ct(o())), d = X(null), h = X(false);
    function f(W) {
      M(c, W === null ? null : Math.max(0, Math.round(W)), true);
      try {
        a(c) === null ? localStorage.removeItem(i) : localStorage.setItem(i, String(a(c)));
      } catch {
      }
    }
    let b = X(null);
    function v(W) {
      if (W.button !== 0 || !a(d)) return;
      W.preventDefault();
      const D = W.currentTarget;
      D.setPointerCapture(W.pointerId), M(h, true);
      const J = W.clientY, _e = a(d).getBoundingClientRect().height, pe = a(d).scrollHeight;
      M(b, a(c) === 0 ? "open" : "close", true);
      let q = false;
      const ye = (Le) => {
        if (!q && Math.abs(Le.clientY - J) < 4) return;
        q = true, M(b, null);
        const Z = _e + (Le.clientY - J);
        f(Z >= pe ? null : Z);
      }, re = () => {
        a(b) === "close" ? f(0) : a(b) === "open" && f(null), M(b, null), M(h, false), D.removeEventListener("pointermove", ye), D.removeEventListener("pointerup", re), D.removeEventListener("pointercancel", re);
      };
      D.addEventListener("pointermove", ye), D.addEventListener("pointerup", re), D.addEventListener("pointercancel", re);
    }
    const g = oe(() => a(c) !== null && a(c) < 30);
    let S = X(null);
    vt(() => ($c({
      get: () => {
        var _a2;
        return ((_a2 = a(S)) == null ? void 0 : _a2.scrollTop) ?? 0;
      },
      set: (W) => {
        var _a2;
        return (_a2 = a(S)) == null ? void 0 : _a2.scrollTo({
          top: W,
          behavior: "smooth"
        });
      }
    }), () => $c(null)));
    let k = X(null);
    function w(W) {
      var _a2;
      const D = Xa(W, -1) < 0, J = Xa(W, 1) < 0, _e = ht.entries.findIndex((q) => q.panel === W), pe = (q, ye, re = false, Le) => ({
        label: q,
        action: ye,
        ...Le ? {
          about: Le
        } : {},
        ...re ? {
          disabled: true
        } : {}
      });
      return Ji({
        count: 6,
        first: 0,
        clockwise: true,
        label: xa[W].title
      }, [
        pe("Up", "up", D, "Up past the panel above"),
        pe("Close", "close", false, "Close this panel"),
        pe("Fit", "fit", ((_a2 = ht.entries[_e]) == null ? void 0 : _a2.height) === void 0, "Back to its own height"),
        pe("Down", "down", J, "Down past the panel below"),
        pe("Bottom", "bottom", J, "To the bottom of the stack"),
        pe("Top", "top", D, "To the top of the stack")
      ]);
    }
    vt(() => {
      if (a(k)) return Al();
    });
    function T(W, D) {
      W.button !== 0 && W.button !== 2 || W.target.closest("button") || (W.preventDefault(), W.currentTarget.setPointerCapture(W.pointerId), M(k, {
        id: D,
        pie: w(D),
        at: {
          x: W.clientX,
          y: W.clientY
        },
        pressed: true
      }, true));
    }
    function L(W, D) {
      if (W.key !== "Enter" && W.key !== " " || W.target !== W.currentTarget) return;
      W.preventDefault();
      const J = W.currentTarget.getBoundingClientRect();
      M(k, {
        id: D,
        pie: w(D),
        at: {
          x: J.left + J.width / 2,
          y: J.top + J.height / 2
        },
        pressed: false
      }, true);
    }
    function A(W, D) {
      var _a2;
      const J = (_a2 = a(k)) == null ? void 0 : _a2.id;
      if (M(k, null), !(!J || typeof (D == null ? void 0 : D.action) != "string")) switch (wl(), D.action) {
        case "up":
          Uc(J, -1);
          break;
        case "down":
          Uc(J, 1);
          break;
        case "top":
          Bc(J, "top");
          break;
        case "bottom":
          Bc(J, "bottom");
          break;
        case "fit":
          Ki(J, null);
          break;
        case "close":
          ls(J, false);
          break;
      }
    }
    function $() {
      M(k, null), bl();
    }
    function x(W, D) {
      var _a2;
      const J = W.currentTarget, _e = (_a2 = J.parentElement) == null ? void 0 : _a2.querySelector(".body");
      if (!_e) return;
      W.preventDefault(), J.setPointerCapture(W.pointerId);
      const pe = W.clientY, q = _e.getBoundingClientRect().height, ye = (Le) => Ki(D, q + (Le.clientY - pe)), re = () => {
        J.removeEventListener("pointermove", ye), J.removeEventListener("pointerup", re);
      };
      J.addEventListener("pointermove", ye), J.addEventListener("pointerup", re);
    }
    const R = 60, O = 6;
    let H = X(null), z = X(false);
    function le(W) {
      M(z, true);
      const D = W.currentTarget;
      D.setPointerCapture(W.pointerId);
      const J = W.clientX, _e = ht.width, pe = _e <= di;
      M(H, pe ? "close" : null, true);
      const q = (re) => {
        const Le = _e + (J - re.clientX);
        M(H, pe ? Le > di + O ? null : "close" : Le < di - R ? "close" : null, true), Ds(Le);
      }, ye = () => {
        D.removeEventListener("pointermove", q), D.removeEventListener("pointerup", ye), D.removeEventListener("pointercancel", ye), a(H) === "close" && (Ds(_e), Gs(false)), M(H, null), M(z, false);
      };
      D.addEventListener("pointermove", q), D.addEventListener("pointerup", ye), D.addEventListener("pointercancel", ye);
    }
    function fe(W) {
      const D = W.target;
      W.button !== 0 || D !== W.currentTarget && !D.classList.contains("panels") || (W.preventDefault(), le(W));
    }
    function Te(W) {
      if (ht.shown) return;
      M(z, true);
      const D = W.currentTarget;
      D.setPointerCapture(W.pointerId);
      const J = W.clientX;
      Ds(di), Gs(true), M(H, "open");
      const _e = (q) => {
        Ds(Math.max(di, J - q.clientX));
      }, pe = () => {
        D.removeEventListener("pointermove", _e), D.removeEventListener("pointerup", pe), D.removeEventListener("pointercancel", pe), M(H, null), M(z, false);
      };
      D.addEventListener("pointermove", _e), D.addEventListener("pointerup", pe), D.addEventListener("pointercancel", pe);
    }
    var Q = v1(), ce = pt(Q);
    let xe;
    var Se = C(ce, 2);
    {
      var Ne = (W) => {
        var D = g1();
        let J, _e;
        var pe = I(D);
        {
          var q = (ie) => {
            var V = f1(), $e = C(I(V), 4, true);
            E(V), de(() => ae($e, a(H) === "open" ? "Open" : "Close")), Y(ie, V);
          };
          Ae(pe, (ie) => {
            a(H) && ie(q);
          });
        }
        var ye = C(pe, 2);
        let re;
        var Le = C(ye, 2);
        let Z, ve;
        mt(Le, 21, () => ht.entries, (ie) => ie.panel, (ie, V) => {
          var $e = h1(), Xe = I($e, true);
          E($e), de(() => {
            ge($e, "aria-pressed", a(V).open), ae(Xe, xa[a(V).panel].title);
          }), se("click", $e, () => ty(a(V).panel)), Y(ie, $e);
        }), E(Le), Kt(Le, (ie) => M(d, ie), () => a(d));
        var Oe = C(Le, 2);
        {
          var Be = (ie) => {
            var V = p1();
            let $e;
            var Xe = I(V);
            E(V), de(() => {
              $e = it(V, 1, "strip-release svelte-f6d2vr", null, $e, {
                opening: a(b) === "open"
              }), ae(Xe, `Release to ${a(b) === "open" ? "Open" : "Close"}`);
            }), Y(ie, V);
          };
          Ae(Oe, (ie) => {
            a(b) && ie(Be);
          });
        }
        var Ze = C(Oe, 2);
        let qe;
        var _t = C(Ze, 2);
        let K;
        mt(_t, 23, () => ht.entries, (ie) => ie.panel, (ie, V) => {
          var $e = Rn(), Xe = pt($e);
          {
            var ut = (Qe) => {
              const st = oe(() => xa[a(V).panel]);
              var j = m1();
              let ke;
              var Ie = I(j), He = I(Ie), et = I(He, true);
              E(He);
              var ot = C(He, 2);
              E(Ie);
              var tt = C(Ie, 2);
              let yt, Ut;
              var Ke = I(tt);
              Qh(Ke, () => a(st).body, (It, rn) => {
                rn(It, {});
              }), E(tt);
              var nt = C(tt, 2);
              E(j), de(() => {
                ke = it(j, 1, "panel svelte-f6d2vr", null, ke, {
                  flash: a(r) === a(V).panel
                }), ge(j, "data-stack-panel", a(V).panel), ge(j, "aria-label", a(st).title), ge(Ie, "aria-label", `${a(st).title ?? ""}: panel menu`), ae(et, a(st).title), ge(ot, "aria-label", `Close ${a(st).title ?? ""}`), yt = it(tt, 1, "body svelte-f6d2vr", null, yt, {
                  sized: a(V).height !== void 0
                }), Ut = xt(tt, "", Ut, {
                  height: a(V).height !== void 0 ? `${a(V).height}px` : null
                }), ge(nt, "aria-label", `Resize ${a(st).title ?? ""}`);
              }), se("pointerdown", Ie, (It) => T(It, a(V).panel)), se("keydown", Ie, (It) => L(It, a(V).panel)), se("contextmenu", Ie, (It) => It.preventDefault()), se("click", ot, () => ls(a(V).panel, false)), se("pointerdown", nt, (It) => x(It, a(V).panel)), se("dblclick", nt, () => Ki(a(V).panel, null)), Y(Qe, j);
            };
            Ae(Xe, (Qe) => {
              a(V).open && Qe(ut);
            });
          }
          Y(ie, $e);
        }), E(_t), Kt(_t, (ie) => M(S, ie), () => a(S)), E(D), Kt(D, (ie) => M(t, ie), () => a(t)), de(() => {
          J = it(D, 1, "stack svelte-f6d2vr", null, J, {
            closing: a(H) === "close",
            opening: a(H) === "open"
          }), ge(D, "aria-label", `${ht.name ?? ""} panels`), _e = xt(D, "", _e, {
            width: `${ht.width ?? ""}px`
          }), re = it(ye, 1, "resize svelte-f6d2vr", null, re, {
            active: a(z)
          }), Z = it(Le, 1, "strip svelte-f6d2vr", null, Z, {
            hidden: a(c) === 0,
            releasing: a(b) === "close"
          }), ve = xt(Le, "", ve, {
            height: a(c) !== null ? `${a(c)}px` : null
          }), qe = it(Ze, 1, "strip-edge svelte-f6d2vr", null, qe, {
            active: a(h)
          }), K = it(_t, 1, "panels svelte-f6d2vr", null, K, {
            "strip-low": a(g)
          });
        }), se("pointerdown", D, fe), se("pointerdown", ye, le), se("pointerdown", Ze, v), vn("wheel", _t, function(...ie) {
          ry == null ? void 0 : ry.apply(this, ie);
        }), Y(W, D);
      };
      Ae(Se, (W) => {
        ht.shown && W(Ne);
      });
    }
    var he = C(Se, 2), Ee = I(he, true);
    E(he);
    var Pe = C(he, 2);
    {
      var ue = (W) => {
        {
          let D = oe(() => Pl && a(k).pressed);
          El(W, {
            get pie() {
              return a(k).pie;
            },
            get at() {
              return a(k).at;
            },
            get pressed() {
              return a(k).pressed;
            },
            get lock() {
              return a(D);
            },
            onchoose: A,
            oncancel: $,
            onhighlight: (J, _e) => yl(_e)
          });
        }
      };
      Ae(Pe, (W) => {
        a(k) && W(ue);
      });
    }
    de(() => {
      xe = it(ce, 1, "grip svelte-f6d2vr", null, xe, {
        active: a(z),
        open: ht.shown
      }), ge(he, "aria-expanded", ht.shown), ge(he, "title", ht.shown ? "Hide the panels" : "Show the panels"), ge(he, "aria-label", ht.shown ? "Hide the panels" : "Show the panels"), ae(Ee, ht.shown ? "\xBB" : "\xAB");
    }), se("pointerdown", ce, Te), se("click", he, () => Gs(!ht.shown)), Y(n, Q), At();
  }
  Qt([
    "pointerdown",
    "click",
    "keydown",
    "contextmenu",
    "dblclick"
  ]);
  var w1 = ee('<div class="release svelte-1dqac8y" role="status">Release<br/>to<br/> </div>'), b1 = ee('<div class="tool-group-label svelte-1dqac8y"> </div>'), _1 = ee('<button type="button"><span class="tool-key svelte-1dqac8y"> </span> <span class="tool-name svelte-1dqac8y"> </span> <span class="tool-price svelte-1dqac8y"> </span></button>'), S1 = ee("<!> <!>", 1), k1 = ee('<nav aria-label="City tools" data-shake=""><!> <div role="separator" aria-orientation="vertical" aria-label="Resize the tools" title="Drag to resize; double-click for its own width"></div> <h2><button type="button" class="pie-button svelte-1dqac8y" aria-label="Open the tool pie">\u{1F967}</button> Tools</h2> <div></div> <a class="support svelte-1dqac8y" href="https://www.patreon.com/DonHopkins" target="_blank" rel="noopener noreferrer" title="Don Hopkins on Patreon: Micropolis is free software"><span aria-hidden="true">\u{1F64F}</span> Please Support<br/>Free Software <span class="heart svelte-1dqac8y" aria-hidden="true">\u2665</span></a> <div class="info svelte-1dqac8y"><a href="/about.html" target="_blank" rel="noopener" class="svelte-1dqac8y">About</a> <a href="/license.html" target="_blank" rel="noopener" class="svelte-1dqac8y">License</a></div></nav>'), x1 = ee('<div role="separator" aria-orientation="vertical" aria-label="Pull out the tools" title="Pull out the tools"></div> <button type="button" class="toggle svelte-1dqac8y" data-shake=""> </button> <!>', 1);
  function T1(n, e) {
    Et(e, true);
    function t(O) {
      Ot.setActiveTool(O);
    }
    const r = 4, i = 6;
    let o = X(null), c = X(false), d = X(null), h = X(null), f = X(null), b = X(false), v = X(false);
    vt(() => {
      const O = a(h);
      if (!O) return;
      const H = () => {
        const le = O.offsetWidth - O.clientWidth;
        if (M(b, le <= 0 && O.scrollHeight > O.clientHeight, true), le <= 0) {
          M(f, null);
          return;
        }
        const fe = O.style.width;
        O.style.width = "max-content";
        const Te = O.getBoundingClientRect().width;
        O.style.width = fe, M(f, Math.ceil(Te + le), true);
      }, z = new ResizeObserver(H);
      return z.observe(O), H(), () => z.disconnect();
    });
    function g(O) {
      var _a2;
      M(c, true);
      const H = O.currentTarget;
      H.setPointerCapture(O.pointerId);
      const z = O.clientX, le = jt.width, fe = ((_a2 = a(d)) == null ? void 0 : _a2.getBoundingClientRect().width) ?? Er, Te = fe <= Er + 1;
      M(o, Te ? "close" : null, true);
      const Q = (xe) => {
        const Se = fe + (xe.clientX - z);
        M(o, Te ? Se > Er + i ? null : "close" : Se < Er - r ? "close" : null, true), ui(Se);
      }, ce = () => {
        H.removeEventListener("pointermove", Q), H.removeEventListener("pointerup", ce), H.removeEventListener("pointercancel", ce), a(o) === "close" && (ui(le), Xs()), M(o, null), M(c, false);
      };
      H.addEventListener("pointermove", Q), H.addEventListener("pointerup", ce), H.addEventListener("pointercancel", ce);
    }
    function S(O) {
      const H = O.target;
      O.button !== 0 || H !== O.currentTarget && !H.classList.contains("tools") || (O.preventDefault(), g(O));
    }
    function k(O) {
      if (jt.shown) return;
      M(c, true);
      const H = O.currentTarget;
      H.setPointerCapture(O.pointerId);
      const z = O.clientX;
      ui(Er), Xs(), M(o, "open");
      const le = (Te) => {
        ui(Math.max(Er, Te.clientX - z));
      }, fe = () => {
        H.removeEventListener("pointermove", le), H.removeEventListener("pointerup", fe), H.removeEventListener("pointercancel", fe), M(o, null), M(c, false);
      };
      H.addEventListener("pointermove", le), H.addEventListener("pointerup", fe), H.addEventListener("pointercancel", fe);
    }
    var w = x1(), T = pt(w);
    let L;
    var A = C(T, 2), $ = I(A, true);
    E(A);
    var x = C(A, 2);
    {
      var R = (O) => {
        var H = k1();
        let z, le;
        var fe = I(H);
        {
          var Te = (ue) => {
            var W = w1(), D = C(I(W), 4, true);
            E(W), de(() => ae(D, a(o) === "open" ? "Open" : "Close")), Y(ue, W);
          };
          Ae(fe, (ue) => {
            a(o) && ue(Te);
          });
        }
        var Q = C(fe, 2);
        let ce;
        var xe = C(Q, 2);
        let Se;
        var Ne = I(xe);
        Sr(Ne, (ue, W) => xr == null ? void 0 : xr(ue, W), () => `The tool pie: every tool around the pointer. Press the right button anywhere on the map, flick toward a tool, let go.
\u2022 Shift-drag (or middle-drag) moves the map.
\u2022 Hold Ctrl to draw straight.
\u2022 Wheel zooms.
\u2022 Space pauses, 1 to 9 set the speed.
\u2022 - and = change the tile set.
\u2022 Know the pie? Drag this palette's edge closed for more map. Press ? for every key.`), Cn(), E(xe);
        var he = C(xe, 2);
        let Ee;
        mt(he, 21, () => hl, (ue) => ue.id, (ue, W) => {
          var D = S1(), J = pt(D);
          {
            var _e = (q) => {
              var ye = b1(), re = I(ye, true);
              E(ye), de(() => ae(re, a(W).label)), Y(q, ye);
            };
            Ae(J, (q) => {
              a(W).label && q(_e);
            });
          }
          var pe = C(J, 2);
          mt(pe, 17, () => a(W).tools, (q) => q.id, (q, ye) => {
            var re = _1();
            let Le;
            var Z = I(re), ve = I(Z, true);
            E(Z);
            var Oe = C(Z, 2), Be = I(Oe, true);
            E(Oe);
            var Ze = C(Oe, 2), qe = I(Ze, true);
            E(Ze), E(re), de((_t, K) => {
              Le = it(re, 1, "tool-item svelte-1dqac8y", null, Le, {
                active: Ot.activeToolId === a(ye).id
              }), re.disabled = a(ye).disabled, ge(re, "title", _t), ae(ve, a(ye).shortcut ? `${a(ye).shortcut}:` : ""), ae(Be, a(ye).label), ae(qe, K);
            }, [
              () => a(ye).disabled ? `${a(ye).label}: not yet` : `${a(ye).shortcut}: ${Du(a(ye))}`,
              () => ml(a(ye))
            ]), se("click", re, () => t(a(ye).id)), Y(q, re);
          }), Y(ue, D);
        }), E(he), Kt(he, (ue) => M(h, ue), () => a(h));
        var Pe = C(he, 2);
        Cn(2), E(H), Kt(H, (ue) => M(d, ue), () => a(d)), de(() => {
          z = it(H, 1, "toolbar svelte-1dqac8y", null, z, {
            closing: a(o) === "close",
            opening: a(o) === "open",
            sized: jt.width !== null
          }), le = xt(H, "", le, {
            width: jt.width !== null ? `${jt.width}px` : null,
            "min-width": jt.width === null && a(f) ? `${a(f)}px` : null
          }), ce = it(Q, 1, "resize svelte-1dqac8y", null, ce, {
            active: a(c)
          }), Se = it(xe, 1, "title svelte-1dqac8y", null, Se, {
            under: a(v)
          }), Ee = it(he, 1, "tools svelte-1dqac8y", null, Ee, {
            "overlay-bar": a(b)
          });
        }), se("pointerdown", H, S), se("pointerdown", Q, g), se("dblclick", Q, () => ui(null)), se("pointerdown", Ne, (ue) => {
          ue.preventDefault(), ue.currentTarget.setPointerCapture(ue.pointerId), Dc(ue.clientX, ue.clientY);
        }), se("contextmenu", Ne, (ue) => ue.preventDefault()), se("keydown", Ne, (ue) => {
          if (ue.key !== "Enter" && ue.key !== " ") return;
          ue.preventDefault();
          const W = ue.currentTarget.getBoundingClientRect();
          Dc(W.left + W.width / 2, W.top + W.height / 2);
        }), vn("scroll", he, (ue) => M(v, ue.currentTarget.scrollTop > 0)), se("click", Pe, function(...ue) {
          Nm == null ? void 0 : Nm.apply(this, ue);
        }), Y(O, H);
      };
      Ae(x, (O) => {
        jt.shown && O(R);
      });
    }
    de(() => {
      L = it(T, 1, "grip svelte-1dqac8y", null, L, {
        active: a(c),
        open: jt.shown
      }), ge(A, "aria-expanded", jt.shown), ge(A, "title", jt.shown ? "Hide the tools (the tool pie has them all)" : "Show the tools"), ge(A, "aria-label", jt.shown ? "Hide the tools" : "Show the tools"), ae($, jt.shown ? "\xAB" : "\xBB");
    }), se("pointerdown", T, k), se("click", A, function(...O) {
      Xs == null ? void 0 : Xs.apply(this, O);
    }), Y(n, w), At();
  }
  Qt([
    "pointerdown",
    "click",
    "dblclick",
    "contextmenu",
    "keydown"
  ]);
  var E1 = ee('<span class="coords svelte-zc36ri"> </span>'), A1 = ee('<div data-shake="" aria-live="polite" role="status"><button type="button" class="open svelte-zc36ri" title="Show in the side panel"><span class="message-text svelte-zc36ri"> </span> <!></button></div>');
  function P1(n, e) {
    Et(e, true);
    function t() {
      const S = G.messageIndex;
      S < 0 || (af({
        index: S,
        important: G.messageImportant
      }) && Wn.show(S) ? xi("notice") : xi("messages"));
    }
    const r = "Welcome to Micropolis.", i = oe(() => G.messageIndex >= 0 ? is(G.messageIndex) : r), o = oe(() => G.messageIndex >= 0 && G.messageX >= 0);
    var c = A1();
    let d;
    var h = I(c), f = I(h), b = I(f, true);
    E(f);
    var v = C(f, 2);
    {
      var g = (S) => {
        var k = E1(), w = I(k);
        E(k), de(() => ae(w, `(${G.messageX ?? ""}, ${G.messageY ?? ""})`)), Y(S, k);
      };
      Ae(v, (S) => {
        a(o) && S(g);
      });
    }
    E(h), E(c), de(() => {
      d = it(c, 1, "message-bar svelte-zc36ri", null, d, {
        important: G.messageImportant
      }), h.disabled = G.messageIndex < 0, ae(b, a(i));
    }), se("click", h, t), Y(n, c), At();
  }
  Qt([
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
  ], M1 = [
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
  ], uu = (n) => cu[n - 1] ?? cu[0], Hi = (n) => M1[n - 1] ?? String(n);
  var C1 = ee('<div class="zone-panel svelte-149p5rt" data-shake="" role="dialog"><div class="zone-header svelte-149p5rt"><span class="zone-title svelte-149p5rt"> </span> <span class="zone-tile svelte-149p5rt"> </span> <button type="button" class="zone-close svelte-149p5rt">Close</button></div> <dl class="zone-stats svelte-149p5rt"><div class="stat svelte-149p5rt"><dt class="svelte-149p5rt">Density</dt> <dd class="svelte-149p5rt"> </dd></div> <div class="stat svelte-149p5rt"><dt class="svelte-149p5rt">Land value</dt> <dd class="svelte-149p5rt"> </dd></div> <div class="stat svelte-149p5rt"><dt class="svelte-149p5rt">Crime</dt> <dd class="svelte-149p5rt"> </dd></div> <div class="stat svelte-149p5rt"><dt class="svelte-149p5rt">Pollution</dt> <dd class="svelte-149p5rt"> </dd></div> <div class="stat svelte-149p5rt"><dt class="svelte-149p5rt">Growth</dt> <dd class="svelte-149p5rt"> </dd></div></dl></div>');
  function I1(n, e) {
    Et(e, true);
    const t = oe(() => G.zoneStatus);
    function r() {
      G.clearZoneStatus();
    }
    var i = Rn(), o = pt(i);
    {
      var c = (d) => {
        var h = C1(), f = I(h), b = I(f), v = I(b, true);
        E(b);
        var g = C(b, 2), S = I(g);
        E(g);
        var k = C(g, 2);
        E(f);
        var w = C(f, 2), T = I(w), L = C(I(T), 2), A = I(L, true);
        E(L), E(T);
        var $ = C(T, 2), x = C(I($), 2), R = I(x, true);
        E(x), E($);
        var O = C($, 2), H = C(I(O), 2), z = I(H, true);
        E(H), E(O);
        var le = C(O, 2), fe = C(I(le), 2), Te = I(fe, true);
        E(fe), E(le);
        var Q = C(le, 2), ce = C(I(Q), 2), xe = I(ce, true);
        E(ce), E(Q), E(w), E(h), de((Se, Ne, he, Ee, Pe, ue, W) => {
          ge(h, "aria-label", `Zone query: ${Se ?? ""}`), ae(v, Ne), ae(S, `Tile ${a(t).x ?? ""}, ${a(t).y ?? ""}`), ae(A, he), ae(R, Ee), ae(z, Pe), ae(Te, ue), ae(xe, W);
        }, [
          () => uu(a(t).tileCategory),
          () => uu(a(t).tileCategory),
          () => Hi(a(t).populationDensity),
          () => Hi(a(t).landValue),
          () => Hi(a(t).crimeRate),
          () => Hi(a(t).pollution),
          () => Hi(a(t).growthRate)
        ]), se("click", k, r), Y(d, h);
      };
      Ae(o, (d) => {
        a(t).visible && Ot.activeToolId === "query" && d(c);
      });
    }
    Y(n, i), At();
  }
  Qt([
    "click"
  ]);
  class R1 {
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
      const [h, f] = this.worldToLayer(e, t), b = Math.max(1, d / this.scale), v = b * b, g = Math.max(0, Math.floor(h - b)), S = Math.min(this.width - 1, Math.ceil(h + b)), k = Math.max(0, Math.floor(f - b)), w = Math.min(this.height - 1, Math.ceil(f + b));
      for (let T = k; T <= w; T++) for (let L = g; L <= S; L++) {
        const A = L - h, $ = T - f;
        if (A * A + $ * $ > v) continue;
        const x = 1 - Math.sqrt(A * A + $ * $) / b, R = (T * this.width + L) * 4, O = c * x;
        this.data[R] = Math.min(255, this.data[R] + r * O), this.data[R + 1] = Math.min(255, this.data[R + 1] + i * O), this.data[R + 2] = Math.min(255, this.data[R + 2] + o * O), this.data[R + 3] = Math.min(255, this.data[R + 3] + O * 255);
      }
    }
    depositHex(e, t, r, i, o) {
      const c = L1(r);
      this.deposit(e, t, c[0], c[1], c[2], i, o);
    }
    fillFromTileGrid(e, t, r, i, o = 16, c = 16) {
      const d = O1(e, t * r);
      for (let h = 0; h < this.height; h++) for (let f = 0; f < this.width; f++) {
        const b = (f + 0.5) * this.scale / o, v = (h + 0.5) * this.scale / c, g = Math.min(t - 1, Math.max(0, Math.floor(b))), S = Math.min(r - 1, Math.max(0, Math.floor(v))), k = e[S * t + g] ?? 0, w = d > 0 ? k / d : 0, [T, L, A, $] = i(w), x = (h * this.width + f) * 4;
        this.data[x] = T, this.data[x + 1] = L, this.data[x + 2] = A, this.data[x + 3] = $;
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
  function L1(n) {
    const e = n.replace("#", ""), t = parseInt(e.length === 3 ? e.split("").map((r) => r + r).join("") : e, 16);
    return [
      t >> 16 & 255,
      t >> 8 & 255,
      t & 255
    ];
  }
  function O1(n, e) {
    let t = 0;
    for (let r = 0; r < e; r++) {
      const i = n[r] ?? 0;
      i > t && (t = i);
    }
    return t;
  }
  const Ai = /* @__PURE__ */ new Map();
  function F1(n, e, t, r) {
    let i = Ai.get(n);
    return i || (i = {
      layer: new R1(n, {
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
  function N1(n) {
    var _a2;
    return (_a2 = Ai.get(n)) == null ? void 0 : _a2.layer;
  }
  function D1(n, e, t, r = "source-over") {
    const i = e.getCanvas(), o = t.screenToWorldPixel([
      0,
      0
    ]), c = t.screenToWorldPixel([
      t.screenWidth,
      t.screenHeight
    ]), d = Math.max(0, Math.min(o[0], c[0])), h = Math.max(0, Math.min(o[1], c[1])), f = Math.min(e.worldWidth, Math.max(o[0], c[0])), b = Math.min(e.worldHeight, Math.max(o[1], c[1])), v = Math.floor(d / e.scale), g = Math.floor(h / e.scale), S = Math.max(1, Math.ceil((f - d) / e.scale)), k = Math.max(1, Math.ceil((b - h) / e.scale)), [w, T] = t.worldPixelToScreen([
      d,
      h
    ]), [L, A] = t.worldPixelToScreen([
      f,
      b
    ]), $ = L - w, x = A - T;
    n.save(), n.globalCompositeOperation = r, n.drawImage(i, v, g, S, k, w, T, $, x), n.restore();
  }
  function U1() {
    for (const n of Ai.values()) n.animate && n.layer.step();
  }
  function B1() {
    return [
      ...Ai.keys()
    ];
  }
  function $1(n) {
    var _a2;
    return ((_a2 = Ai.get(n)) == null ? void 0 : _a2.blend) ?? "source-over";
  }
  var W1 = ee('<canvas class="atmospheric-layer-canvas svelte-kh3ffg" aria-hidden="true"></canvas>');
  function z1(n, e) {
    Et(e, true);
    let t = X(null);
    function r() {
      if (!a(t)) return;
      const c = a(t).getContext("2d");
      if (c) {
        c.clearRect(0, 0, a(t).width, a(t).height);
        for (const d of B1()) {
          const h = N1(d);
          h && D1(c, h, e.viewport, $1(d));
        }
      }
    }
    vt(() => {
      e.viewport.panX, e.viewport.panY, e.viewport.zoom, e.viewport.screenWidth, e.viewport.screenHeight, r();
    }), vt(() => {
      a(t) && (a(t).width = e.viewport.screenWidth, a(t).height = e.viewport.screenHeight, r());
    });
    var i = {
      refresh: r
    }, o = W1();
    return Kt(o, (c) => M(t, c), () => a(t)), Y(n, o), At(i);
  }
  function H1(n, e) {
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
  }, V1 = 6, Y1 = 2;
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
      o += (V1 + Y1) * r;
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
  const j1 = [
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
  ], q1 = "skywriting-smoke", Vs = 14, X1 = 0.55, G1 = 8, K1 = 2;
  let fr = X(false), hr = X(960), pr = X(320), mi = X(0), Yl = X("#ff6688"), Cr = X(false), Mn = X(null);
  const fu = /* @__PURE__ */ new Set();
  function df() {
    const n = G.wasmModule, e = 16;
    return {
      w: ((n == null ? void 0 : n.WORLD_W) ?? 120) * e,
      h: ((n == null ? void 0 : n.WORLD_H) ?? 100) * e
    };
  }
  function J1() {
    const { w: n, h: e } = df();
    return F1(q1, n, e, {
      animate: true
    });
  }
  function hu(n, e, t) {
    J1().depositHex(n, e, t, X1, G1);
  }
  function ff() {
    return M(fr, !a(fr)), a(fr) && M(Mn, null), a(fr);
  }
  function pu() {
    return a(fr);
  }
  function Z1(n) {
    if (!a(fr) || n.target instanceof HTMLInputElement || n.target instanceof HTMLTextAreaElement) return false;
    const e = n.key;
    return e === "ArrowLeft" ? (M(hr, a(hr) - Vs), M(mi, Math.PI, true), M(Cr, true), n.preventDefault(), true) : e === "ArrowRight" ? (M(hr, a(hr) + Vs), M(mi, 0), M(Cr, true), n.preventDefault(), true) : e === "ArrowUp" ? (M(pr, a(pr) - Vs), M(mi, -Math.PI / 2), M(Cr, true), n.preventDefault(), true) : e === "ArrowDown" ? (M(pr, a(pr) + Vs), M(mi, Math.PI / 2), M(Cr, true), n.preventDefault(), true) : e === " " ? (M(Cr, true), n.preventDefault(), true) : e.length === 1 && /[a-zA-Z0-9!?.\- ]/.test(e) ? (e_(e), n.preventDefault(), true) : false;
  }
  function Q1(n) {
    return a(fr) ? n.key === " " ? (M(Cr, false), true) : [
      "ArrowLeft",
      "ArrowRight",
      "ArrowUp",
      "ArrowDown"
    ].includes(n.key) ? (M(Cr, false), true) : false : false;
  }
  function e_(n) {
    const t = cf(n, a(hr), a(pr), 12), r = uf(t, 4);
    r.length !== 0 && M(Mn, {
      text: n,
      color: a(Yl),
      path: r,
      index: 0
    }, true);
  }
  function hf(n, e = {}) {
    const { w: t, h: r } = df(), i = e.pixelScale ?? 12, o = cf(n, e.centerWorldX ?? t * 0.15, e.centerWorldY ?? r * 0.2, i), c = uf(o, 4);
    c.length !== 0 && (M(hr, c[0].x, true), M(pr, c[0].y, true), M(Mn, {
      text: n,
      color: e.color ?? a(Yl),
      path: c,
      index: 0
    }, true), pf());
  }
  function t_() {
    if (U1(), a(fr) && a(Cr) && hu(a(hr), a(pr), a(Yl)), a(Mn)) {
      for (let n = 0; n < K1 && a(Mn).index < a(Mn).path.length; n++) {
        const e = a(Mn).path[a(Mn).index];
        a(Mn).index += 1, M(hr, e.x, true), M(pr, e.y, true), M(mi, e.heading, true), hu(e.x, e.y, a(Mn).color);
      }
      a(Mn).index >= a(Mn).path.length && M(Mn, null);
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
  function n_() {
    const n = G.cityPop;
    for (const e of j1) n >= e.pop && !fu.has(e.pop) && (fu.add(e.pop), hf(e.message, {
      color: e.color
    }));
  }
  var r_ = ee("<!> <!>", 1), i_ = ee('<div class="software-sprite-layer svelte-ulsoaj" aria-hidden="true"><!></div>');
  function s_(n, e) {
    Et(e, true);
    let t = Mt(e, "simulator", 3, null), r = Mt(e, "draw", 3, true), i = X(null);
    const o = oe(ss), c = oe(() => e.getViewport() ?? null);
    function d() {
      var _a2, _b2;
      const S = ((_a2 = t()) == null ? void 0 : _a2.micropolis) ?? null;
      S && Zp(H1(S, "classic")), n_(), t_(), (_b2 = a(i)) == null ? void 0 : _b2.refresh();
    }
    function h(S) {
      if (S.key === "`" || S.key === "F9") {
        const k = ff();
        console.info(`Skywriting pilot: ${k ? "ON" : "OFF"} (arrows + space = smoke, type letters to paint)`), S.preventDefault();
        return;
      }
      pu() && Z1(S);
    }
    function f(S) {
      pu() && Q1(S);
    }
    vt(() => {
      G.cityPop, G.mapRevision, d();
    }), vt(() => {
      if (typeof requestAnimationFrame > "u") return;
      let S = 0;
      const k = () => {
        d(), S = requestAnimationFrame(k);
      };
      return S = requestAnimationFrame(k), () => cancelAnimationFrame(S);
    });
    var b = i_();
    vn("keydown", Lr, h), vn("keyup", Lr, f);
    var v = I(b);
    {
      var g = (S) => {
        var k = r_(), w = pt(k);
        Kt(z1(w, {
          get viewport() {
            return a(c);
          }
        }), (A) => M(i, A, true), () => a(i));
        var T = C(w, 2);
        {
          var L = (A) => {
            var $ = Rn(), x = pt($);
            mt(x, 17, () => a(o), (R) => R.id, (R, O) => {
              lf(R, {
                get instance() {
                  return a(O);
                },
                get viewport() {
                  return a(c);
                }
              });
            }), Y(A, $);
          };
          Ae(T, (A) => {
            r() && A(L);
          });
        }
        Y(S, k);
      };
      Ae(v, (S) => {
        a(c) && S(g);
      });
    }
    E(b), Y(n, b), At();
  }
  var o_ = ee("<div></div>"), a_ = ee('<div class="cursor-label svelte-fhhs4o"> </div>'), l_ = ee('<div class="cursor-avatar svelte-fhhs4o" aria-hidden="true"></div>'), c_ = ee("<!> <!> <!>", 1), u_ = ee('<div class="cursor-layer-root" aria-hidden="true"></div>'), d_ = ee('<div class="cursor-layer-dev svelte-fhhs4o" aria-hidden="true"></div>'), f_ = ee("<!> <!>", 1);
  function h_(n, e) {
    Et(e, true);
    let t = Mt(e, "backend", 3, "dom"), r = Mt(e, "presences", 19, () => []), i = Mt(e, "dev", 3, false), o = Mt(e, "domFrameRects", 19, () => ({}));
    const c = oe(() => t() === "webgpu" || t() === "both"), d = oe(() => t() === "dom" || t() === "svg" || t() === "both");
    vt(() => {
      a(c) && e.sink && e.sink.setPresences(r());
    });
    const h = Ct(Rp()), f = oe(() => r().filter((R) => {
      var _a2;
      return R.visible ? (((_a2 = R.representations.dom) == null ? void 0 : _a2.length) ?? 0) > 0 ? true : a(d) && R.anchorSpace === "world-tile" : false;
    }));
    function b(R) {
      var _a2;
      const O = R.playerId, H = [];
      return R.anchorSpace === "world-tile" && H.push(`editing-tool-cursor/${O}/inner/bounds`, `editing-tool-cursor/${O}/outer/bounds`), (R.anchorSpace === "screen" || ((_a2 = R.avatar) == null ? void 0 : _a2.attachTo) === "pointer") && H.push(`pointer-cursors/${O}/hotspot/point`), R.avatar && H.push(`player-avatars/${O}/icon/bounds`), H;
    }
    function v() {
      return [
        ...new Set(r().flatMap((R) => b(R)))
      ];
    }
    function g(R) {
      return R.representations.dom ?? [];
    }
    function S() {
      const R = {};
      for (const O of r()) O.visible && (O.anchorSpace === "world-tile" && O.tile && (R[`editing-tool-cursor/${O.playerId}`] = {
        toolId: O.toolId,
        tileX: O.tile.x,
        tileY: O.tile.y,
        tw: O.tile.w ?? 1,
        th: O.tile.h ?? 1,
        styleId: O.styleId,
        rimPolicy: O.rimPolicy ?? (O.local ? "fat" : "thin")
      }), O.anchorSpace === "world-pixel" && O.worldPx && (R[`world-strokes/${O.playerId}`] = {
        toolId: O.toolId,
        x: O.worldPx.x,
        y: O.worldPx.y,
        stroke: O.stroke
      }), O.screen && (R[`pointer-cursors/${O.playerId}`] = {
        x: O.screen.x,
        y: O.screen.y,
        visible: O.visible
      }), O.avatar && (R[`player-avatars/${O.playerId}`] = {
        spriteId: O.avatar.spriteId,
        attachTo: O.avatar.attachTo
      }));
      return R;
    }
    function k() {
      if (!a(c) || !e.stage) return;
      const R = S();
      Object.keys(R).length > 0 && e.stage.measureWrite({
        op: "write",
        schema_version: 1,
        patches: R
      }), e.stage.render();
      const O = v();
      if (O.length > 0) {
        const H = e.stage.measurePatch(O, h.frame);
        Ip(h, H);
      }
    }
    function w(R) {
      return h.values[R];
    }
    vt(() => {
      r(), e.localPointer, k();
    });
    var T = f_(), L = pt(T);
    {
      var A = (R) => {
        var O = u_();
        mt(O, 21, () => a(f), (H) => H.playerId, (H, z) => {
          var le = c_(), fe = pt(le);
          {
            var Te = (Pe) => {
              const ue = oe(() => o()[a(z).playerId]), W = oe(() => w(`editing-tool-cursor/${a(z).playerId}/outer/bounds`));
              var D = Rn(), J = pt(D);
              {
                var _e = (pe) => {
                  const q = oe(() => a(ue) ?? a(W).bounds);
                  var ye = o_();
                  let re;
                  de(() => {
                    re = it(ye, 1, "cursor-tool-frame svelte-fhhs4o", null, re, {
                      local: a(z).local
                    }), xt(ye, `left:${a(q).x ?? ""}px; top:${a(q).y ?? ""}px; width:${a(q).w ?? ""}px; height:${a(q).h ?? ""}px;`);
                  }), Y(pe, ye);
                };
                Ae(J, (pe) => {
                  var _a2;
                  (a(ue) || ((_a2 = a(W)) == null ? void 0 : _a2.bounds)) && pe(_e);
                });
              }
              Y(Pe, D);
            }, Q = oe(() => g(a(z)).includes("label") || g(a(z)).length === 0 && a(z).anchorSpace === "world-tile");
            Ae(fe, (Pe) => {
              a(Q) && Pe(Te);
            });
          }
          var ce = C(fe, 2);
          {
            var xe = (Pe) => {
              const ue = oe(() => w(`editing-tool-cursor/${a(z).playerId}/outer/bounds`));
              var W = Rn(), D = pt(W);
              {
                var J = (_e) => {
                  var pe = a_(), q = I(pe, true);
                  E(pe), de(() => {
                    xt(pe, `left:${a(ue).bounds.x ?? ""}px; top:${a(ue).bounds.y + a(ue).bounds.h}px;`), ae(q, a(z).toolId);
                  }), Y(_e, pe);
                };
                Ae(D, (_e) => {
                  var _a2;
                  ((_a2 = a(ue)) == null ? void 0 : _a2.bounds) && _e(J);
                });
              }
              Y(Pe, W);
            }, Se = oe(() => g(a(z)).includes("label"));
            Ae(ce, (Pe) => {
              a(Se) && Pe(xe);
            });
          }
          var Ne = C(ce, 2);
          {
            var he = (Pe) => {
              const ue = oe(() => w(`player-avatars/${a(z).playerId}/icon/bounds`));
              var W = Rn(), D = pt(W);
              {
                var J = (_e) => {
                  var pe = l_();
                  de(() => xt(pe, `left:${a(ue).bounds.x ?? ""}px; top:${a(ue).bounds.y ?? ""}px; width:${a(ue).bounds.w ?? ""}px; height:${a(ue).bounds.h ?? ""}px;`)), Y(_e, pe);
                };
                Ae(D, (_e) => {
                  var _a2;
                  ((_a2 = a(ue)) == null ? void 0 : _a2.bounds) && _e(J);
                });
              }
              Y(Pe, W);
            }, Ee = oe(() => g(a(z)).includes("avatar") && a(z).avatar);
            Ae(Ne, (Pe) => {
              a(Ee) && Pe(he);
            });
          }
          Y(H, le);
        }), E(O), Y(R, O);
      };
      Ae(L, (R) => {
        a(d) && R(A);
      });
    }
    var $ = C(L, 2);
    {
      var x = (R) => {
        var O = d_();
        de(() => xt(O, `left:${e.localPointer.x ?? ""}px; top:${e.localPointer.y ?? ""}px;`)), Y(R, O);
      };
      Ae($, (R) => {
        i() && e.localPointer && !e.stage && R(x);
      });
    }
    Y(n, T), At();
  }
  const al = "SNAPSHOT.yml", ll = "programs/micropolis/city.mop", mf = "programs/micropolis/city.yml", mu = new TextEncoder(), gu = new TextDecoder();
  function p_(n, e, t, r = {}, i = "micropolis") {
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
          mu.encode(sl(o))
        ],
        [
          ll,
          Ks(n, e)
        ],
        [
          mf,
          mu.encode(sl(c))
        ]
      ]
    };
  }
  function m_(n, e, t) {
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
    if (!Za(n, e, c)) throw new Error("the engine could not load the snapshot's city");
    const d = r(mf), h = d ? _i(gu.decode(d)) : {};
    return h.name && e.setCityName(h.name), {
      header: o,
      sidecar: h
    };
  }
  function g_(n, e, t, r) {
    const i = {
      take() {
        const o = r.get();
        return p_(n.micropolisengine, n.micropolis, n.ticks, {
          ...o ? {
            view: o
          } : {},
          tool: r.tool(),
          speed: n.speed.id,
          paused: n.paused
        });
      },
      put(o) {
        const { header: c, sidecar: d } = m_(n.micropolisengine, n.micropolis, o);
        return n.ticks = c.cycles, d.view && r.set(d.view), d.speed && n.setSpeed(Pi(d.speed)), n.syncMapViews(), n.render(), d;
      },
      commands: e,
      log: t,
      ticks: () => n.ticks
    };
    return globalThis.micropolisPort = i, i;
  }
  var v_ = ee('<div class="view-container svelte-1cyu9st" role="application" aria-label="Micropolis"><!> <div class="play-main svelte-1cyu9st"><div class="map-stack svelte-1cyu9st"><!> <!> <!> <!> <!> <!> <!></div> <!></div> <!> <!> <!></div>');
  R_ = function(n, e) {
    Et(e, true);
    let t = null, r = X(null), i = null, o = X(false);
    const c = Jy();
    let d = X(null), h = X(false);
    vt(() => {
      const q = () => M(h, !!document.pointerLockElement);
      return document.addEventListener("pointerlockchange", q), () => document.removeEventListener("pointerlockchange", q);
    });
    const f = oe(() => {
      var _a2;
      return Ir.open > 0 && (((_a2 = a(r)) == null ? void 0 : _a2.drawsPointer()) ?? false);
    });
    vt(() => {
      if (a(d)) return Al();
    }), vt(() => {
      var _a2;
      (_a2 = a(r)) == null ? void 0 : _a2.liftPointer(a(f)), document.body.classList.toggle("pointer-lifted", a(f));
    });
    function b(q, ye) {
      M(d, {
        x: q,
        y: ye
      }, true);
    }
    Nc(b);
    function v(q, ye) {
      wl(), typeof (ye == null ? void 0 : ye.action) == "string" && Ot.setActiveTool(ye.action), M(d, null);
    }
    function g() {
      bl(), M(d, null);
    }
    function S(q) {
      const ye = q.target;
      if (!ye || ye.tagName === "CANVAS" || ye.isContentEditable || ye.tagName === "TEXTAREA" || ye.tagName === "SELECT") return true;
      if (ye.tagName === "INPUT") {
        const re = ye.type;
        if (![
          "range",
          "checkbox",
          "radio",
          "button",
          "submit",
          "reset"
        ].includes(re) || re === "range" && /^(Arrow|Page|Home|End)/.test(q.key)) return true;
      }
      return !!((q.key === " " || q.key === "Enter") && ye.closest('input, button, [role="button"], a'));
    }
    function k(q) {
      var _a2;
      q.defaultPrevented || S(q) || ((_a2 = a(r)) == null ? void 0 : _a2.onkeydown(q));
    }
    function w(q) {
      var _a2, _b2;
      ((_a2 = q.target) == null ? void 0 : _a2.tagName) !== "CANVAS" && ((_b2 = a(r)) == null ? void 0 : _b2.onkeyup(q));
    }
    let T = X(null);
    vt(() => {
      const q = G.quake;
      if (!(!q.strength || !a(T))) return Bv(a(T), q.strength, q.at);
    });
    function L(q) {
      var _a2;
      ((_a2 = q.target) == null ? void 0 : _a2.closest('input:not([type=range]):not([type=checkbox]):not([type=radio]), textarea, [contenteditable="true"]')) || q.preventDefault();
    }
    function A() {
      var _a2;
      return ((_a2 = a(r)) == null ? void 0 : _a2.getMapViewport()) ?? null;
    }
    const $ = "local", x = oe(() => {
      Ot.toolRevision, Ot.hoverRevision;
      const q = Ot.hoverTile, ye = Ot.activeToolId;
      if (!q) return [];
      const re = co(q[0], q[1], ye);
      return [
        {
          playerId: $,
          local: true,
          toolId: ye,
          anchorSpace: "world-tile",
          visible: true,
          tile: re,
          rimPolicy: "fat",
          representations: {
            dom: []
          }
        }
      ];
    }), R = oe(() => {
      var _a2, _b2;
      G.mapCameraRevision, Ot.toolRevision, Ot.hoverRevision;
      const q = Ot.hoverTile, ye = Ot.activeToolId, re = (_b2 = (_a2 = a(r)) == null ? void 0 : _a2.getMapViewport) == null ? void 0 : _b2.call(_a2);
      if (!q || !re || re.screenWidth <= 0 || re.screenHeight <= 0) return {};
      const Le = co(q[0], q[1], ye), Z = am(re, Le.x, Le.y, Le.w, Le.h);
      return Z.w <= 0 || Z.h <= 0 ? {} : {
        [$]: Z
      };
    });
    let O = null, H = null;
    Fr(async () => {
      var _a2;
      if (console.log("MicropolisView: onMount: initializing micropolisengine..."), O = Rm(), H = hy(), i = () => {
        var _a3, _b2;
        (_b2 = (_a3 = a(r)) == null ? void 0 : _a3.render) == null ? void 0 : _b2.call(_a3);
      }, t = await gp(G.engineCallback, i), G.attach(t), t.setPaused(true), t.syncMapViews(), await a(r).initialize(t), M(o, ((_a2 = a(r)) == null ? void 0 : _a2.drawsOverlays()) ?? false, true), g_(t, $t, Tv, {
        get: () => {
          var _a3;
          return ((_a3 = a(r)) == null ? void 0 : _a3.getView()) ?? null;
        },
        set: (q) => {
          var _a3;
          return (_a3 = a(r)) == null ? void 0 : _a3.setView(q);
        },
        tool: () => Ot.activeToolId
      }), t.setPaused(false), console.log("MicropolisView: onMount:", "micropolisSimulator:", t), typeof window < "u") {
        const q = window;
        q.micropolisSkywrite = hf, q.micropolisSkyPilot = ff;
      }
    }), cl(() => {
      console.log("MicropolisView: onDestroy"), O == null ? void 0 : O(), H == null ? void 0 : H(), G.registerMapPan(null), G.registerMapCamera(null), Nc(null), G.registerEarthquake(null), G.detach(), vp(i || void 0);
    });
    var z = v_();
    vn("keydown", Lr, k), vn("keyup", Lr, w);
    var le = I(z);
    T1(le, {});
    var fe = C(le, 2), Te = I(fe), Q = I(Te);
    Kt(Wv(Q, {
      onpie: b
    }), (q) => M(r, q, true), () => a(r));
    var ce = C(Q, 2);
    {
      let q = oe(() => !a(o));
      s_(ce, {
        getViewport: A,
        get simulator() {
          return t;
        },
        get draw() {
          return a(q);
        }
      });
    }
    var xe = C(ce, 2);
    {
      var Se = (q) => {
        h_(q, {
          backend: "dom",
          get presences() {
            return a(x);
          },
          get domFrameRects() {
            return a(R);
          }
        });
      };
      Ae(xe, (q) => {
        a(o) || q(Se);
      });
    }
    var Ne = C(xe, 2);
    yy(Ne, {});
    var he = C(Ne, 2);
    I1(he, {});
    var Ee = C(he, 2);
    ky(Ee, {});
    var Pe = C(Ee, 2);
    {
      var ue = (q) => {
        El(q, {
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
          onhighlight: (ye, re) => yl(re)
        });
      };
      Ae(Pe, (q) => {
        a(d) && q(ue);
      });
    }
    E(Te);
    var W = C(Te, 2);
    P1(W, {}), E(fe);
    var D = C(fe, 2);
    y1(D, {});
    var J = C(D, 2);
    Qy(J, {});
    var _e = C(J, 2);
    {
      var pe = (q) => {
        {
          let ye = oe(() => ({
            x: Ir.x,
            y: Ir.y
          }));
          Ky(q, {
            get rows() {
              return jo.rows;
            },
            get hotX() {
              return jo.hotX;
            },
            get hotY() {
              return jo.hotY;
            },
            get at() {
              return a(ye);
            }
          });
        }
      };
      Ae(_e, (q) => {
        a(f) && !a(h) && q(pe);
      });
    }
    E(z), Kt(z, (q) => M(T, q), () => a(T)), vn("dragstart", z, (q) => q.preventDefault()), se("contextmenu", z, L), Y(n, z), At();
  };
  Qt([
    "contextmenu"
  ]);
})();
export {
  R_ as M,
  __tla
};
