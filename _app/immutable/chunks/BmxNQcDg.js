const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./BumLQSMV.js","./DC-H19Yu.js"])))=>i.map(i=>d[i]);
var __defProp = Object.defineProperty;
var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
var __publicField = (obj, key, value) => __defNormalProp(obj, typeof key !== "symbol" ? key + "" : key, value);
import { d as Lh, a as z, f as te, c as On, e as Jn } from "./Mz4NNCXj.js";
import { o as Mr, a as il } from "./Bp6k5A-L.js";
import { h as Zi, aP as Oh, aX as Fh, aY as Nh, aZ as Dh, a_ as du, Q as Sr, q as Uh, Y as ac, a$ as Bh, r as P, b as $h, m as Wh, aw as fu, v as cr, u as zh, a8 as j, ae as Ft, w as a, a9 as O, b0 as Ot, p as Tt, B as _t, t as ce, a as Et, c as I, s as L, x as ie, aL as Cn, b1 as Ar, f as ft, b2 as Bo, y as Hh, ak as Vh } from "./DC-H19Yu.js";
import { d as Qt, a as re, e as yn, s as ae } from "./CPdq5NI2.js";
import { i as Re } from "./BZk5UivL.js";
import { b as dn } from "./C7QEeumo.js";
import { _ as Yh, p as kt, c as qh } from "./DNw7_Vgv.js";
import { t as jh, s as pt, c as Lr } from "./Bxg2B3Os.js";
import { d as Xh, r as Gh, c as Kh, C as lc, a as Jh, t as Ss, p as Zh, D as Qh, b as ep, P as $o } from "./D2cnA4pD.js";
import { s as he, r as Gt, a as Pr, b as Ln } from "./DhGVzK4Z.js";
import { e as ut, i as Ns } from "./BumLQSMV.js";
import { i as hu } from "./DLTWUJI6.js";
let v_;
let __tla = (async () => {
  function Wo(n, e = {}, t, r) {
    for (var i in t) {
      var o = t[i];
      e[i] !== o && (t[i] == null ? n.style.removeProperty(i) : n.style.setProperty(i, o, r));
    }
  }
  function Ct(n, e, t, r) {
    var i = n.__style;
    if (Zi || i !== e) {
      var o = jh(e, r);
      (!Zi || o !== n.getAttribute("style")) && (o == null ? n.removeAttribute("style") : n.style.cssText = o), n.__style = e;
    } else r && (Array.isArray(r) ? (Wo(n, t == null ? void 0 : t[0], r[0]), Wo(n, t == null ? void 0 : t[1], r[1], "important")) : Wo(n, t, r));
    return r;
  }
  function is(n, e, t = false) {
    if (n.multiple) {
      if (e == null) return;
      if (!Fh(e)) return Nh();
      for (var r of n.options) r.selected = e.includes(Vi(r));
      return;
    }
    for (r of n.options) {
      var i = Vi(r);
      if (Dh(i, e)) {
        r.selected = true;
        return;
      }
    }
    (!t || e !== void 0) && (n.selectedIndex = -1);
  }
  function co(n) {
    var e = new MutationObserver(() => {
      is(n, n.__value);
    });
    e.observe(n, {
      childList: true,
      subtree: true,
      attributes: true,
      attributeFilter: [
        "value"
      ]
    }), Oh(() => {
      e.disconnect();
    });
  }
  function tp(n, e, t = e) {
    var r = /* @__PURE__ */ new WeakSet(), i = true;
    du(n, "change", (o) => {
      var c = o ? "[selected]" : ":checked", d;
      if (n.multiple) d = [].map.call(n.querySelectorAll(c), Vi);
      else {
        var h = n.querySelector(c) ?? n.querySelector("option:not([disabled])");
        d = h && Vi(h);
      }
      t(d), n.__value = d, Sr !== null && r.add(Sr);
    }), Uh(() => {
      var o = e();
      if (n === document.activeElement) {
        var c = Sr;
        if (r.has(c)) return;
      }
      if (is(n, o, i), i && o === void 0) {
        var d = n.querySelector(":checked");
        d !== null && (o = Vi(d), t(o));
      }
      n.__value = o, i = false;
    }), co(n);
  }
  function Vi(n) {
    return "__value" in n ? n.__value : n.value;
  }
  let zo = null;
  function np() {
    var _a2, _b2;
    if (zo === null) {
      var n = Wh("select");
      n.innerHTML = Lh("<option><span>t</span></option>"), zo = ((_b2 = (_a2 = n.firstChild) == null ? void 0 : _a2.firstChild) == null ? void 0 : _b2.nodeType) === 1;
    }
    return zo;
  }
  function rp(n, e) {
    var t = Zi;
    np() || (ac(false), n.textContent = "", n.append(Bh("")));
    try {
      e();
    } finally {
      t && (Zi ? P(n) : (ac(true), $h(n)));
    }
  }
  function ip(n, e, t = e) {
    var r = /* @__PURE__ */ new WeakSet();
    du(n, "input", async (i) => {
      var o = i ? n.defaultValue : n.value;
      if (o = Ho(n) ? Vo(o) : o, t(o), Sr !== null && r.add(Sr), await fu(), o !== (o = e())) {
        var c = n.selectionStart, d = n.selectionEnd, h = n.value.length;
        if (n.value = o ?? "", d !== null) {
          var f = n.value.length;
          c === d && d === h && f > h ? (n.selectionStart = f, n.selectionEnd = f) : (n.selectionStart = c, n.selectionEnd = Math.min(d, f));
        }
      }
    }), (Zi && n.defaultValue !== n.value || cr(e) == null && n.value) && (t(Ho(n) ? Vo(n.value) : n.value), Sr !== null && r.add(Sr)), zh(() => {
      var i = e();
      if (n === document.activeElement) {
        var o = Sr;
        if (r.has(o)) return;
      }
      Ho(n) && i === Vo(n.value) || n.type === "date" && !i && !n.value || i !== n.value && (n.value = i ?? "");
    });
  }
  function Ho(n) {
    var e = n.type;
    return e === "number" || e === "range";
  }
  function Vo(n) {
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
  ], uo = "normal";
  function xi(n) {
    return Gn.find((e) => e.id === n) ?? Gn.find((e) => e.id === uo);
  }
  function pu(n) {
    const e = n.engineSpeed === 3 ? 1 : n.engineSpeed === 2 ? 0.3333333333333333 : 0.2;
    return n.ticksPerSecond * n.passes * e / (n.every ?? 1);
  }
  async function sp(n = {}) {
    var _a2, _b2, _c2, _d2, _e2, _f2;
    var e;
    (function() {
      var _a3;
      function s(B) {
        B = B.split("-")[0];
        for (var Q = B.split(".").slice(0, 3); Q.length < 3; ) Q.push("00");
        return Q = Q.map((pe, Ie, Me) => pe.padStart(2, "0")), Q.join("");
      }
      var l = (B) => [
        B / 1e4 | 0,
        (B / 100 | 0) % 100,
        B % 100
      ].join("."), u = 2147483647, p = typeof process < "u" && ((_a3 = process.versions) == null ? void 0 : _a3.node) ? s(process.versions.node) : u;
      if (p < 180300) throw new Error(`This emscripten-generated code requires node v${l(180300)} (detected v${l(p)})`);
      var y = typeof navigator < "u" && navigator.userAgent;
      if (y) {
        var S = y.includes("Safari/") && !y.includes("Chrome/") && y.match(/Version\/(\d+\.?\d*\.?\d*)/) ? s(y.match(/Version\/(\d+\.?\d*\.?\d*)/)[1]) : u;
        if (S < 15e4) throw new Error(`This emscripten-generated code requires Safari v${l(15e4)} (detected v${S})`);
        var A = y.match(/Firefox\/(\d+(?:\.\d+)?)/) ? parseFloat(y.match(/Firefox\/(\d+(?:\.\d+)?)/)[1]) : u;
        if (A < 79) throw new Error(`This emscripten-generated code requires Firefox v79 (detected v${A})`);
        var N = y.match(/Chrome\/(\d+(?:\.\d+)?)/) ? parseFloat(y.match(/Chrome\/(\d+(?:\.\d+)?)/)[1]) : u;
        if (N < 85) throw new Error(`This emscripten-generated code requires Chrome v85 (detected v${N})`);
      }
    })();
    var t = n, r = !!globalThis.window, i = !!globalThis.WorkerGlobalScope, o = ((_b2 = (_a2 = globalThis.process) == null ? void 0 : _a2.versions) == null ? void 0 : _b2.node) && ((_c2 = globalThis.process) == null ? void 0 : _c2.type) != "renderer", c = !r && !o && !i;
    if (o) {
      const { createRequire: s } = await Yh(async () => {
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
        var S = "build/micropolisengine.data", A = "micropolisengine.data", N = t.locateFile ? t.locateFile(A, "") : A, B = y.remote_package_size;
        async function Q(me, Ve) {
          if (u) {
            var it = d("fs").readFileSync(me);
            return new Uint8Array(it).buffer;
          }
          t.dataFileDownloads || (t.dataFileDownloads = {});
          try {
            var St = await fetch(me);
          } catch (Vn) {
            throw new Error(`Network Error: ${me}`, {
              e: Vn
            });
          }
          if (!St.ok) throw new Error(`${St.status}: ${St.url}`);
          const mt = [], Pt = St.headers, Wt = Number(Pt.get("Content-Length") || Ve);
          let on = 0;
          t.setStatus && t.setStatus("Downloading data...");
          const En = St.body.getReader();
          for (; ; ) {
            var { done: Vt, value: ei } = await En.read();
            if (Vt) break;
            mt.push(ei), on += ei.length, t.dataFileDownloads[me] = {
              loaded: on,
              total: Wt
            };
            let Vn = 0, _s = 0;
            for (const oc of Object.values(t.dataFileDownloads)) Vn += oc.loaded, _s += oc.total;
            t.setStatus && t.setStatus(`Downloading data... (${Vn}/${_s})`);
          }
          const Oi = new Uint8Array(mt.map((Vn) => Vn.length).reduce((Vn, _s) => Vn + _s, 0));
          let sc = 0;
          for (const Vn of mt) Oi.set(Vn, sc), sc += Vn.length;
          return Oi.buffer;
        }
        var pe, Ie = t.getPreloadedPackage && t.getPreloadedPackage(N, B);
        Ie || (pe = Q(N, B));
        async function Me(me) {
          function Ve(Pt, Wt) {
            if (!Pt) throw new Error(Wt);
          }
          me.FS_createPath("/", "cities", true, true);
          for (var it of y.files) {
            var St = it.filename;
            me.addRunDependency(`fp ${St}`);
          }
          async function mt(Pt) {
            Ve(Pt, "Loading data file failed."), Ve(Pt.constructor.name === ArrayBuffer.name, "bad input to processPackageData " + Pt.constructor.name);
            var Wt = new Uint8Array(Pt);
            for (var on of y.files) {
              var En = on.filename, Vt = Wt.subarray(on.start, on.end);
              me.FS_createDataFile(En, null, Vt, true, true, true), me.removeRunDependency(`fp ${En}`);
            }
            me.removeRunDependency("datafile_build/micropolisengine.data");
          }
          me.addRunDependency("datafile_build/micropolisengine.data"), me.preloadResults || (me.preloadResults = {}), me.preloadResults[S] = {
            fromCache: false
          }, Ie || (Ie = await pe), mt(Ie);
        }
        t.calledRun ? Me(t) : (t.preRun || (t.preRun = []), t.preRun.push(Me));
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
    var k, _;
    if (o) {
      if (!(((_e2 = (_d2 = globalThis.process) == null ? void 0 : _d2.versions) == null ? void 0 : _e2.node) && ((_f2 = globalThis.process) == null ? void 0 : _f2.type) != "renderer")) throw new Error("not compiled for this environment (did you build to HTML and try to run it not on the web, or set ENVIRONMENT to something - like node - and run it someplace else - like on the web?)");
      var v = d("node:fs");
      b.startsWith("file:") && (w = d("node:path").dirname(d("node:url").fileURLToPath(b)) + "/"), _ = (l) => {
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
        w = new URL(".", b).href;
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
    var R = false;
    function x(s, l) {
      s || ne("Assertion failed" + (l ? ": " + l : ""));
    }
    var C = (s) => s.startsWith("file://");
    function D() {
      var s = No();
      x((s & 3) == 0), s == 0 && (s += 4), X[s >> 2] = 34821223, X[s + 4 >> 2] = 2310721022, X[0] = 1668509029;
    }
    function G() {
      if (!R) {
        var s = No();
        s == 0 && (s += 4);
        var l = X[s >> 2], u = X[s + 4 >> 2];
        (l != 34821223 || u != 2310721022) && ne(`Stack overflow! Stack cookie has been overwritten at ${ze(s)}, expected hex dwords 0x89BACDFE and 0x2135467, but received ${ze(u)} ${ze(l)}`), X[0] != 1668509029 && ne("Runtime error: The application has corrupted its heap memory area (address zero)!");
      }
    }
    (() => {
      var s = new Int16Array(1), l = new Int8Array(s.buffer);
      s[0] = 25459, (l[0] !== 115 || l[1] !== 99) && ne("Runtime error: expected the system to be little-endian! (Run with -sSUPPORT_BIG_ENDIAN to bypass)");
    })();
    function $(s) {
      Object.getOwnPropertyDescriptor(t, s) || Object.defineProperty(t, s, {
        configurable: true,
        set() {
          ne(`Attempt to set \`Module.${s}\` after it has already been processed.  This can happen, for example, when code is injected via '--post-js' rather than '--pre-js'`);
        }
      });
    }
    function J(s) {
      return () => x(false, `call to '${s}' via reference taken before Wasm module initialization`);
    }
    function de(s) {
      Object.getOwnPropertyDescriptor(t, s) && ne(`\`Module.${s}\` was supplied but \`${s}\` not included in INCOMING_MODULE_JS_API`);
    }
    function Te(s) {
      return s === "FS_createPath" || s === "FS_createDataFile" || s === "FS_createPreloadedFile" || s === "FS_preloadFile" || s === "FS_unlink" || s === "addRunDependency" || s === "FS_createLazyFile" || s === "FS_createDevice" || s === "removeRunDependency";
    }
    function H(s) {
      ee(s);
    }
    function ee(s) {
      Object.getOwnPropertyDescriptor(t, s) || Object.defineProperty(t, s, {
        configurable: true,
        get() {
          var l = `'${s}' was not exported. add it to EXPORTED_RUNTIME_METHODS (see the Emscripten FAQ)`;
          Te(s) && (l += ". Alternatively, forcing filesystem support (-sFORCE_FILESYSTEM) can export this for you"), ne(l);
        }
      });
    }
    var se, ge, Ae = false;
    function _e() {
      var s = bs.buffer;
      qe = new Int8Array(s), Le = new Int16Array(s), Ge = new Uint8Array(s), t.HEAPU16 = fe = new Uint16Array(s), We = new Int32Array(s), X = new Uint32Array(s), It = new Float32Array(s), K = new Float64Array(s), Xe = new BigInt64Array(s), He = new BigUint64Array(s);
    }
    x(globalThis.Int32Array && globalThis.Float64Array && Int32Array.prototype.subarray && Int32Array.prototype.set, "JS engine does not provide full typed array support");
    function Ee() {
      if (t.preRun) for (typeof t.preRun == "function" && (t.preRun = [
        t.preRun
      ]); t.preRun.length; ) ye(t.preRun.shift());
      $("preRun"), st(q);
    }
    function xe() {
      x(!Ae), Ae = true, G(), !t.noFSInit && !m.initialized && m.init(), Qr.__wasm_call_ctors(), m.ignorePermissions = false;
    }
    function Se() {
      if (G(), t.postRun) for (typeof t.postRun == "function" && (t.postRun = [
        t.postRun
      ]); t.postRun.length; ) gt(t.postRun.shift());
      $("postRun"), st(at);
    }
    function ne(s) {
      var _a3;
      (_a3 = t.onAbort) == null ? void 0 : _a3.call(t, s), s = `Aborted(${s})`, M(s), R = true;
      var l = new WebAssembly.RuntimeError(s);
      throw ge == null ? void 0 : ge(l), l;
    }
    function W(s, l) {
      return (...u) => {
        x(Ae, `native function \`${s}\` called before runtime initialization`);
        var p = Qr[s];
        return x(p, `exported native function \`${s}\` not found`), x(u.length <= l, `native function \`${s}\` called with ${u.length} args but expects ${l}`), p(...u);
      };
    }
    var oe;
    function we() {
      return t.locateFile ? g("micropolisengine.wasm") : new URL("" + new URL("../assets/micropolisengine.B441rtZA.wasm", import.meta.url).href, import.meta.url).href;
    }
    function V(s) {
      if (s == oe && E) return new Uint8Array(E);
      if (_) return _(s);
      throw "both async and sync fetching of the wasm failed";
    }
    async function be(s) {
      if (!E) try {
        var l = await k(s);
        return new Uint8Array(l);
      } catch {
      }
      return V(s);
    }
    async function De(s, l) {
      try {
        var u = await be(s), p = await WebAssembly.instantiate(u, l);
        return p;
      } catch (y) {
        M(`failed to asynchronously prepare wasm: ${y}`), C(s) && M(`warning: Loading from a file URI (${s}) is not supported in most browsers. See https://emscripten.org/docs/getting_started/FAQ.html#how-do-i-run-a-local-webserver-for-testing-why-does-my-program-stall-in-downloading-or-preparing`), ne(y);
      }
    }
    async function ve(s, l, u) {
      if (!s && !o) try {
        var p = fetch(l, {
          credentials: "same-origin"
        }), y = await WebAssembly.instantiateStreaming(p, u);
        return y;
      } catch (S) {
        M(`wasm streaming compile failed: ${S}`), M("falling back to ArrayBuffer instantiation");
      }
      return De(l, u);
    }
    function Ye() {
      var s = {
        env: rc,
        wasi_snapshot_preview1: rc
      };
      return s;
    }
    async function le() {
      function s(A, N) {
        return Qr = A.exports, Ch(Qr), _e(), Qr;
      }
      var l = t;
      function u(A) {
        return x(t === l, "the Module object should not be replaced during async compilation - perhaps the order of HTML elements is wrong?"), l = null, s(A.instance);
      }
      var p = Ye();
      if (t.instantiateWasm) return new Promise((A, N) => {
        try {
          t.instantiateWasm(p, (B, Q) => {
            A(s(B, Q));
          });
        } catch (B) {
          M(`Module.instantiateWasm callback failed with error: ${B}`), N(B);
        }
      });
      oe ?? (oe = we());
      var y = await ve(E, oe, p), S = u(y);
      return S;
    }
    class ke {
      constructor(l) {
        __publicField(this, "name", "ExitStatus");
        this.message = `Program terminated with exit(${l})`, this.status = l;
      }
    }
    var Le, We, Xe, qe, It, K, fe, X, He, Ge, st = (s) => {
      for (; s.length > 0; ) s.shift()(t);
    }, at = [], gt = (s) => at.push(s), q = [], ye = (s) => q.push(s), Ne = true;
    function ze(s) {
      return x(typeof s == "number", `ptrToString expects a number, got ${typeof s}`), s >>>= 0, "0x" + s.toString(16).padStart(8, "0");
    }
    var tt = (s) => {
      tt.shown || (tt.shown = {}), tt.shown[s] || (tt.shown[s] = 1, o && (s = "warning: " + s), M(s));
    }, ht = globalThis.TextDecoder && new TextDecoder(), lt = (s, l, u, p) => {
      var y = l + u;
      if (p) return y;
      for (; s[l] && !(l >= y); ) ++l;
      return l;
    }, At = (s, l = 0, u, p) => {
      var y = lt(s, l, u, p);
      if (y - l > 16 && s.buffer && ht) return ht.decode(s.subarray(l, y));
      for (var S = ""; l < y; ) {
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
        var B = s[l++] & 63;
        if ((A & 240) == 224 ? A = (A & 15) << 12 | N << 6 | B : ((A & 248) != 240 && tt(`Invalid UTF-8 leading byte ${ze(A)} encountered when deserializing a UTF-8 string in wasm memory to a JS string!`), A = (A & 7) << 18 | N << 12 | B << 6 | s[l++] & 63), A < 65536) S += String.fromCharCode(A);
        else {
          var Q = A - 65536;
          S += String.fromCharCode(55296 | Q >> 10, 56320 | Q & 1023);
        }
      }
      return S;
    }, zt = (s, l, u) => (x(typeof s == "number", `UTF8ToString expects a number (got ${typeof s})`), s ? At(Ge, s, l, u) : ""), Ke = (s, l, u, p) => ne(`Assertion failed: ${zt(s)}, at: ` + [
      l ? zt(l) : "unknown filename",
      u,
      p ? zt(p) : "unknown function"
    ]);
    class ct {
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
        X[this.ptr + 16 >> 2] = l;
      }
      get_adjusted_ptr() {
        return X[this.ptr + 16 >> 2];
      }
    }
    var mn = (s, l, u) => {
      var p = new ct(s);
      p.init(l, u), x(false, "Exception thrown, but exception catching is not enabled. Compile with -sNO_DISABLE_EXCEPTION_CATCHING or -sEXCEPTION_CATCHING_ALLOWED=[..] to catch.");
    }, an = () => {
      x(qt.varargs != null);
      var s = We[+qt.varargs >> 2];
      return qt.varargs += 4, s;
    }, wn = an, Ze = {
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
        var l = Ze.isAbs(s), u = s.slice(-1) === "/";
        return s = Ze.normalizeArray(s.split("/").filter((p) => !!p), !l).join("/"), !s && !l && (s = "."), s && u && (s += "/"), (l ? "/" : "") + s;
      },
      dirname: (s) => {
        var l = Ze.splitPath(s), u = l[0], p = l[1];
        return !u && !p ? "." : (p && (p = p.slice(0, -1)), u + p);
      },
      basename: (s) => s && s.match(/([^\/]+|\/)\/*$/)[1],
      join: (...s) => Ze.normalize(s.join("/")),
      join2: (s, l) => Ze.normalize(s + "/" + l)
    }, bn = () => {
      if (o) {
        var s = d("node:crypto");
        return (l) => s.randomFillSync(l);
      }
      return (l) => (crypto.getRandomValues(l), 0);
    }, en = (s) => (en = bn())(s), fn = {
      resolve: (...s) => {
        for (var l = "", u = false, p = s.length - 1; p >= -1 && !u; p--) {
          var y = p >= 0 ? s[p] : m.cwd();
          if (typeof y != "string") throw new TypeError("Arguments to path.resolve must be strings");
          if (!y) return "";
          l = y + "/" + l, u = Ze.isAbs(y);
        }
        return l = Ze.normalizeArray(l.split("/").filter((S) => !!S), !u).join("/"), (u ? "/" : "") + l || ".";
      },
      relative: (s, l) => {
        s = fn.resolve(s).slice(1), l = fn.resolve(l).slice(1);
        function u(Q) {
          for (var pe = 0; pe < Q.length && Q[pe] === ""; pe++) ;
          for (var Ie = Q.length - 1; Ie >= 0 && Q[Ie] === ""; Ie--) ;
          return pe > Ie ? [] : Q.slice(pe, Ie - pe + 1);
        }
        for (var p = u(s.split("/")), y = u(l.split("/")), S = Math.min(p.length, y.length), A = S, N = 0; N < S; N++) if (p[N] !== y[N]) {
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
      for (var y = u, S = u + p - 1, A = 0; A < s.length; ++A) {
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
          N > 1114111 && tt(`Invalid Unicode code point ${ze(N)} encountered when serializing a JS string to a UTF-8 string in wasm memory! (Valid unicode code points should be in range 0-0x10FFFF).`), l[u++] = 240 | N >> 18, l[u++] = 128 | N >> 12 & 63, l[u++] = 128 | N >> 6 & 63, l[u++] = 128 | N & 63, A++;
        }
      }
      return l[u] = 0, u - y;
    }, Tn = (s, l, u) => {
      var p = gn(s) + 1, y = new Array(p), S = Fn(s, y, 0, y.length);
      return y.length = S, y;
    }, Cr = () => {
      var _a3;
      if (!xn.length) {
        var s = null;
        if (o) {
          var l = 256, u = Buffer.alloc(l), p = 0, y = process.stdin.fd;
          try {
            p = v.readSync(y, u, 0, l);
          } catch (S) {
            if (S.toString().includes("EOF")) p = 0;
            else throw S;
          }
          p > 0 && (s = u.slice(0, p).toString("utf-8"));
        } else ((_a3 = globalThis.window) == null ? void 0 : _a3.prompt) && (s = window.prompt("Input: "), s !== null && (s += `
`));
        if (!s) return null;
        xn = Tn(s);
      }
      return xn.shift();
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
        }, m.registerDevice(s, hn.stream_ops);
      },
      stream_ops: {
        open(s) {
          var l = hn.ttys[s.node.rdev];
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
        write(s, l, u, p, y) {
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
      ne("internal error: mmapAlloc called but `emscripten_builtin_memalign` native symbol not exported");
    }, Pe = {
      ops_table: null,
      mount(s) {
        return Pe.createNode(null, "/", 16895, 0);
      },
      createNode(s, l, u, p) {
        if (m.isBlkdev(u) || m.isFIFO(u)) throw new m.ErrnoError(63);
        Pe.ops_table || (Pe.ops_table = {
          dir: {
            node: {
              getattr: Pe.node_ops.getattr,
              setattr: Pe.node_ops.setattr,
              lookup: Pe.node_ops.lookup,
              mknod: Pe.node_ops.mknod,
              rename: Pe.node_ops.rename,
              unlink: Pe.node_ops.unlink,
              rmdir: Pe.node_ops.rmdir,
              readdir: Pe.node_ops.readdir,
              symlink: Pe.node_ops.symlink
            },
            stream: {
              llseek: Pe.stream_ops.llseek
            }
          },
          file: {
            node: {
              getattr: Pe.node_ops.getattr,
              setattr: Pe.node_ops.setattr
            },
            stream: {
              llseek: Pe.stream_ops.llseek,
              read: Pe.stream_ops.read,
              write: Pe.stream_ops.write,
              mmap: Pe.stream_ops.mmap,
              msync: Pe.stream_ops.msync
            }
          },
          link: {
            node: {
              getattr: Pe.node_ops.getattr,
              setattr: Pe.node_ops.setattr,
              readlink: Pe.node_ops.readlink
            },
            stream: {}
          },
          chrdev: {
            node: {
              getattr: Pe.node_ops.getattr,
              setattr: Pe.node_ops.setattr
            },
            stream: m.chrdev_stream_ops
          }
        });
        var y = m.createNode(s, l, u, p);
        return m.isDir(y.mode) ? (y.node_ops = Pe.ops_table.dir.node, y.stream_ops = Pe.ops_table.dir.stream, y.contents = {}) : m.isFile(y.mode) ? (y.node_ops = Pe.ops_table.file.node, y.stream_ops = Pe.ops_table.file.stream, y.usedBytes = 0, y.contents = Pe.emptyFileContents ?? (Pe.emptyFileContents = new Uint8Array(0))) : m.isLink(y.mode) ? (y.node_ops = Pe.ops_table.link.node, y.stream_ops = Pe.ops_table.link.stream) : m.isChrdev(y.mode) && (y.node_ops = Pe.ops_table.chrdev.node, y.stream_ops = Pe.ops_table.chrdev.stream), y.atime = y.mtime = y.ctime = Date.now(), s && (s.contents[l] = y, s.atime = s.mtime = s.ctime = y.atime), y;
      },
      getFileDataAsTypedArray(s) {
        return x(m.isFile(s.mode), "getFileDataAsTypedArray called on non-file"), s.contents.subarray(0, s.usedBytes);
      },
      expandFileStorage(s, l) {
        var u = s.contents.length;
        if (!(u >= l)) {
          var p = 1024 * 1024;
          l = Math.max(l, u * (u < p ? 2 : 1.125) >>> 0), u && (l = Math.max(l, 256));
          var y = Pe.getFileDataAsTypedArray(s);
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
          l.size !== void 0 && Pe.resizeFileStorage(s, l.size);
        },
        lookup(s, l) {
          throw new m.ErrnoError(44);
        },
        mknod(s, l, u, p) {
          return Pe.createNode(s, l, u, p);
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
          var p = Pe.createNode(s, l, 41471, 0);
          return p.link = u, p;
        },
        readlink(s) {
          if (!m.isLink(s.mode)) throw new m.ErrnoError(28);
          return s.link;
        }
      },
      stream_ops: {
        read(s, l, u, p, y) {
          var S = s.node.contents;
          if (y >= s.node.usedBytes) return 0;
          var A = Math.min(s.node.usedBytes - y, p);
          return x(A >= 0), l.set(S.subarray(y, y + A), u), A;
        },
        write(s, l, u, p, y, S) {
          if (x(l.subarray, "FS.write expects a TypedArray"), l.buffer === qe.buffer && (S = false), !p) return 0;
          var A = s.node;
          return A.mtime = A.ctime = Date.now(), S ? (x(y === 0, "canOwn must imply no weird position inside the file"), A.contents = l.subarray(u, u + p), A.usedBytes = p) : A.usedBytes === 0 && y === 0 ? (A.contents = l.slice(u, u + p), A.usedBytes = p) : (Pe.expandFileStorage(A, y + p), A.contents.set(l.subarray(u, u + p), y), A.usedBytes = Math.max(A.usedBytes, y + p)), p;
        },
        llseek(s, l, u) {
          var p = l;
          if (u === 1 ? p += s.position : u === 2 && m.isFile(s.node.mode) && (p += s.node.usedBytes), p < 0) throw new m.ErrnoError(28);
          return p;
        },
        mmap(s, l, u, p, y) {
          if (!m.isFile(s.node.mode)) throw new m.ErrnoError(43);
          var S, A, N = s.node.contents;
          if (!(y & 2) && N.buffer === qe.buffer) A = false, S = N.byteOffset;
          else {
            if (A = true, S = vt(), !S) throw new m.ErrnoError(48);
            N && ((u > 0 || u + l < N.length) && (N.subarray ? N = N.subarray(u, u + l) : N = Array.prototype.slice.call(N, u, u + l)), qe.set(N, S));
          }
          return {
            ptr: S,
            allocated: A
          };
        },
        msync(s, l, u, p, y) {
          return Pe.stream_ops.write(s, l, 0, p, u, false), 0;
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
    }, Ci = (s) => zt(tc(s)), U = {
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
    }, Z = async (s) => {
      var l = await k(s);
      return x(l, `Loading data file "${s}" failed (no arrayBuffer).`), new Uint8Array(l);
    }, Ce = (...s) => m.createDataFile(...s), Qe = (s) => {
      for (var l = s; ; ) {
        if (!yt[s]) return s;
        s = l + Math.random();
      }
    }, je = 0, Fe = null, yt = {}, dt = null, rn = (s) => {
      var _a3;
      if (je--, (_a3 = t.monitorRunDependencies) == null ? void 0 : _a3.call(t, je), x(s, "removeRunDependency requires an ID"), x(yt[s]), delete yt[s], je == 0 && (dt !== null && (clearInterval(dt), dt = null), Fe)) {
        var l = Fe;
        Fe = null, l();
      }
    }, sn = (s) => {
      var _a3, _b3;
      je++, (_a3 = t.monitorRunDependencies) == null ? void 0 : _a3.call(t, je), x(s, "addRunDependency requires an ID"), x(!yt[s]), yt[s] = 1, dt === null && globalThis.setInterval && (dt = setInterval(() => {
        if (R) {
          clearInterval(dt), dt = null;
          return;
        }
        var l = false;
        for (var u in yt) l || (l = true, M("still waiting on run dependencies:")), M(`dependency: ${u}`);
        l && M("(end of list)");
      }, 1e4), (_b3 = dt.unref) == null ? void 0 : _b3.call(dt));
    }, Rn = [], Nn = async (s, l) => {
      typeof Browser < "u" && Browser.init();
      for (var u of Rn) if (u.canHandle(l)) return x(u.handle.constructor.name === "AsyncFunction", "Filesystem plugin handlers must be async functions (See #24914)"), u.handle(s, l);
      return s;
    }, jt = async (s, l, u, p, y, S, A, N) => {
      var B = l ? fn.resolve(Ze.join2(s, l)) : s, Q = Qe(`cp ${B}`);
      sn(Q);
      try {
        var pe = u;
        typeof u == "string" && (pe = await Z(u)), pe = await Nn(pe, B), N == null ? void 0 : N(), S || Ce(s, l, pe, p, y, A);
      } finally {
        rn(Q);
      }
    }, ln = (s, l, u, p, y, S, A, N, B, Q) => {
      jt(s, l, u, p, y, N, B, Q).then(S).catch(A);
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
          super(Ae ? Ci(s) : "");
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
        l.follow_mount ?? (l.follow_mount = true), Ze.isAbs(s) || (s = m.cwd() + "/" + s);
        e: for (var u = 0; u < 40; u++) {
          for (var p = s.split("/").filter((Q) => !!Q), y = m.root, S = "/", A = 0; A < p.length; A++) {
            var N = A === p.length - 1;
            if (N && l.parent) break;
            if (p[A] !== ".") {
              if (p[A] === "..") {
                if (S = Ze.dirname(S), m.isRoot(y)) {
                  s = S + "/" + p.slice(A + 1).join("/"), u--;
                  continue e;
                } else y = y.parent;
                continue;
              }
              S = Ze.join2(S, p[A]);
              try {
                y = m.lookupNode(y, p[A]);
              } catch (Q) {
                if ((Q == null ? void 0 : Q.errno) === 44 && N && l.noent_okay) return {
                  path: S
                };
                throw Q;
              }
              if (m.isMountpoint(y) && (!N || l.follow_mount) && (y = y.mounted.root), m.isLink(y.mode) && (!N || l.follow)) {
                if (!y.node_ops.readlink) throw new m.ErrnoError(52);
                var B = y.node_ops.readlink(y);
                Ze.isAbs(B) || (B = Ze.dirname(S) + "/" + B), s = B + "/" + p.slice(A + 1).join("/");
                continue e;
              }
            }
          }
          return {
            path: S,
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
          var S = y.name;
          if (y.parent.id === s.id && S === l) return y;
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
        } catch (S) {
          return S.errno;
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
        function S(N) {
          if (N) return S.errored ? void 0 : (S.errored = true, y(N));
          ++p >= u.length && y(null);
        }
        for (var A of u) A.type.syncfs ? A.type.syncfs(A, s, S) : S(null);
      },
      mount(s, l, u) {
        if (typeof s == "string") throw s;
        var p = u === "/", y = !u, S;
        if (p && m.root) throw new m.ErrnoError(10);
        if (!p && !y) {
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
        }, B = s.mount(N);
        return B.mount = N, N.root = B, p ? m.root = B : S && (S.mounted = N, S.mount && S.mount.mounts.push(N)), B;
      },
      unmount(s) {
        var l = m.lookupPath(s, {
          follow_mount: false
        });
        if (!m.isMountpoint(l.node)) throw new m.ErrnoError(28);
        var u = l.node, p = u.mounted, y = m.getMounts(p);
        for (var [S, A] of Object.entries(m.nameTable)) for (; A; ) {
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
        }), y = p.node, S = Ze.basename(s);
        if (!S) throw new m.ErrnoError(28);
        if (S === "." || S === "..") throw new m.ErrnoError(20);
        var A = m.mayCreate(y, S);
        if (A) throw new m.ErrnoError(A);
        if (!y.node_ops.mknod) throw new m.ErrnoError(63);
        return y.node_ops.mknod(y, S, l, u);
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
          (p || Ze.isAbs(s)) && (p += "/"), p += y;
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
        var y = Ze.basename(l), S = m.mayCreate(p, y);
        if (S) throw new m.ErrnoError(S);
        if (!p.node_ops.symlink) throw new m.ErrnoError(63);
        return p.node_ops.symlink(p, y, s);
      },
      rename(s, l) {
        var u = Ze.dirname(s), p = Ze.dirname(l), y = Ze.basename(s), S = Ze.basename(l), A, N, B;
        if (A = m.lookupPath(s, {
          parent: true
        }), N = A.node, A = m.lookupPath(l, {
          parent: true
        }), B = A.node, !N || !B) throw new m.ErrnoError(44);
        if (N.mount !== B.mount) throw new m.ErrnoError(75);
        var Q = m.lookupNode(N, y), pe = fn.relative(s, p);
        if (pe.charAt(0) !== ".") throw new m.ErrnoError(28);
        if (pe = fn.relative(l, u), pe.charAt(0) !== ".") throw new m.ErrnoError(55);
        var Ie;
        try {
          Ie = m.lookupNode(B, S);
        } catch {
        }
        if (Q !== Ie) {
          var Me = m.isDir(Q.mode), me = m.mayDelete(N, y, Me);
          if (me) throw new m.ErrnoError(me);
          if (me = Ie ? m.mayDelete(B, S, Me) : m.mayCreate(B, S), me) throw new m.ErrnoError(me);
          if (!N.node_ops.rename) throw new m.ErrnoError(63);
          if (m.isMountpoint(Q) || Ie && m.isMountpoint(Ie)) throw new m.ErrnoError(10);
          if (B !== N && (me = m.nodePermissions(N, "w"), me)) throw new m.ErrnoError(me);
          m.hashRemoveNode(Q);
          try {
            N.node_ops.rename(Q, B, S), Q.parent = B;
          } catch (Ve) {
            throw Ve;
          } finally {
            m.hashAddNode(Q);
          }
        }
      },
      rmdir(s) {
        var l = m.lookupPath(s, {
          parent: true
        }), u = l.node, p = Ze.basename(s), y = m.lookupNode(u, p), S = m.mayDelete(u, p, true);
        if (S) throw new m.ErrnoError(S);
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
        var p = Ze.basename(s), y = m.lookupNode(u, p), S = m.mayDelete(u, p, false);
        if (S) throw new m.ErrnoError(S);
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
          var S = m.lookupPath(s, {
            follow: !p
          });
          y = S.node;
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
        }), y = p.node, S = m.checkOpExists(y.node_ops.setattr, 63);
        S(y, {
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
        var S = typeof y < "u";
        if (!S) y = s.position;
        else if (!s.seekable) throw new m.ErrnoError(70);
        var A = s.stream_ops.read(s, l, u, p, y);
        return S || (s.position += A), A;
      },
      write(s, l, u, p, y, S) {
        if (x(u >= 0), x(l.subarray, "FS.write expects a TypedArray"), p < 0 || y < 0) throw new m.ErrnoError(28);
        if (m.isClosed(s)) throw new m.ErrnoError(8);
        if (!(s.flags & 2097155)) throw new m.ErrnoError(8);
        if (m.isDir(s.node.mode)) throw new m.ErrnoError(31);
        if (!s.stream_ops.write) throw new m.ErrnoError(28);
        s.seekable && s.flags & 1024 && m.llseek(s, 0, 2);
        var A = typeof y < "u";
        if (!A) y = s.position;
        else if (!s.seekable) throw new m.ErrnoError(70);
        var N = s.stream_ops.write(s, l, u, p, y, S);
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
        l.flags = l.flags || 0, l.encoding = l.encoding || "binary", l.encoding !== "utf8" && l.encoding !== "binary" && ne(`Invalid encoding type "${l.encoding}"`);
        var u = m.open(s, l.flags), p = m.stat(s), y = p.size, S = new Uint8Array(y);
        return m.read(u, S, 0, y, 0), l.encoding === "utf8" && (S = At(S)), m.close(u), S;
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
          write: (p, y, S, A, N) => A,
          llseek: () => 0
        }), m.mkdev("/dev/null", m.makedev(1, 3)), hn.register(m.makedev(5, 0), hn.default_tty_ops), hn.register(m.makedev(6, 0), hn.default_tty1_ops), m.mkdev("/dev/tty", m.makedev(5, 0)), m.mkdev("/dev/tty1", m.makedev(6, 0));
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
              llseek: Pe.stream_ops.llseek
            }, l.node_ops = {
              lookup(u, p) {
                var y = +p, S = m.getStreamChecked(y), A = {
                  parent: null,
                  mount: {
                    mountpoint: "fake"
                  },
                  node_ops: {
                    readlink: () => S.path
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
        var p = m.open("/dev/stdin", 0), y = m.open("/dev/stdout", 1), S = m.open("/dev/stderr", 1);
        x(p.fd === 0, `invalid handle for stdin (${p.fd})`), x(y.fd === 1, `invalid handle for stdout (${y.fd})`), x(S.fd === 2, `invalid handle for stderr (${S.fd})`);
      },
      staticInit() {
        m.nameTable = new Array(4096), m.mount(Pe, {}, "/"), m.createDefaultDirectories(), m.createDefaultDevices(), m.createSpecialDirectories(), m.filesystems = {
          MEMFS: Pe
        };
      },
      init(s, l, u) {
        x(!m.initialized, "FS.init was previously called. If you want to initialize later with custom parameters, remove any earlier calls (note that one is automatically added to the generated code)"), m.initialized = true, s ?? (s = t.stdin), l ?? (l = t.stdout), u ?? (u = t.stderr), m.createStandardStreams(s, l, u);
      },
      quit() {
        m.initialized = false, Fo(0);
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
          p.parentExists = true, p.parentPath = u.path, p.parentObject = u.node, p.name = Ze.basename(s), u = m.lookupPath(s, {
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
          var S = y.pop();
          if (S) {
            var A = Ze.join2(s, S);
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
        var S = Ze.join2(typeof s == "string" ? s : m.getPath(s), l), A = tn(p, y);
        return m.create(S, A);
      },
      createDataFile(s, l, u, p, y, S) {
        var A = l;
        s && (s = typeof s == "string" ? s : m.getPath(s), A = l ? Ze.join2(s, l) : s);
        var N = tn(p, y), B = m.create(A, N);
        if (u) {
          u = nn(u), m.chmod(B, N | 146);
          var Q = m.open(B, 577);
          m.write(Q, u, 0, u.length, 0, S), m.close(Q), m.chmod(B, N);
        }
      },
      createDevice(s, l, u, p) {
        var _a3;
        var y = Ze.join2(typeof s == "string" ? s : m.getPath(s), l), S = tn(!!u, !!p);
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
          read(N, B, Q, pe, Ie) {
            for (var Me = 0, me = 0; me < pe; me++) {
              var Ve;
              try {
                Ve = u();
              } catch {
                throw new m.ErrnoError(29);
              }
              if (Ve === void 0 && Me === 0) throw new m.ErrnoError(6);
              if (Ve == null) break;
              Me++, B[Q + me] = Ve;
            }
            return Me && (N.node.atime = Date.now()), Me;
          },
          write(N, B, Q, pe, Ie) {
            for (var Me = 0; Me < pe; Me++) try {
              p(B[Q + Me]);
            } catch {
              throw new m.ErrnoError(29);
            }
            return pe && (N.node.mtime = N.node.ctime = Date.now()), Me;
          }
        }), m.mkdev(y, S, A);
      },
      forceLoadFile(s) {
        if (s.isDevice || s.isFolder || s.link || s.contents) return true;
        if (globalThis.XMLHttpRequest) ne("Lazy loading should have been performed (contents set) in createLazyFile, but it was not. Lazy loading only works in web workers. Use --embed-file or --preload-file in emcc on the main thread.");
        else try {
          s.contents = _(s.url);
        } catch {
          throw new m.ErrnoError(29);
        }
      },
      createLazyFile(s, l, u, p, y) {
        class S {
          constructor() {
            __publicField(this, "lengthKnown", false);
            __publicField(this, "chunks", []);
          }
          get(Me) {
            if (!(Me > this.length - 1 || Me < 0)) {
              var me = Me % this.chunkSize, Ve = Me / this.chunkSize | 0;
              return this.getter(Ve)[me];
            }
          }
          setDataGetter(Me) {
            this.getter = Me;
          }
          cacheLength() {
            var Me = new XMLHttpRequest();
            Me.open("HEAD", u, false), Me.send(null), Me.status >= 200 && Me.status < 300 || Me.status === 304 || ne("Couldn't load " + u + ". Status: " + Me.status);
            var me = Number(Me.getResponseHeader("Content-length")), Ve, it = (Ve = Me.getResponseHeader("Accept-Ranges")) && Ve === "bytes", St = (Ve = Me.getResponseHeader("Content-Encoding")) && Ve === "gzip", mt = 1024 * 1024;
            it || (mt = me);
            var Pt = (on, En) => {
              on > En && ne("invalid range (" + on + ", " + En + ") or no bytes requested!"), En > me - 1 && ne("only " + me + " bytes available! programmer error!");
              var Vt = new XMLHttpRequest();
              return Vt.open("GET", u, false), me !== mt && Vt.setRequestHeader("Range", "bytes=" + on + "-" + En), Vt.responseType = "arraybuffer", Vt.overrideMimeType && Vt.overrideMimeType("text/plain; charset=x-user-defined"), Vt.send(null), Vt.status >= 200 && Vt.status < 300 || Vt.status === 304 || ne("Couldn't load " + u + ". Status: " + Vt.status), Vt.response !== void 0 ? new Uint8Array(Vt.response || []) : Tn(Vt.responseText || "");
            }, Wt = this;
            Wt.setDataGetter((on) => {
              var En = on * mt, Vt = (on + 1) * mt - 1;
              return Vt = Math.min(Vt, me - 1), typeof Wt.chunks[on] > "u" && (Wt.chunks[on] = Pt(En, Vt)), typeof Wt.chunks[on] > "u" && ne("doXHR failed!"), Wt.chunks[on];
            }), (St || !me) && (mt = me = 1, me = this.getter(0).length, mt = me, T("LazyFiles on gzip forces download of the whole file when length is accessed")), this._length = me, this._chunkSize = mt, this.lengthKnown = true;
          }
          get length() {
            return this.lengthKnown || this.cacheLength(), this._length;
          }
          get chunkSize() {
            return this.lengthKnown || this.cacheLength(), this._chunkSize;
          }
        }
        if (globalThis.XMLHttpRequest) {
          i || ne("Cannot do synchronous binary XHRs outside webworkers in modern browsers. Use --embed-file or --preload-file in emcc");
          var A = new S(), N = {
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
        var Q = {};
        for (const [Ie, Me] of Object.entries(B.stream_ops)) Q[Ie] = (...me) => (m.forceLoadFile(B), Me(...me));
        function pe(Ie, Me, me, Ve, it) {
          var St = Ie.node.contents;
          if (it >= St.length) return 0;
          var mt = Math.min(St.length - it, Ve);
          if (x(mt >= 0), St.slice) for (var Pt = 0; Pt < mt; Pt++) Me[me + Pt] = St[it + Pt];
          else for (var Pt = 0; Pt < mt; Pt++) Me[me + Pt] = St.get(it + Pt);
          return mt;
        }
        return Q.read = (Ie, Me, me, Ve, it) => (m.forceLoadFile(B), pe(Ie, Me, me, Ve, it)), Q.mmap = (Ie, Me, me, Ve, it) => {
          m.forceLoadFile(B);
          var St = vt();
          if (!St) throw new m.ErrnoError(48);
          return pe(Ie, qe, St, Me, me), {
            ptr: St,
            allocated: true
          };
        }, B.stream_ops = Q, B;
      }
    }, qt = {
      calculateAt(s, l, u) {
        if (Ze.isAbs(l)) return l;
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
        X[s >> 2] = l.dev, X[s + 4 >> 2] = l.mode, X[s + 8 >> 2] = l.nlink, X[s + 12 >> 2] = l.uid, X[s + 16 >> 2] = l.gid, X[s + 20 >> 2] = l.rdev, Xe[s + 24 >> 3] = BigInt(l.size), We[s + 32 >> 2] = 4096, We[s + 36 >> 2] = l.blocks;
        var u = l.atime.getTime(), p = l.mtime.getTime(), y = l.ctime.getTime();
        return Xe[s + 40 >> 3] = BigInt(Math.floor(u / 1e3)), X[s + 48 >> 2] = u % 1e3 * 1e3 * 1e3, Xe[s + 56 >> 3] = BigInt(Math.floor(p / 1e3)), X[s + 64 >> 2] = p % 1e3 * 1e3 * 1e3, Xe[s + 72 >> 3] = BigInt(Math.floor(y / 1e3)), X[s + 80 >> 2] = y % 1e3 * 1e3 * 1e3, Xe[s + 88 >> 3] = BigInt(l.ino), 0;
      },
      writeStatFs(s, l) {
        X[s + 4 >> 2] = l.bsize, X[s + 60 >> 2] = l.bsize, Xe[s + 8 >> 3] = BigInt(l.blocks), Xe[s + 16 >> 3] = BigInt(l.bfree), Xe[s + 24 >> 3] = BigInt(l.bavail), Xe[s + 32 >> 3] = BigInt(l.files), Xe[s + 40 >> 3] = BigInt(l.ffree), X[s + 48 >> 2] = l.fsid, X[s + 64 >> 2] = l.flags, X[s + 56 >> 2] = l.namelen;
      },
      doMsync(s, l, u, p, y) {
        if (!m.isFile(l.node.mode)) throw new m.ErrnoError(43);
        if (p & 2) return 0;
        var S = Ge.slice(s, s + u);
        m.msync(l, S, y, u, p);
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
            var S;
            return S = m.dupStream(p, y), S.fd;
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
            var y = wn(), A = 0;
            return Le[y + A >> 1] = 2, 0;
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
    function jr(s, l, u) {
      qt.varargs = u;
      try {
        var p = qt.getStreamFromFD(s);
        switch (l) {
          case 21509:
            return p.tty ? 0 : -59;
          case 21505: {
            if (!p.tty) return -59;
            if (p.tty.ops.ioctl_tcgets) {
              var y = p.tty.ops.ioctl_tcgets(p), S = wn();
              We[S >> 2] = y.c_iflag || 0, We[S + 4 >> 2] = y.c_oflag || 0, We[S + 8 >> 2] = y.c_cflag || 0, We[S + 12 >> 2] = y.c_lflag || 0;
              for (var A = 0; A < 32; A++) qe[S + A + 17] = y.c_cc[A] || 0;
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
              for (var S = wn(), N = We[S >> 2], B = We[S + 4 >> 2], Q = We[S + 8 >> 2], pe = We[S + 12 >> 2], Ie = [], A = 0; A < 32; A++) Ie.push(qe[S + A + 17]);
              return p.tty.ops.ioctl_tcsets(p.tty, l, {
                c_iflag: N,
                c_oflag: B,
                c_cflag: Q,
                c_lflag: pe,
                c_cc: Ie
              });
            }
            return 0;
          }
          case 21519: {
            if (!p.tty) return -59;
            var S = wn();
            return We[S >> 2] = 0, 0;
          }
          case 21520:
            return p.tty ? -28 : -59;
          case 21537:
          case 21531: {
            var S = wn();
            return m.ioctl(p, l, S);
          }
          case 21523: {
            if (!p.tty) return -59;
            if (p.tty.ops.ioctl_tiocgwinsz) {
              var Me = p.tty.ops.ioctl_tiocgwinsz(p.tty), S = wn();
              Le[S >> 1] = Me[0], Le[S + 2 >> 1] = Me[1];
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
    function _n(s, l, u, p) {
      qt.varargs = p;
      try {
        l = qt.getStr(l), l = qt.calculateAt(s, l);
        var y = p ? an() : 0;
        return m.open(l, u, y).fd;
      } catch (S) {
        if (typeof m > "u" || S.name !== "ErrnoError") throw S;
        return -S.errno;
      }
    }
    var Xr = () => ne("native code called abort()"), F = (s) => {
      for (var l = ""; ; ) {
        var u = Ge[s++];
        if (!u) return l;
        l += String.fromCharCode(u);
      }
    }, ue = {}, Ue = {}, nt = {}, wt = class extends Error {
      constructor(l) {
        super(l), this.name = "BindingError";
      }
    }, Oe = (s) => {
      throw new wt(s);
    };
    function cn(s, l, u = {}) {
      var p = l.name;
      if (s || Oe(`type "${p}" must have a positive integer typeid pointer`), Ue.hasOwnProperty(s)) {
        if (u.ignoreDuplicateRegistrations) return;
        Oe(`Cannot register type '${p}' twice`);
      }
      if (Ue[s] = l, delete nt[s], ue.hasOwnProperty(s)) {
        var y = ue[s];
        delete ue[s], y.forEach((S) => S());
      }
    }
    function rt(s, l, u = {}) {
      return cn(s, l, u);
    }
    var Yt = (s, l, u) => {
      switch (l) {
        case 1:
          return u ? (p) => qe[p] : (p) => Ge[p];
        case 2:
          return u ? (p) => Le[p >> 1] : (p) => fe[p >> 1];
        case 4:
          return u ? (p) => We[p >> 2] : (p) => X[p >> 2];
        case 8:
          return u ? (p) => Xe[p >> 3] : (p) => He[p >> 3];
        default:
          throw new TypeError(`invalid integer width (${l}): ${s}`);
      }
    }, bt = (s) => {
      if (s === null) return "null";
      var l = typeof s;
      return l === "object" || l === "array" || l === "function" ? s.toString() : "" + s;
    }, $e = (s, l, u, p) => {
      if (l < u || l > p) throw new TypeError(`Passing a number "${bt(l)}" from JS side to C/C++ side to an argument of type "${s}", which is outside the valid range [${u}, ${p}]!`);
    }, Be = (s, l, u, p, y) => {
      l = F(l);
      const S = p === 0n;
      let A = (N) => N;
      if (S) {
        const N = u * 8;
        A = (B) => BigInt.asUintN(N, B), y = A(y);
      }
      rt(s, {
        name: l,
        fromWireType: A,
        toWireType: (N, B) => {
          if (typeof B == "number") B = BigInt(B);
          else if (typeof B != "bigint") throw new TypeError(`Cannot convert "${bt(B)}" to ${l}`);
          return $e(l, B, p, y), B;
        },
        readValueFromPointer: Yt(l, u, !S),
        destructorFunction: null
      });
    }, et = (s, l, u, p) => {
      l = F(l), rt(s, {
        name: l,
        fromWireType: function(y) {
          return !!y;
        },
        toWireType: function(y, S) {
          return S ? u : p;
        },
        readValueFromPointer: function(y) {
          return this.fromWireType(Ge[y]);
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
      Oe(l(s) + " instance already deleted");
    }, fr = false, Dn = (s) => {
    }, Qn = (s) => {
      s.smartPtr ? s.smartPtrType.rawDestructor(s.smartPtr) : s.ptrType.registeredClass.rawDestructor(s.ptr);
    }, Gr = (s) => {
      s.count.value -= 1;
      var l = s.count.value === 0;
      l && Qn(s);
    }, hr = (s, l, u) => {
      if (l === u) return s;
      if (u.baseClass === void 0) return null;
      var p = hr(s, l, u.baseClass);
      return p === null ? null : u.downcast(p);
    }, Ii = {}, ps = {}, Eo = (s, l) => {
      for (l === void 0 && Oe("ptr should not be undefined"); s.baseClass; ) l = s.upcast(l), s = s.baseClass;
      return l;
    }, Ao = (s, l) => (l = Eo(s, l), ps[l]), Rr = class extends Error {
      constructor(l) {
        super(l), this.name = "InternalError";
      }
    }, Kr = (s) => {
      throw new Rr(s);
    }, Jr = (s, l) => {
      (!l.ptrType || !l.ptr) && Kr("makeClassHandle requires ptr and ptrType");
      var u = !!l.smartPtrType, p = !!l.smartPtr;
      return u !== p && Kr("Both smartPtrType and smartPtr must be specified"), l.count = {
        value: 1
      }, Ri(Object.create(s, {
        $$: {
          value: l,
          writable: true
        }
      }));
    };
    function $l(s) {
      var l = this.getPointee(s);
      if (!l) return this.destructor(s), null;
      var u = Ao(this.registeredClass, l);
      if (u !== void 0) {
        if (u.$$.count.value === 0) return u.$$.ptr = l, u.$$.smartPtr = s, u.clone();
        var p = u.clone();
        return this.destructor(s), p;
      }
      function y() {
        return this.isSmartPointer ? Jr(this.registeredClass.instancePrototype, {
          ptrType: this.pointeeType,
          ptr: l,
          smartPtrType: this,
          smartPtr: s
        }) : Jr(this.registeredClass.instancePrototype, {
          ptrType: this,
          ptr: s
        });
      }
      var S = this.registeredClass.getActualType(l), A = Ii[S];
      if (!A) return y.call(this);
      var N;
      this.isConst ? N = A.constPointerType : N = A.pointerType;
      var B = hr(l, this.registeredClass, N.registeredClass);
      return B === null ? y.call(this) : this.isSmartPointer ? Jr(N.registeredClass.instancePrototype, {
        ptrType: N,
        ptr: B,
        smartPtrType: this,
        smartPtr: s
      }) : Jr(N.registeredClass.instancePrototype, {
        ptrType: N,
        ptr: B
      });
    }
    var Ri = (s) => globalThis.FinalizationRegistry ? (fr = new FinalizationRegistry((l) => {
      console.warn(l.leakWarning), Gr(l.$$);
    }), Ri = (l) => {
      var u = l.$$, p = !!u.smartPtr;
      if (p) {
        var y = {
          $$: u
        }, S = u.ptrType.registeredClass, A = new Error(`Embind found a leaked C++ instance ${S.name} <${ze(u.ptr)}>.
We'll free it automatically in this case, but this functionality is not reliable across various environments.
Make sure to invoke .delete() manually once you're done with the instance instead.
Originally allocated`);
        "captureStackTrace" in Error && Error.captureStackTrace(A, $l), y.leakWarning = A.stack.replace(/^Error: /, ""), fr.register(l, y, l);
      }
      return l;
    }, Dn = (l) => fr.unregister(l), Ri(s)) : (Ri = (l) => l, s), cf = () => {
      let s = ms.prototype;
      Object.assign(s, {
        isAliasOf(u) {
          if (!(this instanceof ms) || !(u instanceof ms)) return false;
          var p = this.$$.ptrType.registeredClass, y = this.$$.ptr;
          u.$$ = u.$$;
          for (var S = u.$$.ptrType.registeredClass, A = u.$$.ptr; p.baseClass; ) y = p.upcast(y), p = p.baseClass;
          for (; S.baseClass; ) A = S.upcast(A), S = S.baseClass;
          return p === S && y === A;
        },
        clone() {
          if (this.$$.ptr || $t(this), this.$$.preservePointerOnDelete) return this.$$.count.value += 1, this;
          var u = Ri(Object.create(Object.getPrototypeOf(this), {
            $$: {
              value: Bt(this.$$)
            }
          }));
          return u.$$.count.value += 1, u.$$.deleteScheduled = false, u;
        },
        delete() {
          this.$$.ptr || $t(this), this.$$.deleteScheduled && !this.$$.preservePointerOnDelete && Oe("Object already scheduled for deletion"), Dn(this), Gr(this.$$), this.$$.preservePointerOnDelete || (this.$$.smartPtr = void 0, this.$$.ptr = void 0);
        },
        isDeleted() {
          return !this.$$.ptr;
        },
        deleteLater() {
          return this.$$.ptr || $t(this), this.$$.deleteScheduled && !this.$$.preservePointerOnDelete && Oe("Object already scheduled for deletion"), this.$$.deleteScheduled = true, this;
        }
      });
      const l = Symbol.dispose;
      l && (s[l] = s.delete);
    };
    function ms() {
    }
    var gs = (s, l) => Object.defineProperty(l, "name", {
      value: s
    }), Wl = (s, l, u) => {
      if (s[l].overloadTable === void 0) {
        var p = s[l];
        s[l] = function(...y) {
          return s[l].overloadTable.hasOwnProperty(y.length) || Oe(`Function '${u}' called with an invalid number of arguments (${y.length}) - expects one of (${s[l].overloadTable})!`), s[l].overloadTable[y.length].apply(this, y);
        }, s[l].overloadTable = [], s[l].overloadTable[p.argCount] = p;
      }
    }, Li = (s, l, u) => {
      t.hasOwnProperty(s) ? ((u === void 0 || t[s].overloadTable !== void 0 && t[s].overloadTable[u] !== void 0) && Oe(`Cannot register public name '${s}' twice`), Wl(t, s, s), t[s].overloadTable.hasOwnProperty(u) && Oe(`Cannot register multiple overloads of a function with the same number of arguments (${u})!`), t[s].overloadTable[u] = l) : (t[s] = l, t[s].argCount = u);
    }, uf = 48, df = 57, ff = (s) => {
      x(typeof s == "string"), s = s.replace(/[^a-zA-Z0-9_]/g, "$");
      var l = s.charCodeAt(0);
      return l >= uf && l <= df ? `_${s}` : s;
    };
    function hf(s, l, u, p, y, S, A, N) {
      this.name = s, this.constructor = l, this.instancePrototype = u, this.rawDestructor = p, this.baseClass = y, this.getActualType = S, this.upcast = A, this.downcast = N, this.pureVirtualFunctions = [];
    }
    var vs = (s, l, u) => {
      for (; l !== u; ) l.upcast || Oe(`Expected null or instance of ${u.name}, got an instance of ${l.name}`), s = l.upcast(s), l = l.baseClass;
      return s;
    };
    function pf(s, l) {
      if (l === null) return this.isReference && Oe(`null is not a valid ${this.name}`), 0;
      l.$$ || Oe(`Cannot pass "${bt(l)}" as a ${this.name}`), l.$$.ptr || Oe(`Cannot pass deleted object as a pointer of type ${this.name}`);
      var u = l.$$.ptrType.registeredClass, p = vs(l.$$.ptr, u, this.registeredClass);
      return p;
    }
    function mf(s, l) {
      var u;
      if (l === null) return this.isReference && Oe(`null is not a valid ${this.name}`), this.isSmartPointer ? (u = this.rawConstructor(), s !== null && s.push(this.rawDestructor, u), u) : 0;
      (!l || !l.$$) && Oe(`Cannot pass "${bt(l)}" as a ${this.name}`), l.$$.ptr || Oe(`Cannot pass deleted object as a pointer of type ${this.name}`), !this.isConst && l.$$.ptrType.isConst && Oe(`Cannot convert argument of type ${l.$$.smartPtrType ? l.$$.smartPtrType.name : l.$$.ptrType.name} to parameter type ${this.name}`);
      var p = l.$$.ptrType.registeredClass;
      if (u = vs(l.$$.ptr, p, this.registeredClass), this.isSmartPointer) switch (l.$$.smartPtr === void 0 && Oe("Passing raw pointer to smart pointer is illegal"), this.sharingPolicy) {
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
            u = this.rawShare(u, Un.toHandle(() => y.delete())), s !== null && s.push(this.rawDestructor, u);
          }
          break;
        default:
          Oe("Unsupported sharing policy");
      }
      return u;
    }
    function gf(s, l) {
      if (l === null) return this.isReference && Oe(`null is not a valid ${this.name}`), 0;
      l.$$ || Oe(`Cannot pass "${bt(l)}" as a ${this.name}`), l.$$.ptr || Oe(`Cannot pass deleted object as a pointer of type ${this.name}`), l.$$.ptrType.isConst && Oe(`Cannot convert argument of type ${l.$$.ptrType.name} to parameter type ${this.name}`);
      var u = l.$$.ptrType.registeredClass, p = vs(l.$$.ptr, u, this.registeredClass);
      return p;
    }
    function ys(s) {
      return this.fromWireType(X[s >> 2]);
    }
    var vf = () => {
      Object.assign(ws.prototype, {
        getPointee(s) {
          return this.rawGetPointee && (s = this.rawGetPointee(s)), s;
        },
        destructor(s) {
          var _a3;
          (_a3 = this.rawDestructor) == null ? void 0 : _a3.call(this, s);
        },
        readValueFromPointer: ys,
        fromWireType: $l
      });
    };
    function ws(s, l, u, p, y, S, A, N, B, Q, pe) {
      this.name = s, this.registeredClass = l, this.isReference = u, this.isConst = p, this.isSmartPointer = y, this.pointeeType = S, this.sharingPolicy = A, this.rawGetPointee = N, this.rawConstructor = B, this.rawShare = Q, this.rawDestructor = pe, !y && l.baseClass === void 0 ? p ? (this.toWireType = pf, this.destructorFunction = null) : (this.toWireType = gf, this.destructorFunction = null) : this.toWireType = mf;
    }
    var zl = (s, l, u) => {
      t.hasOwnProperty(s) || Kr("Replacing nonexistent public symbol"), t[s].overloadTable !== void 0 && u !== void 0 ? t[s].overloadTable[u] = l : (t[s] = l, t[s].argCount = u);
    }, Hl = [], yf = (s) => {
      var l = Hl[s];
      return l || (Hl[s] = l = Do.get(s)), x(Do.get(s) == l, "JavaScript-side Wasm function table mirror is out of date!"), l;
    }, nr = (s, l, u = false) => {
      x(!u, "Async bindings are only supported with JSPI."), s = F(s);
      function p() {
        var S = yf(l);
        return S;
      }
      var y = p();
      return typeof y != "function" && Oe(`unknown function pointer with signature ${s}: ${l}`), y;
    };
    class wf extends Error {
    }
    var Vl = (s) => {
      var l = ec(s), u = F(l);
      return pr(l), u;
    }, Zr = (s, l) => {
      var u = [], p = {};
      function y(S) {
        if (!p[S] && !Ue[S]) {
          if (nt[S]) {
            nt[S].forEach(y);
            return;
          }
          u.push(S), p[S] = true;
        }
      }
      throw l.forEach(y), new wf(`${s}: ` + u.map(Vl).join([
        ", "
      ]));
    }, rr = (s, l, u) => {
      s.forEach((N) => nt[N] = l);
      function p(N) {
        var B = u(N);
        B.length !== s.length && Kr("Mismatched type converter count");
        for (var Q = 0; Q < s.length; ++Q) rt(s[Q], B[Q]);
      }
      var y = new Array(l.length), S = [], A = 0;
      for (let [N, B] of l.entries()) Ue.hasOwnProperty(B) ? y[N] = Ue[B] : (S.push(B), ue.hasOwnProperty(B) || (ue[B] = []), ue[B].push(() => {
        y[N] = Ue[B], ++A, A === S.length && p(y);
      }));
      S.length === 0 && p(y);
    }, bf = (s, l, u, p, y, S, A, N, B, Q, pe, Ie, Me) => {
      pe = F(pe), S = nr(y, S), N && (N = nr(A, N)), Q && (Q = nr(B, Q)), Me = nr(Ie, Me);
      var me = ff(pe);
      Li(me, function() {
        Zr(`Cannot construct ${pe} due to unbound types`, [
          p
        ]);
      }), rr([
        s,
        l,
        u
      ], p ? [
        p
      ] : [], (Ve) => {
        var _a3;
        Ve = Ve[0];
        var it, St;
        p ? (it = Ve.registeredClass, St = it.instancePrototype) : St = ms.prototype;
        var mt = gs(pe, function(...ei) {
          if (Object.getPrototypeOf(this) !== Pt) throw new wt(`Use 'new' to construct ${pe}`);
          if (Wt.constructor_body === void 0) throw new wt(`${pe} has no accessible constructor`);
          var Oi = Wt.constructor_body[ei.length];
          if (Oi === void 0) throw new wt(`Tried to invoke ctor of ${pe} with invalid number of parameters (${ei.length}) - expected (${Object.keys(Wt.constructor_body).toString()}) parameters instead!`);
          return Oi.apply(this, ei);
        }), Pt = Object.create(St, {
          constructor: {
            value: mt
          }
        });
        mt.prototype = Pt;
        var Wt = new hf(pe, mt, Pt, Me, it, S, N, Q);
        Wt.baseClass && ((_a3 = Wt.baseClass).__derivedClasses ?? (_a3.__derivedClasses = []), Wt.baseClass.__derivedClasses.push(Wt));
        var on = new ws(pe, Wt, true, false, false), En = new ws(pe + "*", Wt, false, false, false), Vt = new ws(pe + " const*", Wt, false, true, false);
        return Ii[s] = {
          pointerType: En,
          constPointerType: Vt
        }, zl(me, mt), [
          on,
          En,
          Vt
        ];
      });
    }, Po = (s, l) => {
      for (var u = [], p = 0; p < s; p++) u.push(X[l + p * 4 >> 2]);
      return u;
    }, Mo = (s) => {
      for (; s.length; ) {
        var l = s.pop(), u = s.pop();
        u(l);
      }
    };
    function Yl(s) {
      for (var l = 1; l < s.length; ++l) if (s[l] !== null && s[l].destructorFunction === void 0) return true;
      return false;
    }
    function _f(s, l, u, p, y) {
      if (s < l || s > u) {
        var S = l == u ? l : `${l} to ${u}`;
        y(`function ${p} called with ${s} arguments, expected ${S}`);
      }
    }
    function Sf(s, l, u, p) {
      var y = Yl(s), S = s.length - 2, A = [], N = [
        "fn"
      ];
      l && N.push("thisWired");
      for (var B = 0; B < S; ++B) A.push(`arg${B}`), N.push(`arg${B}Wired`);
      A = A.join(","), N = N.join(",");
      var Q = `return function (${A}) {
`;
      Q += `checkArgCount(arguments.length, minArgs, maxArgs, humanName, throwBindingError);
`, y && (Q += `var destructors = [];
`);
      var pe = y ? "destructors" : "null", Ie = [
        "humanName",
        "throwBindingError",
        "invoker",
        "fn",
        "runDestructors",
        "fromRetWire",
        "toClassParamWire"
      ];
      l && (Q += `var thisWired = toClassParamWire(${pe}, this);
`);
      for (var B = 0; B < S; ++B) {
        var Me = `toArg${B}Wire`;
        Q += `var arg${B}Wired = ${Me}(${pe}, arg${B});
`, Ie.push(Me);
      }
      if (Q += (u || p ? "var rv = " : "") + `invoker(${N});
`, y) Q += `runDestructors(destructors);
`;
      else for (var B = l ? 1 : 2; B < s.length; ++B) {
        var me = B === 1 ? "thisWired" : "arg" + (B - 2) + "Wired";
        s[B].destructorFunction !== null && (Q += `${me}_dtor(${me});
`, Ie.push(`${me}_dtor`));
      }
      return u && (Q += `var ret = fromRetWire(rv);
return ret;
`), Q += `}
`, Ie.push("checkArgCount", "minArgs", "maxArgs"), Q = `if (arguments.length !== ${Ie.length}){ throw new Error(humanName + "Expected ${Ie.length} closure arguments " + arguments.length + " given."); }
${Q}`, new Function(Ie, Q);
    }
    function kf(s) {
      for (var l = s.length - 2, u = s.length - 1; u >= 2 && s[u].optional; --u) l--;
      return l;
    }
    function Co(s, l, u, p, y, S) {
      var A = l.length;
      A < 2 && Oe("argTypes array size mismatch! Must at least get return value and 'this' types!"), x(!S, "Async bindings are only supported with JSPI.");
      for (var N = l[1] !== null && u !== null, B = Yl(l), Q = !l[0].isVoid, pe = A - 2, Ie = kf(l), Me = l[0], me = l[1], Ve = [
        s,
        Oe,
        p,
        y,
        Mo,
        Me.fromWireType.bind(Me),
        me == null ? void 0 : me.toWireType.bind(me)
      ], it = 2; it < A; ++it) {
        var St = l[it];
        Ve.push(St.toWireType.bind(St));
      }
      if (!B) for (var it = N ? 1 : 2; it < l.length; ++it) l[it].destructorFunction !== null && Ve.push(l[it].destructorFunction);
      Ve.push(_f, Ie, pe);
      var Pt = Sf(l, N, Q, S)(...Ve);
      return gs(s, Pt);
    }
    var xf = (s, l, u, p, y, S) => {
      x(l > 0);
      var A = Po(l, u);
      y = nr(p, y), rr([], [
        s
      ], (N) => {
        N = N[0];
        var B = `constructor ${N.name}`;
        if (N.registeredClass.constructor_body === void 0 && (N.registeredClass.constructor_body = []), N.registeredClass.constructor_body[l - 1] !== void 0) throw new wt(`Cannot register multiple constructors with identical number of parameters (${l - 1}) for class '${N.name}'! Overload resolution is currently only performed using the parameter count, not actual type info!`);
        return N.registeredClass.constructor_body[l - 1] = () => {
          Zr(`Cannot construct ${N.name} due to unbound types`, A);
        }, rr([], A, (Q) => (Q.splice(1, 0, null), N.registeredClass.constructor_body[l - 1] = Co(B, Q, null, y, S), [])), [];
      });
    }, ql = (s) => {
      s = s.trim();
      const l = s.indexOf("(");
      return l === -1 ? s : (x(s.endsWith(")"), "Parentheses for argument names should match."), s.slice(0, l));
    }, Tf = (s, l, u, p, y, S, A, N, B, Q) => {
      var pe = Po(u, p);
      l = F(l), l = ql(l), S = nr(y, S, B), rr([], [
        s
      ], (Ie) => {
        Ie = Ie[0];
        var Me = `${Ie.name}.${l}`;
        l.startsWith("@@") && (l = Symbol[l.substring(2)]), N && Ie.registeredClass.pureVirtualFunctions.push(l);
        function me() {
          Zr(`Cannot call ${Me} due to unbound types`, pe);
        }
        var Ve = Ie.registeredClass.instancePrototype, it = Ve[l];
        return it === void 0 || it.overloadTable === void 0 && it.className !== Ie.name && it.argCount === u - 2 ? (me.argCount = u - 2, me.className = Ie.name, Ve[l] = me) : (Wl(Ve, l, Me), Ve[l].overloadTable[u - 2] = me), rr([], pe, (St) => {
          var mt = Co(Me, St, Ie, S, A, B);
          return Ve[l].overloadTable === void 0 ? (mt.argCount = u - 2, Ve[l] = mt) : Ve[l].overloadTable[u - 2] = mt, [];
        }), [];
      });
    }, jl = (s, l, u) => (s instanceof Object || Oe(`${u} with invalid "this": ${s}`), s instanceof l.registeredClass.constructor || Oe(`${u} incompatible with "this" of type ${s.constructor.name}`), s.$$.ptr || Oe(`cannot call emscripten binding method ${u} on deleted object`), vs(s.$$.ptr, s.$$.ptrType.registeredClass, l.registeredClass)), Ef = (s, l, u, p, y, S, A, N, B, Q) => {
      l = F(l), y = nr(p, y), rr([], [
        s
      ], (pe) => {
        pe = pe[0];
        var Ie = `${pe.name}.${l}`, Me = {
          get() {
            Zr(`Cannot access ${Ie} due to unbound types`, [
              u,
              A
            ]);
          },
          enumerable: true,
          configurable: true
        };
        return B ? Me.set = () => Zr(`Cannot access ${Ie} due to unbound types`, [
          u,
          A
        ]) : Me.set = (me) => Oe(Ie + " is a read-only property"), Object.defineProperty(pe.registeredClass.instancePrototype, l, Me), rr([], B ? [
          u,
          A
        ] : [
          u
        ], (me) => {
          var Ve = me[0], it = {
            get() {
              var mt = jl(this, pe, Ie + " getter");
              return Ve.fromWireType(y(S, mt));
            },
            enumerable: true
          };
          if (B) {
            B = nr(N, B);
            var St = me[1];
            it.set = function(mt) {
              var Pt = jl(this, pe, Ie + " setter"), Wt = [];
              B(Q, Pt, St.toWireType(Wt, mt)), Mo(Wt);
            };
          }
          return Object.defineProperty(pe.registeredClass.instancePrototype, l, it), [];
        }), [];
      });
    }, Af = (s, l, u) => {
      s = F(s), rr([], [
        l
      ], (p) => (p = p[0], t[s] = p.fromWireType(u), []));
    }, Xl = [], Hn = [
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
    ], Io = (s) => {
      s > 9 && --Hn[s + 1] === 0 && (x(Hn[s] !== void 0, "Decref for unallocated handle."), Hn[s], Hn[s] = void 0, Xl.push(s));
    }, Un = {
      toValue: (s) => (s || Oe(`Cannot use deleted val. handle = ${s}`), x(s === 2 || Hn[s] !== void 0 && s % 2 === 0, `invalid handle: ${s}`), Hn[s]),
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
            const l = Xl.pop() || Hn.length;
            return Hn[l] = s, Hn[l + 1] = 1, l;
          }
        }
      }
    }, Pf = {
      name: "emscripten::val",
      fromWireType: (s) => {
        var l = Un.toValue(s);
        return Io(s), l;
      },
      toWireType: (s, l) => Un.toHandle(l),
      readValueFromPointer: ys,
      destructorFunction: null
    }, Mf = (s) => rt(s, Pf), Ro = (s, l, u) => {
      switch (l) {
        case 1:
          return u ? function(p) {
            return this.fromWireType(qe[p]);
          } : function(p) {
            return this.fromWireType(Ge[p]);
          };
        case 2:
          return u ? function(p) {
            return this.fromWireType(Le[p >> 1]);
          } : function(p) {
            return this.fromWireType(fe[p >> 1]);
          };
        case 4:
          return u ? function(p) {
            return this.fromWireType(We[p >> 2]);
          } : function(p) {
            return this.fromWireType(X[p >> 2]);
          };
        default:
          throw new TypeError(`invalid integer width (${l}): ${s}`);
      }
    };
    function Cf(s) {
      return s === 0 ? "object" : s === 1 ? "number" : "string";
    }
    var If = (s, l, u, p, y) => {
      l = F(l);
      const S = Cf(y);
      switch (S) {
        case "object": {
          let Q = function() {
          };
          Q.values = {}, rt(s, {
            name: l,
            constructor: Q,
            valueType: S,
            fromWireType: function(pe) {
              return this.constructor.values[pe];
            },
            toWireType: (pe, Ie) => Ie.value,
            readValueFromPointer: Ro(l, u, p),
            destructorFunction: null
          }), Li(l, Q);
          break;
        }
        case "number": {
          var A = {};
          rt(s, {
            name: l,
            keysMap: A,
            valueType: S,
            fromWireType: (Q) => Q,
            toWireType: (Q, pe) => pe,
            readValueFromPointer: Ro(l, u, p),
            destructorFunction: null
          }), Li(l, A), delete t[l].argCount;
          break;
        }
        case "string": {
          var N = {}, B = {}, A = {};
          rt(s, {
            name: l,
            valuesMap: N,
            reverseMap: B,
            keysMap: A,
            valueType: S,
            fromWireType: function(pe) {
              return this.reverseMap[pe];
            },
            toWireType: function(pe, Ie) {
              return this.valuesMap[Ie];
            },
            readValueFromPointer: Ro(l, u, p),
            destructorFunction: null
          }), Li(l, A), delete t[l].argCount;
          break;
        }
      }
    }, Gl = (s, l) => {
      var u = Ue[s];
      return u === void 0 && Oe(`${l} has unknown type ${Vl(s)}`), u;
    }, Rf = (s, l, u) => {
      var p = Gl(s, "enum");
      switch (l = F(l), p.valueType) {
        case "object": {
          var y = p.constructor, S = Object.create(p.constructor.prototype, {
            value: {
              value: u
            },
            constructor: {
              value: gs(`${p.name}_${l}`, function() {
              })
            }
          });
          y.values[u] = S, y[l] = S;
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
    }, Lf = (s, l) => {
      switch (l) {
        case 4:
          return function(u) {
            return this.fromWireType(It[u >> 2]);
          };
        case 8:
          return function(u) {
            return this.fromWireType(K[u >> 3]);
          };
        default:
          throw new TypeError(`invalid float width (${l}): ${s}`);
      }
    }, Of = (s, l, u) => {
      l = F(l), rt(s, {
        name: l,
        fromWireType: (p) => p,
        toWireType: (p, y) => {
          if (typeof y != "number" && typeof y != "boolean") throw new TypeError(`Cannot convert ${bt(y)} to ${l}`);
          return y;
        },
        readValueFromPointer: Lf(l, u),
        destructorFunction: null
      });
    }, Ff = (s, l, u, p, y, S, A, N) => {
      var B = Po(l, u);
      s = F(s), s = ql(s), y = nr(p, y, A), Li(s, function() {
        Zr(`Cannot call ${s} due to unbound types`, B);
      }, l - 1), rr([], B, (Q) => {
        var pe = [
          Q[0],
          null
        ].concat(Q.slice(1));
        return zl(s, Co(s, pe, null, y, S, A), l - 1), [];
      });
    }, Nf = (s, l, u, p, y) => {
      l = F(l);
      const S = p === 0;
      let A = (B) => B;
      if (S) {
        var N = 32 - 8 * u;
        A = (B) => B << N >>> N, y = A(y);
      }
      rt(s, {
        name: l,
        fromWireType: A,
        toWireType: (B, Q) => {
          if (typeof Q != "number" && typeof Q != "boolean") throw new TypeError(`Cannot convert "${bt(Q)}" to ${l}`);
          return $e(l, Q, p, y), Q;
        },
        readValueFromPointer: Yt(l, u, p !== 0),
        destructorFunction: null
      });
    }, Df = (s, l, u) => {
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
      function S(A) {
        var N = X[A >> 2], B = X[A + 4 >> 2];
        return new y(qe.buffer, B, N);
      }
      u = F(u), rt(s, {
        name: u,
        fromWireType: S,
        readValueFromPointer: S
      }, {
        ignoreDuplicateRegistrations: true
      });
    }, Uf = (s, l, u) => (x(typeof u == "number", "stringToUTF8(str, outPtr, maxBytesToWrite) is missing the third parameter that specifies the length of the output buffer!"), Fn(s, Ge, l, u)), Bf = (s, l) => {
      l = F(l), rt(s, {
        name: l,
        fromWireType(u) {
          var p = X[u >> 2], y = u + 4, S;
          return S = zt(y, p, true), pr(u), S;
        },
        toWireType(u, p) {
          p instanceof ArrayBuffer && (p = new Uint8Array(p));
          var y, S = typeof p == "string";
          S || ArrayBuffer.isView(p) && p.BYTES_PER_ELEMENT == 1 || Oe("Cannot pass non-string to std::string"), S ? y = gn(p) : y = p.length;
          var A = Oo(4 + y + 1), N = A + 4;
          return X[A >> 2] = y, S ? Uf(p, N, y + 1) : Ge.set(p, N), u !== null && u.push(pr, A), A;
        },
        readValueFromPointer: ys,
        destructorFunction(u) {
          pr(u);
        }
      });
    }, Kl = globalThis.TextDecoder ? new TextDecoder("utf-16le") : void 0, $f = (s, l, u) => {
      x(s % 2 == 0, "Pointer passed to UTF16ToString must be aligned to two bytes!");
      var p = s >> 1, y = lt(fe, p, l / 2, u);
      if (y - p > 16 && Kl) return Kl.decode(fe.subarray(p, y));
      for (var S = "", A = p; A < y; ++A) {
        var N = fe[A];
        S += String.fromCharCode(N);
      }
      return S;
    }, Wf = (s, l, u) => {
      if (x(l % 2 == 0, "Pointer passed to stringToUTF16 must be aligned to two bytes!"), x(typeof u == "number", "stringToUTF16(str, outPtr, maxBytesToWrite) is missing the third parameter that specifies the length of the output buffer!"), u ?? (u = 2147483647), u < 2) return 0;
      u -= 2;
      for (var p = l, y = u < s.length * 2 ? u / 2 : s.length, S = 0; S < y; ++S) {
        var A = s.charCodeAt(S);
        Le[l >> 1] = A, l += 2;
      }
      return Le[l >> 1] = 0, l - p;
    }, zf = (s) => s.length * 2, Hf = (s, l, u) => {
      x(s % 4 == 0, "Pointer passed to UTF32ToString must be aligned to four bytes!");
      for (var p = "", y = s >> 2, S = 0; !(S >= l / 4); S++) {
        var A = X[y + S];
        if (!A && !u) break;
        p += String.fromCodePoint(A);
      }
      return p;
    }, Vf = (s, l, u) => {
      if (x(l % 4 == 0, "Pointer passed to stringToUTF32 must be aligned to four bytes!"), x(typeof u == "number", "stringToUTF32(str, outPtr, maxBytesToWrite) is missing the third parameter that specifies the length of the output buffer!"), u ?? (u = 2147483647), u < 4) return 0;
      for (var p = l, y = p + u - 4, S = 0; S < s.length; ++S) {
        var A = s.codePointAt(S);
        if (A > 65535 && S++, We[l >> 2] = A, l += 4, l + 4 > y) break;
      }
      return We[l >> 2] = 0, l - p;
    }, Yf = (s) => {
      for (var l = 0, u = 0; u < s.length; ++u) {
        var p = s.codePointAt(u);
        p > 65535 && u++, l += 4;
      }
      return l;
    }, qf = (s, l, u) => {
      u = F(u);
      var p, y, S;
      l === 2 ? (p = $f, y = Wf, S = zf) : (x(l === 4, "only 2-byte and 4-byte strings are currently supported"), p = Hf, y = Vf, S = Yf), rt(s, {
        name: u,
        fromWireType: (A) => {
          var N = X[A >> 2], B = p(A + 4, N * l, true);
          return pr(A), B;
        },
        toWireType: (A, N) => {
          typeof N != "string" && Oe(`Cannot pass non-string to C++ string type ${u}`);
          var B = S(N), Q = Oo(4 + B + l);
          return X[Q >> 2] = B / l, y(N, Q + 4, B + l), A !== null && A.push(pr, Q), Q;
        },
        readValueFromPointer: ys,
        destructorFunction(A) {
          pr(A);
        }
      });
    }, jf = (s, l) => {
      l = F(l), rt(s, {
        isVoid: true,
        name: l,
        fromWireType: () => {
        },
        toWireType: (u, p) => {
        }
      });
    }, Lo = [], Xf = (s) => {
      var l = Lo.length;
      return Lo.push(s), l;
    }, Gf = (s, l) => {
      for (var u = new Array(s), p = 0; p < s; ++p) u[p] = Gl(X[l + p * 4 >> 2], `parameter ${p}`);
      return u;
    }, Kf = (s, l, u) => {
      var p = [], y = s(p, u);
      return p.length && (X[l >> 2] = Un.toHandle(p)), y;
    }, Jf = {}, Jl = (s) => {
      var l = Jf[s];
      return l === void 0 ? F(s) : l;
    }, Zf = (s, l, u) => {
      var p = 8, [y, ...S] = Gf(s, l), A = y.toWireType.bind(y), N = S.map((me) => me.readValueFromPointer.bind(me));
      s--;
      var B = {
        toValue: Un.toValue
      }, Q = N.map((me, Ve) => {
        var it = `argFromPtr${Ve}`;
        return B[it] = me, `${it}(args${Ve ? "+" + Ve * p : ""})`;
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
          B.getStringOrSymbol = Jl, pe = "toValue(handle)[getStringOrSymbol(methodName)]";
          break;
      }
      pe += `(${Q})`, y.isVoid || (B.toReturnWire = A, B.emval_returnValue = Kf, pe = `return emval_returnValue(toReturnWire, destructorsRef, ${pe})`), pe = `return function (handle, methodName, destructorsRef, args) {
${pe}
}`;
      var Ie = new Function(Object.keys(B), pe)(...Object.values(B)), Me = `methodCaller<(${S.map((me) => me.name)}) => ${y.name}>`;
      return Xf(gs(Me, Ie));
    }, Qf = (s) => {
      s > 9 && (Hn[s + 1] += 1);
    }, eh = (s, l, u, p, y) => Lo[s](l, u, p, y), th = () => Un.toHandle([]), nh = (s) => Un.toHandle(Jl(s)), rh = () => Un.toHandle({}), ih = (s) => {
      var l = Un.toValue(s);
      Mo(l), Io(s);
    }, sh = (s, l, u) => {
      s = Un.toValue(s), l = Un.toValue(l), u = Un.toValue(u), s[l] = u;
    }, oh = () => Date.now(), ah = () => 2147483648, lh = (s, l) => (x(l, "alignment argument is required"), Math.ceil(s / l) * l), ch = (s) => {
      var l = bs.buffer.byteLength, u = (s - l + 65535) / 65536 | 0;
      try {
        return bs.grow(u), _e(), 1;
      } catch (p) {
        M(`growMemory: Attempted to grow heap from ${l} bytes to ${s} bytes, but got error: ${p}`);
      }
    }, uh = (s) => {
      var l = Ge.length;
      s >>>= 0, x(s > l);
      var u = ah();
      if (s > u) return M(`Cannot enlarge memory, requested ${s} bytes, but the limit is ${u} bytes!`), false;
      for (var p = 1; p <= 4; p *= 2) {
        var y = l * (1 + 0.2 / p);
        y = Math.min(y, s + 100663296);
        var S = Math.min(u, lh(Math.max(s, y), 65536)), A = ch(S);
        if (A) return true;
      }
      return M(`Failed to grow the heap from ${l} bytes to ${S} bytes, not enough memory!`), false;
    }, Zl = 0, Ql = () => Ne || Zl > 0, dh = (s) => {
      var _a3;
      Ql() || ((_a3 = t.onExit) == null ? void 0 : _a3.call(t, s), R = true), f(s, new ke(s));
    }, fh = (s, l) => {
      if (Rh(), Ql() && !l) {
        var u = `program exited (with status: ${s}), but keepRuntimeAlive() is set (counter=${Zl}) due to an async operation, so halting execution but not exiting the runtime or preventing further async execution (you can use emscripten_force_exit, if you want to force a true shutdown)`;
        ge == null ? void 0 : ge(u), M(u);
      }
      dh(s);
    }, hh = fh;
    function ph(s) {
      try {
        var l = qt.getStreamFromFD(s);
        return m.close(l), 0;
      } catch (u) {
        if (typeof m > "u" || u.name !== "ErrnoError") throw u;
        return u.errno;
      }
    }
    var mh = (s, l, u, p) => {
      for (var y = 0, S = 0; S < u; S++) {
        var A = X[l >> 2], N = X[l + 4 >> 2];
        l += 8;
        var B = m.read(s, qe, A, N, p);
        if (B < 0) return -1;
        if (y += B, B < N) break;
      }
      return y;
    };
    function gh(s, l, u, p) {
      try {
        var y = qt.getStreamFromFD(s), S = mh(y, l, u);
        return X[p >> 2] = S, 0;
      } catch (A) {
        if (typeof m > "u" || A.name !== "ErrnoError") throw A;
        return A.errno;
      }
    }
    var vh = 9007199254740992, yh = -9007199254740992, wh = (s) => s < yh || s > vh ? NaN : Number(s);
    function bh(s, l, u, p) {
      l = wh(l);
      try {
        if (isNaN(l)) return 61;
        var y = qt.getStreamFromFD(s);
        return m.llseek(y, l, u), Xe[p >> 3] = BigInt(y.position), y.getdents && l === 0 && u === 0 && (y.getdents = null), 0;
      } catch (S) {
        if (typeof m > "u" || S.name !== "ErrnoError") throw S;
        return S.errno;
      }
    }
    var _h = (s, l, u, p) => {
      for (var y = 0, S = 0; S < u; S++) {
        var A = X[l >> 2], N = X[l + 4 >> 2];
        l += 8;
        var B = m.write(s, qe, A, N, p);
        if (B < 0) return -1;
        if (y += B, B < N) break;
      }
      return y;
    };
    function Sh(s, l, u, p) {
      try {
        var y = qt.getStreamFromFD(s), S = _h(y, l, u);
        return X[p >> 2] = S, 0;
      } catch (A) {
        if (typeof m > "u" || A.name !== "ErrnoError") throw A;
        return A.errno;
      }
    }
    var kh = (...s) => m.createPath(...s), xh = (...s) => m.unlink(...s), Th = (...s) => m.createLazyFile(...s), Eh = (...s) => m.createDevice(...s);
    m.createPreloadedFile = ln, m.preloadFile = jt, m.staticInit(), cf(), vf(), x(Hn.length === 5 * 2);
    {
      if (t.noExitRuntime && (Ne = t.noExitRuntime), t.preloadPlugins && (Rn = t.preloadPlugins), t.print && (T = t.print), t.printErr && (M = t.printErr), t.wasmBinary && (E = t.wasmBinary), Mh(), t.arguments && t.arguments, t.thisProgram && t.thisProgram, x(typeof t.memoryInitializerPrefixURL > "u", "Module.memoryInitializerPrefixURL option was removed, use Module.locateFile instead"), x(typeof t.pthreadMainPrefixURL > "u", "Module.pthreadMainPrefixURL option was removed, use Module.locateFile instead"), x(typeof t.cdInitializerPrefixURL > "u", "Module.cdInitializerPrefixURL option was removed, use Module.locateFile instead"), x(typeof t.filePackagePrefixURL > "u", "Module.filePackagePrefixURL option was removed, use Module.locateFile instead"), x(typeof t.read > "u", "Module.read option was removed"), x(typeof t.readAsync > "u", "Module.readAsync option was removed (modify readAsync in JS)"), x(typeof t.readBinary > "u", "Module.readBinary option was removed (modify readBinary in JS)"), x(typeof t.setWindowTitle > "u", "Module.setWindowTitle option was removed (modify emscripten_set_window_title in JS)"), x(typeof t.TOTAL_MEMORY > "u", "Module.TOTAL_MEMORY has been renamed Module.INITIAL_MEMORY"), x(typeof t.ENVIRONMENT > "u", "Module.ENVIRONMENT has been deprecated. To force the environment, use the ENVIRONMENT compile-time option (for example, -sENVIRONMENT=web or -sENVIRONMENT=node)"), x(typeof t.STACK_SIZE > "u", "STACK_SIZE can no longer be set at runtime.  Use -sSTACK_SIZE at link time"), x(typeof t.wasmMemory > "u", "Use of `wasmMemory` detected.  Use -sIMPORTED_MEMORY to define wasmMemory externally"), x(typeof t.INITIAL_MEMORY > "u", "Detected runtime INITIAL_MEMORY setting.  Use -sIMPORTED_MEMORY to define wasmMemory dynamically"), t.preInit) for (typeof t.preInit == "function" && (t.preInit = [
        t.preInit
      ]); t.preInit.length > 0; ) t.preInit.shift()();
      $("preInit");
    }
    t.addRunDependency = sn, t.removeRunDependency = rn, t.FS_preloadFile = jt, t.FS_unlink = xh, t.FS_createPath = kh, t.FS_createDevice = Eh, t.FS = m, t.FS_createDataFile = Ce, t.FS_createLazyFile = Th;
    var Ah = [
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
    Ah.forEach(H);
    var Ph = [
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
    Ph.forEach(ee);
    function Mh() {
      de("fetchSettings"), de("logReadFiles"), de("loadSplitModule"), de("onMalloc"), de("onRealloc"), de("onFree"), de("onSbrkGrow");
    }
    var ec = J("___getTypeName"), Oo = J("_malloc"), pr = J("_free"), Fo = J("_fflush"), No = J("_emscripten_stack_get_end"), tc = J("_strerror"), nc = J("_emscripten_stack_init"), bs = J("wasmMemory"), Do = J("wasmTable");
    function Ch(s) {
      x(typeof s.__getTypeName < "u", "missing Wasm export: __getTypeName"), x(typeof s.malloc < "u", "missing Wasm export: malloc"), x(typeof s.free < "u", "missing Wasm export: free"), x(typeof s.fflush < "u", "missing Wasm export: fflush"), x(typeof s.emscripten_stack_get_end < "u", "missing Wasm export: emscripten_stack_get_end"), x(typeof s.emscripten_stack_get_base < "u", "missing Wasm export: emscripten_stack_get_base"), x(typeof s.strerror < "u", "missing Wasm export: strerror"), x(typeof s.emscripten_stack_init < "u", "missing Wasm export: emscripten_stack_init"), x(typeof s.emscripten_stack_get_free < "u", "missing Wasm export: emscripten_stack_get_free"), x(typeof s._emscripten_stack_restore < "u", "missing Wasm export: _emscripten_stack_restore"), x(typeof s._emscripten_stack_alloc < "u", "missing Wasm export: _emscripten_stack_alloc"), x(typeof s.emscripten_stack_get_current < "u", "missing Wasm export: emscripten_stack_get_current"), x(typeof s.memory < "u", "missing Wasm export: memory"), x(typeof s.__indirect_function_table < "u", "missing Wasm export: __indirect_function_table"), ec = W("__getTypeName", 1), Oo = W("malloc", 1), pr = W("free", 1), Fo = W("fflush", 1), No = s.emscripten_stack_get_end, s.emscripten_stack_get_base, tc = W("strerror", 1), nc = s.emscripten_stack_init, s.emscripten_stack_get_free, s._emscripten_stack_restore, s._emscripten_stack_alloc, s.emscripten_stack_get_current, bs = t.wasmMemory = s.memory, Do = s.__indirect_function_table;
    }
    var rc = {
      __assert_fail: Ke,
      __cxa_throw: mn,
      __syscall_fcntl64: Ir,
      __syscall_ioctl: jr,
      __syscall_openat: _n,
      _abort_js: Xr,
      _embind_register_bigint: Be,
      _embind_register_bool: et,
      _embind_register_class: bf,
      _embind_register_class_constructor: xf,
      _embind_register_class_function: Tf,
      _embind_register_class_property: Ef,
      _embind_register_constant: Af,
      _embind_register_emval: Mf,
      _embind_register_enum: If,
      _embind_register_enum_value: Rf,
      _embind_register_float: Of,
      _embind_register_function: Ff,
      _embind_register_integer: Nf,
      _embind_register_memory_view: Df,
      _embind_register_std_string: Bf,
      _embind_register_std_wstring: qf,
      _embind_register_void: jf,
      _emval_create_invoker: Zf,
      _emval_decref: Io,
      _emval_incref: Qf,
      _emval_invoke: eh,
      _emval_new_array: th,
      _emval_new_cstring: nh,
      _emval_new_object: rh,
      _emval_run_destructors: ih,
      _emval_set_property: sh,
      emscripten_date_now: oh,
      emscripten_resize_heap: uh,
      exit: hh,
      fd_close: ph,
      fd_read: gh,
      fd_seek: bh,
      fd_write: Sh
    }, ic;
    function Ih() {
      nc(), D();
    }
    function Uo() {
      if (je > 0) {
        Fe = Uo;
        return;
      }
      if (Ih(), Ee(), je > 0) {
        Fe = Uo;
        return;
      }
      function s() {
        var _a3;
        x(!ic), ic = true, t.calledRun = true, !R && (xe(), se == null ? void 0 : se(t), (_a3 = t.onRuntimeInitialized) == null ? void 0 : _a3.call(t), $("onRuntimeInitialized"), x(!t._main, 'compiled without a main, but one is present. if you added it from JS, use Module["onRuntimeInitialized"]'), Se());
      }
      t.setStatus ? (t.setStatus("Running..."), setTimeout(() => {
        setTimeout(() => t.setStatus(""), 1), s();
      }, 1)) : s(), G();
    }
    function Rh() {
      var _a3;
      var s = T, l = M, u = false;
      T = M = (B) => {
        u = true;
      };
      try {
        Fo(0);
        for (var p of [
          "stdout",
          "stderr"
        ]) {
          var y = m.analyzePath("/dev/" + p);
          if (!y) return;
          var S = y.object, A = S.rdev, N = hn.ttys[A];
          ((_a3 = N == null ? void 0 : N.output) == null ? void 0 : _a3.length) && (u = true);
        }
      } catch {
      }
      T = s, M = l, u && tt("stdio streams had content in them that was not flushed. you should set EXIT_RUNTIME to 1 (see the Emscripten FAQ), or make sure to emit a newline when you printf etc.");
    }
    var Qr;
    Qr = await le(), Uo(), Ae ? e = t : e = new Promise((s, l) => {
      se = s, ge = l;
    });
    for (const s of Object.keys(t)) s in n || Object.defineProperty(n, s, {
      configurable: true,
      get() {
        ne(`Access to module property ('${s}') is no longer possible via the module constructor argument; Instead, use the result of the module constructor.`);
      }
    });
    return e;
  }
  let ks = null;
  function op() {
    return ks || (ks = sp({
      print: (n) => console.log("micropolisengine:", n),
      printErr: (n) => console.error("micropolisengine: ERROR:", n),
      setStatus: (n) => console.log("micropolisengine: status:", n),
      locateFile: (n) => n.startsWith("/") ? n : `/${n}`,
      onRuntimeInitialized: () => console.log("micropolisengine: runtime initialized")
    }), ks);
  }
  function mu(n) {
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
  function cc(n, e) {
    const t = mu(n);
    if (!t) return null;
    const r = e.getMapAddress() / 2, i = r + e.getMapSize() / 2, o = t.subarray(r, i), c = e.getMopAddress() / 2, d = c + e.getMopSize() / 2, h = t.subarray(c, d);
    return {
      mapData: o,
      mopData: h
    };
  }
  let ir = null, An = null;
  const Yo = "__MICROPOLIS_SINGLETON__";
  function sl() {
    const n = globalThis;
    return n[Yo] || (n[Yo] = {
      simulator: null,
      engine: null,
      viewCount: 0
    }), n[Yo];
  }
  async function ap() {
    const n = sl();
    return n.engine ? (ir = n.engine, ir) : ir ? (n.engine = ir, ir) : (ir = await op(), n.engine = ir, ir);
  }
  class lp {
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
      __publicField(this, "speed", xi(uo));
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
      if (this.disposed = false, this.micropolisengine = await ap(), this.micropolisengine === null) {
        console.warn("MicropolisSimulator: error loading engine module.");
        return;
      }
      if (this.micropolis = new ir.Micropolis(), this.micropolis === null) {
        console.warn("MicropolisSimulator: error creating Micropolis instance.");
        return;
      }
      e ? (this.callback = new this.micropolisengine.JSCallback(e), this.micropolis.setCallback(this.callback, this)) : this.callback = null, this.render = t || (() => {
      });
      const r = cc(this.micropolisengine, this.micropolis);
      r ? (this.mapData = r.mapData, this.mopData = r.mopData) : console.warn("MicropolisSimulator: HEAPU16 view unavailable; mapData/mopData left null"), this.micropolis.init(), this.isInitialized = true;
    }
    syncMapViews() {
      if (!this.micropolisengine || !this.micropolis) return false;
      const e = cc(this.micropolisengine, this.micropolis);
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
  async function cp(n, e) {
    const t = sl();
    if (t.simulator && (An = t.simulator), An ? An.registerRenderCallback(e || (() => {
    })) : (An = new lp(), await An.initialize(n, e), An.registerRenderCallback(e || (() => {
    })), An.loadDefaultCityOnce(), An.micropolis.enableDisasters = true, An.setSpeed(An.speed), An.setPaused(false), t.simulator = An), t.viewCount = (t.viewCount || 0) + 1, t.viewCount === 1) try {
      An.setPaused(false);
    } catch {
    }
    return An;
  }
  function up(n) {
    const e = sl();
    if (e.simulator && (n && e.simulator.unregisterRenderCallback(n), e.viewCount = Math.max(0, (e.viewCount || 0) - 1), e.viewCount, e.viewCount === 0)) try {
      e.simulator.setPaused(true);
    } catch {
    }
  }
  const dp = {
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
  function Qi(n) {
    return n < 0 ? "" : dp[n] ?? `City message #${n}`;
  }
  const gu = /* @__PURE__ */ new Set([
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
  ]), fp = /* @__PURE__ */ new Set([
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
  ], vu = "micropolis-tile-set";
  function hp() {
    var _a2;
    try {
      const n = Number((_a2 = globalThis.localStorage) == null ? void 0 : _a2.getItem(vu));
      return Number.isInteger(n) && n >= 0 && n < Xn.length ? n : 0;
    } catch {
      return 0;
    }
  }
  function yu(n) {
    var _a2;
    try {
      (_a2 = globalThis.localStorage) == null ? void 0 : _a2.setItem(vu, String(n));
    } catch {
    }
  }
  let Nt = j(null);
  function un() {
    var _a2;
    const n = (_a2 = a(Nt)) == null ? void 0 : _a2.micropolis;
    if (!n) throw new Error("micropolisReactive: attach MicropolisSimulator before engine access");
    return n;
  }
  let qs = j(0), fi = j(0), hi = j(0), js = j(""), wa = j(""), ba = j(0), _a = j(0), Sa = j(0), Xs = j(0), Gs = j(0), Ks = j(1), Yi = j(false), qo = j(Ft(uo)), ka = j(0), jo = j(0), Js = j(0), vn = j(0), uc = j(0), dc = j(Ft({
    x: 0,
    y: 0,
    w: 0,
    h: 0
  })), Zs = j(0), Ds = j(0), xa = j(0), Ta = j(-1), Ea = j(0), Aa = j(0), Pa = j(false), Ma = j(false), $i = j(false), Us = j(Ft({
    visible: false
  })), Ca = j(0), Ia = j(0), Ra = j(0);
  function Rt() {
    var _a2, _b2;
    const n = (_a2 = a(Nt)) == null ? void 0 : _a2.micropolis;
    n && (O(qs, n.totalFunds, true), O(fi, n.cityYear, true), O(hi, n.cityMonth, true), O(js, n.cityName, true), O(wa, n.cityFileName, true), O(Xs, ((_b2 = n.gameLevel) == null ? void 0 : _b2.value) ?? Number(n.gameLevel), true), O(Gs, n.simSpeed, true), O(Ks, n.simPasses, true), O(Yi, n.simPaused, true), O(Js, n.cityTax, true), O(Ca, n.cityPop, true), O(Ia, n.cityScore, true), O(Ra, n.cityTime, true));
  }
  let Xo = null, Qs = j(null), wu = null, bu = null, _u = null, Su = j(Ft({
    strength: 0,
    at: 0
  }));
  const fc = 2e3;
  let Nr = Ft([]);
  class pp {
    autoGoto(e, t, r, i, o) {
      var _a2;
      (_a2 = a(Qs)) == null ? void 0 : _a2(r, i, true);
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
      wu == null ? void 0 : wu(r, i, o, c);
    }
    newGame(e, t) {
      Rt(), Ot(vn);
    }
    saveCityAs(e, t, r) {
      Rt();
    }
    sendMessage(e, t, r, i, o, c, d) {
      var _a2, _b2, _c2;
      O(Ta, r, true), O(Ea, i, true), O(Aa, o, true), O(Pa, c, true), O(Ma, d, true);
      const h = Nr[Nr.length - 1];
      r > 0 && !(h && h.index === r && h.year === a(fi) && h.month === a(hi)) && (Nr.push({
        index: r,
        x: i,
        y: o,
        picture: c,
        important: d,
        year: a(fi),
        month: a(hi)
      }), i >= 0 && o >= 0 && gu.has(r) && ((_b2 = (_a2 = a(Nt)) == null ? void 0 : _a2.micropolis) == null ? void 0 : _b2.autoGoto) && ((_c2 = a(Qs)) == null ? void 0 : _c2(i, o, true)), Nr.length > fc && Nr.splice(0, Nr.length - fc));
    }
    showBudgetAndWait(e, t) {
      O($i, true), Ot(Zs), bu == null ? void 0 : bu();
    }
    showZoneStatus(e, t, r, i, o, c, d, h, f, b) {
      O(Us, {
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
      Ot(vn), O(Su, {
        strength: r,
        at: performance.now()
      }, true), _u == null ? void 0 : _u(r);
    }
    startGame(e, t) {
      Rt();
    }
    startScenario(e, t, r) {
      Rt();
    }
    updateBudget(e, t) {
      Ot(Zs);
    }
    updateCityName(e, t, r) {
      O(js, r, true);
    }
    updateDate(e, t, r, i) {
      O(fi, r, true), O(hi, i, true);
    }
    updateDemand(e, t, r, i, o) {
      O(ba, r, true), O(_a, i, true), O(Sa, o, true);
    }
    updateEvaluation(e, t) {
      Ot(Ds);
    }
    updateFunds(e, t, r) {
      O(qs, r, true);
    }
    updateGameLevel(e, t, r) {
      O(Xs, r, true);
    }
    updateHistory(e, t) {
      Ot(xa);
    }
    updateMap(e, t) {
      Ot(vn);
    }
    updateOptions(e, t) {
      Ot(ka), Rt();
    }
    updatePasses(e, t, r) {
      O(Ks, r, true);
    }
    updatePaused(e, t, r) {
      O(Yi, r, true);
    }
    updateSpeed(e, t, r) {
      O(Gs, r, true);
    }
    updateTaxRate(e, t, r) {
      O(Js, r, true);
    }
    delete() {
    }
  }
  const mp = new pp();
  function gp() {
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
  function ku() {
    var _a2;
    const n = (_a2 = a(Nt)) == null ? void 0 : _a2.micropolisengine;
    return n ? {
      w: n.WORLD_W,
      h: n.WORLD_H
    } : null;
  }
  function Go(n, e) {
    const t = ku();
    return !t || n < 0 || e < 0 || n >= t.w || e >= t.h ? null : e * t.w + n;
  }
  const Y = {
    get engineCallback() {
      return mp;
    },
    attach(n) {
      var _a2;
      O(Nt, n, true), n.onPausedChange = (e) => {
        O(Yi, e, true);
      }, n.onSpeedChange = (e) => {
        O(qo, e.id, true);
      }, n.onTileSetChange = (e) => {
        O(jo, e, true), yu(e);
      }, O(jo, n.tileSet ?? 0, true), O(qo, ((_a2 = n.speed) == null ? void 0 : _a2.id) ?? uo, true), Rt();
    },
    detach() {
      a(Nt) && (a(Nt).onPausedChange = null, a(Nt).onSpeedChange = null, a(Nt).onTileSetChange = null), O(Nt, null);
    },
    syncFromEngine: Rt,
    get quake() {
      return a(Su);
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
        return n ? mu(n) : null;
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
      bounds: ku,
      tileLinearIndex: Go,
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
      scalars: gp,
      tile(n, e) {
        var _a2;
        const t = (_a2 = a(Nt)) == null ? void 0 : _a2.micropolis;
        return !t || Go(n, e) === null ? null : t.getTile(n, e);
      }
    },
    poke: {
      setTile(n, e, t) {
        const r = un();
        Go(n, e) !== null && (r.setTile(n, e, t), Ot(vn));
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
        un().updateEvaluation(), Ot(Ds);
      },
      updateFundsFromEngine() {
        un().updateFunds(), Rt();
      },
      doBudget() {
        un().doBudget(), Rt(), O($i, false);
      },
      setAutoBudget(n) {
        un().setAutoBudget(n), Rt();
      },
      bumpMap() {
        Ot(vn);
      }
    },
    registerMapPan(n) {
      O(Qs, n, true);
    },
    registerEarthquake(n) {
      _u = n;
    },
    registerBudgetWait(n) {
      bu = n;
    },
    get messageLog() {
      return Nr;
    },
    registerMapCamera(n) {
      Xo = n;
    },
    get mapCamera() {
      return (Xo == null ? void 0 : Xo.get()) ?? null;
    },
    setMapCamera(n) {
      Xo == null ? void 0 : Xo.set(n);
    },
    panMapTo(n, e, t = false) {
      var _a2;
      (_a2 = a(Qs)) == null ? void 0 : _a2(n, e, t);
    },
    registerSound(n) {
      wu = n;
    },
    clearBudgetModalRequest() {
      O($i, false);
    },
    clearZoneStatus() {
      O(Us, {
        visible: false
      }, true);
    },
    get attachedSimulator() {
      return a(Nt);
    },
    get totalFunds() {
      return a(qs);
    },
    get cityYear() {
      return a(fi);
    },
    get cityMonth() {
      return a(hi);
    },
    get cityName() {
      return a(js);
    },
    get cityFileName() {
      return a(wa);
    },
    get demandR() {
      return a(ba);
    },
    get demandC() {
      return a(_a);
    },
    get demandI() {
      return a(Sa);
    },
    get gameLevel() {
      return a(Xs);
    },
    get simSpeed() {
      return a(Gs);
    },
    get simPasses() {
      return a(Ks);
    },
    get simPaused() {
      return a(Yi);
    },
    get speedId() {
      return a(qo);
    },
    get tileSet() {
      return a(jo);
    },
    get optionsRevision() {
      return a(ka);
    },
    bumpOptions() {
      Ot(ka);
    },
    get cityTax() {
      return a(Js);
    },
    get mapRevision() {
      return a(vn);
    },
    get mapCameraRevision() {
      return a(uc);
    },
    bumpMapCameraRevision() {
      Ot(uc);
    },
    get mapView() {
      return a(dc);
    },
    setMapView(n, e, t, r) {
      O(dc, {
        x: n,
        y: e,
        w: t,
        h: r
      }, true);
    },
    get budgetRevision() {
      return a(Zs);
    },
    get evaluationRevision() {
      return a(Ds);
    },
    get historyRevision() {
      return a(xa);
    },
    get messageIndex() {
      return a(Ta);
    },
    get messageX() {
      return a(Ea);
    },
    get messageY() {
      return a(Aa);
    },
    get messagePicture() {
      return a(Pa);
    },
    get messageImportant() {
      return a(Ma);
    },
    get budgetModalRequested() {
      return a($i);
    },
    get zoneStatus() {
      return a(Us);
    },
    get cityPop() {
      return a(Ca);
    },
    get cityScore() {
      return a(Ia);
    },
    get cityTime() {
      return a(Ra);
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
        totalFunds: a(qs),
        cityYear: a(fi),
        cityMonth: a(hi),
        cityName: a(js),
        cityFileName: a(wa),
        demandR: a(ba),
        demandC: a(_a),
        demandI: a(Sa),
        gameLevel: a(Xs),
        simSpeed: a(Gs),
        simPasses: a(Ks),
        simPaused: a(Yi),
        cityTax: a(Js),
        mapRevision: a(vn),
        budgetRevision: a(Zs),
        evaluationRevision: a(Ds),
        historyRevision: a(xa),
        messageIndex: a(Ta),
        messageX: a(Ea),
        messageY: a(Aa),
        messagePicture: a(Pa),
        messageImportant: a(Ma),
        budgetModalRequested: a($i),
        zoneStatus: a(Us),
        cityPop: a(Ca),
        cityScore: a(Ia),
        cityTime: a(Ra),
        worldWidth: ((_b2 = (_a2 = a(Nt)) == null ? void 0 : _a2.micropolisengine) == null ? void 0 : _b2.WORLD_W) ?? 0,
        worldHeight: ((_d2 = (_c2 = a(Nt)) == null ? void 0 : _c2.micropolisengine) == null ? void 0 : _d2.WORLD_H) ?? 0
      };
    }
  }, ti = 1e-6;
  function Ko(n, e, t) {
    return Math.max(e, Math.min(t, n));
  }
  class vp {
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
      this.panX = Ko(e, this.panXMin, this.panXMax), this.panY = Ko(t, this.panYMin, this.panYMax);
    }
    panBy(e, t) {
      this.panTo(this.panX + e, this.panY + t);
    }
    panToKeepWorldAtScreen(e, t) {
      const r = this.effectiveZoom();
      if (Math.abs(r) < ti || Math.abs(this.tileWidth) < ti || Math.abs(this.tileHeight) < ti) return;
      const [i, o] = e, [c, d] = t, h = i - (c - this.screenWidth * this.screenAnchorX) / (r * this.tileWidth), f = o - (d - this.screenHeight * this.screenAnchorY) / (r * this.tileHeight);
      this.panTo(h, f);
    }
    zoomTo(e) {
      this.zoom = Ko(e, this.zoomMin, this.zoomMax);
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
      if (Math.abs(r) < ti || Math.abs(i) < ti || Math.abs(o) < ti) return t.fill(0), t[8] = 1, t;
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
  const yp = [
    "ok",
    "space",
    "bounds",
    "points",
    "_constraints",
    "_meta"
  ];
  function wp(n) {
    return yp.includes(n);
  }
  function bp(n) {
    return n ? Object.keys(n).filter((e) => !wp(e)) : [];
  }
  function _p(n) {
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
  function Sp(n, e) {
    return _p({
      ok: (n == null ? void 0 : n.ok) ?? true,
      space: (n == null ? void 0 : n.space) ?? "screen",
      bounds: n == null ? void 0 : n.bounds,
      points: n == null ? void 0 : n.points,
      _constraints: n == null ? void 0 : n._constraints,
      _meta: n == null ? void 0 : n._meta,
      ...kp(n),
      ...e
    });
  }
  function kp(n) {
    if (!n) return {};
    const e = {};
    for (const t of bp(n)) e[t] = n[t];
    return e;
  }
  function xp(n, e) {
    let t = false;
    e.frame > n.frame && (n.frame = e.frame);
    for (const r of e.removed ?? []) r in n.values && (delete n.values[r], t = true);
    for (const [r, i] of Object.entries(e.updates ?? {})) {
      const o = n.values[r];
      (!o || JSON.stringify(o) !== JSON.stringify(i)) && (n.values[r] = i, t = true);
    }
    for (const [r, i] of Object.entries(e.propUpdates ?? {})) {
      const o = Sp(n.values[r], i), c = n.values[r];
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
  function Tp(n) {
    return {
      frame: 0,
      values: {}
    };
  }
  function Ep(n, e, t) {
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
  class ol {
    constructor() {
      __publicField(this, "canvas");
      __publicField(this, "context");
      __publicField(this, "mapData", new Uint16Array(1));
      __publicField(this, "mopData", new Uint16Array(1));
      __publicField(this, "mapWidth", 120);
      __publicField(this, "mapHeight", 100);
      __publicField(this, "viewport", new vp());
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
      this.canvas = e, this.context = t, this.mapData = r, this.mopData = i, this.mapWidth = o, this.mapHeight = c, this.atlasTileWidth = d, this.atlasTileHeight = h, this.tileLayers = f.map((b) => Ep(b, d, h)), this.tileTextureURLs = this.tileLayers.map((b) => b.url), this.panXMax = this.mapWidth, this.panYMax = this.mapHeight, this.syncViewportMapSize();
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
  class Ap extends ol {
    constructor() {
      super(...arguments);
      __publicField(this, "atlases", []);
    }
    async initialize(e, t, r, i, o, c, d, h, f) {
      await super.initialize(e, t, r, i, o, c, d, h, f), this.context = t, this.zoom = 1, this.atlases = await Promise.all(this.tileLayers.map((b) => b.url ? Pp(b) : null));
    }
    render() {
      var _a2;
      if (!this.canvas || !this.context) throw new Error("CanvasTileRenderer requires an initialized canvas and 2D context.");
      const e = this.atlases[this.tileLayer] ?? this.atlases.find((o) => o !== null);
      if (!e) return;
      this.syncViewportScreenScale(false);
      const t = Xh({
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
      const r = Gh(t, this.mapData, e, this.mopData), i = new Uint8ClampedArray(r.data);
      this.context.putImageData(new ImageData(i, r.width, r.height), 0, 0);
    }
  }
  async function Pp(n) {
    const e = await Mp(n.url), t = document.createElement("canvas");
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
  function Mp(n) {
    return new Promise((e, t) => {
      const r = new Image();
      r.onload = () => e(r), r.onerror = () => t(new Error(`Failed to load tile atlas: ${n}`)), r.src = n;
    });
  }
  function Cp(n, e, t) {
    const r = (n == null ? void 0 : n.strideX) ?? (n == null ? void 0 : n.tileWidth) ?? 16, i = (n == null ? void 0 : n.strideY) ?? (n == null ? void 0 : n.tileHeight) ?? 16, o = (n == null ? void 0 : n.atlasWidth) ?? e - ((n == null ? void 0 : n.atlasX) ?? 0), c = (n == null ? void 0 : n.atlasHeight) ?? t - ((n == null ? void 0 : n.atlasY) ?? 0), d = Math.max(1, Math.floor(o / r)), h = Math.max(1, Math.floor(c / i)), f = d * h, b = (n == null ? void 0 : n.tileCount) ?? f, w = (n == null ? void 0 : n.tilesPerSet) ?? b, g = Math.max(1, Math.ceil(w / d)), k = Math.max(1, Math.floor(c / (g * i)));
    return {
      tilesPerRow: d,
      tilesPerSet: w,
      rowsPerSet: g,
      setsPerTexture: k,
      tileCount: b
    };
  }
  function Ip(n) {
    return n.sampling === "pixel" || n.sampling === "nearest" ? 0 : 1;
  }
  class Rp extends ol {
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
              this.tilesWidth = f.width, this.tilesHeight = f.height, this.tileSetInfos[r] = Cp(this.tileLayers[r], f.width, f.height), this.context.bindTexture(this.context.TEXTURE_2D, i), this.context.texImage2D(this.context.TEXTURE_2D, 0, this.context.RGBA, this.context.RGBA, this.context.UNSIGNED_BYTE, f), this.context.texParameteri(this.context.TEXTURE_2D, this.context.TEXTURE_WRAP_S, this.context.CLAMP_TO_EDGE), this.context.texParameteri(this.context.TEXTURE_2D, this.context.TEXTURE_WRAP_T, this.context.CLAMP_TO_EDGE), this.context.texParameteri(this.context.TEXTURE_2D, this.context.TEXTURE_MIN_FILTER, this.textureMinFilter(this.tileLayers[r])), this.context.texParameteri(this.context.TEXTURE_2D, this.context.TEXTURE_MAG_FILTER, this.textureMagFilter(this.tileLayers[r])), ((_a3 = this.tileLayers[r]) == null ? void 0 : _a3.mipmaps) === "gpu" && this.context.generateMipmap(this.context.TEXTURE_2D), d();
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
      this.context.uniform4f(this.tileProgramInfo.uniformLocations.tileSourceStride, e.tileWidth, e.tileHeight, e.strideX, e.strideY), this.context.uniform4f(this.tileProgramInfo.uniformLocations.tileSetInfo, t.tilesPerRow, t.tilesPerSet, t.rowsPerSet, t.setsPerTexture), this.context.uniform4f(this.tileProgramInfo.uniformLocations.tileAtlasRect, e.atlasX, e.atlasY, e.atlasWidth ?? this.tilesWidth - e.atlasX, e.atlasHeight ?? this.tilesHeight - e.atlasY), this.context.uniform4f(this.tileProgramInfo.uniformLocations.tilePolicy, t.tileCount, e.wrap === "repeat" ? 1 : 0, Ip(e), 0), this.context.uniform2f(this.tileProgramInfo.uniformLocations.tileRotateLayer, this.tileRotate, this.tileLayer), this.context.activeTexture(this.context.TEXTURE0), this.context.bindTexture(this.context.TEXTURE_2D, this.mapTexture), this.context.texSubImage2D(this.context.TEXTURE_2D, 0, 0, 0, this.mapHeight, this.mapWidth, this.context.RED_INTEGER, this.context.UNSIGNED_SHORT, this.mapData), this.context.uniform1i(this.tileProgramInfo.uniformLocations.map, 0), this.context.activeTexture(this.context.TEXTURE1), this.context.bindTexture(this.context.TEXTURE_2D, this.mopTexture), this.context.texSubImage2D(this.context.TEXTURE_2D, 0, 0, 0, this.mapHeight, this.mapWidth, this.context.RED_INTEGER, this.context.UNSIGNED_SHORT, this.mopData), this.context.uniform1i(this.tileProgramInfo.uniformLocations.mop, 1);
      for (let r = 0; r < this.tileLayerCount; r++) {
        const i = this.tilesTextures[r], o = this.tileProgramInfo.uniformLocations.tiles[r], c = this.context.TEXTURE2 + r;
        this.context.activeTexture(c), this.context.bindTexture(this.context.TEXTURE_2D, i), this.context.uniform1i(o, 2 + r);
      }
      this.context.uniform2f(this.tileProgramInfo.uniformLocations.mapSize, this.mapHeight, this.mapWidth), this.context.bindBuffer(this.context.ARRAY_BUFFER, this.tileBufferInfo.position), this.context.vertexAttribPointer(this.tileProgramInfo.attributeLocations.position, 3, this.context.FLOAT, false, 0, 0), this.context.enableVertexAttribArray(this.tileProgramInfo.attributeLocations.position), this.updateScreenTileArray(), this.context.bindBuffer(this.context.ARRAY_BUFFER, this.tileBufferInfo.screenTile), this.context.vertexAttribPointer(this.tileProgramInfo.attributeLocations.screenTile, 2, this.context.FLOAT, false, 0, 0), this.context.enableVertexAttribArray(this.tileProgramInfo.attributeLocations.screenTile), this.context.bindBuffer(this.context.ELEMENT_ARRAY_BUFFER, this.tileBufferInfo.indices), this.context.drawElements(this.context.TRIANGLES, 6, this.context.UNSIGNED_SHORT, 0);
    }
  }
  const Fi = 24, Lp = [
    1,
    1,
    1,
    1
  ], Jo = "", Op = `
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
  class Fp {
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
        code: Op
      });
      this.pipeline = e.createRenderPipeline({
        layout: "auto",
        vertex: {
          module: r,
          entryPoint: "vs",
          buffers: [
            {
              arrayStride: Fi * 4,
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
      }), this.upload(Jo, 1, 1, new Uint8Array([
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
      const d = new Float32Array(c.length * Fi), h = [];
      let f = 0;
      for (const g of c) {
        const k = g.sheetUrl ?? Jo, _ = this.sheet(k);
        if (typeof _ == "string") continue;
        const v = k !== Jo;
        let T = v ? g.srcX ?? 0 : 0, M = v ? g.srcY ?? 0 : 0, E = v ? g.srcW ?? _.width : 1, R = v ? g.srcH ?? _.height : 1;
        g.flipX && ([T, E] = [
          T + E,
          -E
        ]), g.flipY && ([M, R] = [
          M + R,
          -R
        ]);
        const x = g.color ?? Lp, C = f * Fi;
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
        D && D.bindGroup === _.bindGroup ? D.count++ : h.push({
          bindGroup: _.bindGroup,
          first: f,
          count: 1
        }), f++;
      }
      if (!f) return;
      const b = f * Fi * 4;
      let w = this.buffers[o] ?? null;
      (!w || w.size < b) && (w == null ? void 0 : w.destroy(), w = this.buffers[o] = this.device.createBuffer({
        size: Math.max(1024, 2 ** Math.ceil(Math.log2(b))),
        usage: GPUBufferUsage.VERTEX | GPUBufferUsage.COPY_DST
      })), this.device.queue.writeBuffer(w, 0, d, 0, f * Fi), e.setPipeline(this.pipeline), e.setVertexBuffer(0, w);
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
      return t || (this.sheets.set(e, "loading"), Np(e).then(({ width: r, height: i, data: o }) => {
        var _a2;
        this.upload(e, r, i, o), (_a2 = this.onSheetLoaded) == null ? void 0 : _a2.call(this);
      }).catch(() => this.sheets.set(e, "failed")), "loading");
    }
  }
  async function Np(n) {
    const e = await fetch(n);
    if (!e.ok) throw new Error(`sprite sheet ${n}: ${e.status}`);
    const t = await createImageBitmap(await e.blob(), {
      premultiplyAlpha: "none",
      colorSpaceConversion: "none"
    }), i = new OffscreenCanvas(t.width, t.height).getContext("2d");
    i.drawImage(t, 0, 0);
    const o = i.getImageData(0, 0, t.width, t.height);
    return Dp(o.data), {
      width: o.width,
      height: o.height,
      data: o.data
    };
  }
  function Dp(n) {
    for (let i = 3; i < n.length; i += 4) if (n[i] < 255) return;
    const [e, t, r] = [
      n[0],
      n[1],
      n[2]
    ];
    for (let i = 0; i < n.length; i += 4) n[i] === e && n[i + 1] === t && n[i + 2] === r && (n[i + 3] = 0);
  }
  const xu = 9, Zo = xu * 4, Up = `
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
  class Bp {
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
        code: Up
      });
      this.pipeline = e.createRenderPipeline({
        layout: "auto",
        vertex: {
          module: r,
          entryPoint: "vs",
          buffers: [
            {
              arrayStride: Zo * 4,
              stepMode: "instance",
              attributes: Array.from({
                length: xu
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
      const c = new Float32Array(o.length * Zo);
      o.forEach((h, f) => {
        const b = f * Zo;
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
  function $p() {
    return {
      sprites: [],
      extra: [],
      tileCursors: [],
      pointers: [],
      cursorScale: "auto",
      cursorSteps: Qh,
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
  function Wp(n, e, t) {
    const r = n.atlasWidth ?? e - n.atlasX, i = n.atlasHeight ?? t - n.atlasY, o = Math.max(1, Math.floor(r / n.strideX)), c = Math.max(1, Math.floor(i / n.strideY)), d = o * c, h = n.tileCount ?? d, f = n.tilesPerSet ?? h, b = Math.max(1, Math.ceil(f / o)), w = Math.max(1, Math.floor(i / (b * n.strideY)));
    return {
      tilesPerRow: o,
      tilesPerSet: f,
      rowsPerSet: b,
      setsPerTexture: w,
      tileCount: h
    };
  }
  class vr extends ol {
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
      __publicField(this, "overlays", $p());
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
      }), this.mapTexture = this.createUint16Texture(this.mapHeight, this.mapWidth), this.mopTexture = this.createUint16Texture(this.mapHeight, this.mapWidth), this.pipeline = this.createPipeline(), this.overlayGpu = new Fp(this.device, this.presentationFormat), this.frameGpu = new Bp(this.device, this.presentationFormat), this.overlayGpu.onSheetLoaded = () => {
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
      return e.cursorScale !== "auto" ? Math.max(1, Math.round(e.cursorScale)) : Kh(this.devicePixelsPerTile(), e.cursorSteps);
    }
    animating() {
      return this.overlays.show.tileCursors && this.overlays.tileCursors.some((e) => !!e.march || !!e.throb);
    }
    tileCursorLayer(e) {
      const t = this.overlays, r = lc[t.palette] ?? lc.x11, i = this.cursorUnit(), o = t.cursorStyle, c = 0.5 - 0.5 * Math.cos(2 * Math.PI * e / this.throbPeriod);
      return t.tileCursors.map((d) => {
        const [h, f] = this.worldTileToDevice(d.tileX, d.tileY), [b, w] = this.worldTileToDevice(d.tileX + d.tilesW, d.tileY + d.tilesH), g = i + Math.round((d.throb ?? 0) * i * c), k = Jh(d, r, o.look ?? "bevel");
        return {
          l: Ss(h),
          t: Ss(f),
          r: Ss(b),
          b: Ss(w),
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
      return e.pointers.flatMap((r) => Zh(r, t));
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
      const o = zp(r * 2, 256), c = new Uint8Array(o * i), d = new Uint8Array(t.buffer, t.byteOffset, t.byteLength);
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
      const t = await Hp(e.url), r = this.device.createTexture({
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
        info: Wp(e, t.width, t.height)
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
  function zp(n, e) {
    return Math.ceil(n / e) * e;
  }
  async function Hp(n) {
    const e = await new Promise((t, r) => {
      const i = new Image();
      i.onload = () => t(i), i.onerror = () => r(new Error(`Failed to load tile texture: ${n}`)), i.src = n;
    });
    return createImageBitmap(e);
  }
  const Vp = [
    "webgpu",
    "canvas"
  ];
  function Tu(n, e = {}) {
    const t = e.prefer ?? Vp;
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
          renderer: new Rp(),
          context: i,
          webglContext: i
        };
      }
      if (r === "canvas") {
        const i = n.getContext("2d");
        if (i) return {
          backend: "canvas",
          renderer: new Ap(),
          context: i,
          webglContext: null
        };
      }
    }
    return null;
  }
  let Eu = j(Ft([])), Au = j(Ft([]));
  function Yp(n) {
    O(Au, n, true);
  }
  function qp(n) {
    O(Eu, n, true);
  }
  function es() {
    return [
      ...a(Au),
      ...a(Eu)
    ].sort((n, e) => (n.zIndex ?? 0) - (e.zIndex ?? 0));
  }
  const jp = [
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
  function Xp(n, e) {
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
  const fo = {
    fullSpeedScreenPxPerSec: 2400,
    rampMs: 2e3,
    minFactor: 0.15,
    curve: "smoothstep"
  };
  function Gp(n, e) {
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
  function Kp(n, e = fo) {
    if (e.rampMs <= 0) return 1;
    const t = Gp(n / e.rampMs, e.curve);
    return e.minFactor + (1 - e.minFactor) * t;
  }
  const Jp = {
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
  function Zp(n, e, t, r = fo) {
    const i = Kp(e, r), o = r.fullSpeedScreenPxPerSec * i, [c, d] = Jp[n];
    return {
      screenDx: c * o * t,
      screenDy: d * o * t
    };
  }
  function Qp(n, e, t = fo) {
    let r = 0, i = 0;
    for (const o of Object.keys(n)) {
      const c = n[o];
      if (c == null) continue;
      const d = Zp(o, c, e, t);
      r += d.screenDx, i += d.screenDy;
    }
    return {
      screenDx: r,
      screenDy: i
    };
  }
  function em(n, e, t, r = 1, i = 1) {
    const o = n.worldTileToScreenRect(e, t, r, i);
    return {
      x: o.x,
      y: o.y,
      w: o.w,
      h: o.h
    };
  }
  const tm = {
    edgePx: 64,
    maxVelocityPxPerSec: 1200,
    ramp: (n) => n * n
  };
  function xs(n, e) {
    return n >= e.edgePx ? 0 : e.ramp(Math.min(1, Math.max(0, (e.edgePx - n) / e.edgePx)));
  }
  function nm(n, e, t, r, i = tm) {
    const o = (xs(t - n, i) - xs(n, i)) * i.maxVelocityPxPerSec, c = (xs(r - e, i) - xs(e, i)) * i.maxVelocityPxPerSec;
    return {
      vx: o,
      vy: c
    };
  }
  class Pu {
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
  const La = "cabinet-voice", hc = [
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
  ], pc = [
    ...hc.map((n) => new RegExp(`^${n} \\((Premium|Enhanced)\\)`)),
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
    ...hc.map((n) => new RegExp(`^${n}\\b`)),
    /^Microsoft (Zira|Hazel|Susan)\b/
  ], rm = /^(Albert|Bad News|Bahh|Bells|Boing|Bubbles|Cellos|Deranged|Good News|Hysterical|Jester|Junior|Organ|Pipe Organ|Superstar|Trinoids|Whisper|Wobble|Zarvox|Ralph|Fred|Grandma|Grandpa|Eddy|Flo|Reed|Rocko|Sandy|Shelley)\b/, mc = (n) => {
    const e = pc.findIndex((t) => t.test(n.name));
    return e < 0 ? pc.length + (rm.test(n.name) ? 1 : 0) : e;
  }, gc = [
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
  ], Oa = "cabinet-voice-you", zr = {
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
  }, xt = Ft({
    name: "",
    you: "",
    voices: [],
    volume: zr.volume.normal,
    rate: zr.rate.normal,
    pitch: zr.pitch.normal
  });
  let vc = false;
  function yc() {
    var _a2;
    const n = ((_a2 = globalThis.speechSynthesis) == null ? void 0 : _a2.getVoices()) ?? [];
    xt.voices = n.filter((e) => /^en\b/i.test(e.lang)).sort((e, t) => mc(e) - mc(t) || e.name.localeCompare(t.name));
  }
  function Yr() {
    if (!(vc || typeof window > "u" || !globalThis.speechSynthesis)) {
      vc = true, xt.name = localStorage.getItem(La) ?? "", xt.you = localStorage.getItem(Oa) ?? "";
      for (const [n, e] of Object.entries(zr)) {
        const t = Number(localStorage.getItem(e.key) ?? NaN);
        xt[n] = Number.isFinite(t) ? Math.min(e.max, Math.max(e.min, t)) : e.normal;
      }
      yc(), speechSynthesis.addEventListener("voiceschanged", yc);
    }
  }
  function wc(n, e) {
    const t = zr[n];
    xt[n] = Math.min(t.max, Math.max(t.min, e)), xt[n] === t.normal ? localStorage.removeItem(t.key) : localStorage.setItem(t.key, String(xt[n]));
  }
  function im() {
    return Yr(), {
      volume: xt.volume,
      rate: xt.rate,
      pitch: xt.pitch
    };
  }
  function sm(n) {
    xt.name = n, n ? localStorage.setItem(La, n) : localStorage.removeItem(La);
  }
  function Fa() {
    return Yr(), xt.voices.find((n) => n.name === xt.name) ?? xt.voices[0] ?? null;
  }
  const om = () => {
    var _a2;
    return ((_a2 = xt.voices[0]) == null ? void 0 : _a2.name) ?? "";
  }, am = () => {
    var _a2;
    return ((_a2 = Mu()) == null ? void 0 : _a2.name) ?? "";
  };
  function lm(n) {
    xt.you = n, n ? localStorage.setItem(Oa, n) : localStorage.removeItem(Oa);
  }
  function Mu() {
    var _a2;
    Yr();
    const n = (_a2 = Fa()) == null ? void 0 : _a2.name, e = xt.voices.filter((r) => r.name !== n), t = (r) => {
      const i = gc.findIndex((o) => o.test(r.name));
      return i < 0 ? gc.length : i;
    };
    return [
      ...e
    ].sort((r, i) => t(r) - t(i))[0] ?? Fa();
  }
  function cm() {
    return Yr(), xt.voices.find((n) => n.name === xt.you) ?? Mu();
  }
  function ho(n, e = Fa()) {
    const t = new SpeechSynthesisUtterance(n);
    return e && (t.voice = e, t.lang = e.lang), Object.assign(t, im()), t;
  }
  const um = (n) => ho(n, cm()), al = [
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
  ], ll = al.flatMap((n) => n.tools), ss = Object.fromEntries(ll.map((n) => [
    n.id,
    n
  ])), dm = Object.fromEntries(ll.filter((n) => n.shortcut && !n.disabled).map((n) => [
    n.shortcut.toLowerCase(),
    n.id
  ]));
  function cl(n) {
    return "$" + n.cost.toLocaleString("en-US");
  }
  function Cu(n) {
    return `${n.label} ${cl(n)}`;
  }
  function fm(n, e) {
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
  const Iu = {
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
  }, hm = {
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
  function pm(n, e, t, r) {
    const i = hm[n];
    if (!i) return false;
    const o = eo(e, t, n);
    for (let c = o.y; c < o.y + o.h; c++) for (let d = o.x; d < o.x + o.w; d++) {
      const h = r(d, c);
      if (h !== null && h >= i[0] && h <= i[1]) return true;
    }
    return false;
  }
  const mm = (n) => Iu[n] ?? 1;
  function eo(n, e, t) {
    const r = Iu[t];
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
  function gm(n, e, t = false) {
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
  function vm(n, e, t, r, i = false) {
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
  const Ru = "micropolis-sound";
  function ym() {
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
      const e = JSON.parse(((_a2 = globalThis.localStorage) == null ? void 0 : _a2.getItem(Ru)) ?? "{}");
      return typeof e.speakPies == "boolean" && e.speech === void 0 && (e.speech = e.speakPies), delete e.speakPies, {
        ...n,
        ...e
      };
    } catch {
      return n;
    }
  }
  const Lt = Ft(ym()), Kn = new Pu((n) => `/sounds/${n}.mp3`), wi = new Pu((n) => `/sounds/${n}.mp3`), wm = {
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
  }, bm = {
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
  function _m(n) {
    return bm[n] ?? null;
  }
  const ul = (n) => `tools.${n}.label`;
  function Sm(n) {
    return typeof n.action == "string" && n.action in ss ? ul(n.action) : n.submenu && n.label ? `pies.${n.label.toLowerCase()}.label` : null;
  }
  const er = Ft({
    last: ""
  });
  function km() {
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
    }, dl(ul("road"), "Road"), setTimeout(() => {
      er.last === "Trying\u2026" && (er.last = "Nothing started in two seconds: the synthesizer may be stuck. Reloading the page usually frees it.");
    }, 2e3);
  }
  let xr = {
    token: "",
    at: 0,
    heard: false
  };
  const xm = 2e3;
  function dl(n, e, t = 1) {
    if (!Lt.speech || !e) return;
    wi.stopCut();
    const r = {
      token: n ?? e,
      at: performance.now(),
      heard: false
    };
    xr = r;
    const i = Lt.speechSource === "custom" && n ? _m(n) : null;
    if (!i) return Na(e, t, r);
    Lu(), wi.play(i, {
      cut: true,
      volume: xt.volume * t
    }).then((o) => {
      xr === r && (o ? (r.heard = true, er.last = `Recording said "${e}"`) : Na(e, t, r));
    });
  }
  function Lu() {
    const n = globalThis.speechSynthesis;
    return !n || !(n.speaking || n.pending) ? false : (n.cancel(), true);
  }
  function Na(n, e, t) {
    const r = globalThis.speechSynthesis;
    if (!r) return;
    const i = () => {
      if (xr !== t) return;
      const o = ho(n);
      o.onend = () => {
      }, o.volume *= e, o.onstart = () => {
        t.heard = true, er.last = `Synthesizer said "${n}"${o.voice ? ` (${o.voice.name})` : ""}`;
      }, o.onerror = (c) => {
        c.error !== "interrupted" && c.error !== "canceled" && (er.last = `Synthesizer could not say "${n}": ${c.error}`);
      }, r.paused && r.resume(), r.speak(o);
    };
    Lu() ? setTimeout(() => i(), 30) : i();
  }
  function Ou() {
    var _a2;
    Kn.enabled = Lt.effects, Kn.volume = Lt.volume, wi.enabled = Lt.speech;
    try {
      (_a2 = globalThis.localStorage) == null ? void 0 : _a2.setItem(Ru, JSON.stringify(Lt));
    } catch {
    }
  }
  function Or(n) {
    var _a2;
    Object.assign(Lt, n), Ou(), (n.speech === false || n.speechSource) && ((_a2 = globalThis.speechSynthesis) == null ? void 0 : _a2.cancel(), wi.stopCut());
  }
  function Tm() {
    Ou(), Yr();
    const n = () => {
      Kn.unlock(), wi.unlock();
    };
    return addEventListener("pointerdown", n, {
      capture: true
    }), addEventListener("keydown", n, {
      capture: true
    }), Y.registerSound((e, t) => {
      Kn.play(t.replace("-", ""));
    }), () => {
      removeEventListener("pointerdown", n, {
        capture: true
      }), removeEventListener("keydown", n, {
        capture: true
      }), Y.registerSound(null);
    };
  }
  function Em(n) {
    const e = wm[n];
    e && Kn.play(e[0], {
      speed: e[1] / 100
    });
  }
  function Am(n) {
    var _a2;
    const e = ul(n);
    xr.token === e && xr.heard && performance.now() - xr.at < xm || dl(e, ((_a2 = ss[n]) == null ? void 0 : _a2.label) ?? n);
  }
  const bc = 0.6, Pm = 1.8;
  function Fu() {
    if (!Lt.sorry) {
      Kn.play("bop", {
        volume: 0.5,
        speed: 0.6
      });
      return;
    }
    const n = bc * (Pm / bc) ** Math.random();
    Kn.play("Sorry", {
      speed: n
    });
  }
  function fl(n) {
    if (!n) return;
    if (!Lt.speech) {
      Kn.play("woosh", {
        volume: 0.4
      });
      return;
    }
    const e = n.label ?? "";
    dl(Sm(n), n.submenu && e ? `${e}?` : e, n.disabled ? Lt.disabledVolume : 1);
  }
  function Mm() {
    const n = {
      token: "thanks",
      at: performance.now(),
      heard: false
    };
    xr = n, wi.stopCut(), Na("Thank you!", 1, n);
  }
  function Cm() {
    Kn.play("bop", {
      volume: 0.8,
      speed: 0.7
    });
  }
  function hl() {
    Kn.play("bop", {
      volume: 0.6
    });
  }
  function pl() {
    Kn.play("oop", {
      volume: 0.8
    });
  }
  function Im(n, e, t = 1) {
    const [r, i] = n, [o, c] = e, d = o - r, h = c - i;
    if (d === 0 && h === 0) return [];
    const f = [];
    if (t <= 1) {
      let w = r, g = i;
      const k = Math.sign(d), _ = Math.sign(h), v = Math.abs(d), T = Math.abs(h);
      let M = 0, E = 0;
      for (; M < v || E < T; ) E >= T || M < v && (M + 0.5) / v < (E + 0.5) / T ? (w += k, M++) : (g += _, E++), f.push([
        w,
        g
      ]);
      return f;
    }
    const b = Math.ceil(Math.max(Math.abs(d), Math.abs(h)) / t);
    for (let w = 1; w <= b; w++) {
      const g = w / b, k = [
        Math.round(r + d * g),
        Math.round(i + h * g)
      ], _ = f[f.length - 1];
      (!_ || _[0] !== k[0] || _[1] !== k[1]) && f.push(k);
    }
    return f;
  }
  const ml = "smoke-puff", Rm = 1, Lm = "airplane", Om = 3, Fm = "x11-sprite-plane.png", Nm = 48, Dm = 48, Um = {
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
  }, Bm = [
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
  ], $m = {
    schema_version: Rm,
    id: Lm,
    engineType: Om,
    sheet: Fm,
    frameWidth: Nm,
    frameHeight: Dm,
    defaultMeasurements: Um,
    frames: Bm
  }, Wm = 1, zm = "helicopter", Hm = 2, Vm = "x11-sprite-chopper.png", Ym = 32, qm = 32, jm = {
    hotspot: {
      kind: "attachment",
      x: 40,
      y: -8
    }
  }, Xm = [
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
  ], Gm = {
    schema_version: Wm,
    id: zm,
    engineType: Hm,
    sheet: Vm,
    frameWidth: Ym,
    frameHeight: qm,
    defaultMeasurements: jm,
    frames: Xm
  }, Km = 1, Jm = "train", Zm = 1, Qm = "x11-sprite-train.png", eg = 32, tg = 32, ng = {
    hotspot: {
      kind: "attachment",
      x: 40,
      y: -8
    }
  }, rg = [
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
  ], ig = {
    schema_version: Km,
    id: Jm,
    engineType: Zm,
    sheet: Qm,
    frameWidth: eg,
    frameHeight: tg,
    defaultMeasurements: ng,
    frames: rg
  }, sg = 1, og = "ship", ag = 4, lg = "x11-sprite-ship.png", cg = 48, ug = 48, dg = {
    hotspot: {
      kind: "attachment",
      x: 48,
      y: 0
    }
  }, fg = [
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
  ], hg = {
    schema_version: sg,
    id: og,
    engineType: ag,
    sheet: lg,
    frameWidth: cg,
    frameHeight: ug,
    defaultMeasurements: dg,
    frames: fg
  }, pg = 1, mg = "monster", gg = 5, vg = "x11-sprite-monster.png", yg = 48, wg = 48, bg = {
    hotspot: {
      kind: "attachment",
      x: 40,
      y: 16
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
  ], Sg = {
    schema_version: pg,
    id: mg,
    engineType: gg,
    sheet: vg,
    frameWidth: yg,
    frameHeight: wg,
    defaultMeasurements: bg,
    frames: _g
  }, kg = 1, xg = "tornado", Tg = 6, Eg = "x11-sprite-tornado.png", Ag = 48, Pg = 48, Mg = {
    hotspot: {
      kind: "attachment",
      x: 40,
      y: 36
    }
  }, Cg = [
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
  ], Ig = {
    schema_version: kg,
    id: xg,
    engineType: Tg,
    sheet: Eg,
    frameWidth: Ag,
    frameHeight: Pg,
    defaultMeasurements: Mg,
    frames: Cg
  }, Rg = 1, Lg = "explosion", Og = 7, Fg = "x11-sprite-explode.png", Ng = 48, Dg = 48, Ug = {
    hotspot: {
      kind: "attachment",
      x: 40,
      y: 16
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
    }
  ], $g = {
    schema_version: Rg,
    id: Lg,
    engineType: Og,
    sheet: Fg,
    frameWidth: Ng,
    frameHeight: Dg,
    defaultMeasurements: Ug,
    frames: Bg
  }, Wg = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAhAAAAAwCAYAAABAM0OWAAAOXElEQVR42u1d7XXjKhAd3tkmsg2kDEtlpAGnDKQynAZchlAZbiApg/cjHi3GfAgJoUGee05Odp3EBsTM3LnAAMBgMBgMBoORCMFDwGDkwzAMuus6aJpmek0pBUqN0DSnp9e7roO2bdkOGQwGw8TpdNI8CoxXgvZASqmHYXh6fRgGthEGg1El/tuaPDCJYLwSlFLO103lgXH8xAm/eDQYjBWZGGdY7FBiONoccSkNtgIxDEPVtsF2Hbd3rbU+nU5aSsljxWCkOtBXD5xSygdHwgTCP1eOGJBchKF24nD0Z5aLQGittZFHMYlgMFIczD1Y6mEYXtJ4pJST80BHwgTC7WiPHIyQMKACcTRixHM6njwwiWAwFmYor0ggTPKAZIqdh588HJlAYD+P1D97iYZJhNsHoO0ziWAwEh3M+fz9kgTCRR5eVYV5dfIAAHA+fx+yj0wi5pMIe6yO6gseOgmgD9OfA/RlK2x2CuPr6+9LOoyu6wDg3278rutAKQV93/NZfwDQGrTvpMKRHKmLNB5pGcOGUgq0pulo9VNsK4O+74VSCq7X94fTOV3XQS4SQSnAoe9DQ68dU38084fiBOJ8/qbv6Cf724Y8oOMoSR4oZwG/Wap+cDRKqUMXUjoqkW7bVthBEUDTPLZtmPhDkCtEIt7eLtC2bTYSYSoaEyvX+0c5+6gyhTbl7A+rJqxAPE7uyf7WSeku8tC2Lby9XYorD1SzgNPppE1VprQj3ws1EOkcc86c/5RIhB3E9ggKfd8LKeUqJQL3UQ3DoH19qD1gk48XrJqUAfU9EDoAbO9cJ2jvecC+79VnVw0CCuTBN9ZHlPT1r/lqKaU290BIKQ+1nupa36e2J4JS5c+7T5i9JwKPfvuqmFLbV+Fr41Hmdy1trn3cscgM6U2UZuCPEQmfM3SRB7gHDkpGTM2p2DURco4XBcOx9kA8zKc9A1jOsTE3CPqIxN7kkGKbkFT6SEQKaaC2Cdk8fXcEAmHHiBo2Ch9i7Gs5hZFioDaZoKY8UMwC7LaYioNZrU9Kqa26GasNnooDshWIvTPxNW0w3wPH2rQJF5HYmzCZ7aASbENKRCyxoXyXiq/ttZ7QoajyzCX2VY99DQpEKonwGTkV5YFqFhCqvmiSCBzbpe19eo4ElgpcCsQujtDyhUuCjusZ+dQ5ChU3fctmVHxRSIlI8UUl7HQtgdhzOXdNn+z+GAUSmfSwAhGf+D5joKg81JoFuArtpBIAqmuvVBSItZkrEpCaJN2QTVNqo0+JmIOt7HBpwA0lY3vM/bVF3Hx32uzRj7lEqMZll+oJhM/JziEPVJSHWD9qUoFSlAifs6UUICgtYaTOCV9Qo7z5FR3uVnaQU2FZokRsMY9s37bGjqnsPcE+remPa0mudFBO6Yfd5hpUkyfjNe/BSD3VQDVr2VJ5yO2QfBknxWdgr1GnOMlQxkNlPlHbA7FkrFzkgfImrZAdr7WxnOvLVpXaWSRiq0CcgyBSOykSIEX/Nv7e/50yj0rHs1QCUXLc/+QkDk3TAH59fv4AwG36+b0io1ZKwTiOJAsH9X0vmqZ5Omdtn3MH+K3zIKWEpmlAKaXX9AmrVeIEWFNYyXdGHJ/LOI6kxhzH9j6OU/vv4619dTSklN7z8JQqXX59/YXLZf84a46tayxD42wX/rKeEbkExtXPUP/X2NpaezLbdL2+A8Dj+Nq+Z4eia3oYhn/tbVtQw+BsR2yMS9ul+XlN0zh9q7r3zRecXW1GXwozl1m7rlsV88w23PsA5jOZ016llPbZ65r2/cllsMagTo7z42NwDjxlItG2rTCLtbjIw/X6PpGHXI6oRMDIQXa2IG0AoLu+h0brWSQiVExnKyertdZIdOzPM0mQ/frPz2eQ+Pj+3vyZEELknte2A2ma5sm5esmDENBJSbI8u+2HctpYaN6tsXv8rtQF2raHYRjA5X+2HG878BgBF9YGXHOeQcLepvWBd5zGDhOU3M8wJU4u7Qu2Hcc2JPwtTaqGYdBLxvvPmgFxEQfEbwW+W9DIqRKJtm0Fyj4h5WGLzN7HlHOQEqoqRN/3AqTUnScLM0lEzAFsmeW4GLwvG8fXbQXCtpdQNp/b0YUyRHveucjD9foOTQNkyYNPfZg7P4Zh0Jhhm76gRFvnKBHbZuvjkxL4e7/JvurZ0sD2O6Yn6LrnMS6phLRtC6fTaRWJwOfRNM2kVqMKYRI8+/+u111/syYeJBOIueuePgXC838NAFkyrS0Chk95ML9vmdmbbD8kIc6RESmqEEgi+r4HKaW+Xj+dJCIWVE2WvjV842y/7itl7fr7LWR21/iESIRNnE3y8PZ2ASHKEIfT6aSXBs3QHLg7Yq8PUx5p2EVc1841nz/0KREQWNJbn7j8C7aWX9sriZsC79Lga5J1s4z++/sVvr7+TraJ1y6cz9/T6ymv+X7ncnmD0+k0EcA1CgQ+i3EcRdM0WkoJSimQUj7MR58yju1A0uAgGNsuYaRumAopELHP2JtI+O62cJGHHJliQD4UPgcX2lATM/pUKTGHnJhCJKQEJ4mIBZRN1SwhHurLh4KwTaRdeyBmy+wZTWEcR6GUimbpPvJQQnVA4uBa0tkDWmttElMzO1dqXPx45syfmBqXl0A0ziW49/frNI/NgLsmsPrew/xuBjycuxlIifjt60X/Bt4L+vv7b1wAX//n62/3RPhmJMQ3uN1O8PFh/+zxd5S6TX3ItQfiHh8fSIAZJ1wbJo0Yln3eRN9QA+glF3OYnTQlmBSHLWa0rwR5QAfqIg+m011q2FqD7jr5JB8mj9mGQPmsFJG4b+x7yMJiROK+PLNp21KJ9OfnD1wubw/Z/9xnugWRNi81c81hx02pIAstWeDOdhyncRyBwkGP0HgtmW9IkkLzwNj34LSBvu+F1lrnmiOuJau2bQXu/VlDiubYbizor+mTY1/UtDE0pOiGNmqX8oNmsjhnLPB3TeVly7bGFQjLgNOk21v097zvqXXW7CsWFIQQIqQ8zMkcli4N+OTDHDIpFTlxmRIhdWxn+lzVJZ8Q8TspU5byUk9hbK3AuezNRR5wya7UfodxHIVNIpCExTLWOVnt3O92xn27dQ+b8SzCujrbdz0fHHOfDaCCqAF07kTLDLh2thtZQo2qWyVPkYSWNM12+trkShi3Dsg5xsxu767L1XohwKoDkVoyutQZc1eVPV+dh63OObvOYGPdhvP5W5/P3xoAnv699vuc38Hz7mabSqpBc8/I71VjIXbxkV0HwlWYZq9z5ZEiUdoY/+KwL+qa82XO09AX9mvOl92mHHMu5EdcS5Nzik3lmMe+mglzS8TXcGPo2udUW1Xlrf1KfAlj4fG1z88f+Pi4PWSHexxfmyNH+45qutZ9tzhC6JMPzZ8vYZ85pcTS2QOOM2YRPz+f8PFx8y5nlFi+iDlg16kkIQTo+/FUcwkD/79HhmAuY/iUB3PJrvSzX9OvOftkfIrKnFMYZrBesmwZ8h+h95NS6pgNrPGXJmlY+qxNm3X59BrmUMwvl1Yf1rZ5b7+4uBNA/DKtNRUmc1e6i5WRfbgyOVA5Dd9rTqZWE/OPVeujVOnUViRcCsTe7cU2hpQH+5puyqWr59pmrB+YYYdU0LWVKNcorqGqrRSqglK7CyNXjKipD3Ypa6gRpuRGmUC4yEOqMedYeoldZGNLiKHPqF1GDJXiDkm5FLNhLOm+11JFyjibxNkmDzU5UN89GDmJ0Jr3WmOTUsrJ/lOeTanbUUO2W2scq+1iqurJAwUFYo7BeMlDwuVYuS5yymngsQttKBtBjPzElAiK/aFyF0aMPPiUB8q3WZZSCLfKaJe0x/ZbthIXyka37n9tNwGn+qPa2lw1gdhLgXAZjG00pnxrG1lqW6ldJV2rjJh6pXoNSgRFArFEeahNxdr6Ns7FBMLiEEuDublkYauXoWe4NXmi5gtzJaI19WOy78Q6P6xARCayy7gMmRmy7qre8eHVdhvnHOWhViUCM3sqBGKt8lCTLB0ipHu2a4t5in4s9PxK2L5P/ayZQFSfzbMCsdyofI4Pg2lOo8p5pCqHg6ola0wJWLiHAJ8bdSWCkgIRUh7MIJRy5JoyifDZP4W5sYWPMFWXvdbuXfOm9jjGBKKwYdjZobn7fG8nYi5bbGFUFCZaTeuQc3bM26QhpHZRCxRUFIiQ8hDKaOeQCcrLGUfa0JcawPGZl7T7oxEICoryaxGI3/qR2qVA7PUQkETEjkoe0YlQNuS5xCFV8aIU3CgoEDHlYY79zCES1G2htuOoeey+rM+15xpHRMZiBcImEPvufoaXyURqWofMmSFSVCL2ViBSlYejkNPQHHsVArGH4khlHxijHP7b6o3x9jUKEAIElUupSsGqhkiyEpkQQuB9J+KOpdXq7ndnwPX6/lD/vus62JNE+K7zLkEect9t0bYtPiYxGRbRufVKsKtb7lV9UJjY4SJExoEIxF6O04f7PeoPRnbkpYxaIO5+J8d79X0v3t4u0LYtGRKxB5H2lEbPeiV3LUHCnlsULqfbOnGornQxg+EgEEWqn6UiVvWxdvA6JJ09EXvsgVi75+GIiJWnPoICcfS9XYwXUyButw+SHR7HURw5C3m4TOhF1WVUIjAj2zP7vFzein6e2Ufse07loUaIJ3X9WGjbVtR4WRWDEWTFFDZQhtrHT+n4SoRxZLd4MS37s7dWAVBdA4CpsNArKw8MBmNzcr6N48Tsx876mCUzSpMIzMZRnSm1Rox2YKogW342kiO8dhgAXlp5YDAYlakOrkIz9nlszv4ZpYHFkUofbyu532avPjIYDEZ28uC6rOoVijkxGBzUGQzG0ZFtE6WvzsLRj00xGCHgkgUfrWMwGEfDn1xvhOuu9q53pUZoGvX0+sNpAQbjBUgEg8FgMBgMBoPBYLw0/gcTjWyen08+0AAAAABJRU5ErkJggg==", zg = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAQAAAAAgCAYAAAD9qabkAAAHjklEQVR42u1d7XXzKgwWPVkiXcb2GO8C6RiYMZIF7hg4y6Rj6P5IlCgEgzBg0zack1O3tUGgr0cSJgoWNARA398VgIJ3+7MNEVCptwz8TuYCIH1y7nm339u01m++/7C2kyq/xLvze6TP5BqlNxJ5t7/ojCU6WH2wms/+dSSC2D7t1lrUWiP9/Ak0/wYUnqsfvH2U8Pwha1RSCYke+oTGpc8aRoAveinjoxSonwSpjTFqHHWzhqo1/ubIfkznUmT/I0f5tdYYE9JSSrjUGNUyAlwQ+KK7DMgRFmOMatmrDsOg+r5vHqVM0/SSn4it6xr8bVb2JQ/drCoCAEo81dahRGkkssYz5LlC6zvnndb0UETnWsYqZb4UnlCoElvPNfnbrOzHHrgtIHZddzcCt+viE9lacbcyZK7QcuWSKvlahiAXYtfM/fA8hdTzt5LzWkP2P1LgBi0iwb7z+T8AuIiEYQkcKV1JyA0H1sqJ8DWcpgmstff6ujQPwuPBmt4JAbAfhqqJ19zcT9/3MAyD0loH9ym0lPNaS/Z3KZ1M0/T0e9f9g/P5HLxnDe8zDIO60vNAIefzWdUQwlKMCPU1DINyDam1FvthgJxYsAT9XIioP86DuXu2in+n23peNykZ1QJ/c5tPzl0eVIEdWmvsug6pWWuRx1hd12EsXi0Jf2gsRHwKR2IhyRIksnVshwBorUVE3AyixuLsliA1yaakjxb4K33elXOeg1uS29ilEnazOAgAMI4jPIcEZ9X3/SqJIK01TtMEpBBXJHIBgM9VEUho0Ql6lkIfFuA+Z6WUcukwxkRDgqXeKfbcOI5gjCk2pvQZ37x5qJrrkamKMNdia14X9TzknfQhJAeitYghAPK45HXJ60usUCkE4NKBiDQ+AlyKIgDJve5YsYRoSt/uPXfPdmuHwwUlxqgmApIgk9Jr7s73cLjck30+emLJw9I8roV8Hgjgcvf+HIVn66BE8a67vp5DAFqQ2gbApcE1RAwaifpGhPviudcSmrkBcg1SbJ/EUnhK684NgWT9ayjj4XC508GNUc64KeEfd0Bzyh/qMybvvo/r9EobgdhzZASIlq7rxHro9p0cAnRdhwT9XbgLlUtOBG84DRye8U0pPjjqhUUKFADd+4BPoccPhwsej/sXCOxAwyR4npqMpbnS9TRNMI4jGmNUqfEkUHS/PwLAdfzjsYfTqX6CjMsBrUPpDUm3MfjvXjkjRfv+/oLT6VPFkBIleXP576OF66FUDlQK46lDsrBECP0MDZrK+ND97vjuwhhjVCgrOte3r4TZDwNM1opoJiMwjiMMw+DGaC/xYmxN5v5/OFxwvz8+Md+97vs+GJ9K+CHdDcqV0M1NpPYZ+z/FuqG5f319e5XR17fvb8/Kf+WhtfaJv6FGcsf75rmEmFLGSvHXqgaizyDExnD7/kixPNSpj8kPz2mqvolHMNOdNDdGWutFJRHezzAMivrg1y00Em4f4+majGDNxKcPZpJg1niPwVqLxhjFDY7PEMQ8ce1GoYh77dK7pNF+hpAB5HoSaztotM3BxeNx7xX8aZrgfD5HYU/IutLizSk7/Z088NzzD/rmvX8u/OXQv+97cEMiX6WgJPwPJcFC/8sJA0j4aa25R3ZDgZwwiCHZOw9preeaD3UgwIsjkhjG2BoRfUoppbVGmj/Rd70+ini6W8qkr69vOB6vg35/f8Ejjl4GJXNiIanySwQsxQNzhrqwlMeMJVGRE2ah61GoHNd1XVUDTeVg3/g1y8G+3A7RQGOXyIHQOs+FemR8JEYWEZDelBxHAwAa6XrpCUpcDqZpQu4QaE2kebDF2UiqBNTIhPqedSsPa5TAErKyIg+YQoe0IsNLQVCoFJoyNmWiqcX4sbQk5yuB8bZkXKk81OJx7rNuKdTdpBfrc5cDRUpkkaXjIyLy+PxmB5PgXg0kwiApOl4JS20ECnkAbvmvFn/9zVDrt08AuIAxn0+b0ZZ4/piM8+Sdj8fSZFupEDiEBE6nT0VVGNKXe9Iwh55QTX4OAZR+k8ln0WpY1NpzSe1T+GYmOHsgggigBPqYq7/TnoS6COAxv5Sk45K9AFvLTJbc3pBAEVrm3vbiSln6jTDajJM7iZ98nkDq24MEx3N3QkpCAM/r4Cg9w2Dp2L75SRxDzphbO4xc2ecbx3Id6Yui13oNlASIE7z1QQ1bGJKtvFPoHuLHc0x+eTIAISFbUxlLzXlLfpWQfb5dmCP3jyXE8PeuJ2tB8m56quenOjYvvUiPYXKPcypF1xbnCdQ6VzFn3Ne8xid03T8AAHjN06SP3+Kc18h5SWhLORSUaEG8liN5xSY7N8XheS3P71qrLZBIDWv8m9AHzz2UgOIteOSWjgRLkXtJ2FZMX30QvVTMz8cIGYAt2xbHk2+RB5EagVrnQm6V+/mNx88XPbPR9dS1lLRF5d8SifwV9NGSR27hWPDSektt8VZgvqOpZmtpD34oPltzLOmRW3RfLn2t7AeJzbnkUWRb8bd2o6Pms7/D8f09cG2jj1Zq27W/k+H9fZR5bfdegp/dWkQftTzxb/TIDcjP8oTC+6ug3+jjraA/u/0P+rggDXgUNLkAAAAASUVORK5CYII=", Hg = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAKAAAAAgCAYAAACVf3P1AAACr0lEQVR42u1bUXKEIAxNOnsv4GTRkwEnoz8bG6nbKqgLbN5Mp2tbnUieL3nBAigUCoVCoXgDsOZk732Sx8451CVV3ALvfUopJQBIAJCMMctnXR3FLeRjAubIlVGheIVH6YkhBCajKOgIkNJwD1v+s5ZbDY7XOVfdYjWdFP4yxgyrgHmb0fr9ycok4255jb9q1G+apqHbDGstWGvBGLNSeWsttEZCjhfwt+gRUbMkfNReYGQSokhm4tbi+Z1J2EI5Xsgn4usFX0q+PxP7S/UlWlDCFfk2ckNEY5oQeaNbybnSBJTiiFqFEMBaC0QE1loIIWze6zuVsHfyVZsQY8yVJmRzxFODow25MSZ57xMRLfeaN/rvMiav4uBYiWj5PGwJvqoMczKXJxgrxUWcfyQhMUacpglYZVgBt1TnznL8n/JJFY8x4rAEvJp88zyf01g/z1+52YMkZPJxCX5XT/gX+TgmbhlaJ1+zCggAP+Q7ETHG0vOaUMKRlK8bF4yIi/LwXK7kGCvLeIwRpRG5Wwn3Kh/H2oufaHYO6L0H5xwQ0SrhkmBHjrmfrHHs8zwjAKTcFV/tjvcqn4ixG2DpguSLnZeA0oXna18x2jmrNBFRyokuS/RZa7FH+eTveiNfcQmW5DhbAZ1zKBPGSZbJ/i+2rb8/sy+a5xll8l/2hPXbdpvbayMoX7UC3DAHbB5754RQ9kLA5hy0tzlfty64B+xxx1vlc0/Z5W1Aub49u917XDDix5JQki/GCIhY7bx5Fppfq6c53yUElE/188XHZ9H4zBehpRKGEFYvMcQYiwbg+TrLfd1RyFftglfkg9XuxUf+c5J0x7Vkyftoec2RDEcxAXlBeMditXX2oQRkY5KrY80IRhJwRKeLNU/7qxEFKBR3uWAln0KhUCgUCoVCoTiCb0mdhBMUJkvTAAAAAElFTkSuQmCC", Vg = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAYAAAAAwCAYAAAAYeq1+AAANKElEQVR42u1d25Xbug6FvPKbAq4bSAPzL00Bp4BpYBpIAbIKSAPTQAo4Bcj6nwbSgG8BKQDnw6YMQSBFUnx5TKzlNY7lyHxsABsgSAFUqVKlSpUqVapUqVKlSpUqVapUqVKlyrPKBesY1PGrsl/w9qpSpRo+q++UYjyrEa9jsdP4f/bv+Nm/P6sTcOh3CMNRpUqVSn7t5BC7823bzv+g759h4tu2xc/+HT77d7ADwbHZNvq671T29Tjt3duXlGNRCcdO8kv1v7ixjOYA8NbZX90P+Hn+A+r9E0QBs+G/9TeA8imj/+jKuKf91PGlGIe9vzG3F9evvU48Jgng/fb5rUfFqdTuMH0xO4J84/Ut1o0pavYbwtJBc2xUtEP7+vP8Z2ffufKZlPGC5UcHodqXop+7fwOV4nN5GT6QqcgXm6NHjVKldlPy5d8vZQsUHm4YuJlKft90uhwlAlDsX0r5fI000ColMzN+Fe1Qx0c/i9eWZ00NlRe9mPC/TwdqOibNfErX/PSLZT/mz+TUcHpdjuIAGmIAqfEjjBgfGzCLCULK8iTGP01T4hC9dEMRMgceq6/+qZBmI/K114EQ6ZhUqY+SMedq0MONs6T7FBdLJ6BLc16ipYyCOwBkwKadfexU0BoU4zjiOI5Gzx+e/dsY/EdIBYVaD4jVV7/7YlByk2oeTamPkG3N5SS22ha3XSZb8Ld7g3EcYRxHtMd4ONJ3yGsIHiWkVe28t7fvewQAOJ/P8Ld703p5xQAwGcBTsOPgSskXSquUrY+W81UKMdnSiTjtQhYFcAL8t3uD8/kMyo4om+I3P359+FaQEShEAUxs6PqXGv+u625/3+D7+ffif70MHzQtkIHN6RaXUi0yWf3OIoX28/wHpmlClk3xvXdWkYjBLAQbgcYxuj62bYvTNK0WtvWL2jnmRxqrFBHjWm46j8oW0HFTxl/ZDwCA0+kEAIDDMDR2RI/rsu69sY3hU0DNPUWi/d7r62tTrhLr26WM/+l0UhNGnEA3OwFq/DGpAyjVUIrtQKlKhhrPK05y9tFNqSj+27adMaLXgbLxDnddRgBYkRxGdjLotI7UlIF7igeAa85fMv4rfqB1AsGdVNiJ8FOA4tkcMiew+kLXdaAU5GXN7gqNdNwZQ0BjYzT+VEFSKUNohVfVPgobbkpejk70fY8SydE7gSom+6GIMWX+1E6ez2e+eNw46pb1d6JFAH3fwzAM0LatpwKkZj7awZtL+qZpAuwBmuHuBNTkqcnkq/5u7D+X0mf53dW+CV1oXAZW/BifhP9hGAokBjIGaF56ywmkdQCp05n+7UQ4ioOiw4ayMcrmhMGKPE6HsBMigpzmt1bvpf+bTuxyg2wiFv3jxp9GB1fjf/Fsj9OYbC3KbVyX1griCx9Tg/EHfdsfqzae6QXmNk4G/CNc89ELZqrmhq9vvDitaYRo83JdLqw++Nk8nU43AA0KGYRpmiScL/Qj3J4R2b41YSbkfnMTAxqGYWEg07I673THPJDKM9N+hWH+Vh4bpRBShYsKKOq9GvOt6xkjssVO2Q3jb8mG8q8FbOFfYHclslfkY071lkcCzPg7pLX2zZdUNUPxQvVStd90ves6eH19tbCRLu2+f5djg2OEpn6ordlvq/XtDRABaBdLxYnhXi4dk3OvBOj7fj7Mbsv4r5k/7Dy/536WDD1UjufNFWCmaZrfn7tp5Zh012lEdlvoQ0hYlvkyfMC/8L9FOZwuWthmQzFTAW740eHfnrXljWyo8Ue25KWMP2f+6GwrnEjY/GrbFtWiNM0mKAfL8W57XZErqmtt2xId8Nmpu8i3GyOBrutmjDfDfdz7vrcoEfXLLEStAtKlT1SnZMYZisWFYxfUM9szf5/fX7N+aaFUhd+qDRTYCjy0rVvXKbMDWFd63EozY2AGKU54OwAATjBwJpSZNZtzzxL+KU7CMrtoOrKKeqlDo07ab7HSLQqR1ol4O6iD5VhX65Gm6yb8E0fXhBhn20hAs0YQFC/fchjaK6iGyCzOK9RECigODBr+UuavwLVk/j798KvI6fteHE8a3pqu6xbplfH/1f0AuJ9rhKFSF7R4XAGet0kxIWU0EQBOfY/5KmiOzvNLjSTrT+YFf3nRlxIG7nyFCpXVXO6Fheuhijy6om3mxl+6Hl+W43yLBGYnoNrIsa8pHsCQDjdJCoiyO8aAEoW89safpnwocLquE5m/bPyTtNeYcuAMf+u6TiRFtH++gVl4SEzTVWqc27adjSb2iwF2WNROLybDwhl12nTo5qLp3EYaKVoYf4ecuF4HTYcquo61+nzrehqnq8c+tTM0HaRLXxF7uhsnh9Adk7yyZGTW+dxQSuuvPKZqHxpymnP+sRXYrAht284vPu6666a9GjpnEEps86LUIPGFPMhSTWOeY4obbmhkw5PyoT+Lti+ID2fL0gKlGfthyI0t1hR2OeE0jbl0PU0EsMq/Z6gOgtD5R7cqoO0qiGx1vZmqfcxtslkDCCVSDpSH32Q9IGgljkuFhMZpF4Ejmyq4wvYBIF/wlbDvz/yd52EzBZQS/0pi7nHIVx2UYSOYUA1RQriOapBtqn220z5Bjc9KIf52b1K52m5R5aUbi8COc2Y/FlJeVEpV5V8Y3i4DLRP/8nEcnPjwBV/K/OOkPPVkTLcIfDqdAh+zLuN/m/CE0YMt7EtOgJS25rChcgiMQslW3/d4q6qZ/4LTKYLxZBzHuX2k5Gtud9u2i8/VC9NtSkLTi47nnvcOr6hpONT8LscR9su5kMvk0qfi0LLdy/LCPO2lbaLjKenDNvbD9gMtsJgY+4HmR3+PLezT+VBz1Pc9ro+SzhlPahrPJ86+rjWqUswDSEEvGX/aB0yvuFjAKxrwTRii484VgRouN0zFI0Jb+Dc7gHRtpU7JxtjYG//0jiDmS9/fODpvg31u/Mn3nOWwD0j6QWA7fhfX7DbFKImWx0W1+4+uuvtV+8Ro44WXezWZrH4TJk1hf9yETYUEXxhmrDYhidiugpNy1aHTFy5t1TlKXc7fLuUZR3ebzNjXp7l8+rZtN12qg6jt8q3MO+wDvX4QTEael1jmkn/g//D9/HvlBOyrfWIYGf1uw+YGyJSv1IZTUgRqUKVdk1ROp5Ng4FKdcirjX9oHQBx7Ikd1vTc9znzL+NtjP/743jF5gcfFvt0eEpvqIJvTWS3HNXwIs38nZNwKjlt4u1pYpTtrpRxMk7zSJGUlS6rTFd3uv1UhoZPbuS5NuvOB9Ph32wkfV8ZxRF31jHu1Tyln8Jf/cKAQtpRjnxt/tXdimibrsdiZAtILPzxK6oQdOwzPiqZpWlUWqEhAMxEaBYgNumPg5zWYPjs2JfbJtlaaMtrlPB6zRDEU/9v7AGKvIc33R55GUONmx/y3TphMbYR10XLJj0W9WC8oc+xzgsOZ/6/uh3Nq8RBLiTmL9t94kQ5U38+/V+22r3WOm1LYf49jIY/sc1fUrbwoNWTsNNFEhuCCtviX9SCJ08XP/n2V7lTHmdvl/I/ZNzvajVueR0CGTAOZnMA0TbvSPgEcgJ9cz6SBRUool9Ct5oYQzDLnf2zSgVtSPpdFuJIYkb2i+uRFlwtjx2zrGcrQ0ocIJZ6XeUMhX/Nyz/lfEoxnDOJ08ajcK0NXTJFAZgfgPkCMAWXKF0IzTdPKCdB/bzP/nApgCr23WPUj5EplXJkiAd2iWKhzi1zbzJm++YFIUedltZtcl+5cM/9HxM+x2aczKfrqnqLiTkAisMvdytb3DYy2YM9E5QMWZTLQjfXTtuR6+HUVadekbhezUhaXhbGQ+M/9TOy2bVF3ro7aUauODNfj/ythb6sv5fdVtzgMHgU1wbf0+ylAzInI8eDz6hRi94srwTiOWuP/q/uR7Hm1tF3KKbljPyz7Nx2nTI/5iHy8wxfBYok659+mJqMCZEoBhWLzlZHnBjd3AtLBeXJ4HK+t9AHguvYkfHg6WoyJxvg/C75z9zNlRmH9Gwf3G9jL9/Nv7asM8Sl9zL0I9lgPQQ83R+u+87woNWg8Rxrq+Fz7tuafT95nOibV+LvM2SXi7vJQ5dd2D6jnnxziA/yrGbxctc4556Dcsdc5Ac1xwvgIfQrF/nUPVpGNf8rnEXwFJ1FqeambBC8DDZ9DjMWqSmXS1eDbj9H1r+QEXJ4oFRb/Fy3rtik9Di3cEeqZf8XZM0b0UfYB4Abgb59nrcvWPaUn/2RVRXQPmy9IDw0DuJaGckeQqm24jjxmYxwf+7K+vQwfi8VeuJ2rUzYZerbo4pL01F1LIHovUiCAvBDmtwiWMy9ZF3wfTTSlck3aJqzxn3ABmHIxgfFXqQLwzZ1tuTmXl+EDwVsRqeEN+cxg13tV4/9oktvQIQO5qRQz7jDk8X5VHoNkHuJ1ZoE7/spoeKsxr5LOAakUVK70T5VHkTx26aA34D75KF4ieSniMX0BnVmVKk5+gJ55lfv8qypVCjOe1bhWeQrJ8PjHKlWqVKlSpUoVjfwHayNAk4W2lYEAAAAASUVORK5CYII=", Yg = "" + new URL("../assets/x11-sprite-monster.CQ0rjkuc.png", import.meta.url).href, qg = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAJAAAAAwCAYAAAD+WvNWAAAE20lEQVR42u1c7ZKrIAwNTt9LeDL1ydQn4/4xTjY3+NEaSHbLTGcr1e054eQDpAJ827dpt77v8zAMeRiGvHVl7Me/+JKuxfNbtHme7353pnwOOP24RtP273x2di49puN4F9+LGzulFKQTY4wwjiP0fZ9jjBBjzOM47p+v6xo2Q+a+73/0UxHhMen/0bb/81gr8MkAEAjfHTPyQBwoIo4LsW/9QUtA+L3DMORlWbhNRUHEGGGaph/n0GvWdQ10HD6xfSh57bIsME3T/vkwDDnGCMuyQIxxHxwEhX0AAEgUz6ef4/GZwTQi0TiOovE3g8MwDLAsC6zrCn3f/zcQxOgAAHyAdntKgrsbdej19HvGcQR0XG7zcRz3MaHnvSvajwREjylgBIpCQkFQYdGIRY+PxIOD9rSA0JjU+PSYi17iciZ6DSfA6Ij4ERPFjFyobT8UDtyNpl0hvENKKSBwFAASWJZlFxIVCBobX1IaRKCcpIZ45nn+LxJw3Gh0jvmKaDaDn/Z9knolwXDHpoJHQUl25320H3HfrYPCUfri3suB88h0pV2IRI+nMOTEIww1PMd0lHKPvPwp/LQepSkUswOPPKX3d6L/Ozw6SfkkUoQrnlBSOY8667rCNE37e8n478wEztJwSilIKZdHHu69JVFJTvX0jAzTF7UHFQ+3+VHUKYmHjEFAwWCB/VENhJGHe4DkhVIdwQfrJLyrzWBoHUELYCyWpRRAa42zwp/UbaqpuFTPHY3HEX4+DmwG+vksrLSGgCGUguTGx4E5CPEShqwppNIMR5osUFGd1UIFLirrQBQzFQsvpGndWgP72UW5VCfxviOwFyJRFfGU1oKucrHAA/GmlC5j18TdPRGhjmogPiU21MKdVWorPLCsuCMeTdzhU08orZuUZgSGItBtLi1SmHXM4UkiV0KoVHi2FpBXHhYwv7RJ8vUIjEhIZPubLYjoKgeh0MVBMcFDwivYvG0Ke6ewJjcDSySCpShknYMFvF3NAcIIhOsOfPUTGm77uDtZELD/SbyPCSilFPjWCX6/hd+ZtzYQpa0sZ8sUrSKoBbxqWyeuTjFrr07/Nuyt8Xa1PYOT7PvedDqQagqK3VIN1wJv15JsjLF4Y9V6XWEB99WFUE28oSbBs/029O6w1TUhi7hb4u1aejElZEU8vw23Nt5qAiqtT1hv3nDXxqsqIFpMH214slZEe8PdEm+zCFTIyeY92gvukohcFdFSkcc3OwlL7GZqCY+4b2D2UQMhoZIns7BqTjyecEuY6funxVNFQJifjzZ5W0wFXnFTzDXwvloS9DQb84ab71XXSrWvlgStbSr7ALvZwl8bq7qAeF4WPDd4EIx17K3s3Gwl+uli7ou9Ddauhld4bEfYrS18XsCqNg5VaiC6pcCL9/LfXVnG3xJrp+0VdBeip20bnvGznaDZpYCk2YDH2ZYn/C3wdjVIeRSPNDBeNtLXxKsiIJqP6eNdvDXEbp0D2rsF3k7bC7w26RcmViNQ6Rcx2jMwtVlYSimwp4q6TF/eZo8t8KqmMDJzcScebxzmecbHL1d9iohqET1Nk9vCmXFwlXJrYlZdSHzyR/wtBoSuBXngQZ8dtKWzrPW4vSoC+rb24gfy1H13KcxzI14M2l6sVb+5H4Avhy+Hv+0FXx6n7R/TxFVLNfJEQgAAAABJRU5ErkJggg==", jg = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAASAAAAAwCAYAAACxIqevAAAIBklEQVR42u1dWXbsKgzEd33Zx10GyTKyj7c/7kfifhhrBAnobukcn87goexGRUkInFJYWFhYWFhYWFhYWJiJlZRKSanEkwgLexKHFe+bUzm3+vfAPw9//dn+LLUjmn2Ye8NGGubx1df+Sk7lPPY8d/v76DVQx8w/56wxeD43y2uUlMox0ednPKOwlY5dUimlv9ccPV7TO156/VRtgl6zJoBLj8uEOL2K4oIv0dfT4P/OH1MUTo+SsTpf2BuSUC/xeJBPt7MLyaIlsBGiofBo9tHi5/4GkZ8H+fTgDwtDcwmi3qzY9o4m+IUkVPIvcTaKCFVahvg59SJx/IcyrBQRid8wiT1LfYV6evG8ySgJzVI9avwCEjr3o8jHijyp43ucGToGusa5X0tWns/f0tr7DAJ6M8IiHbjYhyweSojdJ+8VMtROZ600RsKxnZRSENGbhGJonqHsM9xLqjhEBZVC39/OivWmCgjls0vopMUfNqORTUzc1oli6TXPHEnbSFaQTzd+IBSzUG7aY0fwW4Zp4fRhtwY5m+TE+Z1TIZQqJyR03np/aOvFL8lPtaNZZvgzvPV0Mhr8EgLBckKP+y2pnEnq7/xRtKOF2/lPhGA2pOBJQK1SuVXLFpkjtQ5M1c7cHBdzsqIb5SE3IX5pY4bw30aWCl+xiw2H7xIacfkgMHR9R8d/NpaWOATmiNOGqvM9LMFwQ0TGqobB8Ex0nZqESl/tTPszVNSoLU1owyfu3rT1R+RzSfrRLquk9Cj+MEuFk2W9/40EZuaFIBIqBDml/z/b43vCk9GGitW3oESa4BqZ27mM7oEtQBSGWL25HFUie5Gy2ZqMsPzBDhW3ovAKIRcoBFt5bxwRPX5u8yAJDuUsGhVGFD2KU/sMrPBjUz56jC1cNCbLFcSwFRlx5PNMRIQpHOoep4+QIUnjG0kieSTvBkTN8r5gYJ7dlBCXmOOF4afajYWNVl6Lw6vy5OEV1JAwlbDN/CMBibSJTY6IZmLnlBCoioQVxFzuaTSHJcmhYfVAZJFiwkeu2NCQycO0BN5LkJb4tSHYSrXifm1WIeS9wrHbyBBDQFxINjUHlK6kghbtlXs4Rqo9QcJ6tNFxlcyaMI4kuQTnmTQq6Ny/ViJQoppSKuf/6s/e0bOVs9bb+3iavM+uOSGUSPKdVERqaeH8Ku75SsJiqv7H8juT1jFRf2dJtxphu5C143fUzt/qIo8CEN4k/M8dgj0hAXHhI7sBimJ1zgpqrC3mS16IqCmyTlBrcg8WyWCwhsrgfi7kIMQPqQdONZ2bNf5ZhhZZeuDXJGh3HBXrJqHiN5zNKoKC/50Lf6XFjEvwG4QZVslZiii0+FtVo/0/2F6T30JyI/gt8mGuCmiVYnBRc3mN8rn0KlzolZERs4zX2HgT/e2ZaxOqaSxP1XufKCEl//COUlkRhj0ZAVGJ2ZFtShI6X5PkoMzVhpNONUHUwutStSNdXsRL1VELx0uGysmixJJKN4mmOQvLafFr7bB0atEFjzkLeku+lOMrHSfu4/j5+fxUPcTjd0H03+Nd1c8ngwW4p8sOn81new+Di7pDjnEuhA7hh87fLjSPfXf1c7HCD91Djb9uv6dz/v3679A6NXVMfQ/g8/nFxy0w77UIPYd/qaLgRmG2UUBM4eFtS8xIkrMaassDWCVKfR/Zr6qby/tAy6pqVAwafjmrUO7c0tfraEMnMARLa3J3Zuf3wC8NvXZLQEsxk0PYE+aHUQR0wZIAAsowCVEVvqMNFzs3hl+LAyxUnISfIqfv/EF+948h+5TcVlH0yHN5YvUjorz3nDCyijvLcz4ezoydi8VHzAeDCMgVN5B4pvBrek2uhKCnV8aKEVlsBR89kswJkxCHp+NHjdFOpKko5JuFDXQ8hgRb5YPNx+J6dE3PKjmXFL8k3OTISRUiMktc3Gajj6otRiV5Lba/mrRiaQ+kd4OmZ1Bx/oovGs3rYAuMZfjeoHyQVz5Fi1+lgpT3JVFAOzjxqhKPFcrpz7sSEDaK0pKSVo6b48RGd+rRttz0Lp/N/5U90HGkw2o074b/83c7KkLJd/IEz5V+RqBuRJTgZ+NWxY0UA0Lzx3qfP7Qved40fzoQ10ZC7UgbUubXAN5hNrF0EmkbdpFLlU6siIaeqQh/ZvAn2eTWXgXErfQoydFA+7UTXaFjdkv6osWYQTavn6eCnBZyTIiAsIYyS+5TKzGy+DO91rMFAY3mMTTXl76kcFenluIPe5GkmKR+iiIbbkH2GQoIWrcZ3AfBT63DTFVMQ2s5e6kAyXeibYce+Gf6RhDTiygfqiGPvo7Zew4Y9yYMboIlN19MSkCjyq13lULJcSteMb0qjxT2RgQkfqle8ZldfXkVT9G/Dueh/hSz3C+jggPv0moX9Jc6OYSfIyYP/N3fWxBRmAUxaF8ouEL9iELP1B/CWKmHZ8QfqYywtyE7LnwZ6Y3FdUIOC9tLr00t1TGCf0V9UiiisCAggjyoXNFuzjeCfwfy8bY/4XZhXnL8LPY8P61kOrTEhGUIwBUaShQbRRwa/D3LaayaxhFzysKGYnSvBmShgERvXbVWcAmvMWrDL2iW+yj+Wepn5G0dEboFkbwkfpXjepYRpOb980n2eh/p8L12lcWwsLBO9TJKPtjL+zzxX4bUhTkZbOi+HV5f0aFo8Ie6CQuVJiAIa8eoc0AQaVgrq1mOPYM0gpjCwhY61G4OuDshxChYWJiheSwCHxYWFhbmYP8A30eM9u9EhssAAAAASUVORK5CYII=", Xg = {
    "x11-sprite-plane.png": Wg,
    "x11-sprite-chopper.png": zg,
    "x11-sprite-train.png": Hg,
    "x11-sprite-ship.png": Vg,
    "x11-sprite-monster.png": Yg,
    "x11-sprite-tornado.png": qg,
    "x11-sprite-explode.png": jg
  }, Nu = [
    $m,
    Gm,
    ig,
    hg,
    Sg,
    Ig,
    $g
  ];
  function Gg(n) {
    const e = n.sheet ? Xg[n.sheet] ?? n.sheet : "";
    return {
      ...n,
      sheetUrl: e
    };
  }
  const Kg = Nu.map(Gg), Jg = Object.fromEntries(Nu.filter((n) => n.engineType != null).map((n) => [
    n.engineType,
    n.id
  ]));
  function Du(n, e) {
    return n !== "classic" ? null : Kg.find((t) => t.id === e) ?? null;
  }
  function Zg(n, e) {
    const t = Jg[e];
    return t ? Du(n, t) : null;
  }
  function Qg() {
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
  function ev(n) {
    return n.zoom * n.tileWidth;
  }
  function tv(n) {
    return n.zoom * n.tileHeight;
  }
  function nv(n, e) {
    return n.frames.find((t) => t.index === e) ?? n.frames[0];
  }
  function Qo(n, e) {
    const t = nv(n, e);
    return {
      ...n.defaultMeasurements,
      ...t == null ? void 0 : t.measurements
    };
  }
  function po(n, e) {
    return e === ml ? Qg() : Du(n, e);
  }
  function rv(n, e) {
    var _a2, _b2;
    const t = po(e.packId, e.manifestId);
    if (!t) return null;
    const r = ev(n), i = tv(n), o = e.xHot ?? ((_a2 = Qo(t, e.frame).hotspot) == null ? void 0 : _a2.x) ?? 0, c = e.yHot ?? ((_b2 = Qo(t, e.frame).hotspot) == null ? void 0 : _b2.y) ?? 0, d = e.scale ?? 1, h = t.frameWidth * r * d, f = t.frameHeight * i * d, [b, w] = n.worldPixelToScreen([
      e.worldX,
      e.worldY
    ]), g = {
      x: b - o * r * d,
      y: w - c * i * d,
      w: h,
      h: f
    }, k = Qo(t, e.frame), _ = Object.entries(k).map(([v, T]) => ({
      id: v,
      x: g.x + T.x * r * d,
      y: g.y + T.y * i * d
    }));
    return {
      bounds: g,
      attachments: _
    };
  }
  function iv(n, e) {
    const t = /^#([0-9a-f]{6})$/i.exec(n ?? "#ffffff"), r = t ? parseInt(t[1], 16) : 16777215;
    return [
      (r >> 16 & 255) / 255,
      (r >> 8 & 255) / 255,
      (r & 255) / 255,
      e
    ];
  }
  function sv(n, e) {
    var _a2, _b2;
    const t = e.devicePixelsPerTile() / e.tileWidth, r = [];
    for (const i of n) {
      const o = po(i.packId, i.manifestId);
      if (!o) continue;
      const c = o.frames.find((M) => M.index === i.frame) ?? o.frames[0], d = {
        ...o.defaultMeasurements,
        ...c == null ? void 0 : c.measurements
      }, h = i.xHot ?? ((_a2 = d.hotspot) == null ? void 0 : _a2.x) ?? 0, f = i.yHot ?? ((_b2 = d.hotspot) == null ? void 0 : _b2.y) ?? 0, b = t * (i.scale ?? 1), [w, g] = e.worldPixelToDevice(i.worldX, i.worldY), k = w - h * b, _ = g - f * b, v = o.frameWidth * b, T = o.frameHeight * b;
      if (i.manifestId === ml) {
        r.push({
          x: Math.round(k + v / 4),
          y: Math.round(_ + T / 4),
          w: Math.round(v / 2),
          h: Math.round(T / 2),
          color: iv(i.tint, i.opacity ?? 0.7)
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
  const ov = (n) => n.flag === true || n.type === "boolean";
  function av(n, e = []) {
    const t = (r) => {
      const i = r.oneOf ? r.oneOf.join("|") : r.name.toUpperCase(), o = ov(r) ? r.type === "boolean" ? `--${r.name}` : `--${r.name} ${i}` : i;
      return r.optional ? `[${o}]` : o;
    };
    return [
      n,
      ...e.map(t)
    ].join(" ");
  }
  function lv(n) {
    const e = n.startsWith("$") ? /^\$[0-9a-f]+$/i.test(n) ? parseInt(n.slice(1), 16) : NaN : n.trim() === "" ? NaN : Number(n);
    if (!Number.isFinite(e)) throw new Error(`${n} is not a number`);
    return e;
  }
  function cv(n, e, t = {}) {
    const r = {};
    for (const i of Object.keys(t)) if (!e.some((o) => o.name === i)) throw new Error(`${n} has no ${i}`);
    for (const i of e) {
      const o = t[i.name];
      if (o == null) {
        if (!i.optional) throw new Error(`${i.name} is missing: ${av(n, e)}`);
        continue;
      }
      if (i.type === "boolean") {
        if (typeof o != "boolean") throw new Error(`${i.name} is true or false`);
        r[i.name] = o;
      } else if (i.type === "number" || i.type === "integer") {
        const c = typeof o == "number" ? o : lv(String(o));
        if (i.type === "integer" && !Number.isInteger(c)) throw new Error(`${i.name} is a whole number`);
        r[i.name] = c;
      } else r[i.name] = String(o);
      if (i.oneOf && !i.oneOf.includes(String(o))) throw new Error(`${i.name} is one of ${i.oneOf.join(", ")}`);
    }
    return r;
  }
  function ea(n, e) {
    return `commands.${n}.${e}`;
  }
  class uv {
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
      const t = dv(e);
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
        i = cv(e, r.args, t.args ?? {});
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
      const r = this.shortcuts.get(Da(e));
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
        id: fv(e),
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
      for (const r of t) this.shortcuts.set(Da(r), e.id);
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
  function Da(n) {
    return n === " " ? "space" : n === "+" ? "plus" : n.split("+").map((e) => e.trim()).filter(Boolean).map((e) => {
      const t = e.toLowerCase();
      return t === "cmd" || t === "command" ? "meta" : t === "ctrl" ? "control" : t === "esc" ? "escape" : t === "space" ? "space" : t === "plus" ? "plus" : e.length === 1 ? e : t;
    }).sort((e, t) => Sc(e) - Sc(t) || e.localeCompare(t)).join("+");
  }
  function dv(n) {
    return {
      ...n,
      labelKey: n.labelKey ?? ea(n.id, "label"),
      descriptionKey: n.descriptionKey ?? (n.description ? ea(n.id, "description") : void 0),
      groupKey: n.groupKey ?? (n.group ? ea(n.id, "group") : void 0)
    };
  }
  function _c(n) {
    const e = [];
    return n.altKey && e.push("alt"), n.ctrlKey && e.push("control"), n.metaKey && e.push("meta"), n.shiftKey && e.push("shift"), n.key === " " ? e.push("space") : n.key === "+" ? e.push("plus") : e.push(n.key.length === 1 ? n.key : n.key.toLowerCase()), Da(e.join("+"));
  }
  function Sc(n) {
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
  function fv(n) {
    const e = Math.random().toString(36).slice(2, 8);
    return `${n}:${Date.now().toString(36)}:${e}`;
  }
  function hv(n, e, t = {}) {
    return {
      stream: n,
      timebase: e,
      devices: t,
      events: []
    };
  }
  const pv = /* @__PURE__ */ new Map();
  function mo(n) {
    return pv.set(n.name, n), n;
  }
  mo({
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
  mo({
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
  mo({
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
  const Uu = "command";
  mo({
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
  function mv(n, e) {
    return n.subscribe(({ command: t, context: r, result: i }) => {
      r.source === "replay" || (i == null ? void 0 : i.handled) === false || e(Uu, "do", t.id, JSON.stringify(r.args ?? {}), String(r.source ?? ""), String(r.actor ?? ""));
    });
  }
  class gv {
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
      return (_a2 = this.stop) == null ? void 0 : _a2.call(this), this.stop = mv(e, (t, r, ...i) => {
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
      const t = hv(e, this.timebase, {
        [Uu]: {
          dialect: "command"
        }
      });
      return t.events = [
        ...this.events
      ], t;
    }
  }
  const Dt = new uv();
  let Bu = () => 0;
  function vv(n) {
    Bu = n;
  }
  const yv = new gv(() => Bu(), 1).attach(Dt), to = [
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
  ], $u = Object.fromEntries(to.map((n) => [
    n.id,
    n
  ])), Wu = 1023, wv = 816, bv = 0, _v = 2, Sv = 20, kv = 48, kc = 4096, xc = 8192, xv = 42;
  function Tv(n, e, t) {
    const r = Math.floor(e.length / t), i = (w) => w === bv || (w & (kc | xc)) === (kc | xc), o = (w, g) => {
      if (w < 0 || g < 0 || w >= r || g >= t) return false;
      const k = e[w * t + g] & Wu;
      return k >= _v && k <= Sv;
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
    return n.setTile(f, b, kv), n.floodCount = 30, n.sendMessage(xv, f, b, true, true), {
      ok: true
    };
  }
  const Ev = 5, Av = 6, Tc = (n, e) => {
    try {
      return (n.getActiveSprites() ?? []).some((t) => t.type === e && t.frame !== 0);
    } catch {
      return false;
    }
  }, Ec = (n) => {
    if (!n) return 0;
    let e = 0;
    for (let t = 0; t < n.length; t++) e = e * 31 + n[t] | 0;
    return e;
  };
  function Ac(n, e, t, r) {
    if (!n) return t(), {
      ok: true
    };
    const i = Ec(n);
    for (let o = 0; o < e; o++) if (t(), Ec(n) !== i) return {
      ok: true
    };
    return {
      ok: false,
      why: r
    };
  }
  const Ts = {
    ok: true
  }, zu = [
    {
      id: "monster",
      label: "Monster",
      make: (n) => Tc(n, Ev) ? {
        ok: false,
        busy: true,
        why: "The monster is still about"
      } : (n.makeMonster(), Ts)
    },
    {
      id: "fire",
      label: "Fire",
      make: (n, e) => Ac(e, 40, () => n.makeFire(), "Nothing here will burn")
    },
    {
      id: "flood",
      label: "Flood",
      make: (n, e, t) => {
        const r = Ac(e, 20, () => n.makeFlood(), "");
        return r.ok || !e ? r : Tv(n, e, t);
      }
    },
    {
      id: "meltdown",
      label: "Meltdown",
      make: (n, e) => e && !e.some((t) => (t & Wu) === wv) ? {
        ok: false,
        why: "There is no nuclear power plant to melt down"
      } : (n.makeMeltdown(), Ts)
    },
    {
      id: "tornado",
      label: "Tornado",
      make: (n) => Tc(n, Av) ? {
        ok: false,
        busy: true,
        why: "The tornado is still about"
      } : (n.makeTornado(), Ts)
    },
    {
      id: "earthquake",
      label: "Earthquake",
      make: (n) => (n.makeEarthquake(), Ts)
    }
  ], no = [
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
  function si(n) {
    if (typeof n.cssPixelsPerTile == "function") return n.cssPixelsPerTile();
    const e = n.canvas;
    if (!e) return 0;
    const t = e.getBoundingClientRect(), r = t.width > 0 ? t.width : e.clientWidth;
    return r <= 0 ? 0 : n.atlasTileWidth * 4 * n.zoom / (e.width / r);
  }
  function Pv(n, e, t) {
    if (typeof n.panToKeepWorldAtScreen == "function") {
      n.panToKeepWorldAtScreen(e, t);
      return;
    }
    n.viewport.panToKeepWorldAtScreen(e, t);
  }
  let ta = false;
  function Mv() {
    if (!ta) {
      if (Dt.get("sim.toggle-pause")) {
        ta = true;
        return;
      }
      Dt.registerAll(Cv()), ta = true;
    }
  }
  function Cv() {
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
            oneOf: ll.filter((n) => !n.disabled).map((n) => n.id)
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
          const e = n.simulator.micropolis, t = n.simulator.micropolisengine, r = n.args, i = e.getTile(r.x, r.y) & 1023, o = t.WORLD_W, c = t.WORLD_H, d = pm(r.tool, r.x, r.y, (w, g) => w < 0 || g < 0 || w >= o || g >= c ? null : e.getTile(w, g) & 1023), h = e.doTool(fm(t, r.tool), r.x, r.y);
          n.simulator.render();
          const f = vm(t, h, r.tool, i, d);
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
        enabled: na,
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
        description: `Run the city at ${n.label}: about ${Math.round(pu(n))} steps a second`,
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
        enabled: na,
        run: ({ simulator: e }) => {
          e && (e.setSpeed(n), e.setPaused(false));
        }
      })),
      ...zu.map((n) => ({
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
            oneOf: to.map((n) => n.id)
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
          const e = (_a2 = n.simulator) == null ? void 0 : _a2.micropolis, t = n.args, r = $u[t.option];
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
            oneOf: no.map((n) => n.label.toLowerCase())
          }
        ],
        policy: {
          risk: "reversible",
          allowLLM: true
        },
        enabled: Fr,
        run: (n) => {
          var _a2;
          const e = (_a2 = n.simulator) == null ? void 0 : _a2.micropolis, t = n.args, r = no.find((i) => i.label.toLowerCase() === t.level);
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
        enabled: na,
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
        run: (n) => Es(n, -1, 0)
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
        run: (n) => Es(n, 1, 0)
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
        run: (n) => Es(n, 0, -1)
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
        run: (n) => Es(n, 0, 1)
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
        run: (n) => Mc(n, Pc(n, 1.025))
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
        run: (n) => Mc(n, Pc(n, 0.975))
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
  function na(n) {
    return !!n.simulator;
  }
  function Fr(n) {
    var _a2;
    return !!((_a2 = n.simulator) == null ? void 0 : _a2.micropolis);
  }
  function Yn(n) {
    return !!n.simulator && !!n.tileRenderer;
  }
  function Es(n, e, t) {
    var _a2;
    const { simulator: r, tileRenderer: i } = n;
    if (!r || !i) return;
    yr(i, false);
    const o = si(i);
    if (o <= 0) return;
    const c = 48 * Number(((_a2 = n.args) == null ? void 0 : _a2.scale) ?? 1);
    i.panBy(e * c / o, t * c / o), r.render();
  }
  function Pc(n, e) {
    var _a2;
    const t = Number((_a2 = n.args) == null ? void 0 : _a2.factor);
    return Number.isFinite(t) && t > 0.5 && t < 2 ? t : e;
  }
  function Mc(n, e) {
    const { simulator: t, tileRenderer: r } = n;
    !t || !r || (r.zoomBy(e), t.render());
  }
  let As = j("road"), ni = j(null), ra = j(null), ia = j(0), Ni = j(0);
  const Mt = {
    get activeToolId() {
      return a(As);
    },
    get toolRevision() {
      return a(ia);
    },
    setActiveTool(n) {
      var _a2;
      ((_a2 = ss[n]) == null ? void 0 : _a2.disabled) || a(As) !== n && (a(As) === "query" && Y.clearZoneStatus(), O(As, n, true), O(ra, null), O(ia, a(ia) + 1), Am(n));
    },
    get hoverTile() {
      return a(ni);
    },
    get hoverRevision() {
      return a(Ni);
    },
    setHoverTile(n) {
      var _a2, _b2;
      if (n === null) {
        a(ni) !== null && (O(ni, null), O(Ni, a(Ni) + 1));
        return;
      }
      const e = Math.floor(n[0]), t = Math.floor(n[1]);
      ((_a2 = a(ni)) == null ? void 0 : _a2[0]) === e && ((_b2 = a(ni)) == null ? void 0 : _b2[1]) === t || (O(ni, [
        e,
        t
      ], true), O(Ni, a(Ni) + 1));
    },
    get lastToolFeedback() {
      return a(ra);
    },
    setLastToolFeedback(n) {
      O(ra, n, true);
    }
  }, Hu = "" + new URL("../assets/all.BfktESpU.png", import.meta.url).href, ro = 3, Iv = 9, Vu = (n) => Math.max(0.4, Math.min(1.5, n / 600));
  function Yu(n, e, t = 0) {
    if (n < 0 || n >= ro) return null;
    const r = Iv * e * Math.sin(Math.PI * n / ro), i = 1 + 0.25 * Math.sin(t * 2.399), o = t * 1.618, c = 0.6 * Math.sin(2 * Math.PI * 13 * i * n + o) + 0.4 * Math.sin(2 * Math.PI * 21 * n + 1.3 + 2 * o), d = 0.6 * Math.sin(2 * Math.PI * 11 * i * n + 0.7 + 3 * o) + 0.4 * Math.sin(2 * Math.PI * 17 * n + 2.1 + o);
    return [
      r * c,
      r * d
    ];
  }
  function gl(n, e, t = performance.now(), r = 0) {
    const i = Vu(e);
    let o = 0;
    const c = () => {
      const d = Yu((performance.now() - t) / 1e3, i, r);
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
  function Rv(n, e, t) {
    const r = [
      ...n.querySelectorAll("[data-shake]")
    ].map((i, o) => gl(i, e, t, o + 1));
    return () => r.forEach((i) => i());
  }
  var Lv = te('<canvas class="tileview-canvas svelte-1ogsnyu" tabindex="0"></canvas>');
  function Ov(n, e) {
    Tt(e, true);
    const t = {
      ...fo
    }, r = [
      Hu
    ], i = 16, o = 16;
    let c = null, d = null, h = null, f = null, b = false, w = false, g = j(false), k = j(null), _ = null, v = false, T = false, M = j(false), E = true, R = 0, x = null, C = false, D = null;
    function G(F, ue) {
      if (!C || !D) return [
        F,
        ue
      ];
      const Ue = F - D[0], nt = ue - D[1];
      return Math.abs(Ue) >= Math.abs(nt) ? [
        F,
        D[1]
      ] : [
        D[0],
        ue
      ];
    }
    function $(F) {
      if (!C || !H) return F;
      const ue = F[0] - H[0], Ue = F[1] - H[1];
      return Math.abs(ue) >= Math.abs(Ue) ? [
        F[0],
        H[1]
      ] : [
        H[0],
        F[1]
      ];
    }
    let J = j(false), de = [
      0,
      0
    ], Te = [
      0,
      0
    ], H = [
      0,
      0
    ], ee = false, se = false, ge = false, Ae = false, _e = false, Ee = false, xe = 0.05, Se = null, ne = 1e3 / 60, W = [], oe = null, we = 0;
    const V = {};
    let be = 4, De = 100, ve = null, Ye = null, le = "";
    function ke(F) {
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
    function Le(F) {
      !f || !a(g) || !_ || (yr(f, false), de = ke(F), C = F.ctrlKey, F.shiftKey !== a(J) && O(J, F.shiftKey, true), Pv(f, _, $(de)), At(), Ke(), It());
    }
    let We = 0, Xe = 0;
    function qe() {
      if (!c) return {
        vx: 0,
        vy: 0
      };
      const F = c.getBoundingClientRect();
      return nm(de[0], de[1], F.width, F.height);
    }
    function It() {
      if (We || !(v || a(g)) || !f) return;
      const F = qe();
      !F.vx && !F.vy || (Xe = performance.now(), We = requestAnimationFrame(K));
    }
    function K(F) {
      if (We = 0, !(v || a(g)) || !f) return;
      const ue = qe();
      if (C && a(g) && H && (Math.abs(de[0] - H[0]) >= Math.abs(de[1] - H[1]) ? ue.vy = 0 : ue.vx = 0), !ue.vx && !ue.vy) return;
      const Ue = Math.min(0.05, Math.max(0, (F - Xe) / 1e3));
      Xe = F, yr(f, false);
      const nt = si(f);
      if (nt > 0) {
        const wt = a(g) ? -1 : 1;
        f.panBy(wt * ue.vx * Ue / nt, wt * ue.vy * Ue / nt), a(g) ? _ = f.viewport.screenToWorldTile(de) : (Te = f.viewport.screenToWorldTile(de), Mt.setHoverTile(Te), Ce(Te[0], Te[1])), At(), Ke();
      }
      We = requestAnimationFrame(K);
    }
    function fe(F) {
      a(g) && (F && a(k) !== null && F.button !== a(k) || (O(g, false), O(k, null), _ = null, window.removeEventListener("mousemove", Le), window.removeEventListener("mouseup", fe), Ke()));
    }
    function X() {
      window.addEventListener("mousemove", Le), window.addEventListener("mouseup", fe);
    }
    function He() {
      return {
        source: "keyboard",
        simulator: ve,
        tileRenderer: f,
        tileLayersLength: r.length,
        heatFlowRangeLow: be,
        heatFlowRangeHigh: De,
        args: {}
      };
    }
    function Ge() {
      return ee || se || ge || Ae;
    }
    function st(F) {
      const ue = {};
      return ee && V.left != null && (ue.left = F - V.left), se && V.right != null && (ue.right = F - V.right), ge && V.up != null && (ue.up = F - V.up), Ae && V.down != null && (ue.down = F - V.down), ue;
    }
    function at(F, ue = performance.now()) {
      if (!f || !ve || F <= 0) return false;
      const Ue = st(ue);
      if (Object.keys(Ue).length === 0) return false;
      yr(f, false);
      const nt = si(f);
      if (nt <= 0) return false;
      const { screenDx: wt, screenDy: Oe } = Qp(Ue, F, t);
      return wt === 0 && Oe === 0 ? false : (f.panBy(wt / nt, Oe / nt), At(), Ke(), true);
    }
    function gt(F) {
      if (!Ge() || !f || !ve) {
        oe = null, we = 0;
        return;
      }
      oe = requestAnimationFrame(gt);
      const ue = we;
      we = F, !(ue <= 0) && at(Math.min((F - ue) / 1e3, 0.05), F);
    }
    function q() {
      typeof window > "u" || oe === null && (we = 0, oe = requestAnimationFrame(gt));
    }
    function ye() {
      oe !== null && typeof window < "u" && (cancelAnimationFrame(oe), oe = null), we = 0;
    }
    function Ne(F) {
      en();
      const ue = performance.now();
      V[F] = ue, at(1 / 60, ue), q();
    }
    function ze(F) {
      delete V[F], Ge() || ye();
    }
    function tt(F) {
      W.indexOf(F) < 0 && W.push(F), Se === null && (Se = setInterval(lt, ne));
    }
    function ht(F) {
      F === null ? W = [] : W.indexOf(F) >= 0 && W.splice(W.indexOf(F), 1), W.length === 0 && Se !== null && (clearInterval(Se), Se = null);
    }
    function lt() {
      if (!f || !ve) return;
      const F = He();
      _e && Dt.dispatch("view.zoom-in", F), Ee && Dt.dispatch("view.zoom-out", F);
    }
    function At() {
      const F = f == null ? void 0 : f.viewport;
      if (!F) return;
      const ue = `${F.panX},${F.panY},${F.zoom},${F.screenWidth},${F.screenHeight},${F.screenZoomFactor}`;
      if (ue === le) return;
      le = ue;
      const Ue = f ? si(f) : 0;
      Ue > 0 && Y.setMapView(F.panX, F.panY, F.screenWidth / Ue, F.screenHeight / Ue), Y.bumpMapCameraRevision();
    }
    Mv(), _t(() => {
      Y.mapRevision, w && f && Ke();
    });
    async function zt(F) {
      console.log("TileView.svelte: initialize:", "micropolisSimulator:", F), ve = F;
      const ue = F;
      if (vv(() => ue.ticks), !ve || !c) return;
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
      ], wt = new URLSearchParams(location.search), Oe = (et, Bt) => {
        if (!wt.has(et)) return Bt;
        const $t = wt.get(et);
        return $t !== "0" && $t !== "off" && $t !== "false";
      }, cn = Oe("pointer", true), rt = Oe("ghost", false);
      E = Oe("ants", true);
      const Yt = Tu(c, {
        prefer: nt
      });
      if (Yt == null) {
        console.log("TileView.svelte: initialize: no supported renderer backend!");
        return;
      }
      h = Yt.backend, d = Yt.webglContext, console.log(`TileView.svelte: using ${h} tile renderer`);
      const bt = ve.micropolisengine;
      if (!bt) return;
      const $e = Yt.renderer;
      if (await $e.initialize(c, Yt.context, ve.mapData, ve.mopData, bt.WORLD_W, bt.WORLD_H, i, o, r), f = $e, $e.zoomMin = 1 / 64, O(M, cn && $e instanceof vr, true), Dt.setDefaultContext({
        simulator: ve,
        tileRenderer: $e
      }), $e instanceof vr && ($e.onNeedsRender = () => Ke(), rt)) {
        const et = Math.floor(bt.WORLD_W / 2), Bt = Math.floor(bt.WORLD_H / 2);
        gn = [
          {
            tileX: et + 3,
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
      if (w = true, f.panTo(bt.WORLD_W * 0.5, bt.WORLD_H * 0.5), f.zoomTo(1), f.tileLayer = 0, ve.setTileSet(hp()), Y.registerEarthquake((et) => wn(et)), Y.registerMapCamera({
        get: nn,
        set: tn
      }), Y.registerMapPan((et, Bt, $t) => {
        $t ? fn(et, Bt) : (en(), f == null ? void 0 : f.panTo(et, Bt), Ke());
      }), typeof window < "u" && c.addEventListener("wheel", Nn, {
        passive: false
      }), b = true, U(), m(), typeof document < "u") {
        const et = () => {
          const Bt = document.hidden;
          ve && ve.setPaused(Bt), Bt || requestAnimationFrame(() => {
            U(), Ke();
          });
        };
        document.addEventListener("visibilitychange", et);
      }
      const Be = c == null ? void 0 : c.parentElement;
      Be && typeof ResizeObserver < "u" ? (Ye = new ResizeObserver((et) => {
        requestAnimationFrame(U);
      }), Ye.observe(Be), console.log("TileView.svelte: ResizeObserver attached to parent."), requestAnimationFrame(U)) : (console.warn("TileView.svelte: ResizeObserver not supported or parentElement not found. Falling back to window resize."), typeof window < "u" && window.addEventListener("resize", Ir), requestAnimationFrame(U));
    }
    function Ke() {
      if (!(!w || !f || !ve) && ve.syncMapViews()) {
        f.mapData = ve.mapData, f.mopData = ve.mopData, f instanceof vr && Ht(f);
        try {
          const F = xn();
          F && (f.panX += F[0], f.panY += F[1]), f.render(), F && (f.panX -= F[0], f.panY -= F[1]), At(), f instanceof vr && f.animating() && !R && (R = requestAnimationFrame(() => {
            R = 0, Ke();
          }));
        } catch (F) {
          console.warn("TileView.svelte: render failed:", F);
        }
      }
    }
    let ct = 0, mn = 0, an = 0;
    function wn(F = 600) {
      ct = performance.now(), mn = Vu(F), an || (an = requestAnimationFrame(Ze));
    }
    function Ze() {
      an = 0, Ke(), performance.now() - ct < ro * 1e3 && (an = requestAnimationFrame(Ze));
    }
    let bn = 0;
    function en() {
      bn && cancelAnimationFrame(bn), bn = 0;
    }
    function fn(F, ue) {
      if (!f) return;
      en();
      const Ue = f.panX, nt = f.panY, wt = si(f) || 1, Oe = Math.hypot(F - Ue, ue - nt) * wt / Math.max(1, Math.min(f.viewport.screenWidth, f.viewport.screenHeight)), cn = Math.max(350, Math.min(1400, 350 + 450 * Math.sqrt(Oe))), rt = performance.now(), Yt = () => {
        if (!f) return;
        const bt = Math.min(1, (performance.now() - rt) / cn), $e = bt < 0.5 ? 4 * bt * bt * bt : 1 - (-2 * bt + 2) ** 3 / 2;
        f.panTo(Ue + (F - Ue) * $e, nt + (ue - nt) * $e), Ke(), bn = bt < 1 ? requestAnimationFrame(Yt) : 0;
      };
      bn = requestAnimationFrame(Yt);
    }
    function xn() {
      if (!ct || !f) return null;
      const F = (performance.now() - ct) / 1e3;
      if (F >= ro) return ct = 0, null;
      const ue = si(f), Ue = Yu(F, mn);
      return ue <= 0 || !Ue ? null : [
        Ue[0] / ue,
        Ue[1] / ue
      ];
    }
    let gn = [], Fn = [];
    function Tn(F, ue = []) {
      gn = F, Fn = ue, Ke();
    }
    function Cr() {
      return a(M);
    }
    let hn = false;
    function vt(F) {
      hn = F, Ke();
    }
    function Pe() {
      return f instanceof vr;
    }
    function Ht(F) {
      var _a2;
      const ue = F.overlays;
      ue.sprites = sv(es(), {
        worldPixelToDevice: (rt, Yt) => F.worldPixelToDevice(rt, Yt),
        devicePixelsPerTile: () => F.devicePixelsPerTile(),
        tileWidth: i
      });
      const Ue = gn.map((rt) => ({
        march: 8,
        ...rt
      })), nt = Mt.hoverTile, wt = Mt.activeToolId;
      if (nt && !a(g) && !a(J)) {
        const rt = eo(nt[0], nt[1], wt), bt = (((_a2 = ss[wt]) == null ? void 0 : _a2.cost) ?? 0) > Y.totalFunds ? ep : {};
        ue.tileCursors = [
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
      } else ue.tileCursors = Ue;
      const Oe = F.backingStoreScale(), cn = Fn.map((rt) => ({
        ...rt,
        x: rt.x * Oe,
        y: rt.y * Oe
      }));
      ue.pointers = a(M) && nt && !hn ? [
        ...cn,
        {
          x: de[0] * Oe,
          y: de[1] * Oe,
          shape: a(g) ? "hand" : a(J) ? "open-hand" : "arrow"
        }
      ] : cn;
    }
    _t(() => {
      es(), cr(() => {
        f instanceof vr && Ke();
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
      f && (f.zoomTo(F.zoom), f.panTo(F.panX, F.panY), Ke());
    }
    function Ci() {
      return f && yr(f, false), (f == null ? void 0 : f.viewport) ?? null;
    }
    function U() {
      if (!c || !f) return;
      const F = c.getBoundingClientRect(), ue = F.width, Ue = F.height, nt = window.devicePixelRatio || 1, wt = Math.round(ue * nt), Oe = Math.round(Ue * nt);
      if (c.width !== wt || c.height !== Oe || wt < 100 || Oe < 100) {
        const cn = Math.max(wt, 100), rt = Math.max(Oe, 100);
        if (c.width = cn, c.height = rt, console.log(`TileView.svelte: Resized canvas drawing buffer to ${c.width}x${c.height}`), d && d.viewport(0, 0, c.width, c.height), h === "canvas") {
          const bt = c.getContext("2d");
          bt && (f.context = bt);
        }
        const Yt = ue > 0 ? c.width / ue : nt;
        f.setScreenSize(ue, Ue, Yt, true), Ke();
      } else {
        const cn = ue > 0 ? c.width / ue : nt;
        f.setScreenSize(ue, Ue, cn, true), Ke();
      }
    }
    function Z(F) {
      de = ke(F), C = F.ctrlKey, F.shiftKey !== a(J) && O(J, F.shiftKey, true), f != null && (yr(f, false), Te = f.viewport.screenToWorldTile(de), Mt.setHoverTile(Te));
    }
    function Ce(F, ue) {
      if (!(ve == null ? void 0 : ve.micropolis)) return;
      x || (D = [
        Math.floor(F),
        Math.floor(ue)
      ]);
      const [Ue, nt] = G(Math.floor(F), Math.floor(ue));
      if ((x == null ? void 0 : x[0]) === Ue && x[1] === nt) return;
      const wt = Mt.activeToolId, Oe = x ? Im(x, [
        Ue,
        nt
      ], mm(wt)) : [
        [
          Ue,
          nt
        ]
      ];
      if (x = [
        Ue,
        nt
      ], !Oe.length) return;
      const cn = ve;
      (async () => {
        let rt = false, Yt = null;
        for (const [bt, $e] of Oe) {
          const Be = await Dt.dispatch("tool.apply", {
            source: "pointer",
            simulator: cn,
            tileRenderer: f,
            args: {
              tool: wt,
              x: bt,
              y: $e
            }
          });
          Be.message ? Yt = Be.message : Be.handled !== false && (rt = true);
        }
        Mt.setLastToolFeedback(rt ? null : Yt), rt ? Em(wt) : Yt && Fu(), Y.poke.bumpMap();
      })();
    }
    function Qe(F) {
      return F === 1 || F === 2 && !e.onpie;
    }
    function je(F) {
      return a(J) || Qe(F.button) || F.button === 0 && F.shiftKey;
    }
    function Fe(F) {
      if (f) {
        if (en(), Z(F), F.button === 2 && e.onpie && !F.shiftKey) {
          F.preventDefault(), e.onpie(F.clientX, F.clientY);
          return;
        }
        if (je(F)) {
          F.preventDefault(), yr(f, false), O(g, true), O(k, F.button, true), H = de, f.panX, f.panY, _ = f.viewport.screenToWorldTile(de), X();
          return;
        }
        F.button === 0 && (x = null, v = true, T = true, Ce(Te[0], Te[1]), Ke());
      }
    }
    function yt(F) {
      f && (Z(F), !a(g) && (v && F.buttons & 1 && (Ce(Te[0], Te[1]), It()), f instanceof vr && Ke()));
    }
    function dt(F) {
      a(g) && fe(F), F.button === 0 && (v = false, T = false, x = null, Ke());
    }
    function rn(F) {
      if (!ve || !ve.micropolis || !f || !ve) return;
      const ue = F.key;
      if (ue === "Shift" && (O(J, true), Ke()), ue === "Control" && (C = true), ue.length === 1 && !F.ctrlKey && !F.metaKey && !F.altKey) {
        const Ue = dm[ue.toLowerCase()];
        if (Ue) {
          Mt.setActiveTool(Ue);
          return;
        }
      }
      switch (ue) {
        case " ":
          F.preventDefault(), Dt.dispatchShortcut(_c(F), sn(F));
          break;
        case "ArrowLeft":
          ee || (ee = true, Ne("left"));
          break;
        case "ArrowRight":
          se || (se = true, Ne("right"));
          break;
        case "ArrowUp":
          ge || (ge = true, Ne("up"));
          break;
        case "ArrowDown":
          Ae || (Ae = true, Ne("down"));
          break;
        case ",":
          _e || (_e = true, Dt.dispatch("view.zoom-in", He()), tt(ue));
          break;
        case ".":
          Ee || (Ee = true, Dt.dispatch("view.zoom-out", He()), tt(ue));
          break;
        case "+":
          F.preventDefault(), Dt.dispatch("tile-layer.next", sn(F));
          break;
        case "_":
          F.preventDefault(), Dt.dispatch("tile-layer.previous", sn(F));
          break;
        default:
          Dt.dispatchShortcut(_c(F), sn(F));
          break;
      }
    }
    function sn(F, ue = {}) {
      return {
        source: "keyboard",
        event: F,
        target: F.target,
        simulator: ve,
        tileRenderer: f,
        tileLayersLength: r.length,
        heatFlowRangeLow: be,
        heatFlowRangeHigh: De,
        args: ue
      };
    }
    function Rn(F) {
      const ue = F.key;
      switch (ue === "Shift" && (O(J, false), Ke()), ue === "Control" && (C = false), ue) {
        case "ArrowLeft":
          ee = false, ze("left");
          break;
        case "ArrowRight":
          se = false, ze("right");
          break;
        case "ArrowDown":
          Ae = false, ze("down");
          break;
        case "ArrowUp":
          ge = false, ze("up");
          break;
        case ",":
          _e = false, ht(ue);
          break;
        case ".":
          Ee = false, ht(ue);
          break;
      }
    }
    function Nn(F) {
      if (!f || !ve) return;
      F.preventDefault(), F.stopPropagation();
      const Ue = 1 + (F.deltaY > 0 ? -xe : xe);
      f.zoomBy(Ue), ve.render();
    }
    function jt(F) {
      ve && ve.setTileSet(F);
    }
    function ln(F) {
      !f || !ve || (f.tileLayer = F, ve.render());
    }
    function m() {
      c && document.activeElement !== c && c.focus();
    }
    function qt(F) {
      if (F.rotationRate) {
        const { alpha: ue, beta: Ue, gamma: nt } = F.rotationRate;
        console.log(`TileView: handleDeviceMotion: event: ${F} alpha: ${ue} beta: ${Ue} gamma: ${nt}`);
      }
    }
    Mr(() => {
      if (console.log("TileView.svelte: onMount"), typeof window < "u" && (window.addEventListener("devicemotion", qt, false), c)) {
        const F = c;
        F.addEventListener("mouseenter", () => {
          F.focus();
        });
      }
    }), il(() => {
      if (console.log("TileView.svelte: onDestroy"), ht(null), ye(), typeof window < "u") {
        if (window.removeEventListener("mousemove", Le), window.removeEventListener("mouseup", fe), window.removeEventListener("devicemotion", qt), c) {
          const F = c;
          F.removeEventListener("wheel", Nn), F.removeEventListener("mouseenter", () => {
            F.focus();
          });
        }
        window.removeEventListener("resize", Ir);
      }
      b = false, w = false, f = null, Ye && (Ye.disconnect(), console.log("TileView.svelte: ResizeObserver disconnected."));
    });
    function Ir() {
      requestAnimationFrame(U);
    }
    var jr = {
      initialize: zt,
      render: Ke,
      shake: wn,
      setRemoteCursors: Tn,
      drawsPointer: Cr,
      liftPointer: vt,
      drawsOverlays: Pe,
      getView: nn,
      setView: tn,
      getMapViewport: Ci,
      trackMouse: Z,
      onmousedown: Fe,
      onmousemove: yt,
      onmouseup: dt,
      onkeydown: rn,
      onkeyup: Rn,
      onwheel: Nn,
      setTileSet: jt,
      setTileLayer: ln,
      refocusCanvas: m
    }, _n = Lv();
    let Xr;
    return dn(_n, (F) => c = F, () => c), ce((F) => Xr = Ct(_n, "", Xr, F), [
      () => ({
        cursor: a(M) ? "none" : gm(Mt.activeToolId, a(g), a(J))
      })
    ]), re("mousedown", _n, Fe), re("mousemove", _n, yt), re("mouseup", _n, dt), re("keydown", _n, rn), re("keyup", _n, Rn), yn("mouseleave", _n, () => {
      a(g) || (v = false, T = false, x = null, Mt.setHoverTile(null), Ke());
    }), re("contextmenu", _n, (F) => F.preventDefault()), z(n, _n), Et(jr);
  }
  Qt([
    "mousedown",
    "mousemove",
    "mouseup",
    "keydown",
    "keyup",
    "contextmenu"
  ]);
  const Ua = "micropolis-tools-shown", Ba = "micropolis-tools-width", wr = 110, qu = 360;
  function Fv() {
    var _a2;
    try {
      return ((_a2 = globalThis.localStorage) == null ? void 0 : _a2.getItem(Ua)) !== "0";
    } catch {
      return true;
    }
  }
  function Nv() {
    var _a2;
    try {
      const n = Number((_a2 = globalThis.localStorage) == null ? void 0 : _a2.getItem(Ba));
      return Number.isFinite(n) && n > 0 ? Math.max(wr, Math.min(qu, n)) : null;
    } catch {
      return null;
    }
  }
  const Xt = Ft({
    shown: Fv(),
    width: Nv()
  });
  function oi(n) {
    Xt.width = n === null ? null : Math.round(Math.max(wr, Math.min(qu, n)));
    try {
      Xt.width === null ? localStorage.removeItem(Ba) : localStorage.setItem(Ba, String(Xt.width));
    } catch {
    }
  }
  function Bs() {
    Xt.shown = !Xt.shown;
    try {
      Xt.shown ? localStorage.removeItem(Ua) : localStorage.setItem(Ua, "0");
    } catch {
    }
  }
  let ju = null;
  function Cc(n) {
    ju = n;
  }
  function Ic(n, e) {
    ju == null ? void 0 : ju(n, e);
  }
  var Dv = te('<span class="ghost svelte-1r4g0cb" aria-hidden="true"> </span>'), Uv = te('<span class="afterimage svelte-1r4g0cb" data-part="afterimage"><!> <span class="now svelte-1r4g0cb"> </span></span>');
  function $a(n, e) {
    Tt(e, true);
    let t = kt(e, "ghosts", 19, () => []), r = kt(e, "linger", 3, 240), i = j(Ft([])), o = j(0), c = null, d = 0;
    _t(() => {
      const k = e.value, _ = t();
      if (c !== null && c !== k) {
        const v = performance.now(), T = [
          c,
          ..._
        ].filter((E) => E !== k), M = cr(() => a(i).filter((E) => v - E.at < r()));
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
    }), _t(() => {
      if (!a(i).length) return;
      let k = requestAnimationFrame(function _(v) {
        O(o, v, true), a(i).some((T) => v - T.at < r()) ? k = requestAnimationFrame(_) : O(i, [], true);
      });
      return () => cancelAnimationFrame(k);
    });
    const h = (k) => Math.max(0, 1 - (a(o) - k.at) / r());
    var f = Uv(), b = I(f);
    ut(b, 17, () => a(i), (k) => k.id, (k, _) => {
      var v = Dv();
      let T;
      var M = I(v, true);
      P(v), ce((E) => {
        T = Ct(v, "", T, E), ae(M, a(_).text);
      }, [
        () => ({
          "--fade": h(a(_))
        })
      ]), z(k, v);
    });
    var w = L(b, 2), g = I(w, true);
    P(w), P(f), ce(() => ae(g, e.value)), z(n, f), Et();
  }
  var Bv = te('<span class="date svelte-12d2vi7" data-part="date"><!> <!></span>');
  function $v(n, e) {
    Tt(e, true);
    let t = kt(e, "monthNames", 3, jp), r = kt(e, "linger", 3, 240), i = null;
    const o = ie(() => {
      const b = {
        month: e.month,
        year: e.year
      }, w = i ? Xp(i, b) : {
        months: [],
        years: []
      };
      return i = b, w;
    }), c = (b) => t()[(b % 12 + 12) % 12] ?? "";
    var d = Bv(), h = I(d);
    {
      let b = ie(() => c(e.month)), w = ie(() => a(o).months.map(c));
      $a(h, {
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
      let b = ie(() => String(e.year)), w = ie(() => a(o).years.map(String));
      $a(f, {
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
  var Wv = te('<div class="gauge svelte-14mg002" role="meter"><div class="track svelte-14mg002"><div class="bar svelte-14mg002"></div> <div class="zero svelte-14mg002"></div></div> <span class="key svelte-14mg002"> </span></div>'), zv = te('<div data-panel-body="demand"></div>');
  function Xu(n, e) {
    Tt(e, true);
    let t = kt(e, "compact", 3, false);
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
    var i = zv();
    let o;
    ut(i, 21, () => a(r), (c) => c.key, (c, d) => {
      var h = Wv();
      he(h, "aria-valuemin", -100), he(h, "aria-valuemax", 100);
      var f = I(h), b = I(f);
      let w;
      Cn(2), P(f);
      var g = L(f, 2), k = I(g, true);
      P(g), P(h), ce((_, v) => {
        he(h, "aria-label", `${a(d).name ?? ""} demand`), he(h, "aria-valuenow", _), w = Ct(b, "", w, v), ae(k, a(d).key);
      }, [
        () => Math.round(a(d).value * 100),
        () => ({
          background: a(d).colour,
          height: `${Math.abs(a(d).value) * 50}%`,
          bottom: a(d).value >= 0 ? "50%" : `${50 - Math.abs(a(d).value) * 50}%`
        })
      ]), z(c, h);
    }), P(i), ce(() => o = pt(i, 1, "demand svelte-14mg002", null, o, {
      compact: t()
    })), z(n, i), Et();
  }
  const io = Ft({
    open: false
  });
  function Gu() {
    io.open = !io.open;
  }
  const Ku = [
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
  ], Hv = (n) => typeof n == "string" && Ku.includes(n), Ju = "micropolis-stack", ai = 220, Vv = 640;
  function Wa() {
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
  function Zu(n) {
    const e = Wa();
    if (!n || typeof n != "object") return e;
    const t = n;
    if (t.format !== "micropolis-stack") return e;
    const r = /* @__PURE__ */ new Set(), i = [];
    for (const o of Array.isArray(t.entries) ? t.entries : []) {
      if (!o || !Hv(o.panel) || r.has(o.panel)) continue;
      r.add(o.panel);
      const c = typeof o.height == "number" ? ed(o.height) : void 0;
      i.push(c === void 0 ? {
        panel: o.panel,
        open: !!o.open
      } : {
        panel: o.panel,
        open: !!o.open,
        height: c
      });
    }
    for (const o of Ku) r.has(o) || i.push({
      panel: o,
      open: false
    });
    return {
      ...e,
      name: typeof t.name == "string" ? t.name : e.name,
      shown: typeof t.shown == "boolean" ? t.shown : e.shown,
      width: typeof t.width == "number" ? Qu(t.width) : e.width,
      entries: i
    };
  }
  const Qu = (n) => Math.round(Math.max(ai, Math.min(Vv, n))), Yv = 40, qv = 2e3, ed = (n) => Math.round(Math.max(Yv, Math.min(qv, n)));
  function jv() {
    var _a2;
    try {
      const n = (_a2 = globalThis.localStorage) == null ? void 0 : _a2.getItem(Ju);
      return n ? Zu(JSON.parse(n)) : Wa();
    } catch {
      return Wa();
    }
  }
  const ot = Ft(jv()), so = Ft({
    panel: null,
    at: 0
  });
  function qr() {
    var _a2;
    try {
      (_a2 = globalThis.localStorage) == null ? void 0 : _a2.setItem(Ju, JSON.stringify(ot));
    } catch {
    }
  }
  function vl(n) {
    return ot.entries.find((e) => e.panel === n);
  }
  function ts(n, e) {
    const t = vl(n);
    t && (t.open = e, qr());
  }
  function Xv(n) {
    const e = vl(n);
    e && ts(n, !e.open);
  }
  function za(n, e) {
    const t = ot.entries.findIndex((r) => r.panel === n);
    if (t < 0) return -1;
    for (let r = t + e; r >= 0 && r < ot.entries.length; r += e) if (ot.entries[r].open) return r;
    return -1;
  }
  function Rc(n, e) {
    const t = ot.entries.findIndex((o) => o.panel === n), r = za(n, e);
    if (t < 0 || r < 0) return;
    const [i] = ot.entries.splice(t, 1);
    ot.entries.splice(r, 0, i), qr();
  }
  function qi(n, e) {
    const t = vl(n);
    t && (e === null ? delete t.height : t.height = ed(e), qr());
  }
  function Lc(n, e) {
    const t = ot.entries.findIndex((i) => i.panel === n);
    if (t < 0) return;
    const [r] = ot.entries.splice(t, 1);
    e === "top" ? ot.entries.unshift(r) : ot.entries.push(r), qr();
  }
  function $s(n) {
    ot.shown = n, qr();
  }
  function Ps(n) {
    ot.width = Qu(n), qr();
  }
  function bi(n) {
    ot.shown = true, ts(n, true), so.panel = n, so.at = Date.now();
  }
  let Ha = null;
  function Oc(n) {
    Ha = n;
  }
  let Dr = null;
  const Fc = () => JSON.stringify({
    shown: ot.shown,
    entries: ot.entries
  });
  function Gv(n, e) {
    if (Dr && Dr.key === n && Dr.after === Fc()) {
      const o = Dr;
      if (Dr = null, !o.shown) $s(false);
      else if (o.opened.length) for (const c of o.opened) ts(c, false);
      else Ha == null ? void 0 : Ha.set(o.scroll);
      return;
    }
    const t = ot.shown, r = (Ha == null ? void 0 : Ha.get()) ?? 0, i = e.filter((o) => {
      var _a2;
      return !((_a2 = ot.entries.find((c) => c.panel === o)) == null ? void 0 : _a2.open);
    });
    for (const o of e) bi(o);
    Dr = {
      key: n,
      shown: t,
      opened: i,
      scroll: r,
      after: Fc()
    };
  }
  function Kv() {
    Dr = null;
  }
  const Jv = () => JSON.stringify(ot, null, 2);
  function Zv(n) {
    const e = Zu(JSON.parse(n));
    Object.assign(ot, e), qr();
  }
  const td = [
    "road",
    "police",
    "fire"
  ], Qv = {
    road: 0,
    police: 1,
    fire: 2
  }, ey = {
    road: "Transportation",
    police: "Police",
    fire: "Fire"
  };
  let Hr = null, ur = j(false), os = j(0);
  function as() {
    var _a2;
    return ((_a2 = Y.attachedSimulator) == null ? void 0 : _a2.micropolis) ?? null;
  }
  function ty() {
    Y.budgetRevision, Y.totalFunds, Y.cityTax;
    const n = as(), e = (h) => {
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
  function yl(n) {
    as() && (Y.poke.setCityTax(Math.max(0, Math.min(20, Math.round(n)))), Ot(os));
  }
  function nd(n, e) {
    const t = as();
    t && (t.setFundingPercent(Qv[n], Math.max(0, Math.min(1, e))), Ot(os));
  }
  function ny(n) {
    as() && (Y.poke.setAutoBudget(n), Ot(os));
  }
  function ry() {
    const n = Y.attachedSimulator;
    n && Hr && !Hr.wasPaused && n.setPaused(false), Y.syncFromEngine();
  }
  function rd() {
    a(ur) && (O(ur, false), Y.clearBudgetModalRequest(), ry(), Hr = null, Ot(os));
  }
  function iy() {
    if (!(!a(ur) || !Hr)) {
      yl(Hr.tax);
      for (const n of td) nd(n, Hr.percents[n]);
      rd();
    }
  }
  function sy() {
    const n = as(), e = Y.attachedSimulator;
    !n || !e || (a(ur) || (Hr = {
      tax: n.cityTax,
      percents: {
        road: n.roadPercent,
        police: n.policePercent,
        fire: n.firePercent
      },
      wasPaused: e.paused
    }), O(ur, true), queueMicrotask(() => {
      a(ur) && (e.setPaused(true), Y.syncFromEngine());
    }), Ot(os));
  }
  function oy() {
    return Y.registerBudgetWait(sy), () => Y.registerBudgetWait(null);
  }
  function ay() {
    return a(ur);
  }
  var ly = te('<div class="scrub svelte-15fxgtu" role="group"><div class="scrub-head svelte-15fxgtu"><span> </span><span class="scrub-value svelte-15fxgtu"> </span></div> <input type="range" step="1" class="svelte-15fxgtu"/> <div class="scrub-ends svelte-15fxgtu"><span> </span><span> </span></div></div>'), cy = te('<div class="hud-feedback svelte-15fxgtu"> </div>'), uy = te('<div data-shake="" aria-live="polite"><div class="hud-row hud-row-primary svelte-15fxgtu"><button type="button" class="hot hud-funds svelte-15fxgtu" title="Money: open the budget"><!></button> <span class="hud-date svelte-15fxgtu"><button type="button" class="hot svelte-15fxgtu" title="The date: open the graphs"><!></button> \xB7 <button type="button" class="hot svelte-15fxgtu" title="The city: open the City panel and its evaluation"> </button></span></div> <div class="hud-row hud-meta svelte-15fxgtu"><button type="button" class="hot hud-rci svelte-15fxgtu" title="Demand: open the Demand panel"><!></button> <button type="button" class="hot hud-tax svelte-15fxgtu" title="Tax: press and drag left or right"> </button> <button type="button" title="Speed: press and drag left or right"> </button> <button type="button" class="hot hud-help svelte-15fxgtu" title="Keys and help (?)" aria-label="Keys and help">?</button></div> <!> <!></div>');
  function dy(n, e) {
    Tt(e, true);
    const t = ie(() => Y.totalFunds), r = ie(() => `${Y.cityMonth}/${Y.cityYear} \xB7 ${Y.cityName || "Micropolis"}`), i = ie(() => Y.simPaused ? "Paused" : xi(Y.speedId).label), o = ie(() => `Tax: ${Y.cityTax}%`);
    let c = j(null), d = j(null), h = j(false);
    const f = (le, ke) => {
      const Le = ke == null ? void 0 : ke.getBoundingClientRect();
      return !!Le && le.clientX >= Le.left && le.clientX <= Le.right && le.clientY >= Le.top && le.clientY <= Le.bottom;
    };
    _t(() => {
      const le = (ke) => {
        O(h, f(ke, a(c)) || a(g) !== null, true);
      };
      return addEventListener("pointermove", le, {
        passive: true
      }), () => removeEventListener("pointermove", le);
    });
    const b = (...le) => Gv(`hud-${le.join("+")}`, le), w = 240;
    let g = j(null);
    const k = (le) => le === "tax" ? {
      min: 0,
      max: 20
    } : {
      min: 0,
      max: Gn.length - 1
    }, _ = (le) => le === "tax" ? Y.cityTax : Math.max(0, Gn.findIndex((ke) => ke.id === Y.speedId));
    function v(le, ke) {
      if (le === "tax") ke !== Y.cityTax && yl(ke);
      else {
        const Le = Gn[ke];
        Le && Le.id !== Y.speedId && Dt.dispatch(`sim.speed.${Le.id}`, {
          source: "panel"
        });
      }
    }
    const T = ie(() => a(g) ? _(a(g).kind) : 0), M = ie(() => {
      var _a2;
      return a(g) ? a(g).kind === "tax" ? `${a(T)}%` : ((_a2 = Gn[a(T)]) == null ? void 0 : _a2.label) ?? "" : "";
    });
    function E(le, ke) {
      if (le.button !== 0) return;
      le.preventDefault();
      const Le = le.currentTarget;
      Le.setPointerCapture(le.pointerId);
      const { min: We, max: Xe } = k(ke), qe = _(ke), It = Le.getBoundingClientRect(), K = Math.max(4, Math.min(innerWidth - w - 4, le.clientX - (qe - We) / (Xe - We) * w));
      O(g, {
        kind: ke,
        left: K,
        top: It.bottom + 6,
        startX: le.clientX,
        start: qe,
        dragging: true,
        moved: false
      }, true);
    }
    function R(le) {
      var _a2;
      if (!((_a2 = a(g)) == null ? void 0 : _a2.dragging)) return;
      const { min: ke, max: Le } = k(a(g).kind);
      Math.abs(le.clientX - a(g).startX) > 3 && (a(g).moved = true);
      const We = Math.max(ke, Math.min(Le, Math.round(a(g).start + (le.clientX - a(g).startX) / w * (Le - ke))));
      v(a(g).kind, We);
    }
    function x() {
      a(g) && (a(g).moved ? O(g, null) : a(g).dragging = false);
    }
    function C(le) {
      var _a2;
      !a(g) || a(g).dragging || ((_a2 = le.target) == null ? void 0 : _a2.closest(".scrub, .hud-tax, .hud-speed")) || O(g, null);
    }
    function D(le) {
      if (!a(g)) return;
      if (le.key === "Escape") {
        O(g, null);
        return;
      }
      const ke = le.key === "ArrowRight" || le.key === "ArrowUp" ? 1 : le.key === "ArrowLeft" || le.key === "ArrowDown" ? -1 : 0;
      if (!ke) return;
      le.preventDefault(), le.stopPropagation();
      const { min: Le, max: We } = k(a(g).kind);
      v(a(g).kind, Math.max(Le, Math.min(We, _(a(g).kind) + ke)));
    }
    var G = uy();
    yn("pointerdown", Ar, C), yn("keydown", Ar, D, true);
    let $;
    var J = I(G), de = I(J), Te = I(de);
    {
      let le = ie(() => `$${a(t).toLocaleString()}`);
      $a(Te, {
        get value() {
          return a(le);
        }
      });
    }
    P(de);
    var H = L(de, 2), ee = I(H), se = I(ee);
    $v(se, {
      get month() {
        return Y.cityMonth;
      },
      get year() {
        return Y.cityYear;
      }
    }), P(ee);
    var ge = L(ee, 2), Ae = I(ge, true);
    P(ge), P(H), P(J);
    var _e = L(J, 2), Ee = I(_e), xe = I(Ee);
    Xu(xe, {
      compact: true
    }), P(Ee);
    var Se = L(Ee, 2), ne = I(Se, true);
    P(Se);
    var W = L(Se, 2);
    let oe;
    var we = I(W, true);
    P(W);
    var V = L(W, 2);
    dn(V, (le) => O(d, le), () => a(d)), P(_e);
    var be = L(_e, 2);
    {
      var De = (le) => {
        const ke = ie(() => k(a(g).kind));
        var Le = ly();
        let We;
        var Xe = I(Le), qe = I(Xe), It = I(qe, true);
        P(qe);
        var K = L(qe), fe = I(K, true);
        P(K), P(Xe);
        var X = L(Xe, 2);
        Gt(X);
        var He = L(X, 2), Ge = I(He), st = I(Ge, true);
        P(Ge);
        var at = L(Ge), gt = I(at, true);
        P(at), P(He), P(Le), ce(() => {
          he(Le, "aria-label", a(g).kind === "tax" ? "Tax rate" : "Speed"), We = Ct(Le, "", We, {
            left: `${a(g).left ?? ""}px`,
            top: `${a(g).top ?? ""}px`,
            width: "240px"
          }), ae(It, a(g).kind === "tax" ? "Tax" : "Speed"), ae(fe, a(M)), he(X, "min", a(ke).min), he(X, "max", a(ke).max), Pr(X, a(T)), he(X, "aria-label", a(g).kind === "tax" ? "Tax rate" : "Speed"), ae(st, a(g).kind === "tax" ? "lower" : "slower"), ae(gt, a(g).kind === "tax" ? "higher" : "faster");
        }), re("input", X, (q) => a(g) && v(a(g).kind, Number(q.currentTarget.value))), z(le, Le);
      };
      Re(be, (le) => {
        a(g) && le(De);
      });
    }
    var ve = L(be, 2);
    {
      var Ye = (le) => {
        var ke = cy(), Le = I(ke, true);
        P(ke), ce(() => ae(Le, Mt.lastToolFeedback)), z(le, ke);
      };
      Re(ve, (le) => {
        Mt.lastToolFeedback && le(Ye);
      });
    }
    P(G), dn(G, (le) => O(c, le), () => a(c)), ce(() => {
      $ = pt(G, 1, "game-hud svelte-15fxgtu", null, $, {
        "beside-toggle": !Xt.shown,
        "see-through": a(h)
      }), he(H, "title", a(r)), ae(Ae, Y.cityName || "Micropolis"), ae(ne, a(o)), oe = pt(W, 1, "hot hud-speed svelte-15fxgtu", null, oe, {
        paused: Y.simPaused
      }), ae(we, a(i));
    }), re("click", de, () => b("budget")), re("click", ee, () => b("graph")), re("click", ge, () => b("city", "evaluation")), re("click", Ee, () => b("demand")), re("pointerdown", Se, (le) => E(le, "tax")), re("pointermove", Se, R), re("pointerup", Se, x), yn("pointercancel", Se, x), re("pointerdown", W, (le) => E(le, "speed")), re("pointermove", W, R), re("pointerup", W, x), yn("pointercancel", W, x), re("click", V, function(...le) {
      Gu == null ? void 0 : Gu.apply(this, le);
    }), z(n, G), Et();
  }
  Qt([
    "click",
    "pointerdown",
    "pointermove",
    "pointerup",
    "input"
  ]);
  const fy = [
    {
      title: "Tools",
      rows: al.flatMap((n) => n.tools.filter((e) => e.shortcut).map((e) => ({
        keys: e.shortcut,
        action: Cu(e)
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
  var hy = te('<div class="help-row svelte-11f9ikf"><dt class="svelte-11f9ikf"><kbd class="svelte-11f9ikf"> </kbd></dt> <dd class="svelte-11f9ikf"> </dd></div>'), py = te('<section class="help-section svelte-11f9ikf"><h3 class="svelte-11f9ikf"> </h3> <dl class="help-list svelte-11f9ikf"></dl></section>'), my = te('<div class="help-backdrop svelte-11f9ikf" role="presentation"></div> <div class="help-modal svelte-11f9ikf" role="dialog" aria-labelledby="help-title" aria-modal="true"><header class="help-header svelte-11f9ikf"><h2 id="help-title" class="svelte-11f9ikf">Keyboard shortcuts</h2> <button type="button" class="help-close svelte-11f9ikf" aria-label="Close help">\xD7</button></header> <div class="help-body svelte-11f9ikf"></div> <section class="help-section help-more svelte-11f9ikf"><h3 class="svelte-11f9ikf">Read more</h3> <ul class="svelte-11f9ikf"><li><a href="/guide.html" target="_blank" rel="noopener" class="svelte-11f9ikf">Playing Micropolis</a>: this screen, its panels and keys</li> <li><a href="/manual/tutorial.html" target="_blank" rel="noopener" class="svelte-11f9ikf">Tutorial</a>: build a city step by step</li> <li><a href="/manual/reference.html" target="_blank" rel="noopener" class="svelte-11f9ikf">Reference</a>: every tool, window and menu</li> <li><a href="/manual/inside.html" target="_blank" rel="noopener" class="svelte-11f9ikf">Inside the simulator</a>: how the city works</li> <li><a href="/manual/index.html" target="_blank" rel="noopener" class="svelte-11f9ikf">The whole manual</a></li> <li><a href="/about.html" target="_blank" rel="noopener" class="svelte-11f9ikf">About Micropolis</a></li></ul></section> <p class="help-footer svelte-11f9ikf">Micropolis in WebAssembly \u2014 classic SimCity lineage, ported by Don Hopkins. <a href="https://github.com/SimHacker/MicropolisCore" target="_blank" rel="noopener noreferrer" class="svelte-11f9ikf">GitHub</a></p></div>', 1);
  function gy(n, e) {
    Tt(e, true);
    const t = ie(() => io.open);
    function r() {
      io.open = false;
    }
    const i = Gu;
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
    var c = On(), d = ft(c);
    {
      var h = (f) => {
        var b = my(), w = ft(b), g = L(w, 2), k = I(g), _ = L(I(k), 2);
        P(k);
        var v = L(k, 2);
        ut(v, 21, () => fy, (T) => T.title, (T, M) => {
          var E = py(), R = I(E), x = I(R, true);
          P(R);
          var C = L(R, 2);
          ut(C, 21, () => a(M).rows, (D) => D.keys + D.action, (D, G) => {
            var $ = hy(), J = I($), de = I(J), Te = I(de, true);
            P(de), P(J);
            var H = L(J, 2), ee = I(H, true);
            P(H), P($), ce(() => {
              ae(Te, a(G).keys), ae(ee, a(G).action);
            }), z(D, $);
          }), P(C), P(E), ce(() => ae(x, a(M).title)), z(T, E);
        }), P(v), Cn(4), P(g), re("click", w, r), re("click", _, r), z(f, b);
      };
      Re(d, (f) => {
        a(t) && f(h);
      });
    }
    z(n, c), Et();
  }
  Qt([
    "click"
  ]);
  const pn = "center", In = (n) => (n % 360 + 360) % 360, wl = (n, e) => In(Math.atan2(n, -e) * 180 / Math.PI), id = (n) => {
    const e = n * Math.PI / 180;
    return {
      x: Math.sin(e),
      y: -Math.cos(e)
    };
  }, Br = (n, e) => {
    const t = Math.abs(In(n) - In(e));
    return t > 180 ? 360 - t : t;
  }, Va = 1e-9, sd = (n, e) => n.subtend >= 360 || Br(e, n.direction) <= n.subtend / 2 + Va, od = (n, e) => e.inner ?? n.center.radius, vy = (n, e, t) => t >= od(n, e) && (e.outer == null || t < e.outer);
  function yy(n, e, t) {
    const r = Math.hypot(e, t);
    if (r < n.center.radius) return n.center.target ? pn : null;
    const i = wl(e, t);
    let o = null;
    for (const c of n.slices) c.enabled === false || !vy(n, c, r) || !sd(c, i) || (!o || Br(i, c.direction) < Br(i, o.direction) - Va || Math.abs(Br(i, c.direction) - Br(i, o.direction)) <= Va && (c.ring ?? 0) < (o.ring ?? 0)) && (o = c);
    return (o == null ? void 0 : o.id) ?? null;
  }
  function Nc(n, e, t) {
    for (let r = n.length - 1; r >= 0; r--) {
      const i = n[r];
      if (e >= i.x && e < i.x + i.w && t >= i.y && t < i.y + i.h) return i.id;
    }
    return null;
  }
  function Ya(n, e, t) {
    const r = n.slices.filter((c) => c.enabled !== false);
    if (!r.length) return null;
    const i = Math.min(...r.map((c) => c.ring ?? 0));
    let o = null;
    for (const c of r) (c.ring ?? 0) !== i || !sd(c, e) || (!o || Br(e, c.direction) < Br(e, o.direction)) && (o = c);
    return (o == null ? void 0 : o.id) ?? null;
  }
  function Dc(n, e, t) {
    const r = od(n, e), i = e.outer ?? t, o = (w) => +w.toFixed(3);
    if (e.subtend >= 360) {
      const w = (g) => `M ${o(g)} 0 A ${o(g)} ${o(g)} 0 1 1 ${o(-g)} 0 A ${o(g)} ${o(g)} 0 1 1 ${o(g)} 0 Z`;
      return r > 0 ? `${w(i)} ${w(r)}` : w(i);
    }
    const c = e.direction - e.subtend / 2, d = e.direction + e.subtend / 2, h = (w, g) => {
      const k = id(w);
      return `${o(k.x * g)} ${o(k.y * g)}`;
    }, f = e.subtend > 180 ? 1 : 0, b = r > 0 ? `L ${h(d, r)} A ${o(r)} ${o(r)} 0 ${f} 0 ${h(c, r)}` : "L 0 0";
    return `M ${h(c, i)} A ${o(i)} ${o(i)} 0 ${f} 1 ${h(d, i)} ${b} Z`;
  }
  function ad(n) {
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
  function wy(n, e = {}) {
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
  const sa = 10;
  function by(n, e, t = false, r = {}) {
    const i = In(n), o = id(i), c = i <= sa || i >= 360 - sa, d = Math.abs(i - 180) <= sa;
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
    const f = i < 180, b = Math.abs(i - 90) <= 22.5 || Math.abs(i - 270) <= 22.5, w = i < 90 || i > 270, g = r.justify === "away" ? b ? "middle" : w ? "bottom" : "top" : "first", k = r.flow === "away" ? f ? "right" : "left" : g === "bottom" ? "up" : "down";
    return {
      ...h,
      anchor: f ? "start" : "end",
      baseline: "middle",
      justify: g,
      flow: k
    };
  }
  function _y(n, e, t = {}) {
    if (!n.length) return ad({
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
    if (f === 1) return wy(d, t);
    const b = (_) => In(d[(_ + 1) % f].direction - d[_].direction) || 360, w = d.map((_, v) => b(v) / 2), g = d.map((_, v) => b((v + f - 1) % f) / 2);
    d.forEach((_, v) => {
      if (!_.pinned) return;
      const T = Math.min(g[v], w[v]);
      g[v] = w[v] = T, w[(v + f - 1) % f] = b((v + f - 1) % f) - T, g[(v + 1) % f] = b(v) - T;
    });
    const k = t.gap ?? 0;
    return d.map((_, v) => {
      const T = _.direction - g[v], M = _.direction + w[v], E = {
        id: _.id,
        direction: In((T + M) / 2),
        subtend: Math.max(0, M - T - k)
      };
      return t.inner !== void 0 && (E.inner = t.inner), t.outer !== void 0 && (E.outer = t.outer), t.ring !== void 0 && (E.ring = t.ring), E;
    });
  }
  const Sy = 12;
  function ji(n, e = []) {
    const t = n.count ?? e.length, r = n.evenify === false ? 0 : n.evenify === true || n.evenify === void 0 ? Sy : n.evenify, i = t % 2 === 1 && t + 1 <= r ? t + 1 : t, o = ad({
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
  const Uc = (n) => !!n && n.kind !== "linear";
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
  const Xi = "back";
  function ky(n, e, t = "Back") {
    if (n.keepShape) return n;
    const r = n.shape.slices.map((d) => n.items[d.id]).filter((d) => !!d), i = r.map((d, h) => `i${h}`), o = _y([
      {
        id: Xi,
        direction: e + 180
      }
    ], i), c = {
      [Xi]: {
        label: t,
        action: Xi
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
  const Bc = {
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
  function $c(n) {
    return n ? Object.keys(Bc).filter((e) => n[e]).map((e) => `${Bc[e]}:${n[e]}`).join(";") : "";
  }
  const xy = {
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
  class Ty {
    constructor(e, t = {}) {
      this.pie = e, this.phase = "closed", this.current = null, this.targets = [], this.x = 0, this.y = 0, this.movedAt = 0, this.furthest = 0, this.sx = 0, this.sy = 0, this.visible = false, this.restX = 0, this.restY = 0, this.nudged = 0, this.policy = {
        ...xy,
        ...t
      };
    }
    get open() {
      return this.phase !== "closed";
    }
    get pulled() {
      var _a2, _b2;
      const e = this.current;
      if (e === null || e === pn) return 0;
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
      this.phase = "pressed", this.movedAt = e, this.visible = false, this.nudged = 0, this.x = this.y = this.sx = this.sy = this.furthest = this.restX = this.restY = 0, this.current = this.pie.shape.center.target && !this.pie.linear ? pn : null, this.pie.linear && (this.visible = true), this.clock(e);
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
      this.current = Ya(this.pie.shape, e) ?? this.current, this.current !== r && (this.nudged = 0), this.visible = true, this.clock(t);
    }
    choices() {
      var _a2, _b2;
      const e = this.pie.shape.center.target ? [
        pn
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
      if (this.pie.linear) return Nc(this.targets, this.x, this.y);
      const e = this.pie.shape, t = () => Math.hypot(this.sx, this.sy) >= this.policy.minMotion ? Ya(e, wl(this.sx, this.sy)) : this.current;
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
      return Nc(this.targets, this.x, this.y) ?? yy(this.pie.shape, this.x, this.y);
    }
    choosable(e) {
      if (e === null) return false;
      if (e === pn) return !!this.pie.shape.center.target;
      const t = Pn(this.pie, e);
      return t && t.list && !t.label ? false : t ? !t.disabled && (!(t.readout || t.info) || !!t.submenu) : this.policy.chooseEmpty;
    }
    release(e) {
      if (this.clock(e), this.phase === "closed") return null;
      if (this.phase === "pressed" && this.furthest <= this.policy.clickRadius && (this.current !== pn || !this.policy.clickChoosesCenter) && this.policy.stayOpenOnClick) return this.phase = "clicked", this.visible = true, null;
      const r = this.current;
      return this.readable(r) ? this.stayToRead(r) : (this.close(), this.choosable(r) ? {
        chosen: r
      } : {
        cancelled: true
      });
    }
    readable(e) {
      if (e === null || e === pn) return false;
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
  var Ey = te('<span class="state svelte-aa7qmt" aria-hidden="true"> </span>'), Ay = te('<span class="mark svelte-aa7qmt" aria-hidden="true"> </span>'), Py = te('<span tabindex="-1"><!> <!></span>'), My = Jn('<circle class="shadow svelte-aa7qmt"></circle>'), Cy = Jn("<path></path>"), Iy = Jn('<path class="lit svelte-aa7qmt"></path>'), Ry = Jn('<line class="edge svelte-aa7qmt"></line>'), Ly = Jn("<line></line>"), Oy = Jn('<line class="notch passed svelte-aa7qmt"></line>'), Fy = te("<div><!> <!></div>"), Ny = te('<span class="title svelte-aa7qmt"> </span>'), Dy = te("<span> </span>"), Uy = te('<div role="menu"><svg width="2" height="2" viewBox="-1 -1 2 2" overflow="visible" aria-hidden="true" class="svelte-aa7qmt"><defs><radialGradient gradientUnits="userSpaceOnUse" cx="0" cy="0"><stop offset="0"></stop><stop></stop><stop offset="1" stop-opacity="0"></stop></radialGradient></defs><!><!><!><!><!><!><circle></circle></svg> <!> <!> <!> <span class="spoken svelte-aa7qmt" aria-live="assertive"> </span> <span class="spoken svelte-aa7qmt" aria-live="polite"> </span></div>'), By = Jn('<svg class="virtual-pointer svelte-aa7qmt" width="13" height="20" viewBox="0 0 13 20" aria-hidden="true"><path d="M1 1 L1 16 L5 12 L8 19 L10 18 L7 11 L12 11 Z" fill="#000" stroke="#fff" stroke-width="1.2" stroke-linejoin="round"></path></svg>'), $y = te("<!>  <!>", 1);
  function bl(n, e) {
    Tt(e, true);
    const t = (U, Z = Bo, Ce = Bo, Qe = Bo) => {
      const je = ie(() => Z().radio ? "menuitemradio" : Z().checked !== void 0 ? "menuitemcheckbox" : "menuitem");
      var Fe = Py(), yt = I(Fe);
      {
        var dt = (jt) => {
          var ln = Ey(), m = I(ln, true);
          P(ln), ce(() => ae(m, Z().radio ? Z().checked ? "\u25C9" : "\u25CB" : Z().checked ? "\u2611" : "\u2610")), z(jt, ln);
        };
        Re(yt, (jt) => {
          a(je) !== "menuitem" && jt(dt);
        });
      }
      var rn = L(yt, 1, true), sn = L(rn);
      {
        var Rn = (jt) => {
          var ln = Ay(), m = I(ln, true);
          P(ln), ce((qt) => ae(m, qt), [
            () => T(Z())
          ]), z(jt, ln);
        }, Nn = ie(() => T(Z()));
        Re(sn, (jt) => {
          a(Nn) && jt(Rn);
        });
      }
      P(Fe), ce((jt, ln) => {
        pt(Fe, 1, Lr([
          "label",
          {
            entry: Qe(),
            current: a(C) === Ce(),
            off: Z().disabled,
            readout: Z().readout,
            info: Z().info || Z().readout,
            wrap: Z().wrap
          }
        ]), "svelte-aa7qmt"), he(Fe, "role", a(je)), he(Fe, "aria-checked", a(je) === "menuitem" ? void 0 : !!Z().checked), Ct(Fe, jt), he(Fe, "aria-disabled", Z().disabled || void 0), he(Fe, "aria-haspopup", Z().submenu ? "menu" : void 0), he(Fe, "aria-roledescription", Z().info || Z().readout ? "information" : void 0), he(Fe, "title", Z().about), he(Fe, "data-target", Ce()), ae(rn, ln);
      }, [
        () => $c(Z().colors),
        () => an(Z(), Ce())
      ]), re("click", Fe, () => gn(Ce())), z(U, Fe);
    }, r = {
      pie: "\u{1F967}",
      menu: "\u2630",
      command: ""
    };
    let i = kt(e, "pressed", 3, true), o = kt(e, "pinned", 3, false), c = kt(e, "policy", 19, () => ({})), d = kt(e, "shadow", 19, () => ({})), h = kt(e, "lock", 3, false), f = kt(e, "backSlice", 3, false), b = kt(e, "title", 3, true), w = kt(e, "describe", 3, true), g = kt(e, "edgeSlide", 3, false), k = kt(e, "marks", 3, r), _ = kt(e, "layout", 19, () => ({})), v = null;
    const T = (U) => {
      if (!k()) return "";
      const Z = {
        ...r,
        ...k()
      };
      return U.submenu ? Uc(U.submenu) ? Z.pie : Z.menu : U.info || U.readout || U.disabled ? "" : Z.command;
    };
    let M = j(Ft([]));
    const E = ie(() => a(M).length ? a(M)[a(M).length - 1].pie : e.pie), R = ie(() => a(M).length ? a(M)[a(M).length - 1].at : e.at);
    let x = {
      x: 0,
      y: 0
    }, C = j(null), D = j(false), G = j(0), $ = j(0), J = 0, de = j(void 0);
    const Te = ie(() => {
      var _a2;
      return ((_a2 = a(E).labels) == null ? void 0 : _a2.radius) ?? 60;
    }), H = ie(() => e.radius ?? a(Te) + 44), ee = ie(() => a(E).shape.center.radius), se = ie(() => e.edge ?? a(ee) + Math.max(12, (a(Te) - a(ee)) * 0.55)), ge = ie(() => d().radius ?? a(Te) + 64), Ae = ie(() => a(ge) + 96), _e = ie(() => d().opacity ?? 0.78), Ee = ie(() => a(E).linear ? 4 : 10), xe = ie(() => !!a(E).linear), Se = 96;
    let ne = j(Ft({
      top: -(a(Te) + 24),
      bottom: a(Te) + 24
    }));
    const W = (U, Z) => {
      const Ce = U * Math.PI / 180;
      return {
        x: +(Math.sin(Ce) * Z).toFixed(3),
        y: +(-Math.cos(Ce) * Z).toFixed(3)
      };
    }, oe = ie(() => a(E).shape.slices.length < 2 ? [] : a(E).shape.slices.map((U) => U.direction - U.subtend / 2)), we = ie(() => a(C) && a(C) !== pn ? a(E).shape.slices.find((U) => (U.id === a(C) || a(C).startsWith(`${U.id}.`)) && !!a(E).items[U.id]) : void 0), V = `pie-shadow-${Math.random().toString(36).slice(2, 9)}`, be = {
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
    let De = null;
    function ve(U, Z) {
      De && De.item !== U && Ye(), !(!(U == null ? void 0 : U.preview) || U.disabled || (De == null ? void 0 : De.n) === Z) && (De = {
        item: U,
        n: Z
      }, U.preview(Z));
    }
    function Ye() {
      var _a2, _b2;
      const U = De;
      De = null, (_b2 = U == null ? void 0 : (_a2 = U.item).preview) == null ? void 0 : _b2.call(_a2, null);
    }
    function le() {
      var _a2;
      if (v) {
        if (O(G, v.pulled, true), v.open) {
          const U = v.current && v.current !== pn ? Pn(a(E), v.current) : void 0;
          (U == null ? void 0 : U.pull) && O($, v.pullFrom(v.current), true), ve(U, a(G));
        }
        v.current !== a(C) && (O(C, v.current, true), (_a2 = e.onhighlight) == null ? void 0 : _a2.call(e, a(C), a(C) ? Pn(a(E), a(C)) : void 0)), O(D, o() || v.visible, true);
      }
    }
    function ke(U, Z = false) {
      var _a2, _b2;
      if (le(), !!U) {
        if ("read" in U) {
          vt(U.read);
          return;
        }
        if ("cancelled" in U && !Z && a(M).length && (U = {
          chosen: Xi
        }), "chosen" in U) {
          const Ce = U.chosen, Qe = Ce === pn ? void 0 : Pn(a(E), Ce);
          if ((Qe == null ? void 0 : Qe.preview) && ((De == null ? void 0 : De.item) !== Qe && ve(Qe, 1), De = null), Ce === Xi && a(M).length) {
            O(M, a(M).slice(0, -1).map((je, Fe, yt) => Fe === yt.length - 1 ? {
              ...je,
              at: {
                ...x
              }
            } : je), true), a(M).length || O(Le, {
              ...x
            }, true), zt(false);
            return;
          }
          if (Qe && Uc(Qe.submenu)) {
            const je = a(E).shape.slices.find((Fe) => Fe.id === Ce.split(".")[0]);
            O(M, [
              ...a(M),
              {
                pie: f() ? ky(Qe.submenu, (je == null ? void 0 : je.direction) ?? 0) : Qe.submenu,
                at: {
                  ...x
                }
              }
            ], true), zt(false);
            return;
          }
          Ke(), O(M, [], true), Ge(), (_a2 = e.onchoose) == null ? void 0 : _a2.call(e, Ce, Qe);
          return;
        }
        Ke(), O(M, [], true), Ge(), (_b2 = e.oncancel) == null ? void 0 : _b2.call(e);
      }
    }
    let Le = j(null);
    const We = ie(() => a(Le) ?? e.at);
    let Xe = j(Ft({
      x: 0,
      y: 0
    }));
    const qe = ie(() => {
      const U = (a(M).length ? a(R) : a(We)) ?? e.at;
      return U ? {
        x: U.x + a(Xe).x,
        y: U.y + a(Xe).y
      } : null;
    });
    let It = j(null), K = false, fe = false;
    const X = () => typeof document < "u" && !!document.pointerLockElement;
    function He() {
      var _a2, _b2;
      if (X() || typeof document > "u") return;
      const U = document.documentElement;
      try {
        const Z = (_a2 = U.requestPointerLock) == null ? void 0 : _a2.call(U);
        fe = true, (_b2 = Z == null ? void 0 : Z.catch) == null ? void 0 : _b2.call(Z, () => fe = false);
      } catch {
        fe = false;
      }
    }
    function Ge() {
      fe && (fe = false, typeof document < "u" && document.pointerLockElement === document.documentElement && document.exitPointerLock());
    }
    function st() {
      const U = a(qe);
      v && U && X() && O(It, {
        x: U.x + v.x,
        y: U.y + v.y
      }, true);
    }
    _t(() => (a(qe), cr(st), document.addEventListener("pointerlockchange", st), () => document.removeEventListener("pointerlockchange", st)));
    function at(U) {
      x = {
        x: U.clientX,
        y: U.clientY
      };
      const Z = a(qe);
      if (U.clientX, U.clientY, !v || !Z) return;
      const Ce = !!document.pointerLockElement;
      Ce ? v.motion(U.movementX, U.movementY, U.timeStamp) : v.pointer(U.clientX - Z.x, U.clientY - Z.y, U.timeStamp), O(It, Ce ? {
        x: Z.x + v.x,
        y: Z.y + v.y
      } : null, true), le();
    }
    function gt(U) {
      !v || o() || (U.preventDefault(), U.stopPropagation());
    }
    function q() {
      const U = (Qe) => {
        Qe.preventDefault(), Qe.stopPropagation(), Z();
      }, Z = () => {
        window.removeEventListener("click", U, true), clearTimeout(Ce);
      };
      window.addEventListener("click", U, true);
      const Ce = setTimeout(Z, 400);
    }
    function ye(U) {
      !v || o() || (U.preventDefault(), U.stopPropagation(), v.press(U.timeStamp), le());
    }
    function Ne(U) {
      !v || o() || (U.preventDefault(), U.stopPropagation(), K = false, X() || O(It, null), ke(v.release(U.timeStamp)), v || q());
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
    function ht(U) {
      ze.delete(U.key);
    }
    function lt(U) {
      var _a2, _b2;
      if (!v) return;
      if (U.key === "Escape") {
        U.preventDefault(), ke(v.cancel(), true);
        return;
      }
      if (tt[U.key] && a(xe)) {
        U.preventDefault(), U.stopPropagation(), v.step(U.key === "ArrowDown" || U.key === "ArrowRight" ? 1 : -1, U.timeStamp), le();
        return;
      }
      if (tt[U.key]) {
        U.preventDefault(), U.stopPropagation(), ze.add(U.key);
        let Qe = 0, je = 0;
        for (const Fe of ze) Qe += tt[Fe][0], je += tt[Fe][1];
        (Qe || je) && v.aim(wl(Qe, je), U.timeStamp), le();
        return;
      }
      if (U.key === "Tab") {
        U.preventDefault(), U.stopPropagation(), v.step(U.shiftKey ? -1 : 1, U.timeStamp), le();
        return;
      }
      if (U.key === "Enter" || U.key === " ") {
        U.preventDefault(), U.stopPropagation(), ke(v.choose(U.timeStamp), true);
        return;
      }
      if ((U.key === "+" || U.key === "=" || U.key === "-") && a(C) && ((_a2 = Pn(a(E), a(C))) == null ? void 0 : _a2.pull)) {
        U.preventDefault(), U.stopPropagation(), v.nudge(U.key === "-" ? -1 : 1), le();
        return;
      }
      const Z = be[U.code];
      if (Z === void 0) return;
      U.preventDefault();
      const Ce = Z === "center" ? a(E).shape.center.target ? pn : null : Ya(a(E).shape, Z);
      Ce && (Ce === pn || a(E).items[Ce] && !((_b2 = a(E).items[Ce]) == null ? void 0 : _b2.disabled)) && ke({
        chosen: Ce
      });
    }
    function At() {
      v && (v.tick(performance.now()), le(), a(D) || (J = requestAnimationFrame(At)));
    }
    function zt(U = i()) {
      if (Ke(), !e.at) return;
      O(Xe, {
        x: 0,
        y: 0
      }, true), O(It, null), a(M).length || a(Le) ? {
        ...x
      } : {
        ...e.at
      }, v = new Ty(a(E), c());
      const Z = performance.now();
      K = U && !o(), K && !a(M).length && !a(Le) && ({
        ...e.at
      }, h() && He()), U && !o() ? v.press(Z) : v.openClicked(Z), le(), st(), window.addEventListener("pointermove", at, true), window.addEventListener("pointerdown", ye, true), window.addEventListener("pointerup", Ne, true), window.addEventListener("keydown", lt, true), window.addEventListener("keyup", ht, true);
      for (const Ce of [
        "mousedown",
        "mouseup",
        "click",
        "auxclick",
        "contextmenu"
      ]) window.addEventListener(Ce, gt, true);
      a(D) || (J = requestAnimationFrame(At));
    }
    function Ke() {
      if (Ye(), v = null, O(C, null), O(G, 0), O(D, false), !(typeof window > "u")) {
        cancelAnimationFrame(J), window.removeEventListener("pointermove", at, true), window.removeEventListener("pointerdown", ye, true), window.removeEventListener("pointerup", Ne, true), window.removeEventListener("keydown", lt, true), window.removeEventListener("keyup", ht, true);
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
    _t(() => (e.at, e.pie, o(), cr(() => {
      O(M, [], true), O(Le, null), zt();
    }), () => cr(Ke))), il(() => {
      Ke(), Ge();
    }), _t(() => {
      if (!a(D) || !a(de) || !e.at) return;
      const U = a(de), Z = a(qe) ?? e.at, Ce = requestAnimationFrame(() => {
        var _a2;
        if (!v) return;
        const Qe = [
          ...U.querySelectorAll(".group")
        ].map((je) => je.getBoundingClientRect());
        if (Qe.length) {
          const je = a(xe) ? -1 / 0 : a(se), Fe = Math.round(Math.min(-je, ...Qe.map((dt) => dt.top - Z.y))), yt = Math.round(Math.max(je, ...Qe.map((dt) => dt.bottom - Z.y)));
          (Fe !== a(ne).top || yt !== a(ne).bottom) && O(ne, {
            top: Fe,
            bottom: yt
          }, true);
        }
        if (Qe.length && !a(Xe).x && !a(Xe).y && !ct && typeof innerWidth == "number") {
          const Fe = (_a2 = U.querySelector(".title")) == null ? void 0 : _a2.getBoundingClientRect(), dt = w() && (!!a(E).note || Object.values(a(E).items).some((m) => m == null ? void 0 : m.about)) ? [
            ...Qe,
            {
              left: Z.x,
              right: Z.x,
              top: Z.y + a(ne).bottom + a(Ee),
              bottom: Z.y + a(ne).bottom + a(Ee) + Se
            }
          ] : [
            ...Qe
          ];
          Fe && dt.push({
            left: Z.x - Fe.width / 2,
            right: Z.x + Fe.width / 2,
            top: Z.y + a(ne).top - a(Ee) - Fe.height,
            bottom: Z.y + a(ne).top - a(Ee)
          });
          const rn = Math.min(...dt.map((m) => m.left)), sn = Math.max(...dt.map((m) => m.right)), Rn = Math.min(...dt.map((m) => m.top)), Nn = Math.max(...dt.map((m) => m.bottom)), jt = rn < 4 ? 4 - rn : sn > innerWidth - 4 ? innerWidth - 4 - sn : 0, ln = Rn < 4 ? 4 - Rn : Nn > innerHeight - 4 ? innerHeight - 4 - Nn : 0;
          if (jt || ln) {
            const m = {
              x: Math.round(jt),
              y: Math.round(ln)
            };
            g() ? mn(m) : O(Xe, m, true);
            return;
          }
        }
        v.targets = [
          ...U.querySelectorAll("[data-target]")
        ].map((je) => {
          const Fe = je.getBoundingClientRect();
          return {
            id: je.dataset.target ?? "",
            x: Fe.left - Z.x,
            y: Fe.top - Z.y,
            w: Fe.width,
            h: Fe.height
          };
        });
      });
      return () => cancelAnimationFrame(Ce);
    });
    let ct = false;
    function mn(U) {
      ct = true;
      const Z = performance.now(), Ce = 180, Qe = (je) => {
        const Fe = Math.min(1, (je - Z) / Ce), yt = 1 - (1 - Fe) ** 3;
        O(Xe, {
          x: Math.round(U.x * yt),
          y: Math.round(U.y * yt)
        }, true);
        const dt = a(qe);
        v && dt && X() && O(It, {
          x: dt.x + v.x,
          y: dt.y + v.y
        }, true), Fe < 1 && v ? requestAnimationFrame(Qe) : ct = false;
      };
      requestAnimationFrame(Qe);
    }
    const an = (U, Z) => {
      var _a2;
      return ((_a2 = U == null ? void 0 : U.pull) == null ? void 0 : _a2.text) && a(C) === Z && a(G) ? U.pull.text(a(G)) : U == null ? void 0 : U.label;
    }, wn = ie(() => {
      const U = a(C) && a(C) !== pn ? Pn(a(E), a(C)) : void 0, Z = (U == null ? void 0 : U.pull) && a(E).shape.slices.find((je) => {
        var _a2;
        return je.id === ((_a2 = a(C)) == null ? void 0 : _a2.split(".")[0]);
      });
      if (!(U == null ? void 0 : U.pull) || !Z) return [];
      const { step: Ce, most: Qe = 1 / 0 } = U.pull;
      return Array.from({
        length: Math.max(0, Math.min(Qe, Math.floor(a(G)) + Math.ceil(120 / Ce), 400) - 1)
      }, (je, Fe) => {
        const yt = W(Z.direction, a($) + (Fe + 1) * Ce), [dt, rn] = [
          W(Z.direction + 90, 1).x,
          W(Z.direction + 90, 1).y
        ], sn = (Fe + 2) % 10 && Ce < 10 ? 4 : 9;
        return {
          x1: yt.x - dt * sn,
          y1: yt.y - rn * sn,
          x2: yt.x + dt * sn,
          y2: yt.y + rn * sn,
          passed: Fe + 2 <= a(G)
        };
      });
    }), Ze = ie(() => {
      var _a2;
      const U = a(C) && a(C) !== pn ? Pn(a(E), a(C)) : void 0, Z = ((_a2 = U == null ? void 0 : U.pull) == null ? void 0 : _a2.smooth) && a(E).shape.slices.find((Ce) => {
        var _a3;
        return Ce.id === ((_a3 = a(C)) == null ? void 0 : _a3.split(".")[0]);
      });
      return !(U == null ? void 0 : U.pull) || !Z ? null : {
        a: W(Z.direction, a(ee)),
        b: W(Z.direction, a(G) <= 1 ? a(ee) + (a($) - a(ee)) * a(G) : a($) + (a(G) - 1) * U.pull.step)
      };
    });
    let bn = j(null), en = j(0);
    _t(() => {
      a(xn), a(qe), a(Xe);
      const U = a(bn);
      if (!U || typeof innerWidth != "number") return;
      const Z = requestAnimationFrame(() => {
        const Ce = U.getBoundingClientRect(), Qe = 4, je = Ce.left - a(en), Fe = Ce.right - a(en);
        O(en, je < Qe ? Qe - je : Fe > innerWidth - Qe ? innerWidth - Qe - Fe : 0, true);
      });
      return () => cancelAnimationFrame(Z);
    });
    const fn = ie(() => {
      var _a2;
      return a(C) && a(C) !== pn ? ((_a2 = Pn(a(E), a(C))) == null ? void 0 : _a2.about) ?? "" : "";
    }), xn = ie(() => a(fn) || (a(C) ? "" : a(E).note ?? ""));
    function gn(U) {
      var _a2;
      const Z = Pn(a(E), U);
      !o() || !Z || Z.disabled || ((Z.info || Z.readout) && !Z.submenu ? vt(U) : (_a2 = e.onchoose) == null ? void 0 : _a2.call(e, U, Z));
    }
    function Fn(U) {
      const Z = {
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
      }[U.anchor], Ce = {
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
      }[U.justify], je = U.flow === "up" || U.flow === "down" ? {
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
        translate: `${Z[0]} ${Ce[0]}`,
        origin: `${Z[1]} ${Ce[1]}`,
        align: je
      };
    }
    const Tn = (U) => (U ?? "").replace(/\s*\n\s*/g, " "), Cr = (U) => U ? U.submenu ? ", submenu" : U.info || U.readout ? ", information" : U.disabled ? ", unavailable" : U.radio || U.checked !== void 0 ? U.checked ? ", checked" : ", not checked" : "" : "";
    let hn = j("");
    function vt(U) {
      var _a2;
      const Z = Pn(a(E), U), Ce = [
        Tn(Z == null ? void 0 : Z.label),
        Z == null ? void 0 : Z.about
      ].filter(Boolean).join(". ");
      O(hn, a(hn) === Ce ? `${Ce} ` : Ce, true), (_a2 = e.onread) == null ? void 0 : _a2.call(e, U, Z);
    }
    var Pe = $y(), Ht = ft(Pe);
    {
      var nn = (U) => {
        const Z = ie(() => a(qe) ?? e.at);
        var Ce = Uy();
        let Qe;
        var je = I(Ce), Fe = I(je), yt = I(Fe), dt = I(yt);
        Ct(dt, "", {}, {
          "stop-color": "var(--pie-shadow)"
        });
        var rn = L(dt);
        Ct(rn, "", {}, {
          "stop-color": "var(--pie-shadow)"
        });
        var sn = L(rn);
        Ct(sn, "", {}, {
          "stop-color": "var(--pie-shadow)"
        }), P(yt), P(Fe);
        var Rn = L(Fe);
        {
          var Nn = ($e) => {
            var Be = My();
            ce(() => {
              he(Be, "r", a(Ae)), he(Be, "fill", `url(#${V})`);
            }), z($e, Be);
          };
          Re(Rn, ($e) => {
            a(xe) || $e(Nn);
          });
        }
        var jt = L(Rn);
        {
          var ln = ($e) => {
            var Be = On(), et = ft(Be);
            ut(et, 17, () => a(E).shape.slices, (Bt) => Bt.id, (Bt, $t) => {
              const fr = ie(() => a(E).items[a($t).id]);
              var Dn = Cy();
              ce((Qn) => {
                var _a2;
                he(Dn, "d", Qn), he(Dn, "data-slot", a($t).id), pt(Dn, 0, Lr([
                  "hit",
                  {
                    off: !a(fr) || a($t).enabled === false || ((_a2 = a(fr)) == null ? void 0 : _a2.disabled)
                  }
                ]), "svelte-aa7qmt");
              }, [
                () => Dc(a(E).shape, a($t), a(H))
              ]), re("click", Dn, () => gn(a($t).id)), z(Bt, Dn);
            }), z($e, Be);
          };
          Re(jt, ($e) => {
            o() && !a(xe) && $e(ln);
          });
        }
        var m = L(jt);
        {
          var qt = ($e) => {
            var Be = Iy();
            ce((et) => he(Be, "d", et), [
              () => Dc(a(E).shape, a(we), a(se))
            ]), z($e, Be);
          };
          Re(m, ($e) => {
            a(we) && !a(xe) && $e(qt);
          });
        }
        var Ir = L(m);
        ut(Ir, 17, () => a(xe) ? [] : a(oe), Ns, ($e, Be) => {
          const et = ie(() => W(a(Be), a(ee))), Bt = ie(() => W(a(Be), a(se)));
          var $t = Ry();
          ce(() => {
            he($t, "x1", a(et).x), he($t, "y1", a(et).y), he($t, "x2", a(Bt).x), he($t, "y2", a(Bt).y);
          }), z($e, $t);
        });
        var jr = L(Ir);
        ut(jr, 17, () => a(wn), Ns, ($e, Be) => {
          var et = Ly();
          ce(() => {
            he(et, "x1", a(Be).x1), he(et, "y1", a(Be).y1), he(et, "x2", a(Be).x2), he(et, "y2", a(Be).y2), pt(et, 0, Lr([
              "notch",
              {
                passed: a(Be).passed
              }
            ]), "svelte-aa7qmt");
          }), z($e, et);
        });
        var _n = L(jr);
        {
          var Xr = ($e) => {
            var Be = Oy();
            ce(() => {
              he(Be, "x1", a(Ze).a.x), he(Be, "y1", a(Ze).a.y), he(Be, "x2", a(Ze).b.x), he(Be, "y2", a(Ze).b.y);
            }), z($e, Be);
          };
          Re(_n, ($e) => {
            a(Ze) && $e(Xr);
          });
        }
        var F = L(_n);
        P(je);
        var ue = L(je, 2);
        ut(ue, 17, () => a(E).shape.slices, ($e) => $e.id, ($e, Be) => {
          const et = ie(() => a(E).items[a(Be).id]);
          var Bt = On(), $t = ft(Bt);
          {
            var fr = (Dn) => {
              const Qn = ie(() => {
                var _a2;
                return by(a(Be).direction, a(Te), (_a2 = a(E).labels) == null ? void 0 : _a2.rotate, {
                  ..._(),
                  ...a(E).labels,
                  ...a(et).layout
                });
              }), Gr = ie(() => Fn(a(Qn)));
              var hr = Fy();
              let Ii;
              var ps = I(hr);
              {
                var Eo = (Rr) => {
                  t(Rr, () => a(et), () => a(Be).id, () => false);
                };
                Re(ps, (Rr) => {
                  a(et).label && Rr(Eo);
                });
              }
              var Ao = L(ps, 2);
              ut(Ao, 17, () => a(et).list ?? [], Ns, (Rr, Kr, Jr) => {
                t(Rr, () => a(Kr), () => `${a(Be).id}.${Jr}`, () => true);
              }), P(hr), ce(() => {
                pt(hr, 1, Lr([
                  "group",
                  `flow-${a(Qn).flow}`
                ]), "svelte-aa7qmt"), Ii = Ct(hr, "", Ii, {
                  left: `${a(Qn).x ?? ""}px`,
                  top: `${a(Qn).y ?? ""}px`,
                  translate: a(Gr).translate,
                  "transform-origin": a(Gr).origin,
                  "align-items": a(xe) ? "stretch" : a(Gr).align,
                  transform: a(Qn).rotate ? `rotate(${a(Qn).rotate}deg)` : void 0
                });
              }), z(Dn, hr);
            };
            Re($t, (Dn) => {
              var _a2;
              a(et) && (a(et).label || ((_a2 = a(et).list) == null ? void 0 : _a2.length)) && Dn(fr);
            });
          }
          z($e, Bt);
        });
        var Ue = L(ue, 2);
        {
          var nt = ($e) => {
            var Be = Ny();
            let et;
            var Bt = I(Be, true);
            P(Be), ce(() => {
              et = Ct(Be, "", et, {
                "--t": `${a(ne).top - a(Ee)}px`
              }), ae(Bt, a(E).label);
            }), z($e, Be);
          };
          Re(Ue, ($e) => {
            b() && a(E).label && $e(nt);
          });
        }
        var wt = L(Ue, 2);
        {
          var Oe = ($e) => {
            var Be = Dy();
            let et;
            var Bt = I(Be, true);
            P(Be), dn(Be, ($t) => O(bn, $t), () => a(bn)), ce(() => {
              pt(Be, 1, Lr([
                "about",
                {
                  note: !a(fn)
                }
              ]), "svelte-aa7qmt"), et = Ct(Be, "", et, {
                "--d": `${a(ne).bottom + a(Ee)}px`,
                "--dw": "416px",
                "--dh": "96px",
                "--ds": `${a(en) ?? ""}px`
              }), ae(Bt, a(xn));
            }), z($e, Be);
          };
          Re(wt, ($e) => {
            w() && a(xn) && $e(Oe);
          });
        }
        var cn = L(wt, 2), rt = I(cn, true);
        P(cn);
        var Yt = L(cn, 2), bt = I(Yt, true);
        P(Yt), P(Ce), dn(Ce, ($e) => O(de, $e), () => a(de)), ce(($e, Be) => {
          pt(Ce, 1, Lr([
            "pie",
            {
              pinned: o(),
              linear: a(xe)
            }
          ]), "svelte-aa7qmt"), Qe = Ct(Ce, $e, Qe, {
            left: `${a(Z).x ?? ""}px`,
            top: `${a(Z).y ?? ""}px`
          }), he(Ce, "aria-label", a(E).label ?? "Pie menu"), he(yt, "id", V), he(yt, "r", a(Ae)), he(dt, "stop-opacity", a(_e)), he(rn, "offset", a(ge) / a(Ae)), he(rn, "stop-opacity", a(_e)), he(F, "r", a(xe) ? 0 : a(ee)), pt(F, 0, Lr([
            "center",
            {
              current: a(C) === pn,
              target: a(E).shape.center.target
            }
          ]), "svelte-aa7qmt"), ae(rt, Be), ae(bt, a(hn));
        }, [
          () => $c({
            ...e.colors,
            ...a(E).colors
          }),
          () => a(C) === pn ? "Centre" : a(C) ? `${Tn(an(Pn(a(E), a(C)), a(C)))}${Cr(Pn(a(E), a(C)))}${a(fn) ? `. ${a(fn)}` : ""}` : ""
        ]), z(U, Ce);
      };
      Re(Ht, (U) => {
        e.at && a(D) && U(nn);
      });
    }
    var tn = L(Ht, 2);
    {
      var Ci = (U) => {
        var Z = By();
        let Ce;
        ce(() => Ce = Ct(Z, "", Ce, {
          left: `${a(It).x ?? ""}px`,
          top: `${a(It).y ?? ""}px`
        })), z(U, Z);
      };
      Re(tn, (U) => {
        a(It) && U(Ci);
      });
    }
    z(n, Pe), Et();
  }
  Qt([
    "click"
  ]);
  var Wy = Jn('<rect height="1"></rect>'), zy = Jn('<svg class="svg-pointer svelte-psqoir" data-part="pointer" aria-hidden="true" shape-rendering="crispEdges"></svg>');
  function Hy(n, e) {
    Tt(e, true);
    let t = kt(e, "hotX", 3, 0), r = kt(e, "hotY", 3, 0), i = kt(e, "at", 19, () => ({
      x: 0,
      y: 0
    })), o = kt(e, "scale", 3, 1), c = kt(e, "dark", 3, "#000"), d = kt(e, "light", 3, "#fff"), h = j(Ft(i().x)), f = j(Ft(i().y));
    const b = ie(() => {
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
    }), w = ie(() => Math.max(...e.rows.map((v) => v.length)));
    function g(v) {
      O(h, v.clientX, true), O(f, v.clientY, true);
    }
    var k = zy();
    yn("pointermove", Ar, g), yn("pointerdown", Ar, g);
    let _;
    ut(k, 21, () => a(b), Ns, (v, T) => {
      var M = Wy();
      ce(() => {
        he(M, "x", a(T).x), he(M, "y", a(T).y), he(M, "width", a(T).w), he(M, "fill", a(T).dark ? c() : d());
      }), z(v, M);
    }), P(k), ce(() => {
      he(k, "width", a(w) * o()), he(k, "height", e.rows.length * o()), he(k, "viewBox", `0 0 ${a(w) ?? ""} ${e.rows.length ?? ""}`), _ = Ct(k, "", _, {
        left: `${a(h) - t() * o()}px`,
        top: `${a(f) - r() * o()}px`
      });
    }), z(n, k), Et();
  }
  function mr(n) {
    const e = ss[n];
    return {
      label: e.label,
      about: e.disabled ? `${e.label}: not yet` : `${e.label}, ${cl(e)}`,
      action: n,
      ...e.disabled ? {
        disabled: true
      } : {}
    };
  }
  const oa = (n) => ((90 - n) % 360 + 360) % 360;
  function Vy() {
    const n = ji({
      count: 6,
      first: oa(270),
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
    ].map(mr)), e = ji({
      count: 6,
      first: oa(270),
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
    return ji({
      count: 8,
      first: oa(0),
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
  function _l() {
    return cr(() => Tr.open++), () => {
      cr(() => Tr.open = Math.max(0, Tr.open - 1));
    };
  }
  const Sl = typeof location > "u" ? false : new URLSearchParams(location.search).get("lock") !== "0", Yy = new Intl.NumberFormat("en-US", {
    maximumFractionDigits: 0
  }), ld = new Intl.NumberFormat("en-US", {
    maximumFractionDigits: 0
  }), br = (n) => (n < 0 ? "-$" : "$") + Yy.format(Math.abs(n)), Gi = (n) => ld.format(n), Wc = (n) => (n > 0 ? "+" : "") + ld.format(n), qy = [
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
  ], kl = (n, e) => `${qy[n] ?? ""} ${e}`;
  var jy = te('<p class="waiting svelte-16u5g1o" role="status">The year is waiting for its budget.</p>'), Xy = te('<div class="service indent svelte-16u5g1o"><label class="slider svelte-16u5g1o"><span class="name svelte-16u5g1o"> </span> <input type="range" min="0" max="100" step="1" class="svelte-16u5g1o"/> <span class="num svelte-16u5g1o"> </span></label> <div class="detail svelte-16u5g1o"> </div></div>'), Gy = te('<button type="button" class="svelte-16u5g1o">Cancel</button>'), Ky = te('<div data-panel-body="budget"><!> <section class="group"><h3 class="group-title">Taxes</h3> <label class="slider indent svelte-16u5g1o"><span class="name svelte-16u5g1o">Tax rate:</span> <input type="range" min="0" max="20" step="1" class="svelte-16u5g1o"/> <span class="num svelte-16u5g1o"> </span></label></section> <section class="group"><h3 class="group-title">Funding</h3> <!></section> <section class="group"><h3 class="group-title">This year</h3> <dl class="rows"><dt>Taxes collected</dt> <dd> </dd> <dt>Cash flow</dt> <dd> </dd> <dt>Previous funds</dt> <dd> </dd> <dt>Current funds</dt> <dd> </dd></dl></section> <div class="controls svelte-16u5g1o"><label class="check svelte-16u5g1o"><input type="checkbox"/> Auto-budget</label> <label class="check svelte-16u5g1o"><input type="checkbox"/> Pause</label></div> <div class="actions svelte-16u5g1o"><!> <button type="button" class="continue svelte-16u5g1o"> </button></div></div>');
  function Jy(n, e) {
    Tt(e, true);
    const t = ie(ty), r = ie(() => Y.simPaused), i = () => void Dt.dispatch("sim.toggle-pause", {
      source: "panel"
    });
    function o() {
      a(t).waiting && rd(), Y.simPaused && i();
    }
    var c = Ky(), d = I(c);
    {
      var h = (ne) => {
        var W = jy();
        z(ne, W);
      };
      Re(d, (ne) => {
        a(t).waiting && ne(h);
      });
    }
    var f = L(d, 2), b = L(I(f), 2), w = L(I(b), 2);
    Gt(w);
    var g = L(w, 2), k = I(g);
    P(g), P(b), P(f);
    var _ = L(f, 2), v = L(I(_), 2);
    ut(v, 16, () => td, (ne) => ne, (ne, W) => {
      const oe = ie(() => a(t)[W]);
      var we = Xy(), V = I(we), be = I(V), De = I(be);
      P(be);
      var ve = L(be, 2);
      Gt(ve);
      var Ye = L(ve, 2), le = I(Ye);
      P(Ye), P(V);
      var ke = L(V, 2), Le = I(ke);
      P(ke), P(we), ce((We, Xe, qe, It) => {
        ae(De, `${ey[W] ?? ""}:`), Pr(ve, We), ae(le, `${Xe ?? ""}%`), ae(Le, `${qe ?? ""} of ${It ?? ""} requested`);
      }, [
        () => Math.round(a(oe).percent * 100),
        () => Math.round(a(oe).percent * 100),
        () => br(a(oe).granted),
        () => br(a(oe).requested)
      ]), re("input", ve, (We) => nd(W, Number(We.currentTarget.value) / 100)), z(ne, we);
    }), P(_);
    var T = L(_, 2), M = L(I(T), 2), E = L(I(M), 2), R = I(E, true);
    P(E);
    var x = L(E, 4);
    let C;
    var D = I(x, true);
    P(x);
    var G = L(x, 4), $ = I(G, true);
    P(G);
    var J = L(G, 4), de = I(J, true);
    P(J), P(M), P(T);
    var Te = L(T, 2), H = I(Te), ee = I(H);
    Gt(ee), Cn(), P(H);
    var se = L(H, 2), ge = I(se);
    Gt(ge), Cn(), P(se), P(Te);
    var Ae = L(Te, 2), _e = I(Ae);
    {
      var Ee = (ne) => {
        var W = Gy();
        re("click", W, function(...oe) {
          iy == null ? void 0 : iy.apply(this, oe);
        }), z(ne, W);
      };
      Re(_e, (ne) => {
        a(t).waiting && ne(Ee);
      });
    }
    var xe = L(_e, 2), Se = I(xe, true);
    P(xe), P(Ae), P(c), ce((ne, W, oe, we) => {
      Pr(w, a(t).tax), ae(k, `${a(t).tax ?? ""}%`), ae(R, ne), C = pt(x, 1, "", null, C, {
        negative: a(t).cashFlow < 0,
        positive: a(t).cashFlow > 0
      }), ae(D, W), ae($, oe), ae(de, we), Ln(ee, a(t).auto), Ln(ge, a(r)), xe.disabled = !a(r) && !a(t).waiting, ae(Se, a(t).waiting ? "Accept and continue" : "Continue");
    }, [
      () => br(a(t).collected),
      () => br(a(t).cashFlow),
      () => br(a(t).previous),
      () => br(a(t).current)
    ]), re("input", w, (ne) => yl(Number(ne.currentTarget.value))), re("change", ee, (ne) => ny(ne.currentTarget.checked)), re("change", ge, i), re("click", xe, o), z(n, c), Et();
  }
  Qt([
    "input",
    "change",
    "click"
  ]);
  const pi = "/tmp/micropolis-scratch.cty";
  function cd(n) {
    const e = n.FS;
    if (!e) throw new Error("the engine was built without its file system exported (makefile EXPORTED_RUNTIME_METHODS)");
    try {
      e.mkdir("/tmp");
    } catch {
    }
    return e;
  }
  function Ws(n, e) {
    const t = cd(n);
    if (!e.saveFile(pi)) throw new Error("the engine could not save the city");
    const r = t.readFile(pi).slice();
    return t.unlink(pi), r;
  }
  function qa(n, e, t) {
    const r = cd(n);
    r.writeFile(pi, t);
    const i = e.loadCity(pi);
    return r.unlink(pi), i;
  }
  const Zy = "micropolis", oo = "cities";
  function Qy() {
    return new Promise((n, e) => {
      const t = indexedDB.open(Zy, 1);
      t.onupgradeneeded = () => {
        t.result.objectStoreNames.contains(oo) || t.result.createObjectStore(oo, {
          keyPath: "id"
        });
      }, t.onsuccess = () => n(t.result), t.onerror = () => e(t.error);
    });
  }
  async function go(n, e) {
    const t = await Qy();
    try {
      return await new Promise((r, i) => {
        const o = e(t.transaction(oo, n).objectStore(oo));
        o.onsuccess = () => r(o.result), o.onerror = () => i(o.error);
      });
    } finally {
      t.close();
    }
  }
  async function e0() {
    return (await go("readonly", (e) => e.getAll())).map(({ bytes: e, game: t, ...r }) => r).sort((e, t) => t.savedAt - e.savedAt);
  }
  async function t0(n) {
    const e = {
      ...n,
      id: n.id ?? crypto.randomUUID(),
      savedAt: Date.now()
    };
    await go("readwrite", (o) => o.put(e));
    const { bytes: t, game: r, ...i } = e;
    return i;
  }
  async function aa(n) {
    return go("readonly", (e) => e.get(n));
  }
  async function n0(n) {
    await go("readwrite", (e) => e.delete(n));
  }
  function Ms(n, e) {
    const t = URL.createObjectURL(new Blob([
      n
    ], {
      type: "application/octet-stream"
    })), r = document.createElement("a");
    r.href = t, r.download = e, r.click(), setTimeout(() => URL.revokeObjectURL(t), 1e3);
  }
  const r0 = (n) => `${n.trim().replace(/[^A-Za-z0-9]+/g, "-").replace(/^-|-$/g, "") || "city"}.cty`, xl = Symbol.for("yaml.alias"), ja = Symbol.for("yaml.document"), Er = Symbol.for("yaml.map"), ud = Symbol.for("yaml.pair"), tr = Symbol.for("yaml.scalar"), Ti = Symbol.for("yaml.seq"), zn = Symbol.for("yaml.node.type"), Ei = (n) => !!n && typeof n == "object" && n[zn] === xl, ls = (n) => !!n && typeof n == "object" && n[zn] === ja, cs = (n) => !!n && typeof n == "object" && n[zn] === Er, Zt = (n) => !!n && typeof n == "object" && n[zn] === ud, Ut = (n) => !!n && typeof n == "object" && n[zn] === tr, us = (n) => !!n && typeof n == "object" && n[zn] === Ti;
  function Kt(n) {
    if (n && typeof n == "object") switch (n[zn]) {
      case Er:
      case Ti:
        return true;
    }
    return false;
  }
  function Jt(n) {
    if (n && typeof n == "object") switch (n[zn]) {
      case xl:
      case Er:
      case tr:
      case Ti:
        return true;
    }
    return false;
  }
  const dd = (n) => (Ut(n) || Kt(n)) && !!n.anchor, Ur = Symbol("break visit"), i0 = Symbol("skip children"), Ki = Symbol("remove node");
  function Ai(n, e) {
    const t = s0(e);
    ls(n) ? li(null, n.contents, t, Object.freeze([
      n
    ])) === Ki && (n.contents = null) : li(null, n, t, Object.freeze([]));
  }
  Ai.BREAK = Ur;
  Ai.SKIP = i0;
  Ai.REMOVE = Ki;
  function li(n, e, t, r) {
    const i = o0(n, e, t, r);
    if (Jt(i) || Zt(i)) return a0(n, r, i), li(n, i, t, r);
    if (typeof i != "symbol") {
      if (Kt(e)) {
        r = Object.freeze(r.concat(e));
        for (let o = 0; o < e.items.length; ++o) {
          const c = li(o, e.items[o], t, r);
          if (typeof c == "number") o = c - 1;
          else {
            if (c === Ur) return Ur;
            c === Ki && (e.items.splice(o, 1), o -= 1);
          }
        }
      } else if (Zt(e)) {
        r = Object.freeze(r.concat(e));
        const o = li("key", e.key, t, r);
        if (o === Ur) return Ur;
        o === Ki && (e.key = null);
        const c = li("value", e.value, t, r);
        if (c === Ur) return Ur;
        c === Ki && (e.value = null);
      }
    }
    return i;
  }
  function s0(n) {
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
  function o0(n, e, t, r) {
    var _a2, _b2, _c2, _d2, _e;
    if (typeof t == "function") return t(n, e, r);
    if (cs(e)) return (_a2 = t.Map) == null ? void 0 : _a2.call(t, n, e, r);
    if (us(e)) return (_b2 = t.Seq) == null ? void 0 : _b2.call(t, n, e, r);
    if (Zt(e)) return (_c2 = t.Pair) == null ? void 0 : _c2.call(t, n, e, r);
    if (Ut(e)) return (_d2 = t.Scalar) == null ? void 0 : _d2.call(t, n, e, r);
    if (Ei(e)) return (_e = t.Alias) == null ? void 0 : _e.call(t, n, e, r);
  }
  function a0(n, e, t) {
    const r = e[e.length - 1];
    if (Kt(r)) r.items[n] = t;
    else if (Zt(r)) n === "key" ? r.key = t : r.value = t;
    else if (ls(r)) r.contents = t;
    else {
      const i = Ei(r) ? "alias" : "scalar";
      throw new Error(`Cannot replace node with ${i} parent`);
    }
  }
  const l0 = {
    "!": "%21",
    ",": "%2C",
    "[": "%5B",
    "]": "%5D",
    "{": "%7B",
    "}": "%7D"
  }, c0 = (n) => n.replace(/[!,[\]{}]/g, (e) => l0[e]);
  class Sn {
    constructor(e, t) {
      this.docStart = null, this.docEnd = false, this.yaml = Object.assign({}, Sn.defaultYaml, e), this.tags = Object.assign({}, Sn.defaultTags, t);
    }
    clone() {
      const e = new Sn(this.yaml, this.tags);
      return e.docStart = this.docStart, e;
    }
    atDocument() {
      const e = new Sn(this.yaml, this.tags);
      switch (this.yaml.version) {
        case "1.1":
          this.atNextDocument = true;
          break;
        case "1.2":
          this.atNextDocument = false, this.yaml = {
            explicit: Sn.defaultYaml.explicit,
            version: "1.2"
          }, this.tags = Object.assign({}, Sn.defaultTags);
          break;
      }
      return e;
    }
    add(e, t) {
      this.atNextDocument && (this.yaml = {
        explicit: Sn.defaultYaml.explicit,
        version: "1.1"
      }, this.tags = Object.assign({}, Sn.defaultTags), this.atNextDocument = false);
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
      for (const [t, r] of Object.entries(this.tags)) if (e.startsWith(r)) return t + c0(e.substring(r.length));
      return e[0] === "!" ? e : `!<${e}>`;
    }
    toString(e) {
      const t = this.yaml.explicit ? [
        `%YAML ${this.yaml.version || "1.2"}`
      ] : [], r = Object.entries(this.tags);
      let i;
      if (e && r.length > 0 && Jt(e.contents)) {
        const o = {};
        Ai(e.contents, (c, d) => {
          Jt(d) && d.tag && (o[d.tag] = true);
        }), i = Object.keys(o);
      } else i = [];
      for (const [o, c] of r) o === "!!" && c === "tag:yaml.org,2002:" || (!e || i.some((d) => d.startsWith(c))) && t.push(`%TAG ${o} ${c}`);
      return t.join(`
`);
    }
  }
  Sn.defaultYaml = {
    explicit: false,
    version: "1.2"
  };
  Sn.defaultTags = {
    "!!": "tag:yaml.org,2002:"
  };
  function fd(n) {
    if (/[\x00-\x19\s,[\]{}]/.test(n)) {
      const t = `Anchor must not contain whitespace or control characters: ${JSON.stringify(n)}`;
      throw new Error(t);
    }
    return true;
  }
  function hd(n) {
    const e = /* @__PURE__ */ new Set();
    return Ai(n, {
      Value(t, r) {
        r.anchor && e.add(r.anchor);
      }
    }), e;
  }
  function pd(n, e) {
    for (let t = 1; ; ++t) {
      const r = `${n}${t}`;
      if (!e.has(r)) return r;
    }
  }
  function u0(n, e) {
    const t = [], r = /* @__PURE__ */ new Map();
    let i = null;
    return {
      onAnchor: (o) => {
        t.push(o), i ?? (i = hd(n));
        const c = pd(e, i);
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
  function ci(n, e, t, r) {
    if (r && typeof r == "object") if (Array.isArray(r)) for (let i = 0, o = r.length; i < o; ++i) {
      const c = r[i], d = ci(n, r, String(i), c);
      d === void 0 ? delete r[i] : d !== c && (r[i] = d);
    }
    else if (r instanceof Map) for (const i of Array.from(r.keys())) {
      const o = r.get(i), c = ci(n, r, i, o);
      c === void 0 ? r.delete(i) : c !== o && r.set(i, c);
    }
    else if (r instanceof Set) for (const i of Array.from(r)) {
      const o = ci(n, r, i, i);
      o === void 0 ? r.delete(i) : o !== i && (r.delete(i), r.add(o));
    }
    else for (const [i, o] of Object.entries(r)) {
      const c = ci(n, r, i, o);
      c === void 0 ? delete r[i] : c !== o && (r[i] = c);
    }
    return n.call(e, t, r);
  }
  function Wn(n, e, t) {
    if (Array.isArray(n)) return n.map((r, i) => Wn(r, String(i), t));
    if (n && typeof n.toJSON == "function") {
      if (!t || !dd(n)) return n.toJSON(e, t);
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
  class Tl {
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
      if (!ls(e)) throw new TypeError("A document argument is required");
      const c = {
        anchors: /* @__PURE__ */ new Map(),
        doc: e,
        keep: true,
        mapAsMap: t === true,
        mapKeyWarned: false,
        maxAliasCount: typeof r == "number" ? r : 100
      }, d = Wn(this, "", c);
      if (typeof i == "function") for (const { count: h, res: f } of c.anchors.values()) i(f, h);
      return typeof o == "function" ? ci(o, {
        "": d
      }, "", d) : d;
    }
  }
  class El extends Tl {
    constructor(e) {
      super(xl), this.source = e, Object.defineProperty(this, "tag", {
        set() {
          throw new Error("Alias nodes cannot have tags");
        }
      });
    }
    resolve(e, t) {
      if ((t == null ? void 0 : t.maxAliasCount) === 0) throw new ReferenceError("Alias resolution is disabled");
      let r;
      (t == null ? void 0 : t.aliasResolveCache) ? r = t.aliasResolveCache : (r = [], Ai(e, {
        Node: (o, c) => {
          (Ei(c) || dd(c)) && r.push(c);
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
      if (o >= 0 && (d.count += 1, d.aliasCount === 0 && (d.aliasCount = zs(i, c, r)), d.count * d.aliasCount > o)) {
        const h = "Excessive alias count indicates a resource exhaustion attack";
        throw new ReferenceError(h);
      }
      return d.res;
    }
    toString(e, t, r) {
      const i = `*${this.source}`;
      if (e) {
        if (fd(this.source), e.options.verifyAliasOrder && !e.anchors.has(this.source)) {
          const o = `Unresolved alias (the anchor must be set before the alias): ${this.source}`;
          throw new Error(o);
        }
        if (e.implicitKey) return `${i} `;
      }
      return i;
    }
  }
  function zs(n, e, t) {
    if (Ei(e)) {
      const r = e.resolve(n), i = t && r && t.get(r);
      return i ? i.count * i.aliasCount : 0;
    } else if (Kt(e)) {
      let r = 0;
      for (const i of e.items) {
        const o = zs(n, i, t);
        o > r && (r = o);
      }
      return r;
    } else if (Zt(e)) {
      const r = zs(n, e.key, t), i = zs(n, e.value, t);
      return Math.max(r, i);
    }
    return 1;
  }
  const md = (n) => !n || typeof n != "function" && typeof n != "object";
  class Je extends Tl {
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
  Je.BLOCK_FOLDED = "BLOCK_FOLDED";
  Je.BLOCK_LITERAL = "BLOCK_LITERAL";
  Je.PLAIN = "PLAIN";
  Je.QUOTE_DOUBLE = "QUOTE_DOUBLE";
  Je.QUOTE_SINGLE = "QUOTE_SINGLE";
  const d0 = "tag:yaml.org,2002:";
  function f0(n, e, t) {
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
  function ns(n, e, t) {
    var _a2, _b2, _c2;
    if (ls(n) && (n = n.contents), Jt(n)) return n;
    if (Zt(n)) {
      const w = (_b2 = (_a2 = t.schema[Er]).createNode) == null ? void 0 : _b2.call(_a2, t.schema, null, t);
      return w.items.push(n), w;
    }
    (n instanceof String || n instanceof Number || n instanceof Boolean || typeof BigInt < "u" && n instanceof BigInt) && (n = n.valueOf());
    const { aliasDuplicateObjects: r, onAnchor: i, onTagObj: o, schema: c, sourceObjects: d } = t;
    let h;
    if (r && n && typeof n == "object") {
      if (h = d.get(n), h) return h.anchor ?? (h.anchor = i(n)), new El(h.anchor);
      h = {
        anchor: null,
        node: null
      }, d.set(n, h);
    }
    (e == null ? void 0 : e.startsWith("!!")) && (e = d0 + e.slice(2));
    let f = f0(n, e, c.tags);
    if (!f) {
      if (n && typeof n.toJSON == "function" && (n = n.toJSON()), !n || typeof n != "object") {
        const w = new Je(n);
        return h && (h.node = w), w;
      }
      f = n instanceof Map ? c[Er] : Symbol.iterator in Object(n) ? c[Ti] : c[Er];
    }
    o && (o(f), delete t.onTagObj);
    const b = (f == null ? void 0 : f.createNode) ? f.createNode(t.schema, n, t) : typeof ((_c2 = f == null ? void 0 : f.nodeClass) == null ? void 0 : _c2.from) == "function" ? f.nodeClass.from(t.schema, n, t) : new Je(n);
    return e ? b.tag = e : f.default || (b.tag = f.tag), h && (h.node = b), b;
  }
  function ao(n, e, t) {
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
    return ns(r, void 0, {
      aliasDuplicateObjects: false,
      keepUndefined: false,
      onAnchor: () => {
        throw new Error("This should not happen, please report a bug.");
      },
      schema: n,
      sourceObjects: /* @__PURE__ */ new Map()
    });
  }
  const Wi = (n) => n == null || typeof n == "object" && !!n[Symbol.iterator]().next().done;
  class gd extends Tl {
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
      if (Wi(e)) this.add(t);
      else {
        const [r, ...i] = e, o = this.get(r, true);
        if (Kt(o)) o.addIn(i, t);
        else if (o === void 0 && this.schema) this.set(r, ao(this.schema, i, t));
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
        else if (o === void 0 && this.schema) this.set(r, ao(this.schema, i, t));
        else throw new Error(`Expected YAML collection at ${r}. Remaining path: ${i}`);
      }
    }
  }
  const h0 = (n) => n.replace(/^(?!$)(?: $)?/gm, "#");
  function sr(n, e) {
    return /^\n+$/.test(n) ? n.substring(1) : e ? n.replace(/^(?! *$)/gm, e) : n;
  }
  const $r = (n, e, t) => n.endsWith(`
`) ? sr(t, e) : t.includes(`
`) ? `
` + sr(t, e) : (n.endsWith(" ") ? "" : " ") + t, vd = "flow", Xa = "block", Hs = "quoted";
  function vo(n, e, t = "flow", { indentAtStart: r, lineWidth: i = 80, minContentWidth: o = 20, onFold: c, onOverflow: d } = {}) {
    if (!i || i < 0) return n;
    i < o && (o = 0);
    const h = Math.max(1 + o, 1 + i - e.length);
    if (n.length <= h) return n;
    const f = [], b = {};
    let w = i - e.length;
    typeof r == "number" && (r > i - Math.max(2, o) ? f.push(0) : w = i - r);
    let g, k, _ = false, v = -1, T = -1, M = -1;
    t === Xa && (v = zc(n, v, e.length), v !== -1 && (w = v + h));
    for (let R; R = n[v += 1]; ) {
      if (t === Hs && R === "\\") {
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
`) t === Xa && (v = zc(n, v, e.length)), w = v + e.length + h, g = void 0;
      else {
        if (R === " " && k && k !== " " && k !== `
` && k !== "	") {
          const x = n[v + 1];
          x && x !== " " && x !== `
` && x !== "	" && (g = v);
        }
        if (v >= w) if (g) f.push(g), w = g + h, g = void 0;
        else if (t === Hs) {
          for (; k === " " || k === "	"; ) k = R, R = n[v += 1], _ = true;
          const x = v > M + 1 ? v - 2 : T - 1;
          if (b[x]) return n;
          f.push(x), b[x] = true, w = x + h, g = void 0;
        } else _ = true;
      }
      k = R;
    }
    if (_ && d && d(), f.length === 0) return n;
    c && c();
    let E = n.slice(0, f[0]);
    for (let R = 0; R < f.length; ++R) {
      const x = f[R], C = f[R + 1] || n.length;
      x === 0 ? E = `
${e}${n.slice(0, C)}` : (t === Hs && b[x] && (E += `${n[x]}\\`), E += `
${e}${n.slice(x + 1, C)}`);
    }
    return E;
  }
  function zc(n, e, t) {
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
  const yo = (n, e) => ({
    indentAtStart: e ? n.indent.length : n.indentAtStart,
    lineWidth: n.options.lineWidth,
    minContentWidth: n.options.minContentWidth
  }), wo = (n) => /^(%|---|\.\.\.)/m.test(n);
  function p0(n, e, t) {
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
  function Ji(n, e) {
    const t = JSON.stringify(n);
    if (e.options.doubleQuotedAsJSON) return t;
    const { implicitKey: r } = e, i = e.options.doubleQuotedMinMultiLineLength, o = e.indent || (wo(n) ? "  " : "");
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
    return c = d ? c + t.slice(d) : t, r ? c : vo(c, o, Hs, yo(e, false));
  }
  function Ga(n, e) {
    if (e.options.singleQuote === false || e.implicitKey && n.includes(`
`) || /[ \t]\n|\n[ \t]/.test(n)) return Ji(n, e);
    const t = e.indent || (wo(n) ? "  " : ""), r = "'" + n.replace(/'/g, "''").replace(/\n+/g, `$&
${t}`) + "'";
    return e.implicitKey ? r : vo(r, t, vd, yo(e, false));
  }
  function ui(n, e) {
    const { singleQuote: t } = e.options;
    let r;
    if (t === false) r = Ji;
    else {
      const i = n.includes('"'), o = n.includes("'");
      i && !o ? r = Ga : o && !i ? r = Ji : r = t ? Ga : Ji;
    }
    return r(n, e);
  }
  let Ka;
  try {
    Ka = new RegExp(`(^|(?<!
))
+(?!
|$)`, "g");
  } catch {
    Ka = /\n+(?!\n|$)/g;
  }
  function Vs({ comment: n, type: e, value: t }, r, i, o) {
    const { blockQuote: c, commentString: d, lineWidth: h } = r.options;
    if (!c || /\n[\t ]+$/.test(t)) return ui(t, r);
    const f = r.indent || (r.forceBlockIndent || wo(t) ? "  " : ""), b = c === "literal" ? true : c === "folded" || e === Je.BLOCK_FOLDED ? false : e === Je.BLOCK_LITERAL ? true : !p0(t, h, f.length);
    if (!t) return b ? `|
` : `>
`;
    let w, g;
    for (g = t.length; g > 0; --g) {
      const C = t[g - 1];
      if (C !== `
` && C !== "	" && C !== " ") break;
    }
    let k = t.substring(g);
    const _ = k.indexOf(`
`);
    _ === -1 ? w = "-" : t === k || _ !== k.length - 1 ? (w = "+", o && o()) : w = "", k && (t = t.slice(0, -k.length), k[k.length - 1] === `
` && (k = k.slice(0, -1)), k = k.replace(Ka, `$&${f}`));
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
      const G = yo(r, true);
      c !== "folded" && e !== Je.BLOCK_FOLDED && (G.onOverflow = () => {
        D = true;
      });
      const $ = vo(`${E}${C}${k}`, f, Xa, G);
      if (!D) return `>${x}
${f}${$}`;
    }
    return t = t.replace(/\n+/g, `$&${f}`), `|${x}
${f}${E}${t}${k}`;
  }
  function m0(n, e, t, r) {
    const { type: i, value: o } = n, { actualString: c, implicitKey: d, indent: h, indentStep: f, inFlow: b } = e;
    if (d && o.includes(`
`) || b && /[[\]{},]/.test(o)) return ui(o, e);
    if (/^[\n\t ,[\]{}#&*!|>'"%@`]|^[?-]$|^[?-][ \t]|[\n:][ \t]|[ \t]\n|[\n\t ]#|[\n\t :]$/.test(o)) return d || b || !o.includes(`
`) ? ui(o, e) : Vs(n, e, t, r);
    if (!d && !b && i !== Je.PLAIN && o.includes(`
`)) return Vs(n, e, t, r);
    if (wo(o)) {
      if (h === "") return e.forceBlockIndent = true, Vs(n, e, t, r);
      if (d && h === f) return ui(o, e);
    }
    const w = o.replace(/\n+/g, `$&
${h}`);
    if (c) {
      const g = (v) => {
        var _a2;
        return v.default && v.tag !== "tag:yaml.org,2002:str" && ((_a2 = v.test) == null ? void 0 : _a2.test(w));
      }, { compat: k, tags: _ } = e.doc.schema;
      if (_.some(g) || (k == null ? void 0 : k.some(g))) return ui(o, e);
    }
    return d ? w : vo(w, h, vd, yo(e, false));
  }
  function Al(n, e, t, r) {
    const { implicitKey: i, inFlow: o } = e, c = typeof n.value == "string" ? n : Object.assign({}, n, {
      value: String(n.value)
    });
    let { type: d } = n;
    d !== Je.QUOTE_DOUBLE && /[\x00-\x08\x0b-\x1f\x7f-\x9f\u{D800}-\u{DFFF}]/u.test(c.value) && (d = Je.QUOTE_DOUBLE);
    const h = (b) => {
      switch (b) {
        case Je.BLOCK_FOLDED:
        case Je.BLOCK_LITERAL:
          return i || o ? ui(c.value, e) : Vs(c, e, t, r);
        case Je.QUOTE_DOUBLE:
          return Ji(c.value, e);
        case Je.QUOTE_SINGLE:
          return Ga(c.value, e);
        case Je.PLAIN:
          return m0(c, e, t, r);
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
  function yd(n, e) {
    const t = Object.assign({
      blockQuote: true,
      commentString: h0,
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
  function g0(n, e) {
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
  function v0(n, e, { anchors: t, doc: r }) {
    if (!r.directives) return "";
    const i = [], o = (Ut(n) || Kt(n)) && n.anchor;
    o && fd(o) && (t.add(o), i.push(`&${o}`));
    const c = n.tag ?? (e.default ? null : e.tag);
    return c && i.push(r.directives.tagString(c)), i.join(" ");
  }
  function _i(n, e, t, r) {
    var _a2;
    if (Zt(n)) return n.toString(e, t, r);
    if (Ei(n)) {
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
    i ?? (i = g0(e.doc.schema.tags, o));
    const c = v0(o, i, e);
    c.length > 0 && (e.indentAtStart = (e.indentAtStart ?? 0) + c.length + 1);
    const d = typeof i.stringify == "function" ? i.stringify(o, e, t, r) : Ut(o) ? Al(o, e, t, r) : o.toString(e, t, r);
    return c ? Ut(o) || d[0] === "{" || d[0] === "[" ? `${c} ${d}` : `${c}
${e.indent}${d}` : d;
  }
  function y0({ key: n, value: e }, t, r, i) {
    const { allNullValues: o, doc: c, indent: d, indentStep: h, options: { commentString: f, indentSeq: b, simpleKeys: w } } = t;
    let g = Jt(n) && n.comment || null;
    if (w) {
      if (g) throw new Error("With simple keys, key nodes cannot have comments");
      if (Kt(n) || !Jt(n) && typeof n == "object") {
        const G = "With simple keys, collection cannot be used as a key value";
        throw new Error(G);
      }
    }
    let k = !w && (!n || g && e == null && !t.inFlow || Kt(n) || (Ut(n) ? n.type === Je.BLOCK_FOLDED || n.type === Je.BLOCK_LITERAL : typeof n == "object"));
    t = Object.assign({}, t, {
      allNullValues: false,
      implicitKey: !k && (w || !o),
      indent: d + h
    });
    let _ = false, v = false, T = _i(n, t, () => _ = true, () => v = true);
    if (!k && !t.inFlow && T.length > 1024) {
      if (w) throw new Error("With simple keys, single line scalar must not span more than 1024 characters");
      k = true;
    }
    if (t.inFlow) {
      if (o || e == null) return _ && r && r(), T === "" ? "?" : k ? `? ${T}` : T;
    } else if (o && !w || e == null && k) return T = `? ${T}`, g && !_ ? T += $r(T, t.indent, f(g)) : v && i && i(), T;
    _ && (g = null), k ? (g && (T += $r(T, t.indent, f(g))), T = `? ${T}
${d}:`) : (T = `${T}:`, g && (T += $r(T, t.indent, f(g))));
    let M, E, R;
    Jt(e) ? (M = !!e.spaceBefore, E = e.commentBefore, R = e.comment) : (M = false, E = null, R = null, e && typeof e == "object" && (e = c.createNode(e))), t.implicitKey = false, !k && !g && Ut(e) && (t.indentAtStart = T.length + 1), v = false, !b && h.length >= 2 && !t.inFlow && !k && us(e) && !e.flow && !e.tag && !e.anchor && (t.indent = t.indent.substring(2));
    let x = false;
    const C = _i(e, t, () => x = true, () => v = true);
    let D = " ";
    if (g || M || E) {
      if (D = M ? `
` : "", E) {
        const G = f(E);
        D += `
${sr(G, t.indent)}`;
      }
      C === "" && !t.inFlow ? D === `
` && R && (D = `

`) : D += `
${t.indent}`;
    } else if (!k && Kt(e)) {
      const G = C[0], $ = C.indexOf(`
`), J = $ !== -1, de = t.inFlow ?? e.flow ?? e.items.length === 0;
      if (J || !de) {
        let Te = false;
        if (J && (G === "&" || G === "!")) {
          let H = C.indexOf(" ");
          G === "&" && H !== -1 && H < $ && C[H + 1] === "!" && (H = C.indexOf(" ", H + 1)), (H === -1 || $ < H) && (Te = true);
        }
        Te || (D = `
${t.indent}`);
      }
    } else (C === "" || C[0] === `
`) && (D = "");
    return T += D + C, t.inFlow ? x && r && r() : R && !x ? T += $r(T, t.indent, f(R)) : v && i && i(), T;
  }
  function wd(n, e) {
    (n === "debug" || n === "warn") && console.warn(e);
  }
  const Cs = "<<", dr = {
    identify: (n) => n === Cs || typeof n == "symbol" && n.description === Cs,
    default: "key",
    tag: "tag:yaml.org,2002:merge",
    test: /^<<$/,
    resolve: () => Object.assign(new Je(Symbol(Cs)), {
      addToJSMap: bd
    }),
    stringify: () => Cs
  }, w0 = (n, e) => (dr.identify(e) || Ut(e) && (!e.type || e.type === Je.PLAIN) && dr.identify(e.value)) && (n == null ? void 0 : n.doc.schema.tags.some((t) => t.tag === dr.tag && t.default));
  function bd(n, e, t) {
    const r = _d(n, t);
    if (us(r)) for (const i of r.items) la(n, e, i);
    else if (Array.isArray(r)) for (const i of r) la(n, e, i);
    else la(n, e, r);
  }
  function la(n, e, t) {
    const r = _d(n, t);
    if (!cs(r)) throw new Error("Merge sources must be maps or map aliases");
    const i = r.toJSON(null, n, Map);
    for (const [o, c] of i) e instanceof Map ? e.has(o) || e.set(o, c) : e instanceof Set ? e.add(o) : Object.prototype.hasOwnProperty.call(e, o) || Object.defineProperty(e, o, {
      value: c,
      writable: true,
      enumerable: true,
      configurable: true
    });
    return e;
  }
  function _d(n, e) {
    return n && Ei(e) ? e.resolve(n.doc, n) : e;
  }
  function Sd(n, e, { key: t, value: r }) {
    if (Jt(t) && t.addToJSMap) t.addToJSMap(n, e, r);
    else if (w0(n, t)) bd(n, e, r);
    else {
      const i = Wn(t, "", n);
      if (e instanceof Map) e.set(i, Wn(r, i, n));
      else if (e instanceof Set) e.add(i);
      else {
        const o = b0(t, i, n), c = Wn(r, o, n);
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
  function b0(n, e, t) {
    if (e === null) return "";
    if (typeof e != "object") return String(e);
    if (Jt(n) && (t == null ? void 0 : t.doc)) {
      const r = yd(t.doc, {});
      r.anchors = /* @__PURE__ */ new Set();
      for (const o of t.anchors.keys()) r.anchors.add(o.anchor);
      r.inFlow = true, r.inStringifyKey = true;
      const i = n.toString(r);
      if (!t.mapKeyWarned) {
        let o = JSON.stringify(i);
        o.length > 40 && (o = o.substring(0, 36) + '..."'), wd(t.doc.options.logLevel, `Keys with collection values will be stringified due to JS Object restrictions: ${o}. Set mapAsMap: true to use object keys.`), t.mapKeyWarned = true;
      }
      return i;
    }
    return JSON.stringify(e);
  }
  function Pl(n, e, t) {
    const r = ns(n, void 0, t), i = ns(e, void 0, t);
    return new kn(r, i);
  }
  class kn {
    constructor(e, t = null) {
      Object.defineProperty(this, zn, {
        value: ud
      }), this.key = e, this.value = t;
    }
    clone(e) {
      let { key: t, value: r } = this;
      return Jt(t) && (t = t.clone(e)), Jt(r) && (r = r.clone(e)), new kn(t, r);
    }
    toJSON(e, t) {
      const r = (t == null ? void 0 : t.mapAsMap) ? /* @__PURE__ */ new Map() : {};
      return Sd(t, r, this);
    }
    toString(e, t, r) {
      return (e == null ? void 0 : e.doc) ? y0(this, e, t, r) : JSON.stringify(this);
    }
  }
  function kd(n, e, t) {
    return (e.inFlow ?? n.flow ? S0 : _0)(n, e, t);
  }
  function _0({ comment: n, items: e }, t, { blockItemPrefix: r, flowChars: i, itemIndent: o, onChompKeep: c, onComment: d }) {
    const { indent: h, options: { commentString: f } } = t, b = Object.assign({}, t, {
      indent: o,
      type: null
    });
    let w = false;
    const g = [];
    for (let _ = 0; _ < e.length; ++_) {
      const v = e[_];
      let T = null;
      if (Jt(v)) !w && v.spaceBefore && g.push(""), lo(t, g, v.commentBefore, w), v.comment && (T = v.comment);
      else if (Zt(v)) {
        const E = Jt(v.key) ? v.key : null;
        E && (!w && E.spaceBefore && g.push(""), lo(t, g, E.commentBefore, w));
      }
      w = false;
      let M = _i(v, b, () => T = null, () => w = true);
      T && (M += $r(M, o, f(T))), w && T && (w = false), g.push(r + M);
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
` + sr(f(n), h), d && d()) : w && c && c(), k;
  }
  function S0({ items: n }, e, { flowChars: t, itemIndent: r }) {
    const { indent: i, indentStep: o, flowCollectionPadding: c, options: { commentString: d } } = e;
    r += o;
    const h = Object.assign({}, e, {
      indent: r,
      inFlow: true,
      type: null
    });
    let f = false, b = 0;
    const w = [];
    for (let _ = 0; _ < n.length; ++_) {
      const v = n[_];
      let T = null;
      if (Jt(v)) v.spaceBefore && w.push(""), lo(e, w, v.commentBefore, false), v.comment && (T = v.comment);
      else if (Zt(v)) {
        const E = Jt(v.key) ? v.key : null;
        E && (E.spaceBefore && w.push(""), lo(e, w, E.commentBefore, false), E.comment && (f = true));
        const R = Jt(v.value) ? v.value : null;
        R ? (R.comment && (T = R.comment), R.commentBefore && (f = true)) : v.value == null && (E == null ? void 0 : E.comment) && (T = E.comment);
      }
      T && (f = true);
      let M = _i(v, h, () => T = null);
      f || (f = w.length > b || M.includes(`
`)), _ < n.length - 1 ? M += "," : e.options.trailingComma && (e.options.lineWidth > 0 && (f || (f = w.reduce((E, R) => E + R.length + 2, 2) + (M.length + 2) > e.options.lineWidth)), f && (M += ",")), T && (M += $r(M, r, d(T))), w.push(M), b = w.length;
    }
    const { start: g, end: k } = t;
    if (w.length === 0) return g + k;
    if (!f) {
      const _ = w.reduce((v, T) => v + T.length + 2, 2);
      f = e.options.lineWidth > 0 && _ > e.options.lineWidth;
    }
    if (f) {
      let _ = g;
      for (const v of w) _ += v ? `
${o}${i}${v}` : `
`;
      return `${_}
${i}${k}`;
    } else return `${g}${c}${w.join(" ")}${c}${k}`;
  }
  function lo({ indent: n, options: { commentString: e } }, t, r, i) {
    if (r && i && (r = r.replace(/^\n+/, "")), r) {
      const o = sr(e(r), n);
      t.push(o.trimStart());
    }
  }
  function Wr(n, e) {
    const t = Ut(e) ? e.value : e;
    for (const r of n) if (Zt(r) && (r.key === e || r.key === t || Ut(r.key) && r.key.value === t)) return r;
  }
  class $n extends gd {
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
        (f !== void 0 || i) && c.items.push(Pl(h, f, r));
      };
      if (t instanceof Map) for (const [h, f] of t) d(h, f);
      else if (t && typeof t == "object") for (const h of Object.keys(t)) d(h, t[h]);
      return typeof e.sortMapEntries == "function" && c.items.sort(e.sortMapEntries), c;
    }
    add(e, t) {
      var _a2;
      let r;
      Zt(e) ? r = e : !e || typeof e != "object" || !("key" in e) ? r = new kn(e, e == null ? void 0 : e.value) : r = new kn(e.key, e.value);
      const i = Wr(this.items, r.key), o = (_a2 = this.schema) == null ? void 0 : _a2.sortMapEntries;
      if (i) {
        if (!t) throw new Error(`Key ${r.key} already set`);
        Ut(i.value) && md(r.value) ? i.value.value = r.value : i.value = r.value;
      } else if (o) {
        const c = this.items.findIndex((d) => o(r, d) < 0);
        c === -1 ? this.items.push(r) : this.items.splice(c, 0, r);
      } else this.items.push(r);
    }
    delete(e) {
      const t = Wr(this.items, e);
      return t ? this.items.splice(this.items.indexOf(t), 1).length > 0 : false;
    }
    get(e, t) {
      var _a2;
      const i = (_a2 = Wr(this.items, e)) == null ? void 0 : _a2.value;
      return (!t && Ut(i) ? i.value : i) ?? void 0;
    }
    has(e) {
      return !!Wr(this.items, e);
    }
    set(e, t) {
      this.add(new kn(e, t), true);
    }
    toJSON(e, t, r) {
      const i = r ? new r() : (t == null ? void 0 : t.mapAsMap) ? /* @__PURE__ */ new Map() : {};
      (t == null ? void 0 : t.onCreate) && t.onCreate(i);
      for (const o of this.items) Sd(t, i, o);
      return i;
    }
    toString(e, t, r) {
      if (!e) return JSON.stringify(this);
      for (const i of this.items) if (!Zt(i)) throw new Error(`Map items must all be pairs; found ${JSON.stringify(i)} instead`);
      return !e.allNullValues && this.hasAllNullValues(false) && (e = Object.assign({}, e, {
        allNullValues: true
      })), kd(this, e, {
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
  const Pi = {
    collection: "map",
    default: true,
    nodeClass: $n,
    tag: "tag:yaml.org,2002:map",
    resolve(n, e) {
      return cs(n) || e("Expected a mapping for this tag"), n;
    },
    createNode: (n, e, t) => $n.from(n, e, t)
  };
  class Vr extends gd {
    static get tagName() {
      return "tag:yaml.org,2002:seq";
    }
    constructor(e) {
      super(Ti, e), this.items = [];
    }
    add(e) {
      this.items.push(e);
    }
    delete(e) {
      const t = Is(e);
      return typeof t != "number" ? false : this.items.splice(t, 1).length > 0;
    }
    get(e, t) {
      const r = Is(e);
      if (typeof r != "number") return;
      const i = this.items[r];
      return !t && Ut(i) ? i.value : i;
    }
    has(e) {
      const t = Is(e);
      return typeof t == "number" && t < this.items.length;
    }
    set(e, t) {
      const r = Is(e);
      if (typeof r != "number") throw new Error(`Expected a valid index, not ${e}.`);
      const i = this.items[r];
      Ut(i) && md(t) ? i.value = t : this.items[r] = t;
    }
    toJSON(e, t) {
      const r = [];
      (t == null ? void 0 : t.onCreate) && t.onCreate(r);
      let i = 0;
      for (const o of this.items) r.push(Wn(o, String(i++), t));
      return r;
    }
    toString(e, t, r) {
      return e ? kd(this, e, {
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
          o.items.push(ns(d, void 0, r));
        }
      }
      return o;
    }
  }
  function Is(n) {
    let e = Ut(n) ? n.value : n;
    return e && typeof e == "string" && (e = Number(e)), typeof e == "number" && Number.isInteger(e) && e >= 0 ? e : null;
  }
  const Mi = {
    collection: "seq",
    default: true,
    nodeClass: Vr,
    tag: "tag:yaml.org,2002:seq",
    resolve(n, e) {
      return us(n) || e("Expected a sequence for this tag"), n;
    },
    createNode: (n, e, t) => Vr.from(n, e, t)
  }, bo = {
    identify: (n) => typeof n == "string",
    default: true,
    tag: "tag:yaml.org,2002:str",
    resolve: (n) => n,
    stringify(n, e, t, r) {
      return e = Object.assign({
        actualString: true
      }, e), Al(n, e, t, r);
    }
  }, _o = {
    identify: (n) => n == null,
    createNode: () => new Je(null),
    default: true,
    tag: "tag:yaml.org,2002:null",
    test: /^(?:~|[Nn]ull|NULL)?$/,
    resolve: () => new Je(null),
    stringify: ({ source: n }, e) => typeof n == "string" && _o.test.test(n) ? n : e.options.nullStr
  }, Ml = {
    identify: (n) => typeof n == "boolean",
    default: true,
    tag: "tag:yaml.org,2002:bool",
    test: /^(?:[Tt]rue|TRUE|[Ff]alse|FALSE)$/,
    resolve: (n) => new Je(n[0] === "t" || n[0] === "T"),
    stringify({ source: n, value: e }, t) {
      if (n && Ml.test.test(n)) {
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
  const xd = {
    identify: (n) => typeof n == "number",
    default: true,
    tag: "tag:yaml.org,2002:float",
    test: /^(?:[-+]?\.(?:inf|Inf|INF)|\.nan|\.NaN|\.NAN)$/,
    resolve: (n) => n.slice(-3).toLowerCase() === "nan" ? NaN : n[0] === "-" ? Number.NEGATIVE_INFINITY : Number.POSITIVE_INFINITY,
    stringify: Zn
  }, Td = {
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
  }, Ed = {
    identify: (n) => typeof n == "number",
    default: true,
    tag: "tag:yaml.org,2002:float",
    test: /^[-+]?(?:\.[0-9]+|[0-9]+\.[0-9]*)$/,
    resolve(n) {
      const e = new Je(parseFloat(n)), t = n.indexOf(".");
      return t !== -1 && n[n.length - 1] === "0" && (e.minFractionDigits = n.length - t - 1), e;
    },
    stringify: Zn
  }, So = (n) => typeof n == "bigint" || Number.isInteger(n), Cl = (n, e, t, { intAsBigInt: r }) => r ? BigInt(n) : parseInt(n.substring(e), t);
  function Ad(n, e, t) {
    const { value: r } = n;
    return So(r) && r >= 0 ? t + r.toString(e) : Zn(n);
  }
  const Pd = {
    identify: (n) => So(n) && n >= 0,
    default: true,
    tag: "tag:yaml.org,2002:int",
    format: "OCT",
    test: /^0o[0-7]+$/,
    resolve: (n, e, t) => Cl(n, 2, 8, t),
    stringify: (n) => Ad(n, 8, "0o")
  }, Md = {
    identify: So,
    default: true,
    tag: "tag:yaml.org,2002:int",
    test: /^[-+]?[0-9]+$/,
    resolve: (n, e, t) => Cl(n, 0, 10, t),
    stringify: Zn
  }, Cd = {
    identify: (n) => So(n) && n >= 0,
    default: true,
    tag: "tag:yaml.org,2002:int",
    format: "HEX",
    test: /^0x[0-9a-fA-F]+$/,
    resolve: (n, e, t) => Cl(n, 2, 16, t),
    stringify: (n) => Ad(n, 16, "0x")
  }, k0 = [
    Pi,
    Mi,
    bo,
    _o,
    Ml,
    Pd,
    Md,
    Cd,
    xd,
    Td,
    Ed
  ];
  function Hc(n) {
    return typeof n == "bigint" || Number.isInteger(n);
  }
  const Rs = ({ value: n }) => JSON.stringify(n), x0 = [
    {
      identify: (n) => typeof n == "string",
      default: true,
      tag: "tag:yaml.org,2002:str",
      resolve: (n) => n,
      stringify: Rs
    },
    {
      identify: (n) => n == null,
      createNode: () => new Je(null),
      default: true,
      tag: "tag:yaml.org,2002:null",
      test: /^null$/,
      resolve: () => null,
      stringify: Rs
    },
    {
      identify: (n) => typeof n == "boolean",
      default: true,
      tag: "tag:yaml.org,2002:bool",
      test: /^true$|^false$/,
      resolve: (n) => n === "true",
      stringify: Rs
    },
    {
      identify: Hc,
      default: true,
      tag: "tag:yaml.org,2002:int",
      test: /^-?(?:0|[1-9][0-9]*)$/,
      resolve: (n, e, { intAsBigInt: t }) => t ? BigInt(n) : parseInt(n, 10),
      stringify: ({ value: n }) => Hc(n) ? n.toString() : JSON.stringify(n)
    },
    {
      identify: (n) => typeof n == "number",
      default: true,
      tag: "tag:yaml.org,2002:float",
      test: /^-?(?:0|[1-9][0-9]*)(?:\.[0-9]*)?(?:[eE][-+]?[0-9]+)?$/,
      resolve: (n) => parseFloat(n),
      stringify: Rs
    }
  ], T0 = {
    default: true,
    tag: "",
    test: /^/,
    resolve(n, e) {
      return e(`Unresolved plain scalar ${JSON.stringify(n)}`), n;
    }
  }, E0 = [
    Pi,
    Mi
  ].concat(x0, T0), Il = {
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
        for (let w = 0, g = 0; w < f; ++w, g += h) b[w] = d.substr(g, h);
        d = b.join(e === Je.BLOCK_LITERAL ? `
` : " ");
      }
      return Al({
        comment: n,
        type: e,
        value: d
      }, r, i, o);
    }
  };
  function Id(n, e) {
    if (us(n)) for (let t = 0; t < n.items.length; ++t) {
      let r = n.items[t];
      if (!Zt(r)) {
        if (cs(r)) {
          r.items.length > 1 && e("Each pair must have its own sequence indicator");
          const i = r.items[0] || new kn(new Je(null));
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
  function Rd(n, e, t) {
    const { replacer: r } = t, i = new Vr(n);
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
      i.items.push(Pl(d, h, t));
    }
    return i;
  }
  const Rl = {
    collection: "seq",
    default: false,
    tag: "tag:yaml.org,2002:pairs",
    resolve: Id,
    createNode: Rd
  };
  class mi extends Vr {
    constructor() {
      super(), this.add = $n.prototype.add.bind(this), this.delete = $n.prototype.delete.bind(this), this.get = $n.prototype.get.bind(this), this.has = $n.prototype.has.bind(this), this.set = $n.prototype.set.bind(this), this.tag = mi.tag;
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
      const i = Rd(e, t, r), o = new this();
      return o.items = i.items, o;
    }
  }
  mi.tag = "tag:yaml.org,2002:omap";
  const Ll = {
    collection: "seq",
    identify: (n) => n instanceof Map,
    nodeClass: mi,
    default: false,
    tag: "tag:yaml.org,2002:omap",
    resolve(n, e) {
      const t = Id(n, e), r = [];
      for (const { key: i } of t.items) Ut(i) && (r.includes(i.value) ? e(`Ordered maps must not include duplicate keys: ${i.value}`) : r.push(i.value));
      return Object.assign(new mi(), t);
    },
    createNode: (n, e, t) => mi.from(n, e, t)
  };
  function Ld({ value: n, source: e }, t) {
    return e && (n ? Od : Fd).test.test(e) ? e : n ? t.options.trueStr : t.options.falseStr;
  }
  const Od = {
    identify: (n) => n === true,
    default: true,
    tag: "tag:yaml.org,2002:bool",
    test: /^(?:Y|y|[Yy]es|YES|[Tt]rue|TRUE|[Oo]n|ON)$/,
    resolve: () => new Je(true),
    stringify: Ld
  }, Fd = {
    identify: (n) => n === false,
    default: true,
    tag: "tag:yaml.org,2002:bool",
    test: /^(?:N|n|[Nn]o|NO|[Ff]alse|FALSE|[Oo]ff|OFF)$/,
    resolve: () => new Je(false),
    stringify: Ld
  }, A0 = {
    identify: (n) => typeof n == "number",
    default: true,
    tag: "tag:yaml.org,2002:float",
    test: /^(?:[-+]?\.(?:inf|Inf|INF)|\.nan|\.NaN|\.NAN)$/,
    resolve: (n) => n.slice(-3).toLowerCase() === "nan" ? NaN : n[0] === "-" ? Number.NEGATIVE_INFINITY : Number.POSITIVE_INFINITY,
    stringify: Zn
  }, P0 = {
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
  }, M0 = {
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
    stringify: Zn
  }, ds = (n) => typeof n == "bigint" || Number.isInteger(n);
  function ko(n, e, t, { intAsBigInt: r }) {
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
  function Ol(n, e, t) {
    const { value: r } = n;
    if (ds(r)) {
      const i = r.toString(e);
      return r < 0 ? "-" + t + i.substr(1) : t + i;
    }
    return Zn(n);
  }
  const C0 = {
    identify: ds,
    default: true,
    tag: "tag:yaml.org,2002:int",
    format: "BIN",
    test: /^[-+]?0b[0-1_]+$/,
    resolve: (n, e, t) => ko(n, 2, 2, t),
    stringify: (n) => Ol(n, 2, "0b")
  }, I0 = {
    identify: ds,
    default: true,
    tag: "tag:yaml.org,2002:int",
    format: "OCT",
    test: /^[-+]?0[0-7_]+$/,
    resolve: (n, e, t) => ko(n, 1, 8, t),
    stringify: (n) => Ol(n, 8, "0")
  }, R0 = {
    identify: ds,
    default: true,
    tag: "tag:yaml.org,2002:int",
    test: /^[-+]?[0-9][0-9_]*$/,
    resolve: (n, e, t) => ko(n, 0, 10, t),
    stringify: Zn
  }, L0 = {
    identify: ds,
    default: true,
    tag: "tag:yaml.org,2002:int",
    format: "HEX",
    test: /^[-+]?0x[0-9a-fA-F_]+$/,
    resolve: (n, e, t) => ko(n, 2, 16, t),
    stringify: (n) => Ol(n, 16, "0x")
  };
  class gi extends $n {
    constructor(e) {
      super(e), this.tag = gi.tag;
    }
    add(e) {
      let t;
      Zt(e) ? t = e : e && typeof e == "object" && "key" in e && "value" in e && e.value === null ? t = new kn(e.key, null) : t = new kn(e, null), Wr(this.items, t.key) || this.items.push(t);
    }
    get(e, t) {
      const r = Wr(this.items, e);
      return !t && Zt(r) ? Ut(r.key) ? r.key.value : r.key : r;
    }
    set(e, t) {
      if (typeof t != "boolean") throw new Error(`Expected boolean value for set(key, value) in a YAML set, not ${typeof t}`);
      const r = Wr(this.items, e);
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
      if (t && Symbol.iterator in Object(t)) for (let c of t) typeof i == "function" && (c = i.call(t, c, c)), o.items.push(Pl(c, null, r));
      return o;
    }
  }
  gi.tag = "tag:yaml.org,2002:set";
  const Fl = {
    collection: "map",
    identify: (n) => n instanceof Set,
    nodeClass: gi,
    default: false,
    tag: "tag:yaml.org,2002:set",
    createNode: (n, e, t) => gi.from(n, e, t),
    resolve(n, e) {
      if (cs(n)) {
        if (n.hasAllNullValues(true)) return Object.assign(new gi(), n);
        e("Set items must all have null values");
      } else e("Expected a mapping for this tag");
      return n;
    }
  };
  function Nl(n, e) {
    const t = n[0], r = t === "-" || t === "+" ? n.substring(1) : n, i = (c) => e ? BigInt(c) : Number(c), o = r.replace(/_/g, "").split(":").reduce((c, d) => c * i(60) + i(d), i(0));
    return t === "-" ? i(-1) * o : o;
  }
  function Nd(n) {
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
  const Dd = {
    identify: (n) => typeof n == "bigint" || Number.isInteger(n),
    default: true,
    tag: "tag:yaml.org,2002:int",
    format: "TIME",
    test: /^[-+]?[0-9][0-9_]*(?::[0-5]?[0-9])+$/,
    resolve: (n, e, { intAsBigInt: t }) => Nl(n, t),
    stringify: Nd
  }, Ud = {
    identify: (n) => typeof n == "number",
    default: true,
    tag: "tag:yaml.org,2002:float",
    format: "TIME",
    test: /^[-+]?[0-9][0-9_]*(?::[0-5]?[0-9])+\.[0-9_]*$/,
    resolve: (n) => Nl(n, false),
    stringify: Nd
  }, xo = {
    identify: (n) => n instanceof Date,
    default: true,
    tag: "tag:yaml.org,2002:timestamp",
    test: RegExp("^([0-9]{4})-([0-9]{1,2})-([0-9]{1,2})(?:(?:t|T|[ \\t]+)([0-9]{1,2}):([0-9]{1,2}):([0-9]{1,2}(\\.[0-9]+)?)(?:[ \\t]*(Z|[-+][012]?[0-9](?::[0-9]{2})?))?)?$"),
    resolve(n) {
      const e = n.match(xo.test);
      if (!e) throw new Error("!!timestamp expects a date, starting with yyyy-mm-dd");
      const [, t, r, i, o, c, d] = e.map(Number), h = e[7] ? Number((e[7] + "00").substr(1, 3)) : 0;
      let f = Date.UTC(t, r - 1, i, o || 0, c || 0, d || 0, h);
      const b = e[8];
      if (b && b !== "Z") {
        let w = Nl(b, false);
        Math.abs(w) < 30 && (w *= 60), f -= 6e4 * w;
      }
      return new Date(f);
    },
    stringify: ({ value: n }) => (n == null ? void 0 : n.toISOString().replace(/(T00:00:00)?\.000Z$/, "")) ?? ""
  }, Vc = [
    Pi,
    Mi,
    bo,
    _o,
    Od,
    Fd,
    C0,
    I0,
    R0,
    L0,
    A0,
    P0,
    M0,
    Il,
    dr,
    Ll,
    Rl,
    Fl,
    Dd,
    Ud,
    xo
  ], Yc = /* @__PURE__ */ new Map([
    [
      "core",
      k0
    ],
    [
      "failsafe",
      [
        Pi,
        Mi,
        bo
      ]
    ],
    [
      "json",
      E0
    ],
    [
      "yaml11",
      Vc
    ],
    [
      "yaml-1.1",
      Vc
    ]
  ]), qc = {
    binary: Il,
    bool: Ml,
    float: Ed,
    floatExp: Td,
    floatNaN: xd,
    floatTime: Ud,
    int: Md,
    intHex: Cd,
    intOct: Pd,
    intTime: Dd,
    map: Pi,
    merge: dr,
    null: _o,
    omap: Ll,
    pairs: Rl,
    seq: Mi,
    set: Fl,
    timestamp: xo
  }, O0 = {
    "tag:yaml.org,2002:binary": Il,
    "tag:yaml.org,2002:merge": dr,
    "tag:yaml.org,2002:omap": Ll,
    "tag:yaml.org,2002:pairs": Rl,
    "tag:yaml.org,2002:set": Fl,
    "tag:yaml.org,2002:timestamp": xo
  };
  function ca(n, e, t) {
    const r = Yc.get(e);
    if (r && !n) return t && !r.includes(dr) ? r.concat(dr) : r.slice();
    let i = r;
    if (!i) if (Array.isArray(n)) i = [];
    else {
      const o = Array.from(Yc.keys()).filter((c) => c !== "yaml11").map((c) => JSON.stringify(c)).join(", ");
      throw new Error(`Unknown schema "${e}"; use one of ${o} or define customTags array`);
    }
    if (Array.isArray(n)) for (const o of n) i = i.concat(o);
    else typeof n == "function" && (i = n(i.slice()));
    return t && (i = i.concat(dr)), i.reduce((o, c) => {
      const d = typeof c == "string" ? qc[c] : c;
      if (!d) {
        const h = JSON.stringify(c), f = Object.keys(qc).map((b) => JSON.stringify(b)).join(", ");
        throw new Error(`Unknown custom tag ${h}; use one of ${f}`);
      }
      return o.includes(d) || o.push(d), o;
    }, []);
  }
  const F0 = (n, e) => n.key < e.key ? -1 : n.key > e.key ? 1 : 0;
  class Dl {
    constructor({ compat: e, customTags: t, merge: r, resolveKnownTags: i, schema: o, sortMapEntries: c, toStringDefaults: d }) {
      this.compat = Array.isArray(e) ? ca(e, "compat") : e ? ca(null, e) : null, this.name = typeof o == "string" && o || "core", this.knownTags = i ? O0 : {}, this.tags = ca(t, this.name, r), this.toStringOptions = d ?? null, Object.defineProperty(this, Er, {
        value: Pi
      }), Object.defineProperty(this, tr, {
        value: bo
      }), Object.defineProperty(this, Ti, {
        value: Mi
      }), this.sortMapEntries = typeof c == "function" ? c : c === true ? F0 : null;
    }
    clone() {
      const e = Object.create(Dl.prototype, Object.getOwnPropertyDescriptors(this));
      return e.tags = this.tags.slice(), e;
    }
  }
  function N0(n, e) {
    var _a2;
    const t = [];
    let r = e.directives === true;
    if (e.directives !== false && n.directives) {
      const h = n.directives.toString(n);
      h ? (t.push(h), r = true) : n.directives.docStart && (r = true);
    }
    r && t.push("---");
    const i = yd(n, e), { commentString: o } = i.options;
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
      let f = _i(n.contents, i, () => d = null, h);
      d && (f += $r(f, "", o(d))), (f[0] === "|" || f[0] === ">") && t[t.length - 1] === "---" ? t[t.length - 1] = `--- ${f}` : t.push(f);
    } else t.push(_i(n.contents, i));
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
  class fs {
    constructor(e, t, r) {
      this.commentBefore = null, this.comment = null, this.errors = [], this.warnings = [], Object.defineProperty(this, zn, {
        value: ja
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
      (r == null ? void 0 : r._directives) ? (this.directives = r._directives.atDocument(), this.directives.yaml.explicit && (c = this.directives.yaml.version)) : this.directives = new Sn({
        version: c
      }), this.setSchema(c, r), this.contents = e === void 0 ? null : this.createNode(e, i, r);
    }
    clone() {
      const e = Object.create(fs.prototype, {
        [zn]: {
          value: ja
        }
      });
      return e.commentBefore = this.commentBefore, e.comment = this.comment, e.errors = this.errors.slice(), e.warnings = this.warnings.slice(), e.options = Object.assign({}, this.options), this.directives && (e.directives = this.directives.clone()), e.schema = this.schema.clone(), e.contents = Jt(this.contents) ? this.contents.clone(e.schema) : this.contents, this.range && (e.range = this.range.slice()), e;
    }
    add(e) {
      ri(this.contents) && this.contents.add(e);
    }
    addIn(e, t) {
      ri(this.contents) && this.contents.addIn(e, t);
    }
    createAlias(e, t) {
      if (!e.anchor) {
        const r = hd(this);
        e.anchor = !t || r.has(t) ? pd(t || "a", r) : t;
      }
      return new El(e.anchor);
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
      const { aliasDuplicateObjects: o, anchorPrefix: c, flow: d, keepUndefined: h, onTagObj: f, tag: b } = r ?? {}, { onAnchor: w, setAnchors: g, sourceObjects: k } = u0(this, c || "a"), _ = {
        aliasDuplicateObjects: o ?? true,
        keepUndefined: h ?? false,
        onAnchor: w,
        onTagObj: f,
        replacer: i,
        schema: this.schema,
        sourceObjects: k
      }, v = ns(e, b, _);
      return d && Kt(v) && (v.flow = true), g(), v;
    }
    createPair(e, t, r = {}) {
      const i = this.createNode(e, null, r), o = this.createNode(t, null, r);
      return new kn(i, o);
    }
    delete(e) {
      return ri(this.contents) ? this.contents.delete(e) : false;
    }
    deleteIn(e) {
      return Wi(e) ? this.contents == null ? false : (this.contents = null, true) : ri(this.contents) ? this.contents.deleteIn(e) : false;
    }
    get(e, t) {
      return Kt(this.contents) ? this.contents.get(e, t) : void 0;
    }
    getIn(e, t) {
      return Wi(e) ? !t && Ut(this.contents) ? this.contents.value : this.contents : Kt(this.contents) ? this.contents.getIn(e, t) : void 0;
    }
    has(e) {
      return Kt(this.contents) ? this.contents.has(e) : false;
    }
    hasIn(e) {
      return Wi(e) ? this.contents !== void 0 : Kt(this.contents) ? this.contents.hasIn(e) : false;
    }
    set(e, t) {
      this.contents == null ? this.contents = ao(this.schema, [
        e
      ], t) : ri(this.contents) && this.contents.set(e, t);
    }
    setIn(e, t) {
      Wi(e) ? this.contents = t : this.contents == null ? this.contents = ao(this.schema, Array.from(e), t) : ri(this.contents) && this.contents.setIn(e, t);
    }
    setSchema(e, t = {}) {
      typeof e == "number" && (e = String(e));
      let r;
      switch (e) {
        case "1.1":
          this.directives ? this.directives.yaml.version = "1.1" : this.directives = new Sn({
            version: "1.1"
          }), r = {
            resolveKnownTags: false,
            schema: "yaml-1.1"
          };
          break;
        case "1.2":
        case "next":
          this.directives ? this.directives.yaml.version = e : this.directives = new Sn({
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
      else if (r) this.schema = new Dl(Object.assign(r, t));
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
      return typeof c == "function" ? ci(c, {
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
      return N0(this, e);
    }
  }
  function ri(n) {
    if (Kt(n)) return true;
    throw new Error("Expected a YAML collection as document contents");
  }
  class Bd extends Error {
    constructor(e, t, r, i) {
      super(), this.name = e, this.code = r, this.message = i, this.pos = t;
    }
  }
  class zi extends Bd {
    constructor(e, t, r) {
      super("YAMLParseError", e, t, r);
    }
  }
  class D0 extends Bd {
    constructor(e, t, r) {
      super("YAMLWarning", e, t, r);
    }
  }
  const jc = (n, e) => (t) => {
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
  function Si(n, { flow: e, indicator: t, next: r, offset: i, onError: o, parentIndent: c, startOnNewline: d }) {
    let h = false, f = d, b = d, w = "", g = "", k = false, _ = false, v = null, T = null, M = null, E = null, R = null, x = null, C = null;
    for (const $ of n) switch (_ && ($.type !== "space" && $.type !== "newline" && $.type !== "comma" && o($.offset, "MISSING_CHAR", "Tags and anchors must be separated from the next token by white space"), _ = false), v && (f && $.type !== "comment" && $.type !== "newline" && o(v, "TAB_AS_INDENT", "Tabs are not allowed as indentation"), v = null), $.type) {
      case "space":
        !e && (t !== "doc-start" || (r == null ? void 0 : r.type) !== "flow-collection") && $.source.includes("	") && (v = $), b = true;
        break;
      case "comment": {
        b || o($, "MISSING_CHAR", "Comments must be separated from other tokens by white space characters");
        const J = $.source.substring(1) || " ";
        w ? w += g + J : w = J, g = "", f = false;
        break;
      }
      case "newline":
        f ? w ? w += $.source : (!x || t !== "seq-item-ind") && (h = true) : g += $.source, f = true, k = true, (T || M) && (E = $), b = true;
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
          R && o($, "UNEXPECTED_TOKEN", `Unexpected , in ${e}`), R = $, f = false, b = false;
          break;
        }
      default:
        o($, "UNEXPECTED_TOKEN", `Unexpected ${$.type} token`), f = false, b = false;
    }
    const D = n[n.length - 1], G = D ? D.offset + D.source.length : i;
    return _ && r && r.type !== "space" && r.type !== "newline" && r.type !== "comma" && (r.type !== "scalar" || r.source !== "") && o(r.offset, "MISSING_CHAR", "Tags and anchors must be separated from the next token by white space"), v && (f && v.indent <= c || (r == null ? void 0 : r.type) === "block-map" || (r == null ? void 0 : r.type) === "block-seq") && o(v, "TAB_AS_INDENT", "Tabs are not allowed as indentation"), {
      comma: R,
      found: x,
      spaceBefore: h,
      comment: w,
      hasNewline: k,
      anchor: T,
      tag: M,
      newlineAfterProp: E,
      end: G,
      start: C ?? G
    };
  }
  function rs(n) {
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
          if (rs(e.key) || rs(e.value)) return true;
        }
        return false;
      default:
        return true;
    }
  }
  function Ja(n, e, t) {
    if ((e == null ? void 0 : e.type) === "flow-collection") {
      const r = e.end[0];
      r.indent === n && (r.source === "]" || r.source === "}") && rs(e) && t(r, "BAD_INDENT", "Flow end indicator should be more indented than parent", true);
    }
  }
  function $d(n, e, t) {
    const { uniqueKeys: r } = n.options;
    if (r === false) return false;
    const i = typeof r == "function" ? r : (o, c) => o === c || Ut(o) && Ut(c) && o.value === c.value;
    return e.some((o) => i(o.key, t));
  }
  const Xc = "All mapping items must start at the same column";
  function U0({ composeNode: n, composeEmptyNode: e }, t, r, i, o) {
    var _a2;
    const c = (o == null ? void 0 : o.nodeClass) ?? $n, d = new c(t.schema);
    t.atRoot && (t.atRoot = false);
    let h = r.offset, f = null;
    for (const b of r.items) {
      const { start: w, key: g, sep: k, value: _ } = b, v = Si(w, {
        indicator: "explicit-key-ind",
        next: g ?? (k == null ? void 0 : k[0]),
        offset: h,
        onError: i,
        parentIndent: r.indent,
        startOnNewline: true
      }), T = !v.found;
      if (T) {
        if (g && (g.type === "block-seq" ? i(h, "BLOCK_AS_IMPLICIT_KEY", "A block sequence may not be used as an implicit map key") : "indent" in g && g.indent !== r.indent && i(h, "BAD_INDENT", Xc)), !v.anchor && !v.tag && !k) {
          f = v.end, v.comment && (d.comment ? d.comment += `
` + v.comment : d.comment = v.comment);
          continue;
        }
        (v.newlineAfterProp || rs(g)) && i(g ?? w[w.length - 1], "MULTILINE_IMPLICIT_KEY", "Implicit keys need to be on a single line");
      } else ((_a2 = v.found) == null ? void 0 : _a2.indent) !== r.indent && i(h, "BAD_INDENT", Xc);
      t.atKey = true;
      const M = v.end, E = g ? n(t, g, v, i) : e(t, M, w, null, v, i);
      t.schema.compat && Ja(r.indent, g, i), t.atKey = false, $d(t, d.items, E) && i(M, "DUPLICATE_KEY", "Map keys must be unique");
      const R = Si(k ?? [], {
        indicator: "map-value-ind",
        next: _,
        offset: E.range[2],
        onError: i,
        parentIndent: r.indent,
        startOnNewline: !g || g.type === "block-scalar"
      });
      if (h = R.end, R.found) {
        T && ((_ == null ? void 0 : _.type) === "block-map" && !R.hasNewline && i(h, "BLOCK_AS_IMPLICIT_KEY", "Nested mappings are not allowed in compact mappings"), t.options.strict && v.start < R.found.offset - 1024 && i(E.range, "KEY_OVER_1024_CHARS", "The : indicator must be at most 1024 chars after the start of an implicit block mapping key"));
        const x = _ ? n(t, _, R, i) : e(t, h, k, null, R, i);
        t.schema.compat && Ja(r.indent, _, i), h = x.range[2];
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
  function B0({ composeNode: n, composeEmptyNode: e }, t, r, i, o) {
    const c = (o == null ? void 0 : o.nodeClass) ?? Vr, d = new c(t.schema);
    t.atRoot && (t.atRoot = false), t.atKey && (t.atKey = false);
    let h = r.offset, f = null;
    for (const { start: b, value: w } of r.items) {
      const g = Si(b, {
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
      const k = w ? n(t, w, g, i) : e(t, g.end, b, null, g, i);
      t.schema.compat && Ja(r.indent, w, i), h = k.range[2], d.items.push(k);
    }
    return d.range = [
      r.offset,
      h,
      f ?? h
    ], d;
  }
  function hs(n, e, t, r) {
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
  const ua = "Block collections are not allowed within flow collections", da = (n) => n && (n.type === "block-map" || n.type === "block-seq");
  function $0({ composeNode: n, composeEmptyNode: e }, t, r, i, o) {
    var _a2;
    const c = r.start.source === "{", d = c ? "flow map" : "flow sequence", h = (o == null ? void 0 : o.nodeClass) ?? (c ? $n : Vr), f = new h(t.schema);
    f.flow = true;
    const b = t.atRoot;
    b && (t.atRoot = false), t.atKey && (t.atKey = false);
    let w = r.offset + r.start.source.length;
    for (let T = 0; T < r.items.length; ++T) {
      const M = r.items[T], { start: E, key: R, sep: x, value: C } = M, D = Si(E, {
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
        !c && t.options.strict && rs(R) && i(R, "MULTILINE_IMPLICIT_KEY", "Implicit keys of flow sequence pairs need to be on a single line");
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
          Zt($) && ($ = $.value ?? $.key), $.comment ? $.comment += `
` + G : $.comment = G, D.comment = D.comment.substring(G.length + 1);
        }
      }
      if (!c && !x && !D.found) {
        const G = C ? n(t, C, D, i) : e(t, D.end, x, null, D, i);
        f.items.push(G), w = G.range[2], da(C) && i(G.range, "BLOCK_IN_FLOW", ua);
      } else {
        t.atKey = true;
        const G = D.end, $ = R ? n(t, R, D, i) : e(t, G, E, null, D, i);
        da(R) && i($.range, "BLOCK_IN_FLOW", ua), t.atKey = false;
        const J = Si(x ?? [], {
          flow: d,
          indicator: "map-value-ind",
          next: C,
          offset: $.range[2],
          onError: i,
          parentIndent: r.indent,
          startOnNewline: false
        });
        if (J.found) {
          if (!c && !D.found && t.options.strict) {
            if (x) for (const H of x) {
              if (H === J.found) break;
              if (H.type === "newline") {
                i(H, "MULTILINE_IMPLICIT_KEY", "Implicit keys of flow sequence pairs need to be on a single line");
                break;
              }
            }
            D.start < J.found.offset - 1024 && i(J.found, "KEY_OVER_1024_CHARS", "The : indicator must be at most 1024 chars after the start of an implicit flow sequence key");
          }
        } else C && ("source" in C && ((_a2 = C.source) == null ? void 0 : _a2[0]) === ":" ? i(C, "MISSING_CHAR", `Missing space after : in ${d}`) : i(J.start, "MISSING_CHAR", `Missing , or : between ${d} items`));
        const de = C ? n(t, C, J, i) : J.found ? e(t, J.end, x, null, J, i) : null;
        de ? da(C) && i(de.range, "BLOCK_IN_FLOW", ua) : J.comment && ($.comment ? $.comment += `
` + J.comment : $.comment = J.comment);
        const Te = new kn($, de);
        if (t.options.keepSourceTokens && (Te.srcToken = M), c) {
          const H = f;
          $d(t, H.items, $) && i(G, "DUPLICATE_KEY", "Map keys must be unique"), H.items.push(Te);
        } else {
          const H = new $n(t.schema);
          H.flow = true, H.items.push(Te);
          const ee = (de ?? $).range;
          H.range = [
            $.range[0],
            ee[1],
            ee[2]
          ], f.items.push(H);
        }
        w = de ? de.range[2] : J.end;
      }
    }
    const g = c ? "}" : "]", [k, ..._] = r.end;
    let v = w;
    if ((k == null ? void 0 : k.source) === g) v = k.offset + k.source.length;
    else {
      const T = d[0].toUpperCase() + d.substring(1), M = b ? `${T} must end with a ${g}` : `${T} in block collection must be sufficiently indented and end with a ${g}`;
      i(w, b ? "MISSING_CHAR" : "BAD_INDENT", M), k && k.source.length !== 1 && _.unshift(k);
    }
    if (_.length > 0) {
      const T = hs(_, v, t.options.strict, i);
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
  function fa(n, e, t, r, i, o) {
    const c = t.type === "block-map" ? U0(n, e, t, r, o) : t.type === "block-seq" ? B0(n, e, t, r, o) : $0(n, e, t, r, o), d = c.constructor;
    return i === "!" || i === d.tagName ? (c.tag = d.tagName, c) : (i && (c.tag = i), c);
  }
  function W0(n, e, t, r, i) {
    var _a2;
    const o = r.tag, c = o ? e.directives.tagName(o.source, (g) => i(o, "TAG_RESOLVE_FAILED", g)) : null;
    if (t.type === "block-seq") {
      const { anchor: g, newlineAfterProp: k } = r, _ = g && o ? g.offset > o.offset ? g : o : g ?? o;
      _ && (!k || k.offset < _.offset) && i(_, "MISSING_CHAR", "Missing newline after block sequence props");
    }
    const d = t.type === "block-map" ? "map" : t.type === "block-seq" ? "seq" : t.start.source === "{" ? "map" : "seq";
    if (!o || !c || c === "!" || c === $n.tagName && d === "map" || c === Vr.tagName && d === "seq") return fa(n, e, t, i, c);
    let h = e.schema.tags.find((g) => g.tag === c && g.collection === d);
    if (!h) {
      const g = e.schema.knownTags[c];
      if ((g == null ? void 0 : g.collection) === d) e.schema.tags.push(Object.assign({}, g, {
        default: false
      })), h = g;
      else return g ? i(o, "BAD_COLLECTION_TYPE", `${g.tag} used for ${d} collection, but expects ${g.collection ?? "scalar"}`, true) : i(o, "TAG_RESOLVE_FAILED", `Unresolved tag: ${c}`, true), fa(n, e, t, i, c);
    }
    const f = fa(n, e, t, i, c, h), b = ((_a2 = h.resolve) == null ? void 0 : _a2.call(h, f, (g) => i(o, "TAG_RESOLVE_FAILED", g), e.options)) ?? f, w = Jt(b) ? b : new Je(b);
    return w.range = f.range, w.tag = c, (h == null ? void 0 : h.format) && (w.format = h.format), w;
  }
  function z0(n, e, t) {
    const r = e.offset, i = H0(e, n.options.strict, t);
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
    const o = i.mode === ">" ? Je.BLOCK_FOLDED : Je.BLOCK_LITERAL, c = e.source ? V0(e.source) : [];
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
    let w = "", g = "", k = false;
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
      o === Je.BLOCK_LITERAL ? (w += g + T.slice(h) + M, g = `
`) : T.length > h || M[0] === "	" ? (g === " " ? g = `
` : !k && g === `
` && (g = `

`), w += g + T.slice(h) + M, g = `
`, k = true) : M === "" ? g === `
` ? w += `
` : g = `
` : (w += g + M, g = " ", k = false);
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
    const _ = r + i.length + e.source.length;
    return {
      value: w,
      type: o,
      comment: i.comment,
      range: [
        r,
        _,
        _
      ]
    };
  }
  function H0({ offset: n, props: e }, t, r) {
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
    let f = false, b = "", w = i.length;
    for (let g = 1; g < e.length; ++g) {
      const k = e[g];
      switch (k.type) {
        case "space":
          f = true;
        case "newline":
          w += k.source.length;
          break;
        case "comment":
          t && !f && r(k, "MISSING_CHAR", "Comments must be separated from other tokens by white space characters"), w += k.source.length, b = k.source.substring(1);
          break;
        case "error":
          r(k, "UNEXPECTED_TOKEN", k.message), w += k.source.length;
          break;
        default: {
          const _ = `Unexpected token in block scalar header: ${k.type}`;
          r(k, "UNEXPECTED_TOKEN", _);
          const v = k.source;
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
  function V0(n) {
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
  function Y0(n, e, t) {
    const { offset: r, type: i, source: o, end: c } = n;
    let d, h;
    const f = (g, k, _) => t(r + g, k, _);
    switch (i) {
      case "scalar":
        d = Je.PLAIN, h = q0(o, f);
        break;
      case "single-quoted-scalar":
        d = Je.QUOTE_SINGLE, h = j0(o, f);
        break;
      case "double-quoted-scalar":
        d = Je.QUOTE_DOUBLE, h = X0(o, f);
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
    const b = r + o.length, w = hs(c, b, e, t);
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
  function q0(n, e) {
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
    return t && e(0, "BAD_SCALAR_START", `Plain value cannot start with ${t}`), Wd(n);
  }
  function j0(n, e) {
    return (n[n.length - 1] !== "'" || n.length === 1) && e(n.length, "MISSING_CHAR", "Missing closing 'quote"), Wd(n.slice(1, -1)).replace(/''/g, "'");
  }
  function Wd(n) {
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
  function X0(n, e) {
    let t = "";
    for (let r = 1; r < n.length - 1; ++r) {
      const i = n[r];
      if (!(i === "\r" && n[r + 1] === `
`)) if (i === `
`) {
        const { fold: o, offset: c } = G0(n, r);
        t += o, r = c;
      } else if (i === "\\") {
        let o = n[++r];
        const c = K0[o];
        if (c) t += c;
        else if (o === `
`) for (o = n[r + 1]; o === " " || o === "	"; ) o = n[++r + 1];
        else if (o === "\r" && n[r + 1] === `
`) for (o = n[++r + 1]; o === " " || o === "	"; ) o = n[++r + 1];
        else if (o === "x" || o === "u" || o === "U") {
          const d = o === "x" ? 2 : o === "u" ? 4 : 8;
          t += J0(n, r + 1, d, e), r += d;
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
  function G0(n, e) {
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
  const K0 = {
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
  function J0(n, e, t, r) {
    const i = n.substr(e, t), c = i.length === t && /^[0-9a-fA-F]+$/.test(i) ? parseInt(i, 16) : NaN;
    try {
      return String.fromCodePoint(c);
    } catch {
      const d = n.substr(e - 2, t + 2);
      return r(e - 2, "BAD_DQ_ESCAPE", `Invalid escape sequence ${d}`), d;
    }
  }
  function zd(n, e, t, r) {
    const { value: i, type: o, comment: c, range: d } = e.type === "block-scalar" ? z0(n, e, r) : Y0(e, n.options.strict, r), h = t ? n.directives.tagName(t.source, (w) => r(t, "TAG_RESOLVE_FAILED", w)) : null;
    let f;
    n.options.stringKeys && n.atKey ? f = n.schema[tr] : h ? f = Z0(n.schema, i, h, t, r) : e.type === "scalar" ? f = Q0(n, i, e, r) : f = n.schema[tr];
    let b;
    try {
      const w = f.resolve(i, (g) => r(t ?? e, "TAG_RESOLVE_FAILED", g), n.options);
      b = Ut(w) ? w : new Je(w);
    } catch (w) {
      const g = w instanceof Error ? w.message : String(w);
      r(t ?? e, "TAG_RESOLVE_FAILED", g), b = new Je(i);
    }
    return b.range = d, b.source = i, o && (b.type = o), h && (b.tag = h), f.format && (b.format = f.format), c && (b.comment = c), b;
  }
  function Z0(n, e, t, r, i) {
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
  function Q0({ atKey: n, directives: e, schema: t }, r, i, o) {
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
  function ew(n, e, t) {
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
  const tw = {
    composeNode: Hd,
    composeEmptyNode: Ul
  };
  function Hd(n, e, t, r) {
    const i = n.atKey, { spaceBefore: o, comment: c, anchor: d, tag: h } = t;
    let f, b = true;
    switch (e.type) {
      case "alias":
        f = nw(n, e, r), (d || h) && r(e, "ALIAS_PROPS", "An alias node must not specify any properties");
        break;
      case "scalar":
      case "single-quoted-scalar":
      case "double-quoted-scalar":
      case "block-scalar":
        f = zd(n, e, h, r), d && (f.anchor = d.source.substring(1));
        break;
      case "block-map":
      case "block-seq":
      case "flow-collection":
        try {
          f = W0(tw, n, e, t, r), d && (f.anchor = d.source.substring(1));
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
    return f ?? (f = Ul(n, e.offset, void 0, null, t, r)), d && f.anchor === "" && r(d, "BAD_ALIAS", "Anchor cannot be an empty string"), i && n.options.stringKeys && (!Ut(f) || typeof f.value != "string" || f.tag && f.tag !== "tag:yaml.org,2002:str") && r(h ?? e, "NON_STRING_KEY", "With stringKeys, all keys must be strings"), o && (f.spaceBefore = true), c && (e.type === "scalar" && e.source === "" ? f.comment = c : f.commentBefore = c), n.options.keepSourceTokens && b && (f.srcToken = e), f;
  }
  function Ul(n, e, t, r, { spaceBefore: i, comment: o, anchor: c, tag: d, end: h }, f) {
    const b = {
      type: "scalar",
      offset: ew(e, t, r),
      indent: -1,
      source: ""
    }, w = zd(n, b, d, f);
    return c && (w.anchor = c.source.substring(1), w.anchor === "" && f(c, "BAD_ALIAS", "Anchor cannot be an empty string")), i && (w.spaceBefore = true), o && (w.comment = o, w.range[2] = h), w;
  }
  function nw({ options: n }, { offset: e, source: t, end: r }, i) {
    const o = new El(t.substring(1));
    o.source === "" && i(e, "BAD_ALIAS", "Alias cannot be an empty string"), o.source.endsWith(":") && i(e + t.length - 1, "BAD_ALIAS", "Alias ending in : is ambiguous", true);
    const c = e + t.length, d = hs(r, c, n.strict, i);
    return o.range = [
      e,
      c,
      d.offset
    ], d.comment && (o.comment = d.comment), o;
  }
  function rw(n, e, { offset: t, start: r, value: i, end: o }, c) {
    const d = Object.assign({
      _directives: e
    }, n), h = new fs(void 0, d), f = {
      atKey: false,
      atRoot: true,
      directives: h.directives,
      options: h.options,
      schema: h.schema
    }, b = Si(r, {
      indicator: "doc-start",
      next: i ?? (o == null ? void 0 : o[0]),
      offset: t,
      onError: c,
      parentIndent: 0,
      startOnNewline: true
    });
    b.found && (h.directives.docStart = true, i && (i.type === "block-map" || i.type === "block-seq") && !b.hasNewline && c(b.end, "MISSING_CHAR", "Block collection cannot start on same line with directives-end marker")), h.contents = i ? Hd(f, i, b, c) : Ul(f, b.end, r, null, b, c);
    const w = h.contents.range[2], g = hs(o, w, false, c);
    return g.comment && (h.comment = g.comment), h.range = [
      t,
      w,
      g.offset
    ], h;
  }
  function Di(n) {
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
  function Gc(n) {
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
  class iw {
    constructor(e = {}) {
      this.doc = null, this.atDirectives = false, this.prelude = [], this.errors = [], this.warnings = [], this.onError = (t, r, i, o) => {
        const c = Di(t);
        o ? this.warnings.push(new D0(c, r, i)) : this.errors.push(new zi(c, r, i));
      }, this.directives = new Sn({
        version: e.version || "1.2"
      }), this.options = e;
    }
    decorate(e, t) {
      const { comment: r, afterEmptyLine: i } = Gc(this.prelude);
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
        comment: Gc(this.prelude).comment,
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
            const o = Di(e);
            o[0] += t, this.onError(o, "BAD_DIRECTIVE", r, i);
          }), this.prelude.push(e.source), this.atDirectives = true;
          break;
        case "document": {
          const t = rw(this.options, this.directives, e, this.onError);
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
          const t = e.source ? `${e.message}: ${JSON.stringify(e.source)}` : e.message, r = new zi(Di(e), "UNEXPECTED_TOKEN", t);
          this.atDirectives || !this.doc ? this.errors.push(r) : this.doc.errors.push(r);
          break;
        }
        case "doc-end": {
          if (!this.doc) {
            const r = "Unexpected doc-end without preceding document";
            this.errors.push(new zi(Di(e), "UNEXPECTED_TOKEN", r));
            break;
          }
          this.doc.directives.docEnd = true;
          const t = hs(e.end, e.offset + e.source.length, this.doc.options.strict, this.onError);
          if (this.decorate(this.doc, true), t.comment) {
            const r = this.doc.comment;
            this.doc.comment = r ? `${r}
${t.comment}` : t.comment;
          }
          this.doc.range[2] = t.offset;
          break;
        }
        default:
          this.errors.push(new zi(Di(e), "UNEXPECTED_TOKEN", `Unsupported token ${e.type}`));
      }
    }
    *end(e = false, t = -1) {
      if (this.doc) this.decorate(this.doc, true), yield this.doc, this.doc = null;
      else if (e) {
        const r = Object.assign({
          _directives: this.directives
        }, this.options), i = new fs(void 0, r);
        this.atDirectives && this.onError(t, "MISSING_CHAR", "Missing directives-end indicator line"), i.range = [
          0,
          t,
          t
        ], this.decorate(i, false), yield i;
      }
    }
  }
  const Vd = "\uFEFF", Yd = "", qd = "", Za = "";
  function sw(n) {
    switch (n) {
      case Vd:
        return "byte-order-mark";
      case Yd:
        return "doc-mode";
      case qd:
        return "flow-error-end";
      case Za:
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
  const Kc = new Set("0123456789ABCDEFabcdef"), ow = new Set("0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz-#;/?:@&=+$_.!~*'()"), Ls = new Set(",[]{}"), aw = new Set(` ,[]{}
\r	`), ha = (n) => !n || aw.has(n);
  class lw {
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
      if (e[0] === Vd && (yield* this.pushCount(1), e = e.substring(1)), e[0] === "%") {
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
      return yield Yd, yield* this.parseLineStart();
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
          return yield* this.pushUntil(ha), "doc";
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
      if ((r !== -1 && r < this.indentNext && i[0] !== "#" || r === 0 && (i.startsWith("---") || i.startsWith("...")) && qn(i[3])) && !(r === this.indentNext - 1 && this.flowLevel === 1 && (i[0] === "]" || i[0] === "}"))) return this.flowLevel = 0, yield qd, yield* this.parseLineStart();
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
          return yield* this.pushUntil(ha), "flow";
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
      return yield Za, yield* this.pushToIndex(e + 1, true), yield* this.parseLineStart();
    }
    *parsePlainScalar() {
      const e = this.flowLevel > 0;
      let t = this.pos - 1, r = this.pos - 1, i;
      for (; i = this.buffer[++r]; ) if (i === ":") {
        const o = this.buffer[r + 1];
        if (qn(o) || e && Ls.has(o)) break;
        t = r;
      } else if (qn(i)) {
        let o = this.buffer[r + 1];
        if (i === "\r" && (o === `
` ? (r += 1, i = `
`, o = this.buffer[r + 1]) : t = r), o === "#" || e && Ls.has(o)) break;
        if (i === `
`) {
          const c = this.continueScalar(r + 1);
          if (c === -1) break;
          r = Math.max(r, c - 2);
        }
      } else {
        if (e && Ls.has(i)) break;
        t = r;
      }
      return !i && !this.atEnd ? this.setNext("plain-scalar") : (yield Za, yield* this.pushToIndex(t + 1, true), e ? "flow" : "doc");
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
          return (yield* this.pushUntil(ha)) + (yield* this.pushSpaces(true)) + (yield* this.pushIndicators());
        case "-":
        case "?":
        case ":": {
          const e = this.flowLevel > 0, t = this.charAt(1);
          if (qn(t) || e && Ls.has(t)) return e ? this.flowKey && (this.flowKey = false) : this.indentNext = this.indentValue + 1, (yield* this.pushCount(1)) + (yield* this.pushSpaces(true)) + (yield* this.pushIndicators());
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
        for (; t; ) if (ow.has(t)) t = this.buffer[++e];
        else if (t === "%" && Kc.has(this.buffer[e + 1]) && Kc.has(this.buffer[e + 2])) t = this.buffer[e += 3];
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
  class cw {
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
  function Jc(n) {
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
  function jd(n) {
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
  function Os(n) {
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
  function ii(n) {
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
  function Zc(n) {
    if (n.start.type === "flow-seq-start") for (const e of n.items) e.sep && !e.value && !_r(e.start, "explicit-key-ind") && !_r(e.sep, "map-value-ind") && (e.key && (e.value = e.key), delete e.key, jd(e.value) ? e.value.end ? Array.prototype.push.apply(e.value.end, e.sep) : e.value.end = e.sep : Array.prototype.push.apply(e.start, e.sep), delete e.sep);
  }
  class uw {
    constructor(e) {
      this.atNewLine = true, this.atScalar = false, this.indent = 0, this.offset = 0, this.onKeyLine = false, this.stack = [], this.source = "", this.type = "", this.lexer = new lw(), this.onNewLine = e;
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
      const t = sw(e);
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
        switch (t.type === "block-scalar" ? t.indent = "indent" in r ? r.indent : 0 : t.type === "flow-collection" && r.type === "document" && (t.indent = 0), t.type === "flow-collection" && Zc(t), r.type) {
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
          i && !i.sep && !i.value && i.start.length > 0 && Jc(i.start) === -1 && (t.indent === 0 || i.start.every((o) => o.type !== "comment" || o.indent < t.indent)) && (r.type === "document" ? r.end = i.start : r.items.push({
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
          Jc(e.start) !== -1 ? (yield* this.pop(), yield* this.step()) : e.start.push(this.sourceToken);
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
        const t = Os(this.peek(2)), r = ii(t);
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
            else if (jd(t.key) && !_r(t.sep, "newline")) {
              const c = ii(t.start), d = t.key, h = t.sep;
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
              const c = ii(t.start);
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
          const i = Os(r), o = ii(i);
          Zc(e);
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
          const t = Os(e), r = ii(t);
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
          const t = Os(e), r = ii(t);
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
  function dw(n) {
    const e = n.prettyErrors !== false;
    return {
      lineCounter: n.lineCounter || e && new cw() || null,
      prettyErrors: e
    };
  }
  function fw(n, e = {}) {
    const { lineCounter: t, prettyErrors: r } = dw(e), i = new uw(t == null ? void 0 : t.addNewLine), o = new iw(e);
    let c = null;
    for (const d of o.compose(i.parse(n), true, n.length)) if (!c) c = d;
    else if (c.options.logLevel !== "silent") {
      c.errors.push(new zi(d.range.slice(0, 2), "MULTIPLE_DOCS", "Source contains multiple documents; please use YAML.parseAllDocuments()"));
      break;
    }
    return r && t && (c.errors.forEach(jc(n, t)), c.warnings.forEach(jc(n, t))), c;
  }
  function vi(n, e, t) {
    let r;
    const i = fw(n, t);
    if (!i) return null;
    if (i.warnings.forEach((o) => wd(i.options.logLevel, o)), i.errors.length > 0) {
      if (i.options.logLevel !== "silent") throw i.errors[0];
      i.errors = [];
    }
    return i.toJS(Object.assign({
      reviver: r
    }, t));
  }
  function Qa(n, e, t) {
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
    return ls(n) && !r ? n.toString(t) : new fs(n, r, t).toString(t);
  }
  const hw = (() => {
    const n = new Uint32Array(256);
    for (let e = 0; e < 256; e++) {
      let t = e;
      for (let r = 0; r < 8; r++) t = t & 1 ? 3988292384 ^ t >>> 1 : t >>> 1;
      n[e] = t >>> 0;
    }
    return n;
  })();
  function pw(n) {
    let e = 4294967295;
    for (let t = 0; t < n.length; t++) e = hw[(e ^ n[t]) & 255] ^ e >>> 8;
    return (e ^ 4294967295) >>> 0;
  }
  function mw(n) {
    const e = n.getHours() << 11 | n.getMinutes() << 5 | Math.floor(n.getSeconds() / 2), t = Math.max(1980, n.getFullYear()) - 1980 << 9 | n.getMonth() + 1 << 5 | n.getDate();
    return [
      e,
      t
    ];
  }
  function gw(n, e = /* @__PURE__ */ new Date()) {
    const t = new TextEncoder(), [r, i] = mw(e), o = [], c = [];
    let d = 0;
    for (const [k, _] of n) {
      const v = t.encode(k), T = pw(_), M = new Uint8Array(30 + v.length), E = new DataView(M.buffer);
      E.setUint32(0, 67324752, true), E.setUint16(4, 20, true), E.setUint16(6, 2048, true), E.setUint16(8, 0, true), E.setUint16(10, r, true), E.setUint16(12, i, true), E.setUint32(14, T, true), E.setUint32(18, _.length, true), E.setUint32(22, _.length, true), E.setUint16(26, v.length, true), M.set(v, 30);
      const R = new Uint8Array(46 + v.length), x = new DataView(R.buffer);
      x.setUint32(0, 33639248, true), x.setUint16(4, 20, true), x.setUint16(6, 20, true), x.setUint16(8, 2048, true), x.setUint16(10, 0, true), x.setUint16(12, r, true), x.setUint16(14, i, true), x.setUint32(16, T, true), x.setUint32(20, _.length, true), x.setUint32(24, _.length, true), x.setUint16(28, v.length, true), x.setUint32(42, d, true), R.set(v, 46), o.push(M, _), c.push(R), d += M.length + _.length;
    }
    const h = c.reduce((k, _) => k + _.length, 0), f = new Uint8Array(22), b = new DataView(f.buffer);
    b.setUint32(0, 101010256, true), b.setUint16(8, n.length, true), b.setUint16(10, n.length, true), b.setUint32(12, h, true), b.setUint32(16, d, true);
    const w = new Uint8Array(d + h + f.length);
    let g = 0;
    for (const k of [
      ...o,
      ...c,
      f
    ]) w.set(k, g), g += k.length;
    return w;
  }
  const Xd = (n) => n.length > 4 && n[0] === 80 && n[1] === 75 && n[2] === 3 && n[3] === 4;
  async function vw(n) {
    const e = new Blob([
      n
    ]).stream().pipeThrough(new DecompressionStream("deflate-raw"));
    return new Uint8Array(await new Response(e).arrayBuffer());
  }
  async function yw(n) {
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
      const h = e.getUint16(i + 10, true), f = e.getUint32(i + 20, true), b = e.getUint16(i + 28, true), w = e.getUint16(i + 30, true), g = e.getUint16(i + 32, true), k = e.getUint32(i + 42, true), _ = o.decode(n.subarray(i + 46, i + 46 + b)), v = k + 30 + e.getUint16(k + 26, true) + e.getUint16(k + 28, true), T = n.subarray(v, v + f);
      _.endsWith("/") || (h === 0 ? c.set(_, T.slice()) : h === 8 && c.set(_, await vw(T))), i += 46 + b + w + g;
    }
    return c;
  }
  const Gd = "MICROPOLIS-GAME.yml", Kd = "city.cty", Jd = "city.mop", Zd = 27120, ww = `# MICROPOLIS-GAME.yml: a Micropolis game, saved with everything about how it was being played.
# It is an instance of the micropolis-game skill (skills/micropolis-game in MicropolisCore): the
# city is city.cty, the standard SimCity file any SimCity plays; city.mop adds each tile's tile
# set. Recorded play, snapshots and the journal go in the folders this file names.
`, bw = (n) => ww + Qa(n, {
    lineWidth: 100
  });
  function _w(n, e, t = []) {
    const r = new TextEncoder();
    return [
      [
        Gd,
        r.encode(bw(n))
      ],
      [
        Kd,
        e.slice(0, Zd)
      ],
      [
        Jd,
        e
      ],
      ...t
    ];
  }
  const pa = (n, e, t = []) => gw(_w(n, e, t));
  async function ma(n) {
    var _a2, _b2;
    if (!Xd(n)) return {
      game: null,
      city: n,
      files: /* @__PURE__ */ new Map()
    };
    const e = await yw(n), t = e.get(Gd), r = t ? vi(new TextDecoder().decode(t)) : null, i = e.get(((_a2 = r == null ? void 0 : r.city) == null ? void 0 : _a2.tiles) ?? Jd) ?? e.get(((_b2 = r == null ? void 0 : r.city) == null ? void 0 : _b2.file) ?? Kd) ?? null;
    return {
      game: r,
      city: i,
      files: e
    };
  }
  const ga = (n) => `${n.trim().replace(/[^A-Za-z0-9]+/g, "-").replace(/^-|-$/g, "") || "city"}.micropolis.zip`, Ys = [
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
  ], To = (n) => Ys.find((e) => e.id === n) ?? null;
  function Sw(n, e) {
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
  const kw = 0.5;
  function Qc(n) {
    const e = parseInt(n.slice(1), 16), t = e >> 16 & 255, r = e >> 8 & 255, i = e & 255;
    return (255 << 24 | i << 16 | r << 8 | t) >>> 0;
  }
  const el = "micropolis-map-overlay";
  function xw() {
    var _a2, _b2;
    try {
      return ((_b2 = To((_a2 = globalThis.localStorage) == null ? void 0 : _a2.getItem(el))) == null ? void 0 : _b2.id) ?? "";
    } catch {
      return "";
    }
  }
  const jn = Ft({
    id: xw()
  });
  function Hi(n) {
    var _a2;
    jn.id = ((_a2 = To(n)) == null ? void 0 : _a2.id) ?? "";
    try {
      jn.id ? localStorage.setItem(el, jn.id) : localStorage.removeItem(el);
    } catch {
    }
  }
  const Tw = "Micropolis City - Don Hopkins' Web Edition";
  function eu(n, e = crypto.randomUUID(), t) {
    var _a2;
    const r = Y, i = (_a2 = r.simulator) == null ? void 0 : _a2.micropolis, o = r.mapCamera, c = {
      ...o ? {
        view: {
          panX: va(o.panX),
          panY: va(o.panY),
          zoom: va(o.zoom, 4)
        }
      } : {},
      tool: Mt.activeToolId,
      speed: r.speedId,
      paused: r.simPaused,
      tile_set: r.tileSet,
      overlay: jn.id || void 0,
      panels: JSON.parse(Jv()),
      tool_palette: {
        shown: Xt.shown,
        width: Xt.width
      }
    }, d = r.messageLog.slice(-500).map((h) => ({
      year: h.year,
      month: h.month,
      index: h.index,
      text: Qi(h.index),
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
      saved_by: Tw,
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
  const va = (n, e = 2) => Math.round(n * 10 ** e) / 10 ** e;
  function Ew(n) {
    const e = n.ui ?? {}, t = Y.simulator;
    if (e.panels) try {
      Zv(JSON.stringify(e.panels));
    } catch {
    }
    e.tool_palette && (e.tool_palette.shown !== Xt.shown && Bs(), oi(e.tool_palette.width ?? null)), typeof e.tile_set == "number" && t && (t.setTileSet(e.tile_set), yu(e.tile_set)), e.overlay !== void 0 && Hi(e.overlay ?? ""), e.tool && Mt.setActiveTool(e.tool), e.speed && xi(e.speed).id === e.speed && Dt.dispatch(`sim.speed.${e.speed}`, {
      source: "panel"
    }), typeof e.paused == "boolean" && t && t.setPaused(e.paused), e.view && Y.setMapCamera(e.view);
  }
  var Aw = te('<li class="svelte-1m9rd6u"><button type="button" role="option" title="Click to see it; double-click to load it"><span class="city-name svelte-1m9rd6u"> </span> <span class="facts svelte-1m9rd6u"> </span></button></li>'), Pw = te("<dt>Score</dt><dd> </dd>", 1), Mw = te("<dt>Level</dt><dd> </dd>", 1), Cw = te("<dt>Speed</dt><dd> </dd>", 1), Iw = te("<dt>Tile set</dt><dd> </dd>", 1), Rw = te("<dt>Overlay</dt><dd> </dd>", 1), Lw = te("<dt>Messages</dt><dd> </dd>", 1), Ow = te("<!> <!> <!> <!> <!> <!>", 1), Fw = te('<div class="detail svelte-1m9rd6u"><dl class="rows"><dt>Saved</dt> <dd> </dd> <!></dl> <div class="buttons svelte-1m9rd6u"><button type="button" class="primary svelte-1m9rd6u">Load</button> <button type="button" class="svelte-1m9rd6u">Overwrite</button> <button type="button" class="svelte-1m9rd6u">Download</button> <button type="button" class="danger svelte-1m9rd6u">Delete</button></div></div>'), Nw = te('<ul class="saved svelte-1m9rd6u" role="listbox" aria-label="Saved games"></ul> <!>', 1), Dw = te('<p class="none">No games saved yet.</p>'), Uw = te("<option> </option>"), Bw = te("<option> </option>"), $w = te('<option>Load scenario or city\u2026</option><optgroup label="Scenarios"></optgroup><hr/><optgroup label="Cities"></optgroup>', 1), Ww = te('<p class="note svelte-1m9rd6u" role="status"> </p>'), zw = te('<div data-panel-body="city"><section class="group"><h3 class="group-title">This city</h3> <div class="indent stack svelte-1m9rd6u"><label class="name-row svelte-1m9rd6u"><span>Name:</span> <input type="text" class="svelte-1m9rd6u"/></label> <div class="buttons svelte-1m9rd6u"><button type="button" class="primary svelte-1m9rd6u" title="Save the game in this browser, as a new saved game">Save in browser</button> <button type="button" title="The city as a standard .cty file, which any SimCity plays" class="svelte-1m9rd6u">Download City</button> <button type="button" title="The whole game as a zip: the city, the panels, the view and the rest, as you have it now" class="svelte-1m9rd6u">Download Game</button> <button type="button" class="svelte-1m9rd6u">Open file\u2026</button></div> <input type="file" accept=".cty,.mop,.zip,application/zip,application/octet-stream" hidden=""/></div></section> <section class="group"><h3 class="group-title">Saved in this browser</h3> <!></section> <section class="group"><h3 class="group-title">Start over</h3> <div class="indent stack svelte-1m9rd6u"><select aria-label="Load scenario or city" class="svelte-1m9rd6u"><!></select> <button type="button" class="svelte-1m9rd6u">New random city</button></div></section> <!></div>');
  function Hw(n, e) {
    Tt(e, true);
    let t = j(Ft([])), r = j(""), i = j(null), o = j(null), c = j("");
    const d = () => Y.attachedSimulator, h = ie(() => {
      var _a2;
      return (((_a2 = d()) == null ? void 0 : _a2.cityFileNames) ?? []).map((K) => {
        const fe = K.split("/").pop().replace(/\.cty$/, ""), X = fe.startsWith("scenario_"), He = fe.replace(/^scenario_/, "").replace(/_/g, " ").replace(/\b\w/g, (Ge) => Ge.toUpperCase());
        return {
          path: K,
          name: He,
          scenario: X
        };
      }).sort((K, fe) => Number(fe.scenario) - Number(K.scenario) || K.name.localeCompare(fe.name));
    }), f = ie(() => a(h).filter((K) => K.scenario)), b = ie(() => a(h).filter((K) => !K.scenario));
    async function w() {
      try {
        O(t, await e0(), true);
      } catch {
        O(i, "This browser will not keep cities.");
      }
    }
    Mr(() => {
      w(), O(r, Y.cityName || "", true);
    });
    function g(K, fe) {
      const X = d();
      X && (fe && X.micropolis && X.micropolis.setCityName(fe), X.syncMapViews(), X.render(), Y.syncFromEngine(), Y.poke.bumpMap(), O(r, Y.cityName || a(r), true), O(i, `Loaded ${K}.`));
    }
    let k = null;
    const _ = () => a(r).trim() || Y.cityName || "My City";
    function v() {
      const K = _(), fe = eu(K, k == null ? void 0 : k.id, k);
      return k = fe, fe;
    }
    function T(K, fe) {
      const X = new Set(a(t).filter((st) => st.id !== fe).map((st) => st.name.toLowerCase()));
      if (!X.has(K.toLowerCase())) return K;
      const He = K.replace(/\s+\d+$/, "");
      let Ge = 2;
      for (; X.has(`${He} ${Ge}`.toLowerCase()); ) Ge++;
      return `${He} ${Ge}`;
    }
    async function M(K) {
      const fe = d();
      if (!(fe == null ? void 0 : fe.micropolis) || !fe.micropolisengine) return;
      const X = fe.micropolis, He = K ? K.name : T(_()), Ge = {
        ...v(),
        name: He
      }, st = await t0({
        ...K ? {
          id: K.id
        } : {},
        name: He,
        year: Y.cityYear,
        month: Y.cityMonth,
        population: Number(X.cityPop),
        funds: Number(X.totalFunds),
        bytes: pa(Ge, Ws(fe.micropolisengine, X))
      });
      O(i, K ? `Saved over ${He}.` : `Saved ${He} in this browser.`, true), await w(), await D(st.id);
    }
    const E = () => M();
    let R = j(null), x = j(null);
    const C = ie(() => a(t).find((K) => K.id === a(R)) ?? null);
    async function D(K) {
      O(R, K, true), O(x, null);
      const fe = await aa(K);
      !fe || a(R) !== K || O(x, fe.game ? vi(fe.game) : (await ma(fe.bytes)).game, true);
    }
    async function G() {
      var _a2;
      if (!a(R)) return;
      const K = (_a2 = a(C)) == null ? void 0 : _a2.name;
      await n0(a(R)), O(R, null), O(x, null), await w(), O(i, `Deleted ${K}.`);
    }
    async function $(K) {
      const fe = d(), X = await aa(K);
      if (!(fe == null ? void 0 : fe.micropolis) || !fe.micropolisengine || !X) return;
      const He = await ma(X.bytes), Ge = He.game ?? (X.game ? vi(X.game) : null);
      if (!He.city || !qa(fe.micropolisengine, fe.micropolis, He.city)) {
        O(i, `Could not load ${X.name}.`);
        return;
      }
      g(X.name, X.name), J(Ge);
    }
    function J(K) {
      k = K, K && Ew(K);
    }
    async function de(K) {
      const fe = await aa(K);
      fe && (Xd(fe.bytes) ? Ms(fe.bytes, ga(fe.name)) : Ms(pa(fe.game ? vi(fe.game) : eu(fe.name), fe.bytes), ga(fe.name)));
    }
    function Te() {
      const K = d();
      !(K == null ? void 0 : K.micropolis) || !K.micropolisengine || Ms(Ws(K.micropolisengine, K.micropolis).slice(0, Zd), r0(_()));
    }
    function H() {
      const K = d();
      !(K == null ? void 0 : K.micropolis) || !K.micropolisengine || Ms(pa(v(), Ws(K.micropolisengine, K.micropolis)), ga(_()));
    }
    async function ee(K) {
      var _a2;
      const fe = d();
      if (!K || !(fe == null ? void 0 : fe.micropolis) || !fe.micropolisengine) return;
      let X;
      try {
        X = await ma(new Uint8Array(await K.arrayBuffer()));
      } catch {
        O(i, `${K.name} is not a city or a game.`);
        return;
      }
      const He = ((_a2 = X.game) == null ? void 0 : _a2.name) ?? K.name.replace(/(\.micropolis)?\.(zip|cty|mop)$/i, "").replace(/[_-]+/g, " ");
      if (!X.city || !qa(fe.micropolisengine, fe.micropolis, X.city)) {
        O(i, `${K.name} is not a city or a game.`);
        return;
      }
      g(K.name, He), J(X.game);
    }
    function se(K) {
      const fe = d();
      if (!(fe == null ? void 0 : fe.micropolis) || !K) return;
      const X = a(h).find((Ge) => Ge.path === K), He = X ? X.scenario ? `the ${X.name} scenario` : X.name : K;
      k = null, fe.micropolis.loadCity(K) ? g(He, X == null ? void 0 : X.name) : O(i, `Could not load ${K}.`), O(c, "");
    }
    async function ge() {
      k = null, await Dt.dispatch("city.generate-random", {
        source: "panel"
      }), g("a new random city");
    }
    var Ae = zw(), _e = I(Ae), Ee = L(I(_e), 2), xe = I(Ee), Se = L(I(xe), 2);
    Gt(Se), P(xe);
    var ne = L(xe, 2), W = I(ne), oe = L(W, 2), we = L(oe, 2), V = L(we, 2);
    P(ne);
    var be = L(ne, 2);
    dn(be, (K) => O(o, K), () => a(o)), P(Ee), P(_e);
    var De = L(_e, 2), ve = L(I(De), 2);
    {
      var Ye = (K) => {
        var fe = Nw(), X = ft(fe);
        ut(X, 21, () => a(t), (st) => st.id, (st, at) => {
          var gt = Aw(), q = I(gt);
          let ye;
          var Ne = I(q), ze = I(Ne, true);
          P(Ne);
          var tt = L(Ne, 2), ht = I(tt);
          P(tt), P(q), P(gt), ce((lt, At, zt) => {
            ye = pt(q, 1, "open svelte-1m9rd6u", null, ye, {
              selected: a(R) === a(at).id
            }), he(q, "aria-selected", a(R) === a(at).id), ae(ze, a(at).name), ae(ht, `${lt ?? ""} \xB7 pop. ${At ?? ""} \xB7 ${zt ?? ""}`);
          }, [
            () => kl(a(at).month, a(at).year),
            () => Gi(a(at).population),
            () => br(a(at).funds)
          ]), re("click", q, () => D(a(at).id)), re("dblclick", q, () => $(a(at).id)), z(st, gt);
        }), P(X);
        var He = L(X, 2);
        {
          var Ge = (st) => {
            var at = Fw(), gt = I(at), q = L(I(gt), 2), ye = I(q, true);
            P(q);
            var Ne = L(q, 2);
            {
              var ze = (Ke) => {
                const ct = ie(() => a(x));
                var mn = Ow(), an = ft(mn);
                {
                  var wn = (vt) => {
                    var Pe = Pw(), Ht = L(ft(Pe)), nn = I(Ht, true);
                    P(Ht), ce((tn) => ae(nn, tn), [
                      () => Gi(a(ct).city.score)
                    ]), z(vt, Pe);
                  };
                  Re(an, (vt) => {
                    a(ct).city.score !== void 0 && vt(wn);
                  });
                }
                var Ze = L(an, 2);
                {
                  var bn = (vt) => {
                    var Pe = Mw(), Ht = L(ft(Pe)), nn = I(Ht, true);
                    P(Ht), ce((tn) => ae(nn, tn), [
                      () => {
                        var _a2;
                        return ((_a2 = no.find((tn) => tn.value === a(ct).city.level)) == null ? void 0 : _a2.label) ?? a(ct).city.level;
                      }
                    ]), z(vt, Pe);
                  };
                  Re(Ze, (vt) => {
                    a(ct).city.level !== void 0 && vt(bn);
                  });
                }
                var en = L(Ze, 2);
                {
                  var fn = (vt) => {
                    var Pe = Cw(), Ht = L(ft(Pe)), nn = I(Ht);
                    P(Ht), ce((tn) => ae(nn, `${tn ?? ""}${a(ct).ui.paused ? ", paused" : ""}`), [
                      () => xi(a(ct).ui.speed).label
                    ]), z(vt, Pe);
                  };
                  Re(en, (vt) => {
                    var _a2;
                    ((_a2 = a(ct).ui) == null ? void 0 : _a2.speed) && vt(fn);
                  });
                }
                var xn = L(en, 2);
                {
                  var gn = (vt) => {
                    var Pe = Iw(), Ht = L(ft(Pe)), nn = I(Ht, true);
                    P(Ht), ce(() => {
                      var _a2;
                      return ae(nn, ((_a2 = Xn[a(ct).ui.tile_set]) == null ? void 0 : _a2.label) ?? a(ct).ui.tile_set);
                    }), z(vt, Pe);
                  };
                  Re(xn, (vt) => {
                    var _a2;
                    ((_a2 = a(ct).ui) == null ? void 0 : _a2.tile_set) !== void 0 && vt(gn);
                  });
                }
                var Fn = L(xn, 2);
                {
                  var Tn = (vt) => {
                    var Pe = Rw(), Ht = L(ft(Pe)), nn = I(Ht, true);
                    P(Ht), ce((tn) => ae(nn, tn), [
                      () => {
                        var _a2;
                        return ((_a2 = To(a(ct).ui.overlay)) == null ? void 0 : _a2.label) ?? a(ct).ui.overlay;
                      }
                    ]), z(vt, Pe);
                  };
                  Re(Fn, (vt) => {
                    var _a2;
                    ((_a2 = a(ct).ui) == null ? void 0 : _a2.overlay) && vt(Tn);
                  });
                }
                var Cr = L(Fn, 2);
                {
                  var hn = (vt) => {
                    var Pe = Lw(), Ht = L(ft(Pe)), nn = I(Ht, true);
                    P(Ht), ce((tn) => ae(nn, tn), [
                      () => Gi(a(ct).messages.length)
                    ]), z(vt, Pe);
                  };
                  Re(Cr, (vt) => {
                    var _a2;
                    ((_a2 = a(ct).messages) == null ? void 0 : _a2.length) && vt(hn);
                  });
                }
                z(Ke, mn);
              };
              Re(Ne, (Ke) => {
                a(x) && Ke(ze);
              });
            }
            P(gt);
            var tt = L(gt, 2), ht = I(tt), lt = L(ht, 2), At = L(lt, 2), zt = L(At, 2);
            P(tt), P(at), ce((Ke) => {
              ae(ye, Ke), he(lt, "title", `Save the game as it is now over ${a(C).name ?? ""}`);
            }, [
              () => new Date(a(C).savedAt).toLocaleString()
            ]), re("click", ht, () => $(a(C).id)), re("click", lt, () => M(a(C))), re("click", At, () => de(a(C).id)), re("click", zt, G), z(st, at);
          };
          Re(He, (st) => {
            a(C) && st(Ge);
          });
        }
        z(K, fe);
      }, le = (K) => {
        var fe = Dw();
        z(K, fe);
      };
      Re(ve, (K) => {
        a(t).length ? K(Ye) : K(le, -1);
      });
    }
    P(De);
    var ke = L(De, 2), Le = L(I(ke), 2), We = I(Le);
    rp(We, () => {
      var K = I(We), fe = $w(), X = ft(fe);
      X.value = X.__value = "";
      var He = L(X);
      ut(He, 21, () => a(f), (st) => st.path, (st, at) => {
        var gt = Uw(), q = I(gt, true);
        P(gt);
        var ye = {};
        ce(() => {
          ae(q, a(at).name), ye !== (ye = a(at).path) && (gt.value = (gt.__value = a(at).path) ?? "");
        }), z(st, gt);
      }), P(He);
      var Ge = L(He, 2);
      ut(Ge, 21, () => a(b), (st) => st.path, (st, at) => {
        var gt = Bw(), q = I(gt, true);
        P(gt);
        var ye = {};
        ce(() => {
          ae(q, a(at).name), ye !== (ye = a(at).path) && (gt.value = (gt.__value = a(at).path) ?? "");
        }), z(st, gt);
      }), P(Ge), z(K, fe);
    });
    var Xe = L(We, 2);
    P(Le), P(ke);
    var qe = L(ke, 2);
    {
      var It = (K) => {
        var fe = Ww(), X = I(fe, true);
        P(fe), ce(() => ae(X, a(i))), z(K, fe);
      };
      Re(qe, (K) => {
        a(i) && K(It);
      });
    }
    P(Ae), ce(() => he(Se, "placeholder", Y.cityName || "My City")), ip(Se, () => a(r), (K) => O(r, K)), re("click", W, E), re("click", oe, Te), re("click", we, H), re("click", V, () => {
      var _a2;
      return (_a2 = a(o)) == null ? void 0 : _a2.click();
    }), re("change", be, (K) => {
      var _a2;
      return ee((_a2 = K.currentTarget.files) == null ? void 0 : _a2[0]);
    }), re("change", We, () => se(a(c))), tp(We, () => a(c), (K) => O(c, K)), re("click", Xe, ge), z(n, Ae), Et();
  }
  Qt([
    "click",
    "change",
    "dblclick"
  ]);
  const yi = {
    helicopter: 2,
    monster: 5,
    tornado: 6
  }, Vw = {
    21: yi.monster,
    22: yi.tornado,
    41: yi.helicopter
  }, Yw = (n) => Vw[n.index] ?? null, Qd = (n) => n.important || fp.has(n.index), qw = (n) => gu.has(n.index), Ui = () => Y.messageLog.filter(Qd), gr = Ft({
    at: null
  }), Bn = {
    get list() {
      return Ui();
    },
    get index() {
      const n = Ui().length;
      return gr.at === null ? n - 1 : Math.min(gr.at, n - 1);
    },
    get current() {
      return Ui()[this.index] ?? null;
    },
    get following() {
      return gr.at === null;
    },
    previous() {
      const n = this.index;
      n > 0 && (gr.at = n - 1);
    },
    next() {
      const n = this.index, e = Ui().length;
      gr.at = n + 1 >= e - 1 ? null : n + 1;
    },
    newest() {
      gr.at = null;
    },
    hold(n) {
      n >= 0 && (gr.at = n);
    },
    show(n) {
      const e = Ui();
      for (let t = e.length - 1; t >= 0; t--) if (e[t].index === n) return gr.at = t === e.length - 1 ? null : t, true;
      return false;
    }
  };
  var jw = te('<button type="button" class="svelte-1dqtq2z"> </button>'), Xw = te('<div data-panel-body="disasters"><section class="group"><h3 class="group-title">Do not click!</h3> <div class="indent buttons svelte-1dqtq2z"></div></section> <label class="check svelte-1dqtq2z"><input type="checkbox"/> Disasters also happen on their own</label></div>');
  function Gw(n, e) {
    Tt(e, true);
    const t = ie(() => {
      var _a2;
      Y.optionsRevision;
      const w = (_a2 = Y.attachedSimulator) == null ? void 0 : _a2.micropolis;
      return w ? $u.disasters.get(w) : false;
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
        const k = Y.messageX, _ = Y.messageY;
        k >= 0 && _ >= 0 && Y.panMapTo(k, _, true), bi("notice");
        return;
      }
      if ((_a2 = g.data) == null ? void 0 : _a2.busy) {
        Cm(), r[w] !== void 0 && Bn.show(r[w]) && bi("notice"), Mt.setLastToolFeedback(g.message ?? null);
        return;
      }
      g.message && (Fu(), Mt.setLastToolFeedback(g.message));
    }
    async function o(w) {
      await Dt.dispatch("options.set", {
        source: "panel",
        args: {
          option: "disasters",
          on: w
        }
      }), Y.bumpOptions();
    }
    var c = Xw(), d = I(c), h = L(I(d), 2);
    ut(h, 21, () => zu, (w) => w.id, (w, g) => {
      var k = jw(), _ = I(k, true);
      P(k), ce(() => ae(_, a(g).label)), re("click", k, () => i(a(g).id)), z(w, k);
    }), P(h), P(d);
    var f = L(d, 2), b = I(f);
    Gt(b), Cn(), P(f), P(c), ce(() => Ln(b, a(t))), re("change", b, (w) => o(w.currentTarget.checked)), z(n, c), Et();
  }
  Qt([
    "click",
    "change"
  ]);
  var Kw = te('<label class="check svelte-1kbrrw1"><input type="checkbox"/> <span> </span></label>'), Jw = te("<option> </option>"), Zw = te('<label class="check svelte-1kbrrw1"><input type="radio" name="game-level"/> </label>'), Qw = te('<div data-panel-body="options"><section class="group"><h3 class="group-title">Options</h3> <div class="indent list svelte-1kbrrw1"></div></section> <section class="group"><h3 class="group-title">Tile set</h3> <div class="indent"><select aria-label="Tile set" class="svelte-1kbrrw1"></select> <span class="keys svelte-1kbrrw1"><kbd class="svelte-1kbrrw1">-</kbd> <kbd class="svelte-1kbrrw1">=</kbd></span></div></section> <section class="group"><h3 class="group-title">Game level</h3> <div class="indent levels svelte-1kbrrw1" role="radiogroup" aria-label="Game level"></div></section></div>');
  function eb(n, e) {
    Tt(e, true);
    const t = ie(() => {
      var _a2;
      Y.optionsRevision, Y.gameLevel;
      const _ = (_a2 = Y.attachedSimulator) == null ? void 0 : _a2.micropolis;
      return {
        on: Object.fromEntries(to.map((v) => [
          v.id,
          _ ? v.get(_) : false
        ])),
        level: Y.gameLevel
      };
    });
    async function r(_, v) {
      await Dt.dispatch("options.set", {
        source: "panel",
        args: {
          option: _,
          on: v
        }
      }), Y.bumpOptions();
    }
    async function i(_) {
      await Dt.dispatch("options.level", {
        source: "panel",
        args: {
          level: _.toLowerCase()
        }
      }), Y.syncFromEngine();
    }
    var o = Qw(), c = I(o), d = L(I(c), 2);
    ut(d, 21, () => to, (_) => _.id, (_, v) => {
      var T = Kw(), M = I(T);
      Gt(M);
      var E = L(M, 2), R = I(E, true);
      P(E), P(T), ce(() => {
        he(T, "title", a(v).about), Ln(M, a(t).on[a(v).id]), ae(R, a(v).label);
      }), re("change", M, (x) => r(a(v).id, x.currentTarget.checked)), z(_, T);
    }), P(d), P(c);
    var h = L(c, 2), f = L(I(h), 2), b = I(f);
    ut(b, 21, () => Xn, (_) => _.id, (_, v) => {
      var T = Jw(), M = I(T, true);
      P(T);
      var E = {};
      ce(() => {
        ae(M, a(v).label), E !== (E = a(v).id) && (T.value = (T.__value = a(v).id) ?? "");
      }), z(_, T);
    }), P(b);
    var w;
    co(b), Cn(2), P(f), P(h);
    var g = L(h, 2), k = L(I(g), 2);
    ut(k, 21, () => no, (_) => _.value, (_, v) => {
      var T = Zw(), M = I(T);
      Gt(M);
      var E = L(M);
      P(T), ce(() => {
        Ln(M, a(t).level === a(v).value), ae(E, ` ${a(v).label ?? ""}`);
      }), re("change", M, () => i(a(v).label)), z(_, T);
    }), P(k), P(g), P(o), ce(() => {
      var _a2, _b2, _c2;
      w !== (w = (_a2 = Xn[Y.tileSet]) == null ? void 0 : _a2.id) && (b.value = (b.__value = (_b2 = Xn[Y.tileSet]) == null ? void 0 : _b2.id) ?? "", is(b, (_c2 = Xn[Y.tileSet]) == null ? void 0 : _c2.id));
    }), re("change", b, (_) => void Dt.dispatch("tile-set.set", {
      source: "panel",
      args: {
        set: _.currentTarget.value
      }
    })), z(n, o), Et();
  }
  Qt([
    "change"
  ]);
  var tb = te("<span> </span>"), nb = te('<div data-panel-body="speed"><section class="group"><h3 class="group-title">Speed</h3> <label class="indent speed svelte-pp38xc"><span class="name"> </span> <span class="rate svelte-pp38xc" title="Simulation steps a second"> </span> <kbd title="Its key" class="svelte-pp38xc"> </kbd> <input type="range" min="0" step="1" class="svelte-pp38xc"/> <span class="notches svelte-pp38xc" aria-hidden="true"></span></label></section> <label class="pause svelte-pp38xc"><input type="checkbox"/> Pause <kbd class="svelte-pp38xc">0</kbd></label></div>');
  function rb(n, e) {
    Tt(e, true);
    const t = ie(() => xi(Y.speedId)), r = ie(() => Gn.indexOf(a(t))), i = (R) => {
      const x = Gn[R];
      x && x.id !== Y.speedId && Dt.dispatch(`sim.speed.${x.id}`, {
        source: "panel"
      });
    }, o = () => void Dt.dispatch("sim.toggle-pause", {
      source: "panel"
    });
    var c = nb(), d = I(c), h = L(I(d), 2), f = I(h), b = I(f, true);
    P(f);
    var w = L(f, 2), g = I(w);
    P(w);
    var k = L(w, 2), _ = I(k, true);
    P(k);
    var v = L(k, 2);
    Gt(v);
    var T = L(v, 2);
    ut(T, 23, () => Gn, (R) => R.id, (R, x, C) => {
      var D = tb();
      let G;
      var $ = I(D, true);
      P(D), ce(() => {
        he(D, "title", a(x).label), G = pt(D, 1, "svelte-pp38xc", null, G, {
          on: a(C) === a(r)
        }), ae($, a(x).key);
      }), z(R, D);
    }), P(T), P(h), P(d);
    var M = L(d, 2), E = I(M);
    Gt(E), Cn(2), P(M), P(c), ce((R) => {
      ae(b, a(t).label), ae(g, `${R ?? ""} steps/s`), ae(_, a(t).key), he(v, "max", Gn.length - 1), Pr(v, a(r)), he(v, "aria-valuetext", a(t).label), Ln(E, Y.simPaused);
    }, [
      () => Math.round(pu(a(t)))
    ]), re("input", v, (R) => i(Number(R.currentTarget.value))), re("change", E, o), z(n, c), Et();
  }
  Qt([
    "input",
    "change"
  ]);
  const ib = [
    "Crime",
    "Pollution",
    "Housing costs",
    "Taxes",
    "Traffic",
    "Unemployment",
    "Fires"
  ], sb = [
    "Village",
    "Town",
    "City",
    "Capital",
    "Metropolis",
    "Megalopolis"
  ], ob = [
    "Easy",
    "Medium",
    "Hard"
  ], tu = (n) => (n == null ? void 0 : n.value) ?? Number(n);
  function ab() {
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
        name: ib[o] ?? `Problem ${o}`,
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
      cityClass: sb[tu(n.cityClass)] ?? "",
      gameLevel: ob[tu(n.gameLevel)] ?? "",
      score: n.cityScore,
      scoreChange: n.cityScoreDelta
    };
  }
  var lb = te("<dt> </dt> <dd> </dd>", 1), cb = te('<dl class="rows"></dl>'), ub = te('<p class="none">No complaints yet.</p>'), db = te('<div data-panel-body="evaluation"><section class="group"><h3 class="group-title">Public opinion</h3> <p class="question indent">Is the mayor doing a good job?</p> <dl class="rows"><dt>Yes</dt> <dd> </dd> <dt>No</dt> <dd> </dd></dl></section> <section class="group"><h3 class="group-title">Worst problems</h3> <!></section> <section class="group"><h3 class="group-title">Statistics</h3> <dl class="rows"><dt>Population</dt> <dd> </dd> <dt>Net migration</dt> <dd> </dd> <dt>Assessed value</dt> <dd> </dd> <dt>Category</dt> <dd> </dd> <dt>Game level</dt> <dd> </dd></dl></section> <section class="group"><h3 class="group-title">Score</h3> <dl class="rows"><dt>Overall</dt> <dd> </dd> <dt>Annual change</dt> <dd> </dd></dl></section></div>');
  function fb(n, e) {
    Tt(e, true);
    const t = ie(ab);
    var r = db(), i = I(r), o = L(I(i), 4), c = L(I(o), 2), d = I(c);
    P(c);
    var h = L(c, 4), f = I(h);
    P(h), P(o), P(i);
    var b = L(i, 2), w = L(I(b), 2);
    {
      var g = (Ee) => {
        var xe = cb();
        ut(xe, 21, () => a(t).problems, (Se) => Se.name, (Se, ne) => {
          var W = lb(), oe = ft(W), we = I(oe, true);
          P(oe);
          var V = L(oe, 2), be = I(V);
          P(V), ce(() => {
            ae(we, a(ne).name), ae(be, `${a(ne).percent ?? ""}%`);
          }), z(Se, W);
        }), P(xe), z(Ee, xe);
      }, k = (Ee) => {
        var xe = ub();
        z(Ee, xe);
      };
      Re(w, (Ee) => {
        a(t).problems.length ? Ee(g) : Ee(k, -1);
      });
    }
    P(b);
    var _ = L(b, 2), v = L(I(_), 2), T = L(I(v), 2), M = I(T, true);
    P(T);
    var E = L(T, 4);
    let R;
    var x = I(E, true);
    P(E);
    var C = L(E, 4), D = I(C, true);
    P(C);
    var G = L(C, 4), $ = I(G, true);
    P(G);
    var J = L(G, 4), de = I(J, true);
    P(J), P(v), P(_);
    var Te = L(_, 2), H = L(I(Te), 2), ee = L(I(H), 2), se = I(ee, true);
    P(ee);
    var ge = L(ee, 4);
    let Ae;
    var _e = I(ge, true);
    P(ge), P(H), P(Te), P(r), ce((Ee, xe, Se, ne, W) => {
      ae(d, `${a(t).yes ?? ""}%`), ae(f, `${a(t).no ?? ""}%`), ae(M, Ee), R = pt(E, 1, "", null, R, {
        positive: a(t).migration > 0,
        negative: a(t).migration < 0
      }), ae(x, xe), ae(D, Se), ae($, a(t).cityClass), ae(de, a(t).gameLevel), ae(se, ne), Ae = pt(ge, 1, "", null, Ae, {
        positive: a(t).scoreChange > 0,
        negative: a(t).scoreChange < 0
      }), ae(_e, W);
    }, [
      () => Gi(a(t).population),
      () => Wc(a(t).migration),
      () => br(a(t).assessedValue),
      () => Gi(a(t).score),
      () => Wc(a(t).scoreChange)
    ]), z(n, r), Et();
  }
  const tl = [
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
  ], hb = {
    ten: "10 years",
    "hundred-twenty": "120 years"
  }, pb = {
    ten: 0,
    "hundred-twenty": 1
  }, nu = [
    "res",
    "com",
    "ind"
  ];
  function mb(n) {
    var _a2;
    Y.historyRevision, Y.cityTime;
    const e = ((_a2 = Y.attachedSimulator) == null ? void 0 : _a2.micropolis) ?? null;
    if (!e) return [];
    const t = /* @__PURE__ */ new Map();
    for (const o of tl) {
      const c = e.getHistorySeries(o.type, pb[n]);
      t.set(o.id, c.slice().reverse());
    }
    const r = Math.max(...nu.flatMap((o) => t.get(o))), i = r > 128 ? 128 / r : 1;
    return tl.map((o) => {
      const c = nu.includes(o.id) ? i : 1;
      return {
        info: o,
        values: t.get(o.id).map((d) => Math.max(0, Math.min(255, d * c)) / 256)
      };
    });
  }
  var gb = te('<label class="svelte-13wj123"><input type="radio" name="graph-scale"/> </label>'), vb = Jn('<line x1="0" stroke="#a0a0a0" stroke-width="0.5" vector-effect="non-scaling-stroke"></line>'), yb = Jn('<polyline fill="none" stroke-width="2" vector-effect="non-scaling-stroke"></polyline>'), wb = te('<label class="key svelte-13wj123"><input type="checkbox"/> <span class="swatch svelte-13wj123"></span> </label>'), bb = te('<div class="graph svelte-13wj123" data-panel-body="graph"><div class="scales svelte-13wj123" role="radiogroup" aria-label="Time span"></div> <svg preserveAspectRatio="none" role="img" aria-label="City history graph" class="svelte-13wj123"><rect fill="#bfbfbf"></rect><!><!></svg> <div role="separator" aria-orientation="horizontal" aria-label="Make the graph taller or shorter" title="Drag to make the graph taller or shorter; double-click for its own height"></div> <div class="legend svelte-13wj123"></div></div>');
  function _b(n, e) {
    Tt(e, true);
    let t = j(false);
    function r(R) {
      if (R.button !== 0) return;
      const x = R.currentTarget, C = x.closest(".body");
      if (!C) return;
      R.preventDefault(), x.setPointerCapture(R.pointerId), O(t, true);
      const D = R.clientY, G = C.getBoundingClientRect().height, $ = (de) => qi("graph", G + (de.clientY - D)), J = () => {
        O(t, false), x.removeEventListener("pointermove", $), x.removeEventListener("pointerup", J), x.removeEventListener("pointercancel", J);
      };
      x.addEventListener("pointermove", $), x.addEventListener("pointerup", J), x.addEventListener("pointercancel", J);
    }
    let i = j("ten"), o = Ft({
      res: true,
      com: true,
      ind: true,
      money: true,
      crime: true,
      pollution: true
    });
    const c = ie(() => mb(a(i))), d = 240, h = 128;
    function f(R) {
      const x = R.length > 1 ? d / (R.length - 1) : d;
      return R.map((C, D) => `${(D * x).toFixed(1)},${(h - C * h).toFixed(1)}`).join(" ");
    }
    var b = bb(), w = I(b);
    ut(w, 21, () => Object.entries(hb), ([R, x]) => R, (R, x) => {
      var C = ie(() => Hh(a(x), 2));
      let D = () => a(C)[0], G = () => a(C)[1];
      var $ = gb(), J = I($);
      Gt(J);
      var de = L(J);
      P($), ce(() => {
        Pr(J, D()), Ln(J, a(i) === D()), ae(de, ` ${G() ?? ""}`);
      }), re("change", J, () => O(i, D(), true)), z(R, $);
    }), P(w);
    var g = L(w, 2);
    he(g, "viewBox", "0 0 240 128");
    var k = I(g);
    he(k, "width", d), he(k, "height", h);
    var _ = L(k);
    ut(_, 16, () => [
      0.25,
      0.5,
      0.75
    ], (R) => R, (R, x) => {
      var C = vb();
      he(C, "x2", d), ce(() => {
        he(C, "y1", h * x), he(C, "y2", h * x);
      }), z(R, C);
    });
    var v = L(_);
    ut(v, 17, () => a(c), (R) => R.info.id, (R, x) => {
      var C = On(), D = ft(C);
      {
        var G = ($) => {
          var J = yb();
          ce((de) => {
            he(J, "points", de), he(J, "stroke", a(x).info.colour);
          }, [
            () => f(a(x).values)
          ]), z($, J);
        };
        Re(D, ($) => {
          o[a(x).info.id] && $(G);
        });
      }
      z(R, C);
    }), P(g);
    var T = L(g, 2);
    let M;
    var E = L(T, 2);
    ut(E, 21, () => tl, (R) => R.id, (R, x) => {
      var C = wb(), D = I(C);
      Gt(D);
      var G = L(D, 2);
      let $;
      var J = L(G);
      P(C), ce(() => {
        Ln(D, o[a(x).id]), $ = Ct(G, "", $, {
          background: a(x).colour
        }), ae(J, ` ${a(x).label ?? ""}`);
      }), re("change", D, (de) => o[a(x).id] = de.currentTarget.checked), z(R, C);
    }), P(E), P(b), ce(() => M = pt(T, 1, "split svelte-13wj123", null, M, {
      active: a(t)
    })), re("pointerdown", T, r), re("dblclick", T, () => qi("graph", null)), z(n, b), Et();
  }
  Qt([
    "change",
    "pointerdown",
    "dblclick"
  ]);
  var Sb = te('<button type="button" class="text place svelte-61lacj" title="Go there"> </button>'), kb = te('<span class="text svelte-61lacj"> </span>'), xb = te('<li><span class="when svelte-61lacj"> </span> <!></li>'), Tb = te('<ol class="svelte-61lacj"></ol>'), Eb = te('<p class="none svelte-61lacj">No messages yet.</p>'), Ab = te('<div class="messages svelte-61lacj" data-panel-body="messages"><!></div>');
  function Pb(n, e) {
    Tt(e, true);
    const t = ie(() => [
      ...Y.messageLog
    ].reverse());
    var r = Ab(), i = I(r);
    {
      var o = (d) => {
        var h = Tb();
        ut(h, 23, () => a(t), (f, b) => a(t).length - b, (f, b) => {
          var w = xb();
          let g;
          var k = I(w), _ = I(k, true);
          P(k);
          var v = L(k, 2);
          {
            var T = (E) => {
              var R = Sb(), x = I(R, true);
              P(R), ce((C) => ae(x, C), [
                () => Qi(a(b).index)
              ]), re("click", R, () => Y.panMapTo(a(b).x, a(b).y, true)), z(E, R);
            }, M = (E) => {
              var R = kb(), x = I(R, true);
              P(R), ce((C) => ae(x, C), [
                () => Qi(a(b).index)
              ]), z(E, R);
            };
            Re(v, (E) => {
              a(b).x >= 0 && a(b).y >= 0 ? E(T) : E(M, -1);
            });
          }
          P(w), ce((E) => {
            g = pt(w, 1, "svelte-61lacj", null, g, {
              important: a(b).important
            }), ae(_, E);
          }, [
            () => kl(a(b).month, a(b).year)
          ]), z(f, w);
        }), P(h), z(d, h);
      }, c = (d) => {
        var h = Eb();
        z(d, h);
      };
      Re(i, (d) => {
        a(t).length ? d(o) : d(c, -1);
      });
    }
    P(r), z(n, r), Et();
  }
  Qt([
    "click"
  ]);
  const Mb = "" + new URL("../assets/tilessm.CqZprp4v.png", import.meta.url).href;
  var Cb = te("<option> </option>"), Ib = te('<span class="swatch svelte-6tafd5" title="Falling"></span>'), Rb = te('<span class="swatch svelte-6tafd5" title="More of it, more of these pixels"></span> <!>', 1), Lb = te('<div data-panel-body="map" class="map-panel svelte-6tafd5"><label class="choose svelte-6tafd5"><span>Overlay:</span> <button type="button" class="pie-button svelte-6tafd5" title="Choose an overlay from a pie menu" aria-label="Choose an overlay from a pie menu">\u{1F967}</button> <select class="svelte-6tafd5"><option>None</option><!></select> <!></label> <div class="map svelte-6tafd5" role="img" aria-label="The whole city; press or drag to move the map there"><canvas></canvas> <canvas class="over svelte-6tafd5"></canvas></div></div> <!>', 1);
  function Ob(n, e) {
    Tt(e, true);
    const t = ji({
      count: 10,
      first: 0,
      clockwise: true,
      label: "Overlay"
    }, [
      ...Ys.slice(0, 5).map((q) => ({
        label: q.label,
        action: q.id
      })),
      {
        label: "None",
        action: ""
      },
      ...Ys.slice(5).map((q) => ({
        label: q.label,
        action: q.id
      }))
    ]);
    let r = j(null);
    _t(() => {
      if (a(r)) return _l();
    });
    let i = j(true), o = "";
    function c(q) {
      fl(q), Hi(typeof (q == null ? void 0 : q.action) == "string" ? q.action : o);
    }
    function d(q) {
      o = jn.id, q.preventDefault(), q.currentTarget.setPointerCapture(q.pointerId), O(i, true), O(r, {
        x: q.clientX,
        y: q.clientY
      }, true);
    }
    function h(q) {
      if (q.key !== "Enter" && q.key !== " ") return;
      q.preventDefault();
      const ye = q.currentTarget.getBoundingClientRect();
      o = jn.id, O(i, false), O(r, {
        x: ye.left + ye.width / 2,
        y: ye.top + ye.height / 2
      }, true);
    }
    function f(q, ye) {
      O(r, null), hl(), typeof (ye == null ? void 0 : ye.action) == "string" && Hi(ye.action);
    }
    function b() {
      O(r, null), Hi(o), pl();
    }
    const w = 3, g = 1023, k = 250, _ = 100;
    let v = j(null), T = j(null), M = j(null), E = j(120), R = j(100), x = j(Ft({
      left: 0,
      top: 0,
      width: 0,
      height: 0
    }));
    const C = ie(() => To(jn.id));
    let D = null, G = 0, $ = null;
    async function J() {
      const q = new Image();
      q.src = Mb, await q.decode();
      const ye = document.createElement("canvas");
      ye.width = q.width, ye.height = q.height;
      const Ne = ye.getContext("2d");
      Ne.drawImage(q, 0, 0);
      const ze = new Uint32Array(Ne.getImageData(0, 0, q.width, q.height).data.buffer);
      G = Math.floor(q.height / w), D = new Uint32Array(G * w * w);
      for (let tt = 0; tt < G; tt++) for (let ht = 0; ht < w; ht++) for (let lt = 0; lt < w; lt++) D[tt * 9 + ht * w + lt] = ze[(tt * w + ht) * q.width + lt];
    }
    function de() {
      const q = Y.memory.mapU16, ye = Y.memory.bounds();
      if (!q || !ye || !D || !a(T)) return;
      (ye.w !== a(E) || ye.h !== a(R)) && (O(E, ye.w, true), O(R, ye.h, true));
      const Ne = a(E) * w, ze = a(R) * w;
      (!$ || $.width !== Ne || $.height !== ze) && ($ = new ImageData(Ne, ze));
      const tt = new Uint32Array($.data.buffer);
      for (let ht = 0; ht < a(E); ht++) for (let lt = 0; lt < a(R); lt++) {
        let At = q[ht * a(R) + lt] & g;
        At >= G && (At = 0);
        const zt = At * 9, Ke = lt * w * Ne + ht * w;
        for (let ct = 0; ct < w; ct++) for (let mn = 0; mn < w; mn++) tt[Ke + ct * Ne + mn] = D[zt + ct * w + mn];
      }
      (a(T).width !== Ne || a(T).height !== ze) && (a(T).width = Ne, a(T).height = ze, Te()), a(T).getContext("2d").putImageData($, 0, 0);
    }
    function Te() {
      if (!a(v) || !a(T) || !a(M) || !a(T).width) return;
      const q = a(v).getBoundingClientRect(), ye = Math.min(q.width / a(T).width, q.height / a(T).height), Ne = a(T).width * ye, ze = a(T).height * ye;
      O(x, {
        left: (q.width - Ne) / 2,
        top: (q.height - ze) / 2,
        width: Ne,
        height: ze
      }, true), O(xe, ye < 1);
      const tt = window.devicePixelRatio || 1, ht = Math.max(1, Math.round(Ne * tt)), lt = Math.max(1, Math.round(ze * tt));
      (a(M).width !== ht || a(M).height !== lt) && (a(M).width = ht, a(M).height = lt), Ee();
    }
    let H = null, ee = null, se = null, ge = 2654435769;
    function Ae() {
      return ge ^= ge << 13, ge ^= ge >>> 17, ge ^= ge << 5, (ge >>> 0) / 4294967296;
    }
    function _e() {
      var _a2;
      const q = (_a2 = Y.simulator) == null ? void 0 : _a2.micropolis;
      if (!a(C) || !(q == null ? void 0 : q.getDataMap)) {
        H = null;
        return;
      }
      const ye = q.getDataMap(a(C).which);
      (ye == null ? void 0 : ye.data) && (ee = {
        data: [],
        blockSize: ye.blockSize,
        width: ye.width,
        height: ye.height
      }, H = Sw(a(C), ye));
    }
    function Ee() {
      if (!a(M) || !a(M).width) return;
      const q = a(M).getContext("2d"), ye = a(M).width, Ne = a(M).height;
      if (q.clearRect(0, 0, ye, Ne), a(C) && H && ee) {
        (!se || se.width !== ye || se.height !== Ne) && (se = new ImageData(ye, Ne));
        const Ke = new Uint32Array(se.data.buffer);
        Ke.fill(0);
        const ct = Qc(a(C).color), mn = Qc(a(C).negative ?? a(C).color), an = ee.blockSize, wn = ee.height, Ze = a(E) / ye, bn = a(R) / Ne;
        for (let en = 0; en < Ne; en++) {
          const fn = Math.floor((en + 0.5) * bn / an), xn = en * ye;
          for (let gn = 0; gn < ye; gn++) {
            const Fn = Math.floor((gn + 0.5) * Ze / an), Tn = H[Fn * wn + fn];
            Tn !== 0 && Ae() < Math.abs(Tn) * kw && (Ke[xn + gn] = Tn > 0 ? ct : mn);
          }
        }
        q.putImageData(se, 0, 0);
      }
      const ze = Y.mapView;
      if (ze.w <= 0) return;
      const tt = ye / a(E), ht = Ne / a(R), lt = window.devicePixelRatio || 1, At = (ze.x - ze.w / 2) * tt, zt = (ze.y - ze.h / 2) * ht;
      q.lineWidth = 2 * lt, q.strokeStyle = "rgba(0, 0, 0, 0.7)", q.strokeRect(At + lt, zt + lt, ze.w * tt, ze.h * ht), q.lineWidth = 1.5 * lt, q.strokeStyle = "#ffffff", q.strokeRect(At, zt, ze.w * tt, ze.h * ht);
    }
    _t(() => {
      Y.mapView, Ee();
    }), _t(() => {
      Y.mapRevision, de(), _e();
    }), _t(() => {
      jn.id, _e(), Ee();
    });
    let xe = j(false);
    _t(() => {
      const q = Y.quake;
      if (!(!q.strength || !a(v))) return gl(a(v), q.strength, q.at);
    }), Mr(() => {
      const q = new ResizeObserver(Te);
      a(v) && q.observe(a(v));
      let ye = 0, Ne = 0;
      return J().then(() => {
        de(), _e(), Te(), ye = window.setInterval(() => {
          de(), _e();
        }, k), Ne = window.setInterval(() => {
          a(C) && Ee();
        }, _);
      }), () => {
        clearInterval(ye), clearInterval(Ne), q.disconnect();
      };
    });
    function Se(q) {
      if (!a(v) || a(x).width <= 0) return null;
      const ye = a(v).getBoundingClientRect(), Ne = (q.clientX - ye.left - a(x).left) / a(x).width * a(E), ze = (q.clientY - ye.top - a(x).top) / a(x).height * a(R);
      return [
        Math.max(0, Math.min(a(E), Ne)),
        Math.max(0, Math.min(a(R), ze))
      ];
    }
    function ne(q) {
      q.preventDefault();
      const ye = Math.exp(-q.deltaY * (q.deltaMode === 1 ? 0.05 : 15e-4)), Ne = Math.max(0.8, Math.min(1.25, ye));
      Dt.dispatch(Ne > 1 ? "view.zoom-in" : "view.zoom-out", {
        source: "panel",
        args: {
          factor: Ne
        }
      });
    }
    let W = false;
    function oe(q) {
      const ye = Se(q);
      ye && Y.panMapTo(ye[0], ye[1]);
    }
    function we(q) {
      var _a2;
      q.button === 0 && (W = true, (_a2 = a(v)) == null ? void 0 : _a2.setPointerCapture(q.pointerId), oe(q));
    }
    function V(q) {
      W && oe(q);
    }
    function be(q) {
      var _a2;
      W = false, (_a2 = a(v)) == null ? void 0 : _a2.releasePointerCapture(q.pointerId);
    }
    var De = Lb(), ve = ft(De), Ye = I(ve), le = L(I(Ye), 2), ke = L(le, 2), Le = I(ke);
    Le.value = Le.__value = "";
    var We = L(Le);
    ut(We, 17, () => Ys, (q) => q.id, (q, ye) => {
      var Ne = Cb(), ze = I(Ne, true);
      P(Ne);
      var tt = {};
      ce(() => {
        ae(ze, a(ye).label), tt !== (tt = a(ye).id) && (Ne.value = (Ne.__value = a(ye).id) ?? "");
      }), z(q, Ne);
    }), P(ke);
    var Xe;
    co(ke);
    var qe = L(ke, 2);
    {
      var It = (q) => {
        var ye = Rb(), Ne = ft(ye);
        let ze;
        var tt = L(Ne, 2);
        {
          var ht = (lt) => {
            var At = Ib();
            let zt;
            ce(() => zt = Ct(At, "", zt, {
              background: a(C).negative
            })), z(lt, At);
          };
          Re(tt, (lt) => {
            a(C).negative && lt(ht);
          });
        }
        ce(() => ze = Ct(Ne, "", ze, {
          background: a(C).color
        })), z(q, ye);
      };
      Re(qe, (q) => {
        a(C) && q(It);
      });
    }
    P(Ye);
    var K = L(Ye, 2);
    let fe;
    var X = I(K);
    let He;
    dn(X, (q) => O(T, q), () => a(T));
    var Ge = L(X, 2);
    let st;
    dn(Ge, (q) => O(M, q), () => a(M)), P(K), dn(K, (q) => O(v, q), () => a(v)), P(ve);
    var at = L(ve, 2);
    {
      var gt = (q) => {
        {
          let ye = ie(() => Sl && a(i));
          bl(q, {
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
              return a(ye);
            },
            onchoose: f,
            oncancel: b,
            onhighlight: (Ne, ze) => c(ze)
          });
        }
      };
      Re(at, (q) => {
        a(r) && q(gt);
      });
    }
    ce(() => {
      Xe !== (Xe = jn.id) && (ke.value = (ke.__value = jn.id) ?? "", is(ke, jn.id)), fe = Ct(K, "", fe, {
        "aspect-ratio": `${a(E) ?? ""} / ${a(R) ?? ""}`
      }), He = pt(X, 1, "city svelte-6tafd5", null, He, {
        shrunk: a(xe)
      }), st = Ct(Ge, "", st, {
        left: `${a(x).left ?? ""}px`,
        top: `${a(x).top ?? ""}px`,
        width: `${a(x).width ?? ""}px`,
        height: `${a(x).height ?? ""}px`
      });
    }), re("pointerdown", le, d), re("contextmenu", le, (q) => q.preventDefault()), re("keydown", le, h), re("change", ke, (q) => Hi(q.currentTarget.value)), re("pointerdown", K, we), re("pointermove", K, V), re("pointerup", K, be), yn("pointercancel", K, be), yn("wheel", K, ne), z(n, De), Et();
  }
  Qt([
    "pointerdown",
    "contextmenu",
    "keydown",
    "change",
    "pointermove",
    "pointerup"
  ]);
  var Fb = te('<div class="sprite-smoke svelte-1mg280h"></div>'), Nb = te('<div class="sprite-sheet svelte-1mg280h"></div>');
  function ef(n, e) {
    Tt(e, true);
    const t = ie(() => rv(e.viewport, e.instance)), r = ie(() => po(e.instance.packId, e.instance.manifestId)), i = ie(() => {
      var _a2, _b2;
      return ((_a2 = a(r)) == null ? void 0 : _a2.frames.find((f) => f.index === e.instance.frame)) ?? ((_b2 = a(r)) == null ? void 0 : _b2.frames[0]);
    }), o = ie(() => e.instance.manifestId === ml);
    var c = On(), d = ft(c);
    {
      var h = (f) => {
        var b = On(), w = ft(b);
        {
          var g = (_) => {
            var v = Fb();
            let T;
            ce(() => T = Ct(v, "", T, {
              left: `${a(t).bounds.x + a(t).bounds.w * 0.25}px`,
              top: `${a(t).bounds.y + a(t).bounds.h * 0.25}px`,
              width: `${a(t).bounds.w * 0.5}px`,
              height: `${a(t).bounds.h * 0.5}px`,
              "background-color": e.instance.tint ?? "#ffffff",
              opacity: e.instance.opacity ?? 0.7,
              "z-index": e.instance.zIndex ?? 50
            })), z(_, v);
          }, k = (_) => {
            var v = Nb();
            let T;
            ce(() => {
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
            }), z(_, v);
          };
          Re(w, (_) => {
            a(o) ? _(g) : _(k, -1);
          });
        }
        z(f, b);
      };
      Re(d, (f) => {
        a(t) && a(r) && f(h);
      });
    }
    z(n, c), Et();
  }
  var Db = te('<div class="head svelte-1qhr7s7"><button type="button" class="step svelte-1qhr7s7" title="Earlier notice">\u2039</button> <span class="count svelte-1qhr7s7"> </span> <button type="button" class="step svelte-1qhr7s7" title="Later notice">\u203A</button> <span class="when svelte-1qhr7s7"> </span></div> <p class="text svelte-1qhr7s7"> </p>', 1), Ub = te('<p class="none">No notices yet. Disasters and other news show here, with a view of the place.</p>'), Bb = te('<div class="sprites svelte-1qhr7s7" aria-hidden="true"></div>'), $b = te('<span class="follow svelte-1qhr7s7"> </span>'), Wb = te('<div data-panel-body="notice" class="notice svelte-1qhr7s7"><!> <div><canvas aria-label="A live view of the place; press to take the map there" class="svelte-1qhr7s7"></canvas> <!> <!></div></div>');
  function zb(n, e) {
    Tt(e, true);
    const t = 16, r = 0, i = {
      23: r,
      42: 9,
      20: 18,
      21: 30,
      22: 30,
      41: 30
    }, o = 24, c = ie(() => Bn.current), d = ie(() => Bn.list.length), h = ie(() => Bn.index), f = ie(() => a(c) !== null && a(c).x >= 0 && a(c).y >= 0), b = ie(() => a(c) ? Yw(a(c)) : null), w = ie(() => a(b) === yi.monster ? "the monster" : a(b) === yi.tornado ? "the tornado" : a(b) === yi.helicopter ? "the helicopter" : null);
    let g = j(null), k = j(null), _ = null, v = o, T = j(false);
    _t(() => {
      const W = a(c) ? i[a(c).index] ?? o : o;
      O(T, W === r), a(T) || (v = W), D(), G();
    });
    let M = {
      x: 0,
      y: 0
    }, E = j(false), R = j(null);
    const x = ie(() => a(R) ? es() : []);
    function C() {
      if (a(b) === null) return null;
      const W = es().find((be) => be.id.startsWith(`engine-${a(b)}-`));
      if (!W) return null;
      const oe = po(W.packId, W.manifestId), we = (oe == null ? void 0 : oe.frameWidth) ?? 0, V = (oe == null ? void 0 : oe.frameHeight) ?? 0;
      return [
        (W.worldX - (W.xHot ?? 0) + we / 2) / t,
        (W.worldY - (W.yHot ?? 0) + V / 2) / t
      ];
    }
    function D() {
      var _a2;
      if (!_ || !a(k)) return;
      const W = a(k).getBoundingClientRect();
      if (W.width <= 0 || W.height <= 0) return;
      const oe = window.devicePixelRatio || 1;
      if (a(T)) {
        const be = (_a2 = Y.simulator) == null ? void 0 : _a2.micropolisengine, De = (be == null ? void 0 : be.WORLD_W) ?? 120, ve = (be == null ? void 0 : be.WORLD_H) ?? 100;
        v = Math.min(W.width / De, W.height / ve);
      }
      const we = Math.round(W.width * oe), V = Math.round(W.height * oe);
      (a(k).width !== we || a(k).height !== V) && (a(k).width = we, a(k).height = V), _.setScreenSize(W.width, W.height, oe, false), _.zoomTo(v * oe / (_.atlasTileWidth * 4)), yr(_, false);
    }
    function G() {
      const W = Y.simulator;
      if (!_ || !W || !a(f) || !a(c) || !W.syncMapViews()) return;
      _.mapData = W.mapData, _.mopData = W.mopData;
      const oe = C();
      O(E, oe !== null);
      const we = W.micropolisengine;
      M = oe ? {
        x: oe[0],
        y: oe[1]
      } : a(T) && we ? {
        x: we.WORLD_W / 2,
        y: we.WORLD_H / 2
      } : {
        x: a(c).x + 0.5,
        y: a(c).y + 0.5
      }, _.panTo(M.x, M.y), _.render();
      const V = a(k).getBoundingClientRect(), be = v / t, De = M.x * t, ve = M.y * t;
      O(R, {
        zoom: be,
        tileWidth: 1,
        tileHeight: 1,
        worldPixelToScreen: ([Ye, le]) => [
          (Ye - De) * be + V.width / 2,
          (le - ve) * be + V.height / 2
        ]
      }, true);
    }
    let $ = Bn.list.length;
    _t(() => {
      const W = Bn.list;
      W.length > $ && W.slice($).some(qw) ? Bn.newest() : W.length > $ && Bn.following && Bn.hold($ - 1), $ = W.length;
    }), _t(() => {
      const W = Y.quake;
      if (!(!W.strength || !a(g))) return gl(a(g), W.strength, W.at);
    }), Mr(() => {
      let W = 0, oe = 0, we = false;
      const V = new ResizeObserver(() => {
        D(), G();
      });
      a(g) && V.observe(a(g));
      let be = false;
      async function De() {
        const Ye = Y.simulator, le = Ye == null ? void 0 : Ye.micropolisengine;
        if (!a(k) || !Ye || !le || !Ye.syncMapViews()) return;
        be = true;
        const ke = Tu(a(k), {
          prefer: [
            "canvas"
          ]
        });
        ke && (await ke.renderer.initialize(a(k), ke.context, Ye.mapData, Ye.mopData, le.WORLD_W, le.WORLD_H, t, t, [
          Hu
        ]), !we && (_ = ke.renderer, D()));
      }
      const ve = (Ye) => {
        !_ && !be && De(), _ && Ye - oe > 50 && (oe = Ye, G()), W = requestAnimationFrame(ve);
      };
      return W = requestAnimationFrame(ve), () => {
        we = true, cancelAnimationFrame(W), V.disconnect();
      };
    });
    function J() {
      Y.panMapTo(M.x, M.y, true);
    }
    function de(W) {
      W.preventDefault(), O(T, false), v = Math.max(2, Math.min(64, v * (W.deltaY > 0 ? 0.9 : 1.1))), D(), G();
    }
    var Te = Wb(), H = I(Te);
    {
      var ee = (W) => {
        var oe = Db(), we = ft(oe), V = I(we), be = L(V, 2), De = I(be);
        P(be);
        var ve = L(be, 2), Ye = L(ve, 2), le = I(Ye, true);
        P(Ye), P(we);
        var ke = L(we, 2), Le = I(ke, true);
        P(ke), ce((We, Xe) => {
          V.disabled = a(h) <= 0, ae(De, `${a(h) + 1} of ${a(d) ?? ""}`), ve.disabled = a(h) >= a(d) - 1, ae(le, We), ae(Le, Xe);
        }, [
          () => kl(a(c).month, a(c).year),
          () => Qi(a(c).index)
        ]), re("click", V, () => Bn.previous()), re("click", ve, () => Bn.next()), z(W, oe);
      }, se = (W) => {
        var oe = Ub();
        z(W, oe);
      };
      Re(H, (W) => {
        a(c) ? W(ee) : W(se, -1);
      });
    }
    var ge = L(H, 2);
    let Ae;
    var _e = I(ge);
    dn(_e, (W) => O(k, W), () => a(k));
    var Ee = L(_e, 2);
    {
      var xe = (W) => {
        var oe = Bb();
        ut(oe, 21, () => a(x), (we) => we.id, (we, V) => {
          ef(we, {
            get instance() {
              return a(V);
            },
            get viewport() {
              return a(R);
            }
          });
        }), P(oe), z(W, oe);
      };
      Re(Ee, (W) => {
        a(R) && W(xe);
      });
    }
    var Se = L(Ee, 2);
    {
      var ne = (W) => {
        var oe = $b(), we = I(oe, true);
        P(oe), ce((V) => ae(we, V), [
          () => a(E) ? `Following ${a(w)}` : `${a(w)[0].toUpperCase()}${a(w).slice(1)} is gone`
        ]), z(W, oe);
      };
      Re(Se, (W) => {
        a(w) && W(ne);
      });
    }
    P(ge), dn(ge, (W) => O(g, W), () => a(g)), P(Te), ce(() => Ae = pt(ge, 1, "view svelte-1qhr7s7", null, Ae, {
      hidden: !a(f)
    })), re("pointerdown", _e, J), yn("wheel", _e, de), z(n, Te), Et();
  }
  Qt([
    "click",
    "pointerdown"
  ]);
  var Hb = te("<option> </option>"), Vb = te('<select class="voice svelte-gb7ov"><option> </option><!></select>');
  function Yb(n, e) {
    Tt(e, true);
    let t = kt(e, "sample", 3, ""), r = kt(e, "yours", 3, false);
    Mr(Yr);
    function i(h) {
      r() ? lm(h) : sm(h), speechSynthesis.cancel();
      const f = t() || (r() ? "This is how you will sound." : "This is how the Machine Room will sound.");
      speechSynthesis.speak(r() ? um(f) : ho(f));
    }
    var o = On(), c = ft(o);
    {
      var d = (h) => {
        var f = Vb(), b = I(f), w = I(b);
        P(b), b.value = b.__value = "";
        var g = L(b);
        ut(g, 17, () => xt.voices, (_) => _.voiceURI, (_, v) => {
          var T = Hb(), M = I(T);
          P(T);
          var E = {};
          ce(() => {
            ae(M, `${a(v).name ?? ""}${a(v).localService ? "" : " (online)"}`), E !== (E = a(v).name) && (T.value = (T.__value = a(v).name) ?? "");
          }), z(_, T);
        }), P(f);
        var k;
        co(f), ce((_) => {
          he(f, "aria-label", r() ? "Your voice" : "Voice"), he(f, "title", r() ? "The voice that says what you type, when the machine reads aloud" : "The voice the Machine Room speaks with, on every page"), ae(w, `Default (${_ ?? ""})`), k !== (k = r() ? xt.you : xt.name) && (f.value = (f.__value = r() ? xt.you : xt.name) ?? "", is(f, r() ? xt.you : xt.name));
        }, [
          () => r() ? am() : om()
        ]), re("change", f, (_) => i(_.currentTarget.value)), z(h, f);
      };
      Re(c, (h) => {
        xt.voices.length && h(d);
      });
    }
    z(n, o), Et();
  }
  Qt([
    "change"
  ]);
  var qb = te('<label class="svelte-1vahjyp"> <input type="range" class="svelte-1vahjyp"/> <output class="svelte-1vahjyp"> </output></label>'), jb = te('<span class="tone svelte-1vahjyp" role="group" aria-label="Volume, speed and pitch"></span>');
  function Xb(n, e) {
    Tt(e, false), Mr(Yr);
    const t = Object.keys(zr);
    function r() {
      const o = speechSynthesis.speaking || speechSynthesis.pending;
      o && speechSynthesis.cancel();
      const c = () => speechSynthesis.speak(ho("This is how the Machine Room will sound."));
      o ? setTimeout(c, 30) : c();
    }
    hu();
    var i = jb();
    ut(i, 5, () => t, (o) => o, (o, c) => {
      const d = Vh(() => zr[a(c)]);
      var h = qb(), f = I(h), b = L(f);
      Gt(b);
      var w = L(b, 2), g = I(w, true);
      P(w), P(h), ce((k) => {
        he(h, "title", `${a(d).label ?? ""} of every voice, ${a(d).min ?? ""} to ${a(d).max ?? ""}; ${a(d).normal ?? ""} is normal. Double-click to set it back.`), ae(f, `${a(d).label ?? ""} `), he(b, "min", a(d).min), he(b, "max", a(d).max), he(b, "step", a(d).step), Pr(b, xt[a(c)]), ae(g, k);
      }, [
        () => xt[a(c)].toFixed(2)
      ]), re("input", b, (k) => wc(a(c), Number(k.currentTarget.value))), re("change", b, r), re("dblclick", b, () => {
        wc(a(c), a(d).normal), r();
      }), z(o, h);
    }), P(i), z(n, i), Et();
  }
  Qt([
    "input",
    "change",
    "dblclick"
  ]);
  var Gb = te('<span class="status svelte-2nsgm5"> </span>'), Kb = te(`<div class="sound-settings" data-part="sound-settings" data-panel-body="sound" role="group" aria-label="Sound and speech"><section class="group"><h3 class="group-title">Effects</h3> <div class="indent stack svelte-2nsgm5"><label class="check svelte-2nsgm5"><input type="checkbox"/> Play sound effects</label> <label title="Polite Canadian sorrow: off, a refusal is a quiet boop instead"><input type="checkbox"/> Say "Sorry" when a tool can't</label> <label><span>Volume:</span> <input type="range" min="0" max="1" step="0.05" class="svelte-2nsgm5"/></label></div></section> <section class="group"><h3 class="group-title">Speech</h3> <div class="indent stack svelte-2nsgm5"><label class="check svelte-2nsgm5"><input type="checkbox"/> Speak names of tools and pie items</label> <label><span>Disabled items:</span> <input type="range" min="0" max="1" step="0.05" title="How loud the names of items you cannot choose are" class="svelte-2nsgm5"/></label> <fieldset class="source svelte-2nsgm5"><legend class="svelte-2nsgm5">Spoken with:</legend> <label class="check indent svelte-2nsgm5"><input type="radio" name="speech-source" value="custom"/> Recordings, else the synthesizer</label> <label class="check indent svelte-2nsgm5"><input type="radio" name="speech-source" value="synth"/> The synthesizer only</label></fieldset> <div class="try indent svelte-2nsgm5"><button type="button">Try it</button> <!></div></div></section> <section class="group"><h3 class="group-title">Voice</h3> <div class="indent stack voice svelte-2nsgm5"><!> <!></div></section></div>`);
  function Jb(n, e) {
    Tt(e, false), hu();
    var t = Kb(), r = I(t), i = L(I(r), 2), o = I(i), c = I(o);
    Gt(c), Cn(), P(o);
    var d = L(o, 2);
    let h;
    var f = I(d);
    Gt(f), Cn(), P(d);
    var b = L(d, 2);
    let w;
    var g = L(I(b), 2);
    Gt(g), P(b), P(i), P(r);
    var k = L(r, 2), _ = L(I(k), 2), v = I(_), T = I(v);
    Gt(T), Cn(), P(v);
    var M = L(v, 2);
    let E;
    var R = L(I(M), 2);
    Gt(R), P(M);
    var x = L(M, 2), C = L(I(x), 2), D = I(C);
    Gt(D), Cn(), P(C);
    var G = L(C, 2), $ = I(G);
    Gt($), Cn(), P(G), P(x);
    var J = L(x, 2), de = I(J), Te = L(de, 2);
    {
      var H = (_e) => {
        var Ee = Gb(), xe = I(Ee, true);
        P(Ee), ce(() => ae(xe, er.last)), z(_e, Ee);
      };
      Re(Te, (_e) => {
        er.last && _e(H);
      });
    }
    P(J), P(_), P(k);
    var ee = L(k, 2), se = L(I(ee), 2), ge = I(se);
    Yb(ge, {
      sample: "Residential"
    });
    var Ae = L(ge, 2);
    Xb(Ae, {}), P(se), P(ee), P(t), ce(() => {
      Ln(c, Lt.effects), h = pt(d, 1, "check svelte-2nsgm5", null, h, {
        off: !Lt.effects
      }), Ln(f, Lt.sorry), f.disabled = !Lt.effects, w = pt(b, 1, "slider svelte-2nsgm5", null, w, {
        off: !Lt.effects
      }), Pr(g, Lt.volume), g.disabled = !Lt.effects, Ln(T, Lt.speech), E = pt(M, 1, "slider svelte-2nsgm5", null, E, {
        off: !Lt.speech
      }), Pr(R, Lt.disabledVolume), R.disabled = !Lt.speech, x.disabled = !Lt.speech, Ln(D, Lt.speechSource === "custom"), Ln($, Lt.speechSource === "synth"), de.disabled = !Lt.speech;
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
    })), re("change", $, () => Or({
      speechSource: "synth"
    })), re("click", de, function(..._e) {
      km == null ? void 0 : km.apply(this, _e);
    }), z(n, t), Et();
  }
  Qt([
    "change",
    "input",
    "click"
  ]);
  const ya = {
    map: {
      id: "map",
      title: "Map",
      body: Ob
    },
    city: {
      id: "city",
      title: "City",
      body: Hw
    },
    speed: {
      id: "speed",
      title: "Speed",
      body: rb
    },
    demand: {
      id: "demand",
      title: "Demand",
      body: Xu
    },
    budget: {
      id: "budget",
      title: "Budget",
      body: Jy
    },
    evaluation: {
      id: "evaluation",
      title: "Evaluation",
      body: fb
    },
    graph: {
      id: "graph",
      title: "Graphs",
      body: _b
    },
    notice: {
      id: "notice",
      title: "Notice",
      body: zb
    },
    messages: {
      id: "messages",
      title: "Messages",
      body: Pb
    },
    options: {
      id: "options",
      title: "Options",
      body: eb
    },
    disasters: {
      id: "disasters",
      title: "Disasters",
      body: Gw
    },
    sound: {
      id: "sound",
      title: "Sound",
      body: Jb
    }
  };
  var Zb = te('<div class="release svelte-f6d2vr" role="status">Release<br/>to<br/> </div>'), Qb = te('<button type="button" class="chip svelte-f6d2vr"> </button>'), e1 = te(`<section data-shake=""><header role="button" tabindex="0" aria-haspopup="menu" title="Press for the panel's pie: up, down, top, bottom, fit, close" class="svelte-f6d2vr"><h2 class="svelte-f6d2vr"> </h2> <button type="button" class="close svelte-f6d2vr" title="Close">\xD7</button></header> <div><!></div> <div class="edge svelte-f6d2vr" role="separator" aria-orientation="horizontal" title="Drag to resize; double-click for its own height"></div></section>`), t1 = te('<aside><!> <div role="separator" aria-orientation="vertical" aria-label="Resize panels"></div> <nav class="strip svelte-f6d2vr" aria-label="Panels" data-shake=""></nav> <div class="panels svelte-f6d2vr"></div></aside>'), n1 = te('<div role="separator" aria-orientation="vertical" aria-label="Pull out the panels" title="Pull out the panels"></div> <!> <button type="button" class="toggle svelte-f6d2vr" data-shake=""> </button> <!>', 1);
  function r1(n, e) {
    Tt(e, true);
    let t = j(null);
    _t(() => {
      ay() && cr(() => bi("budget"));
    });
    let r = j(null);
    _t(() => {
      const H = so.panel;
      so.at, H && fu().then(() => {
        var _a2;
        const ee = (_a2 = a(t)) == null ? void 0 : _a2.querySelector(`[data-stack-panel="${H}"]`);
        ee == null ? void 0 : ee.scrollIntoView({
          block: "nearest",
          behavior: "smooth"
        }), ee == null ? void 0 : ee.animate([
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
    let i = j(null);
    _t(() => (Oc({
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
    }), () => Oc(null)));
    let o = j(null);
    function c(H) {
      var _a2;
      const ee = za(H, -1) < 0, se = za(H, 1) < 0, ge = ot.entries.findIndex((_e) => _e.panel === H), Ae = (_e, Ee, xe = false, Se) => ({
        label: _e,
        action: Ee,
        ...Se ? {
          about: Se
        } : {},
        ...xe ? {
          disabled: true
        } : {}
      });
      return ji({
        count: 6,
        first: 0,
        clockwise: true,
        label: ya[H].title
      }, [
        Ae("Up", "up", ee, "Up past the panel above"),
        Ae("Close", "close", false, "Close this panel"),
        Ae("Fit", "fit", ((_a2 = ot.entries[ge]) == null ? void 0 : _a2.height) === void 0, "Back to its own height"),
        Ae("Down", "down", se, "Down past the panel below"),
        Ae("Bottom", "bottom", se, "To the bottom of the stack"),
        Ae("Top", "top", ee, "To the top of the stack")
      ]);
    }
    _t(() => {
      if (a(o)) return _l();
    });
    function d(H, ee) {
      H.button !== 0 && H.button !== 2 || H.target.closest("button") || (H.preventDefault(), H.currentTarget.setPointerCapture(H.pointerId), O(o, {
        id: ee,
        pie: c(ee),
        at: {
          x: H.clientX,
          y: H.clientY
        },
        pressed: true
      }, true));
    }
    function h(H, ee) {
      if (H.key !== "Enter" && H.key !== " " || H.target !== H.currentTarget) return;
      H.preventDefault();
      const se = H.currentTarget.getBoundingClientRect();
      O(o, {
        id: ee,
        pie: c(ee),
        at: {
          x: se.left + se.width / 2,
          y: se.top + se.height / 2
        },
        pressed: false
      }, true);
    }
    function f(H, ee) {
      var _a2;
      const se = (_a2 = a(o)) == null ? void 0 : _a2.id;
      if (O(o, null), !(!se || typeof (ee == null ? void 0 : ee.action) != "string")) switch (hl(), ee.action) {
        case "up":
          Rc(se, -1);
          break;
        case "down":
          Rc(se, 1);
          break;
        case "top":
          Lc(se, "top");
          break;
        case "bottom":
          Lc(se, "bottom");
          break;
        case "fit":
          qi(se, null);
          break;
        case "close":
          ts(se, false);
          break;
      }
    }
    function b() {
      O(o, null), pl();
    }
    function w(H, ee) {
      var _a2;
      const se = H.currentTarget, ge = (_a2 = se.parentElement) == null ? void 0 : _a2.querySelector(".body");
      if (!ge) return;
      H.preventDefault(), se.setPointerCapture(H.pointerId);
      const Ae = H.clientY, _e = ge.getBoundingClientRect().height, Ee = (Se) => qi(ee, _e + (Se.clientY - Ae)), xe = () => {
        se.removeEventListener("pointermove", Ee), se.removeEventListener("pointerup", xe);
      };
      se.addEventListener("pointermove", Ee), se.addEventListener("pointerup", xe);
    }
    const g = 60, k = 6;
    let _ = j(null), v = j(false);
    function T(H) {
      O(v, true);
      const ee = H.currentTarget;
      ee.setPointerCapture(H.pointerId);
      const se = H.clientX, ge = ot.width, Ae = ge <= ai;
      O(_, Ae ? "close" : null, true);
      const _e = (xe) => {
        const Se = ge + (se - xe.clientX);
        O(_, Ae ? Se > ai + k ? null : "close" : Se < ai - g ? "close" : null, true), Ps(Se);
      }, Ee = () => {
        ee.removeEventListener("pointermove", _e), ee.removeEventListener("pointerup", Ee), ee.removeEventListener("pointercancel", Ee), a(_) === "close" && (Ps(ge), $s(false)), O(_, null), O(v, false);
      };
      ee.addEventListener("pointermove", _e), ee.addEventListener("pointerup", Ee), ee.addEventListener("pointercancel", Ee);
    }
    function M(H) {
      const ee = H.target;
      H.button !== 0 || ee !== H.currentTarget && !ee.classList.contains("panels") || (H.preventDefault(), T(H));
    }
    function E(H) {
      if (ot.shown) return;
      O(v, true);
      const ee = H.currentTarget;
      ee.setPointerCapture(H.pointerId);
      const se = H.clientX;
      Ps(ai), $s(true), O(_, "open");
      const ge = (_e) => {
        Ps(Math.max(ai, se - _e.clientX));
      }, Ae = () => {
        ee.removeEventListener("pointermove", ge), ee.removeEventListener("pointerup", Ae), ee.removeEventListener("pointercancel", Ae), O(_, null), O(v, false);
      };
      ee.addEventListener("pointermove", ge), ee.addEventListener("pointerup", Ae), ee.addEventListener("pointercancel", Ae);
    }
    var R = n1(), x = ft(R);
    let C;
    var D = L(x, 2);
    {
      var G = (H) => {
        var ee = t1();
        let se, ge;
        var Ae = I(ee);
        {
          var _e = (W) => {
            var oe = Zb(), we = L(I(oe), 4, true);
            P(oe), ce(() => ae(we, a(_) === "open" ? "Open" : "Close")), z(W, oe);
          };
          Re(Ae, (W) => {
            a(_) && W(_e);
          });
        }
        var Ee = L(Ae, 2);
        let xe;
        var Se = L(Ee, 2);
        ut(Se, 21, () => ot.entries, (W) => W.panel, (W, oe) => {
          var we = Qb(), V = I(we, true);
          P(we), ce(() => {
            he(we, "aria-pressed", a(oe).open), ae(V, ya[a(oe).panel].title);
          }), re("click", we, () => Xv(a(oe).panel)), z(W, we);
        }), P(Se);
        var ne = L(Se, 2);
        ut(ne, 23, () => ot.entries, (W) => W.panel, (W, oe) => {
          var we = On(), V = ft(we);
          {
            var be = (De) => {
              const ve = ie(() => ya[a(oe).panel]);
              var Ye = e1();
              let le;
              var ke = I(Ye), Le = I(ke), We = I(Le, true);
              P(Le);
              var Xe = L(Le, 2);
              P(ke);
              var qe = L(ke, 2);
              let It, K;
              var fe = I(qe);
              qh(fe, () => a(ve).body, (He, Ge) => {
                Ge(He, {});
              }), P(qe);
              var X = L(qe, 2);
              P(Ye), ce(() => {
                le = pt(Ye, 1, "panel svelte-f6d2vr", null, le, {
                  flash: a(r) === a(oe).panel
                }), he(Ye, "data-stack-panel", a(oe).panel), he(Ye, "aria-label", a(ve).title), he(ke, "aria-label", `${a(ve).title ?? ""}: panel menu`), ae(We, a(ve).title), he(Xe, "aria-label", `Close ${a(ve).title ?? ""}`), It = pt(qe, 1, "body svelte-f6d2vr", null, It, {
                  sized: a(oe).height !== void 0
                }), K = Ct(qe, "", K, {
                  height: a(oe).height !== void 0 ? `${a(oe).height}px` : null
                }), he(X, "aria-label", `Resize ${a(ve).title ?? ""}`);
              }), re("pointerdown", ke, (He) => d(He, a(oe).panel)), re("keydown", ke, (He) => h(He, a(oe).panel)), re("contextmenu", ke, (He) => He.preventDefault()), re("click", Xe, () => ts(a(oe).panel, false)), re("pointerdown", X, (He) => w(He, a(oe).panel)), re("dblclick", X, () => qi(a(oe).panel, null)), z(De, Ye);
            };
            Re(V, (De) => {
              a(oe).open && De(be);
            });
          }
          z(W, we);
        }), P(ne), dn(ne, (W) => O(i, W), () => a(i)), P(ee), dn(ee, (W) => O(t, W), () => a(t)), ce(() => {
          se = pt(ee, 1, "stack svelte-f6d2vr", null, se, {
            closing: a(_) === "close",
            opening: a(_) === "open"
          }), he(ee, "aria-label", `${ot.name ?? ""} panels`), ge = Ct(ee, "", ge, {
            width: `${ot.width ?? ""}px`
          }), xe = pt(Ee, 1, "resize svelte-f6d2vr", null, xe, {
            active: a(v)
          });
        }), re("pointerdown", ee, M), re("pointerdown", Ee, T), yn("wheel", ne, function(...W) {
          Kv == null ? void 0 : Kv.apply(this, W);
        }), z(H, ee);
      };
      Re(D, (H) => {
        ot.shown && H(G);
      });
    }
    var $ = L(D, 2), J = I($, true);
    P($);
    var de = L($, 2);
    {
      var Te = (H) => {
        {
          let ee = ie(() => Sl && a(o).pressed);
          bl(H, {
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
              return a(ee);
            },
            onchoose: f,
            oncancel: b,
            onhighlight: (se, ge) => fl(ge)
          });
        }
      };
      Re(de, (H) => {
        a(o) && H(Te);
      });
    }
    ce(() => {
      C = pt(x, 1, "grip svelte-f6d2vr", null, C, {
        active: a(v),
        open: ot.shown
      }), he($, "aria-expanded", ot.shown), he($, "title", ot.shown ? "Hide the panels" : "Show the panels"), he($, "aria-label", ot.shown ? "Hide the panels" : "Show the panels"), ae(J, ot.shown ? "\xBB" : "\xAB");
    }), re("pointerdown", x, E), re("click", $, () => $s(!ot.shown)), z(n, R), Et();
  }
  Qt([
    "pointerdown",
    "click",
    "keydown",
    "contextmenu",
    "dblclick"
  ]);
  var i1 = te('<div class="release svelte-1dqac8y" role="status">Release<br/>to<br/> </div>'), s1 = te('<div class="tool-group-label svelte-1dqac8y"> </div>'), o1 = te('<button type="button"><span class="tool-key svelte-1dqac8y"> </span> <span class="tool-name svelte-1dqac8y"> </span> <span class="tool-price svelte-1dqac8y"> </span></button>'), a1 = te("<!> <!>", 1), l1 = te('<nav aria-label="City tools" data-shake=""><!> <div role="separator" aria-orientation="vertical" aria-label="Resize the tools" title="Drag to resize; double-click for its own width"></div> <h2 class="title svelte-1dqac8y"><button type="button" class="pie-button svelte-1dqac8y" title="The tool pie: every tool, round the pointer. Hold the right button anywhere on the map to pop it up there." aria-label="Open the tool pie">\u{1F967}</button> Tools</h2> <div class="tools svelte-1dqac8y"></div> <a class="support svelte-1dqac8y" href="https://www.patreon.com/DonHopkins" target="_blank" rel="noopener noreferrer" title="Don Hopkins on Patreon: Micropolis is free software"><span aria-hidden="true">\u{1F64F}</span> Please Support<br/>Free Software <span class="heart svelte-1dqac8y" aria-hidden="true">\u2665</span></a> <div class="info svelte-1dqac8y"><a href="/about.html" target="_blank" rel="noopener" class="svelte-1dqac8y">About</a> <a href="/license.html" target="_blank" rel="noopener" class="svelte-1dqac8y">License</a></div></nav>'), c1 = te('<div role="separator" aria-orientation="vertical" aria-label="Pull out the tools" title="Pull out the tools"></div> <button type="button" class="toggle svelte-1dqac8y" data-shake=""> </button> <!>', 1);
  function u1(n, e) {
    Tt(e, true);
    function t(E) {
      Mt.setActiveTool(E);
    }
    const r = 4, i = 6;
    let o = j(null), c = j(false), d = j(null);
    function h(E) {
      var _a2;
      O(c, true);
      const R = E.currentTarget;
      R.setPointerCapture(E.pointerId);
      const x = E.clientX, C = Xt.width, D = ((_a2 = a(d)) == null ? void 0 : _a2.getBoundingClientRect().width) ?? wr, G = D <= wr + 1;
      O(o, G ? "close" : null, true);
      const $ = (de) => {
        const Te = D + (de.clientX - x);
        O(o, G ? Te > wr + i ? null : "close" : Te < wr - r ? "close" : null, true), oi(Te);
      }, J = () => {
        R.removeEventListener("pointermove", $), R.removeEventListener("pointerup", J), R.removeEventListener("pointercancel", J), a(o) === "close" && (oi(C), Bs()), O(o, null), O(c, false);
      };
      R.addEventListener("pointermove", $), R.addEventListener("pointerup", J), R.addEventListener("pointercancel", J);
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
      oi(wr), Bs(), O(o, "open");
      const C = (G) => {
        oi(Math.max(wr, G.clientX - x));
      }, D = () => {
        R.removeEventListener("pointermove", C), R.removeEventListener("pointerup", D), R.removeEventListener("pointercancel", D), O(o, null), O(c, false);
      };
      R.addEventListener("pointermove", C), R.addEventListener("pointerup", D), R.addEventListener("pointercancel", D);
    }
    var w = c1(), g = ft(w);
    let k;
    var _ = L(g, 2), v = I(_, true);
    P(_);
    var T = L(_, 2);
    {
      var M = (E) => {
        var R = l1();
        let x, C;
        var D = I(R);
        {
          var G = (se) => {
            var ge = i1(), Ae = L(I(ge), 4, true);
            P(ge), ce(() => ae(Ae, a(o) === "open" ? "Open" : "Close")), z(se, ge);
          };
          Re(D, (se) => {
            a(o) && se(G);
          });
        }
        var $ = L(D, 2);
        let J;
        var de = L($, 2), Te = I(de);
        Cn(), P(de);
        var H = L(de, 2);
        ut(H, 21, () => al, (se) => se.id, (se, ge) => {
          var Ae = a1(), _e = ft(Ae);
          {
            var Ee = (Se) => {
              var ne = s1(), W = I(ne, true);
              P(ne), ce(() => ae(W, a(ge).label)), z(Se, ne);
            };
            Re(_e, (Se) => {
              a(ge).label && Se(Ee);
            });
          }
          var xe = L(_e, 2);
          ut(xe, 17, () => a(ge).tools, (Se) => Se.id, (Se, ne) => {
            var W = o1();
            let oe;
            var we = I(W), V = I(we, true);
            P(we);
            var be = L(we, 2), De = I(be, true);
            P(be);
            var ve = L(be, 2), Ye = I(ve, true);
            P(ve), P(W), ce((le, ke) => {
              oe = pt(W, 1, "tool-item svelte-1dqac8y", null, oe, {
                active: Mt.activeToolId === a(ne).id
              }), W.disabled = a(ne).disabled, he(W, "title", le), ae(V, a(ne).shortcut ? `${a(ne).shortcut}:` : ""), ae(De, a(ne).label), ae(Ye, ke);
            }, [
              () => a(ne).disabled ? `${a(ne).label}: not yet` : `${a(ne).shortcut}: ${Cu(a(ne))}`,
              () => cl(a(ne))
            ]), re("click", W, () => t(a(ne).id)), z(Se, W);
          }), z(se, Ae);
        }), P(H);
        var ee = L(H, 2);
        Cn(2), P(R), dn(R, (se) => O(d, se), () => a(d)), ce(() => {
          x = pt(R, 1, "toolbar svelte-1dqac8y", null, x, {
            closing: a(o) === "close",
            opening: a(o) === "open",
            sized: Xt.width !== null
          }), C = Ct(R, "", C, {
            width: Xt.width !== null ? `${Xt.width}px` : null
          }), J = pt($, 1, "resize svelte-1dqac8y", null, J, {
            active: a(c)
          });
        }), re("pointerdown", R, f), re("pointerdown", $, h), re("dblclick", $, () => oi(null)), re("pointerdown", Te, (se) => {
          se.preventDefault(), se.currentTarget.setPointerCapture(se.pointerId), Ic(se.clientX, se.clientY);
        }), re("contextmenu", Te, (se) => se.preventDefault()), re("keydown", Te, (se) => {
          if (se.key !== "Enter" && se.key !== " ") return;
          se.preventDefault();
          const ge = se.currentTarget.getBoundingClientRect();
          Ic(ge.left + ge.width / 2, ge.top + ge.height / 2);
        }), re("click", ee, function(...se) {
          Mm == null ? void 0 : Mm.apply(this, se);
        }), z(E, R);
      };
      Re(T, (E) => {
        Xt.shown && E(M);
      });
    }
    ce(() => {
      k = pt(g, 1, "grip svelte-1dqac8y", null, k, {
        active: a(c),
        open: Xt.shown
      }), he(_, "aria-expanded", Xt.shown), he(_, "title", Xt.shown ? "Hide the tools (the tool pie has them all)" : "Show the tools"), he(_, "aria-label", Xt.shown ? "Hide the tools" : "Show the tools"), ae(v, Xt.shown ? "\xAB" : "\xBB");
    }), re("pointerdown", g, b), re("click", _, function(...E) {
      Bs == null ? void 0 : Bs.apply(this, E);
    }), z(n, w), Et();
  }
  Qt([
    "pointerdown",
    "click",
    "dblclick",
    "contextmenu",
    "keydown"
  ]);
  var d1 = te('<span class="coords svelte-zc36ri"> </span>'), f1 = te('<div data-shake="" aria-live="polite" role="status"><button type="button" class="open svelte-zc36ri" title="Show in the side panel"><span class="message-text svelte-zc36ri"> </span> <!></button></div>');
  function h1(n, e) {
    Tt(e, true);
    function t() {
      const k = Y.messageIndex;
      k < 0 || (Qd({
        index: k,
        important: Y.messageImportant
      }) && Bn.show(k) ? bi("notice") : bi("messages"));
    }
    const r = "Welcome to Micropolis.", i = ie(() => Y.messageIndex >= 0 ? Qi(Y.messageIndex) : r), o = ie(() => Y.messageIndex >= 0 && Y.messageX >= 0);
    var c = f1();
    let d;
    var h = I(c), f = I(h), b = I(f, true);
    P(f);
    var w = L(f, 2);
    {
      var g = (k) => {
        var _ = d1(), v = I(_);
        P(_), ce(() => ae(v, `(${Y.messageX ?? ""}, ${Y.messageY ?? ""})`)), z(k, _);
      };
      Re(w, (k) => {
        a(o) && k(g);
      });
    }
    P(h), P(c), ce(() => {
      d = pt(c, 1, "message-bar svelte-zc36ri", null, d, {
        important: Y.messageImportant
      }), h.disabled = Y.messageIndex < 0, ae(b, a(i));
    }), re("click", h, t), z(n, c), Et();
  }
  Qt([
    "click"
  ]);
  const ru = [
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
  ], p1 = [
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
  ], iu = (n) => ru[n - 1] ?? ru[0], Bi = (n) => p1[n - 1] ?? String(n);
  var m1 = te('<div class="zone-panel svelte-149p5rt" data-shake="" role="dialog"><div class="zone-header svelte-149p5rt"><span class="zone-title svelte-149p5rt"> </span> <span class="zone-tile svelte-149p5rt"> </span> <button type="button" class="zone-close svelte-149p5rt">Close</button></div> <dl class="zone-stats svelte-149p5rt"><div class="stat svelte-149p5rt"><dt class="svelte-149p5rt">Density</dt> <dd class="svelte-149p5rt"> </dd></div> <div class="stat svelte-149p5rt"><dt class="svelte-149p5rt">Land value</dt> <dd class="svelte-149p5rt"> </dd></div> <div class="stat svelte-149p5rt"><dt class="svelte-149p5rt">Crime</dt> <dd class="svelte-149p5rt"> </dd></div> <div class="stat svelte-149p5rt"><dt class="svelte-149p5rt">Pollution</dt> <dd class="svelte-149p5rt"> </dd></div> <div class="stat svelte-149p5rt"><dt class="svelte-149p5rt">Growth</dt> <dd class="svelte-149p5rt"> </dd></div></dl></div>');
  function g1(n, e) {
    Tt(e, true);
    const t = ie(() => Y.zoneStatus);
    function r() {
      Y.clearZoneStatus();
    }
    var i = On(), o = ft(i);
    {
      var c = (d) => {
        var h = m1(), f = I(h), b = I(f), w = I(b, true);
        P(b);
        var g = L(b, 2), k = I(g);
        P(g);
        var _ = L(g, 2);
        P(f);
        var v = L(f, 2), T = I(v), M = L(I(T), 2), E = I(M, true);
        P(M), P(T);
        var R = L(T, 2), x = L(I(R), 2), C = I(x, true);
        P(x), P(R);
        var D = L(R, 2), G = L(I(D), 2), $ = I(G, true);
        P(G), P(D);
        var J = L(D, 2), de = L(I(J), 2), Te = I(de, true);
        P(de), P(J);
        var H = L(J, 2), ee = L(I(H), 2), se = I(ee, true);
        P(ee), P(H), P(v), P(h), ce((ge, Ae, _e, Ee, xe, Se, ne) => {
          he(h, "aria-label", `Zone query: ${ge ?? ""}`), ae(w, Ae), ae(k, `Tile ${a(t).x ?? ""}, ${a(t).y ?? ""}`), ae(E, _e), ae(C, Ee), ae($, xe), ae(Te, Se), ae(se, ne);
        }, [
          () => iu(a(t).tileCategory),
          () => iu(a(t).tileCategory),
          () => Bi(a(t).populationDensity),
          () => Bi(a(t).landValue),
          () => Bi(a(t).crimeRate),
          () => Bi(a(t).pollution),
          () => Bi(a(t).growthRate)
        ]), re("click", _, r), z(d, h);
      };
      Re(o, (d) => {
        a(t).visible && Mt.activeToolId === "query" && d(c);
      });
    }
    z(n, i), Et();
  }
  Qt([
    "click"
  ]);
  class v1 {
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
      const [h, f] = this.worldToLayer(e, t), b = Math.max(1, d / this.scale), w = b * b, g = Math.max(0, Math.floor(h - b)), k = Math.min(this.width - 1, Math.ceil(h + b)), _ = Math.max(0, Math.floor(f - b)), v = Math.min(this.height - 1, Math.ceil(f + b));
      for (let T = _; T <= v; T++) for (let M = g; M <= k; M++) {
        const E = M - h, R = T - f;
        if (E * E + R * R > w) continue;
        const x = 1 - Math.sqrt(E * E + R * R) / b, C = (T * this.width + M) * 4, D = c * x;
        this.data[C] = Math.min(255, this.data[C] + r * D), this.data[C + 1] = Math.min(255, this.data[C + 1] + i * D), this.data[C + 2] = Math.min(255, this.data[C + 2] + o * D), this.data[C + 3] = Math.min(255, this.data[C + 3] + D * 255);
      }
    }
    depositHex(e, t, r, i, o) {
      const c = y1(r);
      this.deposit(e, t, c[0], c[1], c[2], i, o);
    }
    fillFromTileGrid(e, t, r, i, o = 16, c = 16) {
      const d = w1(e, t * r);
      for (let h = 0; h < this.height; h++) for (let f = 0; f < this.width; f++) {
        const b = (f + 0.5) * this.scale / o, w = (h + 0.5) * this.scale / c, g = Math.min(t - 1, Math.max(0, Math.floor(b))), k = Math.min(r - 1, Math.max(0, Math.floor(w))), _ = e[k * t + g] ?? 0, v = d > 0 ? _ / d : 0, [T, M, E, R] = i(v), x = (h * this.width + f) * 4;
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
  function y1(n) {
    const e = n.replace("#", ""), t = parseInt(e.length === 3 ? e.split("").map((r) => r + r).join("") : e, 16);
    return [
      t >> 16 & 255,
      t >> 8 & 255,
      t & 255
    ];
  }
  function w1(n, e) {
    let t = 0;
    for (let r = 0; r < e; r++) {
      const i = n[r] ?? 0;
      i > t && (t = i);
    }
    return t;
  }
  const ki = /* @__PURE__ */ new Map();
  function b1(n, e, t, r) {
    let i = ki.get(n);
    return i || (i = {
      layer: new v1(n, {
        worldWidth: e,
        worldHeight: t,
        scale: 2,
        flow: (r == null ? void 0 : r.flow) ?? 0.4,
        fade: (r == null ? void 0 : r.fade) ?? 0.988
      }),
      blend: (r == null ? void 0 : r.blend) ?? "source-over",
      animate: r == null ? void 0 : r.animate
    }, ki.set(n, i)), i.layer;
  }
  function _1(n) {
    var _a2;
    return (_a2 = ki.get(n)) == null ? void 0 : _a2.layer;
  }
  function S1(n, e, t, r = "source-over") {
    const i = e.getCanvas(), o = t.screenToWorldPixel([
      0,
      0
    ]), c = t.screenToWorldPixel([
      t.screenWidth,
      t.screenHeight
    ]), d = Math.max(0, Math.min(o[0], c[0])), h = Math.max(0, Math.min(o[1], c[1])), f = Math.min(e.worldWidth, Math.max(o[0], c[0])), b = Math.min(e.worldHeight, Math.max(o[1], c[1])), w = Math.floor(d / e.scale), g = Math.floor(h / e.scale), k = Math.max(1, Math.ceil((f - d) / e.scale)), _ = Math.max(1, Math.ceil((b - h) / e.scale)), [v, T] = t.worldPixelToScreen([
      d,
      h
    ]), [M, E] = t.worldPixelToScreen([
      f,
      b
    ]), R = M - v, x = E - T;
    n.save(), n.globalCompositeOperation = r, n.drawImage(i, w, g, k, _, v, T, R, x), n.restore();
  }
  function k1() {
    for (const n of ki.values()) n.animate && n.layer.step();
  }
  function x1() {
    return [
      ...ki.keys()
    ];
  }
  function T1(n) {
    var _a2;
    return ((_a2 = ki.get(n)) == null ? void 0 : _a2.blend) ?? "source-over";
  }
  var E1 = te('<canvas class="atmospheric-layer-canvas svelte-kh3ffg" aria-hidden="true"></canvas>');
  function A1(n, e) {
    Tt(e, true);
    let t = j(null);
    function r() {
      if (!a(t)) return;
      const c = a(t).getContext("2d");
      if (c) {
        c.clearRect(0, 0, a(t).width, a(t).height);
        for (const d of x1()) {
          const h = _1(d);
          h && S1(c, h, e.viewport, T1(d));
        }
      }
    }
    _t(() => {
      e.viewport.panX, e.viewport.panY, e.viewport.zoom, e.viewport.screenWidth, e.viewport.screenHeight, r();
    }), _t(() => {
      a(t) && (a(t).width = e.viewport.screenWidth, a(t).height = e.viewport.screenHeight, r());
    });
    var i = {
      refresh: r
    }, o = E1();
    return dn(o, (c) => O(t, c), () => a(t)), z(n, o), Et(i);
  }
  function P1(n, e) {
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
      const d = Zg(e, c.type);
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
  const su = {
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
  }, M1 = 6, C1 = 2;
  function tf(n, e, t, r) {
    const i = [];
    let o = e;
    const c = n.toUpperCase();
    for (const d of c) {
      const h = su[d] ?? su[" "];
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
      o += (M1 + C1) * r;
    }
    return i;
  }
  function nf(n, e) {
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
  const I1 = [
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
  ], R1 = "skywriting-smoke", Fs = 14, L1 = 0.55, O1 = 8, F1 = 2;
  let or = j(false), ar = j(960), lr = j(320), di = j(0), Bl = j("#ff6688"), kr = j(false), Mn = j(null);
  const ou = /* @__PURE__ */ new Set();
  function rf() {
    const n = Y.wasmModule, e = 16;
    return {
      w: ((n == null ? void 0 : n.WORLD_W) ?? 120) * e,
      h: ((n == null ? void 0 : n.WORLD_H) ?? 100) * e
    };
  }
  function N1() {
    const { w: n, h: e } = rf();
    return b1(R1, n, e, {
      animate: true
    });
  }
  function au(n, e, t) {
    N1().depositHex(n, e, t, L1, O1);
  }
  function sf() {
    return O(or, !a(or)), a(or) && O(Mn, null), a(or);
  }
  function lu() {
    return a(or);
  }
  function D1(n) {
    if (!a(or) || n.target instanceof HTMLInputElement || n.target instanceof HTMLTextAreaElement) return false;
    const e = n.key;
    return e === "ArrowLeft" ? (O(ar, a(ar) - Fs), O(di, Math.PI, true), O(kr, true), n.preventDefault(), true) : e === "ArrowRight" ? (O(ar, a(ar) + Fs), O(di, 0), O(kr, true), n.preventDefault(), true) : e === "ArrowUp" ? (O(lr, a(lr) - Fs), O(di, -Math.PI / 2), O(kr, true), n.preventDefault(), true) : e === "ArrowDown" ? (O(lr, a(lr) + Fs), O(di, Math.PI / 2), O(kr, true), n.preventDefault(), true) : e === " " ? (O(kr, true), n.preventDefault(), true) : e.length === 1 && /[a-zA-Z0-9!?.\- ]/.test(e) ? (B1(e), n.preventDefault(), true) : false;
  }
  function U1(n) {
    return a(or) ? n.key === " " ? (O(kr, false), true) : [
      "ArrowLeft",
      "ArrowRight",
      "ArrowUp",
      "ArrowDown"
    ].includes(n.key) ? (O(kr, false), true) : false : false;
  }
  function B1(n) {
    const t = tf(n, a(ar), a(lr), 12), r = nf(t, 4);
    r.length !== 0 && O(Mn, {
      text: n,
      color: a(Bl),
      path: r,
      index: 0
    }, true);
  }
  function of(n, e = {}) {
    const { w: t, h: r } = rf(), i = e.pixelScale ?? 12, o = tf(n, e.centerWorldX ?? t * 0.15, e.centerWorldY ?? r * 0.2, i), c = nf(o, 4);
    c.length !== 0 && (O(ar, c[0].x, true), O(lr, c[0].y, true), O(Mn, {
      text: n,
      color: e.color ?? a(Bl),
      path: c,
      index: 0
    }, true), af());
  }
  function $1() {
    if (k1(), a(or) && a(kr) && au(a(ar), a(lr), a(Bl)), a(Mn)) {
      for (let n = 0; n < F1 && a(Mn).index < a(Mn).path.length; n++) {
        const e = a(Mn).path[a(Mn).index];
        a(Mn).index += 1, O(ar, e.x, true), O(lr, e.y, true), O(di, e.heading, true), au(e.x, e.y, a(Mn).color);
      }
      a(Mn).index >= a(Mn).path.length && O(Mn, null);
    }
    af();
  }
  function af() {
    const n = [];
    (a(or) || a(Mn)) && n.push({
      id: "skywriting-airplane",
      source: "plugin",
      manifestId: "airplane",
      packId: "classic",
      frame: 2,
      worldX: a(ar),
      worldY: a(lr),
      heading: a(di),
      zIndex: 100
    }), qp(n);
  }
  function W1() {
    const n = Y.cityPop;
    for (const e of I1) n >= e.pop && !ou.has(e.pop) && (ou.add(e.pop), of(e.message, {
      color: e.color
    }));
  }
  var z1 = te("<!> <!>", 1), H1 = te('<div class="software-sprite-layer svelte-ulsoaj" aria-hidden="true"><!></div>');
  function V1(n, e) {
    Tt(e, true);
    let t = kt(e, "simulator", 3, null), r = kt(e, "draw", 3, true), i = j(null);
    const o = ie(es), c = ie(() => e.getViewport() ?? null);
    function d() {
      var _a2, _b2;
      const k = ((_a2 = t()) == null ? void 0 : _a2.micropolis) ?? null;
      k && Yp(P1(k, "classic")), W1(), $1(), (_b2 = a(i)) == null ? void 0 : _b2.refresh();
    }
    function h(k) {
      if (k.key === "`" || k.key === "F9") {
        const _ = sf();
        console.info(`Skywriting pilot: ${_ ? "ON" : "OFF"} (arrows + space = smoke, type letters to paint)`), k.preventDefault();
        return;
      }
      lu() && D1(k);
    }
    function f(k) {
      lu() && U1(k);
    }
    _t(() => {
      Y.cityPop, Y.mapRevision, d();
    }), _t(() => {
      if (typeof requestAnimationFrame > "u") return;
      let k = 0;
      const _ = () => {
        d(), k = requestAnimationFrame(_);
      };
      return k = requestAnimationFrame(_), () => cancelAnimationFrame(k);
    });
    var b = H1();
    yn("keydown", Ar, h), yn("keyup", Ar, f);
    var w = I(b);
    {
      var g = (k) => {
        var _ = z1(), v = ft(_);
        dn(A1(v, {
          get viewport() {
            return a(c);
          }
        }), (E) => O(i, E, true), () => a(i));
        var T = L(v, 2);
        {
          var M = (E) => {
            var R = On(), x = ft(R);
            ut(x, 17, () => a(o), (C) => C.id, (C, D) => {
              ef(C, {
                get instance() {
                  return a(D);
                },
                get viewport() {
                  return a(c);
                }
              });
            }), z(E, R);
          };
          Re(T, (E) => {
            r() && E(M);
          });
        }
        z(k, _);
      };
      Re(w, (k) => {
        a(c) && k(g);
      });
    }
    P(b), z(n, b), Et();
  }
  var Y1 = te("<div></div>"), q1 = te('<div class="cursor-label svelte-fhhs4o"> </div>'), j1 = te('<div class="cursor-avatar svelte-fhhs4o" aria-hidden="true"></div>'), X1 = te("<!> <!> <!>", 1), G1 = te('<div class="cursor-layer-root" aria-hidden="true"></div>'), K1 = te('<div class="cursor-layer-dev svelte-fhhs4o" aria-hidden="true"></div>'), J1 = te("<!> <!>", 1);
  function Z1(n, e) {
    Tt(e, true);
    let t = kt(e, "backend", 3, "dom"), r = kt(e, "presences", 19, () => []), i = kt(e, "dev", 3, false), o = kt(e, "domFrameRects", 19, () => ({}));
    const c = ie(() => t() === "webgpu" || t() === "both"), d = ie(() => t() === "dom" || t() === "svg" || t() === "both");
    _t(() => {
      a(c) && e.sink && e.sink.setPresences(r());
    });
    const h = Ft(Tp()), f = ie(() => r().filter((C) => {
      var _a2;
      return C.visible ? (((_a2 = C.representations.dom) == null ? void 0 : _a2.length) ?? 0) > 0 ? true : a(d) && C.anchorSpace === "world-tile" : false;
    }));
    function b(C) {
      var _a2;
      const D = C.playerId, G = [];
      return C.anchorSpace === "world-tile" && G.push(`editing-tool-cursor/${D}/inner/bounds`, `editing-tool-cursor/${D}/outer/bounds`), (C.anchorSpace === "screen" || ((_a2 = C.avatar) == null ? void 0 : _a2.attachTo) === "pointer") && G.push(`pointer-cursors/${D}/hotspot/point`), C.avatar && G.push(`player-avatars/${D}/icon/bounds`), G;
    }
    function w() {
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
      const D = w();
      if (D.length > 0) {
        const G = e.stage.measurePatch(D, h.frame);
        xp(h, G);
      }
    }
    function v(C) {
      return h.values[C];
    }
    _t(() => {
      r(), e.localPointer, _();
    });
    var T = J1(), M = ft(T);
    {
      var E = (C) => {
        var D = G1();
        ut(D, 21, () => a(f), (G) => G.playerId, (G, $) => {
          var J = X1(), de = ft(J);
          {
            var Te = (xe) => {
              const Se = ie(() => o()[a($).playerId]), ne = ie(() => v(`editing-tool-cursor/${a($).playerId}/outer/bounds`));
              var W = On(), oe = ft(W);
              {
                var we = (V) => {
                  const be = ie(() => a(Se) ?? a(ne).bounds);
                  var De = Y1();
                  let ve;
                  ce(() => {
                    ve = pt(De, 1, "cursor-tool-frame svelte-fhhs4o", null, ve, {
                      local: a($).local
                    }), Ct(De, `left:${a(be).x ?? ""}px; top:${a(be).y ?? ""}px; width:${a(be).w ?? ""}px; height:${a(be).h ?? ""}px;`);
                  }), z(V, De);
                };
                Re(oe, (V) => {
                  var _a2;
                  (a(Se) || ((_a2 = a(ne)) == null ? void 0 : _a2.bounds)) && V(we);
                });
              }
              z(xe, W);
            }, H = ie(() => g(a($)).includes("label") || g(a($)).length === 0 && a($).anchorSpace === "world-tile");
            Re(de, (xe) => {
              a(H) && xe(Te);
            });
          }
          var ee = L(de, 2);
          {
            var se = (xe) => {
              const Se = ie(() => v(`editing-tool-cursor/${a($).playerId}/outer/bounds`));
              var ne = On(), W = ft(ne);
              {
                var oe = (we) => {
                  var V = q1(), be = I(V, true);
                  P(V), ce(() => {
                    Ct(V, `left:${a(Se).bounds.x ?? ""}px; top:${a(Se).bounds.y + a(Se).bounds.h}px;`), ae(be, a($).toolId);
                  }), z(we, V);
                };
                Re(W, (we) => {
                  var _a2;
                  ((_a2 = a(Se)) == null ? void 0 : _a2.bounds) && we(oe);
                });
              }
              z(xe, ne);
            }, ge = ie(() => g(a($)).includes("label"));
            Re(ee, (xe) => {
              a(ge) && xe(se);
            });
          }
          var Ae = L(ee, 2);
          {
            var _e = (xe) => {
              const Se = ie(() => v(`player-avatars/${a($).playerId}/icon/bounds`));
              var ne = On(), W = ft(ne);
              {
                var oe = (we) => {
                  var V = j1();
                  ce(() => Ct(V, `left:${a(Se).bounds.x ?? ""}px; top:${a(Se).bounds.y ?? ""}px; width:${a(Se).bounds.w ?? ""}px; height:${a(Se).bounds.h ?? ""}px;`)), z(we, V);
                };
                Re(W, (we) => {
                  var _a2;
                  ((_a2 = a(Se)) == null ? void 0 : _a2.bounds) && we(oe);
                });
              }
              z(xe, ne);
            }, Ee = ie(() => g(a($)).includes("avatar") && a($).avatar);
            Re(Ae, (xe) => {
              a(Ee) && xe(_e);
            });
          }
          z(G, J);
        }), P(D), z(C, D);
      };
      Re(M, (C) => {
        a(d) && C(E);
      });
    }
    var R = L(M, 2);
    {
      var x = (C) => {
        var D = K1();
        ce(() => Ct(D, `left:${e.localPointer.x ?? ""}px; top:${e.localPointer.y ?? ""}px;`)), z(C, D);
      };
      Re(R, (C) => {
        i() && e.localPointer && !e.stage && C(x);
      });
    }
    z(n, T), Et();
  }
  const nl = "SNAPSHOT.yml", rl = "programs/micropolis/city.mop", lf = "programs/micropolis/city.yml", cu = new TextEncoder(), uu = new TextDecoder();
  function Q1(n, e, t, r = {}, i = "micropolis") {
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
          nl,
          cu.encode(Qa(o))
        ],
        [
          rl,
          Ws(n, e)
        ],
        [
          lf,
          cu.encode(Qa(c))
        ]
      ]
    };
  }
  function e_(n, e, t) {
    var _a2;
    const r = (f) => {
      var _a3;
      return (_a3 = t.find(([b]) => b === f)) == null ? void 0 : _a3[1];
    }, i = r(nl);
    if (!i) throw new Error(`a snapshot has ${nl}`);
    const o = vi(uu.decode(i));
    if ((o == null ? void 0 : o.format) !== "snapshot" || o.version !== 1 || ((_a2 = o.requires) == null ? void 0 : _a2.program) !== "micropolis") throw new Error("not a Micropolis snapshot");
    const c = r(rl);
    if (!c) throw new Error(`the snapshot has no ${rl}`);
    if (!qa(n, e, c)) throw new Error("the engine could not load the snapshot's city");
    const d = r(lf), h = d ? vi(uu.decode(d)) : {};
    return h.name && e.setCityName(h.name), {
      header: o,
      sidecar: h
    };
  }
  function t_(n, e, t, r) {
    const i = {
      take() {
        const o = r.get();
        return Q1(n.micropolisengine, n.micropolis, n.ticks, {
          ...o ? {
            view: o
          } : {},
          tool: r.tool(),
          speed: n.speed.id,
          paused: n.paused
        });
      },
      put(o) {
        const { header: c, sidecar: d } = e_(n.micropolisengine, n.micropolis, o);
        return n.ticks = c.cycles, d.view && r.set(d.view), d.speed && n.setSpeed(xi(d.speed)), n.syncMapViews(), n.render(), d;
      },
      commands: e,
      log: t,
      ticks: () => n.ticks
    };
    return globalThis.micropolisPort = i, i;
  }
  var n_ = te('<div class="view-container svelte-1cyu9st" role="application" aria-label="Micropolis"><!> <div class="play-main svelte-1cyu9st"><div class="map-stack svelte-1cyu9st"><!> <!> <!> <!> <!> <!> <!></div> <!></div> <!> <!></div>');
  v_ = function(n, e) {
    Tt(e, true);
    let t = null, r = j(null), i = null, o = j(false);
    const c = Vy();
    let d = j(null), h = j(false);
    _t(() => {
      const V = () => O(h, !!document.pointerLockElement);
      return document.addEventListener("pointerlockchange", V), () => document.removeEventListener("pointerlockchange", V);
    });
    const f = ie(() => {
      var _a2;
      return Tr.open > 0 && (((_a2 = a(r)) == null ? void 0 : _a2.drawsPointer()) ?? false);
    });
    _t(() => {
      if (a(d)) return _l();
    }), _t(() => {
      var _a2;
      (_a2 = a(r)) == null ? void 0 : _a2.liftPointer(a(f)), document.body.classList.toggle("pointer-lifted", a(f));
    });
    function b(V, be) {
      O(d, {
        x: V,
        y: be
      }, true);
    }
    Cc(b);
    function w(V, be) {
      hl(), typeof (be == null ? void 0 : be.action) == "string" && Mt.setActiveTool(be.action), O(d, null);
    }
    function g() {
      pl(), O(d, null);
    }
    function k(V) {
      const be = V.target;
      if (!be || be.tagName === "CANVAS" || be.isContentEditable || be.tagName === "TEXTAREA" || be.tagName === "SELECT") return true;
      if (be.tagName === "INPUT") {
        const De = be.type;
        if (![
          "range",
          "checkbox",
          "radio",
          "button",
          "submit",
          "reset"
        ].includes(De) || De === "range" && /^(Arrow|Page|Home|End)/.test(V.key)) return true;
      }
      return !!((V.key === " " || V.key === "Enter") && be.closest('input, button, [role="button"], a'));
    }
    function _(V) {
      var _a2;
      V.defaultPrevented || k(V) || ((_a2 = a(r)) == null ? void 0 : _a2.onkeydown(V));
    }
    function v(V) {
      var _a2, _b2;
      ((_a2 = V.target) == null ? void 0 : _a2.tagName) !== "CANVAS" && ((_b2 = a(r)) == null ? void 0 : _b2.onkeyup(V));
    }
    let T = j(null);
    _t(() => {
      const V = Y.quake;
      if (!(!V.strength || !a(T))) return Rv(a(T), V.strength, V.at);
    });
    function M(V) {
      var _a2;
      ((_a2 = V.target) == null ? void 0 : _a2.closest('input:not([type=range]):not([type=checkbox]):not([type=radio]), textarea, [contenteditable="true"]')) || V.preventDefault();
    }
    function E() {
      var _a2;
      return ((_a2 = a(r)) == null ? void 0 : _a2.getMapViewport()) ?? null;
    }
    const R = "local", x = ie(() => {
      Mt.toolRevision, Mt.hoverRevision;
      const V = Mt.hoverTile, be = Mt.activeToolId;
      if (!V) return [];
      const De = eo(V[0], V[1], be);
      return [
        {
          playerId: R,
          local: true,
          toolId: be,
          anchorSpace: "world-tile",
          visible: true,
          tile: De,
          rimPolicy: "fat",
          representations: {
            dom: []
          }
        }
      ];
    }), C = ie(() => {
      var _a2, _b2;
      Y.mapCameraRevision, Mt.toolRevision, Mt.hoverRevision;
      const V = Mt.hoverTile, be = Mt.activeToolId, De = (_b2 = (_a2 = a(r)) == null ? void 0 : _a2.getMapViewport) == null ? void 0 : _b2.call(_a2);
      if (!V || !De || De.screenWidth <= 0 || De.screenHeight <= 0) return {};
      const ve = eo(V[0], V[1], be), Ye = em(De, ve.x, ve.y, ve.w, ve.h);
      return Ye.w <= 0 || Ye.h <= 0 ? {} : {
        [R]: Ye
      };
    });
    let D = null, G = null;
    Mr(async () => {
      var _a2;
      if (console.log("MicropolisView: onMount: initializing micropolisengine..."), D = Tm(), G = oy(), i = () => {
        var _a3, _b2;
        (_b2 = (_a3 = a(r)) == null ? void 0 : _a3.render) == null ? void 0 : _b2.call(_a3);
      }, t = await cp(Y.engineCallback, i), Y.attach(t), t.setPaused(true), t.syncMapViews(), await a(r).initialize(t), O(o, ((_a2 = a(r)) == null ? void 0 : _a2.drawsOverlays()) ?? false, true), t_(t, Dt, yv, {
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
        V.micropolisSkywrite = of, V.micropolisSkyPilot = sf;
      }
    }), il(() => {
      console.log("MicropolisView: onDestroy"), D == null ? void 0 : D(), G == null ? void 0 : G(), Y.registerMapPan(null), Y.registerMapCamera(null), Cc(null), Y.registerEarthquake(null), Y.detach(), up(i || void 0);
    });
    var $ = n_();
    yn("keydown", Ar, _), yn("keyup", Ar, v);
    var J = I($);
    u1(J, {});
    var de = L(J, 2), Te = I(de), H = I(Te);
    dn(Ov(H, {
      onpie: b
    }), (V) => O(r, V, true), () => a(r));
    var ee = L(H, 2);
    {
      let V = ie(() => !a(o));
      V1(ee, {
        getViewport: E,
        get simulator() {
          return t;
        },
        get draw() {
          return a(V);
        }
      });
    }
    var se = L(ee, 2);
    {
      var ge = (V) => {
        Z1(V, {
          backend: "dom",
          get presences() {
            return a(x);
          },
          get domFrameRects() {
            return a(C);
          }
        });
      };
      Re(se, (V) => {
        a(o) || V(ge);
      });
    }
    var Ae = L(se, 2);
    dy(Ae, {});
    var _e = L(Ae, 2);
    g1(_e, {});
    var Ee = L(_e, 2);
    gy(Ee, {});
    var xe = L(Ee, 2);
    {
      var Se = (V) => {
        bl(V, {
          get pie() {
            return c;
          },
          get at() {
            return a(d);
          },
          pressed: true,
          get lock() {
            return Sl;
          },
          onchoose: w,
          oncancel: g,
          onhighlight: (be, De) => fl(De)
        });
      };
      Re(xe, (V) => {
        a(d) && V(Se);
      });
    }
    P(Te);
    var ne = L(Te, 2);
    h1(ne, {}), P(de);
    var W = L(de, 2);
    r1(W, {});
    var oe = L(W, 2);
    {
      var we = (V) => {
        {
          let be = ie(() => ({
            x: Tr.x,
            y: Tr.y
          }));
          Hy(V, {
            get rows() {
              return $o.rows;
            },
            get hotX() {
              return $o.hotX;
            },
            get hotY() {
              return $o.hotY;
            },
            get at() {
              return a(be);
            }
          });
        }
      };
      Re(oe, (V) => {
        a(f) && !a(h) && V(we);
      });
    }
    P($), dn($, (V) => O(T, V), () => a(T)), yn("dragstart", $, (V) => V.preventDefault()), re("contextmenu", $, M), z(n, $), Et();
  };
  Qt([
    "contextmenu"
  ]);
})();
export {
  v_ as M,
  __tla
};
