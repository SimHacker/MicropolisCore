const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./BYXhIgl4.js","./ClJyjbNC.js"])))=>i.map(i=>d[i]);
var __defProp = Object.defineProperty;
var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
var __publicField = (obj, key, value) => __defNormalProp(obj, typeof key !== "symbol" ? key + "" : key, value);
import { d as ph, a as H, f as Z, c as dn, e as $n } from "./YxHnCgn6.js";
import { o as Sr, a as $a } from "./atb9ixuJ.js";
import { h as Bi, aP as mh, aX as gh, aY as vh, aZ as yh, a_ as Vc, Q as yr, q as wh, Y as Nl, a$ as bh, r as R, b as Sh, m as _h, aw as Yc, v as Or, u as kh, a8 as K, ae as Tt, w as l, a9 as N, b0 as pt, p as lt, B as St, t as ge, a as ct, c as L, s as O, x as te, aL as wn, f as gt, b1 as xo, b2 as di, y as xh, ak as Th } from "./ClJyjbNC.js";
import { d as Dt, a as we, e as Un, s as ce } from "./dUS97I7w.js";
import { i as Re } from "./BW9A9M9w.js";
import { b as Xt } from "./xghlidKw.js";
import { _ as Eh, p as ot, c as Ah } from "./Bxr59ScA.js";
import { t as Ph, s as mt, c as Er } from "./DbZXpVoD.js";
import { d as Mh, r as Rh, c as Ih, C as Dl, a as Ch, t as cs, p as Fh, D as Lh, b as Oh, P as To } from "./DwoEiqi5.js";
import { s as ae, r as Bt, a as Ur, b as bn } from "./C3ibL9Ej.js";
import { e as Ge, i as Ss } from "./BYXhIgl4.js";
import { i as qc } from "./DFYZYsRE.js";
let P1;
let __tla = (async () => {
  var _a2;
  function Eo(n, e = {}, t, r) {
    for (var i in t) {
      var o = t[i];
      e[i] !== o && (t[i] == null ? n.style.removeProperty(i) : n.style.setProperty(i, o, r));
    }
  }
  function bt(n, e, t, r) {
    var i = n.__style;
    if (Bi || i !== e) {
      var o = Ph(e, r);
      (!Bi || o !== n.getAttribute("style")) && (o == null ? n.removeAttribute("style") : n.style.cssText = o), n.__style = e;
    } else r && (Array.isArray(r) ? (Eo(n, t == null ? void 0 : t[0], r[0]), Eo(n, t == null ? void 0 : t[1], r[1], "important")) : Eo(n, t, r));
    return r;
  }
  function Gs(n, e, t = false) {
    if (n.multiple) {
      if (e == null) return;
      if (!gh(e)) return vh();
      for (var r of n.options) r.selected = e.includes(Fi(r));
      return;
    }
    for (r of n.options) {
      var i = Fi(r);
      if (yh(i, e)) {
        r.selected = true;
        return;
      }
    }
    (!t || e !== void 0) && (n.selectedIndex = -1);
  }
  function Wa(n) {
    var e = new MutationObserver(() => {
      Gs(n, n.__value);
    });
    e.observe(n, {
      childList: true,
      subtree: true,
      attributes: true,
      attributeFilter: [
        "value"
      ]
    }), mh(() => {
      e.disconnect();
    });
  }
  function jc(n, e, t = e) {
    var r = /* @__PURE__ */ new WeakSet(), i = true;
    Vc(n, "change", (o) => {
      var c = o ? "[selected]" : ":checked", d;
      if (n.multiple) d = [].map.call(n.querySelectorAll(c), Fi);
      else {
        var h = n.querySelector(c) ?? n.querySelector("option:not([disabled])");
        d = h && Fi(h);
      }
      t(d), n.__value = d, yr !== null && r.add(yr);
    }), wh(() => {
      var o = e();
      if (n === document.activeElement) {
        var c = yr;
        if (r.has(c)) return;
      }
      if (Gs(n, o, i), i && o === void 0) {
        var d = n.querySelector(":checked");
        d !== null && (o = Fi(d), t(o));
      }
      n.__value = o, i = false;
    }), Wa(n);
  }
  function Fi(n) {
    return "__value" in n ? n.__value : n.value;
  }
  let Ao = null;
  function Nh() {
    var _a3, _b2;
    if (Ao === null) {
      var n = _h("select");
      n.innerHTML = ph("<option><span>t</span></option>"), Ao = ((_b2 = (_a3 = n.firstChild) == null ? void 0 : _a3.firstChild) == null ? void 0 : _b2.nodeType) === 1;
    }
    return Ao;
  }
  function Dh(n, e) {
    var t = Bi;
    Nh() || (Nl(false), n.textContent = "", n.append(bh("")));
    try {
      e();
    } finally {
      t && (Bi ? R(n) : (Nl(true), Sh(n)));
    }
  }
  function Uh(n, e, t = e) {
    var r = /* @__PURE__ */ new WeakSet();
    Vc(n, "input", async (i) => {
      var o = i ? n.defaultValue : n.value;
      if (o = Po(n) ? Mo(o) : o, t(o), yr !== null && r.add(yr), await Yc(), o !== (o = e())) {
        var c = n.selectionStart, d = n.selectionEnd, h = n.value.length;
        if (n.value = o ?? "", d !== null) {
          var f = n.value.length;
          c === d && d === h && f > h ? (n.selectionStart = f, n.selectionEnd = f) : (n.selectionStart = c, n.selectionEnd = Math.min(d, f));
        }
      }
    }), (Bi && n.defaultValue !== n.value || Or(e) == null && n.value) && (t(Po(n) ? Mo(n.value) : n.value), yr !== null && r.add(yr)), kh(() => {
      var i = e();
      if (n === document.activeElement) {
        var o = yr;
        if (r.has(o)) return;
      }
      Po(n) && i === Mo(n.value) || n.type === "date" && !i && !n.value || i !== n.value && (n.value = i ?? "");
    });
  }
  function Po(n) {
    var e = n.type;
    return e === "number" || e === "range";
  }
  function Mo(n) {
    return n === "" ? null : +n;
  }
  const Ir = [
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
  ], Xs = "normal";
  function Ks(n) {
    return Ir.find((e) => e.id === n) ?? Ir.find((e) => e.id === Xs);
  }
  function Gc(n) {
    const e = n.engineSpeed === 3 ? 1 : n.engineSpeed === 2 ? 0.3333333333333333 : 0.2;
    return n.ticksPerSecond * n.passes * e / (n.every ?? 1);
  }
  async function Bh(n = {}) {
    var _a3, _b2, _c2, _d2, _e, _f2;
    var e;
    (function() {
      var _a4;
      function s(D) {
        D = D.split("-")[0];
        for (var J = D.split(".").slice(0, 3); J.length < 3; ) J.push("00");
        return J = J.map((de, xe, _e2) => de.padStart(2, "0")), J.join("");
      }
      var a = (D) => [
        D / 1e4 | 0,
        (D / 100 | 0) % 100,
        D % 100
      ].join("."), u = 2147483647, p = typeof process < "u" && ((_a4 = process.versions) == null ? void 0 : _a4.node) ? s(process.versions.node) : u;
      if (p < 180300) throw new Error(`This emscripten-generated code requires node v${a(180300)} (detected v${a(p)})`);
      var y = typeof navigator < "u" && navigator.userAgent;
      if (y) {
        var S = y.includes("Safari/") && !y.includes("Chrome/") && y.match(/Version\/(\d+\.?\d*\.?\d*)/) ? s(y.match(/Version\/(\d+\.?\d*\.?\d*)/)[1]) : u;
        if (S < 15e4) throw new Error(`This emscripten-generated code requires Safari v${a(15e4)} (detected v${S})`);
        var E = y.match(/Firefox\/(\d+(?:\.\d+)?)/) ? parseFloat(y.match(/Firefox\/(\d+(?:\.\d+)?)/)[1]) : u;
        if (E < 79) throw new Error(`This emscripten-generated code requires Firefox v79 (detected v${E})`);
        var I = y.match(/Chrome\/(\d+(?:\.\d+)?)/) ? parseFloat(y.match(/Chrome\/(\d+(?:\.\d+)?)/)[1]) : u;
        if (I < 85) throw new Error(`This emscripten-generated code requires Chrome v85 (detected v${I})`);
      }
    })();
    var t = n, r = !!globalThis.window, i = !!globalThis.WorkerGlobalScope, o = ((_b2 = (_a3 = globalThis.process) == null ? void 0 : _a3.versions) == null ? void 0 : _b2.node) && ((_c2 = globalThis.process) == null ? void 0 : _c2.type) != "renderer", c = !r && !o && !i;
    if (o) {
      const { createRequire: s } = await Eh(async () => {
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
      async function p(y) {
        typeof window == "object" ? window.encodeURIComponent(window.location.pathname.substring(0, window.location.pathname.lastIndexOf("/")) + "/") : typeof process > "u" && typeof location < "u" && encodeURIComponent(location.pathname.substring(0, location.pathname.lastIndexOf("/")) + "/");
        var S = "build/micropolisengine.data", E = "micropolisengine.data", I = t.locateFile ? t.locateFile(E, "") : E, D = y.remote_package_size;
        async function J(he, Ne) {
          if (u) {
            var qe = d("fs").readFileSync(he);
            return new Uint8Array(qe).buffer;
          }
          t.dataFileDownloads || (t.dataFileDownloads = {});
          try {
            var st = await fetch(he);
          } catch (Ln) {
            throw new Error(`Network Error: ${he}`, {
              e: Ln
            });
          }
          if (!st.ok) throw new Error(`${st.status}: ${st.url}`);
          const nt = [], ut = st.headers, xt = Number(ut.get("Content-Length") || Ne);
          let Ht = 0;
          t.setStatus && t.setStatus("Downloading data...");
          const on = st.body.getReader();
          for (; ; ) {
            var { done: Et, value: Xr } = await on.read();
            if (Et) break;
            nt.push(Xr), Ht += Xr.length, t.dataFileDownloads[he] = {
              loaded: Ht,
              total: xt
            };
            let Ln = 0, ls = 0;
            for (const Ol of Object.values(t.dataFileDownloads)) Ln += Ol.loaded, ls += Ol.total;
            t.setStatus && t.setStatus(`Downloading data... (${Ln}/${ls})`);
          }
          const xi = new Uint8Array(nt.map((Ln) => Ln.length).reduce((Ln, ls) => Ln + ls, 0));
          let Ll = 0;
          for (const Ln of nt) xi.set(Ln, Ll), Ll += Ln.length;
          return xi.buffer;
        }
        var de, xe = t.getPreloadedPackage && t.getPreloadedPackage(I, D);
        xe || (de = J(I, D));
        async function _e2(he) {
          function Ne(ut, xt) {
            if (!ut) throw new Error(xt);
          }
          he.FS_createPath("/", "cities", true, true);
          for (var qe of y.files) {
            var st = qe.filename;
            he.addRunDependency(`fp ${st}`);
          }
          async function nt(ut) {
            Ne(ut, "Loading data file failed."), Ne(ut.constructor.name === ArrayBuffer.name, "bad input to processPackageData " + ut.constructor.name);
            var xt = new Uint8Array(ut);
            for (var Ht of y.files) {
              var on = Ht.filename, Et = xt.subarray(Ht.start, Ht.end);
              he.FS_createDataFile(on, null, Et, true, true, true), he.removeRunDependency(`fp ${on}`);
            }
            he.removeRunDependency("datafile_build/micropolisengine.data");
          }
          he.addRunDependency("datafile_build/micropolisengine.data"), he.preloadResults || (he.preloadResults = {}), he.preloadResults[S] = {
            fromCache: false
          }, xe || (xe = await de), nt(xe);
        }
        t.calledRun ? _e2(t) : (t.preRun || (t.preRun = []), t.preRun.push(_e2));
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
    }, b = import.meta.url, w = "";
    function g(s) {
      return t.locateFile ? t.locateFile(s, w) : w + s;
    }
    var _, x;
    if (o) {
      if (!(((_e = (_d2 = globalThis.process) == null ? void 0 : _d2.versions) == null ? void 0 : _e.node) && ((_f2 = globalThis.process) == null ? void 0 : _f2.type) != "renderer")) throw new Error("not compiled for this environment (did you build to HTML and try to run it not on the web, or set ENVIRONMENT to something - like node - and run it someplace else - like on the web?)");
      var v = d("node:fs");
      b.startsWith("file:") && (w = d("node:path").dirname(d("node:url").fileURLToPath(b)) + "/"), x = (a) => {
        a = T(a) ? new URL(a) : a;
        var u = v.readFileSync(a);
        return P(Buffer.isBuffer(u)), u;
      }, _ = async (a, u = true) => {
        a = T(a) ? new URL(a) : a;
        var p = v.readFileSync(a, u ? void 0 : "utf8");
        return P(u ? Buffer.isBuffer(p) : typeof p == "string"), p;
      }, process.argv.length > 1 && process.argv[1].replace(/\\/g, "/"), process.argv.slice(2), f = (a, u) => {
        throw process.exitCode = a, u;
      };
    } else if (!c) if (r || i) {
      try {
        w = new URL(".", b).href;
      } catch {
      }
      if (!(globalThis.window || globalThis.WorkerGlobalScope)) throw new Error("not compiled for this environment (did you build to HTML and try to run it not on the web, or set ENVIRONMENT to something - like node - and run it someplace else - like on the web?)");
      i && (x = (s) => {
        var a = new XMLHttpRequest();
        return a.open("GET", s, false), a.responseType = "arraybuffer", a.send(null), new Uint8Array(a.response);
      }), _ = async (s) => {
        P(!T(s), "readAsync does not work with file:// URLs");
        var a = await fetch(s, {
          credentials: "same-origin"
        });
        if (a.ok) return a.arrayBuffer();
        throw new Error(a.status + " : " + a.url);
      };
    } else throw new Error("environment detection error");
    var k = console.log.bind(console), M = console.error.bind(console);
    P(!c, "shell environment detected but not enabled at build time.  Add `shell` to `-sENVIRONMENT` to enable.");
    var A;
    globalThis.WebAssembly || M("no native wasm support detected");
    var B = false;
    function P(s, a) {
      s || X("Assertion failed" + (a ? ": " + a : ""));
    }
    var T = (s) => s.startsWith("file://");
    function F() {
      var s = So();
      P((s & 3) == 0), s == 0 && (s += 4), me[s >> 2] = 34821223, me[s + 4 >> 2] = 2310721022, me[0] = 1668509029;
    }
    function W() {
      if (!B) {
        var s = So();
        s == 0 && (s += 4);
        var a = me[s >> 2], u = me[s + 4 >> 2];
        (a != 34821223 || u != 2310721022) && X(`Stack overflow! Stack cookie has been overwritten at ${Kt(s)}, expected hex dwords 0x89BACDFE and 0x2135467, but received ${Kt(u)} ${Kt(a)}`), me[0] != 1668509029 && X("Runtime error: The application has corrupted its heap memory area (address zero)!");
      }
    }
    (() => {
      var s = new Int16Array(1), a = new Int8Array(s.buffer);
      s[0] = 25459, (a[0] !== 115 || a[1] !== 99) && X("Runtime error: expected the system to be little-endian! (Run with -sSUPPORT_BIG_ENDIAN to bypass)");
    })();
    function $(s) {
      Object.getOwnPropertyDescriptor(t, s) || Object.defineProperty(t, s, {
        configurable: true,
        set() {
          X(`Attempt to set \`Module.${s}\` after it has already been processed.  This can happen, for example, when code is injected via '--post-js' rather than '--pre-js'`);
        }
      });
    }
    function ee(s) {
      return () => P(false, `call to '${s}' via reference taken before Wasm module initialization`);
    }
    function se(s) {
      Object.getOwnPropertyDescriptor(t, s) && X(`\`Module.${s}\` was supplied but \`${s}\` not included in INCOMING_MODULE_JS_API`);
    }
    function ve(s) {
      return s === "FS_createPath" || s === "FS_createDataFile" || s === "FS_createPreloadedFile" || s === "FS_preloadFile" || s === "FS_unlink" || s === "addRunDependency" || s === "FS_createLazyFile" || s === "FS_createDevice" || s === "removeRunDependency";
    }
    function Q(s) {
      oe(s);
    }
    function oe(s) {
      Object.getOwnPropertyDescriptor(t, s) || Object.defineProperty(t, s, {
        configurable: true,
        get() {
          var a = `'${s}' was not exported. add it to EXPORTED_RUNTIME_METHODS (see the Emscripten FAQ)`;
          ve(s) && (a += ". Alternatively, forcing filesystem support (-sFORCE_FILESYSTEM) can export this for you"), X(a);
        }
      });
    }
    var ke, ye, Le = false;
    function Ie() {
      var s = as.buffer;
      be = new Int8Array(s), De = new Int16Array(s), Mt = new Uint8Array(s), t.HEAPU16 = Ye = new Uint16Array(s), G = new Int32Array(s), me = new Uint32Array(s), Ce = new Float32Array(s), Qe = new Float64Array(s), re = new BigInt64Array(s), Pt = new BigUint64Array(s);
    }
    P(globalThis.Int32Array && globalThis.Float64Array && Int32Array.prototype.subarray && Int32Array.prototype.set, "JS engine does not provide full typed array support");
    function Be() {
      if (t.preRun) for (typeof t.preRun == "function" && (t.preRun = [
        t.preRun
      ]); t.preRun.length; ) sr(t.preRun.shift());
      $("preRun"), fn(zn);
    }
    function V() {
      P(!Le), Le = true, W(), !t.noFSInit && !m.initialized && m.init(), Gr.__wasm_call_ctors(), m.ignorePermissions = false;
    }
    function fe() {
      if (W(), t.postRun) for (typeof t.postRun == "function" && (t.postRun = [
        t.postRun
      ]); t.postRun.length; ) rn(t.postRun.shift());
      $("postRun"), fn(Yt);
    }
    function X(s) {
      var _a4;
      (_a4 = t.onAbort) == null ? void 0 : _a4.call(t, s), s = `Aborted(${s})`, M(s), B = true;
      var a = new WebAssembly.RuntimeError(s);
      throw ye == null ? void 0 : ye(a), a;
    }
    function pe(s, a) {
      return (...u) => {
        P(Le, `native function \`${s}\` called before runtime initialization`);
        var p = Gr[s];
        return P(p, `exported native function \`${s}\` not found`), P(u.length <= a, `native function \`${s}\` called with ${u.length} args but expects ${a}`), p(...u);
      };
    }
    var j;
    function Se() {
      return t.locateFile ? g("micropolisengine.wasm") : new URL("" + new URL("../assets/micropolisengine.B441rtZA.wasm", import.meta.url).href, import.meta.url).href;
    }
    function z(s) {
      if (s == j && A) return new Uint8Array(A);
      if (x) return x(s);
      throw "both async and sync fetching of the wasm failed";
    }
    async function ne(s) {
      if (!A) try {
        var a = await _(s);
        return new Uint8Array(a);
      } catch {
      }
      return z(s);
    }
    async function ue(s, a) {
      try {
        var u = await ne(s), p = await WebAssembly.instantiate(u, a);
        return p;
      } catch (y) {
        M(`failed to asynchronously prepare wasm: ${y}`), T(s) && M(`warning: Loading from a file URI (${s}) is not supported in most browsers. See https://emscripten.org/docs/getting_started/FAQ.html#how-do-i-run-a-local-webserver-for-testing-why-does-my-program-stall-in-downloading-or-preparing`), X(y);
      }
    }
    async function le(s, a, u) {
      if (!s && !o) try {
        var p = fetch(a, {
          credentials: "same-origin"
        }), y = await WebAssembly.instantiateStreaming(p, u);
        return y;
      } catch (S) {
        M(`wasm streaming compile failed: ${S}`), M("falling back to ArrayBuffer instantiation");
      }
      return ue(a, u);
    }
    function Xe() {
      var s = {
        env: Cl,
        wasi_snapshot_preview1: Cl
      };
      return s;
    }
    async function je() {
      function s(E, I) {
        return Gr = E.exports, dh(Gr), Ie(), Gr;
      }
      var a = t;
      function u(E) {
        return P(t === a, "the Module object should not be replaced during async compilation - perhaps the order of HTML elements is wrong?"), a = null, s(E.instance);
      }
      var p = Xe();
      if (t.instantiateWasm) return new Promise((E, I) => {
        try {
          t.instantiateWasm(p, (D, J) => {
            E(s(D, J));
          });
        } catch (D) {
          M(`Module.instantiateWasm callback failed with error: ${D}`), I(D);
        }
      });
      j ?? (j = Se());
      var y = await le(A, j, p), S = u(y);
      return S;
    }
    class Ke {
      constructor(a) {
        __publicField(this, "name", "ExitStatus");
        this.message = `Program terminated with exit(${a})`, this.status = a;
      }
    }
    var De, G, re, be, Ce, Qe, Ye, me, Pt, Mt, fn = (s) => {
      for (; s.length > 0; ) s.shift()(t);
    }, Yt = [], rn = (s) => Yt.push(s), zn = [], sr = (s) => zn.push(s), Sn = true;
    function Kt(s) {
      return P(typeof s == "number", `ptrToString expects a number, got ${typeof s}`), s >>>= 0, "0x" + s.toString(16).padStart(8, "0");
    }
    var $t = (s) => {
      $t.shown || ($t.shown = {}), $t.shown[s] || ($t.shown[s] = 1, o && (s = "warning: " + s), M(s));
    }, hn = globalThis.TextDecoder && new TextDecoder(), Gn = (s, a, u, p) => {
      var y = a + u;
      if (p) return y;
      for (; s[a] && !(a >= y); ) ++a;
      return a;
    }, Wt = (s, a = 0, u, p) => {
      var y = Gn(s, a, u, p);
      if (y - a > 16 && s.buffer && hn) return hn.decode(s.subarray(a, y));
      for (var S = ""; a < y; ) {
        var E = s[a++];
        if (!(E & 128)) {
          S += String.fromCharCode(E);
          continue;
        }
        var I = s[a++] & 63;
        if ((E & 224) == 192) {
          S += String.fromCharCode((E & 31) << 6 | I);
          continue;
        }
        var D = s[a++] & 63;
        if ((E & 240) == 224 ? E = (E & 15) << 12 | I << 6 | D : ((E & 248) != 240 && $t(`Invalid UTF-8 leading byte ${Kt(E)} encountered when deserializing a UTF-8 string in wasm memory to a JS string!`), E = (E & 7) << 18 | I << 12 | D << 6 | s[a++] & 63), E < 65536) S += String.fromCharCode(E);
        else {
          var J = E - 65536;
          S += String.fromCharCode(55296 | J >> 10, 56320 | J & 1023);
        }
      }
      return S;
    }, pn = (s, a, u) => (P(typeof s == "number", `UTF8ToString expects a number (got ${typeof s})`), s ? Wt(Mt, s, a, u) : ""), Ze = (s, a, u, p) => X(`Assertion failed: ${pn(s)}, at: ` + [
      a ? pn(a) : "unknown filename",
      u,
      p ? pn(p) : "unknown function"
    ]);
    class mn {
      constructor(a) {
        this.excPtr = a, this.ptr = a - 24;
      }
      set_type(a) {
        me[this.ptr + 4 >> 2] = a;
      }
      get_type() {
        return me[this.ptr + 4 >> 2];
      }
      set_destructor(a) {
        me[this.ptr + 8 >> 2] = a;
      }
      get_destructor() {
        return me[this.ptr + 8 >> 2];
      }
      set_caught(a) {
        a = a ? 1 : 0, be[this.ptr + 12] = a;
      }
      get_caught() {
        return be[this.ptr + 12] != 0;
      }
      set_rethrown(a) {
        a = a ? 1 : 0, be[this.ptr + 13] = a;
      }
      get_rethrown() {
        return be[this.ptr + 13] != 0;
      }
      init(a, u) {
        this.set_adjusted_ptr(0), this.set_type(a), this.set_destructor(u);
      }
      set_adjusted_ptr(a) {
        me[this.ptr + 16 >> 2] = a;
      }
      get_adjusted_ptr() {
        return me[this.ptr + 16 >> 2];
      }
    }
    var or = (s, a, u) => {
      var p = new mn(s);
      p.init(a, u), P(false, "Exception thrown, but exception catching is not enabled. Compile with -sNO_DISABLE_EXCEPTION_CATCHING or -sEXCEPTION_CATCHING_ALLOWED=[..] to catch.");
    }, Mn = () => {
      P(Ft.varargs != null);
      var s = G[+Ft.varargs >> 2];
      return Ft.varargs += 4, s;
    }, _n = Mn, Je = {
      isAbs: (s) => s.charAt(0) === "/",
      splitPath: (s) => {
        var a = /^(\/?|)([\s\S]*?)((?:\.{1,2}|[^\/]+?|)(\.[^.\/]*|))(?:[\/]*)$/;
        return a.exec(s).slice(1);
      },
      normalizeArray: (s, a) => {
        for (var u = 0, p = s.length - 1; p >= 0; p--) {
          var y = s[p];
          y === "." ? s.splice(p, 1) : y === ".." ? (s.splice(p, 1), u++) : u && (s.splice(p, 1), u--);
        }
        if (a) for (; u; u--) s.unshift("..");
        return s;
      },
      normalize: (s) => {
        var a = Je.isAbs(s), u = s.slice(-1) === "/";
        return s = Je.normalizeArray(s.split("/").filter((p) => !!p), !a).join("/"), !s && !a && (s = "."), s && u && (s += "/"), (a ? "/" : "") + s;
      },
      dirname: (s) => {
        var a = Je.splitPath(s), u = a[0], p = a[1];
        return !u && !p ? "." : (p && (p = p.slice(0, -1)), u + p);
      },
      basename: (s) => s && s.match(/([^\/]+|\/)\/*$/)[1],
      join: (...s) => Je.normalize(s.join("/")),
      join2: (s, a) => Je.normalize(s + "/" + a)
    }, gn = () => {
      if (o) {
        var s = d("node:crypto");
        return (a) => s.randomFillSync(a);
      }
      return (a) => (crypto.getRandomValues(a), 0);
    }, Rn = (s) => (Rn = gn())(s), vn = {
      resolve: (...s) => {
        for (var a = "", u = false, p = s.length - 1; p >= -1 && !u; p--) {
          var y = p >= 0 ? s[p] : m.cwd();
          if (typeof y != "string") throw new TypeError("Arguments to path.resolve must be strings");
          if (!y) return "";
          a = y + "/" + a, u = Je.isAbs(y);
        }
        return a = Je.normalizeArray(a.split("/").filter((S) => !!S), !u).join("/"), (u ? "/" : "") + a || ".";
      },
      relative: (s, a) => {
        s = vn.resolve(s).slice(1), a = vn.resolve(a).slice(1);
        function u(J) {
          for (var de = 0; de < J.length && J[de] === ""; de++) ;
          for (var xe = J.length - 1; xe >= 0 && J[xe] === ""; xe--) ;
          return de > xe ? [] : J.slice(de, xe - de + 1);
        }
        for (var p = u(s.split("/")), y = u(a.split("/")), S = Math.min(p.length, y.length), E = S, I = 0; I < S; I++) if (p[I] !== y[I]) {
          E = I;
          break;
        }
        for (var D = [], I = E; I < p.length; I++) D.push("..");
        return D = D.concat(y.slice(E)), D.join("/");
      }
    }, Hn = [], Vn = (s) => {
      for (var a = 0, u = 0; u < s.length; ++u) {
        var p = s.charCodeAt(u);
        p <= 127 ? a++ : p <= 2047 ? a += 2 : p >= 55296 && p <= 57343 ? (a += 4, ++u) : a += 3;
      }
      return a;
    }, ar = (s, a, u, p) => {
      if (P(typeof s == "string", `stringToUTF8Array expects a string (got ${typeof s})`), !(p > 0)) return 0;
      for (var y = u, S = u + p - 1, E = 0; E < s.length; ++E) {
        var I = s.codePointAt(E);
        if (I <= 127) {
          if (u >= S) break;
          a[u++] = I;
        } else if (I <= 2047) {
          if (u + 1 >= S) break;
          a[u++] = 192 | I >> 6, a[u++] = 128 | I & 63;
        } else if (I <= 65535) {
          if (u + 2 >= S) break;
          a[u++] = 224 | I >> 12, a[u++] = 128 | I >> 6 & 63, a[u++] = 128 | I & 63;
        } else {
          if (u + 3 >= S) break;
          I > 1114111 && $t(`Invalid Unicode code point ${Kt(I)} encountered when serializing a JS string to a UTF-8 string in wasm memory! (Valid unicode code points should be in range 0-0x10FFFF).`), a[u++] = 240 | I >> 18, a[u++] = 128 | I >> 12 & 63, a[u++] = 128 | I >> 6 & 63, a[u++] = 128 | I & 63, E++;
        }
      }
      return a[u] = 0, u - y;
    }, _r = (s, a, u) => {
      var p = Vn(s) + 1, y = new Array(p), S = ar(s, y, 0, y.length);
      return y.length = S, y;
    }, Wr = () => {
      var _a4;
      if (!Hn.length) {
        var s = null;
        if (o) {
          var a = 256, u = Buffer.alloc(a), p = 0, y = process.stdin.fd;
          try {
            p = v.readSync(y, u, 0, a);
          } catch (S) {
            if (S.toString().includes("EOF")) p = 0;
            else throw S;
          }
          p > 0 && (s = u.slice(0, p).toString("utf-8"));
        } else ((_a4 = globalThis.window) == null ? void 0 : _a4.prompt) && (s = window.prompt("Input: "), s !== null && (s += `
`));
        if (!s) return null;
        Hn = _r(s);
      }
      return Hn.shift();
    }, yn = {
      ttys: [],
      init() {
      },
      shutdown() {
      },
      register(s, a) {
        yn.ttys[s] = {
          input: [],
          output: [],
          ops: a
        }, m.registerDevice(s, yn.stream_ops);
      },
      stream_ops: {
        open(s) {
          var a = yn.ttys[s.node.rdev];
          if (!a) throw new m.ErrnoError(43);
          s.tty = a, s.seekable = false;
        },
        close(s) {
          s.tty.ops.fsync(s.tty);
        },
        fsync(s) {
          s.tty.ops.fsync(s.tty);
        },
        read(s, a, u, p, y) {
          if (!s.tty || !s.tty.ops.get_char) throw new m.ErrnoError(60);
          for (var S = 0, E = 0; E < p; E++) {
            var I;
            try {
              I = s.tty.ops.get_char(s.tty);
            } catch {
              throw new m.ErrnoError(29);
            }
            if (I === void 0 && S === 0) throw new m.ErrnoError(6);
            if (I == null) break;
            S++, a[u + E] = I;
          }
          return S && (s.node.atime = Date.now()), S;
        },
        write(s, a, u, p, y) {
          if (!s.tty || !s.tty.ops.put_char) throw new m.ErrnoError(60);
          try {
            for (var S = 0; S < p; S++) s.tty.ops.put_char(s.tty, a[u + S]);
          } catch {
            throw new m.ErrnoError(29);
          }
          return p && (s.node.mtime = s.node.ctime = Date.now()), S;
        }
      },
      default_tty_ops: {
        get_char(s) {
          return Wr();
        },
        put_char(s, a) {
          a === null || a === 10 ? (k(Wt(s.output)), s.output = []) : a != 0 && s.output.push(a);
        },
        fsync(s) {
          var _a4;
          ((_a4 = s.output) == null ? void 0 : _a4.length) > 0 && (k(Wt(s.output)), s.output = []);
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
          a === null || a === 10 ? (M(Wt(s.output)), s.output = []) : a != 0 && s.output.push(a);
        },
        fsync(s) {
          var _a4;
          ((_a4 = s.output) == null ? void 0 : _a4.length) > 0 && (M(Wt(s.output)), s.output = []);
        }
      }
    }, lr = (s) => {
      X("internal error: mmapAlloc called but `emscripten_builtin_memalign` native symbol not exported");
    }, Ue = {
      ops_table: null,
      mount(s) {
        return Ue.createNode(null, "/", 16895, 0);
      },
      createNode(s, a, u, p) {
        if (m.isBlkdev(u) || m.isFIFO(u)) throw new m.ErrnoError(63);
        Ue.ops_table || (Ue.ops_table = {
          dir: {
            node: {
              getattr: Ue.node_ops.getattr,
              setattr: Ue.node_ops.setattr,
              lookup: Ue.node_ops.lookup,
              mknod: Ue.node_ops.mknod,
              rename: Ue.node_ops.rename,
              unlink: Ue.node_ops.unlink,
              rmdir: Ue.node_ops.rmdir,
              readdir: Ue.node_ops.readdir,
              symlink: Ue.node_ops.symlink
            },
            stream: {
              llseek: Ue.stream_ops.llseek
            }
          },
          file: {
            node: {
              getattr: Ue.node_ops.getattr,
              setattr: Ue.node_ops.setattr
            },
            stream: {
              llseek: Ue.stream_ops.llseek,
              read: Ue.stream_ops.read,
              write: Ue.stream_ops.write,
              mmap: Ue.stream_ops.mmap,
              msync: Ue.stream_ops.msync
            }
          },
          link: {
            node: {
              getattr: Ue.node_ops.getattr,
              setattr: Ue.node_ops.setattr,
              readlink: Ue.node_ops.readlink
            },
            stream: {}
          },
          chrdev: {
            node: {
              getattr: Ue.node_ops.getattr,
              setattr: Ue.node_ops.setattr
            },
            stream: m.chrdev_stream_ops
          }
        });
        var y = m.createNode(s, a, u, p);
        return m.isDir(y.mode) ? (y.node_ops = Ue.ops_table.dir.node, y.stream_ops = Ue.ops_table.dir.stream, y.contents = {}) : m.isFile(y.mode) ? (y.node_ops = Ue.ops_table.file.node, y.stream_ops = Ue.ops_table.file.stream, y.usedBytes = 0, y.contents = Ue.emptyFileContents ?? (Ue.emptyFileContents = new Uint8Array(0))) : m.isLink(y.mode) ? (y.node_ops = Ue.ops_table.link.node, y.stream_ops = Ue.ops_table.link.stream) : m.isChrdev(y.mode) && (y.node_ops = Ue.ops_table.chrdev.node, y.stream_ops = Ue.ops_table.chrdev.stream), y.atime = y.mtime = y.ctime = Date.now(), s && (s.contents[a] = y, s.atime = s.mtime = s.ctime = y.atime), y;
      },
      getFileDataAsTypedArray(s) {
        return P(m.isFile(s.mode), "getFileDataAsTypedArray called on non-file"), s.contents.subarray(0, s.usedBytes);
      },
      expandFileStorage(s, a) {
        var u = s.contents.length;
        if (!(u >= a)) {
          var p = 1024 * 1024;
          a = Math.max(a, u * (u < p ? 2 : 1.125) >>> 0), u && (a = Math.max(a, 256));
          var y = Ue.getFileDataAsTypedArray(s);
          s.contents = new Uint8Array(a), s.contents.set(y);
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
          a.size !== void 0 && Ue.resizeFileStorage(s, a.size);
        },
        lookup(s, a) {
          throw new m.ErrnoError(44);
        },
        mknod(s, a, u, p) {
          return Ue.createNode(s, a, u, p);
        },
        rename(s, a, u) {
          var p;
          try {
            p = m.lookupNode(a, u);
          } catch {
          }
          if (p) {
            if (m.isDir(s.mode)) for (var y in p.contents) throw new m.ErrnoError(55);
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
          var p = Ue.createNode(s, a, 41471, 0);
          return p.link = u, p;
        },
        readlink(s) {
          if (!m.isLink(s.mode)) throw new m.ErrnoError(28);
          return s.link;
        }
      },
      stream_ops: {
        read(s, a, u, p, y) {
          var S = s.node.contents;
          if (y >= s.node.usedBytes) return 0;
          var E = Math.min(s.node.usedBytes - y, p);
          return P(E >= 0), a.set(S.subarray(y, y + E), u), E;
        },
        write(s, a, u, p, y, S) {
          if (P(a.subarray, "FS.write expects a TypedArray"), a.buffer === be.buffer && (S = false), !p) return 0;
          var E = s.node;
          return E.mtime = E.ctime = Date.now(), S ? (P(y === 0, "canOwn must imply no weird position inside the file"), E.contents = a.subarray(u, u + p), E.usedBytes = p) : E.usedBytes === 0 && y === 0 ? (E.contents = a.slice(u, u + p), E.usedBytes = p) : (Ue.expandFileStorage(E, y + p), E.contents.set(a.subarray(u, u + p), y), E.usedBytes = Math.max(E.usedBytes, y + p)), p;
        },
        llseek(s, a, u) {
          var p = a;
          if (u === 1 ? p += s.position : u === 2 && m.isFile(s.node.mode) && (p += s.node.usedBytes), p < 0) throw new m.ErrnoError(28);
          return p;
        },
        mmap(s, a, u, p, y) {
          if (!m.isFile(s.node.mode)) throw new m.ErrnoError(43);
          var S, E, I = s.node.contents;
          if (!(y & 2) && I.buffer === be.buffer) E = false, S = I.byteOffset;
          else {
            if (E = true, S = lr(), !S) throw new m.ErrnoError(48);
            I && ((u > 0 || u + a < I.length) && (I.subarray ? I = I.subarray(u, u + a) : I = Array.prototype.slice.call(I, u, u + a)), be.set(I, S));
          }
          return {
            ptr: S,
            allocated: E
          };
        },
        msync(s, a, u, p, y) {
          return Ue.stream_ops.write(s, a, 0, p, u, false), 0;
        }
      }
    }, zr = (s) => {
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
    }, Hr = (s) => (typeof s == "string" && (s = _r(s)), s.subarray || (s = new Uint8Array(s)), s), kr = (s, a) => {
      var u = 0;
      return s && (u |= 365), a && (u |= 146), u;
    }, U = (s) => pn(Rl(s)), q = {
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
    }, Te = async (s) => {
      var a = await _(s);
      return P(a, `Loading data file "${s}" failed (no arrayBuffer).`), new Uint8Array(a);
    }, Fe = (...s) => m.createDataFile(...s), ze = (s) => {
      for (var a = s; ; ) {
        if (!et[s]) return s;
        s = a + Math.random();
      }
    }, Pe = 0, rt = null, et = {}, kt = null, qt = (s) => {
      var _a4;
      if (Pe--, (_a4 = t.monitorRunDependencies) == null ? void 0 : _a4.call(t, Pe), P(s, "removeRunDependency requires an ID"), P(et[s]), delete et[s], Pe == 0 && (kt !== null && (clearInterval(kt), kt = null), rt)) {
        var a = rt;
        rt = null, a();
      }
    }, en = (s) => {
      var _a4, _b3;
      Pe++, (_a4 = t.monitorRunDependencies) == null ? void 0 : _a4.call(t, Pe), P(s, "addRunDependency requires an ID"), P(!et[s]), et[s] = 1, kt === null && globalThis.setInterval && (kt = setInterval(() => {
        if (B) {
          clearInterval(kt), kt = null;
          return;
        }
        var a = false;
        for (var u in et) a || (a = true, M("still waiting on run dependencies:")), M(`dependency: ${u}`);
        a && M("(end of list)");
      }, 1e4), (_b3 = kt.unref) == null ? void 0 : _b3.call(kt));
    }, kn = [], Ct = async (s, a) => {
      typeof Browser < "u" && Browser.init();
      for (var u of kn) if (u.canHandle(a)) return P(u.handle.constructor.name === "AsyncFunction", "Filesystem plugin handlers must be async functions (See #24914)"), u.handle(s, a);
      return s;
    }, Ut = async (s, a, u, p, y, S, E, I) => {
      var D = a ? vn.resolve(Je.join2(s, a)) : s, J = ze(`cp ${D}`);
      en(J);
      try {
        var de = u;
        typeof u == "string" && (de = await Te(u)), de = await Ct(de, D), I == null ? void 0 : I(), S || Fe(s, a, de, p, y, E);
      } finally {
        qt(J);
      }
    }, Rt = (s, a, u, p, y, S, E, I, D, J) => {
      Ut(s, a, u, p, y, I, D, J).then(S).catch(E);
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
          super(Le ? U(s) : "");
          __publicField(this, "name", "ErrnoError");
          this.errno = s;
          for (var a in q) if (q[a] === s) {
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
        a.follow_mount ?? (a.follow_mount = true), Je.isAbs(s) || (s = m.cwd() + "/" + s);
        e: for (var u = 0; u < 40; u++) {
          for (var p = s.split("/").filter((J) => !!J), y = m.root, S = "/", E = 0; E < p.length; E++) {
            var I = E === p.length - 1;
            if (I && a.parent) break;
            if (p[E] !== ".") {
              if (p[E] === "..") {
                if (S = Je.dirname(S), m.isRoot(y)) {
                  s = S + "/" + p.slice(E + 1).join("/"), u--;
                  continue e;
                } else y = y.parent;
                continue;
              }
              S = Je.join2(S, p[E]);
              try {
                y = m.lookupNode(y, p[E]);
              } catch (J) {
                if ((J == null ? void 0 : J.errno) === 44 && I && a.noent_okay) return {
                  path: S
                };
                throw J;
              }
              if (m.isMountpoint(y) && (!I || a.follow_mount) && (y = y.mounted.root), m.isLink(y.mode) && (!I || a.follow)) {
                if (!y.node_ops.readlink) throw new m.ErrnoError(52);
                var D = y.node_ops.readlink(y);
                Je.isAbs(D) || (D = Je.dirname(S) + "/" + D), s = D + "/" + p.slice(E + 1).join("/");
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
        for (var p = m.hashName(s.id, a), y = m.nameTable[p]; y; y = y.name_next) {
          var S = y.name;
          if (y.parent.id === s.id && S === a) return y;
        }
        return m.lookup(s, a);
      },
      createNode(s, a, u, p) {
        P(typeof s == "object");
        var y = new m.FSNode(s, a, u, p);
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
        return P(a >= -1), s = Object.assign(new m.FSStream(), s), a == -1 && (a = m.nextfd()), s.fd = a, m.streams[a] = s, s;
      },
      closeStream(s) {
        m.streams[s] = null;
      },
      dupStream(s, a = -1) {
        var _a4, _b3;
        var u = m.createStream(s, a);
        return (_b3 = (_a4 = u.stream_ops) == null ? void 0 : _a4.dup) == null ? void 0 : _b3.call(_a4, u), u;
      },
      doSetAttr(s, a, u) {
        var p = s == null ? void 0 : s.stream_ops.setattr, y = p ? s : a;
        p ?? (p = a.node_ops.setattr), m.checkOpExists(p, 63), p(y, u);
      },
      chrdev_stream_ops: {
        open(s) {
          var _a4, _b3;
          var a = m.getDevice(s.node.rdev);
          s.stream_ops = a.stream_ops, (_b3 = (_a4 = s.stream_ops).open) == null ? void 0 : _b3.call(_a4, s);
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
        typeof s == "function" && (a = s, s = false), m.syncFSRequests++, m.syncFSRequests > 1 && M(`warning: ${m.syncFSRequests} FS.syncfs operations in flight at once, probably just doing extra work`);
        var u = m.getMounts(m.root.mount), p = 0;
        function y(I) {
          return P(m.syncFSRequests > 0), m.syncFSRequests--, a(I);
        }
        function S(I) {
          if (I) return S.errored ? void 0 : (S.errored = true, y(I));
          ++p >= u.length && y(null);
        }
        for (var E of u) E.type.syncfs ? E.type.syncfs(E, s, S) : S(null);
      },
      mount(s, a, u) {
        if (typeof s == "string") throw s;
        var p = u === "/", y = !u, S;
        if (p && m.root) throw new m.ErrnoError(10);
        if (!p && !y) {
          var E = m.lookupPath(u, {
            follow_mount: false
          });
          if (u = E.path, S = E.node, m.isMountpoint(S)) throw new m.ErrnoError(10);
          if (!m.isDir(S.mode)) throw new m.ErrnoError(54);
        }
        var I = {
          type: s,
          opts: a,
          mountpoint: u,
          mounts: []
        }, D = s.mount(I);
        return D.mount = I, I.root = D, p ? m.root = D : S && (S.mounted = I, S.mount && S.mount.mounts.push(I)), D;
      },
      unmount(s) {
        var a = m.lookupPath(s, {
          follow_mount: false
        });
        if (!m.isMountpoint(a.node)) throw new m.ErrnoError(28);
        var u = a.node, p = u.mounted, y = m.getMounts(p);
        for (var [S, E] of Object.entries(m.nameTable)) for (; E; ) {
          var I = E.name_next;
          y.includes(E.mount) && m.destroyNode(E), E = I;
        }
        u.mounted = null;
        var D = u.mount.mounts.indexOf(p);
        P(D !== -1), u.mount.mounts.splice(D, 1);
      },
      lookup(s, a) {
        return s.node_ops.lookup(s, a);
      },
      mknod(s, a, u) {
        var p = m.lookupPath(s, {
          parent: true
        }), y = p.node, S = Je.basename(s);
        if (!S) throw new m.ErrnoError(28);
        if (S === "." || S === "..") throw new m.ErrnoError(20);
        var E = m.mayCreate(y, S);
        if (E) throw new m.ErrnoError(E);
        if (!y.node_ops.mknod) throw new m.ErrnoError(63);
        return y.node_ops.mknod(y, S, a, u);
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
        for (var y of u) if (y) {
          (p || Je.isAbs(s)) && (p += "/"), p += y;
          try {
            m.mkdir(p, a);
          } catch (S) {
            if (S.errno != 20) throw S;
          }
        }
      },
      mkdev(s, a, u) {
        return typeof u > "u" && (u = a, a = 438), a |= 8192, m.mknod(s, a, u);
      },
      symlink(s, a) {
        if (!vn.resolve(s)) throw new m.ErrnoError(44);
        var u = m.lookupPath(a, {
          parent: true
        }), p = u.node;
        if (!p) throw new m.ErrnoError(44);
        var y = Je.basename(a), S = m.mayCreate(p, y);
        if (S) throw new m.ErrnoError(S);
        if (!p.node_ops.symlink) throw new m.ErrnoError(63);
        return p.node_ops.symlink(p, y, s);
      },
      rename(s, a) {
        var u = Je.dirname(s), p = Je.dirname(a), y = Je.basename(s), S = Je.basename(a), E, I, D;
        if (E = m.lookupPath(s, {
          parent: true
        }), I = E.node, E = m.lookupPath(a, {
          parent: true
        }), D = E.node, !I || !D) throw new m.ErrnoError(44);
        if (I.mount !== D.mount) throw new m.ErrnoError(75);
        var J = m.lookupNode(I, y), de = vn.relative(s, p);
        if (de.charAt(0) !== ".") throw new m.ErrnoError(28);
        if (de = vn.relative(a, u), de.charAt(0) !== ".") throw new m.ErrnoError(55);
        var xe;
        try {
          xe = m.lookupNode(D, S);
        } catch {
        }
        if (J !== xe) {
          var _e2 = m.isDir(J.mode), he = m.mayDelete(I, y, _e2);
          if (he) throw new m.ErrnoError(he);
          if (he = xe ? m.mayDelete(D, S, _e2) : m.mayCreate(D, S), he) throw new m.ErrnoError(he);
          if (!I.node_ops.rename) throw new m.ErrnoError(63);
          if (m.isMountpoint(J) || xe && m.isMountpoint(xe)) throw new m.ErrnoError(10);
          if (D !== I && (he = m.nodePermissions(I, "w"), he)) throw new m.ErrnoError(he);
          m.hashRemoveNode(J);
          try {
            I.node_ops.rename(J, D, S), J.parent = D;
          } catch (Ne) {
            throw Ne;
          } finally {
            m.hashAddNode(J);
          }
        }
      },
      rmdir(s) {
        var a = m.lookupPath(s, {
          parent: true
        }), u = a.node, p = Je.basename(s), y = m.lookupNode(u, p), S = m.mayDelete(u, p, true);
        if (S) throw new m.ErrnoError(S);
        if (!u.node_ops.rmdir) throw new m.ErrnoError(63);
        if (m.isMountpoint(y)) throw new m.ErrnoError(10);
        u.node_ops.rmdir(u, p), m.destroyNode(y);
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
        var p = Je.basename(s), y = m.lookupNode(u, p), S = m.mayDelete(u, p, false);
        if (S) throw new m.ErrnoError(S);
        if (!u.node_ops.unlink) throw new m.ErrnoError(63);
        if (m.isMountpoint(y)) throw new m.ErrnoError(10);
        u.node_ops.unlink(u, p), m.destroyNode(y);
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
        }), p = u.node, y = m.checkOpExists(p.node_ops.getattr, 63);
        return y(p);
      },
      fstat(s) {
        var a = m.getStreamChecked(s), u = a.node, p = a.stream_ops.getattr, y = p ? a : u;
        return p ?? (p = u.node_ops.getattr), m.checkOpExists(p, 63), p(y);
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
          var y = m.lookupPath(s, {
            follow: !u
          });
          p = y.node;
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
        var y;
        if (typeof s == "string") {
          var S = m.lookupPath(s, {
            follow: !p
          });
          y = S.node;
        } else y = s;
        m.doChown(null, y, p);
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
        }), y = p.node, S = m.checkOpExists(y.node_ops.setattr, 63);
        S(y, {
          atime: a,
          mtime: u
        });
      },
      open(s, a, u = 438) {
        if (s === "") throw new m.ErrnoError(44);
        a = zr(a), a & 64 ? u = u & 4095 | 32768 : u = 0;
        var p, y;
        if (typeof s == "object") p = s;
        else {
          y = s.endsWith("/");
          var S = m.lookupPath(s, {
            follow: !(a & 131072),
            noent_okay: true
          });
          p = S.node, s = S.path;
        }
        var E = false;
        if (a & 64) if (p) {
          if (a & 128) throw new m.ErrnoError(20);
        } else {
          if (y) throw new m.ErrnoError(31);
          p = m.mknod(s, u | 511, 0), E = true;
        }
        if (!p) throw new m.ErrnoError(44);
        if (m.isChrdev(p.mode) && (a &= -513), a & 65536 && !m.isDir(p.mode)) throw new m.ErrnoError(54);
        if (!E) {
          var I = m.mayOpen(p, a);
          if (I) throw new m.ErrnoError(I);
        }
        a & 512 && !E && m.truncate(p, 0), a &= -131713;
        var D = m.createStream({
          node: p,
          path: m.getPath(p),
          flags: a,
          seekable: true,
          position: 0,
          stream_ops: p.stream_ops,
          ungotten: [],
          error: false
        });
        return D.stream_ops.open && D.stream_ops.open(D), E && m.chmod(p, u & 511), D;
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
      read(s, a, u, p, y) {
        if (P(u >= 0), p < 0 || y < 0) throw new m.ErrnoError(28);
        if (m.isClosed(s)) throw new m.ErrnoError(8);
        if ((s.flags & 2097155) === 1) throw new m.ErrnoError(8);
        if (m.isDir(s.node.mode)) throw new m.ErrnoError(31);
        if (!s.stream_ops.read) throw new m.ErrnoError(28);
        var S = typeof y < "u";
        if (!S) y = s.position;
        else if (!s.seekable) throw new m.ErrnoError(70);
        var E = s.stream_ops.read(s, a, u, p, y);
        return S || (s.position += E), E;
      },
      write(s, a, u, p, y, S) {
        if (P(u >= 0), P(a.subarray, "FS.write expects a TypedArray"), p < 0 || y < 0) throw new m.ErrnoError(28);
        if (m.isClosed(s)) throw new m.ErrnoError(8);
        if (!(s.flags & 2097155)) throw new m.ErrnoError(8);
        if (m.isDir(s.node.mode)) throw new m.ErrnoError(31);
        if (!s.stream_ops.write) throw new m.ErrnoError(28);
        s.seekable && s.flags & 1024 && m.llseek(s, 0, 2);
        var E = typeof y < "u";
        if (!E) y = s.position;
        else if (!s.seekable) throw new m.ErrnoError(70);
        var I = s.stream_ops.write(s, a, u, p, y, S);
        return E || (s.position += I), I;
      },
      mmap(s, a, u, p, y) {
        if (p & 2 && !(y & 2) && (s.flags & 2097155) !== 2) throw new m.ErrnoError(2);
        if ((s.flags & 2097155) === 1) throw new m.ErrnoError(2);
        if (!s.stream_ops.mmap) throw new m.ErrnoError(43);
        if (!a) throw new m.ErrnoError(28);
        return s.stream_ops.mmap(s, a, u, p, y);
      },
      msync(s, a, u, p, y) {
        return P(u >= 0), s.stream_ops.msync ? s.stream_ops.msync(s, a, u, p, y) : 0;
      },
      ioctl(s, a, u) {
        if (!s.stream_ops.ioctl) throw new m.ErrnoError(59);
        return s.stream_ops.ioctl(s, a, u);
      },
      readFile(s, a = {}) {
        a.flags = a.flags || 0, a.encoding = a.encoding || "binary", a.encoding !== "utf8" && a.encoding !== "binary" && X(`Invalid encoding type "${a.encoding}"`);
        var u = m.open(s, a.flags), p = m.stat(s), y = p.size, S = new Uint8Array(y);
        return m.read(u, S, 0, y, 0), a.encoding === "utf8" && (S = Wt(S)), m.close(u), S;
      },
      writeFile(s, a, u = {}) {
        u.flags = u.flags || 577;
        var p = m.open(s, u.flags, u.mode);
        a = Hr(a), m.write(p, a, 0, a.byteLength, void 0, u.canOwn), m.close(p);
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
          write: (p, y, S, E, I) => E,
          llseek: () => 0
        }), m.mkdev("/dev/null", m.makedev(1, 3)), yn.register(m.makedev(5, 0), yn.default_tty_ops), yn.register(m.makedev(6, 0), yn.default_tty1_ops), m.mkdev("/dev/tty", m.makedev(5, 0)), m.mkdev("/dev/tty1", m.makedev(6, 0));
        var s = new Uint8Array(1024), a = 0, u = () => (a === 0 && (Rn(s), a = s.byteLength), s[--a]);
        m.createDevice("/dev", "random", u), m.createDevice("/dev", "urandom", u), m.mkdir("/dev/shm"), m.mkdir("/dev/shm/tmp");
      },
      createSpecialDirectories() {
        m.mkdir("/proc");
        var s = m.mkdir("/proc/self");
        m.mkdir("/proc/self/fd"), m.mount({
          mount() {
            var a = m.createNode(s, "fd", 16895, 73);
            return a.stream_ops = {
              llseek: Ue.stream_ops.llseek
            }, a.node_ops = {
              lookup(u, p) {
                var y = +p, S = m.getStreamChecked(y), E = {
                  parent: null,
                  mount: {
                    mountpoint: "fake"
                  },
                  node_ops: {
                    readlink: () => S.path
                  },
                  id: y + 1
                };
                return E.parent = E, E;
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
        var p = m.open("/dev/stdin", 0), y = m.open("/dev/stdout", 1), S = m.open("/dev/stderr", 1);
        P(p.fd === 0, `invalid handle for stdin (${p.fd})`), P(y.fd === 1, `invalid handle for stdout (${y.fd})`), P(S.fd === 2, `invalid handle for stderr (${S.fd})`);
      },
      staticInit() {
        m.nameTable = new Array(4096), m.mount(Ue, {}, "/"), m.createDefaultDirectories(), m.createDefaultDevices(), m.createSpecialDirectories(), m.filesystems = {
          MEMFS: Ue
        };
      },
      init(s, a, u) {
        P(!m.initialized, "FS.init was previously called. If you want to initialize later with custom parameters, remove any earlier calls (note that one is automatically added to the generated code)"), m.initialized = true, s ?? (s = t.stdin), a ?? (a = t.stdout), u ?? (u = t.stderr), m.createStandardStreams(s, a, u);
      },
      quit() {
        m.initialized = false, bo(0);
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
          p.parentExists = true, p.parentPath = u.path, p.parentObject = u.node, p.name = Je.basename(s), u = m.lookupPath(s, {
            follow: !a
          }), p.exists = true, p.path = u.path, p.object = u.node, p.name = u.node.name, p.isRoot = u.path === "/";
        } catch (y) {
          p.error = y.errno;
        }
        return p;
      },
      createPath(s, a, u, p) {
        s = typeof s == "string" ? s : m.getPath(s);
        for (var y = a.split("/").reverse(); y.length; ) {
          var S = y.pop();
          if (S) {
            var E = Je.join2(s, S);
            try {
              m.mkdir(E);
            } catch (I) {
              if (I.errno != 20) throw I;
            }
            s = E;
          }
        }
        return E;
      },
      createFile(s, a, u, p, y) {
        var S = Je.join2(typeof s == "string" ? s : m.getPath(s), a), E = kr(p, y);
        return m.create(S, E);
      },
      createDataFile(s, a, u, p, y, S) {
        var E = a;
        s && (s = typeof s == "string" ? s : m.getPath(s), E = a ? Je.join2(s, a) : s);
        var I = kr(p, y), D = m.create(E, I);
        if (u) {
          u = Hr(u), m.chmod(D, I | 146);
          var J = m.open(D, 577);
          m.write(J, u, 0, u.length, 0, S), m.close(J), m.chmod(D, I);
        }
      },
      createDevice(s, a, u, p) {
        var _a4;
        var y = Je.join2(typeof s == "string" ? s : m.getPath(s), a), S = kr(!!u, !!p);
        (_a4 = m.createDevice).major ?? (_a4.major = 64);
        var E = m.makedev(m.createDevice.major++, 0);
        return m.registerDevice(E, {
          open(I) {
            I.seekable = false;
          },
          close(I) {
            var _a5;
            ((_a5 = p == null ? void 0 : p.buffer) == null ? void 0 : _a5.length) && p(10);
          },
          read(I, D, J, de, xe) {
            for (var _e2 = 0, he = 0; he < de; he++) {
              var Ne;
              try {
                Ne = u();
              } catch {
                throw new m.ErrnoError(29);
              }
              if (Ne === void 0 && _e2 === 0) throw new m.ErrnoError(6);
              if (Ne == null) break;
              _e2++, D[J + he] = Ne;
            }
            return _e2 && (I.node.atime = Date.now()), _e2;
          },
          write(I, D, J, de, xe) {
            for (var _e2 = 0; _e2 < de; _e2++) try {
              p(D[J + _e2]);
            } catch {
              throw new m.ErrnoError(29);
            }
            return de && (I.node.mtime = I.node.ctime = Date.now()), _e2;
          }
        }), m.mkdev(y, S, E);
      },
      forceLoadFile(s) {
        if (s.isDevice || s.isFolder || s.link || s.contents) return true;
        if (globalThis.XMLHttpRequest) X("Lazy loading should have been performed (contents set) in createLazyFile, but it was not. Lazy loading only works in web workers. Use --embed-file or --preload-file in emcc on the main thread.");
        else try {
          s.contents = x(s.url);
        } catch {
          throw new m.ErrnoError(29);
        }
      },
      createLazyFile(s, a, u, p, y) {
        class S {
          constructor() {
            __publicField(this, "lengthKnown", false);
            __publicField(this, "chunks", []);
          }
          get(_e2) {
            if (!(_e2 > this.length - 1 || _e2 < 0)) {
              var he = _e2 % this.chunkSize, Ne = _e2 / this.chunkSize | 0;
              return this.getter(Ne)[he];
            }
          }
          setDataGetter(_e2) {
            this.getter = _e2;
          }
          cacheLength() {
            var _e2 = new XMLHttpRequest();
            _e2.open("HEAD", u, false), _e2.send(null), _e2.status >= 200 && _e2.status < 300 || _e2.status === 304 || X("Couldn't load " + u + ". Status: " + _e2.status);
            var he = Number(_e2.getResponseHeader("Content-length")), Ne, qe = (Ne = _e2.getResponseHeader("Accept-Ranges")) && Ne === "bytes", st = (Ne = _e2.getResponseHeader("Content-Encoding")) && Ne === "gzip", nt = 1024 * 1024;
            qe || (nt = he);
            var ut = (Ht, on) => {
              Ht > on && X("invalid range (" + Ht + ", " + on + ") or no bytes requested!"), on > he - 1 && X("only " + he + " bytes available! programmer error!");
              var Et = new XMLHttpRequest();
              return Et.open("GET", u, false), he !== nt && Et.setRequestHeader("Range", "bytes=" + Ht + "-" + on), Et.responseType = "arraybuffer", Et.overrideMimeType && Et.overrideMimeType("text/plain; charset=x-user-defined"), Et.send(null), Et.status >= 200 && Et.status < 300 || Et.status === 304 || X("Couldn't load " + u + ". Status: " + Et.status), Et.response !== void 0 ? new Uint8Array(Et.response || []) : _r(Et.responseText || "");
            }, xt = this;
            xt.setDataGetter((Ht) => {
              var on = Ht * nt, Et = (Ht + 1) * nt - 1;
              return Et = Math.min(Et, he - 1), typeof xt.chunks[Ht] > "u" && (xt.chunks[Ht] = ut(on, Et)), typeof xt.chunks[Ht] > "u" && X("doXHR failed!"), xt.chunks[Ht];
            }), (st || !he) && (nt = he = 1, he = this.getter(0).length, nt = he, k("LazyFiles on gzip forces download of the whole file when length is accessed")), this._length = he, this._chunkSize = nt, this.lengthKnown = true;
          }
          get length() {
            return this.lengthKnown || this.cacheLength(), this._length;
          }
          get chunkSize() {
            return this.lengthKnown || this.cacheLength(), this._chunkSize;
          }
        }
        if (globalThis.XMLHttpRequest) {
          i || X("Cannot do synchronous binary XHRs outside webworkers in modern browsers. Use --embed-file or --preload-file in emcc");
          var E = new S(), I = {
            isDevice: false,
            contents: E
          };
        } else var I = {
          isDevice: false,
          url: u
        };
        var D = m.createFile(s, a, I, p, y);
        I.contents ? D.contents = I.contents : I.url && (D.contents = null, D.url = I.url), Object.defineProperties(D, {
          usedBytes: {
            get: function() {
              return this.contents.length;
            }
          }
        });
        var J = {};
        for (const [xe, _e2] of Object.entries(D.stream_ops)) J[xe] = (...he) => (m.forceLoadFile(D), _e2(...he));
        function de(xe, _e2, he, Ne, qe) {
          var st = xe.node.contents;
          if (qe >= st.length) return 0;
          var nt = Math.min(st.length - qe, Ne);
          if (P(nt >= 0), st.slice) for (var ut = 0; ut < nt; ut++) _e2[he + ut] = st[qe + ut];
          else for (var ut = 0; ut < nt; ut++) _e2[he + ut] = st.get(qe + ut);
          return nt;
        }
        return J.read = (xe, _e2, he, Ne, qe) => (m.forceLoadFile(D), de(xe, _e2, he, Ne, qe)), J.mmap = (xe, _e2, he, Ne, qe) => {
          m.forceLoadFile(D);
          var st = lr();
          if (!st) throw new m.ErrnoError(48);
          return de(xe, be, st, _e2, he), {
            ptr: st,
            allocated: true
          };
        }, D.stream_ops = J, D;
      }
    }, Ft = {
      calculateAt(s, a, u) {
        if (Je.isAbs(a)) return a;
        var p;
        if (s === -100) p = m.cwd();
        else {
          var y = Ft.getStreamFromFD(s);
          p = y.path;
        }
        if (a.length == 0) {
          if (!u) throw new m.ErrnoError(44);
          return p;
        }
        return p + "/" + a;
      },
      writeStat(s, a) {
        me[s >> 2] = a.dev, me[s + 4 >> 2] = a.mode, me[s + 8 >> 2] = a.nlink, me[s + 12 >> 2] = a.uid, me[s + 16 >> 2] = a.gid, me[s + 20 >> 2] = a.rdev, re[s + 24 >> 3] = BigInt(a.size), G[s + 32 >> 2] = 4096, G[s + 36 >> 2] = a.blocks;
        var u = a.atime.getTime(), p = a.mtime.getTime(), y = a.ctime.getTime();
        return re[s + 40 >> 3] = BigInt(Math.floor(u / 1e3)), me[s + 48 >> 2] = u % 1e3 * 1e3 * 1e3, re[s + 56 >> 3] = BigInt(Math.floor(p / 1e3)), me[s + 64 >> 2] = p % 1e3 * 1e3 * 1e3, re[s + 72 >> 3] = BigInt(Math.floor(y / 1e3)), me[s + 80 >> 2] = y % 1e3 * 1e3 * 1e3, re[s + 88 >> 3] = BigInt(a.ino), 0;
      },
      writeStatFs(s, a) {
        me[s + 4 >> 2] = a.bsize, me[s + 60 >> 2] = a.bsize, re[s + 8 >> 3] = BigInt(a.blocks), re[s + 16 >> 3] = BigInt(a.bfree), re[s + 24 >> 3] = BigInt(a.bavail), re[s + 32 >> 3] = BigInt(a.files), re[s + 40 >> 3] = BigInt(a.ffree), me[s + 48 >> 2] = a.fsid, me[s + 64 >> 2] = a.flags, me[s + 56 >> 2] = a.namelen;
      },
      doMsync(s, a, u, p, y) {
        if (!m.isFile(a.node.mode)) throw new m.ErrnoError(43);
        if (p & 2) return 0;
        var S = Mt.slice(s, s + u);
        m.msync(a, S, y, u, p);
      },
      getStreamFromFD(s) {
        var a = m.getStreamChecked(s);
        return a;
      },
      varargs: void 0,
      getStr(s) {
        var a = pn(s);
        return a;
      }
    };
    function xr(s, a, u) {
      Ft.varargs = u;
      try {
        var p = Ft.getStreamFromFD(s);
        switch (a) {
          case 0: {
            var y = Mn();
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
            var y = Mn();
            return p.flags |= y, 0;
          }
          case 12: {
            var y = _n(), E = 0;
            return De[y + E >> 1] = 2, 0;
          }
          case 13:
          case 14:
            return 0;
        }
        return -28;
      } catch (I) {
        if (typeof m > "u" || I.name !== "ErrnoError") throw I;
        return -I.errno;
      }
    }
    function Vr(s, a, u) {
      Ft.varargs = u;
      try {
        var p = Ft.getStreamFromFD(s);
        switch (a) {
          case 21509:
            return p.tty ? 0 : -59;
          case 21505: {
            if (!p.tty) return -59;
            if (p.tty.ops.ioctl_tcgets) {
              var y = p.tty.ops.ioctl_tcgets(p), S = _n();
              G[S >> 2] = y.c_iflag || 0, G[S + 4 >> 2] = y.c_oflag || 0, G[S + 8 >> 2] = y.c_cflag || 0, G[S + 12 >> 2] = y.c_lflag || 0;
              for (var E = 0; E < 32; E++) be[S + E + 17] = y.c_cc[E] || 0;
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
              for (var S = _n(), I = G[S >> 2], D = G[S + 4 >> 2], J = G[S + 8 >> 2], de = G[S + 12 >> 2], xe = [], E = 0; E < 32; E++) xe.push(be[S + E + 17]);
              return p.tty.ops.ioctl_tcsets(p.tty, a, {
                c_iflag: I,
                c_oflag: D,
                c_cflag: J,
                c_lflag: de,
                c_cc: xe
              });
            }
            return 0;
          }
          case 21519: {
            if (!p.tty) return -59;
            var S = _n();
            return G[S >> 2] = 0, 0;
          }
          case 21520:
            return p.tty ? -28 : -59;
          case 21537:
          case 21531: {
            var S = _n();
            return m.ioctl(p, a, S);
          }
          case 21523: {
            if (!p.tty) return -59;
            if (p.tty.ops.ioctl_tiocgwinsz) {
              var _e2 = p.tty.ops.ioctl_tiocgwinsz(p.tty), S = _n();
              De[S >> 1] = _e2[0], De[S + 2 >> 1] = _e2[1];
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
      } catch (he) {
        if (typeof m > "u" || he.name !== "ErrnoError") throw he;
        return -he.errno;
      }
    }
    function sn(s, a, u, p) {
      Ft.varargs = p;
      try {
        a = Ft.getStr(a), a = Ft.calculateAt(s, a);
        var y = p ? Mn() : 0;
        return m.open(a, u, y).fd;
      } catch (S) {
        if (typeof m > "u" || S.name !== "ErrnoError") throw S;
        return -S.errno;
      }
    }
    var cr = () => X("native code called abort()"), C = (s) => {
      for (var a = ""; ; ) {
        var u = Mt[s++];
        if (!u) return a;
        a += String.fromCharCode(u);
      }
    }, ie = {}, Me = {}, He = {}, it = class extends Error {
      constructor(a) {
        super(a), this.name = "BindingError";
      }
    }, Ae = (s) => {
      throw new it(s);
    };
    function Jt(s, a, u = {}) {
      var p = a.name;
      if (s || Ae(`type "${p}" must have a positive integer typeid pointer`), Me.hasOwnProperty(s)) {
        if (u.ignoreDuplicateRegistrations) return;
        Ae(`Cannot register type '${p}' twice`);
      }
      if (Me[s] = a, delete He[s], ie.hasOwnProperty(s)) {
        var y = ie[s];
        delete ie[s], y.forEach((S) => S());
      }
    }
    function Ve(s, a, u = {}) {
      return Jt(s, a, u);
    }
    var It = (s, a, u) => {
      switch (a) {
        case 1:
          return u ? (p) => be[p] : (p) => Mt[p];
        case 2:
          return u ? (p) => De[p >> 1] : (p) => Ye[p >> 1];
        case 4:
          return u ? (p) => G[p >> 2] : (p) => me[p >> 2];
        case 8:
          return u ? (p) => re[p >> 3] : (p) => Pt[p >> 3];
        default:
          throw new TypeError(`invalid integer width (${a}): ${s}`);
      }
    }, tt = (s) => {
      if (s === null) return "null";
      var a = typeof s;
      return a === "object" || a === "array" || a === "function" ? s.toString() : "" + s;
    }, jt = (s, a, u, p) => {
      if (a < u || a > p) throw new TypeError(`Passing a number "${tt(a)}" from JS side to C/C++ side to an argument of type "${s}", which is outside the valid range [${u}, ${p}]!`);
    }, Oe = (s, a, u, p, y) => {
      a = C(a);
      const S = p === 0n;
      let E = (I) => I;
      if (S) {
        const I = u * 8;
        E = (D) => BigInt.asUintN(I, D), y = E(y);
      }
      Ve(s, {
        name: a,
        fromWireType: E,
        toWireType: (I, D) => {
          if (typeof D == "number") D = BigInt(D);
          else if (typeof D != "bigint") throw new TypeError(`Cannot convert "${tt(D)}" to ${a}`);
          return jt(a, D, p, y), D;
        },
        readValueFromPointer: It(a, u, !S),
        destructorFunction: null
      });
    }, Ee = (s, a, u, p) => {
      a = C(a), Ve(s, {
        name: a,
        fromWireType: function(y) {
          return !!y;
        },
        toWireType: function(y, S) {
          return S ? u : p;
        },
        readValueFromPointer: function(y) {
          return this.fromWireType(Mt[y]);
        },
        destructorFunction: null
      });
    }, $e = (s) => ({
      count: s.count,
      deleteScheduled: s.deleteScheduled,
      preservePointerOnDelete: s.preservePointerOnDelete,
      ptr: s.ptr,
      ptrType: s.ptrType,
      smartPtr: s.smartPtr,
      smartPtrType: s.smartPtrType
    }), vt = (s) => {
      function a(u) {
        return u.$$.ptrType.registeredClass.name;
      }
      Ae(a(s) + " instance already deleted");
    }, zt = false, Tr = (s) => {
    }, In = (s) => {
      s.smartPtr ? s.smartPtrType.rawDestructor(s.smartPtr) : s.ptrType.registeredClass.rawDestructor(s.ptr);
    }, Cn = (s) => {
      s.count.value -= 1;
      var a = s.count.value === 0;
      a && In(s);
    }, Yr = (s, a, u) => {
      if (a === u) return s;
      if (u.baseClass === void 0) return null;
      var p = Yr(s, a, u.baseClass);
      return p === null ? null : u.downcast(p);
    }, ur = {}, Zi = {}, es = (s, a) => {
      for (a === void 0 && Ae("ptr should not be undefined"); s.baseClass; ) a = s.upcast(a), s = s.baseClass;
      return a;
    }, uo = (s, a) => (a = es(s, a), Zi[a]), fo = class extends Error {
      constructor(a) {
        super(a), this.name = "InternalError";
      }
    }, Yn = (s) => {
      throw new fo(s);
    }, qr = (s, a) => {
      (!a.ptrType || !a.ptr) && Yn("makeClassHandle requires ptr and ptrType");
      var u = !!a.smartPtrType, p = !!a.smartPtr;
      return u !== p && Yn("Both smartPtrType and smartPtr must be specified"), a.count = {
        value: 1
      }, _i(Object.create(s, {
        $$: {
          value: a,
          writable: true
        }
      }));
    };
    function ts(s) {
      var a = this.getPointee(s);
      if (!a) return this.destructor(s), null;
      var u = uo(this.registeredClass, a);
      if (u !== void 0) {
        if (u.$$.count.value === 0) return u.$$.ptr = a, u.$$.smartPtr = s, u.clone();
        var p = u.clone();
        return this.destructor(s), p;
      }
      function y() {
        return this.isSmartPointer ? qr(this.registeredClass.instancePrototype, {
          ptrType: this.pointeeType,
          ptr: a,
          smartPtrType: this,
          smartPtr: s
        }) : qr(this.registeredClass.instancePrototype, {
          ptrType: this,
          ptr: s
        });
      }
      var S = this.registeredClass.getActualType(a), E = ur[S];
      if (!E) return y.call(this);
      var I;
      this.isConst ? I = E.constPointerType : I = E.pointerType;
      var D = Yr(a, this.registeredClass, I.registeredClass);
      return D === null ? y.call(this) : this.isSmartPointer ? qr(I.registeredClass.instancePrototype, {
        ptrType: I,
        ptr: D,
        smartPtrType: this,
        smartPtr: s
      }) : qr(I.registeredClass.instancePrototype, {
        ptrType: I,
        ptr: D
      });
    }
    var _i = (s) => globalThis.FinalizationRegistry ? (zt = new FinalizationRegistry((a) => {
      console.warn(a.leakWarning), Cn(a.$$);
    }), _i = (a) => {
      var u = a.$$, p = !!u.smartPtr;
      if (p) {
        var y = {
          $$: u
        }, S = u.ptrType.registeredClass, E = new Error(`Embind found a leaked C++ instance ${S.name} <${Kt(u.ptr)}>.
We'll free it automatically in this case, but this functionality is not reliable across various environments.
Make sure to invoke .delete() manually once you're done with the instance instead.
Originally allocated`);
        "captureStackTrace" in Error && Error.captureStackTrace(E, ts), y.leakWarning = E.stack.replace(/^Error: /, ""), zt.register(a, y, a);
      }
      return a;
    }, Tr = (a) => zt.unregister(a), _i(s)) : (_i = (a) => a, s), Hd = () => {
      let s = ns.prototype;
      Object.assign(s, {
        isAliasOf(u) {
          if (!(this instanceof ns) || !(u instanceof ns)) return false;
          var p = this.$$.ptrType.registeredClass, y = this.$$.ptr;
          u.$$ = u.$$;
          for (var S = u.$$.ptrType.registeredClass, E = u.$$.ptr; p.baseClass; ) y = p.upcast(y), p = p.baseClass;
          for (; S.baseClass; ) E = S.upcast(E), S = S.baseClass;
          return p === S && y === E;
        },
        clone() {
          if (this.$$.ptr || vt(this), this.$$.preservePointerOnDelete) return this.$$.count.value += 1, this;
          var u = _i(Object.create(Object.getPrototypeOf(this), {
            $$: {
              value: $e(this.$$)
            }
          }));
          return u.$$.count.value += 1, u.$$.deleteScheduled = false, u;
        },
        delete() {
          this.$$.ptr || vt(this), this.$$.deleteScheduled && !this.$$.preservePointerOnDelete && Ae("Object already scheduled for deletion"), Tr(this), Cn(this.$$), this.$$.preservePointerOnDelete || (this.$$.smartPtr = void 0, this.$$.ptr = void 0);
        },
        isDeleted() {
          return !this.$$.ptr;
        },
        deleteLater() {
          return this.$$.ptr || vt(this), this.$$.deleteScheduled && !this.$$.preservePointerOnDelete && Ae("Object already scheduled for deletion"), this.$$.deleteScheduled = true, this;
        }
      });
      const a = Symbol.dispose;
      a && (s[a] = s.delete);
    };
    function ns() {
    }
    var rs = (s, a) => Object.defineProperty(a, "name", {
      value: s
    }), gl = (s, a, u) => {
      if (s[a].overloadTable === void 0) {
        var p = s[a];
        s[a] = function(...y) {
          return s[a].overloadTable.hasOwnProperty(y.length) || Ae(`Function '${u}' called with an invalid number of arguments (${y.length}) - expects one of (${s[a].overloadTable})!`), s[a].overloadTable[y.length].apply(this, y);
        }, s[a].overloadTable = [], s[a].overloadTable[p.argCount] = p;
      }
    }, ki = (s, a, u) => {
      t.hasOwnProperty(s) ? ((u === void 0 || t[s].overloadTable !== void 0 && t[s].overloadTable[u] !== void 0) && Ae(`Cannot register public name '${s}' twice`), gl(t, s, s), t[s].overloadTable.hasOwnProperty(u) && Ae(`Cannot register multiple overloads of a function with the same number of arguments (${u})!`), t[s].overloadTable[u] = a) : (t[s] = a, t[s].argCount = u);
    }, Vd = 48, Yd = 57, qd = (s) => {
      P(typeof s == "string"), s = s.replace(/[^a-zA-Z0-9_]/g, "$");
      var a = s.charCodeAt(0);
      return a >= Vd && a <= Yd ? `_${s}` : s;
    };
    function jd(s, a, u, p, y, S, E, I) {
      this.name = s, this.constructor = a, this.instancePrototype = u, this.rawDestructor = p, this.baseClass = y, this.getActualType = S, this.upcast = E, this.downcast = I, this.pureVirtualFunctions = [];
    }
    var is = (s, a, u) => {
      for (; a !== u; ) a.upcast || Ae(`Expected null or instance of ${u.name}, got an instance of ${a.name}`), s = a.upcast(s), a = a.baseClass;
      return s;
    };
    function Gd(s, a) {
      if (a === null) return this.isReference && Ae(`null is not a valid ${this.name}`), 0;
      a.$$ || Ae(`Cannot pass "${tt(a)}" as a ${this.name}`), a.$$.ptr || Ae(`Cannot pass deleted object as a pointer of type ${this.name}`);
      var u = a.$$.ptrType.registeredClass, p = is(a.$$.ptr, u, this.registeredClass);
      return p;
    }
    function Xd(s, a) {
      var u;
      if (a === null) return this.isReference && Ae(`null is not a valid ${this.name}`), this.isSmartPointer ? (u = this.rawConstructor(), s !== null && s.push(this.rawDestructor, u), u) : 0;
      (!a || !a.$$) && Ae(`Cannot pass "${tt(a)}" as a ${this.name}`), a.$$.ptr || Ae(`Cannot pass deleted object as a pointer of type ${this.name}`), !this.isConst && a.$$.ptrType.isConst && Ae(`Cannot convert argument of type ${a.$$.smartPtrType ? a.$$.smartPtrType.name : a.$$.ptrType.name} to parameter type ${this.name}`);
      var p = a.$$.ptrType.registeredClass;
      if (u = is(a.$$.ptr, p, this.registeredClass), this.isSmartPointer) switch (a.$$.smartPtr === void 0 && Ae("Passing raw pointer to smart pointer is illegal"), this.sharingPolicy) {
        case 0:
          a.$$.smartPtrType === this ? u = a.$$.smartPtr : Ae(`Cannot convert argument of type ${a.$$.smartPtrType ? a.$$.smartPtrType.name : a.$$.ptrType.name} to parameter type ${this.name}`);
          break;
        case 1:
          u = a.$$.smartPtr;
          break;
        case 2:
          if (a.$$.smartPtrType === this) u = a.$$.smartPtr;
          else {
            var y = a.clone();
            u = this.rawShare(u, xn.toHandle(() => y.delete())), s !== null && s.push(this.rawDestructor, u);
          }
          break;
        default:
          Ae("Unsupported sharing policy");
      }
      return u;
    }
    function Kd(s, a) {
      if (a === null) return this.isReference && Ae(`null is not a valid ${this.name}`), 0;
      a.$$ || Ae(`Cannot pass "${tt(a)}" as a ${this.name}`), a.$$.ptr || Ae(`Cannot pass deleted object as a pointer of type ${this.name}`), a.$$.ptrType.isConst && Ae(`Cannot convert argument of type ${a.$$.ptrType.name} to parameter type ${this.name}`);
      var u = a.$$.ptrType.registeredClass, p = is(a.$$.ptr, u, this.registeredClass);
      return p;
    }
    function ss(s) {
      return this.fromWireType(me[s >> 2]);
    }
    var Jd = () => {
      Object.assign(os.prototype, {
        getPointee(s) {
          return this.rawGetPointee && (s = this.rawGetPointee(s)), s;
        },
        destructor(s) {
          var _a4;
          (_a4 = this.rawDestructor) == null ? void 0 : _a4.call(this, s);
        },
        readValueFromPointer: ss,
        fromWireType: ts
      });
    };
    function os(s, a, u, p, y, S, E, I, D, J, de) {
      this.name = s, this.registeredClass = a, this.isReference = u, this.isConst = p, this.isSmartPointer = y, this.pointeeType = S, this.sharingPolicy = E, this.rawGetPointee = I, this.rawConstructor = D, this.rawShare = J, this.rawDestructor = de, !y && a.baseClass === void 0 ? p ? (this.toWireType = Gd, this.destructorFunction = null) : (this.toWireType = Kd, this.destructorFunction = null) : this.toWireType = Xd;
    }
    var vl = (s, a, u) => {
      t.hasOwnProperty(s) || Yn("Replacing nonexistent public symbol"), t[s].overloadTable !== void 0 && u !== void 0 ? t[s].overloadTable[u] = a : (t[s] = a, t[s].argCount = u);
    }, yl = [], Qd = (s) => {
      var a = yl[s];
      return a || (yl[s] = a = _o.get(s)), P(_o.get(s) == a, "JavaScript-side Wasm function table mirror is out of date!"), a;
    }, Xn = (s, a, u = false) => {
      P(!u, "Async bindings are only supported with JSPI."), s = C(s);
      function p() {
        var S = Qd(a);
        return S;
      }
      var y = p();
      return typeof y != "function" && Ae(`unknown function pointer with signature ${s}: ${a}`), y;
    };
    class Zd extends Error {
    }
    var wl = (s) => {
      var a = Ml(s), u = C(a);
      return dr(a), u;
    }, jr = (s, a) => {
      var u = [], p = {};
      function y(S) {
        if (!p[S] && !Me[S]) {
          if (He[S]) {
            He[S].forEach(y);
            return;
          }
          u.push(S), p[S] = true;
        }
      }
      throw a.forEach(y), new Zd(`${s}: ` + u.map(wl).join([
        ", "
      ]));
    }, Kn = (s, a, u) => {
      s.forEach((I) => He[I] = a);
      function p(I) {
        var D = u(I);
        D.length !== s.length && Yn("Mismatched type converter count");
        for (var J = 0; J < s.length; ++J) Ve(s[J], D[J]);
      }
      var y = new Array(a.length), S = [], E = 0;
      for (let [I, D] of a.entries()) Me.hasOwnProperty(D) ? y[I] = Me[D] : (S.push(D), ie.hasOwnProperty(D) || (ie[D] = []), ie[D].push(() => {
        y[I] = Me[D], ++E, E === S.length && p(y);
      }));
      S.length === 0 && p(y);
    }, ef = (s, a, u, p, y, S, E, I, D, J, de, xe, _e2) => {
      de = C(de), S = Xn(y, S), I && (I = Xn(E, I)), J && (J = Xn(D, J)), _e2 = Xn(xe, _e2);
      var he = qd(de);
      ki(he, function() {
        jr(`Cannot construct ${de} due to unbound types`, [
          p
        ]);
      }), Kn([
        s,
        a,
        u
      ], p ? [
        p
      ] : [], (Ne) => {
        var _a4;
        Ne = Ne[0];
        var qe, st;
        p ? (qe = Ne.registeredClass, st = qe.instancePrototype) : st = ns.prototype;
        var nt = rs(de, function(...Xr) {
          if (Object.getPrototypeOf(this) !== ut) throw new it(`Use 'new' to construct ${de}`);
          if (xt.constructor_body === void 0) throw new it(`${de} has no accessible constructor`);
          var xi = xt.constructor_body[Xr.length];
          if (xi === void 0) throw new it(`Tried to invoke ctor of ${de} with invalid number of parameters (${Xr.length}) - expected (${Object.keys(xt.constructor_body).toString()}) parameters instead!`);
          return xi.apply(this, Xr);
        }), ut = Object.create(st, {
          constructor: {
            value: nt
          }
        });
        nt.prototype = ut;
        var xt = new jd(de, nt, ut, _e2, qe, S, I, J);
        xt.baseClass && ((_a4 = xt.baseClass).__derivedClasses ?? (_a4.__derivedClasses = []), xt.baseClass.__derivedClasses.push(xt));
        var Ht = new os(de, xt, true, false, false), on = new os(de + "*", xt, false, false, false), Et = new os(de + " const*", xt, false, true, false);
        return ur[s] = {
          pointerType: on,
          constPointerType: Et
        }, vl(he, nt), [
          Ht,
          on,
          Et
        ];
      });
    }, ho = (s, a) => {
      for (var u = [], p = 0; p < s; p++) u.push(me[a + p * 4 >> 2]);
      return u;
    }, po = (s) => {
      for (; s.length; ) {
        var a = s.pop(), u = s.pop();
        u(a);
      }
    };
    function bl(s) {
      for (var a = 1; a < s.length; ++a) if (s[a] !== null && s[a].destructorFunction === void 0) return true;
      return false;
    }
    function tf(s, a, u, p, y) {
      if (s < a || s > u) {
        var S = a == u ? a : `${a} to ${u}`;
        y(`function ${p} called with ${s} arguments, expected ${S}`);
      }
    }
    function nf(s, a, u, p) {
      var y = bl(s), S = s.length - 2, E = [], I = [
        "fn"
      ];
      a && I.push("thisWired");
      for (var D = 0; D < S; ++D) E.push(`arg${D}`), I.push(`arg${D}Wired`);
      E = E.join(","), I = I.join(",");
      var J = `return function (${E}) {
`;
      J += `checkArgCount(arguments.length, minArgs, maxArgs, humanName, throwBindingError);
`, y && (J += `var destructors = [];
`);
      var de = y ? "destructors" : "null", xe = [
        "humanName",
        "throwBindingError",
        "invoker",
        "fn",
        "runDestructors",
        "fromRetWire",
        "toClassParamWire"
      ];
      a && (J += `var thisWired = toClassParamWire(${de}, this);
`);
      for (var D = 0; D < S; ++D) {
        var _e2 = `toArg${D}Wire`;
        J += `var arg${D}Wired = ${_e2}(${de}, arg${D});
`, xe.push(_e2);
      }
      if (J += (u || p ? "var rv = " : "") + `invoker(${I});
`, y) J += `runDestructors(destructors);
`;
      else for (var D = a ? 1 : 2; D < s.length; ++D) {
        var he = D === 1 ? "thisWired" : "arg" + (D - 2) + "Wired";
        s[D].destructorFunction !== null && (J += `${he}_dtor(${he});
`, xe.push(`${he}_dtor`));
      }
      return u && (J += `var ret = fromRetWire(rv);
return ret;
`), J += `}
`, xe.push("checkArgCount", "minArgs", "maxArgs"), J = `if (arguments.length !== ${xe.length}){ throw new Error(humanName + "Expected ${xe.length} closure arguments " + arguments.length + " given."); }
${J}`, new Function(xe, J);
    }
    function rf(s) {
      for (var a = s.length - 2, u = s.length - 1; u >= 2 && s[u].optional; --u) a--;
      return a;
    }
    function mo(s, a, u, p, y, S) {
      var E = a.length;
      E < 2 && Ae("argTypes array size mismatch! Must at least get return value and 'this' types!"), P(!S, "Async bindings are only supported with JSPI.");
      for (var I = a[1] !== null && u !== null, D = bl(a), J = !a[0].isVoid, de = E - 2, xe = rf(a), _e2 = a[0], he = a[1], Ne = [
        s,
        Ae,
        p,
        y,
        po,
        _e2.fromWireType.bind(_e2),
        he == null ? void 0 : he.toWireType.bind(he)
      ], qe = 2; qe < E; ++qe) {
        var st = a[qe];
        Ne.push(st.toWireType.bind(st));
      }
      if (!D) for (var qe = I ? 1 : 2; qe < a.length; ++qe) a[qe].destructorFunction !== null && Ne.push(a[qe].destructorFunction);
      Ne.push(tf, xe, de);
      var ut = nf(a, I, J, S)(...Ne);
      return rs(s, ut);
    }
    var sf = (s, a, u, p, y, S) => {
      P(a > 0);
      var E = ho(a, u);
      y = Xn(p, y), Kn([], [
        s
      ], (I) => {
        I = I[0];
        var D = `constructor ${I.name}`;
        if (I.registeredClass.constructor_body === void 0 && (I.registeredClass.constructor_body = []), I.registeredClass.constructor_body[a - 1] !== void 0) throw new it(`Cannot register multiple constructors with identical number of parameters (${a - 1}) for class '${I.name}'! Overload resolution is currently only performed using the parameter count, not actual type info!`);
        return I.registeredClass.constructor_body[a - 1] = () => {
          jr(`Cannot construct ${I.name} due to unbound types`, E);
        }, Kn([], E, (J) => (J.splice(1, 0, null), I.registeredClass.constructor_body[a - 1] = mo(D, J, null, y, S), [])), [];
      });
    }, Sl = (s) => {
      s = s.trim();
      const a = s.indexOf("(");
      return a === -1 ? s : (P(s.endsWith(")"), "Parentheses for argument names should match."), s.slice(0, a));
    }, of = (s, a, u, p, y, S, E, I, D, J) => {
      var de = ho(u, p);
      a = C(a), a = Sl(a), S = Xn(y, S, D), Kn([], [
        s
      ], (xe) => {
        xe = xe[0];
        var _e2 = `${xe.name}.${a}`;
        a.startsWith("@@") && (a = Symbol[a.substring(2)]), I && xe.registeredClass.pureVirtualFunctions.push(a);
        function he() {
          jr(`Cannot call ${_e2} due to unbound types`, de);
        }
        var Ne = xe.registeredClass.instancePrototype, qe = Ne[a];
        return qe === void 0 || qe.overloadTable === void 0 && qe.className !== xe.name && qe.argCount === u - 2 ? (he.argCount = u - 2, he.className = xe.name, Ne[a] = he) : (gl(Ne, a, _e2), Ne[a].overloadTable[u - 2] = he), Kn([], de, (st) => {
          var nt = mo(_e2, st, xe, S, E, D);
          return Ne[a].overloadTable === void 0 ? (nt.argCount = u - 2, Ne[a] = nt) : Ne[a].overloadTable[u - 2] = nt, [];
        }), [];
      });
    }, _l = (s, a, u) => (s instanceof Object || Ae(`${u} with invalid "this": ${s}`), s instanceof a.registeredClass.constructor || Ae(`${u} incompatible with "this" of type ${s.constructor.name}`), s.$$.ptr || Ae(`cannot call emscripten binding method ${u} on deleted object`), is(s.$$.ptr, s.$$.ptrType.registeredClass, a.registeredClass)), af = (s, a, u, p, y, S, E, I, D, J) => {
      a = C(a), y = Xn(p, y), Kn([], [
        s
      ], (de) => {
        de = de[0];
        var xe = `${de.name}.${a}`, _e2 = {
          get() {
            jr(`Cannot access ${xe} due to unbound types`, [
              u,
              E
            ]);
          },
          enumerable: true,
          configurable: true
        };
        return D ? _e2.set = () => jr(`Cannot access ${xe} due to unbound types`, [
          u,
          E
        ]) : _e2.set = (he) => Ae(xe + " is a read-only property"), Object.defineProperty(de.registeredClass.instancePrototype, a, _e2), Kn([], D ? [
          u,
          E
        ] : [
          u
        ], (he) => {
          var Ne = he[0], qe = {
            get() {
              var nt = _l(this, de, xe + " getter");
              return Ne.fromWireType(y(S, nt));
            },
            enumerable: true
          };
          if (D) {
            D = Xn(I, D);
            var st = he[1];
            qe.set = function(nt) {
              var ut = _l(this, de, xe + " setter"), xt = [];
              D(J, ut, st.toWireType(xt, nt)), po(xt);
            };
          }
          return Object.defineProperty(de.registeredClass.instancePrototype, a, qe), [];
        }), [];
      });
    }, lf = (s, a, u) => {
      s = C(s), Kn([], [
        a
      ], (p) => (p = p[0], t[s] = p.fromWireType(u), []));
    }, kl = [], Fn = [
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
    ], go = (s) => {
      s > 9 && --Fn[s + 1] === 0 && (P(Fn[s] !== void 0, "Decref for unallocated handle."), Fn[s], Fn[s] = void 0, kl.push(s));
    }, xn = {
      toValue: (s) => (s || Ae(`Cannot use deleted val. handle = ${s}`), P(s === 2 || Fn[s] !== void 0 && s % 2 === 0, `invalid handle: ${s}`), Fn[s]),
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
            const a = kl.pop() || Fn.length;
            return Fn[a] = s, Fn[a + 1] = 1, a;
          }
        }
      }
    }, cf = {
      name: "emscripten::val",
      fromWireType: (s) => {
        var a = xn.toValue(s);
        return go(s), a;
      },
      toWireType: (s, a) => xn.toHandle(a),
      readValueFromPointer: ss,
      destructorFunction: null
    }, uf = (s) => Ve(s, cf), vo = (s, a, u) => {
      switch (a) {
        case 1:
          return u ? function(p) {
            return this.fromWireType(be[p]);
          } : function(p) {
            return this.fromWireType(Mt[p]);
          };
        case 2:
          return u ? function(p) {
            return this.fromWireType(De[p >> 1]);
          } : function(p) {
            return this.fromWireType(Ye[p >> 1]);
          };
        case 4:
          return u ? function(p) {
            return this.fromWireType(G[p >> 2]);
          } : function(p) {
            return this.fromWireType(me[p >> 2]);
          };
        default:
          throw new TypeError(`invalid integer width (${a}): ${s}`);
      }
    };
    function df(s) {
      return s === 0 ? "object" : s === 1 ? "number" : "string";
    }
    var ff = (s, a, u, p, y) => {
      a = C(a);
      const S = df(y);
      switch (S) {
        case "object": {
          let J = function() {
          };
          J.values = {}, Ve(s, {
            name: a,
            constructor: J,
            valueType: S,
            fromWireType: function(de) {
              return this.constructor.values[de];
            },
            toWireType: (de, xe) => xe.value,
            readValueFromPointer: vo(a, u, p),
            destructorFunction: null
          }), ki(a, J);
          break;
        }
        case "number": {
          var E = {};
          Ve(s, {
            name: a,
            keysMap: E,
            valueType: S,
            fromWireType: (J) => J,
            toWireType: (J, de) => de,
            readValueFromPointer: vo(a, u, p),
            destructorFunction: null
          }), ki(a, E), delete t[a].argCount;
          break;
        }
        case "string": {
          var I = {}, D = {}, E = {};
          Ve(s, {
            name: a,
            valuesMap: I,
            reverseMap: D,
            keysMap: E,
            valueType: S,
            fromWireType: function(de) {
              return this.reverseMap[de];
            },
            toWireType: function(de, xe) {
              return this.valuesMap[xe];
            },
            readValueFromPointer: vo(a, u, p),
            destructorFunction: null
          }), ki(a, E), delete t[a].argCount;
          break;
        }
      }
    }, xl = (s, a) => {
      var u = Me[s];
      return u === void 0 && Ae(`${a} has unknown type ${wl(s)}`), u;
    }, hf = (s, a, u) => {
      var p = xl(s, "enum");
      switch (a = C(a), p.valueType) {
        case "object": {
          var y = p.constructor, S = Object.create(p.constructor.prototype, {
            value: {
              value: u
            },
            constructor: {
              value: rs(`${p.name}_${a}`, function() {
              })
            }
          });
          y.values[u] = S, y[a] = S;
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
    }, pf = (s, a) => {
      switch (a) {
        case 4:
          return function(u) {
            return this.fromWireType(Ce[u >> 2]);
          };
        case 8:
          return function(u) {
            return this.fromWireType(Qe[u >> 3]);
          };
        default:
          throw new TypeError(`invalid float width (${a}): ${s}`);
      }
    }, mf = (s, a, u) => {
      a = C(a), Ve(s, {
        name: a,
        fromWireType: (p) => p,
        toWireType: (p, y) => {
          if (typeof y != "number" && typeof y != "boolean") throw new TypeError(`Cannot convert ${tt(y)} to ${a}`);
          return y;
        },
        readValueFromPointer: pf(a, u),
        destructorFunction: null
      });
    }, gf = (s, a, u, p, y, S, E, I) => {
      var D = ho(a, u);
      s = C(s), s = Sl(s), y = Xn(p, y, E), ki(s, function() {
        jr(`Cannot call ${s} due to unbound types`, D);
      }, a - 1), Kn([], D, (J) => {
        var de = [
          J[0],
          null
        ].concat(J.slice(1));
        return vl(s, mo(s, de, null, y, S, E), a - 1), [];
      });
    }, vf = (s, a, u, p, y) => {
      a = C(a);
      const S = p === 0;
      let E = (D) => D;
      if (S) {
        var I = 32 - 8 * u;
        E = (D) => D << I >>> I, y = E(y);
      }
      Ve(s, {
        name: a,
        fromWireType: E,
        toWireType: (D, J) => {
          if (typeof J != "number" && typeof J != "boolean") throw new TypeError(`Cannot convert "${tt(J)}" to ${a}`);
          return jt(a, J, p, y), J;
        },
        readValueFromPointer: It(a, u, p !== 0),
        destructorFunction: null
      });
    }, yf = (s, a, u) => {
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
      ], y = p[a];
      function S(E) {
        var I = me[E >> 2], D = me[E + 4 >> 2];
        return new y(be.buffer, D, I);
      }
      u = C(u), Ve(s, {
        name: u,
        fromWireType: S,
        readValueFromPointer: S
      }, {
        ignoreDuplicateRegistrations: true
      });
    }, wf = (s, a, u) => (P(typeof u == "number", "stringToUTF8(str, outPtr, maxBytesToWrite) is missing the third parameter that specifies the length of the output buffer!"), ar(s, Mt, a, u)), bf = (s, a) => {
      a = C(a), Ve(s, {
        name: a,
        fromWireType(u) {
          var p = me[u >> 2], y = u + 4, S;
          return S = pn(y, p, true), dr(u), S;
        },
        toWireType(u, p) {
          p instanceof ArrayBuffer && (p = new Uint8Array(p));
          var y, S = typeof p == "string";
          S || ArrayBuffer.isView(p) && p.BYTES_PER_ELEMENT == 1 || Ae("Cannot pass non-string to std::string"), S ? y = Vn(p) : y = p.length;
          var E = wo(4 + y + 1), I = E + 4;
          return me[E >> 2] = y, S ? wf(p, I, y + 1) : Mt.set(p, I), u !== null && u.push(dr, E), E;
        },
        readValueFromPointer: ss,
        destructorFunction(u) {
          dr(u);
        }
      });
    }, Tl = globalThis.TextDecoder ? new TextDecoder("utf-16le") : void 0, Sf = (s, a, u) => {
      P(s % 2 == 0, "Pointer passed to UTF16ToString must be aligned to two bytes!");
      var p = s >> 1, y = Gn(Ye, p, a / 2, u);
      if (y - p > 16 && Tl) return Tl.decode(Ye.subarray(p, y));
      for (var S = "", E = p; E < y; ++E) {
        var I = Ye[E];
        S += String.fromCharCode(I);
      }
      return S;
    }, _f = (s, a, u) => {
      if (P(a % 2 == 0, "Pointer passed to stringToUTF16 must be aligned to two bytes!"), P(typeof u == "number", "stringToUTF16(str, outPtr, maxBytesToWrite) is missing the third parameter that specifies the length of the output buffer!"), u ?? (u = 2147483647), u < 2) return 0;
      u -= 2;
      for (var p = a, y = u < s.length * 2 ? u / 2 : s.length, S = 0; S < y; ++S) {
        var E = s.charCodeAt(S);
        De[a >> 1] = E, a += 2;
      }
      return De[a >> 1] = 0, a - p;
    }, kf = (s) => s.length * 2, xf = (s, a, u) => {
      P(s % 4 == 0, "Pointer passed to UTF32ToString must be aligned to four bytes!");
      for (var p = "", y = s >> 2, S = 0; !(S >= a / 4); S++) {
        var E = me[y + S];
        if (!E && !u) break;
        p += String.fromCodePoint(E);
      }
      return p;
    }, Tf = (s, a, u) => {
      if (P(a % 4 == 0, "Pointer passed to stringToUTF32 must be aligned to four bytes!"), P(typeof u == "number", "stringToUTF32(str, outPtr, maxBytesToWrite) is missing the third parameter that specifies the length of the output buffer!"), u ?? (u = 2147483647), u < 4) return 0;
      for (var p = a, y = p + u - 4, S = 0; S < s.length; ++S) {
        var E = s.codePointAt(S);
        if (E > 65535 && S++, G[a >> 2] = E, a += 4, a + 4 > y) break;
      }
      return G[a >> 2] = 0, a - p;
    }, Ef = (s) => {
      for (var a = 0, u = 0; u < s.length; ++u) {
        var p = s.codePointAt(u);
        p > 65535 && u++, a += 4;
      }
      return a;
    }, Af = (s, a, u) => {
      u = C(u);
      var p, y, S;
      a === 2 ? (p = Sf, y = _f, S = kf) : (P(a === 4, "only 2-byte and 4-byte strings are currently supported"), p = xf, y = Tf, S = Ef), Ve(s, {
        name: u,
        fromWireType: (E) => {
          var I = me[E >> 2], D = p(E + 4, I * a, true);
          return dr(E), D;
        },
        toWireType: (E, I) => {
          typeof I != "string" && Ae(`Cannot pass non-string to C++ string type ${u}`);
          var D = S(I), J = wo(4 + D + a);
          return me[J >> 2] = D / a, y(I, J + 4, D + a), E !== null && E.push(dr, J), J;
        },
        readValueFromPointer: ss,
        destructorFunction(E) {
          dr(E);
        }
      });
    }, Pf = (s, a) => {
      a = C(a), Ve(s, {
        isVoid: true,
        name: a,
        fromWireType: () => {
        },
        toWireType: (u, p) => {
        }
      });
    }, yo = [], Mf = (s) => {
      var a = yo.length;
      return yo.push(s), a;
    }, Rf = (s, a) => {
      for (var u = new Array(s), p = 0; p < s; ++p) u[p] = xl(me[a + p * 4 >> 2], `parameter ${p}`);
      return u;
    }, If = (s, a, u) => {
      var p = [], y = s(p, u);
      return p.length && (me[a >> 2] = xn.toHandle(p)), y;
    }, Cf = {}, El = (s) => {
      var a = Cf[s];
      return a === void 0 ? C(s) : a;
    }, Ff = (s, a, u) => {
      var p = 8, [y, ...S] = Rf(s, a), E = y.toWireType.bind(y), I = S.map((he) => he.readValueFromPointer.bind(he));
      s--;
      var D = {
        toValue: xn.toValue
      }, J = I.map((he, Ne) => {
        var qe = `argFromPtr${Ne}`;
        return D[qe] = he, `${qe}(args${Ne ? "+" + Ne * p : ""})`;
      }), de;
      switch (u) {
        case 0:
          de = "toValue(handle)";
          break;
        case 2:
          de = "new (toValue(handle))";
          break;
        case 3:
          de = "";
          break;
        case 1:
          D.getStringOrSymbol = El, de = "toValue(handle)[getStringOrSymbol(methodName)]";
          break;
      }
      de += `(${J})`, y.isVoid || (D.toReturnWire = E, D.emval_returnValue = If, de = `return emval_returnValue(toReturnWire, destructorsRef, ${de})`), de = `return function (handle, methodName, destructorsRef, args) {
${de}
}`;
      var xe = new Function(Object.keys(D), de)(...Object.values(D)), _e2 = `methodCaller<(${S.map((he) => he.name)}) => ${y.name}>`;
      return Mf(rs(_e2, xe));
    }, Lf = (s) => {
      s > 9 && (Fn[s + 1] += 1);
    }, Of = (s, a, u, p, y) => yo[s](a, u, p, y), Nf = () => xn.toHandle([]), Df = (s) => xn.toHandle(El(s)), Uf = () => xn.toHandle({}), Bf = (s) => {
      var a = xn.toValue(s);
      po(a), go(s);
    }, $f = (s, a, u) => {
      s = xn.toValue(s), a = xn.toValue(a), u = xn.toValue(u), s[a] = u;
    }, Wf = () => Date.now(), zf = () => 2147483648, Hf = (s, a) => (P(a, "alignment argument is required"), Math.ceil(s / a) * a), Vf = (s) => {
      var a = as.buffer.byteLength, u = (s - a + 65535) / 65536 | 0;
      try {
        return as.grow(u), Ie(), 1;
      } catch (p) {
        M(`growMemory: Attempted to grow heap from ${a} bytes to ${s} bytes, but got error: ${p}`);
      }
    }, Yf = (s) => {
      var a = Mt.length;
      s >>>= 0, P(s > a);
      var u = zf();
      if (s > u) return M(`Cannot enlarge memory, requested ${s} bytes, but the limit is ${u} bytes!`), false;
      for (var p = 1; p <= 4; p *= 2) {
        var y = a * (1 + 0.2 / p);
        y = Math.min(y, s + 100663296);
        var S = Math.min(u, Hf(Math.max(s, y), 65536)), E = Vf(S);
        if (E) return true;
      }
      return M(`Failed to grow the heap from ${a} bytes to ${S} bytes, not enough memory!`), false;
    }, Al = 0, Pl = () => Sn || Al > 0, qf = (s) => {
      var _a4;
      Pl() || ((_a4 = t.onExit) == null ? void 0 : _a4.call(t, s), B = true), f(s, new Ke(s));
    }, jf = (s, a) => {
      if (hh(), Pl() && !a) {
        var u = `program exited (with status: ${s}), but keepRuntimeAlive() is set (counter=${Al}) due to an async operation, so halting execution but not exiting the runtime or preventing further async execution (you can use emscripten_force_exit, if you want to force a true shutdown)`;
        ye == null ? void 0 : ye(u), M(u);
      }
      qf(s);
    }, Gf = jf;
    function Xf(s) {
      try {
        var a = Ft.getStreamFromFD(s);
        return m.close(a), 0;
      } catch (u) {
        if (typeof m > "u" || u.name !== "ErrnoError") throw u;
        return u.errno;
      }
    }
    var Kf = (s, a, u, p) => {
      for (var y = 0, S = 0; S < u; S++) {
        var E = me[a >> 2], I = me[a + 4 >> 2];
        a += 8;
        var D = m.read(s, be, E, I, p);
        if (D < 0) return -1;
        if (y += D, D < I) break;
      }
      return y;
    };
    function Jf(s, a, u, p) {
      try {
        var y = Ft.getStreamFromFD(s), S = Kf(y, a, u);
        return me[p >> 2] = S, 0;
      } catch (E) {
        if (typeof m > "u" || E.name !== "ErrnoError") throw E;
        return E.errno;
      }
    }
    var Qf = 9007199254740992, Zf = -9007199254740992, eh = (s) => s < Zf || s > Qf ? NaN : Number(s);
    function th(s, a, u, p) {
      a = eh(a);
      try {
        if (isNaN(a)) return 61;
        var y = Ft.getStreamFromFD(s);
        return m.llseek(y, a, u), re[p >> 3] = BigInt(y.position), y.getdents && a === 0 && u === 0 && (y.getdents = null), 0;
      } catch (S) {
        if (typeof m > "u" || S.name !== "ErrnoError") throw S;
        return S.errno;
      }
    }
    var nh = (s, a, u, p) => {
      for (var y = 0, S = 0; S < u; S++) {
        var E = me[a >> 2], I = me[a + 4 >> 2];
        a += 8;
        var D = m.write(s, be, E, I, p);
        if (D < 0) return -1;
        if (y += D, D < I) break;
      }
      return y;
    };
    function rh(s, a, u, p) {
      try {
        var y = Ft.getStreamFromFD(s), S = nh(y, a, u);
        return me[p >> 2] = S, 0;
      } catch (E) {
        if (typeof m > "u" || E.name !== "ErrnoError") throw E;
        return E.errno;
      }
    }
    var ih = (...s) => m.createPath(...s), sh = (...s) => m.unlink(...s), oh = (...s) => m.createLazyFile(...s), ah = (...s) => m.createDevice(...s);
    m.createPreloadedFile = Rt, m.preloadFile = Ut, m.staticInit(), Hd(), Jd(), P(Fn.length === 5 * 2);
    {
      if (t.noExitRuntime && (Sn = t.noExitRuntime), t.preloadPlugins && (kn = t.preloadPlugins), t.print && (k = t.print), t.printErr && (M = t.printErr), t.wasmBinary && (A = t.wasmBinary), uh(), t.arguments && t.arguments, t.thisProgram && t.thisProgram, P(typeof t.memoryInitializerPrefixURL > "u", "Module.memoryInitializerPrefixURL option was removed, use Module.locateFile instead"), P(typeof t.pthreadMainPrefixURL > "u", "Module.pthreadMainPrefixURL option was removed, use Module.locateFile instead"), P(typeof t.cdInitializerPrefixURL > "u", "Module.cdInitializerPrefixURL option was removed, use Module.locateFile instead"), P(typeof t.filePackagePrefixURL > "u", "Module.filePackagePrefixURL option was removed, use Module.locateFile instead"), P(typeof t.read > "u", "Module.read option was removed"), P(typeof t.readAsync > "u", "Module.readAsync option was removed (modify readAsync in JS)"), P(typeof t.readBinary > "u", "Module.readBinary option was removed (modify readBinary in JS)"), P(typeof t.setWindowTitle > "u", "Module.setWindowTitle option was removed (modify emscripten_set_window_title in JS)"), P(typeof t.TOTAL_MEMORY > "u", "Module.TOTAL_MEMORY has been renamed Module.INITIAL_MEMORY"), P(typeof t.ENVIRONMENT > "u", "Module.ENVIRONMENT has been deprecated. To force the environment, use the ENVIRONMENT compile-time option (for example, -sENVIRONMENT=web or -sENVIRONMENT=node)"), P(typeof t.STACK_SIZE > "u", "STACK_SIZE can no longer be set at runtime.  Use -sSTACK_SIZE at link time"), P(typeof t.wasmMemory > "u", "Use of `wasmMemory` detected.  Use -sIMPORTED_MEMORY to define wasmMemory externally"), P(typeof t.INITIAL_MEMORY > "u", "Detected runtime INITIAL_MEMORY setting.  Use -sIMPORTED_MEMORY to define wasmMemory dynamically"), t.preInit) for (typeof t.preInit == "function" && (t.preInit = [
        t.preInit
      ]); t.preInit.length > 0; ) t.preInit.shift()();
      $("preInit");
    }
    t.addRunDependency = en, t.removeRunDependency = qt, t.FS_preloadFile = Ut, t.FS_unlink = sh, t.FS_createPath = ih, t.FS_createDevice = ah, t.FS = m, t.FS_createDataFile = Fe, t.FS_createLazyFile = oh;
    var lh = [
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
    lh.forEach(Q);
    var ch = [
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
    ch.forEach(oe);
    function uh() {
      se("fetchSettings"), se("logReadFiles"), se("loadSplitModule"), se("onMalloc"), se("onRealloc"), se("onFree"), se("onSbrkGrow");
    }
    var Ml = ee("___getTypeName"), wo = ee("_malloc"), dr = ee("_free"), bo = ee("_fflush"), So = ee("_emscripten_stack_get_end"), Rl = ee("_strerror"), Il = ee("_emscripten_stack_init"), as = ee("wasmMemory"), _o = ee("wasmTable");
    function dh(s) {
      P(typeof s.__getTypeName < "u", "missing Wasm export: __getTypeName"), P(typeof s.malloc < "u", "missing Wasm export: malloc"), P(typeof s.free < "u", "missing Wasm export: free"), P(typeof s.fflush < "u", "missing Wasm export: fflush"), P(typeof s.emscripten_stack_get_end < "u", "missing Wasm export: emscripten_stack_get_end"), P(typeof s.emscripten_stack_get_base < "u", "missing Wasm export: emscripten_stack_get_base"), P(typeof s.strerror < "u", "missing Wasm export: strerror"), P(typeof s.emscripten_stack_init < "u", "missing Wasm export: emscripten_stack_init"), P(typeof s.emscripten_stack_get_free < "u", "missing Wasm export: emscripten_stack_get_free"), P(typeof s._emscripten_stack_restore < "u", "missing Wasm export: _emscripten_stack_restore"), P(typeof s._emscripten_stack_alloc < "u", "missing Wasm export: _emscripten_stack_alloc"), P(typeof s.emscripten_stack_get_current < "u", "missing Wasm export: emscripten_stack_get_current"), P(typeof s.memory < "u", "missing Wasm export: memory"), P(typeof s.__indirect_function_table < "u", "missing Wasm export: __indirect_function_table"), Ml = pe("__getTypeName", 1), wo = pe("malloc", 1), dr = pe("free", 1), bo = pe("fflush", 1), So = s.emscripten_stack_get_end, s.emscripten_stack_get_base, Rl = pe("strerror", 1), Il = s.emscripten_stack_init, s.emscripten_stack_get_free, s._emscripten_stack_restore, s._emscripten_stack_alloc, s.emscripten_stack_get_current, as = t.wasmMemory = s.memory, _o = s.__indirect_function_table;
    }
    var Cl = {
      __assert_fail: Ze,
      __cxa_throw: or,
      __syscall_fcntl64: xr,
      __syscall_ioctl: Vr,
      __syscall_openat: sn,
      _abort_js: cr,
      _embind_register_bigint: Oe,
      _embind_register_bool: Ee,
      _embind_register_class: ef,
      _embind_register_class_constructor: sf,
      _embind_register_class_function: of,
      _embind_register_class_property: af,
      _embind_register_constant: lf,
      _embind_register_emval: uf,
      _embind_register_enum: ff,
      _embind_register_enum_value: hf,
      _embind_register_float: mf,
      _embind_register_function: gf,
      _embind_register_integer: vf,
      _embind_register_memory_view: yf,
      _embind_register_std_string: bf,
      _embind_register_std_wstring: Af,
      _embind_register_void: Pf,
      _emval_create_invoker: Ff,
      _emval_decref: go,
      _emval_incref: Lf,
      _emval_invoke: Of,
      _emval_new_array: Nf,
      _emval_new_cstring: Df,
      _emval_new_object: Uf,
      _emval_run_destructors: Bf,
      _emval_set_property: $f,
      emscripten_date_now: Wf,
      emscripten_resize_heap: Yf,
      exit: Gf,
      fd_close: Xf,
      fd_read: Jf,
      fd_seek: th,
      fd_write: rh
    }, Fl;
    function fh() {
      Il(), F();
    }
    function ko() {
      if (Pe > 0) {
        rt = ko;
        return;
      }
      if (fh(), Be(), Pe > 0) {
        rt = ko;
        return;
      }
      function s() {
        var _a4;
        P(!Fl), Fl = true, t.calledRun = true, !B && (V(), ke == null ? void 0 : ke(t), (_a4 = t.onRuntimeInitialized) == null ? void 0 : _a4.call(t), $("onRuntimeInitialized"), P(!t._main, 'compiled without a main, but one is present. if you added it from JS, use Module["onRuntimeInitialized"]'), fe());
      }
      t.setStatus ? (t.setStatus("Running..."), setTimeout(() => {
        setTimeout(() => t.setStatus(""), 1), s();
      }, 1)) : s(), W();
    }
    function hh() {
      var _a4;
      var s = k, a = M, u = false;
      k = M = (D) => {
        u = true;
      };
      try {
        bo(0);
        for (var p of [
          "stdout",
          "stderr"
        ]) {
          var y = m.analyzePath("/dev/" + p);
          if (!y) return;
          var S = y.object, E = S.rdev, I = yn.ttys[E];
          ((_a4 = I == null ? void 0 : I.output) == null ? void 0 : _a4.length) && (u = true);
        }
      } catch {
      }
      k = s, M = a, u && $t("stdio streams had content in them that was not flushed. you should set EXIT_RUNTIME to 1 (see the Emscripten FAQ), or make sure to emit a newline when you printf etc.");
    }
    var Gr;
    Gr = await je(), ko(), Le ? e = t : e = new Promise((s, a) => {
      ke = s, ye = a;
    });
    for (const s of Object.keys(t)) s in n || Object.defineProperty(n, s, {
      configurable: true,
      get() {
        X(`Access to module property ('${s}') is no longer possible via the module constructor argument; Instead, use the result of the module constructor.`);
      }
    });
    return e;
  }
  let us = null;
  function $h() {
    return us || (us = Bh({
      print: (n) => console.log("micropolisengine:", n),
      printErr: (n) => console.error("micropolisengine: ERROR:", n),
      setStatus: (n) => console.log("micropolisengine: status:", n),
      locateFile: (n) => n.startsWith("/") ? n : `/${n}`,
      onRuntimeInitialized: () => console.log("micropolisengine: runtime initialized")
    }), us);
  }
  function Xc(n) {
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
  function Ul(n, e) {
    const t = Xc(n);
    if (!t) return null;
    const r = e.getMapAddress() / 2, i = r + e.getMapSize() / 2, o = t.subarray(r, i), c = e.getMopAddress() / 2, d = c + e.getMopSize() / 2, h = t.subarray(c, d);
    return {
      mapData: o,
      mopData: h
    };
  }
  let Jn = null, an = null;
  const Ro = "__MICROPOLIS_SINGLETON__";
  function za() {
    const n = globalThis;
    return n[Ro] || (n[Ro] = {
      simulator: null,
      engine: null,
      viewCount: 0
    }), n[Ro];
  }
  async function Wh() {
    const n = za();
    return n.engine ? (Jn = n.engine, Jn) : Jn ? (n.engine = Jn, Jn) : (Jn = await $h(), n.engine = Jn, Jn);
  }
  class zh {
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
      __publicField(this, "speed", Ks(Xs));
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
      if (this.disposed = false, this.micropolisengine = await Wh(), this.micropolisengine === null) {
        console.warn("MicropolisSimulator: error loading engine module.");
        return;
      }
      if (this.micropolis = new Jn.Micropolis(), this.micropolis === null) {
        console.warn("MicropolisSimulator: error creating Micropolis instance.");
        return;
      }
      e ? (this.callback = new this.micropolisengine.JSCallback(e), this.micropolis.setCallback(this.callback, this)) : this.callback = null, this.render = t || (() => {
      });
      const r = Ul(this.micropolisengine, this.micropolis);
      r ? (this.mapData = r.mapData, this.mopData = r.mopData) : console.warn("MicropolisSimulator: HEAPU16 view unavailable; mapData/mopData left null"), this.micropolis.init(), this.isInitialized = true;
    }
    syncMapViews() {
      if (!this.micropolisengine || !this.micropolis) return false;
      const e = Ul(this.micropolisengine, this.micropolis);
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
      var _a3, _b2, _c2;
      if (!this.disposed) if (this.ticks % (((_a3 = this.speed) == null ? void 0 : _a3.every) ?? 1) === 0 && ((_b2 = this.micropolis) == null ? void 0 : _b2.simTick()), this.ticks += 1, (_c2 = this.micropolis) == null ? void 0 : _c2.animateTiles(), this.renderCallbacks.size > 0) for (const e of this.renderCallbacks) try {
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
      var _a3;
      this.tileSet = e, this.fillMopTiles(e), this.render(), (_a3 = this.onTileSetChange) == null ? void 0 : _a3.call(this, e);
    }
    setSpeed(e) {
      var _a3;
      this.speed = e;
      const t = this.micropolis;
      if (t) {
        const r = t.simPaused;
        t.simPaused = false, t.setSpeed(e.engineSpeed), t.simPaused = r, t.setPasses(e.passes);
      }
      this.paused ? this.pausedFramesPerSecond = e.ticksPerSecond : this.setFramesPerSecond(e.ticksPerSecond), (_a3 = this.onSpeedChange) == null ? void 0 : _a3.call(this, e);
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
      var _a3;
      const t = this.paused;
      this.paused = e, this.micropolis.simPaused = e, (_a3 = this.onPausedChange) == null ? void 0 : _a3.call(this, e), !t && e ? (this.framesPerSecond !== 0 && (this.pausedFramesPerSecond = this.framesPerSecond), this.setFramesPerSecond(0)) : t && !e ? (this.framesPerSecond = this.pausedFramesPerSecond, this.setFramesPerSecond(this.framesPerSecond)) : this.resetFramesPerSecond(), this.tick();
    }
    dispose() {
      var _a3, _b2, _c2, _d2;
      this.tickIntervalId !== null && (clearInterval(this.tickIntervalId), this.tickIntervalId = null), this.disposed = true, this.render = () => {
      };
      try {
        (_b2 = (_a3 = this.callback) == null ? void 0 : _a3.delete) == null ? void 0 : _b2.call(_a3);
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
  async function Hh(n, e) {
    const t = za();
    if (t.simulator && (an = t.simulator), an ? an.registerRenderCallback(e || (() => {
    })) : (an = new zh(), await an.initialize(n, e), an.registerRenderCallback(e || (() => {
    })), an.loadDefaultCityOnce(), an.micropolis.enableDisasters = true, an.setSpeed(an.speed), an.setPaused(false), t.simulator = an), t.viewCount = (t.viewCount || 0) + 1, t.viewCount === 1) try {
      an.setPaused(false);
    } catch {
    }
    return an;
  }
  function Vh(n) {
    const e = za();
    if (e.simulator && (n && e.simulator.unregisterRenderCallback(n), e.viewCount = Math.max(0, (e.viewCount || 0) - 1), e.viewCount, e.viewCount === 0)) try {
      e.simulator.setPaused(true);
    } catch {
    }
  }
  const Yh = {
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
  function Ps(n) {
    return n < 0 ? "" : Yh[n] ?? `City message #${n}`;
  }
  const Kc = /* @__PURE__ */ new Set([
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
  ]), qh = /* @__PURE__ */ new Set([
    20,
    23,
    41,
    42
  ]), qn = [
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
  ], Jc = "micropolis-tile-set";
  function jh() {
    var _a3;
    try {
      const n = Number((_a3 = globalThis.localStorage) == null ? void 0 : _a3.getItem(Jc));
      return Number.isInteger(n) && n >= 0 && n < qn.length ? n : 0;
    } catch {
      return 0;
    }
  }
  function Gh(n) {
    var _a3;
    try {
      (_a3 = globalThis.localStorage) == null ? void 0 : _a3.setItem(Jc, String(n));
    } catch {
    }
  }
  let yt = K(null);
  function Vt() {
    var _a3;
    const n = (_a3 = l(yt)) == null ? void 0 : _a3.micropolis;
    if (!n) throw new Error("micropolisReactive: attach MicropolisSimulator before engine access");
    return n;
  }
  let Ms = K(0), si = K(0), oi = K(0), Rs = K(""), ea = K(""), ta = K(0), na = K(0), ra = K(0), Is = K(0), Cs = K(0), Fs = K(1), Li = K(false), Io = K(Tt(Xs)), ia = K(0), Co = K(0), Ls = K(0), Qt = K(0), Bl = K(0), $l = K(Tt({
    x: 0,
    y: 0,
    w: 0,
    h: 0
  })), Os = K(0), _s = K(0), sa = K(0), oa = K(-1), aa = K(0), la = K(0), ca = K(false), ua = K(false), Ri = K(false), ks = K(Tt({
    visible: false
  })), da = K(0), fa = K(0), ha = K(0);
  function ft() {
    var _a3, _b2;
    const n = (_a3 = l(yt)) == null ? void 0 : _a3.micropolis;
    n && (N(Ms, n.totalFunds, true), N(si, n.cityYear, true), N(oi, n.cityMonth, true), N(Rs, n.cityName, true), N(ea, n.cityFileName, true), N(Is, ((_b2 = n.gameLevel) == null ? void 0 : _b2.value) ?? Number(n.gameLevel), true), N(Cs, n.simSpeed, true), N(Fs, n.simPasses, true), N(Li, n.simPaused, true), N(Ls, n.cityTax, true), N(da, n.cityPop, true), N(fa, n.cityScore, true), N(ha, n.cityTime, true));
  }
  let Ns = K(null), Qc = null, Zc = null, eu = null, tu = K(Tt({
    strength: 0,
    at: 0
  }));
  const Wl = 2e3;
  let Mr = Tt([]);
  class Xh {
    autoGoto(e, t, r, i, o) {
      var _a3;
      (_a3 = l(Ns)) == null ? void 0 : _a3(r, i, true);
    }
    didGenerateMap(e, t, r) {
      ft(), pt(Qt);
    }
    didLoadCity(e, t, r) {
      ft(), pt(Qt);
    }
    didLoadScenario(e, t, r, i) {
      ft();
    }
    didLoseGame(e, t) {
      ft();
    }
    didSaveCity(e, t, r) {
      ft();
    }
    didTool(e, t, r, i, o) {
      pt(Qt);
    }
    didWinGame(e, t) {
      ft();
    }
    didntLoadCity(e, t, r) {
    }
    didntSaveCity(e, t, r) {
    }
    makeSound(e, t, r, i, o, c) {
      Qc == null ? void 0 : Qc(r, i, o, c);
    }
    newGame(e, t) {
      ft(), pt(Qt);
    }
    saveCityAs(e, t, r) {
      ft();
    }
    sendMessage(e, t, r, i, o, c, d) {
      var _a3, _b2, _c2;
      N(oa, r, true), N(aa, i, true), N(la, o, true), N(ca, c, true), N(ua, d, true);
      const h = Mr[Mr.length - 1];
      r > 0 && !(h && h.index === r && h.year === l(si) && h.month === l(oi)) && (Mr.push({
        index: r,
        x: i,
        y: o,
        picture: c,
        important: d,
        year: l(si),
        month: l(oi)
      }), i >= 0 && o >= 0 && Kc.has(r) && ((_b2 = (_a3 = l(yt)) == null ? void 0 : _a3.micropolis) == null ? void 0 : _b2.autoGoto) && ((_c2 = l(Ns)) == null ? void 0 : _c2(i, o, true)), Mr.length > Wl && Mr.splice(0, Mr.length - Wl));
    }
    showBudgetAndWait(e, t) {
      N(Ri, true), pt(Os), Zc == null ? void 0 : Zc();
    }
    showZoneStatus(e, t, r, i, o, c, d, h, f, b) {
      N(ks, {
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
      pt(Qt), N(tu, {
        strength: r,
        at: performance.now()
      }, true), eu == null ? void 0 : eu(r);
    }
    startGame(e, t) {
      ft();
    }
    startScenario(e, t, r) {
      ft();
    }
    updateBudget(e, t) {
      pt(Os);
    }
    updateCityName(e, t, r) {
      N(Rs, r, true);
    }
    updateDate(e, t, r, i) {
      N(si, r, true), N(oi, i, true);
    }
    updateDemand(e, t, r, i, o) {
      N(ta, r, true), N(na, i, true), N(ra, o, true);
    }
    updateEvaluation(e, t) {
      pt(_s);
    }
    updateFunds(e, t, r) {
      N(Ms, r, true);
    }
    updateGameLevel(e, t, r) {
      N(Is, r, true);
    }
    updateHistory(e, t) {
      pt(sa);
    }
    updateMap(e, t) {
      pt(Qt);
    }
    updateOptions(e, t) {
      pt(ia), ft();
    }
    updatePasses(e, t, r) {
      N(Fs, r, true);
    }
    updatePaused(e, t, r) {
      N(Li, r, true);
    }
    updateSpeed(e, t, r) {
      N(Cs, r, true);
    }
    updateTaxRate(e, t, r) {
      N(Ls, r, true);
    }
    delete() {
    }
  }
  const Kh = new Xh();
  function Jh() {
    var _a3, _b2, _c2;
    const n = (_a3 = l(yt)) == null ? void 0 : _a3.micropolis;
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
  function nu() {
    var _a3;
    const n = (_a3 = l(yt)) == null ? void 0 : _a3.micropolisengine;
    return n ? {
      w: n.WORLD_W,
      h: n.WORLD_H
    } : null;
  }
  function Fo(n, e) {
    const t = nu();
    return !t || n < 0 || e < 0 || n >= t.w || e >= t.h ? null : e * t.w + n;
  }
  const Y = {
    get engineCallback() {
      return Kh;
    },
    attach(n) {
      var _a3;
      N(yt, n, true), n.onPausedChange = (e) => {
        N(Li, e, true);
      }, n.onSpeedChange = (e) => {
        N(Io, e.id, true);
      }, n.onTileSetChange = (e) => {
        N(Co, e, true), Gh(e);
      }, N(Co, n.tileSet ?? 0, true), N(Io, ((_a3 = n.speed) == null ? void 0 : _a3.id) ?? Xs, true), ft();
    },
    detach() {
      l(yt) && (l(yt).onPausedChange = null, l(yt).onSpeedChange = null, l(yt).onTileSetChange = null), N(yt, null);
    },
    syncFromEngine: ft,
    get quake() {
      return l(tu);
    },
    get simulator() {
      return l(yt);
    },
    get wasmModule() {
      var _a3;
      return ((_a3 = l(yt)) == null ? void 0 : _a3.micropolisengine) ?? null;
    },
    memory: {
      get mapU16() {
        var _a3;
        return ((_a3 = l(yt)) == null ? void 0 : _a3.mapData) ?? null;
      },
      get mopU16() {
        var _a3;
        return ((_a3 = l(yt)) == null ? void 0 : _a3.mopData) ?? null;
      },
      get heapU16() {
        var _a3;
        const n = (_a3 = l(yt)) == null ? void 0 : _a3.micropolisengine;
        return n ? Xc(n) : null;
      },
      get mapWordLength() {
        var _a3;
        const n = (_a3 = l(yt)) == null ? void 0 : _a3.micropolis;
        return n ? n.getMapSize() / 2 : 0;
      },
      get mopWordLength() {
        var _a3;
        const n = (_a3 = l(yt)) == null ? void 0 : _a3.micropolis;
        return n ? n.getMopSize() / 2 : 0;
      },
      bounds: nu,
      tileLinearIndex: Fo,
      mapByteAddress() {
        var _a3, _b2;
        return ((_b2 = (_a3 = l(yt)) == null ? void 0 : _a3.micropolis) == null ? void 0 : _b2.getMapAddress()) ?? 0;
      },
      mopByteAddress() {
        var _a3, _b2;
        return ((_b2 = (_a3 = l(yt)) == null ? void 0 : _a3.micropolis) == null ? void 0 : _b2.getMopAddress()) ?? 0;
      }
    },
    peek: {
      scalars: Jh,
      tile(n, e) {
        var _a3;
        const t = (_a3 = l(yt)) == null ? void 0 : _a3.micropolis;
        return !t || Fo(n, e) === null ? null : t.getTile(n, e);
      }
    },
    poke: {
      setTile(n, e, t) {
        const r = Vt();
        Fo(n, e) !== null && (r.setTile(n, e, t), pt(Qt));
      },
      setFunds(n) {
        Vt().setFunds(n), ft();
      },
      setCityTax(n) {
        Vt().setCityTax(n), ft();
      },
      setPasses(n) {
        Vt().setPasses(n), ft();
      },
      setSpeed(n) {
        Vt().setSpeed(n), ft();
      },
      setGameLevel(n) {
        Vt().setGameLevel(n), ft();
      },
      pause() {
        Vt().pause(), ft();
      },
      resume() {
        Vt().resume(), ft();
      },
      doTool(n, e, t) {
        const r = Vt().doTool(n, e, t);
        return pt(Qt), r;
      },
      loadCity(n) {
        const e = Vt().loadCity(n);
        return ft(), pt(Qt), e;
      },
      generateSomeRandomCity() {
        Vt().generateSomeRandomCity(), ft(), pt(Qt);
      },
      clearMap() {
        Vt().clearMap(), ft(), pt(Qt);
      },
      generateMap(n) {
        Vt().generateMap(n), ft(), pt(Qt);
      },
      updateMaps() {
        Vt().updateMaps(), pt(Qt);
      },
      updateEvaluation() {
        Vt().updateEvaluation(), pt(_s);
      },
      updateFundsFromEngine() {
        Vt().updateFunds(), ft();
      },
      doBudget() {
        Vt().doBudget(), ft(), N(Ri, false);
      },
      setAutoBudget(n) {
        Vt().setAutoBudget(n), ft();
      },
      bumpMap() {
        pt(Qt);
      }
    },
    registerMapPan(n) {
      N(Ns, n, true);
    },
    registerEarthquake(n) {
      eu = n;
    },
    registerBudgetWait(n) {
      Zc = n;
    },
    get messageLog() {
      return Mr;
    },
    panMapTo(n, e, t = false) {
      var _a3;
      (_a3 = l(Ns)) == null ? void 0 : _a3(n, e, t);
    },
    registerSound(n) {
      Qc = n;
    },
    clearBudgetModalRequest() {
      N(Ri, false);
    },
    clearZoneStatus() {
      N(ks, {
        visible: false
      }, true);
    },
    get attachedSimulator() {
      return l(yt);
    },
    get totalFunds() {
      return l(Ms);
    },
    get cityYear() {
      return l(si);
    },
    get cityMonth() {
      return l(oi);
    },
    get cityName() {
      return l(Rs);
    },
    get cityFileName() {
      return l(ea);
    },
    get demandR() {
      return l(ta);
    },
    get demandC() {
      return l(na);
    },
    get demandI() {
      return l(ra);
    },
    get gameLevel() {
      return l(Is);
    },
    get simSpeed() {
      return l(Cs);
    },
    get simPasses() {
      return l(Fs);
    },
    get simPaused() {
      return l(Li);
    },
    get speedId() {
      return l(Io);
    },
    get tileSet() {
      return l(Co);
    },
    get optionsRevision() {
      return l(ia);
    },
    bumpOptions() {
      pt(ia);
    },
    get cityTax() {
      return l(Ls);
    },
    get mapRevision() {
      return l(Qt);
    },
    get mapCameraRevision() {
      return l(Bl);
    },
    bumpMapCameraRevision() {
      pt(Bl);
    },
    get mapView() {
      return l($l);
    },
    setMapView(n, e, t, r) {
      N($l, {
        x: n,
        y: e,
        w: t,
        h: r
      }, true);
    },
    get budgetRevision() {
      return l(Os);
    },
    get evaluationRevision() {
      return l(_s);
    },
    get historyRevision() {
      return l(sa);
    },
    get messageIndex() {
      return l(oa);
    },
    get messageX() {
      return l(aa);
    },
    get messageY() {
      return l(la);
    },
    get messagePicture() {
      return l(ca);
    },
    get messageImportant() {
      return l(ua);
    },
    get budgetModalRequested() {
      return l(Ri);
    },
    get zoneStatus() {
      return l(ks);
    },
    get cityPop() {
      return l(da);
    },
    get cityScore() {
      return l(fa);
    },
    get cityTime() {
      return l(ha);
    },
    get worldWidth() {
      var _a3, _b2;
      return ((_b2 = (_a3 = l(yt)) == null ? void 0 : _a3.micropolisengine) == null ? void 0 : _b2.WORLD_W) ?? 0;
    },
    get worldHeight() {
      var _a3, _b2;
      return ((_b2 = (_a3 = l(yt)) == null ? void 0 : _a3.micropolisengine) == null ? void 0 : _b2.WORLD_H) ?? 0;
    },
    getSnapshot() {
      var _a3, _b2, _c2, _d2;
      return {
        totalFunds: l(Ms),
        cityYear: l(si),
        cityMonth: l(oi),
        cityName: l(Rs),
        cityFileName: l(ea),
        demandR: l(ta),
        demandC: l(na),
        demandI: l(ra),
        gameLevel: l(Is),
        simSpeed: l(Cs),
        simPasses: l(Fs),
        simPaused: l(Li),
        cityTax: l(Ls),
        mapRevision: l(Qt),
        budgetRevision: l(Os),
        evaluationRevision: l(_s),
        historyRevision: l(sa),
        messageIndex: l(oa),
        messageX: l(aa),
        messageY: l(la),
        messagePicture: l(ca),
        messageImportant: l(ua),
        budgetModalRequested: l(Ri),
        zoneStatus: l(ks),
        cityPop: l(da),
        cityScore: l(fa),
        cityTime: l(ha),
        worldWidth: ((_b2 = (_a3 = l(yt)) == null ? void 0 : _a3.micropolisengine) == null ? void 0 : _b2.WORLD_W) ?? 0,
        worldHeight: ((_d2 = (_c2 = l(yt)) == null ? void 0 : _c2.micropolisengine) == null ? void 0 : _d2.WORLD_H) ?? 0
      };
    }
  }, Kr = 1e-6;
  function Lo(n, e, t) {
    return Math.max(e, Math.min(t, n));
  }
  class Qh {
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
      this.panX = Lo(e, this.panXMin, this.panXMax), this.panY = Lo(t, this.panYMin, this.panYMax);
    }
    panBy(e, t) {
      this.panTo(this.panX + e, this.panY + t);
    }
    panToKeepWorldAtScreen(e, t) {
      const r = this.effectiveZoom();
      if (Math.abs(r) < Kr || Math.abs(this.tileWidth) < Kr || Math.abs(this.tileHeight) < Kr) return;
      const [i, o] = e, [c, d] = t, h = i - (c - this.screenWidth * this.screenAnchorX) / (r * this.tileWidth), f = o - (d - this.screenHeight * this.screenAnchorY) / (r * this.tileHeight);
      this.panTo(h, f);
    }
    zoomTo(e) {
      this.zoom = Lo(e, this.zoomMin, this.zoomMax);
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
      if (Math.abs(r) < Kr || Math.abs(i) < Kr || Math.abs(o) < Kr) return t.fill(0), t[8] = 1, t;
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
  const Zh = [
    "ok",
    "space",
    "bounds",
    "points",
    "_constraints",
    "_meta"
  ];
  function ep(n) {
    return Zh.includes(n);
  }
  function tp(n) {
    return n ? Object.keys(n).filter((e) => !ep(e)) : [];
  }
  function np(n) {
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
  function rp(n, e) {
    return np({
      ok: (n == null ? void 0 : n.ok) ?? true,
      space: (n == null ? void 0 : n.space) ?? "screen",
      bounds: n == null ? void 0 : n.bounds,
      points: n == null ? void 0 : n.points,
      _constraints: n == null ? void 0 : n._constraints,
      _meta: n == null ? void 0 : n._meta,
      ...ip(n),
      ...e
    });
  }
  function ip(n) {
    if (!n) return {};
    const e = {};
    for (const t of tp(n)) e[t] = n[t];
    return e;
  }
  function sp(n, e) {
    let t = false;
    e.frame > n.frame && (n.frame = e.frame);
    for (const r of e.removed ?? []) r in n.values && (delete n.values[r], t = true);
    for (const [r, i] of Object.entries(e.updates ?? {})) {
      const o = n.values[r];
      (!o || JSON.stringify(o) !== JSON.stringify(i)) && (n.values[r] = i, t = true);
    }
    for (const [r, i] of Object.entries(e.propUpdates ?? {})) {
      const o = rp(n.values[r], i), c = n.values[r];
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
  function op(n) {
    return {
      frame: 0,
      values: {}
    };
  }
  function ap(n, e, t) {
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
  class Ha {
    constructor() {
      __publicField(this, "canvas");
      __publicField(this, "context");
      __publicField(this, "mapData", new Uint16Array(1));
      __publicField(this, "mopData", new Uint16Array(1));
      __publicField(this, "mapWidth", 120);
      __publicField(this, "mapHeight", 100);
      __publicField(this, "viewport", new Qh());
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
      this.canvas = e, this.context = t, this.mapData = r, this.mopData = i, this.mapWidth = o, this.mapHeight = c, this.atlasTileWidth = d, this.atlasTileHeight = h, this.tileLayers = f.map((b) => ap(b, d, h)), this.tileTextureURLs = this.tileLayers.map((b) => b.url), this.panXMax = this.mapWidth, this.panYMax = this.mapHeight, this.syncViewportMapSize();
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
      var _a3, _b2;
      const r = ((_a3 = this.canvas) == null ? void 0 : _a3.width) ?? 0, i = ((_b2 = this.canvas) == null ? void 0 : _b2.height) ?? 0, o = this.atlasTileWidth * 4 * this.zoom, c = this.atlasTileHeight * 4 * this.zoom;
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
  class lp extends Ha {
    constructor() {
      super(...arguments);
      __publicField(this, "atlases", []);
    }
    async initialize(e, t, r, i, o, c, d, h, f) {
      await super.initialize(e, t, r, i, o, c, d, h, f), this.context = t, this.zoom = 1, this.atlases = await Promise.all(this.tileLayers.map((b) => b.url ? cp(b) : null));
    }
    render() {
      var _a3;
      if (!this.canvas || !this.context) throw new Error("CanvasTileRenderer requires an initialized canvas and 2D context.");
      const e = this.atlases[this.tileLayer] ?? this.atlases.find((o) => o !== null);
      if (!e) return;
      this.syncViewportScreenScale(false);
      const t = Mh({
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
          tileset_url: ((_a3 = this.tileTextureURLs) == null ? void 0 : _a3[this.tileLayer]) ?? void 0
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
      const r = Rh(t, this.mapData, e, this.mopData), i = new Uint8ClampedArray(r.data);
      this.context.putImageData(new ImageData(i, r.width, r.height), 0, 0);
    }
  }
  async function cp(n) {
    const e = await up(n.url), t = document.createElement("canvas");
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
  function up(n) {
    return new Promise((e, t) => {
      const r = new Image();
      r.onload = () => e(r), r.onerror = () => t(new Error(`Failed to load tile atlas: ${n}`)), r.src = n;
    });
  }
  function dp(n, e, t) {
    const r = (n == null ? void 0 : n.strideX) ?? (n == null ? void 0 : n.tileWidth) ?? 16, i = (n == null ? void 0 : n.strideY) ?? (n == null ? void 0 : n.tileHeight) ?? 16, o = (n == null ? void 0 : n.atlasWidth) ?? e - ((n == null ? void 0 : n.atlasX) ?? 0), c = (n == null ? void 0 : n.atlasHeight) ?? t - ((n == null ? void 0 : n.atlasY) ?? 0), d = Math.max(1, Math.floor(o / r)), h = Math.max(1, Math.floor(c / i)), f = d * h, b = (n == null ? void 0 : n.tileCount) ?? f, w = (n == null ? void 0 : n.tilesPerSet) ?? b, g = Math.max(1, Math.ceil(w / d)), _ = Math.max(1, Math.floor(c / (g * i)));
    return {
      tilesPerRow: d,
      tilesPerSet: w,
      rowsPerSet: g,
      setsPerTexture: _,
      tileCount: b
    };
  }
  function fp(n) {
    return n.sampling === "pixel" || n.sampling === "nearest" ? 0 : 1;
  }
  class hp extends Ha {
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
      var _a3;
      if (!this.context) throw new Error("GL context or tileTextureURLs are not initialized.");
      const t = [];
      this.tilesTextures = [];
      for (let r = 0; r < this.tileLayerCount; r++) {
        const i = this.tilesTextures[r] = this.context.createTexture(), o = ((_a3 = this.tileLayers[r]) == null ? void 0 : _a3.url) || null;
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
              var _a4;
              if (!this.context) {
                h(new Error("GL context is not initialized."));
                return;
              }
              this.tilesWidth = f.width, this.tilesHeight = f.height, this.tileSetInfos[r] = dp(this.tileLayers[r], f.width, f.height), this.context.bindTexture(this.context.TEXTURE_2D, i), this.context.texImage2D(this.context.TEXTURE_2D, 0, this.context.RGBA, this.context.RGBA, this.context.UNSIGNED_BYTE, f), this.context.texParameteri(this.context.TEXTURE_2D, this.context.TEXTURE_WRAP_S, this.context.CLAMP_TO_EDGE), this.context.texParameteri(this.context.TEXTURE_2D, this.context.TEXTURE_WRAP_T, this.context.CLAMP_TO_EDGE), this.context.texParameteri(this.context.TEXTURE_2D, this.context.TEXTURE_MIN_FILTER, this.textureMinFilter(this.tileLayers[r])), this.context.texParameteri(this.context.TEXTURE_2D, this.context.TEXTURE_MAG_FILTER, this.textureMagFilter(this.tileLayers[r])), ((_a4 = this.tileLayers[r]) == null ? void 0 : _a4.mipmaps) === "gpu" && this.context.generateMipmap(this.context.TEXTURE_2D), d();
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
      this.context.uniform4f(this.tileProgramInfo.uniformLocations.tileSourceStride, e.tileWidth, e.tileHeight, e.strideX, e.strideY), this.context.uniform4f(this.tileProgramInfo.uniformLocations.tileSetInfo, t.tilesPerRow, t.tilesPerSet, t.rowsPerSet, t.setsPerTexture), this.context.uniform4f(this.tileProgramInfo.uniformLocations.tileAtlasRect, e.atlasX, e.atlasY, e.atlasWidth ?? this.tilesWidth - e.atlasX, e.atlasHeight ?? this.tilesHeight - e.atlasY), this.context.uniform4f(this.tileProgramInfo.uniformLocations.tilePolicy, t.tileCount, e.wrap === "repeat" ? 1 : 0, fp(e), 0), this.context.uniform2f(this.tileProgramInfo.uniformLocations.tileRotateLayer, this.tileRotate, this.tileLayer), this.context.activeTexture(this.context.TEXTURE0), this.context.bindTexture(this.context.TEXTURE_2D, this.mapTexture), this.context.texSubImage2D(this.context.TEXTURE_2D, 0, 0, 0, this.mapHeight, this.mapWidth, this.context.RED_INTEGER, this.context.UNSIGNED_SHORT, this.mapData), this.context.uniform1i(this.tileProgramInfo.uniformLocations.map, 0), this.context.activeTexture(this.context.TEXTURE1), this.context.bindTexture(this.context.TEXTURE_2D, this.mopTexture), this.context.texSubImage2D(this.context.TEXTURE_2D, 0, 0, 0, this.mapHeight, this.mapWidth, this.context.RED_INTEGER, this.context.UNSIGNED_SHORT, this.mopData), this.context.uniform1i(this.tileProgramInfo.uniformLocations.mop, 1);
      for (let r = 0; r < this.tileLayerCount; r++) {
        const i = this.tilesTextures[r], o = this.tileProgramInfo.uniformLocations.tiles[r], c = this.context.TEXTURE2 + r;
        this.context.activeTexture(c), this.context.bindTexture(this.context.TEXTURE_2D, i), this.context.uniform1i(o, 2 + r);
      }
      this.context.uniform2f(this.tileProgramInfo.uniformLocations.mapSize, this.mapHeight, this.mapWidth), this.context.bindBuffer(this.context.ARRAY_BUFFER, this.tileBufferInfo.position), this.context.vertexAttribPointer(this.tileProgramInfo.attributeLocations.position, 3, this.context.FLOAT, false, 0, 0), this.context.enableVertexAttribArray(this.tileProgramInfo.attributeLocations.position), this.updateScreenTileArray(), this.context.bindBuffer(this.context.ARRAY_BUFFER, this.tileBufferInfo.screenTile), this.context.vertexAttribPointer(this.tileProgramInfo.attributeLocations.screenTile, 2, this.context.FLOAT, false, 0, 0), this.context.enableVertexAttribArray(this.tileProgramInfo.attributeLocations.screenTile), this.context.bindBuffer(this.context.ELEMENT_ARRAY_BUFFER, this.tileBufferInfo.indices), this.context.drawElements(this.context.TRIANGLES, 6, this.context.UNSIGNED_SHORT, 0);
    }
  }
  const Ti = 24, pp = [
    1,
    1,
    1,
    1
  ], Oo = "", mp = `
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
  class gp {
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
        code: mp
      });
      this.pipeline = e.createRenderPipeline({
        layout: "auto",
        vertex: {
          module: r,
          entryPoint: "vs",
          buffers: [
            {
              arrayStride: Ti * 4,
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
      }), this.upload(Oo, 1, 1, new Uint8Array([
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
      const d = new Float32Array(c.length * Ti), h = [];
      let f = 0;
      for (const g of c) {
        const _ = g.sheetUrl ?? Oo, x = this.sheet(_);
        if (typeof x == "string") continue;
        const v = _ !== Oo;
        let k = v ? g.srcX ?? 0 : 0, M = v ? g.srcY ?? 0 : 0, A = v ? g.srcW ?? x.width : 1, B = v ? g.srcH ?? x.height : 1;
        g.flipX && ([k, A] = [
          k + A,
          -A
        ]), g.flipY && ([M, B] = [
          M + B,
          -B
        ]);
        const P = g.color ?? pp, T = f * Ti;
        d.set([
          g.x,
          g.y,
          g.w,
          g.h,
          k,
          M,
          A,
          B
        ], T), d.set(P, T + 8), d.set(g.color2 ?? P, T + 12), d.set([
          g.dash ?? 0,
          g.axis === "y" ? 1 : 0,
          g.origin ?? 0,
          g.offset ?? 0
        ], T + 16), d.set([
          g.opacity ?? 1,
          g.rotation ?? 0,
          g.pivotX ?? g.x + g.w / 2,
          g.pivotY ?? g.y + g.h / 2
        ], T + 20);
        const F = h[h.length - 1];
        F && F.bindGroup === x.bindGroup ? F.count++ : h.push({
          bindGroup: x.bindGroup,
          first: f,
          count: 1
        }), f++;
      }
      if (!f) return;
      const b = f * Ti * 4;
      let w = this.buffers[o] ?? null;
      (!w || w.size < b) && (w == null ? void 0 : w.destroy(), w = this.buffers[o] = this.device.createBuffer({
        size: Math.max(1024, 2 ** Math.ceil(Math.log2(b))),
        usage: GPUBufferUsage.VERTEX | GPUBufferUsage.COPY_DST
      })), this.device.queue.writeBuffer(w, 0, d, 0, f * Ti), e.setPipeline(this.pipeline), e.setVertexBuffer(0, w);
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
      return t || (this.sheets.set(e, "loading"), vp(e).then(({ width: r, height: i, data: o }) => {
        var _a3;
        this.upload(e, r, i, o), (_a3 = this.onSheetLoaded) == null ? void 0 : _a3.call(this);
      }).catch(() => this.sheets.set(e, "failed")), "loading");
    }
  }
  async function vp(n) {
    const e = await fetch(n);
    if (!e.ok) throw new Error(`sprite sheet ${n}: ${e.status}`);
    const t = await createImageBitmap(await e.blob(), {
      premultiplyAlpha: "none",
      colorSpaceConversion: "none"
    }), i = new OffscreenCanvas(t.width, t.height).getContext("2d");
    i.drawImage(t, 0, 0);
    const o = i.getImageData(0, 0, t.width, t.height);
    return yp(o.data), {
      width: o.width,
      height: o.height,
      data: o.data
    };
  }
  function yp(n) {
    for (let i = 3; i < n.length; i += 4) if (n[i] < 255) return;
    const [e, t, r] = [
      n[0],
      n[1],
      n[2]
    ];
    for (let i = 0; i < n.length; i += 4) n[i] === e && n[i + 1] === t && n[i + 2] === r && (n[i + 3] = 0);
  }
  const ru = 9, No = ru * 4, wp = `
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
  class bp {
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
        code: wp
      });
      this.pipeline = e.createRenderPipeline({
        layout: "auto",
        vertex: {
          module: r,
          entryPoint: "vs",
          buffers: [
            {
              arrayStride: No * 4,
              stepMode: "instance",
              attributes: Array.from({
                length: ru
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
      var _a3;
      if (!o.length) return;
      this.device.queue.writeBuffer(this.frameBuffer, 0, new Float32Array([
        t,
        r,
        i,
        0
      ]));
      const c = new Float32Array(o.length * No);
      o.forEach((h, f) => {
        const b = f * No;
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
      (!this.buffer || this.buffer.size < d) && ((_a3 = this.buffer) == null ? void 0 : _a3.destroy(), this.buffer = this.device.createBuffer({
        size: Math.max(1024, 2 ** Math.ceil(Math.log2(d))),
        usage: GPUBufferUsage.VERTEX | GPUBufferUsage.COPY_DST
      })), this.device.queue.writeBuffer(this.buffer, 0, c), e.setPipeline(this.pipeline), e.setBindGroup(0, this.bindGroup), e.setVertexBuffer(0, this.buffer), e.draw(6, o.length);
    }
  }
  function Sp() {
    return {
      sprites: [],
      extra: [],
      tileCursors: [],
      pointers: [],
      cursorScale: "auto",
      cursorSteps: Lh,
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
  function _p(n, e, t) {
    const r = n.atlasWidth ?? e - n.atlasX, i = n.atlasHeight ?? t - n.atlasY, o = Math.max(1, Math.floor(r / n.strideX)), c = Math.max(1, Math.floor(i / n.strideY)), d = o * c, h = n.tileCount ?? d, f = n.tilesPerSet ?? h, b = Math.max(1, Math.ceil(f / o)), w = Math.max(1, Math.floor(i / (b * n.strideY)));
    return {
      tilesPerRow: o,
      tilesPerSet: f,
      rowsPerSet: b,
      setsPerTexture: w,
      tileCount: h
    };
  }
  class pr extends Ha {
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
      __publicField(this, "overlays", Sp());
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
      }), this.mapTexture = this.createUint16Texture(this.mapHeight, this.mapWidth), this.mopTexture = this.createUint16Texture(this.mapHeight, this.mapWidth), this.pipeline = this.createPipeline(), this.overlayGpu = new gp(this.device, this.presentationFormat), this.frameGpu = new bp(this.device, this.presentationFormat), this.overlayGpu.onSheetLoaded = () => {
        var _a3;
        return (_a3 = this.onNeedsRender) == null ? void 0 : _a3.call(this);
      }, this.tileLayersGpu = await Promise.all(this.tileLayers.map((g) => g.url ? this.loadTileLayer(g) : null));
    }
    render() {
      var _a3, _b2, _c2;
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
      (_a3 = this.overlayGpu) == null ? void 0 : _a3.encode(o, d, h, [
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
      return e.cursorScale !== "auto" ? Math.max(1, Math.round(e.cursorScale)) : Ih(this.devicePixelsPerTile(), e.cursorSteps);
    }
    animating() {
      return this.overlays.show.tileCursors && this.overlays.tileCursors.some((e) => !!e.march || !!e.throb);
    }
    tileCursorLayer(e) {
      const t = this.overlays, r = Dl[t.palette] ?? Dl.x11, i = this.cursorUnit(), o = t.cursorStyle, c = 0.5 - 0.5 * Math.cos(2 * Math.PI * e / this.throbPeriod);
      return t.tileCursors.map((d) => {
        const [h, f] = this.worldTileToDevice(d.tileX, d.tileY), [b, w] = this.worldTileToDevice(d.tileX + d.tilesW, d.tileY + d.tilesH), g = i + Math.round((d.throb ?? 0) * i * c), _ = Ch(d, r, o.look ?? "bevel");
        return {
          l: cs(h),
          t: cs(f),
          r: cs(b),
          b: cs(w),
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
      return e.pointers.flatMap((r) => Fh(r, t));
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
      const o = kp(r * 2, 256), c = new Uint8Array(o * i), d = new Uint8Array(t.buffer, t.byteOffset, t.byteLength);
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
      const t = await xp(e.url), r = this.device.createTexture({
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
        info: _p(e, t.width, t.height)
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
  function kp(n, e) {
    return Math.ceil(n / e) * e;
  }
  async function xp(n) {
    const e = await new Promise((t, r) => {
      const i = new Image();
      i.onload = () => t(i), i.onerror = () => r(new Error(`Failed to load tile texture: ${n}`)), i.src = n;
    });
    return createImageBitmap(e);
  }
  const Tp = [
    "webgpu",
    "canvas"
  ];
  function iu(n, e = {}) {
    const t = e.prefer ?? Tp;
    for (const r of t) {
      if (r === "webgpu" && typeof navigator < "u" && navigator.gpu) {
        const i = n.getContext("webgpu");
        if (i) return {
          backend: "webgpu",
          renderer: new pr(),
          context: i,
          webglContext: null
        };
      }
      if (r === "webgl") {
        const i = n.getContext("webgl2");
        if (i) return {
          backend: "webgl",
          renderer: new hp(),
          context: i,
          webglContext: i
        };
      }
      if (r === "canvas") {
        const i = n.getContext("2d");
        if (i) return {
          backend: "canvas",
          renderer: new lp(),
          context: i,
          webglContext: null
        };
      }
    }
    return null;
  }
  let su = K(Tt([])), ou = K(Tt([]));
  function Ep(n) {
    N(ou, n, true);
  }
  function Ap(n) {
    N(su, n, true);
  }
  function $i() {
    return [
      ...l(ou),
      ...l(su)
    ].sort((n, e) => (n.zIndex ?? 0) - (e.zIndex ?? 0));
  }
  const Pp = [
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
  function Mp(n, e) {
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
  const Js = {
    fullSpeedScreenPxPerSec: 2400,
    rampMs: 2e3,
    minFactor: 0.15,
    curve: "smoothstep"
  };
  function Rp(n, e) {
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
  function Ip(n, e = Js) {
    if (e.rampMs <= 0) return 1;
    const t = Rp(n / e.rampMs, e.curve);
    return e.minFactor + (1 - e.minFactor) * t;
  }
  const Cp = {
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
  function Fp(n, e, t, r = Js) {
    const i = Ip(e, r), o = r.fullSpeedScreenPxPerSec * i, [c, d] = Cp[n];
    return {
      screenDx: c * o * t,
      screenDy: d * o * t
    };
  }
  function Lp(n, e, t = Js) {
    let r = 0, i = 0;
    for (const o of Object.keys(n)) {
      const c = n[o];
      if (c == null) continue;
      const d = Fp(o, c, e, t);
      r += d.screenDx, i += d.screenDy;
    }
    return {
      screenDx: r,
      screenDy: i
    };
  }
  function Op(n, e, t, r = 1, i = 1) {
    const o = n.worldTileToScreenRect(e, t, r, i);
    return {
      x: o.x,
      y: o.y,
      w: o.w,
      h: o.h
    };
  }
  const Np = {
    edgePx: 64,
    maxVelocityPxPerSec: 1200,
    ramp: (n) => n * n
  };
  function ds(n, e) {
    return n >= e.edgePx ? 0 : e.ramp(Math.min(1, Math.max(0, (e.edgePx - n) / e.edgePx)));
  }
  function Dp(n, e, t, r, i = Np) {
    const o = (ds(t - n, i) - ds(n, i)) * i.maxVelocityPxPerSec, c = (ds(r - e, i) - ds(e, i)) * i.maxVelocityPxPerSec;
    return {
      vx: o,
      vy: c
    };
  }
  class au {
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
      var _a3;
      try {
        (_a3 = this.cutSource) == null ? void 0 : _a3.stop();
      } catch {
      }
      this.cutSource = null;
    }
  }
  const pa = "cabinet-voice", zl = [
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
  ], Hl = [
    ...zl.map((n) => new RegExp(`^${n} \\((Premium|Enhanced)\\)`)),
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
    ...zl.map((n) => new RegExp(`^${n}\\b`)),
    /^Microsoft (Zira|Hazel|Susan)\b/
  ], Up = /^(Albert|Bad News|Bahh|Bells|Boing|Bubbles|Cellos|Deranged|Good News|Hysterical|Jester|Junior|Organ|Pipe Organ|Superstar|Trinoids|Whisper|Wobble|Zarvox|Ralph|Fred|Grandma|Grandpa|Eddy|Flo|Reed|Rocko|Sandy|Shelley)\b/, Vl = (n) => {
    const e = Hl.findIndex((t) => t.test(n.name));
    return e < 0 ? Hl.length + (Up.test(n.name) ? 1 : 0) : e;
  }, Yl = [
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
  ], ma = "cabinet-voice-you", Nr = {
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
  }, at = Tt({
    name: "",
    you: "",
    voices: [],
    volume: Nr.volume.normal,
    rate: Nr.rate.normal,
    pitch: Nr.pitch.normal
  });
  let ql = false;
  function jl() {
    var _a3;
    const n = ((_a3 = globalThis.speechSynthesis) == null ? void 0 : _a3.getVoices()) ?? [];
    at.voices = n.filter((e) => /^en\b/i.test(e.lang)).sort((e, t) => Vl(e) - Vl(t) || e.name.localeCompare(t.name));
  }
  function $r() {
    if (!(ql || typeof window > "u" || !globalThis.speechSynthesis)) {
      ql = true, at.name = localStorage.getItem(pa) ?? "", at.you = localStorage.getItem(ma) ?? "";
      for (const [n, e] of Object.entries(Nr)) {
        const t = Number(localStorage.getItem(e.key) ?? NaN);
        at[n] = Number.isFinite(t) ? Math.min(e.max, Math.max(e.min, t)) : e.normal;
      }
      jl(), speechSynthesis.addEventListener("voiceschanged", jl);
    }
  }
  function Gl(n, e) {
    const t = Nr[n];
    at[n] = Math.min(t.max, Math.max(t.min, e)), at[n] === t.normal ? localStorage.removeItem(t.key) : localStorage.setItem(t.key, String(at[n]));
  }
  function Bp() {
    return $r(), {
      volume: at.volume,
      rate: at.rate,
      pitch: at.pitch
    };
  }
  function $p(n) {
    at.name = n, n ? localStorage.setItem(pa, n) : localStorage.removeItem(pa);
  }
  function ga() {
    return $r(), at.voices.find((n) => n.name === at.name) ?? at.voices[0] ?? null;
  }
  const Wp = () => {
    var _a3;
    return ((_a3 = at.voices[0]) == null ? void 0 : _a3.name) ?? "";
  }, zp = () => {
    var _a3;
    return ((_a3 = lu()) == null ? void 0 : _a3.name) ?? "";
  };
  function Hp(n) {
    at.you = n, n ? localStorage.setItem(ma, n) : localStorage.removeItem(ma);
  }
  function lu() {
    var _a3;
    $r();
    const n = (_a3 = ga()) == null ? void 0 : _a3.name, e = at.voices.filter((r) => r.name !== n), t = (r) => {
      const i = Yl.findIndex((o) => o.test(r.name));
      return i < 0 ? Yl.length : i;
    };
    return [
      ...e
    ].sort((r, i) => t(r) - t(i))[0] ?? ga();
  }
  function Vp() {
    return $r(), at.voices.find((n) => n.name === at.you) ?? lu();
  }
  function Qs(n, e = ga()) {
    const t = new SpeechSynthesisUtterance(n);
    return e && (t.voice = e, t.lang = e.lang), Object.assign(t, Bp()), t;
  }
  const Yp = (n) => Qs(n, Vp()), Va = [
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
  ], Ya = Va.flatMap((n) => n.tools), Vi = Object.fromEntries(Ya.map((n) => [
    n.id,
    n
  ])), qp = Object.fromEntries(Ya.filter((n) => n.shortcut && !n.disabled).map((n) => [
    n.shortcut.toLowerCase(),
    n.id
  ]));
  function qa(n) {
    return "$" + n.cost.toLocaleString("en-US");
  }
  function cu(n) {
    return `${n.label} ${qa(n)}`;
  }
  function jp(n, e) {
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
  const uu = {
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
  }, Gp = {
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
  function Xp(n, e, t, r) {
    const i = Gp[n];
    if (!i) return false;
    const o = Ds(e, t, n);
    for (let c = o.y; c < o.y + o.h; c++) for (let d = o.x; d < o.x + o.w; d++) {
      const h = r(d, c);
      if (h !== null && h >= i[0] && h <= i[1]) return true;
    }
    return false;
  }
  const Kp = (n) => uu[n] ?? 1;
  function Ds(n, e, t) {
    const r = uu[t];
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
  function Jp(n, e, t = false) {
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
  function Qp(n, e, t, r, i = false) {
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
  const du = "micropolis-sound";
  function Zp() {
    var _a3;
    const n = {
      effects: true,
      volume: 0.7,
      speech: true,
      speechSource: "custom",
      disabledVolume: 0.3,
      sorry: true
    };
    try {
      const e = JSON.parse(((_a3 = globalThis.localStorage) == null ? void 0 : _a3.getItem(du)) ?? "{}");
      return typeof e.speakPies == "boolean" && e.speech === void 0 && (e.speech = e.speakPies), delete e.speakPies, {
        ...n,
        ...e
      };
    } catch {
      return n;
    }
  }
  const ht = Tt(Zp()), Bn = new au((n) => `/sounds/${n}.mp3`), fi = new au((n) => `/sounds/${n}.mp3`), em = {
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
  }, tm = {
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
  function nm(n) {
    return tm[n] ?? null;
  }
  const ja = (n) => `tools.${n}.label`;
  function rm(n) {
    return typeof n.action == "string" && n.action in Vi ? ja(n.action) : n.submenu && n.label ? `pies.${n.label.toLowerCase()}.label` : null;
  }
  const Dn = Tt({
    last: ""
  });
  function im() {
    if (!ht.speech) {
      Dn.last = "Speech is off";
      return;
    }
    if (ht.speechSource === "synth" && !globalThis.speechSynthesis) {
      Dn.last = "This browser has no speech synthesizer";
      return;
    }
    Dn.last = "Trying\u2026", nr = {
      token: "",
      at: 0,
      heard: false
    }, Ga(ja("road"), "Road"), setTimeout(() => {
      Dn.last === "Trying\u2026" && (Dn.last = "Nothing started in two seconds: the synthesizer may be stuck. Reloading the page usually frees it.");
    }, 2e3);
  }
  let nr = {
    token: "",
    at: 0,
    heard: false
  };
  const sm = 2e3;
  let Us = false;
  function Oi() {
    Us || (Us = true, Dn.last = "This browser's synthesizer does not speak: using the recordings instead");
  }
  let Xl = false;
  function om() {
    const n = globalThis.speechSynthesis;
    if (Xl || !n) return;
    if (Xl = true, !n.getVoices().length && vu()) return Oi();
    const e = new SpeechSynthesisUtterance(".");
    e.volume = 0;
    let t = false;
    e.onstart = e.onend = () => {
      t = true;
    }, e.onerror = (r) => {
      t = true, r.error !== "interrupted" && r.error !== "canceled" && Oi();
    }, n.speak(e), setTimeout(() => {
      t || (n.cancel(), Oi());
    }, 2e3);
  }
  function Ga(n, e, t = 1) {
    if (!ht.speech || !e) return;
    fi.stopCut();
    const r = {
      token: n ?? e,
      at: performance.now(),
      heard: false
    };
    nr = r, !Us && globalThis.speechSynthesis && vu() && speechSynthesis.getVoices().length === 0 && Oi();
    const o = (ht.speechSource === "custom" || Us) && n ? nm(n) : null;
    if (!o) return va(e, t, r);
    fu(), fi.play(o, {
      cut: true,
      volume: at.volume * t
    }).then((c) => {
      nr === r && (c ? (r.heard = true, Dn.last = `Recording said "${e}"`) : va(e, t, r));
    });
  }
  function fu() {
    const n = globalThis.speechSynthesis;
    return !n || !(n.speaking || n.pending) ? false : (n.cancel(), true);
  }
  function va(n, e, t) {
    const r = globalThis.speechSynthesis;
    if (!r) return;
    const i = (o = true) => {
      if (nr !== t) return;
      const c = Qs(n);
      c.onend = () => {
      }, c.volume *= e, c.onstart = () => {
        t.heard = true, Dn.last = `Synthesizer said "${n}"${c.voice ? ` (${c.voice.name})` : ""}`;
      }, c.onerror = (d) => {
        d.error !== "interrupted" && d.error !== "canceled" && (Dn.last = `Synthesizer could not say "${n}": ${d.error}`);
      }, r.paused && r.resume(), r.speak(c), setTimeout(() => {
        nr !== t || t.heard || (r.cancel(), o ? setTimeout(() => i(false), 30) : Oi());
      }, 900);
    };
    fu() ? setTimeout(() => i(), 30) : i();
  }
  function hu() {
    var _a3;
    Bn.enabled = ht.effects, Bn.volume = ht.volume, fi.enabled = ht.speech;
    try {
      (_a3 = globalThis.localStorage) == null ? void 0 : _a3.setItem(du, JSON.stringify(ht));
    } catch {
    }
  }
  function Ar(n) {
    var _a3;
    Object.assign(ht, n), hu(), (n.speech === false || n.speechSource) && ((_a3 = globalThis.speechSynthesis) == null ? void 0 : _a3.cancel(), fi.stopCut());
  }
  function am() {
    hu(), $r();
    const n = () => {
      Bn.unlock(), fi.unlock(), om();
    };
    return addEventListener("pointerdown", n, {
      capture: true
    }), addEventListener("keydown", n, {
      capture: true
    }), Y.registerSound((e, t) => {
      Bn.play(t.replace("-", ""));
    }), () => {
      removeEventListener("pointerdown", n, {
        capture: true
      }), removeEventListener("keydown", n, {
        capture: true
      }), Y.registerSound(null);
    };
  }
  function lm(n) {
    const e = em[n];
    e && Bn.play(e[0], {
      speed: e[1] / 100
    });
  }
  function cm(n) {
    var _a3;
    const e = ja(n);
    nr.token === e && nr.heard && performance.now() - nr.at < sm || Ga(e, ((_a3 = Vi[n]) == null ? void 0 : _a3.label) ?? n);
  }
  const Kl = 0.6, um = 1.8;
  function pu() {
    if (!ht.sorry) {
      Bn.play("bop", {
        volume: 0.5,
        speed: 0.6
      });
      return;
    }
    const n = Kl * (um / Kl) ** Math.random();
    Bn.play("Sorry", {
      speed: n
    });
  }
  function mu(n) {
    if (!n) return;
    if (!ht.speech) {
      Bn.play("woosh", {
        volume: 0.4
      });
      return;
    }
    const e = n.label ?? "";
    Ga(rm(n), n.submenu && e ? `${e}?` : e, n.disabled ? ht.disabledVolume : 1);
  }
  let gu = false;
  function vu() {
    return gu || performance.now() > 3e3;
  }
  globalThis.speechSynthesis && ((_a2 = speechSynthesis.addEventListener) == null ? void 0 : _a2.call(speechSynthesis, "voiceschanged", () => {
    gu = true;
  }));
  function dm() {
    const n = {
      token: "thanks",
      at: performance.now(),
      heard: false
    };
    nr = n, fi.stopCut(), va("Thank you!", 1, n);
  }
  function fm() {
    Bn.play("bop", {
      volume: 0.8,
      speed: 0.7
    });
  }
  function yu() {
    Bn.play("bop", {
      volume: 0.6
    });
  }
  function wu() {
    Bn.play("oop", {
      volume: 0.8
    });
  }
  function hm(n, e, t = 1) {
    const [r, i] = n, [o, c] = e, d = o - r, h = c - i;
    if (d === 0 && h === 0) return [];
    const f = [];
    if (t <= 1) {
      let w = r, g = i;
      const _ = Math.sign(d), x = Math.sign(h), v = Math.abs(d), k = Math.abs(h);
      let M = 0, A = 0;
      for (; M < v || A < k; ) A >= k || M < v && (M + 0.5) / v < (A + 0.5) / k ? (w += _, M++) : (g += x, A++), f.push([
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
      ], x = f[f.length - 1];
      (!x || x[0] !== _[0] || x[1] !== _[1]) && f.push(_);
    }
    return f;
  }
  const Xa = "smoke-puff", pm = 1, mm = "airplane", gm = 3, vm = "x11-sprite-plane.png", ym = 48, wm = 48, bm = {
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
  }, Sm = [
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
  ], _m = {
    schema_version: pm,
    id: mm,
    engineType: gm,
    sheet: vm,
    frameWidth: ym,
    frameHeight: wm,
    defaultMeasurements: bm,
    frames: Sm
  }, km = 1, xm = "helicopter", Tm = 2, Em = "x11-sprite-chopper.png", Am = 32, Pm = 32, Mm = {
    hotspot: {
      kind: "attachment",
      x: 40,
      y: -8
    }
  }, Rm = [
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
  ], Im = {
    schema_version: km,
    id: xm,
    engineType: Tm,
    sheet: Em,
    frameWidth: Am,
    frameHeight: Pm,
    defaultMeasurements: Mm,
    frames: Rm
  }, Cm = 1, Fm = "train", Lm = 1, Om = "x11-sprite-train.png", Nm = 32, Dm = 32, Um = {
    hotspot: {
      kind: "attachment",
      x: 40,
      y: -8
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
  ], $m = {
    schema_version: Cm,
    id: Fm,
    engineType: Lm,
    sheet: Om,
    frameWidth: Nm,
    frameHeight: Dm,
    defaultMeasurements: Um,
    frames: Bm
  }, Wm = 1, zm = "ship", Hm = 4, Vm = "x11-sprite-ship.png", Ym = 48, qm = 48, jm = {
    hotspot: {
      kind: "attachment",
      x: 48,
      y: 0
    }
  }, Gm = [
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
  ], Xm = {
    schema_version: Wm,
    id: zm,
    engineType: Hm,
    sheet: Vm,
    frameWidth: Ym,
    frameHeight: qm,
    defaultMeasurements: jm,
    frames: Gm
  }, Km = 1, Jm = "monster", Qm = 5, Zm = "x11-sprite-monster.png", eg = 48, tg = 48, ng = {
    hotspot: {
      kind: "attachment",
      x: 40,
      y: 16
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
  ], ig = {
    schema_version: Km,
    id: Jm,
    engineType: Qm,
    sheet: Zm,
    frameWidth: eg,
    frameHeight: tg,
    defaultMeasurements: ng,
    frames: rg
  }, sg = 1, og = "tornado", ag = 6, lg = "x11-sprite-tornado.png", cg = 48, ug = 48, dg = {
    hotspot: {
      kind: "attachment",
      x: 40,
      y: 36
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
  }, pg = 1, mg = "explosion", gg = 7, vg = "x11-sprite-explode.png", yg = 48, wg = 48, bg = {
    hotspot: {
      kind: "attachment",
      x: 40,
      y: 16
    }
  }, Sg = [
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
  ], _g = {
    schema_version: pg,
    id: mg,
    engineType: gg,
    sheet: vg,
    frameWidth: yg,
    frameHeight: wg,
    defaultMeasurements: bg,
    frames: Sg
  }, kg = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAhAAAAAwCAYAAABAM0OWAAAOXElEQVR42u1d7XXjKhAd3tkmsg2kDEtlpAGnDKQynAZchlAZbiApg/cjHi3GfAgJoUGee05Odp3EBsTM3LnAAMBgMBgMBoORCMFDwGDkwzAMuus6aJpmek0pBUqN0DSnp9e7roO2bdkOGQwGw8TpdNI8CoxXgvZASqmHYXh6fRgGthEGg1El/tuaPDCJYLwSlFLO103lgXH8xAm/eDQYjBWZGGdY7FBiONoccSkNtgIxDEPVtsF2Hbd3rbU+nU5aSsljxWCkOtBXD5xSygdHwgTCP1eOGJBchKF24nD0Z5aLQGittZFHMYlgMFIczD1Y6mEYXtJ4pJST80BHwgTC7WiPHIyQMKACcTRixHM6njwwiWAwFmYor0ggTPKAZIqdh588HJlAYD+P1D97iYZJhNsHoO0ziWAwEh3M+fz9kgTCRR5eVYV5dfIAAHA+fx+yj0wi5pMIe6yO6gseOgmgD9OfA/RlK2x2CuPr6+9LOoyu6wDg3278rutAKQV93/NZfwDQGrTvpMKRHKmLNB5pGcOGUgq0pulo9VNsK4O+74VSCq7X94fTOV3XQS4SQSnAoe9DQ68dU38084fiBOJ8/qbv6Cf724Y8oOMoSR4oZwG/Wap+cDRKqUMXUjoqkW7bVthBEUDTPLZtmPhDkCtEIt7eLtC2bTYSYSoaEyvX+0c5+6gyhTbl7A+rJqxAPE7uyf7WSeku8tC2Lby9XYorD1SzgNPppE1VprQj3ws1EOkcc86c/5RIhB3E9ggKfd8LKeUqJQL3UQ3DoH19qD1gk48XrJqUAfU9EDoAbO9cJ2jvecC+79VnVw0CCuTBN9ZHlPT1r/lqKaU290BIKQ+1nupa36e2J4JS5c+7T5i9JwKPfvuqmFLbV+Fr41Hmdy1trn3cscgM6U2UZuCPEQmfM3SRB7gHDkpGTM2p2DURco4XBcOx9kA8zKc9A1jOsTE3CPqIxN7kkGKbkFT6SEQKaaC2Cdk8fXcEAmHHiBo2Ch9i7Gs5hZFioDaZoKY8UMwC7LaYioNZrU9Kqa26GasNnooDshWIvTPxNW0w3wPH2rQJF5HYmzCZ7aASbENKRCyxoXyXiq/ttZ7QoajyzCX2VY99DQpEKonwGTkV5YFqFhCqvmiSCBzbpe19eo4ElgpcCsQujtDyhUuCjusZ+dQ5ChU3fctmVHxRSIlI8UUl7HQtgdhzOXdNn+z+GAUSmfSwAhGf+D5joKg81JoFuArtpBIAqmuvVBSItZkrEpCaJN2QTVNqo0+JmIOt7HBpwA0lY3vM/bVF3Hx32uzRj7lEqMZll+oJhM/JziEPVJSHWD9qUoFSlAifs6UUICgtYaTOCV9Qo7z5FR3uVnaQU2FZokRsMY9s37bGjqnsPcE+remPa0mudFBO6Yfd5hpUkyfjNe/BSD3VQDVr2VJ5yO2QfBknxWdgr1GnOMlQxkNlPlHbA7FkrFzkgfImrZAdr7WxnOvLVpXaWSRiq0CcgyBSOykSIEX/Nv7e/50yj0rHs1QCUXLc/+QkDk3TAH59fv4AwG36+b0io1ZKwTiOJAsH9X0vmqZ5Omdtn3MH+K3zIKWEpmlAKaXX9AmrVeIEWFNYyXdGHJ/LOI6kxhzH9j6OU/vv4619dTSklN7z8JQqXX59/YXLZf84a46tayxD42wX/rKeEbkExtXPUP/X2NpaezLbdL2+A8Dj+Nq+Z4eia3oYhn/tbVtQw+BsR2yMS9ul+XlN0zh9q7r3zRecXW1GXwozl1m7rlsV88w23PsA5jOZ016llPbZ65r2/cllsMagTo7z42NwDjxlItG2rTCLtbjIw/X6PpGHXI6oRMDIQXa2IG0AoLu+h0brWSQiVExnKyertdZIdOzPM0mQ/frPz2eQ+Pj+3vyZEELknte2A2ma5sm5esmDENBJSbI8u+2HctpYaN6tsXv8rtQF2raHYRjA5X+2HG878BgBF9YGXHOeQcLepvWBd5zGDhOU3M8wJU4u7Qu2Hcc2JPwtTaqGYdBLxvvPmgFxEQfEbwW+W9DIqRKJtm0Fyj4h5WGLzN7HlHOQEqoqRN/3AqTUnScLM0lEzAFsmeW4GLwvG8fXbQXCtpdQNp/b0YUyRHveucjD9foOTQNkyYNPfZg7P4Zh0Jhhm76gRFvnKBHbZuvjkxL4e7/JvurZ0sD2O6Yn6LrnMS6phLRtC6fTaRWJwOfRNM2kVqMKYRI8+/+u111/syYeJBOIueuePgXC838NAFkyrS0Chk95ML9vmdmbbD8kIc6RESmqEEgi+r4HKaW+Xj+dJCIWVE2WvjV842y/7itl7fr7LWR21/iESIRNnE3y8PZ2ASHKEIfT6aSXBs3QHLg7Yq8PUx5p2EVc1841nz/0KREQWNJbn7j8C7aWX9sriZsC79Lga5J1s4z++/sVvr7+TraJ1y6cz9/T6ymv+X7ncnmD0+k0EcA1CgQ+i3EcRdM0WkoJSimQUj7MR58yju1A0uAgGNsuYaRumAopELHP2JtI+O62cJGHHJliQD4UPgcX2lATM/pUKTGHnJhCJKQEJ4mIBZRN1SwhHurLh4KwTaRdeyBmy+wZTWEcR6GUimbpPvJQQnVA4uBa0tkDWmttElMzO1dqXPx45syfmBqXl0A0ziW49/frNI/NgLsmsPrew/xuBjycuxlIifjt60X/Bt4L+vv7b1wAX//n62/3RPhmJMQ3uN1O8PFh/+zxd5S6TX3ItQfiHh8fSIAZJ1wbJo0Yln3eRN9QA+glF3OYnTQlmBSHLWa0rwR5QAfqIg+m011q2FqD7jr5JB8mj9mGQPmsFJG4b+x7yMJiROK+PLNp21KJ9OfnD1wubw/Z/9xnugWRNi81c81hx02pIAstWeDOdhyncRyBwkGP0HgtmW9IkkLzwNj34LSBvu+F1lrnmiOuJau2bQXu/VlDiubYbizor+mTY1/UtDE0pOiGNmqX8oNmsjhnLPB3TeVly7bGFQjLgNOk21v097zvqXXW7CsWFIQQIqQ8zMkcli4N+OTDHDIpFTlxmRIhdWxn+lzVJZ8Q8TspU5byUk9hbK3AuezNRR5wya7UfodxHIVNIpCExTLWOVnt3O92xn27dQ+b8SzCujrbdz0fHHOfDaCCqAF07kTLDLh2thtZQo2qWyVPkYSWNM12+trkShi3Dsg5xsxu767L1XohwKoDkVoyutQZc1eVPV+dh63OObvOYGPdhvP5W5/P3xoAnv699vuc38Hz7mabSqpBc8/I71VjIXbxkV0HwlWYZq9z5ZEiUdoY/+KwL+qa82XO09AX9mvOl92mHHMu5EdcS5Nzik3lmMe+mglzS8TXcGPo2udUW1Xlrf1KfAlj4fG1z88f+Pi4PWSHexxfmyNH+45qutZ9tzhC6JMPzZ8vYZ85pcTS2QOOM2YRPz+f8PFx8y5nlFi+iDlg16kkIQTo+/FUcwkD/79HhmAuY/iUB3PJrvSzX9OvOftkfIrKnFMYZrBesmwZ8h+h95NS6pgNrPGXJmlY+qxNm3X59BrmUMwvl1Yf1rZ5b7+4uBNA/DKtNRUmc1e6i5WRfbgyOVA5Dd9rTqZWE/OPVeujVOnUViRcCsTe7cU2hpQH+5puyqWr59pmrB+YYYdU0LWVKNcorqGqrRSqglK7CyNXjKipD3Ypa6gRpuRGmUC4yEOqMedYeoldZGNLiKHPqF1GDJXiDkm5FLNhLOm+11JFyjibxNkmDzU5UN89GDmJ0Jr3WmOTUsrJ/lOeTanbUUO2W2scq+1iqurJAwUFYo7BeMlDwuVYuS5yymngsQttKBtBjPzElAiK/aFyF0aMPPiUB8q3WZZSCLfKaJe0x/ZbthIXyka37n9tNwGn+qPa2lw1gdhLgXAZjG00pnxrG1lqW6ldJV2rjJh6pXoNSgRFArFEeahNxdr6Ns7FBMLiEEuDublkYauXoWe4NXmi5gtzJaI19WOy78Q6P6xARCayy7gMmRmy7qre8eHVdhvnHOWhViUCM3sqBGKt8lCTLB0ipHu2a4t5in4s9PxK2L5P/ayZQFSfzbMCsdyofI4Pg2lOo8p5pCqHg6ola0wJWLiHAJ8bdSWCkgIRUh7MIJRy5JoyifDZP4W5sYWPMFWXvdbuXfOm9jjGBKKwYdjZobn7fG8nYi5bbGFUFCZaTeuQc3bM26QhpHZRCxRUFIiQ8hDKaOeQCcrLGUfa0JcawPGZl7T7oxEICoryaxGI3/qR2qVA7PUQkETEjkoe0YlQNuS5xCFV8aIU3CgoEDHlYY79zCES1G2htuOoeey+rM+15xpHRMZiBcImEPvufoaXyURqWofMmSFSVCL2ViBSlYejkNPQHHsVArGH4khlHxijHP7b6o3x9jUKEAIElUupSsGqhkiyEpkQQuB9J+KOpdXq7ndnwPX6/lD/vus62JNE+K7zLkEect9t0bYtPiYxGRbRufVKsKtb7lV9UJjY4SJExoEIxF6O04f7PeoPRnbkpYxaIO5+J8d79X0v3t4u0LYtGRKxB5H2lEbPeiV3LUHCnlsULqfbOnGornQxg+EgEEWqn6UiVvWxdvA6JJ09EXvsgVi75+GIiJWnPoICcfS9XYwXUyButw+SHR7HURw5C3m4TOhF1WVUIjAj2zP7vFzein6e2Ufse07loUaIJ3X9WGjbVtR4WRWDEWTFFDZQhtrHT+n4SoRxZLd4MS37s7dWAVBdA4CpsNArKw8MBmNzcr6N48Tsx876mCUzSpMIzMZRnSm1Rox2YKogW342kiO8dhgAXlp5YDAYlakOrkIz9nlszv4ZpYHFkUofbyu532avPjIYDEZ28uC6rOoVijkxGBzUGQzG0ZFtE6WvzsLRj00xGCHgkgUfrWMwGEfDn1xvhOuu9q53pUZoGvX0+sNpAQbjBUgEg8FgMBgMBoPBYLw0/gcTjWyen08+0AAAAABJRU5ErkJggg==", xg = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAQAAAAAgCAYAAAD9qabkAAAHjklEQVR42u1d7XXzKgwWPVkiXcb2GO8C6RiYMZIF7hg4y6Rj6P5IlCgEgzBg0zack1O3tUGgr0cSJgoWNARA398VgIJ3+7MNEVCptwz8TuYCIH1y7nm339u01m++/7C2kyq/xLvze6TP5BqlNxJ5t7/ojCU6WH2wms/+dSSC2D7t1lrUWiP9/Ak0/wYUnqsfvH2U8Pwha1RSCYke+oTGpc8aRoAveinjoxSonwSpjTFqHHWzhqo1/ubIfkznUmT/I0f5tdYYE9JSSrjUGNUyAlwQ+KK7DMgRFmOMatmrDsOg+r5vHqVM0/SSn4it6xr8bVb2JQ/drCoCAEo81dahRGkkssYz5LlC6zvnndb0UETnWsYqZb4UnlCoElvPNfnbrOzHHrgtIHZddzcCt+viE9lacbcyZK7QcuWSKvlahiAXYtfM/fA8hdTzt5LzWkP2P1LgBi0iwb7z+T8AuIiEYQkcKV1JyA0H1sqJ8DWcpgmstff6ujQPwuPBmt4JAbAfhqqJ19zcT9/3MAyD0loH9ym0lPNaS/Z3KZ1M0/T0e9f9g/P5HLxnDe8zDIO60vNAIefzWdUQwlKMCPU1DINyDam1FvthgJxYsAT9XIioP86DuXu2in+n23peNykZ1QJ/c5tPzl0eVIEdWmvsug6pWWuRx1hd12EsXi0Jf2gsRHwKR2IhyRIksnVshwBorUVE3AyixuLsliA1yaakjxb4K33elXOeg1uS29ilEnazOAgAMI4jPIcEZ9X3/SqJIK01TtMEpBBXJHIBgM9VEUho0Ql6lkIfFuA+Z6WUcukwxkRDgqXeKfbcOI5gjCk2pvQZ37x5qJrrkamKMNdia14X9TzknfQhJAeitYghAPK45HXJ60usUCkE4NKBiDQ+AlyKIgDJve5YsYRoSt/uPXfPdmuHwwUlxqgmApIgk9Jr7s73cLjck30+emLJw9I8roV8Hgjgcvf+HIVn66BE8a67vp5DAFqQ2gbApcE1RAwaifpGhPviudcSmrkBcg1SbJ/EUnhK684NgWT9ayjj4XC508GNUc64KeEfd0Bzyh/qMybvvo/r9EobgdhzZASIlq7rxHro9p0cAnRdhwT9XbgLlUtOBG84DRye8U0pPjjqhUUKFADd+4BPoccPhwsej/sXCOxAwyR4npqMpbnS9TRNMI4jGmNUqfEkUHS/PwLAdfzjsYfTqX6CjMsBrUPpDUm3MfjvXjkjRfv+/oLT6VPFkBIleXP576OF66FUDlQK46lDsrBECP0MDZrK+ND97vjuwhhjVCgrOte3r4TZDwNM1opoJiMwjiMMw+DGaC/xYmxN5v5/OFxwvz8+Md+97vs+GJ9K+CHdDcqV0M1NpPYZ+z/FuqG5f319e5XR17fvb8/Kf+WhtfaJv6FGcsf75rmEmFLGSvHXqgaizyDExnD7/kixPNSpj8kPz2mqvolHMNOdNDdGWutFJRHezzAMivrg1y00Em4f4+majGDNxKcPZpJg1niPwVqLxhjFDY7PEMQ8ce1GoYh77dK7pNF+hpAB5HoSaztotM3BxeNx7xX8aZrgfD5HYU/IutLizSk7/Z088NzzD/rmvX8u/OXQv+97cEMiX6WgJPwPJcFC/8sJA0j4aa25R3ZDgZwwiCHZOw9preeaD3UgwIsjkhjG2BoRfUoppbVGmj/Rd70+ini6W8qkr69vOB6vg35/f8Ejjl4GJXNiIanySwQsxQNzhrqwlMeMJVGRE2ah61GoHNd1XVUDTeVg3/g1y8G+3A7RQGOXyIHQOs+FemR8JEYWEZDelBxHAwAa6XrpCUpcDqZpQu4QaE2kebDF2UiqBNTIhPqedSsPa5TAErKyIg+YQoe0IsNLQVCoFJoyNmWiqcX4sbQk5yuB8bZkXKk81OJx7rNuKdTdpBfrc5cDRUpkkaXjIyLy+PxmB5PgXg0kwiApOl4JS20ECnkAbvmvFn/9zVDrt08AuIAxn0+b0ZZ4/piM8+Sdj8fSZFupEDiEBE6nT0VVGNKXe9Iwh55QTX4OAZR+k8ln0WpY1NpzSe1T+GYmOHsgggigBPqYq7/TnoS6COAxv5Sk45K9AFvLTJbc3pBAEVrm3vbiSln6jTDajJM7iZ98nkDq24MEx3N3QkpCAM/r4Cg9w2Dp2L75SRxDzphbO4xc2ecbx3Id6Yui13oNlASIE7z1QQ1bGJKtvFPoHuLHc0x+eTIAISFbUxlLzXlLfpWQfb5dmCP3jyXE8PeuJ2tB8m56quenOjYvvUiPYXKPcypF1xbnCdQ6VzFn3Ne8xid03T8AAHjN06SP3+Kc18h5SWhLORSUaEG8liN5xSY7N8XheS3P71qrLZBIDWv8m9AHzz2UgOIteOSWjgRLkXtJ2FZMX30QvVTMz8cIGYAt2xbHk2+RB5EagVrnQm6V+/mNx88XPbPR9dS1lLRF5d8SifwV9NGSR27hWPDSektt8VZgvqOpZmtpD34oPltzLOmRW3RfLn2t7AeJzbnkUWRb8bd2o6Pms7/D8f09cG2jj1Zq27W/k+H9fZR5bfdegp/dWkQftTzxb/TIDcjP8oTC+6ug3+jjraA/u/0P+rggDXgUNLkAAAAASUVORK5CYII=", Tg = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAKAAAAAgCAYAAACVf3P1AAACr0lEQVR42u1bUXKEIAxNOnsv4GTRkwEnoz8bG6nbKqgLbN5Mp2tbnUieL3nBAigUCoVCoXgDsOZk732Sx8451CVV3ALvfUopJQBIAJCMMctnXR3FLeRjAubIlVGheIVH6YkhBCajKOgIkNJwD1v+s5ZbDY7XOVfdYjWdFP4yxgyrgHmb0fr9ycok4255jb9q1G+apqHbDGstWGvBGLNSeWsttEZCjhfwt+gRUbMkfNReYGQSokhm4tbi+Z1J2EI5Xsgn4usFX0q+PxP7S/UlWlDCFfk2ckNEY5oQeaNbybnSBJTiiFqFEMBaC0QE1loIIWze6zuVsHfyVZsQY8yVJmRzxFODow25MSZ57xMRLfeaN/rvMiav4uBYiWj5PGwJvqoMczKXJxgrxUWcfyQhMUacpglYZVgBt1TnznL8n/JJFY8x4rAEvJp88zyf01g/z1+52YMkZPJxCX5XT/gX+TgmbhlaJ1+zCggAP+Q7ETHG0vOaUMKRlK8bF4yIi/LwXK7kGCvLeIwRpRG5Wwn3Kh/H2oufaHYO6L0H5xwQ0SrhkmBHjrmfrHHs8zwjAKTcFV/tjvcqn4ixG2DpguSLnZeA0oXna18x2jmrNBFRyokuS/RZa7FH+eTveiNfcQmW5DhbAZ1zKBPGSZbJ/i+2rb8/sy+a5xll8l/2hPXbdpvbayMoX7UC3DAHbB5754RQ9kLA5hy0tzlfty64B+xxx1vlc0/Z5W1Aub49u917XDDix5JQki/GCIhY7bx5Fppfq6c53yUElE/188XHZ9H4zBehpRKGEFYvMcQYiwbg+TrLfd1RyFftglfkg9XuxUf+c5J0x7Vkyftoec2RDEcxAXlBeMditXX2oQRkY5KrY80IRhJwRKeLNU/7qxEFKBR3uWAln0KhUCgUCoVCoTiCb0mdhBMUJkvTAAAAAElFTkSuQmCC", Eg = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAYAAAAAwCAYAAAAYeq1+AAANKElEQVR42u1d25Xbug6FvPKbAq4bSAPzL00Bp4BpYBpIAbIKSAPTQAo4Bcj6nwbSgG8BKQDnw6YMQSBFUnx5TKzlNY7lyHxsABsgSAFUqVKlSpUqVapUqVKlSpUqVapUqVKlyrPKBesY1PGrsl/w9qpSpRo+q++UYjyrEa9jsdP4f/bv+Nm/P6sTcOh3CMNRpUqVSn7t5BC7823bzv+g759h4tu2xc/+HT77d7ADwbHZNvq671T29Tjt3duXlGNRCcdO8kv1v7ixjOYA8NbZX90P+Hn+A+r9E0QBs+G/9TeA8imj/+jKuKf91PGlGIe9vzG3F9evvU48Jgng/fb5rUfFqdTuMH0xO4J84/Ut1o0pavYbwtJBc2xUtEP7+vP8Z2ffufKZlPGC5UcHodqXop+7fwOV4nN5GT6QqcgXm6NHjVKldlPy5d8vZQsUHm4YuJlKft90uhwlAlDsX0r5fI000ColMzN+Fe1Qx0c/i9eWZ00NlRe9mPC/TwdqOibNfErX/PSLZT/mz+TUcHpdjuIAGmIAqfEjjBgfGzCLCULK8iTGP01T4hC9dEMRMgceq6/+qZBmI/K114EQ6ZhUqY+SMedq0MONs6T7FBdLJ6BLc16ipYyCOwBkwKadfexU0BoU4zjiOI5Gzx+e/dsY/EdIBYVaD4jVV7/7YlByk2oeTamPkG3N5SS22ha3XSZb8Ld7g3EcYRxHtMd4ONJ3yGsIHiWkVe28t7fvewQAOJ/P8Ld703p5xQAwGcBTsOPgSskXSquUrY+W81UKMdnSiTjtQhYFcAL8t3uD8/kMyo4om+I3P359+FaQEShEAUxs6PqXGv+u625/3+D7+ffif70MHzQtkIHN6RaXUi0yWf3OIoX28/wHpmlClk3xvXdWkYjBLAQbgcYxuj62bYvTNK0WtvWL2jnmRxqrFBHjWm46j8oW0HFTxl/ZDwCA0+kEAIDDMDR2RI/rsu69sY3hU0DNPUWi/d7r62tTrhLr26WM/+l0UhNGnEA3OwFq/DGpAyjVUIrtQKlKhhrPK05y9tFNqSj+27adMaLXgbLxDnddRgBYkRxGdjLotI7UlIF7igeAa85fMv4rfqB1AsGdVNiJ8FOA4tkcMiew+kLXdaAU5GXN7gqNdNwZQ0BjYzT+VEFSKUNohVfVPgobbkpejk70fY8SydE7gSom+6GIMWX+1E6ez2e+eNw46pb1d6JFAH3fwzAM0LatpwKkZj7awZtL+qZpAuwBmuHuBNTkqcnkq/5u7D+X0mf53dW+CV1oXAZW/BifhP9hGAokBjIGaF56ywmkdQCp05n+7UQ4ioOiw4ayMcrmhMGKPE6HsBMigpzmt1bvpf+bTuxyg2wiFv3jxp9GB1fjf/Fsj9OYbC3KbVyX1griCx9Tg/EHfdsfqzae6QXmNk4G/CNc89ELZqrmhq9vvDitaYRo83JdLqw++Nk8nU43AA0KGYRpmiScL/Qj3J4R2b41YSbkfnMTAxqGYWEg07I673THPJDKM9N+hWH+Vh4bpRBShYsKKOq9GvOt6xkjssVO2Q3jb8mG8q8FbOFfYHclslfkY071lkcCzPg7pLX2zZdUNUPxQvVStd90ves6eH19tbCRLu2+f5djg2OEpn6ordlvq/XtDRABaBdLxYnhXi4dk3OvBOj7fj7Mbsv4r5k/7Dy/536WDD1UjufNFWCmaZrfn7tp5Zh012lEdlvoQ0hYlvkyfMC/8L9FOZwuWthmQzFTAW740eHfnrXljWyo8Ue25KWMP2f+6GwrnEjY/GrbFtWiNM0mKAfL8W57XZErqmtt2xId8Nmpu8i3GyOBrutmjDfDfdz7vrcoEfXLLEStAtKlT1SnZMYZisWFYxfUM9szf5/fX7N+aaFUhd+qDRTYCjy0rVvXKbMDWFd63EozY2AGKU54OwAATjBwJpSZNZtzzxL+KU7CMrtoOrKKeqlDo07ab7HSLQqR1ol4O6iD5VhX65Gm6yb8E0fXhBhn20hAs0YQFC/fchjaK6iGyCzOK9RECigODBr+UuavwLVk/j798KvI6fteHE8a3pqu6xbplfH/1f0AuJ9rhKFSF7R4XAGet0kxIWU0EQBOfY/5KmiOzvNLjSTrT+YFf3nRlxIG7nyFCpXVXO6Fheuhijy6om3mxl+6Hl+W43yLBGYnoNrIsa8pHsCQDjdJCoiyO8aAEoW89safpnwocLquE5m/bPyTtNeYcuAMf+u6TiRFtH++gVl4SEzTVWqc27adjSb2iwF2WNROLybDwhl12nTo5qLp3EYaKVoYf4ecuF4HTYcquo61+nzrehqnq8c+tTM0HaRLXxF7uhsnh9Adk7yyZGTW+dxQSuuvPKZqHxpymnP+sRXYrAht284vPu6666a9GjpnEEps86LUIPGFPMhSTWOeY4obbmhkw5PyoT+Lti+ID2fL0gKlGfthyI0t1hR2OeE0jbl0PU0EsMq/Z6gOgtD5R7cqoO0qiGx1vZmqfcxtslkDCCVSDpSH32Q9IGgljkuFhMZpF4Ejmyq4wvYBIF/wlbDvz/yd52EzBZQS/0pi7nHIVx2UYSOYUA1RQriOapBtqn220z5Bjc9KIf52b1K52m5R5aUbi8COc2Y/FlJeVEpV5V8Y3i4DLRP/8nEcnPjwBV/K/OOkPPVkTLcIfDqdAh+zLuN/m/CE0YMt7EtOgJS25rChcgiMQslW3/d4q6qZ/4LTKYLxZBzHuX2k5Gtud9u2i8/VC9NtSkLTi47nnvcOr6hpONT8LscR9su5kMvk0qfi0LLdy/LCPO2lbaLjKenDNvbD9gMtsJgY+4HmR3+PLezT+VBz1Pc9ro+SzhlPahrPJ86+rjWqUswDSEEvGX/aB0yvuFjAKxrwTRii484VgRouN0zFI0Jb+Dc7gHRtpU7JxtjYG//0jiDmS9/fODpvg31u/Mn3nOWwD0j6QWA7fhfX7DbFKImWx0W1+4+uuvtV+8Ro44WXezWZrH4TJk1hf9yETYUEXxhmrDYhidiugpNy1aHTFy5t1TlKXc7fLuUZR3ebzNjXp7l8+rZtN12qg6jt8q3MO+wDvX4QTEael1jmkn/g//D9/HvlBOyrfWIYGf1uw+YGyJSv1IZTUgRqUKVdk1ROp5Ng4FKdcirjX9oHQBx7Ikd1vTc9znzL+NtjP/743jF5gcfFvt0eEpvqIJvTWS3HNXwIs38nZNwKjlt4u1pYpTtrpRxMk7zSJGUlS6rTFd3uv1UhoZPbuS5NuvOB9Ph32wkfV8ZxRF31jHu1Tyln8Jf/cKAQtpRjnxt/tXdimibrsdiZAtILPzxK6oQdOwzPiqZpWlUWqEhAMxEaBYgNumPg5zWYPjs2JfbJtlaaMtrlPB6zRDEU/9v7AGKvIc33R55GUONmx/y3TphMbYR10XLJj0W9WC8oc+xzgsOZ/6/uh3Nq8RBLiTmL9t94kQ5U38+/V+22r3WOm1LYf49jIY/sc1fUrbwoNWTsNNFEhuCCtviX9SCJ08XP/n2V7lTHmdvl/I/ZNzvajVueR0CGTAOZnMA0TbvSPgEcgJ9cz6SBRUool9Ct5oYQzDLnf2zSgVtSPpdFuJIYkb2i+uRFlwtjx2zrGcrQ0ocIJZ6XeUMhX/Nyz/lfEoxnDOJ08ajcK0NXTJFAZgfgPkCMAWXKF0IzTdPKCdB/bzP/nApgCr23WPUj5EplXJkiAd2iWKhzi1zbzJm++YFIUedltZtcl+5cM/9HxM+x2aczKfrqnqLiTkAisMvdytb3DYy2YM9E5QMWZTLQjfXTtuR6+HUVadekbhezUhaXhbGQ+M/9TOy2bVF3ro7aUauODNfj/ythb6sv5fdVtzgMHgU1wbf0+ylAzInI8eDz6hRi94srwTiOWuP/q/uR7Hm1tF3KKbljPyz7Nx2nTI/5iHy8wxfBYok659+mJqMCZEoBhWLzlZHnBjd3AtLBeXJ4HK+t9AHguvYkfHg6WoyJxvg/C75z9zNlRmH9Gwf3G9jL9/Nv7asM8Sl9zL0I9lgPQQ83R+u+87woNWg8Rxrq+Fz7tuafT95nOibV+LvM2SXi7vJQ5dd2D6jnnxziA/yrGbxctc4556Dcsdc5Ac1xwvgIfQrF/nUPVpGNf8rnEXwFJ1FqeambBC8DDZ9DjMWqSmXS1eDbj9H1r+QEXJ4oFRb/Fy3rtik9Di3cEeqZf8XZM0b0UfYB4Abgb59nrcvWPaUn/2RVRXQPmy9IDw0DuJaGckeQqm24jjxmYxwf+7K+vQwfi8VeuJ2rUzYZerbo4pL01F1LIHovUiCAvBDmtwiWMy9ZF3wfTTSlck3aJqzxn3ABmHIxgfFXqQLwzZ1tuTmXl+EDwVsRqeEN+cxg13tV4/9oktvQIQO5qRQz7jDk8X5VHoNkHuJ1ZoE7/spoeKsxr5LOAakUVK70T5VHkTx26aA34D75KF4ieSniMX0BnVmVKk5+gJ55lfv8qypVCjOe1bhWeQrJ8PjHKlWqVKlSpUoVjfwHayNAk4W2lYEAAAAASUVORK5CYII=", Ag = "" + new URL("../assets/x11-sprite-monster.CQ0rjkuc.png", import.meta.url).href, Pg = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAJAAAAAwCAYAAAD+WvNWAAAE20lEQVR42u1c7ZKrIAwNTt9LeDL1ydQn4/4xTjY3+NEaSHbLTGcr1e054eQDpAJ827dpt77v8zAMeRiGvHVl7Me/+JKuxfNbtHme7353pnwOOP24RtP273x2di49puN4F9+LGzulFKQTY4wwjiP0fZ9jjBBjzOM47p+v6xo2Q+a+73/0UxHhMen/0bb/81gr8MkAEAjfHTPyQBwoIo4LsW/9QUtA+L3DMORlWbhNRUHEGGGaph/n0GvWdQ10HD6xfSh57bIsME3T/vkwDDnGCMuyQIxxHxwEhX0AAEgUz6ef4/GZwTQi0TiOovE3g8MwDLAsC6zrCn3f/zcQxOgAAHyAdntKgrsbdej19HvGcQR0XG7zcRz3MaHnvSvajwREjylgBIpCQkFQYdGIRY+PxIOD9rSA0JjU+PSYi17iciZ6DSfA6Ij4ERPFjFyobT8UDtyNpl0hvENKKSBwFAASWJZlFxIVCBobX1IaRKCcpIZ45nn+LxJw3Gh0jvmKaDaDn/Z9knolwXDHpoJHQUl25320H3HfrYPCUfri3suB88h0pV2IRI+nMOTEIww1PMd0lHKPvPwp/LQepSkUswOPPKX3d6L/Ozw6SfkkUoQrnlBSOY8667rCNE37e8n478wEztJwSilIKZdHHu69JVFJTvX0jAzTF7UHFQ+3+VHUKYmHjEFAwWCB/VENhJGHe4DkhVIdwQfrJLyrzWBoHUELYCyWpRRAa42zwp/UbaqpuFTPHY3HEX4+DmwG+vksrLSGgCGUguTGx4E5CPEShqwppNIMR5osUFGd1UIFLirrQBQzFQsvpGndWgP72UW5VCfxviOwFyJRFfGU1oKucrHAA/GmlC5j18TdPRGhjmogPiU21MKdVWorPLCsuCMeTdzhU08orZuUZgSGItBtLi1SmHXM4UkiV0KoVHi2FpBXHhYwv7RJ8vUIjEhIZPubLYjoKgeh0MVBMcFDwivYvG0Ke6ewJjcDSySCpShknYMFvF3NAcIIhOsOfPUTGm77uDtZELD/SbyPCSilFPjWCX6/hd+ZtzYQpa0sZ8sUrSKoBbxqWyeuTjFrr07/Nuyt8Xa1PYOT7PvedDqQagqK3VIN1wJv15JsjLF4Y9V6XWEB99WFUE28oSbBs/029O6w1TUhi7hb4u1aejElZEU8vw23Nt5qAiqtT1hv3nDXxqsqIFpMH214slZEe8PdEm+zCFTIyeY92gvukohcFdFSkcc3OwlL7GZqCY+4b2D2UQMhoZIns7BqTjyecEuY6funxVNFQJifjzZ5W0wFXnFTzDXwvloS9DQb84ab71XXSrWvlgStbSr7ALvZwl8bq7qAeF4WPDd4EIx17K3s3Gwl+uli7ou9Ddauhld4bEfYrS18XsCqNg5VaiC6pcCL9/LfXVnG3xJrp+0VdBeip20bnvGznaDZpYCk2YDH2ZYn/C3wdjVIeRSPNDBeNtLXxKsiIJqP6eNdvDXEbp0D2rsF3k7bC7w26RcmViNQ6Rcx2jMwtVlYSimwp4q6TF/eZo8t8KqmMDJzcScebxzmecbHL1d9iohqET1Nk9vCmXFwlXJrYlZdSHzyR/wtBoSuBXngQZ8dtKWzrPW4vSoC+rb24gfy1H13KcxzI14M2l6sVb+5H4Avhy+Hv+0FXx6n7R/TxFVLNfJEQgAAAABJRU5ErkJggg==", Mg = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAASAAAAAwCAYAAACxIqevAAAIBklEQVR42u1dWXbsKgzEd33Zx10GyTKyj7c/7kfifhhrBAnobukcn87goexGRUkInFJYWFhYWFhYWFhYWJiJlZRKSanEkwgLexKHFe+bUzm3+vfAPw9//dn+LLUjmn2Ye8NGGubx1df+Sk7lPPY8d/v76DVQx8w/56wxeD43y2uUlMox0ednPKOwlY5dUimlv9ccPV7TO156/VRtgl6zJoBLj8uEOL2K4oIv0dfT4P/OH1MUTo+SsTpf2BuSUC/xeJBPt7MLyaIlsBGiofBo9tHi5/4GkZ8H+fTgDwtDcwmi3qzY9o4m+IUkVPIvcTaKCFVahvg59SJx/IcyrBQRid8wiT1LfYV6evG8ySgJzVI9avwCEjr3o8jHijyp43ucGToGusa5X0tWns/f0tr7DAJ6M8IiHbjYhyweSojdJ+8VMtROZ600RsKxnZRSENGbhGJonqHsM9xLqjhEBZVC39/OivWmCgjls0vopMUfNqORTUzc1oli6TXPHEnbSFaQTzd+IBSzUG7aY0fwW4Zp4fRhtwY5m+TE+Z1TIZQqJyR03np/aOvFL8lPtaNZZvgzvPV0Mhr8EgLBckKP+y2pnEnq7/xRtKOF2/lPhGA2pOBJQK1SuVXLFpkjtQ5M1c7cHBdzsqIb5SE3IX5pY4bw30aWCl+xiw2H7xIacfkgMHR9R8d/NpaWOATmiNOGqvM9LMFwQ0TGqobB8Ex0nZqESl/tTPszVNSoLU1owyfu3rT1R+RzSfrRLquk9Cj+MEuFk2W9/40EZuaFIBIqBDml/z/b43vCk9GGitW3oESa4BqZ27mM7oEtQBSGWL25HFUie5Gy2ZqMsPzBDhW3ovAKIRcoBFt5bxwRPX5u8yAJDuUsGhVGFD2KU/sMrPBjUz56jC1cNCbLFcSwFRlx5PNMRIQpHOoep4+QIUnjG0kieSTvBkTN8r5gYJ7dlBCXmOOF4afajYWNVl6Lw6vy5OEV1JAwlbDN/CMBibSJTY6IZmLnlBCoioQVxFzuaTSHJcmhYfVAZJFiwkeu2NCQycO0BN5LkJb4tSHYSrXifm1WIeS9wrHbyBBDQFxINjUHlK6kghbtlXs4Rqo9QcJ6tNFxlcyaMI4kuQTnmTQq6Ny/ViJQoppSKuf/6s/e0bOVs9bb+3iavM+uOSGUSPKdVERqaeH8Ku75SsJiqv7H8juT1jFRf2dJtxphu5C143fUzt/qIo8CEN4k/M8dgj0hAXHhI7sBimJ1zgpqrC3mS16IqCmyTlBrcg8WyWCwhsrgfi7kIMQPqQdONZ2bNf5ZhhZZeuDXJGh3HBXrJqHiN5zNKoKC/50Lf6XFjEvwG4QZVslZiii0+FtVo/0/2F6T30JyI/gt8mGuCmiVYnBRc3mN8rn0KlzolZERs4zX2HgT/e2ZaxOqaSxP1XufKCEl//COUlkRhj0ZAVGJ2ZFtShI6X5PkoMzVhpNONUHUwutStSNdXsRL1VELx0uGysmixJJKN4mmOQvLafFr7bB0atEFjzkLeku+lOMrHSfu4/j5+fxUPcTjd0H03+Nd1c8ngwW4p8sOn81new+Di7pDjnEuhA7hh87fLjSPfXf1c7HCD91Djb9uv6dz/v3679A6NXVMfQ/g8/nFxy0w77UIPYd/qaLgRmG2UUBM4eFtS8xIkrMaassDWCVKfR/Zr6qby/tAy6pqVAwafjmrUO7c0tfraEMnMARLa3J3Zuf3wC8NvXZLQEsxk0PYE+aHUQR0wZIAAsowCVEVvqMNFzs3hl+LAyxUnISfIqfv/EF+948h+5TcVlH0yHN5YvUjorz3nDCyijvLcz4ezoydi8VHzAeDCMgVN5B4pvBrek2uhKCnV8aKEVlsBR89kswJkxCHp+NHjdFOpKko5JuFDXQ8hgRb5YPNx+J6dE3PKjmXFL8k3OTISRUiMktc3Gajj6otRiV5Lba/mrRiaQ+kd4OmZ1Bx/oovGs3rYAuMZfjeoHyQVz5Fi1+lgpT3JVFAOzjxqhKPFcrpz7sSEDaK0pKSVo6b48RGd+rRttz0Lp/N/5U90HGkw2o074b/83c7KkLJd/IEz5V+RqBuRJTgZ+NWxY0UA0Lzx3qfP7Qved40fzoQ10ZC7UgbUubXAN5hNrF0EmkbdpFLlU6siIaeqQh/ZvAn2eTWXgXErfQoydFA+7UTXaFjdkv6osWYQTavn6eCnBZyTIiAsIYyS+5TKzGy+DO91rMFAY3mMTTXl76kcFenluIPe5GkmKR+iiIbbkH2GQoIWrcZ3AfBT63DTFVMQ2s5e6kAyXeibYce+Gf6RhDTiygfqiGPvo7Zew4Y9yYMboIlN19MSkCjyq13lULJcSteMb0qjxT2RgQkfqle8ZldfXkVT9G/Dueh/hSz3C+jggPv0moX9Jc6OYSfIyYP/N3fWxBRmAUxaF8ouEL9iELP1B/CWKmHZ8QfqYywtyE7LnwZ6Y3FdUIOC9tLr00t1TGCf0V9UiiisCAggjyoXNFuzjeCfwfy8bY/4XZhXnL8LPY8P61kOrTEhGUIwBUaShQbRRwa/D3LaayaxhFzysKGYnSvBmShgERvXbVWcAmvMWrDL2iW+yj+Wepn5G0dEboFkbwkfpXjepYRpOb980n2eh/p8L12lcWwsLBO9TJKPtjL+zzxX4bUhTkZbOi+HV5f0aFo8Ie6CQuVJiAIa8eoc0AQaVgrq1mOPYM0gpjCwhY61G4OuDshxChYWJiheSwCHxYWFhbmYP8A30eM9u9EhssAAAAASUVORK5CYII=", Rg = {
    "x11-sprite-plane.png": kg,
    "x11-sprite-chopper.png": xg,
    "x11-sprite-train.png": Tg,
    "x11-sprite-ship.png": Eg,
    "x11-sprite-monster.png": Ag,
    "x11-sprite-tornado.png": Pg,
    "x11-sprite-explode.png": Mg
  }, bu = [
    _m,
    Im,
    $m,
    Xm,
    ig,
    hg,
    _g
  ];
  function Ig(n) {
    const e = n.sheet ? Rg[n.sheet] ?? n.sheet : "";
    return {
      ...n,
      sheetUrl: e
    };
  }
  const Cg = bu.map(Ig), Fg = Object.fromEntries(bu.filter((n) => n.engineType != null).map((n) => [
    n.engineType,
    n.id
  ]));
  function Su(n, e) {
    return n !== "classic" ? null : Cg.find((t) => t.id === e) ?? null;
  }
  function Lg(n, e) {
    const t = Fg[e];
    return t ? Su(n, t) : null;
  }
  function Og() {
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
  function Ng(n) {
    return n.zoom * n.tileWidth;
  }
  function Dg(n) {
    return n.zoom * n.tileHeight;
  }
  function Ug(n, e) {
    return n.frames.find((t) => t.index === e) ?? n.frames[0];
  }
  function Do(n, e) {
    const t = Ug(n, e);
    return {
      ...n.defaultMeasurements,
      ...t == null ? void 0 : t.measurements
    };
  }
  function Zs(n, e) {
    return e === Xa ? Og() : Su(n, e);
  }
  function Bg(n, e) {
    var _a3, _b2;
    const t = Zs(e.packId, e.manifestId);
    if (!t) return null;
    const r = Ng(n), i = Dg(n), o = e.xHot ?? ((_a3 = Do(t, e.frame).hotspot) == null ? void 0 : _a3.x) ?? 0, c = e.yHot ?? ((_b2 = Do(t, e.frame).hotspot) == null ? void 0 : _b2.y) ?? 0, d = e.scale ?? 1, h = t.frameWidth * r * d, f = t.frameHeight * i * d, [b, w] = n.worldPixelToScreen([
      e.worldX,
      e.worldY
    ]), g = {
      x: b - o * r * d,
      y: w - c * i * d,
      w: h,
      h: f
    }, _ = Do(t, e.frame), x = Object.entries(_).map(([v, k]) => ({
      id: v,
      x: g.x + k.x * r * d,
      y: g.y + k.y * i * d
    }));
    return {
      bounds: g,
      attachments: x
    };
  }
  function $g(n, e) {
    const t = /^#([0-9a-f]{6})$/i.exec(n ?? "#ffffff"), r = t ? parseInt(t[1], 16) : 16777215;
    return [
      (r >> 16 & 255) / 255,
      (r >> 8 & 255) / 255,
      (r & 255) / 255,
      e
    ];
  }
  function Wg(n, e) {
    var _a3, _b2;
    const t = e.devicePixelsPerTile() / e.tileWidth, r = [];
    for (const i of n) {
      const o = Zs(i.packId, i.manifestId);
      if (!o) continue;
      const c = o.frames.find((M) => M.index === i.frame) ?? o.frames[0], d = {
        ...o.defaultMeasurements,
        ...c == null ? void 0 : c.measurements
      }, h = i.xHot ?? ((_a3 = d.hotspot) == null ? void 0 : _a3.x) ?? 0, f = i.yHot ?? ((_b2 = d.hotspot) == null ? void 0 : _b2.y) ?? 0, b = t * (i.scale ?? 1), [w, g] = e.worldPixelToDevice(i.worldX, i.worldY), _ = w - h * b, x = g - f * b, v = o.frameWidth * b, k = o.frameHeight * b;
      if (i.manifestId === Xa) {
        r.push({
          x: Math.round(_ + v / 4),
          y: Math.round(x + k / 4),
          w: Math.round(v / 2),
          h: Math.round(k / 2),
          color: $g(i.tint, i.opacity ?? 0.7)
        });
        continue;
      }
      !o.sheetUrl || !c || r.push({
        sheetUrl: o.sheetUrl,
        x: Math.round(_),
        y: Math.round(x),
        w: Math.round(v),
        h: Math.round(k),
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
  const zg = (n) => n.flag === true || n.type === "boolean";
  function Hg(n, e = []) {
    const t = (r) => {
      const i = r.oneOf ? r.oneOf.join("|") : r.name.toUpperCase(), o = zg(r) ? r.type === "boolean" ? `--${r.name}` : `--${r.name} ${i}` : i;
      return r.optional ? `[${o}]` : o;
    };
    return [
      n,
      ...e.map(t)
    ].join(" ");
  }
  function Vg(n) {
    const e = n.startsWith("$") ? /^\$[0-9a-f]+$/i.test(n) ? parseInt(n.slice(1), 16) : NaN : n.trim() === "" ? NaN : Number(n);
    if (!Number.isFinite(e)) throw new Error(`${n} is not a number`);
    return e;
  }
  function Yg(n, e, t = {}) {
    const r = {};
    for (const i of Object.keys(t)) if (!e.some((o) => o.name === i)) throw new Error(`${n} has no ${i}`);
    for (const i of e) {
      const o = t[i.name];
      if (o == null) {
        if (!i.optional) throw new Error(`${i.name} is missing: ${Hg(n, e)}`);
        continue;
      }
      if (i.type === "boolean") {
        if (typeof o != "boolean") throw new Error(`${i.name} is true or false`);
        r[i.name] = o;
      } else if (i.type === "number" || i.type === "integer") {
        const c = typeof o == "number" ? o : Vg(String(o));
        if (i.type === "integer" && !Number.isInteger(c)) throw new Error(`${i.name} is a whole number`);
        r[i.name] = c;
      } else r[i.name] = String(o);
      if (i.oneOf && !i.oneOf.includes(String(o))) throw new Error(`${i.name} is one of ${i.oneOf.join(", ")}`);
    }
    return r;
  }
  function Uo(n, e) {
    return `commands.${n}.${e}`;
  }
  class qg {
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
      const t = jg(e);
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
      var _a3;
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
        i = Yg(e, r.args, t.args ?? {});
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
      const c = await r.run(o), d = this.normalizeResult(c), h = d.undo ?? ((_a3 = r.undo) == null ? void 0 : _a3.call(r, o));
      h && this.undoStack.push(h);
      const f = {
        command: r,
        context: o,
        result: d
      };
      return this.emit(f), d;
    }
    async dispatchShortcut(e, t = {}) {
      const r = this.shortcuts.get(ya(e));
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
      var _a3;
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
      if (i.source === "llm" && ((_a3 = r.policy) == null ? void 0 : _a3.allowLLM) === false) throw new Error(`Command does not allow LLM proposals: ${e}`);
      const o = await this.preview(e, i), c = {
        id: Gg(e),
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
      for (const r of t) this.shortcuts.set(ya(r), e.id);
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
      var _a3, _b2;
      if (t.approvedProposalId) return false;
      const r = (_a3 = e.policy) == null ? void 0 : _a3.requiresApproval;
      return typeof r == "boolean" ? r : typeof r == "function" ? r(t) : ((_b2 = e.policy) == null ? void 0 : _b2.risk) !== "safe";
    }
  }
  function ya(n) {
    return n === " " ? "space" : n === "+" ? "plus" : n.split("+").map((e) => e.trim()).filter(Boolean).map((e) => {
      const t = e.toLowerCase();
      return t === "cmd" || t === "command" ? "meta" : t === "ctrl" ? "control" : t === "esc" ? "escape" : t === "space" ? "space" : t === "plus" ? "plus" : e.length === 1 ? e : t;
    }).sort((e, t) => Ql(e) - Ql(t) || e.localeCompare(t)).join("+");
  }
  function jg(n) {
    return {
      ...n,
      labelKey: n.labelKey ?? Uo(n.id, "label"),
      descriptionKey: n.descriptionKey ?? (n.description ? Uo(n.id, "description") : void 0),
      groupKey: n.groupKey ?? (n.group ? Uo(n.id, "group") : void 0)
    };
  }
  function Jl(n) {
    const e = [];
    return n.altKey && e.push("alt"), n.ctrlKey && e.push("control"), n.metaKey && e.push("meta"), n.shiftKey && e.push("shift"), n.key === " " ? e.push("space") : n.key === "+" ? e.push("plus") : e.push(n.key.length === 1 ? n.key : n.key.toLowerCase()), ya(e.join("+"));
  }
  function Ql(n) {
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
  function Gg(n) {
    const e = Math.random().toString(36).slice(2, 8);
    return `${n}:${Date.now().toString(36)}:${e}`;
  }
  function Xg(n, e, t = {}) {
    return {
      stream: n,
      timebase: e,
      devices: t,
      events: []
    };
  }
  const Kg = /* @__PURE__ */ new Map();
  function eo(n) {
    return Kg.set(n.name, n), n;
  }
  eo({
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
  eo({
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
  eo({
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
  const _u = "command";
  eo({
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
  function Jg(n, e) {
    return n.subscribe(({ command: t, context: r, result: i }) => {
      r.source === "replay" || (i == null ? void 0 : i.handled) === false || e(_u, "do", t.id, JSON.stringify(r.args ?? {}), String(r.source ?? ""), String(r.actor ?? ""));
    });
  }
  class Qg {
    constructor(e = () => 0, t = 1, r = 1e4) {
      __publicField(this, "now");
      __publicField(this, "timebase");
      __publicField(this, "limit");
      __publicField(this, "events", []);
      __publicField(this, "stop", null);
      this.now = e, this.timebase = t, this.limit = r;
    }
    attach(e) {
      var _a3;
      return (_a3 = this.stop) == null ? void 0 : _a3.call(this), this.stop = Jg(e, (t, r, ...i) => {
        this.events.push([
          this.now(),
          t,
          r,
          ...i
        ]), this.events.length > this.limit && this.events.shift();
      }), this;
    }
    detach() {
      var _a3;
      (_a3 = this.stop) == null ? void 0 : _a3.call(this), this.stop = null;
    }
    clear() {
      this.events = [];
    }
    stream(e = "commands") {
      const t = Xg(e, this.timebase, {
        [_u]: {
          dialect: "command"
        }
      });
      return t.events = [
        ...this.events
      ], t;
    }
  }
  const At = new qg();
  let ku = () => 0;
  function Zg(n) {
    ku = n;
  }
  const ev = new Qg(() => ku(), 1).attach(At), Bs = [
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
  ], xu = Object.fromEntries(Bs.map((n) => [
    n.id,
    n
  ])), Tu = 1023, tv = 816, nv = 0, rv = 2, iv = 20, sv = 48, Zl = 4096, ec = 8192, ov = 42;
  function av(n, e, t) {
    const r = Math.floor(e.length / t), i = (w) => w === nv || (w & (Zl | ec)) === (Zl | ec), o = (w, g) => {
      if (w < 0 || g < 0 || w >= r || g >= t) return false;
      const _ = e[w * t + g] & Tu;
      return _ >= rv && _ <= iv;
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
    return n.setTile(f, b, sv), n.floodCount = 30, n.sendMessage(ov, f, b, true, true), {
      ok: true
    };
  }
  const lv = 5, cv = 6, tc = (n, e) => {
    try {
      return (n.getActiveSprites() ?? []).some((t) => t.type === e && t.frame !== 0);
    } catch {
      return false;
    }
  }, nc = (n) => {
    if (!n) return 0;
    let e = 0;
    for (let t = 0; t < n.length; t++) e = e * 31 + n[t] | 0;
    return e;
  };
  function rc(n, e, t, r) {
    if (!n) return t(), {
      ok: true
    };
    const i = nc(n);
    for (let o = 0; o < e; o++) if (t(), nc(n) !== i) return {
      ok: true
    };
    return {
      ok: false,
      why: r
    };
  }
  const fs = {
    ok: true
  }, Eu = [
    {
      id: "monster",
      label: "Monster",
      make: (n) => tc(n, lv) ? {
        ok: false,
        busy: true,
        why: "The monster is still about"
      } : (n.makeMonster(), fs)
    },
    {
      id: "fire",
      label: "Fire",
      make: (n, e) => rc(e, 40, () => n.makeFire(), "Nothing here will burn")
    },
    {
      id: "flood",
      label: "Flood",
      make: (n, e, t) => {
        const r = rc(e, 20, () => n.makeFlood(), "");
        return r.ok || !e ? r : av(n, e, t);
      }
    },
    {
      id: "meltdown",
      label: "Meltdown",
      make: (n, e) => e && !e.some((t) => (t & Tu) === tv) ? {
        ok: false,
        why: "There is no nuclear power plant to melt down"
      } : (n.makeMeltdown(), fs)
    },
    {
      id: "tornado",
      label: "Tornado",
      make: (n) => tc(n, cv) ? {
        ok: false,
        busy: true,
        why: "The tornado is still about"
      } : (n.makeTornado(), fs)
    },
    {
      id: "earthquake",
      label: "Earthquake",
      make: (n) => (n.makeEarthquake(), fs)
    }
  ], wa = [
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
  function mr(n, e = false) {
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
  function ei(n) {
    if (typeof n.cssPixelsPerTile == "function") return n.cssPixelsPerTile();
    const e = n.canvas;
    if (!e) return 0;
    const t = e.getBoundingClientRect(), r = t.width > 0 ? t.width : e.clientWidth;
    return r <= 0 ? 0 : n.atlasTileWidth * 4 * n.zoom / (e.width / r);
  }
  function uv(n, e, t) {
    if (typeof n.panToKeepWorldAtScreen == "function") {
      n.panToKeepWorldAtScreen(e, t);
      return;
    }
    n.viewport.panToKeepWorldAtScreen(e, t);
  }
  let Bo = false;
  function dv() {
    if (!Bo) {
      if (At.get("sim.toggle-pause")) {
        Bo = true;
        return;
      }
      At.registerAll(fv()), Bo = true;
    }
  }
  function fv() {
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
            oneOf: Ya.filter((n) => !n.disabled).map((n) => n.id)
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
        enabled: Pr,
        run: (n) => {
          const e = n.simulator.micropolis, t = n.simulator.micropolisengine, r = n.args, i = e.getTile(r.x, r.y) & 1023, o = t.WORLD_W, c = t.WORLD_H, d = Xp(r.tool, r.x, r.y, (w, g) => w < 0 || g < 0 || w >= o || g >= c ? null : e.getTile(w, g) & 1023), h = e.doTool(jp(t, r.tool), r.x, r.y);
          n.simulator.render();
          const f = Qp(t, h, r.tool, i, d);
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
        enabled: $o,
        preview: ({ simulator: n }) => ({
          label: (n == null ? void 0 : n.paused) ? "Resume simulation" : "Pause simulation"
        }),
        run: ({ simulator: n }) => {
          n && n.setPaused(!n.paused);
        }
      },
      ...Ir.map((n) => ({
        id: `sim.speed.${n.id}`,
        label: n.label,
        description: `Run the city at ${n.label}: about ${Math.round(Gc(n))} steps a second`,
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
        enabled: $o,
        run: ({ simulator: e }) => {
          e && (e.setSpeed(n), e.setPaused(false));
        }
      })),
      ...Eu.map((n) => ({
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
        enabled: Pr,
        run: ({ simulator: e }) => {
          var _a3;
          if (!(e == null ? void 0 : e.micropolis)) return;
          e.syncMapViews();
          const t = n.make(e.micropolis, e.mapData, ((_a3 = e.micropolisengine) == null ? void 0 : _a3.WORLD_H) ?? 100);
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
            oneOf: Bs.map((n) => n.id)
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
        enabled: Pr,
        run: (n) => {
          var _a3;
          const e = (_a3 = n.simulator) == null ? void 0 : _a3.micropolis, t = n.args, r = xu[t.option];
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
            oneOf: wa.map((n) => n.label.toLowerCase())
          }
        ],
        policy: {
          risk: "reversible",
          allowLLM: true
        },
        enabled: Pr,
        run: (n) => {
          var _a3;
          const e = (_a3 = n.simulator) == null ? void 0 : _a3.micropolis, t = n.args, r = wa.find((i) => i.label.toLowerCase() === t.level);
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
        enabled: Pr,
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
        enabled: On,
        run: ({ simulator: n }) => {
          n && n.setTileSet((n.tileSet + 1) % qn.length);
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
        enabled: On,
        run: ({ simulator: n }) => {
          n && n.setTileSet((n.tileSet + qn.length - 1) % qn.length);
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
            oneOf: qn.map((n) => n.id)
          }
        ],
        policy: {
          risk: "safe",
          allowLLM: true
        },
        enabled: $o,
        run: (n) => {
          const e = qn.findIndex((t) => t.id === n.args.set);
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
        enabled: On,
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
        enabled: On,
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
        enabled: On,
        preview: ({ simulator: n }) => {
          var _a3;
          return {
            label: ((_a3 = n == null ? void 0 : n.micropolis) == null ? void 0 : _a3.heatSteps) ? "Stop cellular automata" : "Start cellular automata"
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
        enabled: On,
        run: (n) => hs(n, -1, 0)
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
        enabled: On,
        run: (n) => hs(n, 1, 0)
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
        enabled: On,
        run: (n) => hs(n, 0, -1)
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
        enabled: On,
        run: (n) => hs(n, 0, 1)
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
        enabled: On,
        run: (n) => sc(n, ic(n, 1.025))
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
        enabled: On,
        run: (n) => sc(n, ic(n, 0.975))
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
        enabled: Pr,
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
        enabled: Pr,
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
  function $o(n) {
    return !!n.simulator;
  }
  function Pr(n) {
    var _a3;
    return !!((_a3 = n.simulator) == null ? void 0 : _a3.micropolis);
  }
  function On(n) {
    return !!n.simulator && !!n.tileRenderer;
  }
  function hs(n, e, t) {
    var _a3;
    const { simulator: r, tileRenderer: i } = n;
    if (!r || !i) return;
    mr(i, false);
    const o = ei(i);
    if (o <= 0) return;
    const c = 48 * Number(((_a3 = n.args) == null ? void 0 : _a3.scale) ?? 1);
    i.panBy(e * c / o, t * c / o), r.render();
  }
  function ic(n, e) {
    var _a3;
    const t = Number((_a3 = n.args) == null ? void 0 : _a3.factor);
    return Number.isFinite(t) && t > 0.5 && t < 2 ? t : e;
  }
  function sc(n, e) {
    const { simulator: t, tileRenderer: r } = n;
    !t || !r || (r.zoomBy(e), t.render());
  }
  let ps = K("road"), Jr = K(null), Wo = K(null), zo = K(0), Ei = K(0);
  const wt = {
    get activeToolId() {
      return l(ps);
    },
    get toolRevision() {
      return l(zo);
    },
    setActiveTool(n) {
      var _a3;
      ((_a3 = Vi[n]) == null ? void 0 : _a3.disabled) || l(ps) !== n && (l(ps) === "query" && Y.clearZoneStatus(), N(ps, n, true), N(Wo, null), N(zo, l(zo) + 1), cm(n));
    },
    get hoverTile() {
      return l(Jr);
    },
    get hoverRevision() {
      return l(Ei);
    },
    setHoverTile(n) {
      var _a3, _b2;
      if (n === null) {
        l(Jr) !== null && (N(Jr, null), N(Ei, l(Ei) + 1));
        return;
      }
      const e = Math.floor(n[0]), t = Math.floor(n[1]);
      ((_a3 = l(Jr)) == null ? void 0 : _a3[0]) === e && ((_b2 = l(Jr)) == null ? void 0 : _b2[1]) === t || (N(Jr, [
        e,
        t
      ], true), N(Ei, l(Ei) + 1));
    },
    get lastToolFeedback() {
      return l(Wo);
    },
    setLastToolFeedback(n) {
      N(Wo, n, true);
    }
  }, Au = "" + new URL("../assets/all.BfktESpU.png", import.meta.url).href, $s = 3, hv = 9, Pu = (n) => Math.max(0.4, Math.min(1.5, n / 600));
  function Mu(n, e, t = 0) {
    if (n < 0 || n >= $s) return null;
    const r = hv * e * Math.sin(Math.PI * n / $s), i = 1 + 0.25 * Math.sin(t * 2.399), o = t * 1.618, c = 0.6 * Math.sin(2 * Math.PI * 13 * i * n + o) + 0.4 * Math.sin(2 * Math.PI * 21 * n + 1.3 + 2 * o), d = 0.6 * Math.sin(2 * Math.PI * 11 * i * n + 0.7 + 3 * o) + 0.4 * Math.sin(2 * Math.PI * 17 * n + 2.1 + o);
    return [
      r * c,
      r * d
    ];
  }
  function Ka(n, e, t = performance.now(), r = 0) {
    const i = Pu(e);
    let o = 0;
    const c = () => {
      const d = Mu((performance.now() - t) / 1e3, i, r);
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
  function pv(n, e, t) {
    const r = [
      ...n.querySelectorAll("[data-shake]")
    ].map((i, o) => Ka(i, e, t, o + 1));
    return () => r.forEach((i) => i());
  }
  var mv = Z('<canvas class="tileview-canvas svelte-1ogsnyu" tabindex="0"></canvas>');
  function gv(n, e) {
    lt(e, true);
    const t = {
      ...Js
    }, r = [
      Au
    ], i = 16, o = 16;
    let c = null, d = null, h = null, f = null, b = false, w = false, g = K(false), _ = K(null), x = null, v = false, k = false, M = K(false), A = true, B = 0, P = null, T = false, F = null;
    function W(C, ie) {
      if (!T || !F) return [
        C,
        ie
      ];
      const Me = C - F[0], He = ie - F[1];
      return Math.abs(Me) >= Math.abs(He) ? [
        C,
        F[1]
      ] : [
        F[0],
        ie
      ];
    }
    function $(C) {
      if (!T || !Q) return C;
      const ie = C[0] - Q[0], Me = C[1] - Q[1];
      return Math.abs(ie) >= Math.abs(Me) ? [
        C[0],
        Q[1]
      ] : [
        Q[0],
        C[1]
      ];
    }
    let ee = K(false), se = [
      0,
      0
    ], ve = [
      0,
      0
    ], Q = [
      0,
      0
    ], oe = false, ke = false, ye = false, Le = false, Ie = false, Be = false, V = 0.05, fe = null, X = 1e3 / 60, pe = [], j = null, Se = 0;
    const z = {};
    let ne = 4, ue = 100, le = null, Xe = null, je = "";
    function Ke(C) {
      if (!c) return [
        0,
        0
      ];
      const ie = c.getBoundingClientRect();
      return [
        C.clientX - ie.left,
        C.clientY - ie.top
      ];
    }
    function De(C) {
      !f || !l(g) || !x || (mr(f, false), se = Ke(C), T = C.ctrlKey, C.shiftKey !== l(ee) && N(ee, C.shiftKey, true), uv(f, x, $(se)), Wt(), Ze(), Ce());
    }
    let G = 0, re = 0;
    function be() {
      if (!c) return {
        vx: 0,
        vy: 0
      };
      const C = c.getBoundingClientRect();
      return Dp(se[0], se[1], C.width, C.height);
    }
    function Ce() {
      if (G || !(v || l(g)) || !f) return;
      const C = be();
      !C.vx && !C.vy || (re = performance.now(), G = requestAnimationFrame(Qe));
    }
    function Qe(C) {
      if (G = 0, !(v || l(g)) || !f) return;
      const ie = be();
      if (T && l(g) && Q && (Math.abs(se[0] - Q[0]) >= Math.abs(se[1] - Q[1]) ? ie.vy = 0 : ie.vx = 0), !ie.vx && !ie.vy) return;
      const Me = Math.min(0.05, Math.max(0, (C - re) / 1e3));
      re = C, mr(f, false);
      const He = ei(f);
      if (He > 0) {
        const it = l(g) ? -1 : 1;
        f.panBy(it * ie.vx * Me / He, it * ie.vy * Me / He), l(g) ? x = f.viewport.screenToWorldTile(se) : (ve = f.viewport.screenToWorldTile(se), wt.setHoverTile(ve), Fe(ve[0], ve[1])), Wt(), Ze();
      }
      G = requestAnimationFrame(Qe);
    }
    function Ye(C) {
      l(g) && (C && l(_) !== null && C.button !== l(_) || (N(g, false), N(_, null), x = null, window.removeEventListener("mousemove", De), window.removeEventListener("mouseup", Ye), Ze()));
    }
    function me() {
      window.addEventListener("mousemove", De), window.addEventListener("mouseup", Ye);
    }
    function Pt() {
      return {
        source: "keyboard",
        simulator: le,
        tileRenderer: f,
        tileLayersLength: r.length,
        heatFlowRangeLow: ne,
        heatFlowRangeHigh: ue,
        args: {}
      };
    }
    function Mt() {
      return oe || ke || ye || Le;
    }
    function fn(C) {
      const ie = {};
      return oe && z.left != null && (ie.left = C - z.left), ke && z.right != null && (ie.right = C - z.right), ye && z.up != null && (ie.up = C - z.up), Le && z.down != null && (ie.down = C - z.down), ie;
    }
    function Yt(C, ie = performance.now()) {
      if (!f || !le || C <= 0) return false;
      const Me = fn(ie);
      if (Object.keys(Me).length === 0) return false;
      mr(f, false);
      const He = ei(f);
      if (He <= 0) return false;
      const { screenDx: it, screenDy: Ae } = Lp(Me, C, t);
      return it === 0 && Ae === 0 ? false : (f.panBy(it / He, Ae / He), Wt(), Ze(), true);
    }
    function rn(C) {
      if (!Mt() || !f || !le) {
        j = null, Se = 0;
        return;
      }
      j = requestAnimationFrame(rn);
      const ie = Se;
      Se = C, !(ie <= 0) && Yt(Math.min((C - ie) / 1e3, 0.05), C);
    }
    function zn() {
      typeof window > "u" || j === null && (Se = 0, j = requestAnimationFrame(rn));
    }
    function sr() {
      j !== null && typeof window < "u" && (cancelAnimationFrame(j), j = null), Se = 0;
    }
    function Sn(C) {
      Rn();
      const ie = performance.now();
      z[C] = ie, Yt(1 / 60, ie), zn();
    }
    function Kt(C) {
      delete z[C], Mt() || sr();
    }
    function $t(C) {
      pe.indexOf(C) < 0 && pe.push(C), fe === null && (fe = setInterval(Gn, X));
    }
    function hn(C) {
      C === null ? pe = [] : pe.indexOf(C) >= 0 && pe.splice(pe.indexOf(C), 1), pe.length === 0 && fe !== null && (clearInterval(fe), fe = null);
    }
    function Gn() {
      if (!f || !le) return;
      const C = Pt();
      Ie && At.dispatch("view.zoom-in", C), Be && At.dispatch("view.zoom-out", C);
    }
    function Wt() {
      const C = f == null ? void 0 : f.viewport;
      if (!C) return;
      const ie = `${C.panX},${C.panY},${C.zoom},${C.screenWidth},${C.screenHeight},${C.screenZoomFactor}`;
      if (ie === je) return;
      je = ie;
      const Me = f ? ei(f) : 0;
      Me > 0 && Y.setMapView(C.panX, C.panY, C.screenWidth / Me, C.screenHeight / Me), Y.bumpMapCameraRevision();
    }
    dv(), St(() => {
      Y.mapRevision, w && f && Ze();
    });
    async function pn(C) {
      console.log("TileView.svelte: initialize:", "micropolisSimulator:", C), le = C;
      const ie = C;
      if (Zg(() => ie.ticks), !le || !c) return;
      if (b && f) {
        console.log("TileView.svelte: initialize skipped (already initialized)"), q();
        return;
      }
      if (c == null) {
        console.log("TileView.svelte: initialize: canvasGL is null!");
        return;
      }
      const Me = new URLSearchParams(location.search).get("renderer"), He = Me ? [
        Me,
        "canvas"
      ] : [
        "webgpu",
        "canvas"
      ], it = new URLSearchParams(location.search), Ae = (Ee, $e) => {
        if (!it.has(Ee)) return $e;
        const vt = it.get(Ee);
        return vt !== "0" && vt !== "off" && vt !== "false";
      }, Jt = Ae("pointer", true), Ve = Ae("ghost", false);
      A = Ae("ants", true);
      const It = iu(c, {
        prefer: He
      });
      if (It == null) {
        console.log("TileView.svelte: initialize: no supported renderer backend!");
        return;
      }
      h = It.backend, d = It.webglContext, console.log(`TileView.svelte: using ${h} tile renderer`);
      const tt = le.micropolisengine;
      if (!tt) return;
      const jt = It.renderer;
      if (await jt.initialize(c, It.context, le.mapData, le.mopData, tt.WORLD_W, tt.WORLD_H, i, o, r), f = jt, jt.zoomMin = 1 / 64, N(M, Jt && jt instanceof pr, true), At.setDefaultContext({
        simulator: le,
        tileRenderer: jt
      }), jt instanceof pr && (jt.onNeedsRender = () => Ze(), Ve)) {
        const Ee = Math.floor(tt.WORLD_W / 2), $e = Math.floor(tt.WORLD_H / 2);
        Vn = [
          {
            tileX: Ee + 3,
            tileY: $e - 1,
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
      if (w = true, f.panTo(tt.WORLD_W * 0.5, tt.WORLD_H * 0.5), f.zoomTo(1), f.tileLayer = 0, le.setTileSet(jh()), Y.registerEarthquake((Ee) => _n(Ee)), Y.registerMapPan((Ee, $e, vt) => {
        vt ? vn(Ee, $e) : (Rn(), f == null ? void 0 : f.panTo(Ee, $e), Ze());
      }), typeof window < "u" && c.addEventListener("wheel", Ct, {
        passive: false
      }), b = true, q(), m(), typeof document < "u") {
        const Ee = () => {
          const $e = document.hidden;
          le && le.setPaused($e), $e || requestAnimationFrame(() => {
            q(), Ze();
          });
        };
        document.addEventListener("visibilitychange", Ee);
      }
      const Oe = c == null ? void 0 : c.parentElement;
      Oe && typeof ResizeObserver < "u" ? (Xe = new ResizeObserver((Ee) => {
        requestAnimationFrame(q);
      }), Xe.observe(Oe), console.log("TileView.svelte: ResizeObserver attached to parent."), requestAnimationFrame(q)) : (console.warn("TileView.svelte: ResizeObserver not supported or parentElement not found. Falling back to window resize."), typeof window < "u" && window.addEventListener("resize", xr), requestAnimationFrame(q));
    }
    function Ze() {
      if (!(!w || !f || !le) && le.syncMapViews()) {
        f.mapData = le.mapData, f.mopData = le.mopData, f instanceof pr && zr(f);
        try {
          const C = Hn();
          C && (f.panX += C[0], f.panY += C[1]), f.render(), C && (f.panX -= C[0], f.panY -= C[1]), Wt(), f instanceof pr && f.animating() && !B && (B = requestAnimationFrame(() => {
            B = 0, Ze();
          }));
        } catch (C) {
          console.warn("TileView.svelte: render failed:", C);
        }
      }
    }
    let mn = 0, or = 0, Mn = 0;
    function _n(C = 600) {
      mn = performance.now(), or = Pu(C), Mn || (Mn = requestAnimationFrame(Je));
    }
    function Je() {
      Mn = 0, Ze(), performance.now() - mn < $s * 1e3 && (Mn = requestAnimationFrame(Je));
    }
    let gn = 0;
    function Rn() {
      gn && cancelAnimationFrame(gn), gn = 0;
    }
    function vn(C, ie) {
      if (!f) return;
      Rn();
      const Me = f.panX, He = f.panY, it = ei(f) || 1, Ae = Math.hypot(C - Me, ie - He) * it / Math.max(1, Math.min(f.viewport.screenWidth, f.viewport.screenHeight)), Jt = Math.max(350, Math.min(1400, 350 + 450 * Math.sqrt(Ae))), Ve = performance.now(), It = () => {
        if (!f) return;
        const tt = Math.min(1, (performance.now() - Ve) / Jt), jt = tt < 0.5 ? 4 * tt * tt * tt : 1 - (-2 * tt + 2) ** 3 / 2;
        f.panTo(Me + (C - Me) * jt, He + (ie - He) * jt), Ze(), gn = tt < 1 ? requestAnimationFrame(It) : 0;
      };
      gn = requestAnimationFrame(It);
    }
    function Hn() {
      if (!mn || !f) return null;
      const C = (performance.now() - mn) / 1e3;
      if (C >= $s) return mn = 0, null;
      const ie = ei(f), Me = Mu(C, or);
      return ie <= 0 || !Me ? null : [
        Me[0] / ie,
        Me[1] / ie
      ];
    }
    let Vn = [], ar = [];
    function _r(C, ie = []) {
      Vn = C, ar = ie, Ze();
    }
    function Wr() {
      return l(M);
    }
    let yn = false;
    function lr(C) {
      yn = C, Ze();
    }
    function Ue() {
      return f instanceof pr;
    }
    function zr(C) {
      var _a3;
      const ie = C.overlays;
      ie.sprites = Wg($i(), {
        worldPixelToDevice: (Ve, It) => C.worldPixelToDevice(Ve, It),
        devicePixelsPerTile: () => C.devicePixelsPerTile(),
        tileWidth: i
      });
      const Me = Vn.map((Ve) => ({
        march: 8,
        ...Ve
      })), He = wt.hoverTile, it = wt.activeToolId;
      if (He && !l(g)) {
        const Ve = Ds(He[0], He[1], it), tt = (((_a3 = Vi[it]) == null ? void 0 : _a3.cost) ?? 0) > Y.totalFunds ? Oh : {};
        ie.tileCursors = [
          ...Me,
          {
            tileX: Ve.x,
            tileY: Ve.y,
            tilesW: Ve.w,
            tilesH: Ve.h,
            tool: it,
            pressed: k,
            ...k ? {
              throb: 1
            } : {},
            ...A ? {
              march: 8
            } : {},
            ...tt
          }
        ];
      } else ie.tileCursors = Me;
      const Ae = C.backingStoreScale(), Jt = ar.map((Ve) => ({
        ...Ve,
        x: Ve.x * Ae,
        y: Ve.y * Ae
      }));
      ie.pointers = l(M) && He && !yn ? [
        ...Jt,
        {
          x: se[0] * Ae,
          y: se[1] * Ae,
          shape: l(g) ? "hand" : "arrow"
        }
      ] : Jt;
    }
    St(() => {
      $i(), Or(() => {
        f instanceof pr && Ze();
      });
    });
    function Hr() {
      return f ? {
        panX: f.panX,
        panY: f.panY,
        zoom: f.zoom
      } : null;
    }
    function kr(C) {
      f && (f.zoomTo(C.zoom), f.panTo(C.panX, C.panY), Ze());
    }
    function U() {
      return f && mr(f, false), (f == null ? void 0 : f.viewport) ?? null;
    }
    function q() {
      if (!c || !f) return;
      const C = c.getBoundingClientRect(), ie = C.width, Me = C.height, He = window.devicePixelRatio || 1, it = Math.round(ie * He), Ae = Math.round(Me * He);
      if (c.width !== it || c.height !== Ae || it < 100 || Ae < 100) {
        const Jt = Math.max(it, 100), Ve = Math.max(Ae, 100);
        if (c.width = Jt, c.height = Ve, console.log(`TileView.svelte: Resized canvas drawing buffer to ${c.width}x${c.height}`), d && d.viewport(0, 0, c.width, c.height), h === "canvas") {
          const tt = c.getContext("2d");
          tt && (f.context = tt);
        }
        const It = ie > 0 ? c.width / ie : He;
        f.setScreenSize(ie, Me, It, true), Ze();
      } else {
        const Jt = ie > 0 ? c.width / ie : He;
        f.setScreenSize(ie, Me, Jt, true), Ze();
      }
    }
    function Te(C) {
      se = Ke(C), T = C.ctrlKey, C.shiftKey !== l(ee) && N(ee, C.shiftKey, true), f != null && (mr(f, false), ve = f.viewport.screenToWorldTile(se), wt.setHoverTile(ve));
    }
    function Fe(C, ie) {
      if (!(le == null ? void 0 : le.micropolis)) return;
      P || (F = [
        Math.floor(C),
        Math.floor(ie)
      ]);
      const [Me, He] = W(Math.floor(C), Math.floor(ie));
      if ((P == null ? void 0 : P[0]) === Me && P[1] === He) return;
      const it = wt.activeToolId, Ae = P ? hm(P, [
        Me,
        He
      ], Kp(it)) : [
        [
          Me,
          He
        ]
      ];
      if (P = [
        Me,
        He
      ], !Ae.length) return;
      const Jt = le;
      (async () => {
        let Ve = false, It = null;
        for (const [tt, jt] of Ae) {
          const Oe = await At.dispatch("tool.apply", {
            source: "pointer",
            simulator: Jt,
            tileRenderer: f,
            args: {
              tool: it,
              x: tt,
              y: jt
            }
          });
          Oe.message ? It = Oe.message : Oe.handled !== false && (Ve = true);
        }
        wt.setLastToolFeedback(Ve ? null : It), Ve ? lm(it) : It && pu(), Y.poke.bumpMap();
      })();
    }
    function ze(C) {
      return C === 1 || C === 2 && !e.onpie;
    }
    function Pe(C) {
      return l(ee) || ze(C.button) || C.button === 0 && C.shiftKey;
    }
    function rt(C) {
      if (f) {
        if (Rn(), Te(C), C.button === 2 && e.onpie && !C.shiftKey) {
          C.preventDefault(), e.onpie(C.clientX, C.clientY);
          return;
        }
        if (Pe(C)) {
          C.preventDefault(), mr(f, false), N(g, true), N(_, C.button, true), Q = se, f.panX, f.panY, x = f.viewport.screenToWorldTile(se), me();
          return;
        }
        C.button === 0 && (P = null, v = true, k = true, Fe(ve[0], ve[1]), Ze());
      }
    }
    function et(C) {
      f && (Te(C), !l(g) && (v && C.buttons & 1 && (Fe(ve[0], ve[1]), Ce()), f instanceof pr && Ze()));
    }
    function kt(C) {
      l(g) && Ye(C), C.button === 0 && (v = false, k = false, P = null, Ze());
    }
    function qt(C) {
      if (!le || !le.micropolis || !f || !le) return;
      const ie = C.key;
      if (ie === "Shift" && N(ee, true), ie === "Control" && (T = true), ie.length === 1 && !C.ctrlKey && !C.metaKey && !C.altKey) {
        const Me = qp[ie.toLowerCase()];
        if (Me) {
          wt.setActiveTool(Me);
          return;
        }
      }
      switch (ie) {
        case " ":
          C.preventDefault(), At.dispatchShortcut(Jl(C), en(C));
          break;
        case "ArrowLeft":
          oe || (oe = true, Sn("left"));
          break;
        case "ArrowRight":
          ke || (ke = true, Sn("right"));
          break;
        case "ArrowUp":
          ye || (ye = true, Sn("up"));
          break;
        case "ArrowDown":
          Le || (Le = true, Sn("down"));
          break;
        case ",":
          Ie || (Ie = true, At.dispatch("view.zoom-in", Pt()), $t(ie));
          break;
        case ".":
          Be || (Be = true, At.dispatch("view.zoom-out", Pt()), $t(ie));
          break;
        case "+":
          C.preventDefault(), At.dispatch("tile-layer.next", en(C));
          break;
        case "_":
          C.preventDefault(), At.dispatch("tile-layer.previous", en(C));
          break;
        default:
          At.dispatchShortcut(Jl(C), en(C));
          break;
      }
    }
    function en(C, ie = {}) {
      return {
        source: "keyboard",
        event: C,
        target: C.target,
        simulator: le,
        tileRenderer: f,
        tileLayersLength: r.length,
        heatFlowRangeLow: ne,
        heatFlowRangeHigh: ue,
        args: ie
      };
    }
    function kn(C) {
      const ie = C.key;
      switch (ie === "Shift" && N(ee, false), ie === "Control" && (T = false), ie) {
        case "ArrowLeft":
          oe = false, Kt("left");
          break;
        case "ArrowRight":
          ke = false, Kt("right");
          break;
        case "ArrowDown":
          Le = false, Kt("down");
          break;
        case "ArrowUp":
          ye = false, Kt("up");
          break;
        case ",":
          Ie = false, hn(ie);
          break;
        case ".":
          Be = false, hn(ie);
          break;
      }
    }
    function Ct(C) {
      if (!f || !le) return;
      C.preventDefault(), C.stopPropagation();
      const Me = 1 + (C.deltaY > 0 ? -V : V);
      f.zoomBy(Me), le.render();
    }
    function Ut(C) {
      le && le.setTileSet(C);
    }
    function Rt(C) {
      !f || !le || (f.tileLayer = C, le.render());
    }
    function m() {
      c && document.activeElement !== c && c.focus();
    }
    function Ft(C) {
      if (C.rotationRate) {
        const { alpha: ie, beta: Me, gamma: He } = C.rotationRate;
        console.log(`TileView: handleDeviceMotion: event: ${C} alpha: ${ie} beta: ${Me} gamma: ${He}`);
      }
    }
    Sr(() => {
      if (console.log("TileView.svelte: onMount"), typeof window < "u" && (window.addEventListener("devicemotion", Ft, false), c)) {
        const C = c;
        C.addEventListener("mouseenter", () => {
          C.focus();
        });
      }
    }), $a(() => {
      if (console.log("TileView.svelte: onDestroy"), hn(null), sr(), typeof window < "u") {
        if (window.removeEventListener("mousemove", De), window.removeEventListener("mouseup", Ye), window.removeEventListener("devicemotion", Ft), c) {
          const C = c;
          C.removeEventListener("wheel", Ct), C.removeEventListener("mouseenter", () => {
            C.focus();
          });
        }
        window.removeEventListener("resize", xr);
      }
      b = false, w = false, f = null, Xe && (Xe.disconnect(), console.log("TileView.svelte: ResizeObserver disconnected."));
    });
    function xr() {
      requestAnimationFrame(q);
    }
    var Vr = {
      initialize: pn,
      render: Ze,
      shake: _n,
      setRemoteCursors: _r,
      drawsPointer: Wr,
      liftPointer: lr,
      drawsOverlays: Ue,
      getView: Hr,
      setView: kr,
      getMapViewport: U,
      trackMouse: Te,
      onmousedown: rt,
      onmousemove: et,
      onmouseup: kt,
      onkeydown: qt,
      onkeyup: kn,
      onwheel: Ct,
      setTileSet: Ut,
      setTileLayer: Rt,
      refocusCanvas: m
    }, sn = mv();
    let cr;
    return Xt(sn, (C) => c = C, () => c), ge((C) => cr = bt(sn, "", cr, C), [
      () => ({
        cursor: l(M) ? "none" : Jp(wt.activeToolId, l(g), l(ee))
      })
    ]), we("mousedown", sn, rt), we("mousemove", sn, et), we("mouseup", sn, kt), we("keydown", sn, qt), we("keyup", sn, kn), Un("mouseleave", sn, () => {
      l(g) || (v = false, k = false, P = null, wt.setHoverTile(null), Ze());
    }), we("contextmenu", sn, (C) => C.preventDefault()), H(n, sn), ct(Vr);
  }
  Dt([
    "mousedown",
    "mousemove",
    "mouseup",
    "keydown",
    "keyup",
    "contextmenu"
  ]);
  const ba = "micropolis-tools-shown", Sa = "micropolis-tools-width", Ws = 96, Ru = 360;
  function vv() {
    var _a3;
    try {
      return ((_a3 = globalThis.localStorage) == null ? void 0 : _a3.getItem(ba)) !== "0";
    } catch {
      return true;
    }
  }
  function yv() {
    var _a3;
    try {
      const n = Number((_a3 = globalThis.localStorage) == null ? void 0 : _a3.getItem(Sa));
      return Number.isFinite(n) && n > 0 ? Math.max(Ws, Math.min(Ru, n)) : null;
    } catch {
      return null;
    }
  }
  const Zt = Tt({
    shown: vv(),
    width: yv()
  });
  function Ho(n) {
    Zt.width = n === null ? null : Math.round(Math.max(Ws, Math.min(Ru, n)));
    try {
      Zt.width === null ? localStorage.removeItem(Sa) : localStorage.setItem(Sa, String(Zt.width));
    } catch {
    }
  }
  function oc() {
    Zt.shown = !Zt.shown;
    try {
      Zt.shown ? localStorage.removeItem(ba) : localStorage.setItem(ba, "0");
    } catch {
    }
  }
  var wv = Z('<span class="ghost svelte-1r4g0cb" aria-hidden="true"> </span>'), bv = Z('<span class="afterimage svelte-1r4g0cb" data-part="afterimage"><!> <span class="now svelte-1r4g0cb"> </span></span>');
  function _a(n, e) {
    lt(e, true);
    let t = ot(e, "ghosts", 19, () => []), r = ot(e, "linger", 3, 240), i = K(Tt([])), o = K(0), c = null, d = 0;
    St(() => {
      const _ = e.value, x = t();
      if (c !== null && c !== _) {
        const v = performance.now(), k = [
          c,
          ...x
        ].filter((A) => A !== _), M = Or(() => l(i).filter((A) => v - A.at < r()));
        N(i, [
          ...M,
          ...k.map((A) => ({
            text: A,
            at: v,
            id: d++
          }))
        ], true);
      }
      c = _;
    }), St(() => {
      if (!l(i).length) return;
      let _ = requestAnimationFrame(function x(v) {
        N(o, v, true), l(i).some((k) => v - k.at < r()) ? _ = requestAnimationFrame(x) : N(i, [], true);
      });
      return () => cancelAnimationFrame(_);
    });
    const h = (_) => Math.max(0, 1 - (l(o) - _.at) / r());
    var f = bv(), b = L(f);
    Ge(b, 17, () => l(i), (_) => _.id, (_, x) => {
      var v = wv();
      let k;
      var M = L(v, true);
      R(v), ge((A) => {
        k = bt(v, "", k, A), ce(M, l(x).text);
      }, [
        () => ({
          "--fade": h(l(x))
        })
      ]), H(_, v);
    });
    var w = O(b, 2), g = L(w, true);
    R(w), R(f), ge(() => ce(g, e.value)), H(n, f), ct();
  }
  var Sv = Z('<span class="date svelte-12d2vi7" data-part="date"><!> <!></span>');
  function _v(n, e) {
    lt(e, true);
    let t = ot(e, "monthNames", 3, Pp), r = ot(e, "linger", 3, 240), i = null;
    const o = te(() => {
      const b = {
        month: e.month,
        year: e.year
      }, w = i ? Mp(i, b) : {
        months: [],
        years: []
      };
      return i = b, w;
    }), c = (b) => t()[(b % 12 + 12) % 12] ?? "";
    var d = Sv(), h = L(d);
    {
      let b = te(() => c(e.month)), w = te(() => l(o).months.map(c));
      _a(h, {
        get value() {
          return l(b);
        },
        get ghosts() {
          return l(w);
        },
        get linger() {
          return r();
        }
      });
    }
    var f = O(h, 2);
    {
      let b = te(() => String(e.year)), w = te(() => l(o).years.map(String));
      _a(f, {
        get value() {
          return l(b);
        },
        get ghosts() {
          return l(w);
        },
        get linger() {
          return r();
        }
      });
    }
    R(d), H(n, d), ct();
  }
  var kv = Z('<div class="gauge svelte-14mg002" role="meter"><div class="track svelte-14mg002"><div class="bar svelte-14mg002"></div> <div class="zero svelte-14mg002"></div></div> <span class="key svelte-14mg002"> </span></div>'), xv = Z('<div data-panel-body="demand"></div>');
  function Iu(n, e) {
    lt(e, true);
    let t = ot(e, "compact", 3, false);
    const r = te(() => {
      var _a3, _b2;
      Y.demandR, Y.demandC, Y.demandI, Y.cityTime;
      const d = ((_b2 = (_a3 = Y.attachedSimulator) == null ? void 0 : _a3.micropolis) == null ? void 0 : _b2.getDemands()) ?? {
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
    var i = xv();
    let o;
    Ge(i, 21, () => l(r), (c) => c.key, (c, d) => {
      var h = kv();
      ae(h, "aria-valuemin", -100), ae(h, "aria-valuemax", 100);
      var f = L(h), b = L(f);
      let w;
      wn(2), R(f);
      var g = O(f, 2), _ = L(g, true);
      R(g), R(h), ge((x, v) => {
        ae(h, "aria-label", `${l(d).name ?? ""} demand`), ae(h, "aria-valuenow", x), w = bt(b, "", w, v), ce(_, l(d).key);
      }, [
        () => Math.round(l(d).value * 100),
        () => ({
          background: l(d).colour,
          height: `${Math.abs(l(d).value) * 50}%`,
          bottom: l(d).value >= 0 ? "50%" : `${50 - Math.abs(l(d).value) * 50}%`
        })
      ]), H(c, h);
    }), R(i), ge(() => o = mt(i, 1, "demand svelte-14mg002", null, o, {
      compact: t()
    })), H(n, i), ct();
  }
  const zs = Tt({
    open: false
  });
  function Cu() {
    zs.open = !zs.open;
  }
  var Tv = Z('<div class="hud-feedback svelte-15fxgtu"> </div>'), Ev = Z('<div data-shake="" aria-live="polite"><div class="hud-row hud-row-primary svelte-15fxgtu"><span class="hud-funds svelte-15fxgtu"><!></span> <span class="hud-date svelte-15fxgtu"><!> </span></div> <div class="hud-row hud-meta svelte-15fxgtu"><span class="hud-rci svelte-15fxgtu"><!></span> <span class="hud-tax svelte-15fxgtu"> </span> <span> </span> <button type="button" class="hud-help svelte-15fxgtu" title="Keys and help (?)" aria-label="Keys and help">?</button></div> <!></div>');
  function Av(n, e) {
    lt(e, true);
    const t = te(() => Y.totalFunds), r = te(() => `${Y.cityMonth}/${Y.cityYear} \xB7 ${Y.cityName || "Micropolis"}`), i = te(() => Y.simPaused ? "Paused" : Ks(Y.speedId).label), o = te(() => `Tax ${Y.cityTax}%`);
    let c = K(null), d = K(null), h = K(false);
    const f = (oe, ke) => {
      const ye = ke == null ? void 0 : ke.getBoundingClientRect();
      return !!ye && oe.clientX >= ye.left && oe.clientX <= ye.right && oe.clientY >= ye.top && oe.clientY <= ye.bottom;
    };
    St(() => {
      const oe = (ke) => {
        N(h, f(ke, l(c)) && !f(ke, l(d)), true);
      };
      return addEventListener("pointermove", oe, {
        passive: true
      }), () => removeEventListener("pointermove", oe);
    });
    var b = Ev();
    let w;
    var g = L(b), _ = L(g), x = L(_);
    {
      let oe = te(() => `$${l(t).toLocaleString()}`);
      _a(x, {
        get value() {
          return l(oe);
        }
      });
    }
    R(_);
    var v = O(_, 2), k = L(v);
    _v(k, {
      get month() {
        return Y.cityMonth;
      },
      get year() {
        return Y.cityYear;
      }
    });
    var M = O(k);
    R(v), R(g);
    var A = O(g, 2), B = L(A), P = L(B);
    Iu(P, {
      compact: true
    }), R(B);
    var T = O(B, 2), F = L(T, true);
    R(T);
    var W = O(T, 2);
    let $;
    var ee = L(W, true);
    R(W);
    var se = O(W, 2);
    Xt(se, (oe) => N(d, oe), () => l(d)), R(A);
    var ve = O(A, 2);
    {
      var Q = (oe) => {
        var ke = Tv(), ye = L(ke, true);
        R(ke), ge(() => ce(ye, wt.lastToolFeedback)), H(oe, ke);
      };
      Re(ve, (oe) => {
        wt.lastToolFeedback && oe(Q);
      });
    }
    R(b), Xt(b, (oe) => N(c, oe), () => l(c)), ge(() => {
      w = mt(b, 1, "game-hud svelte-15fxgtu", null, w, {
        "beside-toggle": !Zt.shown,
        "see-through": l(h)
      }), ae(v, "title", l(r)), ce(M, ` \xB7 ${(Y.cityName || "Micropolis") ?? ""}`), ce(F, l(o)), $ = mt(W, 1, "hud-speed svelte-15fxgtu", null, $, {
        paused: Y.simPaused
      }), ce(ee, l(i));
    }), we("click", se, function(...oe) {
      Cu == null ? void 0 : Cu.apply(this, oe);
    }), H(n, b), ct();
  }
  Dt([
    "click"
  ]);
  const Pv = [
    {
      title: "Tools",
      rows: Va.flatMap((n) => n.tools.filter((e) => e.shortcut).map((e) => ({
        keys: e.shortcut,
        action: cu(e)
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
  var Mv = Z('<div class="help-row svelte-11f9ikf"><dt class="svelte-11f9ikf"><kbd class="svelte-11f9ikf"> </kbd></dt> <dd class="svelte-11f9ikf"> </dd></div>'), Rv = Z('<section class="help-section svelte-11f9ikf"><h3 class="svelte-11f9ikf"> </h3> <dl class="help-list svelte-11f9ikf"></dl></section>'), Iv = Z('<div class="help-backdrop svelte-11f9ikf" role="presentation"></div> <div class="help-modal svelte-11f9ikf" role="dialog" aria-labelledby="help-title" aria-modal="true"><header class="help-header svelte-11f9ikf"><h2 id="help-title" class="svelte-11f9ikf">Keyboard shortcuts</h2> <button type="button" class="help-close svelte-11f9ikf" aria-label="Close help">\xD7</button></header> <div class="help-body svelte-11f9ikf"></div> <section class="help-section help-more svelte-11f9ikf"><h3 class="svelte-11f9ikf">Read more</h3> <ul class="svelte-11f9ikf"><li><a href="/pages/play-guide" target="_blank" rel="noopener" class="svelte-11f9ikf">Playing Micropolis</a>: this screen, its panels and keys</li> <li><a href="/manual/tutorial.html" target="_blank" rel="noopener" class="svelte-11f9ikf">Tutorial</a>: build a city step by step</li> <li><a href="/manual/reference.html" target="_blank" rel="noopener" class="svelte-11f9ikf">Reference</a>: every tool, window and menu</li> <li><a href="/manual/inside.html" target="_blank" rel="noopener" class="svelte-11f9ikf">Inside the simulator</a>: how the city works</li> <li><a href="/manual/index.html" target="_blank" rel="noopener" class="svelte-11f9ikf">The whole manual</a></li> <li><a href="/pages/about" target="_blank" rel="noopener" class="svelte-11f9ikf">About Micropolis</a></li></ul></section> <p class="help-footer svelte-11f9ikf">Micropolis in WebAssembly \u2014 classic SimCity lineage, ported by Don Hopkins. <a href="https://github.com/SimHacker/MicropolisCore" target="_blank" rel="noopener noreferrer" class="svelte-11f9ikf">GitHub</a></p></div>', 1);
  function Cv(n, e) {
    lt(e, true);
    const t = te(() => zs.open);
    function r() {
      zs.open = false;
    }
    const i = Cu;
    function o(f) {
      return f.key === "?" || f.key === "/" && f.shiftKey;
    }
    Sr(() => {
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
    var c = dn(), d = gt(c);
    {
      var h = (f) => {
        var b = Iv(), w = gt(b), g = O(w, 2), _ = L(g), x = O(L(_), 2);
        R(_);
        var v = O(_, 2);
        Ge(v, 21, () => Pv, (k) => k.title, (k, M) => {
          var A = Rv(), B = L(A), P = L(B, true);
          R(B);
          var T = O(B, 2);
          Ge(T, 21, () => l(M).rows, (F) => F.keys + F.action, (F, W) => {
            var $ = Mv(), ee = L($), se = L(ee), ve = L(se, true);
            R(se), R(ee);
            var Q = O(ee, 2), oe = L(Q, true);
            R(Q), R($), ge(() => {
              ce(ve, l(W).keys), ce(oe, l(W).action);
            }), H(F, $);
          }), R(T), R(A), ge(() => ce(P, l(M).title)), H(k, A);
        }), R(v), wn(4), R(g), we("click", w, r), we("click", x, r), H(f, b);
      };
      Re(d, (f) => {
        l(t) && f(h);
      });
    }
    H(n, c), ct();
  }
  Dt([
    "click"
  ]);
  const Gt = "center", un = (n) => (n % 360 + 360) % 360, Ja = (n, e) => un(Math.atan2(n, -e) * 180 / Math.PI), Fu = (n) => {
    const e = n * Math.PI / 180;
    return {
      x: Math.sin(e),
      y: -Math.cos(e)
    };
  }, Cr = (n, e) => {
    const t = Math.abs(un(n) - un(e));
    return t > 180 ? 360 - t : t;
  }, ka = 1e-9, Lu = (n, e) => n.subtend >= 360 || Cr(e, n.direction) <= n.subtend / 2 + ka, Ou = (n, e) => e.inner ?? n.center.radius, Fv = (n, e, t) => t >= Ou(n, e) && (e.outer == null || t < e.outer);
  function Lv(n, e, t) {
    const r = Math.hypot(e, t);
    if (r < n.center.radius) return n.center.target ? Gt : null;
    const i = Ja(e, t);
    let o = null;
    for (const c of n.slices) c.enabled === false || !Fv(n, c, r) || !Lu(c, i) || (!o || Cr(i, c.direction) < Cr(i, o.direction) - ka || Math.abs(Cr(i, c.direction) - Cr(i, o.direction)) <= ka && (c.ring ?? 0) < (o.ring ?? 0)) && (o = c);
    return (o == null ? void 0 : o.id) ?? null;
  }
  function xa(n, e, t) {
    for (let r = n.length - 1; r >= 0; r--) {
      const i = n[r];
      if (e >= i.x && e < i.x + i.w && t >= i.y && t < i.y + i.h) return i.id;
    }
    return null;
  }
  function Ta(n, e, t) {
    const r = n.slices.filter((c) => c.enabled !== false);
    if (!r.length) return null;
    const i = Math.min(...r.map((c) => c.ring ?? 0));
    let o = null;
    for (const c of r) (c.ring ?? 0) !== i || !Lu(c, e) || (!o || Cr(e, c.direction) < Cr(e, o.direction)) && (o = c);
    return (o == null ? void 0 : o.id) ?? null;
  }
  function ac(n, e, t) {
    const r = Ou(n, e), i = e.outer ?? t, o = (w) => +w.toFixed(3);
    if (e.subtend >= 360) {
      const w = (g) => `M ${o(g)} 0 A ${o(g)} ${o(g)} 0 1 1 ${o(-g)} 0 A ${o(g)} ${o(g)} 0 1 1 ${o(g)} 0 Z`;
      return r > 0 ? `${w(i)} ${w(r)}` : w(i);
    }
    const c = e.direction - e.subtend / 2, d = e.direction + e.subtend / 2, h = (w, g) => {
      const _ = Fu(w);
      return `${o(_.x * g)} ${o(_.y * g)}`;
    }, f = e.subtend > 180 ? 1 : 0, b = r > 0 ? `L ${h(d, r)} A ${o(r)} ${o(r)} 0 ${f} 0 ${h(c, r)}` : "L 0 0";
    return `M ${h(c, i)} A ${o(i)} ${o(i)} 0 ${f} 1 ${h(d, i)} ${b} Z`;
  }
  function Nu(n) {
    const { count: e, first: t = 0, clockwise: r = true, gap: i = 0, inner: o, outer: c, ring: d } = n;
    if (!(e >= 1)) return [];
    const h = 360 / e, f = n.prefix ?? (d ? `r${d}s` : "s");
    return Array.from({
      length: e
    }, (b, w) => {
      var _a3;
      const g = {
        id: ((_a3 = n.ids) == null ? void 0 : _a3[w]) ?? `${f}${w}`,
        direction: un(t + (r ? 1 : -1) * w * h),
        subtend: Math.max(0, h - i)
      };
      return o !== void 0 && (g.inner = o), c !== void 0 && (g.outer = c), d !== void 0 && (g.ring = d), g;
    });
  }
  function Ov(n, e = {}) {
    const t = [
      ...n
    ].map((o) => ({
      ...o,
      direction: un(o.direction)
    })).sort((o, c) => o.direction - c.direction), r = t.length, i = e.gap ?? 0;
    return t.map((o, c) => {
      const d = t[(c + r - 1) % r].direction, h = t[(c + 1) % r].direction, f = r === 1 ? 180 : un(o.direction - d) / 2, b = r === 1 ? 180 : un(h - o.direction) / 2, w = {
        id: o.id,
        direction: un(o.direction + (b - f) / 2),
        subtend: Math.max(0, f + b - i)
      };
      return e.inner !== void 0 && (w.inner = e.inner), e.outer !== void 0 && (w.outer = e.outer), e.ring !== void 0 && (w.ring = e.ring), w;
    });
  }
  const Vo = 10;
  function Nv(n, e, t = false, r = {}) {
    const i = un(n), o = Fu(i), c = i <= Vo || i >= 360 - Vo, d = Math.abs(i - 180) <= Vo;
    if (t) {
      const x = i < 180;
      return {
        x: o.x * e,
        y: o.y * e,
        anchor: x ? "start" : "end",
        baseline: "middle",
        rotate: x ? i - 90 : i + 90,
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
  function Dv(n, e, t = {}) {
    if (!n.length) return Nu({
      ...t,
      count: e.length,
      ids: e
    });
    const r = [
      ...n
    ].map((x) => ({
      ...x,
      direction: un(x.direction)
    })).sort((x, v) => x.direction - v.direction), i = r.map((x, v) => {
      const k = r[(v + 1) % r.length], M = r.length === 1 ? 360 : un(k.direction - x.direction) || 360;
      return {
        from: x.direction,
        size: M,
        count: 0,
        share: 0
      };
    }), o = i.reduce((x, v) => x + v.size, 0);
    for (const x of i) x.share = e.length * x.size / o, x.count = Math.floor(x.share);
    let c = e.length - i.reduce((x, v) => x + v.count, 0);
    for (const x of [
      ...i
    ].sort((v, k) => k.share - k.count - (v.share - v.count))) {
      if (c-- <= 0) break;
      x.count++;
    }
    const d = r.map((x) => ({
      ...x,
      pinned: true
    }));
    let h = 0;
    for (const x of i) for (let v = 1; v <= x.count; v++) d.push({
      id: e[h++],
      direction: un(x.from + x.size * v / (x.count + 1)),
      pinned: false
    });
    d.sort((x, v) => x.direction - v.direction);
    const f = d.length;
    if (f === 1) return Ov(d, t);
    const b = (x) => un(d[(x + 1) % f].direction - d[x].direction) || 360, w = d.map((x, v) => b(v) / 2), g = d.map((x, v) => b((v + f - 1) % f) / 2);
    d.forEach((x, v) => {
      if (!x.pinned) return;
      const k = Math.min(g[v], w[v]);
      g[v] = w[v] = k, w[(v + f - 1) % f] = b((v + f - 1) % f) - k, g[(v + 1) % f] = b(v) - k;
    });
    const _ = t.gap ?? 0;
    return d.map((x, v) => {
      const k = x.direction - g[v], M = x.direction + w[v], A = {
        id: x.id,
        direction: un((k + M) / 2),
        subtend: Math.max(0, M - k - _)
      };
      return t.inner !== void 0 && (A.inner = t.inner), t.outer !== void 0 && (A.outer = t.outer), t.ring !== void 0 && (A.ring = t.ring), A;
    });
  }
  const Uv = 12;
  function xs(n, e = []) {
    const t = n.count ?? e.length, r = n.evenify === false ? 0 : n.evenify === true || n.evenify === void 0 ? Uv : n.evenify, i = t % 2 === 1 && t + 1 <= r ? t + 1 : t, o = Nu({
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
  const lc = (n) => !!n && n.kind !== "linear";
  function ln(n, e) {
    var _a3;
    const t = e.lastIndexOf(".");
    if (t < 0 || n.items[e]) return n.items[e];
    const r = n.items[e.slice(0, t)], i = Number(e.slice(t + 1));
    return Number.isInteger(i) ? (_a3 = r == null ? void 0 : r.list) == null ? void 0 : _a3[i] : void 0;
  }
  Object.fromEntries(Array.from({
    length: 12
  }, (n, e) => [
    String(e === 0 ? 12 : e),
    e * 30
  ]));
  const Ni = "back";
  function Bv(n, e, t = "Back") {
    if (n.keepShape) return n;
    const r = n.shape.slices.map((d) => n.items[d.id]).filter((d) => !!d), i = r.map((d, h) => `i${h}`), o = Dv([
      {
        id: Ni,
        direction: e + 180
      }
    ], i), c = {
      [Ni]: {
        label: t,
        action: Ni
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
  const cc = {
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
  function uc(n) {
    return n ? Object.keys(cc).filter((e) => n[e]).map((e) => `${cc[e]}:${n[e]}`).join(";") : "";
  }
  const $v = {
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
  class Wv {
    constructor(e, t = {}) {
      this.pie = e, this.phase = "closed", this.current = null, this.targets = [], this.x = 0, this.y = 0, this.movedAt = 0, this.furthest = 0, this.sx = 0, this.sy = 0, this.visible = false, this.restX = 0, this.restY = 0, this.nudged = 0, this.policy = {
        ...$v,
        ...t
      };
    }
    get open() {
      return this.phase !== "closed";
    }
    get pulled() {
      var _a3, _b2;
      const e = this.current;
      if (e === null || e === Gt) return 0;
      const t = (_a3 = ln(this.pie, e)) == null ? void 0 : _a3.pull;
      if (!t) return 1;
      const i = (((_b2 = this.pie.shape.slices.find((b) => b.id === e.split(".")[0])) == null ? void 0 : _b2.direction) ?? 0) * Math.PI / 180, o = (b, w) => b * Math.sin(i) - w * Math.cos(i), c = t.most ?? 1 / 0, [d, h] = [
        this.pullFrom(e),
        this.pie.shape.center.radius
      ], f = this.visible && Math.hypot(this.x, this.y) >= h ? o(this.x, this.y) - d : 0;
      return t.smooth ? Math.min(c, Math.max(0, 1 + f / (f > 0 ? t.step : Math.max(1, d - h)) + this.nudged / 10)) : Math.min(c, Math.max(1, 1 + Math.max(0, Math.floor(f / t.step)) + this.nudged));
    }
    pullFrom(e) {
      var _a3, _b2;
      const r = (((_a3 = this.pie.shape.slices.find((o) => o.id === e.split(".")[0])) == null ? void 0 : _a3.direction) ?? 0) * Math.PI / 180, i = this.targets.find((o) => o.id === e);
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
      this.phase = "pressed", this.movedAt = e, this.visible = false, this.nudged = 0, this.x = this.y = this.sx = this.sy = this.furthest = this.restX = this.restY = 0, this.current = this.pie.shape.center.target && !this.pie.linear ? Gt : null, this.pie.linear && (this.visible = true), this.clock(e);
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
      this.current = Ta(this.pie.shape, e) ?? this.current, this.current !== r && (this.nudged = 0), this.visible = true, this.clock(t);
    }
    choices() {
      var _a3, _b2;
      const e = this.pie.shape.center.target ? [
        Gt
      ] : [];
      for (const t of this.pie.shape.slices) {
        const r = this.pie.items[t.id];
        t.enabled === false || !r || ((r.label || !((_a3 = r.list) == null ? void 0 : _a3.length)) && e.push(t.id), (_b2 = r.list) == null ? void 0 : _b2.forEach((i, o) => e.push(`${t.id}.${o}`)));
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
      if (this.pie.linear) return xa(this.targets, this.x, this.y);
      const e = this.pie.shape, t = () => Math.hypot(this.sx, this.sy) >= this.policy.minMotion ? Ta(e, Ja(this.sx, this.sy)) : this.current;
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
      return xa(this.targets, this.x, this.y) ?? Lv(this.pie.shape, this.x, this.y);
    }
    choosable(e) {
      if (e === null) return false;
      if (e === Gt) return !!this.pie.shape.center.target;
      const t = ln(this.pie, e);
      return t && t.list && !t.label ? false : t ? !t.disabled && (!(t.readout || t.info) || !!t.submenu) : this.policy.chooseEmpty;
    }
    release(e) {
      if (this.clock(e), this.phase === "closed") return null;
      if (this.phase === "pressed" && this.furthest <= this.policy.clickRadius && (this.current !== Gt || !this.policy.clickChoosesCenter) && this.policy.stayOpenOnClick) return this.phase = "clicked", this.visible = true, null;
      const r = this.current;
      return this.readable(r) ? this.stayToRead(r) : (this.close(), this.choosable(r) ? {
        chosen: r
      } : {
        cancelled: true
      });
    }
    readable(e) {
      if (e === null || e === Gt) return false;
      const t = ln(this.pie, e);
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
  var zv = Z('<span class="state svelte-aa7qmt" aria-hidden="true"> </span>'), Hv = Z('<span class="mark svelte-aa7qmt" aria-hidden="true"> </span>'), Vv = Z('<span tabindex="-1"><!> <!></span>'), Yv = $n('<circle class="shadow svelte-aa7qmt"></circle>'), qv = $n("<path></path>"), jv = $n('<path class="lit svelte-aa7qmt"></path>'), Gv = $n('<line class="edge svelte-aa7qmt"></line>'), Xv = $n("<line></line>"), Kv = $n('<line class="notch passed svelte-aa7qmt"></line>'), Jv = $n('<circle r="5" class="virtual svelte-aa7qmt"></circle><circle r="1.5" class="virtual-dot svelte-aa7qmt"></circle>', 1), Qv = Z("<div><!> <!></div>"), Zv = Z('<span class="title svelte-aa7qmt"> </span>'), ey = Z("<span> </span>"), ty = Z('<div role="menu"><svg width="2" height="2" viewBox="-1 -1 2 2" overflow="visible" aria-hidden="true" class="svelte-aa7qmt"><defs><radialGradient gradientUnits="userSpaceOnUse" cx="0" cy="0"><stop offset="0"></stop><stop></stop><stop offset="1" stop-opacity="0"></stop></radialGradient></defs><!><!><!><!><!><!><circle></circle><!></svg> <!> <!> <!> <span class="spoken svelte-aa7qmt" aria-live="assertive"> </span> <span class="spoken svelte-aa7qmt" aria-live="polite"> </span></div>');
  function Du(n, e) {
    lt(e, true);
    const t = (U, q = xo, Te = xo, Fe = xo) => {
      const ze = te(() => q().radio ? "menuitemradio" : q().checked !== void 0 ? "menuitemcheckbox" : "menuitem");
      var Pe = Vv(), rt = L(Pe);
      {
        var et = (Ct) => {
          var Ut = zv(), Rt = L(Ut, true);
          R(Ut), ge(() => ce(Rt, q().radio ? q().checked ? "\u25C9" : "\u25CB" : q().checked ? "\u2611" : "\u2610")), H(Ct, Ut);
        };
        Re(rt, (Ct) => {
          l(ze) !== "menuitem" && Ct(et);
        });
      }
      var kt = O(rt, 1, true), qt = O(kt);
      {
        var en = (Ct) => {
          var Ut = Hv(), Rt = L(Ut, true);
          R(Ut), ge((m) => ce(Rt, m), [
            () => k(q())
          ]), H(Ct, Ut);
        }, kn = te(() => k(q()));
        Re(qt, (Ct) => {
          l(kn) && Ct(en);
        });
      }
      R(Pe), ge((Ct, Ut) => {
        mt(Pe, 1, Er([
          "label",
          {
            entry: Fe(),
            current: l(T) === Te(),
            off: q().disabled,
            readout: q().readout,
            info: q().info || q().readout,
            wrap: q().wrap
          }
        ]), "svelte-aa7qmt"), ae(Pe, "role", l(ze)), ae(Pe, "aria-checked", l(ze) === "menuitem" ? void 0 : !!q().checked), bt(Pe, Ct), ae(Pe, "aria-disabled", q().disabled || void 0), ae(Pe, "aria-haspopup", q().submenu ? "menu" : void 0), ae(Pe, "aria-roledescription", q().info || q().readout ? "information" : void 0), ae(Pe, "title", q().about), ae(Pe, "data-target", Te()), ce(kt, Ut);
      }, [
        () => uc(q().colors),
        () => _n(q(), Te())
      ]), we("click", Pe, () => ar(Te())), H(U, Pe);
    }, r = {
      pie: "\u{1F967}",
      menu: "\u2630",
      command: ""
    };
    let i = ot(e, "pressed", 3, true), o = ot(e, "pinned", 3, false), c = ot(e, "policy", 19, () => ({})), d = ot(e, "shadow", 19, () => ({})), h = ot(e, "lock", 3, false), f = ot(e, "backSlice", 3, false), b = ot(e, "title", 3, true), w = ot(e, "describe", 3, true), g = ot(e, "edgeSlide", 3, false), _ = ot(e, "marks", 3, r), x = ot(e, "layout", 19, () => ({})), v = null;
    const k = (U) => {
      if (!_()) return "";
      const q = {
        ...r,
        ..._()
      };
      return U.submenu ? lc(U.submenu) ? q.pie : q.menu : U.info || U.readout || U.disabled ? "" : q.command;
    };
    let M = K(Tt([]));
    const A = te(() => l(M).length ? l(M)[l(M).length - 1].pie : e.pie), B = te(() => l(M).length ? l(M)[l(M).length - 1].at : e.at);
    let P = {
      x: 0,
      y: 0
    }, T = K(null), F = K(false), W = K(0), $ = K(0), ee = 0, se = K(void 0);
    const ve = te(() => {
      var _a3;
      return ((_a3 = l(A).labels) == null ? void 0 : _a3.radius) ?? 60;
    }), Q = te(() => e.radius ?? l(ve) + 44), oe = te(() => l(A).shape.center.radius), ke = te(() => e.edge ?? l(oe) + Math.max(12, (l(ve) - l(oe)) * 0.55)), ye = te(() => d().radius ?? l(ve) + 64), Le = te(() => l(ye) + 96), Ie = te(() => d().opacity ?? 0.78), Be = te(() => l(A).linear ? 4 : 10), V = te(() => !!l(A).linear), fe = 96;
    let X = K(Tt({
      top: -(l(ve) + 24),
      bottom: l(ve) + 24
    }));
    const pe = (U, q) => {
      const Te = U * Math.PI / 180;
      return {
        x: +(Math.sin(Te) * q).toFixed(3),
        y: +(-Math.cos(Te) * q).toFixed(3)
      };
    }, j = te(() => l(A).shape.slices.length < 2 ? [] : l(A).shape.slices.map((U) => U.direction - U.subtend / 2)), Se = te(() => l(T) && l(T) !== Gt ? l(A).shape.slices.find((U) => (U.id === l(T) || l(T).startsWith(`${U.id}.`)) && !!l(A).items[U.id]) : void 0), z = `pie-shadow-${Math.random().toString(36).slice(2, 9)}`, ne = {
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
    function le(U, q) {
      ue && ue.item !== U && Xe(), !(!(U == null ? void 0 : U.preview) || U.disabled || (ue == null ? void 0 : ue.n) === q) && (ue = {
        item: U,
        n: q
      }, U.preview(q));
    }
    function Xe() {
      var _a3, _b2;
      const U = ue;
      ue = null, (_b2 = U == null ? void 0 : (_a3 = U.item).preview) == null ? void 0 : _b2.call(_a3, null);
    }
    function je() {
      var _a3;
      if (v) {
        if (N(W, v.pulled, true), v.open) {
          const U = v.current && v.current !== Gt ? ln(l(A), v.current) : void 0;
          (U == null ? void 0 : U.pull) && N($, v.pullFrom(v.current), true), le(U, l(W));
        }
        v.current !== l(T) && (N(T, v.current, true), (_a3 = e.onhighlight) == null ? void 0 : _a3.call(e, l(T), l(T) ? ln(l(A), l(T)) : void 0)), N(F, o() || v.visible, true);
      }
    }
    function Ke(U, q = false) {
      var _a3, _b2;
      if (je(), !!U) {
        if ("read" in U) {
          Ue(U.read);
          return;
        }
        if ("cancelled" in U && !q && l(M).length && (U = {
          chosen: Ni
        }), "chosen" in U) {
          const Te = U.chosen, Fe = Te === Gt ? void 0 : ln(l(A), Te);
          if ((Fe == null ? void 0 : Fe.preview) && ((ue == null ? void 0 : ue.item) !== Fe && le(Fe, 1), ue = null), Te === Ni && l(M).length) {
            N(M, l(M).slice(0, -1).map((ze, Pe, rt) => Pe === rt.length - 1 ? {
              ...ze,
              at: {
                ...P
              }
            } : ze), true), l(M).length || N(De, {
              ...P
            }, true), Ze(false);
            return;
          }
          if (Fe && lc(Fe.submenu)) {
            const ze = l(A).shape.slices.find((Pe) => Pe.id === Te.split(".")[0]);
            N(M, [
              ...l(M),
              {
                pie: f() ? Bv(Fe.submenu, (ze == null ? void 0 : ze.direction) ?? 0) : Fe.submenu,
                at: {
                  ...P
                }
              }
            ], true), Ze(false);
            return;
          }
          mn(), N(M, [], true), fn(), (_a3 = e.onchoose) == null ? void 0 : _a3.call(e, Te, Fe);
          return;
        }
        mn(), N(M, [], true), fn(), (_b2 = e.oncancel) == null ? void 0 : _b2.call(e);
      }
    }
    let De = K(null);
    const G = te(() => l(De) ?? e.at);
    let re = K(Tt({
      x: 0,
      y: 0
    }));
    const be = te(() => {
      const U = (l(M).length ? l(B) : l(G)) ?? e.at;
      return U ? {
        x: U.x + l(re).x,
        y: U.y + l(re).y
      } : null;
    });
    let Ce = K(null), Qe = null, Ye = false, me = false;
    const Pt = () => typeof document < "u" && !!document.pointerLockElement;
    function Mt() {
      var _a3, _b2;
      if (Pt() || typeof document > "u") return;
      const U = document.documentElement;
      try {
        const q = (_a3 = U.requestPointerLock) == null ? void 0 : _a3.call(U);
        me = true, (_b2 = q == null ? void 0 : q.catch) == null ? void 0 : _b2.call(q, () => me = false);
      } catch {
        me = false;
      }
    }
    function fn() {
      me && (me = false, typeof document < "u" && document.pointerLockElement === document.documentElement && document.exitPointerLock());
    }
    function Yt() {
      const U = l(be);
      v && U && Pt() && N(Ce, {
        x: U.x + v.x,
        y: U.y + v.y
      }, true);
    }
    St(() => (l(be), Or(Yt), document.addEventListener("pointerlockchange", Yt), () => document.removeEventListener("pointerlockchange", Yt)));
    function rn(U) {
      P = {
        x: U.clientX,
        y: U.clientY
      };
      const q = l(be), Te = Qe;
      if (Qe = {
        x: U.clientX,
        y: U.clientY
      }, !v || !q) return;
      const Fe = !!document.pointerLockElement;
      if (Fe ? v.motion(U.movementX, U.movementY, U.timeStamp) : (l(re).x || l(re).y) && Ye && Te ? v.motion(U.clientX - Te.x, U.clientY - Te.y, U.timeStamp) : v.pointer(U.clientX - q.x, U.clientY - q.y, U.timeStamp), N(Ce, Fe || (l(re).x || l(re).y) && Ye ? {
        x: q.x + v.x,
        y: q.y + v.y
      } : null, true), l(Ce) && !Fe) {
        const ze = xa(v.targets, U.clientX - q.x, U.clientY - q.y);
        ze && (v.current = ze);
      }
      je();
    }
    function zn(U) {
      !v || o() || (U.preventDefault(), U.stopPropagation());
    }
    function sr() {
      const U = (Fe) => {
        Fe.preventDefault(), Fe.stopPropagation(), q();
      }, q = () => {
        window.removeEventListener("click", U, true), clearTimeout(Te);
      };
      window.addEventListener("click", U, true);
      const Te = setTimeout(q, 400);
    }
    function Sn(U) {
      !v || o() || (U.preventDefault(), U.stopPropagation(), v.press(U.timeStamp), je());
    }
    function Kt(U) {
      !v || o() || (U.preventDefault(), U.stopPropagation(), Ye = false, Pt() || N(Ce, null), Ke(v.release(U.timeStamp)), v || sr());
    }
    const $t = /* @__PURE__ */ new Set(), hn = {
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
    function Gn(U) {
      $t.delete(U.key);
    }
    function Wt(U) {
      var _a3, _b2;
      if (!v) return;
      if (U.key === "Escape") {
        U.preventDefault(), Ke(v.cancel(), true);
        return;
      }
      if (hn[U.key] && l(V)) {
        U.preventDefault(), U.stopPropagation(), v.step(U.key === "ArrowDown" || U.key === "ArrowRight" ? 1 : -1, U.timeStamp), je();
        return;
      }
      if (hn[U.key]) {
        U.preventDefault(), U.stopPropagation(), $t.add(U.key);
        let Fe = 0, ze = 0;
        for (const Pe of $t) Fe += hn[Pe][0], ze += hn[Pe][1];
        (Fe || ze) && v.aim(Ja(Fe, ze), U.timeStamp), je();
        return;
      }
      if (U.key === "Tab") {
        U.preventDefault(), U.stopPropagation(), v.step(U.shiftKey ? -1 : 1, U.timeStamp), je();
        return;
      }
      if (U.key === "Enter" || U.key === " ") {
        U.preventDefault(), U.stopPropagation(), Ke(v.choose(U.timeStamp), true);
        return;
      }
      if ((U.key === "+" || U.key === "=" || U.key === "-") && l(T) && ((_a3 = ln(l(A), l(T))) == null ? void 0 : _a3.pull)) {
        U.preventDefault(), U.stopPropagation(), v.nudge(U.key === "-" ? -1 : 1), je();
        return;
      }
      const q = ne[U.code];
      if (q === void 0) return;
      U.preventDefault();
      const Te = q === "center" ? l(A).shape.center.target ? Gt : null : Ta(l(A).shape, q);
      Te && (Te === Gt || l(A).items[Te] && !((_b2 = l(A).items[Te]) == null ? void 0 : _b2.disabled)) && Ke({
        chosen: Te
      });
    }
    function pn() {
      v && (v.tick(performance.now()), je(), l(F) || (ee = requestAnimationFrame(pn)));
    }
    function Ze(U = i()) {
      if (mn(), !e.at) return;
      N(re, {
        x: 0,
        y: 0
      }, true), N(Ce, null), Qe = l(M).length || l(De) ? {
        ...P
      } : {
        ...e.at
      }, v = new Wv(l(A), c());
      const q = performance.now();
      Ye = U && !o(), Ye && !l(M).length && !l(De) && ({
        ...e.at
      }, h() && Mt()), U && !o() ? v.press(q) : v.openClicked(q), je(), Yt(), window.addEventListener("pointermove", rn, true), window.addEventListener("pointerdown", Sn, true), window.addEventListener("pointerup", Kt, true), window.addEventListener("keydown", Wt, true), window.addEventListener("keyup", Gn, true);
      for (const Te of [
        "mousedown",
        "mouseup",
        "click",
        "auxclick",
        "contextmenu"
      ]) window.addEventListener(Te, zn, true);
      l(F) || (ee = requestAnimationFrame(pn));
    }
    function mn() {
      if (Xe(), v = null, N(T, null), N(W, 0), N(F, false), !(typeof window > "u")) {
        cancelAnimationFrame(ee), window.removeEventListener("pointermove", rn, true), window.removeEventListener("pointerdown", Sn, true), window.removeEventListener("pointerup", Kt, true), window.removeEventListener("keydown", Wt, true), window.removeEventListener("keyup", Gn, true);
        for (const U of [
          "mousedown",
          "mouseup",
          "click",
          "auxclick",
          "contextmenu"
        ]) window.removeEventListener(U, zn, true);
        $t.clear();
      }
    }
    St(() => (e.at, e.pie, o(), Or(() => {
      N(M, [], true), N(De, null), Ze();
    }), () => Or(mn))), $a(() => {
      mn(), fn();
    }), St(() => {
      if (!l(F) || !l(se) || !e.at) return;
      const U = l(se), q = l(be) ?? e.at, Te = requestAnimationFrame(() => {
        var _a3;
        if (!v) return;
        const Fe = [
          ...U.querySelectorAll(".group")
        ].map((ze) => ze.getBoundingClientRect());
        if (Fe.length) {
          const ze = l(V) ? -1 / 0 : l(ke), Pe = Math.round(Math.min(-ze, ...Fe.map((et) => et.top - q.y))), rt = Math.round(Math.max(ze, ...Fe.map((et) => et.bottom - q.y)));
          (Pe !== l(X).top || rt !== l(X).bottom) && N(X, {
            top: Pe,
            bottom: rt
          }, true);
        }
        if (Fe.length && !l(re).x && !l(re).y && !or && typeof innerWidth == "number") {
          const Pe = (_a3 = U.querySelector(".title")) == null ? void 0 : _a3.getBoundingClientRect(), et = w() && (!!l(A).note || Object.values(l(A).items).some((Rt) => Rt == null ? void 0 : Rt.about)) ? [
            ...Fe,
            {
              left: q.x,
              right: q.x,
              top: q.y + l(X).bottom + l(Be),
              bottom: q.y + l(X).bottom + l(Be) + fe
            }
          ] : [
            ...Fe
          ];
          Pe && et.push({
            left: q.x - Pe.width / 2,
            right: q.x + Pe.width / 2,
            top: q.y + l(X).top - l(Be) - Pe.height,
            bottom: q.y + l(X).top - l(Be)
          });
          const kt = Math.min(...et.map((Rt) => Rt.left)), qt = Math.max(...et.map((Rt) => Rt.right)), en = Math.min(...et.map((Rt) => Rt.top)), kn = Math.max(...et.map((Rt) => Rt.bottom)), Ct = kt < 4 ? 4 - kt : qt > innerWidth - 4 ? innerWidth - 4 - qt : 0, Ut = en < 4 ? 4 - en : kn > innerHeight - 4 ? innerHeight - 4 - kn : 0;
          if (Ct || Ut) {
            const Rt = {
              x: Math.round(Ct),
              y: Math.round(Ut)
            };
            g() ? Mn(Rt) : N(re, Rt, true);
            return;
          }
        }
        v.targets = [
          ...U.querySelectorAll("[data-target]")
        ].map((ze) => {
          const Pe = ze.getBoundingClientRect();
          return {
            id: ze.dataset.target ?? "",
            x: Pe.left - q.x,
            y: Pe.top - q.y,
            w: Pe.width,
            h: Pe.height
          };
        });
      });
      return () => cancelAnimationFrame(Te);
    });
    let or = false;
    function Mn(U) {
      or = true;
      const q = performance.now(), Te = 180, Fe = (ze) => {
        const Pe = Math.min(1, (ze - q) / Te), rt = 1 - (1 - Pe) ** 3;
        N(re, {
          x: Math.round(U.x * rt),
          y: Math.round(U.y * rt)
        }, true);
        const et = l(be);
        v && et && (Ye || Pt()) && N(Ce, {
          x: et.x + v.x,
          y: et.y + v.y
        }, true), Pe < 1 && v ? requestAnimationFrame(Fe) : or = false;
      };
      requestAnimationFrame(Fe);
    }
    const _n = (U, q) => {
      var _a3;
      return ((_a3 = U == null ? void 0 : U.pull) == null ? void 0 : _a3.text) && l(T) === q && l(W) ? U.pull.text(l(W)) : U == null ? void 0 : U.label;
    }, Je = te(() => {
      const U = l(T) && l(T) !== Gt ? ln(l(A), l(T)) : void 0, q = (U == null ? void 0 : U.pull) && l(A).shape.slices.find((ze) => {
        var _a3;
        return ze.id === ((_a3 = l(T)) == null ? void 0 : _a3.split(".")[0]);
      });
      if (!(U == null ? void 0 : U.pull) || !q) return [];
      const { step: Te, most: Fe = 1 / 0 } = U.pull;
      return Array.from({
        length: Math.max(0, Math.min(Fe, Math.floor(l(W)) + Math.ceil(120 / Te), 400) - 1)
      }, (ze, Pe) => {
        const rt = pe(q.direction, l($) + (Pe + 1) * Te), [et, kt] = [
          pe(q.direction + 90, 1).x,
          pe(q.direction + 90, 1).y
        ], qt = (Pe + 2) % 10 && Te < 10 ? 4 : 9;
        return {
          x1: rt.x - et * qt,
          y1: rt.y - kt * qt,
          x2: rt.x + et * qt,
          y2: rt.y + kt * qt,
          passed: Pe + 2 <= l(W)
        };
      });
    }), gn = te(() => {
      var _a3;
      const U = l(T) && l(T) !== Gt ? ln(l(A), l(T)) : void 0, q = ((_a3 = U == null ? void 0 : U.pull) == null ? void 0 : _a3.smooth) && l(A).shape.slices.find((Te) => {
        var _a4;
        return Te.id === ((_a4 = l(T)) == null ? void 0 : _a4.split(".")[0]);
      });
      return !(U == null ? void 0 : U.pull) || !q ? null : {
        a: pe(q.direction, l(oe)),
        b: pe(q.direction, l(W) <= 1 ? l(oe) + (l($) - l(oe)) * l(W) : l($) + (l(W) - 1) * U.pull.step)
      };
    });
    let Rn = K(null), vn = K(0);
    St(() => {
      l(Vn), l(be), l(re);
      const U = l(Rn);
      if (!U || typeof innerWidth != "number") return;
      const q = requestAnimationFrame(() => {
        const Te = U.getBoundingClientRect(), Fe = 4, ze = Te.left - l(vn), Pe = Te.right - l(vn);
        N(vn, ze < Fe ? Fe - ze : Pe > innerWidth - Fe ? innerWidth - Fe - Pe : 0, true);
      });
      return () => cancelAnimationFrame(q);
    });
    const Hn = te(() => {
      var _a3;
      return l(T) && l(T) !== Gt ? ((_a3 = ln(l(A), l(T))) == null ? void 0 : _a3.about) ?? "" : "";
    }), Vn = te(() => l(Hn) || (l(T) ? "" : l(A).note ?? ""));
    function ar(U) {
      var _a3;
      const q = ln(l(A), U);
      !o() || !q || q.disabled || ((q.info || q.readout) && !q.submenu ? Ue(U) : (_a3 = e.onchoose) == null ? void 0 : _a3.call(e, U, q));
    }
    function _r(U) {
      const q = {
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
      }[U.justify], ze = U.flow === "up" || U.flow === "down" ? {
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
        translate: `${q[0]} ${Te[0]}`,
        origin: `${q[1]} ${Te[1]}`,
        align: ze
      };
    }
    const Wr = (U) => (U ?? "").replace(/\s*\n\s*/g, " "), yn = (U) => U ? U.submenu ? ", submenu" : U.info || U.readout ? ", information" : U.disabled ? ", unavailable" : U.radio || U.checked !== void 0 ? U.checked ? ", checked" : ", not checked" : "" : "";
    let lr = K("");
    function Ue(U) {
      var _a3;
      const q = ln(l(A), U), Te = [
        Wr(q == null ? void 0 : q.label),
        q == null ? void 0 : q.about
      ].filter(Boolean).join(". ");
      N(lr, l(lr) === Te ? `${Te} ` : Te, true), (_a3 = e.onread) == null ? void 0 : _a3.call(e, U, q);
    }
    var zr = dn(), Hr = gt(zr);
    {
      var kr = (U) => {
        const q = te(() => l(be) ?? e.at);
        var Te = ty();
        let Fe;
        var ze = L(Te), Pe = L(ze), rt = L(Pe), et = L(rt);
        bt(et, "", {}, {
          "stop-color": "var(--pie-shadow)"
        });
        var kt = O(et);
        bt(kt, "", {}, {
          "stop-color": "var(--pie-shadow)"
        });
        var qt = O(kt);
        bt(qt, "", {}, {
          "stop-color": "var(--pie-shadow)"
        }), R(rt), R(Pe);
        var en = O(Pe);
        {
          var kn = (Oe) => {
            var Ee = Yv();
            ge(() => {
              ae(Ee, "r", l(Le)), ae(Ee, "fill", `url(#${z})`);
            }), H(Oe, Ee);
          };
          Re(en, (Oe) => {
            l(V) || Oe(kn);
          });
        }
        var Ct = O(en);
        {
          var Ut = (Oe) => {
            var Ee = dn(), $e = gt(Ee);
            Ge($e, 17, () => l(A).shape.slices, (vt) => vt.id, (vt, zt) => {
              const Tr = te(() => l(A).items[l(zt).id]);
              var In = qv();
              ge((Cn) => {
                var _a3;
                ae(In, "d", Cn), ae(In, "data-slot", l(zt).id), mt(In, 0, Er([
                  "hit",
                  {
                    off: !l(Tr) || l(zt).enabled === false || ((_a3 = l(Tr)) == null ? void 0 : _a3.disabled)
                  }
                ]), "svelte-aa7qmt");
              }, [
                () => ac(l(A).shape, l(zt), l(Q))
              ]), we("click", In, () => ar(l(zt).id)), H(vt, In);
            }), H(Oe, Ee);
          };
          Re(Ct, (Oe) => {
            o() && !l(V) && Oe(Ut);
          });
        }
        var Rt = O(Ct);
        {
          var m = (Oe) => {
            var Ee = jv();
            ge(($e) => ae(Ee, "d", $e), [
              () => ac(l(A).shape, l(Se), l(ke))
            ]), H(Oe, Ee);
          };
          Re(Rt, (Oe) => {
            l(Se) && !l(V) && Oe(m);
          });
        }
        var Ft = O(Rt);
        Ge(Ft, 17, () => l(V) ? [] : l(j), Ss, (Oe, Ee) => {
          const $e = te(() => pe(l(Ee), l(oe))), vt = te(() => pe(l(Ee), l(ke)));
          var zt = Gv();
          ge(() => {
            ae(zt, "x1", l($e).x), ae(zt, "y1", l($e).y), ae(zt, "x2", l(vt).x), ae(zt, "y2", l(vt).y);
          }), H(Oe, zt);
        });
        var xr = O(Ft);
        Ge(xr, 17, () => l(Je), Ss, (Oe, Ee) => {
          var $e = Xv();
          ge(() => {
            ae($e, "x1", l(Ee).x1), ae($e, "y1", l(Ee).y1), ae($e, "x2", l(Ee).x2), ae($e, "y2", l(Ee).y2), mt($e, 0, Er([
              "notch",
              {
                passed: l(Ee).passed
              }
            ]), "svelte-aa7qmt");
          }), H(Oe, $e);
        });
        var Vr = O(xr);
        {
          var sn = (Oe) => {
            var Ee = Kv();
            ge(() => {
              ae(Ee, "x1", l(gn).a.x), ae(Ee, "y1", l(gn).a.y), ae(Ee, "x2", l(gn).b.x), ae(Ee, "y2", l(gn).b.y);
            }), H(Oe, Ee);
          };
          Re(Vr, (Oe) => {
            l(gn) && Oe(sn);
          });
        }
        var cr = O(Vr), C = O(cr);
        {
          var ie = (Oe) => {
            var Ee = Jv(), $e = gt(Ee), vt = O($e);
            ge(() => {
              ae($e, "cx", l(Ce).x - l(q).x), ae($e, "cy", l(Ce).y - l(q).y), ae(vt, "cx", l(Ce).x - l(q).x), ae(vt, "cy", l(Ce).y - l(q).y);
            }), H(Oe, Ee);
          };
          Re(C, (Oe) => {
            l(Ce) && Oe(ie);
          });
        }
        R(ze);
        var Me = O(ze, 2);
        Ge(Me, 17, () => l(A).shape.slices, (Oe) => Oe.id, (Oe, Ee) => {
          const $e = te(() => l(A).items[l(Ee).id]);
          var vt = dn(), zt = gt(vt);
          {
            var Tr = (In) => {
              const Cn = te(() => {
                var _a3;
                return Nv(l(Ee).direction, l(ve), (_a3 = l(A).labels) == null ? void 0 : _a3.rotate, {
                  ...x(),
                  ...l(A).labels,
                  ...l($e).layout
                });
              }), Yr = te(() => _r(l(Cn)));
              var ur = Qv();
              let Zi;
              var es = L(ur);
              {
                var uo = (Yn) => {
                  t(Yn, () => l($e), () => l(Ee).id, () => false);
                };
                Re(es, (Yn) => {
                  l($e).label && Yn(uo);
                });
              }
              var fo = O(es, 2);
              Ge(fo, 17, () => l($e).list ?? [], Ss, (Yn, qr, ts) => {
                t(Yn, () => l(qr), () => `${l(Ee).id}.${ts}`, () => true);
              }), R(ur), ge(() => {
                mt(ur, 1, Er([
                  "group",
                  `flow-${l(Cn).flow}`
                ]), "svelte-aa7qmt"), Zi = bt(ur, "", Zi, {
                  left: `${l(Cn).x ?? ""}px`,
                  top: `${l(Cn).y ?? ""}px`,
                  translate: l(Yr).translate,
                  "transform-origin": l(Yr).origin,
                  "align-items": l(V) ? "stretch" : l(Yr).align,
                  transform: l(Cn).rotate ? `rotate(${l(Cn).rotate}deg)` : void 0
                });
              }), H(In, ur);
            };
            Re(zt, (In) => {
              var _a3;
              l($e) && (l($e).label || ((_a3 = l($e).list) == null ? void 0 : _a3.length)) && In(Tr);
            });
          }
          H(Oe, vt);
        });
        var He = O(Me, 2);
        {
          var it = (Oe) => {
            var Ee = Zv();
            let $e;
            var vt = L(Ee, true);
            R(Ee), ge(() => {
              $e = bt(Ee, "", $e, {
                "--t": `${l(X).top - l(Be)}px`
              }), ce(vt, l(A).label);
            }), H(Oe, Ee);
          };
          Re(He, (Oe) => {
            b() && l(A).label && Oe(it);
          });
        }
        var Ae = O(He, 2);
        {
          var Jt = (Oe) => {
            var Ee = ey();
            let $e;
            var vt = L(Ee, true);
            R(Ee), Xt(Ee, (zt) => N(Rn, zt), () => l(Rn)), ge(() => {
              mt(Ee, 1, Er([
                "about",
                {
                  note: !l(Hn)
                }
              ]), "svelte-aa7qmt"), $e = bt(Ee, "", $e, {
                "--d": `${l(X).bottom + l(Be)}px`,
                "--dw": "416px",
                "--dh": "96px",
                "--ds": `${l(vn) ?? ""}px`
              }), ce(vt, l(Vn));
            }), H(Oe, Ee);
          };
          Re(Ae, (Oe) => {
            w() && l(Vn) && Oe(Jt);
          });
        }
        var Ve = O(Ae, 2), It = L(Ve, true);
        R(Ve);
        var tt = O(Ve, 2), jt = L(tt, true);
        R(tt), R(Te), Xt(Te, (Oe) => N(se, Oe), () => l(se)), ge((Oe, Ee) => {
          mt(Te, 1, Er([
            "pie",
            {
              pinned: o(),
              linear: l(V)
            }
          ]), "svelte-aa7qmt"), Fe = bt(Te, Oe, Fe, {
            left: `${l(q).x ?? ""}px`,
            top: `${l(q).y ?? ""}px`
          }), ae(Te, "aria-label", l(A).label ?? "Pie menu"), ae(rt, "id", z), ae(rt, "r", l(Le)), ae(et, "stop-opacity", l(Ie)), ae(kt, "offset", l(ye) / l(Le)), ae(kt, "stop-opacity", l(Ie)), ae(cr, "r", l(V) ? 0 : l(oe)), mt(cr, 0, Er([
            "center",
            {
              current: l(T) === Gt,
              target: l(A).shape.center.target
            }
          ]), "svelte-aa7qmt"), ce(It, Ee), ce(jt, l(lr));
        }, [
          () => uc({
            ...e.colors,
            ...l(A).colors
          }),
          () => l(T) === Gt ? "Centre" : l(T) ? `${Wr(_n(ln(l(A), l(T)), l(T)))}${yn(ln(l(A), l(T)))}${l(Hn) ? `. ${l(Hn)}` : ""}` : ""
        ]), H(U, Te);
      };
      Re(Hr, (U) => {
        e.at && l(F) && U(kr);
      });
    }
    H(n, zr), ct();
  }
  Dt([
    "click"
  ]);
  var ny = $n('<rect height="1"></rect>'), ry = $n('<svg class="svg-pointer svelte-psqoir" data-part="pointer" aria-hidden="true" shape-rendering="crispEdges"></svg>');
  function iy(n, e) {
    lt(e, true);
    let t = ot(e, "hotX", 3, 0), r = ot(e, "hotY", 3, 0), i = ot(e, "at", 19, () => ({
      x: 0,
      y: 0
    })), o = ot(e, "scale", 3, 1), c = ot(e, "dark", 3, "#000"), d = ot(e, "light", 3, "#fff"), h = K(Tt(i().x)), f = K(Tt(i().y));
    const b = te(() => {
      const v = [];
      return e.rows.forEach((k, M) => {
        let A = 0;
        for (; A < k.length; ) {
          const B = k[A];
          if (B !== "X" && B !== ".") {
            A++;
            continue;
          }
          let P = A;
          for (; P < k.length && k[P] === B; ) P++;
          v.push({
            x: A,
            y: M,
            w: P - A,
            dark: B === "X"
          }), A = P;
        }
      }), v;
    }), w = te(() => Math.max(...e.rows.map((v) => v.length)));
    function g(v) {
      N(h, v.clientX, true), N(f, v.clientY, true);
    }
    var _ = ry();
    Un("pointermove", di, g), Un("pointerdown", di, g);
    let x;
    Ge(_, 21, () => l(b), Ss, (v, k) => {
      var M = ny();
      ge(() => {
        ae(M, "x", l(k).x), ae(M, "y", l(k).y), ae(M, "width", l(k).w), ae(M, "fill", l(k).dark ? c() : d());
      }), H(v, M);
    }), R(_), ge(() => {
      ae(_, "width", l(w) * o()), ae(_, "height", e.rows.length * o()), ae(_, "viewBox", `0 0 ${l(w) ?? ""} ${e.rows.length ?? ""}`), x = bt(_, "", x, {
        left: `${l(h) - t() * o()}px`,
        top: `${l(f) - r() * o()}px`
      });
    }), H(n, _), ct();
  }
  function fr(n) {
    const e = Vi[n];
    return {
      label: e.label,
      about: e.disabled ? `${e.label}: not yet` : `${e.label}, ${qa(e)}`,
      action: n,
      ...e.disabled ? {
        disabled: true
      } : {}
    };
  }
  const Yo = (n) => ((90 - n) % 360 + 360) % 360;
  function sy() {
    const n = xs({
      count: 6,
      first: Yo(270),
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
    ].map(fr)), e = xs({
      count: 6,
      first: Yo(270),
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
    ].map(fr));
    return xs({
      count: 8,
      first: Yo(0),
      clockwise: false,
      label: "Tools",
      note: "Point at a tool, let go"
    }, [
      fr("road"),
      fr("bulldoze"),
      {
        label: "Zone",
        about: "Zones, police, fire, query",
        submenu: n
      },
      fr("wire"),
      fr("rail"),
      fr("chalk"),
      {
        label: "Build",
        about: "Power, ports, stadium, park",
        submenu: e
      },
      fr("eraser")
    ]);
  }
  const Uu = [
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
  let Dr = null, rr = K(false), Yi = K(0);
  function qi() {
    var _a3;
    return ((_a3 = Y.attachedSimulator) == null ? void 0 : _a3.micropolis) ?? null;
  }
  function ly() {
    Y.budgetRevision, Y.totalFunds, Y.cityTax;
    const n = qi(), e = (h) => {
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
      previous: c - (l(rr) ? d : 0),
      current: c,
      auto: (n == null ? void 0 : n.autoBudget) ?? true,
      waiting: l(rr)
    };
  }
  function Bu(n) {
    qi() && (Y.poke.setCityTax(Math.max(0, Math.min(20, Math.round(n)))), pt(Yi));
  }
  function $u(n, e) {
    const t = qi();
    t && (t.setFundingPercent(oy[n], Math.max(0, Math.min(1, e))), pt(Yi));
  }
  function cy(n) {
    qi() && (Y.poke.setAutoBudget(n), pt(Yi));
  }
  function uy() {
    const n = Y.attachedSimulator;
    n && Dr && !Dr.wasPaused && n.setPaused(false), Y.syncFromEngine();
  }
  function Wu() {
    l(rr) && (N(rr, false), Y.clearBudgetModalRequest(), uy(), Dr = null, pt(Yi));
  }
  function dy() {
    if (!(!l(rr) || !Dr)) {
      Bu(Dr.tax);
      for (const n of Uu) $u(n, Dr.percents[n]);
      Wu();
    }
  }
  function fy() {
    const n = qi(), e = Y.attachedSimulator;
    !n || !e || (l(rr) || (Dr = {
      tax: n.cityTax,
      percents: {
        road: n.roadPercent,
        police: n.policePercent,
        fire: n.firePercent
      },
      wasPaused: e.paused
    }), N(rr, true), queueMicrotask(() => {
      l(rr) && (e.setPaused(true), Y.syncFromEngine());
    }), pt(Yi));
  }
  function hy() {
    return Y.registerBudgetWait(fy), () => Y.registerBudgetWait(null);
  }
  function py() {
    return l(rr);
  }
  const my = new Intl.NumberFormat("en-US", {
    maximumFractionDigits: 0
  }), zu = new Intl.NumberFormat("en-US", {
    maximumFractionDigits: 0
  }), gr = (n) => (n < 0 ? "-$" : "$") + my.format(Math.abs(n)), Ea = (n) => zu.format(n), dc = (n) => (n > 0 ? "+" : "") + zu.format(n), gy = [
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
  ], Qa = (n, e) => `${gy[n] ?? ""} ${e}`;
  var vy = Z('<p class="waiting svelte-16u5g1o" role="status">The year is waiting for its budget.</p>'), yy = Z('<div class="service indent svelte-16u5g1o"><label class="slider svelte-16u5g1o"><span class="name svelte-16u5g1o"> </span> <input type="range" min="0" max="100" step="1" class="svelte-16u5g1o"/> <span class="num svelte-16u5g1o"> </span></label> <div class="detail svelte-16u5g1o"> </div></div>'), wy = Z('<button type="button" class="svelte-16u5g1o">Cancel</button>'), by = Z('<div data-panel-body="budget"><!> <section class="group"><h3 class="group-title">Taxes</h3> <label class="slider indent svelte-16u5g1o"><span class="name svelte-16u5g1o">Tax rate:</span> <input type="range" min="0" max="20" step="1" class="svelte-16u5g1o"/> <span class="num svelte-16u5g1o"> </span></label></section> <section class="group"><h3 class="group-title">Funding</h3> <!></section> <section class="group"><h3 class="group-title">This year</h3> <dl class="rows"><dt>Taxes collected</dt> <dd> </dd> <dt>Cash flow</dt> <dd> </dd> <dt>Previous funds</dt> <dd> </dd> <dt>Current funds</dt> <dd> </dd></dl></section> <div class="controls svelte-16u5g1o"><label class="check svelte-16u5g1o"><input type="checkbox"/> Auto-budget</label> <label class="check svelte-16u5g1o"><input type="checkbox"/> Pause</label></div> <div class="actions svelte-16u5g1o"><!> <button type="button" class="continue svelte-16u5g1o"> </button></div></div>');
  function Sy(n, e) {
    lt(e, true);
    const t = te(ly), r = te(() => Y.simPaused), i = () => void At.dispatch("sim.toggle-pause", {
      source: "panel"
    });
    function o() {
      l(t).waiting && Wu(), Y.simPaused && i();
    }
    var c = by(), d = L(c);
    {
      var h = (X) => {
        var pe = vy();
        H(X, pe);
      };
      Re(d, (X) => {
        l(t).waiting && X(h);
      });
    }
    var f = O(d, 2), b = O(L(f), 2), w = O(L(b), 2);
    Bt(w);
    var g = O(w, 2), _ = L(g);
    R(g), R(b), R(f);
    var x = O(f, 2), v = O(L(x), 2);
    Ge(v, 16, () => Uu, (X) => X, (X, pe) => {
      const j = te(() => l(t)[pe]);
      var Se = yy(), z = L(Se), ne = L(z), ue = L(ne);
      R(ne);
      var le = O(ne, 2);
      Bt(le);
      var Xe = O(le, 2), je = L(Xe);
      R(Xe), R(z);
      var Ke = O(z, 2), De = L(Ke);
      R(Ke), R(Se), ge((G, re, be, Ce) => {
        ce(ue, `${ay[pe] ?? ""}:`), Ur(le, G), ce(je, `${re ?? ""}%`), ce(De, `${be ?? ""} of ${Ce ?? ""} requested`);
      }, [
        () => Math.round(l(j).percent * 100),
        () => Math.round(l(j).percent * 100),
        () => gr(l(j).granted),
        () => gr(l(j).requested)
      ]), we("input", le, (G) => $u(pe, Number(G.currentTarget.value) / 100)), H(X, Se);
    }), R(x);
    var k = O(x, 2), M = O(L(k), 2), A = O(L(M), 2), B = L(A, true);
    R(A);
    var P = O(A, 4);
    let T;
    var F = L(P, true);
    R(P);
    var W = O(P, 4), $ = L(W, true);
    R(W);
    var ee = O(W, 4), se = L(ee, true);
    R(ee), R(M), R(k);
    var ve = O(k, 2), Q = L(ve), oe = L(Q);
    Bt(oe), wn(), R(Q);
    var ke = O(Q, 2), ye = L(ke);
    Bt(ye), wn(), R(ke), R(ve);
    var Le = O(ve, 2), Ie = L(Le);
    {
      var Be = (X) => {
        var pe = wy();
        we("click", pe, function(...j) {
          dy == null ? void 0 : dy.apply(this, j);
        }), H(X, pe);
      };
      Re(Ie, (X) => {
        l(t).waiting && X(Be);
      });
    }
    var V = O(Ie, 2), fe = L(V, true);
    R(V), R(Le), R(c), ge((X, pe, j, Se) => {
      Ur(w, l(t).tax), ce(_, `${l(t).tax ?? ""}%`), ce(B, X), T = mt(P, 1, "", null, T, {
        negative: l(t).cashFlow < 0,
        positive: l(t).cashFlow > 0
      }), ce(F, pe), ce($, j), ce(se, Se), bn(oe, l(t).auto), bn(ye, l(r)), V.disabled = !l(r) && !l(t).waiting, ce(fe, l(t).waiting ? "Accept and continue" : "Continue");
    }, [
      () => gr(l(t).collected),
      () => gr(l(t).cashFlow),
      () => gr(l(t).previous),
      () => gr(l(t).current)
    ]), we("input", w, (X) => Bu(Number(X.currentTarget.value))), we("change", oe, (X) => cy(X.currentTarget.checked)), we("change", ye, i), we("click", V, o), H(n, c), ct();
  }
  Dt([
    "input",
    "change",
    "click"
  ]);
  const ai = "/tmp/micropolis-scratch.cty";
  function Hu(n) {
    const e = n.FS;
    if (!e) throw new Error("the engine was built without its file system exported (makefile EXPORTED_RUNTIME_METHODS)");
    try {
      e.mkdir("/tmp");
    } catch {
    }
    return e;
  }
  function Aa(n, e) {
    const t = Hu(n);
    if (!e.saveFile(ai)) throw new Error("the engine could not save the city");
    const r = t.readFile(ai).slice();
    return t.unlink(ai), r;
  }
  function Pa(n, e, t) {
    const r = Hu(n);
    r.writeFile(ai, t);
    const i = e.loadCity(ai);
    return r.unlink(ai), i;
  }
  const _y = "micropolis", Hs = "cities";
  function ky() {
    return new Promise((n, e) => {
      const t = indexedDB.open(_y, 1);
      t.onupgradeneeded = () => {
        t.result.objectStoreNames.contains(Hs) || t.result.createObjectStore(Hs, {
          keyPath: "id"
        });
      }, t.onsuccess = () => n(t.result), t.onerror = () => e(t.error);
    });
  }
  async function to(n, e) {
    const t = await ky();
    try {
      return await new Promise((r, i) => {
        const o = e(t.transaction(Hs, n).objectStore(Hs));
        o.onsuccess = () => r(o.result), o.onerror = () => i(o.error);
      });
    } finally {
      t.close();
    }
  }
  async function xy() {
    return (await to("readonly", (e) => e.getAll())).map(({ bytes: e, ...t }) => t).sort((e, t) => t.savedAt - e.savedAt);
  }
  async function Ty(n) {
    const e = {
      ...n,
      id: n.id ?? crypto.randomUUID(),
      savedAt: Date.now()
    };
    await to("readwrite", (i) => i.put(e));
    const { bytes: t, ...r } = e;
    return r;
  }
  async function fc(n) {
    return to("readonly", (e) => e.get(n));
  }
  async function Ey(n) {
    await to("readwrite", (e) => e.delete(n));
  }
  function hc(n, e) {
    const t = URL.createObjectURL(new Blob([
      n
    ], {
      type: "application/octet-stream"
    })), r = document.createElement("a");
    r.href = t, r.download = e, r.click(), setTimeout(() => URL.revokeObjectURL(t), 1e3);
  }
  const pc = (n) => `${n.trim().replace(/[^A-Za-z0-9]+/g, "-").replace(/^-|-$/g, "") || "city"}.cty`;
  var Ay = Z('<li class="svelte-1m9rd6u"><button type="button" class="open svelte-1m9rd6u"><span class="city-name svelte-1m9rd6u"> </span> <span class="facts svelte-1m9rd6u"> </span></button> <span class="actions svelte-1m9rd6u"><button type="button" class="svelte-1m9rd6u">\u2913</button> <button type="button" class="svelte-1m9rd6u">\xD7</button></span></li>'), Py = Z('<ul class="saved svelte-1m9rd6u"></ul>'), My = Z('<p class="none">No cities saved yet.</p>'), Ry = Z("<option> </option>"), Iy = Z("<option> </option>"), Cy = Z('<option>Load scenario or city\u2026</option><optgroup label="Scenarios"></optgroup><hr/><optgroup label="Cities"></optgroup>', 1), Fy = Z('<p class="note svelte-1m9rd6u" role="status"> </p>'), Ly = Z('<div data-panel-body="city"><section class="group"><h3 class="group-title">This city</h3> <div class="indent stack svelte-1m9rd6u"><label class="name-row svelte-1m9rd6u"><span>Name:</span> <input type="text" class="svelte-1m9rd6u"/></label> <div class="buttons svelte-1m9rd6u"><button type="button" class="primary svelte-1m9rd6u">Save in browser</button> <button type="button" class="svelte-1m9rd6u">Download</button> <button type="button" class="svelte-1m9rd6u">Open file\u2026</button></div> <input type="file" accept=".cty,application/octet-stream" hidden=""/></div></section> <section class="group"><h3 class="group-title">Saved in this browser</h3> <!></section> <section class="group"><h3 class="group-title">Start over</h3> <div class="indent stack svelte-1m9rd6u"><select aria-label="Load scenario or city" class="svelte-1m9rd6u"><!></select> <button type="button" class="svelte-1m9rd6u">New random city</button></div></section> <!></div>');
  function Oy(n, e) {
    lt(e, true);
    let t = K(Tt([])), r = K(""), i = K(null), o = K(null), c = K("");
    const d = () => Y.attachedSimulator, h = te(() => {
      var _a3;
      return (((_a3 = d()) == null ? void 0 : _a3.cityFileNames) ?? []).map((z) => {
        const ne = z.split("/").pop().replace(/\.cty$/, ""), ue = ne.startsWith("scenario_"), le = ne.replace(/^scenario_/, "").replace(/_/g, " ").replace(/\b\w/g, (Xe) => Xe.toUpperCase());
        return {
          path: z,
          name: le,
          scenario: ue
        };
      }).sort((z, ne) => Number(ne.scenario) - Number(z.scenario) || z.name.localeCompare(ne.name));
    }), f = te(() => l(h).filter((z) => z.scenario)), b = te(() => l(h).filter((z) => !z.scenario));
    async function w() {
      try {
        N(t, await xy(), true);
      } catch {
        N(i, "This browser will not keep cities.");
      }
    }
    Sr(() => {
      w(), N(r, Y.cityName || "", true);
    });
    function g(z, ne) {
      const ue = d();
      ue && (ne && ue.micropolis && ue.micropolis.setCityName(ne), ue.syncMapViews(), ue.render(), Y.syncFromEngine(), Y.poke.bumpMap(), N(r, Y.cityName || l(r), true), N(i, `Loaded ${z}.`));
    }
    async function _() {
      const z = d();
      if (!(z == null ? void 0 : z.micropolis) || !z.micropolisengine) return;
      const ne = z.micropolis, ue = l(r).trim() || Y.cityName || "My City";
      await Ty({
        name: ue,
        year: Y.cityYear,
        month: Y.cityMonth,
        population: Number(ne.cityPop),
        funds: Number(ne.totalFunds),
        bytes: Aa(z.micropolisengine, ne)
      }), N(i, `Saved ${ue} in this browser.`), await w();
    }
    async function x(z) {
      const ne = d(), ue = await fc(z);
      !(ne == null ? void 0 : ne.micropolis) || !ne.micropolisengine || !ue || (Pa(ne.micropolisengine, ne.micropolis, ue.bytes) ? g(ue.name, ue.name) : N(i, `Could not load ${ue.name}.`));
    }
    async function v(z) {
      const ne = await fc(z);
      ne && hc(ne.bytes, pc(ne.name));
    }
    async function k(z) {
      await Ey(z), await w();
    }
    function M() {
      const z = d();
      !(z == null ? void 0 : z.micropolis) || !z.micropolisengine || hc(Aa(z.micropolisengine, z.micropolis), pc(l(r) || Y.cityName || "city"));
    }
    async function A(z) {
      const ne = d();
      if (!z || !(ne == null ? void 0 : ne.micropolis) || !ne.micropolisengine) return;
      const ue = new Uint8Array(await z.arrayBuffer());
      Pa(ne.micropolisengine, ne.micropolis, ue) ? g(z.name, z.name.replace(/\.cty$/i, "").replace(/[_-]+/g, " ")) : N(i, `${z.name} is not a city file.`);
    }
    function B(z) {
      const ne = d();
      if (!(ne == null ? void 0 : ne.micropolis) || !z) return;
      const ue = l(h).find((Xe) => Xe.path === z), le = ue ? ue.scenario ? `the ${ue.name} scenario` : ue.name : z;
      ne.micropolis.loadCity(z) ? g(le, ue == null ? void 0 : ue.name) : N(i, `Could not load ${z}.`), N(c, "");
    }
    async function P() {
      await At.dispatch("city.generate-random", {
        source: "panel"
      }), g("a new random city");
    }
    var T = Ly(), F = L(T), W = O(L(F), 2), $ = L(W), ee = O(L($), 2);
    Bt(ee), R($);
    var se = O($, 2), ve = L(se), Q = O(ve, 2), oe = O(Q, 2);
    R(se);
    var ke = O(se, 2);
    Xt(ke, (z) => N(o, z), () => l(o)), R(W), R(F);
    var ye = O(F, 2), Le = O(L(ye), 2);
    {
      var Ie = (z) => {
        var ne = Py();
        Ge(ne, 21, () => l(t), (ue) => ue.id, (ue, le) => {
          var Xe = Ay(), je = L(Xe), Ke = L(je), De = L(Ke, true);
          R(Ke);
          var G = O(Ke, 2), re = L(G);
          R(G), R(je);
          var be = O(je, 2), Ce = L(be), Qe = O(Ce, 2);
          R(be), R(Xe), ge((Ye, me, Pt) => {
            ae(je, "title", `Load ${l(le).name ?? ""}`), ce(De, l(le).name), ce(re, `${Ye ?? ""} \xB7 pop. ${me ?? ""} \xB7 ${Pt ?? ""}`), ae(Ce, "title", `Download ${l(le).name ?? ""}`), ae(Ce, "aria-label", `Download ${l(le).name ?? ""}`), ae(Qe, "title", `Forget ${l(le).name ?? ""}`), ae(Qe, "aria-label", `Forget ${l(le).name ?? ""}`);
          }, [
            () => Qa(l(le).month, l(le).year),
            () => Ea(l(le).population),
            () => gr(l(le).funds)
          ]), we("click", je, () => x(l(le).id)), we("click", Ce, () => v(l(le).id)), we("click", Qe, () => k(l(le).id)), H(ue, Xe);
        }), R(ne), H(z, ne);
      }, Be = (z) => {
        var ne = My();
        H(z, ne);
      };
      Re(Le, (z) => {
        l(t).length ? z(Ie) : z(Be, -1);
      });
    }
    R(ye);
    var V = O(ye, 2), fe = O(L(V), 2), X = L(fe);
    Dh(X, () => {
      var z = L(X), ne = Cy(), ue = gt(ne);
      ue.value = ue.__value = "";
      var le = O(ue);
      Ge(le, 21, () => l(f), (je) => je.path, (je, Ke) => {
        var De = Ry(), G = L(De, true);
        R(De);
        var re = {};
        ge(() => {
          ce(G, l(Ke).name), re !== (re = l(Ke).path) && (De.value = (De.__value = l(Ke).path) ?? "");
        }), H(je, De);
      }), R(le);
      var Xe = O(le, 2);
      Ge(Xe, 21, () => l(b), (je) => je.path, (je, Ke) => {
        var De = Iy(), G = L(De, true);
        R(De);
        var re = {};
        ge(() => {
          ce(G, l(Ke).name), re !== (re = l(Ke).path) && (De.value = (De.__value = l(Ke).path) ?? "");
        }), H(je, De);
      }), R(Xe), H(z, ne);
    });
    var pe = O(X, 2);
    R(fe), R(V);
    var j = O(V, 2);
    {
      var Se = (z) => {
        var ne = Fy(), ue = L(ne, true);
        R(ne), ge(() => ce(ue, l(i))), H(z, ne);
      };
      Re(j, (z) => {
        l(i) && z(Se);
      });
    }
    R(T), ge(() => ae(ee, "placeholder", Y.cityName || "My City")), Uh(ee, () => l(r), (z) => N(r, z)), we("click", ve, _), we("click", Q, M), we("click", oe, () => {
      var _a3;
      return (_a3 = l(o)) == null ? void 0 : _a3.click();
    }), we("change", ke, (z) => {
      var _a3;
      return A((_a3 = z.currentTarget.files) == null ? void 0 : _a3[0]);
    }), we("change", X, () => B(l(c))), jc(X, () => l(c), (z) => N(c, z)), we("click", pe, P), H(n, T), ct();
  }
  Dt([
    "click",
    "change"
  ]);
  const li = {
    helicopter: 2,
    monster: 5,
    tornado: 6
  }, Ny = {
    21: li.monster,
    22: li.tornado,
    41: li.helicopter
  }, Dy = (n) => Ny[n.index] ?? null, Vu = (n) => n.important || qh.has(n.index), Uy = (n) => Kc.has(n.index), Ai = () => Y.messageLog.filter(Vu), hr = Tt({
    at: null
  }), Tn = {
    get list() {
      return Ai();
    },
    get index() {
      const n = Ai().length;
      return hr.at === null ? n - 1 : Math.min(hr.at, n - 1);
    },
    get current() {
      return Ai()[this.index] ?? null;
    },
    get following() {
      return hr.at === null;
    },
    previous() {
      const n = this.index;
      n > 0 && (hr.at = n - 1);
    },
    next() {
      const n = this.index, e = Ai().length;
      hr.at = n + 1 >= e - 1 ? null : n + 1;
    },
    newest() {
      hr.at = null;
    },
    hold(n) {
      n >= 0 && (hr.at = n);
    },
    show(n) {
      const e = Ai();
      for (let t = e.length - 1; t >= 0; t--) if (e[t].index === n) return hr.at = t === e.length - 1 ? null : t, true;
      return false;
    }
  }, Yu = [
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
  ], By = (n) => typeof n == "string" && Yu.includes(n), qu = "micropolis-stack", ju = 220, $y = 640;
  function Ma() {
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
  function Wy(n) {
    const e = Ma();
    if (!n || typeof n != "object") return e;
    const t = n;
    if (t.format !== "micropolis-stack") return e;
    const r = /* @__PURE__ */ new Set(), i = [];
    for (const o of Array.isArray(t.entries) ? t.entries : []) {
      if (!o || !By(o.panel) || r.has(o.panel)) continue;
      r.add(o.panel);
      const c = typeof o.height == "number" ? Xu(o.height) : void 0;
      i.push(c === void 0 ? {
        panel: o.panel,
        open: !!o.open
      } : {
        panel: o.panel,
        open: !!o.open,
        height: c
      });
    }
    for (const o of Yu) r.has(o) || i.push({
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
  const Gu = (n) => Math.round(Math.max(ju, Math.min($y, n))), zy = 40, Hy = 2e3, Xu = (n) => Math.round(Math.max(zy, Math.min(Hy, n)));
  function Vy() {
    var _a3;
    try {
      const n = (_a3 = globalThis.localStorage) == null ? void 0 : _a3.getItem(qu);
      return n ? Wy(JSON.parse(n)) : Ma();
    } catch {
      return Ma();
    }
  }
  const dt = Tt(Vy()), Vs = Tt({
    panel: null,
    at: 0
  });
  function gi() {
    var _a3;
    try {
      (_a3 = globalThis.localStorage) == null ? void 0 : _a3.setItem(qu, JSON.stringify(dt));
    } catch {
    }
  }
  function Za(n) {
    return dt.entries.find((e) => e.panel === n);
  }
  function Ys(n, e) {
    const t = Za(n);
    t && (t.open = e, gi());
  }
  function Yy(n) {
    const e = Za(n);
    e && Ys(n, !e.open);
  }
  function Ra(n, e) {
    const t = dt.entries.findIndex((r) => r.panel === n);
    if (t < 0) return -1;
    for (let r = t + e; r >= 0 && r < dt.entries.length; r += e) if (dt.entries[r].open) return r;
    return -1;
  }
  function mc(n, e) {
    const t = dt.entries.findIndex((o) => o.panel === n), r = Ra(n, e);
    if (t < 0 || r < 0) return;
    const [i] = dt.entries.splice(t, 1);
    dt.entries.splice(r, 0, i), gi();
  }
  function qo(n, e) {
    const t = Za(n);
    t && (e === null ? delete t.height : t.height = Xu(e), gi());
  }
  function gc(n, e) {
    const t = dt.entries.findIndex((i) => i.panel === n);
    if (t < 0) return;
    const [r] = dt.entries.splice(t, 1);
    e === "top" ? dt.entries.unshift(r) : dt.entries.push(r), gi();
  }
  function vc(n) {
    dt.shown = n, gi();
  }
  function yc(n) {
    dt.width = Gu(n), gi();
  }
  function Wi(n) {
    dt.shown = true, Ys(n, true), Vs.panel = n, Vs.at = Date.now();
  }
  var qy = Z('<button type="button" class="svelte-1dqtq2z"> </button>'), jy = Z('<div data-panel-body="disasters"><section class="group"><h3 class="group-title">Do not click!</h3> <div class="indent buttons svelte-1dqtq2z"></div></section> <label class="check svelte-1dqtq2z"><input type="checkbox"/> Disasters also happen on their own</label></div>');
  function Gy(n, e) {
    lt(e, true);
    const t = te(() => {
      var _a3;
      Y.optionsRevision;
      const w = (_a3 = Y.attachedSimulator) == null ? void 0 : _a3.micropolis;
      return w ? xu.disasters.get(w) : false;
    }), r = {
      monster: 21,
      tornado: 22
    };
    async function i(w) {
      var _a3;
      const g = await At.dispatch(`disaster.${w}`, {
        source: "panel"
      });
      if (g.handled !== false) {
        const _ = Y.messageX, x = Y.messageY;
        _ >= 0 && x >= 0 && Y.panMapTo(_, x, true), Wi("notice");
        return;
      }
      if ((_a3 = g.data) == null ? void 0 : _a3.busy) {
        fm(), r[w] !== void 0 && Tn.show(r[w]) && Wi("notice"), wt.setLastToolFeedback(g.message ?? null);
        return;
      }
      g.message && (pu(), wt.setLastToolFeedback(g.message));
    }
    async function o(w) {
      await At.dispatch("options.set", {
        source: "panel",
        args: {
          option: "disasters",
          on: w
        }
      }), Y.bumpOptions();
    }
    var c = jy(), d = L(c), h = O(L(d), 2);
    Ge(h, 21, () => Eu, (w) => w.id, (w, g) => {
      var _ = qy(), x = L(_, true);
      R(_), ge(() => ce(x, l(g).label)), we("click", _, () => i(l(g).id)), H(w, _);
    }), R(h), R(d);
    var f = O(d, 2), b = L(f);
    Bt(b), wn(), R(f), R(c), ge(() => bn(b, l(t))), we("change", b, (w) => o(w.currentTarget.checked)), H(n, c), ct();
  }
  Dt([
    "click",
    "change"
  ]);
  var Xy = Z('<label class="check svelte-1kbrrw1"><input type="checkbox"/> <span> </span></label>'), Ky = Z("<option> </option>"), Jy = Z('<label class="check svelte-1kbrrw1"><input type="radio" name="game-level"/> </label>'), Qy = Z('<div data-panel-body="options"><section class="group"><h3 class="group-title">Options</h3> <div class="indent list svelte-1kbrrw1"></div></section> <section class="group"><h3 class="group-title">Tile set</h3> <div class="indent"><select aria-label="Tile set" class="svelte-1kbrrw1"></select> <span class="keys svelte-1kbrrw1"><kbd class="svelte-1kbrrw1">-</kbd> <kbd class="svelte-1kbrrw1">=</kbd></span></div></section> <section class="group"><h3 class="group-title">Game level</h3> <div class="indent levels svelte-1kbrrw1" role="radiogroup" aria-label="Game level"></div></section></div>');
  function Zy(n, e) {
    lt(e, true);
    const t = te(() => {
      var _a3;
      Y.optionsRevision, Y.gameLevel;
      const x = (_a3 = Y.attachedSimulator) == null ? void 0 : _a3.micropolis;
      return {
        on: Object.fromEntries(Bs.map((v) => [
          v.id,
          x ? v.get(x) : false
        ])),
        level: Y.gameLevel
      };
    });
    async function r(x, v) {
      await At.dispatch("options.set", {
        source: "panel",
        args: {
          option: x,
          on: v
        }
      }), Y.bumpOptions();
    }
    async function i(x) {
      await At.dispatch("options.level", {
        source: "panel",
        args: {
          level: x.toLowerCase()
        }
      }), Y.syncFromEngine();
    }
    var o = Qy(), c = L(o), d = O(L(c), 2);
    Ge(d, 21, () => Bs, (x) => x.id, (x, v) => {
      var k = Xy(), M = L(k);
      Bt(M);
      var A = O(M, 2), B = L(A, true);
      R(A), R(k), ge(() => {
        ae(k, "title", l(v).about), bn(M, l(t).on[l(v).id]), ce(B, l(v).label);
      }), we("change", M, (P) => r(l(v).id, P.currentTarget.checked)), H(x, k);
    }), R(d), R(c);
    var h = O(c, 2), f = O(L(h), 2), b = L(f);
    Ge(b, 21, () => qn, (x) => x.id, (x, v) => {
      var k = Ky(), M = L(k, true);
      R(k);
      var A = {};
      ge(() => {
        ce(M, l(v).label), A !== (A = l(v).id) && (k.value = (k.__value = l(v).id) ?? "");
      }), H(x, k);
    }), R(b);
    var w;
    Wa(b), wn(2), R(f), R(h);
    var g = O(h, 2), _ = O(L(g), 2);
    Ge(_, 21, () => wa, (x) => x.value, (x, v) => {
      var k = Jy(), M = L(k);
      Bt(M);
      var A = O(M);
      R(k), ge(() => {
        bn(M, l(t).level === l(v).value), ce(A, ` ${l(v).label ?? ""}`);
      }), we("change", M, () => i(l(v).label)), H(x, k);
    }), R(_), R(g), R(o), ge(() => {
      var _a3, _b2, _c2;
      w !== (w = (_a3 = qn[Y.tileSet]) == null ? void 0 : _a3.id) && (b.value = (b.__value = (_b2 = qn[Y.tileSet]) == null ? void 0 : _b2.id) ?? "", Gs(b, (_c2 = qn[Y.tileSet]) == null ? void 0 : _c2.id));
    }), we("change", b, (x) => void At.dispatch("tile-set.set", {
      source: "panel",
      args: {
        set: x.currentTarget.value
      }
    })), H(n, o), ct();
  }
  Dt([
    "change"
  ]);
  var e0 = Z("<span> </span>"), t0 = Z('<div data-panel-body="speed"><section class="group"><h3 class="group-title">Speed</h3> <label class="indent speed svelte-pp38xc"><span class="name"> </span> <span class="rate svelte-pp38xc" title="Simulation steps a second"> </span> <kbd title="Its key" class="svelte-pp38xc"> </kbd> <input type="range" min="0" step="1" class="svelte-pp38xc"/> <span class="notches svelte-pp38xc" aria-hidden="true"></span></label></section> <label class="pause svelte-pp38xc"><input type="checkbox"/> Pause <kbd class="svelte-pp38xc">0</kbd></label></div>');
  function n0(n, e) {
    lt(e, true);
    const t = te(() => Ks(Y.speedId)), r = te(() => Ir.indexOf(l(t))), i = (B) => {
      const P = Ir[B];
      P && P.id !== Y.speedId && At.dispatch(`sim.speed.${P.id}`, {
        source: "panel"
      });
    }, o = () => void At.dispatch("sim.toggle-pause", {
      source: "panel"
    });
    var c = t0(), d = L(c), h = O(L(d), 2), f = L(h), b = L(f, true);
    R(f);
    var w = O(f, 2), g = L(w);
    R(w);
    var _ = O(w, 2), x = L(_, true);
    R(_);
    var v = O(_, 2);
    Bt(v);
    var k = O(v, 2);
    Ge(k, 23, () => Ir, (B) => B.id, (B, P, T) => {
      var F = e0();
      let W;
      var $ = L(F, true);
      R(F), ge(() => {
        ae(F, "title", l(P).label), W = mt(F, 1, "svelte-pp38xc", null, W, {
          on: l(T) === l(r)
        }), ce($, l(P).key);
      }), H(B, F);
    }), R(k), R(h), R(d);
    var M = O(d, 2), A = L(M);
    Bt(A), wn(2), R(M), R(c), ge((B) => {
      ce(b, l(t).label), ce(g, `${B ?? ""} steps/s`), ce(x, l(t).key), ae(v, "max", Ir.length - 1), Ur(v, l(r)), ae(v, "aria-valuetext", l(t).label), bn(A, Y.simPaused);
    }, [
      () => Math.round(Gc(l(t)))
    ]), we("input", v, (B) => i(Number(B.currentTarget.value))), we("change", A, o), H(n, c), ct();
  }
  Dt([
    "input",
    "change"
  ]);
  const r0 = [
    "Crime",
    "Pollution",
    "Housing costs",
    "Taxes",
    "Traffic",
    "Unemployment",
    "Fires"
  ], i0 = [
    "Village",
    "Town",
    "City",
    "Capital",
    "Metropolis",
    "Megalopolis"
  ], s0 = [
    "Easy",
    "Medium",
    "Hard"
  ], wc = (n) => (n == null ? void 0 : n.value) ?? Number(n);
  function o0() {
    var _a3;
    Y.evaluationRevision, Y.cityPop, Y.cityScore;
    const n = ((_a3 = Y.attachedSimulator) == null ? void 0 : _a3.micropolis) ?? null;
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
        name: r0[o] ?? `Problem ${o}`,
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
      cityClass: i0[wc(n.cityClass)] ?? "",
      gameLevel: s0[wc(n.gameLevel)] ?? "",
      score: n.cityScore,
      scoreChange: n.cityScoreDelta
    };
  }
  var a0 = Z("<dt> </dt> <dd> </dd>", 1), l0 = Z('<dl class="rows"></dl>'), c0 = Z('<p class="none">No complaints yet.</p>'), u0 = Z('<div data-panel-body="evaluation"><section class="group"><h3 class="group-title">Public opinion</h3> <p class="question indent">Is the mayor doing a good job?</p> <dl class="rows"><dt>Yes</dt> <dd> </dd> <dt>No</dt> <dd> </dd></dl></section> <section class="group"><h3 class="group-title">Worst problems</h3> <!></section> <section class="group"><h3 class="group-title">Statistics</h3> <dl class="rows"><dt>Population</dt> <dd> </dd> <dt>Net migration</dt> <dd> </dd> <dt>Assessed value</dt> <dd> </dd> <dt>Category</dt> <dd> </dd> <dt>Game level</dt> <dd> </dd></dl></section> <section class="group"><h3 class="group-title">Score</h3> <dl class="rows"><dt>Overall</dt> <dd> </dd> <dt>Annual change</dt> <dd> </dd></dl></section></div>');
  function d0(n, e) {
    lt(e, true);
    const t = te(o0);
    var r = u0(), i = L(r), o = O(L(i), 4), c = O(L(o), 2), d = L(c);
    R(c);
    var h = O(c, 4), f = L(h);
    R(h), R(o), R(i);
    var b = O(i, 2), w = O(L(b), 2);
    {
      var g = (Be) => {
        var V = l0();
        Ge(V, 21, () => l(t).problems, (fe) => fe.name, (fe, X) => {
          var pe = a0(), j = gt(pe), Se = L(j, true);
          R(j);
          var z = O(j, 2), ne = L(z);
          R(z), ge(() => {
            ce(Se, l(X).name), ce(ne, `${l(X).percent ?? ""}%`);
          }), H(fe, pe);
        }), R(V), H(Be, V);
      }, _ = (Be) => {
        var V = c0();
        H(Be, V);
      };
      Re(w, (Be) => {
        l(t).problems.length ? Be(g) : Be(_, -1);
      });
    }
    R(b);
    var x = O(b, 2), v = O(L(x), 2), k = O(L(v), 2), M = L(k, true);
    R(k);
    var A = O(k, 4);
    let B;
    var P = L(A, true);
    R(A);
    var T = O(A, 4), F = L(T, true);
    R(T);
    var W = O(T, 4), $ = L(W, true);
    R(W);
    var ee = O(W, 4), se = L(ee, true);
    R(ee), R(v), R(x);
    var ve = O(x, 2), Q = O(L(ve), 2), oe = O(L(Q), 2), ke = L(oe, true);
    R(oe);
    var ye = O(oe, 4);
    let Le;
    var Ie = L(ye, true);
    R(ye), R(Q), R(ve), R(r), ge((Be, V, fe, X, pe) => {
      ce(d, `${l(t).yes ?? ""}%`), ce(f, `${l(t).no ?? ""}%`), ce(M, Be), B = mt(A, 1, "", null, B, {
        positive: l(t).migration > 0,
        negative: l(t).migration < 0
      }), ce(P, V), ce(F, fe), ce($, l(t).cityClass), ce(se, l(t).gameLevel), ce(ke, X), Le = mt(ye, 1, "", null, Le, {
        positive: l(t).scoreChange > 0,
        negative: l(t).scoreChange < 0
      }), ce(Ie, pe);
    }, [
      () => Ea(l(t).population),
      () => dc(l(t).migration),
      () => gr(l(t).assessedValue),
      () => Ea(l(t).score),
      () => dc(l(t).scoreChange)
    ]), H(n, r), ct();
  }
  const Ia = [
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
  ], f0 = {
    ten: "10 years",
    "hundred-twenty": "120 years"
  }, h0 = {
    ten: 0,
    "hundred-twenty": 1
  }, bc = [
    "res",
    "com",
    "ind"
  ];
  function p0(n) {
    var _a3;
    Y.historyRevision, Y.cityTime;
    const e = ((_a3 = Y.attachedSimulator) == null ? void 0 : _a3.micropolis) ?? null;
    if (!e) return [];
    const t = /* @__PURE__ */ new Map();
    for (const o of Ia) {
      const c = e.getHistorySeries(o.type, h0[n]);
      t.set(o.id, c.slice().reverse());
    }
    const r = Math.max(...bc.flatMap((o) => t.get(o))), i = r > 128 ? 128 / r : 1;
    return Ia.map((o) => {
      const c = bc.includes(o.id) ? i : 1;
      return {
        info: o,
        values: t.get(o.id).map((d) => Math.max(0, Math.min(255, d * c)) / 256)
      };
    });
  }
  var m0 = Z('<label class="svelte-13wj123"><input type="radio" name="graph-scale"/> </label>'), g0 = $n('<line x1="0" stroke="#a0a0a0" stroke-width="0.5" vector-effect="non-scaling-stroke"></line>'), v0 = $n('<polyline fill="none" stroke-width="2" vector-effect="non-scaling-stroke"></polyline>'), y0 = Z('<label class="key svelte-13wj123"><input type="checkbox"/> <span class="swatch svelte-13wj123"></span> </label>'), w0 = Z('<div class="graph svelte-13wj123" data-panel-body="graph"><div class="scales svelte-13wj123" role="radiogroup" aria-label="Time span"></div> <svg preserveAspectRatio="none" role="img" aria-label="City history graph" class="svelte-13wj123"><rect fill="#bfbfbf"></rect><!><!></svg> <div class="legend svelte-13wj123"></div></div>');
  function b0(n, e) {
    lt(e, true);
    let t = K("ten"), r = Tt({
      res: true,
      com: true,
      ind: true,
      money: true,
      crime: true,
      pollution: true
    });
    const i = te(() => p0(l(t))), o = 240, c = 128;
    function d(v) {
      const k = v.length > 1 ? o / (v.length - 1) : o;
      return v.map((M, A) => `${(A * k).toFixed(1)},${(c - M * c).toFixed(1)}`).join(" ");
    }
    var h = w0(), f = L(h);
    Ge(f, 21, () => Object.entries(f0), ([v, k]) => v, (v, k) => {
      var M = te(() => xh(l(k), 2));
      let A = () => l(M)[0], B = () => l(M)[1];
      var P = m0(), T = L(P);
      Bt(T);
      var F = O(T);
      R(P), ge(() => {
        Ur(T, A()), bn(T, l(t) === A()), ce(F, ` ${B() ?? ""}`);
      }), we("change", T, () => N(t, A(), true)), H(v, P);
    }), R(f);
    var b = O(f, 2);
    ae(b, "viewBox", "0 0 240 128");
    var w = L(b);
    ae(w, "width", o), ae(w, "height", c);
    var g = O(w);
    Ge(g, 16, () => [
      0.25,
      0.5,
      0.75
    ], (v) => v, (v, k) => {
      var M = g0();
      ae(M, "x2", o), ge(() => {
        ae(M, "y1", c * k), ae(M, "y2", c * k);
      }), H(v, M);
    });
    var _ = O(g);
    Ge(_, 17, () => l(i), (v) => v.info.id, (v, k) => {
      var M = dn(), A = gt(M);
      {
        var B = (P) => {
          var T = v0();
          ge((F) => {
            ae(T, "points", F), ae(T, "stroke", l(k).info.colour);
          }, [
            () => d(l(k).values)
          ]), H(P, T);
        };
        Re(A, (P) => {
          r[l(k).info.id] && P(B);
        });
      }
      H(v, M);
    }), R(b);
    var x = O(b, 2);
    Ge(x, 21, () => Ia, (v) => v.id, (v, k) => {
      var M = y0(), A = L(M);
      Bt(A);
      var B = O(A, 2);
      let P;
      var T = O(B);
      R(M), ge(() => {
        bn(A, r[l(k).id]), P = bt(B, "", P, {
          background: l(k).colour
        }), ce(T, ` ${l(k).label ?? ""}`);
      }), we("change", A, (F) => r[l(k).id] = F.currentTarget.checked), H(v, M);
    }), R(x), R(h), H(n, h), ct();
  }
  Dt([
    "change"
  ]);
  var S0 = Z('<button type="button" class="text place svelte-61lacj" title="Go there"> </button>'), _0 = Z('<span class="text svelte-61lacj"> </span>'), k0 = Z('<li><span class="when svelte-61lacj"> </span> <!></li>'), x0 = Z('<ol class="svelte-61lacj"></ol>'), T0 = Z('<p class="none svelte-61lacj">No messages yet.</p>'), E0 = Z('<div class="messages svelte-61lacj" data-panel-body="messages"><!></div>');
  function A0(n, e) {
    lt(e, true);
    const t = te(() => [
      ...Y.messageLog
    ].reverse());
    var r = E0(), i = L(r);
    {
      var o = (d) => {
        var h = x0();
        Ge(h, 23, () => l(t), (f, b) => l(t).length - b, (f, b) => {
          var w = k0();
          let g;
          var _ = L(w), x = L(_, true);
          R(_);
          var v = O(_, 2);
          {
            var k = (A) => {
              var B = S0(), P = L(B, true);
              R(B), ge((T) => ce(P, T), [
                () => Ps(l(b).index)
              ]), we("click", B, () => Y.panMapTo(l(b).x, l(b).y, true)), H(A, B);
            }, M = (A) => {
              var B = _0(), P = L(B, true);
              R(B), ge((T) => ce(P, T), [
                () => Ps(l(b).index)
              ]), H(A, B);
            };
            Re(v, (A) => {
              l(b).x >= 0 && l(b).y >= 0 ? A(k) : A(M, -1);
            });
          }
          R(w), ge((A) => {
            g = mt(w, 1, "svelte-61lacj", null, g, {
              important: l(b).important
            }), ce(x, A);
          }, [
            () => Qa(l(b).month, l(b).year)
          ]), H(f, w);
        }), R(h), H(d, h);
      }, c = (d) => {
        var h = T0();
        H(d, h);
      };
      Re(i, (d) => {
        l(t).length ? d(o) : d(c, -1);
      });
    }
    R(r), H(n, r), ct();
  }
  Dt([
    "click"
  ]);
  const P0 = "" + new URL("../assets/tilessm.CqZprp4v.png", import.meta.url).href, Ku = [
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
  ], Sc = (n) => Ku.find((e) => e.id === n) ?? null;
  function M0(n, e) {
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
  const R0 = 0.5;
  function _c(n) {
    const e = parseInt(n.slice(1), 16), t = e >> 16 & 255, r = e >> 8 & 255, i = e & 255;
    return (255 << 24 | i << 16 | r << 8 | t) >>> 0;
  }
  var I0 = Z("<option> </option>"), C0 = Z('<span class="swatch svelte-6tafd5" title="Falling"></span>'), F0 = Z('<span class="swatch svelte-6tafd5" title="More of it, more of these pixels"></span> <!>', 1), L0 = Z('<div data-panel-body="map" class="map-panel svelte-6tafd5"><label class="choose svelte-6tafd5"><span>Overlay:</span> <select class="svelte-6tafd5"><option>None</option><!></select> <!></label> <div class="map svelte-6tafd5" role="img" aria-label="The whole city; press or drag to move the map there"><canvas></canvas> <canvas class="over svelte-6tafd5"></canvas></div></div>');
  function O0(n, e) {
    lt(e, true);
    const t = 3, r = 1023, i = 250, o = 100, c = "micropolis-map-overlay";
    let d = K(null), h = K(null), f = K(null), b = K(120), w = K(100), g = K(Tt({
      left: 0,
      top: 0,
      width: 0,
      height: 0
    })), _ = K("");
    const x = te(() => Sc(l(_)));
    let v = null, k = 0, M = null;
    async function A() {
      const G = new Image();
      G.src = P0, await G.decode();
      const re = document.createElement("canvas");
      re.width = G.width, re.height = G.height;
      const be = re.getContext("2d");
      be.drawImage(G, 0, 0);
      const Ce = new Uint32Array(be.getImageData(0, 0, G.width, G.height).data.buffer);
      k = Math.floor(G.height / t), v = new Uint32Array(k * t * t);
      for (let Qe = 0; Qe < k; Qe++) for (let Ye = 0; Ye < t; Ye++) for (let me = 0; me < t; me++) v[Qe * 9 + Ye * t + me] = Ce[(Qe * t + Ye) * G.width + me];
    }
    function B() {
      const G = Y.memory.mapU16, re = Y.memory.bounds();
      if (!G || !re || !v || !l(h)) return;
      (re.w !== l(b) || re.h !== l(w)) && (N(b, re.w, true), N(w, re.h, true));
      const be = l(b) * t, Ce = l(w) * t;
      (!M || M.width !== be || M.height !== Ce) && (M = new ImageData(be, Ce));
      const Qe = new Uint32Array(M.data.buffer);
      for (let Ye = 0; Ye < l(b); Ye++) for (let me = 0; me < l(w); me++) {
        let Pt = G[Ye * l(w) + me] & r;
        Pt >= k && (Pt = 0);
        const Mt = Pt * 9, fn = me * t * be + Ye * t;
        for (let Yt = 0; Yt < t; Yt++) for (let rn = 0; rn < t; rn++) Qe[fn + Yt * be + rn] = v[Mt + Yt * t + rn];
      }
      (l(h).width !== be || l(h).height !== Ce) && (l(h).width = be, l(h).height = Ce, P()), l(h).getContext("2d").putImageData(M, 0, 0);
    }
    function P() {
      if (!l(d) || !l(h) || !l(f) || !l(h).width) return;
      const G = l(d).getBoundingClientRect(), re = Math.min(G.width / l(h).width, G.height / l(h).height), be = l(h).width * re, Ce = l(h).height * re;
      N(g, {
        left: (G.width - be) / 2,
        top: (G.height - Ce) / 2,
        width: be,
        height: Ce
      }, true), N(Q, re < 1);
      const Qe = window.devicePixelRatio || 1, Ye = Math.max(1, Math.round(be * Qe)), me = Math.max(1, Math.round(Ce * Qe));
      (l(f).width !== Ye || l(f).height !== me) && (l(f).width = Ye, l(f).height = me), ve();
    }
    let T = null, F = null, W = null, $ = 2654435769;
    function ee() {
      return $ ^= $ << 13, $ ^= $ >>> 17, $ ^= $ << 5, ($ >>> 0) / 4294967296;
    }
    function se() {
      var _a3;
      const G = (_a3 = Y.simulator) == null ? void 0 : _a3.micropolis;
      if (!l(x) || !(G == null ? void 0 : G.getDataMap)) {
        T = null;
        return;
      }
      const re = G.getDataMap(l(x).which);
      (re == null ? void 0 : re.data) && (F = {
        data: [],
        blockSize: re.blockSize,
        width: re.width,
        height: re.height
      }, T = M0(l(x), re));
    }
    function ve() {
      if (!l(f) || !l(f).width) return;
      const G = l(f).getContext("2d"), re = l(f).width, be = l(f).height;
      if (G.clearRect(0, 0, re, be), l(x) && T && F) {
        (!W || W.width !== re || W.height !== be) && (W = new ImageData(re, be));
        const fn = new Uint32Array(W.data.buffer);
        fn.fill(0);
        const Yt = _c(l(x).color), rn = _c(l(x).negative ?? l(x).color), zn = F.blockSize, sr = F.height, Sn = l(b) / re, Kt = l(w) / be;
        for (let $t = 0; $t < be; $t++) {
          const hn = Math.floor(($t + 0.5) * Kt / zn), Gn = $t * re;
          for (let Wt = 0; Wt < re; Wt++) {
            const pn = Math.floor((Wt + 0.5) * Sn / zn), Ze = T[pn * sr + hn];
            Ze !== 0 && ee() < Math.abs(Ze) * R0 && (fn[Gn + Wt] = Ze > 0 ? Yt : rn);
          }
        }
        G.putImageData(W, 0, 0);
      }
      const Ce = Y.mapView;
      if (Ce.w <= 0) return;
      const Qe = re / l(b), Ye = be / l(w), me = window.devicePixelRatio || 1, Pt = (Ce.x - Ce.w / 2) * Qe, Mt = (Ce.y - Ce.h / 2) * Ye;
      G.lineWidth = 2 * me, G.strokeStyle = "rgba(0, 0, 0, 0.7)", G.strokeRect(Pt + me, Mt + me, Ce.w * Qe, Ce.h * Ye), G.lineWidth = 1.5 * me, G.strokeStyle = "#ffffff", G.strokeRect(Pt, Mt, Ce.w * Qe, Ce.h * Ye);
    }
    St(() => {
      Y.mapView, ve();
    }), St(() => {
      Y.mapRevision, B(), se();
    }), St(() => {
      const G = l(_);
      se(), ve();
      try {
        G ? localStorage.setItem(c, G) : localStorage.removeItem(c);
      } catch {
      }
    });
    let Q = K(false);
    St(() => {
      const G = Y.quake;
      if (!(!G.strength || !l(d))) return Ka(l(d), G.strength, G.at);
    }), Sr(() => {
      var _a3;
      try {
        N(_, ((_a3 = Sc(localStorage.getItem(c))) == null ? void 0 : _a3.id) ?? "", true);
      } catch {
      }
      const G = new ResizeObserver(P);
      l(d) && G.observe(l(d));
      let re = 0, be = 0;
      return A().then(() => {
        B(), se(), P(), re = window.setInterval(() => {
          B(), se();
        }, i), be = window.setInterval(() => {
          l(x) && ve();
        }, o);
      }), () => {
        clearInterval(re), clearInterval(be), G.disconnect();
      };
    });
    function oe(G) {
      if (!l(d) || l(g).width <= 0) return null;
      const re = l(d).getBoundingClientRect(), be = (G.clientX - re.left - l(g).left) / l(g).width * l(b), Ce = (G.clientY - re.top - l(g).top) / l(g).height * l(w);
      return [
        Math.max(0, Math.min(l(b), be)),
        Math.max(0, Math.min(l(w), Ce))
      ];
    }
    function ke(G) {
      G.preventDefault();
      const re = Math.exp(-G.deltaY * (G.deltaMode === 1 ? 0.05 : 15e-4)), be = Math.max(0.8, Math.min(1.25, re));
      At.dispatch(be > 1 ? "view.zoom-in" : "view.zoom-out", {
        source: "panel",
        args: {
          factor: be
        }
      });
    }
    let ye = false;
    function Le(G) {
      const re = oe(G);
      re && Y.panMapTo(re[0], re[1]);
    }
    function Ie(G) {
      var _a3;
      G.button === 0 && (ye = true, (_a3 = l(d)) == null ? void 0 : _a3.setPointerCapture(G.pointerId), Le(G));
    }
    function Be(G) {
      ye && Le(G);
    }
    function V(G) {
      var _a3;
      ye = false, (_a3 = l(d)) == null ? void 0 : _a3.releasePointerCapture(G.pointerId);
    }
    var fe = L0(), X = L(fe), pe = O(L(X), 2), j = L(pe);
    j.value = j.__value = "";
    var Se = O(j);
    Ge(Se, 17, () => Ku, (G) => G.id, (G, re) => {
      var be = I0(), Ce = L(be, true);
      R(be);
      var Qe = {};
      ge(() => {
        ce(Ce, l(re).label), Qe !== (Qe = l(re).id) && (be.value = (be.__value = l(re).id) ?? "");
      }), H(G, be);
    }), R(pe);
    var z = O(pe, 2);
    {
      var ne = (G) => {
        var re = F0(), be = gt(re);
        let Ce;
        var Qe = O(be, 2);
        {
          var Ye = (me) => {
            var Pt = C0();
            let Mt;
            ge(() => Mt = bt(Pt, "", Mt, {
              background: l(x).negative
            })), H(me, Pt);
          };
          Re(Qe, (me) => {
            l(x).negative && me(Ye);
          });
        }
        ge(() => Ce = bt(be, "", Ce, {
          background: l(x).color
        })), H(G, re);
      };
      Re(z, (G) => {
        l(x) && G(ne);
      });
    }
    R(X);
    var ue = O(X, 2);
    let le;
    var Xe = L(ue);
    let je;
    Xt(Xe, (G) => N(h, G), () => l(h));
    var Ke = O(Xe, 2);
    let De;
    Xt(Ke, (G) => N(f, G), () => l(f)), R(ue), Xt(ue, (G) => N(d, G), () => l(d)), R(fe), ge(() => {
      le = bt(ue, "", le, {
        "aspect-ratio": `${l(b) ?? ""} / ${l(w) ?? ""}`
      }), je = mt(Xe, 1, "city svelte-6tafd5", null, je, {
        shrunk: l(Q)
      }), De = bt(Ke, "", De, {
        left: `${l(g).left ?? ""}px`,
        top: `${l(g).top ?? ""}px`,
        width: `${l(g).width ?? ""}px`,
        height: `${l(g).height ?? ""}px`
      });
    }), jc(pe, () => l(_), (G) => N(_, G)), we("pointerdown", ue, Ie), we("pointermove", ue, Be), we("pointerup", ue, V), Un("pointercancel", ue, V), Un("wheel", ue, ke), H(n, fe), ct();
  }
  Dt([
    "pointerdown",
    "pointermove",
    "pointerup"
  ]);
  var N0 = Z('<div class="sprite-smoke svelte-1mg280h"></div>'), D0 = Z('<div class="sprite-sheet svelte-1mg280h"></div>');
  function Ju(n, e) {
    lt(e, true);
    const t = te(() => Bg(e.viewport, e.instance)), r = te(() => Zs(e.instance.packId, e.instance.manifestId)), i = te(() => {
      var _a3, _b2;
      return ((_a3 = l(r)) == null ? void 0 : _a3.frames.find((f) => f.index === e.instance.frame)) ?? ((_b2 = l(r)) == null ? void 0 : _b2.frames[0]);
    }), o = te(() => e.instance.manifestId === Xa);
    var c = dn(), d = gt(c);
    {
      var h = (f) => {
        var b = dn(), w = gt(b);
        {
          var g = (x) => {
            var v = N0();
            let k;
            ge(() => k = bt(v, "", k, {
              left: `${l(t).bounds.x + l(t).bounds.w * 0.25}px`,
              top: `${l(t).bounds.y + l(t).bounds.h * 0.25}px`,
              width: `${l(t).bounds.w * 0.5}px`,
              height: `${l(t).bounds.h * 0.5}px`,
              "background-color": e.instance.tint ?? "#ffffff",
              opacity: e.instance.opacity ?? 0.7,
              "z-index": e.instance.zIndex ?? 50
            })), H(x, v);
          }, _ = (x) => {
            var v = D0();
            let k;
            ge(() => {
              var _a3, _b2;
              return k = bt(v, "", k, {
                left: `${l(t).bounds.x ?? ""}px`,
                top: `${l(t).bounds.y ?? ""}px`,
                width: `${l(t).bounds.w ?? ""}px`,
                height: `${l(t).bounds.h ?? ""}px`,
                "background-image": `url(${l(r).sheetUrl ?? ""})`,
                "background-position": `-${(((_a3 = l(i)) == null ? void 0 : _a3.atlas.x) ?? 0) * (l(t).bounds.w / l(r).frameWidth)}px -${(((_b2 = l(i)) == null ? void 0 : _b2.atlas.y) ?? 0) * (l(t).bounds.h / l(r).frameHeight)}px`,
                "background-size": `${(l(r).frames.length > 0 ? (l(r).frames[l(r).frames.length - 1].atlas.x + l(r).frameWidth) * (l(t).bounds.w / l(r).frameWidth) : l(t).bounds.w) ?? ""}px ${l(t).bounds.h ?? ""}px`,
                opacity: e.instance.opacity ?? 1,
                "z-index": e.instance.zIndex ?? 10,
                transform: e.instance.heading != null ? `rotate(${e.instance.heading}rad)` : void 0,
                "transform-origin": "center center"
              });
            }), H(x, v);
          };
          Re(w, (x) => {
            l(o) ? x(g) : x(_, -1);
          });
        }
        H(f, b);
      };
      Re(d, (f) => {
        l(t) && l(r) && f(h);
      });
    }
    H(n, c), ct();
  }
  var U0 = Z('<div class="head svelte-1qhr7s7"><button type="button" class="step svelte-1qhr7s7" title="Earlier notice">\u2039</button> <span class="count svelte-1qhr7s7"> </span> <button type="button" class="step svelte-1qhr7s7" title="Later notice">\u203A</button> <span class="when svelte-1qhr7s7"> </span></div> <p class="text svelte-1qhr7s7"> </p>', 1), B0 = Z('<p class="none">No notices yet. Disasters and other news show here, with a view of the place.</p>'), $0 = Z('<div class="sprites svelte-1qhr7s7" aria-hidden="true"></div>'), W0 = Z('<span class="follow svelte-1qhr7s7"> </span>'), z0 = Z('<div data-panel-body="notice" class="notice svelte-1qhr7s7"><!> <div><canvas aria-label="A live view of the place; press to take the map there" class="svelte-1qhr7s7"></canvas> <!> <!></div></div>');
  function H0(n, e) {
    lt(e, true);
    const t = 16, r = 20, i = te(() => Tn.current), o = te(() => Tn.list.length), c = te(() => Tn.index), d = te(() => l(i) !== null && l(i).x >= 0 && l(i).y >= 0), h = te(() => l(i) ? Dy(l(i)) : null), f = te(() => l(h) === li.monster ? "the monster" : l(h) === li.tornado ? "the tornado" : l(h) === li.helicopter ? "the helicopter" : null);
    let b = K(null), w = K(null), g = null, _ = r, x = {
      x: 0,
      y: 0
    }, v = K(false), k = K(null);
    const M = te(() => l(k) ? $i() : []);
    function A() {
      if (l(h) === null) return null;
      const V = $i().find((j) => j.id.startsWith(`engine-${l(h)}-`));
      if (!V) return null;
      const fe = Zs(V.packId, V.manifestId), X = (fe == null ? void 0 : fe.frameWidth) ?? 0, pe = (fe == null ? void 0 : fe.frameHeight) ?? 0;
      return [
        (V.worldX - (V.xHot ?? 0) + X / 2) / t,
        (V.worldY - (V.yHot ?? 0) + pe / 2) / t
      ];
    }
    function B() {
      if (!g || !l(w)) return;
      const V = l(w).getBoundingClientRect();
      if (V.width <= 0 || V.height <= 0) return;
      const fe = window.devicePixelRatio || 1, X = Math.round(V.width * fe), pe = Math.round(V.height * fe);
      (l(w).width !== X || l(w).height !== pe) && (l(w).width = X, l(w).height = pe), g.setScreenSize(V.width, V.height, fe, false), g.zoomTo(_ * fe / (g.atlasTileWidth * 4)), mr(g, false);
    }
    function P() {
      const V = Y.simulator;
      if (!g || !V || !l(d) || !l(i) || !V.syncMapViews()) return;
      g.mapData = V.mapData, g.mopData = V.mopData;
      const fe = A();
      N(v, fe !== null), x = fe ? {
        x: fe[0],
        y: fe[1]
      } : {
        x: l(i).x + 0.5,
        y: l(i).y + 0.5
      }, g.panTo(x.x, x.y), g.render();
      const X = l(w).getBoundingClientRect(), pe = _ / t, j = x.x * t, Se = x.y * t;
      N(k, {
        zoom: pe,
        tileWidth: 1,
        tileHeight: 1,
        worldPixelToScreen: ([z, ne]) => [
          (z - j) * pe + X.width / 2,
          (ne - Se) * pe + X.height / 2
        ]
      }, true);
    }
    let T = Tn.list.length;
    St(() => {
      const V = Tn.list;
      V.length > T && V.slice(T).some(Uy) ? Tn.newest() : V.length > T && Tn.following && Tn.hold(T - 1), T = V.length;
    }), St(() => {
      const V = Y.quake;
      if (!(!V.strength || !l(b))) return Ka(l(b), V.strength, V.at);
    }), Sr(() => {
      let V = 0, fe = 0, X = false;
      const pe = new ResizeObserver(() => {
        B(), P();
      });
      l(b) && pe.observe(l(b));
      let j = false;
      async function Se() {
        const ne = Y.simulator, ue = ne == null ? void 0 : ne.micropolisengine;
        if (!l(w) || !ne || !ue || !ne.syncMapViews()) return;
        j = true;
        const le = iu(l(w), {
          prefer: [
            "canvas"
          ]
        });
        le && (await le.renderer.initialize(l(w), le.context, ne.mapData, ne.mopData, ue.WORLD_W, ue.WORLD_H, t, t, [
          Au
        ]), !X && (g = le.renderer, B()));
      }
      const z = (ne) => {
        !g && !j && Se(), g && ne - fe > 50 && (fe = ne, P()), V = requestAnimationFrame(z);
      };
      return V = requestAnimationFrame(z), () => {
        X = true, cancelAnimationFrame(V), pe.disconnect();
      };
    });
    function F() {
      Y.panMapTo(x.x, x.y, true);
    }
    function W(V) {
      V.preventDefault(), _ = Math.max(6, Math.min(64, _ * (V.deltaY > 0 ? 0.9 : 1.1))), B(), P();
    }
    var $ = z0(), ee = L($);
    {
      var se = (V) => {
        var fe = U0(), X = gt(fe), pe = L(X), j = O(pe, 2), Se = L(j);
        R(j);
        var z = O(j, 2), ne = O(z, 2), ue = L(ne, true);
        R(ne), R(X);
        var le = O(X, 2), Xe = L(le, true);
        R(le), ge((je, Ke) => {
          pe.disabled = l(c) <= 0, ce(Se, `${l(c) + 1} of ${l(o) ?? ""}`), z.disabled = l(c) >= l(o) - 1, ce(ue, je), ce(Xe, Ke);
        }, [
          () => Qa(l(i).month, l(i).year),
          () => Ps(l(i).index)
        ]), we("click", pe, () => Tn.previous()), we("click", z, () => Tn.next()), H(V, fe);
      }, ve = (V) => {
        var fe = B0();
        H(V, fe);
      };
      Re(ee, (V) => {
        l(i) ? V(se) : V(ve, -1);
      });
    }
    var Q = O(ee, 2);
    let oe;
    var ke = L(Q);
    Xt(ke, (V) => N(w, V), () => l(w));
    var ye = O(ke, 2);
    {
      var Le = (V) => {
        var fe = $0();
        Ge(fe, 21, () => l(M), (X) => X.id, (X, pe) => {
          Ju(X, {
            get instance() {
              return l(pe);
            },
            get viewport() {
              return l(k);
            }
          });
        }), R(fe), H(V, fe);
      };
      Re(ye, (V) => {
        l(k) && V(Le);
      });
    }
    var Ie = O(ye, 2);
    {
      var Be = (V) => {
        var fe = W0(), X = L(fe, true);
        R(fe), ge((pe) => ce(X, pe), [
          () => l(v) ? `Following ${l(f)}` : `${l(f)[0].toUpperCase()}${l(f).slice(1)} is gone`
        ]), H(V, fe);
      };
      Re(Ie, (V) => {
        l(f) && V(Be);
      });
    }
    R(Q), Xt(Q, (V) => N(b, V), () => l(b)), R($), ge(() => oe = mt(Q, 1, "view svelte-1qhr7s7", null, oe, {
      hidden: !l(d)
    })), we("pointerdown", ke, F), Un("wheel", ke, W), H(n, $), ct();
  }
  Dt([
    "click",
    "pointerdown"
  ]);
  var V0 = Z("<option> </option>"), Y0 = Z('<select class="voice svelte-gb7ov"><option> </option><!></select>');
  function q0(n, e) {
    lt(e, true);
    let t = ot(e, "sample", 3, ""), r = ot(e, "yours", 3, false);
    Sr($r);
    function i(h) {
      r() ? Hp(h) : $p(h), speechSynthesis.cancel();
      const f = t() || (r() ? "This is how you will sound." : "This is how the Machine Room will sound.");
      speechSynthesis.speak(r() ? Yp(f) : Qs(f));
    }
    var o = dn(), c = gt(o);
    {
      var d = (h) => {
        var f = Y0(), b = L(f), w = L(b);
        R(b), b.value = b.__value = "";
        var g = O(b);
        Ge(g, 17, () => at.voices, (x) => x.voiceURI, (x, v) => {
          var k = V0(), M = L(k);
          R(k);
          var A = {};
          ge(() => {
            ce(M, `${l(v).name ?? ""}${l(v).localService ? "" : " (online)"}`), A !== (A = l(v).name) && (k.value = (k.__value = l(v).name) ?? "");
          }), H(x, k);
        }), R(f);
        var _;
        Wa(f), ge((x) => {
          ae(f, "aria-label", r() ? "Your voice" : "Voice"), ae(f, "title", r() ? "The voice that says what you type, when the machine reads aloud" : "The voice the Machine Room speaks with, on every page"), ce(w, `Default (${x ?? ""})`), _ !== (_ = r() ? at.you : at.name) && (f.value = (f.__value = r() ? at.you : at.name) ?? "", Gs(f, r() ? at.you : at.name));
        }, [
          () => r() ? zp() : Wp()
        ]), we("change", f, (x) => i(x.currentTarget.value)), H(h, f);
      };
      Re(c, (h) => {
        at.voices.length && h(d);
      });
    }
    H(n, o), ct();
  }
  Dt([
    "change"
  ]);
  var j0 = Z('<label class="svelte-1vahjyp"> <input type="range" class="svelte-1vahjyp"/> <output class="svelte-1vahjyp"> </output></label>'), G0 = Z('<span class="tone svelte-1vahjyp" role="group" aria-label="Volume, speed and pitch"></span>');
  function X0(n, e) {
    lt(e, false), Sr($r);
    const t = Object.keys(Nr);
    function r() {
      const o = speechSynthesis.speaking || speechSynthesis.pending;
      o && speechSynthesis.cancel();
      const c = () => speechSynthesis.speak(Qs("This is how the Machine Room will sound."));
      o ? setTimeout(c, 30) : c();
    }
    qc();
    var i = G0();
    Ge(i, 5, () => t, (o) => o, (o, c) => {
      const d = Th(() => Nr[l(c)]);
      var h = j0(), f = L(h), b = O(f);
      Bt(b);
      var w = O(b, 2), g = L(w, true);
      R(w), R(h), ge((_) => {
        ae(h, "title", `${l(d).label ?? ""} of every voice, ${l(d).min ?? ""} to ${l(d).max ?? ""}; ${l(d).normal ?? ""} is normal. Double-click to set it back.`), ce(f, `${l(d).label ?? ""} `), ae(b, "min", l(d).min), ae(b, "max", l(d).max), ae(b, "step", l(d).step), Ur(b, at[l(c)]), ce(g, _);
      }, [
        () => at[l(c)].toFixed(2)
      ]), we("input", b, (_) => Gl(l(c), Number(_.currentTarget.value))), we("change", b, r), we("dblclick", b, () => {
        Gl(l(c), l(d).normal), r();
      }), H(o, h);
    }), R(i), H(n, i), ct();
  }
  Dt([
    "input",
    "change",
    "dblclick"
  ]);
  var K0 = Z('<span class="status svelte-2nsgm5"> </span>'), J0 = Z(`<div class="sound-settings" data-part="sound-settings" data-panel-body="sound" role="group" aria-label="Sound and speech"><section class="group"><h3 class="group-title">Effects</h3> <div class="indent stack svelte-2nsgm5"><label class="check svelte-2nsgm5"><input type="checkbox"/> Play sound effects</label> <label title="Polite Canadian sorrow: off, a refusal is a quiet boop instead"><input type="checkbox"/> Say "Sorry" when a tool can't</label> <label><span>Volume:</span> <input type="range" min="0" max="1" step="0.05" class="svelte-2nsgm5"/></label></div></section> <section class="group"><h3 class="group-title">Speech</h3> <div class="indent stack svelte-2nsgm5"><label class="check svelte-2nsgm5"><input type="checkbox"/> Speak names of tools and pie items</label> <label><span>Disabled items:</span> <input type="range" min="0" max="1" step="0.05" title="How loud the names of items you cannot choose are" class="svelte-2nsgm5"/></label> <fieldset class="source svelte-2nsgm5"><legend class="svelte-2nsgm5">Spoken with:</legend> <label class="check indent svelte-2nsgm5"><input type="radio" name="speech-source" value="custom"/> Recordings, else the synthesizer</label> <label class="check indent svelte-2nsgm5"><input type="radio" name="speech-source" value="synth"/> The synthesizer only</label></fieldset> <div class="try indent svelte-2nsgm5"><button type="button">Try it</button> <!></div></div></section> <section class="group"><h3 class="group-title">Voice</h3> <div class="indent stack voice svelte-2nsgm5"><!> <!></div></section></div>`);
  function Q0(n, e) {
    lt(e, false), qc();
    var t = J0(), r = L(t), i = O(L(r), 2), o = L(i), c = L(o);
    Bt(c), wn(), R(o);
    var d = O(o, 2);
    let h;
    var f = L(d);
    Bt(f), wn(), R(d);
    var b = O(d, 2);
    let w;
    var g = O(L(b), 2);
    Bt(g), R(b), R(i), R(r);
    var _ = O(r, 2), x = O(L(_), 2), v = L(x), k = L(v);
    Bt(k), wn(), R(v);
    var M = O(v, 2);
    let A;
    var B = O(L(M), 2);
    Bt(B), R(M);
    var P = O(M, 2), T = O(L(P), 2), F = L(T);
    Bt(F), wn(), R(T);
    var W = O(T, 2), $ = L(W);
    Bt($), wn(), R(W), R(P);
    var ee = O(P, 2), se = L(ee), ve = O(se, 2);
    {
      var Q = (Ie) => {
        var Be = K0(), V = L(Be, true);
        R(Be), ge(() => ce(V, Dn.last)), H(Ie, Be);
      };
      Re(ve, (Ie) => {
        Dn.last && Ie(Q);
      });
    }
    R(ee), R(x), R(_);
    var oe = O(_, 2), ke = O(L(oe), 2), ye = L(ke);
    q0(ye, {
      sample: "Residential"
    });
    var Le = O(ye, 2);
    X0(Le, {}), R(ke), R(oe), R(t), ge(() => {
      bn(c, ht.effects), h = mt(d, 1, "check svelte-2nsgm5", null, h, {
        off: !ht.effects
      }), bn(f, ht.sorry), f.disabled = !ht.effects, w = mt(b, 1, "slider svelte-2nsgm5", null, w, {
        off: !ht.effects
      }), Ur(g, ht.volume), g.disabled = !ht.effects, bn(k, ht.speech), A = mt(M, 1, "slider svelte-2nsgm5", null, A, {
        off: !ht.speech
      }), Ur(B, ht.disabledVolume), B.disabled = !ht.speech, P.disabled = !ht.speech, bn(F, ht.speechSource === "custom"), bn($, ht.speechSource === "synth"), se.disabled = !ht.speech;
    }), we("change", c, (Ie) => Ar({
      effects: Ie.currentTarget.checked
    })), we("change", f, (Ie) => Ar({
      sorry: Ie.currentTarget.checked
    })), we("input", g, (Ie) => Ar({
      volume: Number(Ie.currentTarget.value)
    })), we("change", k, (Ie) => Ar({
      speech: Ie.currentTarget.checked
    })), we("input", B, (Ie) => Ar({
      disabledVolume: Number(Ie.currentTarget.value)
    })), we("change", F, () => Ar({
      speechSource: "custom"
    })), we("change", $, () => Ar({
      speechSource: "synth"
    })), we("click", se, function(...Ie) {
      im == null ? void 0 : im.apply(this, Ie);
    }), H(n, t), ct();
  }
  Dt([
    "change",
    "input",
    "click"
  ]);
  const jo = {
    map: {
      id: "map",
      title: "Map",
      body: O0
    },
    city: {
      id: "city",
      title: "City",
      body: Oy
    },
    speed: {
      id: "speed",
      title: "Speed",
      body: n0
    },
    demand: {
      id: "demand",
      title: "Demand",
      body: Iu
    },
    budget: {
      id: "budget",
      title: "Budget",
      body: Sy
    },
    evaluation: {
      id: "evaluation",
      title: "Evaluation",
      body: d0
    },
    graph: {
      id: "graph",
      title: "Graphs",
      body: b0
    },
    notice: {
      id: "notice",
      title: "Notice",
      body: H0
    },
    messages: {
      id: "messages",
      title: "Messages",
      body: A0
    },
    options: {
      id: "options",
      title: "Options",
      body: Zy
    },
    disasters: {
      id: "disasters",
      title: "Disasters",
      body: Gy
    },
    sound: {
      id: "sound",
      title: "Sound",
      body: Q0
    }
  };
  var Z0 = Z('<div class="release svelte-f6d2vr" role="status">Release to close</div>'), ew = Z('<button type="button" class="chip svelte-f6d2vr"> </button>'), tw = Z(`<section data-shake=""><header role="button" tabindex="0" aria-haspopup="menu" title="Press for the panel's pie: up, down, top, bottom, fit, close" class="svelte-f6d2vr"><h2 class="svelte-f6d2vr"> </h2> <button type="button" class="close svelte-f6d2vr" title="Close">\xD7</button></header> <div><!></div> <div class="edge svelte-f6d2vr" role="separator" aria-orientation="horizontal" title="Drag to resize; double-click for its own height"></div></section>`), nw = Z('<aside><!> <div class="resize svelte-f6d2vr" role="separator" aria-orientation="vertical" aria-label="Resize panels"></div> <nav class="strip svelte-f6d2vr" aria-label="Panels" data-shake=""></nav> <div class="panels svelte-f6d2vr"></div></aside>'), rw = Z('<!> <button type="button" class="toggle svelte-f6d2vr" data-shake=""> </button> <!>', 1);
  function iw(n, e) {
    lt(e, true);
    let t = K(null);
    St(() => {
      py() && Or(() => Wi("budget"));
    });
    let r = K(null);
    St(() => {
      const T = Vs.panel;
      Vs.at, T && Yc().then(() => {
        var _a3, _b2;
        (_b2 = (_a3 = l(t)) == null ? void 0 : _a3.querySelector(`[data-stack-panel="${T}"]`)) == null ? void 0 : _b2.scrollIntoView({
          block: "nearest",
          behavior: "smooth"
        }), N(r, T, true), setTimeout(() => N(r, null), 1200);
      });
    });
    let i = K(null);
    function o(T) {
      var _a3;
      const F = Ra(T, -1) < 0, W = Ra(T, 1) < 0, $ = dt.entries.findIndex((se) => se.panel === T), ee = (se, ve, Q = false, oe) => ({
        label: se,
        action: ve,
        ...oe ? {
          about: oe
        } : {},
        ...Q ? {
          disabled: true
        } : {}
      });
      return xs({
        count: 6,
        first: 0,
        clockwise: true,
        label: jo[T].title
      }, [
        ee("Up", "up", F, "Up past the panel above"),
        ee("Close", "close", false, "Close this panel"),
        ee("Fit", "fit", ((_a3 = dt.entries[$]) == null ? void 0 : _a3.height) === void 0, "Back to its own height"),
        ee("Down", "down", W, "Down past the panel below"),
        ee("Bottom", "bottom", W, "To the bottom of the stack"),
        ee("Top", "top", F, "To the top of the stack")
      ]);
    }
    function c(T, F) {
      T.button !== 0 && T.button !== 2 || T.target.closest("button") || (T.preventDefault(), N(i, {
        id: F,
        pie: o(F),
        at: {
          x: T.clientX,
          y: T.clientY
        },
        pressed: true
      }, true));
    }
    function d(T, F) {
      if (T.key !== "Enter" && T.key !== " " || T.target !== T.currentTarget) return;
      T.preventDefault();
      const W = T.currentTarget.getBoundingClientRect();
      N(i, {
        id: F,
        pie: o(F),
        at: {
          x: W.left + W.width / 2,
          y: W.top + W.height / 2
        },
        pressed: false
      }, true);
    }
    function h(T, F) {
      var _a3;
      const W = (_a3 = l(i)) == null ? void 0 : _a3.id;
      if (N(i, null), !(!W || typeof (F == null ? void 0 : F.action) != "string")) switch (yu(), F.action) {
        case "up":
          mc(W, -1);
          break;
        case "down":
          mc(W, 1);
          break;
        case "top":
          gc(W, "top");
          break;
        case "bottom":
          gc(W, "bottom");
          break;
        case "fit":
          qo(W, null);
          break;
        case "close":
          Ys(W, false);
          break;
      }
    }
    function f() {
      N(i, null), wu();
    }
    function b(T, F) {
      var _a3;
      const W = T.currentTarget, $ = (_a3 = W.parentElement) == null ? void 0 : _a3.querySelector(".body");
      if (!$) return;
      T.preventDefault(), W.setPointerCapture(T.pointerId);
      const ee = T.clientY, se = $.getBoundingClientRect().height, ve = (oe) => qo(F, se + (oe.clientY - ee)), Q = () => {
        W.removeEventListener("pointermove", ve), W.removeEventListener("pointerup", Q);
      };
      W.addEventListener("pointermove", ve), W.addEventListener("pointerup", Q);
    }
    const w = 60;
    let g = K(false);
    function _(T) {
      const F = T.currentTarget;
      F.setPointerCapture(T.pointerId);
      const W = T.clientX, $ = dt.width, ee = (ve) => {
        const Q = $ + (W - ve.clientX);
        N(g, Q < ju - w), yc(Q);
      }, se = () => {
        F.removeEventListener("pointermove", ee), F.removeEventListener("pointerup", se), F.removeEventListener("pointercancel", se), l(g) && (N(g, false), yc($), vc(false));
      };
      F.addEventListener("pointermove", ee), F.addEventListener("pointerup", se), F.addEventListener("pointercancel", se);
    }
    var x = rw(), v = gt(x);
    {
      var k = (T) => {
        var F = nw();
        let W, $;
        var ee = L(F);
        {
          var se = (ke) => {
            var ye = Z0();
            H(ke, ye);
          };
          Re(ee, (ke) => {
            l(g) && ke(se);
          });
        }
        var ve = O(ee, 2), Q = O(ve, 2);
        Ge(Q, 21, () => dt.entries, (ke) => ke.panel, (ke, ye) => {
          var Le = ew(), Ie = L(Le, true);
          R(Le), ge(() => {
            ae(Le, "aria-pressed", l(ye).open), ce(Ie, jo[l(ye).panel].title);
          }), we("click", Le, () => Yy(l(ye).panel)), H(ke, Le);
        }), R(Q);
        var oe = O(Q, 2);
        Ge(oe, 23, () => dt.entries, (ke) => ke.panel, (ke, ye) => {
          var Le = dn(), Ie = gt(Le);
          {
            var Be = (V) => {
              const fe = te(() => jo[l(ye).panel]);
              var X = tw();
              let pe;
              var j = L(X), Se = L(j), z = L(Se, true);
              R(Se);
              var ne = O(Se, 2);
              R(j);
              var ue = O(j, 2);
              let le, Xe;
              var je = L(ue);
              Ah(je, () => l(fe).body, (De, G) => {
                G(De, {});
              }), R(ue);
              var Ke = O(ue, 2);
              R(X), ge(() => {
                pe = mt(X, 1, "panel svelte-f6d2vr", null, pe, {
                  flash: l(r) === l(ye).panel
                }), ae(X, "data-stack-panel", l(ye).panel), ae(X, "aria-label", l(fe).title), ae(j, "aria-label", `${l(fe).title ?? ""}: panel menu`), ce(z, l(fe).title), ae(ne, "aria-label", `Close ${l(fe).title ?? ""}`), le = mt(ue, 1, "body svelte-f6d2vr", null, le, {
                  sized: l(ye).height !== void 0
                }), Xe = bt(ue, "", Xe, {
                  height: l(ye).height !== void 0 ? `${l(ye).height}px` : null
                }), ae(Ke, "aria-label", `Resize ${l(fe).title ?? ""}`);
              }), we("pointerdown", j, (De) => c(De, l(ye).panel)), we("keydown", j, (De) => d(De, l(ye).panel)), we("contextmenu", j, (De) => De.preventDefault()), we("click", ne, () => Ys(l(ye).panel, false)), we("pointerdown", Ke, (De) => b(De, l(ye).panel)), we("dblclick", Ke, () => qo(l(ye).panel, null)), H(V, X);
            };
            Re(Ie, (V) => {
              l(ye).open && V(Be);
            });
          }
          H(ke, Le);
        }), R(oe), R(F), Xt(F, (ke) => N(t, ke), () => l(t)), ge(() => {
          W = mt(F, 1, "stack svelte-f6d2vr", null, W, {
            closing: l(g)
          }), ae(F, "aria-label", `${dt.name ?? ""} panels`), $ = bt(F, "", $, {
            width: `${dt.width ?? ""}px`
          });
        }), we("pointerdown", ve, _), H(T, F);
      };
      Re(v, (T) => {
        dt.shown && T(k);
      });
    }
    var M = O(v, 2), A = L(M, true);
    R(M);
    var B = O(M, 2);
    {
      var P = (T) => {
        Du(T, {
          get pie() {
            return l(i).pie;
          },
          get at() {
            return l(i).at;
          },
          get pressed() {
            return l(i).pressed;
          },
          onchoose: h,
          oncancel: f,
          onhighlight: (F, W) => mu(W)
        });
      };
      Re(B, (T) => {
        l(i) && T(P);
      });
    }
    ge(() => {
      ae(M, "aria-expanded", dt.shown), ae(M, "title", dt.shown ? "Hide the panels" : "Show the panels"), ae(M, "aria-label", dt.shown ? "Hide the panels" : "Show the panels"), ce(A, dt.shown ? "\xBB" : "\xAB");
    }), we("click", M, () => vc(!dt.shown)), H(n, x), ct();
  }
  Dt([
    "pointerdown",
    "click",
    "keydown",
    "contextmenu",
    "dblclick"
  ]);
  var sw = Z('<div class="release svelte-1dqac8y" role="status">Release to close</div>'), ow = Z('<div class="tool-group-label svelte-1dqac8y"> </div>'), aw = Z('<button type="button"><span class="tool-key svelte-1dqac8y"> </span> <span class="tool-name svelte-1dqac8y"> </span> <span class="tool-price svelte-1dqac8y"> </span></button>'), lw = Z("<!> <!>", 1), cw = Z('<nav aria-label="City tools" data-shake=""><!> <div class="resize svelte-1dqac8y" role="separator" aria-orientation="vertical" aria-label="Resize the tools" title="Drag to resize; double-click for its own width"></div> <h2 class="title svelte-1dqac8y">Tools</h2> <div class="tools svelte-1dqac8y"></div> <a class="support svelte-1dqac8y" href="https://www.patreon.com/DonHopkins" target="_blank" rel="noopener noreferrer" title="Don Hopkins on Patreon: Micropolis is free software"><span aria-hidden="true">\u{1F64F}</span> Please Support<br/>Free Software <span class="heart svelte-1dqac8y" aria-hidden="true">\u2665</span></a> <div class="info svelte-1dqac8y"><a href="/about.html" target="_blank" rel="noopener" class="svelte-1dqac8y">About</a> <a href="/license.html" target="_blank" rel="noopener" class="svelte-1dqac8y">License</a></div></nav>'), uw = Z('<button type="button" class="toggle svelte-1dqac8y" data-shake=""> </button> <!>', 1);
  function dw(n, e) {
    lt(e, true);
    function t(g) {
      wt.setActiveTool(g);
    }
    const r = 4;
    let i = K(false), o = K(null);
    function c(g) {
      var _a3;
      const _ = g.currentTarget;
      _.setPointerCapture(g.pointerId);
      const x = g.clientX, v = Zt.width, k = ((_a3 = l(o)) == null ? void 0 : _a3.getBoundingClientRect().width) ?? Ws, M = (B) => {
        const P = k + (B.clientX - x);
        N(i, P < Ws - r), Ho(P);
      }, A = () => {
        _.removeEventListener("pointermove", M), _.removeEventListener("pointerup", A), _.removeEventListener("pointercancel", A), l(i) && (N(i, false), Ho(v), oc());
      };
      _.addEventListener("pointermove", M), _.addEventListener("pointerup", A), _.addEventListener("pointercancel", A);
    }
    var d = uw(), h = gt(d), f = L(h, true);
    R(h);
    var b = O(h, 2);
    {
      var w = (g) => {
        var _ = cw();
        let x, v;
        var k = L(_);
        {
          var M = (T) => {
            var F = sw();
            H(T, F);
          };
          Re(k, (T) => {
            l(i) && T(M);
          });
        }
        var A = O(k, 2), B = O(A, 4);
        Ge(B, 21, () => Va, (T) => T.id, (T, F) => {
          var W = lw(), $ = gt(W);
          {
            var ee = (ve) => {
              var Q = ow(), oe = L(Q, true);
              R(Q), ge(() => ce(oe, l(F).label)), H(ve, Q);
            };
            Re($, (ve) => {
              l(F).label && ve(ee);
            });
          }
          var se = O($, 2);
          Ge(se, 17, () => l(F).tools, (ve) => ve.id, (ve, Q) => {
            var oe = aw();
            let ke;
            var ye = L(oe), Le = L(ye, true);
            R(ye);
            var Ie = O(ye, 2), Be = L(Ie, true);
            R(Ie);
            var V = O(Ie, 2), fe = L(V, true);
            R(V), R(oe), ge((X, pe) => {
              ke = mt(oe, 1, "tool-item svelte-1dqac8y", null, ke, {
                active: wt.activeToolId === l(Q).id
              }), oe.disabled = l(Q).disabled, ae(oe, "title", X), ce(Le, l(Q).shortcut ? `${l(Q).shortcut}:` : ""), ce(Be, l(Q).label), ce(fe, pe);
            }, [
              () => l(Q).disabled ? `${l(Q).label}: not yet` : `${l(Q).shortcut}: ${cu(l(Q))}`,
              () => qa(l(Q))
            ]), we("click", oe, () => t(l(Q).id)), H(ve, oe);
          }), H(T, W);
        }), R(B);
        var P = O(B, 2);
        wn(2), R(_), Xt(_, (T) => N(o, T), () => l(o)), ge(() => {
          x = mt(_, 1, "toolbar svelte-1dqac8y", null, x, {
            closing: l(i),
            sized: Zt.width !== null
          }), v = bt(_, "", v, {
            width: Zt.width !== null ? `${Zt.width}px` : null
          });
        }), we("pointerdown", A, c), we("dblclick", A, () => Ho(null)), we("click", P, function(...T) {
          dm == null ? void 0 : dm.apply(this, T);
        }), H(g, _);
      };
      Re(b, (g) => {
        Zt.shown && g(w);
      });
    }
    ge(() => {
      ae(h, "aria-expanded", Zt.shown), ae(h, "title", Zt.shown ? "Hide the tools (the tool pie has them all)" : "Show the tools"), ae(h, "aria-label", Zt.shown ? "Hide the tools" : "Show the tools"), ce(f, Zt.shown ? "\xAB" : "\xBB");
    }), we("click", h, function(...g) {
      oc == null ? void 0 : oc.apply(this, g);
    }), H(n, d), ct();
  }
  Dt([
    "click",
    "pointerdown",
    "dblclick"
  ]);
  var fw = Z('<span class="coords svelte-zc36ri"> </span>'), hw = Z('<div data-shake="" aria-live="polite" role="status"><button type="button" class="open svelte-zc36ri" title="Show in the side panel"><span class="message-text svelte-zc36ri"> </span> <!></button></div>');
  function pw(n, e) {
    lt(e, true);
    function t() {
      const _ = Y.messageIndex;
      _ < 0 || (Vu({
        index: _,
        important: Y.messageImportant
      }) && Tn.show(_) ? Wi("notice") : Wi("messages"));
    }
    const r = "Welcome to Micropolis.", i = te(() => Y.messageIndex >= 0 ? Ps(Y.messageIndex) : r), o = te(() => Y.messageIndex >= 0 && Y.messageX >= 0);
    var c = hw();
    let d;
    var h = L(c), f = L(h), b = L(f, true);
    R(f);
    var w = O(f, 2);
    {
      var g = (_) => {
        var x = fw(), v = L(x);
        R(x), ge(() => ce(v, `(${Y.messageX ?? ""}, ${Y.messageY ?? ""})`)), H(_, x);
      };
      Re(w, (_) => {
        l(o) && _(g);
      });
    }
    R(h), R(c), ge(() => {
      d = mt(c, 1, "message-bar svelte-zc36ri", null, d, {
        important: Y.messageImportant
      }), h.disabled = Y.messageIndex < 0, ce(b, l(i));
    }), we("click", h, t), H(n, c), ct();
  }
  Dt([
    "click"
  ]);
  const kc = [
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
  ], mw = [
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
  ], xc = (n) => kc[n - 1] ?? kc[0], Pi = (n) => mw[n - 1] ?? String(n);
  var gw = Z('<div class="zone-panel svelte-149p5rt" data-shake="" role="dialog"><div class="zone-header svelte-149p5rt"><span class="zone-title svelte-149p5rt"> </span> <span class="zone-tile svelte-149p5rt"> </span> <button type="button" class="zone-close svelte-149p5rt">Close</button></div> <dl class="zone-stats svelte-149p5rt"><div class="stat svelte-149p5rt"><dt class="svelte-149p5rt">Density</dt> <dd class="svelte-149p5rt"> </dd></div> <div class="stat svelte-149p5rt"><dt class="svelte-149p5rt">Land value</dt> <dd class="svelte-149p5rt"> </dd></div> <div class="stat svelte-149p5rt"><dt class="svelte-149p5rt">Crime</dt> <dd class="svelte-149p5rt"> </dd></div> <div class="stat svelte-149p5rt"><dt class="svelte-149p5rt">Pollution</dt> <dd class="svelte-149p5rt"> </dd></div> <div class="stat svelte-149p5rt"><dt class="svelte-149p5rt">Growth</dt> <dd class="svelte-149p5rt"> </dd></div></dl></div>');
  function vw(n, e) {
    lt(e, true);
    const t = te(() => Y.zoneStatus);
    function r() {
      Y.clearZoneStatus();
    }
    var i = dn(), o = gt(i);
    {
      var c = (d) => {
        var h = gw(), f = L(h), b = L(f), w = L(b, true);
        R(b);
        var g = O(b, 2), _ = L(g);
        R(g);
        var x = O(g, 2);
        R(f);
        var v = O(f, 2), k = L(v), M = O(L(k), 2), A = L(M, true);
        R(M), R(k);
        var B = O(k, 2), P = O(L(B), 2), T = L(P, true);
        R(P), R(B);
        var F = O(B, 2), W = O(L(F), 2), $ = L(W, true);
        R(W), R(F);
        var ee = O(F, 2), se = O(L(ee), 2), ve = L(se, true);
        R(se), R(ee);
        var Q = O(ee, 2), oe = O(L(Q), 2), ke = L(oe, true);
        R(oe), R(Q), R(v), R(h), ge((ye, Le, Ie, Be, V, fe, X) => {
          ae(h, "aria-label", `Zone query: ${ye ?? ""}`), ce(w, Le), ce(_, `Tile ${l(t).x ?? ""}, ${l(t).y ?? ""}`), ce(A, Ie), ce(T, Be), ce($, V), ce(ve, fe), ce(ke, X);
        }, [
          () => xc(l(t).tileCategory),
          () => xc(l(t).tileCategory),
          () => Pi(l(t).populationDensity),
          () => Pi(l(t).landValue),
          () => Pi(l(t).crimeRate),
          () => Pi(l(t).pollution),
          () => Pi(l(t).growthRate)
        ]), we("click", x, r), H(d, h);
      };
      Re(o, (d) => {
        l(t).visible && wt.activeToolId === "query" && d(c);
      });
    }
    H(n, i), ct();
  }
  Dt([
    "click"
  ]);
  class yw {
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
      const [h, f] = this.worldToLayer(e, t), b = Math.max(1, d / this.scale), w = b * b, g = Math.max(0, Math.floor(h - b)), _ = Math.min(this.width - 1, Math.ceil(h + b)), x = Math.max(0, Math.floor(f - b)), v = Math.min(this.height - 1, Math.ceil(f + b));
      for (let k = x; k <= v; k++) for (let M = g; M <= _; M++) {
        const A = M - h, B = k - f;
        if (A * A + B * B > w) continue;
        const P = 1 - Math.sqrt(A * A + B * B) / b, T = (k * this.width + M) * 4, F = c * P;
        this.data[T] = Math.min(255, this.data[T] + r * F), this.data[T + 1] = Math.min(255, this.data[T + 1] + i * F), this.data[T + 2] = Math.min(255, this.data[T + 2] + o * F), this.data[T + 3] = Math.min(255, this.data[T + 3] + F * 255);
      }
    }
    depositHex(e, t, r, i, o) {
      const c = ww(r);
      this.deposit(e, t, c[0], c[1], c[2], i, o);
    }
    fillFromTileGrid(e, t, r, i, o = 16, c = 16) {
      const d = bw(e, t * r);
      for (let h = 0; h < this.height; h++) for (let f = 0; f < this.width; f++) {
        const b = (f + 0.5) * this.scale / o, w = (h + 0.5) * this.scale / c, g = Math.min(t - 1, Math.max(0, Math.floor(b))), _ = Math.min(r - 1, Math.max(0, Math.floor(w))), x = e[_ * t + g] ?? 0, v = d > 0 ? x / d : 0, [k, M, A, B] = i(v), P = (h * this.width + f) * 4;
        this.data[P] = k, this.data[P + 1] = M, this.data[P + 2] = A, this.data[P + 3] = B;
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
  function ww(n) {
    const e = n.replace("#", ""), t = parseInt(e.length === 3 ? e.split("").map((r) => r + r).join("") : e, 16);
    return [
      t >> 16 & 255,
      t >> 8 & 255,
      t & 255
    ];
  }
  function bw(n, e) {
    let t = 0;
    for (let r = 0; r < e; r++) {
      const i = n[r] ?? 0;
      i > t && (t = i);
    }
    return t;
  }
  const hi = /* @__PURE__ */ new Map();
  function Sw(n, e, t, r) {
    let i = hi.get(n);
    return i || (i = {
      layer: new yw(n, {
        worldWidth: e,
        worldHeight: t,
        scale: 2,
        flow: (r == null ? void 0 : r.flow) ?? 0.4,
        fade: (r == null ? void 0 : r.fade) ?? 0.988
      }),
      blend: (r == null ? void 0 : r.blend) ?? "source-over",
      animate: r == null ? void 0 : r.animate
    }, hi.set(n, i)), i.layer;
  }
  function _w(n) {
    var _a3;
    return (_a3 = hi.get(n)) == null ? void 0 : _a3.layer;
  }
  function kw(n, e, t, r = "source-over") {
    const i = e.getCanvas(), o = t.screenToWorldPixel([
      0,
      0
    ]), c = t.screenToWorldPixel([
      t.screenWidth,
      t.screenHeight
    ]), d = Math.max(0, Math.min(o[0], c[0])), h = Math.max(0, Math.min(o[1], c[1])), f = Math.min(e.worldWidth, Math.max(o[0], c[0])), b = Math.min(e.worldHeight, Math.max(o[1], c[1])), w = Math.floor(d / e.scale), g = Math.floor(h / e.scale), _ = Math.max(1, Math.ceil((f - d) / e.scale)), x = Math.max(1, Math.ceil((b - h) / e.scale)), [v, k] = t.worldPixelToScreen([
      d,
      h
    ]), [M, A] = t.worldPixelToScreen([
      f,
      b
    ]), B = M - v, P = A - k;
    n.save(), n.globalCompositeOperation = r, n.drawImage(i, w, g, _, x, v, k, B, P), n.restore();
  }
  function xw() {
    for (const n of hi.values()) n.animate && n.layer.step();
  }
  function Tw() {
    return [
      ...hi.keys()
    ];
  }
  function Ew(n) {
    var _a3;
    return ((_a3 = hi.get(n)) == null ? void 0 : _a3.blend) ?? "source-over";
  }
  var Aw = Z('<canvas class="atmospheric-layer-canvas svelte-kh3ffg" aria-hidden="true"></canvas>');
  function Pw(n, e) {
    lt(e, true);
    let t = K(null);
    function r() {
      if (!l(t)) return;
      const c = l(t).getContext("2d");
      if (c) {
        c.clearRect(0, 0, l(t).width, l(t).height);
        for (const d of Tw()) {
          const h = _w(d);
          h && kw(c, h, e.viewport, Ew(d));
        }
      }
    }
    St(() => {
      e.viewport.panX, e.viewport.panY, e.viewport.zoom, e.viewport.screenWidth, e.viewport.screenHeight, r();
    }), St(() => {
      l(t) && (l(t).width = e.viewport.screenWidth, l(t).height = e.viewport.screenHeight, r());
    });
    var i = {
      refresh: r
    }, o = Aw();
    return Xt(o, (c) => N(t, c), () => l(t)), H(n, o), ct(i);
  }
  function Mw(n, e) {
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
      const d = Lg(e, c.type);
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
  const Tc = {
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
  }, Rw = 6, Iw = 2;
  function Qu(n, e, t, r) {
    const i = [];
    let o = e;
    const c = n.toUpperCase();
    for (const d of c) {
      const h = Tc[d] ?? Tc[" "];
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
      o += (Rw + Iw) * r;
    }
    return i;
  }
  function Zu(n, e) {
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
  const Cw = [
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
  ], Fw = "skywriting-smoke", ms = 14, Lw = 0.55, Ow = 8, Nw = 2;
  let Qn = K(false), Zn = K(960), er = K(320), ti = K(0), el = K("#ff6688"), wr = K(false), cn = K(null);
  const Ec = /* @__PURE__ */ new Set();
  function ed() {
    const n = Y.wasmModule, e = 16;
    return {
      w: ((n == null ? void 0 : n.WORLD_W) ?? 120) * e,
      h: ((n == null ? void 0 : n.WORLD_H) ?? 100) * e
    };
  }
  function Dw() {
    const { w: n, h: e } = ed();
    return Sw(Fw, n, e, {
      animate: true
    });
  }
  function Ac(n, e, t) {
    Dw().depositHex(n, e, t, Lw, Ow);
  }
  function td() {
    return N(Qn, !l(Qn)), l(Qn) && N(cn, null), l(Qn);
  }
  function Pc() {
    return l(Qn);
  }
  function Uw(n) {
    if (!l(Qn) || n.target instanceof HTMLInputElement || n.target instanceof HTMLTextAreaElement) return false;
    const e = n.key;
    return e === "ArrowLeft" ? (N(Zn, l(Zn) - ms), N(ti, Math.PI, true), N(wr, true), n.preventDefault(), true) : e === "ArrowRight" ? (N(Zn, l(Zn) + ms), N(ti, 0), N(wr, true), n.preventDefault(), true) : e === "ArrowUp" ? (N(er, l(er) - ms), N(ti, -Math.PI / 2), N(wr, true), n.preventDefault(), true) : e === "ArrowDown" ? (N(er, l(er) + ms), N(ti, Math.PI / 2), N(wr, true), n.preventDefault(), true) : e === " " ? (N(wr, true), n.preventDefault(), true) : e.length === 1 && /[a-zA-Z0-9!?.\- ]/.test(e) ? ($w(e), n.preventDefault(), true) : false;
  }
  function Bw(n) {
    return l(Qn) ? n.key === " " ? (N(wr, false), true) : [
      "ArrowLeft",
      "ArrowRight",
      "ArrowUp",
      "ArrowDown"
    ].includes(n.key) ? (N(wr, false), true) : false : false;
  }
  function $w(n) {
    const t = Qu(n, l(Zn), l(er), 12), r = Zu(t, 4);
    r.length !== 0 && N(cn, {
      text: n,
      color: l(el),
      path: r,
      index: 0
    }, true);
  }
  function nd(n, e = {}) {
    const { w: t, h: r } = ed(), i = e.pixelScale ?? 12, o = Qu(n, e.centerWorldX ?? t * 0.15, e.centerWorldY ?? r * 0.2, i), c = Zu(o, 4);
    c.length !== 0 && (N(Zn, c[0].x, true), N(er, c[0].y, true), N(cn, {
      text: n,
      color: e.color ?? l(el),
      path: c,
      index: 0
    }, true), rd());
  }
  function Ww() {
    if (xw(), l(Qn) && l(wr) && Ac(l(Zn), l(er), l(el)), l(cn)) {
      for (let n = 0; n < Nw && l(cn).index < l(cn).path.length; n++) {
        const e = l(cn).path[l(cn).index];
        l(cn).index += 1, N(Zn, e.x, true), N(er, e.y, true), N(ti, e.heading, true), Ac(e.x, e.y, l(cn).color);
      }
      l(cn).index >= l(cn).path.length && N(cn, null);
    }
    rd();
  }
  function rd() {
    const n = [];
    (l(Qn) || l(cn)) && n.push({
      id: "skywriting-airplane",
      source: "plugin",
      manifestId: "airplane",
      packId: "classic",
      frame: 2,
      worldX: l(Zn),
      worldY: l(er),
      heading: l(ti),
      zIndex: 100
    }), Ap(n);
  }
  function zw() {
    const n = Y.cityPop;
    for (const e of Cw) n >= e.pop && !Ec.has(e.pop) && (Ec.add(e.pop), nd(e.message, {
      color: e.color
    }));
  }
  var Hw = Z("<!> <!>", 1), Vw = Z('<div class="software-sprite-layer svelte-ulsoaj" aria-hidden="true"><!></div>');
  function Yw(n, e) {
    lt(e, true);
    let t = ot(e, "simulator", 3, null), r = ot(e, "draw", 3, true), i = K(null);
    const o = te($i), c = te(() => e.getViewport() ?? null);
    function d() {
      var _a3, _b2;
      const _ = ((_a3 = t()) == null ? void 0 : _a3.micropolis) ?? null;
      _ && Ep(Mw(_, "classic")), zw(), Ww(), (_b2 = l(i)) == null ? void 0 : _b2.refresh();
    }
    function h(_) {
      if (_.key === "`" || _.key === "F9") {
        const x = td();
        console.info(`Skywriting pilot: ${x ? "ON" : "OFF"} (arrows + space = smoke, type letters to paint)`), _.preventDefault();
        return;
      }
      Pc() && Uw(_);
    }
    function f(_) {
      Pc() && Bw(_);
    }
    St(() => {
      Y.cityPop, Y.mapRevision, d();
    }), St(() => {
      if (typeof requestAnimationFrame > "u") return;
      let _ = 0;
      const x = () => {
        d(), _ = requestAnimationFrame(x);
      };
      return _ = requestAnimationFrame(x), () => cancelAnimationFrame(_);
    });
    var b = Vw();
    Un("keydown", di, h), Un("keyup", di, f);
    var w = L(b);
    {
      var g = (_) => {
        var x = Hw(), v = gt(x);
        Xt(Pw(v, {
          get viewport() {
            return l(c);
          }
        }), (A) => N(i, A, true), () => l(i));
        var k = O(v, 2);
        {
          var M = (A) => {
            var B = dn(), P = gt(B);
            Ge(P, 17, () => l(o), (T) => T.id, (T, F) => {
              Ju(T, {
                get instance() {
                  return l(F);
                },
                get viewport() {
                  return l(c);
                }
              });
            }), H(A, B);
          };
          Re(k, (A) => {
            r() && A(M);
          });
        }
        H(_, x);
      };
      Re(w, (_) => {
        l(c) && _(g);
      });
    }
    R(b), H(n, b), ct();
  }
  var qw = Z("<div></div>"), jw = Z('<div class="cursor-label svelte-fhhs4o"> </div>'), Gw = Z('<div class="cursor-avatar svelte-fhhs4o" aria-hidden="true"></div>'), Xw = Z("<!> <!> <!>", 1), Kw = Z('<div class="cursor-layer-root" aria-hidden="true"></div>'), Jw = Z('<div class="cursor-layer-dev svelte-fhhs4o" aria-hidden="true"></div>'), Qw = Z("<!> <!>", 1);
  function Zw(n, e) {
    lt(e, true);
    let t = ot(e, "backend", 3, "dom"), r = ot(e, "presences", 19, () => []), i = ot(e, "dev", 3, false), o = ot(e, "domFrameRects", 19, () => ({}));
    const c = te(() => t() === "webgpu" || t() === "both"), d = te(() => t() === "dom" || t() === "svg" || t() === "both");
    St(() => {
      l(c) && e.sink && e.sink.setPresences(r());
    });
    const h = Tt(op()), f = te(() => r().filter((T) => {
      var _a3;
      return T.visible ? (((_a3 = T.representations.dom) == null ? void 0 : _a3.length) ?? 0) > 0 ? true : l(d) && T.anchorSpace === "world-tile" : false;
    }));
    function b(T) {
      var _a3;
      const F = T.playerId, W = [];
      return T.anchorSpace === "world-tile" && W.push(`editing-tool-cursor/${F}/inner/bounds`, `editing-tool-cursor/${F}/outer/bounds`), (T.anchorSpace === "screen" || ((_a3 = T.avatar) == null ? void 0 : _a3.attachTo) === "pointer") && W.push(`pointer-cursors/${F}/hotspot/point`), T.avatar && W.push(`player-avatars/${F}/icon/bounds`), W;
    }
    function w() {
      return [
        ...new Set(r().flatMap((T) => b(T)))
      ];
    }
    function g(T) {
      return T.representations.dom ?? [];
    }
    function _() {
      const T = {};
      for (const F of r()) F.visible && (F.anchorSpace === "world-tile" && F.tile && (T[`editing-tool-cursor/${F.playerId}`] = {
        toolId: F.toolId,
        tileX: F.tile.x,
        tileY: F.tile.y,
        tw: F.tile.w ?? 1,
        th: F.tile.h ?? 1,
        styleId: F.styleId,
        rimPolicy: F.rimPolicy ?? (F.local ? "fat" : "thin")
      }), F.anchorSpace === "world-pixel" && F.worldPx && (T[`world-strokes/${F.playerId}`] = {
        toolId: F.toolId,
        x: F.worldPx.x,
        y: F.worldPx.y,
        stroke: F.stroke
      }), F.screen && (T[`pointer-cursors/${F.playerId}`] = {
        x: F.screen.x,
        y: F.screen.y,
        visible: F.visible
      }), F.avatar && (T[`player-avatars/${F.playerId}`] = {
        spriteId: F.avatar.spriteId,
        attachTo: F.avatar.attachTo
      }));
      return T;
    }
    function x() {
      if (!l(c) || !e.stage) return;
      const T = _();
      Object.keys(T).length > 0 && e.stage.measureWrite({
        op: "write",
        schema_version: 1,
        patches: T
      }), e.stage.render();
      const F = w();
      if (F.length > 0) {
        const W = e.stage.measurePatch(F, h.frame);
        sp(h, W);
      }
    }
    function v(T) {
      return h.values[T];
    }
    St(() => {
      r(), e.localPointer, x();
    });
    var k = Qw(), M = gt(k);
    {
      var A = (T) => {
        var F = Kw();
        Ge(F, 21, () => l(f), (W) => W.playerId, (W, $) => {
          var ee = Xw(), se = gt(ee);
          {
            var ve = (V) => {
              const fe = te(() => o()[l($).playerId]), X = te(() => v(`editing-tool-cursor/${l($).playerId}/outer/bounds`));
              var pe = dn(), j = gt(pe);
              {
                var Se = (z) => {
                  const ne = te(() => l(fe) ?? l(X).bounds);
                  var ue = qw();
                  let le;
                  ge(() => {
                    le = mt(ue, 1, "cursor-tool-frame svelte-fhhs4o", null, le, {
                      local: l($).local
                    }), bt(ue, `left:${l(ne).x ?? ""}px; top:${l(ne).y ?? ""}px; width:${l(ne).w ?? ""}px; height:${l(ne).h ?? ""}px;`);
                  }), H(z, ue);
                };
                Re(j, (z) => {
                  var _a3;
                  (l(fe) || ((_a3 = l(X)) == null ? void 0 : _a3.bounds)) && z(Se);
                });
              }
              H(V, pe);
            }, Q = te(() => g(l($)).includes("label") || g(l($)).length === 0 && l($).anchorSpace === "world-tile");
            Re(se, (V) => {
              l(Q) && V(ve);
            });
          }
          var oe = O(se, 2);
          {
            var ke = (V) => {
              const fe = te(() => v(`editing-tool-cursor/${l($).playerId}/outer/bounds`));
              var X = dn(), pe = gt(X);
              {
                var j = (Se) => {
                  var z = jw(), ne = L(z, true);
                  R(z), ge(() => {
                    bt(z, `left:${l(fe).bounds.x ?? ""}px; top:${l(fe).bounds.y + l(fe).bounds.h}px;`), ce(ne, l($).toolId);
                  }), H(Se, z);
                };
                Re(pe, (Se) => {
                  var _a3;
                  ((_a3 = l(fe)) == null ? void 0 : _a3.bounds) && Se(j);
                });
              }
              H(V, X);
            }, ye = te(() => g(l($)).includes("label"));
            Re(oe, (V) => {
              l(ye) && V(ke);
            });
          }
          var Le = O(oe, 2);
          {
            var Ie = (V) => {
              const fe = te(() => v(`player-avatars/${l($).playerId}/icon/bounds`));
              var X = dn(), pe = gt(X);
              {
                var j = (Se) => {
                  var z = Gw();
                  ge(() => bt(z, `left:${l(fe).bounds.x ?? ""}px; top:${l(fe).bounds.y ?? ""}px; width:${l(fe).bounds.w ?? ""}px; height:${l(fe).bounds.h ?? ""}px;`)), H(Se, z);
                };
                Re(pe, (Se) => {
                  var _a3;
                  ((_a3 = l(fe)) == null ? void 0 : _a3.bounds) && Se(j);
                });
              }
              H(V, X);
            }, Be = te(() => g(l($)).includes("avatar") && l($).avatar);
            Re(Le, (V) => {
              l(Be) && V(Ie);
            });
          }
          H(W, ee);
        }), R(F), H(T, F);
      };
      Re(M, (T) => {
        l(d) && T(A);
      });
    }
    var B = O(M, 2);
    {
      var P = (T) => {
        var F = Jw();
        ge(() => bt(F, `left:${e.localPointer.x ?? ""}px; top:${e.localPointer.y ?? ""}px;`)), H(T, F);
      };
      Re(B, (T) => {
        i() && e.localPointer && !e.stage && T(P);
      });
    }
    H(n, k), ct();
  }
  const tl = Symbol.for("yaml.alias"), Ca = Symbol.for("yaml.document"), br = Symbol.for("yaml.map"), id = Symbol.for("yaml.pair"), jn = Symbol.for("yaml.scalar"), vi = Symbol.for("yaml.seq"), Pn = Symbol.for("yaml.node.type"), yi = (n) => !!n && typeof n == "object" && n[Pn] === tl, ji = (n) => !!n && typeof n == "object" && n[Pn] === Ca, Gi = (n) => !!n && typeof n == "object" && n[Pn] === br, Nt = (n) => !!n && typeof n == "object" && n[Pn] === id, _t = (n) => !!n && typeof n == "object" && n[Pn] === jn, Xi = (n) => !!n && typeof n == "object" && n[Pn] === vi;
  function Lt(n) {
    if (n && typeof n == "object") switch (n[Pn]) {
      case br:
      case vi:
        return true;
    }
    return false;
  }
  function Ot(n) {
    if (n && typeof n == "object") switch (n[Pn]) {
      case tl:
      case br:
      case jn:
      case vi:
        return true;
    }
    return false;
  }
  const sd = (n) => (_t(n) || Lt(n)) && !!n.anchor, Rr = Symbol("break visit"), eb = Symbol("skip children"), Di = Symbol("remove node");
  function wi(n, e) {
    const t = tb(e);
    ji(n) ? ni(null, n.contents, t, Object.freeze([
      n
    ])) === Di && (n.contents = null) : ni(null, n, t, Object.freeze([]));
  }
  wi.BREAK = Rr;
  wi.SKIP = eb;
  wi.REMOVE = Di;
  function ni(n, e, t, r) {
    const i = nb(n, e, t, r);
    if (Ot(i) || Nt(i)) return rb(n, r, i), ni(n, i, t, r);
    if (typeof i != "symbol") {
      if (Lt(e)) {
        r = Object.freeze(r.concat(e));
        for (let o = 0; o < e.items.length; ++o) {
          const c = ni(o, e.items[o], t, r);
          if (typeof c == "number") o = c - 1;
          else {
            if (c === Rr) return Rr;
            c === Di && (e.items.splice(o, 1), o -= 1);
          }
        }
      } else if (Nt(e)) {
        r = Object.freeze(r.concat(e));
        const o = ni("key", e.key, t, r);
        if (o === Rr) return Rr;
        o === Di && (e.key = null);
        const c = ni("value", e.value, t, r);
        if (c === Rr) return Rr;
        c === Di && (e.value = null);
      }
    }
    return i;
  }
  function tb(n) {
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
  function nb(n, e, t, r) {
    var _a3, _b2, _c2, _d2, _e;
    if (typeof t == "function") return t(n, e, r);
    if (Gi(e)) return (_a3 = t.Map) == null ? void 0 : _a3.call(t, n, e, r);
    if (Xi(e)) return (_b2 = t.Seq) == null ? void 0 : _b2.call(t, n, e, r);
    if (Nt(e)) return (_c2 = t.Pair) == null ? void 0 : _c2.call(t, n, e, r);
    if (_t(e)) return (_d2 = t.Scalar) == null ? void 0 : _d2.call(t, n, e, r);
    if (yi(e)) return (_e = t.Alias) == null ? void 0 : _e.call(t, n, e, r);
  }
  function rb(n, e, t) {
    const r = e[e.length - 1];
    if (Lt(r)) r.items[n] = t;
    else if (Nt(r)) n === "key" ? r.key = t : r.value = t;
    else if (ji(r)) r.contents = t;
    else {
      const i = yi(r) ? "alias" : "scalar";
      throw new Error(`Cannot replace node with ${i} parent`);
    }
  }
  const ib = {
    "!": "%21",
    ",": "%2C",
    "[": "%5B",
    "]": "%5D",
    "{": "%7B",
    "}": "%7D"
  }, sb = (n) => n.replace(/[!,[\]{}]/g, (e) => ib[e]);
  class tn {
    constructor(e, t) {
      this.docStart = null, this.docEnd = false, this.yaml = Object.assign({}, tn.defaultYaml, e), this.tags = Object.assign({}, tn.defaultTags, t);
    }
    clone() {
      const e = new tn(this.yaml, this.tags);
      return e.docStart = this.docStart, e;
    }
    atDocument() {
      const e = new tn(this.yaml, this.tags);
      switch (this.yaml.version) {
        case "1.1":
          this.atNextDocument = true;
          break;
        case "1.2":
          this.atNextDocument = false, this.yaml = {
            explicit: tn.defaultYaml.explicit,
            version: "1.2"
          }, this.tags = Object.assign({}, tn.defaultTags);
          break;
      }
      return e;
    }
    add(e, t) {
      this.atNextDocument && (this.yaml = {
        explicit: tn.defaultYaml.explicit,
        version: "1.1"
      }, this.tags = Object.assign({}, tn.defaultTags), this.atNextDocument = false);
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
      for (const [t, r] of Object.entries(this.tags)) if (e.startsWith(r)) return t + sb(e.substring(r.length));
      return e[0] === "!" ? e : `!<${e}>`;
    }
    toString(e) {
      const t = this.yaml.explicit ? [
        `%YAML ${this.yaml.version || "1.2"}`
      ] : [], r = Object.entries(this.tags);
      let i;
      if (e && r.length > 0 && Ot(e.contents)) {
        const o = {};
        wi(e.contents, (c, d) => {
          Ot(d) && d.tag && (o[d.tag] = true);
        }), i = Object.keys(o);
      } else i = [];
      for (const [o, c] of r) o === "!!" && c === "tag:yaml.org,2002:" || (!e || i.some((d) => d.startsWith(c))) && t.push(`%TAG ${o} ${c}`);
      return t.join(`
`);
    }
  }
  tn.defaultYaml = {
    explicit: false,
    version: "1.2"
  };
  tn.defaultTags = {
    "!!": "tag:yaml.org,2002:"
  };
  function od(n) {
    if (/[\x00-\x19\s,[\]{}]/.test(n)) {
      const t = `Anchor must not contain whitespace or control characters: ${JSON.stringify(n)}`;
      throw new Error(t);
    }
    return true;
  }
  function ad(n) {
    const e = /* @__PURE__ */ new Set();
    return wi(n, {
      Value(t, r) {
        r.anchor && e.add(r.anchor);
      }
    }), e;
  }
  function ld(n, e) {
    for (let t = 1; ; ++t) {
      const r = `${n}${t}`;
      if (!e.has(r)) return r;
    }
  }
  function ob(n, e) {
    const t = [], r = /* @__PURE__ */ new Map();
    let i = null;
    return {
      onAnchor: (o) => {
        t.push(o), i ?? (i = ad(n));
        const c = ld(e, i);
        return i.add(c), c;
      },
      setAnchors: () => {
        for (const o of t) {
          const c = r.get(o);
          if (typeof c == "object" && c.anchor && (_t(c.node) || Lt(c.node))) c.node.anchor = c.anchor;
          else {
            const d = new Error("Failed to resolve repeated object (this should not happen)");
            throw d.source = o, d;
          }
        }
      },
      sourceObjects: r
    };
  }
  function ri(n, e, t, r) {
    if (r && typeof r == "object") if (Array.isArray(r)) for (let i = 0, o = r.length; i < o; ++i) {
      const c = r[i], d = ri(n, r, String(i), c);
      d === void 0 ? delete r[i] : d !== c && (r[i] = d);
    }
    else if (r instanceof Map) for (const i of Array.from(r.keys())) {
      const o = r.get(i), c = ri(n, r, i, o);
      c === void 0 ? r.delete(i) : c !== o && r.set(i, c);
    }
    else if (r instanceof Set) for (const i of Array.from(r)) {
      const o = ri(n, r, i, i);
      o === void 0 ? r.delete(i) : o !== i && (r.delete(i), r.add(o));
    }
    else for (const [i, o] of Object.entries(r)) {
      const c = ri(n, r, i, o);
      c === void 0 ? delete r[i] : c !== o && (r[i] = c);
    }
    return n.call(e, t, r);
  }
  function An(n, e, t) {
    if (Array.isArray(n)) return n.map((r, i) => An(r, String(i), t));
    if (n && typeof n.toJSON == "function") {
      if (!t || !sd(n)) return n.toJSON(e, t);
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
  class nl {
    constructor(e) {
      Object.defineProperty(this, Pn, {
        value: e
      });
    }
    clone() {
      const e = Object.create(Object.getPrototypeOf(this), Object.getOwnPropertyDescriptors(this));
      return this.range && (e.range = this.range.slice()), e;
    }
    toJS(e, { mapAsMap: t, maxAliasCount: r, onAnchor: i, reviver: o } = {}) {
      if (!ji(e)) throw new TypeError("A document argument is required");
      const c = {
        anchors: /* @__PURE__ */ new Map(),
        doc: e,
        keep: true,
        mapAsMap: t === true,
        mapKeyWarned: false,
        maxAliasCount: typeof r == "number" ? r : 100
      }, d = An(this, "", c);
      if (typeof i == "function") for (const { count: h, res: f } of c.anchors.values()) i(f, h);
      return typeof o == "function" ? ri(o, {
        "": d
      }, "", d) : d;
    }
  }
  class rl extends nl {
    constructor(e) {
      super(tl), this.source = e, Object.defineProperty(this, "tag", {
        set() {
          throw new Error("Alias nodes cannot have tags");
        }
      });
    }
    resolve(e, t) {
      if ((t == null ? void 0 : t.maxAliasCount) === 0) throw new ReferenceError("Alias resolution is disabled");
      let r;
      (t == null ? void 0 : t.aliasResolveCache) ? r = t.aliasResolveCache : (r = [], wi(e, {
        Node: (o, c) => {
          (yi(c) || sd(c)) && r.push(c);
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
      if (d || (An(c, null, t), d = r.get(c)), (d == null ? void 0 : d.res) === void 0) {
        const h = "This should not happen: Alias anchor was not resolved?";
        throw new ReferenceError(h);
      }
      if (o >= 0 && (d.count += 1, d.aliasCount === 0 && (d.aliasCount = Ts(i, c, r)), d.count * d.aliasCount > o)) {
        const h = "Excessive alias count indicates a resource exhaustion attack";
        throw new ReferenceError(h);
      }
      return d.res;
    }
    toString(e, t, r) {
      const i = `*${this.source}`;
      if (e) {
        if (od(this.source), e.options.verifyAliasOrder && !e.anchors.has(this.source)) {
          const o = `Unresolved alias (the anchor must be set before the alias): ${this.source}`;
          throw new Error(o);
        }
        if (e.implicitKey) return `${i} `;
      }
      return i;
    }
  }
  function Ts(n, e, t) {
    if (yi(e)) {
      const r = e.resolve(n), i = t && r && t.get(r);
      return i ? i.count * i.aliasCount : 0;
    } else if (Lt(e)) {
      let r = 0;
      for (const i of e.items) {
        const o = Ts(n, i, t);
        o > r && (r = o);
      }
      return r;
    } else if (Nt(e)) {
      const r = Ts(n, e.key, t), i = Ts(n, e.value, t);
      return Math.max(r, i);
    }
    return 1;
  }
  const cd = (n) => !n || typeof n != "function" && typeof n != "object";
  class We extends nl {
    constructor(e) {
      super(jn), this.value = e;
    }
    toJSON(e, t) {
      return (t == null ? void 0 : t.keep) ? this.value : An(this.value, e, t);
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
  const ab = "tag:yaml.org,2002:";
  function lb(n, e, t) {
    if (e) {
      const r = t.filter((o) => o.tag === e), i = r.find((o) => !o.format) ?? r[0];
      if (!i) throw new Error(`Tag ${e} not found`);
      return i;
    }
    return t.find((r) => {
      var _a3;
      return ((_a3 = r.identify) == null ? void 0 : _a3.call(r, n)) && !r.format;
    });
  }
  function zi(n, e, t) {
    var _a3, _b2, _c2;
    if (ji(n) && (n = n.contents), Ot(n)) return n;
    if (Nt(n)) {
      const w = (_b2 = (_a3 = t.schema[br]).createNode) == null ? void 0 : _b2.call(_a3, t.schema, null, t);
      return w.items.push(n), w;
    }
    (n instanceof String || n instanceof Number || n instanceof Boolean || typeof BigInt < "u" && n instanceof BigInt) && (n = n.valueOf());
    const { aliasDuplicateObjects: r, onAnchor: i, onTagObj: o, schema: c, sourceObjects: d } = t;
    let h;
    if (r && n && typeof n == "object") {
      if (h = d.get(n), h) return h.anchor ?? (h.anchor = i(n)), new rl(h.anchor);
      h = {
        anchor: null,
        node: null
      }, d.set(n, h);
    }
    (e == null ? void 0 : e.startsWith("!!")) && (e = ab + e.slice(2));
    let f = lb(n, e, c.tags);
    if (!f) {
      if (n && typeof n.toJSON == "function" && (n = n.toJSON()), !n || typeof n != "object") {
        const w = new We(n);
        return h && (h.node = w), w;
      }
      f = n instanceof Map ? c[br] : Symbol.iterator in Object(n) ? c[vi] : c[br];
    }
    o && (o(f), delete t.onTagObj);
    const b = (f == null ? void 0 : f.createNode) ? f.createNode(t.schema, n, t) : typeof ((_c2 = f == null ? void 0 : f.nodeClass) == null ? void 0 : _c2.from) == "function" ? f.nodeClass.from(t.schema, n, t) : new We(n);
    return e ? b.tag = e : f.default || (b.tag = f.tag), h && (h.node = b), b;
  }
  function qs(n, e, t) {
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
    return zi(r, void 0, {
      aliasDuplicateObjects: false,
      keepUndefined: false,
      onAnchor: () => {
        throw new Error("This should not happen, please report a bug.");
      },
      schema: n,
      sourceObjects: /* @__PURE__ */ new Map()
    });
  }
  const Ii = (n) => n == null || typeof n == "object" && !!n[Symbol.iterator]().next().done;
  class ud extends nl {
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
      return e && (t.schema = e), t.items = t.items.map((r) => Ot(r) || Nt(r) ? r.clone(e) : r), this.range && (t.range = this.range.slice()), t;
    }
    addIn(e, t) {
      if (Ii(e)) this.add(t);
      else {
        const [r, ...i] = e, o = this.get(r, true);
        if (Lt(o)) o.addIn(i, t);
        else if (o === void 0 && this.schema) this.set(r, qs(this.schema, i, t));
        else throw new Error(`Expected YAML collection at ${r}. Remaining path: ${i}`);
      }
    }
    deleteIn(e) {
      const [t, ...r] = e;
      if (r.length === 0) return this.delete(t);
      const i = this.get(t, true);
      if (Lt(i)) return i.deleteIn(r);
      throw new Error(`Expected YAML collection at ${t}. Remaining path: ${r}`);
    }
    getIn(e, t) {
      const [r, ...i] = e, o = this.get(r, true);
      return i.length === 0 ? !t && _t(o) ? o.value : o : Lt(o) ? o.getIn(i, t) : void 0;
    }
    hasAllNullValues(e) {
      return this.items.every((t) => {
        if (!Nt(t)) return false;
        const r = t.value;
        return r == null || e && _t(r) && r.value == null && !r.commentBefore && !r.comment && !r.tag;
      });
    }
    hasIn(e) {
      const [t, ...r] = e;
      if (r.length === 0) return this.has(t);
      const i = this.get(t, true);
      return Lt(i) ? i.hasIn(r) : false;
    }
    setIn(e, t) {
      const [r, ...i] = e;
      if (i.length === 0) this.set(r, t);
      else {
        const o = this.get(r, true);
        if (Lt(o)) o.setIn(i, t);
        else if (o === void 0 && this.schema) this.set(r, qs(this.schema, i, t));
        else throw new Error(`Expected YAML collection at ${r}. Remaining path: ${i}`);
      }
    }
  }
  const cb = (n) => n.replace(/^(?!$)(?: $)?/gm, "#");
  function tr(n, e) {
    return /^\n+$/.test(n) ? n.substring(1) : e ? n.replace(/^(?! *$)/gm, e) : n;
  }
  const Fr = (n, e, t) => n.endsWith(`
`) ? tr(t, e) : t.includes(`
`) ? `
` + tr(t, e) : (n.endsWith(" ") ? "" : " ") + t, dd = "flow", Fa = "block", Es = "quoted";
  function no(n, e, t = "flow", { indentAtStart: r, lineWidth: i = 80, minContentWidth: o = 20, onFold: c, onOverflow: d } = {}) {
    if (!i || i < 0) return n;
    i < o && (o = 0);
    const h = Math.max(1 + o, 1 + i - e.length);
    if (n.length <= h) return n;
    const f = [], b = {};
    let w = i - e.length;
    typeof r == "number" && (r > i - Math.max(2, o) ? f.push(0) : w = i - r);
    let g, _, x = false, v = -1, k = -1, M = -1;
    t === Fa && (v = Mc(n, v, e.length), v !== -1 && (w = v + h));
    for (let B; B = n[v += 1]; ) {
      if (t === Es && B === "\\") {
        switch (k = v, n[v + 1]) {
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
      if (B === `
`) t === Fa && (v = Mc(n, v, e.length)), w = v + e.length + h, g = void 0;
      else {
        if (B === " " && _ && _ !== " " && _ !== `
` && _ !== "	") {
          const P = n[v + 1];
          P && P !== " " && P !== `
` && P !== "	" && (g = v);
        }
        if (v >= w) if (g) f.push(g), w = g + h, g = void 0;
        else if (t === Es) {
          for (; _ === " " || _ === "	"; ) _ = B, B = n[v += 1], x = true;
          const P = v > M + 1 ? v - 2 : k - 1;
          if (b[P]) return n;
          f.push(P), b[P] = true, w = P + h, g = void 0;
        } else x = true;
      }
      _ = B;
    }
    if (x && d && d(), f.length === 0) return n;
    c && c();
    let A = n.slice(0, f[0]);
    for (let B = 0; B < f.length; ++B) {
      const P = f[B], T = f[B + 1] || n.length;
      P === 0 ? A = `
${e}${n.slice(0, T)}` : (t === Es && b[P] && (A += `${n[P]}\\`), A += `
${e}${n.slice(P + 1, T)}`);
    }
    return A;
  }
  function Mc(n, e, t) {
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
  const ro = (n, e) => ({
    indentAtStart: e ? n.indent.length : n.indentAtStart,
    lineWidth: n.options.lineWidth,
    minContentWidth: n.options.minContentWidth
  }), io = (n) => /^(%|---|\.\.\.)/m.test(n);
  function ub(n, e, t) {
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
  function Ui(n, e) {
    const t = JSON.stringify(n);
    if (e.options.doubleQuotedAsJSON) return t;
    const { implicitKey: r } = e, i = e.options.doubleQuotedMinMultiLineLength, o = e.indent || (io(n) ? "  " : "");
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
    return c = d ? c + t.slice(d) : t, r ? c : no(c, o, Es, ro(e, false));
  }
  function La(n, e) {
    if (e.options.singleQuote === false || e.implicitKey && n.includes(`
`) || /[ \t]\n|\n[ \t]/.test(n)) return Ui(n, e);
    const t = e.indent || (io(n) ? "  " : ""), r = "'" + n.replace(/'/g, "''").replace(/\n+/g, `$&
${t}`) + "'";
    return e.implicitKey ? r : no(r, t, dd, ro(e, false));
  }
  function ii(n, e) {
    const { singleQuote: t } = e.options;
    let r;
    if (t === false) r = Ui;
    else {
      const i = n.includes('"'), o = n.includes("'");
      i && !o ? r = La : o && !i ? r = Ui : r = t ? La : Ui;
    }
    return r(n, e);
  }
  let Oa;
  try {
    Oa = new RegExp(`(^|(?<!
))
+(?!
|$)`, "g");
  } catch {
    Oa = /\n+(?!\n|$)/g;
  }
  function As({ comment: n, type: e, value: t }, r, i, o) {
    const { blockQuote: c, commentString: d, lineWidth: h } = r.options;
    if (!c || /\n[\t ]+$/.test(t)) return ii(t, r);
    const f = r.indent || (r.forceBlockIndent || io(t) ? "  " : ""), b = c === "literal" ? true : c === "folded" || e === We.BLOCK_FOLDED ? false : e === We.BLOCK_LITERAL ? true : !ub(t, h, f.length);
    if (!t) return b ? `|
` : `>
`;
    let w, g;
    for (g = t.length; g > 0; --g) {
      const T = t[g - 1];
      if (T !== `
` && T !== "	" && T !== " ") break;
    }
    let _ = t.substring(g);
    const x = _.indexOf(`
`);
    x === -1 ? w = "-" : t === _ || x !== _.length - 1 ? (w = "+", o && o()) : w = "", _ && (t = t.slice(0, -_.length), _[_.length - 1] === `
` && (_ = _.slice(0, -1)), _ = _.replace(Oa, `$&${f}`));
    let v = false, k, M = -1;
    for (k = 0; k < t.length; ++k) {
      const T = t[k];
      if (T === " ") v = true;
      else if (T === `
`) M = k;
      else break;
    }
    let A = t.substring(0, M < k ? M + 1 : k);
    A && (t = t.substring(A.length), A = A.replace(/\n+/g, `$&${f}`));
    let P = (v ? f ? "2" : "1" : "") + w;
    if (n && (P += " " + d(n.replace(/ ?[\r\n]+/g, " ")), i && i()), !b) {
      const T = t.replace(/\n+/g, `
$&`).replace(/(?:^|\n)([\t ].*)(?:([\n\t ]*)\n(?![\n\t ]))?/g, "$1$2").replace(/\n+/g, `$&${f}`);
      let F = false;
      const W = ro(r, true);
      c !== "folded" && e !== We.BLOCK_FOLDED && (W.onOverflow = () => {
        F = true;
      });
      const $ = no(`${A}${T}${_}`, f, Fa, W);
      if (!F) return `>${P}
${f}${$}`;
    }
    return t = t.replace(/\n+/g, `$&${f}`), `|${P}
${f}${A}${t}${_}`;
  }
  function db(n, e, t, r) {
    const { type: i, value: o } = n, { actualString: c, implicitKey: d, indent: h, indentStep: f, inFlow: b } = e;
    if (d && o.includes(`
`) || b && /[[\]{},]/.test(o)) return ii(o, e);
    if (/^[\n\t ,[\]{}#&*!|>'"%@`]|^[?-]$|^[?-][ \t]|[\n:][ \t]|[ \t]\n|[\n\t ]#|[\n\t :]$/.test(o)) return d || b || !o.includes(`
`) ? ii(o, e) : As(n, e, t, r);
    if (!d && !b && i !== We.PLAIN && o.includes(`
`)) return As(n, e, t, r);
    if (io(o)) {
      if (h === "") return e.forceBlockIndent = true, As(n, e, t, r);
      if (d && h === f) return ii(o, e);
    }
    const w = o.replace(/\n+/g, `$&
${h}`);
    if (c) {
      const g = (v) => {
        var _a3;
        return v.default && v.tag !== "tag:yaml.org,2002:str" && ((_a3 = v.test) == null ? void 0 : _a3.test(w));
      }, { compat: _, tags: x } = e.doc.schema;
      if (x.some(g) || (_ == null ? void 0 : _.some(g))) return ii(o, e);
    }
    return d ? w : no(w, h, dd, ro(e, false));
  }
  function il(n, e, t, r) {
    const { implicitKey: i, inFlow: o } = e, c = typeof n.value == "string" ? n : Object.assign({}, n, {
      value: String(n.value)
    });
    let { type: d } = n;
    d !== We.QUOTE_DOUBLE && /[\x00-\x08\x0b-\x1f\x7f-\x9f\u{D800}-\u{DFFF}]/u.test(c.value) && (d = We.QUOTE_DOUBLE);
    const h = (b) => {
      switch (b) {
        case We.BLOCK_FOLDED:
        case We.BLOCK_LITERAL:
          return i || o ? ii(c.value, e) : As(c, e, t, r);
        case We.QUOTE_DOUBLE:
          return Ui(c.value, e);
        case We.QUOTE_SINGLE:
          return La(c.value, e);
        case We.PLAIN:
          return db(c, e, t, r);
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
  function fd(n, e) {
    const t = Object.assign({
      blockQuote: true,
      commentString: cb,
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
  function fb(n, e) {
    var _a3;
    if (e.tag) {
      const i = n.filter((o) => o.tag === e.tag);
      if (i.length > 0) return i.find((o) => o.format === e.format) ?? i[0];
    }
    let t, r;
    if (_t(e)) {
      r = e.value;
      let i = n.filter((o) => {
        var _a4;
        return (_a4 = o.identify) == null ? void 0 : _a4.call(o, r);
      });
      if (i.length > 1) {
        const o = i.filter((c) => c.test);
        o.length > 0 && (i = o);
      }
      t = i.find((o) => o.format === e.format) ?? i.find((o) => !o.format);
    } else r = e, t = n.find((i) => i.nodeClass && r instanceof i.nodeClass);
    if (!t) {
      const i = ((_a3 = r == null ? void 0 : r.constructor) == null ? void 0 : _a3.name) ?? (r === null ? "null" : typeof r);
      throw new Error(`Tag not resolved for ${i} value`);
    }
    return t;
  }
  function hb(n, e, { anchors: t, doc: r }) {
    if (!r.directives) return "";
    const i = [], o = (_t(n) || Lt(n)) && n.anchor;
    o && od(o) && (t.add(o), i.push(`&${o}`));
    const c = n.tag ?? (e.default ? null : e.tag);
    return c && i.push(r.directives.tagString(c)), i.join(" ");
  }
  function pi(n, e, t, r) {
    var _a3;
    if (Nt(n)) return n.toString(e, t, r);
    if (yi(n)) {
      if (e.doc.directives) return n.toString(e);
      if ((_a3 = e.resolvedAliases) == null ? void 0 : _a3.has(n)) throw new TypeError("Cannot stringify circular structure without alias nodes");
      e.resolvedAliases ? e.resolvedAliases.add(n) : e.resolvedAliases = /* @__PURE__ */ new Set([
        n
      ]), n = n.resolve(e.doc);
    }
    let i;
    const o = Ot(n) ? n : e.doc.createNode(n, {
      onTagObj: (h) => i = h
    });
    i ?? (i = fb(e.doc.schema.tags, o));
    const c = hb(o, i, e);
    c.length > 0 && (e.indentAtStart = (e.indentAtStart ?? 0) + c.length + 1);
    const d = typeof i.stringify == "function" ? i.stringify(o, e, t, r) : _t(o) ? il(o, e, t, r) : o.toString(e, t, r);
    return c ? _t(o) || d[0] === "{" || d[0] === "[" ? `${c} ${d}` : `${c}
${e.indent}${d}` : d;
  }
  function pb({ key: n, value: e }, t, r, i) {
    const { allNullValues: o, doc: c, indent: d, indentStep: h, options: { commentString: f, indentSeq: b, simpleKeys: w } } = t;
    let g = Ot(n) && n.comment || null;
    if (w) {
      if (g) throw new Error("With simple keys, key nodes cannot have comments");
      if (Lt(n) || !Ot(n) && typeof n == "object") {
        const W = "With simple keys, collection cannot be used as a key value";
        throw new Error(W);
      }
    }
    let _ = !w && (!n || g && e == null && !t.inFlow || Lt(n) || (_t(n) ? n.type === We.BLOCK_FOLDED || n.type === We.BLOCK_LITERAL : typeof n == "object"));
    t = Object.assign({}, t, {
      allNullValues: false,
      implicitKey: !_ && (w || !o),
      indent: d + h
    });
    let x = false, v = false, k = pi(n, t, () => x = true, () => v = true);
    if (!_ && !t.inFlow && k.length > 1024) {
      if (w) throw new Error("With simple keys, single line scalar must not span more than 1024 characters");
      _ = true;
    }
    if (t.inFlow) {
      if (o || e == null) return x && r && r(), k === "" ? "?" : _ ? `? ${k}` : k;
    } else if (o && !w || e == null && _) return k = `? ${k}`, g && !x ? k += Fr(k, t.indent, f(g)) : v && i && i(), k;
    x && (g = null), _ ? (g && (k += Fr(k, t.indent, f(g))), k = `? ${k}
${d}:`) : (k = `${k}:`, g && (k += Fr(k, t.indent, f(g))));
    let M, A, B;
    Ot(e) ? (M = !!e.spaceBefore, A = e.commentBefore, B = e.comment) : (M = false, A = null, B = null, e && typeof e == "object" && (e = c.createNode(e))), t.implicitKey = false, !_ && !g && _t(e) && (t.indentAtStart = k.length + 1), v = false, !b && h.length >= 2 && !t.inFlow && !_ && Xi(e) && !e.flow && !e.tag && !e.anchor && (t.indent = t.indent.substring(2));
    let P = false;
    const T = pi(e, t, () => P = true, () => v = true);
    let F = " ";
    if (g || M || A) {
      if (F = M ? `
` : "", A) {
        const W = f(A);
        F += `
${tr(W, t.indent)}`;
      }
      T === "" && !t.inFlow ? F === `
` && B && (F = `

`) : F += `
${t.indent}`;
    } else if (!_ && Lt(e)) {
      const W = T[0], $ = T.indexOf(`
`), ee = $ !== -1, se = t.inFlow ?? e.flow ?? e.items.length === 0;
      if (ee || !se) {
        let ve = false;
        if (ee && (W === "&" || W === "!")) {
          let Q = T.indexOf(" ");
          W === "&" && Q !== -1 && Q < $ && T[Q + 1] === "!" && (Q = T.indexOf(" ", Q + 1)), (Q === -1 || $ < Q) && (ve = true);
        }
        ve || (F = `
${t.indent}`);
      }
    } else (T === "" || T[0] === `
`) && (F = "");
    return k += F + T, t.inFlow ? P && r && r() : B && !P ? k += Fr(k, t.indent, f(B)) : v && i && i(), k;
  }
  function hd(n, e) {
    (n === "debug" || n === "warn") && console.warn(e);
  }
  const gs = "<<", ir = {
    identify: (n) => n === gs || typeof n == "symbol" && n.description === gs,
    default: "key",
    tag: "tag:yaml.org,2002:merge",
    test: /^<<$/,
    resolve: () => Object.assign(new We(Symbol(gs)), {
      addToJSMap: pd
    }),
    stringify: () => gs
  }, mb = (n, e) => (ir.identify(e) || _t(e) && (!e.type || e.type === We.PLAIN) && ir.identify(e.value)) && (n == null ? void 0 : n.doc.schema.tags.some((t) => t.tag === ir.tag && t.default));
  function pd(n, e, t) {
    const r = md(n, t);
    if (Xi(r)) for (const i of r.items) Go(n, e, i);
    else if (Array.isArray(r)) for (const i of r) Go(n, e, i);
    else Go(n, e, r);
  }
  function Go(n, e, t) {
    const r = md(n, t);
    if (!Gi(r)) throw new Error("Merge sources must be maps or map aliases");
    const i = r.toJSON(null, n, Map);
    for (const [o, c] of i) e instanceof Map ? e.has(o) || e.set(o, c) : e instanceof Set ? e.add(o) : Object.prototype.hasOwnProperty.call(e, o) || Object.defineProperty(e, o, {
      value: c,
      writable: true,
      enumerable: true,
      configurable: true
    });
    return e;
  }
  function md(n, e) {
    return n && yi(e) ? e.resolve(n.doc, n) : e;
  }
  function gd(n, e, { key: t, value: r }) {
    if (Ot(t) && t.addToJSMap) t.addToJSMap(n, e, r);
    else if (mb(n, t)) pd(n, e, r);
    else {
      const i = An(t, "", n);
      if (e instanceof Map) e.set(i, An(r, i, n));
      else if (e instanceof Set) e.add(i);
      else {
        const o = gb(t, i, n), c = An(r, o, n);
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
  function gb(n, e, t) {
    if (e === null) return "";
    if (typeof e != "object") return String(e);
    if (Ot(n) && (t == null ? void 0 : t.doc)) {
      const r = fd(t.doc, {});
      r.anchors = /* @__PURE__ */ new Set();
      for (const o of t.anchors.keys()) r.anchors.add(o.anchor);
      r.inFlow = true, r.inStringifyKey = true;
      const i = n.toString(r);
      if (!t.mapKeyWarned) {
        let o = JSON.stringify(i);
        o.length > 40 && (o = o.substring(0, 36) + '..."'), hd(t.doc.options.logLevel, `Keys with collection values will be stringified due to JS Object restrictions: ${o}. Set mapAsMap: true to use object keys.`), t.mapKeyWarned = true;
      }
      return i;
    }
    return JSON.stringify(e);
  }
  function sl(n, e, t) {
    const r = zi(n, void 0, t), i = zi(e, void 0, t);
    return new nn(r, i);
  }
  class nn {
    constructor(e, t = null) {
      Object.defineProperty(this, Pn, {
        value: id
      }), this.key = e, this.value = t;
    }
    clone(e) {
      let { key: t, value: r } = this;
      return Ot(t) && (t = t.clone(e)), Ot(r) && (r = r.clone(e)), new nn(t, r);
    }
    toJSON(e, t) {
      const r = (t == null ? void 0 : t.mapAsMap) ? /* @__PURE__ */ new Map() : {};
      return gd(t, r, this);
    }
    toString(e, t, r) {
      return (e == null ? void 0 : e.doc) ? pb(this, e, t, r) : JSON.stringify(this);
    }
  }
  function vd(n, e, t) {
    return (e.inFlow ?? n.flow ? yb : vb)(n, e, t);
  }
  function vb({ comment: n, items: e }, t, { blockItemPrefix: r, flowChars: i, itemIndent: o, onChompKeep: c, onComment: d }) {
    const { indent: h, options: { commentString: f } } = t, b = Object.assign({}, t, {
      indent: o,
      type: null
    });
    let w = false;
    const g = [];
    for (let x = 0; x < e.length; ++x) {
      const v = e[x];
      let k = null;
      if (Ot(v)) !w && v.spaceBefore && g.push(""), js(t, g, v.commentBefore, w), v.comment && (k = v.comment);
      else if (Nt(v)) {
        const A = Ot(v.key) ? v.key : null;
        A && (!w && A.spaceBefore && g.push(""), js(t, g, A.commentBefore, w));
      }
      w = false;
      let M = pi(v, b, () => k = null, () => w = true);
      k && (M += Fr(M, o, f(k))), w && k && (w = false), g.push(r + M);
    }
    let _;
    if (g.length === 0) _ = i.start + i.end;
    else {
      _ = g[0];
      for (let x = 1; x < g.length; ++x) {
        const v = g[x];
        _ += v ? `
${h}${v}` : `
`;
      }
    }
    return n ? (_ += `
` + tr(f(n), h), d && d()) : w && c && c(), _;
  }
  function yb({ items: n }, e, { flowChars: t, itemIndent: r }) {
    const { indent: i, indentStep: o, flowCollectionPadding: c, options: { commentString: d } } = e;
    r += o;
    const h = Object.assign({}, e, {
      indent: r,
      inFlow: true,
      type: null
    });
    let f = false, b = 0;
    const w = [];
    for (let x = 0; x < n.length; ++x) {
      const v = n[x];
      let k = null;
      if (Ot(v)) v.spaceBefore && w.push(""), js(e, w, v.commentBefore, false), v.comment && (k = v.comment);
      else if (Nt(v)) {
        const A = Ot(v.key) ? v.key : null;
        A && (A.spaceBefore && w.push(""), js(e, w, A.commentBefore, false), A.comment && (f = true));
        const B = Ot(v.value) ? v.value : null;
        B ? (B.comment && (k = B.comment), B.commentBefore && (f = true)) : v.value == null && (A == null ? void 0 : A.comment) && (k = A.comment);
      }
      k && (f = true);
      let M = pi(v, h, () => k = null);
      f || (f = w.length > b || M.includes(`
`)), x < n.length - 1 ? M += "," : e.options.trailingComma && (e.options.lineWidth > 0 && (f || (f = w.reduce((A, B) => A + B.length + 2, 2) + (M.length + 2) > e.options.lineWidth)), f && (M += ",")), k && (M += Fr(M, r, d(k))), w.push(M), b = w.length;
    }
    const { start: g, end: _ } = t;
    if (w.length === 0) return g + _;
    if (!f) {
      const x = w.reduce((v, k) => v + k.length + 2, 2);
      f = e.options.lineWidth > 0 && x > e.options.lineWidth;
    }
    if (f) {
      let x = g;
      for (const v of w) x += v ? `
${o}${i}${v}` : `
`;
      return `${x}
${i}${_}`;
    } else return `${g}${c}${w.join(" ")}${c}${_}`;
  }
  function js({ indent: n, options: { commentString: e } }, t, r, i) {
    if (r && i && (r = r.replace(/^\n+/, "")), r) {
      const o = tr(e(r), n);
      t.push(o.trimStart());
    }
  }
  function Lr(n, e) {
    const t = _t(e) ? e.value : e;
    for (const r of n) if (Nt(r) && (r.key === e || r.key === t || _t(r.key) && r.key.value === t)) return r;
  }
  class En extends ud {
    static get tagName() {
      return "tag:yaml.org,2002:map";
    }
    constructor(e) {
      super(br, e), this.items = [];
    }
    static from(e, t, r) {
      const { keepUndefined: i, replacer: o } = r, c = new this(e), d = (h, f) => {
        if (typeof o == "function") f = o.call(t, h, f);
        else if (Array.isArray(o) && !o.includes(h)) return;
        (f !== void 0 || i) && c.items.push(sl(h, f, r));
      };
      if (t instanceof Map) for (const [h, f] of t) d(h, f);
      else if (t && typeof t == "object") for (const h of Object.keys(t)) d(h, t[h]);
      return typeof e.sortMapEntries == "function" && c.items.sort(e.sortMapEntries), c;
    }
    add(e, t) {
      var _a3;
      let r;
      Nt(e) ? r = e : !e || typeof e != "object" || !("key" in e) ? r = new nn(e, e == null ? void 0 : e.value) : r = new nn(e.key, e.value);
      const i = Lr(this.items, r.key), o = (_a3 = this.schema) == null ? void 0 : _a3.sortMapEntries;
      if (i) {
        if (!t) throw new Error(`Key ${r.key} already set`);
        _t(i.value) && cd(r.value) ? i.value.value = r.value : i.value = r.value;
      } else if (o) {
        const c = this.items.findIndex((d) => o(r, d) < 0);
        c === -1 ? this.items.push(r) : this.items.splice(c, 0, r);
      } else this.items.push(r);
    }
    delete(e) {
      const t = Lr(this.items, e);
      return t ? this.items.splice(this.items.indexOf(t), 1).length > 0 : false;
    }
    get(e, t) {
      var _a3;
      const i = (_a3 = Lr(this.items, e)) == null ? void 0 : _a3.value;
      return (!t && _t(i) ? i.value : i) ?? void 0;
    }
    has(e) {
      return !!Lr(this.items, e);
    }
    set(e, t) {
      this.add(new nn(e, t), true);
    }
    toJSON(e, t, r) {
      const i = r ? new r() : (t == null ? void 0 : t.mapAsMap) ? /* @__PURE__ */ new Map() : {};
      (t == null ? void 0 : t.onCreate) && t.onCreate(i);
      for (const o of this.items) gd(t, i, o);
      return i;
    }
    toString(e, t, r) {
      if (!e) return JSON.stringify(this);
      for (const i of this.items) if (!Nt(i)) throw new Error(`Map items must all be pairs; found ${JSON.stringify(i)} instead`);
      return !e.allNullValues && this.hasAllNullValues(false) && (e = Object.assign({}, e, {
        allNullValues: true
      })), vd(this, e, {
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
  const bi = {
    collection: "map",
    default: true,
    nodeClass: En,
    tag: "tag:yaml.org,2002:map",
    resolve(n, e) {
      return Gi(n) || e("Expected a mapping for this tag"), n;
    },
    createNode: (n, e, t) => En.from(n, e, t)
  };
  class Br extends ud {
    static get tagName() {
      return "tag:yaml.org,2002:seq";
    }
    constructor(e) {
      super(vi, e), this.items = [];
    }
    add(e) {
      this.items.push(e);
    }
    delete(e) {
      const t = vs(e);
      return typeof t != "number" ? false : this.items.splice(t, 1).length > 0;
    }
    get(e, t) {
      const r = vs(e);
      if (typeof r != "number") return;
      const i = this.items[r];
      return !t && _t(i) ? i.value : i;
    }
    has(e) {
      const t = vs(e);
      return typeof t == "number" && t < this.items.length;
    }
    set(e, t) {
      const r = vs(e);
      if (typeof r != "number") throw new Error(`Expected a valid index, not ${e}.`);
      const i = this.items[r];
      _t(i) && cd(t) ? i.value = t : this.items[r] = t;
    }
    toJSON(e, t) {
      const r = [];
      (t == null ? void 0 : t.onCreate) && t.onCreate(r);
      let i = 0;
      for (const o of this.items) r.push(An(o, String(i++), t));
      return r;
    }
    toString(e, t, r) {
      return e ? vd(this, e, {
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
          o.items.push(zi(d, void 0, r));
        }
      }
      return o;
    }
  }
  function vs(n) {
    let e = _t(n) ? n.value : n;
    return e && typeof e == "string" && (e = Number(e)), typeof e == "number" && Number.isInteger(e) && e >= 0 ? e : null;
  }
  const Si = {
    collection: "seq",
    default: true,
    nodeClass: Br,
    tag: "tag:yaml.org,2002:seq",
    resolve(n, e) {
      return Xi(n) || e("Expected a sequence for this tag"), n;
    },
    createNode: (n, e, t) => Br.from(n, e, t)
  }, so = {
    identify: (n) => typeof n == "string",
    default: true,
    tag: "tag:yaml.org,2002:str",
    resolve: (n) => n,
    stringify(n, e, t, r) {
      return e = Object.assign({
        actualString: true
      }, e), il(n, e, t, r);
    }
  }, oo = {
    identify: (n) => n == null,
    createNode: () => new We(null),
    default: true,
    tag: "tag:yaml.org,2002:null",
    test: /^(?:~|[Nn]ull|NULL)?$/,
    resolve: () => new We(null),
    stringify: ({ source: n }, e) => typeof n == "string" && oo.test.test(n) ? n : e.options.nullStr
  }, ol = {
    identify: (n) => typeof n == "boolean",
    default: true,
    tag: "tag:yaml.org,2002:bool",
    test: /^(?:[Tt]rue|TRUE|[Ff]alse|FALSE)$/,
    resolve: (n) => new We(n[0] === "t" || n[0] === "T"),
    stringify({ source: n, value: e }, t) {
      if (n && ol.test.test(n)) {
        const r = n[0] === "t" || n[0] === "T";
        if (e === r) return n;
      }
      return e ? t.options.trueStr : t.options.falseStr;
    }
  };
  function Wn({ format: n, minFractionDigits: e, tag: t, value: r }) {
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
  const yd = {
    identify: (n) => typeof n == "number",
    default: true,
    tag: "tag:yaml.org,2002:float",
    test: /^(?:[-+]?\.(?:inf|Inf|INF)|\.nan|\.NaN|\.NAN)$/,
    resolve: (n) => n.slice(-3).toLowerCase() === "nan" ? NaN : n[0] === "-" ? Number.NEGATIVE_INFINITY : Number.POSITIVE_INFINITY,
    stringify: Wn
  }, wd = {
    identify: (n) => typeof n == "number",
    default: true,
    tag: "tag:yaml.org,2002:float",
    format: "EXP",
    test: /^[-+]?(?:\.[0-9]+|[0-9]+(?:\.[0-9]*)?)[eE][-+]?[0-9]+$/,
    resolve: (n) => parseFloat(n),
    stringify(n) {
      const e = Number(n.value);
      return isFinite(e) ? e.toExponential() : Wn(n);
    }
  }, bd = {
    identify: (n) => typeof n == "number",
    default: true,
    tag: "tag:yaml.org,2002:float",
    test: /^[-+]?(?:\.[0-9]+|[0-9]+\.[0-9]*)$/,
    resolve(n) {
      const e = new We(parseFloat(n)), t = n.indexOf(".");
      return t !== -1 && n[n.length - 1] === "0" && (e.minFractionDigits = n.length - t - 1), e;
    },
    stringify: Wn
  }, ao = (n) => typeof n == "bigint" || Number.isInteger(n), al = (n, e, t, { intAsBigInt: r }) => r ? BigInt(n) : parseInt(n.substring(e), t);
  function Sd(n, e, t) {
    const { value: r } = n;
    return ao(r) && r >= 0 ? t + r.toString(e) : Wn(n);
  }
  const _d = {
    identify: (n) => ao(n) && n >= 0,
    default: true,
    tag: "tag:yaml.org,2002:int",
    format: "OCT",
    test: /^0o[0-7]+$/,
    resolve: (n, e, t) => al(n, 2, 8, t),
    stringify: (n) => Sd(n, 8, "0o")
  }, kd = {
    identify: ao,
    default: true,
    tag: "tag:yaml.org,2002:int",
    test: /^[-+]?[0-9]+$/,
    resolve: (n, e, t) => al(n, 0, 10, t),
    stringify: Wn
  }, xd = {
    identify: (n) => ao(n) && n >= 0,
    default: true,
    tag: "tag:yaml.org,2002:int",
    format: "HEX",
    test: /^0x[0-9a-fA-F]+$/,
    resolve: (n, e, t) => al(n, 2, 16, t),
    stringify: (n) => Sd(n, 16, "0x")
  }, wb = [
    bi,
    Si,
    so,
    oo,
    ol,
    _d,
    kd,
    xd,
    yd,
    wd,
    bd
  ];
  function Rc(n) {
    return typeof n == "bigint" || Number.isInteger(n);
  }
  const ys = ({ value: n }) => JSON.stringify(n), bb = [
    {
      identify: (n) => typeof n == "string",
      default: true,
      tag: "tag:yaml.org,2002:str",
      resolve: (n) => n,
      stringify: ys
    },
    {
      identify: (n) => n == null,
      createNode: () => new We(null),
      default: true,
      tag: "tag:yaml.org,2002:null",
      test: /^null$/,
      resolve: () => null,
      stringify: ys
    },
    {
      identify: (n) => typeof n == "boolean",
      default: true,
      tag: "tag:yaml.org,2002:bool",
      test: /^true$|^false$/,
      resolve: (n) => n === "true",
      stringify: ys
    },
    {
      identify: Rc,
      default: true,
      tag: "tag:yaml.org,2002:int",
      test: /^-?(?:0|[1-9][0-9]*)$/,
      resolve: (n, e, { intAsBigInt: t }) => t ? BigInt(n) : parseInt(n, 10),
      stringify: ({ value: n }) => Rc(n) ? n.toString() : JSON.stringify(n)
    },
    {
      identify: (n) => typeof n == "number",
      default: true,
      tag: "tag:yaml.org,2002:float",
      test: /^-?(?:0|[1-9][0-9]*)(?:\.[0-9]*)?(?:[eE][-+]?[0-9]+)?$/,
      resolve: (n) => parseFloat(n),
      stringify: ys
    }
  ], Sb = {
    default: true,
    tag: "",
    test: /^/,
    resolve(n, e) {
      return e(`Unresolved plain scalar ${JSON.stringify(n)}`), n;
    }
  }, _b = [
    bi,
    Si
  ].concat(bb, Sb), ll = {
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
        for (let w = 0, g = 0; w < f; ++w, g += h) b[w] = d.substr(g, h);
        d = b.join(e === We.BLOCK_LITERAL ? `
` : " ");
      }
      return il({
        comment: n,
        type: e,
        value: d
      }, r, i, o);
    }
  };
  function Td(n, e) {
    if (Xi(n)) for (let t = 0; t < n.items.length; ++t) {
      let r = n.items[t];
      if (!Nt(r)) {
        if (Gi(r)) {
          r.items.length > 1 && e("Each pair must have its own sequence indicator");
          const i = r.items[0] || new nn(new We(null));
          if (r.commentBefore && (i.key.commentBefore = i.key.commentBefore ? `${r.commentBefore}
${i.key.commentBefore}` : r.commentBefore), r.comment) {
            const o = i.value ?? i.key;
            o.comment = o.comment ? `${r.comment}
${o.comment}` : r.comment;
          }
          r = i;
        }
        n.items[t] = Nt(r) ? r : new nn(r);
      }
    }
    else e("Expected a sequence for this tag");
    return n;
  }
  function Ed(n, e, t) {
    const { replacer: r } = t, i = new Br(n);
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
      i.items.push(sl(d, h, t));
    }
    return i;
  }
  const cl = {
    collection: "seq",
    default: false,
    tag: "tag:yaml.org,2002:pairs",
    resolve: Td,
    createNode: Ed
  };
  class ci extends Br {
    constructor() {
      super(), this.add = En.prototype.add.bind(this), this.delete = En.prototype.delete.bind(this), this.get = En.prototype.get.bind(this), this.has = En.prototype.has.bind(this), this.set = En.prototype.set.bind(this), this.tag = ci.tag;
    }
    toJSON(e, t) {
      if (!t) return super.toJSON(e);
      const r = /* @__PURE__ */ new Map();
      (t == null ? void 0 : t.onCreate) && t.onCreate(r);
      for (const i of this.items) {
        let o, c;
        if (Nt(i) ? (o = An(i.key, "", t), c = An(i.value, o, t)) : o = An(i, "", t), r.has(o)) throw new Error("Ordered maps must not include duplicate keys");
        r.set(o, c);
      }
      return r;
    }
    static from(e, t, r) {
      const i = Ed(e, t, r), o = new this();
      return o.items = i.items, o;
    }
  }
  ci.tag = "tag:yaml.org,2002:omap";
  const ul = {
    collection: "seq",
    identify: (n) => n instanceof Map,
    nodeClass: ci,
    default: false,
    tag: "tag:yaml.org,2002:omap",
    resolve(n, e) {
      const t = Td(n, e), r = [];
      for (const { key: i } of t.items) _t(i) && (r.includes(i.value) ? e(`Ordered maps must not include duplicate keys: ${i.value}`) : r.push(i.value));
      return Object.assign(new ci(), t);
    },
    createNode: (n, e, t) => ci.from(n, e, t)
  };
  function Ad({ value: n, source: e }, t) {
    return e && (n ? Pd : Md).test.test(e) ? e : n ? t.options.trueStr : t.options.falseStr;
  }
  const Pd = {
    identify: (n) => n === true,
    default: true,
    tag: "tag:yaml.org,2002:bool",
    test: /^(?:Y|y|[Yy]es|YES|[Tt]rue|TRUE|[Oo]n|ON)$/,
    resolve: () => new We(true),
    stringify: Ad
  }, Md = {
    identify: (n) => n === false,
    default: true,
    tag: "tag:yaml.org,2002:bool",
    test: /^(?:N|n|[Nn]o|NO|[Ff]alse|FALSE|[Oo]ff|OFF)$/,
    resolve: () => new We(false),
    stringify: Ad
  }, kb = {
    identify: (n) => typeof n == "number",
    default: true,
    tag: "tag:yaml.org,2002:float",
    test: /^(?:[-+]?\.(?:inf|Inf|INF)|\.nan|\.NaN|\.NAN)$/,
    resolve: (n) => n.slice(-3).toLowerCase() === "nan" ? NaN : n[0] === "-" ? Number.NEGATIVE_INFINITY : Number.POSITIVE_INFINITY,
    stringify: Wn
  }, xb = {
    identify: (n) => typeof n == "number",
    default: true,
    tag: "tag:yaml.org,2002:float",
    format: "EXP",
    test: /^[-+]?(?:[0-9][0-9_]*)?(?:\.[0-9_]*)?[eE][-+]?[0-9]+$/,
    resolve: (n) => parseFloat(n.replace(/_/g, "")),
    stringify(n) {
      const e = Number(n.value);
      return isFinite(e) ? e.toExponential() : Wn(n);
    }
  }, Tb = {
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
    stringify: Wn
  }, Ki = (n) => typeof n == "bigint" || Number.isInteger(n);
  function lo(n, e, t, { intAsBigInt: r }) {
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
  function dl(n, e, t) {
    const { value: r } = n;
    if (Ki(r)) {
      const i = r.toString(e);
      return r < 0 ? "-" + t + i.substr(1) : t + i;
    }
    return Wn(n);
  }
  const Eb = {
    identify: Ki,
    default: true,
    tag: "tag:yaml.org,2002:int",
    format: "BIN",
    test: /^[-+]?0b[0-1_]+$/,
    resolve: (n, e, t) => lo(n, 2, 2, t),
    stringify: (n) => dl(n, 2, "0b")
  }, Ab = {
    identify: Ki,
    default: true,
    tag: "tag:yaml.org,2002:int",
    format: "OCT",
    test: /^[-+]?0[0-7_]+$/,
    resolve: (n, e, t) => lo(n, 1, 8, t),
    stringify: (n) => dl(n, 8, "0")
  }, Pb = {
    identify: Ki,
    default: true,
    tag: "tag:yaml.org,2002:int",
    test: /^[-+]?[0-9][0-9_]*$/,
    resolve: (n, e, t) => lo(n, 0, 10, t),
    stringify: Wn
  }, Mb = {
    identify: Ki,
    default: true,
    tag: "tag:yaml.org,2002:int",
    format: "HEX",
    test: /^[-+]?0x[0-9a-fA-F_]+$/,
    resolve: (n, e, t) => lo(n, 2, 16, t),
    stringify: (n) => dl(n, 16, "0x")
  };
  class ui extends En {
    constructor(e) {
      super(e), this.tag = ui.tag;
    }
    add(e) {
      let t;
      Nt(e) ? t = e : e && typeof e == "object" && "key" in e && "value" in e && e.value === null ? t = new nn(e.key, null) : t = new nn(e, null), Lr(this.items, t.key) || this.items.push(t);
    }
    get(e, t) {
      const r = Lr(this.items, e);
      return !t && Nt(r) ? _t(r.key) ? r.key.value : r.key : r;
    }
    set(e, t) {
      if (typeof t != "boolean") throw new Error(`Expected boolean value for set(key, value) in a YAML set, not ${typeof t}`);
      const r = Lr(this.items, e);
      r && !t ? this.items.splice(this.items.indexOf(r), 1) : !r && t && this.items.push(new nn(e));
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
      if (t && Symbol.iterator in Object(t)) for (let c of t) typeof i == "function" && (c = i.call(t, c, c)), o.items.push(sl(c, null, r));
      return o;
    }
  }
  ui.tag = "tag:yaml.org,2002:set";
  const fl = {
    collection: "map",
    identify: (n) => n instanceof Set,
    nodeClass: ui,
    default: false,
    tag: "tag:yaml.org,2002:set",
    createNode: (n, e, t) => ui.from(n, e, t),
    resolve(n, e) {
      if (Gi(n)) {
        if (n.hasAllNullValues(true)) return Object.assign(new ui(), n);
        e("Set items must all have null values");
      } else e("Expected a mapping for this tag");
      return n;
    }
  };
  function hl(n, e) {
    const t = n[0], r = t === "-" || t === "+" ? n.substring(1) : n, i = (c) => e ? BigInt(c) : Number(c), o = r.replace(/_/g, "").split(":").reduce((c, d) => c * i(60) + i(d), i(0));
    return t === "-" ? i(-1) * o : o;
  }
  function Rd(n) {
    let { value: e } = n, t = (c) => c;
    if (typeof e == "bigint") t = (c) => BigInt(c);
    else if (isNaN(e) || !isFinite(e)) return Wn(n);
    let r = "";
    e < 0 && (r = "-", e *= t(-1));
    const i = t(60), o = [
      e % i
    ];
    return e < 60 ? o.unshift(0) : (e = (e - o[0]) / i, o.unshift(e % i), e >= 60 && (e = (e - o[0]) / i, o.unshift(e))), r + o.map((c) => String(c).padStart(2, "0")).join(":").replace(/000000\d*$/, "");
  }
  const Id = {
    identify: (n) => typeof n == "bigint" || Number.isInteger(n),
    default: true,
    tag: "tag:yaml.org,2002:int",
    format: "TIME",
    test: /^[-+]?[0-9][0-9_]*(?::[0-5]?[0-9])+$/,
    resolve: (n, e, { intAsBigInt: t }) => hl(n, t),
    stringify: Rd
  }, Cd = {
    identify: (n) => typeof n == "number",
    default: true,
    tag: "tag:yaml.org,2002:float",
    format: "TIME",
    test: /^[-+]?[0-9][0-9_]*(?::[0-5]?[0-9])+\.[0-9_]*$/,
    resolve: (n) => hl(n, false),
    stringify: Rd
  }, co = {
    identify: (n) => n instanceof Date,
    default: true,
    tag: "tag:yaml.org,2002:timestamp",
    test: RegExp("^([0-9]{4})-([0-9]{1,2})-([0-9]{1,2})(?:(?:t|T|[ \\t]+)([0-9]{1,2}):([0-9]{1,2}):([0-9]{1,2}(\\.[0-9]+)?)(?:[ \\t]*(Z|[-+][012]?[0-9](?::[0-9]{2})?))?)?$"),
    resolve(n) {
      const e = n.match(co.test);
      if (!e) throw new Error("!!timestamp expects a date, starting with yyyy-mm-dd");
      const [, t, r, i, o, c, d] = e.map(Number), h = e[7] ? Number((e[7] + "00").substr(1, 3)) : 0;
      let f = Date.UTC(t, r - 1, i, o || 0, c || 0, d || 0, h);
      const b = e[8];
      if (b && b !== "Z") {
        let w = hl(b, false);
        Math.abs(w) < 30 && (w *= 60), f -= 6e4 * w;
      }
      return new Date(f);
    },
    stringify: ({ value: n }) => (n == null ? void 0 : n.toISOString().replace(/(T00:00:00)?\.000Z$/, "")) ?? ""
  }, Ic = [
    bi,
    Si,
    so,
    oo,
    Pd,
    Md,
    Eb,
    Ab,
    Pb,
    Mb,
    kb,
    xb,
    Tb,
    ll,
    ir,
    ul,
    cl,
    fl,
    Id,
    Cd,
    co
  ], Cc = /* @__PURE__ */ new Map([
    [
      "core",
      wb
    ],
    [
      "failsafe",
      [
        bi,
        Si,
        so
      ]
    ],
    [
      "json",
      _b
    ],
    [
      "yaml11",
      Ic
    ],
    [
      "yaml-1.1",
      Ic
    ]
  ]), Fc = {
    binary: ll,
    bool: ol,
    float: bd,
    floatExp: wd,
    floatNaN: yd,
    floatTime: Cd,
    int: kd,
    intHex: xd,
    intOct: _d,
    intTime: Id,
    map: bi,
    merge: ir,
    null: oo,
    omap: ul,
    pairs: cl,
    seq: Si,
    set: fl,
    timestamp: co
  }, Rb = {
    "tag:yaml.org,2002:binary": ll,
    "tag:yaml.org,2002:merge": ir,
    "tag:yaml.org,2002:omap": ul,
    "tag:yaml.org,2002:pairs": cl,
    "tag:yaml.org,2002:set": fl,
    "tag:yaml.org,2002:timestamp": co
  };
  function Xo(n, e, t) {
    const r = Cc.get(e);
    if (r && !n) return t && !r.includes(ir) ? r.concat(ir) : r.slice();
    let i = r;
    if (!i) if (Array.isArray(n)) i = [];
    else {
      const o = Array.from(Cc.keys()).filter((c) => c !== "yaml11").map((c) => JSON.stringify(c)).join(", ");
      throw new Error(`Unknown schema "${e}"; use one of ${o} or define customTags array`);
    }
    if (Array.isArray(n)) for (const o of n) i = i.concat(o);
    else typeof n == "function" && (i = n(i.slice()));
    return t && (i = i.concat(ir)), i.reduce((o, c) => {
      const d = typeof c == "string" ? Fc[c] : c;
      if (!d) {
        const h = JSON.stringify(c), f = Object.keys(Fc).map((b) => JSON.stringify(b)).join(", ");
        throw new Error(`Unknown custom tag ${h}; use one of ${f}`);
      }
      return o.includes(d) || o.push(d), o;
    }, []);
  }
  const Ib = (n, e) => n.key < e.key ? -1 : n.key > e.key ? 1 : 0;
  class pl {
    constructor({ compat: e, customTags: t, merge: r, resolveKnownTags: i, schema: o, sortMapEntries: c, toStringDefaults: d }) {
      this.compat = Array.isArray(e) ? Xo(e, "compat") : e ? Xo(null, e) : null, this.name = typeof o == "string" && o || "core", this.knownTags = i ? Rb : {}, this.tags = Xo(t, this.name, r), this.toStringOptions = d ?? null, Object.defineProperty(this, br, {
        value: bi
      }), Object.defineProperty(this, jn, {
        value: so
      }), Object.defineProperty(this, vi, {
        value: Si
      }), this.sortMapEntries = typeof c == "function" ? c : c === true ? Ib : null;
    }
    clone() {
      const e = Object.create(pl.prototype, Object.getOwnPropertyDescriptors(this));
      return e.tags = this.tags.slice(), e;
    }
  }
  function Cb(n, e) {
    var _a3;
    const t = [];
    let r = e.directives === true;
    if (e.directives !== false && n.directives) {
      const h = n.directives.toString(n);
      h ? (t.push(h), r = true) : n.directives.docStart && (r = true);
    }
    r && t.push("---");
    const i = fd(n, e), { commentString: o } = i.options;
    if (n.commentBefore) {
      t.length !== 1 && t.unshift("");
      const h = o(n.commentBefore);
      t.unshift(tr(h, ""));
    }
    let c = false, d = null;
    if (n.contents) {
      if (Ot(n.contents)) {
        if (n.contents.spaceBefore && r && t.push(""), n.contents.commentBefore) {
          const b = o(n.contents.commentBefore);
          t.push(tr(b, ""));
        }
        i.forceBlockIndent = !!n.comment, d = n.contents.comment;
      }
      const h = d ? void 0 : () => c = true;
      let f = pi(n.contents, i, () => d = null, h);
      d && (f += Fr(f, "", o(d))), (f[0] === "|" || f[0] === ">") && t[t.length - 1] === "---" ? t[t.length - 1] = `--- ${f}` : t.push(f);
    } else t.push(pi(n.contents, i));
    if ((_a3 = n.directives) == null ? void 0 : _a3.docEnd) if (n.comment) {
      const h = o(n.comment);
      h.includes(`
`) ? (t.push("..."), t.push(tr(h, ""))) : t.push(`... ${h}`);
    } else t.push("...");
    else {
      let h = n.comment;
      h && c && (h = h.replace(/^\n+/, "")), h && ((!c || d) && t[t.length - 1] !== "" && t.push(""), t.push(tr(o(h), "")));
    }
    return t.join(`
`) + `
`;
  }
  class Ji {
    constructor(e, t, r) {
      this.commentBefore = null, this.comment = null, this.errors = [], this.warnings = [], Object.defineProperty(this, Pn, {
        value: Ca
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
      (r == null ? void 0 : r._directives) ? (this.directives = r._directives.atDocument(), this.directives.yaml.explicit && (c = this.directives.yaml.version)) : this.directives = new tn({
        version: c
      }), this.setSchema(c, r), this.contents = e === void 0 ? null : this.createNode(e, i, r);
    }
    clone() {
      const e = Object.create(Ji.prototype, {
        [Pn]: {
          value: Ca
        }
      });
      return e.commentBefore = this.commentBefore, e.comment = this.comment, e.errors = this.errors.slice(), e.warnings = this.warnings.slice(), e.options = Object.assign({}, this.options), this.directives && (e.directives = this.directives.clone()), e.schema = this.schema.clone(), e.contents = Ot(this.contents) ? this.contents.clone(e.schema) : this.contents, this.range && (e.range = this.range.slice()), e;
    }
    add(e) {
      Qr(this.contents) && this.contents.add(e);
    }
    addIn(e, t) {
      Qr(this.contents) && this.contents.addIn(e, t);
    }
    createAlias(e, t) {
      if (!e.anchor) {
        const r = ad(this);
        e.anchor = !t || r.has(t) ? ld(t || "a", r) : t;
      }
      return new rl(e.anchor);
    }
    createNode(e, t, r) {
      let i;
      if (typeof t == "function") e = t.call({
        "": e
      }, "", e), i = t;
      else if (Array.isArray(t)) {
        const k = (A) => typeof A == "number" || A instanceof String || A instanceof Number, M = t.filter(k).map(String);
        M.length > 0 && (t = t.concat(M)), i = t;
      } else r === void 0 && t && (r = t, t = void 0);
      const { aliasDuplicateObjects: o, anchorPrefix: c, flow: d, keepUndefined: h, onTagObj: f, tag: b } = r ?? {}, { onAnchor: w, setAnchors: g, sourceObjects: _ } = ob(this, c || "a"), x = {
        aliasDuplicateObjects: o ?? true,
        keepUndefined: h ?? false,
        onAnchor: w,
        onTagObj: f,
        replacer: i,
        schema: this.schema,
        sourceObjects: _
      }, v = zi(e, b, x);
      return d && Lt(v) && (v.flow = true), g(), v;
    }
    createPair(e, t, r = {}) {
      const i = this.createNode(e, null, r), o = this.createNode(t, null, r);
      return new nn(i, o);
    }
    delete(e) {
      return Qr(this.contents) ? this.contents.delete(e) : false;
    }
    deleteIn(e) {
      return Ii(e) ? this.contents == null ? false : (this.contents = null, true) : Qr(this.contents) ? this.contents.deleteIn(e) : false;
    }
    get(e, t) {
      return Lt(this.contents) ? this.contents.get(e, t) : void 0;
    }
    getIn(e, t) {
      return Ii(e) ? !t && _t(this.contents) ? this.contents.value : this.contents : Lt(this.contents) ? this.contents.getIn(e, t) : void 0;
    }
    has(e) {
      return Lt(this.contents) ? this.contents.has(e) : false;
    }
    hasIn(e) {
      return Ii(e) ? this.contents !== void 0 : Lt(this.contents) ? this.contents.hasIn(e) : false;
    }
    set(e, t) {
      this.contents == null ? this.contents = qs(this.schema, [
        e
      ], t) : Qr(this.contents) && this.contents.set(e, t);
    }
    setIn(e, t) {
      Ii(e) ? this.contents = t : this.contents == null ? this.contents = qs(this.schema, Array.from(e), t) : Qr(this.contents) && this.contents.setIn(e, t);
    }
    setSchema(e, t = {}) {
      typeof e == "number" && (e = String(e));
      let r;
      switch (e) {
        case "1.1":
          this.directives ? this.directives.yaml.version = "1.1" : this.directives = new tn({
            version: "1.1"
          }), r = {
            resolveKnownTags: false,
            schema: "yaml-1.1"
          };
          break;
        case "1.2":
        case "next":
          this.directives ? this.directives.yaml.version = e : this.directives = new tn({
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
      else if (r) this.schema = new pl(Object.assign(r, t));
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
      }, h = An(this.contents, t ?? "", d);
      if (typeof o == "function") for (const { count: f, res: b } of d.anchors.values()) o(b, f);
      return typeof c == "function" ? ri(c, {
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
      return Cb(this, e);
    }
  }
  function Qr(n) {
    if (Lt(n)) return true;
    throw new Error("Expected a YAML collection as document contents");
  }
  class Fd extends Error {
    constructor(e, t, r, i) {
      super(), this.name = e, this.code = r, this.message = i, this.pos = t;
    }
  }
  class Ci extends Fd {
    constructor(e, t, r) {
      super("YAMLParseError", e, t, r);
    }
  }
  class Fb extends Fd {
    constructor(e, t, r) {
      super("YAMLWarning", e, t, r);
    }
  }
  const Lc = (n, e) => (t) => {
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
  function mi(n, { flow: e, indicator: t, next: r, offset: i, onError: o, parentIndent: c, startOnNewline: d }) {
    let h = false, f = d, b = d, w = "", g = "", _ = false, x = false, v = null, k = null, M = null, A = null, B = null, P = null, T = null;
    for (const $ of n) switch (x && ($.type !== "space" && $.type !== "newline" && $.type !== "comma" && o($.offset, "MISSING_CHAR", "Tags and anchors must be separated from the next token by white space"), x = false), v && (f && $.type !== "comment" && $.type !== "newline" && o(v, "TAB_AS_INDENT", "Tabs are not allowed as indentation"), v = null), $.type) {
      case "space":
        !e && (t !== "doc-start" || (r == null ? void 0 : r.type) !== "flow-collection") && $.source.includes("	") && (v = $), b = true;
        break;
      case "comment": {
        b || o($, "MISSING_CHAR", "Comments must be separated from other tokens by white space characters");
        const ee = $.source.substring(1) || " ";
        w ? w += g + ee : w = ee, g = "", f = false;
        break;
      }
      case "newline":
        f ? w ? w += $.source : (!P || t !== "seq-item-ind") && (h = true) : g += $.source, f = true, _ = true, (k || M) && (A = $), b = true;
        break;
      case "anchor":
        k && o($, "MULTIPLE_ANCHORS", "A node can have at most one anchor"), $.source.endsWith(":") && o($.offset + $.source.length - 1, "BAD_ALIAS", "Anchor ending in : is ambiguous", true), k = $, T ?? (T = $.offset), f = false, b = false, x = true;
        break;
      case "tag": {
        M && o($, "MULTIPLE_TAGS", "A node can have at most one tag"), M = $, T ?? (T = $.offset), f = false, b = false, x = true;
        break;
      }
      case t:
        (k || M) && o($, "BAD_PROP_ORDER", `Anchors and tags must be after the ${$.source} indicator`), P && o($, "UNEXPECTED_TOKEN", `Unexpected ${$.source} in ${e ?? "collection"}`), P = $, f = t === "seq-item-ind" || t === "explicit-key-ind", b = false;
        break;
      case "comma":
        if (e) {
          B && o($, "UNEXPECTED_TOKEN", `Unexpected , in ${e}`), B = $, f = false, b = false;
          break;
        }
      default:
        o($, "UNEXPECTED_TOKEN", `Unexpected ${$.type} token`), f = false, b = false;
    }
    const F = n[n.length - 1], W = F ? F.offset + F.source.length : i;
    return x && r && r.type !== "space" && r.type !== "newline" && r.type !== "comma" && (r.type !== "scalar" || r.source !== "") && o(r.offset, "MISSING_CHAR", "Tags and anchors must be separated from the next token by white space"), v && (f && v.indent <= c || (r == null ? void 0 : r.type) === "block-map" || (r == null ? void 0 : r.type) === "block-seq") && o(v, "TAB_AS_INDENT", "Tabs are not allowed as indentation"), {
      comma: B,
      found: P,
      spaceBefore: h,
      comment: w,
      hasNewline: _,
      anchor: k,
      tag: M,
      newlineAfterProp: A,
      end: W,
      start: T ?? W
    };
  }
  function Hi(n) {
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
          if (Hi(e.key) || Hi(e.value)) return true;
        }
        return false;
      default:
        return true;
    }
  }
  function Na(n, e, t) {
    if ((e == null ? void 0 : e.type) === "flow-collection") {
      const r = e.end[0];
      r.indent === n && (r.source === "]" || r.source === "}") && Hi(e) && t(r, "BAD_INDENT", "Flow end indicator should be more indented than parent", true);
    }
  }
  function Ld(n, e, t) {
    const { uniqueKeys: r } = n.options;
    if (r === false) return false;
    const i = typeof r == "function" ? r : (o, c) => o === c || _t(o) && _t(c) && o.value === c.value;
    return e.some((o) => i(o.key, t));
  }
  const Oc = "All mapping items must start at the same column";
  function Lb({ composeNode: n, composeEmptyNode: e }, t, r, i, o) {
    var _a3;
    const c = (o == null ? void 0 : o.nodeClass) ?? En, d = new c(t.schema);
    t.atRoot && (t.atRoot = false);
    let h = r.offset, f = null;
    for (const b of r.items) {
      const { start: w, key: g, sep: _, value: x } = b, v = mi(w, {
        indicator: "explicit-key-ind",
        next: g ?? (_ == null ? void 0 : _[0]),
        offset: h,
        onError: i,
        parentIndent: r.indent,
        startOnNewline: true
      }), k = !v.found;
      if (k) {
        if (g && (g.type === "block-seq" ? i(h, "BLOCK_AS_IMPLICIT_KEY", "A block sequence may not be used as an implicit map key") : "indent" in g && g.indent !== r.indent && i(h, "BAD_INDENT", Oc)), !v.anchor && !v.tag && !_) {
          f = v.end, v.comment && (d.comment ? d.comment += `
` + v.comment : d.comment = v.comment);
          continue;
        }
        (v.newlineAfterProp || Hi(g)) && i(g ?? w[w.length - 1], "MULTILINE_IMPLICIT_KEY", "Implicit keys need to be on a single line");
      } else ((_a3 = v.found) == null ? void 0 : _a3.indent) !== r.indent && i(h, "BAD_INDENT", Oc);
      t.atKey = true;
      const M = v.end, A = g ? n(t, g, v, i) : e(t, M, w, null, v, i);
      t.schema.compat && Na(r.indent, g, i), t.atKey = false, Ld(t, d.items, A) && i(M, "DUPLICATE_KEY", "Map keys must be unique");
      const B = mi(_ ?? [], {
        indicator: "map-value-ind",
        next: x,
        offset: A.range[2],
        onError: i,
        parentIndent: r.indent,
        startOnNewline: !g || g.type === "block-scalar"
      });
      if (h = B.end, B.found) {
        k && ((x == null ? void 0 : x.type) === "block-map" && !B.hasNewline && i(h, "BLOCK_AS_IMPLICIT_KEY", "Nested mappings are not allowed in compact mappings"), t.options.strict && v.start < B.found.offset - 1024 && i(A.range, "KEY_OVER_1024_CHARS", "The : indicator must be at most 1024 chars after the start of an implicit block mapping key"));
        const P = x ? n(t, x, B, i) : e(t, h, _, null, B, i);
        t.schema.compat && Na(r.indent, x, i), h = P.range[2];
        const T = new nn(A, P);
        t.options.keepSourceTokens && (T.srcToken = b), d.items.push(T);
      } else {
        k && i(A.range, "MISSING_CHAR", "Implicit map keys need to be followed by map values"), B.comment && (A.comment ? A.comment += `
` + B.comment : A.comment = B.comment);
        const P = new nn(A);
        t.options.keepSourceTokens && (P.srcToken = b), d.items.push(P);
      }
    }
    return f && f < h && i(f, "IMPOSSIBLE", "Map comment with trailing content"), d.range = [
      r.offset,
      h,
      f ?? h
    ], d;
  }
  function Ob({ composeNode: n, composeEmptyNode: e }, t, r, i, o) {
    const c = (o == null ? void 0 : o.nodeClass) ?? Br, d = new c(t.schema);
    t.atRoot && (t.atRoot = false), t.atKey && (t.atKey = false);
    let h = r.offset, f = null;
    for (const { start: b, value: w } of r.items) {
      const g = mi(b, {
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
      t.schema.compat && Na(r.indent, w, i), h = _.range[2], d.items.push(_);
    }
    return d.range = [
      r.offset,
      h,
      f ?? h
    ], d;
  }
  function Qi(n, e, t, r) {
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
  const Ko = "Block collections are not allowed within flow collections", Jo = (n) => n && (n.type === "block-map" || n.type === "block-seq");
  function Nb({ composeNode: n, composeEmptyNode: e }, t, r, i, o) {
    var _a3;
    const c = r.start.source === "{", d = c ? "flow map" : "flow sequence", h = (o == null ? void 0 : o.nodeClass) ?? (c ? En : Br), f = new h(t.schema);
    f.flow = true;
    const b = t.atRoot;
    b && (t.atRoot = false), t.atKey && (t.atKey = false);
    let w = r.offset + r.start.source.length;
    for (let k = 0; k < r.items.length; ++k) {
      const M = r.items[k], { start: A, key: B, sep: P, value: T } = M, F = mi(A, {
        flow: d,
        indicator: "explicit-key-ind",
        next: B ?? (P == null ? void 0 : P[0]),
        offset: w,
        onError: i,
        parentIndent: r.indent,
        startOnNewline: false
      });
      if (!F.found) {
        if (!F.anchor && !F.tag && !P && !T) {
          k === 0 && F.comma ? i(F.comma, "UNEXPECTED_TOKEN", `Unexpected , in ${d}`) : k < r.items.length - 1 && i(F.start, "UNEXPECTED_TOKEN", `Unexpected empty item in ${d}`), F.comment && (f.comment ? f.comment += `
` + F.comment : f.comment = F.comment), w = F.end;
          continue;
        }
        !c && t.options.strict && Hi(B) && i(B, "MULTILINE_IMPLICIT_KEY", "Implicit keys of flow sequence pairs need to be on a single line");
      }
      if (k === 0) F.comma && i(F.comma, "UNEXPECTED_TOKEN", `Unexpected , in ${d}`);
      else if (F.comma || i(F.start, "MISSING_CHAR", `Missing , between ${d} items`), F.comment) {
        let W = "";
        e: for (const $ of A) switch ($.type) {
          case "comma":
          case "space":
            break;
          case "comment":
            W = $.source.substring(1);
            break e;
          default:
            break e;
        }
        if (W) {
          let $ = f.items[f.items.length - 1];
          Nt($) && ($ = $.value ?? $.key), $.comment ? $.comment += `
` + W : $.comment = W, F.comment = F.comment.substring(W.length + 1);
        }
      }
      if (!c && !P && !F.found) {
        const W = T ? n(t, T, F, i) : e(t, F.end, P, null, F, i);
        f.items.push(W), w = W.range[2], Jo(T) && i(W.range, "BLOCK_IN_FLOW", Ko);
      } else {
        t.atKey = true;
        const W = F.end, $ = B ? n(t, B, F, i) : e(t, W, A, null, F, i);
        Jo(B) && i($.range, "BLOCK_IN_FLOW", Ko), t.atKey = false;
        const ee = mi(P ?? [], {
          flow: d,
          indicator: "map-value-ind",
          next: T,
          offset: $.range[2],
          onError: i,
          parentIndent: r.indent,
          startOnNewline: false
        });
        if (ee.found) {
          if (!c && !F.found && t.options.strict) {
            if (P) for (const Q of P) {
              if (Q === ee.found) break;
              if (Q.type === "newline") {
                i(Q, "MULTILINE_IMPLICIT_KEY", "Implicit keys of flow sequence pairs need to be on a single line");
                break;
              }
            }
            F.start < ee.found.offset - 1024 && i(ee.found, "KEY_OVER_1024_CHARS", "The : indicator must be at most 1024 chars after the start of an implicit flow sequence key");
          }
        } else T && ("source" in T && ((_a3 = T.source) == null ? void 0 : _a3[0]) === ":" ? i(T, "MISSING_CHAR", `Missing space after : in ${d}`) : i(ee.start, "MISSING_CHAR", `Missing , or : between ${d} items`));
        const se = T ? n(t, T, ee, i) : ee.found ? e(t, ee.end, P, null, ee, i) : null;
        se ? Jo(T) && i(se.range, "BLOCK_IN_FLOW", Ko) : ee.comment && ($.comment ? $.comment += `
` + ee.comment : $.comment = ee.comment);
        const ve = new nn($, se);
        if (t.options.keepSourceTokens && (ve.srcToken = M), c) {
          const Q = f;
          Ld(t, Q.items, $) && i(W, "DUPLICATE_KEY", "Map keys must be unique"), Q.items.push(ve);
        } else {
          const Q = new En(t.schema);
          Q.flow = true, Q.items.push(ve);
          const oe = (se ?? $).range;
          Q.range = [
            $.range[0],
            oe[1],
            oe[2]
          ], f.items.push(Q);
        }
        w = se ? se.range[2] : ee.end;
      }
    }
    const g = c ? "}" : "]", [_, ...x] = r.end;
    let v = w;
    if ((_ == null ? void 0 : _.source) === g) v = _.offset + _.source.length;
    else {
      const k = d[0].toUpperCase() + d.substring(1), M = b ? `${k} must end with a ${g}` : `${k} in block collection must be sufficiently indented and end with a ${g}`;
      i(w, b ? "MISSING_CHAR" : "BAD_INDENT", M), _ && _.source.length !== 1 && x.unshift(_);
    }
    if (x.length > 0) {
      const k = Qi(x, v, t.options.strict, i);
      k.comment && (f.comment ? f.comment += `
` + k.comment : f.comment = k.comment), f.range = [
        r.offset,
        v,
        k.offset
      ];
    } else f.range = [
      r.offset,
      v,
      v
    ];
    return f;
  }
  function Qo(n, e, t, r, i, o) {
    const c = t.type === "block-map" ? Lb(n, e, t, r, o) : t.type === "block-seq" ? Ob(n, e, t, r, o) : Nb(n, e, t, r, o), d = c.constructor;
    return i === "!" || i === d.tagName ? (c.tag = d.tagName, c) : (i && (c.tag = i), c);
  }
  function Db(n, e, t, r, i) {
    var _a3;
    const o = r.tag, c = o ? e.directives.tagName(o.source, (g) => i(o, "TAG_RESOLVE_FAILED", g)) : null;
    if (t.type === "block-seq") {
      const { anchor: g, newlineAfterProp: _ } = r, x = g && o ? g.offset > o.offset ? g : o : g ?? o;
      x && (!_ || _.offset < x.offset) && i(x, "MISSING_CHAR", "Missing newline after block sequence props");
    }
    const d = t.type === "block-map" ? "map" : t.type === "block-seq" ? "seq" : t.start.source === "{" ? "map" : "seq";
    if (!o || !c || c === "!" || c === En.tagName && d === "map" || c === Br.tagName && d === "seq") return Qo(n, e, t, i, c);
    let h = e.schema.tags.find((g) => g.tag === c && g.collection === d);
    if (!h) {
      const g = e.schema.knownTags[c];
      if ((g == null ? void 0 : g.collection) === d) e.schema.tags.push(Object.assign({}, g, {
        default: false
      })), h = g;
      else return g ? i(o, "BAD_COLLECTION_TYPE", `${g.tag} used for ${d} collection, but expects ${g.collection ?? "scalar"}`, true) : i(o, "TAG_RESOLVE_FAILED", `Unresolved tag: ${c}`, true), Qo(n, e, t, i, c);
    }
    const f = Qo(n, e, t, i, c, h), b = ((_a3 = h.resolve) == null ? void 0 : _a3.call(h, f, (g) => i(o, "TAG_RESOLVE_FAILED", g), e.options)) ?? f, w = Ot(b) ? b : new We(b);
    return w.range = f.range, w.tag = c, (h == null ? void 0 : h.format) && (w.format = h.format), w;
  }
  function Ub(n, e, t) {
    const r = e.offset, i = Bb(e, n.options.strict, t);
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
    const o = i.mode === ">" ? We.BLOCK_FOLDED : We.BLOCK_LITERAL, c = e.source ? $b(e.source) : [];
    let d = c.length;
    for (let v = c.length - 1; v >= 0; --v) {
      const k = c[v][1];
      if (k === "" || k === "\r") d = v;
      else break;
    }
    if (d === 0) {
      const v = i.chomp === "+" && c.length > 0 ? `
`.repeat(Math.max(1, c.length - 1)) : "";
      let k = r + i.length;
      return e.source && (k += e.source.length), {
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
    let h = e.indent + i.indent, f = e.offset + i.length, b = 0;
    for (let v = 0; v < d; ++v) {
      const [k, M] = c[v];
      if (M === "" || M === "\r") i.indent === 0 && k.length > h && (h = k.length);
      else {
        k.length < h && t(f + k.length, "MISSING_CHAR", "Block scalars with more-indented leading empty lines must use an explicit indentation indicator"), i.indent === 0 && (h = k.length), b = v, h === 0 && !n.atRoot && t(f, "BAD_INDENT", "Block scalar values in collections must be indented");
        break;
      }
      f += k.length + M.length + 1;
    }
    for (let v = c.length - 1; v >= d; --v) c[v][0].length > h && (d = v + 1);
    let w = "", g = "", _ = false;
    for (let v = 0; v < b; ++v) w += c[v][0].slice(h) + `
`;
    for (let v = b; v < d; ++v) {
      let [k, M] = c[v];
      f += k.length + M.length + 1;
      const A = M[M.length - 1] === "\r";
      if (A && (M = M.slice(0, -1)), M && k.length < h) {
        const P = `Block scalar lines must not be less indented than their ${i.indent ? "explicit indentation indicator" : "first line"}`;
        t(f - M.length - (A ? 2 : 1), "BAD_INDENT", P), k = "";
      }
      o === We.BLOCK_LITERAL ? (w += g + k.slice(h) + M, g = `
`) : k.length > h || M[0] === "	" ? (g === " " ? g = `
` : !_ && g === `
` && (g = `

`), w += g + k.slice(h) + M, g = `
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
    const x = r + i.length + e.source.length;
    return {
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
  function Bb({ offset: n, props: e }, t, r) {
    if (e[0].type !== "block-scalar-header") return r(e[0], "IMPOSSIBLE", "Block scalar header not found"), null;
    const { source: i } = e[0], o = i[0];
    let c = 0, d = "", h = -1;
    for (let g = 1; g < i.length; ++g) {
      const _ = i[g];
      if (!d && (_ === "-" || _ === "+")) d = _;
      else {
        const x = Number(_);
        !c && x ? c = x : h === -1 && (h = n + g);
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
          const x = `Unexpected token in block scalar header: ${_.type}`;
          r(_, "UNEXPECTED_TOKEN", x);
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
  function $b(n) {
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
  function Wb(n, e, t) {
    const { offset: r, type: i, source: o, end: c } = n;
    let d, h;
    const f = (g, _, x) => t(r + g, _, x);
    switch (i) {
      case "scalar":
        d = We.PLAIN, h = zb(o, f);
        break;
      case "single-quoted-scalar":
        d = We.QUOTE_SINGLE, h = Hb(o, f);
        break;
      case "double-quoted-scalar":
        d = We.QUOTE_DOUBLE, h = Vb(o, f);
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
    const b = r + o.length, w = Qi(c, b, e, t);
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
  function zb(n, e) {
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
    return t && e(0, "BAD_SCALAR_START", `Plain value cannot start with ${t}`), Od(n);
  }
  function Hb(n, e) {
    return (n[n.length - 1] !== "'" || n.length === 1) && e(n.length, "MISSING_CHAR", "Missing closing 'quote"), Od(n.slice(1, -1)).replace(/''/g, "'");
  }
  function Od(n) {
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
  function Vb(n, e) {
    let t = "";
    for (let r = 1; r < n.length - 1; ++r) {
      const i = n[r];
      if (!(i === "\r" && n[r + 1] === `
`)) if (i === `
`) {
        const { fold: o, offset: c } = Yb(n, r);
        t += o, r = c;
      } else if (i === "\\") {
        let o = n[++r];
        const c = qb[o];
        if (c) t += c;
        else if (o === `
`) for (o = n[r + 1]; o === " " || o === "	"; ) o = n[++r + 1];
        else if (o === "\r" && n[r + 1] === `
`) for (o = n[++r + 1]; o === " " || o === "	"; ) o = n[++r + 1];
        else if (o === "x" || o === "u" || o === "U") {
          const d = o === "x" ? 2 : o === "u" ? 4 : 8;
          t += jb(n, r + 1, d, e), r += d;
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
  function Yb(n, e) {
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
  const qb = {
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
  function jb(n, e, t, r) {
    const i = n.substr(e, t), c = i.length === t && /^[0-9a-fA-F]+$/.test(i) ? parseInt(i, 16) : NaN;
    try {
      return String.fromCodePoint(c);
    } catch {
      const d = n.substr(e - 2, t + 2);
      return r(e - 2, "BAD_DQ_ESCAPE", `Invalid escape sequence ${d}`), d;
    }
  }
  function Nd(n, e, t, r) {
    const { value: i, type: o, comment: c, range: d } = e.type === "block-scalar" ? Ub(n, e, r) : Wb(e, n.options.strict, r), h = t ? n.directives.tagName(t.source, (w) => r(t, "TAG_RESOLVE_FAILED", w)) : null;
    let f;
    n.options.stringKeys && n.atKey ? f = n.schema[jn] : h ? f = Gb(n.schema, i, h, t, r) : e.type === "scalar" ? f = Xb(n, i, e, r) : f = n.schema[jn];
    let b;
    try {
      const w = f.resolve(i, (g) => r(t ?? e, "TAG_RESOLVE_FAILED", g), n.options);
      b = _t(w) ? w : new We(w);
    } catch (w) {
      const g = w instanceof Error ? w.message : String(w);
      r(t ?? e, "TAG_RESOLVE_FAILED", g), b = new We(i);
    }
    return b.range = d, b.source = i, o && (b.type = o), h && (b.tag = h), f.format && (b.format = f.format), c && (b.comment = c), b;
  }
  function Gb(n, e, t, r, i) {
    var _a3;
    if (t === "!") return n[jn];
    const o = [];
    for (const d of n.tags) if (!d.collection && d.tag === t) if (d.default && d.test) o.push(d);
    else return d;
    for (const d of o) if ((_a3 = d.test) == null ? void 0 : _a3.test(e)) return d;
    const c = n.knownTags[t];
    return c && !c.collection ? (n.tags.push(Object.assign({}, c, {
      default: false,
      test: void 0
    })), c) : (i(r, "TAG_RESOLVE_FAILED", `Unresolved tag: ${t}`, t !== "tag:yaml.org,2002:str"), n[jn]);
  }
  function Xb({ atKey: n, directives: e, schema: t }, r, i, o) {
    const c = t.tags.find((d) => {
      var _a3;
      return (d.default === true || n && d.default === "key") && ((_a3 = d.test) == null ? void 0 : _a3.test(r));
    }) || t[jn];
    if (t.compat) {
      const d = t.compat.find((h) => {
        var _a3;
        return h.default && ((_a3 = h.test) == null ? void 0 : _a3.test(r));
      }) ?? t[jn];
      if (c.tag !== d.tag) {
        const h = e.tagString(c.tag), f = e.tagString(d.tag), b = `Value may be parsed as either ${h} or ${f}`;
        o(i, "TAG_RESOLVE_FAILED", b, true);
      }
    }
    return c;
  }
  function Kb(n, e, t) {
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
  const Jb = {
    composeNode: Dd,
    composeEmptyNode: ml
  };
  function Dd(n, e, t, r) {
    const i = n.atKey, { spaceBefore: o, comment: c, anchor: d, tag: h } = t;
    let f, b = true;
    switch (e.type) {
      case "alias":
        f = Qb(n, e, r), (d || h) && r(e, "ALIAS_PROPS", "An alias node must not specify any properties");
        break;
      case "scalar":
      case "single-quoted-scalar":
      case "double-quoted-scalar":
      case "block-scalar":
        f = Nd(n, e, h, r), d && (f.anchor = d.source.substring(1));
        break;
      case "block-map":
      case "block-seq":
      case "flow-collection":
        try {
          f = Db(Jb, n, e, t, r), d && (f.anchor = d.source.substring(1));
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
    return f ?? (f = ml(n, e.offset, void 0, null, t, r)), d && f.anchor === "" && r(d, "BAD_ALIAS", "Anchor cannot be an empty string"), i && n.options.stringKeys && (!_t(f) || typeof f.value != "string" || f.tag && f.tag !== "tag:yaml.org,2002:str") && r(h ?? e, "NON_STRING_KEY", "With stringKeys, all keys must be strings"), o && (f.spaceBefore = true), c && (e.type === "scalar" && e.source === "" ? f.comment = c : f.commentBefore = c), n.options.keepSourceTokens && b && (f.srcToken = e), f;
  }
  function ml(n, e, t, r, { spaceBefore: i, comment: o, anchor: c, tag: d, end: h }, f) {
    const b = {
      type: "scalar",
      offset: Kb(e, t, r),
      indent: -1,
      source: ""
    }, w = Nd(n, b, d, f);
    return c && (w.anchor = c.source.substring(1), w.anchor === "" && f(c, "BAD_ALIAS", "Anchor cannot be an empty string")), i && (w.spaceBefore = true), o && (w.comment = o, w.range[2] = h), w;
  }
  function Qb({ options: n }, { offset: e, source: t, end: r }, i) {
    const o = new rl(t.substring(1));
    o.source === "" && i(e, "BAD_ALIAS", "Alias cannot be an empty string"), o.source.endsWith(":") && i(e + t.length - 1, "BAD_ALIAS", "Alias ending in : is ambiguous", true);
    const c = e + t.length, d = Qi(r, c, n.strict, i);
    return o.range = [
      e,
      c,
      d.offset
    ], d.comment && (o.comment = d.comment), o;
  }
  function Zb(n, e, { offset: t, start: r, value: i, end: o }, c) {
    const d = Object.assign({
      _directives: e
    }, n), h = new Ji(void 0, d), f = {
      atKey: false,
      atRoot: true,
      directives: h.directives,
      options: h.options,
      schema: h.schema
    }, b = mi(r, {
      indicator: "doc-start",
      next: i ?? (o == null ? void 0 : o[0]),
      offset: t,
      onError: c,
      parentIndent: 0,
      startOnNewline: true
    });
    b.found && (h.directives.docStart = true, i && (i.type === "block-map" || i.type === "block-seq") && !b.hasNewline && c(b.end, "MISSING_CHAR", "Block collection cannot start on same line with directives-end marker")), h.contents = i ? Dd(f, i, b, c) : ml(f, b.end, r, null, b, c);
    const w = h.contents.range[2], g = Qi(o, w, false, c);
    return g.comment && (h.comment = g.comment), h.range = [
      t,
      w,
      g.offset
    ], h;
  }
  function Mi(n) {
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
  function Nc(n) {
    var _a3;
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
          ((_a3 = n[i + 1]) == null ? void 0 : _a3[0]) !== "#" && (i += 1), t = false;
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
  class e1 {
    constructor(e = {}) {
      this.doc = null, this.atDirectives = false, this.prelude = [], this.errors = [], this.warnings = [], this.onError = (t, r, i, o) => {
        const c = Mi(t);
        o ? this.warnings.push(new Fb(c, r, i)) : this.errors.push(new Ci(c, r, i));
      }, this.directives = new tn({
        version: e.version || "1.2"
      }), this.options = e;
    }
    decorate(e, t) {
      const { comment: r, afterEmptyLine: i } = Nc(this.prelude);
      if (r) {
        const o = e.contents;
        if (t) e.comment = e.comment ? `${e.comment}
${r}` : r;
        else if (i || e.directives.docStart || !o) e.commentBefore = r;
        else if (Lt(o) && !o.flow && o.items.length > 0) {
          let c = o.items[0];
          Nt(c) && (c = c.key);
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
        comment: Nc(this.prelude).comment,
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
            const o = Mi(e);
            o[0] += t, this.onError(o, "BAD_DIRECTIVE", r, i);
          }), this.prelude.push(e.source), this.atDirectives = true;
          break;
        case "document": {
          const t = Zb(this.options, this.directives, e, this.onError);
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
          const t = e.source ? `${e.message}: ${JSON.stringify(e.source)}` : e.message, r = new Ci(Mi(e), "UNEXPECTED_TOKEN", t);
          this.atDirectives || !this.doc ? this.errors.push(r) : this.doc.errors.push(r);
          break;
        }
        case "doc-end": {
          if (!this.doc) {
            const r = "Unexpected doc-end without preceding document";
            this.errors.push(new Ci(Mi(e), "UNEXPECTED_TOKEN", r));
            break;
          }
          this.doc.directives.docEnd = true;
          const t = Qi(e.end, e.offset + e.source.length, this.doc.options.strict, this.onError);
          if (this.decorate(this.doc, true), t.comment) {
            const r = this.doc.comment;
            this.doc.comment = r ? `${r}
${t.comment}` : t.comment;
          }
          this.doc.range[2] = t.offset;
          break;
        }
        default:
          this.errors.push(new Ci(Mi(e), "UNEXPECTED_TOKEN", `Unsupported token ${e.type}`));
      }
    }
    *end(e = false, t = -1) {
      if (this.doc) this.decorate(this.doc, true), yield this.doc, this.doc = null;
      else if (e) {
        const r = Object.assign({
          _directives: this.directives
        }, this.options), i = new Ji(void 0, r);
        this.atDirectives && this.onError(t, "MISSING_CHAR", "Missing directives-end indicator line"), i.range = [
          0,
          t,
          t
        ], this.decorate(i, false), yield i;
      }
    }
  }
  const Ud = "\uFEFF", Bd = "", $d = "", Da = "";
  function t1(n) {
    switch (n) {
      case Ud:
        return "byte-order-mark";
      case Bd:
        return "doc-mode";
      case $d:
        return "flow-error-end";
      case Da:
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
  function Nn(n) {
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
  const Dc = new Set("0123456789ABCDEFabcdef"), n1 = new Set("0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz-#;/?:@&=+$_.!~*'()"), ws = new Set(",[]{}"), r1 = new Set(` ,[]{}
\r	`), Zo = (n) => !n || r1.has(n);
  class i1 {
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
        if ((r === "---" || r === "...") && Nn(this.buffer[e + 3])) return -1;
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
      if (e[0] === Ud && (yield* this.pushCount(1), e = e.substring(1)), e[0] === "%") {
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
      return yield Bd, yield* this.parseLineStart();
    }
    *parseLineStart() {
      const e = this.charAt(0);
      if (!e && !this.atEnd) return this.setNext("line-start");
      if (e === "-" || e === ".") {
        if (!this.atEnd && !this.hasChars(4)) return this.setNext("line-start");
        const t = this.peek(3);
        if ((t === "---" || t === "...") && Nn(this.charAt(3))) return yield* this.pushCount(3), this.indentValue = 0, this.indentNext = 0, t === "---" ? "doc" : "stream";
      }
      return this.indentValue = yield* this.pushSpaces(false), this.indentNext > this.indentValue && !Nn(this.charAt(1)) && (this.indentNext = this.indentValue), yield* this.parseBlockStart();
    }
    *parseBlockStart() {
      const [e, t] = this.peek(2);
      if (!t && !this.atEnd) return this.setNext("block-start");
      if ((e === "-" || e === "?" || e === ":") && Nn(t)) {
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
          return yield* this.pushUntil(Zo), "doc";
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
      if ((r !== -1 && r < this.indentNext && i[0] !== "#" || r === 0 && (i.startsWith("---") || i.startsWith("...")) && Nn(i[3])) && !(r === this.indentNext - 1 && this.flowLevel === 1 && (i[0] === "]" || i[0] === "}"))) return this.flowLevel = 0, yield $d, yield* this.parseLineStart();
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
          return yield* this.pushUntil(Zo), "flow";
        case '"':
        case "'":
          return this.flowKey = true, yield* this.parseQuotedScalar();
        case ":": {
          const c = this.charAt(1);
          if (this.flowKey || Nn(c) || c === ",") return this.flowKey = false, yield* this.pushCount(1), yield* this.pushSpaces(true), "flow";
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
      return yield* this.pushUntil((t) => Nn(t) || t === "#");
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
      return yield Da, yield* this.pushToIndex(e + 1, true), yield* this.parseLineStart();
    }
    *parsePlainScalar() {
      const e = this.flowLevel > 0;
      let t = this.pos - 1, r = this.pos - 1, i;
      for (; i = this.buffer[++r]; ) if (i === ":") {
        const o = this.buffer[r + 1];
        if (Nn(o) || e && ws.has(o)) break;
        t = r;
      } else if (Nn(i)) {
        let o = this.buffer[r + 1];
        if (i === "\r" && (o === `
` ? (r += 1, i = `
`, o = this.buffer[r + 1]) : t = r), o === "#" || e && ws.has(o)) break;
        if (i === `
`) {
          const c = this.continueScalar(r + 1);
          if (c === -1) break;
          r = Math.max(r, c - 2);
        }
      } else {
        if (e && ws.has(i)) break;
        t = r;
      }
      return !i && !this.atEnd ? this.setNext("plain-scalar") : (yield Da, yield* this.pushToIndex(t + 1, true), e ? "flow" : "doc");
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
          return (yield* this.pushUntil(Zo)) + (yield* this.pushSpaces(true)) + (yield* this.pushIndicators());
        case "-":
        case "?":
        case ":": {
          const e = this.flowLevel > 0, t = this.charAt(1);
          if (Nn(t) || e && ws.has(t)) return e ? this.flowKey && (this.flowKey = false) : this.indentNext = this.indentValue + 1, (yield* this.pushCount(1)) + (yield* this.pushSpaces(true)) + (yield* this.pushIndicators());
        }
      }
      return 0;
    }
    *pushTag() {
      if (this.charAt(1) === "<") {
        let e = this.pos + 2, t = this.buffer[e];
        for (; !Nn(t) && t !== ">"; ) t = this.buffer[++e];
        return yield* this.pushToIndex(t === ">" ? e + 1 : e, false);
      } else {
        let e = this.pos + 1, t = this.buffer[e];
        for (; t; ) if (n1.has(t)) t = this.buffer[++e];
        else if (t === "%" && Dc.has(this.buffer[e + 1]) && Dc.has(this.buffer[e + 2])) t = this.buffer[e += 3];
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
  class s1 {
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
  function vr(n, e) {
    for (let t = 0; t < n.length; ++t) if (n[t].type === e) return true;
    return false;
  }
  function Uc(n) {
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
  function Wd(n) {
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
  function bs(n) {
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
  function Zr(n) {
    var _a3;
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
    for (; ((_a3 = n[++e]) == null ? void 0 : _a3.type) === "space"; ) ;
    return n.splice(e, n.length);
  }
  function Bc(n) {
    if (n.start.type === "flow-seq-start") for (const e of n.items) e.sep && !e.value && !vr(e.start, "explicit-key-ind") && !vr(e.sep, "map-value-ind") && (e.key && (e.value = e.key), delete e.key, Wd(e.value) ? e.value.end ? Array.prototype.push.apply(e.value.end, e.sep) : e.value.end = e.sep : Array.prototype.push.apply(e.start, e.sep), delete e.sep);
  }
  class o1 {
    constructor(e) {
      this.atNewLine = true, this.atScalar = false, this.indent = 0, this.offset = 0, this.onKeyLine = false, this.stack = [], this.source = "", this.type = "", this.lexer = new i1(), this.onNewLine = e;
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
      const t = t1(e);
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
        switch (t.type === "block-scalar" ? t.indent = "indent" in r ? r.indent : 0 : t.type === "flow-collection" && r.type === "document" && (t.indent = 0), t.type === "flow-collection" && Bc(t), r.type) {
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
          i && !i.sep && !i.value && i.start.length > 0 && Uc(i.start) === -1 && (t.indent === 0 || i.start.every((o) => o.type !== "comment" || o.indent < t.indent)) && (r.type === "document" ? r.end = i.start : r.items.push({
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
          Uc(e.start) !== -1 ? (yield* this.pop(), yield* this.step()) : e.start.push(this.sourceToken);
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
        const t = bs(this.peek(2)), r = Zr(t);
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
      var _a3, _b2, _c2;
      const t = e.items[e.items.length - 1];
      switch (this.type) {
        case "newline":
          if (this.onKeyLine = false, t.value) {
            const r = "end" in t.value ? t.value.end : void 0;
            ((_a3 = Array.isArray(r) ? r[r.length - 1] : void 0) == null ? void 0 : _a3.type) === "comment" ? r == null ? void 0 : r.push(this.sourceToken) : e.items.push({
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
            else if (vr(t.sep, "map-value-ind")) this.stack.push({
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
            else if (Wd(t.key) && !vr(t.sep, "newline")) {
              const c = Zr(t.start), d = t.key, h = t.sep;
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
            else if (vr(t.start, "newline")) Object.assign(t, {
              key: null,
              sep: [
                this.sourceToken
              ]
            });
            else {
              const c = Zr(t.start);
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
            }) : vr(t.sep, "map-value-ind") ? this.stack.push({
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
                if (!t.explicitKey && t.sep && !vr(t.sep, "newline")) {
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
      var _a3, _b2, _c2;
      const t = e.items[e.items.length - 1];
      switch (this.type) {
        case "newline":
          if (t.value) {
            const r = "end" in t.value ? t.value.end : void 0;
            ((_a3 = Array.isArray(r) ? r[r.length - 1] : void 0) == null ? void 0 : _a3.type) === "comment" ? r == null ? void 0 : r.push(this.sourceToken) : e.items.push({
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
          t.value || vr(t.start, "seq-item-ind") ? e.items.push({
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
          const i = bs(r), o = Zr(i);
          Bc(e);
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
          const t = bs(e), r = Zr(t);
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
          const t = bs(e), r = Zr(t);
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
  function a1(n) {
    const e = n.prettyErrors !== false;
    return {
      lineCounter: n.lineCounter || e && new s1() || null,
      prettyErrors: e
    };
  }
  function l1(n, e = {}) {
    const { lineCounter: t, prettyErrors: r } = a1(e), i = new o1(t == null ? void 0 : t.addNewLine), o = new e1(e);
    let c = null;
    for (const d of o.compose(i.parse(n), true, n.length)) if (!c) c = d;
    else if (c.options.logLevel !== "silent") {
      c.errors.push(new Ci(d.range.slice(0, 2), "MULTIPLE_DOCS", "Source contains multiple documents; please use YAML.parseAllDocuments()"));
      break;
    }
    return r && t && (c.errors.forEach(Lc(n, t)), c.warnings.forEach(Lc(n, t))), c;
  }
  function $c(n, e, t) {
    let r;
    const i = l1(n, t);
    if (!i) return null;
    if (i.warnings.forEach((o) => hd(i.options.logLevel, o)), i.errors.length > 0) {
      if (i.options.logLevel !== "silent") throw i.errors[0];
      i.errors = [];
    }
    return i.toJS(Object.assign({
      reviver: r
    }, t));
  }
  function Wc(n, e, t) {
    let r = null;
    if (Array.isArray(e) && (r = e), n === void 0) {
      const { keepUndefined: i } = {};
      if (!i) return;
    }
    return ji(n) && !r ? n.toString(t) : new Ji(n, r, t).toString(t);
  }
  const Ua = "SNAPSHOT.yml", Ba = "programs/micropolis/city.mop", zd = "programs/micropolis/city.yml", zc = new TextEncoder(), Hc = new TextDecoder();
  function c1(n, e, t, r = {}, i = "micropolis") {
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
          Ua,
          zc.encode(Wc(o))
        ],
        [
          Ba,
          Aa(n, e)
        ],
        [
          zd,
          zc.encode(Wc(c))
        ]
      ]
    };
  }
  function u1(n, e, t) {
    var _a3;
    const r = (f) => {
      var _a4;
      return (_a4 = t.find(([b]) => b === f)) == null ? void 0 : _a4[1];
    }, i = r(Ua);
    if (!i) throw new Error(`a snapshot has ${Ua}`);
    const o = $c(Hc.decode(i));
    if ((o == null ? void 0 : o.format) !== "snapshot" || o.version !== 1 || ((_a3 = o.requires) == null ? void 0 : _a3.program) !== "micropolis") throw new Error("not a Micropolis snapshot");
    const c = r(Ba);
    if (!c) throw new Error(`the snapshot has no ${Ba}`);
    if (!Pa(n, e, c)) throw new Error("the engine could not load the snapshot's city");
    const d = r(zd), h = d ? $c(Hc.decode(d)) : {};
    return h.name && e.setCityName(h.name), {
      header: o,
      sidecar: h
    };
  }
  function d1(n, e, t, r) {
    const i = {
      take() {
        const o = r.get();
        return c1(n.micropolisengine, n.micropolis, n.ticks, {
          ...o ? {
            view: o
          } : {},
          tool: r.tool(),
          speed: n.speed.id,
          paused: n.paused
        });
      },
      put(o) {
        const { header: c, sidecar: d } = u1(n.micropolisengine, n.micropolis, o);
        return n.ticks = c.cycles, d.view && r.set(d.view), d.speed && n.setSpeed(Ks(d.speed)), n.syncMapViews(), n.render(), d;
      },
      commands: e,
      log: t,
      ticks: () => n.ticks
    };
    return globalThis.micropolisPort = i, i;
  }
  var f1 = Z("<!> <!>", 1), h1 = Z('<div class="view-container svelte-1cyu9st" role="application" aria-label="Micropolis"><!> <div class="play-main svelte-1cyu9st"><div class="map-stack svelte-1cyu9st"><!> <!> <!> <!> <!> <!> <!></div> <!></div> <!></div>');
  P1 = function(n, e) {
    lt(e, true);
    let t = null, r = K(null), i = null, o = K(false);
    const c = sy();
    let d = K(null), h = K(false);
    St(() => {
      const j = () => N(h, !!document.pointerLockElement);
      return document.addEventListener("pointerlockchange", j), () => document.removeEventListener("pointerlockchange", j);
    });
    const f = te(() => {
      var _a3;
      return l(d) !== null && (((_a3 = l(r)) == null ? void 0 : _a3.drawsPointer()) ?? false);
    });
    St(() => {
      var _a3;
      (_a3 = l(r)) == null ? void 0 : _a3.liftPointer(l(f)), document.body.classList.toggle("pointer-lifted", l(f));
    });
    function b(j, Se) {
      N(d, {
        x: j,
        y: Se
      }, true);
    }
    function w(j, Se) {
      yu(), typeof (Se == null ? void 0 : Se.action) == "string" && wt.setActiveTool(Se.action), N(d, null);
    }
    function g() {
      wu(), N(d, null);
    }
    function _(j) {
      const Se = j.target;
      if (!Se || Se.tagName === "CANVAS" || Se.isContentEditable || Se.tagName === "TEXTAREA" || Se.tagName === "SELECT") return true;
      if (Se.tagName === "INPUT") {
        const z = Se.type;
        if (![
          "range",
          "checkbox",
          "radio",
          "button",
          "submit",
          "reset"
        ].includes(z) || z === "range" && /^(Arrow|Page|Home|End)/.test(j.key)) return true;
      }
      return !!((j.key === " " || j.key === "Enter") && Se.closest('input, button, [role="button"], a'));
    }
    function x(j) {
      var _a3;
      j.defaultPrevented || _(j) || ((_a3 = l(r)) == null ? void 0 : _a3.onkeydown(j));
    }
    function v(j) {
      var _a3, _b2;
      ((_a3 = j.target) == null ? void 0 : _a3.tagName) !== "CANVAS" && ((_b2 = l(r)) == null ? void 0 : _b2.onkeyup(j));
    }
    let k = K(null);
    St(() => {
      const j = Y.quake;
      if (!(!j.strength || !l(k))) return pv(l(k), j.strength, j.at);
    });
    function M(j) {
      var _a3;
      ((_a3 = j.target) == null ? void 0 : _a3.closest('input:not([type=range]):not([type=checkbox]):not([type=radio]), textarea, [contenteditable="true"]')) || j.preventDefault();
    }
    function A() {
      var _a3;
      return ((_a3 = l(r)) == null ? void 0 : _a3.getMapViewport()) ?? null;
    }
    const B = "local", P = te(() => {
      wt.toolRevision, wt.hoverRevision;
      const j = wt.hoverTile, Se = wt.activeToolId;
      if (!j) return [];
      const z = Ds(j[0], j[1], Se);
      return [
        {
          playerId: B,
          local: true,
          toolId: Se,
          anchorSpace: "world-tile",
          visible: true,
          tile: z,
          rimPolicy: "fat",
          representations: {
            dom: []
          }
        }
      ];
    }), T = te(() => {
      var _a3, _b2;
      Y.mapCameraRevision, wt.toolRevision, wt.hoverRevision;
      const j = wt.hoverTile, Se = wt.activeToolId, z = (_b2 = (_a3 = l(r)) == null ? void 0 : _a3.getMapViewport) == null ? void 0 : _b2.call(_a3);
      if (!j || !z || z.screenWidth <= 0 || z.screenHeight <= 0) return {};
      const ne = Ds(j[0], j[1], Se), ue = Op(z, ne.x, ne.y, ne.w, ne.h);
      return ue.w <= 0 || ue.h <= 0 ? {} : {
        [B]: ue
      };
    });
    let F = null, W = null;
    Sr(async () => {
      var _a3;
      if (console.log("MicropolisView: onMount: initializing micropolisengine..."), F = am(), W = hy(), i = () => {
        var _a4, _b2;
        (_b2 = (_a4 = l(r)) == null ? void 0 : _a4.render) == null ? void 0 : _b2.call(_a4);
      }, t = await Hh(Y.engineCallback, i), Y.attach(t), t.setPaused(true), t.syncMapViews(), await l(r).initialize(t), N(o, ((_a3 = l(r)) == null ? void 0 : _a3.drawsOverlays()) ?? false, true), d1(t, At, ev, {
        get: () => {
          var _a4;
          return ((_a4 = l(r)) == null ? void 0 : _a4.getView()) ?? null;
        },
        set: (j) => {
          var _a4;
          return (_a4 = l(r)) == null ? void 0 : _a4.setView(j);
        },
        tool: () => wt.activeToolId
      }), t.setPaused(false), console.log("MicropolisView: onMount:", "micropolisSimulator:", t), typeof window < "u") {
        const j = window;
        j.micropolisSkywrite = nd, j.micropolisSkyPilot = td;
      }
    }), $a(() => {
      console.log("MicropolisView: onDestroy"), F == null ? void 0 : F(), W == null ? void 0 : W(), Y.registerMapPan(null), Y.registerEarthquake(null), Y.detach(), Vh(i || void 0);
    });
    var $ = h1();
    Un("keydown", di, x), Un("keyup", di, v);
    var ee = L($);
    dw(ee, {});
    var se = O(ee, 2), ve = L(se), Q = L(ve);
    Xt(gv(Q, {
      onpie: b
    }), (j) => N(r, j, true), () => l(r));
    var oe = O(Q, 2);
    {
      let j = te(() => !l(o));
      Yw(oe, {
        getViewport: A,
        get simulator() {
          return t;
        },
        get draw() {
          return l(j);
        }
      });
    }
    var ke = O(oe, 2);
    {
      var ye = (j) => {
        Zw(j, {
          backend: "dom",
          get presences() {
            return l(P);
          },
          get domFrameRects() {
            return l(T);
          }
        });
      };
      Re(ke, (j) => {
        l(o) || j(ye);
      });
    }
    var Le = O(ke, 2);
    Av(Le, {});
    var Ie = O(Le, 2);
    vw(Ie, {});
    var Be = O(Ie, 2);
    Cv(Be, {});
    var V = O(Be, 2);
    {
      var fe = (j) => {
        var Se = f1(), z = gt(Se);
        Du(z, {
          get pie() {
            return c;
          },
          get at() {
            return l(d);
          },
          pressed: true,
          onchoose: w,
          oncancel: g,
          onhighlight: (le, Xe) => mu(Xe)
        });
        var ne = O(z, 2);
        {
          var ue = (le) => {
            iy(le, {
              get rows() {
                return To.rows;
              },
              get hotX() {
                return To.hotX;
              },
              get hotY() {
                return To.hotY;
              },
              get at() {
                return l(d);
              }
            });
          };
          Re(ne, (le) => {
            l(f) && !l(h) && le(ue);
          });
        }
        H(j, Se);
      };
      Re(V, (j) => {
        l(d) && j(fe);
      });
    }
    R(ve);
    var X = O(ve, 2);
    pw(X, {}), R(se);
    var pe = O(se, 2);
    iw(pe, {}), R($), Xt($, (j) => N(k, j), () => l(k)), Un("dragstart", $, (j) => j.preventDefault()), we("contextmenu", $, M), H(n, $), ct();
  };
  Dt([
    "contextmenu"
  ]);
})();
export {
  P1 as M,
  __tla
};
